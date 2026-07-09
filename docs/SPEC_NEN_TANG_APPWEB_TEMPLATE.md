# SPEC NỀN TẢNG APPWEB TEMPLATE

> **Cập nhật 2026-07-05:** Mô hình "nhân bản nhiều app cho nhiều khách qua Google Apps
> Script/Sheets" mô tả trong file này hiện **tạm dừng** — nền tảng đã gom về **1 app duy
> nhất** (Quản lý địa bàn / CSĐB, xem `PROJECT_STRUCTURE.md`) chạy trên **Cloudflare
> (Workers + D1 + R2)**, không còn Google Apps Script/Sheets/Drive. Các mục kiến trúc/tech
> stack bên dưới đã cập nhật theo Cloudflare; các mục 12–14/16–18 (license, nhân bản, gói
> sản phẩm, roadmap multi-tenant) giữ lại làm tài liệu chiến lược tham khảo, KHÔNG phản
> ánh vận hành hiện tại.

## 1. Mục tiêu

Xây dựng một nền tảng dùng chung để tạo nhanh nhiều web app/PWA dạng template, có thể bán cho khách theo gói tự cài đặt hoặc cài đặt giúp.

Hướng sản phẩm:

- Không cần thuê server riêng.
- Mỗi khách có bộ dữ liệu riêng.
- Frontend dùng chung, dễ cập nhật.
- Backend Cloudflare Worker để CRUD, phân quyền, automation.
- Cloudflare D1 (SQLite) làm database.
- Cloudflare R2 làm file storage.
- Dễ nhân bản thành các tool khác: quản lý kho, CRM mini, quản lý đơn, quản lý công việc, báo giá, báo cáo (hiện tạm dừng, xem ghi chú đầu file).

## 2. Tech stack chuẩn

