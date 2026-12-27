import { Question } from '../../types';
import {
  buildQuestion,
  collectFromTemplates,
  formatFractionLatex,
  formatVnNumber,
} from './helpers';

const CHAPTER_ID = 'chuong-4';

export function generateChapter4Questions(
  needed: {
    nhan_biet: number;
    thong_hieu: number;
    van_dung: number;
  },
  existingContents?: Set<string>
): Question[] {
  let idCounter = 100;
  const nextId = (prefix: string) => `q4-${prefix}-${idCounter++}`;

  // =========================================================
  // NHẬN BIẾT (Tỉ số hai đoạn thẳng, Đường trung bình, Tỉ lệ Thalès & phân giác cơ bản)
  // =========================================================
  const nbTemplates: Array<(v: number) => Question> = [
    // 1. Tỉ số của hai đoạn thẳng (cùng đơn vị hoặc đổi đơn vị dm/cm)
    (v) => {
      const a = (v % 12) + 2;
      const b = ((Math.floor(v / 12) % 9) + 3);
      const bFixed = b === a ? b + 1 : b;
      const ratio = formatFractionLatex(a, bFixed);
      const inv = formatFractionLatex(bFixed, a);
      const wrong1 = formatFractionLatex(a, a + bFixed);
      const wrong2 = formatFractionLatex(a + 1, bFixed);
      const convertUnit = v % 3 === 0;
      if (convertUnit) {
        const cm = a * 2;
        const dm = bFixed; // bFixed dm = 10*bFixed cm
        const rUnit = formatFractionLatex(cm, dm * 10);
        return buildQuestion({
          id: nextId('nb'),
          chapterId: CHAPTER_ID,
          lessonId: 'bai-15',
          level: 'nhan_biet',
          content: `Cho hai đoạn thẳng $AB = ${cm}\\text{ cm}$ và $CD = ${dm}\\text{ dm}$. Tỉ số $\\frac{AB}{CD}$ bằng:`,
          correctOption: `$${rUnit}$`,
          distractors: [
            `$${formatFractionLatex(cm, dm)}$`,
            `$${formatFractionLatex(dm * 10, cm)}$`,
            `$${formatFractionLatex(cm, dm * 100)}$`,
          ],
          explanation: `Đổi cùng đơn vị: $CD = ${dm}\\text{ dm} = ${dm * 10}\\text{ cm}$. Khi đó $\\frac{AB}{CD} = \\frac{${cm}}{${dm * 10}} = ${rUnit}$.`,
          seed: v + 1,
        });
      }
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-15',
        level: 'nhan_biet',
        content: `Cho $AB = ${a}\\text{ cm}$ và $CD = ${bFixed}\\text{ cm}$. Tỉ số của hai đoạn thẳng $AB$ và $CD$ là:`,
        correctOption: `$${ratio}$`,
        distractors: [`$${inv}$`, `$${wrong1}$`, `$${wrong2}$`],
        explanation: `Tỉ số của hai đoạn thẳng cùng đơn vị đo là tỉ số độ dài của chúng: $\\frac{AB}{CD} = \\frac{${a}}{${bFixed}} = ${ratio}$.`,
        seed: v + 1,
      });
    },
    // 2. Đường trung bình của tam giác: tính MN biết BC hoặc tính BC biết MN
    (v) => {
      const mn = (v % 22) + 3; // 3..24 cm
      const bc = 2 * mn;
      const askBC = Math.floor(v / 22) % 2 === 1;
      if (askBC) {
        return buildQuestion({
          id: nextId('nb'),
          chapterId: CHAPTER_ID,
          lessonId: 'bai-16',
          level: 'nhan_biet',
          content: `Cho tam giác $ABC$, gọi $M$ và $N$ lần lượt là trung điểm của $AB$ và $AC$. Biết đường trung bình $MN = ${mn}\\text{ cm}$, độ dài cạnh $BC$ là:`,
          correctOption: `$${bc}\\text{ cm}$`,
          distractors: [
            `$${mn}\\text{ cm}$`,
            `$${formatVnNumber(mn / 2)}\\text{ cm}$`,
            `$${bc + 4}\\text{ cm}$`,
          ],
          explanation: `Vì $MN$ là đường trung bình của $\\Delta ABC$ nên $MN = \\frac{1}{2}BC \\Rightarrow BC = 2 \\cdot MN = 2 \\cdot ${mn} = ${bc}\\text{ cm}$.`,
          seed: v + 3,
        });
      }
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-16',
        level: 'nhan_biet',
        content: `Cho tam giác $ABC$ có cạnh $BC = ${bc}\\text{ cm}$. Gọi $D, E$ lần lượt là trung điểm của $AB$ và $AC$. Độ dài đoạn thẳng $DE$ bằng:`,
        correctOption: `$${mn}\\text{ cm}$`,
        distractors: [`$${bc}\\text{ cm}$`, `$${mn + 2}\\text{ cm}$`, `$${Math.max(1, mn - 2)}\\text{ cm}$`],
        explanation: `$DE$ là đường trung bình của $\\Delta ABC$ nên $DE = \\frac{1}{2}BC = \\frac{${bc}}{2} = ${mn}\\text{ cm}$.`,
        seed: v + 3,
      });
    },
    // 3. Tỉ số DB/DC theo tính chất đường phân giác
    (v) => {
      const ab = (v % 11) + 3; // 3..13
      const ac = ((Math.floor(v / 11) % 10) + 4);
      const acFixed = ac === ab ? ac + 2 : ac;
      const ratio = formatFractionLatex(ab, acFixed);
      const inv = formatFractionLatex(acFixed, ab);
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-17',
        level: 'nhan_biet',
        content: `Cho tam giác $ABC$ có $AB = ${ab}\\text{ cm}$, $AC = ${acFixed}\\text{ cm}$ và $AD$ là đường phân giác của góc $A$ ($D \\in BC$). Tỉ số $\\frac{DB}{DC}$ bằng:`,
        correctOption: `$${ratio}$`,
        distractors: [
          `$${inv}$`,
          `$${formatFractionLatex(ab, ab + acFixed)}$`,
          `$${formatFractionLatex(acFixed, ab + acFixed)}$`,
        ],
        explanation: `Theo tính chất đường phân giác trong tam giác $ABC$: $\\frac{DB}{DC} = \\frac{AB}{AC} = \\frac{${ab}}{${acFixed}} = ${ratio}$.`,
        seed: v + 5,
      });
    },
    // 4. Đoạn thẳng tỉ lệ: AB/CD = EF/GH -> tìm độ dài 1 đoạn
    (v) => {
      const k = (v % 4) + 2; // 2..5
      const a = ((Math.floor(v / 4) % 6) + 2); // 2..7
      const b = ((Math.floor(v / 24) % 5) + 3); // 3..7
      const c = a * k;
      const d = b * k;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-15',
        level: 'nhan_biet',
        content: `Biết hai đoạn thẳng $AB, CD$ tỉ lệ với hai đoạn thẳng $EF, GH$, tức là $\\frac{AB}{CD} = \\frac{EF}{GH}$. Nếu $AB = ${a}\\text{ cm}$, $CD = ${b}\\text{ cm}$, $EF = ${c}\\text{ cm}$ thì $GH$ bằng:`,
        correctOption: `$${d}\\text{ cm}$`,
        distractors: [`$${d + 2}\\text{ cm}$`, `$${Math.max(1, d - 2)}\\text{ cm}$`, `$${b + k}\\text{ cm}$`],
        explanation: `Từ $\\frac{${a}}{${b}} = \\frac{${c}}{GH} \\Rightarrow GH = \\frac{${b} \\cdot ${c}}{${a}} = ${d}\\text{ cm}$.`,
        seed: v + 7,
      });
    },
    // 5. Nhận biết hệ thức đúng của định lí Thalès khi MN // BC
    (v) => {
      const am = (v % 7) + 2;
      const mbRaw = ((Math.floor(v / 7) % 6) + 2);
      const mb = mbRaw === am ? mbRaw + 1 : mbRaw;
      const r1 = formatFractionLatex(am, mb);
      const r2 = formatFractionLatex(am, am + mb);
      const askPart = Math.floor(v / 42) % 2 === 0;
      if (askPart) {
        return buildQuestion({
          id: nextId('nb'),
          chapterId: CHAPTER_ID,
          lessonId: 'bai-15',
          level: 'nhan_biet',
          content: `Cho $\\Delta ABC$ có $MN // BC$ ($M \\in AB, N \\in AC$). Biết $AM = ${am}\\text{ cm}$ và $MB = ${mb}\\text{ cm}$. Tỉ số $\\frac{AN}{NC}$ bằng:`,
          correctOption: `$${r1}$`,
          distractors: [
            `$${r2}$`,
            `$${formatFractionLatex(mb, am)}$`,
            `$${formatFractionLatex(mb, am + mb)}$`,
          ],
          explanation: `Theo định lí Thalès vì $MN // BC$ nên $\\frac{AN}{NC} = \\frac{AM}{MB} = \\frac{${am}}{${mb}} = ${r1}$.`,
          seed: v + 9,
        });
      }
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-15',
        level: 'nhan_biet',
        content: `Cho $\\Delta ABC$ có $MN // BC$ ($M \\in AB, N \\in AC$). Biết $AM = ${am}\\text{ cm}$ và $MB = ${mb}\\text{ cm}$. Tỉ số $\\frac{AN}{AC}$ bằng:`,
        correctOption: `$${r2}$`,
        distractors: [
          `$${r1}$`,
          `$${formatFractionLatex(mb, am + mb)}$`,
          `$${formatFractionLatex(am + mb, am)}$`,
        ],
        explanation: `Ta có $AB = AM + MB = ${am + mb}\\text{ cm}$. Theo định lí Thalès vì $MN // BC$ nên $\\frac{AN}{AC} = \\frac{AM}{AB} = \\frac{${am}}{${am + mb}} = ${r2}$.`,
        seed: v + 11,
      });
    },
    // 6. Nhận biết chu vi tam giác tạo bởi 3 đường trung bình
    (v) => {
      const p = ((v % 18) + 6) * 2; // 12..46 cm
      const halfP = p / 2;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-16',
        level: 'nhan_biet',
        content: `Cho tam giác $ABC$ có chu vi bằng $${p}\\text{ cm}$. Gọi $M, N, P$ lần lượt là trung điểm của các cạnh $AB, BC, CA$. Chu vi tam giác $MNP$ bằng:`,
        correctOption: `$${halfP}\\text{ cm}$`,
        distractors: [`$${p}\\text{ cm}$`, `$${formatVnNumber(p / 4)}\\text{ cm}$`, `$${halfP + 3}\\text{ cm}$`],
        explanation: `Các cạnh $MN, NP, PM$ là ba đường trung bình của $\\Delta ABC$ nên $MN + NP + PM = \\frac{1}{2}(AC + AB + BC) = \\frac{${p}}{2} = ${halfP}\\text{ cm}$.`,
        seed: v + 13,
      });
    },
  ];

  // =========================================================
  // THÔNG HIỂU (Tính độ dài theo Thalès, Hệ quả Thalès, Đường phân giác, Định lí đảo)
  // =========================================================
  const thTemplates: Array<(v: number) => Question> = [
    // 1. Định lí Thalès: MN // BC, biết AM, MB, AN -> tính NC hoặc AC
    (v) => {
      const k = (v % 4) + 2; // scale factor 2..5
      const a = (Math.floor(v / 4) % 5) + 2; // 2..6
      const b = (Math.floor(v / 20) % 5) + 3; // 3..7
      const am = a * 2;
      const mb = b * 2;
      const an = a * k;
      const nc = b * k;
      const askAC = v % 2 === 1;
      const ans = askAC ? an + nc : nc;
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-15',
        level: 'thong_hieu',
        content: `Cho $\\Delta ABC$ có $MN // BC$ ($M \\in AB, N \\in AC$). Biết $AM = ${am}\\text{ cm}$, $MB = ${mb}\\text{ cm}$, $AN = ${an}\\text{ cm}$. Độ dài đoạn thẳng $${askAC ? 'AC' : 'NC'}$ bằng:`,
        correctOption: `$${ans}\\text{ cm}$`,
        distractors: [
          `$${askAC ? nc : an + nc}\\text{ cm}$`,
          `$${ans + 2}\\text{ cm}$`,
          `$${Math.max(1, ans - 2)}\\text{ cm}$`,
        ],
        explanation: `Theo định lí Thalès: $\\frac{AM}{MB} = \\frac{AN}{NC} \\Rightarrow \\frac{${am}}{${mb}} = \\frac{${an}}{NC} \\Rightarrow NC = \\frac{${mb} \\cdot ${an}}{${am}} = ${nc}\\text{ cm}$${askAC ? `. Suy ra $AC = AN + NC = ${an} + ${nc} = ${an + nc}\\text{ cm}$` : ''}.`,
        seed: v + 2,
      });
    },
    // 2. Hệ quả định lí Thalès: MN // BC, biết AM, AB, BC -> tính MN
    (v) => {
      const a = (v % 5) + 2; // 2..6
      const b = (Math.floor(v / 5) % 4) + 2; // 2..5
      const scale = (Math.floor(v / 20) % 4) + 2; // 2..5
      const am = a * 2;
      const mb = b * 2;
      const ab = am + mb;
      const mn = a * scale;
      const bc = (a + b) * scale;
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-15',
        level: 'thong_hieu',
        content: `Cho $\\Delta ABC$ có đường thẳng song song với $BC$ cắt $AB$ tại $M$ và $AC$ tại $N$. Biết $AM = ${am}\\text{ cm}$, $MB = ${mb}\\text{ cm}$ và $BC = ${bc}\\text{ cm}$. Độ dài đoạn thẳng $MN$ là:`,
        correctOption: `$${mn}\\text{ cm}$`,
        distractors: [
          `$${b * scale}\\text{ cm}$`,
          `$${mn + 2}\\text{ cm}$`,
          `$${Math.max(1, mn - 1)}\\text{ cm}$`,
        ],
        explanation: `Ta có $AB = AM + MB = ${ab}\\text{ cm}$. Theo hệ quả định lí Thalès: $\\frac{MN}{BC} = \\frac{AM}{AB} \\Rightarrow MN = ${bc} \\cdot \\frac{${am}}{${ab}} = ${mn}\\text{ cm}$.`,
        seed: v + 4,
      });
    },
    // 3. Tính chất đường phân giác: biết AB, AC, BC -> tính DB hoặc DC
    (v) => {
      const a = (v % 5) + 3; // 3..7
      const b = (Math.floor(v / 5) % 5) + 4; // 4..8
      const bFixed = b === a ? b + 1 : b;
      const k = (Math.floor(v / 25) % 4) + 2; // 2..5
      const ab = a * 2;
      const ac = bFixed * 2;
      const bc = (a + bFixed) * k;
      const db = a * k;
      const dc = bFixed * k;
      const askDC = v % 2 === 1;
      const ans = askDC ? dc : db;
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-17',
        level: 'thong_hieu',
        content: `Cho $\\Delta ABC$ có $AB = ${ab}\\text{ cm}$, $AC = ${ac}\\text{ cm}$, $BC = ${bc}\\text{ cm}$. Đường phân giác $AD$ của góc $A$ cắt $BC$ tại $D$. Độ dài đoạn thẳng $${askDC ? 'DC' : 'DB'}$ bằng:`,
        correctOption: `$${ans}\\text{ cm}$`,
        distractors: [
          `$${askDC ? db : dc}\\text{ cm}$`,
          `$${ans + 2}\\text{ cm}$`,
          `$${Math.max(1, ans - 2)}\\text{ cm}$`,
        ],
        explanation: `Theo tính chất đường phân giác: $\\frac{DB}{DC} = \\frac{AB}{AC} = \\frac{${ab}}{${ac}} = \\frac{${a}}{${bFixed}}$. Vì $DB + DC = BC = ${bc}\\text{ cm}$ nên $DB = \\frac{${a}}{${a + bFixed}} \\cdot ${bc} = ${db}\\text{ cm}$ và $DC = ${dc}\\text{ cm}$.`,
        seed: v + 6,
      });
    },
    // 4. Đường trung bình hình thang: tính đường trung bình hoặc đáy còn lại
    (v) => {
      const ab = (v % 10) + 4; // 4..13
      const cd = ab + ((Math.floor(v / 10) % 9) + 2) * 2;
      const ef = (ab + cd) / 2;
      const askCD = v % 2 === 1;
      if (askCD) {
        return buildQuestion({
          id: nextId('th'),
          chapterId: CHAPTER_ID,
          lessonId: 'bai-16',
          level: 'thong_hieu',
          content: `Cho hình thang $ABCD$ ($AB // CD$) có $M, N$ lần lượt là trung điểm của hai cạnh bên $AD$ và $BC$. Biết $AB = ${ab}\\text{ cm}$ và $MN = ${ef}\\text{ cm}$. Độ dài đáy $CD$ là:`,
          correctOption: `$${cd}\\text{ cm}$`,
          distractors: [`$${cd - 2}\\text{ cm}$`, `$${cd + 2}\\text{ cm}$`, `$${ef + ab}\\text{ cm}$`],
          explanation: `Nối đường chéo $AC$ cắt $MN$ tại $I$. Theo tính chất đường trung bình của $\\Delta ADC$ và $\\Delta ABC$, ta có $MN = \\frac{AB + CD}{2} \\Rightarrow CD = 2 \\cdot MN - AB = 2 \\cdot ${ef} - ${ab} = ${cd}\\text{ cm}$.`,
          seed: v + 8,
        });
      }
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-16',
        level: 'thong_hieu',
        content: `Cho hình thang $ABCD$ ($AB // CD$) có $AB = ${ab}\\text{ cm}$, $CD = ${cd}\\text{ cm}$. Gọi $M, N$ lần lượt là trung điểm của $AD$ và $BC$. Độ dài đoạn thẳng $MN$ bằng:`,
        correctOption: `$${ef}\\text{ cm}$`,
        distractors: [`$${ab + cd}\\text{ cm}$`, `$${(cd - ab) / 2}\\text{ cm}$`, `$${ef + 2}\\text{ cm}$`],
        explanation: `Đoạn thẳng nối trung điểm hai cạnh bên của hình thang có độ dài bằng nửa tổng hai đáy: $MN = \\frac{AB + CD}{2} = \\frac{${ab} + ${cd}}{2} = ${ef}\\text{ cm}$.`,
        seed: v + 8,
      });
    },
    // 5. Đường phân giác: biết AB, DB, DC -> tính AC
    (v) => {
      const a = (v % 5) + 2;
      const b = (Math.floor(v / 5) % 5) + 3;
      const bFixed = b === a ? b + 1 : b;
      const k = (Math.floor(v / 25) % 4) + 2;
      const db = a * 2;
      const dc = bFixed * 2;
      const ab = a * k;
      const ac = bFixed * k;
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-17',
        level: 'thong_hieu',
        content: `Cho tam giác $ABC$ có đường phân giác $AD$ ($D \\in BC$). Biết $AB = ${ab}\\text{ cm}$, $DB = ${db}\\text{ cm}$, $DC = ${dc}\\text{ cm}$. Độ dài cạnh $AC$ bằng:`,
        correctOption: `$${ac}\\text{ cm}$`,
        distractors: [`$${ac + 2}\\text{ cm}$`, `$${Math.max(1, ac - 2)}\\text{ cm}$`, `$${ab + dc - db}\\text{ cm}$`],
        explanation: `Theo tính chất đường phân giác: $\\frac{AB}{AC} = \\frac{DB}{DC} \\Rightarrow AC = \\frac{AB \\cdot DC}{DB} = \\frac{${ab} \\cdot ${dc}}{${db}} = ${ac}\\text{ cm}$.`,
        seed: v + 10,
      });
    },
    // 6. Định lí Thalès đảo: kiểm tra tỉ lệ để xác định song song
    (v) => {
      const m = (v % 5) + 2;
      const n = (Math.floor(v / 5) % 5) + 3;
      const k = (Math.floor(v / 25) % 4) + 2;
      const am = m * 2;
      const mb = n * 2;
      const an = m * k;
      const nc = n * k;
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'luyen-tap-c4',
        level: 'thong_hieu',
        content: `Cho tam giác $ABC$. Lấy điểm $M \\in AB$ sao cho $AM = ${am}\\text{ cm}$, $MB = ${mb}\\text{ cm}$ và điểm $N \\in AC$ sao cho $AN = ${an}\\text{ cm}$. Để $MN // BC$ thì độ dài $NC$ phải bằng:`,
        correctOption: `$${nc}\\text{ cm}$`,
        distractors: [`$${nc + 2}\\text{ cm}$`, `$${Math.max(1, nc - 2)}\\text{ cm}$`, `$${an + mb}\\text{ cm}$`],
        explanation: `Theo định lí Thalès đảo, để $MN // BC$ ta cần $\\frac{AM}{MB} = \\frac{AN}{NC} \\Rightarrow NC = \\frac{MB \\cdot AN}{AM} = \\frac{${mb} \\cdot ${an}}{${am}} = ${nc}\\text{ cm}$.`,
        seed: v + 12,
      });
    },
  ];

  // =========================================================
  // VẬN DỤNG (Đo chiều cao cây/cột qua bóng nắng, đo khoảng cách 2 bờ sông, hình thang có giao điểm đường chéo, đường phân giác + chu vi)
  // =========================================================
  const vdTemplates: Array<(v: number) => Question> = [
    // 1. Đo chiều cao cây/cột cờ bằng bóng nắng (ứng dụng thực tế định lí Thalès)
    (v) => {
      const poleH = ((v % 4) + 2); // 2..5 m (or 1.5..3m)
      const poleShadow = ((Math.floor(v / 4) % 4) + 1) * 0.5 + 0.5; // 1, 1.5, 2, 2.5 m
      const mult = (Math.floor(v / 16) % 6) + 3; // 3..8
      const treeShadow = poleShadow * mult;
      const treeH = poleH * mult;
      const objects = ['một cái cây', 'một cột cờ', 'một tòa nhà', 'một tháp nước'];
      const obj = objects[v % objects.length];
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-15',
        level: 'van_dung',
        content: `Vào cùng một thời điểm có ánh nắng mặt trời, một chiếc cọc thẳng đứng cao $${poleH}\\text{ m}$ có bóng trên mặt đất dài $${formatVnNumber(poleShadow)}\\text{ m}$, còn bóng của ${obj} dài $${formatVnNumber(treeShadow)}\\text{ m}$. Chiều cao của ${obj} đó là:`,
        correctOption: `$${treeH}\\text{ m}$`,
        distractors: [
          `$${treeH + poleH}\\text{ m}$`,
          `$${Math.max(1, treeH - poleH)}\\text{ m}$`,
          `$${formatVnNumber(treeShadow * 1.5)}\\text{ m}$`,
        ],
        explanation: `Vì các tia nắng mặt trời song song nhau nên theo hệ quả định lí Thalès: $\\frac{h}{${poleH}} = \\frac{${formatVnNumber(treeShadow)}}{${formatVnNumber(poleShadow)}} = ${mult} \\Rightarrow h = ${poleH} \\cdot ${mult} = ${treeH}\\text{ m}$.`,
        seed: v + 1,
      });
    },
    // 2. Đo khoảng cách hai bờ sông / hai điểm bị ngăn cách bằng tam giác & đường song song
    (v) => {
      const a = (v % 5) + 4; // 4..8 m
      const mult = (Math.floor(v / 5) % 5) + 2; // 2..6
      const d1 = ((Math.floor(v / 25) % 4) + 2) * 2; // 4..10 m
      const d2 = d1 * mult;
      const width = a * mult;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-15',
        level: 'van_dung',
        content: `Để đo khoảng cách $AB$ giữa hai điểm bị ngăn cách bởi một hồ nước, người ta chọn điểm $O$ ở ngoài hồ và lấy $C \\in OA, D \\in OB$ sao cho $CD // AB$. Đo được $OC = ${d1}\\text{ m}$, $OA = ${d2}\\text{ m}$ và $CD = ${a}\\text{ m}$. Khoảng cách $AB$ bằng:`,
        correctOption: `$${width}\\text{ m}$`,
        distractors: [`$${width + a}\\text{ m}$`, `$${Math.max(1, width - a)}\\text{ m}$`, `$${d2 + a}\\text{ m}$`],
        explanation: `Vì $CD // AB$, theo hệ quả định lí Thalès ta có $\\frac{AB}{CD} = \\frac{OA}{OC} \\Rightarrow AB = ${a} \\cdot \\frac{${d2}}{${d1}} = ${width}\\text{ m}$.`,
        seed: v + 3,
      });
    },
    // 3. Giao điểm O của hai đường chéo hình thang ABCD (AB // CD)
    (v) => {
      const r1 = (v % 4) + 2; // 2..5
      const r2 = r1 + (Math.floor(v / 4) % 4) + 1; // r1+1 .. r1+4
      const scale = (Math.floor(v / 16) % 4) + 2; // 2..5
      const ab = r1 * 2;
      const cd = r2 * 2;
      const oa = r1 * scale;
      const oc = r2 * scale;
      const ac = oa + oc;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'luyen-tap-c4',
        level: 'van_dung',
        content: `Cho hình thang $ABCD$ ($AB // CD$) có $AB = ${ab}\\text{ cm}$, $CD = ${cd}\\text{ cm}$. Hai đường chéo $AC$ và $BD$ cắt nhau tại $O$. Biết $AC = ${ac}\\text{ cm}$, độ dài đoạn thẳng $OC$ bằng:`,
        correctOption: `$${oc}\\text{ cm}$`,
        distractors: [`$${oa}\\text{ cm}$`, `$${oc + 2}\\text{ cm}$`, `$${Math.max(1, oc - 2)}\\text{ cm}$`],
        explanation: `Vì $AB // CD$, theo hệ quả định lí Thalès ta có $\\frac{OA}{OC} = \\frac{AB}{CD} = \\frac{${ab}}{${cd}} = \\frac{${r1}}{${r2}}$. Lại có $OA + OC = AC = ${ac}\\text{ cm}$ nên $OC = \\frac{${r2}}{${r1 + r2}} \\cdot ${ac} = ${oc}\\text{ cm}$.`,
        seed: v + 5,
      });
    },
    // 4. Đoạn nối trung điểm 2 đường chéo của hình thang
    (v) => {
      const ab = (v % 9) + 4; // 4..12
      const diff = ((Math.floor(v / 9) % 10) + 2) * 2; // 4..22
      const cd = ab + diff;
      const pq = diff / 2;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-16',
        level: 'van_dung',
        content: `Cho hình thang $ABCD$ ($AB // CD$) có $AB = ${ab}\\text{ cm}$ và $CD = ${cd}\\text{ cm}$. Gọi $E, F$ lần lượt là trung điểm của hai đường chéo $BD$ và $AC$. Độ dài đoạn thẳng $EF$ bằng:`,
        correctOption: `$${pq}\\text{ cm}$`,
        distractors: [`$${(ab + cd) / 2}\\text{ cm}$`, `$${diff}\\text{ cm}$`, `$${pq + 2}\\text{ cm}$`],
        explanation: `Gọi $M$ là trung điểm $AD$. Khi đó $ME$ là đường trung bình của $\\Delta DAB$ ($ME = \\frac{AB}{2}$) và $MF$ là đường trung bình của $\\Delta DAC$ ($MF = \\frac{CD}{2}$), với $M, E, F$ thẳng hàng. Vậy $EF = MF - ME = \\frac{CD - AB}{2} = \\frac{${cd} - ${ab}}{2} = ${pq}\\text{ cm}$.`,
        seed: v + 7,
      });
    },
    // 5. Đường phân giác tam giác kết hợp tỉ số diện tích S_ABD / S_ACD
    (v) => {
      const a = (v % 5) + 2; // 2..6
      const b = a + (Math.floor(v / 5) % 4) + 1; // a+1..a+4
      const scale = (Math.floor(v / 20) % 5) + 2; // 2..6
      const ab = a * 2;
      const ac = b * 2;
      const sTotal = (a + b) * scale;
      const sAbd = a * scale;
      const sAcd = b * scale;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-17',
        level: 'van_dung',
        content: `Cho $\\Delta ABC$ có $AB = ${ab}\\text{ cm}$, $AC = ${ac}\\text{ cm}$ và diện tích bằng $${sTotal}\\text{ cm}^2$. Đường phân giác $AD$ của góc $A$ chia $\\Delta ABC$ thành hai tam giác $ABD$ và $ACD$. Diện tích tam giác $ABD$ là:`,
        correctOption: `$${sAbd}\\text{ cm}^2$`,
        distractors: [`$${sAcd}\\text{ cm}^2$`, `$${formatVnNumber(sTotal / 2)}\\text{ cm}^2$`, `$${sAbd + scale}\\text{ cm}^2$`],
        explanation: `Hai tam giác $ABD$ và $ACD$ có chung đường cao hạ từ $A$ nên $\\frac{S_{ABD}}{S_{ACD}} = \\frac{DB}{DC} = \\frac{AB}{AC} = \\frac{${a}}{${b}}$. Do $S_{ABD} + S_{ACD} = ${sTotal}\\text{ cm}^2$ nên $S_{ABD} = \\frac{${a}}{${a + b}} \\cdot ${sTotal} = ${sAbd}\\text{ cm}^2$.`,
        seed: v + 9,
      });
    },
    // 6. Qua giao điểm O hai đường chéo hình thang kẻ đường song song 2 đáy -> tính MN = 2ab/(a+b)
    (v) => {
      const pairs: Array<[number, number]> = [
        [3, 6], [4, 12], [6, 12], [5, 20], [6, 18], [8, 24],
        [9, 18], [10, 15], [12, 24], [12, 36], [14, 42], [15, 30],
        [10, 40], [12, 20], [15, 60], [18, 36], [20, 30], [21, 42],
        [16, 48], [24, 48], [20, 60], [25, 100], [30, 60], [18, 54],
      ];
      const [ab, cd] = pairs[v % pairs.length];
      // MN = 2*ab*cd / (ab+cd)
      const mn = (2 * ab * cd) / (ab + cd);
      const scale = Math.floor(v / pairs.length) + 1;
      const abS = ab * scale;
      const cdS = cd * scale;
      const mnS = mn * scale;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'luyen-tap-c4',
        level: 'van_dung',
        content: `Cho hình thang $ABCD$ ($AB // CD$) có $AB = ${abS}\\text{ cm}$ và $CD = ${cdS}\\text{ cm}$. Qua giao điểm $O$ của hai đường chéo, kẻ đường thẳng song song với $AB$ cắt $AD$ tại $M$ và $BC$ tại $N$. Độ dài đoạn thẳng $MN$ là:`,
        correctOption: `$${formatVnNumber(mnS)}\\text{ cm}$`,
        distractors: [
          `$${formatVnNumber((abS + cdS) / 2)}\\text{ cm}$`,
          `$${formatVnNumber(mnS / 2)}\\text{ cm}$`,
          `$${formatVnNumber(mnS + 2)}\\text{ cm}$`,
        ],
        explanation: `Theo hệ quả định lí Thalès, ta chứng minh được $OM = ON = \\frac{AB \\cdot CD}{AB + CD}$. Do đó $MN = 2 \\cdot OM = \\frac{2 \\cdot ${abS} \\cdot ${cdS}}{${abS} + ${cdS}} = ${formatVnNumber(mnS)}\\text{ cm}$.`,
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
