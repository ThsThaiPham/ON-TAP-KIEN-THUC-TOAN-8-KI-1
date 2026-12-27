import { Question } from '../../types';
import { generateChapter1Questions } from './chapter1';
import { generateChapter2Questions } from './chapter2';
import { generateChapter3Questions } from './chapter3';
import { generateChapter4Questions } from './chapter4';
import { generateChapter5Questions } from './chapter5';

/**
 * Target distribution: 2,000 total questions across 5 chapters (400 / chapter)
 * Exact 4 : 3 : 3 cognitive level ratio per chapter AND overall:
 * - Nhận biết (40%): 160 / chapter => 800 total
 * - Thông hiểu (30%): 120 / chapter => 600 total
 * - Vận dụng (30%): 120 / chapter => 600 total
 */
const TARGET_PER_CHAPTER = {
  nhan_biet: 160,
  thong_hieu: 120,
  van_dung: 120,
};

export function buildFullQuestionBank(baseQuestions: Question[]): Question[] {
  const existingCounts: Record<string, { nhan_biet: number; thong_hieu: number; van_dung: number }> = {
    'chuong-1': { nhan_biet: 0, thong_hieu: 0, van_dung: 0 },
    'chuong-2': { nhan_biet: 0, thong_hieu: 0, van_dung: 0 },
    'chuong-3': { nhan_biet: 0, thong_hieu: 0, van_dung: 0 },
    'chuong-4': { nhan_biet: 0, thong_hieu: 0, van_dung: 0 },
    'chuong-5': { nhan_biet: 0, thong_hieu: 0, van_dung: 0 },
  };

  for (const q of baseQuestions) {
    if (existingCounts[q.chapterId]) {
      existingCounts[q.chapterId][q.level] += 1;
    }
  }

  const neededFor = (chapterId: string) => ({
    nhan_biet: Math.max(0, TARGET_PER_CHAPTER.nhan_biet - existingCounts[chapterId].nhan_biet),
    thong_hieu: Math.max(0, TARGET_PER_CHAPTER.thong_hieu - existingCounts[chapterId].thong_hieu),
    van_dung: Math.max(0, TARGET_PER_CHAPTER.van_dung - existingCounts[chapterId].van_dung),
  });

  const seenContents = new Set<string>(baseQuestions.map(q => q.content));

  const generated: Question[] = [
    ...generateChapter1Questions(neededFor('chuong-1'), seenContents),
    ...generateChapter2Questions(neededFor('chuong-2'), seenContents),
    ...generateChapter3Questions(neededFor('chuong-3'), seenContents),
    ...generateChapter4Questions(neededFor('chuong-4'), seenContents),
    ...generateChapter5Questions(neededFor('chuong-5'), seenContents),
  ];

  return [...baseQuestions, ...generated];
}
