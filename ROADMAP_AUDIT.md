# BÁO CÁO KIỂM TOÁN TOÀN DIỆN & LỘ TRÌNH PHÁT TRIỂN — MẶC NGỌC CUNG KÝ (v7.5)

> Cập nhật: `2026-12-08` · Repo: `hominhtam1922003-lgtm/cung-dau`
> Quy mô hiện tại: **1.934 file · 205,74 MB** (file lớn nhất `2,41 MB` — chuẩn giới hạn GitHub) · Chạy **100% Offline Độc Lập** (đã gỡ toàn bộ proxy ngoài, bật CSP `default-src 'self'`).

---

## 1. ĐANG LÀM GÌ / ĐÃ HOÀN THÀNH (v1.0 → v7.5)

### Kiến trúc & Bảo mật
- Tách sạch 107 module lõi vào `src/modules/` + pipeline build tự động `scripts/apply_overhaul.mjs` → `scripts/build.mjs` → `public/game/client-camtu.mjs` (`1.263,8 KB`).
- Dựng backend Node.js 0 dependency (`server.mjs`, `30,6 KB`): đăng ký/đăng nhập (`scrypt` + HttpOnly cookie), lưu cloud `data/db.json`, **3 ô lưu độc lập** (`/api/saves/slots`), BXH theo ngày, thống kê, engine chấm điểm Cổ Cầm và route sạch `/v7` chống cache.
- Khóa hoàn toàn truy cập ngoài: xóa bundle gốc, xóa QR/link tác giả cũ, gắn `Content-Security-Policy: default-src 'self'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`.
- Vá tận gốc 2 lỗi nghiêm trọng:
  - Vá bộ DOM-diff `nb()` (`095_game_dom-update.mjs`) bỏ qua các node `data-camtu-ui` & `data-camtu-preserve` để hết lệch index làm hỏng tab/checkbox/dropdown.
  - Khử 2 lỗi TDZ `ReferenceError` ở `overhaul-ui.mjs` & `expansion-content.mjs` (đã qua bài test thực thi JS thật `RUNTIME_EXEC_TEST_PASS`: 0 lỗi).

### Giao diện, Hoạt ảnh & Tính năng đã triển khai
- **Họa Quyển Visual Novel (`Chính Điện`)**: nền 4 mùa toàn màn hình, 2 chủ đề **Ngọc Lụa Thanh Hoa (Sáng)** & **Dạ Yến Sơn Mài (Tối)**, HUD kính lụa nổi, bảng phải 3 tab (`Tu Luyện` / `Cốt Truyện` / `Biên Niên`), thanh dock 7 nút gọn gàng, 8 hình Chibi rèn luyện, dải log trực tiếp, Luyện nhanh `x3`, 3 Chế độ chơi (`Cổ Điển` / `Sinh Tử` / `Tự Do`).
- **Hoạt ảnh Live2D & Âm thanh**: nhịp thở, chớp mắt, lay tóc/trâm, chạm nhân vật hiện thoại theo mùa/tình huống, tia nắng 4 mùa, 6 vòng Hào Quang Cẩm Y, Zoom SVG `viewBox` nét căng, Ken Burns CG pan, âm thanh ngọc bội Web Audio.
- **Tủ Y Phục 4.0**: Gương thử đồ sống, nút `👁 Thử trên Gương` cho cả 139 y phục & 127 trâm + `✂ May Đúng Bộ Này`, Xưởng May 4 gói, `✦ Mặc Tự Do`, 8 Sắc Nhuộm Lụa, 12 Tuyệt Phẩm Cẩm Y động, 5 Ô Bộ Phối Nhanh, tìm kiếm.
- **Dung Nhan Họa Các (Miễn phí 0 điểm)**: mở sửa mọi lúc, 8 mẫu/trang, Đổi tên + Gieo 24 tên cổ phong, 8 Khí chất 1 chạm, 6 Tông da, 8 Màu tóc, 6 Trang điểm.
- **Họa Ảnh Studio 2.0**: 14 bối cảnh, 8 bộ lọc màu phim, chụp chung 5 NPC, 6 hiệu ứng hạt vẽ lên PNG, 5 khung tranh, Đề thơ + 5 Ấn triện, 3 tỉ lệ HD (`3:4`, `1:1`, `16:9`), Zoom/X-Y, Album lưu 12 ảnh.
- **Cấm Thành 12 Thẻ Cảnh & Modal địa điểm nâng cấp**: 12 ảnh CG riêng, hiện sẵn NPC đang có mặt, 12 hành động đặc thù + nút đổi bản đồ tổng quan.
- **Kỳ Trân Các 2.0 & Thủ Công 2.0**: thêm 6 đặc sản Thương Hội (gồm Rương Gấm, Rương Phượng Hoàng, Lồng Thú 100% trúng) & 4 món chế tác mới; Sổ Luân Hồi có tổng quan Đại Điển & quy đổi điểm.
- **Mặc Ngọc Đại Điển**: 16 chương Visual Novel CG (4 Hồi *Bí Ẩn Ngọc Tỷ Mặc Long*) có máy gõ chữ + **Story Flags** rẽ nhánh thoại + **5 Kết Cục CG riêng**, 20 Kỳ Án Mật Vụ, 16 Linh Dược & Cổ Vật có ảnh thật, Điệp Báo Đường (6 mật thám), Ngự Cảnh Du Ngoạn (6 danh thắng CG), Đấu Trí Phi Hoa Lệnh (24 câu), 24 Thành Tựu & Danh Hiệu.

