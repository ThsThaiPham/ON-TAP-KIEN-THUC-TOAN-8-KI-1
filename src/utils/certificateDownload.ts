/**
 * High-resolution 16:9 Canvas Certificate Generator & Downloader (1920x1080)
 */

export interface CertificateData {
  studentName: string;
  studentGrade: string;
  score: number;
  accuracyPercent: number;
  rank: 'Xuất sắc' | 'Giỏi' | 'Khá' | 'Đạt' | 'Chưa đạt';
  dateStr: string;
  certificateId: string;
  totalQuestions: number;
  correctQuestions: number;
}

const CERTIFICATE_LOGO_PATH = '/assets/aistudio/LOGO_TP_efed936f.jpg';
const SERIF_FONT = '"Noto Serif", "Times New Roman", Times, serif';
const SANS_FONT = '"Be Vietnam Pro", "Segoe UI", Arial, sans-serif';

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function nfc(text: string): string {
  return (text || '').normalize('NFC');
}

export async function downloadCertificatePNG(data: CertificateData): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Continue with fallback fonts if font loading fails
    }
  }

  const logoImg = await loadImage(CERTIFICATE_LOGO_PATH);

  const canvas = document.createElement('canvas');
  canvas.width = 1920;
  canvas.height = 1080; // Exact 16:9
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = 1920;
  const h = 1080;

  // 1. Background (Warm subtle ivory parchment)
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, '#fdfbf7');
  bgGrad.addColorStop(0.5, '#f7f3e8');
  bgGrad.addColorStop(1, '#fbf8ee');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle geometric grid watermark
  ctx.strokeStyle = 'rgba(16, 185, 129, 0.04)';
  ctx.lineWidth = 1;
  const gridSize = 40;
  for (let x = 0; x < w; x += gridSize) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += gridSize) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // 2. Outer Border (Rich Emerald Green with Gold inlays)
  ctx.strokeStyle = '#065f46'; // emerald-800
  ctx.lineWidth = 14;
  ctx.strokeRect(40, 40, w - 80, h - 80);

  ctx.strokeStyle = '#d97706'; // amber-600 gold line
  ctx.lineWidth = 4;
  ctx.strokeRect(56, 56, w - 112, h - 112);

  ctx.strokeStyle = '#10b981'; // emerald-500 thin line
  ctx.lineWidth = 1.5;
  ctx.strokeRect(66, 66, w - 132, h - 132);

  // Corner ornaments (skip top-left ornament when logo occupies that corner)
  if (!logoImg) {
    drawCornerOrnament(ctx, 68, 68, 1, 1);
  }
  drawCornerOrnament(ctx, w - 68, 68, -1, 1);
  drawCornerOrnament(ctx, 68, h - 68, 1, -1);
  drawCornerOrnament(ctx, w - 68, h - 68, -1, -1);

  // 2b. Top-Left Circular Logo Emblem
  if (logoImg) {
    drawCircularLogo(ctx, logoImg, 185, 185, 92);
  }

  // 3. Top Header (strictly 0px letterSpacing for crisp Vietnamese diacritics)
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.letterSpacing = '0px';

  ctx.font = `700 22px ${SANS_FONT}`;
  ctx.fillStyle = '#065f46';
  ctx.fillText(
    nfc('BỘ GIÁO DỤC VÀ ĐÀO TẠO • KẾT NỐI TRI THỨC VỚI CUỘC SỐNG'),
    w / 2,
    115,
    1260
  );

  ctx.font = `700 19px ${SANS_FONT}`;
  ctx.fillStyle = '#b45309';
  ctx.fillText(
    nfc('HỆ THỐNG KHẢO THÍ & ÔN TẬP TOÁN 8 TRỰC TUYẾN'),
    w / 2,
    150,
    1260
  );

  // Divider line with center star
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 260, 178);
  ctx.lineTo(w / 2 - 48, 178);
  ctx.moveTo(w / 2 + 48, 178);
  ctx.lineTo(w / 2 + 260, 178);
  ctx.stroke();

  ctx.fillStyle = '#d97706';
  ctx.font = `20px ${SERIF_FONT}`;
  ctx.fillText('✦ ❖ ✦', w / 2, 178);

  // 4. Certificate Main Title
  ctx.letterSpacing = '0px';
  ctx.font = `900 66px ${SERIF_FONT}`;
  ctx.fillStyle = '#064e3b';
  ctx.fillText(nfc('GIẤY CHỨNG NHẬN'), w / 2, 246, 1280);

  ctx.font = `italic 700 26px ${SERIF_FONT}`;
  ctx.fillStyle = '#b45309';
  ctx.fillText(nfc('HOÀN THÀNH CHƯƠNG TRÌNH ÔN TẬP TOÁN 8 HỌC KÌ I'), w / 2, 304, 1340);

  // 5. Student Name & Class
  ctx.font = `italic 24px ${SERIF_FONT}`;
  ctx.fillStyle = '#475569';
  ctx.fillText(nfc('Chứng nhận trao tặng em:'), w / 2, 362);

  // Student Full Name with auto-fit font size and NFC normalization (fixes "TRẦN" diacritic rendering)
  const nameToDisplay = nfc((data.studentName || 'HỌC SINH LỚP 8').trim().toLocaleUpperCase('vi-VN'));
  let nameFontSize = 56;
  ctx.letterSpacing = '0px';
  ctx.font = `900 ${nameFontSize}px ${SERIF_FONT}`;
  while (ctx.measureText(nameToDisplay).width > 1320 && nameFontSize > 34) {
    nameFontSize -= 2;
    ctx.font = `900 ${nameFontSize}px ${SERIF_FONT}`;
  }
  ctx.fillStyle = '#0f172a';
  ctx.fillText(nameToDisplay, w / 2, 428);

  // Underline proportional to student name width
  const nameWidth = Math.min(Math.max(ctx.measureText(nameToDisplay).width + 80, 420), 1360);
  ctx.strokeStyle = '#10b981';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(w / 2 - nameWidth / 2, 468);
  ctx.lineTo(w / 2 + nameWidth / 2, 468);
  ctx.stroke();

  // Student Class
  ctx.font = `700 26px ${SANS_FONT}`;
  ctx.fillStyle = '#047857';
  ctx.fillText(nfc(`Học sinh Lớp: ${data.studentGrade || '8'}`), w / 2, 508);

  // Description
  ctx.font = `500 23px ${SANS_FONT}`;
  ctx.fillStyle = '#334155';
  ctx.fillText(
    nfc('Đã tham gia và hoàn thành bài kiểm tra đánh giá năng lực kiến thức Toán 8 Kì I'),
    w / 2,
    556,
    1580
  );
  ctx.font = `500 21px ${SANS_FONT}`;
  ctx.fillStyle = '#475569';
  ctx.fillText(
    nfc('(Bao gồm: Đa thức • Hằng đẳng thức • Tứ giác • Định lí Thalès • Dữ liệu & Biểu đồ)'),
    w / 2,
    592,
    1580
  );

  // 6. Metric Cards & Rank Ribbon Banner (well-spaced across 1920px with zero overlap)
  const rankBoxY = 682;

  let rankBg = '#059669';
  const rankText = nfc(data.rank);
  if (data.rank === 'Xuất sắc') rankBg = '#d97706';
  else if (data.rank === 'Giỏi') rankBg = '#059669';
  else if (data.rank === 'Khá') rankBg = '#0284c7';
  else if (data.rank === 'Đạt') rankBg = '#f59e0b';
  else rankBg = '#e11d48';

  // Left Metric Card: Score
  drawMetricCard(ctx, 180, rankBoxY - 46, 420, 92);
  ctx.font = `700 19px ${SANS_FONT}`;
  ctx.fillStyle = '#475569';
  ctx.fillText(nfc('ĐIỂM SỐ ĐẠT ĐƯỢC'), 390, rankBoxY - 18);
  ctx.font = `800 38px ${SANS_FONT}`;
  ctx.fillStyle = '#065f46';
  ctx.fillText(nfc(`${data.score} / 10`), 390, rankBoxY + 22);

  // Center Rank Banner
  ctx.fillStyle = rankBg;
  roundRect(ctx, w / 2 - 250, rankBoxY - 42, 500, 84, 18);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 2.5;
  roundRect(ctx, w / 2 - 242, rankBoxY - 34, 484, 68, 13);
  ctx.stroke();

  ctx.font = `800 30px ${SANS_FONT}`;
  ctx.fillStyle = '#ffffff';
  ctx.letterSpacing = '0px';
  ctx.fillText(nfc(`XẾP LOẠI: ${rankText.toLocaleUpperCase('vi-VN')}`), w / 2, rankBoxY + 2, 460);

  // Right Metric Card: Accuracy
  drawMetricCard(ctx, 1320, rankBoxY - 46, 420, 92);
  ctx.font = `700 19px ${SANS_FONT}`;
  ctx.fillStyle = '#475569';
  ctx.fillText(nfc('TỈ LỆ CHÍNH XÁC'), 1530, rankBoxY - 18);
  ctx.font = `800 34px ${SANS_FONT}`;
  ctx.fillStyle = '#b45309';
  ctx.fillText(
    nfc(`${data.accuracyPercent}% (${data.correctQuestions}/${data.totalQuestions} câu)`),
    1530,
    rankBoxY + 22,
    390
  );

  // Subtle horizontal separator above footer
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(110, 772);
  ctx.lineTo(w - 110, 772);
  ctx.stroke();

  // 7. Bottom Left: Golden Seal + Metadata
  drawGoldSeal(ctx, 210, 882);

  ctx.textAlign = 'left';
  ctx.letterSpacing = '0px';
  ctx.font = `600 19px ${SANS_FONT}`;
  ctx.fillStyle = '#475569';
  ctx.fillText(nfc(`Mã số chứng nhận: ${data.certificateId}`), 300, 865);
  ctx.font = `italic 19px ${SERIF_FONT}`;
  ctx.fillStyle = '#64748b';
  ctx.fillText(nfc(`Thời gian cấp: ${data.dateStr}`), 300, 900);
  ctx.font = `700 18px ${SANS_FONT}`;
  ctx.fillStyle = '#065f46';
  ctx.fillText(nfc('✓ Chứng thực năng lực GDPT 2018'), 300, 938);

  // 8. Bottom Right: Teacher Signature & Official Red Stamp (cleanly inside margins)
  const sigCenterX = 1480;
  ctx.textAlign = 'center';
  ctx.letterSpacing = '0px';

  ctx.font = `italic 20px ${SERIF_FONT}`;
  ctx.fillStyle = '#334155';
  ctx.fillText(nfc(`Đà Nẵng, ${data.dateStr}`), sigCenterX, 818);

  ctx.font = `700 20px ${SANS_FONT}`;
  ctx.fillStyle = '#064e3b';
  ctx.fillText(nfc('GIÁO VIÊN BIÊN SOẠN CHƯƠNG TRÌNH'), sigCenterX, 852);

  // Draw Official Red Stamp tucked cleanly beside/behind signature inside inner border
  drawRedStamp(ctx, 1695, 912);

  // Calligraphic signature
  ctx.font = `italic 700 38px ${SERIF_FONT}`;
  ctx.fillStyle = '#0f766e';
  ctx.fillText(nfc('Phạm Ngọc Thái'), sigCenterX, 916);

  ctx.font = `800 23px ${SANS_FONT}`;
  ctx.fillStyle = '#0f172a';
  ctx.fillText(nfc('Thầy giáo Ths. Phạm Ngọc Thái'), sigCenterX, 968);

  // Trigger Download
  const safeName = nfc(data.studentName || 'HocSinh').replace(
    /[^a-zA-Z0-9_\u00C0-\u024F\u1E00-\u1EFF]/g,
    '_'
  );
  const filename = `Giay_Chung_Nhan_Toan_8_${safeName}.png`;

  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function drawCircularLogo(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cx: number,
  cy: number,
  radius: number
) {
  ctx.save();
  // Subtle drop shadow
  ctx.shadowColor = 'rgba(6, 78, 59, 0.22)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 4;

  // White backing circle
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();

  // Clip logo image cleanly into circle
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius - 3, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(img, cx - radius + 3, cy - radius + 3, (radius - 3) * 2, (radius - 3) * 2);
  ctx.restore();

  // Golden border ring
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();
}

