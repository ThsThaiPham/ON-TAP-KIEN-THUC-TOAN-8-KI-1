import { Question, QuizConfig, QuizResult, LevelFilter } from '../types';
import { QUESTION_BANK } from '../data/questionBank';
import { CHAPTERS } from '../data/chapters';

// Fisher-Yates shuffle algorithm
export function shuffleArray<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function filterAvailableQuestions(
  chapterId: string | string[],
  lessonId: string,
  level: LevelFilter
): Question[] {
  let targetChapterIds: string[] = [];
  if (Array.isArray(chapterId)) {
    targetChapterIds = chapterId;
  } else if (chapterId && chapterId !== 'all') {
    targetChapterIds = chapterId.split(',').map(s => s.trim()).filter(Boolean);
  }

  return QUESTION_BANK.filter(q => {
    // Check chapter
    if (targetChapterIds.length > 0 && !targetChapterIds.includes('all')) {
      if (!targetChapterIds.includes(q.chapterId)) {
        return false;
      }
    }
    // Check lesson
    if (lessonId !== 'all' && q.lessonId && q.lessonId !== lessonId) {
      return false;
    }
    // Check level
    if (level !== 'tong_hop' && q.level !== level) {
      return false;
    }
    return true;
  });
}

export function generateQuiz(config: QuizConfig): Question[] {
  const chapterScope = config.chapterIds && config.chapterIds.length > 0
    ? config.chapterIds
    : config.chapterId;

  let pool = filterAvailableQuestions(chapterScope, config.lessonId, config.level);

  // Fallback if strictly filtered pool has fewer questions than requested
  if (pool.length < config.questionCount) {
    if (config.lessonId !== 'all') {
      // expand to whole chapter(s)
      pool = filterAvailableQuestions(chapterScope, 'all', config.level);
    }
    if (pool.length < config.questionCount && config.chapterId !== 'all') {
      // expand to all chapters
      pool = filterAvailableQuestions('all', 'all', config.level);
    }
    if (pool.length < config.questionCount && config.level !== 'tong_hop') {
      // expand to all levels
      pool = filterAvailableQuestions(chapterScope, 'all', 'tong_hop');
    }
  }

  // If level is 'tong_hop', try to sample proportionately
  if (config.level === 'tong_hop') {
    const nbList = shuffleArray(pool.filter(q => q.level === 'nhan_biet'));
    const thList = shuffleArray(pool.filter(q => q.level === 'thong_hieu'));
    const vdList = shuffleArray(pool.filter(q => q.level === 'van_dung'));

    const count = Math.min(config.questionCount, pool.length);
    const nbTarget = Math.round(count * 0.4);
    const thTarget = Math.round(count * 0.4);
    const vdTarget = count - nbTarget - thTarget;

    const selected: Question[] = [];
    selected.push(...nbList.slice(0, nbTarget));
    selected.push(...thList.slice(0, thTarget));
    selected.push(...vdList.slice(0, vdTarget));

    // If still missing due to small sub-pool, fill with remaining
    const remaining = shuffleArray(pool.filter(q => !selected.includes(q)));
    while (selected.length < count && remaining.length > 0) {
      selected.push(remaining.pop()!);
    }

    // Shuffle options of each question to prevent bias, adjusting correctAnswer index
    return shuffleArray(selected).map(q => {
      // Shuffle options while tracking the correct one
      const pairs = q.options.map((opt, idx) => ({ text: opt, isCorrect: idx === q.correctAnswer }));
      const shuffledPairs = shuffleArray(pairs);
      const newCorrectIndex = shuffledPairs.findIndex(p => p.isCorrect);

      return {
        ...q,
        options: shuffledPairs.map(p => p.text),
        correctAnswer: newCorrectIndex,
      };
    });
  }

  // Otherwise, sample randomly from pool
  const shuffledPool = shuffleArray(pool);
  const count = Math.min(config.questionCount, shuffledPool.length);
  const selected = shuffledPool.slice(0, count);

  return selected.map(q => {
    const pairs = q.options.map((opt, idx) => ({ text: opt, isCorrect: idx === q.correctAnswer }));
    const shuffledPairs = shuffleArray(pairs);
    const newCorrectIndex = shuffledPairs.findIndex(p => p.isCorrect);

    return {
      ...q,
      options: shuffledPairs.map(p => p.text),
      correctAnswer: newCorrectIndex,
    };
  });
}

