// Smart Deep-Link Generator cho Booking.com, Agoda, TripAdvisor, Klook, Google Flights & Google Maps

import { getOriginMeta } from './transportModes.js';

const DEST_SEARCH_META = {
  'ha-giang': { query: 'Ha Giang, Vietnam', klook: 'Ha Giang', flightDest: 'Hanoi', mapsCity: 'Hà Giang' },
  'sa-pa': { query: 'Sapa, Vietnam', klook: 'Sapa', flightDest: 'Hanoi', mapsCity: 'Sa Pa, Lào Cai' },
  'ha-long-cat-ba': { query: 'Ha Long, Vietnam', klook: 'Ha Long Bay', flightDest: 'Hai Phong', mapsCity: 'Hạ Long, Quảng Ninh' },
  'ninh-binh': { query: 'Ninh Binh, Vietnam', klook: 'Ninh Binh', flightDest: 'Hanoi', mapsCity: 'Ninh Bình' },
  'moc-chau': { query: 'Moc Chau, Vietnam', klook: 'Moc Chau', flightDest: 'Hanoi', mapsCity: 'Mộc Châu, Sơn La' },
  'hue': { query: 'Hue, Vietnam', klook: 'Hue Vietnam', flightDest: 'Hue', mapsCity: 'Huế' },
  'da-nang': { query: 'Da Nang, Vietnam', klook: 'Da Nang', flightDest: 'Da Nang', mapsCity: 'Đà Nẵng' },
  'hoi-an': { query: 'Hoi An, Vietnam', klook: 'Hoi An', flightDest: 'Da Nang', mapsCity: 'Hội An, Quảng Nam' },
  'quy-nhon-phu-yen': { query: 'Quy Nhon, Vietnam', klook: 'Quy Nhon', flightDest: 'Quy Nhon', mapsCity: 'Quy Nhơn, Bình Định' },
  'nha-trang': { query: 'Nha Trang, Vietnam', klook: 'Nha Trang', flightDest: 'Nha Trang', mapsCity: 'Nha Trang, Khánh Hòa' },
  'da-lat': { query: 'Da Lat, Vietnam', klook: 'Da Lat', flightDest: 'Da Lat', mapsCity: 'Đà Lạt, Lâm Đồng' },
  'mui-ne': { query: 'Mui Ne, Vietnam', klook: 'Mui Ne', flightDest: 'Ho Chi Minh City', mapsCity: 'Mũi Né, Phan Thiết' },
  'phu-quoc': { query: 'Phu Quoc Island, Vietnam', klook: 'Phu Quoc', flightDest: 'Phu Quoc', mapsCity: 'Phú Quốc, Kiên Giang' },
  'con-dao': { query: 'Con Dao Island, Vietnam', klook: 'Con Dao', flightDest: 'Con Dao', mapsCity: 'Côn Đảo' },
  'cao-bang': { query: 'Cao Bang, Vietnam', klook: 'Cao Bang', flightDest: 'Hanoi', mapsCity: 'Cao Bằng' },
  'ta-xua-mu-cang-chai': { query: 'Mu Cang Chai, Vietnam', klook: 'Mu Cang Chai', flightDest: 'Hanoi', mapsCity: 'Mù Cang Chải, Yên Bái' },
  'phong-nha': { query: 'Phong Nha, Vietnam', klook: 'Phong Nha', flightDest: 'Dong Hoi', mapsCity: 'Phong Nha, Quảng Bình' },
  'mang-den': { query: 'Mang Den, Kon Tum, Vietnam', klook: 'Kon Tum', flightDest: 'Pleiku', mapsCity: 'Măng Đen, Kon Tum' },
  'buon-ma-thuot': { query: 'Buon Ma Thuot, Vietnam', klook: 'Buon Ma Thuot', flightDest: 'Buon Ma Thuot', mapsCity: 'Buôn Ma Thuột, Đắk Lắk' },
  'vinh-hy-ninh-thuan': { query: 'Phan Rang, Ninh Thuan, Vietnam', klook: 'Ninh Thuan', flightDest: 'Nha Trang', mapsCity: 'Vĩnh Hy, Ninh Thuận' },
  'can-tho-mien-tay': { query: 'Can Tho, Vietnam', klook: 'Can Tho Mekong Delta', flightDest: 'Can Tho', mapsCity: 'Cần Thơ' },
  'bangkok-chiang-mai': { query: 'Bangkok, Thailand', klook: 'Bangkok', flightDest: 'Bangkok', mapsCity: 'Bangkok Thailand' },
  'singapore': { query: 'Singapore', klook: 'Singapore', flightDest: 'Singapore', mapsCity: 'Singapore' },
  'bali': { query: 'Bali, Indonesia', klook: 'Bali', flightDest: 'Bali Denpasar', mapsCity: 'Bali Indonesia' },
  'taipei-jiufen': { query: 'Taipei, Taiwan', klook: 'Taipei', flightDest: 'Taipei', mapsCity: 'Taipei Taiwan' },
  'truong-gia-gioi-phuong-hoang': { query: 'Zhangjiajie, China', klook: 'Zhangjiajie', flightDest: 'Zhangjiajie', mapsCity: 'Zhangjiajie Hunan China' },
  'tokyo-kyoto': { query: 'Tokyo, Japan', klook: 'Tokyo', flightDest: 'Tokyo', mapsCity: 'Tokyo Japan' },
  'seoul-jeju': { query: 'Seoul, South Korea', klook: 'Seoul', flightDest: 'Seoul', mapsCity: 'Seoul South Korea' },
  'beijing-shanghai': { query: 'Beijing, China', klook: 'Beijing', flightDest: 'Beijing', mapsCity: 'Beijing China' },
  'sydney-melbourne': { query: 'Sydney, Australia', klook: 'Sydney', flightDest: 'Sydney', mapsCity: 'Sydney Australia' },
  'paris-nice': { query: 'Paris, France', klook: 'Paris', flightDest: 'Paris', mapsCity: 'Paris France' },
  'switzerland': { query: 'Interlaken, Switzerland', klook: 'Switzerland', flightDest: 'Zurich', mapsCity: 'Interlaken Switzerland' }
};

