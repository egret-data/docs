---
sidebar_position: 10
---

# API chỉnh sửa và comment {#editing-and-comments-api}

Script và ứng dụng gọi API có thể giữ quyền sửa một workbook trong lúc làm việc, theo dõi thay đổi trực tiếp, đọc và viết
comment.

Màn hình workbook dùng chính các endpoint này; trang [Làm việc chung trong workbook](explore/sheets/working-together.md) cho biết
người dùng thấy gì ở đó.

Mọi đường dẫn bên dưới bắt đầu bằng `/api/v1/ws/{ws}/sheets`. Lời gọi làm thay đổi dữ liệu cần header `X-Egret-CSRF`. Toàn bộ
trường và mã trả về nằm ở trang [Egret Sheets API](reference/rest-api/sheets.md).

## Mỗi lúc một người sửa {#edit-lease}

**Edit lease** giữ quyền sửa workbook cho một client. Lease không bắt buộc: khi không ai giữ lease, việc ghi vẫn như trước, chỉ
cần `If-Match` và không thêm header nào.

1. Tự tạo một UUID cho client của bạn và dùng nó trong suốt lúc làm việc.
2. Gọi `POST /{id}/edit/start` với `{"client": "<uuid>"}`. Kết quả có `lease_id` của bạn. Hãy giữ kín: không ai khác thấy giá trị này.
3. Gửi `X-Egret-Sheet-Lease: <lease_id>` trong mọi lần ghi.
4. Gọi `POST /{id}/edit/renew` với `client` và `lease_id` mỗi 15 giây. Lease hết hạn sau 60 giây kể từ lần gia hạn hoặc lần
   ghi được chấp nhận gần nhất.
5. Gọi `POST /{id}/edit/release` khi làm xong.

Các lần ghi sau có kiểm tra lease: lưu workbook (`PUT /{id}`), sửa ô (`/tabs/{tab}/cells`), khôi phục một version và commit một
lần import. Comment, export, refresh, dời thư mục và chuyển vào thùng rác thì không.

| Lần ghi của bạn | Kết quả khi có người giữ lease |
|---|---|
| Kèm đúng `lease_id` | Được chấp nhận và lease được gia hạn |
| Không kèm header | `409 edit_locked`; `details.state` cho biết ai đang sửa |
| Kèm `lease_id` không còn hiệu lực | `409 edit_lost` |

:::warning Lease chặn cả người đang dùng trình duyệt
Trong lúc client của bạn giữ lease, người mở workbook trên màn hình thấy *(tên bạn) is editing* và không lưu được thay đổi. Hãy trả
lease ngay khi xong.
:::

### Lấy quyền sửa từ người khác {#getting-control-from-someone-else}

Mỗi lời gọi dưới đây bắt đầu một lần **chuyển quyền**: người đang giữ có 10 giây để làm nốt. Hãy gọi `start` khi họ trả lease
hoặc khi hết 10 giây (`handover.ready` là `true`). Sau đó lease được để dành cho bạn trong 30 giây.

| Lời gọi | Ai được dùng | Điều xảy ra |
|---|---|---|
| `POST /{id}/edit/take-over` | Người tạo workbook, hoặc người có `sheet:manage`; cả hai đều cần quyền sửa | Việc chuyển quyền bắt đầu ngay |
| `POST /{id}/edit/requests` | Ai sửa được workbook | Việc chuyển quyền bắt đầu khi người đang giữ đồng ý (`/edit/requests/{request}/answer`). Nếu sau 60 giây họ chưa trả lời và đã 5 phút không thay đổi gì, lần gọi `start` tiếp theo của bạn sẽ bắt đầu việc đó; lần gọi này vẫn trả `409 edit_locked` |
| `POST /{id}/edit/move-here` | Chính người đang giữ, từ một client khác | Việc chuyển lease của chính bạn bắt đầu ngay |

`GET /{id}/edit?client=<uuid>` cho biết ai đang sửa và bạn được làm gì. `can.comment` là `true` khi bạn
được viết comment trong workbook này: bạn có `sheet:comment`, hoặc bạn sửa được workbook.

### Gửi lại một lần ghi an toàn {#retrying-a-write-safely}

Gửi một UUID mới trong `X-Egret-Sheet-Write` cho mỗi lần ghi. Nếu mất kết quả trả về, hãy gọi lại với đúng UUID đó.
`409 version_conflict` kèm `details.applied: true` nghĩa là lần ghi đã được lưu: hãy đọc lại workbook và đừng ghi lại.

## Sửa chung {#editing-together}

Trong workspace bật **Edit together** ([Edit together](explore/sheets/edit-together.md)), tối đa 20 người cùng ghi một
workbook một lúc. Không client nào giữ lease. `GET /{id}/edit?client=<uuid>` khi đó có `"mode": "coedit"` (không có khi mỗi
lúc một người sửa): `status` là `free`, `holder`, `idle_ms` và `handover` là null, `requests` rỗng và `can.take_over` là
false. Các lời gọi lease ở trên trả `409 coedit_off`.

Một lần ghi sửa chung là `POST /{id}/tabs/{tab}/cells` với `base_rev` và `client` trong body, và một UUID mới trong
`X-Egret-Sheet-Write`, thay cho `If-Match`:

| Trường | Ý nghĩa |
|---|---|
| `base_rev` | `rev` của workbook lúc tạo các op. Server dời chúng qua mọi thay đổi sau đó |
| `client` | UUID của tab trình duyệt, như trong stream; bắt buộc với `base_rev`. Không được là UUID nil |
| `undo` | `true` lấy lại lần ghi của chính bạn có rev là `base_rev`; không gì người khác đã đổi từ đó bị xoá hay thay thế: ô và dòng chèn họ đụng tới được giữ nguyên và liệt kê trong `dropped`, còn cả một thứ họ đụng tới trả `409 op_rejected` (`reason: changed`) |
| `X-Egret-Sheet-Write` | Một UUID cho lần ghi này, bắt buộc với `base_rev`. Gửi lại đúng UUID đó là thử lại lần ghi, không tạo lần mới |

