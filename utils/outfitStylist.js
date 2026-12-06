// Studio Phối Đồ Du Lịch Chuyên Sâu (Interactive Travel Lookbook & Capsule Wardrobe)
// Hỗ trợ: 3 đối tượng × 6 gu thời trang × 4 điều kiện thời tiết × phương tiện di chuyển (xe máy/ô tô/bay)
// + Bảng phối màu tương tác (Flatlay Mix & Match + chấm điểm độ ăn ảnh theo bối cảnh)
// + Lookbook theo từng ngày thực tế của điểm đến + Tủ đồ Capsule theo số ngày + Do's & Don'ts!

export const OUTFIT_AUDIENCES = [
  { id: 'female', label: 'Nữ', icon: '👩' },
  { id: 'male', label: 'Nam', icon: '👨' },
  { id: 'couple', label: 'Đồ đôi (Couple)', icon: '💑' }
];

export const OUTFIT_VIBES = [
  {
    id: 'vintage',
    label: 'Nàng thơ / Vintage',
    short: 'Nhẹ nhàng, hoài cổ, thơ mộng',
    byAudience: {
      female: { label: 'Nàng thơ / Vintage', short: 'Nhẹ nhàng, hoài cổ, thơ mộng' },
      male: { label: 'Retro / Lãng tử', short: 'Cổ điển, trầm ấm, chất phim nhựa' },
      couple: { label: 'Vintage Đôi / Hoài cổ', short: 'Tình tứ, cổ điển, đồng điệu màu' }
    },
    icon: '🎞️'
  },
  {
    id: 'minimalist',
    label: 'Minimalist / Hàn Quốc',
    short: 'Tối giản, thanh thoát, tinh tế',
    byAudience: {
      female: { label: 'Minimalist / Hàn Quốc', short: 'Tối giản, thanh thoát, tinh tế' },
      male: { label: 'Minimalist / Smart Casual', short: 'Tối giản, gọn gàng, nam tính' },
      couple: { label: 'Minimalist Đôi / Đảo màu', short: 'Tối giản, tinh tế, cực ăn ý' }
    },
    icon: '🤍'
  },
  {
    id: 'resort',
    label: 'Biển Resort / Phóng khoáng',
    short: 'Bay bổng, thoáng mát, nổi bật',
    byAudience: {
      female: { label: 'Biển Resort / Bay bổng', short: 'Thướt tha, thoáng mát, nổi bật' },
      male: { label: 'Biển Resort / Phóng khoáng', short: 'Linen mát mẻ, thoải mái, cuốn hút' },
      couple: { label: 'Resort Đôi / Biển Xanh', short: 'Phóng khoáng, nhẹ nhàng, lãng mạn' }
    },
    icon: '🌴'
  },
  {
    id: 'streetwear',
    label: 'Streetwear / Cá tính',
    short: 'Năng động, trẻ trung, chất lừ',
    byAudience: {
      female: { label: 'Streetwear / Cá tính', short: 'Năng động, trẻ trung, chất lừ' },
      male: { label: 'Streetwear / Bụi bặm', short: 'Năng động, trẻ trung, cực chất' },
      couple: { label: 'Streetwear Đôi / Cá tính', short: 'Năng động, đồng vibe, cực ngầu' }
    },
    icon: '🧢'
  },
  {
    id: 'outdoor',
    label: 'Outdoor / Phượt chất',
    short: 'Gorpcore, gọn nhẹ, bền bỉ',
    byAudience: {
      female: { label: 'Outdoor / Phượt chất', short: 'Gorpcore, gọn nhẹ, bền bỉ' },
      male: { label: 'Outdoor / Phượt thủ', short: 'Gorpcore, mạnh mẽ, bền bỉ' },
      couple: { label: 'Outdoor Đôi / Khám phá', short: 'Gorpcore, năng động, đồng hành' }
    },
    icon: '🥾'
  },
  {
    id: 'oldmoney',
    label: 'Old Money / Sang trọng',
    short: 'Lịch lãm, cổ điển, sang chảnh',
    byAudience: {
      female: { label: 'Old Money / Thanh lịch', short: 'Cổ điển, quý phái, sang chảnh' },
      male: { label: 'Old Money / Quý ông', short: 'Lịch lãm, cổ điển, chuẩn tinh tế' },
      couple: { label: 'Old Money Đôi / Sang trọng', short: 'Lịch lãm, cổ điển, đẳng cấp' }
    },
    icon: '👑'
  }
];

export function getVibesForAudience(audience = 'female') {
  return OUTFIT_VIBES.map((v) => {
    const custom = v.byAudience?.[audience];
    return {
      id: v.id,
      icon: v.icon,
      label: custom?.label || v.label,
      short: custom?.short || v.short
    };
  });
}

export const WEATHER_MODES = [
  { id: 'auto', label: 'Tự động theo tháng đi', icon: '📅' },
  { id: 'hot', label: 'Nắng nóng (28–35°C)', icon: '☀️' },
  { id: 'mild', label: 'Mát dịu (20–27°C)', icon: '🌤️' },
  { id: 'cool', label: 'Se lạnh / Sương mù (12–19°C)', icon: '🧣' },
  { id: 'cold', label: 'Lạnh sâu / Tuyết (<12°C)', icon: '❄️' }
];

