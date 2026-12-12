// ====================================================
// KHO DỮ LIỆU CÂU HỎI (Bạn chỉ cần sửa file này thôi)
// ====================================================

const QUESTION_BANK = [
  {
    "q": "Hãy chọn câu trả lời đúng.\nNguồn gốc của chủ nghĩa duy tâm?",
    "a": "Do hạn chế của nhận thức của con người về thế giới và sự phân chia giai cấp và sự tách rời đối lập giữa lao động trí óc và lao động chân tay trong xã hội có giai cấp đối kháng."
  },
  {
    "q": "Phép biện chứng thực sự mang tính khoa học là",
    "a": "Phép biện chứng duy vật."
  },
  {
    "q": "Ở Hy lạp cổ đại, thuật ngữ triết học có nghĩa là gì?",
    "a": "Yêu mến sự thông thái."
  },
  {
    "q": "Chọn câu trả lời đúng.\nTriết học ra đời",
    "a": "trong xã hội chiếm hữu nô lệ (vào khoảng từ thế kỷ VIII đến thế kỷ VI trước công nguyên)."
  },
  {
    "q": "Luận điểm nào sau đây KHÔNG thể hiện quan điểm của Triết học Mác – Lênin về triết học trong mối quan hệ với khoa học?",
    "a": "Mọi triết học đều là khoa học."
  },
  {
    "q": "Ph.Ăngghen đã đánh giá phương pháp siêu hình là:",
    "a": "Chỉ thấy cây mà không thấy rừng"
  },
  {
    "q": "Ba hình thức lịch sử cơ bản của chủ nghĩa duy vật là",
    "a": "chủ nghĩa duy vật chất phác, chủ nghĩa duy vật siêu hình và chủ nghĩa duy vật biện chứng."
  },
  {
    "q": "Hãy chọn phương án đúng nhất để hoàn thành câu.\nVấn đề cơ bản của triết học là vấn đề",
    "a": "mối quan hệ giữa tư duy và tồn tại."
  },
  {
    "q": "Các hình thức cơ bản của phép biện chứng là",
    "a": "Ba hình thức: phép biện chứng chất phác thời cổ đại, phép biện chứng duy tâm cổ điển Đức và phép biện chứng duy vật của chủ nghĩa Mác - Lênin."
  },
  {
    "q": "Triết học được coi là “khoa học của các khoa học” ở giai đoạn nào?",
    "a": "Từ thời cổ đại đến triết học cổ điển Đức."
  },
  {
    "q": "Đặc điểm nào sau đây KHÔNG phải tính chất của Triết học Mác – Lênin?",
    "a": "Tính khép kín"
  },
  {
    "q": "Đặc điểm nào sau đây không thuộc về chủ nghĩa duy vật biện chứng?",
    "a": "Củng cố thế giới quan duy vật mà thời cận đại đã xác lập."
  },
  {
    "q": "Thực tiễn cách mạng của giai cấp vô sản thế kỷ XIX đã chứng minh điều gì?",
    "a": "Giai cấp vô sản xuất hiện trên vũ đại lịch sử không chỉ có sứ mệnh lịch sử là “kẻ phá hoại” chủ nghĩa tư bản mà còn là lực lượng tiên phong trong cuộc đấu tranh cho nền dân chủ và tiến bộ xã hội."
  },
  {
    "q": "Cơ sở chủ yếu nhất cho sự ra đời của Triết học Mác -Lênin là",
    "a": "Thực tiễn cách mạng của giai cấp vô sản"
  },
  {
    "q": "Tính nhân đạo cộng sản của triết học Mác – Lênin có nghĩa là",
    "a": "Đây là lí luận khoa học xuất phát từ con người, vì mục tiêu giải phóng con người, trước hết là giải phóng giai cấp công nhân, nhân dân lao động khỏi mọi sự áp bức bóc lột, phát triển tự do, toàn diện con người."
  },
  {
    "q": "Tiền đề lý luận của chủ nghĩa Mác -Lênin là",
    "a": "Triết học cổ điển Đức, Kinh tế chính trị học cổ điển Anh và Chủ nghĩa xã hội không tưởng Anh và Pháp."
  },
  {
    "q": "Trong các tác phẩm kinh điển sau đây, tác phẩm nào được đánh giá là văn kiện đầu tiên có tính cương lĩnh của chủ nghĩa Mác, thể hiện sự chín muồi về mặt thế giới quan mới của C.Mác và Ph.Ăngghen:",
    "a": "Tuyên ngôn của Đảng cộng sản (1848)."
  },
  {
    "q": "Thời kỳ C.Mác và Ph.Ăngghen bổ sung và phát triển toàn diện lý luận triết học là",
    "a": "Giai đoạn 1848 -1895"
  },
  {
    "q": "Tại sao có giai đoạn Lênin trong sự phát triển triết học Mác?",
    "a": "Tại vì thực tiễn của xã hội những năm cuối thế kỉ XIX đầu thế kỷ XX đòi hỏi phải bảo vệ và phát triển chủ nghĩa Mác nói chung, triết học Mác nói riêng và Lênin không chỉ nắm bắt mà còn có khả năng đáp ứng được những yêu cầu đó của thực tiễn."
  },
  {
    "q": "Luận điểm sau đây của C.Mác và Ph.Ăngghen nhận định về điều gì?\n“Giai cấp tư sản, trong quá trình thống trị giai cấp chưa đầy một thế kỷ, đã tạo ra những lực lượng sản xuất nhiều hơn và đồ sộ hơn lực lượng sản xuất của tất cả các thế hệ trước khi gộp lại”",
    "a": "Nhận định về tính hơn hẳn của phương thức sản xuất tư bản chủ nghĩa so với phương thức sản xuất phong kiến."
  },
  {
    "q": "Bộ nhớ ngoài của máy tính là thiết bị nào sau đây?",
    "a": "Đĩa DVD"
  },
  {
    "q": "Thiết bị ra của hệ thống máy tính là?",
    "a": "Màn hình"
  },
  {
    "q": "Đơn vị thực hiện các phép tính số học và logic trong CPU là gì?",
    "a": "ALU"
  },
  {
    "q": "Phần mềm nào sau đây là phần mềm hệ thống?",
    "a": "Hệ điều hành Windows"
  },
  {
    "q": "Thông tin được truyền và lưu trữ bên trong máy tính dưới dạng nào?",
    "a": "Nhị phân"
  },
  {
    "q": "Trong máy tính, phần cứng nào sau đây đóng vai trò điều khiển hầu hết các thiết bị khác?",
    "a": "Bộ vi xử lý trung tâm."
  },
  {
    "q": "Để đọc một dữ liệu thì CPU cần xác định những thông tin nào của dữ liệu?",
    "a": "Nội dung, địa chỉ"
  },
  {
    "q": "Thiết bị nào sau đây có thể vừa là thiết bị vào, vừa là thiết bị ra?",
    "a": "Màn hình cảm ứng"
  },
  {
    "q": "Bộ nhớ đệm trong CPU được gọi là gì?",
    "a": "Cache"
  },
  {
    "q": "Phát biểu nào đúng về tác dụng của bộ nhớ ROM?",
    "a": "Lưu các lệnh khởi động máy tính"
  },
  {
    "q": "Số nhị phân (11110)₂ tương đương với số nào trong hệ thập phân?",
    "a": "30"
  },
  {
    "q": "Bộ xử lý trung tâm CPU là viết tắt của cụm từ nào?",
    "a": "Central Processing Unit"
  },
  {
    "q": "Hệ thống Bus máy tính không có chức năng nào sau đây?",
    "a": "Lưu trữ dữ liệu"
  },
  {
    "q": "BUS địa chỉ trong máy tính có chức năng gì?",
    "a": "Truyền các tín hiệu địa chỉ từ CPU, DMAC tới bộ nhớ và các thiết bị vào ra."
  },
  {
    "q": "Hệ điều hành thế hệ 2 là gì?",
    "a": "Hệ điều hành lô"
  },
  {
    "q": "Số 1011 trong hệ nhị phân được quy đổi thành số nào trong hệ thập phân?",
    "a": "11"
  },
  {
    "q": "Phát biểu nào đúng về tác dụng của bộ nhớ RAM?",
    "a": "Lưu các lệnh khởi động máy tính."
  },
  {
    "q": "Nơi lưu trữ lệnh chờ trung gian giữa bộ điều khiển (CU) và bộ số học – logic (ALU) là gì?",
    "a": "Các thanh ghi (Registers)"
  },
  {
    "q": "Bộ nhớ cache trong máy tính có vai trò gì?",
    "a": "Tăng tốc độ truy xuất dữ liệu cho CPU bằng cách lưu dữ liệu tạm thời gần CPU"
  },
  {
    "q": "Thành phần quan trọng nhất của máy tính là gì?",
    "a": "CPU"
  },
  {
    "q": "Hệ điều hành có vai trò gì với người sử dụng máy tính?",
    "a": "Hệ điều hành là hệ thống các chương trình phục vụ khai thác các tài nguyên của hệ thống tính toán."
  },
  {
    "q": "Phần mềm nào sau đây được coi đồng thời là phần mềm hệ thống?",
    "a": "File Manager"
  },
  {
    "q": "Việc trao đổi dữ liệu giữa các thành phần của CPU thông qua thành phần nào của máy tính?",
    "a": "Bus"
  },
  {
    "q": "Khi CPU thực hiện thao tác đọc dữ liệu từ bộ nhớ, cần xác định gì?",
    "a": "Địa chỉ dữ liệu"
  },
  {
    "q": "Bộ xử lý trung tâm CPU gồm những thành phần nào?",
    "a": "Bộ điều khiển (CU), bộ số học – logic (ALU), các thanh ghi"
  },
  {
    "q": "Đơn vị tính của bộ nhớ ngoài là gì?",
    "a": "Byte"
  },
  {
    "q": "Phát biểu nào SAI về hệ điều hành?",
    "a": "Hệ điều hành chuyên xử lý các lỗi phần cứng."
  },
  {
    "q": "Cổng LPT chủ yếu dùng cho chức năng gì?",
    "a": "Truyền dữ liệu văn bản"
  },
  {
    "q": "Cấu trúc nào của hệ điều hành tương thích với hệ thống phân tán?",
    "a": "Cấu trúc Client-Server"
  },
  {
    "q": "Khi thực hiện hoạt động in, máy in lấy các lệnh in ở đâu?",
    "a": "Buffer"
  },
  {
    "q": "Nêu các bước đọc cấu hình máy tính trên Windows bằng DirectX?",
    "a": "Mở Run, nhập dxdiag"
  },
  {
    "q": "Các kiểu kết nối không dây của chuột máy tính là gì?",
    "a": "Sóng radio, Bluetooth."
  },
  {
    "q": "Ưu điểm chính của hệ điều hành có cấu trúc theo lớp (layered) là gì?",
    "a": "Bảo mật thông tin tốt và dễ dàng kiểm soát lỗi"
  },
  {
    "q": "Hệ điều hành nào sau đây là hệ điều hành offline?",
    "a": "Hệ điều hành lô"
  },
  {
    "q": "Hệ điều hành nào sau đây là hệ điều hành máy chủ (Server)?",
    "a": "Windows NT."
  },
  {
    "q": "Khi xây dựng cấu hình máy tính, người thợ cần chú ý tới thông tin gì của các thiết bị?",
    "a": "Lựa chọn linh kiện có thông số phù hợp với mục đích sử dụng và khả năng tài chính."
  },
  {
    "q": "Thành phần nào sau đây không cần tháo rời khi nâng cấp RAM trên laptop?",
    "a": "Quạt tản nhiệt"
  },
  {
    "q": "Đối với PC, khi nào nên tiến hành bước lắp card đồ họa?",
    "a": "Sau khi kết nối dây cho mainboard"
  },
  {
    "q": "CPU là gì?",
    "a": "Bộ xử lý trung tâm"
  },
  {
    "q": "Thiết bị nào sau đây là thiết bị ngoại vi?",
    "a": "Chuột"
  },
  {
    "q": "Trong mô hình client-server, thành phần client thường thực hiện chức năng nào",
    "a": "Gửi yêu cầu đến server"
  },
  {
    "q": "Tại sao khi tháo lắp Laptop, người thợ cần cẩn thận và chi tiết và tuân thủ quy tắc?",
    "a": "Laptop cho cấu trúc nhỏ gọn, các linh kiện được sắp xếp theo một tuần tự nhất định."
  },
  {
    "q": "Ưu điểm chính của hệ điều hành kiểu máy ảo là gì?",
    "a": "Dễ dàng kiểm thử và cô lập lỗi"
  },
  {
    "q": "Hệ điều hành nào sau đây là có cấu trúc hệ điều hành theo lớp?",
    "a": "The OS/2"
  },
  {
    "q": "Màn hình là thiết bị gì?",
    "a": "Thiết bị ra"
  },
  {
    "q": "Cổng DVI dùng để kết nối tới thiết bị nào sau đây?",
    "a": "Màn hình"
  },
  {
    "q": "Hệ điều hành cấu trúc lớp được chia thành bao nhiêu lớp nhỏ?",
    "a": "6"
  },
  {
    "q": "Khi lắp CPU vào mainboard, điều nào sau đây là đúng?",
    "a": "Đảm bảo khớp đúng chiều với dấu định vị (tam giác hoặc notch)"
  },
  {
    "q": "Hệ điều hành là chương trình hoạt động giữa người dùng và bộ phận nào trong máy tính?",
    "a": "Phần cứng máy tính"
  },
  {
    "q": "Thiết bị nào sau đây là thiết bị vào?",
    "a": "Bàn phím"
  },
  {
    "q": "Màn hình LCD có cấu tạo mấy lớp?",
    "a": "6"
  },
  {
    "q": "Lớp thấp nhất trong hệ điều hành theo cấu trúc lớp là gì?",
    "a": "Phần cứng"
  },
  {
    "q": "Một máy in văn phòng thường được kết nối với máy tính thông qua cổng nào?",
    "a": "USB"
  },
  {
    "q": "Việc trao đổi dữ liệu giữa thiết bị ngoại vi và máy tính được thực hiện thông qua?",
    "a": "Cổng kết nối"
  },
  {
    "q": "Trong quá trình lắp laptop, lớp keo nào cần được tra giữa CPU và tản nhiệt?",
    "a": "Keo nhiệt"
  },
  {
    "q": "Ở cấu trúc máy ảo, hệ điều hành giao tiếp với phần cứng máy tính như thế nào?",
    "a": "Hệ điều hành giao tiếp với phần cứng máy tính thông qua máy ảo."
  },
  {
    "q": "Thiết bị nào sau đây là thiết bị lưu trữ di động?",
    "a": "USB"
  },
  {
    "q": "Ma trận chính trong bàn phím máy tính là gì?",
    "a": "Là ma trận gồm các dây hàng và dây cột giao nhau nhưng không tiếp xúc với nhau"
  },
  {
    "q": "Hệ điều hành thế hệ thứ 4 ra đời vào năm nào?",
    "a": "1980"
  },
  {
    "q": "Hệ điều hành nào thịnh hành cho tới ngày nay?",
    "a": "Phân chia thời gian"
  },
  {
    "q": "Số thập phân 25 tương đương với số nào trong hệ nhị phân?",
    "a": "11001"
  },
  {
    "q": "RAM là viết tắt của cụm từ nào?",
    "a": "Random Access Memory."
  },
  {
    "q": "Cấu trúc của một phần mềm gồm những thành phần nào?",
    "a": "Thuật toán, chương trình, cơ sở dữ liệu"
  },
  {
    "q": "Triết học ra đời ở những trung tâm văn minh lớn nào?",
    "a": "Trung Quốc cổ đại, Ấn Độ cổ đại và Hy lạp – La mã cổ đại."
  },
  {
    "q": "Phương pháp siêu hình là phương pháp",
    "a": "Nhận thức đối tượng ở trạng thái cô lập, tách rời và trong trạng thái tĩnh, nếu có biến đổi thì chỉ là sự biến đổi về số lượng."
  },
  {
    "q": "Hãy chọn phương án đúng nhất để hoàn thành câu.\nThế giới quan là quan niệm của con người về",
    "a": "thế giới và vị trí của con người trong thế giới đó."
  },
  {
    "q": "Điền vào chỗ trống:\nDạng tri thức lý luận xuất hiện sớm nhất trong lịch sử các loại hình lý luận của nhân loại, đó là",
    "a": "Triết học"
  },
  {
    "q": "Ở Trung Quốc cổ đại, thuật ngữ triết học có nghĩa là gì?",
    "a": "Sự biểu hiện cao của trí tuệ, sự hiểu sâu sắc của con người về Thiên – Địa – Nhân."
  },
  {
    "q": "Lập trường của Mác – Ăngghen trước khi chuyển sang lập trường duy vật biện chứng là",
    "a": "Chủ nghĩa duy tâm khách quan"
  },
  {
    "q": "Tiền đề khoa học tự nhiên của chủ nghĩa Mác - Lênin gồm:",
    "a": "Định luật bảo toàn và chuyển hoá năng lượng, thuyết tiến hoá và thuyết tế bào."
  },
  {
    "q": "V.I.Lênin đã nhận định phong trào đấu tranh nào là “phong trào cách mạng vô sản to lớn đầu tiên, thật sự có tính chất quần chúng và có hình thức chính trị”?",
    "a": "Phong trào Hiến chương ở Anh."
  },
  {
    "q": "Những nhân tố chủ quan cho sự ra đời triết học Mác – Lênin là",
    "a": "Thiên tài và hoạt động thực tiễn không biết mệt mỏi của C.Mác và Ph.Ăngghen, lập trường giai cấp công nhân và tình cảm đặc biệt của hai ông đối với nhân dân lao động, hoà quyện với tình bạn vĩ đại của hai nhà cách mạng."
  },
  {
    "q": "Mác đã kế thừa phép biện chứng của ai để xây dựng hệ thống triết học của mình?",
    "a": "Hê-ghen"
  },
  {
    "q": "Hãy chọn phương án đúng nhất để hoàn thành câu sau.\nThuyết không thể biết cho rằng con người",
    "a": "không thể nhận thức được thế giới."
  },
  {
    "q": "Thuật ngữ triết gia (philosophos) lần đầu tiên xuất hiện ở Hê-ra-clít với ý nghĩa là gì?",
    "a": "Người nghiên cứu về bản chất của sự vật."
  },
  {
    "q": "Ý nghĩa của ba phát minh lớn ( thuyết tiến hóa, thuyết tế bào, định luật bảo toàn và chuyển hóa năng lượng) đối với sự hình thành hệ thống triết học duy vật biện chứng là gì?",
    "a": "Cả ba đáp án “Vạch ra mối liên hệ thống nhất giữa các dạng tồn tại khác nhau”, “Chỉ ra các hình thức vận động khác nhau trong tính thống nhất vật chất của thế giới”, “Vạch ra tính biện chứng của sự vận động và phát triển của nó” đều đúng."
  },
  {
    "q": "Triết học Mác - Lênin là sự thống nhất hữu cơ giữa",
    "a": "Thống nhất hữu cơ giữa chủ nghĩa duy vật và phép biện chứng."
  },
  {
    "q": "Hai hình thức cơ bản của chủ nghĩa duy tâm là",
    "a": "chủ nghĩa duy tâm chủ quan và chủ nghĩa duy tâm khách quan."
  },
  {
    "q": "Tiền đề lý luận trực tiếp dẫn đến sự ra đời của triết học Mác – Lênin?",
    "a": "Triết học cổ điển Đức"
  },
  {
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, nguồn gốc tự nhiên của ý thức bao gồm những thành tố nào?",
    "a": "Bộ não người và thế giới khách quan"
  },
  {
    "q": "Cơ sở để phân chia kết cấu ý thức thành: tri thức, tình cảm và ý chí?",
    "a": "Căn cứ vào các lớp cấu trúc của ý thức."
  },
  {
    "q": "Trong kết cấu của ý thức, yếu tố nào có vai trò quyết định?",
    "a": "Tri thức"
  },
  {
    "q": "Luận điểm sau của Ph.Ăngghen khẳng định điều gì?\n“Tính thống nhất thực sự của thế giới là ở tính vật chất của thế giới là ở tính vật chất của nó, và tính vật chất này được chứng minh không phải bằng vài ba lời lẽ khéo léo của kẻ làm trò ảo thuật, mà bằng một sự phát triển lâu dài và khó khăn của triết học và khoa học tự nhiên”",
    "a": "Giới tự nhiên và xã hội về bản chất là vật chất, thống nhất ở tính vật chất."
  },
  {
    "q": "Quan niệm của chủ nghĩa duy vật biện chứng về mối quan hệ giữa vận động và đứng im như thế nào?",
    "a": "Đứng im là tương đối, vận động là tuyệt đối."
  },
  {
    "q": "Đêmôcrit cho bản nguyên của thế giới là",
    "a": "Nguyên tử"
  },
  {
    "q": "Theo chủ nghĩa duy vật biện chứng, thì thế giới thống nhất ở điểm nào?",
    "a": "tính vật chất của nó."
  },
  {
    "q": "Theo quan niệm của triết học Mác-Lênin, giữa vật chất và ý thức, cái nào là tính thứ nhất, cái nào là tính thứ hai?",
    "a": "Vật chất là tính thứ nhất; ý thức là tính thứ hai."
  },
  {
    "q": "Vật chất tồn tại khách quan có nghĩa là vật chất:",
    "a": "tồn tại độc lập, không phụ thuộc vào ý thức con người."
  },
  {
    "q": "Bản chất của ý thức là",
    "a": "Sự phản ánh năng động sáng tạo thực tại khách quan."
  },
  {
    "q": "Biến được khai báo bên trong một hàm (và không dùng từ khóa global) được gọi là gì?",
    "a": "Biến cục bộ (Local)"
  },
  {
    "q": "Tham số mặc định (Default parameter) phải được đặt ở đâu trong danh sách tham số?",
    "a": "Cuối danh sách (sau các tham số bắt buộc)"
  },
  {
    "q": "Điều kiện quan trọng nhất để tránh lặp vô hạn trong hàm đệ quy là gì?",
    "a": "Phải có điều kiện dừng (Base case)"
  },
  {
    "q": "Một hàm có thể gọi một hàm khác bên trong nó không?",
    "a": "Có"
  },
  {
    "q": "Tham số **kwargs trong định nghĩa hàm dùng để nhận gì?",
    "a": "Các tham số từ khóa tùy ý (dưới dạng Dictionary)"
  },
  {
    "q": "Hàm math.floor(4.9) trả về gì?",
    "a": "4"
  },
  {
    "q": "Kết quả của math.ceil(4.2) là gì?",
    "a": "5"
  },
  {
    "q": "Cú pháp nào sau đây dùng để import hàm pi từ module math để có thể dùng trực tiếp tên pi?",
    "a": "from math import pi"
  },
  {
    "q": "Hàm sau bị lỗi gì?\ndef f(a=1, b): \nreturn a+b",
    "a": "Lỗi cú pháp (SyntaxError)"
  },
  {
    "q": "Bài toán nào sau đây thường được giải quyết bằng đệ quy?",
    "a": "Tính giai thừa, dãy Fibonacci"
  },
  {
    "q": "Để thay đổi giá trị của một biến toàn cục bên trong hàm, ta cần dùng từ khóa nào?",
    "a": "global"
  },
  {
    "q": "Kết quả của đoạn code sau?\ndef chao(ten=\"Ban\"): \nprint(\"Hello \" + ten) \nchao()",
    "a": "Hello Ban"
  },
  {
    "q": "File đặc biệt nào cần có trong một thư mục để Python coi nó là một package?",
    "a": "__init__.py"
  },
  {
    "q": "Lệnh return trong hàm dùng để làm gì?",
    "a": "Trả về giá trị và kết thúc hàm"
  },
  {
    "q": "Hàm dir() dùng để làm gì?",
    "a": "Liệt kê các tên (hàm, biến) được định nghĩa trong module"
  },
  {
    "q": "Để đổi tên module math thành m khi import, ta dùng lệnh nào?",
    "a": "import math as m"
  },
  {
    "q": "Biến __name__ sẽ có giá trị gì khi file Python được chạy trực tiếp?",
    "a": "__main__"
  },
  {
    "q": "Đoạn code sau in ra gì?\npython\ndef f(x): \nreturn x + 1\nprint(f(f(1)))",
    "a": "3"
  },
  {
    "q": "Hàm random.choice([1, 2, 3]) làm gì?",
    "a": "Trả về một phần tử ngẫu nhiên từ list"
  },
  {
    "q": "Nếu biến x được khai báo cả ở Global và Local (trong hàm), thì trong hàm biến nào được ưu tiên?",
    "a": "Biến Local"
  },
  {
    "q": "Kết quả của len(\"Hello\") là bao nhiêu?",
    "a": "5.0"
  },
  {
    "q": "s = \" Python \". Lệnh s.strip() trả về gì?",
    "a": "\"Python\""
  },
  {
    "q": "Chỉ số (index) bắt đầu của chuỗi hoặc danh sách trong Python là mấy?",
    "a": "0"
  },
  {
    "q": "Cho chuỗi s = \"Python Programming\". Kết quả của s[0:6] là gì?",
    "a": "Python"
  },
  {
    "q": "Để kiểm tra xem giá trị x có tồn tại trong danh sách L hay không, ta dùng toán tử nào?",
    "a": "in"
  },
  {
    "q": "Tại sao Tuple thường được dùng làm khóa (key) cho Dictionary thay vì List?",
    "a": "Vì Tuple là hashable (bất biến)"
  },
  {
    "q": "Kết quả của list(range(3)) là gì?",
    "a": "[0, 1, 2]"
  },
  {
    "q": "Cách nào tạo một Tuple chỉ có 1 phần tử là số 5?",
    "a": "(5,)"
  },
  {
    "q": "Hàm max([1, 5, 2, 9]) trả về giá trị bao nhiêu?",
    "a": "9"
  },
  {
    "q": "Phương thức count() của List dùng để làm gì?",
    "a": "Đếm số lần xuất hiện của một giá trị cụ thể"
  },
  {
    "q": "Để gộp nội dung của dict d2 vào d1, ta dùng phương thức nào?",
    "a": "d1.update(d2)"
  },
  {
    "q": "Cách nào tạo một Set rỗng?",
    "a": "set()"
  },
  {
    "q": "Kết quả của {1, 2} == {2, 1}?",
    "a": "True"
  },
  {
    "q": "Phép toán ^ (Symmetric Difference) trả về gì?",
    "a": "Các phần tử thuộc A hoặc B nhưng không thuộc cả hai"
  },
  {
    "q": "Khi lặp for x in d: với d là dictionary, x sẽ nhận giá trị gì?",
    "a": "Key (Khóa)"
  },
  {
    "q": "Kết quả của set([1, 2, 2, 3]) là gì?",
    "a": "{1, 2, 3}"
  },
  {
    "q": "Để thêm một cặp khóa-giá trị mới vào dictionary d, ta dùng cú pháp nào?",
    "a": "d[key] = value"
  },
  {
    "q": "Hàm len(d) với dictionary trả về số lượng gì?",
    "a": "Số lượng cặp Key-Value"
  },
  {
    "q": "Đâu là cách chuyển List L thành Set để loại bỏ trùng lặp?",
    "a": "set(L)"
  },
  {
    "q": "Set có hỗ trợ truy cập phần tử bằng chỉ số (index) không? (Ví dụ s[0])",
    "a": "Không"
  },
  {
    "q": "Để sắp xếp một danh sách L theo thứ tự tăng dần và thay đổi trực tiếp trên L, ta dùng lệnh nào?",
    "a": "L.sort()"
  },
  {
    "q": "s = \"Python\"; s[::-1] trả về kết quả gì?",
    "a": "\"nohtyP\""
  },
  {
    "q": "Phương thức find() của chuỗi trả về gì nếu không tìm thấy chuỗi con?",
    "a": "-1"
  },
  {
    "q": "Lệnh L.pop(1) thực hiện thao tác gì trên danh sách L?",
    "a": "Xóa và trả về phần tử tại index 1"
  },
  {
    "q": "Lệnh L.extend([4, 5]) khác gì với L.append([4, 5])?",
    "a": "extend thêm từng phần tử, append thêm cả danh sách con"
  },
  {
    "q": "Đặc điểm nào sau đây là của List nhưng không phải của Tuple?",
    "a": "Có thể thay đổi (Mutable)"
  },
  {
    "q": "Set Comprehension {x%2 for x in range(10)} trả về kết quả gì?",
    "a": "{0, 1}"
  },
  {
    "q": "Lệnh d.get(key, default) có tác dụng gì đặc biệt so với d[key]?",
    "a": "Trả về giá trị default nếu key không tồn tại thay vì báo lỗi"
  },
  {
    "q": "Để xóa một phần tử cụ thể khỏi Set, ta dùng lệnh nào?",
    "a": "s.remove(x)"
  },
  {
    "q": "Phương thức nào trả về một danh sách các giá trị (values) trong dictionary?",
    "a": "d.values()"
  },
  {
    "q": "frozenset([1, 2, 3]) có thể được thêm vào một Set khác không?",
    "a": "Có"
  },
  {
    "q": "Bảng trang dùng với mục đích gì?",
    "a": "Ánh xạ địa chỉ logic sang địa chỉ vật lý"
  },
  {
    "q": "Loại tệp tin nào dưới đây dùng để lưu trữ mã thực thi của chương trình?",
    "a": "Tệp thực thi (Executable File)."
  },
  {
    "q": "Nhược điểm của cấu trúc tuyến tính là gì?",
    "a": "Gây tốn bộ nhớ"
  },
  {
    "q": "Đâu KHÔNG phải là nhiệm vụ của hệ điều hành trong quản lý bộ nhớ?",
    "a": "Chia sẻ dung lượng bộ nhớ máy tính khác cùng sử dụng."
  },
  {
    "q": "Tệp văn bản (.txt) khác với tệp nhị phân (.bin) ở điểm nào?",
    "a": "Tệp văn bản được lưu dưới dạng ký tự đọc được, còn tệp nhị phân được lưu dưới dạng mã máy."
  },
  {
    "q": "Vai trò chính của hệ điều hành trong quản lý hệ thống tệp tin là gì?",
    "a": "Tổ chức, lưu trữ và truy xuất tệp tin trên thiết bị lưu trữ"
  },
  {
    "q": "Cấu trúc tuyến tính của bộ nhớ là gì?",
    "a": "Bộ nhớ được cấp phát từ địa chỉ 0 đến cuối không gian nhớ"
  },
  {
    "q": "Cấu trúc phủ lắp thường được dùng trong trường hợp nào?",
    "a": "Khi chương trình lớn hơn bộ nhớ vật lý"
  },
  {
    "q": "Loại virus nào dưới đây không phải là virus máy tính?",
    "a": "Firewall (Tường lửa)."
  },
  {
    "q": "Hệ thống máy tính quản trị không gian đĩa theo đơn vị tính nào?",
    "a": "Block"
  },
  {
    "q": "Cơ chế nào giúp hệ điều hành sử dụng RAM hiệu quả khi có nhiều tiến trình chạy đồng thời?",
    "a": "Bộ nhớ ảo (Virtual Memory)"
  },
  {
    "q": "Loại virus nào sau đây giả mạo là phần mềm hợp pháp để đánh lừa người dùng?",
    "a": "Trojan horse"
  },
  {
    "q": "NFS sử dụng cổng mạng nào để giao tiếp?",
    "a": "Cổng 2049."
  },
  {
    "q": "Hoạt động của chương trình có cấu trúc tuyến tính như thế nào?",
    "a": "Toàn bộ các Module trong chương trình được biên dịch thành một module duy nhất và được nạp một lần vào bộ nhớ."
  },
  {
    "q": "Cách tốt nhất để bảo vệ máy tính khỏi virus là gì?",
    "a": "Cài đặt phần mềm diệt virus và cập nhật thường xuyên."
  },
  {
    "q": "Đơn vị nào cung cấp kết nối Internet cho người dùng?",
    "a": "ISP"
  },
  {
    "q": "Giao thức truy cập từ xa nào hỗ trợ nén và truyền tải dữ liệu?",
    "a": "PPP"
  },
  {
    "q": "Việt Nam hòa mạng Internet toàn cầu vào khoảng năm nào?",
    "a": "1997"
  },
  {
    "q": "Mạng WAN là viết tắt của cụm từ nào?",
    "a": "Wide Area Network"
  },
  {
    "q": "Trong mạng doanh nghiệp, khi quản trị viên cần tạo một vùng mạng riêng biệt để phân tách lưu lượng của các phòng ban khác nhau, công nghệ nào sẽ được sử dụng?",
    "a": "VLAN"
  },
  {
    "q": "Giao thức FTP thường sử dụng bao nhiêu cổng mặc định?",
    "a": "2"
  },
  {
    "q": "RDP cho phép người dùng làm gì trên máy tính từ xa?",
    "a": "Sử dụng giao diện đồ họa để điều khiển máy tính"
  },
  {
    "q": "Router có thể làm gì mà switch không làm được?",
    "a": "Giao tiếp với mạng ngoài"
  },
  {
    "q": "Lợi ích chính của mạng máy tính là gì?",
    "a": "Chia sẻ tài nguyên và dữ liệu"
  },
  {
    "q": "Switch là thiết bị mạng nào?",
    "a": "Thiết bị chuyển mạch và định tuyến"
  },
  {
    "q": "Mô hình mạng nào sau đây phù hợp cho một văn phòng nhỏ?",
    "a": "LAN"
  },
  {
    "q": "Phát biểu nào là SAI khi nói về phương thức kết nối quay số (dial-up)?",
    "a": "Kết nối Dial-up luôn thường trực 24/7"
  },
  {
    "q": "DNS là giao thức của tầng nào trong mô hình OSI?",
    "a": "Tầng ứng dụng"
  },
  {
    "q": "Kiến trúc của một mạng LAN có thể là?",
    "a": "Có thể chỉ là kiến trúc mạng vòng, mạng tuyến tính, mạng sao hoặc kết hợp các kiến trúc trên với nhau"
  },
  {
    "q": "Tầng nào trong mô hình OSI chịu trách nhiệm định tuyến?",
    "a": "Tầng mạng"
  },
  {
    "q": "Khi muốn nâng cấp CPU cần chú ý tới điều nào?",
    "a": "Lựa chọn CPU tương thích với bo mạch chủ."
  },
  {
    "q": "Trong các địa chỉ sau, chọn địa chỉ không nằm cùng đường mạng với các địa chỉ còn lại?",
    "a": "203.29.103.113/255.255.255.240"
  },
  {
    "q": "Biểu diễn địa chỉ Ipv6 cho phép dấu “::” xuất hiện bao nhiêu lần?",
    "a": "1"
  },
  {
    "q": "Giao thức FTP là viết tắt của cụm từ nào? ",
    "a": "File Transfer Protocol"
  },
  {
    "q": "Mạng vòng cấu tạo như thế nào?",
    "a": "Mạng vòng gồm máy chủ và các máy trạm được kết nối với nhau bằng đường dây cáp thiết kế theo một vòng tròn khép kín."
  },
  {
    "q": "Phát biểu nào sau đây là ĐÚNG khi nói về tầng ứng dụng (Application layer) của mô hình OSI?",
    "a": "Tương tác trực tiếp với người dùng cuối để cung cấp dịch vụ mạng cho các ứng dụng họ sử dụng."
  },
  {
    "q": "Loại phần mềm độc hại nào sau đây tự nhân bản mà không cần sự can thiệp của người dùng?",
    "a": "Worm"
  },
  {
    "q": "Quản lý bộ nhớ RAM là chức năng của thành phần nào trong hệ điều hành?",
    "a": "Trình quản lý bộ nhớ (Memory Manager)"
  },
  {
    "q": "Hệ điều hành thực hiện nhiệm vụ gì trong quản lý bộ nhớ?",
    "a": "Quản lý việc cấp phát và thu hồi bộ nhớ cho các tiến trình"
  },
  {
    "q": "Hệ điều hành sử dụng cơ chế nào để đảm bảo việc bảo vệ bộ nhớ?",
    "a": "Cơ chế phân trang và phân đoạn kèm phím bảo vệ"
  },
  {
    "q": "Hệ thống tệp tin ảo (VFS) đóng vai trò gì trong mô hình NFS?",
    "a": "Hỗ trợ gắn kết và quản lý tệp tin từ nhiều nguồn vào một không gian duy nhất"
  },
  {
    "q": "Tiến trình máy tính là gì?",
    "a": "Tiến trình máy tính là một thực thể hoạt động, là quá trình hệ thống máy tính thực hiện chương trình"
  },
  {
    "q": "Thiết bị vào của hệ thống máy tính là?",
    "a": "Bàn phím"
  },
  {
    "q": "Số 158 trong hệ thập phân được quy đổi thành số nào trong hệ nhị phân?",
    "a": "10011110"
  },
  {
    "q": "Địa chỉ Ipv4 nào sau đây là hợp lệ?",
    "a": "192.168.1.2"
  },
  {
    "q": "Giao thức TCP/IP là viết tắt của cụm từ nào?",
    "a": "Transmision Control Protocol - Internet Protocol."
  },
  {
    "q": "Tầng nào trong mô hình OSI chịu trách nhiệm mã hóa dữ liệu?",
    "a": "Presentation layer"
  },
  {
    "q": "Giao thức VPN có vai trò gì trong truy cập từ xa?",
    "a": "Mã hóa dữ liệu và tạo kết nối bảo mật giữa hai thiết bị"
  },
  {
    "q": "Đâu là địa chỉ IP hợp lệ trong các lựa chọn sau?",
    "a": "172.16.0.1"
  },
  {
    "q": "Cách thức hoạt động của virus máy tính là gì?",
    "a": "Nhiễm, được kích hoạt, thường trú, tìm đối tượng lây nhiễm, nhiễm."
  },
  {
    "q": "Đâu KHÔNG phải là quyền truy cập tệp tin của người dùng máy tính?",
    "a": "Chatting"
  },
  {
    "q": "Độ dài của chương trình khối tiền tố PSP là bao nhiêu byte?",
    "a": "256"
  },
  {
    "q": "Giao thức truy cập từ xa nào hỗ trợ nén và truyền tải dữ liệu?",
    "a": "PPP"
  },
  {
    "q": "Một trong các rủi ro lớn nhất khi cho phép truy cập từ xa mà không có biện pháp bảo mật là gì?",
    "a": "Mở cửa cho các cuộc tấn công xâm nhập trái phép"
  },
  {
    "q": "Phát biểu nào là SAI khi nói về phương thức kết nối quay số (dial-up)?",
    "a": "Kết nối Dial-up luôn thường trực 24/7"
  },
  {
    "q": "Switch là thiết bị mạng nào?",
    "a": "Thiết bị chuyển mạch và định tuyến"
  },
  {
    "q": "Cổng kết nối mặc định của giao thức máy tính từ xa (RDP) là gì?",
    "a": "3389"
  },
  {
    "q": "Mạng có địa chỉ IPv4 là 192.168.10.0/24 có thể cấp phát tối đa bao nhiêu địa chỉ IP cho host?",
    "a": "254"
  },
  {
    "q": "Tầng nào trong mô hình OSI chịu trách nhiệm định tuyến?",
    "a": "Tầng mạng"
  },
  {
    "q": "Địa chỉ Ipv6 nào sau đây là hợp lệ?",
    "a": "CABF::1:A:AB:ABC"
  },
  {
    "q": "RDP cho phép người dùng làm gì trên máy tính từ xa?",
    "a": "Sử dụng giao diện đồ họa để điều khiển máy tính"
  },
  {
    "q": "Đâu là địa chỉ IP hợp lệ trong các lựa chọn sau?",
    "a": "172.16.0.1"
  },
  {
    "q": "Vai trò chính của hệ điều hành trong quản lý hệ thống tệp tin là gì?",
    "a": "Tổ chức, lưu trữ và truy xuất tệp tin trên thiết bị lưu trữ"
  },
  {
    "q": "Bảng trang dùng với mục đích gì?",
    "a": "Ánh xạ địa chỉ logic sang địa chỉ vật lý"
  },
  {
    "q": "Độ dài của chương trình khối tiền tố PSP là bao nhiêu byte?",
    "a": "256"
  },
  {
    "q": "Hệ thống máy tính quản trị không gian đĩa theo đơn vị tính nào?",
    "a": "Block"
  },
  {
    "q": "Cấu trúc phủ lắp thường được dùng trong trường hợp nào?",
    "a": "Khi chương trình lớn hơn bộ nhớ vật lý"
  },
  {
    "q": "Nhược điểm của cấu trúc tuyến tính là gì?",
    "a": "Gây tốn bộ nhớ"
  },
  {
    "q": "Trong cấu trúc phân trang, trang là gì?",
    "a": "Vùng bộ nhớ có kích thước cố định"
  },
  {
    "q": "Chọn một ví dụ đúng về chia sẻ thông tin trong quản lý bộ nhớ?",
    "a": "Các tiến trình cùng sử dụng thư viện dùng chung"
  },
  {
    "q": "Trong chương trình có cấu trúc phân trang, các khối của bộ nhớ vật lý có kích thước như thế nào?",
    "a": "Bằng nhau"
  },
  {
    "q": "Cách thức hoạt động của virus máy tính là gì?",
    "a": "Nhiễm, được kích hoạt, thường trú, tìm đối tượng lây nhiễm, nhiễm."
  },
  {
    "q": "Từ mối quan hệ giữa vật chất và ý thức cần quán triệt nguyên tắc phương pháp luận nào?",
    "a": "Nguyên tắc tôn trọng khách quan, đồng thời phát huy yếu tố chủ quan."
  },
  {
    "q": "Phản ánh vật lý, hóa học là",
    "a": "Trình độ phản ánh mang tính thụ động, chưa có sự định hướng lựa chọn."
  },
  {
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, đứng im KHÔNG phải là:",
    "a": "Một dạng vận động trong đó sự vật thay đổi về chất."
  },
  {
    "q": "Theo Ph.Ăngghen, nguồn gốc của sự vận động của vật chất là",
    "a": "Ở bên trong sự vật, hiện tượng."
  },
  {
    "q": "V. I. Lê nin đã đưa ra định nghĩa về vật chất trong tác phẩm nào?",
    "a": "Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán"
  },
  {
    "q": "Hãy chọn phương án đúng nhất để hoàn thành câu.\nThống nhất của các mặt đối lập là",
    "a": "các mặt đối lập nương tựa vào nhau, làm điều kiện, tiền đề tồn tại cho nhau, không có mặt này thì không có mặt kia và ngược lại."
  },
  {
    "q": "Phát triển là quá trình vận động như thế nào?",
    "a": "Theo khuynh hướng đi lên: từ thấp lên cao, từ đơn giản đến phức tạp, từ chừa hoàn thiện đến hoàn thiện hơn."
  },
  {
    "q": "Phương án nào KHÔNG phải là quan điểm của chủ nghĩa duy vật biện chứng về thực tiễn?",
    "a": "Thực tiễn là sự phản ánh nhận thức."
  },
  {
    "q": "Xác định câu đúng với quan điểm của triết học duy vật biện chứng về mối quan hệ giữa bản chất và hiện tượng?",
    "a": "Bản chất và hiện tượng đều mang tính khách quan, đó là bản chất và hiện tượng của sự vật."
  },
  {
    "q": "Quy luật phủ định của phủ định chỉ ra:",
    "a": "khuynh hướng cơ bản của mọi quá trình vận động và phát triển."
  },
  {
    "q": "Mâu thuẫn chủ yếu là gì?",
    "a": "Là mâu thuẫn nổi lên hàng đầu ở mỗi giai đoạn phát triển của sự vật, hiện tượng, có tác dụng quy định đối với các mâu thuẫn khác trong cùng giai đoạn đó của quá trình phát triển."
  },
  {
    "q": "Hãy chọn phương án đúng nhất để hoàn thành câu.\nChân lý là",
    "a": "tri thức phản ánh đúng đắn hiện thực khách quan và được thực tiễn kiểm nghiệm."
  },
  {
    "q": "Quan điểm toàn diện đối lập với quan điểm nào?",
    "a": "Quan điểm phiến diện, siêu hình, chiết trung và ngụy biện."
  },
  {
    "q": "Hãy chọn phương án đúng nhất để hoàn thành câu.\nBiện chứng khách quan là",
    "a": "biện chứng của bản thân sự vật, hiện tượng khách quan."
  },
  {
    "q": "Về mặt khái niệm, mối liên hệ là gì?",
    "a": "Một phạm trù triết học, dùng để chỉ các mối ràng buộc, tương hỗ, quy định và ảnh hưởng lẫn nhau giữa các yếu tố, bộ phận trong một đối tượng, hoặc giữa các đối tượng với nhau."
  },
  {
    "q": "Trong lực lượng sản xuất, yếu tố nào có vai trò quyết định đến năng suất lao động?",
    "a": "Công cụ lao động."
  },
  {
    "q": "Về cơ bản, quan hệ sản xuất bao gồm:",
    "a": "Các quan hệ giữa người với người trong quá trình sản xuất."
  },
  {
    "q": "Nhân tố giữ vai trò quyết định của lực lượng sản xuất là",
    "a": "người lao động."
  },
  {
    "q": "Quy luật căn bản nhất của xã hội là quy luật nào?",
    "a": "Quy luật về mối quan hệ biện chứng giữa lực lượng sản xuất và quan hệ sản xuất."
  },
  {
    "q": "Tính tuần tự của sự phát triển các hình thái kinh tế - xã hội nghĩa là gì?",
    "a": "Logic của toàn bộ tiến trình lịch sử loài người là sự kế tiếp nhau của các hình thái kinh tế - xã hội từ thấp đến cao: Cộng sản nguyên thủy – Chiếm hữu nô lệ - Phong kiến – Tư bản chủ nghĩa – Cộng sản chủ nghĩa."
  },
  {
    "q": "Hãy chọn phương án đúng nhất để hoàn thành câu.\nPhương thức sản xuất là",
    "a": "sự thống nhất giữa lực lượng sản xuất ở một trình độ nhất định và quan hệ sản xuất tương ứng."
  },
  {
    "q": "Trong quan hệ sản xuất, yếu tố nào giữ vai trò quyết định?",
    "a": "Quan hệ sở hữu đối với tư liệu sản xuất."
  },
  {
    "q": "Hãy chỉ ra luận điểm thể hiện lập trường triết học duy tâm.",
    "a": "Nhà nước và pháp luật là các yếu tố quyết định các hoạt động kinh tế."
  },
  {
    "q": "Trong các nhân tố tạo thành khái niệm lực lượng sản xuất, nhân tố nào vận động, biến đổi và phát triển không ngừng?",
    "a": "Công cụ lao động."
  },
  {
    "q": "Trong mối quan hệ với lực lượng sản xuất, thì quan hệ sản xuất:",
    "a": "tuy phụ thuộc, nhưng có tính độc lập tương đối."
  },
  {
    "q": "Lỗi FileNotFoundError xảy ra khi nào?",
    "a": "Khi đường dẫn file không tồn tại hoặc sai tên"
  },
  {
    "q": "Exception là gì?",
    "a": "Sự kiện xảy ra trong quá trình thực thi làm gián đoạn chương trình"
  },
  {
    "q": "Phương thức seek(0) dùng để làm gì?",
    "a": "Di chuyển con trỏ file về đầu file"
  },
  {
    "q": "Lỗi IndexError xảy ra khi nào?",
    "a": "Khi truy cập chỉ số vượt quá phạm vi của List/Tuple"
  },
  {
    "q": "Hàm f.read() làm gì?",
    "a": "Đọc toàn bộ nội dung file vào một chuỗi"
  },
  {
    "q": "Để đọc file có chứa tiếng Việt (Unicode), ta cần tham số gì trong open()?",
    "a": "encoding='utf-8'"
  },
  {
    "q": "Câu lệnh pass trong khối except có nghĩa là gì?",
    "a": "Bỏ qua lỗi và tiếp tục chạy"
  },
  {
    "q": "Lệnh raise dùng để làm gì?",
    "a": "Chủ động ném ra (phát sinh) một ngoại lệ"
  },
  {
    "q": "Nếu mở file bằng mode 'w', điều gì xảy ra nếu file đã tồn tại?",
    "a": "Xóa nội dung cũ và ghi mới"
  },
  {
    "q": "Cấu trúc with open(...) as f: có ưu điểm gì so với f = open(...)?",
    "a": "Tự động đóng file (close) ngay cả khi có lỗi"
  },
  {
    "q": "Hàm os.listdir(path) trả về gì?",
    "a": "Danh sách tên các file và thư mục trong đường dẫn path"
  },
  {
    "q": "List Comprehension có thể chứa điều kiện if không?",
    "a": "Có"
  },
  {
    "q": "Cú pháp đúng của hàm lambda là gì?",
    "a": "lambda arguments: expression"
  },
  {
    "q": "Nested List Comprehension [y for x in [[1,2],[3,4]] for y in x] làm gì?",
    "a": "Làm phẳng (flatten) list lồng nhau thành list đơn"
  },
  {
    "q": "List Comprehension [x for x in range(5)] tạo ra list nào?",
    "a": "[0, 1, 2, 3, 4]"
  },
  {
    "q": "Cú pháp [x if x > 0 else 0 for x in list] là gì?",
    "a": "Thay thế phần tử (Map)"
  },
  {
    "q": "Hàm map(func, list) trả về gì trong Python 3?",
    "a": "Một Iterator (map object)"
  },
  {
    "q": "Hàm time.time() trả về giá trị gì?",
    "a": "Số giây tính từ thời điểm Epoch (1/1/1970)"
  },
  {
    "q": "Hàm eval(\"1 + 2\") trả về kết quả gì?",
    "a": "3"
  },
  {
    "q": "Kết quả của list(filter(lambda x: x > 2, [1, 2, 3, 4]))?",
    "a": "[3, 4]"
  },
  {
    "q": "assert condition, message dùng để làm gì?",
    "a": "Kiểm tra điều kiện, nếu Sai thì ném ra AssertionError"
  },
  {
    "q": "Hàm f.readlines() trả về kiểu dữ liệu gì?",
    "a": "List các dòng"
  },
  {
    "q": "Lỗi NameError nghĩa là gì?",
    "a": "Sử dụng một biến chưa được định nghĩa"
  },
  {
    "q": "Khi mở một file không tồn tại với mode 'r', Python sẽ báo lỗi gì?",
    "a": "FileNotFoundError"
  },
  {
    "q": "Khối except được thực thi khi nào?",
    "a": "Khi có ngoại lệ xảy ra trong khối try"
  },
  {
    "q": "Kết quả của list(map(str, [1, 2]))?",
    "a": "['1', '2']"
  },
  {
    "q": "Tại sao hàm eval() được coi là nguy hiểm về bảo mật?",
    "a": "Vì nó có thể thực thi mã độc nếu đầu vào không được kiểm soát"
  },
  {
    "q": "Để lấy tên hệ điều hành đang sử dụng, ta dùng lệnh nào trong module os?",
    "a": "os.name"
  },
  {
    "q": "Hàm time.sleep(n) có tác dụng gì?",
    "a": "Dừng chương trình n giây"
  },
  {
    "q": "Module os cung cấp hàm os.getcwd() để làm gì?",
    "a": "Lấy đường dẫn thư mục hiện hành (Get Current Working Directory)"
  },
  {
    "q": "Biến x = True thuộc kiểu dữ liệu nào?",
    "a": "bool"
  },
  {
    "q": "Giá trị của biểu thức 3 + 2 * 4 là bao nhiêu?",
    "a": "11"
  },
  {
    "q": "Trong Python, chuỗi ký tự (String) có thể được bao quanh bởi?",
    "a": "Dấu nháy đơn ' hoặc nháy kép \""
  },
  {
    "q": "Hàm nào được sử dụng để hiển thị dữ liệu ra màn hình console?",
    "a": "print()"
  },
  {
    "q": "Kết quả của lệnh print(\"Hello\", \"World\", sep=\"-\") là gì?",
    "a": "Hello-World"
  },
  {
    "q": "Vòng lặp while thực hiện lặp lại khối lệnh khi nào?",
    "a": "Khi điều kiện là True"
  },
  {
    "q": "Đoạn mã sau in ra bao nhiêu lần chữ \"A\"?\ni = 0\nwhile i < 3:    \nprint(\"A\")    \ni += 1",
    "a": "3"
  },
  {
    "q": "Điều gì xảy ra nếu điều kiện trong while luôn True và không có lệnh thoát?",
    "a": "Vòng lặp vô hạn (Infinite Loop)"
  },
  {
    "q": "Để in các số chẵn từ 0 đến 10, ta dùng range như thế nào?",
    "a": "range(0, 11, 2)"
  },
  {
    "q": "Kết quả của for i in range(3): print(i, end='') là gì?",
    "a": "12"
  },
  {
    "q": "Giá trị nào sau đây được coi là False trong câu lệnh điều kiện?",
    "a": "[]"
  },
  {
    "q": "Lệnh return trong hàm dùng để làm gì?",
    "a": "Trả về giá trị và kết thúc hàm"
  },
  {
    "q": "File đặc biệt nào cần có trong một thư mục để Python coi nó là một package?",
    "a": "__init__.py"
  },
  {
    "q": "Tham số **kwargs trong định nghĩa hàm dùng để nhận gì?",
    "a": "Các tham số từ khóa tùy ý (dưới dạng Dictionary)"
  },
  {
    "q": "Tham số mặc định (Default parameter) phải được đặt ở đâu trong danh sách tham số?",
    "a": "Cuối danh sách (sau các tham số bắt buộc)"
  },
  {
    "q": "Một hàm có thể gọi một hàm khác bên trong nó không?",
    "a": "Có"
  },
  {
    "q": "Kết quả của đoạn code sau?\ndef chao(ten=\"Ban\"): \nprint(\"Hello \" + ten) \nchao()",
    "a": "Hello Ban"
  },
  {
    "q": "Đặc điểm nào sau đây là của List nhưng không phải của Tuple?",
    "a": "Có thể thay đổi (Mutable)"
  },
  {
    "q": "Hàm max([1, 5, 2, 9]) trả về giá trị bao nhiêu?",
    "a": "9"
  },
  {
    "q": "Chỉ số (index) bắt đầu của chuỗi hoặc danh sách trong Python là mấy?",
    "a": "0"
  },
  {
    "q": "Phương thức count() của List dùng để làm gì?",
    "a": "Đếm số lần xuất hiện của một giá trị cụ thể"
  },
  {
    "q": "Cho chuỗi s = \"Python Programming\". Kết quả của s[0:6] là gì?",
    "a": "Python"
  },
  {
    "q": "Set Comprehension {x%2 for x in range(10)} trả về kết quả gì?",
    "a": "{0, 1}"
  },
  {
    "q": "Frozenset khác Set thường ở điểm nào?",
    "a": "Bất biến (Immutable)"
  },
  {
    "q": "Set có hỗ trợ truy cập phần tử bằng chỉ số (index) không? (Ví dụ s[0])",
    "a": "Không"
  },
  {
    "q": "Dictionary trong Python có sắp xếp thứ tự không (trước phiên bản 3.7)?",
    "a": "Không"
  },
  {
    "q": "Từ điển lồng nhau (Nested Dictionary) nghĩa là gì?",
    "a": "Value của dict là một dict khác"
  },
  {
    "q": "Dictionary Comprehension có cú pháp dạng nào?",
    "a": "{k:v for k,v in ...}"
  },
  {
    "q": "Lệnh d.pop('key') thực hiện điều gì?",
    "a": "Xóa 'key' và trả về giá trị của nó"
  },
  {
    "q": "Cú pháp except ValueError: có ý nghĩa gì?",
    "a": "Chỉ bắt lỗi liên quan đến giá trị không hợp lệ"
  },
  {
    "q": "Mode 'a' (Append) dùng để làm gì?",
    "a": "Ghi nối tiếp vào cuối file"
  },
  {
    "q": "Để ghi một chuỗi vào file, ta dùng phương thức nào?",
    "a": "write()"
  },
  {
    "q": "Lợi ích chính của lập trình hàm (Functional Programming) là gì?",
    "a": "Tránh thay đổi trạng thái (side effects), code ngắn gọn, dễ kiểm thử"
  },
  {
    "q": "Cú pháp except ValueError: có ý nghĩa gì?",
    "a": "Chỉ bắt lỗi liên quan đến giá trị không hợp lệ"
  },
  {
    "q": "Căn cứ vào tính chất giai cấp của nhà nước, đã từng tồn tại bốn kiểu nhà nước trong lịch sử là",
    "a": "Nhà nước chủ nô quý tộc, Nhà nước phong kiến, Nhà nước tư sản, Nhà nước vô sản."
  },
  {
    "q": "Mâu thuẫn giai cấp trong xã hội có thể điều hòa được hay không?",
    "a": "Không thể."
  },
  {
    "q": "Đấu tranh giai cấp trong lịch sử nhân loại là",
    "a": "do đối lập về lợi ích và địa vị của các giai cấp."
  },
  {
    "q": "Vấn đề cơ bản của cách mạng xã hội là",
    "a": "vấn đề chính quyền nhà nước."
  },
  {
    "q": "Theo nghĩa rộng, dân tộc được hiểu là",
    "a": "quốc gia - các quốc gia dân tộc trên thế giới"
  },
  {
    "q": "Để thực hiện vai trò của mình đối với giai cấp thống trị và với toàn xã hội, nhà nước thực hiện chức năng nào?",
    "a": "Chức năng thống trị chính trị và chức năng xã hội."
  },
  {
    "q": "Phương án nào phản ánh đúng quan điểm của chủ nghĩa duy vật lịch sử về nhà nước?",
    "a": "Nhà nước có một hệ thống cơ quan quyền lực chuyên nghiệp mang tính cưỡng chế đối với tất cả mọi thành viên trong xã hội."
  },
  {
    "q": "Nguyên nhân sâu xa của sự xuất hiện nhà nước là",
    "a": "do sự phát triển của lực lượng sản xuất dẫn đến sự dư thừa tương đối của cải, xuất hiện chế độ tư hữu về tư liệu sản xuất và về của cải."
  },
  {
    "q": "Đối tượng của cách mạng xã hội là",
    "a": "những giai cấp và những lực lượng đối lập cần phải đánh đồ của cách mạng."
  },
  {
    "q": "Nhà nước mang bản chất",
    "a": "Giai cấp"
  },
  {
    "q": "Chọn đáp án đúng nhất.\nQuần chúng nhân dân là",
    "a": "Tập hợp đông đảo những con người hoạt động trong một không gian và thời gian xác định, bao gồm nhiều thành phần, tầng lớp xã hội và giai cấp đang hoạt động trong một xác hội xác định."
  },
  {
    "q": "Chọn câu trả lời đúng nhất:\nCác yếu tố cơ bản của tồn tại xã hội bao gồm:",
    "a": "phương thức sản xuất vật chất, hoàn cảnh địa lý và điều kiện dân cư."
  },
  {
    "q": "Nội hàm của khái niệm quần chúng nhân dân KHÔNG bao gồm:",
    "a": "Những lực lượng phản động có lợi ích đối lập với đại đa số nhân dân lao động."
  },
  {
    "q": "Hình thái ý thức xã hội nghệ thuật là gì?",
    "a": "Là hình thái ý thức xã hội phản ánh thế giới bằng hình tượng nghệ thuật; được hình thành từ trước khi xã hội có sự phân chia giai cấp."
  },
  {
    "q": "Theo quan điểm của chủ nghĩa Mác – Lênin, lịch sử được quyết định bởi",
    "a": "Quần chúng nhân dân"
  },
  {
    "q": "Các hình thái chủ yếu của ý thức xã hội bao gồm",
    "a": "Ý thức chính trị, ý thức pháp quyền, ý thức đạo đức, ý thức tôn giáo, ý thức thẩm mỹ, ý thức khoa học, ý thức triết học."
  },
  {
    "q": "Hình thái ý thức pháp quyền là gì?",
    "a": "Là toàn bộ những tư tưởng, quan điểm của một giai cấp về bản chất và vai trò của pháp luật, về quyền, trách nhiệm và nghĩa vụ của nhà nước, của các tổ chức xã hội và của công dân, về tính hợp pháp và không hợp pháp của hành vi con người trong xã hội."
  },
  {
    "q": "Hình thái ý thức triết học là gì?",
    "a": "Là hình thái ý thức xã hội cao nhất của ý thức xã hội, cung cấp cho con người tri thức về thế giới như một chỉnh thể thông qua việc tổng kết toàn bộ lịch sử phát triển của khoa học và của chính bản thân triết học."
  },
  {
    "q": "Hình thái ý thức tôn giáo là gì?",
    "a": "Là hình thái ý thức xã hội trực tiếp thể hiện thế giới quan của con người, là sự phản ánh hư ảo sức mạnh của giới tự nhiên bên ngoài lẫn các quan hệ xã hội vào đầu óc con người."
  },
  {
    "q": "Một trong những nguyên nhân dẫn tới việc ý thức xã hội thường có xu hướng lạc hậu hơn so với tồn tại xã hội là",
    "a": "sự biến đổi của tồn tại xã hội thường diễn ra với tốc độ nhanh mà ý thức xã hội có thể không phản ánh kịp và trở nên lạc hậu."
  },
  {
    "q": "Thực chất của quan hệ giai cấp là",
    "a": "tập đoàn người này chiếm đoạt lao động của tập đoàn người khác do đối lập về địa vị trong một chế độ kinh tế - xã hội nhất định."
  },
  {
    "q": "Trong xã hội có giai cấp, vai trò của đấu tranh giai cấp đối với sự phát triển của lịch sử thể hiện như thế nào?",
    "a": "Đấu tranh giai cấp là động lực quan trọng và trực tiếp của lịch sử."
  },
  {
    "q": "Chọn một trong các cụm từ cho dưới đây để điền vào vào chỗ trống trong định nghĩa giai cấp của Lênin:\n“ Giai cấp là những tập đoàn người, mà tập đoàn này có thể chiếm đoạt lao động của tập đoàn khác do chỗ các tập đoàn đó có ……… trong một chế độ kinh tế xã hội nhất định.”",
    "a": "địa vị khác nhau"
  },
  {
    "q": "Hình thái ý thức đạo đức là gì?",
    "a": "Là toàn bộ những quan niệm về thiện, ác, tốt, xấu, lương tâm, trách nhiệm, nghĩa vụ, công bằng, hạnh phúc… và về những quy tắc đánh giá, những chuẩn mực điều chỉnh hành vi cùng cách ứng xử giữa các cá nhân với nhau và giữa các cá nhân với xã hội."
  },
  {
    "q": "Mục tiêu cuối cùng trong tư tưởng về con người của chủ nghĩa Mác - Lênin là",
    "a": "Giải phóng con người trên tất cả các nội dung và các phương diện: lao động, chính trị, kinh tế, xã hội, năng lực, con người cá nhân, con người giai cấp, con người dân tộc, con người nhân loại, v.v"
  },
  {
    "q": "Thực chất của hiện tượng tha hóa con người là:",
    "a": "lao động của con người bị tha hóa."
  },
  {
    "q": "Lý do nào sau đây KHÔNG phải là nguyên nhân làm cho ý thức xã hội thường lạc hậu hơn tồn tại xã hội?",
    "a": "Do ý thức xã hội phản ánh đúng được những mối liên hệ logic, khách quan, tất yếu, bản chất của tồn tại xã hội."
  },
  {
    "q": "Hình thái ý thức khoa học KHÔNG có đặc điểm nào sau đây?",
    "a": "Là sự phản ánh hư ảo sức mạnh của giới tự nhiên bên ngoài lẫn các quan hệ xã hội vào đầu óc con người."
  },
  {
    "q": "Về mặt khái niệm, cách mạng xã hội theo nghĩa rộng là",
    "a": "sự thay đổi có tính chất căn bản về chất của một hình thái kinh tế - xã hội, là sự thay đổi căn bản về chất toàn bộ các lĩnh vực của đời sống xã hội."
  },
  {
    "q": "Theo Lênin, các giai cấp khác nhau trước hết và chủ yếu là do",
    "a": "địa vị kinh tế của họ."
  },
  {
    "q": "Về mặt khái niệm, kiến trúc thượng tầng là gì?",
    "a": "Là toàn bộ quan điểm tư tưởng xã hội với những thiết chế xã hội tương ứng được hình thành trên một cơ sở hạ tầng nhất định."
  },
  {
    "q": "Mâu thuẫn, xung đột trong lĩnh vực tư tưởng – chính trị là",
    "a": "phản ánh mâu thuẫn trong cơ sở hạ tầng của xã hội."
  },
  {
    "q": "Theo quan điểm của chủ nghĩa duy vật biện chứng, nhận thức lý tính được biểu hiện dưới những hình thức nào?",
    "a": "Khái niệm, phán đoán, suy lý"
  },
  {
    "q": "Sự tác động trở lại của ý thức đối với vật chất thể hiện ở",
    "a": "Ý thức có thể tác động tích cực hoặc tác động tiêu cực đến vật chất."
  },
  {
    "q": "Tiến bộ là gì?",
    "a": "Là một quá trình biến đổi hướng tới cải thiện thực trạng xã hội đến hoàn thiện hơn so với ban đầu."
  },
  {
    "q": "Thế nào là chủ nghĩa chiết trung?",
    "a": "Lắp ghép vô nguyên tắc các mối liên hệ trái ngược nhau vào một mối liên hệ phổ biến."
  },
  {
    "q": "Xác định câu đúng với quan điểm của triết học duy vật biện chứng về mối quan hệ giữa khả năng và hiện thực?",
    "a": "Khả năng và hiện thực tồn tại trong mối quan hệ tác động, chuyển hoá lẫn nhau."
  },
  {
    "q": "Ph.Ăngghen đã đánh giá phương pháp siêu hình là:",
    "a": "Chỉ thấy cây mà không thấy rừng"
  },
  {
    "q": "Triết học được coi là “khoa học của các khoa học” ở giai đoạn nào?",
    "a": "Từ thời cổ đại đến triết học cổ điển Đức."
  },
  {
    "q": "Phép biện chứng thực sự mang tính khoa học là",
    "a": "Phép biện chứng duy vật."
  },
  {
    "q": "Triết học ra đời ở những trung tâm văn minh lớn nào?",
    "a": "Trung Quốc cổ đại, Ấn Độ cổ đại và Hy lạp – La mã cổ đại."
  },
  {
    "q": "Thuật ngữ triết gia (philosophos) lần đầu tiên xuất hiện ở Hê-ra-clít với ý nghĩa là gì?",
    "a": "Người nghiên cứu về bản chất của sự vật."
  },
  {
    "q": "Hãy chọn câu trả lời đúng.\nNguồn gốc của chủ nghĩa duy tâm?",
    "a": "Do hạn chế của nhận thức của con người về thế giới và sự phân chia giai cấp và sự tách rời đối lập giữa lao động trí óc và lao động chân tay trong xã hội có giai cấp đối kháng."
  },
  {
    "q": "Các hình thức cơ bản của phép biện chứng là",
    "a": "Ba hình thức: phép biện chứng chất phác thời cổ đại, phép biện chứng duy tâm cổ điển Đức và phép biện chứng duy vật của chủ nghĩa Mác - Lênin."
  },
  {
    "q": "Hãy chọn phương án đúng nhất để hoàn thành câu.\nThế giới quan là quan niệm của con người về",
    "a": "thế giới và vị trí của con người trong thế giới đó."
  },
  {
    "q": "Tại sao có giai đoạn Lênin trong sự phát triển triết học Mác?",
    "a": "Tại vì thực tiễn của xã hội những năm cuối thế kỉ XIX đầu thế kỷ XX đòi hỏi phải bảo vệ và phát triển chủ nghĩa Mác nói chung, triết học Mác nói riêng và Lênin không chỉ nắm bắt mà còn có khả năng đáp ứng được những yêu cầu đó của thực tiễn."
  },
  {
    "q": "Triết học Mác - Lênin là sự thống nhất hữu cơ giữa",
    "a": "Thống nhất hữu cơ giữa chủ nghĩa duy vật và phép biện chứng."
  },
  {
    "q": "Luận điểm sau đây của C.Mác và Ph.Ăngghen nhận định về điều gì?\n“Giai cấp tư sản, trong quá trình thống trị giai cấp chưa đầy một thế kỷ, đã tạo ra những lực lượng sản xuất nhiều hơn và đồ sộ hơn lực lượng sản xuất của tất cả các thế hệ trước khi gộp lại”",
    "a": "Nhận định về tính hơn hẳn của phương thức sản xuất tư bản chủ nghĩa so với phương thức sản xuất phong kiến."
  },
  {
    "q": "Tiền đề khoa học tự nhiên của chủ nghĩa Mác - Lênin gồm:",
    "a": "Định luật bảo toàn và chuyển hoá năng lượng, thuyết tiến hoá và thuyết tế bào."
  },
  {
    "q": "Tiền đề lý luận của chủ nghĩa Mác -Lênin là",
    "a": "Triết học cổ điển Đức, Kinh tế chính trị học cổ điển Anh và Chủ nghĩa xã hội không tưởng Anh và Pháp."
  },
  {
    "q": "Cơ sở chủ yếu nhất cho sự ra đời của Triết học Mác -Lênin là",
    "a": "Thực tiễn cách mạng của giai cấp vô sản"
  },
  {
    "q": "Mác đã kế thừa phép biện chứng của ai để xây dựng hệ thống triết học của mình?",
    "a": "Hê-ghen"
  },
  {
    "q": "Tính nhân đạo cộng sản của triết học Mác – Lênin có nghĩa là",
    "a": "Đây là lí luận khoa học xuất phát từ con người, vì mục tiêu giải phóng con người, trước hết là giải phóng giai cấp công nhân, nhân dân lao động khỏi mọi sự áp bức bóc lột, phát triển tự do, toàn diện con người."
  },
  {
    "q": "Trong khái niệm hình thái kinh tế - xã hội, Mác khái quát một cấu trúc xã hội bao gồm các mặt cơ bản là",
    "a": "lực lượng sản xuất, quan hệ sản xuất và kiến trúc thượng tầng của xã hội."
  },
  {
    "q": "Bản chất con người là tổng hòa các quan hệ xã hội. Điều đó có nghĩa là",
    "a": "phương diện xã hội quyết định bản chất của con người."
  },
  {
    "q": "Khái niệm ý thức xã hội dùng để chỉ",
    "a": "phương diện sinh hoạt tinh thần của xã hội."
  },
  {
    "q": "Kết quả của phép toán 10 % 3 là bao nhiêu?",
    "a": "1"
  },
  {
    "q": "Ký tự nào dùng để bắt đầu một dòng chú thích (comment) trong Python?",
    "a": "#"
  },
  {
    "q": "Hàm range(5, 1, -1) tạo ra dãy số nào?",
    "a": "5, 4, 3, 2"
  },
  {
    "q": "Lệnh continue có tác dụng gì?",
    "a": "Bỏ qua phần còn lại của lần lặp hiện tại, sang lần kế tiếp"
  },
  {
    "q": "Kết quả của đoạn mã: \nfor i in range(4): \nif i == 2: \ncontinue; \nprint(i, end='')",
    "a": "013"
  },
  {
    "q": "Vòng lặp for trong Python thường dùng để làm gì?",
    "a": "Lặp qua các phần tử của một chuỗi tuần tự (sequence)"
  },
  {
    "q": "Tham số nào của range() là bắt buộc phải có?",
    "a": "Stop"
  },
  {
    "q": "Bài toán nào sau đây thường được giải quyết bằng đệ quy?",
    "a": "Tính giai thừa, dãy Fibonacci"
  },
  {
    "q": "Hàm dir() dùng để làm gì?",
    "a": "Liệt kê các tên (hàm, biến) được định nghĩa trong module"
  },
  {
    "q": "Cú pháp nào sau đây dùng để import hàm pi từ module math để có thể dùng trực tiếp tên pi?",
    "a": "from math import pi"
  },
  {
    "q": "Hàm random.choice([1, 2, 3]) làm gì?",
    "a": "Trả về một phần tử ngẫu nhiên từ list"
  },
  {
    "q": "Kết quả của len(\"Hello\") là bao nhiêu?",
    "a": "5.0"
  },
  {
    "q": "s = \" Python \". Lệnh s.strip() trả về gì?",
    "a": "\"Python\""
  },
  {
    "q": "Tại sao Tuple thường được dùng làm khóa (key) cho Dictionary thay vì List?",
    "a": "Vì Tuple là hashable (bất biến)"
  },
  {
    "q": "Phép toán ^ (Symmetric Difference) trả về gì?",
    "a": "Các phần tử thuộc A hoặc B nhưng không thuộc cả hai"
  },
  {
    "q": "Khi lặp for x in d: với d là dictionary, x sẽ nhận giá trị gì?",
    "a": "Key (Khóa)"
  },
  {
    "q": "Kết quả của {1, 2} == {2, 1}?",
    "a": "True"
  },
  {
    "q": "Hàm len(d) với dictionary trả về số lượng gì?",
    "a": "Số lượng cặp Key-Value"
  },
  {
    "q": "Hàm s.discard(x) khác s.remove(x) ở điểm nào?",
    "a": "discard không báo lỗi nếu x không tồn tại"
  },
  {
    "q": "frozenset([1, 2, 3]) có thể được thêm vào một Set khác không?",
    "a": "Có"
  },
  {
    "q": "Để bắt tất cả các loại lỗi (không khuyến khích), ta dùng lệnh nào?",
    "a": "except: hoặc except"
  },
  {
    "q": "Mode 'x' trong hàm open() dùng để làm gì?",
    "a": "Tạo file mới, báo lỗi nếu file đã tồn tại"
  },
  {
    "q": "Kết quả của (lambda x: x + 1)(2)?",
    "a": "3"
  },
  {
    "q": "Giao thức FTP thường sử dụng bao nhiêu cổng mặc định?",
    "a": "2"
  },
  {
    "q": "Dải địa chỉ 172.16.0.0/20 có thể chia được tối đa bao nhiêu mạng con /24 trong dải này?",
    "a": "16"
  },
  {
    "q": "DNS là giao thức của tầng nào trong mô hình OSI?",
    "a": "Tầng ứng dụng"
  },
  {
    "q": "Trong các địa chỉ sau, chọn địa chỉ không nằm cùng đường mạng với các địa chỉ còn lại?",
    "a": "203.29.103.113/255.255.255.240"
  },
  {
    "q": "Router được thiết kế ở tầng thứ mấy trong mô hình OSI?",
    "a": "Tầng thứ 3"
  },
  {
    "q": "Trong mạng doanh nghiệp, khi quản trị viên cần tạo một vùng mạng riêng biệt để phân tách lưu lượng của các phòng ban khác nhau, công nghệ nào sẽ được sử dụng?",
    "a": "VLAN"
  },
  {
    "q": "Bộ giao thức để kết nối mạng Internet là gì?",
    "a": "TCP/IP"
  },
  {
    "q": "Giao thức VPN có vai trò gì trong truy cập từ xa?",
    "a": "Mã hóa dữ liệu và tạo kết nối bảo mật giữa hai thiết bị"
  },
  {
    "q": "Đâu KHÔNG phải là nhiệm vụ của hệ điều hành trong quản lý bộ nhớ?",
    "a": "Chia sẻ dung lượng bộ nhớ máy tính khác cùng sử dụng."
  },
  {
    "q": "Quản lý bộ nhớ RAM là chức năng của thành phần nào trong hệ điều hành?",
    "a": "Trình quản lý bộ nhớ (Memory Manager)"
  },
  {
    "q": "NFS là gì?",
    "a": "Một giao thức mạng cho phép chia sẻ các tập tin qua mạng."
  },
  {
    "q": "Cách tốt nhất để bảo vệ máy tính khỏi virus là gì?",
    "a": "Cài đặt phần mềm diệt virus và cập nhật thường xuyên."
  },
  {
    "q": "Đâu KHÔNG phải là quyền truy cập tệp tin của người dùng máy tính?",
    "a": "Chatting"
  },
  {
    "q": "Hệ điều hành sử dụng cơ chế nào để đảm bảo việc bảo vệ bộ nhớ?",
    "a": "Cơ chế phân trang và phân đoạn kèm phím bảo vệ"
  },
  {
    "q": "Tệp văn bản (.txt) khác với tệp nhị phân (.bin) ở điểm nào?",
    "a": "Tệp văn bản được lưu dưới dạng ký tự đọc được, còn tệp nhị phân được lưu dưới dạng mã máy."
  },
  {
    "q": "Điểm chung trong quan niệm của các nhà triết học duy vật thời kỳ cổ đại về vật chất là",
    "a": "Đồng nhất vật chất với vật thể cụ thể."
  },
  {
    "q": "Đặc điểm cơ bản của phủ định biện chứng là gì?",
    "a": "Sau ít nhất 2 lần phủ định, sự vật, hiện tượng phát triển có tính chu kỳ theo đường xoáy ốc mà thực chất của sự phát triển đó là sự biến đổi, trong đó giai đoạn sau vẫn bảo tồn những gì tích cực đã được tạo ra ở giai đoạn trước."
  },
  {
    "q": "Cái riêng tồn tại:",
    "a": "trong mối liên hệ đưa đến cái chung."
  },
  {
    "q": "Mâu thuẫn cơ bản là gì?",
    "a": "Là mâu thuẫn tác động trong suốt quá trình tồn tại của sự vật, hiện tượng, quy định bản chất, sự phát triển của chúng từ khi hình thành đến lúc tiêu vong."
  },
  {
    "q": "Hãy chọn luận điểm đúng.",
    "a": "Sự phát triển của các hình thái kinh tế - xã hội là một quá trình lịch sử - tự nhiên."
  },
  {
    "q": "Cơ sở hạ tầng của xã hội là:",
    "a": "toàn bộ các quan hệ sản xuất hợp thành cơ cấu kinh tế của xã hội."
  },
  {
    "q": "Thực chất của quan hệ biện chứng giữa cơ sở hạ tầng và kiến trúc thượng tầng là:",
    "a": "quan hệ giữa kinh tế và chính trị."
  },
  {
    "q": "Thiết chế nào có có vai trò trung tâm và quyết định trong kiến trúc thượng tầng?",
    "a": "Nhà nước"
  },
  {
    "q": "Quan hệ sản xuất là “xiềng xích” của lực lượng sản xuất khi nào?",
    "a": "Khi quan hệ sản xuất tỏ ra lạc hậu và mâu thuẫn với lực lượng sản xuất."
  },
  {
    "q": "Trong Python, khối lệnh con được xác định bằng cách nào?",
    "a": "Dùng thụt đầu dòng (indentation)"
  },
  {
    "q": "Kết quả của phép toán \"Py\" + \"thon\" là gì?",
    "a": "Python"
  },
  {
    "q": "Trong cấu trúc if...elif...else, khối lệnh else được thực thi khi nào?",
    "a": "Khi tất cả các điều kiện if và elif đều sai"
  },
  {
    "q": "Hàm range(1, 10, 2) có bước nhảy (step) là bao nhiêu?",
    "a": "2"
  },
  {
    "q": "Để xóa một file, ta dùng hàm nào trong module os?",
    "a": "os.remove()"
  },
  {
    "q": "Tổ chức phân cấp bộ nhớ trong của máy tính nhằm mục đích gì?",
    "a": "Tối ưu hóa tốc độ và hiệu quả sử dụng bộ nhớ"
  },
  {
    "q": "Bộ nhớ ảo là gì?",
    "a": "Một kỹ thuật cho phép chương trình sử dụng bộ nhớ lớn hơn bộ nhớ vật lý."
  },
  {
    "q": "Đâu là cơ chế giúp bảo vệ vùng nhớ giữa các tiến trình?",
    "a": "Cơ chế bảo vệ phần cứng kết hợp với phân trang/phân đoạn"
  },
  {
    "q": "Theo quan điểm mác xít, trong nhận thức và thực tiễn, cần xuất phát từ",
    "a": "Khách quan"
  },
  {
    "q": "Thuộc tính cơ bản nhất của vật chất, nhờ đó phân biệt vật chất với ý thức. Đó là thuộc tính nào?",
    "a": "Tồn tại khách quan."
  },
  {
    "q": "Hãy chọn phương án đúng nhất để hoàn thành câu.\nLiên hệ phổ biến là khái niệm nói lên rằng, mọi sự vật, hiện tượng trong thế giới",
    "a": "dù đa dạng phong phú nhưng đều nằm trong mối liên hệ với các sự vật hiện tượng khác, đều chịu sự tác động, quy định của các sự vật hiện tượng khác và có thể chuyển hóa thành các sự vật hiện tượng khác."
  },
  {
    "q": "Nhận thức là",
    "a": "quá trình phản ánh tích cực, tự giác và sáng tạo thế giới khách quan vào bộ óc con người trên cơ sở thực tiễn."
  },
  {
    "q": "Thế nào là thuật ngụy biện?",
    "a": "Đánh tráo các mối liên hệ cơ bản thành không cơ bản và ngược lại."
  },
  {
    "q": "Sự tác động của kiến trúc thượng tầng đối với cơ sở hạ tầng diễn ra theo xu hướng:",
    "a": "tùy theo từng yếu tố và sự phù hợp hay không của nó đối với cơ sở hạ tầng mà tác động tích cực hay tiêu cực."
  },
  {
    "q": "Phần mở rộng chuẩn của tệp mã nguồn Python là gì?",
    "a": ".py"
  },
  {
    "q": "Làm thế nào để in ra kết quả 3.14 từ biến pi = 3.14159 với độ chính xác 2 chữ số thập phân bằng f-string?",
    "a": "print(f\"{pi:.2f}\")"
  },
  {
    "q": "Để chuyển đổi chuỗi \"123\" thành số nguyên, ta dùng hàm nào?",
    "a": "int()"
  },
  {
    "q": "Đoạn mã sau in ra gì?\nif False:    \nprint(\"A\")\nelif True:    \nprint(\"B\")\nelse:    \nprint(\"C\")",
    "a": "B"
  },
  {
    "q": "Hàm range(2, 5) tạo ra dãy số nào?",
    "a": "2, 3, 4"
  },
  {
    "q": "RRAS cho phép chuyển đổi địa chỉ IP thông qua kỹ thuật nào sau đây?",
    "a": "NAT"
  },
  {
    "q": "Trong cấu trúc động, bộ nhớ được cấp phát như thế nào?",
    "a": "Cấp phát linh hoạt bộ nhớ khi chương trình yêu cầu"
  },
  {
    "q": "Về mặt khái niệm, cách mạng xã hội theo nghĩa hẹp được hiểu là",
    "a": "Là đỉnh cao của cuộc đấu tranh giai cấp, là cuộc đấu tranh lật đổ chính quyền, thiết lập một chính quyền mới tiến bộ hơn."
  },
  {
    "q": "Kết quả của phép toán 10 // 3 là bao nhiêu?",
    "a": "3"
  },
  {
    "q": "Kết quả của đoạn mã sau là gì?\nx = 10\nif x > 5:    \nprint(\"Lớn\")\nelse:    \nprint(\"Nhỏ\")",
    "a": "Lớn"
  },
  {
    "q": "Lệnh nào dùng để thoát khỏi vòng lặp ngay lập tức?",
    "a": "break"
  },
  {
    "q": "Nhân của hệ thống thực hiện chức năng gì?",
    "a": "Quản lý bộ nhớ, lập lịch cho chương trình, quản lý thiết bị"
  },
  {
    "q": "F-string f\"{10/3:.2f}\" sẽ hiển thị kết quả nào?",
    "a": "3.33"
  },
  {
    "q": "Phát biểu nào sau đây ĐÚNG với quan điểm của triết học Mác - Lênin về tính giai cấp của ý thức xã hội?",
    "a": "Tính giai cấp của ý thức xã hội biểu hiện cả ở tâm lý xã hội lẫn ở hệ tư tưởng."
  },
  {
    "q": "Khi bấm một phím cơ bản (các kí từ a - z, A -Z, 0 - 9), lượng dữ liệu truyền về PC là bao nhiêu?",
    "a": "1 byte"
  },
  {
    "q": "Phát biểu nào là SAI khi nói về phương thức kết nối quay số (dial-up)?",
    "a": "Kết nối Dial-up luôn thường trực 24/7"
  },
  {
    "q": "Giao thức nào sau đây được sử dụng để truyền dữ liệu IP qua đường truyền nối tiếp?",
    "a": "PPP"
  },
  {
    "q": "Cấu trúc phân đoạn chia bộ nhớ theo cách nào?",
    "a": "Theo các segment của chương trình"
  },
  {
    "q": "NFS (Network File System) là gì?",
    "a": "Giao thức cho phép truy cập tệp tin từ xa"
  },
  {
    "q": "Phép biện chứng duy vật là:",
    "a": "khoa học về sự liên hệ phổ biến, là khoa học về những quy luật phổ biến của sự vận động và phát triển của tự nhiên, xã hội loài người và tư duy và là học thuyết về sự phát triển dưới hình thức hoàn bị nhất, sâu sắc nhất và không phiến diện."
  },
  {
    "q": "Lỗi SyntaxError trong Python thường xảy ra khi nào?",
    "a": "Khi vi phạm quy tắc ngữ pháp của ngôn ngữ"
  },
  {
    "q": "ROM là viết tắt của cụm từ nào?",
    "a": "Read Only Memory."
  },
  {
    "q": "Hệ điều hành là gì?",
    "a": "Hệ điều hành là chương trình hệ thống điều khiển và hợp tác việc sử dụng phần cứng giữa những chương trình ứng dụng khác nhau cho những người dùng khác nhau."
  },
  {
    "q": "Cấu trúc của một phần mềm máy tính bao gồm những gì?",
    "a": "Thuật toán, các chương trình, cơ sở dữ liệu"
  },
  {
    "q": "Transistor bán dẫn ra đời vào năm nào?",
    "a": "1947"
  },
  {
    "q": "Đặc điểm của bộ nhớ ROM là?",
    "a": "Chỉ cho phép đọc dữ liệu"
  },
  {
    "q": "Dụng cụ nào sau đây cần để phục vụ tháo lắp máy tính?",
    "a": "Card kiểm tra main."
  },
  {
    "q": "Mô hình hệ điều hành client-server có ưu điểm nào sau đây?",
    "a": "Dễ dàng sửa đổi và cập nhật."
  },
  {
    "q": "Trong hệ điều hành có cấu trúc đơn giản, điều nào sau đây là đúng?",
    "a": "Tất cả chức năng nằm trong một khối chương trình lớn có thể gọi lẫn nhau"
  },
  {
    "q": "Ở Ấn Độ thời cổ đại, triết học được hiểu là gì?",
    "a": "Con đường suy ngẫm để dẫn dắt con người đến với lẽ phải."
  },
  {
    "q": "Nguồn gốc của phương pháp siêu hình:",
    "a": "Từ phương pháp phân tích trong khoa học tự nhiên và đặc biệt là các thành tựu của cơ học cổ điển Newton."
  },
  {
    "q": "Quan niệm nào khẳng định giữa các sự vật, hiện tượng của thế giới khách quan luôn luôn tồn tại trong tính quy định và tương tác, làm biến đổi lẫn nhau?",
    "a": "Quan niệm biện chứng của Mác."
  },
  {
    "q": "Điều kiện kinh tế - xã hội cho sự ra đời của Triết học Mác – Lênin?",
    "a": "Sự ra đời và phát triển mạnh mẽ của nền sản xuất đại công nghiệp."
  },
  {
    "q": "Chọn câu trả lời đúng.\nMác và Ăngghen đã kế thừa ở Hêghen và Phoi ơ bắc",
    "a": "chủ nghĩa duy vật vô thần và phép biện chứng."
  },
  {
    "q": "Mác đã kế thừa chủ nghĩa duy vật của ai để xây dựng hệ thống triết học của mình?",
    "a": "Phoi-ơ-bắc"
  },
  {
    "q": "Các nhà triết học duy vật thế kỷ XVII và XVIII đã quy mọi hình thức vận động của vật chất thành hình thức nào?",
    "a": "Vận động cơ học."
  },
  {
    "q": "Các thành tựu khoa học tự nhiên cuối TK19 – đầu TK20, minh chứng cho tính chất nào của nguyên tử?",
    "a": "Nguyên tử không nhỏ nhất, có thể bị phân chia và chuyển hóa."
  },
  {
    "q": "Theo quan điểm mác xít, trong nhận thức và thực tiễn, cần căn cứ vào",
    "a": "cả hai yếu tố khách quan và chủ quan."
  },
  {
    "q": "Ph. Ăng ghen đã phân chia vận động thành 5 hình thức cơ bản. Sự phân chia đó dựa trên những nguyên tắc nào?",
    "a": "Các hình thức vận động phải tương ứng với trình độ nhất định của tổ chức vật chất."
  }
];
