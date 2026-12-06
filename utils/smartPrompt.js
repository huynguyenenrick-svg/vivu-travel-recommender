// ViVu Smart Prompt Planner — Phân tích câu nói tiếng Việt tự nhiên thành kế hoạch du lịch trọn gói
// Trích xuất: số người, số ngày, ngân sách, điểm xuất phát, phương tiện, vùng miền, phong cách & điểm đến cụ thể

function normalizeText(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .trim();
}

export const SAMPLE_AI_PROMPTS = [
  '2 người từ TP.HCM đi Tây Nguyên 6 ngày 6 triệu bằng xe máy',
  '4 bạn từ Hà Nội săn mây Đông Bắc 5 ngày tiết kiệm',
  'Cặp đôi đi biển miền Trung 5 ngày 8 triệu',
  'Gia đình 4 người đi Miền Tây – Phú Quốc 5 ngày từ TP.HCM',
  'Đi Nhật – Hàn 8 ngày từ TP.HCM ngân sách 35 triệu'
];

export function parseTravelPrompt(rawPrompt, allDestinations, presetTrips) {
  const text = normalizeText(rawPrompt);
  if (!text) return null;

  const extracted = {
    raw: rawPrompt.trim(),
    originCity: null,
    people: null,
    days: null,
    maxBudget: null,
    tier: null,
    transportMode: null,
    region: null,
    zone: null,
    styles: [],
    matchedDestIds: [],
    matchedPreset: null,
    tags: []
  };

  // 1. Origin city
  if (/(?:tu|o|xuat phat)\s*(?:ha noi|hn)\b|\bha noi di\b/.test(text)) {
    extracted.originCity = 'hn';
    extracted.tags.push('📍 Từ Hà Nội');
  } else if (/(?:tu|o|xuat phat)\s*(?:da nang|dn)\b|\bda nang di\b/.test(text)) {
    extracted.originCity = 'dn';
    extracted.tags.push('📍 Từ Đà Nẵng');
  } else if (/(?:tu|o|xuat phat)\s*(?:tp\.?\s*hcm|hcm|sai gon|sg)\b|\bsai gon di\b/.test(text)) {
    extracted.originCity = 'hcm';
    extracted.tags.push('📍 Từ TP.HCM');
  }

  // 2. People / Companion
  const pplMatch = text.match(/(\d+)\s*(?:nguoi|ban|khach|tv|thanh vien)/);
  if (pplMatch) {
    extracted.people = Math.max(1, Math.min(20, Number(pplMatch[1])));
    extracted.tags.push(`👥 ${extracted.people} người`);
  } else if (/cap doi|2 dua|nguoi yeu|vo chong|couple|hai nguoi/.test(text)) {
    extracted.people = 2;
    extracted.tags.push('💑 Cặp đôi (2 người)');
  } else if (/gia dinh|nha minh|bo me/.test(text)) {
    extracted.people = 4;
    extracted.tags.push('👨‍👩‍👧‍👦 Gia đình (4 người)');
  } else if (/mot minh|1 minh|solo/.test(text)) {
    extracted.people = 1;
    extracted.tags.push('🧍 Đi 1 mình');
  }

  // 3. Days
  const dayMatch = text.match(/(\d+)\s*(?:ngay|n\d|hom)/);
  if (dayMatch) {
    extracted.days = Math.max(2, Math.min(14, Number(dayMatch[1])));
    extracted.tags.push(`🗓️ ${extracted.days} ngày`);
  } else if (/1 tuan|mot tuan/.test(text)) {
    extracted.days = 7;
    extracted.tags.push('🗓️ 7 ngày');
  } else if (/cuoi tuan/.test(text)) {
    extracted.days = 2;
    extracted.tags.push('🗓️ Cuối tuần (2–3 ngày)');
  }

  // 4. Budget & Tier
  const budMatch = text.match(/(\d+(?:[.,]\d+)?)\s*(?:tr|trieu|cu|m)\b/);
  if (budMatch) {
    const val = parseFloat(budMatch[1].replace(',', '.')) * 1000000;
    if (val >= 1000000 && val <= 150000000) {
      extracted.maxBudget = Math.round(val);
      extracted.tags.push(`💰 ~${budMatch[1]} tr/người`);
    }
  }
  if (/tiet kiem|re|binh dan|sinh vien|it tien/.test(text)) {
    extracted.tier = 'saver';
    extracted.tags.push('🏷️ Mức Tiết kiệm');
  } else if (/sang|luxury|resort 5|cao cap|xin/.test(text)) {
    extracted.tier = 'luxury';
    extracted.tags.push('👑 Mức Sang chảnh');
  }

  // 5. Transport mode
  if (/xe may|phuot|motor|chay xe/.test(text)) {
    extracted.transportMode = 'motorbike';
    extracted.tags.push('🏍️ Xe máy phượt');
  } else if (/o to|oto|tu lai|xe hoi|xe nha/.test(text)) {
    extracted.transportMode = 'car';
    extracted.tags.push('🚗 Ô tô tự lái');
  } else if (/tau hoa|tau se|xe lua/.test(text)) {
    extracted.transportMode = 'train';
    extracted.tags.push('🚂 Tàu hỏa');
  } else if (/xe khach|limousine|giuong nam/.test(text)) {
    extracted.transportMode = 'bus';
    extracted.tags.push('🚌 Xe khách / Limo');
  } else if (/tau cao toc|pha/.test(text)) {
    extracted.transportMode = 'ferry';
    extracted.tags.push('⛴️ Tàu cao tốc');
  } else if (/may bay|bay thang|hang khong/.test(text)) {
    extracted.transportMode = 'flight';
    extracted.tags.push('✈️ Máy bay');
  }

  // 6. Styles
  const styleMap = [
    { key: 'beach', re: /bien|dao|tam bien|lan san ho|cat trang/, label: '🏖️ Biển đảo' },
    { key: 'mountain', re: /nui|san may|deo|rung thong|tay nguyen|tay bac|dong bac/, label: '🏔️ Núi & Săn mây' },
    { key: 'culture', re: /di san|pho co|chua|van hoa|lich su|cho noi/, label: '🏮 Văn hóa & Di sản' },
    { key: 'food', re: /an uong|am thuc|dac san|hai san|ca phe|food/, label: '🍜 Ẩm thực' },
    { key: 'relax', re: /nghi duong|chill|chua lanh|resort|yen tinh/, label: '🧖 Nghỉ dưỡng' },
    { key: 'adventure', re: /kham pha|hang dong|thac|trekking|phuot/, label: '🧭 Khám phá' },
    { key: 'city', re: /do thi|mua sam|hien dai|thanh pho/, label: '🏙️ Đô thị' }
  ];
  styleMap.forEach((s) => {
    if (s.re.test(text)) {
      extracted.styles.push(s.key);
      extracted.tags.push(s.label);
    }
  });

  // 7. Match specific destinations mentioned in text
  allDestinations.forEach((dest) => {
    const cleanName = normalizeText(dest.name);
    const parts = cleanName.split(/[–\-(]/).map((p) => p.trim()).filter((p) => p.length >= 3);
    const hit = parts.some((p) => text.includes(p)) || text.includes(dest.id.replace(/-/g, ' '));
    // Avoid matching origin city itself as destination if preceded by "tu "
    const isOriginOnly =
      (dest.id === 'da-nang' && /tu\s+da nang/.test(text) && !/di\s+da nang|den\s+da nang|hoi an|hue/.test(text));
    if (hit && !isOriginOnly) {
      extracted.matchedDestIds.push(dest.id);
    }
  });

  // 8. Region / Zone / Preset matching
  if (/tay nguyen|mang den|buon ma thuot|pleiku/.test(text)) {
    extracted.zone = 'highlands';
    extracted.region = 'vietnam';
    extracted.matchedPreset = presetTrips.find((p) => p.id === 'dai-ngan-tay-nguyen');
  } else if (/dong bac|cao bang|ban gioc|ha giang/.test(text)) {
    extracted.zone = 'north';
    extracted.region = 'vietnam';
    extracted.matchedPreset = presetTrips.find((p) => p.id === 'dong-bac-hung-vi');
  } else if (/tay bac|ta xua|mu cang chai|moc chau|sa pa|sapa/.test(text)) {
    extracted.zone = 'north';
    extracted.region = 'vietnam';
    extracted.matchedPreset = presetTrips.find((p) => p.id === 'tay-bac-tu-dai-dinh-deo');
  } else if (/mien tay|can tho|cho noi/.test(text)) {
    extracted.zone = 'south';
    extracted.region = 'vietnam';
    extracted.matchedPreset = presetTrips.find((p) => p.id === 'mien-tay-dao-ngoc');
  } else if (/phong nha|quang binh/.test(text)) {
    extracted.zone = 'central';
    extracted.region = 'vietnam';
    extracted.matchedPreset = presetTrips.find((p) => p.id === 'di-san-bac-trung-bo');
  } else if (/vinh hy|ninh thuan|dt702/.test(text)) {
    extracted.zone = 'central';
    extracted.region = 'vietnam';
    extracted.matchedPreset = presetTrips.find((p) => p.id === 'cung-bien-dep-nhat-vn');
  } else if (/mien trung|da nang|hoi an|hue/.test(text)) {
    extracted.zone = 'central';
    extracted.region = 'vietnam';
    extracted.matchedPreset = presetTrips.find((p) => p.id === 'mien-trung-di-san');
  } else if (/nhat|han|tokyo|seoul/.test(text)) {
    extracted.zone = 'intl';
    extracted.region = 'international';
    extracted.matchedPreset = presetTrips.find((p) => p.id === 'dong-a-hai-quoc-gia');
  } else if (/singapore|bali/.test(text)) {
    extracted.zone = 'intl';
    extracted.region = 'international';
    extracted.matchedPreset = presetTrips.find((p) => p.id === 'bien-dao-do-thi-sea');
  } else if (/chau au|phap|paris|thuy si|alps/.test(text)) {
    extracted.zone = 'intl';
    extracted.region = 'international';
    extracted.matchedPreset = presetTrips.find((p) => p.id === 'giac-mo-chau-au');
  } else if (/quoc te|nuoc ngoai/.test(text)) {
    extracted.region = 'international';
  } else if (/viet nam|trong nuoc|mien bac|mien nam/.test(text)) {
    extracted.region = 'vietnam';
  }

  // If user explicitly named 2+ destinations, build a custom multi-stop plan directly!
  let customStops = null;
  if (extracted.matchedDestIds.length >= 2) {
    const uniqueIds = [...new Set(extracted.matchedDestIds)].slice(0, 5);
    const totalTargetDays = extracted.days || uniqueIds.length * 2;
    const perStop = Math.max(1, Math.round(totalTargetDays / uniqueIds.length));
    customStops = uniqueIds.map((id) => ({ id, days: perStop }));
  } else if (extracted.matchedPreset && (extracted.days >= 4 || !extracted.matchedDestIds.length || extracted.matchedDestIds.length >= 1 && /cung|lien tuyen|tay nguyen|dong bac|tay bac|mien trung|mien tay|nhat|han|chau au/.test(text))) {
    customStops = extracted.matchedPreset.stops.map((s) => ({ ...s }));
    // Adjust stop days proportionally if user specified exact total days
    if (extracted.days && customStops.length > 0) {
      const baseSum = customStops.reduce((a, b) => a + b.days, 0);
      if (Math.abs(extracted.days - baseSum) >= 1) {
        let remain = extracted.days;
        customStops = customStops.map((s, idx) => {
          if (idx === customStops.length - 1) return { ...s, days: Math.max(1, remain) };
          const d = Math.max(1, Math.round((s.days / baseSum) * extracted.days));
          remain -= d;
          return { ...s, days: d };
        });
      }
    }
  }

  extracted.customStops = customStops;
  return extracted;
}
