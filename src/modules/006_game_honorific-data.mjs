var Ge = Object.freeze(/* @__PURE__ */ "An.Ninh.Chiêu.Tĩnh.Uyển.Ngọc.Dung.Hòa.Lệ.Gia.Huệ.Thuần.Hi.Hy.Nghi.Hân.Hàm.Di.Du.Dụ.Đoan.Kính.Cẩn.Từ.Trinh.Trân.Thục.Hiền.Đức.Ý.Tuệ.Minh.Diệu.Thanh.Nhã.Tú.Cẩm.Tố.Lan.Mai.Liên.Đào.Hạnh.Chi.Quỳnh.Dao.Châu.Bích.Vân.Hà.Nguyệt.Ánh.Xuân.Yên.Linh.Anh.Phương.Thiều.Thiện.Phúc.Khánh.Tường.Thụy.Vinh.Thuận.Ôn.Mẫn.Huy.Huyền.Hương.Diễm.Tuyết".split(".")), Ke = [
	{
		id: "cold-scripture",
		name: "Viết kinh",
		primary: "intelligence",
		illustration: "study"
	},
	{
		id: "cold-meditate",
		name: "Thiền",
		primary: "kindness",
		illustration: "rest"
	},
	{
		id: "cold-garden",
		name: "Trồng cây",
		primary: "beauty",
		illustration: "etiquette"
	},
	{
		id: "cold-sew",
		name: "May vá",
		primary: "art",
		illustration: "embroidery"
	},
	{
		id: "cold-recital",
		name: "Ngâm thơ",
		primary: "speech",
		illustration: "art"
	},
	{
		id: "cold-clean",
		name: "Quét viện",
		primary: "merit",
		illustration: "duty"
	}
], qe = (e, t = {}, n = {}) => ({
	text: e,
	effects: t,
	...n
}), Je = (e, t, n = {}, r = {}) => ({
	label: e,
	success: qe(t, n, r)
}), Ye = (e, t, n, r, i, a = {}) => ({
	label: e,
	stat: t,
	dc: n,
	success: r,
	failure: i,
	...a
}), Xe = (e, t, n, r, i = "bad") => ({
	id: "cold-" + e,
	title: t,
	text: n,
	choices: r,
	group: "cold",
	tone: i
}), Ze = [
	Xe("roof", "Mưa qua mái dột", "Mưa lạnh ngấm qua lớp ngói vỡ. Chăn và sách đều bị ướt.", [Ye("Che lại mái bằng tấm ván cũ", "intelligence", 40, qe("Nàng che được chỗ dột, nhưng phải thức trắng đêm.", {
		health: -2,
		intelligence: 1
	}), qe("Tấm ván trượt khỏi tay, nước vẫn tràn vào phòng.", {
		health: -6,
		art: -2
	})), Je("Giữ chăn khô, bỏ bớt sách ướt", "Nàng giữ được chỗ ngủ, những trang sách đã nhòe mực.", {
		intelligence: -3,
		health: -1
	})]),
	Xe("food", "Bữa cơm có mùi lạ", "Cơm đưa vào viện đã nguội và có mùi chua. Không ai chịu đổi phần mới.", [
		{
			...Je("Đổi phần cơm sạch", "Một phần cơm đạm bạc được đưa đến, đủ qua cơn đói.", {}),
			cost: 8
		},
		Ye("Nhặt phần còn ăn được", "luck", 58, qe("Nàng ăn dè sẻn, bụng vẫn cồn cào.", { health: -3 }), qe("Cơn đau bụng kéo dài suốt đêm. Nàng đã trúng thực.", {
			health: -12,
			beauty: -2
		}, { illness: !0 })),
		Je("Nhịn bữa này", "Nàng uống nước qua bữa, sức lực suy giảm.", {
			health: -5,
			merit: -2
		})
	]),
	Xe("cold", "Gió lùa qua cửa mục", "Gió bấc luồn qua những khe cửa. Nàng chỉ còn một tấm chăn mỏng.", [Ye("Vá rèm chắn gió", "art", 42, qe("Mảnh rèm vá chặn bớt gió, đôi tay nàng rớm máu.", {
		health: -2,
		art: 1
	}), qe("Rèm lại rách giữa đêm. Nàng lên cơn sốt.", {
		health: -7,
		speech: -2
	}, { illness: !0 })), Je("Co mình bên chăn cũ", "Nàng chịu qua đêm rét, sắc mặt thêm nhợt nhạt.", {
		health: -4,
		beauty: -2
	})]),
	Xe("medicine", "Gói thuốc bị đánh tráo", "Gói thuốc để trên bàn có màu khác thường. Một vết chân lạ còn in dưới cửa.", [Ye("Kiểm tra từng vị thuốc", "intelligence", 48, qe("Nàng nhận ra vị lạ, bỏ đi cả gói thuốc.", { health: -2 }), qe("Nàng bỏ sót vị độc, cơn choáng ập đến sau khi uống.", {
		health: -14,
		intelligence: -3
	}, { illness: !0 })), Je("Đổ bỏ, chờ mời y quan", "Nàng không uống thuốc lạ. Cơn đau chưa được chữa.", { health: -4 })]),
	Xe("water", "Giếng nước đục", "Nước giếng sau viện bỗng có vị tanh. Củi khô chỉ còn một ít.", [Je("Đun kỹ phần nước còn lại", "Nàng dùng hết củi và phải chịu một đêm lạnh.", {
		health: -2,
		silver: -3
	}), Ye("Múc lớp nước trong phía trên", "luck", 62, qe("Nàng tạm tìm được chút nước dùng.", { health: -2 }), qe("Nước bẩn khiến nàng bệnh nặng nhiều ngày.", {
		health: -12,
		art: -3
	}, { illness: !0 }))]),
	Xe("shadow", "Bóng người ngoài song cửa", "Giữa đêm, tiếng bước chân dừng lại ngoài cửa. Then cài đang bị cạy.", [Ye("Gọi lính canh thật lớn", "speech", 46, qe("Lính gác đi tới, kẻ lạ bỏ chạy. Nàng vẫn còn run sợ.", {
		speech: -1,
		health: -2
	}), qe("Không ai nghe thấy. Nàng bị thương khi giữ cửa.", {
		health: -13,
		envy: 4
	})), Ye("Mở cửa đối mặt", "luck", 68, qe("Kẻ lạ hoảng hốt bỏ chạy khi bị nhận ra.", {
		reputation: 1,
		health: -4
	}), qe("Kẻ lạ ra tay trước khi nàng kịp kêu cứu. Cuộc đời dừng lại sau cửa viện.", {}, { death: "assassination" }), { risk: !0 })]),
	Xe("needle", "Kim gãy trong tay", "Áo cũ đã sờn, kim lại gãy khi nàng vá đến đường cuối.", [Ye("Tìm cách vá nốt", "art", 44, qe("Nàng khéo nối đường chỉ, nhưng đầu ngón tay đau nhức.", {
		health: -2,
		art: 1
	}), qe("Vết thương sưng đỏ, việc may vá phải dừng lại.", {
		health: -6,
		art: -3
	})), Je("Để áo lại, băng vết thương", "Nàng tránh làm vết thương sâu hơn; chiếc áo còn rách.", {
		beauty: -2,
		art: -1
	})]),
	Xe("theft", "Chiếc hộp trống", "Vài đồng bạc dành dụm biến mất. Người đưa cơm nói chưa từng nhìn thấy.", [Ye("Hỏi rõ người đưa cơm", "speech", 50, qe("Nàng lấy lại được một phần, vẫn mất chút bạc.", {
		silver: -3,
		speech: 1
	}), qe("Lời hỏi bị coi là gây chuyện. Bạc không tìm lại được.", {
		silver: -10,
		reputation: -3
	})), Je("Lặng lẽ giữ đồ còn lại", "Nàng giấu kỹ phần còn lại, chấp nhận khoản bạc đã mất.", {
		silver: -6,
		favor: -1
	})]),
	Xe("rumor", "Lời gièm ngoài cửa son", "Một lời đồn mới lan đến chính điện, còn nàng chẳng thể ra ngoài biện bạch.", [Ye("Viết thư tự trình bày", "speech", 54, qe("Lời lẽ chừng mực giúp ngăn chuyện lan thêm, nhưng uy tín vẫn tổn hại.", {
		favor: -2,
		reputation: -2
	}), qe("Bức thư bị bóp méo thành lời oán trách.", {
		favor: -6,
		reputation: -5,
		speech: -2
	})), Je("Giữ im lặng", "Lời đồn dần lắng xuống, ân điển dành cho nàng cũng nhạt đi.", {
		favor: -4,
		reputation: -3
	})]),
	Xe("exhaustion", "Một ngày kiệt sức", "Bụi bẩn và công việc vụn vặt kéo dài từ sáng đến tối. Nàng hoa mắt bên bậc cửa.", [Je("Dừng tay nghỉ sớm", "Việc còn dang dở, nhưng nàng tránh kiệt sức thêm.", {
		health: -2,
		merit: -3
	}), Ye("Cố dọn nốt gian phòng", "luck", 52, qe("Gian phòng đã sạch; nàng mệt lả.", {
		health: -5,
		merit: 1
	}), qe("Nàng ngất giữa sân lạnh, mất nhiều ngày mới hồi tỉnh.", {
		health: -10,
		beauty: -3
	}))]),
	Xe("books", "Trang kinh bị ẩm", "Mùi ẩm mốc phủ kín chiếc rương gỗ. Những trang kinh nàng chép đã dính vào nhau.", [Ye("Tách từng trang ra hong", "intelligence", 45, qe("Nàng cứu được phần lớn bản kinh, mắt mỏi sau nhiều giờ.", {
		health: -2,
		intelligence: 1
	}), qe("Giấy rách trong tay, những đoạn đã học cũng dần quên.", {
		intelligence: -4,
		art: -2
	})), Je("Chép lại phần còn nhớ", "Nàng phải bỏ phần đã hỏng và học lại từ đầu.", {
		intelligence: -2,
		art: -1
	})]),
	Xe("beam", "Tiếng nứt trên mái hiên", "Một thanh xà mục phát ra tiếng răng rắc. Rương đồ còn nằm ngay phía dưới.", [Je("Lùi vào trong, bỏ lại rương cũ", "Mái hiên đổ sập. Nàng an toàn nhưng mất ít đồ dùng.", {
		silver: -8,
		art: -2
	}), Ye("Lao ra cứu rương", "luck", 65, qe("Nàng kéo được rương trước khi xà rơi, vai bị thương.", { health: -7 }), qe("Thanh xà đổ xuống trước khi nàng kịp lùi lại. Tai nạn khép lại đời nàng.", {}, { death: "accident" }), { risk: !0 })]),
	Xe("bell", "Tiếng chuông xa", "Tiếng chuông từ ngôi chùa ngoài thành vọng qua bức tường rêu.", [Je("Ngồi nghe hết hồi chuông", "Nàng tìm lại chút bình tâm giữa khoảng sân vắng.", {
		kindness: 1,
		favor: -1
	}), Je("Chép một bài kệ ngắn", "Nàng ghi lại đôi dòng, giữ lòng mình khỏi xao động.", {
		intelligence: 1,
		art: -1
	})], "neutral"),
	Xe("paper", "Mảnh giấy cuối cùng", "Dưới đáy hộp chỉ còn một mảnh giấy sạch. Nàng cân nhắc nên viết hay vẽ.", [Je("Vẽ nhành cỏ ngoài hiên", "Nàng nhớ lại vài nét bút đã lâu không dùng.", {
		art: 1,
		merit: -1
	}), Je("Đọc thành tiếng bài thơ cũ", "Giọng nói bớt ngập ngừng sau những ngày ít trò chuyện.", {
		speech: 1,
		favor: -1
	})], "neutral"),
	Xe("seed", "Mầm xanh trên đất cằn", "Luống cây nhỏ nàng chăm cuối cùng cũng nhú lá non.", [Je("Chăm thêm chút nước", "Một sắc xanh hiếm hoi khiến nàng khỏe khoắn hơn.", {
		health: 3,
		beauty: 1
	}), Je("Ghi lại cách trồng", "Nàng giữ lại kinh nghiệm cho mùa sau.", {
		intelligence: 2,
		kindness: 1
	})], "good"),
	Xe("herbs", "Nắm lá thuốc lành", "Một gói lá thuốc sạch được gửi cùng phần cơm, kèm lời nhắn dưỡng sức.", [Je("Sắc thuốc theo lời dặn", "Cơn đau dịu lại; nàng hồi phục chút sức lực.", { health: 5 }, { cure: !0 }), Je("Để dành dùng khi cần", "Nàng dùng một phần nhỏ, sức khỏe khá hơn.", {
		health: 3,
		intelligence: 1
	})], "good"),
	Xe("recall", "Hoàng đế nhớ người cũ", "Một nội thị mang chiếu chỉ đến viện. Hoàng đế nhớ những ngày xưa, cho phép nàng trở lại cung và phục chức.", [Je("Nhận chiếu chỉ · Trở về cung", "Cửa lãnh cung mở. Nàng được phục chức và trở lại cung viện.", { favor: 3 }, { release: !0 })], "recall")
], Qe = (e) => e.split("|").map((e) => e.trim()).filter(Boolean), $e = Qe("Tô|Lâm|Thẩm|Lục|Diệp|Liễu|Tạ|Vân|Bạch|Tống|Hứa|Đường|Lý|Lưu|Triệu|Chu|Tiêu|Cố|Phó|Hàn|Tần|Tề|Yến|Ninh|Ôn|Trình|Giang|Hạ|Mạnh|Vệ|Viên|Đỗ|Từ|Lương|Lạc|Bùi|Tôn|Lã|La|Dương|Vương|Trần|Tưởng|Khương|Thôi|Phùng|Tào|Đoàn|Chung|Kỷ|Mộ Dung|Thượng Quan|Âu Dương|Tư Mã|Nam Cung|Đông Phương|Hạ Hầu|Đoan Mộc|Công Tôn|Tư Đồ"), et = Qe("Lý|Lưu|Triệu|Chu|Tiêu|Tần|Tề|Yến|Ninh|Vệ|Lương|Trần|Mộ Dung|Nam Cung|Hạ Hầu|Đoàn"), tt = Qe("\nUyển Nhi|Ngọc Lan|Thanh Chi|Nhược Y|Tử Ninh|Mộng Dao|Tố Cầm|An Nhiên|Vân Khê|Tuyết Liên|Minh Nguyệt|Chiêu Hoa|Ánh Tuyết|Cẩm Tâm|Hạ Vi|Như Ý|\nUyển Thanh|Uyển Dung|Uyển Tâm|Uyển Nghi|Uyển Chi|Uyển Ngọc|Uyển Trúc|Uyển Khanh|Uyển Đình|Uyển Như|Uyển Hà|Uyển Tú|\nNgọc Dao|Ngọc Chi|Ngọc Châu|Ngọc Nghi|Ngọc Hân|Ngọc Bích|Ngọc Cầm|Ngọc Sương|Ngọc Yên|Ngọc Quỳnh|Ngọc Dung|Ngọc Oanh|\nThanh Uyển|Thanh Dao|Thanh Yên|Thanh Nghi|Thanh Trúc|Thanh Nhã|Thanh Lê|Thanh La|Thanh Sương|Thanh Hoan|Thanh Vi|Thanh Hà|\nNhược Lan|Nhược Hi|Nhược Dao|Nhược Cầm|Nhược Trúc|Nhược Ninh|Nhược Vân|Nhược Tuyết|Nhược Hoa|Nhược Thủy|Nhược Lê|Nhược Yên|\nTử Yên|Tử Dao|Tử Uyển|Tử Lam|Tử Cầm|Tử Huyên|Tử San|Tử Ngọc|Tử Tình|Tử Lăng|Tử Hà|Tử Oanh|\nMộng Điệp|Mộng Cầm|Mộng Yên|Mộng Trúc|Mộng Lan|Mộng Thi|Mộng Liên|Mộng Tuyền|Mộng Kỳ|Mộng Hoan|Mộng Vân|Mộng Hà|\nTố Uyển|Tố Nghi|Tố Nga|Tố Tâm|Tố Lan|Tố Nguyệt|Tố Như|Tố Yên|Tố Mai|Tố Liên|Tố Trinh|Tố Hương|\nAn Chi|An Hạ|An Nhã|An Dao|An Kỳ|An Nghi|An Lạc|An Ninh|An Tình|An Vy|An Lan|An Nguyệt|\nVân Yên|Vân Cẩm|Vân Chi|Vân Dao|Vân Tịch|Vân Thường|Vân La|Vân Nghi|Vân Hoan|Vân Sương|Vân Tú|Vân Linh|\nTuyết Mai|Tuyết Dao|Tuyết Nghi|Tuyết Trúc|Tuyết Cầm|Tuyết Như|Tuyết Yên|Tuyết Oanh|Tuyết Kỳ|Tuyết Tâm|Tuyết Châu|Tuyết San|\nMinh Châu|Minh Ngọc|Minh Dao|Minh Nghi|Minh Tú|Minh Lan|Minh Yên|Minh Cầm|Minh Huyên|Minh Hà|Minh Sương|Minh Khuê|\nChiêu Ninh|Chiêu Ngọc|Chiêu Dung|Chiêu Dao|Chiêu Yên|Chiêu Vân|Chiêu Nhã|Chiêu Tâm|Chiêu Tuyết|Chiêu Nguyệt|Chiêu Uyển|Chiêu Linh|\nCẩm Tú|Cẩm Nghi|Cẩm Dao|Cẩm Vân|Cẩm Nguyệt|Cẩm Hoa|Cẩm Như|Cẩm Yên|Cẩm Lê|Cẩm Lan|Cẩm Trúc|Cẩm Huyên|\nHạ Lan|Hạ Nhiên|Hạ Yên|Hạ Nguyệt|Hạ Trúc|Hạ Dao|Hạ Tình|Hạ Nghi|Hạ Liên|Hạ Oanh|Hạ Uyển|Hạ Như|\nQuỳnh Hoa|Quỳnh Dao|Quỳnh Chi|Quỳnh Ngọc|Quỳnh Anh|Quỳnh Nghi|Quỳnh Như|Quỳnh Hương|Quỳnh Liên|Quỳnh Lam|Quỳnh Yên|Quỳnh Mai|\nNhã Cầm|Nhã Uyển|Nhã Nghi|Nhã Tâm|Nhã Lan|Nhã Trúc|Nhã Khanh|Nhã Vân|Nhã Tịnh|Nhã Nguyệt|Nhã Chi|Nhã Dung|\nTịnh Yên|Tịnh Nghi|Tịnh Tâm|Tịnh Như|Tịnh Lan|Tịnh Uyển|Tịnh Dao|Tịnh Hà|Tịnh Tuyết|Tịnh Châu|Tịnh Sương|Tịnh Liên|\nThiều Hoa|Thiều Nguyệt|Thiều Yên|Thiều Ninh|Bích Dao|Bích Ngọc|Bích Vân|Bích Liên|Bích Trúc|Bích Hà|Bích La|Bích Tâm|\nSơ Nguyệt|Sơ Tuyết|Sơ Ninh|Sơ Hạ|Linh Chi|Linh Dao|Linh Đan|Linh San|Hải Đường|Hải Lan|Hải Nguyệt|Hải Yến|\nHoài Ninh|Hoài Ngọc|Hoài Sương|Hoài Lan|Gia Ninh|Gia Hân|Gia Tuệ|Gia Nghi|Diệu Anh|Diệu Cầm|Diệu Liên|Diệu Ngọc|\nKhuynh Thành|Khuynh Vân|Yên Nhiên|Yên Chi|Yên La|Yên Vũ|Nguyệt Cầm|Nguyệt Quế|Nguyệt Anh|Nguyệt Dao|Nguyệt Lê|Nguyệt Sương|\nThư Nghi|Thư Nhàn|Thư Yểu|Thư Dao|Hàm Yên|Hàm Châu|Hàm Ngọc|Hàm Hương|Lan Chi|Lan Nhược|Mai Khanh|Mai Anh|Vĩnh Ninh|Uyển Nguyệt"), nt = Qe("\nVăn Chính|Đình An|Quang Viễn|Tử Khiêm|Hoài Sơn|Thiên Hựu|\nThừa Cảnh|Hoài An|Hành Chi|Thanh Hòa|Cảnh Thần|Mặc Uyên|Tử Dạ|Vân Tranh|Tu Viễn|Thừa An|Vĩnh Khang|Cảnh Hành|Minh Triệt|Hoài Cẩn|Dực Thần|Cảnh Nghi|Ngọc Hành|\nCảnh Minh|Cảnh Dương|Cảnh Du|Cảnh Hạo|Cảnh Nhiên|Cảnh Huy|Cảnh Hiên|Cảnh Nguyên|Cảnh Vũ|Cảnh Lâm|Cảnh Tu|Cảnh Phong|\nThừa Minh|Thừa Dục|Thừa Phong|Thừa Quân|Thừa Hạo|Thừa Viễn|Thừa Đức|Thừa Hiên|Thừa Nguyên|Thừa Trạch|Thừa Vũ|Thừa Khiêm|\nHoài Chương|Hoài Nam|Hoài Dương|Hoài Viễn|Hoài Thanh|Hoài Phong|Hoài Trạch|Hoài Lâm|Hoài Dực|Hoài Du|Hoài Khanh|Hoài Tín|\nTử Hiên|Tử Hạo|Tử Du|Tử Mặc|Tử Thần|Tử Phong|Tử Lâm|Tử Ngôn|Tử Hành|Tử Nghiêu|Tử Khanh|Tử Sâm|\nMinh Hiên|Minh Hạo|Minh Đức|Minh Viễn|Minh Tu|Minh Phong|Minh Thần|Minh Dục|Minh Quân|Minh Trạch|Minh Chính|Minh Khang|\nVân Thâm|Vân Cảnh|Vân Chu|Vân Hạc|Vân Tiêu|Vân Dực|Vân Hoài|Vân Hành|Vân Chương|Vân Kỳ|Vân Tu|Vân Giang|\nMặc Hàn|Mặc Trần|Mặc Ngôn|Mặc Khanh|Mặc Thần|Mặc Nghiêu|Mặc Phong|Mặc Lâm|Mặc Sâm|Mặc Hiên|Mặc Du|Mặc Châu|\nThanh Huyền|Thanh Hoài|Thanh Viễn|Thanh Phong|Thanh Ngôn|Thanh Hành|Thanh Dực|Thanh Du|Thanh Trạch|Thanh Nguyên|Thanh Tùng|Thanh Bách|\nQuân Hạo|Quân Dật|Quân Hiên|Quân Nghiêu|Quân Lâm|Quân Hành|Quân Mặc|Quân Viễn|Quân Trạch|Quân Vũ|Quân Thần|Quân Huy|\nDật Phong|Dật Thần|Dật Hiên|Dật Minh|Dật Chi|Dật Quân|Dật Trần|Dật Hành|Dật Lâm|Dật Nhiên|Dật Khanh|Dật Dương|\nHạo Nhiên|Hạo Hiên|Hạo Vũ|Hạo Minh|Hạo Thần|Hạo Thiên|Hạo Trạch|Hạo Dương|Hạo Quân|Hạo Lâm|Hạo Nguyên|Hạo Viễn|\nTrường An|Trường Phong|Trường Khanh|Trường Minh|Trường Uyên|Trường Lâm|Trường Dực|Trường Hành|Trường Ninh|Trường Hạo|Trường Viễn|Trường Quân|\nThiên Dực|Thiên Vũ|Thiên Trạch|Thiên Hành|Thiên Du|Thiên Lãng|Thiên Cảnh|Thiên Lâm|Thiên Quân|Thiên Hạo|Thiên Minh|Thiên Dương|\nVĩnh An|Vĩnh Nghiêu|Vĩnh Minh|Vĩnh Hạo|Vĩnh Trạch|Vĩnh Dương|Vĩnh Du|Vĩnh Chi|Vĩnh Tín|Vĩnh Đức|Vĩnh Chương|Vĩnh Thần|\nĐình Viễn|Đình Phong|Đình Quân|Đình Hạo|Đình Nguyên|Đình Hiên|Đình Chi|Đình Chương|Đình Dực|Đình Trạch|Đình Khang|Đình Du|\nVăn Uyên|Văn Hạo|Văn Hiên|Văn Cảnh|Văn Chương|Văn Trạch|Văn Khiêm|Văn Hành|Văn Kỳ|Văn Du|Văn Nghiêu|Văn Tín|\nTu Trúc|Tu Hành|Tu Minh|Tu Nghiêu|Tu Ngôn|Tu Văn|Tu Cảnh|Tu Dương|Tu Hiên|Tu Hạo|Tu Đức|Tu Khanh|\nNgọc Thần|Ngọc Hiên|Ngọc Phong|Ngọc Khanh|Ngọc Trạch|Ngọc Du|Ngọc Lâm|Ngọc Chương|Ngọc Huyền|Ngọc Quân|Ngọc Dực|Ngọc Thư|\nDuy An|Duy Khanh|Duy Nghiêu|Duy Hạo|Duy Phong|Duy Trạch|Duy Minh|Duy Hành|Duy Nguyên|Duy Chương|Duy Lâm|Duy Hiên|\nBá Khiêm|Bá Hiên|Bá Dực|Bá Nguyên|Kính An|Kính Chi|Kính Hành|Kính Du|Tĩnh Uyên|Tĩnh Chi|Tĩnh Viễn|Tĩnh Sâm|\nHuyền Lăng|Huyền Kỳ|Huyền Cảnh|Huyền Dực|Sở Hàn|Sở Hiên|Sở Khanh|Sở Dương|Chiêu Minh|Chiêu Dực|Chiêu Hành|Chiêu Viễn|\nGia Hựu|Gia Lâm|Gia Hạo|Gia Khiêm|Lăng Tiêu|Lăng Phong|Lăng Hàn|Lăng Vân|Dục Thần|Dục Hành|Dục Minh|Dục Chi"), rt = (e) => String(e || "").normalize("NFC").trim().toLocaleLowerCase("vi"), it = {
	female: tt.map((e) => ({
		name: e,
		key: rt(e)
	})),
	male: nt.map((e) => ({
		name: e,
		key: rt(e)
	}))
}, at = (e) => String(e || "").trim().split(/\s+/).slice(-2).join(" ");
function ot(e) {
	return [...$e].sort((e, t) => t.length - e.length).find((t) => String(e).startsWith(t + " ")) || String(e).split(" ")[0];
}
function st(e, { gender: t = "female", surname: n = null, used: r = /* @__PURE__ */ new Set(), avoid: i = [], givenOnly: a = !1 } = {}) {
	let o = t === "male" ? nt : tt, s = a ? [""] : n ? [n] : $e, c = new Set([...r].map(rt)), l = new Set([...r].map((e) => rt(at(e)))), u = new Set([...i].map((e) => rt(at(e)))), d = (e, t) => e ? e + " " + t : t, f = it[t === "male" ? "male" : "female"].filter((e) => !l.has(e.key)), p = f.filter((e) => !u.has(e.key)), m;
	if (f.length) {
		let { name: t } = e(p.length ? p : f);
		m = d(s.length === 1 ? s[0] : e(s), t);
	} else {
		let t = o.map((e) => ({
			name: e,
			families: s.filter((t) => !c.has(rt(d(t, e))))
		})).filter((e) => e.families.length);
		if (!t.length) throw Error("Đã dùng hết tên trong danh sách.");
		let n = e(t);
		m = d(n.families.length === 1 ? n.families[0] : e(n.families), n.name);
	}
	return r.add(m), m;
}
function ct(e) {
	return [
		e.p?.name,
		e.p?.family?.father,
		e.p?.family?.mother,
		...(e.p?.children || []).map((e) => e.name),
		...(e.npcs || []).map((e) => e.name),
		...(e.dynasty?.predecessors || []).map((e) => e.name),
		e.dynasty?.successor?.name,
		e.story?.otherPrince?.name
	].filter(Boolean);
}
