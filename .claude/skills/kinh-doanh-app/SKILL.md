---
name: kinh-doanh-app
description: >-
  Tầng KIẾM TIỀN của công xưởng C:\AppWeb — biến app đã build thành doanh thu lặp lại. Dùng khi user
  muốn: BÁN một app (định giá, bảng giá/gói, báo giá, demo cho khách, case study, chốt hợp đồng),
  NHÂN BẢN app có sẵn cho KHÁCH MỚI cùng ngành (clone instance: D1/R2/domain/secret riêng — không
  viết tính năng mới), theo dõi THU TIỀN — THUÊ BAO — GIA HẠN thủ công (sổ _BanGiao\SO_GIA_HAN.md,
  quét hạn, nhắc T-7/T-3/T-1, upsell, giữ khách), hoặc rà "app nào bán được / đáng đóng gói thành
  sản phẩm". Gọi khi user nói "bán app", "báo giá", "khách hỏi giá", "làm demo cho khách", "khách
  mới muốn app giống X", "nhân bản/clone cho khách", "triển khai cho khách thứ 2", "gia hạn",
  "khách sắp hết hạn", "thu tiền", "doanh thu", "đóng gói bán". KHÔNG dùng để: viết code/tính năng
  (→ app-factory), XÂY phần mềm billing/PlatformAdmin (→ saas-platform), ghi sổ kỹ thuật lúc
  go-live (→ go-live-log; skill này chỉ ĐỌC/đối chiếu sổ đó). Đây là quy trình kinh doanh chạy TAY
  ngay hôm nay, trước khi PlatformAdmin tự động hóa.
---

# Kinh doanh app — quy trình biến app thành tiền

Xưởng `C:\AppWeb\` build app tốt và lặp lại được — nhưng **app chỉ thành tiền khi đi trọn vòng**:

```
ĐÓNG GÓI ──→ BÁN ──→ NHÂN BẢN ──→ GHI SỔ & THU ──→ GIA HẠN & GIỮ KHÁCH
(sản phẩm)  (báo giá) (khách mới    (go-live-log +    (quét hạn, nhắc,
             + demo)   ~1 ngày công)  SO_GIA_HAN)       upsell, không rơi tiền)
