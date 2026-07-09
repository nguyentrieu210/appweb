# Scaffold checklist — dựng app MỚI trong `C:\AppWeb\<TenApp>\`

> Dùng ở PHA 4 của skill app-factory. **App mẫu KIẾN TRÚC**: tra mục "App mẫu" trong `appweb-ecosystem/references/app-inventory.md` (nơi DUY NHẤT ghi tên app mẫu hiện hành; ảnh chụp 2026-07: `KeToan`).
> LƯU Ý: dù soi app mẫu nào, phần **cổng chặn** (verify/CI/deploy) luôn copy từ `templates/` (mục 4) — app mẫu có thể thiếu gate, đừng copy nguyên trạng thái thiếu.
> Chỉ scaffold SAU khi qua Cổng 3 (đã có data model + route + permission trên giấy).

## 0. Thư mục khách (rule "mỗi khách 1 thư mục riêng")
- App mới = 1 thư mục con `C:\AppWeb\<TenApp>\`, sibling của các app khác. Nếu chung stack thì vẫn nằm dưới `C:\AppWeb\`.

## 1. Khung dự án (theo chuẩn app MỚI — RULES.md "Backend + Deploy")
- 1 package duy nhất: `src/frontend/` (React SPA) + `src/worker/` (Hono). KHÔNG tách `apps/web`+`apps/worker` như app cũ.
- `package.json` scripts tối thiểu: `dev`, `build` (vite), `check` (tsc app+worker), `verify`, và cho deploy: `deploy:staging` / `deploy:production` / `db:migrate:remote` / `db:backup:remote` (deploy.yml gọi các script này — xem RELEASE_AND_OPS.md mục 1).
- `wrangler.toml`: `name`, `[assets]` binding `ASSETS` (serve SPA), **2 D1** `[[d1_databases]]` binding `PLATFORM_DB` + `CUSTOMER_DB` (mô hình single-tenant: license/platform tách dữ liệu nghiệp vụ), `[[r2_buckets]]` binding `FILES` (**R2 bật ngay, không comment**). **KHÔNG dùng `[env.*]`** — staging/prod tách bằng file `wrangler.staging.toml` + database_id riêng (mỗi khách 1 instance). Xem `wrangler.toml` của app mẫu (2026-07: `KeToan/wrangler.toml`).
- `vite.config.ts`: React + PWA plugin (KHÔNG `selfDestroying` cho app sẽ deploy), `manualChunks` tách vendor.

## 2. Backend (src/worker)
- Hono app + route REST thật (`GET/POST/PUT/DELETE /api/<resource>`), `crudFactory.ts` cho CRUD lặp lại (lấy từ app mẫu; 2026-07: `QuanLyLuuTru/src/worker/lib/crudFactory.ts`).
- Auth (session token) + middleware kiểm permission **server-side** + license check (nếu SaaS đa tổ chức).
- `audit` (ghi audit_logs) + `errors` (mã lỗi → tiếng Việt) + `storage` (R2 `/api/files`).
- D1: `migrations/platform/*.sql` + `migrations/customer/*.sql`, áp bằng `wrangler d1 execute <db> --file=...` (script `db:migrate`). Seed role/permission + owner đầu. (Muốn bản-ghi-đã-áp idempotent thì nâng dần sang `wrangler d1 migrations` + `[[migrations]]` — chốt 1 cơ chế, đừng lẫn.)
- `/api/health` **làm SELECT 1 trên cả PLATFORM_DB + CUSTOMER_DB + R2 head** (không chỉ trả `{status:"ready"}`) — smoke test mới có ý nghĩa.

## 3. Frontend (src/frontend)
- shadcn/ui init (`components.json`) + cài component CẦN DÙNG NGAY (button/input/dialog/table/sonner/… — không cài thừa).
- Trước khi code UI, đọc `references/frontend-360-contract.md` và contract liên quan: `data-table-contract.md`, `form-workflow-contract.md`, `mobile-pwa-contract.md`, `screen-catalog-contract.md`.
- Shell: AppShell desktop (sidebar thu gọn được) + BottomNav mobile (FAB + sheet chọn nhanh + Danh sách) — desktop/mobile TÁCH BIỆT.
- `DataView`/`DataTable` dùng chung (TanStack) + `FormDrawer` (Sheet) + `shared/format.ts` + ThemeProvider (next-themes, 3 chế độ) + CommandPalette (Ctrl+K).
- Auth store + apiClient (guarded fetch: hết phiên báo rõ) + queryPersist.
- Trang lõi: Login (đủ thành phần theo rule) + Dashboard (stat card bấm được) + Settings + Nhập liệu (import/migrate) + Users.
- Mọi bảng chính mặc định: selection rail/checkbox pin trái, cột dữ liệu 1 là STT, cột dữ liệu 2 là ảnh/avatar nếu entity cần, search/filter, bulk action, inline action theo trạng thái, mobile card riêng.
- Mọi form chính mặc định: FormDrawer đúng kích cỡ, field grid responsive, link-field kiểu ERPNext/Frappe có "Thêm mới" nested form, footer có nút bước tiếp theo theo workflow.

## 4. Cổng chặn (kích hoạt NGAY, theo CONTRIBUTING.md mục 5)
- [ ] `cp ../templates/verify.mjs scripts/verify.mjs` + thêm `"verify"` vào package.json.
- [ ] `cp ../templates/gitignore.template .gitignore` (**BẮT BUỘC TRƯỚC khi git add** — chặn `.env.local`/`.dev.vars`).
- [ ] `cp ../templates/ci.yml .github/workflows/ci.yml` + `deploy.yml`.
- [ ] **(app khách ĐANG CHẠY / đã có dữ liệu: HỎI chủ dự án trước khi `git init` — AGENTS.md luật 4).** App mới trắng thì: `git init -b main`.
- [ ] `git status` → **KIỂM `.env.local`/`.dev.vars` KHÔNG có trong danh sách sẽ commit** (checkbox riêng, làm trước commit).
- [ ] `git add -A && git commit -m "chore: scaffold + cổng chặn"`.
- [ ] `npm run verify` xanh gate bắt buộc (test/lint WARN lúc scaffold là chấp nhận).
- [ ] Tạo repo GitHub → push → **bật Branch protection `main`: require PR + require status check `verify`** (tên JOB trong ci.yml, KHÔNG phải tên workflow `ci`; không bật = CI vô nghĩa).
- [ ] App dữ liệu khách: có `db:backup:remote` + **đã test restore 1 lần** trước khi deploy production.

## 5. Tài liệu khởi tạo (theo RULES.md đầu file)
- [ ] `docs/BRD.md` (từ PHA 2) · `docs/AI_PROJECT_CONTEXT.md` (bối cảnh + trạng thái + việc tiếp) · `docs/PROJECT_STRUCTURE.md` · `README.md` · `changelog.md`.
- [ ] `.env.local` (secret local, gitignored) + note ID tài nguyên (D1/R2) vào AI_PROJECT_CONTEXT.

## 6. Tài nguyên Cloudflare
- [ ] `wrangler d1 create <app>-platform` + `<app>-customer` (+ bản `-staging` nếu tách staging) → điền `database_id` vào `wrangler.toml` (+ `wrangler.staging.toml`).
- [ ] `wrangler r2 bucket create <app>-files`.
- [ ] `wrangler secret put PASSWORD_SALT` (+ `RESEND_API_KEY`, `PLATFORM_HMAC_SECRET`… nếu có) cho Worker. Token deploy vào GitHub Secrets `CLOUDFLARE_API_TOKEN`.

**Xong scaffold = qua Cổng 4.** Sang PHA 5 build theo BRD, mỗi màn hình 1 nhánh/commit.
