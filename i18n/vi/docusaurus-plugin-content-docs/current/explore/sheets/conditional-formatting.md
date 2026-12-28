---
sidebar_position: 4.1
---

# Định dạng có điều kiện và màu xen kẽ

**Định dạng có điều kiện** (conditional formatting) tô màu ô theo giá trị: đơn trễ hạn màu đỏ, doanh số vượt chỉ tiêu màu xanh, hoặc một
thang màu từ số thấp nhất đến số cao nhất. **Màu xen kẽ** (alternating colours) tô luân phiên hai màu cho các dòng của một vùng để dễ dò
theo dòng.

![Sheet Sales với ba quy tắc trong bảng Conditional formatting: E2:E7 is exactly "Late" chữ đỏ đậm, D2:D7 where =$D2\<$C2 is true nền đỏ nhạt, và D2:D7 is greater than 50,000 nền xanh kèm ghi chú Later rules stop here](/img/platform/sheets/sheets-cond-rules-light.png)

![Cùng sheet và bảng quy tắc ở giao diện tối](/img/platform/sheets/sheets-cond-rules-dark.png)

## Thêm quy tắc {#add-a-rule}

Bạn cần quyền sửa workbook.

1. Chọn các ô cần tô màu.
2. Vào **Format → Conditional formatting**. Bảng quy tắc mở ở bên phải.
3. Nhấn **Add rule**. Ô **Cells** có sẵn vùng bạn chọn; gõ nhiều vùng cách nhau bằng dấu phẩy, như `D2:D7, F2:F7`.
4. Chọn **Condition** và điền giá trị.
5. Chọn **Format**: đậm, nghiêng, gạch chân, gạch ngang, màu chữ **Text** và màu nền **Fill**.
6. Nhấn **Save rule**.

![Biểu mẫu New rule: Cells D2:D7, Condition Number is greater than, Value 50000, các nút Format với nền đỏ nhạt, ô Stop here, Cancel và Save rule](/img/platform/sheets/sheets-cond-rule-form-light.png)

**Undo** gỡ quy tắc vừa thêm. Khi có gì chưa đúng trong biểu mẫu, lý do hiện dưới ô đó và chưa có gì thay đổi.

### Điều kiện {#conditions}

| Condition | Khớp với |
|---|---|
| **Number is greater than**, **is at least**, **is less than**, **is at most**, **is equal to**, **is not equal to**, **is between**, **is not between** | Số và ngày, không bao giờ khớp với chữ hay ô trống. *Between* tính cả hai đầu |
| **Text contains**, **does not contain**, **starts with**, **ends with**, **is exactly** | Chữ, không phân biệt hoa thường. `*` và `?` là ký tự bình thường |
| **Is empty**, **Is not empty** | Ô không có hoặc có giá trị. Dấu cách cũng là giá trị |
| **Custom formula** | Các ô mà công thức cho ra `TRUE` hoặc một số khác 0. Chỉ dùng cho ô của sheet |
| **Colour scale** | Mọi số, với màu nằm giữa **First colour** và **Last colour** |

### Thang màu {#colour-scales}

Mỗi đầu của thang là giá trị thấp nhất (**Lowest value**) hoặc cao nhất (**Highest value**), một số (**Number**), một phần trăm quãng giữa hai
đầu (**Percent**), hoặc một **Percentile**. Đánh dấu **Use a middle colour** để thêm màu thứ ba ở giữa.

### Công thức riêng {#custom-formulas}

Viết công thức cho ô đầu tiên của vùng. Với các ô khác, công thức dịch theo như khi sao chép: với vùng `D2:D7`, `=$D2<$C2` so hai ô của
chính từng dòng. Đặt `$` trước chữ cột để tô cả dòng theo một cột, ví dụ `=$E2="Late"` trên `A2:E7`.

