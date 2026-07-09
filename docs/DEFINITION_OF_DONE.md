# Definition of Done (DoD) — 1 task chỉ "xong" khi tick hết

> Dán checklist này vào mỗi PR. Không tick đủ = chưa merge. Ngắn gọn, cụ thể, kiểm được — khác với RULES.md (giải thích chi tiết), đây là **cổng cuối**.

## A. Chức năng & nghiệp vụ
- [ ] Làm đúng yêu cầu đã chốt (bám BRD/issue), không thừa không thiếu.
- [ ] Đã test **luồng chính bằng browser thật** (không chỉ tin build xanh) — xem `preview_*`/thao tác thật.
- [ ] Đã test **phân quyền**: tài khoản quyền thấp bị chặn đúng, kể cả **gọi thẳng API bypass UI** (không chỉ ẩn nút).
- [ ] Trường hợp rỗng/lỗi/mất mạng xử lý đàng hoàng (empty state, lỗi tiếng Việt, không trắng trang).

## B. Chất lượng code & UI (theo RULES.md)
- [ ] Theo stack chuẩn (shadcn/ui + TanStack Table + RHF/Zod), **không tự dựng lại thứ shadcn có sẵn**.
- [ ] Đã đối chiếu **Frontend Screen Contracts** trong `.claude/skills/app-factory/references/` cho màn đang làm (bảng/form/mobile/PWA/màn lõi).
- [ ] Mobile & desktop đúng rule tách biệt (BottomNav+FAB, form full-screen mobile, bảng→card mobile).
- [ ] Bảng chính có selection rail/checkbox + cột dữ liệu 1 STT + cột dữ liệu 2 ảnh/avatar khi cần + search/filter + bulk action + inline action theo trạng thái.
- [ ] Form chính có link-field kiểu ERPNext/Frappe khi liên kết dữ liệu và có nút bước tiếp theo theo workflow.
- [ ] Loading = skeleton, xóa = confirm+undo, submit = disable+loading, lỗi = tiếng Việt dễ hiểu, ngày/tiền/SĐT qua `shared/format.ts`.
- [ ] Nút icon-only có `aria-label`; không phá focus ring; dark mode không vỡ.

## C. Cổng chặn tự động — MÁY ép (xanh mới merge)
- [ ] `npm run verify` **xanh mọi gate bắt buộc**: typecheck (toàn bộ web+worker — app mới 1 gate `tsc -b`/`check`, app cũ 2 gate) + build + secret-scan + dep-audit (không CRITICAL) + test (nếu đã có test).
- [ ] Không có secret trong diff (`.gitignore` chặn `.env*`/`.dev.vars`; không hardcode token/salt trong code).
- [ ] CI trên PR **xanh** + **Branch protection `ci` đã bật** cho `main`.

> Mục C do MÁY cưỡng chế (verify/CI). Mục A/B/D/E dưới đây phần lớn do NGƯỜI cam kết (tick tay) — đặc biệt "test phân quyền bypass API" là điểm tin-cậy-con-người còn lại; đưa dần thành integration test (mục D) để máy ép luôn.

## D. Test (nâng dần theo `docs/TESTING_STRATEGY.md`)
- [ ] Logic thuần mới/khó (parser, permission check, format, state machine) có **unit test**.
- [ ] Route đụng **phân quyền/dữ liệu nhạy cảm** có **integration test** (đúng quyền → 200, sai quyền → 403/404).
- [ ] Nếu đổi luồng chính: có/cập nhật **E2E** happy-path (login → việc chính → kết quả).

## E. Tài liệu (cùng lượt, không để nợ)
- [ ] `AI_PROJECT_CONTEXT.md` của app cập nhật (trạng thái/kiến trúc/việc tiếp).
- [ ] `PROJECT_STRUCTURE.md` cập nhật nếu đổi cấu trúc/thêm file quan trọng.
- [ ] `changelog.md` thêm 1 dòng cho thay đổi đáng kể.
- [ ] Tạo tài nguyên mới (D1/R2/domain/secret) → ghi ID vào `.env.local` + note ở `AI_PROJECT_CONTEXT.md`, **không** vào file công khai.

## F. Git & PR
- [ ] Làm trên nhánh (`feat/…|fix/…`), **không commit thẳng `main`**.
- [ ] Commit theo Conventional Commits; PR có mô tả + checklist này đã tick.

---

**Rút gọn 30 giây (dán vào PR):**
```
DoD: [ ] browser thật + phân quyền(bypass API) · [ ] npm run verify xanh · [ ] không lộ secret
     [ ] test cho logic/permission/luồng mới · [ ] docs (context/structure/changelog) · [ ] nhánh+PR, không commit main
```
