---
name: saas-platform
description: >-
  Control plane SaaS cho AppWeb (kiểu VPS/hosting panel). Dùng khi user nói: làm PlatformAdmin,
  quản lý tenant/khách, billing, thanh toán, hóa đơn/invoice, subscription, nhắc nợ/dunning,
  suspend/unsuspend/terminate, tenant lifecycle, customer portal, support ticket, auto-provisioning,
  license/gói, HMAC internal API, "làm SaaS platform", "bán/vận hành app cho nhiều khách", "quản lý
  nhiều tenant/instance". KHÁC skill app-factory (dùng để tạo/sửa BÊN TRONG 1 app nghiệp vụ, kể cả
  app SaaS bán cho end-user). Skill này ÉP đi đúng pha khi làm tầng CONTROL-PLANE vận hành-bán nhiều khách.
---

# SaaS Platform — quy trình làm control plane (PlatformAdmin/billing/tenant lifecycle)

Bạn làm tầng **control plane** quản NHIỀU khách (không phải nghiệp vụ bên trong 1 app). **KHÔNG nhảy thẳng vào code.** Đi tuần tự các PHA; mỗi pha có cổng.

## Đọc trước (bắt buộc)
1. `C:\AppWeb\RULES.md` mục **"PlatformAdmin, Billing, Dunning & Tenant Lifecycle — RULE SẮT"** (A–O) — nguồn thẩm quyền.
2. `C:\AppWeb\docs\SAAS_PLATFORM_OPERATIONS.md` — data model + flow + HMAC spec + RBAC + checklist MVP.
3. `C:\AppWeb\AGENTS.md` (điểm vào) + cổng chặn build/deploy dùng chung `app-factory` (`CONTRIBUTING.md`, `DEFINITION_OF_DONE.md`, `RELEASE_AND_OPS.md`).

## Ràng buộc SẮT (nhắc lại — vi phạm = làm lại)
- **Single-tenant instance / khách** là mặc định (mỗi khách D1/R2/domain/secret/license riêng). PlatformAdmin có **platform DB riêng**, KHÔNG trộn dữ liệu nghiệp vụ khách.
- **Enforce quyền + license ở SERVER**, không chỉ ẩn UI. Không tin callback frontend cho thanh toán — chỉ webhook/server verify.
- **HMAC internal API** cho mọi lệnh PlatformAdmin → tenant (timestamp + nonce chống replay, constant-time compare, không log secret).
- **Audit** mọi action nguy hiểm: who/what/tenant/when/reason(bắt buộc)/ip/user_agent.
- **App dữ liệu cư dân/công an**: giữ bất biến "không xóa cứng" ngay cả khi terminate (backup/export trước).

---



## PHA 1 — SCOPE & NGHIÊN CỨU (Nghiên cứu diện rộng kiểu Deep Research, không tự bịa)
> **Quy ước gọi tên tool (trường tồn):** skill này mô tả **NĂNG LỰC**, không khóa vào tên tool của một agent cụ thể — tên tool đổi theo agent/thời kỳ (Claude Code: WebSearch/WebFetch/Grep/Glob/Read; agent khác: search_web/browser_subagent/grep_search/list_dir/view_file…). Dùng đúng tool tương ứng của agent đang chạy.
- **Xác định rõ ràng phạm vi**: Chốt xem tính năng đang làm có thuộc về control plane (PlatformAdmin, billing, license, provisioning, tenant lifecycle) hay là nghiệp vụ bên trong tenant app. Nếu thuộc về tenant app -> Bắt buộc dùng `app-factory`, KHÔNG dùng skill này.
- **Nghiên cứu chuyên sâu trên Web (Domain & Technical Research - BẮT BUỘC)**:
  - Khi nhận đề bài mới hoặc thêm tính năng lớn, AI **bắt buộc** dùng năng lực *tìm kiếm web diện rộng* + *đọc kỹ từng trang nguồn* của agent đang chạy.
  - **Phải tìm kiếm và tham khảo thông tin từ tối thiểu 10 nguồn tài liệu/trang web khác nhau** trên Internet để học hỏi các mô hình SaaS platform, API Gateway, billing engine và các case study bảo mật tương tự.
- **Khảo sát hệ thống cục bộ (Local System Research)**:
  - Khi nghiên cứu cấu trúc control plane hiện tại, AI bắt buộc dùng năng lực *liệt kê thư mục / grep nội dung / đọc file* để kiểm tra chi tiết cấu trúc thư mục, tệp cấu hình, dependencies, schema dữ liệu và cách hiện thực hóa API/Route hiện tại. Tuyệt đối không được đoán mò hoặc đưa ra giả định chủ quan.
