# Quy trình sinh UI từng bước — từ trang trắng đến màn hình xong

> Đây là TRÌNH TỰ LẮP RÁP: nó xâu chuỗi các contract sẵn có theo đúng thứ tự và chốt các quyết định
> căn lề/bố cục hay bị "đoán" nhất. Luật chi tiết vẫn nằm ở file contract gốc (mỗi sự thật một nơi):
> token/spacing/radius/type → `C:\AppWeb\templates\frontend-kit\rules\design-tokens-contract.md`;
> bảng → `data-table-contract.md`; form/workflow → `form-workflow-contract.md`; mobile/PWA →
> `mobile-pwa-contract.md`; catalog màn → `screen-catalog-contract.md` (đều trong
> `app-factory/references/`). Làm lệch thứ tự dưới đây là nguồn gốc của UI chắp vá.

## Bước 0 — Chốt đầu vào (5 phút, trước khi mở editor)

1. Mở **preset ngành** trong `industries-*.md` (qua sổ cái `industry-design-registry.md`) → chép ra:
   primary/secondary/accent, logo recipe, 4 tab + FAB, 4 dashboard card, màn đặc thù, thuật ngữ.
   Ngành chưa có → derive theo registry §5 và GHI SỔ trước.
2. Từ BRD: danh sách màn hình + role thấy màn nào. Mỗi màn gán 1 loại trong catalog
   (Login/Dashboard/List/Form/Settings/Import/POS/Order/Appointment/Payment/Inventory) — màn không
   gán được loại = màn chưa nghĩ xong, quay lại BRD.
3. Khách có brand riêng? → brand khách thắng preset (vẫn map vào token + kiểm AA).

## Bước 1 — Stack & móng (không bàn lại)

- Vite + React 19 + TypeScript + Tailwind; component lấy qua `npx shadcn add <tên>` (KHÔNG tự dựng
  primitive đã có); bảng = TanStack Table; form = React Hook Form + Zod; chart = Recharts; Excel = SheetJS lazy-load.
- Khai token semantic vào CSS (danh sách bắt buộc trong design-tokens-contract) — điền màu preset ngành
  vào `--primary/--secondary/--accent` (+ biến thể dark). **Từ đây trở đi cấm hardcode mã màu trong component.**
- Sinh bộ brand từ logo recipe: `src/frontend/assets/brand/logo.svg`, `icon.svg`, favicon, PWA maskable icon.

## Bước 2 — Shell trước, trang sau

Dựng shell xong mới code trang (trang code trong shell thật mới lộ lỗi layout):
- Desktop: AppShell = sidebar thu gọn được (icon 20px + label) + topbar (breadcrumb/tựa trang trái — ô tìm
  Ctrl+K + user menu phải). Sidebar dùng token `sidebar-*`.
- Mobile: BottomNav 4 tab + FAB 56px (`h-14 w-14`) nhô cao chính giữa (margin âm `-mt-8`, hai bên `flex-1`)
  — tab + hành động FAB lấy NGUYÊN từ preset ngành, không tự nghĩ lại.
- ThemeProvider 3 chế độ + CommandPalette (Ctrl+K) + PWA install/update/offline banner cắm ngay ở shell.

## Bước 3 — Lưới & căn lề (các quyết định hay bị đoán — chốt một lần ở đây)

- **Khung trang**: desktop padding `p-6` (24px), max-width nội dung 1440px căn giữa khi màn quá rộng;
  mobile `p-4` (16px). Khoảng cách giữa các khối section `gap-6` desktop / `gap-4` mobile.
- **Căn chữ trong bảng**: chữ căn TRÁI; số lượng/tiền căn PHẢI (+ tabular-nums); ngày căn trái theo định
  dạng `dd/MM/yyyy`; cột trạng thái badge căn giữa; header căn theo dữ liệu cột của nó.
- **Bảng**: checkbox rail ghim trái (~40px), cột dữ liệu 1 = STT, cột 2 = ảnh/avatar (nếu entity có),
  cột action ghim PHẢI luôn hiện. Hàng cao 44–48px desktop.
- **Form**: label ĐẶT TRÊN field, căn trái (không label cạnh trái field — vỡ trên mobile); grid 2 cột
  desktop (`gap-4`), field dài (textarea/địa chỉ) span 2 cột; 1 cột mobile; nhóm field có tiêu đề section
  16px/600 cách nhóm trước `mt-6`. Nút hành động: primary ở PHẢI, hủy ở trái nút primary; trong FormDrawer
  footer sticky đáy.
- **Dashboard**: stat card grid 4 cột desktop → 2 cột tablet → 1–2 cột mobile; card bấm được điều hướng
  về màn danh sách đã lọc tương ứng (không có card chết).
- **Mọi giá trị spacing lấy từ scale 4/8/12/16/20/24/32** — số lẻ ngoài scale coi như lỗi. Radius, cỡ chữ,
  cỡ icon: tra design-tokens-contract, không tự đặt.
- **Tiền tệ**: format `1.234.567 ₫` qua `shared/format.ts` — một hàm dùng chung, không format tay rải rác.

## Bước 4 — Lắp từng màn theo loại

Với mỗi màn: mở đúng contract loại đó (catalog/bảng/form) → lắp bằng component kit → điền thuật ngữ ngành
từ preset (nhãn cột, placeholder, tên nút — "khách thuê" chứ không "customer") → nối data thật (không mock).
Thứ tự làm màn: Login → Shell/Dashboard → màn danh sách lõi #1 (nỗi đau #1 của research) → form của nó →
các màn còn lại → Settings/Users → Nhập liệu (import phải nuốt được chính file excel khách đưa ở PHA 1).

## Bước 5 — Trạng thái đủ 7 (mỗi màn, không trừ màn nào)

loading skeleton (khớp cấu trúc dữ liệu thật, không spinner tròn) · empty-mới (CTA tạo bản ghi đầu) ·
empty-do-lọc (nút xóa lọc) · error (thông báo tiếng Việt + retry) · permission-denied · offline (PWA) ·
success (toast + undo cho hành động xóa).

## Bước 6 — Hai lượt soát trước khi khoe

1. **Lượt responsive + dark**: đi hết các màn ở 375px và 1440px, cả light lẫn dark — bảng phải thành card
   mobile, form drawer phải full-screen mobile, không tràn ngang, dark không chỗ nào chữ chìm.
2. **Lượt visual QA**: chạy checklist `templates/frontend-kit/rules/visual-qa-contract.md` + chụp màn hình
   các màn chính. Màu/căn lề lệch preset hay scale → sửa ngay lúc này, đừng để khách nhìn thấy trước.
