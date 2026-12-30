---
sidebar_position: 4.6
---

# Edit together

**Edit together** mặc định tắt: mỗi lúc một người sửa workbook, như [Làm việc chung trong workbook](explore/sheets/working-together.md)
mô tả. Admin workspace có thể bật cho workspace; khi đó tối đa 20 người sửa cùng một workbook cùng nhau. Không ai phải chờ
quyền điều khiển, mọi thay đổi được gửi ngay khi tạo, và mỗi người chỉ undo thay đổi của chính mình.

![Workbook sửa chung: chữ cái đầu của Lan và Minh cạnh thanh menu, vùng chọn của Lan viền liền và của Minh viền nét đứt kèm tên, và một chấm trên tab Plan](/img/platform/sheets/edit-together-light.png)

## Edit together {#edit-together}

Khi **Edit together** bật:

- Không còn quyền điều khiển: **Ask to edit**, **Take over**, **Done editing** và dòng dưới thanh công cụ không còn nữa.
  Thay đổi đầu tiên của bạn được gửi ngay.
- Tối đa 20 người được lưu thay đổi trong cùng một phút: server đếm những người đã sửa workbook trong 60 giây gần nhất,
  và chỉ đọc thì không tính. Khi đã có 20 người khác đang sửa, thay đổi của bạn chờ và trang báo *20 people are editing.
  You can read along; editing opens when someone stops.* Trang tự thử lại (chậm nhất mỗi 30 giây) và gửi thay đổi khi có
  chỗ trống; đến lúc đó sheet chỉ đọc.
- Những người đang ở workbook hiện cạnh thanh menu bằng chữ cái đầu trên màu của họ: tối đa 5 người, rồi **+N**. Bấm vào để
  mở danh sách người. Mỗi dòng có tên, sheet họ đang ở, và **viewing** hoặc **editing**; bấm một dòng để tới ô của họ (hoặc
  bảng hay pivot), sang sheet của họ nếu khác sheet. Tab trình duyệt thứ hai của chính bạn hiện là **You, another tab**.
- Một chấm trên sheet tab nghĩa là có người đang ở sheet đó. Sheet đang mở là của riêng bạn: người khác bấm tab không làm
  bạn chuyển sheet.
- Vùng chọn của người khác có viền 2 px màu của họ kèm tên bên cạnh trong lúc vùng chọn đổi chỗ; tên tự ẩn sau 3 giây không
  đổi. Viền liền khi họ đang xem, viền nét đứt khi họ đang gõ trong một ô.
- Khi người khác chèn hoặc xoá dòng hay cột, hoặc cắt dán ô, các thay đổi của bạn đang chờ (đã gõ nhưng chưa lưu) chuyển
  theo vị trí mới; một ô nằm trong khối bị cắt đi theo khối đó, kể cả sang sheet khác, nơi chữ đang chờ của nó hiện ra
  trên sheet đó. Khi dòng hoặc cột bị xoá lấy mất chỗ, hoặc một vùng merge che ô đó, ô bị bỏ và câu trả lời nêu tên người
  đã làm cùng số ô bị mất chỗ, ví dụ *Lan deleted those rows, so 2 of your changes had no place.* hoặc *Lan merged those
  cells, so 2 of your changes had no place.* Ô bị bỏ như vậy không được thêm vào danh sách để copy bên dưới; hãy copy trước
  nếu bạn cần.
- Nếu hai người sửa cùng một ô, thay đổi được lưu sau cùng thắng. Khi ô bạn đổi bị ghi đè, ô nháy viền màu của người kia
  trong khoảng một giây, và thanh trạng thái báo *Lan changed C4*. Nếu bạn còn đang gõ trong ô đó, chữ của bạn được giữ
  trong ô soạn thảo; nhấn Enter thì thay đổi của bạn được lưu sau của họ.
- Xoá một sheet mà có người đã gõ vào hoặc đặt object lên đó sau trạng thái thay đổi của bạn dựa trên sẽ bị từ chối, và câu
  báo nêu tên họ: *Lan changed this at the same time. Your change was not made.* Nếu họ chỉ mở sheet đó mà không đổi gì, sheet
  bị xoá và màn hình của họ mở sheet kế tiếp. Thay đổi không còn chỗ vì lý do khác (merge đè lên chữ của người khác, hoặc
  một bảng hay pivot vừa đứng nơi bạn ghi hay chèn) cũng bị từ chối như vậy: cả batch không được lưu và câu báo nói vì sao.
  Thay đổi trên sheet bị từ chối (đổi tên, xoá, thêm hoặc chuyển) không được lưu và hiện câu báo; nó không có trong danh sách
  để copy.
