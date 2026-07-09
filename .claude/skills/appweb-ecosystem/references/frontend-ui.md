# Frontend / UI — cheat-sheet AppWeb

> Việc chủ yếu là UI → dùng skill **`appweb-frontend`** (kèm 5 screen contract). Đây là bản tóm tắt để tra nhanh + biết đọc file nào. Nguồn thẩm quyền: `C:\AppWeb\.claude\skills\appweb-frontend\SKILL.md`, `C:\AppWeb\RULES.md`, các contract trong `C:\AppWeb\.claude\skills\app-factory\references\`.

## Khi nào dùng `appweb-frontend` vs `app-factory`
- **`appweb-frontend`** = kit UI + thứ tự đọc + các "không được sai" cho MỌI việc giao diện: shell, sidebar, Ctrl+K, BottomNav/FAB, PWA banner, Login, Dashboard, bảng CRUD, FormDrawer, link field kiểu ERPNext, workflow row action, màn POS/order/appointment/payment, visual QA, đồng bộ UI giữa các app.
- **`app-factory`** = quy trình app mới/module lớn có cổng (intake→BRD→…→release); `references/` của nó GIỮ 5 screen contract. Theo RULES.md: kể cả khi đi app-factory, vẫn PHẢI đọc `appweb-frontend/SKILL.md` + `frontend-kit/manifest.json` + `frontend-360-contract.md` + contract liên quan TRƯỚC khi viết BRD màn hình hay code UI.

## Stack UI (chốt SẮT, không tự đổi)
- **shadcn/ui** = lõi component (cấm tự viết tay button/input/dialog/select/table; lấy qua `npx shadcn add <name>`, chỉ cài ngay trước khi dùng).
- **TanStack Table** = mọi bảng (1 `useReactTable()` nuôi mọi chế độ hiển thị).
- **React Hook Form + Zod** = mọi form/validate.
- **Recharts** = dashboard/chart (qua wrapper shadcn `chart`: `ChartContainer`/`ChartConfig`/`ChartTooltip`; **Tremor đã bỏ**).
- **xlsx (SheetJS)** = mọi Xuất/Nhập Excel. `lucide-react` icon; `next-themes` (3 chế độ); `sonner` toast.
- **Kit** (`templates/frontend-kit/manifest.json`): 15 component cố định (AppWebShell/Sidebar/Topbar/CommandPalette/BottomNav/PwaManager/DataView/ImageCell/StatusBadge/BulkActionBar/FormDrawer/LinkField/StateBlock/LoginPage/ImportWizard). App CHỈ được đổi: tên, logo/icon, token màu primary, entity, field, workflow state/action, ma trận role. CẤM đổi: sidebar collapse, Ctrl+K, bottom nav/FAB, thứ tự cột bảng, layout form drawer, hình dạng state, UX PWA.

## Luật UI SẮT (tóm tắt)
- **Desktop vs mobile = 2 shell riêng**, không phải bản co nhỏ. Component có state tương tác lặp theo dòng (bảng có checkbox/action) **mount tách qua `useIsMobile()`** (1 nhánh trong DOM); component thuần nav/chrome (sidebar/topbar/bottomnav) dùng `hidden lg:*` CSS được.
- **Desktop shell**: sidebar icon thu gọn được (mở 256px/gọn 64px), nút toggle rõ + Ctrl/Cmd+B; topbar có search + user menu + theme; **Ctrl/Cmd+K command palette BẮT BUỘC** (nhóm Màn hình / Tạo nhanh / Gần đây; search bỏ dấu tiếng Việt).
- **Mobile shell**: BottomNav cố định (+ safe-area), TỐI ĐA 4 mục ghim = Tổng quan (trái) + "Danh sách" (sheet launcher) + Cài đặt (phải) + **FAB giữa**; nội dung 1 cột, không cuộn ngang bảng.
- **FAB**: `h-14 w-14` (56px, KHÔNG 48px), canh giữa bằng `-mt-8` trong flex item bình thường (KHÔNG position absolute), `ring-4 ring-background`. Canh giữa đúng: bọc nhóm-trái và nhóm-phải mỗi bên trong `flex flex-1`, FAB (width cố định) nằm giữa — KHÔNG liệt kê tất cả thành sibling `flex-1`. FAB mở **bottom sheet** chọn nhanh (2-tap tới form qua `?new=1`); icon xoay 45°→X khi mở.
- **FormDrawer**: mobile full-screen `inset-0` trượt từ đáy (tránh bàn phím đẩy lệch); desktop drawer phải `sm:w-[680px]` (dày `lg:w-[880px]`). 3 phần flex-col: header `shrink-0` / body `min-h-0 flex-1 overflow-y-auto` / footer `shrink-0` (không sticky/fixed). Field lưới `grid-cols-1 gap-3 sm:grid-cols-2` (bắt buộc có breakpoint). Form dài → accordion.
- **Dark mode 3 chế độ** (Sáng/Tối/Theo hệ thống) qua next-themes; tương phản AA cả dark; chọn ở topbar + Settings.
- **Loading = skeleton** khớp bố cục (không spinner); phân biệt `isLoading`→skeleton vs `isFetching`→giữ dữ liệu cũ + mờ nhẹ.
- **Empty state 3-4 loại riêng**: chưa-có-gì (icon+mô tả+**nút Thêm**) / lọc-không-ra (**nút Xóa lọc**, không nút Thêm) / không-quyền / lỗi-tải (**nút Tải lại**).
- **Xóa = confirm + undo**: shadcn `alert-dialog` (không đóng khi click-ngoài/Esc) rồi toast "Đã xóa — [Hoàn tác]"; soft-delete + trang Thùng rác (app cư dân/công an: mặc định TẮT xóa cứng). Thao tác phá hủy không optimistic.
- **Lỗi hiện cho user luôn bằng tiếng Việt** (map code→câu rõ, không hiện `VALIDATION_ERROR`/stack). Hết phiên → toast báo TRƯỚC khi redirect `/login`.
- **Lọc/tìm/sort giữ qua URL** (query params sống qua Back/refresh); phân tầng: URL=nội dung, localStorage=sở thích, D1=saved view chung.
- **Tiền/số lớn có dấu phân cách NGAY LÚC GÕ** (raw int gửi backend); ngày mọi nơi `dd/MM/yyyy` qua `shared/format.ts` (+ phone/percent/unit/relative).
- **PWA**: banner cài (`beforeinstallprompt`, dismiss được) + nút cài trong Settings; banner mỏng ở đỉnh khi có update (`needRefresh`, "Cập nhật lên bản mới nhất"); banner offline; không che FAB/thao tác chính.
- **QR CCCD autofill**: nút "Quét CCCD" + "Chụp ảnh QR" dùng **`jsqr`** (không BarcodeDetector), lazy `import("jsqr")` cache Promise module-level; format CCCD VN = 7 trường ngăn `|`, hàm `parseCccdQr`/`looksLikeCccd`; map field-by-field.
- **Mã vạch 1D (EAN-13/Code128 trên hàng hóa)**: `jsqr` KHÔNG đọc được mã 1D — app có tồn kho/POS dùng lib đọc 1D (vd `@zxing/browser`, ảnh chụp 2026-07), cũng lazy-load; và luôn hỗ trợ **súng quét** (súng = bàn phím gõ nhanh + Enter, giữ focus ở ô quét, không cần camera). Spec nghiệp vụ ở `app-factory/references/screen-catalog-contract.md` mục Inventory.
- **Lazy-load mọi lib >100KB** qua dynamic import cache Promise module-level, gọi trong handler (không lúc mount): xlsx ~430KB, jsqr ~250KB → chunk `dist/assets/*.js` riêng; export/import thành `async`.
- **Bảng dữ liệu**: cột 1 = checkbox chọn hàng loạt (pin trái, cố định); cột 2 = STT (cố định, theo vị trí, không phải field DB); cột 3 = ảnh/avatar nếu entity là người/sản phẩm/phòng (bấm ô → chụp/tải qua R2 `files.upload`); các cột sau **resize được** (kéo mép header, lưu localStorage theo user) + nút "Cột" chọn cột hiển thị; toolbar search+filter, Xuất Excel (theo lọc/trang/đã chọn, format VN) + Nhập Excel **wizard 5 bước** (file mẫu → upload → map cột → preview validate + xử lý trùng → kết quả + file lỗi); bulk xóa/đổi trạng thái/xuất-đã-chọn; inline action + nút bước tiếp; mobile → card gọn. Spec đầy đủ: `app-factory/references/data-table-contract.md`.
- **Form thông minh (kiểu ERPNext)**: field bắt buộc `*` đỏ, gợi ý/placeholder, Link field = Combobox tìm được (Popover+Command) có dòng "+ Thêm mới" → tạo nhanh nested → tự chọn lại vào form; nút bước-tiếp hiện ngay sau khi lưu; nút Lưu disable+loading. Stat dashboard bấm được → danh sách đã lọc.
- **Login**: card giữa (không split trừ SaaS công khai), nền gradient/họa tiết có bản dark, shadow/radius shadcn, nút hiện mật khẩu, "Ghi nhớ đăng nhập" (TTL dài hơn), "Quên/Đăng ký" = text tĩnh "Liên hệ quản trị viên" (không self-signup).
- **A11y tối thiểu**: `aria-label` mọi nút icon (tooltip ≠ aria-label), giữ focus ring, focus-trap + Esc trên dialog.
- **Tài khoản owner**: KHÔNG mật khẩu mặc định cố định (random mạnh, hiện 1 lần); owner không bao giờ bị lockout.

## Screen contracts (`app-factory/references/`)
- **frontend-360-contract.md** — contract tổng: 10 nguyên tắc (2 thiết kế desktop+mobile, 6 trạng thái/màn, permission ép ở server, chỉ `shared/format.ts`, cấm placeholder "sẽ cập nhật sau", chỉ màu CSS-var, icon lucide+aria, không tràn chữ, layout dày kiểu nội bộ). Đọc ở Pha 2/3/5.
- **data-table-contract.md** — bảng/danh sách chính: layout, toolbar bắt buộc (search 280-420px), cột 1 checkbox + cột 2 STT cố định, resize + chọn cột hiển thị, Xuất/Nhập Excel wizard 5 bước, bulk bar, DataView desktop / MobileRecordList mobile, pagination.
- **form-workflow-contract.md** — FormDrawer sizing/layout, link field ERPNext, nested create, nút footer bước-tiếp.
- **mobile-pwa-contract.md** — mobile shell (test 390/412/768px), BottomNav + FAB 56px + sheet "Danh sách", 1 cột không cuộn ngang, safe-area, PWA install/update/offline.
- **screen-catalog-contract.md** — cookbook từng màn: Login, Landing, Dashboard, CRUD, Detail, Settings, Import, Users, Order/POS, Appointment, Payment, Inventory (mã vạch), Kanban/Pipeline, Tích hợp AI (query DB đúng phân quyền), layout 3 cột list–detail–context.
- **media-capture-contract.md** — ảnh chụp mọi điểm nghiệp vụ (sản phẩm, chân dung hồ sơ, bằng chứng chứng từ, proof-of-delivery, trước/sau, tình trạng tiếp nhận, sự cố, selfie chấm công), chữ ký tay, sinh QR (VietQR thanh toán, check-in, QR trên phiếu in, chia sẻ, truy xuất), OCR & parse tập tin gợi ý điền (CCCD/hóa đơn/danh thiếp/bảng kê/text Zalo).
- **print-contract.md** — in ấn: hóa đơn nhiệt 58/80mm, phiếu A4/A5 (chữ ký + số chứng từ + QR + tiền bằng chữ), tem mã vạch in hàng loạt, print CSS + Settings in.
- **notify-contract.md** — thông báo đa kênh: in-app bell, Web Push, cổng nối Zalo Business (OA/ZNS) bắt buộc, SMS/email; nhắc T-7/T-3/T-1, template biến + log gửi + opt-out; chu kỳ–hạn–gia hạn 1 chạm.
- **polish-contract.md** — lớp đẳng cấp: <100ms/virtualize/prefetch, micro-interaction + beep/rung quét mã, phím tắt + Ctrl+K hành động, autosave draft + chống sửa đè, hàng đợi offline (POS offline), setup wizard + demo data 1 nút, KPI so kỳ + drill-down + báo cáo tự động qua Zalo, che số nhạy cảm + quản lý phiên + 2FA; có checklist verify riêng.

## Nguồn thẩm quyền
- `C:\AppWeb\.claude\skills\appweb-frontend\SKILL.md` (+ `references\shell-mobile-pwa.md`, `frontend-retrofit-playbook.md`).
- `C:\AppWeb\.claude\skills\app-factory\references\{frontend-360,data-table,form-workflow,mobile-pwa,screen-catalog,media-capture}-contract.md`.
- `C:\AppWeb\templates\frontend-kit\` (manifest.json + rules/ + blueprints/ + registry/ + component-contracts/).
- `C:\AppWeb\RULES.md` (§ Tech stack UI, § Frontend Screen Contracts, § desktop/mobile tách biệt, § catalog shadcn, § DataView, § skeleton/empty/a11y/format).
