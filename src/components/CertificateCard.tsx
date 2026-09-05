import React, { useMemo, useState } from 'react';
import {
  Award,
  Download,
  Printer,
  Sparkles,
  Maximize2,
  Minimize2,
  FileSpreadsheet,
  Star,
  ShieldCheck,
} from 'lucide-react';
import { QuizResult } from '../types';
import { downloadCertificatePNG, CertificateData } from '../utils/certificateDownload';
import { exportSingleResultToExcel } from '../utils/excelExport';

interface CertificateCardProps {
  result: QuizResult;
}

export type CertificateRank = 'Xuất sắc' | 'Giỏi' | 'Khá' | 'Đạt' | 'Chưa đạt';

export function getRankDetails(accuracyPercent: number): {
  rank: CertificateRank;
  badgeBg: string;
  badgeBorder: string;
  textColor: string;
  bannerGradient: string;
  sealColor: string;
  comment: string;
} {
  if (accuracyPercent >= 90) {
    return {
      rank: 'Xuất sắc',
      badgeBg: 'bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-amber-950',
      badgeBorder: 'border-amber-400',
      textColor: 'text-amber-800',
      bannerGradient: 'from-amber-500 via-yellow-500 to-amber-600',
      sealColor: 'from-yellow-400 to-amber-500',
      comment: 'Thành tích vượt bậc! Em đã làm chủ toàn diện các chuyên đề trọng tâm môn Toán 8 Kì I.',
    };
  }
  if (accuracyPercent >= 80) {
    return {
      rank: 'Giỏi',
      badgeBg: 'bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-700 text-white',
      badgeBorder: 'border-emerald-500',
      textColor: 'text-emerald-800',
      bannerGradient: 'from-emerald-600 via-teal-600 to-emerald-700',
      sealColor: 'from-emerald-400 to-teal-600',
      comment: 'Kết quả rất xuất sắc! Em có tư duy toán học nhanh nhạy và nắm chắc kiến thức căn bản.',
    };
  }
  if (accuracyPercent >= 70) {
    return {
      rank: 'Khá',
      badgeBg: 'bg-gradient-to-r from-sky-600 via-blue-500 to-cyan-600 text-white',
      badgeBorder: 'border-sky-500',
      textColor: 'text-sky-800',
      bannerGradient: 'from-sky-600 via-blue-600 to-cyan-700',
      sealColor: 'from-sky-400 to-blue-600',
      comment: 'Kết quả khá tốt! Hãy tiếp tục rèn luyện thêm các bài toán vận dụng để đạt điểm tối đa.',
    };
  }
  if (accuracyPercent >= 50) {
    return {
      rank: 'Đạt',
      badgeBg: 'bg-gradient-to-r from-amber-600 via-orange-500 to-amber-700 text-white',
      badgeBorder: 'border-amber-500',
      textColor: 'text-amber-800',
      bannerGradient: 'from-amber-600 via-orange-600 to-amber-700',
      sealColor: 'from-amber-400 to-orange-500',
      comment: 'Đã hoàn thành chuẩn kiến thức cơ bản! Em nên ôn luyện thêm các dạng biến đổi nâng cao.',
    };
  }
  return {
    rank: 'Chưa đạt',
    badgeBg: 'bg-gradient-to-r from-rose-600 via-pink-600 to-red-600 text-white',
    badgeBorder: 'border-rose-500',
    textColor: 'text-rose-800',
    bannerGradient: 'from-rose-600 via-red-600 to-rose-700',
    sealColor: 'from-rose-400 to-red-600',
    comment: 'Chưa đạt yêu cầu tối thiểu. Đừng nản lòng, hãy xem lại lời giải chi tiết và thử sức lại nhé!',
  };
}