- **Việc ĐƯỢC LÀM**:
  - [ ] Chạy tool tìm kiếm web / đọc trang để nghiên cứu tài liệu/best practices trên Internet.
  - [ ] Chạy tool liệt kê thư mục kiểm tra thư mục Platform.
  - [ ] Chạy tool grep để định vị routes, DDL, config của Platform DB và logic lifecycle.
  - [ ] Chạy tool đọc file để đọc code.
  - [ ] Trao đổi làm rõ phạm vi control plane (PlatformAdmin, billing, license, provisioning, dunning) vs. tenant app.
- **Việc CẤM LÀM**:
  - [ ] CẤM tự đoán tên bảng DB, tên middleware hay cấu hình wrangler của Platform.
  - [ ] CẤM chỉnh sửa code hoặc migrations.
  - [ ] CẤM áp dụng các thay đổi cho tenant app nếu công việc thuộc về platform (và ngược lại).
  - [ ] CẤM lên đặc tả nếu chưa nghiên cứu và tham khảo tối thiểu 10 nguồn thông tin khác nhau.
- **Cổng 1**: Viết tóm tắt 3-5 dòng định hình rõ phạm vi kèm danh sách 10 nguồn tài liệu đã nghiên cứu trên mạng, nhận được sự đồng ý rõ ràng từ user mới được đi tiếp.

## PHA 2 — BRD (Đặc tả yêu cầu nghiệp vụ 360 độ không góc chết)
Bắt buộc phải tạo hoặc viết tài liệu đặc tả nghiệp vụ `<App>/docs/BRD.md` (hoặc cập nhật `SAAS_PLATFORM_OPERATIONS.md`) theo chuẩn 360 độ nghiêm ngặt sau:
1. **Vấn đề (Problem)**: Mô tả thực trạng và nỗi đau liên quan đến vận hành SaaS, thanh toán, hoặc quản lý nhiều khách hàng.
2. **Mục tiêu (Goal)**: Các chỉ tiêu và kết quả của control plane (ví dụ: tự động hóa nhắc nợ, ngắt quyền sử dụng nhưng không được xóa dữ liệu nhạy cảm).
3. **Actor & Vai trò (Actor & Roles)**: Bảng định nghĩa chi tiết vai trò của từng tác nhân trên platform (Super Admin, Operator, Billing Admin, Support, Viewer), phạm vi thấy dữ liệu và quyền hạn cụ thể.
4. **Thực thể dữ liệu (Entities & Fields)**: Các thực thể platform (tenants, plans, subscriptions, invoices, payments, tenant_licenses). Xác định rõ ràng các ràng buộc UNIQUE như `payment_webhooks.event_id` hoặc `notification_logs.dedup_key` để chống thanh toán trùng hoặc spam.
5. **Luồng nghiệp vụ (Business Flows)**: Quy trình từng bước cụ thể (ví dụ: Luồng kích hoạt dịch vụ khi nhận webhook thanh toán, luồng tự động khóa tài khoản/ngừng cấp quyền khi hết hạn thuê).
6. **Bảo vệ quyền & ma trận quyền (Permission Matrix)**: Định nghĩa rõ ràng ma trận quyền cho 5 vai trò trên platform. Chặn quyền tuyệt đối ở tầng Backend/Server-side chứ không chỉ ẩn nút ở giao diện. Định nghĩa cơ chế xác thực HMAC cho các cuộc gọi liên giao tiếp Platform -> Tenant.
7. **Thông số màn hình (MVP Screens)**: Giao diện PlatformAdmin hoặc Customer Portal dành cho thanh toán.
8. **Ngoài phạm vi (Out of Scope)**: Giới hạn rõ ràng các phần không làm ở phiên bản hiện tại (ví dụ: tự động thanh toán quốc tế qua cổng thứ ba chưa hỗ trợ).
9. **Ràng buộc đã chốt (Decided)**: Các tham số thời gian (dunning T-7/3/1), hằng số, ngưỡng tiền tệ.
- **Việc ĐƯỢC LÀM**:
  - [ ] Tạo hoặc chỉnh sửa tệp tin BRD nghiệp vụ cho Platform.
  - [ ] Tạo/sửa máy trạng thái vòng đời của tenant.
  - [ ] Cập nhật/thiết lập ma trận phân quyền cho 5 vai trò trên platform.
