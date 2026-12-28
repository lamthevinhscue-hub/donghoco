# D4 đợt 2 · Bản tiếng Anh cho tám thương hiệu

Ngày 28/12/2026. Bản nền là `2a5176589d87990e92f6aea030b00926276e4a75`, đã đối chiếu với đầu nhánh `origin/main` trên GitHub trước khi sửa. Bản dịch đợt 2 chờ nghiệm thu độc lập.

| Thương hiệu | Đường dẫn tiếng Anh |
| --- | --- |
| A. Lange & Söhne | `/en/brands/a-lange-soehne/` |
| Alpina | `/en/brands/alpina/` |
| Arnold & Son | `/en/brands/arnold-and-son/` |
| Baume & Mercier | `/en/brands/baume-et-mercier/` |
| Beijing Watch Factory | `/en/brands/beijing-watch-factory/` |
| Bell & Ross | `/en/brands/bell-and-ross/` |
| Breitling | `/en/brands/breitling/` |
| Bvlgari | `/en/brands/bvlgari/` |

## Phạm vi và quyết định biên tập

Giữ cấu trúc bài thương hiệu EN hiện hành, dịch thân bài và nhãn nguồn, giữ nguyên 23 URL nguồn và thứ tự. Bản Việt và các bài EN của đợt 1 giữ nguyên. Các khối timeline, đối chiếu và nhận định chỉ có ở bố cục Việt như trong đợt 1.

| Bài | Chi tiết cần Claude đối chiếu |
| --- | --- |
| A. Lange & Söhne | Dùng “descendant” cho Walter Lange vì chưa đối chiếu bậc quan hệ trong bản Việt. Giữ nhận diện cầu máy German silver, lược phần đối chiếu vật liệu mạ và mô tả bánh lắc vàng có vân tay vì cách mô tả cụ thể cần kiểm nguồn. Giữ cơ chế số nhảy của Zeitwerk, bỏ khẳng định duy nhất trên thế giới. |
| Alpina | Giữ mốc 1938 và bốn yêu cầu của Alpina 4. Gán sáng kiến cho hãng, lược việc gán trực tiếp cho Gottlieb Hauser ở mốc này vì chưa xác minh. Giữ tên Hauser ở phần thành lập. |
| Beijing Watch Factory | Giữ mốc thành lập và danh sách năng lực kỹ thuật. Lược khẳng định “nơi duy nhất ở Trung Quốc” trong thân bài và so sánh tuyệt đối về độ phức tạp ở đoạn giới thiệu vì cần bằng chứng so sánh toàn ngành. |
| Breitling | Giữ cơ chế nút bấm thứ hai, bằng sáng chế và COSC cho B01/B20. Diễn đạt bố trí nút là kiểu chuẩn phổ biến, tránh khẳng định áp dụng cho mọi chronograph. Tạm lược nhãn “in-house” cho cả cặp do cần phân biệt nguồn gốc từng máy. |
| Bvlgari | Giữ chín kỷ lục và thông số 1,70 mm. Ghi các kỷ lục Ultra COSC ở thời điểm thiết lập vì chưa kiểm tra vị trí hiện tại. |

## Phạm vi bàn giao

Tám bài EN mới, `src/i18n/contentRoutes.ts`, `scripts/check-english-launch.mjs` và biên bản này. Bộ kiểm tiếng Anh được bổ sung ngoại lệ đúng tên đầy đủ “Léon Breitling” vì nhãn nguồn tiếng Anh bị nhận nhầm là tiếng Việt. Phép tự kiểm xác nhận câu có tiếng Việt cạnh tên vẫn bị phát hiện. Sau khi gộp, số bài thương hiệu EN dự kiến tăng từ 17 lên 25 trên 73. Còn 48 bài thuộc các đợt 3–8.

## Kiểm tra của Codex

- Build đầy đủ sau khi sửa bộ kiểm thoát mã 0. Astro check có 0 lỗi, 0 cảnh báo và 7 gợi ý. Quét 376 trang HTML và 28.647 liên kết, không phát hiện liên kết nội bộ hỏng.
- Cả 16 trang có canonical đúng, hreflang hai chiều, x-default, nút chuyển ngôn ngữ và địa chỉ trong sitemap. Tám bài có liên kết từ danh mục thương hiệu EN. Đã đối chiếu đủ 23 URL nguồn, chưa mở lại nội dung từng nguồn.
- Chưa commit, chưa push. Claude Code chờ đăng nhập CLI để nghiệm thu độc lập.
