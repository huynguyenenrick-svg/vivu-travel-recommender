// Module Ghép & Tinh Chỉnh Hành Trình Đa Điểm Đến (Multi-Destination Trip Builder & Studio)
// Hỗ trợ: 8 cung đường mẫu, chặng nối đa phương tiện tùy chỉnh, tinh chỉnh chi phí & vé tham quan từng chặng,
// mục tiêu ngân sách + tự tối ưu + dự phòng + khoản chi riêng, và chỉnh sửa lịch trình từng ngày.

import { addDaysToISO } from './bookingLinks.js';
import {
  getTransportOptions,
  getDefaultTransportOption,
  computeTransportGroupCost,
  adaptDayTimelineForTransport
} from './transportModes.js';

export const PRESET_MULTI_TRIPS = [
  {
    id: 'mien-trung-di-san',
    zone: 'central',
    title: 'Miền Trung Di Sản',
    badge: '🔥 Hot nhất VN',
    tagline: 'Biển Mỹ Khê → Đèn lồng Hội An → Cố đô Huế qua Đèo Hải Vân',
    stops: [
      { id: 'da-nang', days: 2 },
      { id: 'hoi-an', days: 2 },
      { id: 'hue', days: 2 }
    ]
  },
  {
    id: 'len-rung-xuong-bien',
    zone: 'highlands',
    title: 'Lên Rừng Xuống Biển',
    badge: '🌲🌊 Cực phẩm Nam Bộ',
    tagline: 'Săn mây phố núi Đà Lạt → Đổ đèo Khánh Lê tắm biển Nha Trang',
    stops: [
      { id: 'da-lat', days: 3 },
      { id: 'nha-trang', days: 2 }
    ]
  },
  {
    id: 'ky-quan-mien-bac',
    zone: 'north',
    title: 'Kỳ Quan Miền Bắc',
    badge: '⛰️⛵ 4N3Đ Gọn đẹp',
    tagline: 'Tràng An – Hang Múa Ninh Bình → Du thuyền Vịnh Hạ Long – Cát Bà',
    stops: [
      { id: 'ninh-binh', days: 2 },
      { id: 'ha-long-cat-ba', days: 2 }
    ]
  },
  {
    id: 'duyen-hai-nang-gio',
    zone: 'central',
    title: 'Duyên Hải Nắng Gió',
    badge: '🏜️🏖️ Cung đường biển',
    tagline: 'Đồi cát Bàu Trắng Mũi Né → Biển xanh Kỳ Co & Gành Đá Đĩa',
    stops: [
      { id: 'mui-ne', days: 2 },
      { id: 'quy-nhon-phu-yen', days: 3 }
    ]
  },
  {
    id: 'san-may-tay-dong-bac',
    zone: 'north',
    title: 'Săn Mây Tây – Đông Bắc',
    badge: '🏔️ Phượt thủ mê',
    tagline: 'Nóc nhà Fansipan Sa Pa → Đèo Mã Pí Lèng & Sông Nho Quế Hà Giang',
    stops: [
      { id: 'sa-pa', days: 3 },
      { id: 'ha-giang', days: 3 }
    ]
  },
  {
    id: 'dong-bac-hung-vi',
    zone: 'north',
    title: 'Đông Bắc Hùng Vĩ',
    badge: '🌊⛰️ Cung phượt số 1',
    tagline: 'Mã Pí Lèng Hà Giang → Đèo Mẻ Pia 14 tầng → Thác Bản Giốc Cao Bằng',
    stops: [
      { id: 'ha-giang', days: 3 },
      { id: 'cao-bang', days: 3 }
    ]
  },
  {
    id: 'tay-bac-tu-dai-dinh-deo',
    zone: 'north',
    title: 'Tây Bắc Tứ Đại Đỉnh Đèo',
    badge: '☁️🌾 Săn mây – Mùa vàng',
    tagline: 'Đồi chè Mộc Châu → Biển mây Tà Xùa – Đèo Khau Phạ → Đỉnh Fansipan Sa Pa',
    stops: [
      { id: 'moc-chau', days: 2 },
      { id: 'ta-xua-mu-cang-chai', days: 2 },
      { id: 'sa-pa', days: 2 }
    ]
  },
  {
    id: 'dai-ngan-tay-nguyen',
    zone: 'highlands',
    title: 'Đại Ngàn Tây Nguyên',
    badge: '🌲☕ Xuyên cao nguyên',
    tagline: 'Phố hoa Đà Lạt → Thủ phủ Cà phê Buôn Ma Thuột → Rừng thông Măng Đen',
    stops: [
      { id: 'da-lat', days: 2 },
      { id: 'buon-ma-thuot', days: 2 },
      { id: 'mang-den', days: 2 }
    ]
  },
  {
    id: 'di-san-bac-trung-bo',
    zone: 'central',
    title: 'Kỳ Quan Hang Động – Di Sản',
    badge: '🦇🏯 Xuyên Miền Trung',
    tagline: 'Động Phong Nha – Thiên Đường → Cố đô Huế → Đèo Hải Vân → Đà Nẵng – Hội An',
    stops: [
      { id: 'phong-nha', days: 2 },
      { id: 'hue', days: 2 },
      { id: 'da-nang', days: 2 },
      { id: 'hoi-an', days: 1 }
    ]
  },
  {
    id: 'cung-bien-dep-nhat-vn',
    zone: 'central',
    title: 'Cung Biển Đẹp Nhất VN (DT702)',
    badge: '🏖️🏍️ Biển xanh nắng vàng',
    tagline: 'Đồi cát Bàu Trắng Mũi Né → Hang Rái – Vịnh Vĩnh Hy → Biển Nha Trang',
    stops: [
      { id: 'mui-ne', days: 2 },
      { id: 'vinh-hy-ninh-thuan', days: 2 },
      { id: 'nha-trang', days: 2 }
    ]
  },
  {
    id: 'mien-tay-dao-ngoc',
    zone: 'south',
    title: 'Miền Tây Sông Nước – Đảo Ngọc',
    badge: '🚤🌴 Chợ nổi → Biển đảo',
    tagline: 'Chợ nổi Cái Răng – Cồn Sơn Cần Thơ → Tàu cao tốc Hà Tiên ra Phú Quốc',
    stops: [
      { id: 'can-tho-mien-tay', days: 2 },
      { id: 'phu-quoc', days: 3 }
    ]
  },
  {
    id: 'bien-dao-do-thi-sea',
    zone: 'intl',
    title: 'Singapore – Bali',
    badge: '🌴🏙️ Miễn visa',
    tagline: 'Thành phố tương lai Singapore → Nghỉ dưỡng villa & Nusa Penida Bali',
    stops: [
      { id: 'singapore', days: 3 },
      { id: 'bali', days: 4 }
    ]
  },
  {
    id: 'dong-a-hai-quoc-gia',
    zone: 'intl',
    title: 'Nhật Bản – Hàn Quốc',
    badge: '🌸 Đông Á mơ ước',
    tagline: 'Tokyo – Núi Phú Sĩ – Kyoto → Bay thẳng sang Seoul – Đảo Jeju',
    stops: [
      { id: 'tokyo-kyoto', days: 5 },
      { id: 'seoul-jeju', days: 3 }
    ]
  },
  {
    id: 'giac-mo-chau-au',
    zone: 'intl',
    title: 'Pháp – Thụy Sĩ Alps',
    badge: '🗼🏔️ Châu Âu kinh điển',
    tagline: 'Kinh đô ánh sáng Paris → Tàu cao tốc TGV tới dãy Alps Thụy Sĩ',
    stops: [
      { id: 'paris-nice', days: 4 },
      { id: 'switzerland', days: 4 }
    ]
  }
];

