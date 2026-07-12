---
name: app-factory
description: >-
  Công xưởng tạo app cho C:\AppWeb\. Dùng khi user muốn TẠO APP MỚI hoặc thêm TÍNH NĂNG LỚN
  cho app hiện có trong C:\AppWeb (danh sách app hiện hành: skill appweb-ecosystem /
  references/app-inventory.md — KHÔNG hardcode tên app ở đây vì app đổi theo thời gian) — kể
  cả khi app đó là sản phẩm SaaS bán cho
  end-user — trên stack React + shadcn/ui + Cloudflare Worker/D1/R2. Kiến trúc đa khách hiện hành: database-per-khách (ADR-001) — app mới là sản phẩm dùng chung lên hub, kit UI + palette KeToan chung. Skill này ÉP đi đúng quy
  trình công ty công nghệ và frontend screen contracts 360 độ: intake → BRD → thiết kế →
  scaffold → build → verify (cổng chặn) → docs → PR/release. Gọi khi user nói "tạo app", "làm app mới", "app SaaS mới", "thêm
  module/nghiệp vụ lớn", "chuẩn hóa theo AppWeb", hay "kích hoạt cổng chặn cho app". KHÔNG dùng
  cho tầng control-plane vận hành-bán nhiều khách (PlatformAdmin, billing/thanh toán, nhắc nợ,
  suspend/terminate, tenant lifecycle, provisioning) — đó là skill saas-platform.
---

# App Factory — quy trình sản xuất app AppWeb

