---
sidebar_position: 4.6
---

# Edit together

**Edit together** mặc định tắt: mỗi lúc một người sửa workbook, như [Làm việc chung trong workbook](explore/sheets/working-together.md)
mô tả. Admin workspace có thể bật cho workspace; khi đó tối đa 20 người sửa cùng một workbook cùng lúc. Không ai phải chờ
quyền điều khiển, mọi thay đổi được lưu ngay khi nhập, và mỗi người chỉ undo thay đổi của chính mình.

![Workbook sửa chung: chữ cái đầu của Lan và Minh cạnh thanh menu, vùng chọn của Lan viền liền và của Minh viền nét đứt kèm tên, và một chấm trên tab Plan](/img/platform/sheets/edit-together-light.png)

## Edit together {#edit-together}

Khi **Edit together** bật:

- Không còn quyền điều khiển: **Ask to edit**, **Take over**, **Done editing** và dòng dưới thanh công cụ không còn nữa.
  Thay đổi đầu tiên của bạn được lưu ngay.
- Tối đa 20 người sửa một workbook cùng lúc. Người mở workbook khi đã có 20 người khác đang sửa vẫn đọc được và thấy
  *20 people are editing. You can read along; editing opens when someone stops.* Khi có chỗ trống, họ tự sửa được, không cần
  làm gì thêm. Chỉ đọc thì không chiếm chỗ.
- Những người đang ở workbook hiện cạnh thanh menu bằng chữ cái đầu trên màu của họ: tối đa 5 người, rồi **+N**. Bấm vào để
  mở danh sách người. Mỗi dòng có tên, sheet họ đang ở, và **viewing** hoặc **editing**; bấm một dòng để tới ô của họ (hoặc
  bảng hay pivot), sang sheet của họ nếu khác sheet. Tab trình duyệt thứ hai của chính bạn hiện là **You, another tab**.
- Một chấm trên sheet tab nghĩa là có người đang ở sheet đó. Sheet đang mở là của riêng bạn: người khác bấm tab không làm
  bạn chuyển sheet.
- Vùng chọn của người khác có viền màu của họ kèm tên bên cạnh, trong ba giây: viền liền khi họ đang xem, viền nét đứt khi
  họ đang gõ trong một ô.
- Khi người khác chèn, xoá, di chuyển hay đổi dòng, cột, tab hoặc khối ô, các thay đổi của bạn đang chờ lưu sẽ chuyển theo
  vị trí mới. Nếu mất chỗ, thay đổi đó bị bỏ và câu báo nêu tên người đã làm cùng số thay đổi bị ảnh hưởng, ví dụ *Lan
  deleted those rows, so 2 of your changes had no place.*
- Nếu hai người sửa cùng một ô, thay đổi được lưu sau cùng thắng. Khi ô bạn đổi bị người khác ghi đè, ô nháy màu của họ và
  thanh trạng thái báo *Lan changed C4*. Nếu bạn còn đang gõ trong ô đó, chữ của bạn được giữ trong ô soạn thảo; nhấn Enter
  thì thay đổi của bạn được lưu sau của họ.
- Xoá một sheet mà có người đã gõ trên đó từ lúc bạn mở trang sẽ bị từ chối, và câu báo nêu tên họ: *Lan changed this at
  the same time. Your change was not made.* Nếu họ chỉ mở sheet đó mà không gõ gì, sheet bị xoá và màn hình của họ mở sheet
  kế tiếp. Thay đổi không còn chỗ vì lý do khác (một vùng merge, một bảng vừa đứng đó) cũng bị từ chối kèm câu báo, và không
  phần nào của nó được lưu.
- Thay đổi không lưu được vẫn giữ chữ trong danh sách phía trên lưới để bạn copy.

![Danh sách người mở trên lưới: Lan ở Plan viewing và Minh ở Plan editing](/img/platform/sheets/people-here-light.png)

## Undo khi người khác cùng sửa {#undo}