const CLIMATE_DEST_MAP = {
  'da-lat': { climate: 'cool', recommendedVibes: ['vintage', 'minimalist'], paletteKey: 'pineMist', avoidColors: ['Xanh lá neon'], avoidNote: 'Tránh giày gót nhọn khi đi dốc Đà Lạt & săn mây Cầu Đất sáng sớm rất ẩm sương.' },
  'sa-pa': { climate: 'cool', recommendedVibes: ['outdoor', 'vintage'], paletteKey: 'mountainCloud', avoidColors: ['Váy quá ngắn'], avoidNote: 'Đỉnh Fansipan lạnh hơn thị xã 8–10°C kể cả mùa hè — bắt buộc mang áo gió chắn lạnh & giày bám đế.' },
  'ha-giang': { climate: 'cool', recommendedVibes: ['outdoor', 'streetwear'], paletteKey: 'mountainCloud', avoidColors: ['Trắng dễ bám bụi'], avoidNote: 'Đường đèo dốc & nhiều bụi đá: tránh váy maxi dài quấn bánh xe nếu đi xe máy, ưu tiên quần gọn & giày mũi kín.' },
  'moc-chau': { climate: 'cool', recommendedVibes: ['vintage', 'minimalist'], paletteKey: 'pineMist', avoidColors: ['Xanh lá đậm'], avoidNote: 'Tránh mặc toàn cây xanh lá đậm dễ bị "chìm" giữa đồi chè Trái Tim — chọn kem, trắng, đỏ rượu hoặc nâu caramel.' },
  'cao-bang': { climate: 'cool', recommendedVibes: ['outdoor', 'vintage'], paletteKey: 'emeraldBay', avoidColors: ['Giày da lộn dễ ướt'], avoidNote: 'Đi bè sát chân Thác Bản Giốc có sương nước bắn và Động Ngườm Ngao khá ẩm — ưu tiên giày chống trượt.' },
  'ta-xua-mu-cang-chai': { climate: 'cool', recommendedVibes: ['outdoor', 'vintage'], paletteKey: 'mountainCloud', avoidColors: ['Giày đế trơn'], avoidNote: 'Sống lưng khủng long và bờ ruộng bậc thang nhiều đất đỏ/dốc đứng — tuyệt đối tránh giày trắng mỏng & đế trơn.' },
  'mang-den': { climate: 'cool', recommendedVibes: ['vintage', 'minimalist'], paletteKey: 'pineMist', avoidColors: ['Đồ quá mỏng'], avoidNote: 'Nhiệt độ đêm Măng Đen xuống 14–17°C quanh năm, đừng chủ quan chỉ mang đồ hè.' },
  'buon-ma-thuot': { climate: 'warm', recommendedVibes: ['outdoor', 'streetwear'], paletteKey: 'baliEarth', avoidColors: ['Giày trắng tinh'], avoidNote: 'Đất đỏ bazan Tây Nguyên dễ bám gấu quần & giày sáng màu khi đi thác Dray Nur hoặc leo Đá Voi Mẹ.' },
  'phong-nha': { climate: 'warm', recommendedVibes: ['outdoor', 'resort'], paletteKey: 'emeraldBay', avoidColors: ['Váy dài vướng víu'], avoidNote: 'Đi Sông Chày – Hang Tối cần đồ bơi tối màu (tắm bùn dễ ố đồ trắng) và sandal/giày nước có quai hậu.' },
  'vinh-hy-ninh-thuan': { climate: 'beach', recommendedVibes: ['resort', 'streetwear'], paletteKey: 'tropicalOcean', avoidColors: ['Vải dày bí nóng'], avoidNote: 'Nắng Ninh Thuận rất gắt & gió biển mạnh — mang kính râm polarized, áo chống nắng & dép bám đá khi lên Hang Rái.' },
  'can-tho-mien-tay': { climate: 'warm', recommendedVibes: ['vintage', 'minimalist'], paletteKey: 'heritageGold', avoidColors: ['Giày cao gót'], avoidNote: 'Lên xuống ghe Chợ nổi Cái Răng & đi cầu khỉ Cồn Sơn nên mang sandal/sneaker nhẹ, tránh váy quá bó.' },
  'truong-gia-gioi-phuong-hoang': { climate: 'cool', recommendedVibes: ['vintage', 'outdoor'], paletteKey: 'ancientRed', avoidColors: ['Giày mới chưa đi quen'], avoidNote: 'Trung bình đi bộ 15.000+ bước/ngày trong công viên rừng & bậc đá cổ trấn — ưu tiên giày cực êm.' },
  'switzerland': { climate: 'cold', recommendedVibes: ['oldmoney', 'outdoor'], paletteKey: 'alpineSnow', avoidColors: ['Xám nhạt chìm nền tuyết'], avoidNote: 'Núi Jungfrau/Titlis có tuyết quanh năm — cần áo giữ nhiệt, kính râm chống chói tuyết và giày chống thấm.' },
  'phu-quoc': { climate: 'beach', recommendedVibes: ['resort', 'oldmoney'], paletteKey: 'tropicalOcean', avoidColors: ['Chất liệu nặng, dày'], avoidNote: 'Đi tour 3–4 đảo bằng cano dễ ướt — chọn chất liệu nhanh khô và túi chống nước cho điện thoại.' },
  'nha-trang': { climate: 'beach', recommendedVibes: ['resort', 'streetwear'], paletteKey: 'tropicalOcean', avoidColors: ['Vải bí mồ hôi'], avoidNote: 'Ghé Tháp Bà Ponagar nên chuẩn bị thêm khăn choàng/quần dài lịch sự che vai và đầu gối.' },
  'quy-nhon-phu-yen': { climate: 'beach', recommendedVibes: ['resort', 'vintage'], paletteKey: 'tropicalOcean', avoidColors: ['Giày đế cứng'], avoidNote: 'Gành Đá Đĩa & Eo Gió nhiều bậc đá gió lớn — chọn mũ có dây rút để không bị gió biển thổi bay.' },
  'mui-ne': { climate: 'beach', recommendedVibes: ['resort', 'streetwear'], paletteKey: 'desertSand', avoidColors: ['Màu vàng cát nhạt'], avoidNote: 'Trên đồi cát Bàu Trắng tránh mặc đồ màu vàng cát nhạt bị hòa nền — chọn trắng, đỏ đô, đen hoặc xanh coban cực nổi!' },
  'con-dao': { climate: 'beach', recommendedVibes: ['resort', 'minimalist'], paletteKey: 'tropicalOcean', avoidColors: ['Đồ hở khi đi lễ'], avoidNote: 'Khi viếng Nghĩa trang Hàng Dương & Miếu Bà Phi Yến bắt buộc mặc đồ kín đáo, trang nghiêm (quần/váy qua gối, áo có tay).' },
  'da-nang': { climate: 'beach', recommendedVibes: ['resort', 'minimalist'], paletteKey: 'tropicalOcean', avoidColors: ['Áo quá mỏng lên Bà Nà'], avoidNote: 'Biển Mỹ Khê nắng ấm nhưng lên đỉnh Bà Nà Hills nhiệt độ giảm còn 17–20°C — nhớ mang thêm áo khoác nhẹ.' },
  'ha-long-cat-ba': { climate: 'beach', recommendedVibes: ['oldmoney', 'resort'], paletteKey: 'emeraldBay', avoidColors: ['Giày cao gót lên tàu'], avoidNote: 'Sàn du thuyền & hang Sửng Sốt dễ trơn — ưu tiên giày đế bằng bám tốt và mang theo 1 bộ đồ chèo kayak.' },
  'bali': { climate: 'beach', recommendedVibes: ['resort', 'vintage'], paletteKey: 'baliEarth', avoidColors: ['Đồ hở vào đền Pura'], avoidNote: 'Vào các ngôi đền linh thiêng ở Bali cần mặc sarong quấn ngang eo (thường phát tại cổng) và áo che vai.' },
  'hoi-an': { climate: 'warm', recommendedVibes: ['vintage', 'resort'], paletteKey: 'heritageGold', avoidColors: ['Vàng mù tạt / vàng chanh'], avoidNote: 'Tường phố cổ Hội An màu vàng đặc trưng — tránh mặc áo vàng trùng màu tường; chọn trắng ngà, đỏ son, xanh cổ vịt hoặc hồng pastel cực tôn da!' },
  'hue': { climate: 'warm', recommendedVibes: ['vintage', 'oldmoney'], paletteKey: 'heritageGold', avoidColors: ['Quần/váy ngắn vào Đại Nội'], avoidNote: 'Đại Nội, Lăng tẩm & Chùa Thiên Mụ yêu cầu trang phục lịch sự kín đáo (áo dài cách tân / váy midi qua gối cực kỳ hợp bối cảnh!).' },
  'ninh-binh': { climate: 'warm', recommendedVibes: ['vintage', 'minimalist'], paletteKey: 'emeraldBay', avoidColors: ['Đồ quá tối màu'], avoidNote: 'Leo 500 bậc đá Hang Múa khá dốc — chọn sneaker bám đế và váy có quần bảo hộ bên trong nếu mặc váy.' },
  'bangkok-chiang-mai': { climate: 'warm', recommendedVibes: ['streetwear', 'minimalist'], paletteKey: 'urbanBright', avoidColors: ['Áo 2 dây vào Hoàng Cung'], avoidNote: 'Hoàng Cung Bangkok (Grand Palace) & Wat Arun kiểm tra dress code cực nghiêm: bắt buộc áo có tay & quần/váy dài quá gối.' },
  'singapore': { climate: 'warm', recommendedVibes: ['minimalist', 'streetwear'], paletteKey: 'urbanBright', avoidColors: ['Vải len dày'], avoidNote: 'Ngoài trời nóng ẩm nhưng trong MRT & trung tâm thương mại điều hòa rất lạnh — mang theo 1 chiếc sơ mi/cardigan mỏng.' },
  'tokyo-kyoto': { climate: 'temperate', recommendedVibes: ['minimalist', 'streetwear'], paletteKey: 'eastAsiaChic', avoidColors: ['Giày mới đau chân'], avoidNote: 'Nhật Bản đi bộ trung bình 15.000–20.000 bước/ngày! Giày êm quyết định 80% sự sung sướng của chuyến đi.' },
  'seoul-jeju': { climate: 'temperate', recommendedVibes: ['minimalist', 'streetwear'], paletteKey: 'eastAsiaChic', avoidColors: ['Màu quá chói lòa'], avoidNote: 'Đảo Jeju gió rất mạnh và Seoul có nhiều con dốc — ưu tiên phối layer gọn gàng & giày sneaker êm.' },
  'taipei-jiufen': { climate: 'temperate', recommendedVibes: ['minimalist', 'vintage'], paletteKey: 'ancientRed', avoidColors: ['Giày vải thấm nước'], avoidNote: 'Làng cổ Cửu Phần (Jiufen) rất hay mưa phùn bất chợt — luôn thủ ô trong suốt vừa che mưa vừa làm phụ kiện chụp ảnh cực xinh!' },
  'beijing-shanghai': { climate: 'temperate', recommendedVibes: ['oldmoney', 'streetwear'], paletteKey: 'ancientRed', avoidColors: ['Giày cao gót đi Vạn Lý Trường Thành'], avoidNote: 'Cố Cung & Vạn Lý Trường Thành rộng khổng lồ — ưu tiên sneaker êm và tông trắng/đỏ/đen cực ăn hình trước tường đỏ.' },
  'sydney-melbourne': { climate: 'temperate', recommendedVibes: ['oldmoney', 'minimalist'], paletteKey: 'euroChic', avoidColors: ['Chỉ mặc 1 lớp'], avoidNote: 'Melbourne nổi tiếng "4 mùa trong 1 ngày" — luôn phối kiểu layer (áo thun + cardigan/trench coat) để dễ ứng biến.' },
  'paris-nice': { climate: 'temperate', recommendedVibes: ['oldmoney', 'vintage'], paletteKey: 'euroChic', avoidColors: ['Balo đeo sau lưng ở ga đông'], avoidNote: 'Châu Âu đi bộ đường lát đá cuội nhiều & cần chống móc túi ở Paris — ưu tiên túi đeo chéo trước ngực có khóa kéo.' }
};

