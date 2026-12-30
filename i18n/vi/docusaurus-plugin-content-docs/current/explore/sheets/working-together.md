---
sidebar_position: 4.5
---

# Làm việc chung trong workbook {#work-together-in-a-workbook}

Nhiều người có thể mở cùng một workbook. Mỗi lúc một người sửa; những người khác theo dõi thay đổi trực tiếp và có thể xin đến
lượt. Trang này nói về ai đang sửa, cách chuyển quyền sửa, điều gì xảy ra với những chỉnh sửa chưa lưu được, và về comment và
mention.

:::note
**Edit together** mặc định tắt, nên workbook được sửa như trang này: mỗi lúc một người. Khi admin workspace bật **Edit
together**, tối đa 20 người sửa cùng nhau và không cần chuyển quyền sửa; xem
[Edit together](explore/sheets/edit-together.md).
:::

## Ai đang sửa {#who-is-editing}

Bạn không cần giữ chỗ trước. Khi chưa ai sửa, bạn cứ sửa: chỉnh sửa đầu tiên trao quyền sửa cho bạn, và dòng dưới thanh công cụ
báo **You are editing**.

![Workbook Budget 2027 với dòng You are editing và nút Done editing dưới thanh công cụ](/img/platform/sheets/sheets-edit-bar-you-light.png)

Quyền sửa áp dụng cho cả workbook: ô, định dạng, tab, tên và cài đặt. Dòng này cho biết ai đang giữ:

| Dòng báo | Ý nghĩa |
|---|---|
| Không có gì | Chưa ai sửa. Chỉnh sửa đầu tiên trao quyền sửa cho bạn |
| **You are editing** | Bạn đang giữ quyền sửa. **Done editing** lưu thay đổi của bạn và để người khác sửa |
| *Tên* **is editing** | Người khác đang giữ quyền sửa. Thanh công cụ và các menu bị mờ với bạn |
| **You are editing in another tab** | Bạn mở workbook hai lần. **Edit here** chuyển quyền sửa sang tab này |

Xem không phải là sửa. Bạn mở tab bất kỳ, cuộn, hoặc nhảy tới một ô hay một bảng bằng name box: bạn không nhận quyền sửa và cũng không
lấy quyền của ai. Mỗi người có tab đang mở của riêng mình. Khi bạn quay lại bằng cùng trình duyệt, workbook mở ở tab bạn xem gần nhất.

Bạn giữ quyền sửa trong lúc làm việc. Quyền này kết thúc khi bạn nhấn **Done editing**, đóng workbook, chuyển cho người khác, hoặc
không làm gì trong 10 phút và mọi thứ đã lưu. Nếu trình duyệt hoặc máy của bạn dừng đột ngột, người khác sửa được sau khoảng một
phút.

Nếu bạn gõ vào ô trong lúc người khác đang sửa, chữ vẫn nằm trong ô soạn thảo và chưa được lưu. Nhấn Esc để bỏ, hoặc để nguyên và
xin quyền sửa.

## Xin và chuyển quyền sửa {#hand-over}

### Xin quyền sửa {#ask-to-edit}

1. Nhấn **Ask to edit** cạnh tên người đang sửa.
2. Dòng này báo **Waiting for** *tên* **to answer**. **Cancel** rút lại yêu cầu.
3. Khi họ đồng ý, màn hình của bạn tải các thay đổi mới nhất của họ và báo **You are editing**.

![Linh Tran is editing, với nút Ask to edit; các nút trên thanh công cụ bị mờ](/img/platform/sheets/sheets-ask-to-edit-light.png)

Nếu sau một phút họ chưa trả lời và đã 5 phút không thay đổi gì, quyền sửa chuyển sang bạn mà không cần trả lời.

### Trả lời yêu cầu {#answer-a-request}

Khi có người xin, một dòng mang tên họ hiện dưới **You are editing**:

- **Give control** lưu thay đổi của bạn, kể cả chữ trong ô đang mở, rồi chuyển workbook cho họ. Bạn vẫn đọc tiếp được và có thể xin
  lại.
- **Keep editing** từ chối yêu cầu. Họ có thể xin lại.

![Minh Pham asks to edit, với hai nút Give control và Keep editing](/img/platform/sheets/sheets-edit-request-light.png)

### Lấy quyền sửa {#take-over}

Người tạo workbook và người có `sheet:manage` thấy **Take over** thay cho **Ask to edit**, nếu họ sửa được workbook. Sau khi bạn
xác nhận, người đang sửa có tối đa 10 giây để lưu; sau đó bạn giữ quyền sửa.

![Hộp thoại Take over from Minh Pham?, báo rằng họ có vài giây để lưu, với Cancel và Take over](/img/platform/sheets/sheets-take-over-light.png)