- Thay đổi ô bị từ chối (vì người khác đã đổi cùng chỗ trước, hoặc có bảng vừa đứng đó) vẫn giữ chữ trong danh sách phía
  trên lưới để bạn copy bằng **Copy all** hoặc **Discard**. Danh sách giữ lại mọi thay đổi không tới được workbook: của
  sheet đang mở nằm phía trên lưới của sheet đó, và của các sheet tab khác trong workbook (kể cả sheet đã đóng hoặc đã xoá)
  nằm trong một danh sách phía trên workbook, mỗi dòng bắt đầu bằng tên sheet. Ở chế độ sửa chung, danh sách có **Copy all**
  và **Discard**, không có **Reapply**; **Discard** bỏ danh sách ngay.

![Danh sách người mở trên lưới: những người ở Plan và Budget với viewing hoặc editing, và +1 cạnh chữ cái đầu ở phía trên](/img/platform/sheets/people-here-light.png)

## Undo khi người khác cùng sửa {#undo}

**Undo** và **Redo** (Ctrl+Z và Ctrl+Y; trên Mac là Cmd+Z và Shift+Cmd+Z; trong menu **Edit** và trên thanh công cụ) chỉ tác
động lên thay đổi của bạn: thay đổi ô, sheet và object theo đúng thứ tự bạn làm, qua các sheet tab của workbook. Thay đổi
của người khác không bao giờ vào lịch sử undo của bạn.

- Undo được gửi dựa trên trạng thái mà thay đổi đó được làm trên đó, và server chuyển nó qua mọi thứ đã xảy ra sau đó.
- Undo không bao giờ xoá hay thay thế thứ người khác đã đụng tới từ đó. Thứ đó được giữ nguyên như họ để: chữ và định dạng
  của ô, merge, rule định dạng có điều kiện, band, object và sheet riêng của chart, các dòng và cột của khối được chèn (kể
  cả ô, định dạng, band, rule, object neo trên chúng và comment), và cả một sheet (đã thêm, xoá, đổi tên hoặc dời).
  - Một sheet, rule, band, merge, kích thước dòng hoặc cột, vùng đóng băng hoặc object cả khối mà người khác đã đổi thì bị
    từ chối: thanh trạng thái nêu tên người đã đổi, không gì bị xoá hay thay thế, và bước đó rời khỏi lịch sử.
  - Ô hoặc dòng chèn mà người khác đã đụng tới được giữ lại, phần còn lại của undo vẫn áp dụng, và thanh trạng thái cho
    biết số ô được giữ và tên người đã đổi: *1 cell was kept because Lan changed them.* (nhiều hơn một thì *2 cells were
    kept because Lan changed them.*).

![Thanh trạng thái sau một lần undo: 1 cell was kept because Lan changed them.](/img/platform/sheets/undo-kept-light.png)

- Khi một thay đổi không undo được nữa (sheet hoặc object nó đổi đã mất, hoặc workbook đã đi quá 5.000 thay đổi kể từ đó),
  nó bị từ chối kèm câu báo vì sao, và bước đó rời khỏi lịch sử; lần Undo kế tiếp làm bước trước đó.
- Undo một sheet bạn đã xoá đưa sheet trở lại, kèm object của nó, trong 24 giờ sau khi xoá. Nó kiểm tra lại rằng bạn vẫn đọc
  được mọi nguồn dữ liệu sheet đọc, và nếu tên sheet đã bị lấy thì sheet trở lại thành *Name (2)*. Undo việc xoá dòng hoặc cột
  đưa lại các dòng và ô của chúng, trừ dòng hoặc ô mà người khác đã đổi từ đó: chúng được giữ nguyên như họ để và được tính
  vào câu báo số ô giữ lại kèm tên người đó.
