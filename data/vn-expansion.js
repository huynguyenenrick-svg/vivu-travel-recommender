// 7 điểm đến mở rộng phủ kín khắp Việt Nam: Đông Bắc, Tây Bắc, Bắc Trung Bộ, Tây Nguyên, Nam Trung Bộ & Miền Tây

export const VN_EXPANSION = [
  {
    id: 'cao-bang',
    name: 'Cao Bằng – Thác Bản Giốc',
    country: 'Việt Nam',
    region: 'vietnam',
    subRegion: 'Đông Bắc Bộ',
    tagline: 'Thác Bản Giốc hùng vĩ bậc nhất Đông Nam Á, Đèo Mẻ Pia 14 tầng & Suối Lê Nin xanh ngọc bích',
    description: 'Cao Bằng là viên ngọc xanh thẳm của vùng Đông Bắc với Công viên Địa chất Toàn cầu Non nước Cao Bằng. Nơi đây hội tụ đủ kỳ quan từ Thác Bản Giốc trắng xóa giữa núi đá vôi biên giới, Động Ngườm Ngao lung linh nhũ đá, Suối Lê Nin trong vắt nhìn tận đáy đến Đèo Mẻ Pia 14 tầng cua tay áo làm say lòng mọi phượt thủ.',
    image: 'assets/images/cao-bang.jpg',
    gradient: 'linear-gradient(135deg, #1b4d3e 0%, #52b788 100%)',
    styles: ['mountain', 'adventure', 'culture'],
    budgetTier: 'budget',
    flightCostVND: 950000,
    dailyCostVND: 820000,
    minDays: 3,
    maxDays: 4,
    recommendedDays: 3,
    bestSeasons: ['autumn', 'spring', 'summer'],
    bestMonths: [3, 4, 8, 9, 10, 11],
    rainyOrCautionMonths: [6, 7],
    companions: ['friends', 'couple', 'solo', 'family'],
    rating: 4.9,
    visaNote: 'Nội địa — Chỉ cần CCCD / VNeID (mang theo bản gốc khi vào khu vực biên giới)',
    costSplit: { stay: 0.32, food: 0.26, transport: 0.28, activities: 0.14 },
    practicalGuide: {
      weatherSummary: 'Tháng 8–10 nước Thác Bản Giốc đổ mạnh, trong xanh và có mùa lúa chín vàng rực dưới chân thác; tháng 3–4 hoa lê, hoa mận nở trắng, khí hậu mát 18–25°C. Tháng 6–7 mưa nhiều nước thác hơi đục.',
      airportAndArrival: 'Từ Hà Nội đi xe giường nằm cabin đôi (Thanh Ly, Vĩnh Dung, Khanh Hoàn) chạy cao tốc Lạng Sơn – Cao Bằng mất ~6 tiếng (300.000–350.000 đ/chiều). Dân tự lái ô tô hoặc phượt xe máy chạy theo QL3 qua Thái Nguyên – Bắc Kạn hoặc QL4A từ Hà Giang sang cực kỳ thuận tiện.',
      localTransport: 'Thuê xe máy tại TP. Cao Bằng (150.000–200.000 đ/ngày) để chạy cung Trùng Khánh – Bản Giốc (~85km) và Pác Bó (~55km). Nhóm gia đình nên thuê xe 7 chỗ có tài xế bản địa (~1.400.000 đ/ngày).',
      currencyAndSim: 'Trung tâm TP. Cao Bằng & Trùng Khánh có đủ ATM và QR chuyển khoản; gần khu biên giới Bản Giốc nên giữ 500k–1tr tiền mặt lẻ và khóa chuyển vùng dữ liệu (Data Roaming) để tránh nhảy sang sóng mạng Trung Quốc.',
      stayAreas: [
        {
          area: 'Làng đá cổ Khuổi Ky (cách Thác Bản Giốc 2km)',
          vibe: 'Làng nhà sàn bằng đá cổ hơn 400 năm tuổi của người Tày, cực yên bình và đậm chất bản địa',
          priceRange: '400.000 – 900.000 đ/đêm',
          bestFor: 'Cặp đôi, nhóm bạn muốn sáng dậy chạy 5 phút ra đón nắng sớm Bản Giốc'
        },
        {
          area: 'Trung tâm TP. Cao Bằng (Phố đi bộ Kim Đồng)',
          vibe: 'Đầy đủ khách sạn 3–4*, tiện ăn đặc sản bánh cuốn canh, vịt quay 7 vị buổi tối',
          priceRange: '450.000 – 1.100.000 đ/đêm',
          bestFor: 'Gia đình, người đi lần đầu muốn tiện nghi'
        }
      ],
      scamWarnings: [
        'Tắt chế độ Tự động chọn mạng (Data Roaming) ở khu vực Thác Bản Giốc để tránh phát sinh cước chuyển vùng quốc tế ngoài ý muốn.',
        'Hỏi rõ giá thuê bè tre đi sát chân thác (chuẩn 50.000 đ/người) và giá chụp ảnh cưỡi ngựa trước khi sử dụng.'
      ],
      packingChecklist: [
        'CCCD gắn chip bản gốc (xuất trình khi lưu trú khu vực biên giới)',
        'Giày thể thao đế bám tốt để đi bộ trong Động Ngườm Ngao và leo lên Chùa Phật Tích',
        'Áo khoác gió nhẹ, áo mưa gọn & túi chống nước điện thoại khi đi bè sát chân thác'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Vé tham quan Thác Bản Giốc', priceVND: 45000, note: 'Đã bao gồm bảo hiểm tham quan' },
        { name: 'Đi bè tre sát chân Thác Bản Giốc', priceVND: 50000, note: 'Ngắm cầu vồng và hơi nước cực đã (~15 phút)' },
        { name: 'Động Ngườm Ngao (Tuyến chính)', priceVND: 45000, note: 'Tuyến mở rộng Bản Thuôn có HDV: 195.000 đ' },
        { name: 'Khu di tích Pác Bó – Suối Lê Nin (kèm xe điện)', priceVND: 45000, note: 'Nước suối xanh ngọc quanh năm' },
        { name: 'Núi Mắt Thần (Núi Thủng) & Đèo Mẻ Pia', priceVND: 0, note: 'Miễn phí tham quan, cực đẹp khi hoàng hôn' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Homestay nhà sàn đá Khuổi Ky)', range: '250.000 – 500.000 đ/đêm', example: 'Khuổi Ky Homestay, Yến Nhi Homestay' },
        { tier: 'Tiêu chuẩn (Khách sạn 3* TP. Cao Bằng)', range: '600.000 – 1.100.000 đ/đêm', example: 'Max Boutique Hotel, Mường Thanh Luxury Cao Bằng' },
        { tier: 'Nghỉ dưỡng (Resort gần thác)', range: '1.500.000 – 2.800.000 đ/đêm', example: 'Saigon – Ban Gioc Resort, Lan’s Homestay' }
      ],
      transportCosts: [
        { item: 'Xe giường nằm cabin Hà Nội ↔ TP. Cao Bằng', price: '300.000 – 350.000 đ/chiều' },
        { item: 'Thuê xe máy chạy cung Bản Giốc – Pác Bó', price: '160.000 – 200.000 đ/ngày' },
        { item: 'Xăng xe máy trọn tuyến 3 ngày (~320km)', price: '180.000 – 220.000 đ/xe' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Bánh cuốn canh xương Cao Bằng',
        priceRange: '30.000 – 45.000 đ/suất',
        places: 'Bánh cuốn Cô Nguyệt (Phố Cũ) hoặc Quán Hồng Duyên (Kim Đồng)',
        note: 'Bánh cuốn tráng nóng nhân trứng lòng đào, ăn cùng bát nước hầm xương nóng hổi thả giò, măng ớt Mác Mật.'
      },
      {
        dish: 'Vịt quay 7 vị & Phở vịt quay',
        priceRange: '45.000 đ/tô phở • 280.000 đ/con vịt',
        places: 'Phở vịt quay Phố Kim Đồng / Chợ Xanh TP. Cao Bằng',
        note: 'Vịt tẩm ướp lá móc mật, gừng, mật ong quay da giòn rụm thơm nức mũi, chấm nước cốt vịt sánh đậm.'
      },
      {
        dish: 'Hạt dẻ Trùng Khánh nướng nóng',
        priceRange: '80.000 – 120.000 đ/kg',
        places: 'Chợ Trùng Khánh hoặc dọc đường vào Thác Bản Giốc',
        note: 'Hạt dẻ to tròn, bùi béo tự nhiên — mùa ngon nhất là tháng 9–11.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Thác Bản Giốc',
        area: 'Đàm Thủy, Trùng Khánh',
        ticketText: '45.000 đ',
        duration: '2,5 – 3 giờ',
        bestTime: '08:00 – 10:30 (nắng xiên tạo cầu vồng)',
        desc: 'Thác nước tự nhiên lớn bậc nhất Đông Nam Á đổ xuống 3 tầng đá vôi hùng vĩ giữa thung lũng lúa xanh.'
      },
      {
        name: 'Động Ngườm Ngao',
        area: 'Cách Bản Giốc 3km',
        ticketText: '45.000 đ',
        duration: '1,5 – 2 giờ',
        bestTime: '11:00 – 15:00 (trong hang mát 18°C)',
        desc: 'Hang động đá vôi dài hơn 2km với khối nhũ đài sen úp ngược, cây san hô đá đẹp kỳ ảo.'
      },
      {
        name: 'Núi Mắt Thần (Núi Thủng)',
        area: 'Trà Lĩnh (cách TP. Cao Bằng 45km)',
        ticketText: 'Miễn phí',
        duration: '1,5 – 2 giờ',
        bestTime: '15:30 – 17:30 (nắng chiều dịu)',
        desc: 'Ngọn núi đá vôi có lỗ thủng tròn đường kính 50m nằm giữa thảo nguyên xanh mướt như phim châu Âu.'
      },
      {
        name: 'Suối Lê Nin & Hang Pác Bó',
        area: 'Hà Quảng',
        ticketText: '45.000 đ',
        duration: '2 giờ',
        bestTime: '08:00 – 11:00',
        desc: 'Dòng suối màu xanh ngọc bích tự nhiên tuyệt đẹp uốn quanh núi Các Mác, giàu giá trị lịch sử.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'TP. Cao Bằng – Núi Mắt Thần – Làng đá Khuổi Ky',
        routeSummary: 'TP. Cao Bằng → Đèo Mã Phục → Núi Mắt Thần → Trùng Khánh',
        timeline: [
          { time: '07:00 – 08:30', activity: 'Di chuyển từ Hà Nội về Cao Bằng & ăn sáng Bánh cuốn canh xương', detail: 'Tới TP. Cao Bằng, thưởng thức bánh cuốn trứng nóng chan nước xương hầm ở phố Kim Đồng.', cost: '40.000 đ/người' },
          { time: '09:30 – 11:30', activity: 'Chinh phục Đèo Mã Phục & Check-in Núi Mắt Thần', detail: 'Chạy cung đường đèo 7 tầng uốn lượn tới thảo nguyên Trà Lĩnh, ngắm ngọn núi thủng kỳ thú giữa đồng cỏ.', cost: 'Miễn phí' },
          { time: '12:30 – 14:00', activity: 'Ăn trưa đặc sản vịt quay 7 vị & cá suối chiên giòn', detail: 'Nghỉ trưa tại thị trấn Trùng Khánh, thưởng thức hạt dẻ rang nóng hổi.', cost: '140.000 đ/người' },
          { time: '15:00 – 17:30', activity: 'Nhận phòng Làng đá cổ Khuổi Ky & ngắm hoàng hôn đồng lúa', detail: 'Check-in homestay nhà sàn đá cổ 400 năm tuổi, dạo bộ quanh làng người Tày yên bình.', cost: 'Đã tính lưu trú' }
        ]
      },
      {
        day: 2,
        title: 'Thác Bản Giốc – Chùa Phật Tích – Động Ngườm Ngao',
        routeSummary: 'Thác Bản Giốc → Chùa Phật Tích → Động Ngườm Ngao → TP. Cao Bằng',
        timeline: [
          { time: '07:30 – 10:30', activity: 'Săn nắng sớm Thác Bản Giốc & đi bè tre sát chân thác', detail: 'Đi bè tre len sát dòng nước trắng xóa cảm nhận làn sương mát lạnh và chụp ảnh cầu vồng.', cost: '95.000 đ/người' },
          { time: '10:45 – 11:45', activity: 'Lên Chùa Phật Tích Trúc Lâm Bản Giốc ngắm toàn cảnh thác từ trên cao', detail: 'Góc nhìn panorama đắt giá thu trọn 3 tầng thác và thung lũng biên giới.', cost: 'Miễn phí' },
          { time: '13:30 – 15:30', activity: 'Khám phá Động Ngườm Ngao', detail: 'Chiêm ngưỡng khối nhũ đá đài sen, ruộng bậc thang đá vôi kỳ vĩ trong không khí mát rượi.', cost: '45.000 đ/người' },
          { time: '16:00 – 19:30', activity: 'Về TP. Cao Bằng & dạo Phố đi bộ Kim Đồng ăn lẩu gà đen', detail: 'Thưởng thức ẩm thực đêm Cao Bằng, mua lạp xưởng hun khói và miến dong Phia Đén làm quà.', cost: '160.000 đ/người' }
        ]
      },
      {
        day: 3,
        title: 'Suối Lê Nin – Hang Pác Bó & Khởi hành về',
        routeSummary: 'TP. Cao Bằng → Khu di tích Pác Bó → Về lại điểm xuất phát',
        timeline: [
          { time: '07:30 – 08:30', activity: 'Ăn sáng Phở vịt quay Cao Bằng', detail: 'Bát phở vịt quay lá móc mật thơm lừng kèm măng ớt tươi nạp năng lượng ngày cuối.', cost: '45.000 đ/người' },
          { time: '09:00 – 11:30', activity: 'Tham quan Suối Lê Nin xanh ngọc & Hang Pác Bó', detail: 'Đi dọc dòng suối trong vắt màu ngọc bích, chụp ảnh bàn đá lịch sử và đầu nguồn suối.', cost: '45.000 đ/người' },
          { time: '13:30 – 18:30', activity: 'Lên xe limousine về lại Hà Nội', detail: 'Mua thêm bánh khảo, hạt dẻ Trùng Khánh rồi khởi hành kết thúc hành trình Đông Bắc.', cost: 'Đã tính vé khứ hồi' }
        ]
      }
    ]
  },
  {
    id: 'ta-xua-mu-cang-chai',
    name: 'Tà Xùa – Mù Cang Chải',
    country: 'Việt Nam',
    region: 'vietnam',
    subRegion: 'Tây Bắc Bộ',
    tagline: 'Biển mây Sống lưng khủng long Tà Xùa, Đèo Khau Phạ & Ruộng bậc thang Mâm Xôi huyền thoại',
    description: 'Cung đường trong mơ của giới trẻ yêu núi rừng Tây Bắc: kết hợp "thiên đường săn mây" Tà Xùa (Sơn La) với Sống lưng khủng long, Cây cô đơn, Mỏm cá heo và "tuyệt tác ruộng bậc thang" Mù Cang Chải (Yên Bái) vắt ngang Tứ Đại Đỉnh Đèo Khau Phạ.',
    image: 'assets/images/ta-xua-mu-cang-chai.jpg',
    gradient: 'linear-gradient(135deg, #5c4d1f 0%, #c9a227 100%)',
    styles: ['mountain', 'adventure', 'relax'],
    budgetTier: 'budget',
    flightCostVND: 900000,
    dailyCostVND: 850000,
    minDays: 3,
    maxDays: 4,
    recommendedDays: 3,
    bestSeasons: ['autumn', 'winter', 'spring'],
    bestMonths: [9, 10, 11, 12, 1, 2, 5],
    rainyOrCautionMonths: [7, 8],
    companions: ['friends', 'couple', 'solo'],
    rating: 4.9,
    visaNote: 'Nội địa — Cần tay lái vững hoặc thuê xe ôm bản địa lên Đồi Mâm Xôi / Sống lưng khủng long',
    costSplit: { stay: 0.34, food: 0.25, transport: 0.27, activities: 0.14 },
    practicalGuide: {
      weatherSummary: 'Tháng 9–10 mùa lúa chín vàng rực Mù Cang Chải đẹp nhất năm; tháng 11–3 là mùa săn biển mây dày đặc nhất ở Tà Xùa (nhiệt độ đêm 8–15°C). Tháng 5–6 có mùa nước đổ lấp lánh như gương.',
      airportAndArrival: 'Từ Hà Nội đi xe limousine/giường nằm tuyến Hà Nội – Bắc Yên – Tà Xùa (5,5 tiếng, ~300k/chiều) hoặc tuyến Mỹ Đình – Mù Cang Chải (~300k). Rất nhiều bạn trẻ chạy xe máy hoặc ô tô gầm cao xuyên trục Bắc Yên – Tà Xùa – Trạm Tấu – Tú Lệ – Mù Cang Chải.',
      localTransport: 'Đường lên Đồi Mâm Xôi, Đồi Móng Ngựa và Sống lưng khủng long khá dốc: nếu không quen chạy xe số đường đất, thuê xe ôm anh em người H’Mông (60.000–100.000 đ khứ hồi) cực kỳ an toàn và vui tính.',
      currencyAndSim: 'Có QR tại các quán cà phê & homestay Tà Xùa, Mù Cang Chải; vẫn nên mang ~1 triệu tiền mặt để trả xe ôm bản địa và mua xôi nếp Tú Lệ dọc đường.',
      stayAreas: [
        {
          area: 'Trung tâm Tà Xùa & Đồi Gió (Bắc Yên)',
          vibe: 'Mở cửa phòng là chạm biển mây, hàng loạt quán cà phê săn hoàng hôn siêu nghệ như Thào Coffee, Mị Ơi',
          priceRange: '550.000 – 1.400.000 đ/đêm',
          bestFor: 'Cặp đôi, nhóm bạn săn mây & chụp ảnh chill'
        },
        {
          area: 'Thị trấn Mù Cang Chải & Tú Lệ',
          vibe: 'Gần Đèo Khau Phạ, Đồi Mâm Xôi La Pán Tẩn, có suối khoáng nóng thiên nhiên Trạm Tấu / Tú Lệ',
          priceRange: '450.000 – 1.200.000 đ/đêm',
          bestFor: 'Mùa lúa chín, gia đình thích nghỉ dưỡng khoáng nóng'
        }
      ],
      scamWarnings: [
        'Đường nối Tà Xùa sang Trạm Tấu – Mù Cang Chải có đoạn đèo hẹp và sương mù dày, tuyệt đối không di chuyển sau 17h00.',
        'Đặt trước homestay săn mây Tà Xùa 2–3 tuần vào dịp cuối tuần mùa thu – đông vì phòng view đẹp cháy rất nhanh.'
      ],
      packingChecklist: [
        'Áo giữ nhiệt, áo phao / áo khoác gió chắn sương mù sáng sớm',
        'Giày thể thao chống trượt để đi bộ trên sống lưng núi và bờ ruộng bậc thang',
        'Đèn pin nhỏ & sạc dự phòng nếu đi săn bình minh lúc 5h30 sáng'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Vé tham quan Đồi Mâm Xôi La Pán Tẩn', priceVND: 30000, note: 'Xe ôm bản địa khứ hồi lên đỉnh đồi: ~80.000–100.000 đ' },
        { name: 'Vé tham quan Đồi Móng Ngựa (Sáng Nhù)', priceVND: 30000, note: 'Điểm ngắm ruộng bậc thang hình bán nguyệt cực đẹp' },
        { name: 'Rừng trúc Mù Cang Chải', priceVND: 20000, note: 'Bối cảnh kiếm hiệp giữa núi rừng Tây Bắc' },
        { name: 'Suối khoáng nóng thiên nhiên Trạm Tấu', priceVND: 120000, note: 'Ngâm mình nước khoáng nóng tự nhiên 42°C nhìn ra thung lũng' },
        { name: 'Sống lưng khủng long – Cây cô đơn – Mỏm cá heo Tà Xùa', priceVND: 0, note: 'Miễn phí check-in (gửi xe 10k)' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Homestay nhà gỗ / Bungalow)', range: '350.000 – 650.000 đ/đêm', example: 'Pơ Mu Homestay, Hello Mù Cang Chải' },
        { tier: 'Tiêu chuẩn (Bungalow view biển mây)', range: '800.000 – 1.500.000 đ/đêm', example: 'Tà Xùa Cloud, Lu Trế, Mây Mùa Thu' },
        { tier: 'Nghỉ dưỡng (Resort khoáng nóng)', range: '2.500.000 – 5.000.000 đ/đêm', example: 'Le Champ Tú Lệ Resort, Garrya Mù Cang Chải' }
      ],
      transportCosts: [
        { item: 'Xe cabin / Limousine Hà Nội ↔ Tà Xùa / Mù Cang Chải', price: '300.000 – 350.000 đ/chiều' },
        { item: 'Thuê xe máy số khỏe (Sirius/Wave) tại Bắc Yên / MCC', price: '180.000 – 220.000 đ/ngày' },
        { item: 'Xe ôm bản địa lên Đồi Mâm Xôi / Sống lưng khủng long', price: '80.000 – 100.000 đ/khứ hồi' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Xôi nếp Tú Lệ & Cốm xanh Tú Lệ',
        priceRange: '30.000 – 50.000 đ/gói',
        places: 'Chợ Tú Lệ (chân đèo Khau Phạ)',
        note: 'Hạt nếp dẻo thơm lừng ăn cùng muối vừng và thịt lợn bản nướng, nổi tiếng nhất Tây Bắc.'
      },
      {
        dish: 'Lẩu gà đen & Cá hồi nướng Tà Xùa',
        priceRange: '350.000 – 480.000 đ/nồi (3–4 người)',
        places: 'Nhà hàng A Phủ Tà Xùa hoặc Quán Thảo Nguyên',
        note: 'Nồi lẩu nóng nghi ngút giữa tiết trời 12°C, nhúng rau cải mèo ngọt lịm.'
      },
      {
        dish: 'Trà Shan Tuyết cổ thụ & Cà phê săn mây',
        priceRange: '45.000 – 65.000 đ/ly',
        places: 'Thào Coffee Tà Xùa, Quán Cà Phê Mị Ơi, Hiên Tà Xùa',
        note: 'Vừa nhâm nhi tách trà cổ thụ nóng vừa ngắm hoàng hôn nhuộm tím cả biển mây.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Sống lưng khủng long Háng Đồng (Tà Xùa)',
        area: 'Bắc Yên, Sơn La',
        ticketText: 'Miễn phí',
        duration: '2 giờ',
        bestTime: '05:30 – 07:30 (săn bình minh & biển mây)',
        desc: 'Sống núi chạy thẳng tắp giữa hai vực mây trắng bồng bềnh — biểu tượng săn mây số 1 miền Bắc.'
      },
      {
        name: 'Đỉnh Đồi Mâm Xôi (La Pán Tẩn)',
        area: 'Mù Cang Chải, Yên Bái',
        ticketText: '30.000 đ',
        duration: '2 giờ',
        bestTime: '07:00 – 09:30 hoặc 15:30 – 17:00',
        desc: 'Những vòng ruộng bậc thang uốn tròn như mâm xôi vàng óng, lên ảnh tạp chí du lịch thế giới.'
      },
      {
        name: 'Đèo Khau Phạ (Tứ Đại Đỉnh Đèo)',
        area: 'Giữa Tú Lệ và Mù Cang Chải',
        ticketText: 'Miễn phí',
        duration: '1 giờ chạy đèo',
        bestTime: 'Buổi sáng trời trong',
        desc: 'Cung đèo dài hơn 30km uốn quanh thung lũng Lìm Mông, nơi diễn ra lễ hội dù lượn bay trên mùa vàng.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Lên Tà Xùa – Cây Cô Đơn – Mỏm Cá Heo & Hoàng hôn Đỉnh Gió',
        routeSummary: 'Hà Nội → Bắc Yên → Tà Xùa → Mỏm Cá Heo → Đỉnh Gió',
        timeline: [
          { time: '06:30 – 12:00', activity: 'Di chuyển từ Hà Nội về Tà Xùa (qua đèo Bắc Yên)', detail: 'Chạy tuyến Thanh Sơn – Phù Yên – Bắc Yên lên thẳng trung tâm Tà Xùa nhận phòng và ăn trưa.', cost: '120.000 đ/người' },
          { time: '14:00 – 16:30', activity: 'Check-in Mỏm Cá Heo, Cây Cô Đơn & Thảo nguyên Tà Xùa', detail: 'Cung đường chạy dọc triền núi xanh mướt gió lộng, góc nào cũng chụp được ảnh cực nghệ.', cost: 'Miễn phí' },
          { time: '16:45 – 18:15', activity: 'Đón hoàng hôn biển mây tại Thào Coffee / Đỉnh Gió', detail: 'Thưởng thức trà Shan Tuyết nóng ngắm mặt trời lặn xuống biển mây vàng rực.', cost: '55.000 đ/người' },
          { time: '19:00 – 21:00', activity: 'Ăn lẩu gà đen nóng hổi giữa sương đêm Tà Xùa', detail: 'Nghỉ sớm để 5h30 sáng mai đi săn mây Sống lưng khủng long.', cost: '160.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Săn mây Sống lưng khủng long – Vượt Đèo Khau Phạ sang Mù Cang Chải',
        routeSummary: 'Háng Đồng → Tú Lệ → Đèo Khau Phạ → Mù Cang Chải',
        timeline: [
          { time: '05:30 – 08:00', activity: 'Săn bình minh & biển mây Sống lưng khủng long Háng Đồng', detail: 'Đón khoảnh khắc nắng mai chiếu xuyên lớp mây bồng bềnh quanh dãy sống núi.', cost: 'Miễn phí' },
          { time: '09:30 – 13:00', activity: 'Di chuyển sang Tú Lệ ăn xôi nếp cốm xanh & gà nướng', detail: 'Dừng chân thị trấn Tú Lệ mua cốm xanh mới giã thơm lừng.', cost: '110.000 đ/người' },
          { time: '13:30 – 15:30', activity: 'Chinh phục Đèo Khau Phạ ngắm thung lũng Lìm Mông', detail: 'Dừng điểm bay dù lượn trên đỉnh đèo phóng tầm mắt xuống cánh đồng bậc thang mênh mông.', cost: 'Miễn phí' },
          { time: '16:00 – 18:00', activity: 'Đón hoàng hôn Đồi Móng Ngựa (Sáng Nhù)', detail: 'Ngắm ánh chiều vàng rọi xuống những đường cong ruộng bậc thang huyền ảo.', cost: '110.000 đ/người' }
        ]
      },
      {
        day: 3,
        title: 'Đồi Mâm Xôi La Pán Tẩn – Rừng trúc & Khởi hành về',
        routeSummary: 'Đồi Mâm Xôi → Rừng Trúc → Về lại Hà Nội',
        timeline: [
          { time: '07:30 – 10:00', activity: 'Check-in Đồi Mâm Xôi La Pán Tẩn', detail: 'Thuê xe ôm bản địa lên tận đỉnh đồi chụp bức ảnh biểu tượng Tây Bắc.', cost: '120.000 đ/người' },
          { time: '10:30 – 12:00', activity: 'Dạo Rừng trúc Mù Cang Chải & ăn trưa cá hồi nướng', detail: 'Nghỉ ngơi thư giãn, mua táo mèo khô và gạo nếp Tú Lệ làm quà.', cost: '150.000 đ/người' },
          { time: '13:30 – 19:30', activity: 'Lên xe limousine về lại Hà Nội', detail: 'Kết thúc cung đường săn mây & mùa vàng Tây Bắc trọn vẹn.', cost: 'Đã tính vé khứ hồi' }
        ]
      }
    ]
  },
  {
    id: 'phong-nha',
    name: 'Quảng Bình – Phong Nha',
    country: 'Việt Nam',
    region: 'vietnam',
    subRegion: 'Bắc Trung Bộ',
    tagline: 'Vương quốc hang động kỳ quan thế giới: Động Thiên Đường, Động Phong Nha & Sông Chày – Hang Tối',
    description: 'Quảng Bình là "vương quốc hang động" đẳng cấp thế giới của Việt Nam với Vườn quốc gia Phong Nha – Kẻ Bàng được UNESCO công nhận. Nơi đây kết hợp hoàn hảo giữa những hang động thạch nhũ hàng trăm triệu năm tuổi, dòng suối Nước Moọc xanh ngọc lạnh tê người và trải nghiệm đu zipline tắm bùn Hang Tối cực sảng khoái.',
    image: 'assets/images/phong-nha.jpg',
    gradient: 'linear-gradient(135deg, #0d5c63 0%, #44a1a0 100%)',
    styles: ['adventure', 'mountain', 'beach'],
    budgetTier: 'budget',
    flightCostVND: 1650000,
    dailyCostVND: 900000,
    minDays: 2,
    maxDays: 4,
    recommendedDays: 3,
    bestSeasons: ['spring', 'summer'],
    bestMonths: [3, 4, 5, 6, 7, 8],
    rainyOrCautionMonths: [9, 10, 11],
    companions: ['friends', 'family', 'couple', 'solo'],
    rating: 4.8,
    visaNote: 'Nội địa — Đi cực tiện bằng tàu hỏa SE tới Ga Đồng Hới hoặc bay thẳng sân bay Đồng Hới',
    costSplit: { stay: 0.32, food: 0.24, transport: 0.2, activities: 0.24 },
    practicalGuide: {
      weatherSummary: 'Tháng 3–8 trời nắng đẹp, nước sông Son & suối Nước Moọc trong xanh màu ngọc bích, cực lý tưởng tắm suối và chèo kayak. Tránh tháng 10–11 vì mùa mưa bão miền Trung dễ ngập đường vào hang.',
      airportAndArrival: 'Có sân bay Đồng Hới (VDH), Ga tàu hỏa Đồng Hới (nằm ngay trung tâm, tàu đêm từ Hà Nội ngủ 1 giấc tới sáng!) và xe giường nằm chạy dọc cao tốc Bắc – Nam. Từ Đồng Hới đi Phong Nha 45km (~50 phút).',
      localTransport: 'Thuê xe máy tại thị trấn Phong Nha (120.000–150.000 đ/ngày) chạy cung đường Hồ Chí Minh nhánh Tây rợp bóng rừng nguyên sinh đi Động Thiên Đường, Hang Tối cực sướng!',
      currencyAndSim: 'Đầy đủ ATM, chuyển khoản QR tại Đồng Hới và trung tâm thị trấn Phong Nha.',
      stayAreas: [
        {
          area: 'Thị trấn Phong Nha (ven sông Son)',
          vibe: 'Mở cửa sổ ngắm núi đá vôi và dòng sông Son phẳng lặng, sát bến thuyền Phong Nha',
          priceRange: '400.000 – 1.200.000 đ/đêm',
          bestFor: 'Người tập trung khám phá hang động, nhóm bạn thích Farmstay chill'
        },
        {
          area: 'Biển Nhật Lệ (TP. Đồng Hới)',
          vibe: 'Gần biển, gần sân bay/ga tàu và thiên đường hải sản tươi giá siêu mềm',
          priceRange: '500.000 – 1.500.000 đ/đêm',
          bestFor: 'Gia đình muốn kết hợp tắm biển Nhật Lệ & khám phá Phong Nha'
        }
      ],
      scamWarnings: [
        'Thuyền đi Động Phong Nha tính theo chuyến (550.000 đ/thuyền tối đa 12 khách) — nếu đi ít người hãy ghép thuyền ngay tại quầy vé chính thức để chia tiền chỉ còn ~50k–100k/người.',
        'Đồ ăn đặc sản gà nướng chấm muối cheo ngon nhất ở khu vực gần Suối Nước Moọc / East Hill — xem bảng giá niêm yết trước khi gọi.'
      ],
      packingChecklist: [
        'Đồ bơi, khăn tắm nhanh khô và túi chống nước điện thoại (đi Sông Chày – Hang Tối & Suối Moọc)',
        'Giày thể thao hoặc sandal có quai hậu để leo bậc đá Động Thiên Đường',
        'Kem chống nắng, kính râm và mũ rộng vành'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Động Thiên Đường (vé + xe điện khứ hồi)', priceVND: 280000, note: 'Hang khô dài nhất châu Á với cầu gỗ 1km siêu kỳ vĩ' },
        { name: 'Động Phong Nha (vé + ghép thuyền sông Son)', priceVND: 220000, note: '150k vé + chia thuyền 550k/thuyền' },
        { name: 'Combo Sông Chày – Hang Tối (Zipline + Tắm bùn + Kayak)', priceVND: 450000, note: 'Trải nghiệm mạo hiểm "đã" nhất Quảng Bình!' },
        { name: 'Suối Nước Moọc (vé trọn gói tắm suối & kayak)', priceVND: 180000, note: 'Dòng suối xanh ngọc bích mát lạnh 20°C giữa rừng' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Homestay / Farmstay ven sông Son)', range: '350.000 – 650.000 đ/đêm', example: 'Funny Monkeys, Phong Nha Lake House' },
        { tier: 'Tiêu chuẩn (Farmstay có hồ bơi view núi)', range: '750.000 – 1.400.000 đ/đêm', example: 'Chày Lập Farmstay, Commander Lodge' },
        { tier: 'Nghỉ dưỡng (Resort biển Nhật Lệ)', range: '1.600.000 – 3.500.000 đ/đêm', example: 'Sun Spa Resort, Gold Coast Hotel Resort' }
      ],
      transportCosts: [
        { item: 'Tàu hỏa SE / Xe cabin Hà Nội ↔ Đồng Hới', price: '350.000 – 650.000 đ/chiều' },
        { item: 'Thuê xe máy tại Phong Nha / Đồng Hới', price: '130.000 – 150.000 đ/ngày' },
        { item: 'Xe ghép Đồng Hới ↔ Phong Nha (45km)', price: '100.000 – 150.000 đ/lượt' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Gà nướng chấm muối cheo & Xôi gấc mẹt',
        priceRange: '280.000 – 350.000 đ/mẹt (3–4 người)',
        places: 'East Hill Phong Nha hoặc Quán Ồ Ồ Lake Silence',
        note: 'Gà đồi nướng vàng ruộm chấm muối cheo lá chanh rừng đặc trưng Quảng Bình, ăn cùng xôi dẻo thơm.'
      },
      {
        dish: 'Cháo canh cá lóc & Bánh bột lọc lá chuối',
        priceRange: '30.000 – 45.000 đ/tô',
        places: 'Cháo canh Gia Bảo (8 Lý Thường Kiệt, Đồng Hới) & Bánh lọc Mệ Xuân',
        note: 'Sợi bánh canh gạo dẻo nấu cá lóc đồng ngọt thanh ăn kèm ram giòn rụm.'
      },
      {
        dish: 'Mực nhảy & Hải sản biển Nhật Lệ',
        priceRange: '180.000 – 280.000 đ/người',
        places: 'Nhà hàng Lá Cọ Beach hoặc Quán hải sản dọc đường Trương Pháp',
        note: 'Mực tươi rói hấp gừng, sò điệp nướng mỡ hành ngọt lịm giá cực bình dân.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Động Thiên Đường',
        area: 'VQG Phong Nha – Kẻ Bàng',
        ticketText: '280.000 đ',
        duration: '2,5 – 3 giờ',
        bestTime: '08:00 – 11:00',
        desc: 'Được mệnh danh "Hoàng cung trong lòng đất" với hệ thống thạch nhũ kỳ vĩ bậc nhất châu Á.'
      },
      {
        name: 'Sông Chày – Hang Tối',
        area: 'VQG Phong Nha – Kẻ Bàng',
        ticketText: '450.000 đ',
        duration: '3 giờ',
        bestTime: '13:30 – 16:30',
        desc: 'Đu zipline 400m băng qua sông Chày xanh ngọc, đội đèn pin khám phá Hang Tối và tắm bùn khoáng tự nhiên.'
      },
      {
        name: 'Động Phong Nha (Đi thuyền sông Son)',
        area: 'Thị trấn Phong Nha',
        ticketText: '220.000 đ',
        duration: '2,5 giờ',
        bestTime: '08:00 – 10:30',
        desc: 'Ngồi thuyền xuôi dòng sông Son thơ mộng tiến thẳng vào dòng sông ngầm dài nhất thế giới.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Đi thuyền Sông Son vào Động Phong Nha – Hoàng hôn East Hill',
        routeSummary: 'Đồng Hới → Bến thuyền Phong Nha → Động Phong Nha → Thung lũng Bồng Lai',
        timeline: [
          { time: '07:30 – 09:00', activity: 'Đáp sân bay Đồng Hới & ăn sáng Cháo canh cá lóc', detail: 'Di chuyển 45km lên thị trấn Phong Nha nhận phòng farmstay ven sông Son.', cost: '40.000 đ/người' },
          { time: '09:30 – 12:00', activity: 'Ngồi thuyền Sông Son khám phá Động Phong Nha', detail: 'Ngắm làng quê yên bình dọc sông Son rồi tắt máy thuyền lướt nhẹ vào lòng hang kỳ ảo.', cost: '220.000 đ/người' },
          { time: '14:30 – 18:00', activity: 'Chill Thung lũng Bồng Lai & ăn mẹt gà nướng muối cheo East Hill', detail: 'Ngắm hoàng hôn phủ vàng cánh đồng lúa và núi đá vôi, thưởng thức mẹt gà nướng nóng hổi.', cost: '140.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Động Thiên Đường – Zipline & Tắm bùn Sông Chày Hang Tối',
        routeSummary: 'Đường HCM Tây → Động Thiên Đường → Sông Chày Hang Tối / Suối Nước Moọc',
        timeline: [
          { time: '08:00 – 11:30', activity: 'Chinh phục Động Thiên Đường – Hoàng cung trong lòng đất', detail: 'Đi xe điện xuyên rừng nguyên sinh, tản bộ 1km cầu gỗ chiêm ngưỡng khối thạch nhũ khổng lồ.', cost: '280.000 đ/người' },
          { time: '12:00 – 13:30', activity: 'Ăn trưa cơm gà bản địa & cá suối', detail: 'Nghỉ trưa nạp năng lượng cho buổi chiều vận động dưới nước.', cost: '120.000 đ/người' },
          { time: '13:45 – 16:45', activity: 'Đu Zipline Sông Chày – Tắm bùn Hang Tối & Chèo Kayak', detail: 'Chơi trọn gói zipline, vượt chướng ngại vật trên sông và ngâm bùn khoáng tự nhiên cực sảng khoái.', cost: '450.000 đ/người' }
        ]
      },
      {
        day: 3,
        title: 'Cồn cát Quang Phú – Biển Nhật Lệ & Khởi hành về',
        routeSummary: 'Phong Nha → Cồn cát Quang Phú → Biển Nhật Lệ → Đồng Hới',
        timeline: [
          { time: '07:00 – 09:00', activity: 'Trượt cát sáng sớm tại Cồn cát Quang Phú', detail: 'Check-in triền cát trắng tinh sát biển khi nắng còn dịu nhẹ.', cost: '30.000 đ/người' },
          { time: '10:30 – 13:00', activity: 'Ăn trưa hải sản biển Nhật Lệ & mua khoai deo, bánh bột lọc', detail: 'Thưởng thức mực nhảy, sò điệp nướng trước khi kết thúc hành trình.', cost: '200.000 đ/người' },
          { time: '14:30 – 16:30', activity: 'Trả phòng & Di chuyển ra Sân bay Đồng Hới', detail: 'Hoặc nối chặng đi tiếp về Cố đô Huế (~3 tiếng đường bộ/tàu hỏa).', cost: 'Đã tính vé khứ hồi' }
        ]
      }
    ]
  },
  {
    id: 'mang-den',
    name: 'Măng Đen (Kon Tum)',
    country: 'Việt Nam',
    region: 'vietnam',
    subRegion: 'Tây Nguyên',
    tagline: '"Nàng thơ Tây Nguyên" giữa rừng thông nguyên sinh, săn mây đèo Vi Ô Lắk & gà nướng cơm lam trứ danh',
    description: 'Nằm ở độ cao 1.200m thuộc huyện Kon Plông (Kon Tum), Măng Đen giữ trọn vẻ nguyên sơ, tĩnh lặng của rừng thông cổ thụ bạt ngàn, không khí mát lạnh 16–22°C quanh năm. Đây là thiên đường "chữa lành" đang cực hot: sáng săn mây đại ngàn, trưa tắm thác Pa Sỹ, chiều đạp xe quanh hồ Đăk Ke và tối quây quần bên bếp than gà nướng cơm lam.',
    image: 'assets/images/mang-den.jpg',
    gradient: 'linear-gradient(135deg, #264653 0%, #2a9d8f 100%)',
    styles: ['mountain', 'relax', 'food'],
    budgetTier: 'budget',
    flightCostVND: 1750000,
    dailyCostVND: 800000,
    minDays: 2,
    maxDays: 4,
    recommendedDays: 3,
    bestSeasons: ['spring', 'autumn', 'winter'],
    bestMonths: [1, 2, 3, 4, 10, 11, 12],
    rainyOrCautionMonths: [7, 8, 9],
    companions: ['couple', 'friends', 'family', 'solo'],
    rating: 4.9,
    visaNote: 'Nội địa — Điểm dừng "chữa lành" cực phẩm trên cung đường Tây Nguyên',
    costSplit: { stay: 0.36, food: 0.28, transport: 0.24, activities: 0.12 },
    practicalGuide: {
      weatherSummary: 'Tháng 1–2 mùa hoa mai anh đào nở hồng rực khắp thị trấn; tháng 10–12 trời se lạnh trong vắt, săn mây đẹp nhất năm; tháng 3–4 mát mẻ dễ chịu. Tháng 7–9 có mưa rừng chiều tối.',
      airportAndArrival: 'Sân bay gần nhất là Pleiku (PXU, cách Măng Đen ~105km, đi xe ghép 2 tiếng giá 180k–250k). Từ TP.HCM hoặc Đà Nẵng có xe giường nằm chạy thẳng lên thị trấn Măng Đen (xe Phượng Thu, Minh Quốc, Tân Anh — ~350k/chiều). Dân phượt xe máy chạy từ Quy Nhơn lên qua đèo Vi Ô Lắk hoặc từ Buôn Ma Thuột lên cực kỳ đẹp!',
      localTransport: 'Thuê xe máy tại trung tâm Măng Đen (120.000–150.000 đ/ngày) — đường rừng thông trải nhựa phẳng lì, vắng xe và cực kỳ dễ chạy.',
      currencyAndSim: 'Chuyển khoản QR phổ biến hầu khắp quán ăn, cà phê và homestay trong thị trấn; mang thêm ~500k tiền mặt khi vào làng đồng bào Kon Bring.',
      stayAreas: [
        {
          area: 'Khu Rừng Thông trung tâm & Đường Võ Nguyên Giáp',
          vibe: 'Các homestay gỗ ẩn mình dưới tán thông reo, sát khu ăn gà nướng cơm lam và quán cà phê đẹp',
          priceRange: '550.000 – 1.300.000 đ/đêm',
          bestFor: 'Cặp đôi, nhóm bạn thích không gian chill và tiện đi lại'
        },
        {
          area: 'Khu Hồ Đăk Ke & Làng Kon Bring',
          vibe: 'Yên tĩnh tuyệt đối, sáng mở mắt thấy sương mù bảng lảng trên mặt hồ',
          priceRange: '700.000 – 1.800.000 đ/đêm',
          bestFor: 'Nghỉ dưỡng chữa lành, gia đình có trẻ nhỏ'
        }
      ],
      scamWarnings: [
        'Quán gà nướng Cô Sinh & các quán lẩu xuyên tiêu thường hết bàn sớm vào cuối tuần — nên đặt bàn trước 2–3 tiếng.',
        'Đèo Măng Đen và đèo Vi Ô Lắk có sương mù dày vào sáng sớm & chập tối, giữ tốc độ vừa phải và bật đèn vàng.'
      ],
      packingChecklist: [
        'Áo len mỏng, áo khoác ấm nhẹ vì đêm Măng Đen xuống 14–17°C kể cả mùa hè',
        'Giày thể thao mềm để đi bộ xuống bậc thang Thác Pa Sỹ và dạo rừng thông',
        'Ô gấp gọn / áo mưa mỏng phòng mưa rào bất chợt vùng cao nguyên'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Khu du lịch Thác Pa Sỹ', priceVND: 20000, note: 'Thác nước cao 45m giữa rừng nguyên sinh xanh mướt' },
        { name: 'Vườn nông trại hữu cơ Ê Ban / Orfarm (hái dâu, cà chua)', priceVND: 50000, note: 'Tham quan vườn công nghệ cao cực mát' },
        { name: 'Hồ Đăk Ke, Chùa Khánh Lâm & Tượng Đức Mẹ Măng Đen', priceVND: 0, note: 'Miễn phí tham quan' },
        { name: 'Đồi săn mây đường Trần Nhân Tông & Rừng thông cổ thụ', priceVND: 0, note: 'Miễn phí săn mây sáng sớm' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Homestay gỗ trong rừng thông)', range: '400.000 – 700.000 đ/đêm', example: 'Chino Măng Đen, Toki Homestay, T’Măng Deeng' },
        { tier: 'Tiêu chuẩn (Bungalow / Khách sạn đẹp)', range: '800.000 – 1.400.000 đ/đêm', example: 'De Vivre, Paradiso Măng Đen, Măng Đen Retreat' },
        { tier: 'Nghỉ dưỡng (Glamping / Eco Villa)', range: '1.800.000 – 3.500.000 đ/đêm', example: 'Golden Boutique Hotel Măng Đen, Rosie Garden' }
      ],
      transportCosts: [
        { item: 'Xe giường nằm thẳng TP.HCM / Đà Nẵng ↔ Măng Đen', price: '300.000 – 400.000 đ/chiều' },
        { item: 'Xe ghép Sân bay Pleiku ↔ Măng Đen (105km)', price: '180.000 – 250.000 đ/người' },
        { item: 'Thuê xe máy tại Măng Đen', price: '130.000 – 150.000 đ/ngày' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Gà nướng tiêu rừng & Cơm lam Măng Đen',
        priceRange: '240.000 – 280.000 đ/con gà • 25.000 đ/ống cơm lam',
        places: 'Gà nướng Cô Sinh (Quốc lộ 24) hoặc Quán Phố Núi',
        note: 'Gà ta ướp lá tiêu rừng, mật ong nướng than hồng da giòn thịt ngọt, ăn kèm cơm lam nếp nương dẻo thơm.'
      },
      {
        dish: 'Lẩu Xuyên Tiêu Măng Đen',
        priceRange: '250.000 – 350.000 đ/nồi',
        places: 'Lẩu Xuyên Tiêu Măng Đen (Khu phố ẩm thực trung tâm)',
        note: 'Nước lẩu hầm thảo mộc 2 ngăn cay tê nhẹ và thanh ngọt, ăn cùng rau củ hữu cơ cực giòn.'
      },
      {
        dish: 'Bánh canh cá lóc Akay & Cà phê rang xay rừng thông',
        priceRange: '35.000 – 55.000 đ',
        places: 'Bánh canh cá lóc Akay & Tiệm cà phê Eva / Siu / La Petite',
        note: 'Tô bánh canh nóng hổi nấu trong niêu đất giữ nhiệt cực lâu giữa trời lạnh.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Thác Pa Sỹ',
        area: 'Làng Kon Tu Rằng, Măng Đen',
        ticketText: '20.000 đ',
        duration: '1,5 – 2 giờ',
        bestTime: '08:30 – 11:00',
        desc: 'Ngọn thác trắng xóa đổ xuống hồ nước xanh ngọc bao quanh bởi rừng nguyên sinh và vườn tượng gỗ dân gian.'
      },
      {
        name: 'Đồi săn mây đường Trần Nhân Tông & Đồi Đức Mẹ',
        area: 'Trung tâm Măng Đen',
        ticketText: 'Miễn phí',
        duration: '1,5 giờ',
        bestTime: '05:30 – 07:00',
        desc: 'Điểm săn biển mây đại ngàn nổi tiếng nhất Kon Tum, ánh bình minh xuyên qua rừng thông đẹp mê hồn.'
      },
      {
        name: 'Hồ Đăk Ke & Con đường thông cổ thụ',
        area: 'Trung tâm Măng Đen',
        ticketText: 'Miễn phí',
        duration: '1,5 giờ',
        bestTime: '15:30 – 17:30',
        desc: 'Mặt hồ phẳng lặng soi bóng rừng thông và hoa mai anh đào, cực chill để đạp xe và uống cà phê.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Con đường thông cổ thụ – Hồ Đăk Ke & Gà nướng cơm lam',
        routeSummary: 'Cổng chào Măng Đen → Hồ Đăk Ke → Chùa Khánh Lâm → Chợ phiên',
        timeline: [
          { time: '08:00 – 10:30', activity: 'Đáp sân bay Pleiku & lên Măng Đen qua rừng thông xanh mướt', detail: 'Nhận phòng homestay gỗ dưới tán thông, hít thở bầu không khí trong lành 19°C.', cost: '180.000 đ/người' },
          { time: '11:30 – 13:30', activity: 'Thưởng thức Gà nướng tiêu rừng & Cơm lam Cô Sinh', detail: 'Đặc sản "nhất định phải thử" ngay bữa đầu tiên đặt chân đến Măng Đen.', cost: '150.000 đ/người' },
          { time: '15:00 – 17:30', activity: 'Dạo Hồ Đăk Ke, Chùa Khánh Lâm & uống cà phê giữa rừng thông', detail: 'Check-in hàng thông thẳng tắp và nhâm nhi ly cà phê Arabica rang mộc.', cost: '55.000 đ/người' },
          { time: '18:30 – 20:30', activity: 'Ăn tối Lẩu Xuyên Tiêu nóng hổi giữa tiết trời se lạnh', detail: 'Thưởng thức nồi lẩu thảo mộc 2 ngăn với rau rừng tươi ngọt.', cost: '150.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Săn mây đại ngàn – Thác Pa Sỹ – Làng Kon Bring & Farm dâu',
        routeSummary: 'Đường Trần Nhân Tông → Thác Pa Sỹ → Vườn nông trại → Cầu treo Kon Klor',
        timeline: [
          { time: '05:30 – 07:30', activity: 'Săn biển mây sáng sớm trên đường Trần Nhân Tông', detail: 'Ngắm biển mây trôi bồng bềnh dưới thung lũng, sau đó ăn sáng Bánh canh cá lóc Akay niêu đất.', cost: '45.000 đ/người' },
          { time: '09:00 – 11:30', activity: 'Khám phá Thác Pa Sỹ & Làng văn hóa Kon Bring', detail: 'Tản bộ bậc đá xuống chân thác Pa Sỹ mát lạnh và tìm hiểu nhà rông người Mơ Nâm.', cost: '20.000 đ/người' },
          { time: '14:30 – 17:00', activity: 'Tham quan Vườn hữu cơ Ê Ban & Chill quán cà phê view rừng', detail: 'Tự tay hái dâu tây, cà chua bi sạch và tận hưởng nhịp sống chậm rãi đặc trưng Măng Đen.', cost: '100.000 đ/người' }
        ]
      },
      {
        day: 3,
        title: 'Viếng Đức Mẹ Măng Đen – Mua đặc sản & Khởi hành về',
        routeSummary: 'Đức Mẹ Măng Đen → Chợ Măng Đen → Về lại điểm xuất phát',
        timeline: [
          { time: '08:00 – 10:00', activity: 'Ghé Tượng Đức Mẹ Măng Đen & uống cà phê sáng giữa sương', detail: 'Không gian tĩnh lặng linh thiêng dưới rừng thông già.', cost: '50.000 đ/người' },
          { time: '10:30 – 12:00', activity: 'Mua tiêu rừng, mật ong hoa cà phê, sâm dây Ngọc Linh làm quà', detail: 'Ăn trưa nhẹ rồi chuẩn bị hành lý rời cao nguyên.', cost: '120.000 đ/người' },
          { time: '13:30 – 16:30', activity: 'Trả phòng & Ra Sân bay Pleiku (hoặc bến xe Limousine)', detail: 'Hoặc đổ đèo Vi Ô Lắk xuống biển Quy Nhơn chỉ ~3,5 tiếng!', cost: 'Đã tính vé khứ hồi' }
        ]
      }
    ]
  },
  {
    id: 'buon-ma-thuot',
    name: 'Buôn Ma Thuột – Gia Lai',
    country: 'Việt Nam',
    region: 'vietnam',
    subRegion: 'Tây Nguyên',
    tagline: 'Thủ phủ Cà phê Việt Nam, Thác Dray Nur hùng vĩ, Đá Voi Mẹ, Hồ Lắk & Biển Hồ T’Nưng',
    description: 'Trái tim của đại ngàn Tây Nguyên: nơi bạn được chạm tay vào những ngọn thác bazan khổng lồ như Dray Nur – Dray Sáp, check-in kiến trúc nhà dài hiện đại ở Bảo tàng Thế giới Cà phê, ngắm hoàng hôn trên Hồ Lắk và chạy dọc cung đường bazan đỏ nối sang Biển Hồ T’Nưng – Hàng thông trăm tuổi Gia Lai.',
    image: 'assets/images/buon-ma-thuot.jpg',
    gradient: 'linear-gradient(135deg, #4a2c2a 0%, #9c6644 100%)',
    styles: ['mountain', 'culture', 'food', 'adventure'],
    budgetTier: 'budget',
    flightCostVND: 1600000,
    dailyCostVND: 820000,
    minDays: 2,
    maxDays: 4,
    recommendedDays: 3,
    bestSeasons: ['spring', 'winter', 'autumn'],
    bestMonths: [1, 2, 3, 4, 11, 12],
    rainyOrCautionMonths: [7, 8, 9],
    companions: ['friends', 'family', 'couple', 'solo'],
    rating: 4.8,
    visaNote: 'Nội địa — Điểm kết nối vàng giữa Đà Lạt và Măng Đen trên đường Hồ Chí Minh (QL14)',
    costSplit: { stay: 0.34, food: 0.28, transport: 0.24, activities: 0.14 },
    practicalGuide: {
      weatherSummary: 'Tháng 2–3 là mùa hoa cà phê nở trắng trời thơm ngát; tháng 11–12 mùa hoa dã quỳ vàng rực và trời khô ráo mát mẻ. Tháng 5–10 thác Dray Nur cực nhiều nước và hùng vĩ nhất.',
      airportAndArrival: 'Bay thẳng tới sân bay Buôn Ma Thuột (BMV, cách trung tâm 10km) hoặc đi xe giường nằm cabin đêm từ TP.HCM (7 tiếng, ~280k–350k/chiều). Dân phượt & tự lái chạy dọc QL14 cực êm và rộng.',
      localTransport: 'Thuê xe máy tại TP. Buôn Ma Thuột (120.000–150.000 đ/ngày) để tự do chạy đi Thác Dray Nur (25km), Đá Voi Mẹ (40km) và Hồ Lắk (50km).',
      currencyAndSim: 'Thành phố lớn hiện đại, thanh toán QR và thẻ rộng rãi khắp nơi.',
      stayAreas: [
        {
          area: 'Trung tâm TP. Buôn Ma Thuột (Ngã 6 – Đường Nguyễn Chí Thanh)',
          vibe: 'Gần Bảo tàng Thế giới Cà phê, Làng Cà phê Trung Nguyên và loạt quán bún đỏ, bánh ướt thịt nướng cực ngon',
          priceRange: '450.000 – 1.200.000 đ/đêm',
          bestFor: 'Mọi nhóm khách, đi lại và ăn uống siêu tiện'
        },
        {
          area: 'Khu nghỉ dưỡng Hồ Lắk (Lắk Tented Camp)',
          vibe: 'Lều glamping cao cấp bên mặt hồ tự nhiên lớn nhất Tây Nguyên, chèo kayak ngắm bình minh',
          priceRange: '1.800.000 – 3.500.000 đ/đêm',
          bestFor: 'Cặp đôi, gia đình thích nghỉ dưỡng sinh thái độc bản'
        }
      ],
      scamWarnings: [
        'Khuyến khích trải nghiệm mô hình du lịch thân thiện với voi (ngắm voi ăn, tắm cùng voi, không cưỡi voi) tại VQG Yok Đôn hoặc Hồ Lắk.',
        'Khi mua cà phê rang xay làm quà, chọn các xưởng rang uy tín trong thành phố để đảm bảo 100% hạt nguyên chất không độn.'
      ],
      packingChecklist: [
        'Giày thể thao bám đá khi leo Đá Voi Mẹ Yang Tao và đi bộ quanh Thác Dray Nur',
        'Kính râm, kem chống nắng và áo khoác nhẹ cho buổi tối cao nguyên',
        'Thuốc xịt côn trùng nếu lưu trú khu vực gần hồ Lắk / rừng sinh thái'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Bảo tàng Thế giới Cà phê (tham quan + triển lãm)', priceVND: 150000, note: 'Kiến trúc nhà dài hiện đại chụp ảnh siêu sang' },
        { name: 'Cụm Thác Dray Nur & Thác Dray Sáp', priceVND: 40000, note: 'Ngọn thác bazan hùng vĩ bậc nhất Tây Nguyên' },
        { name: 'Buôn Đôn – Cầu treo Sêrêpốk', priceVND: 40000, note: 'Trải nghiệm văn hóa cồng chiêng & nhà sàn cổ' },
        { name: 'Đá Voi Mẹ Yang Tao & Biển Hồ T’Nưng', priceVND: 0, note: 'Miễn phí tham quan (chỉ gửi xe 10k)' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Homestay / Hotel trung tâm)', range: '350.000 – 650.000 đ/đêm', example: 'Zan Homestay, Lee’s House Buôn Ma Thuột' },
        { tier: 'Tiêu chuẩn (Khách sạn 4* trung tâm)', range: '850.000 – 1.500.000 đ/đêm', example: 'Elephants Hotel, Sài Gòn – Ban Mê Hotel' },
        { tier: 'Nghỉ dưỡng (Resort / Glamping Hồ Lắk)', range: '2.000.000 – 4.200.000 đ/đêm', example: 'Lắk Tented Camp, Mường Thanh Luxury BMT' }
      ],
      transportCosts: [
        { item: 'Xe giường nằm cabin TP.HCM ↔ Buôn Ma Thuột', price: '280.000 – 350.000 đ/chiều' },
        { item: 'Thuê xe máy tại TP. Buôn Ma Thuột', price: '130.000 – 150.000 đ/ngày' },
        { item: 'Xe khách nối Buôn Ma Thuột ↔ Pleiku / Đà Lạt', price: '180.000 – 220.000 đ/chiều' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Bánh ướt thịt nướng chồng đĩa',
        priceRange: '50.000 – 70.000 đ/người (ăn no nê)',
        places: 'Bánh ướt thịt nướng 45 Trần Nhật Duật, TP. Buôn Ma Thuột',
        note: 'Tự cuốn từng đĩa bánh ướt nóng mỏng với thịt nướng thơm lừng, xoài xanh, dưa chua và mắm nêm siêu cuốn.'
      },
      {
        dish: 'Bún đỏ Ban Mê',
        priceRange: '25.000 – 35.000 đ/tô',
        places: 'Bún đỏ đường Phan Đình Giót (mở từ 14h chiều)',
        note: 'Sợi bún to nhuộm màu điều đỏ au ăn cùng riêu cua, trứng cút, rau cần nước giòn sần sật.'
      },
      {
        dish: 'Gà nướng Bản Đôn & Cà phê Phin Ban Mê',
        priceRange: '280.000 đ/con gà • 30.000 đ/ly cà phê',
        places: 'Khu du lịch Buôn Đôn & Phố cà phê Nguyễn Đình Chiểu / Arul Coffee',
        note: 'Hương vị cà phê Robusta nguyên bản đậm đà bậc nhất Việt Nam.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Thác Dray Nur',
        area: 'Cách TP. BMT 25km',
        ticketText: '40.000 đ',
        duration: '2 giờ',
        bestTime: '08:00 – 10:30 (nắng sớm cực đẹp)',
        desc: 'Bức tường nước khổng lồ cao 30m, dài 250m đổ ầm ầm xuống vách đá bazan đen tạo làn sương trắng xóa.'
      },
      {
        name: 'Bảo tàng Thế giới Cà phê',
        area: 'Đường Nguyễn Đình Chiểu, TP. BMT',
        ticketText: '150.000 đ',
        duration: '2 giờ',
        bestTime: '08:00 – 10:00 hoặc 15:00 – 17:00',
        desc: 'Công trình kiến trúc uốn lượn lấy cảm hứng từ nhà dài Ê Đê, trưng bày hơn 10.000 hiện vật cà phê thế giới.'
      },
      {
        name: 'Đá Voi Mẹ Yang Tao & Hồ Lắk',
        area: 'Huyện Lắk (QL27 đi Đà Lạt)',
        ticketText: 'Miễn phí',
        duration: '2,5 giờ',
        bestTime: '15:00 – 17:30',
        desc: 'Tảng đá nguyên khối lớn nhất Việt Nam có thể leo lên đỉnh ngắm toàn cảnh núi rừng và hồ Lắk thơ mộng.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Bảo tàng Thế giới Cà phê – Buôn Ako Dhong & Bánh ướt chồng đĩa',
        routeSummary: 'TP. BMT → Bảo tàng Cà phê → Buôn Ako Dhong → Đường sách Cà phê',
        timeline: [
          { time: '08:00 – 09:30', activity: 'Đáp sân bay Buôn Ma Thuột & ăn sáng Bánh ướt thịt nướng chồng đĩa', detail: 'Nhận phòng trung tâm rồi thưởng thức món bánh ướt tự cuốn trứ danh đường Trần Nhật Duật.', cost: '60.000 đ/người' },
          { time: '10:00 – 12:00', activity: 'Check-in Bảo tàng Thế giới Cà phê', detail: 'Khám phá kiến trúc nhà dài hiện đại, thưởng thức ly cà phê pha chế chuẩn vị cao nguyên.', cost: '150.000 đ/người' },
          { time: '15:00 – 17:30', activity: 'Thăm Buôn Ako Dhong (buôn giàu đẹp nhất Tây Nguyên) & uống cà phê Arul', detail: 'Ngắm những ngôi nhà dài gỗ truyền thống của người Ê Đê ẩn mình dưới vườn cây xanh mát.', cost: '45.000 đ/người' },
          { time: '18:30 – 20:30', activity: 'Ăn tối Bún đỏ Phan Đình Giót & dạo Đường sách Cà phê', detail: 'Trải nghiệm ẩm thực đường phố giá cực mềm của phố núi Ban Mê.', cost: '80.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Thác Dray Nur – Đá Voi Mẹ Yang Tao & Hoàng hôn Hồ Lắk',
        routeSummary: 'TP. BMT → Thác Dray Nur → Đá Voi Mẹ → Hồ Lắk',
        timeline: [
          { time: '08:00 – 10:30', activity: 'Chiêm ngưỡng Thác Dray Nur hùng vĩ', detail: 'Đi bộ qua cầu treo gỗ ngắm toàn cảnh bức tường nước trắng xóa và chụp ảnh vách đá bazan.', cost: '40.000 đ/người' },
          { time: '11:30 – 13:30', activity: 'Ăn trưa gà nướng cơm lam & cá lăng sông Sêrêpốk', detail: 'Nghỉ trưa rồi chạy cung đường QL27 hướng về huyện Lắk.', cost: '160.000 đ/người' },
          { time: '14:30 – 17:30', activity: 'Chinh phục Đá Voi Mẹ Yang Tao & Đón hoàng hôn Hồ Lắk', detail: 'Leo lên lưng tảng đá nguyên khối ngắm toàn cảnh thung lũng rồi dạo thuyền độc mộc trên Hồ Lắk.', cost: '100.000 đ/người' }
        ]
      },
      {
        day: 3,
        title: 'Biển Hồ T’Nưng – Hàng thông trăm tuổi Gia Lai & Khởi hành về',
        routeSummary: 'Buôn Ma Thuột → Biển Hồ Pleiku / Buôn Đôn → Về lại điểm xuất phát',
        timeline: [
          { time: '08:00 – 11:00', activity: 'Tham quan Cầu treo Buôn Đôn hoặc nối tuyến Biển Hồ T’Nưng Gia Lai', detail: 'Ngắm "Đôi mắt Pleiku" xanh biếc giữa miệng núi lửa cổ và con đường hàng thông trăm tuổi.', cost: '40.000 đ/người' },
          { time: '11:30 – 13:00', activity: 'Ăn trưa Phở khô Gia Lai 2 tô & mua cà phê rang mộc', detail: 'Mua thêm hạt điều, mật ong hoa cà phê, bơ sáp Đắk Lắk làm quà.', cost: '70.000 đ/người' },
          { time: '14:30 – 16:30', activity: 'Trả phòng & Ra sân bay Buôn Ma Thuột (hoặc nối chặng Măng Đen / Đà Lạt)', detail: 'Kết thúc chuyến vi vu đại ngàn đầy nắng gió và hương cà phê.', cost: 'Đã tính vé khứ hồi' }
        ]
      }
    ]
  },
  {
    id: 'vinh-hy-ninh-thuan',
    name: 'Ninh Thuận – Vĩnh Hy',
    country: 'Việt Nam',
    region: 'vietnam',
    subRegion: 'Duyên hải Nam Trung Bộ',
    tagline: 'Cung đường biển DT702 đẹp nhất Việt Nam, Hang Rái, Vịnh Vĩnh Hy xanh như ngọc & Vườn nho Thái An',
    description: 'Ninh Thuận là vùng đất "nắng như phan, gió như rang" sở hữu vẻ đẹp bán sa mạc và biển đảo hoang sơ không trộn lẫn. Cung đường ven biển DT702 uốn quanh Vườn quốc gia Núi Chúa qua Vịnh Vĩnh Hy, Hang Rái, Đồi cừu An Hòa và Mũi Dinh luôn đứng top đầu danh sách những cung đường đẹp nhất Việt Nam.',
    image: 'assets/images/vinh-hy-ninh-thuan.jpg',
    gradient: 'linear-gradient(135deg, #0077b6 0%, #00b4d8 100%)',
    styles: ['beach', 'adventure', 'relax'],
    budgetTier: 'budget',
    flightCostVND: 1700000,
    dailyCostVND: 880000,
    minDays: 2,
    maxDays: 4,
    recommendedDays: 3,
    bestSeasons: ['spring', 'summer', 'autumn'],
    bestMonths: [2, 3, 4, 5, 6, 7, 8, 9],
    rainyOrCautionMonths: [10, 11],
    companions: ['friends', 'couple', 'family', 'solo'],
    rating: 4.9,
    visaNote: 'Nội địa — Đi cao tốc TP.HCM – Vĩnh Hảo – Phan Rang chỉ 4 tiếng cực nhanh!',
    costSplit: { stay: 0.36, food: 0.26, transport: 0.22, activities: 0.16 },
    practicalGuide: {
      weatherSummary: 'Nắng ráo gần như quanh năm (hơn 300 ngày nắng!). Đẹp nhất tháng 3–8 khi biển Vĩnh Hy phẳng lặng trong vắt thấy san hô; tháng 1–3 rêu xanh phủ kín thềm san hô cổ Hang Rái chụp ảnh siêu thực.',
      airportAndArrival: 'Cao tốc TP.HCM – Cam Lâm thông suốt nên đi xe khách/limousine hoặc tự lái ô tô từ TP.HCM ra Phan Rang – Vĩnh Hy chỉ ~4–4,5 tiếng (~220k–280k/chiều). Đi tàu hỏa xuống Ga Tháp Chàm hoặc bay tới sân bay Cam Ranh (cách Vĩnh Hy chỉ 60km theo đường biển DT702 tuyệt đẹp!).',
      localTransport: 'Bắt buộc nên thuê xe máy (130.000–150.000 đ/ngày) hoặc lái xe riêng dọc tuyến DT702 để dừng chụp ảnh ở mọi khúc cua ngắm biển xanh ngắt.',
      currencyAndSim: 'Thanh toán QR rộng rãi tại Phan Rang & Vĩnh Hy; mang ít tiền mặt khi ghé vườn nho Thái An và đồng cừu.',
      stayAreas: [
        {
          area: 'Làng chài Vịnh Vĩnh Hy',
          vibe: 'Mở cửa là thấy thuyền thúng và vịnh biển xanh ngọc, sát bến tàu đáy kính ngắm san hô & bè hải sản',
          priceRange: '500.000 – 1.400.000 đ/đêm',
          bestFor: 'Cặp đôi, nhóm bạn trẻ thích chill biển hoang sơ'
        },
        {
          area: 'Biển Ninh Chữ (TP. Phan Rang)',
          vibe: 'Bãi cát mịn dài 10km, nhiều resort đẹp giá hợp lý và cực gần khu ăn bánh căn, cơm gà Phan Rang',
          priceRange: '600.000 – 1.800.000 đ/đêm',
          bestFor: 'Gia đình muốn tiện nghi và tắm biển êm'
        }
      ],
      scamWarnings: [
        'Vườn nho Thái An cho vào tham quan chụp ảnh miễn phí — bạn chỉ trả tiền mua nho tự cắt (~40.000–60.000 đ/kg) và mật nho, không nên hái quả không mua.',
        'Đi tàu đáy kính ngắm san hô & lặn ngắm san hô nên ghép nhóm tại bến Vĩnh Hy (~100k–150k/người) để tiết kiệm.'
      ],
      packingChecklist: [
        'Kem chống nắng SPF50+, kính râm, áo khoác chống nắng vì nắng Ninh Thuận rất trong và gắt',
        'Đồ bơi, dép kẹp & giày bám đá khi đi trên thềm san hô Hang Rái',
        'Áo sáng màu (trắng, vàng bơ, đỏ san hô) nổi bật tuyệt đối trên nền biển xanh và đá trắng'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Hang Rái – VQG Núi Chúa', priceVND: 40000, note: 'Đã gồm xe điện đưa từ cổng vào thềm san hô cổ' },
        { name: 'Tàu đáy kính ngắm san hô Vịnh Vĩnh Hy', priceVND: 120000, note: 'Ghép tàu ngắm san hô + tắm biển Bãi Cóc' },
        { name: 'Tháp Po Klong Garai (Di tích Chăm cổ)', priceVND: 20000, note: 'Cụm tháp Chăm nguyên vẹn và đẹp nhất Việt Nam' },
        { name: 'Đồng cừu An Hòa (gửi xe + vào chụp ảnh)', priceVND: 30000, note: 'Chụp ảnh cùng đàn cừu hàng trăm con' },
        { name: 'Cung đường biển DT702 & Vườn nho Thái An', priceVND: 0, note: 'Miễn phí check-in (trả tiền nho tự cắt nếu mua)' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Homestay làng chài Vĩnh Hy)', range: '400.000 – 750.000 đ/đêm', example: 'Lồ Ồ Homestay, Chành Rành House, Nhà của Nắng' },
        { tier: 'Tiêu chuẩn (Resort biển Ninh Chữ / Vĩnh Hy)', range: '1.000.000 – 1.900.000 đ/đêm', example: 'Vĩnh Hy Resort, Aniise Villa Resort, TTC Resort Ninh Thuận' },
        { tier: 'Nghỉ dưỡng (6* Đẳng cấp thế giới)', range: '18.000.000 – 35.000.000 đ/đêm', example: 'Amanoi Resort Ninh Thuận (top resort đắt giá nhất VN)' }
      ],
      transportCosts: [
        { item: 'Xe Limousine / Giường nằm cao tốc TP.HCM ↔ Phan Rang', price: '220.000 – 280.000 đ/chiều' },
        { item: 'Thuê xe máy chạy cung DT702 Vĩnh Hy – Bình Tiên', price: '130.000 – 150.000 đ/ngày' },
        { item: 'Xe địa hình / Xe máy cày vượt đồi cát Mũi Dinh', price: '100.000 – 150.000 đ/người' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Hải sản nhà bè Vịnh Vĩnh Hy (Tôm hùm, Nhum, Ốc vú nàng)',
        priceRange: '220.000 – 380.000 đ/người',
        places: 'Nhà bè nổi Út Thành / Bè Vĩnh Tiến trên Vịnh Vĩnh Hy',
        note: 'Hải sản đánh bắt trong ngày bơi sống tại lồng, chế biến nướng mỡ hành, hấp sả tươi ngọt xuất sắc.'
      },
      {
        dish: 'Bánh căn – Bánh xèo hải sản Ninh Thuận',
        priceRange: '40.000 – 60.000 đ/người',
        places: 'Bánh căn Hồ Cá (Trần Quang Diệu) hoặc Bánh xèo Quê Hương',
        note: 'Đổ khuôn đất nóng giòn chấm 4 loại nước chấm pha chung: mắm nêm, mắm đậu phộng, mắm cá kho và mắm tỏi ớt.'
      },
      {
        dish: 'Thịt cừu nướng thảo mộc & Cơm gà Khánh Kỳ',
        priceRange: '60.000 – 180.000 đ/người',
        places: 'Cơm gà Khánh Kỳ (61 Trần Quang Diệu) & Quán Cừu Ống Tre',
        note: 'Thịt cừu Ninh Thuận chăn thả tự nhiên mềm ngọt không hôi, nướng thơm phức.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Vịnh Vĩnh Hy & Cung đường biển DT702',
        area: 'Vĩnh Hải, Ninh Hải',
        ticketText: 'Miễn phí (tàu 120k)',
        duration: '3 – 4 giờ',
        bestTime: '08:00 – 11:00 (biển xanh ngọc nhất)',
        desc: 'Một trong 4 vịnh đẹp nhất Việt Nam, ôm trọn bởi núi đá VQG Núi Chúa và nước biển trong vắt.'
      },
      {
        name: 'Hang Rái (Thác trên biển)',
        area: 'Vườn Quốc Gia Núi Chúa',
        ticketText: '40.000 đ',
        duration: '1,5 giờ',
        bestTime: '05:30 – 07:30 (đón bình minh đẹp nhất VN)',
        desc: 'Thềm san hô cổ hóa thạch hàng triệu năm tạo hiệu ứng sóng đánh tràn như thác nước trên biển.'
      },
      {
        name: 'Đồi cát & Mũi Dinh – Hải đăng cổ',
        area: 'Thuận Nam (cách Phan Rang 30km)',
        ticketText: 'Miễn phí',
        duration: '2,5 giờ',
        bestTime: '15:00 – 17:30',
        desc: 'Tiểu sa mạc cát vàng sát bờ biển Bãi Tràng xanh ngắt và ngọn hải đăng đá cổ hơn 100 năm tuổi.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Tháp Po Klong Garai – Đồi cừu An Hòa & Chạy cung đường biển DT702',
        routeSummary: 'Phan Rang → Tháp Chăm → Đồng cừu An Hòa → Vườn nho Thái An → Vĩnh Hy',
        timeline: [
          { time: '07:30 – 09:30', activity: 'Khởi hành cao tốc từ TP.HCM & Tham quan Tháp Chăm Po Klong Garai', detail: 'Ghé cụm tháp Chăm cổ màu đỏ gạch trên đồi Trầu rồi ăn trưa Cơm gà Khánh Kỳ trứ danh.', cost: '80.000 đ/người' },
          { time: '14:00 – 15:30', activity: 'Chụp ảnh Đồng cừu An Hòa & tự tay hái nho tại Vườn nho Thái An', detail: 'Uống ly siro nho mát lạnh miễn phí dưới giàn nho trĩu quả.', cost: '60.000 đ/người' },
          { time: '16:00 – 18:00', activity: 'Chạy cung đường biển DT702 về Vịnh Vĩnh Hy & ngắm hoàng hôn', detail: 'Một bên là núi đá Núi Chúa, một bên là vịnh biển xanh ngắt — đẹp nín thở ở mọi góc cua.', cost: 'Miễn phí' },
          { time: '18:30 – 20:30', activity: 'Ăn tối hải sản tươi sống trên nhà bè nổi Vịnh Vĩnh Hy', detail: 'Thưởng thức mực một nắng, ốc vú nàng, nhum nướng mỡ hành và cháo hải sản.', cost: '260.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Bình minh Hang Rái – Tàu đáy kính ngắm san hô & Tắm biển Bãi Cóc',
        routeSummary: 'Hang Rái → Bến tàu Vĩnh Hy → Bãi Cóc / Bãi Kinh → Biển Ninh Chữ',
        timeline: [
          { time: '05:30 – 07:30', activity: 'Đón bình minh "thác trên biển" tại Hang Rái', detail: 'Khoảnh khắc mặt trời đỏ rực nhô lên trên thềm san hô cổ với sóng vỗ tung bọt trắng xóa.', cost: '40.000 đ/người' },
          { time: '09:00 – 12:00', activity: 'Đi tàu đáy kính ngắm san hô & tắm biển Bãi Cóc trong vắt', detail: 'Lặn ống thở ngắm rạn san hô đủ màu sắc và thả mình trong làn nước xanh ngọc.', cost: '120.000 đ/người' },
          { time: '15:00 – 18:00', activity: 'Chạy tiếp đoạn DT702 qua Bãi Nước Ngọt – Bình Tiên & về Ninh Chữ', detail: 'Ăn tối Bánh căn – Bánh xèo hải sản Phan Rang giòn rụm.', cost: '70.000 đ/người' }
        ]
      },
      {
        day: 3,
        title: 'Tiểu sa mạc Mũi Dinh – Hải đăng cổ & Khởi hành về',
        routeSummary: 'Ninh Chữ → Đồi cát Mũi Dinh → Bãi Tràng → Về lại TP.HCM / Nha Trang',
        timeline: [
          { time: '07:30 – 10:30', activity: 'Khám phá tiểu sa mạc Mũi Dinh & tắm biển Bãi Tràng', detail: 'Chạy cung đường ven biển phía Nam ngắm đàn dê, cừu và cánh đồng điện gió khổng lồ.', cost: '100.000 đ/người' },
          { time: '11:30 – 13:00', activity: 'Ăn trưa thịt cừu nướng & mua nho tươi, tỏi Phan Rang làm quà', detail: 'Nghỉ trưa rồi chuẩn bị hành lý.', cost: '160.000 đ/người' },
          { time: '14:00 – 18:30', activity: 'Lên xe Limousine chạy thẳng cao tốc về lại TP.HCM', detail: 'Hoặc chạy tiếp 1,5 tiếng ra Nha Trang / ngược đèo Ngoạn Mục lên Đà Lạt chỉ 2,5 tiếng!', cost: 'Đã tính vé khứ hồi' }
        ]
      }
    ]
  },
  {
    id: 'can-tho-mien-tay',
    name: 'Cần Thơ – Miền Tây Sông Nước',
    country: 'Việt Nam',
    region: 'vietnam',
    subRegion: 'Đồng bằng sông Cửu Long',
    tagline: 'Chợ nổi Cái Răng nhộn nhịp bình minh, ăn hủ tiếu trên ghe, Cồn Sơn miệt vườn & Rừng tràm Trà Sư',
    description: 'Thủ phủ miền Tây sông nước hiền hòa, hào sảng: nơi bạn dậy sớm 5h30 ngồi ghe gỗ len lỏi giữa hàng trăm chiếc thuyền chất đầy dưa hấu, khóm, chôm chôm tại Chợ nổi Cái Răng, thưởng thức tô hủ tiếu lắc nóng hổi ngay trên sóng nước, thăm vườn trái cây Cồn Sơn xem cá lóc bay và thả hồn giữa màu xanh bất tận của Rừng tràm Trà Sư.',
    image: 'assets/images/can-tho-mien-tay.jpg',
    gradient: 'linear-gradient(135deg, #2d6a4f 0%, #74c69d 100%)',
    styles: ['culture', 'food', 'relax'],
    budgetTier: 'budget',
    flightCostVND: 1650000,
    dailyCostVND: 750000,
    minDays: 2,
    maxDays: 4,
    recommendedDays: 2,
    bestSeasons: ['summer', 'autumn', 'spring'],
    bestMonths: [1, 2, 5, 6, 7, 9, 10, 11],
    rainyOrCautionMonths: [8],
    companions: ['family', 'friends', 'couple', 'solo'],
    rating: 4.8,
    visaNote: 'Nội địa — Đi cao tốc TP.HCM – Trung Lương – Mỹ Thuận – Cần Thơ chỉ 2,5–3 tiếng!',
    costSplit: { stay: 0.34, food: 0.32, transport: 0.2, activities: 0.14 },
    practicalGuide: {
      weatherSummary: 'Tháng 5–7 mùa trái cây miệt vườn chín rộ (chôm chôm, sầu riêng, măng cụt, dâu Hạ Châu); tháng 9–11 mùa nước nổi miền Tây tuyệt đẹp để đi Rừng tràm Trà Sư và ăn lẩu cá linh bông điên điển!',
      airportAndArrival: 'Cao tốc TP.HCM – Cần Thơ thông suốt rút ngắn thời gian chỉ còn 2,5–3 tiếng! Xe Phương Trang / Thành Bưởi chạy liên tục 24/24 (~165k/chiều). Khách miền Bắc/Trung bay thẳng tới Sân bay Quốc tế Cần Thơ (VCA) chỉ cách Bến Ninh Kiều 10km.',
      localTransport: 'Đi lại trong TP. Cần Thơ bằng Grab/Xanh SM hoặc thuê xe máy (120.000 đ/ngày). Đi Chợ nổi Cái Răng thuê ghe tại Bến Ninh Kiều lúc 05:15 sáng (ghép ghe ~60k–80k/người, bao ghe riêng 350k–450k/ghe).',
      currencyAndSim: 'Đô thị trung tâm miền Tây cực tiện nghi, QR khắp nơi; chuẩn bị ít tiền lẻ 10k–50k khi ăn sáng và mua trái cây trên ghe ở Chợ nổi.',
      stayAreas: [
        {
          area: 'Bến Ninh Kiều (Quận Ninh Kiều)',
          vibe: 'Trung tâm sầm uất nhất Cần Thơ, sáng đi bộ 2 phút ra bến tàu Chợ nổi, tối dạo cầu đi bộ & chợ đêm',
          priceRange: '450.000 – 1.400.000 đ/đêm',
          bestFor: 'Mọi nhóm khách, đặc biệt gia đình & người đi lần đầu'
        },
        {
          area: 'Khu nghỉ dưỡng sinh thái Cồn Ấu / Phong Điền',
          vibe: 'Resort biệt lập giữa cù lao xanh mướt trên sông Hậu, cực yên tĩnh và sang trọng',
          priceRange: '2.200.000 – 6.500.000 đ/đêm',
          bestFor: 'Nghỉ dưỡng cao cấp, cặp đôi & gia đình thích không gian xanh'
        }
      ],
      scamWarnings: [
        'Đi Chợ nổi Cái Răng PHẢI xuất phát từ 05:15 – 05:45 sáng; sau 07:30 chợ vãn dần và nắng lên cao sẽ kém sôi động.',
        'Hỏi giá rõ ràng trước khi bao ghe riêng tại Bến Ninh Kiều hoặc đặt trước qua khách sạn/tour uy tín.'
      ],
      packingChecklist: [
        'Trang phục thoáng mát, nón lá / mũ rộng vành và kem chống nắng khi đi ghe sông nước',
        'Dép sandal dễ tháo khi lên xuống ghe gỗ và tham quan vườn trái cây',
        'Thuốc xịt muỗi nếu đi sâu vào vườn sinh thái hoặc Rừng tràm Trà Sư'
      ]
    },
    priceReference: {
      tickets: [
        { name: 'Thuyền đi Chợ nổi Cái Răng + Lò hủ tiếu (ghép ghe)', priceVND: 80000, note: 'Bao ghe riêng 2–6 người: ~400.000 đ/chuyến' },
        { name: 'Tour miệt vườn Cồn Sơn (đò + cá lóc bay + làm bánh dân gian + ăn trái cây)', priceVND: 150000, note: 'Trải nghiệm miệt vườn chân thực & cực vui!' },
        { name: 'Nhà cổ Bình Thủy (150 năm tuổi)', priceVND: 20000, note: 'Kiến trúc Đông – Tây tuyệt đẹp, bối cảnh phim Người Tình' },
        { name: 'Du thuyền Cần Thơ ăn tối nghe Đờn ca tài tử trên sông Hậu', priceVND: 250000, note: 'Gồm ăn tối chọn món trên du thuyền lộng gió' }
      ],
      accommodations: [
        { tier: 'Tiết kiệm (Homestay / Hotel Bến Ninh Kiều)', range: '350.000 – 650.000 đ/đêm', example: 'Winter Spring Homestay, Mekong Rose Hotel' },
        { tier: 'Tiêu chuẩn (Khách sạn 4* trung tâm)', range: '950.000 – 1.600.000 đ/đêm', example: 'TTC Hotel Cần Thơ, Charmant Suites, Mường Thanh' },
        { tier: 'Nghỉ dưỡng (Resort 5* trên cù lao sông Hậu)', range: '2.800.000 – 7.500.000 đ/đêm', example: 'Azerai Can Tho Resort, Victoria Can Tho Resort' }
      ],
      transportCosts: [
        { item: 'Xe giường nằm Phương Trang / Thành Bưởi TP.HCM ↔ Cần Thơ', price: '165.000 – 190.000 đ/chiều' },
        { item: 'Thuê xe máy tại Cần Thơ', price: '120.000 – 150.000 đ/ngày' },
        { item: 'Xe khách nối Cần Thơ ↔ Hà Tiên / Rạch Giá (đi Phú Quốc)', price: '160.000 – 200.000 đ/chiều' }
      ]
    },
    signatureFoods: [
      {
        dish: 'Hủ tiếu lắc & Cà phê sữa đá trên ghe Chợ nổi',
        priceRange: '35.000 – 45.000 đ/tô',
        places: 'Ghe hủ tiếu Cô Sáu / Chú Hai ngay giữa Chợ nổi Cái Răng',
        note: 'Ngồi trên ghe dập dềnh sóng nước, thưởng thức tô hủ tiếu nước lèo ngọt xương và ly cà phê sáng cực "chill".'
      },
      {
        dish: 'Lẩu mắm & Lẩu vịt nấu chao Cần Thơ',
        priceRange: '220.000 – 320.000 đ/nồi (3–4 người)',
        places: 'Vịt nấu chao Thành Giao (Hẻm 1 Lý Tự Trọng) & Lẩu mắm Dạ Lý',
        note: 'Vịt xiêm mềm béo nấu chao đỏ thơm nức, hoặc lẩu mắm ăn kèm hơn 20 loại rau đồng bông súng, kèo nèo.'
      },
      {
        dish: 'Bánh xèo củ hũ dừa & Bánh cống Cô Út',
        priceRange: '45.000 – 70.000 đ/người',
        places: 'Bánh xèo 7 Tới (Cái Sơn Hàng Bàng) & Bánh cống Cô Út (86/38 Lý Tự Trọng)',
        note: 'Bánh xèo đổ chảo gang giòn tan nhân tôm thịt củ hũ dừa ngọt lịm, cuốn rau rừng chấm mắm chua ngọt.'
      }
    ],
    highlightsDetailed: [
      {
        name: 'Chợ nổi Cái Răng',
        area: 'Sông Cần Thơ (cách Bến Ninh Kiều 30p ghe)',
        ticketText: '80.000 đ (ghép ghe)',
        duration: '2,5 giờ',
        bestTime: '05:15 – 07:30 sáng',
        desc: 'Di sản văn hóa phi vật thể quốc gia — bức tranh sông nước sống động nhất miền Tây với cây bẹo treo trái cây.'
      },
      {
        name: 'Làng du lịch cộng đồng Cồn Sơn',
        area: 'Quận Bình Thủy (đi đò 5 phút từ bến Cô Bắc)',
        ticketText: '150.000 đ',
        duration: '3 giờ',
        bestTime: '09:00 – 15:00',
        desc: 'Thăm bè cá sông Hậu, xem màn trình diễn cá lóc bay, tự tay đổ bánh kẹp cuốn và ăn trái cây tại vườn.'
      },
      {
        name: 'Nhà cổ Bình Thủy & Bến Ninh Kiều',
        area: 'TP. Cần Thơ',
        ticketText: '20.000 đ',
        duration: '2 giờ',
        bestTime: '15:00 – 20:00',
        desc: 'Ngôi nhà cổ 150 năm giao thoa kiến trúc Pháp – Nam Bộ và dạo cầu tình yêu Ninh Kiều rực rỡ về đêm.'
      }
    ],
    itinerary: [
      {
        day: 1,
        title: 'Nhà cổ Bình Thủy – Miệt vườn Cồn Sơn & Du thuyền sông Hậu',
        routeSummary: 'TP.HCM → Cần Thơ → Nhà cổ Bình Thủy → Cồn Sơn → Bến Ninh Kiều',
        timeline: [
          { time: '07:00 – 10:00', activity: 'Khởi hành cao tốc từ TP.HCM về Cần Thơ & nhận phòng Bến Ninh Kiều', detail: 'Chạy cao tốc Trung Lương – Mỹ Thuận – Cần Thơ siêu êm chỉ 2,5–3 tiếng, ghé ăn nhẹ bánh cống Cô Út.', cost: '50.000 đ/người' },
          { time: '10:30 – 11:45', activity: 'Tham quan Nhà cổ Bình Thủy 150 năm tuổi', detail: 'Ngắm kiến trúc Pháp cổ, vườn lan quý và những món đồ gỗ chạm khắc tinh xảo.', cost: '20.000 đ/người' },
          { time: '13:30 – 16:30', activity: 'Qua đò khám phá Cồn Sơn: xem cá lóc bay, làm bánh dân gian & hái trái cây', detail: 'Trải nghiệm đời sống miệt vườn hào sảng, thưởng thức chôm chôm, nhãn, ổi ngọt ngay tại vườn.', cost: '150.000 đ/người' },
          { time: '18:30 – 21:00', activity: 'Ăn Lẩu vịt nấu chao Thành Giao & Dạo cầu đi bộ Bến Ninh Kiều', detail: 'Ngắm sông Hậu lung linh ánh đèn và thưởng thức đờn ca tài tử Nam Bộ.', cost: '150.000 đ/người' }
        ]
      },
      {
        day: 2,
        title: 'Bình minh Chợ nổi Cái Răng – Lò hủ tiếu – Bánh xèo 7 Tới & Khởi hành về',
        routeSummary: 'Bến Ninh Kiều → Chợ nổi Cái Răng → Lò hủ tiếu → Vườn cacao → Về lại TP.HCM',
        timeline: [
          { time: '05:15 – 08:00', activity: 'Đi ghe Chợ nổi Cái Răng: ăn sáng hủ tiếu lắc & cà phê ngay trên sông', detail: 'Hòa mình vào không khí mua bán sôi động trên sông nước, mua khóm gọt sẵn ngọt lịm và ghé lò hủ tiếu truyền thống.', cost: '125.000 đ/người' },
          { time: '09:30 – 11:30', activity: 'Ghé Thiền viện Trúc Lâm Phương Nam & Vườn Cacao Mười Cương', detail: 'Uống ly cacao nguyên chất mát lạnh và mua sô-cô-la thủ công, bánh pía, khô cá lóc làm quà.', cost: '70.000 đ/người' },
          { time: '12:00 – 13:30', activity: 'Ăn trưa Bánh xèo củ hũ dừa 7 Tới giòn rụm', detail: 'Bữa trưa đậm chất Nam Bộ trước khi lên đường.', cost: '90.000 đ/người' },
          { time: '14:30 – 17:30', activity: 'Lên xe Limousine chạy thẳng cao tốc về lại TP.HCM', detail: 'Hoặc đi tiếp xuống Hà Tiên / Trần Đề lên tàu cao tốc ra Đảo Ngọc Phú Quốc / Côn Đảo!', cost: 'Đã tính vé khứ hồi' }
        ]
      }
    ]
  }
];
