// ============================================================================
// MẶC NGỌC CUNG KÝ · ĐẠI ĐIỂN MỞ RỘNG (v4.0.0 — 100% NỘI DUNG TỰ SẢN XUẤT)
// 20 Kỳ Án Mật Vụ · 8 Linh Dược + 8 Cổ Vật Trấn Cung · 24 Câu Phi Hoa Lệnh
// 12 Chương Cốt Truyện Mật Ký · 24 Thành Tựu & Danh Hiệu Độc Quyền
// ============================================================================

const EXP_STORAGE_PREFIX = 'macngoc-exp-v4:';

// --- 1. 20 KỲ ÁN MẬT VỤ CẤM THÀNH (4 TUYẾN ÁN) ---
export const PALACE_CASES = [
  {
    id: 'case-01', arc: 'Án Độc Dược', difficulty: 1, title: 'Chén Trà Bạch Cúc Lệch Mùi',
    prompt: 'Trong khay trà dâng lên điện phía Đông, một chén trà bạch cúc thoảng mùi hạnh nhân rất nhẹ. Tiểu cung nữ bưng khay run rẩy không dám lên tiếng.',
    choices: [
      { label: 'Ngửi kỹ bã trà, đối chiếu dược tính', req: { intelligence: 12 }, win: { merit: 6, reputation: 4, silver: 35, log: 'Phá án Chén Trà Bạch Cúc: nhận diện đúng khổ hạnh nhân, ngăn họa trước điện.' }, fail: { health: -4, merit: 2, log: 'Ngửi thử trà độc nên hơi choáng, vẫn kịp báo Thái Y viện.' } },
      { label: 'Lập tức đánh rơi khay để hủy chén trà, chịu phạt thay', req: { speech: 10 }, win: { reputation: 6, envy: -4, favor: 3, log: 'Khéo léo mượn cớ trượt tay hủy trà độc, được khen cơ trí.' }, fail: { silver: -15, merit: 2, log: 'Bị khấu tiền bổng vì làm vỡ chén ngự, nhưng tránh được đại họa.' } },
      { label: 'Bí mật giữ lại một giọt làm bằng chứng điều tra chủ mưu', req: { intelligence: 20 }, win: { merit: 10, silver: 60, intelligence: 3, log: 'Lần ra manh mối dược phòng tư nhân từ giọt trà độc!' }, fail: { envy: 5, merit: 3, log: 'Manh mối bị đánh động, kẻ sau màn sinh lòng đề phòng.' } }
    ]
  },
  {
    id: 'case-02', arc: 'Án Mật Thư', difficulty: 1, title: 'Phong Thư Sáp Đỏ Dưới Bậc Đá',
    prompt: 'Sau cơn mưa rào ở Ngự hoa viên, nàng nhặt được phong thư bọc sáp đỏ rơi cạnh gốc hải đường, trên phong không đề tên nhưng đóng nửa dấu ấn Nội vụ phủ.',
    choices: [
      { label: 'Hơ nhẹ trên đèn lồng đọc chữ ẩn bằng nước gạo', req: { intelligence: 15 }, win: { intelligence: 4, merit: 7, silver: 45, log: 'Giải mã mật thư nước gạo, tố giác vụ gian lận sổ sách vải lụa.' }, fail: { merit: 2, log: 'Chữ mực nhòe đi quá nửa, chỉ đọc được vài dòng rời rạc.' } },
      { label: 'Nộp nguyên phong cho Tổng quản để giữ mình trong sạch', req: null, win: { merit: 5, envy: -3, silver: 25, log: 'Nộp nguyên mật thư sáp đỏ, được ghi nhận thận trọng.' } },
      { label: 'Dùng lời khéo dò hỏi thái giám trực vườn', req: { speech: 15 }, win: { speech: 4, reputation: 6, silver: 40, log: 'Dò ra kẻ đánh rơi mật thư, nắm thế chủ động trong cung.' }, fail: { envy: 4, log: 'Tên thái giám cảnh giác chối bay biến.' } }
    ]
  },
  {
    id: 'case-03', arc: 'Án Cổ Vật', difficulty: 1, title: 'Chiếc Trâm Bích Ngọc Bị Đánh Tráo',
    prompt: 'Trước giờ đại yến, Thượng Phục cục phát hiện chiếc trâm bích ngọc tiến cống có vết rạn giả, nghi bị thợ trong cung đánh tráo hàng thật.',
    choices: [
      { label: 'Soi ánh nến kiểm tra vân ngọc và dấu khắc đáy trâm', req: { art: 14 }, win: { art: 4, merit: 8, silver: 55, log: 'Phát hiện vân khắc giả trên trâm tiến cống, lập công lớn.' }, fail: { merit: 2, log: 'Không đủ kinh nghiệm giám ngọc, phải nhờ lão tượng sư hỗ trợ.' } },
      { label: 'Khóa cổng cục, cho đối chất từng hộp niêm phong', req: { reputation: 12 }, win: { reputation: 6, merit: 7, silver: 45, log: 'Trấn áp hiện trường dứt khoát, tìm lại trâm thật trong tay áo kẻ gian.' }, fail: { envy: 5, log: 'Kẻ gian kịp tẩu tán, khiến nhiều người bất mãn vì bị khám xét.' } },
      { label: 'Mượn danh nghĩa sửa trâm, âm thầm thay mẫu dự phòng', req: { beauty: 15 }, win: { favor: 4, reputation: 4, silver: 30, log: 'Xử lý êm thấm trước giờ yến tiệc, tránh liên lụy cả cục.' }, fail: { silver: -20, log: 'Phải tự bỏ bạc mua ngọc phụ vá tạm.' } }
    ]
  },
  {
    id: 'case-04', arc: 'Án Đấu Trí', difficulty: 1, title: 'Lời Đồn Quỷ Hỏa Nơi Giếng Cổ',
    prompt: 'Ba đêm liền sau giờ Tý, miệng giếng bỏ hoang phía Tây bốc lên đốm lửa xanh khiến cung nhân hoảng loạn bỏ ca trực.',
    choices: [
      { label: 'Giải thích hiện tượng lân tinh tự nhiên trước toàn viện', req: { intelligence: 18 }, win: { intelligence: 4, reputation: 8, envy: -5, log: 'Phá tan tin đồn quỷ hỏa bằng kiến thức lân tinh, trấn an hậu cung.' }, fail: { reputation: 2, log: 'Nhiều cung nữ vẫn bán tín bán nghi.' } },
      { label: 'Đích thân cầm đèn mai phục bắt kẻ thả bột huỳnh quang', req: { health: 65 }, win: { merit: 9, silver: 60, reputation: 5, log: 'Bắt tại trận kẻ tung bột lân tinh gây rối ca trực!' }, fail: { health: -8, merit: 2, log: 'Nhiễm sương đêm cảm lạnh nhưng kẻ gian cũng sợ mà bỏ chạy.' } },
      { label: 'Báo lên Nội đình lập đàn cầu an kết hợp tuần tra', req: null, win: { kindness: 3, merit: 4, silver: 25, log: 'Sắp đặt chu toàn giúp lòng người sớm yên ổn.' } }
    ]
  },
  {
    id: 'case-05', arc: 'Án Độc Dược', difficulty: 2, title: 'Hương Trầm Gây Mộng Mị',
    prompt: 'Lô trầm mới cấp cho điện giữa tỏa mùi ngọt lạ, ai hít lâu đều mất ngủ, mộng mị triền miên.',
    choices: [
      { label: 'Tách tro hương kiểm tra tỷ lệ mạn đà la', req: { intelligence: 24 }, win: { intelligence: 5, merit: 10, silver: 75, log: 'Vạch trần tro hương trộn hoa mạn đà la trong lô trầm tiến cống.' }, fail: { health: -6, log: 'Hít phải khói hương khiến đầu óc quay cuồng.' } },
      { label: 'Đổi lõi trầm bằng bách hợp khô, bí mật truy sổ xuất kho', req: { art: 20 }, win: { art: 4, merit: 8, envy: -5, log: 'Khéo léo pha hương hóa giải mà không đánh rắn động cỏ.' }, fail: { silver: -25, log: 'Tốn bạc mua hương liệu thay thế.' } },
      { label: 'Tố thẳng lên Ngự tiền đòi niêm phong kho hương', req: { reputation: 22 }, win: { favor: 5, reputation: 7, merit: 6, log: 'Thẳng thắn tấu trình, được thưởng công bảo vệ long thể.' }, fail: { envy: 8, log: 'Đắc tội phe kiểm soát kho hương.' } }
    ]
  },
  {
    id: 'case-06', arc: 'Án Mật Thư', difficulty: 2, title: 'Bức Thêu Hai Mặt Giấu Mật Mã',
    prompt: 'Một tấm bình phong thêu uyên ương gửi từ phủ quan ngoại triều có mũi kim mặt sau xếp thành ký hiệu kỳ lạ.',
    choices: [
      { label: 'Gỡ chỉ theo nhịp thơ thất ngôn tìm ra tên kẻ nhận hối lộ', req: { art: 25 }, win: { art: 5, merit: 11, silver: 85, log: 'Phá giải mật mã đường kim trên bình phong, thu thưởng lớn.' }, fail: { art: 2, log: 'Chỉ đoán được một phần mật hiệu.' } },
      { label: 'Sao chép lại đồ án rồi trả nguyên vẹn để giăng lưới', req: { intelligence: 26 }, win: { intelligence: 5, reputation: 9, favor: 4, log: 'Tương kế tựu kế bắt trọn đầu mối truyền tin trong cung.' }, fail: { envy: 6, log: 'Đối phương phát hiện bình phong từng bị động tới.' } },
      { label: 'Khéo léo nhắc bóng gió chủ nhân phủ ngoại triều', req: { speech: 24 }, win: { speech: 5, silver: 95, log: 'Dùng lời sắc bén khiến đối phương tự thu liễm và hậu tạ.' }, fail: { reputation: -3, log: 'Bị nghi ngờ dính líu chuyện triều chính.' } }
    ]
  },
  {
    id: 'case-07', arc: 'Án Cổ Vật', difficulty: 2, title: 'Cuốn Cổ Tịch Bị Xé Trang Cuối',
    prompt: 'Tại Tàng Thư các, bộ địa chí tiền triều đột nhiên mất trang vẽ thủy đạo hoàng thành.',
    choices: [
      { label: 'Kiểm tra dấu mực mới trên gáy sách và danh sách mượn đọc', req: { intelligence: 28 }, win: { intelligence: 6, merit: 10, silver: 80, log: 'Lần theo vết mực chu sa tìm lại trang bản đồ thủy đạo bị giấu.' }, fail: { merit: 3, log: 'Danh sách mượn đọc bị sửa ngày, khó truy tận gốc.' } },
      { label: 'Dùng tài hội họa phục dựng trang bản đồ từ ký ức và tư liệu cũ', req: { art: 26 }, win: { art: 6, favor: 6, reputation: 8, log: 'Phục dựng chuẩn xác trang cổ tịch, khiến học sĩ kinh ngạc.' }, fail: { health: -5, art: 2, log: 'Thức trắng đêm vẽ lại khiến sức khỏe hao tổn.' } },
      { label: 'Chặn cửa Tàng Thư các thẩm vấn bằng lý lẽ sắc bén', req: { speech: 25 }, win: { speech: 5, merit: 9, silver: 65, log: 'Lập luận chặt chẽ buộc kẻ trộm phải tự nộp lại trang sách.' }, fail: { envy: 6, log: 'Gây náo động chốn thư các.' } }
    ]
  },
  {
    id: 'case-08', arc: 'Án Đấu Trí', difficulty: 2, title: 'Bẫy Phục Trang Trước Lễ Ngắm Hoa',
    prompt: 'Trước giờ dự yến thưởng hoa, có kẻ lén đổi bộ váy của nàng thành sắc vàng minh hoàng phạm húy.',
    choices: [
      { label: 'Dùng nước trà đặc nhuộm nhanh thành sắc thu hương nhã nhặn', req: { art: 24 }, win: { beauty: 5, art: 5, reputation: 8, log: 'Biến y phục phạm húy thành kiệt tác thu hương, xoay chuyển cục diện!' }, fail: { beauty: -2, log: 'Màu nhuộm không đều, phải mượn áo choàng che bớt.' } },
      { label: 'Giữ nguyên bộ áo trình lên chủ vị trước khi vào tiệc để tố kẻ hại', req: { speech: 26 }, win: { reputation: 9, envy: -8, merit: 7, log: 'Phản đòn công khai khiến kẻ hãm hại tự rước họa vào thân.' }, fail: { envy: 7, log: 'Thiếu nhân chứng nên sự việc bị bỏ qua.' } },
      { label: 'Bỏ 40 bạc mượn gấp lễ phục dự phòng của Thượng Phục cục', req: { silver: 40 }, win: { silver: -40, beauty: 4, favor: 4, log: 'Ứng biến mau lẹ, vẫn xuất hiện rạng rỡ tại yến tiệc.' } }
    ]
  },
  {
    id: 'case-09', arc: 'Án Độc Dược', difficulty: 2, title: 'Son Môi Chu Sa Pha Chì',
    prompt: 'Lô son thượng hạng ban xuống các cung có ánh đỏ rực bất thường nhưng làm môi khô nứt sau ba ngày dùng.',
    choices: [
      { label: 'Thử bằng trâm bạc trước mặt các vị chủ nhân', req: { intelligence: 25 }, win: { reputation: 10, merit: 9, silver: 70, log: 'Trâm bạc hóa đen ngay lập tức, cứu cả hậu cung khỏi son nhiễm chì.' }, fail: { merit: 3, log: 'Hàm lượng nhỏ khiến trâm bạc đổi màu chậm.' } },
      { label: 'Tự điều chế son cánh hồng sáp ong dâng thay thế', req: { beauty: 26 }, win: { beauty: 6, favor: 6, silver: 90, log: 'Son sáp ong thanh khiết được hậu cung săn đón, thu lợi lớn.' }, fail: { silver: -20, art: 2, log: 'Mẻ son đầu chưa đạt sắc chuẩn.' } },
      { label: 'Lặng lẽ báo Thái Y viện thu hồi toàn bộ lô hàng', req: null, win: { kindness: 4, merit: 6, envy: -4, log: 'Thu hồi kín đáo, giữ thể diện cho Nội vụ phủ.' } }
    ]
  },
  {
    id: 'case-10', arc: 'Án Mật Thư', difficulty: 3, title: 'Sổ Đen Thuế Muối Trong Kho Lạnh',
    prompt: 'Khi kiểm kê kho đông, nàng phát hiện một cuốn sổ đen ghi chép khoản bạc mờ ám nối thẳng ra ngoại ô kinh thành.',
    choices: [
      { label: 'Đối chiếu con số chi tiêu từng tháng vạch rõ lỗ hổng', req: { intelligence: 35 }, win: { intelligence: 6, merit: 14, silver: 120, log: 'Tính toán chuẩn từng hào, lập đại công chấn chỉnh tài chính nội đình.' }, fail: { merit: 4, log: 'Sổ sách dùng ký hiệu riêng, chỉ giải được một nửa.' } },
      { label: 'Dâng mật tấu trực tiếp trong buổi chầu kín', req: { favor: 25 }, win: { favor: 8, reputation: 12, merit: 10, log: 'Được thánh thượng trọng thưởng vì trung trực.' }, fail: { envy: 10, log: 'Chưa đủ ân sủng để tấu trực tiếp, bị phe đối lập ghim thù.' } },
      { label: 'Chép lại bản sao làm át chủ bài phòng thân', req: { speech: 30 }, win: { speech: 5, envy: -12, silver: 85, log: 'Nắm giữ át chủ bài khiến đối thủ trong cung phải kiêng dè ba phần.' }, fail: { evil: 3, envy: 5, log: 'Tin tức bị rò rỉ khiến đôi bên căng thẳng.' } }
    ]
  },
  {
    id: 'case-11', arc: 'Án Cổ Vật', difficulty: 3, title: 'Cây Đàn Cổ Cầm Nứt Dây Tơ',
    prompt: 'Trước buổi tấu nhạc tiếp sứ thần, dây tơ cây cổ cầm bảo vật bị ai đó cứa mỏng gần đứt.',
    choices: [
      { label: 'Tự thay dây tơ mới và chỉnh âm ngũ cung trong nửa khắc', req: { art: 36 }, win: { art: 7, favor: 8, reputation: 11, log: 'Tiếng đàn thanh thoát chinh phục cả sứ đoàn, danh tiếng vang xa.' }, fail: { art: 2, reputation: -2, log: 'Âm cao hơi lệch nhẹ ở đoạn kết.' } },
      { label: 'Đổi sang khúc đàn chỉ dùng năm dây còn nguyên vẹn', req: { intelligence: 32 }, win: { intelligence: 5, art: 5, reputation: 10, log: 'Ứng biến thiên tài dùng năm dây tấu trọn khúc cổ, cả điện vỗ tay!' }, fail: { art: 3, log: 'Khúc đàn vẫn trôi chảy nhưng thiếu chút cao trào.' } },
      { label: 'Trình rõ vết cứa lên chủ lễ để truy kẻ phá hoại', req: { speech: 30 }, win: { merit: 10, envy: -6, silver: 75, log: 'Truy ra tay sai của đối thủ trước giờ khai yến.' }, fail: { envy: 7, log: 'Bị cho là cố tình gây trì hoãn nghi lễ.' } }
    ]
  },
  {
    id: 'case-12', arc: 'Án Đấu Trí', difficulty: 3, title: 'Thử Thách Cờ Vây Của Sứ Thần',
    prompt: 'Sứ thần nước láng giềng bày thế cờ tàn hóc búa ngay giữa yến tiệc, thách thức văn nhân trong cung giải vây.',
    choices: [
      { label: 'Phá thế cờ bằng nước thí quân đoạt góc cực hiểm', req: { intelligence: 40 }, win: { intelligence: 8, reputation: 14, favor: 8, silver: 140, log: 'Phá gọn thế cờ sứ thần trong bảy nước, rạng danh hoàng triều!' }, fail: { intelligence: 3, log: 'Cầm hòa được ván cờ, giữ thể diện cho triều đình.' } },
      { label: 'Dùng lời đối đáp uyển chuyển chuyển thế cờ thành câu chúc hòa hiếu', req: { speech: 38 }, win: { speech: 7, favor: 9, reputation: 12, log: 'Khẩu tài xuất chúng hóa giải khí thế áp đảo của sứ thần.' }, fail: { speech: 2, log: 'Sứ thần mỉm cười nhưng vẫn giữ thế thượng phong.' } },
      { label: 'Gợi ý kín đáo cho vị đại thần ngồi cạnh giải cục', req: null, win: { kindness: 4, merit: 7, reputation: 6, silver: 60, log: 'Khiêm nhường nhường công, thu phục được lòng tin của triều thần.' } }
    ]
  },
  {
    id: 'case-13', arc: 'Án Độc Dược', difficulty: 3, title: 'Sương Lạnh Trên Cánh Sen',
    prompt: 'Ngự thiện phòng dâng món canh hạt sen, nhưng thìa ngọc vừa chạm vào mặt canh liền đọng lớp dầu lạ không tan.',
    choices: [
      { label: 'Phân tích dược liệu đối nghịch giữa hạt sen và vị thuốc phụ', req: { intelligence: 38 }, win: { intelligence: 6, merit: 13, favor: 7, silver: 110, log: 'Chỉ ra hai vị thuốc tương khắc sinh độc, lập công bảo vệ ngự thiện.' }, fail: { merit: 4, log: 'Ngăn món canh kịp lúc nhưng chưa rõ nguồn gốc.' } },
      { label: 'Chứng minh món canh bị tráo ở khâu truyền thiện', req: { speech: 34 }, win: { speech: 6, merit: 12, envy: -8, log: 'Thẩm vấn sắc sảo buộc kẻ truyền thiện khai ra chủ mưu.' }, fail: { envy: 7, log: 'Khâu truyền thiện đùn đẩy trách nhiệm cho nhau.' } },
      { label: 'Tự tay nấu lại bát canh thanh tâm dâng lên thay thế', req: { art: 32 }, win: { art: 5, favor: 8, health: 6, silver: 80, log: 'Món canh thanh ngọt dịu vị, nhận trọn lời khen ngợi.' }, fail: { health: -4, log: 'Vội vàng nấu lại nên hơi mệt mỏi.' } }
    ]
  },
  {
    id: 'case-14', arc: 'Án Mật Thư', difficulty: 3, title: 'Khúc Hát Đồng Dao Quái Lạ',
    prompt: 'Ngoài phố chợ kinh thành bỗng lan truyền bài đồng dao ám chỉ biến cố sắp xảy ra ở cửa Chu Tước.',
    choices: [
      { label: 'Ghép chữ đầu mỗi câu đồng dao để giải thời điểm hành sự', req: { intelligence: 42 }, win: { intelligence: 7, merit: 15, reputation: 12, silver: 130, log: 'Giải mã thơ tàng đầu, phá vỡ âm mưu tạo phản tại cửa Chu Tước!' }, fail: { merit: 5, log: 'Phát hiện ẩn ý nhưng lệch mất một canh giờ.' } },
      { label: 'Chi 60 bạc thuê người dò tung tích kẻ dạy trẻ hát đầu tiên', req: { silver: 60 }, win: { silver: -60, merit: 14, reputation: 10, favor: 6, log: 'Lần ra quán trà đầu mối tung tin, lập công lớn.' } },
      { label: 'Viết bài ca mới ca ngợi thái bình át đi tin đồn thất thiệt', req: { art: 38 }, win: { art: 7, reputation: 11, envy: -6, log: 'Khúc ca mới lan khắp kinh thành, dập tắt lời đồn ác ý.' }, fail: { art: 2, log: 'Bài ca hay nhưng chưa đủ sức át tin đồn.' } }
    ]
  },
  {
    id: 'case-15', arc: 'Án Cổ Vật', difficulty: 4, title: 'Tấm Gương Đồng Chiếu Bóng Ẩn',
    prompt: 'Một tấm gương đồng cổ từ kho báu hoàng gia khi chiếu ánh nắng chéo lên tường lại hiện ra họa tiết sơ đồ mật thất.',
    choices: [
      { label: 'Dùng thuật quang học sao chép toàn bộ mật đồ và dâng lên', req: { intelligence: 48 }, win: { intelligence: 8, merit: 18, favor: 10, silver: 180, log: 'Khám phá bí mật gương thấu quang tiền triều, nhận trọng thưởng!' }, fail: { intelligence: 3, silver: 40, log: 'Ghi chép được một góc mật đồ.' } },
      { label: 'Nghiên cứu mỹ thuật khắc đồng, phục chế thành bảo vật trưng bày', req: { art: 46 }, win: { art: 9, beauty: 6, reputation: 14, silver: 150, log: 'Tác phẩm phục chế gây chấn động giới thưởng ngoạn hoàng cung.' }, fail: { art: 3, log: 'Hoa văn quá tinh vi, cần thêm thời gian.' } },
      { label: 'Khóa kín mật thất để tránh kẻ gian dòm ngó', req: null, win: { kindness: 4, reputation: 8, envy: -6, silver: 90, log: 'Giữ gìn an ninh nội cung, tránh dậy sóng tranh đoạt.' } }
    ]
  },
  {
    id: 'case-16', arc: 'Án Đấu Trí', difficulty: 4, title: 'Đêm Xét Xử Trước Điện Thái Hòa',
    prompt: 'Một vụ vu oan quy mô lớn nhắm vào phe trung lập bị đẩy thẳng lên đại điện, nhân chứng giả đã chuẩn bị sẵn lời khai.',
    choices: [
      { label: 'Chất vấn liên hoàn chỉ ra mâu thuẫn thời gian trong lời khai', req: { speech: 48 }, win: { speech: 9, reputation: 16, envy: -12, silver: 160, log: 'Phản biện sắc như dao trước đại điện, đập tan màn vu oan!' }, fail: { reputation: -4, envy: 6, log: 'Nhân chứng giả quanh co khiến buổi xử phải hoãn lại.' } },
      { label: 'Xuất trình bằng chứng vật lý thu thập từ trước', req: { intelligence: 46 }, win: { intelligence: 7, merit: 16, favor: 9, silver: 150, log: 'Vật chứng sắt đá khiến kẻ vu oan không thể chối cãi.' }, fail: { merit: 4, log: 'Bằng chứng chỉ đủ gỡ tội, chưa trị được chủ mưu.' } },
      { label: 'Dùng khí chất đoan trang xin khoan dung để thu phục nhân tâm', req: { beauty: 45 }, win: { beauty: 6, kindness: 6, favor: 10, reputation: 10, log: 'Phong thái ung dung đại độ chinh phục trọn lòng người trong điện.' }, fail: { favor: 2, log: 'Thái độ mềm mỏng bị đối thủ xem nhẹ.' } }
    ]
  },
  {
    id: 'case-17', arc: 'Án Độc Dược', difficulty: 4, title: 'Lọ Mực Tím Không Bao Giờ Khô',
    prompt: 'Thánh chỉ sao chép bằng lọ mực tím tiến cống bị nhòe mất ấn triện và tỏa mùi cay xè khi gặp hơi ấm.',
    choices: [
      { label: 'Dùng giấm trắng và phèn chua trung hòa phản ứng hóa học', req: { intelligence: 52 }, win: { intelligence: 8, merit: 18, silver: 170, log: 'Bảo toàn nguyên vẹn bản sắc phong, vạch mặt xưởng mực giả.' }, fail: { merit: 5, log: 'Giữ lại được phần lớn chữ nhưng mép giấy hơi ố.' } },
      { label: 'Tự tay chép lại sắc chỉ bằng nét khải thư chuẩn mực', req: { art: 50 }, win: { art: 9, favor: 10, reputation: 14, silver: 140, log: 'Nét chữ thanh tú như phượng múa, được giữ làm mẫu thư pháp.' }, fail: { art: 3, health: -5, log: 'Chép lại kịp giờ nhưng cổ tay mỏi nhừ.' } },
      { label: 'Lập tức niêm phong xưởng mực điều tra nguồn cung', req: { reputation: 45 }, win: { reputation: 12, merit: 14, silver: 130, log: 'Cắt đứt đường dây làm giả văn thư nội đình.' }, fail: { envy: 8, log: 'Xưởng mực đã kịp tiêu hủy sổ gốc.' } }
    ]
  },
  {
    id: 'case-18', arc: 'Án Mật Thư', difficulty: 4, title: 'Chiếc Đèn Lồng Tín Hiệu Đêm Rằm',
    prompt: 'Trên lầu cao phía Bắc, ba chiếc đèn lồng đỏ liên tục hạ lên hạ xuống theo nhịp điệu bất thường vào đúng canh ba.',
    choices: [
      { label: 'Ghi chép nhịp đèn, giải ra tọa độ giao nhận ngoài tường thành', req: { intelligence: 55 }, win: { intelligence: 9, merit: 20, reputation: 15, silver: 200, log: 'Phá vỡ mạng lưới mật thám liên lạc bằng đèn lồng!' }, fail: { merit: 6, log: 'Ghi nhận nhịp đèn nhưng đội tuần tra tới chậm một bước.' } },
      { label: 'Treo thêm một chiếc đèn xanh làm nhiễu loạn mật hiệu của địch', req: { speech: 50 }, win: { speech: 8, favor: 10, envy: -10, silver: 160, log: 'Một chiếc đèn xanh làm rối tung kế hoạch đối phương, cao tay tuyệt đỉnh!' }, fail: { envy: 6, log: 'Kẻ địch lập tức tắt đèn rút lui.' } },
      { label: 'Báo cấm vệ quân âm thầm bao vây bốn cổng thành', req: { reputation: 48 }, win: { reputation: 14, merit: 16, silver: 150, log: 'Cấm vệ quân phục kích thành công, thu giữ toàn bộ mật thư.' }, fail: { merit: 5, log: 'Kẻ gian trốn thoát qua đường thủy.' } }
    ]
  },
  {
    id: 'case-19', arc: 'Án Cổ Vật', difficulty: 5, title: 'Bức Họa Sơn Thủy Mất Nửa Mảnh',
    prompt: 'Bức quốc họa "Thanh Hoa Vạn Lý Đồ" chuẩn bị trưng bày đại lễ bị mất nửa bức bên trái ngay trong đêm.',
    choices: [
      { label: 'Dò dấu bột khoáng thanh kim thạch dính trên tay áo các cung quan', req: { intelligence: 60 }, win: { intelligence: 10, merit: 22, reputation: 18, silver: 240, log: 'Tìm lại trọn vẹn quốc họa Thanh Hoa Vạn Lý Đồ, chấn động triều đình!' }, fail: { merit: 6, log: 'Dấu bột khoáng quá mờ, phải mở rộng tìm kiếm.' } },
      { label: 'Vẽ tiếp nửa bức tranh bằng bút pháp thủy mặc tương đồng đến chín phần', req: { art: 62 }, win: { art: 12, favor: 14, reputation: 20, silver: 220, log: 'Nét vẽ xuất thần sánh ngang danh họa tiền triều, lưu danh sử sách!' }, fail: { art: 5, health: -6, log: 'Hoàn thành bức họa nhưng khí sắc hơi hao tổn.' } },
      { label: 'Dùng uy danh triệu tập toàn bộ thủ khố đối chất trực diện', req: { reputation: 58 }, win: { reputation: 16, merit: 18, silver: 190, log: 'Áp lực uy nghiêm khiến kẻ trộm đầu thú giao lại bức tranh.' }, fail: { envy: 10, log: 'Cuộc đối chất kéo dài khiến nhiều phe bất bình.' } }
    ]
  },
  {
    id: 'case-20', arc: 'Án Đấu Trí', difficulty: 5, title: 'Cờ Tàn Định Đoạt Trung Cung',
    prompt: 'Giữa buổi nghị sự hậu cung, ba phe thế lực đồng loạt dâng sớ tranh quyền chưởng quản ấn phượng và tài chính lục cung.',
    choices: [
      { label: 'Trình bản sách lược phân quyền minh bạch, kiểm soát chéo sổ sách', req: { intelligence: 65 }, win: { intelligence: 10, merit: 24, reputation: 22, favor: 12, silver: 260, log: 'Sách lược trị cung kiệt xuất khiến ba phe tâm phục khẩu phục!' }, fail: { merit: 8, reputation: 6, log: 'Sách lược được ghi nhận nhưng vẫn gặp phản đối ngầm.' } },
      { label: 'Diễn thuyết hùng hồn lấy đại cục hoàng triều làm trọng', req: { speech: 65 }, win: { speech: 10, reputation: 24, favor: 14, envy: -15, silver: 230, log: 'Một bài hùng biện thu phục trọn lục cung, uy danh vang dội!' }, fail: { speech: 4, envy: 6, log: 'Lời nói có lực nhưng phe đối lập vẫn giữ thế cầm cự.' } },
      { label: 'Kết hợp phong thái uy nghi cùng tài nghệ tổ chức đại lễ chứng minh năng lực', req: { beauty: 60 }, win: { beauty: 8, art: 8, favor: 16, reputation: 18, silver: 220, log: 'Khí độ mẫu nghi thiên hạ thuyết phục hoàn toàn hoàng thất!' }, fail: { favor: 5, log: 'Ghi điểm thiện cảm nhưng cần thêm công trạng.' } }
    ]
  }
];

