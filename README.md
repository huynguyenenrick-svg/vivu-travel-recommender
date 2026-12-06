# 🧭 ViVu — Ứng Dụng Gợi Ý & Lập Kế Hoạch Du Lịch Thông Minh

> **Live Demo:** https://vivu-goi-y-du-lich.netlify.app

**ViVu** là ứng dụng web gợi ý địa điểm và lập kế hoạch du lịch trọn gói (đơn điểm & đa điểm đến) dành cho người Việt, được xây dựng theo phong cách giao diện **Liquid Glass** hiện đại, không phụ thuộc framework nặng (Pure HTML5 / CSS3 / Vanilla ES Modules).

---

## ✨ Tính Năng Nổi Bật

### 1. Hệ thống Gợi ý Thông minh (`% Hợp Gu`)
- **32 điểm đến chọn lọc** (21 điểm trải dài khắp Việt Nam từ Đông Bắc, Tây Bắc, Bắc Trung Bộ, Tây Nguyên, Nam Trung Bộ đến Miền Tây & Hải đảo + 11 điểm Quốc tế châu Á, châu Âu, Úc) với 32 ảnh địa danh thật đã kiểm duyệt.
- **Bộ lọc 7 tiêu chí kết hợp thanh ngân sách thời gian thực**: Khu vực, ngân sách tối đa/người, thời lượng chuyến đi, mùa du lịch, đi cùng ai, phong cách trải nghiệm và **phương tiện di chuyển mong muốn** (Máy bay, Xe khách/Limousine, Tàu hỏa, Ô tô cá nhân, Xe máy phượt, Tàu cao tốc).
- **Quick Mood Strip** lọc nhanh 1 chạm theo cảm hứng + **Vòng quay "Đi đại đi!" (Roulette)** kèm hiệu ứng pháo giấy Canvas.

### 2. Ghép & Tinh Chỉnh Hành Trình Đa Điểm Đến (`Multi-Destination Trip Studio`)
- **14 cung đường kinh điển dựng sẵn** phủ khắp các vùng miền Việt Nam & Quốc tế (*Đông Bắc Hùng Vĩ*, *Tây Bắc Tứ Đại Đỉnh Đèo*, *Đại Ngàn Tây Nguyên*, *Kỳ Quan Hang Động – Di Sản*, *Miền Trung Di Sản*, *Cung Biển Đẹp Nhất VN DT702*, *Miền Tây Sông Nước – Đảo Ngọc*, *Singapore – Bali*, *Nhật Bản – Hàn Quốc*, *Pháp – Thụy Sĩ Alps*...) hoặc **tự ghép 2–5 điểm bất kỳ**.
- **Đồng bộ lịch trình động theo phương tiện**: Chọn Xe máy phượt, Ô tô cá nhân, Tàu hỏa, Xe khách/Limousine, Tàu cao tốc hay Máy bay sẽ tự động cập nhật chặng đến, chặng nối liên tỉnh và chặng về trong lịch trình từng giờ.
- **Tinh chỉnh phương tiện đầu/cuối & từng chặng nối liên tỉnh**: Đổi trực tiếp loại xe/tàu/máy bay và đơn giá cho từng chặng nối; tự động chia chi phí theo đầu người, theo xe ô tô (4 chỗ) hoặc xe máy (2 người/xe).
- **Tinh chỉnh sâu từng điểm dừng**: Thanh trượt & ô nhập giá phòng/đêm, ăn uống/ngày, đi lại nội đô, **tick chọn vé tham quan thực tế** và ghi chú riêng từng chặng.
- **Studio Ngân Sách Đa Điểm**: Công tắc bật/tắt 6 hạng mục chi phí, biểu đồ tròn **SVG Donut**, mục tiêu ngân sách kèm nút **Tự tối ưu vừa ví**, quỹ dự phòng (0–30%) và danh sách khoản chi phát sinh riêng.
- **Lịch trình gộp liên tục Ngày 1 → N**: Lọc theo từng thành phố, thêm/xóa khung giờ hoạt động trực tiếp và sao chép trọn bộ kế hoạch.