---

## 2. CẦN LÀM GÌ — DANH SÁCH LỖI TIỀM ẨN, THIẾU SÓT & NỢ KỸ THUẬT

### A. Chưa kiểm thử thị giác trên trình duyệt (Ưu tiên số 1)
- Các bản **v6.0, v7.0 và v7.5** đã qua test cú pháp & thực thi JS trên Node (`RUNTIME_EXEC_TEST_PASS`), **nhưng chưa click-test thực tế từng nút trên trình duyệt** do bot trình duyệt hết quota tạm thời:
  - Cần test trực tiếp tại `http://127.0.0.1:3000/v7`: `Dung nhan kiếp này` (8 mẫu/trang, 6 tông da, 8 màu tóc, 6 trang điểm, lưu tên, nút xác nhận miễn phí), `Kỳ Trân Các 2.0`, `Thủ Công 2.0`, `Sổ Luân Hồi`, `Họa Ảnh Studio 2.0` (đặc biệt chế độ chụp chung 5 NPC & xuất 16:9), `Zoom SVG viewBox` trên cả 3 mức, và `👁 Thử trên Gương` + `May Đúng Bộ Này`.

### B. 40/54 Modal gốc vẫn mang giao diện cũ chưa thiết kế lại sâu
Hiện game lõi có **54 loại modal (`Y === "..."`)**, mới nâng cấp sâu 14 loại. Các nhóm sau vẫn giữ layout/copy/thẩm mỹ cũ cần thiết kế lại:
1. **Nhóm Tương tác cốt lõi (Ưu tiên cao)**:
   - `item` (**Phòng thử đồ Fitting Room**): đang còn bố cục cũ 108px hẹp, cần đồng bộ với Gương Thử Đồ & thêm nút so sánh chỉ số `+ / -`.
   - `visit-panel` (**Gặp gỡ NPC tại cung**): cần bố cục thẻ chân dung lớn, thanh thiện cảm trực quan và gợi ý quà NPC thích.
   - `event` / `side-event` / `court-story` / `result` / `rewards`: các sự kiện hàng tháng vẫn là hộp chữ phẳng — nên nâng thành khung **Visual Novel bán toàn màn hình** có ảnh nền mùa & hiệu ứng cảm xúc.
   - `death` (**Kết cục kiếp đời**): cần làm màn tổng kết đậm chất điện ảnh + xuất thẻ kỷ niệm kiếp đời (tích hợp Họa Ảnh).
