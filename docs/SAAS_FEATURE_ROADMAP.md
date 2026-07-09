# SaaS Feature Roadmap — dùng chung cho mọi app trong `C:\AppWeb\`

> Danh mục tính năng để nâng các app (CSDB, QuanLyNhaTro, CanHoDichVu…) từ "CRUD chạy được" lên "SaaS hoàn thiện".
> Đây là KHO GỢI Ý + THAM CHIẾU KỸ THUẬT, KHÔNG phải lệnh làm hết. Chọn theo tier + nhu cầu app.
> Các rule UI/UX bắt buộc đi kèm nằm ở `C:\AppWeb\RULES.md` (mục "Tiêu chí SaaS hoàn thiện" trỏ về đây).
>
> **Ràng buộc chung mọi tính năng phải tôn trọng** (đọc kỹ trước khi hiện thực):
> - Stack chốt cứng: shadcn/ui + TanStack Table + React Hook Form + Zod + Recharts + xlsx. Backend app MỚI: 1 Cloudflare Worker (Hono REST + Static Assets) + D1 + R2. KHÔNG Postgres/Redis/websocket server sẵn.
> - **Mô hình admin-cấp-user, KHÔNG self-signup.** Mọi tính năng onboarding/invite/billing phải giữ đúng: chỉ admin tạo user; route công khai (nếu có) CHỈ để nhận token đặt mật khẩu lần đầu, KHÔNG tạo user.
> - **Real-time mặc định = polling** (TanStack Query `refetchInterval`), chỉ leo thang SSE/Durable Object khi thật cần đẩy 1–2s. Base có giới hạn ghi ~1req/s + write-lock → UI phải debounce/xếp hàng ghi.
> - **App dữ liệu cư dân/công an (CSDB, QuanLyNhaTro): bản ghi vĩnh viễn.** Mọi tính năng có "xóa" phải mặc định TẮT xóa cứng cho các app này (chỉ soft-delete + khôi phục).

Tier: **must** = điều kiện "dùng được thật" · **should** = app hoàn chỉnh · **could** = khi có nhu cầu · **future** = phức tạp, để dành.

---

## 1. Nền tảng UI & chất lượng (phần lớn là MUST — làm trước)

| Tính năng | Tier | Mô tả ngắn | Hiện thực trên D1/R2/Workers |
|---|---|---|---|
| Skeleton thay spinner | must | Khung xám đúng hình dạng nội dung khi đang tải, giảm layout shift | shadcn `skeleton`; DataTable render N dòng skeleton khớp số cột |
| shadcn core còn thiếu | must | Cài + dùng đúng `alert-dialog`, `tooltip`, `tabs`, `accordion`, `chart`, `toggle-group`, `radio-group`, `switch`, `calendar`, `pagination` khi màn hình cần | `npx shadcn add` NGAY TRƯỚC khi dùng |
| DataView dùng chung | must | 1 `useReactTable` nuôi mọi chế độ xem, mọi bảng "cắm là có" | client — xem RULES.md mục DataView |
| Format số/tiền/ngày/SĐT/%/đơn vị nhất quán | must | Sửa 1 chỗ `shared/format.ts` ăn cả app + khớp Excel | thuần client |
| Theme 3 chế độ Sáng/Tối/Theo hệ thống | must | `next-themes` đã `enableSystem`; chỉ cần UI 3 lựa chọn | thuần client |
| Empty state 3 trạng thái | must | Phân biệt "chưa có gì" vs "lọc không ra" vs "không có quyền" vs "lỗi (nút Tải lại)" | thuần client |
| A11y tối thiểu | must | aria-label mọi nút icon, focus ring, tương phản AA dark mode, focus-trap dialog | shadcn/Radix lo phần lớn |
| Optimistic UI cho inline action | should | Đổi trạng thái phản hồi tức thì, rollback nếu lỗi | TanStack Query `onMutate`/`onError` rollback |
| Quản lý cột (ẩn/hiện + ghim + resize) + density | should | User tự chọn cột thấy, Gọn/Thoải mái | TanStack Table column features |
| View switcher (Bảng + Thẻ bắt buộc, còn lại tùy) | should | Cùng dữ liệu nhiều cách nhìn, chỉ bật chế độ khi schema đủ field | `toggle-group`; state qua URL |
| Saved Views / filter presets | should | "Của tôi" (localStorage) + "Dùng chung" (D1, admin sửa) | bảng `saved_views` (user/tenant) |
| Grouping + sort đa cấp giữ qua URL | should | Thói quen pivot Excel | `getGroupedRowModel`; mã hóa URL |
| Ảo hóa bảng >500 dòng | should | Chỉ khi đo được giật thật; **server pagination TRƯỚC** (mất Ctrl+F là đánh đổi) | `@tanstack/react-virtual` |
| In / Xuất PDF print view | should | In danh sách/chứng từ sạch theo bộ lọc | CSS `@media print` + `window.print`; PDF thật thì lazy `jspdf`/`pdfmake` |
| Chế độ chi tiết Drawer/Page/Split | could | Chọn kiểu mở theo nghiệp vụ; split cho duyệt hàng loạt desktop | `detailMode` prop của DataView |
| Chế độ Kanban kéo thả đổi trạng thái | could | Chỉ entity có `status` enum; 1 kéo = 1 PATCH, debounce theo ~1req/s | optimistic PATCH + polling refetch |
| Lịch/đặt lịch (bản ghi có mốc thời gian) | could | Hết hạn hợp đồng, lịch thu tiền trên lịch tháng | query theo `dateField`; bấm ngày lọc danh sách |
| Bảng phím tắt mở rộng + modal `?` | could | `n`=thêm, `/`=tìm, `g d`=dashboard | `useHotkeys` global, tránh khi focus input |
| Resizable / hover-card / context-menu / slider | could | Tiện ích desktop, bật tùy app khi thật cần | shadcn có sẵn |
| Offline PWA (đọc) | could | Xem dữ liệu vừa tải khi mất sóng + banner "dữ liệu có thể cũ" | `queryPersist.ts` đã có |
| i18n đầy đủ (react-i18next) | future | Chỉ khi cần ngôn ngữ 2; hiện chỉ cần khung `shared/strings.ts` + `t()` | file `vi.json` |
| Outbox ghi khi offline | future | Nhập lúc mất sóng, tự sync lại; xử lý ID tạm→thật + xung đột | IndexedDB + Background Sync |

