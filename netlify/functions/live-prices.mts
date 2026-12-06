// Netlify Serverless Function: /api/live-prices
// Queries SerpApi Google Flights & Google Hotels live in VND using Netlify.env.get("SERPAPI_KEY")

declare const Netlify: {
  env: {
    get(key: string): string | undefined;
  };
};

export const config = {
  path: "/api/live-prices"
};

interface OriginMeta {
  id: string;
  iata: string;
  label: string;
}

interface DestFlightHotelMeta {
  iata: string;
  airportName: string;
  directAirport: boolean;
  hotelQuery: string;
}

const ORIGINS: Record<string, OriginMeta> = {
  hcm: { id: "hcm", iata: "SGN", label: "TP.HCM (Tân Sơn Nhất - SGN)" },
  hn: { id: "hn", iata: "HAN", label: "Hà Nội (Nội Bài - HAN)" },
  dn: { id: "dn", iata: "DAD", label: "Đà Nẵng (DAD)" }
};

const DEST_CATALOG: Record<string, DestFlightHotelMeta> = {
  "ha-giang": { iata: "HAN", airportName: "Nội Bài (HAN) • trung chuyển lên Hà Giang", directAirport: false, hotelQuery: "Ha Giang Vietnam hotels homestay" },
  "sa-pa": { iata: "HAN", airportName: "Nội Bài (HAN) • xe cabin lên Sa Pa", directAirport: false, hotelQuery: "Sapa Vietnam hotels resort" },
  "ha-long-cat-ba": { iata: "HPH", airportName: "Cát Bi Hải Phòng (HPH) • gần Hạ Long", directAirport: false, hotelQuery: "Ha Long Bay Vietnam hotels" },
  "ninh-binh": { iata: "HAN", airportName: "Nội Bài (HAN) • 2h về Ninh Bình", directAirport: false, hotelQuery: "Ninh Binh Tam Coc Vietnam hotels" },
  "moc-chau": { iata: "HAN", airportName: "Nội Bài (HAN) • đi tiếp Mộc Châu", directAirport: false, hotelQuery: "Moc Chau Son La Vietnam homestay hotels" },
  "cao-bang": { iata: "HAN", airportName: "Nội Bài (HAN) • đi tiếp Cao Bằng", directAirport: false, hotelQuery: "Cao Bang Vietnam hotels" },
  "ta-xua-mu-cang-chai": { iata: "HAN", airportName: "Nội Bài (HAN) • đi tiếp Mù Cang Chải", directAirport: false, hotelQuery: "Mu Cang Chai Yen Bai Vietnam resort homestay" },
  "phong-nha": { iata: "VDH", airportName: "Đồng Hới (VDH) • 45 phút vào Phong Nha", directAirport: true, hotelQuery: "Phong Nha Quang Binh Vietnam hotels" },
  "hue": { iata: "HUI", airportName: "Phú Bài – Huế (HUI)", directAirport: true, hotelQuery: "Hue Vietnam hotels" },
  "da-nang": { iata: "DAD", airportName: "Quốc tế Đà Nẵng (DAD)", directAirport: true, hotelQuery: "Da Nang Vietnam beach hotels" },
  "hoi-an": { iata: "DAD", airportName: "Đà Nẵng (DAD) • 40 phút về Hội An", directAirport: false, hotelQuery: "Hoi An Vietnam boutique hotels" },
  "quy-nhon-phu-yen": { iata: "UIH", airportName: "Phù Cát – Quy Nhơn (UIH)", directAirport: true, hotelQuery: "Quy Nhon Vietnam hotels resort" },
  "mang-den": { iata: "PXU", airportName: "Pleiku (PXU) • 1h30 lên Măng Đen", directAirport: false, hotelQuery: "Mang Den Kon Tum Vietnam homestay hotels" },
  "buon-ma-thuot": { iata: "BMV", airportName: "Buôn Ma Thuột (BMV)", directAirport: true, hotelQuery: "Buon Ma Thuot Vietnam hotels" },
  "nha-trang": { iata: "CXR", airportName: "Cam Ranh – Nha Trang (CXR)", directAirport: true, hotelQuery: "Nha Trang Vietnam beach hotels" },
  "vinh-hy-ninh-thuan": { iata: "CXR", airportName: "Cam Ranh (CXR) • 1h15 tới Vĩnh Hy", directAirport: false, hotelQuery: "Phan Rang Vinh Hy Ninh Thuan Vietnam resort hotels" },
  "da-lat": { iata: "DLI", airportName: "Liên Khương – Đà Lạt (DLI)", directAirport: true, hotelQuery: "Da Lat Vietnam boutique hotels" },
  "mui-ne": { iata: "SGN", airportName: "Tân Sơn Nhất (SGN) • 2h30 cao tốc ra Mũi Né", directAirport: false, hotelQuery: "Mui Ne Phan Thiet Vietnam resort" },
  "can-tho-mien-tay": { iata: "VCA", airportName: "Cần Thơ (VCA)", directAirport: true, hotelQuery: "Can Tho Vietnam hotels resort" },
  "phu-quoc": { iata: "PQC", airportName: "Quốc tế Phú Quốc (PQC)", directAirport: true, hotelQuery: "Phu Quoc Island Vietnam resort hotels" },
  "con-dao": { iata: "VCS", airportName: "Cỏ Ống – Côn Đảo (VCS)", directAirport: true, hotelQuery: "Con Dao Island Vietnam resort hotels" },
  "bangkok-chiang-mai": { iata: "BKK", airportName: "Suvarnabhumi – Bangkok (BKK)", directAirport: true, hotelQuery: "Bangkok Thailand hotels" },
  "singapore": { iata: "SIN", airportName: "Changi – Singapore (SIN)", directAirport: true, hotelQuery: "Singapore city hotels" },
  "bali": { iata: "DPS", airportName: "Ngurah Rai – Bali (DPS)", directAirport: true, hotelQuery: "Bali Ubud Seminyak Indonesia resort hotels" },
  "taipei-jiufen": { iata: "TPE", airportName: "Đào Viên – Đài Bắc (TPE)", directAirport: true, hotelQuery: "Taipei Taiwan hotels" },
  "truong-gia-gioi-phuong-hoang": { iata: "DYG", airportName: "Hà Hoa – Trương Gia Giới (DYG)", directAirport: true, hotelQuery: "Zhangjiajie China hotels" },
  "tokyo-kyoto": { iata: "NRT", airportName: "Narita / Haneda – Tokyo (NRT)", directAirport: true, hotelQuery: "Tokyo Shinjuku Japan hotels" },
  "seoul-jeju": { iata: "ICN", airportName: "Incheon – Seoul (ICN)", directAirport: true, hotelQuery: "Seoul Myeongdong South Korea hotels" },
  "beijing-shanghai": { iata: "PEK", airportName: "Thủ đô Bắc Kinh (PEK)", directAirport: true, hotelQuery: "Beijing China hotels" },
  "sydney-melbourne": { iata: "SYD", airportName: "Kingsford Smith – Sydney (SYD)", directAirport: true, hotelQuery: "Sydney CBD Australia hotels" },
  "paris-nice": { iata: "CDG", airportName: "Charles de Gaulle – Paris (CDG)", directAirport: true, hotelQuery: "Paris France hotels" },
  "switzerland": { iata: "ZRH", airportName: "Zurich – Thụy Sĩ (ZRH)", directAirport: true, hotelQuery: "Interlaken Switzerland hotels" }
};