// Bảng chặng nối thực tế hai chiều giữa các cặp điểm đến phổ biến (mặc định tối ưu nhất)
const INTERCITY_ROUTES = {
  'da-nang|hoi-an': { modeId: 'car', icon: '🚗', mode: 'Ô tô riêng / Grab', duration: '35–45 phút (30km)', costPerPerson: 140000, pricingType: 'perPerson', note: 'Đi theo trục đường biển Võ Nguyên Giáp – Trường Sa cực êm (~280k/xe 4 chỗ)' },
  'da-nang|hue': { modeId: 'train', icon: '🚂', mode: 'Tàu du lịch Di sản / Limousine', duration: '2,5–3 tiếng (100km)', costPerPerson: 210000, pricingType: 'perPerson', note: 'Tàu "Kết nối di sản miền Trung" ngắm trọn vịnh Lăng Cô & Đèo Hải Vân!' },
  'hoi-an|hue': { modeId: 'bus', icon: '🚌', mode: 'Limousine / Xe riêng qua Hải Vân', duration: '3–3,5 tiếng (125km)', costPerPerson: 250000, pricingType: 'perPerson', note: 'Xe chạy thẳng qua Đèo Hải Vân hoặc hầm Hải Vân, dừng check-in Đầm Lập An' },
  'da-lat|nha-trang': { modeId: 'bus', icon: '🚌', mode: 'Limousine qua Đèo Khánh Lê', duration: '3,5 tiếng (135km)', costPerPerson: 220000, pricingType: 'perPerson', note: 'Cung đường biển – hoa đẹp nhất Việt Nam (xe Phương Trang / Cúc Tùng / Khanh Phong)' },
  'da-lat|mui-ne': { modeId: 'bus', icon: '🚌', mode: 'Limousine qua Đèo Gia Bắc', duration: '4 tiếng (160km)', costPerPerson: 210000, pricingType: 'perPerson', note: 'Từ cao nguyên mát lạnh xuống thẳng đồi cát & biển nắng Mũi Né' },
  'mui-ne|nha-trang': { modeId: 'bus', icon: '🚌', mode: 'Xe cao tốc / Tàu hỏa', duration: '3,5–4 tiếng (215km)', costPerPerson: 230000, pricingType: 'perPerson', note: 'Chạy cao tốc Vĩnh Hảo – Phan Thiết – Cam Lâm siêu nhanh' },
  'nha-trang|quy-nhon-phu-yen': { modeId: 'train', icon: '🚂', mode: 'Tàu hỏa SE / Xe ven biển', duration: '3,5–4 tiếng (215km)', costPerPerson: 240000, pricingType: 'perPerson', note: 'Ngắm vịnh Vân Phong – Đèo Cả – Tuy Hòa cực đẹp trên đường ra Quy Nhơn' },
  'mui-ne|quy-nhon-phu-yen': { modeId: 'bus', icon: '🚌', mode: 'Xe giường nằm cao tốc', duration: '6,5 tiếng (420km)', costPerPerson: 340000, pricingType: 'perPerson', note: 'Xe chạy đêm cao tốc Bắc – Nam, sáng tới thẳng Tuy Hòa / Quy Nhơn' },
  'ninh-binh|ha-long-cat-ba': { modeId: 'bus', icon: '🚌', mode: 'Limousine cao tốc thẳng', duration: '3,5 tiếng (195km)', costPerPerson: 300000, pricingType: 'perPerson', note: 'Xe đón tận homestay Tam Cốc trả thẳng bến tàu Tuần Châu / Bãi Cháy' },
  'ha-giang|sa-pa': { modeId: 'bus', icon: '🚌', mode: 'Xe giường nằm tuyến thẳng', duration: '6 tiếng (235km)', costPerPerson: 300000, pricingType: 'perPerson', note: 'Tuyến xe thẳng Sa Pa ↔ TP. Hà Giang (Bằng Phấn / Quang Nghị), không cần quay về Hà Nội!' },
  'moc-chau|sa-pa': { modeId: 'bus', icon: '🚌', mode: 'Xe tuyến Tây Bắc / Tự lái', duration: '7 tiếng (310km)', costPerPerson: 350000, pricingType: 'perPerson', note: 'Cung đường hùng vĩ qua Đèo Pha Đin – Lai Châu – Đèo Ô Quy Hồ' },
  'moc-chau|ninh-binh': { modeId: 'bus', icon: '🚌', mode: 'Limousine / Ô tô cá nhân', duration: '4 tiếng (185km)', costPerPerson: 260000, pricingType: 'perPerson', note: 'Chạy tuyến Hòa Bình – Đèo Đá Trắng – Mai Châu – Mộc Châu cực đẹp' },
  'da-nang|quy-nhon-phu-yen': { modeId: 'train', icon: '🚂', mode: 'Tàu hỏa SE / Xe khách', duration: '5–5,5 tiếng (300km)', costPerPerson: 320000, pricingType: 'perPerson', note: 'Tàu SE nối Ga Đà Nẵng ↔ Ga Diêu Trì (Quy Nhơn) êm ái ngắm đồng quê miền Trung' },
  'ha-giang|cao-bang': { modeId: 'motorbike', icon: '🏍️', mode: 'Phượt xe máy / Ô tô qua Đèo Mẻ Pia', duration: '5,5–6 tiếng (215km)', costPerPerson: 240000, pricingType: 'perPerson', note: 'Chạy trục Mèo Vạc → Bảo Lạc → Đèo Mẻ Pia 14 tầng → TP. Cao Bằng cực kỳ hùng vĩ!' },
  'cao-bang|ha-long-cat-ba': { modeId: 'bus', icon: '🚌', mode: 'Xe liên tỉnh / Tự lái QL4A – QL18', duration: '6,5 tiếng (310km)', costPerPerson: 320000, pricingType: 'perPerson', note: 'Cung nối thẳng núi rừng Đông Bắc xuống vịnh biển Hạ Long qua Lạng Sơn – Tiên Yên' },
  'moc-chau|ta-xua-mu-cang-chai': { modeId: 'motorbike', icon: '🏍️', mode: 'Phượt xe máy / Ô tô qua phà Vạn Yên', duration: '3,5–4 tiếng (115km)', costPerPerson: 180000, pricingType: 'perPerson', note: 'Cung đường săn mây nối thẳng Mộc Châu → Phù Yên → Bắc Yên → Tà Xùa siêu đẹp!' },
  'ta-xua-mu-cang-chai|sa-pa': { modeId: 'bus', icon: '🚌', mode: 'Xe tuyến Tây Bắc / Phượt Đèo Ô Quy Hồ', duration: '4–4,5 tiếng (145km)', costPerPerson: 220000, pricingType: 'perPerson', note: 'Chạy QL32 từ Mù Cang Chải qua Than Uyên → Đèo Ô Quy Hồ thẳng tới thị xã Sa Pa!' },
  'da-lat|buon-ma-thuot': { modeId: 'bus', icon: '🚌', mode: 'Xe khách / Tự lái QL27 qua Hồ Lắk', duration: '4,5 tiếng (190km)', costPerPerson: 210000, pricingType: 'perPerson', note: 'Chạy dọc QL27 ngắm rừng thông, Đèo Phú Sơn, Hồ Lắk & Đá Voi Mẹ trên đường sang Ban Mê' },
  'buon-ma-thuot|mang-den': { modeId: 'bus', icon: '🚌', mode: 'Xe tuyến QL14 / Tự lái đường Hồ Chí Minh', duration: '5 tiếng (240km)', costPerPerson: 260000, pricingType: 'perPerson', note: 'Đường Hồ Chí Minh rộng phẳng qua Biển Hồ Pleiku – Kon Tum rồi leo đèo Măng Đen mát rượi' },
  'mang-den|quy-nhon-phu-yen': { modeId: 'bus', icon: '🚌', mode: 'Xe khách / Phượt đèo Vi Ô Lắk – An Khê', duration: '3,5–4 tiếng (175km)', costPerPerson: 220000, pricingType: 'perPerson', note: 'Đổ đèo từ cao nguyên 1.200m thẳng xuống biển xanh Quy Nhơn siêu đã!' },
  'phong-nha|hue': { modeId: 'train', icon: '🚂', mode: 'Tàu hỏa SE / Limousine cao tốc Cam Lộ', duration: '3–3,5 tiếng (170km)', costPerPerson: 210000, pricingType: 'perPerson', note: 'Chạy cao tốc Cam Lộ – La Sơn hoặc tàu SE từ Ga Đồng Hới tới Ga Huế êm ru' },
  'ninh-binh|phong-nha': { modeId: 'train', icon: '🚂', mode: 'Tàu đêm SE / Xe cabin cao tốc Bắc – Nam', duration: '7,5–8 tiếng (400km)', costPerPerson: 420000, pricingType: 'perPerson', note: 'Đi tàu đêm SE từ Ga Ninh Bình ngủ 1 giấc tới sáng tại Ga Đồng Hới rất tiết kiệm thời gian!' },
  'mui-ne|vinh-hy-ninh-thuan': { modeId: 'motorbike', icon: '🏍️', mode: 'Phượt cung ven biển Bàu Trắng – Cà Ná – DT702', duration: '3,5 tiếng (165km)', costPerPerson: 180000, pricingType: 'perPerson', note: 'Cung đường ven biển đẹp bậc nhất Việt Nam ngang qua Bàu Trắng, Mũi Dinh và Hang Rái!' },
  'vinh-hy-ninh-thuan|nha-trang': { modeId: 'car', icon: '🚗', mode: 'Ô tô / Phượt đường biển Bình Tiên – Cam Ranh', duration: '2–2,5 tiếng (95km)', costPerPerson: 160000, pricingType: 'perPerson', note: 'Đoạn đường biển DT702 nối Bình Tiên – Đèo Cù Hin thẳng vào TP. Nha Trang đẹp mê hồn!' },
  'vinh-hy-ninh-thuan|da-lat': { modeId: 'bus', icon: '🚌', mode: 'Limousine / Phượt Đèo Ngoạn Mục', duration: '3 tiếng (125km)', costPerPerson: 190000, pricingType: 'perPerson', note: 'Từ biển nắng Vĩnh Hy leo Đèo Ngoạn Mục (Sông Pha) lên thẳng cao nguyên Đà Lạt!' },
  'can-tho-mien-tay|phu-quoc': { modeId: 'ferry', icon: '⛴️', mode: 'Xe tới Rạch Giá/Hà Tiên + Tàu cao tốc Phú Quốc', duration: '4,5–5 tiếng trọn gói', costPerPerson: 520000, pricingType: 'perPerson', note: 'Đi xe Phương Trang xuống bến tàu Rạch Giá/Hà Tiên rồi lên tàu cao tốc Superdong ra đảo!' },
  'can-tho-mien-tay|con-dao': { modeId: 'ferry', icon: '⛴️', mode: 'Xe tới cảng Trần Đề + Tàu cao tốc Côn Đảo', duration: '4 tiếng trọn gói', costPerPerson: 560000, pricingType: 'perPerson', note: 'Chạy 1,5h xuống cảng Trần Đề (Sóc Trăng) rồi đi tàu cao tốc 2,5h ra Côn Đảo (hoặc bay thẳng từ VCA)' },
  'phu-quoc|con-dao': { modeId: 'flight', icon: '✈️', mode: 'Bay nối chuyến qua TP.HCM', duration: '3,5 tiếng (gồm transit)', costPerPerson: 2600000, pricingType: 'perPerson', note: 'Chưa có đường bay thẳng giữa 2 đảo, bay ngắn qua Tân Sơn Nhất' },
  'paris-nice|switzerland': { modeId: 'train', icon: '🚂', mode: 'Tàu cao tốc TGV Lyria', duration: '4 tiếng (Paris ↔ Zurich/Basel)', costPerPerson: 2200000, pricingType: 'perPerson', note: 'Đặt trước 1–2 tháng trên SNCF Connect chỉ từ ~65–85 EUR/chiều, cảnh đồng quê siêu đẹp!' },
  'tokyo-kyoto|seoul-jeju': { modeId: 'flight', icon: '✈️', mode: 'Bay thẳng Đông Á (Zipair/JinAir)', duration: '2h15p bay thẳng', costPerPerson: 2900000, pricingType: 'perPerson', note: 'Rất nhiều chuyến giá tốt nối Kansai (Osaka/Kyoto) ↔ Incheon (Seoul) chỉ ~2,5–3,2tr' },
  'singapore|bali': { modeId: 'flight', icon: '✈️', mode: 'Bay thẳng (Scoot/AirAsia/KLM)', duration: '2h40p bay thẳng', costPerPerson: 1950000, pricingType: 'perPerson', note: 'Chặng bay siêu phổ biến với hàng chục chuyến mỗi ngày từ Changi sang Denpasar' },
  'bangkok-chiang-mai|singapore': { modeId: 'flight', icon: '✈️', mode: 'Bay thẳng (Scoot/AirAsia)', duration: '2h25p bay thẳng', costPerPerson: 1850000, pricingType: 'perPerson', note: 'Chặng nối Đông Nam Á siêu nhanh, cả hai nước đều miễn visa cho người Việt!' },
  'beijing-shanghai|truong-gia-gioi-phuong-hoang': { modeId: 'flight', icon: '✈️', mode: 'Bay nội địa TQ / Tàu cao tốc G', duration: '2h15p bay (hoặc 7h tàu G)', costPerPerson: 2300000, pricingType: 'perPerson', note: 'Đặt vé bay nội địa hoặc tàu cao tốc Trung Quốc siêu dễ trên Trip.com' },
  'taipei-jiufen|tokyo-kyoto': { modeId: 'flight', icon: '✈️', mode: 'Bay thẳng (Tigerair/Peach/EVA)', duration: '3h15p bay thẳng', costPerPerson: 3100000, pricingType: 'perPerson', note: 'Chặng nối Đài Bắc (TPE) ↔ Tokyo/Osaka cực nhiều chuyến giá mềm' }
};

