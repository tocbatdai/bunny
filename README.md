# Thế Giới Của Bé – trò chơi cho bé từ 2 tuổi

Web app tĩnh (HTML/CSS/JS thuần, không cần backend, không cần cài package). Cài được lên màn hình chính như một ứng dụng: chạy toàn màn hình và dùng được khi không có mạng.

## Dành cho bé
Trang chủ là một cảnh thế giới vẽ tay. Chạm vào một ngôi nhà để nghe tên và mở khu tương ứng.

| Ngôi nhà | Khu | Trạng thái |
|---|---|---|
| 🎨 Vẽ Vui | Bé Vẽ Vui (tô màu) | Có |
| 🧩 Ghép Hình | Bé Ghép Hình | Có |
| 🦒 Vườn Thú | Bé Học Nhận Biết | Có |
| 🖍️ Vẽ Tự Do | Vẽ bằng ngón tay hoặc chuột | Có |
| 📚 Học Tập | Đếm từ 1 đến 10 | Có |

### Bé Ghép Hình
- Chọn số mảnh (2, 3, 4 hoặc 6) rồi chọn tranh. App tự tô màu các tranh trước khi chia mảnh.
- Mảnh ghép nằm nhỏ bên cạnh (hoặc bên dưới) bảng. Kéo một mảnh thì nó to lên; thả gần đúng chỗ thì tự hút vào. Thả sai chỗ thì mảnh quay về, không bị tính sai.
- Ghép xong cả tranh thì có lời khen; nút 🔁 ghép lại tranh đó, ➡️ sang tranh kế.

### Bé Học Nhận Biết (Vườn Thú)
- Cả 48 con vật ở Vườn Thú đều có tranh tô màu trong nhóm **Động vật** của Bé Vẽ Vui.
- Chạm con vật thì nó nhảy lên và giọng đọc tên kèm tiếng kêu ("Con mèo. Meo meo!").
- Nút 🎯 **Tìm con vật**: giọng hỏi "Con vịt đâu?". Lúc đầu 2 lựa chọn, đúng 3 lần thì 3 lựa chọn, đúng 8 lần thì 4. Chọn sai thì giọng nói tên con bé vừa chạm rồi hỏi lại. Nút 👂 nghe lại câu hỏi. Cứ đúng 5 lần thì có lời khen.

### Vẽ Tự Do
- Chạm để vẽ chấm, kéo ngón tay hoặc chuột để vẽ nét tròn, đậm. Có 8 màu và một cục tẩy.
- Nút ↶ hoàn tác nét vừa vẽ. Sau khi mở tờ giấy mới, nút ↶ cũng có thể lấy lại tờ vừa xóa.
- Tranh đang vẽ giữ nguyên hình dáng khi xoay màn hình. Mỗi lần vào lại khu Vẽ Tự Do, bé bắt đầu với tờ giấy trắng.

### Học tập
- Chọn một số từ 1 đến 10 rồi chạm từng quả táo để đếm. Mỗi quả chỉ được tính một lần. Nút **Đếm lại** bắt đầu lại với cùng số quả táo.
- Chạm vào số lớn để nghe lại. Giọng đọc tiếng Việt chậm và có khoảng nghỉ giữa các số, kể cả khi bé chạm nhiều quả liên tiếp. Bài đếm dùng được khi không có mạng.