export const CertificateCard: React.FC<CertificateCardProps> = ({ result }) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const correctCount = useMemo(() => {
    return result.questions.filter(q => result.userAnswers[q.id] === q.correctAnswer).length;
  }, [result]);

  const accuracyPercent = useMemo(() => {
    if (result.totalQuestions === 0) return 0;
    return Math.round((correctCount / result.totalQuestions) * 100);
  }, [correctCount, result.totalQuestions]);

  const rankInfo = useMemo(() => {
    return getRankDetails(accuracyPercent);
  }, [accuracyPercent]);

  // Formatted date string
  const dateStr = useMemo(() => {
    const rawDate = result.date || (result as any).completedAt || Date.now();
    const d = new Date(rawDate);
    const validDate = isNaN(d.getTime()) ? new Date() : d;
    return `Ngày ${validDate.getDate()} tháng ${validDate.getMonth() + 1} năm ${validDate.getFullYear()}`;
  }, [result.date, (result as any).completedAt]);

  const certId = useMemo(() => {
    const rawId = result.id.replace(/[^a-zA-Z0-9]/g, '').slice(-6).toUpperCase();
    return `KNTT-T8-${rawId || '888888'}`;
  }, [result.id]);

  const handleDownload = () => {
    setIsDownloading(true);
    try {
      const data: CertificateData = {
        studentName: result.student.name || 'Học sinh',
        studentGrade: result.student.grade || '8',
        score: result.score,
        accuracyPercent,
        rank: rankInfo.rank,
        dateStr,
        certificateId: certId,
        totalQuestions: result.totalQuestions,
        correctQuestions: correctCount,
      };
      downloadCertificatePNG(data);
    } catch (err) {
      console.error('Download certificate error', err);
    } finally {
      setTimeout(() => setIsDownloading(false), 800);
    }
  };

  const certificateContent = (
    <div
      id="certificate-print-area"
      className="relative w-full aspect-[16/9] bg-[#fdfbf7] text-slate-900 rounded-2xl sm:rounded-3xl border-8 sm:border-12 border-emerald-850 shadow-2xl p-3 sm:p-6 md:p-8 flex flex-col justify-between overflow-hidden select-none"
      style={{
        borderColor: '#064e3b',
        boxShadow: '0 25px 50px -12px rgba(6, 78, 59, 0.25)',
      }}
    >
      {/* Inner Inlaid Golden & Green Borders */}
      <div className="absolute inset-1 sm:inset-2 md:inset-3 border-2 border-amber-500 rounded-xl sm:rounded-2xl pointer-events-none" />
      <div className="absolute inset-2 sm:inset-3 md:inset-4 border border-emerald-500/40 rounded-lg sm:rounded-xl pointer-events-none" />

      {/* Watermark subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.035] pointer-events-none bg-[radial-gradient(#059669_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* Decorative Ornate Corner Accents */}
      <div className="absolute top-3 left-3 sm:top-5 sm:left-5 text-amber-600 font-serif text-xs sm:text-base pointer-events-none">
        ✦ ❖
      </div>
      <div className="absolute top-3 right-3 sm:top-5 sm:right-5 text-amber-600 font-serif text-xs sm:text-base pointer-events-none">
        ❖ ✦
      </div>
      <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 text-amber-600 font-serif text-xs sm:text-base pointer-events-none">
        ✦ ❖
      </div>
      <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 text-amber-600 font-serif text-xs sm:text-base pointer-events-none">
        ❖ ✦
      </div>

      {/* ================= TOP SECTION: Header & Titles ================= */}
      <div className="relative z-10 text-center space-y-0.5 sm:space-y-1">
        <div className="flex items-center justify-center gap-1 sm:gap-2 text-[8px] sm:text-xs font-bold uppercase tracking-widest text-emerald-800">
          <span>BỘ GIÁO DỤC VÀ ĐÀO TẠO</span>
          <span>•</span>
          <span>KẾT NỐI TRI THỨC VỚI CUỘC SỐNG</span>
        </div>

        <div className="flex items-center justify-center gap-2">
          <div className="h-px w-12 sm:w-24 bg-gradient-to-r from-transparent to-amber-500" />
          <span className="text-[9px] sm:text-xs font-bold text-amber-700 tracking-wide uppercase">
            Hệ thống Khảo thí & Ôn tập Toán 8 Trực tuyến
          </span>
          <div className="h-px w-12 sm:w-24 bg-gradient-to-l from-transparent to-amber-500" />
        </div>

        <h1
          className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-emerald-950 uppercase pt-1 drop-shadow-xs"
          style={{
            fontFamily: "'Times New Roman', Times, 'Playfair Display', serif",
            letterSpacing: '0px',
          }}
        >
          GIẤY CHỨNG NHẬN
        </h1>

        <p className="text-[9px] sm:text-xs md:text-sm font-serif italic text-amber-800 font-semibold tracking-normal">
          HOÀN THÀNH CHƯƠNG TRÌNH ÔN TẬP TOÁN 8 HỌC KÌ I
        </p>
      </div>

      {/* ================= MIDDLE SECTION: Student Information & Rank ================= */}
      <div className="relative z-10 text-center space-y-1 sm:space-y-2 my-auto">
        <p className="text-[9px] sm:text-xs md:text-sm text-slate-600 italic font-serif">
          Chứng nhận trao tặng em:
        </p>

        {/* Student Name */}
        <div className="inline-block relative">
          <h2
            className="text-base sm:text-2xl md:text-3xl lg:text-4xl font-black font-serif text-slate-900 tracking-normal uppercase px-4 py-0.5 border-b-2 border-emerald-600"
            style={{ letterSpacing: '0px' }}
          >
            {result.student.name || 'HỌC SINH LỚP 8'}
          </h2>
        </div>

        <p className="text-[9px] sm:text-xs md:text-sm font-bold text-emerald-800">
          Học sinh Lớp: <span className="underline decoration-amber-500 font-extrabold">{result.student.grade || '8'}</span>
        </p>

        <p className="text-[8px] sm:text-xs md:text-sm text-slate-700 max-w-2xl mx-auto px-4 leading-tight">
          Đã hoàn thành bài kiểm tra đánh giá năng lực môn Toán 8 Kì I (Đa thức, Hằng đẳng thức, Tứ giác, Định lí Thalès, Thu thập & Biểu diễn dữ liệu).
        </p>

        {/* Results Metrics & Rank Banner */}
        <div className="flex items-center justify-center gap-2 sm:gap-6 pt-1 sm:pt-2">
          {/* Score Badge */}
          <div className="bg-white/80 border border-slate-200 px-2 sm:px-4 py-1 sm:py-1.5 rounded-lg sm:rounded-xl shadow-xs">
            <span className="block text-[7px] sm:text-2xs font-semibold text-slate-500 uppercase">
              Điểm số
            </span>
            <span className="text-xs sm:text-base md:text-xl font-black text-emerald-800">
              {result.score} <span className="text-[9px] sm:text-xs font-medium text-slate-400">/ 10</span>
            </span>
          </div>

          {/* Rank Ribbon Badge (Main focus) */}
          <div
            className={`px-3 sm:px-6 py-1 sm:py-2 rounded-xl sm:rounded-2xl shadow-md border ${rankInfo.badgeBorder} ${rankInfo.badgeBg} flex items-center gap-1 sm:gap-2 transform hover:scale-105 transition-transform`}
          >
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 shrink-0 text-white/90" />
            <div className="text-center">
              <span className="block text-[7px] sm:text-2xs font-bold tracking-widest uppercase opacity-90">
                XẾP LOẠI
              </span>
              <span className="text-xs sm:text-base md:text-xl font-black tracking-wider uppercase drop-shadow-xs">
                {rankInfo.rank}
              </span>
            </div>
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 shrink-0 text-white/90" />
          </div>

          {/* Accuracy Badge */}
          <div className="bg-white/80 border border-slate-200 px-2 sm:px-4 py-1 sm:py-1.5 rounded-lg sm:rounded-xl shadow-xs">
            <span className="block text-[7px] sm:text-2xs font-semibold text-slate-500 uppercase">
              Chính xác
            </span>
            <span className="text-xs sm:text-base md:text-xl font-black text-amber-700">
              {accuracyPercent}% <span className="text-[8px] sm:text-2xs font-medium text-slate-400">({correctCount}/{result.totalQuestions})</span>
            </span>
          </div>
        </div>
      </div>

      {/* ================= BOTTOM SECTION: Seals, Signatures & Date ================= */}
      <div className="relative z-10 grid grid-cols-3 items-end pt-2 border-t border-slate-200/80 mt-1 sm:mt-2">
        {/* Left: Golden Medal Seal */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          <div className="relative shrink-0">
            {/* Medal ribbon */}
            <div className="w-7 h-7 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-amber-400 via-yellow-300 to-amber-600 p-0.5 shadow-md flex items-center justify-center">
              <div className="w-full h-full rounded-full border border-white/60 bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-200 flex flex-col items-center justify-center text-amber-950">
                <Star className="w-2.5 h-2.5 sm:w-4 sm:h-4 fill-amber-950 text-amber-950" />
                <span className="text-[6px] sm:text-[8px] font-black uppercase tracking-tighter">
                  KNTT
                </span>
              </div>
            </div>
          </div>
          <div className="text-left hidden sm:block">
            <p className="text-[8px] sm:text-2xs font-mono text-slate-400">
              Mã: {certId}
            </p>
            <p className="text-[8px] sm:text-2xs text-slate-500 italic">
              {dateStr}
            </p>
          </div>
        </div>

        {/* Center: System certification note */}
        <div className="text-center">
          <div className="inline-flex items-center gap-1 text-[7px] sm:text-2xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
            <ShieldCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-600" />
            <span>Chứng thực năng lực GDPT 2018</span>
          </div>
        </div>

        {/* Right: Teacher Signature & Red Stamp */}
        <div className="text-right relative">
          <p className="text-[8px] sm:text-xs font-serif italic text-slate-600">
            Đà Nẵng, {dateStr}
          </p>
          <p className="text-[8px] sm:text-xs font-bold text-emerald-950 uppercase tracking-tight">
            GIÁO VIÊN BIÊN SOẠN
          </p>

          {/* Calligraphic signature simulation */}
          <div className="h-5 sm:h-8 md:h-10 flex items-center justify-end pr-2 font-serif italic font-bold text-xs sm:text-base md:text-lg text-emerald-850 select-none">
            Phạm Ngọc Thái
          </div>

          <p className="text-[9px] sm:text-xs md:text-sm font-extrabold text-slate-900">
            Thầy giáo Ths. Phạm Ngọc Thái
          </p>

          {/* Official Red Stamp overlay */}
          <div className="absolute right-0 bottom-1 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full border-2 border-red-600/80 text-red-600 flex flex-col items-center justify-center pointer-events-none rotate-[-12deg] opacity-85">
            <div className="w-10 h-10 sm:w-14 sm:h-14 md:w-18 md:h-18 rounded-full border border-red-500/60 flex flex-col items-center justify-center p-0.5 text-center">
              <span className="text-[5px] sm:text-[7px] font-black uppercase tracking-tighter">
                CHỨNG NHẬN
              </span>
              <span className="text-[6px] sm:text-[8px] font-black uppercase">
                TOÁN 8
              </span>
              <span className="text-[5px] sm:text-[6px] font-bold">
                THS. PHẠM NGỌC THÁI
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-4 sm:p-7 shadow-lg space-y-4">
      {/* Section Title & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-amber-950 flex items-center justify-center font-bold shadow-xs">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-slate-900 text-base sm:text-lg">
                Giấy Chứng Nhận Hoàn Thành Ôn Tập
              </h3>
              <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${rankInfo.badgeBg} border ${rankInfo.badgeBorder}`}>
                {rankInfo.rank}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Tỉ lệ 16:9 sắc nét, đạt tiêu chuẩn lưu niệm và in ấn khen thưởng học sinh
            </p>
          </div>
        </div>

        {/* Action buttons: Download PNG & Print */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end flex-wrap">
          <button
            type="button"
            onClick={handleDownload}
            disabled={isDownloading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-xs transition-all cursor-pointer disabled:opacity-50"
            title="Tải ảnh giấy chứng nhận tỉ lệ 16:9 độ phân giải cao"
          >
            <Download className="w-4 h-4" />
            <span>{isDownloading ? 'Đang xuất ảnh...' : 'Tải Giấy chứng nhận (PNG 16:9)'}</span>
          </button>

          <button
            type="button"
            onClick={() => exportSingleResultToExcel(result)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            title="Tải về file Excel kết quả bài làm của học sinh"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Tải Excel (.xlsx)</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
            title="In trực tiếp hoặc xuất PDF"
          >
            <Printer className="w-4 h-4 text-slate-600" />
            <span>In / PDF</span>
          </button>

          <button
            type="button"
            onClick={() => setIsFullscreen(true)}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs sm:text-sm transition-colors cursor-pointer"
            title="Phóng to toàn màn hình"
          >
            <Maximize2 className="w-4 h-4" />
            <span className="hidden md:inline">Phóng to</span>
          </button>
        </div>
      </div>

      {/* Rank criteria explainer bar */}
      <div className="bg-slate-50 rounded-xl p-3 text-xs border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-2 text-slate-600">
        <div className="flex items-center gap-2 flex-wrap font-medium">
          <span className="font-bold text-slate-800">Quy chế xếp loại:</span>
          <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300 font-bold">
            ≥ 90%: Xuất sắc
          </span>
          <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold">
            ≥ 80%: Giỏi
          </span>
          <span className="px-2 py-0.5 rounded-md bg-sky-100 text-sky-900 border border-sky-300 font-bold">
            ≥ 70%: Khá
          </span>
          <span className="px-2 py-0.5 rounded-md bg-orange-100 text-orange-900 border border-orange-300 font-bold">
            ≥ 50%: Đạt
          </span>
          <span className="px-2 py-0.5 rounded-md bg-rose-100 text-rose-900 border border-rose-300 font-bold">
            &lt; 50%: Chưa đạt
          </span>
        </div>
        <div className="text-emerald-800 font-semibold text-2xs md:text-xs">
          Kết quả của em: <strong className="font-bold">{accuracyPercent}%</strong> ➔ Xếp loại:{' '}
          <strong className="underline font-black">{rankInfo.rank}</strong>
        </div>
      </div>

      {/* Primary Certificate Display (Exact 16:9 Aspect Ratio) */}
      <div className="w-full flex justify-center py-2">
        <div className="w-full max-w-4xl">{certificateContent}</div>
      </div>

      {/* Teacher remark for this rank */}
      <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200/80 flex items-center gap-3 text-xs text-emerald-900">
        <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
        <div>
          <strong>Lời chúc từ Thầy giáo Ths. Phạm Ngọc Thái: </strong>
          <span>{rankInfo.comment}</span>
        </div>
      </div>

      {/* Fullscreen Preview Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm p-4 sm:p-8 flex flex-col items-center justify-center overflow-y-auto">
          <div className="w-full max-w-5xl flex items-center justify-between pb-3 text-white">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              <span className="font-bold text-sm sm:text-base">
                Giấy Chứng Nhận Toán 8 Kì I (Tỉ lệ 16:9)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Tải ảnh PNG</span>
              </button>
              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white cursor-pointer"
                title="Đóng"
              >
                <Minimize2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="w-full max-w-5xl my-auto">{certificateContent}</div>
        </div>
      )}
    </div>
  );
};
