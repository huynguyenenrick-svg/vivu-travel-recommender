// Trình Phối Đồ Du Lịch Theo Gu (Travel Outfit Stylist)
// Tự động kết hợp: Đối tượng (Nữ / Nam / Đồ đôi) + Gu thời trang (6 vibes) + Khí hậu & Bối cảnh 25 điểm đến

export const OUTFIT_AUDIENCES = [
  { id: 'female', label: 'Nữ', icon: '👩' },
  { id: 'male', label: 'Nam', icon: '👨' },
  { id: 'couple', label: 'Đồ đôi (Couple)', icon: '💑' }
];

export const OUTFIT_VIBES = [
  { id: 'vintage', label: 'Nàng thơ / Vintage', icon: '🎞️', short: 'Nhẹ nhàng, hoài cổ, thơ mộng' },
  { id: 'minimalist', label: 'Minimalist / Hàn Quốc', icon: '🤍', short: 'Tối giản, thanh thoát, tinh tế' },
  { id: 'resort', label: 'Biển Resort / Phóng khoáng', icon: '🌴', short: 'Bay bổng, thoáng mát, nổi bật' },
  { id: 'streetwear', label: 'Streetwear / Cá tính', icon: '🧢', short: 'Năng động, trẻ trung, chất lừ' },
  { id: 'outdoor', label: 'Outdoor / Phượt chất', icon: '🥾', short: 'Gorpcore, gọn nhẹ, bền bỉ' },
  { id: 'oldmoney', label: 'Old Money / Sang trọng', icon: '👑', short: 'Lịch lãm, cổ điển, sang chảnh' }
];

const CLIMATE_DEST_MAP = {
  // Núi cao / Se lạnh
  'da-lat': { climate: 'cool', recommendedVibes: ['vintage', 'minimalist'], paletteKey: 'pineMist' },
  'sa-pa': { climate: 'cool', recommendedVibes: ['outdoor', 'vintage'], paletteKey: 'mountainCloud' },
  'ha-giang': { climate: 'cool', recommendedVibes: ['outdoor', 'streetwear'], paletteKey: 'mountainCloud' },
  'moc-chau': { climate: 'cool', recommendedVibes: ['vintage', 'minimalist'], paletteKey: 'pineMist' },
  'cao-bang': { climate: 'cool', recommendedVibes: ['outdoor', 'vintage'], paletteKey: 'emeraldBay' },
  'ta-xua-mu-cang-chai': { climate: 'cool', recommendedVibes: ['outdoor', 'vintage'], paletteKey: 'mountainCloud' },
  'mang-den': { climate: 'cool', recommendedVibes: ['vintage', 'minimalist'], paletteKey: 'pineMist' },
  'buon-ma-thuot': { climate: 'warm', recommendedVibes: ['outdoor', 'streetwear'], paletteKey: 'baliEarth' },
  'phong-nha': { climate: 'warm', recommendedVibes: ['outdoor', 'resort'], paletteKey: 'emeraldBay' },
  'vinh-hy-ninh-thuan': { climate: 'beach', recommendedVibes: ['resort', 'streetwear'], paletteKey: 'tropicalOcean' },
  'can-tho-mien-tay': { climate: 'warm', recommendedVibes: ['vintage', 'minimalist'], paletteKey: 'heritageGold' },
  'truong-gia-gioi-phuong-hoang': { climate: 'cool', recommendedVibes: ['vintage', 'outdoor'], paletteKey: 'ancientRed' },
  'switzerland': { climate: 'cold', recommendedVibes: ['oldmoney', 'outdoor'], paletteKey: 'alpineSnow' },

  // Biển đảo nhiệt đới
  'phu-quoc': { climate: 'beach', recommendedVibes: ['resort', 'oldmoney'], paletteKey: 'tropicalOcean' },
  'nha-trang': { climate: 'beach', recommendedVibes: ['resort', 'streetwear'], paletteKey: 'tropicalOcean' },
  'quy-nhon-phu-yen': { climate: 'beach', recommendedVibes: ['resort', 'vintage'], paletteKey: 'tropicalOcean' },
  'mui-ne': { climate: 'beach', recommendedVibes: ['resort', 'streetwear'], paletteKey: 'desertSand' },
  'con-dao': { climate: 'beach', recommendedVibes: ['resort', 'minimalist'], paletteKey: 'tropicalOcean' },
  'da-nang': { climate: 'beach', recommendedVibes: ['resort', 'minimalist'], paletteKey: 'tropicalOcean' },
  'ha-long-cat-ba': { climate: 'beach', recommendedVibes: ['oldmoney', 'resort'], paletteKey: 'emeraldBay' },
  'bali': { climate: 'beach', recommendedVibes: ['resort', 'vintage'], paletteKey: 'baliEarth' },

  // Phố cổ & Di sản nắng ấm
  'hoi-an': { climate: 'warm', recommendedVibes: ['vintage', 'resort'], paletteKey: 'heritageGold' },
  'hue': { climate: 'warm', recommendedVibes: ['vintage', 'oldmoney'], paletteKey: 'heritageGold' },
  'ninh-binh': { climate: 'warm', recommendedVibes: ['vintage', 'minimalist'], paletteKey: 'emeraldBay' },
  'bangkok-chiang-mai': { climate: 'warm', recommendedVibes: ['streetwear', 'minimalist'], paletteKey: 'urbanBright' },
  'singapore': { climate: 'warm', recommendedVibes: ['minimalist', 'streetwear'], paletteKey: 'urbanBright' },

  // Đô thị 4 mùa / Ôn đới
  'tokyo-kyoto': { climate: 'temperate', recommendedVibes: ['minimalist', 'streetwear'], paletteKey: 'eastAsiaChic' },
  'seoul-jeju': { climate: 'temperate', recommendedVibes: ['minimalist', 'streetwear'], paletteKey: 'eastAsiaChic' },
  'taipei-jiufen': { climate: 'temperate', recommendedVibes: ['minimalist', 'vintage'], paletteKey: 'ancientRed' },
  'beijing-shanghai': { climate: 'temperate', recommendedVibes: ['oldmoney', 'streetwear'], paletteKey: 'ancientRed' },
  'sydney-melbourne': { climate: 'temperate', recommendedVibes: ['oldmoney', 'minimalist'], paletteKey: 'euroChic' },
  'paris-nice': { climate: 'temperate', recommendedVibes: ['oldmoney', 'vintage'], paletteKey: 'euroChic' }
};

