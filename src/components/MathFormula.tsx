import React, { useMemo } from 'react';
import katex from 'katex';

interface MathFormulaProps {
  tex: string;
  block?: boolean;
  className?: string;
}

export const MathFormula: React.FC<MathFormulaProps> = ({
  tex,
  block = false,
  className = '',
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: block,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return tex;
    }
  }, [tex, block]);

  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
};

interface InlineRichTextProps {
  text: string;
  className?: string;
}

/**
 * Renders prose containing inline $...$ LaTeX segments cleanly via KaTeX.
 */
export const InlineRichText: React.FC<InlineRichTextProps> = ({ text, className = '' }) => {
  const parts = useMemo(() => text.split(/(\$[^$]+\$)/g), [text]);
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
          return <MathFormula key={idx} tex={part.slice(1, -1)} />;
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
