# AppWeb Workflow Action Contract

Mục tiêu: mọi bảng/form đều biết "bước tiếp theo là gì", không để user tự đoán.

## Workflow schema

```ts
type WorkflowConfig = {
  entity: string;
  statusField: string;
  statuses: Record<string, WorkflowStatus>;
  transitions: WorkflowTransition[];
};

type WorkflowStatus = {
  label: string;
  tone: "neutral" | "primary" | "success" | "warning" | "danger";
  description?: string;
  terminal?: boolean;
  lockedFields?: string[];
};

type WorkflowTransition = {
  key: string;
  from: string[];
  to: string;
  label: string;
  icon: string;
  tone?: "neutral" | "primary" | "success" | "warning" | "danger";
  requiresPermission: string;
  requiresReason?: boolean;
  requiresPayment?: boolean;
  audit: true;
  serverEndpoint: { method: "POST" | "PUT" | "PATCH"; path: string };
};
```

## Render rule

- Data table row action render từ `transitions`.
- Form footer next action render từ `transitions`.
- Detail header primary action lấy transition quan trọng nhất.
- Không hard-code action riêng từng page nếu có thể khai báo trong workflow config.

## Confirm rule

Bắt buộc confirm và nhập lý do nếu:

- Hủy lịch/đơn/hợp đồng.
- Void/refund/cancel payment.
- Điều chỉnh tồn kho.
- Xóa mềm hoặc khôi phục.
- Chuyển trạng thái terminal.
- Thao tác ảnh hưởng quyền/user/session.

## Common workflows

Appointment:

- `booked` -> `received` -> `arrived` -> `in_service` -> `completed` -> `paid`
- Hủy từ `booked`, `received`, `arrived` phải có lý do.

Order/POS:

- `draft` -> `confirmed` -> `preparing` -> `ready` -> `paid` -> `completed`
- `cancelled` là terminal, phải có lý do.
- Đã paid không sửa dòng hàng trực tiếp.

Payment:

- `draft` -> `issued` -> `paid`
- `void` và `refunded` phải có lý do.

Inventory:

- Không sửa tồn trực tiếp.
- Action là `stock_in`, `stock_out`, `stock_count`, `adjust`.

Contract/room:

- `draft` -> `active` -> `ending` -> `closed`
- Từ active sinh action phụ: ghi điện nước, tạo phiếu thu, in hợp đồng.

## Server rule

- Server là nguồn truth của transition.
- Client gửi action key, server kiểm from-status hiện tại, quyền, scope, license.
- Ghi audit mọi transition.
- Nếu transition tính tiền/kho, server tự tính lại, không tin payload tổng tiền client.