```

Nguyên tắc tiền: **doanh thu lặp lại (thuê bao) > doanh thu một lần (setup) > dự án custom.**
Mỗi lần bán không có thuê bao là một lần bỏ tiền trên bàn.

## Đọc trước (bắt buộc)

1. `C:\AppWeb\.claude\skills\appweb-ecosystem\references\app-inventory.md` — app nào LIVE, app nào là sản phẩm bán lặp được.
2. `C:\AppWeb\_BanGiao\SO_BAN_GIAO.md` + `C:\AppWeb\_BanGiao\SO_GIA_HAN.md` — khách hiện có, ai sắp hết hạn (nếu chưa có sổ: đó chính là việc phải làm đầu tiên, xem Mảng D).
3. `references/pricing-goi-gia.md` — khung giá 3 tầng + bảng giá vertical (KHÔNG mặc cả từ con số 0).

## MẢNG A — ĐÓNG GÓI (biến app dự án thành SẢN PHẨM bán lặp)

Một app chỉ được gọi là **sản phẩm** khi đủ 5 món (thiếu món nào = chưa qua cổng, đừng chào bán đại trà):

- [ ] **Instance demo** chạy thật (`demo-<app>.gpcds.site` hoặc tài khoản demo trên instance riêng) với **seed data ngành** trông như khách thật đang dùng — không màn hình trống. Nội dung seed lấy đúng dòng "Demo seed" của entry ngành trong `appweb-frontend/references/industries-*.md`.
- [ ] **Bảng giá dòng** trong `references/pricing-goi-gia.md` (setup + thuê bao + tùy chỉnh) — có tem `(ảnh chụp YYYY-MM)`.
- [ ] **1-pager bán hàng** (theo khuôn `references/ban-hang-kit.md`): app giải quyết nỗi đau gì, cho ai, 5 tính năng đinh, ảnh chụp màn hình thật, giá.
- [ ] **Runbook nhân bản đã chạy thử ≥ 1 lần** (`references/nhan-ban-runbook.md` + phần riêng của app) — biết chính xác mất mấy giờ công cho khách mới.
- [ ] **Case study** từ khách LIVE đầu tiên (ẩn danh nếu khách yêu cầu).

**Chọn app nào đóng gói trước?** Ưu tiên: (1) đã có khách LIVE dùng thật, (2) vertical đông khách tiềm năng
dễ tiếp cận, (3) nghiệp vụ giống nhau giữa các khách (ít custom). KHÔNG đóng gói app đặc thù
một-khách (vd app công an/dữ liệu cư dân — cấm bán lặp tự do, xem RULES.md).

## MẢNG B — BÁN (báo giá trong 15 phút, không hứa bừa)

1. **Khách hỏi giá** → mở bảng giá dòng, điền khuôn báo giá trong `references/ban-hang-kit.md` (10–15 phút). Báo giá luôn gồm: gói setup + thuê bao + thời hạn hiệu lực báo giá + những gì KHÔNG bao gồm.
2. **Demo**: theo kịch bản demo trong kit (20 phút, đi theo nỗi đau của khách, không tour toàn bộ tính năng).
3. **Chốt**: hợp đồng mini (checklist trong kit) + **thu cọc/kỳ đầu TRƯỚC khi nhân bản instance**. Chưa có tiền vào = chưa chạy runbook.
4. **CẤM hứa tính năng chưa có.** Khách đòi tính năng mới → ghi rõ vào báo giá mục "tùy chỉnh riêng" với giá + thời gian riêng (làm qua `app-factory`), hoặc từ chối. Lời hứa miệng không vào hợp đồng = không tồn tại.
5. Khách muốn "mua đứt" (không thuê bao) → chỉ chấp nhận khi giá ≥ 24 tháng thuê bao tương đương, và ghi rõ: không bảo trì/cập nhật sau bàn giao trừ khi mua gói hỗ trợ.

## MẢNG C — NHÂN BẢN cho khách mới (bán bản copy, không làm lại dự án)

Khách mới cùng ngành với app đã đóng gói → đi `references/nhan-ban-runbook.md`:
instance riêng cho khách (Worker + 2 D1 + R2 + domain + secrets riêng — đúng mô hình
"mỗi khách 1 instance" của RULES.md), KHÔNG viết tính năng mới trong lúc nhân bản.

**Cổng nhân bản** (xong hết mới được báo "đã triển khai"):
- [ ] `/api/health` OK trên domain khách (cả 2 DB + R2).
- [ ] Smoke luồng chính bằng tài khoản thật + tài khoản quyền thấp.
- [ ] Mật khẩu owner KHÔNG còn là mặc định; UI đổi mật khẩu bật.
- [ ] Ghi sổ đầy đủ: kích hoạt skill `go-live-log` (sổ kỹ thuật + khách + key) **và** thêm dòng `SO_GIA_HAN.md` (sổ tiền).
- [ ] Backup remote chạy được (`db:backup:remote` hoặc tương đương) — test 1 lần.

Khách đòi sửa nghiệp vụ ngay khi nhân bản → tách làm 2 hợp đồng: nhân bản chuẩn trước (thu tiền), tùy chỉnh sau (báo giá riêng, đi app-factory). Trộn 2 việc = dự án không đáy.

## MẢNG D — GHI SỔ, THU TIỀN & GIA HẠN (chống rơi tiền)

**Sổ tiền tập trung**: `C:\AppWeb\_BanGiao\SO_GIA_HAN.md` (plaintext, NGOÀI git — cùng chỗ với SO_BAN_GIAO). Tạo nếu chưa có, cấu trúc cố định:

```markdown
# SỔ GIA HẠN & THUÊ BAO — AppWeb
> Cập nhật lần cuối: YYYY-MM-DD · Tổng thuê bao đang chạy: X khách · MRR ước: Y đ/tháng

