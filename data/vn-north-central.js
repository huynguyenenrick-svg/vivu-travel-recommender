// 7 điểm đến siêu chi tiết Miền Bắc & Bắc Trung Bộ Việt Nam

export const VN_NORTH_CENTRAL = [
  {
    id: 'ha-giang',
    name: 'Hà Giang',
    country: 'Việt Nam',
    region: 'vietnam',
    subRegion: 'Đông Bắc Bộ',
    tagline: 'Cung đường đèo Mã Pí Lèng huyền thoại, cao nguyên đá Đồng Văn và sông Nho Quế xanh ngọc',
    description: 'Hà Giang là đỉnh cao của du lịch trải nghiệm miền Bắc với cao nguyên đá vôi nghìn năm tuổi, những khúc cua tay áo dựng đứng trên đèo Mã Pí Lèng và bản sắc nguyên sơ của người H’Mông, Lô Lô, Dao Đỏ. Từ mùa hoa tam giác mạch hồng tím cuối thu đến mùa hoa đào, hoa mận trắng xóa đầu xuân, mỗi mùa Hà Giang đều đẹp nghẹt thở.',
    image: 'https://images.unsplash.com/photo-1555921015-5532091f6026?auto=format&fit=crop&w=1000&q=80',
    gradient: 'linear-gradient(135deg, #2d5a4c 0%, #7aa899 100%)',
    styles: ['mountain', 'adventure', 'culture'],
    budgetTier: 'budget',
    flightCostVND: 900000,
    dailyCostVND: 850000,
    minDays: 3,
    maxDays: 5,
    recommendedDays: 4,
    bestSeasons: ['spring', 'autumn', 'winter'],
    bestMonths: [1, 2, 3, 9, 10, 11, 12],
    rainyOrCautionMonths: [6, 7, 8],
    companions: ['friends', 'solo', 'couple'],
    rating: 4.9,
    visaNote: 'Nội địa — Chỉ cần CCCD / VNeID & Bằng lái A1 nếu tự lái xe máy',
    costSplit: { stay: 0.3, food: 0.25, transport: 0.3, activities: 0.15 },
    practicalGuide: {
      weatherSummary: 'Tháng 10–11 (15–23°C) mùa hoa tam giác mạch và thời tiết khô ráo nhất; tháng 1–3 (10–20°C) mùa hoa đào, mận, cải vàng; tháng 9 mùa lúa chín Hoàng Su Phì. Tháng 6–8 hay có mưa rào gây trơn trượt và nguy cơ sạt lở đường đèo.',
      airportAndArrival: 'Hà Giang chưa có sân bay. Từ Hà Nội đi xe giường nằm cabin đôi (Bằng Phấn, Quang Nghị, Mạnh Quân) xuất phát 21h–22h tới TP. Hà Giang lúc 4h30 sáng (6,5 tiếng): 300.000 – 350.000 đ/chiều. Khách từ TP.HCM/Đà Nẵng bay tới Nội Bài rồi bắt xe đón thẳng tại ngã tư Nội Bài (cách sân bay 3km).',
      localTransport: 'Thuê xe máy tại TP. Hà Giang (QT Motorbikes, Giang Sơn, Hồng Hào): xe số Wave/Sirius 180.000 – 200.000 đ/ngày, xe côn tay XR150 450.000 đ/ngày. Nếu tay lái yếu, bắt buộc thuê Easy Rider (tài xế bản địa chở xe máy) hoặc xe ô tô 7–16 chỗ có tài xế (1.600.000 – 2.200.000 đ/ngày).',
      currencyAndSim: 'Các thị trấn lớn (Đồng Văn, Mèo Vạc, Yên Minh) có QR chuyển khoản nhưng vào bản sâu hoặc chợ phiên nên mang 1–2 triệu tiền mặt lẻ. Dùng SIM Viettel vì sóng 4G ổn định nhất trên các cung đèo cao.',
      stayAreas: [
        {
          area: 'Làng cổ Lô Lô Chải (Chân cột cờ Lũng Cú)',
          vibe: 'Nhà trình tường cổ tích, yên tĩnh tuyệt đối, cực hợp ngắm sao đêm và săn bình minh cực Bắc',
          priceRange: '500.000 – 1.200.000 đ/đêm',
          bestFor: 'Cặp đôi, nhóm bạn thích văn hóa bản địa & chụp ảnh'
        },
        {
          area: 'Phố cổ Đồng Văn (Thị trấn Đồng Văn)',
          vibe: 'Trung tâm ăn uống sầm uất nhất cao nguyên đá, tiện đi chợ phiên sáng Chủ Nhật',
          priceRange: '400.000 – 1.000.000 đ/đêm',
          bestFor: 'Đi lần đầu, nhóm đông, cần tiện nghi đầy đủ'
        },
        {
          area: 'Làng văn hóa Pả Vi (Mèo Vạc)',
          vibe: 'Quần thể homestay kiến trúc người H’Mông quy hoạch sạch đẹp, sát đèo Mã Pí Lèng & bến sông Nho Quế',
          priceRange: '550.000 – 1.400.000 đ/đêm',
          bestFor: 'Gia đình, nhóm bạn muốn nghỉ thoải mái sau ngày đi đèo'
        }
      ],
      scamWarnings: [
        'Không mua thuốc nam / rễ cây "chữa bách bệnh" bán dạo dọc đường đèo vì không rõ nguồn gốc và giá bị thổi lên hàng triệu đồng.',
        'Tại Dốc Thẩm Mã hoặc cột cờ Lũng Cú, nhiều em nhỏ đeo gùi hoa mời chụp ảnh — nếu chụp nên hỏi rõ và chỉ gửi bánh/sữa hoặc 10.000–20.000 đ, tránh cho nhiều tiền mặt tạo thói quen bỏ học.',
        'Kiểm tra kỹ phanh, lốp và đèn xe máy trước khi rời TP. Hà Giang; không chạy xe máy đường đèo sau 17h30 vì sương mù dày đặc tầm nhìn dưới 5m.'
      ],
      packingChecklist: [
        'Áo khoác gió chống lạnh, găng tay đi xe máy & áo mưa bộ gọn nhẹ',
        'Giày thể thao / giày leo núi bám đường, bọc giày chống ướt',
        'Bằng lái xe A1 bản gốc, CCCD và sạc dự phòng dung lượng lớn',
        'Thuốc say xe, dầu gió và miếng dán giữ nhiệt nếu đi mùa đông'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Thuyền sông Nho Quế & Hẻm Tu Sản (gồm xe trung chuyển)', priceVND: 220000, note: '120k vé thuyền + 100k xe trung chuyển 2 chiều xuống bến Tà Làng' },
        { name: 'Cột cờ Lũng Cú + xe điện lên chân cột cờ', priceVND: 70000, note: '40k vé tham quan + 30k xe điện khứ hồi' },
        { name: 'Dinh thự Vua Mèo (Họ Vương — Sà Phìn)', priceVND: 30000, note: 'Mở cửa 07:30 – 17:00' },
        { name: 'Nhà của Pao (Làng văn hóa Lũng Cẩm — Sủng Là)', priceVND: 10000, note: 'Bối cảnh phim Chuyện của Pao' },
        { name: 'Động Lùng Khúy (Quản Bạ)', priceVND: 50000, note: 'Hang động đẹp nhất cao nguyên đá' },
        { name: 'Đèo Mã Pí Lèng & Dốc Thẩm Mã', priceVND: 0, note: 'Miễn phí tham quan (chỉ tốn tiền gửi xe 10k nếu dừng quán cà phê Panorama)' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Dorm / Homestay nhà sàn)', range: '180.000 – 450.000 đ/đêm', example: 'Bụi Homestay Đồng Văn, Mèo Vạc Clay House, Du Già Homestay' },
        { tier: 'Tiêu chuẩn (Phòng riêng Homestay đẹp / KS 3*)', range: '650.000 – 1.200.000 đ/đêm', example: 'Lô Lô Village, Hoa Cương Hotel, Lo Lo Ancient House' },
        { tier: 'Nghỉ dưỡng (Eco Resort cao nguyên)', range: '2.200.000 – 4.800.000 đ/đêm', example: 'H’mong Village Resort (Quản Bạ), P’apiu Resort (Bắc Mê)' }
      ],
      transportCosts: [
        { item: 'Xe giường nằm cabin Hà Nội ↔ TP. Hà Giang', price: '300.000 – 350.000 đ/chiều/người' },
        { item: 'Thuê xe máy số (Wave/Sirius) + bảo hộ', price: '180.000 – 200.000 đ/ngày' },
        { item: 'Thuê Easy Rider trọn gói (xe + xăng + tài xế)', price: '1.100.000 – 1.350.000 đ/ngày/người' },
        { item: 'Xăng xe máy cho trọn vòng Hà Giang Loop ~350km', price: '220.000 – 260.000 đ/xe' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Bánh cuốn trứng nước xương Đồng Văn',
        priceRange: '35.000 – 50.000 đ/phần',
        places: 'Bánh cuốn Bà Hà (Số 31 Phố Cổ Đồng Văn)',
        note: 'Bánh cuốn tráng nóng nhân trứng gà lòng đào, chấm cùng bát nước hầm xương nóng hổi thả chả thơm lừng.'
      },
      {
        dish: 'Lẩu gà đen H’Mông',
        priceRange: '350.000 – 480.000 đ/nồi (3–4 người)',
        places: 'Nhà hàng Tiến Nhị (15 Đường 3/2, Đồng Văn) hoặc Âu Việt (Mèo Vạc)',
        note: 'Gà xương đen thịt chắc ngọt hầm cùng nấm hương, rau cải mèo vùng cao trong tiết trời lạnh buốt.'
      },
      {
        dish: 'Cháo ấu tẩu (ăn khuya)',
        priceRange: '40.000 – 55.000 đ/tô',
        places: 'Cháo ấu tẩu Mộc Miên (140 Tổ 2, Nguyễn Trãi, TP. Hà Giang)',
        note: 'Nấu từ củ ấu tẩu hầm kỹ với chân giò, gạo nếp cái hoa vàng, vị hơi đăng đắng rồi ngọt hậu, cực tốt giải cảm.'
      },
      {
        dish: 'Thắng cố & Mèn mén chợ phiên',
        priceRange: '60.000 – 120.000 đ/người',
        places: 'Khu ẩm thực Chợ Phiên Đồng Văn / Chợ Mèo Vạc (sáng Chủ Nhật)',
        note: 'Hương vị đặc trưng của đồng bào vùng cao với thảo quả, quế, hồi, ăn kèm rượu ngô men lá.'
      },
      {
        dish: 'Phở Tráng Kìm (Quản Bạ)',
        priceRange: '40.000 – 50.000 đ/tô',
        places: 'Quán Phở Tráng Kìm chân dốc Cán Tỷ (Quốc lộ 4C, Quản Bạ)',
        note: 'Bánh phở tráng tay mềm dẻo ăn cùng gà đồi luộc chặt miếng da vàng giòn, điểm dừng ăn trưa chuẩn nhất ngày 1.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Đèo Mã Pí Lèng & Hẻm vực Tu Sản',
        area: 'Quốc lộ 4C nối Đồng Văn – Mèo Vạc (dài 20km)',
        duration: '2 – 3 giờ',
        ticketText: 'Miễn phí đèo (Thuyền Nho Quế 220k)',
        bestTime: '08:30 – 11:00 hoặc 14:30 – 16:30',
        desc: 'Một trong Tứ Đại Đỉnh Đèo hùng vĩ nhất Việt Nam, đứng trên vách đá nhìn thẳng xuống vực sâu gần 800m và dải lụa xanh sông Nho Quế.'
      },
      {
        name: 'Cột cờ Lũng Cú & Làng Lô Lô Chải',
        area: 'Xã Lũng Cú, huyện Đồng Văn (cách thị trấn 25km)',
        duration: '2,5 giờ',
        ticketText: '70.000 đ (gồm xe điện)',
        bestTime: '15:00 – 17:30',
        desc: 'Điểm cực Bắc thiêng liêng của Tổ quốc với lá cờ 54m² tung bay, bên dưới là làng trình tường cổ Lô Lô Chải đẹp như tranh.'
      },
      {
        name: 'Dinh thự Vua Mèo (Họ Vương)',
        area: 'Thung lũng Sà Phìn, cách Đồng Văn 15km',
        duration: '1 – 1,5 giờ',
        ticketText: '30.000 đ/người',
        bestTime: '09:00 – 11:00',
        desc: 'Công trình kiến trúc trăm tuổi giao thoa giữa văn hóa H’Mông, Pháp và Trung Hoa cổ, nằm giữa rừng sa mộc cổ thụ.'
      },
      {
        name: 'Dốc Thẩm Mã & Thung lũng Sủng Là',
        area: 'Quốc lộ 4C đoạn Yên Minh – Đồng Văn',
        duration: '1,5 giờ',
        ticketText: '10.000 đ (Nhà của Pao)',
        bestTime: '08:00 – 10:30',
        desc: 'Con dốc 9 khúc uốn lượn biểu tượng của Hà Giang, kế bên là thung lũng Sủng Là rực rỡ hoa tam giác mạch và đào mận.'
      },
      {
        name: 'Thác Du Già & Cung đường chữ M',
        area: 'Xã Du Già, huyện Yên Minh',
        duration: '2 giờ',
        ticketText: 'Miễn phí',
        bestTime: '09:00 – 11:30',
        desc: 'Bản làng thung lũng xanh rì, yên bình tách biệt hoàn toàn khỏi phố thị, có dòng thác nước mát lạnh tắm cực đã.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'TP. Hà Giang – Cổng Trời Quản Bạ – Yên Minh (100km)',
        routeSummary: 'Cột mốc số 0 → Dốc Bắc Sum → Cổng Trời Quản Bạ → Rừng thông Yên Minh',
        timeline: [
          { time: '06:30 – 07:30', activity: 'Nhận xe máy & ăn sáng bánh cuốn TP. Hà Giang', detail: 'Tắm rửa, nghỉ ngơi tại điểm cho thuê xe, ăn sáng phở chua hoặc bánh cuốn trứng rồi check-in Cột mốc số 0.', cost: '~50.000 đ/người' },
          { time: '08:30 – 10:30', activity: 'Chinh phục Dốc Bắc Sum & Cổng Trời Quản Bạ', detail: 'Chạy 45km đường đèo đầu tiên, dừng uống cà phê trên Cổng Trời ngắm toàn cảnh Núi Đôi Cô Tiên.', cost: '~40.000 đ/người' },
          { time: '11:30 – 13:00', activity: 'Ăn trưa Phở gà Tráng Kìm & ngắm cầu Cán Tỷ', detail: 'Dừng chân tại quán Phở Tráng Kìm nổi tiếng bên sông Miện thưởng thức phở tráng tay gà đồi.', cost: '~55.000 đ/người' },
          { time: '14:00 – 16:30', activity: 'Cây Cô Đơn & Rừng thông Yên Minh', detail: 'Chạy qua cung đường Cán Tỷ cực đẹp, check-in Cây Cô Đơn rồi băng qua đồi thông Yên Minh lúc nắng chiều.', cost: 'Miễn phí' },
          { time: '18:30 – 20:30', activity: 'Nhận phòng Yên Minh & ăn tối lẩu gà đen', detail: 'Nghỉ ngơi tại homestay Yên Minh, thưởng thức lẩu gà đen, rau cải mèo xào tỏi và rượu ngô.', cost: '~160.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Yên Minh – Dốc Thẩm Mã – Lũng Cú – Phố cổ Đồng Văn (95km)',
        routeSummary: 'Yên Minh → Dốc Thẩm Mã → Nhà của Pao → Dinh Vua Mèo → Lũng Cú → Đồng Văn',
        timeline: [
          { time: '07:30 – 09:00', activity: 'Vượt Dốc Thẩm Mã & Dốc Chín Khoanh', detail: 'Khởi hành sớm để chụp ảnh Dốc Thẩm Mã lúc ít xe cộ và sương nhẹ vờn núi.', cost: 'Miễn phí' },
          { time: '09:30 – 11:30', activity: 'Thăm Nhà của Pao & Dinh thự Vua Mèo', detail: 'Dạo làng Lũng Cẩm (Sủng Là), sau đó chạy tiếp 10km tham quan Dinh họ Vương ở Sà Phìn.', cost: '40.000 đ/người' },
          { time: '12:00 – 13:30', activity: 'Ăn trưa tại thị trấn Đồng Văn', detail: 'Dừng ăn cơm lam, thịt lợn bản nướng và canh rau cải tại nhà hàng Tiến Nhị.', cost: '~110.000 đ/người' },
          { time: '14:30 – 17:00', activity: 'Chinh phục Cột cờ Lũng Cú & Làng Lô Lô Chải', detail: 'Leo bậc thang chạm cực Bắc, sau đó uống cà phê tại quán Cực Bắc Coffee trong làng Lô Lô Chải.', cost: '~120.000 đ/người' },
          { time: '19:00 – 21:30', activity: 'Dạo Phố cổ Đồng Văn & uống cà phê Phố Cổ', detail: 'Ăn đồ nướng phố cổ, nghe nhạc mộc và thưởng thức trà gừng nóng tại Quán Cà Phê Phố Cổ hơn 100 tuổi.', cost: '~150.000 đ/người' }
        ]
      },
      {
        day: 3,
        title: 'Mã Pí Lèng – Du thuyền Sông Nho Quế – Làng Pả Vi (55km)',
        routeSummary: 'Đồng Văn → Đèo Mã Pí Lèng → Hẻm Tu Sản Nho Quế → Mèo Vạc (Pả Vi)',
        timeline: [
          { time: '07:00 – 08:30', activity: 'Ăn sáng Bánh cuốn Bà Hà & dạo Chợ Đồng Văn', detail: 'Thưởng thức bánh cuốn nước xương nóng hổi và mua bánh tam giác mạch làm quà.', cost: '~50.000 đ/người' },
          { time: '09:00 – 11:30', activity: 'Chinh phục Đèo Mã Pí Lèng & đi bộ Vách đá Trắng', detail: 'Dừng check-in tại Đài tưởng niệm Thanh niên xung phong, trải nghiệm đi bộ đoạn ngắn trên Skywalk.', cost: 'Miễn phí' },
          { time: '12:30 – 15:00', activity: 'Đi thuyền Sông Nho Quế xuyên Hẻm Tu Sản', detail: 'Gửi xe tại bến trung chuyển Tà Làng, ngồi thuyền 1 tiếng ngắm vách đá cao nhất Đông Nam Á.', cost: '220.000 đ/người' },
          { time: '15:30 – 17:30', activity: 'Nhận phòng Làng văn hóa Pả Vi (Mèo Vạc)', detail: 'Check-in homestay nhà trình tường đẹp nhất Mèo Vạc, dạo quảng trường làng chụp ảnh hoàng hôn.', cost: 'Miễn phí' },
          { time: '18:30 – 20:30', activity: 'Tiệc nướng BBQ & giao lưu văn nghệ Pả Vi', detail: 'Ăn lẩu bò Mèo Vạc hoặc thịt nướng bản địa ấm cúng.', cost: '~180.000 đ/người' }
        ]
      },
      {
        day: 4,
        title: 'Mèo Vạc – Cung đường chữ M – Du Già – TP. Hà Giang (125km)',
        routeSummary: 'Pả Vi → Cua chữ M → Mậu Duệ → Thác Du Già → TP. Hà Giang',
        timeline: [
          { time: '07:30 – 09:30', activity: 'Vượt cua chữ M & đường đèo Mậu Duệ', detail: 'Cung đường ít khách du lịch hơn nhưng cảnh núi đá trùng điệp cực kỳ ngoạn mục.', cost: 'Miễn phí' },
          { time: '10:30 – 12:30', activity: 'Tắm thác Du Già & ăn trưa bản người Tày', detail: 'Nghỉ chân tại thung lũng Du Già xanh mướt, ăn trưa cá suối nướng và thịt rang cháy cạnh.', cost: '~110.000 đ/người' },
          { time: '13:30 – 17:00', activity: 'Chạy về TP. Hà Giang theo hướng Đường Thượng', detail: 'Tận hưởng nốt những khúc đèo uốn lượn cuối cùng, về tới TP. Hà Giang trả xe máy.', cost: '~80.000 đ xăng' },
          { time: '18:30 – 20:30', activity: 'Tắm gội & ăn Cháo ấu tẩu Mộc Miên', detail: 'Ăn tối đặc sản cháo ấu tẩu giải mệt trước khi lên xe giường nằm lúc 21h00 về lại Hà Nội.', cost: '~90.000 đ/người' }
        ]
      }
    ]
  },
  {
    id: 'sa-pa',
    name: 'Sa Pa',
    country: 'Việt Nam',
    region: 'vietnam',
    subRegion: 'Tây Bắc (Lào Cai)',
    tagline: 'Thị trấn trong mây, đỉnh Fansipan 3.143m và ruộng bậc thang Mường Hoa kỳ vĩ',
    description: 'Sa Pa mang vẻ đẹp hòa quyện giữa thiên nhiên Tây Bắc hùng vĩ, khí hậu bốn mùa trong một ngày và nét văn hóa rực rỡ của đồng bào H’Mông, Dao Đỏ, Giáy. Dù bạn thích nghỉ dưỡng tại resort view thung lũng mây hay trekking xuyên bản Tả Van – Lao Chải, Sa Pa đều chiều lòng trọn vẹn.',
    image: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1000&q=80',
    gradient: 'linear-gradient(135deg, #3f4f44 0%, #8e9aaf 100%)',
    styles: ['mountain', 'culture', 'relax', 'adventure'],
    budgetTier: 'budget',
    flightCostVND: 900000,
    dailyCostVND: 950000,
    minDays: 2,
    maxDays: 4,
    recommendedDays: 3,
    bestSeasons: ['spring', 'autumn', 'winter'],
    bestMonths: [3, 4, 9, 10, 11, 12],
    rainyOrCautionMonths: [6, 7, 8],
    companions: ['couple', 'friends', 'family', 'solo'],
    rating: 4.7,
    visaNote: 'Nội địa — Chỉ cần CCCD / VNeID',
    costSplit: { stay: 0.35, food: 0.25, transport: 0.15, activities: 0.25 },
    practicalGuide: {
      weatherSummary: 'Mát lạnh quanh năm (12–24°C mùa hè, 2–12°C mùa đông). Tháng 9 là mùa lúa chín vàng rực đẹp nhất; tháng 3–4 mùa mận đào & biển mây; tháng 12–1 có cơ hội ngắm băng tuyết trên đỉnh Fansipan.',
      airportAndArrival: 'Từ Hà Nội đi xe limousine cabin đôi (G8 Open Tour, Sao Việt, HK Buslines) chạy cao tốc Nội Bài – Lào Cai mất 5,5 tiếng, trả tận trung tâm thị xã Sa Pa: 350.000 – 450.000 đ/chiều. Ngoài ra có tàu hỏa đêm Hà Nội – Lào Cai (khoang 4 giường ~450k–650k) rồi đi xe buýt/taxi 35km lên Sa Pa (~50k/người).',
      localTransport: 'Trong trung tâm thị xã đi bộ rất tiện. Đi bản Cát Cát, Tả Van hoặc Đèo Ô Quy Hồ nên thuê xe máy (120.000 – 150.000 đ/ngày) hoặc bắt taxi/xe điện (Xanh SM, taxi địa phương tính theo chuyến thỏa thuận 100.000 – 350.000 đ tùy điểm).',
      currencyAndSim: 'Chuyển khoản QR và thẻ ngân hàng phổ biến khắp thị xã; đi trekking vào bản Tả Van – Tả Phìn nên mang tiền mặt mệnh giá nhỏ. Sóng 4G phủ tốt kể cả trên đỉnh Fansipan.',
      stayAreas: [
        {
          area: 'Trung tâm Nhà thờ Đá – Đường Cầu Mây / Mường Hoa',
          vibe: 'Đi bộ ra ga tàu hỏa leo núi Sun Plaza, chợ đêm và hàng loạt quán nướng/lẩu cá tầm',
          priceRange: '600.000 – 1.800.000 đ/đêm',
          bestFor: 'Gia đình, người đi lần đầu, không muốn di chuyển xa'
        },
        {
          area: 'Thung lũng Mường Hoa – Bản Tả Van (cách trung tâm 8km)',
          vibe: 'Homestay gỗ nhìn thẳng ra ruộng bậc thang và dòng suối, không khí cực kỳ yên bình',
          priceRange: '450.000 – 1.300.000 đ/đêm',
          bestFor: 'Người yêu thiên nhiên, cặp đôi, khách thích chill tránh ồn ào'
        },
        {
          area: 'Khu đồi cao view dãy Hoàng Liên Sơn (Đường Điện Biên Phủ / Topas)',
          vibe: 'Resort 4–5* hồ bơi vô cực săn mây ngay từ ban công phòng ngủ',
          priceRange: '2.200.000 – 6.500.000 đ/đêm',
          bestFor: 'Trăng mật, nghỉ dưỡng cao cấp'
        }
      ],
      scamWarnings: [
        'Tránh mua các loại củ sâm, nấm linh chi, mật ong rừng bày bán dọc vỉa hè trung tâm vì phần lớn là hàng nuôi/hàng Trung Quốc gắn mác rừng tự nhiên.',
        'Khi gặp trẻ em hoặc người bán đồ thổ cẩm đi theo ở Nhà thờ Đá, nếu không mua hãy từ chối lịch sự ngay từ đầu, không cầm thử đồ lên tay rồi bỏ xuống.',
        'Kiểm tra dự báo thời tiết đỉnh Fansipan qua livestream/camera trước khi mua vé cáp treo buổi sáng — trời quá mù sẽ không thấy cảnh, nên chọn khung giờ trưa nắng lên.'
      ],
      packingChecklist: [
        'Áo phao / áo giữ nhiệt nếu lên đỉnh Fansipan (nhiệt độ thấp hơn thị xã 8–10°C)',
        'Giày thể thao đế mềm chống trượt (đường đi bộ bản Cát Cát có nhiều bậc đá dốc)',
        'Ô gấp gọn hoặc áo mưa mỏng vì Sa Pa hay có mưa phùn bất chợt',
        'Kem chống nắng vì tia UV trên độ cao >1.500m khá gắt khi trời hửng nắng'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Combo Cáp treo Fansipan + Tàu hỏa Mường Hoa', priceVND: 980000, note: 'Người lớn khứ hồi (~800k cáp treo + 180k tàu leo núi Mường Hoa)' },
        { name: 'Tàu hỏa leo đỉnh Fansipan (từ ga Đỗ Quyên lên đỉnh)', priceVND: 150000, note: 'Chiều lên (có thể đi bộ 600 bậc thang thay thế nếu khỏe)' },
        { name: 'Bản Cát Cát (vé vào bản)', priceVND: 150000, note: 'Bao gồm tham quan thác Tiên Sa, nhà trình tường & xem múa khèn' },
        { name: 'Cổng Trời Ô Quy Hồ / Cầu Kính Rồng Mây', priceVND: 120000, note: 'Cổng Trời Ô Quy Hồ 120k (Cầu Kính Rồng Mây riêng 500k)' },
        { name: 'Tuyến trekking Lao Chải – Tả Van', priceVND: 75000, note: 'Vé tham quan tuyến bản của thị xã' },
        { name: 'Tắm lá thuốc Dao Đỏ chuẩn gốc', priceVND: 150000, note: 'Ngâm bồn gỗ pơ-mu 30–45 phút tại Red Dao House / Bản Tả Phìn' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Homestay bản / KS 2*)', range: '350.000 – 650.000 đ/đêm', example: 'Lá Dao Spa Homestay (Tả Van), Sapa Clay House, Valley View' },
        { tier: 'Tiêu chuẩn (Khách sạn 4* trung tâm)', range: '1.100.000 – 2.200.000 đ/đêm', example: 'Pistachio Hotel Sapa, KK Sapa Hotel, Bamboo Sapa' },
        { tier: 'Nghỉ dưỡng (Resort 5* biểu tượng)', range: '3.200.000 – 8.000.000 đ/đêm', example: 'Hotel de la Coupole – MGallery, Silk Path Grand, Topas Ecolodge' }
      ],
      transportCosts: [
        { item: 'Xe cabin đôi Hà Nội ↔ Sa Pa', price: '350.000 – 450.000 đ/chiều/người' },
        { item: 'Thuê xe máy tại trung tâm Sa Pa', price: '120.000 – 150.000 đ/ngày' },
        { item: 'Taxi 4 chỗ Sa Pa ↔ Đèo Ô Quy Hồ (khứ hồi chờ)', price: '400.000 – 500.000 đ/xe' },
        { item: 'Taxi 4 chỗ Sa Pa ↔ Bản Tả Van', price: '180.000 – 220.000 đ/chiều' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Lẩu cá tầm – cá hồi tươi sống',
        priceRange: '450.000 – 650.000 đ/nồi (2–4 người)',
        places: 'Nhà hàng A Phủ (15 Fansipan) hoặc Xuân Viên (08 Xuân Viên)',
        note: 'Cá hồi, cá tầm nuôi suối lạnh thịt săn ngọt, thả lẩu măng chua kèm rau cải mèo, ngọn su su non.'
      },
      {
        dish: 'Đồ nướng Sa Pa & Cơm lam',
        priceRange: '120.000 – 200.000 đ/người',
        places: 'Phố đồ nướng Cầu Mây hoặc Quán Nướng Hoàng Liên (012 Hoàng Liên)',
        note: 'Thịt lợn bản cuốn cải mèo, bò cuốn nấm kim châm, trứng gà nướng than hồng ăn trong màn sương.'
      },
      {
        dish: 'Phở cốn sủi Ông Há',
        priceRange: '45.000 – 55.000 đ/tô',
        places: 'Cốn sủi Ông Há (436 Điện Biên Phủ, Sa Pa)',
        note: 'Sợi phở mềm rưới sốt sệt đậm đà, phủ khoai lang chiên giòn, thịt xá xíu và tiêu ớt thơm nồng.'
      },
      {
        dish: 'Gà đen nướng mật ong & Thắng cố',
        priceRange: '280.000 – 380.000 đ/con',
        places: 'Nhà hàng Thắng Cố A Quỳnh (15 Thạch Sơn, Sa Pa)',
        note: 'Thịt gà bản da giòn ngọt đậm vị mắc khén, có chương trình múa khèn buổi tối cuối tuần.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Đỉnh Fansipan 3.143m — Nóc nhà Đông Dương',
        area: 'Cách Sun Plaza trung tâm 10 phút tàu leo núi',
        duration: '4 – 5 giờ',
        ticketText: '980.000 đ (cáp treo + tàu Mường Hoa)',
        bestTime: '09:00 – 13:30',
        desc: 'Chạm tay vào cột mốc 3.143m, chiêm bái quần thể tâm linh Đại Tượng Phật A Di Đà giữa biển mây cuồn cuộn.'
      },
      {
        name: 'Bản Cát Cát',
        area: 'Cách Nhà thờ Đá 2,5km',
        duration: '2,5 – 3 giờ',
        ticketText: '150.000 đ/người',
        bestTime: '07:30 – 10:00 hoặc 15:00 – 17:00',
        desc: 'Bản cổ người H’Mông nằm gọn dưới chân dãy Hoàng Liên Sơn với guồng nước gỗ, thác Tiên Sa và hàng trăm tiệm thuê cổ phục.'
      },
      {
        name: 'Đèo Ô Quy Hồ & Thác Bạc – Thác Tình Yêu',
        area: 'Quốc lộ 4D, cách trung tâm 15km',
        duration: '3 giờ',
        ticketText: '120.000 đ (Cổng Trời Ô Quy Hồ)',
        bestTime: '15:30 – 18:00 (đón hoàng hôn)',
        desc: 'Con đèo dài gần 50km nổi tiếng với khung cảnh hoàng hôn rực đỏ rớt xuống biển mây trắng xóa.'
      },
      {
        name: 'Bản Lao Chải – Tả Van (Thung lũng Mường Hoa)',
        area: 'Cách thị xã 8–10km theo đường Mường Hoa',
        duration: '3 – 4 giờ',
        ticketText: '75.000 đ/người',
        bestTime: '08:30 – 11:30',
        desc: 'Tuyến trekking nhẹ đẹp nhất Sa Pa xuyên qua ruộng bậc thang uốn lượn và thưởng thức cà phê Lá Dao bên suối.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Thị trấn sương mù – Bản Cát Cát – Lẩu cá tầm',
        routeSummary: 'Nhà thờ Đá → Sun Plaza → Bản Cát Cát → Hồ Sa Pa → Phố Cầu Mây',
        timeline: [
          { time: '07:30 – 08:30', activity: 'Ăn sáng Cốn sủi Ông Há & gửi hành lý', detail: 'Đến Sa Pa ăn tô cốn sủi nóng tại 436 Điện Biên Phủ rồi check-in kiến trúc châu Âu tại Sun Plaza.', cost: '~55.000 đ/người' },
          { time: '09:00 – 12:00', activity: 'Khám phá Bản Cát Cát & Thác Tiên Sa', detail: 'Đi taxi 5 phút xuống cổng bản, thuê trang phục dân tộc (100k–150k) chụp ảnh suối, cầu gỗ và xem múa khèn.', cost: '~250.000 đ/người' },
          { time: '12:30 – 14:00', activity: 'Ăn trưa & nhận phòng nghỉ ngơi', detail: 'Về trung tâm ăn cơm niêu/gà bản nướng, nhận phòng khách sạn nghỉ trưa.', cost: '~130.000 đ/người' },
          { time: '15:30 – 17:30', activity: 'Cà phê săn mây Viettrekking / Best View', detail: 'Ngắm tàu hỏa leo núi Mường Hoa chạy ngang qua khung cửa sổ giữa biển mây.', cost: '~75.000 đ/người' },
          { time: '19:00 – 21:30', activity: 'Ăn tối Lẩu cá tầm A Phủ & dạo Nhà thờ Đá', detail: 'Thưởng thức nồi lẩu cá tầm tươi nóng hổi, ăn hạt dẻ nướng & bắp nướng trước Quảng trường.', cost: '~220.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Chinh phục đỉnh Fansipan – Hoàng hôn Đèo Ô Quy Hồ',
        routeSummary: 'Sun Plaza → Đỉnh Fansipan → Thác Bạc → Cổng Trời Ô Quy Hồ',
        timeline: [
          { time: '08:00 – 12:30', activity: 'Đi tàu Mường Hoa & cáp treo lên đỉnh Fansipan', detail: 'Mua vé tại Sun Plaza, vượt biển mây lên ga Hoàng Liên, viếng chùa Kim Sơn Bảo Thắng và chụp ảnh chóp 3.143m.', cost: '980.000 đ/người' },
          { time: '12:30 – 14:00', activity: 'Ăn trưa buffet tại ga cáp treo Vân Sơn', detail: 'Thưởng thức buffet 60 món Tây Bắc nóng hổi ngay tại nhà hàng Vân Sơn (hoặc xuống thị xã ăn).', cost: '~280.000 đ/người' },
          { time: '15:00 – 17:45', activity: 'Thác Bạc & Đón hoàng hôn Cổng Trời Ô Quy Hồ', detail: 'Thuê xe máy/taxi chạy 15km ra đèo Ô Quy Hồ uống trà gừng, ăn trứng nướng ngắm mây trời nhuộm vàng.', cost: '~180.000 đ/người' },
          { time: '19:00 – 21:00', activity: 'Tắm lá thuốc Dao Đỏ & ăn đồ nướng Cầu Mây', detail: 'Ngâm bồn gỗ lá thuốc thư giãn gân cốt sau ngày leo bậc thang Fansipan, tối ăn xiên nướng nóng.', cost: '~300.000 đ/người' }
        ]
      },
      {
        day: 3,
        title: 'Chill thung lũng Mường Hoa – Bản Tả Van – Về Hà Nội',
        routeSummary: 'Trung tâm → Bãi đá cổ → Bản Lao Chải – Tả Van → Bến xe Sa Pa',
        timeline: [
          { time: '08:00 – 11:00', activity: 'Dạo bộ bản Tả Van & cà phê Sailing / Lá Dao', detail: 'Chạy 8km xuống thung lũng Mường Hoa, đi qua cầu Mây Tả Van ngắm ruộng bậc thang và suối chảy róc rách.', cost: '~140.000 đ/người' },
          { time: '11:30 – 13:00', activity: 'Ăn trưa đặc sản cá suối & trả phòng', detail: 'Ăn trưa nhẹ, ghé chợ Sa Pa mua thịt trâu gác bếp (750k–850k/kg), nấm hương rừng, mận hậu (mùa hè).', cost: '~120.000 đ/người' },
          { time: '14:00 – 19:30', activity: 'Lên xe cabin đôi về lại Hà Nội', detail: 'Xe đón tận khách sạn trung tâm, nghỉ ngơi thoải mái về Hà Nội lúc tối.', cost: 'Đã tính vé khứ hồi' }
        ]
      }
    ]
  },
  {
    id: 'ha-long-cat-ba',
    name: 'Vịnh Hạ Long – Cát Bà',
    country: 'Việt Nam',
    region: 'vietnam',
    subRegion: 'Đông Bắc (Quảng Ninh – Hải Phòng)',
    tagline: 'Di sản Thiên nhiên Thế giới với hàng nghìn đảo đá vôi, du thuyền ngủ đêm và vịnh Lan Hạ xanh biếc',
    description: 'Sự kết hợp đẳng cấp giữa kỳ quan Vịnh Hạ Long sôi động và đảo ngọc Cát Bà – Vịnh Lan Hạ hoang sơ, yên tĩnh. Bạn có thể chọn ngủ đêm trên du thuyền 5 sao giữa vịnh biển tĩnh lặng, chèo kayak xuyên hang Sáng Tối, tắm bãi cát trắng đảo Titop và thưởng thức chả mực giã tay trứ danh.',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1000&q=80',
    gradient: 'linear-gradient(135deg, #0e7490 0%, #38bdf8 100%)',
    styles: ['beach', 'relax', 'adventure', 'food'],
    budgetTier: 'mid',
    flightCostVND: 600000,
    dailyCostVND: 1450000,
    minDays: 2,
    maxDays: 4,
    recommendedDays: 3,
    bestSeasons: ['spring', 'summer', 'autumn'],
    bestMonths: [3, 4, 5, 6, 9, 10, 11],
    rainyOrCautionMonths: [7, 8],
    companions: ['family', 'couple', 'friends', 'solo'],
    rating: 4.8,
    visaNote: 'Nội địa — Chỉ cần CCCD / VNeID (bắt buộc mang CCCD để làm thủ tục ngủ đêm trên du thuyền)',
    costSplit: { stay: 0.4, food: 0.22, transport: 0.13, activities: 0.25 },
    practicalGuide: {
      weatherSummary: 'Tháng 4–6 (24–32°C) nắng trong, nước biển xanh ngọc cực đẹp để bơi và chèo kayak; tháng 9–11 (20–27°C) trời thu dịu mát, ít bão. Tháng 7–8 thỉnh thoảng có áp thấp nhiệt đới khiến cảng vụ cấm tàu ra vịnh đột xuất.',
      airportAndArrival: 'Từ Hà Nội đi xe limousine cao tốc (Phúc Xuyên, Vân Đồn Xanh, Cửa Ông) mất chỉ 2,5 tiếng tới Bãi Cháy / Cảng Tuần Châu: 260.000 – 300.000 đ/chiều. Từ miền Nam/Trung bay thẳng sân bay Vân Đồn (VDO, cách Hạ Long 50km) hoặc sân bay Cát Bi Hải Phòng (HPH, cách Hạ Long 45km).',
      localTransport: 'Đi lại giữa Bãi Cháy – Hòn Gai bằng taxi/Xanh SM/Grab rất rẻ (50.000 – 120.000 đ). Sang đảo Cát Bà từ Tuần Châu bằng phà Tuần Châu – Gia Luận (~80.000 đ/người đi bộ) hoặc từ Hải Phòng bằng cáp treo Cát Hải – Phù Long (100.000 đ/lượt).',
      currencyAndSim: 'QR & thẻ thanh toán nhận khắp nơi, kể cả trên du thuyền. Giữa vịnh Lan Hạ/Hạ Long sóng 4G đôi lúc yếu khi vào sát vách núi đá — nên tải sẵn bản đồ offline.',
      stayAreas: [
        {
          area: 'Ngủ đêm trên Du thuyền 5* Vịnh Hạ Long / Lan Hạ',
          vibe: 'Trải nghiệm đáng tiền nhất: ban công riêng nhìn ra vịnh, buffet hải sản, chèo kayak & câu mực đêm',
          priceRange: '2.600.000 – 4.500.000 đ/người/2N1Đ (trọn gói 4 bữa ăn + vé)',
          bestFor: 'Cặp đôi, gia đình, du khách muốn trải nghiệm trọn vẹn vịnh'
        },
        {
          area: 'Khu Bãi Cháy – Cảng Tàu Quốc tế Hạ Long',
          vibe: 'Sát Sun World, bãi tắm nhân tạo, phố đi bộ và bến tàu đi vịnh trong ngày',
          priceRange: '700.000 – 2.000.000 đ/đêm',
          bestFor: 'Gia đình có trẻ nhỏ, nhóm bạn thích vui chơi'
        },
        {
          area: 'Trung tâm Thị trấn Cát Bà (Đường 1/4)',
          vibe: 'Gần bãi tắm Cát Cò 1-2-3, nhiều quán hải sản bè nổi, dễ thuê xe máy chạy xuyên Vườn Quốc gia',
          priceRange: '550.000 – 1.800.000 đ/đêm',
          bestFor: 'Người thích biển đảo tự nhiên & phượt nhẹ'
        }
      ],
      scamWarnings: [
        'Đặt tour du thuyền hoặc tàu thăm vịnh qua đại lý uy tín / trực tiếp tại Cảng Tàu Quốc tế Hạ Long, không mua vé qua cò đứng chặn xe dọc đường Bãi Cháy.',
        'Khi ăn hải sản ở khu vực du lịch Bãi Cháy hoặc bè nổi Cát Bà, luôn xem bảng giá niêm yết theo kg và cân tại chỗ trước khi chế biến (đặc biệt với cua, ghẹ, bề bề).',
        'Mang đúng CCCD bản gốc hoặc VNeID mức 2 — Cảng vụ Hạ Long bắt buộc kiểm tra danh sách hành khách, thiếu giấy tờ sẽ không được lên tàu.'
      ],
      packingChecklist: [
        'CCCD bản gốc / VNeID định danh mức 2 (bắt buộc lên tàu vịnh)',
        'Đồ bơi, túi chống nước điện thoại khi chèo kayak & dép đi biển',
        'Kem chống nắng, kính râm và thuốc say sóng (dù vịnh khá êm)',
        'Váy maxi / đồ lịch sự cho tiệc hoàng hôn Sunset Party trên boong tàu'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Tour tàu thăm Vịnh Hạ Long Tuyến 2 (6 tiếng — Sửng Sốt, Titop, Luồn)', priceVND: 750000, note: 'Đã gồm vé tham quan vịnh (310k), tàu ghép & ăn trưa trên tàu' },
        { name: 'Du thuyền 5* ngủ đêm 2N1Đ Vịnh Hạ Long / Lan Hạ (tham khảo)', priceVND: 2950000, note: 'Trọn gói phòng ngủ ban công, 4 bữa ăn, kayak & vé vịnh / người' },
        { name: 'Sun World Hạ Long (Cáp treo Nữ Hoàng + Công viên Rồng)', priceVND: 550000, note: 'Combo 2 công viên (mua lẻ Cáp treo 360k)' },
        { name: 'Bảo tàng Quảng Ninh (tòa nhà đen biểu tượng)', priceVND: 40000, note: 'Mở cửa 08:00 – 17:00 (đóng thứ 2 cuối tháng)' },
        { name: 'Tour Vịnh Lan Hạ 1 ngày từ Cát Bà (kayak Hang Sáng Tối)', priceVND: 650000, note: 'Gồm ăn trưa hải sản, kayak & tắm biển Ba Trái Đào' },
        { name: 'Vườn Quốc gia Cát Bà (đỉnh Ngự Lâm)', priceVND: 80000, note: 'Mở cửa 07:00 – 17:00' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Khách sạn 2–3* Bãi Cháy / Cát Bà)', range: '450.000 – 850.000 đ/đêm', example: 'DeLaSea mini, Secret Garden Cat Ba, Halong Boutique' },
        { tier: 'Tiêu chuẩn (Khách sạn 4–5* đất liền)', range: '1.300.000 – 2.400.000 đ/đêm', example: 'Wyndham Legend Halong, Muong Thanh Luxury, Flamingo Cat Ba' },
        { tier: 'Nghỉ dưỡng (Du thuyền 5* / Resort 5*)', range: '3.000.000 – 6.500.000 đ/đêm', example: 'Ambassador Cruise, Stellar of the Seas, Vinpearl Resort & Spa Hạ Long' }
      ],
      transportCosts: [
        { item: 'Xe Limousine Hà Nội ↔ Hạ Long (cao tốc)', price: '260.000 – 300.000 đ/chiều/người' },
        { item: 'Phà Tuần Châu ↔ Gia Luận (sang Cát Bà)', price: '80.000 đ/người (xe máy +30k)' },
        { item: 'Thuê xe máy khám phá đảo Cát Bà', price: '120.000 – 150.000 đ/ngày' },
        { item: 'Taxi từ Bãi Cháy sang Hòn Gai (Bảo tàng QN)', price: '120.000 – 160.000 đ/chiều' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Bánh cuốn chả mực giã tay Hạ Long',
        priceRange: '55.000 – 75.000 đ/suất',
        places: 'Bánh cuốn chả mực Gốc Bàng (Ngõ 1 Nhà Hát, Hòn Gai) hoặc Bà Ngân (34 Đoàn Thị Điểm)',
        note: 'Chả mực giã tay giòn sần sật, chiên vàng thơm lừng ăn cùng bánh cuốn tráng nóng và nước mắm chanh ớt.'
      },
      {
        dish: 'Bún bề bề (tôm tích) hải sản',
        priceRange: '50.000 – 70.000 đ/tô',
        places: 'Bún bề bề Huy Chiên (Thục Thoại, Hồng Hải, Hòn Gai) hoặc Đông Bắc (Bãi Cháy)',
        note: 'Nước dùng ngọt thanh ninh từ vỏ bề bề, đầy ắp bề bề bóc nõn, tôm, chả mực và đậu rán.'
      },
      {
        dish: 'Sam biển 7 món & Hải sản tươi',
        priceRange: '250.000 – 400.000 đ/người',
        places: 'Nhà hàng Hồng Hạnh 3 (50 Hạ Long, Bãi Cháy) hoặc Sam Bà Tỵ (Ngõ 6 Cao Thắng)',
        note: 'Chả sam, chân sam xào chua ngọt, hàu nướng mỡ hành và ngán hấp.'
      },
      {
        dish: 'Sữa chua trân châu Hạ Long chuẩn gốc',
        priceRange: '25.000 – 35.000 đ/cốc',
        places: 'Sữa chua Cô Nghi (10 Văn Lang, Hòn Gai) hoặc Tuấn Liên (Bãi Cháy)',
        note: 'Sữa chua dẻo mịn đánh bông ăn kèm trân châu nước cốt dừa nóng hổi béo ngậy.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Hang Sửng Sốt & Đảo Titop (Tuyến 2 Vịnh Hạ Long)',
        area: 'Khu vực lõi Di sản Vịnh Hạ Long',
        duration: '5 – 6 giờ (cả hành trình tàu)',
        ticketText: '750.000 đ (tour tàu 6 tiếng + ăn trưa)',
        bestTime: '08:30 – 15:00',
        desc: 'Hang động rộng lớn và lung linh nhất vịnh, sau đó leo 400 bậc lên đỉnh đảo Titop ngắm toàn cảnh 360 độ Vịnh Hạ Long.'
      },
      {
        name: 'Vịnh Lan Hạ & Hang Sáng Tối (Cát Bà)',
        area: 'Phía Đông đảo Cát Bà',
        duration: '1 ngày hoặc ngủ đêm du thuyền',
        ticketText: '650.000 đ (tour ngày)',
        bestTime: '09:00 – 16:00',
        desc: 'Hơn 400 hòn đảo xanh mướt, ít tàu bè ồn ào hơn Hạ Long, tuyệt đỉnh để tự tay chèo kayak xuyên hang đá và tắm bãi Ba Trái Đào.'
      },
      {
        name: 'Bảo tàng Quảng Ninh & Đường bao biển Trần Quốc Nghiễn',
        area: 'Trung tâm Hòn Gai, TP. Hạ Long',
        duration: '1,5 – 2 giờ',
        ticketText: '40.000 đ/người',
        bestTime: '14:30 – 17:30',
        desc: 'Kiến trúc gương đen lấy cảm hứng từ viên than đá khổng lồ, trưng bày bộ xương cá voi và lịch sử vùng mỏ cực ấn tượng.'
      },
      {
        name: 'Pháo đài Thần Công & Bãi tắm Cát Cò 1–2–3',
        area: 'Thị trấn Cát Bà',
        duration: '2 giờ',
        ticketText: 'Miễn phí bãi tắm',
        bestTime: '16:00 – 18:00',
        desc: 'Con đường ven vách đá nối liền các bãi tắm nước xanh trong vắt, ngắm hoàng hôn buông xuống vịnh Lan Hạ.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Chào Hạ Long – Bảo tàng Quảng Ninh – Ẩm thực Hòn Gai',
        routeSummary: 'Hà Nội → Bãi Cháy → Cầu Bãi Cháy → Bảo tàng Quảng Ninh → Chợ đêm',
        timeline: [
          { time: '08:00 – 10:30', activity: 'Di chuyển cao tốc Hà Nội – Hạ Long', detail: 'Đi xe limousine trả tận khách sạn khu Bãi Cháy, gửi hành lý.', cost: 'Đã tính vé khứ hồi' },
          { time: '11:30 – 13:00', activity: 'Ăn trưa Bún bề bề & Bánh cuốn chả mực Hòn Gai', detail: 'Qua cầu Bãi Cháy sang Hòn Gai thưởng thức bánh cuốn chả mực Bà Ngân và sữa chua Cô Nghi.', cost: '~110.000 đ/người' },
          { time: '14:00 – 16:30', activity: 'Tham quan Bảo tàng Quảng Ninh & cung đường bao biển', detail: 'Check-in tường kính đen huyền thoại, khám phá 3 tầng triển lãm và đi dạo công viên hoa ven vịnh.', cost: '40.000 đ/người' },
          { time: '17:00 – 18:30', activity: 'Ngắm hoàng hôn trên Cáp treo Nữ Hoàng / Bãi biển Bãi Cháy', detail: 'Đi cáp treo qua vịnh lên đồi Ba Đèo ngắm toàn cảnh thành phố lên đèn.', cost: '~360.000 đ/người' },
          { time: '19:30 – 21:30', activity: 'Ăn tối hải sản tại Nhà hàng Hồng Hạnh 3', detail: 'Thưởng thức chả mực, hàu nướng, bề bề rang muối và dạo phố cổ Sun World.', cost: '~320.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Du ngoạn Kỳ quan Vịnh Hạ Long (Tuyến 2) & sang Đảo Cát Bà',
        routeSummary: 'Cảng Tuần Châu → Hang Sửng Sốt → Hang Luồn → Đảo Titop → Phà sang Cát Bà',
        timeline: [
          { time: '08:00 – 08:30', activity: 'Làm thủ tục lên tàu tại Cảng Tuần Châu / Cảng Quốc tế', detail: 'Xuất trình CCCD, bắt đầu hành trình 6 tiếng đi qua Hòn Gà Chọi, Hòn Đỉnh Hương.', cost: '750.000 đ/người (trọn gói)' },
          { time: '10:00 – 11:30', activity: 'Khám phá Hang Sửng Sốt & chèo kayak Hang Luồn', detail: 'Chiêm ngưỡng nhũ đá kỳ ảo rồi chèo kayak/đò nan luồn qua vòm đá vào hồ nước phẳng lặng.', cost: 'Đã gồm trong tour' },
          { time: '12:00 – 14:30', activity: 'Ăn trưa hải sản trên tàu & tắm biển Đảo Titop', detail: 'Leo lên vọng cảnh đỉnh Titop chụp ảnh biểu tượng Vịnh Hạ Long, sau đó tắm biển.', cost: 'Đã gồm trong tour' },
          { time: '15:30 – 17:00', activity: 'Đi phà Tuần Châu – Gia Luận sang Đảo Cát Bà', detail: 'Ngồi phà 45 phút ngắm biển đảo rồi chạy cung đường ven biển siêu đẹp về thị trấn Cát Bà.', cost: '~150.000 đ/người' },
          { time: '19:00 – 21:00', activity: 'Ăn tối hải sản bè nổi vịnh Cát Bà', detail: 'Đi xuồng máy 5 phút ra bè nổi thưởng thức tu hài nướng mỡ hành, cá song hấp xì dầu.', cost: '~300.000 đ/người' }
        ]
      },
      {
        day: 3,
        title: 'Vịnh Lan Hạ – Tắm biển Cát Cò – Mua chả mực về nhà',
        routeSummary: 'Cát Bà → Bãi tắm Cát Cò → Vườn Quốc Gia / Lan Hạ → Về lại đất liền',
        timeline: [
          { time: '07:00 – 09:30', activity: 'Tắm sáng bãi Cát Cò 1–3 & đi cầu gỗ ven vách đá', detail: 'Biển buổi sáng cực trong, nước êm, đi dạo cung đường cầu gỗ nối giữa bãi 1 và bãi 3.', cost: 'Miễn phí' },
          { time: '10:00 – 12:30', activity: 'Trekking nhẹ Vườn Quốc gia Cát Bà hoặc tour nửa ngày Lan Hạ', detail: 'Chạy xe máy xuyên rừng xanh mướt lên đỉnh Ngự Lâm ngắm toàn cảnh đảo.', cost: '~120.000 đ/người' },
          { time: '13:00 – 14:30', activity: 'Ăn trưa & mua chả mực giã tay Thoan / Bá Kiến', detail: 'Trả phòng, mua 1kg chả mực đóng thùng đá (~480k–520k/kg) mang về làm quà.', cost: '~100.000 đ/người' },
          { time: '15:00 – 18:30', activity: 'Đi xe bus kết hợp tàu cao tốc về lại Hà Nội', detail: 'Nhà xe Cat Ba Express / Good Morning Cat Ba đưa thẳng về Phố Cổ Hà Nội.', cost: 'Đã tính vé khứ hồi' }
        ]
      }
    ]
  },
  {
    id: 'ninh-binh',
    name: 'Ninh Bình',
    country: 'Việt Nam',
    region: 'vietnam',
    subRegion: 'Đồng bằng Sông Hồng',
    tagline: 'Quần thể Di sản Tràng An, cánh đồng lúa vàng Tam Cốc và đỉnh Ngọa Long Hang Múa',
    description: 'Chỉ cách Hà Nội chưa đầy 2 giờ di chuyển, Ninh Bình sở hữu cảnh sắc sơn thủy hữu tình bậc nhất Việt Nam với hàng trăm ngọn núi đá vôi soi bóng xuống dòng sông Sào Khê xanh biếc. Đây là điểm đi ngắn ngày hoàn hảo để kết hợp đi đò xuyên hang động, đạp xe làng quê, thăm cố đô Hoa Lư và thưởng thức đặc sản dê núi.',
    image: 'https://images.unsplash.com/photo-1573790387438-4da905039392?auto=format&fit=crop&w=1000&q=80',
    gradient: 'linear-gradient(135deg, #2b9348 0%, #55a630 100%)',
    styles: ['mountain', 'culture', 'relax', 'food'],
    budgetTier: 'budget',
    flightCostVND: 450000,
    dailyCostVND: 800000,
    minDays: 2,
    maxDays: 3,
    recommendedDays: 2,
    bestSeasons: ['spring', 'summer', 'autumn'],
    bestMonths: [2, 3, 4, 5, 6, 9, 10, 11],
    rainyOrCautionMonths: [7, 8],
    companions: ['family', 'couple', 'friends', 'solo'],
    rating: 4.8,
    visaNote: 'Nội địa — Chỉ cần CCCD / VNeID',
    costSplit: { stay: 0.36, food: 0.27, transport: 0.15, activities: 0.22 },
    practicalGuide: {
      weatherSummary: 'Tháng 5–6 là thời điểm vàng: cánh đồng lúa Tam Cốc chín vàng rực rỡ và đầm sen dưới chân Hang Múa nở hồng thơm ngát (27–34°C). Tháng 2–4 mát mẻ lễ hội chùa Bái Đính; tháng 9–11 trời thu xanh trong cực dễ chịu.',
      airportAndArrival: 'Từ Hà Nội đi xe limousine (Tràng An Limousine, X.E Việt Nam) mất 1,5 – 2 tiếng trả tận homestay Tam Cốc/Tràng An: 160.000 – 200.000 đ/chiều. Tàu hỏa từ Ga Hà Nội đến Ga Ninh Bình (2h15p): 100.000 – 160.000 đ/vé ngồi mềm.',
      localTransport: 'Thuê xe máy ngay tại homestay Tam Cốc: 120.000 – 150.000 đ/ngày. Rất nhiều homestay cho mượn xe đạp miễn phí để đạp qua cánh đồng lúa Tam Cốc – Chùa Bích Động. Có taxi Mai Linh, Xanh SM hoạt động rộng rãi.',
      currencyAndSim: 'Chuyển khoản QR tiện lợi khắp nơi; nên cầm ít tiền mặt để mua nước dọc đường hoặc gửi tiền bồi dưỡng cô lái đò (tùy tâm 50.000 – 100.000 đ/thuyền nếu đi đò Tam Cốc).',
      stayAreas: [
        {
          area: 'Khu Tam Cốc – Bích Động (Xã Ninh Hải)',
          vibe: 'Tập trung hàng trăm bungalow & homestay view núi đá, đầm sen, sát bến thuyền Tam Cốc & quán ăn ngon',
          priceRange: '550.000 – 1.600.000 đ/đêm',
          bestFor: 'Cặp đôi, nhóm bạn, khách muốn đạp xe ngắm cảnh'
        },
        {
          area: 'Khu Tràng An – Hang Múa (Xã Ninh Xuân)',
          vibe: 'Yên tĩnh hơn Tam Cốc, không gian resort hòa mình vào núi đá vôi & hồ nước rộng',
          priceRange: '900.000 – 2.800.000 đ/đêm',
          bestFor: 'Gia đình nghỉ dưỡng cuối tuần'
        },
        {
          area: 'Trung tâm TP. Ninh Bình (Gần Phố cổ Hoa Lư)',
          vibe: 'Thuận tiện ăn uống bình dân, gần ga tàu và Phố cổ Hoa Lư lung linh về đêm',
          priceRange: '400.000 – 1.000.000 đ/đêm',
          bestFor: 'Gia đình đi tự túc tiết kiệm, di chuyển bằng tàu hỏa'
        }
      ],
      scamWarnings: [
        'Tại bến đò Tam Cốc, một số người bán hàng rong đi thuyền theo chèo kéo mua nước/quà cho cô lái đò hoặc gợi ý tiền tip cứng — bạn hoàn toàn không bắt buộc mua, chỉ bồi dưỡng tùy tâm sau chuyến đi nếu hài lòng.',
        'Đi Hang Múa nên gửi xe đúng bãi của khu du lịch (10.000 đ/xe máy), không rẽ vào bãi tự phát của người vẫy tay ngoài cổng vì hay bị chèo kéo giá gửi xe 30k–50k.',
        'Chùa Bái Đính rất rộng (hơn 500ha), hãy mua vé xe điện khứ hồi ngay tại cổng chính thay vì đi bộ dưới trời nắng.'
      ],
      packingChecklist: [
        'Giày thể thao ôm chân để leo gần 500 bậc đá lên đỉnh Ngọa Long (Hang Múa)',
        'Mũ rộng vành, kính râm & áo chống nắng khi ngồi đò Tràng An ngoài trời 2,5 tiếng',
        'Trang phục kín đáo (quần/váy qua gối) nếu vào chùa Bái Đính, Bích Động, Hoa Lư',
        'Thuốc xịt chống muỗi nếu ở bungalow gần đầm sen/ruộng lúa buổi tối'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Thuyền Quần thể Danh thắng Tràng An (Tuyến 1, 2 hoặc 3)', priceVND: 250000, note: 'Người lớn (ghép 4 người/thuyền, đi 2,5–3 tiếng). Khuyên chọn Tuyến 2 hoặc 3!' },
        { name: 'Khu du lịch Hang Múa (Đỉnh Ngọa Long & Đầm Sen)', priceVND: 100000, note: 'Mở cửa 06:00 – 19:00' },
        { name: 'Thuyền Tam Cốc – Bích Động', priceVND: 250000, note: 'Bao gồm vé danh thắng + vé đò người lớn' },
        { name: 'Chùa Bái Đính (Xe điện 2 chiều + Bảo Tháp)', priceVND: 150000, note: 'Vào chùa miễn phí; xe điện 100k khứ hồi + Bảo Tháp 50k' },
        { name: 'Cố đô Hoa Lư', priceVND: 20000, note: 'Tham quan Đền Vua Đinh & Đền Vua Lê' },
        { name: 'Vườn chim Thung Nham / Đầm Vân Long', priceVND: 150000, note: 'Thung Nham 150k (Đầm Vân Long riêng chỉ ~100k cả đò)' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Homestay / Bungalow Tam Cốc)', range: '400.000 – 750.000 đ/đêm', example: 'Tam Coc Garden Homestay, Chez Loan, Ninh Binh Panorama' },
        { tier: 'Tiêu chuẩn (Boutique Resort 4*)', range: '1.200.000 – 2.300.000 đ/đêm', example: 'Lalita Boutique Hotel, Tam Coc La Montagne, Hidden Charm' },
        { tier: 'Nghỉ dưỡng (Resort 5* giữa núi đá)', range: '3.200.000 – 7.000.000 đ/đêm', example: 'Emeralda Resort Vân Long, Tam Coc Garden Resort, Aravinda Resort' }
      ],
      transportCosts: [
        { item: 'Xe Limousine Hà Nội ↔ Tam Cốc/Tràng An', price: '160.000 – 200.000 đ/chiều/người' },
        { item: 'Thuê xe máy tại Ninh Bình', price: '120.000 – 150.000 đ/ngày' },
        { item: 'Thuê xe đạp dạo làng quê Tam Cốc', price: '50.000 đ/ngày (nhiều homestay miễn phí)' },
        { item: 'Taxi Tam Cốc ↔ Bến thuyền Tràng An (8km)', price: '130.000 – 160.000 đ/chiều' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Thịt dê núi tái chanh, dê nướng tảng & Cơm cháy sốt dê',
        priceRange: '220.000 – 320.000 đ/người',
        places: 'Nhà hàng Đức Dê (29 ngõ 458 Nguyễn Huệ) hoặc Chính Thư (Khê Thượng, Hoa Lư)',
        note: 'Thịt dê thả núi đá săn chắc, không hôi, chấm tương bần gừng kèm lá sung, chuối xanh và cơm cháy giòn rụm.'
      },
      {
        dish: 'Miến lươn Bà Phấn',
        priceRange: '45.000 – 60.000 đ/tô',
        places: 'Miến lươn Bà Phấn (995 Trần Hưng Đạo, TP. Ninh Bình)',
        note: 'Quán gia truyền hơn 50 năm với lươn cốm chiên giòn hoặc xào mềm, nước dùng xương lươn ngọt đậm.'
      },
      {
        dish: 'Bún chả quạt Ninh Bình',
        priceRange: '40.000 – 50.000 đ/suất',
        places: 'Bún chả Tình Mai (Số 7 Phạm Hồng Thái, TP. Ninh Bình)',
        note: 'Chả băm kẹp vỉ nướng nguyên tảng trên than hoa, ăn kèm dưa góp đu đủ giòn.'
      },
      {
        dish: 'Ốc núi hấp gừng sả',
        priceRange: '120.000 – 160.000 đ/đĩa',
        places: 'Các nhà hàng khu Tam Cốc / Đức Dê (ngon nhất tháng 4–8)',
        note: 'Ốc sống trong hang đá vôi ăn lá thuốc nên thịt giòn sần sật và thoang thoảng vị thảo mộc.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Quần thể Danh thắng Tràng An',
        area: 'Huyện Hoa Lư (cách TP. Ninh Bình 7km)',
        duration: '3 giờ',
        ticketText: '250.000 đ/người',
        bestTime: '07:30 – 10:30 (tránh nắng & đỡ xếp hàng)',
        desc: 'Ngồi thuyền nan đi xuyên qua các hang động ngập nước dài hàng trăm mét, ghé Hành Cung Vũ Lâm và Đền Trình.'
      },
      {
        name: 'Hang Múa — Đỉnh Ngọa Long',
        area: 'Thôn Khê Đầu Hạ, Ninh Xuân (cách Tam Cốc 4km)',
        duration: '2 giờ',
        ticketText: '100.000 đ/người',
        bestTime: '16:00 – 18:00 (đón hoàng hôn)',
        desc: 'Chinh phục 486 bậc thang đá mô phỏng Vạn Lý Trường Thành, thu trọn dòng sông Ngô Đồng và cánh đồng Tam Cốc vào tầm mắt.'
      },
      {
        name: 'Chùa Bích Động & Cánh đồng Tam Cốc',
        area: 'Xã Ninh Hải, Hoa Lư',
        duration: '1,5 – 2 giờ',
        ticketText: 'Chùa Bích Động miễn phí (gửi xe 10k)',
        bestTime: '08:00 – 10:00',
        desc: 'Ngôi chùa cổ 3 tầng tựa lưng vào vách núi đá vôi, cây cầu đá bắc qua đầm sen đẹp như phim cổ trang.'
      },
      {
        name: 'Phố cổ Hoa Lư (Hồ Kỳ Lân)',
        area: 'Số 1 Trần Hưng Đạo, TP. Ninh Bình',
        duration: '1,5 giờ',
        ticketText: 'Miễn phí vào cổng (thuyền hồ 100k)',
        bestTime: '18:30 – 21:00',
        desc: 'Không gian tái hiện văn hóa Đại Việt thế kỷ X với hàng trăm gian hàng làng nghề, đèn lồng và bảo tháp Tứ Ân rực sáng trên hồ.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Du thuyền Tràng An – Dê núi – Hoàng hôn đỉnh Hang Múa',
        routeSummary: 'Hà Nội → Bến Tràng An → Ăn trưa dê núi → Hang Múa → Phố cổ Hoa Lư',
        timeline: [
          { time: '07:00 – 08:45', activity: 'Di chuyển từ Hà Nội về Ninh Bình', detail: 'Xe limousine đón tận nơi, đưa thẳng tới khu vực Tràng An/Tam Cốc gửi đồ.', cost: 'Đã tính vé khứ hồi' },
          { time: '09:00 – 12:00', activity: 'Ngồi đò khám phá Tràng An (khuyên đi Tuyến 2 hoặc 3)', detail: 'Đi qua Hang Lấm, Hang Vạng, Đền Cao Sơn và Hành Cung Vũ Lâm — dòng nước trong vắt thấy tận rong rêu.', cost: '250.000 đ/người' },
          { time: '12:30 – 14:00', activity: 'Ăn trưa đặc sản Dê núi Chính Thư', detail: 'Thưởng thức dê tái chanh, dê nướng tảng, cơm cháy sốt dê rồi về bungalow Tam Cốc nhận phòng nghỉ trưa.', cost: '~250.000 đ/người' },
          { time: '16:00 – 18:00', activity: 'Leo 486 bậc Hang Múa đón hoàng hôn', detail: 'Chụp ảnh đầm sen dưới chân núi rồi leo lên đỉnh Ngọa Long ngắm mặt trời lặn xuống cánh đồng Tam Cốc.', cost: '100.000 đ/người' },
          { time: '19:00 – 21:30', activity: 'Dạo Phố cổ Hoa Lư & ăn vặt bánh mật, xôi trứng kiến', detail: 'Chụp ảnh tháp Tứ Ân lung linh trên hồ Kỳ Lân và thưởng thức trà sen.', cost: '~120.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Đạp xe Tam Cốc – Chùa Bích Động – Cố đô Hoa Lư / Chùa Bái Đính',
        routeSummary: 'Tam Cốc → Chùa Bích Động → Cố đô Hoa Lư → Chùa Bái Đính → Về Hà Nội',
        timeline: [
          { time: '07:00 – 08:30', activity: 'Đạp xe quanh cánh đồng Tam Cốc & thăm Chùa Bích Động', detail: 'Không khí sáng sớm trong lành, vắng khách, cực kỳ đẹp để chụp ảnh cổng chùa đá cổ kính.', cost: 'Miễn phí' },
          { time: '08:30 – 09:30', activity: 'Ăn sáng Miến lươn Bà Phấn & cà phê view đồng lúa', detail: 'Thưởng thức miến lươn đặc sản Ninh Bình hoặc ăn sáng tại homestay.', cost: '~60.000 đ/người' },
          { time: '10:00 – 12:30', activity: 'Thăm Cố đô Hoa Lư hoặc Chùa Bái Đính', detail: 'Chiêm bái Đền Vua Đinh, Vua Lê (hoặc đi Chùa Bái Đính ngắm hành lang 500 tượng La Hán & Bảo Tháp).', cost: '~150.000 đ/người' },
          { time: '13:00 – 14:30', activity: 'Ăn trưa bún chả quạt & mua cơm cháy làm quà', detail: 'Mua cơm cháy ruốc Đại Long/Hoàng Giang (45k–60k/gói) rồi trả phòng.', cost: '~90.000 đ/người' },
          { time: '15:30 – 17:30', activity: 'Lên xe limousine về lại Hà Nội', detail: 'Kết thúc chuyến đi 2 ngày 1 đêm nhẹ nhàng, nạp đầy năng lượng.', cost: 'Đã tính vé khứ hồi' }
        ]
      }
    ]
  },
  {
    id: 'moc-chau',
    name: 'Mộc Châu',
    country: 'Việt Nam',
    region: 'vietnam',
    subRegion: 'Tây Bắc (Sơn La)',
    tagline: 'Cao nguyên xanh mướt với đồi chè Trái Tim, thung lũng mận Nà Ka và mùa hoa trắng trời',
    description: 'Cao nguyên Mộc Châu cách Hà Nội chỉ 4 giờ lái xe, nổi tiếng với khí hậu mát dịu quanh năm và 4 mùa hoa quả luân phiên: hoa mận trắng muốt tháng 1–2, mùa hái mận hậu chín đỏ tháng 5–6, mùa hồng giòn & hoa cải trắng tháng 10–12. Lý tưởng cho chuyến đổi gió cuối tuần siêu tiết kiệm.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80',
    gradient: 'linear-gradient(135deg, #15803d 0%, #86efac 100%)',
    styles: ['mountain', 'relax', 'food', 'adventure'],
    budgetTier: 'budget',
    flightCostVND: 500000,
    dailyCostVND: 750000,
    minDays: 2,
    maxDays: 3,
    recommendedDays: 2,
    bestSeasons: ['spring', 'summer', 'winter'],
    bestMonths: [1, 2, 5, 6, 10, 11, 12],
    rainyOrCautionMonths: [7, 8],
    companions: ['couple', 'friends', 'family', 'solo'],
    rating: 4.7,
    visaNote: 'Nội địa — Chỉ cần CCCD / VNeID',
    costSplit: { stay: 0.35, food: 0.3, transport: 0.15, activities: 0.2 },
    practicalGuide: {
      weatherSummary: '15–26°C quanh năm, buổi tối se lạnh. Tháng 1–2 hoa mận & hoa đào bung nở trắng thung lũng Nà Ka; tháng 5–6 tự tay hái mận hậu chín mọng tại vườn; tháng 11–12 mùa hoa cải trắng, hoa dã quỳ và hồng chín.',
      airportAndArrival: 'Từ Hà Nội đi xe limousine 9–16 chỗ (Xuân Tráng, Nhật An, Mộc Châu Express) chạy theo Quốc lộ 6 qua Đèo Đá Trắng (Thung Khe) mất 4 – 4,5 tiếng: 230.000 – 260.000 đ/chiều, trả tận homestay.',
      localTransport: 'Thuê xe máy tại thị trấn Nông trường Mộc Châu (150.000 đ/ngày) để tự do chạy giữa Đồi chè Trái Tim, Rừng thông Bản Áng và Thác Nàng Tiên. Nhóm gia đình có thể thuê ô tô 7 chỗ bản địa khoảng 900.000 – 1.200.000 đ/ngày.',
      currencyAndSim: 'Chuyển khoản QR dùng được ở hầu hết quán ăn & vườn mận; vào sâu thác Nàng Tiên hoặc bản Hang Táu (làng nguyên thủy không điện/không sóng) nên chuẩn bị sẵn tiền mặt.',
      stayAreas: [
        {
          area: 'Khu Rừng thông Bản Áng (Xã Đông Sang)',
          vibe: 'Hồ nước phẳng lặng giữa rừng thông, nhiều homestay nhà gỗ/glamping xinh xắn, gần đồi dâu tây Chimi',
          priceRange: '500.000 – 1.400.000 đ/đêm',
          bestFor: 'Cặp đôi, nhóm bạn thích chụp ảnh & cắm trại'
        },
        {
          area: 'Thị trấn Nông trường Mộc Châu (Gần Đồi chè)',
          vibe: 'Gần các quán bê chao ngon, đồi chè Trái Tim và trục đường đi Nà Ka',
          priceRange: '400.000 – 1.100.000 đ/đêm',
          bestFor: 'Gia đình, người đi tự túc'
        },
        {
          area: 'Khu Resort Mộc Châu Island / Thảo Nguyên Resort',
          vibe: 'Khuôn viên rộng lớn, tích hợp Cầu Kính Bạch Long, trò chơi cảm giác mạnh & phòng nghỉ hiện đại',
          priceRange: '1.500.000 – 3.500.000 đ/đêm',
          bestFor: 'Gia đình có trẻ nhỏ, đoàn công ty'
        }
      ],
      scamWarnings: [
        'Mùa hoa mận hoặc mùa hái mận (T1–T2, T5–T6), cuối tuần hay cháy phòng và kẹt xe đường vào thung lũng Nà Ka — nên đặt phòng trước 2 tuần và đi Nà Ka trước 8h30 sáng.',
        'Đoạn đèo Thung Khe (Đèo Đá Trắng) trên QL6 thường có sương mù dày đặc về chiều tối, không nên tự lái xe máy quá muộn.',
        'Khi mua sữa bò tươi/bánh sữa Mộc Châu, nên ghé cửa hàng chính hãng Mộc Châu Milk hoặc Thảo Nguyên Farm để đảm bảo hạn sử dụng mới nhất.'
      ],
      packingChecklist: [
        'Áo khoác mỏng hoặc cardigan (tối & sáng sớm trời lạnh 14–18°C)',
        'Giày thể thao dễ di chuyển nếu đi Thác Nàng Tiên hoặc Làng nguyên thủy Hang Táu',
        'Váy màu trắng/be/đỏ cực nổi bật trên nền xanh đồi chè & rừng mận',
        'Tiền mặt lẻ 20k–50k để mua vé vào vườn hoa, vườn hồng, hái mận'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Đồi chè Trái Tim (Tân Lập)', priceVND: 0, note: 'Miễn phí tham quan (thuê trang phục dân tộc 50k–100k tùy chọn)' },
        { name: 'Rừng thông Bản Áng & Vườn dâu Chimi Farm', priceVND: 80000, note: 'Vé vào khu rừng thông 80k; Chimi Farm miễn phí vào cửa (hái dâu tính theo kg)' },
        { name: 'Thác Dải Yếm & Cầu Kính Tình Yêu', priceVND: 100000, note: 'Vé thác Dải Yếm 100k (đi thêm Cầu Kính Tình Yêu +100k)' },
        { name: 'Thung lũng mận Nà Ka (mùa hoa / mùa quả)', priceVND: 40000, note: 'Ăn mận tại vườn miễn phí, hái mang về ~40k–60k/kg' },
        { name: 'Cầu Kính Bạch Long (Mộc Châu Island)', priceVND: 650000, note: 'Cầu kính đi bộ dài nhất thế giới 632m (ngày thường 550k, cuối tuần 650k)' },
        { name: 'Thác Nàng Tiên (Xã Chiềng Khoa)', priceVND: 30000, note: 'Thác nước màu xanh ngọc bích tuyệt đẹp cách trung tâm 25km' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Homestay nhà gỗ / Bungalow)', range: '400.000 – 750.000 đ/đêm', example: 'Mama’s House, Nhà Ta Homestay, Bơ House Mộc Châu' },
        { tier: 'Tiêu chuẩn (Glamping / Resort 3–4*)', range: '1.000.000 – 1.800.000 đ/đêm', example: 'Thảo Nguyên Resort, Phoenix Mộc Châu, Fairy House' },
        { tier: 'Nghỉ dưỡng (Resort cao cấp)', range: '2.200.000 – 4.500.000 đ/đêm', example: 'Mộc Châu Island (Bullet Hotel), Glenda Tower Mộc Châu' }
      ],
      transportCosts: [
        { item: 'Xe Limousine Hà Nội ↔ Mộc Châu', price: '230.000 – 260.000 đ/chiều/người' },
        { item: 'Thuê xe máy tại Mộc Châu', price: '150.000 đ/ngày' },
        { item: 'Xe ôm dẫn đường vào Làng nguyên thủy Hang Táu', price: '150.000 đ/người khứ hồi' },
        { item: 'Thuê ô tô 7 chỗ đi tuyến Thác Nàng Tiên – Đồi chè', price: '900.000 – 1.200.000 đ/ngày' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Bê chao Mộc Châu & Cá suối chiên giòn',
        priceRange: '160.000 – 220.000 đ/người',
        places: 'Quán 64 (QL6, Thị trấn Nông trường) hoặc Nhà hàng Đông Hải (Trần Huy Liệu)',
        note: 'Thịt bê sữa non thái miếng chao nhanh trong chảo dầu sôi với gừng sả, bên ngoài thơm giòn, bên trong mềm ngọt chấm tương bần.'
      },
      {
        dish: 'Cá hồi tươi 6 món Mộc Châu',
        priceRange: '250.000 – 350.000 đ/người',
        places: 'Nhà hàng Cá Hồi Vườn Đào (QL6) hoặc Cá Hồi 64',
        note: 'Gỏi sashimi cá hồi, da cá hồi chiên giòn, cá hồi nướng giấy bạc và lẩu đầu cá hồi măng chua.'
      },
      {
        dish: 'Sữa chua nếp cẩm & Sữa bò tươi nóng',
        priceRange: '20.000 – 35.000 đ/phần',
        places: 'Mộc Châu Milk 181 hoặc Cửa hàng Sữa tươi Thảo Nguyên (QL6)',
        note: 'Sữa bò vắt mới trong ngày thanh ngọt, thơm béo tự nhiên.'
      },
      {
        dish: 'Cơm lam, gà nướng mắc khén & cải mèo luộc',
        priceRange: '150.000 – 200.000 đ/người',
        places: 'Nhà hàng Tuân Gù (244 Nguyễn Lương Bằng, Mộc Châu)',
        note: 'Hương vị chuẩn Tây Bắc, gà nướng da vàng óng chấm chẩm chéo thơm nồng.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Đồi chè Trái Tim & Thung lũng mận Nà Ka',
        area: 'Xã Tân Lập (cách thị trấn Nông trường 12km)',
        duration: '3 giờ',
        ticketText: 'Đồi chè miễn phí / Nà Ka 40.000 đ',
        bestTime: '07:00 – 09:30 (sương sớm tan dần)',
        desc: 'Những luống chè xanh mướt uốn hình trái tim nối tiếp thung lũng mận rộng hàng trăm ha.'
      },
      {
        name: 'Thác Nàng Tiên (Chiềng Khoa)',
        area: 'Xã Chiềng Khoa, Vân Hồ (cách trung tâm 25km)',
        duration: '2,5 giờ',
        ticketText: '30.000 đ/người',
        bestTime: '09:30 – 14:30 (nắng chiếu nước xanh ngọc)',
        desc: 'Thác 3 tầng đổ xuống hồ nước màu xanh ngọc bích trong vắt giữa núi rừng nguyên sinh.'
      },
      {
        name: 'Rừng thông Bản Áng & Chimi Farm',
        area: 'Xã Đông Sang (cách trung tâm 3km)',
        duration: '2 giờ',
        ticketText: '80.000 đ/người',
        bestTime: '15:30 – 17:30',
        desc: 'Hồ nước thơ mộng ví như Đà Lạt thu nhỏ của Tây Bắc, kết hợp hái dâu tây tươi và thưởng thức sinh tố dâu.'
      },
      {
        name: 'Làng nguyên thủy Hang Táu',
        area: 'Bản Tà Số 1, Chiềng Hắc (cách trung tâm 18km)',
        duration: '2,5 giờ',
        ticketText: '30.000 đ/người',
        bestTime: '09:00 – 15:00',
        desc: 'Thảo nguyên xanh mướt với 20 nóc nhà gỗ người H’Mông không điện, không internet — tách biệt hoàn toàn khỏi thế giới ồn ào.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Đèo Đá Trắng – Đồi chè Trái Tim – Thung lũng Nà Ka – Bê chao',
        routeSummary: 'Hà Nội → Đèo Đá Trắng → Đồi chè Trái Tim → Nà Ka → Bản Áng',
        timeline: [
          { time: '06:30 – 11:00', activity: 'Di chuyển Hà Nội – Mộc Châu, dừng check-in Đèo Đá Trắng', detail: 'Nghỉ chân 15 phút trên đèo Thung Khe ăn cơm lam, trứng nướng giữa núi đá trắng.', cost: '~30.000 đ/người' },
          { time: '11:30 – 13:00', activity: 'Ăn trưa Bê chao Quán 64 & nhận phòng Bản Áng', detail: 'Thưởng thức bê chao, cá suối chiên giòn, rau cải mèo luộc chấm trứng rồi nhận xe máy.', cost: '~180.000 đ/người' },
          { time: '14:00 – 16:30', activity: 'Đồi chè Trái Tim & Thung lũng mận Nà Ka / Vườn hồng', detail: 'Chạy tuyến đường Tân Lập siêu đẹp, chụp ảnh đồi chè xanh ngát và thưởng thức mận/hồng theo mùa.', cost: '~60.000 đ/người' },
          { time: '17:00 – 18:15', activity: 'Đón hoàng hôn tại Rừng thông Bản Áng & Chimi Farm', detail: 'Uống sinh tố dâu tây tươi, dạo quanh hồ thông lúc nắng tắt.', cost: '~130.000 đ/người' },
          { time: '19:30 – 21:30', activity: 'Tiệc nướng BBQ / Lẩu cá hồi tươi', detail: 'Ăn tối tại nhà hàng Cá Hồi Vườn Đào hoặc đặt set BBQ sân vườn ngay tại homestay.', cost: '~250.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Thác Nàng Tiên xanh ngọc – Cầu Kính / Hang Táu – Về Hà Nội',
        routeSummary: 'Bản Áng → Thác Nàng Tiên → Thác Dải Yếm / Hang Táu → Thị trấn → Hà Nội',
        timeline: [
          { time: '07:30 – 08:30', activity: 'Ăn sáng & uống sữa bò tươi nóng Mộc Châu', detail: 'Nạp năng lượng bằng phở/xôi Tây Bắc và cốc sữa bò tươi ấm nóng.', cost: '~50.000 đ/người' },
          { time: '09:00 – 11:30', activity: 'Khám phá Thác Nàng Tiên (Chiềng Khoa)', detail: 'Chạy 25km ngắm dòng thác 3 tầng màu ngọc bích, thuê bè tre chụp ảnh giữa hồ nước trong veo.', cost: '~60.000 đ/người' },
          { time: '12:00 – 13:30', activity: 'Ăn trưa Gà nướng mắc khén Tuân Gù', detail: 'Thưởng thức gà nướng, cơm lam, canh khoai sọ mán rồi trả phòng.', cost: '~160.000 đ/người' },
          { time: '14:00 – 15:30', activity: 'Ghé Thác Dải Yếm & mua đặc sản sữa, trà Ô Long', detail: 'Mua bánh sữa, sữa chua nếp cẩm, chè San Tuyết trước khi lên xe limousine lúc 16h00 về Hà Nội.', cost: '~150.000 đ/người' }
        ]
      }
    ]
  },
  {
    id: 'hue',
    name: 'Huế',
    country: 'Việt Nam',
    region: 'vietnam',
    subRegion: 'Bắc Trung Bộ (TP. Huế)',
    tagline: 'Cố đô di sản triều Nguyễn, sông Hương thơ mộng và kinh đô ẩm thực tinh tế giá siêu mềm',
    description: 'Huế quyến rũ bằng vẻ đẹp trầm mặc của Đại Nội Hoàng Thành, những lăng tẩm kiến trúc kiệt tác ẩn mình giữa đồi thông và nhịp sống chậm rãi bên dòng sông Hương. Không nơi nào ở Việt Nam có nền ẩm thực vừa phong phú, tinh tế từ món cung đình đến món hẻm dân dã mà giá lại bình dân đến thế.',
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1000&q=80',
    gradient: 'linear-gradient(135deg, #6d28d9 0%, #a855f7 100%)',
    styles: ['culture', 'food', 'relax'],
    budgetTier: 'budget',
    flightCostVND: 1700000,
    dailyCostVND: 750000,
    minDays: 2,
    maxDays: 4,
    recommendedDays: 3,
    bestSeasons: ['spring', 'summer'],
    bestMonths: [1, 2, 3, 4, 5, 6, 7, 8],
    rainyOrCautionMonths: [10, 11, 12],
    companions: ['solo', 'couple', 'family', 'friends'],
    rating: 4.8,
    visaNote: 'Nội địa — Chỉ cần CCCD / VNeID',
    costSplit: { stay: 0.34, food: 0.3, transport: 0.14, activities: 0.22 },
    practicalGuide: {
      weatherSummary: 'Tháng 1–4 (19–28°C) mát mẻ, khô ráo, đẹp nhất năm; tháng 5–8 nắng khá gắt (32–37°C) nhưng cực hợp đi biển Lăng Cô, Thuận An & phá Tam Giang. Tháng 10–11 thường có mưa dầm đặc trưng xứ Huế.',
      airportAndArrival: 'Sân bay Phú Bài (HUI) cách trung tâm TP. Huế 15km (~25 phút). Xe buýt sân bay (tuyến 02/bus trung tâm): 50.000 đ/lượt; Taxi/Grab/Xanh SM về trung tâm phố Tây: 200.000 – 250.000 đ/xe 4 chỗ. Đi tàu hỏa Thống Nhất hoặc tàu du lịch "Kết nối di sản miền Trung" Huế – Đà Nẵng qua đèo Hải Vân (3 tiếng, ~180.000 đ) cực kỳ đáng trải nghiệm!',
      localTransport: 'Thuê xe máy 100.000 – 130.000 đ/ngày cực tiện đi tuyến các Lăng tẩm & Đồi Vọng Cảnh. Trong nội thành Grab, Xanh SM rất rẻ; có xe buýt 2 tầng City Tour (150.000 đ) và xích lô dạo quanh Kinh Thành.',
      currencyAndSim: 'QR chuyển khoản phổ biến, tuy nhiên các gánh chè hẻm, quán bánh bèo – cơm hến lâu đời vẫn chuộng tiền mặt lẻ 10k–50k.',
      stayAreas: [
        {
          area: 'Khu Phố Tây (Phạm Ngũ Lão – Võ Thị Sáu – Chu Văn An)',
          vibe: 'Trung tâm bờ Nam sông Hương, tập trung khách sạn đẹp, quán cà phê, phố đi bộ đêm sôi động',
          priceRange: '500.000 – 1.500.000 đ/đêm',
          bestFor: 'Khách đi lần đầu, nhóm bạn, cặp đôi'
        },
        {
          area: 'Ven sông Hương (Đường Lê Lợi – Bến Nghé)',
          vibe: 'Khách sạn 4–5* di sản nhìn thẳng ra sông Hương & cầu Trường Tiền, đi bộ tới cầu gỗ Lim',
          priceRange: '1.400.000 – 4.500.000 đ/đêm',
          bestFor: 'Gia đình, nghỉ dưỡng sang trọng'
        },
        {
          area: 'Khu Thủy Biều / Đồi Thiên An (Ngoại ô xanh)',
          vibe: 'Eco-lodge vườn thanh trà yên bình, gần các lăng tẩm và làng hương',
          priceRange: '800.000 – 2.200.000 đ/đêm',
          bestFor: 'Người thích nghỉ dưỡng chữa lành, yên tĩnh'
        }
      ],
      scamWarnings: [
        'Đi xích lô dạo Kinh Thành hoặc nghe ca Huế trên thuyền rồng nên chốt giá trọn gói rõ ràng (hoặc mua vé thuyền rồng niêm yết 100.000 – 150.000 đ/khách tại Bến Tòa Khâm).',
        'Khi mua đặc sản mè xửng, tôm chua, dầu tràm ở Chợ Đông Ba nên hỏi giá và trả giá nhẹ (hoặc mua tại cửa hàng niêm yết giá như Mè Xửng Thiên Hương, Dầu tràm Cung Đình).',
        'Mua vé tuyến combo Đại Nội + 2 hoặc 3 Lăng ngay tại quầy vé Ngọ Môn (hoặc đặt online) giúp tiết kiệm tới 20–30% so với mua lẻ từng điểm.'
      ],
      packingChecklist: [
        'Áo dài / trang phục nhã nhặn lịch sự chụp ảnh cực hợp trong Đại Nội và Lăng tẩm',
        'Giày bệt êm chân vì đi bộ trong Đại Nội mất 2–3 tiếng (diện tích rất rộng)',
        'Ô che nắng/mưa gọn nhẹ và quạt cầm tay nếu đi mùa hè',
        'Tiền mặt mệnh giá nhỏ 10k–50k để oanh tạc hàng chục món ăn vặt xứ Huế'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Combo Di sản: Đại Nội + Lăng Minh Mạng + Lăng Tự Đức + Lăng Khải Định', priceVND: 530000, note: 'Combo 4 điểm tiết kiệm nhất, có giá trị trong 2 ngày' },
        { name: 'Đại Nội Huế — Hoàng Thành (vé lẻ)', priceVND: 200000, note: 'Mở cửa 07:00 – 17:30 (tối cuối tuần có mở Đại Nội về đêm)' },
        { name: 'Lăng Khải Định / Lăng Tự Đức / Lăng Minh Mạng (vé lẻ)', priceVND: 150000, note: '150.000 đ mỗi lăng nếu mua lẻ' },
        { name: 'Nghe Ca Huế trên thuyền rồng sông Hương', priceVND: 150000, note: 'Xuất phát 19h00 & 20h00 tại Bến Tòa Khâm (~45–60 phút)' },
        { name: 'Chùa Thiên Mụ, Đồi Vọng Cảnh, Làng hương Thủy Xuân', priceVND: 0, note: 'Miễn phí vào tham quan' },
        { name: 'Đi đò ngắm bình minh / hoàng hôn Đầm Chuồn (Phá Tam Giang)', priceVND: 250000, note: 'Thuê thuyền 2–4 người ~250k/chuyến (chia ra ~70k–120k/người)' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Homestay / Khách sạn 2–3*)', range: '350.000 – 650.000 đ/đêm', example: 'Deja Vu Homestay, Hue Serene Palace, Timothy Homestay' },
        { tier: 'Tiêu chuẩn (Khách sạn 4* trung tâm)', range: '950.000 – 1.800.000 đ/đêm', example: 'Eldora Hotel, White Lotus Hotel, Senna Hue' },
        { tier: 'Nghỉ dưỡng (Khách sạn 5* di sản / Resort)', range: '2.800.000 – 6.500.000 đ/đêm', example: 'Azerai La Residence Hue, Vedana Lagoon, Pilgrimage Village' }
      ],
      transportCosts: [
        { item: 'Taxi sân bay Phú Bài ↔ Trung tâm TP. Huế', price: '200.000 – 250.000 đ/chuyến 4 chỗ' },
        { item: 'Thuê xe máy tại TP. Huế', price: '100.000 – 130.000 đ/ngày' },
        { item: 'Tàu hỏa du lịch Huế ↔ Đà Nẵng (qua đèo Hải Vân)', price: '180.000 – 210.000 đ/vé' },
        { item: 'Thuê ô tô 4 chỗ đi trọn tuyến 3 Lăng + Chùa Thiên Mụ', price: '650.000 – 800.000 đ/ngày' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Bún bò Huế chuẩn vị',
        priceRange: '35.000 – 55.000 đ/tô',
        places: 'Bún bò Mệ Kéo (20 Bạch Đằng) hoặc Bún bò Bà Tuyết (47 Nguyễn Công Trứ)',
        note: 'Nước dùng thơm dịu mắm ruốc Huế và sả, chả cua ngọt, giò heo mềm béo.'
      },
      {
        dish: 'Cơm hến – Bún hến – Mì hến',
        priceRange: '15.000 – 25.000 đ/tô',
        places: 'Cơm hến Hoa Đông (64 Kiệt 7 Ưng Bình, Cồn Hến) hoặc Quán Nhỏ (9 Ngô Quyền)',
        note: 'Cơm nguội trộn hến xào, tóp mỡ giòn, đậu phộng, dọc mùng, ruốc và bát nước hến luộc gừng nóng hổi.'
      },
      {
        dish: 'Bánh bèo – Nậm – Lọc – Ram ít',
        priceRange: '30.000 – 60.000 đ/người',
        places: 'Quán Bà Đỏ (08 Nguyễn Bỉnh Khiêm) hoặc Hàng Me (12 Võ Thị Sáu)',
        note: 'Bánh lọc gói lá chuối tôm thịt trong veo, bánh bèo chén rắc tôm chấy và da heo chiên giòn.'
      },
      {
        dish: 'Cà phê muối gốc Huế & Chè Hẻm 20 món',
        priceRange: '15.000 – 25.000 đ/ly',
        places: 'Cà phê Muối (142 Đặng Thái Thân / 10 Nguyễn Lương Bằng) & Chè Hẻm (1 Kiệt 29 Hùng Vương)',
        note: 'Ly cà phê phin nhỏ giọt hòa cùng kem sữa mặn béo ngậy; chè bột lọc heo quay mặn ngọt độc lạ nhất Việt Nam.'
      },
      {
        dish: 'Bánh ép Huế & Bánh khoái',
        priceRange: '25.000 – 45.000 đ/người',
        places: 'Bánh ép Gia Di (52 Bà Triệu) & Bánh khoái Lạc Thiện (6 Đinh Tiên Hoàng)',
        note: 'Bánh bột lọc ép nóng với trứng, pate, thịt heo cuốn rau sống chấm nước mắm chua ngọt.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Đại Nội Huế (Hoàng Thành & Tử Cấm Thành)',
        area: 'Đường 23/8, phường Thuận Hòa (bờ Bắc sông Hương)',
        duration: '2,5 – 3 giờ',
        ticketText: '200.000 đ (hoặc dùng combo 530k)',
        bestTime: '07:30 – 10:30',
        desc: 'Ngọ Môn, Điện Thái Hòa vừa đại trùng tu dát vàng lộng lẫy, Cung Diên Thọ và Điện Kiến Trung mang đậm dấu ấn vàng son triều Nguyễn.'
      },
      {
        name: 'Lăng Khải Định (Ứng Lăng)',
        area: 'Xã Thủy Bằng (cách trung tâm 10km)',
        duration: '1 – 1,5 giờ',
        ticketText: '150.000 đ (có trong combo)',
        bestTime: '14:00 – 16:00',
        desc: 'Độc đáo nhất trong các lăng tẩm Huế với nghệ thuật khảm sành sứ, thủy tinh tinh xảo kết hợp kiến trúc Á – Âu.'
      },
      {
        name: 'Lăng Tự Đức & Làng hương Thủy Xuân',
        area: 'Đường Huyền Trân Công Chúa (cách trung tâm 6km)',
        duration: '2 giờ',
        ticketText: 'Lăng 150k / Làng hương miễn phí',
        bestTime: '08:30 – 11:00',
        desc: 'Lăng tẩm nên thơ nhất bên hồ Lưu Khiêm đầy sen và rừng thông, cách đó 5 phút là làng làm hương trầm rực rỡ sắc màu.'
      },
      {
        name: 'Đầm Chuồn (Phá Tam Giang) & Rừng ngập mặn Rú Chá',
        area: 'Huyện Phú Vang (cách trung tâm 12km)',
        duration: '2,5 giờ',
        ticketText: 'Thuyền đầm ~250k/chuyến',
        bestTime: '05:30 – 07:30 hoặc 16:00 – 18:00',
        desc: 'Hệ đầm phá lớn nhất Đông Nam Á, ngắm hoàng hôn dát vàng mặt nước và thưởng thức bánh xèo cá kình tươi ngay trên nhà chòi.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Hoàng Thành Đại Nội – Chùa Thiên Mụ – Sông Hương về đêm',
        routeSummary: 'Bún bò sáng → Đại Nội → Cà phê muối → Chùa Thiên Mụ → Cầu gỗ Lim',
        timeline: [
          { time: '07:00 – 08:00', activity: 'Ăn sáng Bún bò Bà Tuyết & uống Cà phê Muối 142 Đặng Thái Thân', detail: 'Khởi động ngày đầu bằng hai biểu tượng ẩm thực Huế ngay gần cổng Đại Nội.', cost: '~65.000 đ/người' },
          { time: '08:15 – 11:15', activity: 'Tham quan Đại Nội Huế (mua vé Combo 4 điểm)', detail: 'Thuê tai nghe thuyết minh tự động hoặc đi qua Ngọ Môn, Điện Thái Hòa, Điện Kiến Trung, Cung Trường Sanh.', cost: '530.000 đ/người (vé 2 ngày)' },
          { time: '12:00 – 13:30', activity: 'Ăn trưa Bánh bèo – Nậm – Lọc Quán Bà Đỏ', detail: 'Nghỉ trưa tại khách sạn khu bờ Nam sau buổi sáng đi bộ nhiều.', cost: '~65.000 đ/người' },
          { time: '15:30 – 17:30', activity: 'Thăm Chùa Thiên Mụ & ngắm hoàng hôn cầu gỗ Lim', detail: 'Chạy dọc đường Lê Duẩn – Kim Long ngắm tháp Phước Duyên 7 tầng, sau đó đi dạo cầu gỗ Lim ven sông Hương.', cost: 'Miễn phí' },
          { time: '19:00 – 21:30', activity: 'Nghe Ca Huế trên sông Hương & ăn Chè Hẻm', detail: 'Lên thuyền rồng từ bến Tòa Khâm thả hoa đăng, tối ăn bánh ép Gia Di và chè bột lọc heo quay.', cost: '~210.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Hành trình Lăng tẩm – Làng hương – Đồi Vọng Cảnh',
        routeSummary: 'Cồn Hến → Làng hương Thủy Xuân → Lăng Tự Đức → Lăng Khải Định → Lăng Minh Mạng',
        timeline: [
          { time: '07:30 – 08:30', activity: 'Ăn sáng Cơm hến Hoa Đông tại Cồn Hến', detail: 'Thưởng thức tô cơm hến chuẩn gốc chỉ 20k cùng ly nước đậu ván thơm mát.', cost: '~30.000 đ/người' },
          { time: '09:00 – 11:30', activity: 'Làng hương Thủy Xuân & Lăng Tự Đức', detail: 'Check-in bó hương ngũ sắc, ghé Lăng Tự Đức thơ mộng bên hồ sen (dùng vé combo).', cost: 'Đã gồm vé combo' },
          { time: '12:00 – 13:30', activity: 'Ăn trưa Cơm niêu / Chay Liên Hoa (03 Lê Quý Đôn)', detail: 'Trải nghiệm ẩm thực chay cung đình Huế tinh tế và thanh mát.', cost: '~90.000 đ/người' },
          { time: '14:30 – 17:30', activity: 'Lăng Khải Định – Lăng Minh Mạng – Đồi Vọng Cảnh', detail: 'Chiêm ngưỡng cung Thiên Định lộng lẫy ở Lăng Khải Định, rồi lên Đồi Vọng Cảnh đón nắng chiều trên khúc uốn sông Hương.', cost: 'Đã gồm vé combo' },
          { time: '19:00 – 21:00', activity: 'Ăn tối Bánh khoái Lạc Thiện & dạo Phố Tây', detail: 'Ngồi quán vỉa hè khu Chu Văn An uống bia Huda lạnh và thưởng thức không khí đêm Huế.', cost: '~140.000 đ/người' }
        ]
      },
      {
        day: 3,
        title: 'Phá Tam Giang – Chợ Đông Ba mua đặc sản – Tạm biệt cố đô',
        routeSummary: 'Rú Chá → Đầm Chuồn (Phá Tam Giang) → Chợ Đông Ba → Sân bay / Ga Huế',
        timeline: [
          { time: '07:00 – 10:30', activity: 'Khám phá Rừng ngập mặn Rú Chá & Đầm Chuồn', detail: 'Chạy 12km ra phá Tam Giang đi thuyền đầm, ăn sáng bánh xèo cá kình và hải sản tươi ngay trên nhà chòi.', cost: '~200.000 đ/người' },
          { time: '11:30 – 13:30', activity: 'Ghé Chợ Đông Ba & Cửa hàng Mè Xửng Thiên Hương', detail: 'Mua mè xửng, mắm tôm chua Cô Ri, trà cung đình Đức Phượng và dầu tràm về làm quà.', cost: '~150.000 đ/người' },
          { time: '14:30 – 16:00', activity: 'Di chuyển ra Sân bay Phú Bài hoặc lên tàu đi Đà Nẵng', detail: 'Kết thúc chuyến hành trình cố đô trọn vẹn.', cost: '~120.000 đ/người' }
        ]
      }
    ]
  },
  {
    id: 'da-nang',
    name: 'Đà Nẵng',
    country: 'Việt Nam',
    region: 'vietnam',
    subRegion: 'Nam Trung Bộ',
    tagline: 'Thành phố đáng sống với bãi biển Mỹ Khê, bán đảo Sơn Trà, Cầu Rồng và Bà Nà Hills',
    description: 'Đà Nẵng hội tụ đủ mọi yếu tố cho một kỳ nghỉ hoàn hảo và dễ đi nhất Việt Nam: bãi biển Mỹ Khê cát mịn sạch đẹp, núi non bán đảo Sơn Trà xanh rì, khu du lịch Bà Nà Hills với Cầu Vàng nổi tiếng toàn cầu, hạ tầng hiện đại và ẩm thực miền Trung giá cực mềm.',
    image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1000&q=80',
    gradient: 'linear-gradient(135deg, #0284c7 0%, #f59e0b 100%)',
    styles: ['beach', 'city', 'food', 'relax'],
    budgetTier: 'budget',
    flightCostVND: 1800000,
    dailyCostVND: 1050000,
    minDays: 3,
    maxDays: 5,
    recommendedDays: 3,
    bestSeasons: ['spring', 'summer'],
    bestMonths: [2, 3, 4, 5, 6, 7, 8],
    rainyOrCautionMonths: [10, 11, 12],
    companions: ['family', 'couple', 'friends', 'solo'],
    rating: 4.8,
    visaNote: 'Nội địa — Chỉ cần CCCD / VNeID',
    costSplit: { stay: 0.34, food: 0.25, transport: 0.14, activities: 0.27 },
    practicalGuide: {
      weatherSummary: 'Tháng 3–8 (25–34°C) nắng rực rỡ, biển êm xanh ngắt, đẹp nhất để tắm biển và đi Bà Nà (trên đỉnh Bà Nà luôn mát 18–23°C). Tháng 10–11 thường có mưa lớn & áp thấp nhiệt đới miền Trung.',
      airportAndArrival: 'Sân bay Quốc tế Đà Nẵng (DAD) nằm ngay trong nội thành — chỉ cách biển Mỹ Khê 5km (~10–15 phút). Grab/Xanh SM từ sân bay về biển Mỹ Khê chỉ 70.000 – 110.000 đ/chuyến 4 chỗ!',
      localTransport: 'Thuê xe máy giao tận sân bay/khách sạn: 100.000 – 130.000 đ/ngày. Đi Bà Nà Hills (cách trung tâm 25km) nên đặt xe ghép/ô tô khứ hồi 350.000 – 450.000 đ/xe 4 chỗ hoặc xe buýt du lịch Bà Nà để khỏi mệt.',
      currencyAndSim: 'Hạ tầng thanh toán hiện đại, QR & thẻ dùng khắp nơi từ quán vỉa hè đến chợ Hàn, chợ Cồn. Sóng 5G phủ rộng toàn thành phố.',
      stayAreas: [
        {
          area: 'Khu Biển Mỹ Khê – Võ Nguyên Giáp / Phố Tây An Thượng',
          vibe: 'Đi bộ 2 phút ra biển tắm sáng, ngập tràn quán cà phê đẹp, hải sản tươi & khách sạn 3–5* giá mềm',
          priceRange: '550.000 – 1.800.000 đ/đêm',
          bestFor: 'Mọi đối tượng: cặp đôi, nhóm bạn, gia đình'
        },
        {
          area: 'Ven sông Hàn – Đường Bạch Đằng / Trần Hưng Đạo',
          vibe: 'View trực diện Cầu Rồng, Cầu Sông Hàn, gần chợ Hàn và các quán ăn bản địa nổi tiếng',
          priceRange: '700.000 – 2.200.000 đ/đêm',
          bestFor: 'Người thích xem Cầu Rồng phun lửa, mua sắm & đi ăn đêm'
        },
        {
          area: 'Bán đảo Sơn Trà – Bãi biển Non Nước (Ngũ Hành Sơn)',
          vibe: 'Chuỗi resort 5* bãi biển riêng tuyệt đẹp, yên tĩnh đẳng cấp quốc tế',
          priceRange: '3.200.000 – 12.000.000 đ/đêm',
          bestFor: 'Nghỉ dưỡng cao cấp, gia đình nhiều thế hệ'
        }
      ],
      scamWarnings: [
        'Cầu Rồng chỉ phun lửa và phun nước vào lúc 21h00 tối Thứ Sáu, Thứ Bảy và Chủ Nhật hàng tuần (và dịp lễ lớn) — nên đứng ở đầu cầu phía đường Trần Hưng Đạo để xem rõ nhất.',
        'Khi đi Bán đảo Sơn Trà (từ Chùa Linh Ứng lên Đỉnh Bàn Cờ), tuyệt đối KHÔNG đi xe tay ga vì dốc rất đứng, dễ cháy phanh khi đổ đèo (đã có quy định cấm xe tay ga đoạn lên đỉnh).',
        'Đi Bà Nà Hills nên mua combo vé cáp treo + buffet trưa trước 1 ngày qua đại lý/app để rẻ hơn mua tại cổng và không phải xếp hàng.'
      ],
      packingChecklist: [
        'Đồ bơi, kính râm và kem chống nắng cho biển Mỹ Khê',
        'Áo khoác gió nhẹ khi lên đỉnh Bà Nà Hills (chiều tối hay có sương lạnh)',
        'Giày thể thao êm chân vì Bà Nà Hills & Ngũ Hành Sơn đi bộ rất nhiều',
        'Mũ nón & đồ lịch sự khi viếng Chùa Linh Ứng Sơn Trà'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Sun World Bà Nà Hills (Vé cáp treo người lớn)', priceVND: 950000, note: 'Combo gồm buffet trưa ~1.250.000 đ/người (trẻ em 750k)' },
        { name: 'Danh thắng Ngũ Hành Sơn (Thủy Sơn + Động Âm Phủ)', priceVND: 60000, note: '40k Thủy Sơn + 20k Động Âm Phủ (thang máy kính 15k/lượt)' },
        { name: 'Du thuyền sông Hàn ngắm Cầu Rồng phun lửa (45–60 phút)', priceVND: 150000, note: 'Khởi hành 20h00 từ bến du thuyền sông Hàn' },
        { name: 'Công viên Suối khoáng nóng Núi Thần Tài', priceVND: 450000, note: 'Gói phổ thông tắm khoáng, công viên nước, sông lười' },
        { name: 'Chùa Linh Ứng Sơn Trà, Biển Mỹ Khê, Cầu Tình Yêu', priceVND: 0, note: 'Miễn phí tham quan 100%' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Khách sạn 3* gần biển Mỹ Khê)', range: '400.000 – 750.000 đ/đêm', example: 'Sea Near Me Hotel, Minh Boutique, Haian Riverfront mini' },
        { tier: 'Tiêu chuẩn (Khách sạn 4–5* view biển / sông Hàn)', range: '1.100.000 – 2.200.000 đ/đêm', example: 'Sala Danang Beach, Haian Beach Hotel, Novotel Danang' },
        { tier: 'Nghỉ dưỡng (Resort 5* biển Non Nước / Sơn Trà)', range: '3.500.000 – 14.000.000 đ/đêm', example: 'Furama Resort, Hyatt Regency, InterContinental Danang Sun Peninsula' }
      ],
      transportCosts: [
        { item: 'Grab/Xanh SM Sân bay Đà Nẵng ↔ Biển Mỹ Khê', price: '70.000 – 110.000 đ/chuyến' },
        { item: 'Thuê xe máy tại Đà Nẵng', price: '100.000 – 130.000 đ/ngày' },
        { item: 'Xe ô tô 4 chỗ khứ hồi Đà Nẵng ↔ Bà Nà Hills', price: '400.000 – 500.000 đ/xe (chờ cả ngày)' },
        { item: 'Xe ô tô 4 chỗ Đà Nẵng ↔ Phố cổ Hội An (30km)', price: '280.000 – 350.000 đ/chiều' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Mì Quảng ếch / gà / tôm thịt',
        priceRange: '35.000 – 55.000 đ/tô',
        places: 'Mì Quảng Bà Mua (95A Nguyễn Tri Phương) hoặc Mì Quảng 1A (1A Hải Phòng)',
        note: 'Sợi mì dày mềm, ít nước nhưn đậm đà, ăn kèm bánh tráng mè nướng giòn, rau sống Trà Quế và ớt xanh.'
      },
      {
        dish: 'Bánh tráng cuốn thịt heo 2 đầu da',
        priceRange: '90.000 – 140.000 đ/suất',
        places: 'Quán Mậu (35 Đỗ Thúc Tịnh) hoặc Bánh tráng Bà Hường (460 Đường 2/9)',
        note: 'Thịt heo luộc lát dài có lớp mỡ da giòn hai đầu, cuốn bánh ướt + rau sống chấm mắm nêm dứa bằm cực đỉnh.'
      },
      {
        dish: 'Hải sản tươi sống ven biển Mỹ Khê',
        priceRange: '250.000 – 450.000 đ/người',
        places: 'Hải sản Năm Đảnh (139/59/38 Trần Quang Khải — siêu rẻ) hoặc Bé Mặn (Lô 8 Võ Nguyên Giáp)',
        note: 'Chip chip hấp sả, ốc hương sốt trứng muối, mực cơm hấp gừng tươi rói bắt tại bể.'
      },
      {
        dish: 'Bánh xèo nem lụi & Chợ Cồn',
        priceRange: '40.000 – 75.000 đ/người',
        places: 'Bánh xèo Bà Dưỡng (K280/23 Hoàng Diệu) & Khu ẩm thực Chợ Cồn (290 Hùng Vương)',
        note: 'Bánh xèo vỏ giòn rụm chấm nước lèo gan đậu phộng béo thơm; Chợ Cồn nổi tiếng ốc hút, kem bơ Cô Vân, bánh bèo.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Sun World Bà Nà Hills & Cầu Vàng',
        area: 'Hòa Ninh, Hòa Vang (cách trung tâm 25km)',
        duration: '6 – 7 giờ (trọn 1 ngày)',
        ticketText: '950.000 đ (combo buffet 1.250k)',
        bestTime: 'Đi chuyến cáp đầu 08:00 để chụp Cầu Vàng vắng người',
        desc: 'Cầu Vàng nâng đỡ bởi đôi bàn tay đá khổng lồ, Làng Pháp cổ kính, Hầm rượu Debay, vườn hoa Le Jardin và công viên giải trí Fantasy Park.'
      },
      {
        name: 'Bán đảo Sơn Trà & Chùa Linh Ứng',
        area: 'Phường Thọ Quang, Sơn Trà (cách Mỹ Khê 9km)',
        duration: '2,5 giờ',
        ticketText: 'Miễn phí',
        bestTime: '15:30 – 18:00 (đón hoàng hôn trên biển)',
        desc: 'Tượng Phật Quan Âm cao nhất Việt Nam (67m) hướng ra biển Đông, đường ven biển Bãi Bụt tuyệt đẹp có cơ hội thấy Voọc chà vá chân nâu.'
      },
      {
        name: 'Bãi biển Mỹ Khê & Chợ đêm Sơn Trà',
        area: 'Đường Võ Nguyên Giáp & đầu Cầu Rồng',
        duration: '2 – 3 giờ',
        ticketText: 'Miễn phí',
        bestTime: '05:30 – 07:30 tắm biển sáng / 19:30 – 22:00 chợ đêm',
        desc: 'Một trong những bãi biển quyến rũ nhất hành tinh với sóng êm, cát mịn và hệ thống bar/cà phê biển sôi động.'
      },
      {
        name: 'Danh thắng Ngũ Hành Sơn',
        area: '81 Huyền Trân Công Chúa (trên đường đi Hội An)',
        duration: '2 giờ',
        ticketText: '60.000 đ/người',
        bestTime: '08:00 – 10:30',
        desc: '5 ngọn núi đá cẩm thạch kỳ vĩ với Động Huyền Không ngập ánh nắng xuyên đỉnh hang, chùa Tam Thai và làng đá mỹ nghệ Non Nước.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Biển Mỹ Khê – Chùa Linh Ứng Sơn Trà – Cầu Rồng về đêm',
        routeSummary: 'Sân bay DAD → Mì Quảng → Biển Mỹ Khê → Bán đảo Sơn Trà → Cầu Rồng',
        timeline: [
          { time: '09:00 – 10:30', activity: 'Đáp sân bay Đà Nẵng & ăn sáng Mì Quảng 1A', detail: 'Đi Grab 10 phút từ sân bay về ăn mì Quảng tôm thịt, gửi đồ tại khách sạn gần biển Mỹ Khê.', cost: '~60.000 đ/người' },
          { time: '11:30 – 14:00', activity: 'Ăn trưa Bánh tráng cuốn thịt heo Quán Mậu & nhận phòng', detail: 'Thưởng thức đặc sản số 1 Đà Nẵng rồi nghỉ trưa tránh nắng.', cost: '~120.000 đ/người' },
          { time: '15:00 – 17:30', activity: 'Khám phá Bán đảo Sơn Trà & Chùa Linh Ứng', detail: 'Chạy dọc đường Hoàng Sa lên viếng Chùa Linh Ứng, ghé quán cà phê Sơn Trà Marina ngắm biển xanh kiểu Santorini.', cost: '~75.000 đ/người' },
          { time: '17:45 – 18:45', activity: 'Tắm biển Mỹ Khê lúc chiều mát', detail: 'Hòa mình vào làn nước trong mát và đi dạo bãi cát dài.', cost: 'Miễn phí' },
          { time: '19:30 – 22:00', activity: 'Ăn hải sản Năm Đảnh / Bé Mặn & xem Cầu Rồng phun lửa', detail: 'Ăn hải sản tươi rồi ra Cầu Tình Yêu & Chợ đêm Sơn Trà (21h00 T6–CN xem Cầu Rồng phun lửa).', cost: '~280.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Trọn ngày trên đỉnh Bà Nà Hills — Đường lên tiên cảnh',
        routeSummary: 'Mỹ Khê → Cáp treo Bà Nà → Cầu Vàng → Làng Pháp → Fantasy Park → Về biển',
        timeline: [
          { time: '07:15 – 08:15', activity: 'Khởi hành sớm đi Sun World Bà Nà Hills', detail: 'Đi ô tô riêng/xe ghép 40 phút tới chân núi để lên chuyến cáp treo sớm nhất tránh đông.', cost: '~150.000 đ/người (xe chia nhóm)' },
          { time: '08:30 – 11:30', activity: 'Check-in Cầu Vàng – Vườn hoa Le Jardin – Hầm rượu Debay', detail: 'Chụp ảnh Cầu Vàng trong nắng sớm, đi tàu hỏa leo núi khám phá vườn hoa châu Âu.', cost: '1.250.000 đ (combo vé + buffet)' },
          { time: '12:00 – 13:30', activity: 'Ăn trưa Buffet quốc tế tại Làng Pháp', detail: 'Thưởng thức buffet đa dạng Á – Âu và nghỉ chân trong tiết trời 20°C mát lạnh.', cost: 'Đã gồm combo' },
          { time: '14:00 – 16:30', activity: 'Vui chơi Fantasy Park, Lâu đài Mặt Trăng & Quảng trường Nhật Thực', detail: 'Chơi máng trượt tốc độ, xem rạp chiếu phim 4D/5D và thưởng thức bia thủ công Sun KraftBeer.', cost: 'Đã gồm vé' },
          { time: '18:30 – 20:30', activity: 'Về trung tâm ăn Bánh xèo Bà Dưỡng & dạo sông Hàn', detail: 'Ăn bánh xèo giòn + nem lụi nướng thơm lừng rồi uống trà sữa/cà phê đường Bạch Đằng.', cost: '~100.000 đ/người' }
        ]
      },
      {
        day: 3,
        title: 'Ngũ Hành Sơn – Oanh tạc Chợ Cồn – Mua đặc sản Chợ Hàn',
        routeSummary: 'Biển Mỹ Khê → Ngũ Hành Sơn → Chợ Cồn → Chợ Hàn → Sân bay DAD',
        timeline: [
          { time: '06:00 – 07:30', activity: 'Đón bình minh biển Mỹ Khê & ăn sáng Bún chả cá 109 Nguyễn Chí Thanh', detail: 'Thưởng thức tô bún chả cá ngọt thanh ăn kèm hành tím ngâm.', cost: '~45.000 đ/người' },
          { time: '08:30 – 11:00', activity: 'Tham quan Ngũ Hành Sơn & Động Huyền Không', detail: 'Đi thang máy lên ngọn Thủy Sơn, chiêm ngưỡng ánh nắng chiếu xuyên trần động cực kỳ huyền ảo.', cost: '75.000 đ/người' },
          { time: '12:00 – 14:00', activity: 'Food tour Chợ Cồn & mua quà tại Chợ Hàn', detail: 'Ăn ốc hút, bánh bèo, kem bơ Cô Vân tại Chợ Cồn, sau đó ghé Chợ Hàn mua chả bò Bà Hường & mực rim me.', cost: '~180.000 đ/người' },
          { time: '15:00 – 16:00', activity: 'Trả phòng & di chuyển ra Sân bay Đà Nẵng (10 phút)', detail: 'Kết thúc chuyến đi Đà Nẵng trọn vẹn (hoặc đi tiếp 30 phút vào Hội An nếu dư ngày).', cost: '~80.000 đ/xe' }
        ]
      }
    ]
  }
];
