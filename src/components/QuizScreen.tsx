import React, { useState, useEffect, useMemo } from 'react';
import {
  Clock,
  Flag,
  ChevronLeft,
  ChevronRight,
  Send,
  AlertCircle,
  CheckCircle2,
  Bookmark,
  User,
  LayoutGrid,
  Volume2,
  VolumeX,
  Sparkles,
  HelpCircle,
  XCircle,
  Lightbulb,
  Music,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Question, QuizConfig } from '../types';
import { MathRenderer } from './MathRenderer';
import { CHAPTERS } from '../data/chapters';
import {
  playApplauseSound,
  playEncouragingSound,
  isAudioMuted,
  setAudioMuted,
} from '../utils/audio';

interface QuizScreenProps {
  config: QuizConfig;
  questions: Question[];
  onFinishQuiz: (
    userAnswers: { [questionId: string]: number | null },
    timeSpentSeconds: number
  ) => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  config,
  questions,
  onFinishQuiz,
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<{ [questionId: string]: number | null }>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<{ [questionId: string]: boolean }>({});
  const [showConfirmModal, setShowConfirmModal] = useState<boolean>(false);
  const [showPaletteMobile, setShowPaletteMobile] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => !isAudioMuted());
  const [showExplanation, setShowExplanation] = useState<boolean>(false);

  // Timer state
  const totalSeconds = useMemo(() => {
    return (config.timeLimitMinutes || 30) * 60;
  }, [config.timeLimitMinutes]);

  const [secondsRemaining, setSecondsRemaining] = useState<number>(totalSeconds);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  // Sound toggle
  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    setAudioMuted(!next);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds(prev => prev + 1);
      if (config.enableTimer) {
        setSecondsRemaining(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            // Auto submit when time runs out
            handleSubmit();
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [config.enableTimer]);

  const currentQuestion = questions[currentIndex];
  const selectedAnswer = userAnswers[currentQuestion.id];
  const isAnswerLocked = selectedAnswer !== undefined && selectedAnswer !== null;
  const isCurrentCorrect = isAnswerLocked && selectedAnswer === currentQuestion.correctAnswer;

  // Trigger flower confetti celebration
  const triggerFlowerConfetti = () => {
    try {
      confetti({
        particleCount: 55,
        spread: 80,
        origin: { y: 0.65 },
        colors: ['#10b981', '#f59e0b', '#34d399', '#fbbf24', '#f97316', '#059669', '#f43f5e'],
      });
      // Extra burst for flower effect
      setTimeout(() => {
        confetti({
          particleCount: 40,
          spread: 100,
          origin: { y: 0.6, x: 0.45 },
          colors: ['#f59e0b', '#10b981', '#fbbf24', '#f97316'],
        });
      }, 150);
    } catch (e) {
      console.warn('Confetti error', e);
    }
  };

  const handleSelectOption = (optionIndex: number) => {
    // If question is already answered, LOCK answers - do not allow change!
    if (userAnswers[currentQuestion.id] !== undefined && userAnswers[currentQuestion.id] !== null) {
      return;
    }

    // Save answer
    setUserAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));

    // Check correctness and play sound/effects
    const isCorrect = optionIndex === currentQuestion.correctAnswer;
    if (isCorrect) {
      playApplauseSound();
      triggerFlowerConfetti();
    } else {
      playEncouragingSound();
    }
  };

  const handleToggleFlag = () => {
    setFlaggedQuestions(prev => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id],
    }));
  };

  const answeredCount = useMemo(() => {
    return Object.values(userAnswers).filter(val => val !== null && val !== undefined).length;
  }, [userAnswers]);

  const unansweredCount = questions.length - answeredCount;

  const handleSubmit = () => {
    setShowConfirmModal(false);
    onFinishQuiz(userAnswers, elapsedSeconds);
  };

  // Format time MM:SS
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Get Chapter Title
  const getChapterTitle = (chapId: string) => {
    const ch = CHAPTERS.find(c => c.id === chapId);
    return ch ? ch.shortTitle : chapId;
  };

  // Get Level Label
  const getLevelBadge = (level: string) => {
    switch (level) {
      case 'nhan_biet':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
            Nhận biết
          </span>
        );
      case 'thong_hieu':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
            Thông hiểu
          </span>
        );
      case 'van_dung':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800">
            Vận dụng
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Top Banner: Status, Student Info, Countdown & Progress */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {config.student.name || 'Học sinh'}
              </h2>
              <p className="text-xs text-slate-500">
                Lớp: <span className="font-semibold text-emerald-800">{config.student.grade}</span> • Đề thi {questions.length} câu
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-between sm:justify-end flex-wrap">
            {/* Sound Toggle Button */}
            <button
              type="button"
              onClick={toggleSound}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                soundEnabled
                  ? 'bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100'
                  : 'bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200'
              }`}
              title={soundEnabled ? 'Đang bật âm thanh (Click để tắt)' : 'Đang tắt âm thanh (Click để bật)'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-amber-600" /> : <VolumeX className="w-4 h-4" />}
              <span className="hidden sm:inline">{soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}</span>
            </button>

            {/* Timer */}
            {config.enableTimer ? (
              <div
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl font-mono font-bold text-sm sm:text-base border ${
                  secondsRemaining < 180
                    ? 'bg-rose-50 text-rose-700 border-rose-200 animate-pulse'
                    : secondsRemaining < 600
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'bg-slate-100 text-slate-800 border-slate-200'
                }`}
              >
                <Clock className="w-4 h-4 text-amber-600" />
                <span>{formatTime(secondsRemaining)}</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold">
                <Clock className="w-3.5 h-3.5 text-emerald-600" />
                <span>Thời gian: {formatTime(elapsedSeconds)}</span>
              </div>
            )}

            {/* Mobile Question Palette Toggle */}
            <button
              type="button"
              onClick={() => setShowPaletteMobile(!showPaletteMobile)}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Danh sách ({answeredCount}/{questions.length})</span>
            </button>

            {/* Finish Button */}
            <button
              id="submit-quiz-top-btn"
              type="button"
              onClick={() => setShowConfirmModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-xs transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Nộp bài</span>
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-3">
          <div className="flex justify-between text-xs text-slate-500 font-medium mb-1.5">
            <span>
              Tiến độ làm bài: <strong className="text-emerald-800">{answeredCount}/{questions.length} câu</strong> ({Math.round((answeredCount / questions.length) * 100)}%)
            </span>
            <span>Câu {currentIndex + 1} / {questions.length}</span>
          </div>
          <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-amber-500 transition-all duration-300 rounded-full"
              style={{ width: `${(answeredCount / questions.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Grid: Question Content & Question Palette */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left 3 cols: Question Card */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-xs">
            {/* Question Header */}
            <div className="flex items-center justify-between gap-2 flex-wrap mb-4 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-xs font-extrabold tracking-wide shadow-xs">
                  CÂU {currentIndex + 1}
                </span>
                <span className="text-xs text-slate-600 font-semibold">
                  {getChapterTitle(currentQuestion.chapterId)}
                </span>
                {getLevelBadge(currentQuestion.level)}
              </div>

              {/* Flag bookmark button */}
              <button
                type="button"
                onClick={handleToggleFlag}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  flaggedQuestions[currentQuestion.id]
                    ? 'bg-amber-100 text-amber-900 border border-amber-300'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-transparent'
                }`}
              >
                <Flag className="w-3.5 h-3.5 text-amber-600" />
                <span>
                  {flaggedQuestions[currentQuestion.id] ? 'Đã đánh dấu' : 'Đánh dấu xem lại'}
                </span>
              </button>
            </div>

            {/* Question Text */}
            <div className="text-slate-900 font-medium text-base sm:text-lg leading-relaxed mb-6">
              <MathRenderer text={currentQuestion.content} />
            </div>

            {/* Options List */}
            <div className="space-y-3">
              {currentQuestion.options.map((optionText, optIndex) => {
                const isSelected = selectedAnswer === optIndex;
                const letter = String.fromCharCode(65 + optIndex); // A, B, C, D
                const isCorrectOption = optIndex === currentQuestion.correctAnswer;

                // Determine styling based on whether question is locked (answered)
                let buttonStyle = 'border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/40 bg-white cursor-pointer';
                let letterStyle = 'bg-slate-100 text-slate-700 group-hover:bg-emerald-100 group-hover:text-emerald-800';

                if (isAnswerLocked) {
                  // LOCKED STATE - No cursor pointer, no changes allowed
                  if (isCorrectOption) {
                    // Correct answer: highlight in emerald green
                    buttonStyle = 'border-emerald-600 bg-emerald-50/90 ring-2 ring-emerald-600/30 text-emerald-950 font-semibold shadow-xs cursor-default';
                    letterStyle = 'bg-emerald-600 text-white';
                  } else if (isSelected && !isCurrentCorrect) {
                    // Student's wrong selection: highlight in soft rose
                    buttonStyle = 'border-rose-400 bg-rose-50/80 ring-1 ring-rose-400/30 text-rose-950 font-medium cursor-default';
                    letterStyle = 'bg-rose-600 text-white';
                  } else {
                    // Other options: softened
                    buttonStyle = 'opacity-55 border-slate-200 bg-slate-50/60 text-slate-500 cursor-not-allowed';
                    letterStyle = 'bg-slate-100 text-slate-400';
                  }
                } else if (isSelected) {
                  buttonStyle = 'border-emerald-600 bg-emerald-50/80 shadow-xs ring-1 ring-emerald-600';
                  letterStyle = 'bg-emerald-600 text-white';
                }

                return (
                  <button
                    key={optIndex}
                    type="button"
                    disabled={isAnswerLocked}
                    onClick={() => handleSelectOption(optIndex)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-start justify-between gap-3.5 group ${buttonStyle}`}
                  >
                    <div className="flex items-start gap-3.5 flex-1">
                      <span
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${letterStyle}`}
                      >
                        {letter}
                      </span>
                      <div className="text-sm sm:text-base font-normal pt-0.5 flex-1">
                        <MathRenderer text={optionText} />
                      </div>
                    </div>

                    {/* Locked feedback badges on individual options */}
                    {isAnswerLocked && (
                      <div className="shrink-0 pt-0.5">
                        {isCorrectOption && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-600 text-white shadow-xs">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Đáp án đúng</span>
                          </span>
                        )}
                        {isSelected && !isCorrectOption && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200">
                            <XCircle className="w-3.5 h-3.5 text-rose-600" />
                            <span>Em đã chọn</span>
                          </span>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Feedback Banner (When Answered & Locked) */}
            {isAnswerLocked && (
              <div className="mt-5 space-y-3">
                {isCurrentCorrect ? (
                  <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 border-2 border-emerald-500 shadow-sm">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                        <Sparkles className="w-5 h-5 text-amber-300" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-base font-extrabold text-emerald-950">
                            🎉 Xuất sắc! Em đã trả lời hoàn toàn chính xác!
                          </h4>
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
                            👏 Tiếng vỗ tay & Tung hoa chúc mừng!
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-emerald-800 mt-1 leading-relaxed">
                          Em nắm bài rất vững. Hệ thống đã khóa đáp án của câu hỏi này. Hãy bấm <strong>Câu tiếp theo</strong> để tiếp tục chinh phục đề thi!
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 border-2 border-amber-500 shadow-sm">
                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                        <Music className="w-5 h-5 text-amber-100" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-base font-extrabold text-amber-950">
                            💪 Chưa chính xác rồi, đừng nản lòng nhé!
                          </h4>
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-200 text-amber-900 border border-amber-300">
                            🎵 Điệu nhạc khích lệ tinh thần!
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-amber-900 mt-1 leading-relaxed">
                          Đáp án đúng là <strong className="text-emerald-800 font-extrabold underline">Đáp án {String.fromCharCode(65 + currentQuestion.correctAnswer)}</strong>. Sai sót là người bạn giúp ta tiến bộ, em hãy đọc kĩ lời giải chi tiết bên dưới để nắm chắc phương pháp nhé!
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Instant Solution Viewer */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5 uppercase tracking-wide">
                      <Lightbulb className="w-4 h-4 text-amber-500" />
                      Lời giải chi tiết từ Thầy giáo Ths. Phạm Ngọc Thái:
                    </span>
                    <span className="text-2xs font-semibold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                      Đáp án đúng: {String.fromCharCode(65 + currentQuestion.correctAnswer)}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm text-slate-700 leading-relaxed pt-1 border-t border-slate-200/60">
                    <MathRenderer text={currentQuestion.explanation} />
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Question Navigation Buttons */}
            <div className="flex items-center justify-between gap-3 mt-8 pt-5 border-t border-slate-100">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex(prev => prev - 1)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition-colors ${
                  currentIndex === 0
                    ? 'opacity-40 cursor-not-allowed text-slate-400 bg-slate-100'
                    : 'text-slate-700 bg-slate-100 hover:bg-slate-200 cursor-pointer'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Câu trước</span>
              </button>

              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex(prev => prev + 1)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white transition-all cursor-pointer shadow-xs"
                >
                  <span>Câu tiếp theo</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowConfirmModal(true)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-gradient-to-r from-emerald-600 via-teal-600 to-amber-600 hover:from-emerald-700 hover:to-amber-700 text-white transition-all cursor-pointer shadow-xs"
                >
                  <Send className="w-4 h-4" />
                  <span>Hoàn thành & Nộp bài</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right 1 col: Question Palette (Desktop & Mobile drawer) */}
        <div
          className={`${
            showPaletteMobile ? 'block' : 'hidden lg:block'
          } lg:col-span-1 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs self-start`}
        >
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <LayoutGrid className="w-4 h-4 text-emerald-600" />
              Bảng câu hỏi
            </h3>
            <span className="text-xs font-bold text-emerald-700">
              {answeredCount}/{questions.length}
            </span>
          </div>

          {/* Palette Legend */}
          <div className="grid grid-cols-2 gap-2 text-2xs text-slate-600 mb-4 pb-3 border-b border-slate-100 font-medium">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-xs bg-emerald-600 shrink-0" />
              <span>Đã trả lời</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-xs bg-slate-100 border border-slate-300 shrink-0" />
              <span>Chưa làm</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-xs ring-2 ring-amber-500 bg-white shrink-0" />
              <span>Đang xem</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-xs bg-amber-400 shrink-0" />
              <span>Đánh dấu</span>
            </div>
          </div>

          {/* Question Grid Buttons */}
          <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2 max-h-[380px] overflow-y-auto pr-1">
            {questions.map((q, idx) => {
              const isAnswered = userAnswers[q.id] !== undefined && userAnswers[q.id] !== null;
              const isCurrent = idx === currentIndex;
              const isFlagged = flaggedQuestions[q.id];

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setCurrentIndex(idx);
                    setShowPaletteMobile(false);
                  }}
                  className={`h-9 rounded-lg font-bold text-xs relative flex items-center justify-center transition-all cursor-pointer ${
                    isCurrent
                      ? 'ring-2 ring-amber-500 ring-offset-2 border-amber-500 font-black shadow-xs'
                      : ''
                  } ${
                    isAnswered
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  <span>{idx + 1}</span>
                  {isFlagged && (
                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-full border-2 border-white" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowConfirmModal(true)}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs"
            >
              <Send className="w-4 h-4" />
              <span>Nộp bài kiểm tra</span>
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Modal before Submit */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border border-slate-200">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-4 font-bold">
              <AlertCircle className="w-6 h-6 text-emerald-600" />
            </div>

            <h3 className="text-lg font-bold text-slate-900 text-center mb-2">
              Xác nhận nộp bài kiểm tra?
            </h3>

            <div className="bg-slate-50 rounded-xl p-3.5 text-xs sm:text-sm text-slate-600 mb-5 space-y-1.5">
              <p>
                • Đã hoàn thành: <strong className="text-emerald-700">{answeredCount}/{questions.length} câu</strong>
              </p>
              {unansweredCount > 0 ? (
                <p className="text-amber-700 font-medium">
                  • Cảnh báo: Còn <strong>{unansweredCount} câu</strong> em chưa chọn đáp án!
                </p>
              ) : (
                <p className="text-emerald-700 font-semibold">
                  • Em đã trả lời đầy đủ tất cả {questions.length} câu hỏi!
                </p>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="flex-1 py-2.5 px-4 rounded-xl border border-slate-300 text-slate-700 font-semibold text-xs sm:text-sm hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Làm tiếp
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer"
              >
                Xác nhận nộp
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
