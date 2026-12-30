---
sidebar_position: 10.5
---

# Lịch làm mới theo hẹn

Workbook ở chế độ làm mới **Theo lịch** di chuyển điểm làm mới dùng chung vào các thời điểm đặt trong **Dữ liệu → Cài đặt làm mới…**. Lịch thuộc về owner của workbook và chạy với danh tính của họ: mọi truy vấn chỉ đọc những gì owner được đọc. Làm mới hoạt động như vậy khi mọi người sửa chung; xem [Edit together](explore/sheets/edit-together.md#refresh).

## Khi nào chạy

- **Một lần mỗi ngày, kể cả khi đồng hồ đổi giờ.** Lịch hằng ngày hoặc hằng tuần chạy đúng một lần mỗi ngày địa phương theo múi giờ của lịch. Vào ngày đồng hồ nhảy mùa xuân, giờ không tồn tại (02:30 ở `Europe/Berlin`) chạy một lần ở giờ hợp lệ đầu tiên sau khoảng trống (03:00). Vào ngày đồng hồ quay lại, giờ lặp lại chạy một lần, không phải hai. Lịch hằng giờ chạy mỗi giờ thực.
- **Trễ tối đa 30 phút sau khi khởi động lại hoặc triển khai.** Lần chạy bị lỡ khi server tắt sẽ bắt đầu trong vòng 30 phút sau khi server trở lại, một lần. Lần chạy lỡ xa hơn sẽ bị bỏ qua để tới giờ kế tiếp; thời gian tắt máy dài không tạo một loạt lần chạy bù.
- **Chồng lấn.** Khi một lần làm mới của workbook còn đang chạy, lần chạy tới hạn sẽ bị bỏ qua thay vì chạy thêm một lần song song.

## Thử lại và lỗi

- Khi một lần chạy thất bại và mọi tab lỗi đều do hết thời gian chờ, lần thử đầu được thử lại một lần sau **5 phút**. Lần thử lại kiểm tra lại quyền của owner trước tiên. Lần hết giờ đầu tiên không gửi email.
- Lần hết giờ thứ hai, hoặc lỗi khác (nguồn bị mất, bảng không còn, lỗi engine), đi tiếp tới thời điểm hẹn kế tiếp và gửi owner một email. Nguồn bị mất quyền không làm tạm dừng lịch: lịch vẫn bật và lần chạy sau thử lại.

## Tạm dừng khi owner mất quyền

Trước mỗi lần thử, server kiểm tra owner còn hoạt động, module **Egret Sheets** đang bật cho workspace, và owner vẫn có quyền ghi trên workbook (không bị hạ xuống viewer, không bị cấm trên workbook hay thư mục chứa nó).

- **Tắt Sheets:** bỏ qua lần chạy, không chạy truy vấn, giữ lịch và chạy lại khi module được bật lại.
- **Owner bị xoá hoặc vô hiệu hoá:** lịch tạm dừng với mã `owner_inactive`, không chạy truy vấn, không gửi email.
- **Owner mất quyền ghi:** lịch tạm dừng với mã `owner_no_access`, không chạy truy vấn, không gửi email. Audit log ghi `sheet.refresh_paused` với `code: "owner_no_access"`.

Workbook trong workspace **đã lưu trữ** không bị tạm dừng: lịch vẫn bật, không có lần chạy nào khi workspace còn lưu trữ, và lần chạy tới hạn chờ tới khi workspace hoạt động lại (lần chạy trễ quá 30 phút sau đó theo quy tắc bắt đầu muộn ở trên).

Cả hai trường hợp tạm dừng, banner trên workbook hiện: *Paused: the owner can no longer update this workbook. Restore their access, or duplicate the workbook and schedule the copy.* Hãy khôi phục quyền cho owner trước, rồi owner bật lại **Run this schedule** trong cài đặt làm mới. Chỉ owner làm được việc đó. Admin workspace chỉ tạm dừng được lịch; người có quyền ghi trên workbook có thể nhân bản workbook và đặt lịch cho bản sao (người đó trở thành owner của bản sao).

## Cấu hình và nâng cấp

- Lịch làm mới chạy khi `[automation] enabled` là true, mặc định. Các thiết lập workflow worker và scheduler không ảnh hưởng tới chúng. Replica có `automation.enabled = false` vẫn phục vụ và hiển thị lịch nhưng không chạy lịch nào.
- Bảng lịch được giữ khớp với policy của workbook lúc khởi động và mỗi 10 phút, và mọi thay đổi được lưu ngay.
- **Ghi chú nâng cấp.** Sau khi nâng cấp, những lịch chưa từng chạy vì scheduler workflow cũ đang tắt sẽ bắt đầu chạy. Lần đồng bộ đầu tiên chạy khi server khởi động; lần chạy tới hạn trong vài phút giữa lúc chạy migration và lần đồng bộ đó bị lỡ.

## Ai được đổi lịch

Chỉ owner của workbook được đặt, đổi hay bật lịch; admin workspace chỉ tạm dừng hoặc chặn lịch mới. Xem [Cài đặt Egret Sheets](./settings.md#schedules) cho danh sách lịch của admin và công tắc module.