Câu trả lời có `rev` mới, `rebased: true` khi các op đã được dời, và `dropped` cho các op không dời được (`reason` là
`deleted`, `merged` hoặc `changed_by_other`, kèm `by` là người có thay đổi được giữ). Với `base_rev`, các câu trả lời là
`409 op_rejected` (`details` là chỉ số op, lý do và người), `409 version_too_old` (`details.current_rev`), `409 coedit_full`
(`details.limit: 20`) và `409 coedit_off` (hãy gửi `If-Match` thay thế). Gửi `If-Match` bên cạnh `base_rev` chỉ được khi
hai giá trị bằng nhau. Ở chế độ này `PUT /{id}` chỉ đổi tên; mọi thay đổi tài liệu khác trả `409 coedit_active`.

```bash
curl -X POST "$BASE/api/v1/ws/sales/sheets/$ID/tabs/s1/cells" \
  -H 'Content-Type: application/json' -H "X-Egret-CSRF: $CSRF" \
  -H "X-Egret-Sheet-Write: 0b7e3c1d-52a4-4f0e-9d3b-6a1f2c8e7d90" -b cookies.txt \
  -d '{"base_rev": 4182, "client": "77d1e0a4-3c52-4b8e-9f06-5a7b1c2d3e4f",
       "ops": [{"op": "set", "r": 11, "c": 2, "input": "=SUM(A1:A9)"}]}'
```

### Vị trí con trỏ {#presence}

`POST /{id}/presence` cho biết một tab trình duyệt đang ở đâu trong workbook sửa chung. Body gồm `client`, `tab`, `sel` (một vùng ô
hoặc null) và `editing` (đang mở ô soạn thảo); câu trả lời là `204`. Vị trí chỉ giữ trong bộ nhớ, không bao giờ được lưu hay ghi
log, và tab không gửi gì trong 30 giây thì biến mất. Đừng thử lại một lời gọi bị mất: lời gọi kế tiếp thay thế nó. Người khác
nhận nó qua stream dưới sự kiện `presence`. Cần quyền đọc.

## Stream trực tiếp {#live-stream}

`GET /{id}/stream?client=<uuid>` là một luồng server-sent events. Nó chỉ báo **có** thay đổi, không bao giờ kèm giá trị: hãy đọc
thay đổi qua các endpoint thường dùng, nơi row filter và mask của chính bạn được áp dụng. Khi workbook được sửa chung, gửi kèm
`from=<rev>` để các `edits` sau rev đó tới trước.

| Sự kiện | Ý nghĩa |
|---|---|
| `hello` | Sự kiện đầu tiên: ai đang sửa và revision hiện tại |
| `state` | Lease thay đổi |
| `rev` | Workbook vừa được lưu. Chờ ít nhất `refresh_min_ms` giữa hai lần đọc. Khi `layout_rev` hoặc `doc_rev` tăng, hãy mở lại tab; nếu không thì đọc lại các ô. Bảng được sắp xếp hoặc lọc, hay pivot được sửa, làm tăng `doc_rev` |
| `refresh` | Data tab vừa được làm mới cho mọi người |
| `comments` | Có comment thay đổi |
| `edits` | Sửa chung: có người vừa ghi. `rev` sau lần ghi, `author`, `client`, các `steps` theo thứ tự (`lines`, `moved`, `cells`, `sheet`, `doc`) và `refresh_min_ms`. Nó cho biết chỗ nào dời hay đổi, không bao giờ kèm giá trị: hãy đọc các ô qua các route thường dùng |
| `presence` | Sửa chung: một tab trình duyệt đang ở đâu. `client`, `user`, `color` (0–7, cùng màu cho mọi tab của một người), `tab`, `sel`, `object` (bảng hoặc pivot, không nói vị trí bên trong), `editing` và `left`. Mọi trường trừ `client` là null khi `left` là true |
| `resync` | Sửa chung: không có được các `edits` ở giữa; hãy đọc lại workbook. `reason` là `too_old` (`from` cũ hơn log, hoặc stream bị tụt lại), `restored` (một version được khôi phục) hoặc `mode` (Edit together vừa bật hoặc tắt) |
| `trashed`, `revoked` | Workbook đã vào thùng rác hoặc bị xoá, hoặc bạn mất quyền đọc. Stream kết thúc |
| `bye` | Stream kết thúc. Kết nối lại sau `retry_ms` |

```text
event: edits
data: {"rev":4190,"author":{"id":"9a4c2f10-7b1e-4c7a-8f35-2d90b6e1a4c3","name":"Lan"},"client":"77d1e0a4-3c52-4b8e-9f06-5a7b1c2d3e4f","steps":[{"step":"lines","tab":"s1","axis":"rows","at":3,"count":2,"insert":true},{"step":"cells","tab":"s1","ranges":[{"r0":3,"c0":0,"r1":4,"c1":2}]}],"refresh_min_ms":250}
```

```text
event: presence
data: {"client":"77d1e0a4-3c52-4b8e-9f06-5a7b1c2d3e4f","user":{"id":"9a4c2f10-7b1e-4c7a-8f35-2d90b6e1a4c3","name":"Lan"},"color":3,"tab":"s1","sel":{"r0":6,"c0":1,"r1":6,"c1":1},"object":null,"editing":true,"left":false}
```

```text
event: resync
data: {"reason":"restored"}
```

Hãy bỏ qua sự kiện bạn không biết. Một stream kéo dài tối đa 30 phút, và quyền của bạn được kiểm tra lại mỗi 30 giây.

