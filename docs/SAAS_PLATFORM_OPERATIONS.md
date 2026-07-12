# SaaS Platform Operations — PlatformAdmin, Billing, Tenant Lifecycle

> Tài liệu vận hành cho tầng **control plane** của AppWeb (bán hàng + quản nhiều khách kiểu VPS/hosting panel).
> RULE bắt buộc: `RULES.md` mục "PlatformAdmin, Billing, Dunning & Tenant Lifecycle — RULE SẮT". Quy trình làm: skill **`saas-platform`**.
> Ràng buộc: chạy trên Cloudflare Worker + D1 + R2 (không Postgres/Redis). Tiếng Việt. **KHÔNG secret thật trong file này.**

## 1. Kiến trúc: control plane + nhiều tenant instance

> ⚠️ **CẬP NHẬT 2026-07-12 (ADR-001 — `docs/ADR_001_POOLED_SAAS_MULTITENANT.md`):** mặc định thương mại đổi từ *single-tenant instance/khách* sang **pooled multi-tenant theo tier** — 1 Worker chung (FE+BE) trên wildcard `*.kairo.vn`, `isolation_mode` per-tenant: `pooled` (D1 chung + `tenant_id`) hoặc `dedicated` (D1 riêng qua D1 REST). Sơ đồ dưới mô tả mô hình CŨ, nay chỉ còn đúng cho tier `dedicated`. Chi tiết TO-BE ở ADR-001.

```
                 ┌─────────────────────────────┐
                 │        PlatformAdmin         │  control plane (Worker + PLATFORM DB riêng)
                 │  tenants/plans/subs/invoices │  quản metadata vận hành, KHÔNG chứa dữ liệu nghiệp vụ khách
                 │  billing/dunning/provisioning│
                 └───────────────┬─────────────┘
        HMAC internal API (X-Platform-*)  │  (health/usage/license/version/reset-pw/apply-license/maintenance)
        ┌────────────────┬───────────────┼───────────────┬────────────────┐
   ┌────▼─────┐     ┌────▼─────┐    ┌────▼─────┐    ┌────▼─────┐
   │ Khách A  │     │ Khách B  │    │ Khách C  │ …  mỗi khách = 1 Worker + CUSTOMER_DB riêng + R2 riêng + domain riêng + license riêng
   │ instance │     │ instance │    │ instance │    (single-tenant: cô lập hạ tầng, không rò chéo)
   └──────────┘     └──────────┘    └──────────┘
```
- **Mặc định (từ ADR-001):** pooled multi-tenant theo tier — `pooled` dùng row-level `WHERE tenant_id=?` trên D1 chung (app SME); `dedicated` giữ cách ly vật lý D1 riêng/khách (nhóm nhạy cảm: CSDB/QuanLyLuuTru/KeToan). Sơ đồ single-tenant ở trên chỉ còn đúng cho tier `dedicated`.
- PlatformAdmin **không đọc thẳng DB khách** nếu không cần — lấy usage/health/version qua HMAC internal API.

## 2. Data model tối thiểu (PLATFORM DB)

Cột gợi ý (thêm bớt theo nhu cầu; mọi bảng nên có `id`, `created_at`, `updated_at`):

