---
sidebar_position: 4
---

# Bắt đầu với vai trò quản trị governance

Dành cho quản trị viên nền tảng và workspace, những người quản lý người dùng, engine, chính sách truy cập và classifications.

1. **Thiết lập workspace và thành viên.** Tạo hoặc mở workspace trong [Control Plane](control-plane/workspaces/index.md) và thêm người dùng hoặc group trong [Members](workspace-settings/members.md).
2. **Kết nối engine và duyệt quyền truy cập.** Đăng ký query engine trong [Query engines](control-plane/query-engines/index.md), nối workspace với engine trong [Connections](workspace-settings/databases.md), và duyệt hàng chờ trong [Access requests](workspace-settings/access-requests.md).
3. **Cấp và kiểm tra quyền truy cập dữ liệu.** Cấp quyền truy cập catalog bằng [Grants](data-governance/data/grants.md) và xác nhận những gì người dùng thấy bằng [Explain access](data-governance/data/explain-access.md).
4. **Phân loại dữ liệu và dựng rào chắn.** Tạo tag trong [Classifications](data-governance/classifications/index.md) và biến một tag thành rào chắn bằng [Clearance](data-governance/classifications/clearance.md).
5. **Mask cột và lọc hàng.** Áp dụng column mask và row filter trong [Masks and row filters](data-governance/data/masks-and-filters.md).
6. **Xem lại ai đã làm gì.** Đọc các thay đổi và yêu cầu bị từ chối trong [Audit log](control-plane/audit-log.md), chỉ quản trị viên nền tảng mới thấy.

## Triển khai và vận hành

- [Thiết lập xác thực](deploy-operate/authentication.md) — single sign-on với Keycloak và đăng nhập bằng quản trị viên local.
- [Gia cố bảo mật](deploy-operate/security-hardening.md) — danh sách kiểm tra trước khi để người khác truy cập deployment.
- [Sao lưu và khôi phục](deploy-operate/backup-restore.md) — những gì cần sao lưu và cách kiểm tra bản khôi phục.
- [Nâng cấp và migration](deploy-operate/upgrade.md) — đưa deployment lên phiên bản mới.
