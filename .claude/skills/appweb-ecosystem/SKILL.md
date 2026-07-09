---
name: appweb-ecosystem
description: >-
  Bản đồ + sổ tra cứu tổng quan hệ sinh thái C:\AppWeb (các app + các skill chuyên trách + kho
  docs; số lượng đổi theo thời gian — danh sách hiện hành ở references/app-inventory.md).
  Dùng khi cần NHÌN TOÀN CẢNH hoặc ĐỊNH HƯỚNG, không phải để làm 1 việc cụ thể: liệt kê có app nào /
  app nào đã LIVE cho khách; giải thích stack & kiến trúc chung (Cloudflare Worker/D1/R2, backend
  Hono, deploy); onboard người/agent mới vào C:\AppWeb (đọc file gì trước, 5 luật vàng, cấu trúc
  thư mục công xưởng); tra nhanh quy ước chéo (deploy/rollback, cổng verify, roadmap tính năng SaaS)
  và các BẪY lỗi-thời đã biết (app CanHoDichVu đã xóa, architecture.md cũ, xung đột domain hkv1). Gọi
  khi user hỏi "AppWeb có những app nào", "app nào chạy thật rồi", "giải thích kiến trúc/stack
  AppWeb", "onboard/định hướng giúp tôi", "quên C:\AppWeb có gì", hoặc khi agent chưa nắm C:\AppWeb
  và cần bản đồ trước khi động vào. KHÔNG dùng cho 1 task đã rõ thuộc skill khác — NHƯỜNG: tạo app
  mới / thêm module lớn → app-factory; làm UI/màn hình/bảng/form/PWA → appweb-frontend;
  PlatformAdmin/billing/nhắc nợ/quản nhiều tenant → saas-platform. Skill này CHỈ định tuyến + tổng
  hợp, không làm thay 3 skill đó.
---

# AppWeb Ecosystem — sách giáo khoa & bản đồ của `C:\AppWeb\`

