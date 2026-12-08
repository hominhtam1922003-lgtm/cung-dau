function Wl(e, t, n) {
	let r = $l(e), i = r.bond;
	return r.bond = Math.max(-100, i - t), r.bond < i && (e.dowager.displeasedUnlocked = !0, e.dowager.displeasedReason = n, e.dowager.displeasedMonth = e.p.months), i - r.bond;
}
var Gl = {
	punishment: .75,
	rebellion: .015,
	queen: .06,
	banishment: .01,
	resistance: .35,
	worry: .18,
	doctor: .55
}, Kl = [
	["Lễ bộ Thượng thư", "Chánh nhị phẩm"],
	["Hộ bộ Thị lang", "Chánh tam phẩm"],
	["Hàn lâm học sĩ", "Chánh ngũ phẩm"],
	["Trấn quốc công", "Tước Công"],
	["Giang Nam tri phủ", "Chánh tứ phẩm"],
	["danh y", "Dân gian"],
	["thương gia", "Dân gian"],
	["Tham tướng", "Chánh tam phẩm"]
], ql = [
	"giỏi thư pháp",
	"tinh thông cổ cầm",
	"am hiểu y thuật",
	"nổi tiếng hội họa",
	"giỏi đối đáp",
	"thêu thùa khéo léo",
	"thông hiểu sử sách",
	"giỏi quản gia",
	"am tường binh thư",
	"giỏi cưỡi ngựa"
], Jl = [
	"ôn hòa, trọng tình nghĩa",
	"trầm tĩnh, kín đáo",
	"thẳng thắn, không thích xu nịnh",
	"hoạt bát, thích tự do",
	"kiêu hãnh nhưng giữ lễ",
	"cẩn trọng, biết lo xa",
	"nhân hậu, hay giúp người",
	"tham vọng, giỏi che giấu",
	"cương nghị, giữ lời hứa",
	"nhạy cảm, dễ tủi thân"
], Yl = [
	"Hàn lâm biên tu",
	"Thị vệ ngự tiền",
	"Thiếu tướng",
	"Thám hoa",
	"Tiến sĩ mới đỗ",
	"Y quan",
	"Học sĩ",
	"Công tử thế gia",
	"Chủ hiệu buôn",
	"Quan chủ bộ"
], Xl = {
	"Hàn lâm biên tu": [
		"giỏi thư pháp",
		"thông hiểu sử sách",
		"giỏi biên soạn điển tịch"
	],
	"Thị vệ ngự tiền": [
		"giỏi kiếm thuật",
		"giỏi cưỡi ngựa, bắn cung",
		"võ nghệ xuất chúng"
	],
	"Thiếu tướng": [
		"am tường binh thư",
		"giỏi cưỡi ngựa, bắn cung",
		"giỏi chỉ huy quân sĩ"
	],
	"Thám hoa": [
		"tài thơ phú",
		"giỏi đối đáp",
		"giỏi thư pháp"
	],
	"Tiến sĩ mới đỗ": [
		"thông hiểu kinh sử",
		"giỏi luận chính sách",
		"tài văn chương"
	],
	"Y quan": [
		"giỏi chẩn mạch",
		"am hiểu dược liệu",
		"tinh thông y thuật"
	],
	"Học sĩ": [
		"thông hiểu sử sách",
		"giỏi thư pháp",
		"tinh thông cổ cầm"
	],
	"Công tử thế gia": [
		"giỏi hội họa",
		"giỏi cưỡi ngựa",
		"tinh thông cổ cầm"
	],
	"Chủ hiệu buôn": [
		"giỏi tính toán",
		"nhạy bén kinh doanh",
		"giỏi thương thuyết"
	],
	"Quan chủ bộ": [
		"giỏi tính toán",
		"giỏi quản lý sổ sách",
		"am hiểu luật lệ"
	]
}, Zl = [
	{
		title: "Mai nở đầu xuân",
		quality: "skilled"
	},
	{
		title: "Hương sen đầu hạ",
		quality: "skilled"
	},
	{
		title: "Trúc sau mưa",
		quality: "skilled"
	},
	{
		title: "Tùng hạc trường xuân",
		quality: "skilled"
	},
	{
		title: "Sơn thủy hữu tình",
		quality: "skilled"
	},
	{
		title: "Mẫu đơn và bướm",
		quality: "skilled"
	},
	{
		title: "Hạc dưới gốc tùng",
		quality: "poor"
	},
	{
		title: "Sen trong ao",
		quality: "poor"
	},
	{
		title: "Khóm trúc bên hiên",
		quality: "average"
	},
	{
		title: "Thuyền qua núi vắng",
		quality: "average"
	}
];
function Ql(e) {
	return qu(e, [
		6,
		7,
		8,
		9,
		...qu(e, [
			0,
			1,
			2,
			3,
			4,
			5
		]).slice(0, 2)
	]);
}
var B = (e) => !!e.dowager?.active, $l = (e) => e.npcs.find((t) => t.id === "emperor" && (t.alive || e.dowager?.queue.some((e) => e.kind === "successionChoice" && e.deceased && e.deceasedName === t.name))), eu = (e) => e.p.children.find((t) => t.id === e.dowager?.emperorChild) || (e.dowager?.otherPrinces || []).find((t) => t.id === e.dowager?.emperorPrince), tu = (e, t) => e.p.months - t.month, nu = (e) => e.npcs.filter((e) => e.alive && !e.innerExiled && !e.departure && e.roleClass === "consort" && e.dowagerCourt), ru = (e) => B(e) && $l(e)?.ageMonths > 192, iu = (e) => e.p.innerCourt?.staff || [], au = (e) => new Set([
	e.p.name,
	...e.npcs.map((e) => e.name),
	...e.p.children.map((e) => e.name),
	...(e.dowager?.arrivals || []).map((e) => e.npc.name),
	...e.dowager?.generatedNames || []
]);
function ou(e, t = "female") {
	let n = e.dowager, r = `dh-${++n.serial}`, i = st((t) => L(e, t), {
		gender: t,
		used: au(e)
	});
	(n.generatedNames ??= []).push(i);
	let [a, o] = L(e, Kl), s = st((t) => L(e, t), {
		gender: "male",
		surname: ot(i),
		used: au(e)
	}), c = L(e, Yl);
	return {
		id: r,
		name: i,
		gender: t,
		age: I(e, 18, t === "male" ? 28 : 25),
		ageMonths: 0,
		kindness: I(e, 20, 90),
		rivalry: I(e, 0, 20),
		children: [],
		father: `${a} ${s} · ${o}`,
		fatherRole: a,
		fatherName: s,
		fatherGrade: o,
		birth: L(e, ["Đích nữ", "Thứ nữ"]),
		talent: L(e, t === "male" ? Xl[c] : ql),
		personality: L(e, Jl),
		job: c,
		appearance: {
			...Qs(e),
			robe: L(e, An.filter((e) => e.type === "robe" && e.id.startsWith("robe-"))).id,
			ornament: "hair-12"
		},
		portrait: t === "male" ? `assets/dowager-grooms/${String(I(e, 1, 30)).padStart(2, "0")}.webp` : null,
		bond: 0,
		alive: !0,
		met: !0,
		talked: !0
	};
}
function su(e, t = I(e, 0, 7)) {
	let n = ou(e);
	return n.ageMonths = n.age * 12, n.roleClass = "consort", n.courtRank = t, n.serviceRank = 0, n.role = Tc(e, t, n.id), n.dowagerCourt = !0, n;
}
function cu(e, t, n, r = "", i = {}) {
	let a = {
		id: ++e.dowager.serial,
		kind: t,
		title: n,
		text: r,
		...i
	};
	return e.dowager.queue.push(a), a;
}
function lu(e) {
	return e.dowager?.queue[0] || null;
}
function uu(e) {
	return e.p.alive ? e.result?.petSacrifice ? "result" : e.notices.some((e) => e.kind === "fantasy-pet") ? "rewards" : wf(e) || lu(e) ? "dowager" : e.tea ? "tea" : e.wishingPool ? "wishing-pool" : e.exam ? "exam" : e.decree ? "decree" : e.result ? "result" : e.notices.some((e) => e.kind === "npc-rank-decree") ? "npc-rank-decree" : e.notices.length ? "rewards" : e.p.innerCourt?.pending ? "inner-court" : null : e.dowager.decreeRead ? e.result ? "result" : e.notices.length ? "rewards" : "death" : "dowager";
}
function du(e) {
	if (e.world ??= {
		month: -1,
		positions: {},
		residents: {}
	}, e.world.positions ??= {}, e.world.residents ??= {}, !e.p.palace) {
		let t = li.find((t) => t.id === "phoenix" && (!e.world.residents[t.id] || !e.npcs.some((n) => n.id === e.world.residents[t.id] && n.alive))) || li.find((t) => t.residence && (!e.world.residents[t.id] || !e.npcs.some((n) => n.id === e.world.residents[t.id] && n.alive)));
		t && (e.p.palace = t.id);
	}
	e.p.palace && (e.world.residents[e.p.palace] = "player");
	for (let t of iu(e)) t.id.startsWith("staff-") && (t.id = t.id.replace("staff-", "servant-"), t.portrait ??= t.portraitIndex, t.train ??= -1, t.reward ??= -1, t.serviceSince ??= e.dowager.started);
}
function fu(e, t, n, r = {}) {
	return z(e, n, "family"), cu(e, "notice", t, n, r);
}
function pu(e) {
	return `Hoàng đế trầm ngâm xem lại đánh giá của mẫu hậu. Sau một hồi suy xét, người quyết định chọn ${e.name} làm Hoa khôi.`;
}
function mu(e) {
	for (let t of [
		"event",
		"story",
		"result",
		"exam",
		"mini",
		"decree",
		"pendingTitle",
		"visit",
		"coronation",
		"festival",
		"fashion",
		"guqin",
		"caro",
		"lake",
		"imperialNight",
		"imperialSecret",
		"favoredRoute",
		"tea",
		"sisterEvent",
		"adoptionChoice",
		"dateScene",
		"wishingPool"
	]) e[t] = null;
	e.sideEvents = [], e.notices = [], e.courtCeremonies = [];
}
function hu(e, { successor: t = e.dynasty?.successor, text: n = "" } = {}) {
	if (B(e)) return { ok: !0 };
	let r = e.p.children.find((e) => e.id === t?.child), i = $l(e) || e.npcs.find((e) => e.id === "emperor"), a = r ? tu(e, r) : t?.ageMonths ?? 216, o = ot(i?.name || t?.name || "Triệu Minh Đức"), s = r ? `${o} ${at(r.name)}` : t?.name || st((t) => L(e, t), {
		gender: "male",
		surname: o,
		used: au(e)
	});
	for (let t of e.p.children) t.royal !== !1 && !t.adoption && !t.deposedRoyal && (t.father ??= i?.name, t.name = `${o} ${at(t.name)}`);
	e.dowager = {
		active: !0,
		serial: 0,
		queue: [],
		arrivals: [],
		wardrobeGifts: [],
		started: e.p.months,
		handledMarriages: [],
		festivals: {},
		formerCourt: [],
		emperorChild: r?.id || null,
		royalSurname: o,
		lateEmperor: i?.name
	}, mu(e);
	for (let t of e.npcs) t.roleClass === "consort" && t.alive && (e.dowager.formerCourt.push({ ...t }), t.alive = !1, t.departure = "An trí rời cung");
	let c = {
		...i,
		id: "emperor",
		name: s,
		alive: !0,
		ageMonths: a,
		age: Math.floor(a / 12),
		bond: 60,
		met: !0,
		talked: !0,
		role: "Hoàng đế",
		portraitVariant: 0
	};
	if (e.npcs = e.npcs.filter((e) => e.id !== "emperor"), e.npcs.push(c), r && (r.title = "Hoàng đế", r.milestones ??= []), e.p.alive = !0, e.p.death = null, e.p.rankTitle = e.p.rankTitle?.includes("Thái Hậu") ? e.p.rankTitle : "Thánh Mẫu Hoàng Thái Hậu", e.p.role = "consort", e.p.prison = 0, e.p.coldPalace = null, e.p.coldPalaceUntil = null, e.p.actions = 5, a >= 192) for (let t = 0; t < 8; t++) e.npcs.push(su(e));
	return e.dynasty ??= {}, e.dynasty.death = null, e.dynasty.successor = {
		name: s,
		child: r?.id || null,
		month: e.p.months
	}, du(e), Yc(e), Cf(e), Xi(e), fu(e, "Triều đại đổi thay", `${n || `Tân đế ${s} đăng cơ, kính tôn ${e.p.name} làm ${e.p.rankTitle}.`} Các phi tần tiền triều được an trí rời cung. Cung nữ tiếp tục hầu việc. ${a < 192 ? "Tân đế chưa đủ 16 tuổi, hậu cung chưa nạp phi tần." : "Tân triều tuyển trạch phi tần mới."}`), vp(e), { continued: !0 };
}
function gu(e) {
	return [
		$l(e),
		...e.p.children.filter((t) => t.alive !== !1 && !t.exiled && !t.hiddenOutside && t.id !== e.dowager.emperorChild).map((e) => ({
			...e,
			isChild: !0
		})),
		...nu(e)
	].filter((t) => el(e, t));
}
var _u = (e) => el(e, $l(e));
function vu(e, t) {
	let n = $c(e, t), r = n < 72 ? "“Mẫu hậu, con nhớ người. Người kể chuyện cho con nghe nhé.”" : n < 144 ? "“Mẫu hậu, hôm nay con đã học được một bài mới. Con muốn kể cho người nghe.”" : n < 192 ? "“Mẫu hậu, con đến thăm người. Việc học còn nhiều điều khó, mong người chỉ bảo.”" : t.id === "emperor" ? "“Mẫu hậu, người hãy an tâm dưỡng sức. Việc triều chính đã có trẫm.”" : L(e, [
		"Kính chúc người phúc thọ an khang.",
		"Mang theo một nhành hoa mới nở, kể chuyện vui trong cung.",
		"Ngồi bên hiên trò chuyện, hỏi han giấc ngủ của người."
	]);
	return `${t.name} đến thỉnh an. ${r}`;
}
function yu(e) {
	let t = e.dowager;
	if (t) {
		t.queue = t.queue.filter((t) => !(t.kind === "banishment" && !_u(e)) && !(t.kind === "notice" && [
			"Thỉnh an mẫu hậu",
			"Một bát canh ấm",
			"Lời nhắc trong cung"
		].includes(t.title) && t.person && !el(e, t.person)));
		for (let n of t.queue) if (n.title === "Thỉnh an mẫu hậu" && n.person && $c(e, n.person) < 192 && (n.text = vu(e, n.person)), n.title === "Tâm tư sau rèm" && n.person) {
			let t = tl(e, n.person);
			t && (n.text = `${n.person.name} ${t[0]}.`);
		}
	}
}
function bu(e) {
	let t = e.dowager, n = Math.floor(e.p.months / 12);
	if (t.visitSchedule?.year === n) return t.visitSchedule;
	let r = I(e, 3, 4), i = [];
	function a(e, o) {
		if (e.length === r) {
			i.push(e);
			return;
		}
		for (let r = o; r < 12; r++) n * 12 + r - (t.lastVisitMonth ?? -100) > 1 && a([...e, r], r + 2);
	}
	a([], 0);
	let o = L(e, i);
	return t.visitSchedule = {
		year: n,
		months: o,
		soupMonth: F(e) < .5 ? L(e, o) : null
	};
}
function xu(e) {
	let t = e.dowager, n = L(e, e.p.children.filter((e) => e.alive !== !1 && !e.exiled && !e.hiddenOutside && e.id !== t.emperorChild)), r = [
		[
			"harvest",
			"Tin mùa màng",
			"Các địa phương báo lúa ngoài đồng đang tốt. Hộ bộ đang kiểm kê kho lương để dự phòng những nơi gặp thiên tai."
		],
		[
			"canal",
			"Tin từ công bộ",
			"Đoạn đê bị hư hỏng đã sửa xong. Hoàng đế yêu cầu quan địa phương kiểm tra lại trước mùa nước lớn."
		],
		[
			"school",
			"Tin học chính",
			"Một huyện xa mở thêm trường học. Hoàng đế chuẩn cấp sách vở cho những học trò nhà nghèo."
		],
		[
			"border",
			"Tin biên cương",
			"Trạm dịch mang tin quân sĩ đã nhận đủ áo ấm và lương thực. Triều đình tiếp tục giữ việc tuần phòng."
		],
		[
			"court",
			"Chuyện triều chính",
			"Hoàng đế cùng các đại thần bàn việc giảm sưu dịch. Tấu chương còn nhiều ý kiến, người dặn nội thị chuyển lời: việc dân cần xét cho thấu đáo."
		],
		[
			"exams",
			"Tin khoa cử",
			"Các quan khảo thí đang đối chiếu bài thi, che tên thí sinh để chấm công bằng. Hoàng đế căn dặn không được vì gia thế mà thiên vị."
		],
		[
			"justice",
			"Tin từ hình bộ",
			"Một vụ án tồn đọng được xét lại, người bị oan đã được trả tự do. Triều đình ban lệnh rà soát chứng cứ cẩn thận."
		],
		[
			"trade",
			"Chuyện ngoài kinh thành",
			"Thương thuyền cập bến mang theo hàng hóa mới. Giá gạo trong kinh đã ổn định, dân chúng bớt nhọc nhằn."
		],
		[
			"library",
			"Sách cũ trong cung",
			"Nữ quan tìm thấy một tập sách thất lạc trong thư các. Người dành buổi chiều đọc lại, sai chép những trang đã sờn."
		],
		[
			"garden",
			"Một ngày thanh tĩnh",
			"Khóm hoa bên cửa sổ vừa hé nụ. Người ngồi ngắm cảnh, nghe cung nhân đọc vài đoạn sách rồi nghỉ sớm."
		],
		[
			"letters",
			"Thư từ quê nhà",
			"Thư nhà báo mọi người vẫn bình an. Người sai gửi ít vải lụa, dặn gia nhân giữ hòa khí và chăm sóc người già."
		],
		[
			"household",
			"Việc trong cung",
			"Nữ quan dâng sổ kiểm kê đồ dùng. Người nhắc tiết kiệm những khoản phô trương, giữ phần cần thiết cho cung nhân."
		]
	];
	if (n && tu(e, n) < 72) {
		let t = tu(e, n) < 36;
		r.push([
			"child-play",
			"Chuyện của " + n.name,
			`${n.name} ${t ? "đang được nhũ mẫu chăm sóc, vui thích với món đồ chơi nhỏ bên giường." : "đang mải chơi trong vườn, vui vẻ khoe món đồ chơi mới với người hầu."}`,
			n
		]), r.push([
			"child-miss",
			"Tin từ " + n.name,
			`Nhũ mẫu bẩm rằng ${n.name} nhớ người, cứ ngóng về phía cửa mỗi khi nghe tiếng bước chân quen thuộc.`,
			n
		]);
	} else if (n) {
		let t = tu(e, n) >= 216;
		r.push([
			"child-letter",
			"Tin từ " + n.name,
			`${n.name} gửi thư kể chuyện thường ngày, nhắc lại một kỷ niệm thuở nhỏ và mong người giữ gìn sức khỏe.`,
			n
		]), r.push([
			"child-study",
			"Chuyện của " + n.name,
			t ? `${n.name} đang tìm đọc sử sách, gửi tới người một đoạn ghi chép còn nhiều điều muốn hỏi.` : `${n.name} được thầy khen đã tiến bộ trong việc học. Người đọc bản chép tay gửi tới, mỉm cười trước nét chữ còn non.`,
			n
		]), r.push([
			"child-charity",
			"Tin vui trong hoàng gia",
			t ? `${n.name} góp gạo giúp những gia đình gặp khó khăn, dặn người hầu không phô trương. Tin truyền vào cung khiến người vui lòng.` : `${n.name} biết nhường sách và đồ chơi cho các em nhỏ. Người nghe chuyện, sai nhắn lời khen.`,
			n
		]), n.married && r.push([
			"child-home",
			"Tin nhà của " + n.name,
			`${n.name} báo cuộc sống cùng ${n.spouse || "hôn phối"} vẫn hòa thuận. Hai người đang sửa lại thư phòng, hẹn khi xong sẽ gửi một bức họa về cung.`,
			n
		]);
	}
	if ($c(e, $l(e)) < 192) {
		let e = {
			canal: "Đoạn đê bị hư hỏng đã sửa xong. Các quan công bộ yêu cầu kiểm tra lại trước mùa nước lớn.",
			school: "Một huyện xa mở thêm trường học. Các quan học chính đang cấp sách vở cho những học trò nhà nghèo.",
			court: "Các đại thần đang bàn việc giảm sưu dịch và xem xét những tấu chương về đời sống dân chúng.",
			exams: "Các quan khảo thí đang đối chiếu bài thi, che tên thí sinh để chấm công bằng, không vì gia thế mà thiên vị."
		};
		for (let t of r) e[t[0]] && (t[2] = e[t[0]]);
	}
	let i = t.recentNews || [], a = L(e, r.filter(([e]) => !i.includes(e)));
	t.recentNews = [...i, a[0]].slice(-6), fu(e, a[1], a[2], {
		monthlyKind: "news",
		newsId: a[0],
		...a[3] ? { person: {
			...a[3],
			isChild: !0
		} } : {}
	});
}
function Su(e, t) {
	if (!B(e) || !e.p.alive) return { error: "Chưa ở chế độ thái hậu." };
	let n = e.dowager, r = $l(e), i = L(e, gu(e));
	if (![
		"banishment",
		"greeting",
		"soup",
		"news",
		"worry",
		"rebellion",
		"queen",
		"fashion",
		"newyear",
		"selection"
	].includes(t)) return { error: "Sự kiện không hợp lệ." };
	if (t === "news" && xu(e), t === "banishment") {
		if (!_u(e)) return { error: "Hoàng nhi chưa đủ 3 tuổi để ban chiếu rời cung." };
		if (!n.displeasedUnlocked) return { error: "Chưa có sự kiện làm giảm thiện cảm với hoàng nhi." };
		cu(e, "banishment", "Chiếu chỉ rời cung", L(e, ["temple", "tomb"])), Ce(e, r, "banishment");
	}
	if (t === "greeting" && (i ? cu(e, "notice", "Thỉnh an mẫu hậu", vu(e, i), { person: i }) : xu(e)), t === "soup") {
		let t = L(e, [...gu(e), ...e.npcs.filter((t) => t.alive && !t.innerExiled && !t.departure && t.serviceRank === 3 && el(e, t))]);
		if (!t) xu(e);
		else {
			let n = I(e, 1, 3);
			e.p.health = Math.min(100, e.p.health + n), fu(e, "Một bát canh ấm", `${t.name} ${$c(e, t) < 72 ? "cùng nhũ mẫu mang canh bổ tới; nhũ mẫu đỡ bát và thử độ ấm." : "dâng canh bổ, tự tay thử độ ấm."} Sức khỏe +${n}.`, {
				person: t,
				effect: `Sức khỏe +${n}`
			});
		}
	}
	if (t === "worry") {
		let t = L(e, e.p.children.filter((e) => e.alive !== !1 && !e.exiled)), n = I(e, 1, 3);
		e.p.health = Math.max(0, e.p.health - n), fu(e, "Chuyện khiến người phiền lòng", L(e, [
			t ? `${t.name} bị cảm, người thao thức lo lắng.` : $c(e, r) < 192 ? "Hoàng nhi ngủ không yên, người lo lắng sai nhũ mẫu chăm nom." : "Hoàng đế làm việc thâu đêm, người lo cho long thể.",
			"Các cung nhân tranh cãi chuyện cấp phát than mùa lạnh, khiến người nhọc lòng phân xử.",
			"Tin gia tộc bất hòa truyền đến, người buồn đến mất ngủ.",
			"Mưa kéo dài làm dân chúng mất mùa, người lo cho bách tính."
		]) + ` Sức khỏe −${n}.`, { effect: `Sức khỏe −${n}` });
	}
	if (t === "rebellion") {
		let t = L(e, e.p.children.filter((t) => t.gender === "Hoàng tử" && t.alive !== !1 && !t.exiled && t.royal !== !1 && !t.consortChild && t.successionEligible !== !1 && t.id !== n.emperorChild && tu(e, t) >= 216));
		if (!t) return { error: "Chưa có hoàng tử trưởng thành khác để xảy ra biến cố." };
		cu(e, "rebellion", "Huynh đệ tranh ngôi", `${t.name} muốn đoạt ngôi của ${r.name}. Mẫu hậu sẽ định đoạt thế nào?`, {
			child: t.id,
			person: {
				...t,
				isChild: !0
			}
		});
	}
	if (t === "queen") {
		if (!ru(e) || nu(e).some((e) => e.courtRank === 9)) return { error: "Chưa đủ điều kiện lập hậu." };
		let t = L(e, nu(e));
		if (!t) return { error: "Hậu cung chưa có ứng viên." };
		cu(e, "queen", "Xin mẫu hậu định đoạt", `Hoàng đế muốn lập ${t.name} làm Hoàng hậu.`, {
			npc: t.id,
			person: t
		});
	}
	if (t === "fashion") {
		if (!ru(e) || nu(e).length < 8) return { error: "Cần tân đế trên 16 tuổi và ít nhất 8 phi tần dự thi." };
		cu(e, "fashionInvite", "Lời mời chấm hoa khôi", "“Mẫu hậu, xin người đến dự và xếp hạng tám giai nhân năm nay.”");
	}
	if (t === "newyear" && cu(e, "newyearInvite", "Chúc phúc đầu xuân", "Người có cho cung nhân vào chúc phúc không?"), t === "selection") {
		if (!ru(e)) return { error: "Tân đế phải trên 16 tuổi mới được tuyển tú." };
		cu(e, "selectionInvite", "Tuyển tú tân triều", "Hoàng đế mời mẫu hậu dự chấm sáu bài họa, tuyển người vào hậu cung.");
	}
	return { ok: !0 };
}
function Cu(e) {
	for (let t of e.p.children) {
		if (t.alive === !1 || t.exiled || t.deposedRoyal || t.royal === !1 || t.consortChild || t.id === e.dowager.emperorChild || tu(e, t) < 72) continue;
		let n = t.gender === "Hoàng tử";
		if (n ? t.title !== "Hoàng tử" : t.gender !== "Công chúa" || t.titleHonorific) continue;
		n && (t.title = gl(t, F(e), !0)), t.titleHonorific = L(e, vl(e.p.children, t));
		let r = _l(t);
		(t.milestones ??= []).push({
			month: e.p.months,
			title: "Sắc phong " + r
		}), fu(e, "Chiếu sắc phong hoàng tự", `${t.name} được ban tước ${r} khi ${Math.floor(tu(e, t) / 12)} tuổi.`, {
			child: t.id,
			person: {
				...t,
				isChild: !0
			}
		});
	}
}
function wu(e) {
	if (!B(e) || !e.p.alive) return { error: "Kiếp sống chưa thể tiếp tục." };
	if (lu(e) || wf(e)) return { error: "Hãy khép các sự kiện đang chờ." };
	if (e.tea || e.exam || e.wishingPool || e.decree || e.result || e.notices.length || e.p.innerCourt?.pending) return { error: "Hãy hoàn thành việc đang làm trước khi sang tháng." };
	Zi(e);
	let t = e.dowager, n = e.p;
	n.months++, n.ageMonths++, ea(e), n.actions = 5, n.silver += 150, Se(e);
	for (let t of e.npcs.filter((e) => e.alive)) t.ageMonths = (t.ageMonths ?? t.age * 12) + 1, t.age = Math.floor(t.ageMonths / 12);
	Bl(e), Vl(e), Hl(e);
	let r = ep(e);
	if (r?.death) {
		let r = L(e, [
			"Hiếu Từ Đoan Ý",
			"Từ Huệ Chiêu Ninh",
			"Hiếu Đức An Hòa",
			"Từ Thánh Khang Ninh"
		]) + " Hoàng Thái Hậu";
		return t.queue = [], t.posthumous = r, t.decree = `Cáo cùng thiên hạ: ${n.name} băng thệ sau cơn khó sinh, hưởng thọ ${Math.floor(n.ageMonths / 12)} tuổi. Kính dâng thụy hiệu ${r}.`, t.decreeRead = !1, {
			ended: !0,
			death: !0
		};
	}
	if (Bf(e), r?.rescued) return {
		ok: !0,
		rescued: !0
	};
	for (let r of t.arrivals.filter((e) => e.month <= n.months)) e.npcs.push(r.npc), fu(e, "Tú nữ nhập cung", `${r.npc.name} vào cung, nhận chức ${r.npc.role}.`, { person: r.npc });
	t.arrivals = t.arrivals.filter((e) => e.month > n.months);
	for (let r of t.wardrobeGifts.filter((e) => e.month <= n.months)) {
		let t = e.npcs.find((e) => e.id === r.npc && e.alive && !e.innerExiled && !e.departure);
		t && (t.appearance.robe = r.robe, t.imperialGift = !0, fu(e, "Y phục ngự thưởng", `${t.name} đã mặc y phục người ban.`, { person: t }));
	}
	t.wardrobeGifts = t.wardrobeGifts.filter((e) => e.month > n.months);
	for (let r of n.children) {
		if (r.alive === !1 || r.exiled || r.hiddenOutside || r.id === t.emperorChild || r.married || t.handledMarriages.includes(r.id)) continue;
		let n = tu(e, r);
		n < 216 || (t.handledMarriages.push(r.id), cu(e, "marriageInvite", r.consortChild ? "Con đến tuổi thành hôn" : "Hoàng tự đến tuổi thành hôn", `${r.name} ${n === 216 ? "vừa tròn 18 tuổi" : "đã trưởng thành, hiện " + Math.floor(n / 12) + " tuổi và chưa thành hôn"}. Người có muốn tham gia chọn hôn sự cho con?`, {
			child: r.id,
			person: {
				...r,
				isChild: !0
			}
		}));
	}
	Cu(e), jl(e), gc(e);
	let i = I(e, 1, n.ageMonths >= 720 ? 3 : 2);
	n.health = Math.max(0, n.health - i);
	let a = _c(e, Yu);
	if (a) return {
		...a,
		ended: a.death
	};
	if (n.ageMonths >= 720 && F(e) < Math.min(.08, .003 + (n.ageMonths - 720) / 12e3)) return Yu(e);
	let o = bu(e), s = n.months % 12, c = o.months.includes(s) ? o.soupMonth === s ? "soup" : "greeting" : F(e) < Gl.worry ? "worry" : "news", l = t.queue.length;
	Su(e, c);
	for (let e of t.queue.slice(l)) e.monthlyKind ??= c;
	if (t.queue.slice(l).some((e) => ["greeting", "soup"].includes(e.monthlyKind)) && (t.lastVisitMonth = n.months), n.health <= 0) return Yu(e, n.illness ? "disease" : "exhaustion");
	let u = Math.floor(n.months / 12) + 1, d = n.months % 12 + 1;
	return d === 1 && Su(e, "newyear"), d === 6 && Su(e, "fashion"), d === 3 && u % 3 == 0 && Su(e, "selection"), F(e) < Gl.rebellion && Su(e, "rebellion"), F(e) < Gl.queen && Su(e, "queen"), _u(e) && t.displeasedUnlocked && F(e) < Gl.banishment && Su(e, "banishment"), tp(e), { ok: !0 };
}
function Tu(e) {
	if (!B(e) || !e.p.alive || uu(e) || e.p.actions < 1) return { error: "Chưa thể mời y quan." };
	if (e.p.actions--, F(e) < Gl.doctor) {
		let t = I(e, 2, 5), n = !!e.p.illness;
		e.p.health = Math.min(100, e.p.health + t), n && (e.p.illness = null, e.p.counters.recoveries++), fu(e, "Y quan thăm khám", `Thuốc có hiệu quả, sức khỏe +${t}.${n ? " Cơn bệnh đã được chữa khỏi." : ""} Không tốn bạc.`, { effect: `Sức khỏe +${t}` });
	} else fu(e, "Y quan thăm khám", e.p.ageMonths >= 480 ? "Do tuổi tác ngày một cao, thuốc chưa giúp sức khỏe tiến triển." : "Cơ thể chưa hợp thuốc, sức khỏe không có tiến triển.");
	return { ok: !0 };
}
function Eu(e) {
	let t = e.role?.split(" · ")[0];
	return (e.id === "emperor" ? 1e3 : t === "Thái Thượng Hoàng" ? 900 : t === "Quốc công" ? 450 : ca(e)) - (e.demotions || 0);
}
function Du(e, t) {
	return e.npcs.filter((n) => n.alive && !n.innerExiled && !n.departure && (!n.pactPet || ne(e, n)) && n.gender === t).sort((e, t) => Eu(t) - Eu(e) || e.name.localeCompare(t.name, "vi"));
}
function Ou(e) {
	return Math.min(.95, .35 + (e.rarity ?? 0) * .12);
}
function ku(e) {
	return Math.min(.95, .35 + (e.rarity ?? 0) * .1 + (e.stats?.skill ?? 0) * .003);
}
function Au(e) {
	return !B(e) || !e.p.alive ? "Chưa thể trò chuyện." : uu(e) || e.p.innerCourt?.pending ? "Hãy hoàn thành việc đang chờ." : e.p.actions < 1 ? "Đã hết thể lực trong tháng." : null;
}
function ju(e, t) {
	return Au(e) || (t ? t.task === e.p.months ? "Đã sai việc tháng này" : t.loyalty <= 50 ? "Cần trung thành trên 50" : null : "Chưa chọn nô bộc.");
}
function Mu(e, t, n) {
	let r = e.npcs.find((e) => e.id === t && e.alive && !e.innerExiled && !e.departure), i = iu(e).find((e) => e.id === n), a = ju(e, i);
	if (a) return { error: a };
	if (!r) return { error: "Người nhận không còn ở trong cung." };
	if (e.p.visited.includes(t + ":gift")) return { error: "Tháng này đã ban tặng người này." };
	let o = r.bond, s = F(e) < ku(i), c = s ? I(e, 2, 6 + i.rarity * 2 + Math.floor(i.stats.skill / 20)) : -I(e, 1, 6);
	e.p.actions--, i.task = e.p.months, e.p.visited.push(t + ":gift"), r.met = !0, r.talked = !0, r.id === "emperor" && c < 0 ? Wl(e, -c, "Lễ vật khiến hoàng nhi phật ý") : r.bond = Math.max(-100, Math.min(100, o + c));
	let l = r.bond - o, u = `${r.id === "emperor" ? "Thiện cảm với hoàng nhi" : "Thiện cảm"} ${l > 0 ? "+" : l < 0 ? "−" : ""}${Math.abs(l)}`;
	return fu(e, "Lễ vật ban tặng", ($c(e, r) < 36 ? s ? `${i.name} chuẩn bị món quà hợp tuổi. ${r.name} vui vẻ đón lấy, nhũ mẫu thay mặt tạ ơn.` : `${i.name} chọn món quà chưa hợp tuổi. ${r.name} không mấy hứng thú, nhũ mẫu nhẹ nhàng dỗ dành.` : s ? L(e, [
		`${i.name} chuẩn bị lễ vật tinh tế, chọn đúng sở thích của ${r.name}. Người nhận vui lòng tạ ơn.`,
		`${i.name} sắp xếp quà chu đáo, lời trình bày vừa phải. ${r.name} cảm kích trước ân ban.`,
		`${i.name} tìm được món quà hợp ý ${r.name}, gói ghém cẩn thận rồi kính cẩn dâng lên.`
	]) : L(e, [
		`${i.name} chọn lễ vật không hợp ý ${r.name}. Người nhận vẫn tạ ơn, nhưng trong lòng có phần thất vọng.`,
		`${i.name} sơ suất trong việc chuẩn bị, khiến ${r.name} hiểu lầm tâm ý của người.`,
		`${i.name} trình bày lễ vật thiếu khéo léo. ${r.name} nhận quà mà không giấu được vẻ phật lòng.`
	])) + " " + u + ".", {
		person: r,
		effect: u,
		bondBefore: o,
		bondAfter: r.bond,
		bondGain: l
	}), {
		ok: !0,
		change: l
	};
}
function Nu(e, t) {
	let n = Au(e), r = e.npcs.find((e) => e.id === t && e.alive && !e.innerExiled && !e.departure);
	if (n) return { error: n };
	if (!r) return { error: "Người này không còn ở trong cung." };
	if (e.p.visited.includes(t + ":chat")) return { error: "Tháng này đã trò chuyện với người này." };
	e.p.actions--, e.p.visited.push(t + ":chat"), r.met = !0, r.talked = !0;
	let i = r.bond;
	r.bond = Math.min(100, r.bond + I(e, 2, 5));
	let a = $c(e, r);
	if (a < 36) {
		let t = r.bond - i;
		return fu(e, "Bên hoàng nhi", `${r.name} được nhũ mẫu bế tới. Người dành thời gian ôm ấp, dỗ dành và chơi cùng con.`, {
			person: r,
			effect: `Thiện cảm với hoàng nhi +${t}`,
			bondBefore: i,
			bondAfter: r.bond,
			bondGain: t
		}), {
			ok: !0,
			change: t
		};
	}
	let o = L(e, a < 72 ? ["Mẫu hậu, con nhớ người. Người chơi cùng con nhé.", "Con muốn nghe mẫu hậu kể chuyện."] : a < 144 ? ["Hôm nay con học được một bài mới, mẫu hậu nghe con kể nhé.", "Con đã cố gắng học ngoan, mẫu hậu có vui không?"] : a < 192 ? ["Con còn nhiều điều chưa hiểu, mong mẫu hậu chỉ bảo.", "Con muốn học cách gánh vác trách nhiệm để mẫu hậu yên lòng."] : r.id === "emperor" ? [
		"Mẫu hậu cho gọi, trẫm liền tới. Người có điều gì muốn dặn dò?",
		"Mấy hôm nay triều chính bận rộn, trẫm chưa kịp hầu chuyện mẫu hậu. Mong người đừng trách.",
		"Mẫu hậu hãy an tâm dưỡng sức. Chuyện triều đình trẫm sẽ cân nhắc cẩn thận, không phụ lời người dạy."
	] : r.gender === "female" ? r.roleClass === "consort" ? [
		"Thần thiếp kính chào mẫu hậu. Được người triệu kiến là phúc của thần thiếp, xin người chỉ dạy.",
		"Thần thiếp gần đây học cách coi sóc cung nhân. Nếu có chỗ chưa chu toàn, mong mẫu hậu dạy bảo.",
		"Thần thiếp xin nghe lời mẫu hậu, giữ hòa khí trong hậu cung để hoàng thượng an tâm việc nước."
	] : [
		"Nô tỳ kính chào thái hậu. Công việc đã được thu xếp, xin chờ người phân phó.",
		"Nô tỳ đã ghi chép việc trong cung, xin trình thái hậu xem xét.",
		"Được thái hậu hỏi han, nô tỳ cảm kích. Nô tỳ nhất định tận tâm hầu việc."
	] : cf(r) ? [
		"Được ở bên người hôm nay, lòng ta đã nhẹ đi nhiều. Người có muốn nghe một câu chuyện ngoài cung?",
		"Ta vừa đọc được một bài thơ, muốn cùng người ngắm trăng rồi đọc lại.",
		"Người có tâm sự gì, xin cứ nói. Ta ở đây lắng nghe."
	] : r.id === "physician" || /Thần y|Y quan/.test(r.role) ? ["Thần kính chào thái hậu. Người gần đây ngủ có yên giấc không? Thần xin nghe người kể để tiện chăm sóc.", "Thần đã xem lại các phương thuốc. Việc dưỡng thân cần điều độ, mong thái hậu đừng quá lo nghĩ."] : r.id === "general" || /Tướng/.test(r.role) ? ["Thần phụng triệu vào cung. Việc quân đã có người trông coi, xin thái hậu an tâm.", "Quân sĩ vẫn chuyên cần luyện tập. Thần ghi nhớ lời thái hậu: giữ yên bờ cõi cũng là giữ yên lòng dân."] : r.id === "prince" || /vương/i.test(r.role) ? ["Thần kính chào thái hậu. Hôm nay được người gọi tới, thần xin thưa chuyện trong tông thất.", "Thần sẽ giữ lễ nghĩa trong hoàng tộc, không để thái hậu phải nhọc lòng."] : [
		"Thần phụng triệu yết kiến thái hậu. Người muốn hỏi việc gì, thần xin bẩm rõ.",
		"Triều đình đang bàn việc dân sinh. Thần xin thuật lại những điều đã được công bố để thái hậu an lòng.",
		"Thần ghi nhớ lời thái hậu căn dặn, làm việc phải cẩn trọng, không phụ lòng bách tính."
	]), s = r.bond - i;
	return fu(e, "Trò chuyện", `${r.name} ${a < 192 ? "đến bên người" : "phụng triệu vào điện"}. “${o}”`, {
		person: r,
		effect: `${r.id === "emperor" ? "Thiện cảm với hoàng nhi" : "Thiện cảm"} +${s}`,
		bondBefore: i,
		bondAfter: r.bond,
		bondGain: s
	}), {
		ok: !0,
		change: s
	};
}
function Pu(e, t, n, r, i = "light") {
	let a = iu(e).find((e) => e.id === t), o = e.npcs.find((e) => e.id === n && e.alive);
	if (ju(e, a) || !o) return { error: "Cần thuộc hạ trung thành trên 50, chưa sai việc tháng này và còn thể lực." };
	if (o.innerExiled || o.departure || !["punish", "spy"].includes(r) || r === "punish" && o.gender !== "female" && !cf(o) && !Xd.includes(o.id)) return { error: "Không thể sai việc với người này." };
	if (![
		"light",
		"heavy",
		"discipline",
		"salary"
	].includes(i)) return { error: "Hình phạt không phù hợp." };
	let s = i === "heavy" || i === "discipline" && o.gender === "male";
	if (e.p.actions--, a.task = e.p.months, r === "punish") if (F(e) < Gl.punishment) {
		if (o.gender === "male") return fu(e, "Răn dạy nội điện", qf(e, o, s ? "heavy" : "light"), { person: o }), { ok: !0 };
		if (o.bond = Math.max(-100, o.bond - 15), s) {
			let t = o.roleClass === "consort" && o.dowagerCourt;
			o.innerExiled = !0, delete o.innerExileUntil, o.innerDeparture = t ? "cold-palace" : "expelled", t || (o.departure = "Bị phạt đánh và đuổi khỏi cung");
			for (let [t, n] of Object.entries(e.world.residents)) n === o.id && delete e.world.residents[t];
			delete e.world.positions[o.id], e.courtCeremonies = e.courtCeremonies.filter((e) => e.npc !== o.id), e.coronation?.npc === o.id && (e.coronation = null), fu(e, t ? "Chiếu phạt lãnh cung" : "Chiếu đuổi khỏi cung", `${o.name} bị phạt đánh và ${t ? "đưa vào lãnh cung" : "đuổi khỏi cung"}.`, { person: o });
		} else o.punishedUntil = e.p.months + 3, fu(e, "Răn dạy hậu cung", `${o.name} bị cấm túc và chép phạt cung quy trong 3 tháng.`, { person: o });
	} else Wl(e, 5, "Hoàng nhi bênh vực người bị trừng phạt"), fu(e, "Tân đế can gián", `“Mẫu hậu, xin đừng lạm quyền.” Hoàng đế bênh vực ${o.name}, không chấp thuận hình phạt. Thiện cảm với hoàng nhi −5.`, {
		person: $l(e),
		effect: "Thiện cảm với hoàng nhi −5"
	});
	else if (F(e) >= Ou(a)) fu(e, "Chưa dò được tâm tư", $c(e, o) < 36 ? `${a.name} chưa hỏi được nhũ mẫu về sinh hoạt của hoàng nhi.` : `${a.name} trở về tay không. Đối phương giữ kín suy nghĩ của mình.`, { person: o });
	else {
		let t = L(e, nu(e)), n = o.id === "emperor" ? [
			"đang chuyên tâm việc nước",
			"lo lắng chuyện biên cương",
			"muốn mẫu hậu nghỉ ngơi nhiều hơn",
			t ? `đang say mê ${t.name}` : "chưa nghĩ đến việc hậu cung",
			"mong có người hiểu những khó khăn trên ngôi vua"
		] : o.roleClass === "consort" ? [
			"kính mến người, muốn học cách quản gia",
			"e ngại bị người trách phạt",
			"thầm oán người thiên vị cung khác",
			"mong được hoàng đế để mắt đến",
			"muốn xin về thăm mẹ đang đau yếu",
			"lo địa vị không vững, đang tìm người nương tựa",
			"thích y phục ngự thưởng nhưng không dám xin",
			"muốn sống yên ổn, tránh mọi tranh chấp"
		] : [
			"mong được tăng bổng lộc để gửi về nhà",
			"muốn được nghỉ vài ngày thăm cha mẹ",
			"kính trọng người vì đối đãi công bằng",
			"sợ bị điều sang cung khác",
			"mong được thăng chức",
			"đang nhớ người thân ở quê"
		], r = tl(e, o);
		o.thought = r ? L(e, r) : o.gender === "male" && o.id !== "emperor" ? Gf(e, o) : L(e, n), fu(e, "Tâm tư sau rèm", `${o.name} ${o.thought}.`, { person: o });
	}
	return { ok: !0 };
}
function Fu(e, t) {
	let n = t.gender === "Hoàng tử" ? "female" : "male", r = [];
	for (let t = 0; t < 3; t++) {
		let t = ou(e, n);
		if (n === "male") {
			let n = I(e, 1, 30);
			for (; r.some((e) => e.portrait.endsWith("/" + String(n).padStart(2, "0") + ".webp"));) n = n % 30 + 1;
			t.portrait = `assets/dowager-grooms/${String(n).padStart(2, "0")}.webp`;
		}
		r.push(t);
	}
	return r;
}
function Iu(e, t, n) {
	t.married = !0, t.spouse = n.name, t.spouseInfo = n, t.milestones ??= [], t.milestones.push({
		month: e.p.months,
		title: "Thành hôn với " + n.name
	}), fu(e, "Hỷ sự trong hoàng gia", `${t.name} kết duyên cùng ${n.name}.`, {
		person: n,
		child: t.id
	});
}
function Lu(e, t) {
	let n = t?.spouseInfo;
	if (!t?.married || !n) return;
	let r = e.npcs.find((e) => e.id === (t.spouseCourtNpc || n.id));
	if (t.spouseCourtNpc) {
		r && (t.spouseInfo = r);
		return;
	}
	if (n.gender !== "female" || n.alive === !1 || !n.appearance) return;
	if (r?.alive === !1 || r?.dowagerCourt) {
		t.spouseCourtNpc = r.id, t.spouseInfo = r;
		return;
	}
	let i = r || {
		...n,
		appearance: { ...n.appearance }
	}, a = t.milestones?.find((e) => e.title === "Thành hôn với " + n.name)?.month ?? e.p.months;
	r || (i.ageMonths = (n.ageMonths > 0 ? n.ageMonths : n.age * 12) + Math.max(0, e.p.months - a)), i.age = Math.floor(i.ageMonths / 12), i.courtRank = nu(e).some((e) => e.courtRank === 9) || F(e) < .5 ? 7 : 9, i.role = Tc(e, i.courtRank, i.id), i.roleClass = "consort", i.serviceRank = 0, i.dowagerCourt = !0, i.alive = !0, i.met = !0, i.talked = !0, i.royalSpouseOf = t.id, r || e.npcs.push(i), t.spouseCourtNpc = i.id, t.spouseInfo = i, e.world.month = -1, i.courtRank === 9 && (e.dowager.queue = e.dowager.queue.filter((e) => e.kind !== "queen")), fu(e, i.courtRank === 9 ? "Đại lễ lập hậu" : "Đại lễ sắc phong", `${i.name}, hôn phối của ${t.name}, được đón vào cung và sắc phong làm ${i.role}.`, {
		person: i,
		cg: "throne"
	});
}
function Ru(e, t, { outside: n = !1, deceased: r = !1 } = {}) {
	let i = e.dowager, a = e.npcs.find((e) => e.id === "emperor"), o = eu(e), s = a.name;
	if (r ? (o && (o.alive = !1, o.title = "Tiên đế", o.deathMonth = e.p.months), (i.deceasedEmperors ??= []).push({
		...a,
		alive: !1,
		deathCause: "spirit",
		month: e.p.months
	})) : (o && (o.title = "Phế đế", o.deposedRoyal = !0), i.deposedEmperor = {
		...a,
		title: "Phế đế"
	}), t.title = "Hoàng đế", t.deposedRoyal = !1, n && (i.otherPrinces ??= [], i.otherPrinces.some((e) => e.id === t.id) || i.otherPrinces.push(t)), i.emperorChild = n ? null : t.id, i.emperorPrince = n ? t.id : null, i.displeasedUnlocked = !1, i.displeasedReason = null, i.displeasedMonth = null, i.exileEnding = !1, i.queue = i.queue.filter((e) => ![
		"banishment",
		"queen",
		"rebellion"
	].includes(e.kind) && !(e.child === t.id && ["marriageInvite", "marriageCandidates"].includes(e.kind))), a.alive = !0, a.health = 100, delete a.deathCause, a.bond = 60, a.name = t.name, a.ageMonths = tu(e, t), a.age = Math.floor(a.ageMonths / 12), a.aptitude = t.aptitude, e.dynasty.successor = {
		name: t.name,
		child: n ? null : t.id,
		prince: n ? t.id : null,
		month: e.p.months
	}, e.p.rankTitle = n || t.adoption ? "Mẫu Hậu Hoàng Thái Hậu" : "Thánh Mẫu Hoàng Thái Hậu", fu(e, "Ngôi báu đổi chủ", `${t.name} lên ngôi. ${r ? s + " đã băng hà." : s + " bị phế truất, trở thành Phế đế."} Người tiếp tục giữ ngôi ${e.p.rankTitle}.`, { person: a }), a.ageMonths < 192) {
		for (let t of nu(e)) i.formerCourt.push({ ...t }), t.alive = !1, t.departure = "An trí rời cung";
		i.arrivals = [], i.queue = i.queue.filter((e) => ![
			"fashionInvite",
			"fashionJudge",
			"selectionInvite",
			"selectionJudge"
		].includes(e.kind)), e.world.month = -1;
	} else Lu(e, t);
	Xi(e);
}
var zu = (e) => e.p.children.filter((t) => t.gender === "Hoàng tử" && t.alive !== !1 && !t.exiled && t.royal !== !1 && !t.consortChild && t.successionEligible !== !1 && t.id !== e.dowager.emperorChild);
function Bu(e) {
	let t = e.dowager, n = qu(e, t.formerCourt.filter((e) => e.roleClass === "consort")), r = qu(e, [
		0,
		1,
		2,
		3,
		4
	]);
	return Array.from({ length: 3 }, (i, a) => {
		let o = n[a % n.length];
		o || (o = {
			id: "former-mother-" + ++t.serial,
			name: st((t) => L(e, t), {
				gender: "female",
				used: au(e)
			}),
			role: Tc(e, 7),
			roleClass: "consort",
			age: 45
		}, t.formerCourt.push(o), n.push(o));
		let s = Math.floor((o.ageMonths || o.age * 12) / 12) + Math.floor((e.p.months - t.started) / 12), c = I(e, Math.min(12, Math.max(1, s - 16)), Math.max(1, Math.min(30, s - 16))), l = st((t) => L(e, t), {
			gender: "male",
			surname: t.royalSurname || ot(t.lateEmperor || $l(e).name),
			used: au(e)
		});
		return (t.generatedNames ??= []).push(l), {
			id: "dh-prince-" + ++t.serial,
			name: l,
			gender: "Hoàng tử",
			title: c >= 18 ? "Thân vương" : "Hoàng tử",
			month: e.p.months - c * 12,
			father: t.lateEmperor,
			mother: {
				id: o.id,
				name: o.name,
				role: o.role
			},
			portraits: [
				r[a],
				r[a],
				r[a],
				r[a]
			],
			aptitude: _i(F(e)),
			alive: !0,
			royal: !0,
			notBirthChild: !0,
			milestones: [],
			bond: 60
		};
	});
}
function Vu(e, t, n = !1) {
	let r = e.dowager, i = t.text === "temple";
	return r.queue = [], r.exileEnding = !0, r.decree = (n ? "Thế lực tập hợp không đủ, việc chống lại chiếu chỉ thất bại. " : "") + (i ? "Hoàng nhi ban chỉ đưa người lên chùa tu. Cửa cung khép lại, quãng đời còn lại gửi nơi tiếng chuông." : "Hoàng nhi ban chỉ đưa người đến trông coi hoàng lăng. Từ đây, người rời xa triều chính, sống bên lăng tẩm tiên đế."), Zc(e, i ? "imperialTemple" : "palaceRetirement", r.decree, { ignorePet: !0 }), { ended: !0 };
}
function Hu(e, t) {
	t.courtRank = 9, t.role = "Hoàng hậu", fu(e, "Đại lễ lập hậu", `${t.name} được sắc lập làm Hoàng hậu của tân triều.`, {
		person: t,
		cg: "throne"
	});
}
function Uu(e) {
	return e < 50 ? -1 : e < 60 ? 0 : e < 70 ? 1 : e < 80 ? 2 : e < 90 ? 3 : e < 96 ? 4 : 5;
}
function Wu(e) {
	let t = $l(e);
	if (!t || !t.alive || e.dowager.queue.some((e) => e.kind === "successionChoice" && e.deceased)) return !1;
	let n = zu(e).filter((e) => !e.deposedRoyal).sort((t, n) => tu(e, n) - tu(e, t)), r = !n.length, i = r ? Bu(e) : n.map((e) => ({ ...e }));
	e.dowager.queue = e.dowager.queue.filter((e) => ![
		"banishment",
		"queen",
		"rebellion"
	].includes(e.kind));
	let a = cu(e, "successionChoice", "Chọn người kế vị", `${t.name} đã băng hà. Người cùng các đại thần chọn một hoàng tử kế vị, ổn định triều chính.`, {
		outside: r,
		candidates: i,
		deceased: !0,
		deceasedName: t.name
	});
	e.dowager.queue = [a, ...e.dowager.queue.filter((e) => e !== a)], t.alive = !1, t.deathCause = "spirit", t.deathMonth = e.p.months;
	let o = eu(e);
	return o && (o.alive = !1, o.title = "Tiên đế", o.deathMonth = e.p.months), e.dynasty.lastSuccessionMonth = e.p.months, !0;
}
function Gu(e, t, n) {
	if (lu(e)?.kind === "banishment" && !_u(e)) return e.dowager.queue.shift(), {
		ok: !0,
		cancelled: !0
	};
	if (lu(e)?.kind === "banishment" && we(e, { onEmperorDeath: Wu }).length) return {
		ok: !0,
		retaliated: !0
	};
	let r = new Set(e.dowager?.queue.map((e) => e.id)), i = Ku(e, t, n);
	if (i?.error || we(e, { onEmperorDeath: Wu }), !i?.error && e.dowager) {
		let t = e.dowager.queue;
		e.dowager.queue = [...t.filter((e) => !r.has(e.id)), ...t.filter((e) => r.has(e.id))];
	}
	return i;
}
function Ku(e, t, n) {
	let r = lu(e);
	if (!r) return { error: "Không có sự kiện đang chờ." };
	let i = e.dowager, a = e.p.children.find((e) => e.id === r.child), o = e.npcs.find((e) => e.id === r.npc), s = () => i.queue.shift();
	if (r.kind === "fantasyJealousy" && ["dismiss", "refuse"].includes(t)) return Nl(e, t === "dismiss");
	if (r.kind === "consortRemarriage" && ["yes", "no"].includes(t)) return $f(e, t === "yes");
	if (r.kind === "banishment" && ["continue", "accept"].includes(t)) return Vu(e, r);
	if (r.kind === "banishment" && t === "resist") {
		if (F(e) >= gf(e)) return Vu(e, r, !0);
		let t = zu(e);
		return r.kind = "successionChoice", r.title = "Chọn người kế vị", r.outside = !t.length, r.candidates = t.length ? t.map((e) => ({ ...e })) : Bu(e), r.text = "Các đại thần hưởng ứng, chiếu chỉ rời cung được bãi bỏ. Người có thể chọn một hoàng tử lên ngôi, phế truất hoàng đế hiện tại.", { ok: !0 };
	}
	if (r.kind === "successionChoice" && t === "successor") {
		if (r.deceased && e.notices.some((e) => e.kind === "fantasy-pet" && e.person?.id === "emperor" && e.person.name === r.deceasedName)) return { error: "Hãy đọc tin băng hà trước khi chọn người kế vị." };
		let t = r.candidates.find((e) => e.id === n);
		if (!t) return { error: "Hoàng tử không nằm trong danh sách kế vị." };
		let i = r.outside ? t : zu(e).find((e) => e.id === n);
		return !i || i.alive === !1 || r.deceased && i.deposedRoyal ? { error: "Hoàng tử không còn đủ điều kiện kế vị." } : (s(), Ru(e, i, {
			outside: r.outside,
			deceased: !!r.deceased
		}), { ok: !0 });
	}
	if (r.kind === "notice" && t === "continue") return s(), { ok: !0 };
	if (r.kind === "marriageInvite") {
		if (t === "skip" || t === "self") {
			let t = L(e, Fu(e, a));
			return s(), Iu(e, a, t), { ok: !0 };
		}
		if (t === "arrange") return r.kind = "marriageCandidates", r.title = "Ban hôn cho " + a.name, r.candidates = Fu(e, a), { ok: !0 };
	}
	if (r.kind === "marriageCandidates" && t === "spouse") {
		let t = r.candidates.find((e) => e.id === n);
		return t ? (s(), Iu(e, a, t), { ok: !0 }) : { error: "Ứng viên không hợp lệ." };
	}
	if (r.kind === "rebellion" && [
		"mediate",
		"exile",
		"support"
	].includes(t)) {
		if (!a || a.consortChild || a.royal === !1 || a.successionEligible === !1) return { error: "Người này không thuộc dòng kế vị." };
		let n = $l(e);
		return s(), t === "mediate" && fu(e, "Huynh đệ hòa giải", `${a.name} và ${n.name} nghe lời mẫu hậu, giải giáp làm hòa.`), t === "exile" && (a.title = "Lưu đày", a.exiled = !0, a.deposedRoyal = !0, fu(e, "Chiếu lưu đày", `${a.name} bị tước chức và lưu đày.`, { person: {
			...a,
			isChild: !0
		} })), t === "support" && Ru(e, a), { ok: !0 };
	}
	if (r.kind === "queen" && ["yes", "no"].includes(t)) return s(), t === "yes" ? (o.bond = Math.min(100, o.bond + 10), $l(e).bond = Math.min(100, $l(e).bond + 10), Hu(e, o)) : F(e) < .5 ? fu(e, "Tân đế nghe lời", "“Trẫm xin nghe lời mẫu hậu, việc lập hậu tạm hoãn.”", { person: $l(e) }) : (o.bond = Math.max(-100, o.bond - 10), Wl(e, 10, "Bất đồng về việc lập hậu"), Hu(e, o), i.queue.at(-1).text += " Hoàng đế vẫn quyết lập hậu. Thiện cảm của hoàng đế và tân hậu đều −10."), { ok: !0 };
	if ([
		"fashionInvite",
		"newyearInvite",
		"selectionInvite"
	].includes(r.kind) && t === "skip") return s(), { ok: !0 };
	if (r.kind === "fashionInvite" && t === "yes") return r.kind = "fashionJudge", r.title = "Xếp hạng tám giai nhân", r.candidates = qu(e, nu(e)).slice(0, 8), r.order = [], { ok: !0 };
	if (r.kind === "fashionJudge" && t === "rank") return r.order.includes(n) || !r.candidates.some((e) => e.id === n) ? { error: "Đã xếp hạng ứng viên này." } : (r.order.push(n), { ok: !0 });
	if (r.kind === "fashionJudge" && t === "reset") return r.order = [], { ok: !0 };
	if (r.kind === "fashionJudge" && t === "confirm" && r.order.length === 8) {
		let t = L(e, r.order.slice(0, 5)), n = e.npcs.find((e) => e.id === t);
		return n.fashionWins = (n.fashionWins || 0) + 1, n.jadeChests = (n.jadeChests || 0) + 1, s(), fu(e, "Hoa khôi tân triều", pu(n), {
			person: n,
			cg: "garden"
		}), { ok: !0 };
	}
	if (r.kind === "newyearInvite" && t === "yes") return r.kind = "newyearGifts", r.title = "Cung nhân chúc phúc", r.guests = qu(e, [...nu(e), ...e.npcs.filter((e) => e.alive && !e.innerExiled && !e.departure && e.roleClass === "service" && e.serviceRank >= 2)]).slice(0, 5), r.index = 0, r.phase = "arrival", r.guests.length || (s(), fu(e, "Đầu xuân yên tĩnh", "Năm nay chưa có cung nhân đủ phẩm vị vào chúc phúc.")), { ok: !0 };
	if (r.kind === "newyearGifts" && t === "greeting-finished" && r.phase === "arrival" && n === `${r.id}:${r.index}`) return r.phase = "reward", { ok: !0 };
	if (r.kind === "newyearGifts" && t === "close") return s(), fu(e, "Khép lễ chúc phúc", "Người cho cung nhân lui về nghỉ, khép lại buổi chúc phúc."), { ok: !0 };
	if (r.kind === "newyearGifts" && ["silver", "chest"].includes(t) && r.phase === "reward") {
		let n = r.guests[r.index];
		if (t === "silver") {
			if (e.p.silver < 30) return { error: "Cần 30 bạc để ban thưởng." };
			e.p.silver -= 30;
			let t = e.npcs.find((e) => e.id === n.id);
			t && (t.silver = (t.silver || 0) + 30);
		} else {
			let t = L(e, An.filter((e) => h(e) && e.type === "robe" && e.rarity >= 2));
			i.wardrobeGifts.push({
				npc: n.id,
				robe: t.id,
				month: e.p.months + 1
			});
		}
		let a = e.npcs.find((e) => e.id === n.id);
		return a && (a.bond = Math.min(100, a.bond + 5)), z(e, `Ban ${t === "silver" ? "30 bạc" : "rương y phục"} cho ${n.name}.`, "family"), r.index++, r.phase = "arrival", r.index >= r.guests.length && (s(), fu(e, "Khép lại lễ chúc phúc", "Các cung nhân tạ ơn, lần lượt lui về cung.")), { ok: !0 };
	}
	if (r.kind === "selectionInvite" && t === "yes") return r.kind = "selectionJudge", r.title = "Chấm tuyển tú", r.candidates = Ql(e).map((t) => ({
		...su(e, 0),
		painting: t
	})), r.index = 0, r.score = 50, r.phase = "grade", { ok: !0 };
	if (r.kind === "selectionJudge" && t === "grade" && r.phase === "grade") return !Number.isInteger(n) || n < 0 || n > 100 ? { error: "Điểm phải từ 0 đến 100." } : (r.score = n, r.rank = Uu(n), r.phase = "confirm", { ok: !0 });
	if (r.kind === "selectionJudge" && t === "regrade") return r.phase = "grade", { ok: !0 };
	if (r.kind === "selectionJudge" && r.phase === "confirm" && ["accept", "exception"].includes(t)) {
		let n = r.candidates[r.index], a = r.rank + +(t === "exception");
		return a >= 0 && (n.courtRank = a, n.role = Tc(e, a, n.id), i.arrivals.push({
			npc: n,
			month: e.p.months + 1
		})), z(e, `${n.name}: ${r.score} điểm, ${a < 0 ? "trượt tuyển tú" : n.role + (t === "exception" ? " (ngoại lệ tăng một bậc)" : "")}.`, "court"), r.index++, r.phase = "grade", r.score = 50, r.index === 6 && (s(), fu(e, "Khép kỳ tuyển tú", "Tú nữ được chọn sẽ nhập cung vào tháng sau.")), { ok: !0 };
	}
	return { error: "Lựa chọn không hợp lệ." };
}
function qu(e, t) {
	let n = [...t];
	for (let t = n.length - 1; t > 0; t--) {
		let r = I(e, 0, t);
		[n[t], n[r]] = [n[r], n[t]];
	}
	return n;
}
function Ju(e) {
	let t = e.dowager;
	if (!t || !Array.isArray(t.queue) || !Array.isArray(t.arrivals) || !Array.isArray(t.wardrobeGifts) || !Array.isArray(t.handledMarriages) || !$l(e)) throw Error("Bản lưu tân triều không hợp lệ.");
	if (!Number.isInteger(e.p.actions) || e.p.actions < 0 || e.p.actions > 5) throw Error("Thể lực không hợp lệ.");
	let n = new Set([
		"notice",
		"banishment",
		"successionChoice",
		"marriageInvite",
		"marriageCandidates",
		"rebellion",
		"queen",
		"fashionInvite",
		"fashionJudge",
		"newyearInvite",
		"newyearGifts",
		"selectionInvite",
		"selectionJudge",
		"consortRemarriage",
		"fantasyJealousy"
	]);
	if (t.queue.some((e) => !n.has(e.kind))) throw Error("Sự kiện tân triều không hợp lệ.");
	yu(e);
	let r = t.queue.findIndex((e) => e.kind === "notice" && e.title === "Triều đại đổi thay"), i = t.queue.findIndex((e) => e.kind === "notice" && e.title === "Đón con về cung" && e.person?.pactPet);
	i >= 0 && r > i && t.queue.splice(i, 0, t.queue.splice(r, 1)[0]);
	for (let e of t.queue) e.kind === "notice" && e.title === "Triệu kiến" && (e.title = "Trò chuyện");
	for (let e of t.queue) e.kind === "newyearGifts" && (e.phase ??= "arrival");
	for (let e of t.queue) e.kind === "notice" && e.title === "Hoa khôi tân triều" && e.person?.name && (e.text = pu(e.person));
	du(e);
	let a = (e) => {
		if (!(!e || typeof e != "object")) for (let [t, n] of Object.entries(e)) typeof n == "string" && [
			"title",
			"text",
			"effect",
			"displeasedReason",
			"decree"
		].includes(t) ? e[t] = n.replaceAll("vua con", "hoàng nhi").replaceAll("Vua con", "Hoàng nhi") : n && typeof n == "object" && a(n);
	};
	if (a(t), a(e.log), a(e.notices), t.schema !== 2) {
		let n = e.p.children.filter((e) => e.royal !== !1 && !e.adoption), r = t.lateEmperor || n.find((e) => e.father)?.father || e.dynasty?.predecessors?.at(-1)?.name || e.log.map((e) => e.text.match(/Hoàng đế (.+?) băng hà/)).find(Boolean)?.[1];
		t.lateEmperor = r, t.royalSurname ??= ot(r || $l(e).name);
		let i = /* @__PURE__ */ new Map();
		for (let e of n) {
			let n = t.royalSurname + " " + at(e.name);
			e.name !== n && i.set(e.name, n), e.name = n, e.father ??= r;
		}
		let a = e.p.children.find((e) => e.id === t.emperorChild);
		a && ($l(e).name = a.name, e.dynasty.successor && (e.dynasty.successor.name = a.name));
		let o = /* @__PURE__ */ new Set();
		function s(t) {
			if (!(!t || typeof t != "object" || o.has(t))) {
				if (o.add(t), t.name && i.has(t.name) && (t.name = i.get(t.name)), typeof t.text == "string") for (let [e, n] of i) t.text = t.text.split(e).join(n);
				t.gender === "male" && t.job && !Xd.includes(t.id) && !t.assetId && !Xl[t.job]?.includes(t.talent) && (t.talent = L(e, Xl[t.job] || Xl["Công tử thế gia"])), t.father && t.gender && ["female", "male"].includes(t.gender) && !t.fatherGrade && (t.fatherGrade = Kl.find(([e]) => t.father.includes(e))?.[1] || "Dân gian", t.father += " · " + t.fatherGrade), t.roleClass === "consort" && t.role === St[t.courtRank]?.name && St[t.courtRank]?.titles?.length && (t.role = Tc(e, t.courtRank, t.id));
				for (let e of Object.values(t)) s(e);
			}
		}
		s(e.npcs), s(e.p.children), s(t), s(e.log), t.schema = 2;
	}
	let o = eu(e);
	e.p.alive && o && tu(e, o) >= 192 && (t.deposedEmperor || e.p.children.some((e) => e.title === "Phế đế" && e.deposedRoyal)) && Lu(e, o);
	for (let t of e.p.children) if (t.spouseCourtNpc) {
		let n = e.npcs.find((e) => e.id === t.spouseCourtNpc);
		n && (t.spouseInfo = n);
	}
	return np(e), e;
}
function Yu(e, t = "longevity") {
	if (!e.p.alive) return {
		ended: !0,
		death: !0,
		rescued: !1
	};
	let n = L(e, [
		"Hiếu Từ Đoan Ý",
		"Từ Huệ Chiêu Ninh",
		"Hiếu Đức An Hòa",
		"Từ Thánh Khang Ninh",
		"Hiếu Nhân Trang Ý",
		"Chiêu Từ Vĩnh Phúc"
	]) + " Hoàng Thái Hậu", r = t === "disease" ? "Người không qua khỏi cơn bạo bệnh." : t === "exhaustion" ? "Sức lực suy kiệt, người không thể hồi phục." : "Tuổi cao, người an nhiên từ thế.";
	return Zc(e, t, `Cáo cùng thiên hạ: ${e.p.name} băng thệ, hưởng thọ ${Math.floor(e.p.ageMonths / 12)} tuổi. ${r} Kính dâng thụy hiệu ${n}.`), e.p.alive ? {
		ended: !1,
		death: !1,
		rescued: !0
	} : (e.dowager.queue = [], e.dowager.posthumous = n, e.dowager.decree = e.p.death.text, e.dowager.decreeRead = !1, {
		ended: !0,
		death: !0,
		rescued: !1
	});
}
var Xu = [
	"Ôn Hiền",
	"Đoan Huệ",
	"Tĩnh An",
	"Thuần Ý",
	"Nhu Gia",
	"Minh Đức",
	"Từ Ninh",
	"Huệ Tâm"
], Zu = [
	...Xu,
	"Ôn Nghi",
	"Tĩnh Uyển",
	"Nhu Thuận",
	"Đoan Ninh",
	"Thục Hòa",
	"Trang Kính",
	"Huệ Nghi",
	"Uyển Dung",
	"An Trinh",
	"Ôn Tĩnh",
	"Từ Uyển",
	"Thuần Hòa",
	"Chiêu Hòa",
	"Hiền Thuận",
	"Đoan Trang",
	"Minh Nhu",
	"Kính Thận",
	"Thục Ninh",
	"Ý Thuận",
	"Hoài Cẩn",
	"Tĩnh Dung",
	"Huệ Lan",
	"Trinh Nhu",
	"Ôn Từ"
], Qu = [
	...Xu,
	"Hiếu Hiền",
	"Hiếu Đoan",
	"Hiếu Trang",
	"Hiếu Huệ",
	"Hiếu Kính",
	"Hiếu Từ",
	"Hiếu Hòa",
	"Hiếu Nghi",
	"Hiếu An",
	"Hiếu Thuần",
	"Chiêu Đức",
	"Chiêu Hiến",
	"Trang Hiến",
	"Đoan Hiến",
	"Thục Đức",
	"Thánh Từ",
	"Ý Đức",
	"Thuần Đức",
	"Kính Hiền",
	"Nhân Hiếu",
	"Minh Ý",
	"An Đức",
	"Trinh Hiến",
	"Ôn Thành"
], $u = [
	...Xu,
	"Đoan Kính",
	"Ôn Cung",
	"Thuần Huệ",
	"Hiền Ninh",
	"Trang Thuận",
	"Kính Ý",
	"Thục Gia",
	"Minh Cẩn",
	"Nhu Kính",
	"Chiêu Nhu",
	"Tĩnh Huệ",
	"Tuệ An"
];
[...new Set([
	...Zu,
	...$u,
	...Qu
])];
var ed = (e) => e === 7 ? Zu : e === 8 ? $u : e === 9 ? Qu : Xu, td = (e, t) => e === 6 ? `${t} Tần` : e === 7 ? `${t} Phi` : e === 8 ? `${t} Hoàng Quý Phi` : e === 9 ? `${t} Hoàng hậu` : St[e].name;
function nd(e) {
	let t = e.p, n = t.death;
	if (t.alive || n?.cause !== "childbirth" || n.posthumousChecked) return null;
	n.posthumousChecked = !0;
	let r = e.npcs.find((e) => e.id === "emperor" && e.alive), i = t.role === "consort" ? t.rank : -1;
	if (!r || i >= 9 || vt.includes(t.rankTitle) || F(e) >= .5) return null;
	let a = R(t), o = i + 1, s = L(e, ed(o));
	return id(e, {
		fromRank: i,
		fromTitle: a,
		rank: o,
		rankTitle: td(o, s),
		posthumousName: s,
		emperor: r.name,
		month: t.months,
		mourning: [
			"Trẫm nghe tin nàng không qua khỏi cơn trở dạ, lòng đau như cắt. Cửa cung vẫn đó, mà bóng người xưa đã khuất.",
			"Nhớ những ngày nàng bên cạnh, một lời chưa kịp nói nay đã hóa nghìn thu. Ban ân điển này để ghi lòng thương tiếc.",
			"Mong nàng yên nghỉ. Từ nay trong cung, mỗi ngọn đèn thắp lên đều gửi một lời tiễn biệt."
		]
	});
}
function rd(e) {
	let t = e.p, n = t.death;
	if (t.alive || n?.cause !== "rescueEmperor" || n.posthumousChecked) return null;
	n.posthumousChecked = !0;
	let r = e.npcs.find((e) => e.id === "emperor" && e.alive);
	if (!r) return null;
	let i = t.role === "consort" ? t.rank : -1, a = R(t), o = i < 8 ? 7 : 9, s = L(e, ed(o));
	return id(e, {
		reason: "rescueEmperor",
		fromRank: i,
		fromTitle: a,
		rank: o,
		rankTitle: td(o, s),
		posthumousName: s,
		emperor: r.name,
		month: t.months,
		mourning: [
			"Nàng lấy thân mình đỡ lưỡi kiếm cho trẫm. Thích khách đã bị dẹp yên, mà người cùng trẫm ngắm hồ chẳng thể trở về.",
			"Trẫm ban ân điển, ghi công cứu giá và tấm lòng nghĩa liệt. Tên nàng sẽ được lưu lại trong sử sách hoàng triều.",
			"Giữa muôn trùng cung khuyết, trẫm mãi nhớ người đã che chở mình trước hiểm nguy. Mong nàng yên nghỉ."
		]
	});
}
function id(e, t) {
	let n = e.p, r = n.death, { fromTitle: i, rank: a, rankTitle: o, posthumousName: s, emperor: c } = t;
	n.role = "consort", n.rank = a, n.rankTitle = o, n.highestRank = Math.max(n.highestRank, a), r.posthumous = t;
	let l = `Hoàng đế ${c} thương tiếc, ${t.fromRank === a ? "ban thụy hiệu" : "truy phong"} ${n.name} ${t.fromRank === a ? "là" : `từ ${i} lên`} ${o}.`;
	r.text += " " + l;
	let u = e.legacy.histories.find((t) => t.life === e.legacy.lives);
	return u && (u.rank = o, u.posthumous = JSON.parse(JSON.stringify(t))), e.story = e.mini = e.decree = e.pendingTitle = e.visit = e.coronation = null, e.notices = e.notices.filter((e) => e.kind !== "rank-decree"), e.notices.unshift({
		kind: "rank-decree",
		posthumous: !0,
		title: "Chiếu truy phong",
		role: "consort",
		rankTitle: o,
		month: n.months,
		text: l,
		...t
	}), z(e, l, "death"), t;
}
function ad(e) {
	let t = e.p, n = t.death, r = n?.posthumous;
	if (n?.posthumousChecked !== void 0 && typeof n.posthumousChecked != "boolean" || r && (!n.posthumousChecked || t.alive || !["childbirth", "rescueEmperor"].includes(n.cause) || !Number.isInteger(r.fromRank) || r.fromRank < -1 || r.fromRank > (n.cause === "rescueEmperor" ? 9 : 8) || !(n.cause === "rescueEmperor" ? r.reason === "rescueEmperor" && r.rank === (r.fromRank < 8 ? 7 : 9) : r.rank === r.fromRank + 1 || r.legacyRankSchema === 1 && r.fromRank === 7 && r.rank === 9) || t.rank !== r.rank || !ed(r.rank).includes(r.posthumousName) || r.rankTitle !== td(r.rank, r.posthumousName) || t.rankTitle !== r.rankTitle || r.month !== t.months || !Array.isArray(r.mourning) || r.mourning.length !== 3)) throw Error("Truy phong không hợp lệ.");
	let i = e.notices.filter((e) => e.posthumous);
	if (i.length > 1 || i.some((e) => !r || e.kind !== "rank-decree" || e.rankTitle !== r.rankTitle || e.posthumousName !== r.posthumousName)) throw Error("Chiếu truy phong không hợp lệ.");
}