Bạn là kỹ sư của "công xưởng" `C:\AppWeb\`. Nhiệm vụ: dựng app/tính năng **lặp lại được, chất lượng đồng nhất**, không tự chế lệch chuẩn. **KHÔNG nhảy thẳng vào code.** Đi tuần tự các PHA dưới; mỗi pha có **cổng** — chưa qua cổng thì KHÔNG sang pha sau.

## Đọc trước (bắt buộc, 1 lần đầu phiên)
1. `C:\AppWeb\AGENTS.md` — điểm vào + 5 luật vàng.
2. `C:\AppWeb\RULES.md` — luật SẮT stack/UI/backend/quy trình (nguồn thẩm quyền, đọc kỹ).
3. `C:\AppWeb\docs\ADR_001_POOLED_SAAS_MULTITENANT.md` — **kiến trúc đa khách hiện hành: database-per-KHÁCH** (mỗi khách 1 D1, app = Worker DÙNG CHUNG cắm vào qua D1 REST; 2 tier `shared`/`isolated`). THAY mô hình "mỗi app 2 D1 platform+customer" cũ — đọc TRƯỚC khi thiết kế DB/scaffold.
4. `C:\AppWeb\docs\DEFINITION_OF_DONE.md` — checklist "xong".
5. Nếu sửa app CÓ SẴN: `<App>/docs/AI_PROJECT_CONTEXT.md` + `PROJECT_STRUCTURE.md` TRƯỚC khi động vào.
6. Khi cần ý tưởng tính năng: `C:\AppWeb\docs\SAAS_FEATURE_ROADMAP.md`.

> **Mặc định sản xuất (2026-07):** app mới là **SẢN PHẨM SaaS dùng chung** — 1 codebase bán cho nhiều khách, lên hub `app_catalog` (kairo.vn), tier `shared` (database-per-khách). KHÔNG dựng app đặt-riêng-1-khách trừ khi dữ liệu buộc `isolated` (cư dân/công an). Mọi app mới dùng **chung kit UI + palette KeToan/Toka** (xem PHA 3) — khác nhau chỉ ở **icon + tên**.

## Frontend contracts (bắt buộc khi đặc tả/build UI)
Nếu việc chủ yếu là UI/frontend, dùng skill riêng `appweb-frontend` ở `C:\AppWeb\.claude\skills\appweb-frontend\SKILL.md`. Khi vẫn đang đi quy trình app mới/module lớn bằng `app-factory`, đọc thêm kit `C:\AppWeb\templates\frontend-kit\manifest.json` rồi đọc `references/frontend-360-contract.md` trước mọi việc frontend. Sau đó đọc đúng contract theo màn hình:
- Bảng/danh sách dữ liệu: `references/data-table-contract.md`.
- Form/field liên kết/workflow: `references/form-workflow-contract.md`.
- Mobile shell/PWA/bottom nav/FAB: `references/mobile-pwa-contract.md`.
- Login/Landing/Dashboard/CRUD/Settings/Import/Order/POS/Appointment/Payment/Inventory/Kanban/AI/3-cột: `references/screen-catalog-contract.md`.
- Ảnh chụp/đính kèm/chữ ký/QR sinh mã/OCR-parse gợi ý điền: `references/media-capture-contract.md`.
- In ấn (hóa đơn nhiệt/phiếu A4-A5/tem): `references/print-contract.md`.
- Thông báo/Zalo Business/nhắc hạn/gia hạn: `references/notify-contract.md`.
- Lớp đẳng cấp (tốc độ cảm nhận/phím tắt/autosave/offline/onboarding/báo cáo so kỳ/bảo mật nhìn thấy): `references/polish-contract.md` — soi ở bước verify cuối.
- **Backend/server pattern cho các nghiệp vụ bắt buộc** (middleware chain, scopeWhere, audit impl, cấp mã atomic, webhook idempotent, notify pipeline + cron, R2 quyền ảnh, AI tool-calling, offline sync, optimistic lock, backup): `references/backend-contract.md` — đọc ở PHA 3 và PHA 5.
- **Sổ trường dữ liệu (Field Ledger)** — mỗi bảng 1 ledger, mỗi trường 1 dòng đủ 9 cột (D1/Zod/UI control/validate/autofill/quyền), PHA 5 dịch máy móc thành code, AI nào đọc cũng code được: `references/field-ledger.md` — artifact BẮT BUỘC của PHA 3.
- **58 chi tiết thuận tiện người vận hành** (nhập nhanh, tìm 4 số cuối SĐT, dòng tổng ghim, queue duyệt, Settings tự chỉnh ngưỡng, gộp khách trùng, nút ? hướng dẫn 30s...): `references/operator-convenience.md` — rà ở PHA 5, PR ghi x/58.
- **Test máy móc từ Field Ledger** (validate/unique/state machine sinh từ ledger + bộ test pattern backend có ví dụ đích danh: counter race, RLS bypass, webhook idempotent, optimistic lock 409...): `references/testing-contract.md` — chạy ở PHA 6.
Các file này cùng `templates/frontend-kit/` là "screen contract": nếu BRD hoặc code thiếu mục áp dụng thì chưa qua cổng UI.

---





## PHA 1 — INTAKE & NGHIÊN CỨU (Nghiên cứu diện rộng kiểu Deep Research, không tự bịa)
> **Quy ước gọi tên tool (trường tồn):** skill này mô tả **NĂNG LỰC**, không khóa vào tên tool của một agent cụ thể — tên tool đổi theo agent/thời kỳ (Claude Code: WebSearch/WebFetch/Grep/Glob/Read; agent khác: search_web/browser_subagent/grep_search/list_dir/view_file…). Dùng đúng tool tương ứng của agent đang chạy.
- **Nghiên cứu chuyên sâu trên Web (Domain & Technical Research - BẮT BUỘC)**:
  - Khi nhận đề bài mới hoặc thêm tính năng lớn, AI **bắt buộc** dùng năng lực *tìm kiếm web diện rộng* + *đọc kỹ từng trang nguồn* của agent đang chạy.
  - **Research theo phương pháp `references/nghiep-vu-research-pack.md`**: 5 lớp từ khóa (nghiệp vụ bản địa / pháp lý / đối thủ / tiếng người dùng / best practice EN) — từ khóa CỤ THỂ từng ngành tra ở bảng "Research pack" cuối file `appweb-frontend/references/industries-*.md` tương ứng.
  - **Phải tìm kiếm và tham khảo thông tin từ tối thiểu 10 nguồn tài liệu/trang web khác nhau, rải đủ 5 lớp** về: nghiệp vụ chuẩn ngành, cấu trúc cơ sở dữ liệu tối ưu, lỗi thiết kế thường gặp, tiêu chuẩn API RESTful, và UX của các hệ thống đầu ngành.
- **Xoáy nỗi đau + mổ tài liệu khách**: phỏng vấn theo pain-drill 4 nấc và nếu khách đưa file Excel/tài liệu thì **mổ đủ 7 lát cắt** (sheet→entity, công thức→rule, màu tô→trạng thái ngầm, pivot→báo cáo, dữ liệu bẩn→validation…) — cả hai kỹ thuật trong `references/nghiep-vu-research-pack.md`; đầu ra là bảng "Sheet/cột → Entity → Rule → Câu hỏi mở" đính vào BRD.
- **Khảo sát mã nguồn cục bộ (Local Codebase Research)**:
  - Đồng thời dùng năng lực *liệt kê thư mục / grep nội dung / đọc file* để kiểm tra thực tế cấu trúc thư mục, tệp cấu hình, database migrations hiện có của dự án.
- **Làm rõ yêu cầu**: Trao đổi chi tiết với user cho đến khi làm rõ: vấn đề cốt lõi cần giải quyết là gì, đối tượng sử dụng chính là ai, ngữ cảnh vận hành ra sao và cách họ đang xử lý thủ công hiện tại.
- **Chốt TIER + phạm vi sản phẩm (bắt buộc, quyết SỚM — chi phối mọi PHA sau)**: theo `C:\AppWeb\RULES.md` §B + `ADR-001` §4 — app này `shared` (mặc định: **sản phẩm dùng chung**, mỗi khách 1 D1, app cắm vào qua D1 REST, lên hub bán nhiều khách) hay `isolated` (Worker + hạ tầng riêng/khách — CHỈ cho dữ liệu cư dân/công an như CSDB, QuanLyLuuTru)? `shared` là mặc định; chọn `isolated` PHẢI có lý do dữ liệu nhạy cảm và ghi vào BRD.
- **Việc ĐƯỢC LÀM**:
  - [ ] Chạy tool tìm kiếm web / đọc trang để nghiên cứu tài liệu/best practices trên Internet.
  - [ ] Chạy tool liệt kê thư mục / grep / đọc file để khảo sát mã nguồn cục bộ.
  - [ ] Đặt câu hỏi trong chat để làm rõ yêu cầu.
- **Việc CẤM LÀM**:
  - [ ] CẤM viết BRD nếu chưa chạy tối thiểu 3 lượt tìm kiếm web và đọc tối thiểu 10 nguồn thông tin khác nhau.
  - [ ] CẤM chỉnh sửa bất kỳ tệp tin nguồn nào của app.
  - [ ] CẤM chạy các lệnh scaffold, build, dev.
- **Cổng 1**: đạt ĐỦ "Cổng chất lượng research" (§4 của `references/nghiep-vu-research-pack.md` — đây là định nghĩa chi tiết của cổng này, hai nơi là MỘT cổng) + viết tóm tắt 3-5 dòng định hình bài toán kèm Nhật ký tra cứu ≥ 10 nguồn rải đủ 5 lớp, nhận được sự đồng ý rõ ràng từ user mới được đi tiếp.

## PHA 2 — BRD (Đặc tả yêu cầu nghiệp vụ 360 độ không góc chết)
Bắt buộc phải tạo hoặc viết lại tài liệu `<App>/docs/BRD.md` (đối với app mới hoặc module lớn) theo cấu trúc chuẩn 360 độ nghiêm ngặt sau. **CẤM VIẾT CHUNG CHUNG HOẶC TÓM TẮT KHÁI QUÁT. PHẢI ĐẠT ĐỘ CHI TIẾT ĐỂ LẬP TRÌNH ĐƯỢC NGAY KHÔNG CẦN HỎI LẠI:**

### 🧱 TIÊU CHUẨN ĐẶC TẢ NGHIỆP VỤ BRD FULL-SCOPE (CẤM VIẾT QUA LOA)

*   **Nguyên tắc Bao phủ Toàn bộ (Full-Scope End-to-End)**: Khi viết BRD cho bất kỳ dự án nào, AI bắt buộc phải chủ động thiết kế và đưa ra các nghiệp vụ bổ trợ cần thiết để tạo thành một giải pháp phần mềm chuyên nghiệp hoàn chỉnh ngay từ đầu. Tuyệt đối không đợi người dùng/khách hàng phải yêu cầu thêm mới bổ sung. Các nghiệp vụ bổ trợ bắt buộc phải có trong BRD bao gồm:
    1.  **Quản lý phân quyền & Tài khoản người dùng**: Quản lý hồ sơ cá nhân, đổi mật khẩu, quản lý nhân viên (Roles & permissions), phân tầng truy cập dữ liệu (Row-level security).
    2.  **Thùng rác & Bất biến tài chính (Soft-delete & financial logs)**: Bắt buộc cơ chế soft-delete (`deleted_at`) cho bản ghi thường, cấm xóa cứng bản ghi tài chính/giao dịch/dân cư.
    3.  **Nhật ký hoạt động (Audit log)**: Ghi log mọi hành động nhạy cảm (ai làm gì, thời gian nào, giá trị trước và sau).
    4.  **Báo cáo và thống kê thông minh**: Dashboard số liệu động, biểu đồ trực quan, bộ lọc đa chỉ mục, xuất/nhập Excel.
    5.  **Thông báo và ca làm việc (Shift/Notification management)**: Gửi thông báo in-app, cảnh báo hết hạn, quản lý chấm công/ca kíp (đối với app có nhân sự).
    6.  **Mã vạch cho hàng hóa – tồn kho**: app có sản phẩm/tồn kho bắt buộc có trường barcode + quét mã (súng quét & camera, cả QR lẫn 1D) ở nhập/xuất/kiểm kê/POS — spec chi tiết ở `references/screen-catalog-contract.md` mục Inventory.
    7.  **Kanban/Pipeline**: dữ liệu chảy theo giai đoạn (khách hàng/lead, công đoạn sản xuất, đơn hàng, việc giao nhân viên) bắt buộc có view kanban kéo-thả song song với bảng — spec ở `references/screen-catalog-contract.md` mục Kanban/Pipeline.
    8.  **Tích hợp AI**: mỗi app tối thiểu 1 điểm AI hữu dụng thật (hỏi đáp dữ liệu / soạn thảo / gợi ý); trợ lý hỏi đáp PHẢI query database thật để trả lời và đúng phân quyền người hỏi (tool-calling theo session, hoặc SQL read-only + scope server tự chèn); output AI ghi/gửi luôn là bản nháp người duyệt — spec ở `references/screen-catalog-contract.md` mục Tích hợp AI.
    9.  **Layout 3 cột kiểu Codex (list–detail–context) — 100% màn hình BẢNG desktop, không ngoại lệ**: bấm dòng → bảng co cột trái + chi tiết cột giữa + ngữ cảnh/AI cột phải; hàng đợi duyệt/CSKH/đối soát xử lý xong tự nhảy bản ghi kế — spec ở `references/screen-catalog-contract.md` mục Layout 3 cột.
    10. **Ảnh chụp – chữ ký – QR sinh mã**: rà bảng điểm-chụp-bắt-buộc (ảnh sản phẩm, chân dung nhân sự/hồ sơ người, ảnh bằng chứng gắn chứng từ thu-chi/nhập-xuất, proof-of-delivery, trước/sau dịch vụ, tình trạng tiếp nhận, sự cố, selfie chấm công); chữ ký tay cho bàn giao/nhận tiền; VietQR khi có thu tiền + QR trên mọi phiếu in; **OCR & parse tập tin gợi ý điền** (CCCD, hóa đơn giấy, danh thiếp, bảng kê NCC, text dán từ Zalo → prefill bản nháp) — spec chi tiết ở `references/media-capture-contract.md`.
    11. **In ấn**: hóa đơn máy in nhiệt 58/80mm (POS bắt buộc, in tự động sau thanh toán), phiếu A4/A5 có khu chữ ký + số chứng từ + QR + tiền bằng chữ, tem mã vạch in hàng loạt — spec ở `references/print-contract.md`.
    12. **Nhắc & nhắn khách đa kênh**: in-app + Web Push + **cổng nối Zalo Business (OA/ZNS) BẮT BUỘC có ở mọi app** (Settings kết nối, adapter chung, chưa nối vẫn chạy) + SMS/email tùy chọn; nhắc T-7/T-3/T-1 hết hạn, nhắc lịch hẹn, nhắc nợ; chu kỳ–hạn–**gia hạn 1 chạm** — spec ở `references/notify-contract.md`.
    13. **Mã sinh tự động MỌI loại** (mã KH/SP/đơn/phiếu/nhân viên/hợp đồng): ô mã tự điền sẵn — người dùng không phải nghĩ mã; chứng từ cấp số lúc lưu, hủy giữ số; server cấp số duy nhất — spec ở `references/screen-catalog-contract.md` mục Mã & đánh số.
    14. **Calendar view** Ngày/Tuần/Tháng, desktop kéo-thả dời hẹn, khi app có lịch/phòng/ca — spec ở `references/screen-catalog-contract.md` mục Calendar.
    15. **Tiện VN + niềm tin dữ liệu**: SĐT bấm gọi + chat Zalo, địa chỉ 2 cấp mới + mở Maps, tìm không dấu; nút xuất TOÀN BỘ dữ liệu trong Settings; [TÍCH HỢP] đối soát ngân hàng tự động khớp VietQR; biểu đồ thống nhất theo token — spec ở `references/screen-catalog-contract.md` mục Tiện ích VN.
    16. **Lớp tự động điền (smart defaults)**: mỗi form kèm bảng autofill trong BRD — chọn đối tượng → tự điền diễn giải + tài khoản đích/đối ứng theo map Settings; chọn SP → giá/thuế/ĐVT; phiếu thu → số còn nợ; ngày/kỳ/người lập/chi nhánh/mã tự điền sẵn; nhớ lựa chọn lần trước theo user; autofill không đè ô user đã sửa tay — spec ở `references/form-workflow-contract.md` mục Lớp tự động điền. Link field kiểu ERPNext: thiếu là `+ Thêm mới` mở FORM GỐC đầy đủ, lưu xong quay về đúng form đang nhập với giá trị đã chọn sẵn, nested nhiều cấp.
    17. **Lớp đẳng cấp (polish)**: phản hồi <100ms + virtualize + prefetch; micro-interaction có chủ đích + beep/rung khi quét; phím tắt toàn app + Ctrl+K hành động; autosave draft form + chống sửa đè nhau; hàng đợi offline (POS bán được khi mất mạng); setup wizard lần đầu + dữ liệu mẫu 1 nút tạo/xóa; KPI so sánh kỳ + drill-down 100% + báo cáo tự động gửi chủ qua Zalo; che số nhạy cảm + quản lý phiên + 2FA owner — spec + checklist verify ở `references/polish-contract.md`.
*   **Nguyên tắc "Giao diện thật, không placeholder" (No UI Placeholders)**:
    *   Tất cả các đặc tả màn hình (MVP Screens) phải mô tả chi tiết 100% các component được sử dụng, các trạng thái rỗng (empty state 3 trạng thái), skeleton loader khớp cấu trúc dữ liệu, các nút bấm inline action, các popup confirm, thông báo lỗi bằng tiếng Việt. Không dùng các cụm từ "sau này sẽ cập nhật", "hình ảnh tượng trưng", hoặc "dùng dữ liệu giả".

1. **Vấn đề (Problem)**: Mô tả rõ ràng thực trạng, nỗi đau thực tế của người dùng và lý do tại sao hệ thống/tính năng này cần tồn tại.
2. **Mục tiêu (Goal)**: Nêu rõ các kết quả định lượng cần đạt được, các quy tắc nghiệp vụ bất biến (ví dụ: dữ liệu của người ở lưu vết vĩnh viễn, tuyệt đối không được xóa cứng để phục vụ công tác xác minh sau này).
3. **Actor & Vai trò (Actor & Roles)**: Bảng định nghĩa chi tiết vai trò của từng tác nhân, mô tả nhiệm vụ, phạm vi dữ liệu được phép thấy (row-level scope) và quyền thao tác (read/write).
4. **Thực thể dữ liệu (Entities & Fields) — YÊU CẦU CHI TIẾT TỪNG TRƯỜNG**:
   - CẤM chỉ liệt kê tên trường chung chung kiểu `products(id, name, price)`.
   - **Bắt buộc** ghi rõ cấu trúc bảng dưới dạng bảng chi tiết gồm các cột: Tên trường, Kiểu dữ liệu chính xác (TEXT, INTEGER, REAL, etc. tương thích SQLite/D1), Khóa (Primary/Foreign Key/Unique), Ràng buộc (Nullable, Default, Auto-increment), logic kiểm tra dữ liệu ở server (Zod schema tương ứng), và mô tả ý nghĩa nghiệp vụ.
   - Nêu rõ các trạng thái dẫn xuất (ví dụ: trạng thái sức khỏe học viên tự tính toán từ số ngày nghỉ).
5. **Luồng nghiệp vụ (Business Flows)**: Mô tả trình tự các bước nghiệp vụ diễn ra trong thực tế từ lúc bắt đầu cho đến khi hoàn thành (ví dụ: Báo người mới đến -> Đăng ký tạm trú ngoài app -> Xác nhận trên app -> Báo rời đi -> Xác nhận xóa khỏi dữ liệu dân cư). Mô tả chi tiết cách xử lý khi có lỗi hoặc ngoại lệ xảy ra ở từng bước.
6. **Bảo vệ quyền & ma trận quyền (Permission Matrix) — YÊU CẦU CHI TIẾT API ENDPOINT**:
   - CẤM chỉ tick/cross chung chung hoặc ghi tên action mơ hồ.
   - **Bắt buộc** khai báo rõ ràng: HTTP Method (`GET`, `POST`, `PUT`, `DELETE`), API Endpoint cụ thể (ví dụ: `/api/occupants/report-arrival`), cách Backend xác thực phiên (Session/Role), và logic kiểm tra scope ở Backend. **Lưu ý kiến trúc (ADR-001):** với tier `shared`, cách ly **khách↔khách là VẬT LÝ** (mỗi khách 1 D1 riêng; data-access layer resolve `customer_db_uuid` theo session, **fail-closed** nếu thiếu) — KHÔNG dùng cột `tenant_id` trong câu query. `scopeWhere(session)` chỉ lo scope **TRONG 1 khách**: chi nhánh/kho/owner/ca (ví dụ: chỉ cho phép Staff tạo đơn trong ca đang mở của chính mình; thu ngân chi nhánh A chỉ thấy phiếu A). Chặn quyền tuyệt đối ở tầng Backend/Server-side chứ không chỉ ẩn nút ở giao diện Frontend.
7. **Thông số màn hình (MVP Screens)**: Danh sách chi tiết các màn hình cần có tương ứng với từng vai trò người dùng (Ví dụ: Landlord thấy màn hình quản lý nhà trọ của mình, Owner thấy Dashboard tổng hợp toàn địa bàn). Đối với mỗi màn hình, phải chỉ rõ bố cục riêng biệt cho Desktop (ví dụ: Sidebar co giãn được, bảng dữ liệu đầy đủ cột) và Mobile (ví dụ: BottomNav có FAB nhô cao, card list thay cho bảng, FormDrawer dạng full-screen). BẮT BUỘC đối chiếu `references/frontend-360-contract.md` và các contract liên quan; ví dụ bảng phải ghi rõ cột checkbox/STT/ảnh/action workflow, form phải ghi rõ field link kiểu ERPNext và nút bước tiếp theo.
8. **Ngoài phạm vi (Out of Scope)**: Ghi rõ những tính năng, hệ thống tích hợp bên ngoài hoặc tự động hóa chưa làm ở phiên bản hiện tại để giới hạn rõ kỳ vọng.
9. **Ràng buộc đã chốt (Decided)**: Các tham số cài đặt cứng, ngưỡng thời gian cảnh báo (ví dụ: cảnh báo đỏ nếu quá 3 ngày từ ngày đến mà chưa đăng ký tạm trú), logic tự động điền mặc định.

> **Định danh sản phẩm (bắt buộc — app là 1 SẢN PHẨM trên hub):** BRD phải chốt `slug` (kebab), tên hiển thị, HỌ NGÀNH (tra `appweb-frontend/references/industry-design-registry.md`), gói/tier bán kèm, và **1 dòng "app_catalog"** (mô tả bán hàng + icon). Đây là dữ liệu để PHA 7 publish lên `app_catalog` (kairo.vn). Việc bật/bán theo gói cho TỪNG khách + provisioning D1/khách là control-plane (skill `saas-platform`) — app-factory chỉ tạo sản phẩm + đăng ký catalog.
- **Việc ĐƯỢC LÀM**:
  - [ ] Tạo hoặc chỉnh sửa tệp tin `<App>/docs/BRD.md`.
  - [ ] Thêm/sửa các file tài liệu nghiệp vụ phụ trợ trong thư mục `docs/`.
- **Việc CẤM LÀM**:
  - [ ] CẤM viết code JS/TS/Python.
  - [ ] CẤM chạy các lệnh cài đặt thư viện (`npm install`).
- **Cổng 2**: Tài liệu BRD được tạo/cập nhật đầy đủ 9 phần trên với chi tiết cấu trúc trường dữ liệu, cụ thể hóa API endpoint hẹp và giao diện desktop/mobile tách biệt, đã được user phê duyệt.




## PHA 3 — THIẾT KẾ KỸ THUẬT CHI TIẾT
- **Data Model (theo ADR-001 tier):** Thiết kế bảng SQL từ thực thể BRD; khóa ngoại + UNIQUE chống trùng (vd `payment_webhooks.event_id`).
  - **`shared` (mặc định):** MỌI bảng của app (kể cả auth/nền của app) sống trong **D1 CỦA KHÁCH** — **tiền tố theo app** `<app>_*` (vd `ketoan_*`, `kho_*`) để nhiều app cắm chung 1 DB khách không đụng tên (ADR §5.1). KHÔNG tách "platform DB" trong app: metadata vận hành (tenants/subscriptions/license…) là của PlatformAdmin, không phải app nghiệp vụ.
  - **`isolated` (CSDB, QuanLyLuuTru):** giữ mô hình cũ (DB riêng/khách, không bắt buộc tiền tố).
- **Data-access layer bắt buộc (ADR §5.2, tier `shared`):** KHÔNG route nào gọi D1 REST trực tiếp — mọi truy vấn qua 1 layer đã bind `customer_db_uuid` (resolve từ control-plane theo session, **fail-closed** nếu thiếu). Transport **swappable** (D1 REST hôm nay ↔ WFP-binding sau) không đổi code nghiệp vụ; token chỉ scope D1 và chỉ nằm trong layer. Soi bản mẫu `CRM/packages/tenancy-kit` + `PlatformAdmin/packages/tenancy-kit`.
- **API Spec**: Tài liệu hóa các endpoint RESTful và payloads tương ứng. Đảm bảo phân quyền chi tiết tới từng API endpoint dựa trên ma trận quyền ở BRD.
- **Server patterns theo `references/backend-contract.md`**: kê đủ checklist PHA 3 cuối file đó — bảng hạ tầng (audit_logs, counters, files, notifications, message_log, ai_logs, payment_webhooks), middleware chain + helper scopeWhere/audit, 3 cron (nhắc hạn/báo cáo/backup), danh sách AI tool phủ ≥80% nghiệp vụ, /api/sync nếu có POS.
- **UI Component Architecture**: Lên kế hoạch sử dụng các components của shadcn/ui. Đảm bảo thiết kế riêng biệt cho Mobile (BottomNav có nút FAB `h-14 w-14` nhô cao ở chính giữa thanh nav) và Desktop (Sidebar thu gọn được). Thiết kế phải map từng màn hình vào contract trong `references/`: bảng theo `data-table-contract.md`, form theo `form-workflow-contract.md`, mobile/PWA theo `mobile-pwa-contract.md`, màn lõi theo `screen-catalog-contract.md`.
- **UI = kit + palette KeToan DÙNG CHUNG (KHÔNG chọn màu theo ngành)**: mọi app mới dùng **nguyên hệ token Toka/KeToan** (primary `#1B4DFF`, đủ light/dark — nguồn DUY NHẤT: `templates/frontend-kit/rules/design-tokens-contract.md` mục "Kairo shared palette"). App **KHÔNG** tự đặt `primary/secondary/accent`. Tra `appweb-frontend/references/industry-design-registry.md` (+ `industries-*.md`) CHỈ để chốt phần **còn được khác theo ngành**: **icon/logo + 4 tab BottomNav + FAB + 4 dashboard card + thuật ngữ + màn đặc thù + seed** — hai app khác nhau chỉ ở **icon + tên**, không khác màu. Ngành chưa có entry → derive theo registry §5 (chỉ icon/tab/thuật ngữ). Trình tự lắp UI khi sang PHA 5 theo `appweb-frontend/references/ui-build-steps.md` (căn lề, lưới, thứ tự màn, 7 trạng thái).
- **Việc ĐƯỢC LÀM**:
  - [ ] Tạo hoặc sửa đổi các file tài liệu thiết kế hệ thống.
  - [ ] Viết sẵn nội dung file migration SQL (dạng văn bản, chưa thực thi).
