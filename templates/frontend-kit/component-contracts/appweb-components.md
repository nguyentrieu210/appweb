# AppWeb Component Inventory

Triển khai component thật theo thứ tự này.

## Phase 1 - Shell

- `AppWebShell`: desktop sidebar collapsible + topbar + mobile bottom nav.
- `AppWebSidebar`: dùng shadcn `Sidebar` với `collapsible="icon"`.
- `AppWebCommandPalette`: Ctrl+K, tìm màn hình trước, record sau.
- `AppWebBottomNav`: Tổng quan, FAB, Danh sách, Cài đặt.
- `AppWebPwaManager`: install/update/offline banners.

## Phase 2 - State and format

- `AppWebStateBlock`: loading/empty-filtered/empty-new/error/permission.
- `AppWebStatusBadge`: status config driven.
- `AppWebImageCell`: view/upload/capture image.
- `AppWebBulkActionBar`.

## Phase 3 - Data and form

- `AppWebDataView`: TanStack Table + mobile card.
- `AppWebFormDrawer`: mobile full-screen, desktop right drawer.
- `AppWebLinkField`: ERPNext-like link field with nested create.
- `AppWebFieldRenderer`: render by field type.

## Phase 4 - Page templates

- `AppWebLoginPage`.
- `AppWebDashboardTemplate`.
- `AppWebCrudPageTemplate`.
- `AppWebImportWizard`.
- `AppWebSettingsTemplate`.
- `AppWebOrderCheckoutTemplate`.
- `AppWebPOSTemplate`.

## Import rule

App code imports AppWeb components from one namespace:

```ts
import { AppWebDataView, AppWebFormDrawer, AppWebLinkField } from "@/components/appweb";
```

Do not import internal subcomponents from random paths in page code.
