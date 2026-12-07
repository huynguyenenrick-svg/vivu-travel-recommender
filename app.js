import {
  DESTINATIONS,
  STYLE_LABELS,
  SEASON_LABELS,
  COMPANION_LABELS,
  BUDGET_LABELS,
  MONTH_LABELS
} from './data/destinations.js';
import {
  getDefaultCheckInDate,
  addDaysToISO,
  buildBookingPartners,
  buildMapsPlaceUrl,
  buildKlookTicketUrl,
  buildMultiStopMapsUrl,
  buildIntercityLegBookingLink
} from './utils/bookingLinks.js';
import {
  OUTFIT_AUDIENCES,
  OUTFIT_VIBES,
  WEATHER_MODES,
  getOutfitRecommendation,
  evaluateColorMix
} from './utils/outfitStylist.js';
import {
  ORIGIN_CITIES,
  getOriginMeta,
  TRANSPORT_MODE_META,
  getTransportOptions,
  getDefaultTransportOption,
  computeTransportGroupCost,
  adaptDestinationItinerary
} from './utils/transportModes.js';
import {
  PRESET_MULTI_TRIPS,
  computeMultiTripPlan,
  normalizeMultiTripState,
  encodeMultiTripShareHash,
  decodeMultiTripShareHash
} from './utils/multiTrip.js';
import { parseTravelPrompt } from './utils/smartPrompt.js';
import { createViVuLiveMap, computeRouteDistanceKm } from './utils/interactiveMap.js';
import { renderTravelPosterCanvas } from './utils/posterGenerator.js';
import {
  getDestLiveMeta,
  formatLocalTimeAtDest,
  mapTempToOutfitWeatherMode,
  fetchAllDestinationsLiveWeather,
  getCachedWeather,
  fetchDestinationLiveTelemetry,
  fetchLiveExchangeRates
} from './utils/liveData.js';
import {
  getRouteAirportInfo,
  fetchLivePrices,
  formatDurationVi,
  formatClockShort
} from './utils/livePrices.js';
import {
  getLang,
  isEn,
  toggleLang,
  tx,
  applyStaticI18n,
  localizeDest,
  localizePreset,
  localizeOriginName,
  localizeTransportLabel,
  localizeWeatherLabel,
  EN_STYLE_LABELS,
  EN_SEASON_LABELS,
  EN_COMPANION_LABELS,
  EN_BUDGET_LABELS,
  EN_MONTH_LABELS
} from './utils/i18n.js';

const MAX_SLIDER_BUDGET = 70000000;

const CATEGORY_META = [
  { key: 'flight', label: 'Di chuyển khứ hồi', icon: '🚦', color: '#2563eb' },
  { key: 'stay', label: 'Lưu trú (phòng)', icon: '🏨', color: '#0d7a71' },
  { key: 'food', label: 'Ăn uống & Cà phê', icon: '🍜', color: '#e85d42' },
  { key: 'transport', label: 'Đi lại nội địa', icon: '🚕', color: '#d97706' },
  { key: 'activities', label: 'Vé & Trải nghiệm', icon: '🎟️', color: '#7c3aed' },
  { key: 'extras', label: 'Dự phòng & Phụ phí', icon: '🛍️', color: '#059669' }
];

const TIER_MULTIPLIERS = {
  saver: { flight: 0.85, stay: 0.62, food: 0.68, transport: 0.7, activities: 0.72, bufferPct: 5 },
  standard: { flight: 1.0, stay: 1.0, food: 1.0, transport: 1.0, activities: 1.0, bufferPct: 0 },
  luxury: { flight: 1.35, stay: 1.85, food: 1.6, transport: 1.5, activities: 1.45, bufferPct: 10 }
};

// State
const state = {
  region: 'all',
  maxBudget: MAX_SLIDER_BUDGET,
  days: 'all',
  season: 'all',
  companion: 'all',
  transportMode: 'all',
  styles: [],
  search: '',
  sort: 'match',
  wishlist: loadStorage('vivu_wishlist_v1', []),
  customPlans: loadStorage('vivu_custom_plans_v3', {}),
  packingChecked: loadStorage('vivu_packing_v1', {}),
  packingExtras: loadStorage('vivu_packing_extras_v1', {}),
  outfitPrefs: loadStorage('vivu_outfit_prefs_v1', { audience: 'female', vibe: null }),
  checkInDate: loadStorage('vivu_checkin_date_v1', getDefaultCheckInDate(14)),
  originCity: loadStorage('vivu_origin_city_v1', 'hcm'),
  theme: loadStorage('vivu_theme_v1', 'light'),
  multiTrip: normalizeMultiTripState(loadStorage('vivu_multi_trip_v1', { stops: [], people: 2, rooms: 1, tier: 'standard' })),
  multiTripUI: { expandedStops: {}, itineraryFilter: 'all', openAddSlotDay: null },
  compare: [],
  rouletteFilter: 'all',
  rouletteWinner: null,
  isSpinning: false,
  activeDetailId: null
};

// Storage Helpers
function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage quota errors
  }
}

// Formatting Helpers
function roundStep(val, step = 25000) {
  return Math.max(0, Math.round(val / step) * step);
}

function formatVND(amount) {
  if (amount >= 1000000) {
    const millions = amount / 1000000;
    if (isEn()) {
      const formatted = millions % 1 === 0 ? millions.toFixed(0) : millions.toFixed(1);
      return `${formatted}M VND`;
    }
    const formatted = millions % 1 === 0 ? millions.toFixed(0) : millions.toFixed(1).replace('.', ',');
    return `${formatted} tr`;
  }
  if (amount <= 0) return isEn() ? '0 VND' : '0 đ';
  return `${Math.round(amount / 1000).toLocaleString(isEn() ? 'en-US' : 'vi-VN')}k`;
}

function formatFullVND(amount) {
  return isEn()
    ? `${Math.round(amount).toLocaleString('en-US')} VND`
    : `${Math.round(amount).toLocaleString('vi-VN')} đ`;
}

function formatNumberInput(amount) {
  return Math.round(amount).toLocaleString('vi-VN');
}

function parseVNDString(str) {
  const digits = String(str).replace(/[^\d]/g, '');
  return digits ? Number(digits) : 0;
}

function stripVietnameseAccents(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase();
}

function formatBestMonthsText(months = []) {
  if (!months || months.length === 0 || months.length >= 10) {
    return tx('Quanh năm', 'Year-round');
  }
  return isEn()
    ? months.map((m) => EN_MONTH_LABELS[m - 1] || `M${m}`).join(', ')
    : months.map((m) => `T${m}`).join(', ');
}

function getShortVisaBadge(visaNote = '') {
  const lower = visaNote.trim().toLowerCase();
  if (lower.startsWith('nội địa')) return tx('Nội địa (CCCD)', 'Domestic');
  if (lower.startsWith('miễn visa')) return tx('Miễn visa', 'Visa-free');
  if (lower.includes('visa schengen') && !lower.includes('đài loan')) return tx('Cần Visa Schengen', 'Schengen Visa');
  if (lower.includes('subclass 600') || lower.includes('e-visa')) return tx('Cần Visa / e-Visa', 'Visa / e-Visa');
  return tx('Cần xin Visa', 'Visa required');
}

function setRangeFill(inputEl) {
  if (!inputEl) return;
  const min = Number(inputEl.min) || 0;
  const max = Number(inputEl.max) || 100;
  const val = Number(inputEl.value) || 0;
  const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
  inputEl.style.setProperty('--range-pct', `${Math.max(0, Math.min(100, pct))}%`);
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('is-open');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove('is-open');
  }, 2500);
}

function bumpBadge(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
  setTimeout(() => el.classList.remove('bump'), 280);
}

// =========================================================
// COST MODEL & CUSTOMIZATION ENGINE
// =========================================================
function getBaseUnitCosts(dest) {
  const nights = Math.max(1, dest.recommendedDays - 1);
  const split = dest.costSplit || { stay: 0.38, food: 0.28, transport: 0.16, activities: 0.18 };
  const defTransport = getDefaultTransportOption(dest, state.originCity);
  const stayPerRoomNight = roundStep((dest.dailyCostVND * dest.recommendedDays * split.stay * 2) / nights, 50000);
  const foodPerPersonDay = roundStep(dest.dailyCostVND * split.food, 25000);
  const transportPerPersonDay = roundStep(dest.dailyCostVND * split.transport, 25000);
  const activitiesPerPersonTrip = roundStep(dest.dailyCostVND * dest.recommendedDays * split.activities, 50000);

  return {
    flightPerPerson: defTransport.costVND,
    stayPerRoomNight,
    foodPerPersonDay,
    transportPerPersonDay,
    activitiesPerPersonTrip
  };
}

function createDefaultPlan(dest) {
  const base = getBaseUnitCosts(dest);
  const defTransport = getDefaultTransportOption(dest, state.originCity);
  const people = 2;
  const rooms = 1;
  const days = dest.recommendedDays;
  const transCalc = computeTransportGroupCost(defTransport, base.flightPerPerson, people);
  const defaultPerPerson =
    transCalc.total / people +
    (base.stayPerRoomNight * Math.max(1, days - 1) * rooms) / people +
    (base.foodPerPersonDay + base.transportPerPersonDay) * days +
    base.activitiesPerPersonTrip;

  return {
    tier: 'standard',
    transportMode: defTransport.mode,
    days,
    people,
    rooms,
    targetPerPerson:
      state.maxBudget < MAX_SLIDER_BUDGET
        ? state.maxBudget
        : roundStep(defaultPerPerson * 1.1, 500000),
    enabled: {
      flight: true,
      stay: true,
      food: true,
      transport: true,
      activities: true
    },
    units: { ...base },
    selectedTickets: [],
    bufferPct: 0,
    extraItems: []
  };
}

function getEffectivePlan(dest) {
  const saved = state.customPlans[dest.id];
  if (!saved) return createDefaultPlan(dest);
  const def = createDefaultPlan(dest);
  return {
    ...def,
    ...saved,
    enabled: { ...def.enabled, ...(saved.enabled || {}) },
    units: { ...def.units, ...(saved.units || {}) },
    selectedTickets: Array.isArray(saved.selectedTickets) ? saved.selectedTickets : [],
    extraItems: Array.isArray(saved.extraItems) ? saved.extraItems : []
  };
}

function isPlanCustomized(dest) {
  return Boolean(state.customPlans[dest.id]);
}

function getSelectedTransportOption(dest, plan) {
  const options = getTransportOptions(dest, state.originCity);
  return options.find((o) => o.mode === plan.transportMode) || options[0];
}

function computePlanBreakdown(dest, plan = getEffectivePlan(dest)) {
  const people = Math.max(1, plan.people);
  const days = Math.max(1, plan.days);
  const nights = Math.max(1, days - 1);
  const rooms = Math.max(1, plan.rooms);

  const transportOpt = getSelectedTransportOption(dest, plan);
  const transCalc = plan.enabled.flight
    ? computeTransportGroupCost(transportOpt, plan.units.flightPerPerson, people)
    : { total: 0, count: 0, hint: 'Đã tắt chi phí di chuyển' };

  const flightGroup = transCalc.total;
  const stayGroup = plan.enabled.stay ? plan.units.stayPerRoomNight * nights * rooms : 0;
  const foodGroup = plan.enabled.food ? plan.units.foodPerPersonDay * days * people : 0;
  const transportGroup = plan.enabled.transport ? plan.units.transportPerPersonDay * days * people : 0;
  const activitiesGroup = plan.enabled.activities ? plan.units.activitiesPerPersonTrip * people : 0;

  const coreSubtotal = flightGroup + stayGroup + foodGroup + transportGroup + activitiesGroup;
  const bufferGroup = Math.round((coreSubtotal * (plan.bufferPct || 0)) / 100);
  const extraItemsGroup = (plan.extraItems || []).reduce(
    (sum, item) => sum + (Number(item.amountPerPerson) || 0) * people,
    0
  );
  const extrasGroup = bufferGroup + extraItemsGroup;

  const grandTotal = coreSubtotal + extrasGroup;
  const perPerson = grandTotal / people;

  return {
    days,
    nights,
    people,
    rooms,
    transportOpt,
    transportHint: transCalc.hint,
    categories: {
      flight: flightGroup,
      stay: stayGroup,
      food: foodGroup,
      transport: transportGroup,
      activities: activitiesGroup,
      extras: extrasGroup
    },
    bufferGroup,
    extraItemsGroup,
    grandTotal,
    perPerson
  };
}

function persistPlan(destId, plan) {
  state.customPlans[destId] = plan;
  saveStorage('vivu_custom_plans_v3', state.customPlans);
}

function resetDestinationPlan(destId) {
  delete state.customPlans[destId];
  saveStorage('vivu_custom_plans_v3', state.customPlans);
}

// =========================================================
// FILTERING & MATCH SCORING ENGINE
// =========================================================
function hasActiveQuizCriteria() {
  return (
    state.region !== 'all' ||
    state.maxBudget < MAX_SLIDER_BUDGET ||
    state.days !== 'all' ||
    state.season !== 'all' ||
    state.companion !== 'all' ||
    state.transportMode !== 'all' ||
    state.styles.length > 0
  );
}

function calculateMatchScore(dest, perPersonCost) {
  let points = 0;
  let maxPoints = 0;

  if (state.maxBudget < MAX_SLIDER_BUDGET) {
    maxPoints += 20;
    const ratio = perPersonCost / state.maxBudget;
    if (ratio <= 0.85) points += 20;
    else if (ratio <= 1.0) points += 17;
    else points += 5;
  }

  if (state.days !== 'all') {
    maxPoints += 20;
    const [minTarget, maxTarget] =
      state.days === 'short' ? [2, 3] : state.days === 'medium' ? [4, 5] : [6, 14];
    const overlaps = dest.minDays <= maxTarget && dest.maxDays >= minTarget;
    if (overlaps) points += 20;
    else if (Math.abs(dest.recommendedDays - minTarget) <= 1) points += 11;
  }

  if (state.season !== 'all') {
    maxPoints += 20;
    if ((dest.bestSeasons || []).includes(state.season)) points += 20;
    else points += 6;
  }

  if (state.companion !== 'all') {
    maxPoints += 20;
    if ((dest.companions || []).includes(state.companion)) points += 20;
    else points += 8;
  }

  if (state.styles.length > 0) {
    maxPoints += 40;
    const matched = state.styles.filter((s) => (dest.styles || []).includes(s)).length;
    points += Math.round((matched / state.styles.length) * 40);
  }

  if (maxPoints === 0) {
    return Math.round(dest.rating * 20);
  }

  return Math.max(45, Math.min(100, Math.round((points / maxPoints) * 100)));
}

function getFilteredDestinations() {
  const q = state.search.trim().toLowerCase();

  const list = DESTINATIONS.map((dest) => {
    const options = getTransportOptions(dest, state.originCity);
    let plan = getEffectivePlan(dest);
    // If user explicitly filters by a transport mode and hasn't customized this destination, preview cost with that mode!
    if (state.transportMode !== 'all' && !isPlanCustomized(dest)) {
      const matchedOpt = options.find((o) => o.mode === state.transportMode);
      if (matchedOpt) {
        plan = {
          ...plan,
          transportMode: matchedOpt.mode,
          units: { ...plan.units, flightPerPerson: matchedOpt.costVND }
        };
      }
    }
    const calc = computePlanBreakdown(dest, plan);
    return {
      ...dest,
      transportOptions: options,
      plan,
      calc,
      estPerPerson: calc.perPerson,
      isCustom: isPlanCustomized(dest),
      matchScore: calculateMatchScore(dest, calc.perPerson)
    };
  }).filter((dest) => {
    if (state.region !== 'all' && dest.region !== state.region) return false;
    if (state.transportMode !== 'all') {
      const hasMode = dest.transportOptions.some(
        (o) => o.mode === state.transportMode || (state.transportMode === 'flight' && o.mode === 'flight-saver')
      );
      if (!hasMode) return false;
    }
    if (state.maxBudget < MAX_SLIDER_BUDGET && dest.estPerPerson > state.maxBudget) return false;

    if (q) {
      const qNorm = stripVietnameseAccents(q);
      const highlightsText = (dest.highlightsDetailed || []).map((h) => `${h.name} ${h.area} ${h.desc}`).join(' ');
      const foodsText = (dest.signatureFoods || []).map((f) => `${f.dish} ${f.places}`).join(' ');
      const stayText = (dest.practicalGuide?.stayAreas || []).map((a) => a.area).join(' ');
      const haystack = stripVietnameseAccents(
        [
          dest.name,
          dest.country,
          dest.subRegion,
          dest.tagline,
          dest.description,
          dest.visaNote,
          highlightsText,
          foodsText,
          stayText,
          ...(dest.styles || []).map((s) => STYLE_LABELS[s]?.label || s)
        ].join(' ')
      );
      if (!haystack.includes(qNorm)) return false;
    }

    return true;
  });

  if (state.sort === 'match') {
    list.sort((a, b) => b.matchScore - a.matchScore || b.rating - a.rating);
  } else if (state.sort === 'cost-asc') {
    list.sort((a, b) => a.estPerPerson - b.estPerPerson);
  } else if (state.sort === 'cost-desc') {
    list.sort((a, b) => b.estPerPerson - a.estPerPerson);
  } else if (state.sort === 'rating') {
    list.sort((a, b) => b.rating - a.rating || b.matchScore - a.matchScore);
  }

  return list;
}

// =========================================================
// RENDER ACTIVE FILTERS & DESTINATION GRID
// =========================================================
function renderActiveFiltersBar() {
  const bar = document.getElementById('activeFiltersBar');
  const listEl = document.getElementById('activeFiltersList');
  const tags = [];

  if (state.region !== 'all') {
    tags.push(state.region === 'vietnam' ? tx('🇻🇳 Việt Nam', '🇻🇳 Vietnam') : tx('✈️ Quốc tế', '✈️ International'));
  }
  if (state.maxBudget < MAX_SLIDER_BUDGET) {
    tags.push(tx(`💰 Tối đa ${formatVND(state.maxBudget)}/người`, `💰 Max ${formatVND(state.maxBudget)}/pax`));
  }
  if (state.days !== 'all') {
    const map = isEn()
      ? { short: '⚡ 2–3 days', medium: '🗓️ 4–5 days', long: '🧳 6+ days' }
      : { short: '⚡ 2–3 ngày', medium: '🗓️ 4–5 ngày', long: '🧳 6+ ngày' };
    tags.push(map[state.days]);
  }
  if (state.season !== 'all') {
    const sMeta = isEn() ? EN_SEASON_LABELS[state.season] : SEASON_LABELS[state.season];
    tags.push(`${sMeta.icon} ${sMeta.label}`);
  }
  if (state.companion !== 'all') {
    const cMeta = isEn() ? EN_COMPANION_LABELS[state.companion] : COMPANION_LABELS[state.companion];
    tags.push(`${cMeta.icon} ${cMeta.label}`);
  }
  if (state.transportMode !== 'all' && TRANSPORT_MODE_META[state.transportMode]) {
    const tm = TRANSPORT_MODE_META[state.transportMode];
    tags.push(`${tm.icon} ${localizeTransportLabel(state.transportMode, tm.label)}`);
  }
  state.styles.forEach((s) => {
    const stMeta = isEn() ? EN_STYLE_LABELS[s] : STYLE_LABELS[s];
    tags.push(`${stMeta.icon} ${stMeta.label}`);
  });
  if (state.search.trim()) {
    tags.push(`🔍 "${state.search.trim()}"`);
  }

  if (tags.length === 0) {
    bar.classList.add('hidden');
    return;
  }

  bar.classList.remove('hidden');
  listEl.innerHTML = tags.map((t) => `<span class="active-filter-tag">${t}</span>`).join('');
}