## 2. Bảo mật & quản trị (nhiều MUST — điều kiện giao cho khách thật)

| Tính năng | Tier | Mô tả ngắn | Hiện thực |
|---|---|---|---|
| Cô lập dữ liệu theo tenant (row-level) | must* | Mọi route ép `WHERE tenant_id=?` từ session, KHÔNG tin client (*chỉ app đa tổ chức) | `crudFactory` ép scope; test tenant A gọi id tenant B → 404 |
| Quản lý user/vai trò + ma trận quyền enforce ở Worker | must | Ẩn nút mà API vẫn cho gọi là lỗ hổng | bảng `role_permissions`; `usePermissions` + enforce server |
| Audit log UI + diff field | must | Bảng `audit_logs` đã ghi — phải có màn xem, map action → nhãn Việt | route phân trang + `AuditLogPage` dùng DataTable |
| Kiến trúc Cài đặt phân nhóm | should | Tab: Tổ chức / Cá nhân / Bảo mật / Thông báo / Tích hợp | route con `/settings/:section` |
| 2FA (TOTP) | should | App authenticator; admin bắt buộc 2FA cho vai trò nhạy cảm | verify TOTP bằng WebCrypto HMAC-SHA1 trong Worker |
| Quản lý phiên + đăng xuất từ xa | should | Xem thiết bị/IP/lần cuối, thu hồi 1 phiên/tất cả | thêm `user_agent`/`ip`/`last_seen` vào `sessions` |
| Khóa brute-force sau N lần sai | should | Tạm khóa user/IP, báo tiếng Việt rõ, ghi audit | `login_attempts` (user+ip, cửa sổ thời gian) |
| Feature flag theo gói license gate SERVER | should | Ẩn/mờ UI ngoài gói + chặn route Worker (client-only = dùng chùa) | mở rộng `useLicense` `LicenseStatus.features`; `useFeature('x')` |
| Nhật ký đăng nhập | could | Ghi `login.success`/`login.fail` để rà bất thường | vào `audit_logs`, lọc theo action |
| API key cho tích hợp ngoài | could | Tạo/thu hồi, chỉ đọc hoặc scope giới hạn | bảng `api_keys` lưu **hash SHA-256**, hiện key 1 lần |
| Rate limit + quota theo tenant | should | Chặn ghi ồ ạt gây write-lock, lỗi tiếng Việt khi vượt | DO/KV đếm cửa sổ trượt; debounce UI |
| Quota theo gói (số bản ghi/dung lượng) | could | Báo gần đầy, chặn mềm khi vượt | `COUNT` + `SUM(size)` theo tenant so với plan |
| Sao lưu / xuất toàn bộ dữ liệu tổ chức | should | Admin xuất 1 file lưu trữ/di dời, nhập lại có xác nhận ghi đè | `/api/backup/export` → zip/JSON theo tenant → R2 |
| Snapshot định kỳ tự động | future | Cron chụp bản sao, giữ N bản gần nhất | Cron Worker export JSON → R2 key theo timestamp |
| Chế độ chỉ đọc / đóng băng dữ liệu | future | Chốt kỳ/bàn giao, Worker từ chối write, badge "Đã chốt" | cột `locked_at` hoặc cờ `readonly` org_settings |

