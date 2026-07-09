# Architecture

Kiến trúc nền (chỉ Cloudflare — Google Sheets/Apps Script đã bị xóa 2026-07-05, xem `docs/MIGRATION_PLAN.md`):

- Frontend React/PWA (`apps/web`) deploy trên Netlify.
- Backend API: Cloudflare Workers (`apps/worker`).
- Database: Cloudflare D1 (SQLite).
- File storage: Cloudflare R2 (chưa bật).
- GitHub lưu source.
- Cloudflare quản lý domain/DNS/security.