function renderDestinations(animate = true) {
  renderActiveFiltersBar();

  const grid = document.getElementById('destinationsGrid');
  const emptyState = document.getElementById('emptyState');
  const countEl = document.getElementById('resultsCount');
  const list = getFilteredDestinations();

  countEl.textContent = tx(
    `Hiển thị ${list.length} / ${DESTINATIONS.length} điểm đến`,
    `Showing ${list.length} / ${DESTINATIONS.length} destinations`
  );

  if (list.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  const showMatch = hasActiveQuizCriteria();

  grid.innerHTML = list
    .map((dest, idx) => {
      const loc = localizeDest(dest);
      const isFav = state.wishlist.includes(dest.id);
      const isComp = state.compare.includes(dest.id);
      const isInTrip = (state.multiTrip.stops || []).some((s) => s.id === dest.id);
      const regionText = dest.region === 'vietnam' ? tx('🇻🇳 Việt Nam', '🇻🇳 Vietnam') : `✈️ ${loc.country}`;
      const stagger = animate ? Math.min(idx * 30, 260) : 0;
      const styleDict = isEn() ? EN_STYLE_LABELS : STYLE_LABELS;
      const budgetDict = isEn() ? EN_BUDGET_LABELS : BUDGET_LABELS;

      const total = Math.max(1, dest.calc.grandTotal);
      const segs = CATEGORY_META.map((cat) => {
        const val = dest.calc.categories[cat.key] || 0;
        const pct = ((val / total) * 100).toFixed(1);
        return val > 0
          ? `<div class="mini-stacked-seg" style="width:${pct}%;background:${cat.color}" title="${cat.label}: ${pct}%"></div>`
          : '';
      }).join('');

      const matchClass = dest.matchScore >= 85 ? 'high' : dest.matchScore >= 70 ? 'medium' : '';

      const topSpots = (dest.highlightsDetailed || [])
        .slice(0, 2)
        .map((h) => h.name)
        .join(' • ');
      const topFoods = (dest.signatureFoods || [])
        .slice(0, 2)
        .map((f) => f.dish)
        .join(' • ');

      const liveW = getCachedWeather(dest.id);
      const tLabel = localizeTransportLabel(dest.calc.transportOpt.mode, dest.calc.transportOpt.label);
      return `
        <article class="dest-card glare-target" style="--stagger: ${stagger}ms; ${!animate ? 'animation:none;' : ''}">
          <div class="dest-media" style="background: ${dest.gradient}" data-open-detail="${dest.id}">
            <img src="${dest.image}" alt="${loc.name}" loading="lazy" onerror="this.style.display='none'" />
            <div class="dest-media-overlay"></div>
            <div class="dest-top-badges">
              <span class="region-pill">${regionText}</span>
              ${
                liveW
                  ? `<span class="card-live-weather-pill" title="${tx('Thời tiết hiện tại tại', 'Live weather in')} ${loc.name}: ${localizeWeatherLabel(liveW.label)} (${liveW.temp}°C)">${liveW.icon} ${liveW.temp}°C</span>`
                  : ''
              }
              ${
                showMatch
                  ? `<span class="match-pill ${matchClass}">✨ ${dest.matchScore}% ${tx('hợp gu', 'match')}</span>`
                  : `<span class="match-pill">${budgetDict[dest.budgetTier]?.short || tx('Phổ biến', 'Popular')}</span>`
              }
            </div>
            <div class="dest-media-title">
              <h3>${loc.name}</h3>
              <span>${dest.subRegion}</span>
            </div>
            <div class="card-icon-actions">
              <button
                type="button"
                class="icon-circle-btn ${isInTrip ? 'active-trip' : ''}"
                data-toggle-trip="${dest.id}"
                title="${isInTrip ? tx('Bỏ khỏi hành trình đa điểm', 'Remove from multi-stop trip') : tx('Ghép vào hành trình đa điểm', 'Add to multi-stop trip')}"
                aria-label="Multi-stop trip"
              >🗺️</button>
              <button
                type="button"
                class="icon-circle-btn ${isFav ? 'active-fav' : ''}"
                data-toggle-fav="${dest.id}"
                title="${isFav ? tx('Bỏ yêu thích', 'Remove from wishlist') : tx('Lưu yêu thích', 'Save to wishlist')}"
                aria-label="Wishlist"
              >${isFav ? '❤️' : '🤍'}</button>
              <button
                type="button"
                class="icon-circle-btn ${isComp ? 'active-compare' : ''}"
                data-toggle-compare="${dest.id}"
                title="${isComp ? tx('Bỏ so sánh', 'Remove from compare') : tx('Thêm vào so sánh', 'Compare destination')}"
                aria-label="Compare"
              >⚖️</button>
            </div>
          </div>

          <div class="dest-body">
            <p class="dest-tagline">${loc.tagline}</p>

            <div class="dest-tags">
              ${(dest.styles || [])
                .slice(0, 4)
                .map((s) => {
                  const isMatched = state.styles.includes(s);
                  return `<span class="mini-tag ${isMatched ? 'matched' : ''}">${styleDict[s]?.icon || ''} ${styleDict[s]?.label || s}</span>`;
                })
                .join('')}
            </div>

            <div class="card-quick-facts">
              ${topSpots ? `<div class="qf-line"><strong>📍 ${tx('Điểm nhấn', 'Highlights')}:</strong> ${topSpots}</div>` : ''}
              ${topFoods ? `<div class="qf-line"><strong>🍜 ${tx('Đặc sản', 'Must-try food')}:</strong> ${topFoods}</div>` : ''}
              <div class="qf-line"><strong>🗓️ ${tx('Tháng đẹp', 'Best months')}:</strong> ${formatBestMonthsText(dest.bestMonths)}</div>
            </div>

            <div class="card-cost-box">
              <div class="card-cost-top">
                <small>
                  ${tx(`Dự toán (${dest.calc.days}N${dest.calc.nights}Đ)`, `Est. (${dest.calc.days}D${dest.calc.nights}N)`)}
                  ${dest.isCustom ? `<span class="custom-dot-badge">${tx('Đã chỉnh ✏️', 'Edited ✏️')}</span>` : ''}
                </small>
                <span class="card-cost-price">~${formatVND(dest.estPerPerson)} / ${tx('người', 'pax')}</span>
              </div>
              <div class="mini-stacked-bar">${segs}</div>
              <div class="card-cost-sub">
                <span title="${tx('Phương tiện có thể đi', 'Available transport')}: ${dest.transportOptions.map((o) => localizeTransportLabel(o.mode, o.label)).join(', ')}">
                  ${dest.calc.transportOpt.icon} ${tLabel.split(' ')[0]} ~${formatVND(dest.calc.categories.flight / dest.calc.people)}
                  <span style="opacity:0.65;margin-left:3px;">(${dest.transportOptions.map((o) => o.icon).join('')})</span>
                </span>
                <span title="${dest.visaNote || ''}">🛂 ${getShortVisaBadge(dest.visaNote)}</span>
              </div>
            </div>

            <div class="dest-footer">
              <span class="rating-text">⭐ ${dest.rating.toFixed(1)} • ${(dest.itinerary || []).length} ${tx('ngày lịch trình', 'day plan')}</span>
              <button type="button" class="btn btn-primary btn-sm" data-open-detail="${dest.id}">
                ${tx('Xem chi tiết →', 'View Guide →')}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

// =========================================================
// MODAL & DRAWER OPEN / CLOSE
// =========================================================
function openOverlay(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add('is-open');
  el.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeOverlay(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('is-open');
  el.setAttribute('aria-hidden', 'true');
  const anyOpen = ['detailModal', 'compareModal', 'rouletteModal', 'tripBuilderModal', 'posterModal', 'wishlistDrawer'].some((mId) =>
    document.getElementById(mId)?.classList.contains('is-open')
  );
  if (!anyOpen) {
    document.body.style.overflow = '';
  }
  if (id === 'detailModal') {
    state.activeDetailId = null;
    renderDestinations(false);
    renderCompareBar();
  }
}

// =========================================================
// ULTRA-DETAILED DESTINATION MODAL + COST STUDIO
// =========================================================
function openDetailModal(destId, jumpSection = null) {
  const dest = DESTINATIONS.find((d) => d.id === destId);
  if (!dest) return;

  state.activeDetailId = destId;
  const baseUnits = getBaseUnitCosts(dest);
  let plan = getEffectivePlan(dest);
  const guide = dest.practicalGuide || {};
  const prices = dest.priceReference || { tickets: [], accommodations: [], transportCosts: [] };
  const paidTickets = (prices.tickets || []).map((t, idx) => ({ ...t, idx })).filter((t) => t.priceVND > 0);
  const savedPacking = state.packingChecked[dest.id] || [];

  const body = document.getElementById('detailModalBody');
  const isFav = state.wishlist.includes(dest.id);
  const isComp = state.compare.includes(dest.id);

  const transportOptions = getTransportOptions(dest, state.originCity);
  // If user is currently filtering by a specific transport mode on the home page, sync modal to that mode immediately
  if (state.transportMode !== 'all') {
    const matchedOpt = transportOptions.find((o) => o.mode === state.transportMode);
    if (matchedOpt && plan.transportMode !== matchedOpt.mode) {
      plan.transportMode = matchedOpt.mode;
      plan.units.flightPerPerson = matchedOpt.costVND;
    }
  }
  const activeTransportOpt = getSelectedTransportOption(dest, plan);

  const maxTransportCost = Math.max(...transportOptions.map((o) => o.costVND), baseUnits.flightPerPerson);
  const bounds = {
    flight: { min: 0, max: Math.max(5000000, maxTransportCost * 2.2), step: 50000 },
    stay: { min: 150000, max: Math.max(6000000, baseUnits.stayPerRoomNight * 4), step: 50000 },
    food: { min: 100000, max: Math.max(3000000, baseUnits.foodPerPersonDay * 4), step: 25000 },
    transport: { min: 50000, max: Math.max(2500000, baseUnits.transportPerPersonDay * 4), step: 25000 },
    activities: { min: 0, max: Math.max(6000000, baseUnits.activitiesPerPersonTrip * 4), step: 50000 }
  };

  const RADIUS = 64;
  const CIRCUM = 2 * Math.PI * RADIUS;

  // 12-Month Calendar HTML
  const bestSet = new Set(dest.bestMonths || []);
  const cautionSet = new Set(dest.rainyOrCautionMonths || []);
  const monthsStripHTML = MONTH_LABELS.map((label, idx) => {
    const mNum = idx + 1;
    const cls = bestSet.has(mNum) ? 'best' : cautionSet.has(mNum) ? 'caution' : '';
    const icon = bestSet.has(mNum) ? '☀️' : cautionSet.has(mNum) ? '🌧️' : '⛅';
    return `<div class="month-cell ${cls}"><div>${label}</div><div style="font-size:0.85rem;margin-top:2px;">${icon}</div></div>`;
  }).join('');

  body.innerHTML = `
    <div class="detail-hero" style="background: ${dest.gradient}">
      <img src="${dest.image}" alt="${localizeDest(dest).name}" onerror="this.style.display='none'" />
      <div class="detail-hero-overlay">
        <span style="font-size:0.84rem;font-weight:700;opacity:0.94;">
          ${dest.region === 'vietnam' ? tx('🇻🇳 Việt Nam', '🇻🇳 Vietnam') : `✈️ ${localizeDest(dest).country}`} • ${dest.subRegion}
        </span>
        <h2 id="detailTitle">${localizeDest(dest).name}</h2>
        <p style="opacity:0.94;margin-top:4px;">${localizeDest(dest).tagline}</p>
      </div>
    </div>

    <div class="detail-nav-tabs">
      <button type="button" class="detail-tab-btn active" data-jump="#sec-itinerary">🗓️ ${tx('Lịch trình từng giờ', 'Hourly Itinerary')}</button>
      <button type="button" class="detail-tab-btn" data-jump="#sec-outfit">👗 ${tx('Phối đồ theo gu', 'Outfit Studio')}</button>
      <button type="button" class="detail-tab-btn" data-jump="#sec-booking">🔗 ${tx('Đặt phòng & Review', 'Booking & Prices')}</button>
      <button type="button" class="detail-tab-btn" data-jump="#sec-guide">🧭 ${tx('Cẩm nang & Khu ở', 'Guide & Stay')}</button>
      <button type="button" class="detail-tab-btn" data-jump="#sec-prices">🍜 ${tx('Quán ngon & Bảng giá', 'Food & Prices')}</button>
      <button type="button" class="detail-tab-btn" data-jump="#sec-cost">🎛️ ${tx('Tinh chỉnh chi phí', 'Budget Studio')}</button>
    </div>

    <div class="detail-content">
      <div class="detail-meta-strip">
        <span class="meta-badge">⭐ ${dest.rating.toFixed(1)} / 5.0</span>
        <span class="meta-badge">🗓️ Khuyên đi: ${dest.recommendedDays} ngày (${dest.minDays}–${dest.maxDays} ngày)</span>
        <span class="meta-badge">🌤️ Tháng lý tưởng: ${formatBestMonthsText(dest.bestMonths)}</span>
        <span class="meta-badge">🛂 ${dest.visaNote}</span>
      </div>

      <p class="detail-desc-lead">${dest.description}</p>

      <!-- LIVE REAL-TIME TELEMETRY (WEATHER + 5-DAY FORECAST + UV/AQI + LOCAL CLOCK + FOREX) -->
      <div class="live-telemetry-card" id="liveTelemetryRoot">
        <div class="live-tel-header">
          <span class="live-badge-pill"><span class="live-pulse-dot"></span> Đang tải dữ liệu thời gian thực tại ${dest.name}...</span>
          <span class="muted" style="font-size:0.78rem;">🕐 Giờ địa phương: <strong>${formatLocalTimeAtDest(dest.id)}</strong></span>
        </div>
      </div>

      <!-- =====================================
           SECTION 1: HOURLY DAY-BY-DAY ITINERARY
           ===================================== -->
      <div class="detail-section" id="sec-itinerary">
        <div class="detail-section-header">
          <h3>🗓️ Lịch trình chi tiết theo khung giờ</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <div class="day-filter-pills" id="dayFilterPills">
              <button type="button" class="day-pill-btn active" data-day-filter="all">Tất cả (${(dest.itinerary || []).length} ngày)</button>
              ${(dest.itinerary || [])
                .map((d) => `<button type="button" class="day-pill-btn" data-day-filter="${d.day}">Ngày ${d.day}</button>`)
                .join('')}
            </div>
            <button type="button" class="btn btn-outline btn-xs" id="copyItineraryBtn">📋 Sao chép lịch trình</button>
            <button type="button" class="btn btn-outline btn-xs" id="printDetailPdfBtn">🖨️ In / Lưu PDF</button>
            <button type="button" class="btn btn-accent btn-xs" id="openDetailPosterBtn">🎟️ Xuất Poster PNG</button>
          </div>
        </div>

        <div class="itinerary-transport-bar" id="itineraryTransportBar">
          <span class="itb-label">🧭 Lịch trình đang đồng bộ theo phương tiện:</span>
          <div class="mt-mini-pills" id="itineraryTransportPills">
            ${transportOptions
              .map(
                (opt) => `
              <button type="button" class="mt-mini-pill ${activeTransportOpt.mode === opt.mode ? 'active' : ''}" data-it-tmode="${opt.mode}">
                ${opt.icon} ${opt.label}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="itinerary-list" id="itineraryContainer"></div>
      </div>

      <!-- =====================================
           SECTION 1B: TRAVEL OUTFIT STYLIST ("PHỐI ĐỒ THEO GU")
           ===================================== -->
      <div class="detail-section" id="sec-outfit">
        <div class="detail-section-header">
          <h3>👗 Phối đồ du lịch theo gu & thời tiết ${dest.name}</h3>
          <span class="muted" style="font-size:0.82rem;">Gợi ý tự động theo khung cảnh, khí hậu & phong cách bạn chọn</span>
        </div>
        <div class="outfit-studio" id="outfitStudioRoot"></div>
      </div>

      <!-- =====================================
           SECTION 1C: SMART BOOKING & REVIEW HUB
           ===================================== -->
      <div class="detail-section" id="sec-booking">
        <div class="detail-section-header">
          <h3>🔗 ${tx('Kết nối đặt phòng, Vé tham quan & Đọc Review thật', 'Smart Booking, Live Prices & Real Reviews')}</h3>
          <span class="muted" style="font-size:0.82rem;">${tx('Tự động truyền ngày đi, số người & số phòng sang đối tác', 'Auto-syncs dates, guests & rooms across booking partners')}</span>
        </div>
        <div class="booking-hub">
          <div class="booking-sync-bar">
            <div class="booking-date-picker">
              <label for="bookingCheckInDate">🗓️ ${tx('Ngày đi dự kiến:', 'Check-in date:')}</label>
              <input type="date" id="bookingCheckInDate" value="${state.checkInDate}" />
              <span class="muted" id="bookingCheckOutLabel" style="font-size:0.82rem;font-weight:600;"></span>
            </div>
            <div class="booking-sync-pills" id="bookingSyncPills"></div>
          </div>

          <!-- Real-Time Flight & Hotel Price Scanner (Netlify Serverless Function -> SerpApi Google Flights & Hotels) -->
          <div class="live-prices-panel" id="livePricesPanel">
            <div class="live-prices-top">
              <div class="live-prices-title-group">
                <span class="live-badge-pill"><span class="live-pulse-dot"></span> SERVERLESS API • Google Flights &amp; Hotels</span>
                <div class="live-prices-route-meta" id="livePricesRouteMeta"></div>
              </div>
              <button type="button" class="btn btn-accent btn-sm" id="fetchLivePricesBtn">
                📡 ${tx('Tra giá vé máy bay & khách sạn THẬT', 'Fetch LIVE Flights & Hotels')}
              </button>
            </div>
            <div class="live-prices-body" id="livePricesResult">
              <p class="muted" style="font-size:0.82rem;margin:0;">
                ${tx(
                  'Nhấn nút trên để gọi <strong>Netlify Function (<code>/api/live-prices</code>)</strong> quét giá vé máy bay khứ hồi &amp; phòng khách sạn thật theo ngày bạn chọn, sau đó bấm <strong>"Áp giá vào Dự toán"</strong> để đồng bộ thẳng vào biểu đồ chi phí!',
                  'Click above to call <strong>Netlify Function (<code>/api/live-prices</code>)</strong> for real-time round-trip flights &amp; hotels on your exact dates, then apply any live fare straight into your Budget Studio!'
                )}
              </p>
            </div>
          </div>

          <div class="partners-grid" id="bookingPartnersGrid"></div>
        </div>
      </div>

      <!-- =====================================
           SECTION 2: PRACTICAL FIELD GUIDE & STAY AREAS
           ===================================== -->
      <div class="detail-section" id="sec-guide">
        <div class="detail-section-header">
          <h3>🧭 Cẩm nang thực chiến: Thời tiết, Đi lại & Khu đặt phòng</h3>
        </div>

        <div class="weather-calendar-box">
          <div class="weather-cal-top">
            <strong>🌤️ Biểu đồ thời tiết 12 tháng trong năm</strong>
            <div class="weather-legend">
              <span><i class="w-leg-dot" style="background:#6ee7b7"></i>Tháng đẹp nhất</span>
              <span><i class="w-leg-dot" style="background:#e4e1d7"></i>Đi ổn</span>
              <span><i class="w-leg-dot" style="background:#fcd34d"></i>Mưa / Nắng gắt / Đông</span>
            </div>
          </div>
          <div class="months-strip">${monthsStripHTML}</div>
          <p style="font-size:0.85rem;color:var(--ink-muted);">${guide.weatherSummary || ''}</p>
        </div>

        <div class="guide-cards-grid">
          <div class="guide-info-card">
            <h4 id="guideArrivalTitle">${activeTransportOpt.icon} Cách đến (${activeTransportOpt.label})</h4>
            <div id="guideSelectedTransportBox" style="background:var(--primary-soft);color:var(--primary);padding:8px 10px;border-radius:8px;font-size:0.8rem;font-weight:600;margin-bottom:8px;">
              <strong>Đang chọn: ${activeTransportOpt.icon} ${activeTransportOpt.label}</strong> (${activeTransportOpt.duration}) — ${activeTransportOpt.note}
            </div>
            <p>${guide.airportAndArrival || ''}</p>
          </div>
          <div class="guide-info-card">
            <h4>🚕 Đi lại nội đô & Ứng dụng cần tải</h4>
            <p>${guide.localTransport || ''}</p>
          </div>
          <div class="guide-info-card">
            <h4>💳 Tiền tệ, Thanh toán & SIM / Ổ cắm</h4>
            <p>${guide.currencyAndSim || ''}</p>
          </div>
        </div>

        <h4 style="font-size:1rem;margin-top:18px;">🛏️ Gợi ý khu vực nên đặt khách sạn / homestay</h4>
        <div class="stay-areas-grid">
          ${(guide.stayAreas || [])
            .map(
              (st) => `
            <div class="stay-area-card">
              <h5>📍 ${st.area}</h5>
              <div class="stay-area-price">💰 ${st.priceRange}</div>
              <p>${st.vibe}</p>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px;">
                <div class="stay-area-best" style="flex:1;">🎯 ${st.bestFor}</div>
                <a class="inline-ext-link" href="${buildMapsPlaceUrl(st.area, dest)}" target="_blank" rel="noopener noreferrer">🗺️ Maps ↗</a>
              </div>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="warnings-packing-grid">
          <div class="scam-box">
            <h4>⚠️ Lưu ý quan trọng & Tránh "bẫy" du lịch</h4>
            <ul>
              ${(guide.scamWarnings || []).map((w) => `<li>• ${w}</li>`).join('')}
            </ul>
          </div>
          <div class="packing-box">
            <h4>🎒 Checklist hành lý cần chuẩn bị (bấm để đánh dấu)</h4>
            <div class="packing-list" id="packingChecklistBox"></div>
          </div>
        </div>
      </div>

      <!-- =====================================
           SECTION 3: ATTRACTIONS, REAL RESTAURANTS & PRICE TABLES
           ===================================== -->
      <div class="detail-section" id="sec-prices">
        <div class="detail-section-header">
          <h3>📸 Điểm tham quan chi tiết, Quán ăn thật & Bảng giá tham khảo</h3>
        </div>

        <h4 style="font-size:0.98rem;margin-bottom:10px;">📍 Các tọa độ nhất định phải ghé</h4>
        <div class="rich-cards-grid">
          ${(dest.highlightsDetailed || [])
            .map(
              (h) => `
            <div class="attraction-card">
              <div class="attraction-top">
                <h5>${h.name}</h5>
                <span class="price-pill-sm">${h.ticketText}</span>
              </div>
              <div class="attraction-meta">
                <span>📌 ${h.area}</span>
                <span>⏳ ${h.duration}</span>
                <span>🕒 Đẹp nhất: ${h.bestTime}</span>
              </div>
              <p style="margin-bottom:8px;">${h.desc}</p>
              <a class="inline-ext-link" href="${buildMapsPlaceUrl(h.name, dest)}" target="_blank" rel="noopener noreferrer">🗺️ Mở trên Google Maps ↗</a>
            </div>
          `
            )
            .join('')}
        </div>

        <h4 style="font-size:0.98rem;margin-bottom:10px;">🍜 Đặc sản trứ danh & Địa chỉ quán ăn nổi tiếng</h4>
        <div class="rich-cards-grid">
          ${(dest.signatureFoods || [])
            .map(
              (f) => `
            <div class="food-card">
              <div class="food-top">
                <h5>🥢 ${f.dish}</h5>
                <span class="price-pill-sm">${f.priceRange}</span>
              </div>
              <div class="food-address">📍 Quán gợi ý: ${f.places}</div>
              <p style="margin-bottom:8px;">${f.note}</p>
              <a class="inline-ext-link" href="${buildMapsPlaceUrl(f.places.split('hoặc')[0], dest)}" target="_blank" rel="noopener noreferrer">📍 Chỉ đường tới quán ↗</a>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="price-tables-grid">
          <div class="ref-table-card">
            <h4>🏨 Bảng giá phòng thực tế theo phân khúc</h4>
            <table class="ref-table">
              <tbody>
                ${(prices.accommodations || [])
                  .map(
                    (acc) => `
                  <tr>
                    <td>
                      <strong>${acc.tier}</strong>
                      <div class="muted" style="font-size:0.76rem;margin-top:2px;">VD: ${acc.example}</div>
                    </td>
                    <td style="text-align:right;font-weight:700;color:var(--primary);white-space:nowrap;">${acc.range}</td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>

          <div class="ref-table-card">
            <h4>🚕 Bảng giá di chuyển & Vé tham quan lẻ</h4>
            <table class="ref-table">
              <tbody>
                ${(prices.transportCosts || [])
                  .map(
                    (tr) => `
                  <tr>
                    <td>${tr.item}</td>
                    <td style="text-align:right;font-weight:700;white-space:nowrap;">${tr.price}</td>
                  </tr>
                `
                  )
                  .join('')}
                ${(prices.tickets || [])
                  .slice(0, 4)
                  .map(
                    (tk) => `
                  <tr>
                    <td>
                      🎟️ ${tk.name}
                      <div class="muted" style="font-size:0.74rem;">${tk.note}</div>
                    </td>
                    <td style="text-align:right;font-weight:700;color:var(--purple);white-space:nowrap;">
                      <div>${tk.priceVND > 0 ? formatFullVND(tk.priceVND) : 'Miễn phí'}</div>
                      ${
                        tk.priceVND > 0
                          ? `<a class="inline-ext-link inline-klook-link" style="margin-top:4px;" href="${buildKlookTicketUrl(tk.name, dest)}" target="_blank" rel="noopener noreferrer">Đặt Klook ↗</a>`
                          : ''
                      }
                    </td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- =====================================
           SECTION 4: INTERACTIVE COST CUSTOMIZER STUDIO
           ===================================== -->
      <div class="detail-section" id="sec-cost">
        <div class="detail-section-header">
          <h3>🎛️ Trình tinh chỉnh chi phí chuyến đi</h3>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn btn-ghost btn-xs" id="resetPlanBtn">↺ Khôi phục mức gốc</button>
            <button type="button" class="btn btn-outline btn-xs" id="copyPlanBtn">📋 Sao chép dự toán</button>
          </div>
        </div>

        <div class="cost-studio">
          <div class="tier-selector" id="tierSelector">
            <button type="button" class="tier-btn" data-tier="saver">
              <strong>🎒 Tiết kiệm</strong>
              <span>Homestay, ăn bản địa, săn vé rẻ</span>
            </button>
            <button type="button" class="tier-btn" data-tier="standard">
              <strong>⭐ Tiêu chuẩn</strong>
              <span>Khách sạn 3–4*, thoải mái, cân bằng</span>
            </button>
            <button type="button" class="tier-btn" data-tier="luxury">
              <strong>✨ Nghỉ dưỡng</strong>
              <span>Resort / 5*, ẩm thực cao cấp, xe riêng</span>
            </button>
            <button type="button" class="tier-btn" data-tier="custom">
              <strong>🛠️ Tự chỉnh tay</strong>
              <span>Tùy biến chi tiết từng hạng mục</span>
            </button>
          </div>

          <div class="trip-params-grid">
            <div class="param-card">
              <label>🗓️ Thời lượng</label>
              <div class="stepper-control">
                <button type="button" class="stepper-btn" data-step="days" data-delta="-1">−</button>
                <span class="stepper-val" id="paramDaysVal">${plan.days}N${Math.max(1, plan.days - 1)}Đ</span>
                <button type="button" class="stepper-btn" data-step="days" data-delta="1">+</button>
              </div>
            </div>

            <div class="param-card">
              <label>👥 Số người đi</label>
              <div class="stepper-control">
                <button type="button" class="stepper-btn" data-step="people" data-delta="-1">−</button>
                <span class="stepper-val" id="paramPeopleVal">${plan.people} người</span>
                <button type="button" class="stepper-btn" data-step="people" data-delta="1">+</button>
              </div>
            </div>

            <div class="param-card">
              <label>🛏️ Số phòng lưu trú</label>
              <div class="stepper-control">
                <button type="button" class="stepper-btn" data-step="rooms" data-delta="-1">−</button>
                <span class="stepper-val" id="paramRoomsVal">${plan.rooms} phòng</span>
                <button type="button" class="stepper-btn" data-step="rooms" data-delta="1">+</button>
              </div>
            </div>

            <div class="param-card">
              <label for="targetBudgetInput">🎯 Ngân sách mục tiêu / người</label>
              <div class="target-budget-input-wrap">
                <input type="text" id="targetBudgetInput" class="vnd-input" value="${formatNumberInput(plan.targetPerPerson)}" />
                <span class="muted" style="font-size:0.78rem;font-weight:700;">đ</span>
              </div>
            </div>
          </div>

          <div class="studio-main-grid">
            <div>
              <div class="category-sliders-list">
                <!-- Multi-Modal Round-Trip Transport -->
                <div class="cat-control-card" id="card-flight">
                  <div class="transport-mode-picker">
                    <span class="transport-picker-label">🚦 Chọn phương tiện di chuyển tới ${dest.name}:</span>
                    <div class="transport-mode-pills" id="transportModePills">
                      ${transportOptions
                        .map(
                          (opt) => `
                        <button type="button" class="tmode-btn ${opt.mode === activeTransportOpt.mode ? 'active' : ''}" data-tmode="${opt.mode}">
                          <strong>${opt.icon} ${opt.label}</strong>
                          <small>~${formatVND(opt.costVND)} • ${opt.duration}</small>
                        </button>
                      `
                        )
                        .join('')}
                    </div>
                    <div class="transport-active-note" id="transportActiveNote">
                      ${activeTransportOpt.icon} <strong>${activeTransportOpt.label}:</strong> ${activeTransportOpt.note}
                    </div>
                  </div>

                  <div class="cat-card-top">
                    <div class="cat-title-wrap">
                      <input type="checkbox" class="cat-toggle" data-cat-toggle="flight" ${plan.enabled.flight ? 'checked' : ''} />
                      <span class="cat-color-dot" style="background:#2563eb"></span>
                      <div>
                        <strong id="transportCatTitle">${activeTransportOpt.icon} Chi phí ${activeTransportOpt.label}</strong>
                        <div class="cat-unit-hint" id="transportUnitHint">Đơn giá ${activeTransportOpt.unitLabel}</div>
                      </div>
                    </div>
                    <div class="cat-input-group">
                      <input type="text" class="cat-number-input" data-cat-input="flightPerPerson" value="${formatNumberInput(plan.units.flightPerPerson)}" />
                      <span class="muted" style="font-size:0.75rem;">đ</span>
                    </div>
                  </div>
                  <input type="range" class="styled-range" data-cat-range="flightPerPerson" min="${bounds.flight.min}" max="${bounds.flight.max}" step="${bounds.flight.step}" value="${plan.units.flightPerPerson}" />
                  <div class="cat-sub-total">
                    <span id="subHint-flight">—</span>
                    <strong id="subTotal-flight">—</strong>
                  </div>
                </div>

                <!-- Stay -->
                <div class="cat-control-card" id="card-stay">
                  <div class="cat-card-top">
                    <div class="cat-title-wrap">
                      <input type="checkbox" class="cat-toggle" data-cat-toggle="stay" ${plan.enabled.stay ? 'checked' : ''} />
                      <span class="cat-color-dot" style="background:#0d7a71"></span>
                      <div>
                        <strong>🏨 Lưu trú khách sạn / homestay</strong>
                        <div class="cat-unit-hint">Giá 1 phòng / 1 đêm (tự nhân số phòng & số đêm)</div>
                      </div>
                    </div>
                    <div class="cat-input-group">
                      <input type="text" class="cat-number-input" data-cat-input="stayPerRoomNight" value="${formatNumberInput(plan.units.stayPerRoomNight)}" />
                      <span class="muted" style="font-size:0.75rem;">đ</span>
                    </div>
                  </div>
                  <input type="range" class="styled-range" data-cat-range="stayPerRoomNight" min="${bounds.stay.min}" max="${bounds.stay.max}" step="${bounds.stay.step}" value="${plan.units.stayPerRoomNight}" />
                  <div class="cat-sub-total">
                    <span id="subHint-stay">—</span>
                    <strong id="subTotal-stay">—</strong>
                  </div>
                </div>

                <!-- Food -->
                <div class="cat-control-card" id="card-food">
                  <div class="cat-card-top">
                    <div class="cat-title-wrap">
                      <input type="checkbox" class="cat-toggle" data-cat-toggle="food" ${plan.enabled.food ? 'checked' : ''} />
                      <span class="cat-color-dot" style="background:#e85d42"></span>
                      <div>
                        <strong>🍜 Ăn uống & Cà phê</strong>
                        <div class="cat-unit-hint">Mức chi / 1 người / 1 ngày</div>
                      </div>
                    </div>
                    <div class="cat-input-group">
                      <input type="text" class="cat-number-input" data-cat-input="foodPerPersonDay" value="${formatNumberInput(plan.units.foodPerPersonDay)}" />
                      <span class="muted" style="font-size:0.75rem;">đ</span>
                    </div>
                  </div>
                  <input type="range" class="styled-range" data-cat-range="foodPerPersonDay" min="${bounds.food.min}" max="${bounds.food.max}" step="${bounds.food.step}" value="${plan.units.foodPerPersonDay}" />
                  <div class="cat-sub-total">
                    <span id="subHint-food">—</span>
                    <strong id="subTotal-food">—</strong>
                  </div>
                </div>

                <!-- Transport -->
                <div class="cat-control-card" id="card-transport">
                  <div class="cat-card-top">
                    <div class="cat-title-wrap">
                      <input type="checkbox" class="cat-toggle" data-cat-toggle="transport" ${plan.enabled.transport ? 'checked' : ''} />
                      <span class="cat-color-dot" style="background:#d97706"></span>
                      <div>
                        <strong>🚕 Đi lại tại điểm đến</strong>
                        <div class="cat-unit-hint">Thuê xe máy, tàu điện, taxi / 1 người / ngày</div>
                      </div>
                    </div>
                    <div class="cat-input-group">
                      <input type="text" class="cat-number-input" data-cat-input="transportPerPersonDay" value="${formatNumberInput(plan.units.transportPerPersonDay)}" />
                      <span class="muted" style="font-size:0.75rem;">đ</span>
                    </div>
                  </div>
                  <input type="range" class="styled-range" data-cat-range="transportPerPersonDay" min="${bounds.transport.min}" max="${bounds.transport.max}" step="${bounds.transport.step}" value="${plan.units.transportPerPersonDay}" />
                  <div class="cat-sub-total">
                    <span id="subHint-transport">—</span>
                    <strong id="subTotal-transport">—</strong>
                  </div>
                </div>

                <!-- Activities + Interactive Real Ticket Checkboxes -->
                <div class="cat-control-card" id="card-activities">
                  <div class="cat-card-top">
                    <div class="cat-title-wrap">
                      <input type="checkbox" class="cat-toggle" data-cat-toggle="activities" ${plan.enabled.activities ? 'checked' : ''} />
                      <span class="cat-color-dot" style="background:#7c3aed"></span>
                      <div>
                        <strong>🎟️ Vé tham quan & Vui chơi</strong>
                        <div class="cat-unit-hint">Tổng vé trọn chuyến / 1 người (kéo hoặc tích chọn vé thật bên dưới)</div>
                      </div>
                    </div>
                    <div class="cat-input-group">
                      <input type="text" class="cat-number-input" data-cat-input="activitiesPerPersonTrip" value="${formatNumberInput(plan.units.activitiesPerPersonTrip)}" />
                      <span class="muted" style="font-size:0.75rem;">đ</span>
                    </div>
                  </div>
                  <input type="range" class="styled-range" data-cat-range="activitiesPerPersonTrip" min="${bounds.activities.min}" max="${bounds.activities.max}" step="${bounds.activities.step}" value="${plan.units.activitiesPerPersonTrip}" />
                  <div class="cat-sub-total">
                    <span id="subHint-activities">Trọn chuyến / người</span>
                    <strong id="subTotal-activities">—</strong>
                  </div>

                  ${
                    paidTickets.length > 0
                      ? `
                    <div class="ticket-picker-box">
                      <span class="ticket-picker-label">🎫 Tích chọn vé thực tế để tự cộng tổng vé:</span>
                      <div class="ticket-picker-list" id="realTicketsChecklist">
                        ${paidTickets
                          .map((tk) => {
                            const checked = (plan.selectedTickets || []).includes(tk.idx);
                            return `
                            <label class="ticket-check-row">
                              <span class="ticket-check-left">
                                <input type="checkbox" data-real-ticket="${tk.idx}" data-ticket-price="${tk.priceVND}" ${checked ? 'checked' : ''} />
                                <span>${tk.name}</span>
                              </span>
                              <span class="ticket-check-price">${formatFullVND(tk.priceVND)}</span>
                            </label>
                          `;
                          })
                          .join('')}
                      </div>
                    </div>
                  `
                      : ''
                  }
                </div>

                <!-- Buffer % -->
                <div class="cat-control-card">
                  <div class="cat-card-top">
                    <div class="cat-title-wrap">
                      <span class="cat-color-dot" style="background:#059669"></span>
                      <div>
                        <strong>🛡️ Quỹ dự phòng phát sinh (%)</strong>
                        <div class="cat-unit-hint">Dự trù mua sắm nhẹ, chênh lệch tỷ giá, phát sinh</div>
                      </div>
                    </div>
                    <strong id="bufferPctReadout" style="color:var(--emerald);font-size:0.9rem;">${plan.bufferPct}%</strong>
                  </div>
                  <input type="range" class="styled-range" id="bufferPctRange" min="0" max="30" step="1" value="${plan.bufferPct}" />
                  <div class="cat-sub-total">
                    <span>Cộng thêm theo tổng chi phí chính</span>
                    <strong id="subTotal-buffer">—</strong>
                  </div>
                </div>
              </div>

              <!-- Custom Extra Expense Items -->
              <div class="custom-expenses-box">
                <div class="custom-expenses-header">
                  <strong>➕ Khoản chi riêng (Visa, Mua quà, Bảo hiểm...)</strong>
                  <span class="muted" style="font-size:0.75rem;">Tính trên 1 người</span>
                </div>
                <div class="custom-expense-list" id="extraItemsList"></div>
                <div class="add-expense-form">
                  <input type="text" id="newExtraName" placeholder="VD: Xin Visa, Mua quà..." />
                  <input type="text" id="newExtraAmount" placeholder="Số tiền (đ)" />
                  <button type="button" class="btn btn-soft btn-xs" id="addExtraItemBtn">+ Thêm</button>
                </div>
              </div>
            </div>

            <!-- Right: Sticky Visual Donut & Summary Panel -->
            <div class="studio-visual-panel">
              <div class="grand-total-hero">
                <div class="muted" style="font-size:0.78rem;font-weight:600;">CHI PHÍ DỰ KIẾN MỖI NGƯỜI</div>
                <div class="per-person-highlight" id="livePerPersonDisplay">—</div>
                <div class="group-total-sub" id="liveGroupTotalDisplay">—</div>
              </div>

              <div class="budget-status-banner ok" id="budgetStatusBanner">
                <span id="budgetStatusText">—</span>
                <button type="button" class="btn btn-xs btn-outline hidden" id="autoOptimizeBtn" style="background:#fff;">Tối ưu ngay</button>
              </div>

              <div class="donut-wrap">
                <div class="donut-svg-box">
                  <svg class="donut-svg" viewBox="0 0 168 168">
                    <circle cx="84" cy="84" r="${RADIUS}" fill="none" stroke="#f1efe8" stroke-width="22"></circle>
                    ${CATEGORY_META.map(
                      (c) =>
                        `<circle class="donut-seg" id="seg-${c.key}" data-seg-key="${c.key}" cx="84" cy="84" r="${RADIUS}" stroke="${c.color}" stroke-dasharray="0 ${CIRCUM}" stroke-dashoffset="0"></circle>`
                    ).join('')}
                  </svg>
                  <div class="donut-center">
                    <small id="donutCenterLabel">Trung bình / ngày</small>
                    <strong id="donutCenterValue">—</strong>
                  </div>
                </div>

                <div class="donut-legend" id="donutLegend">
                  ${CATEGORY_META.map(
                    (c) => `
                    <div class="legend-row" data-legend-key="${c.key}">
                      <span class="cat-color-dot" style="background:${c.color}"></span>
                      <span>${c.icon} ${c.label}</span>
                      <strong id="legVal-${c.key}">—</strong>
                      <span class="legend-pct" id="legPct-${c.key}">0%</span>
                    </div>
                  `
                  ).join('')}
                </div>
              </div>

              <div class="studio-actions">
                <button type="button" class="btn btn-primary btn-sm" id="copySummaryMainBtn">📋 Sao chép bảng dự toán</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="detail-footer-actions">
        <button type="button" class="btn btn-primary btn-sm" id="detailAddTripBtn">
          ${(state.multiTrip.stops || []).some((s) => s.id === dest.id) ? '🗺️ Đang trong hành trình đa điểm (Mở xem)' : '🗺️ Ghép vào hành trình đa điểm'}
        </button>
        <button type="button" class="btn ${isFav ? 'btn-accent' : 'btn-outline'} btn-sm" id="detailFavBtn">
          ${isFav ? '❤️ Đã lưu vào Yêu thích' : '🤍 Lưu vào Yêu thích'}
        </button>
        <button type="button" class="btn ${isComp ? 'btn-primary' : 'btn-outline'} btn-sm" id="detailCompareBtn">
          ${isComp ? '⚖️ Đang trong danh sách so sánh' : '⚖️ Thêm vào So sánh'}
        </button>
      </div>
    </div>
  `;

  // =========================================================
  // RENDER OUTFIT STYLIST, BOOKING HUB & DYNAMIC PACKING LIST
  // =========================================================
  let currentAudience = state.outfitPrefs?.audience || 'female';
  let currentVibe = state.outfitPrefs?.vibe || null;
  let currentWeatherMode = 'auto';
  let activeMixSlot = 'top';
  let customColorMix = { top: null, bottom: null, accent: null };

  function renderPackingChecklist() {
    const box = document.getElementById('packingChecklistBox');
    if (!box) return;
    const baseItems = guide.packingChecklist || [];
    const extraItems = state.packingExtras[dest.id] || [];
    const allItems = [...baseItems, ...extraItems];
    const checkedArr = state.packingChecked[dest.id] || [];

    box.innerHTML = allItems
      .map((item, pIdx) => {
        const isChecked = checkedArr.includes(pIdx);
        return `
        <label class="packing-item ${isChecked ? 'checked' : ''}">
          <input type="checkbox" data-pack-idx="${pIdx}" ${isChecked ? 'checked' : ''} />
          <span>${item}</span>
        </label>
      `;
      })
      .join('');
  }

  function renderOutfitStudio() {
    const root = document.getElementById('outfitStudioRoot');
    if (!root) return;
    const curOpt = getSelectedTransportOption(dest, plan);
    const rec = getOutfitRecommendation(dest, currentAudience, currentVibe, {
      weatherMode: currentWeatherMode,
      checkInDate: state.checkInDate,
      days: plan.days,
      transportMode: curOpt.mode
    });
    currentVibe = rec.activeVibe;

    const sw = rec.palette.swatches;
    const topSw = customColorMix.top || sw[0];
    const bottomSw = customColorMix.bottom || sw[1] || sw[0];
    const accentSw = customColorMix.accent || sw[2] || sw[0];
    const mixScore = evaluateColorMix(topSw.hex, bottomSw.hex, accentSw.hex, rec.palette);
    const isFemale = rec.audience === 'female';
    const isCouple = rec.audience === 'couple';

    root.innerHTML = `
      <div class="outfit-controls-row">
        <div>
          <strong style="font-size:0.86rem;display:block;margin-bottom:6px;">1. Phối đồ cho:</strong>
          <div class="audience-switch" id="outfitAudienceSwitch">
            ${OUTFIT_AUDIENCES.map(
              (a) =>
                `<button type="button" class="audience-btn ${a.id === rec.audience ? 'active' : ''}" data-audience="${a.id}">${a.icon} ${a.label}</button>`
            ).join('')}
          </div>
        </div>
        <div class="muted" style="font-size:0.8rem;">
          🌡️ <strong>Nguyên tắc layer:</strong> ${rec.formula.layerNote}
        </div>
      </div>

      <div class="outfit-weather-strip" id="outfitWeatherStrip">
        <strong style="font-size:0.82rem;margin-right:4px;">2. Thời tiết chuyến đi:</strong>
        ${WEATHER_MODES.map(
          (w) =>
            `<button type="button" class="mt-mini-pill ${currentWeatherMode === w.id ? 'active' : ''}" data-outfit-weather="${w.id}">${w.icon} ${w.label}</button>`
        ).join('')}
      </div>

      <strong style="font-size:0.86rem;display:block;margin-bottom:8px;">3. Chọn gu ăn mặc của bạn:</strong>
      <div class="vibe-grid" id="outfitVibeGrid">
        ${rec.audienceVibes.map((v) => {
          const isBest = rec.recommendedVibes.includes(v.id);
          return `
            <button type="button" class="vibe-card-btn ${v.id === rec.activeVibe ? 'active' : ''}" data-vibe="${v.id}">
              ${isBest ? '<span class="vibe-best-tag">✨ Hợp cảnh nhất</span>' : ''}
              <strong>${v.icon} ${v.label}</strong>
              <span>${v.short}</span>
            </button>
          `;
        }).join('')}
      </div>

      <!-- INTERACTIVE VISUAL FLATLAY MIX & MATCH STUDIO -->
      <div class="flatlay-studio-grid">
        <div class="flatlay-stage" style="background-image:url('${dest.image}')">
          <div class="flatlay-stage-inner">
            <span class="flatlay-score-pill">✨ Độ ăn ảnh trên nền ${dest.name}: ${mixScore.score}/100</span>
            <svg viewBox="0 0 220 190" width="210" height="182" aria-label="Minh họa phối màu outfit">
              <path d="M56 26 L88 18 L110 34 L132 18 L164 26 L184 72 L158 84 L148 56 L148 112 L72 112 L72 56 L62 84 L36 72 Z"
                fill="${accentSw.hex}" stroke="rgba(255,255,255,0.85)" stroke-width="2.2" opacity="0.95" />
              <path d="M84 22 L110 38 L136 22 L144 96 L76 96 Z"
                fill="${topSw.hex}" stroke="rgba(18,33,44,0.22)" stroke-width="1.6" />
              ${
                isFemale
                  ? `<path d="M76 98 L144 98 L162 174 L58 174 Z" fill="${bottomSw.hex}" stroke="rgba(255,255,255,0.85)" stroke-width="2" />`
                  : `<path d="M76 98 L144 98 L148 174 L118 174 L110 132 L102 174 L72 174 Z" fill="${bottomSw.hex}" stroke="rgba(255,255,255,0.85)" stroke-width="2" />`
              }
              <rect x="158" y="118" width="38" height="32" rx="7" fill="${accentSw.hex}" stroke="#fff" stroke-width="2" />
              <path d="M167 118 C167 104, 187 104, 187 118" fill="none" stroke="#fff" stroke-width="2.2" />
              ${isCouple ? `<circle cx="38" cy="136" r="16" fill="${topSw.hex}" stroke="#fff" stroke-width="2" /><text x="38" y="141" text-anchor="middle" font-size="14">💑</text>` : ''}
            </svg>
            <div class="flatlay-color-legend">
              <span><i style="background:${topSw.hex}"></i>Áo: ${topSw.name}</span>
              <span><i style="background:${bottomSw.hex}"></i>${isFemale ? 'Váy/Quần' : 'Quần'}: ${bottomSw.name}</span>
              <span><i style="background:${accentSw.hex}"></i>Khoác/Túi: ${accentSw.name}</span>
            </div>
          </div>
        </div>

        <div class="flatlay-mixer-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <strong style="font-size:0.9rem;">🎨 Tự Mix & Match màu trên nền ${dest.name}</strong>
            <span class="muted" style="font-size:0.76rem;">Bối cảnh: ${rec.palette.backdrop}</span>
          </div>

          <div class="mixer-slot-tabs" id="outfitMixSlotTabs">
            <button type="button" class="mixer-slot-btn ${activeMixSlot === 'top' ? 'active' : ''}" data-mix-slot="top">👕 Đổi màu Áo</button>
            <button type="button" class="mixer-slot-btn ${activeMixSlot === 'bottom' ? 'active' : ''}" data-mix-slot="bottom">👖 Đổi màu ${isFemale ? 'Váy / Quần' : 'Quần'}</button>
            <button type="button" class="mixer-slot-btn ${activeMixSlot === 'accent' ? 'active' : ''}" data-mix-slot="accent">🧥 Đổi màu Khoác & Túi</button>
          </div>

          <div class="swatch-strip" id="outfitSwatchPicker">
            ${sw
              .map((item, sIdx) => {
                const currentChosen = activeMixSlot === 'top' ? topSw : activeMixSlot === 'bottom' ? bottomSw : accentSw;
                const isSel = currentChosen.hex === item.hex;
                return `
                <button type="button" class="swatch-btn ${isSel ? 'active' : ''}" data-pick-swatch="${sIdx}">
                  <div class="swatch-circle" style="background:${item.hex}" title="${item.name} (${item.hex})"></div>
                  <span>${item.name}</span>
                </button>
              `;
              })
              .join('')}
          </div>

          <div class="outfit-photo-tip">
            <div><strong>${mixScore.verdict}</strong></div>
            <div style="margin-top:4px;"><strong>📸 Mẹo chụp ảnh:</strong> ${rec.palette.photoTip}</div>
            ${rec.formula.transportTip ? `<div style="margin-top:4px;color:var(--primary);font-weight:600;">${rec.formula.transportTip}</div>` : ''}
          </div>
        </div>
      </div>

      <!-- 4-PIECE FORMULA -->
      <div class="outfit-formula-grid">
        <div class="formula-box">
          <h5>👕 Áo & Lớp khoác (${topSw.name} / ${accentSw.name})</h5>
          <p>${rec.formula.top}</p>
        </div>
        <div class="formula-box">
          <h5>👖 ${isFemale ? 'Quần / Chân váy' : rec.audience === 'male' ? 'Quần' : 'Quần / Váy đôi'} (${bottomSw.name})</h5>
          <p>${rec.formula.bottom}</p>
        </div>
        <div class="formula-box">
          <h5>👟 Giày dép phù hợp địa hình</h5>
          <p>${rec.formula.shoes}</p>
        </div>
        <div class="formula-box">
          <h5>🕶️ Phụ kiện tạo điểm nhấn</h5>
          <p>${rec.formula.accessories}</p>
        </div>
      </div>

      <!-- DAY-BY-DAY LOOKBOOK SYNCED TO REAL ITINERARY -->
      <strong style="font-size:0.88rem;display:block;margin-bottom:8px;">📆 Lookbook phối đồ theo từng ngày lịch trình tại ${dest.name}:</strong>
      <div class="lookbook-days-grid">
        ${rec.dayLookbook
          .map(
            (dl) => `
          <div class="lookbook-day-card">
            <div class="lookbook-day-head">
              <span class="day-badge" style="font-size:0.72rem;padding:2px 8px;">Ngày ${dl.day}</span>
              <span class="muted" style="font-size:0.74rem;font-weight:700;">${dl.spotContext}</span>
              <span class="lookbook-dots" title="${dl.colors.map((c) => c.name).join(' + ')}">
                ${dl.colors.map((c) => `<i style="background:${c.hex}"></i>`).join('')}
              </span>
            </div>
            <strong style="font-size:0.82rem;color:var(--ink);">${dl.title}</strong>
            <p style="font-size:0.79rem;color:var(--ink-muted);margin:0;">${rec.audience === 'male' ? '👔' : isCouple ? '💑' : '👗'} ${dl.outfitAdvice}</p>
            <div style="font-size:0.76rem;color:var(--primary);font-weight:600;">👟 ${dl.shoeAdvice}</div>
          </div>
        `
          )
          .join('')}
      </div>

      <!-- CAPSULE WARDROBE & DESTINATION DO'S / DON'TS -->
      <div class="capsule-dont-grid">
        <div class="capsule-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <strong style="font-size:0.86rem;">🧳 Tủ đồ Capsule tối ưu cho ${rec.capsule.days} ngày</strong>
            <span class="partner-badge" style="background:var(--primary-soft);color:var(--primary);">
              ${rec.capsule.outfitsPossible} cách phối • ~${rec.capsule.estWeightKg} kg ${rec.capsule.fitsCarryOn ? '(Vừa xách tay 7kg!)' : ''}
            </span>
          </div>
          <div class="capsule-list">
            ${rec.capsule.items
              .map(
                (it) => `
              <div class="capsule-item">
                <strong>${it.icon} ${it.count}</strong>
                <span class="muted">${it.detail}</span>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="dont-card">
          <strong style="font-size:0.86rem;color:var(--accent);display:block;margin-bottom:6px;">🚫 Nên tránh riêng tại ${dest.name}</strong>
          ${
            rec.avoidColors.length > 0
              ? `<div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;">${rec.avoidColors.map((c) => `<span class="stop-custom-badge">✕ ${c}</span>`).join('')}</div>`
              : ''
          }
          <p style="font-size:0.81rem;color:var(--ink);line-height:1.55;margin:0;">${rec.avoidNote}</p>
        </div>
      </div>

      <div class="outfit-actions-bar">
        <button type="button" class="btn btn-primary btn-sm" id="addOutfitToPackingBtn">➕ Thêm trọn bộ vào Checklist hành lý</button>
        <button type="button" class="btn btn-outline btn-sm" id="copyOutfitPlanBtn">📋 Copy Lookbook từng ngày</button>
        <a class="btn btn-outline btn-sm" href="${rec.pinterestUrl}" target="_blank" rel="noopener noreferrer">📌 Xem ảnh mẫu Pinterest ↗</a>
        <a class="btn btn-outline btn-sm" href="${rec.shopeeUrl}" target="_blank" rel="noopener noreferrer">🛍️ Tìm đồ trên Shopee ↗</a>
      </div>
    `;

    root.querySelector('#outfitAudienceSwitch')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-audience]');
      if (!btn) return;
      currentAudience = btn.dataset.audience;
      state.outfitPrefs = { audience: currentAudience, vibe: currentVibe };
      saveStorage('vivu_outfit_prefs_v1', state.outfitPrefs);
      renderOutfitStudio();
    });

    root.querySelector('#outfitWeatherStrip')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-outfit-weather]');
      if (!btn) return;
      currentWeatherMode = btn.dataset.outfitWeather;
      renderOutfitStudio();
    });

    root.querySelector('#outfitVibeGrid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-vibe]');
      if (!btn) return;
      currentVibe = btn.dataset.vibe;
      state.outfitPrefs = { audience: currentAudience, vibe: currentVibe };
      saveStorage('vivu_outfit_prefs_v1', state.outfitPrefs);
      renderOutfitStudio();
    });

    root.querySelector('#outfitMixSlotTabs')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mix-slot]');
      if (!btn) return;
      activeMixSlot = btn.dataset.mixSlot;
      renderOutfitStudio();
    });

    root.querySelector('#outfitSwatchPicker')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pick-swatch]');
      if (!btn) return;
      const picked = sw[Number(btn.dataset.pickSwatch)];
      if (!picked) return;
      customColorMix[activeMixSlot] = picked;
      renderOutfitStudio();
    });

    root.querySelector('#copyOutfitPlanBtn')?.addEventListener('click', async () => {
      const lines = [
        `👗 LOOKBOOK PHỐI ĐỒ ${dest.name.toUpperCase()} (${rec.audienceLabel} • ${rec.vibeLabel})`,
        `🎨 Bảng màu chọn: Áo ${topSw.name} + Quần/Váy ${bottomSw.name} + Khoác/Túi ${accentSw.name} (${mixScore.score}/100 điểm ăn ảnh)`,
        `🧳 Capsule ${rec.capsule.days} ngày (~${rec.capsule.estWeightKg}kg): ${rec.capsule.items.map((i) => i.count).join(' • ')}`,
        `🚫 Lưu ý tránh: ${rec.avoidNote}`,
        ...rec.dayLookbook.map((d) => `\n• Ngày ${d.day} (${d.title}):\n  - Set: ${d.outfitAdvice}\n  - Giày: ${d.shoeAdvice}`)
      ];
      try {
        await navigator.clipboard.writeText(lines.join('\n'));
        showToast('📋 Đã sao chép trọn bộ Lookbook phối đồ từng ngày!');
      } catch {
        showToast('Đã tạo Lookbook phối đồ!');
      }
    });

    root.querySelector('#addOutfitToPackingBtn')?.addEventListener('click', () => {
      const existing = state.packingExtras[dest.id] || [];
      const toAdd = rec.formula.suggestedPackingItems.filter((item) => !existing.includes(item));
      if (toAdd.length === 0) {
        showToast('🎒 Set đồ này đã có sẵn trong Checklist hành lý rồi!');
        return;
      }
      state.packingExtras[dest.id] = [...existing, ...toAdd];
      saveStorage('vivu_packing_extras_v1', state.packingExtras);
      renderPackingChecklist();
      showToast(`🎒 Đã thêm ${toAdd.length} mục phối đồ (${rec.vibeLabel}) vào Checklist hành lý!`);
    });
  }

  function renderBookingHub() {
    const grid = document.getElementById('bookingPartnersGrid');
    const pills = document.getElementById('bookingSyncPills');
    const outLabel = document.getElementById('bookingCheckOutLabel');
    if (!grid) return;

    const calc = computePlanBreakdown(dest, plan);
    const checkIn = state.checkInDate || getDefaultCheckInDate(14);
    const checkOut = addDaysToISO(checkIn, calc.nights);

    if (outLabel) outLabel.textContent = `→ Ngày về: ${checkOut} (${calc.nights} đêm)`;
    if (pills) {
      pills.innerHTML = `
        <span>${calc.transportOpt.icon} ${calc.transportOpt.label}</span>
        <span>🗓️ ${calc.days}N${calc.nights}Đ</span>
        <span>👥 ${calc.people} khách</span>
        <span>🛏️ ${calc.rooms} phòng</span>
      `;
    }

    const routeMetaEl = document.getElementById('livePricesRouteMeta');
    if (routeMetaEl) {
      const airInfo = getRouteAirportInfo(dest.id, state.originCity);
      routeMetaEl.innerHTML = airInfo.sameAirport
        ? `<strong>🏨 ${dest.name}</strong> • <span>${checkIn} → ${checkOut}</span> • <span>${calc.people} khách</span>`
        : `<strong>✈️ ${airInfo.originIata} → ${airInfo.destIata}</strong> <span>(${airInfo.airportName})</span> • <span>${checkIn} → ${checkOut}</span>`;
    }

    const partners = buildBookingPartners(dest, {
      checkIn,
      nights: calc.nights,
      people: calc.people,
      rooms: calc.rooms,
      transportMode: calc.transportOpt.mode === 'flight-saver' ? 'flight' : calc.transportOpt.mode,
      originId: state.originCity
    });

    grid.innerHTML = partners
      .map(
        (p) => `
      <div class="partner-card" style="--partner-color: ${p.color}">
        <div class="partner-head">
          <div class="partner-brand">
            <span style="font-size:1.3rem;">${p.icon}</span>
            <div>
              <strong>${p.name}</strong>
              <div class="partner-cat">${p.category}</div>
            </div>
          </div>
          <span class="partner-badge">${p.badge}</span>
        </div>
        <p class="partner-desc">${p.desc}</p>
        <a class="btn btn-soft btn-xs" href="${p.url}" target="_blank" rel="noopener noreferrer" style="width:100%;border-color:${p.color};color:${p.color};">
          Mở ${p.name} ↗
        </a>
      </div>
    `
      )
      .join('');
  }

  document.getElementById('bookingCheckInDate')?.addEventListener('change', (e) => {
    if (!e.target.value) return;
    state.checkInDate = e.target.value;
    saveStorage('vivu_checkin_date_v1', state.checkInDate);
    renderBookingHub();
  });

  // Live Flight & Hotel Prices Lookup via Netlify Function (/api/live-prices)
  async function runLivePricesLookup(force = false) {
    const resultEl = document.getElementById('livePricesResult');
    const triggerBtn = document.getElementById('fetchLivePricesBtn');
    if (!resultEl || !triggerBtn) return;

    const calc = computePlanBreakdown(dest, plan);
    const checkIn = state.checkInDate || getDefaultCheckInDate(14);
    const checkOut = addDaysToISO(checkIn, calc.nights);
    const partners = buildBookingPartners(dest, {
      checkIn,
      nights: calc.nights,
      people: calc.people,
      rooms: calc.rooms,
      transportMode: 'flight',
      originId: state.originCity
    });
    const gFlightsLink = partners.find((p) => p.id === 'flights')?.url || 'https://www.google.com/travel/flights';
    const bookingLink = partners.find((p) => p.id === 'booking')?.url || 'https://www.booking.com';

    triggerBtn.disabled = true;
    const prevLabel = triggerBtn.textContent;
    triggerBtn.textContent = '⏳ Đang quét giá thật...';
    resultEl.innerHTML = `
      <div class="live-prices-loading">
        <div class="live-prices-skeleton"></div>
        <div class="live-prices-skeleton"></div>
      </div>
    `;

    const res = await fetchLivePrices({
      destId: dest.id,
      originId: state.originCity,
      checkIn,
      checkOut,
      adults: calc.people,
      force
    });

    if (state.activeDetailId !== dest.id || !document.getElementById('livePricesResult')) return;
    triggerBtn.disabled = false;
    triggerBtn.textContent = '🔄 Quét lại giá thật';

    if (res.mode === 'error') {
      resultEl.innerHTML = `
        <div class="live-prices-ready-card">
          <div class="lp-ready-head">
            <span class="lp-status-pill warn">⚠️ Không kết nối được API tra giá</span>
          </div>
          <p class="muted" style="font-size:0.82rem;margin:6px 0 10px;">${res.error || 'Vui lòng thử lại sau hoặc tra trực tiếp trên đối tác.'}</p>
          <div class="lp-quick-links">
            <a class="btn btn-outline btn-xs" href="${gFlightsLink}" target="_blank" rel="noopener noreferrer">✈️ Tra trên Google Flights ↗</a>
            <a class="btn btn-outline btn-xs" href="${bookingLink}" target="_blank" rel="noopener noreferrer">🏨 Tra trên Booking.com ↗</a>
          </div>
        </div>
      `;
      return;
    }

    if (res.mode === 'needs-key' || res.mode === 'static-preview') {
      const d = res.data;
      const isStatic = res.mode === 'static-preview';
      const routeText = d.sameAirport
        ? `Khách sạn tại ${dest.name} (${d.dates.checkIn} → ${d.dates.checkOut})`
        : `${d.origin.iata} ✈️ ${d.destination.iata} (${d.destination.airportName}) • ${d.dates.checkIn} → ${d.dates.checkOut}`;
      resultEl.innerHTML = `
        <div class="live-prices-ready-card">
          <div class="lp-ready-head">
            <span class="lp-status-pill ok">
              ${isStatic ? '🧪 Chế độ xem Local tĩnh • Backend chạy trên Netlify' : '🟢 Backend /api/live-prices đã sẵn sàng nhận khóa SerpApi'}
            </span>
            <span class="lp-route-chip">${routeText}</span>
          </div>
          <p class="lp-ready-desc">
            Kiến trúc Serverless Function (<code>netlify/functions/live-prices.mts</code>) đã được triển khai hoàn chỉnh với chuẩn <strong>Google Flights &amp; Google Hotels API (VND)</strong>. Chỉ cần thêm 1 khóa miễn phí là giá vé &amp; phòng sống sẽ đổ trực tiếp về bảng này:
          </p>
          <ol class="lp-setup-steps">
            <li>Lấy API Key miễn phí (<strong>250 lượt/tháng, không cần thẻ tín dụng</strong>) tại <a href="https://serpapi.com/" target="_blank" rel="noopener noreferrer">serpapi.com ↗</a>.</li>
            <li>Vào <strong>Netlify Dashboard → Project configuration → Environment variables</strong>, thêm biến <code>SERPAPI_KEY</code> (scope: <code>Functions</code>) rồi bấm <strong>Redeploy</strong>.</li>
          </ol>
          <div class="lp-quick-links">
            <a class="btn btn-primary btn-xs" href="${gFlightsLink}" target="_blank" rel="noopener noreferrer">✈️ Xem giá vé thật trên Google Flights ↗</a>
            <a class="btn btn-soft btn-xs" href="${bookingLink}" target="_blank" rel="noopener noreferrer">🏨 Xem giá phòng thật trên Booking.com ↗</a>
          </div>
        </div>
      `;
      return;
    }

    // LIVE MODE: Real SerpApi Google Flights & Google Hotels results!
    const d = res.data;
    const flights = d.flights || [];
    const hotels = d.hotels || [];
    const lowestFlight = d.flightPriceInsights?.lowestPriceVND;

    const flightsHtml = d.sameAirport
      ? `<div class="lp-empty-col">🚗 Bạn đang xuất phát cùng khu vực sân bay (<strong>${d.origin.iata}</strong>) — không cần bay chặng này, ưu tiên xe khách / ô tô / xe máy ở mục Phương tiện.</div>`
      : flights.length > 0
        ? flights
            .map(
              (f) => `
            <div class="lp-item-card">
              <div class="lp-item-main">
                <div class="lp-item-head">
                  ${f.airlineLogo ? `<img src="${f.airlineLogo}" alt="${f.airline}" class="lp-airline-logo" loading="lazy" />` : '<span class="lp-icon-fallback">✈️</span>'}
                  <div>
                    <strong>${f.airline}</strong>
                    <div class="lp-item-sub">${formatClockShort(f.departTime)} → ${formatClockShort(f.arriveTime)} • ${formatDurationVi(f.durationMin)} • <span class="lp-stop-tag">${f.stopLabel}</span></div>
                  </div>
                </div>
                <div class="lp-item-price-box">
                  <strong class="lp-price-num">${formatFullVND(f.priceVND)}</strong>
                  <small>khứ hồi / người</small>
                </div>
              </div>
              <div class="lp-item-actions">
                <span class="muted" style="font-size:0.74rem;">${f.departAirport || d.origin.iata} → ${f.arriveAirport || d.destination.iata}${f.flightNumbers ? ` • ${f.flightNumbers}` : ''}</span>
                <button type="button" class="btn btn-soft btn-xs" data-apply-live-flight="${f.priceVND}">✓ Áp giá vé vào Dự toán</button>
              </div>
            </div>
          `
            )
            .join('')
        : `<div class="lp-empty-col">Chưa tìm thấy chuyến bay khớp ngày ${d.dates.checkIn} → ${d.dates.checkOut}. <a href="${gFlightsLink}" target="_blank" rel="noopener noreferrer">Kiểm tra trên Google Flights ↗</a></div>`;

    const hotelsHtml =
      hotels.length > 0
        ? hotels
            .map(
              (h) => `
            <div class="lp-item-card">
              <div class="lp-item-main">
                <div class="lp-item-head">
                  ${h.thumbnail ? `<img src="${h.thumbnail}" alt="${h.name}" class="lp-hotel-thumb" loading="lazy" />` : '<span class="lp-icon-fallback">🏨</span>'}
                  <div>
                    <strong>${h.name}</strong>
                    <div class="lp-item-sub">
                      ${h.hotelClass ? `<span>${h.hotelClass}</span> • ` : ''}
                      ${h.rating ? `<span class="lp-rating-tag">★ ${h.rating}</span>` : ''}
                      ${h.reviews ? `<span>(${h.reviews.toLocaleString('vi-VN')} đánh giá)</span>` : ''}
                    </div>
                  </div>
                </div>
                <div class="lp-item-price-box">
                  <strong class="lp-price-num">${formatFullVND(h.pricePerNightVND)}</strong>
                  <small>/ phòng / đêm</small>
                </div>
              </div>
              <div class="lp-item-actions">
                ${h.link ? `<a href="${h.link}" target="_blank" rel="noopener noreferrer" class="lp-ext-link">Xem phòng ↗</a>` : '<span class="muted" style="font-size:0.74rem;">Google Hotels Live</span>'}
                <button type="button" class="btn btn-soft btn-xs" data-apply-live-hotel="${h.pricePerNightVND}">✓ Áp giá phòng vào Dự toán</button>
              </div>
            </div>
          `
            )
            .join('')
        : `<div class="lp-empty-col">Chưa tìm thấy khách sạn còn phòng ngày này. <a href="${bookingLink}" target="_blank" rel="noopener noreferrer">Kiểm tra trên Booking.com ↗</a></div>`;

    resultEl.innerHTML = `
      <div class="lp-live-meta-bar">
        <span class="lp-status-pill ok">✅ Đã lấy dữ liệu THẬT từ Google Flights &amp; Hotels${d.cached ? ' (Cache 30p)' : ''}</span>
        ${lowestFlight ? `<span class="lp-route-chip">Giá bay thấp nhất: <strong>${formatFullVND(lowestFlight)}</strong></span>` : ''}
        ${d.dates.adjusted ? `<span class="muted" style="font-size:0.75rem;">* Tự động dời ngày về ${d.dates.checkIn} → ${d.dates.checkOut}</span>` : ''}
      </div>
      <div class="live-prices-columns">
        <div class="lp-col">
          <h4>✈️ Vé máy bay khứ hồi (${d.origin.iata} → ${d.destination.iata})</h4>
          <div class="lp-list">${flightsHtml}</div>
        </div>
        <div class="lp-col">
          <h4>🏨 Khách sạn &amp; Resort thật tại ${dest.name}</h4>
          <div class="lp-list">${hotelsHtml}</div>
        </div>
      </div>
      ${
        d.errors && d.errors.length > 0
          ? `<div class="muted" style="font-size:0.75rem;margin-top:8px;">Lưu ý API: ${d.errors.join(' | ')}</div>`
          : ''
      }
    `;
  }

  document.getElementById('fetchLivePricesBtn')?.addEventListener('click', () => {
    runLivePricesLookup(false);
  });

  document.getElementById('livePricesResult')?.addEventListener('click', (e) => {
    const flightBtn = e.target.closest('[data-apply-live-flight]');
    if (flightBtn) {
      const rawPrice = Number(flightBtn.dataset.applyLiveFlight);
      if (rawPrice > 0) {
        const rounded = Math.round(rawPrice / 10000) * 10000;
        const flightOpt = transportOptions.find((o) => o.mode === 'flight') || transportOptions.find((o) => o.mode === 'flight-saver');
        if (flightOpt) {
          plan.transportMode = flightOpt.mode;
        }
        plan.enabled.flight = true;
        plan.units.flightPerPerson = rounded;
        const flightToggle = body.querySelector('[data-cat-toggle="flight"]');
        if (flightToggle) flightToggle.checked = true;
        const flightInput = body.querySelector('[data-cat-input="flightPerPerson"]');
        const flightRange = body.querySelector('[data-cat-range="flightPerPerson"]');
        if (flightInput) flightInput.value = formatNumberInput(rounded);
        if (flightRange) {
          if (rounded > Number(flightRange.max)) flightRange.max = String(rounded);
          flightRange.value = String(rounded);
        }
        syncStudioUI(true);
        showToast(`✈️ Đã áp giá vé máy bay THẬT (${formatFullVND(rounded)}/người) vào Dự toán chi phí!`);
      }
      return;
    }

    const hotelBtn = e.target.closest('[data-apply-live-hotel]');
    if (hotelBtn) {
      const rawPrice = Number(hotelBtn.dataset.applyLiveHotel);
      if (rawPrice > 0) {
        const rounded = Math.round(rawPrice / 10000) * 10000;
        plan.enabled.stay = true;
        plan.units.stayPerRoomNight = rounded;
        const stayToggle = body.querySelector('[data-cat-toggle="stay"]');
        if (stayToggle) stayToggle.checked = true;
        const stayInput = body.querySelector('[data-cat-input="stayPerRoomNight"]');
        const stayRange = body.querySelector('[data-cat-range="stayPerRoomNight"]');
        if (stayInput) stayInput.value = formatNumberInput(rounded);
        if (stayRange) {
          if (rounded > Number(stayRange.max)) stayRange.max = String(rounded);
          stayRange.value = String(rounded);
        }
        syncStudioUI(true);
        showToast(`🏨 Đã áp giá phòng THẬT (${formatFullVND(rounded)}/phòng/đêm) vào Dự toán chi phí!`);
      }
    }
  });

  function renderExtraItems() {
    const listEl = document.getElementById('extraItemsList');
    if (!plan.extraItems || plan.extraItems.length === 0) {
      listEl.innerHTML = '';
      return;
    }
    listEl.innerHTML = plan.extraItems
      .map(
        (item) => `
      <div class="custom-expense-row">
        <input type="text" data-extra-name="${item.id}" value="${item.name}" />
        <input type="text" data-extra-amt="${item.id}" value="${formatNumberInput(item.amountPerPerson)}" style="text-align:right;font-weight:700;" />
        <button type="button" class="btn btn-ghost btn-xs" data-extra-del="${item.id}" aria-label="Xóa khoản chi">✕</button>
      </div>
    `
      )
      .join('');
  }

  let activeDayFilter = 'all';

  function renderDetailItinerary() {
    const container = document.getElementById('itineraryContainer');
    if (!container) return;
    const curOpt = getSelectedTransportOption(dest, plan);
    const adaptedDays = adaptDestinationItinerary(dest, curOpt, state.originCity);

    body.querySelectorAll('#itineraryTransportPills [data-it-tmode]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.itTmode === curOpt.mode);
    });

    const guideTitle = document.getElementById('guideArrivalTitle');
    const guideBox = document.getElementById('guideSelectedTransportBox');
    if (guideTitle) guideTitle.textContent = `${curOpt.icon} Cách đến (${curOpt.label})`;
    if (guideBox) {
      guideBox.innerHTML = `<strong>Đang chọn: ${curOpt.icon} ${curOpt.label}</strong> (${curOpt.duration}) — ${curOpt.note}`;
    }

    container.innerHTML = adaptedDays
      .map(
        (dayObj) => `
      <div class="day-card ${activeDayFilter !== 'all' && String(dayObj.day) !== activeDayFilter ? 'hidden' : ''}" data-day-card="${dayObj.day}">
        <div class="day-header">
          <div class="day-header-left">
            <span class="day-badge">Ngày ${dayObj.day}</span>
            <span class="day-title">${dayObj.title}</span>
          </div>
          ${dayObj.routeSummary ? `<span class="route-pill">🗺️ ${dayObj.routeSummary}</span>` : ''}
        </div>
        <div class="hourly-timeline">
          ${(dayObj.timeline || [])
            .map(
              (slot) => `
            <div class="timeline-slot">
              <div class="slot-top-row">
                <div class="slot-time-title">
                  <span class="time-chip">🕒 ${slot.time}</span>
                  <span class="slot-activity">${slot.activity}${slot._transportAdapted ? ` <span class="stop-custom-badge">${curOpt.icon} Theo ${curOpt.label}</span>` : ''}</span>
                </div>
                ${slot.cost ? `<span class="slot-cost-tag">💵 ${slot.cost}</span>` : ''}
              </div>
              <div class="slot-detail">${slot.detail}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `
      )
      .join('');
  }

  let hoveredCatKey = null;

  function syncStudioUI(save = false) {
    if (save) {
      persistPlan(dest.id, plan);
    }

    const calc = computePlanBreakdown(dest, plan);
    renderDetailItinerary();
    renderOutfitStudio();

    body.querySelectorAll('#tierSelector .tier-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tier === plan.tier);
    });

    document.getElementById('paramDaysVal').textContent = `${calc.days}N${calc.nights}Đ`;
    document.getElementById('paramPeopleVal').textContent = `${calc.people} người`;
    document.getElementById('paramRoomsVal').textContent = `${calc.rooms} phòng`;
    renderBookingHub();

    ['flight', 'stay', 'food', 'transport', 'activities'].forEach((catKey) => {
      const card = document.getElementById(`card-${catKey}`);
      if (card) card.classList.toggle('disabled-cat', !plan.enabled[catKey]);
    });

    const curOpt = calc.transportOpt;
    body.querySelectorAll('#transportModePills .tmode-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tmode === curOpt.mode);
    });
    const tTitle = document.getElementById('transportCatTitle');
    const tUnit = document.getElementById('transportUnitHint');
    const tNote = document.getElementById('transportActiveNote');
    if (tTitle) tTitle.textContent = `${curOpt.icon} Chi phí ${curOpt.label}`;
    if (tUnit) tUnit.textContent = `Đơn giá ${curOpt.unitLabel}`;
    if (tNote) tNote.innerHTML = `${curOpt.icon} <strong>${curOpt.label}:</strong> ${curOpt.note}`;

    document.getElementById('subHint-flight').textContent = calc.transportHint;
    document.getElementById('subTotal-flight').textContent = `${formatVND(calc.categories.flight / calc.people)} / người`;

    document.getElementById('subHint-stay').textContent = `${calc.rooms} phòng × ${calc.nights} đêm ÷ ${calc.people} người`;
    document.getElementById('subTotal-stay').textContent = `${formatVND(calc.categories.stay / calc.people)} / người`;

    document.getElementById('subHint-food').textContent = `${calc.days} ngày × ${formatVND(plan.units.foodPerPersonDay)}/ngày`;
    document.getElementById('subTotal-food').textContent = `${formatVND(calc.categories.food / calc.people)} / người`;

    document.getElementById('subHint-transport').textContent = `${calc.days} ngày × ${formatVND(plan.units.transportPerPersonDay)}/ngày`;
    document.getElementById('subTotal-transport').textContent = `${formatVND(calc.categories.transport / calc.people)} / người`;

    document.getElementById('subTotal-activities').textContent = `${formatVND(calc.categories.activities / calc.people)} / người`;

    document.getElementById('bufferPctReadout').textContent = `${plan.bufferPct}%`;
    document.getElementById('subTotal-buffer').textContent = `+${formatVND(calc.bufferGroup / calc.people)} / người`;

    body.querySelectorAll('.styled-range').forEach(setRangeFill);

    document.getElementById('livePerPersonDisplay').textContent = formatFullVND(calc.perPerson);
    document.getElementById('liveGroupTotalDisplay').textContent =
      `Tổng nhóm (${calc.people} người • ${calc.days}N${calc.nights}Đ): ${formatFullVND(calc.grandTotal)}`;

    const target = plan.targetPerPerson || 0;
    const banner = document.getElementById('budgetStatusBanner');
    const statusText = document.getElementById('budgetStatusText');
    const optBtn = document.getElementById('autoOptimizeBtn');

    if (target > 0) {
      const diff = calc.perPerson - target;
      if (diff <= -200000) {
        banner.className = 'budget-status-banner ok';
        statusText.textContent = `✅ Trong tầm ví! Dư ${formatVND(Math.abs(diff))} / người`;
        optBtn.classList.add('hidden');
      } else if (diff <= 0) {
        banner.className = 'budget-status-banner warn';
        statusText.textContent = `👌 Vừa khít ngân sách mục tiêu (${formatVND(target)})`;
        optBtn.classList.add('hidden');
      } else {
        banner.className = 'budget-status-banner over';
        statusText.textContent = `⚠️ Vượt mục tiêu +${formatVND(diff)} / người`;
        optBtn.classList.remove('hidden');
      }
    } else {
      banner.className = 'budget-status-banner ok';
      statusText.textContent = 'Nhập ngân sách mục tiêu để theo dõi độ chênh lệch';
      optBtn.classList.add('hidden');
    }

    let cumulative = 0;
    const safeTotal = Math.max(1, calc.grandTotal);

    CATEGORY_META.forEach((cat) => {
      const val = calc.categories[cat.key] || 0;
      const frac = calc.grandTotal > 0 ? val / safeTotal : 0;
      const segLen = frac * CIRCUM;
      const circle = document.getElementById(`seg-${cat.key}`);
      if (circle) {
        circle.setAttribute('stroke-dasharray', `${segLen} ${CIRCUM}`);
        circle.setAttribute('stroke-dashoffset', `${-cumulative}`);
      }
      cumulative += segLen;

      const perPersonCat = val / calc.people;
      const pctText = calc.grandTotal > 0 ? `${Math.round(frac * 100)}%` : '0%';
      document.getElementById(`legVal-${cat.key}`).textContent = formatVND(perPersonCat);
      document.getElementById(`legPct-${cat.key}`).textContent = pctText;
    });

    const centerLabel = document.getElementById('donutCenterLabel');
    const centerVal = document.getElementById('donutCenterValue');
    if (hoveredCatKey) {
      const meta = CATEGORY_META.find((c) => c.key === hoveredCatKey);
      const val = (calc.categories[hoveredCatKey] || 0) / calc.people;
      centerLabel.textContent = meta ? meta.label : '';
      centerVal.textContent = `${formatVND(val)} / ng`;
    } else {
      centerLabel.textContent = 'Trung bình / ngày';
      centerVal.textContent = `~${formatVND(calc.perPerson / calc.days)}`;
    }
  }

  function refreshInputsFromUnits() {
    Object.entries(plan.units).forEach(([uKey, val]) => {
      const rangeEl = body.querySelector(`[data-cat-range="${uKey}"]`);
      const textEl = body.querySelector(`[data-cat-input="${uKey}"]`);
      if (rangeEl) rangeEl.value = Math.min(Number(rangeEl.max), val);
      if (textEl) textEl.value = formatNumberInput(val);
    });
    const bufRange = document.getElementById('bufferPctRange');
    if (bufRange) bufRange.value = plan.bufferPct;
  }

  // Sticky Nav Jump Tabs
  body.querySelectorAll('.detail-tab-btn').forEach((tab) => {
    tab.addEventListener('click', () => {
      body.querySelectorAll('.detail-tab-btn').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const targetSec = body.querySelector(tab.dataset.jump);
      if (targetSec) targetSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Day Filter Pills inside Itinerary
  document.getElementById('dayFilterPills')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-day-filter]');
    if (!btn) return;
    activeDayFilter = btn.dataset.dayFilter;
    body.querySelectorAll('#dayFilterPills .day-pill-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    body.querySelectorAll('[data-day-card]').forEach((card) => {
      card.classList.toggle('hidden', activeDayFilter !== 'all' && card.dataset.dayCard !== activeDayFilter);
    });
  });

  // Quick Transport Switcher right inside Itinerary -> stays synced with Cost Studio & Booking Hub!
  document.getElementById('itineraryTransportPills')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-it-tmode]');
    if (!btn) return;
    const picked = transportOptions.find((o) => o.mode === btn.dataset.itTmode);
    if (!picked) return;
    plan.transportMode = picked.mode;
    plan.units.flightPerPerson = picked.costVND;
    plan.enabled.flight = true;
    const fToggle = body.querySelector('[data-cat-toggle="flight"]');
    if (fToggle) fToggle.checked = true;
    plan.tier = 'custom';
    refreshInputsFromUnits();
    syncStudioUI(true);
    showToast(`${picked.icon} Đã đồng bộ lịch trình & chi phí theo ${picked.label}!`);
  });

  // Copy Full Hourly Itinerary (synced with selected transport mode & origin!)
  document.getElementById('copyItineraryBtn')?.addEventListener('click', async () => {
    const curOpt = getSelectedTransportOption(dest, plan);
    const adaptedDays = adaptDestinationItinerary(dest, curOpt, state.originCity);
    const originName = getOriginMeta(state.originCity).label;
    const lines = [
      `🗺️ LỊCH TRÌNH CHI TIẾT: ${dest.name.toUpperCase()} (${dest.country}) — Xuất phát từ ${originName} • ${curOpt.icon} ${curOpt.label}`,
      ...adaptedDays.flatMap((d) => [
        `\n=== NGÀY ${d.day}: ${d.title} ===`,
        d.routeSummary ? `Tuyến đường: ${d.routeSummary}` : '',
        ...(d.timeline || []).map(
          (s) => `• [${s.time}] ${s.activity}${s.cost ? ` (${s.cost})` : ''}\n  → ${s.detail}`
        )
      ])
    ].filter(Boolean);

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      showToast(`📋 Đã sao chép lịch trình (${curOpt.label})!`);
    } catch {
      showToast('Đã tạo lịch trình!');
    }
  });

  // Print / Export PDF for Single Destination
  document.getElementById('printDetailPdfBtn')?.addEventListener('click', () => {
    const calc = computePlanBreakdown(dest, plan);
    const curOpt = calc.transportOpt;
    const adaptedDays = adaptDestinationItinerary(dest, curOpt, state.originCity);
    const originName = getOriginMeta(state.originCity).label;
    triggerPrintSheet({
      title: `Kế hoạch du lịch: ${dest.name} (${dest.country})`,
      meta: `Xuất phát từ: ${originName} • Phương tiện: ${curOpt.icon} ${curOpt.label} • ${calc.days}N${calc.nights}Đ • ${calc.people} người • ${calc.rooms} phòng`,
      totalText: `${formatFullVND(calc.perPerson)} / người (Cả nhóm: ${formatFullVND(calc.grandTotal)})`,
      budgetCells: CATEGORY_META.map((c) => ({
        label: `${c.icon} ${c.label}`,
        value: `${formatVND((calc.categories[c.key] || 0) / calc.people)} / người`
      })),
      days: adaptedDays.map((d) => ({
        heading: `Ngày ${d.day}: ${d.title}`,
        route: d.routeSummary,
        slots: d.timeline || []
      }))
    });
  });

  // Export Boarding Pass / Travel Poster PNG for Single Destination
  document.getElementById('openDetailPosterBtn')?.addEventListener('click', () => {
    const calc = computePlanBreakdown(dest, plan);
    const curOpt = calc.transportOpt;
    const originName = getOriginMeta(state.originCity).label;
    const km = dest.region === 'vietnam' ? computeRouteDistanceKm([dest.id], state.originCity, true) : 0;
    openPosterModal({
      slug: dest.id,
      badge: `${dest.region === 'vietnam' ? 'VIỆT NAM' : dest.country.toUpperCase()} • ${calc.days}N${calc.nights}Đ`,
      title: dest.name,
      subtitle: dest.tagline,
      images: [dest.image],
      durationText: `${calc.days} Ngày ${calc.nights} Đêm`,
      dateText: `Khởi hành ${state.checkInDate}`,
      originText: `Từ ${originName}`,
      transportText: `${curOpt.icon} ${curOpt.label}`,
      perPersonText: `${formatVND(calc.perPerson)} / người`,
      groupText: `Nhóm ${calc.people} người: ${formatVND(calc.grandTotal)}`,
      stopsText: `${dest.subRegion}`,
      distanceText: km > 0 ? `Quãng đường ~${km.toLocaleString('vi-VN')} km` : `Chuyến bay quốc tế`,
      highlights: (dest.itinerary || []).map((d) => `Ngày ${d.day}: ${d.title}`)
    });
  });

  // Interactive Packing Checklist Persistence
  document.getElementById('packingChecklistBox')?.addEventListener('change', (e) => {
    const chk = e.target.closest('[data-pack-idx]');
    if (!chk) return;
    const idx = Number(chk.dataset.packIdx);
    const current = new Set(state.packingChecked[dest.id] || []);
    if (chk.checked) current.add(idx);
    else current.delete(idx);
    state.packingChecked[dest.id] = Array.from(current);
    saveStorage('vivu_packing_v1', state.packingChecked);
    chk.closest('.packing-item')?.classList.toggle('checked', chk.checked);
  });

  // Interactive Real Attraction Ticket Picker -> Auto Sums into Activities!
  document.getElementById('realTicketsChecklist')?.addEventListener('change', () => {
    const checkedBoxes = Array.from(body.querySelectorAll('[data-real-ticket]:checked'));
    plan.selectedTickets = checkedBoxes.map((cb) => Number(cb.dataset.realTicket));
    const sumTickets = checkedBoxes.reduce((sum, cb) => sum + (Number(cb.dataset.ticketPrice) || 0), 0);
    plan.units.activitiesPerPersonTrip = sumTickets;
    plan.enabled.activities = true;
    const actToggle = body.querySelector('[data-cat-toggle="activities"]');
    if (actToggle) actToggle.checked = true;
    plan.tier = 'custom';
    refreshInputsFromUnits();
    syncStudioUI(true);
  });

  // Multi-Modal Transport Mode Switcher inside Cost Studio
  document.getElementById('transportModePills')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tmode]');
    if (!btn) return;
    const mode = btn.dataset.tmode;
    const picked = transportOptions.find((o) => o.mode === mode);
    if (!picked) return;
    plan.transportMode = picked.mode;
    plan.units.flightPerPerson = picked.costVND;
    plan.enabled.flight = true;
    const fToggle = body.querySelector('[data-cat-toggle="flight"]');
    if (fToggle) fToggle.checked = true;
    plan.tier = 'custom';
    refreshInputsFromUnits();
    syncStudioUI(true);
    showToast(`${picked.icon} Đã chuyển sang ${picked.label} (~${formatVND(picked.costVND)})`);
  });

  // Preset Tier Selector
  document.getElementById('tierSelector').addEventListener('click', (e) => {
    const btn = e.target.closest('.tier-btn');
    if (!btn) return;
    const tier = btn.dataset.tier;
    plan.tier = tier;
    if (TIER_MULTIPLIERS[tier]) {
      const m = TIER_MULTIPLIERS[tier];
      const curTransportOpt = getSelectedTransportOption(dest, plan);
      plan.units = {
        flightPerPerson: roundStep(curTransportOpt.costVND * m.flight, 50000),
        stayPerRoomNight: roundStep(baseUnits.stayPerRoomNight * m.stay, 50000),
        foodPerPersonDay: roundStep(baseUnits.foodPerPersonDay * m.food, 25000),
        transportPerPersonDay: roundStep(baseUnits.transportPerPersonDay * m.transport, 25000),
        activitiesPerPersonTrip: roundStep(baseUnits.activitiesPerPersonTrip * m.activities, 50000)
      };
      plan.selectedTickets = [];
      body.querySelectorAll('[data-real-ticket]').forEach((cb) => {
        cb.checked = false;
      });
      plan.bufferPct = m.bufferPct;
      refreshInputsFromUnits();
    }
    syncStudioUI(true);
  });

  // Steppers
  body.querySelectorAll('[data-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.step;
      const delta = Number(btn.dataset.delta);
      if (key === 'days') {
        plan.days = Math.max(1, Math.min(21, plan.days + delta));
      } else if (key === 'people') {
        const prevPeople = plan.people;
        plan.people = Math.max(1, Math.min(20, plan.people + delta));
        if (plan.rooms === Math.ceil(prevPeople / 2)) {
          plan.rooms = Math.max(1, Math.ceil(plan.people / 2));
        }
      } else if (key === 'rooms') {
        plan.rooms = Math.max(1, Math.min(15, plan.rooms + delta));
      }
      syncStudioUI(true);
    });
  });

  // Target Budget Input
  const targetInput = document.getElementById('targetBudgetInput');
  targetInput.addEventListener('input', () => {
    plan.targetPerPerson = parseVNDString(targetInput.value);
    syncStudioUI(true);
  });
  targetInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      targetInput.blur();
    }
  });
  targetInput.addEventListener('blur', () => {
    targetInput.value = formatNumberInput(plan.targetPerPerson);
  });

  // Auto-Optimize
  document.getElementById('autoOptimizeBtn').addEventListener('click', () => {
    const target = plan.targetPerPerson;
    if (!target || target <= 0) return;

    plan.bufferPct = 0;
    let calc = computePlanBreakdown(dest, plan);

    if (calc.perPerson > target) {
      const ratio = Math.max(0.45, (target * plan.people) / Math.max(1, calc.grandTotal));
      plan.units.stayPerRoomNight = Math.max(150000, roundStep(plan.units.stayPerRoomNight * ratio, 25000));
      plan.units.foodPerPersonDay = Math.max(100000, roundStep(plan.units.foodPerPersonDay * ratio, 25000));
      plan.units.transportPerPersonDay = Math.max(50000, roundStep(plan.units.transportPerPersonDay * ratio, 25000));
      plan.units.activitiesPerPersonTrip = roundStep(plan.units.activitiesPerPersonTrip * ratio, 25000);
      plan.units.flightPerPerson = roundStep(plan.units.flightPerPerson * Math.max(0.75, ratio), 50000);
    }

    plan.tier = 'custom';
    refreshInputsFromUnits();
    syncStudioUI(true);
    showToast('✨ Đã tự động tối ưu các khoản chi về sát mức ngân sách mục tiêu!');
  });

  // Category Checkboxes
  body.querySelectorAll('[data-cat-toggle]').forEach((chk) => {
    chk.addEventListener('change', () => {
      plan.enabled[chk.dataset.catToggle] = chk.checked;
      plan.tier = 'custom';
      syncStudioUI(true);
    });
  });

  // Category Range Sliders
  body.querySelectorAll('[data-cat-range]').forEach((rangeEl) => {
    rangeEl.addEventListener('input', () => {
      const uKey = rangeEl.dataset.catRange;
      const val = Number(rangeEl.value);
      plan.units[uKey] = val;
      plan.tier = 'custom';
      const textEl = body.querySelector(`[data-cat-input="${uKey}"]`);
      if (textEl) textEl.value = formatNumberInput(val);
      syncStudioUI(true);
    });
  });

  // Category Direct Number Inputs
  body.querySelectorAll('[data-cat-input]').forEach((textEl) => {
    textEl.addEventListener('input', () => {
      const uKey = textEl.dataset.catInput;
      const val = parseVNDString(textEl.value);
      plan.units[uKey] = val;
      plan.tier = 'custom';
      const rangeEl = body.querySelector(`[data-cat-range="${uKey}"]`);
      if (rangeEl) rangeEl.value = Math.min(Number(rangeEl.max), val);
      syncStudioUI(true);
    });
    textEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        textEl.blur();
      }
    });
    textEl.addEventListener('blur', () => {
      const uKey = textEl.dataset.catInput;
      textEl.value = formatNumberInput(plan.units[uKey]);
    });
  });

  // Buffer % Slider
  const bufferRange = document.getElementById('bufferPctRange');
  bufferRange.addEventListener('input', () => {
    plan.bufferPct = Number(bufferRange.value);
    plan.tier = 'custom';
    syncStudioUI(true);
  });

  // Extra Custom Expense Items
  const triggerAddExtra = () => document.getElementById('addExtraItemBtn')?.click();
  ['newExtraName', 'newExtraAmount'].forEach((id) => {
    document.getElementById(id)?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        triggerAddExtra();
      }
    });
  });

  document.getElementById('addExtraItemBtn').addEventListener('click', () => {
    const nameIn = document.getElementById('newExtraName');
    const amtIn = document.getElementById('newExtraAmount');
    const name = nameIn.value.trim();
    const amt = parseVNDString(amtIn.value);
    if (!name || amt <= 0) {
      showToast('Hãy nhập tên khoản chi và số tiền lớn hơn 0 đ nhé!');
      return;
    }
    plan.extraItems.push({
      id: `ext_${Date.now()}`,
      name,
      amountPerPerson: amt
    });
    plan.tier = 'custom';
    nameIn.value = '';
    amtIn.value = '';
    renderExtraItems();
    syncStudioUI(true);
    showToast(`➕ Đã thêm khoản "${name}"`);
  });

  document.getElementById('extraItemsList').addEventListener('input', (e) => {
    const nameEl = e.target.closest('[data-extra-name]');
    if (nameEl) {
      const item = plan.extraItems.find((i) => i.id === nameEl.dataset.extraName);
      if (item) {
        item.name = nameEl.value;
        syncStudioUI(true);
      }
    }
    const amtEl = e.target.closest('[data-extra-amt]');
    if (amtEl) {
      const item = plan.extraItems.find((i) => i.id === amtEl.dataset.extraAmt);
      if (item) {
        item.amountPerPerson = parseVNDString(amtEl.value);
        syncStudioUI(true);
      }
    }
  });

  document.getElementById('extraItemsList').addEventListener('click', (e) => {
    const delBtn = e.target.closest('[data-extra-del]');
    if (delBtn) {
      plan.extraItems = plan.extraItems.filter((i) => i.id !== delBtn.dataset.extraDel);
      renderExtraItems();
      syncStudioUI(true);
    }
  });

  // Donut Hover
  body.querySelectorAll('[data-seg-key], [data-legend-key]').forEach((el) => {
    const key = el.dataset.segKey || el.dataset.legendKey;
    el.addEventListener('mouseenter', () => {
      hoveredCatKey = key;
      syncStudioUI(false);
    });
    el.addEventListener('mouseleave', () => {
      hoveredCatKey = null;
      syncStudioUI(false);
    });
  });

  // Reset Plan & Copy Summary
  document.getElementById('resetPlanBtn').addEventListener('click', () => {
    resetDestinationPlan(dest.id);
    plan = createDefaultPlan(dest);
    targetInput.value = formatNumberInput(plan.targetPerPerson);
    body.querySelectorAll('[data-cat-toggle]').forEach((chk) => {
      chk.checked = true;
    });
    body.querySelectorAll('[data-real-ticket]').forEach((cb) => {
      cb.checked = false;
    });
    refreshInputsFromUnits();
    renderExtraItems();
    syncStudioUI(false);
    showToast('↺ Đã khôi phục chi phí về mức tiêu chuẩn ban đầu');
  });

  const copySummaryHandler = async () => {
    const calc = computePlanBreakdown(dest, plan);
    const lines = [
      `🧭 DỰ TOÁN DU LỊCH: ${dest.name.toUpperCase()} (${dest.country})`,
      `• Thời gian: ${calc.days} ngày ${calc.nights} đêm`,
      `• Quy mô: ${calc.people} người • ${calc.rooms} phòng`,
      `-------------------------`,
      `• ${calc.transportOpt.icon} Di chuyển (${calc.transportOpt.label}): ${formatFullVND(calc.categories.flight / calc.people)} / người`,
      `• 🏨 Lưu trú: ${formatFullVND(calc.categories.stay / calc.people)} / người`,
      `• 🍜 Ăn uống: ${formatFullVND(calc.categories.food / calc.people)} / người`,
      `• 🚕 Đi lại nội địa: ${formatFullVND(calc.categories.transport / calc.people)} / người`,
      `• 🎟️ Vé & Trải nghiệm: ${formatFullVND(calc.categories.activities / calc.people)} / người`,
      calc.categories.extras > 0
        ? `• 🛍️ Dự phòng & Phụ phí: ${formatFullVND(calc.categories.extras / calc.people)} / người`
        : null,
      `-------------------------`,
      `💰 MỖI NGƯỜI: ${formatFullVND(calc.perPerson)}`,
      `👥 TỔNG CẢ NHÓM (${calc.people} người): ${formatFullVND(calc.grandTotal)}`
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      showToast('📋 Đã sao chép bảng dự toán vào bộ nhớ tạm!');
    } catch {
      showToast('Đã tạo bảng dự toán!');
    }
  };

  document.getElementById('copyPlanBtn').addEventListener('click', copySummaryHandler);
  document.getElementById('copySummaryMainBtn').addEventListener('click', copySummaryHandler);

  document.getElementById('detailAddTripBtn')?.addEventListener('click', () => {
    const exists = (state.multiTrip.stops || []).some((s) => s.id === dest.id);
    if (!exists) {
      addStopToTrip(dest.id, dest.recommendedDays);
    }
    closeOverlay('detailModal');
    openTripBuilderModal();
  });

  document.getElementById('detailFavBtn').addEventListener('click', () => {
    toggleWishlist(dest.id);
    const nowFav = state.wishlist.includes(dest.id);
    const btn = document.getElementById('detailFavBtn');
    btn.className = `btn ${nowFav ? 'btn-accent' : 'btn-outline'} btn-sm`;
    btn.textContent = nowFav ? '❤️ Đã lưu vào Yêu thích' : '🤍 Lưu vào Yêu thích';
  });

  document.getElementById('detailCompareBtn').addEventListener('click', () => {
    toggleCompare(dest.id);
    const nowComp = state.compare.includes(dest.id);
    const btn = document.getElementById('detailCompareBtn');
    btn.className = `btn ${nowComp ? 'btn-primary' : 'btn-outline'} btn-sm`;
    btn.textContent = nowComp ? '⚖️ Đang trong danh sách so sánh' : '⚖️ Thêm vào So sánh';
  });

  // Load & Render Live Real-Time Telemetry (Open-Meteo Weather, 5-day Forecast, UV/AQI, Local Clock & Live Forex)
  async function loadDetailLiveTelemetry() {
    const root = document.getElementById('liveTelemetryRoot');
    if (!root) return;
    const liveMeta = getDestLiveMeta(dest.id);
    const [tel, forex] = await Promise.all([
      fetchDestinationLiveTelemetry(dest.id),
      liveMeta.currency !== 'VND' ? fetchLiveExchangeRates() : Promise.resolve(null)
    ]);
    // Ensure user hasn't closed/switched modal while awaiting
    if (state.activeDetailId !== dest.id || !document.getElementById('liveTelemetryRoot')) return;

    if (!tel) {
      root.innerHTML = `
        <div class="live-tel-header">
          <span class="live-badge-pill">🕐 Giờ địa phương tại ${dest.name}: ${formatLocalTimeAtDest(dest.id)}</span>
          <span class="muted" style="font-size:0.76rem;">Không thể kết nối máy chủ thời tiết lúc này</span>
        </div>
      `;
      return;
    }

    const calcNow = computePlanBreakdown(dest, plan);
    const rateFromVnd = forex?.rates?.[liveMeta.currency] || null;
    const vndPerUnit = rateFromVnd ? Math.round(1 / rateFromVnd) : null;
    const tripInForeign = rateFromVnd ? Math.round(calcNow.perPerson * rateFromVnd) : null;

    root.innerHTML = `
      <div class="live-tel-header">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="live-badge-pill"><span class="live-pulse-dot"></span> LIVE THỜI GIAN THỰC • Open-Meteo</span>
          <span class="muted" style="font-size:0.76rem;">Cập nhật ${tel.fetchedAt} • 🕐 Giờ tại ${dest.name}: <strong>${formatLocalTimeAtDest(dest.id)}</strong></span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-accent btn-xs" id="jumpLivePricesBtn">
            📡 Tra giá vé &amp; phòng THẬT →
          </button>
          <button type="button" class="btn btn-outline btn-xs" id="syncOutfitLiveTempBtn">
            👗 Phối đồ theo nhiệt độ thật (${tel.current.temp}°C) →
          </button>
        </div>
      </div>

      <div class="live-tel-grid">
        <div class="live-tel-stat">
          <small>🌡️ THỜI TIẾT HIỆN TẠI</small>
          <strong>${tel.current.icon} ${tel.current.temp}°C — ${tel.current.label}</strong>
          <span>Cảm giác như ${tel.current.feelsLike}°C • 💧 Ẩm ${tel.current.humidity}% • 💨 Gió ${tel.current.wind} km/h</span>
        </div>
        <div class="live-tel-stat">
          <small>🍃 CHẤT LƯỢNG KHÔNG KHÍ (AQI)</small>
          <strong>${tel.air.aqi !== null ? `AQI ${tel.air.aqi} — ${tel.air.aqiInfo.label}` : 'Không khí ổn định'}</strong>
          <span>${tel.air.pm25 ? `Bụi mịn PM2.5: ${tel.air.pm25} µg/m³` : 'Dữ liệu Open-Meteo Air Quality'}</span>
        </div>
        <div class="live-tel-stat">
          <small>☀️ CHỈ SỐ TIA CỰC TÍM (UV)</small>
          <strong>${tel.air.uv !== null ? `UV ${tel.air.uv} — ${tel.air.uvInfo.label}` : 'UV ổn định'}</strong>
          <span>Gợi ý mang kem chống nắng & kính râm khi ra ngoài</span>
        </div>
      </div>

      <div>
        <small class="muted" style="font-weight:700;display:block;margin-bottom:6px;">📅 Dự báo thực tế 5 ngày tới tại ${dest.name}:</small>
        <div class="forecast-5day-grid">
          ${tel.daily
            .map(
              (d) => `
            <div class="forecast-day-tile" title="${d.desc}">
              <small>${d.label}</small>
              <span class="f-icon">${d.icon}</span>
              <strong>${d.min}° – ${d.max}°C</strong>
              <span class="f-rain">💧 ${d.rainPct}% mưa</span>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      ${
        rateFromVnd
          ? `
        <div class="live-forex-box">
          <div>
            <strong style="font-size:0.84rem;color:var(--primary);">💱 Tỷ giá thực tế hôm nay (${forex.updatedText}): 1 ${liveMeta.currency} ≈ ${vndPerUnit.toLocaleString('vi-VN')} đ</strong>
            <div class="muted" style="font-size:0.77rem;">
              Dự toán chuyến đi (~${formatVND(calcNow.perPerson)}/ng) ≈ <strong>${liveMeta.symbol}${tripInForeign.toLocaleString('vi-VN')} ${liveMeta.currency}</strong>
            </div>
          </div>
          <div class="forex-converter-inline">
            <input type="text" id="liveForexVndInput" value="${formatNumberInput(1000000)}" aria-label="Nhập số tiền VNĐ" />
            <span class="muted" style="font-size:0.78rem;font-weight:700;">đ ≈</span>
            <strong id="liveForexOut" style="color:var(--accent);font-size:0.9rem;">${liveMeta.symbol}${Math.round(1000000 * rateFromVnd).toLocaleString('vi-VN')} ${liveMeta.currency}</strong>
          </div>
        </div>
      `
          : ''
      }
    `;

    root.querySelector('#jumpLivePricesBtn')?.addEventListener('click', () => {
      document.getElementById('sec-booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => runLivePricesLookup(false), 260);
    });

    root.querySelector('#syncOutfitLiveTempBtn')?.addEventListener('click', () => {
      currentWeatherMode = mapTempToOutfitWeatherMode(tel.current.temp);
      renderOutfitStudio();
      document.getElementById('sec-outfit')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast(`🌡️ Đã đồng bộ phối đồ theo nhiệt độ thực tế ${tel.current.temp}°C tại ${dest.name}!`);
    });

    const fxIn = root.querySelector('#liveForexVndInput');
    const fxOut = root.querySelector('#liveForexOut');
    if (fxIn && fxOut && rateFromVnd) {
      fxIn.addEventListener('input', () => {
        const vnd = parseVNDString(fxIn.value);
        const converted = vnd * rateFromVnd;
        const formatted = converted >= 100 ? Math.round(converted).toLocaleString('vi-VN') : converted.toFixed(2);
        fxOut.textContent = `${liveMeta.symbol}${formatted} ${liveMeta.currency}`;
      });
      fxIn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); fxIn.blur(); }
      });
    }
  }

  renderPackingChecklist();
  renderOutfitStudio();
  renderExtraItems();
  syncStudioUI(false);
  openOverlay('detailModal');
  loadDetailLiveTelemetry();

  if (jumpSection) {
    setTimeout(() => {
      document.querySelector(jumpSection)?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  } else {
    document.querySelector('#detailModal .modal').scrollTop = 0;
  }
}

// =========================================================
// WISHLIST & COMPARE
// =========================================================
function toggleWishlist(destId) {
  const idx = state.wishlist.indexOf(destId);
  const dest = DESTINATIONS.find((d) => d.id === destId);
  if (idx === -1) {
    state.wishlist.push(destId);
    showToast(`❤️ Đã lưu ${dest?.name} vào Yêu thích`);
  } else {
    state.wishlist.splice(idx, 1);
    showToast(`Đã bỏ ${dest?.name} khỏi Yêu thích`);
  }
  saveStorage('vivu_wishlist_v1', state.wishlist);
  updateBadges('wishlistCount');
  renderDestinations(false);
  renderWishlistDrawer();
}

function renderWishlistDrawer() {
  const body = document.getElementById('wishlistBody');
  if (state.wishlist.length === 0) {
    body.innerHTML = `
      <div class="empty-state" style="padding:36px 16px;">
        <div class="empty-icon">🤍</div>
        <h3>Chưa có điểm đến yêu thích</h3>
        <p style="font-size:0.86rem;">Nhấn biểu tượng trái tim trên các thẻ điểm đến để lưu lại kế hoạch nhé!</p>
      </div>
    `;
    return;
  }

  body.innerHTML = state.wishlist
    .map((id) => {
      const dest = DESTINATIONS.find((d) => d.id === id);
      if (!dest) return '';
      const calc = computePlanBreakdown(dest);
      return `
        <div class="wish-item">
          <img src="${dest.image}" alt="${dest.name}" data-wish-open="${dest.id}" onerror="this.style.background='${dest.gradient}'" />
          <div class="wish-item-info">
            <h4 data-wish-open="${dest.id}">${dest.name}</h4>
            <p>${dest.country} • ~${formatVND(calc.perPerson)}/người (${calc.days}N)</p>
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-wish-remove="${dest.id}" aria-label="Xóa">✕</button>
        </div>
      `;
    })
    .join('');
}

function toggleCompare(destId) {
  const idx = state.compare.indexOf(destId);
  const dest = DESTINATIONS.find((d) => d.id === destId);
  if (idx !== -1) {
    state.compare.splice(idx, 1);
    showToast(`Đã bỏ ${dest?.name} khỏi danh sách so sánh`);
  } else {
    if (state.compare.length >= 3) {
      showToast('Chỉ có thể so sánh tối đa 3 điểm đến cùng lúc!');
      return;
    }
    state.compare.push(destId);
    showToast(`⚖️ Đã thêm ${dest?.name} vào so sánh (${state.compare.length}/3)`);
  }
  updateBadges('compareCountNav');
  renderCompareBar();
  renderDestinations(false);
}

function renderCompareBar() {
  const bar = document.getElementById('compareBar');
  const itemsEl = document.getElementById('compareBarItems');
  const launchBtn = document.getElementById('launchCompareBtn');

  if (state.compare.length === 0) {
    bar.classList.remove('is-open');
    bar.setAttribute('aria-hidden', 'true');
    return;
  }

  bar.classList.add('is-open');
  bar.setAttribute('aria-hidden', 'false');
  itemsEl.innerHTML = state.compare
    .map((id) => {
      const dest = DESTINATIONS.find((d) => d.id === id);
      if (!dest) return '';
      return `
        <span class="compare-pill">
          ${dest.name}
          <button type="button" data-remove-compare="${dest.id}" aria-label="Bỏ ${dest.name}">✕</button>
        </span>
      `;
    })
    .join('');

  launchBtn.textContent =
    state.compare.length >= 2 ? `So sánh ngay (${state.compare.length})` : 'Chọn thêm 1 nơi để so sánh';
}

function openCompareModal() {
  if (state.compare.length < 2) {
    showToast('Hãy chọn ít nhất 2 điểm đến (nhấn ⚖️ trên thẻ) để mở bảng so sánh!');
    return;
  }

  const items = state.compare
    .map((id) => {
      const d = DESTINATIONS.find((item) => item.id === id);
      if (!d) return null;
      return {
        ...d,
        calc: computePlanBreakdown(d),
        isCustom: isPlanCustomized(d)
      };
    })
    .filter(Boolean);

  const body = document.getElementById('compareModalBody');

  body.innerHTML = `
    <div class="compare-table-wrap">
      <table class="compare-table">
        <thead>
          <tr>
            <th>Tiêu chí so sánh</th>
            ${items
              .map(
                (d) => `
              <th>
                <div class="compare-col-head">
                  <img src="${d.image}" alt="${d.name}" onerror="this.style.background='${d.gradient}'" />
                  <div>
                    <strong>${d.name}</strong>
                    ${d.isCustom ? '<span class="custom-dot-badge" style="margin-left:4px;">Đã chỉnh ✏️</span>' : ''}
                  </div>
                  <span class="muted" style="font-size:0.8rem;">${d.country} • ⭐ ${d.rating.toFixed(1)}</span>
                </div>
              </th>
            `
              )
              .join('')}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>💰 Tổng chi phí / người</td>
            ${items
              .map(
                (d) =>
                  `<td>
                    <strong style="color:var(--primary);font-size:1.05rem;">~${formatVND(d.calc.perPerson)}</strong>
                    <br /><span class="muted">${d.calc.days} ngày ${d.calc.nights} đêm (${d.calc.people} người)</span>
                  </td>`
              )
              .join('')}
          </tr>
          <tr>
            <td>🚦 Di chuyển khứ hồi / người</td>
            ${items.map((d) => `<td>${d.calc.transportOpt.icon} ${d.calc.transportOpt.label}<br /><strong>~${formatVND(d.calc.categories.flight / d.calc.people)}</strong></td>`).join('')}
          </tr>
          <tr>
            <td>🏨 Lưu trú / người</td>
            ${items.map((d) => `<td>~${formatVND(d.calc.categories.stay / d.calc.people)}</td>`).join('')}
          </tr>
          <tr>
            <td>🗓️ Tháng đi đẹp nhất</td>
            ${items.map((d) => `<td><strong>${formatBestMonthsText(d.bestMonths)}</strong></td>`).join('')}
          </tr>
          <tr>
            <td>🛂 Thủ tục / Visa</td>
            ${items.map((d) => `<td>${d.visaNote}</td>`).join('')}
          </tr>
          <tr>
            <td>🛏️ Khu vực nên ở</td>
            ${items
              .map((d) => `<td>${(d.practicalGuide?.stayAreas || []).map((a) => `• ${a.area} (${a.priceRange})`).join('<br />')}</td>`)
              .join('')}
          </tr>
          <tr>
            <td>📍 Điểm tham quan nổi bật</td>
            ${items
              .map((d) => `<td>${(d.highlightsDetailed || []).slice(0, 4).map((h) => `• ${h.name}`).join('<br />')}</td>`)
              .join('')}
          </tr>
          <tr>
            <td>🍜 Đặc sản & Quán ngon</td>
            ${items
              .map((d) => `<td>${(d.signatureFoods || []).slice(0, 3).map((f) => `• <strong>${f.dish}</strong> (${f.priceRange})`).join('<br />')}</td>`)
              .join('')}
          </tr>
          <tr>
            <td>Hành động</td>
            ${items
              .map(
                (d) =>
                  `<td><button type="button" class="btn btn-primary btn-xs" data-compare-open="${d.id}">📖 Xem cẩm nang & Dự toán →</button></td>`
              )
              .join('')}
          </tr>
        </tbody>
      </table>
    </div>
  `;

  openOverlay('compareModal');
}

// =========================================================
// ROULETTE + CONFETTI
// =========================================================
function launchConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#0d7a71', '#e85d42', '#2563eb', '#eab308', '#10b981', '#8b5cf6'];
  const particles = Array.from({ length: 75 }, () => ({
    x: canvas.width / 2 + (Math.random() - 0.5) * 140,
    y: canvas.height / 2 - 40,
    vx: (Math.random() - 0.5) * 15,
    vy: -Math.random() * 14 - 4,
    size: Math.random() * 7 + 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.25,
    alpha: 1
  }));

  let frame = 0;
  function renderFrame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.42;
      p.vx *= 0.985;
      p.rot += p.vRot;
      if (frame > 45) p.alpha -= 0.025;
      if (p.alpha > 0 && p.y < canvas.height + 30) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
    });
    frame++;
    if (alive && frame < 110) {
      requestAnimationFrame(renderFrame);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(renderFrame);
}

function getRoulettePool() {
  if (state.rouletteFilter === 'vietnam') return DESTINATIONS.filter((d) => d.region === 'vietnam');
  if (state.rouletteFilter === 'international') return DESTINATIONS.filter((d) => d.region === 'international');
  if (state.rouletteFilter === 'budget') {
    return DESTINATIONS.filter((d) => computePlanBreakdown(d).perPerson <= 6000000);
  }
  return DESTINATIONS;
}

function renderRouletteCard(dest, isWinner = false) {
  const calc = computePlanBreakdown(dest);
  return `
    <div class="roulette-card">
      <img src="${dest.image}" alt="${dest.name}" style="background:${dest.gradient}" onerror="this.style.display='none'" />
      <div>
        <span class="region-pill" style="background:var(--primary-soft);color:var(--primary);margin-bottom:8px;display:inline-block;">
          ${isWinner ? '🎉 Chốt kèo!' : '🎲 Đang lướt...'} • ${dest.country}
        </span>
        <h3>${dest.name}</h3>
        <p style="font-size:0.87rem;color:var(--ink-muted);margin-bottom:8px;">${dest.tagline}</p>
        <strong style="font-size:0.92rem;color:var(--primary);">~${formatVND(calc.perPerson)} / người • ${calc.days}N${calc.nights}Đ</strong>
      </div>
    </div>
  `;
}

function spinRoulette() {
  if (state.isSpinning) return;
  const pool = getRoulettePool();
  if (pool.length === 0) return;

  state.isSpinning = true;
  state.rouletteWinner = null;

  const stage = document.getElementById('rouletteStage');
  const spinBtn = document.getElementById('spinRouletteBtn');
  const viewBtn = document.getElementById('viewRouletteResultBtn');

  spinBtn.disabled = true;
  spinBtn.textContent = '🎲 Đang quay định mệnh...';
  viewBtn.classList.add('hidden');
  stage.classList.remove('winner');
  stage.classList.add('spinning');

  const totalSteps = 16;
  let step = 0;

  function tick() {
    const pick = pool[Math.floor(Math.random() * pool.length)];
    stage.innerHTML = renderRouletteCard(pick, false);
    step++;

    if (step < totalSteps) {
      const delay = 48 + step * 15;
      setTimeout(tick, delay);
    } else {
      const winner = pool[Math.floor(Math.random() * pool.length)];
      state.rouletteWinner = winner;
      state.isSpinning = false;
      stage.classList.remove('spinning');
      stage.classList.add('winner');
      stage.innerHTML = renderRouletteCard(winner, true);
      spinBtn.disabled = false;
      spinBtn.textContent = '🎲 Quay lại lần nữa';
      viewBtn.classList.remove('hidden');
      launchConfetti();
    }
  }

  tick();
}

// =========================================================
// MULTI-DESTINATION TRIP BUILDER ("GHÉP CUNG ĐƯỜNG ĐA ĐIỂM")
// =========================================================
function saveMultiTrip(fitMap = false) {
  saveStorage('vivu_multi_trip_v1', state.multiTrip);
  updateBadges('tripCountNav');
  renderTripDock();
  renderDestinations(false);
  if (liveMapInstance) {
    liveMapInstance.drawRoute(
      (state.multiTrip.stops || []).map((s) => s.id),
      state.originCity,
      { fitView: fitMap }
    );
  }
}

function addStopToTrip(destId, customDays = null) {
  const dest = DESTINATIONS.find((d) => d.id === destId);
  if (!dest) return;
  if (!Array.isArray(state.multiTrip.stops)) state.multiTrip.stops = [];
  if (state.multiTrip.stops.some((s) => s.id === destId)) {
    showToast(`${dest.name} đã có trong hành trình đa điểm rồi!`);
    return;
  }
  if (state.multiTrip.stops.length >= 5) {
    showToast('Tối đa 5 điểm đến trong một cung đường để lịch trình không bị quá tải!');
    return;
  }
  state.multiTrip.stops.push({ id: dest.id, days: customDays || Math.min(3, dest.recommendedDays) });
  saveMultiTrip();
  showToast(`🗺️ Đã ghép ${dest.name} vào hành trình (${state.multiTrip.stops.length} điểm)`);
}

function toggleStopInTrip(destId) {
  if (!Array.isArray(state.multiTrip.stops)) state.multiTrip.stops = [];
  const idx = state.multiTrip.stops.findIndex((s) => s.id === destId);
  const dest = DESTINATIONS.find((d) => d.id === destId);
  if (idx !== -1) {
    state.multiTrip.stops.splice(idx, 1);
    saveMultiTrip();
    showToast(`Đã bỏ ${dest?.name} khỏi hành trình đa điểm`);
  } else {
    addStopToTrip(destId);
  }
}

function loadPresetIntoMultiTrip(preset) {
  state.multiTrip = normalizeMultiTripState({
    ...state.multiTrip,
    stops: preset.stops.map((s) => ({ ...s })),
    outboundMode: null,
    returnMode: null,
    mainTransportOverride: null,
    legOverrides: {},
    itineraryEdits: {}
  });
  state.multiTripUI.expandedStops = {};
  state.multiTripUI.itineraryFilter = 'all';
  state.multiTripUI.openAddSlotDay = null;
  saveMultiTrip();
}

let activePresetZone = 'all';

function renderPresetRoutes() {
  const grid = document.getElementById('presetRoutesGrid');
  if (!grid) return;

  const filtered = activePresetZone === 'all'
    ? PRESET_MULTI_TRIPS
    : PRESET_MULTI_TRIPS.filter((p) => p.zone === activePresetZone);

  grid.innerHTML = filtered.map((preset, idx) => {
    const lp = localizePreset(preset);
    const calc = computeMultiTripPlan(
      { stops: preset.stops, people: 2, rooms: 1, tier: 'standard' },
      DESTINATIONS,
      state.checkInDate,
      state.originCity
    );
    if (!calc) return '';
    const thumbs = calc.stops.map((st) => `<img src="${st.dest.image}" alt="${localizeDest(st.dest).name}" loading="lazy" />`).join('');
    const chain = calc.stops.map((st) => `${localizeDest(st.dest).name.split('–')[0].trim()} (${st.days}${tx('N', 'D')})`).join(' → ');
    const stagger = Math.min(idx * 45, 320);

    return `
      <button type="button" class="preset-route-card glare-target" style="--stagger: ${stagger}ms;" data-load-preset="${preset.id}">
        <div class="preset-thumbs" style="--cols: ${calc.stops.length}">${thumbs}</div>
        <div class="preset-badge-row">
          <span class="preset-badge">${lp.badge}</span>
          <span class="preset-days">${calc.totalDays}${tx('N', 'D')}${calc.totalNights}${tx('Đ', 'N')}</span>
        </div>
        <h4>${lp.title}</h4>
        <div class="preset-chain-text">${chain}</div>
        <div class="preset-footer">
          <strong>~${formatVND(calc.perPerson)} / ${tx('người', 'pax')}</strong>
          <span>${tx('Mở & Tinh chỉnh →', 'Open & Customize →')}</span>
        </div>
      </button>
    `;
  }).join('');
}

function renderTripDock() {
  const dock = document.getElementById('tripDock');
  const routeEl = document.getElementById('tripDockRoute');
  if (!dock || !routeEl) return;

  const stops = state.multiTrip.stops || [];
  if (stops.length === 0) {
    dock.classList.remove('is-open');
    dock.setAttribute('aria-hidden', 'true');
    return;
  }

  const calc = computeMultiTripPlan(state.multiTrip, DESTINATIONS, state.checkInDate, state.originCity);
  if (!calc) return;

  dock.classList.add('is-open');
  dock.setAttribute('aria-hidden', 'false');

  const chainHTML = calc.stops
    .map(
      (st, idx) =>
        `<span class="dock-stop-pill">${idx + 1}. ${localizeDest(st.dest).name.split('–')[0].trim()} (${st.days}${tx('N', 'D')})</span>`
    )
    .join('<span class="dock-arrow">→</span>');

  routeEl.innerHTML = `
    ${chainHTML}
    <span class="dock-summary-chip">${calc.totalDays}${tx('N', 'D')}${calc.totalNights}${tx('Đ', 'N')} • ~${formatVND(calc.perPerson)}/${tx('người', 'pax')}</span>
  `;
}

function openTripBuilderModal() {
  renderTripBuilderBody();
  openOverlay('tripBuilderModal');
}

const MT_BUDGET_META = [
  { key: 'mainTransport', label: 'Vé đi đầu & về cuối', icon: '✈️', color: '#2563eb' },
  { key: 'interCity', label: 'Di chuyển nối chặng', icon: '🚦', color: '#0284c7' },
  { key: 'stay', label: 'Tổng lưu trú', icon: '🏨', color: '#0d7a71' },
  { key: 'food', label: 'Tổng ăn uống', icon: '🍜', color: '#e85d42' },
  { key: 'local', label: 'Đi lại nội đô', icon: '🚕', color: '#d97706' },
  { key: 'activities', label: 'Vé tham quan', icon: '🎟️', color: '#7c3aed' },
  { key: 'extras', label: 'Dự phòng & Phát sinh', icon: '🛍️', color: '#059669' }
];

function renderTripBuilderBody() {
  const body = document.getElementById('tripBuilderBody');
  if (!body) return;

  state.multiTrip = normalizeMultiTripState(state.multiTrip);
  const stops = state.multiTrip.stops;
  const availableToAdd = DESTINATIONS.filter((d) => !stops.some((s) => s.id === d.id));

  if (stops.length === 0) {
    body.innerHTML = `
      <div class="empty-state" style="padding:36px 20px;">
        <div class="empty-icon">🗺️</div>
        <h3>Chưa có điểm đến nào trong hành trình đa điểm</h3>
        <p style="margin-bottom:16px;">Chọn nhanh một cung đường gợi ý hoặc thêm điểm đầu tiên bên dưới để bắt đầu ghép tuyến & tinh chỉnh!</p>
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:20px;">
          ${PRESET_MULTI_TRIPS.slice(0, 4)
            .map(
              (p) =>
                `<button type="button" class="btn btn-outline btn-sm" data-builder-preset="${p.id}">✨ ${p.title}</button>`
            )
            .join('')}
        </div>
        <div class="builder-add-bar" style="max-width:520px;margin:0 auto;">
          <select id="builderAddSelect">
            <option value="">-- Chọn điểm đến đầu tiên --</option>
            ${availableToAdd.map((d) => `<option value="${d.id}">${d.region === 'vietnam' ? '🇻🇳' : '✈️'} ${d.name} (${d.country})</option>`).join('')}
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="builderAddBtn">+ Thêm chặng</button>
        </div>
      </div>
    `;
    bindTripBuilderEvents(body, null);
    return;
  }

  const calc = computeMultiTripPlan(state.multiTrip, DESTINATIONS, state.checkInDate, state.originCity);
  if (!calc) return;
  const originMeta = getOriginMeta(state.originCity);
  const allDomestic = calc.stops.every((s) => s.dest.region === 'vietnam');
  const hasIslandStop = calc.stops.some((s) => ['phu-quoc', 'con-dao'].includes(s.dest.id));
  const hasIntlStop = calc.stops.some((s) => s.dest.region !== 'vietnam');
  const canDriveRoute = allDomestic && !hasIslandStop;
  const isMixedRegionsFar =
    (hasIntlStop && calc.stops.some((s) => s.dest.region === 'vietnam')) ||
    (new Set(calc.stops.map((s) => s.dest.subRegion)).size >= 3 && hasIntlStop);
  const isMotorbikeRoute =
    calc.outboundOpt.mode === 'motorbike' ||
    calc.returnOpt.mode === 'motorbike' ||
    calc.legs.some((l) => l.modeId === 'motorbike');
  const multiMapsUrl = canDriveRoute
    ? buildMultiStopMapsUrl(calc.stops, state.originCity, true, isMotorbikeRoute ? 'motorbike' : 'driving')
    : buildMapsPlaceUrl(calc.stops[0].dest.name, calc.stops[0].dest);

  // Donut SVG math
  const r = 46;
  const circum = 2 * Math.PI * r;
  let donutOffset = 0;
  const safeTotal = Math.max(1, calc.grandTotal);
  const donutSegments = MT_BUDGET_META.map((cat) => {
    const val = calc.categories[cat.key] || 0;
    const frac = calc.grandTotal > 0 ? val / safeTotal : 0;
    const segLen = frac * circum;
    const el = `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${cat.color}" stroke-width="14" stroke-dasharray="${segLen} ${circum}" stroke-dashoffset="${-donutOffset}" />`;
    donutOffset += segLen;
    return { ...cat, val, pct: Math.round(frac * 100), svg: el };
  });

  // Target budget banner state
  let targetBannerHTML = '';
  if (calc.targetPerPerson > 0) {
    const diff = calc.perPerson - calc.targetPerPerson;
    if (diff <= -200000) {
      targetBannerHTML = `
        <div class="budget-status-banner ok" style="margin-top:8px;">
          <span>✅ Trong tầm ví! Còn dư ${formatVND(Math.abs(diff))} / người</span>
        </div>`;
    } else if (diff <= 0) {
      targetBannerHTML = `
        <div class="budget-status-banner warn" style="margin-top:8px;">
          <span>👌 Vừa khít ngân sách mục tiêu (${formatVND(calc.targetPerPerson)} / ng)</span>
        </div>`;
    } else {
      targetBannerHTML = `
        <div class="budget-status-banner over" style="margin-top:8px;">
          <span>⚠️ Vượt mục tiêu +${formatVND(diff)} / người</span>
          <button type="button" class="btn btn-accent btn-xs" id="mtAutoOptimizeBtn">✨ Tự tối ưu vừa ví</button>
        </div>`;
    }
  }

  const activeFilter = state.multiTripUI.itineraryFilter || 'all';
  const filteredTimeline = calc.combinedTimeline.filter((entry) => {
    if (activeFilter === 'all') return true;
    if (entry.type === 'transfer') return entry.leg.from.id === activeFilter || entry.leg.to.id === activeFilter;
    return entry.dest.id === activeFilter;
  });

  const hasItineraryEdits = Object.keys(state.multiTrip.itineraryEdits || {}).length > 0;

  body.innerHTML = `
    <!-- 1. Top Global Trip Controls -->
    <div class="builder-top-controls">
      <div class="param-card">
        <label>👥 ${tx('Số người đi', 'Travelers')}</label>
        <div class="stepper-control">
          <button type="button" class="stepper-btn" data-mt-step="people" data-delta="-1">−</button>
          <span class="stepper-val">${calc.people} ${tx('người', 'pax')}</span>
          <button type="button" class="stepper-btn" data-mt-step="people" data-delta="1">+</button>
        </div>
      </div>
      <div class="param-card">
        <label>🛏️ ${tx('Số phòng mỗi đêm', 'Rooms / night')}</label>
        <div class="stepper-control">
          <button type="button" class="stepper-btn" data-mt-step="rooms" data-delta="-1">−</button>
          <span class="stepper-val">${calc.rooms} ${tx('phòng', 'room(s)')}</span>
          <button type="button" class="stepper-btn" data-mt-step="rooms" data-delta="1">+</button>
        </div>
      </div>
      <div class="param-card">
        <label for="mtStartDate">🗓️ ${tx('Ngày khởi hành', 'Departure date')}</label>
        <input type="date" id="mtStartDate" class="vnd-input" value="${state.checkInDate}" />
      </div>
      <div class="param-card">
        <label>✨ ${tx('Mức chi tiêu chung', 'Spending tier')}</label>
        <div style="display:flex;gap:4px;">
          ${[
            { id: 'saver', label: tx('Tiết kiệm', 'Saver') },
            { id: 'standard', label: tx('Chuẩn', 'Standard') },
            { id: 'luxury', label: tx('Sang', 'Luxury') }
          ]
            .map(
              (t) =>
                `<button type="button" class="btn ${calc.tier === t.id ? 'btn-primary' : 'btn-outline'} btn-xs" style="flex:1;padding:5px 6px;" data-mt-tier="${t.id}">${t.label}</button>`
            )
            .join('')}
        </div>
      </div>
    </div>

    <!-- 2. Add More Stops & Reset Bar -->
    <div class="builder-add-bar">
      <strong style="font-size:0.86rem;">➕ Ghép thêm chặng (${stops.length}/5):</strong>
      <select id="builderAddSelect" ${stops.length >= 5 ? 'disabled' : ''}>
        <option value="">-- Chọn điểm tiếp theo để nối tuyến --</option>
        ${availableToAdd.map((d) => `<option value="${d.id}">${d.region === 'vietnam' ? '🇻🇳' : '✈️'} ${d.name} (${d.country})</option>`).join('')}
      </select>
      <button type="button" class="btn btn-primary btn-sm" id="builderAddBtn" ${stops.length >= 5 ? 'disabled' : ''}>+ Nối chặng</button>
      <button type="button" class="btn btn-outline btn-xs" id="mtResetTweaksBtn" title="Khôi phục mọi tùy chỉnh giá, chặng nối và lịch trình">↺ Đặt lại tinh chỉnh</button>
      <button type="button" class="btn btn-ghost btn-xs" id="builderClearBtn">Xóa hết</button>
    </div>

    ${
      isMixedRegionsFar
        ? `<div class="mt-route-warning">⚠️ Lưu ý tuyến ghép: Hành trình của bạn đang gộp nhiều vùng/quốc gia cách nhau rất xa — cân nhắc tăng thêm số ngày hoặc tách thành 2 chuyến riêng để tránh mất sức vì di chuyển nhé!</div>`
        : ''
    }

    <!-- 3. Outbound & Return Main Transport Customizer + Origin Switcher -->
    <div class="mt-main-transport-box">
      <div class="mt-main-transport-head">
        <div>
          <strong style="font-size:0.9rem;">🛫 Xuất phát từ ${originMeta.label} → ${calc.stops[0].dest.name} & Về từ ${calc.stops[calc.stops.length - 1].dest.name}</strong>
          <div class="muted" style="font-size:0.77rem;">Đổi thành phố xuất phát hoặc loại phương tiện thực tế bạn muốn đi — lịch trình & giá tự cập nhật ngay.</div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <div class="mt-mini-pills">
            ${Object.values(ORIGIN_CITIES)
              .map(
                (o) =>
                  `<button type="button" class="mt-mini-pill ${state.originCity === o.id ? 'active' : ''}" data-mt-origin="${o.id}">📍 ${o.label}</button>`
              )
              .join('')}
          </div>
          <label class="toggle-switch" title="Bật/tắt tính chi phí vé đi & về">
            <input type="checkbox" data-mt-toggle="mainTransport" ${calc.enabled.mainTransport ? 'checked' : ''} />
            <span class="toggle-slider"></span>
          </label>
        </div>
      </div>
      <div class="mt-main-transport-grid" style="${calc.enabled.mainTransport ? '' : 'opacity:0.45;pointer-events:none;'}">
        <div class="mt-transport-col">
          <label>Chiều đi tới ${calc.stops[0].dest.name}:</label>
          <div class="mt-mini-pills">
            ${calc.outboundOptions
              .map(
                (o) =>
                  `<button type="button" class="mt-mini-pill ${calc.outboundOpt.mode === o.mode ? 'active' : ''}" data-mt-outbound="${o.mode}">${o.icon} ${o.label}</button>`
              )
              .join('')}
          </div>
        </div>
        <div class="mt-transport-col">
          <label>Chiều về từ ${calc.stops[calc.stops.length - 1].dest.name}:</label>
          <div class="mt-mini-pills">
            ${calc.returnOptions
              .map(
                (o) =>
                  `<button type="button" class="mt-mini-pill ${calc.returnOpt.mode === o.mode ? 'active' : ''}" data-mt-return="${o.mode}">${o.icon} ${o.label}</button>`
              )
              .join('')}
          </div>
        </div>
        <div class="mt-transport-col">
          <label for="mtMainTransportInput">Tổng đi+về / người (VNĐ):</label>
          <input type="text" id="mtMainTransportInput" class="vnd-input" value="${formatNumberInput(calc.mainPerPersonEffective)}" style="width:100%;text-align:right;font-weight:700;" />
        </div>
      </div>
    </div>

    <!-- 4. Visual Connected Route Chain with Per-Stop & Per-Connector Customizers -->
    <div class="route-chain-list">
      ${calc.stops
        .map((st, idx) => {
          const stopPartners = buildBookingPartners(st.dest, {
            checkIn: st.checkIn,
            nights: st.nights,
            people: calc.people,
            rooms: calc.rooms,
            originId: state.originCity
          });
          const bookingLink = stopPartners.find((p) => p.id === 'booking')?.url || '#';
          const agodaLink = stopPartners.find((p) => p.id === 'agoda')?.url || '#';
          const leg = calc.legs[idx];
          const nextStop = calc.stops[idx + 1] || null;
          const nextPartners = nextStop
            ? buildBookingPartners(nextStop.dest, {
                checkIn: nextStop.checkIn,
                nights: nextStop.nights,
                people: calc.people,
                rooms: calc.rooms,
                originId: state.originCity
              })
            : [];
          const nextBookingLink = nextPartners.find((p) => p.id === 'booking')?.url || '#';
          const nextAgodaLink = nextPartners.find((p) => p.id === 'agoda')?.url || '#';
          const legBooking = leg && nextStop
            ? buildIntercityLegBookingLink(st.dest, nextStop.dest, leg, { travelDate: nextStop.checkIn })
            : null;
          const isExpanded = Boolean(state.multiTripUI.expandedStops[st.dest.id]);
          const roomMax = Math.max(4000000, Math.round(st.defaults.roomNight * 2.5));
          const foodMax = Math.max(1500000, Math.round(st.defaults.foodDay * 2.5));
          const localMax = Math.max(1000000, Math.round(st.defaults.localDay * 2.5));

          return `
            <div class="stop-row-card ${isExpanded ? 'is-expanded' : ''}">
              <div class="stop-row-main">
                <img src="${st.dest.image}" alt="${st.dest.name}" />
                <div class="stop-row-meta">
                  <div class="stop-row-title">
                    <span class="stop-num-badge">Chặng ${idx + 1}</span>
                    <strong style="font-size:1rem;">${st.dest.name}</strong>
                    <span class="muted" style="font-size:0.8rem;">${st.dest.country}</span>
                    ${
                      getCachedWeather(st.dest.id)
                        ? `<span class="stop-live-temp">${getCachedWeather(st.dest.id).icon} ${getCachedWeather(st.dest.id).temp}°C lúc này</span>`
                        : ''
                    }
                    ${st.roomBooked ? `<span class="stop-booked-badge">✅ Đã chốt phòng</span>` : ''}
                    ${st.isCustomized ? `<span class="stop-custom-badge">✏️ Đã tinh chỉnh</span>` : ''}
                  </div>
                  <div class="muted" style="font-size:0.8rem;">
                    📅 ${st.checkIn} → ${st.checkOut} (${st.days} ngày • ${st.nights} đêm) • Chi phí tại điểm: <strong style="color:var(--primary);">~${formatVND(st.livingPerPerson)}/người</strong>
                  </div>
                  ${st.note ? `<div style="font-size:0.78rem;color:var(--accent);font-weight:600;">📝 ${st.note}</div>` : ''}
                  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;align-items:center;">
                    <button type="button" class="btn ${isExpanded ? 'btn-primary' : 'btn-outline'} btn-xs" data-mt-expand="${st.dest.id}">
                      ${isExpanded ? '▲ Thu gọn tinh chỉnh' : '⚙️ Tinh chỉnh chặng này'}
                    </button>
                    <a class="inline-ext-link" href="${bookingLink}" target="_blank" rel="noopener noreferrer">🏨 Booking ↗</a>
                    <a class="inline-ext-link" href="${agodaLink}" target="_blank" rel="noopener noreferrer">🛏️ Agoda ↗</a>
                    <button type="button" class="btn btn-soft btn-xs" data-mt-jump-stay="${st.dest.id}">📍 Khu ở &amp; giá phòng</button>
                    <button type="button" class="btn btn-ghost btn-xs" data-mt-open-detail="${st.dest.id}">📖 Cẩm nang riêng</button>
                  </div>
                </div>
                <div class="stop-row-controls">
                  <div class="stepper-control" style="gap:6px;">
                    <button type="button" class="stepper-btn" data-mt-days="${idx}" data-delta="-1" title="Giảm ngày">−</button>
                    <span class="stepper-val" style="font-size:0.86rem;min-width:48px;text-align:center;">${st.days} ngày</span>
                    <button type="button" class="stepper-btn" data-mt-days="${idx}" data-delta="1" title="Tăng ngày">+</button>
                  </div>
                  <button type="button" class="btn btn-outline btn-xs" data-mt-move="${idx}" data-dir="-1" ${idx === 0 ? 'disabled' : ''} title="Đưa lên trước">↑</button>
                  <button type="button" class="btn btn-outline btn-xs" data-mt-move="${idx}" data-dir="1" ${idx === calc.stops.length - 1 ? 'disabled' : ''} title="Đưa xuống sau">↓</button>
                  <button type="button" class="btn btn-ghost btn-xs" data-mt-del="${idx}" title="Xóa chặng">✕</button>
                </div>
              </div>

              ${
                isExpanded
                  ? `
                <div class="stop-custom-drawer">
                  <div class="stop-custom-grid">
                    <div class="stop-custom-field">
                      <div class="stop-custom-field-head">
                        <span>🏨 Phòng / đêm</span>
                        <small class="muted">${st.nights} đêm × ${calc.rooms} phòng</small>
                      </div>
                      <input type="range" class="styled-range" min="0" max="${roomMax}" step="50000" value="${Math.min(roomMax, st.units.roomNight)}" data-stop-range="${idx}" data-field="roomNight" />
                      <input type="text" value="${formatNumberInput(st.units.roomNight)}" data-stop-input="${idx}" data-field="roomNight" />
                    </div>
                    <div class="stop-custom-field">
                      <div class="stop-custom-field-head">
                        <span>🍜 Ăn uống / ngày / ng</span>
                        <small class="muted">${st.days} ngày</small>
                      </div>
                      <input type="range" class="styled-range" min="0" max="${foodMax}" step="25000" value="${Math.min(foodMax, st.units.foodDay)}" data-stop-range="${idx}" data-field="foodDay" />
                      <input type="text" value="${formatNumberInput(st.units.foodDay)}" data-stop-input="${idx}" data-field="foodDay" />
                    </div>
                    <div class="stop-custom-field">
                      <div class="stop-custom-field-head">
                        <span>🚕 Đi lại nội đô / ngày</span>
                        <small class="muted">${st.days} ngày</small>
                      </div>
                      <input type="range" class="styled-range" min="0" max="${localMax}" step="25000" value="${Math.min(localMax, st.units.localDay)}" data-stop-range="${idx}" data-field="localDay" />
                      <input type="text" value="${formatNumberInput(st.units.localDay)}" data-stop-input="${idx}" data-field="localDay" />
                    </div>
                  </div>

                  ${
                    st.ticketItems.length > 0
                      ? `
                    <div class="stop-tickets-box">
                      <div class="stop-tickets-head">
                        <strong style="font-size:0.81rem;">🎟️ Tick chọn vé tham quan muốn đi tại ${st.dest.name}:</strong>
                        <div style="display:flex;align-items:center;gap:8px;">
                          <span class="muted" style="font-size:0.77rem;">Tổng vé/ng:</span>
                          <input type="text" value="${formatNumberInput(st.units.activitiesPerPerson)}" data-stop-input="${idx}" data-field="activitiesPerPerson" style="width:110px;font-family:inherit;font-size:0.8rem;font-weight:700;padding:4px 8px;border-radius:8px;border:1px solid var(--border-strong);text-align:right;background:#fff;" />
                        </div>
                      </div>
                      <div class="stop-ticket-chips">
                        ${st.ticketItems
                          .map((tk) => {
                            const isChecked = st.selectedTickets ? st.selectedTickets.includes(tk.idx) : false;
                            return `
                              <label class="stop-ticket-chip ${isChecked ? 'checked' : ''}">
                                <input type="checkbox" data-stop-ticket="${idx}" data-ticket-idx="${tk.idx}" ${isChecked ? 'checked' : ''} style="accent-color:var(--primary);" />
                                <span>${tk.name}</span>
                                <small class="muted">(${tk.priceLabel})</small>
                              </label>
                            `;
                          })
                          .join('')}
                      </div>
                    </div>
                  `
                      : ''
                  }

                  <div class="stop-note-row">
                    <input type="text" placeholder="📝 Ghi chú riêng cho chặng ${st.dest.name} (VD: ở gần biển Mỹ Khê, ưu tiên quán hải sản...)" value="${st.note.replace(/"/g, '&quot;')}" data-stop-note="${idx}" />
                    <button type="button" class="btn btn-outline btn-xs" data-stop-reset="${idx}">↺ Mặc định chặng này</button>
                  </div>
                </div>
              `
                  : ''
              }
            </div>
            ${
              leg
                ? `
              <div class="intercity-connector" style="${calc.enabled.interCity ? '' : 'opacity:0.5;'}">
                <div class="intercity-connector-top">
                  <div>
                    <strong>${leg.icon} Nối chặng ${st.dest.name} → ${leg.to.name}:</strong> ${leg.mode} (${leg.duration})
                    <div class="muted" style="font-size:0.75rem;">${leg.note} • <em>${leg.costHint}</em></div>
                  </div>
                  <strong style="white-space:nowrap;">~${formatVND(leg.costPerPerson)} / người</strong>
                </div>
                <div class="intercity-connector-controls">
                  <div class="mt-mini-pills">
                    ${leg.options
                      .map(
                        (opt) =>
                          `<button type="button" class="mt-mini-pill ${leg.selectedOptionId === opt.id ? 'active' : ''}" data-leg-pair="${leg.pairKey}" data-leg-opt="${opt.id}">${opt.label}</button>`
                      )
                      .join('')}
                  </div>
                  <div class="leg-price-editor">
                    <span>${leg.pricingType === 'perCar' ? 'Giá / xe:' : leg.pricingType === 'perBike' ? 'Giá / xe máy:' : 'Giá / vé:'}</span>
                    <input type="text" value="${formatNumberInput(leg.unitCost)}" data-leg-cost="${leg.pairKey}" />
                  </div>
                </div>
                ${
                  nextStop
                    ? `
                  <div class="intercity-booking-strip">
                    <div class="ic-book-left">
                      ${
                        legBooking
                          ? `<a class="ic-book-pill transport" href="${legBooking.url}" target="_blank" rel="noopener noreferrer">${legBooking.icon} ${legBooking.label} ↗</a>`
                          : ''
                      }
                    </div>
                    <div class="ic-book-right">
                      <span class="ic-stay-label">🏨 Chỗ ở sau khi tới <strong>${nextStop.dest.name.split('–')[0].trim()}</strong> (${nextStop.checkIn} → ${nextStop.checkOut} • ${nextStop.nights} đêm):</span>
                      <a class="ic-book-pill booking" href="${nextBookingLink}" target="_blank" rel="noopener noreferrer">🏨 Booking ↗</a>
                      <a class="ic-book-pill agoda" href="${nextAgodaLink}" target="_blank" rel="noopener noreferrer">🛏️ Agoda ↗</a>
                      <button type="button" class="ic-book-pill stay-jump" data-mt-jump-stay="${nextStop.dest.id}">📍 Xem khu ở &amp; giá ↓</button>
                    </div>
                  </div>
                `
                    : ''
                }
              </div>
            `
                : ''
            }
          `;
        })
        .join('')}
    </div>

    <!-- 5. Multi-Trip Budget Studio (Toggles + Donut + Target + Buffer + Extras) -->
    <div class="builder-budget-card">
      <div class="builder-budget-top">
        <div>
          <span class="section-eyebrow">💰 STUDIO NGÂN SÁCH ĐA ĐIỂM (${calc.totalDays}N${calc.totalNights}Đ)</span>
          <div style="font-size:1.75rem;font-weight:800;color:var(--primary);line-height:1.15;">
            ${formatFullVND(calc.perPerson)} <span style="font-size:0.9rem;font-weight:600;color:var(--ink-muted);">/ người</span>
          </div>
          <div class="muted" style="font-size:0.83rem;">Tổng cả nhóm (${calc.people} người • ${calc.rooms} phòng): <strong>${formatFullVND(calc.grandTotal)}</strong> • Trung bình ~${formatVND(calc.perPerson / calc.totalDays)}/ngày</div>
        </div>
        <div class="mt-action-strip">
          <a class="btn btn-outline btn-xs" href="${multiMapsUrl}" target="_blank" rel="noopener noreferrer" id="mtOpenMapsRouteBtn">
            ${
              !canDriveRoute
                ? '🗺️ Xem bản đồ điểm đầu (có chặng bay/biển) ↗'
                : isMotorbikeRoute
                ? '🏍️ Maps Xe máy (tránh cao tốc) ↗'
                : '🗺️ Xem tuyến Google Maps ↗'
            }
          </a>
          <button type="button" class="btn btn-accent btn-xs" id="openMultiPosterBtn">🎟️ Xuất Poster PNG</button>
          <button type="button" class="btn btn-outline btn-xs" id="shareMultiTripBtn">🔗 Chia sẻ link</button>
          <button type="button" class="btn btn-outline btn-xs" id="printMultiTripPdfBtn">🖨️ In / Lưu PDF</button>
          <button type="button" class="btn btn-primary btn-xs" id="copyMultiTripBtn">📋 Sao chép text</button>
        </div>
      </div>
      <div class="muted" style="font-size:0.74rem;margin:-10px 0 12px;">💡 Dự toán tham khảo theo mặt bằng giá thực tế 2026 — bấm nút Booking / Google Flights / Vexere để kiểm tra giá trực tiếp theo ngày khởi hành.</div>

      <div class="mt-studio-grid">
        <div>
          <div class="builder-budget-grid">
            ${[
              { key: 'mainTransport', label: '✈️ Vé đi đầu & về cuối', val: calc.categories.mainTransport },
              { key: 'interCity', label: `🚦 Nối giữa ${calc.stops.length} điểm`, val: calc.categories.interCity },
              { key: 'stay', label: `🏨 Lưu trú (${calc.totalNights} đêm)`, val: calc.categories.stay },
              { key: 'food', label: `🍜 Ăn uống (${calc.totalDays} ngày)`, val: calc.categories.food },
              { key: 'local', label: '🚕 Đi lại nội đô', val: calc.categories.local },
              { key: 'activities', label: '🎟️ Vé tham quan', val: calc.categories.activities }
            ]
              .map(
                (item) => `
              <div class="bb-cell ${calc.enabled[item.key] ? '' : 'is-disabled'}">
                <div class="bb-cell-head">
                  <small>${item.label}</small>
                  <label class="toggle-switch" style="transform:scale(0.8);transform-origin:right;">
                    <input type="checkbox" data-mt-toggle="${item.key}" ${calc.enabled[item.key] ? 'checked' : ''} />
                    <span class="toggle-slider"></span>
                  </label>
                </div>
                <strong>${formatVND(item.val / calc.people)} / người</strong>
              </div>
            `
              )
              .join('')}
          </div>

          <!-- Buffer & Custom Extra Expenses -->
          <div class="stop-custom-field" style="margin-bottom:12px;">
            <div class="stop-custom-field-head">
              <span>🛡️ Quỹ dự phòng phát sinh (${calc.bufferPct}%)</span>
              <strong style="color:var(--primary);">+${formatVND(calc.bufferGroup / calc.people)} / người</strong>
            </div>
            <input type="range" id="mtBufferRange" class="styled-range" min="0" max="30" step="5" value="${calc.bufferPct}" />
          </div>

          <div class="mt-extras-box">
            <strong style="font-size:0.82rem;">🛍️ Khoản chi riêng / phát sinh (mua quà, SIM, bảo hiểm, thuê đồ...):</strong>
            ${
              calc.extraItems.length > 0
                ? calc.extraItems
                    .map(
                      (ex) => `
                <div class="custom-expense-row">
                  <input type="text" value="${ex.name.replace(/"/g, '&quot;')}" data-mt-extra-name="${ex.id}" />
                  <input type="text" value="${formatNumberInput(ex.amountPerPerson)}" data-mt-extra-amt="${ex.id}" style="text-align:right;font-weight:700;" />
                  <button type="button" class="btn btn-ghost btn-xs" data-mt-extra-del="${ex.id}" aria-label="Xóa">✕</button>
                </div>
              `
                    )
                    .join('')
                : ''
            }
            <div class="mt-add-extra-row">
              <input type="text" id="mtNewExtraName" placeholder="Tên khoản chi (VD: Quà đặc sản, SIM 4G...)" />
              <input type="text" id="mtNewExtraAmt" placeholder="VNĐ / người" style="text-align:right;" />
              <button type="button" class="btn btn-outline btn-xs" id="mtAddExtraBtn">+ Thêm</button>
            </div>
          </div>
        </div>

        <!-- Right Visual Panel: Donut + Target Budget -->
        <div class="mt-budget-right">
          <div>
            <label for="mtTargetBudgetInput" style="display:block;font-size:0.79rem;font-weight:700;margin-bottom:6px;">🎯 Ngân sách mục tiêu / người (VNĐ):</label>
            <input type="text" id="mtTargetBudgetInput" class="vnd-input" placeholder="VD: 8.000.000" value="${calc.targetPerPerson > 0 ? formatNumberInput(calc.targetPerPerson) : ''}" style="width:100%;font-weight:700;" />
            ${targetBannerHTML}
          </div>

          <div class="mt-donut-wrap">
            <svg width="120" height="120" viewBox="0 0 120 120" style="transform:rotate(-90deg);flex-shrink:0;">
              <circle cx="60" cy="60" r="${r}" fill="none" stroke="rgba(18,33,44,0.08)" stroke-width="14" />
              ${donutSegments.map((s) => s.svg).join('')}
            </svg>
            <div class="mt-donut-legend">
              ${donutSegments
                .filter((s) => s.val > 0)
                .map(
                  (s) => `
                <div class="mt-legend-row">
                  <span><i class="mt-legend-dot" style="background:${s.color}"></i>${s.label}</span>
                  <strong>${s.pct}%</strong>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 5B. Multi-Stop Connected Accommodation & Stay Hub -->
    <div class="mt-stay-hub" id="mtStayHub">
      <div class="mt-stay-hub-header">
        <div>
          <span class="section-eyebrow">🏨 ${tx('ĐẶT PHÒNG & CHỖ Ở TỪNG CHẶNG NỐI CHUYẾN', 'CONNECTED MULTI-STOP ACCOMMODATION HUB')}</span>
          <h3 style="font-size:1.12rem;margin:2px 0;">${tx(
            `Chốt phòng trọn tuyến cho đủ ${calc.stops.length} điểm dừng (${calc.totalNights} đêm • ${calc.rooms} phòng • ${calc.people} khách)`,
            `Book stays across all ${calc.stops.length} stops (${calc.totalNights} nights • ${calc.rooms} room(s) • ${calc.people} guests)`
          )}</h3>
          <p class="muted" style="font-size:0.8rem;margin:0;">${tx(
            'Ngày nhận/trả phòng được tự động nối tiếp liên tục giữa các chặng — kèm gợi ý khu nên ở, tên khách sạn mẫu và nút tra giá thật.',
            'Check-in & check-out dates auto-chain continuously across stops — with neighborhood tips, sample hotels & live price lookup.'
          )}</p>
        </div>
        <div class="mt-stay-progress-pill">
          ✅ ${tx('Đã chốt phòng:', 'Rooms booked:')} <strong>${calc.stops.filter((s) => s.roomBooked).length}/${calc.stops.length} ${tx('chặng', 'stops')}</strong>
        </div>
      </div>

      <div class="mt-stay-cards-grid">
        ${calc.stops
          .map((st, idx) => {
            const prevStop = idx > 0 ? calc.stops[idx - 1] : null;
            const prevLeg = idx > 0 ? calc.legs[idx - 1] : null;
            const stopPartners = buildBookingPartners(st.dest, {
              checkIn: st.checkIn,
              nights: st.nights,
              people: calc.people,
              rooms: calc.rooms,
              originId: state.originCity
            });
            const bookingUrl = stopPartners.find((p) => p.id === 'booking')?.url || '#';
            const agodaUrl = stopPartners.find((p) => p.id === 'agoda')?.url || '#';
            const klookUrl = stopPartners.find((p) => p.id === 'klook')?.url || '#';
            const stayAreas = (st.dest.practicalGuide?.stayAreas || []).slice(0, 2);
            const accList = st.dest.priceReference?.accommodations || [];
            const tierIdx = calc.tier === 'saver' ? 0 : calc.tier === 'luxury' ? Math.min(2, accList.length - 1) : Math.min(1, accList.length - 1);
            const tierAcc = accList[tierIdx] || accList[0] || null;

            return `
              <div class="mt-stay-card ${st.roomBooked ? 'is-booked' : ''}" id="mtStayCard-${st.dest.id}">
                <div class="mt-stay-card-top">
                  <div class="mt-stay-card-head">
                    <img src="${st.dest.image}" alt="${st.dest.name}" class="mt-stay-thumb" />
                    <div>
                      <div class="mt-stay-badges">
                        <span class="stop-num-badge">Chặng ${idx + 1}</span>
                        ${
                          prevStop
                            ? `<span class="mt-connected-tag">${prevLeg?.icon || '➡️'} Nối từ ${prevStop.dest.name.split('–')[0].trim()}</span>`
                            : `<span class="mt-connected-tag start">🚩 Điểm đầu tuyến</span>`
                        }
                      </div>
                      <strong class="mt-stay-name">${st.dest.name}</strong>
                      <div class="mt-stay-dates">
                        📅 Nhận <strong>${st.checkIn}</strong> → Trả <strong>${st.checkOut}</strong> (${st.nights} đêm • ${calc.rooms} phòng)
                      </div>
                    </div>
                  </div>
                  <label class="mt-booked-toggle">
                    <input type="checkbox" data-mt-room-booked="${idx}" ${st.roomBooked ? 'checked' : ''} />
                    <span>${st.roomBooked ? 'Đã chốt' : 'Đánh dấu đã đặt'}</span>
                  </label>
                </div>

                <div class="mt-stay-budget-line">
                  <span>Ngân sách phòng đang tính: <strong>${formatFullVND(st.units.roomNight)}</strong>/phòng/đêm</span>
                  <span class="muted">Tổng chặng: <strong>${formatFullVND(st.stayGroup)}</strong> (${st.nights} đêm)</span>
                </div>

                ${
                  stayAreas.length > 0
                    ? `
                  <div class="mt-stay-areas">
                    <small class="mt-stay-sublabel">📍 Khu vực nên đặt phòng tại ${st.dest.name.split('–')[0].trim()}:</small>
                    <div class="mt-stay-area-list">
                      ${stayAreas
                        .map(
                          (a) => `
                        <div class="mt-stay-area-item">
                          <div>
                            <strong>${a.area}</strong>
                            <span class="muted"> • ${a.priceRange}</span>
                            <div class="muted" style="font-size:0.74rem;">${a.vibe}</div>
                          </div>
                          <a class="mt-area-map-btn" href="${buildMapsPlaceUrl(a.area, st.dest)}" target="_blank" rel="noopener noreferrer" title="Xem khu vực trên Google Maps">🗺️</a>
                        </div>
                      `
                        )
                        .join('')}
                    </div>
                  </div>
                `
                    : ''
                }

                ${
                  tierAcc
                    ? `
                  <div class="mt-stay-examples">
                    <small>✨ Gợi ý phân khúc <strong>${tierAcc.tier}</strong> (${tierAcc.range}):</small>
                    <span>${tierAcc.example}</span>
                  </div>
                `
                    : ''
                }

                <div class="mt-stay-actions">
                  <a class="btn btn-primary btn-xs" href="${bookingUrl}" target="_blank" rel="noopener noreferrer">🏨 Đặt Booking.com ↗</a>
                  <a class="btn btn-soft btn-xs" href="${agodaUrl}" target="_blank" rel="noopener noreferrer">🛏️ Đặt Agoda ↗</a>
                  <a class="btn btn-outline btn-xs" href="${klookUrl}" target="_blank" rel="noopener noreferrer">🎟️ Klook ↗</a>
                  <button type="button" class="btn btn-accent btn-xs" data-mt-live-hotels="${idx}">📡 Tra giá phòng THẬT</button>
                </div>
                <div class="mt-live-hotels-slot hidden" id="mtLiveHotels-${idx}"></div>
              </div>
            `;
          })
          .join('')}
      </div>
    </div>

    <!-- 6. Interactive Unified Continuous Day-by-Day Hourly Itinerary -->
    <div>
      <div class="mt-itinerary-header">
        <h3 style="font-size:1.15rem;">🗓️ Lịch trình gộp xuyên suốt (Ngày 1 → Ngày ${calc.totalDays})</h3>
        <div class="day-filter-pills">
          <button type="button" class="day-pill-btn ${activeFilter === 'all' ? 'active' : ''}" data-mt-itfilter="all">Tất cả (${calc.totalDays}N)</button>
          ${calc.stops
            .map(
              (st) =>
                `<button type="button" class="day-pill-btn ${activeFilter === st.dest.id ? 'active' : ''}" data-mt-itfilter="${st.dest.id}">📍 ${st.dest.name.split('–')[0].trim()} (${st.days}N)</button>`
            )
            .join('')}
          ${hasItineraryEdits ? `<button type="button" class="btn btn-ghost btn-xs" id="mtResetItineraryBtn">↺ Khôi phục lịch gốc</button>` : ''}
        </div>
      </div>

      <div class="itinerary-list">
        ${filteredTimeline
          .map((entry) => {
            if (entry.type === 'transfer') {
              const l = entry.leg;
              const toStop = calc.stops[entry.toStopIndex] || null;
              const toPartners = toStop
                ? buildBookingPartners(toStop.dest, {
                    checkIn: entry.toCheckIn || toStop.checkIn,
                    nights: entry.toNights || toStop.nights,
                    people: calc.people,
                    rooms: calc.rooms,
                    originId: state.originCity
                  })
                : [];
              const toBooking = toPartners.find((p) => p.id === 'booking')?.url || '#';
              const toAgoda = toPartners.find((p) => p.id === 'agoda')?.url || '#';
              return `
                <div class="transfer-day-banner">
                  <div>
                    <strong>${l.icon} DI CHUYỂN CHUYỂN CHẶNG: ${l.from.name} → ${l.to.name}</strong>
                    <div class="muted" style="font-size:0.8rem;">${l.mode} • ${l.duration} — ${l.note}</div>
                    ${
                      toStop
                        ? `
                      <div class="transfer-checkin-bar">
                        <span>🏨 Nhận phòng tại <strong>${toStop.dest.name.split('–')[0].trim()}</strong> (${toStop.checkIn} → ${toStop.checkOut} • ${toStop.nights} đêm):</span>
                        <a href="${toBooking}" target="_blank" rel="noopener noreferrer">Booking ↗</a>
                        <a href="${toAgoda}" target="_blank" rel="noopener noreferrer">Agoda ↗</a>
                        <button type="button" class="transfer-stay-jump-btn" data-mt-jump-stay="${toStop.dest.id}">📍 Xem khu ở</button>
                      </div>
                    `
                        : ''
                    }
                  </div>
                  <strong style="color:var(--blue);white-space:nowrap;">~${formatVND(l.costPerPerson)}/người</strong>
                </div>
              `;
            }
            const showAddForm = state.multiTripUI.openAddSlotDay === entry.dayKey;
            return `
              <div class="day-card">
                <div class="day-header">
                  <div class="day-header-left">
                    <span class="day-badge">Ngày ${entry.globalDay}</span>
                    <span class="region-pill" style="background:var(--primary-soft);color:var(--primary);">📍 ${entry.dest.name}</span>
                    <span class="day-title">${entry.title}</span>
                  </div>
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    ${entry.routeSummary ? `<span class="route-pill">🗺️ ${entry.routeSummary}</span>` : ''}
                    <button type="button" class="btn btn-outline btn-xs" data-mt-open-addslot="${entry.dayKey}">
                      ${showAddForm ? 'Đóng' : '+ Thêm hoạt động'}
                    </button>
                  </div>
                </div>
                <div class="hourly-timeline">
                  ${
                    entry.timeline.length === 0
                      ? `<div class="muted" style="padding:12px 16px;font-size:0.83rem;">Ngày này đang trống — bấm "+ Thêm hoạt động" để tự lên lịch nhé!</div>`
                      : entry.timeline
                          .map(
                            (slot) => `
                        <div class="timeline-slot">
                          <div class="slot-top-row">
                            <div class="slot-time-title">
                              <span class="time-chip">🕒 ${slot.time}</span>
                              <span class="slot-activity">${slot.activity}${slot._isCustom ? ' <span class="stop-custom-badge">Tự thêm</span>' : ''}</span>
                            </div>
                            <div style="display:flex;align-items:center;gap:6px;">
                              ${slot.cost ? `<span class="slot-cost-tag">💵 ${slot.cost}</span>` : ''}
                              <button type="button" class="slot-del-btn" title="Xóa khung giờ này" data-mt-del-slot="${entry.dayKey}" data-slot-custom="${slot._isCustom ? slot.id : ''}" data-slot-src="${slot._isCustom ? '' : slot._srcIdx}">✕</button>
                            </div>
                          </div>
                          ${slot.detail ? `<div class="slot-detail">${slot.detail}</div>` : ''}
                        </div>
                      `
                          )
                          .join('')
                  }
                </div>
                ${
                  showAddForm
                    ? `
                  <div class="mt-add-slot-form" data-add-slot-box="${entry.dayKey}">
                    <input type="text" data-slot-f="time" placeholder="VD: 19:00 – 21:00" value="19:30 – 21:00" />
                    <input type="text" data-slot-f="activity" placeholder="Hoạt động (VD: Đi café rooftop, ăn hải sản...)" />
                    <input type="text" data-slot-f="cost" placeholder="Chi phí (VD: 150k)" />
                    <button type="button" class="btn btn-primary btn-xs" data-mt-confirm-addslot="${entry.dayKey}">Lưu vào ngày ${entry.globalDay}</button>
                  </div>
                `
                    : ''
                }
              </div>
            `;
          })
          .join('')}
      </div>
    </div>
  `;

  body.querySelectorAll('.styled-range').forEach(setRangeFill);
  bindTripBuilderEvents(body, calc);
}

function bindTripBuilderEvents(body, calc) {
  // Prevent Enter key in text/date inputs from closing modal
  body.querySelectorAll('input[type="text"], input[type="date"]').forEach((inp) => {
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        e.stopPropagation();
        inp.blur();
      }
    });
  });

  body.querySelectorAll('[data-builder-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = PRESET_MULTI_TRIPS.find((p) => p.id === btn.dataset.builderPreset);
      if (!preset) return;
      loadPresetIntoMultiTrip(preset);
      renderTripBuilderBody();
    });
  });

  body.querySelector('#builderAddBtn')?.addEventListener('click', () => {
    const sel = body.querySelector('#builderAddSelect');
    if (!sel?.value) {
      showToast('Hãy chọn 1 điểm đến trong danh sách trước nhé!');
      return;
    }
    addStopToTrip(sel.value);
    renderTripBuilderBody();
  });

  body.querySelector('#builderClearBtn')?.addEventListener('click', () => {
    state.multiTrip = normalizeMultiTripState({
      people: state.multiTrip.people,
      rooms: state.multiTrip.rooms,
      tier: state.multiTrip.tier,
      stops: []
    });
    saveMultiTrip();
    renderTripBuilderBody();
  });

  body.querySelector('#mtResetTweaksBtn')?.addEventListener('click', () => {
    state.multiTrip.outboundMode = null;
    state.multiTrip.returnMode = null;
    state.multiTrip.mainTransportOverride = null;
    state.multiTrip.legOverrides = {};
    state.multiTrip.enabled = { mainTransport: true, interCity: true, stay: true, food: true, local: true, activities: true };
    state.multiTrip.bufferPct = 0;
    state.multiTrip.extraItems = [];
    state.multiTrip.itineraryEdits = {};
    state.multiTrip.stops = state.multiTrip.stops.map((s) => ({ id: s.id, days: s.days }));
    saveMultiTrip();
    renderTripBuilderBody();
    showToast('↺ Đã đặt lại toàn bộ tinh chỉnh về mặc định!');
  });

  body.querySelector('#mtStartDate')?.addEventListener('change', (e) => {
    if (!e.target.value) return;
    state.checkInDate = e.target.value;
    saveStorage('vivu_checkin_date_v1', state.checkInDate);
    renderTripBuilderBody();
  });

  body.querySelectorAll('[data-mt-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.mtStep;
      const delta = Number(btn.dataset.delta);
      if (key === 'people') {
        const prev = state.multiTrip.people || 2;
        state.multiTrip.people = Math.max(1, Math.min(20, prev + delta));
        if ((state.multiTrip.rooms || 1) === Math.ceil(prev / 2)) {
          state.multiTrip.rooms = Math.max(1, Math.ceil(state.multiTrip.people / 2));
        }
      } else if (key === 'rooms') {
        state.multiTrip.rooms = Math.max(1, Math.min(12, (state.multiTrip.rooms || 1) + delta));
      }
      saveMultiTrip();
      renderTripBuilderBody();
    });
  });

  body.querySelectorAll('[data-mt-tier]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.multiTrip.tier = btn.dataset.mtTier;
      // Clear per-stop numeric price overrides so the new global tier visibly applies, while keeping notes/tickets/roomBooked
      state.multiTrip.stops = state.multiTrip.stops.map((s) => ({
        ...s,
        custom: s.custom ? { note: s.custom.note, selectedTickets: s.custom.selectedTickets, roomBooked: s.custom.roomBooked } : {}
      }));
      state.multiTrip.mainTransportOverride = null;
      saveMultiTrip();
      renderTripBuilderBody();
    });
  });

  // Outbound & Return transport selectors + origin switcher + custom override input
  body.querySelectorAll('[data-mt-origin]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setOriginCity(btn.dataset.mtOrigin, true);
    });
  });

  body.querySelectorAll('[data-mt-outbound]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pickedMode = btn.dataset.mtOutbound;
      state.multiTrip.outboundMode = pickedMode;
      state.multiTrip.mainTransportOverride = null;
      if ((pickedMode === 'motorbike' || pickedMode === 'car') && calc) {
        const hasReturnMode = calc.returnOptions.some((o) => o.mode === pickedMode);
        if (hasReturnMode) state.multiTrip.returnMode = pickedMode;
        state.multiTrip.legOverrides = state.multiTrip.legOverrides || {};
        let syncedLegs = 0;
        calc.legs.forEach((leg) => {
          const matchLeg = leg.options.find((o) => o.id === pickedMode || o.modeId === pickedMode);
          if (matchLeg) {
            state.multiTrip.legOverrides[leg.pairKey] = { optionId: matchLeg.id };
            syncedLegs++;
          }
        });
        if (syncedLegs > 0 || hasReturnMode) {
          showToast(
            `${pickedMode === 'motorbike' ? '🏍️' : '🚗'} Đã đồng bộ ${pickedMode === 'motorbike' ? 'Xe máy' : 'Ô tô tự lái'} cho cả chiều đi, chặng nối & chiều về!`
          );
        }
      }
      saveMultiTrip();
      renderTripBuilderBody();
    });
  });

  body.querySelectorAll('[data-mt-return]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.multiTrip.returnMode = btn.dataset.mtReturn;
      state.multiTrip.mainTransportOverride = null;
      saveMultiTrip();
      renderTripBuilderBody();
    });
  });

  body.querySelector('#mtMainTransportInput')?.addEventListener('change', (e) => {
    state.multiTrip.mainTransportOverride = parseVNDString(e.target.value);
    saveMultiTrip();
    renderTripBuilderBody();
  });

  // Expand/collapse per-stop customizer drawer
  body.querySelectorAll('[data-mt-expand]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.mtExpand;
      state.multiTripUI.expandedStops[id] = !state.multiTripUI.expandedStops[id];
      renderTripBuilderBody();
    });
  });

  // Per-stop sliders & direct VND inputs
  body.querySelectorAll('[data-stop-range]').forEach((range) => {
    range.addEventListener('input', () => {
      setRangeFill(range);
      const idx = Number(range.dataset.stopRange);
      const field = range.dataset.field;
      const val = Number(range.value);
      const textInp = body.querySelector(`[data-stop-input="${idx}"][data-field="${field}"]`);
      if (textInp) textInp.value = formatNumberInput(val);
    });
    range.addEventListener('change', () => {
      const idx = Number(range.dataset.stopRange);
      const field = range.dataset.field;
      if (!state.multiTrip.stops[idx]) return;
      state.multiTrip.stops[idx].custom = state.multiTrip.stops[idx].custom || {};
      state.multiTrip.stops[idx].custom[field] = Number(range.value);
      saveMultiTrip();
      renderTripBuilderBody();
    });
  });

  body.querySelectorAll('[data-stop-input]').forEach((inp) => {
    inp.addEventListener('change', () => {
      const idx = Number(inp.dataset.stopInput);
      const field = inp.dataset.field;
      if (!state.multiTrip.stops[idx]) return;
      state.multiTrip.stops[idx].custom = state.multiTrip.stops[idx].custom || {};
      state.multiTrip.stops[idx].custom[field] = parseVNDString(inp.value);
      saveMultiTrip();
      renderTripBuilderBody();
    });
  });

  // Per-stop real ticket checkboxes
  body.querySelectorAll('[data-stop-ticket]').forEach((chk) => {
    chk.addEventListener('change', () => {
      const idx = Number(chk.dataset.stopTicket);
      const tIdx = Number(chk.dataset.ticketIdx);
      const stop = state.multiTrip.stops[idx];
      if (!stop) return;
      stop.custom = stop.custom || {};
      const cur = new Set(Array.isArray(stop.custom.selectedTickets) ? stop.custom.selectedTickets : []);
      if (chk.checked) cur.add(tIdx);
      else cur.delete(tIdx);
      stop.custom.selectedTickets = Array.from(cur);
      delete stop.custom.activitiesPerPerson; // Let selected tickets drive activity sum
      saveMultiTrip();
      renderTripBuilderBody();
    });
  });

  // Per-stop custom note & reset
  body.querySelectorAll('[data-stop-note]').forEach((inp) => {
    inp.addEventListener('change', () => {
      const idx = Number(inp.dataset.stopNote);
      if (!state.multiTrip.stops[idx]) return;
      state.multiTrip.stops[idx].custom = state.multiTrip.stops[idx].custom || {};
      state.multiTrip.stops[idx].custom.note = inp.value.trim();
      saveMultiTrip();
      renderTripBuilderBody();
    });
  });

  body.querySelectorAll('[data-stop-reset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.stopReset);
      if (!state.multiTrip.stops[idx]) return;
      state.multiTrip.stops[idx].custom = {};
      saveMultiTrip();
      renderTripBuilderBody();
      showToast('↺ Đã đặt lại chi phí chặng về mặc định');
    });
  });

  // Inter-city connector mode switcher & price editor
  body.querySelectorAll('[data-leg-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pairKey = btn.dataset.legPair;
      const optionId = btn.dataset.legOpt;
      state.multiTrip.legOverrides = state.multiTrip.legOverrides || {};
      state.multiTrip.legOverrides[pairKey] = { optionId };
      saveMultiTrip();
      renderTripBuilderBody();
    });
  });

  body.querySelectorAll('[data-leg-cost]').forEach((inp) => {
    inp.addEventListener('change', () => {
      const pairKey = inp.dataset.legCost;
      state.multiTrip.legOverrides = state.multiTrip.legOverrides || {};
      const existing = state.multiTrip.legOverrides[pairKey] || {};
      state.multiTrip.legOverrides[pairKey] = { ...existing, unitCost: parseVNDString(inp.value) };
      saveMultiTrip();
      renderTripBuilderBody();
    });
  });

  // Category toggles
  body.querySelectorAll('[data-mt-toggle]').forEach((chk) => {
    chk.addEventListener('change', () => {
      const key = chk.dataset.mtToggle;
      state.multiTrip.enabled = state.multiTrip.enabled || {};
      state.multiTrip.enabled[key] = chk.checked;
      saveMultiTrip();
      renderTripBuilderBody();
    });
  });

  // Buffer slider
  const bufRange = body.querySelector('#mtBufferRange');
  bufRange?.addEventListener('input', () => setRangeFill(bufRange));
  bufRange?.addEventListener('change', () => {
    state.multiTrip.bufferPct = Number(bufRange.value);
    saveMultiTrip();
    renderTripBuilderBody();
  });

  // Target budget & Auto-Optimize
  body.querySelector('#mtTargetBudgetInput')?.addEventListener('change', (e) => {
    state.multiTrip.targetPerPerson = parseVNDString(e.target.value);
    saveMultiTrip();
    renderTripBuilderBody();
  });

  body.querySelector('#mtAutoOptimizeBtn')?.addEventListener('click', () => {
    if (!calc || !calc.targetPerPerson) return;
    const before = calc.perPerson;

    // 1. Switch to saver tier + pick cheapest outbound & return transport
    state.multiTrip.tier = 'saver';
    state.multiTrip.mainTransportOverride = null;
    if (calc.outboundOptions.length > 0) {
      const cheapestOut = [...calc.outboundOptions].sort((a, b) => a.costVND - b.costVND)[0];
      state.multiTrip.outboundMode = cheapestOut.mode;
    }
    if (calc.returnOptions.length > 0) {
      const cheapestRet = [...calc.returnOptions].sort((a, b) => a.costVND - b.costVND)[0];
      state.multiTrip.returnMode = cheapestRet.mode;
    }

    // 2. Pick cheapest inter-city mode for each leg
    state.multiTrip.legOverrides = {};
    calc.legs.forEach((leg) => {
      const cheapestLeg = [...leg.options].sort((a, b) => a.costPerPerson - b.costPerPerson)[0];
      if (cheapestLeg) state.multiTrip.legOverrides[leg.pairKey] = { optionId: cheapestLeg.id };
    });

    // Clear per-stop overrides first then check if we still need tighter scaling
    state.multiTrip.stops = state.multiTrip.stops.map((s) => ({
      ...s,
      custom: s.custom ? { note: s.custom.note } : {}
    }));

    const checkCalc = computeMultiTripPlan(state.multiTrip, DESTINATIONS, state.checkInDate, state.originCity);
    if (checkCalc && checkCalc.perPerson > checkCalc.targetPerPerson) {
      const fixedPerPerson = (checkCalc.categories.mainTransport + checkCalc.categories.interCity) / checkCalc.people;
      const flexPerPerson = Math.max(1, checkCalc.perPerson - fixedPerPerson);
      const targetFlex = Math.max(flexPerPerson * 0.45, checkCalc.targetPerPerson - fixedPerPerson);
      const ratio = Math.max(0.45, Math.min(0.95, (targetFlex / flexPerPerson) * 0.94));
      state.multiTrip.stops = state.multiTrip.stops.map((s, idx) => {
        const stInfo = checkCalc.stops[idx];
        if (!stInfo) return s;
        return {
          ...s,
          custom: {
            ...(s.custom || {}),
            roomNight: roundStep(stInfo.units.roomNight * ratio, 50000),
            foodDay: roundStep(stInfo.units.foodDay * ratio, 25000),
            localDay: roundStep(stInfo.units.localDay * ratio, 25000),
            activitiesPerPerson: roundStep(stInfo.units.activitiesPerPerson * ratio, 25000)
          }
        };
      });
    }

    saveMultiTrip();
    const afterCalc = computeMultiTripPlan(state.multiTrip, DESTINATIONS, state.checkInDate, state.originCity);
    renderTripBuilderBody();
    const saved = Math.max(0, before - (afterCalc?.perPerson || before));
    showToast(`✨ Đã tối ưu hành trình đa điểm, tiết kiệm ~${formatVND(saved)}/người!`);
  });

  // Extra custom expenses (add, edit, delete)
  body.querySelector('#mtAddExtraBtn')?.addEventListener('click', () => {
    const nameEl = body.querySelector('#mtNewExtraName');
    const amtEl = body.querySelector('#mtNewExtraAmt');
    const name = nameEl?.value.trim();
    const amountPerPerson = parseVNDString(amtEl?.value || '');
    if (!name || amountPerPerson <= 0) {
      showToast('Nhập tên khoản chi và số tiền > 0 nhé!');
      return;
    }
    state.multiTrip.extraItems = state.multiTrip.extraItems || [];
    state.multiTrip.extraItems.push({ id: `ex_${Date.now()}`, name, amountPerPerson });
    saveMultiTrip();
    renderTripBuilderBody();
  });

  body.querySelectorAll('[data-mt-extra-name]').forEach((inp) => {
    inp.addEventListener('change', () => {
      const item = (state.multiTrip.extraItems || []).find((x) => x.id === inp.dataset.mtExtraName);
      if (item) {
        item.name = inp.value.trim() || item.name;
        saveMultiTrip();
      }
    });
  });

  body.querySelectorAll('[data-mt-extra-amt]').forEach((inp) => {
    inp.addEventListener('change', () => {
      const item = (state.multiTrip.extraItems || []).find((x) => x.id === inp.dataset.mtExtraAmt);
      if (item) {
        item.amountPerPerson = parseVNDString(inp.value);
        saveMultiTrip();
        renderTripBuilderBody();
      }
    });
  });

  body.querySelectorAll('[data-mt-extra-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.multiTrip.extraItems = (state.multiTrip.extraItems || []).filter((x) => x.id !== btn.dataset.mtExtraDel);
      saveMultiTrip();
      renderTripBuilderBody();
    });
  });

  // Stop days, reorder, delete, open detail
  body.querySelectorAll('[data-mt-days]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.mtDays);
      const delta = Number(btn.dataset.delta);
      if (state.multiTrip.stops[idx]) {
        state.multiTrip.stops[idx].days = Math.max(1, Math.min(10, state.multiTrip.stops[idx].days + delta));
        saveMultiTrip();
        renderTripBuilderBody();
      }
    });
  });

  body.querySelectorAll('[data-mt-move]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.mtMove);
      const dir = Number(btn.dataset.dir);
      const target = idx + dir;
      if (target < 0 || target >= state.multiTrip.stops.length) return;
      const arr = state.multiTrip.stops;
      [arr[idx], arr[target]] = [arr[target], arr[idx]];
      saveMultiTrip();
      renderTripBuilderBody();
    });
  });

  body.querySelectorAll('[data-mt-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.mtDel);
      state.multiTrip.stops.splice(idx, 1);
      saveMultiTrip();
      renderTripBuilderBody();
    });
  });

  body.querySelectorAll('[data-mt-open-detail]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeOverlay('tripBuilderModal');
      openDetailModal(btn.dataset.mtOpenDetail);
    });
  });

  // Jump to per-stop accommodation card inside Multi-Trip Stay Hub
  body.querySelectorAll('[data-mt-jump-stay]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = body.querySelector(`#mtStayCard-${btn.dataset.mtJumpStay}`);
      if (!card) return;
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.classList.remove('stay-pulse-highlight');
      void card.offsetWidth;
      card.classList.add('stay-pulse-highlight');
    });
  });

  // Toggle "Đã đặt phòng" checklist status for each stop
  body.querySelectorAll('[data-mt-room-booked]').forEach((cb) => {
    cb.addEventListener('change', () => {
      const idx = Number(cb.dataset.mtRoomBooked);
      const stop = state.multiTrip.stops[idx];
      if (!stop) return;
      stop.custom = stop.custom || {};
      stop.custom.roomBooked = cb.checked;
      saveMultiTrip();
      renderTripBuilderBody();
      const destObj = DESTINATIONS.find((d) => d.id === stop.id);
      if (cb.checked) {
        showToast(`✅ Đã đánh dấu chốt phòng tại ${destObj?.name || 'chặng này'}!`);
      }
    });
  });

  // Per-stop live hotel price lookup via /api/live-prices Serverless Function
  body.querySelectorAll('[data-mt-live-hotels]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!calc) return;
      const idx = Number(btn.dataset.mtLiveHotels);
      const st = calc.stops[idx];
      const slotEl = body.querySelector(`#mtLiveHotels-${idx}`);
      if (!st || !slotEl) return;

      const stopPartners = buildBookingPartners(st.dest, {
        checkIn: st.checkIn,
        nights: st.nights,
        people: calc.people,
        rooms: calc.rooms,
        originId: state.originCity
      });
      const bookingUrl = stopPartners.find((p) => p.id === 'booking')?.url || '#';
      const agodaUrl = stopPartners.find((p) => p.id === 'agoda')?.url || '#';

      btn.disabled = true;
      btn.textContent = '⏳ Đang quét phòng...';
      slotEl.classList.remove('hidden');
      slotEl.innerHTML = `<div class="live-prices-skeleton" style="height:64px;"></div>`;

      const res = await fetchLivePrices({
        destId: st.dest.id,
        originId: state.originCity,
        checkIn: st.checkIn,
        checkOut: st.checkOut,
        adults: calc.people
      });

      if (!body.contains(slotEl)) return;
      btn.disabled = false;
      btn.textContent = '🔄 Quét lại giá phòng';

      if (res.mode === 'live' && res.data?.hotels?.length > 0) {
        slotEl.innerHTML = `
          <div class="mt-live-hotels-list">
            <div class="lp-status-pill ok" style="margin-bottom:6px;">✅ Giá phòng THẬT tại ${st.dest.name.split('–')[0].trim()} (${st.checkIn} → ${st.checkOut})</div>
            ${res.data.hotels
              .slice(0, 3)
              .map(
                (h) => `
              <div class="mt-live-hotel-row">
                <div class="mt-lh-info">
                  <strong>${h.name}</strong>
                  <small class="muted">${h.hotelClass ? `${h.hotelClass} • ` : ''}${h.rating ? `★ ${h.rating}` : 'Google Hotels Live'}</small>
                </div>
                <div class="mt-lh-right">
                  <strong>${formatFullVND(h.pricePerNightVND)}/đêm</strong>
                  <button type="button" class="btn btn-soft btn-xs" data-mt-apply-hotel-idx="${idx}" data-mt-apply-hotel-price="${h.pricePerNightVND}">✓ Áp giá</button>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        `;
      } else {
        const isStatic = res.mode === 'static-preview';
        slotEl.innerHTML = `
          <div class="mt-live-hotel-fallback">
            <span class="lp-status-pill ok">${isStatic ? '🧪 Bản Local tĩnh • API chạy trên Netlify' : '🟢 Serverless /api/live-prices đã sẵn sàng'}</span>
            <p class="muted" style="font-size:0.76rem;margin:6px 0 8px;">
              ${
                res.mode === 'error'
                  ? res.error
                  : `Gắn biến môi trường <code>SERPAPI_KEY</code> trên Netlify để hiện trực tiếp Top phòng tại <strong>${st.dest.name}</strong> (${st.checkIn} → ${st.checkOut}), hoặc bấm đặt ngay:`
              }
            </p>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <a class="btn btn-primary btn-xs" href="${bookingUrl}" target="_blank" rel="noopener noreferrer">🏨 Mở Booking.com (${st.nights} đêm) ↗</a>
              <a class="btn btn-soft btn-xs" href="${agodaUrl}" target="_blank" rel="noopener noreferrer">🛏️ Mở Agoda ↗</a>
            </div>
          </div>
        `;
      }
    });
  });

  // Apply live hotel price directly to a specific stop's roomNight budget
  body.querySelector('#mtStayHub')?.addEventListener('click', (e) => {
    const applyBtn = e.target.closest('[data-mt-apply-hotel-price]');
    if (!applyBtn) return;
    const idx = Number(applyBtn.dataset.mtApplyHotelIdx);
    const rawPrice = Number(applyBtn.dataset.mtApplyHotelPrice);
    const stop = state.multiTrip.stops[idx];
    if (!stop || !(rawPrice > 0)) return;
    const rounded = Math.round(rawPrice / 10000) * 10000;
    stop.custom = stop.custom || {};
    stop.custom.roomNight = rounded;
    saveMultiTrip();
    renderTripBuilderBody();
    const destObj = DESTINATIONS.find((d) => d.id === stop.id);
    showToast(`🏨 Đã áp giá phòng THẬT (${formatFullVND(rounded)}/đêm) cho chặng ${destObj?.name || idx + 1}!`);
  });

  // Itinerary filter + Add/Delete custom activity slots
  body.querySelectorAll('[data-mt-itfilter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.multiTripUI.itineraryFilter = btn.dataset.mtItfilter;
      renderTripBuilderBody();
    });
  });

  body.querySelector('#mtResetItineraryBtn')?.addEventListener('click', () => {
    state.multiTrip.itineraryEdits = {};
    state.multiTripUI.openAddSlotDay = null;
    saveMultiTrip();
    renderTripBuilderBody();
    showToast('↺ Đã khôi phục lịch trình gốc!');
  });

  body.querySelectorAll('[data-mt-open-addslot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.mtOpenAddslot;
      state.multiTripUI.openAddSlotDay = state.multiTripUI.openAddSlotDay === key ? null : key;
      renderTripBuilderBody();
    });
  });

  body.querySelectorAll('[data-mt-confirm-addslot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dayKey = btn.dataset.mtConfirmAddslot;
      const box = body.querySelector(`[data-add-slot-box="${dayKey}"]`);
      const time = box?.querySelector('[data-slot-f="time"]')?.value.trim() || 'Tự do';
      const activity = box?.querySelector('[data-slot-f="activity"]')?.value.trim();
      const cost = box?.querySelector('[data-slot-f="cost"]')?.value.trim() || 'Tùy chọn';
      if (!activity) {
        showToast('Nhập tên hoạt động trước khi lưu nhé!');
        return;
      }
      state.multiTrip.itineraryEdits = state.multiTrip.itineraryEdits || {};
      const cur = state.multiTrip.itineraryEdits[dayKey] || { removedIdx: [], addedSlots: [] };
      cur.addedSlots.push({ id: `slot_${Date.now()}`, time, activity, cost, detail: 'Hoạt động bạn tự thêm vào hành trình.' });
      state.multiTrip.itineraryEdits[dayKey] = cur;
      state.multiTripUI.openAddSlotDay = null;
      saveMultiTrip();
      renderTripBuilderBody();
      showToast('✅ Đã thêm hoạt động vào lịch trình!');
    });
  });

  body.querySelectorAll('[data-mt-del-slot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dayKey = btn.dataset.mtDelSlot;
      const customId = btn.dataset.slotCustom;
      const srcIdx = btn.dataset.slotSrc;
      state.multiTrip.itineraryEdits = state.multiTrip.itineraryEdits || {};
      const cur = state.multiTrip.itineraryEdits[dayKey] || { removedIdx: [], addedSlots: [] };
      if (customId) {
        cur.addedSlots = cur.addedSlots.filter((s) => s.id !== customId);
      } else if (srcIdx !== '') {
        if (!cur.removedIdx.includes(Number(srcIdx))) cur.removedIdx.push(Number(srcIdx));
      }
      state.multiTrip.itineraryEdits[dayKey] = cur;
      saveMultiTrip();
      renderTripBuilderBody();
    });
  });

  // Export Multi-Destination Boarding Pass / Poster PNG
  body.querySelector('#openMultiPosterBtn')?.addEventListener('click', () => {
    if (!calc) return;
    const originName = getOriginMeta(state.originCity).label;
    const stopIds = calc.stops.map((s) => s.dest.id);
    const allVN = calc.stops.every((s) => s.dest.region === 'vietnam');
    const km = computeRouteDistanceKm(stopIds, state.originCity, allVN);
    const shortChain = calc.stops.map((s) => s.dest.name.split('–')[0].trim()).join(' → ');
    openPosterModal({
      slug: stopIds.join('-'),
      badge: `LIÊN TUYẾN ${calc.stops.length} ĐIỂM • ${calc.totalDays}N${calc.totalNights}Đ`,
      title: shortChain,
      subtitle: calc.stops.map((s) => `${s.dest.name.split('–')[0].trim()} (${s.days}N)`).join(' • '),
      images: calc.stops.map((s) => s.dest.image),
      durationText: `${calc.totalDays} Ngày ${calc.totalNights} Đêm`,
      dateText: `${calc.stops[0].checkIn} → ${calc.stops[calc.stops.length - 1].checkOut}`,
      originText: `Từ ${originName}`,
      transportText: `${calc.outboundOpt.icon} ${calc.outboundOpt.label}`,
      perPersonText: `${formatVND(calc.perPerson)} / người`,
      groupText: `Nhóm ${calc.people} người: ${formatVND(calc.grandTotal)}`,
      stopsText: `${calc.stops.length} điểm dừng`,
      distanceText: `Tổng tuyến ~${km.toLocaleString('vi-VN')} km`,
      highlights: calc.combinedTimeline
        .filter((e) => e.type === 'day')
        .slice(0, 5)
        .map((e) => `Ngày ${e.globalDay} (${e.dest.name.split('–')[0].trim()}): ${e.title}`)
    });
  });

  // Shareable Link (#trip=...)
  body.querySelector('#shareMultiTripBtn')?.addEventListener('click', async () => {
    if (!calc) return;
    const encoded = encodeMultiTripShareHash(state.multiTrip, state.originCity, state.checkInDate);
    const shareUrl = `${window.location.origin}${window.location.pathname}#trip=${encoded}`;
    try {
      window.history.replaceState(null, '', `#trip=${encoded}`);
      await navigator.clipboard.writeText(shareUrl);
      showToast('🔗 Đã sao chép link hành trình! Gửi bạn bè mở lên thấy y hệt.');
    } catch {
      window.location.hash = `trip=${encoded}`;
      showToast('🔗 Đã tạo link chia sẻ trên thanh địa chỉ!');
    }
  });

  // Print / Export PDF for Multi-Stop Trip
  body.querySelector('#printMultiTripPdfBtn')?.addEventListener('click', () => {
    if (!calc) return;
    const originName = getOriginMeta(state.originCity).label;
    const routeName = calc.stops.map((s) => `${s.dest.name} (${s.days}N)`).join(' → ');
    triggerPrintSheet({
      title: `Hành trình đa điểm: ${routeName}`,
      meta: `Xuất phát từ: ${originName} • ${calc.totalDays}N${calc.totalNights}Đ (${state.checkInDate}) • ${calc.people} người • ${calc.rooms} phòng • Đi: ${calc.outboundOpt.icon} ${calc.outboundOpt.label} | Về: ${calc.returnOpt.icon} ${calc.returnOpt.label}`,
      totalText: `${formatFullVND(calc.perPerson)} / người (Cả nhóm: ${formatFullVND(calc.grandTotal)})`,
      budgetCells: MT_BUDGET_META.filter((c) => (calc.categories[c.key] || 0) > 0).map((c) => ({
        label: `${c.icon} ${c.label}`,
        value: `${formatVND((calc.categories[c.key] || 0) / calc.people)} / người`
      })),
      days: calc.combinedTimeline.map((entry) => {
        if (entry.type === 'transfer') {
          return {
            isTransfer: true,
            text: `${entry.leg.icon} NỐI CHẶNG ${entry.leg.from.name} → ${entry.leg.to.name}: ${entry.leg.mode} (${entry.leg.duration}) — ~${formatVND(entry.leg.costPerPerson)}/người`
          };
        }
        return {
          heading: `Ngày ${entry.globalDay} (${entry.dest.name}): ${entry.title}`,
          route: entry.routeSummary,
          slots: entry.timeline || []
        };
      })
    });
  });

  // Copy full customized plan
  body.querySelector('#copyMultiTripBtn')?.addEventListener('click', async () => {
    if (!calc) return;
    const routeName = calc.stops.map((s) => `${s.dest.name} (${s.days}N)`).join(' → ');
    const lines = [
      `🗺️ HÀNH TRÌNH ĐA ĐIỂM VIVU: ${routeName}`,
      `• Thời lượng: ${calc.totalDays} ngày ${calc.totalNights} đêm (${calc.people} người • ${calc.rooms} phòng)`,
      `• Chiều đi: ${calc.outboundOpt.icon} ${calc.outboundOpt.label} | Chiều về: ${calc.returnOpt.icon} ${calc.returnOpt.label}`,
      `• Tổng dự toán / người: ${formatFullVND(calc.perPerson)} | Cả nhóm: ${formatFullVND(calc.grandTotal)}`,
      ...calc.stops.filter((s) => s.note).map((s) => `• Ghi chú ${s.dest.name}: ${s.note}`),
      ...calc.extraItems.map((ex) => `• Phát sinh (${ex.name}): ${formatFullVND(ex.amountPerPerson)}/người`),
      `-------------------------`,
      ...calc.combinedTimeline.flatMap((entry) => {
        if (entry.type === 'transfer') {
          return [`\n🚦 NỐI CHẶNG: ${entry.leg.from.name} → ${entry.leg.to.name} (${entry.leg.mode} • ${entry.leg.duration} • ~${formatVND(entry.leg.costPerPerson)}/ng)`];
        }
        return [
          `\n=== NGÀY ${entry.globalDay} (${entry.dest.name}): ${entry.title} ===`,
          ...entry.timeline.map((s) => `• [${s.time}] ${s.activity} (${s.cost || 'Tùy chọn'})`)
        ];
      })
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      showToast('📋 Đã sao chép trọn bộ hành trình đa điểm đã tinh chỉnh!');
    } catch {
      showToast('Đã tạo bảng hành trình đa điểm!');
    }
  });
}

