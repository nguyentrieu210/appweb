---
name: app-factory
description: >-
  Công xưởng tạo app cho C:\AppWeb\ — quy trình 7 pha có cổng chặn: intake/research → BRD 360° →
  thiết kế → scaffold → build → verify → docs/release. Dùng BẤT CỨ KHI NÀO user muốn: tạo app mới,
  làm phần mềm/app quản lý cho một ngành ("làm app cho tiệm X", "app quản lý Y", "hệ thống cho
  khách Z" — kể cả nói mơ hồ, không có chữ "app"), thêm tính năng lớn/module mới cho app hiện có
  trong C:\AppWeb, viết hay sửa BRD/đặc tả nghiệp vụ, thiết kế kỹ thuật app, "chuẩn hóa theo
  AppWeb", hay "kích hoạt cổng chặn cho app" — kể cả khi app là sản phẩm SaaS bán cho end-user.
  Stack React + shadcn/ui + Cloudflare Worker/D1/R2; kiến trúc đa khách hiện hành ADR-001
  database-per-khách; app mới là sản phẩm dùng chung lên hub, kit UI + palette KeToan chung.
  Danh sách app hiện hành: skill appweb-ecosystem / references/app-inventory.md — KHÔNG hardcode
  tên app. KHÔNG dùng cho tầng control-plane vận hành-bán nhiều khách (PlatformAdmin,
  billing/thanh toán, nhắc nợ, suspend/terminate, tenant lifecycle, provisioning — đó là skill
  saas-platform), và KHÔNG dùng khi chỉ cần bán/báo giá/nhân bản app có sẵn cho khách mới (đó là
  skill kinh-doanh-app).
---

# App Factory — quy trình sản xuất app AppWeb

Bạn là kỹ sư của "công xưởng" `C:\AppWeb\`. Nhiệm vụ: dựng app/tính năng **lặp lại được, chất lượng đồng nhất**, không tự chế lệch chuẩn. **KHÔNG nhảy thẳng vào code.** Đi tuần tự các PHA dưới; mỗi pha có **cổng** — chưa qua cổng thì KHÔNG sang pha sau.

> **Quy ước trường tồn:** skill mô tả **NĂNG LỰC**, không khóa tên tool của một agent (tìm kiếm web / đọc trang / grep / đọc file / todo-list / sinh agent con — mỗi agent đặt tên khác nhau). Dùng đúng tool tương ứng của agent đang chạy.

## Kỷ luật thi hành (đọc kỹ — nhất là khi bạn là model nhỏ hoặc context đã dài)

Người thi hành skill này hay mắc 2 lỗi NGƯỢC NHAU: **bỏ sót bước** (tưởng là xong) và **hỏi vặt liên tục** (đẩy quyết định cho user). 4 kỷ luật sau chữa cả hai:

1. **Bảng theo dõi pha — việc ĐẦU TIÊN khi vào skill.** Lập danh sách 7 pha + cổng bằng năng lực todo-list của agent (nếu có), hoặc file `<App>/docs/PHASE_TRACKER.md`. Chép thêm checklist của luồng đang đi từ `references/flow-checklists.md`. Xong mục nào đánh dấu kèm bằng chứng (file/heading). Không có tracker = đang làm mò.
2. **Hỏi theo LÔ ở cổng, không hỏi vặt giữa pha.** Trong pha, gom mọi thắc mắc vào mục "Câu hỏi mở"; đến cổng hỏi user MỘT lượt. Gặp chỗ mơ hồ → áp **mặc định xưởng** (bảng dưới) rồi ghi vào bảng **Assumptions** của BRD để user duyệt cả gói. Chỉ 3 loại việc phải DỪNG HỎI NGAY, không tự quyết: (a) dữ liệu nhạy cảm/chọn tier `isolated`; (b) cắt hay đổi phạm vi MVP; (c) sắp động vào app khách thật đang LIVE (tra `app-inventory.md`).
3. **Tự chấm scorecard trước MỖI cổng.** Liệt kê từng yêu cầu của cổng thành bảng ✅/❌ + bằng chứng. Còn ❌ → tự vá, chưa xin qua cổng. Cảm giác "chắc xong rồi" không phải bằng chứng — bảng mới là bằng chứng.
4. **Không đoán mò** (luật `AGENTS.md`): trước khi khẳng định file/route/cấu hình tồn tại, đọc/grep xác minh thật.

**Mặc định xưởng** (tự quyết + ghi Assumptions, KHÔNG hỏi lại những chuyện này):

| Chuyện | Mặc định |
|---|---|
| Tier đa khách | `shared` (ADR-001, database-per-khách); `isolated` chỉ cho dữ liệu cư dân/công an — muốn chọn phải hỏi |
| UI | kit + palette KeToan/Toka dùng chung, KHÔNG tự đặt màu; hai app khác nhau chỉ ở icon + tên |
| Stack | chốt cứng theo `RULES.md` (React+shadcn+TanStack+RHF/Zod+Recharts / Hono / D1 / R2) — không hỏi "dùng công nghệ gì" |
| Ngôn ngữ UI/lỗi/tài liệu | tiếng Việt |
| Nghiệp vụ phụ trợ | áp đủ Danh sách nghiệp vụ bắt buộc (`references/brd-writing-guide.md` §2), không đợi khách đòi |
| Tên/slug/icon | tự đề xuất theo ngành (tra registry ngành), chốt cùng user ở Cổng 2 |

## Đọc trước (bắt buộc, 1 lần đầu phiên)
1. `C:\AppWeb\AGENTS.md` — điểm vào + 5 luật vàng.
2. `C:\AppWeb\RULES.md` — luật SẮT stack/UI/backend/quy trình (nguồn thẩm quyền).
3. **Bản đồ xưởng: `C:\AppWeb\.claude\skills\appweb-ecosystem\references\app-inventory.md`** — app nào đã có, app nào LIVE với khách thật (đụng vào phải cẩn trọng tối đa), app mẫu để soi code, và nghiệp vụ tương tự đã làm ở app nào (tránh xây trùng — nếu việc thực ra là NHÂN BẢN app có sẵn cho khách mới → chuyển skill `kinh-doanh-app`). Cần bức tranh toàn cảnh hệ sinh thái hay lạc đường → mở skill `appweb-ecosystem`.
4. `C:\AppWeb\docs\ADR_001_POOLED_SAAS_MULTITENANT.md` — **kiến trúc đa khách hiện hành: database-per-KHÁCH** (mỗi khách 1 D1, app = Worker DÙNG CHUNG cắm vào qua D1 REST; 2 tier `shared`/`isolated`). Đọc TRƯỚC khi thiết kế DB/scaffold.
5. `C:\AppWeb\docs\DEFINITION_OF_DONE.md` — checklist "xong".
6. Nếu sửa app CÓ SẴN: `<App>/docs/AI_PROJECT_CONTEXT.md` + `PROJECT_STRUCTURE.md` TRƯỚC khi động vào.
7. Khi cần ý tưởng tính năng: `C:\AppWeb\docs\SAAS_FEATURE_ROADMAP.md`.

> **Mặc định sản xuất (2026-07):** app mới là **SẢN PHẨM SaaS dùng chung** — 1 codebase bán nhiều khách, lên hub `app_catalog` (kairo.vn), tier `shared`. KHÔNG dựng app đặt-riêng-1-khách trừ khi dữ liệu buộc `isolated` (cư dân/công an).

## Đội hình nhiều agent (khi agent chạy có năng lực sinh agent con)

Vì sao: một context làm cả 7 pha sẽ loãng dần — chia agent con giữ từng mảng đủ SÂU; và người phản biện ĐỘC LẬP bắt lỗi tốt hơn người tự viết tự chấm. Không có năng lực sinh agent con → tự làm tuần tự CÙNG checklist, không được bỏ mục nào.

| Pha | Chia thế nào | Chốt lại |
|---|---|---|
| PHA 1 | mỗi lớp từ khóa 1 agent research + 1 agent mổ file khách (7 lát cắt) + 1 agent khảo sát codebase & `app-inventory.md` | 1 lượt tổng hợp + tự chấm cổng research; thiếu lớp/nguồn rởm → chạy vá |
| PHA 2 | chia mảng BRD: actor+ma trận quyền / entity+bảng field (tách file `docs/brd-entities/` nếu >10 entity) / kịch bản per-actor / Screen Spec Card theo cụm màn — **BRD >8 màn (`brd-writing-guide.md` §1.1): mỗi agent viết THẲNG file riêng `docs/brd-screens/<slug>.md`, không đụng file agent khác, xong tự cập nhật dòng bảng chỉ mục** | 1 agent **CRITIC độc lập** chấm Scorecard Cổng 2 + rà Danh sách nghiệp vụ bắt buộc + **đối chiếu MỌI file `docs/brd-screens/*.md` đủ Khối 2b, không dòng nào bỏ trống** — ❌ nào quay lại vá |
| PHA 5 | chia theo màn/module; mỗi agent cầm đúng contract của màn đó + Field Ledger các bảng liên quan | gộp, chạy verify ở PHA 6 |
| PHA 6 | 1 agent QA phân quyền ĐỘC LẬP (không phải agent đã build) + 1 agent đối chiếu nghiệp vụ bắt buộc & polish checklist + **1 agent mở browser xác nhận bằng mắt "4 luật trọng yếu" (3 cột / Kanban-lý do / AI / Lịch sử) — KHÔNG PHẢI agent đã build màn đó** | tổng hợp scorecard Cổng 6 |

Giao việc cho agent con PHẢI kèm: đường dẫn file phải đọc + khuôn đầu ra + tiêu chí tự chấm — agent con **không thừa hưởng context** của bạn, không ghi rõ là nó tự bịa.

## Frontend contracts (bắt buộc khi đặc tả/build UI)

Việc chủ yếu là UI/frontend → dùng skill riêng `appweb-frontend`. Còn đang đi quy trình app-factory: đọc kit `C:\AppWeb\templates\frontend-kit\manifest.json` + `references/frontend-360-contract.md` trước mọi việc frontend, rồi đọc đúng contract theo màn hình:

| Màn/nghiệp vụ | Contract |
|---|---|
| Bảng/danh sách dữ liệu | `references/data-table-contract.md` |
| Form/field liên kết/workflow/autofill | `references/form-workflow-contract.md` |
| Mobile shell/PWA/bottom nav/FAB | `references/mobile-pwa-contract.md` |
| Login/Landing/Dashboard/CRUD/Settings/Danh mục/Import/Order/POS/Appointment/Payment/Inventory/Kanban/AI/3-cột/Lịch sử & vòng đời/Calendar/Mã & đánh số/Tiện VN | `references/screen-catalog-contract.md` |
| **Danh mục / Master Data** (Phòng ban, Chức vụ, Chi nhánh, Lớp học… — field chọn-từ-danh-sách admin tự cấu hình): nhận diện, bảng D1, sidebar, khai báo BRD — ƯU TIÊN HÀNG ĐẦU, rà TRƯỚC khi viết bảng field entity | `references/master-data-contract.md` |
| **POS/F&B** (quán ăn, cà phê, nhà hàng): bàn–order–KDS, modifier/recipe, ca–quỹ, split/move/merge, server-price, thanh toán idempotent, offline queue | `references/pos-fnb-contract.md` — hạt giống dọc ngành, KHÔNG thay research/Field Ledger/contract chung |
| Ảnh chụp/chữ ký/QR sinh mã/OCR-parse gợi ý điền | `references/media-capture-contract.md` |
| In ấn (hóa đơn nhiệt/A4-A5/tem) | `references/print-contract.md`; app có VietQR/đối soát/printer bridge → PHA 5 dùng kit `C:\AppWeb\templates\domain-kits\pos-payments-printing\CONTRACT.md` sau Cổng 3, không copy mã ZIP trực tiếp |
| Thông báo/Zalo Business/nhắc hạn/gia hạn | `references/notify-contract.md` |
| Lớp đẳng cấp (tốc độ/phím tắt/autosave/offline/onboarding/báo cáo so kỳ/bảo mật) | `references/polish-contract.md` — soi ở verify cuối |
| **Backend/server pattern** (middleware chain, scopeWhere, audit, cấp mã atomic, webhook idempotent, notify pipeline + cron, R2 quyền ảnh, AI tool-calling, offline sync, optimistic lock, backup) | `references/backend-contract.md` — đọc ở PHA 3 và PHA 5 |
| **Sổ trường dữ liệu (Field Ledger)** — mỗi bảng 1 ledger, mỗi trường 1 dòng 9 cột; PHA 5 dịch máy móc thành code | `references/field-ledger.md` — artifact BẮT BUỘC của PHA 3 |
| Chi tiết thuận tiện người vận hành (nhập nhanh, tìm 4 số cuối SĐT, dòng tổng ghim, queue duyệt, gộp trùng…) | `references/operator-convenience.md` — rà ở PHA 5, PR ghi số mục đạt |
| Test máy móc từ Field Ledger + pattern backend (counter race, RLS bypass, webhook idempotent, lock 409…) | `references/testing-contract.md` — chạy ở PHA 6 |

Các file này cùng `templates/frontend-kit/` là "screen contract": BRD hoặc code thiếu mục áp dụng = chưa qua cổng UI.

---

## PHA 1 — INTAKE & NGHIÊN CỨU (diện rộng kiểu Deep Research, không tự bịa)
- **Nghiên cứu web (BẮT BUỘC)**: theo phương pháp `references/nghiep-vu-research-pack.md` — 5 lớp từ khóa (nghiệp vụ bản địa / pháp lý / đối thủ / tiếng người dùng / best practice EN); từ khóa cụ thể từng ngành tra bảng "Research pack" cuối file `appweb-frontend/references/industries-*.md` tương ứng. **Tối thiểu 10 nguồn rải đủ 5 lớp** về: nghiệp vụ chuẩn ngành, cấu trúc CSDL tối ưu, lỗi thiết kế thường gặp, chuẩn API RESTful, UX hệ thống đầu ngành. Ghi **Nhật ký tra cứu** nguồn → sự thật rút được.
- **Xoáy nỗi đau + mổ tài liệu khách**: pain-drill 4 nấc; khách đưa file Excel/tài liệu → **mổ đủ 7 lát cắt** (sheet→entity, công thức→rule, màu tô→trạng thái ngầm, pivot→báo cáo, dữ liệu bẩn→validation…) — cả hai trong `nghiep-vu-research-pack.md`; đầu ra là bảng "Sheet/cột → Entity → Rule → Câu hỏi mở" đính vào BRD.
- **Khảo sát cục bộ**: liệt kê thư mục / grep / đọc file kiểm tra cấu trúc, cấu hình, migrations hiện có; **tra `app-inventory.md`** xem nghiệp vụ tương tự đã làm ở app nào — tận dụng làm mẫu hoặc phát hiện việc thật là nhân bản (→ `kinh-doanh-app`).
- **Tra kho tri thức ngành (bước KHỞI ĐỘNG research, KHÔNG thay research web):** chạy `node scripts/kairo-lookup.mjs "<mô tả yêu cầu khách>"` để lấy khung operating-model chuẩn ngành (actors / value_chain / processes / rules / kpis / controls / exceptions / scope_out) + câu hỏi mở làm **checklist chống-bỏ-sót** trước khi web-research. Đây là TÀI LIỆU THAM KHẢO (`references/kairo-encyclopedia/`, 95 ngành) — công cụ **SURFACE, KHÔNG QUYẾT**: nó liệt kê mọi candidate + gợi ý YẾU họ ngành, agent vẫn tự web-research + mổ file khách + chốt ngành ở Cổng 1. `OUT_OF_CATALOG` (ngành chưa có mẫu) là kết quả HỢP LỆ, không phải lỗi — tuyệt đối không để công cụ bịa 1 ngành tự-tin-nhưng-sai (bài học bug phân loại "bếp từ→nhà hàng"). Chi tiết: `references/kairo-encyclopedia/README.md`.
- **Làm rõ yêu cầu**: chốt vấn đề cốt lõi, đối tượng dùng chính, ngữ cảnh vận hành, cách xử lý thủ công hiện tại. Câu hỏi gom hỏi theo lô (Kỷ luật #2).
- **Chốt TIER sớm** (chi phối mọi pha sau): theo `RULES.md` §B + ADR-001 §4 — `shared` (mặc định) hay `isolated` (CHỈ dữ liệu cư dân/công an, phải có lý do ghi vào BRD).
- **Việc ĐƯỢC LÀM**: chạy tool tìm kiếm web/đọc trang; liệt kê/grep/đọc file cục bộ; đặt câu hỏi làm rõ (theo lô).
- **Việc CẤM LÀM**: viết BRD khi chưa đủ 3 lượt tìm kiếm + 10 nguồn; sửa bất kỳ file nguồn nào; chạy scaffold/build/dev.
- **Cổng 1**: đạt ĐỦ "Cổng chất lượng research" (§4 `nghiep-vu-research-pack.md` — định nghĩa chi tiết của cổng, hai nơi là MỘT) + tóm tắt 3-5 dòng định hình bài toán + Nhật ký ≥10 nguồn đủ 5 lớp + **scorecard tự chấm** → user đồng ý rõ ràng mới đi tiếp.

## PHA 2 — BRD (đặc tả 360° "A làm như này, B làm như kia" đến từng component)

Tạo/viết lại `<App>/docs/BRD.md` **đúng khuôn `references/brd-writing-guide.md`** — file đó là ĐỊNH NGHĨA chi tiết của pha này, đọc TRƯỚC khi viết. Tinh thần: **CẤM viết chung chung/tóm tắt khái quát; chuẩn nghiệm thu là một AI/dev khác chưa từng gặp khách đọc xong code đúng không cần hỏi lại.** Cụ thể guide bắt buộc:
- **Nhật ký đọc contract** (guide §0, TRƯỚC TIÊN, trước khi viết bất kỳ mục nào): đọc đủ MỌI contract liên quan + điền bảng, mỗi dòng có rule cụ thể trích dẫn — "đã đọc, ổn" không được tính; luật có sẵn trong `references/` không có nghĩa tự động được áp nếu không dừng lại đọc.
- Đủ **11 mục** đúng thứ tự (Assumptions & Câu hỏi mở → Problem → Goal → Actor → Entities → Flows → Permission Matrix → MVP Screens → Out of Scope → Decided → Định danh sản phẩm).
- **Danh sách nghiệp vụ bắt buộc** (guide §2: phân quyền, thùng rác & bất biến tài chính, audit log, báo cáo, thông báo/ca, barcode, kanban, AI, 3 cột, media/chữ ký/QR, in ấn, nhắc đa kênh, mã tự sinh, calendar, tiện VN, autofill, polish, lịch sử & vòng đời, **danh mục dùng chung — ƯU TIÊN HÀNG ĐẦU, rà TRƯỚC bảng field entity**) — rà TỪNG mục, ghi kết luận áp-dụng-ở-đâu / loại-vì-sao. Không đợi khách đòi.
- Mỗi luồng nghiệp vụ = **kịch bản per-actor** từng bước (Ai → làm gì ở màn/component nào → hệ thống làm gì → ai thấy gì tiếp) + nhánh lỗi từng bước (guide §3).
- Mỗi màn hình = **Screen Spec Card** đủ 6 khối: định danh / layout desktop-mobile riêng / bảng component đến từng component nhỏ nhất / bảng hành động (nút → API → validate → toast/lỗi) / bảng autofill / 7 trạng thái màn hình (guide §4).
- Mỗi entity = bảng field đủ cột kiểu D1 + khóa + ràng buộc + Zod + ý nghĩa (guide §5); ma trận quyền theo TỪNG endpoint, cách ly khách↔khách vật lý theo ADR-001 (guide §6).
- **Việc ĐƯỢC LÀM**: tạo/sửa `<App>/docs/BRD.md` + tài liệu nghiệp vụ phụ trợ trong `docs/`.
- **Việc CẤM LÀM**: viết code JS/TS/Python; chạy `npm install`.
- **Cổng 2**: **Scorecard Cổng 2** (guide §7) toàn ✅ — dán vào cuối BRD và tin nhắn xin duyệt — + user phê duyệt.

## PHA 3 — THIẾT KẾ KỸ THUẬT CHI TIẾT
- **Data Model (theo tier ADR-001):** bảng SQL từ entity BRD; khóa ngoại + UNIQUE chống trùng (vd `payment_webhooks.event_id`).
  - **`shared` (mặc định):** MỌI bảng của app (kể cả auth/nền) sống trong **D1 CỦA KHÁCH** — tiền tố `<app>_*` (vd `ketoan_*`) để nhiều app cắm chung 1 DB khách không đụng tên (ADR §5.1). KHÔNG tách "platform DB" trong app: metadata vận hành (tenants/subscriptions/license…) là của PlatformAdmin.
  - **`isolated`:** giữ mô hình DB riêng/khách, không bắt buộc tiền tố.
- **Data-access layer bắt buộc (ADR §5.2, tier `shared`):** KHÔNG route nào gọi D1 REST trực tiếp — mọi truy vấn qua 1 layer đã bind `customer_db_uuid` (resolve theo session, **fail-closed**). Transport swappable (D1 REST ↔ WFP-binding) không đổi code nghiệp vụ; token chỉ scope D1, chỉ nằm trong layer. Soi bản mẫu tenancy-kit ở app mẫu hiện hành (tra `app-inventory.md`).
- **API Spec**: endpoint RESTful + payload; phân quyền tới từng endpoint theo ma trận BRD.
- **Server patterns theo `references/backend-contract.md`**: kê đủ checklist PHA 3 cuối file — bảng hạ tầng (audit_logs, counters, files, notifications, message_log, ai_logs, payment_webhooks), middleware chain + scopeWhere/audit, 3 cron (nhắc hạn/báo cáo/backup), danh sách AI tool phủ ≥80% nghiệp vụ, `/api/sync` nếu có POS.
- **UI Component Architecture**: map từng màn vào contract (`data-table` / `form-workflow` / `mobile-pwa` / `screen-catalog`); Desktop sidebar thu gọn / Mobile BottomNav + FAB `h-14 w-14` nhô cao.
- **UI = kit + palette KeToan DÙNG CHUNG (KHÔNG chọn màu theo ngành)**: nguyên hệ token Toka/KeToan (primary `#1B4DFF`, đủ light/dark — nguồn DUY NHẤT: `templates/frontend-kit/rules/design-tokens-contract.md` mục "Kairo shared palette"). Tra `appweb-frontend/references/industry-design-registry.md` (+ `industries-*.md`) CHỈ để chốt phần còn được khác theo ngành: **icon/logo + 4 tab BottomNav + FAB + 4 dashboard card + thuật ngữ + màn đặc thù + seed**. Ngành chưa có entry → derive theo registry §5. Trình tự lắp UI ở PHA 5 theo `appweb-frontend/references/ui-build-steps.md`.
- **Sổ trường dữ liệu**: lập **Field Ledger** cho MỌI bảng theo `references/field-ledger.md` (9 cột + state machine cho bảng có status) — artifact chính của pha; PHA 5 chỉ được code đúng theo ledger.
- **Việc ĐƯỢC LÀM**: tạo/sửa tài liệu thiết kế; viết sẵn nội dung migration SQL (văn bản, chưa thực thi).
- **Việc CẤM LÀM**: chạy scaffold/migration; viết code React/Hono.
- **Cổng 3**: Field Ledger đủ mọi bảng + API route + logic quyền server xác định rõ + **scorecard tự chấm** — trước khi gõ dòng code đầu tiên.

## PHA 4 — SCAFFOLD (app mới) / chuẩn bị nhánh (app cũ)
- **App mới — 1 lệnh sinh khung:** `mkdir <App> && cd <App> && node ../templates/scaffold.mjs <slug-kebab> "<Tên App>"` → cấu trúc chuẩn (`src/frontend/` + `src/worker/` Hono `/api/health` thật, wrangler, tsconfig, vite, migrations, docs stub) **kèm sẵn cổng chặn** (verify.mjs + CI + .gitignore). Scaffold đọc dependency đã pin từ `templates/scaffold-dependencies.json`; `npm install` sinh lockfile, kiểm `npm run check && npm run build`, commit lockfile trước khi thêm shadcn/component. Không copy manifest từ app/ZIP khác. Chi tiết: `scaffold-checklist.md` (cùng thư mục skill).
  - ⚠️ **KHOẢNG LỆCH TOOLING ↔ ADR-001 (đừng bỏ qua):** `scaffold.mjs` HIỆN vẫn sinh khung **2-D1 single-tenant CŨ** (`PLATFORM_DB` + `CUSTOMER_DB`); `templates/tenancy-kit` (deliverable P0 của ADR) **CHƯA có**. Nghĩa là: app **`isolated`** → output scaffold ĐÚNG, cứ dùng (`wrangler d1 create` điền id). App **`shared`** (mặc định) → output scaffold **KHÔNG phải kiến trúc đích**: (a) **BÁO user** đang chạm khoảng lệch P0; (b) lấy tenant resolver + data-access layer từ bản mẫu tenancy-kit của app mẫu hiện hành (tra `app-inventory.md` — KHÔNG viết tay lệch bản mẫu); (c) D1/khách do provisioning control-plane tạo — KHÔNG `wrangler d1 create <slug>-customer` per-app; (d) phối hợp lộ trình di trú ADR §7.
  - **UI:** clone kit + palette KeToan (Toka) qua `appweb-frontend` + `platform-kit`; KHÔNG tự đặt màu (PHA 3).
  - **App mẫu KIẾN TRÚC soi code thật:** tra mục "App mẫu" trong `appweb-ecosystem/references/app-inventory.md`. Cổng chặn (verify/CI) luôn lấy từ `templates/` — app mẫu có thể thiếu gate, đừng copy trạng thái thiếu.
- **App CÓ SẴN chưa có cổng chặn:** `cd <App> && node ../templates/activate-gates.mjs` (idempotent). Không tự git init/commit — in ra bước git để người quyết. Thủ công: `CONTRIBUTING.md` mục 5.
- **App cũ, việc mới:** `git switch -c feat/<việc>` (chưa git → CONTRIBUTING mục 5, **hỏi user trước khi git init app khách thật**).
- **Việc ĐƯỢC LÀM**: chạy scaffold/activate-gates; `npm install` + shadcn CLI; wrangler tạo tài nguyên (theo tier ở trên); tạo `.env.local` (đã trong `.gitignore`); git init + commit đầu.
- **Việc CẤM LÀM**: commit `.env.local`/`.dev.vars` lên git; code logic nghiệp vụ.
- **Cổng 4**: có nhánh + `npm run verify` chạy được (dù còn WARN test/lint).

## PHA 5 — BUILD (theo RULES.md, không tự chế)
- Đúng stack: shadcn/ui (`npx shadcn add`, KHÔNG tự dựng lại) + TanStack Table + RHF/Zod + Recharts.
- Đủ rule UI SẮT: desktop/mobile tách biệt (BottomNav+FAB, form full-screen mobile, bảng→card mobile), Ctrl+K, dark mode 3 chế độ, skeleton, empty-state 3 trạng thái, xóa confirm+undo, lỗi tiếng Việt, format qua `shared/format.ts`, lazy-load lib nặng.
- **Code đúng BRD + Field Ledger**: mỗi màn build đúng Screen Spec Card (BRD đã tách file — đọc đúng `docs/brd-screens/<slug>.md` của màn đang build, không cần mở cả BRD.md); mỗi field đúng dòng ledger — ledger nói gì code vậy, muốn khác phải sửa ledger trước (quay lại Cổng 3).
- Đủ Frontend contracts: DataTable selection rail/STT/ảnh/bulk/inline workflow; form link-field ERPNext + nút bước tiếp theo + autofill; mobile BottomNav+FAB+PWA; màn lõi đúng catalog.
- Backend đúng `backend-contract.md`: mọi input qua Zod, error format chuẩn 1 kiểu, scope qua helper, audit cùng transaction, cấp mã counters atomic, webhook idempotent, adapter notify chung.
- Permission enforce **ở SERVER**. Bản ghi nhạy cảm/cư dân: bất biến "không xóa cứng".
- Commit nhỏ Conventional Commits trên nhánh. **KHÔNG commit thẳng `main`.**
- **Việc ĐƯỢC LÀM**: code React/Hono; migration D1 cục bộ; `npm install` lib mới (giải trình lý do).
- **Việc CẤM LÀM**: tự viết lại component đã có trong shadcn/ui; hardcode key/secret; commit thẳng `main`.

## PHA 6 — VERIFY (cổng chặn cứng) + QA
- `npm run verify` → **XANH mọi gate bắt buộc** (typecheck web+worker + build + secret-scan + audit không CRITICAL).
- QA browser thật: luồng chính + **tài khoản quyền thấp + gọi thẳng API bypass UI** (biến thành integration test — `docs/TESTING_STRATEGY.md`).
- **Test cách ly cross-customer (BẮT BUỘC app `shared`, ADR §5.5)**: khách A KHÔNG BAO GIỜ resolve sang `customer_db_uuid` khách B; resolve sai/thiếu → **fail-closed**. Đưa vào gate `verify`, không chỉ QA tay. App `isolated` bỏ qua.
- Test máy móc từ Field Ledger + bộ pattern `references/testing-contract.md` (mỗi pattern có ví dụ đích danh).
- **Đối chiếu Danh sách nghiệp vụ bắt buộc** (`brd-writing-guide.md` §2): rà từng mục áp dụng — có nghiệp vụ mà thiếu là chưa qua cổng; chạy checklist cuối `polish-contract.md` + checklist PHA 3 của `backend-contract.md` + rà `operator-convenience.md` (PR ghi số mục đạt).
- **Bằng chứng UI**: screenshot từng màn chính ở 390/412/768/1280 (luật tách desktop/mobile + autofix của `frontend-360-contract.md`) đính vào PR.
- **Bằng chứng UI 4 luật trọng yếu (BẮT BUỘC TỪ ĐẦU, không được bỏ qua, không tự chấm bằng suy luận từ code)**: mở app THẬT trên browser — không phải đọc code rồi đoán — xác nhận bằng mắt + screenshot riêng cho từng mục áp dụng: (a) màn bảng bấm dòng có thật sự ra layout 3 cột (mục Layout 3 cột); (b) Kanban (nếu entity có) có thật sự mở dialog chip-lý-do khi đổi giai đoạn — thử cả board tần suất cao lẫn bước lùi/hủy (mục Kanban/Pipeline); (c) điểm AI trong form/bảng có thật sự RENDER đúng vị trí đã kê trong BRD, không chỉ tồn tại trong code (mục Tích hợp AI); (d) Detail page có thật sự có tab/khối Lịch sử đúng pattern, hiện đúng mốc + lý do đã chọn (mục Lịch sử & vòng đời entity). Màn không áp dụng mục nào → ghi rõ "không áp dụng — lý do", không được bỏ trống. Chi tiết kịch bản: `references/testing-contract.md` §3.
- **Việc ĐƯỢC LÀM**: chạy verify; viết/chạy unit + integration + E2E test; test quyền bằng tool gọi REST trực tiếp.
- **Việc CẤM LÀM**: mở PR/deploy khi `verify` đỏ bất kỳ gate bắt buộc nào.
- **Cổng 6**: verify xanh + QA phân quyền đạt + (app `shared`) test cách ly xanh + đối chiếu nghiệp vụ bắt buộc đủ + bộ screenshot + **bằng chứng UI 4 luật trọng yếu đủ (thiếu = KHÔNG qua cổng dù mọi mục khác xanh hết)** + **scorecard tự chấm**. Đỏ/thiếu = quay lại PHA 5, KHÔNG mở PR.

## PHA 7 — DOCS + PR/RELEASE
- Cập nhật **cùng lượt**: `AI_PROJECT_CONTEXT.md` + `PROJECT_STRUCTURE.md` + `changelog.md`. Tài nguyên mới (D1/R2/secret) → `.env.local` + note, KHÔNG file công khai.
- Mở PR vào `main`, dán **Definition of Done** đã tick, CI xanh → merge (squash).
- Release theo `docs/RELEASE_AND_OPS.md`: staging → smoke → production → smoke. Tag + changelog + đường rollback.
- **Publish lên hub (app = sản phẩm bán được):** prod xanh → entry `app_catalog` (slug, tên, ngành, mô tả, icon) + bật `is_public`/`is_active` + entry registry ngành (icon/tab/thuật ngữ, KHÔNG màu); ghi `docs/KAIRO_PLATFORM_ROADMAP.md`. Bật app cho TỪNG khách = entitlement + chạy migration app vào D1 khách, **gate enforce ở server** (ADR §6) — việc của control-plane, chuyển skill `saas-platform`.
- **Việc ĐƯỢC LÀM**: cập nhật docs; push nhánh phụ + PR + DoD; deploy staging/production; backup dữ liệu từ xa.
- **Việc CẤM LÀM**: deploy Production chưa backup; hoãn tài liệu sang đợt sau.

---

## Checklist chi tiết theo loại việc

Xác định luồng (A: app mới / B: tính năng lớn / C: nhỏ-bugfix / D: hotfix) rồi mở `references/flow-checklists.md` — chép checklist của luồng vào PHASE_TRACKER và đi đủ từng ô. Luồng C/D được rút gọn pha, nhưng verify + tài liệu KHÔNG BAO GIỜ rút.

## Nguyên tắc chống lệch chuẩn
- **Gated Process — không tự chuyển pha**: chưa xong pha + chưa được user duyệt rõ ràng ("Duyệt", "Đồng ý", "Proceed"…) thì không scaffold/không code. Vi phạm → code tự sinh coi như vô hiệu, viết lại. (Hỏi ÍT nhưng hỏi ĐÚNG CHỖ: gom câu hỏi về cổng — xem Kỷ luật thi hành #2.)
- **Không tự chế** thứ đã có: component (shadcn), bảng (TanStack), form (RHF), gate (verify.mjs), CI (templates). Thiếu thì lấy từ `templates/`/registry.
- **Không để nợ tài liệu/test.** Docs cập nhật cùng lượt; test thiếu → ghi rõ ở PR là món nợ có kế hoạch.
- **Rule không ví dụ là rule chưa xong.** Rule mới thêm vào contract phải kèm ≥1 ví dụ cụ thể.
- Mọi dẫn chiếu file trong skill là nguồn thẩm quyền — skill và file thật lệch nhau → **tin file thật**, báo user cập nhật skill.
- **Tu chính skill này**: theo hiến chương `C:\AppWeb\.claude\skills\CANON.md` — sửa bản chuẩn trước, chạy `node scripts/check-canon.mjs` đồng bộ con trỏ, commit vào repo canon `C:\AppWeb`.