const PALETTES = {
  pineMist: {
    backdrop: 'Rừng thông xanh thẫm, sương mù trắng & đồi chè',
    backdropHex: '#2f4f44',
    photoTip: 'Ưu tiên tông ấm (kem, nâu caramel, đỏ rượu) để nổi bật rực rỡ trên nền xanh rừng thông và ánh sáng sương mù dịu.',
    swatches: [
      { name: 'Kem sữa', hex: '#F5EFE6', role: 'top' },
      { name: 'Nâu caramel', hex: '#9A6338', role: 'bottom' },
      { name: 'Đỏ rượu vang', hex: '#7F1D1D', role: 'accent' },
      { name: 'Xanh rêu trầm', hex: '#3D5A4C', role: 'bottom' },
      { name: 'Be cát', hex: '#D8C3A5', role: 'top' }
    ]
  },
  mountainCloud: {
    backdrop: 'Đèo đá xám hùng vĩ, ruộng bậc thang & biển mây trắng',
    backdropHex: '#4b5563',
    photoTip: 'Chọn áo khoác màu nổi có chiều sâu (cam đất, vàng mù tạt, đỏ gạch hoặc xanh rêu) để ăn hình giữa nền núi đá xám và mây trắng.',
    swatches: [
      { name: 'Trắng kem', hex: '#F3F0E6', role: 'top' },
      { name: 'Đen than', hex: '#1F2937', role: 'bottom' },
      { name: 'Cam đất', hex: '#C25934', role: 'accent' },
      { name: 'Vàng mù tạt', hex: '#CA8A04', role: 'accent' },
      { name: 'Xanh quân đội', hex: '#3F4F3E', role: 'bottom' }
    ]
  },
  tropicalOcean: {
    backdrop: 'Biển xanh ngọc, cát trắng & hoàng hôn cam rực',
    backdropHex: '#0284c7',
    photoTip: 'Trắng tinh khôi, vàng bơ và đỏ san hô là "vũ khí" ăn ảnh số 1 dưới nắng biển; chất liệu linen/đũi bay nhẹ trong gió tạo hiệu ứng cực thơ.',
    swatches: [
      { name: 'Trắng tinh khôi', hex: '#FFFFFF', role: 'top' },
      { name: 'Nâu cói', hex: '#C8A27A', role: 'bottom' },
      { name: 'Đỏ san hô', hex: '#F45B69', role: 'accent' },
      { name: 'Vàng bơ', hex: '#FDE68A', role: 'top' },
      { name: 'Xanh coban', hex: '#1D4ED8', role: 'bottom' }
    ]
  },
  desertSand: {
    backdrop: 'Đồi cát trắng Bàu Trắng, cát đỏ Mũi Né & bầu trời xanh gắt',
    backdropHex: '#d4a373',
    photoTip: 'Tông trắng kem, đỏ đô, đen tuyền hoặc nâu đất boho tương phản siêu mạnh với nền cát vàng/trắng — chụp góc rộng cực kỳ điện ảnh.',
    swatches: [
      { name: 'Trắng ngà', hex: '#FAF8F5', role: 'top' },
      { name: 'Đen tuyền', hex: '#18181B', role: 'bottom' },
      { name: 'Đỏ gạch', hex: '#B91C1C', role: 'accent' },
      { name: 'Nâu đất', hex: '#8C5A3C', role: 'bottom' },
      { name: 'Vàng đồng', hex: '#D97706', role: 'accent' }
    ]
  },
  emeraldBay: {
    backdrop: 'Núi đá vôi xanh thẫm, mặt nước ngọc bích & du thuyền gỗ/trắng',
    backdropHex: '#0f766e',
    photoTip: 'Phối trắng – be – xanh navy chuẩn "yacht aesthetic" sẽ nhìn vừa sang vừa sáng bừng trên boong tàu hoặc thuyền nan.',
    swatches: [
      { name: 'Trắng kem', hex: '#FBFBF9', role: 'top' },
      { name: 'Xanh Navy', hex: '#1E3A5F', role: 'bottom' },
      { name: 'Be linen', hex: '#DDD0BE', role: 'accent' },
      { name: 'Xanh mint', hex: '#A7F3D0', role: 'top' },
      { name: 'Vàng champagne', hex: '#E6C79C', role: 'accent' }
    ]
  },
  baliEarth: {
    backdrop: 'Ruộng bậc thang xanh, đá núi lửa bazan & kiến trúc gỗ nhiệt đới',
    backdropHex: '#5c4033',
    photoTip: 'Tông đất nhiệt đới (nâu terracotta, trắng đũi, olive, đen tối giản) hòa quyện hoàn hảo với thác nước và không gian cao nguyên/nhiệt đới.',
    swatches: [
      { name: 'Trắng đũi', hex: '#F7F4ED', role: 'top' },
      { name: 'Đen tối giản', hex: '#1C1917', role: 'bottom' },
      { name: 'Terracotta', hex: '#C85A32', role: 'accent' },
      { name: 'Olive dịu', hex: '#6B7B54', role: 'bottom' },
      { name: 'Vàng nắng', hex: '#EAB308', role: 'accent' }
    ]
  },
  heritageGold: {
    backdrop: 'Tường vàng phố cổ Hội An, đền đài Đại Nội Huế & sông nước',
    backdropHex: '#d97706',
    photoTip: 'Trên nền tường vàng cổ kính, chọn trắng ngà, đỏ son, xanh cổ vịt hoặc pastel dịu sẽ tôn da cực mạnh (tránh mặc vàng trùng màu tường).',
    swatches: [
      { name: 'Trắng ngà', hex: '#FAF5E8', role: 'top' },
      { name: 'Xanh cổ vịt', hex: '#0F766E', role: 'bottom' },
      { name: 'Đỏ son', hex: '#B91C1C', role: 'accent' },
      { name: 'Hồng phấn cổ', hex: '#E8A5A5', role: 'top' },
      { name: 'Tím khói', hex: '#6D28D9', role: 'accent' }
    ]
  },
  urbanBright: {
    backdrop: 'Đô thị hiện đại, chùa vàng rực rỡ & phố chợ đêm nhiều màu sắc',
    backdropHex: '#334155',
    photoTip: 'Trang phục gọn gàng tông sáng trung tính (trắng, xám nhạt, denim xanh, be) giúp bạn không bị "chìm" giữa phông nền đường phố nhiều biển hiệu.',
    swatches: [
      { name: 'Trắng sáng', hex: '#F9FAFB', role: 'top' },
      { name: 'Denim xanh', hex: '#3B82F6', role: 'bottom' },
      { name: 'Be sáng', hex: '#E5DCCB', role: 'accent' },
      { name: 'Đen carbon', hex: '#18181B', role: 'bottom' },
      { name: 'Xám khói', hex: '#9CA3AF', role: 'top' }
    ]
  },
  eastAsiaChic: {
    backdrop: 'Phố đèn neon Tokyo/Seoul, cổng Torii đỏ, hoa anh đào & lá vàng',
    backdropHex: '#3f3f46',
    photoTip: 'Tông trung tính Hàn – Nhật (kem, xám tro, đen, nâu camel) phối layer gọn gàng sẽ cực ăn ảnh ở cả phố hiện đại lẫn đền cổ.',
    swatches: [
      { name: 'Trắng sữa', hex: '#F4F1EA', role: 'top' },
      { name: 'Đen tối giản', hex: '#18181B', role: 'bottom' },
      { name: 'Nâu Camel', hex: '#B8895A', role: 'accent' },
      { name: 'Xám tro', hex: '#71717A', role: 'bottom' },
      { name: 'Xanh Navy', hex: '#1E3A8A', role: 'accent' }
    ]
  },
  ancientRed: {
    backdrop: 'Cổ trấn đèn lồng đỏ, mái ngói đen & núi sương mù',
    backdropHex: '#7f1d1d',
    photoTip: 'Trắng tinh, đỏ thẫm hoặc đen phối phụ kiện bạc/ngọc mang khí chất cổ trang hiện đại, cực kỳ nổi bật dưới ánh đèn lồng ban đêm.',
    swatches: [
      { name: 'Trắng sương', hex: '#F8FAFC', role: 'top' },
      { name: 'Đen mực', hex: '#171717', role: 'bottom' },
      { name: 'Đỏ chu sa', hex: '#991B1B', role: 'accent' },
      { name: 'Xanh ngọc bích', hex: '#115E59', role: 'accent' },
      { name: 'Vàng kim', hex: '#CA8A04', role: 'top' }
    ]
  },
  euroChic: {
    backdrop: 'Kiến trúc đá kem cổ điển Paris, bờ biển xanh & đại lộ châu Âu',
    backdropHex: '#64748b',
    photoTip: 'Phong cách Parisian/Old Money tối giản ít họa tiết: áo khoác dáng dài, sọc thủy thủ, tông be – đen – navy – đỏ môi luôn sang vượt thời gian.',
    swatches: [
      { name: 'Trắng kem', hex: '#FAF8F5', role: 'top' },
      { name: 'Xanh Navy', hex: '#1E293B', role: 'bottom' },
      { name: 'Be Trench', hex: '#D6C2A5', role: 'accent' },
      { name: 'Đen kinh điển', hex: '#111827', role: 'bottom' },
      { name: 'Đỏ Bordeaux', hex: '#7F1D1D', role: 'accent' }
    ]
  },
  alpineSnow: {
    backdrop: 'Núi tuyết trắng Alps, hồ băng xanh ngọc & nhà gỗ chalet Thụy Sĩ',
    backdropHex: '#94a3b8',
    photoTip: 'Giữa nền tuyết trắng và hồ xanh, áo khoác nâu lạc đà, đỏ đô, đen hoặc xanh thông tạo cảm giác vừa ấm áp vừa chuẩn tạp chí châu Âu.',
    swatches: [
      { name: 'Trắng tuyết', hex: '#F8FAFC', role: 'top' },
      { name: 'Đen tuyền', hex: '#0F172A', role: 'bottom' },
      { name: 'Nâu Camel', hex: '#A47148', role: 'accent' },
      { name: 'Đỏ rượu', hex: '#881337', role: 'accent' },
      { name: 'Xanh thông', hex: '#14532D', role: 'bottom' }
    ]
  }
};

