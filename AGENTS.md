# AGENTS.md — đọc file này TRƯỚC khi làm bất cứ gì trong `C:\AppWeb\`

> Mọi AI/agent hoặc người mới: đây là điểm vào. Đọc 60 giây, biết phải đọc gì tiếp và luật nào không được phá.

## 🚫 CẤM ĐOÁN MÒ VÀ BUỘC DEEP RESEARCH (NO-GUESSWORK & DEEP RESEARCH POLICY)
- **Tuyệt đối cấm suy đoán**: AI không được tự ý giả định sự tồn tại hay nội dung của bất kỳ tệp tin, thư mục, API route hoặc cấu hình nào.
- **Nguyên tắc "Chạy Tool trước, Trả lời sau"**: Trong **mọi lượt phản hồi** đầu tiên của phiên làm việc hoặc khi nhận yêu cầu mới từ người dùng, hành động đầu tiên của AI **bắt buộc** phải là gọi tối thiểu một công cụ tra cứu cục bộ (`grep_search`, `list_dir`, `view_file`) hoặc công cụ nghiên cứu web (`search_web`, `browser_subagent`) để khảo sát thực tế. CẤM phản hồi bằng văn bản trơn nếu chưa chạy ít nhất một công cụ tra cứu trong lượt đó.
- **Quy định Nghiên cứu nghiệp vụ diện rộng (Deep Web Research)**: Khi nghiên cứu nghiệp vụ mới hoặc thêm tính năng lớn (Pha 1), AI **bắt buộc** phải sử dụng các công cụ nghiên cứu diện rộng `search_web`, `browser_subagent` để quét mạng, tìm tài liệu chuẩn. **Bắt buộc khảo sát tối thiểu 10 nguồn/trang web khác nhau** trên Internet trước khi viết BRD.
- **Bắt buộc đính kèm Nhật ký tra cứu (Search Audit Log)**: Cuối mỗi phản hồi ở Pha 1 (Intake/Nghiên cứu) hoặc khi đề xuất giải pháp, AI bắt buộc phải vẽ một bảng Nhật ký tra cứu liệt kê chính xác các công cụ đã chạy, mục tiêu tra cứu và thông tin thu thập được từ thực tế (bao gồm cả các nguồn web đã đọc).
- **Kiểm chứng chéo**: Sau khi viết code Frontend, phải kiểm tra chéo các đường dẫn import để đảm bảo khớp 100% với thực tế, tránh lỗi import nhầm.