### Bé Vẽ Vui
- Bộ **Cơ bản** có 83 tranh cho bé 2–3 tuổi, mỗi tranh có 1–5 vùng tô chính. Mục **Hoa quả** có 20 tranh.
- Bộ **Tranh chi tiết** có 30 tranh với nhiều họa tiết và vùng tô hơn, như vịt che ô, bánh kem dâu và máy bay. Những họa tiết nhỏ có thể tô thêm sau khi hoàn thành các vùng chính.
- Bộ **Tranh kể chuyện** có 18 cảnh với nhân vật, đồ vật và bối cảnh để tô. Các nhóm bạn thú cùng thu hoạch rau, xây lâu đài cát, làm bánh, chơi nhạc và tham gia nhiều hoạt động khác.
- Chạm vào tranh là mở màn tô toàn màn hình. Nút 🏠 to ở góc trái để về trang chủ (nút Back của điện thoại cũng được).
- 12 màu lớn, dễ chạm. Chạm một vùng là tô cả vùng, chạm lên nét vẽ thì tự chọn vùng gần nhất.
- Nút ↶ quay lại bước trước. Nút ↺ phải **giữ** khoảng 1 giây mới xóa hết màu, bấm nhầm không sao.
- Mỗi lần mở tranh, bé bắt đầu với bản nét gốc chưa tô.
- Tô hết các vùng của hình thì có lời khen, pháo giấy và giọng đọc. Nền được tô tùy ý. Các câu có chữ “bé” dùng clip tạo sẵn. Các câu còn lại dùng giọng tiếng Việt của máy nếu có. Nút 🔊 bật/tắt toàn bộ âm thanh.
- Chỉ nhận một ngón tay mỗi lần, nên lòng bàn tay chạm vào màn hình không làm tô lung tung.

## Cài lên điện thoại/tablet
- Android (Chrome): mở trang → menu ⋮ → *Thêm vào màn hình chính* / *Cài đặt ứng dụng*.
- iPhone/iPad (Safari): nút Chia sẻ → *Thêm vào MH chính*.

## Cấu trúc
| Đường dẫn | Nội dung |
|---|---|
| `index.html`, `styles.css` | Giao diện |
| `app.js` | Khung app: nút dùng chung, router, offline |
| `src/router.js` | Router theo hash: `#/` (trang chủ thế giới), `#/ve` và `#/ve/<id>` (tô màu), `#/ve-tu-do` (vẽ tự do), `#/ghep-hinh` và `#/ghep-hinh/<id>` (ghép hình), `#/nhan-biet` và `#/nhan-biet/tim` (vườn thú), `#/hoc-tap` (đếm số), `#/am-nhac` (đường dẫn cũ đến âm thanh thiên nhiên). Mỗi khu tải lần đầu khi bé vào |
| `src/shared/` | Dùng chung cho mọi khu: âm thanh và nhạc, giọng đọc tiếng Việt, màn khen, lưu tùy chọn |
| `src/zones/hub/` | Trang chủ: cảnh thế giới SVG (bố cục ngang và dọc) và danh sách ngôi nhà trong `world.js` |
| `src/zones/ve/` | Khu tô màu (Bé Vẽ Vui) |
| `src/zones/ve-tu-do/` | Giấy vẽ, cọ màu, tẩy và hoàn tác |
| `src/zones/nhan-biet/` | Khu Vườn Thú. Hình con vật là SVG vẽ trong `animals.js` (thêm con mới: thêm một mục vào danh sách) |
| `src/zones/am-nhac/` | Cảnh thiên nhiên và phát tiếng con vật |
| `src/zones/hoc-tap/` | Học đếm từ 1 đến 10 |
| `src/zones/ghep-hinh/` | Khu ghép hình. Tranh màu được vẽ ngay trên máy từ nét vẽ và file vùng tô (`src/shared/picture.js`) |
| `src/pages.js` | Định dạng file vùng tô (dùng chung cho app và công cụ build) |
| `data/drawings.js` | Danh sách tranh và danh mục |
| `assets/coloring/` | Tranh gốc (SVG/PNG) |
| `assets/pages/` | **Sinh tự động**: nét vẽ PNG đã làm sạch (tranh SVG được vẽ ra; tranh PNG được làm nét, bỏ khung cũ, thêm khung mới nếu bị cắt mép) + file vùng tô `.bin` |
| `assets/thumbs/` | **Sinh tự động**: ảnh nhỏ WebP cho trang chủ |
| `assets/icons/` | **Sinh tự động**: icon ứng dụng |
| `sw.js`, `manifest.webmanifest` | Chạy offline và cài như ứng dụng |
| `tools/` | Server dev và công cụ build tài nguyên |

