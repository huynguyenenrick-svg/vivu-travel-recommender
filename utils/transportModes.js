// Dữ liệu phương tiện di chuyển đa dạng cho 25 điểm đến
// pricingType: 'perPerson' (tính theo đầu người) | 'perCar' (tính theo xe 4-5 chỗ, chia đều nhóm) | 'perBike' (tính theo xe máy 2 người/xe)

export const TRANSPORT_MODE_META = {
  flight: { id: 'flight', label: 'Máy bay', icon: '✈️', unitLabel: 'vé khứ hồi / người', pricingType: 'perPerson' },
  bus: { id: 'bus', label: 'Xe khách / Limousine', icon: '🚌', unitLabel: 'vé khứ hồi / người', pricingType: 'perPerson' },
  train: { id: 'train', label: 'Tàu hỏa', icon: '🚂', unitLabel: 'vé khứ hồi / người', pricingType: 'perPerson' },
  car: { id: 'car', label: 'Ô tô cá nhân', icon: '🚗', unitLabel: 'xăng + cao tốc / xe', pricingType: 'perCar' },
  motorbike: { id: 'motorbike', label: 'Xe máy phượt', icon: '🏍️', unitLabel: 'xăng + bảo dưỡng / xe', pricingType: 'perBike' },
  ferry: { id: 'ferry', label: 'Tàu cao tốc biển', icon: '⛴️', unitLabel: 'vé khứ hồi / người', pricingType: 'perPerson' }
};