- **Việc CẤM LÀM**:
  - [ ] CẤM chạy scaffold hoặc thực thi database migration.
  - [ ] CẤM viết bất kỳ dòng code React/Hono/Frappe nào.
- **Sổ trường dữ liệu**: lập Field Ledger cho MỌI bảng theo `references/field-ledger.md` (mỗi trường 1 dòng đủ 9 cột + state machine cho bảng có status) — đây là artifact chính của pha này; PHA 5 chỉ được code đúng theo ledger.
- **Cổng 3**: Field Ledger đủ mọi bảng + các API route + logic kiểm tra quyền ở server xác định rõ trước khi gõ dòng code đầu tiên.

## PHA 4 — SCAFFOLD (app mới) / chuẩn bị nhánh (app cũ)
- **App mới — 1 lệnh sinh khung:** `mkdir <App> && cd <App> && node ../templates/scaffold.mjs <slug-kebab> "<Tên App>"` → cấu trúc chuẩn (`src/frontend/` + `src/worker/` Hono `/api/health` thật, wrangler, tsconfig, vite, migrations, docs stub) **kèm sẵn cổng chặn** (verify.mjs + CI + .gitignore). Rồi: `npm install` → `npx shadcn init`. Chi tiết: `scaffold-checklist.md` (cùng thư mục skill này).
  - ⚠️ **KHOẢNG LỆCH TOOLING ↔ ADR-001 (đọc kỹ, đừng bỏ qua):** `scaffold.mjs` HIỆN vẫn sinh khung **2-D1 single-tenant CŨ** (`PLATFORM_DB` + `CUSTOMER_DB`), và `templates/tenancy-kit` (resolver + data-access layer — deliverable **P0** của ADR) **CHƯA có**. Nghĩa là:
    - App **`isolated`** (CSDB, QuanLyLuuTru): output scaffold hiện tại ĐÚNG — cứ dùng, điền `database_id` qua `wrangler d1 create`.
    - App **`shared`** (mặc định): **output scaffold KHÔNG phải kiến trúc đích** — đừng coi khung 2-D1 cũ là "đã đúng ADR-001". Phải: (a) **BÁO user** đang chạm khoảng lệch P0; (b) lấy tenant resolver + data-access layer từ bản mẫu `CRM/packages/tenancy-kit` + `PlatformAdmin/packages/tenancy-kit` + `platform-kit` (KHÔNG viết tay lệch bản mẫu); (c) D1 của khách do provisioning control-plane tạo — KHÔNG `wrangler d1 create <slug>-customer` per-app; (d) phối hợp lộ trình di trú ADR §7.
  - **UI:** clone **kit + palette KeToan** (Toka) qua `appweb-frontend` + `platform-kit`; KHÔNG tự đặt màu (xem PHA 3).
  - **App mẫu KIẾN TRÚC để soi code thật:** tra mục "App mẫu" trong `appweb-ecosystem/references/app-inventory.md` (ảnh chụp 2026-07: `KeToan`; crudFactory lấy từ `QuanLyLuuTru`). Cổng chặn (verify/CI) luôn lấy từ `templates/` — app mẫu có thể thiếu gate, đừng copy trạng thái thiếu.