> **CHỐT 2026-07-05 (áp dụng cho app MỚI từ CSDB trở đi — CSDB cũ dùng component tự viết,
> không bắt buộc migrate ngược):** lõi UI = **shadcn/ui**; dashboard/biểu đồ = **Recharts**
> (đã bỏ Tremor khỏi chuẩn — chưa app nào thật sự dùng); bảng dữ liệu =
> **TanStack Table**; form = **React Hook Form + Zod** (giữ nguyên). Dùng chung cho mọi app
> trong `C:\AppWeb\` để đồng nhất UI/UX + không phải tự viết lại component mỗi app.
>
> **CHỐT 2026-07-05 (backend + deploy, áp dụng app MỚI từ CanHoDichVu trở đi):** backend
> dùng **Hono** với route REST thật (không còn kiểu 1 endpoint + field `action` dispatch);
> deploy **1 Worker duy nhất** phục vụ cả API lẫn SPA qua Workers Static Assets (không dùng
> Netlify/VPS cho app mới); cấu trúc 1 package `src/frontend/` + `src/worker/` (không tách
> `apps/web`/`apps/worker`). App cũ (CSDB, QuanLyNhaTro) giữ nguyên kiểu cũ, không bắt buộc
> migrate ngược — xem `C:\AppWeb\RULES.md` mục "Backend + Deploy".

### Frontend

- React
- Vite
- TypeScript
- PWA
- Tailwind CSS
- **shadcn/ui** (lõi component: Button, Input, Dialog, Dropdown, Sheet, Tabs, Badge, Toast...)
- **TanStack Table** (mọi bảng dữ liệu — sort/filter/pagination/chọn dòng)
- **Recharts** (dashboard: stat card tự viết bằng shadcn Card + BarChart/AreaChart/PieChart của Recharts)
- lucide-react
- React Router
- TanStack Query
- React Hook Form
- Zod
- Zustand hoặc Jotai cho state nhỏ

### Backend

- Cloudflare Workers (TypeScript) + **Hono** cho routing REST (app mới — xem chốt backend/deploy đầu file)
- Cloudflare D1 (SQLite) qua binding trong Worker
- Cloudflare R2 qua binding trong Worker (file storage) — **bật ngay từ lúc scaffold**, không để comment/tắt
- Wrangler cho local dev + deploy

### Data/File

- Cloudflare D1: database chính
- Cloudflare R2: upload file, ảnh, PDF, template tài liệu, backup

### Deploy/Source

- GitHub: source code, version, release
- **App mới: `wrangler deploy` — 1 Worker duy nhất serve cả SPA (Workers Static Assets) lẫn API, không dùng Netlify.** (App cũ CSDB/QuanLyNhaTro vẫn còn Netlify cho frontend, không bắt buộc đổi lại.)
- Cloudflare: domain, DNS, SSL, cache, security cơ bản

### AI/Automation mở rộng

- OpenAI/Gemini API: xử lý nội dung, phân tích, tạo báo cáo
- n8n hoặc Make: automation liên app khi workflow lớn hơn Apps Script

## 3. Kiến trúc tổng thể

Mô hình hiện tại (1 app):

- Frontend React deploy trên Netlify (`apps/web`).
- Backend Cloudflare Worker (`apps/worker`) + D1 + R2.
- Frontend gọi API Worker qua `VITE_API_URL`.
- Cấu hình app nằm trong `apps/web/src/config/appConfig.ts` (đọc từ VITE_* env).

Luồng chạy cơ bản:

1. User mở PWA.
2. PWA đọc `VITE_API_URL`.
3. User đăng nhập bằng username/password (session token).
4. Frontend gọi Worker API.
5. Worker kiểm tra permission.
6. Worker đọc/ghi D1 (và R2 khi cần file).
7. Frontend hiển thị kết quả.

## 4. Bộ design dùng chung

Cần có một design system riêng để mọi template nhân bản đều đồng nhất.

### Nguyên tắc giao diện

- Thiết kế kiểu dashboard/tool làm việc, không làm landing page.
- Ưu tiên nhanh, rõ, ít màu mè.
- Luôn có giao diện tách riêng cho điện thoại và máy tính, không chỉ co giãn một layout desktop xuống mobile.
- Mỗi module có cùng cách điều hướng, lọc, tìm kiếm, thêm/sửa/xóa.
- Không để text dài tràn nút, card, bảng.

### Màu sắc

Cần tạo token dùng chung:

- `primary`: màu chính của brand/template
- `secondary`: màu phụ
- `success`: trạng thái thành công
- `warning`: cần chú ý
- `danger`: lỗi/xóa
- `muted`: nền phụ
- `border`: đường viền
- `background`: nền chính
- `surface`: nền vùng nội dung

Không hard-code màu trong component. Tất cả dùng CSS variables/Tailwind theme.

### Typography

- Font đề xuất: Inter hoặc system font.
- Heading gọn, không quá lớn trong dashboard.
- Table, form, sidebar dùng font size vừa phải để quét nhanh.

### Layout chuẩn

- App Shell
- Sidebar
- Topbar
- Page Header
- Main Content
- Filter Bar
- Data Table Area
- Drawer/Modal Form
- Toast/Notification

### Giao diện desktop

Desktop dùng cho thao tác nhiều dữ liệu, nhập liệu nhanh, kiểm tra bảng và báo cáo.

- Sidebar cố định hoặc thu gọn được.
- Topbar có search, user menu, nút hành động chính.
- Nội dung chính ưu tiên data table, filter bar, quick actions.
- Form có thể mở bằng drawer bên phải hoặc modal rộng.
- Bảng dữ liệu có sort, filter, pagination, chọn nhiều dòng.
- Các màn hình báo cáo có chart, stat card và bảng chi tiết.

### Giao diện mobile

Mobile dùng cho thao tác nhanh tại hiện trường: xem, tạo nhanh, quét thông tin, upload ảnh, kiểm tra trạng thái.

- Không bê nguyên bảng desktop xuống mobile.
- Navigation dùng bottom tabs hoặc menu gọn.
- Danh sách dữ liệu chuyển thành card/list item dễ bấm.
- Filter dùng bottom sheet/drawer.
- Form chia thành section ngắn, input lớn, dễ thao tác bằng ngón tay.
- Action chính nằm rõ ở cuối màn hình hoặc floating action button.
- Chi tiết record là màn hình riêng, có action nhanh.
- Upload ảnh/file phải dễ dùng từ camera hoặc thư viện ảnh.

### Quy tắc responsive bắt buộc

- Mỗi module phải có thiết kế riêng cho desktop và mobile.
- Desktop ưu tiên bảng, lọc nâng cao, thao tác hàng loạt.
- Mobile ưu tiên danh sách dạng card, thao tác một record, nhập nhanh.
- Component dùng chung phải hỗ trợ biến thể `desktop` và `mobile` nếu hành vi khác nhau.
- Không để người dùng mobile phải kéo ngang bảng để dùng tính năng chính.
- Test tối thiểu trên các viewport: mobile 390px, tablet 768px, desktop 1280px.

## 5. Bộ component dùng chung

> Danh sách bên dưới là DANH MỤC CHỨC NĂNG cần có, không phải tên component tự viết —
> từ 2026-07-05, lấy thẳng từ **shadcn/ui** (`npx shadcn add <name>`) thay vì code tay.
> Data table dùng **TanStack Table** (kết hợp shadcn `<Table>` làm phần hiển thị).
> Chart/dashboard dùng **Tremor**/Recharts. Chỉ code tay phần đặc thù nghiệp vụ (vd
> `EntityCrudPage`, `PermissionGate`) không có sẵn trong các lib trên.

Nên tạo folder component dùng chung, dùng lại cho mọi sản phẩm.

### Core UI

- Button
- IconButton
- Input
- Textarea
- Select
- Combobox
- Checkbox
- Switch
- RadioGroup
- DatePicker
- Dialog
- Drawer
- Sheet
- Tabs
- Badge
- Tooltip
- Toast
- LoadingSpinner
- EmptyState
- ErrorState

### App components

- AppShell
- DesktopShell
- MobileShell
- SidebarNav
- BottomNav
- Topbar
- MobileTopbar
- Breadcrumbs
- PageHeader
- StatCard
- SectionHeader
- FilterBar
- MobileFilterSheet
- SearchInput
- DataTable
- MobileRecordList
- RecordCard
- Pagination
- ConfirmDialog
- FormDialog
- FormDrawer
- ImportButton
- ExportButton
- FileUploader
- UserMenu
- PermissionGate

### Business components dùng chung

- EntityListPage
- EntityMobileListPage
- EntityForm
- EntityDetailPage
- AuditLogTable
- AuditLogTimeline
- ActivityTimeline
- AttachmentList
- CommentBox
- StatusBadge
- RoleBadge
- VersionBadge

## 6. Cấu trúc repo chuẩn

Cấu trúc thực tế hiện tại — xem `PROJECT_STRUCTURE.md` (nguồn chính thức, luôn cập nhật). Tóm tắt:

```text
CSDB/
  apps/
    web/       (frontend React/PWA)
    worker/    (backend Cloudflare Worker: router, auth, crud, db D1, storage R2)
  packages/
    shared/ schemas/ config/ ui/
  templates/
    apps/quan-ly-dia-ban-ancs/
  docs/
  scripts/