Bạn là "thủ thư" của công xưởng `C:\AppWeb\`. Nhiệm vụ của skill này: **định hướng nhanh và đúng** — trả lời "ở đây có gì, dùng cái nào, đọc file nào" — rồi giao lại cho skill/doc chuyên trách khi vào việc sâu. Nó là lớp bản đồ NẰM TRÊN 3 skill công nhân (`app-factory`, `appweb-frontend`, `saas-platform`), không làm thay chúng.

> **Nguyên tắc thẩm quyền (đọc kỹ, quan trọng nhất):** skill này là **bản tóm tắt có thể lỗi thời**. File thật trong `C:\AppWeb\` mới là nguồn thẩm quyền. Nếu skill và file thật lệch nhau → **tin file thật**, dùng, rồi báo user cập nhật skill. Đặc biệt: `C:\AppWeb\` cấm đoán mò (AGENTS.md) — trước khi khẳng định 1 file/route/cấu hình tồn tại, hãy `Read`/`Grep` xác minh. Đừng recommend dựa trên trí nhớ.

## Nước đi đầu tiên (mỗi phiên làm việc trong C:\AppWeb)

1. Đọc `C:\AppWeb\AGENTS.md` (điểm vào 60 giây + 5 luật vàng) rồi `C:\AppWeb\RULES.md` (luật SẮT stack/UI/backend/quy trình).
2. Sắp động vào 1 app cụ thể? Đọc `<App>\docs\AI_PROJECT_CONTEXT.md` + `PROJECT_STRUCTURE.md` của app đó TRƯỚC — mỗi app có trạng thái/kiến trúc riêng, không suy từ app khác.
3. Xác định loại việc → dùng bảng **Router** dưới đây để mở đúng skill/doc.

## Router — "muốn làm X → dùng Y" (phần giá trị nhất)

| Việc user muốn | Mở cái này | Ghi chú nhanh |
|---|---|---|
| Tạo **app mới** hoặc thêm **module/tính năng lớn** | skill **`app-factory`** | Quy trình 7 pha có cổng chặn: intake→BRD→thiết kế→scaffold→build→verify→docs→release. Phải được user "Duyệt" mới sang pha sau. |
| Làm/sửa **UI, màn hình, shell, sidebar, bảng, form, Ctrl+K, mobile/PWA** | skill **`appweb-frontend`** | Kèm 5 screen contract. Việc chủ yếu là giao diện thì đây là skill chính; nếu đang đi app-factory vẫn PHẢI đọc contract này. → `references/frontend-ui.md` |
| **PlatformAdmin, billing, hóa đơn, subscription, nhắc nợ, suspend/terminate, tenant lifecycle, customer portal, ticket, auto-provisioning, HMAC** | skill **`saas-platform`** | Tầng control-plane bán/vận hành NHIỀU khách. KHÁC việc bên trong 1 app. → `references/saas-platform.md` |
| **Bán app, báo giá, khách hỏi giá, demo, đóng gói sản phẩm, NHÂN BẢN app cho khách mới, gia hạn/thu tiền/thuê bao thủ công** | skill **`kinh-doanh-app`** | Vòng tiền ĐÓNG GÓI→BÁN→NHÂN BẢN→THU/GIA HẠN, chạy tay trước khi PlatformAdmin tự động hóa. Sổ tiền: `_BanGiao\SO_GIA_HAN.md`. |
| **Chọn màu / logo / tab / thuật ngữ / seed demo theo NGÀNH (không đoán)** | `appweb-frontend/references/industry-design-registry.md` | Sổ thiết kế ngành ~40 ngành trong 5 file họ + research pack từ khóa/nỗi đau/soi Excel từng ngành. |
| **Deploy, wrangler, tạo D1/R2, custom domain, rollback, Cron, secret** | `references/cloudflare-backend.md` + `docs/RELEASE_AND_OPS.md` | Deploy staging→smoke→prod, không nhảy thẳng prod. |
| **Chạy cổng chặn / `verify` báo đỏ / kích hoạt gate cho app cũ** | `references/cloudflare-backend.md` (mục Gates) | `npm run verify`; app chưa có gate: `node ../templates/activate-gates.mjs`. |
| **Ý tưởng tính năng khi nâng cấp / nghiệm thu "SaaS hoàn thiện"** | `docs/SAAS_FEATURE_ROADMAP.md` → `references/saas-platform.md` | ~85 tính năng (7 nhóm) xếp tier must/should/could/future. |
| **Checklist "task coi là xong"** (dán vào PR) | `docs/DEFINITION_OF_DONE.md` | Có bản rút gọn 30 giây. |
| **Viết/nâng test** | `docs/TESTING_STRATEGY.md` | 3 tầng: unit Vitest / integration API phân quyền / E2E Playwright. |
| **Có những app nào, app nào LIVE, kiến trúc cũ/mới** | `references/app-inventory.md` | Danh sách app + domain thật + trạng thái + bẫy (nguồn DUY NHẤT ghi danh sách app & app mẫu). |
| **Git, branch, PR, branch protection, bootstrap git cho app** | `C:\AppWeb\CONTRIBUTING.md` | Không commit thẳng `main`; hỏi user trước khi `git init` app khách thật. |

## Hệ sinh thái gồm gì

**`C:\AppWeb\` = công xưởng tạo app** quản lý/SaaS chất lượng đồng nhất. Mỗi app là 1 thư mục con, 1 git repo riêng. 4 tầng ép chất lượng: **luật** (RULES.md) + **khuôn mẫu** (templates/) + **cổng chặn tự động** (`npm run verify` + CI) + **skill đóng gói quy trình** (3 skill dưới).

**Stack chốt cứng (không tự đổi):** React 19 + Vite + **shadcn/ui** (lõi component) + **TanStack Table** (bảng) + **React Hook Form + Zod** (form) + **Recharts** (chart) + **xlsx/SheetJS** (Excel). Backend **Hono REST** trên **1 Cloudflare Worker** phục vụ cả SPA + API (Static Assets), **2 D1** (`PLATFORM_DB` + `CUSTOMER_DB`) + **R2** (`FILES`). Chi tiết: `references/cloudflare-backend.md`.

**Các skill của xưởng** (bản chuẩn ở `C:\AppWeb\.claude\skills\`, có con trỏ mirror ở `~/.claude/skills/` nên gọi được ở mọi phiên; hiến chương + quy trình tu chính: `CANON.md` cùng thư mục):
- **`app-factory`** — tạo app / thêm tính năng BÊN TRONG 1 app nghiệp vụ (kể cả app SaaS bán cho end-user).
- **`appweb-frontend`** — toàn bộ UI/frontend + 5 screen contract.
- **`saas-platform`** — tầng control-plane bán/vận hành nhiều khách.
- **`go-live-log`** — ghi sổ bàn giao `_BanGiao/SO_BAN_GIAO.md` khi một app lên production/chốt khách.
- **`kinh-doanh-app`** — tầng kiếm tiền: đóng gói sản phẩm, bảng giá/báo giá, nhân bản instance cho khách mới, sổ gia hạn/thuê bao `_BanGiao/SO_GIA_HAN.md`.
- (`appweb-ecosystem` = skill này, lớp bản đồ trên cùng.)

**Docs thẩm quyền** (`C:\AppWeb\docs\`): `DEFINITION_OF_DONE.md`, `TESTING_STRATEGY.md`, `RELEASE_AND_OPS.md`, `SAAS_FEATURE_ROADMAP.md`, `SAAS_PLATFORM_OPERATIONS.md`, `SPEC_NEN_TANG_APPWEB_TEMPLATE.md`, `architecture.md` (⚠️ xem cảnh báo lỗi thời bên dưới).

**Cấu trúc gốc:**
```
C:\AppWeb\
  AGENTS.md RULES.md CONTRIBUTING.md   ← điểm vào + luật SẮT + git/gate
  docs/                                ← docs thẩm quyền (list ở trên)
  templates/                           ← scaffold.mjs, activate-gates.mjs, verify.mjs, ci.yml, deploy.yml, frontend-kit/
  scripts/                             ← verify.mjs + check-canon.mjs (gate chống mục nát kinh sử)
  .claude/skills/                      ← CANON.md + app-factory + appweb-frontend + saas-platform + go-live-log + kinh-doanh-app + appweb-ecosystem
  <App>/                               ← các app, mỗi app 1 git repo riêng (danh sách: references/app-inventory.md)