| Bảng | Cột chính |
|---|---|
| `tenants` | id, code(slug), name, contact_email, contact_phone, status(lifecycle), plan_id, notes |
| `app_catalog` | id, key, name, description, repo, current_version, template_ref |
| `app_instances` | id, tenant_id, app_key, worker_name, version, deploy_status, health_status, customer_db_id, platform_db_id, r2_prefix |
| `tenant_domains` | id, tenant_id, domain, is_primary, verified_at |
| `tenant_resources` | id, tenant_id, kind(d1\|r2\|kv\|secret\|domain\|worker), identifier, meta_json |
| `plans` | id, key, name, price_amount, currency, period(month\|year), is_active |
| `plan_features` | id, plan_id, feature_key, value_json |
| `subscriptions` | id, tenant_id, plan_id, status, current_period_start, current_period_end, cancel_at_period_end |
| `invoices` | id, tenant_id, subscription_id, number, status(draft\|issued\|paid\|overdue\|void\|refunded), amount, currency, issued_at, due_at, paid_at |
| `invoice_items` | id, invoice_id, description, qty, unit_amount, amount |
| `payments` | id, tenant_id, invoice_id, method(gateway\|bank_transfer), status(pending\|succeeded\|failed\|refunded), amount, currency, gateway_ref, paid_at |
| `payment_webhooks` | id, provider, event_id **(UNIQUE)**, payload_json, status, processed_at |
| `tenant_licenses` | id, tenant_id, features_json(maxUsers/maxStorageMb/enabledModules/enabledFeatures/expiresAt/readOnly/suspended/maintenanceMode), issued_at, expires_at, signature |
| `tenant_usage_snapshots` | id, tenant_id, captured_at, users_count, storage_mb, records_count, extra_json |
| `tenant_lifecycle_events` | id, tenant_id, from_status, to_status, reason, actor, created_at |
| `deploy_jobs` | id, tenant_id, app_key, target_version, status(pending\|deploying\|healthy\|failed\|rolled_back), started_at, finished_at, log_ref |
| `migration_runs` | id, tenant_id, migration_name, status(pending\|applied\|failed\|rolled_back), applied_at |
| `backup_jobs` | id, tenant_id, kind(manual\|scheduled\|pre_migration\|pre_terminate), status, file_key(r2), size_bytes, created_at |
| `support_tickets` | id, tenant_id, app_instance_id, subject, status(open\|pending\|resolved\|closed), priority(low\|normal\|high\|urgent), assignee, created_by |
| `ticket_messages` | id, ticket_id, author, author_type(customer\|staff), body, internal(bool), created_at |
| `ticket_attachments` | id, ticket_id, message_id, file_key(r2), name, size |
| `notification_logs` | id, tenant_id, channel(email\|in_app\|zalo\|sms), event_key, dedup_key **(UNIQUE)**, status, sent_at |
| `platform_audit_logs` | id, actor, actor_role, action, tenant_id, target, reason, ip, user_agent, meta_json, created_at |

## 3. Tenant lifecycle — máy trạng thái

```
 trial ──(thanh toán)──► active ──(hóa đơn overdue)──► past_due ──► grace ──► limited ──► suspended
   │                        ▲  ▲                                                  │            │
   │(hết hạn trial)         │  └──────────(payment succeeded, KHÔNG manual_hold)──┴────────────┘
   ▼                        │
 limited/cancelled          │(customer hủy)
                            └──► cancelled ──(hết kỳ + backup)──► terminated
 manual_hold ◄──(admin giữ tay, bất kỳ lúc nào)──  ; manual_hold ──► active CHỈ sau khi review (payment KHÔNG tự mở)
```
- `limited` = chỉ đọc (chặn tạo mới/upload). `suspended` = user thường bị khóa, owner thấy màn gia hạn. `terminated` = ngừng SAU khi backup/export.
- Mọi cạnh → ghi `tenant_lifecycle_events` + `platform_audit_logs`. `payment succeeded` áp về `active` từ mọi state nợ TRỪ `manual_hold` (xem §4).
- **Owner KHÔNG BAO GIỜ bị lockout:** enforce license ở tenant PHẢI whitelist owner/admin cho route **màn gia hạn + đổi mật khẩu** kể cả khi `suspended`/`limited`/`manual_hold` (bất khả xâm phạm). `manual_hold` vẫn cho owner thấy trang thông báo + kênh liên hệ (không màn trắng). PlatformAdmin có nút "gửi lại reset-link owner".
- **`terminated` là THỦ CÔNG (super_admin), có gate cứng:** chỉ chuyển được khi `backup_jobs kind=pre_terminate status='succeeded'` (kiểm `file_key` + `size_bytes>0` trên R2) — backup fail → server CHẶN. Có `terminated_scheduled_at = cancel + N ngày` (grace countdown, khách reactivate được). **App cờ "dữ liệu vĩnh viễn" (công an/cư dân): CẤM terminate tự động — bắt buộc export + xác nhận 2 người/2FA.** Sau `terminated` giữ backup R2 tối thiểu X ngày (cột `retained_until`) rồi mới purge.
- **`manual_hold`:** lưu `tenant.pre_hold_status` khi vào hold; ra khỏi hold do **super_admin review thủ công** (KHÔNG phải payment) — chọn về `active` (đã trả/miễn) HOẶC về `pre_hold_status` nếu vẫn nợ (không hard-code đích = active). Vào/ra hold ghi `tenant_lifecycle_events` (nội bộ, không nhất thiết báo khách).

## 4. Billing / Dunning flow

**Chu kỳ hóa đơn:** issue invoice (T-… trước hết hạn) → gửi (status `issued`) → khách trả (gateway/bank) → webhook/đối soát → `paid` → gia hạn subscription + license → unsuspend nếu cần.