// --- 2. 16 LINH DƯỢC & CỔ VẬT TRẤN CUNG (CÓ ẢNH MINH HỌA THẬT TỪ KHO LOCAL) ---
export const ELIXIRS = [
  { id: 'elx-01', img: 'assets/fantasy-souvenirs/fantasy-souvenir-001.webp', name: 'Thanh Tâm Ngọc Lộ', price: 65, desc: 'Đố kỵ -18 · Sức khỏe +8', effect: { envy: -18, health: 8, log: 'Uống Thanh Tâm Ngọc Lộ: tâm cảnh thanh tĩnh (Đố kỵ -18 · Sức khỏe +8).' } },
  { id: 'elx-02', img: 'assets/fantasy-souvenirs/fantasy-souvenir-002.webp', name: 'Huyền Mực Khải Trí Đan', price: 90, desc: 'Trí tuệ +8 · Tài nghệ +4', effect: { intelligence: 8, art: 4, log: 'Dùng Huyền Mực Khải Trí Đan: tư duy sáng suốt (Trí tuệ +8 · Tài nghệ +4).' } },
  { id: 'elx-03', img: 'assets/fantasy-souvenirs/fantasy-souvenir-003.webp', name: 'Hồng Nhan Tuyết Liên Cao', price: 90, desc: 'Dung mạo +8 · Sức khỏe +6', effect: { beauty: 8, health: 6, log: 'Thoa Hồng Nhan Tuyết Liên Cao: khí sắc rạng rỡ (Dung mạo +8 · Sức khỏe +6).' } },
  { id: 'elx-04', img: 'assets/fantasy-souvenirs/fantasy-souvenir-004.webp', name: 'Thiên Hương Hoạt Khẩu Hoàn', price: 95, desc: 'Hoạt ngôn +8 · Uy danh +6', effect: { speech: 8, reputation: 6, log: 'Dùng Thiên Hương Hoạt Khẩu Hoàn: lời nói linh hoạt (Hoạt ngôn +8 · Uy danh +6).' } },
  { id: 'elx-05', img: 'assets/fantasy-souvenirs/fantasy-souvenir-005.webp', name: 'Kim Ấn Công Huân Lệnh', price: 120, desc: 'Công trạng +12 · Uy danh +5', effect: { merit: 12, reputation: 5, log: 'Lập công bằng Kim Ấn Công Huân Lệnh (Công trạng +12 · Uy danh +5).' } },
  { id: 'elx-06', img: 'assets/fantasy-souvenirs/fantasy-souvenir-006.webp', name: 'Tị Độc Long Diên Hương', price: 110, desc: 'Khiên giảm Đố kỵ (-6/tháng) trong 3 tháng', shield: 3, effect: { envy: -8, log: 'Đốt Tị Độc Long Diên Hương: kích hoạt hộ thân 3 tháng (-8 Đố kỵ ngay lập tức).' } },
  { id: 'elx-07', img: 'assets/fantasy-souvenirs/fantasy-souvenir-007.webp', name: 'Tử Vi Khí Vận Phù', price: 140, desc: 'Ân điển +8 · May mắn +10', effect: { favor: 8, luck: 10, log: 'Mang Tử Vi Khí Vận Phù: phúc khí dâng cao (Ân điển +8 · May mắn +10).' } },
  { id: 'elx-08', img: 'assets/fantasy-souvenirs/fantasy-souvenir-008.webp', name: 'Phượng Dực Hồi Xuân Thang', price: 130, desc: 'Sức khỏe +40 · Thể lực +2 ngay lập tức', effect: { health: 40, actions: 2, log: 'Dùng Phượng Dực Hồi Xuân Thang: tinh lực dồi dào (Sức khỏe +40 · Thể lực +2).' } }
];

export const RELICS = [
  { id: 'rel-01', img: 'assets/v35/phoenix-seal.webp', name: 'Ngọc Tỷ Mặc Long', rarity: 'Trân Bảo', price: 320, passiveText: 'Mỗi tháng: +25 bạc · Uy danh +2', monthly: { silver: 25, reputation: 2 } },
  { id: 'rel-02', img: 'assets/souvenirs/souvenir-001.webp', name: 'Cổ Cầm Bích Thủy', rarity: 'Quý Giá', price: 240, passiveText: 'Mỗi tháng: Tài nghệ +2 · Ân điển +1', monthly: { art: 2, favor: 1 } },
  { id: 'rel-03', img: 'assets/souvenirs/souvenir-002.webp', name: 'Hương Lư Thanh Hoa', rarity: 'Quý Giá', price: 220, passiveText: 'Mỗi tháng: Đố kỵ -3 · Sức khỏe +2', monthly: { envy: -3, health: 2 } },
  { id: 'rel-04', img: 'assets/souvenirs/souvenir-003.webp', name: 'Bút Lông Chu Sa', rarity: 'Tinh Xảo', price: 210, passiveText: 'Mỗi tháng: Trí tuệ +2 · Công trạng +2', monthly: { intelligence: 2, merit: 2 } },
  { id: 'rel-05', img: 'assets/souvenirs/souvenir-004.webp', name: 'Gương Đồng Trường An', rarity: 'Tinh Xảo', price: 210, passiveText: 'Mỗi tháng: Dung mạo +2 · Ân điển +1', monthly: { beauty: 2, favor: 1 } },
  { id: 'rel-06', img: 'assets/v35/jade-ruyi.webp', name: 'Bạch Ngọc Như Ý', rarity: 'Tinh Xảo', price: 210, passiveText: 'Mỗi tháng: Hoạt ngôn +2 · Uy danh +2', monthly: { speech: 2, reputation: 2 } },
  { id: 'rel-07', img: 'assets/souvenirs/souvenir-005.webp', name: 'Chuỗi Trầm Hương Cổ', rarity: 'Quý Giá', price: 260, passiveText: 'Mỗi tháng: Sức khỏe +5 · Đố kỵ -2', monthly: { health: 5, envy: -2 } },
  { id: 'rel-08', img: 'assets/v122/imperial-noble-jade-seal.png', name: 'Kim Bài Mật Sứ', rarity: 'Trân Bảo', price: 360, passiveText: 'Mỗi tháng: Công trạng +3 · +35 bạc · Trí tuệ +1', monthly: { merit: 3, silver: 35, intelligence: 1 } }
];

