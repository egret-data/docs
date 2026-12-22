---
sidebar_position: 5
---

# First login tour

Cách mọi người đăng nhập vào Egret, single sign-on và đăng nhập break-glass dùng để làm gì, và các thành phần nằm ở đâu trong ứng dụng.

## Đăng nhập

Trang đăng nhập thay đổi theo cấu hình của server.

| Cấu hình | Trang hiển thị gì |
|---|---|
| Single sign-on tắt (`oidc.enabled = false`, mặc định) | Biểu mẫu email và mật khẩu. |
| Single sign-on bật (như trên demo stack) | **Sign in with SSO**, và một liên kết nhỏ **Admin sign-in (break-glass)** bên dưới. |

![Trang đăng nhập khi bật single sign-on](/img/platform/ops/get-started/sign-in.png)

### Đăng nhập bằng SSO

1. Nhấn **Sign in with SSO**. Trình duyệt chuyển tới identity provider của bạn.
2. Đăng nhập ở đó. Trong development stack và [demo stack](get-started/run-the-demo-stack.md), provider là Keycloak và realm `egret` có ba người dùng:

   | Người dùng | Mật khẩu | Group claim |
   |---|---|---|
   | `admin-sso` | `Admin12345!` | `platform-admins` |
   | `member-sso` | `Member12345!` | `data-team` |
   | `tester` | `pw` | `data-team` |

   ![Biểu mẫu đăng nhập Keycloak cho realm egret](/img/platform/ops/get-started/sso-keycloak.png)

3. Provider gửi trình duyệt quay lại Egret. Egret tạo tài khoản của bạn lần đầu thấy danh tính (khớp theo `sub` trong token), cập nhật tên và email mỗi lần đăng nhập, và thêm bạn vào các group được nêu trong claim `groups` của token.

:::note Người dùng SSO mới bắt đầu không có quyền truy cập
Egret tạo tài khoản dưới dạng thành viên thường. Một người làm được gì tuỳ vào vai trò được cấp cho **group** của họ, và các cấp đó do quản trị viên thực hiện: gán vai trò nền tảng cho group trong **Control Plane → Groups**, hoặc thêm group vào workspace trong **Manage → Workspace settings → Members**. Từ terminal, `egret workspace add-group --workspace <slug> --group <idp-group> --role ws_editor` làm việc thứ hai. Quản trị viên workspace cũng có thể thêm người dùng bằng email trước lần đăng nhập đầu tiên của họ. Cho tới khi có cấp quyền, người dùng có thể đăng nhập và chỉ thấy một card **No workspaces yet** kèm email, **Check again** và **Sign out**.
:::

### Quản trị viên break-glass

Tài khoản quản trị viên local do `egret init` tạo vẫn hoạt động khi single sign-on bật. Đây là cách vào hệ thống khi identity provider bị lỗi hoặc cấu hình sai.

1. Nhấn **Admin sign-in (break-glass)**. Biểu mẫu email và mật khẩu xuất hiện dưới nút SSO.

   ![Trang đăng nhập với biểu mẫu break-glass đang mở](/img/platform/ops/get-started/sign-in-break-glass.png)

2. Nhập email (`admin@egret.local` trừ khi bạn đặt `EGRET_ADMIN_EMAIL`) và mật khẩu của quản trị viên, rồi nhấn **Sign in**. Trên demo stack mật khẩu là `Admin12345!`.

Hãy đối xử với tài khoản này như mật khẩu root: dùng nó để thiết lập single sign-on và khôi phục, còn quản trị viên hằng ngày nên được cấp vai trò nền tảng qua group IdP của họ. [Security checklist](deploy-operate/security-hardening.md) đề cập cách bảo vệ tài khoản này.

### Lỗi trên trang

| Thông báo | Ý nghĩa |
|---|---|
| *Invalid email or password* | Email và mật khẩu không khớp với tài khoản local nào. |
| *Too many failed sign-in attempts. Try again in 5 minutes.* | Năm lần thất bại trong 5 phút. Hãy chờ thời gian thông báo đưa ra; lần thành công không bị tính. |

Với lỗi SSO, xem [SSO errors](deploy-operate/troubleshooting/sso-errors.md).

## Bố cục

Sau khi đăng nhập bạn vào ngay **SQL Lab** của workspace mặc định.

![SQL Lab, trang đầu tiên sau khi đăng nhập](/img/platform/ops/get-started/explorer-home.png)

### Thanh trên cùng