// =========================================================
// ORIGIN CITY SWITCHER, PRINT PDF & SHARE LINK LOADER
// =========================================================
function syncOriginUI() {
  document.querySelectorAll('#globalOriginPills [data-origin-city]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.originCity === state.originCity);
  });
}

function setOriginCity(newOriginId, fromBuilder = false) {
  if (!ORIGIN_CITIES[newOriginId]) return;
  state.originCity = newOriginId;
  saveStorage('vivu_origin_city_v1', state.originCity);

  Object.keys(state.customPlans || {}).forEach((destId) => {
    const dest = DESTINATIONS.find((d) => d.id === destId);
    if (!dest) return;
    const defOpt = getDefaultTransportOption(dest, newOriginId);
    state.customPlans[destId].transportMode = defOpt.mode;
    if (state.customPlans[destId].units) {
      state.customPlans[destId].units.flightPerPerson = defOpt.costVND;
    }
  });
  saveStorage('vivu_custom_plans_v3', state.customPlans);

  state.multiTrip.outboundMode = null;
  state.multiTrip.returnMode = null;
  state.multiTrip.mainTransportOverride = null;
  saveStorage('vivu_multi_trip_v1', state.multiTrip);
  syncOriginUI();
  renderPresetRoutes();
  renderTripDock();
  renderDestinations(false);
  if (liveMapInstance) {
    liveMapInstance.drawRoute(
      (state.multiTrip.stops || []).map((s) => s.id),
      state.originCity,
      { fitView: false }
    );
  }
  if (fromBuilder || document.getElementById('tripBuilderModal')?.classList.contains('is-open')) {
    renderTripBuilderBody();
  }
  const meta = getOriginMeta(newOriginId);
  showToast(`📍 Đã đổi điểm xuất phát sang ${meta.label} — giá vé & lịch trình đã cập nhật!`);
}