**Webhook idempotent (thứ tự CHỐNG double-credit):** verify chữ ký provider (server-side, KHÔNG tin frontend) → **`INSERT payment_webhooks(event_id UNIQUE, status='received')` là BƯỚC ĐẦU TIÊN** (dùng chính lỗi UNIQUE làm hàng rào idempotency — INSERT trùng → dừng, trả **200** để provider ngừng retry, KHÔNG credit). Chỉ khi INSERT thành công mới: ghi payment → **credit theo NGHIỆP VỤ có guard**: `UPDATE invoices SET status='paid' WHERE id=? AND status!='paid'` (chỉ credit khi `rowcount=1`) → gia hạn subscription/license → unsuspend (theo rule manual_hold dưới) → audit. D1 không có transaction SERIALIZABLE giữa invocation nên KHÔNG dựa "1 giao dịch idempotent" — phải dùng UNIQUE-insert + rowcount-guard.

**Manual_hold + đã thanh toán (chống kẹt tiền):** nếu webhook `succeeded` tới khi tenant đang `manual_hold`: VẪN ghi payment (không mất tiền) nhưng set `payments.needs_review=1`, **KHÔNG tự unsuspend**, tự tạo `support_ticket` priority=high gán billing_admin + notify "đã nhận thanh toán, đang đối soát". Customer Portal **khóa nút gia hạn + banner "tài khoản đang tạm giữ, liên hệ hỗ trợ"** khi `manual_hold`. Admin review xong → unsuspend hoặc refund (`payments.status=refunded`). Có danh sách "đã trả nhưng còn hold" cho admin.

**Áp thanh toán về active (mọi state nợ):** `payment succeeded` (ngoài `manual_hold`) đưa tenant về `active` từ **BẤT KỲ** state nợ nào (`past_due`/`grace`/`limited`/`suspended`) — 1 hàm `applyPaymentSuccess()` set `active` + clear `readOnly`/`suspended` của license đồng bộ, KHÔNG xử lẻ từng state (tránh kẹt ở past_due/limited dù đã trả). **Auto-unsuspend CHỈ cho tenant bị khóa vì `reason=overdue/past_due`;** khóa vì lý do vận hành phải mang cờ riêng/chuyển `manual_hold`, payment KHÔNG tự gỡ.

**Dunning (nhắc nợ):** Cron Trigger:
- Trước hạn: T-7 / T-3 / T-1. Sau hạn: D+1 / D+3 / D+7. Nội dung: số tiền, ngày hết hạn, hậu quả ("D+7: chuyển chỉ-đọc"). Lịch tùy chỉnh theo plan/tenant.
- **`dedup_key = tenant_id + ':' + subscription_id + ':' + current_period_end + ':' + milestone`** (KÈM chu kỳ) — nếu chỉ `tenant:milestone` thì kỳ 2 trở đi bị chặn vĩnh viễn, khách âm thầm quá hạn. Mỗi kỳ sinh key mới, vẫn chống spam trong cùng kỳ.
- **Timezone + bù lỡ:** lưu `due_at` UTC nhưng so mốc dunning/quá hạn cắt theo **ngày lịch Asia/Ho_Chi_Minh** (Cron Cloudflare chạy UTC, lệch 7h = sớm/muộn 1 ngày). Cron **idempotent + declarative**: mỗi lần chạy quét TẤT CẢ tenant có mốc `<= hôm nay` mà `notification_logs`/`lifecycle_events` CHƯA xử lý — KHÔNG giả định "chạy đúng ngày"; miss 1 ngày thì hôm sau vẫn bắt kịp.
- Chuyển lifecycle theo mốc: quá hạn → `past_due` → (grace) → `limited` → `suspended` (so `due_at` với `now`, không theo "đã chạy cron ngày đó chưa").

## 5. Provisioning flow (auto, như panel VPS)