- Redo đặt lại những gì undo đã lấy đi, theo cùng cách: đó là một thay đổi mới và theo cùng quy tắc.
- Lịch sử giữ 100 bước. Tải lại trang hoặc resync sẽ xoá lịch sử.

## Ai thấy gì {#who-sees-what}

Mọi người thấy workbook theo quyền của chính mình.

- Mọi lần đọc chạy dưới quyền của bạn, nên bộ lọc dòng và mask cột áp dụng cho bạn, không áp dụng theo người đã tạo thay
  đổi. Hai người có thể thấy số khác nhau trong cùng một ô của công thức đọc một bảng kết nối.
- Stream trực tiếp báo cho mọi người rằng có thay đổi chỉ mang điều gì đã đổi, ở đâu và ai: revision của workbook, tác giả,
  id tab trình duyệt của họ, sheet tab, việc chèn và xoá dòng, khối ô bị chuyển, những vùng ô đã đổi, việc bố cục sheet hay
  tài liệu workbook đã đổi, và thời gian chờ tối thiểu giữa hai lần đọc. Nó không bao giờ mang giá trị ô, chữ đã gõ, rule
  hay bộ lọc của bảng, hay định nghĩa của object. Sau sự kiện, trình duyệt của bạn đọc các ô đã đổi theo quyền của chính bạn.
- Vùng bạn chọn hiện với người khác dưới dạng một khoảng ô. Khi vùng chọn nằm trong bảng kết nối hoặc pivot, hoặc trên data
  tab, người khác chỉ thấy bảng, pivot hoặc tab đó, không thấy các ô. Presence cho thấy user id, tên hiển thị (*Unnamed
  user* khi người đang hoạt động không có tên dùng được, *Former user* khi tài khoản đã mất), màu, sheet tab, vùng chọn hoặc
  bảng hay pivot, việc họ đang sửa, và id tab trình duyệt: không bao giờ nội dung ô, không bao giờ địa chỉ email hay một
  phần của địa chỉ email.