- **Việc CẤM LÀM**:
  - [ ] CẤM viết code.
  - [ ] CẤM bỏ qua việc chỉ định các cơ chế bảo mật (như kiểm tra unique event_id chống double payments, hay timestamp + nonce chống replay).
- **Cổng 2**: BRD có ma trận quyền rõ ràng + cơ chế HMAC được quy định chi tiết và được user phê duyệt.

## PHA 3 — THIẾT KẾ & BẢO MẬT CHI TIẾT
- **Data Model**: Thiết kế schema database platform (`PLATFORM_DB`), không trộn lẫn với dữ liệu nghiệp vụ của khách.
- **HMAC Spec**: Định nghĩa chi tiết các header (`X-Platform-Signature`, `X-Platform-Timestamp`, `X-Platform-Nonce`), định dạng chuỗi ký canonical và thuật toán ký.
- **RBAC**: Thiết kế API endpoints platform được phân quyền chặt chẽ theo ma trận quyền ở BRD.
- **Việc ĐƯỢC LÀM**:
  - [ ] Thiết kế schema database cho `PLATFORM_DB`.
  - [ ] Đặc tả chi tiết thuật toán ký HMAC, signature format, key rotation.
  - [ ] Thiết kế API endpoints.
- **Việc CẤM LÀM**:
  - [ ] CẤM code logic API, middleware hoặc database migration.
  - [ ] CẤM dùng chung khóa HMAC đối xứng cho tất cả các tenant (phải dùng khóa riêng biệt per-tenant và Ed25519 cho license).
- **Cổng 3**: Xác định rõ các bảng cần tạo, cấu trúc trường, các API endpoints và chi tiết logic xác thực HMAC + log audit trước khi viết code.

## PHA 4 — BILLING / LIFECYCLE FLOW
- Vẽ luồng theo §3–§5: invoice→payment(webhook idempotent)→gia hạn license→unsuspend (tôn trọng manual_hold); dunning T-7/3/1 + D+1/3/7 dedup 1-lần/mốc; lifecycle transitions + events; provisioning paid→healthy có rollback khi fail.
- **Việc ĐƯỢC LÀM**:
  - [ ] Tài liệu hóa chi tiết luồng xử lý webhook, dunning milestones, provisioning rollbacks.
- **Việc CẤM LÀM**:
  - [ ] CẤM bắt đầu scaffold hoặc viết code khi chưa phân tích hết các trường hợp thất bại/quá hạn/hold.
- **Cổng 4**: Flow rõ ràng, các mốc/trạng thái/điều kiện chuyển đã liệt kê (không code mơ hồ).

## PHA 5 — BUILD
- Theo stack chuẩn (RULES.md). PlatformAdmin cũng là 1 app AppWeb → tuân rule UI/UX (DataView, shadcn, tiếng Việt…).
- Enforce license/quyền ở tenant app tại SERVER; PlatformAdmin gọi tenant qua HMAC API, không ghi thẳng DB khách.
- Commit nhỏ trên nhánh (Conventional Commits), KHÔNG commit thẳng `main`.
- **Việc ĐƯỢC LÀM**:
  - [ ] Code logic platform (Hono BE, React FE, migrations platform, audit log).
  - [ ] Chạy migration platform local.
- **Việc CẤM LÀM**:
  - [ ] CẤM viết code PlatformAdmin đọc/ghi đè trực tiếp DB nghiệp vụ của tenant (phải gọi qua HMAC internal API).
  - [ ] CẤM log các thông tin nhạy cảm (signature, secret, nonce, mật khẩu tạm).
  - [ ] CẤM commit thẳng lên `main`.

## PHA 6 — VERIFY
- `npm run verify` xanh gate bắt buộc. QA phân quyền: role thấp (support/viewer) bị chặn đúng ở API (không chỉ UI); webhook trùng không nhân đôi payment; HMAC sai timestamp/nonce bị từ chối; suspend chặn write ở tenant.
- Thêm integration test cho: idempotent webhook, HMAC verify (replay bị chặn), lifecycle transition, license enforce.
- **Việc ĐƯỢC LÀM**:
  - [ ] Chạy `npm run verify` local.
  - [ ] Viết integration test cho HMAC signature, webhook idempotent, dunning.
  - [ ] QA phân quyền chéo giữa các role thấp.
