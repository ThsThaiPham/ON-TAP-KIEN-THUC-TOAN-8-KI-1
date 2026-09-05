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

export function downloadCertificatePNG(data: CertificateData): void {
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
  ctx.strokeRect(55, 55, w - 110, h - 110);

  ctx.strokeStyle = '#10b981'; // emerald-500 thin line
  ctx.lineWidth = 1.5;
  ctx.strokeRect(63, 63, w - 126, h - 126);

  // Corner ornaments
  drawCornerOrnament(ctx, 65, 65, 1, 1);
  drawCornerOrnament(ctx, w - 65, 65, -1, 1);
  drawCornerOrnament(ctx, 65, h - 65, 1, -1);
  drawCornerOrnament(ctx, w - 65, h - 65, -1, -1);

  // 3. Top Header
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.letterSpacing = '0px';

  ctx.font = 'bold 24px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = '#065f46';
  ctx.fillText('BỘ GIÁO DỤC VÀ ĐÀO TẠO • HỆ THỐNG ÔN TẬP TOÁN HỌC TRỰC TUYẾN', w / 2, 115);

  ctx.font = '600 20px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = '#b45309';
  ctx.fillText('BỘ SÁCH: KẾT NỐI TRI THỨC VỚI CUỘC SỐNG', w / 2, 148);

  // Divider line
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 250, 172);
  ctx.lineTo(w / 2 + 250, 172);
  ctx.stroke();

  // Little star at center
  ctx.fillStyle = '#d97706';
  ctx.font = '22px serif';
  ctx.fillText('✦ ❖ ✦', w / 2, 172);

  // 4. Certificate Main Title (Zero letter spacing to avoid "Giấ y" split)
  ctx.letterSpacing = '0px';
  ctx.font = '900 68px "Times New Roman", Times, "Playfair Display", serif';
  ctx.fillStyle = '#064e3b'; // dark emerald
  ctx.fillText('GIẤY CHỨNG NHẬN', w / 2, 245);

  ctx.font = 'italic 700 28px "Times New Roman", Times, serif';
  ctx.fillStyle = '#b45309';
  ctx.fillText('HOÀN THÀNH CHƯƠNG TRÌNH ÔN TẬP TOÁN 8 KÌ I', w / 2, 305);

  // 5. "Chứng nhận trao cho:"
  ctx.font = 'italic 24px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = '#475569';
  ctx.fillText('Chứng nhận trao tặng em:', w / 2, 365);

  // Student Full Name (Hero Typography)
  const nameToDisplay = (data.studentName || 'HỌC SINH LỚP 8').toUpperCase();
  ctx.font = '900 58px "Times New Roman", Times, serif';
  ctx.fillStyle = '#0f172a';
  ctx.fillText(nameToDisplay, w / 2, 435);

  // Line under name
  ctx.strokeStyle = '#10b981';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 320, 475);
  ctx.lineTo(w / 2 + 320, 475);
  ctx.stroke();

  // Student Class
  ctx.font = 'bold 26px sans-serif';
  ctx.fillStyle = '#047857';
  ctx.fillText(`Học sinh Lớp: ${data.studentGrade || '8'}`, w / 2, 515);

  // Description
  ctx.font = 'normal 24px sans-serif';
  ctx.fillStyle = '#334155';
  ctx.fillText(
    'Đã tham gia và hoàn thành xuất sắc bài kiểm tra đánh giá năng lực kiến thức Toán 8 Kì I',
    w / 2,
    565
  );
  ctx.fillText(
    '(Bao gồm: Đa thức • Hằng đẳng thức • Tứ giác • Định lí Thalès • Dữ liệu & Biểu đồ)',
    w / 2,
    605
  );

  // 6. Metric Cards & Rank Ribbon Banner
  const rankBoxY = 690;

  // Rank Banner
  let rankBg = '#059669';
  let rankText = data.rank;
  if (data.rank === 'Xuất sắc') rankBg = '#d97706';
  else if (data.rank === 'Giỏi') rankBg = '#059669';
  else if (data.rank === 'Khá') rankBg = '#0284c7';
  else if (data.rank === 'Đạt') rankBg = '#f59e0b';
  else rankBg = '#e11d48';

  // Draw Banner Ribbon behind Rank
  ctx.fillStyle = rankBg;
  roundRect(ctx, w / 2 - 220, rankBoxY - 35, 440, 70, 16);
  ctx.fill();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.5;
  roundRect(ctx, w / 2 - 214, rankBoxY - 29, 428, 58, 12);
  ctx.stroke();

  ctx.font = '900 34px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.letterSpacing = '0px';
  ctx.fillText(`XẾP LOẠI: ${rankText.toUpperCase()}`, w / 2, rankBoxY + 3);

  // Left Metric: Score
  ctx.font = 'bold 22px sans-serif';
  ctx.fillStyle = '#475569';
  ctx.fillText('ĐIỂM SỐ ĐẠT ĐƯỢC', w / 2 - 420, rankBoxY - 15);
  ctx.font = '900 44px sans-serif';
  ctx.fillStyle = '#065f46';
  ctx.fillText(`${data.score} / 10`, w / 2 - 420, rankBoxY + 30);

  // Right Metric: Accuracy
  ctx.font = 'bold 22px sans-serif';
  ctx.fillStyle = '#475569';
  ctx.fillText('TỈ LỆ CHÍNH XÁC', w / 2 + 420, rankBoxY - 15);
  ctx.font = '900 44px sans-serif';
  ctx.fillStyle = '#b45309';
  ctx.fillText(`${data.accuracyPercent}% (${data.correctQuestions}/${data.totalQuestions} câu)`, w / 2 + 420, rankBoxY + 30);

  // 7. Golden Seal (Center-Left / Emblem)
  drawGoldSeal(ctx, 240, 890);

  // 8. Signatures and Stamp (Bottom area)
  // Left: ID and Date
  ctx.textAlign = 'left';
  ctx.font = 'italic 18px sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText(`Mã số chứng nhận: ${data.certificateId}`, 360, 960);
  ctx.fillText(`Thời gian cấp: ${data.dateStr}`, 360, 990);

  // Right: Teacher signature & stamp
  ctx.textAlign = 'center';
  ctx.font = 'italic 20px "Times New Roman", Times, serif';
  ctx.fillStyle = '#334155';
  ctx.fillText(`Đà Nẵng, ${data.dateStr}`, w - 320, 830);

  ctx.font = 'bold 22px sans-serif';
  ctx.fillStyle = '#064e3b';
  ctx.fillText('GIÁO VIÊN BIÊN SOẠN CHƯƠNG TRÌNH', w - 320, 865);

  // Simulated calligraphy signature
  ctx.font = 'italic 700 40px serif';
  ctx.fillStyle = '#0f766e';
  ctx.fillText('Phạm Ngọc Thái', w - 320, 935);

  ctx.font = '900 24px sans-serif';
  ctx.fillStyle = '#0f172a';
  ctx.fillText('Thầy giáo Ths. Phạm Ngọc Thái', w - 320, 990);

  // Draw Official Red Stamp
  drawRedStamp(ctx, w - 190, 925);

  // Trigger Download
  const safeName = (data.studentName || 'HocSinh').replace(/[^a-zA-Z0-9_\u00C0-\u024F\u1E00-\u1EFF]/g, '_');
  const filename = `Giay_Chung_Nhan_Toan_8_${safeName}.png`;

  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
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
  ctx.fillStyle = '#dc2626'; // ruby ribbon
  ctx.beginPath();
  ctx.moveTo(-15, 40);
  ctx.lineTo(-30, 95);
  ctx.lineTo(-12, 85);
  ctx.lineTo(0, 95);
  ctx.lineTo(0, 40);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(15, 40);
  ctx.lineTo(30, 95);
  ctx.lineTo(12, 85);
  ctx.lineTo(0, 95);
  ctx.lineTo(0, 40);
  ctx.closePath();
  ctx.fill();

  // Star medal back
  const spikes = 24;
  const outerR = 55;
  const innerR = 48;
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
  const sealGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, 45);
  sealGrad.addColorStop(0, '#fef08a');
  sealGrad.addColorStop(0.6, '#f59e0b');
  sealGrad.addColorStop(1, '#b45309');
  ctx.fillStyle = sealGrad;
  ctx.beginPath();
  ctx.arc(0, 0, 45, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Seal Text
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 11px sans-serif';
  ctx.fillStyle = '#78350f';
  ctx.fillText('TOÁN 8 • KNTT', 0, -14);
  ctx.font = '900 16px serif';
  ctx.fillStyle = '#451a03';
  ctx.fillText('CHỨNG NHẬN', 0, 2);
  ctx.font = 'bold 11px sans-serif';
  ctx.fillStyle = '#78350f';
  ctx.fillText('XUẤT SẮC', 0, 18);

  ctx.restore();
}

function drawRedStamp(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.15); // Authentic slight stamp tilt

  ctx.strokeStyle = 'rgba(220, 38, 38, 0.85)'; // Red stamp ink
  ctx.lineWidth = 3.5;

  // Outer circle
  ctx.beginPath();
  ctx.arc(0, 0, 52, 0, Math.PI * 2);
  ctx.stroke();

  // Inner circle
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, 45, 0, Math.PI * 2);
  ctx.stroke();

  // Text inside stamp
  ctx.fillStyle = 'rgba(220, 38, 38, 0.9)';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.font = '900 9.5px sans-serif';
  ctx.fillText('★ CHỨNG NHẬN NĂNG LỰC ★', 0, -22);

  ctx.font = 'bold 12px serif';
  ctx.fillText('TOÁN HỌC 8', 0, -3);

  ctx.font = '900 10.5px sans-serif';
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