function resolveEffectiveClimate(baseClimate, weatherMode, checkInDate) {
  if (weatherMode === 'hot') return baseClimate === 'beach' ? 'beach' : 'warm';
  if (weatherMode === 'mild') return 'temperate';
  if (weatherMode === 'cool') return 'cool';
  if (weatherMode === 'cold') return 'cold';
  // 'auto': adjust temperate/northern destinations by actual check-in month!
  if (checkInDate) {
    const month = Number(String(checkInDate).split('-')[1]) || 0;
    if (baseClimate === 'temperate' && [12, 1, 2].includes(month)) return 'cold';
    if (baseClimate === 'temperate' && [6, 7, 8].includes(month)) return 'warm';
    if (baseClimate === 'cool' && [12, 1, 2].includes(month)) return 'cold';
  }
  return baseClimate;
}

function buildFormulas(audience, vibe, climate, transportMode = 'flight') {
  const isCold = climate === 'cool' || climate === 'cold';
  const isBeach = climate === 'beach';
  const isTemperate = climate === 'temperate';
  const isMotorbike = transportMode === 'motorbike';

  const layerNote =
    climate === 'cold'
      ? 'Công thức 3 lớp chuẩn lạnh sâu: Áo giữ nhiệt Heattech + Len cashmere + Áo khoác dạ/phao lông vũ'
      : isCold
      ? 'Công thức 2 lớp linh hoạt: Áo thun/len mỏng + Cardigan len hoặc áo khoác gió (trưa nắng dễ cởi)'
      : isTemperate
      ? 'Công thức Layer nhẹ: Áo sơ mi/thun thoáng + Blazer hoặc Trench coat mỏng cho sáng & tối'
      : 'Ưu tiên vải thở tốt (linen, cotton 100%, đũi, lụa tơ tằm) thấm mồ hôi và chống nắng tốt';

  const db = {
    female: {
      vintage: {
        top: isCold ? 'Áo len cổ lọ kem + Cardigan dệt thừng nâu/be hoặc gile len' : isBeach ? 'Đầm maxi hoa nhí tay bồng hoặc áo kiểu buộc nơ cổ vuông chất đũi' : 'Áo blouse cổ sen / sơ mi tay phồng chất cotton thô tông kem',
        bottom: isCold ? 'Chân váy midi xếp ly / chân váy dạ caro dài qua gối (+ tất giữ ấm)' : 'Chân váy chữ A xếp ly bay nhẹ hoặc quần ống rộng cạp cao màu be',
        outer: isCold ? 'Áo khoác dạ dáng dài / Cardigan len nâu caramel' : 'Sơ mi linen mỏng khoác ngoài chống nắng',
        shoes: isCold ? 'Giày Mary Jane kèm tất trắng cao cổ hoặc boots da nâu cổ ngắn' : 'Giày búp bê Mary Jane / sandal quai mảnh đế bệt êm chân',
        accessories: 'Mũ nồi beret (trời lạnh) / mũ cói rộng vành (trời nắng), túi da nâu đeo chéo, khăn lụa buộc tóc'
      },
      minimalist: {
        top: isCold ? 'Áo thun dài tay ôm + Blazer len / áo khoác dạ dáng lửng' : 'Áo tank top rib ôm + Sơ mi oversize trắng/xanh nhạt khoác ngoài',
        bottom: 'Quần tây ống suông (wide-leg trousers) hoặc quần jeans xanh nhạt thẳng form',
        outer: isCold ? 'Blazer dạ xám tro / Áo măng tô tối giản' : 'Áo sơ mi oversize khoác hờ',
        shoes: 'Sneaker trắng tối giản (Adidas Samba / New Balance 530) hoặc loafer da đen',
        accessories: 'Kính râm gọng mảnh, túi tote canvas / túi kẹp nách trơn, đồng hồ dây da mặt nhỏ'
      },
      resort: {
        top: isCold ? 'Áo len móc (crochet) khoác ngoài đầm 2 dây lụa kèm khăn cashmere' : 'Đầm maxi hai dây hở lưng / set áo croptop linen + sơ mi đũi khoác hờ',
        bottom: isBeach ? 'Quần đũi ống rộng lưng rút hoặc chân váy quấn sarong đi biển' : 'Quần culottes linen trắng kem mát mẻ',
        outer: isCold ? 'Khăn choàng len bản to / Cardigan móc lỗ' : 'Áo sơ mi đũi mỏng dáng rộng che nắng biển',
        shoes: 'Dép sandal dây mảnh / dép da bản ngang đế bệt dễ đi cát & dạo resort',
        accessories: 'Mũ cói rộng vành, kính râm mắt mèo, khuyên tai vỏ sò/ngọc trai, túi lưới đan tay'
      },
      streetwear: {
        top: isCold ? 'Áo hoodie oversize / sweatshirt nỉ + Áo khoác bomber hoặc denim' : 'Áo baby tee / áo thun graphic form rộng phối sơ mi caro buộc ngang eo',
        bottom: 'Quần túi hộp (cargo pants) ống rộng hoặc chân váy denim + tất cao cổ',
        outer: isCold ? 'Bomber jacket / Denim wash bụi' : 'Áo sơ mi flannel mỏng khoác ngoài',
        shoes: 'Giày sneaker chunky hầm hố hoặc boots đế dày chống mỏi khi đi bộ nhiều',
        accessories: 'Mũ lưỡi trai bóng chày, tai nghe chụp tai đeo cổ, túi đeo chéo nylon & kính bản vuông'
      },
      outdoor: {
        top: isCold ? 'Áo giữ nhiệt + Áo nỉ fleece + Áo khoác gió chống nước 2 lớp' : 'Áo thun thể thao thấm hút nhanh + Áo khoác gió siêu nhẹ chống tia UV',
        bottom: 'Quần dù ống suông rút gấu hoặc quần trekking co giãn 4 chiều',
        outer: 'Áo khoác gió Gorpcore chống nước / chắn gió đèo',
        shoes: 'Giày trail running / sneaker bám đế tốt (Salomon / Hoka / đế răng cưa)',
        accessories: 'Mũ tai bèo có dây rút, balo chống nước 20L, kính chống chói & bình nước cá nhân'
      },
      oldmoney: {
        top: isCold ? 'Áo len cashmere cổ tròn vắt vai + Trench coat camel hoặc blazer tweed' : 'Áo gile vest chiết eo (waistcoat) hoặc áo polo dệt kim cổ V tinh tế',
        bottom: 'Quần âu xếp ly cạp cao trắng ngà/be hoặc chân váy lụa satin dài thướt tha',
        outer: isCold ? 'Trench coat màu camel / Blazer tweed cổ điển' : 'Áo len dệt kim mỏng vắt hờ ngang vai',
        shoes: 'Giày loafer da lộn, slingback gót thấp 3cm hoặc sneaker da trắng tối giản',
        accessories: 'Khăn lụa họa tiết thắt cổ/túi, kính râm đồi mồi, bông tai vàng bản nhỏ & túi da form cứng'
      }
    },
    male: {
      vintage: {
        top: isCold ? 'Áo sơ mi kẻ sọc / gile len cổ V + Áo khoác kaki nhung tăm (corduroy)' : 'Áo sơ mi cổ Cuba vải đũi màu kem/nâu đất hoặc áo polo dệt kim',
        bottom: 'Quần kaki ống đứng xếp ly nâu nhạt/xanh rêu hoặc quần jeans xanh cổ điển',
        outer: isCold ? 'Áo khoác nhung tăm (Corduroy jacket)' : 'Sơ mi đũi dài tay khoác mở cúc',
        shoes: 'Giày loafer da nâu, Clarks Wallabee hoặc sneaker cổ điển (Vans/Converse kem)',
        accessories: 'Đồng hồ mặt tròn dây da, túi đeo chéo canvas, mũ lưỡi trai nhung & máy ảnh film'
      },
      minimalist: {
        top: isCold ? 'Áo thun trơn dày + Cardigan len / áo khoác Harrington màu đen/xám' : 'Áo thun cổ tròn form boxy (trắng/đen/xám) hoặc sơ mi Oxford cộc tay trơn',
        bottom: 'Quần tây ống suông nhẹ hoặc quần jeans ống đứng tối giản không rách',
        outer: isCold ? 'Áo khoác Harrington / Cardigan len trơn' : 'Sơ mi Oxford trắng khoác ngoài áo thun',
        shoes: 'Sneaker trắng tối giản hoặc giày Derby đế thấp êm chân',
        accessories: 'Kính râm gọng đen cổ điển, túi đeo chéo da nhỏ gọn & đồng hồ mặt tối giản'
      },
      resort: {
        top: isCold ? 'Áo sơ mi linen dài tay xắn tay + Áo len mỏng khoác vắt ngang vai' : 'Áo sơ mi linen cổ trụ / cổ Cuba màu trắng, xanh pastel hoặc sọc dọc thoáng mát',
        bottom: 'Quần short đũi trên gối màu be/navy (ban ngày) & quần dài linen ống suông (buổi tối)',
        outer: 'Áo sơ mi linen trắng khoác mở cúc chống nắng biển',
        shoes: 'Sandal da quai ngang (Birkenstock style) hoặc giày lười vải espadrilles',
        accessories: 'Kính râm polarized chống chói biển, vòng tay hạt gỗ/dây dù & túi tote vải'
      },
      streetwear: {
        top: isCold ? 'Áo hoodie form rộng + Áo khoác bomber / varsity jacket hoặc denim bụi' : 'Áo thun oversize in graphic sau lưng hoặc áo bóng đá retro (Blokecore)',
        bottom: 'Quần cargo nhiều túi, quần jeans baggy hoặc quần short jorts qua gối',
        outer: isCold ? 'Varsity / Bomber jacket oversize' : 'Sơ mi kẻ caro hoặc áo khoác gió nhẹ',
        shoes: 'Giày sneaker nổi bật (Jordan, Dunk, New Balance 9060) + tất cao cổ trắng',
        accessories: 'Mũ lưỡi trai / mũ beanie, dây chuyền bạc mảnh, túi đeo chéo crossbody'
      },
      outdoor: {
        top: isCold ? 'Áo giữ nhiệt + Lớp nỉ giữ ấm + Áo khoác gió shell chống thấm' : 'Áo thun thể thao dry-fit + Áo sơ mi túi hộp kỹ thuật chống nắng UV',
        bottom: 'Quần dù túi hộp (parachute/trekking pants) nhanh khô, có khóa kéo tiện dụng',
        outer: 'Áo khoác gió Gorpcore chống nước / chắn bụi đường đèo',
        shoes: 'Giày trail running / boots leo núi cổ thấp chống trượt',
        accessories: 'Mũ tai bèo chống nắng, đồng hồ thể thao, balo trợ lực gọn & kính mát thể thao'
      },
      oldmoney: {
        top: isCold ? 'Áo len cổ lọ mỏng + Blazer dạ hoặc măng tô dáng dài màu camel/navy' : 'Áo polo dệt kim (knitted polo) hoặc sơ mi linen cao cấp cài nút gọn gàng',
        bottom: 'Quần âu xếp ly (gurkha pants) màu trắng kem, be hoặc xám lông chuột',
        outer: isCold ? 'Blazer dạ / Măng tô dáng dài camel' : 'Áo len dệt kim vắt vai kiểu Ý',
        shoes: 'Giày Penny Loafer da lộn hoặc sneaker da trắng tối giản',
        accessories: 'Thắt lưng da đồng màu giày, kính râm đồi mồi, đồng hồ dây kim loại/da'
      }
    },
    couple: {
      vintage: {
        top: isCold ? 'Nàng: Váy dài + Cardigan kem • Chàng: Sơ mi trắng + Gile len nâu đất (phối chéo Kem – Nâu!)' : 'Nàng: Đầm midi linen trắng ngà • Chàng: Sơ mi cổ Cuba nâu be đồng điệu chất đũi',
        bottom: 'Nàng: Chân váy xếp ly be • Chàng: Quần kaki ống đứng nâu/xanh rêu cùng bảng màu',
        outer: isCold ? 'Cardigan len kem & Áo khoác nhung tăm nâu' : 'Sơ mi đũi khoác đôi tông sáng',
        shoes: 'Sneaker màu kem/trắng hoặc giày da nâu cổ điển đồng bộ vibe',
        accessories: 'Túi vải/da nâu chung tông, đồng hồ dây da & 1 máy ảnh film làm đạo cụ chụp đôi'
      },
      minimalist: {
        top: isCold ? 'Công thức "Đảo màu": Nàng blazer be + áo trong đen • Chàng áo khoác đen + áo trong trắng kem' : 'Nàng: Sơ mi oversize trắng + tank top • Chàng: Áo thun boxy xám/trắng + sơ mi khoác',
        bottom: 'Cùng diện quần ống suông denim nhạt hoặc quần tây đen/be gọn gàng',
        outer: isCold ? 'Blazer / Măng tô đảo màu Be – Đen' : 'Sơ mi oversize trắng/xám đồng điệu',
        shoes: 'Sneaker đôi tối giản (Adidas Samba, NB 530 hoặc sneaker trắng trơn)',
        accessories: 'Kính râm đôi gọng đen tối giản + túi tote/crossbody tông trung tính'
      },
      resort: {
        top: isCold ? 'Nàng: Váy lụa kem + khăn choàng len • Chàng: Sơ mi linen trắng + áo len vắt vai be' : 'Nàng: Váy maxi bay màu trắng/vàng bơ/san hô • Chàng: Sơ mi linen trắng mở 2 nút cổ',
        bottom: 'Nàng: Váy dài tung bay • Chàng: Quần short hoặc quần dài linen kem/trắng đồng bộ',
        outer: 'Sơ mi linen khoác hờ che nắng biển đồng điệu',
        shoes: 'Sandal da tông nâu bò hoặc trắng kem nhẹ nhàng đi dạo biển',
        accessories: 'Mũ cói rộng vành (nàng) + kính râm đồi mồi đôi — chụp hoàng hôn biển cực tình!'
      },
      streetwear: {
        top: isCold ? 'Bomber/denim hoặc hoodie khác màu nhưng chung bảng màu (đen – xám – xanh)' : 'Áo thun oversize đồng form tông đen/trắng/xanh rêu phối layer năng động',
        bottom: 'Quần baggy jeans hoặc quần cargo túi hộp tạo dáng chụp phố đêm cực ngầu',
        outer: isCold ? 'Áo khoác Bomber / Denim wash đồng vibe' : 'Sơ mi caro / khoác dù mỏng',
        shoes: 'Sneaker đôi hầm hố êm chân đi bộ cả ngày không đau',
        accessories: 'Mũ lưỡi trai đôi, tai nghe chụp tai & túi đeo chéo nylon tone-sur-tone'
      },
      outdoor: {
        top: isCold ? 'Áo khoác gió Gorpcore đôi tương phản (VD: Nàng kem/cam đất – Chàng rêu/đen)' : 'Áo thun nhanh khô + Áo khoác chống nắng thể thao đồng sắc độ đất/rêu',
        bottom: 'Quần dù ống rộng hoặc quần trekking tối màu chống bám bẩn đường đèo',
        outer: 'Áo khoác gió chống thấm Gorpcore đôi',
        shoes: 'Giày chạy địa hình / sneaker đế bám tốt đồng bộ',
        accessories: 'Mũ tai bèo đôi, kính râm thể thao & balo gọn nhẹ'
      },
      oldmoney: {
        top: isCold ? 'Nàng: Trench coat camel + váy len trắng • Chàng: Cổ lọ đen + blazer/măng tô camel/navy' : 'Nàng: Set gile vest trắng kem • Chàng: Áo polo dệt kim navy/be thanh lịch',
        bottom: 'Quần âu xếp ly cạp cao trắng kem/xám tôn dáng chuẩn châu Âu',
        outer: isCold ? 'Trench coat camel & Blazer navy đồng điệu' : 'Áo len dệt kim vắt vai kiểu Quiet Luxury',
        shoes: 'Giày loafer da lộn hoặc giày da tối giản đồng bộ',
        accessories: 'Kính râm đồi mồi đôi, đồng hồ cổ điển & khăn lụa tạo điểm nhấn sang trọng'
      }
    }
  };

  const chosen = { ...(db[audience]?.[vibe] || db.female.minimalist) };

  // Transport-specific practical adaptation!
  let transportTip = '';
  if (isMotorbike) {
    transportTip =
      '🏍️ Lưu ý vì bạn đi Xe máy: Trên cung đường chạy xe ưu tiên quần dài/quần ống gọn + áo khoác gió chắn bụi + găng tay + giày mũi kín; cất váy maxi/đồ chụp ảnh gọn trong balo để tới điểm check-in mới thay!';
    if (vibe === 'vintage' || vibe === 'resort') {
      chosen.outer = `${chosen.outer} (+ mang thêm áo khoác gió chắn nắng/bụi khi chạy xe máy)`;
    }
  } else if (transportMode === 'flight' || transportMode === 'flight-saver') {
    transportTip =
      '✈️ Mẹo hành lý bay: Mặc sẵn áo khoác dày & đôi giày nặng nhất (sneaker/boots) lên máy bay để tiết kiệm ~1,2kg hành lý xách tay 7kg!';
  } else if (transportMode === 'train' || transportMode === 'bus') {
    transportTip =
      '🚌🚂 Mẹo đi xe/tàu đêm: Mặc đồ nỉ/cotton mềm co giãn thoải mái + tất mỏng giữ ấm điều hòa xe/tàu, giữ sẵn 1 bộ đẹp nhất ở ngăn ngoài để tới nơi check-in ngay!';
  }

  return {
    layerNote,
    transportTip,
    ...chosen
  };
}