Một tiến trình API server phục vụ tối đa `max_streams` stream ([Configuration keys](reference/configuration-keys.md#sheets)), 100
stream mỗi workbook và 10 stream mỗi người trên một workbook. Vượt mức đó, server trả `429 too_many_streams`: hãy gọi
`GET /{id}/edit` vài giây một lần để thay thế. Làm tương tự khi gặp `503 stream_not_ready`.

## Comment {#comments}

Một chuỗi comment nằm trên một ô hoặc một dòng của **sheet tab**, hoặc trên một [dòng của bảng kết nối](#comments-on-table-rows).

```bash
curl -X POST "$BASE/api/v1/ws/sales/sheets/$ID/comments" \
  -H 'Content-Type: application/json' -H "X-Egret-CSRF: $CSRF" -b cookies.txt \
  -d '{"rev": 12, "anchor": {"kind": "cell", "tab": "t1", "r": 0, "c": 2}, "body": "Đây đã là số cuối chưa?", "mentions": []}'
```

`rev` là revision hiện tại của workbook (`ETag`). Dòng và cột đếm từ 0. Nếu dòng, cột hoặc tab đã thay đổi kể từ revision đó,
server trả `409 place_moved`: hãy đọc lại workbook và chọn lại vị trí.

Chuỗi comment đi theo ô của nó khi chèn hoặc xoá dòng hay cột và khi di chuyển ô. Khi dòng, cột hoặc ô đó bị xoá, chuỗi
comment vẫn được giữ nhưng không còn vị trí. Phần `inverse` của lần sửa đưa nó về chỗ cũ: hãy gửi nguyên phần này làm ops của
lần ghi tiếp theo. Nó kết thúc bằng op `comment_attach` khi có chuỗi comment bị dời.

| Hành động | Ai được làm |
|---|---|
| Đọc | Ai đọc được workbook |
| Viết, trả lời | Có `sheet:comment`, hoặc có quyền sửa workbook; vẫn cần quyền đọc |
| Sửa | Tác giả, khi vẫn còn quyền comment |
| Xoá | Tác giả, người tạo workbook, hoặc `sheet:manage` |
| Đánh dấu đã xử lý, mở lại | Người mở chuỗi comment, ai sửa được workbook, hoặc người tạo workbook |

| Giới hạn | Giá trị | Kết quả khi vượt |
|---|---|---|
| Số chuỗi comment mỗi workbook | 1.000 | `409 comment_limit` |
| Số comment mỗi chuỗi | 100 | `409 comment_limit` |
| Độ dài một comment | 4.000 ký tự | `400 invalid_input` |
| Số người được nhắc trong một comment | 20 | `400 invalid_input` |
| Số comment mới mỗi người trên một workbook | 30 mỗi phút, tính trên từng tiến trình API server | `429 comment_rate` |

### Comment trên dòng của bảng kết nối {#comments-on-table-rows}

Dòng của bảng kết nối không có số cố định: làm mới, sắp xếp hay lọc đều làm dòng đổi chỗ, và mỗi người thấy những dòng khác nhau.
Vì vậy comment gắn với **khoá** của dòng: một hoặc vài cột có giá trị xác định đúng dòng đó.

**Chọn khoá một lần cho mỗi bảng** bằng `PUT /{id}/tables/{object}/row-key` với `{"columns": ["order_id"]}`. `{object}` là key của
data tab hoặc id của bảng trên sheet. Bạn cần quyền sửa workbook và quyền đọc bảng.

- Khoá có 1 tới 4 cột kiểu số nguyên (`tinyint` tới `bigint`), `varchar`, `date` hoặc `uuid`.
- Không chọn được cột mà bạn thấy bị mask, hoặc cột mà Egret không xác định được (`400 invalid_input`).
- Nếu hai dòng bạn thấy có cùng khoá, server trả `409 row_key_not_unique`. Bảng quá lớn, không kiểm tra xong trong 30 giây, được
  chấp nhận mà không qua bước này.

:::warning Khoá phải là duy nhất trên toàn bảng
Egret chỉ kiểm tra khoá trên những dòng bạn thấy. Nếu row filter ẩn bớt dòng với bạn, hãy tự bảo đảm không có hai dòng nào của
**toàn bảng** trùng khoá. Nếu trùng, người thấy một dòng khác có cùng khoá sẽ đọc được comment, và đọc ở sai dòng. Egret không
phát hiện được trường hợp này.
:::

Đổi khoá chỉ ảnh hưởng comment mới. Comment cũ giữ nguyên cột và giá trị lúc được viết.

**Viết comment** bằng `POST /{id}/comments` với anchor của dòng:

```json
{"rev": 12, "anchor": {"kind": "table_row", "object": "t1", "session": "<session>", "key": ["1042"], "column": null}, "body": "Đã hoàn tiền chưa?", "mentions": []}
```

`session` là giá trị nhận được khi mở bảng; nếu không có thì gửi chuỗi rỗng. `key` có một giá trị cho mỗi cột khoá, ở dạng chữ.
Dòng có giá trị khoá trống, hoặc chữ dài quá 256 ký tự, không nhận comment. Khi chưa chọn khoá, server trả `409 row_key_missing`.

**Đọc comment** bằng `GET /{id}/comments/rows?object=t1&session=<session>`. Danh sách chung `GET /{id}/comments` không có các
comment này. `anchor.key` cho biết chuỗi comment thuộc dòng nào trong các dòng bạn đã tải. Nếu câu trả lời có `"unavailable": true`,
engine không tra được các dòng: danh sách trống không có nghĩa là không có comment. Hãy thử lại sau.

**Ai thấy comment.** Egret tìm dòng với tư cách chính người đang hỏi, theo row filter và mask của họ:

- Người không thấy dòng thì không nhận được comment, và không được báo là có comment.
- Khi dòng bị xoá hoặc bị ẩn, hoặc bảng không đọc được, comment của dòng biến mất. Dòng trở lại thì comment cũng trở lại.
- Người thấy cột khoá bị mask không đọc và không viết được comment trên dòng của bảng đó. Điều này cũng áp dụng khi Egret quản lý
  mask của catalog nhưng không xác định được cột này có bị mask với họ hay không.

Còn ba điều có thể gợi ý rằng *có* comment nào đó, nhưng không bao giờ lộ nội dung, tác giả hay dòng:

- sự kiện `comments` của stream trực tiếp;
- giới hạn 1.000 chuỗi mỗi workbook, vì giới hạn này tính cả những chuỗi bạn không thấy;
- thời gian trả lời của `GET /{id}/comments/rows`, tăng theo số comment cần kiểm tra, và của `GET /mentions`, vốn chỉ hỏi engine khi
  có lần nhắc tên trên dòng cần kiểm tra. Cả hai kiểm tra luôn những cái bạn không thấy.

### Nhắc tên {#mentions}

Viết `@[<user id>]` trong nội dung và đưa đúng id đó vào `mentions`. `GET /{id}/mention-candidates?q=` giúp tìm người. Không thể
nhắc tới người không mở được workbook (`400 mention_no_access`).

Với dòng của bảng kết nối, dùng `POST /{id}/mention-candidates` kèm `anchor` của comment mới hoặc `thread` bạn đang trả lời: kết quả
chỉ gồm người thấy dòng đó. Nếu bạn nhắc người mở được workbook nhưng không thấy dòng, comment vẫn được lưu và không có lỗi, nhưng
người đó không có mục nào trong danh sách nhắc tên và không nhận mail.

Mỗi lần gọi có thể hỏi engine về tối đa 40 người, nên mỗi người chỉ được gọi 30 lần mỗi phút trên từng tiến trình API server. Vượt
mức đó, server trả `429`.

`GET /mentions` liệt kê những lần bạn được nhắc tên và `POST /mentions/read` đánh dấu đã đọc. Lần nhắc trên dòng của bảng kết nối chỉ
nằm trong danh sách khi bạn thấy dòng đó và engine trả lời trong 3 giây. Đánh dấu đọc tất cả vẫn để những lần nhắc khác là chưa đọc. Một lần nhắc tên bị xoá 90 ngày sau
khi được đọc, và muộn nhất là 180 ngày sau khi được viết.

### Mail nhắc tên {#mention-mail}

Egret gửi mail cho người được nhắc qua [cài đặt SMTP](workspace-settings/notifications.md#email-smtp) của workspace. Mail có tên
tác giả, tên workbook và một liên kết, không bao giờ có nội dung comment hay địa chỉ ô.

- Mail được gửi khoảng một tới hai phút sau khi comment được viết.
- Không có mail khi comment đã bị xoá, lần nhắc đã được đọc, người đó không còn mở được workbook, hoặc workspace không có mail
  server.
- Với comment trên dòng của bảng kết nối, người đó phải thấy dòng vào lúc gửi mail. Nếu 3 lần đều không đọc được bảng, không có mail.
- Mỗi người nhận tối đa một mail cho mỗi chuỗi comment trong 10 phút.
- Mail gửi lỗi được thử 3 lần. Hiếm khi, ví dụ server khởi động lại đúng lúc đang gửi, một mail có thể tới hai lần.

## Đối tượng trên sheet {#sheet-objects}

Một sheet tab có thể chứa **đối tượng**: bảng kết nối, pivot và chart, mỗi cái đặt tại một ô. Tài liệu của workbook (`doc`) có trường
`schema`: `2` khi mọi tab là sheet có đối tượng ở trên, `1` khi data tab, pivot và chart là các tab riêng, như ở các bản trước.

Mặc định server trả schema 2 cho mọi workbook, kể cả workbook còn lưu ở schema 1, và lưu thành schema 2 ở lần lưu tiếp theo. Client viết
cho schema 1:

- không còn thấy tab có `kind` là `data`, `pivot` hay `chart`. **Key của tab cũ là `id` của đối tượng**, nên `/tabs/{id}/open`, `/window`,
  `/count`, `/export` và `/viz/run` vẫn chạy với nó, thẻ dashboard cũng vậy. Sheet chứa nó có key mới, và `/count` trên key đó trả
  `501 not_implemented`.
- vẫn gửi được body schema 1. Body được lưu, và câu trả lời là schema 2. Như mọi khi, `PUT` thay cả tài liệu: đối tượng không có trong
  body sẽ bị xoá. Lịch sử phiên bản vẫn giữ tài liệu trước đó.

Quản trị viên có thể đặt [`doc_schema`](reference/configuration-keys.md#sheets) là `1`. Khi đó:

| Workbook đang lưu ở | Điều xảy ra |
|---|---|
| Schema 1 | Giữ nguyên. Op đối tượng trên nó, hoặc body schema 2, nhận `409 doc_schema`, và không lưu gì |
| Schema 2 | Giữ nguyên và vẫn sửa được, kể cả đối tượng. Body schema 1 nhận `409 doc_schema`, vì nó sẽ làm mất đối tượng |

`POST /{id}/tabs/{tab}/cells` nhận các op `object_insert`, `object_move`, `object_order`, `object_resize`, `object_update` và
`object_delete`.
Khi mở tab, câu trả lời có `objects` trên tab đó. Đối tượng không được đè lên ô có dữ liệu, ô đã gộp, bảng hay pivot khác: server
trả `409 object_overlap`, và `details.reason` cho biết vướng gì. Mọi trường có trong
[Egret Sheets API](reference/rest-api/sheets.md).

Bảng đọc nguồn dưới danh tính người gọi, với bộ lọc dòng và mask của họ. Thêm một nguồn bạn không được đọc nhận
`403 source_forbidden`, và không có gì được lưu. Chèn một bảng không tồn tại với `auto_cols` nhận `400 source_missing`.

### Chart nổi {#floating-charts}

Chart nằm phía trên các ô và không chặn ô nào.

**Thứ tự chồng.** Thứ tự trong `objects` là thứ tự chồng của các chart: cái cuối cùng nằm trên cùng. `object_order` đặt một đối tượng
vào vị trí `index`; 0 là dưới cùng, số vượt quá cuối danh sách là trên cùng. Nếu đối tượng đã ở đúng vị trí đó thì không có gì được
lưu: revision giữ nguyên và `inverse` rỗng. `object_move` cũng nhận `index`, là vị trí trên sheet mà đối tượng chuyển tới. Nếu không
gửi, đối tượng chuyển sang sheet khác sẽ nằm trên cùng.

**Kích thước.** `object_resize` đặt `px`, từ 120 × 80 đến 4.000 × 4.000. `object_update` đổi tên và định nghĩa của chart; nó bỏ qua
`px`, `fill_sheet` và `home`.

**Dòng và cột.** Chart di chuyển và đổi kích thước theo các ô bên dưới:

| Thay đổi dòng hoặc cột | Chart |
|---|---|
| Chèn trước góc trên bên trái | Di chuyển |
| Chèn bên trong chart | Lớn thêm bằng chiều cao hoặc chiều rộng của chúng |
| Xoá bên trong chart | Nhỏ lại đúng phần chart đã che, không dưới 120 × 80 |
| Xoá dòng hoặc cột chứa góc của chart | Góc chuyển sang dòng hoặc cột kế tiếp |
| Đổi kích thước hoặc ẩn bên trong chart | Lớn thêm hoặc nhỏ lại đúng phần chênh lệch |

Khi chart thay đổi theo cách này, `objects` trong câu trả lời có toàn bộ danh sách đối tượng của sheet đó. `inverse` khi ấy có thể
chứa `object_move` và `object_resize`: gửi lại cả danh sách, đúng thứ tự, để hoàn tác chính xác. Đừng tự đổi kích thước chart sau
thao tác như vậy.

**Chart trên sheet riêng.** Chart có `fill_sheet` phủ kín một sheet không chứa gì khác. Hãy lưu tài liệu workbook để đưa chart sang
sheet riêng hoặc đưa về. Không đặt được gì khác lên sheet đó: server trả `409 object_overlap`. Kích thước của chart này không đổi
theo dòng và cột.

`home` là sheet và ô mà chart xuất phát. Nó đi theo các dòng và cột bạn chèn hoặc xoá trên sheet đó, nên `objects` trong câu trả lời
có thể nêu sheet riêng của chart dù bạn sửa một sheet khác. Khi sheet gốc bị xoá, `home` vẫn giữ tên sheet và ô. Để đặt `home` khác,
gửi nó cùng `object_move`; chart không có `fill_sheet` và `home` nhận `400 invalid_op`.

### Trên màn hình workbook {#tables-on-the-screen}

Người dùng thấy gì và làm được gì với bảng và pivot: xem [Bảng, pivot và chart trên sheet](explore/sheets/connected-tables.md).

## Định dạng có điều kiện và màu xen kẽ {#conditional-formatting}

Một **quy tắc** (rule) đặt chữ đậm, nghiêng, gạch chân, gạch ngang, màu chữ hoặc màu nền cho các ô có giá trị khớp. **Màu xen kẽ**
tô luân phiên hai màu nền cho các dòng của một vùng, kèm màu riêng cho dòng tiêu đề nếu muốn. Cách dùng trên màn hình
workbook: xem [Định dạng có điều kiện và màu xen kẽ](explore/sheets/conditional-formatting.md).

| Quy tắc | Trên ô | Trên bảng kết nối |
|---|---|---|
| Số: lớn hơn, nhỏ hơn, bằng, khác, trong khoảng, ngoài khoảng | Có | Có |
| Chữ: chứa, không chứa, bắt đầu bằng, kết thúc bằng, bằng | Có | Có |
| Trống, không trống | Có | Có |
| Thang màu hai hoặc ba màu | Có | Có, trừ percentile |
| Công thức riêng | Có | Không. Hãy thêm một cột tính toán rồi tô màu cột đó |

Quy tắc số khớp với số và ngày, không bao giờ khớp với chữ hay ô trống. Quy tắc chữ không phân biệt hoa thường, và `*`, `?` là ký tự
bình thường.

**Thứ tự.** Quy tắc chạy từ đầu đến cuối. Với mỗi thuộc tính, quy tắc khớp đầu tiên được dùng, nên một quy tắc có thể đặt chữ đậm và
quy tắc sau đặt màu nền. Quy tắc có `stop` kết thúc danh sách cho các ô nó khớp. Quy tắc mạnh hơn định dạng của chính ô, và định dạng
của ô mạnh hơn màu xen kẽ.

**Thay đổi.** Gửi `cond_insert`, `cond_update`, `cond_delete`, `cond_move`, `band_set` hoặc `band_delete` tới
`POST /{id}/tabs/{tab}/cells`. Với quy tắc của một bảng, thêm `object`. Bạn cần quyền ghi; với quy tắc của bảng, bạn còn cần quyền đọc
nguồn của bảng (`403 source_forbidden`). Quy tắc đi theo các ô được chèn, xoá và di chuyển, nhưng sao chép, dán và điền không chép quy
tắc. Khi có người đổi quy tắc, sự kiện `rev` của [stream trực tiếp](#live-stream) tăng `doc_rev`: hãy mở lại tab để nhận quy tắc mới.

**Đọc màu.** `POST /{id}/tabs/{tab}/cells/format-view` trả về màu cho tối đa 5.000 ô. Các dòng của bảng mang theo màu trong `cond`. Hãy
bỏ câu trả lời có `rev` khác với `rev` trên màn hình của bạn.

### Ai thấy màu nào {#who-sees-which-colours}

- **Hai người có thể thấy màu khác nhau cho cùng một số.** Màu được tính từ những giá trị mỗi người được xem. Hai đầu của thang màu
  lấy từ các dòng của chính người đó, nên bộ lọc dòng làm chúng thay đổi.
- **Ai mở được workbook cũng đọc được quy tắc trên ô của sheet**, gồm cả số, chữ và công thức trong đó. Đừng gõ một con số mật vào quy
  tắc. Quy tắc của bảng chỉ hiện với người đọc được nguồn của bảng.
- Nếu bạn trỏ một bảng sang nguồn khác mà không được đọc nguồn cũ, các quy tắc của bảng bị gỡ bỏ.

Quy tắc không chạy được với bạn thì không tô màu gì và được liệt kê trong `skipped`. Giá trị của các ô không bị ảnh hưởng.

| `reason` | Ý nghĩa |
|---|---|
| `masked` | Quy tắc đọc một cột bị mask với bạn, trực tiếp hoặc qua ô khác |
| `source_unavailable` | Bạn không được đọc nguồn, không đọc được nguồn, bảng không có cột đó, hoặc pivot chưa có kết quả |
| `too_slow` | Quy tắc chạy quá lâu, hoặc thang màu còn đang tải. Hãy gọi lại; công thức riêng bị hết giờ được thử lại sau một phút, hoặc sau một lần sửa |
| `formula_error` | Công thức báo lỗi ở mọi ô |

### Công thức riêng trong quy tắc {#custom-formulas-in-rules}

Viết công thức cho ô trên cùng bên trái của vùng đầu tiên, ví dụ `=$A2>100`. Với các ô khác, công thức dịch theo như khi sao chép.
`TRUE` hoặc một số khác 0 là khớp.

Quy tắc bị từ chối với `400 invalid_input` khi công thức:

- đọc một bảng, như `Orders[Amount]`. Hãy trỏ nó tới một ô đọc bảng đó;
- nêu tên một sheet không tồn tại;
- dùng hàm Egret không hỗ trợ trên sheet;
- không bao giờ chạy xong được, như `=FACT(A1+1)>1`.

`=A1>AVERAGE(A:A)` dùng được: các hàm thông dụng như `AVERAGE`, `MAX`, `MIN`, `COUNT` và `MEDIAN` đọc cả cột tới dòng cuối cùng có dữ liệu.

### Giới hạn của quy tắc {#limits-of-rules}

| Giới hạn | Giá trị |
|---|---|
| Số quy tắc trên một sheet, và trên một bảng | 100 |
| Số quy tắc công thức riêng trên một sheet | 10 |
| Số vùng hoặc cột của một quy tắc | 20 |
| Chữ hoặc công thức của một quy tắc | 255 ký tự |
| Màu xen kẽ trên một sheet | 20 vùng không chồng nhau (`409 object_overlap`) |

File Excel của một sheet tab chứa các quy tắc của tab, và màu xen kẽ dưới dạng màu nền; import Excel giữ những quy tắc Egret có. Xem
[Quy tắc trong file Excel](explore/sheets/import-export.md#rules-in-an-excel-file). Job export đếm những gì đã bỏ lại (`rules_not_exported`),
import cũng vậy (`rules_dropped`).

## Kết quả pivot trong ô {#pivot-cells}

Đối tượng pivot hiện kết quả thành các ô, bắt đầu từ ô neo. Công thức, chart theo vùng và bản xuất đọc các ô này như mọi ô khác;
file CSV hay Excel chứa đúng những gì người xuất thấy, và mã lỗi nếu pivot chưa có kết quả.
Màn hình workbook cũng hiện chúng: xem [Pivot trong ô](explore/sheets/connected-tables.md#pivots).

**Mỗi người thấy kết quả của riêng mình.** Kết quả được tính dưới danh tính người gọi, với bộ lọc dòng và mask của họ. Giá trị,
nhãn và kích thước không bao giờ được lưu vào workbook. Quyền bị thu hồi có hiệu lực trong vòng 60 giây.

**Mở tab không phải chờ.** `open` trả về những kết quả đã có và đánh dấu phần còn lại là `pending`. `pivots_pending: true` nghĩa
là một pivot trên sheet này, hoặc pivot trên sheet khác mà công thức ở đây đọc, chưa được tính. Hãy gọi
`POST /{id}/tabs/{tab}/pivots/run` với `"pivots": []`: server tính các pivot đó rồi trả lại sheet. Một lần sửa chờ pivot tối đa 2
giây.

| `state` | Ý nghĩa | Tại ô neo |
|---|---|---|
| `empty` | Không có trường giá trị, hoặc không có gì để nhóm | Trống |
| `pending` | Chưa tính cho bạn | `#N/A` |
| `ok` | Đang hiện | Kết quả |
| `blocked` | Không đủ chỗ; `message` cho biết vướng gì. Không ô nào bị ghi đè | `#SPILL!` |
| `too_many_cells` | Vượt một giới hạn bên dưới; hãy thêm bộ lọc | `#N/A` |
| `error` | Chạy lỗi; `code` và `message` cho biết lý do | `#N/A` |

**Công thức không bao giờ hiện một con số khi chưa có kết quả.** Khi pivot đang chờ, bị chặn hoặc lỗi, mọi công thức đọc ô của nó
đều hiện `#N/A`, kể cả `IFERROR` và `COUNT`, và mọi công thức dựa trên công thức đó cũng vậy:

- Nếu Egret biết kích thước pivot của bạn trong một giờ qua, quy tắc áp dụng cho đúng các ô đó.
- Trước kết quả đầu tiên, quy tắc áp dụng cho mọi ô trống bên phải và bên dưới ô neo.
- Khi pivot lỗi và không biết kích thước, quy tắc áp dụng cho các cột mà pivot sẽ dùng (mọi cột bên phải nếu pivot có trường
  cột), cho tới ô có dữ liệu, bảng hoặc vùng gộp đầu tiên vướng đường. Một `SUM` cả cột ở đó vẫn là `#N/A` cho tới khi pivot chạy được, được chuyển đi hoặc bị xóa.

### Sửa quanh pivot

| Thao tác | Kết quả |
|---|---|
| Gõ, dán, điền, chuyển hoặc gộp ô vào pivot; chèn hoặc xóa dòng, cột cắt qua pivot | `409 object_overlap` |
| Chuyển ô ra khỏi pivot, hoặc điền từ ô của pivot | `409 object_overlap` |
| Xóa nội dung đè lên pivot | Chỉ xóa các ô đã gõ |
| Sao chép từ pivot | Dán giá trị, không dán định dạng, đọc từ chỗ pivot đang đứng khi thao tác sao chép chạy. Được tính là dán dữ liệu: `paste_from_data` áp dụng và `sheet.paste` được ghi audit. Sao chép một công thức đọc pivot với `mode: values` cũng vậy. Thao tác này không cần `sheet:export`; muốn chặn thì đặt `paste_from_data` là `block` |
| Chèn dòng phía trên hoặc cột bên trái | Pivot dời đi, công thức theo cùng |
| Dời hoặc xóa pivot đang `blocked` | `inverse` có `blocked: true`: hoàn tác đặt pivot về chỗ cũ dù không đủ chỗ, như trước đó |
| `pivot_toggle` | Mở hoặc thu gọn một nhóm. Workbook lưu mã của nhóm, không lưu nhãn |

Kích thước được xét là của chính bạn. Nếu ai đó gõ vào chỗ pivot lớn hơn của bạn cần, ô của họ được giữ và pivot của bạn hiện là bị
chặn.

**Nhãn của nhóm.** `pivot_toggle` chỉ lưu mã. Nhãn được ghi vào `pivot.collapsedRows` qua API, như pivot tab đang làm, thì được lưu
nguyên văn, và mọi người mở được workbook đều đọc được. Lần `pivot_toggle` kế tiếp đổi những nhãn bạn thấy trong kết quả của
mình thành mã và bỏ các nhãn còn lại. Mã thay đổi theo nguồn và trường dòng, nên các nhóm mở lại khi bạn đổi chúng.

**Chart trên pivot.** Chart có vùng chứa một pivot chưa có kết quả trả về `409 pivot_unavailable`, hoặc `403 source_forbidden`
khi bạn không được đọc nguồn của pivot. Thông báo nêu lý do của chính pivot, và `details.pivot` có `id`, `state` và `code`. Ô trên
dashboard hiện cùng câu đó.

**Các dòng đứng sau một ô.** `POST …/tabs/{id pivot}/viz/drill` nhận `at` (`r` và `c` tính từ ô neo của pivot) cùng session của sheet
chứa pivot, hoặc `cell` (các khóa) cùng session của bảng nguồn. Cả hai trả về cùng một sheet mới, chưa lưu. Tiêu đề, nhãn hoặc vị trí
ngoài pivot trả về `400` tại `at`; pivot chưa có kết quả trả về `409 pivot_unavailable`. Với `at`, hãy gửi kèm `rev` của các ô bạn đang hiện:
nếu workbook đã thay đổi từ đó, câu trả lời là `409 version_conflict` và bạn đọc lại các ô. Không có `rev` thì vị trí được tra trong
pivot hiện tại.

**Xuất file.** Pivot bị chặn, bị lỗi hoặc chưa tính kịp để lại mã lỗi của nó trong file, và `#N/A` trong các công thức đọc nó. Job vẫn
`done`, kèm một cảnh báo `pivot_without_result` cho mỗi pivot như vậy; thông báo tải xuống trên màn hình workbook hiện cảnh báo này.
[Bảng kết nối](explore/sheets/import-export.md#connected-tables-in-the-file) trên sheet được đọc bằng quyền của người gọi và nằm trong file.
Có ba cảnh báo về chúng, mỗi bảng một cảnh báo: `table_not_exported` (người gọi, hoặc không ai, đọc được bảng), `table_rows_not_exported`
(CSV chỉ có các dòng hoặc cột đầu; `count` là số dòng trong file) và `table_latest_data` (đọc dữ liệu mới hơn dữ liệu của session).
`POST …/tabs/{id bảng}/export` xuất chính bảng đó.
Trong file Excel, ngày của pivot là ngày thật kể từ tháng 3 năm 1900; ngày trước đó và nhóm theo giờ là chữ.

`styles` của pivot đặt kiểu và định dạng số cho từng phần: `header`, `row_labels`, `values` (tất cả, hoặc một trường giá trị),
`subtotal` và `grand_total`. Kiểu được giữ khi pivot lớn lên hay nhỏ đi. Dòng tổng dùng định dạng số của trường giá trị, trừ khi có
định dạng riêng. Tỷ lệ trên tổng hiện dạng phần trăm với một chữ số thập phân.

### Giới hạn

| Giới hạn | Giá trị |
|---|---|
| Số ô của một pivot, gồm cả tiêu đề | 50.000 |
| Số ô pivot trong một workbook, mỗi người | 200.000 |
| Số dòng kết quả mỗi lần chạy | [`viz_max_rows`](explore/sheets/settings.md#limits), tối đa 10.000; kết quả lớn hơn không được hiện |
| Số nhóm thu gọn mỗi pivot | 1.000 |

## Copy bảng thành ô {#extract}

**Extract** ghi các dòng của một bảng kết nối thành ô, **update** chạy lại lần đó, và **explode** thay bảng bằng các dòng của nó.
Người dùng làm việc này [trên màn hình workbook](explore/sheets/connected-tables.md#extract).

:::warning Ai mở workbook cũng thấy giá trị đã copy
Các dòng được đọc dưới danh tính của bạn, với bộ lọc dòng của bạn. Khi đã thành ô, người khác thấy chúng mà không qua bộ lọc của
họ. Cột bị mask với bạn không bao giờ được copy.
:::

Bạn cần quyền ghi workbook, `sheet:export`, và quyền đọc bảng. Cài đặt [`paste_from_data`](explore/sheets/settings.md) của
workspace phải là `allow`. Bảng phải thuộc một kết nối Trino.

1. Mở bảng: `POST /{id}/tabs/{object}/open`. Giữ lại `session`.
2. Gọi `POST /{id}/tabs/{tab}/extract/preview` với bảng (`object`), session của bảng (`source_session`), `mode`, ô đầu tiên
   (`at`), `header` và `extract_id` (null, trừ khi update). Câu trả lời có kích thước, vùng đích `range`, thứ đang vướng
   (`blocked_by`) và một `review`.
3. Gửi op `extract`, `extract_update` hoặc `explode` tới `POST /{id}/tabs/{tab}/cells`, một mình trong request, kèm `review` đó.
   Đưa mọi id trong `masked` vào `skip_columns`. Đưa từng id trong `unknown`, là các cột Egret không biết có mask hay không, vào
   `skip_columns` hoặc `accept_unknown`.

Nếu điều bạn đã xem thay đổi trong lúc đó, ví dụ mask, bộ lọc hay số dòng, câu trả lời là `409 extract_review_changed` và không có
gì được ghi.

### Khối có liên kết

Đặt `link` là `true` trong `extract` để có thể update khối đó về sau. `extracts` của tab liệt kê các khối có liên kết, không kèm tên
cột. Khối di chuyển theo dòng và cột được chèn hoặc xoá, và mất liên kết khi cả khối bị xoá nội dung. `extract_unlink` bỏ liên kết
và giữ lại các ô.

Update thay cả khối, kể cả những gì người khác đã gõ vào. Mỗi cột giữ nguyên chỗ: cột nay bị mask với bạn, hoặc bảng không còn, để
trống (`blank` trong preview), nên công thức bên cạnh khối không bao giờ đọc nhầm cột khác. Cột mới của bảng không được thêm vào.

Để hoàn tác, gửi nguyên `inverse` của câu trả lời. Nó không hỏi lại nguồn. Op `extract_relink` trong đó đặt lại liên kết. Chỉ bạn
dùng được, trên cùng sheet. Nó không làm gì khi bảng không còn hoặc ai đó đã sửa các ô, và không cho quyền nào trên bảng.

### Giới hạn và câu trả lời

| Giới hạn | Giá trị | Câu trả lời khi vượt |
|---|---|---|
| Số ô một lần extract, kể cả dòng tiêu đề | 100.000 | `413 extract_too_large` |
| Lượng chữ một lần extract, tính theo JSON | 16 MB | `413 extract_too_large` |
| Khối có liên kết trên một sheet | 50 | `400 invalid_op` |
| Kích thước request thường | Khoảng 1 MB | Xem [Request lớn](#large-requests) |

| Câu trả lời | Ý nghĩa |
|---|---|
| `403 extract_forbidden` | Bạn không có `sheet:export` |
| `403 extract_blocked` | Workspace đặt `paste_from_data` là `block` |
| `403 source_forbidden` | Bạn không được đọc bảng |
| `409 extract_target_not_empty` | Có thứ đang vướng tại `details.range` |
| `409 extract_source_gone` | Bảng được liên kết không còn trong workbook |

### Request lớn {#large-requests}

Hoàn tác một lần update phải gửi lại các giá trị cũ, nên request tới `/tabs/{tab}/cells` có thể tới 20 MB. Trên khoảng 1 MB, các quy
tắc sau áp dụng:

- Request phải có `Content-Length`; nếu không, câu trả lời là `413 payload_too_large`.
- Quyền của bạn, edit lease và `If-Match` được kiểm tra trước khi đọc nội dung.
- Mỗi người có một request lớn tại một thời điểm, và mỗi tiến trình API server xử lý hai. Quá mức đó, câu trả lời là
  `429 too_many_large_edits`: thử lại sau giây lát.
- Nội dung phải tới trong vòng 2 phút (`408 body_timeout`).

Một ô được nhiều op trong một request ghi chỉ tính một lần vào mức 100.000 ô mỗi thay đổi, miễn là tất cả op cộng lại ghi không quá
500.000 ô.

## Thư mục và dấu trang {#folders-and-bookmarks}

Một workbook được xếp vào **thư mục Sheets** qua `folder_id`. Đây là cùng loại thư mục chung mà các danh sách Explore khác
dùng, tại `/api/ws/{ws}/folders/sheets`; cần `sheet:read` để liệt kê và `sheet:write` để tạo. Đổi tên hoặc xoá thư mục
còn cần quyền ghi trên chính thư mục đó (`sheet:write` kiểm tra trên thư mục), và tạo hay dời workbook vào thư mục cần
quyền ghi trên thư mục đích; quyền ghi trên thư mục bị từ chối trả `403 folder_write_required`. Xoá thư mục không xoá
workbook bên trong: chúng trở về Uncategorized (`folder_id: null`). Xoá thư mục sẽ gỡ các share allow đặt trên thư mục
đó, nên chúng không còn áp dụng cho các workbook ấy; nhưng không bao giờ gỡ một Block. Thư mục còn grant deny (Blocked)
đang hiệu lực thì không xoá được: `DELETE` trả `409 folder_has_blocks` cho tới khi gỡ các grant đó. Workbook mà thư mục
của nó đã bị xoá trước bản nâng cấp này cũng giữ Block: khi nâng cấp, mỗi deny trên thư mục đã mất được mang sang
workbook trước khi xoá `folder_id` của nó. Deny đã hết hạn không chặn việc xoá, và share allow cũng vậy; share allow của
thư mục đã mất không được mang sang workbook.

Dời một workbook bằng `PATCH /{id}/folder` với `{"folder_id": "<uuid thư mục>"}` (hoặc `null` để về Uncategorized). Chỉ
người tạo workbook hoặc người có `sheet:manage` trên nó mới dời được, và người gọi cũng phải được ghi trên workbook
(`sheet:write`), và quyền ghi trên thư mục đích. Thư mục đích phải là thư mục **sheet** của cùng workspace; mọi trường hợp
khác (thư mục loại khác, thư mục của workspace khác hoặc id không tồn tại) trả `404`. Thao tác dời không đổi tài liệu, số version lịch sử, `rev` (`ETag`) hay
edit lease, nên người đang sửa vẫn ghi tiếp được, trừ người có quyền ghi đến từ thư mục cũ. Server ghi một sự kiện audit
`sheet.folder` kèm version workbook, thư mục cũ (`old_folder_id`) và `folder_id` mới.

Share trên một thư mục áp dụng cho mọi workbook trong đó: workbook dời vào thư mục đã share thì người được share đọc được;
share quyền Editor còn cho họ ghi. Dời ra thì lại mất các quyền đó, và việc này có thể kết thúc phiên sửa của người có quyền
ghi đến từ thư mục cũ. Bản sao tạo bằng `POST /{id}/duplicate` chỉ giữ thư mục của bản gốc khi người gọi được ghi vào thư
mục đó; nếu không, bản sao được tạo ở Uncategorized. Người Editor đã tạo workbook vẫn có thể dời nó vào một thư mục được
share cho họ quyền Editor, giống Charts.

**Dấu trang** là riêng của từng người. `POST /{id}/bookmark` thêm cho người gọi và `DELETE /{id}/bookmark` gỡ đi; cả hai cần
quyền đọc workbook và gọi lại nhiều lần vẫn được. Mỗi dòng trong danh sách có cờ `bookmarked` của người gọi.

## Đọc thêm

- [Egret Sheets API](reference/rest-api/sheets.md)
- [Permissions](reference/permissions.md)
- [Cài đặt và giới hạn](explore/sheets/settings.md)
