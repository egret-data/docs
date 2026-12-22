---
sidebar_position: 2
---

# Khái niệm

Egret được xây dựng quanh một vài ý tưởng. Trang này định nghĩa chúng theo thứ tự bạn sẽ gặp. Mỗi mục dẫn tới trang đi sâu hơn về nội dung đó.

## Các thành phần ghép với nhau thế nào

```text
                +-------------------- Control plane ---------------------+
                |  workspaces | engines | catalogs | storage | secrets    |
                |  users, groups, roles | audit log                       |
                +--------------------------+------------------------------+
                                           |
        +----------------+   +-------------+--------------+
        |  Workspace A   |   |        Workspace B          |   isolated: own datasets,
        |  datasets      |   |  datasets, charts, flows    |   charts, dashboards, flows,
        |  charts        |   |  dashboards, Data API       |   members and connections
        +-------+--------+   +-------------+--------------+
                |  database connections    |
                v                          v
        +---------------------------------------------+
        |  Query engines: Trino, StarRocks             |<-- policies (Ranger-compatible)
        +----------------------+----------------------+    downloaded from Egret
                               |
                               v
        +---------------------------------------------+
        |  Iceberg tables on S3-compatible storage     |  (embedded Iceberg REST catalog)
        +---------------------------------------------+
```

## Workspace

Workspace là một khu vực tách biệt cho một team. Dataset, chart, dashboard, flow, endpoint Data API, connection cơ sở dữ liệu và thành viên đều nằm trong một workspace, và một người chỉ thấy những workspace mình thuộc về. Bộ chọn workspace nằm ở góc trên bên trái của ứng dụng. Bản cài mới có một workspace, `default`.

Trong một workspace, mỗi người có một **vai trò workspace**: `ws_admin`, `ws_editor` hoặc `ws_viewer`. Vai trò là tập hợp các [quyền](reference/permissions.md). Xem [Members](workspace-settings/members.md) và [Roles and permissions](workspace-settings/roles-and-permissions.md).

## Query engine và database connection

Query engine chạy SQL của bạn. Egret kết nối tới **Trino** và **StarRocks**. Một *database connection* (**Manage → Workspace settings → Connections**) trỏ workspace tới một engine: host, port, catalog và credentials. Egret có thể kết nối tới engine bạn đã chạy sẵn (engine *external*), hoặc tự cấp phát Trino và StarRocks qua control plane: trên Kubernetes, hoặc riêng Trino dưới dạng container Docker ([demo stack](get-started/run-the-demo-stack.md) làm cách này). Xem [Connections](workspace-settings/databases.md) và [Query engines](control-plane/query-engines/index.md).

## Iceberg catalog và storage

Catalog nhúng là một Apache Iceberg REST catalog chạy trong server Egret, giữ metadata của bảng trong cơ sở dữ liệu PostgreSQL của Egret và dữ liệu bảng trong object storage tương thích S3 (RustFS trong dev stack). Engine đọc và ghi bảng Iceberg qua catalog này, với credentials do Egret cấp. Xem [Catalogs](control-plane/catalogs/index.md) và [Storage](control-plane/storage/index.md).

## Dataset và metric

Dataset là một bảng hoặc truy vấn SQL được đăng ký trong workspace, với các cột có kiểu và các **metric** dùng lại được như `revenue = SUM(totalprice)`. Chart được dựng trên dataset, nên một metric được định nghĩa một lần và dùng ở mọi nơi. Xem [Datasets and metrics](explore/datasets-and-metrics/index.md).

## Chart và dashboard

Chart là một hình ảnh hoá dataset (bar, line, table, map và 15 loại khác). Dashboard sắp xếp chart, chữ và filter trên một lưới. Xem [Charts](explore/charts/index.md) và [Dashboards](explore/dashboards/index.md).

## Governance

Governance là chính sách kiểm soát ai thấy dữ liệu nào. Nó có ba lớp bạn có thể phân biệt trong sản phẩm:

| Lớp | Quyết định điều gì | Thực thi bởi |
|---|---|---|
| Role-based access (RBAC) | Người dùng làm được gì: tạo dataset, chạy truy vấn, quản lý engine | Server Egret |
| Object grants | Ai được mở một dataset, chart hoặc dashboard, ngoài vai trò của họ | Server Egret (điểm quyết định chính sách Cedar) |
| Chính sách data plane | Catalog, bảng và cột nào người dùng được đọc, kèm row filter và column mask dựa trên tag | Query engine, qua plugin Ranger thăm dò Egret |

Mọi quyết định phân quyền và mọi thay đổi governance đều được ghi vào audit log. Xem [Data governance](data-governance/overview.md) và [Access control](control-plane/access-control/index.md).

## Control plane

Control plane là quản trị cấp nền tảng: workspace, engine, catalog, kết nối storage, secret, người dùng, group, vai trò nền tảng và audit log. Truy cập từ **Control Plane** trên thanh trên cùng và cần quyền nền tảng, vốn thuộc vai trò `platform_admin`. Xem [Control plane](control-plane/workspaces/index.md).

## Data API và workflow

Endpoint **Data API** xuất bản một SELECT có tham số thành REST endpoint với client và giới hạn tốc độ riêng ([Data API](data-api/overview.md)). **Workflow** là một luồng tác vụ viết bằng YAML, khởi chạy thủ công hoặc bằng trigger ([Flows](workflows/flows/index.md)).

## Ba khu vực của ứng dụng

Thanh trên cùng chuyển giữa **Explorer** (công việc hằng ngày trong workspace hiện tại), **Governance** (chính sách truy cập dữ liệu và phân loại) và **Control Plane** (quản trị). Xem [First login tour](get-started/first-login-tour.md).

Thuật ngữ được tập hợp trong [Glossary](reference/glossary.md).
