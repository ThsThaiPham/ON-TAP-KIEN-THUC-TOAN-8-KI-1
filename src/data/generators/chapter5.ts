import { Question } from '../../types';
import {
  buildQuestion,
  collectFromTemplates,
  formatVnNumber,
} from './helpers';

const CHAPTER_ID = 'chuong-5';

export function generateChapter5Questions(
  needed: {
    nhan_biet: number;
    thong_hieu: number;
    van_dung: number;
  },
  existingContents?: Set<string>
): Question[] {
  let idCounter = 100;
  const nextId = (prefix: string) => `q5-${prefix}-${idCounter++}`;

  // =========================================================
  // NHẬN BIẾT (Phân loại dữ liệu: số liệu rời rạc/liên tục, dữ liệu định tính, chọn loại biểu đồ)
  // =========================================================
  const nbTemplates: Array<(v: number) => Question> = [
    // 1. Phân loại dữ liệu số rời rạc vs liên tục
    (v) => {
      const discreteItems = [
        'Số học sinh đạt điểm giỏi môn Toán của các lớp khối 8',
        'Số quyển sách giáo khoa mỗi bạn mang đến lớp',
        'Số bàn học trong mỗi phòng học của trường THCS',
        'Số anh chị em ruột trong gia đình các bạn lớp 8A',
        'Số cây xanh được trồng trong từng khu vực của sân trường',
        'Số bàn thắng ghi được trong mỗi trận đấu bóng đá học sinh',
        'Số tin nhắn nhận được trong một ngày của một học sinh',
        'Số lượng máy tính trong mỗi phòng tin học',
        'Số câu trả lời đúng trong bài kiểm tra trắc nghiệm 20 câu',
        'Số xe đạp gửi trong nhà xe của trường mỗi buổi sáng',
        'Số thành viên tham gia câu lạc bộ Toán học qua các năm',
        'Số ngày nghỉ phép trong học kì I của học sinh khối 8',
        'Số huy chương đạt được của các đoàn thể thao học sinh',
        'Số tiết học trực tuyến trong mỗi tuần của lớp 8B',
        'Số bài tập về nhà hoàn thành trong một tuần',
        'Số thí sinh tham dự kì thi học sinh giỏi cấp quận',
        'Số phòng học thông minh của các trường trong thành phố',
        'Số lần mượn sách tại thư viện trong một tháng',
      ];
      const continuousItems = [
        'Chiều cao (tính bằng cm) của các bạn học sinh lớp 8A',
        'Cân nặng (tính bằng kg) của học sinh khi khám sức khỏe đầu năm',
        'Thời gian chạy cự li $100\\text{ m}$ (tính bằng giây) của các vận động viên',
        'Nhiệt độ trung bình các ngày trong tháng 12 tại Đà Nẵng',
        'Lượng mưa trung bình hằng tháng (tính bằng mm) tại một địa phương',
        'Thời gian tự học ở nhà mỗi ngày (tính bằng giờ) của học sinh',
        'Quãng đường từ nhà đến trường (tính bằng km) của các bạn trong lớp',
        'Dung tích nước tiêu thụ mỗi tháng (tính bằng $\\text{m}^3$) của hộ gia đình',
        'Tốc độ gió đo được (tính bằng km/h) trong các khung giờ',
        'Độ dài sải tay (tính bằng cm) của các học sinh lớp 8C',
        'Chỉ số độ ẩm không khí (%) đo vào lúc 7 giờ sáng mỗi ngày',
        'Thời lượng pin sử dụng liên tục (tính bằng giờ) của máy tính bảng',
        'Diện tích phòng học (tính bằng $\\text{m}^2$) của các trường trong huyện',
        'Chiều dài bàn học (tính bằng cm) đo bằng thước cuộn',
        'Vận tốc trung bình khi đạp xe đến trường (tính bằng km/h)',
        'Khối lượng cặp sách (tính bằng kg) của học sinh lớp 8',
        'Thời gian hoàn thành một bài kiểm tra (tính bằng phút) đo chính xác đến giây',
        'Độ sâu mực nước sông Hàn (tính bằng mét) đo tại các thời điểm',
      ];
      const askContinuous = v % 2 === 1;
      const idx = Math.floor(v / 2);
      const item = askContinuous
        ? continuousItems[idx % continuousItems.length]
        : discreteItems[idx % discreteItems.length];
      const suffix = idx >= discreteItems.length ? ` (Khảo sát đợt ${Math.floor(idx / discreteItems.length) + 1})` : '';
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-18',
        level: 'nhan_biet',
        content: `Dữ liệu thu thập được về "${item}"${suffix} thuộc loại dữ liệu nào sau đây?`,
        correctOption: askContinuous ? 'Số liệu liên tục' : 'Số liệu rời rạc',
        distractors: [
          askContinuous ? 'Số liệu rời rạc' : 'Số liệu liên tục',
          'Dữ liệu không là số, có thể sắp thứ tự',
          'Dữ liệu không là số, không thể sắp thứ tự',
        ],
        explanation: askContinuous
          ? `Dữ liệu "${item}" thu được qua phép đo đạc, có thể nhận mọi giá trị trong một khoảng nên là số liệu liên tục.`
          : `Dữ liệu "${item}" thu được qua phép đếm (chỉ nhận các giá trị số nguyên rời nhau) nên là số liệu rời rạc.`,
        seed: v + 1,
      });
    },
    // 2. Phân loại dữ liệu không là số (có thể sắp thứ tự vs không thể sắp thứ tự)
    (v) => {
      const ordinalItems = [
        'Xếp loại học lực của học sinh: Tốt, Khá, Đạt, Chưa đạt',
        'Mức độ hài lòng với tiết học: Rất hài lòng, Hài lòng, Bình thường, Chưa hài lòng',
        'Huy chương thể thao đạt được: Vàng, Bạc, Đồng',
        'Cỡ áo đồng phục của học sinh khối 8: S, M, L, XL',
        'Đánh giá mức độ khó của đề thi: Dễ, Trung bình, Khó, Rất khó',
        'Xếp loại hạnh kiểm cuối học kì: Tốt, Khá, Đạt, Chưa đạt',
        'Thứ hạng thi đua của các chi đội: Nhất, Nhì, Ba, Khuyến khích',
        'Cấp độ thành thạo tiếng Anh: Sơ cấp, Trung cấp, Cao cấp',
        'Mức độ thường xuyên đọc sách: Rất thường xuyên, Thường xuyên, Thỉnh thoảng, Hiếm khi',
        'Cảnh báo thời tiết theo cấp độ: Cấp 1, Cấp 2, Cấp 3, Cấp 4',
        'Đánh giá chất lượng bài thuyết trình: Xuất sắc, Giỏi, Khá, Trung bình',
        'Thang đánh giá sao cho ứng dụng học tập: 1 sao đến 5 sao',
      ];
      const nominalItems = [
        'Tên các môn thể thao yêu thích của học sinh lớp 8A (Bóng đá, Bơi lội, Cầu lông, Bóng rổ)',
        'Tên các tỉnh, thành phố nơi học sinh sinh ra',
        'Tên các món ăn sáng phổ biến ở căn tin trường',
        'Màu sắc yêu thích của các bạn trong tổ 1 (Xanh, Đỏ, Vàng, Tím)',
        'Phương tiện đi học hằng ngày (Đi bộ, Xe đạp, Xe buýt, Phụ huynh đưa đón)',
        'Tên các câu lạc bộ ngoại khóa tại trường (Âm nhạc, Mỹ thuật, Robotics, Bóng bàn)',
        'Tên các loài hoa được trồng trong vườn trường',
        'Nhóm máu của các thành viên trong câu lạc bộ (A, B, AB, O)',
        'Tên các thể loại sách yêu thích (Khoa học, Truyện tranh, Lịch sử, Văn học)',
        'Tên các nhạc cụ mà học sinh đang theo học (Piano, Guitar, Sáo, Trống)',
        'Tên các môn học yêu thích nhất của học sinh khối 8',
        'Quê quán của các thầy cô giáo trong tổ Toán - Tin',
      ];
      const isOrdinal = v % 2 === 0;
      const idx = Math.floor(v / 2);
      const item = isOrdinal
        ? ordinalItems[idx % ordinalItems.length]
        : nominalItems[idx % nominalItems.length];
      const suffix = idx >= ordinalItems.length ? ` (Mẫu số ${Math.floor(idx / ordinalItems.length) + 1})` : '';
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-18',
        level: 'nhan_biet',
        content: `Dữ liệu về "${item}"${suffix} thuộc loại nào?`,
        correctOption: isOrdinal
          ? 'Dữ liệu không là số, có thể sắp thứ tự'
          : 'Dữ liệu không là số, không thể sắp thứ tự',
        distractors: [
          isOrdinal
            ? 'Dữ liệu không là số, không thể sắp thứ tự'
            : 'Dữ liệu không là số, có thể sắp thứ tự',
          'Số liệu rời rạc',
          'Số liệu liên tục',
        ],
        explanation: isOrdinal
          ? `Dữ liệu này là các nhãn định tính nhưng có thứ bậc từ thấp đến cao nên là dữ liệu không là số, có thể sắp thứ tự.`
          : `Dữ liệu này là các tên gọi/danh mục định tính và không có thứ bậc hơn kém nên là dữ liệu không là số, không thể sắp thứ tự.`,
        seed: v + 3,
      });
    },
    // 3. Lựa chọn biểu đồ phù hợp (quạt tròn, đoạn thẳng, cột đơn, cột kép)
    (v) => {
      const cases: Array<{ desc: string; ok: string; bad: string[]; exp: string }> = [
        {
          desc: 'biểu diễn tỉ lệ phần trăm các loại học lực (Tốt, Khá, Đạt, Chưa đạt) so với tổng số học sinh của lớp 8A',
          ok: 'Biểu đồ hình quạt tròn',
          bad: ['Biểu đồ đoạn thẳng', 'Biểu đồ cột kép', 'Bảng tần số rời rạc'],
          exp: 'Biểu đồ hình quạt tròn phù hợp nhất để biểu diễn tỉ lệ phần trăm của từng thành phần trong một tổng thể ($100\\%$).',
        },
        {
          desc: 'biểu diễn sự thay đổi nhiệt độ trung bình hằng tháng trong năm tại Đà Nẵng',
          ok: 'Biểu đồ đoạn thẳng',
          bad: ['Biểu đồ hình quạt tròn', 'Biểu đồ tranh', 'Biểu đồ cột kép'],
          exp: 'Biểu đồ đoạn thẳng thể hiện rõ nhất xu thế tăng, giảm của một đại lượng thay đổi theo thời gian.',
        },
        {
          desc: 'so sánh số học sinh nam và số học sinh nữ của 4 lớp 8A, 8B, 8C, 8D',
          ok: 'Biểu đồ cột kép',
          bad: ['Biểu đồ hình quạt tròn', 'Biểu đồ đoạn thẳng đơn', 'Biểu đồ tranh'],
          exp: 'Biểu đồ cột kép dùng để so sánh trực tiếp hai bộ dữ liệu cùng loại (nam và nữ) trên cùng các đối tượng (các lớp).',
        },
        {
          desc: 'so sánh trực quan số quyển sách quyên góp được của 5 tổ trong lớp 8A',
          ok: 'Biểu đồ cột',
          bad: ['Biểu đồ hình quạt tròn', 'Biểu đồ đoạn thẳng', 'Biểu đồ phân tán'],
          exp: 'Biểu đồ cột giúp dễ dàng so sánh độ lớn số lượng giữa các nhóm/đối tượng độc lập.',
        },
        {
          desc: 'theo dõi xu hướng tăng trưởng doanh thu bán hàng theo từng quý từ năm 2021 đến 2025',
          ok: 'Biểu đồ đoạn thẳng',
          bad: ['Biểu đồ hình quạt tròn', 'Biểu đồ tranh', 'Biểu đồ cột chồng'],
          exp: 'Khi theo dõi biến động và xu thế của dữ liệu qua các mốc thời gian liên tiếp, biểu đồ đoạn thẳng là lựa chọn tối ưu.',
        },
        {
          desc: 'thể hiện cơ cấu tỉ lệ phần trăm các nguồn năng lượng tái tạo trên tổng sản lượng điện',
          ok: 'Biểu đồ hình quạt tròn',
          bad: ['Biểu đồ đoạn thẳng', 'Biểu đồ cột kép', 'Biểu đồ đường gấp khúc'],
          exp: 'Để thể hiện cơ cấu tỉ trọng phần trăm của các bộ phận trong tổng thể, ta sử dụng biểu đồ hình quạt tròn.',
        },
        {
          desc: 'so sánh điểm trung bình học kì I và học kì II của 5 môn học chính lớp 8',
          ok: 'Biểu đồ cột kép',
          bad: ['Biểu đồ hình quạt tròn', 'Biểu đồ tranh', 'Biểu đồ cột đơn'],
          exp: 'Biểu đồ cột kép cho phép đặt hai cột (Học kì I và Học kì II) cạnh nhau ở mỗi môn để đối chiếu trực tiếp.',
        },
        {
          desc: 'biểu diễn số lượng huy chương vàng của 6 đoàn học sinh tham gia Hội khỏe Phù Đổng bằng hình ảnh trực quan sinh động',
          ok: 'Biểu đồ tranh hoặc biểu đồ cột',
          bad: ['Biểu đồ hình quạt tròn', 'Biểu đồ đoạn thẳng', 'Biểu đồ đường kép'],
          exp: 'Biểu đồ tranh hoặc biểu đồ cột đều giúp thể hiện và so sánh trực quan số lượng rời rạc giữa các đoàn.',
        },
      ];
      const item = cases[v % cases.length];
      const round = Math.floor(v / cases.length);
      const lead = round === 0
        ? `Để ${item.desc}, loại biểu đồ thích hợp nhất là:`
        : `Trong thực tế thống kê (tình huống ${round + 1}), muốn ${item.desc} thì ta nên chọn loại biểu đồ nào?`;
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-19',
        level: 'nhan_biet',
        content: lead,
        correctOption: item.ok,
        distractors: item.bad,
        explanation: item.exp,
        seed: v + 5,
      });
    },
    // 4. Tính góc ở tâm hình quạt tròn khi biết phần trăm đơn giản
    (v) => {
      const pcts = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 12.5, 37.5, 62.5, 87.5];
      const pct = pcts[v % pcts.length];
      const angle = (360 * pct) / 100;
      const themes = [
        'học sinh xếp loại Tốt',
        'học sinh thích môn Toán',
        'học sinh đi học bằng xe đạp',
        'học sinh tham gia CLB Thể thao',
      ];
      const theme = themes[Math.floor(v / pcts.length) % themes.length];
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-19',
        level: 'nhan_biet',
        content: `Trên biểu đồ hình quạt tròn, phần biểu diễn ${theme} chiếm $${formatVnNumber(pct)}\\%$. Góc ở tâm của hình quạt tròn đó có số đo là:`,
        correctOption: `$${formatVnNumber(angle)}^\\circ$`,
        distractors: [
          `$${formatVnNumber(pct)}^\\circ$`,
          `$${formatVnNumber(180 * pct / 100)}^\\circ$`,
          `$${formatVnNumber(angle + 18)}^\\circ$`,
        ],
        explanation: `Cả hình tròn ứng với $360^\\circ$ ($100\\%$). Do đó góc ở tâm ứng với $${formatVnNumber(pct)}\\%$ là $360^\\circ \\cdot \\frac{${formatVnNumber(pct)}}{100} = ${formatVnNumber(angle)}^\\circ$.`,
        seed: v + 7,
      });
    },
    // 5. Phương pháp thu thập dữ liệu (trực tiếp vs gián tiếp)
    (v) => {
      const direct = [
        'Cân và đo chiều cao từng bạn học sinh lớp 8A tại phòng y tế trường',
        'Phát phiếu hỏi trực tiếp cho 40 bạn trong lớp về môn thể thao yêu thích',
        'Đếm số lượng xe đạp trong nhà xe trường lúc 7 giờ sáng',
        'Ghi chép thời gian chạy $100\\text{ m}$ của các bạn bằng đồng hồ bấm giây',
        'Phỏng vấn trực tiếp học sinh khối 8 về thời gian tự học mỗi tối',
        'Quan sát và ghi lại số lượng học sinh đi học đúng giờ trong một tuần',
        'Làm thí nghiệm gieo đồng xu 50 lần và ghi lại số lần xuất hiện mặt ngửa',
        'Đo nhiệt độ phòng học vào 8 giờ sáng mỗi ngày bằng nhiệt kế',
      ];
      const indirect = [
        'Tra cứu dân số các tỉnh thành Việt Nam trên trang web Tổng cục Thống kê',
        'Tìm số liệu lượng mưa trung bình năm của Đà Nẵng từ niên giám khí tượng',
        'Lấy bảng điểm tổng kết học kì I của khối 8 từ sổ điểm điện tử nhà trường',
        'Thu thập thông tin diện tích các châu lục từ sách giáo khoa Địa lí',
        'Tra cứu số huy chương của đoàn thể thao Việt Nam tại SEA Games trên báo chính thống',
        'Lấy số liệu sản lượng lúa các năm từ báo cáo của Bộ Nông nghiệp',
        'Tìm nhiệt độ trung bình các tháng của Hà Nội từ bản tin lưu trữ khí tượng thủy văn',
        'Tổng hợp số lượt mượn sách trong năm từ phần mềm quản lí thư viện',
      ];
      const isDirect = v % 2 === 0;
      const idx = Math.floor(v / 2);
      const text = isDirect ? direct[idx % direct.length] : indirect[idx % indirect.length];
      const tag = idx >= direct.length ? ` (Ví dụ ${Math.floor(idx / direct.length) + 1})` : '';
      return buildQuestion({
        id: nextId('nb'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-18',
        level: 'nhan_biet',
        content: `Hoạt động "${text}"${tag} thuộc phương pháp thu thập dữ liệu nào?`,
        correctOption: isDirect ? 'Thu thập dữ liệu trực tiếp' : 'Thu thập dữ liệu gián tiếp',
        distractors: [
          isDirect ? 'Thu thập dữ liệu gián tiếp' : 'Thu thập dữ liệu trực tiếp',
          'Dự đoán chủ quan không có căn cứ',
          'Phân tích sai số ngẫu nhiên',
        ],
        explanation: isDirect
          ? `Người nghiên cứu trực tiếp đo đạc, quan sát, làm thí nghiệm hoặc phỏng vấn để lấy số liệu nên đây là phương pháp thu thập dữ liệu trực tiếp.`
          : `Số liệu được lấy lại từ nguồn có sẵn (sách báo, trang web chính thống, báo cáo, sổ lưu trữ) nên đây là phương pháp thu thập dữ liệu gián tiếp.`,
        seed: v + 9,
      });
    },
  ];

  // =========================================================
  // THÔNG HIỂU (Tính số lượng từ biểu đồ quạt tròn, tính tỉ lệ %, tính trung bình cộng, chênh lệch cột kép)
  // =========================================================
  const thTemplates: Array<(v: number) => Question> = [
    // 1. Từ biểu đồ quạt tròn biết tổng N và % -> tính số lượng đối tượng
    (v) => {
      const totals = [40, 50, 80, 100, 120, 160, 200, 240, 300, 400, 500];
      const pcts = [15, 20, 25, 30, 35, 40, 45, 55, 60];
      const total = totals[v % totals.length];
      const pct = pcts[Math.floor(v / totals.length) % pcts.length];
      const ans = (total * pct) / 100;
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-20',
        level: 'thong_hieu',
        content: `Khảo sát $${total}$ học sinh khối 8 về môn thể thao yêu thích nhất, biểu đồ hình quạt tròn cho thấy môn Bóng đá chiếm $${pct}\\%$. Số học sinh yêu thích môn Bóng đá là:`,
        correctOption: `$${formatVnNumber(ans)}$ học sinh`,
        distractors: [
          `$${formatVnNumber(total - ans)}$ học sinh`,
          `$${formatVnNumber(ans + 10)}$ học sinh`,
          `$${formatVnNumber(Math.max(1, ans - 5))}$ học sinh`,
        ],
        explanation: `Số học sinh yêu thích môn Bóng đá là: $${total} \\cdot ${pct}\\% = ${total} \\cdot \\frac{${pct}}{100} = ${formatVnNumber(ans)}$ (học sinh).`,
        seed: v + 2,
      });
    },
    // 2. Tính phần trăm còn lại trên biểu đồ quạt tròn
    (v) => {
      const p1 = 15 + (v % 6) * 5; // 15..40
      const p2 = 20 + (Math.floor(v / 6) % 5) * 5; // 20..40
      const p3 = 10 + (Math.floor(v / 30) % 4) * 5; // 10..25
      const p4 = 100 - p1 - p2 - p3;
      const safeP4 = p4 > 0 ? p4 : 5;
      const safeP1 = p4 > 0 ? p1 : p1 - (5 - p4);
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-19',
        level: 'thong_hieu',
        content: `Biểu đồ hình quạt tròn biểu diễn tỉ lệ xếp loại kết quả học tập của lớp 8A gồm 4 mức: Tốt ($${safeP1}\\%$), Khá ($${p2}\\%$), Đạt ($${p3}\\%$) và Chưa đạt. Tỉ lệ phần trăm học sinh xếp loại Chưa đạt là:`,
        correctOption: `$${safeP4}\\%$`,
        distractors: [
          `$${safeP4 + 5}\\%$`,
          `$${Math.max(1, safeP4 - 3)}\\%$`,
          `$${100 - safeP4}\\%$`,
        ],
        explanation: `Tổng tỉ lệ phần trăm trên biểu đồ hình quạt tròn luôn bằng $100\\%$. Vậy tỉ lệ loại Chưa đạt là $100\\% - (${safeP1}\\% + ${p2}\\% + ${p3}\\%) = ${safeP4}\\%$.`,
        seed: v + 4,
      });
    },
    // 3. Tính số phần trăm tương ứng với góc ở tâm trên biểu đồ quạt tròn
    (v) => {
      const angles = [18, 27, 36, 45, 54, 63, 72, 90, 108, 126, 144, 162, 180, 198, 216, 234, 252, 270];
      const angle = angles[v % angles.length];
      const pct = (angle / 360) * 100;
      const total = ((Math.floor(v / angles.length) % 4) + 1) * 40;
      const count = (total * pct) / 100;
      const askCount = Math.floor(v / angles.length) % 2 === 1;
      if (askCount) {
        return buildQuestion({
          id: nextId('th'),
          chapterId: CHAPTER_ID,
          lessonId: 'bai-20',
          level: 'thong_hieu',
          content: `Biểu đồ hình quạt tròn biểu diễn kết quả khảo sát $${total}$ học sinh. Hình quạt biểu diễn nhóm học sinh chọn môn Tin học có góc ở tâm bằng $${angle}^\\circ$. Số học sinh chọn môn Tin học là:`,
          correctOption: `$${formatVnNumber(count)}$ học sinh`,
          distractors: [
            `$${formatVnNumber(pct)}$ học sinh`,
            `$${formatVnNumber(count + 4)}$ học sinh`,
            `$${formatVnNumber(Math.max(1, count - 4))}$ học sinh`,
          ],
          explanation: `Tỉ lệ phần trăm là $\\frac{${angle}^\\circ}{360^\\circ} \\cdot 100\\% = ${formatVnNumber(pct)}\\%$. Số học sinh chọn Tin học là $${total} \\cdot ${formatVnNumber(pct)}\\% = ${formatVnNumber(count)}$ học sinh.`,
          seed: v + 6,
        });
      }
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-19',
        level: 'thong_hieu',
        content: `Trong một biểu đồ hình quạt tròn, hình quạt biểu diễn tỉ lệ học sinh đi xe buýt có góc ở tâm bằng $${angle}^\\circ$. Hình quạt đó ứng với bao nhiêu phần trăm?`,
        correctOption: `$${formatVnNumber(pct)}\\%$`,
        distractors: [
          `$${formatVnNumber(pct + 5)}\\%$`,
          `$${formatVnNumber(Math.max(1, pct - 5))}\\%$`,
          `$${formatVnNumber(angle / 2)}\\%$`,
        ],
        explanation: `Tỉ lệ phần trăm tương ứng với góc ở tâm $${angle}^\\circ$ là $\\frac{${angle}^\\circ}{360^\\circ} \\cdot 100\\% = ${formatVnNumber(pct)}\\%$.`,
        seed: v + 6,
      });
    },
    // 4. Tính tổng / trung bình cộng từ biểu đồ đoạn thẳng 4 quý
    (v) => {
      const q1 = 20 + (v % 8) * 5;
      const q2 = q1 + 10 + (Math.floor(v / 8) % 4) * 4;
      const q3 = q2 - 4 + (Math.floor(v / 32) % 3) * 4;
      // Ensure total of all 4 quarters is strictly divisible by 4
      const baseQ4 = q1 + 12;
      const sum4 = q1 + q2 + q3 + baseQ4;
      const q4 = baseQ4 + ((4 - (sum4 % 4)) % 4);
      const avg = (q1 + q2 + q3 + q4) / 4;
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-20',
        level: 'thong_hieu',
        content: `Biểu đồ đoạn thẳng ghi nhận số lượng máy tính bán được của một cửa hàng trong 4 quý lần lượt là: Quý I: $${q1}$ chiếc, Quý II: $${q2}$ chiếc, Quý III: $${q3}$ chiếc, Quý IV: $${q4}$ chiếc. Trung bình mỗi quý cửa hàng bán được:`,
        correctOption: `$${avg}$ chiếc`,
        distractors: [
          `$${avg + 4}$ chiếc`,
          `$${avg - 4}$ chiếc`,
          `$${q1 + q2 + q3 + q4}$ chiếc`,
        ],
        explanation: `Trung bình mỗi quý cửa hàng bán được: $\\frac{${q1} + ${q2} + ${q3} + ${q4}}{4} = \\frac{${q1 + q2 + q3 + q4}}{4} = ${avg}$ (chiếc).`,
        seed: v + 8,
      });
    },
    // 5. Phân tích biểu đồ cột kép (so sánh chênh lệch tổng hai nhóm)
    (v) => {
      const m1 = 16 + (v % 6);
      const m2 = 18 + (Math.floor(v / 6) % 5);
      const m3 = 17 + (Math.floor(v / 30) % 4);
      const f1 = 15 + ((v + 1) % 5);
      const f2 = 16 + ((v + 2) % 5);
      const f3 = 19 + ((v + 3) % 4);
      const totalM = m1 + m2 + m3;
      const totalF = f1 + f2 + f3;
      const totalAll = totalM + totalF;
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-20',
        level: 'thong_hieu',
        content: `Biểu đồ cột kép thống kê sĩ số 3 lớp 8A, 8B, 8C như sau: lớp 8A ($${m1}$ nam, $${f1}$ nữ), lớp 8B ($${m2}$ nam, $${f2}$ nữ), lớp 8C ($${m3}$ nam, $${f3}$ nữ). Tổng số học sinh của cả ba lớp là:`,
        correctOption: `$${totalAll}$ học sinh`,
        distractors: [
          `$${totalM}$ học sinh`,
          `$${totalF}$ học sinh`,
          `$${totalAll + 4}$ học sinh`,
        ],
        explanation: `Tổng số học sinh nam là $${m1} + ${m2} + ${m3} = ${totalM}$, tổng số học sinh nữ là $${f1} + ${f2} + ${f3} = ${totalF}$. Tổng số học sinh cả 3 lớp là $${totalM} + ${totalF} = ${totalAll}$ học sinh.`,
        seed: v + 10,
      });
    },
    // 6. Tính tỉ lệ phần trăm từ bảng số liệu tần số
    (v) => {
      const totals = [25, 40, 50, 80, 100, 200];
      const total = totals[v % totals.length];
      const k = (Math.floor(v / totals.length) % 7) + 2;
      const part = Math.min(total - 5, Math.round((total * k * 5) / 100));
      const pct = (part / total) * 100;
      return buildQuestion({
        id: nextId('th'),
        chapterId: CHAPTER_ID,
        lessonId: 'luyen-tap-c5',
        level: 'thong_hieu',
        content: `Trong một cuộc khảo sát $${total}$ học sinh khối 8, có $${part}$ bạn đạt danh hiệu Học sinh Giỏi. Tỉ lệ phần trăm học sinh đạt danh hiệu Học sinh Giỏi là:`,
        correctOption: `$${formatVnNumber(pct)}\\%$`,
        distractors: [
          `$${formatVnNumber(100 - pct)}\\%$`,
          `$${formatVnNumber(pct + 5)}\\%$`,
          `$${formatVnNumber(Math.max(1, pct - 5))}\\%$`,
        ],
        explanation: `Tỉ lệ phần trăm là $\\frac{${part}}{${total}} \\cdot 100\\% = ${formatVnNumber(pct)}\\%$.`,
        seed: v + 12,
      });
    },
  ];

  // =========================================================
  // VẬN DỤNG (Tỉ lệ tăng trưởng %, Tìm tổng N khi biết hiệu số lượng giữa 2 phần trăm, Phân tích sai lệch biểu đồ, Chuyển đổi dữ liệu)
  // =========================================================
  const vdTemplates: Array<(v: number) => Question> = [
    // 1. Tính phần trăm tăng/giảm qua 2 năm từ biểu đồ đoạn thẳng
    (v) => {
      const base = ((v % 8) + 2) * 20; // 40..180
      const pct = ((Math.floor(v / 8) % 7) + 1) * 5; // 5..35%
      const isIncrease = Math.floor(v / 56) % 2 === 0;
      const after = isIncrease ? base + (base * pct) / 100 : base - (base * pct) / 100;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-20',
        level: 'van_dung',
        content: `Theo biểu đồ đoạn thẳng về sản lượng thu hoạch cà phê của một trang trại, năm 2024 đạt $${base}$ tấn và năm 2025 đạt $${formatVnNumber(after)}$ tấn. So với năm 2024, sản lượng năm 2025 đã ${isIncrease ? 'tăng' : 'giảm'} bao nhiêu phần trăm?`,
        correctOption: `${isIncrease ? 'Tăng' : 'Giảm'} $${pct}\\%$`,
        distractors: [
          `${isIncrease ? 'Tăng' : 'Giảm'} $${pct + 5}\\%$`,
          `${isIncrease ? 'Tăng' : 'Giảm'} $${Math.max(1, pct - 5)}\\%$`,
          `${isIncrease ? 'Tăng' : 'Giảm'} $${formatVnNumber(Math.abs(after - base))}\\%$`,
        ],
        explanation: `Mức ${isIncrease ? 'tăng' : 'giảm'} là $|${formatVnNumber(after)} - ${base}| = ${formatVnNumber(Math.abs(after - base))}$ tấn. Tỉ lệ phần trăm ${isIncrease ? 'tăng' : 'giảm'} so với năm 2024 là $\\frac{${formatVnNumber(Math.abs(after - base))}}{${base}} \\cdot 100\\% = ${pct}\\%$.`,
        seed: v + 1,
      });
    },
    // 2. Biết hiệu số lượng giữa hai hình quạt trên biểu đồ quạt tròn -> tìm tổng số đối tượng khảo sát
    (v) => {
      const p1 = 35 + (v % 4) * 5; // 35..50
      const p2 = 15 + (Math.floor(v / 4) % 3) * 5; // 15..25
      const diffPct = p1 - p2; // 10..35
      const total = ((Math.floor(v / 12) % 6) + 2) * 40; // 80..280
      const diffCount = (total * diffPct) / 100;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-20',
        level: 'van_dung',
        content: `Trên biểu đồ hình quạt tròn khảo sát sở thích đọc sách của học sinh khối 8, nhóm thích sách Khoa học chiếm $${p1}\\%$ và nhóm thích Truyện tranh chiếm $${p2}\\%$. Biết số học sinh thích sách Khoa học nhiều hơn nhóm thích Truyện tranh là $${formatVnNumber(diffCount)}$ bạn. Tổng số học sinh tham gia khảo sát là:`,
        correctOption: `$${total}$ học sinh`,
        distractors: [
          `$${total + 40}$ học sinh`,
          `$${Math.max(20, total - 40)}$ học sinh`,
          `$${formatVnNumber((diffCount * 100) / p1)}$ học sinh`,
        ],
        explanation: `Hiệu tỉ lệ phần trăm giữa hai nhóm là $${p1}\\% - ${p2}\\% = ${diffPct}\\%$, ứng với $${formatVnNumber(diffCount)}$ học sinh. Vậy tổng số học sinh là $${formatVnNumber(diffCount)} : ${diffPct}\\% = ${total}$ (học sinh).`,
        seed: v + 3,
      });
    },
    // 3. Biết tổng N và số lượng một nhóm, tìm góc ở tâm của nhóm còn lại
    (v) => {
      const total = ((v % 5) + 2) * 36; // 72, 108, 144, 180, 216
      const factor = total / 36; // 2..6
      const g1 = ((Math.floor(v / 5) % 5) + 5) * factor; // 5..9 * factor -> 50..90 deg
      const g2 = ((Math.floor(v / 25) % 5) + 8) * factor; // 8..12 * factor -> 80..120 deg
      const g3 = total - g1 - g2;
      const angle1 = Math.round((g1 * 360) / total);
      const angle2 = Math.round((g2 * 360) / total);
      const angle3 = Math.round((g3 * 360) / total);
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-19',
        level: 'van_dung',
        content: `Một câu lạc bộ có $${total}$ học sinh tham gia 3 bộ môn: Cờ vua ($${g1}$ bạn), Cầu lông ($${g2}$ bạn) và Bóng bàn (số bạn còn lại). Khi biểu diễn bằng biểu đồ hình quạt tròn, góc ở tâm biểu diễn nhóm Bóng bàn bằng:`,
        correctOption: `$${angle3}^\\circ$`,
        distractors: [
          `$${angle1}^\\circ$`,
          `$${angle2}^\\circ$`,
          `$${angle3 + 15}^\\circ$`,
        ],
        explanation: `Số học sinh chơi Bóng bàn là $${total} - ${g1} - ${g2} = ${g3}$ bạn. Góc ở tâm tương ứng là $\\frac{${g3}}{${total}} \\cdot 360^\\circ = ${angle3}^\\circ$.`,
        seed: v + 5,
      });
    },
    // 4. Tính giá trị còn thiếu để đạt trung bình cộng mục tiêu
    (v) => {
      const targetAvg = 40 + (v % 8) * 5; // 40..75
      const a = targetAvg - 6 - (Math.floor(v / 8) % 4) * 2;
      const b = targetAvg + 4 + (Math.floor(v / 32) % 3) * 2;
      const c = targetAvg - 2;
      const d = 4 * targetAvg - (a + b + c);
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'luyen-tap-c5',
        level: 'van_dung',
        content: `Số sản phẩm thủ công một tổ làm được trong 3 tuần đầu lần lượt là $${a}, ${b}, ${c}$ sản phẩm. Để trung bình cộng cả 4 tuần đạt đúng $${targetAvg}$ sản phẩm/tuần thì tuần thứ 4 tổ cần làm bao nhiêu sản phẩm?`,
        correctOption: `$${d}$ sản phẩm`,
        distractors: [
          `$${d + 4}$ sản phẩm`,
          `$${Math.max(1, d - 4)}$ sản phẩm`,
          `$${targetAvg}$ sản phẩm`,
        ],
        explanation: `Tổng số sản phẩm cần đạt trong 4 tuần là $4 \\cdot ${targetAvg} = ${4 * targetAvg}$. Tuần thứ 4 cần làm: $${4 * targetAvg} - (${a} + ${b} + ${c}) = ${d}$ (sản phẩm).`,
        seed: v + 7,
      });
    },
    // 5. Nhận diện biểu đồ gây hiểu lầm (trục tung không bắt đầu từ 0, tỉ lệ sai)
    (v) => {
      const a = 90 + (v % 6) * 2; // 90..100
      const b = a + 4; // 94..104
      const startY = a - 2; // 88..98
      const ratioApparent = (b - startY) / (a - startY); // (6)/(2) = 3 lần
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-20',
        level: 'van_dung',
        content: `Một biểu đồ cột so sánh điểm thi đua của lớp 8A ($${a}$ điểm) và lớp 8B ($${b}$ điểm), nhưng trục đứng không bắt đầu từ $0$ mà bắt đầu từ $${startY}$. Trên biểu đồ, chiều cao cột của lớp 8B cao gấp $${ratioApparent}$ lần cột của lớp 8A. Nhận xét nào sau đây là đúng?`,
        correctOption: `Biểu đồ gây hiểu nhầm phóng đại sự chênh lệch vì trục đứng không bắt đầu từ $0$`,
        distractors: [
          `Điểm thi đua của lớp 8B thực sự cao gấp $${ratioApparent}$ lần lớp 8A`,
          `Biểu đồ đã biểu diễn hoàn toàn chính xác tỉ lệ giữa hai lớp`,
          `Cần chuyển sang biểu đồ hình quạt tròn để điểm lớp 8B gấp $${ratioApparent}$ lần`,
        ],
        explanation: `Thực tế lớp 8B chỉ hơn lớp 8A là $${b} - ${a} = 4$ điểm (chỉ hơn khoảng $${formatVnNumber((4 / a) * 100)}\\%$). Việc cắt gốc trục đứng bắt đầu từ $${startY}$ làm hình ảnh cột cao gấp $${ratioApparent}$ lần, gây hiểu nhầm trực quan.`,
        seed: v + 9,
      });
    },
    // 6. Kiểm tra tính hợp lí và đại diện của dữ liệu thu thập
    (v) => {
      const sampleScenarios: Array<{ q: string; ok: string; bad: string[]; exp: string }> = [
        {
          q: 'Để khảo sát môn thể thao yêu thích nhất của toàn trường THCS (gồm cả nam và nữ), bạn Nam chỉ hỏi các bạn trong câu lạc bộ Bóng đá. Mẫu dữ liệu thu được có đảm bảo tính đại diện không?',
          ok: 'Không đảm bảo tính đại diện vì chỉ khảo sát một nhóm có sẵn sở thích bóng đá',
          bad: [
            'Có đảm bảo tính đại diện vì các bạn đều là học sinh của trường',
            'Có đảm bảo nếu số thành viên câu lạc bộ lớn hơn 20 bạn',
            'Không thể đánh giá vì bóng đá là số liệu liên tục',
          ],
          exp: 'Mẫu khảo sát bị thiên lệch nghiêm trọng vì thành viên CLB Bóng đá chắc chắn có xu hướng chọn bóng đá, không đại diện cho toàn trường.',
        },
        {
          q: 'Khi thống kê tỉ lệ phần trăm phương tiện đi học của lớp 8A (mỗi bạn chỉ chọn đúng 1 phương tiện), tổng các tỉ lệ trên biểu đồ hình quạt tròn bằng $108\\%$. Kết luận nào đúng?',
          ok: 'Số liệu bị sai sót vì tổng tỉ lệ các hình quạt của một tổng thể bắt buộc bằng $100\\%$',
          bad: [
            'Số liệu hợp lí vì lớp 8A có sĩ số lớn hơn 40 bạn',
            'Số liệu hợp lí nếu làm tròn đến hàng phần mười',
            'Chỉ sai khi biểu diễn bằng biểu đồ cột',
          ],
          exp: 'Khi mỗi đối tượng chỉ thuộc đúng một nhóm, tổng tỉ lệ phần trăm của tất cả các nhóm luôn phải bằng $100\\%$. Giá trị $108\\%$ chứng tỏ dữ liệu chưa hợp lí.',
        },
        {
          q: 'Một bảng thống kê sĩ số 4 lớp khối 8 ghi: 8A có $42$ học sinh, 8B có $40$ học sinh, 8C có $-38$ học sinh, 8D có $41$ học sinh. Dữ liệu không hợp lí là:',
          ok: 'Sĩ số lớp 8C là $-38$ học sinh (số học sinh không thể là số âm)',
          bad: [
            'Sĩ số lớp 8A là $42$ học sinh',
            'Sĩ số lớp 8D là $41$ học sinh',
            'Cả 4 lớp đều có số liệu hợp lí',
          ],
          exp: 'Sĩ số học sinh là số tự nhiên (không âm), do đó giá trị $-38$ ở lớp 8C không hợp lí.',
        },
        {
          q: 'Để tìm hiểu thời gian tự học trung bình mỗi tối của học sinh khối 8, cách chọn mẫu nào sau đây đảm bảo tính đại diện tốt nhất?',
          ok: 'Chọn ngẫu nhiên 10 học sinh ở mỗi lớp trong tất cả các lớp thuộc khối 8',
          bad: [
            'Chỉ hỏi các bạn trong đội tuyển học sinh giỏi Toán của trường',
            'Chỉ hỏi 5 bạn ngồi ở bàn đầu lớp 8A',
            'Chỉ hỏi những bạn không tham gia câu lạc bộ ngoại khóa',
          ],
          exp: 'Chọn ngẫu nhiên đều trên tất cả các lớp trong khối 8 giúp mẫu khách quan và phản ánh đúng đặc điểm chung của toàn khối.',
        },
      ];
      const item = sampleScenarios[v % sampleScenarios.length];
      const round = Math.floor(v / sampleScenarios.length);
      const prefix = round === 0 ? '' : `(Tình huống kiểm tra dữ liệu ${round + 1}) `;
      return buildQuestion({
        id: nextId('vd'),
        chapterId: CHAPTER_ID,
        lessonId: 'bai-18',
        level: 'van_dung',
        content: `${prefix}${item.q}`,
        correctOption: item.ok,
        distractors: item.bad,
        explanation: item.exp,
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
