// Bilingual Internationalization Module (Vietnamese <-> English) for ViVu

const STORAGE_KEY = 'vivu_lang_v1';

let currentLang = (() => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'en' ? 'en' : 'vi';
  } catch {
    return 'vi';
  }
})();

export function getLang() {
  return currentLang;
}

export function isEn() {
  return currentLang === 'en';
}

export function setLang(lang) {
  currentLang = lang === 'en' ? 'en' : 'vi';
  try {
    localStorage.setItem(STORAGE_KEY, currentLang);
  } catch {
    // ignore storage errors
  }
  document.documentElement.lang = currentLang;
  return currentLang;
}

export function toggleLang() {
  return setLang(currentLang === 'vi' ? 'en' : 'vi');
}

// Ergonomic inline bilingual helper
export function tx(viText, enText) {
  return currentLang === 'en' ? enText : viText;
}

export const EN_STYLE_LABELS = {
  beach: { label: 'Beach & Islands', icon: '🏖️' },
  mountain: { label: 'Mountains', icon: '🏔️' },
  culture: { label: 'Culture & Heritage', icon: '🏛️' },
  food: { label: 'Foodie', icon: '🍜' },
  adventure: { label: 'Adventure', icon: '🧭' },
  relax: { label: 'Relax & Wellness', icon: '🌿' },
  city: { label: 'City & Shopping', icon: '🏙️' }
};

export const EN_SEASON_LABELS = {
  spring: { label: 'Spring (Jan–Mar)', icon: '🌸' },
  summer: { label: 'Summer (Apr–Jun)', icon: '☀️' },
  autumn: { label: 'Autumn (Jul–Sep)', icon: '🍂' },
  winter: { label: 'Winter (Oct–Dec)', icon: '❄️' }
};

export const EN_COMPANION_LABELS = {
  solo: { label: 'Solo', icon: '🎒' },
  couple: { label: 'Couple', icon: '💑' },
  friends: { label: 'Friends', icon: '👯' },
  family: { label: 'Family', icon: '👨‍👩‍👧‍👦' }
};

export const EN_BUDGET_LABELS = {
  budget: { label: 'Budget (< 5M VND)', short: 'Budget' },
  mid: { label: 'Mid-range (5–15M)', short: 'Mid-range' },
  luxury: { label: 'Luxury (> 15M)', short: 'Luxury' }
};

export const EN_MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const EN_ORIGIN_LABELS = {
  hcm: 'Ho Chi Minh City',
  hn: 'Hanoi',
  dn: 'Da Nang'
};

export const EN_COUNTRY_MAP = {
  'Việt Nam': 'Vietnam',
  'Thái Lan': 'Thailand',
  Singapore: 'Singapore',
  Indonesia: 'Indonesia',
  'Đài Loan': 'Taiwan',
  'Trung Quốc': 'China',
  'Nhật Bản': 'Japan',
  'Hàn Quốc': 'South Korea',
  'Úc': 'Australia',
  'Pháp': 'France',
  'Thụy Sĩ': 'Switzerland'
};

export const EN_TRANSPORT_LABELS = {
  flight: 'Flight',
  'flight-saver': 'Budget Flight',
  bus: 'Sleeper Bus / Limousine',
  train: 'Train',
  car: 'Self-Drive Car',
  motorbike: 'Motorbike Roadtrip',
  ferry: 'High-Speed Ferry'
};

