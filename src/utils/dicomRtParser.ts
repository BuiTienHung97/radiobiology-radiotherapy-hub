import {
  aggregatePlanComplexity,
  computeBeamComplexityFromControlPoints,
  type RawControlPointInput,
} from '../math/planComplexity';
import type {
  BeamComplexityMetrics,
  ClinicalPlanDataset,
  DvhPoint,
  PlanComplexityInfo,
  StructureDvhData,
  StructureRole,
} from '../types/radiobiology';

interface DicomElement {
  group: number;
  element: number;
  vr: string;
  length: number;
  dataOffset: number;
  items?: DicomDataset[];
}

type DicomDataset = Map<string, DicomElement>;

const LONG_VRS = new Set(['OB', 'OD', 'OF', 'OL', 'OW', 'SQ', 'UC', 'UN', 'UR', 'UT']);

function tagKey(g: number, e: number): string {
  return `${g.toString(16).padStart(4, '0').toUpperCase()},${e.toString(16).padStart(4, '0').toUpperCase()}`;
}

function readAscii(view: DataView, offset: number, len: number): string {
  let out = '';
  const end = Math.min(view.byteLength, offset + len);
  for (let i = offset; i < end; i++) {
    const code = view.getUint8(i);
    if (code === 0) break;
    out += String.fromCharCode(code);
  }
  return out.trim();
}

function isKnownVr(vr: string): boolean {
  return /^[A-Z]{2}$/.test(vr);
}

/**
 * Lightweight browser-native DICOM Part 10 Little Endian parser (Explicit & Implicit VR)
 */
function parseDicomBuffer(buffer: ArrayBuffer): {
  dataset: DicomDataset;
  modality: string;
  view: DataView;
} {
  const view = new DataView(buffer);
  let offset = 0;

  if (view.byteLength > 132 && readAscii(view, 128, 4) === 'DICM') {
    offset = 132;
  }

  // Detect Transfer Syntax (Explicit vs Implicit) after Meta Header (0002,xxxx)
  let explicitVR = true;

  function parseSequenceItems(startOffset: number, seqLength: number, isExp: boolean): {
    items: DicomDataset[];
    nextOffset: number;
  } {
    const items: DicomDataset[] = [];
    let pos = startOffset;
    const endLimit = seqLength === 0xffffffff ? view.byteLength : Math.min(view.byteLength, startOffset + seqLength);

    while (pos + 8 <= endLimit) {
      const g = view.getUint16(pos, true);
      const e = view.getUint16(pos + 2, true);
      const len = view.getUint32(pos + 4, true);
      pos += 8;

      if (g === 0xfffe && e === 0xe0dd) {
        // Sequence Delimitation Item
        break;
      }

      if (g === 0xfffe && e === 0xe000) {
        // Item
        const itemEnd = len === 0xffffffff ? endLimit : Math.min(endLimit, pos + len);
        const { dataset, nextOffset } = parseDataset(pos, itemEnd, isExp, true);
        items.push(dataset);
        pos = nextOffset;
      } else {
        break;
      }
    }

    return { items, nextOffset: pos };
  }

  function parseDataset(
    startOffset: number,
    endLimit: number,
    isExp: boolean,
    stopAtItemDelim: boolean
  ): { dataset: DicomDataset; nextOffset: number } {
    const ds: DicomDataset = new Map();
    let pos = startOffset;
    let currentExplicit = isExp;

    while (pos + 8 <= endLimit) {
      const g = view.getUint16(pos, true);
      const e = view.getUint16(pos + 2, true);

      if (g === 0xfffe && e === 0xe00d && stopAtItemDelim) {
        pos += 8;
        break;
      }
      if (g === 0xfffe && e === 0xe0dd) {
        pos += 8;
        break;
      }

      // Meta group 0002 is always Explicit VR Little Endian
      const useExplicit = g === 0x0002 ? true : currentExplicit;
      let vr = 'UN';
      let len = 0;
      let dataOffset = pos + 8;

      if (useExplicit) {
        const candidateVr = readAscii(view, pos + 4, 2);
        if (isKnownVr(candidateVr)) {
          vr = candidateVr;
          if (LONG_VRS.has(vr)) {
            if (pos + 12 > endLimit) break;
            len = view.getUint32(pos + 8, true);
            dataOffset = pos + 12;
          } else {
            len = view.getUint16(pos + 6, true);
            dataOffset = pos + 8;
          }
        } else {
          // Fallback to Implicit VR
          len = view.getUint32(pos + 4, true);
          dataOffset = pos + 8;
        }
      } else {
        len = view.getUint32(pos + 4, true);
        dataOffset = pos + 8;
        if (len === 0xffffffff) vr = 'SQ';
      }

      const key = tagKey(g, e);

      // Check Transfer Syntax UID (0002,0010)
      if (key === '0002,0010' && len > 0 && dataOffset + len <= endLimit) {
        const tsUid = readAscii(view, dataOffset, len);
        if (tsUid === '1.2.840.10008.1.2') {
          currentExplicit = false;
          explicitVR = false;
        }
      }

      if (vr === 'SQ' || (len === 0xffffffff && key !== '7FE0,0010')) {
        const { items, nextOffset } = parseSequenceItems(dataOffset, len, useExplicit);
        ds.set(key, { group: g, element: e, vr: 'SQ', length: len, dataOffset, items });
        pos = nextOffset;
      } else {
        const safeLen = len === 0xffffffff ? endLimit - dataOffset : len;
        ds.set(key, { group: g, element: e, vr, length: safeLen, dataOffset });
        pos = dataOffset + safeLen;
      }
    }

    return { dataset: ds, nextOffset: pos };
  }

  const { dataset } = parseDataset(offset, view.byteLength, explicitVR, false);
  const modEl = dataset.get('0008,0060');
  const modality = modEl ? readAscii(view, modEl.dataOffset, modEl.length) : 'UNKNOWN';

  return { dataset, modality, view };
}