Nếu có người lấy quyền sửa của bạn, Egret lưu những gì lưu được. Phần chưa gửi được nằm trong
[Thay đổi chưa lưu](#unsaved-changes).

## Theo dõi thay đổi trực tiếp {#live}

Khi người khác sửa một sheet tab, thay đổi của họ hiện trên màn hình của bạn khoảng một giây sau khi được lưu. Bạn không cần tải
lại trang, và vị trí cuộn giữ nguyên.

- Bạn thấy dữ liệu của chính mình. Mỗi thay đổi được đọc lại với quyền của bạn, nên row filter và mask cột vẫn áp dụng.
- Khi dòng, cột hoặc tab được thêm, di chuyển hay xoá, hoặc một bảng kết nối được sắp xếp hay lọc, màn hình của bạn mở lại tab và giữ nguyên chỗ bạn đang xem.
- Nếu người đang sửa xoá đúng tab bạn đang đọc, tab kế tiếp được mở.
- Nếu kết nối trực tiếp bị ngắt, nó tự kết nối lại.

## Thay đổi chưa lưu {#unsaved-changes}

Có lúc chỉnh sửa không tới được server, ví dụ khi mất mạng hoặc có người lấy quyền sửa lúc bạn đang offline. Egret giữ chúng
trong tab trình duyệt và liệt kê phía trên lưới khi bạn quay lại sheet tab đó:

![Unsaved changes: Budget!C4: 900 (now: 800) và Budget!D4: 990 (now: 950), với Reapply, Copy all và Discard](/img/platform/sheets/sheets-unsaved-list-light.png)

Mỗi dòng có địa chỉ ô, nội dung bạn đã gõ và, sau chữ **now:**, giá trị ô đang có.

| Nút | Tác dụng |
|---|---|
| **Reapply** | Nhập lại các thay đổi trong danh sách. Chúng thay giá trị ô đang có |
| **Copy all** | Copy cả danh sách thành văn bản, mỗi ô một dòng |
| **Discard** | Hỏi lại trước, rồi bỏ hẳn danh sách |

**Reapply** không hiện khi có thể ghi nhầm chỗ, và danh sách nói rõ lý do: dòng, cột hoặc tab đã thay đổi từ lúc bạn gõ, công thức
nhắc tới một tab không còn, một lần di chuyển hoặc chèn có thể đã được lưu, hoặc người khác đang sửa. Khi đó hãy dùng **Copy all**
và nhập lại.

:::warning
Danh sách thuộc về một tab trình duyệt. Tải lại trang thì vẫn còn. Danh sách mất khi bạn đóng tab hoặc đăng xuất, và không được giữ
khi lớn hơn 1 MB.
:::

## Comment {#comments}

Comment nằm trên một ô hoặc một dòng của sheet tab, hoặc trên một [dòng của bảng](#row-comments). Bạn comment được mà không cần quyền điều khiển, kể cả khi người khác đang sửa.
Bạn cần `sheet:comment` hoặc quyền sửa workbook.

Nút **Comments** ở cuối hàng tên workbook mở panel và cho biết số thread đang mở. Một tam giác nhỏ ở góc ô hoặc góc số dòng đánh dấu
chỗ có comment.

![Panel Comments cạnh lưới: ô nhập comment mới cho Budget!C5, và một thread đang mở trong đó Linh Tran nhắc Minh Pham và được trả lời; góc ô C5 có hình tam giác](/img/platform/sheets/sheets-comments-light.png)

### Viết comment {#write-a-comment}

1. Chọn một ô rồi nhấn Ctrl+Alt+M (⌘⌥M trên Mac), hoặc nhấp chuột phải vào ô hay số dòng và chọn **Add comment**.
2. Gõ nội dung. Dòng **On** *địa chỉ* cho biết comment sẽ nằm ở đâu.
3. Muốn nhắc ai, gõ `@` rồi chọn tên. Danh sách chỉ có những người mở được workbook.
4. Nhấn **Comment** hoặc Ctrl+Enter.

Ai mở được workbook cũng đọc được comment.

### Trả lời và kết thúc thread {#threads}

| Việc | Cách làm | Ai làm được |
|---|---|---|
| Trả lời | Gõ bên dưới thread rồi nhấn **Reply** | Ai được comment |
| Kết thúc thread | Nhấn **Resolve**. Thread sang **Resolved** và tam giác mất đi; **Reopen** mở lại | Người mở thread, ai sửa được workbook, và người tạo workbook |
| Sửa comment | Nhấn **Edit** bên dưới comment | Tác giả |
| Xoá comment | Nhấn **Delete** bên dưới comment rồi xác nhận | Tác giả, người tạo workbook, và ai có `sheet:manage` |

Nhấn địa chỉ phía trên thread để tới ô đó.

### Khi ô di chuyển hoặc không còn {#comments-follow-cells}

Comment đi theo ô của nó. Khi có người chèn, xoá hay di chuyển dòng, cột hoặc ô, tam giác và địa chỉ cũng chuyển theo, với mọi người.

Khi chính ô đó không còn, comment vẫn được giữ. Thread sang **Detached**, không còn tam giác, và nói rõ chuyện gì đã xảy ra:

| Thread ghi | Chuyện đã xảy ra |
|---|---|
| **Cell deleted (was B4)**, **Row deleted (was row 4)** | Dòng hoặc cột đã bị xoá |
| **Cell overwritten (was B4)** | Ô khác đã được chuyển đè lên |
| **Tab deleted (was B4)** | Sheet tab đã bị xoá |
| **Not in this version (was B4)** | Một phiên bản cũ không có chỗ đó đã được khôi phục |

Bạn vẫn trả lời và resolve được thread đã detached. Undo thay đổi về dòng, cột hoặc ô sẽ đưa comment về lại ô của nó.

![Danh sách Detached trong panel Comments: một thread ghi Cell deleted (was C4), với các nút Resolve, Edit, Delete và Reply](/img/platform/sheets/sheets-comment-detached-light.png)

## Comment trên dòng của bảng {#row-comments}

Bạn comment được trên một dòng của [bảng kết nối](explore/sheets/connected-tables.md), kể cả khi bảng phủ kín sheet. Comment đi theo dòng của nó khi sắp xếp, lọc và refresh.

![Comment trên dòng có order_id 1003 của bảng Orders: dòng có hình tam giác, và panel Comments hiện Rows of Orders, row key và thread](/img/platform/sheets/sheets-connected-row-comment-light.png)

1. Nhấp chuột phải vào một ô của dòng và chọn **Comment on this row**, hoặc chọn ô rồi nhấn Ctrl+Alt+M (⌘⌥M trên Mac).
2. Lần đầu, một người sửa được workbook chọn **row key**: một đến bốn cột mà gộp lại chỉ đúng một dòng, ví dụ `order_id`. Nhấn
   **Save row key**.
3. Gõ nội dung rồi nhấn **Comment**.

**Change row key** trong panel đặt khoá khác. Khoá mới chỉ dùng cho comment mới; comment cũ giữ khoá lúc được viết.

:::warning Khoá phải là duy nhất trong cả bảng
Egret chỉ kiểm tra các dòng bạn thấy. Nếu hai dòng trong cả bảng trùng khoá, người thấy dòng kia có thể đọc được comment.
:::

- Chỉ người thấy dòng mới đọc được comment của dòng đó. Nếu bộ lọc dòng ẩn nó với bạn, hoặc dòng bị xoá, bạn không thấy comment.
- Cột khoá phải chứa số nguyên, chữ, ngày hoặc UUID, và không bị mask với bạn.
- Nếu một cột khoá bị mask với bạn, bạn không đọc và không viết được comment trên các dòng của bảng đó.
- Dòng có giá trị khoá trống không nhận comment.
- Nguồn phải thuộc Trino.

Trên sheet có bảng, **Rows of** *tên bảng* và **Cells** ở đầu panel chuyển giữa hai loại comment. Quy tắc đầy đủ có ở
[trang API](explore/sheets/collaboration-api.md#comments-on-table-rows).

## Mention {#mentions}

Comment có thể nhắc tên người khác. Khi có người nhắc bạn, nút **Mentions** kèm số mention chưa đọc hiện ở trang **Sheets**. Danh
sách cho biết ai nhắc bạn và trong workbook nào. Nhấn một mục để mở workbook tại đúng comment đó; mention cũng được đánh dấu là đã đọc.

![Danh sách Mentions ở trang Sheets với một mục chưa đọc: Linh Tran mentioned you in Budget 2027](/img/platform/sheets/sheets-mentions-light.png)

Bạn cũng có thể nhận mail; xem [Mail mention](explore/sheets/collaboration-api.md#mention-mail).

## Người chỉ xem làm được gì {#view-only}

Workbook bạn đọc được nhưng không sửa được sẽ ghi **View only**. Bạn có thể:

- thấy ai đang sửa và theo dõi thay đổi của họ trực tiếp;
- đọc comment và mở các mention của mình;
- viết và trả lời comment, nếu bạn có `sheet:comment` (viewer có sẵn quyền này);
- chọn, copy, zoom và chuyển tab.

Bạn không thấy **Ask to edit** hay **Take over**. Muốn sửa, hãy xin người sở hữu cấp quyền sửa; xem
[Quyền](explore/sheets/index.md#permissions).

![Workbook chỉ xem: Minh Pham is editing, không có nút, phía trên dòng View only: you can read this workbook but not change it.](/img/platform/sheets/sheets-edit-bar-viewer-light.png)

## Đọc thêm {#further-reading}

- [API chỉnh sửa và comment](explore/sheets/collaboration-api.md)
- [Sheet tab](explore/sheets/sheet-tabs.md)