```
order/subscription PAID
  → tạo tenants row (status=trial|active)
  → chọn app template (app_catalog)
  → tạo D1 (customer + platform-ref) + R2 (bucket/prefix)          [provisioning]
  → seed owner: mật khẩu NGẪU NHIÊN hoặc reset-link 1 lần
  → gán license (tenant_licenses)
  → gán domain (tenant_domains, verify)
  → deploy app (deploy_jobs)                                        [deployed]
  → chạy migration (migration_runs)
  → health check /api/platform/health                              [healthy]
  → gửi email bàn giao (URL + hướng dẫn đặt mật khẩu)
  → ghi platform_audit_logs
```
- Trạng thái provisioning: `pending → provisioning → deployed → healthy | failed | rolled_back`.
- **Fail bất kỳ bước nào → rollback SẠCH** (xóa D1/R2/domain đã tạo dở, set `rolled_back`) — không để tenant nửa vời. Mỗi bước ghi tiến độ để resume/khôi phục.
- **KHẢ THI (quan trọng):** Cloudflare KHÔNG cho tạo D1/R2/deploy Worker mới **từ trong Worker runtime bằng binding**. Bước tạo hạ tầng gọi **Cloudflare REST API** (`POST /accounts/{id}/d1/database`, `/r2/buckets`, `/workers/scripts`) HOẶC pipeline **wrangler ở CI** — **API Token account-level để ở môi trường provisioning RIÊNG, KHÔNG nhét chung Worker phục vụ khách** (token account-level trong Worker khách = rủi ro chiếm cả account). Mặc định thực tế = **"bán tự động"**: hạ tầng tạo bằng CI/script, PlatformAdmin điền `app_instances`/`tenant_resources` + gán license + gửi bàn giao. Đừng vẽ full-auto tạo-hạ-tầng-trong-runtime (bất khả thi).

## 6. Security — HMAC internal API (spec)

Endpoint tenant (không public): `GET /api/platform/{health,usage,license,version}` · `POST /api/platform/{reset-password,apply-license,maintenance-mode}`.

**Header:** `X-Platform-Tenant`, `X-Platform-Timestamp` (unix giây), `X-Platform-Nonce` (random ≥16 byte), `X-Platform-Signature`.

**Ký (cả PlatformAdmin lẫn tenant tính giống hệt):**
```
bodyHash  = hex(SHA256(rawBody))                       // "" body → hash chuỗi rỗng
canonical = METHOD + "\n" + PATH + "\n" + TENANT + "\n" + TIMESTAMP + "\n" + NONCE + "\n" + bodyHash
signature = hex(HMAC_SHA256(PLATFORM_HMAC_SECRET, canonical))
```
**Verify ở tenant (thứ tự chặt):**
1. Có đủ 4 header (+ `X-Platform-Key-Id` khi rotate)? thiếu → 401.
2. `|now - timestamp| ≤ 300s`? quá cửa sổ → 401 (chống replay theo thời gian).
3. **Chống replay nonce = INSERT NGUYÊN TỬ trên D1, KHÔNG check-then-act, KHÔNG KV** (KV eventual-consistent → cửa sổ replay). Bảng `seen_nonces(nonce TEXT PRIMARY KEY, tenant, expires_at)`; verify = chạy `INSERT INTO seen_nonces(...)` TRƯỚC khi xử lý — nếu ném lỗi UNIQUE/PK → 401 replay ("nhận nonce" và "từ chối trùng" là CÙNG 1 câu lệnh, chống đua 2 invocation/2 PoP). `expires_at = timestamp + 300s`; cron dọn nonce hết hạn (D1 không tự TTL).
4. Verify chữ ký bằng **`crypto.subtle.verify('HMAC', key, sigBytes, canonicalBytes)`** (trả boolean, constant-time nội bộ) — **KHÔNG tự so chuỗi hex** (`a===b` không constant-time). Lệch → 401.
5. Hợp lệ → xử lý; action nhạy cảm (reset-password/apply-license/maintenance) → ghi audit ở tenant.

**Hai khóa KHÁC NHAU (RẤT QUAN TRỌNG):**
- **Transport** = `PLATFORM_HMAC_SECRET` đối xứng **per-tenant** (tenant Worker giữ), chỉ để ký/verify request HMAC. KHÁC secret auth người dùng.
- **License** = ký bằng khóa **BẤT ĐỐI XỨNG (Ed25519)** — PlatformAdmin giữ **private**, tenant chỉ giữ **public** để verify `tenant_licenses.signature`. **Tenant Worker KHÔNG BAO GIỜ tự phát hành được license.** Nếu ký license bằng chính secret transport (đối xứng tenant đang giữ), kẻ lộ secret 1 tenant sẽ **tự ký license giả** (suspended=false, expiresAt=2099, quota vô hạn) → vô hiệu toàn bộ enforce. Do đó blast-radius khi lộ transport secret 1 tenant = tối đa DoS/gọi endpoint tenant đó, KHÔNG leo thang forge license.