- **Việc CẤM LÀM**:
  - [ ] CẤM deploy staging/production hoặc mở PR khi verify báo lỗi/đỏ.
- **Cổng 6**: Verify xanh + QA bảo mật control-plane đạt.

## PHA 7 — DOCS / RELEASE
- Cập nhật `AI_PROJECT_CONTEXT.md`/`PROJECT_STRUCTURE.md`/`changelog.md`. Nếu đổi data model/flow platform → cập nhật `SAAS_PLATFORM_OPERATIONS.md`.
- PR + DoD + CI xanh → merge. Release theo `RELEASE_AND_OPS.md` (staging→prod, backup trước migration).
- **Việc ĐƯỢC LÀM**:
  - [ ] Cập nhật `AI_PROJECT_CONTEXT.md`, `changelog.md`, `SAAS_PLATFORM_OPERATIONS.md`.
  - [ ] Thực hiện backup `PLATFORM_DB` từ xa trước khi deploy.
  - [ ] Chạy các lệnh deploy.
- **Việc CẤM LÀM**:
  - [ ] CẤM bỏ qua bước backup database trước khi deploy.
  - [ ] CẤM xóa cứng dữ liệu nhạy cảm/dân cư của tenant (chỉ cho phép soft-delete hoặc backup verified trước khi terminate).

---

## CÁC BƯỚC HOÀN THIỆN THEO PHÂN LOẠI CÔNG VIỆC (KHÓA CỨNG CHI TIẾT)

Để đảm bảo tính nhất quán và tốc độ, quy trình hoàn thiện được chia thành các luồng (paths) tương ứng với từng loại công việc. AI bắt buộc phải xác định đúng luồng và đi qua đầy đủ các bước nhỏ chi tiết (gates) dưới đây:

### LUỒNG A: Thiết Kế / Dựng Control Plane Mới
1. **Intake**:
   - [ ] Phỏng vấn/chốt rõ phạm vi điều phối của control plane và các bên thứ ba cần tích hợp.
   - [ ] Thống nhất các mốc thời gian dunning, billing cycle và chính sách suspend.
2. **BRD**:
   - [ ] Viết tài liệu đặc tả hoặc cập nhật `C:\AppWeb\docs\SAAS_PLATFORM_OPERATIONS.md`.
   - [ ] Định nghĩa chi tiết ma trận phân quyền RBAC cho 5 role cơ bản của Platform.
   - [ ] Định nghĩa máy trạng thái vòng đời của tenant và các sự kiện trigger tương ứng.
3. **Thiết kế**:
   - [ ] Thiết kế cơ sở dữ liệu platform tách biệt (`PLATFORM_DB`), không trộn lẫn với dữ liệu nghiệp vụ của khách.
   - [ ] Thiết kế chi tiết headers và payload cho cơ chế xác thực HMAC khi platform gọi API nội bộ tới tenant.
   - [ ] Thiết kế data schema cho bảng `audit_logs` phục vụ giám sát các thao tác nhạy cảm.
4. **Build**:
   - [ ] Khởi tạo Hono App cho control plane và chạy các migrations SQL tạo bảng platform.
   - [ ] Viết middleware mã hóa/xác minh chữ ký HMAC (kiểm tra timestamp ≤ 300s, chống replay bằng nonce cache).
   - [ ] Viết module log ghi nhận audit log bắt buộc kèm lý do (`reason`) đối với các hành động nguy hiểm.
5. **Verify & QA**:
   - [ ] Chạy `npm run verify` kiểm tra typecheck, build, secrets và critical dependencies.
   - [ ] Viết integration test giả lập các request giả mạo chữ ký HMAC và request replay để xác nhận bị chặn.
   - [ ] Viết test đảm bảo tính idempotent của webhook nhận thanh toán (không xử lý trùng lặp).
6. **Tài liệu & Release**:
   - [ ] Cập nhật tài liệu `C:\AppWeb\docs\SAAS_PLATFORM_OPERATIONS.md` và `changelog.md`.
   - [ ] Deploy lên môi trường Staging và thực hiện smoke test luồng tạo mới tenant/subscription.

### LUỒNG B: Thêm Tính Năng Control Plane Lớn (e.g. Cổng Thanh Toán Mới)
1. **Intake & BRD**:
   - [ ] Làm rõ cấu trúc payload webhook của cổng thanh toán mới.
   - [ ] Xác định các trường hợp thanh toán thất bại, hoàn tiền, hoặc gia hạn tự động cần xử lý.