Công thức không đọc được bảng (`Orders[Total]`) và không dùng được hàm mà sheet không có. Hãy trỏ nó tới một ô đọc bảng đó.
[Đọc thêm về công thức trong quy tắc](explore/sheets/collaboration-api.md#custom-formulas-in-rules).

## Thứ tự quy tắc {#order}

Quy tắc chạy từ trên xuống, và **quy tắc khớp đầu tiên được dùng**. Hai quy tắc cùng có tác dụng khi chúng đặt những thứ khác nhau: một quy
tắc đặt chữ đậm, quy tắc kia đặt màu nền. Đánh dấu **Stop here** để bỏ qua các quy tắc sau với những ô mà quy tắc này khớp.

Quy tắc mới đứng cuối. Để đổi chỗ, kéo tay nắm của quy tắc hoặc nhấn **Move up**, **Move down**. **Edit rule** để sửa và **Delete rule** để
xoá; **Undo** cạnh dòng *Rule deleted.* đưa đúng quy tắc đó trở lại.

Màu của quy tắc hiện trên màu và font của chính ô, còn định dạng của ô hiện trên màu xen kẽ. Quy tắc đi theo ô khi bạn chèn, xoá hoặc di
chuyển dòng và cột. Sao chép, dán và điền không chép quy tắc.

## Quy tắc cho bảng kết nối {#tables}

Mỗi [bảng trên sheet](explore/sheets/objects.md) có quy tắc riêng. Chọn bảng ở **Rules for**, rồi đánh dấu các cột trong **Columns** thay vì gõ
vùng ô. Màu đi theo dòng khi bạn sắp xếp, lọc hoặc cuộn.

![Bảng Orders với thang màu trắng đến xanh trên cột Total và trạng thái O chữ đậm màu hổ phách; Rules for đang chọn Orders và có hai quy tắc](/img/platform/sheets/sheets-cond-table-light.png)

Bảng không nhận công thức riêng và percentile. Hãy thêm một [cột tính toán](explore/sheets/formulas.md) rồi tô màu cột đó.

Bạn cần quyền đọc nguồn của bảng. Nếu không có, màn hình báo *You do not have access to this table's source, so its rules are not shown.*

## Màu xen kẽ {#alternating-colours}

1. Chọn các ô, gồm cả dòng tiêu đề.
2. Vào **Format → Alternating colours…**.
3. Chọn một trong sáu bộ màu ở **Colours**, hoặc tự đổi **Header**, **First** và **Second**. Mẫu bên phải đổi theo.
4. Bỏ đánh dấu **The first row is a header** nếu vùng không có tiêu đề.
5. Nhấn **Apply**.

![Hộp thoại Alternating colours: Cells A1:E7, sáu bộ màu và bộ xanh dương đang được chọn, dòng đầu là tiêu đề, các màu Header, First, Second và mẫu](/img/platform/sheets/sheets-bands-dialog-light.png)

![Bảng doanh số có tiêu đề xanh dương, các dòng luân phiên trắng và xanh nhạt](/img/platform/sheets/sheets-bands-light.png)

Để đổi hoặc gỡ màu, chọn một ô bất kỳ trong vùng rồi mở lại hộp thoại: lúc này có nút **Remove**. Hai vùng không được chung ô nào; hộp thoại
cho biết những ô nào đã có màu. Màu xen kẽ dành cho ô của sheet: khi đang chọn một bảng, mục này bị mờ.

## Ai thấy màu nào {#who-sees-what}

:::warning Ai mở được workbook cũng đọc được quy tắc
Kể cả số, chữ và công thức trong đó. Đừng gõ một con số mật vào quy tắc.
:::

**Hai người có thể thấy màu khác nhau.** Màu được tính từ những giá trị mỗi người được xem, nên bộ lọc dòng làm thay đổi hai đầu của thang
màu. Quy tắc không chạy được với bạn thì không tô gì và cho biết lý do ngay dưới tên; giá trị không bị ảnh hưởng:

| Màn hình báo | Ý nghĩa |
|---|---|
| *Not shown: it reads a column that is masked for you.* | Màu sẽ để lộ một giá trị bạn không được xem |
| *Not shown: a source it reads is not available to you now.* | Bạn không được đọc nguồn, hoặc nguồn không trả lời |
| *Not shown: this rule takes too long to calculate here.* | Công thức đọc quá nhiều. Hãy cho nó vùng nhỏ hơn |
| *Not shown: its formula could not be calculated.* | Công thức báo lỗi ở mọi ô |

Người chỉ được đọc workbook, và mọi người trên điện thoại, mở và đọc được các quy tắc nhưng không sửa được.

![Quy tắc trên điện thoại: bảng quy tắc nằm ở nửa dưới màn hình và báo Open this workbook on a wider screen to do this](/img/platform/sheets/sheets-cond-rules-390.png)

## File Excel {#excel-files}

File Excel của sheet giữ các quy tắc, và màu xen kẽ dưới dạng màu nền. Import giữ những quy tắc Egret có. Xem
[Quy tắc trong file Excel](explore/sheets/import-export.md#rules-in-an-excel-file).

## Giới hạn {#limits}

| Giới hạn | Giá trị |
|---|---|
| Số quy tắc trên một sheet, và trên mỗi bảng | 100 |
| Số quy tắc công thức riêng trên một sheet | 10 |
| Số vùng hoặc cột trong một quy tắc | 20 |
| Độ dài chữ hoặc công thức | 255 ký tự |
| Số vùng có màu xen kẽ trên một sheet | 20 |

## Đọc thêm {#further-reading}

- [Sheet tab](explore/sheets/sheet-tabs.md)
- [Đối tượng trên sheet](explore/sheets/objects.md)
- [Import và export](explore/sheets/import-export.md)
- [Quy tắc trong API](explore/sheets/collaboration-api.md#conditional-formatting)