export function getDefaultCheckInDate(offsetDays = 14) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function addDaysToISO(isoDate, nights) {
  const parts = String(isoDate).split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return getDefaultCheckInDate(14 + nights);
  }
  const d = new Date(parts[0], parts[1] - 1, parts[2]);
  d.setDate(d.getDate() + Math.max(1, nights));
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function getDestMeta(dest) {
  return (
    DEST_SEARCH_META[dest.id] || {
      query: `${dest.name}, ${dest.country}`,
      klook: dest.name,
      flightDest: dest.name,
      mapsCity: `${dest.name} ${dest.country}`
    }
  );
}

export function buildBookingPartners(dest, { checkIn, nights, people, rooms, transportMode = 'flight', originId = 'hcm' }) {
  const meta = getDestMeta(dest);
  const origin = getOriginMeta(originId);
  const safeNights = Math.max(1, Number(nights) || 2);
  const safePeople = Math.max(1, Number(people) || 2);
  const safeRooms = Math.max(1, Number(rooms) || 1);
  const checkInDate = checkIn || getDefaultCheckInDate(14);
  const checkOutDate = addDaysToISO(checkInDate, safeNights);

  const encCity = encodeURIComponent(meta.query);
  const encKlook = encodeURIComponent(meta.klook);

  // Dynamic 5th partner adapts smartly to the user's chosen transport mode & origin city!
  let transportPartner = {
    id: 'flights',
    name: 'Google Flights',
    category: 'So sánh giá vé máy bay',
    badge: `Từ ${origin.label}`,
    color: '#1a73e8',
    icon: '✈️',
    desc: `Tra cứu lịch bay và so sánh giá vé từ ${origin.label} đến ${meta.flightDest}`,
    url: `https://www.google.com/travel/flights?q=${encodeURIComponent(`Flights to ${meta.flightDest} from ${origin.flightName} on ${checkInDate}`)}`
  };

  if (transportMode === 'bus') {
    transportPartner = {
      id: 'vexere',
      name: 'Vexere (Xe khách)',
      category: 'Đặt xe giường nằm & Limousine',
      badge: 'Chọn ghế online',
      color: '#2474e5',
      icon: '🚌',
      desc: `Tìm chuyến xe limousine, cabin đôi đi ${dest.name} ngày ${checkInDate} (${safePeople} khách)`,
      url: `https://vexere.com/vi-VN`
    };
  } else if (transportMode === 'train') {
    transportPartner = {
      id: 'dsvn',
      name: 'Đường sắt VN (DSVN)',
      category: 'Đặt vé tàu hỏa chính hãng',
      badge: 'Chọn toa giường nằm / ghế mềm',
      color: '#0e7490',
      icon: '🚂',
      desc: `Tra giờ tàu SE / tàu du lịch đi ${dest.name} ngày ${checkInDate}`,
      url: dest.region === 'vietnam' ? `https://dsvn.vn/` : `https://www.trip.com/trains/`
    };
  } else if (transportMode === 'car' || transportMode === 'motorbike') {
    const isBike = transportMode === 'motorbike';
    const mapsDirUrl = isBike
      ? `https://www.google.com/maps/dir/${encodeURIComponent(origin.mapsName)}/${encodeURIComponent(meta.mapsCity)}/data=!4m4!4m3!2m2!1b1!2b1!3e9`
      : `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin.mapsName)}&destination=${encodeURIComponent(meta.mapsCity)}&travelmode=driving`;
    transportPartner = {
      id: 'drive-maps',
      name: isBike ? 'Google Maps Xe máy' : 'Lộ trình Ô tô (Maps)',
      category: isBike ? 'Cung đường xe máy • Tránh cao tốc' : 'Chỉ đường ô tô & cao tốc',
      badge: isBike ? 'Đã bật tránh cao tốc' : 'Ước tính giờ chạy & trạm dừng',
      color: '#059669',
      icon: isBike ? '🏍️' : '🚗',
      desc: isBike
        ? `Mở lộ trình xe máy từ ${origin.label} tới ${dest.name} (chế độ xe 2 bánh & tránh cao tốc; nhớ kiểm tra lại mục "Tránh đường cao tốc" trên app Maps trước khi chạy)`
        : `Mở lộ trình lái ô tô trực tiếp từ ${origin.label} tới ${dest.name} trên Google Maps`,
      url: mapsDirUrl
    };
  } else if (transportMode === 'ferry') {
    transportPartner = {
      id: 'ferry-booking',
      name: 'Tàu cao tốc biển',
      category: 'Phú Quốc Express / Superdong',
      badge: 'Đặt vé tàu ra đảo',
      color: '#0284c7',
      icon: '⛴️',
      desc: `Tìm lịch chạy & đặt vé tàu cao tốc ra ${dest.name} ngày ${checkInDate}`,
      url: `https://www.google.com/search?q=${encodeURIComponent(`vé tàu cao tốc đi ${dest.name} Phú Quốc Express Superdong`)}`
    };
  }

  return [
    {
      id: 'booking',
      name: 'Booking.com',
      category: 'Đặt khách sạn & Homestay',
      badge: 'Tự điền ngày & số phòng',
      color: '#003580',
      icon: '🏨',
      desc: `Tìm phòng tại ${dest.name} (${safeNights} đêm • ${safePeople} khách • ${safeRooms} phòng)`,
      url: `https://www.booking.com/searchresults.vi.html?ss=${encCity}&checkin=${checkInDate}&checkout=${checkOutDate}&group_adults=${safePeople}&no_rooms=${safeRooms}`
    },
    {
      id: 'agoda',
      name: 'Agoda',
      category: 'Săn phòng giá tốt Châu Á',
      badge: 'Nhiều deal Việt Nam & Á',
      color: '#5392f9',
      icon: '🛏️',
      desc: `So giá phòng & resort tại ${dest.name} ngày ${checkInDate} (${safeNights} đêm)`,
      url: `https://www.agoda.com/vi-vn/search?textToSearch=${encCity}&checkIn=${checkInDate}&los=${safeNights}&rooms=${safeRooms}&adults=${safePeople}`
    },
    {
      id: 'tripadvisor',
      name: 'TripAdvisor',
      category: 'Đọc Review thật & Top Quán ăn',
      badge: 'Đánh giá du khách toàn cầu',
      color: '#00aa6c',
      icon: '🦉',
      desc: `Xem xếp hạng điểm tham quan, khách sạn & nhà hàng thật tại ${dest.name}`,
      url: `https://www.tripadvisor.com.vn/Search?q=${encCity}`
    },
    {
      id: 'klook',
      name: 'Klook',
      category: 'Đặt vé tham quan, Tour & eSIM',
      badge: 'Quét QR vào thẳng cổng',
      color: '#ff5b00',
      icon: '🎟️',
      desc: `Đặt trước vé cáp treo, tour đảo, tàu điện & eSIM cho ${dest.name}`,
      url: `https://www.klook.com/vi/search/result/?query=${encKlook}`
    },
    transportPartner,
    {
      id: 'maps',
      name: 'Google Maps',
      category: 'Bản đồ & Định vị điểm đến',
      badge: 'Xem khoảng cách thực tế',
      color: '#0f9d58',
      icon: '🗺️',
      desc: `Mở bản đồ tổng quan ${dest.name} để xem khoảng cách giữa các điểm`,
      url: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(meta.mapsCity)}`
    }
  ];
}

export function buildMapsPlaceUrl(placeName, dest) {
  const meta = getDestMeta(dest);
  // Clean parenthetical hints if overly long
  const cleaned = String(placeName).replace(/\([^)]*\)/g, ' ').trim();
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${cleaned} ${meta.mapsCity}`)}`;
}

export function buildKlookTicketUrl(ticketName, dest) {
  const meta = getDestMeta(dest);
  const shortName = String(ticketName).split('(')[0].trim();
  return `https://www.klook.com/vi/search/result/?query=${encodeURIComponent(`${shortName} ${meta.klook}`)}`;
}