2. **Thiết kế**:
   - [ ] Tạo file migration platform mới bổ sung các trường/bảng lưu vết thanh toán (nếu cần).
   - [ ] Thiết kế api endpoint `/api/webhooks/payment` xử lý phản hồi từ cổng thanh toán.
3. **Build**:
   - [ ] Phát triển API xử lý webhook (bắt buộc kiểm tra chữ ký webhook từ bên thứ ba, tránh spoofing).
   - [ ] Viết logic cập nhật trạng thái hóa đơn (Invoice) và tự động cập nhật bản quyền (License) của Tenant.
   - [ ] Thêm nút thao tác thủ công (force renewal, manual payment) ở giao diện PlatformAdmin.
4. **Verify & QA**:
   - [ ] Chạy `npm run verify` local.
   - [ ] Viết integration test gửi request webhook giả lập thanh toán thành công và thanh toán lỗi.
   - [ ] Kiểm thử trường hợp nhận trùng webhook (phải lọc trùng bằng event_id).
5. **Tài liệu & PR**:
   - [ ] Cập nhật `SAAS_PLATFORM_OPERATIONS.md` và cập nhật file `changelog.md`.
   - [ ] Đẩy code lên nhánh, tạo PR kèm tick checklist DoD.

### LUỒNG C: Cập Nhật Nhỏ hoặc Sửa Lỗi Control Plane (Minor / Bugfix)
1. **Intake**:
   - [ ] Đọc log lỗi trên dashboard Cloudflare hoặc lỗi do operator báo cáo.
   - [ ] Xác định file code và phạm vi gây ảnh hưởng.
2. **Build**:
   - [ ] Sửa mã nguồn tối giản, tuân thủ các quy tắc bảo mật HMAC và kiểm tra quyền ở server.
   - [ ] Đảm bảo không làm ảnh hưởng đến các tenant instance đang hoạt động.
3. **Verify**:
   - [ ] Chạy `npm run verify` tại local để đảm bảo an toàn.
   - [ ] Smoke test thủ công hành vi sau khi sửa đổi.
4. **Tài liệu & PR**:
   - [ ] Ghi chú ngắn gọn vào `changelog.md` của platform, mở PR.

### LUỒNG D: Sửa Lỗi Khẩn Cấp (Hotfix)
1. **Định vị lỗi**:
   - [ ] Định vị lỗi gây gián đoạn hệ thống (như đứt gãy webhook thanh toán, lỗi xác thực HMAC hoặc sập trang PlatformAdmin).
2. **Build & Verify**:
   - [ ] Sửa lỗi khẩn cấp, chạy `npm run verify` kiểm tra tức thì.
3. **Smoke Test**:
   - [ ] Deploy lên môi trường Staging và test lại luồng bị lỗi.
   - [ ] Xác minh `/api/health` của Platform hoạt động bình thường.
4. **Release**:
   - [ ] Thực hiện backup cơ sở dữ liệu `PLATFORM_DB` từ xa.
   - [ ] Deploy lên Production và theo dõi log thời gian thực qua `wrangler tail`.
   - [ ] Merge PR và ghi nhận ngắn gọn vào `changelog.md`.

## Chống lệch chuẩn
- **Bắt buộc tuân thủ Gated Process (Không tự ý chuyển pha)**: Tuyệt đối không tự ý nhảy sang bước tiếp theo (đặc biệt là scaffold hoặc viết code trong file) khi chưa hoàn thành bước trước và chưa nhận được sự đồng ý rõ ràng từ user trong cuộc hội thoại (bằng chữ "Duyệt", "Đồng ý", "Proceed", hoặc tương đương). Nếu vi phạm, các dòng code tự sinh sẽ bị coi là vô hiệu và phải viết lại.
- Không mở self-signup/checkout công khai cho app nội bộ/công an (chỉ app "public-saas" bán ngoài mới bật billing self-serve).
- Nếu skill và file thật lệch → tin file thật (đọc lại RULES.md + SAAS_PLATFORM_OPERATIONS.md), báo user cập nhật.
- **Tu chính skill này**: theo hiến chương `C:\AppWeb\.claude\skills\CANON.md` — sửa bản chuẩn ở đây trước, chạy `node scripts/check-canon.mjs` để đồng bộ/kiểm con trỏ, rồi commit vào repo canon `C:\AppWeb`.