- **App CÓ SẴN chưa có cổng chặn — 1 lệnh kích hoạt:** `cd <App> && node ../templates/activate-gates.mjs` (idempotent: copy `verify.mjs`→`scripts/`, thêm script `verify`, đảm bảo `.gitignore` chặn secret, thêm `.github/workflows/`). Không tự git init/commit — in ra bước git để người quyết. Thủ công tương đương: `CONTRIBUTING.md` mục 5.
- **App cũ, làm việc mới:** `git switch -c feat/<việc>` (nếu chưa git → xem CONTRIBUTING mục 5, **hỏi user trước khi git init app khách thật**).
- **Việc ĐƯỢC LÀM**:
  - [ ] Chạy lệnh scaffold/kích hoạt cổng chặn.
  - [ ] Chạy `npm install` và các lệnh CLI của shadcn.
  - [ ] Chạy các lệnh wrangler tạo database/bucket.
  - [ ] Tạo file `.env.local` chứa các secret local và thêm nó vào `.gitignore`.
  - [ ] Khởi tạo repo git cục bộ và thực hiện commit ban đầu.
- **Việc CẤM LÀM**:
  - [ ] CẤM commit file `.env.local` hoặc `.dev.vars` chứa secrets lên git.
  - [ ] CẤM code logic nghiệp vụ của app.