export function getLegPairKey(fromId, toId) {
  return `${fromId}->${toId}`;
}

export function getInterCityLeg(fromDest, toDest) {
  const key1 = `${fromDest.id}|${toDest.id}`;
  const key2 = `${toDest.id}|${fromDest.id}`;
  if (INTERCITY_ROUTES[key1]) return INTERCITY_ROUTES[key1];
  if (INTERCITY_ROUTES[key2]) return INTERCITY_ROUTES[key2];

  if (fromDest.region === 'vietnam' && toDest.region === 'vietnam') {
    if (fromDest.subRegion === toDest.subRegion) {
      return {
        modeId: 'bus',
        icon: '🚌',
        mode: 'Xe Limousine / Ô tô nối chặng',
        duration: '3–4 tiếng',
        costPerPerson: 250000,
        pricingType: 'perPerson',
        note: `Di chuyển liên tỉnh nội vùng từ ${fromDest.name} sang ${toDest.name}`
      };
    }
    return {
      modeId: 'flight',
      icon: '✈️',
      mode: 'Bay nội địa liên vùng',
      duration: '1h15p bay (hoặc tàu đêm)',
      costPerPerson: 1250000,
      pricingType: 'perPerson',
      note: `Bay nội địa 1 chiều từ ${fromDest.name} đến ${toDest.name} tiết kiệm thời gian`
    };
  }

  if (fromDest.subRegion === toDest.subRegion) {
    return {
      modeId: 'flight',
      icon: '✈️',
      mode: 'Bay nối chuyến khu vực',
      duration: '2–3,5 tiếng bay',
      costPerPerson: 2600000,
      pricingType: 'perPerson',
      note: `Bay thẳng 1 chiều nối từ ${fromDest.name} sang ${toDest.name}`
    };
  }

  return {
    modeId: 'flight',
    icon: '✈️',
    mode: 'Bay nối chặng quốc tế',
    duration: '4–8 tiếng bay',
    costPerPerson: 6500000,
    pricingType: 'perPerson',
    note: `Nên đặt vé máy bay dạng Multi-City (đa chặng) để tối ưu chi phí nối ${fromDest.name} → ${toDest.name}`
  };
}