### 3. Cẩm Nang Chi Tiết Từng Điểm Đến
- **Lịch trình chi tiết theo khung giờ**, lịch thời tiết 12 tháng, khu vực lưu trú kèm link Google Maps, cảnh báo tránh chặt chém/lừa đảo, danh sách món ngon & bảng giá thực tế.
- **Travel Outfit Stylist**: Gợi ý phối đồ theo giới tính / đồ đôi × 6 phong cách × khí hậu & bảng 5 mã màu hợp bối cảnh chụp ảnh, tích hợp thẳng vào **Checklist hành lý** và link tìm đồ Pinterest / Shopee.
- **Smart Booking Deep-Link Hub**: Đồng bộ tự động ngày đi/về, số khách, số phòng & phương tiện sang **Booking.com, Agoda, TripAdvisor, Klook, Google Maps, Google Flights / Vexere / DSVN**.
- **So sánh tối đa 3 điểm đến** song song và **Danh sách Yêu thích (Wishlist)** lưu bền vững qua `localStorage`.

---

## 🏗️ Cấu Trúc Thư Mục

```text
vivu-travel-recommender/
├── index.html                 # Cấu trúc trang, Navbar Liquid Glass, Hero, Bộ lọc & các Modal
├── styles.css                 # Hệ thống thiết kế Liquid Glass, Specular Glare & Responsive
├── app.js                     # Logic chấm điểm gợi ý, quản lý trạng thái, Studio & Trip Builder
├── netlify.toml               # Cấu hình triển khai tĩnh & Serverless Functions trên Netlify
├── netlify/
│   └── functions/
│       └── live-prices.mts    # Netlify Serverless Function (/api/live-prices) gọi SerpApi Google Flights & Hotels
├── data/
│   ├── constants.js           # Nhãn hiển thị (mùa, phong cách, ngân sách, tháng)
│   ├── destinations.js        # Tổng hợp 32 điểm đến & ánh xạ ảnh địa danh
│   ├── vn-north-central.js    # 7 điểm miền Bắc & Bắc Trung Bộ
│   ├── vn-expansion.js        # 7 điểm mở rộng khắp VN (Cao Bằng, Tà Xùa–MCC, Phong Nha, Măng Đen, BMT, Vĩnh Hy, Cần Thơ)
│   ├── vn-south-islands.js    # 7 điểm miền Nam, Tây Nguyên & Hải đảo
│   ├── intl-asia.js           # 7 điểm quốc tế châu Á
│   └── intl-world.js          # 4 điểm châu Âu, Úc & Trung Quốc
├── utils/
│   ├── multiTrip.js           # Bộ máy ghép cung đường đa điểm, chặng nối & dự toán gộp
│   ├── transportModes.js      # Dữ liệu đa phương tiện & công thức chia chi phí nhóm
│   ├── outfitStylist.js       # Bộ gợi ý phối đồ & bảng màu chụp ảnh theo điểm đến
│   ├── liveData.js            # Dữ liệu thời gian thực (Open-Meteo Weather, AQI/UV, ExchangeRate Forex)
│   ├── livePrices.js          # Client gọi /api/live-prices & đồng bộ giá vé/phòng thật vào dự toán
│   ├── interactiveMap.js      # Bản đồ tương tác Leaflet + Esri ArcGIS Light/Dark + tính km tuyến
│   ├── smartPrompt.js         # Bộ phân tích câu lệnh tiếng Việt tự nhiên thành hành trình
│   ├── posterGenerator.js     # Xuất ảnh Boarding Pass / Travel Poster PNG (HTML5 Canvas)
│   └── bookingLinks.js        # Tạo deep-link đặt phòng, vé xe/tàu/bay, Klook & Maps
└── assets/
    └── images/                # 32 ảnh địa danh chất lượng cao đã kiểm duyệt
```

---

## 🚀 Hướng Dẫn Chạy Cục Bộ (Local)

Do dự án sử dụng JavaScript **ES Modules** (`type="module"`), cần chạy qua một HTTP server cục bộ (không mở trực tiếp bằng `file://`):