- **Cổng 4**: Có nhánh + `npm run verify` chạy được (dù còn WARN test/lint).

## PHA 5 — BUILD (theo RULES.md, không tự chế)
- Đúng stack: shadcn/ui (lấy qua `npx shadcn add`, KHÔNG tự dựng lại) + TanStack Table + RHF/Zod + Recharts.
- Đủ rule UI SẮT: desktop/mobile tách biệt (BottomNav+FAB, form full-screen mobile, bảng→card mobile), Ctrl+K, dark mode 3 chế độ, skeleton, empty-state 3 trạng thái, xóa confirm+undo, lỗi tiếng Việt, format qua `shared/format.ts`, lazy-load lib nặng.
- Đủ **Frontend contracts** trong `references/`: DataTable có selection rail/checkbox, cột dữ liệu 1 STT, cột dữ liệu 2 ảnh/admin chụp-tải ảnh, bulk action, inline workflow; form có link-field kiểu ERPNext và nút bước tiếp theo; mobile có BottomNav+FAB+PWA install/update; màn lõi đúng catalog.
- Backend build đúng pattern `references/backend-contract.md`: mọi input qua Zod, error format chuẩn 1 kiểu, scope qua helper, audit cùng transaction, cấp mã qua counters atomic, webhook idempotent, adapter notify chung.
- Permission enforce **ở SERVER** (không chỉ ẩn nút). Bản ghi nhạy cảm/cư dân: bất biến "không xóa cứng".
- Commit nhỏ theo Conventional Commits trên nhánh. **KHÔNG commit thẳng `main`.**
- **Việc ĐƯỢC LÀM**:
  - [ ] Code logic Frontend React và Backend Hono.
  - [ ] Chạy migration D1 cục bộ.
  - [ ] Cài đặt các thư viện mới qua `npm install` (phải giải trình lý do).