// --- 3. 24 CÂU ĐẤU TRÍ PHI HOA LỆNH (ĐỐI THƠ & MẬT ĐỐ CUNG ĐÌNH) ---
export const POETRY_QUESTIONS = [
  { theme: 'Hoa Mai', q: 'Câu thơ "Xuân khứ bách hoa lạc, xuân đáo bách hoa khai" tôn vinh vẻ đẹp của loài hoa nào nở giữa giá rét?', opts: ['Hoa mai trắng', 'Hoa sen hạ', 'Hoa cúc vàng', 'Hoa phù dung'], ans: 0 },
  { theme: 'Ánh Trăng', q: 'Trong lễ Trung Thu cung đình, câu đối vế trên "Nguyệt ảnh trầm ngư thủy" nên đối với vế nào cho chỉnh thanh & ý?', opts: ['Hoa hương dẫn điệp phong', 'Sơn cao nhật xuất đông', 'Đại điện đăng hoa hồng', 'Tuyết lạc hàn mai tùng'], ans: 0 },
  { theme: 'Trà Đạo', q: 'Thưởng trà đầu xuân ở Thủy Tạ, nước pha trà thượng phẩm nhất theo cổ nhân thường lấy từ đâu?', opts: ['Sương đọng trên cánh mai hoặc tuyết tan sạch', 'Nước giếng cạn cuối ngõ', 'Nước mưa rào đầu hạ đục', 'Nước sông mùa lũ'], ans: 0 },
  { theme: 'Cổ Cầm', q: 'Ngũ âm truyền thống của cổ cầm gồm năm bậc âm nào?', opts: ['Cung – Thương – Giốc – Chủy – Vũ', 'Xuân – Hạ – Thu – Đông – Trung', 'Kim – Mộc – Thủy – Hỏa – Thổ', 'Nhân – Nghĩa – Lễ – Trí – Tín'], ans: 0 },
  { theme: 'Tứ Quân Tử', q: 'Bộ tranh thủy mặc "Tứ Quân Tử" treo nơi thư phòng gồm bốn loài cây nào?', opts: ['Mai – Lan – Cúc – Trúc', 'Tùng – Bách – Liễu – Đào', 'Sen – Mẫu đơn – Hải đường – Quế', 'Ngô đồng – Hòe – Dâu – Phong'], ans: 0 },
  { theme: 'Nghi Lễ', q: 'Khi dâng tấu biểu hay trà ngự trước bề trên, quy tắc giữ đúng lễ nghi cốt lõi nhất là gì?', opts: ['Hai tay nâng ngang trán, mắt nhìn thấp, bước chân khoan thai', 'Đi thật nhanh để tiết kiệm thời gian', 'Đặt mạnh xuống bàn rồi nhìn thẳng đối phương', 'Vừa bước vừa trò chuyện lớn tiếng'], ans: 0 },
  { theme: 'Màu Sắc', q: 'Sắc gốm Thanh Hoa Sứ nổi tiếng nhất được tạo nên từ loại khoáng chất nào vẽ dưới lớp men trắng?', opts: ['Lam cô-ban (Thanh hoa liệu)', 'Bột than củi thông', 'Vỏ ốc nghiền mịn', 'Nghệ vàng phơi khô'], ans: 0 },
  { theme: 'Thi Đàn', q: 'Vế đối "Trúc ảnh tảo giai trần bất động" (Bóng trúc quét thềm bụi chẳng bay) mang ý cảnh gì?', opts: ['Tâm tĩnh lặng giữa chốn phồn hoa biến động', 'Khen người quét sân chăm chỉ', 'Tả cơn bão lớn ngoài thành', 'Than thở mùa đông giá lạnh'], ans: 0 },
  { theme: 'Y Dược', q: 'Loại thảo mộc nào thường dùng trong túi hương cung đình để an thần và xua côn trùng?', opts: ['Trầm hương kết hợp bạch chỉ & ngải cứu', 'Muối thô và cát trắng', 'Bột vôi và vỏ trấu', 'Ớt khô giã nhuyễn'], ans: 0 },
  { theme: 'Kỳ Đạo', q: 'Trong ván cờ vây cung đình, câu "Kim giác, ngân biên, thảo đỗ bì" khuyên người chơi ưu tiên chiếm vị trí nào trước?', opts: ['Bốn góc bàn cờ rồi đến bốn cạnh biên', 'Giữa bàn cờ ngay nước đầu tiên', 'Đánh đuổi theo từng quân lẻ của địch', 'Bỏ trống cả bốn góc'], ans: 0 },
  { theme: 'Mùa Thu', q: 'Phi Hoa Lệnh lấy chữ "Thu" — câu nào hợp vần và ý cảnh đêm thu hoàng thành nhất?', opts: ['Gió thu lay nhẹ rèm châu, trăng nghiêng bóng nước in lầu cung son', 'Nắng trưa gay gắt đường quê, ve kêu rộn rã bên đê trưa hè', 'Tuyết dày phủ trắng ngàn thông, lửa than rực ấm giữa vòng đêm đông', 'Én bay rợp bóng trời xuân, hoa đào nở rộ khắp sân kinh kỳ'], ans: 0 },
  { theme: 'Thư Pháp', q: '"Văn phòng tứ bảo" trong Tàng Thư các bao gồm bốn vật phẩm nào?', opts: ['Bút – Mực – Giấy – Nghiên', 'Đàn – Cờ – Thơ – Họa', 'Trâm – Quạt – Gương – Lược', 'Ấn – Kiếm – Cờ – Chiêng'], ans: 0 },
  { theme: 'Hoa Sen', q: 'Câu "Gần bùn mà chẳng hôi tanh mùi bùn" mượn hình ảnh hoa sen để khuyên răn điều gì chốn hậu cung?', opts: ['Giữ phẩm hạnh thanh cao giữa vòng danh lợi thị phi', 'Nên trồng sen ở mọi ao hồ', 'Tránh mặc y phục màu tối', 'Chỉ nên ra ngoài vào mùa hạ'], ans: 0 },
  { theme: 'Đối Đáp', q: 'Khi bị đồng liêu châm chọc khéo giữa yến tiệc, cách đáp trả bậc cao nhất của người hoạt ngôn là gì?', opts: ['Mượn chính lời họ chuyển thành lời chúc bề trên, vừa hóa giải vừa ghi điểm', 'Cãi tay đôi lớn tiếng giữa tiệc', 'Bỏ về ngay lập tức không chào ai', 'Im lặng khóc lóc gây mất hứng'], ans: 0 },
  { theme: 'Hội Họa', q: 'Kỹ pháp "Lưu bạch" trong tranh thủy mặc cổ phong có nghĩa là gì?', opts: ['Chừa khoảng trắng tinh tế để tạo chiều sâu mây nước và khoảng thở', 'Tô kín toàn bộ mặt giấy bằng mực đen', 'Chỉ vẽ bằng sơn màu đỏ son', 'Vẽ khung viền thật dày xung quanh'], ans: 0 },
  { theme: 'Thời Khắc', q: 'Theo canh giờ cổ đại, "Giờ Tý" tương ứng khoảng thời gian nào trong đêm?', opts: ['23 giờ đêm đến 1 giờ sáng', '5 giờ đến 7 giờ sáng', '11 giờ trưa đến 1 giờ chiều', '17 giờ đến 19 giờ chiều'], ans: 0 },
  { theme: 'Hoa Cúc', q: 'Trong Tết Trùng Cửu (mùng 9 tháng 9 âm lịch), hoàng thất thường thưởng thức gì để cầu trường thọ?', opts: ['Rượu hoa cúc và bánh hoa quế', 'Bánh chưng và dưa hành', 'Chè trôi nước tháng ba', 'Trà đá bào giữa mùa hạ'], ans: 0 },
  { theme: 'Âm Luật', q: 'Tiếng tiêu ngọc và cổ cầm hòa tấu thường gợi cảm giác nào trong đêm trăng?', opts: ['Thanh tao, sâu lắng và giàu tri âm', 'Ồn ã như trống trận ra quân', 'Vội vã dồn dập như chợ phiên', 'Chói gắt khó nghe'], ans: 0 },
  { theme: 'Binh Pháp', q: 'Kế "Ám độ Trần Thương" khi vận dụng vào đấu trí hậu cung có ý nghĩa gì?', opts: ['Bề ngoài làm việc công khai thu hút chú ý, bên trong âm thầm hoàn tất nước cờ chính', 'Đánh thẳng chính diện bằng sức mạnh', 'Công bố hết mọi kế hoạch từ đầu', 'Bỏ mặc mọi chuyện cho số phận'], ans: 0 },
  { theme: 'Phục Sức', q: 'Phối trang sức tóc khi mặc y phục sắc lam thanh hoa nên chọn chất liệu nào để tôn khí chất nhất?', opts: ['Trâm bạch ngọc, ngọc trai hoặc điểm thúy bạc', 'Vòng sắt thô không chạm khắc', 'Dây thừng gai mộc', 'Trâm gỗ sơn đen nặng nề'], ans: 0 },
  { theme: 'Đông Tuyết', q: 'Vế đối "Tuyết áp hàn mai hương cánh viễn" (Tuyết đè mai lạnh hương càng xa) ca ngợi phẩm chất gì?', opts: ['Càng qua gian nan thử thách, bản lĩnh và danh tiếng càng tỏa sáng', 'Hoa mai sợ tuyết rơi dày', 'Mùa đông nên đóng kín cửa', 'Hương hoa chỉ bay khi có bão'], ans: 0 },
  { theme: 'Quản Gia', q: 'Khi tiếp quản sổ sách một cung viện lớn, việc đầu tiên bậc nữ quan khôn ngoan cần làm là gì?', opts: ['Kiểm kê tồn kho thực tế đối chiếu sổ cũ trước khi ban lệnh mới', 'Thay toàn bộ người hầu ngay trong ngày đầu', 'Tăng gấp đôi chi tiêu để lấy lòng mọi người', 'Không cần xem sổ sách cũ'], ans: 0 },
  { theme: 'Kính Trọng', q: 'Câu "Hữu xạ tự nhiên hương" trong văn hóa cung đình nhắc nhở điều gì?', opts: ['Tài đức thực sự sẽ tự tỏa sáng và được trọng dụng mà không cần khoe khoang', 'Nên đốt thật nhiều hương mỗi ngày', 'Không cần học hành rèn luyện', 'Chỉ cần mặc đồ đắt tiền là đủ'], ans: 0 },
  { theme: 'Đỉnh Cao', q: 'Vế đối cuối "Mặc ngọc hàm huy chiếu cửu trùng" (Ngọc đen ngậm sáng soi chín tầng mây) ngụ ý điều gì?', opts: ['Nội lực trầm tĩnh nhưng đủ sức tỏa sáng nơi đỉnh cao quyền lực', 'Viên ngọc bị che khuất hoàn toàn', 'Đêm tối không nhìn thấy đường', 'Bỏ cung đi ẩn dật nơi rừng sâu'], ans: 0 }
];

// --- 4. 12 CHƯƠNG CỐT TRUYỆN MẬT KÝ MẶC NGỌC ---
export const SAGA_CHAPTERS = [
  {
    id: 'ch-01', num: 1, title: 'Chương I · Bóng Mờ Điện Thanh Hoa', req: { months: 1 },
    story: 'Đêm đầu tiên đặt chân qua cánh cửa ngọc, nàng phát hiện dưới viên gạch lát thềm có khắc bốn chữ cổ "Mặc Ngọc Hồi Thanh". Một lão cung nữ lướt qua khẽ dặn: "Chốn này lời nói có tai, nước trà có mắt — giữ lòng tĩnh như ngọc mới đi hết đường dài."',
    choices: [
      { label: 'Ghi nhớ lời răn, giữ tâm khiêm nhường quan sát', reward: { intelligence: 4, envy: -4, silver: 30, log: 'Mật Ký Chương I: giữ tâm tĩnh lặng trước sóng gió nội đình.' } },
      { label: 'Khắc ghi tham vọng bước lên đỉnh cao Ngọc Điện', reward: { reputation: 4, merit: 4, silver: 30, log: 'Mật Ký Chương I: lập chí vươn tới vị trí tối cao.' } }
    ]
  },
  {
    id: 'ch-02', num: 2, title: 'Chương II · Chén Trà Không Mùi', req: { months: 3 },
    story: 'Trong buổi tập nghi lễ đầu mùa, một vị tỷ tỷ từng giúp nàng bỗng bị điều đi nơi xa chỉ vì sơ suất nhỏ. Nàng nhận ra ở hậu cung, lòng tốt không đủ nếu thiếu sự nhạy bén.',
    choices: [
      { label: 'Âm thầm gửi bạc tiễn biệt, giữ trọn ân tình', reward: { kindness: 4, reputation: 5, silver: -10, favor: 3, log: 'Mật Ký Chương II: giữ chữ nghĩa giữa chốn bạc bẽo, được người kính trọng.' } },
      { label: 'Dốc sức học lễ nghi & thư pháp để sớm có tiếng nói', reward: { beauty: 4, art: 4, merit: 5, log: 'Mật Ký Chương II: mài sắc tài hoa làm chỗ dựa cho bản thân.' } }
    ]
  },
  {
    id: 'ch-03', num: 3, title: 'Chương III · Dạ Yến Hồ Nguyệt Ảnh', req: { months: 6 },
    story: 'Ánh đèn hoa đăng rọi sáng mặt hồ, tiếng đàn cổ cầm vọng từ thủy tạ. Giữa trăm hoa khoe sắc, ánh mắt bề trên dừng lại nơi dáng đứng thanh tao bên lan can đá cẩm thạch.',
    choices: [
      { label: 'Họa nhanh một vần thơ ứng cảnh dâng lên', reward: { art: 5, speech: 4, favor: 5, silver: 50, log: 'Mật Ký Chương III: vần thơ ứng cảnh bên hồ Nguyệt Ảnh được khen ngợi.' } },
      { label: 'Giữ phong thái điềm đạm, nhường ánh đèn cho người khác để tránh đố kỵ', reward: { envy: -10, intelligence: 5, reputation: 5, log: 'Mật Ký Chương III: ẩn mình khôn ngoan, giảm mạnh ánh mắt ghen ghét.' } }
    ]
  },
  {
    id: 'ch-04', num: 4, title: 'Chương IV · Bức Mật Thư Sáp Đỏ', req: { months: 9 },
    story: 'Mạng lưới tin tức trong cung bắt đầu mở ra trước mắt nàng. Một bức mật thư liên quan đến cuộc khảo hạch sắp tới bất ngờ nằm gọn trên bàn trang điểm.',
    choices: [
      { label: 'Từ chối lối tắt, tự dựa thực lực vượt khảo hạch', reward: { merit: 8, reputation: 8, kindness: 3, log: 'Mật Ký Chương IV: giữ thanh danh trong sạch, uy tín tăng mạnh.' } },
      { label: 'Đọc kỹ để phòng bị bẫy ngầm của đối thủ', reward: { intelligence: 7, speech: 5, silver: 60, log: 'Mật Ký Chương IV: nắm trước thế cờ, tránh trọn bẫy khảo hạch.' } }
    ]
  },
  {
    id: 'ch-05', num: 5, title: 'Chương V · Mưa Thu Thượng Thư Phòng', req: { months: 12 },
    story: 'Tròn một năm chốn hoàng thành. Cơn mưa thu gõ nhịp trên mái ngói thanh hoa, mở ra cơ hội tiếp cận nguồn sách cổ và nhân mạch quý giá.',
    choices: [
      { label: 'Đọc sách sử trị quốc mở mang tầm nhìn', reward: { intelligence: 8, merit: 6, silver: 75, log: 'Mật Ký Chương V: thấu hiểu đại cục triều chính sau một năm nhập cung.' } },
      { label: 'Kết giao giới văn nhân & thái y trong cung', reward: { speech: 6, health: 12, reputation: 7, log: 'Mật Ký Chương V: xây dựng mạng lưới đồng minh vững chắc.' } }
    ]
  },
  {
    id: 'ch-06', num: 6, title: 'Chương VI · Tiếng Chuông Đêm Đông', req: { months: 16 },
    story: 'Tuyết đầu mùa phủ trắng sân điện. Một biến cố đột ngột nơi hậu viện khiến các cung đều đóng chặt cửa, chỉ có ngọn đèn phòng nàng vẫn sáng.',
    choices: [
      { label: 'Đứng ra điều phối cứu trợ người bị nạn', reward: { reputation: 10, merit: 10, kindness: 5, silver: 80, log: 'Mật Ký Chương VI: đêm tuyết lập công cứu viện, lòng người quy phục.' } },
      { label: 'Giữ chặt phòng tuyến, bảo toàn người thân cận và sổ sách', reward: { intelligence: 7, envy: -8, health: 10, silver: 90, log: 'Mật Ký Chương VI: ứng biến lạnh lùng chuẩn xác giữa đêm biến cố.' } }
    ]
  },
  {
    id: 'ch-07', num: 7, title: 'Chương VII · Trăm Hoa Tranh Diễm', req: { months: 20 },
    story: 'Hội lớn cung đình quy tụ những bậc tài sắc nhất kinh thành. Đây là bước ngoặt để khẳng định vị thế không thể thay thế của nàng.',
    choices: [
      { label: 'Tỏa sáng bằng dung nhan và bộ phối thanh hoa độc nhất', reward: { beauty: 8, favor: 8, reputation: 10, silver: 110, log: 'Mật Ký Chương VII: phong thái tuyệt sắc gây ấn tượng sâu đậm.' } },
      { label: 'Tấu khúc cổ cầm kết hợp đối thơ đoạt giải khôi nguyên', reward: { art: 9, intelligence: 6, reputation: 12, silver: 110, log: 'Mật Ký Chương VII: tài hoa xuất chúng đoạt trọn sự ngưỡng mộ.' } }
    ]
  },
  {
    id: 'ch-08', num: 8, title: 'Chương VIII · Đường Đao Sau Rèm Gấm', req: { months: 24 },
    story: 'Hai năm trôi qua, vị thế càng cao thì mũi tên ngầm càng dày. Đối thủ lớn nhất chính thức ra mặt thử thách bản lĩnh của nàng.',
    choices: [
      { label: 'Tương kế tựu kế lật ngược ván cờ ngay giữa chính điện', reward: { intelligence: 9, speech: 8, reputation: 14, envy: -10, log: 'Mật Ký Chương VIII: phản đòn ngoạn mục, đánh gãy mũi nhọn đối thủ.' } },
      { label: 'Dùng ân uy song hành thu phục tâm phúc của đối phương', reward: { favor: 9, merit: 12, silver: 130, log: 'Mật Ký Chương VIII: không đánh mà thắng, mở rộng thế lực ngầm.' } }
    ]
  },
  {
    id: 'ch-09', num: 9, title: 'Chương IX · Chiếu Chỉ Dưới Trăng', req: { months: 30 },
    story: 'Dưới ánh trăng vằng vặc, chiếu chỉ mới ban xuống giao cho nàng trọng trách lớn trong nội đình — cánh cửa quyền lực thật sự đã mở.',
    choices: [
      { label: 'Cải cách bổng lộc & thưởng phạt công minh', reward: { merit: 15, reputation: 15, silver: 160, log: 'Mật Ký Chương IX: cải cách nội đình công minh, uy vọng lên cao.' } },
      { label: 'Củng cố ân sủng và thắt chặt liên minh hoàng thất', reward: { favor: 14, beauty: 6, speech: 6, silver: 150, log: 'Mật Ký Chương IX: vị thế trước ngự tiền ngày càng vững chắc.' } }
    ]
  },
  {
    id: 'ch-10', num: 10, title: 'Chương X · Gió Nổi Cửa Chu Tước', req: { months: 36 },
    story: 'Triều cục chuyển mình mạnh mẽ sau ba năm. Mọi quyết định của nàng giờ đây không chỉ ảnh hưởng bản thân mà còn chạm tới vận mệnh cả hậu cung.',
    choices: [
      { label: 'Hiến kế bình ổn tiền triều lẫn hậu cung', reward: { intelligence: 10, merit: 16, favor: 12, silver: 200, log: 'Mật Ký Chương X: mưu lược thâm sâu được triều đình trọng vọng.' } },
      { label: 'Huy động toàn bộ nhân mạch bảo vệ phe đồng minh', reward: { reputation: 18, speech: 8, envy: -12, silver: 180, log: 'Mật Ký Chương X: uy tín thủ lĩnh lan tỏa khắp lục cung.' } }
    ]
  },
  {
    id: 'ch-11', num: 11, title: 'Chương XI · Phượng Ấn Khai Quang', req: { months: 42 },
    story: 'Ngọc tỷ mặc long tỏa ánh vàng dịu trên án thư. Những người từng coi thường nàng năm xưa giờ đều cúi đầu hành lễ.',
    choices: [
      { label: 'Khoan dung lập đức, mở thời kỳ thái bình nội đình', reward: { kindness: 10, reputation: 20, favor: 14, silver: 240, log: 'Mật Ký Chương XI: đức độ mẫu nghi khiến thiên hạ ngưỡng mộ.' } },
      { label: 'Thiết lập kỷ cương sắt đá, nắm trọn quyền hành', reward: { merit: 20, intelligence: 10, reputation: 18, silver: 260, log: 'Mật Ký Chương XI: nắm chặt kỷ cương tối cao nơi Ngọc Điện.' } }
    ]
  },
  {
    id: 'ch-12', num: 12, title: 'Chương XII · Đế Triều Hoa Chương', req: { months: 48 },
    story: 'Bốn năm nhìn lại từ bậc thềm đá lạnh năm nào đến đỉnh cao vinh quang hôm nay — tên nàng đã khắc sâu vào trang sử rực rỡ nhất của Mặc Ngọc Cung Ký.',
    choices: [
      { label: 'Lưu danh thiên cổ · Khắc bia Đế Triều Hoa Chương', reward: { beauty: 10, intelligence: 10, art: 10, speech: 10, reputation: 25, favor: 20, silver: 500, points: 2, log: 'Hoàn thành Đại Điển Mật Ký (12/12 chương): nhận +2 Điểm Luân Hồi & 500 bạc!' } }
    ]
  }
];

