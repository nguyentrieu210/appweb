# Mobile & PWA Contract — AppWeb

Áp dụng cho mọi app mới và mọi lần retrofit UI mobile/PWA. Mobile là app thao tác thật, không phải bản desktop thu nhỏ.

## Mobile shell bắt buộc

Viewport mục tiêu phải test:

- 390x844 hoặc 393x852.
- 412x915.
- 768x1024 tablet.

Mobile layout:

- MobileTopbar cao 52-60px, có tên màn hình, nút tìm/Ctrl+K hoặc icon menu tùy app.
- Content một cột, không có bảng ngang.
- BottomNav cố định dưới, cao 64-76px, cộng safe-area inset.
- Nội dung có padding đáy đủ: `pb-[calc(80px+env(safe-area-inset-bottom))]` hoặc tương đương.

## BottomNav chuẩn

Chỉ ghim tối đa 4 mục + FAB:

- Bên trái: `Tổng quan` hoặc màn chính theo role.
- Giữa: FAB `+` tạo mới/nhập liệu.
- Bên phải: `Danh sách` và `Cài đặt`.
- Nếu app POS/staff có màn thao tác chính rất thường xuyên, có thể ghim `POS` hoặc `Lịch hôm nay` thay `Tổng quan` theo role, nhưng vẫn giữ `Danh sách` và `Cài đặt` nếu user có quyền.

Không nhồi mọi module vào bottom nav.

## FAB trung tâm

Kích cỡ và bố cục:

- `h-14 w-14` (56px), không nhỏ hơn.
- Nằm chính giữa thanh nav thật sự.
- Dùng layout 2 nhóm hai bên: left group `flex-1`, FAB width cố định, right group `flex-1`.
- FAB nhô lên bằng `-mt-8`, có `ring-4 ring-background`.
- Không dùng absolute `left:50%` nếu làm lệch/đè safe-area.
- Icon `Plus` xoay 45 độ khi sheet mở.

Hành vi:

- Nếu có từ 2 loại tạo mới: bấm FAB mở bottom sheet chọn nhanh.
- Nếu chỉ 1 loại tạo mới: có thể mở form trực tiếp, nhưng code vẫn nên tổ chức dạng danh sách action để mở rộng.
- Tối đa 2 lần chạm từ FAB tới form mở sẵn.

Bottom sheet tạo mới:

- Backdrop `fixed inset-0`, thấp hơn nav.
- Sheet mọc ngay phía trên nav, không che full màn hình nếu chỉ là action launcher.
- Mỗi action cao tối thiểu 48px, có icon, label, mô tả ngắn nếu cần.
- Chỉ hiện action user có quyền.
- Nếu action dẫn tới trang, dùng query `?new=1` để trang tự mở form.

## Sheet "Danh sách"

- Bấm `Danh sách` mở app launcher dạng lưới.
- Grid 4 cột mobile nhỏ, 5-6 cột tablet nếu đủ.
- Mỗi ô có icon tròn, label tối đa 2 dòng.
- Liệt kê mọi module nghiệp vụ mà role được xem.
- Module mới tự vào sheet, không sửa bottom nav.

## PWA install bắt buộc

App phải có PWA manager:

- Lắng nghe `beforeinstallprompt`.
- Hiện banner/card mời cài app khi có thể cài và user chưa dismiss trong phiên.
- Banner không che thao tác chính; mobile ưu tiên bottom-safe vị trí trên nav hoặc top banner mỏng.
- Có nút `Cài app` và `Để sau`.
- Settings/UserMenu vẫn có nút cài thủ công.
- Nếu browser không hỗ trợ prompt, hiện hướng dẫn ngắn theo thiết bị trong Settings.

Text gợi ý:

- Title: "Cài ứng dụng để dùng nhanh hơn"
- Body: "Mở như app trên điện thoại, không cần tìm lại đường dẫn."
- Button: "Cài app"

## PWA update bắt buộc

