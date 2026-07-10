# KAIRO PLATFORM — Lộ trình phân hệ (sổ chính thức, cập nhật 2026-07-10)

> Goal user: "1 hệ sinh thái ERPNext + MISA kết hợp, đủ các phân hệ, mở rộng vô hạn ngành nghề, phong cách AppWeb".
> Mỗi phân hệ = 1 app AppWeb (single-tenant/khách) đi đủ 7 PHA app-factory; bán qua PlatformAdmin
> (kairo.vn landing — catalog động `app_catalog.is_public`). Cập nhật file này MỖI KHI đổi trạng thái.

| # | Phân hệ | App / slug | Trạng thái | Ghi chú |
|---|---------|-----------|------------|---------|
| 1 | Kế toán | KeToan `ketoan` | ✅ LIVE ketoan.gpcds.site (v0.42; v0.43 platform-kit chờ deploy 4 bước) | TT99, UX MISA |
| 2 | Kho | QuanLyKho `kho` | ❌ ĐÃ GỠ (lệnh user 2026-07-10: "live là sai, xóa app hiện tại") — worker deleted, ẩn catalog; backup D1 tại `_BanGiao/backup-quanlykho-20260710-0828/`; source + D1 còn giữ | Kho vận sẽ nằm trong app KinhDoanh (phân hệ 5) |
| 3 | Sản xuất (nhựa) | SanXuatNhua `san-xuat-nhua` | 🔨 PHA 5 — **đợt 2 XONG (v0.3.0)**: luồng SX end-to-end BE (SO→WO release FIFO→QC gate→ca máy duyệt→phế/xay→close+giá thành TT99 + dashboard/notif/files/costing/sync) + FE 3 màn Đơn hàng/Lệnh SX/Ghi ca; smoke core 58/58 + flow 51/51, `npm test` = gate; fix P1 QC gate tie-break rowid | Đợt 3: Kho (nhập mua sinh lot — bắt buộc trước khi bán), Phế&Xay/QC/Bảo trì/Lịch máy/Báo cáo/AI |
| 4 | HRMS (nhân sự-công-lương) | NhanSu `nhansu` | 📐 PHA 3 đang chạy (RESEARCH + BRD xong) | Engine lương version hóa 2025↔2026; ZKTeco ADMS |
| 5 | Mua–Bán hàng + CRM + kho vận | KinhDoanh `kinhdoanh` | 🔎 PHA 1 research đang chạy | CRM pipeline + báo giá→đơn→xuất→thu + PO + công nợ 2 chiều + tồn gắn liền |
| 6 | Quản lý dự án | DuAn `duan` | 🔎 PHA 1 research đang chạy | Dự án/hạng mục/task kanban+gantt, timesheet, chi phí dự án |
| 7 | Tài sản (TSCĐ/CCDC) | TaiSan `taisan` | 🔎 PHA 1 research đang chạy | Sổ tài sản, khấu hao TT99, cấp phát-thu hồi, kiểm kê QR |
| 8 | Cổng nhân viên + Văn phòng số | VanPhong `vanphong` | 🔎 PHA 1 research đang chạy | ESS đăng nhập chung: đề xuất-phê duyệt, phòng họp, xe, lịch công tác/vé bay, công văn, thông báo, danh bạ |
| 9 | Hub launcher (màn AMIS) | — | 🧭 sau khi ≥6 phân hệ live | 1 login → lưới app theo quyền (kiểu amisapp.misa.vn/home) |
| 10 | Phòng khám ĐẦY ĐỦ nghiệp vụ | nâng GiaoViecPhongKham (nhánh feat/enterprise-v2) hoặc app mới `phong-kham` | 🕐 hàng đợi — user phản ánh 2026-07-10: tile "Phòng khám" chưa có nghiệp vụ khám (đã sửa label landing thành "Giao việc phòng khám" cho trung thực) | Cần: bệnh nhân, lịch hẹn, dịch vụ/liệu trình, hồ sơ điều trị + ảnh trước-sau, thu ngân, tồn vật tư — research PHA 1 khi có slot |

## Hạ tầng thương mại (control plane)
- PlatformAdmin **LIVE**: kairo.vn + www (landing + đăng ký thật) · admin.kairo.vn (quản trị) · id.gpcds.site (portal khách). Staging: platform-admin-staging.trieu-nt93.workers.dev.
- Executor provisioning: token CF đã cấu hình (`scripts/.provisioner.env`), D1 OK — **chờ mua Workers for Platforms ($25/th)** để chạy end-to-end bán → tự dựng app.
- Nợ vận hành: email service (reset-link/notification), payOS/SePay key thật, ESLint+integration test PlatformAdmin, KeToan 0.43 lên prod.

## Nguyên tắc chung mọi phân hệ
- Đi đủ PHA: research ≥10 nguồn/5 lớp → BRD 360° → TECHNICAL_DESIGN + FIELD_LEDGER → scaffold → build (agent BE/FE song song, ranh giới file) → verify + smoke → docs → commit. Không bịa số liệu; pháp lý tra số hiệu hiện hành.
- Chuẩn code: soi app mới nhất (hiện tại SanXuatNhua worker) + KeToan; PBKDF2 100k; tiền INTEGER; bảng bất biến không deleted_at; counters atomic; enforce quyền SERVER.
- Xong app → thêm entry registry ngành + bật `is_public/is_active` trong app_catalog → tự hiện trên landing kairo.vn.