// Danh sách phương tiện có thể chọn cho MỖI chặng nối liên tỉnh
export function getInterCityOptions(fromDest, toDest) {
  const base = getInterCityLeg(fromDest, toDest);
  const isIslandPair = ['phu-quoc', 'con-dao'].includes(fromDest.id) || ['phu-quoc', 'con-dao'].includes(toDest.id);

  if (fromDest.region === 'vietnam' && toDest.region === 'vietnam') {
    if (isIslandPair) {
      return [
        { ...base, id: 'default', label: `${base.icon} Gợi ý (${base.mode.split('/')[0].trim()})` },
        { id: 'flight', modeId: 'flight', icon: '✈️', label: '✈️ Bay nối chuyến', mode: 'Máy bay nội địa 1 chiều', duration: '1–2,5 tiếng', costPerPerson: 1850000, pricingType: 'perPerson', note: `Bay nhanh nối ${fromDest.name} → ${toDest.name}` },
        { id: 'ferry', modeId: 'ferry', icon: '⛴️', label: '⛴️ Tàu cao tốc + Xe', mode: 'Tàu cao tốc biển + xe trung chuyển', duration: '4–7 tiếng', costPerPerson: 650000, pricingType: 'perPerson', note: 'Tiết kiệm chi phí bằng combo tàu cao tốc & xe khách đất liền' }
      ];
    }

    const isVeryShort = base.costPerPerson <= 160000;
    const isShortDomestic = fromDest.subRegion === toDest.subRegion || base.costPerPerson <= 400000;

    if (isVeryShort) {
      return [
        { id: 'car', modeId: 'car', icon: '🚗', label: '🚗 Ô tô / Grab', mode: base.mode, duration: base.duration, costPerPerson: base.costPerPerson * 2, pricingType: 'perCar', note: base.note },
        { id: 'bus', modeId: 'bus', icon: '🚌', label: '🚌 Xe buýt / Shuttle', mode: 'Xe shuttle bus / Xe buýt nhanh', duration: '45–60 phút', costPerPerson: 70000, pricingType: 'perPerson', note: `Xe shuttle bus ghép đón tận khách sạn nối ${fromDest.name} ↔ ${toDest.name}` },
        { id: 'motorbike', modeId: 'motorbike', icon: '🏍️', label: '🏍️ Xe máy tự lái', mode: 'Thuê xe máy chạy dọc tuyến', duration: '40–50 phút', costPerPerson: 50000, pricingType: 'perBike', note: 'Tự chạy xe máy cực chill, ghé dọc đường thoải mái (chỉ tính tiền xăng!)' }
      ];
    }

    const opts = [
      { id: 'bus', modeId: 'bus', icon: '🚌', label: '🚌 Xe khách / Limo', mode: base.modeId === 'bus' ? base.mode : 'Xe Limousine / Giường nằm liên tỉnh', duration: base.modeId === 'bus' ? base.duration : isShortDomestic ? '3–4,5 tiếng' : '9–13 tiếng', costPerPerson: base.modeId === 'bus' ? base.costPerPerson : isShortDomestic ? Math.max(150000, Math.round(base.costPerPerson * 0.95 / 10000) * 10000) : 520000, pricingType: 'perPerson', note: base.modeId === 'bus' ? base.note : `Xe chạy tuyến thẳng giữa ${fromDest.name} và ${toDest.name}` },
      { id: 'train', modeId: 'train', icon: '🚂', label: '🚂 Tàu hỏa', mode: base.modeId === 'train' ? base.mode : 'Tàu hỏa Thống Nhất SE', duration: base.modeId === 'train' ? base.duration : isShortDomestic ? '2,5–4 tiếng' : '10–14 tiếng', costPerPerson: base.modeId === 'train' ? base.costPerPerson : isShortDomestic ? Math.max(160000, Math.round(base.costPerPerson * 1.05 / 10000) * 10000) : 720000, pricingType: 'perPerson', note: base.modeId === 'train' ? base.note : 'Ngắm cảnh dọc đường sắt Bắc – Nam êm ái, an toàn' },
      { id: 'car', modeId: 'car', icon: '🚗', label: '🚗 Ô tô riêng / Tự lái', mode: base.modeId === 'car' ? base.mode : 'Ô tô riêng / Tự lái (xăng + cao tốc)', duration: base.modeId === 'car' ? base.duration : isShortDomestic ? '2,5–4 tiếng' : '8–11 tiếng', costPerPerson: base.modeId === 'car' ? base.costPerPerson * 2 : isShortDomestic ? 520000 : 1400000, pricingType: 'perCar', note: 'Chi phí tính theo mỗi xe 4–5 chỗ, tự động chia đều cho cả nhóm!' },
      { id: 'motorbike', modeId: 'motorbike', icon: '🏍️', label: '🏍️ Xe máy phượt', mode: 'Phượt xe máy (xăng + bảo dưỡng)', duration: isShortDomestic ? '3–5 tiếng' : '1–2 ngày chạy đèo', costPerPerson: isShortDomestic ? 150000 : 380000, pricingType: 'perBike', note: 'Tính theo xe (2 người/xe), chủ động dừng check-in dọc cung đường!' }
    ];
    if (!isShortDomestic || base.modeId === 'flight') {
      opts.unshift({
        id: 'flight',
        modeId: 'flight',
        icon: '✈️',
        label: '✈️ Bay nội địa',
        mode: base.modeId === 'flight' ? base.mode : 'Máy bay nội địa 1 chiều',
        duration: '1h–1h30p bay',
        costPerPerson: base.modeId === 'flight' ? base.costPerPerson : 1350000,
        pricingType: 'perPerson',
        note: base.modeId === 'flight' ? base.note : `Bay nội địa nhanh gọn giữa ${fromDest.name} và ${toDest.name}`
      });
    }
    return opts;
  }

  // International pair options
  const intlOpts = [
    { id: 'flight', modeId: 'flight', icon: '✈️', label: '✈️ Bay thẳng / nối chuyến', mode: base.modeId === 'flight' ? base.mode : 'Máy bay nối chặng quốc tế', duration: base.modeId === 'flight' ? base.duration : '2–4 tiếng bay', costPerPerson: base.modeId === 'flight' ? base.costPerPerson : Math.round(base.costPerPerson * 1.2), pricingType: 'perPerson', note: base.modeId === 'flight' ? base.note : `Bay nhanh từ ${fromDest.name} sang ${toDest.name}` }
  ];
  if (fromDest.subRegion === toDest.subRegion || base.modeId === 'train') {
    intlOpts.push({
      id: 'train',
      modeId: 'train',
      icon: '🚂',
      label: '🚂 Tàu cao tốc / Rail',
      mode: base.modeId === 'train' ? base.mode : 'Tàu cao tốc liên tuyến / Express',
      duration: base.modeId === 'train' ? base.duration : '4–6 tiếng',
      costPerPerson: base.modeId === 'train' ? base.costPerPerson : Math.round(base.costPerPerson * 0.78),
      pricingType: 'perPerson',
      note: base.modeId === 'train' ? base.note : 'Trải nghiệm tàu cao tốc nối thẳng trung tâm hai thành phố'
    });
  }
  intlOpts.push({
    id: 'bus',
    modeId: 'bus',
    icon: '🚌',
    label: '🚌 Đường bộ / Tiết kiệm',
    mode: 'Xe đường dài / Bay săn vé rẻ LCC',
    duration: 'Linh hoạt tiết kiệm',
    costPerPerson: Math.round(base.costPerPerson * 0.68),
    pricingType: 'perPerson',
    note: 'Tối ưu ngân sách bằng hãng giá rẻ hoặc xe đường bộ liên quốc gia'
  });
  return intlOpts;
}