export const DEST_EN_META = {
  'ha-giang': {
    name: 'Ha Giang Loop',
    tagline: 'Dramatic karst passes, Ma Pi Leng cliffs & emerald Nho Que River canyons.',
    bestTime: 'Sep – Nov & Feb – Apr'
  },
  'sa-pa': {
    name: 'Sa Pa',
    tagline: 'Misty terraced valleys, Fansipan peak & vibrant Highland ethnic culture.',
    bestTime: 'Sep – Nov & Mar – May'
  },
  'ha-long-cat-ba': {
    name: 'Ha Long Bay – Cat Ba',
    tagline: 'UNESCO emerald bay with thousands of limestone karsts & luxury overnight cruises.',
    bestTime: 'Mar – May & Sep – Nov'
  },
  'ninh-binh': {
    name: 'Ninh Binh',
    tagline: 'Halong Bay on land — rowing through Trang An caves & Hang Mua dragon peak.',
    bestTime: 'Feb – May & Sep – Nov'
  },
  'moc-chau': {
    name: 'Moc Chau Plateau',
    tagline: 'Rolling green tea hills, white plum blossoms & cool highland pine forests.',
    bestTime: 'Jan – Mar & Oct – Dec'
  },
  'cao-bang': {
    name: 'Cao Bang – Ban Gioc',
    tagline: 'Majestic Ban Gioc Waterfall, turquoise Angel Eye Mountain & Pac Bo heritage.',
    bestTime: 'Sep – Nov & Mar – May'
  },
  'ta-xua-mu-cang-chai': {
    name: 'Ta Xua – Mu Cang Chai',
    tagline: 'Sea of clouds on Dinosaur Spine & golden rice terraces across Khau Pha Pass.',
    bestTime: 'Sep – Oct & Nov – Mar'
  },
  'phong-nha': {
    name: 'Phong Nha – Quang Binh',
    tagline: 'Kingdom of giant caves, turquoise Chay River & wild UNESCO karst jungle.',
    bestTime: 'Mar – Aug'
  },
  hue: {
    name: 'Hue Imperial City',
    tagline: 'Timeless royal citadel, Perfume River pagodas & refined imperial street cuisine.',
    bestTime: 'Jan – Apr & Sep – Nov'
  },
  'da-nang': {
    name: 'Da Nang',
    tagline: 'Golden Bridge Ba Na Hills, My Khe Beach & Vietnam’s most livable coastal city.',
    bestTime: 'Feb – Aug'
  },
  'hoi-an': {
    name: 'Hoi An – Cham Islands',
    tagline: 'Lantern-lit UNESCO ancient town, riverside cafes & crystal-clear snorkeling.',
    bestTime: 'Feb – Aug'
  },
  'quy-nhon-phu-yen': {
    name: 'Quy Nhon – Phu Yen',
    tagline: 'Untouched Ky Co turquoise coves, Eo Gio coastal cliffs & basalt Ganh Da Dia.',
    bestTime: 'Mar – Sep'
  },
  'mang-den': {
    name: 'Mang Den Highlands',
    tagline: 'Peaceful pine forest town with cool mountain mist, waterfalls & slow living.',
    bestTime: 'Oct – Apr'
  },
  'buon-ma-thuot': {
    name: 'Buon Ma Thuot – Gia Lai',
    tagline: 'Vietnam’s coffee capital, thunderous Dray Nur Falls & Central Highlands culture.',
    bestTime: 'Nov – Apr'
  },
  'nha-trang': {
    name: 'Nha Trang',
    tagline: 'Sun-drenched coral islands, VinWonders cable car & vibrant beachfront nightlife.',
    bestTime: 'Jan – Aug'
  },
  'vinh-hy-ninh-thuan': {
    name: 'Vinh Hy – Ninh Thuan',
    tagline: 'Scenic DT702 coastal highway, Hang Rai coral reefs & sun-baked vineyards.',
    bestTime: 'Feb – Aug'
  },
  'da-lat': {
    name: 'Da Lat',
    tagline: 'Cool misty pine city of aesthetic cafes, cloud hunting & flower valleys.',
    bestTime: 'Nov – Apr'
  },
  'mui-ne': {
    name: 'Mui Ne – Phan Thiet',
    tagline: 'Sahara-like white sand dunes, jeep sunrise tours & fresh coastal seafood.',
    bestTime: 'Nov – Apr'
  },
  'can-tho-mien-tay': {
    name: 'Can Tho – Mekong Delta',
    tagline: 'Cai Rang floating market at dawn, lush fruit orchards & serene river canals.',
    bestTime: 'Nov – Apr'
  },
  'phu-quoc': {
    name: 'Phu Quoc Island',
    tagline: 'Powder-white Sao & Kem beaches, Hon Thom sea cable car & glowing sunsets.',
    bestTime: 'Nov – Apr'
  },
  'con-dao': {
    name: 'Con Dao Islands',
    tagline: 'Pristine national park beaches, sea turtle sanctuaries & moving heritage.',
    bestTime: 'Mar – Sep'
  },
  'bangkok-chiang-mai': {
    name: 'Bangkok – Chiang Mai',
    tagline: 'Golden temples, lively night markets, Michelin street food & misty northern hills.',
    bestTime: 'Nov – Feb'
  },
  singapore: {
    name: 'Singapore',
    tagline: 'Futuristic Gardens by the Bay, Jewel waterfall, Sentosa & world-class hawker food.',
    bestTime: 'Year-round (best Feb – Aug)'
  },
  bali: {
    name: 'Bali – Nusa Penida',
    tagline: 'Ubud jungle swings, dramatic Kelingking cliffs, beach clubs & spiritual temples.',
    bestTime: 'Apr – Oct'
  },
  'taipei-jiufen': {
    name: 'Taipei – Jiufen',
    tagline: 'Spirited Away lantern tea houses, Taipei 101, bubble tea & sizzling night markets.',
    bestTime: 'Oct – Apr'
  },
  'truong-gia-gioi-phuong-hoang': {
    name: 'Zhangjiajie – Fenghuang',
    tagline: 'Avatar floating sandstone pillars, glass bridges & lantern-lit riverside ancient town.',
    bestTime: 'Apr – Jun & Sep – Nov'
  },
  'tokyo-kyoto': {
    name: 'Tokyo – Mt. Fuji – Kyoto',
    tagline: 'Neon Shibuya, iconic Mt. Fuji views, Shinkansen bullet trains & timeless shrines.',
    bestTime: 'Mar – May & Oct – Nov'
  },
  'seoul-jeju': {
    name: 'Seoul – Jeju Island',
    tagline: 'Trendy Seongsu cafes, historic Gyeongbokgung palaces & volcanic coastal Jeju.',
    bestTime: 'Mar – May & Sep – Nov'
  },
  'beijing-shanghai': {
    name: 'Beijing – Shanghai',
    tagline: 'The Great Wall & Forbidden City paired with futuristic Bund skyline.',
    bestTime: 'Apr – May & Sep – Oct'
  },
  'sydney-melbourne': {
    name: 'Sydney – Melbourne',
    tagline: 'Sydney Opera House harbor, Great Ocean Road & vibrant laneway coffee culture.',
    bestTime: 'Sep – Nov & Mar – May'
  },
  'paris-nice': {
    name: 'Paris – Nice',
    tagline: 'Romantic Eiffel Tower avenues, Louvre art & sun-soaked French Riviera coastline.',
    bestTime: 'Apr – Jun & Sep – Oct'
  },
  switzerland: {
    name: 'Switzerland: Lucerne – Interlaken – Zermatt',
    tagline: 'Fairytale Lauterbrunnen waterfalls, panoramic alpine trains & Matterhorn peaks.',
    bestTime: 'Jun – Sep & Dec – Feb'
  }
};