// --- 5. 24 THÀNH TỰU & DANH HIỆU ĐỘC QUYỀN MẶC NGỌC ---
export const EXP_ACHIEVEMENTS = [
  { id: 'ach-01', title: 'Sơ Nhập Ngọc Điện', badge: 'Tân Nhân', desc: 'Hoàn thành 1 Kỳ Án Mật Vụ đầu tiên', check: (s, x) => x.casesDone.length >= 1, reward: { silver: 40, reputation: 3 } },
  { id: 'ach-02', title: 'Mật Thám Thanh Hoa', badge: 'Mật Thám', desc: 'Phá thành công 5 Kỳ Án Cấm Thành', check: (s, x) => x.casesDone.length >= 5, reward: { silver: 100, intelligence: 5 } },
  { id: 'ach-03', title: 'Thần Thám Nội Đình', badge: 'Thần Thám', desc: 'Phá thành công 12 Kỳ Án Cấm Thành', check: (s, x) => x.casesDone.length >= 12, reward: { silver: 220, merit: 12, points: 1 } },
  { id: 'ach-04', title: 'Chưởng Án Thiên Hạ', badge: 'Đại Hình Quan', desc: 'Phá trọn 20/20 Kỳ Án Cấm Thành', check: (s, x) => x.casesDone.length >= 20, reward: { silver: 500, reputation: 20, points: 2 } },
  { id: 'ach-05', title: 'Tập Sự Luyện Đan', badge: 'Dược Sư', desc: 'Sử dụng 1 Linh Dược tại Tàng Bảo Các', check: (s, x) => x.elixirsUsed >= 1, reward: { silver: 45, health: 8 } },
  { id: 'ach-06', title: 'Bậc Thầy Dược Phổ', badge: 'Thánh Thủ', desc: 'Sử dụng 5 Linh Dược trong kiếp này', check: (s, x) => x.elixirsUsed >= 5, reward: { silver: 120, health: 20 } },
  { id: 'ach-07', title: 'Sở Hữu Trấn Bảo', badge: 'Tàng Bảo', desc: 'Sở hữu Cổ Vật Trấn Cung đầu tiên', check: (s, x) => x.relicsOwned.length >= 1, reward: { silver: 80, reputation: 4 } },
  { id: 'ach-08', title: 'Tam Bảo Hộ Thân', badge: 'Tam Bảo', desc: 'Trang bị đủ 3 Cổ Vật Trấn Cung cùng lúc', check: (s, x) => x.relicsEquipped.length >= 3, reward: { silver: 180, favor: 6 } },
  { id: 'ach-09', title: 'Kho Báu Hoàng Gia', badge: 'Quốc Bảo', desc: 'Sưu tầm trọn 8/8 Cổ Vật Trấn Cung', check: (s, x) => x.relicsOwned.length >= 8, reward: { silver: 450, points: 2 } },
  { id: 'ach-10', title: 'Thi Đàn Khai Bút', badge: 'Thi Nhân', desc: 'Thắng 1 trận Đấu Trí Phi Hoa Lệnh', check: (s, x) => x.poetryWins >= 1, reward: { silver: 60, art: 4 } },
  { id: 'ach-11', title: 'Kỳ Tài Phi Hoa', badge: 'Trạng Nguyên', desc: 'Thắng 5 trận Đấu Trí Phi Hoa Lệnh', check: (s, x) => x.poetryWins >= 5, reward: { silver: 160, intelligence: 6, art: 6 } },
  { id: 'ach-12', title: 'Độc Cô Thi Thánh', badge: 'Thi Thánh', desc: 'Thắng 10 trận Đấu Trí Phi Hoa Lệnh', check: (s, x) => x.poetryWins >= 10, reward: { silver: 320, reputation: 15, points: 1 } },
  { id: 'ach-13', title: 'Mở Trang Mật Ký', badge: 'Sử Gia', desc: 'Hoàn thành Chương I Mật Ký Mặc Ngọc', check: (s, x) => x.chaptersDone.length >= 1, reward: { silver: 50, merit: 4 } },
  { id: 'ach-14', title: 'Nửa Đường Hoa Chương', badge: 'Hoa Chương', desc: 'Hoàn thành 6 chương Mật Ký Mặc Ngọc', check: (s, x) => x.chaptersDone.length >= 6, reward: { silver: 180, favor: 8 } },
  { id: 'ach-15', title: 'Mặc Ngọc Truyền Kỳ', badge: 'Truyền Kỳ', desc: 'Hoàn thành trọn 12/12 chương Mật Ký', check: (s, x) => x.chaptersDone.length >= 12, reward: { silver: 500, points: 2 } },
  { id: 'ach-16', title: 'Khuynh Quốc Sắc Hương', badge: 'Tuyệt Sắc', desc: 'Đạt Dung mạo từ 50 trở lên', check: (s) => (s?.p?.stats?.beauty || 0) >= 50, reward: { silver: 90, favor: 5 } },
  { id: 'ach-17', title: 'Mưu Sâu Kế Hiểm', badge: 'Quân Sư', desc: 'Đạt Trí tuệ từ 50 trở lên', check: (s) => (s?.p?.stats?.intelligence || 0) >= 50, reward: { silver: 90, merit: 8 } },
  { id: 'ach-18', title: 'Cầm Kỳ Thi Họa', badge: 'Tài Nữ', desc: 'Đạt Tài nghệ từ 50 trở lên', check: (s) => (s?.p?.stats?.art || 0) >= 50, reward: { silver: 90, reputation: 6 } },
  { id: 'ach-19', title: 'Khẩu Tài Vô Song', badge: 'Biện Sĩ', desc: 'Đạt Hoạt ngôn từ 50 trở lên', check: (s) => (s?.p?.stats?.speech || 0) >= 50, reward: { silver: 90, envy: -10 } },
  { id: 'ach-20', title: 'Ngân Khố Dồi Dào', badge: 'Phú Hào', desc: 'Tích lũy từ 1.000 bạc trở lên', check: (s) => (s?.p?.silver || 0) >= 1000, reward: { reputation: 8, merit: 6 } },
  { id: 'ach-21', title: 'Công Huân Trác Việt', badge: 'Công Thần', desc: 'Đạt Công trạng từ 60 trở lên', check: (s) => (s?.p?.merit || 0) >= 60, reward: { silver: 150, reputation: 10 } },
  { id: 'ach-22', title: 'Uy Chấn Lục Cung', badge: 'Chưởng Cung', desc: 'Đạt Uy danh từ 60 trở lên', check: (s) => (s?.p?.reputation || 0) >= 60, reward: { silver: 150, favor: 8 } },
  { id: 'ach-23', title: 'Ân Sủng Nồng Đậm', badge: 'Sủng Ái', desc: 'Đạt Ân điển từ 50 trở lên', check: (s) => (s?.p?.favor || 0) >= 50, reward: { silver: 150, beauty: 5 } },
  { id: 'ach-24', title: 'Bất Động Như Sơn', badge: 'Tâm Tĩnh', desc: 'Sống qua 24 tháng với Đố kỵ dưới 15', check: (s) => (s?.p?.months || 0) >= 24 && (s?.p?.envy || 0) < 15, reward: { silver: 200, health: 20, points: 1 } }
];

// --- Persistent Expansion State ---
function getExpKey(state) {
  return EXP_STORAGE_PREFIX + (state?.legacy?.lives || 1);
}

export function loadExp(state) {
  const def = {
    casesDone: [],
    relicsOwned: [],
    relicsEquipped: [],
    elixirsOwned: {},
    elixirsUsed: 0,
    shieldMonths: 0,
    poetryWins: 0,
    chaptersDone: [],
    achClaimed: [],
    activeTitle: '',
    lastPassiveMonth: -1,
    destiny: { loyal: 0, power: 0, free: 0 },
    storyFlags: [],
    spiesHired: [],
    spyOps: [],
    toursDone: []
  };
  try {
    const raw = JSON.parse(localStorage.getItem(getExpKey(state)) || 'null');
    return raw ? { ...def, ...raw } : def;
  } catch {
    return def;
  }
}

export function saveExp(state, data) {
  localStorage.setItem(getExpKey(state), JSON.stringify(data));
}

// --- Monthly Passive Relic & Shield Trigger ---
export function runMonthlyExpansionTick(state) {
  if (!state?.p?.alive || state.intro) return;
  const exp = loadExp(state);
  const m = state.p.months || 0;
  if (exp.lastPassiveMonth === m) return;
  if (exp.lastPassiveMonth < 0) {
    exp.lastPassiveMonth = m;
    saveExp(state, exp);
    return;
  }
  exp.lastPassiveMonth = m;

  const total = {};
  const notes = [];
  for (const rid of exp.relicsEquipped) {
    const rel = RELICS.find((r) => r.id === rid);
    if (!rel?.monthly) continue;
    notes.push(rel.name);
    for (const [k, v] of Object.entries(rel.monthly)) {
      total[k] = (total[k] || 0) + v;
    }
  }
  if (exp.shieldMonths > 0) {
    exp.shieldMonths--;
    total.envy = (total.envy || 0) - 6;
    notes.push(`Long Diên Hương (còn ${exp.shieldMonths} tháng)`);
  }

  // Resolve covert spy operations completing this month
  if (Array.isArray(exp.spyOps) && exp.spyOps.length) {
    const keep = [];
    for (const op of exp.spyOps) {
      if (op.doneMonth <= m) {
        notes.push(`Điệp báo ${op.spyName}`);
        for (const [k, v] of Object.entries(op.reward)) total[k] = (total[k] || 0) + v;
      } else {
        keep.push(op);
      }
    }
    exp.spyOps = keep;
  }
  saveExp(state, exp);

  if (Object.keys(total).length > 0) {
    total.log = `Nội tại Tàng Bảo Các (${notes.join(', ')}): tự động gia trì đầu tháng.`;
    window.__CAMTU__?.applyDelta?.(total);
  }
}

// --- Helper: Stat Getter & Check ---
function getStatVal(state, k) {
  const p = state?.p;
  if (!p) return 0;
  if (p.stats && typeof p.stats[k] === 'number') return p.stats[k];
  return Number(p[k] || 0);
}

const STAT_VN = {
  beauty: 'Dung mạo', intelligence: 'Trí tuệ', art: 'Tài nghệ', speech: 'Hoạt ngôn',
  health: 'Sức khỏe', merit: 'Công trạng', reputation: 'Uy danh', favor: 'Ân điển',
  silver: 'Bạc', envy: 'Đố kỵ', kindness: 'Thiện', luck: 'May mắn'
};

function fmtReq(req) {
  if (!req) return 'Tự do';
  return Object.entries(req).map(([k, v]) => `${STAT_VN[k] || k} ≥ ${v}`).join(' · ');
}

function fmtDelta(d) {
  return Object.entries(d)
    .filter(([k]) => k !== 'log' && k !== 'kind')
    .map(([k, v]) => `${STAT_VN[k] || k} ${v > 0 ? '+' : ''}${v}`)
    .join(' · ');
}

// --- Modal Shell Helper ---
function openExpModal(title, subtitle, renderFn) {
  document.querySelector('.ct-exp-backdrop')?.remove();
  const backdrop = document.createElement('div');
  backdrop.className = 'ct-photo-backdrop ct-exp-backdrop';
  backdrop.innerHTML = `
    <div class="ct-exp-modal" role="dialog" aria-label="${title}">
      <div class="ct-photo-head">
        <div>
          <h3>${title}</h3>
          <small style="color:rgba(240,234,220,.7);font-size:11px">${subtitle}</small>
        </div>
        <button type="button" class="ct-photo-close" aria-label="Đóng">✕</button>
      </div>
      <div class="ct-exp-body"></div>
    </div>
  `;
  document.body.appendChild(backdrop);
  const body = backdrop.querySelector('.ct-exp-body');
  const close = () => backdrop.remove();
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop || e.target.closest('.ct-photo-close')) close();
  });
  renderFn(body, close);
}