export function parseActivityCostVND(priceStr) {
  if (!priceStr) return 0;
  const lower = String(priceStr).toLowerCase();
  if (lower.includes('miễn phí')) return 0;
  const clean = lower.replace(/\./g, '').replace(/,/g, '.');
  const trMatches = [...clean.matchAll(/(\d+(?:\.\d+)?)\s*(?:tr|triệu)/g)].map((m) => parseFloat(m[1]) * 1000000);
  if (trMatches.length > 0) {
    return Math.round(trMatches.reduce((a, b) => a + b, 0) / trMatches.length);
  }
  const kMatches = [...clean.matchAll(/(\d+(?:\.\d+)?)\s*k/g)].map((m) => parseFloat(m[1]) * 1000);
  if (kMatches.length > 0) {
    return Math.round(kMatches.reduce((a, b) => a + b, 0) / kMatches.length);
  }
  const numMatches = [...clean.matchAll(/(\d{4,8})/g)].map((m) => parseInt(m[1], 10));
  if (numMatches.length > 0) {
    return Math.round(numMatches.reduce((a, b) => a + b, 0) / numMatches.length);
  }
  return 0;
}

const MULTI_TIER_MULT = {
  saver: { stay: 0.65, food: 0.7, local: 0.75, activities: 0.75, mainTrans: 0.88 },
  standard: { stay: 1.0, food: 1.0, local: 1.0, activities: 1.0, mainTrans: 1.0 },
  luxury: { stay: 1.75, food: 1.55, local: 1.45, activities: 1.35, mainTrans: 1.3 }
};

