# Flow Checklists — checklist chi tiết theo loại việc (LUỒNG A–D)

> Dùng cùng `app-factory/SKILL.md`: SKILL.md định nghĩa PHA + cổng; file này là **checklist thi hành
> từng bước** theo loại việc. Xác định đúng luồng rồi đi đủ từng ô tick — chép luồng đã chọn vào
> bảng theo dõi pha (PHASE_TRACKER) ngay khi bắt đầu.

## Chọn luồng

| Loại việc | Luồng | Đi qua các PHA |
|---|---|---|
| Tạo app mới | **A** | 1→2→3→4→5→6→7 đầy đủ |
| Thêm tính năng lớn / module mới cho app có sẵn | **B** | 1→2→3→(4 nhánh)→5→6→7 |
| Tính năng nhỏ / sửa lỗi | **C** | rút gọn: định vị → sửa → verify → PR |
| Hotfix khẩn cấp production | **D** | rút gọn: định vị → sửa → verify → smoke → release |

## LUỒNG A: Tạo App Mới (New App)

1. **Intake (PHA 1)**:
   - [ ] Nghiên cứu web 5 lớp + khảo sát codebase + tra `app-inventory.md` (app tương tự đã có chưa — có khi việc đúng là nhân bản, chuyển skill `kinh-doanh-app`).
   - [ ] Phỏng vấn pain-drill 4 nấc; nếu có file khách → mổ 7 lát cắt.
   - [ ] Xác định vai trò (actors) và luồng nghiệp vụ cốt lõi.
   - [ ] Phác thảo sơ bộ wireframe (đặc biệt BottomNav mobile & FAB).
2. **BRD (PHA 2)**:
   - [ ] Tạo `<App>/docs/BRD.md` theo khuôn `references/brd-writing-guide.md` — đủ 11 mục.
   - [ ] Mỗi màn 1 Screen Spec Card; mỗi luồng 1 kịch bản per-actor + nhánh lỗi; mỗi entity 1 bảng field.
   - [ ] Ma trận quyền theo endpoint + rà đủ Danh sách nghiệp vụ bắt buộc (guide §2).
   - [ ] Tự chấm Scorecard Cổng 2, vá hết ❌ rồi mới xin user duyệt.
3. **Thiết kế kỹ thuật (PHA 3)**:
   - [ ] Chốt tier (`shared` mặc định / `isolated`). DB Schema theo ADR-001: `shared` → bảng trong **D1 của khách**, tiền tố `<app>_*`, truy cập qua **data-access layer** (bind `customer_db_uuid`, fail-closed); KHÔNG "platform DB" trong app. `isolated` → DB riêng/khách như cũ.
   - [ ] Định nghĩa API route RESTful + middlewares (Auth, Permission, Audit). Scope TRONG-khách qua `scopeWhere`; cách ly khách↔khách là VẬT LÝ (không `tenant_id`).
   - [ ] Field Ledger đủ MỌI bảng theo `references/field-ledger.md` (9 cột + state machine).
   - [ ] UI: kit + palette KeToan/Toka dùng chung (KHÔNG tự đặt màu); chỉ chốt icon/tab/thuật ngữ theo ngành.
4. **Scaffold (PHA 4)**:
   - [ ] `mkdir <App> && cd <App> && node ../templates/scaffold.mjs <slug-kebab> "<Tên App>"`.
   - [ ] `npm install` + `npx shadcn init`; nạp kit + palette KeToan/Toka.
   - [ ] ⚠️ Tier `shared`: scaffold hiện ra khung 2-D1 CŨ — KHÔNG phải kiến trúc đích; lấy resolver + data-access layer từ bản mẫu tenancy-kit (app mẫu hiện hành: tra `app-inventory.md`), **BÁO user** đang chạm khoảng lệch P0 (ADR §7). D1/khách do provisioning control-plane tạo — KHÔNG `wrangler d1 create` per-app customer DB. Tier `isolated`: dùng khung scaffold như cũ (2 D1 + R2, `wrangler d1 create`).
   - [ ] Cập nhật ID tài nguyên vào `wrangler.toml` + `wrangler.staging.toml`.
   - [ ] Tạo `.env.local` chứa secret local, xác minh nằm trong `.gitignore`.
5. **Build (PHA 5)**:
   - [ ] Code backend Hono (routing, auth, permission, audit) đúng `references/backend-contract.md`.
   - [ ] Migration SQL: `shared` → 1 bộ migration bảng `<app>_*` vào D1/khách; `isolated` → `migrations/platform/` + `migrations/customer/`.
   - [ ] AppShell desktop (sidebar thu gọn) & BottomNav mobile FAB `h-14 w-14` nhô cao chính giữa (`-mt-8`, bọc flex-1 hai bên).
   - [ ] Các trang chính (Login, Dashboard, Data table, FormDrawer, Settings) đúng Screen Spec Card trong BRD.
   - [ ] Skeleton loader thay spinner tròn.
   - [ ] Seed dữ liệu mẫu đúng ngành (`is_demo`, tạo/xóa 1 nút theo `polish-contract.md`).
