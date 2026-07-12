# ADR-001 — Database-per-Khách + App dùng chung (Multi-Tenant SaaS) — 2026-07-12 (rev 2)

> **Trạng thái:** ĐỀ XUẤT — chờ duyệt Cổng. Chưa chạm code nghiệp vụ; đây là tài liệu quyết định kiến trúc.
> **rev 2 (2026-07-12):** thay mô hình "pooled/dedicated/isolated theo app" ở bản nháp đầu bằng **database-per-KHÁCH** (đơn vị DB = khách, không phải app) sau khi chốt với user. Tên file giữ nguyên.
> **SUPERSEDES (khi DUYỆT):**
> - `SAAS_PLATFORM_OPERATIONS.md` §1 — _"Single-tenant là mặc định thương mại"_ + _"mỗi khách = 1 Worker + CUSTOMER_DB riêng"_.
> - `KAIRO_PLATFORM_ROADMAP.md` dòng 7 — _"mỗi phân hệ = 1 app single-tenant/khách"_.
> - RULE SẮT "PlatformAdmin, Billing, Dunning & Tenant Lifecycle" trong `RULES.md`.
>
> **Ràng buộc giữ nguyên:** Cloudflare Worker + D1 + R2 (Hono + React 19 + shadcn). KHÔNG Postgres (đã cân nhắc & loại — §8). Tiếng Việt. Không secret thật trong file.

---

## 1. Bối cảnh & vấn đề

**Mô hình hiện tại (AS-IS):** single-tenant per khách + **mỗi APP một database**. Một khách dùng KeToan + Kho + NhanSu = **nhiều database rời** (mỗi app-instance còn 2 D1: platform + customer). Mỗi app cũng là 1 Worker + domain riêng.

**Điểm đau:**
1. **Phân mảnh DB theo app:** dữ liệu của MỘT khách nằm rải khắp nhiều database → khó tổng hợp, phải viết internal API chéo app để chia sẻ (vd Kho ↔ KinhDoanh ↔ KeToan) — "rất khó chịu" (nguyên văn user).
2. **FE/code fan-out:** sửa 1 bug = redeploy từng app-instance của từng khách → version skew.
3. **Trần tài nguyên:** mỗi app/khách ngốn ≥2 D1 + 1 R2 + 1 Worker → nhân lên nhanh chạm trần account.
4. **2 mô hình routing dở dang** (custom domain vs dispatch WFP).

**Mục tiêu (user chốt):** _"tạo 1 khách mới là khởi tạo 1 database của khách đó, và các app cắm vào nó"_ — gom dữ liệu 1 khách về **một** DB, app dùng chung code, giữ cách ly giữa các khách.

---

## 2. Quyết định

**Đơn vị database = KHÁCH (không phải app).**

1. **Tạo khách mới → khởi tạo 1 D1 của khách đó.** Mọi app khách dùng đều **cắm chung** vào D1 này (mỗi app có bộ bảng riêng, đặt tiền tố theo app — §5).
2. **App = Worker DÙNG CHUNG** (mỗi app 1 Worker chung cho MỌI khách, deploy 1 lần). Khi phục vụ khách X, app resolve khách → query **D1 của khách X qua D1 REST API theo UUID** (lấy từ control plane).
3. **2 tier** (`isolation_mode`):

| tier | Cách ly | Chia sẻ / riêng | Dùng cho |
|---|---|---|---|
| **`shared`** (mặc định) | Khách ↔ khách: **vật lý** (mỗi khách 1 D1). Compute: dùng chung | Worker/FE/BE **chung**; **1 D1/khách** (mọi app cắm vào qua D1 REST) | App SME + **KeToan** (chỉ cần cách ly DB) |
| **`isolated`** | Toàn phần | **Không chia sẻ** — Worker + domain + hạ tầng riêng/khách (nguyên single-tenant cũ) | **CSDB, QuanLyLuuTru** (dữ liệu cư dân/công an) — GIỮ, KHÔNG migrate |

