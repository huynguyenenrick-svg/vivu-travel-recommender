// 7 điểm đến siêu chi tiết Quốc tế Châu Á (Đông Nam Á & Đông Á)

export const INTL_ASIA = [
  {
    id: 'bangkok-chiang-mai',
    name: 'Bangkok – Chiang Mai',
    country: 'Thái Lan',
    region: 'international',
    subRegion: 'Đông Nam Á',
    tagline: 'Thiên đường ẩm thực đường phố, mua sắm Siam náo nhiệt và cố đô nghệ thuật Chiang Mai xanh mát',
    description: 'Chuyến xuất ngoại dễ đi, thân thiện và "đáng đồng tiền" nhất cho người Việt: miễn visa, bay thẳng chưa tới 2 giờ, chi phí ngang du lịch nội địa cao cấp. Hành trình kết hợp hoàn hảo giữa Bangkok hiện đại với chùa vàng Wat Arun, chợ đêm Jodd Fairs và Chiang Mai bình yên đầy quán cà phê nghệ thuật.',
    image: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1000&q=80',
    gradient: 'linear-gradient(135deg, #b45309 0%, #fbbf24 100%)',
    styles: ['food', 'city', 'culture', 'relax'],
    budgetTier: 'mid',
    flightCostVND: 3800000,
    dailyCostVND: 1450000,
    minDays: 4,
    maxDays: 7,
    recommendedDays: 5,
    bestSeasons: ['spring', 'autumn', 'winter'],
    bestMonths: [1, 2, 11, 12],
    rainyOrCautionMonths: [3, 4, 8, 9],
    companions: ['friends', 'couple', 'solo', 'family'],
    rating: 4.8,
    visaNote: 'Miễn visa cho công dân Việt Nam (lưu trú tối đa 60 ngày) — Cần khai thẻ nhập cảnh điện tử TDAC online trước khi bay',
    costSplit: { stay: 0.34, food: 0.28, transport: 0.18, activities: 0.2 },
    practicalGuide: {
      weatherSummary: 'Tháng 11–2 là mùa mát khô đẹp nhất (22–31°C, Chiang Mai tối se lạnh 14–18°C). Tháng 3–4 rất nóng (36–40°C) và Chiang Mai hay có mùa đốt rẫy nhiều khói bụi (nhưng giữa T4 có lễ hội té nước Songkran cực vui); tháng 8–10 hay có mưa rào chiều.',
      airportAndArrival: 'Bangkok có 2 sân bay: Suvarnabhumi (BKK — đi tàu Airport Rail Link về Phaya Thai chỉ 45 Baht ~33k, mất 26 phút) và Don Mueang (DMK — đi xe buýt A1/A2 30 Baht hoặc tàu SRT Red Line). Bay nội địa Bangkok – Chiang Mai (AirAsia/Vietjet/Nok Air, 1h15p): ~800.000 – 1.400.000 đ/chiều.',
      localTransport: 'Ở Bangkok cực kỳ kẹt xe giờ cao điểm (16h30–20h00), ưu tiên đi tàu điện trên cao BTS, tàu ngầm MRT (chạm thẳng thẻ Visa/Mastercard vào cổng MRT!) và phà cam sông Chao Phraya (16 Baht/lượt). Dùng ứng dụng Grab hoặc Bolt (Bolt thường rẻ hơn Grab 20–30%). Ở Chiang Mai đi xe đỏ Songthaew (30–50 Baht) hoặc thuê xe máy (250 Baht/ngày).',
      currencyAndSim: '1 Baht (THB) ≈ 740 – 770 VNĐ. Đổi tiền mặt ở tầng hầm B1 sân bay BKK (quầy SuperRich màu cam/xanh lá) hoặc tại tiệm vàng uy tín ở Việt Nam trước khi đi để có tỷ giá tốt nhất. Mua eSIM Thái Lan 5G 7 ngày ~150.000 đ. Ổ cắm 2 chấu dẹt/tròn dùng chung chuẩn Việt Nam.',
      stayAreas: [
        {
          area: 'Khu Siam – Pratunam – Ratchathewi (Bangkok)',
          vibe: 'Thiên đường mua sắm sát Siam Paragon, CentralWorld, Platinum, đi bộ ra ga tàu BTS & Airport Rail Link',
          priceRange: '900.000 – 2.200.000 đ/đêm',
          bestFor: 'Tín đồ shopping, ăn uống, đi lần đầu'
        },
        {
          area: 'Khu Sukhumvit / Asok (Bangkok)',
          vibe: 'Hiện đại, nút giao duy nhất giữa BTS và MRT, gần Terminal 21 & nhiều khách sạn 4–5* rooftop đẹp',
          priceRange: '1.100.000 – 3.000.000 đ/đêm',
          bestFor: 'Cặp đôi, nhóm bạn thích nightlife & di chuyển nhanh'
        },
        {
          area: 'Khu phố Nimmanhaemin (Chiang Mai)',
          vibe: 'Khu phố trẻ trung, quy tụ hàng trăm quán cà phê thiết kế đẹp, tiệm bánh thủ công & trung tâm Maya Mall',
          priceRange: '800.000 – 2.000.000 đ/đêm',
          bestFor: 'Người thích chill, chụp ảnh, làm việc từ xa'
        }
      ],
      scamWarnings: [
        'Chiêu lừa kinh điển quanh Hoàng Cung (Grand Palace): tài xế tuk-tuk hoặc người lạ đứng ngoài cổng bảo "hôm nay Hoàng Cung đóng cửa vì lễ hoàng gia" rồi rủ đi tour chùa khác/tiệm đá quý — hãy bỏ qua và đi thẳng vào cổng chính!',
        'Taxi vẫy ngoài đường ở Bangkok thường từ chối bật đồng hồ (meter) và hét giá gấp đôi — luôn yêu cầu "By meter" hoặc đặt xe qua ứng dụng Bolt / Grab.',
        'Đem theo ít nhất 10.000 Baht (hoặc tiền mặt tương đương ~7,5 triệu VNĐ) khi nhập cảnh Thái Lan đề phòng hải quan kiểm tra ngẫu nhiên chứng minh tài chính.'
      ],
      packingChecklist: [
        'Hộ chiếu còn hạn trên 6 tháng + ảnh chụp xác nhận vé khứ hồi, phòng khách sạn & mã TDAC',
        'Trang phục lịch sự có tay áo và quần/váy qua gối khi vào Hoàng Cung & Chùa Wat Arun',
        'Giày thể thao thoáng mát để đi bộ chợ đêm & trung tâm thương mại cả ngày',
        'Thẻ Visa/Mastercard không mất phí ngoại tệ (hoặc phí thấp) + tiền mặt Baht lẻ'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Hoàng Cung Grand Palace & Chùa Phật Ngọc Wat Phra Kaew', priceVND: 380000, note: '500 Baht — Mở cửa 08:30 – 15:30, trang phục cực nghiêm ngặt' },
        { name: 'Chùa Wat Arun (Chùa Bình Minh)', priceVND: 150000, note: '200 Baht — Thuê cổ phục Thái chụp ảnh bên ngoài cổng thêm ~200–300 Baht' },
        { name: 'Chùa Wat Pho (Phật Nằm khổng lồ)', priceVND: 225000, note: '300 Baht — Bao gồm 1 chai nước miễn phí' },
        { name: 'Du thuyền ăn tối Buffet trên sông Chao Phraya', priceVND: 680000, note: '~900 Baht/người (Chao Phraya Princess / Meridian Cruise)' },
        { name: 'Chùa Vàng Wat Phra That Doi Suthep (Chiang Mai)', priceVND: 60000, note: '30 Baht vé chùa + 50 Baht cáp treo lên đỉnh' },
        { name: 'Khu bảo tồn voi nhân đạo Chiang Mai (nửa ngày)', priceVND: 1150000, note: '~1.500 Baht — Cho voi ăn & tắm suối (không cưỡi voi)' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Hostel / Khách sạn 3* sạch đẹp)', range: '600.000 – 1.000.000 đ/đêm', example: 'The Quarter Ladprao, Lub d Siam, Bed Nimman Chiang Mai' },
        { tier: 'Tiêu chuẩn (Khách sạn 4* sát trạm BTS)', range: '1.300.000 – 2.500.000 đ/đêm', example: 'Asia Hotel Bangkok, Grande Centre Point Terminal 21, U Nimman' },
        { tier: 'Nghỉ dưỡng (Khách sạn 5* ven sông / Resort)', range: '4.000.000 – 10.000.000 đ/đêm', example: 'Millennium Hilton, Capella Bangkok, Raya Heritage Chiang Mai' }
      ],
      transportCosts: [
        { item: 'Tàu Airport Rail Link (Sân bay BKK ↔ Trung tâm)', price: '~33.000 đ (45 Baht)' },
        { item: 'Vé tàu điện BTS / MRT nội đô Bangkok', price: '18.000 – 45.000 đ/chặng (25–60 Baht)' },
        { item: 'Phà cam sông Chao Phraya (đi các chùa)', price: '~12.000 đ/lượt (16 Baht)' },
        { item: 'Bay nội địa Bangkok ↔ Chiang Mai (1 chiều)', price: '900.000 – 1.400.000 đ/người' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Pad Thai xào tôm tươi & Trứng cuộn',
        priceRange: '70.000 – 140.000 đ/phần (90–180 Baht)',
        places: 'Thipsamai Pad Thai (313 Maha Chai Rd, gần ICONSIAM/Phố cổ) hoặc Baan Padthai',
        note: 'Quán Michelin Bib Gourmand huyền thoại với sợi hủ tiếu dai xào dầu tôm béo thơm, vắt thêm chanh tươi.'
      },
      {
        dish: 'Sườn cay khổng lồ (Leng Saeb) & Hải sản sốt Thái',
        priceRange: '180.000 – 300.000 đ/tháp (250–390 Baht)',
        places: 'Chợ đêm Jodd Fairs Rama 9 (ga MRT Phra Ram 9)',
        note: 'Tháp xương sườn hầm nhừ phủ đầy ớt xiêm xanh cay xé lưỡi và nước cốt chanh thơm bùng vị.'
      },
      {
        dish: 'Xôi xoài (Mango Sticky Rice) & Trà sữa ChaTraMue',
        priceRange: '55.000 – 110.000 đ/phần',
        places: 'Mae Varee (Thong Lo) & chuỗi ChaTraMue trong các TTTM Siam / Terminal 21',
        note: 'Xoài Nam Dok Mai ngọt lịm ăn cùng xôi nếp lá dứa rưới nước cốt dừa mặn béo và đậu xanh rang giòn.'
      },
      {
        dish: 'Mì cà ri vàng Khao Soi (đặc sản số 1 Chiang Mai)',
        priceRange: '50.000 – 90.000 đ/tô (65–120 Baht)',
        places: 'Khao Soi Khun Yai (Phố cổ Chiang Mai) hoặc Khao Soi Mae Sai (Michelin)',
        note: 'Nước dùng cà ri nước cốt dừa béo thơm hầm đùi gà mềm rục, bên trên phủ sợi mì trứng chiên giòn.'
      },
      {
        dish: 'Ẩm thực Chinatown Yaowarat (Cháo, Bánh mì nướng nhân kem, Hủ tiếu cua)',
        priceRange: '60.000 – 150.000 đ/món',
        places: 'Đường Yaowarat (ga MRT Wat Mangkon — nhộn nhịp từ 18h00)',
        note: 'Thiên đường ẩm thực đêm nổi tiếng nhất Bangkok với hàng trăm xe đẩy ngon nức tiếng.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Chùa Wat Arun (Chùa Bình Minh) & Hoàng Cung Grand Palace',
        area: 'Ven sông Chao Phraya (ga MRT Sanam Chai / Itsaraphap)',
        duration: '3,5 – 4 giờ',
        ticketText: 'Wat Arun 150k / Grand Palace 380k',
        bestTime: '08:00 – 11:00 (ít nắng, chụp ảnh cổ phục cực đẹp)',
        desc: 'Tòa bảo tháp gốm sứ trắng cao 79m lấp lánh bên bờ sông, biểu tượng kiến trúc rực rỡ nhất Thái Lan.'
      },
      {
        name: 'ICONSIAM & Khu chợ nổi SookSiam trong nhà',
        area: 'Bờ Tây sông Chao Phraya (có tàu trung chuyển từ BTS Saphan Taksin)',
        duration: '2,5 – 3 giờ',
        ticketText: 'Miễn phí',
        bestTime: '15:00 – 19:30 (xem nhạc nước miễn phí lúc 19h)',
        desc: 'Trung tâm thương mại xa hoa bậc nhất Đông Nam Á với tầng G tái hiện trọn vẹn chợ nổi 4 miền Thái Lan mát lạnh điều hòa.'
      },
      {
        name: 'Chùa Vàng Doi Suthep & Làng nghệ thuật Baan Kang Wat (Chiang Mai)',
        area: 'Núi Doi Suthep (cách phố cổ Chiang Mai 15km)',
        duration: '4 giờ',
        ticketText: 'Chùa 60k / Làng Baan Kang Wat miễn phí',
        bestTime: '08:00 – 12:00',
        desc: 'Ngôi chùa thiêng mạ vàng lấp lánh nhìn xuống toàn cảnh Chiang Mai, kết hợp dạo làng thủ công gốm sứ & cà phê xanh mát.'
      },
      {
        name: 'Tổ hợp Siam Paragon – CentralWorld – Chợ cuối tuần Chatuchak',
        area: 'Trung tâm BTS Siam / Mo Chit',
        duration: '3 – 4 giờ',
        ticketText: 'Miễn phí',
        bestTime: '10:00 – 21:00 (Chatuchak chỉ mở full T7 & CN)',
        desc: 'Thiên đường thời trang local brand Thái, mỹ phẩm giá tốt và hơn 15.000 gian hàng tại chợ Chatuchak.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Chạm ngõ Bangkok – Khu Siam – Oanh tạc Chợ đêm Jodd Fairs',
        routeSummary: 'Sân bay BKK → Airport Rail Link → Siam/CentralWorld → Chợ đêm Jodd Fairs',
        timeline: [
          { time: '10:30 – 12:30', activity: 'Nhập cảnh, đổi tiền SuperRich B1 & đi tàu vào trung tâm', detail: 'Lấy eSIM, đổi Baht tại tầng hầm B1 sân bay BKK rồi đi Airport Rail Link về khách sạn gửi đồ.', cost: '~35.000 đ tàu' },
          { time: '13:00 – 15:00', activity: 'Ăn trưa tại Food Court Pier 21 (Terminal 21) siêu ngon rẻ', detail: 'Khu ẩm thực nổi tiếng rẻ nhất Bangkok (35–60 Baht/món) với cơm heo quay, Tom Yum, xôi xoài và trà sữa ChaTraMue.', cost: '~90.000 đ/người' },
          { time: '15:30 – 18:00', activity: 'Mua sắm Siam Paragon, CentralWorld & viếng Phật Bốn Mặt Erawan', detail: 'Dạo phố đi bộ trên cao Skywalk, mua mỹ phẩm nội địa Thái tại Eveandboy/Beautrium.', cost: 'Tùy mua sắm' },
          { time: '19:00 – 21:30', activity: 'Ăn Sườn cay khổng lồ tại Chợ đêm Jodd Fairs', detail: 'Đi MRT tới ga Phra Ram 9 thưởng thức sườn cay Leng Saeb, bạch tuộc sốt Thái và nước ép dưa hấu.', cost: '~250.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Cổ phục Thái ở Wat Arun – ICONSIAM – Phố đêm Chinatown',
        routeSummary: 'Wat Pho → Phà sang Wat Arun → ICONSIAM → Chinatown Yaowarat',
        timeline: [
          { time: '08:00 – 11:30', activity: 'Thuê cổ phục Thái chụp ảnh tại Chùa Wat Arun & thăm Wat Pho', detail: 'Đi MRT tới Sanam Chai, thăm Wat Pho trước rồi bắt phà ngang sông (5 Baht) sang Wat Arun thuê đồ truyền thống chụp ảnh.', cost: '~550.000 đ/người (vé + thuê đồ)' },
          { time: '12:30 – 16:00', activity: 'Ăn trưa chợ nổi SookSiam & mua sắm tại ICONSIAM', detail: 'Đi phà xuôi sông tới ICONSIAM ăn Pad Thai, kem dừa và uống cà phê Starbucks view sông đẹp nhất Bangkok.', cost: '~200.000 đ/người' },
          { time: '17:00 – 18:30', activity: 'Ngắm hoàng hôn bên sông Chao Phraya / Massage chân Thái', detail: 'Thư giãn massage chân truyền thống 60 phút (~300 Baht) nạp lại năng lượng.', cost: '~225.000 đ/người' },
          { time: '19:00 – 21:30', activity: 'Food tour Chinatown Yaowarat', detail: 'Ăn bánh mì nướng nhân lá dứa Yaowarat Toasted Buns, hủ tiếu tiêu cay Guay Jub và chè tổ yến.', cost: '~220.000 đ/người' }
        ]
      },
      {
        day: 3,
        title: 'Bay lên Chiang Mai – Mì Khao Soi – Cà phê khu Nimman',
        routeSummary: 'Bangkok (DMK/BKK) → Sân bay Chiang Mai → Phố cổ → Khu Nimman',
        timeline: [
          { time: '08:30 – 11:00', activity: 'Bay nội địa lên Chiang Mai & nhận phòng khu Nimman', detail: 'Sân bay Chiang Mai cách phố cổ chỉ 15 phút đi Bolt (~100 Baht).', cost: '~1.100.000 đ/người (vé nội địa)' },
          { time: '12:00 – 13:30', activity: 'Ăn trưa Mì Khao Soi Mae Sai chuẩn Michelin', detail: 'Thưởng thức tô Khao Soi bò/gà béo ngậy đậm đà đặc trưng miền Bắc Thái Lan.', cost: '~75.000 đ/người' },
          { time: '14:30 – 17:30', activity: 'Cà phê nghệ thuật khu Nimman & Graph / Roast8ry', detail: 'Trải nghiệm văn hóa specialty coffee số 1 Đông Nam Á và dạo trung tâm One Nimman kiến trúc gạch đỏ châu Âu.', cost: '~110.000 đ/người' },
          { time: '19:00 – 21:30', activity: 'Ăn lẩu nướng Mookata & dạo chợ đêm Night Bazaar / Chang Phueak', detail: 'Thử món cơm chân giò hầm "Cô gái đội mũ cao bồi" (Khao Kha Moo Chang Phueak) cực nổi tiếng.', cost: '~180.000 đ/người' }
        ]
      },
      {
        day: 4,
        title: 'Chùa Vàng Doi Suthep – Làng nghệ thuật Baan Kang Wat – Cổng Tha Phae',
        routeSummary: 'Doi Suthep → Làng Baan Kang Wat → Cổng Tha Phae → Phố đi bộ Chiang Mai',
        timeline: [
          { time: '08:00 – 11:00', activity: 'Viếng Chùa Vàng Wat Phra That Doi Suthep', detail: 'Thuê xe đỏ Songthaew lên núi ngắm toàn cảnh Chiang Mai trong sương sớm và chiêm bái bảo tháp dát vàng.', cost: '~150.000 đ/người' },
          { time: '11:30 – 14:30', activity: 'Khám phá Làng nghệ thuật Baan Kang Wat & ăn trưa organic', detail: 'Ngôi làng nhỏ xanh mướt tập trung tiệm gốm, vẽ màu nước, kem thủ công và tiệm sách cực dễ thương.', cost: '~180.000 đ/người' },
          { time: '15:30 – 17:30', activity: 'Check-in Cổng thành cổ Tha Phae & Chùa Wat Chedi Luang', detail: 'Tham quan bức tường gạch cổ hơn 700 năm tuổi ngay trung tâm phố cổ.', cost: '~40.000 đ/người' },
          { time: '18:30 – 21:00', activity: 'Thưởng thức ẩm thực miền Bắc (Khantoke) & Massage Thái', detail: 'Ăn xúc xích Sai Oua, gỏi đu đủ Som Tum và massage body thư giãn.', cost: '~320.000 đ/người' }
        ]
      },
      {
        day: 5,
        title: 'Mua quà siêu thị Big C & Bay về Việt Nam',
        routeSummary: 'Chiang Mai → Big C / Chợ Warorot → Sân bay về Việt Nam',
        timeline: [
          { time: '08:30 – 11:00', activity: 'Ghé Chợ Warorot / Siêu thị Big C mua quà Thái', detail: 'Mua dầu gió thảo dược Hong Thai, bánh chuối, rong biển Tao Kae Noi, trà sữa gói ChaTraMue (nhớ giữ hóa đơn hoàn thuế VAT nếu mua >2.000 Baht).', cost: 'Tùy mua sắm' },
          { time: '12:30 – 16:00', activity: 'Ra sân bay làm thủ tục bay thẳng về Việt Nam', detail: 'Hoàn thuế tại sân bay và kết thúc hành trình xứ sở Chùa Vàng.', cost: 'Đã tính vé khứ hồi' }
        ]
      }
    ]
  },
  {
    id: 'singapore',
    name: 'Singapore',
    country: 'Singapore',
    region: 'international',
    subRegion: 'Đông Nam Á',
    tagline: 'Thành phố trong vườn siêu hiện đại, thác nước Jewel Changi và thiên đường ẩm thực Hawker',
    description: 'Quốc đảo sạch đẹp, an toàn và văn minh bậc nhất thế giới — cực kỳ lý tưởng cho chuyến xuất ngoại ngắn ngày (3–4 ngày) hoặc gia đình có trẻ nhỏ. Hệ thống MRT đưa bạn tới mọi kỳ quan kiến trúc tương lai từ Gardens by the Bay, Marina Bay Sands tới công viên điện ảnh Universal Studios trên đảo Sentosa.',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1000&q=80',
    gradient: 'linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)',
    styles: ['city', 'food', 'relax', 'culture'],
    budgetTier: 'mid',
    flightCostVND: 3800000,
    dailyCostVND: 2600000,
    minDays: 3,
    maxDays: 4,
    recommendedDays: 3,
    bestSeasons: ['spring', 'summer', 'autumn', 'winter'],
    bestMonths: [2, 3, 4, 5, 6, 7, 8, 9],
    rainyOrCautionMonths: [11, 12],
    companions: ['family', 'couple', 'friends', 'solo'],
    rating: 4.7,
    visaNote: 'Miễn visa 30 ngày — Bắt buộc khai SG Arrival Card (miễn phí trên app MyICA) trong vòng 3 ngày trước khi nhập cảnh',
    costSplit: { stay: 0.42, food: 0.2, transport: 0.12, activities: 0.26 },
    practicalGuide: {
      weatherSummary: 'Khí hậu nhiệt đới quanh năm (25–32°C), thường có mưa rào ngắn buổi chiều rồi tạnh rất nhanh. Tháng 2–8 ít mưa nhất; tháng 11–1 mưa nhiều hơn nhưng các điểm tham quan/TTTM đều có mái che & lối đi ngầm mát lạnh.',
      airportAndArrival: 'Sân bay Changi (SIN) nối trực tiếp với tổ hợp thác nước Jewel Changi. Đi tàu MRT tuyến xanh lá (East-West Line) từ Terminal 2/3 về trung tâm Bugis/City Hall mất 35 phút chỉ ~2,1 SGD (~40.000 đ). Taxi/Grab về trung tâm ~25–35 SGD (~480k–670k).',
      localTransport: 'Không cần mua thẻ EZ-Link! Bạn chỉ việc chạm trực tiếp thẻ Visa/Mastercard không tiếp xúc (hoặc Apple Pay/Google Pay) lên cổng tàu MRT và xe buýt — cực kỳ tiện lợi và tự động tính mức cước chuẩn rẻ nhất (~1,2–2,2 SGD/chặng).',
      currencyAndSim: '1 SGD ≈ 19.000 – 19.500 VNĐ. 95% cửa hàng nhận chạm thẻ, chỉ cần mang ~100–150 SGD tiền mặt ăn tại các khu Hawker Centre bình dân. Ổ cắm 3 chấu vuông chuẩn Anh (Type G) — bắt buộc mang củ chuyển đổi! Nước máy uống trực tiếp được nên mang bình nước cá nhân để tiết kiệm 3–4 SGD/chai.',
      stayAreas: [
        {
          area: 'Khu Bugis – Kampong Glam',
          vibe: 'Trung tâm đi bộ ra Haji Lane, gần 2 tuyến MRT xanh/xanh dương, nhiều quán ăn ngon & khách sạn giá hợp lý nhất',
          priceRange: '2.000.000 – 3.800.000 đ/đêm',
          bestFor: 'Khách đi lần đầu, cặp đôi, nhóm bạn'
        },
        {
          area: 'Khu Chinatown – Clarke Quay',
          vibe: 'Sát thiên đường ẩm thực Maxwell Food Centre, chùa Răng Phật và phố ăn đêm bên sông',
          priceRange: '1.800.000 – 3.500.000 đ/đêm',
          bestFor: 'Tín đồ ẩm thực & đi tiết kiệm'
        },
        {
          area: 'Khu Marina Bay / Orchard Road / Sentosa',
          vibe: 'Khách sạn 5* biểu tượng (Marina Bay Sands, Fullerton) hoặc resort biển Sentosa cho gia đình',
          priceRange: '5.500.000 – 15.000.000 đ/đêm',
          bestFor: 'Nghỉ dưỡng cao cấp, gia đình có trẻ nhỏ'
        }
      ],
      scamWarnings: [
        'Singapore phạt cực nặng các lỗi vi phạm công cộng: tuyệt đối không ăn uống (kể cả uống nước lọc!) trên tàu MRT và xe buýt; không mang kẹo cao su hay thuốc lá điện tử (vape bị cấm tuyệt đối, phạt hàng nghìn SGD).',
        'Tại Hawker Centre, nếu thấy gói khăn giấy (tissue) hoặc thẻ đặt trên bàn nghĩa là bàn đã có người giữ chỗ ("chope") — không ngồi vào đó; ăn xong bắt buộc tự bưng khay ra kệ thu gom (Tray Return) để tránh bị phạt.',
        'Đặt trước vé Universal Studios Singapore (USS) và Gardens by the Bay online trên Klook/Trip.com trước 2–3 ngày để rẻ hơn mua tại quầy và vào thẳng cổng bằng QR.'
      ],
      packingChecklist: [
        'Đầu chuyển ổ cắm 3 chấu vuông chuẩn Anh (Type G) — cực kỳ quan trọng',
        'Bình nước cá nhân rỗng (lấy nước lọc miễn phí tại sân bay & các công viên)',
        'Ô gấp gọn che nắng mưa bất chợt + thẻ Visa/Mastercard chạm cổng MRT',
        'Giày thể thao siêu êm (đi bộ trung bình 12.000–18.000 bước/ngày)'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Universal Studios Singapore (USS — Đảo Sentosa)', priceVND: 1580000, note: '~83 SGD người lớn — Nên đi ngày thường (T2–T5) để ít phải xếp hàng' },
        { name: 'Gardens by the Bay (Cloud Forest + Flower Dome)', priceVND: 650000, note: '~34 SGD (vé người nước ngoài) — Show ánh sáng Supertree 19h45 & 20h45 miễn phí!' },
        { name: 'Thủy cung S.E.A. Aquarium (Sentosa)', priceVND: 840000, note: '~44 SGD — Một trong những thủy cung lớn nhất thế giới' },
        { name: 'Đài quan sát Marina Bay Sands SkyPark / ArtScience Museum', priceVND: 620000, note: '~32 SGD — Đặt khung giờ 17h30 để ngắm cả hoàng hôn lẫn đêm' },
        { name: 'Tàu điện Sentosa Express (từ VivoCity ra đảo Sentosa)', priceVND: 76000, note: '4 SGD khứ hồi (chiều về miễn phí; đi bộ cầu Sentosa Boardwalk miễn phí 100%)' },
        { name: 'Jewel Changi Rain Vortex, Merlion Park & Show nhạc nước Spectra', priceVND: 0, note: 'Miễn phí tham quan 100%' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Pod/Capsule / Khách sạn 2–3* nhỏ)', range: '1.300.000 – 2.200.000 đ/đêm', example: 'KINN Capsule, ST Signature Bugis, Hotel 81 Premier' },
        { tier: 'Tiêu chuẩn (Khách sạn 4* gần trạm MRT)', range: '2.800.000 – 4.500.000 đ/đêm', example: 'Hotel Boss, Village Hotel Bugis, Lyf Funan Singapore' },
        { tier: 'Nghỉ dưỡng (Khách sạn 5* biểu tượng)', range: '7.500.000 – 18.000.000 đ/đêm', example: 'Marina Bay Sands, PARKROYAL COLLECTION Pickering, Shangri-La Sentosa' }
      ],
      transportCosts: [
        { item: 'Tàu điện MRT Sân bay Changi ↔ Trung tâm', price: '~40.000 đ (2,1 SGD)' },
        { item: 'Tàu MRT / Xe buýt nội đô mỗi chặng', price: '22.000 – 42.000 đ (1,2 – 2,2 SGD)' },
        { item: 'Grab 4 chỗ trong trung tâm (5–7km)', price: '230.000 – 380.000 đ (12 – 20 SGD)' },
        { item: 'Tổng chi phí đi lại MRT trọn 3 ngày', price: '~350.000 đ/người (~18 SGD)' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Cơm gà Hải Nam Tian Tian (Michelin Bib Gourmand)',
        priceRange: '115.000 – 155.000 đ/đĩa (6–8 SGD)',
        places: 'Maxwell Food Centre — Quầy #01-10 (ga MRT Maxwell, Chinatown)',
        note: 'Thịt gà luộc mềm mọng da bóng mịn, cơm nấu nước luộc gà thơm lừng ăn kèm sốt ớt tỏi gừng.'
      },
      {
        dish: 'Cháo ếch Singapore (Frog Porridge)',
        priceRange: '220.000 – 350.000 đ/người (12–18 SGD)',
        places: 'Geylang Lor 9 Fresh Frog Porridge (235 Geylang Rd) hoặc Eminent Frog Porridge',
        note: 'Thố ếch kho tiêu hành sền sệt cay thơm ăn cùng nồi cháo trắng dẻo nóng hổi.'
      },
      {
        dish: 'Cua sốt ớt (Chilli Crab) & Bánh bao chiên Mantou',
        priceRange: '900.000 – 1.400.000 đ/người (50–75 SGD)',
        places: 'JUMBO Seafood (Riverside Point, Clarke Quay) hoặc Mellben Seafood',
        note: 'Món quốc hồn quốc túy Singapore với sốt ớt trứng sánh đậm chấm bánh bao chiên vàng giòn.'
      },
      {
        dish: 'Bánh mì nướng Kaya & Trứng lòng đào (Kaya Toast)',
        priceRange: '110.000 – 130.000 đ/set (6–6,8 SGD)',
        places: 'Ya Kun Kaya Toast (nhiều chi nhánh tại Funan, VivoCity, Chinatown)',
        note: 'Bữa sáng chuẩn người bản địa: bánh mì nướng giòn kẹp mứt dừa lá dứa Kaya + bơ lạnh, chấm trứng gà lòng đào xì dầu & cà phê Kopi.'
      },
      {
        dish: 'Thịt xiên nướng Satay đêm ngoài trời',
        priceRange: '180.000 – 280.000 đ/người (10–15 SGD)',
        places: 'Satay Street — Lau Pa Sat (18 Raffles Quay, mở từ 19h00 mỗi tối)',
        note: 'Cả con phố giữa rừng cao ốc tài chính biến thành tiệc xiên nướng tôm, gà, bò chấm sốt đậu phộng thơm nức.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Gardens by the Bay (Cloud Forest, Flower Dome & Supertree Grove)',
        area: '18 Marina Gardens Dr (ga MRT Bayfront)',
        duration: '3,5 – 4 giờ',
        ticketText: '650.000 đ (2 nhà kính) / Supertree miễn phí',
        bestTime: '15:30 – 20:30 (xem show ánh sáng Garden Rhapsody lúc 19h45)',
        desc: 'Thác nước trong nhà cao 35m phủ đầy lan quý, cầu đi bộ trên mây và rừng Siêu Cây phát sáng kỳ ảo về đêm.'
      },
      {
        name: 'Jewel Changi Airport & Thác nước HSBC Rain Vortex',
        area: 'Nối liền Terminal 1–2–3 sân bay Changi',
        duration: '2 giờ',
        ticketText: 'Miễn phí khu thác nước (Canopy Park 8 SGD)',
        bestTime: '10:00 – 22:00 (show nhạc nước ánh sáng lúc 20h & 21h)',
        desc: 'Thác nước trong nhà cao nhất thế giới (40m) bao quanh bởi khu rừng nhiệt đới 5 tầng và đoàn tàu Skytrain chạy xuyên qua.'
      },
      {
        name: 'Đảo Sentosa & Universal Studios Singapore (USS)',
        area: 'Đảo Sentosa (từ ga MRT HarbourFront / VivoCity)',
        duration: '6 – 7 giờ (cả ngày)',
        ticketText: 'USS ~1.580.000 đ',
        bestTime: '09:45 xếp hàng vào cổng ngay khi mở 10:00',
        desc: 'Công viên chủ đề Hollywood với 7 phân khu, tàu lượn Battlestar Galactica, Transformers 3D và bãi biển Siloso.'
      },
      {
        name: 'Khu phố nghệ thuật Haji Lane & Chinatown',
        area: 'Ga MRT Bugis & Chinatown',
        duration: '2,5 giờ',
        ticketText: 'Miễn phí',
        bestTime: '09:30 – 11:30 hoặc 15:00 – 17:30',
        desc: 'Con hẻm rực rỡ tranh tường graffiti, tiệm thời trang indie, đền Sultan mái vòm vàng và chùa Răng Phật lộng lẫy.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Jewel Changi – Công viên Sư Tử Biển – Show ánh sáng Vịnh Marina',
        routeSummary: 'Jewel Changi → Bugis/Chinatown → Merlion Park → Marina Bay Sands → Lau Pa Sat',
        timeline: [
          { time: '10:00 – 12:00', activity: 'Check-in thác nước Jewel Changi & đi tàu MRT về trung tâm', detail: 'Chụp ảnh Rain Vortex từ tầng 2–3, gửi hành lý tại khách sạn khu Bugis/Chinatown.', cost: '~40.000 đ MRT' },
          { time: '12:30 – 14:00', activity: 'Ăn trưa Cơm gà Hải Nam Tian Tian tại Maxwell Food Centre', detail: 'Thử thêm nước mía chanh tươi (2,5 SGD) và ghé Chùa Răng Phật ngay đối diện.', cost: '~160.000 đ/người' },
          { time: '15:30 – 18:00', activity: 'Check-in Merlion Park, Nhà hát Trái Sầu Riêng & Cầu Helix', detail: 'Đi bộ dọc vịnh Marina ngắm toàn cảnh Marina Bay Sands tuyệt đẹp lúc nắng xế.', cost: 'Miễn phí' },
          { time: '19:45 – 20:45', activity: 'Xem 2 show ánh sáng miễn phí: Garden Rhapsody & Spectra', detail: '19h45 xem siêu cây phát sáng tại Supertree Grove, sau đó đi bộ 10 phút sang bờ sông Marina Bay xem show nhạc nước Spectra lúc 20h00/21h00.', cost: 'Miễn phí' },
          { time: '21:00 – 22:15', activity: 'Ăn tối thịt xiên Satay ngoài trời tại Lau Pa Sat', detail: 'Gọi combo 20–30 xiên gà, bò, tôm nướng cùng bia Tiger lạnh giữa trung tâm tài chính.', cost: '~260.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Đảo Sentosa – Universal Studios Singapore – Cháo ếch Geylang',
        routeSummary: 'Ya Kun Kaya → VivoCity → Universal Studios (Sentosa) → Geylang',
        timeline: [
          { time: '08:00 – 09:00', activity: 'Ăn sáng chuẩn bản địa tại Ya Kun Kaya Toast', detail: 'Thưởng thức bánh mì Kaya bơ trứng lòng đào và cà phê Kopi C.', cost: '~125.000 đ/người' },
          { time: '09:30 – 16:30', activity: 'Vui chơi trọn ngày tại Universal Studios Singapore (USS)', detail: 'Đi MRT tới HarbourFront, lên tầng 3 VivoCity bắt tàu Sentosa Express. Ưu tiên chơi Transformers, The Mummy và tàu lượn trước khi đông.', cost: '~1.650.000 đ/người' },
          { time: '17:00 – 18:30', activity: 'Dạo biển Siloso / Chơi xe trượt Skyline Luge Sentosa', detail: 'Hóng gió biển cuối ngày rồi quay về VivoCity.', cost: 'Miễn phí bãi biển' },
          { time: '19:30 – 21:30', activity: 'Ăn tối Cháo ếch Geylang Lor 9 hoặc Cua sốt ớt JUMBO', detail: 'Đi MRT tới ga Kallang thưởng thức cháo ếch nổi tiếng nhất Singapore.', cost: '~320.000 đ/người' }
        ]
      },
      {
        day: 3,
        title: 'Gardens by the Bay – Phố nghệ thuật Haji Lane – Mua sắm Orchard',
        routeSummary: 'Cloud Forest & Flower Dome → Haji Lane → Orchard Road → Sân bay Changi',
        timeline: [
          { time: '09:00 – 12:00', activity: 'Khám phá Cloud Forest & Flower Dome (Gardens by the Bay)', detail: 'Dạo cầu trên mây trong nhà kính mát lạnh 23°C và chụp ảnh vườn hoa bốn mùa.', cost: '650.000 đ/người' },
          { time: '12:30 – 14:30', activity: 'Dạo phố Haji Lane, Đền Sultan & ăn trưa Zam Zam Murtabak', detail: 'Check-in hẻm sắc màu cực chất ở Kampong Glam và ăn bánh Murtabak nhân bò/cừu nổi tiếng.', cost: '~180.000 đ/người' },
          { time: '15:00 – 17:30', activity: 'Mua sắm tại Đại lộ Orchard (ION Orchard / Charles & Keith)', detail: 'Mua túi giày Charles & Keith (rẻ hơn VN 30–40%) và bánh lá dứa Bengawan Solo làm quà tại sân bay.', cost: 'Tùy mua sắm' },
          { time: '18:30 – 21:00', activity: 'Ra sân bay Changi hoàn thuế eTRS & bay về Việt Nam', detail: 'Làm thủ tục tự động siêu nhanh tại Changi.', cost: '~40.000 đ MRT' }
        ]
      }
    ]
  },
  {
    id: 'bali',
    name: 'Bali – Nusa Penida',
    country: 'Indonesia',
    region: 'international',
    subRegion: 'Đông Nam Á',
    tagline: 'Hòn đảo chữa lành với villa hồ bơi vô cực Ubud, vách đá Nusa Penida và beach club Canggu',
    description: 'Bali mang sức hút khó cưỡng khi kết hợp văn hóa đền đài Hindu linh thiêng, những thửa ruộng bậc thang Ubud xanh rì, kỳ quan vách đá sống lưng khủng long ở Nusa Penida và hàng loạt beach club đẳng cấp thế giới — trong khi giá villa riêng và ẩm thực lại cực kỳ phải chăng.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
    gradient: 'linear-gradient(135deg, #047857 0%, #10b981 100%)',
    styles: ['beach', 'relax', 'adventure', 'culture'],
    budgetTier: 'mid',
    flightCostVND: 5200000,
    dailyCostVND: 1550000,
    minDays: 4,
    maxDays: 7,
    recommendedDays: 5,
    bestSeasons: ['summer', 'autumn'],
    bestMonths: [4, 5, 6, 7, 8, 9, 10],
    rainyOrCautionMonths: [1, 2, 12],
    companions: ['couple', 'friends', 'solo'],
    rating: 4.8,
    visaNote: 'Miễn visa 30 ngày cho công dân Việt Nam — Cần khai hải quan e-CD online & đóng phí du lịch Bali 150.000 IDR (~240k VNĐ) trên Love Bali',
    costSplit: { stay: 0.36, food: 0.24, transport: 0.18, activities: 0.22 },
    practicalGuide: {
      weatherSummary: 'Mùa khô đẹp nhất từ tháng 4 đến tháng 10 (24–31°C, nắng vàng, biển trong xanh, cực thuận lợi đi tàu ra đảo Nusa Penida). Tháng 12–2 là mùa mưa nhiệt đới, sóng biển lớn và hay kẹt xe.',
      airportAndArrival: 'Bay thẳng từ TP.HCM hoặc Hà Nội (Vietjet Air) đáp sân bay Ngurah Rai — Denpasar (DPS, mất 4–5 tiếng). Từ sân bay đi Ubud (38km, mất 1,5–2 tiếng do đường nhỏ hay kẹt): đặt xe riêng Klook/GrabCar ~350.000 – 450.000 đ/xe 4 chỗ.',
      localTransport: 'Bali KHÔNG có tàu điện. Cách đi lại thông minh và nhàn nhất là thuê ô tô 6 chỗ có tài xế bản địa trọn ngày 10 tiếng (~900.000 – 1.150.000 đ/xe chia cho cả nhóm — đã gồm xăng!). Di chuyển quãng ngắn ở Canggu/Ubud dùng GrabBike/Gojek cực rẻ.',
      currencyAndSim: '10.000 IDR ≈ 15.500 – 16.000 VNĐ (chia cho 1.000 rồi nhân 1,6). Đổi USD từ Việt Nam sang đổi IDR tại quầy chính hãng (BMC Money Changer / Central Kuta), TRÁNH các quầy nhỏ trong hẻm báo tỷ giá cao bất thường hay có trò ảo thuật rút bớt tiền! Ổ cắm 2 chấu tròn chuẩn châu Âu giống Việt Nam.',
      stayAreas: [
        {
          area: 'Thị trấn Ubud (Miền núi rừng trung tâm)',
          vibe: 'Villa hồ bơi vô cực nhìn ra rừng cọ & ruộng bậc thang, spa, yoga, gần đền nước thiêng Tirta Empul',
          priceRange: '900.000 – 2.800.000 đ/đêm (có villa riêng hồ bơi từ 1,5tr!)',
          bestFor: 'Cặp đôi, nghỉ dưỡng chữa lành, ở 2 đêm đầu'
        },
        {
          area: 'Khu biển Canggu – Seminyak',
          vibe: 'Thiên đường quán cà phê đẹp như tạp chí, beach club sôi động (Finns, Potato Head) và bãi lướt sóng',
          priceRange: '1.100.000 – 3.500.000 đ/đêm',
          bestFor: 'Nhóm bạn trẻ, tín đồ sống ảo & tiệc tùng hoàng hôn'
        },
        {
          area: 'Bán đảo Uluwatu (Nam Bali)',
          vibe: 'Vách đá dựng đứng nhìn ra Ấn Độ Dương, resort sang trọng & các bãi biển nước trong nhất đất liền Bali',
          priceRange: '1.800.000 – 7.000.000 đ/đêm',
          bestFor: 'Trăng mật, nghỉ dưỡng yên tĩnh đẳng cấp'
        }
      ],
      scamWarnings: [
        'Cảnh giác cao độ với "Bali Belly" (đau bụng do vi khuẩn nước): tuyệt đối KHÔNG uống nước máy, thậm chí nên dùng nước đóng chai để đánh răng; hạn chế uống đá ở quán vỉa hè nhỏ và mang sẵn men tiêu hóa.',
        'Đổi tiền mặt chỉ vào chuỗi chính thức có máy đếm tiền (BMC, Central Kuta) và đếm lại ngay trước mặt thu ngân, không đổi ở các sạp nhỏ treo bảng tỷ giá cao bất thường.',
        'Khỉ ở Rừng Khỉ Ubud và Đền Uluwatu cực kỳ tinh ranh chuyên giật kính mắt, điện thoại và bông tai — cất gọn mọi phụ kiện vào balo kéo khóa chặt trước khi bước vào.'
      ],
      packingChecklist: [
        'Thuốc tiêu hóa (Berberin, Smecta, men vi sinh) đề phòng "Bali Belly"',
        'Kem chống nắng Reef-safe, đồ bơi, dép đi biển & túi chống nước cho ngày đi Nusa Penida',
        'Giày thể thao nhẹ (leo bậc thang ở Kelingking Beach và các đền thác khá dốc)',
        'Xà rông/khăn choàng (các đền Hindu đều yêu cầu quấn sarong — thường có cho mượn tại cổng)'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Tour trọn gói đảo Nusa Penida 1 ngày (tàu cao tốc + xe riêng + ăn trưa)', priceVND: 980000, note: 'Tuyến Tây: Kelingking Beach, Broken Beach, Angel’s Billabong, Crystal Bay' },
        { name: 'Đền Uluwatu + Vé xem Điệu múa lửa Kecak hoàng hôn', priceVND: 320000, note: '50k IDR vé đền + 150k IDR vé múa Kecak (mua sớm từ 16h30 kẻo hết chỗ)' },
        { name: 'Ruộng bậc thang Tegalalang + Xích đu Bali Swing (Cretya / Alas Harum)', priceVND: 350000, note: '~220k IDR gồm vé vào cổng & chơi xích đu view ruộng bậc thang' },
        { name: 'Đền suối thiêng Tirta Empul (tắm thanh tẩy)', priceVND: 120000, note: '75k IDR vé vào cổng (thuê sarong tắm suối + tủ đồ thêm ~30k IDR)' },
        { name: 'Cổng Trời Đền Lempuyang (Gate of Heaven)', priceVND: 160000, note: '~100k IDR gồm xe trung chuyển (lưu ý xếp hàng chụp ảnh khá lâu 1,5–2h)' },
        { name: 'Beach Club Canggu / Seminyak (Finns / Potato Head)', priceVND: 0, note: 'Vào cổng miễn phí (chỉ cần gọi nước/đồ ăn hoặc đặt giường daybed có minimum spend)' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Boutique Homestay có hồ bơi)', range: '650.000 – 1.200.000 đ/đêm', example: 'KajaNe Yangloni, Pertiwi Bisma Ubud, Kos One Hostel Canggu' },
        { tier: 'Tiêu chuẩn (Villa hồ bơi riêng / Resort 4*)', range: '1.600.000 – 3.500.000 đ/đêm', example: 'Alaya Resort Ubud, Aksari Resort, Como Uma Canggu' },
        { tier: 'Nghỉ dưỡng (Resort 5* vách đá / rừng cọ)', range: '5.500.000 – 16.000.000 đ/đêm', example: 'Ayana Resort Bali (Rock Bar), Padma Resort Ubud, Six Senses Uluwatu' }
      ],
      transportCosts: [
        { item: 'Xe riêng 4–6 chỗ sân bay DPS ↔ Ubud', price: '380.000 – 450.000 đ/xe' },
        { item: 'Thuê ô tô có tài xế riêng trọn ngày (10 tiếng)', price: '950.000 – 1.150.000 đ/xe (đã gồm xăng)' },
        { item: 'Tàu cao tốc Sanur ↔ Đảo Nusa Penida (khứ hồi)', price: '420.000 – 500.000 đ/người' },
        { item: 'GrabBike / Gojek di chuyển ngắn ở Canggu/Seminyak', price: '25.000 – 60.000 đ/chuyến' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Sườn heo nướng BBQ trứ danh Bali',
        priceRange: '240.000 – 340.000 đ/tảng (150k–210k IDR)',
        places: 'Naughty Nuri’s Ubud (Jl. Raya Sanggingan) hoặc Wahaha Pork Ribs (Seminyak)',
        note: 'Tảng sườn khổng lồ ướp gia vị bản địa nướng than khói thơm lừng, mềm róc xương.'
      },
      {
        dish: 'Cơm heo quay Babi Guling & Vịt giòn Bebek Crispy',
        priceRange: '80.000 – 220.000 đ/suất',
        places: 'Babi Guling Ibu Oka (Ubud) & Bebek Tepi Sawah (view đồng lúa Ubud)',
        note: 'Thịt heo quay da giòn tan ăn cùng cơm trắng, rau củ lawar và tương ớt sambal matah thơm nồng.'
      },
      {
        dish: 'Cơm chiên Nasi Goreng & Mì xào Mie Goreng',
        priceRange: '55.000 – 110.000 đ/đĩa',
        places: 'Các quán Warung địa phương (Warung Biah Biah Ubud, Warung Varuna Canggu)',
        note: 'Món quốc dân Indonesia ăn kèm gà xiên satay, trứng ốp la và bánh phồng tôm.'
      },
      {
        dish: 'Smoothie Bowl nhiệt đới & Cà phê Brunch Canggu',
        priceRange: '130.000 – 220.000 đ/phần',
        places: 'Crate Cafe, Penny Lane hoặc Kynd Community (Seminyak/Canggu)',
        note: 'Bát sinh tố thanh long/xoài phủ hạt chia, dừa sấy, granola trang trí đẹp mắt chuẩn phong cách Bali.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Kelingking Beach (Sống lưng khủng long) — Nusa Penida',
        area: 'Đảo Nusa Penida (45 phút tàu cao tốc từ cảng Sanur)',
        duration: 'Trọn ngày (07:30 – 17:00)',
        ticketText: 'Tour trọn gói ~980.000 đ/người',
        bestTime: '09:30 – 12:00 (nắng đứng nước biển xanh ngọc bích rực rỡ nhất)',
        desc: 'Vách đá hình đầu khủng long T-Rex đâm thẳng ra làn nước xanh màu lam ngọc đẹp nhất Đông Nam Á.'
      },
      {
        name: 'Ruộng bậc thang Tegalalang & Cretya Ubud',
        area: 'Phía Bắc Ubud (25 phút từ trung tâm Ubud)',
        duration: '2,5 – 3 giờ',
        ticketText: '350.000 đ (gồm chơi Bali Swing)',
        bestTime: '08:00 – 10:30 (tránh nắng gắt & ít xếp hàng)',
        desc: 'Những tầng ruộng bậc thang xen giữa rặng dừa xanh mướt với tổ hợp hồ bơi 3 tầng Cretya và xích đu bay.'
      },
      {
        name: 'Đền vách đá Uluwatu & Múa lửa Kecak hoàng hôn',
        area: 'Mũi cực Nam Bali (Uluwatu)',
        duration: '3 giờ',
        ticketText: '320.000 đ (vé đền + múa lửa)',
        bestTime: '16:30 – 19:00',
        desc: 'Ngôi đền cổ trên vách đá cao 70m, thưởng thức vũ điệu đồng ca Kecak huyền bí giữa nền trời hoàng hôn rực lửa.'
      },
      {
        name: 'Đền nước thiêng Tirta Empul & Thác Kanto Lampo',
        area: 'Gianyar (cách Ubud 30 phút)',
        duration: '3 giờ',
        ticketText: '120.000 đ',
        bestTime: '08:30 – 11:30',
        desc: 'Trải nghiệm nghi lễ gột rửa thân tâm dưới 12 vòi suối thiêng hàng nghìn năm tuổi của người Bali.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Đáp Bali – Lên rừng xanh Ubud – Sườn nướng Naughty Nuri’s',
        routeSummary: 'Sân bay DPS → Thị trấn Ubud → Chợ nghệ thuật Ubud → Naughty Nuri’s',
        timeline: [
          { time: '12:30 – 14:30', activity: 'Nhập cảnh, mua eSIM & đi xe riêng lên Ubud', detail: 'Tài xế đón ngay cổng sân bay đưa thẳng về villa hồ bơi ở Ubud nghỉ ngơi.', cost: '~200.000 đ/người (xe chia nhóm)' },
          { time: '15:30 – 17:30', activity: 'Dạo Cung điện Ubud, Đền hoa sen Saraswati & Chợ Ubud', detail: 'Mua túi cói mây tre thủ công, tranh vẽ tay và thưởng thức kem dừa mát lạnh.', cost: 'Miễn phí' },
          { time: '18:30 – 20:30', activity: 'Ăn tối Sườn nướng BBQ Naughty Nuri’s & Massage Bali', detail: 'Thưởng thức sườn nướng trứ danh rồi đi spa massage tinh dầu 60 phút (~180k VNĐ).', cost: '~450.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Ruộng bậc thang Tegalalang – Bali Swing – Thanh tẩy Tirta Empul',
        routeSummary: 'Ubud → Tegalalang/Cretya → Tirta Empul → Thác Kanto Lampo → Bebek Tepi Sawah',
        timeline: [
          { time: '08:00 – 11:00', activity: 'Chơi Bali Swing & ngắm ruộng bậc thang tại Cretya / Alas Harum', detail: 'Đi sớm bằng xe thuê riêng có tài xế để chụp ảnh xích đu và tổ chim không phải đợi lâu.', cost: '~350.000 đ/người' },
          { time: '11:30 – 13:30', activity: 'Nghi lễ thanh tẩy tại Đền nước thiêng Tirta Empul', detail: 'Thuê sarong xanh bước xuống hồ suối mát lạnh cầu bình an theo hướng dẫn bản địa.', cost: '~160.000 đ/người' },
          { time: '14:00 – 15:30', activity: 'Ăn trưa Vịt giòn Bebek Tepi Sawah giữa cánh đồng lúa', detail: 'Thưởng thức vịt chiên giòn rụm chấm 3 loại sốt sambal truyền thống.', cost: '~220.000 đ/người' },
          { time: '16:00 – 17:30', activity: 'Chụp ảnh Thác Kanto Lampo & thử cà phê chồn Luwak', detail: 'Thác đá bậc thang tuyệt đẹp dễ tiếp cận, có thợ địa phương hỗ trợ chụp ảnh cực có tâm.', cost: '~80.000 đ/người' },
          { time: '19:00 – 21:00', activity: 'Ăn tối nhẹ tại trung tâm Ubud & nghỉ sớm chuẩn bị đi đảo', detail: 'Ngủ sớm để sáng mai xuất phát ra cảng Sanur.', cost: '~160.000 đ/người' }
        ]
      },
      {
        day: 3,
        title: 'Khám phá kỳ quan Đảo Nusa Penida – Di chuyển về biển Canggu',
        routeSummary: 'Cảng Sanur → Kelingking Beach → Broken Beach → Crystal Bay → Canggu',
        timeline: [
          { time: '07:00 – 09:00', activity: 'Đi tàu cao tốc từ cảng Sanur ra đảo Nusa Penida', detail: 'Xe đón từ Ubud ra cảng, lên tàu cao tốc 45 phút sang đảo (uống thuốc chống say nếu hay say sóng).', cost: '980.000 đ/người (tour trọn gói)' },
          { time: '09:30 – 12:30', activity: 'Check-in Kelingking Beach (Sống lưng khủng long) & Broken Beach', detail: 'Tài xế đảo đưa qua các điểm ngắm cảnh ngoạn mục nhất đảo Tây.', cost: 'Đã gồm trong tour' },
          { time: '12:30 – 15:30', activity: 'Ăn trưa trên đảo, thăm Angel’s Billabong & tắm biển Crystal Bay', detail: 'Lặn ống thở ngắm cá san hô hoặc nằm thư giãn dưới rặng dừa Crystal Bay.', cost: 'Đã gồm trong tour' },
          { time: '16:30 – 18:30', activity: 'Đi tàu về đất liền & nhận phòng khách sạn khu Canggu/Seminyak', detail: 'Tắm rửa, thay đồ đi ăn tối gần biển.', cost: '~150.000 đ xe về Canggu' },
          { time: '19:30 – 21:30', activity: 'Ăn tối Penny Lane Canggu / Hải sản nướng Jimbaran', detail: 'Tận hưởng không khí trẻ trung cực chill của khu biển Canggu.', cost: '~280.000 đ/người' }
        ]
      },
      {
        day: 4,
        title: 'Brunch Canggu – Đền Uluwatu – Điệu múa lửa Kecak & Beach Club',
        routeSummary: 'Canggu → Bãi biển Padang Padang → Đền Uluwatu → Finns / Potato Head',
        timeline: [
          { time: '09:00 – 11:00', activity: 'Ăn sáng Floating Breakfast / Smoothie Bowl tại Crate Cafe', detail: 'Ngủ nướng thư thả, nhâm nhi cà phê sáng và dạo các boutique thời trang ở Canggu.', cost: '~200.000 đ/người' },
          { time: '13:30 – 15:30', activity: 'Tắm biển Padang Padang & ngắm vách đá Suluban (Uluwatu)', detail: 'Bãi biển nhỏ nằm lọt thỏm giữa khe đá cực đẹp từng xuất hiện trong phim Eat Pray Love.', cost: '~30.000 đ/người' },
          { time: '16:30 – 19:00', activity: 'Thăm Đền Uluwatu & xem Múa lửa Kecak lúc mặt trời lặn', detail: 'Ngồi khán đài ngoài trời nhìn ra đại dương đỏ rực thưởng thức vở diễn sử thi Ramayana.', cost: '320.000 đ/người' },
          { time: '20:00 – 22:30', activity: 'Chill nhạc DJ & Cocktail tại Finns / Potato Head Beach Club', detail: 'Tận hưởng không khí beach club nổi tiếng nhất hành tinh bên tiếng sóng biển.', cost: '~350.000 đ/người' }
        ]
      },
      {
        day: 5,
        title: 'Mua quà Krisna Oleh-Oleh & Bay về Việt Nam',
        routeSummary: 'Canggu → Trung tâm đặc sản Krisna → Sân bay DPS',
        timeline: [
          { time: '09:30 – 11:30', activity: 'Mua sắm quà lưu niệm giá niêm yết tại Krisna Oleh-Oleh', detail: 'Siêu thị quà đặc sản lớn nhất Bali (gần sân bay): bánh pie sữa Pie Susu, cà phê Bali, tinh dầu massage, xà phòng thủ công — giá rẻ hơn chợ và không cần trả giá.', cost: 'Tùy mua sắm' },
          { time: '12:00 – 15:00', activity: 'Ra sân bay Ngurah Rai bay về Việt Nam', detail: 'Kết thúc 5 ngày chữa lành trọn vẹn tại Bali.', cost: '~180.000 đ/xe' }
        ]
      }
    ]
  },
  {
    id: 'taipei-jiufen',
    name: 'Đài Bắc – Cửu Phần',
    country: 'Đài Loan',
    region: 'international',
    subRegion: 'Đông Á',
    tagline: 'Thiên đường trà sữa chuẩn gốc, chợ đêm bất tận và làng cổ đèn lồng Cửu Phần trên mây',
    description: 'Đài Loan là điểm đến Đông Á cân bằng hoàn hảo: văn minh và sạch sẽ gần như Nhật Bản nhưng đồ ăn cực hợp khẩu vị người Việt và chi phí lại mềm hơn hẳn. Chỉ với thẻ EasyCard, bạn dễ dàng vi vu từ tháp Taipei 101, thả đèn trời Thập Phần, uống trà ở Cửu Phần đến oanh tạc hàng chục khu chợ đêm.',
    image: 'https://images.unsplash.com/photo-1470004914212-05527e49370b?auto=format&fit=crop&w=1000&q=80',
    gradient: 'linear-gradient(135deg, #c2410c 0%, #f97316 100%)',
    styles: ['food', 'culture', 'city', 'mountain'],
    budgetTier: 'mid',
    flightCostVND: 4600000,
    dailyCostVND: 1750000,
    minDays: 4,
    maxDays: 6,
    recommendedDays: 4,
    bestSeasons: ['spring', 'autumn', 'winter'],
    bestMonths: [2, 3, 4, 10, 11, 12],
    rainyOrCautionMonths: [7, 8, 9],
    companions: ['friends', 'couple', 'solo', 'family'],
    rating: 4.8,
    visaNote: 'Cần visa Đài Loan (lệ phí ~50 USD) — MIỄN PHÍ e-visa online 5 phút nếu có visa Mỹ, Canada, Úc, Anh, Schengen hoặc visa dán Nhật/Hàn còn hạn (hoặc hết hạn trong 10 năm với một số diện)',
    costSplit: { stay: 0.38, food: 0.28, transport: 0.17, activities: 0.17 },
    practicalGuide: {
      weatherSummary: 'Tháng 10–12 (16–24°C) khô ráo mát mẻ nhất năm; tháng 2–4 mùa hoa anh đào ở Dương Minh Sơn và Đạm Thủy (15–22°C). Tháng 7–9 nóng ẩm (33–36°C) và là mùa bão Thái Bình Dương.',
      airportAndArrival: 'Sân bay Quốc tế Đào Viên (TPE) cách trung tâm Đài Bắc 40km. Đi tàu tốc hành Taoyuan Airport MRT (tuyến Tím Express) thẳng tới Taipei Main Station chỉ mất 35 phút, giá 160 TWD (~125.000 đ).',
      localTransport: 'Mua thẻ EasyCard (100 TWD tiền thẻ + nạp sẵn 400–500 TWD) ngay tại quầy sân bay hoặc 7-Eleven — quẹt được mọi tuyến MRT Đài Bắc, xe buýt đi Cửu Phần (tuyến 965 từ Ximen/Beimen), tàu hỏa TRA và thanh toán tại cửa hàng tiện lợi.',
      currencyAndSim: '1 TWD (Đài tệ) ≈ 780 – 800 VNĐ. Rất nhiều hàng ăn chợ đêm chỉ nhận tiền mặt TWD (hoặc EasyCard). Ổ cắm 2 chấu dẹt chuẩn Mỹ/Nhật (Type A) — nên mang củ chuyển đổi nếu sạc của bạn là chân tròn to. Đừng quên đăng ký chương trình quay số trúng thưởng 5.000 TWD "Taiwan the Lucky Land" (nếu vẫn còn hiệu lực) trước khi bay!',
      stayAreas: [
        {
          area: 'Khu Tây Môn Đinh (Ximending — ga MRT Ximen)',
          vibe: 'Phố đi bộ sôi động nhất Đài Bắc, ngập tràn quán mì bò, trà sữa, mua sắm đêm và có xe buýt 965 chạy thẳng ra Cửu Phần',
          priceRange: '1.400.000 – 2.800.000 đ/đêm',
          bestFor: 'Nhóm bạn, cặp đôi, đi lần đầu cực tiện'
        },
        {
          area: 'Khu Ga Trung tâm Taipei Main Station',
          vibe: 'Nút giao tàu sân bay, tàu cao tốc HSR đi Đài Trung/Cao Hùng và 2 tuyến MRT chính',
          priceRange: '1.300.000 – 2.600.000 đ/đêm',
          bestFor: 'Gia đình, lịch trình có đi thêm Hồ Nhật Nguyệt / Đài Trung'
        },
        {
          area: 'Khu Xinyi (Gần Tháp Taipei 101)',
          vibe: 'Khu tài chính sang trọng bậc nhất, gần các trung tâm thương mại lớn & núi Tượng (Elephant Mountain)',
          priceRange: '2.800.000 – 6.500.000 đ/đêm',
          bestFor: 'Nghỉ dưỡng hiện đại, mua sắm hàng hiệu'
        }
      ],
      scamWarnings: [
        'Trên tàu MRT Đài Bắc tuyệt đối KHÔNG ăn uống, kể cả nhai kẹo cao su hay uống nước lọc — vi phạm bị phạt rất nặng (từ 1.500 – 7.500 TWD).',
        'Khi đi chợ đêm Sĩ Lâm (Shilin), tránh các sạp bán trái cây cắt sẵn không niêm yết giá rõ ràng vì rất dễ bị tính tới 400–600 TWD/túi; chỉ mua ở sạp có bảng giá cụ thể.',
        'Làng cổ Cửu Phần rất hay mưa phùn và đường bậc thang đá khá trơn, gió lớn — đừng dùng ô to trong hẻm chật, hãy mang áo mưa mỏng hoặc ô nhỏ gọn.'
      ],
      packingChecklist: [
        'Hộ chiếu + bản in Visa Đài Loan / giấy phép nhập cảnh điện tử TAC',
        'Đầu chuyển ổ cắm 2 chấu dẹt (Type A) & sạc dự phòng',
        'Ô gấp siêu nhẹ (Đài Bắc & Cửu Phần nổi tiếng hay có mưa bất chợt)',
        'Áo khoác gió mỏng nếu đi từ tháng 11 đến tháng 3'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Đài quan sát Tháp Taipei 101 (tầng 89)', priceVND: 470000, note: '600 TWD — Đặt online trước để chọn khung giờ hoàng hôn 17h00' },
        { name: 'Bảo tàng Cố Cung Đài Bắc (National Palace Museum)', priceVND: 275000, note: '350 TWD — Trưng bày cải thảo ngọc bích & báu vật hoàng cung' },
        { name: 'Thả đèn trời tại Phố cổ Thập Phần (Shifen)', priceVND: 160000, note: '200 – 250 TWD / 1 đèn 4 màu (cả nhóm 2–4 người viết chung 1 đèn)' },
        { name: 'Cáp treo Maokong Gondola (cabin đáy kính)', priceVND: 190000, note: '120 TWD/chiều — Ngắm toàn cảnh đồi trà và thành phố Đài Bắc' },
        { name: 'Tắm suối khoáng nóng Bắc Đầu (Beitou Public / Private Onsen)', priceVND: 450000, note: 'Bể công cộng chỉ 60 TWD; phòng tắm khoáng riêng 2 người từ ~900 TWD' },
        { name: 'Làng cổ Cửu Phần, Đài tưởng niệm Tưởng Giới Thạch & Chợ đêm', priceVND: 0, note: 'Miễn phí tham quan 100%' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Khách sạn mini / Hostel Ximen)', range: '1.000.000 – 1.600.000 đ/đêm', example: 'Meander Taipei, Cho Hotel Ximen, Finders Hotel' },
        { tier: 'Tiêu chuẩn (Khách sạn 3–4* ngay ga MRT)', range: '1.900.000 – 3.400.000 đ/đêm', example: 'Hotel Midtown Richardson, Caesar Metro, Just Sleep Ximending' },
        { tier: 'Nghỉ dưỡng (Khách sạn 5* Xinyi / Resort suối nóng Beitou)', range: '5.500.000 – 12.000.000 đ/đêm', example: 'Grand Hyatt Taipei, W Taipei, Radium Kagaya Beitou' }
      ],
      transportCosts: [
        { item: 'Tàu sân bay Airport MRT Express (TPE ↔ Taipei Main)', price: '~125.000 đ (160 TWD)' },
        { item: 'Xe buýt 965 (Ximen ↔ Làng cổ Cửu Phần)', price: '~72.000 đ/chiều (90 TWD — quẹt EasyCard)' },
        { item: 'Tour xe ghép 1 ngày Yehliu – Thập Phần – Cửu Phần (Klook)', price: '550.000 – 680.000 đ/người (rất nhàn!)' },
        { item: 'Tàu điện MRT nội đô Đài Bắc mỗi lượt', price: '16.000 – 35.000 đ (20–45 TWD)' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Tiểu Long Bao (Xiaolongbao) Din Tai Fung',
        priceRange: '280.000 – 450.000 đ/người (350–550 TWD)',
        places: 'Din Tai Fung — Tầng B1 Tháp Taipei 101 hoặc chi nhánh Xinsheng',
        note: 'Vỏ bánh 18 nếp gấp mỏng tang ngập súp thịt ngọt thanh, nhớ thử thêm cơm chiên sườn heo và gà say rượu.'
      },
      {
        dish: 'Mì bò hầm Đài Loan (Beef Noodle Soup)',
        priceRange: '140.000 – 220.000 đ/tô (180–280 TWD)',
        places: 'Yong Kang Beef Noodles (Số 17 Ngõ 31, Đường Jinshan South) hoặc Fuhong (Ximen)',
        note: 'Thịt bắp bò và gân bò hầm mềm rục trong nước dùng thảo mộc thơm nồng, sợi mì tươi dai ngon.'
      },
      {
        dish: 'Trà sữa trân châu đường đen chuẩn gốc',
        priceRange: '45.000 – 75.000 đ/ly (55–90 TWD)',
        places: 'Xing Fu Tang (Ximending), Chun Shui Tang (cha đẻ trà sữa) & 50 Lan',
        note: 'Trân châu nấu đường đen tươi ngay tại quầy dẻo thơm hòa cùng sữa tươi nguyên kem cực béo.'
      },
      {
        dish: 'Mì sợi Ay-Chung (Mì lòng heo) & Gà rán khổng lồ Hot-Star',
        priceRange: '55.000 – 85.000 đ/phần (65–100 TWD)',
        places: 'Ay-Chung Flour-Rice Noodle (Số 8-1 Emei St, Ximending)',
        note: 'Món ăn đứng đặc trưng nhất Tây Môn Đinh, súp cá bào đặc sánh thêm chút tỏi băm và ớt sa tế cay thơm.'
      },
      {
        dish: 'Bánh tiêu nướng lò đất (Pepper Bun) & Đậu phụ thối',
        priceRange: '50.000 – 70.000 đ/phần (60–85 TWD)',
        places: 'Fuzhou Ancestor Pepper Pie (ngay cổng Chợ đêm Raohe — Michelin Bib Gourmand)',
        note: 'Bánh nướng áp thành lò than vỏ giòn rụm, nhân thịt heo ướp tiêu đen hành lá mọng nước nóng bỏng tay.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Làng cổ Cửu Phần (Jiufen) & Thác – Phố cổ Thập Phần (Shifen)',
        area: 'Quận Thụy Phương, Tân Bắc (cách Đài Bắc 1 giờ xe)',
        duration: '7 – 8 giờ (cả ngày)',
        ticketText: 'Vào làng miễn phí (đèn trời 160k)',
        bestTime: '14:00 – 19:30 (ngắm Cửu Phần lên đèn đỏ rực lúc 17h30)',
        desc: 'Hàng trăm chiếc đèn lồng đỏ treo dọc bậc thang đá quanh nhà trà cổ A-Mei giống hệt khung cảnh phim Spirited Away.'
      },
      {
        name: 'Tháp Taipei 101 & Đường mòn Núi Tượng (Elephant Mountain)',
        area: 'Quận Xinyi (ga MRT Taipei 101 / Xiangshan)',
        duration: '3 giờ',
        ticketText: 'Đài quan sát 470k / Núi Tượng miễn phí',
        bestTime: '16:30 – 19:00',
        desc: 'Biểu tượng kiến trúc đốt tre cao 508m và góc leo bộ 20 phút lên Núi Tượng chụp trọn toàn cảnh tháp 101 lúc hoàng hôn.'
      },
      {
        name: 'Đài tưởng niệm Tưởng Giới Thạch & Công viên sáng tạo Huashan 1914',
        area: 'Ga MRT Chiang Kai-Shek Memorial Hall & Zhongxiao Xinsheng',
        duration: '2,5 – 3 giờ',
        ticketText: 'Miễn phí',
        bestTime: '09:00 – 11:30',
        desc: 'Quảng trường trắng uy nghiêm mái ngói xanh cùng tổ hợp nhà máy rượu cổ cải tạo thành không gian nghệ thuật & cà phê cực chất.'
      },
      {
        name: 'Khu suối nước nóng Bắc Đầu (Beitou) & Phố cổ Đạm Thủy (Tamsui)',
        area: 'Tuyến MRT Đỏ (ga Xinbeitou & Tamsui)',
        duration: '4 – 5 giờ',
        ticketText: 'Thung lũng Địa Nhiệt miễn phí / Tắm khoáng ~450k',
        bestTime: '13:30 – 18:30 (đón hoàng hôn bến tàu Tình Nhân Đạm Thủy)',
        desc: 'Thư viện gỗ xanh đẹp nhất thế giới, hồ nước nóng bốc khói nghi ngút và bến cảng cổ lãng mạn.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Chào Đài Bắc – Đài tưởng niệm Tưởng Giới Thạch – Tây Môn Đinh',
        routeSummary: 'Sân bay TPE → Taipei Main → Đài tưởng niệm → Phố cổ Vĩnh Khang → Ximending',
        timeline: [
          { time: '11:00 – 13:00', activity: 'Nhập cảnh, mua EasyCard & đi Airport MRT vào trung tâm', detail: 'Gửi đồ tại khách sạn khu Ximending, uống ngay ly trà sữa đường đen Xing Fu Tang đầu tiên.', cost: '~185.000 đ/người' },
          { time: '13:30 – 15:00', activity: 'Ăn trưa Mì bò Yong Kang nổi tiếng đường Vĩnh Khang', detail: 'Thử thêm bánh hành chiên (Tian Jin Flaky Scallion Pancake) và đá bào xoài Smoothie House ngay cùng con phố.', cost: '~230.000 đ/người' },
          { time: '15:30 – 17:30', activity: 'Tham quan Đài tưởng niệm Tưởng Giới Thạch & Chùa Long Sơn', detail: 'Chiêm ngưỡng cổng Tự Do tráng lệ và cầu bình an tại ngôi chùa cổ linh thiêng nhất Đài Bắc (MRT Longshan Temple).', cost: 'Miễn phí' },
          { time: '18:30 – 21:30', activity: 'Dạo phố đi bộ Tây Môn Đinh (Ximending)', detail: 'Ăn mì sợi Ay-Chung, gà rán Hot-Star, mua sắm giày sneaker và mỹ phẩm mặt nạ Đài Loan.', cost: '~220.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Công viên địa chất Dã Liễu – Thả đèn trời Thập Phần – Làng cổ Cửu Phần',
        routeSummary: 'Đài Bắc → Yehliu Geopark → Thác & Phố cổ Thập Phần → Cửu Phần lên đèn',
        timeline: [
          { time: '08:30 – 11:30', activity: 'Khởi hành đi Công viên địa chất Dã Liễu (Yehliu)', detail: 'Đặt tour xe ghép 1 ngày từ Taipei Main (~600k/người — tiết kiệm cực nhiều thời gian chờ xe buýt) ngắm tảng đá Đầu Nữ Hoàng.', cost: '~650.000 đ/người (xe + vé Yehliu)' },
          { time: '12:30 – 15:00', activity: 'Thác Thập Phần & Thả đèn trời trên đường ray cổ (Shifen)', detail: 'Viết điều ước lên đèn lồng 4 màu, chụp ảnh thả thiên đăng và ăn cánh gà nhồi cơm nướng thơm lừng.', cost: '~220.000 đ/người' },
          { time: '15:45 – 18:45', activity: 'Dạo Làng cổ Cửu Phần & Thưởng trà nhà cổ A-Mei', detail: 'Ăn chè khoai dẻo A-Gan-Yi ngắm biển, kem cuộn đậu phộng ngò rí và chụp ảnh Cửu Phần đỏ rực đèn lồng lúc chạng vạng.', cost: '~250.000 đ/người' },
          { time: '19:45 – 21:30', activity: 'Về Đài Bắc oanh tạc Chợ đêm Raohe', detail: 'Ăn bánh tiêu nướng lò đất Michelin, bò nướng lửa khò và trà bí đao mát lạnh.', cost: '~200.000 đ/người' }
        ]
      },
      {
        day: 3,
        title: 'Bảo tàng Cố Cung – Din Tai Fung Taipei 101 – Hoàng hôn Núi Tượng',
        routeSummary: 'Bảo tàng Cố Cung → Taipei 101 → Núi Tượng (Xiangshan) → Chợ đêm Sĩ Lâm',
        timeline: [
          { time: '09:00 – 11:30', activity: 'Tham quan Bảo tàng Cố Cung Đài Bắc', detail: 'Chiêm ngưỡng bộ sưu tập cổ vật hoàng gia Trung Hoa đồ sộ nhất thế giới (thuê audio guide tiếng Việt).', cost: '275.000 đ/người' },
          { time: '12:30 – 15:30', activity: 'Ăn trưa Tiểu Long Bao Din Tai Fung & lên đài quan sát Taipei 101', detail: 'Lấy số thứ tự Din Tai Fung sớm, sau đó đi thang máy siêu tốc 37 giây lên tầng 89 ngắm quả cầu giảm chấn khổng lồ.', cost: '~820.000 đ/người' },
          { time: '16:30 – 18:15', activity: 'Leo nhẹ Núi Tượng (Elephant Mountain) chụp ảnh Taipei 101', detail: 'Đi MRT 1 trạm tới Xiangshan, leo bậc thang 20 phút lên mỏm đá Six Boulders ngắm hoàng hôn & thành phố lên đèn.', cost: 'Miễn phí' },
          { time: '19:30 – 21:30', activity: 'Khám phá Chợ đêm Sĩ Lâm (Shilin Night Market)', detail: 'Khu chợ đêm lớn nhất Đài Bắc: thử trứng tráng hàu, xúc xích kẹp nếp và chơi game gắp thú.', cost: '~220.000 đ/người' }
        ]
      },
      {
        day: 4,
        title: 'Suối nước nóng Bắc Đầu – Hoàng hôn Đạm Thủy – Mua bánh dứa về nước',
        routeSummary: 'Beitou → Phố cổ Đạm Thủy → Mua bánh dứa SunnyHills → Sân bay TPE',
        timeline: [
          { time: '08:30 – 11:30', activity: 'Thư giãn tại Khu suối khoáng Bắc Đầu (Xinbeitou)', detail: 'Ghé Thư viện gỗ Bắc Đầu, Thung lũng Địa Nhiệt bốc khói xanh và ngâm chân/tắm khoáng nóng thư giãn.', cost: '~400.000 đ/người' },
          { time: '12:00 – 14:30', activity: 'Dạo Phố cổ Đạm Thủy (Tamsui) & ăn bánh bông lan Castella', detail: 'Đi tiếp tuyến MRT đỏ tới cuối tuyến, ăn trưa ven sông và thưởng thức bánh bông lan mềm mịn nướng tại lò.', cost: '~180.000 đ/người' },
          { time: '15:30 – 17:30', activity: 'Mua bánh dứa SunnyHills / Chia Te & trà Ô Long Alishan', detail: 'Mua hộp bánh dứa đặc sản nổi tiếng nhất Đài Loan trước khi đi Airport MRT ra sân bay bay về.', cost: 'Tùy mua sắm' }
        ]
      }
    ]
  },
  {
    id: 'truong-gia-gioi-phuong-hoang',
    name: 'Trương Gia Giới – Phượng Hoàng Cổ Trấn',
    country: 'Trung Quốc',
    region: 'international',
    subRegion: 'Đông Á (Hồ Nam)',
    tagline: 'Cột đá Avatar lơ lửng giữa mây trời, Thiên Môn Sơn 99 khúc cua và cổ trấn nghìn năm soi bóng sông Đà Giang',
    description: 'Tuyến du lịch thiên nhiên & cổ trang ngoạn mục bậc nhất Trung Quốc nằm tại tỉnh Hồ Nam. Bạn sẽ đi cáp treo dài nhất thế giới lên Cổng Trời Thiên Môn Sơn, lạc bước vào rừng cột đá sa thạch cảm hứng phim Avatar ở Vũ Lăng Nguyên và chìm đắm trong đêm đèn lồng huyền ảo ở Phượng Hoàng Cổ Trấn.',
    image: 'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?auto=format&fit=crop&w=1000&q=80',
    gradient: 'linear-gradient(135deg, #0f766e 0%, #334155 100%)',
    styles: ['mountain', 'culture', 'adventure', 'food'],
    budgetTier: 'mid',
    flightCostVND: 6500000,
    dailyCostVND: 1650000,
    minDays: 5,
    maxDays: 6,
    recommendedDays: 5,
    bestSeasons: ['spring', 'autumn'],
    bestMonths: [4, 5, 9, 10, 11],
    rainyOrCautionMonths: [1, 7, 8],
    companions: ['friends', 'couple', 'family'],
    rating: 4.8,
    visaNote: 'Cần xin Visa du lịch Trung Quốc diện L (tự túc ~45–60 USD + phí trung tâm CVASC, mất ~4–7 ngày làm việc; hoặc đi tour charter bay thẳng dùng visa đoàn cực nhanh)',
    costSplit: { stay: 0.32, food: 0.24, transport: 0.18, activities: 0.26 },
    practicalGuide: {
      weatherSummary: 'Tháng 4–5 (15–24°C) mây mù bảng lảng huyền ảo trên đỉnh núi, cây cối xanh mướt; tháng 9–11 (14–22°C) trời thu trong xanh ít mưa, lá chuyển sắc cực đẹp. Tránh tuần lễ Quốc khánh TQ (1–7/10) và 1–5/5 vì cực kỳ đông!',
      airportAndArrival: 'Bay thẳng charter hoặc nối chuyến (Quảng Châu/Thâm Quyến/Trường Sa) tới Sân bay Quốc tế Hà Hoa Trương Gia Giới (DYG — chỉ cách ga cáp treo Thiên Môn Sơn 6km, taxi ~25 CNY). Từ Trương Gia Giới đi tàu cao tốc thẳng tới ga Phượng Hoàng Cổ Trấn (Fenghuanggucheng) chỉ mất đúng 1 giờ (~80 CNY ~280.000 đ)!',
      localTransport: 'Tải sẵn Alipay & WeChat (liên kết thẻ Visa/Mastercard Việt Nam) — gần như mọi thứ từ tàu cao tốc, taxi Didi (có mini-app ngay trong Alipay), mua nước đến vé tham quan đều quét mã Alipay. Dùng bản đồ Amap (Gaode) hoặc Apple Maps (Google Maps bị lệch tọa độ và không có dữ liệu tàu xe ở TQ).',
      currencyAndSim: '1 Nhân dân tệ (CNY) ≈ 3.550 – 3.650 VNĐ. Bắt buộc mua eSIM quốc tế roaming (Holafly / Klook / Viettel Roaming) từ Việt Nam để tự động vượt tường lửa dùng bình thường Zalo, Facebook, Google mà không cần cài VPN! Ổ cắm 3 chấu chéo & 2 chấu dẹt.',
      stayAreas: [
        {
          area: 'Trung tâm TP. Trương Gia Giới (Gần Ga cáp treo Thiên Môn Sơn)',
          vibe: 'Đi bộ 5 phút tới trạm cáp treo Thiên Môn Sơn, nhiều quán ăn đêm & tiện bắt tàu cao tốc',
          priceRange: '700.000 – 1.500.000 đ/đêm',
          bestFor: 'Ở 1–2 đêm đầu tham quan Thiên Môn Sơn'
        },
        {
          area: 'Thị trấn Vũ Lăng Nguyên (Cổng Đông Công viên Quốc gia)',
          vibe: 'Sát cổng vào Công viên Rừng Quốc gia Trương Gia Giới (Avatar) và Đại Hiệp Cốc Cầu Kính',
          priceRange: '800.000 – 2.200.000 đ/đêm',
          bestFor: 'Ở 2 đêm khám phá công viên rừng không phải đi xe xa'
        },
        {
          area: 'Dọc sông Đà Giang — Phượng Hoàng Cổ Trấn',
          vibe: 'Khách sạn nhà sàn gỗ view thẳng cầu Hồng Kiều & dòng sông rực sáng đèn lồng (chọn đoạn hạ lưu Cầu Tuyết để ngủ yên tĩnh tránh tiếng bar)',
          priceRange: '850.000 – 2.000.000 đ/đêm',
          bestFor: 'Cặp đôi, chụp ảnh cổ trang Miêu tộc tuyệt đẹp'
        }
      ],
      scamWarnings: [
        'Đặt trước khung giờ cáp treo Thiên Môn Sơn (tuyến A: lên cáp treo, xuống xe buýt 99 khúc cua là đẹp nhất) ít nhất 3 ngày qua Trip.com hoặc WeChat vì hết vé rất nhanh.',
        'Trong Phượng Hoàng Cổ Trấn có hàng trăm tiệm cho thuê đồ cổ trang dân tộc Miêu (trang điểm + chụp ảnh từ 199–399 CNY) — hãy hỏi rõ gói đã bao gồm bao nhiêu ảnh chỉnh sửa và trả file gốc hay chưa trước khi chụp.',
        'Đồ ăn Hồ Nam nổi tiếng RẤT CAY và nhiều dầu ớt — nếu không ăn cay được hãy học câu "Bù yào là" (不要辣 — Không cay) hoặc "Wēi là" (微辣 — Cay rất nhẹ) trước khi gọi món!'
      ],
      packingChecklist: [
        'Hộ chiếu bản gốc (bắt buộc mang theo người 24/7 vì tất cả cổng soát vé & tàu cao tốc TQ đều quét hộ chiếu thay vé giấy!)',
        'Cài sẵn Alipay (đã xác thực hộ chiếu + liên kết thẻ Visa), WeChat, Trip.com & app dịch thuật Google/Papago',
        'eSIM roaming mua từ VN để vào Zalo/Facebook không bị chặn',
        'Giày thể thao chống trượt cực tốt (đi bộ 15.000–20.000 bước/ngày trên núi)'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Công viên Rừng Quốc gia Trương Gia Giới (vé 4 ngày + xe buýt sinh thái)', priceVND: 815000, note: '227 CNY — Đi được Viên Gia Giới (Avatar), Thiên Tử Sơn, Kim Tiên Khê' },
        { name: 'Thang máy Bách Long (Bailong Elevator — 1 chiều) + Cáp treo Thiên Tử Sơn', priceVND: 495000, note: 'Thang máy 65 CNY + Cáp treo 72 CNY (rất nên đi để tiết kiệm 3 tiếng leo núi)' },
        { name: 'Thiên Môn Sơn (Cáp treo dài nhất thế giới + Thang cuốn xuyên núi + Sàn kính)', priceVND: 990000, note: '278 CNY — Đã gồm cáp treo, xe buýt 99 khúc cua & Cổng Trời' },
        { name: 'Cầu Kính Đại Hiệp Cốc (Grand Canyon Glass Bridge — Tuyến B)', priceVND: 640000, note: '178 CNY — Cầu kính dài 430m treo lơ lửng trên vực sâu 300m' },
        { name: 'Phượng Hoàng Cổ Trấn & Phù Dung Trấn (thác nước giữa cổ trấn)', priceVND: 390000, note: 'Phượng Hoàng vào tự do (thuyền sông Đà Giang ~85 CNY); Phù Dung Trấn vé 108 CNY' },
        { name: 'Show diễn thực cảnh "Thiên Môn Hồ Tiên" hoặc "Rạng rỡ Tương Tây"', priceVND: 850000, note: '~238 CNY — Sân khấu ngoài trời ngay giữa thung lũng núi cực hoành tráng' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Khách sạn 3* sạch đẹp)', range: '550.000 – 950.000 đ/đêm', example: 'Yijiaqin Hotel, Fenghuang Riverview Inn' },
        { tier: 'Tiêu chuẩn (Khách sạn 4* trung tâm / view sông)', range: '1.100.000 – 2.200.000 đ/đêm', example: 'Hampton by Hilton Zhangjiajie, Pullman Wulingyuan, Sulv Lianhua' },
        { tier: 'Nghỉ dưỡng (Resort 5* giữa núi rừng)', range: '3.000.000 – 6.500.000 đ/đêm', example: 'Neodalle Zhangjiajie Wulingyuan, Zishan Manju Retreat' }
      ],
      transportCosts: [
        { item: 'Tàu cao tốc Trương Gia Giới Tây ↔ Phượng Hoàng Cổ Trấn (1h)', price: '~285.000 đ (80 CNY)' },
        { item: 'Tàu cao tốc Trương Gia Giới Tây ↔ Phù Dung Trấn (23 phút)', price: '~110.000 đ (30 CNY)' },
        { item: 'Taxi Didi TP. Trương Gia Giới ↔ Vũ Lăng Nguyên (32km)', price: '~350.000 đ/xe (~100 CNY)' },
        { item: 'Tàu Maglev / Xe trung chuyển từ ga cao tốc vào Phượng Hoàng Cổ Trấn', price: '~100.000 đ (28 CNY)' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Nồi hầm San Xia Guo (Tam Hạ Quách — Đặc sản số 1 Trương Gia Giới)',
        priceRange: '180.000 – 280.000 đ/người (50–80 CNY)',
        places: 'Hu Shifu San Xia Guo (Hồ Sư Phụ — trung tâm Trương Gia Giới)',
        note: 'Thịt xông khói Tương Tây, lòng bò và đậu phụ hầm nồi gang nóng hổi cay thơm cực hao cơm.'
      },
      {
        dish: 'Lẩu cá cay sông Đà Giang & Vịt hầm tiết gạo nếp',
        priceRange: '200.000 – 320.000 đ/người (55–90 CNY)',
        places: 'Nhà hàng Junzi Restaurant / Đại Sứ Quán Ẩm Thực bên bờ sông Phượng Hoàng',
        note: 'Cá suối tươi nấu nước dùng chua cay đặc trưng người Miêu, thơm nồng vị tía tô và ớt đỏ.'
      },
      {
        dish: 'Đậu phụ thối Trường Sa (đen giòn sốt tỏi ớt)',
        priceRange: '40.000 – 55.000 đ/hộp (12–15 CNY)',
        places: 'Các tiệm vỉa hè phố cổ Phượng Hoàng & phố đêm 72 Kỳ Lầu',
        note: 'Đậu phụ đen chiên giòn phồng rưới nước sốt tỏi ớt củ cải muối — thơm giòn gây nghiện không hề khó ăn.'
      },
      {
        dish: 'Trà sữa Chagee (Bá Vương Trà Cơ) & Sexy Tea (Trà Nhan Duyệt Sắc)',
        priceRange: '60.000 – 80.000 đ/ly (16–22 CNY)',
        places: 'Sexy Tea (độc quyền tỉnh Hồ Nam — có mặt ở mọi con phố Trương Gia Giới)',
        note: 'Trà ô long hoa nhài phủ kem tươi béo rắc hạt hồ đào giòn — đặc sản buộc phải uống khi tới Hồ Nam!'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Viên Gia Giới (Núi Avatar Hallelujah) & Thang máy Bách Long',
        area: 'Công viên Rừng Quốc gia Trương Gia Giới (Vũ Lăng Nguyên)',
        duration: '5 – 6 giờ',
        ticketText: 'Vé công viên 815k + thang máy/cáp 495k',
        bestTime: '07:30 – 15:00',
        desc: 'Đi thang máy kính ngoài trời cao nhất thế giới (326m) trong 88 giây lên đỉnh ngắm hàng nghìn trụ đá khổng lồ xuyên mây.'
      },
      {
        name: 'Thiên Môn Sơn — Cổng Trời & Sàn Kính Vách Đá',
        area: 'Trung tâm TP. Trương Gia Giới',
        duration: '4,5 – 5 giờ',
        ticketText: '990.000 đ/người',
        bestTime: '08:00 – 13:00',
        desc: 'Cáp treo dài 7,45km bay thẳng từ phố lên đỉnh núi 1.500m, đi bộ trên con đường kính treo vách đá và xuyên qua Động Thiên Môn 999 bậc.'
      },
      {
        name: 'Phượng Hoàng Cổ Trấn (Fenghuang Ancient Town)',
        area: 'Châu tự trị Tương Tây (1 tiếng tàu cao tốc từ Trương Gia Giới)',
        duration: '1 ngày 1 đêm',
        ticketText: 'Miễn phí vào phố cổ (thuyền 85 CNY)',
        bestTime: '06:30 sáng ngắm sương & 19:30 – 22:30 ngắm đèn lồng',
        desc: 'Cổ trấn 1.300 năm tuổi với nhà sàn Điếu Cước Lâu, cầu đá nhảy, cầu Hồng Kiều rực rỡ sắc màu hai bên dòng sông Đà Giang.'
      },
      {
        name: 'Phù Dung Trấn (Furong Ancient Town) — Cổ trấn trên thác nước',
        area: 'Nằm giữa tuyến tàu cao tốc Trương Gia Giới ↔ Phượng Hoàng',
        duration: '3 – 4 giờ',
        ticketText: '390.000 đ (108 CNY)',
        bestTime: '16:30 – 20:30 (lên đèn chiếu vào dòng thác cực kỳ choáng ngợp)',
        desc: 'Ngôi làng cổ người Thổ Gia treo vắt vẻo trên dòng thác 2 tầng đổ ầm ào ngay giữa lòng thị trấn.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Đáp Trương Gia Giới – 72 Kỳ Lầu rực sáng – Nồi hầm Tam Hạ Quách',
        routeSummary: 'Sân bay DYG → Trung tâm Trương Gia Giới → 72 Kỳ Lầu',
        timeline: [
          { time: '13:00 – 15:00', activity: 'Nhập cảnh & nhận phòng gần ga cáp treo Thiên Môn Sơn', detail: 'Kiểm tra kết nối Alipay và eSIM, uống ngay ly trà sữa Sexy Tea đặc sản Hồ Nam.', cost: '~75.000 đ/người' },
          { time: '17:30 – 19:00', activity: 'Ăn tối Tam Hạ Quách tại Hồ Sư Phụ', detail: 'Thưởng thức nồi hầm thịt xông khói Tương Tây trứ danh (nhớ dặn ít cay nếu không quen).', cost: '~230.000 đ/người' },
          { time: '19:30 – 21:30', activity: 'Check-in tòa nhà 72 Kỳ Lầu (72 Qilou) lộng lẫy về đêm', detail: 'Tòa nhà điếu cước lâu cao 109m được ví như "Cung điện Potala của người Thổ Gia", cực đẹp khi lên đèn.', cost: '~180.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Chinh phục Thiên Môn Sơn – Cổng Trời – Di chuyển sang Vũ Lăng Nguyên',
        routeSummary: 'Ga cáp treo → Sàn kính Quỷ Cốc → Cổng Trời 999 bậc → Vũ Lăng Nguyên',
        timeline: [
          { time: '08:00 – 12:30', activity: 'Đi cáp treo Tuyến A lên đỉnh Thiên Môn Sơn', detail: 'Đi bộ trên con đường kính vách đá Quỷ Cốc, thăm chùa Thiên Môn và xuống 7 tầng thang cuốn xuyên lòng núi ra Cổng Trời.', cost: '990.000 đ/người' },
          { time: '13:00 – 14:30', activity: 'Ăn trưa & bắt xe Didi 40 phút sang Thị trấn Vũ Lăng Nguyên', detail: 'Nhận phòng gần Cổng Đông Công viên Rừng Quốc gia.', cost: '~240.000 đ/người' },
          { time: '16:30 – 18:30', activity: 'Dạo phố đi bộ Khê Bố (Xibu Street) & ăn tối', detail: 'Thưởng thức đậu phụ thối Trường Sa, thịt xiên nướng và mì kéo tay.', cost: '~190.000 đ/người' },
          { time: '19:30 – 21:00', activity: 'Xem show diễn văn hóa "Rạng rỡ Tương Tây"', detail: 'Chương trình nghệ thuật dân tộc Miêu – Thổ Gia hoành tráng đạo diễn bởi Phùng Tiểu Cương.', cost: '~850.000 đ/người (tùy chọn)' }
        ]
      },
      {
        day: 3,
        title: 'Lạc vào thế giới Avatar — Viên Gia Giới & Thiên Tử Sơn',
        routeSummary: 'Cổng Đông → Thang máy Bách Long → Núi Avatar → Cầu Thiên Hạ Đệ Nhất → Cáp treo Thiên Tử Sơn',
        timeline: [
          { time: '07:30 – 09:00', activity: 'Vào Cổng Đông Công viên Rừng & đi Thang máy kính Bách Long', detail: 'Đi xe buýt sinh thái miễn phí trong công viên tới chân thang máy, bay thẳng lên đỉnh vách đá trong 88 giây.', cost: '1.310.000 đ/người (vé CV + thang + cáp)' },
          { time: '09:15 – 12:30', activity: 'Khám phá Viên Gia Giới (Núi Hallelujah Avatar) & Cầu Đá Tự Nhiên', detail: 'Dạo cung đường phẳng dễ đi ngắm hàng trăm cột đá vươn lên từ biển sương mù.', cost: 'Đã gồm vé' },
          { time: '12:30 – 14:00', activity: 'Ăn trưa trên núi (có KFC/nhà hàng nhanh) & đi xe buýt sang Thiên Tử Sơn', detail: 'Ngắm đỉnh Ngự Bút Phong và Tiên Nữ Dâng Hoa hùng vĩ nhất công viên.', cost: '~160.000 đ/người' },
          { time: '15:00 – 17:00', activity: 'Xuống núi bằng Cáp treo Thiên Tử Sơn & dạo Thập Lý Họa Lang', detail: 'Ngắm cảnh núi đá chạy dọc hai bên khe suối rồi về Vũ Lăng Nguyên nghỉ ngơi.', cost: 'Đã gồm vé' },
          { time: '19:00 – 20:30', activity: 'Ăn lẩu nấm rừng & massage chân phục hồi sức lực', detail: 'Ngâm chân thảo dược 60 phút (~120 CNY) cực kỳ thư giãn sau ngày đi bộ dài.', cost: '~350.000 đ/người' }
        ]
      },
      {
        day: 4,
        title: 'Cầu Kính Đại Hiệp Cốc – Phù Dung Trấn – Phượng Hoàng Cổ Trấn lên đèn',
        routeSummary: 'Cầu Kính Đại Hiệp Cốc → Tàu cao tốc → Phù Dung Trấn → Phượng Hoàng Cổ Trấn',
        timeline: [
          { time: '08:30 – 11:30', activity: 'Trải nghiệm Cầu Kính Đại Hiệp Cốc (Glass Bridge)', detail: 'Thử cảm giác mạnh bước trên mặt kính trong suốt cao 300m nhìn xuống hẻm núi xanh biếc.', cost: '640.000 đ/người' },
          { time: '13:00 – 15:00', activity: 'Lên tàu cao tốc đi Phù Dung Trấn (23 phút) & tham quan thác nước cổ trấn', detail: 'Đi bộ xuyên qua đường hầm phía sau dòng thác đổ ầm ào và ăn đậu phụ gạo nổi tiếng.', cost: '~550.000 đ/người (tàu + vé)' },
          { time: '17:30 – 18:30', activity: 'Tàu cao tốc 35 phút tới Phượng Hoàng Cổ Trấn', detail: 'Nhận phòng khách sạn view sông Đà Giang và thay trang phục đẹp.', cost: '~220.000 đ/người' },
          { time: '19:30 – 22:30', activity: 'Ngắm Phượng Hoàng Cổ Trấn rực sáng & ăn lẩu cá cay Đà Giang', detail: 'Dạo cầu Hồng Kiều, cầu Tuyết, cầu Đá Nhảy trong khung cảnh cổ trang lung linh đẹp nhất chuyến đi.', cost: '~280.000 đ/người' }
        ]
      },
      {
        day: 5,
        title: 'Sáng sớm sương mờ Phượng Hoàng – Chụp ảnh Miêu tộc – Về Việt Nam',
        routeSummary: 'Sông Đà Giang sáng sớm → Chụp ảnh cổ trang → Tàu cao tốc về Trương Gia Giới → Bay về',
        timeline: [
          { time: '06:30 – 08:30', activity: 'Dậy sớm ngắm Phượng Hoàng vắng người trong màn sương', detail: 'Thời điểm duy nhất chụp ảnh cầu Đá Nhảy không bị dính đám đông, ngồi thuyền gỗ lướt trên sông Đà Giang.', cost: '~300.000 đ/người (thuyền)' },
          { time: '09:00 – 11:30', activity: 'Thuê trang phục công chúa Miêu tộc chụp ảnh & ăn trưa', detail: 'Mua bánh gừng thủ công (giã bằng búa gỗ ngay trên phố) về làm quà.', cost: '~350.000 đ/người' },
          { time: '13:00 – 17:00', activity: 'Tàu cao tốc 1 giờ về lại Trương Gia Giới & ra sân bay DYG bay về Việt Nam', detail: 'Kết thúc chuyến du ngoạn Hồ Nam mãn nhãn.', cost: '~285.000 đ tàu' }
        ]
      }
    ]
  },
  {
    id: 'tokyo-kyoto',
    name: 'Tokyo – Núi Phú Sĩ – Kyoto',
    country: 'Nhật Bản',
    region: 'international',
    subRegion: 'Đông Á',
    tagline: 'Cung đường vàng: Đô thị neon Shinjuku, Núi Phú Sĩ tuyết trắng và cố đô Kyoto ngàn năm cổng Torii',
    description: 'Nhật Bản là giấc mơ của mọi tín đồ xê dịch: sự tương phản ngoạn mục giữa tàu siêu tốc Shinkansen, giao lộ Shibuya, khu công nghệ Akihabara với vẻ đẹp thanh tao của rừng trúc Arashiyama, đền nghìn cổng Fushimi Inari và nền ẩm thực tinh tế bậc nhất hành tinh.',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=80',
    gradient: 'linear-gradient(135deg, #be123c 0%, #fb7185 100%)',
    styles: ['culture', 'city', 'food', 'mountain'],
    budgetTier: 'luxury',
    flightCostVND: 9800000,
    dailyCostVND: 3100000,
    minDays: 5,
    maxDays: 10,
    recommendedDays: 6,
    bestSeasons: ['spring', 'autumn'],
    bestMonths: [3, 4, 5, 10, 11],
    rainyOrCautionMonths: [6, 7, 8],
    companions: ['couple', 'friends', 'solo', 'family'],
    rating: 4.9,
    visaNote: 'Cần xin Visa du lịch Nhật Bản qua đại lý ủy thác (lệ phí + dịch vụ ~1.000.000 – 1.500.000 đ, nộp trước 3–4 tuần; không cần chứng minh sổ tiết kiệm nếu chứng minh thu nhập/thuế tốt)',
    costSplit: { stay: 0.37, food: 0.25, transport: 0.22, activities: 0.16 },
    practicalGuide: {
      weatherSummary: 'Cuối tháng 3 – đầu tháng 4 (10–18°C) mùa hoa anh đào Sakura nở rộ; tháng 11 (8–17°C) mùa lá đỏ Momiji đẹp nhất năm. Tháng 6 mưa phùn Tsuyu; tháng 7–8 rất nóng ẩm (34–38°C). Núi Phú Sĩ nhìn rõ nhất vào mùa thu – đông – xuân (sáng sớm trước 10h!).',
      airportAndArrival: 'Bay thẳng từ Hà Nội/TP.HCM đáp Narita (NRT) hoặc Haneda (HND). Từ Narita về Ueno bằng tàu Keisei Skyliner mất 41 phút (~2.570 JPY ~430k) hoặc về Shinjuku bằng Narita Express N’EX (~3.250 JPY). Mẹo cực hay: đặt vé máy bay "đa chặng" (đến Tokyo, về từ Osaka KIX) để tiết kiệm ~2,3 triệu tiền tàu Shinkansen quay ngược lại Tokyo!',
      localTransport: 'Thêm trực tiếp thẻ Suica / PASMO ảo vào Apple Wallet (iPhone) và nạp tiền bằng thẻ Visa/Mastercard cực tiện, không cần xếp hàng mua thẻ vật lý! Chặng Tokyo → Kyoto đi tàu siêu tốc Shinkansen Nozomi mất 2h15p (~14.170 JPY ~2,35 triệu đ — chọn ghế E bên phải chiều đi để ngắm Núi Phú Sĩ!). Không cần mua JR Pass 7 ngày nếu chỉ đi 1 chiều Tokyo – Kyoto vì giá JR Pass đã tăng mạnh.',
      currencyAndSim: '100 JPY ≈ 16.500 – 17.000 VNĐ (tỷ giá Yên đang rất có lợi để mua sắm!). Mang khoảng 30% tiền mặt Yên cho đền chùa, quán ramen dùng máy bán vé tự động và chợ Nishiki. Ổ cắm 2 chấu dẹt chuẩn Type A. Mua sắm hóa đơn trên 5.500 JPY (~920k) được miễn thuế 10% ngay tại quầy khi xuất trình hộ chiếu.',
      stayAreas: [
        {
          area: 'Khu Shinjuku hoặc Ueno / Asakusa (Tokyo)',
          vibe: 'Shinjuku sầm uất nhất, có bến xe buýt thẳng đi Núi Phú Sĩ; Ueno/Asakusa yên hơn, giá phòng mềm hơn 25% và đi thẳng tàu sân bay Narita',
          priceRange: '2.000.000 – 4.200.000 đ/đêm',
          bestFor: 'Mọi đối tượng (Ueno cực hợp đi lần đầu & gia đình)'
        },
        {
          area: 'Khu Shijo Kawaramachi / Gion (Kyoto)',
          vibe: 'Trung tâm ẩm thực chợ Nishiki, phố đèn lồng Pontocho và dễ bắt tàu sang Arashiyama/Fushimi Inari',
          priceRange: '1.900.000 – 4.000.000 đ/đêm',
          bestFor: 'Cặp đôi, người yêu văn hóa truyền thống & ẩm thực'
        },
        {
          area: 'Khu Hồ Kawaguchiko (Chân Núi Phú Sĩ)',
          vibe: 'Nhà nghỉ Ryokan truyền thống ngủ chiếu tatami, tắm suối khoáng Onsen nhìn thẳng đỉnh Phú Sĩ phủ tuyết',
          priceRange: '3.000.000 – 8.500.000 đ/đêm (thường gồm 2 bữa ăn Kaiseki)',
          bestFor: 'Cặp đôi, trải nghiệm Onsen truyền thống 1 đêm'
        }
      ],
      scamWarnings: [
        'TUYỆT ĐỐI không đi theo các nhân viên mời chào ("touts") đứng vẫy khách vào quán bar/izakaya ở khu Kabukicho (Shinjuku) — rất dễ dính bẫy tính hóa đơn đồ uống cắt cổ hàng chục triệu Yên.',
        'Ở Nhật hầu như không có thùng rác công cộng ngoài đường — hãy mang theo túi nilon nhỏ trong balo để đựng vỏ đồ ăn, và không vừa đi bộ vừa ăn trên đường (ăn xong ngay cạnh quầy bán).',
        'Đặt vé Shibuya Sky và teamLab Planets trước ít nhất 3–4 tuần (Shibuya Sky khung giờ hoàng hôn 16h–18h thường hết sạch chỉ sau vài phút mở bán!).'
      ],
      packingChecklist: [
        'Hộ chiếu gốc mang theo bên mình mỗi ngày (bắt buộc theo luật Nhật & để mua sắm Tax-Free 10%)',
        'Giày chạy bộ/sneaker siêu nhẹ êm chân (đi bộ trung bình 18.000–22.000 bước/ngày!)',
        'Đầu chuyển ổ cắm 2 chấu dẹt (Type A) & ví nhỏ đựng tiền xu Yên',
        'Áo khoác xếp gọn (Uniqlo Heattech/Ultra Light Down có thể mua trực tiếp tại Nhật rẻ hơn VN rất nhiều)'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Bảo tàng ánh sáng teamLab Planets / Borderless Tokyo', priceVND: 700000, note: '~4.200 JPY — Cần đặt online trước 2–3 tuần' },
        { name: 'Đài quan sát Shibuya Sky (tầng thượng 360°)', priceVND: 430000, note: '~2.500 JPY — View đẹp nhất Tokyo, đặt trước đúng 4 tuần' },
        { name: 'Xe buýt khứ hồi Shinjuku ↔ Hồ Kawaguchiko (Núi Phú Sĩ)', priceVND: 740000, note: '~4.400 JPY khứ hồi (hoặc đi tàu Fuji Excursion 8.260 JPY khứ hồi)' },
        { name: 'Chùa Thanh Thủy Kiyomizu-dera & Chùa Vàng Kinkaku-ji (Kyoto)', priceVND: 170000, note: '500 JPY mỗi chùa (~1.000 JPY tổng 2 chùa)' },
        { name: 'Tokyo DisneySea / Universal Studios Japan (tùy chọn)', priceVND: 1550000, note: '~8.900 – 9.900 JPY tùy ngày cao điểm' },
        { name: 'Đền Senso-ji, Ngã tư Shibuya, Đền Fushimi Inari & Rừng trúc Arashiyama', priceVND: 0, note: 'Miễn phí tham quan 100%!' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Business Hotel APA / Toyoko Inn / Capsule)', range: '1.300.000 – 2.200.000 đ/đêm', example: 'APA Hotel Asakusa, Sotetsu Fresa Inn, Nine Hours Capsule' },
        { tier: 'Tiêu chuẩn (Khách sạn 3–4* phòng rộng hơn)', range: '2.600.000 – 4.500.000 đ/đêm', example: 'Hotel Gracery Shinjuku, Mitsui Garden Hotel, Cross Hotel Kyoto' },
        { tier: 'Nghỉ dưỡng (Ryokan Onsen / Khách sạn 5*)', range: '6.500.000 – 16.000.000 đ/đêm', example: 'Ubuya Ryokan Kawaguchiko, Park Hyatt, Ritz-Carlton Kyoto' }
      ],
      transportCosts: [
        { item: 'Tàu siêu tốc Shinkansen Tokyo → Kyoto (1 chiều)', price: '~2.380.000 đ (14.170 JPY)' },
        { item: 'Tàu sân bay Keisei Skyliner (Narita → Ueno)', price: '~430.000 đ (2.570 JPY)' },
        { item: 'Thẻ Tokyo Subway Ticket 72 giờ (không giới hạn Metro)', price: '~255.000 đ (1.500 JPY — siêu hời!)' },
        { item: 'Đi lại tàu/xe buýt nội đô Kyoto mỗi ngày', price: '~180.000 đ/ngày (~1.100 JPY)' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Ramen Tonkotsu & Mì chấm Tsukemen',
        priceRange: '170.000 – 250.000 đ/tô (1.000–1.500 JPY)',
        places: 'Ichiran Ramen (Shibuya/Shinjuku — ăn trong ô riêng), Fuunji (Shinjuku) hoặc Rokurinsha (Tokyo Station)',
        note: 'Nước dùng xương heo ninh hàng chục giờ béo đậm đà, thịt xá xíu mềm tan và trứng lòng đào ngâm tương.'
      },
      {
        dish: 'Sushi băng chuyền chất lượng cao & Hải sản chợ Tsukiji',
        priceRange: '300.000 – 650.000 đ/người (1.800–3.800 JPY)',
        places: 'Sushi Dai / Chợ ngoài Tsukiji (sáng sớm) hoặc chuỗi Nemuro Hanamaru / Sushiro',
        note: 'Cá ngừ bụng Otoro, cầu gai Uni, sò điệp Hokkaido tươi rói béo tan trên đầu lưỡi.'
      },
      {
        dish: 'Thịt bò Wagyu A5 nướng Yakiniku & Gyukatsu',
        priceRange: '420.000 – 950.000 đ/người (2.500–5.500 JPY)',
        places: 'Gyukatsu Motomura (Shinjuku/Shibuya — bò tẩm bột tự nướng trên đá nóng) hoặc Yakiniku Like',
        note: 'Vân mỡ cẩm thạch mềm tan trong miệng, ăn kèm cơm gạo Nhật dẻo thơm và muối wasabi tươi.'
      },
      {
        dish: 'Matcha Uji chuẩn gốc & Bánh truyền thống Kyoto',
        priceRange: '110.000 – 200.000 đ/phần (650–1.200 JPY)',
        places: 'Nakamura Tokichi (Ga Kyoto / Uji) hoặc Maccha House (Kawaramachi)',
        note: 'Kem matcha, tiramisu trà xanh và trà đánh tay chasen đắng nhẹ ngọt hậu cực kỳ tinh tế.'
      },
      {
        dish: 'Đồ ăn siêu ngon giá mềm tại Cửa hàng tiện lợi (Konbini)',
        priceRange: '70.000 – 130.000 đ/bữa (400–800 JPY)',
        places: '7-Eleven, Lawson, FamilyMart (có ở mọi ngã tư)',
        note: 'Sandwich trứng Tamago Sando, gà chiên Famichiki, cơm nắm Onigiri cá hồi và bánh pudding Jersey Milk.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Chùa Chureito & Hồ Kawaguchiko ngắm Núi Phú Sĩ',
        area: 'Tỉnh Yamanashi (2 giờ xe buýt từ Shinjuku)',
        duration: 'Trọn ngày (07:30 – 18:30)',
        ticketText: 'Miễn phí chùa & hồ (xe buýt khứ hồi 740k)',
        bestTime: '08:30 – 11:00 sáng (mây chưa che đỉnh núi)',
        desc: 'Góc chụp huyền thoại ngôi chùa 5 tầng đỏ rực phía trước ngọn núi Phú Sĩ phủ tuyết trắng hùng vĩ.'
      },
      {
        name: 'Đền nghìn cổng Torii Fushimi Inari & Phố cổ Ninenzaka (Kyoto)',
        area: 'Quận Fushimi & Higashiyama, Kyoto',
        duration: '4 – 5 giờ',
        ticketText: 'Fushimi Inari miễn phí / Kiyomizu-dera 85k',
        bestTime: '06:30 – 08:30 sáng (Fushimi Inari mở 24/7, đi sớm cực vắng!)',
        desc: 'Đường hầm hơn 10.000 cổng gỗ sơn son đỏ rực uốn lượn lên núi và những con phố lát đá cổ kính nhất nước Nhật.'
      },
      {
        name: 'Ngã tư Shibuya, Đền Meiji Jingu & Shinjuku về đêm',
        area: 'Trung tâm Tokyo (tuyến tàu tròn JR Yamanote)',
        duration: '5 giờ',
        ticketText: 'Miễn phí (Shibuya Sky 430k)',
        bestTime: '14:00 – 21:00',
        desc: 'Giao lộ đông nhất hành tinh, tượng chó Hachiko, biển quảng cáo mèo 3D khổng lồ và hẻm đồ nướng Omoide Yokocho.'
      },
      {
        name: 'Rừng trúc Arashiyama & Chùa Vàng Kinkaku-ji (Kyoto)',
        area: 'Phía Tây & Bắc Kyoto',
        duration: '4,5 giờ',
        ticketText: 'Rừng trúc miễn phí / Chùa Vàng 85k',
        bestTime: '07:30 – 11:30',
        desc: 'Con đường xuyên rừng trúc xanh cao vút xào xạc gió, cầu Togetsukyo và ngôi chùa dát vàng rực rỡ soi bóng mặt hồ.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Chào Tokyo – Đền cổ Asakusa – Ngã tư Shibuya & Shinjuku',
        routeSummary: 'Sân bay NRT/HND → Asakusa Senso-ji → Shibuya Crossing → Shinjuku',
        timeline: [
          { time: '10:30 – 12:30', activity: 'Nhập cảnh, kích hoạt Suica trên điện thoại & về khách sạn', detail: 'Đi tàu Skyliner/Monorail vào trung tâm gửi hành lý.', cost: '~430.000 đ tàu sân bay' },
          { time: '13:30 – 15:30', activity: 'Thăm Đền cổ Senso-ji (Asakusa) & phố ăn vặt Nakamise', detail: 'Chụp ảnh cổng đèn lồng Kaminarimon, ăn bánh melonpan nóng và kem matcha Suzukien 7 cấp độ.', cost: '~180.000 đ/người' },
          { time: '16:30 – 19:00', activity: 'Băng qua Ngã tư Shibuya & ngắm hoàng hôn từ Shibuya Sky', detail: 'Thăm tượng chó Hachiko, lên đài quan sát 360 độ ngắm biển ánh sáng Tokyo (nhớ đặt vé trước).', cost: '430.000 đ/người' },
          { time: '19:30 – 21:30', activity: 'Ăn tối Gyukatsu Motomura & dạo phố đèn neon Shinjuku', detail: 'Chụp ảnh mèo 3D khổng lồ ở ga Shinjuku và dạo hẻm đèn lồng Omoide Yokocho.', cost: '~380.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Hành trình săn Núi Phú Sĩ — Chùa Chureito & Hồ Kawaguchiko',
        routeSummary: 'Bến xe Shinjuku → Chùa Chureito → Làng cổ Oshino Hakkai → Hồ Kawaguchiko',
        timeline: [
          { time: '07:15 – 09:15', activity: 'Lên xe buýt cao tốc từ Busta Shinjuku đi Kawaguchiko', detail: 'Đặt vé trước trên highwaybus.com, nhớ kiểm tra web live camera chọn ngày trời nắng trong nhất trong chuyến đi!', cost: '740.000 đ khứ hồi' },
          { time: '09:45 – 11:30', activity: 'Leo 398 bậc lên Chùa Chureito (Arakurayama Sengen)', detail: 'Chụp bức ảnh biểu tượng nước Nhật với núi Phú Sĩ và chùa 5 tầng đỏ rực.', cost: 'Miễn phí' },
          { time: '12:00 – 14:30', activity: 'Ăn mì Hoto Fudo & thăm Làng cổ Oshino Hakkai', detail: 'Thưởng thức món mì sợi to hầm bí đỏ đặc sản Phú Sĩ và ngắm 8 hồ nước tuyết tan trong vắt.', cost: '~280.000 đ/người' },
          { time: '15:00 – 17:00', activity: 'Công viên Oishi bên Hồ Kawaguchiko & check-in Lawson view Phú Sĩ', detail: 'Ăn kem việt quất/oải hương ngắm mặt hồ phẳng lặng rồi lên xe buýt về lại Tokyo lúc tối.', cost: '~150.000 đ/người' }
        ]
      },
      {
        day: 3,
        title: 'Chợ cá Tsukiji – teamLab Planets – Mua sắm Ginza/Akihabara',
        routeSummary: 'Chợ Tsukiji → teamLab Planets → Ginza Uniqlo Flagship → Akihabara',
        timeline: [
          { time: '08:00 – 10:00', activity: 'Ăn sáng hải sản tươi tại Chợ ngoài Tsukiji', detail: 'Thử cơm hải sản Kaisendon, xiên bò Wagyu nướng, trứng cuộn Tamagoyaki nóng hổi.', cost: '~400.000 đ/người' },
          { time: '10:30 – 13:00', activity: 'Trải nghiệm nghệ thuật ánh sáng teamLab Planets (Toyosu)', detail: 'Đi chân trần lội qua dòng nước ánh sáng và căn phòng hoa lan lơ lửng cực kỳ choáng ngợp.', cost: '700.000 đ/người' },
          { time: '14:00 – 17:30', activity: 'Mua sắm Ginza (Uniqlo 12 tầng, GU, Onitsuka Tiger)', detail: 'Nhớ mang hộ chiếu để được hoàn thuế 10% trực tiếp tại quầy.', cost: 'Tùy mua sắm' },
          { time: '18:30 – 21:00', activity: 'Khám phá thế giới Anime/Game Akihabara & ăn Ichiran Ramen', detail: 'Dạo các tòa nhà figure, gachapon và ăn tô ramen tonkotsu đậm đà.', cost: '~250.000 đ/người' }
        ]
      },
      {
        day: 4,
        title: 'Tàu siêu tốc Shinkansen tới Kyoto – Chùa Thanh Thủy – Phố cổ Gion',
        routeSummary: 'Ga Tokyo → Shinkansen (2h15p) → Kiyomizu-dera → Ninenzaka → Gion & Pontocho',
        timeline: [
          { time: '08:30 – 11:00', activity: 'Đi tàu Shinkansen Nozomi từ Tokyo tới Kyoto (mua hộp cơm Ekiben)', detail: 'Ngồi ghế bên phải (ghế E) ngắm Núi Phú Sĩ lướt qua cửa sổ ở vận tốc 285km/h.', cost: '2.380.000 đ/người' },
          { time: '12:00 – 13:30', activity: 'Ăn trưa Chợ ẩm thực Nishiki ("Nhà bếp của Kyoto")', detail: 'Gửi đồ tại khách sạn, ăn bạch tuộc nhồi trứng cút, xiên bò Kobe và trà xanh matcha.', cost: '~280.000 đ/người' },
          { time: '14:30 – 17:30', activity: 'Chùa Thanh Thủy (Kiyomizu-dera) & dạo phố cổ Sannenzaka – Ninenzaka', detail: 'Thuê Kimono dạo qua những dãy nhà gỗ cổ kính và ngắm chùa Yasaka 5 tầng lúc hoàng hôn.', cost: '~150.000 đ/người' },
          { time: '18:30 – 21:00', activity: 'Dạo phố Geisha Gion & ăn tối hẻm đèn lồng Pontocho ven sông Kamo', detail: 'Thưởng thức lẩu Shabu-shabu hoặc đồ nướng Yakitori trong không gian cổ điển.', cost: '~480.000 đ/người' }
        ]
      },
      {
        day: 5,
        title: 'Đền nghìn cổng Fushimi Inari – Rừng trúc Arashiyama – Chùa Vàng',
        routeSummary: 'Fushimi Inari (sáng sớm) → Rừng trúc Arashiyama → Chùa Vàng Kinkaku-ji',
        timeline: [
          { time: '07:00 – 09:00', activity: 'Đi sớm Đền Fushimi Inari xuyên qua 10.000 cổng Torii đỏ', detail: 'Đi sớm tránh đoàn du lịch, leo tới lưng chừng ngã tư Yotsutsuji ngắm toàn cảnh cố đô Kyoto.', cost: 'Miễn phí' },
          { time: '10:00 – 13:00', activity: 'Tản bộ Rừng trúc Arashiyama, Cầu Togetsukyo & Cà phê % Arabica', detail: 'Uống ly latte nổi tiếng bên sông Katsura, ăn trưa mì Soba đậu phụ nóng.', cost: '~320.000 đ/người' },
          { time: '14:00 – 16:30', activity: 'Chiêm ngưỡng Chùa Vàng Kinkaku-ji rực rỡ trong nắng chiều', detail: 'Bức tranh sống động nhất Kyoto với hai tầng chùa dát vàng lá nguyên chất phản chiếu xuống hồ Gương.', cost: '85.000 đ/người' },
          { time: '18:00 – 20:30', activity: 'Thưởng thức bò Wagyu Yakiniku & tráng miệng Matcha Nakamura Tokichi', detail: 'Bữa tối chia tay Kyoto đáng nhớ.', cost: '~680.000 đ/người' }
        ]
      },
      {
        day: 6,
        title: 'Mua sắm miễn thuế Don Quijote & Ra sân bay về Việt Nam',
        routeSummary: 'Kyoto → Don Quijote / Kyoto Station → Sân bay Kansai (KIX) về VN',
        timeline: [
          { time: '09:00 – 11:30', activity: 'Săn mỹ phẩm, thuốc bổ & bánh KitKat Nhật tại Don Quijote', detail: 'Đừng quên mua bánh quy matcha Malebranche hoặc bánh chuối Tokyo Banana tại sân bay.', cost: 'Tùy mua sắm' },
          { time: '12:30 – 16:00', activity: 'Đi tàu Haruka Express thẳng từ Ga Kyoto ra sân bay Kansai (75 phút)', detail: 'Làm thủ tục bay thẳng về Việt Nam.', cost: '~380.000 đ tàu Haruka' }
        ]
      }
    ]
  },
  {
    id: 'seoul-jeju',
    name: 'Seoul – Đảo Jeju',
    country: 'Hàn Quốc',
    region: 'international',
    subRegion: 'Đông Á',
    tagline: 'Kinh đô thời trang, K-food hấp dẫn ở Seoul kết hợp đảo núi lửa Jeju lãng mạn như phim',
    description: 'Hành trình 2 sắc thái hoàn hảo tại xứ sở Kim Chi: hòa mình vào nhịp sống trẻ trung, mua sắm mỹ phẩm Olive Young, mặc Hanbok dạo cung điện cổ ở Seoul, rồi bay 1 giờ ra đảo Jeju tận hưởng biển xanh biếc, đồi trà xanh O’sulloc và thịt heo đen nướng trứ danh.',
    image: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1000&q=80',
    gradient: 'linear-gradient(135deg, #4338ca 0%, #818cf8 100%)',
    styles: ['city', 'food', 'culture', 'relax'],
    budgetTier: 'mid',
    flightCostVND: 7500000,
    dailyCostVND: 2250000,
    minDays: 4,
    maxDays: 7,
    recommendedDays: 5,
    bestSeasons: ['spring', 'autumn'],
    bestMonths: [3, 4, 5, 9, 10, 11],
    rainyOrCautionMonths: [1, 7, 8],
    companions: ['friends', 'couple', 'family', 'solo'],
    rating: 4.8,
    visaNote: 'Cần xin Visa du lịch Hàn Quốc C-3-9 qua KVAC (lệ phí ~1.200.000 đ, xét 10–14 ngày làm việc; hộ khẩu/tạm trú HN, ĐN, TP.HCM có thể xin visa 5 năm). Riêng bay thẳng quốc tế tới đảo Jeju được miễn visa!',
    costSplit: { stay: 0.35, food: 0.27, transport: 0.18, activities: 0.2 },
    practicalGuide: {
      weatherSummary: 'Tháng 4 (10–20°C) mùa hoa anh đào & hoa cải vàng Jeju rực rỡ nhất; tháng 10–11 (8–19°C) mùa lá vàng ngân hạnh & cỏ hồng Muhly. Tháng 1 cực lạnh (-10°C đến 2°C, có tuyết); tháng 7–8 mùa mưa gió mùa (Jangma).',
      airportAndArrival: 'Bay thẳng đáp sân bay Incheon (ICN). Đi tàu AREX Express thẳng tới Seoul Station mất 43 phút (11.000 KRW ~205k) hoặc xe buýt sân bay Airport Limousine (17.000 KRW ~315k) trả thẳng về Myeongdong/Hongdae khỏi phải xách vali leo cầu thang tàu điện! Bay nội địa đi Jeju từ sân bay Gimpo (GMP — đi tàu AREX 20 phút từ Seoul): vé khứ hồi chỉ ~1,4 – 2,2 triệu đ.',
      localTransport: 'BẮT BUỘC tải app Naver Map hoặc KakaoMap (Google Maps KHÔNG chỉ đường đi bộ/ô tô được tại Hàn Quốc do luật an ninh!). Dùng thẻ WOWPASS (vừa là thẻ thanh toán + thẻ tàu T-Money + đổi tiền tại máy tự động) hoặc thẻ Climate Card đi tàu/xe buýt Seoul không giới hạn (3 ngày 10.000 KRW). Ở Jeju nên thuê xe taxi trọn ngày có tài xế nói tiếng Anh (~180.000 – 220.000 KRW/ngày chia nhóm) hoặc đi xe buýt du lịch.',
      currencyAndSim: '1.000 KRW ≈ 18.200 – 18.800 VNĐ. 99% hàng quán (kể cả quán cà phê nhỏ & taxi) nhận thẻ Visa/Mastercard/WOWPASS; chỉ cần tiền mặt Won đi chợ đêm Myeongdong & chợ Gwangjang (đổi USD tại các tiệm đổi tiền trước Đại sứ quán Trung Quốc ở Myeongdong tỷ giá tốt nhất!). Ổ cắm 2 chấu tròn chuẩn châu Âu giống Việt Nam.',
      stayAreas: [
        {
          area: 'Khu Myeongdong (Trung tâm Seoul)',
          vibe: 'Thiên đường mua sắm Olive Young, ẩm thực chợ đêm, xe buýt sân bay chạy thẳng tới cửa, gần cung điện & tháp Namsan',
          priceRange: '1.800.000 – 3.600.000 đ/đêm',
          bestFor: 'Khách đi lần đầu, gia đình, tín đồ mỹ phẩm'
        },
        {
          area: 'Khu Hongdae (Ga Hongik Univ.)',
          vibe: 'Trẻ trung sôi động nhất Seoul, tàu sân bay AREX dừng thẳng không cần đổi tuyến, thời trang & quán nướng mở thâu đêm',
          priceRange: '1.400.000 – 2.800.000 đ/đêm',
          bestFor: 'Nhóm bạn trẻ, cặp đôi, người thích không khí năng động'
        },
        {
          area: 'Khu Aewol / Biển Woljeongri hoặc TP. Jeju (Đảo Jeju)',
          vibe: 'Aewol nổi tiếng với dãy quán cà phê view biển hoàng hôn cực lãng mạn; TP. Jeju gần sân bay & chợ Dongmun tiện di chuyển',
          priceRange: '1.200.000 – 2.800.000 đ/đêm',
          bestFor: 'Ở 2 đêm khám phá Đông & Tây đảo Jeju'
        }
      ],
      scamWarnings: [
        'Không bắt taxi màu đen ("Deluxe/Mobeom Taxi") nếu muốn tiết kiệm vì giá cước cao gần gấp đôi taxi thường (màu cam/bạc/trắng); tốt nhất gọi taxi qua app Kakao T hoặc Uber.',
        'Đừng bắt chuyện với người lạ mặc đồ lịch sự tiếp cận ở Hongdae/Myeongdong mời "trải nghiệm văn hóa truyền thống Hàn Quốc miễn phí" — đây là chiêu lôi kéo của các nhóm truyền giáo cực đoan.',
        'Muốn tự lái ô tô ở Jeju bắt buộc phải có Bằng lái Quốc tế theo Công ước Geneva 1949 (bằng IDP của Việt Nam theo Công ước Vienna 1968 KHÔNG được công nhận tại Hàn Quốc!) — hãy thuê xe có tài xế hoặc đi tour ngày.'
      ],
      packingChecklist: [
        'Cài sẵn Naver Map, Papago (dịch tiếng Hàn cực chuẩn bằng camera), Kakao T trước khi bay',
        'Hộ chiếu bản gốc mang theo khi mua sắm (hóa đơn từ 15.000 KRW tại Olive Young/TTTM được hoàn thuế ngay tại quầy!)',
        'Giày thể thao êm chân vì Seoul có nhiều dốc (làng Bukchon, Namsan)',
        'Áo khoác gió chống gió biển khi ra đảo Jeju (Jeju nổi tiếng "nhiều gió, nhiều đá")'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Thuê Hanbok (4 tiếng) + Miễn phí vào Cung điện Gyeongbokgung', priceVND: 350000, note: '~18.000 – 25.000 KRW thuê Hanbok (mặc Hanbok được MIỄN PHÍ vé vào cung 3.000 KRW!)' },
        { name: 'Tháp N Seoul Tower (Cáp treo khứ hồi + Đài quan sát)', priceVND: 480000, note: '~26.000 KRW combo cáp treo + đài quan sát' },
        { name: 'Đỉnh núi lửa Seongsan Ilchulbong (Jeju)', priceVND: 95000, note: '5.000 KRW — Di sản thiên nhiên UNESCO' },
        { name: 'Công viên giải trí Lotte World / Everland (tùy chọn)', priceVND: 980000, note: '~52.000 KRW (đặt online Klook rẻ hơn mua tại cổng)' },
        { name: 'Bảo tàng ánh sáng Arte Museum Jeju', priceVND: 320000, note: '17.000 KRW — Triển lãm nghệ thuật đa giác quan tuyệt đẹp' },
        { name: 'Làng cổ Bukchon Hanok, Khu Seongsu-dong & Bảo tàng trà O’sulloc', priceVND: 0, note: 'Miễn phí tham quan 100%' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Guesthouse / Khách sạn 2–3* Hongdae)', range: '1.000.000 – 1.700.000 đ/đêm', example: 'L7 Hongdae mini, Hotelette, Jeju Ramada City' },
        { tier: 'Tiêu chuẩn (Khách sạn 4* Myeongdong / Hongdae)', range: '2.200.000 – 3.800.000 đ/đêm', example: 'Nine Tree Premier Myeongdong, RYSE Hongdae, Shilla Stay Jeju' },
        { tier: 'Nghỉ dưỡng (Khách sạn 5* Seoul / Resort biển Jeju)', range: '5.500.000 – 13.000.000 đ/đêm', example: 'Signiel Seoul, Lotte Hotel, Grand Hyatt Jeju / Parnas Hotel Jeju' }
      ],
      transportCosts: [
        { item: 'Tàu AREX Express (Sân bay Incheon ↔ Seoul Station)', price: '~205.000 đ (11.000 KRW)' },
        { item: 'Bay nội địa Seoul (Gimpo) ↔ Đảo Jeju (khứ hồi)', price: '1.500.000 – 2.200.000 đ/người' },
        { item: 'Thẻ tàu điện Climate Card Seoul (3 ngày không giới hạn)', price: '~185.000 đ (10.000 KRW)' },
        { item: 'Thuê taxi có tài xế trọn ngày khám phá đảo Jeju (8h)', price: '~3.400.000 đ/xe (~185.000 KRW chia 2–4 người)' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Thịt ba chỉ nướng BBQ & Thịt heo đen Jeju (Heukdwaeji)',
        priceRange: '320.000 – 550.000 đ/người (18.000–30.000 KRW)',
        places: 'Maple Tree House (Itaewon/Myeongdong), Donsadon hoặc Sukseongdo (thịt heo đen ngon nhất Jeju)',
        note: 'Thịt heo đen cắt dày nướng than củi thơm lừng, chấm sốt cá cơm nóng Meljeot mặn béo cực đỉnh.'
      },
      {
        dish: 'Gà hầm sâm (Samgyetang) & Mì Kalguksu',
        priceRange: '220.000 – 380.000 đ/phần (12.000–20.000 KRW)',
        places: 'Tosokchon Samgyetang (gần Cung Gyeongbokgung) & Myeongdong Kyoja (Michelin Bib Gourmand)',
        note: 'Gà tơ nhồi gạo nếp, nhân sâm, táo đỏ hầm ngọt thanh bổ dưỡng.'
      },
      {
        dish: 'Ẩm thực Chợ truyền thống Gwangjang (Bánh xèo Bindaetteok, Gimbap, Bò sống Yukhoe)',
        priceRange: '150.000 – 280.000 đ/người (8.000–15.000 KRW)',
        places: 'Chợ Gwangjang (ga Jongno 5-ga, Seoul)',
        note: 'Quầy mì cắt dao Netflix nổi tiếng, bánh đậu xanh chiên giòn và gimbap ma túy chấm sốt mù tạt.'
      },
      {
        dish: 'Gà rán sốt & Bia (Chimaek) + Hải sản chợ đêm Dongmun (Jeju)',
        priceRange: '250.000 – 380.000 đ/người',
        places: 'BHC Chicken / Kyochon Chicken (Hongdae) & Chợ đêm Dongmun (Jeju)',
        note: 'Gà rán phủ bột phô mai Bburinkle giòn tan; tại Jeju đừng bỏ lỡ bánh quýt Hallabong và bào ngư nướng phô mai.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Cung điện Gyeongbokgung & Làng cổ Bukchon Hanok',
        area: 'Quận Jongno, Seoul (ga Gyeongbokgung)',
        duration: '3,5 giờ',
        ticketText: 'Thuê Hanbok ~350k (miễn phí vé cung)',
        bestTime: '09:30 – 12:30 (xem nghi lễ đổi gác hoàng gia lúc 10h00)',
        desc: 'Cung điện lớn nhất triều đại Joseon với kiến trúc uy nghi, kế bên là khu làng nhà cổ Hanok đẹp như phim cổ trang.'
      },
      {
        name: 'Khu phố thời trang Seongsu-dong & Thư viện Starfield COEX',
        area: 'Ga Seongsu & Ga Samseong (Seoul)',
        duration: '3,5 giờ',
        ticketText: 'Miễn phí',
        bestTime: '13:30 – 17:30',
        desc: '"Brooklyn của Seoul" ngập tràn pop-up store thời trang local brand (Tamburins, Gentle Monster, Dior Seongsu) và tiệm bánh muối cực hot.'
      },
      {
        name: 'Đỉnh núi lửa Seongsan Ilchulbong & Bãi biển Woljeongri (Jeju)',
        area: 'Phía Đông Đảo Jeju',
        duration: '4 giờ',
        ticketText: '95.000 đ (5.000 KRW)',
        bestTime: '09:00 – 14:00 (xem nữ thợ lặn Haenyeo biểu diễn lúc 14h)',
        desc: 'Miệng núi lửa hình vương miện nhô ra biển Đông xanh biếc và dãy quán cà phê ghế gỗ đầy màu sắc ven biển.'
      },
      {
        name: 'Đồi trà xanh O’sulloc & Bờ biển cà phê Aewol (Jeju)',
        area: 'Phía Tây Đảo Jeju',
        duration: '3,5 giờ',
        ticketText: 'Miễn phí vào vườn trà',
        bestTime: '14:30 – 18:30 (đón hoàng hôn tại Aewol Cafe Street)',
        desc: 'Cánh đồng trà xanh mướt trải dài, thưởng thức bánh cuộn & kem trà xanh O’sulloc rồi ngắm hoàng hôn rực rỡ ở biển Aewol.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Chạm ngõ Seoul – Khu Seongsu-dong thời thượng – Phố đi bộ Hongdae',
        routeSummary: 'Sân bay Incheon → Hongdae/Myeongdong → Seongsu-dong → Hongdae đêm',
        timeline: [
          { time: '10:00 – 12:30', activity: 'Nhập cảnh, làm thẻ WOWPASS & đi tàu AREX vào trung tâm', detail: 'Gửi hành lý tại khách sạn khu Hongdae hoặc Myeongdong.', cost: '~205.000 đ tàu' },
          { time: '13:30 – 17:30', activity: 'Khám phá Seongsu-dong & Thư viện Starfield COEX', detail: 'Check-in kệ sách khổng lồ cao 13m tại COEX rồi sang Seongsu săn local brand, ăn bánh mì muối (Salt Bread) và uống cà phê.', cost: '~200.000 đ/người' },
          { time: '19:00 – 21:30', activity: 'Ăn thịt nướng BBQ & xem biểu diễn đường phố Hongdae', detail: 'Hòa mình vào không khí náo nhiệt của các nhóm nhảy K-pop đường phố và ăn thịt ba chỉ nướng thơm lừng.', cost: '~380.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Mặc Hanbok Cung Gyeongbokgung – Chợ Gwangjang – Tháp Namsan & Myeongdong',
        routeSummary: 'Gyeongbokgung → Làng Bukchon → Chợ Gwangjang → N Seoul Tower → Myeongdong',
        timeline: [
          { time: '09:00 – 12:00', activity: 'Thuê Hanbok dạo Cung điện Gyeongbokgung & Làng Bukchon Hanok', detail: 'Xem lễ đổi gác lúc 10h00, chụp ảnh tại đình Khánh Hội Lâu rồi dạo qua quán cà phê nhà cổ Onion Anguk.', cost: '~420.000 đ/người' },
          { time: '12:30 – 14:30', activity: 'Ăn trưa Gà hầm sâm Tosokchon hoặc Food tour Chợ Gwangjang', detail: 'Thưởng thức bánh xèo đậu xanh Bindaetteok và mì cắt dao nóng hổi.', cost: '~260.000 đ/người' },
          { time: '16:30 – 18:30', activity: 'Đi cáp treo lên Tháp N Seoul Tower (Namsan)', detail: 'Ngắm hoàng hôn phủ xuống toàn cảnh thủ đô Seoul và check-in hàng rào ổ khóa tình yêu.', cost: '480.000 đ/người' },
          { time: '19:00 – 21:30', activity: 'Mua sắm mỹ phẩm Olive Young & ăn vặt Chợ đêm Myeongdong', detail: 'Ăn tokbokki, chả cá xiên, bánh trứng Gyeran-ppang và săn mỹ phẩm miễn thuế tại flagship Olive Young.', cost: '~250.000 đ/người' }
        ]
      },
      {
        day: 3,
        title: 'Bay ra Đảo ngọc Jeju – Phía Đông đảo & Thịt heo đen trứ danh',
        routeSummary: 'Sân bay Gimpo → Đảo Jeju → Biển Woljeongri → Seongsan Ilchulbong → Chợ Dongmun',
        timeline: [
          { time: '08:00 – 11:00', activity: 'Bay nội địa 1h10p từ sân bay Gimpo sang Đảo Jeju', detail: 'Nhận phòng tại TP. Jeju và bắt đầu khám phá cung đường Đông Jeju.', cost: '~900.000 đ/chiều nội địa' },
          { time: '12:30 – 14:30', activity: 'Biển Woljeongri xanh ngọc & Ăn trưa mì thịt heo Gogi-guksu', detail: 'Ngồi quán cà phê sát bãi cát ngắm cối xay gió trên biển.', cost: '~220.000 đ/người' },
          { time: '15:00 – 17:30', activity: 'Chinh phục Đỉnh núi lửa Seongsan Ilchulbong & Mũi Seopjikoji', detail: 'Đón gió đại dương lộng gió và ngắm cảnh vách đá núi lửa hùng vĩ.', cost: '95.000 đ/người' },
          { time: '19:00 – 21:00', activity: 'Ăn tối Thịt heo đen nướng Jeju (Sukseongdo / Donsadon)', detail: 'Thưởng thức đặc sản số 1 của đảo cùng rượu soju Hallasan.', cost: '~480.000 đ/người' }
        ]
      },
      {
        day: 4,
        title: 'Tây Jeju: Bảo tàng trà O’sulloc – Arte Museum – Hoàng hôn Aewol',
        routeSummary: 'Đồi trà O’sulloc → Arte Museum → Bờ biển cà phê Aewol → Chợ đêm Dongmun',
        timeline: [
          { time: '09:30 – 11:30', activity: 'Tham quan Đồi trà xanh O’sulloc & Innisfree Jeju House', detail: 'Chụp ảnh cánh đồng trà rộng lớn, thưởng thức kem matcha và bánh cuộn trà xanh tươi.', cost: '~160.000 đ/người' },
          { time: '12:30 – 15:00', activity: 'Ăn trưa hải sản & Bảo tàng ánh sáng Arte Museum Jeju', detail: 'Trải nghiệm các phòng chiếu sóng biển, rừng hoa và ánh trăng cực mãn nhãn.', cost: '~540.000 đ/người' },
          { time: '16:00 – 18:30', activity: 'Đón hoàng hôn tại Phố cà phê biển Aewol (Bomnal / Randy’s Donuts)', detail: 'Con đường đi bộ ven ghềnh đá đen đẹp nhất đảo Jeju.', cost: '~150.000 đ/người' },
          { time: '19:30 – 21:00', activity: 'Oanh tạc Chợ đêm Dongmun & mua sô cô la quýt Hallabong', detail: 'Ăn bào ngư nướng, bánh cá quýt và mua quà đặc sản Jeju.', cost: '~250.000 đ/người' }
        ]
      },
      {
        day: 5,
        title: 'Bay về Seoul – Mua sắm Lotte Mart & Bay về Việt Nam',
        routeSummary: 'Jeju → Gimpo → Lotte Mart Seoul Station → Sân bay Incheon',
        timeline: [
          { time: '09:00 – 11:30', activity: 'Bay từ Jeju về lại Seoul (Gimpo)', detail: 'Gửi vali tại tủ khóa Seoul Station.', cost: '~900.000 đ/chiều nội địa' },
          { time: '12:00 – 14:30', activity: 'Mua sắm đồ ăn vặt Hàn Quốc tại Lotte Mart Seoul Station', detail: 'Mua hạnh nhân HBAF, rong biển, mì tương đen, nhân sâm (có quầy hoàn thuế & đóng thùng carton miễn phí!).', cost: 'Tùy mua sắm' },
          { time: '15:00 – 18:00', activity: 'Đi tàu AREX Express ra Sân bay Incheon bay về Việt Nam', detail: 'Nhận hoàn thuế sân bay tại cổng Smart Tax Refund và về nước.', cost: '~205.000 đ tàu' }
        ]
      }
    ]
  }
];
