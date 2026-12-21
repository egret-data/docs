---
sidebar_position: 1
---

import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';

# Tổng quan

Egret là một nền tảng dữ liệu doanh nghiệp cho phép nhiều team làm việc trên một nền tảng dữ liệu dùng chung. Một deployment duy nhất cho tổ chức một nguồn sự thật, cho mỗi team một **workspace** riêng biệt, và quản trị cùng kiểm toán mọi truy cập vào dữ liệu.

<ThemedImage
  alt="Kiến trúc Egret: các team làm việc trong những workspace riêng biệt trên một nền tảng được quản trị chung; các truy vấn có kiểm soát chạy trên Trino và StarRocks trên một lakehouse Iceberg và các nguồn bên ngoài."
  sources={{light: useBaseUrl('/img/architecture-light.svg'), dark: useBaseUrl('/img/architecture-dark.svg')}}
/>

Nó được viết bằng Rust dưới dạng một monolith module hoá (một binary server) và gom các công cụ mà nếu không bạn sẽ phải ghép từ nhiều sản phẩm riêng:

| Bạn cần | Egret cung cấp | Tài liệu |
|---|---|---|
| Khám phá dữ liệu và BI | SQL Lab, dataset có metric, 19 loại chart, dashboard, alert và report, Data Apps | [Explore (BI)](explore/sql-lab/index.md) |
| Catalog bảng | Catalog Apache Iceberg REST nhúng trên storage tương thích S3 | [Catalogs](control-plane/catalogs/index.md) |
| Query engine | Kết nối tới Trino và StarRocks, và cấp phát cả hai trên Kubernetes (Trino cũng trên Docker) | [Query engines](control-plane/query-engines/index.md) |
| Chính sách truy cập | Vai trò, grant theo từng đối tượng, row filter, column mask, phân loại dựa trên tag, thực thi trong engine | [Data governance](data-governance/overview.md) |
| Phục vụ dữ liệu dạng API | Câu lệnh SELECT có tham số được xuất bản thành REST endpoint | [Data API](data-api/overview.md) |
| Tự động hoá | Workflow engine tương thích cú pháp flow của Kestra, có lịch và trigger | [Workflows](workflows/flows/index.md) |

![Dashboard E-commerce Insights của demo stack: revenue và orders theo quý, một mục tiêu, một chart kết hợp theo thời gian và phân tích theo danh mục sản phẩm](/img/platform/ops/get-started/demo-ecommerce-overview.png)

*Một dashboard trong workspace: demo stack tạo sẵn dashboard này, với 22 chart trên dữ liệu mẫu.*

## Bắt đầu từ đâu

1. **Chạy thử.** [Run the demo stack](get-started/run-the-demo-stack.md) khởi động toàn bộ nền tảng trên Docker bằng một lệnh (`just demo-up`), có sẵn dữ liệu mẫu. Cần Docker và `just`, không cần Rust toolchain. Nếu muốn build và chạy server từ mã nguồn thay vào đó, làm theo [development environment](https://egret-data.github.io/docs/platform/contribute/dev-environment).
2. **Học từ vựng.** [Concepts](get-started/concepts.md) định nghĩa workspace, engine, catalog, dataset, governance và control plane trong một trang.
3. **Đăng nhập và xem qua.** [First login tour](get-started/first-login-tour.md) giới thiệu single sign-on, quản trị viên break-glass và bố cục của ứng dụng.
4. **Xây dựng thứ gì đó.** [Your first dashboard](get-started/first-dashboard.md) đưa một truy vấn SQL tới dashboard trong sáu bước.

Nếu bạn vận hành Egret thay vì sử dụng nó, hãy tới [Deploy and operate](deploy-operate/local.md).

## Đâu là production-ready và đâu không

Các stack Docker Compose (demo stack và development stack) và Helm chart trong repository là công cụ phát triển; demo stack đặc biệt dùng secret công khai và không bao giờ được phơi ra mạng. README của chart nói rõ chart dành cho cluster local của một nhà phát triển và không phải chart production. [Security hardening checklist](deploy-operate/security-hardening.md) liệt kê những gì bạn phải thay đổi trước khi phơi deployment ra ngoài.

Egret Engine, một Rust query engine trong lộ trình, là dự án riêng ở giai đoạn thiết kế sớm; xem [Engine section](https://egret-data.github.io/docs/engine/introduction). Hiện nay nền tảng chạy truy vấn trên Trino và StarRocks.

:::note Vấn đề đã biết
Các lỗi và điểm chưa mượt phát hiện khi viết tài liệu này được theo dõi ở [Known issues](known-issues.md).
:::
