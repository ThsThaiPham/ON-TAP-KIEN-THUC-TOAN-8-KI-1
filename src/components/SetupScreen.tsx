import React, { useState, useMemo } from 'react';
import {
  User,
  GraduationCap,
  Sparkles,
  Sliders,
  CheckCircle,
  HelpCircle,
  Clock,
  BookOpen,
  ArrowRight,
  ListOrdered,
  FileCheck2,
  FileSpreadsheet,
  History,
  CheckSquare,
  Square,
} from 'lucide-react';
import { QuizConfig, LevelFilter } from '../types';
import { CHAPTERS } from '../data/chapters';
import { filterAvailableQuestions } from '../utils/quizGenerator';

const CHAPTER_META: Record<string, { badge: string; color: string }> = {
  'chuong-1': { badge: 'Đại số', color: 'text-blue-700 bg-blue-50 border-blue-200' },
  'chuong-2': { badge: 'Đại số', color: 'text-indigo-700 bg-indigo-50 border-indigo-200' },
  'chuong-3': { badge: 'Hình học', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
  'chuong-4': { badge: 'Hình học', color: 'text-teal-700 bg-teal-50 border-teal-200' },
  'chuong-5': { badge: 'Thống kê', color: 'text-amber-700 bg-amber-50 border-amber-200' },
};

interface SetupScreenProps {
  onStartQuiz: (config: QuizConfig) => void;
  savedName: string;
  savedGrade: string;
  historyCount?: number;
  onOpenHistory?: () => void;
}

export const SetupScreen: React.FC<SetupScreenProps> = ({
  onStartQuiz,
  savedName,
  savedGrade,
  historyCount = 0,
  onOpenHistory,
}) => {
  const [name, setName] = useState<string>(savedName || '');
  const [grade, setGrade] = useState<string>(savedGrade || '8A');
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>(['all']);
  const [selectedLessonId, setSelectedLessonId] = useState<string>('all');
  const [level, setLevel] = useState<LevelFilter>('tong_hop');
  const [questionCount, setQuestionCount] = useState<number>(20);
  const [enableTimer, setEnableTimer] = useState<boolean>(true);
  const [timeLimitMinutes, setTimeLimitMinutes] = useState<number>(30);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const isAllChaptersSelected =
    selectedChapterIds.includes('all') ||
    selectedChapterIds.length === CHAPTERS.length;

  const singleSelectedChapter = useMemo(() => {
    if (!isAllChaptersSelected && selectedChapterIds.length === 1) {
      return CHAPTERS.find(c => c.id === selectedChapterIds[0]) || null;
    }
    return null;
  }, [isAllChaptersSelected, selectedChapterIds]);

  // Lessons of current chapter (only when a single chapter is selected)
  const currentLessons = useMemo(() => {
    if (!singleSelectedChapter) return [];
    return singleSelectedChapter.lessons;
  }, [singleSelectedChapter]);

  // Check if a specific chapter is selected
  const isChapterSelected = (chapterId: string) => {
    return isAllChaptersSelected || selectedChapterIds.includes(chapterId);
  };

  // Toggle chapter in multi-selection
  const toggleChapter = (chapterId: string) => {
    if (isAllChaptersSelected) {
      const remaining = CHAPTERS.map(c => c.id).filter(id => id !== chapterId);
      setSelectedChapterIds(remaining);
      setSelectedLessonId('all');
    } else {
      let updated: string[];
      if (selectedChapterIds.includes(chapterId)) {
        updated = selectedChapterIds.filter(id => id !== chapterId);
        if (updated.length === 0) {
          updated = ['all'];
        }
      } else {
        updated = [...selectedChapterIds, chapterId];
        if (updated.length === CHAPTERS.length) {
          updated = ['all'];
        }
      }
      setSelectedChapterIds(updated);
      setSelectedLessonId('all');
    }
  };

  // Select only this chapter
  const selectOnlyChapter = (chapterId: string) => {
    setSelectedChapterIds([chapterId]);
    setSelectedLessonId('all');
  };

  // Select presets
  const selectPreset = (preset: 'all' | 'dai_so' | 'hinh_hoc' | 'thong_ke') => {
    if (preset === 'all') {
      setSelectedChapterIds(['all']);
    } else if (preset === 'dai_so') {
      setSelectedChapterIds(['chuong-1', 'chuong-2']);
    } else if (preset === 'hinh_hoc') {
      setSelectedChapterIds(['chuong-3', 'chuong-4']);
    } else if (preset === 'thong_ke') {
      setSelectedChapterIds(['chuong-5']);
    }
    setSelectedLessonId('all');
  };

  const isAlgebraSelected =
    !isAllChaptersSelected &&
    selectedChapterIds.length === 2 &&
    selectedChapterIds.includes('chuong-1') &&
    selectedChapterIds.includes('chuong-2');

  const isGeometrySelected =
    !isAllChaptersSelected &&
    selectedChapterIds.length === 2 &&
    selectedChapterIds.includes('chuong-3') &&
    selectedChapterIds.includes('chuong-4');

  const isStatisticsSelected =
    !isAllChaptersSelected &&
    selectedChapterIds.length === 1 &&
    selectedChapterIds.includes('chuong-5');

  const selectedChapterSummary = useMemo(() => {
    if (isAllChaptersSelected) {
      return 'Toàn bộ 5 chương Học kì I (Tổng ôn tập)';
    }
    return selectedChapterIds
      .map(id => CHAPTERS.find(c => c.id === id)?.shortTitle || id)
      .join(', ');
  }, [isAllChaptersSelected, selectedChapterIds]);

  // Dynamic question counts per chapter for current level
  const chapterCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    CHAPTERS.forEach(c => {
      counts[c.id] = filterAvailableQuestions(c.id, 'all', level).length;
    });
    return counts;
  }, [level]);

  // Compute available questions count in bank matching filter
  const availableCount = useMemo(() => {
    const chapterParam = isAllChaptersSelected ? 'all' : selectedChapterIds;
    const lessonParam = singleSelectedChapter ? selectedLessonId : 'all';
    return filterAvailableQuestions(chapterParam, lessonParam, level).length;
  }, [isAllChaptersSelected, selectedChapterIds, singleSelectedChapter, selectedLessonId, level]);

  // Calculate default recommended time (1.5 minutes per question)
  const handleCountChange = (count: number) => {
    const clamped = Math.max(5, Math.min(50, count));
    setQuestionCount(clamped);
    // suggest reasonable timer
    setTimeLimitMinutes(Math.max(10, Math.ceil((clamped * 1.5) / 5) * 5));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMessage('Vui lòng nhập họ và tên của em để bắt đầu làm bài.');
      return;
    }
    setErrorMessage('');

    const finalChapterId = isAllChaptersSelected
      ? 'all'
      : selectedChapterIds.length === 1
      ? selectedChapterIds[0]
      : selectedChapterIds.join(',');

    const finalChapterIds = isAllChaptersSelected
      ? CHAPTERS.map(c => c.id)
      : selectedChapterIds;

    const finalLessonId = (!isAllChaptersSelected && selectedChapterIds.length === 1) ? selectedLessonId : 'all';

    onStartQuiz({
      student: {
        name: name.trim(),
        grade: grade.trim(),
        fullName: name.trim(),
        className: grade.trim(),
      },
      chapterId: finalChapterId,
      chapterIds: finalChapterIds,
      lessonId: finalLessonId,
      level,
      questionCount,
      enableTimer,
      timeLimitMinutes: enableTimer ? timeLimitMinutes : undefined,
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden mb-8 border border-emerald-800/60">
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-12 -top-12 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold mb-3 border border-amber-400/40">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Hệ thống Ôn tập Chuẩn Kiến thức Kĩ năng
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            ÔN TẬP KIẾN THỨC TOÁN 8 KÌ I
          </h2>
          <p className="mt-2 text-sm sm:text-base text-emerald-100 leading-relaxed">
            Ngân hàng câu hỏi trắc nghiệm bám sát 5 chương bộ sách{' '}
            <span className="text-amber-300 font-bold">Kết nối tri thức với cuộc sống</span>.
            Phân loại chi tiết theo từng bài học và 3 mức độ tư duy.
          </p>
          <div className="mt-4 pt-4 border-t border-emerald-800/80 flex items-center gap-2 text-xs sm:text-sm text-emerald-200">
            <span className="font-semibold text-white">Biên soạn:</span>
            <span className="font-bold text-amber-300">Thầy giáo Ths. Phạm Ngọc Thái</span>
          </div>
        </div>
      </div>

      {/* Teacher Saved History & Excel Quick Card */}
      {historyCount > 0 && onOpenHistory && (
        <div className="bg-amber-50 border border-amber-200/80 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-amber-950 mb-6 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <FileSpreadsheet className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold">
                Đã lưu trữ {historyCount} bài làm của học sinh trên hệ thống
              </p>
              <p className="text-[11px] text-amber-800/80">
                Thầy/Cô có thể xem lại kết quả chi tiết, mở lại giấy khen hoặc tải file Excel bảng điểm.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 active:bg-amber-800 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer shrink-0"
          >
            <History className="w-4 h-4" />
            <span>Xem lịch sử & Tải Excel</span>
          </button>
        </div>
      )}

      {/* Setup Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section 1: Thông tin học sinh */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
          <div className="flex items-center gap-2.5 mb-4 text-slate-900 font-bold text-base sm:text-lg">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <User className="w-4 h-4" />
            </div>
            <span>1. Thông tin học sinh</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="student-name-input" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Họ và tên học sinh <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  id="student-name-input"
                  type="text"
                  required
                  placeholder="Ví dụ: Nguyễn Văn An"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-hidden transition-all text-sm font-medium text-slate-900 bg-white"
                />
              </div>
            </div>

            <div>
              <label htmlFor="student-grade-input" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Lớp <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  id="student-grade-input"
                  type="text"
                  required
                  placeholder="Ví dụ: 8A1, 8B"
                  value={grade}
                  onChange={e => setGrade(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 outline-hidden transition-all text-sm font-medium text-slate-900 bg-white"
                />
              </div>
            </div>
          </div>

          {errorMessage && (
            <p className="mt-3 text-xs sm:text-sm text-rose-600 font-medium flex items-center gap-1.5">
              <span>⚠️</span> {errorMessage}
            </p>
          )}
        </div>

        {/* Section 2: Chọn Chương ôn tập để khởi tạo đề */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2.5 text-slate-900 font-bold text-base sm:text-lg">
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <span>2. Chọn Chương ôn tập để khởi tạo đề kiểm tra</span>
                <p className="text-xs text-slate-500 font-normal mt-0.5">
                  Nhấp vào từng chương để chọn/bỏ chọn, hoặc chọn nhanh các nhóm chương bên dưới
                </p>
              </div>
            </div>

            {/* Quick selection presets */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs text-slate-500 font-medium hidden md:inline">Chọn nhanh:</span>
              <button
                type="button"
                onClick={() => selectPreset('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  isAllChaptersSelected
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                Tất cả 5 chương
              </button>
              <button
                type="button"
                onClick={() => selectPreset('dai_so')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  isAlgebraSelected
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                Đại số (C.I + C.II)
              </button>
              <button
                type="button"
                onClick={() => selectPreset('hinh_hoc')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  isGeometrySelected
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                Hình học (C.III + C.IV)
              </button>
              <button
                type="button"
                onClick={() => selectPreset('thong_ke')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  isStatisticsSelected
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                Thống kê (C.V)
              </button>
            </div>
          </div>

          {/* 5 Interactive Chapter Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CHAPTERS.map((ch, idx) => {
              const selected = isChapterSelected(ch.id);
              const qCount = chapterCounts[ch.id] || 0;
              const meta = CHAPTER_META[ch.id] || {
                badge: 'Toán 8',
                color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
              };

              return (
                <div
                  key={ch.id}
                  onClick={() => toggleChapter(ch.id)}
                  className={`p-4 rounded-xl border transition-all relative flex flex-col justify-between cursor-pointer select-none ${
                    selected
                      ? 'border-emerald-600 bg-emerald-50/70 ring-2 ring-emerald-500/25 shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className={`text-[10px] px-2 py-0.5 rounded-md font-extrabold uppercase border ${meta.color}`}>
                          {meta.badge}
                        </span>
                        <span className="text-[11px] font-bold text-slate-500 uppercase">
                          Chương {['I', 'II', 'III', 'IV', 'V'][idx]}
                        </span>
                      </div>
                      <div className="shrink-0">
                        {selected ? (
                          <CheckSquare className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-300" />
                        )}
                      </div>
                    </div>

                    <h4 className="font-bold text-slate-900 text-sm leading-snug line-clamp-2 mb-2">
                      {ch.title}
                    </h4>
                  </div>

                  <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-500">
                    <span>{ch.lessons.length} bài học</span>
                    <span className="font-semibold text-slate-700">{qCount} câu hỏi</span>
                  </div>

                  {/* Single chapter focus button */}
                  <div className="mt-2 pt-1 flex justify-end">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        selectOnlyChapter(ch.id);
                      }}
                      className={`text-[11px] font-semibold hover:underline ${
                        selectedChapterIds.length === 1 && selectedChapterIds[0] === ch.id
                          ? 'text-emerald-700 font-bold'
                          : 'text-slate-500 hover:text-emerald-700'
                      }`}
                    >
                      {selectedChapterIds.length === 1 && selectedChapterIds[0] === ch.id
                        ? '✓ Đang chọn duy nhất'
                        : 'Chỉ chọn chương này'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Chapter selection summary info */}
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-slate-700">Chương đang chọn:</span>
              <span className="text-emerald-800 font-bold">
                {selectedChapterSummary}
              </span>
            </div>
            <div className="text-slate-600 shrink-0">
              Sẵn sàng: <strong className="text-emerald-700 font-bold">{availableCount} câu hỏi</strong> phù hợp
            </div>
          </div>

          {/* Specific Lesson Selector (if single chapter is selected) */}
          {singleSelectedChapter && currentLessons.length > 0 && (
            <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80 space-y-2 animate-in fade-in duration-200">
              <label htmlFor="lesson-select" className="block text-xs font-bold text-blue-950 uppercase tracking-wider">
                Chọn Bài học chi tiết trong &quot;{singleSelectedChapter.shortTitle}&quot;:
              </label>
              <select
                id="lesson-select"
                value={selectedLessonId}
                onChange={e => setSelectedLessonId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-hidden transition-all text-sm font-medium text-slate-900 bg-white"
              >
                <option value="all">📖 Toàn bộ các bài học trong chương này</option>
                {currentLessons.map(les => (
                  <option key={les.id} value={les.id}>
                    {les.title}
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-blue-800/80 italic">
                * Thầy/Cô có thể chọn kiểm tra riêng một bài cụ thể hoặc ôn tập toàn bộ chương.
              </p>
            </div>
          )}
        </div>

        {/* Section 3: Chọn Mức độ nhận thức */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
          <div className="flex items-center gap-2.5 mb-2 text-slate-900 font-bold text-base sm:text-lg">
            <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
              <Sliders className="w-4 h-4" />
            </div>
            <span>3. Mức độ câu hỏi</span>
          </div>
          <p className="text-xs text-slate-500 mb-4">
            Em có thể chọn từng mức độ tư duy riêng biệt hoặc làm đề tổng hợp 3 mức độ theo cấu trúc đề thi.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Tổng hợp 3 mức độ */}
            <button
              id="level-btn-tong-hop"
              type="button"
              onClick={() => setLevel('tong_hop')}
              className={`p-4 rounded-xl text-left border transition-all cursor-pointer relative ${
                level === 'tong_hop'
                  ? 'border-amber-500 bg-amber-50/90 ring-2 ring-amber-500/30'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-bold text-amber-900 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  Tổng hợp 3 mức độ
                </span>
                {level === 'tong_hop' && <CheckCircle className="w-4 h-4 text-amber-600" />}
              </div>
              <p className="text-xs text-slate-600">
                Chuẩn cấu trúc thi (tỉ lệ 4:3:3): 40% Nhận biết, 30% Thông hiểu, 30% Vận dụng.
              </p>
            </button>

            {/* Nhận biết */}
            <button
              id="level-btn-nhan-biet"
              type="button"
              onClick={() => setLevel('nhan_biet')}
              className={`p-4 rounded-xl text-left border transition-all cursor-pointer relative ${
                level === 'nhan_biet'
                  ? 'border-emerald-600 bg-emerald-50/80 ring-2 ring-emerald-600/30'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-bold text-emerald-900 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                  Nhận biết
                </span>
                {level === 'nhan_biet' && <CheckCircle className="w-4 h-4 text-emerald-600" />}
              </div>
              <p className="text-xs text-slate-600">
                Khái niệm, định nghĩa, công thức hằng đẳng thức, nhận diện tứ giác.
              </p>
            </button>

            {/* Thông hiểu */}
            <button
              id="level-btn-thong-hieu"
              type="button"
              onClick={() => setLevel('thong_hieu')}
              className={`p-4 rounded-xl text-left border transition-all cursor-pointer relative ${
                level === 'thong_hieu'
                  ? 'border-teal-600 bg-teal-50/80 ring-2 ring-teal-600/30'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-bold text-teal-900 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-500 inline-block" />
                  Thông hiểu
                </span>
                {level === 'thong_hieu' && <CheckCircle className="w-4 h-4 text-teal-600" />}
              </div>
              <p className="text-xs text-slate-600">
                Tính toán rút gọn đa thức, tính độ dài đoạn thẳng Thalès, phân tích bảng số liệu.
              </p>
            </button>

            {/* Vận dụng */}
            <button
              id="level-btn-van-dung"
              type="button"
              onClick={() => setLevel('van_dung')}
              className={`p-4 rounded-xl text-left border transition-all cursor-pointer relative ${
                level === 'van_dung'
                  ? 'border-orange-500 bg-orange-50/80 ring-2 ring-orange-500/30'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-bold text-orange-950 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block" />
                  Vận dụng
                </span>
                {level === 'van_dung' && <CheckCircle className="w-4 h-4 text-orange-600" />}
              </div>
              <p className="text-xs text-slate-600">
                Bài toán thực tế, tìm GTLN/GTNN, phát hiện sai sót biểu đồ, chứng minh hình học.
              </p>
            </button>
          </div>
        </div>

        {/* Section 4: Cấu hình Số câu hỏi (Tối đa 50 câu) & Thời gian */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
          <div className="flex items-center gap-2.5 mb-4 text-slate-900 font-bold text-base sm:text-lg">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <ListOrdered className="w-4 h-4" />
            </div>
            <span>4. Số lượng câu hỏi & Thời gian làm bài</span>
          </div>

          {/* Quick presets */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="question-count-slider" className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                  Số lượng câu hỏi: <span className="text-emerald-700 font-bold text-sm">({questionCount} câu / tối đa 50 câu)</span>
                </label>
                <span className="text-xs text-slate-500 font-medium">
                  Ngân hàng sẵn có: <strong className="text-slate-800">{availableCount} câu</strong>
                </span>
              </div>

              {/* Preset buttons */}
              <div className="flex flex-wrap gap-2 mb-3">
                {[10, 15, 20, 25, 30, 40, 50].map(count => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => handleCountChange(count)}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-lg border transition-all cursor-pointer ${
                      questionCount === count
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                        : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-200'
                    }`}
                  >
                    {count} câu
                  </button>
                ))}
              </div>

              {/* Slider */}
              <div className="flex items-center gap-3">
                <input
                  id="question-count-slider"
                  type="range"
                  min="5"
                  max="50"
                  step="5"
                  value={questionCount}
                  onChange={e => handleCountChange(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-2 bg-slate-200 rounded-lg"
                />
                <input
                  id="question-count-input"
                  type="number"
                  min="5"
                  max="50"
                  value={questionCount}
                  onChange={e => handleCountChange(Number(e.target.value))}
                  className="w-18 px-2.5 py-1.5 text-sm font-bold text-center border border-slate-300 rounded-lg focus:border-emerald-500 focus:outline-hidden"
                />
              </div>
            </div>

            {/* Timer options */}
            <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <input
                  id="enable-timer-toggle"
                  type="checkbox"
                  checked={enableTimer}
                  onChange={e => setEnableTimer(e.target.checked)}
                  className="mt-1 w-4 h-4 text-emerald-600 rounded-sm border-slate-300 focus:ring-emerald-500 cursor-pointer accent-emerald-600"
                />
                <div>
                  <label htmlFor="enable-timer-toggle" className="text-sm font-semibold text-slate-900 cursor-pointer">
                    Bật giới hạn thời gian làm bài
                  </label>
                  <p className="text-xs text-slate-500">
                    Rèn luyện tác phong và kĩ năng phân bổ thời gian thi thực tế.
                  </p>
                </div>
              </div>

              {enableTimer && (
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                  <label htmlFor="timer-minutes-select" className="text-xs font-semibold text-slate-700 whitespace-nowrap">
                    Thời gian:
                  </label>
                  <select
                    id="timer-minutes-select"
                    value={timeLimitMinutes}
                    onChange={e => setTimeLimitMinutes(Number(e.target.value))}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs sm:text-sm font-medium focus:border-emerald-500 focus:outline-hidden bg-white"
                  >
                    <option value="15">15 phút (Nhanh)</option>
                    <option value="20">20 phút</option>
                    <option value="30">30 phút (Tiêu chuẩn)</option>
                    <option value="45">45 phút (1 tiết)</option>
                    <option value="60">60 phút</option>
                    <option value="90">90 phút (Thi học kì)</option>
                  </select>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Start Button */}
        <div className="pt-2">
          <button
            id="start-quiz-button"
            type="submit"
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-700 hover:to-teal-700 active:from-emerald-800 text-white font-extrabold text-base sm:text-lg shadow-lg shadow-emerald-200/80 transition-all flex items-center justify-center gap-3 cursor-pointer group"
          >
            <span>BẮT ĐẦU ÔN TẬP VÀ LÀM BÀI</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
          </button>
          <p className="text-center text-xs text-slate-500 mt-2">
            Được thiết kế cho học sinh lớp 8 theo chuẩn GDPT 2018
          </p>
        </div>
      </form>
    </div>
  );
};
