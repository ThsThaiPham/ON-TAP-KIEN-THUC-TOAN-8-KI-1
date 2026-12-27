import React, { useMemo } from 'react';
import katex from 'katex';

interface MathRendererProps {
  text: string;
  className?: string;
}

function renderFormattedText(segment: string, keyPrefix: string): React.ReactNode[] {
  // Support **bold** segments in plain text without breaking math
  const boldRegex = /(\*\*[^*]+?\*\*)/g;
  const subTokens = segment.split(boldRegex);
  return subTokens.map((sub, idx) => {
    if (sub.startsWith('**') && sub.endsWith('**') && sub.length > 4) {
      return (
        <strong key={`${keyPrefix}-b-${idx}`} className="font-bold text-slate-900">
          {sub.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{sub}</React.Fragment>;
  });
}

export const MathRenderer: React.FC<MathRendererProps> = ({ text, className = '' }) => {
  const parts = useMemo(() => {
    if (!text) return [];
    const normalized = text.normalize('NFC');
    // Split text by $$...$$ (block math) or $...$ (inline math)
    const regex = /(\$\$[\s\S]*?\$\$|\$[^\$]+?\$)/g;
    const tokens = normalized.split(regex);

    return tokens.map((token, index) => {
      if (token.startsWith('$$') && token.endsWith('$$')) {
        const math = token.slice(2, -2).trim();
        try {
          const html = katex.renderToString(math, {
            displayMode: true,
            throwOnError: false,
            strict: 'ignore',
          });
          return (
            <span
              key={index}
              dangerouslySetInnerHTML={{ __html: html }}
              className="my-1.5 block text-center overflow-x-auto"
            />
          );
        } catch {
          return <span key={index}>{token}</span>;
        }
      } else if (token.startsWith('$') && token.endsWith('$')) {
        // Render \frac cleanly as \dfrac in inline math for crisp Vietnamese textbook legibility
        const rawMath = token.slice(1, -1).trim();
        const math = rawMath.replace(/\\frac(?=\{)/g, '\\dfrac');
        try {
          const html = katex.renderToString(math, {
            displayMode: false,
            throwOnError: false,
            strict: 'ignore',
          });
          return (
            <span
              key={index}
              dangerouslySetInnerHTML={{ __html: html }}
              className="inline-block align-middle mx-0.5 my-0.5"
            />
          );
        } catch {
          return <span key={index}>{token}</span>;
        }
      }
      return <React.Fragment key={index}>{renderFormattedText(token, `p-${index}`)}</React.Fragment>;
    });
  }, [text]);

  return <span className={`leading-relaxed ${className}`}>{parts}</span>;
};