// Build specific Day-by-Day Lookbook synced directly with the destination's REAL itinerary!
function buildDayByDayLookbook(dest, formula, palette, audience, vibe) {
  const days = dest.itinerary || [];
  const swatches = palette.swatches || [];

  return days.map((dayObj, idx) => {
    const title = dayObj.title || `Ngày ${dayObj.day}`;
    const spotsText = (dayObj.timeline || []).map((s) => s.activity).join(' ').toLowerCase();

    // Detect day vibe from actual scheduled activities
    let spotContext = 'Tham quan & Chụp ảnh điểm nhấn';
    let outfitAdvice = `${formula.top} + ${formula.bottom}`;
    let shoeAdvice = formula.shoes;
    let accentSwatch = swatches[idx % swatches.length] || swatches[0];
    let baseSwatch = swatches[(idx + 1) % swatches.length] || swatches[1] || swatches[0];

    if (/biển|đảo|san hô|tắm|kayak|vịnh|du thuyền|bãi /i.test(spotsText)) {
      spotContext = '🌊 Hoạt động biển / đảo / sông nước';
      outfitAdvice =
        audience === 'male'
          ? `Áo sơ mi linen mở cúc tông ${baseSwatch.name} + Quần short nhanh khô (mang sẵn đồ bơi bên trong)`
          : audience === 'couple'
          ? `Set biển đồng tông ${baseSwatch.name} – ${accentSwatch.name}: Nàng đầm maxi bay / đồ bơi + Chàng sơ mi linen thoáng mát`
          : `Đầm maxi bay / Set đũi tông ${baseSwatch.name} + Áo khoác lưới mỏng (mặc sẵn đồ bơi bên trong)`;
      shoeAdvice = 'Dép sandal chống nước / dép kẹp đi cát dễ tháo';
    } else if (/chùa|đền|đại nội|lăng|tháp chăm|nhà thờ|cố cung|hoàng cung|lễ/i.test(spotsText)) {
      spotContext = '🏯 Di tích / Đền chùa (Ưu tiên lịch sự)';
      outfitAdvice =
        audience === 'male'
          ? `Áo polo/sơ mi có tay tông ${baseSwatch.name} + Quần dài ống đứng ${accentSwatch.name} cực thanh lịch`
          : `Trang phục kín đáo qua gối (váy midi / quần âu / áo dài cách tân tông ${baseSwatch.name} phối ${accentSwatch.name})`;
      shoeAdvice = 'Giày bệt / Loafer / Sneaker dễ đi bộ nhiều trong khuôn viên rộng';
    } else if (/đèo|săn mây|leo|trekking|hang|thác|rừng|fansipan|bà nà|đỉnh/i.test(spotsText)) {
      spotContext = '⛰️ Săn mây / Leo núi / Hang động / Thác';
      outfitAdvice = `${formula.top} phối cùng ${formula.outer} tông nổi (${accentSwatch.name}) để cực ăn ảnh giữa sương mù & vách đá`;
      shoeAdvice = 'Bắt buộc Sneaker bám đế tốt / giày thể thao chống trượt';
    } else if (/chợ đêm|phố cổ|lồng đèn|cà phê|hoàng hôn|dạo phố/i.test(spotsText)) {
      spotContext = '🏮 Phố cổ / Cà phê chill / Ăn tối';
      outfitAdvice = `Chuyển sang set nổi bật tông ${accentSwatch.name} – ${baseSwatch.name} kết hợp ${formula.accessories} cực tôn da dưới đèn vàng`;
    }

    return {
      day: dayObj.day,
      title,
      spotContext,
      outfitAdvice,
      shoeAdvice,
      colors: [baseSwatch, accentSwatch]
    };
  });
}