// Cấu hình phương tiện thực tế từng điểm đến (mục đầu tiên là phương tiện mặc định hợp lý nhất!)
const DEST_TRANSPORT_MAP = {
  'ha-giang': [
    { mode: 'bus', costVND: 650000, duration: '6,5 tiếng từ Hà Nội', note: 'Xe giường nằm cabin đôi (Bằng Phấn, Quang Nghị) xuất phát 21h–22h' },
    { mode: 'car', costVND: 1400000, duration: '6 tiếng từ Hà Nội', note: 'Xăng + phí cao tốc Nội Bài – Tuyên Quang – Phú Thọ (~300km/chiều, chia cả xe)' },
    { mode: 'motorbike', costVND: 450000, duration: '7–8 tiếng từ Hà Nội', note: 'Phượt xe máy từ HN (~650km cả vòng), chia 2 người/xe cực tiết kiệm' },
    { mode: 'flight', costVND: 2600000, duration: 'Bay ra HN + 6,5h xe', note: 'Khách miền Nam/Trung bay tới Nội Bài rồi bắt xe cabin tại ngã tư Nội Bài' }
  ],
  'sa-pa': [
    { mode: 'bus', costVND: 750000, duration: '5,5 tiếng từ Hà Nội', note: 'Xe cabin đôi cao tốc (G8 Open Tour, Sao Việt, HK Buslines) trả tận thị xã' },
    { mode: 'train', costVND: 1100000, duration: '8 tiếng tàu đêm + 1h bus', note: 'Tàu ngủ đêm Hà Nội – Lào Cai (SP3/SP4 khoang 4 giường) + xe trung chuyển lên Sa Pa' },
    { mode: 'car', costVND: 1550000, duration: '5 tiếng từ Hà Nội', note: 'Xăng + phí cao tốc Nội Bài – Lào Cai khứ hồi (chia đều 4 người trên xe)' },
    { mode: 'motorbike', costVND: 400000, duration: '7 tiếng từ Hà Nội', note: 'Chạy QL32 qua Mù Cang Chải hoặc QL70 (khuyên dùng xe số/côn tay khỏe)' },
    { mode: 'flight', costVND: 2700000, duration: 'Bay Nội Bài + 5h xe', note: 'Khách từ TP.HCM / Đà Nẵng bay tới Nội Bài rồi lên xe đón thẳng sân bay' }
  ],
  'ha-long-cat-ba': [
    { mode: 'bus', costVND: 560000, duration: '2,5 tiếng từ Hà Nội', note: 'Limousine cao tốc (Phúc Xuyên, Vân Đồn Xanh) đón tận phố cổ trả Bãi Cháy' },
    { mode: 'car', costVND: 1150000, duration: '2,5 tiếng từ Hà Nội', note: 'Xăng + phí cao tốc Hà Nội – Hải Phòng – Hạ Long khứ hồi (cực nhanh & êm!)' },
    { mode: 'motorbike', costVND: 260000, duration: '3,5 tiếng từ Hà Nội', note: 'Chạy đường QL18 hoặc QL5 cũ sang Bãi Cháy / phà Đồng Bài đi Cát Bà' },
    { mode: 'ferry', costVND: 420000, duration: 'Tàu cao tốc Hải Phòng – Cát Bà', note: 'Kết hợp tàu hỏa/xe tới Bến Bính Hải Phòng rồi đi tàu cao tốc thẳng ra thị trấn Cát Bà' },
    { mode: 'flight', costVND: 2300000, duration: 'Bay Cát Bi / Vân Đồn', note: 'Bay thẳng từ TP.HCM/Đà Nẵng tới sân bay Cát Bi (Hải Phòng) hoặc Vân Đồn' }
  ],
  'ninh-binh': [
    { mode: 'bus', costVND: 360000, duration: '1,5–2 tiếng từ Hà Nội', note: 'Limousine 9 chỗ (Tràng An, X.E Việt Nam) đón tận nơi trả homestay Tam Cốc' },
    { mode: 'train', costVND: 280000, duration: '2h15p từ Ga Hà Nội', note: 'Tàu Thống Nhất SE ngồi mềm điều hòa tới thẳng Ga Ninh Bình' },
    { mode: 'car', costVND: 550000, duration: '1,5 tiếng từ Hà Nội', note: 'Chạy cao tốc Pháp Vân – Cầu Giẽ – Ninh Bình (~100km/chiều, siêu tiện cho gia đình)' },
    { mode: 'motorbike', costVND: 150000, duration: '2,5 tiếng từ Hà Nội', note: 'Chạy QL1A cũ về Tam Cốc – Tràng An, chủ động luôn xe đi lại tại chỗ!' },
    { mode: 'flight', costVND: 2200000, duration: 'Bay Nội Bài + 2h xe', note: 'Khách miền Nam/Trung bay tới Nội Bài rồi bắt limousine chạy thẳng Ninh Bình' }
  ],
  'moc-chau': [
    { mode: 'bus', costVND: 500000, duration: '4–4,5 tiếng từ Hà Nội', note: 'Xe Limousine Xuân Tráng / Nhật An qua Đèo Đá Trắng trả tận homestay Bản Áng' },
    { mode: 'car', costVND: 950000, duration: '4 tiếng từ Hà Nội', note: 'Chạy Đại lộ Thăng Long → QL6 (~190km/chiều, đường đẹp ít phí trạm)' },
    { mode: 'motorbike', costVND: 280000, duration: '5 tiếng từ Hà Nội', note: 'Cung phượt Tây Bắc kinh điển cực dễ chạy qua đèo Thung Khe' },
    { mode: 'flight', costVND: 2400000, duration: 'Bay Nội Bài + 4,5h xe', note: 'Khách từ miền Nam/Trung bay ra Hà Nội rồi nối xe limousine lên cao nguyên' }
  ],
  'hue': [
    { mode: 'flight', costVND: 1700000, duration: '1h15p từ HN / TP.HCM', note: 'Bay thẳng tới sân bay Phú Bài (HUI), chỉ cách trung tâm TP. Huế 25 phút' },
    { mode: 'train', costVND: 1200000, duration: '13h từ HN / 3h từ Đà Nẵng', note: 'Tàu Thống Nhất SE giường nằm hoặc tàu du lịch "Kết nối di sản" qua đèo Hải Vân cực đẹp!' },
    { mode: 'bus', costVND: 750000, duration: '11h từ HN / 2h từ Đà Nẵng', note: 'Xe giường nằm cabin (Queen Cafe, Camel, Hưng Thành) hoặc limousine từ Đà Nẵng (~220k)' },
    { mode: 'car', costVND: 1900000, duration: 'Linh hoạt tự lái', note: 'Tự lái xuyên cao tốc Cam Lộ – La Sơn hoặc chạy Đèo Hải Vân từ Đà Nẵng (~400k xăng)' },
    { mode: 'motorbike', costVND: 300000, duration: '2,5h từ Đà Nẵng qua Đèo Hải Vân', note: 'Phượt Đèo Hải Vân – Lăng Cô – Đầm Lập An sang Huế siêu đẹp' }
  ],
  'da-nang': [
    { mode: 'flight', costVND: 1800000, duration: '1h20p từ HN / TP.HCM', note: 'Sân bay Đà Nẵng nằm ngay nội thành, cách biển Mỹ Khê chỉ 10 phút!' },
    { mode: 'train', costVND: 1350000, duration: '15–16h từ HN / TP.HCM', note: 'Tàu SE giường nằm mềm ngắm cung đường biển đèo Hải Vân đẹp nhất Việt Nam' },
    { mode: 'bus', costVND: 900000, duration: '13–15h giường nằm', note: 'Xe cabin đôi Phương Trang / Tân Kim Chi chạy cao tốc êm ái' },
    { mode: 'car', costVND: 2400000, duration: 'Tự lái liên tỉnh', note: 'Xăng + cao tốc khứ hồi cho nhóm 4–5 người tự lái xuyên miền Trung' },
    { mode: 'motorbike', costVND: 450000, duration: 'Phượt duyên hải', note: 'Chạy tuyến Đà Nẵng – Hải Vân – Huế – Hội An cực kỳ chủ động' }
  ],
  'hoi-an': [
    { mode: 'flight', costVND: 1850000, duration: 'Bay Đà Nẵng + 35p xe', note: 'Bay tới Đà Nẵng rồi đi taxi/xe ghép 30km thẳng vào Phố cổ Hội An' },
    { mode: 'train', costVND: 1400000, duration: 'Tàu Ga Đà Nẵng + 35p xe', note: 'Xuống Ga Đà Nẵng (hoặc Ga Tam Kỳ) rồi bắt xe vào Hội An' },
    { mode: 'bus', costVND: 950000, duration: 'Xe giường nằm thẳng Hội An', note: 'Xe Phương Trang / Hạnh Cafe / Queen Cafe trả tận bến xe Hội An' },
    { mode: 'car', costVND: 2500000, duration: 'Tự lái miền Trung', note: 'Tự lái dọc tuyến ven biển Đà Nẵng – Hội An – Cửa Đại' },
    { mode: 'motorbike', costVND: 350000, duration: '45 phút từ Đà Nẵng', note: 'Chạy cung đường biển Võ Nguyên Giáp – Trường Sa ngắm biển cực chill' }
  ],
  'quy-nhon-phu-yen': [
    { mode: 'flight', costVND: 1900000, duration: '1h10p từ TP.HCM / 1h35p từ HN', note: 'Bay thẳng sân bay Phù Cát (UIH) hoặc Tuy Hòa (TBB)' },
    { mode: 'train', costVND: 1150000, duration: '11h tàu đêm từ TP.HCM', note: 'Tàu SE2 / SE4 giường nằm tới Ga Diêu Trì (Quy Nhơn) hoặc Ga Tuy Hòa — ngủ 1 giấc tới nơi!' },
    { mode: 'bus', costVND: 750000, duration: '10–11h từ TP.HCM', note: 'Xe giường nằm Phương Trang / Mạnh Mùi chạy đêm cao tốc rất tiện' },
    { mode: 'car', costVND: 2300000, duration: '9–10h từ TP.HCM', note: 'Chạy cao tốc Bắc – Nam đoạn TP.HCM – Nha Trang – Phú Yên – Quy Nhơn' },
    { mode: 'motorbike', costVND: 550000, duration: 'Phượt cung ven biển QL1D', note: 'Chạy cung đường biển đẹp bậc nhất Việt Nam Quy Nhơn – Sông Cầu – Gành Đá Đĩa' }
  ],
  'nha-trang': [
    { mode: 'bus', costVND: 650000, duration: '5,5–6 tiếng từ TP.HCM', note: 'Cao tốc TP.HCM – Cam Lâm thông suốt! Xe cabin Phương Trang/Liên Hưng chỉ 5,5 tiếng' },
    { mode: 'train', costVND: 850000, duration: '7,5 tiếng từ Ga Sài Gòn', note: 'Tàu chất lượng cao SNT1/SNT2 giường nằm êm ái tới thẳng trung tâm TP. Nha Trang' },
    { mode: 'flight', costVND: 1750000, duration: '1h từ TP.HCM / 1h50p từ HN', note: 'Bay tới sân bay Cam Ranh (CXR, cách trung tâm Nha Trang 35km)' },
    { mode: 'car', costVND: 1650000, duration: '5 tiếng từ TP.HCM', note: 'Tự lái cao tốc thẳng tắp từ TP.HCM tới Nha Trang (~400km/chiều, chia 4 người siêu rẻ!)' },
    { mode: 'motorbike', costVND: 450000, duration: '8–9 tiếng ven biển', note: 'Phượt cung đường ven biển Phan Thiết – Bàu Trắng – Cà Ná – Vĩnh Hy – Nha Trang cực phẩm!' }
  ],
  'da-lat': [
    { mode: 'bus', costVND: 700000, duration: '6–7 tiếng từ TP.HCM', note: 'Xe giường nằm cabin đôi Phương Trang / Thành Bưởi / Lạc Hồng chạy đêm ngủ 1 giấc tới sáng' },
    { mode: 'car', costVND: 1350000, duration: '5,5–6 tiếng từ TP.HCM', note: 'Cao tốc Dầu Giây + QL20 (~300km/chiều) — nhóm 4 người đi ô tô riêng chia ra chỉ ~340k/người!' },
    { mode: 'motorbike', costVND: 350000, duration: '7–8 tiếng từ TP.HCM', note: 'Phượt đèo Bảo Lộc & đèo Prenn, chủ động luôn xe máy đi săn mây Cầu Đất!' },
    { mode: 'flight', costVND: 1850000, duration: '50p từ TP.HCM / 1h50p từ HN', note: 'Bay tới sân bay Liên Khương (DLI), đi bus/taxi 40 phút lên chợ Đà Lạt' }
  ],
  'mui-ne': [
    { mode: 'car', costVND: 850000, duration: '2,5 tiếng từ TP.HCM!', note: 'Cao tốc TP.HCM – Dầu Giây – Phan Thiết rút ngắn chỉ còn 2,5h! Đi 4 người chia xăng cực rẻ!' },
    { mode: 'bus', costVND: 420000, duration: '3 tiếng từ TP.HCM', note: 'Xe Limousine / giường nằm Phương Trang, Kumho, G5Car đón trung tâm trả tận resort Mũi Né' },
    { mode: 'train', costVND: 520000, duration: '3h45p từ Ga Sài Gòn', note: 'Tàu SPT1/SPT2 ngồi mềm điều hòa tới Ga Phan Thiết rồi đi taxi 15 phút ra Mũi Né' },
    { mode: 'motorbike', costVND: 240000, duration: '4,5 tiếng ven biển', note: 'Chạy cung đường biển Hồ Tràm – Lagi – Kê Gà – Mũi Né – Bàu Trắng siêu chill' },
    { mode: 'flight', costVND: 2400000, duration: 'Bay TP.HCM/Cam Ranh + 2,5h xe', note: 'Khách miền Bắc bay tới Tân Sơn Nhất hoặc Cam Ranh rồi bắt xe cao tốc vào Mũi Né' }
  ],
  'phu-quoc': [
    { mode: 'flight', costVND: 2600000, duration: '1h từ TP.HCM / 2h10p từ HN', note: 'Bay thẳng sân bay quốc tế Phú Quốc (PQC), chỉ cách Dương Đông 15 phút' },
    { mode: 'ferry', costVND: 1150000, duration: 'Xe tới Rạch Giá/Hà Tiên + 1,5–2,5h tàu', note: 'Combo xe giường nằm TP.HCM – Hà Tiên/Rạch Giá + Tàu cao tốc Phú Quốc Express / Superdong (tiết kiệm hơn nửa so với bay!)' },
    { mode: 'car', costVND: 2800000, duration: 'Tự lái tới Hà Tiên + Phà Thạnh Thới', note: 'Đưa thẳng ô tô lên phà Thạnh Thới sang đảo Phú Quốc cực tiện cho gia đình đông người' }
  ],
  'con-dao': [
    { mode: 'flight', costVND: 3600000, duration: '50 phút từ TP.HCM / Cần Thơ', note: 'Bay thẳng tới sân bay Cỏ Ống (VCS) — nhanh và khỏe nhất' },
    { mode: 'ferry', costVND: 1450000, duration: '2,5h từ Sóc Trăng / 4h từ Vũng Tàu', note: 'Tàu cao tốc Superdong / Phú Quốc Express từ cảng Trần Đề (Sóc Trăng) hoặc Vũng Tàu (~650k–800k/chiều)' }
  ],

  // QUỐC TẾ
  'bangkok-chiang-mai': [
    { mode: 'flight', costVND: 3800000, duration: '1h45p bay thẳng từ HN / TP.HCM', note: 'Bay thẳng Vietjet / AirAsia / Vietnam Airlines tới BKK hoặc DMK' },
    { mode: 'bus', costVND: 2400000, duration: 'Đường bộ TP.HCM – Phnom Penh – Bangkok', note: 'Dành cho dân thích trải nghiệm đường bộ xuyên Campuchia (xe Kumho/Giant Ibis ~14–16 tiếng)' }
  ],
  'truong-gia-gioi-phuong-hoang': [
    { mode: 'flight', costVND: 6500000, duration: 'Bay thẳng charter / nối chuyến', note: 'Đáp sân bay Trương Gia Giới (DYG) hoặc Trường Sa rồi nối tàu cao tốc 2h' },
    { mode: 'train', costVND: 3800000, duration: 'Đường bộ cửa khẩu Hữu Nghị + Tàu cao tốc TQ', note: 'Đi xe từ Hà Nội lên cửa khẩu Hữu Nghị (Lạng Sơn) → Nam Ninh → Tàu cao tốc tới Phượng Hoàng Cổ Trấn (tiết kiệm 35–40%!)' }
  ],
  'beijing-shanghai': [
    { mode: 'flight', costVND: 8500000, duration: '4–5 tiếng bay thẳng từ HN / TP.HCM', note: 'Bay đa chặng: đến Bắc Kinh (PEK/PKX), về từ Thượng Hải (PVG) + đi tàu cao tốc Fuxing giữa 2 thành phố' },
    { mode: 'train', costVND: 5800000, duration: 'Tàu liên vận HN – Nam Ninh + Tàu cao tốc G-Train', note: 'Dành cho người thích trải nghiệm hệ thống tàu cao tốc 350km/h xuyên Trung Quốc' }
  ]
};

