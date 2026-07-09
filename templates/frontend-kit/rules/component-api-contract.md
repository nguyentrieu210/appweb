# AppWeb Component API Contract

Đây là API chuẩn cho các component kit. Khi code component thật, props phải bám contract này để generator có thể sinh màn giống nhau.

## AppWebShell

```ts
type AppWebShellProps = {
  app: { name: string; shortName: string; logo?: ReactNode };
  user: { name: string; role: string; avatarUrl?: string | null } | null;
  navItems: AppWebNavItem[];
  quickCreateItems: AppWebQuickCreateItem[];
  currentPath: string;
  onNavigate(path: string): void;
  onLogout(): Promise<void> | void;
};
```

Bắt buộc:

- Desktop dùng collapsible sidebar icon-only.
- Có nút thụt sidebar vào, dùng `SidebarTrigger` hoặc API tương đương.
- Có Ctrl+K command palette.
- Mobile không dùng sidebar làm nav chính, dùng BottomNav + FAB.

## AppWebNavItem

```ts
type AppWebNavItem = {
  key: string;
  label: string;
  path: string;
  icon: LucideIcon;
  group?: string;
  badge?: string | number;
  requiredPermission?: string;
  order: number;
  pinnedMobile?: boolean;
};
```

## AppWebDataView

```ts
type AppWebDataViewProps<T> = {
  entity: AppWebEntityConfig<T>;
  data: T[];
  total?: number;
  loading?: boolean;
  error?: string | null;
  selectedIds: string[];
  onSelectedIdsChange(ids: string[]): void;
  query: AppWebListQuery;
  onQueryChange(query: AppWebListQuery): void;
  columns: AppWebColumn<T>[];
  rowActions: AppWebRowAction<T>[];
  bulkActions: AppWebBulkAction<T>[];
  permissions: AppWebPermissionSnapshot;
  onCreate?(): void;
  onEdit?(record: T): void;
  onImageChange?(record: T, file: File): Promise<void>;
};
```

Bắt buộc:

- Selection rail/checkbox pin trái.
- Cột dữ liệu 1 STT.
- Cột dữ liệu 2 ảnh/avatar nếu entity cần ảnh.
- Search/filter/status filter ở toolbar.
- Bulk action bar khi chọn dòng.
- Mobile card riêng, không table ngang.

## AppWebEntityConfig

```ts
type AppWebEntityConfig<T> = {
  key: string;
  label: string;
  pluralLabel: string;
  idField: keyof T & string;
  primaryField: keyof T & string;
  imageField?: keyof T & string;
  statusField?: keyof T & string;
  searchFields: Array<keyof T & string>;
  defaultSort?: { field: keyof T & string; direction: "asc" | "desc" };
  canHaveAvatar?: boolean;
  financial?: boolean;
  immutable?: boolean;
};
```

## AppWebColumn

```ts
type AppWebColumn<T> = {
  key: string;
  header: string;
  field?: keyof T & string;
  type: "text" | "money" | "date" | "datetime" | "status" | "number" | "phone" | "link" | "custom";
  width?: number;
  priority: "primary" | "secondary" | "desktop-only";
  sortable?: boolean;
  render?(record: T): ReactNode;
};
```

## AppWebRowAction

```ts
type AppWebRowAction<T> = {
  key: string;
  label: string;
  icon: LucideIcon;
  tone?: "neutral" | "primary" | "success" | "warning" | "danger";
  visible(record: T, ctx: AppWebActionContext): boolean;
  disabled?(record: T, ctx: AppWebActionContext): string | false;
  confirm?: AppWebConfirmSpec<T>;
  run(record: T): Promise<void> | void;
};
```

## AppWebFormDrawer

```ts
type AppWebFormDrawerProps<T> = {
  entity: AppWebEntityConfig<T>;
  mode: "create" | "edit" | "view";
  open: boolean;
  record?: T | null;
  sections: AppWebFormSection<T>[];
  nextActions: AppWebNextAction<T>[];
  onOpenChange(open: boolean): void;
  onSubmit(values: unknown, intent: "save" | "save-create-next" | string): Promise<T>;
};
```

## AppWebLinkField

```ts
type AppWebLinkFieldProps<TOption> = {
  entityKey: string;
  label: string;
  value: string | null;
  searchFields: string[];
  display(option: TOption): { title: string; subtitle?: string; badge?: string };
  loadOptions(query: string): Promise<TOption[]>;
  canCreate: boolean;
  onCreateNew?(): Promise<TOption | null>;
  onChange(id: string | null, option?: TOption): void;
};
```

Bắt buộc:

- Có dòng `+ Thêm mới`.
- Nested form không làm mất form hiện tại.
- Lưu xong tự điền option mới.

## AppWebPwaManager

```ts
type AppWebPwaManagerProps = {
  appName: string;
  showInstallPrompt: boolean;
  updateAvailable: boolean;
  onInstall(): Promise<void> | void;
  onUpdate(): Promise<void> | void;
};
```

Hiện banner cài app, update app, offline state theo contract.
