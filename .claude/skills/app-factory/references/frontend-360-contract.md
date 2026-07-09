# Frontend 360 Contract — AppWeb

Đọc file này ở PHA 2/3/5 khi đặc tả hoặc build bất kỳ frontend nào trong `C:\AppWeb\`. Đây là hợp đồng màn hình: nếu không làm đủ các mục áp dụng thì chưa được coi là xong.

## Cách đọc theo việc

- Làm bảng/danh sách dữ liệu: đọc thêm `data-table-contract.md`.
- Làm form, drawer, modal, trường liên kết: đọc thêm `form-workflow-contract.md`.
- Làm mobile shell, PWA, bottom nav, install/update banner: đọc thêm `mobile-pwa-contract.md`.
- Làm Login, Landing, Dashboard, Settings, Nhập liệu, Đặt hàng/POS, Inventory, Kanban/Pipeline, AI, layout 3 cột: đọc thêm `screen-catalog-contract.md`.
- Làm chụp ảnh, file đính kèm, chữ ký tay, sinh mã QR/VietQR: đọc thêm `media-capture-contract.md`.
- Làm in ấn (hóa đơn nhiệt, phiếu, tem): đọc thêm `print-contract.md`.
- Làm thông báo, Zalo, nhắc hạn, gia hạn: đọc thêm `notify-contract.md`.
- Hoàn thiện cảm giác xịn trước khi bàn giao (tốc độ, phím tắt, autosave, offline, onboarding, báo cáo so kỳ): đọc thêm `polish-contract.md` ở bước verify cuối.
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

## Toast & báo lỗi — nói rõ CHUYỆN GÌ và LÀM GÌ TIẾP

Chọn đúng kênh theo tình huống — dùng sai kênh là hỏng trải nghiệm (toast cho lỗi form, banner cho lỗi nhẹ... đều sai):

| Tình huống | Kênh bắt buộc |
|---|---|
| Thành công thao tác nhẹ | Toast ngắn 2–3s ("Đã lưu khách hàng") |
| Thành công có việc tiếp theo | Toast + nút hành động: `Xem`, `Hoàn tác`, `In phiếu` |
| Lỗi validate form | **Inline đỏ dưới TỪNG field** + tự scroll tới field lỗi đầu tiên + focus vào đó + đếm tổng ở nút submit ("3 trường chưa hợp lệ"). KHÔNG bắn toast từng lỗi field |
| Server từ chối lúc submit (409/422/500) | Toast lỗi + form GIỮ NGUYÊN dữ liệu + nút `Thử lại` |
| Lỗi tải trang/khối dữ liệu | Error state ngay trong khối (câu tiếng Việt + nút `Thử lại`) — không toast |
| Mất mạng | Banner offline cố định + hàng đợi đồng bộ (polish-contract) — KHÔNG toast lặp mỗi request fail |
| Hết phiên đăng nhập | Toast "Phiên đã hết hạn, đăng nhập lại nhé" TRƯỚC khi chuyển /login; draft form giữ nguyên |
| Không có quyền | Empty-state không-quyền (cả trang) hoặc toast "Bạn không có quyền làm việc này" (1 thao tác) |
| Crash bất ngờ | Error boundary THEO KHU VỰC: khối lỗi "Có lỗi xảy ra" + nút `Tải lại` — không trắng cả trang; tự gửi log về server |

Nội dung lỗi chuẩn — công thức **1 dòng CHUYỆN GÌ (tiếng người thường) + 1 dòng LÀM GÌ TIẾP**; map code→câu tập trung một chỗ (`shared/errors.ts`), không dịch rải rác:

- Sai: `Request failed with status 409`, `VALIDATION_ERROR`, `Đã có lỗi xảy ra` (chung chung vô dụng).
- Đúng: "SĐT 0901 234 567 đã có ở khách **Nguyễn Văn A** — mở khách đó hoặc dùng số khác." (kèm link mở luôn)
- Đúng: "Không lưu được vì mất mạng — bản nháp đã giữ, sẽ tự gửi khi có mạng."
- Đúng: "Không xóa được dịch vụ này vì còn 3 lịch hẹn đang dùng — hủy các lịch đó trước."

Quy tắc vận hành toast:

- Vị trí cố định MỘT chỗ toàn app: desktop góc phải-dưới; mobile trượt từ đỉnh (dưới topbar, không che BottomNav/FAB).
- Lỗi đứng 5–7s + nút đóng; success 2–3s tự tắt; toast có nút `Hoàn tác/Thử lại` phải bấm được bằng bàn phím.
- **Dedupe**: cùng một lỗi bắn liên tiếp → gộp 1 toast (đếm ×N), tối đa 3 toast cùng lúc — không xếp chồng che màn hình.
- Toast không chứa nội dung dài: quá 2 dòng → chuyển dialog hoặc khối lỗi trong trang.
- Lỗi 500/bất ngờ: toast kèm **mã tra cứu ngắn copy được** ("Mã lỗi #A1B2") — server log đầy đủ theo mã đó để support tra ngược; người dùng không bao giờ thấy stack/SQL.
- Nút submit sau khi bấm: loading → thành công đổi thoáng qua "Đã lưu ✓" — người dùng không phải đoán.

## Tách desktop ↔ mobile — LUẬT CỨNG, KHÔNG THƯƠNG LƯỢNG

Hai giao diện là HAI BẢN RIÊNG RẼ, không dùng chung phần render:

- Mỗi màn hình nghiệp vụ có bản desktop và bản mobile là **2 cây component render riêng** (vd `KhachHangTableDesktop` / `KhachHangListMobile`) — CẤM một cây JSX chung nhồi className responsive chằng chịt để "chạy cả hai": kết quả luôn là cả hai cùng dở, sửa bên này vỡ bên kia.
- Cái gì DÙNG CHUNG: toàn bộ logic/data — hooks, query/mutation, validation, permission, `shared/format.ts` — viết một lần. Cái gì RIÊNG RẼ: toàn bộ render, bố cục, tương tác.
- **Breakpoint duy nhất toàn app**: `< 768px` = mobile, `≥ 768px` = desktop. Switch tại MỘT chỗ (`useIsMobile()` hoặc cặp `hidden md:block` / `md:hidden` bọc 2 cây) — cấm mỗi màn tự chế breakpoint khác. Test bắt buộc ở 390 / 412 / 768 / 1280 / 1536px.
- Bảng quy đổi bắt buộc từng cặp (chi tiết tới nhỏ nhất):

| Desktop | Mobile |
|---|---|
| Sidebar trái thu gọn được | BottomNav + FAB (không hamburger-sidebar làm menu chính) |
| DataView bảng đầy đủ cột | MobileRecordList dạng card (tuyệt đối không bảng cuộn ngang) |
| FormDrawer trượt từ phải | FormDrawer full-screen, header + nút Lưu sticky |
| Toolbar filter ngang | Search full-width + filter trong bottom sheet / chips |
| Hover, tooltip | Không dựa vào hover — mọi thông tin phải bấm được |
| Bulk bar nổi trên bảng | Bottom action bar (không bị BottomNav che) |
| Dialog/modal giữa màn | Sheet trượt từ đáy |
| Menu chuột phải / icon dày | Long-press hoặc nút ⋯ |
| Phím tắt Ctrl+K, ↑↓, Esc | Nút tìm trên topbar, không phụ thuộc bàn phím |
| Layout 3 cột list–detail–context | 3 màn stack điều hướng tiến/lùi |
| Kanban kéo-thả | Bấm thẻ → action sheet "Chuyển giai đoạn…" |
| In: mở tab preview | In: share sheet / tải PDF |

- Touch target mobile ≥ 44×44px, khoảng cách giữa các nút bấm ≥ 8px; input `font-size ≥ 16px` (chặn iOS tự zoom).
- CẤM tuyệt đối trên mobile: cuộn ngang cả trang (carousel chủ đích thì được), text tràn làm nút xuống 2 dòng, phần tử fixed che nội dung/FAB.

## Autofix — phát hiện & tự sửa vi phạm (bắt buộc khi build/verify UI)

Khi build xong một màn hoặc verify, tự soi ở đủ các breakpoint; gặp triệu chứng thì áp đúng thuốc, không hỏi lại:

| Triệu chứng | Autofix |
|---|---|
| Trang cuộn ngang trên mobile | Truy phần tử vượt viewport (outline debug từng khối), thay width cứng bằng `w-full max-w-full`, thêm `min-w-0` cho con của flex, `overflow-x-auto` CHỈ cho khối dữ liệu chủ đích |
| Bảng render trên mobile | Thay bằng MobileRecordList card theo `data-table-contract.md` — không bọc `overflow-x-auto` cho xong |
| Chữ tràn / nút gãy 2 dòng | `truncate` + tooltip (desktop); mobile ẩn chữ phụ `hidden sm:inline`, giữ icon + aria-label |
| Nội dung bị BottomNav/FAB che | Thêm padding đáy đúng chiều cao nav thật (`pb-20`+) + `safe-area-inset-bottom` |
| Modal/drawer cao hơn màn hình | `max-h-[85vh] overflow-y-auto` + hàng nút sticky đáy |
| Action chỉ hiện khi hover | Thêm đường bấm tương đương (nút ⋯ luôn hiển thị) |
| Desktop "co nhỏ" giả làm mobile | Tách thành 2 cây component theo luật trên — không vá thêm className |
| Bàn phím che input đang gõ | `scrollIntoView({block:"center"})` khi focus + form scroll được |
| Một cây JSX chung 2 giao diện đã quá rối | Dừng vá — tách hẳn 2 cây, chuyển logic vào hook chung |

Sau autofix: verify lại đủ 390/412/768/1280, chụp screenshot từng breakpoint làm bằng chứng hoàn thành.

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
