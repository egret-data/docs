---
sidebar_position: 7
---

# Lần chạy dbt đầu tiên

Hướng dẫn này đưa bạn từ một demo stack mới tinh tới một lần chạy dbt xanh. Bạn mở project mẫu `jaffle-shop`, build nó trong schema riêng của bạn, rồi chạy job `build_all` và xem nó thành công trong **Runs**. Mất khoảng 10 phút.

Bạn cần [demo stack](get-started/quick-start.md) đang chạy (`just demo-up`). Đăng nhập tại [http://egret.localtest.me:8080](http://egret.localtest.me:8080) bằng **Admin sign-in (break-glass)**: `admin@egret.local` / `Admin12345!`. Quản trị viên local ở trong workspace `default` và có mọi quyền dbt, nên mọi bước chạy đúng như viết.

Project mẫu `jaffle-shop` được phục vụ từ một git host stub bên trong mạng demo, nên không có gì rời khỏi máy bạn. Seed cũng đã tạo environment `dev_demo` (catalog `memory`, schema `jaffle_shop`) và job `build_all`, chạy `dbt build`.

## 1. Mở ứng dụng Pipelines

Nhấn **Pipelines** trên thanh trên cùng, cạnh **Explorer**. **Pipelines** là ứng dụng cho mọi thứ về dbt: project, thay đổi, deployment, run và health. Xem [Pipelines app](explore/dbt-studio/pipelines-app.md).

![Thanh trên cùng với Pipelines được chọn và trang Pipelines Home (My work) với menu Build, Operate và Setup](/img/platform/ops/get-started/first-dbt-run-home.png)

## 2. Mở project mẫu

Dưới **Build**, nhấn **Develop** và mở `jaffle-shop`. Trên trang project nhấn **Open Studio**. Studio khởi động phiên riêng cho bạn với bản clone của repository; lần khởi động đầu có thể mất một phút. Nếu phiên không khởi động được, nhấn **Try again**.

![Studio với jaffle-shop đang mở: file explorer, editor hiển thị customers.sql và console với các tab Results, Compiled code, Lineage, Problems và Commands](/img/platform/ops/get-started/first-dbt-run-studio.png)

## 3. Chạy `dbt build` trong schema riêng của bạn

Trong ô lệnh `$` ở trên cùng, gõ `dbt build` và nhấn **Run**. Mọi lệnh trong Studio chạy dưới danh nghĩa bạn và chỉ ghi vào schema cá nhân của bạn, nên bạn không thể làm hỏng thứ gì dùng chung. Tab **Commands** hiển thị từng model và test khi nó hoàn tất.

![Tab Commands sau một dbt build thành công: ba model được build và hai test đạt](/img/platform/ops/get-started/first-dbt-run-build.png)

Model và test đạt sẽ xanh. Nếu một model lỗi, log bên dưới nó nói lý do; [hướng dẫn Studio](explore/dbt-studio/index.md) liệt kê các lỗi thường gặp.

## 4. Chạy job `build_all`

Một **job** chạy các lệnh dbt trong một **environment**, theo lịch hoặc theo yêu cầu. Seed đã tạo một job, `build_all`, trong `dev_demo`.

1. Quay lại trang project và mở tab **Jobs**.
2. Tìm `build_all` và nhấn biểu tượng play (tooltip **Run now**).

![Tab Jobs với build_all trong dev_demo và biểu tượng play Run now](/img/platform/ops/get-started/first-dbt-run-jobs.png)

Trình duyệt mở trang run: run hiển thị **Running** và bước **build** của nó bắt đầu ở **Queued**. Về các trường và lịch của job, xem [Environments and jobs](explore/dbt-studio/environments-and-jobs.md).

## 5. Xem lần chạy xanh

Nhấn **Runs** trong sidebar. Dòng mới nhất là lần chạy `build_all` của bạn, với trạng thái **Succeeded** khi nó xong (vài giây, vì job tự khởi động process dbt riêng). Mở nó để đọc log từng bước; trang run hiển thị cùng run đó là **Success**.

![Danh sách Runs với run build_all mới nhất ở trạng thái Succeeded](/img/platform/ops/get-started/first-dbt-run-runs.png)

Đó là một vòng trọn vẹn: sửa và build trong Studio, rồi chạy cùng project như một job trong environment. Xem [Runs](explore/dbt-studio/runs.md) để biết trang run hiển thị gì.

## Tiếp theo

- [Connect your own repository](explore/dbt-studio/connect-your-repo.md) để chạy project dbt của riêng bạn.
- [Environments and jobs](explore/dbt-studio/environments-and-jobs.md): lịch, thông báo và tài khoản run-as.
- [Health](explore/dbt-studio/health.md) và [Backfills](explore/dbt-studio/backfills.md): giữ project trong trạng thái tốt.
- [Dashboard đầu tiên của bạn](get-started/first-dashboard.md): vẽ chart cho dữ liệu project đã build.

Nếu có trục trặc, [Run the demo stack](get-started/run-the-demo-stack.md#troubleshooting) liệt kê các vấn đề thường gặp; `just demo-logs egret` hiển thị log của server.
