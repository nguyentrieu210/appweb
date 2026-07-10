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
| 4 | HRMS (nhân sự-công-lương) | NhanSu `nhansu` | ✅ **BUILD XONG TOÀN BỘ — FE 17/17 màn thật (v0.6.0), hết ComingSoon — STAGING LIVE** nhan-su-staging.trieu-nt93.workers.dev: chấm công e2e (ADMS + GPS selfie + bảng công dẫn xuất + trần OT) + xếp ca (lưới tuần + mẫu xoay 4 kíp) + sản lượng (chia % tổ + đơn giá version) + **ENGINE LƯƠNG 13 BƯỚC** (version luật 2025↔2026 snapshot, duyệt 2 cấp bất biến) + hồ sơ/HĐ (máy trạng thái, DueBadge hạn) + pháp lý timeline + cài đặt 14 key + 6 báo cáo + quyết toán 05-1BK + AI 9 tool + cron 3 khung; smoke core 40/40 + flow **96/96 TRÊN STAGING**, verify 7/7 | Đợt 7 để bán: QA mắt staging → deploy PROD + SSO Kairo Desk + bật app_catalog.is_public |
| 5 | Mua–Bán hàng + CRM + kho vận | KinhDoanh `kinhdoanh` | 🔒 **CLAIMED 2026-07-10 — session riêng đang build tại worktree `C:\AppWeb-wt-saas` (branch `feat/kinhdoanh`)**; các session khác KHÔNG đụng phân hệ này, kết quả sẽ merge về main | CRM pipeline + báo giá→đơn→xuất→thu + PO + công nợ 2 chiều + tồn gắn liền |
| 6 | Quản lý dự án | DuAn `duan` | 🔒 **CLAIMED 2026-07-10 — session riêng đang build tại `C:\AppWeb\DuAn`**; PHA 1 research (26 nguồn) + PHA 2 BRD đã xong, đang PHA 3 thiết kế kỹ thuật → build; các session khác KHÔNG đụng phân hệ này | Dự án/hạng mục/task kanban+gantt, timesheet, chi phí + ngân sách, nghiệm thu—hóa đơn—công nợ đợt (NĐ70/NĐ37/VAS14), lãi lỗ dự án real-time, bảng công suất chống double-book |
| 7 | Tài sản (TSCĐ/CCDC) | TaiSan `tai-san` | 🔒 **CLAIMED 2026-07-10 — session riêng đang build tại `C:\AppWeb\TaiSan` (repo riêng)**; PHA 1-2 (RESEARCH 27 nguồn + BRD) + PHA 3 TECHNICAL_DESIGN/FIELD_LEDGER ĐÃ DUYỆT + PHA 4 scaffold + **đợt 1/6 nền móng XONG** (auth 6 role + tổ chức + offboard chặn cứng + nhóm PL1 TT45 seed; smoke 30/30, verify 7/7); các session khác KHÔNG đụng | 2 nửa liền: sổ kế toán TT45/TT23 theo NGÀY + hiện vật QR (bàn giao ký canvas, kiểm kê quét, thanh lý gate chứng từ, nhập tồn đầu dở dang) |
| 8 | Cổng nhân viên + Văn phòng số | VanPhong `vanphong` | 🔎 PHA 1 research đang chạy | ESS đăng nhập chung: đề xuất-phê duyệt, phòng họp, xe, lịch công tác/vé bay, công văn, thông báo, danh bạ |
| 9 | Hub launcher (màn AMIS) | Kairo Desk = Portal nâng cấp (PlatformAdmin 0.5.0) | ✅ **LIVE PROD https://id.kairo.vn (2026-07-10)** — full desk MỌI nhân viên: 1 login → tile app được cấp → SSO Ed25519 120s single-use vào thẳng app; owner tự quản nhân viên (mời/khóa/reset MK) + cấp-thu app 2 mức; auto-provision role thấp nhất. QA 51/51 platform + 15/15 KeToan + staging 9/9 + **E2E PROD cổng→demo.gpcds.site PASS (replay 401)**; demo tenant chạy KeToan 0.44; mật khẩu portal owner demo: `.tenants-secrets.local.md` | id.gpcds.site giữ tương thích; gốc "/" tự về /portal; SanXuatNhua nhúng SSO khi lên prod; provisioning cần bổ sung: TỰ TẠO portal owner cho tenant mới (demo phải seed tay) |
| 10 | Phòng khám ĐẦY ĐỦ nghiệp vụ | nâng GiaoViecPhongKham (nhánh feat/enterprise-v2) hoặc app mới `phong-kham` | 🕐 hàng đợi — user phản ánh 2026-07-10: tile "Phòng khám" chưa có nghiệp vụ khám (đã sửa label landing thành "Giao việc phòng khám" cho trung thực) | Cần: bệnh nhân, lịch hẹn, dịch vụ/liệu trình, hồ sơ điều trị + ảnh trước-sau, thu ngân, tồn vật tư — research PHA 1 khi có slot |

## Hạ tầng thương mại (control plane)
- PlatformAdmin **LIVE**: kairo.vn + www (landing + đăng ký thật) · admin.kairo.vn (quản trị) · id.gpcds.site (portal khách). Staging: platform-admin-staging.trieu-nt93.workers.dev.
- Executor provisioning: token CF đã cấu hình (`scripts/.provisioner.env`), D1 OK — **chờ mua Workers for Platforms ($25/th)** để chạy end-to-end bán → tự dựng app.
- Nợ vận hành: email service (reset-link/notification + invite-link hub), payOS/SePay key thật, ESLint+integration test PlatformAdmin, KeToan 0.43+0.44 lên prod.
- Hub SSO (0.5.0, nhánh `feat/hub-sso`): trước khi deploy cần migration `0004_hub_sso.sql` remote (backup trước) + secret `SSO_PRIVATE_KEY` staging/prod (keypair ở `.env.*.local`, bulk JSON tránh CRLF) + QA mắt staging. PlatformAdmin đã có GitHub remote PRIVATE `nguyentrieu210/kairo-platform-admin` (main = 0.4.1).

## Nguyên tắc chung mọi phân hệ
- Đi đủ PHA: research ≥10 nguồn/5 lớp → BRD 360° → TECHNICAL_DESIGN + FIELD_LEDGER → scaffold → build (agent BE/FE song song, ranh giới file) → verify + smoke → docs → commit. Không bịa số liệu; pháp lý tra số hiệu hiện hành.
- Chuẩn code: soi app mới nhất (hiện tại SanXuatNhua worker) + KeToan; PBKDF2 100k; tiền INTEGER; bảng bất biến không deleted_at; counters atomic; enforce quyền SERVER.
- Xong app → thêm entry registry ngành + bật `is_public/is_active` trong app_catalog → tự hiện trên landing kairo.vn.