function drawMetricCard(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
  ctx.strokeStyle = 'rgba(203, 213, 225, 0.9)';
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, h, 16);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawCornerOrnament(ctx: CanvasRenderingContext2D, x: number, y: number, sx: number, sy: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sx, sy);

  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 3;

  ctx.beginPath();
  ctx.moveTo(0, 40);
  ctx.lineTo(0, 0);
  ctx.lineTo(40, 0);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(15, 15, 8, 0, Math.PI * 2);
  ctx.fillStyle = '#10b981';
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function drawGoldSeal(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  ctx.translate(cx, cy);

  // Ribbons
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.moveTo(-15, 38);
  ctx.lineTo(-28, 92);
  ctx.lineTo(-12, 82);
  ctx.lineTo(0, 92);
  ctx.lineTo(0, 38);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(15, 38);
  ctx.lineTo(28, 92);
  ctx.lineTo(12, 82);
  ctx.lineTo(0, 92);
  ctx.lineTo(0, 38);
  ctx.closePath();
  ctx.fill();

  // Star medal back
  const spikes = 24;
  const outerR = 54;
  const innerR = 47;
  ctx.fillStyle = '#d97706';
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / spikes;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();

  // Inner Gold Circle
  const sealGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, 44);
  sealGrad.addColorStop(0, '#fef08a');
  sealGrad.addColorStop(0.6, '#f59e0b');
  sealGrad.addColorStop(1, '#b45309');
  ctx.fillStyle = sealGrad;
  ctx.beginPath();
  ctx.arc(0, 0, 44, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Seal Text
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.letterSpacing = '0px';
  ctx.font = `700 11px ${SANS_FONT}`;
  ctx.fillStyle = '#78350f';
  ctx.fillText('TOÁN 8 • KNTT', 0, -14);
  ctx.font = `900 13px ${SERIF_FONT}`;
  ctx.fillStyle = '#451a03';
  ctx.fillText('CHỨNG NHẬN', 0, 2);
  ctx.font = `700 11px ${SANS_FONT}`;
  ctx.fillStyle = '#78350f';
  ctx.fillText('XUẤT SẮC', 0, 18);

  ctx.restore();
}

function drawRedStamp(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.15);

  ctx.strokeStyle = 'rgba(220, 38, 38, 0.82)';
  ctx.lineWidth = 3.5;

  ctx.beginPath();
  ctx.arc(0, 0, 56, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, 48, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = 'rgba(220, 38, 38, 0.88)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.letterSpacing = '0px';

  ctx.font = `800 8.5px ${SANS_FONT}`;
  ctx.fillText('★ CHỨNG NHẬN ★', 0, -21);

  ctx.font = `800 13px ${SERIF_FONT}`;
  ctx.fillText('TOÁN HỌC 8', 0, -2);

  ctx.font = `800 8.5px ${SANS_FONT}`;
  ctx.fillText('THS. PHẠM NGỌC THÁI', 0, 18);

  ctx.restore();
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
