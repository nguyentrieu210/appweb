# Inventory app trong `C:\AppWeb\`

> _Cập nhật lần cuối: 2026-07-10._ Đây là **nơi DUY NHẤT** ghi danh sách app + app mẫu — các skill/doc khác chỉ trỏ về đây, không tự liệt kê. **Luật kiểm kê: MỌI thư mục app trong `C:\AppWeb\` phải có 1 dòng ở bảng dưới** (kể cả app rỗng/chưa rõ — ghi rõ là chưa rõ); tạo app mới hoặc xóa app = cập nhật bảng này cùng lượt.
>
> Ảnh chụp trạng thái (đối chiếu `<App>/docs/AI_PROJECT_CONTEXT.md` + wrangler.toml). Trạng thái LIVE/đang-build đổi theo thời gian — **xác minh bằng `GET <domain>/api/health` hoặc `wrangler deployments list` khi cần chắc.** Kiến trúc: **new** = single Worker + `src/frontend`+`src/worker` + `wrangler.toml`; **old** = monorepo `apps/web`+`apps/worker` (+ Netlify/Pages).

| App | Là gì | Trạng thái | Kiến trúc |
|---|---|---|---|
| **CSDB** | Quản lý địa bàn cho **công an**: cư dân, hộ, đối tượng, cơ sở KD, người nước ngoài, sinh biểu mẫu | **LIVE — hkv.gpcds.site** (khách thật) | old (apps/web+worker); chạy Cloudflare Pages `csdb-app` + Worker `csdb-worker`, KHÔNG phải Netlify. `demo.gpcds.site` mới là Netlify cũ |
| **QuanLyLuuTru** | App **công an khu vực**: thông báo lưu trú (<30 ngày), đăng ký tạm trú (≥30 ngày), xóa dân cư; chủ trọ chỉ báo đến/đi | **LIVE — hkv1.gpcds.site** (khách thật, theo memory); doc repo (cũ hơn) còn ghi PHA 6/7 chờ deploy → **xác minh** | new (worker `quan-ly-luu-tru-prod`); clone từ SpaGo, audit bất biến + hash chain, 3 role owner\|congan\|landlord |
| **KeToan** | Phần mềm **kế toán DN Việt** (TT99/2025) nhân bản UX MISA AMIS, đa pháp nhân, kế toán kép, tiền INTEGER VND | **Nhiều khả năng LIVE `ketoan.gpcds.site`** — wrangler.toml provisioned đầy đủ (D1 id thật, APP_VERSION `0.14.0`, cron `0 17 * * *` chạy) + memory xác nhận LIVE. `docs/AI_PROJECT_CONTEXT.md` (0.2.0, 2026-07-08) còn ghi "SPEC-COMPLETE chờ deploy" = **doc lỗi thời**; xác minh `/api/health` nếu cần chắc | new; `ketoan.gpcds.site custom_domain=true`. **App mẫu new-style tốt nhất để soi code** |
| **QuanLyKho** | Quản lý **kho** Nhập-Xuất-Tồn đa kho SME (18 màn) | **ĐÃ GỠ SÓNG 2026-07-10** theo lệnh user ("live là sai, xóa app hiện tại"): worker `quan-ly-kho-prod` deleted, ẩn khỏi catalog kairo.vn; backup D1 `_BanGiao/backup-quanlykho-20260710-0828/`; source + D1 + R2 còn giữ (xóa vĩnh viễn cần user xác nhận thêm) | new; nghiệp vụ kho vận chuyển vào app KinhDoanh (roadmap #5) |
| **QuanLyGym** | Quản lý **1 phòng gym** single-tenant: NV/PT/lễ tân, gói tập, booking PT, thanh toán/công nợ, hoa hồng; member/PT portal | **LIVE — gym.gpcds.site** | new (`gym-prod`); deploy prod 2026-07-05. Nợ: chưa git init, chưa test/lint, owner còn `smoketest_owner`. Nền copy CanHoDichVu (nay đã mất) |
| **SpaGo** | Sàn **spa/làm đẹp on-demand tại nhà** kiểu Grab: 5 actor, dispatch, lương bậc thang, combo/thẻ tiền/membership, hoa hồng CTV, đánh giá 2 chiều | **LIVE — spa.gpcds.site** | new (`spago-prod`) + **Durable Object `BookingLock`** chống double-booking. 3 shell (Customer/Provider/Admin) + landing + AI Assistant (Workers AI). Verify PASS, 4 WARN |
| **3B** | Quản lý **nhà trọ** chuyên nghiệp: cổng khách thuê, ghi điện nước, tự lập hóa đơn, báo sự cố (landlord/tenant) | **LIVE — 3b.gpcds.site** | new (`app-3b`); MVP v0.1.0, JWT+SHA-256, mobile BottomNav+FAB |
| **NgocAnh** | **Điểm danh QR chuỗi trung tâm thể thao** (khách thật): HV quét QR cửa tự check-in (chặn trùng 1 lượt/ngày/bộ môn), form tập thử, xếp hạng chuyên cần, adapter Zalo GMF/ZNS; owner tự thêm cơ sở/bộ môn/QR | **LIVE — ngocanh.gpcds.site** | new (`ngocanh-prod`); bổ sung kiểm kê 2026-07-10 |
| **GiaoViecPhongKham** | Giao việc **phòng khám thẩm mỹ Bảo Luân** (khách thật); mục tiêu nâng thành enterprise full nghiệp vụ PK (nhánh feat/enterprise-v2) | **LIVE — baoluan.gpcds.site** (xác minh `/api/health` OK 2026-07-10, v0.1.0) | new (`giao-viec-phong-kham-prod`, custom_domain). ⚠️ `docs/AI_PROJECT_CONTEXT.md` còn ghi "mới scaffold" = **doc lỗi thời**; bổ sung kiểm kê 2026-07-10 |
| **TuiLy** | Quản lý **quán cà phê/trà sữa**: POS + đặt online, menu/tồn kho nguyên liệu (trừ theo recipe), nhân sự/ca, khuyến mãi, khách thân thiết, báo cáo | **building** — MVP xong local, CHƯA deploy; đích `tuly.gpcds.site` | new (`tuily-prod`); D1 id thật đã điền, R2 `tuily-files`. Còn: db:migrate:remote + deploy + secrets + xác nhận zone (việc USER làm) |
| **DieuHanh** | App **điều hành nội bộ 1 công ty**: giao việc + thu chi/công nợ, 4 vai trò (không kế toán kép) | **scaffold-only** — code chưa build; nhưng `docs/BRD.md` + `TECHNICAL_DESIGN.md` đã có (BRD 360 xong, chờ Cổng 2). D1 chưa tạo (wrangler còn `REPLACE_ME`) | new (`dieu-hanh-prod`) |
| **BinhDoan** | "Bình Đoàn" — mục tiêu/nghiệp vụ **chưa viết** (Tổng quan trống) | **scaffold-only** — chưa build UI/route (nhưng node_modules đã cài + D1 đã tạo, wrangler có database_id thật) | new (`binh-doan-prod`) |
| **HKV** | "HKV" — mục tiêu **chưa viết** (Tổng quan trống) | **scaffold-only** | new (`hkv-prod`). ✅ ĐÃ SỬA 2026-07-09: từng copy trùng route `hkv1.gpcds.site` (domain của QuanLyLuuTru — khách công an thật); đã GỠ khỏi HKV/wrangler.toml để tránh deploy nhầm cướp domain khách. Khi HKV có mục đích thật phải đặt domain RIÊNG. (Khác `hkv.gpcds.site` = do CSDB phục vụ.) |
| **Tuii** | Không xác định | **rỗng hoàn toàn** — không docs/README/src/wrangler | unknown. Có thể placeholder/gõ nhầm (dễ lẫn Tuii ↔ TuiLy) |
| **PlatformAdmin** | **Control plane thương mại** của xưởng (tenant/billing/dunning/license, skill saas-platform): payOS chính + SePay đối soát, license Ed25519, HMAC per-tenant, pilot = KeToan (platform-kit đã nhúng, nhánh `feat/platform-kit`) | **STAGING LIVE** — `platform-admin-staging.trieu-nt93.workers.dev`, QA 33/33 trên staging (v0.3.1). PROD: Worker+D1+secrets đã tạo, **chờ dọn DNS tay** `admin.gpcds.site`+`id.gpcds.site` (409 — bản ghi cũ chiếm chỗ) | new (`platform-admin-prod`); Admin 13 màn + Portal 7 màn; nhánh `feat/platform-admin` |

## Ghi nhớ nhanh
- **App khách thật đang LIVE** (cẩn trọng tối đa, hỏi trước khi ghi đè): CSDB, QuanLyLuuTru, KeToan, NgocAnh, GiaoViecPhongKham (+ các app SaaS đã deploy: QuanLyKho, QuanLyGym, SpaGo, 3B).
- **App công an / dữ liệu cư dân** (bất biến "không xóa cứng", cấm terminate tự động): **CSDB, QuanLyLuuTru**.
- **App mẫu** (new-style, để tham chiếu code — mục này là nguồn DUY NHẤT, các skill trỏ về đây): **KeToan** (đầy đủ nhất; wrangler/gates chuẩn) hoặc QuanLyLuuTru/SpaGo (`crudFactory.ts`: `QuanLyLuuTru/src/worker/lib/crudFactory.ts`). **KHÔNG** dùng CanHoDichVu (đã mất).
- **Domain zone**: tất cả dưới `*.gpcds.site` (Cloudflare zone `gpcds.site`).
- Mỗi app 1 git repo riêng; nhiều app chưa `git init` → hỏi user trước khi làm việc phá hủy.

## Nguồn thẩm quyền
- `<App>/docs/AI_PROJECT_CONTEXT.md` + `<App>/docs/PROJECT_STRUCTURE.md` + `<App>/docs/changelog.md` — trạng thái/kiến trúc riêng từng app (đọc TRƯỚC khi động vào app đó).
- `<App>/wrangler.toml` — binding thật, worker name, custom domain, D1/R2 id.
- `GET <domain>/api/health` — xác minh app có thật đang chạy không.