const PALETTES = {
  pineMist: {
    backdrop: 'Rừng thông xanh thẫm, sương mù trắng & đồi chè',
    photoTip: 'Ưu tiên tông ấm (kem, nâu caramel, đỏ rượu) để nổi bật rực rỡ trên nền xanh rừng thông và ánh sáng sương mù dịu.',
    swatches: [
      { name: 'Kem sữa', hex: '#F5EFE6' },
      { name: 'Nâu caramel', hex: '#9A6338' },
      { name: 'Đỏ rượu vang', hex: '#7F1D1D' },
      { name: 'Xanh rêu trầm', hex: '#3D5A4C' },
      { name: 'Be cát', hex: '#D8C3A5' }
    ]
  },
  mountainCloud: {
    backdrop: 'Đèo đá xám hùng vĩ, ruộng bậc thang & biển mây trắng',
    photoTip: 'Chọn áo khoác màu nổi có chiều sâu (cam đất, vàng mù tạt, đỏ gạch hoặc xanh rêu) để ăn hình giữa nền núi đá xám và mây trắng.',
    swatches: [
      { name: 'Cam đất', hex: '#C25934' },
      { name: 'Vàng mù tạt', hex: '#CA8A04' },
      { name: 'Xanh quân đội', hex: '#3F4F3E' },
      { name: 'Đen than', hex: '#1F2937' },
      { name: 'Trắng kem', hex: '#F3F0E6' }
    ]
  },
  tropicalOcean: {
    backdrop: 'Biển xanh ngọc, cát trắng & hoàng hôn cam rực',
    photoTip: 'Trắng tinh khôi, vàng bơ và đỏ san hô là "vũ khí" ăn ảnh số 1 dưới nắng biển; chất liệu linen/đũi bay nhẹ trong gió tạo hiệu ứng cực thơ.',
    swatches: [
      { name: 'Trắng tinh khôi', hex: '#FFFFFF' },
      { name: 'Vàng bơ', hex: '#FDE68A' },
      { name: 'Đỏ san hô', hex: '#F45B69' },
      { name: 'Xanh coban', hex: '#1D4ED8' },
      { name: 'Nâu cói', hex: '#C8A27A' }
    ]
  },
  desertSand: {
    backdrop: 'Đồi cát trắng Bàu Trắng, cát đỏ Mũi Né & bầu trời xanh gắt',
    photoTip: 'Tông trắng kem, đỏ đô, đen tuyền hoặc nâu đất boho tương phản siêu mạnh với nền cát vàng/trắng — chụp góc rộng cực kỳ điện ảnh.',
    swatches: [
      { name: 'Trắng ngà', hex: '#FAF8F5' },
      { name: 'Đỏ gạch', hex: '#B91C1C' },
      { name: 'Đen tuyền', hex: '#18181B' },
      { name: 'Nâu đất', hex: '#8C5A3C' },
      { name: 'Vàng đồng', hex: '#D97706' }
    ]
  },
  emeraldBay: {
    backdrop: 'Núi đá vôi xanh thẫm, mặt nước ngọc bích & du thuyền gỗ/trắng',
    photoTip: 'Phối trắng – be – xanh navy chuẩn "yacht aesthetic" sẽ nhìn vừa sang vừa sáng bừng trên boong tàu hoặc thuyền nan.',
    swatches: [
      { name: 'Trắng kem', hex: '#FBFBF9' },
      { name: 'Xanh Navy', hex: '#1E3A5F' },
      { name: 'Be linen', hex: '#DDD0BE' },
      { name: 'Xanh mint', hex: '#A7F3D0' },
      { name: 'Vàng champagne', hex: '#E6C79C' }
    ]
  },
  baliEarth: {
    backdrop: 'Ruộng bậc thang dừa xanh, đá núi lửa đen & villa gỗ nhiệt đới',
    photoTip: 'Tông đất nhiệt đới (nâu terracotta, trắng đũi, vàng nghệ, đen tối giản) hòa quyện hoàn hảo với kiến trúc tre gỗ và thác nước Bali.',
    swatches: [
      { name: 'Terracotta', hex: '#C85A32' },
      { name: 'Trắng đũi', hex: '#F7F4ED' },
      { name: 'Olive dịu', hex: '#6B7B54' },
      { name: 'Đen tối giản', hex: '#1C1917' },
      { name: 'Vàng nắng', hex: '#EAB308' }
    ]
  },
  heritageGold: {
    backdrop: 'Tường vàng phố cổ Hội An, đền đài Đại Nội Huế & đèn lồng rực rỡ',
    photoTip: 'Trên nền tường vàng cổ kính, chọn trắng ngà, đỏ son, xanh cổ vịt hoặc pastel dịu sẽ tôn da cực mạnh (tránh mặc vàng trùng màu tường).',
    swatches: [
      { name: 'Trắng ngà', hex: '#FAF5E8' },
      { name: 'Đỏ son', hex: '#B91C1C' },
      { name: 'Xanh cổ vịt', hex: '#0F766E' },
      { name: 'Hồng phấn cổ', hex: '#E8A5A5' },
      { name: 'Tím khói', hex: '#6D28D9' }
    ]
  },
  urbanBright: {
    backdrop: 'Đô thị hiện đại, chùa vàng rực rỡ & phố chợ đêm nhiều màu sắc',
    photoTip: 'Trang phục gọn gàng tông sáng trung tính (trắng, xám nhạt, denim xanh, be) giúp bạn không bị "chìm" giữa phông nền đường phố nhiều biển hiệu.',
    swatches: [
      { name: 'Trắng sáng', hex: '#F9FAFB' },
      { name: 'Denim xanh', hex: '#3B82F6' },
      { name: 'Be sáng', hex: '#E5DCCB' },
      { name: 'Đen carbon', hex: '#18181B' },
      { name: 'Xám khói', hex: '#9CA3AF' }
    ]
  },
  eastAsiaChic: {
    backdrop: 'Phố đèn neon Tokyo/Seoul, cổng Torii đỏ, hoa anh đào & lá vàng',
    photoTip: 'Tông trung tính Hàn – Nhật (kem, xám tro, đen, nâu camel) phối layer gọn gàng sẽ cực ăn ảnh ở cả phố hiện đại lẫn đền cổ.',
    swatches: [
      { name: 'Đen tối giản', hex: '#18181B' },
      { name: 'Xám tro', hex: '#71717A' },
      { name: 'Nâu Camel', hex: '#B8895A' },
      { name: 'Trắng sữa', hex: '#F4F1EA' },
      { name: 'Xanh Navy', hex: '#1E3A8A' }
    ]
  },
  ancientRed: {
    backdrop: 'Cổ trấn đèn lồng đỏ, mái ngói đen & núi sương mù',
    photoTip: 'Trắng tinh, đỏ thẫm hoặc đen phối phụ kiện bạc/ngọc mang khí chất cổ trang hiện đại, cực kỳ nổi bật dưới ánh đèn lồng ban đêm.',
    swatches: [
      { name: 'Trắng sương', hex: '#F8FAFC' },
      { name: 'Đỏ chu sa', hex: '#991B1B' },
      { name: 'Đen mực', hex: '#171717' },
      { name: 'Xanh ngọc bích', hex: '#115E59' },
      { name: 'Vàng kim', hex: '#CA8A04' }
    ]
  },
  euroChic: {
    backdrop: 'Kiến trúc đá kem cổ điển Paris, bờ biển xanh & đại lộ châu Âu',
    photoTip: 'Phong cách Parisian/Old Money tối giản ít họa tiết: áo khoác dáng dài, sọc thủy thủ, tông be – đen – navy – đỏ môi luôn sang vượt thời gian.',
    swatches: [
      { name: 'Be Trench', hex: '#D6C2A5' },
      { name: 'Đen kinh điển', hex: '#111827' },
      { name: 'Xanh Navy', hex: '#1E293B' },
      { name: 'Trắng kem', hex: '#FAF8F5' },
      { name: 'Đỏ Bordeaux', hex: '#7F1D1D' }
    ]
  },
  alpineSnow: {
    backdrop: 'Núi tuyết trắng Alps, hồ băng xanh ngọc & nhà gỗ chalet Thụy Sĩ',
    photoTip: 'Giữa nền tuyết trắng và hồ xanh, áo khoác nâu lạc đà, đỏ đô, đen hoặc trắng kem tạo cảm giác vừa ấm áp vừa chuẩn tạp chí châu Âu.',
    swatches: [
      { name: 'Nâu Camel', hex: '#A47148' },
      { name: 'Trắng tuyết', hex: '#F8FAFC' },
      { name: 'Đỏ rượu', hex: '#881337' },
      { name: 'Xanh thông', hex: '#14532D' },
      { name: 'Đen tuyền', hex: '#0F172A' }
    ]
  }
};

