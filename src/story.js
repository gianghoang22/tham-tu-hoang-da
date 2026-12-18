const original=[
{
 name:'Chiếc ghế trống', place:'Quán Quito · 31.12.1975', voice:'Nhật ký của Juan García Madero', sound:'cafe',
 text:'Tôi mười bảy tuổi. Đêm cuối năm, hai nhà thơ Arturo Belano và Ulises Lima rủ tôi đi tìm Cesárea Tinajero. Bà đã biến mất khỏi văn đàn Mexico hơn bốn mươi năm trước.',
 quote:'Tôi hỏi đi đâu. Anh bồi bàn dúi vào tay tôi ba tấm ảnh. “Hai anh kia bảo cậu cứ nhìn mặt sau.”',
 item:'Phong bì của người bồi bàn', label:'Ba bức ảnh', goal:'Lật từng ảnh, rồi chọn theo thứ tự từ sớm đến muộn để ghép tên một bang.',
 verify:'Ghép địa danh', hint:['Mỗi ảnh có giờ chụp và hai chữ cái ở mặt sau. Sau khi lật hết, chạm lần nữa vào từng ảnh để đánh số.','Hai nhà thơ cùng ngồi lúc 20:10. Lúc 21:35 chỉ còn một người. Đến 23:50 thì cả hai ghế đều trống.'],
 found:'Sonora', note:'Ba mảnh chữ SO, NO và RA đưa chúng tôi về phía bắc, tới bang Sonora.',
 after:'Khi tôi đọc ra cái tên ấy, Lupe đã ngồi trên chiếc Impala ngoài cửa. Cô dịch sang nhường chỗ cho tôi. Trên ghế sau có bốn quả cam và một cuốn bản đồ mất bìa.',
 more:'Đi về phía bắc', extra:'Người bồi bàn, năm 1978', memory:'“Đêm nào họ cũng đổi bàn. Bàn gần cửa sổ để viết. Bàn gần bếp để cãi nhau. Lúc thanh toán thì cả hai bàn đều trống.”'
},{
 name:'Đường về Caborca', place:'Sonora · 08.01.1976', voice:'Lupe, trên ghế trước', sound:'desert',
 text:'Đến rìa thị trấn, chúng tôi dừng ở một quán trọ. Một người đàn bà ở đó từng giao giấy cho nhà in đã in thơ Cesárea. Bà vẽ đường bằng ngón tay trên nắp xe đầy bụi.',
 quote:'“Đi về phía mặt trời lặn. Đến cối xay thì rẽ lên bắc. Nghe tiếng còi tàu, quay về phía bình minh. Qua cầu rồi cứ đi thẳng thêm một chặng.”',
 item:'Bản đồ vẽ trên nắp xe', label:'Sơ đồ thị trấn', goal:'Từ quán trọ, lần theo lời chỉ đường. Chọn bốn điểm dừng nối nhau bằng đường kẻ.',
 verify:'Đối chiếu lộ trình', hint:['Bắc ở phía trên bản đồ. Mặt trời lặn ở phía tây và mọc ở phía đông. Mỗi đoạn đường nối hai điểm liền kề.','Đi sang trái đến cối xay, lên nhà ga rồi sang phải hai lần, qua cầu và tới nhà in.'],
 found:'Nhà in bên kia cầu', note:'Từ quán trọ đi qua cối xay, nhà ga và cây cầu. Nhà in ở ngay phía bên kia.',
 after:'Máy in đã được bán đi. Elena, cô thợ sắp chữ, lục túi áo tìm một chiếc chìa khóa rồi chợt bật cười. “Cái tủ ấy dùng khóa số.” Cô hẹn chúng tôi ngày mai. Sáng hôm sau, chúng tôi đi tìm Cesárea ở một làng khác.',
 more:'Nghe cuộn băng',extra:'Lupe, bên trạm xăng', memory:'“Mấy ông nhà thơ thì thuộc tên tất cả các vì sao. Vậy mà từ lúc rời thành phố đến giờ, chính tôi là người phải nhớ xe đang đỗ ở đâu.”'
},{
 name:'Ngăn kéo bụi đỏ', place:'Caborca · 17.06.1989', voice:'Băng ghi âm số 07 · Elena, thợ in',sound:'archive',
 text:'Mười ba năm sau, một phóng viên lần theo chuyến đi của bốn người trẻ. Trong băng, Elena kéo một cái tủ sắt ra khỏi tường. Có tiếng kim loại va vào nhau.',
 quote:'“Bà ấy đặt mã theo một bài thơ bằng hình. Trước hết, mặt hồ lặng gió. Rồi biển nhấp nhô. Cuối cùng là hàm răng sắc của dãy núi. Cậu thử đi.”',
 item:'Bảng mẫu của thợ in',label:'Khóa ngăn kéo',goal:'Đối chiếu ba hình ảnh trong lời Elena với bảng mẫu. Chỉnh ba số trên ổ khóa theo đúng thứ tự.',
 verify:'Mở ngăn kéo',hint:['Hãy đọc hình dạng từng nét in. Hồ lặng là một đường thẳng, biển động là một đường cong lượn sóng.','Đường thẳng ứng với 2, sóng tròn ứng với 1 và đỉnh núi nhọn ứng với 7.'],
 found:'Ngăn kéo 217',note:'Mã 217 mở ra một bản in thử vô danh, một tấm bìa khoét bốn ô và một mảnh giấy hướng dẫn.',
 after:'Tiếng ngăn kéo bật ra. Có người huýt sáo sát máy ghi âm. Elena bảo bà nhớ người khách đã trả tiền cả những tờ in hỏng vì mặt kia còn trắng. Bà không còn nhớ khuôn mặt ấy.',
 more:'Mở tập bản thảo',extra:'Elena, một đoạn băng ghi đè',memory:'“Nhiều năm liền, tôi cứ tưởng tiếng rì rì ấy là tiếng máy in nhà mình. Hôm qua nghe lại tôi mới biết là tiếng ong trong tường.”'
},{
 name:'Bốn ô cửa sổ',place:'Thành phố Mexico · 31.12.1996',voice:'Bàn biên tập · Số báo cuối cùng',sound:'city',
 text:'Tôi là người đã ghi cuộn băng ấy. Bảy năm nay, bản in thử vẫn nằm trong ngăn bàn của tôi. Đêm nay tờ báo đóng cửa. Còn chỗ cho đúng một bài thơ.',
 quote:'Lupe vừa gọi. “Tôi biết cách đọc tấm bìa. Mũi tên chỉ về sao Bắc Đẩu. Vết cà phê ở phía mặt trời lặn. Đọc từ trên xuống, mỗi hàng một chữ.”',
 item:'Khuôn đọc bằng bìa cứng',label:'Lời nhắn ở lề trang',goal:'Xoay và lật tấm bìa theo lời Lupe. Bốn ô cửa sẽ để lộ lời dặn của người gửi bản thảo.',
 verify:'Đọc lời nhắn',hint:['Đặt hướng bắc ở trên như bản đồ. Vết tròn màu nâu phải ở phía tây. Lật mặt sẽ đổi bên trái và bên phải.','Hãy xoay cho mũi tên chỉ thẳng lên trên. Sau đó, nếu vết cà phê ở bên phải thì lật mặt bìa.'],
 found:'Xin để trống tên',note:'Bốn ô hiện lên bốn chữ “Xin để trống tên”. Không ai xác nhận được tác giả của bài thơ.',
 after:'Nửa đêm kém mười. Từ nhà in, có người gọi hỏi tôi sẽ cho sắp chữ gì dưới bài thơ. Tôi nhìn vào chỗ trống bằng chiều dài của một cái tên.',
 more:'Đến bàn biên tập',extra:'Lupe, cuối cuộc gọi',memory:'“Năm ấy chúng tôi đi tìm một người. Thế mà hai mươi năm nay, ai gọi cho tôi cũng chỉ hỏi về một bài thơ.”'
}];
const poem='Trong chiếc cốc của người đi vắng<br>một con tàu trắng<br>đi hết chiều dài vết nứt.<br><br>Đến sáng<br>cà phê vẫn còn ấm.';
const endings=[
 {choice:'In bài thơ, để trống tên',name:'Mười bảy lá thư',tag:'Khuyết danh',text:'Bài thơ lên báo với một hàng trống ở dưới. Tuần sau, mười bảy người viết thư nhận mình là tác giả. Một người còn vẽ cho tôi xem chiếc cốc.',last:'Tôi giữ cả mười bảy lá thư. Mùa đông năm sau, khi phải dọn nhà, tôi tìm một hộp đủ rộng để chúng nằm cạnh nhau.'},
 {choice:'Ghi tên Cesárea Tinajero',name:'Tên trên mặt báo',tag:'Cesárea Tinajero',text:'Số báo bán hết trước buổi trưa. Tên của Cesárea cuối cùng cũng xuất hiện trên mọi sạp báo trong thành phố. Tôi cắt một bản gửi cho Elena.',last:'Đêm đó bà gọi. “Tôi đã nói với cậu là tôi không nhớ mặt mà.” Ở đầu dây bên kia, có tiếng bà gấp tờ báo lại, rất lâu.'},
 {choice:'Giữ lại bản thảo',name:'Trang báo trắng',tag:'Chưa công bố',text:'Tôi xin nhà in chừa nguyên khoảng giấy trắng. Chủ sạp báo dưới nhà lấy bút chì tính tiền lên đó. Một đứa trẻ vẽ cửa sổ cạnh những con số.',last:'Trên chuyến xe về phía bắc, tôi đặt tờ báo lên đầu gối. Trong ô cửa đứa trẻ đã mở, tôi viết câu thơ đầu tiên của mình.'}
];
const introInfo='<p>Cuối năm 1975, Juan García Madero gia nhập một nhóm thơ ở Thành phố Mexico. Cùng Arturo Belano, Ulises Lima và Lupe, cậu lên đường tìm dấu vết nữ thi sĩ Cesárea Tinajero.</p><p>Trò chơi phỏng theo <i>Thám tử hoang dã</i> (<i>Los detectives salvajes</i>, 1998) của Roberto Bolaño. Cách kể luân phiên giữa nhật ký và lời chứng lấy cảm hứng từ cấu trúc tiểu thuyết. Câu đố bằng nét vẽ gợi từ bài thơ thị giác <i>Sión</i>.</p><p>Đây là một ngoại truyện không chính thức. Các bức ảnh, bản đồ, nhân vật Elena, người phóng viên, lời thoại, bài thơ về chiếc cốc và các kết cục được sáng tác riêng cho trò chơi.</p>';
const guide='<p>Hãy tìm dấu vết của nữ thi sĩ Cesárea Tinajero qua chín chương. Mỗi chương có hai trang kể chuyện, một lựa chọn đối thoại và một vật chứng.</p><ul><li>Chọn câu hỏi để nghe thêm một lời kể. Những chi tiết thu được sẽ trở lại ở các chương sau. Đọc lời kể để giải mã vật chứng, sau đó kiểm tra đáp án. Bạn có thể thử lại bao nhiêu lần tùy ý.</li><li>Mở <b>Sổ tay</b> để đọc lời chứng và những phát hiện đã ghi lại. Mỗi chương có hai mức <b>Gợi ý</b>.</li><li>Ở số báo cuối cùng, quyết định của bạn dẫn đến một trong ba kết cục. Hãy đọc thư của Lupe để thấy những chi tiết thay đổi theo lựa chọn của bạn.</li></ul><p>Dùng ← và → để lật trang truyện, Tab để di chuyển, Enter hoặc phím cách để chọn, Esc để đóng cửa sổ. Bạn có thể bật nhạc bằng biểu tượng loa.</p>';