// ============================================================================
// 1. MẬT VỤ CẤM THÀNH (20 KỲ ÁN)
// ============================================================================
export function openCasesModal() {
  const state = window.__CAMTU__?.getState?.();
  if (!state?.p?.alive || state.intro) {
    window.__CAMTU__?.toast('Hãy nhận thân phận nhập cung trước khi nhận mật vụ.');
    return;
  }
  let activeArc = 'Tất cả';
  let activeCase = null;
  let lastOutcome = null;

  openExpModal('MẬT VỤ CẤM THÀNH · 20 KỲ ÁN HẬU CUNG', 'Điều tra kỳ án (1 Thể lực/vụ) · Lựa chọn kiểm tra chỉ số & thưởng thật', (body) => {
    const draw = () => {
      const st = window.__CAMTU__.getState();
      const exp = loadExp(st);
      const arcs = ['Tất cả', 'Án Độc Dược', 'Án Mật Thư', 'Án Cổ Vật', 'Án Đấu Trí'];

      if (activeCase) {
        const c = activeCase;
        body.innerHTML = `
          <div class="ct-exp-detail">
            <div class="ct-exp-meta-row">
              <span class="ct-exp-tag">${c.arc}</span>
              <span class="ct-exp-tag">Độ khó ${'★'.repeat(c.difficulty)}</span>
              <span class="ct-exp-tag">Thể lực hiện có: ${st.p.actions}/5</span>
            </div>
            <h4 class="ct-exp-title">${c.title}</h4>
            <p class="ct-exp-story">${c.prompt}</p>
            ${
              lastOutcome
                ? `<div class="ct-exp-result ${lastOutcome.ok ? 'win' : 'fail'}">
                    <strong>${lastOutcome.ok ? '✓ Phá án thành công' : '△ Kết cục ngoài dự tính'}</strong>
                    <p>${lastOutcome.text}</p>
                    <small>${lastOutcome.deltaText}</small>
                  </div>
                  <button type="button" class="primary full" data-case-back>← Quay lại danh sách Kỳ Án</button>`
                : `<div class="ct-exp-choices">
                    ${c.choices
                      .map((ch, idx) => {
                        const meets = !ch.req || Object.entries(ch.req).every(([k, v]) => getStatVal(st, k) >= v);
                        return `<button type="button" class="ct-exp-choice ${meets ? 'meets' : 'risky'}" data-pick-choice="${idx}">
                          <strong>${ch.label}</strong>
                          <small>${fmtReq(ch.req)} · ${meets ? 'Tỷ lệ thành công cao' : 'Chưa đủ mốc (có rủi ro)'}</small>
                        </button>`;
                      })
                      .join('')}
                  </div>
                  <button type="button" class="subtle full" style="margin-top:10px" data-case-back>← Chọn kỳ án khác</button>`
            }
          </div>
        `;
        body.onclick = (e) => {
          if (e.target.closest('[data-case-back]')) {
            activeCase = null;
            lastOutcome = null;
            draw();
            return;
          }
          const btn = e.target.closest('[data-pick-choice]');
          if (!btn) return;
          const curSt = window.__CAMTU__.getState();
          if ((curSt.p.actions || 0) < 1) {
            window.__CAMTU__.toast('Đã hết thể lực trong tháng! Hãy qua tháng mới.');
            return;
          }
          const ch = c.choices[Number(btn.dataset.pickChoice)];
          const meets = !ch.req || Object.entries(ch.req).every(([k, v]) => getStatVal(curSt, k) >= v);
          const success = meets || Math.random() < 0.35;
          const pack = success || !ch.fail ? ch.win : ch.fail;
          const res = window.__CAMTU__.applyDelta({ ...pack, actions: -1 });
          if (res?.error) {
            window.__CAMTU__.toast(res.error);
            return;
          }
          if (success) {
            const nextExp = loadExp(curSt);
            if (!nextExp.casesDone.includes(c.id)) nextExp.casesDone.push(c.id);
            saveExp(curSt, nextExp);
          }
          lastOutcome = { ok: success, text: pack.log, deltaText: fmtDelta(pack) };
          draw();
        };
        return;
      }

      const filtered = PALACE_CASES.filter((c) => activeArc === 'Tất cả' || c.arc === activeArc);
      body.innerHTML = `
        <div class="ct-exp-topbar">
          <div class="camtu-log-tools">
            ${arcs.map((a) => `<button type="button" class="camtu-log-chip ${a === activeArc ? 'active' : ''}" data-arc="${a}">${a}</button>`).join('')}
          </div>
          <span class="ct-exp-progress">Đã phá: <b>${exp.casesDone.length}/${PALACE_CASES.length}</b></span>
        </div>
        <div class="ct-exp-grid">
          ${filtered
            .map((c) => {
              const done = exp.casesDone.includes(c.id);
              return `<article class="ct-exp-card ${done ? 'done' : ''}">
                <div class="ct-exp-card-head">
                  <span class="ct-exp-tag">${c.arc}</span>
                  <small>${'★'.repeat(c.difficulty)}</small>
                </div>
                <h4>${c.title}</h4>
                <p>${c.prompt.slice(0, 88)}…</p>
                <button type="button" class="${done ? 'subtle' : 'primary'} full" data-open-case="${c.id}">${done ? '✓ Đã phá · Điều tra lại' : 'Nhận mật vụ · 1 TL'}</button>
              </article>`;
            })
            .join('')}
        </div>
      `;
      body.onclick = (e) => {
        const arcBtn = e.target.closest('[data-arc]');
        if (arcBtn) {
          activeArc = arcBtn.dataset.arc;
          draw();
          return;
        }
        const openBtn = e.target.closest('[data-open-case]');
        if (openBtn) {
          activeCase = PALACE_CASES.find((x) => x.id === openBtn.dataset.openCase);
          lastOutcome = null;
          draw();
        }
      };
    };
    draw();
  });
}

// ============================================================================
// 2. TÀNG BẢO CÁC (8 LINH DƯỢC + 8 CỔ VẬT TRẤN CUNG)
// ============================================================================
export function openVaultModal() {
  const state = window.__CAMTU__?.getState?.();
  if (!state?.p?.alive || state.intro) {
    window.__CAMTU__?.toast('Hãy nhập cung trước khi mở Tàng Bảo Các.');
    return;
  }
  let tab = 'elixirs';

  openExpModal('TÀNG BẢO CÁC · LINH DƯỢC & CỔ VẬT TRẤN CUNG', '8 Linh dược dùng ngay & 8 Cổ vật kích hoạt nội tại mỗi đầu tháng (tối đa 3 ô)', (body) => {
    const draw = () => {
      const st = window.__CAMTU__.getState();
      const exp = loadExp(st);
      body.innerHTML = `
        <div class="ct-exp-topbar">
          <div class="camtu-log-tools">
            <button type="button" class="camtu-log-chip ${tab === 'elixirs' ? 'active' : ''}" data-vtab="elixirs">Linh Dược (8)</button>
            <button type="button" class="camtu-log-chip ${tab === 'relics' ? 'active' : ''}" data-vtab="relics">Cổ Vật Trấn Cung (${exp.relicsOwned.length}/8)</button>
          </div>
          <span class="ct-exp-progress">Ngân lượng: <b>${st.p.silver} bạc</b> · Trang bị: <b>${exp.relicsEquipped.length}/3</b></span>
        </div>
        ${
          tab === 'elixirs'
            ? `<div class="ct-exp-grid">
                ${ELIXIRS.map((el) => {
                  const qty = exp.elixirsOwned[el.id] || 0;
                  return `<article class="ct-exp-card">
                    <img class="ct-exp-thumb contain" src="${el.img}" alt="${el.name}" decoding="async">
                    <div class="ct-exp-card-head">
                      <span class="ct-exp-tag">Linh Dược</span>
                      <b>${el.price} bạc</b>
                    </div>
                    <h4>${el.name} ${qty ? `<small>(Có ${qty})</small>` : ''}</h4>
                    <p>${el.desc}</p>
                    <div style="display:flex;gap:6px;margin-top:auto">
                      <button type="button" class="subtle full" data-buy-elx="${el.id}">Mua</button>
                      ${qty > 0 ? `<button type="button" class="primary full" data-use-elx="${el.id}">Dùng ngay</button>` : ''}
                    </div>
                  </article>`;
                }).join('')}
              </div>`
            : `<div class="ct-exp-grid">
                ${RELICS.map((rel) => {
                  const owned = exp.relicsOwned.includes(rel.id);
                  const eq = exp.relicsEquipped.includes(rel.id);
                  return `<article class="ct-exp-card ${eq ? 'done' : ''}">
                    <img class="ct-exp-thumb contain" src="${rel.img}" alt="${rel.name}" decoding="async">
                    <div class="ct-exp-card-head">
                      <span class="ct-exp-tag">${rel.rarity}</span>
                      <b>${owned ? (eq ? '✦ Đang trang bị' : 'Đã sở hữu') : rel.price + ' bạc'}</b>
                    </div>
                    <h4>${rel.name}</h4>
                    <p>${rel.passiveText}</p>
                    ${
                      owned
                        ? `<button type="button" class="${eq ? 'subtle' : 'primary'} full" data-toggle-rel="${rel.id}">${eq ? 'Gỡ khỏi ô Trấn Cung' : 'Trang bị (Nội tại hàng tháng)'}</button>`
                        : `<button type="button" class="primary full" data-buy-rel="${rel.id}">Thỉnh cổ vật · ${rel.price} bạc</button>`
                    }
                  </article>`;
                }).join('')}
              </div>`
        }
      `;

      body.onclick = (e) => {
        const vt = e.target.closest('[data-vtab]');
        if (vt) { tab = vt.dataset.vtab; draw(); return; }

        const buyElx = e.target.closest('[data-buy-elx]');
        if (buyElx) {
          const item = ELIXIRS.find((x) => x.id === buyElx.dataset.buyElx);
          const cur = window.__CAMTU__.getState();
          const res = window.__CAMTU__.applyDelta({ silver: -item.price, log: `Mua ${item.name} tại Tàng Bảo Các (-${item.price} bạc).` });
          if (res?.error) { window.__CAMTU__.toast(res.error); return; }
          const nx = loadExp(cur);
          nx.elixirsOwned[item.id] = (nx.elixirsOwned[item.id] || 0) + 1;
          saveExp(cur, nx);
          window.__CAMTU__.toast(`Đã mua 1 ${item.name}!`);
          draw();
          return;
        }

        const useElx = e.target.closest('[data-use-elx]');
        if (useElx) {
          const item = ELIXIRS.find((x) => x.id === useElx.dataset.useElx);
          const cur = window.__CAMTU__.getState();
          const nx = loadExp(cur);
          if (!nx.elixirsOwned[item.id]) return;
          nx.elixirsOwned[item.id]--;
          nx.elixirsUsed++;
          if (item.shield) nx.shieldMonths = (nx.shieldMonths || 0) + item.shield;
          saveExp(cur, nx);
          window.__CAMTU__.applyDelta(item.effect);
          window.__CAMTU__.toast(`Đã dùng ${item.name}: ${item.desc}`);
          draw();
          return;
        }

        const buyRel = e.target.closest('[data-buy-rel]');
        if (buyRel) {
          const item = RELICS.find((x) => x.id === buyRel.dataset.buyRel);
          const cur = window.__CAMTU__.getState();
          const res = window.__CAMTU__.applyDelta({ silver: -item.price, log: `Thỉnh cổ vật ${item.name} tại Tàng Bảo Các (-${item.price} bạc).` });
          if (res?.error) { window.__CAMTU__.toast(res.error); return; }
          const nx = loadExp(cur);
          if (!nx.relicsOwned.includes(item.id)) nx.relicsOwned.push(item.id);
          if (nx.relicsEquipped.length < 3 && !nx.relicsEquipped.includes(item.id)) nx.relicsEquipped.push(item.id);
          saveExp(cur, nx);
          window.__CAMTU__.toast(`Đã thỉnh ${item.name} (${item.passiveText})!`);
          draw();
          return;
        }

        const togRel = e.target.closest('[data-toggle-rel]');
        if (togRel) {
          const id = togRel.dataset.toggleRel;
          const cur = window.__CAMTU__.getState();
          const nx = loadExp(cur);
          if (nx.relicsEquipped.includes(id)) {
            nx.relicsEquipped = nx.relicsEquipped.filter((x) => x !== id);
            window.__CAMTU__.toast('Đã gỡ cổ vật khỏi ô Trấn Cung.');
          } else {
            if (nx.relicsEquipped.length >= 3) {
              window.__CAMTU__.toast('Tối đa trang bị 3 Cổ Vật Trấn Cung cùng lúc! Hãy gỡ bớt 1 món.');
              return;
            }
            nx.relicsEquipped.push(id);
            window.__CAMTU__.toast('Đã trang bị Cổ Vật — nội tại tự kích hoạt mỗi đầu tháng!');
          }
          saveExp(cur, nx);
          draw();
        }
      };
    };
    draw();
  });
}

// ============================================================================
// 3. MINI-GAME ĐỘC QUYỀN: ĐẤU TRÍ PHI HOA LỆNH (24 CÂU ĐỐI THƠ & MẬT ĐỐ)
// ============================================================================
export function openPoetryModal() {
  const state = window.__CAMTU__?.getState?.();
  if (!state?.p?.alive || state.intro) {
    window.__CAMTU__?.toast('Hãy nhập cung trước khi dự tiệc Phi Hoa Lệnh.');
    return;
  }

  let match = null;

  const startNewMatch = () => {
    const cur = window.__CAMTU__.getState();
    if ((cur.p.actions || 0) < 1) {
      window.__CAMTU__.toast('Cần 1 thể lực để dự tiệc Phi Hoa Lệnh.');
      return false;
    }
    window.__CAMTU__.applyDelta({ actions: -1 });
    const pool = [...POETRY_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 3).map((q) => {
      const pairs = q.opts.map((text, idx) => ({ text, correct: idx === q.ans })).sort(() => Math.random() - 0.5);
      return { ...q, shuffled: pairs };
    });
    match = { rounds: pool, idx: 0, score: 0, hintUsed: false, eliminated: [], finished: false, feedback: '' };
    return true;
  };

  openExpModal('PHI HOA LỆNH · ĐẤU TRÍ THI ĐÀN CUNG ĐÌNH', '3 hiệp đối thơ & mật đố cổ phong (1 Thể lực/trận) · Thắng 2/3 nhận thưởng lớn', (body) => {
    const draw = () => {
      const cur = window.__CAMTU__.getState();
      const exp = loadExp(cur);

      if (!match) {
        body.innerHTML = `
          <div class="ct-exp-detail" style="text-align:center;padding:18px 8px">
            <span class="ct-exp-tag">Kho đề: 24 câu cổ phong</span>
            <h4 class="ct-exp-title" style="margin-top:10px">Khai Tiệc Phi Hoa Lệnh</h4>
            <p class="ct-exp-story">Đối đáp 3 vòng trước học sĩ và phi tần chốn Ngọc Điện. Trả lời đúng 2/3 vòng nhận <b>+90 bạc, Tài nghệ +4, Trí tuệ +3</b>; toàn thắng 3/3 nhận <b>+170 bạc, Tài nghệ +6, Trí tuệ +5, Uy danh +6</b>!</p>
            <p style="font-size:12px;color:var(--ct-muted)">Số trận toàn thắng kiếp này: <b>${exp.poetryWins}</b> · Thể lực: <b>${cur.p.actions}/5</b></p>
            <button type="button" class="primary" style="min-width:220px;padding:11px 22px;margin-top:8px" data-start-poetry>Khai tiệc Phi Hoa Lệnh · 1 TL</button>
          </div>
        `;
        body.onclick = (e) => {
          if (e.target.closest('[data-start-poetry]') && startNewMatch()) draw();
        };
        return;
      }

      if (match.finished) {
        const won = match.score >= 2;
        const perfect = match.score === 3;
        body.innerHTML = `
          <div class="ct-exp-detail" style="text-align:center">
            <div class="ct-exp-result ${won ? 'win' : 'fail'}">
              <strong>${perfect ? '✦ KHÔI NGUYÊN PHI HOA LỆNH (3/3)!' : won ? '✓ THẮNG LỢI PHI HOA LỆNH (2/3)' : `△ CHƯA ĐỦ ĐIỂM (${match.score}/3)`}</strong>
              <p>${match.feedback}</p>
            </div>
            <button type="button" class="primary" style="margin-top:12px;padding:10px 20px" data-replay-poetry>Chơi trận mới · 1 TL</button>
          </div>
        `;
        body.onclick = (e) => {
          if (e.target.closest('[data-replay-poetry]') && startNewMatch()) draw();
        };
        return;
      }

      const round = match.rounds[match.idx];
      body.innerHTML = `
        <div class="ct-exp-detail">
          <div class="ct-exp-meta-row">
            <span class="ct-exp-tag">Hiệp ${match.idx + 1}/3 · Chủ đề: ${round.theme}</span>
            <span class="ct-exp-tag">Điểm: ${match.score}</span>
            <button type="button" class="camtu-log-chip" data-poetry-hint ${match.hintUsed ? 'disabled' : ''}>${match.hintUsed ? 'Đã dùng gợi ý' : '✦ Loại 2 đáp án sai'}</button>
          </div>
          <h4 class="ct-exp-title">${round.q}</h4>
          <div class="ct-exp-choices">
            ${round.shuffled
              .map((opt, i) => {
                const hidden = match.eliminated.includes(i);
                return `<button type="button" class="ct-exp-choice meets" data-ans="${i}" ${hidden ? 'disabled style="opacity:.25;text-decoration:line-through"' : ''}>
                  <strong>${String.fromCharCode(65 + i)}. ${opt.text}</strong>
                </button>`;
              })
              .join('')}
          </div>
        </div>
      `;

      body.onclick = (e) => {
        if (e.target.closest('[data-poetry-hint]') && !match.hintUsed) {
          match.hintUsed = true;
          const wrongIdxs = round.shuffled.map((o, i) => (o.correct ? -1 : i)).filter((i) => i >= 0);
          match.eliminated = wrongIdxs.slice(0, 2);
          draw();
          return;
        }
        const ansBtn = e.target.closest('[data-ans]');
        if (!ansBtn) return;
        const chosen = round.shuffled[Number(ansBtn.dataset.ans)];
        if (chosen?.correct) match.score++;
        match.idx++;
        match.eliminated = [];

        if (match.idx >= 3) {
          match.finished = true;
          const st = window.__CAMTU__.getState();
          if (match.score === 3) {
            const nx = loadExp(st);
            nx.poetryWins++;
            saveExp(st, nx);
            window.__CAMTU__.applyDelta({ silver: 170, art: 6, intelligence: 5, reputation: 6, log: 'Đoạt Khôi Nguyên Phi Hoa Lệnh (3/3): +170 bạc · Tài nghệ +6 · Trí tuệ +5 · Uy danh +6.' });
            match.feedback = 'Nhận thưởng Khôi Nguyên: +170 bạc · Tài nghệ +6 · Trí tuệ +5 · Uy danh +6!';
          } else if (match.score === 2) {
            const nx = loadExp(st);
            nx.poetryWins++;
            saveExp(st, nx);
            window.__CAMTU__.applyDelta({ silver: 90, art: 4, intelligence: 3, log: 'Thắng tiệc Phi Hoa Lệnh (2/3): +90 bạc · Tài nghệ +4 · Trí tuệ +3.' });
            match.feedback = 'Nhận thưởng: +90 bạc · Tài nghệ +4 · Trí tuệ +3!';
          } else {
            window.__CAMTU__.applyDelta({ art: 1, log: `Dự tiệc Phi Hoa Lệnh (${match.score}/3): học hỏi thêm thi từ (Tài nghệ +1).` });
            match.feedback = 'Lần này chưa thắng nhưng vẫn tích lũy Tài nghệ +1.';
          }
        }
        draw();
      };
    };
    draw();
  });
}

