---
sidebar_position: 3
---

# Chạy demo stack

Demo stack chạy toàn bộ nền tảng trên Docker bằng một lệnh: Egret, PostgreSQL, một object store tương thích S3, Keycloak cho single sign-on, một engine Trino có dữ liệu mẫu, Data Apps, một renderer cho report PNG và PDF và một mail catcher. Đây là cách nhanh nhất để thử Egret: bạn cần Docker và `just`, không cần Rust toolchain, Node.js hay Kubernetes.

Stack được seed sẵn với một workspace, một database connection, dataset, chart và hai dashboard, một **Sales overview** nhỏ và một **E-commerce Insights** đầy đủ với 22 chart trên ba tab, nên có thứ để xem ngay khi bạn đăng nhập.

![Dashboard E-commerce Insights đã seed trên demo stack](/img/platform/ops/get-started/demo-ecommerce-overview.png)

:::warning Chỉ dùng cho demo: không bao giờ phơi ra mạng
Mọi secret trong stack là giá trị công khai được commit vào repository (`deploy/demo/demo.env`), realm Keycloak chấp nhận mọi redirect URI, và không có TLS. **Bất kỳ ai viết được Data App đều có thể lấy quyền root trên máy chạy Docker** (xem [Bảo mật](#security)). Chỉ chạy trên máy của bạn, cho chính bạn, với dữ liệu mẫu.
:::

## Yêu cầu tiên quyết

| Bạn cần | Vì sao |
|---|---|
| Docker với Compose v2 | Chạy mọi service. |
| [`just`](https://github.com/casey/just) | Chạy các recipe của repository (`just --list` liệt kê chúng). |
| `curl` và `python3` | Script kiểm tra sẵn sàng và seed dùng chúng. |
| Docker dùng được ít nhất 5.5 GiB bộ nhớ | Bản thân stack. Thêm 1.5 đến 2 GB cho mỗi engine bạn khởi động bằng **Add engine**. |
| 15 GiB dung lượng trống trên data root của Docker | Image và volume dữ liệu. |
| Tên host `egret.localtest.me` và `apps.localtest.me` | Xem [Tên host](#host-names). |

`just demo-up` kéo các image đã xuất bản, nên lần khởi động đầu phụ thuộc kết nối của bạn (vài GB). `just demo-up-build` build image backend, frontend và renderer từ bản checkout thay vào đó, gồm compile Rust và các package Python cho Data Apps; hướng dẫn của repository ước tính 20 đến 40 phút cho việc này, và chưa được đo thời gian cho tài liệu này. Các lần khởi động sau dùng lại image đã cache. Kiểm tra preflight chạy trước và in một dòng cho mỗi yêu cầu thất bại (Docker, Compose v2, bộ nhớ, dung lượng, cổng 8080); `EGRET_DEMO_SKIP_PREFLIGHT=1` bỏ qua nó.

## Khởi động

```bash
git clone https://github.com/egret-data/platform.git
cd platform
just demo-up
```

`just demo-up` chạy các bước:

1. `deploy/demo/preflight.sh` kiểm tra máy (xem Yêu cầu tiên quyết).
2. `docker compose ... up -d` khởi động các service với dbt Studio, từ image xuất bản cho tag trong `deploy/demo/DEMO_TAG` (`just demo-up edge` hoặc `just demo-up 0.1.0` chọn tag khác). Compose project là `egret-demo`.
3. `deploy/demo/wait.sh` đợi tới khi Egret trả lời (poll `/api/auth/config` tối đa 15 phút), rồi in địa chỉ và thông tin đăng nhập.
4. `deploy/demo/seed.sh` đăng nhập với quyền quản trị viên và tạo nội dung mẫu. Mọi đối tượng được tìm theo tên trước, nên chạy seed lại không thay đổi gì; `just demo-seed` chạy riêng bước này.
5. `deploy/demo/seed-dbt.sh` tạo project dbt mẫu `jaffle-shop`. [Your first dbt run](get-started/first-dbt-run.md) bắt đầu từ đó.

`just demo-up-build` làm tương tự với image build từ bản checkout của bạn.

Egret tự tạo schema và quản trị viên đầu tiên khi container khởi động (`egret migrate`, rồi `egret init`, rồi `egret serve`).

## Đăng nhập

Mở [http://egret.localtest.me:8080](http://egret.localtest.me:8080).

| Ai | Cách | Thông tin đăng nhập |
|---|---|---|
| Quản trị viên local | **Admin sign-in (break-glass)** trên trang đăng nhập | `admin@egret.local` / `Admin12345!` |
| Quản trị viên SSO | **Sign in with SSO** (Keycloak) | `admin-sso` / `Admin12345!` |
| Thành viên SSO | **Sign in with SSO** | `member-sso` / `Member12345!` |

Dùng quản trị viên local trước: đây là tài khoản seed dùng, và nó thấy workspace `default` cùng mọi thứ trong đó. Người dùng SSO không có workspace cho tới khi quản trị viên thêm họ. Với tư cách quản trị viên local, thêm email của người dùng SSO trong **Manage → Workspace settings → Members** trước hoặc sau lần đăng nhập đầu của họ: email chưa ai đăng nhập sẽ nằm dưới **Waiting for first sign-in** và trở thành membership khi người đó đăng nhập lần đầu (người dùng của realm demo có email đã xác minh). Người dùng SSO không có workspace thấy card **No workspaces yet**. [First login tour](get-started/first-login-tour.md) giải thích cả hai kiểu đăng nhập.

Năm lần đăng nhập local thất bại trong 5 phút sẽ khoá địa chỉ và email đó trong 5 phút; lần thành công không bị tính.

## Chạy gì và ở đâu

Chỉ hai cổng được publish, và cả hai bind vào `127.0.0.1`:

| Service | Địa chỉ | Ghi chú |
|---|---|---|
| Egret (web app và API) | `http://egret.localtest.me:8080` | Một edge nginx phục vụ web app, API và Keycloak (dưới `/auth`) trên cùng địa chỉ. |
| Data Apps | `http://apps.localtest.me:8080` | Cùng cổng, tên host anh em. Bạn mở app từ **Explore → Apps**, không bao giờ mở địa chỉ này trực tiếp. |
| Mailpit | [http://localhost:8025](http://localhost:8025) | Bắt mọi email stack gửi. Không cần đăng nhập. |
| Keycloak administration | `http://egret.localtest.me:8080/auth/admin` | `admin` / `admin`. |

PostgreSQL, object store (RustFS, bucket `warehouse`), Trino, renderer và Docker socket proxy chỉ truy cập được bên trong mạng Compose. Để xem mọi service và trạng thái của chúng:

```bash
docker compose --env-file deploy/demo/demo.env -f deploy/docker-compose.demo.yml ps
```

Để theo dõi log, của mọi service hoặc một service (`egret`, `keycloak`, `edge`, `trino-demo`, `renderer` v.v.):

```bash
just demo-logs egret
```

Trên máy từ xa, forward cả hai cổng bằng SSH và tiếp tục dùng địa chỉ trình duyệt như cũ, vì chúng phân giải về máy của bạn:

```bash
ssh -L 8080:localhost:8080 -L 8025:localhost:8025 user@vm
```

## Tên host {#host-names}

Trình duyệt phải dùng `http://egret.localtest.me:8080`, không dùng `http://localhost:8080`. Egret và Keycloak được cấu hình với địa chỉ đó làm public URL, nên single sign-on chỉ hoạt động trên đó: từ `localhost`, **Sign in with SSO** đưa bạn tới `egret.localtest.me`, và callback về một host chưa từng thấy đăng nhập bắt đầu. Data Apps cần tên thứ hai, `apps.localtest.me`, để app không bao giờ dùng chung cookie với Egret.

Cả hai tên phân giải về `127.0.0.1` qua DNS công khai. Trên máy offline, hoặc sau bộ lọc DNS chặn chúng, thêm dòng này vào `/etc/hosts`:

```text
127.0.0.1 egret.localtest.me apps.localtest.me
```

## Dùng cổng khác {#use-another-port}

Cổng mặc định là 8080. Nếu bị chiếm (`bind: address already in use`), đặt cổng và hai địa chỉ công khai cùng nhau. Chúng phải khớp: `wait.sh` từ chối tiếp tục khi `DEMO_URL` hoặc `DEMO_APPS_URL` không khớp `DEMO_PORT`, và lệch nhau sẽ làm hỏng single sign-on.

```bash
export DEMO_PORT=18080 DEMO_URL=http://egret.localtest.me:18080 DEMO_APPS_URL=http://apps.localtest.me:18080
just demo-up
```

Giá trị export trong shell thắng `deploy/demo/demo.env`; để thay đổi vĩnh viễn, sửa ba dòng đó trong file ấy. Keycloak và Egret đọc địa chỉ khi khởi động lần đầu, nên sau khi đổi cổng của stack hiện có, chạy `just demo-reset` trước `just demo-up`. Mailpit vẫn ở cổng 8025.

Các screenshot trong tài liệu này được chụp trên demo stack khởi động theo cách này, trên cổng 18080.

## Dữ liệu được seed

Trong workspace `default` (hiển thị là **Default**):

| Đối tượng | Tên | Chi tiết |
|---|---|---|
| Database connection | `trino-demo` | Trino đi kèm, host `trino-demo`, cổng 8080, catalog `tpch` và `memory`. |
| Dataset | `orders` | TPC-H `tpch.tiny.orders`, với metric `revenue` (`sum(totalprice)`) và `order_count` (`count(*)`). |
| Charts | **Revenue by order status**, **Revenue by month**, **Orders by priority** | Một bar chart, một line chart theo tháng và một table. |
| Dashboard | **Sales overview** | Ba chart đó. |
| Datasets | `ecom_orders`, `ecom_reviews`, `accounts`, `funnel_steps` | Dataset ảo trên dữ liệu mẫu TPC-H, được định hình lại thành cửa hàng online: danh mục sản phẩm, nhà cung cấp, bang của Mỹ, nguồn marketing, nhóm tuổi và xếp hạng. Các giá trị chỉ mang tính minh hoạ, và ngày chạy từ 2023 đến tháng 6 năm 2029. |
| Charts | 22, từ **Revenue per quarter** đến **Most recent subscription** | Mỗi loại một chart: scalar và trend, progress, gauge, combo, bar, row, line, area, pie, box plot, scatter, pivot table, table, object detail, map, funnel, waterfall và Sankey. |
| Dashboard | **E-commerce Insights (egret clone)** | Ba tab, *Overview*, *Portfolio Performance* và *Website Analysis*, dựng theo dashboard mẫu cùng tên của Metabase. |
| Mail server | Workspace **Notifications** | SMTP tới Mailpit (`mailpit:1025`), sender `egret@demo.local`. |

![Tab Portfolio Performance của E-commerce Insights: donut theo nhà cung cấp, box plot, sản phẩm bán chạy, bản đồ revenue theo bang và scatter plot](/img/platform/ops/get-started/demo-ecommerce-portfolio.png)

Và trong Control Plane, cho **Add engine**: storage connection `demo-rustfs` (object store demo, bucket `warehouse`) và warehouse `demo-warehouse`, với catalog `demo_warehouse`.

## Bạn có thể làm gì trên đó

Mọi thứ trong tài liệu người dùng trừ các mục dưới [Không có sẵn trên Docker](#not-available-on-docker). Cụ thể:

- **Explore**: SQL Lab, dataset, chart và dashboard trên dữ liệu mẫu `tpch`. [Your first dashboard](get-started/first-dashboard.md) chạy đúng như viết.
- **Data Apps**: **Explore → Apps → + App** mở trình soạn thảo marimo ngay trong trang. Mỗi tác giả và người xem có process marimo riêng trong container Egret. Lần tải editor đầu sau khi khởi động mất khoảng 30 giây trên máy viết tài liệu này; các lần sau nhanh hơn. Editor không có autocomplete: proxy của Egret từ chối language server của marimo theo thiết kế, nên *403* trên `/api/lsp/health` trong browser console là bình thường, và editor có thông báo nói vậy. Trong lúc marimo kết nối, editor hiển thị *Connecting to the runtime…* khoảng 30 giây. Xem [Apps](explore/apps/index.md).
- **Reports và alerts**: renderer tạo report PNG và PDF, và mọi email đều đến Mailpit. Một report PNG của dashboard hai card mất 23 giây từ **Run now** đến hộp thư.

  ![Mailpit hiển thị một report dashboard do Egret gửi](/img/platform/ops/get-started/demo-mailpit.png)

- **Add engine**: **Control Plane → Engines → Add engine** khởi động engine Trino dưới dạng container Docker trên cùng máy (`trinodb/trino:483`; lần đầu kéo image). Chọn `demo_warehouse` làm catalog chính, và với node đơn đặt **Replicas** của worker thành `0`. Mỗi engine là một container tên `egret-engine-egret-engines-<name>-coordinator` (cộng `…-worker-<n>`), không có cổng publish. Gán nó cho workspace trong tab **Workspaces**, và nó xuất hiện trong SQL Lab như một database cùng tên engine. Xem [Query engines](control-plane/query-engines/index.md).
- **Lịch chạy**: worker và scheduler đang bật, nên job và pipeline có lịch sẽ chạy.

## Không có sẵn trên Docker {#not-available-on-docker}

| Tính năng | Vì sao | Thay bằng |
|---|---|---|
| Nút **Logs** và **Exec** của engine | Chúng cần Kubernetes, nên trang engine không hiển thị chúng với engine do Docker chạy. | `docker logs egret-engine-egret-engines-<name>-coordinator` |
| Engine StarRocks và RisingWave, ingress, autoscaling, mount hoặc container thêm, image pull secret, cổng thêm | Docker provisioner từ chối chúng với lỗi nêu tên tuỳ chọn. | Bản cài Kubernetes; xem [Kubernetes](deploy-operate/kubernetes.md). |
| CPU và memory request, probe, placement | Chúng không có ý nghĩa trên Docker. CPU và memory *limit* trở thành giới hạn container. | |
| Tác vụ workflow chạy container hoặc script | Không có container runner được cấu hình; tác vụ đơn giản như `Log` vẫn chạy. | Bản cài Kubernetes. |

## Dừng và đặt lại

| Lệnh | Tác dụng |
|---|---|
| `just demo-down` | Dừng và xoá container, kể cả engine Egret khởi động (container gắn label `egret.managed=true` và `egret.project=egret-demo`). **Giữ volume dữ liệu**, nên `just demo-up` đưa nội dung của bạn quay lại. Mail trong Mailpit bị mất. |
| `just demo-reset` | Tương tự, và **xoá volume dữ liệu** (PostgreSQL, object store, file Data Apps). `just demo-up` tiếp theo bắt đầu từ một stack trống, vừa seed. |

## Bảo mật {#security}

Demo stack được dựng để tiện, không phải để an toàn:

- **Truy cập Docker host.** **Add engine** khởi động container qua Docker socket proxy. Mã tác giả Data Apps chạy trong container Egret và cũng gọi được proxy đó, nên bất kỳ tác giả app nào cũng có thể khởi động container privileged hoặc mount file system của host, và trở thành root trên máy chạy Docker (máy ảo trên Docker Desktop). Đừng cấp quyền app cho ai bạn không tin tưởng với máy đó.
- **Không cách ly giữa các app.** Mọi process app chạy trong container Egret dưới cùng người dùng, và đọc được environment của Egret.
- **Secret công khai.** Mật khẩu database, key của object store, encryption master key và mật khẩu quản trị viên đều nằm trong repository. Đừng bao giờ dùng lại chúng.
- **Identity provider dễ dãi.** Realm Keycloak được import cho phép mọi redirect URI và password grant, không có TLS.

Bản cài production dùng Kubernetes launcher cho app và Kubernetes engine provisioner, với secret của riêng bạn; xem [security hardening checklist](deploy-operate/security-hardening.md).

## Xử lý sự cố {#troubleshooting}

| Bạn thấy | Nguyên nhân và cách sửa |
|---|---|
| `bind: address already in use` | Cổng 8080 bị chiếm. Xem [Dùng cổng khác](#use-another-port). |
| SSO lỗi issuer mismatch hoặc lỗi redirect | Địa chỉ trình duyệt không đúng `DEMO_URL`: dùng `egret.localtest.me`, không phải `localhost`, trên cùng cổng. Sau khi đổi cổng, chạy `just demo-reset && just demo-up`. |
| `egret.localtest.me` hoặc `apps.localtest.me` không phân giải | Bạn offline hoặc bộ lọc DNS chặn tên. Thêm dòng `/etc/hosts` từ [Tên host](#host-names). |
| Trang không tải, hoặc `wait.sh` hết thời gian chờ | Kiểm tra service bằng `docker compose … ps` (ở trên) và đọc log của service không healthy bằng `just demo-logs <service>`. `curl http://egret.localtest.me:8080/readyz` báo sức khoẻ backend (`{"status":"ok","db":"up"}`); `/healthz` trả lời chừng nào process Egret còn chạy. |
| Biểu mẫu đăng nhập trả lời *Too many failed sign-in attempts* | 5 lần thất bại trong 5 phút cho mỗi địa chỉ và email. Chờ thời gian thông báo đưa ra. |
| Người dùng SSO thấy *No workspaces yet* | Bình thường với người dùng SSO mới chưa ai thêm. Thêm email của họ vào workspace với tư cách quản trị viên local, rồi nhấn **Check again**. |
| Editor app trống hoặc báo *Not connected to a runtime* | Editor hiển thị *Connecting to the runtime…* khoảng 30 giây sau khi tải; chờ nó, rồi nhấn **Reload editor** nếu thông báo vẫn còn. Kiểm tra bạn đang ở `egret.localtest.me`, rồi đọc `just demo-logs egret`. |
| Engine mãi ở `provisioning` | Sau `just demo-down` và `just demo-up`, engine bạn thêm bằng **Add engine** không có container cho tới khi bạn mở nó và nhấn **Restart**, thao tác này tạo lại chúng từ cài đặt đã lưu. Nếu không, `docker ps -a --filter label=egret.engine=<name>` liệt kê container và `docker logs egret-engine-egret-engines-<name>-coordinator` cho biết vì sao. Container thoát thường do thiếu bộ nhớ: cấp cho Docker 1.5 đến 2 GB mỗi engine và ưu tiên engine một node. |
| Không mail nào đến | Mở Mailpit tại `http://localhost:8025`. Seed trỏ mail server của workspace `default` vào đó; workspace khác cần cài đặt **Notifications** riêng. |

## Đọc thêm

- [Your first dashboard](get-started/first-dashboard.md): hướng dẫn chạy đúng như viết trên stack này.
- [Your first dbt run](get-started/first-dbt-run.md): build project dbt mẫu và xem một lần chạy xanh.
- [Development environment](https://egret-data.github.io/docs/platform/contribute/dev-environment): chạy server từ mã nguồn để phát triển.
- [Local Docker Compose](deploy-operate/local.md): file Compose phát triển và các service của nó.
