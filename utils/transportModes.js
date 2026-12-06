// Dữ liệu phương tiện di chuyển đa dạng cho 25 điểm đến
// pricingType: 'perPerson' (tính theo đầu người) | 'perCar' (tính theo xe 4-5 chỗ, chia đều nhóm) | 'perBike' (tính theo xe máy 2 người/xe)

export const ORIGIN_CITIES = {
  hcm: { id: 'hcm', label: 'TP.HCM', short: 'TP.HCM', zone: 'south', mapsName: 'Ho Chi Minh City, Vietnam', flightName: 'Ho Chi Minh City' },
  hn: { id: 'hn', label: 'Hà Nội', short: 'Hà Nội', zone: 'north', mapsName: 'Hanoi, Vietnam', flightName: 'Hanoi' },
  dn: { id: 'dn', label: 'Đà Nẵng', short: 'Đà Nẵng', zone: 'central', mapsName: 'Da Nang, Vietnam', flightName: 'Da Nang' }
};

const DEST_ZONE_MAP = {
  'ha-giang': 'north',
  'sa-pa': 'north',
  'ha-long-cat-ba': 'north',
  'ninh-binh': 'north',
  'moc-chau': 'north',
  'cao-bang': 'north',
  'ta-xua-mu-cang-chai': 'north',
  'phong-nha': 'central',
  'hue': 'central',
  'da-nang': 'central',
  'hoi-an': 'central',
  'quy-nhon-phu-yen': 'central',
  'mang-den': 'central',
  'nha-trang': 'south',
  'da-lat': 'south',
  'mui-ne': 'south',
  'vinh-hy-ninh-thuan': 'south',
  'buon-ma-thuot': 'south',
  'can-tho-mien-tay': 'south',
  'phu-quoc': 'south',
  'con-dao': 'south'
};

export function getOriginMeta(originId = 'hcm') {
  return ORIGIN_CITIES[originId] || ORIGIN_CITIES.hcm;
}