// Outfit Formula Generator: Audience x Vibe x Climate
function buildFormulas(audience, vibe, climate) {
  const isCold = climate === 'cool' || climate === 'cold';
  const isBeach = climate === 'beach';
  const isTemperate = climate === 'temperate';

  const layerNote =
    climate === 'cold'
      ? 'Áo giữ nhiệt Heattech bên trong + Áo len cashmere + Áo khoác dạ/phao lông vũ'
      : isCold
      ? 'Áo thun/len mỏng bên trong + Cardigan len hoặc áo khoác gió nhẹ cho sáng & tối'
      : isTemperate
      ? 'Áo phông/sơ mi nhẹ + Blazer hoặc Trench coat mỏng dễ cởi khi trưa nắng'
      : 'Chất liệu thoáng khí (linen, cotton, lụa tơ tằm) chống nắng tốt';

  const db = {
    female: {
      vintage: {
        top: isCold
          ? 'Áo len cổ lọ kem + Áo khoác cardigan dệt thừng nâu/be hoặc gile len'
          : isBeach
          ? 'Đầm maxi hoa nhí tay bồng hoặc áo kiểu buộc nơ cổ vuông chất đũi'
          : 'Áo blouse cổ sen / sơ mi tay phồng chất cotton thô tông kem',
        bottom: isCold
          ? 'Chân váy midi xếp ly / chân váy dạ caro dài qua gối (kèm tất giữ ấm)'
          : 'Chân váy chữ A xếp ly bay nhẹ hoặc quần ống rộng cạp cao màu be',
        shoes: isCold ? 'Giày Mary Jane kèm tất trắng cao cổ hoặc boots da nâu cổ ngắn' : 'Giày búp bê Mary Jane / sandal quai mảnh đế bệt êm chân',
        accessories: 'Mũ nồi beret (trời lạnh) hoặc mũ cói rộng vành (trời nắng), túi cói/túi da nâu đeo chéo, khăn lụa buộc tóc'
      },
      minimalist: {
        top: isCold
          ? 'Áo thun dài tay ôm + Áo khoác dạ dáng lửng hoặc blazer màu xám/be'
          : 'Áo sơ mi oversize trắng/xanh nhạt khoác ngoài áo tank top rib ôm',
        bottom: 'Quần tây ống suông (wide-leg trousers) hoặc quần jeans xanh nhạt thẳng form',
        shoes: 'Sneaker trắng tối giản (Adidas Samba / New Balance 530) hoặc loafer da đen',
        accessories: 'Kính râm gọng mảnh, túi tote vải canvas/túi kẹp nách trơn, đồng hồ dây da mặt nhỏ'
      },
      resort: {
        top: isCold
          ? 'Áo len lỗ móc (crochet) khoác ngoài đầm 2 dây lụa kèm khăn choàng cashmere'
          : 'Đầm maxi hai dây hở lưng / set áo croptop linen + sơ mi đũi khoác hờ chống nắng',
        bottom: isBeach ? 'Quần đũi ống rộng lưng rút hoặc chân váy quấn sarong đi biển' : 'Quần culottes linen trắng kem mát mẻ',
        shoes: 'Dép sandal dây mảnh / dép da bản ngang đế bệt dễ đi cát & dạo resort',
        accessories: 'Mũ cói rộng vành, kính râm mắt mèo, khuyên tai vỏ sò/ngọc trai, túi lưới đan tay'
      },
      streetwear: {
        top: isCold
          ? 'Áo hoodie oversize / sweatshirt nỉ + Áo khoác bomber hoặc denim jacket'
          : 'Áo baby tee / áo thun graphic form rộng phối cùng sơ mi caro buộc ngang eo',
        bottom: 'Quần túi hộp (cargo pants) ống rộng hoặc chân váy denim ngắn + tất cao cổ',
        shoes: 'Giày sneaker chunky hầm hố hoặc boots đế dày chống mỏi khi đi bộ nhiều',
        accessories: 'Mũ lưỡi trai bóng chày, tai nghe chụp tai đeo cổ, túi đeo chéo nylon & kính râm bản vuông'
      },
      outdoor: {
        top: isCold
          ? 'Áo giữ nhiệt + Áo nỉ fleece + Áo khoác gió chống nước 2 lớp (Gorpcore jacket)'
          : 'Áo thun thể thao thấm hút nhanh + Áo khoác gió siêu nhẹ chống tia UV',
        bottom: 'Quần dù ống suông rút gấu hoặc quần legging/trekking co giãn 4 chiều',
        shoes: 'Giày chạy địa hình / sneaker bám đế tốt (Salomon / Hoka / giày thể thao đế răng cưa)',
        accessories: 'Mũ tai bèo (bucket hat) có dây rút, balo chống nước 20L, kính chống chói & bình nước cá nhân'
      },
      oldmoney: {
        top: isCold
          ? 'Áo len cashmere cổ tròn vắt vai + Trench coat màu camel hoặc blazer tweed'
          : 'Áo gile vest chiết eo (waistcoat) hoặc áo polo dệt kim cổ chữ V tinh tế',
        bottom: 'Quần âu xếp ly cạp cao tông trắng ngà/be hoặc chân váy lụa satin dài thướt tha',
        shoes: 'Giày loafer da lộn, slingback gót thấp 3cm hoặc sneaker da trắng tối giản',
        accessories: 'Khăn lụa họa tiết thắt cổ/túi, kính râm đồi mồi, bông tai vàng bản nhỏ & túi da form cứng'
      }
    },
    male: {
      vintage: {
        top: isCold
          ? 'Áo sơ mi kẻ sọc / áo len gile cổ V + Áo khoác kaki nhung tăm (corduroy jacket)'
          : 'Áo sơ mi cổ Cuba (Camp collar) vải đũi màu kem/nâu đất hoặc áo polo dệt kim',
        bottom: 'Quần kaki ống đứng xếp ly màu nâu nhạt/xanh rêu hoặc quần jeans xanh cổ điển',
        shoes: 'Giày loafer da nâu, Clarks Wallabee hoặc sneaker cổ điển (Vans/Converse màu kem)',
        accessories: 'Đồng hồ mặt tròn dây da, túi đeo chéo vải canvas, mũ beret/lưỡi trai vải nhung & máy ảnh film'
      },
      minimalist: {
        top: isCold
          ? 'Áo thun trơn dày + Áo khoác cardigan len / áo khoác Harrington màu đen hoặc xám'
          : 'Áo thun cổ tròn form boxy (trắng/đen/xám) hoặc sơ mi Oxford cộc tay trơn',
        bottom: 'Quần tây ống suông nhẹ hoặc quần jeans ống đứng tối giản không rách',
        shoes: 'Sneaker trắng tối giản hoặc giày Derby đế thấp êm chân',
        accessories: 'Kính râm gọng đen cổ điển, túi đeo chéo da nhỏ gọn & đồng hồ mặt tối giản'
      },
      resort: {
        top: isCold
          ? 'Áo sơ mi linen dài tay xắn tay áo + Áo len mỏng khoác vắt ngang vai'
          : 'Áo sơ mi linen cổ trụ / cổ Cuba màu trắng, xanh pastel hoặc sọc dọc thoáng mát',
        bottom: 'Quần short đũi trên gối màu be/navy (ban ngày) & quần dài linen ống suông (buổi tối)',
        shoes: 'Sandal da quai ngang (Birkenstock style) hoặc giày lười vải espadrilles',
        accessories: 'Kính râm polarized chống chói biển, vòng tay hạt gỗ/dây dù & túi tote vải'
      },
      streetwear: {
        top: isCold
          ? 'Áo hoodie form rộng + Áo khoác bomber / varsity jacket hoặc denim wash bụi'
          : 'Áo thun oversize in họa tiết sau lưng hoặc áo bóng đá retro (Blokecore)',
        bottom: 'Quần cargo nhiều túi, quần jeans ống rộng (baggy) hoặc quần short jorts qua gối',
        shoes: 'Giày sneaker nổi bật (Jordan, Dunk, New Balance 9060) + tất cao cổ trắng',
        accessories: 'Mũ lưỡi trai / mũ beanie, dây chuyền bạc mảnh, túi đeo chéo crossbody'
      },
      outdoor: {
        top: isCold
          ? 'Áo giữ nhiệt + Lớp nỉ giữ ấm + Áo khoác gió chống thấm (shell jacket) màu rêu/đen/cam đất'
          : 'Áo thun thể thao dry-fit + Áo sơ mi túi hộp kỹ thuật chống nắng UV',
        bottom: 'Quần dù túi hộp (parachute/trekking pants) nhanh khô, có khóa kéo tiện dụng',
        shoes: 'Giày trail running / boots leo núi cổ thấp chống trượt',
        accessories: 'Mũ tai bèo chống nắng, đồng hồ thể thao, balo trợ lực gọn & kính mát thể thao'
      },
      oldmoney: {
        top: isCold
          ? 'Áo len cổ lọ mỏng + Áo khoác blazer dạ hoặc măng tô dáng dài màu camel/navy'
          : 'Áo polo dệt kim (knitted polo) hoặc sơ mi linen cao cấp cài nút gọn gàng',
        bottom: 'Quần âu xếp ly (gurkha pants) màu trắng kem, be hoặc xám lông chuột',
        shoes: 'Giày Penny Loafer da lộn hoặc sneaker da trắng tối giản',
        accessories: 'Thắt lưng da đồng màu giày, kính râm gọng đồi mồi, đồng hồ dây kim loại/da'
      }
    },
    couple: {
      vintage: {
        top: isCold
          ? 'Nàng: Váy dài + Cardigan kem • Chàng: Sơ mi trắng + Gile len nâu đất (phối chéo tông Kem – Nâu cực ăn ý!)'
          : 'Nàng: Đầm midi linen trắng ngà • Chàng: Sơ mi cổ Cuba màu nâu be đồng điệu chất vải đũi',
        bottom: 'Nàng: Chân váy xếp ly be • Chàng: Quần kaki ống đứng màu nâu/xanh rêu cùng bảng màu',
        shoes: 'Cả hai đi sneaker màu kem/trắng hoặc giày da nâu cổ điển đồng bộ vibe',
        accessories: 'Đeo chung tông túi vải/da nâu, đồng hồ dây da và 1 chiếc máy ảnh film làm đạo cụ chụp đôi'
      },
      minimalist: {
        top: isCold
          ? 'Công thức "Đảo màu" cực sang: Nàng khoác blazer be + áo trong đen • Chàng khoác đen/xám + áo trong trắng kem'
          : 'Nàng: Sơ mi oversize trắng + tank top • Chàng: Áo thun boxy xám/trắng + sơ mi khoác ngoài',
        bottom: 'Cùng diện quần ống suông tông xanh denim nhạt hoặc quần tây đen/be gọn gàng',
        shoes: 'Đi sneaker đôi tối giản (Adidas Samba, NB 530 hoặc sneaker trắng trơn)',
        accessories: 'Kính râm đôi gọng đen tối giản + túi tote/crossbody tông trung tính'
      },
      resort: {
        top: isCold
          ? 'Nàng: Váy lụa kem + khăn choàng len • Chàng: Sơ mi linen trắng + áo len vắt vai màu be'
          : 'Nàng: Váy maxi bay màu trắng/vàng bơ/san hô • Chàng: Sơ mi linen trắng hoặc xanh pastel mở 2 nút cổ',
        bottom: 'Nàng: Váy dài tung bay • Chàng: Quần short hoặc quần dài linen màu kem/trắng đồng bộ',
        shoes: 'Sandal da tông nâu bò hoặc trắng kem nhẹ nhàng đi dạo biển',
        accessories: 'Mũ cói rộng vành (nàng) + kính râm gọng đồi mồi đôi — chụp ảnh hoàng hôn biển cực tình!'
      },
      streetwear: {
        top: isCold
          ? 'Cùng diện áo khoác bomber/denim hoặc hoodie khác màu nhưng chung bảng màu (đen – xám – xanh)'
          : 'Áo thun oversize đồng form tông đen/trắng/xanh rêu phối layer năng động',
        bottom: 'Quần baggy jeans hoặc quần cargo túi hộp tạo dáng chụp ảnh phố đêm cực ngầu',
        shoes: 'Sneaker đôi hầm hố êm chân đi bộ cả ngày không đau',
        accessories: 'Mũ lưỡi trai đôi, tai nghe chụp tai & túi đeo chéo nylon tone-sur-tone'
      },
      outdoor: {
        top: isCold
          ? 'Áo khoác gió Gorpcore đôi phối màu tương phản (VD: Nàng kem/cam đất – Chàng rêu/đen)'
          : 'Áo thun nhanh khô + Áo khoác chống nắng thể thao đồng bộ sắc độ đất/rêu',
        bottom: 'Quần dù ống rộng hoặc quần trekking tối màu chống bám bẩn đường đèo',
        shoes: 'Giày chạy địa hình / sneaker đế bám tốt đồng bộ',
        accessories: 'Mũ tai bèo đôi, kính râm thể thao & balo gọn nhẹ'
      },
      oldmoney: {
        top: isCold
          ? 'Nàng: Trench coat camel + váy len trắng • Chàng: Áo cổ lọ đen + blazer/măng tô cùng tông camel hoặc navy'
          : 'Nàng: Set gile vest trắng kem • Chàng: Áo polo dệt kim màu navy/be thanh lịch',
        bottom: 'Quần âu xếp ly cạp cao trắng kem/xám tôn dáng chuẩn phong cách châu Âu',
        shoes: 'Giày loafer da lộn hoặc giày da tối giản đồng bộ',
        accessories: 'Kính râm đồi mồi đôi, đồng hồ cổ điển và khăn lụa tạo điểm nhấn sang trọng'
      }
    }
  };

  const chosen = db[audience]?.[vibe] || db.female.minimalist;

  // 3 contextual outfit scenarios for the destination
  const scenarios = [
    {
      slot: '🌅 Sáng — Tham quan & Check-in điểm nhấn',
      outfit: isCold
        ? `${chosen.top} + ${chosen.shoes}. Mặc nhiều lớp mỏng để trưa hửng nắng dễ cởi áo khoác.`
        : `${chosen.top} phối cùng ${chosen.bottom}, ưu tiên giày êm (${chosen.shoes}) để di chuyển thoải mái.`
    },
    {
      slot: '🌇 Chiều — Cà phê / Săn hoàng hôn',
      outfit: isBeach
        ? `Thay đồ sáng màu nổi bật dưới ánh nắng vàng chiều, thêm ${chosen.accessories} để chụp ảnh ngược nắng siêu ảo.`
        : `Tận dụng ánh sáng vàng chiều để khoe trọn bảng màu gợi ý, kết hợp ${chosen.accessories} làm điểm nhấn.`
    },
    {
      slot: '🌙 Tối — Ăn tối / Dạo chợ đêm',
      outfit: isCold
        ? `Khoác thêm lớp giữ ấm chắn gió hoặc khăn choàng vì nhiệt độ tối giảm mạnh, chọn đồ gọn gàng tiện ăn lẩu/đồ nướng.`
        : `Chuyển sang phong cách thoải mái, gọn nhẹ để tự do oanh tạc chợ đêm & phố ẩm thực mà không vướng víu.`
    }
  ];

  // Actionable items to add directly to Packing Checklist
  const suggestedPackingItems = [
    `[Phối đồ ${OUTFIT_VIBES.find((v) => v.id === vibe)?.label}] ${chosen.top}`,
    `[Phối đồ] ${chosen.bottom}`,
    `[Giày & Phụ kiện] ${chosen.shoes} • ${chosen.accessories}`
  ];

  return {
    layerNote,
    ...chosen,
    scenarios,
    suggestedPackingItems
  };
}