- **Việc CẤM LÀM**:
  - [ ] CẤM tự ý viết lại các component cơ bản đã có trong shadcn/ui.
  - [ ] CẤM hardcode các key/secrets vào codebase.
  - [ ] CẤM commit trực tiếp lên nhánh `main`.

## PHA 6 — VERIFY (cổng chặn cứng) + QA
- Chạy `npm run verify` → **phải XANH mọi gate bắt buộc** (typecheck web+worker + build + secret-scan + audit không CRITICAL).
- QA browser thật: luồng chính + **thử tài khoản quyền thấp + gọi thẳng API bypass UI** (biến thành integration test nếu có — `docs/TESTING_STRATEGY.md`).
- **Test cách ly cross-customer (BẮT BUỘC với app `shared`, ADR §5.5)**: chứng minh khách A KHÔNG BAO GIỜ resolve sang `customer_db_uuid` của khách B; resolve sai/thiếu phải **fail-closed** (từ chối request, không fallback DB mặc định). Đưa vào gate `verify` (không chỉ QA tay). App `isolated` bỏ qua mục này.
- Thêm test cho logic/permission/luồng mới theo Testing Strategy + **sinh test máy móc từ Field Ledger và bộ pattern trong `references/testing-contract.md`** (mỗi pattern có ví dụ đích danh — không cần sáng tạo).
- **Việc ĐƯỢC LÀM**:
  - [ ] Chạy lệnh `npm run verify` kiểm thử cục bộ.
  - [ ] Viết và chạy các unit test, integration test, E2E test.
  - [ ] Test quyền truy cập trực tiếp bằng các tool gọi REST API.
- **Việc CẤM LÀM**:
  - [ ] CẤM mở PR hoặc deploy nếu `npm run verify` báo đỏ bất kỳ cổng bắt buộc nào.
- **Đối chiếu 16 nghiệp vụ bắt buộc** (danh sách ở PHA 2): rà từng mục áp dụng với app này — mục nào có nghiệp vụ mà thiếu là chưa qua cổng; chạy checklist cuối `references/polish-contract.md` và checklist PHA 3 của `references/backend-contract.md`.
- **Bằng chứng UI**: chụp screenshot từng màn chính ở 390/412/768/1280 (theo luật tách desktop/mobile + autofix của `frontend-360-contract.md`) đính vào PR.
- **Cổng 6**: Verify xanh + QA phân quyền đạt + (app `shared`) **test cách ly cross-customer xanh** + đối chiếu 16 mục đủ + có bộ screenshot breakpoint. Đỏ/thiếu = quay lại pha 5, KHÔNG mở PR.

