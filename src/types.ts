export type QuestionLevel = 'nhan_biet' | 'thong_hieu' | 'van_dung';

export type LevelFilter = QuestionLevel | 'tong_hop';

export interface Lesson {
  id: string;
  number: number;
  title: string;
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  lessons: Lesson[];
}

export interface Question {
  id: string;
  chapterId: string;
  lessonId?: string;
  level: QuestionLevel;
  content: string; // supports LaTeX formatted with $...$
  options: string[]; // 4 options A, B, C, D
  correctAnswer: number; // 0, 1, 2, 3 (corresponding to A, B, C, D)
  explanation: string; // Detailed step-by-step solution
}

export interface StudentInfo {
  name: string;
  grade: string;
  fullName?: string;
  className?: string;
}

export interface QuizConfig {
  student: StudentInfo;
  chapterId: string; // 'all' or specific chapter id, or comma-separated
  chapterIds?: string[]; // list of selected chapter ids
  lessonId: string; // 'all' or specific lesson id
  level: LevelFilter;
  questionCount: number; // up to 50
  enableTimer?: boolean;
  timedMode?: boolean;
  timeLimitMinutes?: number; // e.g. 15, 30, 45, 60
}

export interface QuestionAnswerState {
  selectedOption: number | null;
  isFlagged?: boolean;
}

export interface QuizResult {
  id: string;
  date: string;
  student: StudentInfo;
  config: QuizConfig;
  questions: Question[];
  userAnswers: { [questionId: string]: number | null };
  score: number;
  totalQuestions: number;
  timeSpentSeconds: number;
  byLevel: {
    nhan_biet: { total: number; correct: number };
    thong_hieu: { total: number; correct: number };
    van_dung: { total: number; correct: number };
  };
  byChapter: {
    [chapterId: string]: { total: number; correct: number; title: string };
  };
}