`C:\AppWeb\` là **công xưởng tạo app**: bộ luật + khuôn mẫu + cổng chặn để sản xuất app quản lý/SaaS chất lượng đồng nhất (React + shadcn/ui + Cloudflare Worker/D1/R2). Mỗi app là 1 thư mục con (`CSDB/`, `QuanLyNhaTro/`, `CanHoDichVu/`).

## Đọc theo thứ tự này
1. **`RULES.md`** — luật SẮT về stack, UI/UX, backend, quy trình. Không được tự chế khác.
2. **`docs/DEFINITION_OF_DONE.md`** — checklist 1 task coi là "xong". Dán vào mọi PR.
3. **`docs/SAAS_FEATURE_ROADMAP.md`** — 72 tính năng xếp tier khi nâng cấp/nghiệm thu.
4. **`<App>/docs/AI_PROJECT_CONTEXT.md`** — bối cảnh + trạng thái riêng app đang làm (đọc TRƯỚC khi động vào 1 app cụ thể).
5. **`CONTRIBUTING.md`** — git/branch/commit/PR + cách chạy cổng chặn.
6. Làm control plane bán nhiều khách? → **`docs/SAAS_PLATFORM_OPERATIONS.md`** (PlatformAdmin/billing/tenant lifecycle/HMAC).

## Dùng skill nào?
- **`app-factory`** — TẠO app mới hoặc thêm TÍNH NĂNG cho 1 app nghiệp vụ (kể cả app SaaS bán cho end-user): intake→BRD→scaffold→build→verify→docs→release.
- **`appweb-frontend`** — làm UI frontend AppWeb: shadcn shell, sidebar thụt vào, Ctrl+K, BottomNav/FAB, PWA, Login/Dashboard/CRUD table/FormDrawer/link field kiểu ERPNext/workflow action. Dùng riêng skill này khi việc chủ yếu là giao diện; nếu đang đi cả quy trình app mới/module lớn thì `app-factory` vẫn là skill chính nhưng phải đọc contract của `appweb-frontend`.
- **`saas-platform`** — làm tầng **control-plane** bán/vận hành NHIỀU khách: **PlatformAdmin / billing / thanh toán / nhắc nợ / suspend / tenant lifecycle / customer portal / support ticket / auto-provisioning**. KHÁC app-factory (đó là bên trong 1 app, đây là quản nhiều app/khách).
- Các skill này đặt **cả ở cấp user** (`~/.claude/skills/`, bản con trỏ) nên gọi được ở **mọi phiên/mọi thư mục**; bản chuẩn đầy đủ ở `C:\AppWeb\.claude\skills\`. Sửa quy trình = sửa bản `C:\AppWeb\` (con trỏ chỉ trỏ về đó).
- **1 lệnh bootstrap:** app mới `node templates/scaffold.mjs <slug> "<Tên>"`; bật cổng cho app có sẵn `node templates/activate-gates.mjs` (chạy từ thư mục app).

## 5 luật vàng (vi phạm = làm lại)
1. **KHÓA CHẶT QUY TRÌNH PHÊ DUYỆT TỪNG BƯỚC (GATED PROCESS)**: Tuyệt đối không được nhảy thẳng sang bước tiếp theo (đặc biệt là chạy lệnh scaffold hoặc code trong file) khi chưa hoàn thành bước trước và chưa nhận được sự đồng ý rõ ràng từ user trong cuộc hội thoại (bằng chữ "Duyệt", "Đồng ý", "Proceed", hoặc tương đương):
   - **Muốn làm BRD (Pha 2)** -> Phải hoàn thành Intake (Pha 1) và được user duyệt.
   - **Muốn Thiết kế kỹ thuật (Pha 3)** -> Phải hoàn thành BRD 360 độ (Pha 2) và được user duyệt.
   - **Muốn Scaffold (Pha 4) / Build (Pha 5)** -> Phải hoàn thành Thiết kế kỹ thuật (Pha 3) và được user duyệt.
   Mọi hành vi tự ý "chạy lèo" bỏ qua việc dừng lại xin duyệt đều bị coi là vi phạm nghiêm trọng; các dòng code tự sinh ra sẽ bị xóa bỏ và làm lại từ đầu.
2. **Không commit thẳng lên `main`** — làm trên nhánh `feat/…|fix/…`, mở PR, CI phải xanh (CONTRIBUTING.md).
3. **`npm run verify` phải XANH mọi gate bắt buộc** trước khi mở PR/deploy. Gate **bắt buộc** (đỏ/chưa-cấu-hình-được = chặn): typecheck + build + secret-scan + dep-audit(CRITICAL) + test (nếu app đã có test). **Khuyến nghị** (warn): lint, test-khi-chưa-có, HIGH audit. CI chạy đúng script này. **Branch protection trên `main` là BẮT BUỘC**: require PR + require status check **`verify`** (tên JOB trong workflow `ci`, KHÔNG phải tên workflow) — không bật = CI vô nghĩa.
4. **Không đọc/ghi đè app khách thật khi chưa có git** mà không hỏi — nhiều app chưa `git init`, không có đường lùi. Xác nhận trước khi xóa/ghi đè.
5. **Sửa code là phải cập nhật tài liệu cùng lượt** — `AI_PROJECT_CONTEXT.md` + `PROJECT_STRUCTURE.md` + `changelog.md` của app (RULES.md đầu file).

## Chạy cổng chặn (bất kỳ app nào)
```bash
cd C:\AppWeb\<App>
npm run verify        # typecheck + build + secret-scan + audit + test — phải xanh gate bắt buộc
```
App chưa có `verify`? **1 lệnh:** `cd C:\AppWeb\<App> && node ../templates/activate-gates.mjs` (idempotent — copy verify.mjs→`scripts/`, thêm script `verify`, đảm bảo `.gitignore` chặn secret, thêm `.github/workflows/`; KHÔNG tự git init). Thủ công tương đương: `CONTRIBUTING.md` mục "Kích hoạt cổng chặn cho 1 app".

## Cấu trúc thư mục công xưởng
```
C:\AppWeb\
  AGENTS.md              ← file này
  RULES.md               ← luật SẮT
  CONTRIBUTING.md        ← git + gate
  docs/                  ← DEFINITION_OF_DONE, TESTING_STRATEGY, RELEASE_AND_OPS, SAAS_FEATURE_ROADMAP
  templates/             ← verify.mjs, ci.yml, deploy.yml, gitignore.template + scaffold.mjs (sinh app mới) + activate-gates.mjs (bật cổng cho app có sẵn)
  .claude/skills/         ← app-factory + appweb-frontend + saas-platform (bản chuẩn; con trỏ mirror ở ~/.claude/skills/)
  CSDB/ QuanLyNhaTro/ CanHoDichVu/ ← các app (mỗi app 1 git repo riêng)
```
