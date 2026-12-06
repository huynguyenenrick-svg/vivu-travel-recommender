// Client bridge for Netlify Serverless Function: /api/live-prices
// Handles live SerpApi Google Flights & Google Hotels results, client caching, and graceful fallback

const CLIENT_ORIGIN_IATA = {
  hcm: { iata: 'SGN', label: 'TP.HCM (SGN)' },
  hn: { iata: 'HAN', label: 'Hà Nội (HAN)' },
  dn: { iata: 'DAD', label: 'Đà Nẵng (DAD)' }
};

const CLIENT_DEST_AIRPORTS = {
  'ha-giang': { iata: 'HAN', airportName: 'Nội Bài (HAN) • đi tiếp Hà Giang', directAirport: false },
  'sa-pa': { iata: 'HAN', airportName: 'Nội Bài (HAN) • xe cabin lên Sa Pa', directAirport: false },
  'ha-long-cat-ba': { iata: 'HPH', airportName: 'Cát Bi Hải Phòng (HPH)', directAirport: false },
  'ninh-binh': { iata: 'HAN', airportName: 'Nội Bài (HAN) • về Ninh Bình', directAirport: false },
  'moc-chau': { iata: 'HAN', airportName: 'Nội Bài (HAN) • đi tiếp Mộc Châu', directAirport: false },
  'cao-bang': { iata: 'HAN', airportName: 'Nội Bài (HAN) • đi tiếp Cao Bằng', directAirport: false },
  'ta-xua-mu-cang-chai': { iata: 'HAN', airportName: 'Nội Bài (HAN) • đi tiếp Mù Cang Chải', directAirport: false },
  'phong-nha': { iata: 'VDH', airportName: 'Đồng Hới (VDH)', directAirport: true },
  hue: { iata: 'HUI', airportName: 'Phú Bài – Huế (HUI)', directAirport: true },
  'da-nang': { iata: 'DAD', airportName: 'Quốc tế Đà Nẵng (DAD)', directAirport: true },
  'hoi-an': { iata: 'DAD', airportName: 'Đà Nẵng (DAD) • 40p về Hội An', directAirport: false },
  'quy-nhon-phu-yen': { iata: 'UIH', airportName: 'Phù Cát – Quy Nhơn (UIH)', directAirport: true },
  'mang-den': { iata: 'PXU', airportName: 'Pleiku (PXU) • lên Măng Đen', directAirport: false },
  'buon-ma-thuot': { iata: 'BMV', airportName: 'Buôn Ma Thuột (BMV)', directAirport: true },
  'nha-trang': { iata: 'CXR', airportName: 'Cam Ranh – Nha Trang (CXR)', directAirport: true },
  'vinh-hy-ninh-thuan': { iata: 'CXR', airportName: 'Cam Ranh (CXR) • đi Vĩnh Hy', directAirport: false },
  'da-lat': { iata: 'DLI', airportName: 'Liên Khương – Đà Lạt (DLI)', directAirport: true },
  'mui-ne': { iata: 'SGN', airportName: 'Tân Sơn Nhất (SGN) • cao tốc Mũi Né', directAirport: false },
  'can-tho-mien-tay': { iata: 'VCA', airportName: 'Cần Thơ (VCA)', directAirport: true },
  'phu-quoc': { iata: 'PQC', airportName: 'Quốc tế Phú Quốc (PQC)', directAirport: true },
  'con-dao': { iata: 'VCS', airportName: 'Cỏ Ống – Côn Đảo (VCS)', directAirport: true },
  'bangkok-chiang-mai': { iata: 'BKK', airportName: 'Suvarnabhumi – Bangkok (BKK)', directAirport: true },
  singapore: { iata: 'SIN', airportName: 'Changi – Singapore (SIN)', directAirport: true },
  bali: { iata: 'DPS', airportName: 'Ngurah Rai – Bali (DPS)', directAirport: true },
  'taipei-jiufen': { iata: 'TPE', airportName: 'Đào Viên – Đài Bắc (TPE)', directAirport: true },
  'truong-gia-gioi-phuong-hoang': { iata: 'DYG', airportName: 'Hà Hoa – Trương Gia Giới (DYG)', directAirport: true },
  'tokyo-kyoto': { iata: 'NRT', airportName: 'Narita / Haneda – Tokyo (NRT)', directAirport: true },
  'seoul-jeju': { iata: 'ICN', airportName: 'Incheon – Seoul (ICN)', directAirport: true },
  'beijing-shanghai': { iata: 'PEK', airportName: 'Thủ đô Bắc Kinh (PEK)', directAirport: true },
  'sydney-melbourne': { iata: 'SYD', airportName: 'Kingsford Smith – Sydney (SYD)', directAirport: true },
  'paris-nice': { iata: 'CDG', airportName: 'Charles de Gaulle – Paris (CDG)', directAirport: true },
  switzerland: { iata: 'ZRH', airportName: 'Zurich – Thụy Sĩ (ZRH)', directAirport: true }
};

