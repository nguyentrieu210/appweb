# ADR-001 — Chuyển mô hình thương mại sang Pooled Multi-Tenant SaaS (theo tier) — 2026-07-12

> **Trạng thái:** ĐỀ XUẤT — chờ duyệt Cổng. Chưa chạm code; đây là tài liệu quyết định kiến trúc.
> **SUPERSEDES (thay thế có chủ đích khi được DUYỆT):**
> - `SAAS_PLATFORM_OPERATIONS.md` §1 — _"Single-tenant là mặc định thương mại"_.
> - `KAIRO_PLATFORM_ROADMAP.md` dòng 7 — _"Mỗi phân hệ = 1 app AppWeb (single-tenant/khách)"_.
> - RULE SẮT "PlatformAdmin, Billing, Dunning & Tenant Lifecycle" trong `RULES.md` (phần khẳng định single-tenant per khách).
>
> Khi ADR này DUYỆT phải cập nhật các doc trên **cùng lượt** (xem §10).
> **Ràng buộc giữ nguyên:** stack Cloudflare Worker + D1 + R2 (Hono + React 19 + shadcn). KHÔNG Postgres (đã cân nhắc & loại — §8). Tiếng Việt. Không secret thật trong file.

---

## 1. Bối cảnh & vấn đề

**Mô hình hiện tại (AS-IS) — single-tenant per khách** (xem `SAAS_PLATFORM_OPERATIONS.md` §1 + `scripts/provision.mjs`):
mỗi khách = **1 Worker + 2 D1 (platform+customer) + 1 R2 + 1 domain + secret riêng**. Cách ly hạ tầng tuyệt đối, không rò chéo — đây là ưu điểm có chủ đích của mô hình cũ.

**Điểm đau đã xác nhận:**
1. **FE fan-out:** sửa 1 bug FE = build lại + deploy lại cho **từng** khách → tốn công + **version skew** (mỗi khách chạy một phiên bản).
2. **2 mô hình routing sống song song:** Model A (Worker + custom domain riêng, đang LIVE) và Model B (`appweb-dispatch` WFP, đã dựng nhưng route wildcard còn tắt) — nợ phức tạp, half-migrated.
3. **Trần tài nguyên Cloudflare:** mỗi khách/app ngốn 2 D1 + 1 R2 + 1 Worker script; nhân số khách sẽ tiến sát trần account (đã từng chạm trần D1 ở app khác).
4. **Phụ thuộc WFP:** provisioning end-to-end cần mua Workers for Platforms ($25/th).

**Mục tiêu:** giảm chi phí vận hành & bảo trì, scale được số khách, **nhưng giữ cách ly cho dữ liệu nhạy cảm** (công an CSDB/QuanLyLuuTru, kế toán KeToan).

---

## 2. Quyết định

Chuyển sang **Pooled Multi-Tenant SaaS, cách ly dữ liệu THEO TIER**, dùng **một codebase chung**. Mỗi tenant có thuộc tính `isolation_mode`:

| `isolation_mode` | Cách ly | Dùng cho |
|---|---|---|
| **`pooled`** | Logic — D1 **chung** + cột `tenant_id`, mọi query `WHERE tenant_id=?` | App SME (gym, spa, cafe, trọ, kho, kinh doanh…) |
| **`dedicated`** | Vật lý — D1 **riêng/tenant**, Worker chung gọi qua D1 REST API (UUID từ control plane) | App nhạy cảm: **CSDB, QuanLyLuuTru (công an), KeToan (kế toán)** |

> Quyết định này **không vứt bỏ** nguyên tắc isolation-first của mô hình cũ — nó **thu hẹp** cách ly vật lý về đúng nhóm cần, và đổi phần còn lại lấy chi phí vận hành thấp + scale.

---

## 3. Kiến trúc đích (TO-BE)

**Tầng chia sẻ (deploy 1 lần cho tất cả khách):**
- **1 Worker chung** = FE (Static Assets) + BE (Hono), trên **wildcard `*.kairo.vn`**.
- **Tenant-resolution middleware** (đầu chuỗi): đọc **subdomain** (`khach.<app>.kairo.vn`) hoặc JWT/session → gắn `tenantId` + nạp `isolation_mode` (cache KV) vào context. Sai/thiếu → **fail-closed**.
- **Data-access layer BẮT BUỘC**: không route nào chạm D1 trực tiếp; mọi truy vấn qua wrapper đã bind tenant, rẽ nhánh theo `isolation_mode`. Mở rộng từ `crudFactory` sẵn có.

