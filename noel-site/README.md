# Cây thông ánh sáng · Giáng sinh

Trang web tĩnh (HTML + CSS + JavaScript thuần, không cần build, không cần thư viện).

**Cách chơi:** kéo chuột (hoặc vuốt trên điện thoại) để xoay, các vệt sáng vẽ nên cây thông. Khi cây sáng hoàn chỉnh, ông già Noel cưỡi tuần lộc bay ngang màn hình từ trái sang phải và thả hộp quà xuống giữa màn hình. Bấm vào hộp để xem món quà và lá thư. Mỗi lần mở web chỉ nhận được 1 phần quà, tải lại trang để nhận quà khác.

## Cấu trúc thư mục

```
noel-site/
├── index.html        # trang chính
├── css/
│   └── style.css     # giao diện, hoạt ảnh hộp quà, thẻ thư
├── js/
│   ├── config.js     # ✏️ SỬA QUÀ, THƯ, TỐC ĐỘ, CHỮ HIỂN THỊ Ở ĐÂY
│   ├── tree.js       # cây thông bằng vệt sáng, xoay bằng chuột
│   ├── santa.js      # ông già Noel, tuần lộc và hộp quà rơi xuống
│   └── main.js       # tuyết rơi, thư, hộp quà
├── assets/
│   └── favicon.svg
├── .nojekyll         # để GitHub Pages không xử lý Jekyll
└── README.md
```

## Chỉnh nội dung

Mở `js/config.js`:

- `gifts`: danh sách quà, mỗi quà gồm `emoji` và `name`.
- `letters`: danh sách thư gồm `title`, `body` (dùng `\n` để xuống dòng) và `from`.
- `turnsToComplete`: số vòng xoay để cây sáng đủ (mặc định 2.5).
- `santaDurationSec`: thời gian ông già Noel bay ngang màn hình.
- `giftLandAt`: vị trí hộp quà rơi (0.5 là giữa màn hình theo chiều cao).
- `texts`: các dòng chữ hiển thị.

## Chạy thử trên máy

Mở thẳng `index.html` bằng trình duyệt. Hoặc chạy server nhỏ:

```bash
cd noel-site
python3 -m http.server 8080
# mở http://localhost:8080
```

## Deploy (đều miễn phí, đây là site tĩnh)

**Netlify (nhanh nhất):** vào https://app.netlify.com/drop rồi kéo thả cả thư mục `noel-site` vào.

**GitHub Pages:**
1. Tạo repo, đẩy toàn bộ nội dung thư mục `noel-site` lên nhánh `main`.
2. Vào Settings → Pages → Source: chọn nhánh `main`, thư mục `/ (root)`.
3. Sau ít phút web có địa chỉ `https://<tên-bạn>.github.io/<tên-repo>/`.

**Vercel:** cài `npm i -g vercel`, vào thư mục `noel-site` rồi chạy `vercel --prod` (Framework: Other, không cần build command).

**Cloudflare Pages:** tạo project, chọn Direct Upload và tải thư mục lên (không cần build command).

**Server riêng (Nginx/Apache):** chép toàn bộ thư mục vào thư mục web, ví dụ `/var/www/noel`.

> Font chữ được tải từ Google Fonts. Nếu offline, trình duyệt tự dùng font dự phòng.
