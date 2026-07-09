# CONTRIBUTING — Git workflow + cổng chặn cho app trong `C:\AppWeb\`

> Mục tiêu: biến luật (RULES.md) thành **cổng chặn tự động** — không ai (kể cả AI) merge/deploy được code chưa qua kiểm.

## 1. Repo & nhánh

- **Mỗi app = 1 git repo riêng** (`C:\AppWeb\<App>\`). Nhánh mặc định `main` — LUÔN deploy được, KHÔNG commit thẳng.
- Nhánh làm việc đặt tên theo loại: `feat/<mô-tả-ngắn>`, `fix/<...>`, `chore/<...>`, `docs/<...>`, `refactor/<...>`, `test/<...>`.
  ```bash
  git switch -c feat/quet-cccd
  ```
- 1 nhánh = 1 việc rõ ràng. Xong thì mở PR vào `main`, không gộp nhiều việc rời rạc.

## 2. Commit — Conventional Commits

`<loại>: <mô tả ngắn tiếng Việt>` — loại: `feat` `fix` `chore` `docs` `refactor` `test` `perf` `build`.
```
feat: quét QR CCCD tự điền form báo người đến
fix: FAB bottom nav lệch tâm khi số tab 2 bên khác nhau
```
- Commit nhỏ, mỗi commit build được. AI commit kết thúc bằng trailer `Co-Authored-By: Claude ...` (theo cấu hình Claude Code).
- **KHÔNG** `--no-verify`, KHÔNG bỏ qua hook.

## 3. Pull Request — CI là cổng cứng

- Mở PR vào `main`. Mô tả PR dán **Definition of Done** (`docs/DEFINITION_OF_DONE.md`) và tick từng mục.
- **CI (`.github/workflows/ci.yml`) phải XANH mới merge.** Bật Branch protection cho `main`: *Settings → Branches → Require status checks → `verify`* (tên JOB trong ci.yml, KHÔNG phải tên workflow `ci`) + *Require a pull request before merging*.
- Solo/ít người: vẫn mở PR (tự review theo DoD) — PR + CI là bản ghi "đã kiểm", không phải thủ tục thừa. Merge kiểu **squash** để `main` gọn.
- Sửa theo review → push tiếp lên nhánh, CI chạy lại. Chỉ merge khi xanh.

## 4. Cổng chặn cục bộ — chạy TRƯỚC khi push

```bash
npm run verify     # = node scripts/verify.mjs : typecheck + build + secret-scan + dep-audit + test
```
- Gate **bắt buộc** (fail = chặn): typecheck, build, secret-scan, dep-audit CRITICAL.
- Gate **cần chú ý** (warn, không chặn nhưng phải xử lý dần): lint, test, HIGH audit, git chưa init.
- CI chạy CHÍNH script này (`--ci`) → "xanh local = xanh CI", không bất ngờ trên PR.

## 5. Kích hoạt cổng chặn cho 1 app (bootstrap 1 lần)

**Cách nhanh (1 lệnh, idempotent):**
```bash
cd C:\AppWeb\<App>
node ../templates/activate-gates.mjs      # copy verify.mjs→scripts/, thêm script "verify",
                                           # đảm bảo .gitignore chặn secret, thêm .github/workflows/
npm run verify                             # sửa tới khi xanh gate bắt buộc
```
Script **không** tự `git init`/commit (in ra bước git để người quyết). Chạy lại an toàn; `--force` để ghi đè file đã có.

**Cách thủ công (khi cần hiểu/điều chỉnh từng bước):** App chưa có git/CI (vd QuanLyNhaTro, CanHoDichVu) — làm 1 lần, **xác nhận với chủ dự án trước khi git init app khách thật**:
```bash
cd C:\AppWeb\<App>

# 1) verify runner
cp ../templates/verify.mjs scripts/verify.mjs
#    thêm vào package.json: "scripts": { "verify": "node scripts/verify.mjs" }

# 2) gitignore (BẮT BUỘC trước khi git add — chặn .env.local/.dev.vars)
cp ../templates/gitignore.template .gitignore

# 3) CI/deploy
mkdir -p .github/workflows
cp ../templates/ci.yml .github/workflows/ci.yml
cp ../templates/deploy.yml .github/workflows/deploy.yml

# 4) git
git init -b main
git add -A
git status               # KIỂM TRA .env.local / .dev.vars KHÔNG có trong danh sách
git commit -m "chore: khởi tạo git + cổng chặn CI/verify"

# 5) chạy thử cổng
npm run verify
```
- Sau đó tạo repo trên GitHub, `git remote add origin ...`, `git push -u origin main`, bật Branch protection.
- Cloudflare deploy cần secret `CLOUDFLARE_API_TOKEN` (Settings → Secrets) + **Worker staging riêng** qua `wrangler.staging.toml` (database_id riêng), KHÔNG dùng `[env.*]` — mô hình single-tenant 2-DB (`PLATFORM_DB`+`CUSTOMER_DB`). Chi tiết `docs/RELEASE_AND_OPS.md`.

## 6. Secret không bao giờ vào git

- `.env.local`, `.dev.vars` (app mới: gốc app `<app>/.dev.vars`; app cũ monorepo: `apps/worker/.dev.vars`), `CLOUDFLARE_API_TOKEN`, `PASSWORD_SALT`, `RESEND_API_KEY`, `OWNER_INITIAL_PASSWORD`… → chỉ ở local + GitHub/Cloudflare Secrets. `secret-scan` trong verify chặn nếu lọt (kiểm `.gitignore` đã chặn `.env*`/`.dev.vars` + quét token thật trong file code).
- **Gỡ false-positive:** nếu verify báo nhầm 1 file (vd hằng dài trong doc/seed), thêm đường dẫn file đó vào `package.json` → `"verify": { "secretAllow": ["<đường-dẫn>"] }` (đừng tắt cả gate).
- Đã lỡ commit secret → coi như **lộ**: rotate ngay (đổi token/salt), rồi mới xử lý lịch sử git.