// Tạo link bản đồ Google Maps nối toàn bộ cung đường đa điểm (Stop 1 -> Stop 2 -> ... -> Stop N)
// Hỗ trợ chế độ xe máy (!2m2!1b1!2b1!3e9 = tránh cao tốc + tránh trạm thu phí + chế độ 2 bánh)
export function buildMultiStopMapsUrl(stops = [], originId = 'hcm', includeOrigin = false, travelMode = 'driving') {
  const places = stops.map((st) => getDestMeta(st.dest || st).mapsCity).filter(Boolean);
  if (places.length === 0) return 'https://www.google.com/maps';
  const origin = getOriginMeta(originId);
  const allPoints = includeOrigin ? [origin.mapsName, ...places] : places;

  if (allPoints.length === 1) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(allPoints[0])}`;
  }

  if (travelMode === 'motorbike') {
    const pathSegments = allPoints.map((p) => encodeURIComponent(p)).join('/');
    return `https://www.google.com/maps/dir/${pathSegments}/data=!4m4!4m3!2m2!1b1!2b1!3e9`;
  }

  const start = encodeURIComponent(allPoints[0]);
  const end = encodeURIComponent(allPoints[allPoints.length - 1]);
  const mid = allPoints.slice(1, -1).map((p) => encodeURIComponent(p)).join('|');
  const wpParam = mid ? `&waypoints=${mid}` : '';
  return `https://www.google.com/maps/dir/?api=1&origin=${start}&destination=${end}${wpParam}&travelmode=driving`;
}

