# Shell, Sidebar, Ctrl+K, Mobile, PWA

Read this when touching shell, navigation, command palette, mobile layout, or PWA behavior.

## Shell Reference Choice

Use `satnaing/shadcn-admin` as the reference shape because it is Vite + React + shadcn and includes built-in sidebar plus global search command. Do not copy its app wholesale.

Use official shadcn `Sidebar` as the primitive:

- `SidebarProvider`
- `Sidebar`
- `SidebarTrigger`
- `SidebarInset`
- `useSidebar`
- `collapsible="icon"`

## Desktop

- Sidebar expanded 256px, collapsed 64px.
- Sidebar has logo/app name, grouped nav, footer user menu.
- Collapse button is visible in topbar or sidebar rail.
- Keyboard shortcut: Ctrl+B or Cmd+B toggles sidebar.
- Topbar has command search trigger, user menu, theme selector.
- Ctrl+K opens command palette from anywhere after login.

## Command Palette

Minimum groups:

- "Màn hình": route/module navigation.
- "Tạo nhanh": quick create actions user can perform.
- "Dữ liệu gần đây" when record search exists.

Search matches Vietnamese labels without needing exact accents when app has normalize helper.

## Mobile

Desktop sidebar must not become the main mobile nav. Mobile uses:

- MobileTopbar.
- BottomNav with max 4 visible anchors plus FAB.
- FAB centered, 56px, opens quick-create sheet.
- "Danh sách" opens app launcher sheet.

## PWA

Every app must include:

- install prompt banner when available,
- manual install action in settings,
- update available banner,
- offline banner.

Do not let PWA banners cover the FAB or primary action.