const clientCache = new Map();
const CLIENT_TTL_MS = 15 * 60 * 1000;

export function getRouteAirportInfo(destId, originId = 'hcm') {
  const origin = CLIENT_ORIGIN_IATA[originId] || CLIENT_ORIGIN_IATA.hcm;
  const dest = CLIENT_DEST_AIRPORTS[destId] || { iata: 'SGN', airportName: 'Sân bay gần nhất', directAirport: false };
  return {
    originIata: origin.iata,
    originLabel: origin.label,
    destIata: dest.iata,
    airportName: dest.airportName,
    directAirport: dest.directAirport,
    sameAirport: origin.iata === dest.iata
  };
}

export function formatDurationVi(minutes) {
  const m = Number(minutes) || 0;
  if (m <= 0) return '—';
  const h = Math.floor(m / 60);
  const rem = m % 60;
  if (h === 0) return `${rem}p`;
  return rem === 0 ? `${h}g` : `${h}g ${rem}p`;
}

export function formatClockShort(timeStr) {
  const match = String(timeStr || '').match(/(\d{1,2}:\d{2})/);
  return match ? match[1] : String(timeStr || '—');
}

export async function fetchLivePrices({ destId, originId = 'hcm', checkIn, checkOut, adults = 2, force = false }) {
  const key = `${destId}|${originId}|${checkIn}|${checkOut}|${adults}`;
  const cached = clientCache.get(key);
  if (!force && cached && Date.now() < cached.expiresAt) {
    return cached.result;
  }

  const info = getRouteAirportInfo(destId, originId);
  const qs = new URLSearchParams({
    destId,
    origin: originId,
    checkIn: checkIn || '',
    checkOut: checkOut || '',
    adults: String(adults || 2)
  });

  try {
    const res = await fetch(`/api/live-prices?${qs.toString()}`, {
      headers: { Accept: 'application/json' }
    });
    const contentType = res.headers.get('content-type') || '';

    // Static local preview server (python http.server) returns 404 HTML for /api/*
    if (res.status === 404 || !contentType.includes('application/json')) {
      return {
        mode: 'static-preview',
        data: {
          configured: false,
          origin: { id: originId, iata: info.originIata, label: info.originLabel },
          destination: { iata: info.destIata, airportName: info.airportName, directAirport: info.directAirport },
          sameAirport: info.sameAirport,
          dates: { checkIn, checkOut, adults },
          flights: [],
          hotels: []
        }
      };
    }

    const data = await res.json();
    if (!res.ok) {
      return { mode: 'error', error: data?.error || `HTTP ${res.status}`, data: null };
    }

    const result = {
      mode: data.configured ? 'live' : 'needs-key',
      data
    };

    if (data.configured) {
      clientCache.set(key, { expiresAt: Date.now() + CLIENT_TTL_MS, result });
    }
    return result;
  } catch (err) {
    return {
      mode: 'error',
      error: err?.message || 'Không thể kết nối máy chủ tra giá',
      data: null
    };
  }
}
