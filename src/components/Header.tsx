import React from 'react';
import { BookOpen, Award, History, GraduationCap, RotateCcw } from 'lucide-react';

interface HeaderProps {
  onOpenTheory: () => void;
  onOpenHistory: () => void;
  onResetQuiz?: () => void;
  isQuizActive?: boolean;
  historyCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenTheory,
  onOpenHistory,
  onResetQuiz,
  isQuizActive = false,
  historyCount = 0,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Title & Author */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-600 via-teal-600 to-amber-500 text-white flex items-center justify-center shadow-md shadow-emerald-100 shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight leading-snug">
                ÔN TẬP KIẾN THỨC TOÁN 8 KÌ I
              </h1>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-300">
                KNTT
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 flex items-center gap-1.5 font-medium">
              <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>Tác giả:</span>
              <strong className="text-amber-800 font-bold">Thầy giáo Ths. Phạm Ngọc Thái</strong>
            </p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            type="button"
            onClick={onOpenTheory}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors cursor-pointer"
            title="Xem tóm tắt lý thuyết 5 chương kì I"
          >
            <BookOpen className="w-4 h-4 text-emerald-600" />
            <span className="hidden md:inline">Lý thuyết</span> trọng tâm
          </button>

          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors cursor-pointer"
            title="Xem lại lịch sử làm bài và tải file Excel điểm số học sinh"
          >
            <History className="w-4 h-4 text-amber-600" />
            <span className="hidden sm:inline">Lịch sử</span>
            <span>bài làm</span>
            {historyCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-extrabold bg-amber-600 text-white shadow-xs">
                {historyCount}
              </span>
            )}
          </button>

          {isQuizActive && onResetQuiz && (
            <button
              type="button"
              onClick={onResetQuiz}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors cursor-pointer"
              title="Thoát và cấu hình đề ôn tập mới"
            >
              <RotateCcw className="w-4 h-4 text-rose-600" />
              <span>Tạo đề mới</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
