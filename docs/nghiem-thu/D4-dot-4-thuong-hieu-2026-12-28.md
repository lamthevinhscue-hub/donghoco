# D4 đợt 4 · Bản tiếng Anh cho tám thương hiệu · Vòng 2

## Phạm vi

Dịch tiêu đề, đoạn giới thiệu, toàn bộ thân bài Markdown và nhãn nguồn theo mẫu thương hiệu EN hiện hành. Giữ nguyên 26 URL nguồn theo thứ tự của từng bài gốc. Giữ nguyên các bài tiếng Việt. Các khối frontmatter riêng của bố cục tiếng Việt, gồm dòng thời gian, bộ sưu tập, đối chiếu và nhận định sưu tầm, nằm ngoài phạm vi hiển thị EN.

| Thương hiệu | Đường dẫn tiếng Việt | Đường dẫn tiếng Anh |
| --- | --- | --- |
| De Bethune | `/thuong-hieu/de-bethune/` | `/en/brands/de-bethune/` |
| Doxa | `/thuong-hieu/doxa/` | `/en/brands/doxa/` |
| Eterna | `/thuong-hieu/eterna/` | `/en/brands/eterna/` |
| F.P. Journe | `/thuong-hieu/fp-journe/` | `/en/brands/fp-journe/` |
| Franck Muller | `/thuong-hieu/franck-muller/` | `/en/brands/franck-muller/` |
| Frédérique Constant | `/thuong-hieu/frederique-constant/` | `/en/brands/frederique-constant/` |
| Girard-Perregaux | `/thuong-hieu/girard-perregaux/` | `/en/brands/girard-perregaux/` |
| Glashütte Original | `/thuong-hieu/glashuette-original/` | `/en/brands/glashuette-original/` |

## Quyết định biên tập

| Bài | Chi tiết và lý do |
| --- | --- |
| Doxa | Gắn kết luận màu cam dễ đọc nhất ở độ sâu với nghiên cứu làm cơ sở cho SUB 300. Bài Việt không cho biết điều kiện thử để suy rộng kết quả ra mọi môi trường lặn. |
| Eterna | Bỏ từ “mọi” trong đoạn giới thiệu và bỏ ý bao quát toàn bộ trong thân bài, giữ phạm vi ảnh hưởng đối với bộ máy tự động Thụy Sĩ. Bài gốc mô tả tác động của sáng chế đối với ngành, không nêu bằng chứng rằng mọi bộ máy tự động đều dùng kết cấu này. |
| F.P. Journe | Dùng “movements in solid 18-carat gold” theo thân bài và bỏ “hoàn toàn” khỏi đoạn giới thiệu, vì bài gốc không xác định từng linh kiện làm bằng vật liệu gì. Giữ vai trò thiết kế cá nhân của François-Paul Journe và diễn đạt việc chế tạo ở cấp nhà chế tác, vì câu gốc không xác định ông trực tiếp gia công từng bộ máy. Giữ việc phục chế đồng hồ cổ là con đường học nghề được kể trong bài và bỏ vế phủ định về trường lớp, vì thân bài không nêu thông tin về quá trình đào tạo chính quy. |
| Frédérique Constant | Bỏ xếp hạng “hãng trẻ nhất” vì cùng đợt có Franck Muller (1992), F.P. Journe (1999) và De Bethune (2002), đều thành lập sau năm 1988. Dùng “Manufacture models” để giữ giới hạn về bộ máy tự phát triển ở cấp mẫu đồng hồ, phù hợp với việc bài cũng nêu FC-910 trên dòng Heart Beat và khuyên tra mã calibre của mẫu cụ thể. |

## Sửa lỗi kiểm tra vòng 1

Log build vòng 1 ghi nhận bộ kiểm nhầm “Chronomètre” và “Frédérique” trong tên hiển thị ở trang F.P. Journe, trang Frédérique Constant và danh mục thương hiệu EN. Thêm đúng ba tên đầy đủ `Chronomètre Bleu`, `Chronomètre à Résonance` và `Frédérique Constant` vào danh sách ngoại lệ trong `scripts/check-english-launch.mjs`. Ca hồi quy xác nhận tên đầy đủ qua kiểm tra, còn phần tên đứng riêng và chữ Việt đặt cạnh tên vẫn bị phát hiện.

## Bàn giao

Tám bài EN mới, tám cặp đường dẫn hai chiều có dấu gạch chéo cuối trong `src/i18n/contentRoutes.ts`, biên bản này và ngoại lệ tên riêng kèm ca hồi quy. Build và nghiệm thu độc lập bằng Claude Code do controller thực hiện.