export function getOutfitRecommendation(dest, audience = 'female', vibe = null) {
  const profile = CLIMATE_DEST_MAP[dest.id] || {
    climate: 'warm',
    recommendedVibes: ['minimalist', 'vintage'],
    paletteKey: 'urbanBright'
  };

  const activeVibe = vibe || profile.recommendedVibes[0] || 'minimalist';
  const palette = PALETTES[profile.paletteKey] || PALETTES.urbanBright;
  const formula = buildFormulas(audience, activeVibe, profile.climate);

  const vibeLabel = OUTFIT_VIBES.find((v) => v.id === activeVibe)?.label || activeVibe;
  const audienceLabel = OUTFIT_AUDIENCES.find((a) => a.id === audience)?.label || audience;
  const pinterestQuery =
    audience === 'couple'
      ? `couple travel outfit ${activeVibe} ${dest.country === 'Việt Nam' ? dest.name : dest.country}`
      : `${audience === 'male' ? 'men' : 'women'} travel outfit ${activeVibe} ${profile.climate === 'beach' ? 'beach resort' : profile.climate === 'cool' || profile.climate === 'cold' ? 'autumn winter' : 'city'}`;

  return {
    climate: profile.climate,
    recommendedVibes: profile.recommendedVibes,
    activeVibe,
    vibeLabel,
    audience,
    audienceLabel,
    palette,
    formula,
    pinterestUrl: `https://www.pinterest.com/search/pins/?q=${encodeURIComponent(pinterestQuery)}`,
    shopeeUrl: `https://shopee.vn/search?keyword=${encodeURIComponent(`outfit du lịch ${vibeLabel} ${audience === 'male' ? 'nam' : audience === 'couple' ? 'đồ đôi' : 'nữ'}`)}`
  };
}