// ============================================================================
// 4. MẬT KÝ MẶC NGỌC (12 CHƯƠNG CỐT TRUYỆN) & 24 THÀNH TỰU ĐỘC QUYỀN
// ============================================================================
export function openSagaModal() {
  const state = window.__CAMTU__?.getState?.();
  if (!state?.p || state.intro) {
    window.__CAMTU__?.toast('Hãy nhập cung trước khi mở Mật Ký Mặc Ngọc.');
    return;
  }
  let tab = 'saga';
  let reading = null;

  openExpModal('MẬT KÝ MẶC NGỌC & 24 THÀNH TỰU ĐỘC QUYỀN', '12 chương cốt truyện chính tuyến tự sáng tác & 24 thành tựu đổi danh hiệu', (body) => {
    const draw = () => {
      const st = window.__CAMTU__.getState();
      const exp = loadExp(st);

      if (reading) {
        const ch = reading;
        const done = exp.chaptersDone.includes(ch.id);
        body.innerHTML = `
          <div class="ct-exp-detail">
            <span class="ct-exp-tag">Mật Ký · Chương ${ch.num}/12</span>
            <h4 class="ct-exp-title">${ch.title}</h4>
            <p class="ct-exp-story">${ch.story}</p>
            ${
              done
                ? `<div class="ct-exp-result win"><strong>✓ Đã hoàn thành chương này</strong><p>Quyết định của nàng đã được ghi vào Biên niên sử.</p></div>`
                : `<div class="ct-exp-choices">
                    ${ch.choices
                      .map(
                        (c, i) => `<button type="button" class="ct-exp-choice meets" data-ch-choice="${i}">
                          <strong>${c.label}</strong>
                          <small>${fmtDelta(c.reward)}</small>
                        </button>`
                      )
                      .join('')}
                  </div>`
            }
            <button type="button" class="subtle full" style="margin-top:10px" data-ch-back>← Danh sách 12 chương</button>
          </div>
        `;
        body.onclick = (e) => {
          if (e.target.closest('[data-ch-back]')) { reading = null; draw(); return; }
          const btn = e.target.closest('[data-ch-choice]');
          if (!btn) return;
          const choice = ch.choices[Number(btn.dataset.chChoice)];
          const cur = window.__CAMTU__.getState();
          const res = window.__CAMTU__.applyDelta(choice.reward);
          if (res?.error) { window.__CAMTU__.toast(res.error); return; }
          const nx = loadExp(cur);
          if (!nx.chaptersDone.includes(ch.id)) nx.chaptersDone.push(ch.id);
          saveExp(cur, nx);
          window.__CAMTU__.toast(`Hoàn thành ${ch.title}!`);
          draw();
        };
        return;
      }

      const unlockedAch = EXP_ACHIEVEMENTS.filter((a) => a.check(st, exp)).length;
      body.innerHTML = `
        <div class="ct-exp-topbar">
          <div class="camtu-log-tools">
            <button type="button" class="camtu-log-chip ${tab === 'saga' ? 'active' : ''}" data-stab="saga">Mật Ký 16 Chương (${exp.chaptersDone.length}/${ALL_VN_CHAPTERS.length})</button>
            <button type="button" class="camtu-log-chip ${tab === 'endings' ? 'active' : ''}" data-stab="endings">5 Kết Cục Riêng</button>
            <button type="button" class="camtu-log-chip ${tab === 'ach' ? 'active' : ''}" data-stab="ach">24 Thành Tựu (${exp.achClaimed.length}/24)</button>
          </div>
          <span class="ct-exp-progress">${exp.activeTitle ? `Danh hiệu: <b>${exp.activeTitle}</b>` : `Đạt điều kiện: <b>${unlockedAch}/24</b>`}</span>
        </div>
        ${
          tab === 'saga'
            ? `<div class="ct-exp-grid">
                ${ALL_VN_CHAPTERS.map((ch) => {
                  const unlocked = (st.p.months || 0) >= ch.req.months || ch.num === 1;
                  const done = exp.chaptersDone.includes(ch.id);
                  return `<article class="ct-exp-card ${done ? 'done' : ''}">
                    <img class="ct-exp-thumb" src="${ch.bg}" alt="${ch.title}" decoding="async">
                    <div class="ct-exp-card-head">
                      <span class="ct-exp-tag">Chương ${ch.num}</span>
                      <small>${unlocked ? (done ? '✓ Đã đọc' : '✦ Đã mở') : `Mở ở tháng ${ch.req.months}`}</small>
                    </div>
                    <h4>${ch.title}</h4>
                    <p>${unlocked ? (ch.beats?.[0] || ch.story || '').slice(0, 78) + '…' : 'Hãy tiếp tục tiến trình trong cung để mở khóa chương họa quyển này.'}</p>
                    <button type="button" class="${done ? 'subtle' : 'primary'} full" data-open-ch="${ch.id}" ${unlocked ? '' : 'disabled'}>${done ? 'Xem lại Họa Quyển' : unlocked ? '▶ Mở Họa Quyển VN' : 'Chưa mở khóa'}</button>
                  </article>`;
                }).join('')}
              </div>`
            : tab === 'endings'
              ? `<div class="ct-exp-grid">
                  ${VN_FINALES.map((f) => {
                    const unlocked = f.check(st, exp);
                    return `<article class="ct-exp-card ${unlocked ? 'done' : ''}">
                      <img class="ct-exp-thumb" src="${f.bg}" alt="${f.title}" decoding="async">
                      <div class="ct-exp-card-head">
                        <span class="ct-exp-tag">${f.path}</span>
                        <small>${unlocked ? '✦ Đã khai mở' : 'Chưa đạt'}</small>
                      </div>
                      <h4>${f.title}</h4>
                      <p>${unlocked ? f.epilogue.slice(0, 88) + '…' : f.reqText}</p>
                      <button type="button" class="${unlocked ? 'primary' : 'subtle'} full" data-open-finale="${f.id}" ${unlocked ? '' : 'disabled'}>${unlocked ? '▶ Thưởng thức Hồi Kết CG' : 'Điều kiện chưa đạt'}</button>
                    </article>`;
                  }).join('')}
                </div>`
              : `<div class="ct-exp-grid">
                ${EXP_ACHIEVEMENTS.map((a) => {
                  const met = a.check(st, exp);
                  const claimed = exp.achClaimed.includes(a.id);
                  const equipped = exp.activeTitle === a.badge;
                  return `<article class="ct-exp-card ${claimed ? 'done' : ''}">
                    <div class="ct-exp-card-head">
                      <span class="ct-exp-tag">${a.badge}</span>
                      <small>${claimed ? '✓ Đã nhận' : met ? '✦ Đủ điều kiện' : 'Đang tiến hành'}</small>
                    </div>
                    <h4>${a.title}</h4>
                    <p>${a.desc}<br><small style="color:var(--ct-gold)">Thưởng: ${fmtDelta(a.reward)}</small></p>
                    ${
                      claimed
                        ? `<button type="button" class="${equipped ? 'subtle' : 'primary'} full" data-equip-title="${a.badge}">${equipped ? '★ Đang đeo danh hiệu' : 'Đeo danh hiệu'}</button>`
                        : met
                          ? `<button type="button" class="primary full" data-claim-ach="${a.id}">Nhận thưởng &amp; Danh hiệu</button>`
                          : `<button type="button" class="subtle full" disabled>Chưa đạt</button>`
                    }
                  </article>`;
                }).join('')}
              </div>`
        }
      `;

      body.onclick = (e) => {
        const stBtn = e.target.closest('[data-stab]');
        if (stBtn) { tab = stBtn.dataset.stab; draw(); return; }

        const chBtn = e.target.closest('[data-open-ch]');
        if (chBtn) {
          document.querySelector('.ct-exp-backdrop')?.remove();
          openVisualNovelChapter(chBtn.dataset.openCh);
          return;
        }
        const finBtn = e.target.closest('[data-open-finale]');
        if (finBtn) {
          document.querySelector('.ct-exp-backdrop')?.remove();
          openFinaleModal(finBtn.dataset.openFinale);
          return;
        }

        const claimBtn = e.target.closest('[data-claim-ach]');
        if (claimBtn) {
          const a = EXP_ACHIEVEMENTS.find((x) => x.id === claimBtn.dataset.claimAch);
          const cur = window.__CAMTU__.getState();
          const nx = loadExp(cur);
          if (!a || nx.achClaimed.includes(a.id)) return;
          nx.achClaimed.push(a.id);
          nx.activeTitle = a.badge;
          saveExp(cur, nx);
          window.__CAMTU__.applyDelta({ ...a.reward, log: `Đạt Thành Tựu Mặc Ngọc "${a.title}" — nhận danh hiệu [${a.badge}]!` });
          window.__CAMTU__.toast(`Đạt thành tựu "${a.title}"!`);
          draw();
          return;
        }

        const eqBtn = e.target.closest('[data-equip-title]');
        if (eqBtn) {
          const cur = window.__CAMTU__.getState();
          const nx = loadExp(cur);
          nx.activeTitle = eqBtn.dataset.equipTitle;
          saveExp(cur, nx);
          window.__CAMTU__.toast(`Đã đeo danh hiệu [${nx.activeTitle}]!`);
          draw();
        }
      };
    };
    draw();
  });
}

// --- Delegated Click Router for Left Sidebar Expansion Buttons ---
document.addEventListener('click', (e) => {
  const btn = e.target?.closest?.('[data-camtu-exp]');
  if (!btn) return;
  e.preventDefault();
  e.stopPropagation();
  const kind = btn.dataset.camtuExp;
  if (kind === 'cases') openCasesModal();
  else if (kind === 'vault') openVaultModal();
  else if (kind === 'poetry') openPoetryModal();
  else if (kind === 'saga') openSagaModal();
});

// Hook into monthly renders to fire passive relic perks & active title badge
window.addEventListener('camtu:render', (ev) => {
  const state = ev?.detail?.state || window.__CAMTU__?.getState?.();
  if (!state?.p) return;
  runMonthlyExpansionTick(state);

  // Show equipped expansion title badge inside hero badge if present
  const exp = loadExp(state);
  const badge = document.querySelector('#app .ct-hero-badge');
  if (badge && exp.activeTitle) {
    let tag = badge.querySelector('.ct-active-title');
    if (!tag) {
      tag = document.createElement('em');
      tag.className = 'ct-active-title';
      badge.appendChild(tag);
    }
    tag.textContent = `✦ ${exp.activeTitle}`;
  }
});

// ============================================================================
// V5.0 FULL-SCREEN CG VISUAL NOVEL ENGINE (16 CHƯƠNG + 3 TUYẾN ĐỊNH MỆNH),
// ĐIỆP BÁO ĐƯỜNG (6 MẬT THÁM NỘI VIỆN) & NGỰ CẢNH DU NGOẠN (6 DANH THẮNG)
// ============================================================================

export const CHAPTER_MEDIA = [
  { bg: 'assets/v121/kim-lan-courtyard.webp', npc: 'assets/inner-court/eunuch-2.webp', speaker: 'Lão Ma Ma Nội Đình' },
  { bg: 'assets/inner-court/courtyard.webp', npc: 'assets/npcs/physician.webp', speaker: 'Thái Y Cố Thanh Vân' },
  { bg: 'assets/v32/festival-plaza-v32.webp', npc: 'assets/npcs/emperor.webp', speaker: 'Hoàng Đế' },
  { bg: 'assets/v91/date-garden.webp', npc: 'assets/npcs/chancellor.webp', speaker: 'Thừa Tướng' },
  { bg: 'assets/overhaul/autumn.jpg', npc: 'assets/npcs/prince.webp', speaker: 'Thân Vương' },
  { bg: 'assets/overhaul/winter.jpg', npc: 'assets/npcs/general.webp', speaker: 'Đại Tướng Quân' },
  { bg: 'assets/v35/consort-hall.webp', npc: 'assets/npcs/emperor.webp', speaker: 'Hoàng Đế' },
  { bg: 'assets/v58/imperial-bedchamber.webp', npc: 'assets/npcs/chancellor.webp', speaker: 'Thừa Tướng' },
  { bg: 'assets/v121/kim-lan-temple.webp', npc: 'assets/npcs/prince.webp', speaker: 'Thân Vương' },
  { bg: 'assets/v35/empress-hall.webp', npc: 'assets/npcs/general.webp', speaker: 'Đại Tướng Quân' },
  { bg: 'assets/v58/crimson-dragon-phoenix.webp', npc: 'assets/npcs/emperor.webp', speaker: 'Hoàng Đế' },
  { bg: 'assets/v35/empress-hall.webp', npc: 'assets/npcs/emperor.webp', speaker: 'Hoàng Đế' }
];

// 4 Bonus Destiny-Arc Chapters (Chapters 13–16)
export const EXTRA_CHAPTERS = [
  {
    id: 'ch-13', num: 13, title: 'Chương XIII · Tuyết Rơi Chùa Kim Lan', req: { months: 14 },
    bg: 'assets/v121/kim-lan-temple.webp', npc: 'assets/npcs/prince.webp', speaker: 'Thân Vương',
    beats: [
      'Ngoài thềm chùa Kim Lan, tiếng chuông chiều hòa cùng gió lạnh. Một bóng áo trắng đứng dưới gốc bồ đề nhìn xuống kinh thành phủ sương.',
      '"Chốn cung sâu như bàn cờ không có nước đi lại. Nếu có một ngày gió đổi chiều, nàng sẽ giữ ngai vàng hay giữ lấy tự do?"'
    ],
    choices: [
      { label: 'Thề phò tá Minh Quân giữ yên xã tắc (Minh Quân +2)', destiny: 'loyal', reward: { favor: 8, merit: 10, reputation: 8, log: 'Chương XIII: chọn tuyến Minh Quân trước thềm chùa Kim Lan.' } },
      { label: 'Mượn thế Thân Vương để tự nắm quyền bính (Quyền Mưu +2)', destiny: 'power', reward: { intelligence: 8, speech: 6, silver: 120, log: 'Chương XIII: kết liên minh ngầm theo tuyến Quyền Mưu.' } },
      { label: 'Hẹn ước ngày rời khỏi bức tường son (Tiêu Dao +2)', destiny: 'free', reward: { art: 8, envy: -12, health: 12, log: 'Chương XIII: gieo mầm tuyến Tiêu Dao nơi chùa cổ.' } }
    ]
  },
  {
    id: 'ch-14', num: 14, title: 'Chương XIV · Dạ Đàm Hoa Viên', req: { months: 18 },
    bg: 'assets/v91/date-garden.webp', npc: 'assets/npcs/physician.webp', speaker: 'Thái Y',
    beats: [
      'Dưới giàn hoa tử đằng nở rộ trong đêm trăng, vị Thái Y trẻ khẽ đặt xuống bàn đá một quyển dược phổ bìa xanh.',
      '"Ba năm qua trong cung có không ít vị thuốc lạ đi qua cửa sau. Ta chỉ tin một người đủ sáng suốt để giữ cuốn sổ này."'
    ],
    choices: [
      { label: 'Dâng dược phổ lên Ngự tiền diệt sạch mầm độc (Minh Quân +2)', destiny: 'loyal', reward: { merit: 12, favor: 10, silver: 110, log: 'Chương XIV: dâng dược phổ diệt họa ngầm hậu cung.' } },
      { label: 'Giữ lại làm vũ khí khắc chế các phe đối địch (Quyền Mưu +2)', destiny: 'power', reward: { intelligence: 9, reputation: 10, envy: -8, log: 'Chương XIV: nắm trọn dược phổ bí mật trong tay.' } },
      { label: 'Cùng Thái Y nghiên cứu phương thuốc cứu dân ngoài thành (Tiêu Dao +2)', destiny: 'free', reward: { kindness: 8, health: 15, reputation: 8, log: 'Chương XIV: lập thiện duyên cứu người ngoài cung.' } }
    ]
  },
  {
    id: 'ch-15', num: 15, title: 'Chương XV · Đêm Pháo Hoa Quảng Trường', req: { months: 28 },
    bg: 'assets/v32/festival-plaza-v32.webp', npc: 'assets/npcs/emperor.webp', speaker: 'Hoàng Đế',
    beats: [
      'Pháo hoa nở rực trên mặt hồ đêm hội. Giữa tiếng reo hò từ xa, chỉ còn ánh đèn hoa đăng lấp lánh trên mặt nước phẳng lặng.',
      '"Giữa muôn vạn người luôn nói lời vừa tai trẫm, chỉ có nàng dám nhìn thẳng vào sự thật. Ước nguyện lớn nhất của nàng đêm nay là gì?"'
    ],
    choices: [
      { label: 'Nguyện đồng hành giữ vững thịnh thế hoàng triều (Minh Quân +3)', destiny: 'loyal', reward: { favor: 14, reputation: 14, silver: 180, log: 'Chương XV: khắc sâu lời hẹn đồng hành dưới trời pháo hoa.' } },
      { label: 'Xin ban ấn tín giám sát toàn bộ lục cung (Quyền Mưu +3)', destiny: 'power', reward: { merit: 18, speech: 8, reputation: 16, log: 'Chương XV: được trao quyền giám sát lục cung.' } },
      { label: 'Xin một mảnh đất yên bình bên hồ làm nơi dưỡng tâm (Tiêu Dao +3)', destiny: 'free', reward: { beauty: 8, art: 8, envy: -18, silver: 160, log: 'Chương XV: được ban biệt viện thanh tịnh bên hồ.' } }
    ]
  },
  {
    id: 'ch-16', num: 16, title: 'Chương XVI · Khúc Ca Mặc Ngọc Vĩnh Hằng', req: { months: 38 },
    bg: 'assets/v35/empress-hall.webp', npc: 'assets/npcs/general.webp', speaker: 'Đại Tướng Quân',
    beats: [
      'Trước thềm đại điện rực ánh hoàng kim, cờ phượng tung bay giữa gió lớn. Toàn bộ cục diện triều đình và hậu cung đã nằm gọn trong tầm mắt nàng.',
      '"Bất luận nàng bước lên đỉnh cao quyền lực hay mở ra một chương mới cho riêng mình, lịch sử Ngọc Điện từ nay mang dấu ấn của nàng."'
    ],
    choices: [
      { label: 'Đăng đàn định quốc · Minh Quân Chi Đạo (Minh Quân +3)', destiny: 'loyal', reward: { merit: 22, favor: 18, reputation: 22, silver: 350, points: 1, log: 'Chương XVI: khắc tên vào sử vàng theo tuyến Minh Quân!' } },
      { label: 'Chưởng khống lục cung · Mặc Ngọc Độc Tôn (Quyền Mưu +3)', destiny: 'power', reward: { intelligence: 12, speech: 12, reputation: 25, silver: 400, points: 1, log: 'Chương XVI: lên đỉnh quyền mưu Mặc Ngọc Độc Tôn!' } },
      { label: 'Đem tài hoa lập học viện · Tiêu Dao Thiên Hạ (Tiêu Dao +3)', destiny: 'free', reward: { beauty: 12, art: 14, kindness: 12, silver: 350, points: 1, log: 'Chương XVI: lưu truyền danh tiếng Tiêu Dao khắp thiên hạ!' } }
    ]
  }
];