interface CacheEntry {
  expiresAt: number;
  payload: Record<string, unknown>;
}

const MEMORY_CACHE = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes to protect SerpApi free quota

function formatISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function addDays(base: Date, days: number): Date {
  const d = new Date(base.getTime());
  d.setDate(d.getDate() + days);
  return d;
}

function parseSafeDates(rawIn: string | null, rawOut: string | null): { checkIn: string; checkOut: string; nights: number; adjusted: boolean } {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const minDate = addDays(today, 1);

  const isoRe = /^\d{4}-\d{2}-\d{2}$/;
  let inDate = rawIn && isoRe.test(rawIn) ? new Date(`${rawIn}T00:00:00`) : addDays(today, 14);
  let adjusted = false;

  if (Number.isNaN(inDate.getTime()) || inDate < minDate) {
    inDate = addDays(today, 14);
    adjusted = true;
  }

  let outDate = rawOut && isoRe.test(rawOut) ? new Date(`${rawOut}T00:00:00`) : addDays(inDate, 3);
  if (Number.isNaN(outDate.getTime()) || outDate <= inDate) {
    outDate = addDays(inDate, 3);
  }

  const diffDays = Math.round((outDate.getTime() - inDate.getTime()) / (24 * 60 * 60 * 1000));
  const nights = Math.max(1, Math.min(21, diffDays));
  if (diffDays !== nights) {
    outDate = addDays(inDate, nights);
  }

  return {
    checkIn: formatISO(inDate),
    checkOut: formatISO(outDate),
    nights,
    adjusted
  };
}

