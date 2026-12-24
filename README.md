# Kỉ niệm 2026

Album slide cho Giáng sinh: bìa, 12 tháng, Story 2026, cây thông treo ảnh. Chỉ có ảnh, video và tên tháng, không có lời. Next.js (App Router), không có BE.

## Chạy bằng Next.js

Toàn bộ ảnh, video và story đã nằm sẵn trong `public/album`, không cần tải thêm gì.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # xuất HTML tĩnh ra thư mục out/
npm run preview    # xem thử bản trong out/
```

Muốn xem nhanh mà không cài gì: mở `Mo-album.html` bằng Chrome.

Mở trên iPhone cùng Wi-Fi: `npm run dev -- -H 0.0.0.0`, rồi vào `http://<IP của MacBook>:3000`.

## Ảnh nằm ở đâu

Album có sẵn nằm trong `public/album`: ảnh gốc của trang, video nén nhẹ hơn, `story/` là 32 story xếp theo ngày đăng, và `album.js` ghi tháng, thứ tự. Đây là bản chụp ngày 24/12/2026, sửa trên trang Claude sau đó thì không tự cập nhật vào đây.

Ảnh thêm khi chạy Next.js lưu trong IndexedDB của trình duyệt, không gửi đi đâu. Vì vậy:

- Mỗi máy, mỗi trình duyệt, mỗi địa chỉ (localhost, IP, tên miền) có một album riêng.
- Safari có thể xoá dữ liệu của trang không được mở trong khoảng 7 ngày.
- "Xoá" một ảnh có sẵn chỉ ẩn nó trong trình duyệt này, file trong `public/album` vẫn còn.
- Không còn nút thêm ảnh cả năm, nút sao lưu và nút "Sửa tháng này". Tháng chưa có ảnh thì vẫn có nút thêm. Phần sao lưu còn trong `src/store/indexeddb.ts` (`backup`), chỉ là chưa có nút nào gọi.

Ảnh được thu về tối đa 1800 px và đổi sang JPEG. Video được đổi sang MP4 (H.264, rộng tối đa 720 px, dài tối đa 3 phút) ngay trong trình duyệt. Vị trí chụp trong file gốc không được giữ lại.

Đổi video cần WebCodecs, chỉ có ở `localhost` hoặc `https`. Mở qua `http://<IP>` thì thêm ảnh được nhưng không thêm được video.

## Sửa ở đâu

| Muốn đổi | File |
| --- | --- |
| Màu nền và loài hoa từng tháng | `src/album/months.ts` |
| Cách xếp ảnh | `src/album/collage.ts` |
| Màu, chữ, bố cục | `src/album/album.css` |
| Thu nhỏ ảnh, đọc ngày chụp, HEIC | `src/album/photo.ts` |
| Đổi video sang MP4, ảnh bìa | `src/album/video.ts` |
| Phát video, bật tắt tiếng | `src/album/Clip.tsx` |
| Thứ tự, tháng của ảnh và story có sẵn | `public/album/album.js` |
| Cảnh Noel ở trang bìa: rừng, cây thông, đèn | `src/album/CoverScene.tsx`, hình cây ở `src/album/pine.ts` |
| Tạo bản nhỏ 480 px và 800 px cho ảnh có sẵn (chạy `npm run anh` sau khi thêm ảnh vào `public/album`) | `scripts/thu-nho-anh.mjs` |
| Tải ảnh trước theo nhóm bốn tháng khi lướt | `BATCHES` trong `src/album/Album.tsx` |
| Trình duyệt giữ ảnh, video, nhạc bao lâu khi deploy lên Vercel (đang là 1 ngày, đổi ảnh mà giữ nguyên tên file thì người xem cũ có thể thấy ảnh cũ thêm một lúc) | `vercel.json` |
| Ảnh hiện lần lượt khi lướt: lúc bắt đầu ở `reveal.ts`, tốc độ ở `album.css` (`arrive`) | `src/album/reveal.ts` |
| Nhạc nền: đổi bài thì thay `public/nhac/giang-sinh.m4a` | `src/album/music.ts` |
| Hai bạn chibi ở trang bìa | `src/album/Couple.tsx` |
| Chó mèo chạy nhảy ở trang bìa | `src/album/Pets.tsx`, tốc độ và chỗ đứng ở `.pet` trong `album.css` |
| Tuyết rơi (số bông, tốc độ, gió) | `src/album/Snow.tsx` |
| Trang Story 2026 | `src/album/StorySlide.tsx` |
| Tên hai bạn ở trang bìa | `NAMES` trong `src/album/options.ts` |
| Lời dưới từng tháng và trang Story | `CAPTIONS`, `STORY_CAPTION` trong `src/album/options.ts` |
| Hình chibi từng tháng | `src/album/chibi/`, gắn vào tháng ở `months.ts` |
| Ông già Noel, tuần lộc, trăng, sao, mây ở trang cuối | `src/album/NightSky.tsx`, tốc độ ở `.sky` trong `album.css` |
| Lời nhắn ở trang cuối | `LETTER` trong `src/album/options.ts` |
| Hiện lại lời từng tháng, tên ở bìa, lời nhắn cuối | đổi `WORDS` thành `true` trong `src/album/options.ts` |
| Nơi lưu (thay bằng API của bạn) | viết một `Store` khác theo `src/album/types.ts`, thay ở `src/app/page.tsx` |

`Mo-album.html` là bản dựng sẵn, không đổi theo khi bạn sửa code. Muốn có bản mới thì dùng `npm run build`.

Font Phudu, Be Vietnam Pro và Patrick Hand theo giấy phép OFL. `heic-to` theo LGPL-3.0, `mediabunny` theo MPL-2.0, cả hai chỉ tải khi cần.

Trong `public/album` là ảnh riêng của hai bạn. Đưa project lên GitHub công khai hay deploy là đưa cả ảnh lên.
# noel-2026
# noel-2026