## 3. Cộng tác & thông báo

| Tính năng | Tier | Mô tả ngắn | Hiện thực |
|---|---|---|---|
| Chuông thông báo in-app + badge + panel | should | Số chưa đọc, danh sách, đánh dấu đã đọc | bảng `notifications` (fan-out mỗi user 1 dòng); Popover desktop / Sheet mobile |
| Cập nhật chuông qua polling 30s | should | Đủ cho nghiệp vụ nội bộ, không cần SSE | `refetchInterval:30000` cho key đếm nhẹ `COUNT WHERE read_at IS NULL` |
| Bắn thông báo từ backend (1 hàm `notify()`) | should* | Gọi cạnh `auditLog` khi có sự kiện (*app MỚI Hono/crudFactory) | insert `notifications` cho các user liên quan |
| Email thông báo quan trọng + digest | should | Sự kiện quan trọng gửi ngay; digest gom thay spam từng cái | tái dùng `services/email.ts` (Resend); digest qua Cron Trigger |
| Tùy chọn thông báo per-user | could | Bật/tắt từng loại + kênh (in-app/email) | bảng `notification_prefs`; kiểm trước khi tạo/gửi |
| Bình luận/ghi chú + @nhắc trên record | could | Trao đổi trong bản ghi, @nhắc sinh notification | bảng `comments`; parse `@tên` khi lưu |
| Giao việc / người phụ trách (assignee) | could | Gán bản ghi, view "Việc của tôi", đổi assignee sinh notification | cột `assignee_id` |
| SSE cho thông báo tức thời | could | Chỉ khi cần đẩy 1–2s; chỉ tab active, fallback polling | Durable Object 1/tenant giữ kết nối, `broadcast` |
| WebSocket cộng tác 2 chiều (presence) | future | Nhiều người sửa cùng record đồng thời | Durable Object + WebSocket; nặng, không mặc định |

## 4. Năng suất & vòng đời dữ liệu

| Tính năng | Tier | Mô tả ngắn | Hiện thực |
|---|---|---|---|
| Ctrl+K tìm bản ghi thật + gần đây + hành động | should | Nâng từ chỉ-nhảy-trang lên tìm dữ liệu + lệnh nhanh | `/api/search?q=` LIKE (hoặc D1 FTS5), debounce 250ms; gần đây ở localStorage |
| Thao tác hàng loạt sửa lô (bulk patch) | should | Chọn nhiều dòng đổi 1 field (trạng thái/người phụ trách) | `POST /api/<resource>/bulk {ids,patch}` D1 batch, audit từng dòng |
| Thùng rác soft-delete + khôi phục | should | `deleted_at`, danh sách mặc định ẩn; trang Thùng rác đảo lại | **app công an: TẮT xóa vĩnh viễn dữ liệu cư dân** |
| Cảnh báo trùng khi nhập (check unique on-blur) | should | Chặn CCCD/mã trùng ngay tại form | `/api/<resource>/exists?key=`; backend vẫn ràng buộc UNIQUE |
| Nhập lô cập nhật từ Excel theo khóa | could | Cập nhật hàng loạt bản ghi có sẵn (không chỉ thêm mới) | trang Nhập liệu thêm chế độ "Cập nhật theo khóa", preview diff, D1 UPSERT |
| Tệp đính kèm nhiều file + xem trước | should | Ngoài 1 ảnh đại diện: hợp đồng scan, ảnh hiện trạng | bảng `attachments` → R2 `/api/files`; modal `<img>`/`<iframe>` |
| Trung tâm báo cáo (SQL aggregate + Recharts) | should | Doanh thu/tháng, tỉ lệ lấp đầy, công nợ theo khoảng | `/api/reports/<name>` group sẵn ở D1, shadcn Chart render |
| Trung tâm xuất (export center) job nền | could | Export lớn chạy nền, báo tiến độ, tải khi xong | bảng `exports`, ghi R2, client poll |
| Quy trình duyệt / máy trạng thái | should | nháp→chờ duyệt→duyệt/từ chối, nút theo quyền | state machine `{from,action,to,roleRequired}` enforce server, audit mỗi chuyển |
| Mẫu (template) bản ghi | could | Lưu bản ghi làm mẫu, tạo nhanh điền sẵn | cột `is_template` / bảng `templates` payload JSON đổ vào FormDrawer |
| Yêu thích / ghim bản ghi | could | Truy cập nhanh "Đã ghim của tôi" | bảng `favorites` (user, entity, id) |
| Lịch sử phiên bản bản ghi | future | Xem thay đổi qua thời gian, khôi phục bản cũ | bảng `record_versions` snapshot JSON trước mỗi update |
| Báo cáo hẹn giờ gửi email | future | Đầu tháng tự gửi báo cáo | bảng `scheduled_reports` + Cron dựng xlsx lazy |
| Webhook sự kiện ra ngoài | future | Nối Zapier/n8n khi có sự kiện | bảng `webhooks`, HMAC ký payload, retry Queue/DO |