6. **Verify & QA (PHA 6)**:
   - [ ] `npm run verify` xanh (Typecheck, Build, Secret-scan, Dep-audit).
   - [ ] Test browser bằng tài khoản quyền thấp — bị chặn đúng ở cả UI lẫn API.
   - [ ] (`shared`) test cách ly cross-customer fail-closed trong gate verify.
   - [ ] Unit test hàm logic + integration test route bảo mật + test máy móc từ Field Ledger (`testing-contract.md`).
7. **Tài liệu & Release (PHA 7)**:
   - [ ] Cập nhật `AI_PROJECT_CONTEXT.md`, `PROJECT_STRUCTURE.md`, `README.md`, `changelog.md`.
   - [ ] `git init -b main` (xin xác nhận nếu app khách thật) + commit đầu.
   - [ ] Push GitHub, mở PR, Branch Protection cho `main`.
   - [ ] Publish hub: entry `app_catalog` (+ registry ngành: icon/tab/thuật ngữ, KHÔNG màu) + bật `is_public`/`is_active`; ghi `KAIRO_PLATFORM_ROADMAP.md`. Gán gói/bật cho khách + provisioning = control-plane (skill `saas-platform`).

## LUỒNG B: Thêm Tính Năng Lớn (Major Feature / New Module)

1. **Intake & BRD**:
   - [ ] Đọc `<App>/docs/AI_PROJECT_CONTEXT.md` + `PROJECT_STRUCTURE.md` TRƯỚC khi động vào.
   - [ ] Chốt yêu cầu chi tiết cùng user; research bổ sung nếu nghiệp vụ mới (PHA 1 rút gọn nhưng vẫn có Nhật ký nguồn).
   - [ ] Tạo/cập nhật BRD riêng cho tính năng theo `brd-writing-guide.md` (Screen Spec Card cho màn mới, kịch bản per-actor, ma trận quyền phần mới).
2. **Thiết kế**:
   - [ ] API routes mới + bảng/cột mới (file migration SQL kế tiếp) + Field Ledger cho bảng mới.
   - [ ] UI/UX mobile riêng (card thay bảng, form full-screen).
3. **Build**:
   - [ ] Migration D1 cục bộ → code API + middleware phân quyền → code frontend (shadcn, TanStack, RHF+Zod).
   - [ ] Lazy load thư viện nặng (>100KB: `xlsx`, `jsqr`…) bằng dynamic import.
4. **Verify & QA**:
   - [ ] `npm run verify` xanh; smoke test thủ công: thành công / thất bại / bị chặn quyền.
   - [ ] Test tự động bao phủ logic mới.
5. **Tài liệu & PR**:
   - [ ] `changelog.md` (phiên bản, ngày, thêm/sửa/xóa rõ ràng) + `AI_PROJECT_CONTEXT.md`.
   - [ ] Nhánh phụ → PR + DoD checklist.

## LUỒNG C: Tính Năng Nhỏ / Sửa Lỗi (Minor / Bugfix)

1. **Intake**:
   - [ ] Đọc logs / phân tích mô tả lỗi; định vị file + nguyên nhân gốc.
2. **Build**:
   - [ ] Sửa tối giản, tránh side effects; giữ nguyên chuẩn UI có sẵn (không tự chế style/icon/component).
3. **Verify**:
   - [ ] `npm run verify` PASS; tự kiểm trên browser lỗi đã hết.
4. **Tài liệu & PR**:
   - [ ] 1 dòng vào `changelog.md`; nhánh fix → PR → CI xanh → merge.

## LUỒNG D: Hotfix Khẩn Cấp

1. **Xác định lỗi**:
   - [ ] Đọc log production / `GET /api/health` tìm vị trí lỗi sập app hoặc lỗ hổng bảo mật.
2. **Sửa & Verify**:
   - [ ] Sửa nhanh, an toàn trên nhánh hotfix tách từ production; `npm run verify` local.
3. **Smoke Test**:
   - [ ] Deploy Staging (`npm run deploy:staging`) → đăng nhập → luồng bị lỗi → `/api/health`.
4. **Release & Merge**:
   - [ ] Backup DB (`npm run db:backup:remote`) TRƯỚC khi lên Production.
   - [ ] Deploy Production + smoke test ngay; merge ngược `main`, tag, ghi `changelog.md`.
