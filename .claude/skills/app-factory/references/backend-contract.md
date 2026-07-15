# Backend Contract — pattern server Hono/D1/R2 cho các nghiệp vụ bắt buộc

Frontend có contract từng màn hình; file này là contract phía SERVER — mỗi app không được tự chế lại các pattern dưới. Số "mục N" trong các heading dưới trỏ vào **Danh sách nghiệp vụ bắt buộc** ở `brd-writing-guide.md` §2. Stack cơ bản (Hono, D1, R2, session) theo `C:\AppWeb\RULES.md` mục "Backend + Deploy". **DB theo tier ADR-001:** `isolated` = 2 D1 platform/customer (như cũ); `shared` (mặc định) = bảng `<app>_*` trong **D1 của khách** truy cập qua **data-access layer** (xem `SKILL.md` PHA 3-4). Các pattern dưới độc lập với tier — chỉ khác chỗ D1 nằm ở đâu và truy cập bằng gì. Đọc ở PHA 3 (thiết kế) và PHA 5 (build).

## Middleware chain chuẩn (mọi route nghiệp vụ)

Thứ tự cố định: `auth` (session cookie httpOnly) → `permission` (role + row-scope) → handler (`Zod validate` → nghiệp vụ trong transaction → `audit`) → error handler chung.

- **Zod validate MỌI input** (body, query, params) — schema đặt cạnh route, type share với frontend. Không có route nào nhận input thô.
- **Error format chuẩn một kiểu**: `{ error: { code, message } }` — `message` là tiếng Việt hiển thị được luôn; map code→câu ở MỘT chỗ; không bao giờ lộ stack/SQL ra response.
- **Row-level security bằng helper**: `scopeWhere(session)` trả điều kiện scope **TRONG 1 khách** (chi nhánh/kho/owner/ca) — mọi query đi qua helper, CẤM viết tay điều kiện scope từng route (quên một chỗ là thủng cả app). **Cách ly khách↔khách KHÔNG nằm ở đây** — nó là **vật lý** (mỗi khách 1 D1 + data-access layer resolve `customer_db_uuid` fail-closed, ADR-001), KHÔNG phải cột `tenant_id` trong query.

## Audit log (mục 3 BRD)

- Bảng `audit_logs(id, actor_id, action, entity, entity_id, before_json, after_json, ip, created_at)`.
- Ghi trong CÙNG transaction với thao tác (thao tác thành công mà thiếu audit = bug chặn PR); helper chung `audit(c, action, entity, before, after)`.
- Audit không sửa, không xóa; hiển thị ở trang audit + timeline trên từng bản ghi.

## Cấp mã tự động (mục 13)

- Bảng `counters(key TEXT PRIMARY KEY, value INTEGER)`; key = `<loại>` hoặc `<loại>:<năm>` khi reset năm.
- Cấp số bằng `UPDATE ... SET value = value + 1 ... RETURNING` trong transaction/batch — CẤM SELECT rồi +1 (race 2 người tạo cùng lúc = trùng mã).
- Form lấy "mã dự kiến" qua endpoint preview; số CHÍNH THỨC cấp lúc lưu. Void/hủy giữ nguyên số (đổi trạng thái, không DELETE).

## Soft-delete & thùng rác (mục 2)

- `deleted_at` trên bản ghi thường; mọi SELECT nghiệp vụ đi qua helper tự lọc `deleted_at IS NULL`; trang thùng rác = restore (set NULL).
- Bảng tài chính/giao dịch/cư dân: KHÔNG DELETE dưới mọi hình thức — chỉ trạng thái `voided`/bút toán điều chỉnh.

## Webhook & đối soát ngân hàng (mục 15)

- Bảng `payment_webhooks(provider, event_id, payload, status, created_at, UNIQUE(provider, event_id))` — **idempotent**: event đã có thì trả 200 bỏ qua, không xử lý 2 lần.
- Verify chữ ký/secret của nhà cung cấp trên **raw request body** trước khi parse hoặc tin payload. Sau đó phải **claim/INSERT khóa unique trước mọi side effect**; callback thua unique trả 200 no-op. CẤM `SELECT` kiểm trùng → update payment/order → mới `INSERT`, vì hai callback đồng thời có thể cùng cập nhật.
- Khớp nội dung chuyển khoản = mã đơn (chuẩn VietQR) → cập nhật thanh toán trong transaction + audit; lệch số tiền/không khớp mã → đẩy vào hàng đợi đối soát (màn 3 cột) chờ người xác nhận.
- PHA 5 có thể dùng parser DTO trung lập trong `C:\AppWeb\templates\domain-kits\pos-payments-printing\CONTRACT.md`; parser **không** thay provider signature adapter, transaction D1, idempotency hay audit.

