import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { SetupScreen } from './components/SetupScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { TheoryModal } from './components/TheoryModal';
import { HistoryModal } from './components/HistoryModal';
import { QuizConfig, Question, QuizResult } from './types';
import { generateQuiz, calculateQuizResult } from './utils/quizGenerator';

const STORAGE_KEY_HISTORY = 'toan8_k1_history_v1';
const STORAGE_KEY_STUDENT = 'toan8_k1_student_v1';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'setup' | 'quiz' | 'result'>('setup');
  const [config, setConfig] = useState<QuizConfig | null>(null);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [currentResult, setCurrentResult] = useState<QuizResult | null>(null);

  // History & Persistence
  const [history, setHistory] = useState<QuizResult[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_HISTORY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [savedStudent, setSavedStudent] = useState<{ name: string; grade: string }>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_STUDENT);
      return saved ? JSON.parse(saved) : { name: '', grade: '8A' };
    } catch {
      return { name: '', grade: '8A' };
    }
  });

  // Modals
  const [isTheoryOpen, setIsTheoryOpen] = useState<boolean>(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);

  // Save history on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
    } catch (e) {
      console.error('Failed to save quiz history', e);
    }
  }, [history]);

  // Start new quiz
  const handleStartQuiz = (newConfig: QuizConfig) => {
    setConfig(newConfig);
    // Save student info for next time
    setSavedStudent(newConfig.student);
    try {
      localStorage.setItem(STORAGE_KEY_STUDENT, JSON.stringify(newConfig.student));
    } catch (e) {
      console.error('Failed to save student info', e);
    }

    const generated = generateQuiz(newConfig);
    setActiveQuestions(generated);
    setCurrentScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Finish and compute results
  const handleFinishQuiz = (
    userAnswers: { [questionId: string]: number | null },
    timeSpentSeconds: number
  ) => {
    if (!config) return;

    const result = calculateQuizResult(config, activeQuestions, userAnswers, timeSpentSeconds);
    setCurrentResult(result);
    setHistory(prev => [result, ...prev.slice(0, 499)]); // Keep up to 500 student test attempts
    setCurrentScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Re-attempt same set of questions
  const handleRetrySameQuiz = () => {
    if (activeQuestions.length === 0) {
      setCurrentScreen('setup');
      return;
    }
    setCurrentScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Create new configuration
  const handleNewQuiz = () => {
    setCurrentScreen('setup');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Review past result from history
  const handleSelectHistoryResult = (result: QuizResult) => {
    setCurrentResult(result);
    setCurrentScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Delete single history item
  const handleDeleteHistoryItem = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  // Clear all saved history
  const handleClearHistory = () => {
    if (window.confirm('Thầy/Cô có chắc chắn muốn xóa toàn bộ lịch sử các lần làm bài của học sinh?')) {
      setHistory([]);
      try {
        localStorage.removeItem(STORAGE_KEY_HISTORY);
      } catch (e) {
        console.error('Failed to clear history', e);
      }
    }
  };

  // Reset during active quiz
  const handleResetDuringQuiz = () => {
    if (window.confirm('Em có muốn dừng bài kiểm tra hiện tại để quay lại màn hình chọn đề?')) {
      setCurrentScreen('setup');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-800 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Header */}
      <Header
        onOpenTheory={() => setIsTheoryOpen(true)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onResetQuiz={currentScreen === 'quiz' ? handleResetDuringQuiz : undefined}
        isQuizActive={currentScreen === 'quiz'}
        historyCount={history.length}
      />

      {/* Main Screen Views */}
      <main className="flex-1 pb-12">
        {currentScreen === 'setup' && (
          <SetupScreen
            onStartQuiz={handleStartQuiz}
            savedName={savedStudent.name}
            savedGrade={savedStudent.grade}
            historyCount={history.length}
            onOpenHistory={() => setIsHistoryOpen(true)}
          />
        )}

        {currentScreen === 'quiz' && config && activeQuestions.length > 0 && (
          <QuizScreen
            config={config}
            questions={activeQuestions}
            onFinishQuiz={handleFinishQuiz}
          />
        )}

        {currentScreen === 'result' && currentResult && (
          <ResultScreen
            result={currentResult}
            onRetrySameQuiz={handleRetrySameQuiz}
            onNewQuiz={handleNewQuiz}
            onOpenHistory={() => setIsHistoryOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-slate-200 bg-white text-center text-xs text-slate-500">
        <div className="max-w-4xl mx-auto px-4 space-y-1">
          <p className="font-semibold text-slate-700">
            ỨNG DỤNG ÔN TẬP KIẾN THỨC TOÁN 8 KÌ I • KẾT NỐI TRI THỨC VỚI CUỘC SỐNG
          </p>
          <p>
            Tác giả biên soạn: <strong className="text-slate-800 font-bold">Thầy giáo Ths. Phạm Ngọc Thái</strong>
          </p>
          <p className="text-slate-400">
            Hỗ trợ hiển thị công thức LaTeX chuẩn toán học • Tự động tính điểm và phân tích năng lực học sinh
          </p>
        </div>
      </footer>

      {/* Modals */}
      <TheoryModal isOpen={isTheoryOpen} onClose={() => setIsTheoryOpen(false)} />
      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectResult={handleSelectHistoryResult}
        onClearHistory={handleClearHistory}
        onDeleteResult={handleDeleteHistoryItem}
      />
    </div>
  );
}
