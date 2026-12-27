import { Question } from '../types';
import { buildFullQuestionBank } from './generators';

const BASE_QUESTION_BANK: Question[] = [
  // ==========================================
  // CHƯƠNG I: ĐA THỨC
  // ==========================================
  {
    id: 'q1-1',
    chapterId: 'chuong-1',
    lessonId: 'bai-1',
    level: 'nhan_biet',
    content: 'Trong các biểu thức đại số sau, biểu thức nào là một **đơn thức**?',
    options: [
      '$x^2 - 2x$',
      '$-5x^2y$',
      '$-2x + 7y$',
      '$x + 2y - z$'
    ],
    correctAnswer: 1,
    explanation: 'Đơn thức là biểu thức đại số chỉ gồm một số, hoặc một biến, hoặc có dạng tích của những số và biến. Biểu thức $-5x^2y$ là tích giữa số $-5$ và các biến $x, y$. Các biểu thức còn lại có chứa phép cộng hoặc phép trừ nên không phải đơn thức.'
  },
  {
    id: 'q1-2',
    chapterId: 'chuong-1',
    lessonId: 'bai-1',
    level: 'nhan_biet',
    content: 'Bậc của đơn thức $A = -6x^3y$ là bao nhiêu?',
    options: [
      '3',
      '4',
      '5',
      '6'
    ],
    correctAnswer: 1,
    explanation: 'Bậc của đơn thức thu gọn có hệ số khác 0 là tổng số mũ của tất cả các biến. Trong đơn thức $-6x^3y$, biến $x$ có số mũ là 3, biến $y$ có số mũ là 1. Tổng số mũ là $3 + 1 = 4$.'
  },
  {
    id: 'q1-3',
    chapterId: 'chuong-1',
    lessonId: 'bai-1',
    level: 'thong_hieu',
    content: 'Thu gọn đơn thức $M = 4,5x^2y(-2)xyz$ ta được kết quả là:',
    options: [
      '$-9x^3y^2z$',
      '$-9x^2y^2z$',
      '$9x^3y^2z$',
      '$-7x^3y^2z$'
    ],
    correctAnswer: 0,
    explanation: 'Thu gọn đơn thức bằng cách nhân hệ số với hệ số và nhân các lũy thừa cùng cơ số:\n$M = [4,5 \\cdot (-2)] \\cdot (x^2 \\cdot x) \\cdot (y \\cdot y) \\cdot z = -9x^3y^2z$.'
  },
  {
    id: 'q1-4',
    chapterId: 'chuong-1',
    lessonId: 'bai-1',
    level: 'nhan_biet',
    content: 'Cặp đơn thức nào sau đây là **hai đơn thức đồng dạng**?',
    options: [
      '$2x^2y^3$ và $3x^3y^2$',
      '$-x^2y$ và $5x^2y$',
      '$2xy$ và $2x^2y$',
      '$5x$ và $5y$'
    ],
    correctAnswer: 1,
    explanation: 'Hai đơn thức đồng dạng là hai đơn thức có hệ số khác 0 và có cùng phần biến. Cặp $-x^2y$ và $5x^2y$ có cùng phần biến là $x^2y$.'
  },
  {
    id: 'q1-5',
    chapterId: 'chuong-1',
    lessonId: 'bai-1',
    level: 'thong_hieu',
    content: 'Tính tổng của ba đơn thức đồng dạng: $S = -x^3y + 4x^3y + (-2x^3y)$:',
    options: [
      '$x^3y$',
      '$3x^3y$',
      '$-x^3y$',
      '$5x^3y$'
    ],
    correctAnswer: 0,
    explanation: 'Cộng hệ số và giữ nguyên phần biến:\n$S = [-1 + 4 + (-2)]x^3y = 1x^3y = x^3y$.'
  },
  {
    id: 'q1-6',
    chapterId: 'chuong-1',
    lessonId: 'bai-1',
    level: 'van_dung',
    content: 'Cho đơn thức $B = xyz(-0,5)y^2z$. Giá trị của $B$ tại $x = 4; y = 0,5; z = 2$ bằng:',
    options: [
      '$-1$',
      '$1$',
      '$-2$',
      '$2$'
    ],
    correctAnswer: 0,
    explanation: 'Thu gọn $B = -0,5xy^3z^2$.\nThay $x = 4, y = 0,5 = \\frac{1}{2}, z = 2$ vào:\n$B = -0,5 \\cdot 4 \\cdot (0,5)^3 \\cdot 2^2 = -2 \\cdot \\frac{1}{8} \\cdot 4 = -1$.'
  },
  {
    id: 'q1-7',
    chapterId: 'chuong-1',
    lessonId: 'bai-2',
    level: 'nhan_biet',
    content: 'Bậc của đa thức $P = x^3 - 3x^2y + 3xy^2 - y^3 + xy - 1$ là:',
    options: [
      '2',
      '3',
      '4',
      '6'
    ],
    correctAnswer: 1,
    explanation: 'Bậc của đa thức là bậc của hạng tử có bậc cao nhất trong dạng thu gọn của đa thức. Các hạng tử $x^3, -3x^2y, 3xy^2, -y^3$ đều có bậc là 3, hạng tử $xy$ có bậc 2. Do đó bậc của đa thức là 3.'
  },
  {
    id: 'q1-8',
    chapterId: 'chuong-1',
    lessonId: 'bai-2',
    level: 'thong_hieu',
    content: 'Thu gọn đa thức $M = x^2y - 5xy + 7xy^2 + 3x^2y + xy^2 - 4xy^2 + 2$ ta được:',
    options: [
      '$4x^2y + 4xy^2 - 5xy + 2$',
      '$3x^2y + 8xy^2 - 5xy + 2$',
      '$4x^2y + 8xy^2 - 5xy + 2$',
      '$4x^2y - 4xy^2 + 5xy + 2$'
    ],
    correctAnswer: 0,
    explanation: 'Nhóm các đơn thức đồng dạng:\n$M = (x^2y + 3x^2y) + (7xy^2 + xy^2 - 4xy^2) - 5xy + 2 = 4x^2y + 4xy^2 - 5xy + 2$.'
  },
  {
    id: 'q1-9',
    chapterId: 'chuong-1',
    lessonId: 'bai-2',
    level: 'van_dung',
    content: 'Một đa thức bậc hai thu gọn với hai biến $x$ và $y$ mà mỗi hạng tử của nó đều có hệ số bằng $1$ thì có nhiều nhất bao nhiêu hạng tử?',
    options: [
      '3 hạng tử',
      '5 hạng tử',
      '6 hạng tử',
      '4 hạng tử'
    ],
    correctAnswer: 2,
    explanation: 'Các hạng tử bậc hai đối với hai biến $x, y$ là: $x^2, xy, y^2$ (3 hạng tử).\nCác hạng tử bậc nhất là: $x, y$ (2 hạng tử).\nHạng tử tự do (bậc 0) là hằng số: 1 (1 hạng tử).\nĐa thức đầy đủ nhiều hạng tử nhất là: $x^2 + xy + y^2 + x + y + 1$ gồm đúng 6 hạng tử.'
  },
  {
    id: 'q1-10',
    chapterId: 'chuong-1',
    lessonId: 'bai-3',
    level: 'thong_hieu',
    content: 'Cho hai đa thức $A = 5x^2y + 5x - 3$ và $B = xy - 4x^2y + 5x - 1$. Hiệu $A - B$ bằng:',
    options: [
      '$9x^2y - xy - 2$',
      '$x^2y + 10x - xy - 4$',
      '$9x^2y + xy + 2$',
      '$9x^2y - xy + 4$'
    ],
    correctAnswer: 0,
    explanation: '$A - B = (5x^2y + 5x - 3) - (xy - 4x^2y + 5x - 1)$\n$= 5x^2y + 5x - 3 - xy + 4x^2y - 5x + 1$\n$= (5x^2y + 4x^2y) + (5x - 5x) - xy + (-3 + 1) = 9x^2y - xy - 2$.'
  },
  {
    id: 'q1-11',
    chapterId: 'chuong-1',
    lessonId: 'bai-4',
    level: 'thong_hieu',
    content: 'Thực hiện phép nhân đơn thức với đa thức: $(-4xy)(2x^2 + xy - y^2)$ ta được:',
    options: [
      '$-8x^3y - 4x^2y^2 + 4xy^3$',
      '$-8x^3y + 4x^2y^2 - 4xy^3$',
      '$-8x^2y - 4x^2y^2 + 4xy^3$',
      '$-8x^3y - 4x^2y^2 - 4xy^3$'
    ],
    correctAnswer: 0,
    explanation: '$(-4xy)(2x^2 + xy - y^2) = (-4xy)(2x^2) + (-4xy)(xy) + (-4xy)(-y^2)$\n$= -8x^3y - 4x^2y^2 + 4xy^3$.'
  },
  {
    id: 'q1-12',
    chapterId: 'chuong-1',
    lessonId: 'bai-4',
    level: 'van_dung',
    content: 'Rút gọn biểu thức $P = (x - 5)(2x + 3) - 2x(x - 3) + x + 7$ ta được giá trị là:',
    options: [
      '$-8$',
      '$8$',
      '$-15$',
      'Phụ thuộc vào biến $x$'
    ],
    correctAnswer: 0,
    explanation: '$P = (2x^2 + 3x - 10x - 15) - (2x^2 - 6x) + x + 7$\n$= 2x^2 - 7x - 15 - 2x^2 + 6x + x + 7$\n$= (2x^2 - 2x^2) + (-7x + 6x + x) + (-15 + 7) = -8$.\nGiá trị của biểu thức luôn bằng $-8$, không phụ thuộc vào giá trị của biến $x$.'
  },
  {
    id: 'q1-13',
    chapterId: 'chuong-1',
    lessonId: 'bai-5',
    level: 'nhan_biet',
    content: 'Đơn thức $A = 6x^3y$ chia hết cho đơn thức nào sau đây?',
    options: [
      '$B = 3x^2y$',
      '$B = 2x^4y$',
      '$B = 5xy^2$',
      '$B = 4x^3y^2z$'
    ],
    correctAnswer: 0,
    explanation: 'Đơn thức $A$ chia hết cho đơn thức $B$ khi mỗi biến của $B$ đều là biến của $A$ với số mũ không lớn hơn số mũ của nó trong $A$. Với $B = 3x^2y$, số mũ của $x$ là $2 \\le 3$, số mũ của $y$ là $1 \\le 1$, nên $A$ chia hết cho $B$.'
  },
  {
    id: 'q1-14',
    chapterId: 'chuong-1',
    lessonId: 'bai-5',
    level: 'thong_hieu',
    content: 'Kết quả của phép chia $(15x^2y^4 - 4x^3y^3 + 20x^2y) : 5x^2y$ là:',
    options: [
      '$3y^3 - \\frac{4}{5}xy^2 + 4$',
      '$3y^3 - 4xy^2 + 4$',
      '$3x^2y^3 - \\frac{4}{5}xy^2 + 4$',
      '$3y^3 - \\frac{4}{5}x^2y^2 + 4$'
    ],
    correctAnswer: 0,
    explanation: 'Chia từng hạng tử của đa thức cho đơn thức $5x^2y$:\n$15x^2y^4 : 5x^2y = 3y^3$\n$-4x^3y^3 : 5x^2y = -\\frac{4}{5}xy^2$\n$20x^2y : 5x^2y = 4$\nCộng lại ta được: $3y^3 - \\frac{4}{5}xy^2 + 4$.'
  },

  // ==========================================
  // CHƯƠNG II: HẰNG ĐẲNG THỨC ĐÁNG NHỚ VÀ ỨNG DỤNG
  // ==========================================
  {
    id: 'q2-1',
    chapterId: 'chuong-2',
    lessonId: 'bai-6',
    level: 'nhan_biet',
    content: 'Hằng đẳng thức **Hiệu hai bình phương** có công thức tổng quát là:',
    options: [
      '$A^2 - B^2 = (A - B)(A + B)$',
      '$A^2 - B^2 = (A - B)^2$',
      '$A^2 - B^2 = A^2 - 2AB + B^2$',
      '$A^2 - B^2 = (A + B)^2 - 2AB$'
    ],
    correctAnswer: 0,
    explanation: 'Hiệu hai bình phương của hai biểu thức $A$ và $B$ bằng tích của hiệu hai biểu thức đó với tổng của chúng: $A^2 - B^2 = (A - B)(A + B)$.'
  },
  {
    id: 'q2-2',
    chapterId: 'chuong-2',
    lessonId: 'bai-6',
    level: 'thong_hieu',
    content: 'Tính nhanh giá trị của biểu thức $101^2 - 99^2$:',
    options: [
      '200',
      '400',
      '404',
      '2'
    ],
    correctAnswer: 1,
    explanation: 'Áp dụng hằng đẳng thức hiệu hai bình phương:\n$101^2 - 99^2 = (101 - 99)(101 + 99) = 2 \\cdot 200 = 400$.'
  },
  {
    id: 'q2-3',
    chapterId: 'chuong-2',
    lessonId: 'bai-6',
    level: 'nhan_biet',
    content: 'Khai triển của hằng đẳng thức $(2x + y)^2$ là:',
    options: [
      '$4x^2 + 4xy + y^2$',
      '$4x^2 + 2xy + y^2$',
      '$2x^2 + 4xy + y^2$',
      '$4x^2 + y^2$'
    ],
    correctAnswer: 0,
    explanation: '$(A + B)^2 = A^2 + 2AB + B^2$.\nVới $A = 2x, B = y$, ta có $(2x + y)^2 = (2x)^2 + 2(2x)(y) + y^2 = 4x^2 + 4xy + y^2$.'
  },
  {
    id: 'q2-4',
    chapterId: 'chuong-2',
    lessonId: 'bai-6',
    level: 'thong_hieu',
    content: 'Viết biểu thức $x^2 + 4xy + 4y^2$ dưới dạng bình phương của một tổng:',
    options: [
      '$(x + 2y)^2$',
      '$(x + 4y)^2$',
      '$(2x + y)^2$',
      '$(x - 2y)^2$'
    ],
    correctAnswer: 0,
    explanation: '$x^2 + 4xy + 4y^2 = x^2 + 2 \\cdot x \\cdot (2y) + (2y)^2 = (x + 2y)^2$.'
  },
  {
    id: 'q2-5',
    chapterId: 'chuong-2',
    lessonId: 'bai-7',
    level: 'nhan_biet',
    content: 'Khẳng định nào sau đây là hằng đẳng thức **Lập phương của một hiệu**?',
    options: [
      '$(A - B)^3 = A^3 - 3A^2B + 3AB^2 - B^3$',
      '$(A - B)^3 = A^3 - 3A^2B - 3AB^2 - B^3$',
      '$(A - B)^3 = A^3 - B^3$',
      '$(A - B)^3 = A^3 + 3A^2B - 3AB^2 + B^3$'
    ],
    correctAnswer: 0,
    explanation: 'Theo định lí hằng đẳng thức: $(A - B)^3 = A^3 - 3A^2B + 3AB^2 - B^3$. Các dấu luân phiên: cộng, trừ, cộng, trừ.'
  },
  {
    id: 'q2-6',
    chapterId: 'chuong-2',
    lessonId: 'bai-7',
    level: 'thong_hieu',
    content: 'Rút gọn biểu thức $A = (x - 2y)^3 + (x + 2y)^3$ ta được:',
    options: [
      '$2x^3 + 24xy^2$',
      '$2x^3$',
      '$2x^3 - 24xy^2$',
      '$24xy^2$'
    ],
    correctAnswer: 0,
    explanation: '$(x - 2y)^3 = x^3 - 6x^2y + 12xy^2 - 8y^3$\n$(x + 2y)^3 = x^3 + 6x^2y + 12xy^2 + 8y^3$\nCộng hai vế:\n$A = 2x^3 + 24xy^2$.'
  },
  {
    id: 'q2-7',
    chapterId: 'chuong-2',
    lessonId: 'bai-8',
    level: 'nhan_biet',
    content: 'Viết đa thức $x^3 + 8$ dưới dạng tích:',
    options: [
      '$(x + 2)(x^2 - 2x + 4)$',
      '$(x + 2)(x^2 + 2x + 4)$',
      '$(x - 2)(x^2 + 2x + 4)$',
      '$(x + 2)^3$'
    ],
    correctAnswer: 0,
    explanation: 'Áp dụng hằng đẳng thức tổng hai lập phương: $A^3 + B^3 = (A + B)(A^2 - AB + B^2)$.\nVới $8 = 2^3$, ta có $x^3 + 2^3 = (x + 2)(x^2 - 2x + 4)$.'
  },
  {
    id: 'q2-8',
    chapterId: 'chuong-2',
    lessonId: 'bai-8',
    level: 'thong_hieu',
    content: 'Rút gọn biểu thức $M = (x - 3)(x^2 + 3x + 9) - x^3$ ta được kết quả là:',
    options: [
      '$-27$',
      '$27$',
      '$-9$',
      '$0$'
    ],
    correctAnswer: 0,
    explanation: '$(x - 3)(x^2 + 3x + 9) = x^3 - 3^3 = x^3 - 27$.\nVậy $M = (x^3 - 27) - x^3 = -27$.'
  },
  {
    id: 'q2-9',
    chapterId: 'chuong-2',
    lessonId: 'bai-9',
    level: 'nhan_biet',
    content: 'Phân tích đa thức $6y^3 + 2y$ thành nhân tử bằng phương pháp đặt nhân tử chung ta được:',
    options: [
      '$2y(3y^2 + 1)$',
      '$2(3y^3 + y)$',
      '$y(6y^2 + 2)$',
      '$6y(y^2 + 1)$'
    ],
    correctAnswer: 0,
    explanation: 'ƯCLN của 6 và 2 là 2, thừa số biến chung là $y$. Đặt $2y$ ra ngoài: $6y^3 + 2y = 2y(3y^2 + 1)$.'
  },
  {
    id: 'q2-10',
    chapterId: 'chuong-2',
    lessonId: 'bai-9',
    level: 'thong_hieu',
    content: 'Phân tích đa thức $x^2 - 2xy + y^2 - 9$ thành nhân tử:',
    options: [
      '$(x - y - 3)(x - y + 3)$',
      '$(x + y - 3)(x + y + 3)$',
      '$(x - y - 9)(x - y + 9)$',
      '$(x - y + 3)^2$'
    ],
    correctAnswer: 0,
    explanation: 'Nhóm 3 hạng tử đầu: $(x^2 - 2xy + y^2) - 9 = (x - y)^2 - 3^2$.\nÁp dụng hiệu hai bình phương: $[(x - y) - 3][(x - y) + 3] = (x - y - 3)(x - y + 3)$.'
  },
  {
    id: 'q2-11',
    chapterId: 'chuong-2',
    lessonId: 'bai-9',
    level: 'van_dung',
    content: 'Tìm tất cả các giá trị của $x$ thoả mãn phương trình $2x^3 - 2x = 0$:',
    options: [
      '$x \\in \\{0; 1; -1\\}$',
      '$x \\in \\{0; 1\\}$',
      '$x \\in \\{1; -1\\}$',
      '$x \\in \\{0; 2; -2\\}$'
    ],
    correctAnswer: 0,
    explanation: '$2x^3 - 2x = 0 \\Leftrightarrow 2x(x^2 - 1) = 0 \\Leftrightarrow 2x(x - 1)(x + 1) = 0$.\nSuy ra $x = 0$ hoặc $x - 1 = 0$ hoặc $x + 1 = 0$.\nVậy $x \\in \\{0; 1; -1\\}$.'
  },
  {
    id: 'q2-12',
    chapterId: 'chuong-2',
    lessonId: 'bai-9',
    level: 'van_dung',
    content: 'Tính nhanh giá trị biểu thức $A = x^2 + 2y - 2x - xy$ tại $x = 2022, y = 2020$:',
    options: [
      '$4040$',
      '$2020$',
      '$4044$',
      '$-4040$'
    ],
    correctAnswer: 0,
    explanation: 'Phân tích thành nhân tử bằng cách nhóm hạng tử:\n$A = (x^2 - 2x) - (xy - 2y) = x(x - 2) - y(x - 2) = (x - 2)(x - y)$.\nThay số: $(2022 - 2)(2022 - 2020) = 2020 \\cdot 2 = 4040$.'
  },

  // ==========================================
  // CHƯƠNG III: TỨ GIÁC
  // ==========================================
  {
    id: 'q3-1',
    chapterId: 'chuong-3',
    lessonId: 'bai-10',
    level: 'nhan_biet',
    content: 'Tổng số đo bốn góc trong một tứ giác lồi luôn bằng:',
    options: [
      '$180^\\circ$',
      '$360^\\circ$',
      '$540^\\circ$',
      '$720^\\circ$'
    ],
    correctAnswer: 1,
    explanation: 'Định lí: Tổng các góc của một tứ giác luôn bằng $360^\\circ$ (vì vẽ một đường chéo chia tứ giác thành hai tam giác, mỗi tam giác có tổng 3 góc bằng $180^\\circ$, vậy tổng là $2 \\cdot 180^\\circ = 360^\\circ$).'
  },
  {
    id: 'q3-2',
    chapterId: 'chuong-3',
    lessonId: 'bai-10',
    level: 'thong_hieu',
    content: 'Tứ giác $ABCD$ có $\\widehat{A} = 110^\\circ, \\widehat{B} = 120^\\circ, \\widehat{C} = 80^\\circ$. Số đo góc $D$ là:',
    options: [
      '$50^\\circ$',
      '$60^\\circ$',
      '$70^\\circ$',
      '$45^\\circ$'
    ],
    correctAnswer: 0,
    explanation: 'Áp dụng định lí tổng các góc của tứ giác:\n$\\widehat{D} = 360^\\circ - (\\widehat{A} + \\widehat{B} + \\widehat{C}) = 360^\\circ - (110^\\circ + 120^\\circ + 80^\\circ) = 360^\\circ - 310^\\circ = 50^\\circ$.'
  },
  {
    id: 'q3-3',
    chapterId: 'chuong-3',
    lessonId: 'bai-11',
    level: 'nhan_biet',
    content: 'Khẳng định nào sau đây là **sai** khi nói về hình thang cân?',
    options: [
      'Hai góc kề một đáy bằng nhau',
      'Hai cạnh bên bằng nhau',
      'Hai đường chéo bằng nhau',
      'Hai cạnh bên luôn song song với nhau'
    ],
    correctAnswer: 3,
    explanation: 'Hình thang cân có 2 góc kề một đáy bằng nhau, 2 cạnh bên bằng nhau và 2 đường chéo bằng nhau. Hai cạnh bên của hình thang cân cắt nhau (chỉ song song khi hình thang cân trở thành hình chữ nhật), do đó khẳng định "hai cạnh bên luôn song song" là sai.'
  },
  {
    id: 'q3-4',
    chapterId: 'chuong-3',
    lessonId: 'bai-11',
    level: 'thong_hieu',
    content: 'Hình thang cân $ABCD$ ($AB // CD$) có $\\widehat{C} = 40^\\circ$. Số đo góc $\\widehat{A}$ của hình thang là:',
    options: [
      '$40^\\circ$',
      '$140^\\circ$',
      '$80^\\circ$',
      '$120^\\circ$'
    ],
    correctAnswer: 1,
    explanation: 'Vì $ABCD$ là hình thang cân nên $\\widehat{D} = \\widehat{C} = 40^\\circ$.\nDo $AB // CD$ nên hai góc kề cạnh bên bù nhau: $\\widehat{A} + \\widehat{D} = 180^\\circ \\Rightarrow \\widehat{A} = 180^\\circ - 40^\\circ = 140^\\circ$.'
  },
  {
    id: 'q3-5',
    chapterId: 'chuong-3',
    lessonId: 'bai-12',
    level: 'nhan_biet',
    content: 'Dấu hiệu nào sau đây **không đủ** để kết luận một tứ giác là hình bình hành?',
    options: [
      'Tứ giác có các cạnh đối song song',
      'Tứ giác có các cạnh đối bằng nhau',
      'Tứ giác có hai đường chéo vuông góc với nhau',
      'Tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường'
    ],
    correctAnswer: 2,
    explanation: 'Hai đường chéo vuông góc là dấu hiệu của hình thoi (nếu đã là hình bình hành) hoặc hình cái diều, không phải dấu hiệu để một tứ giác bất kì là hình bình hành.'
  },
  {
    id: 'q3-6',
    chapterId: 'chuong-3',
    lessonId: 'bai-12',
    level: 'thong_hieu',
    content: 'Hình bình hành $ABCD$ có $\\widehat{A} = 100^\\circ$. Số đo góc $\\widehat{B}$ và $\\widehat{C}$ lần lượt là:',
    options: [
      '$\\widehat{B} = 80^\\circ; \\widehat{C} = 100^\\circ$',
      '$\\widehat{B} = 100^\\circ; \\widehat{C} = 80^\\circ$',
      '$\\widehat{B} = 80^\\circ; \\widehat{C} = 80^\\circ$',
      '$\\widehat{B} = 100^\\circ; \\widehat{C} = 100^\\circ$'
    ],
    correctAnswer: 0,
    explanation: 'Trong hình bình hành, hai góc đối bằng nhau ($\\widehat{C} = \\widehat{A} = 100^\\circ$) và hai góc kề một cạnh bù nhau ($\\widehat{A} + \\widehat{B} = 180^\\circ \\Rightarrow \\widehat{B} = 80^\\circ$).'
  },
  {
    id: 'q3-7',
    chapterId: 'chuong-3',
    lessonId: 'bai-13',
    level: 'nhan_biet',
    content: 'Trong tam giác vuông, độ dài đường trung tuyến ứng với cạnh huyền bằng:',
    options: [
      'Bằng cạnh huyền',
      'Bằng nửa cạnh huyền',
      'Bằng cạnh góc vuông lớn hơn',
      'Bằng bình phương cạnh huyền'
    ],
    correctAnswer: 1,
    explanation: 'Định lí: Trong một tam giác vuông, đường trung tuyến ứng với cạnh huyền bằng một nửa cạnh huyền (hệ quả từ tính chất hai đường chéo bằng nhau và cắt nhau tại trung điểm của hình chữ nhật).'
  },
  {
    id: 'q3-8',
    chapterId: 'chuong-3',
    lessonId: 'bai-13',
    level: 'thong_hieu',
    content: 'Cho tam giác $ABC$ vuông tại $A$, có $AB = 6\\text{ cm}, AC = 8\\text{ cm}$. Gọi $M$ là trung điểm của cạnh $BC$. Độ dài đoạn thẳng $AM$ là:',
    options: [
      '$5\\text{ cm}$',
      '$10\\text{ cm}$',
      '$4\\text{ cm}$',
      '$7\\text{ cm}$'
    ],
    correctAnswer: 0,
    explanation: 'Theo định lí Pythagore: $BC^2 = AB^2 + AC^2 = 6^2 + 8^2 = 36 + 64 = 100 \\Rightarrow BC = 10\\text{ cm}$.\nVì $AM$ là trung tuyến ứng với cạnh huyền $BC$ nên $AM = \\frac{BC}{2} = \\frac{10}{2} = 5\\text{ cm}$.'
  },
  {
    id: 'q3-9',
    chapterId: 'chuong-3',
    lessonId: 'bai-14',
    level: 'nhan_biet',
    content: 'Tính chất đặc trưng nào sau đây của **đường chéo hình thoi** mà hình bình hành nói chung không có?',
    options: [
      'Hai đường chéo cắt nhau tại trung điểm của mỗi đường',
      'Hai đường chéo vuông góc với nhau và là đường phân giác của các góc của hình thoi',
      'Hai đường chéo luôn bằng nhau',
      'Hai đường chéo song song với nhau'
    ],
    correctAnswer: 1,
    explanation: 'Định lí 1 về hình thoi: Trong hình thoi, hai đường chéo vuông góc với nhau và hai đường chéo là các đường phân giác của các góc của hình thoi.'
  },
  {
    id: 'q3-10',
    chapterId: 'chuong-3',
    lessonId: 'bai-14',
    level: 'thong_hieu',
    content: 'Hình chữ nhật có thêm điều kiện nào sau đây thì trở thành **hình vuông**?',
    options: [
      'Có hai cạnh đối bằng nhau',
      'Có hai đường chéo cắt nhau tại trung điểm mỗi đường',
      'Có hai cạnh kề bằng nhau (hoặc hai đường chéo vuông góc)',
      'Có các góc đối bằng nhau'
    ],
    correctAnswer: 2,
    explanation: 'Dấu hiệu nhận biết hình vuông: Hình chữ nhật có hai cạnh kề bằng nhau (hoặc có hai đường chéo vuông góc với nhau, hoặc có một đường chéo là đường phân giác của một góc) là hình vuông.'
  },
  {
    id: 'q3-11',
    chapterId: 'chuong-3',
    lessonId: 'bai-14',
    level: 'van_dung',
    content: 'Cho hình chữ nhật $ABCD$ có chu vi bằng $36\\text{ cm}$. Gọi $M$ là trung điểm cạnh $BC$. Biết rằng tam giác $AMD$ vuông cân tại $M$ ($MA \\perp MD$). Độ dài cạnh $AB$ và $BC$ lần lượt là:',
    options: [
      '$AB = 6\\text{ cm}, BC = 12\\text{ cm}$',
      '$AB = 8\\text{ cm}, BC = 10\\text{ cm}$',
      '$AB = 4\\text{ cm}, BC = 14\\text{ cm}$',
      '$AB = 9\\text{ cm}, BC = 9\\text{ cm}$'
    ],
    correctAnswer: 0,
    explanation: 'Hai tam giác vuông $\\Delta ABM$ và $\\Delta DCM$ bằng nhau (c-g-c) nên $MA = MD$.\nDo $\\widehat{AMD} = 90^\\circ$ nên $\\widehat{AMB} = \\widehat{DMC} = 45^\\circ$.\nSuy ra $\\Delta ABM$ vuông cân tại $B \\Rightarrow AB = BM = \\frac{1}{2}BC \\Rightarrow BC = 2AB$.\nChu vi hình chữ nhật: $2(AB + BC) = 2(AB + 2AB) = 6AB = 36 \\Rightarrow AB = 6\\text{ cm}, BC = 12\\text{ cm}$.'
  },

  // ==========================================
  // CHƯƠNG IV: ĐỊNH LÍ THALÈS
  // ==========================================
  {
    id: 'q4-1',
    chapterId: 'chuong-4',
    lessonId: 'bai-15',
    level: 'nhan_biet',
    content: 'Tỉ số của hai đoạn thẳng $AB = 3\\text{ cm}$ và $CD = 9\\text{ cm}$ là:',
    options: [
      '$\\frac{1}{3}$',
      '$3$',
      '$\\frac{1}{2}$',
      '$6$'
    ],
    correctAnswer: 0,
    explanation: 'Tỉ số của hai đoạn thẳng là tỉ số độ dài của chúng theo cùng một đơn vị đo: $\\frac{AB}{CD} = \\frac{3}{9} = \\frac{1}{3}$.'
  },
  {
    id: 'q4-2',
    chapterId: 'chuong-4',
    lessonId: 'bai-15',
    level: 'nhan_biet',
    content: 'Phát biểu nào sau đây thể hiện **Định lí Thalès thuận** trong tam giác?',
    options: [
      'Nếu một đường thẳng đi qua một đỉnh của tam giác thì nó chia đôi cạnh đối diện',
      'Nếu một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì nó định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ',
      'Nếu một đường thẳng cắt hai cạnh của tam giác thì nó song song với cạnh thứ ba',
      'Tổng bình phương hai cạnh bằng bình phương cạnh thứ ba'
    ],
    correctAnswer: 1,
    explanation: 'Định lí Thalès: Nếu một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì nó định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ.'
  },
  {
    id: 'q4-3',
    chapterId: 'chuong-4',
    lessonId: 'bai-15',
    level: 'thong_hieu',
    content: 'Cho $\\Delta ABC$ có điểm $D$ thuộc $AB$ và $E$ thuộc $AC$ sao cho $DE // BC$. Biết $AD = 2\\text{ cm}, DB = 4\\text{ cm}, AE = 3\\text{ cm}$. Độ dài đoạn thẳng $EC$ là:',
    options: [
      '$6\\text{ cm}$',
      '$5\\text{ cm}$',
      '$4\\text{ cm}$',
      '$8\\text{ cm}$'
    ],
    correctAnswer: 0,
    explanation: 'Theo định lí Thalès, vì $DE // BC$ nên:\n$\\frac{AD}{DB} = \\frac{AE}{EC} \\Rightarrow \\frac{2}{4} = \\frac{3}{EC} \\Rightarrow EC = \\frac{4 \\cdot 3}{2} = 6\\text{ cm}$.'
  },
  {
    id: 'q4-4',
    chapterId: 'chuong-4',
    lessonId: 'bai-16',
    level: 'nhan_biet',
    content: 'Đoạn thẳng nối trung điểm hai cạnh của một tam giác được gọi là:',
    options: [
      'Đường cao của tam giác',
      'Đường trung tuyến của tam giác',
      'Đường trung bình của tam giác',
      'Đường phân giác của tam giác'
    ],
    correctAnswer: 2,
    explanation: 'Định nghĩa: Đường trung bình của tam giác là đoạn thẳng nối trung điểm hai cạnh của tam giác.'
  },
  {
    id: 'q4-5',
    chapterId: 'chuong-4',
    lessonId: 'bai-16',
    level: 'thong_hieu',
    content: 'Cho tam giác $ABC$ có $BC = 10\\text{ cm}$. Gọi $M, N$ lần lượt là trung điểm của $AB, AC$. Độ dài đoạn thẳng $MN$ là:',
    options: [
      '$5\\text{ cm}$',
      '$20\\text{ cm}$',
      '$10\\text{ cm}$',
      '$2,5\\text{ cm}$'
    ],
    correctAnswer: 0,
    explanation: 'Vì $M, N$ lần lượt là trung điểm của $AB, AC$ nên $MN$ là đường trung bình của $\\Delta ABC$.\nTheo tính chất đường trung bình: $MN = \\frac{1}{2}BC = \\frac{10}{2} = 5\\text{ cm}$.'
  },
  {
    id: 'q4-6',
    chapterId: 'chuong-4',
    lessonId: 'bai-17',
    level: 'nhan_biet',
    content: 'Cho tam giác $ABC$, đường phân giác trong $AD$ của góc $A$ ($D \\in BC$). Tỉ số nào sau đây là đúng theo **tính chất đường phân giác**?',
    options: [
      '$\\frac{DB}{DC} = \\frac{AB}{AC}$',
      '$\\frac{DB}{DC} = \\frac{AC}{AB}$',
      '$\\frac{DB}{AB} = \\frac{DC}{BC}$',
      '$\\frac{AD}{BC} = \\frac{AB}{AC}$'
    ],
    correctAnswer: 0,
    explanation: 'Định lí: Trong tam giác, đường phân giác của một góc chia cạnh đối diện thành hai đoạn thẳng tỉ lệ với hai cạnh kề hai đoạn ấy: $\\frac{DB}{DC} = \\frac{AB}{AC}$.'
  },
  {
    id: 'q4-7',
    chapterId: 'chuong-4',
    lessonId: 'bai-17',
    level: 'thong_hieu',
    content: 'Cho tam giác $MNP$ có $MI$ là đường phân giác của $\\widehat{M}$ ($I \\in NP$). Biết $MP = 32\\text{ cm}, MN = 24\\text{ cm}, IN = 15\\text{ cm}$. Độ dài đoạn thẳng $IP$ bằng:',
    options: [
      '$20\\text{ cm}$',
      '$18\\text{ cm}$',
      '$22\\text{ cm}$',
      '$25\\text{ cm}$'
    ],
    correctAnswer: 0,
    explanation: 'Theo tính chất đường phân giác trong tam giác:\n$\\frac{IP}{IN} = \\frac{MP}{MN} \\Rightarrow \\frac{IP}{15} = \\frac{32}{24} = \\frac{4}{3} \\Rightarrow IP = \\frac{15 \\cdot 4}{3} = 20\\text{ cm}$.'
  },
  {
    id: 'q4-8',
    chapterId: 'chuong-4',
    lessonId: 'bai-17',
    level: 'van_dung',
    content: 'Cho $\\Delta ABC$ có phân giác $AD$ ($D \\in BC$). Biết $AB = 4,5\\text{ m}, AC = 7\\text{ m}, BC = 3,5\\text{ m}$. Độ dài đoạn thẳng $DC$ gần nhất với giá trị nào sau đây?',
    options: [
      '$2,13\\text{ m}$',
      '$1,37\\text{ m}$',
      '$2,50\\text{ m}$',
      '$3,00\\text{ m}$'
    ],
    correctAnswer: 0,
    explanation: 'Đặt $DC = x$, khi đó $DB = BC - DC = 3,5 - x$.\nTheo tính chất đường phân giác:\n$\\frac{DB}{DC} = \\frac{AB}{AC} \\Rightarrow \\frac{3,5 - x}{x} = \\frac{4,5}{7} \\Rightarrow 7(3,5 - x) = 4,5x$\n$\\Leftrightarrow 24,5 - 7x = 4,5x \\Leftrightarrow 11,5x = 24,5 \\Rightarrow x \\approx 2,13\\text{ m}$.'
  },

  // ==========================================
  // CHƯƠNG V: DỮ LIỆU VÀ BIỂU ĐỒ
  // ==========================================
  {
    id: 'q5-1',
    chapterId: 'chuong-5',
    lessonId: 'bai-18',
    level: 'nhan_biet',
    content: 'Dãy dữ liệu nào sau đây là **số liệu liên tục**?',
    options: [
      'Chiều cao của 5 học sinh trong tổ: $128,1\\text{ cm}; 132,9\\text{ cm}; 125,7\\text{ cm}...$',
      'Số môn thể thao mỗi học sinh biết chơi: $2, 1, 5, 2, 3$',
      'Số tivi trong mỗi gia đình: $1, 2, 3, 2$',
      'Số con cá chép trong ao nuôi: $150, 200, 320$'
    ],
    correctAnswer: 0,
    explanation: 'Số liệu liên tục là số liệu thu được từ các phép đo (như chiều cao, cân nặng, nhiệt độ, thời gian...) và có thể nhận giá trị thực bất kì trong một khoảng. Chiều cao học sinh là số liệu liên tục.'
  },
  {
    id: 'q5-2',
    chapterId: 'chuong-5',
    lessonId: 'bai-18',
    level: 'nhan_biet',
    content: 'Dữ liệu nào sau đây là **dữ liệu không là số (định tính), có thể sắp thứ tự**?',
    options: [
      'Xếp loại học lực của học sinh: Giỏi, Khá, Đạt, Chưa đạt',
      'Tên các môn thể thao yêu thích: Bóng đá, Cầu lông, Bơi lội',
      'Số điện thoại của phụ huynh',
      'Nhiệt độ trung bình các ngày trong tuần'
    ],
    correctAnswer: 0,
    explanation: 'Xếp loại học lực (Giỏi, Khá, Đạt, Chưa đạt) là chữ (không phải số) nhưng mang thứ bậc rõ ràng: Giỏi > Khá > Đạt > Chưa đạt, nên là dữ liệu không là số, có thể sắp thứ tự.'
  },
  {
    id: 'q5-3',
    chapterId: 'chuong-5',
    lessonId: 'bai-19',
    level: 'thong_hieu',
    content: 'Để biểu diễn **sự thay đổi của một đại lượng theo thời gian** (ví dụ: nhiệt độ các tháng trong năm, diễn biến giá vàng), loại biểu đồ nào là thích hợp nhất?',
    options: [
      'Biểu đồ đoạn thẳng (line graph)',
      'Biểu đồ hình quạt tròn (pie chart)',
      'Biểu đồ tranh',
      'Biểu đồ cột chồng'
    ],
    correctAnswer: 0,
    explanation: 'Biểu đồ đoạn thẳng đặc biệt phù hợp và trực quan nhất để biểu diễn xu thế biến thiên, tăng giảm của một đại lượng liên tục theo các mốc thời gian.'
  },
  {
    id: 'q5-4',
    chapterId: 'chuong-5',
    lessonId: 'bai-19',
    level: 'thong_hieu',
    content: 'Khi muốn biểu diễn **tỉ lệ phần trăm các thành phần so với tổng thể** (ví dụ: cơ cấu chi tiêu gia đình, cơ cấu GDP), ta nên ưu tiên sử dụng biểu đồ nào?',
    options: [
      'Biểu đồ hình quạt tròn (pie chart)',
      'Biểu đồ đoạn thẳng',
      'Biểu đồ tranh',
      'Biểu đồ phân tán'
    ],
    correctAnswer: 0,
    explanation: 'Biểu đồ hình quạt tròn được dùng phổ biến để biểu diễn tỉ lệ các phần trong toàn bộ tổng thể ($100\\%$).'
  },
  {
    id: 'q5-5',
    chapterId: 'chuong-5',
    lessonId: 'bai-20',
    level: 'van_dung',
    content: 'Trong một biểu đồ cột biểu diễn tỉ lệ học sinh giỏi của 2 năm: năm thứ nhất $81\\%$, năm thứ hai $82\\%$. Tuy nhiên trên biểu đồ, cột năm thứ hai cao gấp đôi cột năm thứ nhất. Nguyên nhân gây hiểu nhầm này là do:',
    options: [
      'Gốc của trục đứng không bắt đầu từ số 0 (ví dụ bắt đầu từ $80\\%$)',
      'Khoảng cách giữa các cột không đều nhau',
      'Người vẽ dùng sai màu sắc',
      'Tỉ lệ phần trăm không cộng đủ $100\\%$'
    ],
    correctAnswer: 0,
    explanation: 'SGK Toán 8 bài 20 nhấn mạnh: Khi gốc của trục đứng không bắt đầu từ 0 (cắt cụt trục tung), tỉ lệ chiều cao giữa các cột sẽ bị phóng đại và không phản ánh đúng tỉ số thực tế giữa các số liệu, dễ làm người xem ngộ nhận có sự chênh lệch đột biến.'
  },
  {
    id: 'q5-6',
    chapterId: 'chuong-5',
    lessonId: 'bai-20',
    level: 'thong_hieu',
    content: 'Một bạn khảo sát 200 học sinh về mối lo lắng Covid-19 và vẽ biểu đồ hình quạt tròn với các tỉ lệ: Nhiễm bệnh ($48\\%$), Người thân nhiễm ($68\\%$), Ảnh hưởng việc học ($62\\%$). Biểu đồ này **sai** vì lý do nào?',
    options: [
      'Tổng tỉ lệ các hình quạt vượt quá $100\\%$ do câu hỏi cho phép chọn nhiều đáp án',
      'Số lượng học sinh khảo sát quá ít',
      'Màu sắc các quạt không phân biệt rõ',
      'Không ghi đơn vị học sinh'
    ],
    correctAnswer: 0,
    explanation: 'Biểu đồ hình quạt tròn chỉ áp dụng khi tổng các thành phần cấu thành đúng $100\\%$. Vì khảo sát cho phép chọn nhiều phương án nên tổng tỉ số đạt $48\\% + 68\\% + 62\\% = 178\\% > 100\\%$, không thể biểu diễn bằng biểu đồ quạt tròn mà phải dùng biểu đồ cột.'
  },

  // ==========================================
  // THÊM CÂU HỎI MỞ RỘNG ĐẢM BẢO ĐỦ CHO ĐỀ 50 CÂU
  // ==========================================
  {
    id: 'q1-15',
    chapterId: 'chuong-1',
    lessonId: 'bai-1',
    level: 'nhan_biet',
    content: 'Hệ số và phần biến của đơn thức $-x^2y^3$ lần lượt là:',
    options: [
      'Hệ số là $-1$, phần biến là $x^2y^3$',
      'Hệ số là $1$, phần biến là $x^2y^3$',
      'Hệ số là $-1$, phần biến là $xy$',
      'Hệ số là $0$, phần biến là $x^2y^3$'
    ],
    correctAnswer: 0,
    explanation: 'Đơn thức $-x^2y^3$ được viết gọn từ $(-1)x^2y^3$. Vậy hệ số là $-1$, phần biến là $x^2y^3$.'
  },
  {
    id: 'q1-16',
    chapterId: 'chuong-1',
    lessonId: 'bai-3',
    level: 'nhan_biet',
    content: 'Cho hai đa thức $P = x - y$ và $Q = y - z$. Tổng $P + Q$ bằng:',
    options: [
      '$x - z$',
      '$x + z$',
      '$x + 2y - z$',
      '$0$'
    ],
    correctAnswer: 0,
    explanation: '$P + Q = (x - y) + (y - z) = x - y + y - z = x - z$.'
  },
  {
    id: 'q1-17',
    chapterId: 'chuong-1',
    lessonId: 'bai-4',
    level: 'nhan_biet',
    content: 'Tích của hai đơn thức $3x^2$ và $2x^3$ là:',
    options: [
      '$6x^5$',
      '$6x^6$',
      '$5x^5$',
      '$6x$'
    ],
    correctAnswer: 0,
    explanation: '$3x^2 \\cdot 2x^3 = (3 \\cdot 2) \\cdot (x^2 \\cdot x^3) = 6x^{2+3} = 6x^5$.'
  },
  {
    id: 'q1-18',
    chapterId: 'chuong-1',
    lessonId: 'bai-4',
    level: 'thong_hieu',
    content: 'Tích của hai đa thức $(x + 3)(x - 3)$ bằng:',
    options: [
      '$x^2 - 9$',
      '$x^2 + 9$',
      '$x^2 - 6x + 9$',
      '$x^2 - 6$'
    ],
    correctAnswer: 0,
    explanation: '$(x + 3)(x - 3) = x^2 - 3x + 3x - 9 = x^2 - 9$. Đây cũng chính là hằng đẳng thức hiệu hai bình phương.'
  },
  {
    id: 'q1-19',
    chapterId: 'chuong-1',
    lessonId: 'bai-5',
    level: 'thong_hieu',
    content: 'Tìm thương của phép chia đơn thức: $(-15x^2y^2) : (3x^2y)$:',
    options: [
      '$-5y$',
      '$-5xy$',
      '$5y$',
      '$-5x$'
    ],
    correctAnswer: 0,
    explanation: '$(-15x^2y^2) : (3x^2y) = (-15 : 3) \\cdot (x^2 : x^2) \\cdot (y^2 : y) = -5 \\cdot 1 \\cdot y = -5y$.'
  },
  {
    id: 'q1-20',
    chapterId: 'chuong-1',
    lessonId: 'luyen-tap-c1',
    level: 'van_dung',
    content: 'Cho đa thức $M = 3x^2y - 2xy^2 + xy$ và $N = -2x^2y + 3xy^2 + 1$. Tổng $M + N$ có bậc là bao nhiêu?',
    options: [
      '3',
      '2',
      '4',
      '5'
    ],
    correctAnswer: 0,
    explanation: '$M + N = (3x^2y - 2x^2y) + (-2xy^2 + 3xy^2) + xy + 1 = x^2y + xy^2 + xy + 1$.\nHạng tử $x^2y$ có bậc là $2 + 1 = 3$; hạng tử $xy^2$ có bậc $1 + 2 = 3$. Vậy bậc của $M + N$ là 3.'
  },

  // Chương II tiếp theo
  {
    id: 'q2-13',
    chapterId: 'chuong-2',
    lessonId: 'bai-6',
    level: 'nhan_biet',
    content: 'Giá trị của biểu thức $(x - 1)^2$ khi khai triển là:',
    options: [
      '$x^2 - 2x + 1$',
      '$x^2 - 1$',
      '$x^2 + 2x + 1$',
      '$x^2 - 2x - 1$'
    ],
    correctAnswer: 0,
    explanation: '$(x - 1)^2 = x^2 - 2 \\cdot x \\cdot 1 + 1^2 = x^2 - 2x + 1$.'
  },
  {
    id: 'q2-14',
    chapterId: 'chuong-2',
    lessonId: 'bai-6',
    level: 'van_dung',
    content: 'Tính nhanh $99^2$ bằng cách áp dụng hằng đẳng thức bình phương của một hiệu:',
    options: [
      '9801',
      '9901',
      '9701',
      '9800'
    ],
    correctAnswer: 0,
    explanation: '$99^2 = (100 - 1)^2 = 100^2 - 2 \\cdot 100 \\cdot 1 + 1^2 = 10000 - 200 + 1 = 9801$.'
  },
  {
    id: 'q2-15',
    chapterId: 'chuong-2',
    lessonId: 'bai-7',
    level: 'thong_hieu',
    content: 'Khai triển biểu thức $(x + 2)^3$ ta được:',
    options: [
      '$x^3 + 6x^2 + 12x + 8$',
      '$x^3 + 3x^2 + 6x + 8$',
      '$x^3 + 8$',
      '$x^3 + 6x^2 + 6x + 8$'
    ],
    correctAnswer: 0,
    explanation: '$(x + 2)^3 = x^3 + 3 \\cdot x^2 \\cdot 2 + 3 \\cdot x \\cdot 2^2 + 2^3 = x^3 + 6x^2 + 12x + 8$.'
  },
  {
    id: 'q2-16',
    chapterId: 'chuong-2',
    lessonId: 'bai-8',
    level: 'thong_hieu',
    content: 'Khai triển của hằng đẳng thức **Hiệu hai lập phương** $A^3 - B^3$ là:',
    options: [
      '$(A - B)(A^2 + AB + B^2)$',
      '$(A - B)(A^2 - AB + B^2)$',
      '$(A - B)^3$',
      '$(A + B)(A^2 - AB + B^2)$'
    ],
    correctAnswer: 0,
    explanation: '$A^3 - B^3 = (A - B)(A^2 + AB + B^2)$. Chú ý biểu thức $A^2 + AB + B^2$ là bình phương thiếu của một tổng.'
  },
  {
    id: 'q2-17',
    chapterId: 'chuong-2',
    lessonId: 'bai-9',
    level: 'thong_hieu',
    content: 'Phân tích đa thức $x^2 - 4x$ thành nhân tử:',
    options: [
      '$x(x - 4)$',
      '$(x - 2)^2$',
      '$(x - 2)(x + 2)$',
      '$4x(x - 1)$'
    ],
    correctAnswer: 0,
    explanation: 'Đặt nhân tử chung $x$ ra ngoài: $x^2 - 4x = x(x - 4)$.'
  },
  {
    id: 'q2-18',
    chapterId: 'chuong-2',
    lessonId: 'luyen-tap-c2',
    level: 'van_dung',
    content: 'Cho $x + y = 3$ và $xy = 2$. Giá trị của biểu thức $x^2 + y^2$ bằng:',
    options: [
      '5',
      '7',
      '13',
      '9'
    ],
    correctAnswer: 0,
    explanation: 'Ta có $x^2 + y^2 = (x + y)^2 - 2xy = 3^2 - 2(2) = 9 - 4 = 5$.'
  },

  // Chương III tiếp theo
  {
    id: 'q3-12',
    chapterId: 'chuong-3',
    lessonId: 'bai-10',
    level: 'nhan_biet',
    content: 'Một tứ giác có thể có nhiều nhất bao nhiêu góc nhọn?',
    options: [
      '3 góc nhọn',
      '4 góc nhọn',
      '2 góc nhọn',
      '1 góc nhọn'
    ],
    correctAnswer: 0,
    explanation: 'Nếu tứ giác có 4 góc nhọn thì mỗi góc $< 90^\\circ$, dẫn tới tổng 4 góc $< 360^\\circ$ (vô lí). Vậy tứ giác có nhiều nhất 3 góc nhọn (khi đó góc thứ tư là góc tù $> 90^\\circ$).'
  },
  {
    id: 'q3-13',
    chapterId: 'chuong-3',
    lessonId: 'bai-11',
    level: 'thong_hieu',
    content: 'Một hình thang có hai cạnh đáy là $AB$ và $CD$. Khẳng định nào sau đây chứng minh được nó là hình thang cân?',
    options: [
      'Có hai đường chéo $AC = BD$',
      'Có hai cạnh bên $AD = BC$',
      'Có hai góc đối bù nhau',
      'Có hai đáy bằng nhau'
    ],
    correctAnswer: 0,
    explanation: 'Dấu hiệu nhận biết: Hình thang có hai đường chéo bằng nhau là hình thang cân. Lưu ý hình thang có 2 cạnh bên bằng nhau chưa chắc là hình thang cân (nó có thể là hình bình hành).'
  },
  {
    id: 'q3-14',
    chapterId: 'chuong-3',
    lessonId: 'bai-12',
    level: 'thong_hieu',
    content: 'Cho hình bình hành $ABCD$ có chu vi $24\\text{ cm}$ và $AB = 2BC$. Độ dài cạnh $AB$ là:',
    options: [
      '$8\\text{ cm}$',
      '$4\\text{ cm}$',
      '$6\\text{ cm}$',
      '$12\\text{ cm}$'
    ],
    correctAnswer: 0,
    explanation: 'Chu vi hình bình hành: $2(AB + BC) = 24 \\Rightarrow AB + BC = 12\\text{ cm}$.\nVì $AB = 2BC$ nên $2BC + BC = 12 \\Rightarrow 3BC = 12 \\Rightarrow BC = 4\\text{ cm}$.\nDo đó $AB = 2 \\cdot 4 = 8\\text{ cm}$.'
  },
  {
    id: 'q3-15',
    chapterId: 'chuong-3',
    lessonId: 'bai-13',
    level: 'nhan_biet',
    content: 'Hình chữ nhật là tứ giác có:',
    options: [
      'Bốn góc vuông',
      'Bốn cạnh bằng nhau',
      'Hai đường chéo vuông góc',
      'Các cạnh đối cắt nhau'
    ],
    correctAnswer: 0,
    explanation: 'Định nghĩa: Hình chữ nhật là tứ giác có bốn góc vuông.'
  },
  {
    id: 'q3-16',
    chapterId: 'chuong-3',
    lessonId: 'bai-14',
    level: 'thong_hieu',
    content: 'Độ dài hai đường chéo của một hình thoi lần lượt là $6\\text{ cm}$ và $8\\text{ cm}$. Cạnh của hình thoi đó bằng:',
    options: [
      '$5\\text{ cm}$',
      '$7\\text{ cm}$',
      '$10\\text{ cm}$',
      '$14\\text{ cm}$'
    ],
    correctAnswer: 0,
    explanation: 'Hai đường chéo của hình thoi vuông góc tại trung điểm của mỗi đường. Độ dài nửa đường chéo là $3\\text{ cm}$ và $4\\text{ cm}$.\nÁp dụng định lí Pythagore cho tam giác vuông có 2 cạnh góc vuông là 3 và 4:\n$a = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5\\text{ cm}$.'
  },
  {
    id: 'q3-17',
    chapterId: 'chuong-3',
    lessonId: 'luyen-tap-c3',
    level: 'van_dung',
    content: 'Tứ giác có bốn đỉnh là trung điểm bốn cạnh của một hình thoi luôn là:',
    options: [
      'Hình chữ nhật',
      'Hình vuông',
      'Hình thoi',
      'Hình thang cân'
    ],
    correctAnswer: 0,
    explanation: 'Nối các trung điểm của hình thoi: các đoạn thẳng nối trung điểm là các đường trung bình của tam giác, song song với hai đường chéo của hình thoi. Vì hai đường chéo hình thoi vuông góc với nhau nên tứ giác tạo thành có các góc vuông, do đó luôn là hình chữ nhật.'
  },

  // Chương IV tiếp theo
  {
    id: 'q4-9',
    chapterId: 'chuong-4',
    lessonId: 'bai-15',
    level: 'thong_hieu',
    content: 'Cho $\\Delta ABC$ có $M \\in AB, N \\in AC$. Biết $\\frac{AM}{MB} = \\frac{AN}{NC} = \\frac{1}{2}$. Kết luận nào sau đây đúng?',
    options: [
      '$MN // BC$ (theo định lí Thalès đảo)',
      '$MN = BC$',
      '$MN \\perp BC$',
      '$MN = \\frac{1}{2}BC$'
    ],
    correctAnswer: 0,
    explanation: 'Theo định lí Thalès đảo: Nếu một đường thẳng cắt hai cạnh của một tam giác và định ra trên hai cạnh này những đoạn thẳng tương ứng tỉ lệ thì đường thẳng đó song song với cạnh thứ ba. Vì $\\frac{AM}{MB} = \\frac{AN}{NC}$ nên $MN // BC$.'
  },
  {
    id: 'q4-10',
    chapterId: 'chuong-4',
    lessonId: 'bai-16',
    level: 'van_dung',
    content: 'Cho tam giác $ABC$ có chu vi bằng $18\\text{ cm}$. Gọi $D, E, F$ lần lượt là trung điểm của $AB, BC, CA$. Chu vi tam giác $DEF$ là:',
    options: [
      '$9\\text{ cm}$',
      '$36\\text{ cm}$',
      '$6\\text{ cm}$',
      '$12\\text{ cm}$'
    ],
    correctAnswer: 0,
    explanation: 'Các cạnh của $\\Delta DEF$ ($DE, EF, FD$) là các đường trung bình của $\\Delta ABC$, do đó mỗi cạnh bằng nửa cạnh tương ứng của $\\Delta ABC$.\nChu vi $\\Delta DEF = \\frac{1}{2}(AB + BC + CA) = \\frac{18}{2} = 9\\text{ cm}$.'
  },
  {
    id: 'q4-11',
    chapterId: 'chuong-4',
    lessonId: 'bai-17',
    level: 'thong_hieu',
    content: 'Cho $\\Delta ABC$ vuông tại $A$ có $AB = 3\\text{ cm}, AC = 4\\text{ cm}$. Đường phân giác của góc $A$ cắt $BC$ tại $D$. Tỉ số $\\frac{DB}{DC}$ bằng:',
    options: [
      '$\\frac{3}{4}$',
      '$\\frac{4}{3}$',
      '$\\frac{3}{5}$',
      '$\\frac{4}{5}$'
    ],
    correctAnswer: 0,
    explanation: 'Theo tính chất đường phân giác trong tam giác: $\\frac{DB}{DC} = \\frac{AB}{AC} = \\frac{3}{4}$.'
  },
  {
    id: 'q4-12',
    chapterId: 'chuong-4',
    lessonId: 'luyen-tap-c4',
    level: 'van_dung',
    content: 'Để đo khoảng cách giữa hai điểm $A$ và $B$ bị ngăn cách bởi hồ nước, người ta chọn điểm $C$ và lấy trung điểm $M$ của $AC$, trung điểm $N$ của $BC$. Đo được $MN = 45\\text{ m}$. Khoảng cách $AB$ bằng:',
    options: [
      '$90\\text{ m}$',
      '$45\\text{ m}$',
      '$135\\text{ m}$',
      '$22,5\\text{ m}$'
    ],
    correctAnswer: 0,
    explanation: 'Trong tam giác $ABC$, $MN$ nối trung điểm $AC$ và $BC$ nên $MN$ là đường trung bình của tam giác ứng với cạnh $AB$.\nDo đó $AB = 2MN = 2 \\cdot 45 = 90\\text{ m}$.'
  },

  // Chương V tiếp theo
  {
    id: 'q5-7',
    chapterId: 'chuong-5',
    lessonId: 'bai-18',
    level: 'thong_hieu',
    content: 'Dãy dữ liệu nào sau đây là **số liệu rời rạc**?',
    options: [
      'Số lỗi chính tả trong một bài kiểm tra Ngữ văn của học sinh',
      'Nhiệt độ phòng lúc 12 giờ trưa',
      'Thời gian chạy cự li 100 mét của các vận động viên',
      'Trọng lượng các gói kẹo xuất xưởng'
    ],
    correctAnswer: 0,
    explanation: 'Số lỗi chính tả là kết quả của phép đếm (chỉ nhận các giá trị nguyên không âm: $0, 1, 2, 3...$), do đó là số liệu rời rạc. Các đại lượng còn lại là kết quả phép đo nên là số liệu liên tục.'
  },
  {
    id: 'q5-8',
    chapterId: 'chuong-5',
    lessonId: 'bai-19',
    level: 'thong_hieu',
    content: 'Khi muốn **so sánh hai tập dữ liệu cùng loại với nhau** (ví dụ: số huy chương vàng của Việt Nam và Thái Lan qua các kì SEA Games), loại biểu đồ nào phù hợp nhất?',
    options: [
      'Biểu đồ cột kép',
      'Biểu đồ hình quạt tròn',
      'Biểu đồ tranh',
      'Biểu đồ chấm điểm'
    ],
    correctAnswer: 0,
    explanation: 'Biểu đồ cột kép được thiết kế tối ưu cho việc đặt hai đại lượng cạnh nhau ở từng mốc để người xem dễ dàng đối chiếu và so sánh trực tiếp.'
  },
  {
    id: 'q5-9',
    chapterId: 'chuong-5',
    lessonId: 'bai-20',
    level: 'thong_hieu',
    content: 'Trong biểu đồ đoạn thẳng biểu diễn số ca nhiễm cúm theo các năm 2010, 2012, 2018, 2020. Ta không nên kết luận tốc độ tăng giảm chỉ dựa vào độ dốc của đoạn thẳng nối hai điểm vì:',
    options: [
      'Khoảng cách thời gian giữa các điểm quan sát trên trục ngang không đều nhau (2 năm và 6 năm)',
      'Biểu đồ đoạn thẳng không thể biểu diễn số ca bệnh',
      'Số liệu bị sai lệch khi vẽ đường gấp khúc',
      'Độ dốc không phản ánh được tỉ số'
    ],
    correctAnswer: 0,
    explanation: 'SGK nhận xét: Khi các điểm quan sát trên trục ngang không cách đều nhau (từ 2012 đến 2018 cách 6 năm, trong khi các mốc khác cách 2 năm), độ dốc biểu kiến bị biến dạng, không thể so sánh tốc độ tăng giảm trực tiếp bằng mắt thường.'
  },
  {
    id: 'q5-10',
    chapterId: 'chuong-5',
    lessonId: 'luyen-tap-c5',
    level: 'van_dung',
    content: 'Một cửa hàng bán được tổng cộng 200 kg hoa quả gồm Lê ($20\\%$), Táo ($30\\%$), Nhãn ($40\\%$), Nho ($10\\%$). Khối lượng quả Nhãn đã bán là:',
    options: [
      '$80\\text{ kg}$',
      '$60\\text{ kg}$',
      '$40\\text{ kg}$',
      '$20\\text{ kg}$'
    ],
    correctAnswer: 0,
    explanation: 'Khối lượng Nhãn bán được: $200 \\cdot 40\\% = 200 \\cdot 0,4 = 80\\text{ kg}$.'
  },

  // Thêm các câu hỏi chất lượng cao khác để tổng số câu dồi dào
  {
    id: 'q1-21',
    chapterId: 'chuong-1',
    lessonId: 'bai-1',
    level: 'nhan_biet',
    content: 'Đơn thức nào sau đây đồng dạng với đơn thức $3x^2y$?',
    options: [
      '$-5x^2y$',
      '$3xy^2$',
      '$-2x^3y$',
      '$3x^2$'
    ],
    correctAnswer: 0,
    explanation: 'Đơn thức $-5x^2y$ có cùng phần biến là $x^2y$ và hệ số khác 0 nên đồng dạng với $3x^2y$.'
  },
  {
    id: 'q1-22',
    chapterId: 'chuong-1',
    lessonId: 'bai-2',
    level: 'thong_hieu',
    content: 'Giá trị của đa thức $P = x^2 - 4xy + 4y^2$ tại $x = 102$ và $y = 1$ là:',
    options: [
      '10000',
      '10200',
      '10404',
      '9604'
    ],
    correctAnswer: 0,
    explanation: 'Thu gọn đa thức về hằng đẳng thức: $P = (x - 2y)^2$.\nThay $x = 102, y = 1$ ta được: $P = (102 - 2 \\cdot 1)^2 = 100^2 = 10000$.'
  },
  {
    id: 'q1-23',
    chapterId: 'chuong-1',
    lessonId: 'bai-4',
    level: 'van_dung',
    content: 'Chứng minh đẳng thức: $(x - y)(x^2 + xy + y^2) = x^3 - y^3$. Khi khai triển vế trái $(x - y)(x^2 + xy + y^2)$ có bao nhiêu cặp hạng tử đối nhau bị triệt tiêu?',
    options: [
      '2 cặp ($x^2y$ và $xy^2$)',
      '1 cặp',
      '3 cặp',
      'Không có cặp nào'
    ],
    correctAnswer: 0,
    explanation: '$(x - y)(x^2 + xy + y^2) = x^3 + x^2y + xy^2 - x^2y - xy^2 - y^3$.\nHạng tử $+x^2y$ và $-x^2y$ triệt tiêu (cặp 1); $+xy^2$ và $-xy^2$ triệt tiêu (cặp 2). Còn lại $x^3 - y^3$.'
  },
  {
    id: 'q2-19',
    chapterId: 'chuong-2',
    lessonId: 'bai-6',
    level: 'van_dung',
    content: 'Giá trị nhỏ nhất của biểu thức $A = x^2 - 6x + 15$ là:',
    options: [
      '6 (đạt được khi $x = 3$)',
      '15 (đạt được khi $x = 0$)',
      '9 (đạt được khi $x = 3$)',
      '0 (đạt được khi $x = 6$)'
    ],
    correctAnswer: 0,
    explanation: '$A = (x^2 - 6x + 9) + 6 = (x - 3)^2 + 6$.\nVì $(x - 3)^2 \\ge 0$ với mọi $x$ nên $A \\ge 6$.\nDấu "=" xảy ra khi $x - 3 = 0 \\Leftrightarrow x = 3$.'
  },
  {
    id: 'q2-20',
    chapterId: 'chuong-2',
    lessonId: 'bai-9',
    level: 'thong_hieu',
    content: 'Phân tích đa thức $x^3 + 3x^2 + 3x + 1$ thành nhân tử:',
    options: [
      '$(x + 1)^3$',
      '$(x + 3)^3$',
      '$(x - 1)^3$',
      '$(x^2 + 1)(x + 1)$'
    ],
    correctAnswer: 0,
    explanation: 'Đây chính là dạng khai triển của hằng đẳng thức lập phương của một tổng: $(A + B)^3 = A^3 + 3A^2B + 3AB^2 + B^3$ với $A = x, B = 1$.'
  },
  {
    id: 'q3-18',
    chapterId: 'chuong-3',
    lessonId: 'bai-12',
    level: 'van_dung',
    content: 'Cho hình bình hành $ABCD$. Tia phân giác của góc $A$ cắt $CD$ tại $E$. Biết $AD = 5\\text{ cm}$. Khi đó độ dài đoạn thẳng $DE$ bằng:',
    options: [
      '$5\\text{ cm}$',
      '$10\\text{ cm}$',
      '$2,5\\text{ cm}$',
      '$6\\text{ cm}$'
    ],
    correctAnswer: 0,
    explanation: 'Vì $AE$ là tia phân giác của $\\widehat{A}$ nên $\\widehat{DAE} = \\widehat{BAE}$.\nDo $AB // CD$ nên $\\widehat{BAE} = \\widehat{AED}$ (hai góc so le trong).\nSuy ra $\\widehat{DAE} = \\widehat{AED}$, do đó $\\Delta ADE$ cân tại $D$.\nVậy $DE = AD = 5\\text{ cm}$.'
  },
  {
    id: 'q3-19',
    chapterId: 'chuong-3',
    lessonId: 'bai-14',
    level: 'nhan_biet',
    content: 'Tứ giác có 4 góc vuông và 4 cạnh bằng nhau là:',
    options: [
      'Hình vuông',
      'Hình chữ nhật',
      'Hình thoi',
      'Hình bình hành'
    ],
    correctAnswer: 0,
    explanation: 'Theo định nghĩa trong SGK Toán 8: Tứ giác có bốn góc vuông và bốn cạnh bằng nhau là hình vuông.'
  },
  {
    id: 'q4-13',
    chapterId: 'chuong-4',
    lessonId: 'bai-15',
    level: 'van_dung',
    content: 'Một cây cầu $AB$ bắc qua sông. Một người đứng tại bờ đất đo các khoảng cách theo mô hình Thalès: $AE = 400\\text{ m}, EC = 500\\text{ m}, CD = 300\\text{ m}$ ($AB // CD$). Chiều rộng của con sông $AB$ tính được là:',
    options: [
      '$240\\text{ m}$',
      '$375\\text{ m}$',
      '$200\\text{ m}$',
      '$300\\text{ m}$'
    ],
    correctAnswer: 0,
    explanation: 'Theo định lí Thalès (hoặc hệ quả tam giác đồng dạng) khi $AB // CD$:\n$\\frac{AB}{CD} = \\frac{AE}{EC} \\Rightarrow AB = \\frac{CD \\cdot AE}{EC} = \\frac{300 \\cdot 400}{500} = 240\\text{ m}$.'
  },
  {
    id: 'q4-14',
    chapterId: 'chuong-4',
    lessonId: 'bai-16',
    level: 'thong_hieu',
    content: 'Hình thang $ABCD$ ($AB // CD$) có $M$ là trung điểm của $AD$, $N$ là trung điểm của $BC$. Biết $AB = 4\\text{ cm}, CD = 8\\text{ cm}$. Độ dài đoạn thẳng $MN$ là:',
    options: [
      '$6\\text{ cm}$',
      '$12\\text{ cm}$',
      '$4\\text{ cm}$',
      '$5\\text{ cm}$'
    ],
    correctAnswer: 0,
    explanation: '$MN$ là đường trung bình của hình thang $ABCD$.\nĐộ dài đường trung bình của hình thang bằng nửa tổng hai đáy:\n$MN = \\frac{AB + CD}{2} = \\frac{4 + 8}{2} = 6\\text{ cm}$.'
  },
  {
    id: 'q5-11',
    chapterId: 'chuong-5',
    lessonId: 'bai-18',
    level: 'thong_hieu',
    content: 'Phương pháp thu thập dữ liệu bằng cách "Đọc số liệu về xếp hạng FIFA bóng đá Việt Nam trên website chính thức fifa.com" là phương pháp:',
    options: [
      'Thu thập gián tiếp',
      'Thu thập trực tiếp qua quan sát',
      'Thu thập trực tiếp qua làm thí nghiệm',
      'Thu thập trực tiếp qua bảng hỏi phỏng vấn'
    ],
    correctAnswer: 0,
    explanation: 'SGK quy định: Thu thập dữ liệu từ các nguồn có sẵn như sách, báo, mạng Internet, cơ quan thống kê... là phương pháp thu thập gián tiếp.'
  },
  {
    id: 'q1-24',
    chapterId: 'chuong-1',
    lessonId: 'luyen-tap-c1',
    level: 'nhan_biet',
    content: 'Đơn thức $-2^3 x^2 y z^3$ có hệ số và bậc lần lượt là:',
    options: [
      'Hệ số là $-2^3 = -8$, bậc là 6',
      'Hệ số là $-2$, bậc là 8',
      'Hệ số là $-1$, bậc là 9',
      'Hệ số là $-8$, bậc là 5'
    ],
    correctAnswer: 0,
    explanation: 'Hệ số là $-2^3 = -8$. Bậc của đơn thức là tổng số mũ của các biến $x, y, z$: $2 + 1 + 3 = 6$.'
  },
  {
    id: 'q1-25',
    chapterId: 'chuong-1',
    lessonId: 'luyen-tap-c1',
    level: 'thong_hieu',
    content: 'Tích của hai đơn thức $6x^2yz$ và $-2y^2z^2$ là đơn thức nào?',
    options: [
      '$-12x^2y^3z^3$',
      '$4x^2y^3z^3$',
      '$-12x^3y^3z^3$',
      '$-12x^2y^2z^2$'
    ],
    correctAnswer: 0,
    explanation: '$6x^2yz \\cdot (-2y^2z^2) = [6 \\cdot (-2)] \\cdot x^2 \\cdot (y \\cdot y^2) \\cdot (z \\cdot z^2) = -12x^2y^3z^3$.'
  },
  {
    id: 'q1-26',
    chapterId: 'chuong-1',
    lessonId: 'luyen-tap-c1',
    level: 'thong_hieu',
    content: 'Khi chia đa thức $8x^3y^2 - 6x^2y^3$ cho đơn thức $-2xy$, ta được kết quả là:',
    options: [
      '$-4x^2y + 3xy^2$',
      '$-4xy^2 + 3x^2y$',
      '$-10x^2y + 4xy^2$',
      '$4x^2y - 3xy^2$'
    ],
    correctAnswer: 0,
    explanation: '$(8x^3y^2 - 6x^2y^3) : (-2xy) = [8x^3y^2 : (-2xy)] - [6x^2y^3 : (-2xy)] = -4x^2y + 3xy^2$.'
  },
  {
    id: 'q1-27',
    chapterId: 'chuong-1',
    lessonId: 'bai-3',
    level: 'van_dung',
    content: 'Tìm đa thức $M$ biết rằng: $M - 5x^2 + xyz = xy + 2x^2 - 3xyz + 5$:',
    options: [
      '$M = 7x^2 + xy - 4xyz + 5$',
      '$M = -3x^2 + xy - 2xyz + 5$',
      '$M = 7x^2 - xy - 4xyz - 5$',
      '$M = 3x^2 + xy - 4xyz + 5$'
    ],
    correctAnswer: 0,
    explanation: '$M = (xy + 2x^2 - 3xyz + 5) + 5x^2 - xyz = (2x^2 + 5x^2) + xy + (-3xyz - xyz) + 5 = 7x^2 + xy - 4xyz + 5$.'
  },
  {
    id: 'q2-21',
    chapterId: 'chuong-2',
    lessonId: 'luyen-tap-c2',
    level: 'nhan_biet',
    content: 'Đa thức $x^2 - 9x + 8$ được phân tích thành tích của hai đa thức nào sau đây?',
    options: [
      '$(x - 1)(x - 8)$',
      '$(x - 1)(x + 8)$',
      '$(x - 2)(x - 4)$',
      '$(x - 2)(x + 4)$'
    ],
    correctAnswer: 0,
    explanation: '$x^2 - 9x + 8 = x^2 - x - 8x + 8 = x(x - 1) - 8(x - 1) = (x - 1)(x - 8)$.'
  },
  {
    id: 'q2-22',
    chapterId: 'chuong-2',
    lessonId: 'luyen-tap-c2',
    level: 'thong_hieu',
    content: 'Biểu thức $25x^2 + 20xy + 4y^2$ được viết dưới dạng bình phương của một tổng là:',
    options: [
      '$(5x + 2y)^2$',
      '$(2x + 5y)^2$',
      '$(5x - 2y)^2$',
      '$(25x + 4y)^2$'
    ],
    correctAnswer: 0,
    explanation: '$25x^2 + 20xy + 4y^2 = (5x)^2 + 2 \\cdot (5x) \\cdot (2y) + (2y)^2 = (5x + 2y)^2$.'
  },
  {
    id: 'q2-23',
    chapterId: 'chuong-2',
    lessonId: 'luyen-tap-c2',
    level: 'van_dung',
    content: 'Rút gọn biểu thức $A = (2x + 1)^3 - 6x(2x + 1)$ ta được:',
    options: [
      '$8x^3 + 1$',
      '$x^3 + 1$',
      '$8x^3 - 1$',
      '$x^3 + 8$'
    ],
    correctAnswer: 0,
    explanation: 'Khai triển: $(2x + 1)^3 = 8x^3 + 12x^2 + 6x + 1$.\n$6x(2x + 1) = 12x^2 + 6x$.\nTrừ đi ta được: $A = (8x^3 + 12x^2 + 6x + 1) - (12x^2 + 6x) = 8x^3 + 1$.'
  },
  {
    id: 'q2-24',
    chapterId: 'chuong-2',
    lessonId: 'bai-9',
    level: 'van_dung',
    content: 'Phân tích đa thức $x^4 - 2x^3 + x^2$ thành nhân tử:',
    options: [
      '$x^2(x - 1)^2$',
      '$x^2(x + 1)^2$',
      '$x(x - 1)^2$',
      '$(x^2 - x)^2$'
    ],
    correctAnswer: 0,
    explanation: '$x^4 - 2x^3 + x^2 = x^2(x^2 - 2x + 1) = x^2(x - 1)^2$.'
  },
  {
    id: 'q2-25',
    chapterId: 'chuong-2',
    lessonId: 'bai-6',
    level: 'thong_hieu',
    content: 'Tính nhanh giá trị của biểu thức $P = x^2 + \\frac{1}{2}x + \\frac{1}{16}$ tại $x = 99,75$:',
    options: [
      '$10000$',
      '$1000$',
      '$9975$',
      '$100$'
    ],
    correctAnswer: 0,
    explanation: '$P = x^2 + 2 \\cdot x \\cdot \\frac{1}{4} + \\left(\\frac{1}{4}\\right)^2 = \\left(x + \\frac{1}{4}\\right)^2 = (x + 0,25)^2$.\nTại $x = 99,75$: $P = (99,75 + 0,25)^2 = 100^2 = 10000$.'
  },
  {
    id: 'q3-20',
    chapterId: 'chuong-3',
    lessonId: 'luyen-tap-c3',
    level: 'nhan_biet',
    content: 'Khẳng định nào sau đây là **đúng** về các góc của một tứ giác?',
    options: [
      'Nếu tứ giác có 3 góc nhọn thì góc còn lại phải là góc tù',
      'Không có tứ giác nào mà không có góc tù',
      'Nếu tứ giác có 2 góc tù thì 2 góc còn lại phải là góc nhọn',
      'Không có tứ giác nào có 3 góc tù'
    ],
    correctAnswer: 0,
    explanation: 'Tổng 4 góc là $360^\\circ$. Nếu có 3 góc nhọn (mỗi góc $< 90^\\circ$) thì tổng 3 góc $< 270^\\circ$, suy ra góc thứ tư lớn hơn $360^\\circ - 270^\\circ = 90^\\circ$ (là góc tù).'
  },
  {
    id: 'q3-21',
    chapterId: 'chuong-3',
    lessonId: 'luyen-tap-c3',
    level: 'thong_hieu',
    content: 'Khẳng định nào sau đây là **sai**?',
    options: [
      'Tứ giác có hai đường chéo bằng nhau là hình bình hành',
      'Tứ giác có ba góc vuông là hình chữ nhật',
      'Hình thang có hai đường chéo bằng nhau là hình thang cân',
      'Hình chữ nhật có hai đường chéo vuông góc là hình vuông'
    ],
    correctAnswer: 0,
    explanation: 'Tứ giác có hai đường chéo bằng nhau chưa chắc là hình bình hành (ví dụ: hình thang cân hoặc tứ giác bất kì có 2 đường chéo bằng nhau). Do đó khẳng định A là sai.'
  },
  {
    id: 'q3-22',
    chapterId: 'chuong-3',
    lessonId: 'bai-13',
    level: 'thong_hieu',
    content: 'Tứ giác có hai đường chéo cắt nhau tại trung điểm của mỗi đường và bằng nhau là hình gì?',
    options: [
      'Hình chữ nhật',
      'Hình thoi',
      'Hình thang cân',
      'Hình vuông'
    ],
    correctAnswer: 0,
    explanation: 'Tứ giác có hai đường chéo cắt nhau tại trung điểm mỗi đường là hình bình hành. Hình bình hành có hai đường chéo bằng nhau là hình chữ nhật.'
  },
  {
    id: 'q3-23',
    chapterId: 'chuong-3',
    lessonId: 'bai-14',
    level: 'thong_hieu',
    content: 'Hình bình hành có hai đường chéo vuông góc với nhau là hình gì?',
    options: [
      'Hình thoi',
      'Hình chữ nhật',
      'Hình thang cân',
      'Hình bình hành thường'
    ],
    correctAnswer: 0,
    explanation: 'Dấu hiệu nhận biết: Hình bình hành có hai đường chéo vuông góc với nhau là hình thoi.'
  },
  {
    id: 'q4-15',
    chapterId: 'chuong-4',
    lessonId: 'luyen-tap-c4',
    level: 'nhan_biet',
    content: 'Cho tam giác $ABC$, gọi $H$ và $K$ lần lượt là trung điểm của $AC$ và $BC$. Biết $HK = 3,5\\text{ cm}$. Độ dài cạnh $AB$ bằng:',
    options: [
      '$7\\text{ cm}$',
      '$3,5\\text{ cm}$',
      '$10\\text{ cm}$',
      '$14\\text{ cm}$'
    ],
    correctAnswer: 0,
    explanation: '$HK$ là đường trung bình của $\\Delta ABC$ ứng với cạnh $AB$, do đó $AB = 2HK = 2 \\cdot 3,5 = 7\\text{ cm}$.'
  },
  {
    id: 'q4-16',
    chapterId: 'chuong-4',
    lessonId: 'luyen-tap-c4',
    level: 'thong_hieu',
    content: 'Cho tam giác $ABC$ có chu vi là $32\\text{ cm}$. Gọi $M, N, P$ lần lượt là trung điểm của các cạnh $AB, AC, BC$. Chu vi của tam giác $MNP$ là:',
    options: [
      '$16\\text{ cm}$',
      '$8\\text{ cm}$',
      '$64\\text{ cm}$',
      '$30\\text{ cm}$'
    ],
    correctAnswer: 0,
    explanation: 'Mỗi cạnh của $\\Delta MNP$ là một đường trung bình của $\\Delta ABC$, nên bằng một nửa cạnh tương ứng. Do đó chu vi $\\Delta MNP = \\frac{1}{2} \\cdot 32 = 16\\text{ cm}$.'
  },
  {
    id: 'q4-17',
    chapterId: 'chuong-4',
    lessonId: 'luyen-tap-c4',
    level: 'van_dung',
    content: 'Cho $\\Delta ABC$ cân tại $A$ có $AB = 15\\text{ cm}, BC = 10\\text{ cm}$. Đường phân giác của góc $B$ cắt $AC$ tại $D$. Độ dài đoạn thẳng $AD$ là:',
    options: [
      '$9\\text{ cm}$',
      '$6\\text{ cm}$',
      '$7,5\\text{ cm}$',
      '$12\\text{ cm}$'
    ],
    correctAnswer: 0,
    explanation: 'Vì $\\Delta ABC$ cân tại $A$ nên $AC = AB = 15\\text{ cm}$.\nTheo tính chất đường phân giác trong $\\Delta ABC$:\n$\\frac{AD}{DC} = \\frac{BA}{BC} = \\frac{15}{10} = \\frac{3}{2} \\Rightarrow \\frac{AD}{AD + DC} = \\frac{3}{3 + 2} \\Rightarrow \\frac{AD}{AC} = \\frac{3}{5}$.\nVậy $AD = \\frac{3}{5} \\cdot 15 = 9\\text{ cm}$.'
  },
  {
    id: 'q5-13',
    chapterId: 'chuong-5',
    lessonId: 'luyen-tap-c5',
    level: 'nhan_biet',
    content: 'Dữ liệu nào sau đây là **số liệu liên tục**?',
    options: [
      'Cân nặng của 200 con cá chép sau 6 tháng nuôi',
      'Tên các vận động viên Việt Nam tham dự SEA Games 31',
      'Kết quả đánh giá hiệu quả chương trình dạy học trên truyền hình (Tốt, Khá, Trung bình)',
      'Số người bị mắc Covid-19 trong gia đình các bạn trong lớp'
    ],
    correctAnswer: 0,
    explanation: 'Cân nặng là đại lượng đo lường vật lí, có thể nhận giá trị bất kì trong một khoảng, do đó là số liệu liên tục. Tên là dữ liệu định tính; xếp loại là dữ liệu định tính có thứ tự; số người là số liệu rời rạc.'
  },
  {
    id: 'q5-14',
    chapterId: 'chuong-5',
    lessonId: 'luyen-tap-c5',
    level: 'nhan_biet',
    content: 'Bạn An đứng từ xa và ghi lại số bạn học sinh sang đường sử dụng cầu vượt khi tan trường. Phương pháp thu thập dữ liệu của An là:',
    options: [
      'Quan sát',
      'Từ nguồn có sẵn',
      'Lập bảng hỏi',
      'Phỏng vấn'
    ],
    correctAnswer: 0,
    explanation: 'An đứng từ xa trực tiếp nhìn và đếm, đây là phương pháp thu thập dữ liệu trực tiếp thông qua quan sát.'
  },
  {
    id: 'q5-15',
    chapterId: 'chuong-5',
    lessonId: 'luyen-tap-c5',
    level: 'thong_hieu',
    content: 'Để biểu diễn sự thay đổi của một đại lượng theo thời gian, ta dùng loại biểu đồ nào sau đây?',
    options: [
      'Biểu đồ đoạn thẳng',
      'Biểu đồ hình quạt tròn',
      'Biểu đồ tranh',
      'Biểu đồ cột kép'
    ],
    correctAnswer: 0,
    explanation: 'Biểu đồ đoạn thẳng là công cụ trực quan và chuẩn mực nhất để mô tả sự biến thiên của một đại lượng theo các mốc thời gian liên tục.'
  },
  {
    id: 'q1-28',
    chapterId: 'chuong-1',
    lessonId: 'bai-2',
    level: 'nhan_biet',
    content: 'Hạng tử có bậc cao nhất của đa thức $A = 5x^2 - 2x^3y + 7x^3y^2 - 118$ là:',
    options: [
      '$7x^3y^2$ (bậc 5)',
      '$-2x^3y$ (bậc 4)',
      '$5x^2$ (bậc 2)',
      '$-118$ (bậc 0)'
    ],
    correctAnswer: 0,
    explanation: 'Bậc của $7x^3y^2$ là $3 + 2 = 5$; của $-2x^3y$ là $3 + 1 = 4$; của $5x^2$ là 2. Do đó hạng tử có bậc cao nhất là $7x^3y^2$ với bậc 5.'
  },
  {
    id: 'q2-26',
    chapterId: 'chuong-2',
    lessonId: 'bai-9',
    level: 'thong_hieu',
    content: 'Phân tích đa thức $x^3 - x$ thành nhân tử triệt để nhất:',
    options: [
      '$x(x - 1)(x + 1)$',
      '$x(x^2 - 1)$',
      '$(x^2 - x)(x + 1)$',
      '$x(x - 1)^2$'
    ],
    correctAnswer: 0,
    explanation: 'Đầu tiên đặt nhân tử chung: $x^3 - x = x(x^2 - 1)$. Tiếp tục áp dụng hằng đẳng thức hiệu hai bình phương cho $x^2 - 1 = (x - 1)(x + 1)$, ta được dạng triệt để nhất là $x(x - 1)(x + 1)$.'
  },
  {
    id: 'q3-24',
    chapterId: 'chuong-3',
    lessonId: 'bai-11',
    level: 'van_dung',
    content: 'Cho hình thang cân $ABCD$ ($AB // CD$) có $AB = AD$. Biết $\\widehat{ABD} = 30^\\circ$. Số đo các góc của hình thang đó là:',
    options: [
      '$\\widehat{A} = \\widehat{B} = 120^\\circ; \\widehat{C} = \\widehat{D} = 60^\\circ$',
      '$\\widehat{A} = \\widehat{B} = 110^\\circ; \\widehat{C} = \\widehat{D} = 70^\\circ$',
      '$\\widehat{A} = \\widehat{B} = 100^\\circ; \\widehat{C} = \\widehat{D} = 80^\\circ$',
      '$\\widehat{A} = 130^\\circ; \\widehat{D} = 50^\\circ$'
    ],
    correctAnswer: 0,
    explanation: 'Tam giác $ABD$ cân tại $A$ ($AB = AD$) nên $\\widehat{ADB} = \\widehat{ABD} = 30^\\circ$.\nSuy ra $\\widehat{A} = 180^\\circ - (30^\\circ + 30^\\circ) = 120^\\circ$.\nVì $ABCD$ là hình thang cân nên $\\widehat{B} = \\widehat{A} = 120^\\circ$ và $\\widehat{C} = \\widehat{D} = 180^\\circ - 120^\\circ = 60^\\circ$.'
  },
  {
    id: 'q4-18',
    chapterId: 'chuong-4',
    lessonId: 'bai-15',
    level: 'thong_hieu',
    content: 'Quan sát $\\Delta DEF$, có điểm $M \\in DE, N \\in DF$ sao cho $DM = 2, ME = 4, DN = 2,5, NF = 5$. Kết luận nào sau đây đúng?',
    options: [
      '$MN // EF$ theo định lí Thalès đảo',
      '$MN \\perp EF$',
      '$MN = \\frac{1}{3}EF$',
      '$MN$ cắt $EF$'
    ],
    correctAnswer: 0,
    explanation: 'Ta có $\\frac{DM}{ME} = \\frac{2}{4} = \\frac{1}{2}$ và $\\frac{DN}{NF} = \\frac{2,5}{5} = \\frac{1}{2}$.\nVì $\\frac{DM}{ME} = \\frac{DN}{NF} = \\frac{1}{2}$ nên theo định lí Thalès đảo, đường thẳng $MN$ song song với $EF$.'
  },
  {
    id: 'q1-29',
    chapterId: 'chuong-1',
    lessonId: 'bai-1',
    level: 'van_dung',
    content: 'Biểu thức nào sau đây **không phải** là đơn thức?',
    options: [
      '$\\frac{3}{x} + y^2$',
      '$(3 - \\sqrt{2})x^2y$',
      '$-4$',
      '$\\frac{5}{9}xyz$'
    ],
    correctAnswer: 0,
    explanation: 'Biểu thức $\\frac{3}{x} + y^2$ chứa biến $x$ ở dưới mẫu và chứa phép cộng nên không phải là đơn thức. Trong khi $(3-\\sqrt{2})x^2y$ có hệ số là số vô tỉ $(3-\\sqrt{2})$ vẫn là đơn thức hợp lệ.'
  },
  {
    id: 'q1-30',
    chapterId: 'chuong-1',
    lessonId: 'bai-5',
    level: 'van_dung',
    content: 'Cho đa thức $A = 9xy^4 - 12x^2y^3 + 6x^3y^2$. Đơn thức nào sau đây mà $A$ **không chia hết**?',
    options: [
      '$3x^2y$',
      '$-3xy^2$',
      '$xy$',
      '$2y^2$'
    ],
    correctAnswer: 0,
    explanation: 'Hạng tử đầu tiên $9xy^4$ có số mũ của biến $x$ là 1, nhỏ hơn số mũ 2 của $x$ trong đơn thức $3x^2y$. Do đó đa thức $A$ không chia hết cho $3x^2y$.'
  },
  {
    id: 'q2-27',
    chapterId: 'chuong-2',
    lessonId: 'bai-7',
    level: 'van_dung',
    content: 'Giá trị của biểu thức $x^3 + 9x^2 + 27x + 27$ tại $x = 7$ bằng:',
    options: [
      '$1000$',
      '$729$',
      '$1331$',
      '$512$'
    ],
    correctAnswer: 0,
    explanation: 'Ta nhận thấy $x^3 + 9x^2 + 27x + 27 = x^3 + 3 \\cdot x^2 \\cdot 3 + 3 \\cdot x \\cdot 3^2 + 3^3 = (x + 3)^3$.\nTại $x = 7$, giá trị biểu thức là: $(7 + 3)^3 = 10^3 = 1000$.'
  },
  {
    id: 'q2-28',
    chapterId: 'chuong-2',
    lessonId: 'bai-8',
    level: 'van_dung',
    content: 'Tính nhanh giá trị của biểu thức $B = 27 - 54x + 36x^2 - 8x^3$ tại $x = 6,5$:',
    options: [
      '$-1000$',
      '$1000$',
      '$-500$',
      '$8$'
    ],
    correctAnswer: 0,
    explanation: '$B = 3^3 - 3 \\cdot 3^2 \\cdot (2x) + 3 \\cdot 3 \\cdot (2x)^2 - (2x)^3 = (3 - 2x)^3$.\nTại $x = 6,5$: $3 - 2(6,5) = 3 - 13 = -10$.\nVậy $B = (-10)^3 = -1000$.'
  },
  {
    id: 'q2-29',
    chapterId: 'chuong-2',
    lessonId: 'bai-6',
    level: 'thong_hieu',
    content: 'Biết $a + b = 4$ và $ab = 3$. Giá trị của $a^3 + b^3$ là:',
    options: [
      '28',
      '64',
      '52',
      '37'
    ],
    correctAnswer: 0,
    explanation: 'Ta có công thức biến đổi: $a^3 + b^3 = (a + b)^3 - 3ab(a + b)$.\nThay số: $4^3 - 3(3)(4) = 64 - 36 = 28$.'
  },
  {
    id: 'q3-25',
    chapterId: 'chuong-3',
    lessonId: 'bai-10',
    level: 'thong_hieu',
    content: 'Tứ giác $ABCD$ có $\\widehat{A} = 70^\\circ, \\widehat{B} = 80^\\circ$. Tổng số đo của hai góc ngoài tại đỉnh $C$ và đỉnh $D$ bằng:',
    options: [
      '$150^\\circ$',
      '$210^\\circ$',
      '$180^\\circ$',
      '$120^\\circ$'
    ],
    correctAnswer: 0,
    explanation: 'Tổng hai góc trong $\\widehat{C} + \\widehat{D} = 360^\\circ - (70^\\circ + 80^\\circ) = 210^\\circ$.\nMỗi góc ngoài bù với góc trong kề nó, nên tổng hai góc ngoài tại $C$ và $D$ bằng $(180^\\circ - \\widehat{C}) + (180^\\circ - \\widehat{D}) = 360^\\circ - (\\widehat{C} + \\widehat{D}) = 360^\\circ - 210^\\circ = 150^\\circ$.'
  },
  {
    id: 'q3-26',
    chapterId: 'chuong-3',
    lessonId: 'bai-12',
    level: 'van_dung',
    content: 'Cho hình bình hành $ABCD$, hai đường chéo $AC$ và $BD$ cắt nhau tại $O$. Một đường thẳng đi qua $O$ cắt các cạnh $AB, CD$ lần lượt tại $M$ và $N$. Khi đó tứ giác $MBND$ là:',
    options: [
      'Hình bình hành',
      'Hình thoi',
      'Hình chữ nhật',
      'Hình thang thông thường'
    ],
    correctAnswer: 0,
    explanation: 'Ta dễ dàng chứng minh $\\Delta OAM = \\Delta OCN$ (g-c-g) $\\Rightarrow OM = ON$.\nDo đó tứ giác $MBND$ có hai đường chéo $MN$ và $BD$ cắt nhau tại trung điểm $O$ của mỗi đường, nên $MBND$ là hình bình hành.'
  },
  {
    id: 'q3-27',
    chapterId: 'chuong-3',
    lessonId: 'bai-14',
    level: 'van_dung',
    content: 'Cho tam giác $ABC$ vuông cân tại $A$. Trên cạnh huyền $BC$ lấy hai điểm $D, E$ sao cho $BD = DE = EC$. Qua $D, E$ kẻ các đường thẳng vuông góc với $BC$, cắt $AB, AC$ lần lượt tại $G, F$. Tứ giác $DEFG$ là hình gì?',
    options: [
      'Hình vuông',
      'Hình chữ nhật không phải hình vuông',
      'Hình thoi',
      'Hình thang cân'
    ],
    correctAnswer: 0,
    explanation: 'Tam giác $BGD$ vuông tại $D$ có $\\widehat{B} = 45^\\circ$ nên $\\Delta BGD$ vuông cân tại $D \\Rightarrow GD = BD = DE$.\nTứ giác $DEFG$ có $GD // EF$ (cùng $\\perp BC$) và $GD = EF = DE$, có $\\widehat{GDE} = 90^\\circ$ và các cạnh bằng nhau nên $DEFG$ là hình vuông.'
  },
  {
    id: 'q4-19',
    chapterId: 'chuong-4',
    lessonId: 'bai-16',
    level: 'thong_hieu',
    content: 'Cho tam giác $ABC$ có trọng tâm $G$. Gọi $M$ là trung điểm $BC$. Tỉ số $\\frac{AG}{AM}$ bằng:',
    options: [
      '$\\frac{2}{3}$',
      '$\\frac{1}{2}$',
      '$\\frac{1}{3}$',
      '$\\frac{3}{2}$'
    ],
    correctAnswer: 0,
    explanation: 'Theo tính chất ba đường trung tuyến của tam giác: Trọng tâm $G$ cách mỗi đỉnh một khoảng bằng $\\frac{2}{3}$ độ dài đường trung tuyến đi qua đỉnh đó: $AG = \\frac{2}{3}AM$.'
  },
  {
    id: 'q4-20',
    chapterId: 'chuong-4',
    lessonId: 'bai-17',
    level: 'van_dung',
    content: 'Cho $\\Delta ABC$ có $AB = 12\\text{ cm}, AC = 20\\text{ cm}, BC = 28\\text{ cm}$. Kẻ đường phân giác ngoài của góc $A$ cắt đường thẳng $BC$ tại điểm $D$. Tỉ số $\\frac{DB}{DC}$ bằng:',
    options: [
      '$\\frac{3}{5}$',
      '$\\frac{5}{3}$',
      '$\\frac{3}{7}$',
      '$\\frac{5}{7}$'
    ],
    correctAnswer: 0,
    explanation: 'Tính chất đường phân giác ngoài cũng tương tự đường phân giác trong: $\\frac{DB}{DC} = \\frac{AB}{AC} = \\frac{12}{20} = \\frac{3}{5}$.'
  },
  {
    id: 'q5-17',
    chapterId: 'chuong-5',
    lessonId: 'bai-18',
    level: 'nhan_biet',
    content: 'Dữ liệu nào sau đây là **dữ liệu không là số (định tính), không thể sắp thứ tự**?',
    options: [
      'Tên các tỉnh, thành phố trực thuộc Trung ương của Việt Nam',
      'Kích cỡ áo: S, M, L, XL',
      'Mức độ hài lòng: Rất hài lòng, Hài lòng, Không hài lòng',
      'Số lượng huy chương vàng'
    ],
    correctAnswer: 0,
    explanation: 'Tên các tỉnh, thành phố là từ ngữ danh từ riêng không có thứ bậc hơn kém, nên thuộc nhóm "dữ liệu không là số, không thể sắp thứ tự".'
  },
  {
    id: 'q5-18',
    chapterId: 'chuong-5',
    lessonId: 'bai-20',
    level: 'van_dung',
    content: 'Dự án "Phân tích đặc điểm khí hậu Việt Nam" trong SGK Toán 8 yêu cầu học sinh thu thập nhiệt độ trung bình 12 tháng tại Hà Nội và TP. Hồ Chí Minh. Để so sánh trực quan nhiệt độ từng tháng của 2 thành phố trên cùng một hình vẽ, ta nên dùng:',
    options: [
      'Biểu đồ đoạn thẳng kép (gồm 2 đường gấp khúc hai màu)',
      'Biểu đồ quạt tròn',
      'Biểu đồ tranh',
      'Biểu đồ cột đơn'
    ],
    correctAnswer: 0,
    explanation: 'SGK Toán 8 Hoạt động trải nghiệm hướng dẫn: Dùng biểu đồ đoạn thẳng kép (2 đường với hai màu khác nhau thể hiện Hà Nội và TP. Hồ Chí Minh) trên cùng trục ngang 12 tháng để dễ dàng đối chiếu sự chênh lệch và xu thế nhiệt độ giữa 2 miền.'
  },
  {
    id: 'q1-31',
    chapterId: 'chuong-1',
    lessonId: 'luyen-tap-c1',
    level: 'thong_hieu',
    content: 'Tính giá trị của đa thức $A = 3x^2y + 3xy^2 + x^3 + y^3$ tại $x = 19, y = 1$:',
    options: [
      '$8000$',
      '$400$',
      '$2000$',
      '$16000$'
    ],
    correctAnswer: 0,
    explanation: 'Biểu thức $A = x^3 + 3x^2y + 3xy^2 + y^3 = (x + y)^3$.\nTại $x = 19, y = 1$: $A = (19 + 1)^3 = 20^3 = 8000$.'
  },
  {
    id: 'q2-30',
    chapterId: 'chuong-2',
    lessonId: 'luyen-tap-c2',
    level: 'van_dung',
    content: 'Đa thức $x^2 - y^2 + 8x - 8y$ được phân tích thành nhân tử là:',
    options: [
      '$(x - y)(x + y + 8)$',
      '$(x + y)(x - y + 8)$',
      '$(x - y)(x + y - 8)$',
      '$(x - y)^2 + 8$'
    ],
    correctAnswer: 0,
    explanation: 'Nhóm: $(x^2 - y^2) + (8x - 8y) = (x - y)(x + y) + 8(x - y) = (x - y)(x + y + 8)$.'
  },
  {
    id: 'q3-28',
    chapterId: 'chuong-3',
    lessonId: 'bai-13',
    level: 'thong_hieu',
    content: 'Hai đường chéo của hình chữ nhật có tính chất nào sau đây?',
    options: [
      'Bằng nhau và cắt nhau tại trung điểm của mỗi đường',
      'Vuông góc với nhau và bằng nhau',
      'Là các đường phân giác của các góc',
      'Không bằng nhau nhưng vuông góc'
    ],
    correctAnswer: 0,
    explanation: 'Định lí: Trong hình chữ nhật, hai đường chéo bằng nhau và cắt nhau tại trung điểm của mỗi đường.'
  },
  {
    id: 'q4-21',
    chapterId: 'chuong-4',
    lessonId: 'bai-15',
    level: 'thong_hieu',
    content: 'Cho hình vẽ có $AB // CD // EF$. Biết các đoạn thẳng trên một cát tuyến tỉ lệ với nhau. Định lí này là mở rộng của:',
    options: [
      'Định lí Thalès về các đường thẳng song song cách đều',
      'Định lí Pythagore',
      'Định lí Euler',
      'Định lí Gauss'
    ],
    correctAnswer: 0,
    explanation: 'Các đường thẳng song song định ra trên hai cát tuyến bất kì những đoạn thẳng tương ứng tỉ lệ (Hệ quả mở rộng của Định lí Thalès).'
  },
  {
    id: 'q5-19',
    chapterId: 'chuong-5',
    lessonId: 'bai-19',
    level: 'thong_hieu',
    content: 'Một bảng thống kê ghi lại tỉ lệ phần trăm xếp loại rèn luyện của học sinh khối 8: Tốt ($50\\%$), Khá ($35\\%$), Đạt ($12\\%$), Chưa đạt ($3\\%$). Khi vẽ biểu đồ hình quạt tròn, góc ở tâm biểu diễn cho phần xếp loại Tốt là:',
    options: [
      '$180^\\circ$',
      '$90^\\circ$',
      '$120^\\circ$',
      '$150^\\circ$'
    ],
    correctAnswer: 0,
    explanation: 'Cả hình tròn tương ứng với $360^\\circ$ và $100\\%$.\nXếp loại Tốt chiếm $50\\%$ nên góc ở tâm là: $360^\\circ \\times 50\\% = 360^\\circ \\times 0,5 = 180^\\circ$ (nửa hình tròn).'
  },
  {
    id: 'q2-31',
    chapterId: 'chuong-2',
    lessonId: 'bai-6',
    level: 'van_dung',
    content: 'Chứng minh rằng với mọi số tự nhiên $n$, biểu thức $(n + 2)^2 - n^2$ luôn chia hết cho số nào?',
    options: [
      '4',
      '3',
      '5',
      '8'
    ],
    correctAnswer: 0,
    explanation: 'Áp dụng hằng đẳng thức hiệu hai bình phương:\n$(n + 2)^2 - n^2 = (n + 2 - n)(n + 2 + n) = 2(2n + 2) = 4(n + 1)$.\nVì $4(n + 1)$ có thừa số 4 nên luôn chia hết cho 4 với mọi $n \\in \\mathbb{N}$.'
  },
  {
    id: 'q3-29',
    chapterId: 'chuong-3',
    lessonId: 'bai-10',
    level: 'van_dung',
    content: 'Cho tứ giác $ABCD$. Gọi $O$ là giao điểm của hai đường chéo $AC$ và $BD$. Bất đẳng thức nào sau đây luôn đúng?',
    options: [
      '$\\frac{AB + BC + CD + DA}{2} < AC + BD < AB + BC + CD + DA$',
      '$AC + BD = AB + CD$',
      '$AC + BD > 2(AB + CD)$',
      '$AC + BD < \\frac{AB + BC + CD + DA}{2}$'
    ],
    correctAnswer: 0,
    explanation: 'Áp dụng bất đẳng thức tam giác cho các tam giác $OAB, OBC, OCD, ODA$ và $ABC, ADC, BCD, BAD$, ta chứng minh được tổng hai đường chéo lớn hơn nửa chu vi và nhỏ hơn chu vi tứ giác: $\\frac{P}{2} < AC + BD < P$.'
  },
  {
    id: 'q4-22',
    chapterId: 'chuong-4',
    lessonId: 'bai-16',
    level: 'van_dung',
    content: 'Cho tam giác $ABC$, các đường trung tuyến $BD$ và $CE$ cắt nhau tại $G$. Gọi $I, K$ lần lượt là trung điểm của $GB, GC$. Tứ giác $EDKI$ là hình gì?',
    options: [
      'Hình bình hành',
      'Hình chữ nhật',
      'Hình thoi',
      'Hình thang thông thường'
    ],
    correctAnswer: 0,
    explanation: '$ED$ là đường trung bình của $\\Delta ABC \\Rightarrow ED // BC$ và $ED = \\frac{1}{2}BC$.\n$IK$ là đường trung bình của $\\Delta GBC \\Rightarrow IK // BC$ và $IK = \\frac{1}{2}BC$.\nSuy ra $ED // IK$ và $ED = IK$. Vậy tứ giác $EDKI$ là hình bình hành.'
  }
];

export const QUESTION_BANK: Question[] = buildFullQuestionBank(BASE_QUESTION_BANK);



