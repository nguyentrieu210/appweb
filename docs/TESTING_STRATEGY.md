# Chiến lược test — 3 tầng, nâng dần từ "chưa có" lên "đủ chặn hồi quy"

> Hiện các app CHƯA có test tự động (`verify` báo WARN). Đây là mục tiêu đưa test thành **cổng cứng**. Không cần phủ 100% — phủ đúng phần **dễ sai + tốn tiền nếu hỏng**: parser, phân quyền, tiền/ngày, luồng chính.

## Công cụ chốt
- **Unit + integration: Vitest** (nhanh, hợp Vite sẵn có). Worker test chạy trên **`@cloudflare/vitest-pool-workers`** (hoặc `unstable_dev`/Miniflare) để test route thật trên runtime Workers + D1 tạm.
- **E2E: Playwright** (1 happy-path/luồng chính, chạy trên dev server qua preview).
- Thêm script vào `package.json`: `"test": "vitest run"`, `"test:e2e": "playwright test"`. `verify.mjs` tự chạy `test` nếu có.

## Tầng 1 — Unit (BẮT BUỘC cho logic thuần mới/khó)
Test hàm thuần, không I/O — nhanh, nhiều, rẻ. **Phải có** cho:
- Parser/format: `parseCccdQr`, `formatDate/formatCurrency/formatPhone`, validate Excel row.
- Permission logic thuần: `hasPermission`, `isTamTruOverdue`, `NEVER_DELETABLE`.
- State machine chuyển trạng thái (từ/hành động/tới hợp lệ).
- Zod schema: input hợp lệ pass, input rác reject đúng field.
```ts
// vd occupants.test.ts
import { parseCccdQr } from "@/components/crud/CccdScanner";
test("parse CCCD 7 trường |", () => {
  expect(parseCccdQr("079...|...|NGUYEN VAN A|15031999|Nam|...|01012021").dob).toBe("1999-03-15");
});
```

## Tầng 2 — Integration / API (BẮT BUỘC cho route phân quyền/dữ liệu nhạy cảm)
Đây là bản **tự động hóa** của rule "test quyền thấp + gọi API bypass UI". Test route Worker thật với D1 tạm:
- Auth: sai mật khẩu → 401; hết phiên → 401; đúng → session hợp lệ.
- **Phân quyền (quan trọng nhất):** tài khoản quyền thấp gọi action bị cấm → **403/permission denied**, KHÔNG dựa vào UI ẩn nút.
- Owner-scope/tenant: tài khoản A gọi thẳng id của B → **404**, không rò rỉ.
- Bất biến nghiệp vụ: vd `crud.delete("occupants")` → luôn từ chối (bản ghi vĩnh viễn), dù role nào.
```ts
test("landlord KHÔNG xóa được occupants qua API", async () => {
  const res = await worker.fetch("/", { method: "POST", body: JSON.stringify({ action: "crud.delete", payload: { table: "occupants", id }, token: landlordToken }) });
  expect(res.status).not.toBe(200); // permission denied
});
```

## Tầng 3 — E2E (BẮT BUỘC cho luồng chính, tối thiểu 1/app)
Playwright chạy 1 kịch bản người dùng thật end-to-end:
- Đăng nhập → làm việc cốt lõi của app (vd Báo người mới đến → thấy trong danh sách) → đăng xuất.
- Mỗi app tối thiểu **1 happy-path**; thêm khi có luồng nhạy cảm (thanh toán, duyệt).
- Không cần phủ mọi màn — E2E đắt, chỉ giữ luồng "hỏng là chết".

## Lộ trình đưa test thành cổng cứng
1. Thêm Vitest + 5–10 unit test cho parser/format/permission thuần (1 buổi, giá trị cao nhất).
2. Thêm 3–5 integration test cho các route phân quyền cốt lõi (biến "QA tay bypass API" thành test lặp lại được).
3. Thêm 1 E2E happy-path/app.
4. Khi đã có test: `verify --ci` (CI) coi `test` FAIL là **chặn merge** (không còn WARN).

## Nguyên tắc
- Test phải **xác định** (không phụ thuộc thời gian thật/mạng thật — mock `Date`, seed D1 tạm).
- Test **hành vi + bất biến**, không test chi tiết render dễ vỡ.
- Bug production → viết test tái hiện TRƯỚC khi fix (chống hồi quy).
