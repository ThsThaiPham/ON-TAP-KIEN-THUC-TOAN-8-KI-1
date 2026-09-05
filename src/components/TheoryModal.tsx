import React, { useState } from 'react';
import { X, BookOpen, Layers, CheckCircle2, Sigma, Shapes, BarChart3 } from 'lucide-react';
import { MathRenderer } from './MathRenderer';

interface TheoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TheoryModal: React.FC<TheoryModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'hdt' | 'dathuc' | 'tugiac' | 'thales' | 'thongke'>('hdt');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Sổ tay Lý thuyết Trọng tâm Toán 8 (Kì I)
              </h2>
              <p className="text-xs text-slate-500">
                Bộ sách Kết nối tri thức với cuộc sống • Ths. Phạm Ngọc Thái
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 px-4 bg-white overflow-x-auto gap-1 text-xs sm:text-sm">
          <button
            onClick={() => setActiveTab('hdt')}
            className={`py-2.5 px-3 border-b-2 font-medium flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
              activeTab === 'hdt'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sigma className="w-4 h-4" />
            7 Hằng đẳng thức
          </button>
          <button
            onClick={() => setActiveTab('dathuc')}
            className={`py-2.5 px-3 border-b-2 font-medium flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
              activeTab === 'dathuc'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-4 h-4" />
            Đơn thức & Đa thức
          </button>
          <button
            onClick={() => setActiveTab('tugiac')}
            className={`py-2.5 px-3 border-b-2 font-medium flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
              activeTab === 'tugiac'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Shapes className="w-4 h-4" />
            Tứ giác đặc biệt
          </button>
          <button
            onClick={() => setActiveTab('thales')}
            className={`py-2.5 px-3 border-b-2 font-medium flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
              activeTab === 'thales'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            Định lí Thalès
          </button>
          <button
            onClick={() => setActiveTab('thongke')}
            className={`py-2.5 px-3 border-b-2 font-medium flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
              activeTab === 'thongke'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Dữ liệu & Biểu đồ
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 overflow-y-auto space-y-4 text-sm text-slate-700">
          {activeTab === 'hdt' && (
            <div className="space-y-4">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <h3 className="font-bold text-emerald-900 text-base mb-3 flex items-center gap-2">
                  <Sigma className="w-5 h-5 text-emerald-600" />
                  BẢNG BẢY HẰNG ĐẲNG THỨC ĐÁNG NHỚ
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-800">
                  <div className="bg-white p-3 rounded-lg border border-emerald-100 shadow-2xs">
                    <p className="text-xs text-slate-500 font-semibold uppercase">1. Bình phương của một tổng</p>
                    <p className="text-base font-semibold mt-1">
                      <MathRenderer text="$(A + B)^2 = A^2 + 2AB + B^2$" />
                    </p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-100 shadow-2xs">
                    <p className="text-xs text-slate-500 font-semibold uppercase">2. Bình phương của một hiệu</p>
                    <p className="text-base font-semibold mt-1">
                      <MathRenderer text="$(A - B)^2 = A^2 - 2AB + B^2$" />
                    </p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-100 shadow-2xs">
                    <p className="text-xs text-slate-500 font-semibold uppercase">3. Hiệu hai bình phương</p>
                    <p className="text-base font-semibold mt-1">
                      <MathRenderer text="$A^2 - B^2 = (A - B)(A + B)$" />
                    </p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-100 shadow-2xs">
                    <p className="text-xs text-slate-500 font-semibold uppercase">4. Lập phương của một tổng</p>
                    <p className="text-base font-semibold mt-1">
                      <MathRenderer text="$(A + B)^3 = A^3 + 3A^2B + 3AB^2 + B^3$" />
                    </p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-100 shadow-2xs">
                    <p className="text-xs text-slate-500 font-semibold uppercase">5. Lập phương của một hiệu</p>
                    <p className="text-base font-semibold mt-1">
                      <MathRenderer text="$(A - B)^3 = A^3 - 3A^2B + 3AB^2 - B^3$" />
                    </p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-100 shadow-2xs">
                    <p className="text-xs text-slate-500 font-semibold uppercase">6. Tổng hai lập phương</p>
                    <p className="text-base font-semibold mt-1">
                      <MathRenderer text="$A^3 + B^3 = (A + B)(A^2 - AB + B^2)$" />
                    </p>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-emerald-100 shadow-2xs md:col-span-2">
                    <p className="text-xs text-slate-500 font-semibold uppercase">7. Hiệu hai lập phương</p>
                    <p className="text-base font-semibold mt-1">
                      <MathRenderer text="$A^3 - B^3 = (A - B)(A^2 + AB + B^2)$" />
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <h4 className="font-bold text-slate-900 mb-2">3 Phương pháp phân tích đa thức thành nhân tử cơ bản:</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
                  <li><strong>Đặt nhân tử chung:</strong> <MathRenderer text="$A \\cdot B + A \\cdot C = A(B + C)$" /></li>
                  <li><strong>Dùng hằng đẳng thức:</strong> Đưa biểu thức về vế tích của 7 hằng đẳng thức đáng nhớ.</li>
                  <li><strong>Nhóm hạng tử:</strong> Nhóm hợp lí các hạng tử có nhân tử chung hoặc tạo ra hằng đẳng thức.</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'dathuc' && (
            <div className="space-y-3">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
                <h3 className="font-bold text-blue-900 mb-2">1. Đơn thức nhiều biến</h3>
                <p>• <strong>Đơn thức</strong> là biểu thức đại số chỉ gồm một số, hoặc một biến, hoặc có dạng tích giữa các số và biến.</p>
                <p className="mt-1">• <strong>Bậc của đơn thức:</strong> Tổng số mũ của tất cả các biến có trong đơn thức thu gọn (với hệ số khác 0). Số 0 là đơn thức không có bậc.</p>
                <p className="mt-1">• <strong>Đơn thức đồng dạng:</strong> Có hệ số khác 0 và có cùng phần biến.</p>
              </div>

              <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-xl">
                <h3 className="font-bold text-indigo-900 mb-2">2. Đa thức nhiều biến & Phép tính</h3>
                <p>• <strong>Đa thức</strong> là một tổng của những đơn thức. Mỗi đơn thức trong tổng gọi là một hạng tử.</p>
                <p className="mt-1">• <strong>Bậc của đa thức:</strong> Là bậc của hạng tử có bậc cao nhất trong dạng thu gọn của đa thức đó.</p>
                <p className="mt-1">• <strong>Phép nhân:</strong> <MathRenderer text="$A(B + C) = AB + AC$" />; <MathRenderer text="$(A + B)(C + D) = AC + AD + BC + BD$" />.</p>
                <p className="mt-1">• <strong>Phép chia hết cho đơn thức:</strong> Đa thức <MathRenderer text="$A$" /> chia hết cho đơn thức <MathRenderer text="$B$" /> khi mọi hạng tử của <MathRenderer text="$A$" /> đều chia hết cho <MathRenderer text="$B$" />.</p>
              </div>
            </div>
          )}

          {activeTab === 'tugiac' && (
            <div className="space-y-3">
              <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl">
                <h3 className="font-bold text-amber-900 mb-1">Tứ giác lồi & Tổng 4 góc</h3>
                <p>• Tổng bốn góc của một tứ giác luôn bằng <MathRenderer text="$360^\\circ$" />.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-2xs">
                  <h4 className="font-bold text-slate-900">Hình thang cân</h4>
                  <p className="text-xs text-slate-600 mt-1">• 2 góc kề một đáy bằng nhau.</p>
                  <p className="text-xs text-slate-600">• 2 cạnh bên bằng nhau; 2 đường chéo bằng nhau.</p>
                  <p className="text-xs text-indigo-600 font-medium mt-1">Dấu hiệu: Hình thang có 2 góc kề 1 đáy bằng nhau HOẶC 2 đường chéo bằng nhau.</p>
                </div>

                <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-2xs">
                  <h4 className="font-bold text-slate-900">Hình bình hành</h4>
                  <p className="text-xs text-slate-600 mt-1">• Các cạnh đối song song và bằng nhau.</p>
                  <p className="text-xs text-slate-600">• Các góc đối bằng nhau; 2 đường chéo cắt nhau tại trung điểm mỗi đường.</p>
                  <p className="text-xs text-indigo-600 font-medium mt-1">Dấu hiệu: Các cạnh đối song song / Các cạnh đối bằng nhau / 1 cặp cạnh đối song song & bằng nhau / 2 đường chéo cắt tại trung điểm.</p>
                </div>

                <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-2xs">
                  <h4 className="font-bold text-slate-900">Hình chữ nhật</h4>
                  <p className="text-xs text-slate-600 mt-1">• Tứ giác có 4 góc vuông.</p>
                  <p className="text-xs text-slate-600">• 2 đường chéo bằng nhau và cắt tại trung điểm mỗi đường.</p>
                  <p className="text-xs text-slate-600">• Trung tuyến ứng với cạnh huyền tam giác vuông bằng nửa cạnh huyền.</p>
                  <p className="text-xs text-indigo-600 font-medium mt-1">Dấu hiệu: Tứ giác có 3 góc vuông / Hình bình hành có 1 góc vuông hoặc 2 đường chéo bằng nhau.</p>
                </div>

                <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-2xs">
                  <h4 className="font-bold text-slate-900">Hình thoi & Hình vuông</h4>
                  <p className="text-xs text-slate-600 mt-1">• <strong>Hình thoi:</strong> 4 cạnh bằng nhau. Hai đường chéo vuông góc và là các tia phân giác.</p>
                  <p className="text-xs text-slate-600">• <strong>Hình vuông:</strong> Vừa là hình chữ nhật vừa là hình thoi (4 góc vuông và 4 cạnh bằng nhau).</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'thales' && (
            <div className="space-y-3">
              <div className="p-4 bg-teal-50 border border-teal-200 rounded-xl">
                <h3 className="font-bold text-teal-900 mb-2">Định lí Thalès trong tam giác</h3>
                <p>• <strong>Định lí thuận:</strong> Nếu một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì nó định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ.</p>
                <div className="bg-white p-2.5 rounded-lg border border-teal-100 my-2">
                  <MathRenderer text="$\\Delta ABC, B'C' // BC \\Rightarrow \\frac{AB'}{AB} = \\frac{AC'}{AC}; \\quad \\frac{AB'}{B'B} = \\frac{AC'}{C'C}$" />
                </div>
                <p>• <strong>Định lí đảo:</strong> Nếu một đường thẳng cắt hai cạnh tam giác và định ra trên hai cạnh này những đoạn thẳng tương ứng tỉ lệ thì nó song song với cạnh thứ ba.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3 bg-white border border-slate-200 rounded-xl">
                  <h4 className="font-bold text-slate-900">Đường trung bình của tam giác</h4>
                  <p className="text-xs text-slate-600 mt-1">Là đoạn nối trung điểm hai cạnh của tam giác.</p>
                  <p className="text-xs text-emerald-700 font-semibold mt-1">Tính chất: Song song với cạnh thứ ba và bằng nửa cạnh đó.</p>
                </div>
                <div className="p-3 bg-white border border-slate-200 rounded-xl">
                  <h4 className="font-bold text-slate-900">Tính chất đường phân giác</h4>
                  <p className="text-xs text-slate-600 mt-1">Đường phân giác góc <MathRenderer text="$A$" /> cắt <MathRenderer text="$BC$" /> tại <MathRenderer text="$D$" />:</p>
                  <p className="text-sm font-semibold text-indigo-700 mt-1">
                    <MathRenderer text="$\\frac{DB}{DC} = \\frac{AB}{AC}$" />
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'thongke' && (
            <div className="space-y-3">
              <div className="p-4 bg-violet-50 border border-violet-200 rounded-xl">
                <h3 className="font-bold text-violet-900 mb-2">Phân loại Dữ liệu</h3>
                <ul className="list-disc pl-5 space-y-1 text-slate-700 text-xs sm:text-sm">
                  <li><strong>Dữ liệu là số (Số liệu):</strong>
                    <ul className="list-circle pl-5 mt-1">
                      <li><strong>Số liệu rời rạc:</strong> Giá trị thu được từ phép đếm (số học sinh, số bàn thắng, số lỗi...).</li>
                      <li><strong>Số liệu liên tục:</strong> Giá trị thu được từ phép đo (chiều cao, cân nặng, nhiệt độ, diện tích, thời gian...).</li>
                    </ul>
                  </li>
                  <li className="mt-2"><strong>Dữ liệu không là số:</strong>
                    <ul className="list-circle pl-5 mt-1">
                      <li><strong>Có thể sắp thứ tự:</strong> Xếp loại học lực (Giỏi, Khá, Đạt), size áo (S, M, L)...</li>
                      <li><strong>Không thể sắp thứ tự:</strong> Tên các môn thể thao, quê quán, màu sắc yêu thích...</li>
                    </ul>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                <h3 className="font-bold text-slate-900 mb-2">Lựa chọn biểu đồ & Đọc phản biện</h3>
                <p className="text-xs text-slate-600">• <strong>Biểu đồ đoạn thẳng:</strong> Diễn biến thay đổi của đại lượng theo thời gian.</p>
                <p className="text-xs text-slate-600">• <strong>Biểu đồ quạt tròn:</strong> Tỉ lệ phần trăm các thành phần trong toàn thể (tổng = 100%).</p>
                <p className="text-xs text-slate-600">• <strong>Biểu đồ cột kép:</strong> So sánh hai tập dữ liệu cùng loại ở từng thời điểm.</p>
                <p className="text-xs text-rose-700 font-semibold mt-2">• ⚠️ Lưu ý bẫy hiểu nhầm: Biểu đồ cột có trục tung không bắt đầu từ 0 sẽ gây hiểu nhầm về tỉ lệ chênh lệch!</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-200 bg-slate-50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs sm:text-sm rounded-lg transition-colors cursor-pointer"
          >
            Đã hiểu, đóng lại
          </button>
        </div>
      </div>
    </div>
  );
};