export const PRESET_EN_META = {
  'mien-trung-di-san': {
    title: 'Central Vietnam Heritage',
    badge: '🔥 #1 in Vietnam',
    tagline: 'My Khe Beach → Hoi An Lanterns → Hai Van Pass to Hue Imperial City'
  },
  'len-rung-xuong-bien': {
    title: 'Highlands to Coast',
    badge: '🌲🌊 South Classic',
    tagline: 'Cloud hunting in Da Lat → Scenic Khanh Le Pass down to Nha Trang beaches'
  },
  'ky-quan-mien-bac': {
    title: 'Northern Wonders',
    badge: '⛰️⛵ 4D3N Compact',
    tagline: 'Trang An & Hang Mua in Ninh Binh → Ha Long Bay & Cat Ba cruise'
  },
  'duyen-hai-nang-gio': {
    title: 'Sunny Coastline Trail',
    badge: '🏜️🏖️ Beach Escape',
    tagline: 'Mui Ne White Sand Dunes → Turquoise Ky Co & Ganh Da Dia cliffs'
  },
  'san-may-tay-dong-bac': {
    title: 'North Cloud-Hunting Loop',
    badge: '🏔️ Rider Favorite',
    tagline: 'Fansipan Peak Sa Pa → Ma Pi Leng Pass & Nho Que River Ha Giang'
  },
  'dong-bac-hung-vi': {
    title: 'Epic Northeast Frontier',
    badge: '🌊⛰️ Top Roadtrip',
    tagline: 'Ha Giang Karst Loop → Me Pia 14-Tier Pass → Ban Gioc Waterfall Cao Bang'
  },
  'tay-bac-tu-dai-dinh-deo': {
    title: 'Northwest Four Great Passes',
    badge: '☁️🌾 Clouds & Gold',
    tagline: 'Moc Chau Tea Hills → Ta Xua & Khau Pha Pass → Fansipan Sa Pa'
  },
  'dai-ngan-tay-nguyen': {
    title: 'Central Highlands Odyssey',
    badge: '🌲☕ Pine & Coffee',
    tagline: 'Da Lat Flowers → Buon Ma Thuot Coffee Capital → Mang Den Pine Forests'
  },
  'di-san-bac-trung-bo': {
    title: 'Caves & Heritage Trail',
    badge: '🦇🏯 Cross-Central',
    tagline: 'Phong Nha Caves → Hue Citadel → Hai Van Pass → Da Nang & Hoi An'
  },
  'cung-bien-dep-nhat-vn': {
    title: 'Vietnam’s Best Coastal Road',
    badge: '🌊🏍️ DT702 Scenic',
    tagline: 'Nha Trang Bay → Vinh Hy Coral Cliffs → Mui Ne Sand Dunes'
  },
  'mien-tay-dao-ngoc': {
    title: 'Mekong Delta to Pearl Island',
    badge: '🚤🏝️ River & Sea',
    tagline: 'Can Tho Floating Market → High-speed ferry to Phu Quoc Island'
  },
  'bien-dao-do-thi-sea': {
    title: 'Singapore – Bali Escape',
    badge: '✈️ City & Island',
    tagline: 'Futuristic Gardens by the Bay → Ubud Jungle & Nusa Penida Beaches'
  },
  'dong-a-hai-quoc-gia': {
    title: 'Japan – Korea Dream Duo',
    badge: '🌸 East Asia Best',
    tagline: 'Tokyo – Mt. Fuji – Kyoto → Direct flight to Seoul & Jeju Island'
  },
  'giac-mo-chau-au': {
    title: 'France – Swiss Alps',
    badge: '🏔️ Luxury Europe',
    tagline: 'Romantic Paris & Riviera → Panoramic TGV train into Swiss Alps'
  }
};

export function localizeDest(dest, lang = currentLang) {
  if (!dest) return { name: '', country: '', tagline: '', bestTime: '' };
  if (lang !== 'en') {
    return {
      name: dest.name,
      country: dest.country,
      tagline: dest.tagline,
      bestTime: dest.bestTime
    };
  }
  const en = DEST_EN_META[dest.id];
  return {
    name: en?.name || dest.name,
    country: EN_COUNTRY_MAP[dest.country] || dest.country,
    tagline: en?.tagline || dest.tagline,
    bestTime: en?.bestTime || dest.bestTime
  };
}

export function localizePreset(preset, lang = currentLang) {
  if (lang !== 'en' || !PRESET_EN_META[preset.id]) return preset;
  return { ...preset, ...PRESET_EN_META[preset.id] };
}

export function localizeOriginName(originId, lang = currentLang) {
  if (lang === 'en') return EN_ORIGIN_LABELS[originId] || 'Ho Chi Minh City';
  return originId === 'hn' ? 'Hà Nội' : originId === 'dn' ? 'Đà Nẵng' : 'TP.HCM';
}

export function localizeTransportLabel(mode, fallbackVi = '', lang = currentLang) {
  if (lang !== 'en') return fallbackVi;
  return EN_TRANSPORT_LABELS[mode] || fallbackVi;
}

