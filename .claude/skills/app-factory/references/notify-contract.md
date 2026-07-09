# Notify Contract — Thông báo, nhắc hạn & nhắn khách đa kênh

Đọc khi app có khách hàng/lịch hẹn/công nợ/thẻ-gói có hạn/đơn hàng — tức là gần như mọi app. Nhắc đúng lúc là tính năng giữ tiền: khách quên lịch = mất doanh thu, quên nợ = mất tiền, quên gia hạn = mất khách.

## Bốn kênh chuẩn

1. **In-app**: chuông (bell) trên topbar + badge đếm chưa đọc; trang danh sách thông báo; bấm thông báo deep-link mở đúng bản ghi; đánh dấu đã đọc/đọc tất cả. Đây là kênh nền — mọi sự kiện đều rơi vào đây.
2. **Web Push (PWA)**: xin quyền ĐÚNG LÚC (sau một hành động liên quan như bật nhắc lịch — không xin ngay khi mới vào app); có công tắc tắt trong Settings; gửi qua service worker đã có của PWA.
3. **Zalo Business (OA + ZNS) — MỌI APP BẮT BUỘC CÓ CỔNG NỐI**:
   - Settings có mục **"Kết nối Zalo OA"**: nhập/OAuth OA ID + access token, nút "Kiểm tra kết nối", hiển thị trạng thái đã nối/chưa nối + hạn token.
   - Adapter chung một chỗ (vd `notify/zalo.ts` — mẫu thật: app NgocAnh, ảnh chụp 2026-07): gửi **ZNS** (tin giao dịch theo template đã duyệt, có phí từng tin) và **tin OA** (miễn phí với người đã quan tâm OA).
   - App CHƯA nối Zalo vẫn chạy bình thường: tin tự rơi về in-app + log "chưa kết nối Zalo" — cổng nối là bắt buộc, việc kích hoạt là của khách.
   - Lưu `zalo_uid`/SĐT khớp khách hàng để gửi đúng người; log giá tiền ZNS từng tin gửi.
4. **SMS / Email (tùy chọn)**: cùng interface adapter; bật khi khách có nhu cầu thật (SMS có phí cao — mặc định tắt).

## Sự kiện nhắc bắt buộc theo nghiệp vụ

App có nghiệp vụ nào thì BRD phải khai báo lịch nhắc tương ứng:

| Nghiệp vụ | Nhắc gì | Lịch chuẩn |
|---|---|---|
| Đặt lịch/hẹn | Xác nhận khi đặt + nhắc trước giờ hẹn | Khi đặt + trước 24h + trước 2h (cấu hình) |
| Thẻ/gói/hợp đồng có hạn | Sắp hết hạn → mời gia hạn | **T-7 / T-3 / T-1** (cron chạy sáng, gộp 1 tin/khách/ngày) |
| Công nợ | Đến hạn + quá hạn | Ngày đến hạn, quá hạn +3, +7 (dừng khi đã thu) |
| Đơn hàng | Đổi trạng thái đáng báo (sẵn sàng giao, giao xong) | Ngay khi đổi |
| Nhân viên (nội bộ) | Việc được giao, ca sắp bắt đầu, đến lượt duyệt | Ngay + trước ca 1h |
| Sinh nhật khách | Chúc mừng + ưu đãi | Nice-to-have, mặc định tắt |

## Template & luật gửi

- Template mỗi loại tin có **biến**: `{ten_khach} {gio_hen} {ten_goi} {so_tien} {ma_don} {ngay_het_han}` — sửa được trong Settings, có preview render bằng dữ liệu thật 1 khách mẫu.
- **Tin TỰ ĐỘNG chỉ chạy khi rule được bật rõ ràng trong Settings** (mặc định TẮT từng loại — không âm thầm nhắn khách của người ta).
- Tin thủ công hoặc AI soạn (theo chuẩn Tích hợp AI): luôn là **bản nháp**, người dùng đọc rồi bấm gửi.
- **Log gửi đầy đủ**: kênh, người nhận, nội dung đã render, thời điểm, trạng thái (thành công/thất bại/chờ), phí ZNS nếu có; thất bại có retry có giới hạn; xem được log theo từng khách.
- **Opt-out**: khách có cờ "không nhận tin nhắn" — mọi kênh (trừ in-app nội bộ) phải tôn trọng; tắt là tắt hết trừ tin giao dịch bắt buộc (xác nhận đơn đã đặt).

## Chu kỳ – hạn – gia hạn (đi liền với nhắc hạn)

Entity có hạn (thẻ tháng gym, gói học, hợp đồng thuê, thuê bao):

- Cột "Hạn" trong bảng + badge màu theo khoảng cách: xanh (>7 ngày) / vàng (≤7) / đỏ (≤1 hoặc quá hạn).
- Dashboard có khối "Sắp hết hạn trong 7 ngày" bấm vào ra danh sách đã lọc.
- Nút **"Gia hạn" 1 chạm** trên dòng/chi tiết: tạo phiếu thu NHÁP đúng gói cũ (đổi được gói), thu tiền xong hạn mới tự cộng nối tiếp (từ ngày hết hạn cũ, không phải từ ngày thu); lịch sử các kỳ giữ nguyên vẹn.
- Nhắc T-7/T-3/T-1 dùng đúng các kênh ở trên.

## Checklist BRD

- [ ] Bảng sự kiện nhắc: app này có những nghiệp vụ nào ở trên → khai từng rule + lịch.
- [ ] Settings: mục Kết nối Zalo OA + công tắc từng loại tin tự động + sửa template.
- [ ] Log gửi + opt-out có trong thiết kế DB (bảng `notifications`/`message_log`, cờ trên `customers`).
- [ ] Entity nào có hạn → đủ bộ: badge hạn, khối dashboard, nút gia hạn 1 chạm, cron T-7/T-3/T-1.