**Rotation secret transport (2-khóa overlap):** tenant giữ đồng thời `..._CURRENT` + `..._PREVIOUS`, verify chấp nhận khớp 1 trong 2 trong cửa sổ 24–48h; đẩy khóa mới làm CURRENT (cũ thành PREVIOUS) → PlatformAdmin ký bằng mới → hết cửa sổ xóa PREVIOUS. Header `X-Platform-Key-Id` (kid — KHÔNG phải secret, log được) để biết khóa nào dùng khi điều tra.

**Phòng vệ chiều sâu POST nhạy cảm** (reset-password/apply-license/maintenance): rate-limit chặt (vài lần/giờ/tenant) + alert khi vượt; allowlist IP nguồn = egress PlatformAdmin (hoặc Cloudflare Access/mTLS trước Worker) để secret rò 1 mình chưa gọi được từ ngoài; **KHÔNG log** signature/secret/nonce/**mật khẩu tạm/reset-token** ở bất kỳ đâu (kể cả `platform_audit_logs.meta_json`, `notification_logs`).

## 7. Reset mật khẩu tenant admin (từ PlatformAdmin)
- KHÔNG xem mật khẩu cũ. `super_admin`/`support` (có quyền) + **bắt buộc reason** → PlatformAdmin gọi `POST /api/platform/reset-password` (HMAC) → tenant tạo **reset-link 1 lần** hoặc **mật khẩu tạm ngẫu nhiên**, set cờ **bắt đổi mật khẩu lần đăng nhập sau**.
- **Token/mật khẩu tạm là SECRET:** TTL ngắn (30–60 phút); **consume nguyên tử** `UPDATE ... WHERE token=? AND used=0` (chỉ tiến hành khi `rowcount=1` — chống 2 request cùng dùng 1 link đặt 2 mật khẩu); mỗi lần reset mới **vô hiệu mọi token/mật khẩu tạm chưa dùng** của user đó; mật khẩu tạm chỉ lưu **hash** (không plaintext).
- **CẤM log giá trị:** mật khẩu tạm/reset-token/URL token **KHÔNG được ghi** vào `platform_audit_logs.meta_json`, `notification_logs`, hay response được audit. Giá trị gửi THẲNG cho owner tenant qua email owner, **KHÔNG trả về control-plane/actor**; response HMAC chỉ trả flag "đã gửi". Audit chỉ ghi ai/lý do/khi nào cấp + khi nào consume.

## 8. RBAC PlatformAdmin (ma trận tối giản)

| Hành động | super_admin | operator | billing_admin | support | viewer |
|---|:-:|:-:|:-:|:-:|:-:|
| Xem tenant/usage/audit | ✓ | ✓ | ✓ | ✓ | ✓ |
| Provision/deploy/migration | ✓ | ✓ | ✗ | ✗ | ✗ |
| Sửa plan/giá | ✓ | ✗ | ✓ | ✗ | ✗ |
| Tạo/void invoice, refund | ✓ | ✗ | ✓ | ✗ | ✗ |
| Reset password tenant | ✓ | ✗ | ✗ | ✓* | ✗ |
| Suspend / unsuspend | ✓ | ✓* | ✗ | ✗ | ✗ |
| Đặt / gỡ manual_hold | ✓ | ✓* | ✗ | ✗ | ✗ |
| **Terminate tenant** | ✓ | ✗** | ✗ | ✗ | ✗ |
| Xem/trả lời ticket + tải attachment | ✓ | ✓* | ✗*** | ✓ | ✗*** |
| Đổi RBAC / super_admin | ✓ | ✗ | ✗ | ✗ | ✗ |

`*` = chỉ khi được cấp quyền cụ thể + luôn confirm + reason + audit. Enforce ở SERVER (không chỉ ẩn nút).
`**` Terminate là **super_admin-only** (hoặc operator nếu được cấp riêng) + BẮT có `backup_jobs pre_terminate status='succeeded'`; app cư dân/công an: super_admin-only + 2 người/2FA.
`***` `billing_admin`/`viewer` cùng lắm xem `subject` ticket, KHÔNG tải attachment. **Ticket + attachment coi như "dữ liệu khách"** (ảnh chụp/export lọt vào platform) — chỉ role được cấp mới tải, audit mọi lượt tải; Worker ký **URL R2 ngắn hạn theo role**, KHÔNG để link R2 công khai. Đây là đường duy nhất dữ liệu nghiệp vụ khách vào platform DB — siết chặt.

## 9. Checklist MVP PlatformAdmin (làm theo thứ tự)
- [ ] PLATFORM DB + bảng: tenants, app_instances, plans, subscriptions, invoices, payments, tenant_licenses, tenant_lifecycle_events, platform_audit_logs (đủ để bán + vận hành cơ bản).
- [ ] RBAC 5 role + enforce server + audit mọi action nguy hiểm (reason bắt buộc).
- [ ] HMAC internal API 2 chiều (PlatformAdmin ký, tenant verify) + chống replay (timestamp + nonce) + `/api/platform/health|usage|license`.
- [ ] Tenant app enforce license ở server (maxUsers/maxStorageMb/expiresAt/readOnly/suspended/maintenanceMode).
- [ ] Billing: tạo/gửi invoice + nhận payment (webhook idempotent hoặc đối soát bank tay) → gia hạn license → unsuspend.
- [ ] Dunning Cron: T-7/T-3/T-1 + D+1/D+3/D+7, dedup 1-lần/mốc.
- [ ] Lifecycle: chuyển trạng thái + events + audit; `limited`/`suspended` chặn đúng ở tenant.
- [ ] Provisioning: luồng paid→healthy có rollback khi fail (ít nhất bán tự động: tạo tenant + gán license + deploy + health).
- [ ] Customer Portal: gói/hạn/invoice/usage/trạng thái/nút gia hạn.
- [ ] Support ticket: tạo/trả lời/đóng, gắn tenant, attachment R2.
- [ ] Backup: `db:backup:remote` per tenant + test restore; backup TRƯỚC migration/terminate.
- [ ] Notification vận hành: invoice/payment/expiring/suspended/deploy… ghi notification_logs.

## 10. Khoảng trống hosting-panel cần lưu ý (bổ sung khi vận hành thật)
- **Đổi gói giữa kỳ (prorate):** `subscriptions` chỉ có `current_period` — khi đổi gói tạo **invoice điều chỉnh prorate** theo ngày còn lại (đơn giá/kỳ × ngày còn lại), không tính lại cả kỳ.
- **Đổi/thu hồi domain:** thêm domain mới → verify → set `is_primary` → giữ domain cũ redirect N ngày → audit (đừng đổi primary đột ngột làm khách mất truy cập).
- **Xóa mềm tenant:** giữa `cancelled` và `purge` phải có **retention** (`retained_until`) — backup R2 giữ tối thiểu X ngày sau `terminated` rồi mới xóa hẳn (hợp rule app cư dân "backup trước, không xóa ngay").

## 11. Bất biến bảo mật — TÓM TẮT (đã qua phản biện, KHÔNG được vi phạm)
1. **Nonce chống replay = INSERT UNIQUE nguyên tử trên D1** (không KV, không check-then-act).
2. **Webhook dedup = INSERT `event_id` UNIQUE ĐẦU TIÊN** + credit có guard `rowcount=1`; trùng → 200, không credit.
3. **License ký khóa BẤT ĐỐI XỨNG** (PlatformAdmin private / tenant public) — tenant KHÔNG tự phát hành được license. Transport HMAC là khóa KHÁC, per-tenant, rotate được (2-khóa overlap + key-id).
4. **Verify chữ ký = `crypto.subtle.verify`** (constant-time), không so hex thủ công.
5. **Mật khẩu tạm/reset-token/secret/nonce KHÔNG BAO GIỜ log** (audit/notification chỉ metadata).
6. **Owner không bao giờ lockout** (luôn vào được màn gia hạn + đổi mật khẩu dù suspended/limited/manual_hold).
7. **Terminate = super_admin + backup `succeeded` verified**; app cư dân/công an cấm terminate tự động.
8. **manual_hold** không bị payment tự gỡ; ra hold do người review; lưu `pre_hold_status`.
9. **Ticket/attachment = dữ liệu khách**: R2 signed URL theo role, audit lượt tải, không public.
10. **Provisioning tạo hạ tầng qua Cloudflare REST API/CI**, token account-level KHÔNG ở Worker khách.

## 12. Ranh giới với các tài liệu khác
- Cổng chặn build/deploy 1 app (verify/CI/DoD/release) → `CONTRIBUTING.md`, `DEFINITION_OF_DONE.md`, `RELEASE_AND_OPS.md`.
- Tính năng bên trong 1 tenant app (UI/UX, feature) → `RULES.md` + `SAAS_FEATURE_ROADMAP.md`.
- File này chỉ lo **control plane bán hàng/vận hành nhiều khách**.