function triggerPrintSheet({ title, meta, totalText, budgetCells, days }) {
  const root = document.getElementById('printSheetRoot');
  if (!root) return;
  root.innerHTML = `
    <div class="print-header">
      <h1>🧭 ViVu — ${title}</h1>
      <div class="print-meta">${meta}</div>
      <div style="font-weight:800;margin-top:6px;font-size:1rem;">💰 Tổng dự toán: ${totalText}</div>
    </div>
    <div class="print-budget-grid">
      ${budgetCells.map((c) => `<div class="print-budget-cell"><div>${c.label}</div><strong>${c.value}</strong></div>`).join('')}
    </div>
    ${days
      .map((d) => {
        if (d.isTransfer) return `<div class="print-transfer"><strong>${d.text}</strong></div>`;
        return `
          <div class="print-day-block">
            <h3>${d.heading}</h3>
            ${d.route ? `<div style="font-size:0.78rem;color:#555;margin-bottom:6px;">🗺️ ${d.route}</div>` : ''}
            ${d.slots
              .map(
                (s) =>
                  `<div class="print-slot"><strong>[${s.time}] ${s.activity}</strong>${s.cost ? ` <em>(${s.cost})</em>` : ''}${s.detail ? `<br/><span>${s.detail}</span>` : ''}</div>`
              )
              .join('')}
          </div>
        `;
      })
      .join('')}
    <div style="margin-top:16px;font-size:0.76rem;color:#666;border-top:1px solid #e5e7eb;padding-top:8px;">
      Tạo bởi ViVu — https://vivu-goi-y-du-lich.netlify.app
    </div>
  `;
  window.print();
}

