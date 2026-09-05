import React, { useState, useMemo } from 'react';
import {
  X,
  History,
  Trash2,
  Calendar,
  Award,
  ArrowRight,
  FileSpreadsheet,
  Search,
  Filter,
  Download,
  CheckCircle2,
  AlertCircle,
  Clock,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import { QuizResult } from '../types';
import { getRankDetails } from './CertificateCard';
import { exportQuizHistoryToExcel, exportSingleResultToExcel } from '../utils/excelExport';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: QuizResult[];
  onSelectResult: (result: QuizResult) => void;
  onClearHistory: () => void;
  onDeleteResult?: (id: string) => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({
  isOpen,
  onClose,
  history,
  onSelectResult,
  onClearHistory,
  onDeleteResult,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedRank, setSelectedRank] = useState('all');

  // List of unique classes present in history
  const uniqueClasses = useMemo(() => {
    const classes = new Set<string>();
    history.forEach(item => {
      if (item.student.grade) {
        classes.add(item.student.grade.trim());
      }
    });
    return Array.from(classes).sort();
  }, [history]);

  // Filtered history list
  const filteredHistory = useMemo(() => {
    return history.filter(item => {
      // 1. Search name
      const name = (item.student.name || '').toLowerCase();
      const query = searchTerm.trim().toLowerCase();
      const matchesSearch = query === '' || name.includes(query);

      // 2. Class filter
      const matchesClass =
        selectedClass === 'all' ||
        (item.student.grade || '').trim().toLowerCase() === selectedClass.toLowerCase();

      // 3. Rank filter
      const correctCount = item.questions.filter(
        q => item.userAnswers[q.id] === q.correctAnswer
      ).length;
      const accuracy = item.totalQuestions > 0 ? Math.round((correctCount / item.totalQuestions) * 100) : 0;
      const rank = getRankDetails(accuracy).rank;
      const matchesRank = selectedRank === 'all' || rank === selectedRank;

      return matchesSearch && matchesClass && matchesRank;
    });
  }, [history, searchTerm, selectedClass, selectedRank]);

  // Overview statistics
  const stats = useMemo(() => {
    if (history.length === 0) {
      return { total: 0, avgScore: 0, excellentCount: 0, goodCount: 0, passCount: 0 };
    }
    const total = history.length;
    const avgScore = Number(
      (history.reduce((sum, h) => sum + (h.score || 0), 0) / total).toFixed(1)
    );
    let excellentCount = 0;
    let goodCount = 0;
    let passCount = 0;

    history.forEach(h => {
      const correct = h.questions.filter(q => h.userAnswers[q.id] === q.correctAnswer).length;
      const acc = h.totalQuestions > 0 ? (correct / h.totalQuestions) * 100 : 0;
      if (acc >= 90) excellentCount++;
      else if (acc >= 80) goodCount++;
      else if (acc >= 50) passCount++;
    });

    return { total, avgScore, excellentCount, goodCount, passCount };
  }, [history]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden border border-slate-200">
        {/* Top Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-center shadow-xs shrink-0">
              <History className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                  Lịch sử Làm bài & Bảng điểm Học sinh
                </h2>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  {history.length} bài
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Lưu trữ bài làm trên ứng dụng • Hỗ trợ xuất file Excel (.xlsx) chuẩn Giáo dục
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            {/* Main Export to Excel Button */}
            <button
              type="button"
              onClick={() => exportQuizHistoryToExcel(filteredHistory.length > 0 ? filteredHistory : history)}
              disabled={history.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              title="Tải về file Excel (.xlsx) danh sách học sinh và điểm số"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Xuất file Excel (.xlsx)</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer"
              title="Đóng cửa sổ"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Quick Stats Overview Banner */}
        {history.length > 0 && (
          <div className="px-5 py-3 bg-gradient-to-r from-emerald-50/70 via-slate-50 to-amber-50/50 border-b border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 text-center">
            <div className="bg-white/90 border border-slate-200/80 p-2 rounded-xl">
              <span className="block text-[11px] font-semibold text-slate-500">Tổng số bài nộp</span>
              <span className="text-base sm:text-lg font-black text-slate-800">{stats.total} bài</span>
            </div>
            <div className="bg-white/90 border border-slate-200/80 p-2 rounded-xl">
              <span className="block text-[11px] font-semibold text-slate-500">Điểm trung bình</span>
              <span className="text-base sm:text-lg font-black text-emerald-700">{stats.avgScore} <span className="text-xs font-normal text-slate-400">/ 10</span></span>
            </div>
            <div className="bg-white/90 border border-slate-200/80 p-2 rounded-xl">
              <span className="block text-[11px] font-semibold text-slate-500">Xuất sắc (≥90%)</span>
              <span className="text-base sm:text-lg font-black text-amber-600">{stats.excellentCount} bài</span>
            </div>
            <div className="bg-white/90 border border-slate-200/80 p-2 rounded-xl">
              <span className="block text-[11px] font-semibold text-slate-500">Giỏi (80% - &lt;90%)</span>
              <span className="text-base sm:text-lg font-black text-teal-600">{stats.goodCount} bài</span>
            </div>
          </div>
        )}

        {/* Search and Filters Bar */}
        {history.length > 0 && (
          <div className="p-3 sm:p-4 border-b border-slate-200 bg-white flex flex-col sm:flex-row gap-2.5 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Tìm tên học sinh..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-hidden focus:border-emerald-500 bg-slate-50 focus:bg-white transition-colors"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Filter Dropdowns */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-end flex-wrap">
              {/* Class Filter */}
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-slate-500 font-medium hidden sm:inline">Lớp:</span>
                <select
                  value={selectedClass}
                  onChange={e => setSelectedClass(e.target.value)}
                  className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-slate-50 text-slate-700 focus:outline-hidden focus:border-emerald-500 cursor-pointer"
                >
                  <option value="all">Tất cả các lớp</option>
                  {uniqueClasses.map(cls => (
                    <option key={cls} value={cls}>
                      Lớp {cls}
                    </option>
                  ))}
                </select>
              </div>

              {/* Rank Filter */}
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-slate-500 font-medium hidden sm:inline">Xếp loại:</span>
                <select
                  value={selectedRank}
                  onChange={e => setSelectedRank(e.target.value)}
                  className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-slate-50 text-slate-700 focus:outline-hidden focus:border-emerald-500 cursor-pointer"
                >
                  <option value="all">Tất cả xếp loại</option>
                  <option value="Xuất sắc">Xuất sắc</option>
                  <option value="Giỏi">Giỏi</option>
                  <option value="Khá">Khá</option>
                  <option value="Đạt">Đạt</option>
                  <option value="Chưa đạt">Chưa đạt</option>
                </select>
              </div>

              {(searchTerm || selectedClass !== 'all' || selectedRank !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedClass('all');
                    setSelectedRank('all');
                  }}
                  className="text-xs text-rose-600 hover:text-rose-700 font-medium underline ml-1 cursor-pointer"
                >
                  Đặt lại lọc
                </button>
              )}
            </div>
          </div>
        )}

        {/* Content List Area */}
        <div className="p-3 sm:p-5 overflow-y-auto flex-1 space-y-2.5 bg-slate-50/50">
          {history.length === 0 ? (
            <div className="py-16 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mb-3">
                <FileSpreadsheet className="w-8 h-8" />
              </div>
              <p className="text-base font-bold text-slate-800">Chưa có bài làm nào được lưu lại</p>
              <p className="text-xs text-slate-500 mt-1.5 max-w-sm mx-auto leading-relaxed">
                Khi học sinh hoàn thành bài kiểm tra và nhấn &quot;Nộp bài&quot;, kết quả và thông tin chi tiết sẽ tự động được lưu vào đây để Thầy/Cô quản lý và tải file Excel.
              </p>
            </div>
          ) : filteredHistory.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-semibold text-slate-700">Không tìm thấy bài làm nào phù hợp</p>
              <p className="text-xs text-slate-400 mt-1">
                Thử thay đổi từ khóa tìm kiếm hoặc điều chỉnh bộ lọc lớp / xếp loại.
              </p>
            </div>
          ) : (
            filteredHistory.map((item, index) => {
              const rawDate = item.date || (item as any).completedAt || Date.now();
              const dateObj = new Date(rawDate);
              const dateStr = !isNaN(dateObj.getTime())
                ? dateObj.toLocaleString('vi-VN', {
                    hour: '2-digit',
                    minute: '2-digit',
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                  })
                : 'Thời gian thi';

              const correctCount = item.questions.filter(
                q => item.userAnswers[q.id] === q.correctAnswer
              ).length;
              const accuracyPercent =
                item.totalQuestions > 0 ? Math.round((correctCount / item.totalQuestions) * 100) : 0;
              const rankInfo = getRankDetails(accuracyPercent);

              const timeMinutes = Math.floor(item.timeSpentSeconds / 60);
              const timeSeconds = item.timeSpentSeconds % 60;
              const timeFormatted =
                timeMinutes > 0 ? `${timeMinutes}p ${timeSeconds}s` : `${timeSeconds}s`;

              return (
                <div
                  key={item.id || index}
                  className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-200 hover:border-emerald-400 bg-white hover:shadow-sm transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 group"
                >
                  {/* Left: Student & Exam metadata */}
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 text-xs font-bold flex items-center justify-center shrink-0">
                        {index + 1}
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm sm:text-base truncate">
                        {item.student.name || 'Học sinh'}
                      </h4>
                      <span className="text-xs px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-extrabold">
                        Lớp {item.student.grade || '8'}
                      </span>

                      {/* Rank badge */}
                      <span
                        className={`text-[11px] px-2.5 py-0.5 rounded-full font-black uppercase tracking-wide border ${rankInfo.badgeBg} ${rankInfo.badgeBorder}`}
                      >
                        {rankInfo.rank}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 sm:gap-4 text-xs text-slate-500 flex-wrap">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        {dateStr}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {timeFormatted}
                      </span>
                      <span>•</span>
                      <span>
                        Đúng <strong>{correctCount}</strong>/{item.totalQuestions} câu ({accuracyPercent}%)
                      </span>
                    </div>
                  </div>

                  {/* Right: Score and Action Buttons */}
                  <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto justify-between sm:justify-end shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                    {/* Score display */}
                    <div className="text-right px-3 py-1 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="block text-[9px] uppercase font-bold text-slate-400">Điểm</span>
                      <span className="text-base sm:text-lg font-black text-emerald-800">
                        {item.score} <span className="text-xs font-normal text-slate-400">/ 10</span>
                      </span>
                    </div>

                    {/* View Details / Certificate Button */}
                    <button
                      type="button"
                      onClick={() => {
                        onSelectResult(item);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-emerald-50 hover:text-emerald-800 text-slate-700 font-semibold text-xs transition-colors cursor-pointer"
                      title="Xem lại bài làm và Giấy chứng nhận"
                    >
                      <span>Xem bài & Giấy khen</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    {/* Export this student result to Excel */}
                    <button
                      type="button"
                      onClick={() => exportSingleResultToExcel(item)}
                      className="p-2 rounded-xl text-emerald-700 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 transition-colors cursor-pointer"
                      title="Tải file Excel kết quả của học sinh này"
                    >
                      <FileSpreadsheet className="w-4 h-4" />
                    </button>

                    {/* Delete single result */}
                    {onDeleteResult && (
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Thầy/Cô có chắc chắn muốn xóa bài làm của học sinh "${item.student.name || 'này'}"?`)) {
                            onDeleteResult(item.id);
                          }
                        }}
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Xóa bài làm này"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Modal Bottom Footer */}
        {history.length > 0 && (
          <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClearHistory}
                className="inline-flex items-center gap-1.5 text-xs text-rose-600 hover:text-rose-800 font-medium cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Xóa toàn bộ lịch sử
              </button>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs text-slate-500">
                Hiển thị {filteredHistory.length} / {history.length} bài
              </span>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={() => exportQuizHistoryToExcel(history)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition-colors cursor-pointer"
                title="Xuất tất cả bài làm ra 1 file Excel tổng hợp"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
                <span>Xuất tất cả ra Excel</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
