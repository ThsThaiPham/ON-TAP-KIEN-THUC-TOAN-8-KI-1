import * as XLSX from 'xlsx';
import { QuizResult } from '../types';
import { getRankDetails } from '../components/CertificateCard';
import { CHAPTERS } from '../data/chapters';

/**
 * Formats seconds into "X phút Y giây"
 */
function formatTimeSpent(seconds: number): string {
  if (!seconds || seconds <= 0) return '0 giây';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs} giây`;
  if (secs === 0) return `${mins} phút`;
  return `${mins} phút ${secs} giây`;
}

/**
 * Formats ISO date string to DD/MM/YYYY HH:mm:ss
 */
function formatDateTime(isoOrDateStr: string): string {
  try {
    const d = new Date(isoOrDateStr);
    if (isNaN(d.getTime())) return isoOrDateStr;
    const pad = (n: number) => n.toString().padStart(2, '0');
    const day = pad(d.getDate());
    const month = pad(d.getMonth() + 1);
    const year = d.getFullYear();
    const hours = pad(d.getHours());
    const minutes = pad(d.getMinutes());
    const seconds = pad(d.getSeconds());
    return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
  } catch {
    return isoOrDateStr;
  }
}

/**
 * Translates level filter to Vietnamese
 */
function getLevelName(level: string): string {
  switch (level) {
    case 'nhan_biet':
      return 'Nhận biết';
    case 'thong_hieu':
      return 'Thông hiểu';
    case 'van_dung':
      return 'Vận dụng';
    case 'tong_hop':
    default:
      return 'Tổng hợp 3 mức độ';
  }
}

/**
 * Translates chapter scope to Vietnamese
 */
function getChapterScope(chapterId: string): string {
  if (!chapterId || chapterId === 'all') {
    return 'Toàn bộ 5 chương kì I';
  }
  if (chapterId.includes(',')) {
    const ids = chapterId.split(',').map(s => s.trim()).filter(Boolean);
    return ids
      .map(id => {
        const match = CHAPTERS.find(c => c.id === id);
        return match ? match.shortTitle : id;
      })
      .join(', ');
  }
  switch (chapterId) {
    case 'chuong-1':
    case 'chuong1':
      return 'Chương I: Đa thức';
    case 'chuong-2':
    case 'chuong2':
      return 'Chương II: Hằng đẳng thức';
    case 'chuong-3':
    case 'chuong3':
      return 'Chương III: Tứ giác';
    case 'chuong-4':
    case 'chuong4':
      return 'Chương IV: Định lí Thalès';
    case 'chuong-5':
    case 'chuong5':
      return 'Chương V: Dữ liệu & Biểu đồ';
    default:
      return chapterId;
  }
}

/**
 * Export full test history to Excel (.xlsx)
 */
export function exportQuizHistoryToExcel(history: QuizResult[]): void {
  if (!history || history.length === 0) {
    alert('Chưa có dữ liệu bài làm nào để xuất file Excel.');
    return;
  }

  // 1. Prepare main table data
  const rows = history.map((item, index) => {
    const correctCount = item.questions.filter(
      q => item.userAnswers[q.id] === q.correctAnswer
    ).length;
    const accuracyPercent =
      item.totalQuestions > 0 ? Math.round((correctCount / item.totalQuestions) * 100) : 0;
    const rankInfo = getRankDetails(accuracyPercent);
    const certId = `KNTT-T8-${(item.id || '').replace(/[^a-zA-Z0-9]/g, '').slice(-6).toUpperCase() || '888888'}`;

    return {
      'STT': index + 1,
      'Họ và tên học sinh': item.student.name || 'Học sinh',
      'Lớp': item.student.grade || '8',
      'Thời gian nộp bài': formatDateTime(item.date || (item as any).completedAt || new Date().toISOString()),
      'Điểm số (/10)': Number(item.score.toFixed(1)),
      'Tỉ lệ đúng (%)': `${accuracyPercent}%`,
      'Số câu đúng': correctCount,
      'Tổng số câu': item.totalQuestions,
      'Xếp loại': rankInfo.rank,
      'Thời gian làm bài': formatTimeSpent(item.timeSpentSeconds),
      'Mức độ đề': getLevelName(item.config.level),
      'Phạm vi ôn tập': getChapterScope(item.config.chapterId),
      'Nhận biết (Đúng/Tổng)': `${item.byLevel?.nhan_biet?.correct ?? 0}/${item.byLevel?.nhan_biet?.total ?? 0}`,
      'Thông hiểu (Đúng/Tổng)': `${item.byLevel?.thong_hieu?.correct ?? 0}/${item.byLevel?.thong_hieu?.total ?? 0}`,
      'Vận dụng (Đúng/Tổng)': `${item.byLevel?.van_dung?.correct ?? 0}/${item.byLevel?.van_dung?.total ?? 0}`,
      'Mã chứng nhận': certId,
      'Giáo viên phụ trách': 'Thầy giáo Ths. Phạm Ngọc Thái',
    };
  });

  // 2. Prepare summary statistics sheet
  const totalAttempts = history.length;
  const avgScore = Number(
    (history.reduce((sum, h) => sum + (h.score || 0), 0) / totalAttempts).toFixed(2)
  );
  const maxScore = Math.max(...history.map(h => h.score || 0));
  const minScore = Math.min(...history.map(h => h.score || 0));

  const countByRank = {
    'Xuất sắc': 0,
    'Giỏi': 0,
    'Khá': 0,
    'Đạt': 0,
    'Chưa đạt': 0,
  };

  history.forEach(item => {
    const correctCount = item.questions.filter(
      q => item.userAnswers[q.id] === q.correctAnswer
    ).length;
    const accuracy = item.totalQuestions > 0 ? Math.round((correctCount / item.totalQuestions) * 100) : 0;
    const r = getRankDetails(accuracy).rank;
    if (countByRank[r] !== undefined) {
      countByRank[r]++;
    }
  });

  const statsRows = [
    { 'Chỉ số thống kê': 'BỘ GIÁO DỤC VÀ ĐÀO TẠO', 'Giá trị': 'CHƯƠNG TRÌNH GDPT 2018 - MÔN TOÁN 8' },
    { 'Chỉ số thống kê': 'Bộ sách giáo khoa', 'Giá trị': 'Kết nối tri thức với cuộc sống (Tập 1)' },
    { 'Chỉ số thống kê': 'Giáo viên biên soạn', 'Giá trị': 'Thầy giáo Ths. Phạm Ngọc Thái' },
    { 'Chỉ số thống kê': 'Thời gian xuất báo cáo', 'Giá trị': formatDateTime(new Date().toISOString()) },
    { 'Chỉ số thống kê': '-------------------------', 'Giá trị': '-------------------------' },
    { 'Chỉ số thống kê': 'Tổng số lượt học sinh làm bài', 'Giá trị': totalAttempts },
    { 'Chỉ số thống kê': 'Điểm số trung bình toàn đợt', 'Giá trị': avgScore },
    { 'Chỉ số thống kê': 'Điểm số cao nhất', 'Giá trị': maxScore },
    { 'Chỉ số thống kê': 'Điểm số thấp nhất', 'Giá trị': minScore },
    { 'Chỉ số thống kê': '-------------------------', 'Giá trị': '-------------------------' },
    { 'Chỉ số thống kê': 'Xếp loại Xuất sắc (≥ 90%)', 'Giá trị': `${countByRank['Xuất sắc']} bài (${Math.round((countByRank['Xuất sắc'] / totalAttempts) * 100)}%)` },
    { 'Chỉ số thống kê': 'Xếp loại Giỏi (80% - <90%)', 'Giá trị': `${countByRank['Giỏi']} bài (${Math.round((countByRank['Giỏi'] / totalAttempts) * 100)}%)` },
    { 'Chỉ số thống kê': 'Xếp loại Khá (70% - <80%)', 'Giá trị': `${countByRank['Khá']} bài (${Math.round((countByRank['Khá'] / totalAttempts) * 100)}%)` },
    { 'Chỉ số thống kê': 'Xếp loại Đạt (50% - <70%)', 'Giá trị': `${countByRank['Đạt']} bài (${Math.round((countByRank['Đạt'] / totalAttempts) * 100)}%)` },
    { 'Chỉ số thống kê': 'Xếp loại Chưa đạt (< 50%)', 'Giá trị': `${countByRank['Chưa đạt']} bài (${Math.round((countByRank['Chưa đạt'] / totalAttempts) * 100)}%)` },
  ];

  // 3. Create Workbook
  const workbook = XLSX.utils.book_new();

  // Sheet 1: Bảng điểm chi tiết
  const worksheetMain = XLSX.utils.json_to_sheet(rows);

  // Set column widths for optimal viewing in Microsoft Excel
  worksheetMain['!cols'] = [
    { wch: 6 },  // STT
    { wch: 25 }, // Họ và tên
    { wch: 8 },  // Lớp
    { wch: 22 }, // Thời gian nộp bài
    { wch: 14 }, // Điểm số
    { wch: 14 }, // Tỉ lệ đúng
    { wch: 12 }, // Số câu đúng
    { wch: 12 }, // Tổng số câu
    { wch: 14 }, // Xếp loại
    { wch: 18 }, // Thời gian làm bài
    { wch: 22 }, // Mức độ đề
    { wch: 28 }, // Phạm vi ôn tập
    { wch: 22 }, // Nhận biết
    { wch: 22 }, // Thông hiểu
    { wch: 22 }, // Vận dụng
    { wch: 18 }, // Mã chứng nhận
    { wch: 30 }, // Giáo viên phụ trách
  ];

  // Sheet 2: Thống kê tổng hợp
  const worksheetStats = XLSX.utils.json_to_sheet(statsRows);
  worksheetStats['!cols'] = [
    { wch: 35 },
    { wch: 45 },
  ];

  XLSX.utils.book_append_sheet(workbook, worksheetMain, 'KetQuaBaiLamHocSinh');
  XLSX.utils.book_append_sheet(workbook, worksheetStats, 'ThongKeBaoCao');

  // 4. Generate filename and download
  const now = new Date();
  const pad = (n: number) => n.toString().padStart(2, '0');
  const fileDateStr = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}`;
  const filename = `Bang_Diem_Toan_8_K1_${fileDateStr}.xlsx`;

  XLSX.writeFile(workbook, filename);
}

/**
 * Export single student result to Excel
 */
export function exportSingleResultToExcel(result: QuizResult): void {
  exportQuizHistoryToExcel([result]);
}
