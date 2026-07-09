# AppWeb Frontend Retrofit Playbook

Use this when applying the AppWeb frontend kit to a real app or when rebuilding an app UI to be identical to the AppWeb standard.

## Goal

The output is not a one-off pretty page. The output is a repeatable frontend system where every module is driven by the same contracts:

- Shell: sidebar, topbar, Ctrl+K, mobile BottomNav/FAB, PWA manager.
- Data: AppWebDataView with fixed table/card behavior.
- Form: AppWebFormDrawer with ERPNext-style link fields.
- Workflow: status config, next actions, audited server transitions.
- Visual QA: desktop and mobile screenshots prove the layout.

## Retrofit Order

1. Inventory the app
   - Locate frontend root, router, layout shell, auth screens, component folders, theme files, package dependencies, and PWA/service worker files.
   - Identify whether shadcn/ui, TanStack Table, React Hook Form, Zod, lucide-react, and a command palette already exist.
   - List screens by type: login, dashboard, CRUD list, form/detail, settings, import/export, POS/order, appointment, payment, inventory.

2. Establish the shared shell
   - Desktop: app sidebar with expanded width 256px and collapsed icon width 64px, visible collapse trigger, grouped nav, topbar search trigger.
   - Command palette: Ctrl+K/Cmd+K opens global command. Search order is navigation, create actions, records, settings.
   - Mobile: topbar plus BottomNav max 4 visible items and centered 56px FAB. FAB opens quick-create sheet.
   - PWA: install, update available, offline, and sync-pending states exist before module work is called done.

3. Create or align the AppWeb component namespace
   - Page code imports from one namespace such as `@/components/appweb`.
   - Expose the fixed components listed in `C:\AppWeb\templates\frontend-kit\component-contracts\appweb-components.md`.
   - Keep app business pages thin: pages pass configs and handlers; shared components own layout, states, keyboard behavior, and responsive behavior.

4. Convert one representative module first
   - Pick the module with the richest workflow, not the easiest table.
   - Write a module config based on `C:\AppWeb\templates\frontend-kit\blueprints\module.blueprint.json`.
   - Include entity labels, permissions, fields, table columns, filters, workflow states, row transitions, bulk actions, and next actions.
   - Use this module as the local example for the rest of the app.

5. Convert all CRUD modules
   - Replace custom tables with AppWebDataView.
   - Ensure table order is selection rail, STT, image/avatar when applicable, primary details, then app-specific columns.
   - Add toolbar search over the declared fields, status/date filters, saved query if the app already supports it, and bulk delete/export/status actions where permissions allow.
   - Mobile becomes cards with the same status, image, key details, row action menu, and selection mode.

6. Convert forms and linked entities
   - Replace route-only forms or ad hoc dialogs with FormDrawer.
   - Mobile FormDrawer is full-screen. Desktop FormDrawer is a right drawer with sticky footer.
   - Link fields use searchable options and include `+ Thêm mới` when allowed.
   - Nested create opens the target form without losing the current draft; after save, return to the original form and auto-fill the new record.
   - Footer buttons must show the next logical work: save, save and create next, receive guest, check in, collect money, complete, print, send notification, or app-specific transitions.

7. Normalize states and feedback
   - Loading uses skeleton shaped like the final screen, not a loose spinner.
   - Empty-new tells what to create first.
   - Empty-filtered offers clear filter reset.
   - Error states have retry and Vietnamese text.
   - Permission-denied states explain the missing action without leaking hidden data.
   - Destructive actions require confirm and undo where business rules allow.

8. Verify the contract
   - Run typecheck/build or the app's verify command.
   - Open the app in browser and check desktop plus mobile widths.
   - Confirm sidebar collapse, Ctrl+K, BottomNav, FAB, table selection, bulk actions, image upload/capture, FormDrawer, link-field nested create, and workflow buttons.
   - Capture screenshots when layout changed.
   - Update app docs: what screens were converted, remaining screens, and any verification gap.

## Default Decisions

Use these when the app does not specify otherwise:

- Sidebar groups: Tổng quan, Vận hành, Dữ liệu, Báo cáo, Cài đặt.
- BottomNav items: Tổng quan, Danh sách, Báo cáo, Cài đặt. FAB is always the center create/action button.
- Primary table density: 44px row height desktop, card list mobile.
- Drawer width desktop: 480px simple form, 640px dense form, 760px multi-section form.
- Form footer: left side secondary actions, right side primary next action.
- Status tone: success for completed/active/paid, warning for pending/due, danger for blocked/overdue/cancelled, neutral for draft/inactive.
- Delete: soft-delete for normal records, no hard delete for financial, audit, resident, identity, booking, or payment records.

## Stop Conditions

Do not claim the frontend kit is applied if any of these are missing:

- No Ctrl+K.
- No sidebar collapse trigger on desktop.
- No mobile BottomNav/FAB.
- CRUD table does not start with selection/STT/image rules.
- Form link fields cannot create missing records inline.
- Workflow transitions exist only as UI labels without server permission/audit.
- No desktop and mobile verification after layout changes.
