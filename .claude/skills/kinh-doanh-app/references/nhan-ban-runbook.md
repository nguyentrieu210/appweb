# Runbook NHÂN BẢN app cho khách mới (clone instance)

> Dùng ở Mảng C của skill `kinh-doanh-app`. Mô hình: **mỗi khách 1 instance riêng**
> (Worker + 2 D1 + R2 + domain + secrets riêng) — đúng RULES.md, KHÔNG multi-tenant chung DB.
> Điều kiện vào runbook: app đã ĐÓNG GÓI (Mảng A) + khách đã ký/cọc (Mảng B).
> KHÔNG viết tính năng mới trong lúc nhân bản — tùy chỉnh là hợp đồng riêng, làm sau qua `app-factory`.

Quy ước đặt tên xuyên suốt (chọn `<khach>` = slug kebab ngắn không dấu, vd `baoluan`, `ngocanh2`):

| Tài nguyên | Tên |
|---|---|
| File cấu hình | `wrangler.<khach>.toml` (copy từ `wrangler.toml`, sửa 4 chỗ dưới) |
| Worker | `<app-slug>-<khach>` (vd `gym-anbinh`) |
| D1 | `<app-slug>-<khach>-platform` + `<app-slug>-<khach>-customer` |
| R2 | `<app-slug>-<khach>-files` |
| Domain | `<khach>.gpcds.site` (zone `gpcds.site`, `custom_domain = true`) hoặc domain riêng của khách |

## Bước 0 — "Nhân bản hóa" app (làm MỘT LẦN cho mỗi app sản phẩm, không phải mỗi khách)

Nhiều app hiện hardcode tên DB trong scripts (`package.json` → `db:migrate:remote` gọi
`wrangler d1 execute <tên-db-cứng> ...`, có app xâu chuỗi 30+ file migration — xem KeToan).
Trước khách-thứ-hai đầu tiên, làm cho app **nhận tham số khách**:

- [ ] Viết `scripts/migrate-all.mjs` (node, không dependency): nhận `--db-platform <tên> --db-customer <tên> [--remote]`,
      tự liệt kê `migrations/platform/*.sql` + `migrations/customer/*.sql` theo thứ tự số, gọi
      `wrangler d1 execute <tên> [--remote] --file=<file>` từng file. Idempotent-friendly: dừng và in rõ file lỗi.
- [ ] Thêm script `package.json`: `"deploy:khach": "vite build && wrangler deploy -c wrangler.$KHACH.toml"` hoặc hướng dẫn gọi tay `wrangler deploy -c wrangler.<khach>.toml`.
- [ ] Kiểm `src/` KHÔNG hardcode domain/tên khách đầu tiên (grep domain cũ trong `src/` — brand/tên hiển thị phải lấy từ `[vars]` hoặc bảng settings).
- [ ] Seed owner: xác định cơ chế của app (route `/api/setup` + `SETUP_TOKEN`, hay file `migrations/.../seed.sql`) — ghi rõ vào phần "riêng của app" cuối file này.
- [ ] Chạy thử toàn bộ runbook này 1 lần vào instance nháp (`<app>-demo`) — đo giờ công thật, ghi lại.

## Bước 1 — Tạo tài nguyên Cloudflare cho khách

```bash
cd C:\AppWeb\<App>
wrangler d1 create <app-slug>-<khach>-platform      # lấy database_id
wrangler d1 create <app-slug>-<khach>-customer      # lấy database_id
wrangler r2 bucket create <app-slug>-<khach>-files
```

## Bước 2 — File cấu hình riêng của khách

- [ ] `cp wrangler.toml wrangler.<khach>.toml` rồi sửa đúng 4 nhóm: `name` (worker), 2 khối `[[d1_databases]]`
      (database_name + database_id mới), `[[r2_buckets]]` (bucket_name mới), `[routes]`/`custom_domain`
      (domain khách). GIỮ nguyên binding (`PLATFORM_DB`/`CUSTOMER_DB`/`FILES`/`ASSETS`) — code phụ thuộc binding.
- [ ] `[vars]`: đặt tên hiển thị/brand của khách nếu app đọc từ vars.
- [ ] KIỂM `.gitignore` của app đã chặn secret; `wrangler.<khach>.toml` (chứa database_id, không phải secret) commit được vào repo app.

## Bước 3 — Migrate + secrets + deploy

```bash
node scripts/migrate-all.mjs --db-platform <app-slug>-<khach>-platform --db-customer <app-slug>-<khach>-customer --remote
wrangler secret put PASSWORD_SALT -c wrangler.<khach>.toml      # sinh giá trị MỚI cho khách này, không dùng lại của khách khác
wrangler secret put SETUP_TOKEN  -c wrangler.<khach>.toml       # + các secret khác app cần (xem phần riêng của app)
vite build && wrangler deploy -c wrangler.<khach>.toml
```

- [ ] Secrets **riêng từng khách** — tuyệt đối không tái dùng salt/token giữa các instance.

## Bước 4 — Seed + bàn giao tài khoản

- [ ] Seed dữ liệu khởi tạo + tài khoản owner theo cơ chế của app (setup route/SQL).
- [ ] Đăng nhập owner → **đổi ngay mật khẩu khỏi giá trị mặc định**, kiểm UI đổi mật khẩu BẬT.
- [ ] Nhập cấu hình ngành cơ bản cùng khách (danh mục, chi nhánh, nhân viên đầu tiên) — đây là buổi đào tạo trong gói setup.

## Bước 5 — Cổng nghiệm thu (xong hết mới báo "đã triển khai")

- [ ] `GET https://<domain-khach>/api/health` → ok cả 2 DB + R2.
- [ ] Smoke luồng chính (tạo bản ghi lõi → thấy trên danh sách → sửa → in/xuất nếu có).
- [ ] Tài khoản quyền thấp bị chặn đúng ở cả UI **và** gọi thẳng API.
- [ ] Backup chạy được: `wrangler d1 export <app-slug>-<khach>-customer --remote --output backup-<khach>.sql` — lưu file đầu tiên.
- [ ] **Ghi sổ cùng lượt**: kích hoạt `go-live-log` (sổ kỹ thuật + key vào `_BanGiao\SO_BAN_GIAO.md`) + thêm dòng `_BanGiao\SO_GIA_HAN.md` (gói, giá, chu kỳ, ngày hết hạn).

## Bước 6 — Sau bàn giao 7 ngày

- [ ] Hỏi khách 1 lần: vướng gì không (giữ khách = giữ thuê bao).
- [ ] Kiểm log lỗi worker (`wrangler tail -c wrangler.<khach>.toml` vài phút giờ cao điểm).
- [ ] Chốt case study nếu khách đồng ý.

---

## Phần riêng từng app (điền dần khi đóng gói — mục nào chưa điền = app chưa qua Bước 0)

### <App> — (ảnh chụp YYYY-MM)
- Cơ chế seed owner: …
- Secrets bắt buộc: …
- Giờ công nhân bản đo thật: … giờ
- Gotcha riêng: …