// Capsule Wardrobe Planner based on trip duration (days)
function buildCapsuleWardrobe(days, climate, audience, vibe) {
  const d = Math.max(2, Number(days) || 3);
  const tops = Math.min(d + 1, 6);
  const bottoms = Math.max(2, Math.ceil(d / 2));
  const outers = climate === 'cold' ? 2 : 1;
  const shoes = d >= 3 ? 2 : 1;
  const outfitsPossible = tops * bottoms;
  const estWeightKg = (tops * 0.22 + bottoms * 0.42 + outers * (climate === 'cold' ? 0.9 : 0.45) + shoes * 0.65 + 1.1).toFixed(1);

  const items = [
    { icon: '👕', count: `${tops} áo / váy chính`, detail: audience === 'female' ? `${Math.ceil(tops / 2)} áo dễ phối + ${Math.floor(tops / 2)} đầm liền nổi bật chụp ảnh` : `${tops} áo thun/sơ mi trung tính & điểm nhấn xoay vòng` },
    { icon: '👖', count: `${bottoms} quần / chân váy`, detail: 'Chọn màu trung tính (trắng kem, be, đen, denim) để ghép được với mọi chiếc áo' },
    { icon: '🧥', count: `${outers} áo khoác đa năng`, detail: climate === 'cold' ? '1 áo khoác ấm chính + 1 lớp nỉ/len giữ nhiệt' : '1 áo khoác mỏng / sơ mi khoác vừa chống nắng vừa che gió tối' },
    { icon: '👟', count: `${shoes} đôi giày`, detail: shoes > 1 ? '1 đôi sneaker cực êm (mặc sẵn lúc đi) + 1 đôi sandal/loafer chụp ảnh' : '1 đôi sneaker đa năng êm chân cho cả chuyến' }
  ];

  return {
    days: d,
    outfitsPossible,
    estWeightKg,
    fitsCarryOn: Number(estWeightKg) <= 6.8,
    items
  };
}

