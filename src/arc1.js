const arc1 = [
  {
    title: 'Chiếc ghế trống',
    place: 'Quán Quito · 30.12.1975',
    voice: 'Nhật ký của Juan García Madero',
    intro: [
      'Tối nay tôi đem bán cuốn Dân luật. Ông chủ hiệu sách cũ giở đến trang bốn mươi sáu, chỗ tôi vẽ một con ngựa giữa hai điều khoản về hôn nhân. Ông trừ của tôi hai peso. Con ngựa đáng giá ít nhất là ba.\n\nTôi vào quán Quito, gọi một suất ăn nóng, rồi vì trông thấy Arturo Belano và Ulises Lima ở bàn cạnh cửa sổ, tôi đổi thành ba cốc cà phê.\n\nTôi tên là Juan García Madero, mười bảy tuổi. Từ ngày gia nhập nhóm thơ hiện thực nội tạng, đây là lần đầu tiên tôi có đủ tiền mời hai người sáng lập uống thứ gì đấy.',
      'Belano hỏi tôi biết gì về Cesárea Tinajero. Tôi đáp bà là một nhà thơ Mexico. Anh bảo thế thì ba đứa mình biết gần bằng nhau.\n\nLima lôi trong tất ra một mẩu báo. Hơn bốn mươi năm trước, bà từng làm một tờ tạp chí ở thành phố này. Rồi bà đi đâu, đến cả ông bạn già của bà cũng chỉ nhớ mang máng. Hai anh định đi tìm.\n\n“Cho em đi với.”\n\nBelano nhích ghế, nhường chỗ cho anh bồi đặt khay xuống. Trên khay có một phong bì đề tên tôi, ghi đủ cả hai họ. Thì ra từ hôm qua họ đã tính phần tôi rồi.'
    ],
    choice: {
      prompt: 'Anh bồi đợi tôi xé phong bì. Có ba tấm ảnh nhỏ bên trong.',
      options: [
        {
          label: 'Hỏi ai đã chụp ảnh',
          reply: '“Tôi chụp. Cậu thấy có ra gì không?”\n\nAnh bồi mới mua lại cái máy ảnh lấy liền của tay chụp dạo ngoài quảng trường. Hễ có đôi nào vào quán, anh lại mời họ chụp chung. Hôm qua chỉ có hai người này chịu ngồi cho anh chụp.\n\nAnh giơ phong bì lên soi đèn. Ở góc có hai lỗ thủng sát nhau. Anh thường ghim những phong bì như thế vào sổ nợ. “Cậu hỏi hộ xem bao giờ thì một trong hai ông ấy có sách bán nhé.”',
          keepsake: 'Phong bì có hai lỗ ghim'
        },
        {
          label: 'Hỏi sao cốc của tôi bị sứt',
          reply: 'Anh bồi đổi cốc cho tôi. Anh bảo trước kia có một bà khách cứ đòi uống bằng cái cốc này. Bà cầm bằng tay trái, thành thử chỗ sứt nằm phía bên kia, vừa khéo để gác điếu thuốc.\n\nTôi hỏi có phải bà tên Cesárea. Anh lấy khăn lau một vệt sữa trên cổ tay, nghĩ khá lâu rồi đáp bà tên gì thì anh chịu, nhưng nếu cậu cần biết bà uống mấy thìa đường, cậu cứ việc hỏi.\n\nTôi hỏi. Anh bảo bốn.',
          keepsake: 'Bà khách thuận tay trái, bốn thìa đường'
        }
      ]
    },
    bridge: 'Cả ba tấm đều chụp cái bàn chúng tôi đang ngồi, tối hôm qua. Anh bồi có thói quen ghi giờ chụp vào lưng ảnh, phòng khi khách bảo lúc ấy mình đang ở nhà với vợ. Phía dưới mấy con số là chữ của Lima.\n\n“Cậu muốn biết bọn mình sắp đi đâu thì cứ xem từ lúc chúng tôi còn ngồi đủ cho tới lúc anh ấy dọn bàn.”',
    aftermath: 'Sonora. Tôi viết tên cái bang ấy lên khăn giấy, gấp lại, đút vào túi quần. Cả đời tôi chưa đi xa đến thế.\n\nLima muốn sáng mai tôi ghé một tòa soạn nhỏ, nơi vẫn còn giữ sổ sách của mấy tờ báo thơ đã đình bản. Ở đấy có thể tìm được tên thị trấn. Anh vẽ đường đi ở mặt sau hóa đơn.\n\nVề đến nhà tôi mới nhớ đã để quên cái hóa đơn dưới đĩa. Tôi quay lại. Qua cửa kính, tôi thấy anh bồi đang ngồi vào chỗ của Lima, hai chân gác lên ghế Belano, đọc một cuốn sách to tướng.',
    extra: 'Anh bồi quán Quito, năm 1978',
    memory: '“Một cậu đến lấy lại tờ hóa đơn. Cậu ấy cứ nhìn cuốn sách của tôi mãi. Tôi bảo thích thì cầm về, tôi mua ở hàng sách cũ có mấy đồng. Cậu ấy lật đến chỗ có con ngựa rồi phá lên cười. Thế là tôi giữ lại. Tôi muốn đọc đến đấy xem có gì buồn cười.”'
  },
  {
    title: 'Mặt sau tờ mục lục',
    place: 'Thành phố Mexico · 31.12.1975',
    voice: 'Nhật ký của Juan García Madero',
    intro: [
      'Chín giờ sáng. Địa chỉ Lima cho tôi là một tiệm sửa quạt. Tôi đi qua đi lại ba lần. Lần thứ tư, ông thợ thò đầu ra bảo nếu cậu là nhà thơ thì đi thẳng vào trong, nhớ cúi xuống.\n\nTôi cúi xuống tránh một cái quạt trần. Tòa soạn nằm phía sau tấm rèm ngăn đôi căn nhà. Một bà đeo kính đang tháo chỉ ở gáy những tập san cũ để lấy bìa đóng lịch. Còn hai anh bạn của tôi, hai vị sáng lập, đang ngồi dưới đất, mỗi người ôm một chồng giấy cao đến cằm.',
      'Bà đeo kính tên Inés. Bà bảo ở đây cứ ba tờ báo ra đời thì hai tờ chết trước khi kịp trả tiền in. Tờ thứ ba sống nhờ đăng cáo phó hai tờ kia. Chính bà đã soạn một tập mục lục cho tất cả những người từng có thơ đăng trên báo của họ.\n\nTôi hỏi tên Cesárea Tinajero. Bà chỉ cái hộp đựng khuy áo. Dưới đáy có mấy dải giấy cắt từ cùng một trang mục lục. Một dải còn dính chỉ đỏ. Lúc tôi gỡ sợi chỉ ra, một mảnh giấy mỏng gấp làm tư rơi vào lòng tôi.'
    ],
    choice: {
      prompt: 'Cả hai anh cùng chìa tay. Tôi đưa mảnh giấy cho ai xem trước?',
      options: [
        {
          label: 'Đưa cho Belano soi dưới đèn',
          reply: 'Belano lấy móng tay miết cho phẳng nếp gấp. Anh chỉ tôi một dấu nhỏ ngoài lề giống hệt hai con nòng nọc bơi ngược chiều. Thợ sửa bản in dùng nó khi cần đổi chỗ hai chữ.\n\n“Ở Chile anh từng làm nghề này à?”\n\n“Không. Anh từng bị người ta đổi chỗ hai chữ.”\n\nTôi muốn hỏi hai chữ nào, anh đã gấp giấy lại. Anh hứa tối nay sẽ đọc cho tôi nghe cả hai dị bản, nếu tôi đủ sức thức đến nửa đêm.',
          keepsake: 'Dấu đổi chỗ hai chữ ngoài lề'
        },
        {
          label: 'Đưa cho Lima đọc nét bút chì',
          reply: 'Lima ghé tờ giấy sát mắt đến nỗi chóp mũi anh dính một tí chì. Anh đọc mấy con số bằng giọng ngâm thơ vẫn dùng ở quán Quito. Mười hai dòng, mỗi dòng hai mươi xu. Dưới cùng, ai đó cộng thành hai peso chẵn.\n\n“Cậu thấy chưa, García Madero, ngay từ thời ấy đã có người ăn bớt của thợ sắp chữ.”\n\nAnh mượn tôi cục tẩy. Tôi đành giằng tờ giấy lại. Anh mà sửa cho đúng thì anh thợ ấy cũng có đòi lại được đồng nào đâu.',
          keepsake: 'Bốn mươi xu tiền công còn thiếu'
        }
      ]
    },
    bridge: 'Bà Inés đặt trước mặt tôi một hàng bìa hồ sơ. Muốn tìm tập của Cesárea thì phải biết tên tờ báo bà ấy làm.\n\nHồi soạn mục lục, bà Inés đã nghĩ ra cách tiết kiệm được cả một dòng in tên báo trên mỗi trang. Bà tận dụng chữ cái đầu của từng cái tên trong danh sách. Bây giờ tôi chỉ cần ghép lại trang giấy đã bị bà đem cắt làm dây buộc lịch.',
    aftermath: 'Caborca. Vừa là tên tạp chí của Cesárea, vừa là tên một thị trấn ở Sonora. Trong bìa hồ sơ mang cái tên ấy có nửa tờ giấy khớp với mảnh tôi nhặt được. Tôi lật cả hai lại.\n\nỞ mặt sau có một bài thơ ngắn về một chiếc cốc bị nứt. Tôi đọc hai lượt, lượt sau chậm hơn vì đã biết chỗ nào nên dừng lâu một chút. Dưới bài thơ chẳng có tên ai.\n\nBà Inés cho chúng tôi chép lại. Bà còn tìm thấy một túi vé xe cũ. Một bản in thử khác đã theo người nào đó về miền bắc.',
    extra: 'Inés, bên tiệm sửa quạt, năm 1981',
    memory: '“Thằng nhỏ xin tôi một tờ giấy thật tốt để chép. Tôi cho nó tờ lịch tháng Hai. In sai, thiếu ngày hai mươi chín. Cậu biết nó làm gì trước khi chép không? Nó lấy thước kẻ thêm một ô, ghi ngày hai mươi chín vào. Tôi hỏi để làm gì. Nó bảo biết đâu hôm ấy cháu có hẹn.”'
  },
  {
    title: 'Chuyến xe đêm',
    place: 'Mexico · Đêm 31.12.1975',
    voice: 'Nhật ký của Juan García Madero',
    intro: [
      'Mười một giờ đêm. Trong lúc mọi người lo kiếm đủ mười hai quả nho để ăn vào lúc giao thừa, Lupe bước ra cửa, tay xách một cái túi vải, hỏi trong số chúng tôi ai biết thay lốp xe.\n\nLima biết. Thế là cô bảo anh ra kiểm tra cái lốp dự phòng trong cốp chiếc Impala trắng. Belano đi đổ xăng. Tôi được giao trông chừng nồi nước sôi trong lúc cô vào lấy áo.\n\nCó tiếng ai gọi cô từ dưới phố. Tôi định ra cửa sổ nhìn, Lupe từ trong buồng nói vọng ra, cứ để mặc người ta gọi.',
      'Lupe rót nước vào bình giữ nhiệt. Cô muốn ra khỏi thành phố ngay đêm nay. Cô đã thu xếp để có người nhắn tin cho chị em ở nhà biết cô đi đường bình an.\n\n“Còn cậu, cậu bảo người nhà thế nào?”\n\nTôi chưa nghĩ đến chuyện ấy. Cô xé cho tôi nửa tờ giấy gói nho. Tôi viết thư cho cô chú, nhờ bà hàng xóm sáng mai đem sang. Đến lúc xuống xe chạy trở lên sửa chữ “vài” trong “vài hôm” thành chữ “ít” trong “ít lâu”, tôi mới sực nhớ chẳng có lấy một cái áo để thay.'
    ],
    choice: {
      prompt: 'Lupe mở cửa xe. “Ngồi cạnh tôi đi. Chọn lấy một việc mà làm.”',
      options: [
        {
          label: 'Giữ bản đồ, tìm chỗ gọi điện',
          reply: 'Cuốn bản đồ đã mất bìa. Lupe đưa tôi cây bút chì kẻ mắt, bảo cứ qua thị trấn nào có trạm điện thoại đường dài thì khoanh lại. Ở trang đầu, cô đã ghi sẵn một số máy và giờ trực của bà bạn làm ở tổng đài.\n\n“Chẳng may lạc nhau, cậu gọi đến đấy, đọc tên thị trấn rồi cúp máy. Bà ấy sẽ ghi lại.”\n\nTôi đọc thuộc số máy sau hai lượt. Cô bắt tôi đọc lại khi đang nghe đài tường thuật bóng đá. Lần này tôi sai.',
          keepsake: 'Số máy của người trực tổng đài'
        },
        {
          label: 'Chia tiền xăng cho từng chặng',
          reply: 'Lupe đổ tiền lẻ vào lòng tôi. Tôi chia làm bốn phần bằng nhau trên ghế. Cứ mỗi lần Belano vào số, vài đồng lại lăn vào khe đệm. Chúng tôi vớt lên được nhiều hơn số bỏ ra ban đầu.\n\nLupe gói riêng một phần vào chiếc khăn tay. Chỗ ấy đủ mua một vé xe khách về thành phố.\n\n“Cho ai?”\n\n“Cho đứa nào muốn về trước.”\n\nCô cất gói tiền vào hộp đựng găng tay. Một lúc sau, trong bóng tối, tôi nghe tiếng cô mở hộp kiểm tra lại cái chốt.',
          keepsake: 'Tiền vé về trong chiếc khăn tay'
        }
      ]
    },
    bridge: 'Ra khỏi thành phố, Lupe lật túi vé của bà Inés. Bên trong là cuống vé của mấy người đi giao hàng hồi tháng Mười Một. Người đem bản in đi từ Hermosillo lúc 22 giờ 10, đổi xe ở Santa Ana rồi đến Caborca. Bà Inés còn nhớ người ấy than phiền phải xách cả đống hành lý từ bến này sang bến kia. Đi nhanh mấy cũng mất hai mươi lăm phút.',
    aftermath: 'Elena, cô thợ học việc ở nhà in. Trên tờ biên nhận tiền xe của cô có dòng tái bút cảm ơn bà Inés về chỗ giấy in thử đã cho để gói cam.\n\n“Thế cô ấy có làm thơ không?” Lupe hỏi.\n\nKhông ai biết. Cả ba chúng tôi đã chép bài thơ ấy vào sổ mà chẳng ai nghĩ đến việc hỏi bà Inés câu đó.\n\nMấy ngày sau, đến tấm biển chào mừng khách vào bang Sonora, Lupe bảo dừng xe. Cô chia cho mỗi đứa một quả cam. Chúng tôi ăn đứng bên đường. Bóc xong, tay tôi thơm đến tận chiều.',
    extra: 'Lupe, ở một trạm xăng miền bắc',
    memory: '“Tôi mua bốn quả cam ngay ở cửa hàng cạnh trạm xăng. Juan ngủ suốt lúc đổ xăng, lúc tôi đi mua, cả lúc tôi gọi cậu ta dậy trả tiền. Đến khi thấy cam thì cậu ta ngồi thẳng lên, cứ đòi tôi cho xem giấy gói. Tôi đưa cậu ta cái túi ni lông.”'
  }
];