**Ví dụ đúng:** hai callback cùng `(sepay, 92704)` → một request claim được event rồi ghi allocation/order/audit; request kia trả 200 no-op. **Ví dụ sai:** cả hai `SELECT` chưa thấy event rồi cùng đánh dấu order paid trước khi một `INSERT` thất bại.

## Notification pipeline (mục 12)

- Bảng `notifications` (in-app, có `read_at`, deep-link) + `message_log(channel, to, template, rendered, status, cost, error, created_at)`.
- **Adapter interface chung** `send(channel, to, template, vars)` — mỗi kênh 1 file (`notify/zalo.ts`, `sms.ts`, `email.ts`, `push.ts`); app chưa nối kênh nào thì adapter đó trả "chưa kết nối" và tin rơi về in-app.
- Retry có giới hạn + backoff; log đủ để trả lời "tin đó đã tới khách chưa".
- **Cron (Cloudflare Cron Triggers)** chuẩn 3 khung: sáng (quét hạn T-7/T-3/T-1, công nợ — gộp 1 tin/khách/ngày), tối (báo cáo cuối ngày cho owner), đêm (backup — dưới).

## R2 & media (mục 10)

- Route upload chung: validate mime + size, nén đã làm ở client, key `<entity>/<record-id>/<uuid>.<ext>`, metadata vào bảng `files(key, entity, entity_id, uploader_id, created_at)`.
- Đọc file qua route có permission check (hoặc signed URL TTL ngắn) — bucket KHÔNG public; trừ tài nguyên cố ý công khai (menu QR, trang truy xuất).
- Ảnh bằng chứng gắn chứng từ đã chốt: từ chối mọi request xóa/ghi đè ở server.

## AI server-side (mục 8)

- **Tool-calling**: mỗi tool = một hàm server nhận `session` → tự đi qua `scopeWhere` (AI không bao giờ thấy quá quyền người hỏi); endpoint `/api/ai/ask` nhận câu hỏi → chọn tool → trả lời kèm nguồn (kỳ, bộ lọc).
- Bảng `ai_logs(user_id, question, tool, tokens, created_at)` — theo dõi chi phí + câu hỏi chưa phủ để bổ sung tool.
- Model gọi qua Workers AI / AI Gateway; timeout + giới hạn dòng kết quả; nếu bật chế độ AI sinh SQL: connection read-only + whitelist bảng/cột + server tự chèn scope — không nhờ model tự giác.

## Offline sync & chống sửa đè (mục 17)

- Endpoint batch `/api/sync`: nhận hàng đợi thao tác từ client (mỗi op có `client_op_id` idempotency — op đã xử lý thì bỏ qua), xử lý tuần tự, trả kết quả từng op để client gạch hàng đợi.
- **Optimistic lock**: mọi UPDATE nghiệp vụ kèm `updated_at` client đang giữ — lệch thì trả 409 + bản ghi mới nhất để UI hiện cảnh báo sửa đè.

## Xuất toàn bộ dữ liệu (mục 15)

- Endpoint export-all (chỉ owner): xuất mọi bảng nghiệp vụ ra xlsx/zip; ghi audit; rate-limit chặt (1 lần/giờ đủ dùng).

## An toàn chung

- Rate limit login + endpoint nhạy cảm; khóa tạm sau N lần sai.
- Session cookie `httpOnly + Secure + SameSite`; hash mật khẩu bcrypt/argon2; không mật khẩu mặc định cố định (theo luật owner).
- **Backup cron hằng đêm**: export D1 → R2, giữ N bản gần nhất — đây là cái đứng sau dòng "Dữ liệu sao lưu tự động hằng ngày" của `polish-contract.md`, cấm ghi suông.
- `/api/health` kiểm được DB thật (SELECT 1 — `isolated`: cả 2 DB; `shared`: qua data-access layer trên D1/khách), trả version.

## Checklist PHA 3 (thiết kế phải kê đủ)

- [ ] Middleware chain + helper `scopeWhere`/`audit` dùng chung.
- [ ] Bảng hạ tầng: `audit_logs`, `counters`, `files`, `notifications`, `message_log`, `ai_logs` (+ `payment_webhooks` nếu có thu tiền).
- [ ] 3 cron: nhắc hạn sáng / báo cáo tối / backup đêm.
- [ ] Danh sách adapter notify + danh sách AI tool theo từng module (phủ ≥80% nghiệp vụ).
- [ ] `/api/sync` + optimistic lock nếu app có POS/làm việc hiện trường.
- [ ] Endpoint export-all cho owner.
