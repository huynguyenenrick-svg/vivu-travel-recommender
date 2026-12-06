// Trình xuất ảnh "Vé Hành Trình / Travel Poster" PNG chất lượng cao (HTML5 Canvas)
// Hỗ trợ 2 khổ: Story (9:16 - 1080×1920) & Boarding Pass / Slide (3:2 - 1350×900)

function loadImageSafe(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawCoverImage(ctx, img, x, y, w, h, radius = 0) {
  ctx.save();
  if (radius > 0) {
    drawRoundedRect(ctx, x, y, w, h, radius);
    ctx.clip();
  }
  if (img) {
    const scale = Math.max(w / img.width, h / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    const dx = x + (w - dw) / 2;
    const dy = y + (h - dh) / 2;
    ctx.drawImage(img, dx, dy, dw, dh);
  } else {
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, '#0d7a71');
    g.addColorStop(1, '#1e3a5f');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
  }
  ctx.restore();
}

function wrapText(ctx, text, maxWidth, maxLines = 2) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let current = '';
  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = w;
      if (lines.length >= maxLines) break;
    } else {
      current = test;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines;
}

function drawBarcode(ctx, x, y, w, h, color = 'rgba(255,255,255,0.82)') {
  ctx.fillStyle = color;
  let cx = x;
  let seed = 17;
  while (cx < x + w) {
    seed = (seed * 16807) % 2147483647;
    const barW = (seed % 4) + 2;
    const gap = ((seed >> 3) % 3) + 2;
    if (cx + barW <= x + w) {
      ctx.fillRect(cx, y, barW, h);
    }
    cx += barW + gap;
  }
}

