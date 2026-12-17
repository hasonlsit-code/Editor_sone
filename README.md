# SONE.EDIT — 3D Video Editor & Booking Portfolio

Portfolio dựng phim hiện đại kết hợp **Three.js (WebGL)**, **React 19**, **Tailwind CSS v4** và **GSAP**, tích hợp phát trực tiếp các sản phẩm video từ **Google Drive** cùng hệ thống **Booking Brief** tối ưu cho khách hàng.

## Tính năng nổi bật

- **Three.js Hero Cinema Scene**: Nền shader ánh sáng anamorphic chuyển động mượt, kết hợp cụm ống kính Aperture 3D & lăng kính quang học phản ứng theo chuyển động chuột và cuộn trang.
- **Sân Khấu 3D Tương Tác (`Portfolio3DStage`)**: Chuyển đổi giữa **Lưới Editorial** (tôn trọng đúng tỷ lệ `16:9`, `4:5`, `9:16`) và **Sân Khấu 3D** kéo xoay trực quan bằng chuột/chạm.
- **Phát Video Trực Tiếp từ Google Drive**: Bấm vào bất kỳ video nào để mở Theater Lightbox phát trực tiếp qua `drive.google.com/file/d/{id}/preview`, kèm nút **Đặt dựng style video này** tự động điền thông tin xuống form Booking.
- **Booking Studio**: Tạo Brief hoàn chỉnh, sao chép 1 chạm để gửi Zalo hoặc mở thẳng Email đặt lịch.

## Chạy dự án trên máy cá nhân

```powershell
npm.cmd install
npm.cmd run dev
```

Build bản production:

```powershell
npm.cmd run build
```

## Tùy biến nhanh thông tin & video

Chỉnh sửa file `src/data/portfolio.ts`:
- Cập nhật số Zalo, Email, trạng thái nhận lịch trong `SITE_CONFIG`.
- Thêm/sửa danh sách video trong `VIDEO_PROJECTS` (chỉ cần điền `driveId`, hệ thống tự sinh link xem trực tiếp và embed).