function hydrateSharedTripFromHash() {
  if (!window.location.hash.startsWith('#trip=')) return;
  const decoded = decodeMultiTripShareHash(window.location.hash);
  if (!decoded) return;
  state.originCity = decoded.originId || state.originCity;
  if (decoded.checkInDate) {
    state.checkInDate = decoded.checkInDate;
    saveStorage('vivu_checkin_date_v1', state.checkInDate);
  }
  state.multiTrip = decoded.trip;
  saveStorage('vivu_origin_city_v1', state.originCity);
  saveMultiTrip();
  syncOriginUI();
  openTripBuilderModal();
  showToast('🔗 Đã mở hành trình đa điểm được chia sẻ!');
}

// =========================================================
// WOW SUITE: DARK/LIGHT GLASS, LIVE MAP, AI PROMPT, POSTER PNG & 3D TILT
// =========================================================
let liveMapInstance = null;
let currentPosterData = null;
let currentPosterFormat = 'story';

function applyTheme(theme) {
  const safe = theme === 'dark' ? 'dark' : 'light';
  state.theme = safe;
  document.documentElement.dataset.theme = safe;
  saveStorage('vivu_theme_v1', safe);
  const icon = document.getElementById('themeToggleIcon');
  if (icon) {
    icon.textContent = safe === 'dark' ? '☀️' : '🌙';
    icon.classList.remove('theme-spin');
    void icon.offsetWidth;
    icon.classList.add('theme-spin');
  }
  liveMapInstance?.setTheme(safe);
}

