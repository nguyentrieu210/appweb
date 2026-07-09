# Polish Contract — Lớp "đẳng cấp"

Khác biệt giữa app "đủ tính năng" và app khách đem khoe với bạn bè nằm ở lớp này. Áp SAU khi màn hình đã đạt các contract chức năng; bước verify cuối phải soi lớp này bằng checklist cuối file. Nguyên tắc chung: mọi mục ở đây người dùng CẢM NHẬN được trong 5 phút đầu dùng app — không phải tính năng ẩn trong docs.

## 1. Nhanh — tốc độ cảm nhận

- **Mọi cú bấm phản hồi < 100ms**: thao tác nhẹ (toggle, đổi trạng thái, ghim, đánh dấu đã đọc) dùng optimistic UI — đổi UI ngay, server fail thì rollback + toast; thao tác nặng hiện loading CỤC BỘ (spinner trong nút) không khóa cả trang.
- Danh sách > 200 dòng: **virtualize** (chỉ render dòng nhìn thấy) — 1.000 dòng cuộn vẫn mượt; search debounce 250-300ms; bảng lớn mặc định pagination server-side.
- **Prefetch**: hover/focus một dòng → prefetch chi tiết; mở list → prefetch trang kế. Người dùng bấm là có sẵn.
- **Stale-while-revalidate**: quay lại màn cũ thấy ngay data cũ + tự refresh nền — không bắt xem skeleton lại từ đầu.
- Ngân sách: chunk chính ≤ 300KB gzip, LCP < 2.5s trên 4G giả lập; lib nặng lazy theo luật >100KB.

## 2. Mượt — micro-interaction có chủ đích

- Transition chuẩn toàn app: 150-200ms ease-out cho hover/mở/đóng; item vừa tạo highlight nền nhạt ~1.5s rồi phai (mắt tự tìm thấy); KPI count-up ngắn khi load xong.
- Hover row đổi nền nhẹ; nút nhấn scale ~0.98; kéo thẻ kanban có bóng + placeholder rõ chỗ sẽ thả.
- CẤM animation vô nghĩa (logo xoay, bounce liên tục). Mỗi animation phải trả lời được "giúp người dùng hiểu điều gì?".
- **Âm thanh + rung có chủ đích**: beep khi quét mã thành công (POS/kiểm kê — người quét không cần nhìn màn hình), rung nhẹ mobile (~30ms) khi hoàn tất thao tác chính. Có công tắc tắt trong Settings.

## 3. Keyboard-first cho người dùng chuyên (desktop)

- Phím tắt chuẩn toàn app: `/` focus tìm kiếm, `n` tạo mới, `↑↓`/`j k` di chuyển dòng, `Enter` mở, `e` sửa, `Esc` đóng, **`?` mở bảng phím tắt** (cheatsheet trong app, không bắt nhớ).
- **Ctrl+K nâng cấp thành hành động**: không chỉ điều hướng — gõ "tạo phiếu thu", "xuất excel", "giao diện tối" là làm luôn; kèm recent records (bảng chính bắt buộc, không còn là nice-to-have).
- POS vận hành 100% bằng bàn phím số + súng quét — cả ca không cần đụng chuột.

## 4. Không bao giờ mất công gõ — autosave & phục hồi

- Form dài đang nhập dở: **autosave draft** (localStorage theo user+form) mỗi vài giây; mở lại form → hỏi "Khôi phục bản nháp lúc 14:32?".
- Refresh / rớt mạng / hết phiên giữa chừng: đăng nhập lại xong quay đúng màn đang làm, draft còn nguyên.
- **Chống sửa đè nhau**: bản ghi mình đang sửa bị người khác lưu trước → cảnh báo "Dữ liệu vừa được <người> thay đổi" + cho xem khác biệt, KHÔNG ghi đè im lặng (optimistic lock so `updated_at`).

## 5. Offline & mạng yếu (sống còn với POS)