```

## 7. Module nền bắt buộc

Đây là các module nên có sẵn trong mọi template.

### Auth và permission

- Login bằng username/password (session-token thật). Đã triển khai:
  - Mật khẩu lưu dạng **hash** (SHA-256 HMAC + salt `PASSWORD_SALT`), không bao giờ plaintext.
  - `login` phát token mờ (`Utilities.getUuid()`), lưu session ở sheet `sessions` kèm `expiresAt`; client gửi token trong body mỗi request.
  - Danh tính caller lấy từ **token đã verify**, KHÔNG từ `Session.getActiveUser()` (rỗng khi deploy "Anyone can access").
  - `requireAuth` mặc định **true** (ScriptProperty `REQUIRE_AUTH`), chỉ tắt khi đặt `='false'`; có `DEV_BYPASS='true'` riêng cho dev.
  - Không còn cửa hậu `admin/admin`.
  - (Google Account login có thể bổ sung sau nếu khách yêu cầu SSO; hiện MVP dùng username/password cho phù hợp mô hình bán template đa khách.)
- Role cơ bản:
  - Owner
  - Admin
  - Editor
  - Viewer
- Permission theo module/action:
  - read
  - create
  - update
  - delete
  - export
  - import
  - manage_users

### Settings

- Tên app
- Logo
- Màu brand
- Ngôn ngữ
- Timezone
- Sheet ID
- Drive Folder ID
- Apps Script endpoint
- Version

### Users

- Danh sách user
- Email
- Role
- Trạng thái active/inactive
- Ngày tạo
- Người mời

### Audit logs

- Ai làm
- Làm gì
- Lúc nào
- Module nào
- Record nào
- Giá trị trước/sau nếu cần

### Import/Export

- Import CSV/XLSX tùy module.
- Export CSV/XLSX/PDF.
- Lưu file export vào Drive nếu cần.

### Backup

- Backup Google Sheet theo lịch.
- Lưu bản export vào Drive.
- Ghi log backup.

## 8. Thiết kế database (D1) — mục dưới đây mô tả THIẾT KẾ GỐC thời Google Sheets; bảng D1 thật hiện nay xem `apps/worker/src/tables.ts` + `apps/worker/schema.sql`

Mỗi app nên có các sheet hệ thống:

- `settings`
- `users`
- `roles`
- `permissions`
- `audit_logs`
- `files`
- `imports`
- `exports`
- `backups`
- `app_meta`

Mỗi module nghiệp vụ thêm sheet riêng, ví dụ:

- `products`
- `orders`
- `customers`
- `tasks`
- `transactions`

Quy tắc cột:

- Luôn có `id`
- Luôn có `createdAt`
- Luôn có `createdBy`
- Luôn có `updatedAt`
- Luôn có `updatedBy`
- Luôn có `status` nếu record có vòng đời
- Không đổi tên cột tùy tiện sau khi đã bán cho khách

## 9. API chuẩn — mục dưới đây mô tả THIẾT KẾ GỐC thời Apps Script; router thật hiện nay xem `apps/worker/src/router.ts` (giữ đúng envelope + action name mô tả bên dưới)

Cần thống nhất response format:

```json
{
  "ok": true,
  "data": {},
  "error": null,
  "meta": {
    "requestId": "req_xxx",
    "version": "1.0.0"
  }
}
```

Nếu lỗi:

```json
{
  "ok": false,
  "data": null,
  "error": {
    "code": "PERMISSION_DENIED",
    "message": "Bạn không có quyền thực hiện thao tác này"
  },
  "meta": {
    "requestId": "req_xxx",
    "version": "1.0.0"
  }
}
```

API action nên có:

- `auth.me`
- `settings.get`
- `users.list`
- `users.create`
- `users.update`
- `entity.list`
- `entity.get`
- `entity.create`
- `entity.update`
- `entity.delete`
- `files.upload`
- `files.list`
- `files.delete`
- `import.run`
- `export.run`
- `backup.run`

## 10. File storage chuẩn — mục dưới đây mô tả THIẾT KẾ GỐC thời Google Drive; storage thật hiện nay là Cloudflare R2 (chưa bật, xem `apps/worker/wrangler.toml`), field name (`driveUrl` v.v.) giữ nguyên cho tương thích

Mỗi khách có folder riêng:

```text
Client App Folder/
  uploads/
  exports/
  backups/
  templates/
  reports/
