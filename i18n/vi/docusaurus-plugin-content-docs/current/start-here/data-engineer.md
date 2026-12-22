---
sidebar_position: 3
---

# Bắt đầu với vai trò kỹ sư dữ liệu

Dành cho những người mô hình hoá dữ liệu bằng dbt, tự động hoá các lần chạy và pipeline, và xuất bản endpoint cho hệ thống khác.

1. **Mở project trong dbt Studio.** Mở [ứng dụng Pipelines](explore/dbt-studio/pipelines-app.md) và đọc phần tổng quan [dbt Studio](explore/dbt-studio/index.md) để sửa model, preview và chạy `dbt build` ngay trên trình duyệt.
2. **Kết nối repository.** Gắn Git host của bạn trong [Git connection](explore/dbt-studio/git-connection.md) và mở một [change request](explore/dbt-studio/change-requests.md) để review.
3. **Thiết lập environment và job.** Chọn nơi project deploy và lệnh nào sẽ chạy trong [Environments and jobs](explore/dbt-studio/environments-and-jobs.md), rồi theo dõi từng lần thực thi ở [Runs](explore/dbt-studio/runs.md).
4. **Dựng pipeline.** Kết hợp lệnh dbt, bước chờ và thông báo trong [Pipelines (preview)](explore/dbt-studio/pipelines.md), rồi chạy theo yêu cầu với [Run now and rerun](explore/dbt-studio/pipeline-run-now.md) hoặc chạy theo khoảng dữ liệu với [Backfills](explore/dbt-studio/backfills.md). Run now cần `pipeline:manage` và Backfills cần `pipeline:backfill`; cả hai đều cần thêm `dbt:job:run`. Cả ba quyền (`pipeline:manage`, `pipeline:backfill` và `dbt:job:run`) đều chỉ được cấp cho `ws_admin`, nên `ws_editor` không chạy hay backfill được.
5. **Xuất bản endpoint.** Biến một truy vấn thành REST endpoint với [tổng quan Data API](data-api/overview.md), [xuất bản một version](data-api/endpoints/publishing.md) và [gọi endpoint bằng curl](data-api/calling-endpoints.md).
6. **Theo dõi chất lượng dữ liệu.** Kiểm tra lỗi, độ tươi và partition trong [Health (preview)](explore/dbt-studio/health.md) của dbt và duyệt các model trong [Catalog (preview)](explore/dbt-studio/catalog.md).