function initMotionSuite() {
  // 1. Luminous Top Scroll Progress Bar (RAF-throttled)
  const bar = document.getElementById('scrollProgressBar');
  if (bar) {
    let ticking = false;
    const updateScrollBar = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
      bar.style.width = `${pct.toFixed(2)}%`;
      ticking = false;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateScrollBar);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateScrollBar();
  }

  // 2. Hero Trust Metrics Animated Count-Up (0 -> target)
  const counters = document.querySelectorAll('[data-countup]');
  counters.forEach((el) => {
    const target = Number(el.dataset.countup) || 0;
    const suffix = el.dataset.suffix || '';
    const duration = 900;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.max(1, Math.round(eased * target));
      el.textContent = `${val}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = `${target}${suffix}`;
    };
    requestAnimationFrame(tick);
  });
}

function initLiveMap() {
  if (typeof window.L === 'undefined') {
    setTimeout(initLiveMap, 250);
    return;
  }
  liveMapInstance = createViVuLiveMap('vivuLiveMap', {
    destinations: DESTINATIONS,
    formatVND,
    onOpenDetail: (id) => openDetailModal(id),
    onToggleTrip: (id) => toggleStopInTrip(id)
  });
  if (liveMapInstance && (state.multiTrip.stops || []).length > 0) {
    liveMapInstance.drawRoute(
      state.multiTrip.stops.map((s) => s.id),
      state.originCity,
      { fitView: false }
    );
  }
}

async function openPosterModal(posterData) {
  currentPosterData = posterData;
  const canvas = document.getElementById('travelPosterCanvas');
  if (!canvas) return;
  openOverlay('posterModal');
  await renderTravelPosterCanvas(canvas, currentPosterData, currentPosterFormat);
}

function runAiSmartPrompt(rawText) {
  const resultBox = document.getElementById('aiPromptResult');
  const parsed = parseTravelPrompt(rawText, DESTINATIONS, PRESET_MULTI_TRIPS);
  if (!parsed) {
    showToast('Nhập mô tả chuyến đi bạn muốn trước nhé!');
    return;
  }

  // Apply origin if mentioned
  if (parsed.originCity) {
    setOriginCity(parsed.originCity, false);
  }

  // Render parsed NLP chips cleanly
  if (resultBox) {
    resultBox.classList.remove('hidden');
    const chipsHTML = parsed.tags.length
      ? parsed.tags.map((t) => `<span class="ai-parsed-tag">${t}</span>`).join('')
      : '<span class="ai-parsed-tag">✨ Đã tối ưu theo yêu cầu</span>';
    resultBox.innerHTML = `<strong>🤖 ViVu đã hiểu:</strong> ${chipsHTML}`;
  }

  // If multi-stop route matched -> construct & open Trip Builder + fly live map!
  if (parsed.customStops && parsed.customStops.length >= 2) {
    const ppl = parsed.people || state.multiTrip.people || 2;
    const rooms = Math.max(1, Math.ceil(ppl / 2));
    const nextTrip = normalizeMultiTripState({
      stops: parsed.customStops,
      people: ppl,
      rooms,
      tier: parsed.tier || 'standard',
      targetPerPerson: parsed.maxBudget || 0,
      outboundMode: parsed.transportMode || null,
      returnMode: parsed.transportMode || null,
      legOverrides: {}
    });

    // Auto-sync personal motorbike/car legs across the route
    if (parsed.transportMode === 'motorbike' || parsed.transportMode === 'car') {
      const probe = computeMultiTripPlan(nextTrip, DESTINATIONS, state.checkInDate, state.originCity);
      if (probe) {
        probe.legs.forEach((leg) => {
          const opt = leg.options.find((o) => o.id === parsed.transportMode || o.modeId === parsed.transportMode);
          if (opt) nextTrip.legOverrides[leg.pairKey] = { optionId: opt.id };
        });
      }
    }

    state.multiTrip = nextTrip;
    saveMultiTrip(true);
    openTripBuilderModal();
    showToast('🤖 Đã dựng trọn hành trình đa điểm theo yêu cầu của bạn!');
    return;
  }

  // Otherwise apply filters cleanly to the destination catalog & scroll to results
  if (parsed.region) state.region = parsed.region;
  if (parsed.maxBudget) state.maxBudget = parsed.maxBudget;
  if (parsed.transportMode) state.transportMode = parsed.transportMode;
  if (parsed.styles.length) state.styles = [...parsed.styles];
  if (parsed.matchedDestIds.length === 1) {
    openDetailModal(parsed.matchedDestIds[0]);
    return;
  }

  syncGlobalBudgetUI();
  renderDestinations(true);
  document.getElementById('explore-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  showToast('🤖 Đã lọc & chấm điểm % hợp gu theo yêu cầu của bạn!');
}

function initScrollRevealAnd3DTilt() {
  // Smooth Scroll Reveal
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal-on-scroll').forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll('.reveal-on-scroll').forEach((el) => el.classList.add('is-visible'));
  }

  // Subtle Apple-style 3D Card Tilt on desktop pointer hover
  let activeTiltCard = null;
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const card = e.target.closest?.('.dest-card, .preset-route-card');
    if (activeTiltCard && activeTiltCard !== card) {
      activeTiltCard.style.transform = '';
      activeTiltCard = null;
    }
    if (!card) return;
    activeTiltCard = card;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const py = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    const rx = (-py * 6).toFixed(2);
    const ry = (px * 6).toFixed(2);
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-5px)`;
  });
  document.addEventListener('pointerout', (e) => {
    if (activeTiltCard && !activeTiltCard.contains(e.relatedTarget)) {
      activeTiltCard.style.transform = '';
      activeTiltCard = null;
    }
  });
}