```

Sheet chỉ lưu metadata file:

- `fileId`
- `fileName`
- `mimeType`
- `size`
- `driveUrl`
- `folder`
- `ownerEmail`
- `relatedModule`
- `relatedRecordId`
- `createdAt`

## 11. Tính năng PWA chuẩn

Mọi web app template nên hỗ trợ PWA ngay từ đầu để khách có thể dùng như app cài trên điện thoại/máy tính.

### Tính năng PWA bắt buộc

- Có `manifest.webmanifest`.
- Có app icon nhiều kích thước.
- Có splash screen/mobile theme color.
- Có service worker.
- Có cache cho asset frontend.
- Có trạng thái loading khi app khởi động.
- Có trạng thái offline/không có mạng.
- Có nút gợi ý "Cài ứng dụng" nếu trình duyệt hỗ trợ.
- Có layout mobile tốt như một app thật.

### Manifest chuẩn

Thông tin cần cấu hình theo từng template/khách:

- `name`: tên đầy đủ của app
- `short_name`: tên ngắn hiển thị dưới icon
- `description`: mô tả ngắn
- `start_url`: đường dẫn mở app
- `display`: `standalone`
- `background_color`: màu nền khi mở app
- `theme_color`: màu thanh trình duyệt/mobile
- `icons`: bộ icon app

### Offline strategy

PWA không nên hứa chạy offline toàn bộ nếu dữ liệu nằm ở Google Sheets/Apps Script. Cách hợp lý:

- Offline được phần khung app, menu, giao diện.
- Cache dữ liệu đọc gần nhất nếu cần.
- Khi mất mạng, chặn thao tác ghi dữ liệu và báo rõ cho user.
- Khi có mạng lại, user tự tải lại hoặc app tự refetch dữ liệu.
- Không làm hàng đợi sync phức tạp ở bản đầu, trừ khi app thật sự cần.

### Install experience

- Hiển thị nút cài app ở màn hình settings hoặc user menu.
- Nếu không hỗ trợ install prompt, hiển thị hướng dẫn ngắn theo thiết bị.
- Sau khi cài, app mở ở chế độ standalone, không giống website thường.

### Update experience

- Khi frontend có bản mới, app cần báo "Có phiên bản mới".
- User có thể bấm tải lại để cập nhật.
- Không để service worker cache quá lâu làm khách dùng bản cũ.
- Changelog nên gắn với version trong settings.

### Icon và branding

Mỗi template nên có:

- App icon mặc định.
- Icon có thể đổi theo khách.
- Theme color có thể đổi theo brand.
- Tên app có thể đổi trong settings.

## 12. License và bán template

Cần có một Master License Sheet riêng của mình:

- `clientId`
- `clientName`
- `ownerEmail`
- `licenseKey`
- `plan`
- `status`
- `appSlug`
- `version`
- `createdAt`
- `expiresAt`
- `notes`

Kiểm tra license có thể làm:

- Ban đầu: thủ công khi setup.
- Nâng cao: Apps Script gọi về master license endpoint.
- Cần cân nhắc quota và bảo mật khi gọi chéo.

## 13. Quy trình nhân bản cho khách

### Bản thủ công

1. Copy Google Sheet template.
2. Tạo Google Drive folder cho khách.
3. Deploy Apps Script web app.
4. Gắn Sheet ID và Folder ID vào settings.
5. Thêm email owner.
6. Tạo link PWA cấu hình riêng.
7. Gửi hướng dẫn cho khách.

### Bản tự động hơn

1. Khách nhập email và license.
2. Installer tạo copy Sheet.
3. Installer tạo Drive folder.
4. Installer cấu hình Apps Script.
5. Installer tạo record client trong master sheet.
6. Trả về link app cho khách.

## 14. Gói sản phẩm

### Template tự cài

- Giá rẻ.
- Khách tự copy và cấu hình.
- Có video/hướng dẫn.

### Setup giúp

- Giá cao hơn.
- Mình tạo sẵn bộ riêng cho khách.
- Phù hợp người không kỹ thuật.

### Gói tùy biến

- Thêm module.
- Sửa giao diện.
- Import format riêng.
- Báo cáo riêng.

### Gói bảo trì

- Hỗ trợ lỗi.
- Update version.
- Backup.
- Kiểm tra quota.

## 15. Giới hạn cần nói rõ

Không nên quảng cáo là free tuyệt đối. Nên nói:

"Không cần thuê server riêng, chạy trên hạ tầng Google/Netlify miễn phí trong giới hạn sử dụng phù hợp với shop nhỏ và đội nhóm nhỏ."

Cần cảnh báo:

- Google Apps Script có quota.
- Google Sheets không phù hợp dữ liệu quá lớn.
- Nhiều user ghi cùng lúc cần LockService.
- Apps Script Web App có độ trễ.
- Nếu cần realtime/lớn hơn thì nâng cấp lên Supabase/Firebase.

## 16. Quy trình làm app/template mới

Mỗi app/template mới phải đi theo quy trình phát triển chuẩn trước khi build:

1. Intake ý tưởng và bối cảnh.
2. Research người dùng, quy trình, đối thủ/tool tương tự.
3. Thu thập file/dữ liệu đầu vào nếu có.
4. Phân tích file/dữ liệu để suy ra entity, field, business rules, import/export, report.
5. Tạo BRD để khóa nhu cầu kinh doanh và scope MVP.
6. Tạo functional spec, permission matrix, user stories.
7. Tạo technical spec: Sheet schema, Drive structure, Apps Script API, frontend route.
8. Thiết kế UX desktop/mobile riêng.
9. Build.
10. QA/UAT.
11. Release/deploy.
12. Đóng gói template và hướng dẫn setup.

Tài liệu quy trình nằm ở:

- `docs/process/APP_DEVELOPMENT_LIFECYCLE.md`
- `docs/process/RESEARCH_WORKFLOW.md`
- `docs/process/FILE_ANALYSIS_WORKFLOW.md`

Template tài liệu nằm ở:

- `docs/templates/RESEARCH_REPORT_TEMPLATE.md`
- `docs/templates/FILE_ANALYSIS_REPORT_TEMPLATE.md`
- `docs/templates/BRD_TEMPLATE.md`

Quy tắc:

- Không nhảy thẳng vào code nếu chưa có BRD, trừ khi người dùng yêu cầu prototype nhanh.
- Nếu người dùng đưa file, sheet, ảnh, PDF hoặc tài liệu, phải phân tích file trước khi chốt BRD.
- BRD là tài liệu khóa phạm vi nghiệp vụ trước khi chuyển sang thiết kế kỹ thuật/UI.

## 17. Roadmap nền tảng

### Phase 1: Foundation

- Tạo repo template.
- Tạo design system.
- Tạo component core.
- Tạo PWA manifest, service worker, icon, install prompt.
- Tạo quy trình làm app từ research đến BRD.
- Tạo Apps Script API skeleton.
- Tạo Sheet database skeleton.
- Tạo Drive folder convention.
- Tạo docs setup.

### Phase 2: Template đầu tiên

- Chọn một use case đầu tiên.
- Tạo module nghiệp vụ.
- Tạo demo data.
- Tạo demo app.
- Tạo video setup.

### Phase 3: Đóng gói bán

- Tạo license master sheet.
- Tạo landing/demo page.
- Tạo file hướng dẫn khách.
- Tạo quy trình setup.
- Tạo changelog/versioning.

### Phase 4: Scale

- Installer bản tự động.
- Theme builder.
- Marketplace template.
- Tích hợp AI.
- Nâng cấp database option Supabase khi cần.

## 18. Định nghĩa "nền tảng đã sẵn sàng"

Nền tảng được xem là sẵn sàng khi có:

- Một repo frontend chạy được.
- Một PWA cài được trên điện thoại/máy tính.
- Một Apps Script backend skeleton chạy được.
- Một Google Sheet database template.
- Một Google Drive folder template.
- Một design system dùng chung.
- Một bộ component dùng chung.
- Một quy trình làm app/template mới từ research đến BRD.
- Một module demo.
- Một quy trình copy cho khách.
- Một tài liệu setup.
- Một cách quản lý license/version.
