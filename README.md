# Mặc Ngọc Cung Ký · Đế Triều Hoa Chương (v7.5)

Game mô phỏng cung đình, thời trang và Visual Novel chạy **100% độc lập offline** (không phụ thuộc server ngoài, khóa CSP `default-src 'self'`).

## Tính năng chính

- **Giao diện Họa Quyển Visual Novel**: nền 4 mùa toàn màn hình, hai chủ đề **Ngọc Lụa Thanh Hoa (Sáng)** & **Dạ Yến Sơn Mài (Tối)**, bảng kính lụa 3 tab (`Tu Luyện` / `Cốt Truyện` / `Biên Niên`), thanh dock 7 mục gọn gàng.
- **Hoạt ảnh Live2D & Họa Ảnh Studio 2.0**: nhịp thở, chớp mắt, lay tóc/trâm, chạm tương tác hiện thoại, 6 vòng Hào Quang Cẩm Y, Zoom SVG sắc nét, Studio chụp ảnh 14 bối cảnh, 8 bộ lọc, chụp chung 5 NPC, 6 hiệu ứng hạt PNG, 5 khung tranh, 3 tỉ lệ HD (`3:4`, `1:1`, `16:9`) & Album lưu 12 ảnh.
- **Dung Nhan Họa Các (Miễn phí 0 điểm)**: 8 mẫu/trang, đổi tên + gieo tên cổ phong, 8 khí chất 1 chạm, 6 tông da, 8 màu tóc, 6 trang điểm, mở sửa mọi lúc.
- **Tủ Y Phục 4.0**: Gương thử đồ trực tiếp cho cả 139 y phục & 127 trâm, đặt may đúng món đang thử, Xưởng May Mặc Ngọc, 8 sắc nhuộm lụa, 12 Tuyệt Phẩm Cẩm Y động, 5 ô Bộ Phối Nhanh và tùy chọn Mặc Tự Do.
- **Mặc Ngọc Đại Điển**:
  - **16 chương Visual Novel CG** (4 hồi *Bí Ẩn Ngọc Tỷ Mặc Long*) có máy gõ chữ, **Story Flags** rẽ nhánh đối thoại thật, 3 Tuyến Định Mệnh & **5 Kết Cục CG riêng**.
  - **20 Kỳ Án Mật Vụ** (4 tuyến án), **16 Linh Dược & Cổ Vật Trấn Cung** (nội tại mỗi tháng), **Điệp Báo Đường** (6 mật thám nội viện), **Ngự Cảnh Du Ngoạn** (6 danh thắng CG), **Đấu Trí Phi Hoa Lệnh** (24 câu), **24 Thành Tựu & Danh Hiệu**.
  - **Cấm Thành 12 Thẻ Cảnh** có banner riêng & 12 hành động đặc thù, **Kỳ Trân Các 2.0** (+6 đặc sản & Lồng Thú 100% trúng), **Thủ Công 2.0** (+4 món chế tác).
- **Backend Node.js độc lập (0 dependency)**: tài khoản local, lưu cloud JSON, 3 ô lưu độc lập (`/api/saves/slots`), BXH, thống kê và chấm điểm cổ cầm.

## Cách chạy

Yêu cầu Node.js 18+:

```bash
npm start
# Mở trình duyệt tại http://127.0.0.1:3000 (hoặc http://127.0.0.1:3000/v7)
```

Trên Windows có thể nhấp đúp trực tiếp `start.bat`.

### Build lại client sau khi chỉnh sửa `src/modules/`

```bash
npm run build
```