**Undo** và **Redo** (Ctrl+Z và Ctrl+Y, trong menu **Edit** và trên thanh công cụ) chỉ tác động lên thay đổi của bạn: thay đổi
ô và thay đổi sheet theo đúng thứ tự bạn làm, qua các sheet tab của workbook. Thay đổi của người khác không bao giờ vào lịch
sử undo của bạn.

- Undo được gửi dựa trên trạng thái mà thay đổi đó được làm trên đó, và server chuyển nó qua mọi thứ đã xảy ra sau đó.
- Ô mà người khác đã đổi sau thay đổi của bạn được giữ nguyên như họ để. Thanh trạng thái báo *1 cells were kept because Lan
  changed them.* (kèm số ô và tên người), và phần còn lại của undo vẫn được áp dụng.

![Thanh trạng thái sau một lần undo: 1 cells were kept because Lan changed them.](/img/platform/sheets/undo-kept-light.png)

- Khi một thay đổi không undo được nữa (sheet hoặc object nó đổi đã mất), nó bị từ chối kèm câu báo vì sao, và bước đó rời
  khỏi lịch sử; lần Undo kế tiếp làm bước trước đó.
- Undo một sheet bạn đã xoá sẽ đưa sheet trở lại, kèm object của nó, trong lúc server còn giữ nội dung sheet. Undo việc xoá
  dòng hoặc cột cũng đưa lại chữ mà người khác đã gõ vào đó sau khi bạn xoá.
- Redo đặt lại những gì undo đã lấy đi, theo cùng cách: đó là một thay đổi mới và theo cùng quy tắc.
- Lịch sử giữ 100 bước. Tải lại trang hoặc resync sẽ xoá lịch sử.

## Ai thấy gì {#who-sees-what}

Mọi người thấy workbook theo quyền của chính mình.

- Mọi lần đọc chạy dưới quyền của bạn, nên bộ lọc dòng và mask cột áp dụng cho bạn, không áp dụng theo người đã tạo thay
  đổi. Hai người có thể thấy số khác nhau trong cùng một ô của công thức đọc một bảng kết nối.
- Stream trực tiếp báo cho mọi người rằng có thay đổi chỉ mang vị trí và tác giả: dòng, cột hay khối nào đã chuyển, những
  vùng nào đã đổi, và ai đã làm. Nó không bao giờ mang giá trị ô, chữ đã gõ, rule hay bộ lọc của bảng, hay định nghĩa của
  object. Sau sự kiện, trình duyệt của bạn đọc các ô đã đổi theo quyền của chính bạn.
- Vùng bạn chọn hiện với người khác dưới dạng một khoảng ô. Khi vùng chọn nằm trong bảng kết nối hoặc pivot, hoặc trên data
  tab, người khác chỉ thấy bảng, pivot hoặc tab đó, không thấy các ô. Presence chỉ cho thấy tên, màu, sheet tab và vùng chọn
  của một người: không bao giờ nội dung ô hay địa chỉ email.