export function getDefaultStopUnitCosts(dest, days, tier = 'standard') {
  const m = MULTI_TIER_MULT[tier] || MULTI_TIER_MULT.standard;
  const split = dest.costSplit || { stay: 0.38, food: 0.28, transport: 0.16, activities: 0.18 };
  const recNights = Math.max(1, dest.recommendedDays - 1);
  const baseRoomNight = (dest.dailyCostVND * dest.recommendedDays * split.stay * 2) / recNights;
  const roomNight = Math.round((baseRoomNight * m.stay) / 25000) * 25000;
  const foodDay = Math.round((dest.dailyCostVND * split.food * m.food) / 25000) * 25000;
  const localDay = Math.round((dest.dailyCostVND * split.transport * m.local) / 25000) * 25000;
  const actRatio = Math.min(1.25, days / Math.max(1, dest.recommendedDays));
  const activitiesPerPerson = Math.round((dest.dailyCostVND * dest.recommendedDays * split.activities * actRatio * m.activities) / 25000) * 25000;
  return { roomNight, foodDay, localDay, activitiesPerPerson };
}

export function normalizeMultiTripState(raw = {}) {
  return {
    stops: Array.isArray(raw.stops) ? raw.stops : [],
    people: Math.max(1, Number(raw.people) || 2),
    rooms: Math.max(1, Number(raw.rooms) || 1),
    tier: raw.tier || 'standard',
    outboundMode: raw.outboundMode || null,
    returnMode: raw.returnMode || null,
    mainTransportOverride: typeof raw.mainTransportOverride === 'number' ? raw.mainTransportOverride : null,
    legOverrides: raw.legOverrides && typeof raw.legOverrides === 'object' ? raw.legOverrides : {},
    enabled: {
      mainTransport: raw.enabled?.mainTransport !== false,
      interCity: raw.enabled?.interCity !== false,
      stay: raw.enabled?.stay !== false,
      food: raw.enabled?.food !== false,
      local: raw.enabled?.local !== false,
      activities: raw.enabled?.activities !== false
    },
    targetPerPerson: Number(raw.targetPerPerson) || 0,
    bufferPct: Math.max(0, Math.min(30, Number(raw.bufferPct) || 0)),
    extraItems: Array.isArray(raw.extraItems) ? raw.extraItems : [],
    itineraryEdits: raw.itineraryEdits && typeof raw.itineraryEdits === 'object' ? raw.itineraryEdits : {}
  };
}