export function getTransportOptions(dest) {
  if (DEST_TRANSPORT_MAP[dest.id]) {
    return DEST_TRANSPORT_MAP[dest.id].map((opt) => ({
      ...TRANSPORT_MODE_META[opt.mode],
      ...opt
    }));
  }

  // Default for other international flight destinations
  const budgetFlight = Math.round((dest.flightCostVND * 0.82) / 100000) * 100000;
  return [
    {
      ...TRANSPORT_MODE_META.flight,
      costVND: dest.flightCostVND,
      duration: 'Bay quốc tế tiêu chuẩn',
      note: 'Hãng bay đầy đủ hành lý ký gửi / bay thẳng hoặc 1 điểm dừng đẹp giờ'
    },
    {
      ...TRANSPORT_MODE_META.flight,
      id: 'flight-saver',
      mode: 'flight-saver',
      label: 'Máy bay săn vé rẻ',
      icon: '🏷️',
      costVND: budgetFlight,
      duration: 'Hãng giá rẻ / săn khuyến mãi sớm',
      note: 'Đặt trước 2–3 tháng hoặc đi hãng LCC (hành lý xách tay 7kg) tiết kiệm ~18%'
    }
  ];
}

export function getDefaultTransportOption(dest) {
  return getTransportOptions(dest)[0];
}

export function computeTransportGroupCost(option, unitCost, people) {
  const safePeople = Math.max(1, Number(people) || 1);
  if (option.pricingType === 'perCar') {
    const cars = Math.ceil(safePeople / 4);
    return { total: unitCost * cars, count: cars, hint: `${cars} xe ô tô (xăng + cao tốc) ÷ ${safePeople} người` };
  }
  if (option.pricingType === 'perBike') {
    const bikes = Math.ceil(safePeople / 2);
    return { total: unitCost * bikes, count: bikes, hint: `${bikes} xe máy (2 người/xe) ÷ ${safePeople} người` };
  }
  return { total: unitCost * safePeople, count: safePeople, hint: `Khứ hồi × ${safePeople} người` };
}