- Thay đổi bị bỏ, lý do từ chối và lỗi tính toán chỉ hiện với người đã viết; stream không mang chữ lỗi.
- Comment theo quy tắc riêng; xem [Comment](explore/sheets/working-together.md#comments).
- Quyền của bạn được kiểm tra ở mọi lần đọc và ghi, và stream kiểm tra lại mỗi 30 giây. Khi bạn mất quyền, trang đang mở đóng
  lại và xoá những gì nó đang hiện: ô, chữ đã giữ và người.

## Viewer thấy gì {#viewer}

Viewer (đọc được workbook nhưng không ghi được) cũng mở workbook ở chế độ sửa chung. Họ thấy cùng lưới theo quyền của mình,
chữ cái đầu của mọi người, vùng chọn của họ và chấm trên sheet tab, và bấm được vào một người để tới chỗ của người đó. Chỗ
của họ hiện với người khác là **viewing**; họ không bao giờ chiếm một trong 20 chỗ sửa và không đổi được gì. Không có **Ask to
edit** khi Edit together bật, và trang báo *View only: you can read this workbook but not change it.* Viewer comment được nếu
quyền cho phép (xem [Comment](explore/sheets/working-together.md#comments)). Khi quyền thay đổi, lần kiểm tra stream kế tiếp
áp dụng chúng trong vòng 30 giây.

## Giới hạn {#limits}

| Giới hạn | Giá trị | Khi vượt |
|---|---|---|
| Người được lưu trong một phút | 20 | Thay đổi của người kế tiếp chờ: *20 people are editing. You can read along; editing opens when someone stops.* Trang tự thử lại (chậm nhất mỗi 30 giây) và gửi thay đổi khi có chỗ trống. Chỉ đọc không chiếm chỗ |
| Thay đổi chờ khi offline | 2.000 op | Việc gõ chuyển sang chỉ đọc và chữ đã gõ được liệt kê để copy. Việc gõ lại được khi có một lần ghi gửi được; hàng đợi sau đó trống dần |
| Thay đổi trong một request | 500 op và 100.000 ô | Request bị từ chối và không phần nào trong đó được lưu. Một lần dán hay fill lớn hơn được chia thành nhiều request trong các giới hạn này |
| Ô một câu trả lời báo | 20.000 | Câu trả lời không liệt kê ô mà báo đọc lại; trang đọc lại sheet |
| Thay đổi chờ được phép trễ bao xa | 5.000 thay đổi và 24 giờ | Server từ chối là quá cũ; trang báo *This change is based on an old state of the workbook. Reload and enter it again.* và liệt kê nó để copy |

Khi một thay đổi không tới được server, chữ của nó vẫn ở trên màn hình và trang thử lại (sau 1, 2, 4, 8 và 16 giây, rồi mỗi
30 giây) cùng write id, nên server áp dụng nó nhiều nhất một lần. Sau 5 giây không ghi được, banner báo *Offline. Your changes
will be sent when you reconnect.* Một lần đọc thất bại báo *The sheet could not be refreshed. Trying again.*

![Lưới với banner Offline và giá trị 1500 đang chờ ở B3](/img/platform/sheets/edit-together-offline-light.png)

### Tải lại và đóng tab {#reload-and-close}

Những thay đổi bạn gõ mà server chưa trả lời được giữ trong tab trình duyệt này (session storage của trình duyệt, tối đa
1 MB). Nếu không lưu được hết, trang báo *Some of your changes are only in this tab: they are not kept if this page reloads
or closes, because this browser cannot store them all.*

| Bạn | Chuyện gì xảy ra với thay đổi chưa gửi |
|---|---|
| Tải lại trang | Chúng ở lại trong tab trình duyệt này và được gửi lại cùng write id, miễn là server còn giữ trạng thái chúng được làm trên đó (trễ dưới 5.000 thay đổi và chưa quá 24 giờ). Nếu không, chúng được liệt kê phía trên lưới để copy bằng **Copy all** hoặc **Discard** |
| Đóng tab | Chúng mất đi. Trình duyệt hỏi trước khi bạn rời trang trong lúc còn gì chưa gửi hoặc chưa copy |
| Đăng xuất | Chúng bị xoá |

Khi bạn mất quyền ghi, sheet chuyển sang chỉ đọc và báo *You can no longer edit this workbook. Your last changes are kept
for you to copy.* Những thay đổi chưa tới workbook được liệt kê để bạn copy, trên sheet đang mở và cho các sheet tab khác
của workbook:

![Banner chỉ đọc You can no longer edit this workbook. Your last changes are kept for you to copy., với 1 thay đổi chưa lưu B3: 1500 và hai nút Copy all và Discard](/img/platform/sheets/edit-together-kept-light.png)

Khi thay đổi dựa trên trạng thái quá cũ, hoặc cài đặt đã bị tắt, câu báo nói rõ (*This change is based on an old state of
the workbook. Reload and enter it again.* hoặc *Editing together is off. Reload the page to continue.*) kèm **Reload**, và
những thay đổi chưa tới workbook được liệt kê để copy. Chữ bạn gõ trong lúc đó được thêm vào danh sách và không được gửi đến
khi bạn tải lại trang.

:::note Chưa đo tốc độ
Thời gian để người khác thấy một thay đổi, khi 20 người cùng sửa, chưa được đo. Trang này sẽ ghi lại khi có số đo.
:::

<!-- T17: thay ghi chú trên bằng số đo tốc độ. -->

## Làm mới theo lịch khi mọi người sửa chung {#refresh}

Làm mới theo lịch hoặc **Run now** vẫn chạy khi Edit together bật. Nó chuyển điểm làm mới chung của workbook và không đổi
ô nào người ta đã gõ, không lấy chỗ sửa, không chặn thay đổi của ai. Người bấm chạy đọc dữ liệu mới trên màn hình mình ngay.
Một trang khác đang mở tự mở lại data tab của mình khi nghe chuyển điểm mới, và sheet tab đang mở của trang đó đọc lại dữ
liệu mới một cách lặng lẽ, giữ nguyên chỗ cuộn, vùng chọn, ô soạn thảo đang mở và chữ chưa gửi; nó không mở tab nào khác. Tab
chart giữ nguyên. Xem [Làm mới theo hẹn](explore/sheets/refresh.md).

## Lịch sử phiên bản {#version-history}

Các version hoạt động như [Tự động lưu và phiên bản](explore/sheets/index.md) mô tả, với một khác biệt: khi Edit together bật,
các lần lưu của bất kỳ ai trong 60 giây được gộp chung một version (trước đây chỉ các lần lưu của cùng một người mới gộp).
Version 1 không bao giờ nhận gộp. Version giữ mọi người đã viết trong đó làm tác giả, người tạo thay đổi đầu tiên trước
nhất; `authors` trong API liệt kê họ.

**File → Version history → Restore** ghi tài liệu cũ trở lại thành một version mới có nhãn *Restored from vN*. Server ghi
một lần reset: mọi trang đang mở đọc lại workbook, resync, xoá lịch sử undo của mình, và các thay đổi chưa gửi của nó không
được áp dụng; khi bị từ chối chúng được liệt kê để copy. Ở chế độ sửa chung, lần restore được gửi theo revision trang nghe
được từ stream: khi workbook vừa thay đổi, server trả `409 version_conflict`, trang đọc lại workbook và báo *The workbook
changed a moment ago. Check it and restore again.*, và lần restore không ghi đè gì. Một lần restore được kiểm tra theo giới
hạn workspace và quyền của bạn với các nguồn; nếu không qua, không gì được khôi phục.

## Bật Edit together {#turn-on}

**Edit together** là cài đặt của workspace, mặc định **Off**. Admin workspace có `sheet:manage` mở tại **Manage → Workspace
settings → Egret Sheets**, đặt **Edit together** thành **On** và bấm **Save limits**. Lưu cần `workspace:manage_members`, và
trang gửi `coedit` bằng `"on"` cùng các giới hạn khác tới `PUT /api/v1/ws/{ws}/sheets/settings`.

![Workspace settings → Egret Sheets với dòng Edit together đặt Off](/img/platform/sheets/settings-edit-together-light.png)

Server từ chối **On** khi còn giữ tài liệu workbook ở format 1 (`sheets.doc_schema = 1`): trang hiện thông báo của server
*invalid input: Editing together needs document schema 2 (sheets.doc_schema)* và giữ lựa chọn của bạn. Format mặc định là 2.
Xem [Object trên sheet](explore/sheets/objects.md) và
[Upgrade → Tables, pivots and charts stand on sheets](deploy-operate/upgrade.md#sheets-format-2).

### Thứ tự khi nâng cấp {#upgrade-order}

1. Nâng cấp mọi tiến trình API server trước, trong lúc **Edit together** còn **Off**. Khi nó **Off**, workbook và stream hoạt
   động hoàn toàn như mỗi lúc một người sửa; server cũ trả lời như trước.
2. Đặt **Edit together** thành **On** ở từng workspace khi mọi server đã chạy phiên bản mới.
3. Trang đang mở trong lúc đổi sang **On** nghe chế độ mới ở lần kiểm tra stream kế tiếp (trong vòng 30 giây) và chuyển sang
   chế độ sửa chung mà không cần tải lại trang. Chữ đang chờ trong hàng đợi một người sửa được chuyển cho hàng đợi sửa chung
   cùng write id, trên revision lúc nó được gõ. Khi revision đó quá cũ hoặc không rõ, hoặc chính chữ đó bị từ chối, chữ không
   được gửi mà nằm trong danh sách giữ lại để copy.
4. Muốn tắt lại, đặt **Off**. Trang đang mở trở lại chế độ một người sửa ở lần kiểm tra stream kế tiếp (trong vòng 30 giây),
   khi đó **Ask to edit**, **Take over** và **Done editing** trở lại. Những thay đổi đang chờ trong hàng đợi sửa chung không
   được gửi ở chế độ một người sửa: chúng vào danh sách giữ lại của chế độ một người sửa với **Copy all** và **Discard**, và
   banner báo *Editing together was turned off. Changes that were not saved are listed below.* (chỉ *Editing together was
   turned off.* khi không có gì đang chờ). Lần ghi tới server sau khi đổi bị từ chối với `409 coedit_off`: trang báo
   *Editing together is off. Reload the page to continue.* kèm **Reload** và liệt kê những thay đổi chưa tới workbook để bạn
   copy.

## Đọc thêm

- [Làm việc chung trong workbook](explore/sheets/working-together.md): một người sửa một lúc, mặc định
- [API chỉnh sửa và comment](explore/sheets/collaboration-api.md)
- [Cài đặt và giới hạn](explore/sheets/settings.md)
