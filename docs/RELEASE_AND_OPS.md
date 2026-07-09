# Release & Vận hành — staging → production, rollback, monitoring, backup

> Biến "deploy bằng tay tùy hứng" thành quy trình lặp lại được, có đường lùi. Áp cho app deploy Cloudflare Worker (1 Worker serve cả SPA + API).

## 1. Mô hình môi trường — theo kiến trúc THẬT của app khách (single-tenant, không `[env.*]`)

Khuôn chuẩn (CanHoDichVu): **1 Worker / 1 khách**, serve cả SPA (`[assets]` binding `ASSETS`) + API, với **2 D1**: `PLATFORM_DB` (license/platform) + `CUSTOMER_DB` (dữ liệu nghiệp vụ) + R2 `FILES`. **KHÔNG dùng `[env.staging]/[env.production]` trong 1 wrangler.toml** (mỗi khách vốn đã là 1 instance riêng). Tách staging/prod bằng **file wrangler riêng + database_id riêng**, KHÔNG bằng `--env`:
```toml
# wrangler.toml (production) — mỗi khách 1 bộ id riêng
name = "khachA-prod"
main = "src/worker/index.ts"
[assets]
  directory = "./dist/frontend"; binding = "ASSETS"; not_found_handling = "single-page-application"
[[d1_databases]]
  binding = "PLATFORM_DB"; database_name = "khachA-platform"; database_id = "<id-thật>"
[[d1_databases]]
  binding = "CUSTOMER_DB"; database_name = "khachA-customer"; database_id = "<id-thật>"
[[r2_buckets]]
  binding = "FILES"; bucket_name = "khachA-files"
```
- **staging** = `wrangler.staging.toml` (Worker `khachA-staging` + 2 database_id staging).
- App khai script env trong `package.json` (deploy.yml gọi chúng, KHÔNG hardcode binding/env):
  ```json
  "deploy:staging":    "vite build && wrangler deploy -c wrangler.staging.toml",
  "deploy:production": "vite build && wrangler deploy -c wrangler.toml",
  "db:migrate:remote": "wrangler d1 execute khachA-platform --remote --file=./migrations/platform/0001_init.sql && wrangler d1 execute khachA-customer --remote --file=./migrations/customer/0001_init.sql",
  "db:backup:remote":  "wrangler d1 export khachA-customer --remote --output backup-customer.sql"
  ```
- Migration hiện tại dùng `wrangler d1 execute <db> --file=...` (xem `db:migrate` của CanHoDichVu). Muốn có bản-ghi-đã-áp (idempotent) thì nâng dần sang `wrangler d1 migrations` + `[[migrations]]` — nhưng phải chốt 1 cơ chế và ghi vào scaffold-checklist, đừng để doc tả một đằng app một nẻo.

## 2. Quy trình release (KHÔNG bỏ bước)
1. Nhánh → PR → **CI xanh** (branch protection `ci` BẮT BUỘC đã bật) → merge `main` (squash).
2. Cập nhật `changelog.md` (mục dưới) + gắn tag phiên bản: `git tag v1.2.0 && git push --tags`.
3. **Deploy staging trước:** Actions → `deploy` → `staging` (hoặc `npm run deploy:staging`).
4. **Smoke test staging:** đăng nhập + luồng chính + `GET /api/health` = 200. Có gì lạ → dừng, sửa, không lên prod.
5. **Deploy production:** Actions → `deploy` → `production` (bật *Required reviewers* cho environment production). Với app dữ liệu khách: workflow tự **backup TRƯỚC migration** (`db:backup:remote`).
6. Smoke test production ngay sau deploy.

## 3. Changelog & release note
- Mỗi app có `changelog.md`. Mỗi release 1 mục: phiên bản + ngày + các thay đổi (Thêm/Sửa/Xóa), câu chữ cho NGƯỜI DÙNG hiểu (khác commit kỹ thuật).
- Nội dung này cũng feed vào tính năng "Có gì mới" trong app (xem SAAS_FEATURE_ROADMAP.md).
```
## v1.2.0 — 2026-07-10
- Thêm: quét QR CCCD tự điền form.
- Sửa: nút Nhập ở thanh dưới bị lệch.
```

## 4. Rollback — luôn có đường lùi
- **Code Worker:** `npx wrangler rollback` (về deployment trước của Worker đó) HOẶC checkout tag cũ + `npm run deploy:production`.
- **Dữ liệu D1:** D1 có **Time Travel** — khôi phục từng DB về mốc trước sự cố: `npx wrangler d1 time-travel restore <database_name> --timestamp <ISO>` (dùng đúng tên DB thật, vd `khachA-customer`; `d1 time-travel info` để lấy mốc). Migration phá dữ liệu → dùng cái này. Lưu ý Time Travel chỉ ~30 ngày → KHÔNG thay backup export ngoài (mục 6).
- **Nguyên tắc migration an toàn:** chỉ THÊM (cột nullable/bảng mới), không xóa/đổi kiểu đột ngột; đổi lớn thì 2 bước (thêm mới → chuyển dữ liệu → bỏ cũ ở release sau).
- Ghi lại: mỗi lần rollback ghi 1 dòng vào `changelog.md` + lý do.

## 5. Monitoring sau deploy
- **Log trực tiếp:** `npx wrangler tail` khi nghi có lỗi (xem request lỗi real-time).
- **Cloudflare Dashboard:** Workers Analytics (số request, lỗi 5xx, CPU time), D1 metrics.
- **`/api/health` (BẮT BUỘC cho app mới):** endpoint nhẹ làm **`SELECT 1` trên PLATFORM_DB + CUSTOMER_DB + R2 head** — dùng cho smoke test + trang trạng thái. (App CanHoDichVu hiện chỉ trả `{status:"ready"}` — cần nâng lên kiểm DB/R2 thật để smoke có ý nghĩa. App cũ action-dispatch phải thêm health tương đương.)
- **Audit log:** rà `audit_logs`/`platform_audit_logs` định kỳ cho hành vi bất thường (login fail dồn dập, xóa hàng loạt, reset password tenant) — xem trang Nhật ký hoạt động (RULES.md).
- **Alert (should):** Cloudflare Notifications gửi email khi lỗi 5xx vượt ngưỡng; hoặc Cron `/api/health` ping.

## 6. Sao lưu dữ liệu — BẮT BUỘC (có cổng) cho app lưu dữ liệu khách/cư dân
- **Điều kiện trước khi deploy production:** app-có-dữ-liệu-khách PHẢI có script `db:backup:remote` + **đã test restore 1 lần** (backup không restore được = không có backup). deploy.yml tự chạy backup TRƯỚC migration khi `environment=production`. Đây là **checkbox bắt buộc trong DoD + scaffold-checklist**, không chỉ khuyến nghị.
- **Định kỳ:** Cron Trigger Worker export `CUSTOMER_DB` (+ `PLATFORM_DB`) ra R2 key có timestamp, giữ N bản gần nhất (SAAS_FEATURE_ROADMAP "Snapshot định kỳ").
- **Thủ công trước thay đổi lớn:** `npx wrangler d1 export <database_name> --remote --output backup-$(date +%F).sql`.

## 7. Gate bảo mật khi release
- `verify` đã chặn secret lọt + audit CRITICAL. Trước release lớn: rà lại `npm audit`, rotate secret nếu nghi lộ, kiểm `wrangler secret list` đúng Worker.
- Deploy/migration luôn gọi đúng script env của app (`deploy:staging`/`deploy:production`, `db:migrate:remote`) — KHÔNG gõ tay `wrangler ... --env` dễ nhầm.