// Compute live photogenic contrast score between selected outfit colors and destination backdrop
function hexToRgb(hex) {
  const clean = String(hex || '#ffffff').replace('#', '');
  const n = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function colorDistance(hex1, hex2) {
  const [r1, g1, b1] = hexToRgb(hex1);
  const [r2, g2, b2] = hexToRgb(hex2);
  return Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2);
}

export function evaluateColorMix(topHex, bottomHex, accentHex, palette) {
  const bg = palette.backdropHex || '#334155';
  const topDist = colorDistance(topHex, bg);
  const accentDist = colorDistance(accentHex, bg);
  const internalContrast = colorDistance(topHex, bottomHex);

  // Ideal outfit pops cleanly from the backdrop AND has clean top/bottom separation
  let score = 74;
  if (topDist > 160) score += 12;
  else if (topDist > 100) score += 7;
  else score -= 4;

  if (accentDist > 120) score += 6;
  if (internalContrast > 60 && internalContrast < 360) score += 6;
  score = Math.max(68, Math.min(99, Math.round(score)));

  let verdict = '✨ Phối màu cực ăn ảnh — tách nền rõ nét, tôn da tuyệt đối!';
  if (score < 80) {
    verdict = '💡 Tông hơi gần nền cảnh — thử đổi màu Áo sang tông sáng/tương phản hơn để nổi bật hơn nữa!';
  } else if (score < 90) {
    verdict = '👌 Hài hòa, tự nhiên — chuẩn gu tinh tế lên hình rất dịu mắt!';
  }
  return { score, verdict };
}