function parseVndNumber(val: unknown): number | null {
  if (typeof val === "number" && Number.isFinite(val) && val > 0) return Math.round(val);
  if (typeof val === "string") {
    const digits = val.replace(/[^\d]/g, "");
    if (!digits) return null;
    const n = Number(digits);
    return Number.isFinite(n) && n > 0 ? Math.round(n) : null;
  }
  return null;
}

function normalizeFlights(raw: Record<string, unknown>) {
  const best = Array.isArray(raw.best_flights) ? raw.best_flights : [];
  const other = Array.isArray(raw.other_flights) ? raw.other_flights : [];
  const combined = [...best, ...other].slice(0, 6);

  return combined
    .map((item: any) => {
      const legs = Array.isArray(item?.flights) ? item.flights : [];
      const firstLeg = legs[0] || {};
      const lastLeg = legs[legs.length - 1] || firstLeg;
      const priceVND = parseVndNumber(item?.price);
      if (!priceVND) return null;

      const stops = Math.max(0, legs.length - 1);
      const airlines = Array.from(new Set(legs.map((l: any) => l?.airline).filter(Boolean)));
      const flightNumbers = legs.map((l: any) => l?.flight_number).filter(Boolean).join(" / ");

      return {
        airline: airlines.join(" + ") || "Hãng hàng không",
        airlineLogo: item?.airline_logo || firstLeg?.airline_logo || "",
        flightNumbers: flightNumbers || "",
        departTime: firstLeg?.departure_airport?.time || "",
        departAirport: firstLeg?.departure_airport?.id || "",
        arriveTime: lastLeg?.arrival_airport?.time || "",
        arriveAirport: lastLeg?.arrival_airport?.id || "",
        durationMin: Number(item?.total_duration) || 0,
        stops,
        stopLabel: stops === 0 ? "Bay thẳng" : `${stops} điểm dừng`,
        priceVND,
        type: item?.type || "Khứ hồi"
      };
    })
    .filter(Boolean)
    .slice(0, 4);
}

function normalizeHotels(raw: Record<string, unknown>) {
  const props = Array.isArray(raw.properties) ? raw.properties : [];

  return props
    .map((p: any) => {
      const pricePerNightVND =
        parseVndNumber(p?.rate_per_night?.extracted_lowest) ||
        parseVndNumber(p?.rate_per_night?.lowest) ||
        parseVndNumber(p?.total_rate?.extracted_lowest);
      if (!pricePerNightVND || !p?.name) return null;

      const thumb = Array.isArray(p?.images) && p.images[0]?.thumbnail ? p.images[0].thumbnail : "";
      const amenities = Array.isArray(p?.amenities) ? p.amenities.slice(0, 3) : [];

      return {
        name: String(p.name),
        type: p?.type || "Khách sạn",
        hotelClass: p?.hotel_class || (p?.extracted_hotel_class ? `${p.extracted_hotel_class} sao` : ""),
        rating: typeof p?.overall_rating === "number" ? Number(p.overall_rating.toFixed(1)) : null,
        reviews: typeof p?.reviews === "number" ? p.reviews : 0,
        pricePerNightVND,
        totalPriceVND: parseVndNumber(p?.total_rate?.extracted_lowest) || null,
        thumbnail: thumb,
        link: typeof p?.link === "string" ? p.link : "",
        amenities
      };
    })
    .filter(Boolean)
    .slice(0, 4);
}

