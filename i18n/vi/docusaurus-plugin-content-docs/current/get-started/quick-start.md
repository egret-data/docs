---
sidebar_position: 4
---

# Bắt đầu nhanh

Chạy toàn bộ nền tảng trên máy của bạn bằng hai lệnh: Egret, PostgreSQL, một object store tương thích S3, Keycloak cho single sign-on, một engine Trino có dữ liệu mẫu, Data Apps, dbt Studio với project mẫu, một renderer cho report PNG và PDF và một mail catcher. Bạn cần Docker và `just`; không cần Rust toolchain, Node.js hay Kubernetes. Khoảng 10 phút, phần lớn để kéo image.

:::warning Chỉ dùng cho demo: không bao giờ phơi ra mạng
Mọi secret trong stack là giá trị công khai được commit vào repository. Chỉ chạy trên máy của bạn, với dữ liệu mẫu. Xem [Bảo mật](get-started/run-the-demo-stack.md#security).
:::

## Yêu cầu tiên quyết

| Bạn cần | Vì sao |
|---|---|
| Docker với Compose v2, dùng được ít nhất 5.5 GiB bộ nhớ | Chạy mọi service. Trên Docker Desktop, nâng giới hạn trong Settings → Resources. |
| 15 GiB dung lượng trống trên data root của Docker | Image và volume dữ liệu. |
| [`just`](https://github.com/casey/just), `curl` và `python3` | Các recipe của repository, và script kiểm tra sẵn sàng và seed. |
| Cổng 8080 trống | Địa chỉ công khai duy nhất của stack. [Dùng cổng khác](get-started/run-the-demo-stack.md#use-another-port) nếu cổng bị chiếm. |

`just demo-up` kiểm tra tất cả các mục này trước và in một dòng cho mỗi kiểm tra thất bại, kèm cách sửa.

## Khởi động

```bash
git clone https://github.com/egret-data/platform.git
cd platform
just demo-up
```

`just demo-up` kéo các image đã xuất bản (tag trong `deploy/demo/DEMO_TAG`; `just demo-up edge` chọn tag khác), khởi động stack với dbt Studio, đợi tới khi Egret trả lời rồi seed một workspace mẫu và một project dbt mẫu. Để build image từ bản checkout của bạn thay vào đó, chạy `just demo-up-build`; lần build Rust đầu tiên mất 20 đến 40 phút.

## Đăng nhập

Mở [http://egret.localtest.me:8080](http://egret.localtest.me:8080), chọn **Admin sign-in (break-glass)** và dùng `admin@egret.local` / `Admin12345!`.

![Trang đăng nhập với biểu mẫu Admin sign-in (break-glass) đã điền cho admin@egret.local](/img/platform/ops/get-started/quick-start-sign-in.png)

Quản trị viên local thấy workspace `default` và mọi thứ đã seed. Người dùng SSO `admin-sso` và `member-sso` không có workspace cho tới khi quản trị viên thêm họ; [First login tour](get-started/first-login-tour.md) giải thích cả hai kiểu đăng nhập. Mọi email demo gửi đều đến Mailpit tại [http://localhost:8025](http://localhost:8025).

## Dừng lại

```bash
just demo-down     # stops the stack and keeps your data
just demo-reset    # stops it and deletes the data volumes
```

## Tiếp theo

- [Tham quan ứng dụng](get-started/first-login-tour.md)
- [Xây dựng dashboard đầu tiên](get-started/first-dashboard.md)
- [Chạy dbt build đầu tiên](get-started/first-dbt-run.md)
- [Run the demo stack](get-started/run-the-demo-stack.md): cổng, engine, Data Apps và khắc phục sự cố chi tiết
- Đang làm việc trên chính Egret? Thiết lập [development environment](https://egret-data.github.io/docs/platform/contribute/dev-environment): server và web app từ mã nguồn.
