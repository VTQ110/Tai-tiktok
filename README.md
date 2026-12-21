# Tải TikTok

Webapp tải video TikTok không logo, bản HD, nhạc MP3 và ảnh slideshow.

- Bản chạy qua máy chủ Netlify (ổn định, khuyên dùng): xem link trên trang Netlify của repo này
- Bản GitHub Pages (gọi thẳng tikwm, có thể bị chặn ở một số mạng): https://vtq110.github.io/Tai-tiktok/

## Đưa lên Netlify (miễn phí, làm trên điện thoại được)

1. Vào app.netlify.com → Sign up / Log in with GitHub.
2. Add new project → Import an existing project → GitHub → chọn `Tai-tiktok`.
3. Giữ nguyên mọi thiết lập, bấm Deploy.

Thư mục `netlify/edge-functions` chứa 2 hàm:
- `/api/info` — hỏi tikwm.com lấy thông tin video (từ máy chủ, không bị chặn theo mạng người dùng)
- `/api/dl` — tải file từ CDN TikTok và trả về kèm tên file (chỉ cho phép máy chủ của TikTok/tikwm)

Chỉ tải nội dung bạn có quyền sử dụng và ghi nguồn tác giả khi đăng lại.
