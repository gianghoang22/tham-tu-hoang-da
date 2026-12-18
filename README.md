# Thám tử hoang dã

Một game điều tra bằng tiếng Việt cho máy tính, phỏng theo tiểu thuyết *Thám tử hoang dã* của Roberto Bolaño. Từ một phong bì ở quán Quito năm 1975 đến số báo cuối cùng của *El Viajero* năm 1996, bạn lần theo dấu vết nữ thi sĩ Cesárea Tinajero qua những lời kể đôi khi trái ngược nhau.

Đây là ngoại truyện không chính thức. Các lời thoại, vật chứng, bài thơ về chiếc cốc và kết cục được viết riêng cho game.

![Màn hình mở đầu với chiếc Impala trên đường tới Sonora](outputs/Tham-tu-hoang-da.jpg)

## Chơi ngay

Tải dự án bằng **Code → Download ZIP** trên GitHub, giải nén rồi mở [`outputs/Tham-tu-hoang-da.html`](outputs/Tham-tu-hoang-da.html) bằng Edge hoặc Chrome. Bạn chỉ cần tệp HTML này để chơi ngoại tuyến. Chọn **Bắt đầu** khi chơi lần đầu hoặc **Tiếp tục** để trở lại lượt đang lưu.

| Thao tác | Cách thực hiện |
| --- | --- |
| Đọc truyện | Nhấp **Đọc tiếp**, **Trang trước** hoặc dùng phím ← và → ở các trang cho phép lật. |
| Chọn lời thoại và xử lý vật chứng | Nhấp chuột hoặc dùng Tab rồi Enter hay phím cách. |
| Xem lại lời khai | Mở **Sổ tay**, chọn một chương đã giải và mở lời kể bổ sung. |
| Khi mắc kẹt | Mỗi câu đố có hai mức **Gợi ý**. Bạn có thể thử lại nhiều lần. |
| Âm thanh và toàn màn hình | Dùng hai nút ở góc trên bên phải. Nhạc chỉ phát sau khi bạn bật loa. |
| Quay lại | Esc đóng hộp thoại. Trong lúc chơi, Esc cũng đưa bạn về trang đầu khi không ở chế độ toàn màn hình. |

Mỗi chương có hai nhánh đối thoại. Những lựa chọn này thay đổi chi tiết xuất hiện về sau và lá thư cuối game. Quyết định ở tòa soạn dẫn đến một trong ba kết cục. Sau khi kết thúc, dùng **Chọn lại** để thử quyết định khác mà vẫn giữ hành trình vừa chơi.

Game lưu trong `localStorage` với khóa `thamtuhoangda.v2`. Hãy mở lại cùng tệp ở cùng đường dẫn và trong cùng hồ sơ trình duyệt. Khi trình duyệt chặn lưu, tiến độ chỉ còn trong thẻ đang mở. **Chơi lại** thay thế lượt hiện tại sau khi xác nhận và giữ các kết cục đã mở.

## Sửa cốt truyện

Mở thư mục gốc `tham-tu-hoang-da` trong VS Code. Nhấn **Ctrl+P**, nhập `src/arc1.js:3` rồi nhấn Enter để đến chương đầu. Bảng dưới chỉ vị trí của từng chương trong bản hiện tại, không tiết lộ đáp án.

