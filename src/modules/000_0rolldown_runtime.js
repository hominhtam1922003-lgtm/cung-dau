var e = Object.defineProperty, t = (t, n) => {
	let r = {};
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n || e(r, Symbol.toStringTag, { value: "Module" }), r;
}, n = (e, t = {}) => ({
	text: e,
	effects: t
}), r = (e, t, r = {}) => ({
	label: e,
	stat: null,
	dc: 0,
	success: n(t, r)
}), i = (e, t, n, r, i) => ({
	label: e,
	stat: t,
	dc: n,
	success: r,
	failure: i
}), a = (e, t) => ({
	...t,
	familyNews: e
}), o = (e, t, n, r, i = 6) => ({
	id: "empress-" + e,
	title: t,
	text: n,
	choices: r,
	where: "empress",
	group: "empress",
	cooldown: i
}), s = [
	o("accounts", "Sổ sách lục cung", "Nữ quan dâng sổ chi tiêu tháng này, chờ Hoàng hậu quyết định khoản nào nên chỉnh lại.", [i("Đối chiếu các khoản chi", "intelligence", 42, n("Nàng tìm ra khoản chi trùng và chỉnh lại lệ cấp phát. Nội đình tiết kiệm được một khoản bạc.", {
		silver: 20,
		merit: 4,
		intelligence: 1
	}), n("Một số mục cần kiểm tra thêm. Nàng giao nữ quan bổ sung chứng từ rồi mới phê chuẩn.", { intelligence: 1 })), r("Giao nữ quan rà soát, ngày mai trình lại", "Sổ sách được kiểm tra theo từng viện. Nàng dành thời gian nghỉ ngơi.", { health: 3 })]),
	o("greetings", "Thỉnh an tại trung cung", "Các phi tần đến thỉnh an. Mỗi người đều chờ nghe lời dặn của chủ nhân trung cung.", [i("Ân cần hỏi việc từng viện", "speech", 40, n("Lời hỏi han vừa đủ gần gũi, vừa giữ phép tắc. Buổi thỉnh an diễn ra hòa thuận.", {
		reputation: 4,
		speech: 1,
		envy: -3
	}), n("Có người còn dè dặt. Nàng cho buổi thỉnh an kết thúc đúng giờ.", { speech: 1 })), r("Dặn mọi người giữ hòa khí", "Nàng nhắc các viện làm tròn bổn phận, không để chuyện nhỏ thành hiềm khích.", { envy: -2 })]),
	o("garden", "Hoa nở trong ngự uyển", "Người coi vườn báo khóm hoa trước đình vừa nở. Nàng có một buổi chiều rảnh sau khi xử lý việc nội đình.", [r("Dạo vườn thư giãn", "Gió nhẹ đưa hương hoa qua lối đá. Nàng trở về với tinh thần thư thái.", { health: 5 }), i("Vẽ lại nhành hoa", "art", 38, n("Bức tiểu họa giữ được vẻ thanh nhã của nhành hoa đầu mùa.", {
		art: 2,
		reputation: 2
	}), n("Nét vẽ chưa thật vừa ý, nhưng buổi luyện bút giúp nàng tiến bộ.", { art: 1 }))]),
	o("ritual", "Chuẩn bị đại lễ", "Lễ quan và nữ quan trình nghi thức cho ngày tế lễ sắp tới. Việc sắp đặt nội đình chờ nàng định đoạt.", [i("Duyệt nghi thức từng bước", "intelligence", 45, n("Nghi lễ được sắp xếp chu toàn. Các viện đều biết phần việc của mình.", {
		merit: 4,
		reputation: 3
	}), n("Nàng yêu cầu sửa vài chỗ chưa rõ trước khi ban hành nghi thức.", { intelligence: 1 })), r("Mời người phụ trách cùng bàn", "Mọi người cùng rà lại lễ tiết, tránh để một viện phải gánh quá nhiều việc.", {
		speech: 1,
		merit: 1
	})]),
	o("relief", "Tấu trình cứu tế", "Nội phủ xin ý chỉ về phần vải và lương thực còn dư để hỗ trợ những người đang khó khăn.", [r("Chuẩn y cấp phát theo danh sách", "Vật tư được kiểm đếm rồi chuyển đi đúng nơi cần. Lòng nhân hậu của nàng được nhắc đến.", {
		kindness: 2,
		reputation: 2
	}), r("Kiểm tra nhu cầu trước khi cấp phát", "Nàng yêu cầu ghi rõ người nhận, để của cứu tế không bị thất thoát.", {
		intelligence: 1,
		merit: 2
	})]),
	o("embroidery", "Trân phẩm dâng trung cung", "Thượng phục cục dâng mẫu thêu mới. Nữ quan mong được nghe ý kiến của nàng trước khi hoàn thiện.", [i("Góp ý đường nét và phối màu", "art", 40, n("Màu chỉ được đổi nhẹ, khiến cả bức thêu hài hòa hơn.", {
		art: 2,
		merit: 2
	}), n("Nàng giữ lại mẫu để xem kỹ dưới ánh sáng ban ngày.", { art: 1 })), r("Khen người thợ tận tâm", "Lời động viên được truyền tới thợ thêu. Mọi người càng cẩn thận với công việc.", {
		kindness: 1,
		reputation: 2
	})]),
	o("books", "Sách mới trong cung", "Một bộ sách về lễ nghi và chuyện xưa được đưa đến thư phòng. Nàng chọn cách dùng buổi rảnh.", [r("Đọc và ghi chú", "Nàng đọc từng đoạn, ghi lại những điều hữu ích cho việc điều hành nội đình.", { intelligence: 2 }), r("Mời nữ quan cùng luận bàn", "Buổi trao đổi nhẹ nhàng giúp nàng hiểu thêm những góc nhìn khác.", { speech: 2 })]),
	o("dispute", "Hai viện tranh chấp", "Hai viện bất đồng về thứ tự sử dụng một gian đình. Nữ quan trình việc lên, xin Hoàng hậu phân xử.", [i("Nghe đủ hai bên rồi định lịch", "speech", 44, n("Lịch mới chia đều các buổi, hai bên đều chấp thuận.", {
		reputation: 4,
		envy: -4
	}), n("Hai bên chưa hết bất bình. Nàng giao nữ quan kiểm tra lại lịch cũ rồi mới quyết định.", {
		reputation: -1,
		speech: 1
	})), r("Tạm dùng lịch luân phiên", "Mỗi viện được một lượt rõ ràng. Cuộc tranh cãi không kéo dài thêm.", {
		merit: 1,
		envy: -2
	})]),
	o("tea", "Trà chiều tại phụng điện", "Việc trong ngày đã xong. Nữ quan hỏi nàng muốn nghỉ ngơi hay nghe một khúc nhạc nhẹ.", [r("Dùng trà rồi nghỉ sớm", "Một buổi chiều yên tĩnh giúp nàng hồi sức.", { health: 5 }), r("Nghe khúc nhạc mới", "Tiếng đàn vang nhẹ trong điện. Nàng ghi nhớ vài cách luyến láy thú vị.", {
		art: 1,
		health: 2
	})]),
	o("rumors", "Lời đồn trong lục cung", "Một lời đồn đang khiến các viện nghi kỵ nhau. Nữ quan xin ý chỉ xử lý trước khi chuyện lan rộng.", [i("Đối chiếu lời khai với sổ trực", "intelligence", 45, n("Nguồn tin sai được xác định. Nàng truyền chấm dứt việc đồn đoán vô căn cứ.", {
		reputation: 4,
		envy: -5
	}), n("Chứng cứ chưa đủ để kết luận. Nàng giữ kín cuộc điều tra, tránh kết tội vội vàng.", {
		reputation: -1,
		intelligence: 1
	})), r("Yêu cầu các viện ngừng truyền tin chưa rõ", "Một lời nhắc từ trung cung giúp câu chuyện tạm lắng.", { envy: -2 })]),
	o("audience", "Lời bàn cùng hoàng đế", "Hoàng đế hỏi ý nàng về việc tổ chức một buổi yến nhỏ, để nội đình được nghỉ sau mùa lễ bận rộn.", [i("Đề xuất một buổi yến giản dị", "speech", 42, n("Hoàng đế tán thành cách sắp xếp vừa đủ lễ nghi, vừa nhẹ việc cho các viện.", {
		favor: 3,
		reputation: 2
	}), n("Hoàng đế muốn cân nhắc thêm. Nàng giao nữ quan chuẩn bị vài phương án khác.", { speech: 1 })), r("Xin dành một ngày nghỉ cho các viện", "Lời đề nghị được ghi nhận. Nội đình có dịp nghỉ ngơi sau những ngày bận rộn.", {
		kindness: 1,
		health: 2
	})]),
	o("inventory", "Kiểm kê kho trung cung", "Kho lễ vật đã được sắp xếp lại. Nội thị dâng danh sách để nàng chọn cách quản lý.", [i("Phân loại và lập sổ mới", "intelligence", 40, n("Các món đồ được ghi chép rõ ràng, thuận tiện cho những lần ban thưởng sau.", {
		merit: 3,
		intelligence: 1
	}), n("Nàng yêu cầu kiểm kê lại một ngăn chưa khớp số lượng.", { intelligence: 1 })), r("Giao nữ quan giữ sổ, định kỳ trình báo", "Trách nhiệm được phân rõ. Nàng yên tâm giao việc và trở về nghỉ.", {
		health: 3,
		merit: 1
	})]),
	o("jade", "Vòng ngọc vỡ", "Chiếc vòng ngọc lưu niệm trong hộp cũ tuột khỏi tay cung nhân, vỡ thành mấy mảnh. Nàng thoáng buồn vì đó là món đồ gắn với một kỷ niệm xưa.", [r("Giữ lại những mảnh ngọc", "Nàng cho cất các mảnh ngọc vào túi gấm. Đồ vật đã vỡ, nhưng kỷ niệm vẫn còn.", { health: -1 }), r("An ủi cung nhân, đừng quá tự trách", "Thấy cung nhân sợ hãi, nàng nhẹ giọng trấn an rồi cho người dọn những mảnh vỡ.", { kindness: 1 })], 18),
	o("homesick", "Một thoáng nhớ nhà", "Mùi món bánh quê trong bữa trà khiến nàng nhớ những ngày còn ở nhà. Ngoài cửa điện, chiều đã xuống rất chậm.", [r("Viết một lá thư về nhà", "Nàng kể đôi chuyện thường ngày rồi hỏi thăm mọi người. Viết xong, lòng cũng nhẹ hơn.", { speech: 1 }), r("Nhờ bếp làm lại món bánh năm xưa", "Hương vị quen thuộc giúp nàng nguôi nỗi nhớ. Nàng dành một lúc nghỉ ngơi bên cửa sổ.", { health: 2 })], 12),
	o("overworked", "Việc hậu cung dồn dập", "Sổ chi tiêu, lịch trực và việc chuẩn bị lễ nối nhau được trình tới. Quản lý lục cung nhiều ngày liền khiến nàng mệt mỏi.", [r("Giao bớt việc, nghỉ một buổi", "Nàng phân việc rõ ràng cho nữ quan, chỉ giữ lại những việc cần tự quyết. Sau một giấc nghỉ, đầu óc đã tỉnh táo hơn.", { health: 2 }), r("Xử lý nốt những việc cấp bách", "Các việc khẩn được giải quyết, nhưng nàng phải thức thêm một canh giờ.", {
		health: -2,
		merit: 3
	})], 10),
	a("elderUncleMourned", o("family-mourning", "Tin buồn từ quê nhà", "Gia thư báo một người bác lớn tuổi trong họ vừa qua đời. Những lần được bác chăm sóc thuở nhỏ chợt trở về trong ký ức.", [r("Viết thư chia buồn, nhờ gia đình lo chu toàn", "Nàng gửi lời thăm hỏi tới gia quyến và dặn người nhà giúp đỡ việc tang. Nỗi buồn khiến đêm ấy nàng ngủ không yên.", {
		health: -2,
		kindness: 1
	}), r("Tạm gác công vụ, dành một buổi tưởng niệm", "Nàng giao việc cho nữ quan, ngồi lặng bên ngọn đèn để nhớ người đã khuất.", { health: -1 })], 36)),
	a("auntMourned", o("relative-mourning", "Một lời từ biệt", "Người nhà vào cung báo người cô họ từng gần gũi với nàng đã mất sau một trận bệnh. Nàng lặng đi hồi lâu khi nghe tin.", [r("Gửi lời chia buồn đến các con của cô", "Nàng viết thư hỏi han, nhắc gia đình quan tâm những người ở lại. Tình thân giúp mọi người cùng đi qua mất mát.", {
		health: -1,
		kindness: 1
	}), r("Giữ lại món kỷ vật, nghỉ sớm", "Nàng cất món kỷ vật cũ vào hộp riêng rồi xin khép việc trong ngày. Đêm ấy, nàng nhớ lại những chuyện thuở nhỏ.", { health: -1 })], 36)),
	a("youngerBrotherMarried", {
		...o("brother-wedding", "Em trai thành hôn", "Gia thư báo hỉ: em trai nàng đã trưởng thành, vừa định ngày thành hôn. Trong thư, mọi người kể chuyện sửa sang nhà cửa để đón tân nương.", [r("Gửi lời chúc đôi trẻ hòa thuận", "Nàng viết lời chúc, dặn em biết trân trọng người bạn đời. Tin vui khiến cả buổi chiều trong điện thêm ấm áp.", {
			health: 3,
			speech: 1
		}), r("Nhờ người nhà thay mình dự lễ", "Không thể tự về dự, nàng nhờ gia đình gửi lời chúc đến đôi trẻ và kể lại ngày vui trong thư sau.", {
			health: 2,
			kindness: 1
		})], 36),
		minAge: 20
	}),
	a("youngerSisterMarried", {
		...o("sister-wedding", "Tin vui của em gái", "Em gái nàng đã đến tuổi trưởng thành và tìm được người tâm đầu ý hợp. Gia đình gửi thiệp báo hỉ vào cung, kèm vài dòng chữ mừng vui của em.", [r("Viết thư dặn dò và chúc phúc", "Nàng viết rất lâu, vừa dặn em chăm sóc bản thân, vừa chúc cuộc sống mới bình an.", {
			health: 3,
			speech: 1
		}), r("Nhờ gia đình kể kỹ chuyện ngày vui", "Đọc chuyện chuẩn bị hôn lễ, nàng vừa vui vừa bồi hồi. Nàng mong sớm nhận được lá thư tiếp theo.", {
			health: 2,
			kindness: 1
		})], 36),
		minAge: 20
	}),
	o("family-good-news", "Gia thư báo bình an", "Một lá thư từ quê nhà kể chuyện họ hàng vừa đón thêm một em bé. Tiếng cười trẻ nhỏ và những chuyện bình dị làm lòng nàng ấm lại.", [r("Gửi lời chúc mẹ con khỏe mạnh", "Nàng vui vẻ viết thư chúc phúc, nhờ người nhà chăm nom sản phụ chu đáo.", {
		health: 3,
		kindness: 1
	}), r("Kể chuyện vui cho nữ quan thân cận", "Trong điện có thêm một buổi trà vui vẻ. Nàng thấy bớt xa cách với những người ở bên mình.", {
		health: 2,
		speech: 1
	})], 18)
], c = new Set(s.map((e) => e.familyNews).filter(Boolean));
function l(e) {
	let t = e.p.familyNews;
	if (t !== void 0 && (!t || typeof t != "object" || Array.isArray(t) || Object.entries(t).some(([t, n]) => !c.has(t) || !Number.isInteger(n) || n < 0 || n > e.p.months))) throw Error("Gia thư đã nhận không hợp lệ.");
}