export async function renderTravelPosterCanvas(canvas, data, format = 'story') {
  const isStory = format === 'story';
  const W = isStory ? 1080 : 1350;
  const H = isStory ? 1920 : 900;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  const images = await Promise.all((data.images || []).slice(0, 3).map(loadImageSafe));

  // 1. Deep Atmospheric Liquid Glass Background
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, '#071520');
  bgGrad.addColorStop(0.5, '#0c2734');
  bgGrad.addColorStop(1, '#111b29');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Ambient glowing color orbs
  const orb1 = ctx.createRadialGradient(W * 0.15, H * 0.12, 20, W * 0.15, H * 0.12, W * 0.55);
  orb1.addColorStop(0, 'rgba(13, 184, 166, 0.35)');
  orb1.addColorStop(1, 'rgba(13, 184, 166, 0)');
  ctx.fillStyle = orb1;
  ctx.fillRect(0, 0, W, H);

  const orb2 = ctx.createRadialGradient(W * 0.88, H * 0.78, 20, W * 0.88, H * 0.78, W * 0.55);
  orb2.addColorStop(0, 'rgba(232, 93, 63, 0.32)');
  orb2.addColorStop(1, 'rgba(232, 93, 63, 0)');
  ctx.fillStyle = orb2;
  ctx.fillRect(0, 0, W, H);

  // Outer Liquid Glass Ticket Shell
  const pad = isStory ? 54 : 44;
  const cardX = pad;
  const cardY = pad;
  const cardW = W - pad * 2;
  const cardH = H - pad * 2;

  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.stroke();
  ctx.restore();

  if (isStory) {
    // ================= 9:16 STORY POSTER =================
    const innerX = cardX + 46;
    const innerW = cardW - 92;

    // Top brand row
    ctx.fillStyle = '#5eead4';
    ctx.font = '800 26px "Be Vietnam Pro", sans-serif';
    ctx.fillText('VIVU. TRAVEL BOARDING PASS', innerX, cardY + 72);

    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    ctx.font = '600 22px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(data.badge || 'TRAVEL PLAN 2026', innerX + innerW, cardY + 72);
    ctx.textAlign = 'left';

    // Route Title
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 54px "Be Vietnam Pro", sans-serif';
    const titleLines = wrapText(ctx, data.title, innerW, 2);
    titleLines.forEach((line, i) => {
      ctx.fillText(line, innerX, cardY + 148 + i * 64);
    });

    const afterTitleY = cardY + 148 + titleLines.length * 64 + 10;
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.font = '600 26px "Be Vietnam Pro", sans-serif';
    const subLines = wrapText(ctx, data.subtitle, innerW, 2);
    subLines.forEach((line, i) => ctx.fillText(line, innerX, afterTitleY + i * 36));

    // Photo Collage Hero
    const photoY = afterTitleY + subLines.length * 36 + 26;
    const photoH = 540;
    if (images.length === 1) {
      drawCoverImage(ctx, images[0], innerX, photoY, innerW, photoH, 28);
    } else if (images.length === 2) {
      const gap = 16;
      const w1 = (innerW - gap) * 0.56;
      const w2 = innerW - gap - w1;
      drawCoverImage(ctx, images[0], innerX, photoY, w1, photoH, 24);
      drawCoverImage(ctx, images[1], innerX + w1 + gap, photoY, w2, photoH, 24);
    } else {
      const gap = 16;
      const bigW = (innerW - gap) * 0.58;
      const smallW = innerW - gap - bigW;
      const smallH = (photoH - gap) / 2;
      drawCoverImage(ctx, images[0], innerX, photoY, bigW, photoH, 24);
      drawCoverImage(ctx, images[1], innerX + bigW + gap, photoY, smallW, smallH, 22);
      drawCoverImage(ctx, images[2], innerX + bigW + gap, photoY + smallH + gap, smallW, smallH, 22);
    }

    // 4 Glass Metrics Cards
    const gridY = photoY + photoH + 34;
    const cellGap = 18;
    const cellW = (innerW - cellGap) / 2;
    const cellH = 124;
    const metrics = [
      { label: 'THỜI LƯỢNG & NGÀY ĐI', val: data.durationText, sub: data.dateText },
      { label: 'XUẤT PHÁT & PHƯƠNG TIỆN', val: data.originText, sub: data.transportText },
      { label: 'DỰ TOÁN / NGƯỜI', val: data.perPersonText, sub: data.groupText, highlight: true },
      { label: 'QUÃNG ĐƯỜNG / CHẶNG', val: data.stopsText, sub: data.distanceText || 'Lịch trình tối ưu' }
    ];

    metrics.forEach((m, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = innerX + col * (cellW + cellGap);
      const cy = gridY + row * (cellH + cellGap);
      drawRoundedRect(ctx, cx, cy, cellW, cellH, 22);
      ctx.fillStyle = m.highlight ? 'rgba(13, 184, 166, 0.22)' : 'rgba(255, 255, 255, 0.09)';
      ctx.fill();
      ctx.strokeStyle = m.highlight ? 'rgba(94, 234, 212, 0.55)' : 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = 'rgba(255,255,255,0.62)';
      ctx.font = '700 18px "Be Vietnam Pro", sans-serif';
      ctx.fillText(m.label, cx + 22, cy + 36);

      ctx.fillStyle = m.highlight ? '#5eead4' : '#ffffff';
      ctx.font = '800 30px "Be Vietnam Pro", sans-serif';
      ctx.fillText(m.val, cx + 22, cy + 78);

      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.font = '500 20px "Be Vietnam Pro", sans-serif';
      ctx.fillText(m.sub.slice(0, 32), cx + 22, cy + 108);
    });

    // Highlights Itinerary Preview
    const hlY = gridY + cellH * 2 + cellGap + 42;
    ctx.fillStyle = '#fb923c';
    ctx.font = '800 24px "Be Vietnam Pro", sans-serif';
    ctx.fillText('✨ ĐIỂM NHẤN LỊCH TRÌNH', innerX, hlY);

    (data.highlights || []).slice(0, 5).forEach((hl, i) => {
      const ly = hlY + 46 + i * 54;
      drawRoundedRect(ctx, innerX, ly - 30, innerW, 44, 12);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.font = '600 22px "Be Vietnam Pro", sans-serif';
      const trimmed = hl.length > 62 ? `${hl.slice(0, 61)}…` : hl;
      ctx.fillText(trimmed, innerX + 18, ly);
    });

    // Perforated Boarding Pass Divider + Barcode Footer
    const tearY = cardY + cardH - 165;
    ctx.save();
    ctx.setLineDash([12, 10]);
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cardX + 30, tearY);
    ctx.lineTo(cardX + cardW - 30, tearY);
    ctx.stroke();
    ctx.restore();

    drawBarcode(ctx, innerX, tearY + 34, 380, 68);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 26px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('ViVu. Travel Planner', innerX + innerW, tearY + 62);
    ctx.fillStyle = '#5eead4';
    ctx.font = '600 20px "Be Vietnam Pro", sans-serif';
    ctx.fillText('vivu-goi-y-du-lich.netlify.app', innerX + innerW, tearY + 98);
    ctx.textAlign = 'left';
  } else {
    // ================= 3:2 BOARDING PASS / SLIDE POSTER =================
    const innerX = cardX + 42;
    const innerY = cardY + 38;
    const leftW = 540;
    const rightX = innerX + leftW + 38;
    const rightW = cardW - 84 - leftW - 38;

    // Left: Collage Photo Panel
    const photoH = cardH - 76;
    if (images.length === 1) {
      drawCoverImage(ctx, images[0], innerX, innerY, leftW, photoH, 26);
    } else if (images.length === 2) {
      const gap = 14;
      const h1 = (photoH - gap) * 0.55;
      drawCoverImage(ctx, images[0], innerX, innerY, leftW, h1, 22);
      drawCoverImage(ctx, images[1], innerX, innerY + h1 + gap, leftW, photoH - h1 - gap, 22);
    } else {
      const gap = 14;
      const topH = (photoH - gap) * 0.58;
      const botH = photoH - topH - gap;
      const botW = (leftW - gap) / 2;
      drawCoverImage(ctx, images[0], innerX, innerY, leftW, topH, 22);
      drawCoverImage(ctx, images[1], innerX, innerY + topH + gap, botW, botH, 20);
      drawCoverImage(ctx, images[2], innerX + botW + gap, innerY + topH + gap, botW, botH, 20);
    }

    // Right: Boarding Pass Info
    ctx.fillStyle = '#5eead4';
    ctx.font = '800 20px "Be Vietnam Pro", sans-serif';
    ctx.fillText('VIVU • BOARDING PASS & ITINERARY', rightX, innerY + 28);

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 40px "Be Vietnam Pro", sans-serif';
    const tLines = wrapText(ctx, data.title, rightW, 2);
    tLines.forEach((l, i) => ctx.fillText(l, rightX, innerY + 84 + i * 48));

    const subY = innerY + 84 + tLines.length * 48 + 4;
    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    ctx.font = '600 19px "Be Vietnam Pro", sans-serif';
    const subTrimmed = data.subtitle.length > 52 ? `${data.subtitle.slice(0, 51)}…` : data.subtitle;
    ctx.fillText(subTrimmed, rightX, subY);

    // 4 Metrics 2x2
    const mY = subY + 28;
    const gap = 14;
    const cw = (rightW - gap) / 2;
    const ch = 96;
    const metrics = [
      { label: 'THỜI LƯỢNG', val: data.durationText, sub: data.dateText },
      { label: 'PHƯƠNG TIỆN', val: data.originText, sub: data.transportText },
      { label: 'DỰ TOÁN / NGƯỜI', val: data.perPersonText, sub: data.groupText, highlight: true },
      { label: 'HÀNH TRÌNH', val: data.stopsText, sub: data.distanceText || 'Đã tối ưu' }
    ];
    metrics.forEach((m, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = rightX + col * (cw + gap);
      const cy = mY + row * (ch + gap);
      drawRoundedRect(ctx, cx, cy, cw, ch, 18);
      ctx.fillStyle = m.highlight ? 'rgba(13, 184, 166, 0.22)' : 'rgba(255, 255, 255, 0.09)';
      ctx.fill();
      ctx.strokeStyle = m.highlight ? 'rgba(94, 234, 212, 0.55)' : 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.font = '700 14px "Be Vietnam Pro", sans-serif';
      ctx.fillText(m.label, cx + 16, cy + 26);

      ctx.fillStyle = m.highlight ? '#5eead4' : '#ffffff';
      ctx.font = '800 23px "Be Vietnam Pro", sans-serif';
      ctx.fillText(m.val, cx + 16, cy + 58);

      ctx.fillStyle = 'rgba(255,255,255,0.74)';
      ctx.font = '500 15px "Be Vietnam Pro", sans-serif';
      ctx.fillText(m.sub.slice(0, 26), cx + 16, cy + 82);
    });

    // Highlights
    const hlY = mY + ch * 2 + gap + 34;
    ctx.fillStyle = '#fb923c';
    ctx.font = '800 18px "Be Vietnam Pro", sans-serif';
    ctx.fillText('✨ ĐIỂM NHẤN CHUYẾN ĐI', rightX, hlY);
    (data.highlights || []).slice(0, 4).forEach((hl, i) => {
      ctx.fillStyle = '#f1f5f9';
      ctx.font = '500 17px "Be Vietnam Pro", sans-serif';
      const trimmed = hl.length > 56 ? `${hl.slice(0, 55)}…` : hl;
      ctx.fillText(`• ${trimmed}`, rightX, hlY + 30 + i * 30);
    });

    // Barcode bottom right
    const bY = cardY + cardH - 102;
    drawBarcode(ctx, rightX, bY, 260, 48);
    ctx.fillStyle = '#5eead4';
    ctx.font = '700 17px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('vivu-goi-y-du-lich.netlify.app', rightX + rightW, bY + 34);
    ctx.textAlign = 'left';
  }
}