- Mất mạng: ngoài banner offline (PWA đã chuẩn), thao tác GHI xếp vào **hàng đợi đồng bộ** (IndexedDB), hiển thị "N thao tác chờ đồng bộ", có mạng tự gửi lại theo thứ tự; POS vẫn tính tiền được, đơn sync sau.
- Dữ liệu đã xem gần đây cache lại — mạng yếu vẫn tra cứu được khách/giá/tồn vừa xem.

## 6. Ngày đầu tiên — ra giá trị trong 10 phút

- **Setup wizard lần đầu** cho owner: tổ chức (tên/logo/địa chỉ) → chi nhánh → mời nhân viên → danh mục nghiệp vụ chính → kết nối Zalo OA + cấu hình in. Từng bước skip được, có thanh tiến độ, quay lại được từ Settings.
- **Dữ liệu mẫu 1 nút**: "Tạo dữ liệu mẫu" đúng ngành (dựa demo seed trong `appweb-frontend/references/industries-*.md`) để khách vọc ngay có cảm giác; bản ghi mẫu đánh dấu `is_demo` — nút "Xóa toàn bộ dữ liệu mẫu" dọn sạch không đụng data thật khi go-live.
- **First-run checklist bắt buộc** (nâng từ nice-to-have) với app bán cho khách: các việc phải xong để go-live, gạch dần, hiện % hoàn thành.

## 7. Báo cáo đẳng cấp

- Mọi KPI có **so sánh kỳ trước**: % tăng/giảm + mũi tên màu theo CHIỀU TỐT của chỉ số (doanh thu tăng = xanh; chi phí tăng = đỏ — khai báo chiều tốt từng chỉ số, không tô máy móc).
- **Drill-down mọi con số**: bấm KPI/cột chart là ra danh sách chi tiết đã lọc đúng — bắt buộc 100% số liệu trên dashboard, không có số "chết".
- **Báo cáo tự động cuối ngày/tuần gửi chủ** qua Zalo OA + in-app (nối `notify-contract.md`): doanh thu, số đơn/lịch, cảnh báo tồn thấp + nợ quá hạn; bật/tắt và chọn giờ gửi trong Settings.
- Báo cáo in/PDF A4 có logo theo `print-contract.md`.

## 8. An tâm — bảo mật nhìn thấy được

- **Che số nhạy cảm mặc định** (lương, tổng doanh thu) sau `••••` với nút con mắt, theo role; bấm xem có ghi audit.
- Settings có **quản lý phiên đăng nhập**: thiết bị nào đang đăng nhập, đăng xuất từ xa từng phiên; **cảnh báo đăng nhập thiết bị mới** cho owner (in-app + Zalo).
- 2FA (TOTP) tùy chọn cho owner.
- Dòng "Dữ liệu được sao lưu tự động hằng ngày" trong Settings — phải có cron export D1 thật đứng sau, cấm ghi suông.

## Checklist verify lớp đẳng cấp

- [ ] Bấm bất kỳ đâu phản hồi <100ms (optimistic hoặc loading cục bộ).
- [ ] Danh sách 1.000 dòng cuộn mượt (virtualize).
- [ ] Form gõ dở → refresh → khôi phục được bản nháp.
- [ ] Rút mạng → ghi vào hàng đợi, có mạng tự đồng bộ; POS vẫn bán được.
- [ ] `?` hiện cheatsheet; `/` `n` `j/k` `Esc` chạy đúng; Ctrl+K làm được hành động.
- [ ] 100% KPI có so sánh kỳ + drill-down.
- [ ] Wizard lần đầu chạy được; demo data tạo/xóa 1 nút sạch sẽ.
- [ ] Quét mã có beep, mobile rung nhẹ, tắt được trong Settings.
- [ ] Che/hiện số nhạy cảm theo role; quản lý phiên đăng nhập hoạt động.
- [ ] Hai người sửa cùng bản ghi → người sau được cảnh báo, không ghi đè im lặng.