export function localizeWeatherLabel(viLabel, lang = currentLang) {
  if (lang !== 'en') return viLabel;
  const map = {
    'Trời quang nắng đẹp': 'Clear & sunny',
    'Ít mây, nắng nhẹ': 'Mostly clear',
    'Mây rải rác': 'Partly cloudy',
    'Nhiều mây': 'Overcast',
    'Có sương mù': 'Foggy',
    'Mưa phùn nhẹ': 'Light drizzle',
    'Mưa rào nhẹ': 'Light rain',
    'Mưa vừa': 'Moderate rain',
    'Mưa lớn': 'Heavy rain',
    'Có tuyết nhẹ': 'Light snow',
    'Mưa rào rải rác': 'Rain showers',
    'Có mưa dông': 'Thunderstorm'
  };
  return map[viLabel] || viLabel;
}

// Static DOM translations applied cleanly when toggling VI <-> EN
const STATIC_TEXT_MAP = [
  // Navbar
  { sel: '.nav-link[href="#multi-trip-section"]', vi: 'Ghép đa điểm', en: 'Multi-Stop' },
  { sel: '.nav-link[href="#live-map-section"]', vi: 'Bản đồ sống', en: 'Live Map' },
  { sel: '.nav-link[href="#quiz-section"]', vi: 'Bộ lọc', en: 'Filters' },
  { sel: '.nav-link[href="#explore-section"]', vi: '32 Điểm đến', en: '32 Places' },
  { sel: '#openTripNavBtn .btn-label', vi: 'Hành trình', en: 'My Trip' },
  { sel: '#openRouletteBtn .btn-label', vi: 'Đi đại đi!', en: 'Surprise!' },

  // Hero
  {
    sel: '.hero-glass-pill',
    html: true,
    vi: '<span class="live-pulse-dot"></span> 32 điểm đến khắp Việt Nam &amp; Quốc tế • 14 cung đa điểm • Lịch trình theo phương tiện',
    en: '<span class="live-pulse-dot"></span> 32 Vietnam &amp; World Destinations • 14 Multi-Stop Routes • Smart Transport Planner'
  },
  {
    sel: '.hero-cinema-title',
    html: true,
    vi: 'Mở khóa <span class="serif-accent">chuyến đi trong mơ</span>,<br />lên kế hoạch chuẩn từng giờ.',
    en: 'Unlock your <span class="serif-accent">dream journey</span>,<br />planned down to the hour.'
  },
  {
    sel: '.hero-cinema-sub',
    vi: 'Cẩm nang du lịch thực chiến với bản đồ tương tác 32 địa danh, trợ lý lên lịch trình 1 câu nói, phối đồ Flatlay theo gu & xuất ảnh vé hành trình PNG.',
    en: 'All-in-one smart travel planner with an interactive 32-pin map, 1-sentence AI trip builder, interactive Flatlay outfit studio & exportable PNG travel posters.'
  },
  {
    sel: '#aiPromptInput',
    attr: 'placeholder',
    vi: "Gõ 1 câu: VD '2 người từ TP.HCM đi Tây Nguyên 6 ngày 6tr bằng xe máy'...",
    en: "Try 1 sentence: e.g. '2 people from HCMC to Central Highlands 6 days 6M motorbike'..."
  },
  { sel: '.hero-ai-submit', vi: '🤖 Thiết kế ngay', en: '🤖 Build Trip' },
  { sel: '#heroMultiTripBtn', vi: '🗺️ Ghép hành trình đa điểm', en: '🗺️ Build Multi-Stop Trip' },
  { sel: '.hero-cta-row a[href="#explore-section"]', vi: '✨ Khám phá 32 điểm đến', en: '✨ Explore 32 Places' },
  { sel: '#heroRouletteBtn', vi: '🎲 Đi đại đi!', en: '🎲 Surprise Me!' },
  { sel: '.showcase-label', vi: '✨ Điểm đến đang hot — rê chuột đổi nền, bấm xem ngay', en: '✨ Trending spots — hover to preview, click to open guide' },

  // Mood strip
  { sel: '.mood-pill[data-mood="all"] span:last-child', vi: 'Tất cả (32)', en: 'All (32)' },
  { sel: '.mood-pill[data-mood="beach"] span:last-child', vi: 'Biển xanh cát trắng', en: 'Beaches & Islands' },
  { sel: '.mood-pill[data-mood="mountain"] span:last-child', vi: 'Săn mây & Núi cao', en: 'Clouds & Peaks' },
  { sel: '.mood-pill[data-mood="culture"] span:last-child', vi: 'Phố cổ & Di sản', en: 'Heritage & Old Town' },
  { sel: '.mood-pill[data-mood="food"] span:last-child', vi: 'Thiên đường ẩm thực', en: 'Foodie Heaven' },
  { sel: '.mood-pill[data-mood="city"] span:last-child', vi: 'Đô thị sôi động', en: 'Vibrant Cities' },
  { sel: '.mood-pill[data-mood="under5"] span:last-child', vi: 'Ngon – bổ – dưới 5 tr', en: 'Under 5M VND' },

  // Multi-trip showcase section
  { sel: '#multi-trip-section .section-eyebrow', vi: '🗺️ DU LỊCH LIÊN TUYẾN ĐA ĐIỂM KHẮP VIỆT NAM & QUỐC TẾ', en: '🗺️ MULTI-DESTINATION ROUTES ACROSS VIETNAM & WORLDWIDE' },
  { sel: '#multi-trip-section h2', html: true, vi: 'Đi một chuyến, <span class="serif-inline">trọn nhiều điểm đến</span>', en: 'One trip, <span class="serif-inline">multiple destinations</span>' },
  {
    sel: '#multi-trip-section .multi-trip-header p',
    html: true,
    vi: 'Chọn nhanh 1 trong <strong>14 cung đường kinh điển</strong> (Đông Bắc, Tây Bắc, Tây Nguyên, Miền Trung, Miền Tây &amp; Quốc tế) hoặc bấm <strong>🗺️</strong> trên bất kỳ thẻ nào để tự ghép tuyến riêng.',
    en: 'Pick from <strong>14 curated multi-stop routes</strong> across Vietnam &amp; abroad, or tap <strong>🗺️</strong> on any destination card to chain your own itinerary.'
  },
  { sel: '#openCustomBuilderBtn', vi: '✨ Tự ghép cung đường riêng', en: '✨ Custom Multi-Stop Builder' },
  { sel: '#presetZonePills [data-preset-zone="all"]', vi: '✨ Tất cả (14 cung)', en: '✨ All (14 routes)' },
  { sel: '#presetZonePills [data-preset-zone="north"]', vi: '🏔️ Đông – Tây Bắc (4)', en: '🏔️ Northern Loop (4)' },
  { sel: '#presetZonePills [data-preset-zone="highlands"]', vi: '🌲 Tây Nguyên (2)', en: '🌲 Highlands (2)' },
  { sel: '#presetZonePills [data-preset-zone="central"]', vi: '🏖️ Miền Trung & Biển (4)', en: '🏖️ Central & Coast (4)' },
  { sel: '#presetZonePills [data-preset-zone="south"]', vi: '🚤 Miền Tây – Đảo Ngọc (1)', en: '🚤 Mekong & Islands (1)' },
  { sel: '#presetZonePills [data-preset-zone="intl"]', vi: '✈️ Quốc tế (3)', en: '✈️ International (3)' },

  // Live map section
  { sel: '#live-map-section .section-eyebrow', vi: '🗺️ BẢN ĐỒ TƯƠNG TÁC TRỰC TIẾP • 32 GHIM ẢNH ĐỊA DANH', en: '🗺️ INTERACTIVE LIVE ROUTE MAP • 32 PHOTO PINS' },
  { sel: '#live-map-section h2', html: true, vi: 'Chạm ghim khám phá, <span class="serif-inline">vẽ tuyến phát sáng theo km</span>', en: 'Tap any pin to explore, <span class="serif-inline">trace glowing routes in km</span>' },
  { sel: '#live-map-section .live-map-header p', vi: 'Bấm vào bất kỳ ảnh địa danh nào để xem cẩm nang hoặc ghép ngay vào cung đường — tuyến đa điểm tự động vẽ đường nối kèm quãng đường thực tế.', en: 'Tap any destination pin to open its full guide or chain it into your trip — multi-stop routes automatically draw curved tracks with real distance.' },
  { sel: '#mapScopePills [data-map-scope="vietnam"]', vi: '🇻🇳 Toàn Việt Nam', en: '🇻🇳 All Vietnam' },
  { sel: '#mapScopePills [data-map-scope="north"]', vi: '🏔️ Miền Bắc', en: '🏔️ North VN' },
  { sel: '#mapScopePills [data-map-scope="highlands"]', vi: '🌲 Tây Nguyên', en: '🌲 Highlands' },
  { sel: '#mapScopePills [data-map-scope="world"]', vi: '🌏 Toàn cầu', en: '🌏 Worldwide' },

  // Filter / Quiz section
  { sel: '#quiz-section .quiz-header h2', vi: '🎯 Bộ lọc thông minh & Trần ngân sách', en: '🎯 Smart Filters & Budget Ceiling' },
  { sel: '#quiz-section .quiz-header p', vi: 'Tìm nhanh theo tên địa điểm, món ngon, hoặc tinh chỉnh bộ lọc để chấm điểm độ hợp gu (%).', en: 'Search by place or local dish, or customize filters to compute your personal % Match Score.' },
  { sel: '#searchInput', attr: 'placeholder', vi: 'Tìm Hạ Long, Côn Đảo, Phú Sĩ, lẩu gà...', en: 'Search Ha Long, Con Dao, Mt. Fuji, seafood...' },
  { sel: '#resetFiltersBtn', vi: '↺ Đặt lại', en: '↺ Reset' },
  { sel: '.origin-bar-left strong', vi: '📍 Bạn xuất phát từ đâu?', en: '📍 Where are you departing from?' },
  { sel: '.origin-bar-left span', vi: 'Giá vé, phương tiện & lịch trình tự động điều chỉnh theo nơi khởi hành', en: 'Fares, transport modes & Day 1 schedules auto-adapt to your departure city' },
  { sel: '#globalOriginPills [data-origin-city="hcm"]', vi: '🏙️ TP.HCM', en: '🏙️ Ho Chi Minh City' },
  { sel: '#globalOriginPills [data-origin-city="hn"]', vi: '🏛️ Hà Nội', en: '🏛️ Hanoi' },
  { sel: '#globalOriginPills [data-origin-city="dn"]', vi: '🌊 Đà Nẵng', en: '🌊 Da Nang' },

  // Filter chips
  { sel: '[data-filter="region"] [data-value="all"]', vi: '🌍 Tất cả (32)', en: '🌍 All (32)' },
  { sel: '[data-filter="region"] [data-value="vietnam"]', vi: '🇻🇳 Việt Nam (21)', en: '🇻🇳 Vietnam (21)' },
  { sel: '[data-filter="region"] [data-value="international"]', vi: '✈️ Quốc tế (11)', en: '✈️ International (11)' },
  { sel: '#budgetQuickChips [data-bpreset="70000000"]', vi: 'Mọi mức', en: 'Any budget' },
  { sel: '#budgetQuickChips [data-bpreset="5000000"]', vi: '≤ 5 tr', en: '≤ 5M' },
  { sel: '#budgetQuickChips [data-bpreset="10000000"]', vi: '≤ 10 tr', en: '≤ 10M' },
  { sel: '#budgetQuickChips [data-bpreset="20000000"]', vi: '≤ 20 tr', en: '≤ 20M' },
  { sel: '#budgetQuickChips [data-bpreset="35000000"]', vi: '≤ 35 tr', en: '≤ 35M' },
  { sel: '[data-filter="days"] [data-value="all"]', vi: 'Bất kỳ', en: 'Any' },
  { sel: '[data-filter="days"] [data-value="short"]', vi: '⚡ Ngắn (2–3 ngày)', en: '⚡ Short (2–3d)' },
  { sel: '[data-filter="days"] [data-value="medium"]', vi: '🗓️ Vừa (4–5 ngày)', en: '🗓️ Mid (4–5d)' },
  { sel: '[data-filter="days"] [data-value="long"]', vi: '🧳 Dài (6+ ngày)', en: '🧳 Long (6+d)' },
  { sel: '[data-filter="season"] [data-value="all"]', vi: 'Quanh năm', en: 'Year-round' },
  { sel: '[data-filter="season"] [data-value="spring"]', vi: '🌸 Xuân (T1–T3)', en: '🌸 Spring (Jan–Mar)' },
  { sel: '[data-filter="season"] [data-value="summer"]', vi: '☀️ Hè (T4–T6)', en: '☀️ Summer (Apr–Jun)' },
  { sel: '[data-filter="season"] [data-value="autumn"]', vi: '🍂 Thu (T7–T9)', en: '🍂 Autumn (Jul–Sep)' },
  { sel: '[data-filter="season"] [data-value="winter"]', vi: '❄️ Đông (T10–T12)', en: '❄️ Winter (Oct–Dec)' },
  { sel: '[data-filter="companion"] [data-value="all"]', vi: 'Ai cũng được', en: 'Anyone' },
  { sel: '[data-filter="companion"] [data-value="solo"]', vi: '🎒 Một mình', en: '🎒 Solo' },
  { sel: '[data-filter="companion"] [data-value="couple"]', vi: '💑 Cặp đôi', en: '💑 Couple' },
  { sel: '[data-filter="companion"] [data-value="friends"]', vi: '👯 Nhóm bạn', en: '👯 Friends' },
  { sel: '[data-filter="companion"] [data-value="family"]', vi: '👨‍👩‍👧‍👦 Gia đình', en: '👨‍👩‍👧‍👦 Family' },
  { sel: '[data-filter="styles"] [data-value="beach"]', vi: '🏖️ Biển đảo', en: '🏖️ Beaches' },
  { sel: '[data-filter="styles"] [data-value="mountain"]', vi: '🏔️ Núi rừng', en: '🏔️ Mountains' },
  { sel: '[data-filter="styles"] [data-value="culture"]', vi: '🏛️ Văn hóa & Di sản', en: '🏛️ Culture' },
  { sel: '[data-filter="styles"] [data-value="food"]', vi: '🍜 Ẩm thực', en: '🍜 Food' },
  { sel: '[data-filter="styles"] [data-value="adventure"]', vi: '🧭 Phượt & Khám phá', en: '🧭 Adventure' },
  { sel: '[data-filter="styles"] [data-value="relax"]', vi: '🌿 Nghỉ dưỡng', en: '🌿 Wellness' },
  { sel: '[data-filter="styles"] [data-value="city"]', vi: '🏙️ Đô thị', en: '🏙️ City' },
  { sel: '[data-filter="transportMode"] [data-value="all"]', vi: '🌐 Mọi phương tiện', en: '🌐 Any mode' },
  { sel: '[data-filter="transportMode"] [data-value="bus"]', vi: '🚌 Xe khách / Limousine', en: '🚌 Bus / Limousine' },
  { sel: '[data-filter="transportMode"] [data-value="train"]', vi: '🚂 Tàu hỏa', en: '🚂 Train' },
  { sel: '[data-filter="transportMode"] [data-value="car"]', vi: '🚗 Ô tô cá nhân tự lái', en: '🚗 Self-drive Car' },
  { sel: '[data-filter="transportMode"] [data-value="motorbike"]', vi: '🏍️ Xe máy phượt', en: '🏍️ Motorbike' },
  { sel: '[data-filter="transportMode"] [data-value="ferry"]', vi: '⛴️ Tàu cao tốc biển', en: '⛴️ Speed Ferry' },
  { sel: '[data-filter="transportMode"] [data-value="flight"]', vi: '✈️ Máy bay', en: '✈️ Flight' },
  { sel: '.active-filters-label', vi: 'Đang lọc:', en: 'Active:' },

  // Explore & Sort
  { sel: '#resultsTitle', html: true, vi: 'Bộ sưu tập <span class="serif-inline">điểm đến</span>', en: 'Curated <span class="serif-inline">destinations</span>' },
  { sel: '.sort-control label', vi: 'Sắp xếp:', en: 'Sort by:' },
  { sel: '#sortSelect option[value="match"]', vi: '✨ Hợp gu nhất', en: '✨ Best Match' },
  { sel: '#sortSelect option[value="cost-asc"]', vi: '💸 Chi phí: Thấp → Cao', en: '💸 Cost: Low → High' },
  { sel: '#sortSelect option[value="cost-desc"]', vi: '💎 Chi phí: Cao → Thấp', en: '💎 Cost: High → Low' },
  { sel: '#sortSelect option[value="rating"]', vi: '⭐ Đánh giá cao nhất', en: '⭐ Highest Rated' },
  { sel: '#emptyState h3', vi: 'Chưa có điểm đến nằm trong mức lọc hiện tại', en: 'No destinations match your current filters' },
  { sel: '#emptyState p', vi: 'Thử tăng trần ngân sách hoặc bỏ bớt từ khóa để khám phá toàn bộ 32 điểm đến chi tiết nhé!', en: 'Try raising the budget slider or clearing filters to explore all 32 destinations!' },
  { sel: '#emptyResetBtn', vi: '↺ Đặt lại tất cả bộ lọc', en: '↺ Reset all filters' },

  // Dock & Modals headers & Footer
  { sel: '#clearTripDockBtn', vi: 'Xóa', en: 'Clear' },
  { sel: '#openTripDockBtn', vi: '🗺️ Mở hành trình tổng →', en: '🗺️ Open Full Trip →' },
  { sel: '#clearCompareBtn', vi: 'Xóa hết', en: 'Clear all' },
  { sel: '#launchCompareBtn', vi: 'So sánh ngay', en: 'Compare Now' },
  { sel: '#tripBuilderTitle', vi: '🗺️ Trình Ghép Hành Trình Đa Điểm Đến', en: '🗺️ Multi-Destination Trip Studio' },
  { sel: '#tripBuilderModal .modal-header p', vi: 'Ghép 2–5 điểm đến • Tự tính chặng nối • Gộp lịch trình từng giờ & dự toán tổng', en: 'Chain 2–5 stops • Auto-calc transfers & stays • Unified hourly schedule & budget' },
  { sel: '#compareModalTitle', vi: '⚖️ Bảng so sánh chuyên sâu các điểm đến', en: '⚖️ Side-by-Side Destination Comparison' },
  { sel: '#rouletteTitle', vi: '🎲 Đi đại đi! — Vòng quay chốt kèo', en: '🎲 Surprise Me! — Destination Roulette' },
  { sel: '.roulette-desc', vi: 'Phân vân giữa 32 điểm đến? Chọn phạm vi rồi quay ngay — ViVu sẽ chốt giúp bạn kèm lịch trình chi tiết!', en: 'Can’t decide among 32 places? Pick a scope and spin — ViVu picks your next trip with a full itinerary!' },
  { sel: '#rouletteFilterGroup [data-rfilter="all"]', vi: '🌍 Tất cả (32)', en: '🌍 All (32)' },
  { sel: '#rouletteFilterGroup [data-rfilter="vietnam"]', vi: '🇻🇳 Chỉ Việt Nam', en: '🇻🇳 Vietnam Only' },
  { sel: '#rouletteFilterGroup [data-rfilter="international"]', vi: '✈️ Chỉ Quốc tế', en: '✈️ International' },
  { sel: '#rouletteFilterGroup [data-rfilter="budget"]', vi: '💸 Dưới 6 triệu', en: '💸 Under 6M VND' },
  { sel: '#spinRouletteBtn', vi: '🎲 Quay ngay!', en: '🎲 Spin Now!' },
  { sel: '#viewRouletteResultBtn', vi: 'Xem cẩm nang & lịch trình →', en: 'Open Full Guide & Plan →' },
  { sel: '#posterModalTitle', vi: '🎟️ Xuất ảnh Vé Hành Trình / Travel Poster (PNG)', en: '🎟️ Export Boarding Pass / Travel Poster (PNG)' },
  { sel: '#posterModal .modal-header p', vi: 'Tải ảnh sắc nét để đăng Story Facebook/Instagram hoặc chèn trực tiếp vào slide báo cáo', en: 'Download crisp high-res PNG for Instagram Stories or presentation slides' },
  { sel: '#posterFormatPills [data-poster-fmt="story"]', vi: '📱 Khổ Story (9:16)', en: '📱 Story (9:16)' },
  { sel: '#posterFormatPills [data-poster-fmt="card"]', vi: '🎫 Khổ Vé / Slide Báo Cáo (3:2)', en: '🎫 Boarding Pass / Slide (3:2)' },
  { sel: '#downloadPosterPngBtn', vi: '⬇️ Tải ảnh PNG chất lượng cao', en: '⬇️ Download High-Res PNG' },
  { sel: '#wishlistTitle', vi: '❤️ Danh sách yêu thích', en: '❤️ Saved Wishlist' },
  { sel: '.footer-inner p:first-child', html: true, vi: '<strong>ViVu.</strong> — Cẩm nang du lịch thực chiến 32 điểm đến khắp Việt Nam &amp; Quốc tế.', en: '<strong>ViVu.</strong> — Smart Travel Guide &amp; Planner for 32 Vietnam &amp; World Destinations.' },
  { sel: '.footer-inner p:last-child', vi: 'Ảnh thực tế theo từng địa danh (nguồn Wikimedia Commons CC) • Giá vé & chi phí tinh chỉnh linh hoạt.', en: 'Verified real landmark photography (Wikimedia Commons CC) • Flexible budget & live price estimator.' }
];

