// Module Dữ Liệu Thời Gian Thực (Real-Time Live Telemetry)
// Nguồn API thật 100% miễn phí không cần API key:
// 1. Open-Meteo Forecast API: Thời tiết hiện tại (batch 32 điểm + dự báo 5 ngày)
// 2. Open-Meteo Air Quality API: Chỉ số UV & Chất lượng không khí (AQI, PM2.5)
// 3. ExchangeRate Open API (open.er-api.com): Tỷ giá ngoại tệ thực tế VND <-> 10 đồng tiền quốc tế
// 4. Intl.DateTimeFormat: Đồng hồ giờ địa phương thực tế tại từng điểm đến

import { DEST_COORDS } from './interactiveMap.js';

export const DEST_LIVE_META = {
  'bangkok-chiang-mai': { tz: 'Asia/Bangkok', currency: 'THB', symbol: '฿', currName: 'Baht Thái' },
  'singapore': { tz: 'Asia/Singapore', currency: 'SGD', symbol: 'S$', currName: 'Đô la Singapore' },
  'bali': { tz: 'Asia/Makassar', currency: 'IDR', symbol: 'Rp', currName: 'Rupiah Indonesia' },
  'taipei-jiufen': { tz: 'Asia/Taipei', currency: 'TWD', symbol: 'NT$', currName: 'Đài tệ' },
  'truong-gia-gioi-phuong-hoang': { tz: 'Asia/Shanghai', currency: 'CNY', symbol: '¥', currName: 'Nhân dân tệ' },
  'tokyo-kyoto': { tz: 'Asia/Tokyo', currency: 'JPY', symbol: '¥', currName: 'Yên Nhật' },
  'seoul-jeju': { tz: 'Asia/Seoul', currency: 'KRW', symbol: '₩', currName: 'Won Hàn Quốc' },
  'beijing-shanghai': { tz: 'Asia/Shanghai', currency: 'CNY', symbol: '¥', currName: 'Nhân dân tệ' },
  'sydney-melbourne': { tz: 'Australia/Sydney', currency: 'AUD', symbol: 'A$', currName: 'Đô la Úc' },
  'paris-nice': { tz: 'Europe/Paris', currency: 'EUR', symbol: '€', currName: 'Euro' },
  'switzerland': { tz: 'Europe/Zurich', currency: 'CHF', symbol: 'CHF', currName: 'Franc Thụy Sĩ' }
};

export function getDestLiveMeta(destId) {
  return DEST_LIVE_META[destId] || { tz: 'Asia/Ho_Chi_Minh', currency: 'VND', symbol: 'đ', currName: 'Việt Nam Đồng' };
}

export function decodeWmoWeather(code) {
  const c = Number(code);
  if (c === 0) return { icon: '☀️', label: 'Trời quang nắng đẹp' };
  if (c === 1) return { icon: '🌤️', label: 'Nắng nhẹ, ít mây' };
  if (c === 2) return { icon: '⛅', label: 'Có mây rải rác' };
  if (c === 3) return { icon: '☁️', label: 'Nhiều mây dịu mát' };
  if (c === 45 || c === 48) return { icon: '🌫️', label: 'Có sương mù' };
  if ([51, 53, 55, 56, 57].includes(c)) return { icon: '🌦️', label: 'Mưa phùn nhẹ' };
  if ([61, 63, 65, 80, 81, 82].includes(c)) return { icon: '🌧️', label: 'Có mưa rào' };
  if ([71, 73, 75, 77, 85, 86].includes(c)) return { icon: '❄️', label: 'Có tuyết rơi' };
  if ([95, 96, 99].includes(c)) return { icon: '⛈️', label: 'Có dông sấm sét' };
  return { icon: '🌤️', label: 'Thời tiết ôn hòa' };
}

export function describeAqi(aqi) {
  const n = Number(aqi);
  if (Number.isNaN(n)) return { label: 'Ổn định', tone: 'ok' };
  if (n <= 25) return { label: 'Rất trong lành', tone: 'ok' };
  if (n <= 50) return { label: 'Tốt', tone: 'ok' };
  if (n <= 75) return { label: 'Trung bình', tone: 'warn' };
  return { label: 'Hơi bụi (nên đeo khẩu trang)', tone: 'bad' };
}

export function describeUv(uv) {
  const n = Number(uv);
  if (Number.isNaN(n) || n <= 0) return { label: 'Thấp (buổi tối/mát)', tone: 'ok' };
  if (n <= 2) return { label: 'Thấp', tone: 'ok' };
  if (n <= 5) return { label: 'Trung bình', tone: 'warn' };
  if (n <= 7) return { label: 'Cao (nhớ bôi SPF50+)', tone: 'bad' };
  return { label: 'Rất cao (chống nắng kỹ)', tone: 'bad' };
}