async function fetchSerpJson(params: URLSearchParams): Promise<Record<string, unknown>> {
  const url = `https://serpapi.com/search.json?${params.toString()}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const res = await fetch(url, { signal: controller.signal });
    const data = (await res.json()) as Record<string, unknown>;
    if (!res.ok || data.error) {
      throw new Error(String(data.error || `SerpApi HTTP ${res.status}`));
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}

export default async (req: Request): Promise<Response> => {
  if (req.method !== "GET") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  const url = new URL(req.url);
  const destId = (url.searchParams.get("destId") || "").trim();
  const originKey = (url.searchParams.get("origin") || "hcm").trim().toLowerCase();
  const adults = Math.max(1, Math.min(9, Number(url.searchParams.get("adults")) || 2));

  const destMeta = DEST_CATALOG[destId];
  if (!destMeta) {
    return Response.json(
      {
        error: "Unknown destination ID",
        supportedCount: Object.keys(DEST_CATALOG).length
      },
      { status: 400 }
    );
  }

  const origin = ORIGINS[originKey] || ORIGINS.hcm;
  const dates = parseSafeDates(url.searchParams.get("checkIn"), url.searchParams.get("checkOut"));
  const sameAirport = origin.iata === destMeta.iata;

  const apiKey = typeof Netlify !== "undefined" ? Netlify.env.get("SERPAPI_KEY") : process.env.SERPAPI_KEY;

  // Clean unconfigured response (HTTP 200) so frontend renders a guided Serverless Ready panel
  if (!apiKey || !apiKey.trim()) {
    return Response.json(
      {
        configured: false,
        provider: "SerpApi (Google Flights & Google Hotels)",
        destId,
        origin,
        destination: destMeta,
        sameAirport,
        dates: { ...dates, adults },
        flights: [],
        hotels: [],
        fetchedAt: new Date().toISOString(),
        setupHint:
          "Chưa gắn khóa SERPAPI_KEY. Tạo key miễn phí (250 lượt/tháng) tại serpapi.com, sau đó thêm vào Netlify Dashboard → Environment variables (scope: Functions) và Redeploy."
      },
      {
        status: 200,
        headers: {
          "cache-control": "public, max-age=60"
        }
      }
    );
  }

  const cacheKey = `${destId}|${origin.id}|${dates.checkIn}|${dates.checkOut}|${adults}`;
  const cached = MEMORY_CACHE.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return Response.json(
      { ...cached.payload, cached: true },
      {
        status: 200,
        headers: {
          "cache-control": "public, max-age=900, s-maxage=1800"
        }
      }
    );
  }

  const flightPromise = sameAirport
    ? Promise.resolve(null)
    : fetchSerpJson(
        new URLSearchParams({
          engine: "google_flights",
          departure_id: origin.iata,
          arrival_id: destMeta.iata,
          outbound_date: dates.checkIn,
          return_date: dates.checkOut,
          adults: String(adults),
          currency: "VND",
          hl: "vi",
          type: "1",
          api_key: apiKey.trim()
        })
      );

  const hotelPromise = fetchSerpJson(
    new URLSearchParams({
      engine: "google_hotels",
      q: destMeta.hotelQuery,
      check_in_date: dates.checkIn,
      check_out_date: dates.checkOut,
      adults: String(adults),
      currency: "VND",
      hl: "vi",
      sort_by: "8", // Highest rated
      api_key: apiKey.trim()
    })
  );

  const [flightRes, hotelRes] = await Promise.allSettled([flightPromise, hotelPromise]);

  let flights: any[] = [];
  let hotels: any[] = [];
  let flightPriceInsights: Record<string, unknown> | null = null;
  const errors: string[] = [];

  if (flightRes.status === "fulfilled" && flightRes.value) {
    flights = normalizeFlights(flightRes.value);
    const ins = flightRes.value.price_insights as Record<string, unknown> | undefined;
    if (ins && ins.lowest_price) {
      flightPriceInsights = {
        lowestPriceVND: parseVndNumber(ins.lowest_price),
        priceLevel: ins.price_level || null
      };
    }
  } else if (flightRes.status === "rejected") {
    errors.push(`Flights: ${flightRes.reason?.message || "Không lấy được giá bay"}`);
  }

  if (hotelRes.status === "fulfilled" && hotelRes.value) {
    hotels = normalizeHotels(hotelRes.value);
  } else if (hotelRes.status === "rejected") {
    errors.push(`Hotels: ${hotelRes.reason?.message || "Không lấy được giá phòng"}`);
  }

  const payload = {
    configured: true,
    cached: false,
    provider: "SerpApi (Google Flights & Google Hotels)",
    destId,
    origin,
    destination: destMeta,
    sameAirport,
    dates: { ...dates, adults },
    flights,
    flightPriceInsights,
    hotels,
    errors,
    fetchedAt: new Date().toISOString()
  };

  if (flights.length > 0 || hotels.length > 0) {
    MEMORY_CACHE.set(cacheKey, {
      expiresAt: Date.now() + CACHE_TTL_MS,
      payload
    });
  }

  return Response.json(payload, {
    status: 200,
    headers: {
      "cache-control": "public, max-age=900, s-maxage=1800"
    }
  });
};