const FILTER_LABELS_EN = [
  '1. Region',
  '2. Max budget / person',
  '3. Trip duration',
  '4. Travel season',
  '5. Traveling with',
  '6. Travel styles (multi-select)',
  '7. Preferred transport mode'
];
const FILTER_LABELS_VI = [
  '1. Phạm vi',
  '2. Ngân sách tối đa / người',
  '3. Thời gian chuyến đi',
  '4. Mùa dự kiến đi',
  '5. Bạn đi cùng ai?',
  '6. Phong cách yêu thích (chọn nhiều)',
  '7. Phương tiện di chuyển bạn muốn đi'
];

const HERO_METRICS_EN = [
  { strong: '32', span: 'Vietnam & World Spots' },
  { strong: '14 Routes', span: 'Multi-Stop Combos' },
  { strong: '6 Vibes', span: 'Outfit & Color Studio' },
  { strong: '6 Apps', span: 'Booking • Klook • Maps' }
];
const HERO_METRICS_VI = [
  { strong: '32', span: 'Điểm đến Bắc–Trung–Nam & QT' },
  { strong: '14 Cung', span: 'Liên tuyến đa điểm' },
  { strong: '6 Gu', span: 'Phối đồ & Bảng màu' },
  { strong: '6 App', span: 'Booking • Klook • Maps' }
];

