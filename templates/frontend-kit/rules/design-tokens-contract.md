# AppWeb Design Tokens Contract

Mục tiêu: 100 app giống nhau về xương UI **VÀ màu** (palette chung KeToan/Toka) — chỉ khác **icon/tên + nghiệp vụ**. (Trước 2026-07: mỗi app 1 màu ngành; nay **MÀU DÙNG CHUNG** cho app tier `shared` — xem mục "Kairo shared palette" cuối file. Chỉ app `isolated` mới brand màu riêng.)

## Token bắt buộc

Mọi app phải khai báo token semantic, không hard-code màu trong component:

- `background`, `foreground`
- `surface`, `surface-foreground`
- `card`, `card-foreground`
- `popover`, `popover-foreground`
- `primary`, `primary-foreground`
- `secondary`, `secondary-foreground`
- `muted`, `muted-foreground`
- `accent`, `accent-foreground`
- `success`, `success-foreground`
- `warning`, `warning-foreground`
- `danger`, `danger-foreground`
- `border`, `input`, `ring`
- `sidebar`, `sidebar-foreground`, `sidebar-accent`, `sidebar-border`

## Spacing scale

Chỉ dùng scale này cho layout AppWeb:

- `1` = 4px: icon gap rất nhỏ.
- `2` = 8px: gap giữa icon và text, field compact.
- `3` = 12px: gap form/list item.
- `4` = 16px: padding mobile, card.
- `5` = 20px: panel vừa.
- `6` = 24px: page desktop.
- `8` = 32px: section lớn.

Không dùng padding lẻ như 13px, 18px, 22px nếu không có lý do kỹ thuật.

## Radius

- Button/Input/Select: 6px hoặc token `rounded-md`.
- Card/list item/table wrapper: 8px.
- Drawer/sheet: 16px ở cạnh trượt.
- Avatar người: tròn.
- Image sản phẩm/phòng/dịch vụ: 8px.
- Badge: 999px nếu là pill status.

## Typography

- Font: system hoặc Inter nếu app đã cấu hình.
- Page title desktop: 24px, 600.
- Page title mobile: 18-20px, 600.
- Section title: 16px, 600.
- Table body: 14px.
- Helper/error: 12-13px.
- Badge: 12px.
- Không scale font theo viewport width.

## Icon size

- Sidebar/topbar/nav: 20px.
- Table action: 16px.
- Button icon: 16px.
- Empty state: 40px.
- Stat card icon: 20px.
- FAB icon: 24px.

## Layout dimensions

- Desktop sidebar expanded: 256px.
- Desktop sidebar collapsed: 64px.
- Topbar height: 56px.
- Mobile topbar height: 56px.
- Bottom nav visual height: 68-76px plus safe area.
- FAB: 56px, centered.
- Desktop drawer: 680px default, 880px for long form, max 94vw.
- POS/cart side panel: 360-420px.
- Login card: max 400px.

## Theme variation rule (CẬP NHẬT 2026-07 — màu dùng chung)

App tier `shared` (mặc định, MỌI app mới) **KHÔNG đổi `primary`/`secondary`/`accent`** — dùng nguyên "Kairo shared palette" (KeToan/Toka) ở cuối file. Mỗi app chỉ đổi **logo/icon + tên + ảnh ngành**. Không đổi component shape, spacing, sidebar, table, form drawer, state block.

Chỉ app tier `isolated` (CSDB, QuanLyLuuTru) mới được brand màu riêng — khi đó mới dùng "Bảng hex baseline (LEGACY)" bên dưới. Màu trạng thái success/warning/danger không được bị đồng màu với brand.

## Bảng hex baseline (light + dark) — ⚠️ LEGACY (chỉ app `isolated`; app `shared` dùng "Kairo shared palette" cuối file)

Vì sao có bảng này: preset ngành chỉ cho `primary`/`accent` (+ tên tông trung tính); mọi hex còn lại
nếu để mỗi app tự chọn thì 100 app sẽ lệch nhau đúng chỗ contract muốn giống. App KHÔNG được tự chọn
hex ngoài (a) preset ngành và (b) bảng này. (Bổ sung 2026-07-10 sau eval run nha khoa: 35% quyết định
màu từng phải "tự quyết" — nay về 0.)

### Trung tính — chọn 1 trong 2 bộ theo NHIỆT ĐỘ preset ngành (slate = lạnh, stone = ấm; zinc dùng bộ slate)

| Token | Bộ LẠNH light / dark | Bộ ẤM light / dark |
|---|---|---|
| `background` | `#F8FAFC` / `#0F172A` | `#FAFAF9` / `#1C1917` |
| `foreground` | `#0F172A` / `#F1F5F9` | `#1C1917` / `#F5F5F4` |
| `surface` = `card` = `popover` | `#FFFFFF` / `#1E293B` | `#FFFFFF` / `#292524` |
| `*-foreground` (của 3 token trên) | `#0F172A` / `#F1F5F9` | `#1C1917` / `#F5F5F4` |
| `secondary` | `#F1F5F9` / `#334155` | `#F5F5F4` / `#44403C` |
| `secondary-foreground` | `#0F172A` / `#F1F5F9` | `#1C1917` / `#F5F5F4` |
| `muted` | `#F1F5F9` / `#1E293B` | `#F5F5F4` / `#292524` |
| `muted-foreground` | `#64748B` / `#94A3B8` | `#78716C` / `#A8A29E` |
| `border` = `input` | `#E2E8F0` / `#334155` | `#E7E5E4` / `#44403C` |