- Thay đổi bị bỏ, lý do từ chối và lỗi tính toán chỉ hiện với người đã viết; stream không mang chữ lỗi.
- Comment theo quy tắc riêng; xem [Comment](explore/sheets/working-together.md#comments).
- Quyền của bạn được kiểm tra ở mọi lần đọc và ghi, và stream kiểm tra lại mỗi 30 giây. Khi bạn mất quyền, trang đang mở đóng
  lại và xoá những gì nó đang hiện: ô, chữ đã giữ và người.

## Giới hạn {#limits}

| Giới hạn | Giá trị | Khi vượt |
|---|---|---|
| Người sửa một workbook | 20 | Người tiếp theo chỉ đọc: *20 people are editing. You can read along; editing opens when someone stops.* Khi có chỗ trống, sửa được mở tự động |
| Thay đổi chờ khi offline | 2.000 op | Việc gõ chuyển sang chỉ đọc đến khi có kết nối lại và hàng đợi trống |
| Thay đổi trong một request | 500 op và 100.000 ô | Request bị từ chối; không phần nào được lưu |

Trang offline hiện *Offline. Your changes will be sent when you reconnect.* sau 5 giây mất kết nối. Chữ bạn gõ vẫn ở trên màn
hình khi offline, và mỗi thay đổi được gửi một lần, cùng write id, khi có kết nối lại.

![Lưới với banner Offline và giá trị 1500 đang chờ ở B3](/img/platform/sheets/edit-together-offline-light.png)

### Tải lại và đóng tab {#reload-and-close}

Chữ bạn gõ mà server chưa trả lời được giữ trong tab trình duyệt này.

| Bạn | Thay đổi chưa gửi đi thế nào |
|---|---|
| Tải lại trang | Chúng ở lại trong tab trình duyệt này và được gửi lại cùng write id, miễn là server còn giữ trạng thái chúng được làm trên đó. Nếu trạng thái đó quá cũ, chúng được liệt kê phía trên lưới để bạn copy bằng **Copy all** hoặc **Discard** |
| Đóng tab | Chúng mất đi. Trình duyệt hỏi trước khi bạn rời trang trong lúc còn gì chưa gửi |
| Đăng xuất | Chúng bị xoá |

Khi bạn mất quyền ghi, hoặc thay đổi dựa trên trạng thái quá cũ, sheet chuyển sang chỉ đọc và những thay đổi chưa tới
workbook được liệt kê để bạn copy:

![Banner chỉ đọc You can no longer edit this workbook. Your last changes are kept for you to copy., với 1 thay đổi chưa lưu B3: 1500 và hai nút Copy all và Discard](/img/platform/sheets/edit-together-kept-light.png)

:::note Chưa đo tốc độ
Thời gian để người khác thấy một thay đổi, khi 20 người cùng sửa, chưa được đo. Trang này sẽ ghi lại khi có số đo.
:::

<!-- T17: thay ghi chú trên bằng số đo tốc độ. -->

## Bật Edit together {#turn-on}

**Edit together** là cài đặt của workspace, mặc định **Off**. Admin workspace có `sheet:manage` mở tại **Manage → Workspace
settings → Egret Sheets**, đặt **Edit together** thành **On** và bấm **Save limits**; lưu cần `workspace:manage_members` và
gửi `{"coedit": "on"}` tới `PUT /api/v1/ws/{ws}/sheets/settings`.

![Workspace settings → Egret Sheets với dòng Edit together đặt Off](/img/platform/sheets/settings-edit-together-light.png)

Server từ chối **On** khi còn giữ tài liệu workbook ở format 1 (`sheets.doc_schema = 1`): trang báo *Editing together needs
document schema 2 (sheets.doc_schema)* và giữ lựa chọn của bạn. Format mặc định là 2. Xem
[Object trên sheet](explore/sheets/objects.md) và
[Upgrade → Tables, pivots and charts stand on sheets](deploy-operate/upgrade.md#sheets-format-2).

### Thứ tự khi nâng cấp {#upgrade-order}

1. Nâng cấp mọi tiến trình API server trước, trong lúc **Edit together** còn **Off**. Server cũ không biết cài đặt này và trả
   lời như trước; khi nó **Off**, workbook hoạt động y như mỗi lúc một người sửa.
2. Đặt **Edit together** thành **On** ở từng workspace khi mọi server đã chạy phiên bản mới.
3. Trang đang mở trong lúc đổi nghe chế độ mới ở lần kiểm tra stream kế tiếp và tự mở lại; thay đổi đang chờ vẫn chờ và được
   gửi sau đó.
4. Muốn tắt lại, đặt **Off**. Trang đang mở nghe được, hoặc lần ghi kế tiếp mang rev của edit-together trả `409 coedit_off`;
   trang mở lại ở chế độ một người sửa (*Editing together is off. Reload the page to continue.*, kèm **Reload** nếu cần) và
   liệt kê những gì chưa tới workbook để bạn copy. **Ask to edit**, **Take over** và **Done editing** trở lại.

## Đọc thêm

- [Làm việc chung trong workbook](explore/sheets/working-together.md): một người sửa một lúc, mặc định
- [API chỉnh sửa và comment](explore/sheets/collaboration-api.md)
- [Cài đặt và giới hạn](explore/sheets/settings.md)