| Chương | Vị trí trong mã nguồn | Vật chứng | Hàm hiển thị |
| --- | --- | --- | --- |
| I · Chiếc ghế trống | [`src/arc1.js:3`](src/arc1.js#L3) | Ba tấm ảnh | `photos()` |
| II · Mặt sau tờ mục lục | [`src/arc1.js:31`](src/arc1.js#L31) | Các dải giấy | `strips()` |
| III · Chuyến xe đêm | [`src/arc1.js:59`](src/arc1.js#L59) | Cuống vé xe | `tickets()` |
| IV · Tiền nước nóng | [`src/arc2.js:3`](src/arc2.js#L3) | Sơ đồ thị trấn | `mapBoard()` |
| V · Phía bên kia khung ảnh | [`src/arc2.js:31`](src/arc2.js#L31) | Ảnh bị xé | `fragments()` |
| VI · Một giọng người trên tàu | [`src/arc2.js:59`](src/arc2.js#L59) | Bản chép băng | `tapeBoard()` |
| VII · Ngăn kéo bụi đỏ | [`src/arc3.js:3`](src/arc3.js#L3) | Bảng mẫu chữ in và ổ khóa | `lockBoard()` |
| VIII · Ba lời nhắn | [`src/arc3.js:31`](src/arc3.js#L31) | Phiếu ghi cuộc gọi | `voices()` |
| IX · Bốn ô cửa sổ | [`src/arc3.js:59`](src/arc3.js#L59) | Tấm bìa khoét ô | `gridBoard()` |

Mỗi chương là một đối tượng JavaScript. Nếu chỉ muốn sửa lời văn, giữ nguyên tên trường và số phần tử trong các mảng.

- `title`, `place`, `voice` đặt tên chương, thời điểm, địa điểm và người kể.
- `intro[0]` và `intro[1]` là hai trang mở đầu. Viết `\n\n` trong chuỗi để ngắt đoạn.
- `choice.prompt` là tình huống. Mỗi phần tử của `choice.options` gồm nhãn nút `label`, câu trả lời `reply` và ghi chú `keepsake`.
- `bridge` chứa lời dẫn vào câu đố. Khi đổi manh mối, kiểm tra cả gợi ý và đáp án tương ứng.
- `aftermath` là đoạn sau khi giải đúng. `extra` và `memory` tạo phần lời kể bổ sung trong sổ tay.

Ví dụ, để đổi câu hỏi đầu tiên, tìm `Hỏi ai đã chụp ảnh` trong `src/arc1.js`. Sửa `label`, `reply` và `keepsake` cùng nhánh. Đọc lại `echoes[1]` và hàm `letter()` trong `src/novel.js` để chi tiết ấy vẫn khớp ở chương II và trong thư của Lupe.

## Các tệp chính

Mã giao diện và trò chơi nằm trong `src/`. Tệp `build.py` nằm ở thư mục gốc.

| Tệp | Nội dung |
| --- | --- |
| `src/frame.html`, `build.py` | Khung HTML và chương trình ghép mã, ảnh, phông chữ thành một tệp chơi được. |
| `main.js`, `play.js` | Trang đầu, sự kiện, chuyển trang, lựa chọn, lưu tiến độ và hiển thị kết cục. |
| `novel.js` | Ghép chín chương, nối các nhánh qua `echoes`, hiển thị trang truyện, sổ tay và thư cuối. |
| `story.js` | Dữ liệu gốc cho bốn câu đố, bài thơ, ba kết cục, giới thiệu và cách chơi. |
| `puzzles.js`, `cases.js` | Xử lý vật chứng và kiểm tra đáp án. `kind()` ánh xạ thứ tự chương sang mã câu đố. |
| `photos.js`, `stills.js`, `drawings.js` | Hình minh họa SVG. |
| `audio.js` | Nhạc nền và hiệu ứng tạo bằng Web Audio. |
| `style.css`, `story.css`, `small.css`, `novel.css`, `tuning.css` | Giao diện, trang đọc, vật chứng và bố cục theo kích thước cửa sổ. |

| `assets/` | Hình nền, họa tiết giấy, xe Impala và phông chữ kèm giấy phép. |
| `tools/land.py`, `tools/ink.py` | Công cụ tạo tranh sa mạc và họa tiết, chỉ dùng khi vẽ lại tài nguyên. |
| `tests/journey.cjs` | Kịch bản kiểm tra toàn bộ hành trình bằng Playwright. |

## Tạo lại game sau khi sửa

Chạy lệnh sau trong thư mục chứa `build.py`. Chỉ cần Python 3.9 trở lên và thư viện chuẩn. Các tài nguyên cần thiết đã có trong `assets/`.

```powershell
python -B .\build.py
if ($LASTEXITCODE -eq 0) {
    Start-Process -FilePath '.\outputs\Tham-tu-hoang-da.html'
}
```

Trên macOS hoặc Linux, chạy `python3 -B build.py` rồi mở tệp HTML trong thư mục `outputs/`.

**Mỗi lần đóng gói sẽ ghi đè bản HTML hiện tại.** Hãy sửa và lưu các tệp trong `src/` trước. Nếu trình duyệt đang mở game, dùng Ctrl+R để tải lại.

## Kiểm tra thay đổi

Sau khi sửa một chương, hãy thử cả hai nhánh đối thoại, giải vật chứng và đọc lại sổ tay. Tải lại trang để kiểm tra lưu tiến độ. Dùng một hồ sơ trình duyệt riêng nếu muốn chơi thử từ đầu mà vẫn giữ lượt đang lưu.

Bài kiểm tra tự động cần Node.js, mô-đun `playwright` và Edge hoặc Chromium. Nếu máy đã có các công cụ này, có thể kiểm tra bản vừa đóng gói bằng lệnh sau.

```powershell
node .\tests\journey.cjs .\test-results edge
```

Có thể thay `edge` bằng `chromium` để kiểm tra thêm các kích thước cửa sổ. Khi dùng Chromium cài riêng, biến `CHROMIUM_EXECUTABLE_PATH` cho phép chỉ định tệp thực thi.

Bài kiểm tra mở game ngoại tuyến bằng hồ sơ riêng, thử hai nhánh của từng chương, đáp án sai và đúng, gợi ý, lưu và tải lại, ba kết cục cùng lá thư cuối. Dòng `PASS` xác nhận các kiểm tra đã hoàn tất. Nếu thay đổi đáp án hoặc lời thoại được dùng trong kiểm tra, cập nhật `tests/journey.cjs` tương ứng.

## Ghi công

Game lấy cảm hứng từ *Los detectives salvajes* (1998) của [Roberto Bolaño](https://www.goodreads.com/author/show/72039.Roberto_Bola_o). Các phông chữ Anton, Be Vietnam Pro, IBM Plex Mono và Vollkorn đi kèm văn bản giấy phép trong [assets/fonts](assets/fonts/).