// Tạo link đặt vé / chỉ đường cho chặng nối liên tỉnh giữa 2 điểm (A -> B)
export function buildIntercityLegBookingLink(fromDest, toDest, leg, { travelDate = '' } = {}) {
  const fromMeta = getDestMeta(fromDest);
  const toMeta = getDestMeta(toDest);
  const modeId = leg?.modeId || 'bus';

  if (modeId === 'flight' || modeId === 'flight-saver') {
    const q = `Flights from ${fromMeta.flightDest} to ${toMeta.flightDest}${travelDate ? ` on ${travelDate}` : ''}`;
    return {
      label: 'Đặt vé bay chặng nối',
      icon: '✈️',
      url: `https://www.google.com/travel/flights?q=${encodeURIComponent(q)}`
    };
  }
  if (modeId === 'train') {
    const isVN = fromDest?.region === 'vietnam' && toDest?.region === 'vietnam';
    return {
      label: isVN ? 'Đặt vé tàu (DSVN)' : 'Đặt tàu (Trip.com)',
      icon: '🚂',
      url: isVN ? 'https://dsvn.vn/' : 'https://www.trip.com/trains/'
    };
  }
  if (modeId === 'motorbike') {
    return {
      label: 'Maps Xe máy (tránh cao tốc)',
      icon: '🏍️',
      url: `https://www.google.com/maps/dir/${encodeURIComponent(fromMeta.mapsCity)}/${encodeURIComponent(toMeta.mapsCity)}/data=!4m4!4m3!2m2!1b1!2b1!3e9`
    };
  }
  if (modeId === 'car') {
    return {
      label: 'Lộ trình Ô tô (Maps)',
      icon: '🚗',
      url: `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(fromMeta.mapsCity)}&destination=${encodeURIComponent(toMeta.mapsCity)}&travelmode=driving`
    };
  }
  if (modeId === 'ferry') {
    return {
      label: 'Tra vé tàu cao tốc',
      icon: '⛴️',
      url: `https://www.google.com/search?q=${encodeURIComponent(`vé tàu cao tốc ${fromDest?.name || ''} đi ${toDest?.name || ''}`)}`
    };
  }
  return {
    label: 'Đặt xe chặng nối (Vexere)',
    icon: '🚌',
    url: 'https://vexere.com/vi-VN'
  };
}