```bash
# Cách 1: Dùng Python (có sẵn trên hầu hết máy)
python -m http.server 8080

# Cách 2: Dùng Node.js (npx)
npx serve .
```

Sau đó mở trình duyệt tại địa chỉ: `http://localhost:8080`

---

## 🛠️ Công Nghệ Sử Dụng
- **Frontend:** HTML5, CSS3 (Custom Properties, Grid/Flexbox, `backdrop-filter` Liquid Glass), JavaScript ES6+ Modules.
- **Dữ liệu thời gian thực (Real-Time REST APIs — không cần API key):**
  - **Open-Meteo Forecast API:** Tải đồng loạt nhiệt độ thực tế của 32 điểm đến lên thẻ, kèm dự báo 5 ngày tới (nhiệt độ, `% mưa`) và đồng bộ 1 chạm sang Studio Phối đồ.
  - **Open-Meteo Air Quality API:** Chỉ số chất lượng không khí (AQI, PM2.5) & chỉ số tia cực tím (UV) trực tiếp tại từng địa danh.
  - **ExchangeRate Open API (`open.er-api.com`):** Tỷ giá ngoại tệ hôm nay (JPY, KRW, THB, SGD, EUR, CHF, AUD, TWD, CNY, IDR) kèm máy tính đổi tiền VNĐ trực tiếp.
  - **Đồng hồ giờ địa phương thực tế** theo múi giờ chuẩn IANA (`Intl.DateTimeFormat`).
- **Backend Serverless Tra Giá Vé Máy Bay & Khách Sạn Thật (`/api/live-prices`):**
  - Triển khai bằng **Netlify Functions (`netlify/functions/live-prices.mts`)** kết nối **SerpApi (Google Flights & Google Hotels)**, quy đổi trực tiếp sang VNĐ, có bộ nhớ đệm 30 phút và ánh xạ sân bay IATA đầy đủ cho 32 điểm đến × 3 điểm xuất phát (`SGN`, `HAN`, `DAD`).
  - Cho phép bấm **"✓ Áp giá vào Dự toán"** 1 chạm để đẩy giá vé máy bay khứ hồi hoặc giá phòng/đêm thật thẳng vào Studio Chi Phí & biểu đồ Donut.
  - **Kích hoạt dữ liệu sống:** Tạo khóa miễn phí (250 lượt/tháng, không cần thẻ tín dụng) tại `https://serpapi.com`, sau đó thêm biến môi trường `SERPAPI_KEY` (scope: `Functions`) trong **Netlify Dashboard → Project configuration → Environment variables** rồi bấm **Redeploy**.
- **Trực quan hóa & Tính năng nổi bật (WOW Suite):**
  - **Bản đồ tương tác trực tiếp (Leaflet + Esri ArcGIS Light/Dark):** 32 ghim ảnh thật, tự vẽ đường nối cong phát sáng kèm tính tổng quãng đường (km) và đồng bộ Sáng/Tối.
  - **Trợ lý AI Prompt 1 câu nói:** Phân tích câu tiếng Việt tự nhiên (số người, nơi xuất phát, số ngày, ngân sách, phương tiện, vùng miền) và dựng trọn hành trình tức thì.
  - **Xuất ảnh Vé Hành Trình / Travel Poster PNG (HTML5 Canvas):** 2 khổ Story (9:16) & Boarding Pass / Slide (3:2) tải về chất lượng cao.
  - **Studio Phối Đồ Flatlay SVG tương tác & Tủ đồ Capsule:** Tự mix màu áo/quần/khoác trên nền địa danh thật kèm chấm điểm độ ăn ảnh, Lookbook từng ngày & lưu ý nên tránh.
  - **Chế độ Dark / Light Liquid Glass & hiệu ứng nghiêng thẻ 3D mượt.**
- **Lưu trữ phía client:** `localStorage` (Wishlist, tùy chỉnh ngân sách, hành trình đa điểm, checklist hành lý, chế độ Sáng/Tối) + chia sẻ hành trình qua URL Hash (`#trip=...`).
- **Triển khai (Deployment):** Netlify Static Hosting + Netlify Serverless Functions.
