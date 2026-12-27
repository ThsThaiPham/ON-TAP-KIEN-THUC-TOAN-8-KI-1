import { Question, QuestionLevel } from '../../types';

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x === 0 ? 1 : x;
}

export function formatVnNumber(n: number, maxDecimals = 2): string {
  const rounded = Math.round(n * Math.pow(10, maxDecimals)) / Math.pow(10, maxDecimals);
  if (Object.is(rounded, -0)) return '0';
  return String(rounded).replace('.', ',');
}

export function formatFractionLatex(num: number, den: number): string {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  if (num === 0) return '0';
  const g = gcd(num, den);
  const n = num / g;
  const d = den / g;
  if (d === 1) return `${n}`;
  if (n < 0) return `-\\frac{${Math.abs(n)}}{${d}}`;
  return `\\frac{${n}}{${d}}`;
}

export function formatSignedTerm(coef: number, vars: string, isFirst = false): string {
  if (coef === 0) return '';
  const abs = Math.abs(coef);
  const sign = coef < 0 ? (isFirst ? '-' : ' - ') : (isFirst ? '' : ' + ');
  if (!vars) return `${sign}${abs}`;
  const coefStr = abs === 1 ? '' : `${abs}`;
  return `${sign}${coefStr}${vars}`;
}

export function formatPoly(terms: Array<{ coef: number; vars: string }>): string {
  const nonZero = terms.filter(t => t.coef !== 0);
  if (nonZero.length === 0) return '0';
  return nonZero
    .map((t, idx) => formatSignedTerm(t.coef, t.vars, idx === 0))
    .join('');
}

export function formatPower(variable: string, exp: number): string {
  if (exp === 0) return '';
  if (exp === 1) return variable;
  return `${variable}^${exp}`;
}

export function formatLinear(a: number, b: number, variable = 'x'): string {
  return formatPoly([
    { coef: a, vars: variable },
    { coef: b, vars: '' },
  ]);
}

export function formatQuadratic(a: number, b: number, c: number, variable = 'x'): string {
  return formatPoly([
    { coef: a, vars: `${variable}^2` },
    { coef: b, vars: variable },
    { coef: c, vars: '' },
  ]);
}

export function formatSignedConst(n: number): string {
  return n >= 0 ? `+ ${n}` : `- ${Math.abs(n)}`;
}

function generateSmartFallback(correctOption: string, offset: number): string {
  // Handle simple fractions like $\frac{a}{b}$
  const fracMatch = correctOption.match(/^\$(-?)\\frac\{(\d+)\}\{(\d+)\}\$$/);
  if (fracMatch) {
    const sign = fracMatch[1] === '-' ? -1 : 1;
    const num = Number(fracMatch[2]) * sign;
    const den = Number(fracMatch[3]);
    return `$${formatFractionLatex(num + offset, den + (offset % 2 === 0 ? 1 : 0))}$`;
  }

  // Handle options containing a number inside $...$ (e.g. $20\text{ cm}$, $50\%$, $n = 3$, $44$ sản phẩm, Tăng $5\%$)
  const numMatch = correctOption.match(/(-?\d+(?:,\d+)?)/);
  if (numMatch && numMatch.index !== undefined) {
    const raw = numMatch[1];
    const hasComma = raw.includes(',');
    const val = Number(raw.replace(',', '.'));
    if (!Number.isNaN(val)) {
      const delta = offset % 2 === 1 ? Math.ceil(offset / 2) * 2 : -Math.ceil(offset / 2) * 2;
      let nextVal = val + delta;
      // Keep positive quantities positive (lengths, percentages, angles, counts)
      const keepPositive =
        val > 0 &&
        /cm|m\^2|\\%|\^\\circ|học sinh|sản phẩm|chiếc|giá trị|n =/i.test(correctOption);
      if (keepPositive && nextVal <= 0) {
        nextVal = val + Math.abs(delta) + offset;
      }
      const formatted = hasComma ? formatVnNumber(nextVal) : String(Math.round(nextVal));
      return (
        correctOption.slice(0, numMatch.index) +
        formatted +
        correctOption.slice(numMatch.index + raw.length)
      );
    }
  }

  return `${correctOption} + ${offset}`;
}

/**
 * Ensures 4 distinct options and deterministically places the correct answer
 * at position `seed % 4` to balance A/B/C/D distribution.
 */
export function buildQuestion(params: {
  id: string;
  chapterId: string;
  lessonId: string;
  level: QuestionLevel;
  content: string;
  correctOption: string;
  distractors: string[];
  explanation: string;
  seed: number;
}): Question {
  const uniqueDistractors: string[] = [];
  const seen = new Set<string>([params.correctOption.trim()]);

  for (const d of params.distractors) {
    const clean = d.trim();
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      uniqueDistractors.push(d);
    }
    if (uniqueDistractors.length === 3) break;
  }

  let fallbackIdx = 1;
  while (uniqueDistractors.length < 3 && fallbackIdx < 40) {
    const candidate = generateSmartFallback(params.correctOption, fallbackIdx);
    const clean = candidate.trim();
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      uniqueDistractors.push(candidate);
    }
    fallbackIdx++;
  }

  const targetIndex = Math.abs(params.seed) % 4;
  const options: string[] = [];
  let dIdx = 0;
  for (let i = 0; i < 4; i++) {
    if (i === targetIndex) {
      options.push(params.correctOption);
    } else {
      options.push(uniqueDistractors[dIdx++]);
    }
  }

  return {
    id: params.id,
    chapterId: params.chapterId,
    lessonId: params.lessonId,
    level: params.level,
    content: params.content,
    options,
    correctAnswer: targetIndex,
    explanation: params.explanation,
  };
}

/**
 * Takes exactly `count` unique questions from an array of generator functions,
 * cycling round-robin across templates so every topic is evenly represented.
 */
export function collectFromTemplates(
  templates: Array<(variant: number) => Question>,
  count: number,
  existingContents?: Set<string>
): Question[] {
  const results: Question[] = [];
  const seenContents = existingContents ?? new Set<string>();
  const variantCounters = templates.map(() => 0);
  let tIdx = 0;
  let guard = 0;
  const maxGuard = count * 25 + 500;

  while (results.length < count && guard < maxGuard) {
    guard++;
    const idx = tIdx % templates.length;
    const v = variantCounters[idx]++;
    const q = templates[idx](v);
    if (!seenContents.has(q.content)) {
      seenContents.add(q.content);
      results.push(q);
    }
    tIdx++;
  }
  return results;
}
