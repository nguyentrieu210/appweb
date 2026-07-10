# KAIRO PLATFORM — Lộ trình phân hệ (sổ chính thức, cập nhật 2026-07-10)

> Goal user: "1 hệ sinh thái ERPNext + MISA kết hợp, đủ các phân hệ, mở rộng vô hạn ngành nghề, phong cách AppWeb".
> **QUYẾT ĐỊNH 2026-07-10 — "bỏ ERPNext, build cái của mình đúng stack":** hướng frontend-trên-ERPNext (C:\Kairo, VPS erp.kairo.vn) khai tử;
> "ERPNext + MISA" chỉ còn là CHUẨN THAM CHIẾU nghiệp vụ (FE-spec.md cũ tại C:\Kairo\<module>\ dùng để đối chiếu scope khi viết BRD).
> Mọi phân hệ build MỚI 100% trên stack AppWeb (React + Hono + D1/R2), bán qua PlatformAdmin.
> Mỗi phân hệ = 1 app AppWeb (single-tenant/khách) đi đủ 7 PHA app-factory; bán qua PlatformAdmin
> (kairo.vn landing — catalog động `app_catalog.is_public`). Cập nhật file này MỖI KHI đổi trạng thái.

| # | Phân hệ | App / slug | Trạng thái | Ghi chú |
|---|---------|-----------|------------|---------|
| 1 | Kế toán | KeToan `ketoan` | ✅ LIVE ketoan.gpcds.site (v0.42; v0.43 platform-kit chờ deploy 4 bước) | TT99, UX MISA |
| 2 | Kho | QuanLyKho `kho` | ❌ ĐÃ GỠ (lệnh user 2026-07-10: "live là sai, xóa app hiện tại") — worker deleted, ẩn catalog; backup D1 tại `_BanGiao/backup-quanlykho-20260710-0828/`; source + D1 còn giữ | Kho vận sẽ nằm trong app KinhDoanh (phân hệ 5) |
| 3 | Sản xuất (nhựa) | SanXuatNhua `san-xuat-nhua` | ✅ **BUILD XONG toàn bộ 16 màn (v0.5.0) — STAGING LIVE** san-xuat-nhua-staging.trieu-nt93.workers.dev: đợt 4 thêm Báo cáo 7 mã + Hỏi AI (Workers AI 10 tool scope session) + Lịch máy kéo-thả + Nhập liệu + cron 3 khung (backup R2 test OK) + ESLint; verify 7/7, smoke 91/91 CHẠY TRÊN STAGING | Còn trước khi bán: QA mắt trên staging → deploy PROD + bật app_catalog.is_public |
| 4 | HRMS (nhân sự-công-lương) | NhanSu `nhansu` | 🔨 **PHA 5 — đợt 2 XONG (v0.2.0)**: CHẤM CÔNG end-to-end — máy vân tay ADMS đẩy thật (SN whitelist + log mồ côi map) + punch GPS selfie session-only + **engine bảng công dẫn xuất** (X/P/K/O, OT chỉ khi có đơn min(đơn, log ngoài ca), chặn trần 12/40/200h từ lúc gửi, đã chốt = bất biến) + đơn từ 10 loại + quỹ phép; smoke core 40/40 + flow 56/56 (v0.3.0: + xếp ca rotation 3ca4kíp/SHIFT_OVERLAP/kéo-thả + sản lượng piece-rate version/chia % tổ/confirm đúng tổ), verify 7/7 | Đợt 4: engine lương 13 bước; đợt 5: quyết toán + AI + staging + FE |
| 5 | Mua–Bán hàng + CRM + kho vận | KinhDoanh `kinhdoanh` | 🔒 **CLAIMED 2026-07-10 — session riêng đang build tại worktree `C:\AppWeb-wt-saas` (branch `feat/kinhdoanh`)**; các session khác KHÔNG đụng phân hệ này, kết quả sẽ merge về main | CRM pipeline + báo giá→đơn→xuất→thu + PO + công nợ 2 chiều + tồn gắn liền |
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
