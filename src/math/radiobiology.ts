import type {
  CalendarDayEntry,
  CalendarDayStatus,
  GapCompensationResult,
  GapParams,
} from '../types/radiobiology';

export function sfSingle(D: number, alpha: number, alphaBeta: number): number {
  if (D <= 0) return 1.0;
  const beta = alpha / alphaBeta;
  return Math.exp(-(alpha * D + beta * D * D));
}

export function sfFractionated(D: number, d: number, alpha: number, alphaBeta: number): number {
  if (D <= 0 || d <= 0) return 1.0;
  const beta = alpha / alphaBeta;
  return Math.exp(-D * (alpha + beta * d));
}

export function calcBED(D: number, d: number, alphaBeta: number): number {
  if (D <= 0 || alphaBeta <= 0) return 0;
  return D * (1 + d / alphaBeta);
}

export function calcEQD2(D: number, d: number, alphaBeta: number): number {
  if (D <= 0 || alphaBeta <= 0) return 0;
  return D * ((d + alphaBeta) / (2 + alphaBeta));
}

export function bedToEqd2(bed: number, alphaBeta: number): number {
  if (bed <= 0 || alphaBeta <= 0) return 0;
  return bed / (1 + 2 / alphaBeta);
}

export function solveDosePerFraction(targetBED: number, n2: number, alphaBeta: number): number {
  if (targetBED <= 0 || n2 <= 0 || alphaBeta <= 0) return 0;
  const discriminant = 1 + (4 * targetBED) / (n2 * alphaBeta);
  return (alphaBeta / 2) * (Math.sqrt(discriminant) - 1);
}

export function solveNumFractions(targetBED: number, d2: number, alphaBeta: number): number {
  if (targetBED <= 0 || d2 <= 0 || alphaBeta <= 0) return 0;
  return targetBED / (d2 * (1 + d2 / alphaBeta));
}

export function calcTimeCorrectedBED(
  n: number,
  d: number,
  alphaBeta: number,
  T: number,
  Tk: number,
  K: number
): number {
  const physicalBED = n * d * (1 + d / alphaBeta);
  const repopLoss = K * Math.max(0, T - Tk);
  return physicalBED - repopLoss;
}

// --- UTC Date Helpers (avoids DST / local timezone shifts) ---
export function parseUTCDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y || 2026, (m || 1) - 1, d || 1));
}

export function formatUTCDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysUTC(dateStr: string, days: number): string {
  const dt = parseUTCDate(dateStr);
  dt.setUTCDate(dt.getUTCDate() + days);
  return formatUTCDate(dt);
}

export function diffDaysUTC(startStr: string, endStr: string): number {
  const a = parseUTCDate(startStr).getTime();
  const b = parseUTCDate(endStr).getTime();
  return Math.round((b - a) / 86400000);
}

export function getDayOfWeekUTC(dateStr: string): number {
  return parseUTCDate(dateStr).getUTCDay(); // 0=Sun .. 6=Sat
}

function isWeekend(dow: number): boolean {
  return dow === 0 || dow === 6;
}

/**
 * Generates a daily calendar schedule from startDate until all fractions are delivered.
 */