> **Bỏ** ý tưởng "pooled = 1 D1 dùng chung giữa các khách + `tenant_id`" ở bản nháp đầu — user muốn **mỗi khách 1 DB riêng**. Cách ly giữa các khách vì thế là vật lý (tốt cho compliance), nhưng **trong** 1 khách các app chia sẻ DB tự do.

**Cơ chế "app cắm vào DB khách" = D1 REST API theo UUID** (đã chốt). Ràng buộc: D1 binding tĩnh → 1 Worker chung không bind động được; đường dynamic hợp lệ là D1 REST (hoặc WFP per-khách — giữ làm dự phòng, §8).

---

## 3. Kiến trúc đích (TO-BE)

```
     app1.kairo.vn ... appN.kairo.vn   (Worker DÙNG CHUNG / app, wildcard)
                     │
        ┌────────────▼─────────────┐
        │  APP WORKER (shared)      │  FE (Static Assets) + BE (Hono)
        │  tenant middleware        │  resolve khách → customer_db_uuid (fail-closed)
        │  DATA-ACCESS LAYER        │  transport SWAPPABLE (REST hôm nay ↔ WFP-bind sau)
        └────────────┬─────────────┘
                     │  D1 REST API (POST /d1/database/{uuid}/query)  [token D1-scoped]
        ┌────────────▼───────────────────────────────┐
        │        D1 CỦA KHÁCH X  (1 DB/khách)          │
        │  ketoan_* | kho_* | nhansu_* | auth_* ...    │  mọi app cắm chung, bảng tiền tố theo app
        └─────────────────────────────────────────────┘

  isolated (CSDB, QuanLyLuuTru): giữ Worker + hạ tầng RIÊNG/khách như cũ — không đi qua sơ đồ trên.
```

**So sánh AS-IS ↔ TO-BE:**

| Khía cạnh | AS-IS | TO-BE (`shared`) |
|---|---|---|
| Đơn vị DB | **mỗi app 1 DB** (phân mảnh) | **mỗi khách 1 DB** (mọi app cắm vào) |
| Worker | 1/app/khách | **1/app, dùng chung mọi khách** |
| Vá bug | redeploy N khách | **deploy 1 lần** |
| Chia sẻ dữ liệu trong 1 khách | qua internal API chéo app | **cùng DB, truy vấn thẳng** |
| Cách ly khách↔khách | vật lý (DB riêng) | **vật lý (DB riêng)** — giữ |
| Truy cập DB | binding | **D1 REST theo UUID** |
| Provision khách | tạo Worker+DB+domain/app | **tạo 1 D1 + chạy migration app đã mua** |

---

## 4. Phân tier app (khởi điểm)

| Tier | App |
|---|---|
| `shared` | QuanLyGym, SpaGo, TuiLy, 3B, KinhDoanh, QuanLyKho, DieuHanh, CRM, DuAn, VanPhong, NhanSu, SanXuatNhua, TaiSan, **KeToan** |
| `isolated` | **CSDB, QuanLyLuuTru** (giữ nguyên, không migrate) |

---

## 5. Bất biến an toàn (BẮT BUỘC)

1. **1 D1/khách**; mỗi app đặt **tiền tố bảng theo app** (`ketoan_*`, `kho_*`…) để tránh đụng tên trong DB chung của khách.
2. **Data-access layer bắt buộc** — không route nào gọi D1 REST trực tiếp; mọi truy vấn qua layer đã bind `customer_db_uuid`. **Transport swappable** (REST ↔ WFP-binding) không đổi code nghiệp vụ.
3. **Token D1 chỉ scope D1** (Account › D1 › Edit), lưu secret, **chỉ dùng trong data-access layer**; cân nhắc tách **data-gateway worker** giữ token để thu hẹp blast-radius. (Nới lỏng có kiểm soát bất biến "token CF không ở Worker khách" — vốn cho *per-tenant worker*; đây là Worker first-party dùng chung.)
4. **Fail-closed:** resolve khách thất bại/thiếu `customer_db_uuid` → từ chối request; không fallback DB mặc định.
5. **Test cách ly:** khách A không bao giờ được resolve sang `customer_db_uuid` của khách B; đưa vào gate `verify`.
6. **Control-plane invariants giữ nguyên:** license Ed25519, HMAC per-tenant, owner không bị khóa; token account-level (tạo/xóa D1) **vẫn chỉ ở executor**, KHÔNG ở Worker khách.