### Trạng thái — CỐ ĐỊNH mọi app, không đổi theo ngành

| Token | Light | Dark | Foreground (light / dark) |
|---|---|---|---|
| `success` | `#16A34A` | `#4ADE80` | `#FFFFFF` / `#052E16` |
| `warning` | `#F59E0B` | `#FBBF24` | `#451A03` / `#451A03` (vàng KHÔNG đủ AA với chữ trắng) |
| `danger` | `#DC2626` | `#F87171` | `#FFFFFF` / `#450A0A` |

### Quy tắc suy dark-mode cho màu thương hiệu (không đoán)

- `primary` dark = shade **400** cùng họ với primary light (thang Tailwind); nếu shade 400 không đạt AA
  với chữ trắng → `primary-foreground` dark = shade **950** cùng họ (đảo chữ tối), KHÔNG đổi sang họ khác.
- `accent` dark = đảo tối cùng họ (accent light nhạt → dark lấy shade 800–900 cùng họ; foreground đảo ngược lại).
- `ring` = primary của mode đang chạy.

### Sidebar — tối ở CẢ light lẫn dark mode

| Token | Giá trị | Ghi chú |
|---|---|---|
| `sidebar` | shade **950** cùng họ primary | vd primary sky → `#082F49` |
| `sidebar-foreground` | shade **100** cùng họ | vd `#E0F2FE` |
| `sidebar-accent` (mục active) | = primary (dark mode: sáng hơn 1 nấc, vd sky-600) | REG §3.1 |
| `sidebar-border` | shade **900** cùng họ | vd `#0C4A6E` |

Preset ngành "dark-first" (gym, karaoke, bida): light mode vẫn dùng đúng bảng này, chỉ đảo mode mặc định.

---

## Kairo shared palette (Toka / KeToan) — NGUỒN DUY NHẤT màu cho app `shared`

> Từ 2026-07 mọi app mới (tier `shared`) dùng NGUYÊN bộ token dưới — clone từ `C:\AppWeb\KeToan\src\frontend\app\styles.css`
> (hệ "Toka", nhân bản UX MISA). App **KHÔNG** tự chọn hex. Token = HSL không bọc `hsl()` để dùng qua `hsl(var(--x))`.
> Nếu file này lệch `KeToan/.../styles.css` (app mẫu) → **tin styles.css**, rồi cập nhật lại bảng này.

**Nhận diện:** primary `#1B4DFF` (xanh MISA) · khoá-sổ tím `#7A5AF8` (`--locked`) · success emerald `#12B76A` · warning amber `#F79009` · danger red `#F04438` · info sky · radius 10px.

### Light (`:root`)

| Token | HSL | Ghi chú |
|---|---|---|
| `--background` | `220 24% 97%` | #F6F7F9 |
| `--foreground` | `222 47% 11%` | |
| `--surface` = `--card` = `--popover` | `0 0% 100%` | trắng |
| `--border` = `--input` | `218 17% 91%` | #E4E7EC |
| `--ring` | `227 100% 55%` | = primary |
| `--muted` | `220 16% 95%` | |
| `--muted-foreground` | `221 13% 46%` | #667085 |
| `--primary` | `227 100% 55%` | **#1B4DFF** |
| `--primary-foreground` | `0 0% 100%` | |
| `--secondary` | `220 16% 95%` | |
| `--secondary-foreground` | `222 40% 22%` | |
| `--accent` | `226 100% 97%` | primary-soft (nền nav active) |
| `--accent-foreground` | `227 62% 42%` | |
| `--info` | `199 91% 48%` | sky |
| `--success` | `152 82% 39%` | #12B76A |
| `--warning` | `34 94% 50%` | #F79009 |
| `--danger` / `--destructive` | `4 86% 58%` | #F04438 |
| `--locked` | `252 90% 66%` | #7A5AF8 (khoá sổ) |
| `--radius` | `0.625rem` | 10px |

### Dark (`.dark`)

| Token | HSL |
|---|---|
| `--background` | `222 47% 8%` |
| `--foreground` | `210 40% 96%` |
| `--surface` = `--card` = `--popover` | `222 40% 11%` |
| `--border` = `--input` | `217 19% 24%` |
| `--primary` | `227 100% 68%` |
| `--primary-foreground` | `222 47% 8%` |
| `--secondary` | `217 19% 20%` |
| `--accent` | `222 40% 18%` |
| `--muted` | `217 19% 18%` |
| `--muted-foreground` | `218 14% 65%` |
| `--success` | `152 62% 48%` |
| `--warning` | `38 92% 56%` |
| `--danger` | `4 82% 63%` |
| `--locked` | `252 88% 74%` |

> Bảng "trung tính lạnh/ấm" + "suy dark-mode màu brand" phía trên là **LEGACY** (chỉ app `isolated` tự chọn brand).
> App `shared` **bỏ qua** — copy nguyên bộ token này (kèm raw `--tk-*` từ styles.css KeToan nếu port AppShell/Dashboard).