| Điều khiển | Tác dụng |
|---|---|
| Bộ chọn workspace (trên cùng bên trái) | Chuyển giữa các workspace bạn thuộc về. Dưới 640 px, nó thành một biểu tượng có tooltip và tên truy cập chứa tên workspace hiện tại. |
| **Explorer** | Công việc hằng ngày trong workspace hiện tại. |
| **Governance** | Chính sách truy cập dữ liệu và phân loại. |
| **Control Plane** | Quản trị nền tảng. Hiển thị khi có quyền nền tảng. |
| Nút chuyển theme | Chủ đề sáng và tối. |
| Menu tài khoản (chữ cái đầu của bạn) | Cho biết bạn đăng nhập bằng ai, và **Log out**. Dưới 1024 px, các mục chuyển ứng dụng thu gọn thành biểu tượng (tên vẫn nằm trong tooltip và nhãn truy cập) và bộ chọn workspace nhỏ lại, nên menu tài khoản vẫn nằm trong màn hình ở 768 px. Dưới 640 px, bộ chọn workspace cũng thành biểu tượng, với tên workspace trong tooltip và tên truy cập. |

![Thanh trên cùng ở 768 px cho quản trị viên nền tảng: các mục chuyển ứng dụng chỉ còn biểu tượng và menu tài khoản nằm trong viewport](/img/platform/ops/get-started/top-bar-768.png)

### Sidebar của Explorer

| Phần | Trang |
|---|---|
| **Explore** | [SQL Lab](explore/sql-lab/index.md), [Datasets](explore/datasets-and-metrics/index.md), [Charts](explore/charts/index.md), [Dashboards](explore/dashboards/index.md), [Apps](explore/apps/index.md), [Alerts & Reports](explore/alerts-and-reports/index.md) |
| **Data API** | [Endpoints](data-api/endpoints/index.md), [Clients](data-api/clients.md), [Activity](data-api/activity.md) |
| **Workflows** | [Flows](workflows/flows/index.md), [Executions](workflows/executions/index.md), [Namespaces](workflows/namespaces/index.md), [Triggers](workflows/triggers/index.md) |
| **Manage** | [Workspace settings](workspace-settings/general.md) |

Dùng <kbd>⌘</kbd>+<kbd>K</kbd> cho command palette, và **Collapse** ở cuối để thu gọn sidebar.

Sidebar chỉ liệt kê những gì bạn có thể mở. Module bị tắt cho workspace sẽ bị bỏ qua, và cả các mục **Data API** và **Workflows** mà bạn không có quyền trong workspace này (`data_api_endpoint:read` cho Endpoints và Activity, `service_account:read` cho Clients, `workflow:read` cho các trang Workflows).

### Trang bạn không thể mở

Khi bạn theo một liên kết tới trang không có quyền truy cập, trang hiển thị *403 — Forbidden* và *You don't have access to this page.*, bên trong ứng dụng, dưới header của nó; khi ở trong workspace, bộ chọn workspace và app switcher vẫn hoạt động. Khi biết lý do, trang nói rõ, ví dụ *This workspace does not exist, or you are not a member of it. Ask one of its admins to add you, or choose Request access in the workspace menu.* cho workspace của team khác, hoặc *Control Plane needs a platform administrator or a Control Plane permission such as user:read.* Trang có **Go back** khi có trang để quay lại, và **Open \<workspace\>** cho workspace bạn thuộc về. Trang mà server từ chối nội dung (ví dụ Endpoints, Clients hoặc Flows khi thiếu quyền read) hiển thị cùng thông báo thay cho danh sách và nút của nó. Một phần của trang, như Workspace settings → **Members**, cũng báo *You don't have access to this section.* tương tự.

![Control Plane mở bởi workspace viewer: 403 — Forbidden dưới header ứng dụng, kèm lý do và nút Open Default](/img/platform/admin/no-access.png)

### Màn hình nhỏ

Dưới 1024 px rộng, sidebar luôn là thanh biểu tượng 64 px, và **Collapse** bị ẩn vì không có gì để thu gọn. Bảng rộng hơn trang cuộn ngang bên trong hộp riêng của nó, với bóng mờ ở mép bị cắt; bản thân trang không cuộn ngang, và hành động của mỗi dòng trong danh sách vẫn ghim ở mép phải. Các hàng tab trang xuống dòng thứ hai, và dải mục Workspace settings xuống dòng nhiều nhất cần thiết.

![Workspace settings ở 390 px: dải mục xuống dòng hai hàng thay vì bị cắt](/img/platform/admin/ws-settings-strip-390.png)

:::tip Đăng ký database ở đâu?
Trong **Manage → Workspace settings → Connections**, không phải trong Explore. Xem [Connections](workspace-settings/databases.md), hoặc làm theo bước đầu tiên của [Your first dashboard](get-started/first-dashboard.md).
:::

## Tiếp theo

- [Dashboard đầu tiên của bạn](get-started/first-dashboard.md)