---

## 6. Ảnh hưởng control plane (PlatformAdmin) — luồng đăng ký khách

**App có sẵn ở tầng nền tảng:** mỗi app = **1 Worker dùng chung đã deploy sẵn** (cả fleet app đều chạy). Khách **KHÔNG** được cấp Worker/domain riêng — truy cập qua subdomain trên các Worker chung đó.

**Khi 1 khách đăng ký:**
1. Tạo **1 D1 của khách** (`customer_db_uuid`) + **R2 riêng của khách** (bucket hoặc prefix/khách cho file).
2. Chạy migration **auth/nền** + migration của các app trong **gói** khách mua, vào D1 đó.
3. Ghi `tenants`/`app_instances`: `customer_db_uuid`, `r2_prefix`, `isolation_mode='shared'`, danh sách app đã bật. **Không cần WFP** cho tier `shared`.

**Admin bật/tắt app theo gói (PlatformAdmin):**
- **Bật** 1 app cho khách = cập nhật entitlement/license + (lần đầu) **chạy migration app đó vào D1 hiện có** của khách (tạo bảng `app_*`, không tạo DB mới) → đúng ý "app cắm vào DB khách". Tile app hiện trên Kairo Desk của khách.
- **Tắt** = thu entitlement; **dữ liệu giữ nguyên** trong D1 khách.
- **Gate enforce ở SERVER:** Worker chung kiểm entitlement/license của khách TRƯỚC khi phục vụ route của app (ẩn UI không đủ — client vẫn gọi API được).

**Khác:**
- Lifecycle (suspend/terminate) đọc cờ trạng thái trong Worker chung (license gate) — không cần sync KV dispatch cho `shared`.
- `isolated` (công an): giữ nguyên cơ chế hiện tại.
- **Dispatch WFP (Model B đang dở):** nghỉ hưu cho `shared`; chỉ giữ nếu sau này đổi transport sang WFP-binding.

---

## 7. Lộ trình di trú (phased)

| Pha | Việc | Cổng ra |
|---|---|---|
| **P0** | `tenancy-kit`: tenant resolver + **data-access layer** (transport D1 REST, swappable) + quy ước tiền tố bảng theo app. Chốt ADR. | Kit + unit test cách ly xanh |
| **P1** | **Pilot trên app CHƯA live = TuiLy**: 1 D1/khách demo, Worker chung, truy cập REST, gate test cross-customer. | 2 khách demo tách sạch, verify xanh |
| **P2** | **Chứng minh multi-app 1 DB**: cho 1 app thứ 2 cùng cắm vào D1 của cùng khách; xác nhận chia sẻ dữ liệu nội bộ không cần internal API. | 2 app đọc/ghi chung 1 D1 khách |
| **P3** | **Migrate app SME đang LIVE**: mỗi khách gộp các per-app DB → **1 D1/khách**; cắt custom-domain → subdomain; chuyển Worker sang bản dùng chung. | Mỗi khách: migration nghiệm thu + rollback |
| **P4** | KeToan vào `shared` (DB riêng/khách, code chung). **CSDB/QuanLyLuuTru giữ `isolated` — KHÔNG migrate.** | Fleet (trừ 2 app công an) trên codebase chung |

---

## 8. Phương án đã cân nhắc & LOẠI

