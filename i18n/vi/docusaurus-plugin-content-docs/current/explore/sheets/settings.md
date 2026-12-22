---
sidebar_position: 2
---

# Cài đặt và giới hạn

Hai thứ điều khiển Egret Sheets trong một workspace: công tắc module **Egret Sheets**, bật hoặc tắt tính năng, và ba
**giới hạn** lưu theo từng workspace. Trang này dành cho admin nền tảng và admin workspace.

## Bật hoặc tắt Egret Sheets

Egret Sheets là một module của workspace giống Dashboards hay Data Apps, **mặc định bật**.

1. Vào **Control Plane → Infrastructure → Workspaces** và mở workspace.
2. Ở tab **Features**, bật hoặc tắt **Egret Sheets** rồi nhấn **Save**.

Xem [Workspace details](control-plane/workspaces/workspace-detail.md#features). Qua API đây là khoá `sheets` của
`PUT /api/admin/workspaces/{id}/features` (admin nền tảng):

```bash
curl -X PUT "$BASE/api/admin/workspaces/$WS_ID/features" \
  -H 'Content-Type: application/json' -H "X-Egret-CSRF: $CSRF" -b cookies.txt \
  -d '{"features": {"sheets": false}}'
```

Khi module tắt:

- **Sheets** biến mất khỏi sidebar Explore và các nút **Open in Sheets** bị ẩn.
- Mọi request `/api/v1/ws/{ws}/sheets…`, kể cả phần cài đặt bên dưới, trả về `503` với mã `sheets_not_enabled`
  (người gọi chưa có session vẫn nhận `401`).
- Không có gì bị xoá. Workbook, version và share quay lại như cũ khi bạn bật lại module.

## Giới hạn

Giới hạn áp dụng cho mọi workbook trong workspace. Workspace chưa từng đặt giới hạn thì dùng giá trị mặc định. Chỉ đọc và
đổi được giới hạn khi Egret Sheets đang bật cho workspace.

| Khoá | Giới hạn gì | Mặc định | Giá trị cho phép |
|---|---|---|---|
| `max_tabs` | Số data tab một workbook được chứa. Lần lưu có nhiều tab hơn bị từ chối | 20 | 1 – 20 |
| `window_max_rows` | Số dòng một request window được lấy (lưới lấy dòng theo window khi bạn cuộn). `POST …/window` có `limit` lớn hơn bị từ chối với `400`, `details.field` = `limit`. Lưới đọc giá trị này và chia window theo nó (không bao giờ quá 500), nên giá trị nhỏ hơn nghĩa là nhiều request nhỏ hơn, không phải request lỗi | 500 | 1 – 500 |
| `copy_max_cells` | Số ô một lần copy từ lưới được mang theo. API trả về giá trị này, nhưng lưới chưa đọc nó và dùng mức cố định 100.000 ([KI-464](known-issues.md#egret-sheets)) | 100.000 | 1 – 1.000.000 |

Cả ba là số nguyên từ 1 trở lên, luôn có mặt và không bao giờ là `null`: một lần đọc trả về cả ba, và lần cập nhật gửi
`null` bị từ chối. Hai giới hạn khác cố định trong code và không đổi được: 500 cột
mỗi tab và 1 MiB mỗi tài liệu workbook.

Bản phát hành này chưa có màn hình cài đặt cho giới hạn; đổi chúng qua API.

`window_max_rows` thấp hơn giảm tải mỗi lần cuộn lên engine, đổi lại là nhiều request hơn. Lưới đọc nó khi tab tải những dòng
đầu tiên. Nếu bạn hạ giá trị trong lúc người khác đang mở workbook, lưới của họ nhận một `400` ở request lớn kế tiếp, đọc
lại giới hạn và thử lại với window nhỏ hơn. Chỉ khi cách đó cũng lỗi thì màn hình mới báo *The rows could not be read: this
workspace allows smaller reads than the grid asked for. Retry to read the limit again.*, kèm **Retry**.

### Đọc giới hạn

`GET /api/v1/ws/{ws}/sheets/settings` trả về giới hạn đang hiệu lực. Endpoint cần `sheet:read`, nên mọi người đọc đều xem được.

```json
{"max_tabs": 20, "window_max_rows": 500, "copy_max_cells": 100000}
```

### Đổi giới hạn

`PUT /api/v1/ws/{ws}/sheets/settings` cần `workspace:manage_members` (admin workspace). Chỉ gửi các khoá bạn đổi; các khoá
còn lại giữ nguyên giá trị. Phản hồi là toàn bộ giới hạn đang hiệu lực sau khi đổi.

```bash
curl -X PUT "$BASE/api/v1/ws/sales/sheets/settings" \
  -H 'Content-Type: application/json' -H "X-Egret-CSRF: $CSRF" -b cookies.txt \
  -d '{"copy_max_cells": 50000}'
```

Chỉ cần một khoá lạ hoặc một giá trị ngoài khoảng là cả request bị từ chối với `400`, và `details.field` của lỗi nêu tên
khoá, ví dụ *copy_max_cells must be between 1 and 1000000 (got 0)*. Mỗi thay đổi được ghi vào audit log dưới tên
`sheet.settings_update` kèm giới hạn trước và sau; request không thay đổi gì thì không ghi sự kiện.

## Policy engine cho lần đọc snapshot

Dành cho admin của engine Trino ủy quyền bằng tài khoản delegator: Egret tạo policy `egret-delegator-history-snapshot`, một
**override** cho phép delegator chỉ `select` các cột `snapshot_id`, `is_current_ancestor` và `made_current_at` của bảng
`*$history`. Sheets dùng nó để ghim bảng vào snapshot hiện tại khi mở tab. Nó không mở cột `$history` nào khác, bảng
metadata nào khác hay dữ liệu bảng, nên người xem không cần quyền trên `$history`. Xem
[Platform admins on the engines](deploy-operate/engines-and-ranger.md#platform-admins-on-the-engines).

## Sự kiện audit

Egret Sheets ghi các sự kiện sau vào [audit log](control-plane/audit-log.md), mỗi sự kiện kèm id và version của
workbook: `sheet.create`, `sheet.update` (chỉ version, không kèm tài liệu), `sheet.duplicate`, `sheet.trash`,
`sheet.restore`, `sheet.delete`, `sheet.version_restore`, `sheet.open` và `sheet.refresh`, cùng `sheet.settings_update`
cho giới hạn. Thay đổi share được ghi bởi audit chung của object grant với kind `sheet`.

## Đọc thêm

- [Egret Sheets](explore/sheets/index.md)
- [Workspace details → Features](control-plane/workspaces/workspace-detail.md#features)
- [Egret Sheets API](reference/rest-api/sheets.md)