export function getOutfitRecommendation(dest, audience = 'female', vibe = null, options = {}) {
  const { weatherMode = 'auto', checkInDate = '', days = dest.recommendedDays, transportMode = 'flight' } = options;

  const profile = CLIMATE_DEST_MAP[dest.id] || {
    climate: 'warm',
    recommendedVibes: ['minimalist', 'vintage'],
    paletteKey: 'urbanBright',
    avoidColors: ['Trang phục quá bí nóng'],
    avoidNote: 'Chọn giày êm chân và trang phục dễ vận động phù hợp lịch trình di chuyển.'
  };

  const effectiveClimate = resolveEffectiveClimate(profile.climate, weatherMode, checkInDate);
  const activeVibe = vibe || profile.recommendedVibes[0] || 'minimalist';
  const palette = PALETTES[profile.paletteKey] || PALETTES.urbanBright;
  const formula = buildFormulas(audience, activeVibe, effectiveClimate, transportMode);
  const dayLookbook = buildDayByDayLookbook(dest, formula, palette, audience, activeVibe);
  const capsule = buildCapsuleWardrobe(days, effectiveClimate, audience, activeVibe);

  const audienceVibes = getVibesForAudience(audience);
  const vibeLabel = audienceVibes.find((v) => v.id === activeVibe)?.label || activeVibe;
  const audienceLabel = OUTFIT_AUDIENCES.find((a) => a.id === audience)?.label || audience;
  const pinterestQuery =
    audience === 'couple'
      ? `couple travel outfit ${activeVibe} ${dest.country === 'Việt Nam' ? dest.name : dest.country}`
      : `${audience === 'male' ? 'men' : 'women'} travel outfit ${activeVibe} ${effectiveClimate === 'beach' ? 'beach resort' : effectiveClimate === 'cool' || effectiveClimate === 'cold' ? 'autumn winter' : 'city'}`;

  const suggestedPackingItems = [
    `[Phối đồ ${vibeLabel}] ${formula.top}`,
    `[Quần/Váy] ${formula.bottom}`,
    `[Khoác & Giày] ${formula.outer} • ${formula.shoes}`,
    `[Phụ kiện] ${formula.accessories}`
  ];

  return {
    climate: effectiveClimate,
    weatherMode,
    recommendedVibes: profile.recommendedVibes,
    activeVibe,
    vibeLabel,
    audienceVibes,
    audience,
    audienceLabel,
    palette,
    avoidColors: profile.avoidColors || [],
    avoidNote: profile.avoidNote || '',
    formula: { ...formula, suggestedPackingItems },
    dayLookbook,
    capsule,
    pinterestUrl: `https://www.pinterest.com/search/pins/?q=${encodeURIComponent(pinterestQuery)}`,
    shopeeUrl: `https://shopee.vn/search?keyword=${encodeURIComponent(`outfit du lịch ${vibeLabel} ${audience === 'male' ? 'nam' : audience === 'couple' ? 'đồ đôi' : 'nữ'}`)}`
  };
}