const AI_SAMPLES_BILINGUAL = [
  {
    viLabel: '🌲 Tây Nguyên 6N xe máy',
    viSample: '2 người từ TP.HCM đi Tây Nguyên 6 ngày 6 triệu bằng xe máy',
    enLabel: '🌲 Highlands 6D Motorbike',
    enSample: '2 people from Ho Chi Minh City to Central Highlands 6 days 6 million motorbike'
  },
  {
    viLabel: '🏔️ Đông Bắc 5N từ HN',
    viSample: '4 bạn từ Hà Nội săn mây Đông Bắc 5 ngày tiết kiệm',
    enLabel: '🏔️ Northeast 5D from Hanoi',
    enSample: '4 friends from Hanoi Northeast clouds 5 days budget'
  },
  {
    viLabel: '🏖️ Biển Miền Trung',
    viSample: 'Cặp đôi đi biển miền Trung 5 ngày 8 triệu',
    enLabel: '🏖️ Central Beach 5D',
    enSample: 'Couple Central Vietnam beach 5 days 8 million'
  },
  {
    viLabel: '🌸 Nhật – Hàn 8N',
    viSample: 'Đi Nhật – Hàn 8 ngày từ TP.HCM',
    enLabel: '🌸 Japan – Korea 8D',
    enSample: 'Japan Korea 8 days from HCMC'
  }
];