2. **Nhóm Mini-game & Lễ hội (Ưu tiên trung bình)**:
   - `guqin` (Đàn Cổ Cầm), `caro`, `tea` (Hái Trà), `lake` (Du Hồ & Câu Cá), `exam` / `memory` (Khảo Hạch): cần test kỹ xem `overhaul.css` có làm lệch vùng bấm hoặc che HUD không, và đồng bộ bảng màu kính lụa.
   - `fashion` (Lễ hội thời trang), `festival` (Tiệc đầu năm), `coronation` (Đại lễ sắc phong), `wishing-pool` (Hồ ước nguyện), `rebirth-shop`, `online-leaderboard`, `guide`: cần chuẩn hóa Dark Mode (`Dạ Yến`) 100%.
3. **Nhóm Tuyến nâng cao (Hậu kỳ)**:
   - `dark-pact`, `dowager`, `favored-route`, `imperial-night`, `imperial-secret`, `inner-court`, `adoption-*`, `child-profile`, `sister-event`: cần rà soát tương phản Dark Mode & kích thước modal trên màn hình chia đôi `~960px`.

### C. Asset & Hình ảnh cần thay mới để tách biệt 100% khỏi bản gốc
- **Ảnh nền mùa Đông (`assets/overhaul/winter.jpg`)**: hiện đang là bản sao `spring.jpg` phủ bộ lọc lạnh (do hết quota tạo ảnh) → cần vẽ 1 bức **Cung điện tuyết đêm Đông** độc bản.
- **Bản đồ Hoàng cung (`palace-map-v7.webp`)**: hiện là bản đồ cũ chỉnh màu Thanh Hoa → cần vẽ mới 1 bức **Dư đồ Mặc Ngọc Cấm Thành** độc quyền (và xóa file `assets/overhaul/palace-map.svg` thừa).
- **Âm nhạc & Hiệu ứng âm thanh**: hiện mới có **1 bài nhạc nền** (`ho-trang-nguyet-v33.mp3`) → cần thêm ít nhất 3–4 track cổ phong tự đổi theo mùa/bối cảnh (Yên bình Xuân-Hạ, Trầm mặc Thu-Đông, Kịch tính Án Mật Vụ, Yến tiệc/Đăng quang).
- **Bộ 8 icon Chibi & icon Thủ công/Cửa tiệm**: hiện đang dùng lại ảnh gốc để giữ độ dễ thương → có thể vẽ lại bộ 8 Chibi phong cách Thanh Hoa / Mặc Ngọc đồng bộ 100%.
- **Sửa nhãn nhỏ còn sót**: `aria-label="Game Cẩm Tú Luân Hồi"` ở `public/index.html` dòng 2027 → đổi sang `"Game Mặc Ngọc Cung Ký"`.

### D. Nợ kỹ thuật (Tech Debt) & Kiến trúc cần dọn
1. **CSS quá nặng `!important`**: `overhaul.css` (`77,9 KB`) đang có **452 `!important`** vì phải đè lên **35 khối `<style>` nội tuyến (`317,6 KB`)** trong `public/index.html`.
   - *Giải pháp*: tách 35 khối CSS trong `index.html` ra `public/game/styles/`, gộp biến màu `--vn-*` ngay từ gốc để giảm dưới 50 `!important`, tăng tốc tải và tránh vỡ layout modal con.
2. **Tách nhỏ `overhaul-ui.mjs` (`128,3 KB`)**: hiện đang gộp toàn bộ 8 hệ thống vào 1 file lớn (từng gây lỗi TDZ).
   - *Giải pháp*: tách thành các module ES sạch trong `public/game/ui/` (`theme.mjs`, `stage-fx.mjs`, `wardrobe.mjs`, `beauty-studio.mjs`, `photo-studio.mjs`, `palace-map.mjs`, `shop-craft.mjs`, `boot.mjs`).
