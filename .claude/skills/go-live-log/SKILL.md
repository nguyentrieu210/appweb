---
name: go-live-log
description: >-
  Ghi "sổ bàn giao / go-live" tập trung cho các app AppWeb ngay khi một app lên
  production và được chốt với khách. Hãy DÙNG skill này bất cứ khi nào người dùng
  báo hiệu một app đã live hoặc đã bàn giao — kể cả khi họ không nói chữ "sổ" hay
  "log" — ví dụ: "app KeToan đã live rồi", "đã deploy cho khách", "app này chốt
  với khách hàng X", "đã lên domain ...", "bàn giao xong app ...", "go-live app
  ...", "ghi lại app này đã chốt". Skill tự đọc wrangler.toml/.dev.vars/.env/git
  của app để điền tài nguyên Cloudflare (Worker, D1 + database_id, R2, KV, cron)
  và ghi đầy đủ khách hàng, ngành hàng, địa chỉ, subdomain, toàn bộ key/tài khoản
  (plaintext, không che) vào C:\AppWeb\_BanGiao\SO_BAN_GIAO.md. KHÔNG dùng cho
  việc deploy/scaffold/sửa code trong app (đó là app-factory) — skill này chỉ lo
  GHI SỔ sau khi app đã chạy thật.
---

# Go-live / Sổ bàn giao logger

Mục tiêu: mỗi khi một app AppWeb lên production và chốt với khách, để lại **một
bản ghi vĩnh viễn, đầy đủ** để sau này tra cứu tức thì — app nào của khách nào,
chạy trên subdomain/tài nguyên Cloudflare nào, tài khoản owner và các key là gì.
Đây là "CMDB thủ công" của xưởng: giá trị nằm ở chỗ **không bao giờ mất dấu** một
khách hay một cái key nào.

Người dùng đã yêu cầu rõ: **ghi hết, plaintext, không che giấu**. Tôn trọng điều
đó — đừng redact key, đừng thay bằng `***`. (An toàn nằm ở *vị trí file*, xem
mục Quy tắc.)

## Nguyên tắc cốt lõi: ghi trước, hỏi sau

Đừng chặn cuộc hội thoại để phỏng vấn từng trường. Cào tất cả những gì có thể tự
suy ra, viết ngay bản ghi, đánh dấu chỗ thiếu bằng `⬜`, rồi ở cuối liệt kê đúng
những câu hỏi còn thiếu để người dùng trả lời gọn trong một lượt. Người dùng bận
— một cái sổ 80% điền sẵn + 5 câu hỏi tốt hơn nhiều so với 15 câu hỏi trước khi
ghi được dòng nào.

## Quy trình

1. **Xác định app + thư mục.** Từ câu của người dùng suy ra tên app và map sang
   `C:\AppWeb\<App>\`. Nếu mơ hồ (nhiều app khớp / gõ tắt), hỏi đúng một câu chốt
   thư mục rồi đi tiếp. Nếu người dùng chỉ định nơi ghi sổ khác, tôn trọng.

2. **Cào dữ liệu tự động** (xem mục "Nguồn dữ liệu"). Đọc song song các file cấu
   hình để điền Nhóm C (app) và Nhóm D (hạ tầng) gần như trọn vẹn, và vớt được gì
   cho Nhóm E (key) thì vớt.

3. **Vét hội thoại + memory.** Tên khách, ngành, giá, tài khoản owner... thường
   đã xuất hiện đâu đó trong hội thoại hiện tại hoặc trong memory của user (các
   dòng kiểu `owner ngocanh/NgocAnh@2026`, `acct trieu.nt93`). Lấy hết.

4. **Ghi vào sổ** `C:\AppWeb\_BanGiao\SO_BAN_GIAO.md` (xem "Cách ghi file"). Tạo
   file nếu chưa có; cập nhật bảng index ở đầu; thêm **hoặc cập nhật** mục chi
   tiết của app (đừng tạo trùng — một app một mục).

5. **Chốt bằng danh sách bổ sung.** In ra màn hình các trường còn `⬜` dưới dạng
   câu hỏi ngắn gọn, đánh số, để người dùng trả lời một lượt. Khi họ trả lời, cập
   nhật lại sổ.

## Nguồn dữ liệu để cào

Đọc những file này trong `C:\AppWeb\<App>\` (bỏ qua `node_modules`):

| Nguồn | Rút ra được |
|---|---|
| `wrangler.toml` / `wrangler.jsonc` | Worker `name`, `routes`/`custom_domain` → subdomain; mỗi `[[d1_databases]]` → binding + database_name + **database_id**; `[[r2_buckets]]`; `[[kv_namespaces]]`; `[triggers] crons`; `[vars]` (vd APP_VERSION); account_id nếu có |
| `.dev.vars`, `.env`, `.env.local`, `.prod.vars` | Secrets/token bên thứ 3, JWT/HMAC secret, API token — **key thật, lấy hết** |
| `package.json` | Tên, version, script deploy |
| git (`git remote -v`, `git rev-parse`) | URL repo, branch. Kiểm public/private nếu remote GitHub |
| `README.md`, `docs/`, `AGENTS.md` | Mô tả nghiệp vụ, tên khách, domain, ghi chú vận hành |
| Hội thoại hiện tại + memory user | Khách, ngành, địa chỉ, giá, tài khoản owner, blocker |

Lưu ý về secret Cloudflare: những secret đặt bằng `wrangler secret put` **không**
đọc lại được từ file — nếu thấy code tham chiếu `env.FOO` mà không có trong
`.dev.vars`, ghi tên biến đó và đánh `⬜ (secret trên CF, không đọc được từ máy)`
thay vì bỏ trống im lặng.

## Cách ghi file `SO_BAN_GIAO.md`

Một file tổng, cấu trúc cố định:

```
# SỔ BÀN GIAO — AppWeb
> Cập nhật lần cuối: <YYYY-MM-DD> · <N> app đang live
> ⚠️ File chứa key/mật khẩu plaintext — KHÔNG commit/push, KHÔNG chia sẻ ra ngoài.

