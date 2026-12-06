// Bản Đồ Tương Tác Trực Tiếp ViVu (Leaflet.js + 32 Ghim Ảnh Thật + Đường Nối Phát Sáng + Tính Tổng Km)

export const ORIGIN_COORDS = {
  hcm: { lat: 10.7769, lng: 106.7009, label: 'TP.HCM' },
  hn: { lat: 21.0285, lng: 105.8542, label: 'Hà Nội' },
  dn: { lat: 16.0544, lng: 108.2022, label: 'Đà Nẵng' }
};

export const DEST_COORDS = {
  // 21 Điểm đến Việt Nam
  'ha-giang': [23.1645, 105.3608],
  'cao-bang': [22.8559, 106.7224],
  'sa-pa': [22.3364, 103.8438],
  'ta-xua-mu-cang-chai': [21.8495, 104.0881],
  'moc-chau': [20.8477, 104.6401],
  'ha-long-cat-ba': [20.9101, 107.1839],
  'ninh-binh': [20.2506, 105.9745],
  'phong-nha': [17.5908, 106.2834],
  'hue': [16.4637, 107.5909],
  'da-nang': [16.0544, 108.2022],
  'hoi-an': [15.8801, 108.338],
  'mang-den': [14.6022, 108.2886],
  'quy-nhon-phu-yen': [13.783, 109.2197],
  'buon-ma-thuot': [12.6667, 108.0378],
  'nha-trang': [12.2388, 109.1967],
  'da-lat': [11.9404, 108.4583],
  'vinh-hy-ninh-thuan': [11.7204, 109.1939],
  'mui-ne': [10.9333, 108.2872],
  'can-tho-mien-tay': [10.0452, 105.7469],
  'phu-quoc': [10.2899, 103.984],
  'con-dao': [8.6833, 106.6061],

  // 11 Điểm đến Quốc tế
  'bangkok-chiang-mai': [13.7563, 100.5018],
  'singapore': [1.3521, 103.8198],
  'bali': [-8.4095, 115.1889],
  'taipei-jiufen': [25.033, 121.5654],
  'truong-gia-gioi-phuong-hoang': [29.1171, 110.4792],
  'tokyo-kyoto': [35.6762, 139.6503],
  'seoul-jeju': [37.5665, 126.978],
  'beijing-shanghai': [39.9042, 116.4074],
  'sydney-melbourne': [-33.8688, 151.2093],
  'paris-nice': [48.8566, 2.3522],
  'switzerland': [46.6863, 7.8632]
};

export function haversineKm([lat1, lon1], [lat2, lon2]) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function computeRouteDistanceKm(stopIds = [], originId = 'hcm', includeOrigin = false) {
  const pts = [];
  if (includeOrigin && ORIGIN_COORDS[originId]) {
    pts.push([ORIGIN_COORDS[originId].lat, ORIGIN_COORDS[originId].lng]);
  }
  stopIds.forEach((id) => {
    if (DEST_COORDS[id]) pts.push(DEST_COORDS[id]);
  });
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    // Road factor ~1.22x over straight air distance for domestic land legs
    total += haversineKm(pts[i], pts[i + 1]) * 1.22;
  }
  return Math.round(total);
}

// Tạo đường cong mềm (Quadratic Bezier) giữa 2 điểm tọa độ để tuyến bay/đường đi trông cực nghệ
function buildCurvedSegment(p1, p2, steps = 22) {
  const [lat1, lng1] = p1;
  const [lat2, lng2] = p2;
  const midLat = (lat1 + lat2) / 2;
  const midLng = (lng1 + lng2) / 2;
  const dLat = lat2 - lat1;
  const dLng = lng2 - lng1;
  const dist = Math.sqrt(dLat * dLat + dLng * dLng);
  const offset = Math.min(2.6, dist * 0.16);
  const ctrlLat = midLat - (dLng / (dist || 1)) * offset;
  const ctrlLng = midLng + (dLat / (dist || 1)) * offset;

  const out = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const inv = 1 - t;
    const lat = inv * inv * lat1 + 2 * inv * t * ctrlLat + t * t * lat2;
    const lng = inv * inv * lng1 + 2 * inv * t * ctrlLng + t * t * lng2;
    out.push([lat, lng]);
  }
  return out;
}