export function computeMultiTripPlan(rawTrip, allDestinations, checkInDate, originId = 'hcm') {
  const trip = normalizeMultiTripState(rawTrip);
  const validStops = trip.stops
    .map((s) => {
      const dest = allDestinations.find((d) => d.id === s.id);
      if (!dest) return null;
      return {
        dest,
        days: Math.max(1, Number(s.days) || dest.recommendedDays),
        custom: s.custom && typeof s.custom === 'object' ? s.custom : {}
      };
    })
    .filter(Boolean);

  if (validStops.length === 0) return null;

  const m = MULTI_TIER_MULT[trip.tier] || MULTI_TIER_MULT.standard;
  const safePeople = trip.people;
  const safeRooms = trip.rooms;

  // 1. Outbound (from originId to first stop) + Return (from last stop back to originId)
  const firstDest = validStops[0].dest;
  const lastDest = validStops[validStops.length - 1].dest;
  const outboundOptions = getTransportOptions(firstDest, originId);
  const returnOptions = getTransportOptions(lastDest, originId);

  const outboundOpt = outboundOptions.find((o) => o.mode === trip.outboundMode) || getDefaultTransportOption(firstDest, originId);
  const returnOpt = returnOptions.find((o) => o.mode === trip.returnMode) || getDefaultTransportOption(lastDest, originId);

  const defaultOutboundGroup = computeTransportGroupCost(outboundOpt, outboundOpt.costVND * m.mainTrans, safePeople).total / 2;
  const defaultReturnGroup = computeTransportGroupCost(returnOpt, returnOpt.costVND * m.mainTrans, safePeople).total / 2;
  const defaultMainGroup = Math.round(defaultOutboundGroup + defaultReturnGroup);

  const mainPerPersonEffective =
    trip.mainTransportOverride !== null ? Math.max(0, trip.mainTransportOverride) : Math.round(defaultMainGroup / safePeople);
  const mainTransportGroup = trip.enabled.mainTransport
    ? trip.mainTransportOverride !== null
      ? Math.round(trip.mainTransportOverride * safePeople)
      : defaultMainGroup
    : 0;

  // 2. Inter-city legs between stop i -> stop i+1 (with customizable mode & cost)
  const legs = [];
  let interCityGroup = 0;
  for (let i = 0; i < validStops.length - 1; i++) {
    const fromDest = validStops[i].dest;
    const toDest = validStops[i + 1].dest;
    const pairKey = getLegPairKey(fromDest.id, toDest.id);
    const options = getInterCityOptions(fromDest, toDest);
    const baseLeg = getInterCityLeg(fromDest, toDest);
    const override = trip.legOverrides[pairKey] || {};

    const selectedOpt =
      options.find((o) => o.id === override.optionId) ||
      options.find((o) => o.modeId === baseLeg.modeId) ||
      options[0];

    const unitCost =
      typeof override.unitCost === 'number' && override.unitCost >= 0 ? override.unitCost : selectedOpt.costPerPerson;

    let legGroupCost = 0;
    let costHint = `${safePeople} người`;
    if (selectedOpt.pricingType === 'perCar') {
      const cars = Math.ceil(safePeople / 4);
      legGroupCost = unitCost * cars;
      costHint = `${cars} xe ô tô ÷ ${safePeople} người`;
    } else if (selectedOpt.pricingType === 'perBike') {
      const bikes = Math.ceil(safePeople / 2);
      legGroupCost = unitCost * bikes;
      costHint = `${bikes} xe máy ÷ ${safePeople} người`;
    } else {
      legGroupCost = unitCost * safePeople;
      costHint = `${safePeople} vé`;
    }

    const legEffectiveGroup = trip.enabled.interCity ? Math.round(legGroupCost) : 0;
    interCityGroup += legEffectiveGroup;

    legs.push({
      pairKey,
      from: fromDest,
      to: toDest,
      options,
      selectedOptionId: selectedOpt.id,
      modeId: selectedOpt.modeId || selectedOpt.id,
      icon: selectedOpt.icon,
      mode: selectedOpt.mode,
      duration: selectedOpt.duration,
      note: selectedOpt.note,
      pricingType: selectedOpt.pricingType || 'perPerson',
      unitCost,
      costPerPerson: Math.round(legGroupCost / safePeople),
      groupCost: Math.round(legGroupCost),
      costHint,
      isCustomized: Boolean(override.optionId || typeof override.unitCost === 'number')
    });
  }

  // 3. Per-stop living costs (supporting custom room/food/local/activities/tickets/note) + continuous calendar & timeline
  let totalDays = 0;
  let stayGroup = 0;
  let foodGroup = 0;
  let localTransportGroup = 0;
  let activitiesGroup = 0;

  let cursorDate = checkInDate;
  let dayCounter = 1;
  const stopDetails = [];
  const combinedTimeline = [];

  validStops.forEach((entry, idx) => {
    const { dest, days, custom } = entry;
    const isLast = idx === validStops.length - 1;
    const nights = isLast ? Math.max(1, days - 1) : days;
    const defaults = getDefaultStopUnitCosts(dest, days, trip.tier);

    const roomNight = typeof custom.roomNight === 'number' ? custom.roomNight : defaults.roomNight;
    const foodDay = typeof custom.foodDay === 'number' ? custom.foodDay : defaults.foodDay;
    const localDay = typeof custom.localDay === 'number' ? custom.localDay : defaults.localDay;

    // Real attraction tickets list from dest.priceReference.tickets
    const ticketItems = (dest.priceReference?.tickets || []).map((t, tIdx) => {
      const priceVND = typeof t.priceVND === 'number' ? t.priceVND : parseActivityCostVND(t.price);
      const priceLabel =
        priceVND === 0
          ? 'Miễn phí'
          : priceVND >= 1000000
          ? `${(priceVND / 1000000).toFixed(1).replace('.', ',')}tr`
          : `${Math.round(priceVND / 1000)}k`;
      return {
        idx: tIdx,
        name: t.name,
        priceLabel,
        parsedPrice: priceVND
      };
    });

    const selectedTickets = Array.isArray(custom.selectedTickets) ? custom.selectedTickets : null;
    let activitiesPerPerson = defaults.activitiesPerPerson;
    if (typeof custom.activitiesPerPerson === 'number') {
      activitiesPerPerson = custom.activitiesPerPerson;
    } else if (selectedTickets !== null) {
      activitiesPerPerson = selectedTickets.reduce((sum, tIdx) => sum + (ticketItems[tIdx]?.parsedPrice || 0), 0);
    }

    const stopStay = trip.enabled.stay ? Math.round(roomNight * nights * safeRooms) : 0;
    const stopFood = trip.enabled.food ? Math.round(foodDay * days * safePeople) : 0;
    const stopLocal = trip.enabled.local ? Math.round(localDay * days * safePeople) : 0;
    const stopAct = trip.enabled.activities ? Math.round(activitiesPerPerson * safePeople) : 0;

    stayGroup += stopStay;
    foodGroup += stopFood;
    localTransportGroup += stopLocal;
    activitiesGroup += stopAct;
    totalDays += days;

    const stopCheckIn = cursorDate;
    const stopCheckOut = addDaysToISO(stopCheckIn, nights);
    cursorDate = stopCheckOut;

    const isCustomized = Boolean(
      typeof custom.roomNight === 'number' ||
        typeof custom.foodDay === 'number' ||
        typeof custom.localDay === 'number' ||
        typeof custom.activitiesPerPerson === 'number' ||
        Array.isArray(custom.selectedTickets) ||
        (custom.note && custom.note.trim().length > 0)
    );

    stopDetails.push({
      index: idx,
      dest,
      days,
      nights,
      checkIn: stopCheckIn,
      checkOut: stopCheckOut,
      defaults,
      units: { roomNight, foodDay, localDay, activitiesPerPerson },
      ticketItems,
      selectedTickets,
      note: custom.note || '',
      roomBooked: Boolean(custom.roomBooked),
      isCustomized,
      stayGroup: stopStay,
      foodGroup: stopFood,
      localGroup: stopLocal,
      actGroup: stopAct,
      livingPerPerson: (stopStay + stopFood + stopLocal + stopAct) / safePeople
    });

    // Stitch hourly itinerary + apply user day edits (deleted slots & custom added slots)
    const srcDays = dest.itinerary || [];
    for (let d = 0; d < days; d++) {
      const dayKey = `${dest.id}#${d}`;
      const dayEdit = trip.itineraryEdits[dayKey] || { removedIdx: [], addedSlots: [] };
      const removedSet = new Set(dayEdit.removedIdx || []);
      const templateDay = srcDays[d];

      const baseDayObj = templateDay || {
        day: d + 1,
        title: `Khám phá tự do & Trải nghiệm sâu tại ${dest.name}`,
        routeSummary: `Nghỉ dưỡng • Cà phê • Mua đặc sản ${dest.name}`,
        timeline: [
          {
            time: '08:30 – 11:30',
            activity: `Tự do khám phá thêm điểm yêu thích ở ${dest.name}`,
            detail: 'Tận hưởng nhịp sống địa phương, ghé quán cà phê đẹp hoặc tham gia hoạt động ngoài trời tùy chọn.',
            cost: '~150.000 đ/người'
          },
          {
            time: '12:00 – 14:00',
            activity: 'Thưởng thức thêm món đặc sản chưa kịp thử',
            detail: `Ghé thêm 1–2 quán trong danh sách ẩm thực nổi tiếng của ${dest.name}.`,
            cost: '~150.000 đ/người'
          },
          {
            time: '15:00 – 19:00',
            activity: 'Mua quà lưu niệm & chuẩn bị cho chặng tiếp theo',
            detail: 'Nghỉ ngơi thư giãn, đóng gói hành lý gọn gàng.',
            cost: 'Tùy chọn'
          }
        ]
      };

      const adaptedSlots = adaptDayTimelineForTransport(dest, baseDayObj, {
        isFirstDayOfStop: d === 0,
        isLastDayOfStop: d === days - 1,
        arrivalOpt: idx === 0 ? outboundOpt : null,
        prevLeg: idx > 0 ? legs[idx - 1] : null,
        returnOpt: isLast ? returnOpt : null,
        nextLeg: !isLast ? legs[idx] : null,
        originId
      });

      const baseSlots = adaptedSlots.map((slot, sIdx) => ({ ...slot, _srcIdx: sIdx, _isCustom: false }));
      const visibleBase = baseSlots.filter((s) => !removedSet.has(s._srcIdx));
      const customAdded = (dayEdit.addedSlots || []).map((s) => ({ ...s, _isCustom: true }));

      combinedTimeline.push({
        type: 'day',
        dayKey,
        globalDay: dayCounter,
        dest,
        title: baseDayObj.title,
        routeSummary: baseDayObj.routeSummary,
        timeline: [...visibleBase, ...customAdded],
        hasEdits: removedSet.size > 0 || customAdded.length > 0
      });
      dayCounter++;
    }

    if (!isLast && legs[idx]) {
      combinedTimeline.push({
        type: 'transfer',
        leg: legs[idx],
        toStopIndex: idx + 1
      });
    }
  });

  // Attach next-stop checkIn/checkOut onto transfer entries so timeline shows exact room booking dates
  combinedTimeline.forEach((entry) => {
    if (entry.type === 'transfer' && stopDetails[entry.toStopIndex]) {
      const nextSt = stopDetails[entry.toStopIndex];
      entry.toCheckIn = nextSt.checkIn;
      entry.toCheckOut = nextSt.checkOut;
      entry.toNights = nextSt.nights;
    }
  });

  // 4. Extra custom items & Buffer
  const extrasGroup = trip.extraItems.reduce((sum, item) => sum + (Number(item.amountPerPerson) || 0) * safePeople, 0);
  const subTotal = mainTransportGroup + interCityGroup + stayGroup + foodGroup + localTransportGroup + activitiesGroup + extrasGroup;
  const bufferGroup = Math.round((subTotal * trip.bufferPct) / 100);
  const grandTotal = subTotal + bufferGroup;
  const perPerson = grandTotal / safePeople;
  const totalNights = Math.max(1, stopDetails.reduce((sum, st) => sum + st.nights, 0));

  return {
    stops: stopDetails,
    legs,
    totalDays,
    totalNights,
    people: safePeople,
    rooms: safeRooms,
    tier: trip.tier,
    enabled: trip.enabled,
    outboundOptions,
    returnOptions,
    outboundOpt,
    returnOpt,
    defaultMainPerPerson: Math.round(defaultMainGroup / safePeople),
    mainPerPersonEffective,
    targetPerPerson: trip.targetPerPerson,
    bufferPct: trip.bufferPct,
    extraItems: trip.extraItems,
    categories: {
      mainTransport: mainTransportGroup,
      interCity: interCityGroup,
      stay: stayGroup,
      food: foodGroup,
      local: localTransportGroup,
      activities: activitiesGroup,
      extras: extrasGroup + bufferGroup
    },
    bufferGroup,
    extrasGroup,
    grandTotal,
    perPerson,
    originId,
    combinedTimeline
  };
}