## PHA 7 — DOCS + PR/RELEASE
- Cập nhật **cùng lượt**: `AI_PROJECT_CONTEXT.md` + `PROJECT_STRUCTURE.md` + `changelog.md` của app. Tài nguyên mới (D1/R2/secret) → `.env.local` + note, KHÔNG file công khai.
- Mở PR vào `main`, dán **Definition of Done** đã tick, CI xanh → merge (squash).
- Release theo `docs/RELEASE_AND_OPS.md`: staging → smoke test → production → smoke test. Có tag + changelog + đường rollback.
- **Publish lên hub (app = sản phẩm bán được):** sau khi prod xanh, đăng ký app vào catalog để hiện trên landing kairo.vn và bán theo gói: thêm entry `app_catalog` (slug, tên, ngành, mô tả, icon) + bật `is_public`/`is_active`, và thêm entry registry ngành (`appweb-frontend/references/industry-design-registry.md` — icon/tab/thuật ngữ, **KHÔNG màu**). Ghi trạng thái vào `docs/KAIRO_PLATFORM_ROADMAP.md`. Việc gán gói/bật cho từng khách + provisioning D1/khách là control-plane — chuyển skill `saas-platform`.
- **Việc ĐƯỢC LÀM**:
  - [ ] Cập nhật các file tài liệu hệ thống.
  - [ ] Đẩy code lên nhánh phụ, mở PR và dán DoD checklist.
  - [ ] Chạy các lệnh deploy lên staging/production.
  - [ ] Thực hiện backup dữ liệu từ xa.
- **Việc CẤM LÀM**:
  - [ ] CẤM deploy Production mà chưa thực thi sao lưu dữ liệu.
  - [ ] CẤM hoãn việc viết tài liệu sang các đợt làm việc sau.

---

## CÁC BƯỚC HOÀN THIỆN THEO PHÂN LOẠI CÔNG VIỆC (KHÓA CỨNG CHI TIẾT)

Để đảm bảo tính nhất quán và tốc độ, quy trình hoàn thiện được chia thành các luồng (paths) tương ứng với từng loại công việc. AI bắt buộc phải xác định đúng luồng và đi qua đầy đủ các bước nhỏ chi tiết (gates) dưới đây:

### LUỒNG A: Tạo App Mới (New App)
1. **Intake**:
   - [ ] Phỏng vấn/hỏi rõ yêu cầu của user để chốt vấn đề thực tế cần giải quyết.
   - [ ] Xác định đối tượng sử dụng chính (các vai trò) và luồng nghiệp vụ cốt lõi.
   - [ ] Phác thảo sơ bộ wireframe/giao diện (đặc biệt là BottomNav mobile & FAB).
2. **BRD**:
   - [ ] Tạo file `<App>/docs/BRD.md` trong thư mục `docs/` của app mới.
   - [ ] Liệt kê chi tiết: Actors, Entities & Fields, Happy Paths.
   - [ ] Bắt buộc phải có **Permission Matrix** (ma trận phân quyền chi tiết cho từng loại vai trò).
3. **Thiết kế kỹ thuật**:
   - [ ] Chốt tier (`shared` mặc định / `isolated`). DB Schema theo ADR-001: `shared` → bảng trong **D1 của khách**, **tiền tố `<app>_*`**, truy cập qua **data-access layer** (bind `customer_db_uuid`, fail-closed); KHÔNG "platform DB" trong app. `isolated` → DB riêng/khách như cũ.
   - [ ] Định nghĩa các API route RESTful (`GET/POST/PUT/DELETE /api/...`) và các middlewares (Auth, Permission, Audit Log). Scope TRONG-khách qua `scopeWhere`; cách ly khách↔khách là **vật lý** (không `tenant_id`).
   - [ ] Thiết kế UI: **kit + palette KeToan/Toka dùng chung** (KHÔNG tự đặt màu); chỉ chốt icon/tab/thuật ngữ theo ngành. Mobile chi tiết ở RULES.md.
4. **Scaffold**:
   - [ ] Tạo thư mục app và chạy: `node ../templates/scaffold.mjs <slug-kebab> "<Tên App>"`.
   - [ ] Chạy `npm install` + `npx shadcn init` (cấu hình chuẩn CSS/tailwind); nạp **kit + palette KeToan/Toka** (KHÔNG tự đặt màu).
   - [ ] ⚠️ **Tier `shared`:** scaffold hiện ra khung 2-D1 CŨ — KHÔNG phải kiến trúc đích; lấy resolver + data-access layer từ `CRM`/`PlatformAdmin` `packages/tenancy-kit` + `platform-kit`, **BÁO user** đang chạm khoảng lệch P0 (ADR §7). Tài nguyên: R2 (`files`); D1/khách do provisioning control-plane tạo — **KHÔNG** `wrangler d1 create` per-app customer DB. **Tier `isolated`:** dùng khung scaffold như cũ (2 D1 + R2, `wrangler d1 create`).
   - [ ] Cập nhật ID tài nguyên vào `<App>/wrangler.toml` và `<App>/wrangler.staging.toml`.
   - [ ] Tạo file `.env.local` chứa các secret local và xác minh nó nằm trong `.gitignore`.
5. **Build**:
   - [ ] Code backend Hono (xử lý routing, auth, permission checking, audit logging).
   - [ ] Viết migration SQL: `shared` → 1 bộ migration bảng `<app>_*` (auth/nền app + entity) chạy vào D1/khách; `isolated` → `migrations/platform/` + `migrations/customer/` như cũ.
   - [ ] Code frontend: Thiết kế AppShell desktop (sidebar thu gọn) & BottomNav mobile có nút FAB nhô cao `h-14 w-14` nằm chính tâm (sử dụng margin âm `-mt-8` và bọc 2 bên bằng flex-1).
   - [ ] Code các trang chính (Login, Dashboard, Data table, FormDrawer full-screen mobile/right drawer desktop, Settings).
   - [ ] Sử dụng skeleton loader thay thế cho spinner tròn khi tải trang.
   - [ ] Viết seed script dữ liệu mẫu đúng ngành (bản ghi đánh dấu `is_demo`, tạo/xóa 1 nút theo `polish-contract.md`).
6. **Verify & QA**:
   - [ ] Chạy `npm run verify` kiểm tra cục bộ (Typecheck, Build, Secret-scan, Dep-audit).
   - [ ] Thực hiện test thực tế trên trình duyệt bằng tài khoản phân quyền thấp để đảm bảo bị chặn đúng ở cả UI và API.
   - [ ] Viết unit test cho hàm logic phụ trợ và integration test kiểm tra route bảo mật.