3. **Đồng bộ Save Cloud & 3 Ô Lưu cho dữ liệu mở rộng**:
   - Hiện `macngoc-exp-v4:*`, `camtu-beauty-v7`, `camtu-silk-dye`, `camtu-couture-set`, `camtu-outfit-presets`, `camtu-photo-album-v7` lưu ở `localStorage` tách riêng với `data/db.json` của `server.mjs`.
   - *Giải pháp*: đóng gói thêm trường `meta` vào `/api/saves/slots` & nút **Xuất/Nhập JSON** để chuyển máy hoặc đổi slot không mất Cổ vật, Mật thám, Chương truyện, Tông da/Màu tóc hay Bộ Phối Đồ.
4. **Hiệu năng & Cân bằng Gameplay**:
   - Kiểm tra cân bằng kinh tế bạc giữa `Xưởng May`, `Tàng Bảo Các`, `Điệp Báo Đường` và `Kỳ Trân Các 2.0` (tránh lạm phát bạc hoặc chỉ số chạm trần 100 quá sớm ở Năm 1).
   - Thêm test tự động (`npm test`) chạy kiểm tra cú pháp, TDZ, validator `fC()`, và API server (`/api/saves/slots`, `/api/guqin/*`, `/api/account/*`).

---

## 3. MAI LÀM GÌ — KẾ HOẠCH TRIỂN KHAI THEO THỨ TỰ ƯU TIÊN

### Chặng 1 (Sáng — QA & Dọn lỗi thực tế, ~1–2 giờ)
1. Mở `http://127.0.0.1:3000/v7` kiểm thử thị giác toàn bộ **v7.0 & v7.5** (Dung nhan miễn phí, 6 tông da/8 màu tóc/6 trang điểm, Kỳ Trân Các 2.0, Thủ Công 2.0, Họa Ảnh Studio 2.0 xuất PNG 3 tỉ lệ, Cấm Thành 12 thẻ, Zoom SVG 3 mức, Tủ Y Phục 4.0).
2. Kiểm thử toàn bộ nhóm mini-game gốc (`Cổ Cầm`, `Caro`, `Hái Trà`, `Du Hồ`, `Khảo Hạch`, `Lễ Hội Thời Trang`, `Phòng Thử Đồ`) trên cả **Ngọc Lụa (Sáng)** và **Dạ Yến (Tối)** để chốt danh sách lỗi hiển thị (nếu có) và vá sạch.
3. Sửa nốt `aria-label` trong `index.html`, xóa `assets/overhaul/palace-map.svg` thừa, và nối đồng bộ `localStorage` mở rộng vào **3 Ô Lưu + Xuất/Nhập JSON**.

### Chặng 2 (Trưa/Chiều — Tái thiết kế 10 Modal Quan Trọng Nhất + Cốt Truyện Sâu)
1. Thiết kế lại **Phòng Thử Đồ (`item`)**, **Gặp gỡ NPC (`visit-panel`)**, **Sự kiện tháng (`event`/`side-event`/`court-story`)**, và **Màn Kết Cục (`death`)** theo ngôn ngữ Họa Quyển Visual Novel đồng bộ.
2. Mở rộng **Cốt truyện tương tác trực tiếp với NPC gốc**: cho biến cờ `Story Flags` trong Mật Ký ảnh hưởng tới hội thoại gặp gỡ ở `Ngự hoa viên` / `Thủy Tạ` và mở thêm chuỗi sự kiện phe phái (Hoàng Hậu phái vs Thái Hậu phái vs Độc lập).
3. Tạo ảnh **Đông Tuyết (`winter.jpg`)** độc bản + **Dư đồ Mặc Ngọc Cấm Thành** mới khi quota tạo ảnh mở lại; bổ sung 3–4 track nhạc nền cổ phong theo mùa/bối cảnh.

### Chặng 3 (Cuối ngày — Tái cấu trúc mã nguồn sạch & Test tự động)
1. Tách `overhaul-ui.mjs` (`128 KB`) thành 8 module con trong `public/game/ui/` để bảo trì lâu dài không bao giờ dính TDZ.
2. Tách 35 khối CSS inline khỏi `public/index.html` ra `public/game/styles/` và rút gọn `!important` từ `452` xuống `< 50`.
3. Thêm `npm test` kiểm tra tự động toàn bộ bundle + API + validator, cập nhật `README.md` và push bản **v8.0** lên GitHub.