// Mã hóa & giải mã hành trình đa điểm thành URL hash để chia sẻ bạn bè 1 chạm
export function encodeMultiTripShareHash(rawTrip, originId = 'hcm', checkInDate = '') {
  const t = normalizeMultiTripState(rawTrip);
  const payload = {
    v: 1,
    o: originId,
    d: checkInDate,
    p: t.people,
    r: t.rooms,
    t: t.tier,
    ob: t.outboundMode,
    rt: t.returnMode,
    b: t.bufferPct,
    tg: t.targetPerPerson,
    s: t.stops.map((st) => ({ id: st.id, days: st.days, ...(st.custom && Object.keys(st.custom).length ? { c: st.custom } : {}) })),
    ...(Object.keys(t.legOverrides).length ? { l: t.legOverrides } : {})
  };
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeMultiTripShareHash(hashStr) {
  try {
    const clean = String(hashStr || '').replace(/^#?trip=/, '').trim();
    if (!clean) return null;
    const b64 = clean.replace(/-/g, '+').replace(/_/g, '/');
    const pad = b64.length % 4 ? '='.repeat(4 - (b64.length % 4)) : '';
    const bin = atob(b64 + pad);
    const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    if (!parsed || !Array.isArray(parsed.s) || parsed.s.length === 0) return null;
    return {
      originId: parsed.o || 'hcm',
      checkInDate: parsed.d || '',
      trip: normalizeMultiTripState({
        people: parsed.p,
        rooms: parsed.r,
        tier: parsed.t,
        outboundMode: parsed.ob || null,
        returnMode: parsed.rt || null,
        bufferPct: parsed.b || 0,
        targetPerPerson: parsed.tg || 0,
        stops: parsed.s.map((st) => ({ id: st.id, days: st.days, ...(st.c ? { custom: st.c } : {}) })),
        legOverrides: parsed.l || {}
      })
    };
  } catch {
    return null;
  }
}