export function applyStaticI18n(lang = currentLang) {
  const en = lang === 'en';
  document.documentElement.lang = lang;
  document.title = en
    ? 'ViVu — Smart Travel Planner, Outfit Stylist & Live Budget Studio'
    : 'ViVu — Cẩm nang Du lịch Thực chiến, Phối đồ & Dự toán Chi phí';

  const langBtn = document.getElementById('langToggleBtn');
  if (langBtn) {
    langBtn.innerHTML = en ? '🇬🇧 <span>EN</span>' : '🇻🇳 <span>VI</span>';
    langBtn.title = en ? 'Switch to Vietnamese (Tiếng Việt)' : 'Chuyển sang Tiếng Anh (English)';
  }

  STATIC_TEXT_MAP.forEach((item) => {
    const el = document.querySelector(item.sel);
    if (!el) return;
    const val = en ? item.en : item.vi;
    if (item.attr) {
      el.setAttribute(item.attr, val);
    } else if (item.html) {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });

  // Filter group headings (1..7)
  const filterLabels = document.querySelectorAll('#quizGridPanel .filter-label');
  filterLabels.forEach((el, idx) => {
    const list = en ? FILTER_LABELS_EN : FILTER_LABELS_VI;
    if (list[idx]) el.textContent = list[idx];
  });

  // Hero trust metrics
  const metricDivs = document.querySelectorAll('.hero-trust-metrics > div');
  metricDivs.forEach((div, idx) => {
    const item = (en ? HERO_METRICS_EN : HERO_METRICS_VI)[idx];
    if (!item) return;
    const st = div.querySelector('strong');
    const sp = div.querySelector('span');
    if (st) st.textContent = item.strong;
    if (sp) sp.textContent = item.span;
  });

  // AI Sample Chips
  const sampleChips = document.querySelectorAll('#aiPromptSamples .ai-sample-chip');
  sampleChips.forEach((chip, idx) => {
    const item = AI_SAMPLES_BILINGUAL[idx];
    if (!item) return;
    chip.textContent = en ? item.enLabel : item.viLabel;
    chip.dataset.aiSample = en ? item.enSample : item.viSample;
  });
}