export const ALL_VN_CHAPTERS = [
  ...SAGA_CHAPTERS.map((ch, idx) => {
    const media = CHAPTER_MEDIA[idx] || CHAPTER_MEDIA[0];
    return {
      ...ch,
      bg: media.bg,
      npc: media.npc,
      speaker: media.speaker,
      beats: [
        ch.story,
        `"Mỗi bước đi nơi Ngọc Điện đều khắc thành vận mệnh. Nàng đã sẵn sàng chọn hướng đi cho ${ch.title} chưa?"`
      ],
      choices: ch.choices.map((c, ci) => ({
        ...c,
        destiny: ci === 0 ? 'loyal' : 'power'
      }))
    };
  }),
  ...EXTRA_CHAPTERS
].sort((a, b) => a.req.months - b.req.months);

export const STORY_FLAG_LABELS = {
  flag_jade_oath: 'Lời Thề Mặc Ngọc',
  flag_ally_physician: 'Đồng Minh Thái Y',
  flag_emperor_notice: 'Ngự Tiền Lưu Ý',
  flag_secret_ledger: 'Giữ Mật Sổ Đen',
  flag_ally_prince: 'Ước Hẹn Thân Vương',
  flag_saved_evidence: 'Chứng Cứ Lửa Đêm',
  flag_spared_rival: 'Ân Oán Hóa Giải',
  flag_court_master: 'Chưởng Khống Lục Cung'
};

export const VN_FINALES = [
  {
    id: 'end-loyal', title: 'Kết Cục I · Phượng Lâm Thiên Hạ', path: 'Tuyến Minh Quân',
    bg: 'assets/v35/empress-hall.webp', npc: 'assets/npcs/emperor.webp', speaker: 'Hoàng Đế',
    reqText: 'Hoàn thành ≥ 6 chương & điểm Minh Quân cao nhất',
    check: (st, exp) => exp.chaptersDone.length >= 6 && (exp.destiny?.loyal || 0) >= Math.max(exp.destiny?.power || 0, exp.destiny?.free || 0),
    epilogue: 'Vụ án hỏa hoạn mười năm trước được minh oan trước văn võ bá quan. Nàng khoác phượng bào đứng bên bậc cửu trùng, nửa mảnh trâm mặc ngọc ghép trọn cùng Ngọc Tỷ Mặc Long — mở ra thập niên thái bình thịnh thế lưu danh sử sách.'
  },
  {
    id: 'end-power', title: 'Kết Cục II · Mặc Ngọc Độc Tôn', path: 'Tuyến Quyền Mưu',
    bg: 'assets/v58/crimson-dragon-phoenix.webp', npc: 'assets/npcs/chancellor.webp', speaker: 'Thừa Tướng',
    reqText: 'Hoàn thành ≥ 6 chương & điểm Quyền Mưu cao nhất',
    check: (st, exp) => exp.chaptersDone.length >= 6 && (exp.destiny?.power || 0) > (exp.destiny?.loyal || 0) && (exp.destiny?.power || 0) >= (exp.destiny?.free || 0),
    epilogue: 'Từ cung nữ nhỏ bé năm nào, mạng lưới Điệp Báo và sổ đen triều chính nay đều nằm trọn trong lòng bàn tay nàng. Sau bức rèm gấm điện Thái Hòa, chỉ một ánh mắt của nàng đủ định đoạt thăng trầm cả lục cung.'
  },
  {
    id: 'end-free', title: 'Kết Cục III · Nhất Diệp Tiêu Dao', path: 'Tuyến Tiêu Dao',
    bg: 'assets/v32/festival-plaza-v32.webp', npc: 'assets/npcs/prince.webp', speaker: 'Thân Vương Tiêu Cảnh Hiên',
    reqText: 'Hoàn thành ≥ 6 chương & điểm Tiêu Dao cao nhất',
    check: (st, exp) => exp.chaptersDone.length >= 6 && (exp.destiny?.free || 0) > Math.max(exp.destiny?.loyal || 0, exp.destiny?.power || 0),
    epilogue: 'Đêm hội hoa đăng tan tiệc, nàng trao lại phượng ấn cho người xứng đáng rồi lặng lẽ bước ra khỏi cửa Chu Tước. Con thuyền nhỏ xuôi dòng Giang Nam mang theo tiếng cổ cầm và nụ cười tự do trọn kiếp.'
  },
  {
    id: 'end-chancellor', title: 'Kết Cục IV · Bạch Ngọc Trấn Triều', path: 'Tuyến Công Huân',
    bg: 'assets/v121/kim-lan-temple.webp', npc: 'assets/npcs/general.webp', speaker: 'Đại Tướng Quân',
    reqText: 'Trí tuệ ≥ 60, Uy danh ≥ 50 & Phá ≥ 8 Kỳ Án',
    check: (st, exp) => (st?.p?.stats?.intelligence || 0) >= 60 && (st?.p?.reputation || 0) >= 50 && exp.casesDone.length >= 8,
    epilogue: 'Không cần nương tựa ân sủng hậu cung, nàng dùng trí tuệ và công trạng lập nên tiền lệ nữ quan chấp chính. Bia đá ngoài chùa Kim Lan khắc tên vị nữ thần thám kiệt xuất nhất hoàng triều.'
  },
  {
    id: 'end-secret', title: 'Kết Cục V · Ẩn Khúc Thanh Hoa (Ẩn Kết)', path: 'Kết Cục Bí Mật',
    bg: 'assets/v91/date-garden.webp', npc: 'assets/npcs/physician.webp', speaker: 'Thái Y Cố Thanh Vân',
    reqText: 'Sở hữu ≥ 3 Cổ Vật Trấn Cung, Phá ≥ 10 Kỳ Án & có biến cờ Đồng Minh Thái Y',
    check: (st, exp) => exp.relicsOwned.length >= 3 && exp.casesDone.length >= 10 && (exp.storyFlags || []).includes('flag_ally_physician'),
    epilogue: 'Bằng ba món cổ vật trấn cung ghép thành chìa khóa mật thất dưới hồ Thanh Hoa, nàng cùng Thái Y Cố Thanh Vân giải mã trọn vẹn bí mật tiền triều — rửa sạch oan khuất cho gia tộc và bảo vệ bảo khố ngàn năm.'
  }
];

const CHAPTER_FLAG_REWARDS = {
  'ch-01': ['flag_jade_oath', 'flag_secret_ledger'],
  'ch-02': ['flag_ally_physician', 'flag_saved_evidence'],
  'ch-03': ['flag_emperor_notice', 'flag_spared_rival'],
  'ch-05': ['flag_ally_prince', 'flag_ally_physician'],
  'ch-08': ['flag_court_master', 'flag_secret_ledger'],
  'ch-13': ['flag_emperor_notice', 'flag_ally_prince', 'flag_spared_rival']
};

// Open a single chapter directly in the Full-Screen CG Visual Novel Player with Typewriter & Dynamic Story Flags!
export function openVisualNovelChapter(chapterId) {
  const ch = ALL_VN_CHAPTERS.find((x) => x.id === chapterId) || ALL_VN_CHAPTERS[0];
  const st = window.__CAMTU__?.getState?.();
  if (!st?.p || !ch) return;

  document.querySelector('.ct-vn-backdrop')?.remove();
  const backdrop = document.createElement('div');
  backdrop.className = 'ct-photo-backdrop ct-vn-backdrop';
  document.body.appendChild(backdrop);

  const curExp = loadExp(st);
  const flags = curExp.storyFlags || [];

  // Build dynamic multi-beat script that reacts to earlier Story Flags!
  const dynamicBeats = [...ch.beats];
  if (ch.num >= 3 && flags.includes('flag_ally_physician')) {
    dynamicBeats.splice(1, 0, '[Nhánh Biến Cờ · Đồng Minh Thái Y] Thái Y Cố Thanh Vân ghé qua khẽ đặt viên giải độc vào tay áo nàng: "Ta nhận ra hoa văn trên mảnh trâm mặc ngọc của nàng — kẻ đứng sau trận lửa mười năm trước vẫn đang ở ngay trong cung."');
  } else if (ch.num >= 4 && flags.includes('flag_secret_ledger')) {
    dynamicBeats.splice(1, 0, '[Nhánh Biến Cờ · Giữ Mật Sổ Đen] Nàng mở cuốn mật sổ từng ghi chép kín đáo — từng cái tên trong vụ chi ngân lượng đêm hỏa hoạn mười năm trước bỗng khớp nhau đến rợn người.');
  } else if (ch.num >= 6 && flags.includes('flag_ally_prince')) {
    dynamicBeats.splice(1, 0, '[Nhánh Biến Cờ · Ước Hẹn Thân Vương] Một bức mật tín mang dấu ấn Thân Vương Tiêu Cảnh Hiên được đưa tới: "Đêm nay cửa Tây đổi ca gác, nàng hãy cẩn trọng nước cờ từ Trung Cung."');
  }

  let beatIdx = 0;
  let typeTimer = null;
  let typingFullText = '';
  let isTyping = false;

  const stopTyping = (pEl) => {
    if (typeTimer) { clearInterval(typeTimer); typeTimer = null; }
    isTyping = false;
    if (pEl && typingFullText) pEl.textContent = typingFullText;
  };

  const render = () => {
    const curSt = window.__CAMTU__.getState();
    const exp = loadExp(curSt);
    const done = exp.chaptersDone.includes(ch.id);
    const isLastBeat = beatIdx >= dynamicBeats.length - 1;
    const actNum = ch.num <= 4 ? 'Hồi I · Bóng Mờ Cửa Ngọc' : ch.num <= 8 ? 'Hồi II · Mật Thư Sáp Đỏ' : ch.num <= 12 ? 'Hồi III · Sóng Ngầm Lục Cung' : 'Hồi IV · Đế Triều Hoa Chương';

    backdrop.innerHTML = `
      <div class="vn-cg-modal" role="dialog" aria-label="${ch.title}">
        <img class="vn-cg-bg" src="${ch.bg}" alt="" decoding="async">
        <div class="vn-cg-vignette"></div>
        <div class="vn-cg-npc-frame"><img src="${ch.npc}" alt="${ch.speaker}" decoding="async"></div>
        <div class="vn-cg-top">
          <span class="vn-cg-chapter-tag">${actNum} · ${ch.title} (${beatIdx + 1}/${dynamicBeats.length})</span>
          <button type="button" class="ct-photo-close" aria-label="Đóng">✕</button>
        </div>
        <div class="vn-cg-dialogue">
          <span class="vn-cg-speaker">${beatIdx === 0 ? 'Lời Dẫn · Mặc Ngọc Cung Ký' : ch.speaker}</span>
          <p class="vn-cg-text" data-vn-typewriter></p>
          <div class="vn-cg-actions">
            ${
              !isLastBeat
                ? `<button type="button" class="vn-cg-choice-btn" data-vn-next>Tiếp tục câu chuyện ▸</button>`
                : done
                  ? `<button type="button" class="vn-cg-choice-btn" data-vn-close>✓ Đã hoàn thành chương · Trở về</button>`
                  : ch.choices
                      .map(
                        (c, i) => `<button type="button" class="vn-cg-choice-btn" data-vn-choose="${i}">
                          ${c.label}
                          <small>${fmtDelta(c.reward)}</small>
                        </button>`
                      )
                      .join('')
            }
          </div>
        </div>
      </div>
    `;

    // Smooth typewriter reveal (click dialogue box to finish instantly)
    const pEl = backdrop.querySelector('[data-vn-typewriter]');
    typingFullText = dynamicBeats[beatIdx] || '';
    if (pEl) {
      let pos = 0;
      isTyping = true;
      pEl.textContent = '';
      if (typeTimer) clearInterval(typeTimer);
      typeTimer = setInterval(() => {
        pos += 3;
        if (pos >= typingFullText.length) {
          stopTyping(pEl);
        } else {
          pEl.textContent = typingFullText.slice(0, pos);
        }
      }, 18);
    }
  };

  backdrop.onclick = (e) => {
    const pEl = backdrop.querySelector('[data-vn-typewriter]');
    if (e.target === backdrop || e.target.closest('.ct-photo-close') || e.target.closest('[data-vn-close]')) {
      stopTyping(pEl);
      backdrop.remove();
      return;
    }
    if (isTyping && e.target.closest('.vn-cg-dialogue') && !e.target.closest('[data-vn-choose]')) {
      stopTyping(pEl);
      return;
    }
    if (e.target.closest('[data-vn-next]')) {
      stopTyping(pEl);
      beatIdx++;
      render();
      return;
    }
    const pick = e.target.closest('[data-vn-choose]');
    if (pick) {
      stopTyping(pEl);
      const choiceIdx = Number(pick.dataset.vnChoose);
      const choice = ch.choices[choiceIdx];
      const curSt = window.__CAMTU__.getState();
      const nx = loadExp(curSt);
      if (!nx.chaptersDone.includes(ch.id)) nx.chaptersDone.push(ch.id);
      if (choice.destiny) {
        nx.destiny = nx.destiny || { loyal: 0, power: 0, free: 0 };
        nx.destiny[choice.destiny] = (nx.destiny[choice.destiny] || 0) + (ch.num >= 15 ? 3 : 2);
      }
      const flagPool = CHAPTER_FLAG_REWARDS[ch.id];
      const grantedFlag = flagPool?.[choiceIdx] || flagPool?.[0];
      if (grantedFlag) {
        nx.storyFlags = nx.storyFlags || [];
        if (!nx.storyFlags.includes(grantedFlag)) nx.storyFlags.push(grantedFlag);
      }
      saveExp(curSt, nx);
      const res = window.__CAMTU__.applyDelta(choice.reward);
      if (res?.error) { window.__CAMTU__.toast(res.error); return; }
      window.__CAMTU__.toast(`Hoàn thành ${ch.title}${grantedFlag ? ` · Mở khóa [${STORY_FLAG_LABELS[grantedFlag]}]` : ''}!`);
      backdrop.remove();
    }
  };

  render();
}