function buildSchedule(options: {
  startDate: string;
  nPlanned: number;
  dPlanned: number;
  gapStartDate: string;
  gapDays: number;
  abTumor: number;
  Tk: number;
  K: number;
  mode: 'planned' | 'uncomp' | 'bid' | 'weekend' | 'hypo' | 'extra_fx';
  plannedEndDate?: string;
  dNew?: number;
  extraFx?: number;
}): CalendarDayEntry[] {
  const {
    startDate,
    nPlanned,
    dPlanned,
    gapStartDate,
    gapDays,
    abTumor,
    Tk,
    K,
    mode,
    plannedEndDate,
    dNew = dPlanned,
    extraFx = 0,
  } = options;

  const totalTargetFx = mode === 'extra_fx' ? nPlanned + extraFx : nPlanned;
  const gapEndDate = addDaysUTC(gapStartDate, gapDays - 1);

  const entries: CalendarDayEntry[] = [];
  let fxDelivered = 0;
  let physBedCum = 0;
  let dayIdx = 0;

  // Count available weekdays after gap up to plannedEndDate for BID distribution
  let availableWeekdaysForBid = 0;
  let preGapDelivered = 0;
  if (mode === 'bid' && plannedEndDate) {
    let probe = startDate;
    while (probe <= plannedEndDate) {
      const dow = getDayOfWeekUTC(probe);
      if (!isWeekend(dow)) {
        if (probe < gapStartDate) {
          if (preGapDelivered < nPlanned) preGapDelivered++;
        } else if (probe > gapEndDate) {
          availableWeekdaysForBid++;
        }
      }
      probe = addDaysUTC(probe, 1);
    }
  }
  const remainingForBid = Math.max(0, nPlanned - preGapDelivered);
  const bidDaysNeeded = Math.max(0, remainingForBid - availableWeekdaysForBid);
  let bidDaysAssigned = 0;

  // Safety cap 250 days
  while (fxDelivered < totalTargetFx && dayIdx < 250) {
    const curDate = addDaysUTC(startDate, dayIdx);
    const dow = getDayOfWeekUTC(curDate);
    const weekend = isWeekend(dow);

    let status: CalendarDayStatus = 'weekend_off';
    const fxNumbers: number[] = [];
    let doseToday = 0;

    if (mode !== 'planned' && curDate >= gapStartDate && curDate <= gapEndDate) {
      status = 'gap';
    } else if (mode === 'planned') {
      if (!weekend) {
        fxDelivered++;
        fxNumbers.push(fxDelivered);
        doseToday = dPlanned;
        status = 'planned_remaining';
      }
    } else if (curDate < gapStartDate) {
      if (!weekend) {
        fxDelivered++;
        fxNumbers.push(fxDelivered);
        doseToday = dPlanned;
        status = 'delivered';
      }
    } else {
      // Post-gap scheduling
      if (mode === 'uncomp') {
        if (!weekend) {
          fxDelivered++;
          fxNumbers.push(fxDelivered);
          doseToday = dPlanned;
          status = 'planned_remaining';
        }
      } else if (mode === 'hypo') {
        if (!weekend) {
          fxDelivered++;
          fxNumbers.push(fxDelivered);
          doseToday = dNew;
          status = 'hypo';
        }
      } else if (mode === 'extra_fx') {
        if (!weekend) {
          fxDelivered++;
          fxNumbers.push(fxDelivered);
          doseToday = dPlanned;
          status = fxDelivered > nPlanned ? 'extra_fx' : 'planned_remaining';
        }
      } else if (mode === 'weekend') {
        fxDelivered++;
        fxNumbers.push(fxDelivered);
        doseToday = dPlanned;
        status = weekend ? 'weekend_comp' : 'planned_remaining';
      } else if (mode === 'bid') {
        if (!weekend) {
          const remainingLeft = totalTargetFx - fxDelivered;
          const doBidToday = bidDaysAssigned < bidDaysNeeded && remainingLeft >= 2;
          if (doBidToday) {
            bidDaysAssigned++;
            fxDelivered++;
            fxNumbers.push(fxDelivered);
            fxDelivered++;
            fxNumbers.push(fxDelivered);
            doseToday = dPlanned * 2;
            status = 'bid';
          } else {
            fxDelivered++;
            fxNumbers.push(fxDelivered);
            doseToday = dPlanned;
            status = 'planned_remaining';
          }
        }
      }
    }

    if (fxNumbers.length > 0) {
      const dPerFx = doseToday / fxNumbers.length;
      physBedCum += fxNumbers.length * dPerFx * (1 + dPerFx / abTumor);
    }

    const repopLoss = K * Math.max(0, dayIdx - Tk);
    entries.push({
      date: curDate,
      dayOfWeek: dow,
      dayIndex: dayIdx,
      status,
      fxNumbers,
      doseToday,
      cumBedTumor: Number((physBedCum - repopLoss).toFixed(2)),
    });

    dayIdx++;
  }

  return entries;
}

