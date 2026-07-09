# Inventory 12 app trong `C:\AppWeb\`

> Ảnh chụp trạng thái (đối chiếu `<App>/docs/AI_PROJECT_CONTEXT.md` + wrangler.toml). Trạng thái LIVE/đang-build đổi theo thời gian — **xác minh bằng `GET <domain>/api/health` hoặc `wrangler deployments list` khi cần chắc.** Kiến trúc: **new** = single Worker + `src/frontend`+`src/worker` + `wrangler.toml`; **old** = monorepo `apps/web`+`apps/worker` (+ Netlify/Pages).

| App | Là gì | Trạng thái | Kiến trúc |
|---|---|---|---|
| **CSDB** | Quản lý địa bàn cho **công an**: cư dân, hộ, đối tượng, cơ sở KD, người nước ngoài, sinh biểu mẫu | **LIVE — hkv.gpcds.site** (khách thật) | old (apps/web+worker); chạy Cloudflare Pages `csdb-app` + Worker `csdb-worker`, KHÔNG phải Netlify. `demo.gpcds.site` mới là Netlify cũ |
| **QuanLyLuuTru** | App **công an khu vực**: thông báo lưu trú (<30 ngày), đăng ký tạm trú (≥30 ngày), xóa dân cư; chủ trọ chỉ báo đến/đi | **LIVE — hkv1.gpcds.site** (khách thật, theo memory); doc repo (cũ hơn) còn ghi PHA 6/7 chờ deploy → **xác minh** | new (worker `quan-ly-luu-tru-prod`); clone từ SpaGo, audit bất biến + hash chain, 3 role owner\|congan\|landlord |
| **KeToan** | Phần mềm **kế toán DN Việt** (TT99/2025) nhân bản UX MISA AMIS, đa pháp nhân, kế toán kép, tiền INTEGER VND | **Nhiều khả năng LIVE `ketoan.gpcds.site`** — wrangler.toml provisioned đầy đủ (D1 id thật, APP_VERSION `0.14.0`, cron `0 17 * * *` chạy) + memory xác nhận LIVE. `docs/AI_PROJECT_CONTEXT.md` (0.2.0, 2026-07-08) còn ghi "SPEC-COMPLETE chờ deploy" = **doc lỗi thời**; xác minh `/api/health` nếu cần chắc | new; `ketoan.gpcds.site custom_domain=true`. **App mẫu new-style tốt nhất để soi code** |
| **QuanLyKho** | Quản lý **kho** Nhập-Xuất-Tồn đa kho SME, giá vốn bình quân di động, sổ kho bất biến, in phiếu 01/02-VT, song ngữ Vi/En | **LIVE — kho.gpcds.site** | new (`quan-ly-kho-prod`); 18 màn. Nợ: trang Nhập liệu/báo cáo UI, PWA banner, Ctrl+K, test, ESLint; bundle ~565KB |
| **QuanLyGym** | Quản lý **1 phòng gym** single-tenant: NV/PT/lễ tân, gói tập, booking PT, thanh toán/công nợ, hoa hồng; member/PT portal | **LIVE — gym.gpcds.site** | new (`gym-prod`); deploy prod 2026-07-05. Nợ: chưa git init, chưa test/lint, owner còn `smoketest_owner`. Nền copy CanHoDichVu (nay đã mất) |
| **SpaGo** | Sàn **spa/làm đẹp on-demand tại nhà** kiểu Grab: 5 actor, dispatch, lương bậc thang, combo/thẻ tiền/membership, hoa hồng CTV, đánh giá 2 chiều | **LIVE — spa.gpcds.site** | new (`spago-prod`) + **Durable Object `BookingLock`** chống double-booking. 3 shell (Customer/Provider/Admin) + landing + AI Assistant (Workers AI). Verify PASS, 4 WARN |
| **3B** | Quản lý **nhà trọ** chuyên nghiệp: cổng khách thuê, ghi điện nước, tự lập hóa đơn, báo sự cố (landlord/tenant) | **LIVE — 3b.gpcds.site** | new (`app-3b`); MVP v0.1.0, JWT+SHA-256, mobile BottomNav+FAB |
| **TuiLy** | Quản lý **quán cà phê/trà sữa**: POS + đặt online, menu/tồn kho nguyên liệu (trừ theo recipe), nhân sự/ca, khuyến mãi, khách thân thiết, báo cáo | **building** — MVP xong local, CHƯA deploy; đích `tuly.gpcds.site` | new (`tuily-prod`); D1 id thật đã điền, R2 `tuily-files`. Còn: db:migrate:remote + deploy + secrets + xác nhận zone (việc USER làm) |
| **DieuHanh** | App **điều hành nội bộ 1 công ty**: giao việc + thu chi/công nợ, 4 vai trò (không kế toán kép) | **scaffold-only** — code chưa build; nhưng `docs/BRD.md` + `TECHNICAL_DESIGN.md` đã có (BRD 360 xong, chờ Cổng 2). D1 chưa tạo (wrangler còn `REPLACE_ME`) | new (`dieu-hanh-prod`) |
| **BinhDoan** | "Bình Đoàn" — mục tiêu/nghiệp vụ **chưa viết** (Tổng quan trống) | **scaffold-only** — chưa build UI/route (nhưng node_modules đã cài + D1 đã tạo, wrangler có database_id thật) | new (`binh-doan-prod`) |
| **HKV** | "HKV" — mục tiêu **chưa viết** (Tổng quan trống) | **scaffold-only** | new (`hkv-prod`). ✅ ĐÃ SỬA 2026-07-09: từng copy trùng route `hkv1.gpcds.site` (domain của QuanLyLuuTru — khách công an thật); đã GỠ khỏi HKV/wrangler.toml để tránh deploy nhầm cướp domain khách. Khi HKV có mục đích thật phải đặt domain RIÊNG. (Khác `hkv.gpcds.site` = do CSDB phục vụ.) |
| **Tuii** | Không xác định | **rỗng hoàn toàn** — không docs/README/src/wrangler | unknown. Có thể placeholder/gõ nhầm (dễ lẫn Tuii ↔ TuiLy) |

## Ghi nhớ nhanh
- **App khách thật đang LIVE** (cẩn trọng tối đa, hỏi trước khi ghi đè): CSDB, QuanLyLuuTru, KeToan (+ các app SaaS đã deploy: QuanLyKho, QuanLyGym, SpaGo, 3B).
- **App công an / dữ liệu cư dân** (bất biến "không xóa cứng", cấm terminate tự động): **CSDB, QuanLyLuuTru**.
- **App mẫu new-style để tham chiếu code**: **KeToan** (đầy đủ nhất) hoặc QuanLyLuuTru/SpaGo. **KHÔNG** dùng CanHoDichVu (đã mất).
- **Domain zone**: tất cả dưới `*.gpcds.site` (Cloudflare zone `gpcds.site`).
- Mỗi app 1 git repo riêng; nhiều app chưa `git init` → hỏi user trước khi làm việc phá hủy.

## Nguồn thẩm quyền
- `<App>/docs/AI_PROJECT_CONTEXT.md` + `<App>/docs/PROJECT_STRUCTURE.md` + `<App>/docs/changelog.md` — trạng thái/kiến trúc riêng từng app (đọc TRƯỚC khi động vào app đó).
- `<App>/wrangler.toml` — binding thật, worker name, custom domain, D1/R2 id.
- `GET <domain>/api/health` — xác minh app có thật đang chạy không.