```
                         *.kairo.vn  (wildcard)
                              │
                   ┌──────────▼───────────┐
                   │   1 WORKER CHUNG      │  FE (Static Assets) + BE (Hono)
                   │  tenant middleware    │  resolve tenantId + isolation_mode (fail-closed)
                   │  data-access layer    │  cấm query thô — bắt buộc scope tenant
                   └───────┬──────────┬────┘
              isolation_mode=pooled   isolation_mode=dedicated
                          │                  │
                   ┌──────▼──────┐    ┌──────▼───────────────┐
                   │  D1 CHUNG   │    │  D1 RIÊNG/tenant     │
                   │ +tenant_id  │    │  (D1 REST theo UUID) │
                   └─────────────┘    └──────────────────────┘

  AS-IS (single-tenant):  N khách = N Worker + N×2 D1 + N R2 + N domain
  TO-BE (pooled+tier):    1 Worker; pooled → 1 D1 chung; dedicated → 1 D1/khách
```

**So sánh AS-IS ↔ TO-BE:**

| Khía cạnh | AS-IS (single-tenant) | TO-BE (pooled + tier) |
|---|---|---|
| Worker | 1/khách | **1 chung** |
| FE | bản copy/khách | **1 bản chung** (hết fan-out) |
| Vá bug FE | redeploy N khách | **deploy 1 lần** |
| Data | D1 riêng/khách (vật lý) | pooled: D1 chung+tenant_id · dedicated: D1 riêng |
| Domain | custom domain/khách | **wildcard `*.kairo.vn`** + subdomain |
| Provision khách pooled | tạo Worker+D1+R2+domain | **INSERT 1 row** (~tức thì) |
| Dispatch WFP | cần cho mọi khách | **gần như nghỉ hưu** (chỉ khi cần Worker riêng) |

---

## 4. Phân tier app (đề xuất khởi điểm)

| Tier | App | Lý do |
|---|---|---|
| `pooled` | QuanLyGym, SpaGo, TuiLy, 3B, KinhDoanh, QuanLyKho, DieuHanh, CRM, DuAn, VanPhong, NhanSu, SanXuatNhua, TaiSan | Dữ liệu SME, ưu tiên chi phí + scale; cách ly logic đủ dùng |
| `dedicated` | **CSDB**, **QuanLyLuuTru** (dữ liệu cư dân/công an), **KeToan** (kế toán, đa pháp nhân) | Yêu cầu cách ly vật lý / compliance; bug query không được rò chéo |

> Tier là **thuộc tính tenant**, không phải app — cho phép 1 app vừa có khách pooled vừa có khách dedicated (vd khách kế toán lớn muốn DB riêng).

---

## 5. Bất biến an toàn (BẮT BUỘC — để hybrid không thành lỗ hổng)

1. **Mọi bảng pooled** có cột `tenant_id` + index **dẫn đầu** bằng `tenant_id`.
2. **Cấm truy cập D1 ngoài data-access layer** — lint/review chặn `env.DB.prepare(...)` / raw SQL trực tiếp trong routes.
3. **Test cách ly chéo là gate bắt buộc** (`verify`): seed ≥2 tenant, assert tenant A **không** đọc/ghi được dữ liệu tenant B.
4. **Fail-closed:** resolve tenant thất bại/thiếu → từ chối request; **không** fallback về tenant mặc định.
5. **Audit** ghi `tenant_id` trong mọi bản ghi log/audit.
6. **Bất biến control-plane cũ giữ nguyên:** license Ed25519, HMAC per-tenant, token CF account-level KHÔNG nằm trong Worker khách, owner không bao giờ bị khóa (bypass `/api/platform`, `/gia-han`).

---

## 6. Ảnh hưởng control plane (PlatformAdmin)

**Giữ nguyên:** license Ed25519, HMAC internal API, billing, dunning, lifecycle 9 trạng thái, customer portal.

**Đổi:**
- `app_instances` += `isolation_mode` (`pooled|dedicated`), `tenant_id` (khoá pooled), `dedicated_db_uuid` (khi dedicated).
- Provisioning tenant `pooled` = **INSERT row** (không dựng Worker/D1/domain) → gần như tức thì, **không cần WFP**.
- Provisioning tenant `dedicated` = tạo **D1 riêng** + đăng ký UUID (không tạo Worker/domain).
- Lifecycle (suspend/terminate): pooled → cờ trạng thái đọc trong Worker chung (không cần sync KV dispatch); dedicated → như hiện tại.
- **Dispatch WFP (Model B) gần như nghỉ hưu** cho pooled; chỉ giữ cho tình huống tenant cần Worker riêng hẳn.

---

## 7. Lộ trình di trú (phased — KHÔNG big-bang)