## Bảng index
| App | Khách hàng | Ngành | Subdomain | Ngày live | Trạng thái |
|-----|-----------|-------|-----------|-----------|-----------|
| KeToan | ... | Kế toán DV | ketoan.gpcds.site | 2026-07-xx | 🟢 LIVE |

---

## <App> — <Khách hàng>        <!-- neo cố định, 1 app 1 mục -->
_Go-live: <ngày> · Cập nhật mục: <ngày>_

### A. Khách hàng
...
### B. Thương mại
...
### C. App
...
### D. Hạ tầng Cloudflare
...
### E. Tài khoản & Key
...
### F. Vận hành & việc tồn
...
### ⬜ Cần bổ sung
- [ ] ...
```

Quy tắc ghi:
- **Cập nhật, không nhân bản.** Nếu đã có `## <App> — ...`, sửa tại chỗ mục đó và
  dòng index tương ứng; cập nhật cả `Cập nhật lần cuối` ở đầu file. Chỉ thêm mục
  mới khi app chưa có.
- Trường thiếu → ghi `⬜` (không xoá nhãn trường) và thêm vào checklist "Cần bổ sung".
- Ngày dùng dạng tuyệt đối `YYYY-MM-DD` (đổi "hôm nay/tuần trước" sang ngày thật).
- Trạng thái: 🟢 LIVE · 🟡 demo/staging · 🔴 tạm dừng.

## Template bản ghi (điền đầy đủ nhãn, kể cả khi để trống)

```
## <App> — <Khách hàng>
_Go-live: <ngày> · Cập nhật mục: <ngày>_

### A. Khách hàng
- Tên / công ty: 
- Người liên hệ (chức vụ): 
- SĐT / Zalo / Email: 
- Ngành hàng: 
- Địa chỉ: 
- Mã số thuế: 

### B. Thương mại
- Ngày chốt / go-live: 
- Gói & phạm vi: 
- Giá & hình thức (trọn gói / thuê bao): 
- Ngày hết hạn / chu kỳ gia hạn: 
- Bảo hành / SLA hỗ trợ: 

### C. App
- Mô tả nghiệp vụ (1 dòng): 
- Source local: C:\AppWeb\<App>
- Repo git & visibility: 
- Version đang chạy: 

### D. Hạ tầng Cloudflare
- Account ID: 
- Worker: 
- Domain / subdomain (zone): 
- D1: <binding> · <name> · <database_id>   (liệt kê từng DB)
- R2 bucket: 
- KV: 
- Cron: 
- Queue / Durable Object: 

### E. Tài khoản & Key   (ghi hết, plaintext)
- Owner/Admin app: <user> / <mật khẩu> — đã đổi pass ban đầu? 
- Cloudflare API token (quyền): 
- JWT / session secret: 
- HMAC internal key: 
- Key bên thứ 3 (Zalo / SMTP / SMS / payment / maps): 
- Vị trí .env / .dev.vars: 

### F. Vận hành & việc tồn
- Trạng thái: 
- Đã bàn giao khách? 
- Backup / export dữ liệu: 
- Việc tồn / blocker: 
- Ghi chú: 

### ⬜ Cần bổ sung
- [ ] <những trường chưa điền được>
```

## Quy tắc an toàn cho file sổ (quan trọng)

Người dùng muốn ghi key trần — ổn, nhưng file này **tuyệt đối không được lọt lên
git/public**. (User từng có repo public vô tình lộ.) Vì vậy:
- Luôn đặt sổ ở `C:\AppWeb\_BanGiao\` — **ngoài** mọi repo app.
- Nếu vì lý do gì phải ghi vào trong một thư mục có `.git`, kiểm `.gitignore` và
  thêm dòng loại trừ trước khi ghi; cảnh báo người dùng một câu.
- Với app công an / nhạy cảm: nhắc người dùng rằng mục này chứa credential thật.

## Ví dụ ngắn

**Người dùng:** "App KeToan lên rồi nhé, chốt với anh Triệu bên dịch vụ kế toán."

**Skill làm:** đọc `C:\AppWeb\KeToan\wrangler.toml` → điền Worker `ketoan-prod`,
domain `ketoan.gpcds.site`, D1 `ketoan-platform` (`59c3311d-…`) + `ketoan-customer`
(`b647…`), R2 `ketoan-files`, cron `0 17 * * *`, version `0.28.0`; đọc `.dev.vars`
lấy key; lấy "anh Triệu / kế toán dịch vụ" từ câu người dùng và tài khoản
`trieu.nt93` từ memory; ghi mục `## KeToan — Anh Triệu (Kế toán DV)` + dòng index;
rồi hỏi gọn: *"Cần bổ sung: (1) SĐT/Zalo anh Triệu? (2) giá & hình thức thanh
toán? (3) mật khẩu owner đã đổi chưa? (4) địa chỉ/MST?"*

## Tu chính skill này

Theo hiến chương `C:\AppWeb\.claude\skills\CANON.md` — bản chuẩn là file này
(trong repo canon `C:\AppWeb`); con trỏ ở `~/.claude/skills/go-live-log/` chỉ
mang frontmatter + chỉ dẫn đọc bản chuẩn. Sửa xong chạy
`node C:\AppWeb\scripts\check-canon.mjs` rồi commit.