export function getDestZone(dest) {
  return DEST_ZONE_MAP[dest.id] || (dest.region === 'vietnam' ? 'central' : 'intl');
}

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
  'cao-bang': [
    { mode: 'bus', costVND: 650000, duration: '6 tiếng từ Hà Nội', note: 'Xe giường nằm cabin đôi (Thanh Ly, Vĩnh Dung) chạy cao tốc Lạng Sơn – Cao Bằng' },
    { mode: 'car', costVND: 1350000, duration: '5,5 tiếng từ Hà Nội', note: 'Chạy cao tốc HN – Lạng Sơn – QL4A hoặc QL3 qua Bắc Kạn (chia đều 4–5 người/xe)' },
    { mode: 'motorbike', costVND: 420000, duration: '7 tiếng từ Hà Nội', note: 'Phượt cung Đông Bắc qua Đèo Mã Phục – Bản Giốc – Đèo Mẻ Pia siêu hùng vĩ!' },
    { mode: 'flight', costVND: 2600000, duration: 'Bay Nội Bài + 6h xe', note: 'Khách miền Trung/Nam bay tới Nội Bài rồi lên xe cabin đi thẳng TP. Cao Bằng' }
  ],
  'ta-xua-mu-cang-chai': [
    { mode: 'bus', costVND: 650000, duration: '5,5–6 tiếng từ Hà Nội', note: 'Xe limousine / giường nằm thẳng Bắc Yên – Tà Xùa hoặc Mù Cang Chải' },
    { mode: 'motorbike', costVND: 380000, duration: '6–7 tiếng từ Hà Nội', note: 'Cung phượt Tây Bắc kinh điển chạy QL32 qua Thanh Sơn – Bắc Yên – Đèo Khau Phạ!' },
    { mode: 'car', costVND: 1300000, duration: '5,5 tiếng từ Hà Nội', note: 'Ô tô tự lái (ưu tiên gầm cao) qua Tú Lệ – Đèo Khau Phạ chia 4 người cực tiết kiệm' },
    { mode: 'flight', costVND: 2650000, duration: 'Bay Nội Bài + 5,5h xe', note: 'Bay ra Nội Bài rồi ghép xe limousine thẳng lên Tây Bắc' }
  ],
  'phong-nha': [
    { mode: 'train', costVND: 950000, duration: '9,5h tàu đêm từ Hà Nội', note: 'Tàu Thống Nhất SE giường nằm tới thẳng Ga Đồng Hới (ngủ 1 giấc sáng tới nơi!)' },
    { mode: 'bus', costVND: 650000, duration: '8–9 tiếng cao tốc từ Hà Nội', note: 'Xe giường nằm cabin (Hưng Long, Quang Tửu) chạy cao tốc Bắc – Nam trả tận Phong Nha' },
    { mode: 'flight', costVND: 1650000, duration: '1h bay từ HN / 1h35p từ TP.HCM', note: 'Bay thẳng sân bay Đồng Hới (VDH), cách Phong Nha 45 phút' },
    { mode: 'car', costVND: 1900000, duration: '7–8 tiếng cao tốc', note: 'Cao tốc Bắc – Nam thông suốt Hà Nội – Quảng Bình tự lái siêu êm' },
    { mode: 'motorbike', costVND: 420000, duration: 'Phượt đường HCM nhánh Tây', note: 'Chạy cung đường Hồ Chí Minh nhánh Tây rợp bóng rừng nguyên sinh Phong Nha!' }
  ],
  'mang-den': [
    { mode: 'bus', costVND: 700000, duration: '6h từ Đà Nẵng / 11h từ TP.HCM', note: 'Xe giường nằm chạy thẳng lên trung tâm Măng Đen (Phượng Thu, Minh Quốc, Tân Anh)' },
    { mode: 'flight', costVND: 1750000, duration: 'Bay Pleiku + 2h xe ghép', note: 'Bay thẳng sân bay Pleiku (PXU) rồi đi xe ghép 105km lên Măng Đen' },
    { mode: 'car', costVND: 1600000, duration: 'Linh hoạt tự lái Tây Nguyên', note: 'Tự lái xuyên QL14 – QL24 qua rừng thông Măng Đen cực êm (chia cả xe)' },
    { mode: 'motorbike', costVND: 400000, duration: 'Phượt đèo Vi Ô Lắk / QL14', note: 'Chạy xe máy dọc đường Hồ Chí Minh hoặc đổ đèo Vi Ô Lắk nối biển Quy Nhơn siêu đẹp!' }
  ],
  'buon-ma-thuot': [
    { mode: 'bus', costVND: 620000, duration: '7 tiếng đêm từ TP.HCM', note: 'Xe giường nằm cabin đôi (Tiến Oanh, Kumho, Loan Sáng) ngủ 1 giấc sáng tới phố núi!' },
    { mode: 'flight', costVND: 1600000, duration: '55p từ TP.HCM / 1h45p từ HN', note: 'Bay thẳng sân bay Buôn Ma Thuột (BMV), chỉ cách trung tâm 10 phút' },
    { mode: 'car', costVND: 1450000, duration: '6,5 tiếng từ TP.HCM', note: 'Tự lái QL14 rộng đẹp qua Bình Phước – Đắk Nông – Đắk Lắk (chia 4 người siêu rẻ)' },
    { mode: 'motorbike', costVND: 380000, duration: '7,5–8 tiếng từ TP.HCM', note: 'Cung phượt Tây Nguyên QL14 / QL27 nối thẳng Đà Lạt – Buôn Ma Thuột – Măng Đen!' }
  ],
  'vinh-hy-ninh-thuan': [
    { mode: 'bus', costVND: 520000, duration: '4–4,5 tiếng cao tốc từ TP.HCM', note: 'Cao tốc TP.HCM – Vĩnh Hảo thông suốt! Xe cabin Thiện Trí, An Anh, Tân Hoàng Anh cực nhanh' },
    { mode: 'car', costVND: 1150000, duration: '4 tiếng từ TP.HCM', note: 'Lái xe thẳng tắp cao tốc rồi vi vu cung đường biển DT702 đẹp nhất Việt Nam!' },
    { mode: 'train', costVND: 680000, duration: '5,5 tiếng từ Ga Sài Gòn', note: 'Tàu Thống Nhất SE tới thẳng Ga Tháp Chàm (Phan Rang), rất êm cho gia đình' },
    { mode: 'motorbike', costVND: 320000, duration: '6,5–7 tiếng cung ven biển', note: 'Phượt cung ven biển đẹp nhất VN: Phan Thiết – Bàu Trắng – Cà Ná – Mũi Dinh – Vĩnh Hy!' },
    { mode: 'flight', costVND: 1700000, duration: 'Bay Cam Ranh + 1h xe DT702', note: 'Bay tới sân bay Cam Ranh (CXR) rồi chạy thẳng đường biển Bình Tiên – Vĩnh Hy chỉ 60km' }
  ],
  'can-tho-mien-tay': [
    { mode: 'bus', costVND: 350000, duration: '2,5–3 tiếng cao tốc từ TP.HCM', note: 'Xe Phương Trang / Thành Bưởi chạy cao tốc Trung Lương – Mỹ Thuận – Cần Thơ 15 phút/chuyến!' },
    { mode: 'car', costVND: 650000, duration: '2,5 tiếng từ TP.HCM', note: 'Cao tốc thẳng tắp từ TP.HCM tới cầu Cần Thơ — nhóm 4 người chia xăng cực rẻ!' },
    { mode: 'motorbike', costVND: 220000, duration: '3,5–4 tiếng từ TP.HCM', note: 'Chạy QL1A qua Tiền Giang – Vĩnh Long – Cầu Mỹ Thuận ngắm miệt vườn sông nước' },
    { mode: 'flight', costVND: 1650000, duration: '2h từ HN / 1h25p từ Đà Nẵng', note: 'Khách miền Bắc/Trung bay thẳng tới Sân bay Quốc tế Cần Thơ (VCA)' }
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

export function getTransportOptions(dest, originId = 'hcm') {
  const origin = getOriginMeta(originId);

  if (DEST_TRANSPORT_MAP[dest.id]) {
    const baseList = DEST_TRANSPORT_MAP[dest.id].map((opt) => ({
      ...TRANSPORT_MODE_META[opt.mode],
      ...opt
    }));

    if (dest.region !== 'vietnam') {
      return baseList.map((o) => ({
        ...o,
        note: `${o.note} (xuất phát từ ${origin.label})`
      }));
    }

    const dZone = getDestZone(dest);
    // Same-city special case (e.g. Đà Nẵng origin -> Đà Nẵng / Hội An)
    if (origin.id === 'dn' && (dest.id === 'da-nang' || dest.id === 'hoi-an')) {
      return [
        { ...TRANSPORT_MODE_META.motorbike, mode: 'motorbike', costVND: 80000, duration: '15–40 phút từ trung tâm Đà Nẵng', note: `Di chuyển ngay trong khu vực ${origin.label} – Hội An siêu gọn nhẹ` },
        { ...TRANSPORT_MODE_META.car, mode: 'car', costVND: 220000, duration: '15–35 phút từ Đà Nẵng', note: 'Ô tô riêng / Grab đưa đón tận nơi' },
        { ...TRANSPORT_MODE_META.bus, mode: 'bus', costVND: 120000, duration: '30–45 phút', note: 'Xe buýt / shuttle bus nội vùng Đà Nẵng – Hội An' }
      ];
    }

    // Same region zone as destination -> local/short-range defaults already match closely
    if (origin.zone === dZone) {
      return baseList;
    }

    // Different region zone -> cross-region travel! Prioritize Flight, adjust overland costs & durations realistically
    const isCrossNorthSouth =
      (origin.zone === 'north' && dZone === 'south') || (origin.zone === 'south' && dZone === 'north');
    const isIsland = dest.id === 'phu-quoc' || dest.id === 'con-dao';

    const adjusted = baseList.map((opt) => {
      if (opt.mode === 'flight') {
        const flightBase = isCrossNorthSouth ? Math.max(opt.costVND, isIsland ? 3400000 : 2850000) : Math.max(opt.costVND, 2100000);
        return {
          ...opt,
          costVND: Math.round(flightBase / 50000) * 50000,
          duration: isCrossNorthSouth ? `~2h bay từ ${origin.label} (+ trung chuyển)` : `~1h15p bay từ ${origin.label}`,
          note: `Bay từ ${origin.label} tới sân bay gần ${dest.name} nhất — nhanh & tiết kiệm sức nhất!`
        };
      }
      if (opt.mode === 'train') {
        const trainCost = isCrossNorthSouth ? 2100000 : 1250000;
        return {
          ...opt,
          costVND: trainCost,
          duration: isCrossNorthSouth ? `24–30 tiếng tàu SE từ ${origin.label}` : `10–15 tiếng tàu SE từ ${origin.label}`,
          note: `Tàu Thống Nhất SE giường nằm mềm xuất phát từ ga ${origin.label}`
        };
      }
      if (opt.mode === 'bus') {
        const busCost = isCrossNorthSouth ? 1650000 : 950000;
        return {
          ...opt,
          costVND: busCost,
          duration: isCrossNorthSouth ? `26–32 tiếng xe xuyên Việt từ ${origin.label}` : `11–15 tiếng xe cabin từ ${origin.label}`,
          note: `Xe giường nằm đường dài xuất phát từ ${origin.label} (nên cân nhắc bay nếu quỹ thời gian ngắn)`
        };
      }
      if (opt.mode === 'car') {
        const carCost = isCrossNorthSouth ? 4600000 : 2500000;
        return {
          ...opt,
          costVND: carCost,
          duration: isCrossNorthSouth ? `Roadtrip 2–3 ngày từ ${origin.label}` : `10–14 tiếng cao tốc từ ${origin.label}`,
          note: `Xăng + phí cao tốc khứ hồi xuất phát từ ${origin.label} (chia đều 4–5 người/xe)`
        };
      }
      if (opt.mode === 'motorbike') {
        const bikeCost = isCrossNorthSouth ? 1250000 : 680000;
        return {
          ...opt,
          costVND: bikeCost,
          duration: isCrossNorthSouth ? `Phượt xuyên Việt từ ${origin.label} (hoặc gửi xe tàu hỏa)` : `Phượt liên vùng từ ${origin.label}`,
          note: `Phượt xuyên miền từ ${origin.label} (mẹo: có thể gửi xe máy theo tàu hỏa SE để đỡ mệt chặng thẳng!)`
        };
      }
      if (opt.mode === 'ferry') {
        const ferryCost = isCrossNorthSouth ? 2600000 : 1950000;
        return {
          ...opt,
          costVND: ferryCost,
          duration: `Di chuyển từ ${origin.label} tới cảng + tàu cao tốc`,
          note: `Kết hợp di chuyển từ ${origin.label} xuống cảng biển rồi đi tàu cao tốc ra ${dest.name}`
        };
      }
      return opt;
    });

    // Ensure Flight is first (default) for cross-region domestic trips!
    const flightIdx = adjusted.findIndex((o) => o.mode === 'flight');
    if (flightIdx > 0) {
      const [fl] = adjusted.splice(flightIdx, 1);
      adjusted.unshift(fl);
    }
    return adjusted;
  }

  // Default for other international flight destinations
  const budgetFlight = Math.round((dest.flightCostVND * 0.82) / 100000) * 100000;
  return [
    {
      ...TRANSPORT_MODE_META.flight,
      costVND: dest.flightCostVND,
      duration: `Bay quốc tế từ ${origin.label}`,
      note: `Hãng bay đầy đủ hành lý ký gửi xuất phát từ sân bay ${origin.label}`
    },
    {
      ...TRANSPORT_MODE_META.flight,
      id: 'flight-saver',
      mode: 'flight-saver',
      label: 'Máy bay săn vé rẻ',
      icon: '🏷️',
      costVND: budgetFlight,
      duration: `Hãng giá rẻ từ ${origin.label}`,
      note: `Đặt trước 2–3 tháng từ ${origin.label} (hành lý xách tay 7kg) tiết kiệm ~18%`
    }
  ];
}

export function getDefaultTransportOption(dest, originId = 'hcm') {
  return getTransportOptions(dest, originId)[0];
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

// =========================================================
// DYNAMIC ITINERARY ADAPTER — ĐỒNG BỘ LỊCH TRÌNH THEO PHƯƠNG TIỆN
// =========================================================
const ARRIVAL_TRIGGER_RE =
  /đáp sân bay|hạ cánh|di chuyển cao tốc|di chuyển từ hà nội|di chuyển hà nội|khởi hành cao tốc|limousine|xe giường nằm|xe cabin|nhận xe máy/i;
const DEPARTURE_TRIGGER_RE =
  /ra sân bay|sân bay.*bay về|lên xe limousine|lên xe cabin|xe giường nằm.*về|về lại hà nội|về lại tp\.hcm|tàu cao tốc về lại|hoặc bến xe limousine|trước khi lên xe/i;

function extractSuffixAfterArrival(activity) {
  // Giữ lại phần ăn uống / tham quan đi kèm trong slot đầu tiên (sau dấu & hoặc dấu phẩy cuối)
  if (!activity) return '';
  if (activity.includes('&')) {
    const parts = activity.split('&');
    const kept = parts.slice(1).join('&').trim();
    if (kept && !/sân bay|hạ cánh|limousine/i.test(kept)) return kept;
  }
  const match = activity.match(/(ăn sáng[^,]*|ăn trưa[^,]*|dừng check-in[^,]*|tham quan[^,]*|ghé [^,]*)/i);
  return match ? match[1].trim() : '';
}

function extractPrefixBeforeDeparture(activity) {
  // Giữ lại phần mua quà / ăn uống / tham quan trước khi ra xe/sân bay
  if (!activity) return '';
  if (/^(tắm gội|ghé thác|mua )/i.test(activity)) {
    return activity.replace(/\s*&\s*(ra sân bay|lên xe|di chuyển ra).*$/i, '').trim();
  }
  if (activity.includes('&')) {
    const first = activity.split('&')[0].trim();
    if (first && !/trả phòng|nhận hành lý|ra sân bay|lên xe|di chuyển ra/i.test(first)) {
      return first;
    }
  }
  return '';
}

function buildArrivalCopy(dest, opt, prevLeg = null) {
  if (prevLeg) {
    const mode = prevLeg.modeId || 'bus';
    const labelMap = {
      motorbike: `Phượt xe máy từ ${prevLeg.from.name} tới ${dest.name}`,
      car: `Lái ô tô từ ${prevLeg.from.name} tới ${dest.name}`,
      train: `Tới ${dest.name} bằng tàu hỏa từ ${prevLeg.from.name}`,
      bus: `Đi ${prevLeg.mode} từ ${prevLeg.from.name} tới ${dest.name}`,
      ferry: `Đi tàu cao tốc nối chặng tới ${dest.name}`,
      flight: `Bay nối chặng từ ${prevLeg.from.name} tới ${dest.name}`
    };
    return {
      prefix: `${prevLeg.icon} ${labelMap[mode] || `Di chuyển từ ${prevLeg.from.name} tới ${dest.name}`}`,
      detail: `${prevLeg.mode} (${prevLeg.duration}). ${prevLeg.note}. Về khách sạn gửi hành lý / nhận phòng rồi bắt đầu khám phá ${dest.name}.`,
      cost: `~${Math.round(prevLeg.costPerPerson / 1000).toLocaleString('vi-VN')}k/người (chặng nối)`
    };
  }

  const mode = opt.mode === 'flight-saver' ? 'flight' : opt.mode;
  const durationText = opt.duration ? ` (${opt.duration})` : '';
  const map = {
    motorbike: {
      prefix: `🏍️ Phượt xe máy tới ${dest.name}`,
      detail: `Chạy xe máy cá nhân tới ${dest.name}${durationText}. ${opt.note}. Tới nơi gửi đồ/nhận phòng nghỉ ngơi — lợi thế cực lớn là bạn đã có sẵn xe máy để chủ động vi vu mọi ngóc ngách, không tốn tiền thuê xe!`
    },
    car: {
      prefix: `🚗 Lái ô tô cá nhân tới ${dest.name}`,
      detail: `Chủ động lái ô tô tới ${dest.name}${durationText}. ${opt.note}. Tới trung tâm gửi xe tại khách sạn/bãi đỗ, nhận phòng nghỉ ngơi và bắt đầu lịch trình.`
    },
    train: {
      prefix: `🚂 Tới ga tàu hỏa ${dest.name}`,
      detail: `Xuống tàu hỏa${durationText}. ${opt.note}. Bắt taxi/Grab hoặc thuê xe máy ngay gần ga về khách sạn gửi hành lý rồi khởi hành tham quan.`
    },
    bus: {
      prefix: `🚌 Tới ${dest.name} bằng ${opt.label}`,
      detail: `Di chuyển bằng xe khách / Limousine${durationText}. ${opt.note}. Xe trả tại trung tâm hoặc tận khách sạn để bạn gửi đồ và bắt đầu khám phá.`
    },
    ferry: {
      prefix: `⛴️ Tới ${dest.name} bằng tàu cao tốc biển`,
      detail: `Cập cảng tàu cao tốc${durationText}. ${opt.note}. Di chuyển từ bến cảng về trung tâm nhận phòng, gửi hành lý và ăn nhẹ nạp năng lượng.`
    },
    flight: {
      prefix: `✈️ Bay tới ${dest.name}`,
      detail: `Di chuyển đường hàng không${durationText}. ${opt.note}. Làm thủ tục nhận hành lý và di chuyển về trung tâm nhận phòng / gửi đồ.`
    }
  };
  return map[mode] || map.bus;
}

function buildDepartureCopy(dest, opt, nextLeg = null, originLabel = '') {
  if (nextLeg) {
    return {
      prefix: `Trả phòng & Khởi hành sang ${nextLeg.to.name} (${nextLeg.icon} ${nextLeg.mode})`,
      detail: `Thu dọn hành lý, trả phòng tại ${dest.name} và nối chặng sang ${nextLeg.to.name} (${nextLeg.duration}). ${nextLeg.note}.`
    };
  }

  const backTo = originLabel ? ` về ${originLabel}` : ' về nhà';
  const mode = opt.mode === 'flight-saver' ? 'flight' : opt.mode;
  const durationText = opt.duration ? ` (${opt.duration})` : '';
  const map = {
    motorbike: {
      prefix: `🏍️ Trả phòng & Chạy xe máy${backTo}`,
      detail: `Kiểm tra kỹ phanh, lốp, đổ đầy bình xăng và chằng gọn hành lý trước khi lên đường chạy xe máy${backTo}${durationText}. Nên xuất phát sớm để tránh chạy đèo/đường tối. ${opt.note}.`
    },
    car: {
      prefix: `🚗 Trả phòng & Lái ô tô cá nhân${backTo}`,
      detail: `Chất hành lý, đặc sản lên cốp xe và lái ô tô${backTo}${durationText}. ${opt.note}. Có thể dừng nghỉ uống cà phê giữa chặng thoải mái.`
    },
    train: {
      prefix: `🚂 Trả phòng & Ra ga lên tàu hỏa${backTo}`,
      detail: `Di chuyển ra ga trước giờ tàu chạy 30–40 phút${durationText}. ${opt.note}. Nghỉ ngơi ngắm cảnh trên tàu kết thúc chuyến đi.`
    },
    bus: {
      prefix: `🚌 Trả phòng & Lên ${opt.label}${backTo}`,
      detail: `Xe đón tại điểm hẹn / khách sạn trung tâm${durationText}. ${opt.note}. Ngủ một giấc êm ái kết thúc chuyến đi trọn vẹn.`
    },
    ferry: {
      prefix: `⛴️ Trả phòng & Ra bến tàu cao tốc${backTo}`,
      detail: `Có mặt tại bến tàu trước giờ khởi hành 30–45 phút${durationText}. ${opt.note}. Kết thúc hành trình biển đảo trọn vẹn.`
    },
    flight: {
      prefix: `✈️ Trả phòng & Ra sân bay làm thủ tục bay${backTo}`,
      detail: `Di chuyển ra sân bay trước giờ bay 90–120 phút${durationText}. ${opt.note}. Kết thúc chuyến đi trọn vẹn.`
    }
  };
  return map[mode] || map.bus;
}

function softenLocalRentalText(detail, mode) {
  if (!detail) return detail;
  if (mode === 'motorbike') {
    return detail
      .replace(/Thuê xe máy\/taxi/gi, 'Chạy xe máy của bạn')
      .replace(/Thuê xe máy/gi, 'Chạy xe máy của bạn')
      .replace(/thuê xe máy/g, 'chạy xe máy của bạn');
  }
  if (mode === 'car') {
    return detail
      .replace(/Thuê xe máy\/taxi/gi, 'Lái ô tô cá nhân')
      .replace(/Thuê xe máy/gi, 'Lái ô tô cá nhân');
  }
  return detail;
}

export function adaptDayTimelineForTransport(dest, dayObj, {
  isFirstDayOfStop = false,
  isLastDayOfStop = false,
  arrivalOpt = null,
  returnOpt = null,
  prevLeg = null,
  nextLeg = null,
  originId = 'hcm'
} = {}) {
  const originLabel = getOriginMeta(originId).label;
  const effectiveArrivalOpt = arrivalOpt || getDefaultTransportOption(dest, originId);
  const effectiveReturnOpt = returnOpt || effectiveArrivalOpt;
  const activeMode = prevLeg ? prevLeg.modeId : (effectiveArrivalOpt.mode === 'flight-saver' ? 'flight' : effectiveArrivalOpt.mode);
  const slots = dayObj.timeline || [];

  return slots.map((slot, idx) => {
    const isFirstSlot = isFirstDayOfStop && idx === 0;
    const isLastSlot = isLastDayOfStop && idx === slots.length - 1;
    const combinedText = `${slot.activity || ''} ${slot.detail || ''}`;

    // 1. Adapt Arrival Slot (Day 1 Slot 0)
    if (isFirstSlot && (prevLeg || ARRIVAL_TRIGGER_RE.test(combinedText))) {
      const arrival = buildArrivalCopy(dest, effectiveArrivalOpt, prevLeg);
      const keptSuffix = extractSuffixAfterArrival(slot.activity);
      const newActivity = keptSuffix ? `${arrival.prefix} & ${keptSuffix}` : arrival.prefix;

      let newDetail = arrival.detail;
      if (keptSuffix && slot.detail && !/limousine|sân bay|hạ cánh|cao tốc|nhận xe máy/i.test(slot.detail)) {
        newDetail = `${arrival.detail} ${slot.detail}`;
      }
      return {
        ...slot,
        activity: newActivity,
        detail: softenLocalRentalText(newDetail, activeMode),
        cost: arrival.cost || slot.cost,
        _transportAdapted: true
      };
    }

    // 2. Adapt Departure Slot (Last Day, Last Slot)
    if (isLastSlot && (nextLeg || DEPARTURE_TRIGGER_RE.test(combinedText))) {
      const dep = buildDepartureCopy(dest, effectiveReturnOpt, nextLeg, originLabel);
      const keptPrefix = extractPrefixBeforeDeparture(slot.activity);
      const cleanDep = dep.prefix.replace(/Trả phòng\s*&\s*/i, '');
      const newActivity = keptPrefix ? `${keptPrefix} → ${cleanDep}` : dep.prefix;
      return {
        ...slot,
        activity: newActivity,
        detail: dep.detail,
        _transportAdapted: true
      };
    }

    // 3. Soften any stray "limousine / thuê xe máy" text in other slots when user rides own motorbike/car
    let adaptedDetail = softenLocalRentalText(slot.detail, activeMode);
    if (isLastDayOfStop && !isLastSlot && /lên xe limousine|lên xe cabin|ra sân bay/i.test(adaptedDetail)) {
      const dep = buildDepartureCopy(dest, effectiveReturnOpt, nextLeg, originLabel);
      adaptedDetail = adaptedDetail.replace(/trước khi (lên xe limousine|lên xe giường nằm|lên xe cabin|ra sân bay)[^.]*\./i, `trước khi ${dep.prefix.replace(/^[^\s]+\s/, '').toLowerCase()}.`);
    }

    return {
      ...slot,
      detail: adaptedDetail
    };
  });
}

export function adaptDestinationItinerary(dest, transportOpt, originId = 'hcm') {
  const days = dest.itinerary || [];
  return days.map((dayObj, dIdx) => ({
    ...dayObj,
    timeline: adaptDayTimelineForTransport(dest, dayObj, {
      isFirstDayOfStop: dIdx === 0,
      isLastDayOfStop: dIdx === days.length - 1,
      arrivalOpt: transportOpt,
      returnOpt: transportOpt,
      originId
    })
  }));
}