// =========================================================
// BADGES, GLOBAL CONTROLS & EVENT LISTENERS
// =========================================================
function updateBadges(bumpId = null) {
  document.getElementById('wishlistCount').textContent = state.wishlist.length;
  document.getElementById('compareCountNav').textContent = state.compare.length;
  const tripBadge = document.getElementById('tripCountNav');
  if (tripBadge) tripBadge.textContent = (state.multiTrip.stops || []).length;
  if (bumpId) bumpBadge(bumpId);
}

function syncGlobalBudgetUI() {
  const slider = document.getElementById('globalBudgetSlider');
  const readout = document.getElementById('globalBudgetReadout');
  slider.value = state.maxBudget;
  setRangeFill(slider);

  if (state.maxBudget >= MAX_SLIDER_BUDGET) {
    readout.textContent = tx('Không giới hạn', 'Unlimited');
  } else {
    readout.textContent = `≤ ${formatVND(state.maxBudget)} / ${tx('người', 'pax')}`;
  }

  document.querySelectorAll('#budgetQuickChips .mini-preset').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.bpreset) === state.maxBudget);
  });
}

function resetAllFilters() {
  state.region = 'all';
  state.maxBudget = MAX_SLIDER_BUDGET;
  state.days = 'all';
  state.season = 'all';
  state.companion = 'all';
  state.transportMode = 'all';
  state.styles = [];
  state.search = '';
  state.sort = 'match';

  document.getElementById('searchInput').value = '';
  document.getElementById('clearSearchBtn').classList.add('hidden');
  document.getElementById('sortSelect').value = 'match';
  syncGlobalBudgetUI();

  document.querySelectorAll('.quiz-grid .chip-group').forEach((group) => {
    const mode = group.dataset.mode;
    group.querySelectorAll('.chip').forEach((chip) => {
      if (mode === 'single') {
        chip.classList.toggle('active', chip.dataset.value === 'all');
      } else {
        chip.classList.remove('active');
      }
    });
  });

  document.querySelectorAll('#quickMoodStrip .mood-pill').forEach((p) => {
    p.classList.toggle('active', p.dataset.mood === 'all');
  });

  renderDestinations(true);
  showToast('↺ Đã đặt lại tất cả bộ lọc');
}

