# Cloudflare / Backend / Deploy — cheat-sheet AppWeb

> Đối chiếu file thật; app mẫu new-style: **KeToan** (`C:\AppWeb\KeToan\`). `CanHoDichVu` (bị nhiều doc gọi là "khuôn chuẩn") **đã biến mất** — dùng KeToan/QuanLyLuuTru thay. Chi tiết đào sâu: `docs/RELEASE_AND_OPS.md`, `docs/SPEC_NEN_TANG_APPWEB_TEMPLATE.md §2`, `CONTRIBUTING.md`, code `templates/`.

## Stack & backend (app MỚI)
- **1 Worker / khách** (single-tenant) phục vụ **cả SPA + API**. Entry `src/worker/index.ts`.
- **Backend = Hono**, route REST thật (`app.route("/api/<x>", xRoutes)`), KHÔNG dùng kiểu cũ 1 endpoint POST + field `action`. KeToan mount ~40 module route dưới `/api/*`.
- **1 package**: `src/frontend/` (React SPA) + `src/worker/` (Hono) — KHÔNG `apps/web`/`apps/worker` (đó là app CŨ). Worker KeToan: `routes/`, `middleware/` (auth, permission, company), `lib/` (db, session, password, permissions, respond, audit, validate), `types.ts`.
- **2 D1**: `PLATFORM_DB` (license/control-plane/users/sessions) + `CUSTOMER_DB` (dữ liệu nghiệp vụ). **R2** bind `FILES` (bật ngay từ scaffold).
- **Static Assets**: `[assets] directory="./dist/frontend"; binding="ASSETS"; not_found_handling="single-page-application"`.
- **Envelope phản hồi**: `{ ok, data, error:{code,message}, meta }`; `app.onError` → `fromError` trả `{ok:false,error}` tiếng Việt.
- **`/api/health` bắt buộc**: `SELECT 1` cả 2 DB + `FILES.head("__health__")`, trả 200 hoặc 503. Giống hệt giữa template scaffold và KeToan.

## wrangler & tài nguyên Cloudflare
- **KHÔNG** dùng `[env.staging]/[env.production]` trong 1 file. Tách bằng **file riêng + database_id riêng**: `wrangler.toml` (prod, worker `<slug>-prod`) vs `wrangler.staging.toml` (worker `<slug>-staging`).
- Header chuẩn: `compatibility_date="2026-01-01"`, `compatibility_flags=["nodejs_compat"]`, `[vars] APP_VERSION`.
- **Custom domain**: `[[routes]] pattern="<app>.gpcds.site" custom_domain=true` (zone `gpcds.site`) — chỉ trong toml prod.
- **Cron**: `[triggers] crons=[...]` (KeToan `"0 17 * * *"` = 00:00 giờ VN). Scaffold không thêm trigger mặc định.
- **Tạo DB**: `wrangler d1 create <slug>-platform && wrangler d1 create <slug>-customer` → dán `database_id` vào wrangler.toml (scaffold để chỗ trống `REPLACE_ME_wrangler_d1_create`; staging để `REPLACE_ME`).
- **Secret**: local qua `.dev.vars` (gốc app; app cũ monorepo dùng `apps/worker/.dev.vars`) + `.env.local`; deploy qua Cloudflare Secrets + GitHub secret `CLOUDFLARE_API_TOKEN`. Tên secret hay dùng: `PASSWORD_SALT`, `RESEND_API_KEY`, `OWNER_INITIAL_PASSWORD`, `DEV_SEED_KEY`. **KHÔNG BAO GIỜ commit** (`.gitignore` chặn `.env*`, `.dev.vars`).

## Scaffold & cổng chặn (gates)
- **`node ../templates/scaffold.mjs <slug> "Tên App" [--force]`** (chạy trong thư mục rỗng): sinh khung single-package 2-DB, cả 2 wrangler file, tsconfig tách (`tsconfig.app.json`+`tsconfig.worker.json`), Hono worker có `/api/health` thật, migrations `platform/0001_init.sql`+`customer/0001_init.sql`, doc stub, changelog, và **copy sẵn 4 file gate**. KHÔNG cài deps/build UI (đó là pha Build).
- **`node ../templates/activate-gates.mjs [--force]`** (bật cổng cho app CÓ SẴN, idempotent): copy `verify.mjs`→`scripts/`, thêm script `verify` (giữ indent/EOL/BOM), đảm bảo `.gitignore` chặn secret, copy `ci.yml`+`deploy.yml`. **KHÔNG tự `git init`/commit** (tôn trọng luật hỏi trước khi git init app khách).
- **`npm run verify` = `node scripts/verify.mjs`** (CI chạy `--ci`):
  - **Gate BẮT BUỘC (đỏ = exit 1, chặn PR/deploy)**: typecheck (`check` = tsc app+worker) · build (`vite build`) · secret-scan · dep-audit **CRITICAL** · **test (nếu có script `test`)**.
  - **Chỉ WARN**: lint · thiếu test · audit HIGH (so `pkg.verify.auditBaselineHigh`) · git chưa init.
  - secret-scan: kiểm `.gitignore` chặn `.env*`/`.dev.vars`, quét `git ls-files` tìm file secret bị track, regex quét code/config tìm token thật (CF `v1.0-…`, GitHub, AWS, JWT, Resend, connection string). Thoát false-positive: `pkg.verify.secretAllow: [path]`.

## Deploy & vận hành
- **Luồng (không nhảy bước — `RELEASE_AND_OPS.md §2`)**: nhánh → PR → CI xanh → squash-merge → tag → **deploy staging** → smoke (login + luồng chính + `GET /api/health==200`) → **deploy production** (env Required reviewers) → smoke lại.
- **`templates/deploy.yml`** = `workflow_dispatch` tay (chọn staging/production). Ủy quyền cho npm script của app (KHÔNG hardcode binding/`--env`): chạy gate `verify --ci` → nếu prod thì `db:backup:remote` (warn nếu thiếu) → `db:migrate:remote` (bỏ qua nếu vắng, fail cứng nếu lỗi) → `npm run deploy:${env}` → curl `${vars.DEPLOY_URL}/api/health`.
- **Script app**: `deploy:staging="vite build && wrangler deploy -c wrangler.staging.toml"`, `deploy:production="… -c wrangler.toml"`, `db:migrate:remote`, `db:backup:remote="wrangler d1 export <slug>-customer --remote --output backup-customer.sql"`.
- **Rollback**: code = `npx wrangler rollback` (hoặc checkout tag cũ + redeploy); data = **D1 Time Travel** `wrangler d1 time-travel restore <db> --timestamp <ISO>` (~30 ngày, KHÔNG thay backup). Migration: chỉ thêm (additive), breaking thì làm 2 bước.
- **Monitoring**: `npx wrangler tail`, analytics Workers/D1, `/api/health`, rà audit log, CF Notifications khi 5xx.
- **Backup gate**: app lưu dữ liệu khách PHẢI có `db:backup:remote` chạy được trước prod; nên Cron export D1→R2 định kỳ (key có timestamp).

## ⚠️ Bẫy đã xác minh
- **CanHoDichVu đã mất** nhưng `RELEASE_AND_OPS §1/§5` và `SPEC…§2` vẫn gọi nó là khuôn chuẩn → dùng **KeToan**.
- **`docs/architecture.md` lỗi thời** (Netlify, `apps/*`, "R2 chưa bật") — bỏ qua, tin `RELEASE_AND_OPS.md` + KeToan.
- **Tên CI check**: branch protection require **`verify`** (tên JOB), KHÔNG phải `ci` (tên workflow) — dù CONTRIBUTING.md §3 + activate-gates bảo `ci`. Tin comment trong `ci.yml`.
- **`wrangler.staging.toml` còn `database_id="REPLACE_ME"`** (vd KeToan) → staging chưa nối DB, deploy staging vô nghĩa cho tới khi tạo DB staging.
- **Migration không idempotent**: app xâu chuỗi `wrangler d1 execute --file=` tay (KeToan 13 migration customer 0001–0013 nhưng `db:migrate:remote` chỉ tới 0008 → drift). `RELEASE_AND_OPS §1` có nhắc chuyển sang `wrangler d1 migrations` nhưng chưa làm.

## Nguồn thẩm quyền
- `C:\AppWeb\docs\RELEASE_AND_OPS.md` — env model, luồng release, rollback, backup, monitoring (doc ops chuẩn nhất).
- `C:\AppWeb\docs\SPEC_NEN_TANG_APPWEB_TEMPLATE.md` — stack + backend/deploy chốt (chỉ ghi chú đầu file + hộp §2 là hiện hành).
- `C:\AppWeb\CONTRIBUTING.md` — git/PR/branch-protection, bootstrap gate.
- `C:\AppWeb\templates\{scaffold,activate-gates,verify}.mjs` + `{ci,deploy}.yml` + `gitignore.template` — code gate/scaffold thật.
- App thật: `C:\AppWeb\KeToan\` (wrangler.toml/staging, package.json scripts, src/worker/index.ts) — QuanLyLuuTru cùng layout.