const TILE_ESRI_LIGHT = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
const TILE_ESRI_DARK_BASE = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}';
const TILE_ESRI_DARK_REF = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}';

export function createViVuLiveMap(containerId, { destinations, formatVND, onOpenDetail, onToggleTrip }) {
  const container = document.getElementById(containerId);
  if (!container || typeof window.L === 'undefined') {
    return null;
  }

  const L = window.L;
  const map = L.map(containerId, {
    center: [16.2, 106.8],
    zoom: 6,
    minZoom: 2,
    maxZoom: 13,
    scrollWheelZoom: false,
    zoomControl: true
  });

  const tileGroup = L.layerGroup().addTo(map);
  function setTheme(theme) {
    tileGroup.clearLayers();
    if (theme === 'dark') {
      L.tileLayer(TILE_ESRI_DARK_BASE, { attribution: '&copy; Esri', maxZoom: 16 }).addTo(tileGroup);
      L.tileLayer(TILE_ESRI_DARK_REF, { maxZoom: 16, opacity: 0.9 }).addTo(tileGroup);
    } else {
      L.tileLayer(TILE_ESRI_LIGHT, { attribution: '&copy; Esri', maxZoom: 18 }).addTo(tileGroup);
    }
  }
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

  const markersLayer = L.layerGroup().addTo(map);
  const routeLayer = L.layerGroup().addTo(map);
  const markerById = new Map();

  function renderMarkers(activeStopIds = []) {
    markersLayer.clearLayers();
    markerById.clear();

    const stopIndexMap = new Map();
    activeStopIds.forEach((id, idx) => stopIndexMap.set(id, idx + 1));

    destinations.forEach((dest) => {
      const coords = DEST_COORDS[dest.id];
      if (!coords) return;
      const stopOrder = stopIndexMap.get(dest.id) || 0;
      const shortName = dest.name.split('–')[0].trim();

      const icon = L.divIcon({
        className: 'vivu-map-pin-wrap',
        iconSize: [44, 44],
        iconAnchor: [22, 22],
        popupAnchor: [0, -24],
        html: `
          <div class="vivu-photo-pin ${stopOrder ? 'is-route-stop' : ''} ${dest.region !== 'vietnam' ? 'is-intl' : ''}">
            <img src="${dest.image}" alt="${shortName}" loading="lazy" />
            ${stopOrder ? `<span class="pin-order-badge">${stopOrder}</span>` : ''}
            <span class="pin-name-tag">${shortName}</span>
          </div>
        `
      });

      const marker = L.marker(coords, { icon, zIndexOffset: stopOrder ? 600 + stopOrder * 10 : 100 });
      const popupHTML = `
        <div class="map-popup-card">
          <img src="${dest.image}" alt="${dest.name}" />
          <div class="map-popup-body">
            <span class="map-popup-sub">${dest.region === 'vietnam' ? '🇻🇳' : '✈️'} ${dest.subRegion}</span>
            <strong>${dest.name}</strong>
            <p>${dest.tagline}</p>
            <div class="map-popup-actions">
              <button type="button" class="btn btn-primary btn-xs" data-map-detail="${dest.id}">📖 Xem chi tiết</button>
              <button type="button" class="btn btn-outline btn-xs" data-map-trip="${dest.id}">${stopOrder ? '✓ Đang trong tuyến' : '🗺️ + Ghép tuyến'}</button>
            </div>
          </div>
        </div>
      `;
      marker.bindPopup(popupHTML, { maxWidth: 260, className: 'vivu-glass-popup' });
      marker.addTo(markersLayer);
      markerById.set(dest.id, marker);
    });
  }

  // Handle popup button clicks via delegation on map container
  container.addEventListener('click', (e) => {
    const detBtn = e.target.closest('[data-map-detail]');
    if (detBtn) {
      map.closePopup();
      onOpenDetail?.(detBtn.dataset.mapDetail);
      return;
    }
    const tripBtn = e.target.closest('[data-map-trip]');
    if (tripBtn) {
      onToggleTrip?.(tripBtn.dataset.mapTrip);
      map.closePopup();
    }
  });

  function drawRoute(stopIds = [], originId = 'hcm', { fitView = false } = {}) {
    routeLayer.clearLayers();
    renderMarkers(stopIds);

    const hudEl = document.getElementById('liveMapRouteHud');
    if (!stopIds || stopIds.length === 0) {
      if (hudEl) hudEl.classList.add('hidden');
      return;
    }

    const originPt = ORIGIN_COORDS[originId];
    const allDomestic = stopIds.every((id) => destinations.find((d) => d.id === id)?.region === 'vietnam');
    const chainPoints = [];

    if (originPt && allDomestic) {
      chainPoints.push([originPt.lat, originPt.lng]);
      const originIcon = L.divIcon({
        className: 'vivu-map-pin-wrap',
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        html: `<div class="vivu-origin-pin"><span>📍 ${originPt.label}</span></div>`
      });
      L.marker([originPt.lat, originPt.lng], { icon: originIcon, zIndexOffset: 500 }).addTo(routeLayer);
    }

    stopIds.forEach((id) => {
      if (DEST_COORDS[id]) chainPoints.push(DEST_COORDS[id]);
    });

    if (chainPoints.length >= 2) {
      const fullCurve = [];
      for (let i = 0; i < chainPoints.length - 1; i++) {
        const seg = buildCurvedSegment(chainPoints[i], chainPoints[i + 1], 24);
        fullCurve.push(...seg);
      }

      // Soft glowing under-stroke
      L.polyline(fullCurve, {
        color: '#0db8a6',
        weight: 8,
        opacity: 0.28,
        lineCap: 'round'
      }).addTo(routeLayer);

      // Animated dashed flow line
      L.polyline(fullCurve, {
        color: '#e85d42',
        weight: 3.5,
        opacity: 0.95,
        dashArray: '10, 10',
        className: 'vivu-animated-route-line'
      }).addTo(routeLayer);

      if (fitView) {
        map.flyToBounds(L.latLngBounds(chainPoints), { paddingTopLeft: [50, 74], paddingBottomRight: [50, 50], duration: 0.9, maxZoom: 9 });
      }
    }

    const totalKm = computeRouteDistanceKm(stopIds, originId, allDomestic);
    const routeNames = stopIds
      .map((id) => destinations.find((d) => d.id === id)?.name.split('–')[0].trim())
      .filter(Boolean)
      .join(' → ');

    if (hudEl) {
      hudEl.classList.remove('hidden');
      hudEl.innerHTML = `
        <span class="hud-dot"></span>
        <strong>${allDomestic && originPt ? `${originPt.label} → ` : ''}${routeNames}</strong>
        <span class="hud-km-pill">📏 ~${totalKm.toLocaleString('vi-VN')} km</span>
      `;
    }
  }

  function focusView(scope) {
    if (scope === 'vietnam') {
      map.flyTo([16.1, 106.6], 6, { duration: 0.85 });
    } else if (scope === 'north') {
      map.flyTo([21.8, 105.4], 8, { duration: 0.85 });
    } else if (scope === 'highlands') {
      map.flyTo([13.2, 108.3], 8, { duration: 0.85 });
    } else if (scope === 'world') {
      map.flyTo([24.0, 95.0], 3, { duration: 0.9 });
    }
  }

  renderMarkers([]);

  return {
    map,
    setTheme,
    drawRoute,
    focusView,
    invalidate: () => map.invalidateSize()
  };
}