export function openFinaleModal(finaleId) {
  const f = VN_FINALES.find((x) => x.id === finaleId);
  if (!f) return;
  document.querySelector('.ct-vn-backdrop')?.remove();
  const bd = document.createElement('div');
  bd.className = 'ct-photo-backdrop ct-vn-backdrop';
  bd.innerHTML = `
    <div class="vn-cg-modal" role="dialog" aria-label="${f.title}">
      <img class="vn-cg-bg" src="${f.bg}" alt="" decoding="async">
      <div class="vn-cg-vignette"></div>
      <div class="vn-cg-npc-frame"><img src="${f.npc}" alt="${f.speaker}" decoding="async"></div>
      <div class="vn-cg-top">
        <span class="vn-cg-chapter-tag">${f.path} · ${f.title}</span>
        <button type="button" class="ct-photo-close" aria-label="Đóng">✕</button>
      </div>
      <div class="vn-cg-dialogue">
        <span class="vn-cg-speaker">Hồi Kết · ${f.speaker}</span>
        <p class="vn-cg-text">${f.epilogue}</p>
        <div class="vn-cg-actions">
          <button type="button" class="vn-cg-choice-btn" data-vn-close>Khép Lại Họa Quyển ✦</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(bd);
  bd.onclick = (e) => {
    if (e.target === bd || e.target.closest('.ct-photo-close') || e.target.closest('[data-vn-close]')) bd.remove();
  };
}

// Background Image Preloader (zero grey decode flicker when opening any modal!)
function preloadExpansionAssets() {
  const srcs = new Set([
    ...ELIXIRS.map((x) => x.img),
    ...RELICS.map((x) => x.img),
    ...SPY_AGENTS.map((x) => x.img),
    ...SCENIC_TOURS.map((x) => x.bg),
    ...CHAPTER_MEDIA.map((x) => x.bg),
    ...CHAPTER_MEDIA.map((x) => x.npc)
  ]);
  const list = [...srcs];
  let idx = 0;
  const pump = () => {
    for (let k = 0; k < 4 && idx < list.length; k++, idx++) {
      const img = new Image();
      img.decoding = 'async';
      img.src = list[idx];
    }
    if (idx < list.length) setTimeout(pump, 180);
  };
  setTimeout(pump, 600);
}
// (preloadExpansionAssets called at end of module after SPY_AGENTS & SCENIC_TOURS)

// --- 6. ĐIỆP BÁO ĐƯỜNG (6 MẬT THÁM NỘI VIỆN & ĐIỆP VỤ 3 THÁNG) ---
export const SPY_AGENTS = [
  { id: 'spy-01', img: 'assets/inner-court/eunuch-0.webp', name: 'Tiểu Lục Tử', post: 'Ngự Thiện Phòng', hireCost: 110, opName: 'Nghe ngóng tiệc ngự', opReward: { silver: 140, intelligence: 4 }, desc: 'Mỗi điệp vụ 3 tháng thu +140 bạc & +4 Trí tuệ.' },
  { id: 'spy-02', img: 'assets/inner-court/eunuch-1.webp', name: 'Hoàng Công Công', post: 'Nội Vụ Phủ', hireCost: 140, opName: 'Kiểm soát sổ chi tiêu', opReward: { silver: 190, merit: 5 }, desc: 'Mỗi điệp vụ 3 tháng thu +190 bạc & +5 Công trạng.' },
  { id: 'spy-03', img: 'assets/inner-court/eunuch-2.webp', name: 'Lâm Ma Ma', post: 'Thượng Phục Cục', hireCost: 130, opName: 'Lan truyền danh tiếng', opReward: { beauty: 4, reputation: 7, envy: -10 }, desc: 'Mỗi điệp vụ 3 tháng: Dung mạo +4 · Uy danh +7 · Đố kỵ -10.' },
  { id: 'spy-04', img: 'assets/inner-court/eunuch-3.webp', name: 'Trần Thị Vệ', post: 'Cấm Vệ Quân', hireCost: 160, opName: 'Chặn đứng ám hại', opReward: { envy: -16, health: 12, reputation: 6 }, desc: 'Mỗi điệp vụ 3 tháng: Đố kỵ -16 · Sức khỏe +12 · Uy danh +6.' },
  { id: 'spy-05', img: 'assets/inner-court/eunuch-4.webp', name: 'Thẩm Thư Lại', post: 'Tàng Thư Các', hireCost: 150, opName: 'Sao chép mật sử', opReward: { intelligence: 7, art: 5, silver: 110 }, desc: 'Mỗi điệp vụ 3 tháng: Trí tuệ +7 · Tài nghệ +5 · +110 bạc.' },
  { id: 'spy-06', img: 'assets/inner-court/eunuch-5.webp', name: 'Ngụy Y Đồng', post: 'Thái Y Viện', hireCost: 150, opName: 'Bào chế dược thiện', opReward: { health: 22, favor: 6, silver: 90 }, desc: 'Mỗi điệp vụ 3 tháng: Sức khỏe +22 · Ân điển +6 · +90 bạc.' }
];

export function openSpiesModal() {
  const st = window.__CAMTU__?.getState?.();
  if (!st?.p?.alive || st.intro) {
    window.__CAMTU__?.toast('Hãy nhập cung trước khi lập Điệp Báo Đường.');
    return;
  }
  openExpModal('ĐIỆP BÁO ĐƯỜNG · MẠNG LƯỚI MẬT THÁM HẬU CUNG', 'Chiêu mộ tối đa 6 mật thám nội viện & cử đi điệp vụ 3 tháng tự động báo công', (body) => {
    const draw = () => {
      const cur = window.__CAMTU__.getState();
      const exp = loadExp(cur);
      const m = cur.p.months || 0;
      body.innerHTML = `
        <div class="ct-exp-topbar">
          <span class="ct-exp-tag">Mật thám dưới trướng: ${exp.spiesHired.length}/6</span>
          <span class="ct-exp-progress">Đang làm điệp vụ: <b>${exp.spyOps.length}</b> · Ngân lượng: <b>${cur.p.silver} bạc</b></span>
        </div>
        <div class="ct-exp-grid">
          ${SPY_AGENTS.map((a) => {
            const hired = exp.spiesHired.includes(a.id);
            const activeOp = exp.spyOps.find((o) => o.spyId === a.id);
            const left = activeOp ? Math.max(1, activeOp.doneMonth - m) : 0;
            return `<article class="ct-exp-card ${hired ? 'done' : ''}">
              <img class="ct-exp-thumb contain" src="${a.img}" alt="${a.name}" decoding="async">
              <div class="ct-exp-card-head">
                <span class="ct-exp-tag">${a.post}</span>
                <b>${hired ? (activeOp ? `Còn ${left} tháng` : 'Sẵn sàng') : a.hireCost + ' bạc'}</b>
              </div>
              <h4>${a.name}</h4>
              <p>${a.desc}</p>
              ${
                !hired
                  ? `<button type="button" class="primary full" data-hire-spy="${a.id}">Chiêu mộ · ${a.hireCost} bạc</button>`
                  : activeOp
                    ? `<button type="button" class="subtle full" disabled>Đang thực hiện: ${a.opName}…</button>`
                    : `<button type="button" class="primary full" data-dispatch-spy="${a.id}">Cử đi: ${a.opName} (3 tháng)</button>`
              }
            </article>`;
          }).join('')}
        </div>
      `;
      body.onclick = (e) => {
        const hire = e.target.closest('[data-hire-spy]');
        if (hire) {
          const ag = SPY_AGENTS.find((x) => x.id === hire.dataset.hireSpy);
          const curSt = window.__CAMTU__.getState();
          const res = window.__CAMTU__.applyDelta({ silver: -ag.hireCost, log: `Chiêu mộ mật thám ${ag.name} (${ag.post}) vào Điệp Báo Đường (-${ag.hireCost} bạc).` });
          if (res?.error) { window.__CAMTU__.toast(res.error); return; }
          const nx = loadExp(curSt);
          if (!nx.spiesHired.includes(ag.id)) nx.spiesHired.push(ag.id);
          saveExp(curSt, nx);
          window.__CAMTU__.toast(`Đã thu phục ${ag.name}!`);
          draw();
          return;
        }
        const disp = e.target.closest('[data-dispatch-spy]');
        if (disp) {
          const ag = SPY_AGENTS.find((x) => x.id === disp.dataset.dispatchSpy);
          const curSt = window.__CAMTU__.getState();
          const nx = loadExp(curSt);
          nx.spyOps.push({ spyId: ag.id, spyName: ag.name, doneMonth: (curSt.p.months || 0) + 3, reward: ag.opReward });
          saveExp(curSt, nx);
          window.__CAMTU__.applyDelta({ log: `Cử ${ag.name} thực hiện điệp vụ "${ag.opName}" (hoàn tất sau 3 tháng).` });
          window.__CAMTU__.toast(`${ag.name} đã lên đường làm điệp vụ 3 tháng!`);
          draw();
        }
      };
    };
    draw();
  });
}

// --- 7. NGỰ CẢNH DU NGOẠN (6 DANH THẮNG HOÀNG CUNG CÓ ẢNH CG) ---
export const SCENIC_TOURS = [
  { id: 'tour-01', name: 'Quảng Trường Pháo Hoa', bg: 'assets/v32/festival-plaza-v32.webp', npc: 'assets/npcs/emperor.webp', speaker: 'Hoàng Đế', story: 'Đêm hội hoa đăng ven hồ, ngàn ánh pháo hoa soi bóng xuống mặt nước lấp lánh như dải ngân hà.', choices: [{ label: 'Cầu nguyện cho bản thân và triều đình (+40 bạc · Ân điển +4)', reward: { silver: 40, favor: 4, log: 'Du ngoạn Quảng Trường Pháo Hoa: ngắm đèn hoa đăng (+40 bạc · Ân điển +4).' } }, { label: 'Ghi chép cảnh đẹp thành bài từ (+5 Tài nghệ · Đố kỵ -5)', reward: { art: 5, envy: -5, log: 'Du ngoạn Quảng Trường Pháo Hoa: đề thơ vịnh cảnh (Tài nghệ +5 · Đố kỵ -5).' } }] },
  { id: 'tour-02', name: 'Chùa Kim Lan Cổ Tự', bg: 'assets/v121/kim-lan-temple.webp', npc: 'assets/npcs/prince.webp', speaker: 'Thân Vương', story: 'Khói hương trầm bảng lảng giữa rừng trúc xanh, tiếng chuông chùa ngân vang xua tan mọi phiền muộn chốn hậu cung.', choices: [{ label: 'Thắp hương tĩnh tâm (Sức khỏe +14 · Đố kỵ -10)', reward: { health: 14, envy: -10, log: 'Du ngoạn Chùa Kim Lan: lễ Phật tĩnh tâm (Sức khỏe +14 · Đố kỵ -10).' } }, { label: 'Đàm đạo kinh sử cùng khách lạ (+5 Trí tuệ · +4 Hoạt ngôn)', reward: { intelligence: 5, speech: 4, log: 'Du ngoạn Chùa Kim Lan: đàm đạo sâu sắc (Trí tuệ +5 · Hoạt ngôn +4).' } }] },
  { id: 'tour-03', name: 'Hoa Viên Đêm Trăng', bg: 'assets/v91/date-garden.webp', npc: 'assets/npcs/physician.webp', speaker: 'Thái Y', story: 'Ánh trăng bàng bạc phủ xuống giàn hoa đêm, hương ngọc lan thoảng nhẹ trong làn gió mát.', choices: [{ label: 'Hái thảo dược quý cùng Thái Y (Sức khỏe +12 · +55 bạc)', reward: { health: 12, silver: 55, log: 'Du ngoạn Hoa Viên Đêm Trăng: thu hái dược liệu (+55 bạc · Sức khỏe +12).' } }, { label: 'Ngắm trăng dưỡng nhan (+5 Dung mạo · Đố kỵ -6)', reward: { beauty: 5, envy: -6, log: 'Du ngoạn Hoa Viên Đêm Trăng: thư thái tâm thần (Dung mạo +5 · Đố kỵ -6).' } }] },
  { id: 'tour-04', name: 'Điện Phượng Nghi', bg: 'assets/v35/empress-hall.webp', npc: 'assets/npcs/chancellor.webp', speaker: 'Thừa Tướng', story: 'Đại điện nguy nga lát đá bạch ngọc, hàng cột son chạm rồng phượng uy nghiêm in bóng dưới nắng chiều.', choices: [{ label: 'Quan sát lễ nghi triều đình (+6 Công trạng · +5 Uy danh)', reward: { merit: 6, reputation: 5, log: 'Du ngoạn Điện Phượng Nghi: lĩnh hội điển lễ (Công trạng +6 · Uy danh +5).' } }, { label: 'Đối đáp triều chính cùng đại thần (+6 Hoạt ngôn · +4 Trí tuệ)', reward: { speech: 6, intelligence: 4, log: 'Du ngoạn Điện Phượng Nghi: đàm luận sắc sảo (Hoạt ngôn +6 · Trí tuệ +4).' } }] },
  { id: 'tour-05', name: 'Sân Kim Lan Chạng Vạng', bg: 'assets/v121/kim-lan-courtyard.webp', npc: 'assets/npcs/general.webp', speaker: 'Đại Tướng Quân', story: 'Hoàng hôn nhuộm đỏ mái ngói cong, từng cánh hoa rơi nhẹ trên sân gạch cổ tĩnh lặng.', choices: [{ label: 'Nghe kể chiến sự biên ải (+6 Uy danh · +4 Trí tuệ)', reward: { reputation: 6, intelligence: 4, log: 'Du ngoạn Sân Kim Lan: mở mang tầm nhìn biên cương (Uy danh +6 · Trí tuệ +4).' } }, { label: 'Luyện dáng đi & lễ nghi dưới nắng chiều (+5 Dung mạo · +4 Tài nghệ)', reward: { beauty: 5, art: 4, log: 'Du ngoạn Sân Kim Lan: rèn phong thái đoan trang (Dung mạo +5 · Tài nghệ +4).' } }] },
  { id: 'tour-06', name: 'Lãnh Cung Cổ Tự', bg: 'assets/cold-palace-v28.webp', npc: 'assets/inner-court/eunuch-4.webp', speaker: 'Lão Thủ Khố', story: 'Bức tường rêu phong giữ bao bí mật tiền triều — nơi người khôn ngoan tìm thấy bài học sinh tồn và bảo vật thất lạc.', choices: [{ label: 'Tìm trong rương cổ bỏ quên (+110 bạc · +3 Trí tuệ)', reward: { silver: 110, intelligence: 3, log: 'Du ngoạn Lãnh Cung Cổ Tự: tìm thấy ngân lượng thất lạc (+110 bạc · Trí tuệ +3).' } }, { label: 'Đọc bia đá tiền triều răn mình (+6 Công trạng · Đố kỵ -8)', reward: { merit: 6, envy: -8, log: 'Du ngoạn Lãnh Cung Cổ Tự: chiêm nghiệm bài học lịch sử (Công trạng +6 · Đố kỵ -8).' } }] }
];

export function openTourModal() {
  const st = window.__CAMTU__?.getState?.();
  if (!st?.p?.alive || st.intro) {
    window.__CAMTU__?.toast('Hãy nhập cung trước khi đi Du Ngoạn Ngự Cảnh.');
    return;
  }
  openExpModal('NGỰ CẢNH DU NGOẠN · 6 DANH THẮNG HOÀNG CUNG', 'Chọn danh thắng (1 Thể lực/chuyến) để thưởng cảnh CG & gặp kỳ ngộ', (body, closeList) => {
    const cur = window.__CAMTU__.getState();
    body.innerHTML = `
      <div class="ct-exp-topbar">
        <span class="ct-exp-tag">6 Danh thắng cung đình</span>
        <span class="ct-exp-progress">Thể lực hiện có: <b>${cur.p.actions}/5</b></span>
      </div>
      <div class="ct-exp-grid">
        ${SCENIC_TOURS.map(
          (t) => `<article class="ct-exp-card">
            <img class="ct-exp-thumb" src="${t.bg}" alt="${t.name}" decoding="async">
            <h4>${t.name}</h4>
            <p>${t.story.slice(0, 80)}…</p>
            <button type="button" class="primary full" data-go-tour="${t.id}">Du ngoạn · 1 TL</button>
          </article>`
        ).join('')}
      </div>
    `;
    body.onclick = (e) => {
      const btn = e.target.closest('[data-go-tour]');
      if (!btn) return;
      const curSt = window.__CAMTU__.getState();
      if ((curSt.p.actions || 0) < 1) { window.__CAMTU__.toast('Đã hết thể lực trong tháng!'); return; }
      const tour = SCENIC_TOURS.find((x) => x.id === btn.dataset.goTour);
      if (!tour) return;
      closeList();
      // Launch Full-Screen Visual Novel CG Encounter for the tour!
      const bd = document.createElement('div');
      bd.className = 'ct-photo-backdrop ct-vn-backdrop';
      bd.innerHTML = `
        <div class="vn-cg-modal" role="dialog" aria-label="${tour.name}">
          <img class="vn-cg-bg" src="${tour.bg}" alt="" decoding="async">
          <div class="vn-cg-vignette"></div>
          <div class="vn-cg-npc-frame"><img src="${tour.npc}" alt="${tour.speaker}" decoding="async"></div>
          <div class="vn-cg-top">
            <span class="vn-cg-chapter-tag">Ngự Cảnh Du Ngoạn · ${tour.name}</span>
            <button type="button" class="ct-photo-close" aria-label="Đóng">✕</button>
          </div>
          <div class="vn-cg-dialogue">
            <span class="vn-cg-speaker">${tour.speaker}</span>
            <p class="vn-cg-text">${tour.story}</p>
            <div class="vn-cg-actions">
              ${tour.choices
                .map((c, i) => `<button type="button" class="vn-cg-choice-btn" data-tour-pick="${i}">${c.label}</button>`)
                .join('')}
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(bd);
      bd.onclick = (ev) => {
        if (ev.target === bd || ev.target.closest('.ct-photo-close')) { bd.remove(); return; }
        const pick = ev.target.closest('[data-tour-pick]');
        if (!pick) return;
        const c = tour.choices[Number(pick.dataset.tourPick)];
        const res = window.__CAMTU__.applyDelta({ ...c.reward, actions: -1 });
        if (res?.error) { window.__CAMTU__.toast(res.error); return; }
        window.__CAMTU__.toast(`Hoàn tất du ngoạn ${tour.name}!`);
        bd.remove();
      };
    };
  });
}

export function openGrandHubModal() {
  const st = window.__CAMTU__?.getState?.();
  if (!st?.p || st.intro) {
    window.__CAMTU__?.toast('Hãy nhận thân phận nhập cung trước khi mở Mặc Ngọc Đại Điển.');
    return;
  }
  const exp = loadExp(st);
  const portals = [
    { id: 'saga', img: 'assets/v35/empress-hall.webp', badge: `${exp.chaptersDone.length}/${ALL_VN_CHAPTERS.length} Chương`, title: 'Mật Ký Họa Quyển & 24 Thành Tựu', desc: '16 chương Visual Novel có ảnh CG, chân dung NPC đối thoại & 3 Tuyến Định Mệnh.' },
    { id: 'cases', img: 'assets/v121/kim-lan-courtyard.webp', badge: `${exp.casesDone.length}/20 Án`, title: 'Mật Vụ Cấm Thành', desc: '20 kỳ án hậu cung đa nhánh kiểm tra chỉ số Trí tuệ, Hoạt ngôn, Tài nghệ & thưởng lớn.' },
    { id: 'vault', img: 'assets/v35/phoenix-seal.webp', badge: `${exp.relicsOwned.length}/8 Cổ vật`, title: 'Tàng Bảo Các', desc: '8 Linh dược dùng ngay & 8 Cổ vật Trấn cung tự gia trì chỉ số mỗi đầu tháng.' },
    { id: 'spies', img: 'assets/inner-court/eunuch-1.webp', badge: `${exp.spiesHired.length}/6 Mật thám`, title: 'Điệp Báo Đường', desc: 'Chiêu mộ mật thám nội viện & cử đi điệp vụ 3 tháng tự động báo công.' },
    { id: 'tour', img: 'assets/v32/festival-plaza-v32.webp', badge: '6 Danh thắng', title: 'Ngự Cảnh Du Ngoạn', desc: 'Thưởng cảnh CG cung đình & gặp kỳ ngộ cùng Hoàng Đế, Thân Vương, Thái Y.' },
    { id: 'poetry', img: 'assets/v91/date-garden.webp', badge: `${exp.poetryWins} Thắng`, title: 'Đấu Trí Phi Hoa Lệnh', desc: 'Mini-game 24 câu đối thơ & mật đố cổ phong 3 hiệp có quyền trợ giúp.' }
  ];
  openExpModal('MẶC NGỌC ĐẠI ĐIỂN · TRUNG TÂM MỞ RỘNG', 'Toàn bộ 6 hệ thống cốt truyện & tính năng độc quyền chạy 100% offline', (body, close) => {
    body.innerHTML = `<div class="ct-exp-grid">${portals.map(
      (p) => `<article class="ct-exp-card">
        <img class="ct-exp-thumb" src="${p.img}" alt="${p.title}" decoding="async">
        <div class="ct-exp-card-head"><span class="ct-exp-tag">${p.badge}</span></div>
        <h4>${p.title}</h4>
        <p>${p.desc}</p>
        <button type="button" class="primary full" data-hub-go="${p.id}">Mở ngay →</button>
      </article>`
    ).join('')}</div>`;
    body.onclick = (e) => {
      const btn = e.target.closest('[data-hub-go]');
      if (!btn) return;
      const target = btn.dataset.hubGo;
      close();
      if (target === 'saga') openSagaModal();
      else if (target === 'cases') openCasesModal();
      else if (target === 'vault') openVaultModal();
      else if (target === 'spies') openSpiesModal();
      else if (target === 'tour') openTourModal();
      else if (target === 'poetry') openPoetryModal();
    };
  });
}

// Route new dock buttons (`hub`, `spies`, `tour`)
document.addEventListener('click', (e) => {
  const btn = e.target?.closest?.('[data-camtu-exp]');
  if (!btn) return;
  const kind = btn.dataset.camtuExp;
  if (kind === 'hub') { e.preventDefault(); e.stopPropagation(); openGrandHubModal(); }
  else if (kind === 'spies') { e.preventDefault(); e.stopPropagation(); openSpiesModal(); }
  else if (kind === 'tour') { e.preventDefault(); e.stopPropagation(); openTourModal(); }
});

// Expose clean API for overhaul-ui.mjs Cốt Truyện drawer tab
window.__CAMTU_EXP__ = {
  loadExp,
  ALL_VN_CHAPTERS,
  STORY_FLAG_LABELS,
  VN_FINALES,
  openVisualNovelChapter,
  openFinaleModal,
  openCasesModal,
  openVaultModal,
  openSpiesModal,
  openTourModal,
  openPoetryModal,
  openSagaModal
};

preloadExpansionAssets();