| Pha | Việc | Cổng ra |
|---|---|---|
| **P0** | Viết `tenancy-kit` (tenant middleware + data-access layer + `isolation_mode`) thành package dùng chung như `platform-kit`. Chốt ADR này. | Kit build + unit test cách ly xanh |
| **P1** | **Pilot pooled trên app CHƯA live** = **TuiLy** (cafe, đang building → không phải migrate data khách thật). Build thẳng pooled: 1 Worker wildcard + provisioning = row insert + gate test cross-tenant. | TuiLy chạy 2 tenant demo tách sạch, verify + cross-tenant test xanh |
| **P2** | Thêm đường `dedicated` (D1 REST theo UUID); thử trên staging bằng clone KeToan. | Clone KeToan chạy tier dedicated, cách ly vật lý xác nhận |
| **P3** | **Migrate app SME đang LIVE** từng cái: gộp N D1/khách → 1 D1 chung + đóng dấu `tenant_id`, cắt custom-domain → subdomain. | Mỗi app: data migration nghiệm thu + rollback plan |
| **P4** | Nhóm nhạy cảm chạy **shared-codebase dedicated tier**; retire silo cũ + dispatch-for-pooled. | Toàn fleet trên codebase chung; docs cập nhật |

---

## 8. Phương án đã cân nhắc & LOẠI

- **Giữ single-tenant (AS-IS):** loại — không giải quyết fan-out/version-skew/trần tài nguyên; chi phí vận hành tăng tuyến tính theo số khách.
- **Pooled thuần (1 D1 + tenant_id cho TẤT CẢ):** loại làm mặc định toàn cục — cách ly logic quá rủi ro cho dữ liệu công an/kế toán (1 bug thiếu `WHERE` = rò chéo). Vẫn dùng cho nhóm SME (chính là tier `pooled`).
- **Postgres + RLS + Hyperdrive:** loại — cách ly DB-enforced mạnh nhất nhưng **rời stack D1** (vi phạm ràng buộc RULES.md "không Postgres/Redis"), thêm chi phí + độ phức tạp kết nối. Có thể tái xét nếu tương lai cần RLS thật ở tầng DB.

Xác minh ràng buộc kỹ thuật (2026-07): **D1 binding là tĩnh** — 1 Worker chung không cắm động D1 riêng/khách qua binding; đường dynamic hợp lệ là **D1 REST API theo UUID** (đã chọn cho tier dedicated) hoặc WFP per-tenant Worker. (Nguồn: Cloudflare D1 docs + workerd discussion #3564 + Workers-for-Platforms Bindings.)

---

## 9. Rủi ro & giảm thiểu

| Rủi ro | Giảm thiểu |
|---|---|
| Migrate app LIVE = di trú dữ liệu thật (gộp D1, stamp tenant_id, rewrite query) | Pilot trên app **chưa-live** trước để chốt playbook; mỗi app có rollback + nghiệm thu |
| Rò chéo dữ liệu ở tier pooled (1 bug thiếu scope) | Data-access layer **bắt buộc** + cấm raw SQL + **gate test cross-tenant** + fail-closed |
| D1 REST cho dedicated: latency + quản API token | Chấp nhận (nhóm dedicated là thiểu số); token ở control-plane/executor, không ở Worker khách |
| D1 chung có trần ~10GB/DB | Theo dõi dung lượng; sharding theo nhóm tenant khi cần |
| Đảo "RULE SẮT" gây lệch tài liệu | ADR ghi rõ SUPERSEDES + §10 cập nhật đồng bộ khi duyệt |

---

## 10. Việc cập nhật tài liệu KHI ADR ĐƯỢC DUYỆT (đồng bộ cùng lượt)

- `RULES.md` — sửa RULE SẮT PlatformAdmin: single-tenant → **pooled multi-tenant theo tier** (giữ dedicated cho nhóm nhạy cảm).
- `SAAS_PLATFORM_OPERATIONS.md` §1 — thay sơ đồ + đoạn "single-tenant là mặc định thương mại".
- `KAIRO_PLATFORM_ROADMAP.md` dòng 7 — "mỗi phân hệ = 1 app single-tenant/khách" → mô hình pooled.
- `.claude/skills/appweb-ecosystem/references/app-inventory.md` + `references/saas-platform.md` — cập nhật mô hình + cột tier.
- `scripts/provision.mjs` — thêm nhánh provisioning pooled (row-insert) / dedicated (D1 REST).

---

## Nguồn thẩm quyền / tham chiếu

- `scripts/provision.mjs` — executor provisioning hiện tại (AS-IS).
- `PlatformAdmin/src/worker/index.ts`, `dispatch/src/index.ts`, `src/worker/lib/lifecycle.ts` — routing + lifecycle hiện tại.
- `SAAS_PLATFORM_OPERATIONS.md`, `KAIRO_PLATFORM_ROADMAP.md`, `RULES.md` — doc bị ADR này thay thế/đụng tới.
- Cloudflare: [D1 docs](https://developers.cloudflare.com/d1/) · [workerd #3564 — dynamic D1 binding](https://github.com/cloudflare/workerd/discussions/3564) · [Workers for Platforms — Bindings](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/get-started/bindings/).