export function calculateQuizResult(
  config: QuizConfig,
  questions: Question[],
  userAnswers: { [questionId: string]: number | null },
  timeSpentSeconds: number
): QuizResult {
  let correctCount = 0;

  const byLevel = {
    nhan_biet: { total: 0, correct: 0 },
    thong_hieu: { total: 0, correct: 0 },
    van_dung: { total: 0, correct: 0 },
  };

  const byChapter: { [chapterId: string]: { total: number; correct: number; title: string } } = {};

  // Initialize chapters
  CHAPTERS.forEach(chap => {
    byChapter[chap.id] = { total: 0, correct: 0, title: chap.shortTitle };
  });

  questions.forEach(q => {
    const isCorrect = userAnswers[q.id] === q.correctAnswer;
    if (isCorrect) correctCount++;

    // by level
    if (byLevel[q.level]) {
      byLevel[q.level].total += 1;
      if (isCorrect) byLevel[q.level].correct += 1;
    }

    // by chapter
    if (!byChapter[q.chapterId]) {
      byChapter[q.chapterId] = { total: 0, correct: 0, title: q.chapterId };
    }
    byChapter[q.chapterId].total += 1;
    if (isCorrect) byChapter[q.chapterId].correct += 1;
  });

  const total = questions.length;
  const rawScore = total > 0 ? (correctCount / total) * 10 : 0;
  const score = Math.round(rawScore * 10) / 10;

  return {
    id: 'quiz-' + Date.now(),
    date: new Date().toISOString(),
    student: config.student,
    config,
    questions,
    userAnswers,
    score,
    totalQuestions: total,
    timeSpentSeconds,
    byLevel,
    byChapter,
  };
}

export function getTeacherFeedback(score: number, studentName: string): string {
  const name = studentName.trim() || 'Em';
  if (score >= 9.5) {
    return `Xuất sắc! Thầy chúc mừng ${name}. Em đã nắm rất vững toàn bộ hệ thống kiến thức Toán 8 Kì I, từ lý thuyết cơ bản đến các bài toán vận dụng phức tạp. Hãy tiếp tục duy trì phong độ cao này!`;
  }
  if (score >= 8.0) {
    return `Rất tốt! ${name} nắm chắc các khái niệm, tính chất và kĩ năng biến đổi đại số cũng như chứng minh hình học. Em chỉ cần rà soát lại một vài câu vận dụng và chú ý bẫy đề để đạt điểm 10 tuyệt đối nhé!`;
  }
  if (score >= 6.5) {
    return `Khá tốt! ${name} đã hiểu được phần lớn kiến thức cốt lõi. Tuy nhiên, em cần luyện tập thêm các dạng toán biến đổi hằng đẳng thức, tính chất đường trung bình và phân tích dữ liệu biểu đồ để tự tin hơn.`;
  }
  if (score >= 5.0) {
    return `Đạt yêu cầu! ${name} đã làm được các câu nhận biết cơ bản nhưng còn nhầm lẫn ở mức độ thông hiểu và vận dụng. Em hãy mở phần "Lời giải chi tiết" và xem lại "Lý thuyết trọng tâm" để củng cố các lỗ hổng kiến thức nhé!`;
  }
  return `Cố gắng hơn nữa nhé ${name}! Em nên dành thêm thời gian ôn tập kĩ lại các định nghĩa đơn thức, 7 hằng đẳng thức đáng nhớ và tính chất các hình tứ giác. Thầy tin rằng luyện tập kiên trì sẽ giúp em tiến bộ nhanh chóng!`;
}