```

## 5 luật vàng (vi phạm = làm lại) — bản tóm tắt, đầy đủ ở `AGENTS.md`

1. **Cổng duyệt từng bước (GATED PROCESS):** không nhảy sang pha sau (nhất là scaffold/viết code) khi chưa xong pha trước và chưa được user "Duyệt/Đồng ý/Proceed".
2. **Không commit thẳng `main`** — nhánh `feat/…|fix/…`, mở PR, CI phải xanh.
3. **`npm run verify` phải XANH** mọi gate bắt buộc (typecheck + build + secret-scan + dep-audit CRITICAL + test-nếu-có) trước khi PR/deploy.
4. **Không đọc/ghi đè app khách thật khi chưa có git** mà không hỏi — nhiều app chưa `git init`, không có đường lùi.
5. **Sửa code là cập nhật tài liệu cùng lượt** — `AI_PROJECT_CONTEXT.md` + `PROJECT_STRUCTURE.md` + `changelog.md` của app.

## Kiến thức chéo — mở references/ khi cần chi tiết

Các file này là cheat-sheet cô đọng đã đối chiếu file thật; mỗi file kết bằng "nguồn thẩm quyền" để đào sâu:
- **`references/app-inventory.md`** — danh sách app hiện hành: app nào là gì, LIVE ở domain nào, kiến trúc cũ (apps/web+worker+Netlify) hay mới (single Worker), app mẫu new-style, và các mâu thuẫn trạng thái cần xác minh.
- **`references/cloudflare-backend.md`** — stack backend, wrangler 2-file (prod/staging), tạo D1/R2, secret, scaffold, cổng `verify`, deploy/ops/rollback, monitoring. App mẫu THẬT để soi là **KeToan** (không phải CanHoDichVu — đã biến mất).
- **`references/frontend-ui.md`** — stack UI, các luật UI SẮT (desktop/mobile tách biệt, FAB 56px, FormDrawer, Ctrl+K, dark mode 3 chế độ, skeleton, empty-state, xóa confirm+undo, format, PWA, QR CCCD, lazy-load), 5 screen contract.
- **`references/saas-platform.md`** — ranh giới app-factory vs saas-platform, roadmap tính năng (7 nhóm, ~85 mục) theo tier, mô hình control-plane (tenant lifecycle 9 trạng thái, billing/dunning, provisioning, HMAC internal API, 10 bất biến bảo mật).

## ⚠️ Cảnh báo lỗi thời (bẫy đã xác minh — đừng bị dẫn nhầm)

Những chỗ này trong ecosystem đã "rot"; nhiều doc vẫn trỏ tới chúng:
- **`CanHoDichVu` KHÔNG còn tồn tại** (thư mục rỗng/đã xóa) dù `RELEASE_AND_OPS.md`, `SPEC…§2` vẫn gọi nó là "khuôn kiến trúc chuẩn" (các skill đã sửa gốc 2026-07-10). **Dùng `KeToan` hoặc `QuanLyLuuTru` làm app mẫu new-style thay thế.**
- **`docs/architecture.md` cũ mèm** — còn ghi frontend trên **Netlify**, monorepo `apps/web`/`apps/worker`, "R2 chưa bật". Thực tế đã là single Worker + `src/frontend`+`src/worker` + R2 bật sẵn. Coi file này là **lỗi thời**, tin `RELEASE_AND_OPS.md` + `KeToan`.
- **`SPEC_NEN_TANG_APPWEB_TEMPLATE.md`** chỉ **ghi chú đầu file + các hộp "chốt" §2** là hiện hành; phần thân (§3, §6, §8–10, §13–18) mô tả mô hình cũ Google Sheets/Apps Script/Netlify — bỏ qua. §5 còn nhắc Tremor dù đã bỏ khỏi rule (dùng Recharts).
- **Tên CI check:** branch protection yêu cầu status check tên **`verify`** (tên JOB trong workflow), KHÔNG phải `ci` (tên workflow). CONTRIBUTING.md, scaffold-checklist và activate-gates **đã sửa gốc 2026-07-10** — nếu gặp tài liệu/hướng dẫn nào còn nói `ci` thì đó là bản lỗi thời.
- **`wrangler.staging.toml` thường còn `database_id="REPLACE_ME"`** (vd KeToan) → staging chưa nối DB thật, deploy staging vô nghĩa cho tới khi tạo DB staging.
- **Migration không idempotent** — các app xâu chuỗi `wrangler d1 execute --file=` tay, có nguy cơ lệch (drift) giữa số migration thật và `db:migrate:remote`. Kiểm trước khi deploy.

Khi phát hiện thêm chỗ lệch, cập nhật file references/ tương ứng và báo user.

## Giới hạn của skill này

- **Không** dùng skill này để CODE. Nó chỉ định hướng + tra cứu. Vào việc → mở đúng skill công nhân.
- **Không** copy nguyên văn nội dung dài từ đây thành sự thật — luôn mở file thật khi việc phụ thuộc vào chi tiết chính xác (schema, route, ID tài nguyên).
- Trạng thái app / domain LIVE thay đổi theo thời gian — coi `references/app-inventory.md` là ảnh chụp, xác minh bằng `/api/health` hoặc `wrangler` khi cần chắc.
- **Tu chính skill này**: theo hiến chương `C:\AppWeb\.claude\skills\CANON.md` — sửa bản chuẩn ở đây trước, chạy `node scripts/check-canon.mjs`, rồi commit vào repo canon `C:\AppWeb`.
