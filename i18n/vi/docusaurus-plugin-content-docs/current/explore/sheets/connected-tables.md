---
sidebar_position: 4.3
---

# Bảng và pivot trên sheet {#tables-and-pivots-on-a-sheet}

Một sheet tab có thể chứa **bảng kết nối** và **pivot** bên cạnh các ô bạn gõ. Bảng kết nối hiện dữ liệu trực tiếp của nguồn trong
một khung trên sheet: bạn ghi chú và viết công thức ngay cạnh nó, di chuyển nó, hoặc copy các dòng của nó thành ô.

:::info Cần `doc_schema` là 2
Mọi thứ trên trang này, trừ chỗ ghi khác, cần server đặt [`doc_schema`](reference/configuration-keys.md#sheets) là `2`; mặc định
là `1`. Hãy đọc [`2` thay đổi những gì](explore/sheets/objects.md#turn-on) trước khi bật. Để đặt bảng lên sheet, sắp xếp, lọc hoặc đổi
cài đặt của bảng, xem [Đối tượng trên sheet](explore/sheets/objects.md). Trang đó cũng nói cách thêm và sửa pivot.
[Comment trên dòng](explore/sheets/working-together.md#row-comments) dùng được cả với `1`, trên data tab.
:::

## Đọc một bảng {#read}

Dòng đầu của bảng ghi tên bảng, nguồn và số dòng. Sau đó là tên cột, rồi đến dữ liệu.

![Sheet có bảng Orders từ ô A3: dòng ghi tên, nguồn và 48,210 rows, tên cột và tám dòng dữ liệu, bên cạnh là ghi chú tự nhập](/img/platform/sheets/sheets-table-on-sheet-light.png)

- **Cuộn:** lăn chuột trên bảng thì cuộn các dòng của bảng. Ở dòng đầu hoặc dòng cuối thì cuộn sheet.
- **Chỉ đọc:** gõ chữ, Delete và dán không đổi gì trong bảng; thanh công thức báo *Table cells are read-only.*
- **Thanh công cụ và menu:** khi một bảng đang được chọn, các lệnh định dạng và clipboard bị tắt. Bấm vào một ô để dùng chúng.
- **Dữ liệu của riêng bạn:** bạn thấy các dòng và cột đã mask theo quyền của mình. Nếu bạn không được đọc nguồn, bảng nêu tên nguồn,
  kèm liên kết **Access requests**; phần còn lại của sheet vẫn dùng được.

:::note
Bảng bắt đầu trong các cột đóng băng và kéo dài ra ngoài sẽ không còn thẳng hàng với chữ cái cột sau khi bạn cuộn ngang sheet.
:::

## Di chuyển bằng bàn phím {#keyboard}

Phím mũi tên đi từ các ô vào bảng rồi ra ở phía bên kia, nên bạn đi khắp sheet mà không cần chuột.

| Phím trong bảng | Tác dụng |
|---|---|
| Phím mũi tên | Sang ô kế bên. Ở dòng đầu và các cột ngoài cùng thì ra khỏi bảng; ở dòng cuối đang hiện, ↓ cuộn tiếp |
| Enter / Shift+Enter | Xuống / lên một dòng |
| Tab / Shift+Tab | Ra khỏi bảng về bên phải / bên trái |
| Esc | Ra ô ngay dưới bảng |
| Ctrl+↓ / Ctrl+↑ (⌘ trên macOS) | Nhảy tới mép dữ liệu trong cột này. Chỉ với nguồn Trino |
| Ctrl+C (⌘+C) | Copy các ô đang chọn |
| Shift+F10 hoặc phím menu ngữ cảnh | Mở menu của dòng |

Trong các ô của sheet, vùng bạn kéo chọn và cú nhảy Ctrl+mũi tên dừng lại trước bảng.

## Dùng bảng trong công thức {#formula}

Khi đang gõ công thức trên cùng sheet, hãy bấm vào tên một cột của bảng. Egret viết tham chiếu giúp bạn, ví dụ `Orders[total]`.
Tham chiếu này là cả cột, không chỉ các dòng đang hiện.

![Công thức =SUM(Orders[total] đang gõ ở F4 sau khi bấm vào tên cột total của bảng Orders](/img/platform/sheets/sheets-connected-formula-light.png)

Xem [Công thức](explore/sheets/formulas.md) để biết bạn làm được gì với tham chiếu như vậy.

## Copy {#copy}

Chọn các ô trong bảng rồi nhấn Ctrl+C (⌘+C). Mỗi lần copy được tối đa 100,000 ô. Muốn nhiều dòng hơn, hoặc muốn giữ liên kết với
bảng, hãy dùng [Extract to cells](#extract).

Vùng ô của sheet nằm vắt qua một bảng được copy mà không có bảng, và Egret báo: *Table "Orders" was not copied. Select inside it to
copy its rows.*

## Sửa ô gần bảng {#near}

Lần sửa nào ghi xuống dưới bảng đều bị từ chối và không có gì thay đổi: *That would overlap the table "Orders" (A3:D12). Move the
table or pick another place.* Điều này đúng với dán, fill và chuyển ô, và với việc chèn hoặc xoá dòng, cột đi qua bảng. Chữ bạn đã
gõ được giữ trong danh sách phía trên lưới; xem [Thay đổi chưa lưu](explore/sheets/working-together.md#unsaved-changes). Các lần sửa
sau vẫn được lưu bình thường.

Chèn dòng phía trên bảng, hoặc cột bên trái bảng, thì bảng dời theo.

## Di chuyển hoặc đổi kích thước bảng {#move}

Bạn cần quyền sửa workbook. Bảng vẫn giữ đủ dòng và cột; kích thước chỉ là phần sheet hiện cùng lúc.

- **Kéo** dòng đầu của bảng để di chuyển. Khung xanh cho biết ô đầu tiên và kích thước sẽ có, tính theo dòng và cột. Esc để huỷ.
- **Kéo** cạnh phải, cạnh dưới hoặc góc bảng để đổi kích thước.
- **Không cần kéo:** chọn **Move or resize…** trong menu của bảng (**⋮**), hoặc **Data → Move or resize table…**. Nhập
  **First cell**, **Rows shown** và **Columns shown**.

![Bảng Orders khi đang được kéo: khung xanh từ C6, ghi C6 · 8 × 4](/img/platform/sheets/sheets-connected-move-light.png)

Nếu có thứ gì vướng, bảng ở nguyên chỗ cũ và Egret cho biết đó là gì. Ctrl+Z đưa bảng vừa di chuyển về chỗ cũ.

## Copy bảng thành ô {#extract}

**Extract** biến các dòng của bảng thành ô bình thường mà bạn sửa được.

:::warning Ai mở workbook cũng thấy giá trị đã copy
Các dòng được đọc dưới danh tính của bạn, với bộ lọc dòng của bạn. Khi đã thành ô, người khác thấy chúng mà không qua bộ lọc của họ,
kể cả khi họ không mở được bảng. Undo xoá các ô, nhưng lịch sử phiên bản vẫn giữ giá trị.
:::

Bạn cần quyền sửa workbook, `sheet:export` và quyền đọc bảng. Bảng phải thuộc một kết nối Trino, và workspace phải cho phép
([`paste_from_data`](explore/sheets/settings.md)). Các hộp thoại này không mở trên điện thoại.

1. Mở menu của bảng (**⋮**) và chọn **Extract to cells…**, hoặc dùng menu **Data**.
2. Nhập **First cell**. Các ô từ đó phải trống.
3. Chọn **Keep a link so I can update it** nếu sau này bạn muốn đọc lại bảng.
4. Kiểm tra số dòng và số cột. Cột bị mask với bạn được bỏ ra. Nếu Egret không biết một cột có bị mask hay không, hãy đánh dấu ô để
   đưa cột đó vào.
5. Nhấn **Extract**.

![Hộp thoại Extract Orders to cells: First cell là F3, tên cột ở dòng đầu, 4,821 dòng và 4 cột, và ô đánh dấu cho các cột Egret không biết chắc](/img/platform/sheets/sheets-connected-extract-light.png)

Mỗi lần extract được tối đa 100,000 ô, tính cả tên cột.

**Update.** Chọn một ô trong khối bạn đã extract có liên kết rồi chọn **Data → Update extract…**. Cả khối được đọc lại: những gì bạn
sửa trong khối bị thay thế. Khối giữ nguyên các cột và vị trí của chúng. Cột nay bị mask với bạn, hoặc bảng không còn, sẽ để trống;
cột mới không được thêm vào.

**Explode.** **Explode table…** đặt các dòng vào đúng chỗ của bảng và bỏ bảng đi. Dữ liệu không refresh nữa. Hộp thoại liệt kê
những gì đang dùng bảng và sẽ ngừng hoạt động.

## Pivot trong ô {#pivots}

Pivot trên sheet hiện kết quả thành các ô. Công thức đọc được chúng như mọi ô khác.

![Pivot từ ô A3 với vùng ở hàng, trạng thái đơn ở cột và các tổng; thanh công thức ghi Pivot table (read-only), và công thức ở G4 tính tỷ trọng của North](/img/platform/sheets/sheets-connected-pivot-light.png)

- **Chỉ đọc:** thanh công thức ghi *Pivot table (read-only)*. Gõ vào pivot không đổi gì.
- **Kết quả của riêng bạn:** pivot được tính với bộ lọc dòng và mask của bạn, nên người khác có thể thấy số khác và kích thước khác.
- **Nhóm:** bấm mũi tên trước nhãn dòng để đóng hoặc mở nhóm. Việc này được lưu cho mọi người, nên bạn cần quyền sửa workbook.
- **Khi đang tính:** pivot ghi *Calculating…*, và công thức đọc nó hiện `#N/A`.
- **Khi không hiện được:** pivot nói lý do tại ô đầu tiên, ví dụ có ô đã có dữ liệu nằm chắn. Hãy xoá hoặc chuyển các ô đó, hoặc nhấn
  **Calculate again**.

Để thêm pivot, đổi trường hoặc mở các dòng tạo nên một giá trị, xem [Đặt pivot lên sheet](explore/sheets/objects.md#pivots). Cách tính kết quả và các giới hạn nằm ở
[Kết quả pivot trong ô](explore/sheets/collaboration-api.md#pivot-cells). Với pivot có tab riêng, xem [Pivot](explore/sheets/pivots.md).

## Những gì bản này chưa hiện {#not-shown}

Chart trên sheet vẫn được giữ trong workbook nhưng chưa được vẽ.

## Đọc thêm {#further-reading}

- [Sheet tab](explore/sheets/sheet-tabs.md)
- [Comment trên dòng của bảng](explore/sheets/working-together.md#row-comments)
- [Đối tượng trên sheet, cho API client](explore/sheets/collaboration-api.md#sheet-objects)
