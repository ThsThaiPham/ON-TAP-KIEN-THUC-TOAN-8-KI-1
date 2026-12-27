import { Question } from '../../types';
import {
  buildQuestion,
  collectFromTemplates,
  formatFractionLatex,
  formatPoly,
  formatPower,
  formatSignedConst,
} from './helpers';

const CHAPTER_ID = 'chuong-1';

export function generateChapter1Questions(
  needed: {
    nhan_biet: number;
    thong_hieu: number;
    van_dung: number;
  },
  existingContents?: Set<string>
): Question[] {
  let idCounter = 100;
  const nextId = (prefix: string) => `q1-${prefix}-${idCounter++}`;

  // =========================================================
  // NHẬN BIẾT (Đơn thức, Đa thức, Bậc, Hệ số, Đồng dạng, Chia hết)
  // =========================================================
  const nbTemplates: Array<(v: number) => Question> = [
    // 1. Bậc của đơn thức 2 hoặc 3 biến
    (v) => {
      const coefs = [-9, -7, -5, -4, -3, 2, 3, 5, 7, 8, 11, -12];
      const coef = coefs[v % coefs.length];
      const px = (v % 4) + 1;
      const py = (Math.floor(v / 4) % 4) + 1;
      const pz = Math.floor(v / 16) % 3;
      const expr = `${coef}${formatPower('x', px)}${formatPower('y', py)}${formatPower('z', pz)}`;
      const deg = px + py + pz;
      const zExplain = pz > 0 ? `, số mũ của $z$ là $${pz}$` : '';
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-1',
        level: 'nhan_biet',
        content: `Bậc của đơn thức $A = ${expr}$ là bao nhiêu?`,
        correctOption: `$${deg}$`,
        distractors: [`$${deg + 1}$`, `$${Math.max(1, deg - 1)}$`, `$${Math.abs(coef)}$`, `$${deg + 2}$`],
        explanation: `Bậc của đơn thức khác $0$ là tổng số mũ của tất cả các biến. Trong đơn thức $${expr}$, số mũ của $x$ là $${px}$, số mũ của $y$ là $${py}$${zExplain}. Vậy bậc là $${px} + ${py}${pz > 0 ? ` + ${pz}` : ''} = ${deg}$.`,
        seed: v + 1,
      });
    },
    // 2. Hệ số của đơn thức
    (v) => {
      const nums = [-15, -11, -8, -6, -2, 3, 4, 7, 9, 13, -14, 17];
      const a = nums[v % nums.length];
      const px = (v % 3) + 1;
      const py = (Math.floor(v / 3) % 3) + 1;
      const useFrac = v % 3 === 0;
      const den = useFrac ? ((v % 2) + 2) : 1;
      const coefStr = useFrac ? formatFractionLatex(a, den) : `${a}`;
      const absStr = useFrac ? formatFractionLatex(Math.abs(a), den) : `${Math.abs(a)}`;
      const oppStr = useFrac ? formatFractionLatex(-a, den) : `${-a}`;
      const wrong1 = useFrac ? formatFractionLatex(a + 1, den) : `${a + 1}`;
      const wrong2 = useFrac ? formatFractionLatex(a - 2, den) : `${a - 2}`;
      const expr = `${coefStr}${formatPower('x', px)}${formatPower('y', py)}`;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-1',
        level: 'nhan_biet',
        content: `Phần hệ số của đơn thức $M = ${expr}$ là:`,
        correctOption: `$${coefStr}$`,
        distractors: [`$${oppStr}$`, `$${wrong1}$`, `$${wrong2}$`, `$${px + py}$`, `$${absStr}$`],
        explanation: `Đơn thức thu gọn có dạng tích của một số (hệ số) với các biến. Đơn thức $M = ${expr}$ có phần hệ số là $${coefStr}$ và phần biến là $${formatPower('x', px)}${formatPower('y', py)}$.`,
        seed: v + 3,
      });
    },
    // 3. Nhận diện đơn thức đồng dạng
    (v) => {
      const px = (v % 4) + 1;
      const py = (Math.floor(v / 4) % 4) + 1;
      const c1 = ((v % 7) + 2) * (v % 2 === 0 ? 1 : -1);
      const c2 = ((v % 5) + 3) * (v % 2 === 0 ? -1 : 1);
      const vars = `${formatPower('x', px)}${formatPower('y', py)}`;
      const swapVars = px !== py
        ? `${formatPower('x', py)}${formatPower('y', px)}`
        : `${formatPower('x', px + 1)}${formatPower('y', py)}`;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-1',
        level: 'nhan_biet',
        content: `Đơn thức nào sau đây đồng dạng với đơn thức $${c1}${vars}$?`,
        correctOption: `$${c2}${vars}$`,
        distractors: [
          `$${c1}${swapVars}$`,
          `$${c2}${formatPower('x', px)}${formatPower('y', py + 1)}$`,
          `$${c1}${formatPower('x', px + 1)}${formatPower('y', py)}$`,
          `$${c2}${vars}z$`,
        ],
        explanation: `Hai đơn thức đồng dạng là hai đơn thức có hệ số khác $0$ và có cùng phần biến. Do đó đơn thức đồng dạng với $${c1}${vars}$ là $${c2}${vars}$ (cùng phần biến $${vars}$).`,
        seed: v + 5,
      });
    },
    // 4. Nhận diện biểu thức là đơn thức / không phải đơn thức
    (v) => {
      const a = (v % 9) + 2;
      const b = ((v + 3) % 8) + 2;
      const p1 = (v % 3) + 1;
      const p2 = (Math.floor(v / 3) % 3) + 1;
      const askNot = v % 2 === 1;
      const mono1 = `-${a}${formatPower('x', p1)}${formatPower('y', p2)}`;
      const mono2 = `\\frac{${a}}{${b}}${formatPower('x', p2)}y`;
      const mono3 = `${b}${formatPower('x', p1)}z^2`;
      const nonMono = `${a}${formatPower('x', p1)} - ${b}${formatPower('y', p2)}`;
      if (askNot) {
        return buildQuestion({
          id: nextId('nb'),
          chapterId: CHAPTER_ID,
          lessonId: 'bai-1',
          level: 'nhan_biet',
          content: `Biểu thức nào sau đây KHÔNG phải là đơn thức?`,
          correctOption: `$${nonMono}$`,
          distractors: [`$${mono1}$`, `$${mono2}$`, `$${mono3}$`],
          explanation: `Biểu thức $${nonMono}$ có chứa phép trừ giữa hai hạng tử nên là đa thức chứ không phải đơn thức.`,
          seed: v + 7,
        });
      }
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-1',
        level: 'nhan_biet',
        content: `Trong các biểu thức sau, biểu thức nào là đơn thức?`,
        correctOption: `$${mono1}$`,
        distractors: [
          `$${nonMono}$`,
          `$${a}x + ${b}y$`,
          `$\\frac{${a}x^2}{y} + ${b}$`,
        ],
        explanation: `Đơn thức chỉ chứa phép nhân giữa số và các biến với số mũ nguyên dương. Do đó $${mono1}$ là đơn thức.`,
        seed: v + 9,
      });
    },
    // 5. Bậc của đa thức đã thu gọn
    (v) => {
      const a = (v % 7) + 2;
      const b = ((v + 2) % 6) + 2;
      const c = ((v + 4) % 9) + 1;
      const px = (v % 3) + 2;
      const py = (Math.floor(v / 3) % 3) + 1;
      const pz = (Math.floor(v / 9) % 2) + 2;
      const d1 = px + py;
      const d2 = pz + 1;
      const deg = Math.max(d1, d2);
      const poly = `${a}${formatPower('x', px)}${formatPower('y', py)} - ${b}${formatPower('x', pz)}y + ${c}x - ${a + b}`;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-2',
        level: 'nhan_biet',
        content: `Xác định bậc của đa thức $P = ${poly}$:`,
        correctOption: `$${deg}$`,
        distractors: [`$${deg + 1}$`, `$${deg - 1}$`, `$${d1 + d2}$`, `$${deg + 2}$`],
        explanation: `Bậc các hạng tử lần lượt là: $${a}${formatPower('x', px)}${formatPower('y', py)}$ có bậc $${d1}$; $-${b}${formatPower('x', pz)}y$ có bậc $${d2}$; $${c}x$ có bậc $1$; $-${a + b}$ có bậc $0$. Bậc cao nhất là $${deg}$.`,
        seed: v + 11,
      });
    },
    // 6. Số hạng tử / Hạng tử tự do của đa thức thu gọn
    (v) => {
      const a = (v % 8) + 2;
      const b = ((v + 3) % 7) + 2;
      const c = ((v + 5) % 11) + 1;
      const signC = v % 2 === 0 ? -c : c;
      const poly = `${a}x^3 - ${b}x^2y + ${a + 1}xy ${formatSignedConst(signC)}`;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-2',
        level: 'nhan_biet',
        content: `Hạng tử tự do (hạng tử bậc $0$) của đa thức $Q = ${poly}$ là:`,
        correctOption: `$${signC}$`,
        distractors: [`$${-signC}$`, `$${a}$`, `$-${b}$`, `$${a + 1}$`],
        explanation: `Hạng tử tự do là hằng số không chứa biến trong đa thức thu gọn. Trong đa thức $Q = ${poly}$, hạng tử tự do là $${signC}$.`,
        seed: v + 13,
      });
    },
    // 7. Tổng/Hiệu hai đơn thức đồng dạng đơn giản
    (v) => {
      const a = (v % 11) + 2;
      const b = ((v + 4) % 9) + 2;
      const isSub = v % 2 === 1;
      const px = (v % 3) + 1;
      const py = (Math.floor(v / 3) % 3) + 1;
      const vars = `${formatPower('x', px)}${formatPower('y', py)}`;
      const res = isSub ? a - b : a + b;
      const op = isSub ? '-' : '+';
      const ans = res === 0 ? '0' : `${res === 1 ? '' : res === -1 ? '-' : res}${vars}`;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-3',
        level: 'nhan_biet',
        content: `Kết quả của phép tính $${a}${vars} ${op} ${b}${vars}$ là:`,
        correctOption: `$${ans}$`,
        distractors: [
          `$${isSub ? a + b : a - b}${vars}$`,
          `$${a * b}${vars}$`,
          `$${res + 2}${vars}$`,
          `$${res === 0 ? 1 : -res}${vars}$`,
        ],
        explanation: `Cộng (trừ) các hệ số và giữ nguyên phần biến: $(${a} ${op} ${b})${vars} = ${ans}$.`,
        seed: v + 15,
      });
    },
    // 8. Nhận biết quy tắc nhân hai đơn thức
    (v) => {
      const a = ((v % 6) + 2) * (v % 2 === 0 ? 1 : -1);
      const b = ((v % 5) + 2) * (v % 3 === 0 ? -1 : 1);
      const p1 = (v % 3) + 1;
      const p2 = (Math.floor(v / 3) % 3) + 1;
      const prod = a * b;
      const sumP = p1 + p2;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-4',
        level: 'nhan_biet',
        content: `Tích của hai đơn thức $${a}${formatPower('x', p1)}y$ và $${b}${formatPower('x', p2)}y^2$ là:`,
        correctOption: `$${prod}${formatPower('x', sumP)}y^3$`,
        distractors: [
          `$${prod}${formatPower('x', p1 * p2)}y^3$`,
          `$${a + b}${formatPower('x', sumP)}y^3$`,
          `$${-prod}${formatPower('x', sumP)}y^3$`,
          `$${prod}${formatPower('x', sumP)}y^2$`,
        ],
        explanation: `Nhân hệ số với hệ số và nhân các lũy thừa cùng cơ số: $(${a} \\cdot ${b}) \\cdot (${formatPower('x', p1)} \\cdot ${formatPower('x', p2)}) \\cdot (y \\cdot y^2) = ${prod}${formatPower('x', sumP)}y^3$.`,
        seed: v + 17,
      });
    },
    // 9. Điều kiện đơn thức A chia hết cho đơn thức B
    (v) => {
      const px = (v % 3) + 3;
      const py = (Math.floor(v / 3) % 3) + 2;
      const c = ((v % 5) + 2) * 3;
      const d = (v % 4) + 2;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-5',
        level: 'nhan_biet',
        content: `Đơn thức $A = ${c}${formatPower('x', px)}${formatPower('y', py)}$ chia hết cho đơn thức nào sau đây?`,
        correctOption: `$${d}${formatPower('x', px - 1)}${formatPower('y', py - 1)}$`,
        distractors: [
          `$${d}${formatPower('x', px + 1)}${formatPower('y', py)}$`,
          `$${d}${formatPower('x', px)}${formatPower('y', py + 1)}$`,
          `$${d}${formatPower('x', px - 1)}${formatPower('y', py)}z$`,
        ],
        explanation: `Đơn thức $A$ chia hết cho đơn thức $B$ khi mọi biến của $B$ đều có mặt trong $A$ với số mũ không lớn hơn số mũ của biến đó trong $A$. Vì $${px - 1} \\le ${px}$ và $${py - 1} \\le ${py}$ nên $A$ chia hết cho $${d}${formatPower('x', px - 1)}${formatPower('y', py - 1)}$.`,
        seed: v + 19,
      });
    },
    // 10. Thương của hai đơn thức
    (v) => {
      const q = ((v % 7) + 2) * (v % 2 === 0 ? 1 : -1);
      const d = (v % 5) + 2;
      const c = q * d;
      const p1 = (v % 3) + 3;
      const p2 = (Math.floor(v / 3) % 3) + 2;
      const k1 = (v % 2) + 1;
      const k2 = 1;
      const resExpr = `${q}${formatPower('x', p1 - k1)}${formatPower('y', p2 - k2)}`;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-5',
        level: 'nhan_biet',
        content: `Kết quả phép chia đơn thức $(${c}${formatPower('x', p1)}${formatPower('y', p2)}) : (${d}${formatPower('x', k1)}${formatPower('y', k2)})$ là:`,
        correctOption: `$${resExpr}$`,
        distractors: [
          `$${-q}${formatPower('x', p1 - k1)}${formatPower('y', p2 - k2)}$`,
          `$${q}${formatPower('x', p1 + k1)}${formatPower('y', p2 - k2)}$`,
          `$${c - d}${formatPower('x', p1 - k1)}${formatPower('y', p2 - k2)}$`,
          `$${q}${formatPower('x', p1 - k1)}${formatPower('y', p2 + k2)}$`,
        ],
        explanation: `Chia hệ số cho hệ số và trừ số mũ của từng biến: $(${c} : ${d}) \\cdot x^{${p1}-${k1}} \\cdot y^{${p2}-${k2}} = ${resExpr}$.`,
        seed: v + 21,
      });
    },
  ];

  // =========================================================
  // THÔNG HIỂU (Thu gọn đa thức, Cộng/Trừ, Nhân, Chia đa thức)
  // =========================================================
  const thTemplates: Array<(v: number) => Question> = [
    // 1. Thu gọn đa thức có các hạng tử đồng dạng
    (v) => {
      const a1 = (v % 5) + 2;
      const a2 = ((v + 2) % 6) + 1;
      const b1 = ((v + 1) % 5) + 3;
      const b2 = (v % 4) + 1;
      const c1 = (v % 7) + 2;
      const c2 = ((v + 3) % 5) + 1;
      const sa = a1 + a2;
      const sb = b1 - b2;
      const sc = c1 - c2;
      const ans = formatPoly([
        { coef: sa, vars: 'x^2y' },
        { coef: sb, vars: 'xy^2' },
        { coef: sc, vars: '' },
      ]);
      const d1 = formatPoly([
        { coef: a1 - a2, vars: 'x^2y' },
        { coef: sb, vars: 'xy^2' },
        { coef: sc, vars: '' },
      ]);
      const d2 = formatPoly([
        { coef: sa, vars: 'x^2y' },
        { coef: b1 + b2, vars: 'xy^2' },
        { coef: sc, vars: '' },
      ]);
      const d3 = formatPoly([
        { coef: sa, vars: 'x^2y' },
        { coef: sb, vars: 'xy^2' },
        { coef: c1 + c2, vars: '' },
      ]);
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-2',
        level: 'thong_hieu',
        content: `Thu gọn đa thức $M = ${a1}x^2y + ${b1}xy^2 + ${c1} + ${a2}x^2y - ${b2}xy^2 - ${c2}$ ta được:`,
        correctOption: `$${ans}$`,
        distractors: [`$${d1}$`, `$${d2}$`, `$${d3}$`],
        explanation: `Nhóm các hạng tử đồng dạng: $M = (${a1} + ${a2})x^2y + (${b1} - ${b2})xy^2 + (${c1} - ${c2}) = ${ans}$.`,
        seed: v + 2,
      });
    },
    // 2. Tổng hoặc hiệu hai đa thức A + B / A - B
    (v) => {
      const a1 = (v % 6) + 2;
      const a2 = ((v + 1) % 5) + 1;
      const a3 = ((v + 2) % 6) + 1;
      const b1 = ((v + 3) % 5) + 1;
      const b2 = (v % 4) + 2;
      const b3 = ((v + 1) % 5) + 1;
      const isSub = v % 2 === 0;
      const r1 = isSub ? a1 - b1 : a1 + b1;
      const r2 = isSub ? -a2 - b2 : -a2 + b2;
      const r3 = isSub ? a3 + b3 : a3 - b3;
      const polyA = formatPoly([
        { coef: a1, vars: 'x^2' },
        { coef: -a2, vars: 'xy' },
        { coef: a3, vars: 'y^2' },
      ]);
      const polyB = formatPoly([
        { coef: b1, vars: 'x^2' },
        { coef: b2, vars: 'xy' },
        { coef: -b3, vars: 'y^2' },
      ]);
      const ans = formatPoly([
        { coef: r1, vars: 'x^2' },
        { coef: r2, vars: 'xy' },
        { coef: r3, vars: 'y^2' },
      ]);
      const d1 = formatPoly([
        { coef: r1, vars: 'x^2' },
        { coef: isSub ? -a2 + b2 : -a2 - b2, vars: 'xy' },
        { coef: r3, vars: 'y^2' },
      ]);
      const d2 = formatPoly([
        { coef: r1, vars: 'x^2' },
        { coef: r2, vars: 'xy' },
        { coef: isSub ? a3 - b3 : a3 + b3, vars: 'y^2' },
      ]);
      const d3 = formatPoly([
        { coef: isSub ? a1 + b1 : a1 - b1, vars: 'x^2' },
        { coef: r2, vars: 'xy' },
        { coef: r3, vars: 'y^2' },
      ]);
      const opLabel = isSub ? 'Hiệu $A - B$' : 'Tổng $A + B$';
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-3',
        level: 'thong_hieu',
        content: `Cho hai đa thức $A = ${polyA}$ và $B = ${polyB}$. ${opLabel} bằng:`,
        correctOption: `$${ans}$`,
        distractors: [`$${d1}$`, `$${d2}$`, `$${d3}$`],
        explanation: `${isSub ? 'Đổi dấu các hạng tử của $B$ rồi cộng các hạng tử đồng dạng' : 'Bỏ dấu ngoặc và cộng các hạng tử đồng dạng'}: $${isSub ? 'A - B' : 'A + B'} = ${ans}$.`,
        seed: v + 4,
      });
    },
    // 3. Nhân đơn thức với đa thức
    (v) => {
      const k = ((v % 5) + 2) * (v % 2 === 0 ? -1 : 1);
      const a = (v % 4) + 2;
      const b = ((v + 2) % 5) + 1;
      const c = ((v + 1) % 4) + 1;
      const inner = formatPoly([
        { coef: a, vars: 'x^2' },
        { coef: -b, vars: 'xy' },
        { coef: c, vars: 'y^2' },
      ]);
      const ans = formatPoly([
        { coef: k * a, vars: 'x^3y' },
        { coef: -k * b, vars: 'x^2y^2' },
        { coef: k * c, vars: 'xy^3' },
      ]);
      const d1 = formatPoly([
        { coef: k * a, vars: 'x^3y' },
        { coef: k * b, vars: 'x^2y^2' },
        { coef: k * c, vars: 'xy^3' },
      ]);
      const d2 = formatPoly([
        { coef: k * a, vars: 'x^3y' },
        { coef: -k * b, vars: 'x^2y^2' },
        { coef: -k * c, vars: 'xy^3' },
      ]);
      const d3 = formatPoly([
        { coef: k * a, vars: 'x^2y' },
        { coef: -k * b, vars: 'x^2y^2' },
        { coef: k * c, vars: 'xy^3' },
      ]);
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-4',
        level: 'thong_hieu',
        content: `Thực hiện phép nhân $(${k}xy)(${inner})$ ta được kết quả là:`,
        correctOption: `$${ans}$`,
        distractors: [`$${d1}$`, `$${d2}$`, `$${d3}$`],
        explanation: `Nhân đơn thức $${k}xy$ với từng hạng tử của đa thức $${inner}$, ta thu được: $${ans}$.`,
        seed: v + 6,
      });
    },
    // 4. Nhân đa thức với đa thức (ax + b)(cx + d)
    (v) => {
      const a = (v % 4) + 1;
      const b = ((v % 5) + 1) * (v % 2 === 0 ? 1 : -1);
      const c = (Math.floor(v / 4) % 3) + 1;
      const d = (((v + 2) % 5) + 1) * (v % 3 === 0 ? -1 : 1);
      const p1 = formatPoly([{ coef: a, vars: 'x' }, { coef: b, vars: '' }]);
      const p2 = formatPoly([{ coef: c, vars: 'x' }, { coef: d, vars: '' }]);
      const c2 = a * c;
      const c1 = a * d + b * c;
      const c0 = b * d;
      const ans = formatPoly([
        { coef: c2, vars: 'x^2' },
        { coef: c1, vars: 'x' },
        { coef: c0, vars: '' },
      ]);
      const w1 = formatPoly([
        { coef: c2, vars: 'x^2' },
        { coef: a * d - b * c, vars: 'x' },
        { coef: c0, vars: '' },
      ]);
      const w2 = formatPoly([
        { coef: c2, vars: 'x^2' },
        { coef: c1, vars: 'x' },
        { coef: -c0, vars: '' },
      ]);
      const w3 = formatPoly([
        { coef: c2, vars: 'x^2' },
        { coef: c1 + 2, vars: 'x' },
        { coef: c0, vars: '' },
      ]);
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-4',
        level: 'thong_hieu',
        content: `Khai triển tích $(${p1})(${p2})$ ta được:`,
        correctOption: `$${ans}$`,
        distractors: [`$${w1}$`, `$${w2}$`, `$${w3}$`],
        explanation: `$(${p1})(${p2}) = ${c2 === 1 ? '' : c2}x^2 + (${a * d} ${formatSignedConst(b * c)})x ${formatSignedConst(c0)} = ${ans}$.`,
        seed: v + 8,
      });
    },
    // 5. Chia đa thức cho đơn thức
    (v) => {
      const d = (v % 4) + 2;
      const q1 = (v % 5) + 2;
      const q2 = ((v + 2) % 5) + 1;
      const q3 = ((v + 1) % 4) + 1;
      const c1 = q1 * d;
      const c2 = q2 * d;
      const c3 = q3 * d;
      const dividend = `${c1}x^3y^2 - ${c2}x^2y^3 + ${c3}x^2y`;
      const divisor = `${d}x^2y`;
      const ans = formatPoly([
        { coef: q1, vars: 'xy' },
        { coef: -q2, vars: 'y^2' },
        { coef: q3, vars: '' },
      ]);
      const w1 = formatPoly([
        { coef: q1, vars: 'xy' },
        { coef: q2, vars: 'y^2' },
        { coef: q3, vars: '' },
      ]);
      const w2 = formatPoly([
        { coef: q1, vars: 'x^2y' },
        { coef: -q2, vars: 'y^2' },
        { coef: q3, vars: '' },
      ]);
      const w3 = formatPoly([
        { coef: q1, vars: 'xy' },
        { coef: -q2, vars: 'xy^2' },
        { coef: q3, vars: '' },
      ]);
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-5',
        level: 'thong_hieu',
        content: `Thương của phép chia $(${dividend}) : (${divisor})$ là:`,
        correctOption: `$${ans}$`,
        distractors: [`$${w1}$`, `$${w2}$`, `$${w3}$`],
        explanation: `Chia từng hạng tử của đa thức cho $${divisor}$: $${c1}x^3y^2 : ${divisor} = ${q1}xy$; $-${c2}x^2y^3 : ${divisor} = -${q2}y^2$; $${c3}x^2y : ${divisor} = ${q3}$. Kết quả là $${ans}$.`,
        seed: v + 10,
      });
    },
    // 6. Tính giá trị của đa thức tại (x, y)
    (v) => {
      const a = (v % 5) + 1;
      const b = ((v + 2) % 5) + 1;
      const c = ((v + 1) % 6) + 1;
      const x = (v % 3) + 1;
      const y = (Math.floor(v / 3) % 3) - 1; // -1, 0, 1
      const yVal = y === 0 ? 2 : y;
      const val = a * x * x - b * x * yVal + c * yVal * yVal;
      const poly = formatPoly([
        { coef: a, vars: 'x^2' },
        { coef: -b, vars: 'xy' },
        { coef: c, vars: 'y^2' },
      ]);
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'luyen-tap-c1',
        level: 'thong_hieu',
        content: `Giá trị của đa thức $P = ${poly}$ tại $x = ${x}$ và $y = ${yVal}$ là:`,
        correctOption: `$${val}$`,
        distractors: [
          `$${val + 2 * b * x * yVal}$`,
          `$${val + 4}$`,
          `$${val - 3}$`,
          `$${-val}$`,
        ],
        explanation: `Thay $x = ${x}, y = ${yVal}$ vào $P$: $P = ${a} \\cdot (${x})^2 - ${b} \\cdot (${x}) \\cdot (${yVal}) + ${c} \\cdot (${yVal})^2 = ${a * x * x} ${formatSignedConst(-b * x * yVal)} + ${c * yVal * yVal} = ${val}$.`,
        seed: v + 12,
      });
    },
  ];

  // =========================================================
  // VẬN DỤNG (Không phụ thuộc biến, Tìm x, Tìm đa thức M, Tìm m/n chia hết, Hình học đại số)
  // =========================================================
  const vdTemplates: Array<(v: number) => Question> = [
    // 1. Biểu thức không phụ thuộc vào biến x
    (v) => {
      const a = (v % 5) + 2;
      const b = ((v + 2) % 6) + 1;
      const c = ((v + 1) % 7) + 2;
      const d = (v % 4) + 1;
      // (x + a)(bx - c) - bx(x + a) + cx + d = bx^2 + (ab - c)x - ac - bx^2 - abx + cx + d = d - ac
      const val = d - a * c;
      const firstExpanded = formatPoly([
        { coef: b, vars: 'x^2' },
        { coef: a * b - c, vars: 'x' },
        { coef: -a * c, vars: '' },
      ]);
      const secondExpanded = formatPoly([
        { coef: b, vars: 'x^2' },
        { coef: a * b, vars: 'x' },
      ]);
      const bxStr = b === 1 ? 'x' : `${b}x`;
      const cleanExpr = `(x + ${a})(${bxStr} - ${c}) - ${bxStr}(x + ${a}) + ${c}x + ${d}`;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-4',
        level: 'van_dung',
        content: `Rút gọn biểu thức $A = ${cleanExpr}$ ta thu được kết quả là:`,
        correctOption: `$${val}$`,
        distractors: [`$${val + 2 * d}$`, `$${a * c + d}$`, `$${-val}$`, `$${val + a}$`],
        explanation: `Khai triển: $A = (${firstExpanded}) - (${secondExpanded}) + ${c}x + ${d} = ${d} - ${a * c} = ${val}$. Biểu thức không phụ thuộc vào biến $x$.`,
        seed: v + 1,
      });
    },
    // 2. Giải phương trình bậc nhất thu được sau khi nhân đa thức
    (v) => {
      const a = (v % 4) + 2;
      const b = ((v + 1) % 5) + 1;
      const x0 = ((v % 7) - 3) || 2;
      // (a x + b)(x - 1) - a x^2 = rhs => (b - a)x - b = rhs
      // ensure b != a
      const bFixed = b === a ? b + 1 : b;
      const coefX = bFixed - a;
      const rhs = coefX * x0 - bFixed;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-4',
        level: 'van_dung',
        content: `Tìm $x$ biết $(${a}x + ${bFixed})(x - 1) - ${a}x^2 = ${rhs}$:`,
        correctOption: `$x = ${x0}$`,
        distractors: [`$x = ${-x0}$`, `$x = ${x0 + 1}$`, `$x = ${x0 - 2}$`, `$x = ${x0 + 2}$`],
        explanation: `Khai triển vế trái: $${a}x^2 + (${bFixed} - ${a})x - ${bFixed} - ${a}x^2 = ${rhs} \\Leftrightarrow ${coefX}x = ${rhs + bFixed} \\Leftrightarrow x = ${x0}$.`,
        seed: v + 3,
      });
    },
    // 3. Tìm đa thức M biết M + A = B hoặc M - A = B
    (v) => {
      const a1 = (v % 5) + 2;
      const a2 = ((v + 1) % 4) + 1;
      const b1 = ((v + 2) % 6) + 3;
      const b2 = ((v + 3) % 5) + 2;
      const c0 = (v % 7) + 1;
      // M + (a1 x^2 - a2 xy) = b1 x^2 + b2 xy - c0 => M = (b1-a1)x^2 + (b2+a2)xy - c0
      const polyA = formatPoly([{ coef: a1, vars: 'x^2' }, { coef: -a2, vars: 'xy' }]);
      const polyB = formatPoly([
        { coef: b1, vars: 'x^2' },
        { coef: b2, vars: 'xy' },
        { coef: -c0, vars: '' },
      ]);
      const ans = formatPoly([
        { coef: b1 - a1, vars: 'x^2' },
        { coef: b2 + a2, vars: 'xy' },
        { coef: -c0, vars: '' },
      ]);
      const w1 = formatPoly([
        { coef: b1 + a1, vars: 'x^2' },
        { coef: b2 - a2, vars: 'xy' },
        { coef: -c0, vars: '' },
      ]);
      const w2 = formatPoly([
        { coef: b1 - a1, vars: 'x^2' },
        { coef: b2 - a2, vars: 'xy' },
        { coef: -c0, vars: '' },
      ]);
      const w3 = formatPoly([
        { coef: b1 - a1, vars: 'x^2' },
        { coef: b2 + a2, vars: 'xy' },
        { coef: c0, vars: '' },
      ]);
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-3',
        level: 'van_dung',
        content: `Tìm đa thức $M$ thỏa mãn $M + (${polyA}) = ${polyB}$:`,
        correctOption: `$M = ${ans}$`,
        distractors: [`$M = ${w1}$`, `$M = ${w2}$`, `$M = ${w3}$`],
        explanation: `Ta có $M = (${polyB}) - (${polyA}) = (${b1} - ${a1})x^2 + (${b2} + ${a2})xy - ${c0} = ${ans}$.`,
        seed: v + 5,
      });
    },
    // 4. Tìm số tự nhiên n để phép chia đa thức cho đơn thức là phép chia hết
    (v) => {
      const m1 = (v % 3) + 3; // 3..5
      const m2 = m1 + (Math.floor(v / 3) % 3) + 1;
      const y1 = (v % 3) + 2; // 2..4
      const y2 = y1 + 1;
      const minX = m1;
      const minY = y1;
      const askMax = v % 2 === 0;
      if (askMax) {
        return buildQuestion({
          id: nextId('vd'),
          chapterId: CHAPTER_ID,
          lessonId: 'bai-5',
          level: 'van_dung',
          content: `Tìm giá trị lớn nhất của số tự nhiên $n$ để đa thức $A = 6x^{${m2}}y^{${y2}} - 4x^{${m1}}y^{${y1}}$ chia hết cho đơn thức $B = 2x^n y^{${y1 - 1}}$:`,
          correctOption: `$n = ${minX}$`,
          distractors: [`$n = ${m2}$`, `$n = ${minX - 1}$`, `$n = ${minX + 1}$`, `$n = ${y2}$`],
          explanation: `Để $A$ chia hết cho $B$, từng hạng tử của $A$ phải chia hết cho $B$, tức là $n \\le ${m2}$ và $n \\le ${m1}$. Suy ra $n \\le ${minX}$. Giá trị lớn nhất của $n$ là $${minX}$.`,
          seed: v + 7,
        });
      }
      const countN = Math.min(minX, minY) + 1;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-5',
        level: 'van_dung',
        content: `Có bao nhiêu số tự nhiên $n$ để đơn thức $5x^{${m2}}y^{${y1}}$ chia hết cho đơn thức $3x^n y^n$?`,
        correctOption: `$${countN}$ giá trị`,
        distractors: [`$${countN - 1}$ giá trị`, `$${countN + 1}$ giá trị`, `$${m2 + 1}$ giá trị`, `$${countN + 2}$ giá trị`],
        explanation: `Điều kiện chia hết là $n \\le ${m2}$ và $n \\le ${y1}$, suy ra $0 \\le n \\le ${Math.min(m2, y1)}$. Vậy $n \\in \\{0; 1; ...; ${Math.min(m2, y1)}\\}$, gồm $${countN}$ giá trị tự nhiên.`,
        seed: v + 9,
      });
    },
    // 5. Bài toán thực tế diện tích mảnh vườn / khu đất hình chữ nhật
    (v) => {
      const a = (v % 6) + 2;
      const b = (Math.floor(v / 6) % 5) + 1;
      const k = (Math.floor(v / 30) % 2) + 2; // 2 or 3
      const contexts = [
        { area: 'mảnh vườn hình chữ nhật', cut: 'ao cá hình vuông', remain: 'phần đất trồng cây còn lại' },
        { area: 'khu đất hình chữ nhật', cut: 'sân chơi hình vuông', remain: 'phần đất trồng hoa còn lại' },
        { area: 'tấm bìa hình chữ nhật', cut: 'ô hình vuông', remain: 'phần bìa còn lại' },
      ];
      const ctx = contexts[v % contexts.length];
      // S = (kx + a)(x + b) - x^2 = (k - 1)x^2 + (a + kb)x + ab
      const c2 = k - 1;
      const c1 = a + k * b;
      const c0 = a * b;
      const ans = formatPoly([
        { coef: c2, vars: 'x^2' },
        { coef: c1, vars: 'x' },
        { coef: c0, vars: '' },
      ]);
      const w1 = formatPoly([
        { coef: k, vars: 'x^2' },
        { coef: c1, vars: 'x' },
        { coef: c0, vars: '' },
      ]);
      const w2 = formatPoly([
        { coef: c2, vars: 'x^2' },
        { coef: a + b, vars: 'x' },
        { coef: c0, vars: '' },
      ]);
      const w3 = formatPoly([
        { coef: c2, vars: 'x^2' },
        { coef: c1, vars: 'x' },
        { coef: a + b, vars: '' },
      ]);
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'luyen-tap-c1',
        level: 'van_dung',
        content: `Một ${ctx.area} có chiều dài $(${k}x + ${a})\\text{ m}$ và chiều rộng $(x + ${b})\\text{ m}$ ($x > 0$). Bên trong người ta khoét một ${ctx.cut} có cạnh $x\\text{ m}$. Đa thức biểu thị diện tích ${ctx.remain} là:`,
        correctOption: `$${ans}\\text{ (m}^2\\text{)}$`,
        distractors: [
          `$${w1}\\text{ (m}^2\\text{)}$`,
          `$${w2}\\text{ (m}^2\\text{)}$`,
          `$${w3}\\text{ (m}^2\\text{)}$`,
        ],
        explanation: `Diện tích ${ctx.area} là $(${k}x + ${a})(x + ${b}) = ${k}x^2 + ${c1}x + ${c0}$. Trừ diện tích ${ctx.cut} là $x^2$, diện tích ${ctx.remain} là $(${k}x^2 + ${c1}x + ${c0}) - x^2 = ${ans}\\text{ (m}^2\\text{)}$.`,
        seed: v + 11,
      });
    },
    // 6. Rút gọn phép chia đa thức rồi tính giá trị
    (v) => {
      const k = (v % 4) + 2;
      const a = (v % 5) + 2;
      const b = ((v + 1) % 4) + 1;
      const c = ((v + 2) % 5) + 1;
      const x = (v % 3) + 1;
      const y = (Math.floor(v / 3) % 2) + 1;
      // (k*a x^3y^2 - k*b x^2y^2 + k*c xy^2) : (k xy) = a x^2 y - b x y + c y
      const val = a * x * x * y - b * x * y + c * y;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'luyen-tap-c1',
        level: 'van_dung',
        content: `Tính giá trị của biểu thức $P = (${k * a}x^3y^2 - ${k * b}x^2y^2 + ${k * c}xy^2) : (${k}xy)$ tại $x = ${x}$ và $y = ${y}$:`,
        correctOption: `$${val}$`,
        distractors: [`$${val + 2 * b * x * y}$`, `$${val + k}$`, `$${val - c * y}$`, `$${val + 3}$`],
        explanation: `Rút gọn: $P = ${a}x^2y - ${b}xy + ${c}y$. Thay $x = ${x}, y = ${y}$ vào ta được: $P = ${a} \\cdot ${x * x} \\cdot ${y} - ${b} \\cdot ${x} \\cdot ${y} + ${c} \\cdot ${y} = ${val}$.`,
        seed: v + 13,
      });
    },
  ];

  return [
    ...collectFromTemplates(nbTemplates, needed.nhan_biet, existingContents),
    ...collectFromTemplates(thTemplates, needed.thong_hieu, existingContents),
    ...collectFromTemplates(vdTemplates, needed.van_dung, existingContents),
  ];
}
