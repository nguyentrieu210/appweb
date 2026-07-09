# AppWeb Design Tokens Contract

Mục tiêu: 100 app giống nhau về xương UI, chỉ khác màu chủ đạo và nghiệp vụ.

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

## Theme variation rule

Mỗi app chỉ được đổi `primary`, `secondary`, `accent`, logo/icon và ảnh ngành. Không đổi component shape, spacing, sidebar, table, form drawer, state block.

Màu trạng thái success/warning/danger không được bị đồng màu với brand.
