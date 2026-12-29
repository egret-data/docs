---
sidebar_position: 4.3
---

# Bảng, pivot và chart trên sheet {#tables-and-pivots-on-a-sheet}

Một sheet tab có thể chứa **bảng kết nối**, **pivot** và **chart** bên cạnh các ô bạn gõ. Bảng kết nối hiện dữ liệu trực tiếp của nguồn trong
một khung trên sheet: bạn ghi chú và viết công thức ngay cạnh nó, di chuyển nó, hoặc copy các dòng của nó thành ô.

Để đặt bảng lên sheet, sắp xếp, lọc hoặc đổi cài đặt của bảng, xem [Đối tượng trên sheet](explore/sheets/objects.md). Trang đó cũng nói
cách thêm và sửa pivot, và điều gì xảy ra với [workbook có từ trước bản này](explore/sheets/objects.md#turn-on).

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

## Chart trên sheet {#charts}

Chart nổi trên các ô, ngay cạnh những con số nó thể hiện. Nó không xoá ô nào bên dưới: dời chart đi là thấy lại các ô.

**Thêm chart.** Chọn một bảng, một ô của pivot, hoặc một vùng ít nhất hai ô có dòng đầu là tên cột. Chọn **Insert → Chart**. Chart
hiện cạnh vùng chọn và trình sửa mở sẵn. Trên sheet do một bảng phủ kín, chart được đặt lên một sheet mới.

Chart đọc các ô bạn gõ bắt đầu với cột chữ hoặc ngày đầu tiên làm X-axis và tổng của cột số đầu tiên làm Y-axis. Các nhóm giữ
đúng thứ tự của ô (*January, February, March*). Chart đọc ô được lưu trước bản này có thể
vẫn xếp theo tên trên dashboard cho tới khi bạn sửa nó.

![Chart Open orders by region bên cạnh bảng Orders mà nó đọc, cùng trình sửa: Title, Source, Chart type, X-axis và Y-axis](/img/platform/sheets/sheets-connected-chart-light.png)

- **Sửa:** nhấp đúp vào chart, nhấn Enter khi chart đang được chọn, hoặc chọn **Edit chart** trong menu của nó (**⋮**). Mỗi thay đổi
  hiện ngay và được lưu khi bạn ngừng tay; Ctrl+Z hoàn tác. Chọn một ô thì trình sửa đóng lại.
- **Tìm chart:** gõ tên chart vào **Name box**, hoặc chọn dưới mục **Charts** trong danh sách cạnh ô đó. Sheet cuộn tới chart và chọn sẵn
  nó, dù chart nằm ở sheet nào trong workbook.
- **Đổi nguồn:** chart giữ các trường mà nguồn mới cũng có. Trình sửa nêu tên những trường đã bỏ.
- **Di chuyển và đổi kích thước:** kéo chart để dời từng ô. Kéo một cạnh hoặc một góc để đổi kích thước. Khi bạn chèn, xoá hay đổi
  kích thước dòng, cột bên dưới, vị trí và kích thước của chart đổi theo.
- **Khác:** menu của chart có **Bring to front**, **Send to back**, **Show data**, **Duplicate**, **Delete** và, với `dashboard:manage`, **Save to dashboard**.
- **Số mới:** chart đọc các ô được vẽ lại nửa giây sau lần sửa cuối trong vùng của nó. **Data → Refresh** vẽ lại các chart của những
  bảng trên sheet. Khi người khác sửa các ô đó, chart trên màn hình của bạn đổi theo, kể cả khi sheet của họ không mở.

Bạn cần quyền sửa workbook để thêm hoặc sửa chart. Trên màn hình cỡ điện thoại, không chart nào rộng hơn màn hình, chạm vào
chart thì nó mở ra toàn màn hình, và **Edit chart** trong menu mở trình sửa ở phía dưới. Mỗi người thấy chart với bộ lọc dòng và mask của
riêng mình. Nếu bạn không được đọc nguồn, chart nói rõ và không hiện số cũ. Một sheet chứa tối đa 50 bảng, pivot và chart cộng lại, và một
chart đọc tối đa 10,000 ô.

### Dùng chart bằng bàn phím {#chart-keyboard}

Gõ tên chart vào **Name box** để chọn nó. Sau đó:

| Phím khi chart đang được chọn | Tác dụng |
|---|---|
| Các phím mũi tên | Dời một ô |
| Shift+mũi tên | Đổi kích thước tới đường kẻ dòng hoặc cột kế tiếp |
| Tab / Shift+Tab | Chart sau / trước; sau chart cuối thì về lại các ô |
| Enter | Mở trình sửa |
| Esc | Về ô nằm dưới góc của chart |
| Ctrl+D (⌘D trên macOS) | Nhân bản |
| Delete | Xoá |
| Shift+F10 hoặc phím menu ngữ cảnh | Mở menu |

Bạn có thể giữ phím mũi tên: chart được lưu một lần khi bạn thả phím, và một lần Ctrl+Z hoàn tác cả quãng dời. Trình đọc màn hình đọc tên,
loại, ô và thứ tự của chart, rồi đọc vị trí mới sau mỗi lần dời.

### Xem số liệu của chart {#show-data}

Chọn **Show data** trong menu của chart. Các dòng dùng để vẽ chart mở ra thành bảng, tối đa 1,000 dòng đầu. Đó là các dòng của bạn: bộ lọc
dòng và mask của bạn vẫn áp dụng, và cột bị mask được ghi rõ. Bạn không cần quyền sửa.

![Số liệu của chart Open orders by region: bảng có các cột region và Sum of total](/img/platform/sheets/sheets-chart-data-light.png)

### Cho chart một sheet riêng {#own-sheet}

Chọn **Move to own sheet** trong menu của chart (**⋮**). Chart chuyển sang một sheet mới mang tên nó, phủ kín vùng làm việc và co giãn
theo cửa sổ. Ctrl+Z hoàn tác.

![Chart Open orders by region trên sheet riêng, menu đang mở: Edit chart, Move back to Plan, Show data, Save to dashboard, Delete](/img/platform/sheets/sheets-chart-own-sheet-light.png)

Để đưa chart về, chọn **Move back to** *(tên sheet)*. Chart trở lại ô và kích thước cũ, và sheet riêng của nó bị xoá. Nếu sheet cũ đã
bị xoá hoặc đã đầy, Egret hỏi bạn chọn sheet nào và đặt chart tại B2.

### Chart trên dashboard {#dashboards}

[Ô trên dashboard](explore/dashboards/cards.md#sheet-chart-cards) đi theo chart dù nó nằm ở sheet nào trong workbook. **Open in Sheets** trên
ô đó mở đúng sheet có chart và chọn sẵn chart.

Trước khi bạn xoá một chart đang có trên dashboard, hoặc xoá sheet hay bảng mà nó cần, Egret nêu tên các dashboard: *Revenue is on 2
dashboards: Sales weekly and Board pack*. Chỉ những dashboard bạn mở được mới được nêu tên. Chart không nằm trên dashboard nào thì bị xoá
ngay; Ctrl+Z đưa nó trở lại.

## Đọc thêm {#further-reading}

- [Sheet tab](explore/sheets/sheet-tabs.md)
- [Comment trên dòng của bảng](explore/sheets/working-together.md#row-comments)
- [Đối tượng trên sheet, cho API client](explore/sheets/collaboration-api.md#sheet-objects)