function getStr(ds: DicomDataset, view: DataView, key: string, fallback = ''): string {
  const el = ds.get(key);
  if (!el || el.length <= 0) return fallback;
  return readAscii(view, el.dataOffset, el.length) || fallback;
}

function getNum(ds: DicomDataset, view: DataView, key: string, fallback = 0): number {
  const el = ds.get(key);
  if (!el || el.length <= 0) return fallback;
  if (el.vr === 'US' && el.length >= 2) return view.getUint16(el.dataOffset, true);
  if (el.vr === 'SS' && el.length >= 2) return view.getInt16(el.dataOffset, true);
  if (el.vr === 'UL' && el.length >= 4) return view.getUint32(el.dataOffset, true);
  if (el.vr === 'FD' && el.length >= 8) return view.getFloat64(el.dataOffset, true);
  if (el.vr === 'FL' && el.length >= 4) return view.getFloat32(el.dataOffset, true);
  const s = readAscii(view, el.dataOffset, el.length);
  const parsed = parseFloat(s.split('\\')[0]);
  return Number.isNaN(parsed) ? fallback : parsed;
}

function getNumArray(ds: DicomDataset, view: DataView, key: string): number[] {
  const el = ds.get(key);
  if (!el || el.length <= 0) return [];
  const s = readAscii(view, el.dataOffset, el.length);
  return s
    .split('\\')
    .map((v) => parseFloat(v))
    .filter((n) => !Number.isNaN(n));
}

function inferRoleAndBio(name: string, interpretedType: string): {
  role: StructureRole;
  alphaBeta: number;
  eudA: number;
  td50: number;
  gamma50OrM: number;
} {
  const upper = `${name} ${interpretedType}`.toUpperCase();
  if (upper.includes('PTV') || upper.includes('CTV') || upper.includes('GTV') || upper.includes('TARGET')) {
    return { role: 'PTV', alphaBeta: 10.0, eudA: -10, td50: 65, gamma50OrM: 2.5 };
  }
  if (upper.includes('CORD') || upper.includes('BRAINSTEM') || upper.includes('OPTIC') || upper.includes('CHIASM') || upper.includes('SPINAL')) {
    return { role: 'OAR_SERIAL', alphaBeta: 2.0, eudA: 13, td50: 66.5, gamma50OrM: 0.16 };
  }
  if (upper.includes('PAROTID') || upper.includes('LUNG') || upper.includes('KIDNEY') || upper.includes('LIVER')) {
    return { role: 'OAR_PARALLEL', alphaBeta: 3.0, eudA: 1.0, td50: 32.0, gamma50OrM: 0.35 };
  }
  return { role: 'OAR_SERIAL', alphaBeta: 3.0, eudA: 8, td50: 68.0, gamma50OrM: 0.18 };
}