export function formatLocalTimeAtDest(destId) {
  const { tz } = getDestLiveMeta(destId);
  try {
    const now = new Date();
    const timeStr = new Intl.DateTimeFormat('vi-VN', {
      timeZone: tz,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(now);
    const weekday = new Intl.DateTimeFormat('vi-VN', {
      timeZone: tz,
      weekday: 'short'
    }).format(now);
    return `${timeStr} (${weekday})`;
  } catch {
    return '';
  }
}

export function mapTempToOutfitWeatherMode(tempC) {
  const t = Number(tempC);
  if (Number.isNaN(t)) return 'auto';
  if (t >= 28) return 'hot';
  if (t >= 20) return 'mild';
  if (t >= 12) return 'cool';
  return 'cold';
}

// =========================================================
// LIVE API FETCHERS WITH 10-MINUTE MEMORY CACHE
// =========================================================
const CACHE_TTL_MS = 10 * 60 * 1000;
const batchWeatherCache = { ts: 0, map: {} };
const detailTelemetryCache = new Map();
const forexCache = { ts: 0, rates: null, updatedText: '' };

// 1. Batch-fetch live current temperature & weather for ALL 32 destinations in 1 single API call!
export async function fetchAllDestinationsLiveWeather(destinations) {
  if (Date.now() - batchWeatherCache.ts < CACHE_TTL_MS && Object.keys(batchWeatherCache.map).length > 0) {
    return batchWeatherCache.map;
  }

  const valid = destinations.filter((d) => DEST_COORDS[d.id]);
  if (valid.length === 0) return {};

  const lats = valid.map((d) => DEST_COORDS[d.id][0]).join(',');
  const lngs = valid.map((d) => DEST_COORDS[d.id][1]).join(',');
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lngs}&current=temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m&timezone=auto`;

  try {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    const arr = Array.isArray(data) ? data : [data];
    const map = {};
    valid.forEach((d, idx) => {
      const cur = arr[idx]?.current;
      if (cur && typeof cur.temperature_2m === 'number') {
        const wmo = decodeWmoWeather(cur.weather_code);
        map[d.id] = {
          temp: Math.round(cur.temperature_2m),
          tempExact: cur.temperature_2m,
          humidity: cur.relative_humidity_2m,
          wind: Math.round(cur.wind_speed_10m || 0),
          icon: wmo.icon,
          label: wmo.label
        };
      }
    });
    batchWeatherCache.ts = Date.now();
    batchWeatherCache.map = map;
    return map;
  } catch {
    return batchWeatherCache.map || {};
  }
}

export function getCachedWeather(destId) {
  return batchWeatherCache.map[destId] || null;
}

// 2. Fetch full live telemetry (current + 5-day forecast + UV/AQI) for a single destination
export async function fetchDestinationLiveTelemetry(destId) {
  const cached = detailTelemetryCache.get(destId);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return cached.data;
  }

  const coords = DEST_COORDS[destId];
  if (!coords) return null;
  const [lat, lng] = coords;

  const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=5`;
  const airUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lng}&current=european_aqi,pm2_5,uv_index&timezone=auto`;

  try {
    const [fResp, aResp] = await Promise.allSettled([fetch(forecastUrl), fetch(airUrl)]);
    if (fResp.status !== 'fulfilled' || !fResp.value.ok) return null;

    const fData = await fResp.value.json();
    const aData = aResp.status === 'fulfilled' && aResp.value.ok ? await aResp.value.json() : null;

    const cur = fData.current || {};
    const wmo = decodeWmoWeather(cur.weather_code);

    const daily = (fData.daily?.time || []).map((iso, idx) => {
      const dw = decodeWmoWeather(fData.daily.weather_code?.[idx]);
      const parts = iso.split('-');
      const shortDate = parts.length === 3 ? `${parts[2]}/${parts[1]}` : iso;
      return {
        date: iso,
        label: idx === 0 ? 'Hôm nay' : idx === 1 ? 'Ngày mai' : shortDate,
        icon: dw.icon,
        desc: dw.label,
        min: Math.round(fData.daily.temperature_2m_min?.[idx] ?? 0),
        max: Math.round(fData.daily.temperature_2m_max?.[idx] ?? 0),
        rainPct: Math.round(fData.daily.precipitation_probability_max?.[idx] ?? 0)
      };
    });

    const aqiVal = aData?.current?.european_aqi;
    const pm25Val = aData?.current?.pm2_5;
    const uvVal = aData?.current?.uv_index;

    const result = {
      fetchedAt: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      current: {
        temp: Math.round(cur.temperature_2m ?? 0),
        tempExact: cur.temperature_2m,
        feelsLike: Math.round(cur.apparent_temperature ?? cur.temperature_2m ?? 0),
        humidity: Math.round(cur.relative_humidity_2m ?? 0),
        wind: Math.round(cur.wind_speed_10m ?? 0),
        icon: wmo.icon,
        label: wmo.label
      },
      air: {
        aqi: typeof aqiVal === 'number' ? Math.round(aqiVal) : null,
        aqiInfo: describeAqi(aqiVal),
        pm25: typeof pm25Val === 'number' ? pm25Val.toFixed(1) : null,
        uv: typeof uvVal === 'number' ? uvVal.toFixed(1) : null,
        uvInfo: describeUv(uvVal)
      },
      daily
    };

    // Update batch cache too
    batchWeatherCache.map[destId] = {
      temp: result.current.temp,
      tempExact: result.current.tempExact,
      humidity: result.current.humidity,
      wind: result.current.wind,
      icon: result.current.icon,
      label: result.current.label
    };

    detailTelemetryCache.set(destId, { ts: Date.now(), data: result });
    return result;
  } catch {
    return null;
  }
}

// 3. Fetch live VND exchange rates from open.er-api.com
export async function fetchLiveExchangeRates() {
  if (forexCache.rates && Date.now() - forexCache.ts < 60 * 60 * 1000) {
    return forexCache;
  }
  try {
    const resp = await fetch('https://open.er-api.com/v6/latest/VND');
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    if (data?.result === 'success' && data.rates) {
      forexCache.ts = Date.now();
      forexCache.rates = data.rates;
      forexCache.updatedText = data.time_last_update_utc
        ? new Date(data.time_last_update_utc).toLocaleDateString('vi-VN')
        : 'Hôm nay';
      return forexCache;
    }
  } catch {
    // fallback silently
  }
  return forexCache;
}
