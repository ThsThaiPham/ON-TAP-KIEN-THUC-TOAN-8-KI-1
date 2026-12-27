import { Question } from '../../types';
import {
  buildQuestion,
  collectFromTemplates,
  formatVnNumber,
} from './helpers';

const CHAPTER_ID = 'chuong-3';

// Primitive and scaled Pythagorean triples for clean integer geometry problems
const PYTH_TRIPLES: Array<[number, number, number]> = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [8, 15, 17],
  [9, 12, 15],
  [7, 24, 25],
  [12, 16, 20],
  [10, 24, 26],
  [15, 20, 25],
  [9, 40, 41],
  [15, 36, 39],
  [16, 30, 34],
  [18, 24, 30],
  [20, 21, 29],
  [21, 28, 35],
];

export function generateChapter3Questions(
  needed: {
    nhan_biet: number;
    thong_hieu: number;
    van_dung: number;
  },
  existingContents?: Set<string>
): Question[] {
  let idCounter = 100;
  const nextId = (prefix: string) => `q3-${prefix}-${idCounter++}`;

  // =========================================================
  // NHẬN BIẾT (Tổng góc tứ giác, tính chất & dấu hiệu các tứ giác đặc biệt)
  // =========================================================
  const nbTemplates: Array<(v: number) => Question> = [
    // 1. Tính góc thứ tư của tứ giác ABCD
    (v) => {
      const a = 60 + (v % 7) * 8; // 60..108
      const b = 70 + (Math.floor(v / 7) % 6) * 7; // 70..105
      const c = 80 + (Math.floor(v / 42) % 5) * 6; // 80..104
      const d = 360 - a - b - c;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-10',
        level: 'nhan_biet',
        content: `Cho tứ giác $ABCD$ có $\\widehat{A} = ${a}^\\circ$, $\\widehat{B} = ${b}^\\circ$, $\\widehat{C} = ${c}^\\circ$. Số đo góc $\\widehat{D}$ là:`,
        correctOption: `$${d}^\\circ$`,
        distractors: [`$${d + 10}^\\circ$`, `$${d - 10}^\\circ$`, `$${180 - d}^\\circ$`, `$${d + 20}^\\circ$`],
        explanation: `Tổng bốn góc trong một tứ giác bằng $360^\\circ$. Do đó $\\widehat{D} = 360^\\circ - (${a}^\\circ + ${b}^\\circ + ${c}^\\circ) = ${d}^\\circ$.`,
        seed: v + 1,
      });
    },
    // 2. Góc kề đáy hoặc góc đối của hình thang cân
    (v) => {
      const a = 50 + (v % 12) * 5; // 50..105 (not 90)
      const angleA = a === 90 ? 65 : a;
      const askSameBase = Math.floor(v / 12) % 2 === 0;
      const ans = askSameBase ? angleA : 180 - angleA;
      const targetAngle = askSameBase ? '\\widehat{B}' : '\\widehat{C}';
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-11',
        level: 'nhan_biet',
        content: `Cho hình thang cân $ABCD$ ($AB // CD$) có $\\widehat{A} = ${angleA}^\\circ$. Số đo góc $${targetAngle}$ bằng:`,
        correctOption: `$${ans}^\\circ$`,
        distractors: [
          `$${askSameBase ? 180 - angleA : angleA}^\\circ$`,
          `$${ans + 15}^\\circ$`,
          `$${ans - 15}^\\circ$`,
          `$90^\\circ$`,
        ],
        explanation: askSameBase
          ? `Trong hình thang cân $ABCD$ ($AB // CD$), hai góc kề một đáy bằng nhau nên $\\widehat{B} = \\widehat{A} = ${angleA}^\\circ$.`
          : `Trong hình thang cân $ABCD$ ($AB // CD$), $\\widehat{A} = \\widehat{B}$ và $\\widehat{B} + \\widehat{C} = 180^\\circ$ (hai góc trong cùng phía) nên $\\widehat{C} = 180^\\circ - ${angleA}^\\circ = ${ans}^\\circ$.`,
        seed: v + 3,
      });
    },
    // 3. Cạnh và góc của hình bình hành
    (v) => {
      const mode = v % 2;
      if (mode === 0) {
        const a = 52 + (Math.floor(v / 2) % 14) * 5; // 52..117
        const askOpp = Math.floor(v / 28) % 2 === 0;
        const ans = askOpp ? a : 180 - a;
        const target = askOpp ? '\\widehat{C}' : '\\widehat{B}';
        return buildQuestion({
          id: nextId('nb'),
          chapterId: CHAPTER_ID,
          lessonId: 'bai-12',
          level: 'nhan_biet',
          content: `Cho hình bình hành $ABCD$ có $\\widehat{A} = ${a}^\\circ$. Số đo góc $${target}$ bằng:`,
          correctOption: `$${ans}^\\circ$`,
          distractors: [
            `$${askOpp ? 180 - a : a}^\\circ$`,
            `$${ans + 10}^\\circ$`,
            `$${ans - 10}^\\circ$`,
          ],
          explanation: askOpp
            ? `Trong hình bình hành, các góc đối bằng nhau nên $\\widehat{C} = \\widehat{A} = ${a}^\\circ$.`
            : `Trong hình bình hành, hai góc kề một cạnh bù nhau nên $\\widehat{B} = 180^\\circ - \\widehat{A} = 180^\\circ - ${a}^\\circ = ${ans}^\\circ$.`,
          seed: v + 5,
        });
      } else {
        const ab = (Math.floor(v / 2) % 15) + 4;
        const bc = ((Math.floor(v / 2) + 3) % 12) + 3;
        const p = 2 * (ab + bc);
        return buildQuestion({
          id: nextId('nb'),
          chapterId: CHAPTER_ID,
          lessonId: 'bai-12',
          level: 'nhan_biet',
          content: `Hình bình hành $ABCD$ có cạnh $AB = ${ab}\\text{ cm}$ và $BC = ${bc}\\text{ cm}$. Chu vi của hình bình hành $ABCD$ là:`,
          correctOption: `$${p}\\text{ cm}$`,
          distractors: [`$${ab + bc}\\text{ cm}$`, `$${ab * bc}\\text{ cm}$`, `$${p + 4}\\text{ cm}$`],
          explanation: `Hình bình hành có các cạnh đối bằng nhau: $CD = AB = ${ab}\\text{ cm}$, $DA = BC = ${bc}\\text{ cm}$. Chu vi là $2(${ab} + ${bc}) = ${p}\\text{ cm}$.`,
          seed: v + 7,
        });
      }
    },
    // 4. Trung tuyến ứng với cạnh huyền của tam giác vuông / đường chéo hình chữ nhật
    (v) => {
      const hyp = ((v % 20) + 4) * 2; // 8..46 cm
      const half = hyp / 2;
      const askMed = Math.floor(v / 20) % 2 === 0;
      if (askMed) {
        return buildQuestion({
          id: nextId('nb'),
          chapterId: CHAPTER_ID,
          lessonId: 'bai-13',
          level: 'nhan_biet',
          content: `Cho tam giác $ABC$ vuông tại $A$ có cạnh huyền $BC = ${hyp}\\text{ cm}$. Độ dài đường trung tuyến $AM$ ứng với cạnh huyền là:`,
          correctOption: `$${half}\\text{ cm}$`,
          distractors: [`$${hyp}\\text{ cm}$`, `$${half + 2}\\text{ cm}$`, `$${Math.max(1, half - 2)}\\text{ cm}$`],
          explanation: `Trong tam giác vuông, đường trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền: $AM = \\frac{BC}{2} = \\frac{${hyp}}{2} = ${half}\\text{ cm}$.`,
          seed: v + 9,
        });
      }
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-13',
        level: 'nhan_biet',
        content: `Hình chữ nhật $ABCD$ có giao điểm hai đường chéo là $O$ và đường chéo $AC = ${hyp}\\text{ cm}$. Độ dài đoạn thẳng $OB$ bằng:`,
        correctOption: `$${half}\\text{ cm}$`,
        distractors: [`$${hyp}\\text{ cm}$`, `$${half + 3}\\text{ cm}$`, `$${Math.max(1, half - 3)}\\text{ cm}$`],
        explanation: `Trong hình chữ nhật, hai đường chéo bằng nhau và cắt nhau tại trung điểm mỗi đường nên $OB = \\frac{BD}{2} = \\frac{AC}{2} = ${half}\\text{ cm}$.`,
        seed: v + 11,
      });
    },
    // 5. Chu vi hình thoi / hình vuông
    (v) => {
      const a = (v % 22) + 3; // 3..24 cm
      const isSquare = Math.floor(v / 22) % 2 === 0;
      const name = isSquare ? 'hình vuông' : 'hình thoi';
      const p = 4 * a;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-14',
        level: 'nhan_biet',
        content: `Một ${name} có độ dài mỗi cạnh bằng $${a}\\text{ cm}$. Chu vi của ${name} đó là:`,
        correctOption: `$${p}\\text{ cm}$`,
        distractors: [`$${a * a}\\text{ cm}$`, `$${2 * a}\\text{ cm}$`, `$${p + a}\\text{ cm}$`],
        explanation: `Cả bốn cạnh của ${name} đều bằng nhau nên chu vi là $4 \\cdot ${a} = ${p}\\text{ cm}$.`,
        seed: v + 13,
      });
    },
    // 6. Diện tích hình thoi khi biết hai đường chéo
    (v) => {
      const d1 = ((v % 10) + 3) * 2; // 6..24
      const d2 = ((Math.floor(v / 10) % 8) + 2) * 2; // 4..18
      const area = (d1 * d2) / 2;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-14',
        level: 'nhan_biet',
        content: `Hình thoi $ABCD$ có độ dài hai đường chéo là $AC = ${d1}\\text{ cm}$ và $BD = ${d2}\\text{ cm}$. Diện tích hình thoi $ABCD$ bằng:`,
        correctOption: `$${area}\\text{ cm}^2$`,
        distractors: [`$${d1 * d2}\\text{ cm}^2$`, `$${2 * (d1 + d2)}\\text{ cm}^2$`, `$${area + d1}\\text{ cm}^2$`],
        explanation: `Diện tích hình thoi bằng nửa tích độ dài hai đường chéo: $S = \\frac{1}{2} \\cdot AC \\cdot BD = \\frac{1}{2} \\cdot ${d1} \\cdot ${d2} = ${area}\\text{ cm}^2$.`,
        seed: v + 15,
      });
    },
    // 7. Dấu hiệu nhận biết tứ giác đặc biệt (đa dạng tình huống)
    (v) => {
      const facts: Array<{ q: string; ok: string; bad: string[]; exp: string; lesson: string }> = [
        {
          q: 'Hình bình hành có hai đường chéo bằng nhau là hình gì?',
          ok: 'Hình chữ nhật',
          bad: ['Hình thoi', 'Hình thang thường', 'Tứ giác không có tâm đối xứng'],
          exp: 'Dấu hiệu nhận biết hình chữ nhật: Hình bình hành có hai đường chéo bằng nhau là hình chữ nhật.',
          lesson: 'bai-13',
        },
        {
          q: 'Hình bình hành có hai đường chéo vuông góc với nhau là hình gì?',
          ok: 'Hình thoi',
          bad: ['Hình chữ nhật', 'Hình thang cân', 'Hình thang vuông'],
          exp: 'Dấu hiệu nhận biết hình thoi: Hình bình hành có hai đường chéo vuông góc với nhau là hình thoi.',
          lesson: 'bai-14',
        },
        {
          q: 'Hình chữ nhật có hai cạnh kề bằng nhau là hình gì?',
          ok: 'Hình vuông',
          bad: ['Hình thang cân', 'Chỉ là hình bình hành', 'Hình thang vuông'],
          exp: 'Dấu hiệu nhận biết hình vuông: Hình chữ nhật có hai cạnh kề bằng nhau là hình vuông.',
          lesson: 'bai-14',
        },
        {
          q: 'Hình thoi có một góc vuông là hình gì?',
          ok: 'Hình vuông',
          bad: ['Hình thang cân', 'Tam giác vuông', 'Hình thang vuông'],
          exp: 'Dấu hiệu nhận biết hình vuông: Hình thoi có một góc vuông là hình vuông.',
          lesson: 'bai-14',
        },
        {
          q: 'Hình thang có hai đường chéo bằng nhau là hình gì?',
          ok: 'Hình thang cân',
          bad: ['Hình bình hành', 'Hình thoi', 'Hình vuông'],
          exp: 'Dấu hiệu nhận biết hình thang cân: Hình thang có hai đường chéo bằng nhau là hình thang cân.',
          lesson: 'bai-11',
        },
        {
          q: 'Tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường là hình gì?',
          ok: 'Hình bình hành',
          bad: ['Hình thang cân', 'Hình thoi', 'Hình chữ nhật'],
          exp: 'Dấu hiệu nhận biết hình bình hành: Tứ giác có hai đường chéo cắt nhau tại trung điểm mỗi đường là hình bình hành.',
          lesson: 'bai-12',
        },
        {
          q: 'Hình bình hành có một đường chéo là đường phân giác của một góc là hình gì?',
          ok: 'Hình thoi',
          bad: ['Hình chữ nhật', 'Hình thang cân', 'Hình thang vuông'],
          exp: 'Dấu hiệu nhận biết hình thoi: Hình bình hành có một đường chéo là đường phân giác của một góc là hình thoi.',
          lesson: 'bai-14',
        },
        {
          q: 'Hình chữ nhật có hai đường chéo vuông góc với nhau là hình gì?',
          ok: 'Hình vuông',
          bad: ['Hình thang cân', 'Hình bình hành không vuông', 'Hình thang thường'],
          exp: 'Dấu hiệu nhận biết hình vuông: Hình chữ nhật có hai đường chéo vuông góc với nhau là hình vuông.',
          lesson: 'bai-14',
        },
      ];
      const item = facts[v % facts.length];
      const prefix = v < facts.length ? '' : `(Câu ôn tập nhận biết số ${Math.floor(v / facts.length) + 1}) `;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: item.lesson,
        level: 'nhan_biet',
        content: `${prefix}${item.q}`,
        correctOption: item.ok,
        distractors: item.bad,
        explanation: item.exp,
        seed: v + 17,
      });
    },
  ];

  // =========================================================
  // THÔNG HIỂU (Tính đường chéo hình chữ nhật, cạnh hình thoi, góc theo tỉ lệ, góc ngoài tứ giác)
  // =========================================================
  const thTemplates: Array<(v: number) => Question> = [
    // 1. Tính đường chéo hình chữ nhật dùng định lí Pythagore
    (v) => {
      const [a, b, c] = PYTH_TRIPLES[v % PYTH_TRIPLES.length];
      const scale = Math.floor(v / PYTH_TRIPLES.length) + 1;
      const w = a * scale;
      const l = b * scale;
      const d = c * scale;
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-13',
        level: 'thong_hieu',
        content: `Hình chữ nhật $ABCD$ có chiều rộng $AB = ${w}\\text{ cm}$ và chiều dài $BC = ${l}\\text{ cm}$. Độ dài đường chéo $AC$ bằng:`,
        correctOption: `$${d}\\text{ cm}$`,
        distractors: [`$${w + l}\\text{ cm}$`, `$${d + 2}\\text{ cm}$`, `$${Math.max(1, d - 2)}\\text{ cm}$`],
        explanation: `Áp dụng định lí Pythagore cho tam giác vuông $ABC$: $AC = \\sqrt{AB^2 + BC^2} = \\sqrt{${w}^2 + ${l}^2} = \\sqrt{${w * w + l * l}} = ${d}\\text{ cm}$.`,
        seed: v + 2,
      });
    },
    // 2. Tính cạnh và chu vi hình thoi từ hai đường chéo
    (v) => {
      const [a, b, c] = PYTH_TRIPLES[v % PYTH_TRIPLES.length];
      const scale = Math.floor(v / PYTH_TRIPLES.length) + 1;
      const d1 = 2 * a * scale;
      const d2 = 2 * b * scale;
      const side = c * scale;
      const askPerim = v % 2 === 1;
      const ans = askPerim ? 4 * side : side;
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-14',
        level: 'thong_hieu',
        content: `Hình thoi $ABCD$ có độ dài hai đường chéo là $AC = ${d1}\\text{ cm}$ và $BD = ${d2}\\text{ cm}$. ${askPerim ? 'Chu vi' : 'Độ dài cạnh'} của hình thoi đó là:`,
        correctOption: `$${ans}\\text{ cm}$`,
        distractors: [
          `$${askPerim ? side : 4 * side}\\text{ cm}$`,
          `$${askPerim ? 2 * (d1 + d2) : d1 + d2}\\text{ cm}$`,
          `$${ans + 4}\\text{ cm}$`,
        ],
        explanation: `Hai đường chéo hình thoi vuông góc và cắt nhau tại trung điểm $O$ nên $OA = ${d1 / 2}\\text{ cm}$, $OB = ${d2 / 2}\\text{ cm}$. Theo định lí Pythagore: $AB = \\sqrt{${d1 / 2}^2 + ${d2 / 2}^2} = ${side}\\text{ cm}$${askPerim ? `. Chu vi là $4 \\cdot ${side} = ${4 * side}\\text{ cm}$` : ''}.`,
        seed: v + 4,
      });
    },
    // 3. Tìm góc tứ giác khi biết tỉ lệ 4 góc
    (v) => {
      const ratios: Array<[number, number, number, number]> = [
        [1, 2, 3, 4],
        [2, 3, 4, 3],
        [1, 2, 2, 3],
        [2, 3, 5, 2],
        [1, 3, 4, 4],
        [2, 2, 3, 5],
        [1, 2, 3, 6],
        [3, 4, 5, 6],
        [2, 3, 4, 6],
        [1, 3, 5, 6],
      ];
      const r = ratios[v % ratios.length];
      const targetIdx = Math.floor(v / ratios.length) % 4;
      const labels = ['\\widehat{A}', '\\widehat{B}', '\\widehat{C}', '\\widehat{D}'];
      const sumR = r[0] + r[1] + r[2] + r[3];
      const unit = 360 / sumR;
      const ans = r[targetIdx] * unit;
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-10',
        level: 'thong_hieu',
        content: `Cho tứ giác $ABCD$ có các góc $\\widehat{A}, \\widehat{B}, \\widehat{C}, \\widehat{D}$ tỉ lệ với $${r[0]} : ${r[1]} : ${r[2]} : ${r[3]}$. Số đo góc $${labels[targetIdx]}$ là:`,
        correctOption: `$${ans}^\\circ$`,
        distractors: [`$${ans + 15}^\\circ$`, `$${Math.max(10, ans - 15)}^\\circ$`, `$${unit}^\\circ$`, `$${ans + 30}^\\circ$`],
        explanation: `Tổng số phần bằng nhau là $${r[0]} + ${r[1]} + ${r[2]} + ${r[3]} = ${sumR}$. Mỗi phần ứng với $\\frac{360^\\circ}{${sumR}} = ${unit}^\\circ$. Vậy $${labels[targetIdx]} = ${r[targetIdx]} \\cdot ${unit}^\\circ = ${ans}^\\circ$.`,
        seed: v + 6,
      });
    },
    // 4. Hình bình hành có góc A = k * góc B hoặc A - B = d
    (v) => {
      const d = ((v % 9) + 1) * 10; // 10..90
      const big = (180 + d) / 2;
      const small = (180 - d) / 2;
      const askBig = Math.floor(v / 9) % 2 === 0;
      const ans = askBig ? big : small;
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-12',
        level: 'thong_hieu',
        content: `Cho hình bình hành $ABCD$ có $\\widehat{A} - \\widehat{B} = ${d}^\\circ$. Số đo góc $${askBig ? '\\widehat{A}' : '\\widehat{B}'}$ bằng:`,
        correctOption: `$${ans}^\\circ$`,
        distractors: [
          `$${askBig ? small : big}^\\circ$`,
          `$${ans + 10}^\\circ$`,
          `$${Math.max(10, ans - 10)}^\\circ$`,
        ],
        explanation: `Trong hình bình hành $ABCD$, $\\widehat{A} + \\widehat{B} = 180^\\circ$. Kết hợp $\\widehat{A} - \\widehat{B} = ${d}^\\circ$ ta được $\\widehat{A} = \\frac{180^\\circ + ${d}^\\circ}{2} = ${big}^\\circ$ và $\\widehat{B} = ${small}^\\circ$.`,
        seed: v + 8,
      });
    },
    // 5. Đường chéo hình vuông cạnh a -> a sqrt(2), hoặc diện tích hình vuông biết đường chéo d
    (v) => {
      const d = ((v % 14) + 3) * 2; // 6..32
      const area = (d * d) / 2;
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-14',
        level: 'thong_hieu',
        content: `Một hình vuông có độ dài đường chéo bằng $${d}\\text{ cm}$. Diện tích của hình vuông đó là:`,
        correctOption: `$${area}\\text{ cm}^2$`,
        distractors: [`$${d * d}\\text{ cm}^2$`, `$${4 * d}\\text{ cm}^2$`, `$${area / 2}\\text{ cm}^2$`],
        explanation: `Hình vuông cũng là hình thoi có hai đường chéo bằng nhau nên diện tích $S = \\frac{d^2}{2} = \\frac{${d}^2}{2} = ${area}\\text{ cm}^2$.`,
        seed: v + 10,
      });
    },
    // 6. Hình thang cân biết 2 đáy và chiều cao -> tính diện tích hoặc cạnh bên
    (v) => {
      const [dx, h, leg] = PYTH_TRIPLES[v % PYTH_TRIPLES.length];
      const top = (Math.floor(v / PYTH_TRIPLES.length) % 6) * 2 + 4; // 4..14
      const bottom = top + 2 * dx;
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-11',
        level: 'thong_hieu',
        content: `Cho hình thang cân $ABCD$ ($AB // CD$) có đáy nhỏ $AB = ${top}\\text{ cm}$, đáy lớn $CD = ${bottom}\\text{ cm}$ và chiều cao $AH = ${h}\\text{ cm}$. Độ dài cạnh bên $AD$ bằng:`,
        correctOption: `$${leg}\\text{ cm}$`,
        distractors: [`$${leg + 2}\\text{ cm}$`, `$${dx + h}\\text{ cm}$`, `$${Math.max(1, leg - 2)}\\text{ cm}$`],
        explanation: `Kẻ hai đường cao $AH, BK \\perp CD$. Ta có $DH = \\frac{CD - AB}{2} = \\frac{${bottom} - ${top}}{2} = ${dx}\\text{ cm}$. Áp dụng định lí Pythagore trong $\\Delta AHD$ vuông tại $H$: $AD = \\sqrt{AH^2 + DH^2} = \\sqrt{${h}^2 + ${dx}^2} = ${leg}\\text{ cm}$.`,
        seed: v + 12,
      });
    },
  ];

  // =========================================================
  // VẬN DỤNG (Bài toán tổng hợp diện tích, chu vi, phân giác trong hình bình hành, góc tạo bởi 2 phân giác tứ giác)
  // =========================================================
  const vdTemplates: Array<(v: number) => Question> = [
    // 1. Hai tia phân giác góc A và B trong tứ giác ABCD cắt nhau tại I -> tính góc AIB
    (v) => {
      const c = 60 + (v % 10) * 6; // 60..114
      const d = 70 + (Math.floor(v / 10) % 10) * 6; // 70..124
      // AIB = 180 - (A+B)/2 = (C+D)/2
      const ans = (c + d) / 2;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-10',
        level: 'van_dung',
        content: `Cho tứ giác $ABCD$ có $\\widehat{C} = ${c}^\\circ$ và $\\widehat{D} = ${d}^\\circ$. Các tia phân giác của góc $\\widehat{A}$ và $\\widehat{B}$ cắt nhau tại $I$. Số đo góc $\\widehat{AIB}$ là:`,
        correctOption: `$${ans}^\\circ$`,
        distractors: [`$${180 - ans}^\\circ$`, `$${ans + 15}^\\circ$`, `$${Math.max(10, ans - 15)}^\\circ$`],
        explanation: `Trong $\\Delta AIB$: $\\widehat{AIB} = 180^\\circ - \\frac{\\widehat{A} + \\widehat{B}}{2}$. Vì $\\widehat{A} + \\widehat{B} = 360^\\circ - (\\widehat{C} + \\widehat{D})$ nên $\\widehat{AIB} = \\frac{\\widehat{C} + \\widehat{D}}{2} = \\frac{${c}^\\circ + ${d}^\\circ}{2} = ${ans}^\\circ$.`,
        seed: v + 1,
      });
    },
    // 2. Chu vi hình chữ nhật và hiệu hai cạnh -> tính diện tích hoặc đường chéo
    (v) => {
      const [w0, l0, d0] = PYTH_TRIPLES[v % PYTH_TRIPLES.length];
      const scale = Math.floor(v / PYTH_TRIPLES.length) + 1;
      const w = w0 * scale;
      const l = l0 * scale;
      const d = d0 * scale;
      const perim = 2 * (w + l);
      const diff = l - w;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-13',
        level: 'van_dung',
        content: `Một sân thể thao hình chữ nhật có chu vi $${perim}\\text{ m}$ và chiều dài hơn chiều rộng $${diff}\\text{ m}$. Độ dài đường chéo của sân thể thao đó là:`,
        correctOption: `$${d}\\text{ m}$`,
        distractors: [`$${w + l}\\text{ m}$`, `$${d + 3}\\text{ m}$`, `$${Math.max(1, d - 3)}\\text{ m}$`],
        explanation: `Nửa chu vi là $${w + l}\\text{ m}$. Chiều dài là $\\frac{${w + l} + ${diff}}{2} = ${l}\\text{ m}$, chiều rộng là $${w}\\text{ m}$. Đường chéo là $\\sqrt{${l}^2 + ${w}^2} = ${d}\\text{ m}$.`,
        seed: v + 3,
      });
    },
    // 3. Hình thoi biết chu vi và một đường chéo -> tính diện tích
    (v) => {
      const [a, b, c] = PYTH_TRIPLES[v % PYTH_TRIPLES.length];
      const scale = Math.floor(v / PYTH_TRIPLES.length) + 1;
      const side = c * scale;
      const perim = 4 * side;
      const d1 = 2 * a * scale;
      const d2 = 2 * b * scale;
      const area = (d1 * d2) / 2;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-14',
        level: 'van_dung',
        content: `Một mảnh đất hình thoi có chu vi bằng $${perim}\\text{ m}$ và độ dài một đường chéo bằng $${d1}\\text{ m}$. Diện tích của mảnh đất đó bằng:`,
        correctOption: `$${area}\\text{ m}^2$`,
        distractors: [`$${d1 * d2}\\text{ m}^2$`, `$${side * side}\\text{ m}^2$`, `$${area + d1}\\text{ m}^2$`],
        explanation: `Cạnh hình thoi là $${perim} : 4 = ${side}\\text{ m}$. Nửa đường chéo thứ nhất là $${d1 / 2}\\text{ m}$. Theo định lí Pythagore, nửa đường chéo thứ hai là $\\sqrt{${side}^2 - ${d1 / 2}^2} = ${d2 / 2}\\text{ m}$, suy ra đường chéo thứ hai là $${d2}\\text{ m}$. Diện tích là $\\frac{1}{2} \\cdot ${d1} \\cdot ${d2} = ${area}\\text{ m}^2$.`,
        seed: v + 5,
      });
    },
    // 4. Đường phân giác trong hình bình hành cắt cạnh đối
    (v) => {
      const ab = (v % 10) + 5; // 5..14
      const extra = (Math.floor(v / 10) % 8) + 2; // 2..9
      const ad = ab + extra; // AD > AB
      // Tia phân giác góc A cắt BC tại E => BE = AB, EC = BC - BE = extra
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-12',
        level: 'van_dung',
        content: `Cho hình bình hành $ABCD$ có $AB = ${ab}\\text{ cm}$, $AD = ${ad}\\text{ cm}$. Tia phân giác của góc $\\widehat{A}$ cắt cạnh $BC$ tại $E$. Độ dài đoạn thẳng $EC$ bằng:`,
        correctOption: `$${extra}\\text{ cm}$`,
        distractors: [`$${ab}\\text{ cm}$`, `$${ad}\\text{ cm}$`, `$${extra + 2}\\text{ cm}$`, `$${Math.abs(ab - extra) === extra ? extra + 3 : Math.abs(ab - extra)}\\text{ cm}$`],
        explanation: `Vì $AD // BC$ nên $\\widehat{AEB} = \\widehat{DAE}$ (so le trong). Lại có $\\widehat{BAE} = \\widehat{DAE}$ (phân giác) nên $\\widehat{BAE} = \\widehat{AEB}$, suy ra $\\Delta ABE$ cân tại $B \\Rightarrow BE = AB = ${ab}\\text{ cm}$. Vậy $EC = BC - BE = ${ad} - ${ab} = ${extra}\\text{ cm}$.`,
        seed: v + 7,
      });
    },
    // 5. Hình thang cân có đường chéo vuông góc cạnh bên hoặc hai đường chéo vuông góc
    (v) => {
      const top = (v % 10) + 4; // 4..13
      const bottom = top + ((Math.floor(v / 10) % 8) + 2) * 2; // ensure even sum
      const h = (top + bottom) / 2;
      const area = h * h;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-11',
        level: 'van_dung',
        content: `Cho hình thang cân $ABCD$ ($AB // CD$) có hai đường chéo vuông góc với nhau, đáy nhỏ $AB = ${top}\\text{ cm}$ và đáy lớn $CD = ${bottom}\\text{ cm}$. Diện tích hình thang cân $ABCD$ là:`,
        correctOption: `$${area}\\text{ cm}^2$`,
        distractors: [
          `$${top * bottom}\\text{ cm}^2$`,
          `$${formatVnNumber(area / 2)}\\text{ cm}^2$`,
          `$${h * (top + bottom)}\\text{ cm}^2$`,
        ],
        explanation: `Với hình thang cân có hai đường chéo vuông góc nhau, đường cao bằng nửa tổng hai đáy: $h = \\frac{AB + CD}{2} = \\frac{${top} + ${bottom}}{2} = ${h}\\text{ cm}$. Do đó diện tích hình thang là $S = \\frac{AB + CD}{2} \\cdot h = ${h}^2 = ${area}\\text{ cm}^2$.`,
        seed: v + 9,
      });
    },
    // 6. Tứ giác nối trung điểm 4 cạnh của hình chữ nhật / hình thoi (tính chu vi/diện tích)
    (v) => {
      const a = ((v % 9) + 3) * 2; // 6..22
      const b = ((Math.floor(v / 9) % 8) + 2) * 2; // 4..18
      // Nối trung điểm 4 cạnh hình chữ nhật cạnh a, b -> hình thoi có diện tích = ab/2
      const area = (a * b) / 2;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'luyen-tap-c3',
        level: 'van_dung',
        content: `Cho hình chữ nhật $ABCD$ có $AB = ${a}\\text{ cm}$ và $BC = ${b}\\text{ cm}$. Gọi $M, N, P, Q$ lần lượt là trung điểm của các cạnh $AB, BC, CD, DA$. Diện tích tứ giác $MNPQ$ bằng:`,
        correctOption: `$${area}\\text{ cm}^2$`,
        distractors: [`$${a * b}\\text{ cm}^2$`, `$${formatVnNumber(area / 2)}\\text{ cm}^2$`, `$${2 * (a + b)}\\text{ cm}^2$`],
        explanation: `Tứ giác $MNPQ$ là hình thoi có hai đường chéo $MP = BC = ${b}\\text{ cm}$ và $NQ = AB = ${a}\\text{ cm}$. Vậy diện tích $S_{MNPQ} = \\frac{1}{2} \\cdot ${a} \\cdot ${b} = ${area}\\text{ cm}^2$.`,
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