### Vì sao mượt trên máy yếu
Các vùng tô của mỗi tranh được tính trước một lần trên máy tính (`tools/build.html`). Trên điện thoại, mở tranh chỉ cần tải nét vẽ và file vùng (~15 KB), còn mỗi lần chạm chỉ tô sẵn danh sách điểm ảnh của vùng đó và vẽ lại đúng ô chữ nhật của vùng. Trang chủ dùng ảnh nhỏ WebP (~10 KB/tranh, tổng 1,2 MB) thay vì ảnh gốc (11 MB).

## Chạy local
```
python tools/dev_server.py
```
Mở http://localhost:5173. Muốn thử trên điện thoại/tablet cùng Wi-Fi: chạy `python tools/dev_server.py 5173 lan` rồi mở `http://<IP máy tính>:5173` trên máy đó. Service worker không chạy trên localhost (để luôn thấy file mới); thêm `?sw=1` vào URL nếu muốn thử offline.

### Offline
Lần đầu mở app (có mạng), service worker lưu toàn bộ code của mọi khu và ảnh nhỏ của tất cả tranh. Sau đó không có mạng vẫn mở được trang chủ, danh sách tranh, Vẽ Tự Do và Vườn Thú. Tô màu và ghép hình cần nét vẽ + file vùng của tranh: tranh nào đã mở ít nhất một lần thì dùng offline được, tranh chưa mở thì hiện 😢 cạnh tên.

### Thêm khu mới
1. Tạo `src/zones/<tên>/<tên>.js` export `show(rest)` và `leave()`, thêm phần HTML của khu vào `index.html` (để `hidden`).
2. Đăng ký trong `app.js`: `registerZone("<tên>", () => import(...))`.
3. Trong `src/zones/hub/world.js`, đặt `route: "<tên>"` cho ngôi nhà tương ứng.
4. Thêm các file mới vào `SHELL_FILES` trong `sw.js` và tăng `APP_VERSION`.

## Thêm hoặc sửa tranh
1. Bỏ file vào `assets/coloring/` (PNG nét đen trên nền trắng, hoặc SVG với các vùng có `data-region`).
2. Thêm một dòng vào `colouringDrawings` trong `data/drawings.js` cho tranh xuất hiện ở cả Bé Vẽ Vui và Bé Ghép Hình (`id` không trùng).
3. Chạy `python tools/dev_server.py`, mở http://localhost:5173/tools/build.html, bấm **Build** (thêm `?only=id1,id2` để build vài tranh).
4. Tăng `ART_VERSION` trong `sw.js` để máy đã cài tải lại tranh mới (sửa code thì tăng `APP_VERSION`).
5. Commit cả các file sinh ra trong `assets/pages`, `assets/thumbs`, `assets/icons`.

## Deploy
Import repository vào Vercel (hoặc GitHub Pages). Không cần build command, thư mục gốc là trang web.

## Lưu ý về hình ảnh
Tranh SVG trong `assets/coloring` là minh họa vector đơn giản tạo riêng cho dự án; nhóm "Nhân vật" là mascot nguyên bản. Cảnh thế giới ở trang chủ (`world.js`) và 48 con vật ở Vườn Thú (`animals.js`) cũng là hình vẽ nguyên bản cho dự án. Nếu muốn đưa nhân vật có bản quyền vào bản phát hành công khai, cần có quyền sử dụng artwork phù hợp.