function pointInPolygon(px: number, py: number, poly: number[]): boolean {
  // poly is [x0, y0, z0, x1, y1, z1, ...]
  let inside = false;
  const n = Math.floor(poly.length / 3);
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = poly[i * 3];
    const yi = poly[i * 3 + 1];
    const xj = poly[j * 3];
    const yj = poly[j * 3 + 1];
    const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export async function parseDicomRtFiles(files: File[]): Promise<{
  dataset: ClinicalPlanDataset;
  summaryLog: string[];
}> {
  const summaryLog: string[] = [];
  let planDs: { ds: DicomDataset; view: DataView } | null = null;
  let structDs: { ds: DicomDataset; view: DataView } | null = null;
  let doseDs: { ds: DicomDataset; view: DataView } | null = null;

  for (const file of files) {
    const buf = await file.arrayBuffer();
    const parsed = parseDicomBuffer(buf);
    if (parsed.modality === 'RTPLAN') {
      planDs = { ds: parsed.dataset, view: parsed.view };
      summaryLog.push(`✓ Đã đọc RTPLAN: ${file.name}`);
    } else if (parsed.modality === 'RTSTRUCT') {
      structDs = { ds: parsed.dataset, view: parsed.view };
      summaryLog.push(`✓ Đã đọc RTSTRUCT: ${file.name}`);
    } else if (parsed.modality === 'RTDOSE') {
      doseDs = { ds: parsed.dataset, view: parsed.view };
      summaryLog.push(`✓ Đã đọc RTDOSE: ${file.name}`);
    } else {
      summaryLog.push(`⚠ Bỏ qua ${file.name} (Modality: ${parsed.modality})`);
    }
  }

  if (!planDs && !structDs && !doseDs) {
    throw new Error('Không tìm thấy file DICOM-RT hợp lệ (RTPLAN, RTSTRUCT hoặc RTDOSE).');
  }

  // 1. Extract Plan Metadata & Complexity from RTPLAN
  const primaryDs = planDs?.ds ?? structDs?.ds ?? doseDs!.ds;
  const primaryView = planDs?.view ?? structDs?.view ?? doseDs!.view;

  const patientName = getStr(primaryDs, primaryView, '0010,0010', 'DICOM PATIENT').replace(/\^/g, ' ');
  const patientId = getStr(primaryDs, primaryView, '0010,0020', 'UNKNOWN-ID');
  const planLabel = planDs ? getStr(planDs.ds, planDs.view, '300A,0002', 'DICOM_RT_PLAN') : 'IMPORTED_PLAN';

  let rxDoseGy = 60.0;
  let fractions = 30;
  let totalMu = 0;
  let energy = '6 MV';
  let technique = 'IMRT / VMAT';
  let particleType = 'Photon';
  let machineName = 'Linear Accelerator';
  const algorithm = getStr(primaryDs, primaryView, '0008,1090', 'TPS Dose Engine');
  const beamMuMap = new Map<number, number>();
  const computedBeams: BeamComplexityMetrics[] = [];

  if (planDs) {
    const { ds, view } = planDs;
    const doseRefItems = ds.get('300A,0010')?.items ?? [];
    if (doseRefItems.length > 0) {
      const targetRx = getNum(doseRefItems[0], view, '300A,0026', 0);
      if (targetRx > 0) rxDoseGy = targetRx;
    }

    const fgItems = ds.get('300A,0070')?.items ?? [];
    if (fgItems.length > 0) {
      const nFx = getNum(fgItems[0], view, '300A,0078', 0);
      if (nFx > 0) fractions = nFx;
      const refBeamItems = fgItems[0].get('300C,0004')?.items ?? [];
      for (const rb of refBeamItems) {
        const bNum = getNum(rb, view, '300C,0006', 0);
        const bMu = getNum(rb, view, '300A,0086', 0);
        totalMu += bMu;
        if (bNum > 0) beamMuMap.set(bNum, bMu);
      }
    }

    const beamItems = ds.get('300A,00B0')?.items ?? [];
    if (beamItems.length > 0) {
      const beamType = getStr(beamItems[0], view, '300A,00C4', '');
      if (beamType.includes('DYNAMIC')) technique = 'VMAT / Dynamic MLC';
      const radType = getStr(beamItems[0], view, '300A,00C6', '');
      if (radType) particleType = radType;
      const mach = getStr(beamItems[0], view, '300A,00B2', '');
      if (mach) machineName = mach;
      const cpFirst = beamItems[0].get('300A,0111')?.items ?? [];
      if (cpFirst.length > 0) {
        const nomEnergy = getNum(cpFirst[0], view, '300A,0114', 0);
        if (nomEnergy > 0) energy = `${nomEnergy} MV`;
      }

      beamItems.forEach((b, bIdx) => {
        const bNum = getNum(b, view, '300A,00C0', bIdx + 1);
        const bName = getStr(b, view, '300A,00C2', `Beam ${bIdx + 1}`);
        const bMu = beamMuMap.get(bNum) ?? (totalMu / Math.max(1, beamItems.length) || 200);
        const cps = b.get('300A,0111')?.items ?? [];
        const cp0 = cps[0];
        const cpLast = cps[cps.length - 1];
        const beamEnergyNum = cp0 ? getNum(cp0, view, '300A,0114', 0) : 0;
        const beamEnergyStr = beamEnergyNum > 0 ? `${beamEnergyNum} MV` : energy;
        const gantryStartDeg = cp0 ? getNum(cp0, view, '300A,011E', 0) : undefined;
        const gantryEndDeg = cpLast ? getNum(cpLast, view, '300A,011E', gantryStartDeg ?? 0) : gantryStartDeg;
        const dirRaw = cp0 ? getStr(cp0, view, '300A,011F', '') : '';
        const gantryDirection: 'CW' | 'CCW' | 'STATIC' =
          dirRaw === 'CW' ? 'CW' : dirRaw === 'CC' || dirRaw === 'CCW' ? 'CCW' : 'STATIC';
        const collimatorDeg = cp0 ? getNum(cp0, view, '300A,0120', 0) : undefined;
        const couchDeg = cp0 ? getNum(cp0, view, '300A,0122', 0) : undefined;
        const beamTypeStr = getStr(b, view, '300A,00C4', '');
        const beamTech = beamTypeStr.includes('DYNAMIC')
          ? gantryDirection === 'STATIC'
            ? 'IMRT Dynamic'
            : 'VMAT Arc'
          : '3D-CRT';

        // Leaf width from LeafPositionBoundaries (300A,00BE) if present
        let leafWidthMm = 5.0;
        const bldLimitSeq = b.get('300A,00B6')?.items ?? [];
        for (const bl of bldLimitSeq) {
          const bounds = getNumArray(bl, view, '300A,00BE');
          if (bounds.length > 2) {
            leafWidthMm = Math.abs(bounds[Math.floor(bounds.length / 2)] - bounds[Math.floor(bounds.length / 2) - 1]) || 5.0;
          }
        }

        const rawCps: RawControlPointInput[] = [];
        let lastGantry = 0;
        let lastDr = 600;
        let lastMlc: number[] = [];

        for (const cp of cps) {
          const g = getNum(cp, view, '300A,011E', lastGantry);
          lastGantry = g;
          const dr = getNum(cp, view, '300A,0115', lastDr);
          lastDr = dr;
          const cumW = getNum(cp, view, '300A,0134', rawCps.length / Math.max(1, cps.length - 1));

          const bldItems = cp.get('300A,011A')?.items ?? [];
          for (const bld of bldItems) {
            const devType = getStr(bld, view, '300A,00B8', '');
            if (devType.includes('MLC')) {
              const pos = getNumArray(bld, view, '300A,011C');
              if (pos.length >= 4) lastMlc = pos;
            }
          }

          if (lastMlc.length >= 4) {
            rawCps.push({
              gantryDeg: g,
              cumMetersetWeight: cumW,
              doseRateMuPerMin: dr,
              mlcPositions: lastMlc,
              leafWidthMm,
            });
          }
        }

        if (rawCps.length >= 2) {
          const beamMetrics = computeBeamComplexityFromControlPoints(bName, bMu, rawCps);
          computedBeams.push({
            ...beamMetrics,
            beamId: bNum,
            technique: beamTech,
            gantryStartDeg,
            gantryEndDeg,
            gantryDirection,
            collimatorDeg,
            couchDeg,
            energy: beamEnergyStr,
          });
        }
      });
    }
  }

  const dosePerFxGy = Number((rxDoseGy / Math.max(1, fractions)).toFixed(2));
  const complexity: PlanComplexityInfo =
    computedBeams.length > 0
      ? aggregatePlanComplexity(
          computedBeams,
          Math.round(totalMu || computedBeams.reduce((a, b) => a + b.mu, 0)),
          dosePerFxGy,
          technique,
          energy,
          'dicom',
          {
            particleType,
            algorithm,
            machineName,
            doseGridMm: '2.0 × 2.0 × 2.0 mm',
          }
        )
      : aggregatePlanComplexity(
          [
            {
              beamName: 'Imported Plan (No RTPLAN)',
              controlPoints: 0,
              mu: 0,
              mcs: 0.35,
              lsv: 0.68,
              aav: 0.51,
              mi: 0.3,
              sas2Pct: 0,
              sas5Pct: 5,
              sas10Pct: 15,
              edgeMetricMmInv: 0.14,
              paRatioMmInv: 0.18,
              meanFieldAreaCm2: 45,
              leafTravelMm: 0,
              meanLeafSpeedMmPerDeg: 0,
              gantrySpeedVarPct: 0,
              doseRateModPct: 0,
              meanMlcGapMm: 24,
              status: 'OPTIMAL',
              cpProfile: [],
            },
          ],
          Math.round(totalMu),
          dosePerFxGy,
          technique,
          energy,
          planDs ? 'dicom' : 'manual',
          {
            particleType,
            algorithm,
            machineName,
            doseGridMm: '2.0 × 2.0 × 2.0 mm',
          }
        );

  // 2. Extract ROIs from RTSTRUCT
  interface RawRoi {
    number: number;
    name: string;
    interpretedType: string;
    contours: { z: number; points: number[] }[];
  }
  const rois = new Map<number, RawRoi>();

  if (structDs) {
    const { ds, view } = structDs;
    const ssRoiItems = ds.get('3006,0020')?.items ?? [];
    for (const item of ssRoiItems) {
      const num = getNum(item, view, '3006,0022', 0);
      const name = getStr(item, view, '3006,0026', `ROI_${num}`);
      rois.set(num, { number: num, name, interpretedType: '', contours: [] });
    }

    const obsItems = ds.get('3006,0080')?.items ?? [];
    for (const obs of obsItems) {
      const refNum = getNum(obs, view, '3006,0084', 0);
      const rType = getStr(obs, view, '3006,00A4', '');
      const roi = rois.get(refNum);
      if (roi) roi.interpretedType = rType;
    }

    const roiContourItems = ds.get('3006,0039')?.items ?? [];
    for (const rc of roiContourItems) {
      const refNum = getNum(rc, view, '3006,0084', 0);
      const roi = rois.get(refNum);
      if (!roi) continue;
      const contourSeq = rc.get('3006,0040')?.items ?? [];
      for (const c of contourSeq) {
        const pts = getNumArray(c, view, '3006,0050');
        if (pts.length >= 9) {
          roi.contours.push({ z: pts[2], points: pts });
        }
      }
    }
  }

  // 3. Extract Dose Grid & Embedded DVHs from RTDOSE
  const structures: StructureDvhData[] = [];
  let pivCc = 50.0;
  let v50RxCc = 150.0;

  if (doseDs) {
    const { ds, view } = doseDs;
    const dvhSeq = ds.get('3004,0050')?.items ?? [];

    if (dvhSeq.length > 0) {
      // Use embedded DICOM-RT DVH Sequence directly if present
      for (const item of dvhSeq) {
        const refSeq = item.get('3004,0060')?.items ?? [];
        const refNum = refSeq.length > 0 ? getNum(refSeq[0], view, '3006,0084', 0) : 0;
        const roi = rois.get(refNum);
        const name = roi?.name || `ROI_${refNum || structures.length + 1}`;
        const bio = inferRoleAndBio(name, roi?.interpretedType ?? '');
        const binWidth = getNum(item, view, '3004,0054', 0.1);
        const rawDvh = getNumArray(item, view, '3004,0058');

        // DICOM DVH data is pairs of (dose_bin_width, volume) or cumulative volume array
        const points: DvhPoint[] = [];
        const maxVol = rawDvh[1] ?? 100;
        for (let i = 0; i < rawDvh.length; i += 2) {
          const d = (i / 2) * binWidth;
          const vPct = maxVol > 0 ? (rawDvh[i + 1] / maxVol) * 100 : 0;
          points.push({ doseGy: Number(d.toFixed(2)), volumePct: Number(vPct.toFixed(2)) });
        }
        if (points.length >= 2) {
          structures.push({
            id: `dcm_${refNum || structures.length}`,
            name,
            role: bio.role,
            volumeCc: Number(maxVol.toFixed(1)),
            alphaBeta: bio.alphaBeta,
            eudA: bio.eudA,
            td50OrTcd50: bio.td50,
            gamma50OrM: bio.gamma50OrM,
            dvh: points,
          });
        }
      }
    } else if (structDs) {
      // Compute 3D DVH from RTDOSE PixelData + RTSTRUCT Contours
      const rows = getNum(ds, view, '0028,0010', 0);
      const cols = getNum(ds, view, '0028,0011', 0);
      const frames = getNum(ds, view, '0028,0008', 1);
      const bits = getNum(ds, view, '0028,0100', 16);
      const scaling = getNum(ds, view, '3004,000E', 1e-5);
      const spacing = getNumArray(ds, view, '0028,0030');
      const ipp = getNumArray(ds, view, '0020,0032');
      const zOffsets = getNumArray(ds, view, '3004,000C');
      const pixelEl = ds.get('7FE0,0010');

      if (pixelEl && rows > 0 && cols > 0 && spacing.length >= 2 && ipp.length >= 3) {
        const dy = spacing[0];
        const dx = spacing[1];
        const x0 = ipp[0];
        const y0 = ipp[1];
        const z0 = ipp[2];
        const dz = zOffsets.length > 1 ? Math.abs(zOffsets[1] - zOffsets[0]) : 3.0;
        const voxelVolCc = (dx * dy * dz) / 1000.0;

        const getVoxelDose = (r: number, c: number, f: number): number => {
          const idx = (f * rows + r) * cols + c;
          const byteOff = pixelEl.dataOffset + idx * (bits === 32 ? 4 : 2);
          if (byteOff + (bits === 32 ? 4 : 2) > view.byteLength) return 0;
          const raw = bits === 32 ? view.getUint32(byteOff, true) : view.getUint16(byteOff, true);
          return raw * scaling;
        };

        // Compute body PIV & V50%Rx
        let pivVox = 0;
        let v50Vox = 0;
        const step = Math.max(1, Math.floor((rows * cols * frames) / 200000));
        for (let f = 0; f < frames; f += 1) {
          for (let r = 0; r < rows; r += step) {
            for (let c = 0; c < cols; c += step) {
              const d = getVoxelDose(r, c, f);
              if (d >= rxDoseGy) pivVox += step * step;
              if (d >= 0.5 * rxDoseGy) v50Vox += step * step;
            }
          }
        }
        if (pivVox > 0) pivCc = Number((pivVox * voxelVolCc).toFixed(1));
        if (v50Vox > 0) v50RxCc = Number((v50Vox * voxelVolCc).toFixed(1));

        // Sample each ROI
        for (const roi of rois.values()) {
          if (roi.contours.length === 0) continue;
          const bio = inferRoleAndBio(roi.name, roi.interpretedType);
          const sampledDoses: number[] = [];

          for (const contour of roi.contours) {
            // Find nearest z frame
            let bestF = 0;
            let bestDist = Infinity;
            for (let f = 0; f < frames; f++) {
              const fz = z0 + (zOffsets[f] ?? f * dz);
              const dist = Math.abs(fz - contour.z);
              if (dist < bestDist) {
                bestDist = dist;
                bestF = f;
              }
            }
            if (bestDist > dz * 1.5) continue;

            // Bounding box in pixel coords
            let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
            for (let i = 0; i < contour.points.length; i += 3) {
              minX = Math.min(minX, contour.points[i]);
              maxX = Math.max(maxX, contour.points[i]);
              minY = Math.min(minY, contour.points[i + 1]);
              maxY = Math.max(maxY, contour.points[i + 1]);
            }

            const cMin = Math.max(0, Math.floor((minX - x0) / dx));
            const cMax = Math.min(cols - 1, Math.ceil((maxX - x0) / dx));
            const rMin = Math.max(0, Math.floor((minY - y0) / dy));
            const rMax = Math.min(rows - 1, Math.ceil((maxY - y0) / dy));

            for (let r = rMin; r <= rMax; r++) {
              const py = y0 + r * dy;
              for (let c = cMin; c <= cMax; c++) {
                const px = x0 + c * dx;
                if (pointInPolygon(px, py, contour.points)) {
                  sampledDoses.push(getVoxelDose(r, c, bestF));
                }
              }
            }
          }

          if (sampledDoses.length > 0) {
            sampledDoses.sort((a, b) => a - b);
            const maxD = sampledDoses[sampledDoses.length - 1];
            const bins = 25;
            const dvh: DvhPoint[] = [];
            for (let b = 0; b <= bins; b++) {
              const thresh = (maxD / bins) * b;
              const countAbove = sampledDoses.filter((v) => v >= thresh).length;
              dvh.push({
                doseGy: Number(thresh.toFixed(2)),
                volumePct: Number(((countAbove / sampledDoses.length) * 100).toFixed(1)),
              });
            }
            structures.push({
              id: `roi_${roi.number}`,
              name: roi.name,
              role: bio.role,
              volumeCc: Number((sampledDoses.length * voxelVolCc).toFixed(1)),
              alphaBeta: bio.alphaBeta,
              eudA: bio.eudA,
              td50OrTcd50: bio.td50,
              gamma50OrM: bio.gamma50OrM,
              dvh,
            });
          }
        }
      }
    }
  }

  // Fallback if only RTPLAN/RTSTRUCT uploaded without RTDOSE
  if (structures.length === 0) {
    if (rois.size > 0) {
      summaryLog.push('ℹ Chưa có file RTDOSE 3D — tạo đường cong DVH tham chiếu theo liều kê toa cho các cấu trúc RTSTRUCT.');
      for (const roi of Array.from(rois.values()).slice(0, 8)) {
        const bio = inferRoleAndBio(roi.name, roi.interpretedType);
        const isPtv = bio.role === 'PTV';
        structures.push({
          id: `roi_${roi.number}`,
          name: roi.name,
          role: bio.role,
          volumeCc: 45.0,
          alphaBeta: bio.alphaBeta,
          eudA: bio.eudA,
          td50OrTcd50: bio.td50,
          gamma50OrM: bio.gamma50OrM,
          dvh: isPtv
            ? [
                { doseGy: 0, volumePct: 100 },
                { doseGy: rxDoseGy * 0.95, volumePct: 96 },
                { doseGy: rxDoseGy, volumePct: 90 },
                { doseGy: rxDoseGy * 1.05, volumePct: 2 },
                { doseGy: rxDoseGy * 1.07, volumePct: 0 },
              ]
            : [
                { doseGy: 0, volumePct: 100 },
                { doseGy: rxDoseGy * 0.25, volumePct: 50 },
                { doseGy: rxDoseGy * 0.5, volumePct: 10 },
                { doseGy: rxDoseGy * 0.65, volumePct: 0 },
              ],
        });
      }
    } else {
      throw new Error('Không trích xuất được cấu trúc DVH từ bộ file đã chọn.');
    }
  }

  return {
    summaryLog,
    dataset: {
      id: `dcm_${Date.now()}`,
      patientName,
      patientId,
      planLabel,
      siteLabel: `DICOM-RT Import (${planLabel})`,
      rxDoseGy: Number(rxDoseGy.toFixed(2)),
      fractions,
      dosePerFxGy: Number((rxDoseGy / Math.max(1, fractions)).toFixed(2)),
      pivCc,
      v50RxCc,
      complexity,
      structures,
    },
  };
}