## 5. Onboarding & trợ giúp

| Tính năng | Tier | Mô tả ngắn | Hiện thực |
|---|---|---|---|
| First-run checklist cho ADMIN (app trống) | should | Liệt kê việc nên làm, tự tick khi xong, ẩn được | suy trạng thái từ dữ liệu thật `/api/onboarding/checklist`, dismiss ở prefs |
| Nạp / gỡ dữ liệu mẫu | could | Xem app có dữ liệu trông thế nào, gỡ 1 phát | cờ `is_demo=1`; `DELETE WHERE is_demo=1` trong D1 batch |
| Wizard thiết lập nhiều bước | could | Chỉ TÙY CHỌN cho app SaaS bán ngoài (không bắt buộc) | `onboarding_state` JSON trong `org_settings` |
| Product tour / coach-marks lần đầu | could | Chỉ điểm FAB/Ctrl+K, bỏ qua được | Popover + mảng steps trỏ selector; cờ đã-xem localStorage |
| Help icon "?" + tooltip giải thích field khó | could | Thuật ngữ nghiệp vụ dễ sai | gom `shared/helpText.ts` |
| Trung tâm trợ giúp + "Có gì mới" (changelog) | could | KỂ đã đổi gì (khác banner PWA update = nạp bản mới) | changelog file tĩnh/JSON, badge so `lastSeenVersion` |
| Widget góp ý / báo lỗi kèm ngữ cảnh | could | Tự đính route/version/UA + ảnh chụp | bảng `feedback` + R2; admin xem |
| Trang trạng thái hệ thống + cờ bảo trì | could | Phân biệt mất mạng vs hết phiên vs bảo trì | `/api/health` (D1 `SELECT 1` + R2 head) + cờ bảo trì D1 |

## 6. Multi-tenant & billing (chỉ app đa tổ chức / bán ngoài)

| Tính năng | Tier | Mô tả ngắn | Hiện thực |
|---|---|---|---|
| Chuyển tổ chức/workspace trên topbar | should | Đổi workspace không đăng xuất; ẩn nếu chỉ 1 tổ chức | cập nhật `current_tenant` field session |
| Lời mời user qua link đặt mật khẩu | could | **Vẫn admin khởi tạo** — chỉ admin sinh token 1 lần, route công khai CHỈ nhận token | bảng `invites`; **KHÔNG phải self-signup** |
| Quản lý gói & hạn dùng (admin xem) | could | Admin nền tảng xem tổ chức nào gói gì; khách chỉ thấy qua LicenseLockScreen | platform DB bảng `licenses` |
| Billing self-serve (Stripe Checkout công khai) | future | ⚠️ **CHỈ app "public-saas" bán ngoài** — mâu thuẫn mô hình admin-cấp-user, KHÔNG bật cho app nội bộ/công an | Stripe Checkout + webhook → `subscriptions` |

## 7. PlatformAdmin & Commercial SaaS (control plane bán nhiều khách)