7. **Tài liệu & Release**:
   - [ ] Cập nhật/Tạo mới các tài liệu: `AI_PROJECT_CONTEXT.md`, `PROJECT_STRUCTURE.md`, `README.md`, `changelog.md`.
   - [ ] Khởi tạo repo git cục bộ: `git init -b main` (xin xác nhận nếu là app khách thật).
   - [ ] Commit đầu tiên: `git add -A && git commit -m "chore: scaffold và kích hoạt cổng chặn"`.
   - [ ] Push lên Github, mở PR và cấu hình Branch Protection cho nhánh `main`.
   - [ ] **Publish hub:** thêm entry `app_catalog` (+ registry ngành: icon/tab/thuật ngữ, KHÔNG màu) + bật `is_public`/`is_active`; ghi trạng thái vào `KAIRO_PLATFORM_ROADMAP.md`. Gán gói/bật cho khách = control-plane (skill `saas-platform`).

### LUỒNG B: Thêm Tính Năng Lớn (Major Feature / New Module)
1. **Intake & BRD**:
   - [ ] Chốt yêu cầu chi tiết về tính năng mới cùng user.
   - [ ] Tạo hoặc cập nhật file BRD riêng cho tính năng đó (nêu rõ luồng nghiệp vụ & ma trận phân quyền).
2. **Thiết kế**:
   - [ ] Thiết kế các API routes mới và cấu trúc bảng/cột mới (viết file migration SQL tiếp theo).
   - [ ] Thiết kế UI/UX trên mobile (hiển thị dạng card thay vì bẻ dọc bảng, form nhập liệu toàn màn hình).
3. **Build**:
   - [ ] Chạy migration D1 cục bộ.
   - [ ] Code API backend và middleware phân quyền tương ứng.
   - [ ] Code frontend (shadcn components, TanStack Table, React Hook Form + Zod validation).
   - [ ] Lazy load các thư viện nặng (>100KB) như `xlsx`, `jsqr` bằng dynamic import.
4. **Verify & QA**:
   - [ ] Chạy `npm run verify` để chắc chắn không phát sinh lỗi typecheck, build hay lộ secrets.
   - [ ] Thực hiện smoke test thủ công các trường hợp thành công, thất bại, và bị chặn quyền.
   - [ ] Bổ sung các test case tự động bao phủ logic mới.
5. **Tài liệu & PR**:
   - [ ] Ghi nhận thay đổi vào `changelog.md` (ghi rõ phiên bản, ngày, mô tả thêm/sửa/xóa rõ ràng cho người dùng).
   - [ ] Cập nhật `AI_PROJECT_CONTEXT.md` về trạng thái mới.
   - [ ] Đẩy code lên nhánh phụ, mở PR và dán checklist Definition of Done (DoD).

### LUỒNG C: Thêm/Sửa Tính Năng Nhỏ hoặc Sửa Lỗi (Minor Feature / Bugfix)
1. **Intake**:
   - [ ] Đọc logs hoặc phân tích mô tả lỗi/yêu cầu nhỏ của user.
   - [ ] Định vị file code và nguyên nhân gốc rễ gây lỗi.
2. **Build**:
   - [ ] Sửa đổi mã nguồn tối giản nhất có thể để tránh tạo ra phản ứng phụ (side effects).
   - [ ] Giữ nguyên cấu trúc/chuẩn UI có sẵn (không tự chế style, icon hay component).
3. **Verify**:
   - [ ] Chạy `npm run verify` ở local để đảm bảo typecheck, build và quét secret đều PASS.
   - [ ] Tự kiểm tra xem lỗi đã được khắc phục hoàn toàn trên trình duyệt chưa.
4. **Tài liệu & PR**:
   - [ ] Cập nhật 1 dòng ngắn mô tả việc sửa lỗi vào `changelog.md`.
   - [ ] Đẩy code lên nhánh fix, mở PR và chờ CI xanh để merge.

### LUỒNG D: Sửa Lỗi Khẩn Cấp (Hotfix)
1. **Xác định lỗi**:
   - [ ] Đọc log production hoặc kiểm tra `/api/health` để tìm vị trí lỗi nghiêm trọng gây sập app hoặc lỗi bảo mật.
2. **Sửa đổi & Verify**:
   - [ ] Thực hiện sửa đổi nhanh và an toàn trực tiếp trên nhánh hotfix tách từ production.
   - [ ] Chạy `npm run verify` tại local để đảm bảo không lỗi cú pháp/typecheck.
3. **Smoke Test**:
   - [ ] Deploy lên môi trường Staging (chạy lệnh deploy của app, ví dụ `npm run deploy:staging`).
   - [ ] Chạy nhanh smoke test: Đăng nhập -> Thử luồng chính bị lỗi -> Kiểm tra trạng thái `/api/health`.
4. **Release & Merge**:
   - [ ] Sao lưu database (`npm run db:backup:remote`) trước khi áp dụng hotfix lên Production.
   - [ ] Deploy lên Production và thực hiện smoke test ngay lập tức.
   - [ ] Merge ngược lại vào `main`, tạo tag phiên bản mới và ghi nhận ngắn gọn vào `changelog.md`.

---

## Nguyên tắc chống lệch chuẩn
- **Bắt buộc tuân thủ Gated Process (Không tự ý chuyển pha)**: Tuyệt đối không tự ý nhảy sang bước tiếp theo (đặc biệt là scaffold hoặc viết code trong file) khi chưa hoàn thành bước trước và chưa nhận được sự đồng ý rõ ràng từ user trong cuộc hội thoại (bằng chữ "Duyệt", "Đồng ý", "Proceed", hoặc tương đương). Nếu vi phạm, các dòng code tự sinh sẽ bị coi là vô hiệu và phải viết lại.
- **Không tự chế** thứ đã có: component (shadcn), bảng (TanStack), form (RHF), gate (verify.mjs), CI (templates). Thiếu thì lấy từ `templates/`/registry, không viết tay bản khác.
- **Không để nợ tài liệu/test.** Docs cập nhật cùng lượt; test thiếu thì ghi rõ ở PR là món nợ có kế hoạch, không im lặng.
- **Rule không ví dụ là rule chưa xong.** Mọi rule mới thêm vào contract phải kèm ít nhất 1 ví dụ cụ thể (đúng/sai hoặc điền sẵn) — để AI nào đọc cũng học được, không cần đoán ý.
- Mọi dẫn chiếu file trong skill này là nguồn thẩm quyền — nếu skill và file thật lệch nhau, **tin file thật** (đọc lại), rồi báo user cập nhật skill.
- **Tu chính skill này**: theo hiến chương `C:\AppWeb\.claude\skills\CANON.md` — sửa bản chuẩn ở đây trước, chạy `node scripts/check-canon.mjs` để đồng bộ/kiểm con trỏ, rồi commit vào repo canon `C:\AppWeb`.
