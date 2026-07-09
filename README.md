# AppWeb

Thư mục cha chứa các app dùng chung stack **React + Cloudflare (Workers + D1 + R2)**. Mỗi app là 1 sibling folder độc lập hoàn toàn (không tooling nhân bản tự động, không code dùng chung giữa các app).

## App hiện có

- `CSDB/` — Quản lý địa bàn (CSĐB / ANCS). Xem `CSDB/README.md`.
- `QuanLyNhaTro/` — Quản lý nhà trọ (người ở, tạm trú, dữ liệu dân cư) cho công an địa bàn. Xem `QuanLyNhaTro/README.md`.

## Tài liệu dùng chung (áp dụng cho mọi app trong AppWeb)

- `docs/SPEC_NEN_TANG_APPWEB_TEMPLATE.md`: spec nền tảng/tech stack/design system chung.
- `docs/architecture.md`: mẫu kiến trúc chung (React/PWA + Netlify + Cloudflare Workers/D1/R2).
- `docs/AUTH_SETUP_LINKS.md`: link đăng ký/lấy token GitHub, Netlify, Cloudflare (không chứa secret thật).
- `RULES.md`: quy tắc bắt buộc cho AI/agent khi làm việc trong bất kỳ app nào ở đây.

Tài liệu riêng của từng app (kiến trúc cụ thể, secret/token thật, spec nghiệp vụ, changelog...) nằm trong `docs/` của chính app đó (vd `CSDB/docs/`), không đặt ở đây.

## Thêm app mới

Tạo sibling folder `C:\AppWeb\<TenApp>\` độc lập, đọc `docs/SPEC_NEN_TANG_APPWEB_TEMPLATE.md` + `RULES.md` ở đây trước khi bắt đầu.