- **Giữ AS-IS (mỗi app 1 DB):** loại — chính là nỗi đau phân mảnh + fan-out user muốn bỏ.
- **Pooled 1 D1 dùng chung giữa các khách + `tenant_id`:** loại — user muốn **mỗi khách 1 DB riêng**; ngoài ra cách ly logic rủi ro cho dữ liệu nhạy cảm.
- **WFP: user-worker per khách + D1 bound (Mechanism A):** KHÔNG chọn làm mặc định (fan-out redeploy per khách + cần mua WFP $25/th) nhưng **giữ làm dự phòng** — nếu latency D1 REST đau, đổi transport ở data-access layer sang WFP-binding mà không sửa code nghiệp vụ.
- **Postgres/khách + Hyperdrive:** loại — rời stack D1 (RULES.md "không Postgres/Redis"), thêm provider + chi phí. Tái xét nếu D1 REST không đáp ứng.

Xác minh ràng buộc (2026-07): **D1 binding tĩnh** — 1 Worker chung không bind động D1/khách; đường dynamic hợp lệ = **D1 REST API theo UUID** (đã chọn) hoặc WFP per-khách. (Nguồn: Cloudflare D1 docs + workerd #3564 + Workers-for-Platforms Bindings.)

---

## 9. Rủi ro & giảm thiểu

| Rủi ro | Giảm thiểu |
|---|---|
| **Latency** D1 REST (1 hop HTTP/query) | batch nhiều statement/call, cache đọc, tránh ORM chatty; **đổi transport sang WFP-binding** nếu đau (đã trừu tượng ở data-access layer) |
| **Token blast-radius** (Worker chung cầm token D1 mọi khách) | token **chỉ scope D1**, chỉ ở data-access layer; cân nhắc data-gateway worker giữ token; rotate |
| Resolve nhầm khách → chạm DB khách khác | `customer_db_uuid` lấy từ control plane theo session, **fail-closed**, gate test cross-customer |
| Migrate app LIVE gộp per-app DB → 1 DB/khách | pilot app chưa-live trước; mỗi khách có rollback + nghiệm thu; tiền tố bảng tránh đụng tên |
| D1 REST rate limit | theo dõi; batch; cache |
| DB 1 khách phình (trần ~10GB/D1) | theo dõi/khách; hiếm chạm vì phạm vi 1 khách |

---

## 10. Việc cập nhật tài liệu KHI DUYỆT (đồng bộ cùng lượt)

- `RULES.md` — RULE SẮT PlatformAdmin → database-per-khách + 2 tier (`shared`/`isolated`).
- `SAAS_PLATFORM_OPERATIONS.md` §1 — sơ đồ + đoạn "single-tenant/mỗi khách 1 Worker".
- `KAIRO_PLATFORM_ROADMAP.md` dòng 7 — "mỗi phân hệ = 1 app single-tenant/khách".
- `.claude/skills/appweb-ecosystem/references/{app-inventory,saas-platform}.md` — mô hình + tier.
- `scripts/provision.mjs` — provisioning: tạo **1 D1/khách** + chạy migration app; thêm app = migration vào DB khách sẵn có.

---

## Nguồn thẩm quyền / tham chiếu

- `scripts/provision.mjs` — executor provisioning hiện tại (AS-IS).
- `PlatformAdmin/src/worker/index.ts`, `dispatch/src/index.ts`, `src/worker/lib/lifecycle.ts` — routing + lifecycle hiện tại.
- `SAAS_PLATFORM_OPERATIONS.md`, `KAIRO_PLATFORM_ROADMAP.md`, `RULES.md` — doc bị ADR này thay thế.
- Cloudflare: [D1 docs](https://developers.cloudflare.com/d1/) · [D1 REST query API](https://developers.cloudflare.com/api/resources/d1/) · [workerd #3564 — dynamic D1 binding](https://github.com/cloudflare/workerd/discussions/3564) · [Workers for Platforms — Bindings](https://developers.cloudflare.com/cloudflare-for-platforms/workers-for-platforms/get-started/bindings/).