function initEvents() {
  // Global Origin City Switcher
  document.getElementById('globalOriginPills')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-origin-city]');
    if (!btn) return;
    setOriginCity(btn.dataset.originCity, false);
  });

  // Dark / Light Liquid Glass Theme Toggle
  document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    showToast(state.theme === 'dark' ? '🌙 Đã bật chế độ Dark Liquid Glass!' : '☀️ Đã chuyển sang chế độ Light Liquid Glass!');
  });

  // Hero AI Smart Prompt Form & Sample Chips
  document.getElementById('aiPromptForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('aiPromptInput');
    runAiSmartPrompt(inp?.value || '');
  });

  document.getElementById('aiPromptSamples')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-ai-sample]');
    if (!btn) return;
    const inp = document.getElementById('aiPromptInput');
    if (inp) inp.value = btn.dataset.aiSample;
    runAiSmartPrompt(btn.dataset.aiSample);
  });

  // Interactive Live Map Scope Switcher
  document.getElementById('mapScopePills')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-map-scope]');
    if (!btn) return;
    document.querySelectorAll('#mapScopePills .day-pill-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    liveMapInstance?.focusView(btn.dataset.mapScope);
  });

  // Poster PNG Modal Format Toggle & Download
  document.getElementById('posterFormatPills')?.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-poster-fmt]');
    if (!btn || !currentPosterData) return;
    currentPosterFormat = btn.dataset.posterFmt;
    document.querySelectorAll('#posterFormatPills [data-poster-fmt]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const canvas = document.getElementById('travelPosterCanvas');
    if (canvas) await renderTravelPosterCanvas(canvas, currentPosterData, currentPosterFormat);
  });

  document.getElementById('downloadPosterPngBtn')?.addEventListener('click', () => {
    const canvas = document.getElementById('travelPosterCanvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `vivu-poster-${currentPosterData?.slug || 'trip'}-${currentPosterFormat}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('⬇️ Đã tải xuống ảnh Vé Hành Trình PNG chất lượng cao!');
  });

  document.querySelectorAll('.quiz-grid .chip-group').forEach((group) => {
    group.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;

      const filterKey = group.dataset.filter;
      const mode = group.dataset.mode;
      const val = chip.dataset.value;

      if (mode === 'single') {
        state[filterKey] = val;
        group.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
      } else {
        const idx = state.styles.indexOf(val);
        if (idx === -1) {
          state.styles.push(val);
          chip.classList.add('active');
        } else {
          state.styles.splice(idx, 1);
          chip.classList.remove('active');
        }
      }

      renderDestinations(true);
    });
  });

  const budgetSlider = document.getElementById('globalBudgetSlider');
  budgetSlider.addEventListener('input', () => {
    state.maxBudget = Number(budgetSlider.value);
    syncGlobalBudgetUI();
    renderDestinations(false);
  });

  document.getElementById('budgetQuickChips').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-bpreset]');
    if (!btn) return;
    state.maxBudget = Number(btn.dataset.bpreset);
    syncGlobalBudgetUI();
    renderDestinations(true);
  });

  const searchIn = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  searchIn.addEventListener('input', () => {
    state.search = searchIn.value;
    clearSearchBtn.classList.toggle('hidden', !searchIn.value);
    renderDestinations(false);
  });

  clearSearchBtn.addEventListener('click', () => {
    searchIn.value = '';
    state.search = '';
    clearSearchBtn.classList.add('hidden');
    renderDestinations(true);
  });

  document.getElementById('sortSelect').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderDestinations(true);
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', resetAllFilters);
  document.getElementById('emptyResetBtn').addEventListener('click', resetAllFilters);

  // Collapsible Advanced Filter Grid Toggle
  const toggleAdvBtn = document.getElementById('toggleAdvancedFiltersBtn');
  const quizGridPanel = document.getElementById('quizGridPanel');
  const syncToggleAdvLabel = () => {
    if (!toggleAdvBtn || !quizGridPanel) return;
    const collapsed = quizGridPanel.classList.contains('hidden');
    toggleAdvBtn.textContent = collapsed ? tx('🎛️ Mở bộ lọc', '🎛️ Show Filters') : tx('🎛️ Thu gọn lọc', '🎛️ Hide Filters');
  };
  syncToggleAdvLabel();
  toggleAdvBtn?.addEventListener('click', () => {
    quizGridPanel.classList.toggle('hidden');
    syncToggleAdvLabel();
  });

  // Bilingual Language Switcher (VI <-> EN)
  document.getElementById('langToggleBtn')?.addEventListener('click', () => {
    const next = toggleLang();
    applyStaticI18n(next);
    syncToggleAdvLabel();
    syncGlobalBudgetUI();
    renderPresetRoutes();
    renderTripDock();
    renderDestinations(false);
    renderCompareBar();
    if (state.activeDetailId && document.getElementById('detailModal')?.classList.contains('is-open')) {
      openDetailModal(state.activeDetailId);
    }
    if (document.getElementById('tripBuilderModal')?.classList.contains('is-open')) {
      renderTripBuilderBody();
    }
    showToast(next === 'en' ? '🇬🇧 Switched to English' : '🇻🇳 Đã chuyển sang Tiếng Việt');
  });

  // Cinematic Hero Featured Showcase (Hover crossfade backdrop + Click open detail!)
  const heroBg = document.getElementById('heroBgLayer');
  const showcaseCards = document.querySelectorAll('#heroShowcaseStack .showcase-mini-card');
  showcaseCards.forEach((card) => {
    card.addEventListener('mouseenter', () => {
      showcaseCards.forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      if (heroBg && card.dataset.heroImg) {
        heroBg.style.backgroundImage = `url('${card.dataset.heroImg}')`;
      }
    });
    card.addEventListener('click', () => {
      if (card.dataset.heroId) openDetailModal(card.dataset.heroId);
    });
  });

  // Quick Visual Mood Strip (1-Click Preset Filter)
  document.getElementById('quickMoodStrip')?.addEventListener('click', (e) => {
    const pill = e.target.closest('[data-mood]');
    if (!pill) return;
    const mood = pill.dataset.mood;

    document.querySelectorAll('#quickMoodStrip .mood-pill').forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');

    // Reset style + budget cleanly then apply mood
    state.styles = [];
    state.maxBudget = MAX_SLIDER_BUDGET;
    document.querySelectorAll('.quiz-grid [data-filter="styles"] .chip').forEach((c) => c.classList.remove('active'));

    if (mood === 'under5') {
      state.maxBudget = 5000000;
    } else if (mood !== 'all') {
      state.styles = [mood];
      const matchingChip = document.querySelector(`.quiz-grid [data-filter="styles"] .chip[data-value="${mood}"]`);
      if (matchingChip) matchingChip.classList.add('active');
    }

    syncGlobalBudgetUI();
    renderDestinations(true);
    document.getElementById('explore-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('destinationsGrid').addEventListener('click', (e) => {
    const tripBtn = e.target.closest('[data-toggle-trip]');
    if (tripBtn) {
      e.stopPropagation();
      toggleStopInTrip(tripBtn.dataset.toggleTrip);
      return;
    }

    const favBtn = e.target.closest('[data-toggle-fav]');
    if (favBtn) {
      e.stopPropagation();
      toggleWishlist(favBtn.dataset.toggleFav);
      return;
    }

    const compBtn = e.target.closest('[data-toggle-compare]');
    if (compBtn) {
      e.stopPropagation();
      toggleCompare(compBtn.dataset.toggleCompare);
      return;
    }

    const detailTrigger = e.target.closest('[data-open-detail]');
    if (detailTrigger) {
      openDetailModal(detailTrigger.dataset.openDetail);
    }
  });

  // Preset Multi-Stop Routes Zone Filter & Trip Builder Triggers
  document.getElementById('presetZonePills')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-preset-zone]');
    if (!btn) return;
    activePresetZone = btn.dataset.presetZone;
    document.querySelectorAll('#presetZonePills .day-pill-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderPresetRoutes();
  });

  document.getElementById('presetRoutesGrid')?.addEventListener('click', (e) => {
    const card = e.target.closest('[data-load-preset]');
    if (!card) return;
    const preset = PRESET_MULTI_TRIPS.find((p) => p.id === card.dataset.loadPreset);
    if (!preset) return;
    loadPresetIntoMultiTrip(preset);
    openTripBuilderModal();
  });

  document.getElementById('openTripNavBtn')?.addEventListener('click', openTripBuilderModal);
  document.getElementById('openCustomBuilderBtn')?.addEventListener('click', openTripBuilderModal);
  document.getElementById('openTripDockBtn')?.addEventListener('click', openTripBuilderModal);
  document.getElementById('heroMultiTripBtn')?.addEventListener('click', () => {
    document.getElementById('multi-trip-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  document.getElementById('clearTripDockBtn')?.addEventListener('click', () => {
    state.multiTrip.stops = [];
    saveMultiTrip();
    showToast('Đã xóa hành trình đa điểm');
  });

  // Liquid Glass Cursor Specular Glare Tracking (GPU-lightweight)
  document.addEventListener('pointermove', (e) => {
    const target = e.target.closest?.('.glare-target');
    if (!target) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    target.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });

  document.getElementById('compareBarItems').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove-compare]');
    if (btn) toggleCompare(btn.dataset.removeCompare);
  });

  document.getElementById('clearCompareBtn').addEventListener('click', () => {
    state.compare = [];
    updateBadges();
    renderCompareBar();
    renderDestinations(false);
  });

  document.getElementById('launchCompareBtn').addEventListener('click', openCompareModal);
  document.getElementById('openCompareNavBtn').addEventListener('click', openCompareModal);

  document.getElementById('compareModalBody').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-compare-open]');
    if (btn) {
      closeOverlay('compareModal');
      openDetailModal(btn.dataset.compareOpen);
    }
  });

  document.getElementById('openWishlistBtn').addEventListener('click', () => {
    renderWishlistDrawer();
    openOverlay('wishlistDrawer');
  });

  document.getElementById('wishlistBody').addEventListener('click', (e) => {
    const removeBtn = e.target.closest('[data-wish-remove]');
    if (removeBtn) {
      toggleWishlist(removeBtn.dataset.wishRemove);
      return;
    }
    const openBtn = e.target.closest('[data-wish-open]');
    if (openBtn) {
      closeOverlay('wishlistDrawer');
      openDetailModal(openBtn.dataset.wishOpen);
    }
  });

  const openRoulette = () => openOverlay('rouletteModal');
  document.getElementById('openRouletteBtn').addEventListener('click', openRoulette);
  document.getElementById('heroRouletteBtn').addEventListener('click', openRoulette);

  document.getElementById('rouletteFilterGroup').addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip || state.isSpinning) return;
    state.rouletteFilter = chip.dataset.rfilter;
    document.querySelectorAll('#rouletteFilterGroup .chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
  });

  document.getElementById('spinRouletteBtn').addEventListener('click', spinRoulette);
  document.getElementById('viewRouletteResultBtn').addEventListener('click', () => {
    if (!state.rouletteWinner) return;
    const winnerId = state.rouletteWinner.id;
    closeOverlay('rouletteModal');
    openDetailModal(winnerId);
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeOverlay(btn.dataset.closeModal));
  });
  document.querySelectorAll('[data-close-drawer]').forEach((btn) => {
    btn.addEventListener('click', () => closeOverlay(btn.dataset.closeDrawer));
  });

  ['detailModal', 'compareModal', 'rouletteModal', 'tripBuilderModal', 'posterModal', 'wishlistDrawer'].forEach((id) => {
    document.getElementById(id).addEventListener('click', (e) => {
      if (e.target.id === id) closeOverlay(id);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      ['detailModal', 'compareModal', 'rouletteModal', 'tripBuilderModal', 'posterModal', 'wishlistDrawer'].forEach((id) => {
        if (document.getElementById(id).classList.contains('is-open')) closeOverlay(id);
      });
    }
  });
}

// Boot
applyTheme(state.theme);
applyStaticI18n(getLang());
syncOriginUI();
updateBadges();
syncGlobalBudgetUI();
renderPresetRoutes();
renderTripDock();
renderDestinations(true);
renderCompareBar();
initEvents();
initScrollRevealAnd3DTilt();
initMotionSuite();
initLiveMap();
hydrateSharedTripFromHash();

// Background real-time batch fetch (Open-Meteo 32 destinations + Live Exchange Rates)
Promise.all([fetchAllDestinationsLiveWeather(DESTINATIONS), fetchLiveExchangeRates()]).then(() => {
  renderDestinations(false);
  if (document.getElementById('tripBuilderModal')?.classList.contains('is-open')) {
    renderTripBuilderBody();
  }
});
