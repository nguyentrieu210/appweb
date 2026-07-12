---
name: appweb-frontend
description: >-
  Frontend UI kit and workflow for AppWeb apps. Use when designing, building, refactoring, or reviewing frontend UI in C:\AppWeb: shadcn/ui app shell, collapsible sidebar, Ctrl+K command palette, BottomNav/FAB mobile, PWA install/update banners, Login, Dashboard, CRUD tables, FormDrawer, ERPNext-style link fields, workflow row actions, POS/order/appointment/payment screens, visual QA, or when the user asks for UI consistency across AppWeb apps. Not for backend schema/API/platform billing except where frontend needs contract inputs.
---

# AppWeb Frontend

Build every AppWeb frontend from the same kit. The app may change color, icon, fields, and workflow states; the shell, table, form, mobile/PWA, and state patterns must remain consistent.

## Read Order

Always read these first for any UI task:

1. `C:\AppWeb\RULES.md` sections "Tech stack UI" and "Frontend Screen Contracts".
2. `C:\AppWeb\templates\frontend-kit\manifest.json`.
3. `C:\AppWeb\templates\frontend-kit\rules\design-tokens-contract.md`.
4. `C:\AppWeb\.claude\skills\app-factory\references\frontend-360-contract.md`.
5. The app context: `<App>/docs/AI_PROJECT_CONTEXT.md` and `<App>/docs/PROJECT_STRUCTURE.md`.

Then read by task:

- **Building UI for a vertical/industry app (new app, new screens, rebrand): `references/industry-design-registry.md` FIRST** — it resolves logo/icon, BottomNav tabs, dashboard cards, and terminology per industry (entries in `references/industries-*.md`) so none of it is guessed. **Colors are NOT per-industry anymore (2026-07):** every new `shared` app uses the common KeToan/Toka palette (`templates/frontend-kit/rules/design-tokens-contract.md` → "Kairo shared palette"); apps differ only by icon + name. Missing industry → derive per registry §5 (icon/tabs/terminology only) and add the entry before coding. Then follow the assembly order in `references/ui-build-steps.md` (stack, shell-first, alignment/grid decisions, 7 states, QA passes).
- Shell/sidebar/Ctrl+K/mobile/PWA: `references/shell-mobile-pwa.md`, plus `C:\AppWeb\templates\frontend-kit\rules\visual-qa-contract.md`.
- Full retrofit or new UI kit adoption: `references/frontend-retrofit-playbook.md`.
- Bảng/list/CRUD: `C:\AppWeb\.claude\skills\app-factory\references\data-table-contract.md` and `C:\AppWeb\templates\frontend-kit\rules\component-api-contract.md`.
- Form/link-field/workflow: `C:\AppWeb\.claude\skills\app-factory\references\form-workflow-contract.md` and `C:\AppWeb\templates\frontend-kit\rules\workflow-action-contract.md`.
- Login/Dashboard/Settings/Import/Order/POS/Appointment/Payment/Inventory: `C:\AppWeb\.claude\skills\app-factory\references\screen-catalog-contract.md`.

## Golden Source

Use these repos as references, not as drop-in replacements:

- `satnaing/shadcn-admin`: Vite + React shell, built-in sidebar, global command search.
- `marmelab/shadcn-admin-kit`: CRUD/data table/forms/reference fields.
- Official shadcn blocks: baseline UI primitives and dashboard/sidebar examples.

AppWeb wins when repo code conflicts with AppWeb contracts.

## Workflow

1. Inspect the current app frontend before touching code: shell, routes, UI components, theme, stores, and package dependencies.
2. Classify the work: shell, table, form, screen template, mobile/PWA, visual QA, or full retrofit.
3. Read the matching contract files above.
4. Make a small implementation plan that names the AppWeb kit components/contracts being applied.
5. Implement with shadcn/ui primitives first. Do not hand-roll a primitive that exists in shadcn/ui.
6. Keep app-specific variation limited to colors, icons, labels, fields, permissions, and workflow config.
7. Verify with build/typecheck and browser screenshots when layout changed.
8. Update app docs/changelog when UI contract changes are completed.

## Non-Negotiables

- Logo/icon, BottomNav tabs, dashboard cards, and domain terminology come from the industry preset (`references/industry-design-registry.md`) — never invented ad hoc. **Colors are shared, not per-industry:** every new `shared` app uses the common KeToan/Toka palette (`design-tokens-contract.md` → "Kairo shared palette"); apps differ only by icon + name. Only `isolated` apps (e.g. CSDB, QuanLyLuuTru) may carry a customer's own brand color (mapped into tokens, contrast-checked).
- Desktop shell has collapsible icon sidebar and Ctrl+K.
- Mobile shell has BottomNav with centered 56px FAB and "Danh sách" sheet.
- PWA install/update/offline banners are present.
- Main data tables have selection rail, data column 1 STT, data column 2 image/avatar when applicable, search/filter, bulk actions, mobile cards, and workflow row actions.
- Admin can change entity images by clicking the image cell and choosing capture/upload.
- Forms use FormDrawer: mobile full-screen, desktop right drawer.
- Link fields behave like ERPNext/Frappe: searchable, `+ Thêm mới`, nested create, auto-fill after save.
- Every record form shows next-step actions from workflow config when applicable.
- Loading, empty-new, empty-filtered, error, permission denied, offline, and success states are explicit.
- All state changes with business meaning are server-enforced and audited.

## Kit Files

- Kit manifest: `C:\AppWeb\templates\frontend-kit\manifest.json`
- Design tokens: `C:\AppWeb\templates\frontend-kit\rules\design-tokens-contract.md`
- Component API: `C:\AppWeb\templates\frontend-kit\rules\component-api-contract.md`
- Workflow actions: `C:\AppWeb\templates\frontend-kit\rules\workflow-action-contract.md`
- Visual QA: `C:\AppWeb\templates\frontend-kit\rules\visual-qa-contract.md`
- Module blueprint: `C:\AppWeb\templates\frontend-kit\blueprints\module.blueprint.json`
- Registry blueprint: `C:\AppWeb\templates\frontend-kit\registry\appweb-ui-kit.registry.json`
- Adoption playbook: `references/frontend-retrofit-playbook.md`

## Finish Gate

Before final response, confirm:

- Relevant contracts were read.
- UI variation stayed inside allowed app-specific knobs.
- Desktop and mobile were both considered.
- Build/typecheck or the best available verification was run.
- Any missing verification is stated clearly.