> Tầng "SaaS platform kiểu VPS/hosting panel" — quản NHIỀU khách single-tenant. RULE: `RULES.md` mục "PlatformAdmin, Billing, Dunning & Tenant Lifecycle". Chi tiết vận hành + DDL + flow + HMAC: **`docs/SAAS_PLATFORM_OPERATIONS.md`**. Skill: **`saas-platform`**.

| Tính năng | Tier | Mô tả ngắn | Hiện thực |
|---|---|---|---|
| PlatformAdmin control plane + platform DB riêng | must | Quản tenants/plans/subs/invoices/license/usage/deploy/audit, tách dữ liệu nghiệp vụ khách | platform D1 riêng; 24 bảng (SAAS_PLATFORM_OPERATIONS §2) |
| RBAC 5 role + audit action nguy hiểm | must | super_admin/operator/billing_admin/support/viewer, enforce server, reason bắt buộc | `platform_audit_logs` |
| HMAC internal API (chống replay) | must | PlatformAdmin ↔ tenant: health/usage/license/reset-pw/apply-license/maintenance | HMAC-SHA256 + timestamp≤300s + nonce cache (§6) |
| Tenant enforce license ở SERVER | must | maxUsers/maxStorageMb/enabledModules/expiresAt/readOnly/suspended/maintenanceMode | `tenant_licenses`, verify chữ ký |
| Billing: invoice + payment (webhook idempotent) | should | draft→issued→paid→overdue; unsuspend khi trả (trừ manual_hold) | `payments`/`payment_webhooks` unique event_id |
| Dunning / nhắc nợ | should | T-7/3/1 + D+1/3/7, 1-lần/mốc, không spam | Cron + `notification_logs` dedup_key |
| Tenant lifecycle 9 trạng thái | should | trial/active/past_due/grace/limited/suspended/cancelled/terminated/manual_hold | `tenant_lifecycle_events` |
| Auto-provisioning (paid→healthy, rollback fail) | should | tạo tenant→D1/R2→seed owner→license→domain→deploy→migrate→health→email | `deploy_jobs`/`backup_jobs`, provisioning states |
| Customer Portal | should | gói/hạn/invoice/usage/trạng thái/ticket/nút gia hạn (chỉ tenant mình) | đọc metadata platform theo tenant |
| Support ticket | could | open/pending/resolved/closed, priority, assignee, attachment R2 | `support_tickets`/`ticket_messages`/`ticket_attachments` |
| Reset password tenant từ Platform | should | link 1 lần/mật khẩu tạm, bắt đổi, reason, HMAC verify — KHÔNG xem pw cũ | `POST /api/platform/reset-password` |
| Backup/terminate an toàn | must | backup TRƯỚC migration/terminate; không xóa dữ liệu ngay | `backup_jobs`, `db:backup:remote` |
| Billing self-serve công khai (Stripe) | future | ⚠️ CHỈ "public-saas"; app nội bộ/công an giữ admin-cấp-license | Checkout + webhook |

---

## Ưu tiên đề xuất (nếu làm tuần tự)

1. **Đợt 1 (must, rẻ, giá trị cao):** skeleton, shadcn core còn thiếu, theme 3 chế độ, empty state 3 trạng thái, format mở rộng, a11y tối thiểu, audit log UI, quản lý user/quyền enforce server.
2. **Đợt 2 (bảng dữ liệu):** DataView khung chung → quản lý cột + density + view switcher (Bảng/Thẻ) + saved views + optimistic inline.
3. **Đợt 3 (cộng tác + an toàn):** chuông thông báo polling, thùng rác soft-delete, Cài đặt phân nhóm + 2FA/phiên/brute-force, feature flag gate server, thao tác lô, tệp đính kèm.
4. **Đợt 4 (nâng cao theo nhu cầu):** báo cáo, quy trình duyệt, Kanban/Lịch, multi-tenant, backup, onboarding/help.
5. **Đợt platform (khi bắt đầu bán nhiều khách):** PlatformAdmin + platform DB → RBAC + audit → HMAC internal API → license enforce tenant → billing + dunning + lifecycle → provisioning → portal + ticket. Theo checklist MVP ở `SAAS_PLATFORM_OPERATIONS.md` §9.

Cập nhật cột "app đang ở đâu trong roadmap" vào `docs/AI_PROJECT_CONTEXT.md` của từng app khi làm.