| Khách | App | Gói | Giá thuê bao | Chu kỳ | Ngày hết hạn | Trạng thái | Nhắc lần cuối | Ghi chú |
|---|---|---|---|---|---|---|---|---|
| Anh Triệu | KeToan | Vận hành | 1.500.000 đ/th | tháng | 2026-08-01 | 🟢 đang chạy | — | |
```

Quy tắc vận hành sổ (khớp nhịp dunning mà PlatformAdmin sẽ tự động hóa sau — `docs/SAAS_PLATFORM_OPERATIONS.md` §5):
- **Mỗi lần mở skill này**: quét sổ, liệt kê khách có hạn trong ≤ 7 ngày hoặc đã quá hạn — đề xuất hành động ngay.
- **Nhắc trước hạn T-7 / T-3 / T-1**, quá hạn **D+1 / D+3 / D+7**; mỗi lần nhắc ghi vào cột "Nhắc lần cuối" (ngày + kênh). Một mốc nhắc đúng 1 lần.
- **D+7 chưa thu được**: thống nhất với user (chủ xưởng) trước khi hạn chế dịch vụ khách — KHÔNG tự ý khóa; app công an/cư dân tuyệt đối không khóa kiểu chặn dữ liệu.
- Khi go-live khách mới hoặc đổi giá/gói → cập nhật sổ **cùng lượt** (như luật docs-cùng-lượt của xưởng).
- Đầu sổ luôn cập nhật dòng **MRR ước tính** — đó là con số sức khỏe kinh doanh duy nhất cần nhìn mỗi tuần.

**Nếu sổ chưa tồn tại** (tình trạng 2026-07-10): việc số 1 là **kiểm kê ngược** — đi qua từng app LIVE trong app-inventory, lấy dữ liệu khách/giá/hạn từ hội thoại + memory + user, dựng sổ lần đầu. Không có sổ thì mọi thứ khác là trang trí.

## Ranh giới (NHƯỜNG đúng skill)

| Việc | Đi đâu |
|---|---|
| Viết code, thêm tính năng, sửa bug | `app-factory` / `appweb-frontend` |
| XÂY PlatformAdmin/billing engine/webhook thanh toán | `saas-platform` |
| Ghi sổ kỹ thuật + credentials lúc go-live | `go-live-log` (skill này chỉ đọc & bổ sung dòng tiền) |
| Danh sách app / app nào LIVE | `appweb-ecosystem/references/app-inventory.md` |

**Tương lai**: khi PlatformAdmin live (BRD đang ở PHA 2), `SO_GIA_HAN.md` là **seed data** cho bảng
`tenants/subscriptions/invoices` — cấu trúc cột ở trên cố ý khớp data model đó. Skill này khi ấy rút về
phần ĐÓNG GÓI + BÁN; phần THU/GIA HẠN chuyển sang phần mềm.

## Chống lệch chuẩn

- Không có tiền vào (cọc/kỳ đầu) → không chạy runbook nhân bản.
- Không báo giá ngoài bảng giá dòng; muốn giá khác → sửa `references/pricing-goi-gia.md` trước (tem ngày), rồi báo.
- Mọi con số giá/khách trong references là **ảnh chụp có tem ngày** — 3 năm sau đọc phải biết cần xác minh.
- Sổ tiền nằm `_BanGiao\` NGOÀI git; file trong skill này KHÔNG chứa tên khách/giá chốt thật của deal cụ thể.
- **Tu chính skill này**: theo hiến chương `C:\AppWeb\.claude\skills\CANON.md` — sửa bản chuẩn, chạy `node scripts/check-canon.mjs --fix`, commit.
