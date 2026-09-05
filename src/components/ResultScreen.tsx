import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Award,
  CheckCircle2,
  XCircle,
  AlertCircle,
  RotateCcw,
  PlusCircle,
  Printer,
  ChevronDown,
  ChevronUp,
  Clock,
  Calendar,
  Sparkles,
  BarChart3,
  Check,
  History,
} from 'lucide-react';
import { QuizResult } from '../types';
import { MathRenderer } from './MathRenderer';
import { getTeacherFeedback } from '../utils/quizGenerator';
import { CHAPTERS } from '../data/chapters';
import { CertificateCard, getRankDetails } from './CertificateCard';

interface ResultScreenProps {
  result: QuizResult;
  onRetrySameQuiz: () => void;
  onNewQuiz: () => void;
  onOpenHistory?: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  result,
  onRetrySameQuiz,
  onNewQuiz,
  onOpenHistory,
}) => {
  const [filterType, setFilterType] = useState<'all' | 'correct' | 'incorrect' | 'unanswered'>('all');
  const [expandedSolutions, setExpandedSolutions] = useState<{ [qId: string]: boolean }>({});

  useEffect(() => {
    // Fire confetti if score >= 8.0
    if (result.score >= 8.0) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  }, [result.score]);

  const toggleSolution = (qId: string) => {
    setExpandedSolutions(prev => ({
      ...prev,
      [qId]: !prev[qId],
    }));
  };

  const expandAll = () => {
    const all: { [qId: string]: boolean } = {};
    result.questions.forEach(q => {
      all[q.id] = true;
    });
    setExpandedSolutions(all);
  };

  const collapseAll = () => {
    setExpandedSolutions({});
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m} phút ${s} giây`;
  };

  // Filter questions
  const filteredQuestions = result.questions.filter(q => {
    const userAns = result.userAnswers[q.id];
    const isCorrect = userAns === q.correctAnswer;
    const isUnanswered = userAns === null || userAns === undefined;

    if (filterType === 'correct') return isCorrect;
    if (filterType === 'incorrect') return !isCorrect && !isUnanswered;
    if (filterType === 'unanswered') return isUnanswered;
    return true;
  });

  const correctCount = result.questions.filter(
    q => result.userAnswers[q.id] === q.correctAnswer
  ).length;

  const unansweredCount = result.questions.filter(
    q => result.userAnswers[q.id] === null || result.userAnswers[q.id] === undefined
  ).length;

  const incorrectCount = result.questions.length - correctCount - unansweredCount;
  const accuracyPercent = result.totalQuestions > 0 ? Math.round((correctCount / result.totalQuestions) * 100) : 0;
  const rankInfo = getRankDetails(accuracyPercent);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Top Card: Score & Teacher's Assessment */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-emerald-900 text-white p-6 sm:p-8 relative">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
            {/* Student info */}
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-emerald-100 text-xs font-semibold mb-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                Kết quả Ôn tập Kiến thức Toán 8 Kì I
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold">
                {result.student.name || 'Học sinh'}
              </h2>
              <p className="text-emerald-100 text-sm mt-1">
                Lớp: <strong className="text-white font-bold">{result.student.grade}</strong> • Thời gian làm bài: {formatTime(result.timeSpentSeconds)}
              </p>
            </div>

            {/* Big Score Badge & Rank Badge */}
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-center bg-white/10 backdrop-blur-md px-5 py-3.5 rounded-2xl border border-white/20 shrink-0 shadow-lg text-center">
                <span className="text-xs uppercase tracking-widest text-emerald-200 font-bold">
                  Điểm số
                </span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-3xl sm:text-4xl font-black text-amber-300 drop-shadow-xs">
                    {result.score}
                  </span>
                  <span className="text-sm sm:text-base text-emerald-200 font-medium">/ 10</span>
                </div>
                <span className="text-2xs text-white/90 font-semibold mt-0.5">
                  {correctCount} / {result.totalQuestions} câu ({accuracyPercent}%)
                </span>
              </div>

              <div className="flex flex-col items-center bg-white/10 backdrop-blur-md px-4 py-3.5 rounded-2xl border border-white/20 shrink-0 shadow-lg text-center">
                <span className="text-xs uppercase tracking-widest text-amber-200 font-bold">
                  Xếp loại
                </span>
                <span className={`text-sm sm:text-base font-black px-2.5 py-1 rounded-xl shadow-xs uppercase tracking-wider mt-1.5 ${rankInfo.badgeBg} border ${rankInfo.badgeBorder}`}>
                  {rankInfo.rank}
                </span>
                <span className="text-[10px] text-emerald-100 font-medium mt-1">
                  Đạt {accuracyPercent}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Teacher Feedback Note */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-emerald-50/80 to-amber-50/50 border-b border-slate-100 flex flex-col sm:flex-row gap-4 items-start">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white flex items-center justify-center shrink-0 shadow-md shadow-emerald-200">
            <Award className="w-6 h-6 text-amber-300" />
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-slate-900 text-base">
                Nhận xét từ Thầy giáo Ths. Phạm Ngọc Thái
              </h3>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                Giáo viên Toán
              </span>
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
              {getTeacherFeedback(result.score, result.student.name)}
            </p>
          </div>
        </div>

        {/* Summary Stats Row */}
        <div className="grid grid-cols-3 divide-x divide-slate-100 p-4 bg-white text-center">
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Số câu Đúng</span>
            <span className="text-xl sm:text-2xl font-bold text-emerald-600 mt-0.5 block">
              {correctCount}
            </span>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Số câu Sai</span>
            <span className="text-xl sm:text-2xl font-bold text-rose-600 mt-0.5 block">
              {incorrectCount}
            </span>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-500 block">Chưa trả lời</span>
            <span className="text-xl sm:text-2xl font-bold text-slate-500 mt-0.5 block">
              {unansweredCount}
            </span>
          </div>
        </div>
      </div>

      {/* Analytics: Breakdown by Level & Chapter */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Breakdown by Cognitive Level */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-4 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-emerald-600" />
            Tỉ lệ đạt theo 3 Mức độ tư duy
          </h3>
          <div className="space-y-3.5">
            {/* Nhận biết */}
            {result.byLevel.nhan_biet.total > 0 && (
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-700">🟢 Nhận biết</span>
                  <span className="text-slate-900">
                    {result.byLevel.nhan_biet.correct}/{result.byLevel.nhan_biet.total} câu (
                    {Math.round((result.byLevel.nhan_biet.correct / result.byLevel.nhan_biet.total) * 100)}%)
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full"
                    style={{
                      width: `${(result.byLevel.nhan_biet.correct / result.byLevel.nhan_biet.total) * 100}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Thông hiểu */}
            {result.byLevel.thong_hieu.total > 0 && (
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-700">🟡 Thông hiểu</span>
                  <span className="text-slate-900">
                    {result.byLevel.thong_hieu.correct}/{result.byLevel.thong_hieu.total} câu (
                    {Math.round((result.byLevel.thong_hieu.correct / result.byLevel.thong_hieu.total) * 100)}%)
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full"
                    style={{
                      width: `${(result.byLevel.thong_hieu.correct / result.byLevel.thong_hieu.total) * 100}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Vận dụng */}
            {result.byLevel.van_dung.total > 0 && (
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-700">🔴 Vận dụng</span>
                  <span className="text-slate-900">
                    {result.byLevel.van_dung.correct}/{result.byLevel.van_dung.total} câu (
                    {Math.round((result.byLevel.van_dung.correct / result.byLevel.van_dung.total) * 100)}%)
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-rose-500 rounded-full"
                    style={{
                      width: `${(result.byLevel.van_dung.correct / result.byLevel.van_dung.total) * 100}%`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Breakdown by Chapter */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <h3 className="font-bold text-slate-900 text-sm sm:text-base mb-4 flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" />
            Tỉ lệ đạt theo từng Chương
          </h3>
          <div className="space-y-3">
            {Object.entries(result.byChapter)
              .filter(([_, item]) => {
                const data = item as { total: number; correct: number; title: string };
                return data && data.total > 0;
              })
              .map(([chapId, item]) => {
                const data = item as { total: number; correct: number; title: string };
                const percent = Math.round((data.correct / data.total) * 100);
                return (
                  <div key={chapId}>
                    <div className="flex justify-between text-xs font-semibold mb-1">
                      <span className="text-slate-700 truncate max-w-[200px]">{data.title}</span>
                      <span className="text-slate-900">
                        {data.correct}/{data.total} câu ({percent}%)
                      </span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      {/* 16:9 Certificate of Achievement */}
      <CertificateCard result={result} />

      {/* Action Buttons: Retry, New Quiz, Print */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={onRetrySameQuiz}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-emerald-700" />
            <span>Làm lại đề này</span>
          </button>

          <button
            type="button"
            onClick={onNewQuiz}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs sm:text-sm transition-all cursor-pointer shadow-xs"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Cấu hình đề ôn tập mới</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {onOpenHistory && (
            <button
              type="button"
              onClick={onOpenHistory}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
              title="Xem lại lịch sử tất cả các bài đã làm và tải file Excel tổng hợp"
            >
              <History className="w-4 h-4 text-amber-600" />
              <span>Lịch sử & Xuất Excel</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            title="In phiếu điểm hoặc lưu thành file PDF"
          >
            <Printer className="w-4 h-4" />
            <span>In / Lưu PDF</span>
          </button>
        </div>
      </div>

      {/* Detailed Question Review List */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-7 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <h3 className="font-bold text-slate-900 text-lg">
              Chi tiết bài làm & Lời giải chuẩn mực
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Xem lại từng câu, đối chiếu đáp án và học phương pháp giải chi tiết
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={expandAll}
              className="text-indigo-600 hover:text-indigo-800 font-semibold cursor-pointer"
            >
              Mở tất cả lời giải
            </button>
            <span className="text-slate-300">|</span>
            <button
              type="button"
              onClick={collapseAll}
              className="text-slate-500 hover:text-slate-700 font-semibold cursor-pointer"
            >
              Thu gọn
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 flex-wrap text-xs sm:text-sm">
          <button
            type="button"
            onClick={() => setFilterType('all')}
            className={`px-3.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
              filterType === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Tất cả ({result.questions.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterType('correct')}
            className={`px-3.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
              filterType === 'correct'
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
            }`}
          >
            Đúng ({correctCount})
          </button>
          <button
            type="button"
            onClick={() => setFilterType('incorrect')}
            className={`px-3.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
              filterType === 'incorrect'
                ? 'bg-rose-600 text-white'
                : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
            }`}
          >
            Sai ({incorrectCount})
          </button>
          <button
            type="button"
            onClick={() => setFilterType('unanswered')}
            className={`px-3.5 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
              filterType === 'unanswered'
                ? 'bg-slate-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Chưa làm ({unansweredCount})
          </button>
        </div>

        {/* List of Questions */}
        <div className="space-y-4">
          {filteredQuestions.map(q => {
            const userAns = result.userAnswers[q.id];
            const isCorrect = userAns === q.correctAnswer;
            const isUnanswered = userAns === null || userAns === undefined;
            const originalIndex = result.questions.findIndex(item => item.id === q.id);
            const isExpanded = expandedSolutions[q.id];

            return (
              <div
                key={q.id}
                className={`rounded-2xl border p-5 transition-all ${
                  isCorrect
                    ? 'border-emerald-200 bg-emerald-50/20'
                    : isUnanswered
                    ? 'border-slate-200 bg-slate-50/30'
                    : 'border-rose-200 bg-rose-50/20'
                }`}
              >
                {/* Question item header */}
                <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs px-2.5 py-1 rounded-md bg-slate-900 text-white">
                      Câu {originalIndex + 1}
                    </span>
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Đúng
                      </span>
                    ) : isUnanswered ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 bg-slate-200 px-2.5 py-0.5 rounded-full">
                        <AlertCircle className="w-3.5 h-3.5" /> Chưa chọn đáp án
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-100 px-2.5 py-0.5 rounded-full">
                        <XCircle className="w-3.5 h-3.5" /> Sai
                      </span>
                    )}
                  </div>

                  <span className="text-xs text-slate-500 font-medium">
                    {CHAPTERS.find(c => c.id === q.chapterId)?.shortTitle}
                  </span>
                </div>

                {/* Content */}
                <div className="text-slate-900 font-medium text-sm sm:text-base mb-4 leading-relaxed">
                  <MathRenderer text={q.content} />
                </div>

                {/* Options Review */}
                <div className="space-y-2 mb-4">
                  {q.options.map((opt, optIdx) => {
                    const letter = String.fromCharCode(65 + optIdx);
                    const isUserChoice = userAns === optIdx;
                    const isRightChoice = q.correctAnswer === optIdx;

                    let optStyle = 'border-slate-200 bg-white text-slate-700';
                    if (isRightChoice) {
                      optStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-medium ring-1 ring-emerald-400';
                    } else if (isUserChoice && !isRightChoice) {
                      optStyle = 'border-rose-500 bg-rose-50 text-rose-900 font-medium ring-1 ring-rose-400';
                    }

                    return (
                      <div
                        key={optIdx}
                        className={`p-3 rounded-xl border flex items-start gap-3 text-xs sm:text-sm ${optStyle}`}
                      >
                        <span
                          className={`w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs shrink-0 ${
                            isRightChoice
                              ? 'bg-emerald-600 text-white'
                              : isUserChoice
                              ? 'bg-rose-600 text-white'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {letter}
                        </span>
                        <div className="flex-1 pt-0.5">
                          <MathRenderer text={opt} />
                        </div>
                        {isRightChoice && (
                          <span className="text-xs font-bold text-emerald-700 flex items-center gap-1 shrink-0">
                            <Check className="w-4 h-4" /> Đáp án đúng
                          </span>
                        )}
                        {isUserChoice && !isRightChoice && (
                          <span className="text-xs font-bold text-rose-700 flex items-center gap-1 shrink-0">
                            <XCircle className="w-4 h-4" /> Lựa chọn của em
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Toggle Explanation Button */}
                <button
                  type="button"
                  onClick={() => toggleSolution(q.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 hover:text-indigo-900 cursor-pointer pt-1"
                >
                  {isExpanded ? (
                    <>
                      <ChevronUp className="w-4 h-4" />
                      Thu gọn lời giải
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-4 h-4" />
                      Xem lời giải chi tiết của Thầy Thái
                    </>
                  )}
                </button>

                {/* Explanation Content */}
                {isExpanded && (
                  <div className="mt-3 p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 text-xs sm:text-sm text-slate-800 space-y-2">
                    <p className="font-bold text-indigo-900 flex items-center gap-1.5">
                      <span>💡</span> LỜI GIẢI CHI TIẾT & HƯỚNG DẪN TƯ DUY:
                    </p>
                    <div className="text-slate-800 leading-relaxed font-normal">
                      <MathRenderer text={q.explanation} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
