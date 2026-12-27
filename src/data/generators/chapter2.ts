import { Question } from '../../types';
import {
  buildQuestion,
  collectFromTemplates,
  formatPoly,
  formatSignedConst,
} from './helpers';

const CHAPTER_ID = 'chuong-2';

export function generateChapter2Questions(
  needed: {
    nhan_biet: number;
    thong_hieu: number;
    van_dung: number;
  },
  existingContents?: Set<string>
): Question[] {
  let idCounter = 100;
  const nextId = (prefix: string) => `q2-${prefix}-${idCounter++}`;

  // =========================================================
  // NHẬN BIẾT (7 hằng đẳng thức đáng nhớ & nhận diện nhân tử)
  // =========================================================
  const nbTemplates: Array<(v: number) => Question> = [
    // 1. Khai triển (x + a)^2 hoặc (x - a)^2
    (v) => {
      const a = (v % 14) + 2;
      const isMinus = Math.floor(v / 14) % 2 === 1;
      const sign = isMinus ? '-' : '+';
      const mid = isMinus ? -2 * a : 2 * a;
      const ans = formatPoly([
        { coef: 1, vars: 'x^2' },
        { coef: mid, vars: 'x' },
        { coef: a * a, vars: '' },
      ]);
      const w1 = formatPoly([
        { coef: 1, vars: 'x^2' },
        { coef: -mid, vars: 'x' },
        { coef: a * a, vars: '' },
      ]);
      const w2 = formatPoly([
        { coef: 1, vars: 'x^2' },
        { coef: isMinus ? -a : a, vars: 'x' },
        { coef: a * a, vars: '' },
      ]);
      const w3 = formatPoly([
        { coef: 1, vars: 'x^2' },
        { coef: mid, vars: 'x' },
        { coef: -a * a, vars: '' },
      ]);
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-6',
        level: 'nhan_biet',
        content: `Khai triển hằng đẳng thức $(x ${sign} ${a})^2$ ta được:`,
        correctOption: `$${ans}$`,
        distractors: [`$${w1}$`, `$${w2}$`, `$${w3}$`],
        explanation: `Áp dụng hằng đẳng thức bình phương của một ${isMinus ? 'hiệu' : 'tổng'}: $(x ${sign} ${a})^2 = x^2 ${sign} 2 \\cdot x \\cdot ${a} + ${a}^2 = ${ans}$.`,
        seed: v + 1,
      });
    },
    // 2. Viết hiệu hai bình phương x^2 - a^2 thành tích
    (v) => {
      const a = (v % 15) + 2;
      const k = Math.floor(v / 15) % 3 + 1; // 1, 2, 3
      const leftTerm = k === 1 ? 'x^2' : `${k * k}x^2`;
      const base = k === 1 ? 'x' : `${k}x`;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-6',
        level: 'nhan_biet',
        content: `Viết đa thức $${leftTerm} - ${a * a}$ dưới dạng tích ta được:`,
        correctOption: `$(${base} - ${a})(${base} + ${a})$`,
        distractors: [
          `$(${base} - ${a})^2$`,
          `$(${base} + ${a})^2$`,
          `$(${base} - ${a * a})(${base} + ${a * a})$`,
        ],
        explanation: `Áp dụng hiệu hai bình phương $A^2 - B^2 = (A - B)(A + B)$: $${leftTerm} - ${a * a} = (${base})^2 - ${a}^2 = (${base} - ${a})(${base} + ${a})$.`,
        seed: v + 3,
      });
    },
    // 3. Khai triển lập phương (x + a)^3 hoặc (x - a)^3
    (v) => {
      const a = (v % 6) + 1;
      const isMinus = Math.floor(v / 6) % 2 === 1;
      const sign = isMinus ? '-' : '+';
      const c2 = isMinus ? -3 * a : 3 * a;
      const c1 = 3 * a * a;
      const c0 = isMinus ? -a * a * a : a * a * a;
      const ans = formatPoly([
        { coef: 1, vars: 'x^3' },
        { coef: c2, vars: 'x^2' },
        { coef: c1, vars: 'x' },
        { coef: c0, vars: '' },
      ]);
      const w1 = formatPoly([
        { coef: 1, vars: 'x^3' },
        { coef: -c2, vars: 'x^2' },
        { coef: c1, vars: 'x' },
        { coef: c0, vars: '' },
      ]);
      const w2 = formatPoly([
        { coef: 1, vars: 'x^3' },
        { coef: isMinus ? -a : a, vars: 'x^2' },
        { coef: a * a, vars: 'x' },
        { coef: c0, vars: '' },
      ]);
      const w3 = formatPoly([
        { coef: 1, vars: 'x^3' },
        { coef: c2, vars: 'x^2' },
        { coef: -c1, vars: 'x' },
        { coef: c0, vars: '' },
      ]);
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-7',
        level: 'nhan_biet',
        content: `Khai triển biểu thức $(x ${sign} ${a})^3$ theo hằng đẳng thức ta được:`,
        correctOption: `$${ans}$`,
        distractors: [`$${w1}$`, `$${w2}$`, `$${w3}$`],
        explanation: `Áp dụng lập phương của một ${isMinus ? 'hiệu' : 'tổng'}: $(x ${sign} ${a})^3 = x^3 ${sign} 3x^2 \\cdot ${a} + 3x \\cdot ${a}^2 ${sign} ${a}^3 = ${ans}$.`,
        seed: v + 5,
      });
    },
    // 4. Tổng và hiệu hai lập phương x^3 +- a^3
    (v) => {
      const a = (v % 8) + 2;
      const isMinus = Math.floor(v / 8) % 2 === 1;
      const sign = isMinus ? '-' : '+';
      const opp = isMinus ? '+' : '-';
      const a3 = a * a * a;
      const a2 = a * a;
      const ans = `(x ${sign} ${a})(x^2 ${opp} ${a}x + ${a2})`;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-8',
        level: 'nhan_biet',
        content: `Phân tích đa thức $x^3 ${sign} ${a3}$ thành tích bằng hằng đẳng thức ta được:`,
        correctOption: `$${ans}$`,
        distractors: [
          `$(x ${sign} ${a})(x^2 ${sign} ${a}x + ${a2})$`,
          `$(x ${sign} ${a})(x^2 ${opp} ${2 * a}x + ${a2})$`,
          `$(x ${opp} ${a})(x^2 ${sign} ${a}x + ${a2})$`,
        ],
        explanation: `Vì $${a3} = ${a}^3$, áp dụng hằng đẳng thức ${isMinus ? 'hiệu' : 'tổng'} hai lập phương: $x^3 ${sign} ${a}^3 = ${ans}$.`,
        seed: v + 7,
      });
    },
    // 5. Nhận diện dạng hằng đẳng thức ngược: x^2 +- 2ax + a^2 = (x +- a)^2
    (v) => {
      const a = (v % 12) + 2;
      const k = (Math.floor(v / 12) % 2) + 1; // 1 or 2
      const isMinus = Math.floor(v / 24) % 2 === 1;
      const sign = isMinus ? '-' : '+';
      const poly = formatPoly([
        { coef: k * k, vars: 'x^2' },
        { coef: (isMinus ? -1 : 1) * 2 * k * a, vars: 'x' },
        { coef: a * a, vars: '' },
      ]);
      const base = k === 1 ? 'x' : `${k}x`;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-6',
        level: 'nhan_biet',
        content: `Viết đa thức $${poly}$ dưới dạng bình phương của một ${isMinus ? 'hiệu' : 'tổng'}:`,
        correctOption: `$(${base} ${sign} ${a})^2$`,
        distractors: [
          `$(${base} ${isMinus ? '+' : '-'} ${a})^2$`,
          `$(${base} ${sign} ${2 * a})^2$`,
          `$(${base} ${sign} ${a * a})^2$`,
        ],
        explanation: `Ta có $${poly} = (${base})^2 ${sign} 2 \\cdot (${base}) \\cdot ${a} + ${a}^2 = (${base} ${sign} ${a})^2$.`,
        seed: v + 9,
      });
    },
    // 6. Đặt nhân tử chung cơ bản
    (v) => {
      const k = (v % 7) + 2;
      const a = ((v + 1) % 5) + 2;
      const b = ((v + 2) % 5) + 1;
      const c1 = k * a;
      const c2 = k * b;
      const isMinus = v % 2 === 0;
      const sign = isMinus ? '-' : '+';
      const inner = `${a}x ${sign} ${b}`;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-9',
        level: 'nhan_biet',
        content: `Phân tích đa thức $${c1}x^2 ${sign} ${c2}x$ thành nhân tử bằng phương pháp đặt nhân tử chung:`,
        correctOption: `$${k}x(${inner})$`,
        distractors: [
          `$${k}(${a}x^2 ${sign} ${b}x)$`,
          `$${k}x(${a}x ${isMinus ? '+' : '-'} ${b})$`,
          `$${k}x^2(${a} ${sign} ${b}x)$`,
        ],
        explanation: `Đặt nhân tử chung $${k}x$ ra ngoài ngoặc: $${c1}x^2 ${sign} ${c2}x = ${k}x \\cdot ${a}x ${sign} ${k}x \\cdot ${b} = ${k}x(${inner})$.`,
        seed: v + 11,
      });
    },
    // 7. Điền hạng tử còn thiếu vào hằng đẳng thức
    (v) => {
      const a = (v % 9) + 2;
      const b = (Math.floor(v / 9) % 4) + 2;
      const isMinus = v % 2 === 1;
      const sign = isMinus ? '-' : '+';
      const mid = 2 * a * b;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-6',
        level: 'nhan_biet',
        content: `Điền đơn thức thích hợp vào chỗ trống: $(${b}x ${sign} ${a})^2 = ${b * b}x^2 ${sign} \\dots + ${a * a}$.`,
        correctOption: `$${mid}x$`,
        distractors: [`$${a * b}x$`, `$${2 * a}x$`, `$${mid}x^2$`, `$${b * a * 4}x$`],
        explanation: `Theo hằng đẳng thức $(A ${sign} B)^2 = A^2 ${sign} 2AB + B^2$, hạng tử ở giữa là $2 \\cdot (${b}x) \\cdot ${a} = ${mid}x$.`,
        seed: v + 13,
      });
    },
  ];

  // =========================================================
  // THÔNG HIỂU (Tính nhanh, Rút gọn dùng HĐT, Phân tích nhóm hạng tử / kết hợp)
  // =========================================================
  const thTemplates: Array<(v: number) => Question> = [
    // 1. Tính nhanh bằng hiệu hai bình phương: (N+d)^2 - (N-d)^2 hoặc a^2 - b^2
    (v) => {
      const base = ((v % 9) + 2) * 10; // 20..100
      const d = (Math.floor(v / 9) % 4) + 1; // 1..4
      const a = base + d;
      const b = base - d;
      const val = (a - b) * (a + b);
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-6',
        level: 'thong_hieu',
        content: `Tính nhanh giá trị của biểu thức $A = ${a}^2 - ${b}^2$:`,
        correctOption: `$${val}$`,
        distractors: [`$${val / 2}$`, `$${val + 2 * base}$`, `$${2 * base}$`, `$${val - 4 * d}$`],
        explanation: `Áp dụng hiệu hai bình phương: $A = (${a} - ${b})(${a} + ${b}) = ${a - b} \\cdot ${a + b} = ${val}$.`,
        seed: v + 2,
      });
    },
    // 2. Rút gọn (x + a)^2 - (x - b)^2
    (v) => {
      const a = (v % 6) + 2;
      const b = ((v + 2) % 5) + 1;
      // (x+a)^2 - (x-b)^2 = (2a + 2b)x + (a^2 - b^2)
      const c1 = 2 * (a + b);
      const c0 = a * a - b * b;
      const ans = formatPoly([{ coef: c1, vars: 'x' }, { coef: c0, vars: '' }]);
      const w1 = formatPoly([{ coef: 2 * (a - b), vars: 'x' }, { coef: c0, vars: '' }]);
      const w2 = formatPoly([{ coef: c1, vars: 'x' }, { coef: a * a + b * b, vars: '' }]);
      const w3 = formatPoly([{ coef: a + b, vars: 'x' }, { coef: c0, vars: '' }]);
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-6',
        level: 'thong_hieu',
        content: `Rút gọn biểu thức $P = (x + ${a})^2 - (x - ${b})^2$ ta được:`,
        correctOption: `$${ans}$`,
        distractors: [`$${w1}$`, `$${w2}$`, `$${w3}$`],
        explanation: `$P = (x^2 + ${2 * a}x + ${a * a}) - (x^2 - ${2 * b}x + ${b * b}) = (${2 * a} + ${2 * b})x + (${a * a} - ${b * b}) = ${ans}$.`,
        seed: v + 4,
      });
    },
    // 3. Phân tích đa thức bậc hai dạng x^2 - 2ax + a^2 - b^2 thành nhân tử
    (v) => {
      const a = (v % 6) + 1;
      const b = (Math.floor(v / 6) % 6) + 2;
      const isMinus = v % 2 === 0;
      const sign = isMinus ? '-' : '+';
      const c1 = isMinus ? -2 * a : 2 * a;
      const c0 = a * a - b * b;
      const poly = formatPoly([
        { coef: 1, vars: 'x^2' },
        { coef: c1, vars: 'x' },
        { coef: c0, vars: '' },
      ]);
      // (x +- a - b)(x +- a + b)
      const r1 = (isMinus ? -a : a) - b;
      const r2 = (isMinus ? -a : a) + b;
      const f1 = r1 === 0 ? 'x' : `(x ${formatSignedConst(r1)})`;
      const f2 = r2 === 0 ? 'x' : `(x ${formatSignedConst(r2)})`;
      const ans = `${f1}${f2}`;
      const w1 = `(x ${formatSignedConst(-r1)})(x ${formatSignedConst(-r2)})`;
      const w2 = `(x ${formatSignedConst(r1)})(x ${formatSignedConst(-r2)})`;
      const w3 = `(x ${sign} ${a + b})(x ${sign} ${Math.abs(a - b) + 1})`;
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-9',
        level: 'thong_hieu',
        content: `Phân tích đa thức $${poly}$ thành nhân tử ta được:`,
        correctOption: `$${ans}$`,
        distractors: [`$${w1}$`, `$${w2}$`, `$${w3}$`],
        explanation: `Viết lại: $${poly} = (x^2 ${formatSignedConst(c1)}x + ${a * a}) - ${b * b} = (x ${sign} ${a})^2 - ${b}^2 = (x ${sign} ${a} - ${b})(x ${sign} ${a} + ${b}) = ${ans}$.`,
        seed: v + 6,
      });
    },
    // 4. Nhóm hạng tử: x^2 - y^2 + ax - ay
    (v) => {
      const a = (v % 12) + 2;
      const isPlus = Math.floor(v / 12) % 2 === 0;
      const s = isPlus ? '+' : '-';
      const poly = isPlus ? `x^2 - y^2 + ${a}x - ${a}y` : `x^2 - y^2 - ${a}x + ${a}y`;
      const ans = `(x - y)(x + y ${s} ${a})`;
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-9',
        level: 'thong_hieu',
        content: `Phân tích đa thức $${poly}$ thành nhân tử:`,
        correctOption: `$${ans}$`,
        distractors: [
          `$(x + y)(x - y ${s} ${a})$`,
          `$(x - y)(x + y ${isPlus ? '-' : '+'} ${a})$`,
          `$(x - y)(x - y ${s} ${a})$`,
        ],
        explanation: `Nhóm hai hạng tử đầu và hai hạng tử sau: $(x^2 - y^2) ${s} ${a}(x - y) = (x - y)(x + y) ${s} ${a}(x - y) = ${ans}$.`,
        seed: v + 8,
      });
    },
    // 5. Tính giá trị biểu thức đưa về lập phương (x +- a)^3
    (v) => {
      const a = (v % 5) + 1;
      const k = (Math.floor(v / 5) % 4) + 1; // target base = 10*k -> 10, 20, 30, 40
      const base = k * 10;
      const isMinus = v % 2 === 0;
      const xVal = isMinus ? base + a : base - a;
      const val = base * base * base;
      const poly = formatPoly([
        { coef: 1, vars: 'x^3' },
        { coef: isMinus ? -3 * a : 3 * a, vars: 'x^2' },
        { coef: 3 * a * a, vars: 'x' },
        { coef: isMinus ? -a * a * a : a * a * a, vars: '' },
      ]);
      const sign = isMinus ? '-' : '+';
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-7',
        level: 'thong_hieu',
        content: `Giá trị của biểu thức $M = ${poly}$ tại $x = ${xVal}$ là:`,
        correctOption: `$${val}$`,
        distractors: [`$${base * base}$`, `$${val + 1000}$`, `$${val / 10}$`, `$${(base + 2) * (base + 2)}$`],
        explanation: `Nhận thấy $M = (x ${sign} ${a})^3$. Thay $x = ${xVal}$ ta được $M = (${xVal} ${sign} ${a})^3 = ${base}^3 = ${val}$.`,
        seed: v + 10,
      });
    },
    // 6. Rút gọn tổng/hiệu hai lập phương: (x + a)(x^2 - ax + a^2) - x^3
    (v) => {
      const a = (v % 6) + 2;
      const b = (Math.floor(v / 6) % 5) + 1;
      const isMinus = v % 2 === 1;
      // (x + a)(x^2 - ax + a^2) - (x^3 - b) = a^3 + b
      // (x - a)(x^2 + ax + a^2) - (x^3 - b) = b - a^3
      const res = isMinus ? b - a * a * a : a * a * a + b;
      const s1 = isMinus ? '-' : '+';
      const s2 = isMinus ? '+' : '-';
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-8',
        level: 'thong_hieu',
        content: `Rút gọn biểu thức $B = (x ${s1} ${a})(x^2 ${s2} ${a}x + ${a * a}) - (x^3 - ${b})$ ta được:`,
        correctOption: `$${res}$`,
        distractors: [
          `$${isMinus ? a * a * a + b : a * a * a - b}$`,
          `$${-res}$`,
          `$${a * a + b}$`,
          `$2x^3 ${formatSignedConst(res)}$`,
        ],
        explanation: `Áp dụng hằng đẳng thức ${isMinus ? 'hiệu' : 'tổng'} hai lập phương: $(x ${s1} ${a})(x^2 ${s2} ${a}x + ${a * a}) = x^3 ${s1} ${a * a * a}$. Suy ra $B = (x^3 ${s1} ${a * a * a}) - x^3 + ${b} = ${res}$.`,
        seed: v + 12,
      });
    },
  ];

  // =========================================================
  // VẬN DỤNG (Tìm x bằng phân tích nhân tử, GTNN/GTLN, Tính giá trị có điều kiện, Chia hết)
  // =========================================================
  const vdTemplates: Array<(v: number) => Question> = [
    // 1. Tìm GTNN của x^2 +- 2ax + c
    (v) => {
      const a = (v % 9) + 1;
      const minVal = ((Math.floor(v / 9) % 11) - 4); // -4..6
      const c = a * a + minVal;
      const isMinus = v % 2 === 0;
      const poly = formatPoly([
        { coef: 1, vars: 'x^2' },
        { coef: isMinus ? -2 * a : 2 * a, vars: 'x' },
        { coef: c, vars: '' },
      ]);
      const sign = isMinus ? '-' : '+';
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-6',
        level: 'van_dung',
        content: `Giá trị nhỏ nhất của biểu thức $A = ${poly}$ với mọi số thực $x$ là:`,
        correctOption: `$${minVal}$`,
        distractors: [`$${c}$`, `$${minVal - 1}$`, `$${minVal + a}$`, `$${-minVal === minVal ? minVal + 2 : -minVal}$`],
        explanation: `Biến đổi $A = (x^2 ${sign} ${2 * a}x + ${a * a}) ${formatSignedConst(minVal)} = (x ${sign} ${a})^2 ${formatSignedConst(minVal)}$. Vì $(x ${sign} ${a})^2 \\ge 0$ với mọi $x$, nên $A \\ge ${minVal}$. Dấu bằng xảy ra khi $x = ${isMinus ? a : -a}$.`,
        seed: v + 1,
      });
    },
    // 2. Tìm GTLN của -x^2 +- 2ax + c
    (v) => {
      const a = (v % 8) + 1;
      const maxVal = (Math.floor(v / 8) % 12) + 2;
      const c = maxVal - a * a;
      const isPlus = v % 2 === 0;
      const poly = formatPoly([
        { coef: -1, vars: 'x^2' },
        { coef: isPlus ? 2 * a : -2 * a, vars: 'x' },
        { coef: c, vars: '' },
      ]);
      const innerSign = isPlus ? '-' : '+';
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'luyen-tap-c2',
        level: 'van_dung',
        content: `Giá trị lớn nhất của biểu thức $B = ${poly}$ là:`,
        correctOption: `$${maxVal}$`,
        distractors: [`$${maxVal + 2}$`, `$${maxVal - a}$`, `$${c}$`, `$${maxVal + a * a}$`],
        explanation: `Ta có $B = -(x^2 ${innerSign} ${2 * a}x + ${a * a}) + ${maxVal} = -(x ${innerSign} ${a})^2 + ${maxVal} \\le ${maxVal}$ với mọi $x$. Vậy giá trị lớn nhất của $B$ là $${maxVal}$ khi $x = ${isPlus ? a : -a}$.`,
        seed: v + 3,
      });
    },
    // 3. Giải phương trình x^2 - a^2 = 0 hoặc (x - a)^2 - b^2 = 0
    (v) => {
      const a = (v % 6) + 1;
      const b = (Math.floor(v / 6) % 5) + 2;
      // (x - a)^2 - b^2 = 0 => x = a + b or x = a - b
      const x1 = a - b;
      const x2 = a + b;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-9',
        level: 'van_dung',
        content: `Tập hợp tất cả các giá trị của $x$ thỏa mãn $(x - ${a})^2 - ${b * b} = 0$ là:`,
        correctOption: `$x \\in \\{${x1}; ${x2}\\}$`,
        distractors: [
          `$x \\in \\{${-x1}; ${-x2}\\}$`,
          `$x \\in \\{${a}; ${b}\\}$`,
          `$x = ${x2}$`,
          `$x \\in \\{${x1 - 1}; ${x2 + 1}\\}$`,
        ],
        explanation: `Phân tích vế trái: $(x - ${a} - ${b})(x - ${a} + ${b}) = 0 \\Leftrightarrow (x ${formatSignedConst(-a - b)})(x ${formatSignedConst(-a + b)}) = 0 \\Leftrightarrow x = ${x2}$ hoặc $x = ${x1}$.`,
        seed: v + 5,
      });
    },
    // 4. Tính x^2 + y^2 biết x + y = S và xy = P
    (v) => {
      const s = (v % 9) + 4; // 4..12
      const p = (Math.floor(v / 9) % 7) + 2; // 2..8
      const val = s * s - 2 * p;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-6',
        level: 'van_dung',
        content: `Cho hai số $x, y$ thỏa mãn $x + y = ${s}$ và $xy = ${p}$. Giá trị của biểu thức $x^2 + y^2$ bằng:`,
        correctOption: `$${val}$`,
        distractors: [`$${s * s + 2 * p}$`, `$${s * s - p}$`, `$${s * s}$`, `$${val - 2}$`],
        explanation: `Ta có $x^2 + y^2 = (x + y)^2 - 2xy = ${s}^2 - 2 \\cdot ${p} = ${s * s} - ${2 * p} = ${val}$.`,
        seed: v + 7,
      });
    },
    // 5. Tính x^3 + y^3 biết x + y = S và xy = P
    (v) => {
      const s = (v % 6) + 3; // 3..8
      const p = (Math.floor(v / 6) % 5) + 1; // 1..5
      const val = s * s * s - 3 * p * s;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-8',
        level: 'van_dung',
        content: `Biết $x + y = ${s}$ và $xy = ${p}$. Giá trị của biểu thức $x^3 + y^3$ là:`,
        correctOption: `$${val}$`,
        distractors: [
          `$${s * s * s + 3 * p * s}$`,
          `$${s * s * s - p * s}$`,
          `$${s * s * s}$`,
          `$${val + 3 * p}$`,
        ],
        explanation: `Áp dụng $x^3 + y^3 = (x + y)^3 - 3xy(x + y) = ${s}^3 - 3 \\cdot ${p} \\cdot ${s} = ${s * s * s} - ${3 * p * s} = ${val}$.`,
        seed: v + 9,
      });
    },
    // 6. Chứng minh chia hết dạng (n + k)^2 - n^2 hoặc (an + b)^2 - b^2
    (v) => {
      const k = ((v % 6) + 2) * 2; // 4, 6, 8, 10, 12, 14 -> (n+k)^2 - n^2 = k(2n+k) = 2k(n + k/2), luôn chia hết cho 2k
      const div = 2 * k;
      const offset = Math.floor(v / 6) % 4;
      const nExpr = offset === 0 ? 'n' : `${offset + 1}n`;
      // (nExpr + k)^2 - (nExpr)^2 = k(2*nExpr + k) -> always divisible by 2k
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'luyen-tap-c2',
        level: 'van_dung',
        content: `Với mọi số nguyên $n$, biểu thức $(${nExpr} + ${k})^2 - (${nExpr})^2$ luôn chia hết cho số nào sau đây?`,
        correctOption: `$${div}$`,
        distractors: [`$${div + 3}$`, `$${div + 5}$`, `$${div + 1}$`, `$${k + 3}$`],
        explanation: `Áp dụng hiệu hai bình phương: $(${nExpr} + ${k})^2 - (${nExpr})^2 = ${k}(2 \\cdot ${nExpr} + ${k}) = ${div}(${nExpr} + ${k / 2})$. Vì thừa số $${div}$ là ước của biểu thức nên biểu thức luôn chia hết cho $${div}$.`,
        seed: v + 11,
      });
    },
  ];

  return [
    ...collectFromTemplates(nbTemplates, needed.nhan_biet, existingContents),
    ...collectFromTemplates(thTemplates, needed.thong_hieu, existingContents),
    ...collectFromTemplates(vdTemplates, needed.van_dung, existingContents),
  ];
}
