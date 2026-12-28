# D4 đợt 8 · Bản tiếng Anh cho tám thương hiệu · Vòng 2

## Phạm vi

Dịch tiêu đề, đoạn giới thiệu, toàn bộ thân bài Markdown và nhãn nguồn theo mẫu thương hiệu EN hiện hành. Giữ nguyên 27 URL nguồn theo thứ tự trong từng bài. Các khối frontmatter riêng của bố cục tiếng Việt, gồm dòng thời gian, bộ sưu tập, bảng đối chiếu, nhãn riêng và nhận định sưu tầm, nằm ngoài phạm vi hiển thị EN.

| Thương hiệu | Đường dẫn tiếng Việt | Đường dẫn tiếng Anh |
| --- | --- | --- |
| Stowa | `/thuong-hieu/stowa/` | `/en/brands/stowa/` |
| Swatch | `/thuong-hieu/swatch/` | `/en/brands/swatch/` |
| Timex | `/thuong-hieu/timex/` | `/en/brands/timex/` |
| Tissot | `/thuong-hieu/tissot/` | `/en/brands/tissot/` |
| Universal Genève | `/thuong-hieu/universal-geneve/` | `/en/brands/universal-geneve/` |
| Urwerk | `/thuong-hieu/urwerk/` | `/en/brands/urwerk/` |
| Vostok | `/thuong-hieu/vostok/` | `/en/brands/vostok/` |
| Voutilainen | `/thuong-hieu/voutilainen/` | `/en/brands/voutilainen/` |

## Quyết định biên tập

| Bài | Chi tiết và lý do |
| --- | --- |
| Stowa | Đoạn về Antea giữ mốc 1937, khoảng thời gian gần chín mươi năm và sự kế thừa thiết kế Bauhaus. Bản EN diễn đạt đây là một truyền thống thiết kế vì bài gốc không đưa ra lịch sử sản xuất theo từng giai đoạn để xác nhận tính liên tục. |
| Swatch | Đoạn về tác động của Sistem51 giữ ý công nghệ này làm đồng hồ cơ Thụy Sĩ dễ mua hơn. Bỏ mức so sánh “chưa từng thấy” vì bài gốc không nêu giá hay phạm vi so sánh lịch sử. |
| Timex | Đoạn giới thiệu và đề mục Marlin dùng “affordable” cho “rẻ nhất” vì bài gốc không có khảo sát giá trên toàn thị trường. |
| Tissot | Đoạn giới thiệu giữ vai trò đưa đồng hồ Thụy Sĩ đến đông đảo người mua và gọi Tissot là một cửa ngõ phổ biến. PRX được mô tả là một trong những dòng được săn tìm nhất của hãng. Bài gốc không nêu số liệu đối chiếu về độ phủ, mức phổ biến hoặc nhu cầu để xác lập các vị trí đứng đầu. |
| Tissot | Phần triết lý giữ ý T-Touch và Powermatic 80 được bán ở mức giá dễ tiếp cận. Bỏ từ “luôn” vì bài gốc không nêu giá của mọi phiên bản. |
| Tissot | Ví dụ từ tối thứ Sáu đến sáng thứ Hai nêu điều kiện đồng hồ còn đủ cót và mô tả khả năng chạy liên tục. Mức trữ cót không tự bảo đảm độ chính xác của đồng hồ. |
| Tissot | Đề mục “Calibre in-house tiêu biểu” được dịch thành “Signature calibre” để khớp với phần giải thích ngay bên dưới về calibre độc quyền phát triển trên nền ETA 2824. |
| Vostok | Đoạn giới thiệu áp dụng cùng mức dè dặt như thân bài cho nguyên lý dùng áp lực nước để siết kín vỏ. Bài gốc nói cơ chế này được ghi nhận rộng rãi nhưng chưa đối chiếu với tài liệu nhà máy. |
| Vostok | Đoạn kết giữ bối cảnh hạn chế chế tạo và sự khác biệt về cách giải bài toán của Rolex và Blancpain. Bỏ khẳng định về vai trò của ngân sách nghiên cứu và mức đối lập tuyệt đối vì bài gốc không nêu số liệu ngân sách hay phân tích kỹ thuật đối chiếu. |

## Kiểm tra tên riêng

Log build vòng 1 báo nhầm “Gérald” trong nhãn nguồn của bài Universal Genève. Bản EN giữ nguyên “Gérald Genta” có dấu. `scripts/check-english-launch.mjs` kiểm tra hồi quy cho đúng tên đầy đủ, cho “Gérald” đứng riêng và cho văn bản tiếng Việt đặt cạnh tên đầy đủ.

## Bàn giao

Tám bài EN mới và tám cặp đường dẫn hai chiều có dấu gạch chéo cuối trong `src/i18n/contentRoutes.ts`. Controller phụ trách build và nghiệm thu độc lập bằng Claude Code.
