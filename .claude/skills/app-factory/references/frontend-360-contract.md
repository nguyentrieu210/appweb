# Frontend 360 Contract — AppWeb

Đọc file này ở PHA 2/3/5 khi đặc tả hoặc build bất kỳ frontend nào trong `C:\AppWeb\`. Đây là hợp đồng màn hình: nếu không làm đủ các mục áp dụng thì chưa được coi là xong.

## Cách đọc theo việc

- Làm bảng/danh sách dữ liệu: đọc thêm `data-table-contract.md`.
- Làm form, drawer, modal, trường liên kết: đọc thêm `form-workflow-contract.md`.
- Làm mobile shell, PWA, bottom nav, install/update banner: đọc thêm `mobile-pwa-contract.md`.
- Làm Login, Landing, Dashboard, Settings, Nhập liệu, Đặt hàng/POS, Inventory, Kanban/Pipeline, AI, layout 3 cột: đọc thêm `screen-catalog-contract.md`.
- Làm chụp ảnh, file đính kèm, chữ ký tay, sinh mã QR/VietQR: đọc thêm `media-capture-contract.md`.
- Làm app mới: đọc đủ các file reference màn hình này trước khi viết BRD màn hình.

## Nguyên tắc 360 độ

1. Mỗi màn hình phải có 2 bản thiết kế rõ: desktop và mobile. Không dùng desktop co nhỏ thành mobile.
2. Mỗi màn hình phải nêu đủ 6 trạng thái: loading, empty-chưa-có-dữ-liệu, empty-lọc-không-ra, error, permission-denied, success/saved.
3. Mỗi thao tác ghi dữ liệu phải có disabled/loading, chống bấm 2 lần, lỗi tiếng Việt, toast rõ, và rollback/hoàn tác nếu là thao tác xóa/trạng thái nhẹ.
4. Mỗi chức năng có phân quyền phải chặn ở server. UI chỉ là lớp gợi ý, không phải bảo mật.
5. Mọi dữ liệu ngày/tiền/số điện thoại/số lớn/trạng thái/role phải format qua helper chung trong `shared/format.ts`; không format rải rác từng component.
6. Không dùng placeholder giao diện kiểu "sẽ cập nhật sau". Nếu MVP chưa làm backend thật, vẫn phải có empty/error/loading thật và nút bị khóa có giải thích rõ.
7. Không hard-code màu trong component. Dùng CSS variables/Tailwind tokens: `primary`, `secondary`, `success`, `warning`, `danger`, `muted`, `border`, `background`, `surface`.
8. Icon button phải dùng lucide-react nếu có icon tương ứng, có `aria-label`, tooltip khi ý nghĩa chưa hiển nhiên.
9. Text trong nút/card/badge không được tràn. Trên mobile, ẩn bớt chữ phụ bằng `hidden sm:inline`, không để nút xuống nhiều dòng lộn xộn.
10. App vận hành nội bộ phải ưu tiên tốc độ thao tác, đọc nhanh, mật độ hợp lý. Không dùng layout marketing trong dashboard.

## Shell bắt buộc

Desktop:

- Sidebar trái thu gọn được, rộng mặc định 240-280px, collapsed 64-72px.
- Topbar cao 56-64px, có tìm nhanh/Ctrl+K, user menu, theme selector 3 chế độ, thông báo nếu app có notification.
- Main content dùng `min-w-0`, `overflow-y-auto`, padding 16-24px tùy mật độ.
- Page header có title, subtitle ngắn, primary action, secondary actions. Không đặt quá 3 nút chữ ở header; phần còn lại đưa vào menu.

Mobile:

- Có MobileTopbar gọn, không dùng sidebar làm menu chính.
- Có BottomNav cố định dưới màn hình theo `mobile-pwa-contract.md`.
- Nội dung có padding đáy đủ để không bị bottom nav che (`pb-20` hoặc theo chiều cao nav thật).
- Action tạo mới chính đi qua FAB trung tâm, không bắt người dùng tìm nút ở đầu trang.

## Thành phần nền phải có trong app mới

- `AppShell` desktop/mobile tách biệt.
- `BottomNav` + FAB trung tâm + sheet chọn nhanh.
- `CommandPalette` Ctrl+K: mở màn hình, tìm module, ít nhất tìm theo tên màn hình; nếu có search record thì phân nhóm "Màn hình" và "Dữ liệu".
- `ThemeProvider`: Sáng / Tối / Theo hệ thống.
- `PwaManager`: banner cài app + banner cập nhật version.
- `DataView`/`DataTable` dùng chung.
- `FormDrawer` dùng chung.
- `ConfirmDialog`/`AlertDialog` dùng chung.
- `StateBlock` hoặc tương đương cho loading/empty/error/permission.
- `apiClient` tự xử lý hết phiên: hiện thông báo rồi mới chuyển `/login`.
- `ErrorBoundary` với câu tiếng Việt dễ hiểu và nút tải lại.

## Quy tắc màu chủ đạo

AI được tự chọn màu chủ đạo theo ngành, nhưng phải ghi vào BRD/AI_PROJECT_CONTEXT lý do chọn. Gợi ý:

- Gym/fitness: xanh lá, xanh cyan, đen trung tính; tránh đỏ gắt làm màu chính.
- Nhà trọ/căn hộ: xanh teal, xanh dương, slate sáng; cảm giác tin cậy, sạch.
- Spa/làm đẹp: hồng đất, xanh sage, tím rất nhẹ; tránh toàn màu beige một nốt.
- Cà phê/trà sữa/F&B: xanh mint, đỏ berry, vàng ấm vừa phải; tránh cả app nâu/cam cà phê nặng.
- Công an/cư dân/hành chính: xanh dương, xanh navy vừa phải, xám trung tính; ưu tiên rõ ràng hơn trang trí.
- SaaS bán ngoài: màu brand theo sản phẩm, nhưng app dashboard bên trong vẫn phải tiết chế.

Không dùng một bảng màu chỉ xoay quanh một hue. Luôn có màu trạng thái độc lập: success/warning/danger/info.

## Checklist nghiệm thu frontend

- [ ] Đã đọc reference tương ứng với màn hình đang làm.
- [ ] Desktop và mobile có layout riêng.
- [ ] Bảng chính đúng `data-table-contract.md`.
- [ ] Form chính đúng `form-workflow-contract.md`.
- [ ] Mobile/PWA đúng `mobile-pwa-contract.md`.
- [ ] Các màn lõi đúng `screen-catalog-contract.md`.
- [ ] Có loading skeleton, empty 3 trạng thái, error tiếng Việt.
- [ ] Có phân quyền UI lẫn server.
- [ ] Có kiểm tra browser thật ở 390px, 768px, 1280px.
- [ ] Không có component tự chế khi shadcn/ui đã có.