- Khi service worker báo có bản mới, hiện banner mỏng trên đầu app: "Có bản cập nhật mới" + nút "Cập nhật ngay".
- Không chôn thông báo update trong Settings.
- Có nút trong Settings tên "Cập nhật lên bản mới nhất".
- Sau update phải reload an toàn.

## Offline/mạng chậm

- Khi offline: banner "Đang offline — dữ liệu có thể cũ".
- Query đọc có thể dùng cache/persist nếu app đã có.
- Mutation ghi không auto-retry vô hạn; tránh tạo bản ghi trùng.
- Lỗi mạng phải phân biệt với hết phiên và bảo trì nếu backend có `/api/health`.

## Mobile form

- Form CRUD chính full-screen.
- Footer lưu/hủy luôn nhìn thấy.
- Input không bị keyboard che.
- Field 1 cột dưới 640px.
- Date/time/select dùng popover/sheet dễ chạm.
- Numeric stepper dùng nút 36-40px.

## Mobile data

- Dùng card/list, không table ngang.
- Search/filter dễ chạm.
- Bulk selection vẫn có.
- Inline action chính hiện trực tiếp; action phụ trong menu.

## Nice-to-have mobile

- Swipe action cho list item nếu làm chắc và không xung đột scroll.
- Pull-to-refresh cho màn đọc nhiều.
- Haptic-like visual feedback: active scale nhẹ.
- Camera scanner cho CCCD/QR/barcode.
- Recent actions trong FAB sheet.
- Quick filters dạng chip theo ngày/trạng thái.

## Checklist mobile/PWA

- [ ] BottomNav đúng 4 mục + FAB.
- [ ] FAB 56px chính giữa, sheet tạo nhanh.
- [ ] Danh sách module trong sheet riêng.
- [ ] PWA install banner.
- [ ] PWA update banner.
- [ ] Offline banner.
- [ ] Mobile form full-screen.
- [ ] Mobile list/card riêng.
- [ ] Test 390px/412px/tablet.

## Cử chỉ & dùng MỘT TAY (bổ sung 2026-07, kèm ví dụ bắt buộc)

- **Swipe action trên card danh sách** — mỗi entity khai 2 cử chỉ trong BRD. Ví dụ: card khách vuốt trái lộ `Gọi 📞 / Zalo 💬`, vuốt phải lộ `Sửa`; card lịch hẹn vuốt trái `Khách đã đến`, vuốt phải `Hủy` (có confirm); card việc vuốt trái `Xong`. Vuốt lộ nút chứ KHÔNG thực thi ngay với hành động phá hủy.
- **Pull-to-refresh** ở mọi danh sách/dashboard — kéo xuống là refetch, có spinner đúng chuẩn.
- **Thumb zone**: hành động chính nằm nửa DƯỚI màn hình (FAB, action bar, nút Lưu sticky đáy); đỉnh màn chỉ để đọc. Ví dụ sai: nút "Lưu" ở góc phải TRÊN của form mobile.
- **Bottom sheet chuẩn** cho mọi lựa chọn ngữ cảnh (thay dropdown/menu desktop): có thanh kéo (drag handle), bấm ngoài để đóng, danh sách nút to ≥48px. Ví dụ: bấm "⋯" trên card đơn → sheet: `Xác nhận · In tem · Hủy đơn (đỏ, tách nhóm)`.
- **Số điện thoại/địa chỉ trên mobile = nút hành động** (tel:/zalo/Maps — theo Tiện ích VN); một tay bấm gọi được ngay từ card.
- **Quay ảnh/quét mã một tay**: nút chụp to giữa đáy màn hình; quét mã tự bắt không cần bấm.
- Ví dụ kiểm nhanh "một tay đạt": cầm điện thoại tay phải, chỉ dùng ngón cái — tạo được 1 phiếu thu từ FAB đến Lưu mà không phải với lên nửa trên màn hình (trừ gõ chữ).