Bộ Tranh chi tiết sử dụng minh họa của Kulsoom Ayyaz trong *Coloring for Fun*, trang 2–31. Phần hình đã được tách khỏi tiêu đề, khung và chân trang in để tô trực tiếp trong ứng dụng. [Tài liệu gốc](https://drive.google.com/file/d/1nTWz4dG-gOZmq-9uUMrJ7clz3qIFJf9h/view?usp=sharing) · [Thông tin CC0 của Abby the Pup](https://www.abbythepup.com/about-us)

## Nguồn giọng đọc
Các clip trong `assets/voice/be.m4a` và lời gọi “Học tập” được tạo từ giọng tổng hợp huấn luyện trên bộ dữ liệu VAIS 1000. [Piper VAIS 1000](https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/vi/vi_VN/vais1000/medium/MODEL_CARD) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

Giọng đọc số trong `assets/voice/dem-so-vi.wav` là bản thu của Penn Zero MSSJ cho Lingua Libre. Các đoạn đã được cân âm lượng và giữ nguyên tốc độ đọc. [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) · [một](https://commons.wikimedia.org/wiki/File:LL-Q9199_(vie)-Penn_Zero_MSSJ-m%E1%BB%99t.wav), [hai](https://commons.wikimedia.org/wiki/File:LL-Q9199_(vie)-Penn_Zero_MSSJ-hai.wav), [ba](https://commons.wikimedia.org/wiki/File:LL-Q9199_(vie)-Penn_Zero_MSSJ-ba.wav), [bốn](https://commons.wikimedia.org/wiki/File:LL-Q9199_(vie)-Penn_Zero_MSSJ-b%E1%BB%91n.wav), [năm](https://commons.wikimedia.org/wiki/File:LL-Q9199_(vie)-Penn_Zero_MSSJ-n%C4%83m.wav), [sáu](https://commons.wikimedia.org/wiki/File:LL-Q9199_(vie)-Penn_Zero_MSSJ-s%C3%A1u.wav), [bảy](https://commons.wikimedia.org/wiki/File:LL-Q9199_(vie)-Penn_Zero_MSSJ-b%E1%BA%A3y.wav), [tám](https://commons.wikimedia.org/wiki/File:LL-Q9199_(vie)-Penn_Zero_MSSJ-t%C3%A1m.wav), [chín](https://commons.wikimedia.org/wiki/File:LL-Q9199_(vie)-Penn_Zero_MSSJ-ch%C3%ADn.wav), [mười](https://commons.wikimedia.org/wiki/File:LL-Q9199_(vie)-Penn_Zero_MSSJ-m%C6%B0%E1%BB%9Di.wav)

Vị trí từng đoạn được khai báo trong `src/shared/voice-clips.js` và `src/shared/learning-clips.js`.

## Nguồn tiếng con vật

Các tệp trong `assets/nature/` dùng bản MP3 do Wikimedia Commons chuyển mã từ bản thu gốc.

| Con vật | Bản thu và tác giả | Giấy phép |
|---|---|---|
| Chó | [Barking of a dog](https://commons.wikimedia.org/wiki/File:Barking_of_a_dog.ogg) – Amada44 | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Mèo | [Meow](https://commons.wikimedia.org/wiki/File:Meow.ogg) – Dan Crosby | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Bò | [Mudchute cow 1](https://commons.wikimedia.org/wiki/File:Mudchute_cow_1.ogg) – Secretlondon | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Cừu | [Sheep bleating](https://commons.wikimedia.org/wiki/File:Sheep_bleating.ogg) – earthcalling | Phạm vi công cộng |
| Gà | [Rooster crowing](https://commons.wikimedia.org/wiki/File:Rooster_crowing.oga) – Georgethewriter | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Vịt | [Ducks snatching](https://commons.wikimedia.org/wiki/File:Ducks_snatching.ogg) – Bert76 | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Ếch | [Wood Frogs calling in spring](https://commons.wikimedia.org/wiki/File:Wood_Frogs_calling_in_spring.ogg) – D. Gordon E. Robertson | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Cú | [Northern hawk owl](https://commons.wikimedia.org/wiki/File:Northern_hawk_owl.ogg) – Jamescandless | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