export function calcGapCompensation(params: GapParams): GapCompensationResult {
  const { startDate, nPlanned, dPlanned, Tk, K, gapStartDate, gapDays, abTumor, abOar } = params;

  const DPlanned = nPlanned * dPlanned;

  // 1. Planned Schedule (Mon-Fri)
  const plannedSchedule = buildSchedule({
    startDate,
    nPlanned,
    dPlanned,
    gapStartDate,
    gapDays,
    abTumor,
    Tk,
    K,
    mode: 'planned',
  });
  const plannedEndDate = plannedSchedule[plannedSchedule.length - 1]?.date ?? startDate;
  const TPlanned = diffDaysUTC(startDate, plannedEndDate);
  const bedTarget = calcTimeCorrectedBED(nPlanned, dPlanned, abTumor, TPlanned, Tk, K);
  const oarBedPlanned = calcBED(DPlanned, dPlanned, abOar);
  const oarEqd2Planned = bedToEqd2(oarBedPlanned, abOar);

  // 2. Uncompensated Schedule
  const uncompSchedule = buildSchedule({
    startDate,
    nPlanned,
    dPlanned,
    gapStartDate,
    gapDays,
    abTumor,
    Tk,
    K,
    mode: 'uncomp',
  });
  const uncompEndDate = uncompSchedule[uncompSchedule.length - 1]?.date ?? plannedEndDate;
  const TDelayed = diffDaysUTC(startDate, uncompEndDate);
  const bedUncompensated = calcTimeCorrectedBED(nPlanned, dPlanned, abTumor, TDelayed, Tk, K);
  const bedLoss = Math.max(0, bedTarget - bedUncompensated);
  const eqd2Loss = bedToEqd2(bedLoss, abTumor);

  const nDelivered = uncompSchedule.filter((e) => e.status === 'delivered').reduce((acc, e) => acc + e.fxNumbers.length, 0);
  const nRemaining = Math.max(1, nPlanned - nDelivered);

  // Strategy 1: BID on remaining weekdays to finish on plannedEndDate
  const bidSchedule = buildSchedule({
    startDate,
    nPlanned,
    dPlanned,
    gapStartDate,
    gapDays,
    abTumor,
    Tk,
    K,
    mode: 'bid',
    plannedEndDate,
  });
  const bidEndDate = bidSchedule[bidSchedule.length - 1]?.date ?? plannedEndDate;
  const tFinalBid = diffDaysUTC(startDate, bidEndDate);
  const bidDaysCount = bidSchedule.filter((e) => e.status === 'bid').length;
  const bedBid = calcTimeCorrectedBED(nPlanned, dPlanned, abTumor, tFinalBid, Tk, K);

  // Strategy 2: Weekend treatments (Mon-Sun after gap)
  const weekendSchedule = buildSchedule({
    startDate,
    nPlanned,
    dPlanned,
    gapStartDate,
    gapDays,
    abTumor,
    Tk,
    K,
    mode: 'weekend',
  });
  const weekendEndDate = weekendSchedule[weekendSchedule.length - 1]?.date ?? uncompEndDate;
  const tFinalWeekend = diffDaysUTC(startDate, weekendEndDate);
  const weekendDaysUsed = weekendSchedule.filter((e) => e.status === 'weekend_comp').length;
  const bedWeekend = calcTimeCorrectedBED(nPlanned, dPlanned, abTumor, tFinalWeekend, Tk, K);

  // Strategy 3: Increase d_new on remaining weekdays (same endDate as uncompensated)
  const bedDelivered = calcBED(nDelivered * dPlanned, dPlanned, abTumor);
  const repopDelayed = K * Math.max(0, TDelayed - Tk);
  const requiredRemainingBED = bedTarget + repopDelayed - bedDelivered;
  const dNewS3 = solveDosePerFraction(requiredRemainingBED, nRemaining, abTumor);
  const hypoSchedule = buildSchedule({
    startDate,
    nPlanned,
    dPlanned,
    gapStartDate,
    gapDays,
    abTumor,
    Tk,
    K,
    mode: 'hypo',
    dNew: dNewS3,
  });
  const oarBedS3 =
    calcBED(nDelivered * dPlanned, dPlanned, abOar) + calcBED(nRemaining * dNewS3, dNewS3, abOar);
  const oarEqd2S3 = bedToEqd2(oarBedS3, abOar);

  // Strategy 4: Add extra fractions at the end on Mon-Fri calendar until BED >= bedTarget
  let extraFx = 0;
  let extraSchedule = uncompSchedule;
  let tFinalS4 = TDelayed;
  let bedS4 = bedUncompensated;

  if (bedLoss > 0.05) {
    for (let candidate = 1; candidate <= 15; candidate++) {
      const sched = buildSchedule({
        startDate,
        nPlanned,
        dPlanned,
        gapStartDate,
        gapDays,
        abTumor,
        Tk,
        K,
        mode: 'extra_fx',
        extraFx: candidate,
      });
      const endDt = sched[sched.length - 1]?.date ?? uncompEndDate;
      const tEnd = diffDaysUTC(startDate, endDt);
      const bedVal = calcTimeCorrectedBED(nPlanned + candidate, dPlanned, abTumor, tEnd, Tk, K);
      extraFx = candidate;
      extraSchedule = sched;
      tFinalS4 = tEnd;
      bedS4 = bedVal;
      if (bedVal >= bedTarget) break;
    }
  }
  const extraEndDate = extraSchedule[extraSchedule.length - 1]?.date ?? uncompEndDate;
  const oarBedS4 = calcBED((nPlanned + extraFx) * dPlanned, dPlanned, abOar);
  const oarEqd2S4 = bedToEqd2(oarBedS4, abOar);

  return {
    DPlanned,
    TPlanned,
    plannedEndDate,
    bedTarget,
    oarEqd2Planned,
    nDelivered,
    nRemaining,
    TDelayed,
    uncompEndDate,
    bedUncompensated,
    bedLoss,
    eqd2Loss,
    plannedSchedule,
    uncompSchedule,
    strategies: {
      bid: {
        id: 'bid',
        name: 'Phương án 1: Xạ trị 2 lần/ngày (BID)',
        endDate: bidEndDate,
        tFinal: tFinalBid,
        dNew: dPlanned,
        nTotal: nPlanned,
        bidDays: bidDaysCount,
        bedTumor: bedBid,
        oarEqd2: oarEqd2Planned,
        oarDeltaPct: 0,
        feasible: tFinalBid <= TPlanned + 1 && bidDaysCount > 0,
        schedule: bidSchedule,
      },
      weekend: {
        id: 'weekend',
        name: 'Phương án 2: Xạ trị bù Thứ 7 / Chủ nhật',
        endDate: weekendEndDate,
        tFinal: tFinalWeekend,
        dNew: dPlanned,
        nTotal: nPlanned,
        weekendDaysUsed,
        bedTumor: bedWeekend,
        bedShortfall: Math.max(0, bedTarget - bedWeekend),
        oarEqd2: oarEqd2Planned,
        oarDeltaPct: 0,
        feasible: weekendDaysUsed > 0,
        schedule: weekendSchedule,
      },
      hypo: {
        id: 'hypo',
        name: 'Phương án 3: Tăng liều mỗi phân liều (d_new)',
        endDate: uncompEndDate,
        tFinal: TDelayed,
        dNew: dNewS3,
        nTotal: nPlanned,
        nRemaining,
        bedTumor: bedTarget,
        oarEqd2: oarEqd2S3,
        oarDeltaPct:
          oarEqd2Planned > 0 ? ((oarEqd2S3 - oarEqd2Planned) / oarEqd2Planned) * 100 : 0,
        feasible: dNewS3 > 0 && dNewS3 <= dPlanned * 1.6,
        schedule: hypoSchedule,
      },
      extra_fx: {
        id: 'extra_fx',
        name: 'Phương án 4: Thêm buổi xạ trị cuối liệu trình',
        endDate: extraEndDate,
        tFinal: tFinalS4,
        dNew: dPlanned,
        extraFx,
        nTotal: nPlanned + extraFx,
        bedTumor: bedS4,
        oarEqd2: oarEqd2S4,
        oarDeltaPct:
          oarEqd2Planned > 0 ? ((oarEqd2S4 - oarEqd2Planned) / oarEqd2Planned) * 100 : 0,
        feasible: extraFx > 0 && bedS4 >= bedTarget - 0.1,
        schedule: extraSchedule,
      },
    },
  };
}

export function calcOER(pO2: number, m = 2.9, kO2 = 3.0): number {
  if (pO2 <= 0) return 1.0;
  return (m * pO2 + kO2) / (pO2 + kO2);
}
