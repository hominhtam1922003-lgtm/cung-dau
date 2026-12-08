var On = /* @__PURE__ */ "Thanh Bố.Lam Trưởng.Thanh Quan.Tử Đàn Chưởng Sự.Hạnh Vũ.Liễu Yên.Ngọc Lan Bảo Lâm.Lan Đình Tài Nhân.Điệp Hoa Mỹ Nhân.Hồng Cẩm Tiệp Dư.Vân Hạc Cửu Tần.Phượng Nghi Tứ Phi.Cửu Phượng Trung Cung.Nguyệt Liên.Tuyết Mai.Thu Phong.Trúc Khê.Anh Đào Mộng.Huyền Vân.Bích Thủy.Sơn Trà.Tử Diên.Hạnh Chi.Mạt Lỵ.Bích Mẫu Đơn.Kim Cúc.Tử Đằng.Thanh Liên.Mộc Lan.Phù Dung.Đăng Hội.Xuân Yến.Hạ Trúc.Thu Lô.Đông Tùng.Vãn Hà.Tinh Dạ.Vũ Liễu.Giang Sương.Phong Niên.Bạch Phượng.Thanh Sơn.Ngân Nguyệt.Dạ Mai.Kim Điệp.Thanh Từ.Đồng Sắc Mẫu Đơn.Liên Đăng.Huyền Trúc.Kim Trì".split("."), kn = (/* @__PURE__ */ "Trâm Bạch Ngọc.Đào Hoa Điểm Tuyết.Ngân Nguyệt Lược.Trâm Trúc Thanh.Ngọc Lan Châu.Liễu Diệp Ngân.Hồng Mai Trâm.Lam Điệp.Thủy Liên Châu.Kim Cúc.Phượng Vĩ Kim.Hạc Vân Bạch.Tử Đằng Châu.Bích Ngọc Thoa.Hạnh Hoa Ngọc.Lưu Ly Tinh.Hải Đường Kim.Tuyết Chi.Mạt Lỵ Lược.Hồng Liên.Song Điệp.Thanh Tước.Ngân Hồ Điệp.Vân Văn Kim.Hồng Ngọc Kết.Mộc Lan Tâm.Đông Tùng Ngọc.Xuân Yến Thoa.Thu Diệp.Nguyệt Quế.Kim Sa Châu.Bích Thủy Lược.Dạ Tinh Trâm.Liên Hoa Hồng.Ngọc Cầm.Tử Yên Thoa.Mai Ảnh.Thanh Từ Lược.Phù Dung Châu.Vũ Lộ Ngân.Cửu Phượng Miện.Ngọc Thố Nguyệt.Long Phụng Kim.Bách Hoa Quan.Lưu Vân Châu.Huyền Ngọc Trâm.Bích Đào Lược.Kim Liên Miện.Tuyết Phượng.Nhất Thế Cẩm Tú".split(".")).map((e) => "Song " + e.replace(/^Song /, "").replace(/\b(Trâm|Thoa|Miện|Quan)\b/g, "").replaceAll("Lược", "").replace(/\s+/g, " ").trim()), An = [...On.map((e, t) => ({
	id: "robe-" + t,
	type: "robe",
	index: t,
	name: e,
	rarity: t < 4 ? 0 : t < 10 ? 1 : t < 13 || t >= 40 ? 3 : t >= 30 ? 2 : 1,
	source: t < 4 ? "Cấp bậc cung nữ" : t < 13 ? "Sắc phong phi tần" : t < 20 ? "Thành tựu" : "Ban thưởng / rương báu",
	unlock: t < 4 ? "service" : t < 13 ? "rank" : t < 20 ? "achievement" : "chest",
	beauty: t < 4 ? t : t < 13 ? t - 3 : t >= 40 ? 8 : 5,
	art: t < 4 ? t : t >= 30 ? 5 : 3
})), ...kn.map((e, t) => ({
	id: "hair-" + t,
	type: "hair",
	index: t,
	name: En["hair-" + t]?.name || e,
	rarity: t < 10 ? 0 : t < 30 ? 1 : t < 40 ? 2 : 3,
	source: t < 8 ? "Thành tựu" : t < 17 ? "Sắc phong / thăng chức" : "Ban thưởng / rương báu",
	unlock: t < 8 ? "achievement" : t < 17 ? "rank" : "chest",
	beauty: 1 + Math.floor(t / 12),
	art: Math.floor(t / 15)
}))], jn = [
	4,
	18,
	36,
	56,
	28,
	32,
	44,
	64,
	48,
	69,
	78,
	91,
	100,
	67,
	42,
	38,
	35,
	46,
	52,
	49,
	44,
	39,
	43,
	46,
	59,
	54,
	48,
	65,
	47,
	63,
	57,
	62,
	51,
	53,
	56,
	72,
	68,
	61,
	66,
	58,
	96,
	82,
	86,
	79,
	85,
	77,
	89,
	94,
	80,
	92
], Mn = {
	"small-pair": 16,
	"forehead-chain": 38,
	"large-pair": 49,
	"tassel-pair": 62,
	"flower-crown": 76,
	"tassel-tiara": 83,
	crown: 93
};
for (let e of An) {
	let t = En[e.id]?.kind || "small-pair";
	e.type === "hair" && e.index < 5 && (e.unlock = "chest", e.source = "Gia đình / ban thưởng / rương báu"), e.id === "robe-13" && (e.unlock = "chest", e.source = "Ban thưởng / rương báu"), e.luxury = e.type === "robe" ? jn[e.index] : Math.min(100, Mn[t] + e.index % 4 * 2 + (e.index >= 40 ? 4 : 0)), e.rarity = e.luxury < 25 ? 0 : e.luxury < 50 ? 1 : e.luxury < 75 ? 2 : 3, e.beauty = (e.type === "robe" ? [
		1,
		4,
		8,
		13
	] : [
		1,
		3,
		6,
		10
	])[e.rarity], e.art = (e.type === "robe" ? [
		0,
		2,
		5,
		9
	] : [
		0,
		1,
		3,
		6
	])[e.rarity], e.id === "robe-0" && (e.beauty = 0);
}
An.push(...an, ...gn, ...yn, ...dn, ...Cn, ...wn, ...cn, ...pe, ...f);
for (let e of An) sn[e.id] && (e.colors = sn[e.id]);
var Nn = (e) => [
	0,
	1,
	1,
	1,
	2,
	2,
	3,
	3,
	3,
	3
][Math.max(0, Math.min(9, e))], Pn = (e, t) => An.filter((n) => h(n) && n.type === e && n.rarity === t && ![
	"service",
	"achievement",
	"coronation"
].includes(n.unlock) && !(n.type === "robe" && n.index === 12)), Fn = (e) => Pn("robe", Nn(e)), In = (e) => Pn("hair", e.role === "maid" ? [
	0,
	0,
	1,
	1
][e.serviceRank] : Nn(e.rank)).filter((t) => e.role !== "maid" || t.luxury <= 40), Ln = (e) => ({
	"Cửu phẩm": 0,
	"Thất phẩm": 0,
	"Lục phẩm": 1,
	"Ngũ phẩm": 1,
	"Tứ phẩm": 2,
	"Tam phẩm": 3,
	"Nhị phẩm": 3,
	"Nhất phẩm": 3
})[e] ?? 0, Rn = (e) => Pn("hair", Ln(e)), zn = (e, t) => Pn(e, Ln(t)), Bn = (e) => [
	"wood",
	"silk",
	"silk",
	"jade"
][Ln(e)], Vn = (e) => e?.type === "robe" ? e.serviceGrant ?? (e.index < 4 ? e.index : -1) : -1, Hn = (e) => An.filter((t) => Vn(t) === e), M = (e) => An.find((t) => t.id === e), Un = [
	"Thường",
	"Tinh xảo",
	"Quý giá",
	"Trân bảo",
	"Huyền thú"
], Wn = {
	first: null,
	kitchen: null,
	laundry: null,
	sweeping: null,
	embroidery: null,
	candidate: null,
	painter: null,
	baolin: "hair-5",
	promotion: "robe-14",
	maidToConsort: "robe-15",
	chief: "hair-6",
	empress: "hair-7",
	decade: "robe-16",
	longLife: "robe-17",
	kind: "robe-18",
	schemer: "robe-19"
}, Gn = (e) => Math.max(0, (e.p.coldPalaceUntil ?? e.p.months) - e.p.months), N = (e) => e.p.coldPalace?.kind === "life" || e.p.coldPalaceUntil != null && e.p.coldPalaceUntil >= e.p.months;
function Kn(e) {
	N(e) && (ec(e, "robe-0", "Áo vải trong lãnh cung", !1), e.p.appearance.robe = "robe-0", e.p.appearance.ornament = null);
}
function qn(e, t, { kind: n, months: r, cause: i = "coldpalace", ignoreProtection: a = !1, allowSisterPlea: o = !0, minMonths: s = 3 } = {}) {
	if (!e.p.alive || N(e)) return { error: "Án lãnh cung đã được ghi nhận." };
	if (n !== void 0 && !["temporary", "life"].includes(n) || r !== void 0 && (!Number.isInteger(r) || r < s || r > 36)) return { error: "Thời hạn lãnh cung không hợp lệ." };
	let c = he(e);
	if (!a && c?.perks.coldImmunity) {
		let t = `${c.name} là linh thú ngự ban hộ chủ. Hoàng đế đặc miễn án lãnh cung lần này.`;
		return e.result = {
			title: "Linh thú hộ chủ",
			text: t,
			success: !0,
			effects: {}
		}, z(e, t, "pet"), {
			kind: "protected",
			months: 0,
			confinedUntil: null,
			ended: !1,
			protected: !0,
			text: t
		};
	}
	let l = e.p, u = n ?? (F(e) < .2 ? "life" : "temporary"), d = Ae(e) && u === "life";
	d && (t = t.replace(/lãnh cung (trọn đời|cả đời|vĩnh viễn)/giu, "lãnh cung"));
	let f = d ? "temporary" : u, p = f === "life" && !!l.pregnancy, m = p ? "temporary" : f, h = p ? Math.max(3, Math.min(36, l.pregnancy.due - l.months)) : m === "temporary" ? d ? 36 : r ?? I(e, 3, 36) : null;
	if (f === "life" && o && en(e, t)) return {
		kind: "reprieved",
		months: l.prison,
		confinedUntil: null,
		ended: !1,
		rescued: !0,
		text: e.result.text
	};
	l.coldPalace = {
		kind: m,
		since: l.months,
		months: h,
		reason: t,
		restore: {
			robe: l.appearance.robe,
			ornament: l.appearance.ornament
		},
		decree: e.decree
	}, l.coldPalaceUntil = h === null ? null : l.months + h, l.prison = h ?? 999, e.fashion = null, e.story = e.event = e.exam = e.mini = e.decree = e.result = e.visit = null, e.tea = e.sisterEvent = null, $t(e, "cold"), Kn(e);
	let g = t + (p ? " Vì đang mang hoàng tự, nàng được hoãn án đến khi sinh. Sinh con bình an sẽ được đặc xá rời lãnh cung." : m === "life" ? " Án lãnh cung cả đời được ban xuống. Cánh cửa khép lại, kết thúc kiếp này." : ` Nàng bị đưa vào lãnh cung ${h} tháng. Chỉ được mặc áo vải, tự sinh hoạt trong viện và mời y quan.`);
	return m === "life" ? (Zc(e, i, g), e.pendingTitle = null) : (e.result = {
		title: "Chiếu phạt · Lãnh cung",
		text: g,
		success: !1,
		effects: {}
	}, z(e, g, "cold")), {
		kind: m,
		months: h,
		confinedUntil: l.coldPalaceUntil,
		ended: !l.alive,
		text: g
	};
}
function Jn(e, t = "Hết thời hạn cấm túc", n = !0) {
	let r = e.p, i = r.coldPalace;
	if (!r.alive || i?.kind === "life" || !i && r.coldPalaceUntil == null || i?.secretRefusal && r.months < r.coldPalaceUntil) return !1;
	let a = i?.restore;
	if (r.coldPalace = null, r.coldPalaceUntil = null, r.prison = 0, e.visit = null, a && (r.appearance.robe = r.inventory.includes(a.robe) ? a.robe : "robe-0", r.appearance.ornament = r.inventory.includes(a.ornament) ? a.ornament : null), i?.coronation && (e.coronation = i.coronation), br(e), i?.decree && (e.decree = {
		...i.decree,
		title: R(r)
	}), n) {
		let n = `${t}. Nàng được phục chức ${R(r)}, trở lại cung viện và dùng lại trang phục đã cất giữ.`;
		e.result = {
			title: "Lệnh cấm túc được gỡ bỏ",
			text: n,
			success: !0,
			effects: {}
		}, z(e, n, "cold");
	}
	return !0;
}
function Yn(e) {
	let t = e.p, n = t.coldPalace, r = t.coldPalaceUntil;
	if (r != null && (!Number.isInteger(r) || r < t.months || r > t.months + 36)) throw Error("Thời hạn lãnh cung không hợp lệ.");
	if (n) {
		if (!["temporary", "life"].includes(n.kind) || !Number.isInteger(n.since) || n.since < 0 || n.since > t.months || typeof n.reason != "string" || !n.restore || M(n.restore.robe)?.type !== "robe" || n.restore.ornament != null && M(n.restore.ornament)?.type !== "hair") throw Error("Dữ liệu lãnh cung không hợp lệ.");
		if (n.kind === "temporary" && (!Number.isInteger(n.months) || n.months < 1 || n.months > 36 || r !== n.since + n.months) || n.kind === "life" && (t.alive || r !== null || n.months !== null)) throw Error("Án lãnh cung không hợp lệ.");
		if (n.decree && (typeof n.decree.title != "string" || typeof n.decree.reason != "string" || !Number.isInteger(n.decree.month) || n.decree.month > t.months)) throw Error("Chiếu chỉ lưu giữ không hợp lệ.");
	}
	if (e.event?.id.startsWith("cold-") && (!t.alive || !N(e))) throw Error("Biến cố lãnh cung không hợp lệ.");
}
function Xn(e) {
	let t = e.p;
	if (t.coldPalaceUntil != null && t.alive) {
		if (t.coldPalace ??= {
			kind: "temporary",
			since: t.months,
			months: Gn(e),
			reason: "Án cấm túc đang thi hành",
			restore: {
				robe: t.appearance.robe,
				ornament: t.appearance.ornament
			},
			decree: null
		}, e.result?.title === "Tháng ngày trong lãnh cung" && (e.result = null), t.coldPalaceUntil <= t.months) {
			Jn(e, "Hết hạn cấm túc", !1);
			return;
		}
		e.decree &&= (t.coldPalace.decree = e.decree, null), Kn(e);
	}
}
function Zn(e) {
	let t = e.npcs.find((e) => e.id === "emperor"), n = !e.p.coldPalace?.secretRefusal && t?.alive && t.met && t.talked && e.p.role === "consort" ? .01 + Math.max(0, t.bond) * 3e-4 : 0, r = F(e), i = r < n ? "recall" : r < n + .06 ? "good" : r < n + .14 ? "neutral" : "bad", a = Ze.filter((t) => t.tone === i && !e.p.recent.slice(0, 4).includes(t.id));
	a.length || (a = Ze.filter((e) => e.tone === i));
	let o = L(e, a);
	return e.p.recent.unshift(o.id), e.p.recent = e.p.recent.slice(0, 7), e.event = {
		id: o.id,
		month: e.p.months,
		roll: F(e),
		outcomeRoll: F(e),
		context: {}
	}, z(e, `Lãnh cung · Tháng ${e.p.months}: ${o.title}.`, "month"), o;
}
var Qn = "Hôm đó, nàng một mình dạo bước trong ngự uyển, tình cờ bắt gặp hoàng đế đang nói chuyện riêng với thần y. Thấy vẻ mặt nghiêm trọng của hai người, nàng khẽ nép sau gốc liễu, chẳng ngờ sắp nghe được một bí mật không nên biết…", $n = (e) => e.npcs.find((e) => e.id === "emperor"), er = (e) => e.imperialSecret?.infertile === !0 && e.imperialSecret.emperor === $n(e)?.name, tr = (e) => er(e) && e.imperialSecret.status === "accepted" && e.npcs.some((e) => e.id === "prince" && e.alive && e.age >= 18), nr = (e, t) => t === "prince" && er(e) && [
	"accepted",
	"refused",
	"amnesia",
	"concluded"
].includes(e.imperialSecret.status), rr = (e) => er(e) && e.imperialSecret.status === "amnesia" && ($n(e)?.bond ?? -100) < 50;
function ir(e, t = !1) {
	if (!e.imperialSecret || t) {
		let n = t && F(e) < .2;
		e.imperialSecret = {
			version: 1,
			emperor: $n(e)?.name || "",
			infertile: n,
			status: n ? "waiting" : "fertile",
			scene: null,
			nights: 0,
			refusalUntil: null,
			refusalMother: null,
			refusalChild: null
		};
	}
	let n = e.imperialSecret;
	return n.emperor !== $n(e)?.name && (n.status = "cancelled", n.scene = null), ht(e), n;
}
function ar(e) {
	return !e.p.alive || e.intro || e.entryStory || e.p.outside || e.p.ageMonths < 216 || e.p.prison || N(e) || e.dynasty?.death || [
		"event",
		"story",
		"exam",
		"mini",
		"decree",
		"result",
		"dateScene",
		"imperialNight",
		"lake",
		"wishingPool",
		"coronation",
		"festival",
		"guqin",
		"caro",
		"tea",
		"sisterEvent",
		"adoptionChoice"
	].some((t) => !!e[t]);
}
function or(e) {
	return ar(e) || e.notices.length > 0 || e.sideEvents?.length > 0 || !!e.fashion;
}
function sr(e) {
	let t = e.imperialSecret;
	return !!(er(e) && $n(e)?.alive && t.status === "waiting" && !t.scene && e.p.months >= 41 && !ar(e) && (!e.fashion || e.fashion.phase === "invite"));
}
function cr(e) {
	let t = e.imperialSecret;
	return !!t?.scene || sr(e) || !!(er(e) && $n(e)?.alive && !or(e) && (t.status === "waiting" && e.p.months >= 38 || t.status === "refused" && e.p.months >= t.refusalUntil));
}
function lr(e) {
	return sr(e) ? dr(e) : !1;
}
function ur(e) {
	if (!cr(e)) return !1;
	let t = e.imperialSecret;
	return t.scene ? !0 : t.status === "refused" ? (gr(e), !1) : lr(e) ? !0 : dr(e);
}
function dr(e) {
	let t = e.imperialSecret;
	return t.scene = {
		step: 0,
		intro: !0,
		month: e.p.months,
		branch: F(e) < .5 ? "trust" : "execution"
	}, t.status = "scene", z(e, `Năm ${Math.floor(e.p.months / 12) + 1}, tháng ${e.p.months % 12 + 1} · Vô tình nghe được bí mật trong ngự uyển.`, "court"), !0;
}
function fr(e) {
	let t = e.imperialSecret, n = $n(e), r = e.npcs.find((e) => e.id === "prince"), i = [
		[
			"Hoàng đế",
			n?.name,
			"Ngươi nói… trẫm thực sự không có khả năng để lại hậu duệ?"
		],
		[
			"Thần y",
			e.npcs.find((e) => e.id === "physician")?.name,
			"Thần không dám nói bừa… chuyện này… thần đã cố hết sức. Bệ hạ tha tội, độc tính năm xưa người trúng quá mạnh đã ảnh hưởng…"
		],
		[
			"Hoàng đế",
			n?.name,
			"Chuyện này trước hết phải giữ bí mật, đợi trẫm tính…"
		],
		[
			"Ngự uyển",
			"Cành khô dưới chân",
			"Nàng hốt hoảng lùi lại. Rắc! Một cành cây khô gãy dưới chân. Hoàng đế đột ngột quay đầu: “Ai ở đó? Bước ra đây!”"
		]
	];
	return t?.scene?.branch === "execution" ? i.push([
		"Hoàng đế",
		n?.name,
		"Bí mật của trẫm không thể để lọt ra ngoài. Người đâu, đưa nàng đi!"
	]) : i.push([
		"Hoàng đế",
		n?.name,
		"Nàng đã nghe thấy rồi. Lại đây. Chuyện này liên quan đến giang sơn xã tắc… trẫm chỉ có thể tin nàng. Nàng có bằng lòng giúp trẫm giữ lấy huyết mạch hoàng gia?"
	], [
		"Ngự uyển",
		"Một người tiến vào",
		`Từ cuối lối nhỏ, Thân vương ${r?.name} lặng lẽ bước đến. Thần y cúi đầu cáo lui, để lại hai huynh đệ.`
	], [
		"Hoàng đế",
		n?.name,
		`${r?.name} là huynh đệ ruột của trẫm. Trẫm muốn nhờ đệ ấy giúp nàng có con. Đứa trẻ vẫn mang danh nghĩa hoàng tự của trẫm; nếu là hoàng tử, ngay khi tròn một tuổi sẽ được lập làm Thái tử.`
	], [
		"Hoàng đế",
		n?.name,
		"Việc này chỉ có chúng ta được biết. Nàng có bằng lòng cùng trẫm giữ kín bí mật này không?"
	]), i[t?.scene?.step] || null;
}
function pr(e) {
	let t = e.imperialSecret?.scene;
	return !t || !e.p.alive || !er(e) ? { error: "Không có bí mật đang chờ." } : t.intro === !0 ? (t.intro = !1, { ok: !0 }) : t.branch === "execution" && t.step === 4 ? mr(e) : t.branch === "trust" && t.step >= 7 ? { error: "Hãy chọn nhận lời hoặc từ chối." } : (t.step++, { ok: !0 });
}
function mr(e) {
	let t = e.imperialSecret;
	if (t.scene = null, t.status = "executed", Zc(e, "imperialSecret", "Nàng vô tình nghe được bí mật của hoàng đế. Một đạo mật chỉ ban xuống."), !e.p.alive) return {
		ok: !0,
		ended: !0
	};
	let n = e.p, r = $n(e), i = r.bond;
	t.status = "amnesia", r.bond = P(i - 80, -100, 100), Object.assign(n, {
		role: "maid",
		rank: -1,
		rankTitle: null,
		serviceRank: 0,
		palace: null,
		nextMaidExam: n.months + 24,
		prison: 0,
		coldPalace: null,
		coldPalaceUntil: null
	}), n.appearance.ornament = null, Dc(e), e.pendingTitle = e.decree = e.coronation = null, e.courtCeremonies = [];
	let a = "Linh thú đã thay nàng chịu chết. Hoàng đế giáng nàng làm cung nữ, ép uống thuốc mất trí để quên đi điều vừa nghe. Thiện cảm hoàng đế −80; chỉ khi hồi phục đến 50 mới được gọi thị tẩm trở lại.";
	return e.result.text += " " + a, e.result.effects = {}, e.result.bonds = [{
		id: r.id,
		before: i,
		after: r.bond,
		delta: r.bond - i
	}], z(e, a, "setback"), {
		ok: !0,
		rescued: !0
	};
}
function hr(e, t) {
	let n = e.imperialSecret, r = n?.scene, i = e.npcs.find((e) => e.id === "prince" && e.alive && e.age >= 18);
	if (!r || r.branch !== "trust" || r.step !== 7 || !["accept", "refuse"].includes(t)) return { error: "Chưa đến lúc quyết định." };
	if (t === "accept") return !i || e.p.ageMonths < 216 || e.p.infertile || e.p.pregnancy ? { error: "Hiện chưa thể nhận lời thực hiện việc này." } : (i.met = i.talked = !0, $n(e).met = $n(e).talked = !0, n.scene = null, n.status = "accepted", ht(e), z(e, `Nhận lời giữ kín bí mật, cùng Thân vương ${i.name} thực hiện mật ước.`, "court"), {
		ok: !0,
		startPrinceNight: !0
	});
	n.scene = null, n.status = "refused", n.refusalUntil = e.p.months + 12;
	let a = qn(e, "Nàng khước từ mật ước của hoàng đế. Để giữ kín bí mật, người ban lệnh giam nàng trong lãnh cung.", {
		kind: "temporary",
		months: 12,
		ignoreProtection: !0,
		allowSisterPlea: !1
	});
	return e.p.coldPalace && (e.p.coldPalace.secretRefusal = !0), {
		...a,
		ok: !a.error
	};
}
function gr(e) {
	let t = e.imperialSecret, n = $n(e), r = e.npcs.filter((e) => e.gender === "female" && e.alive && e.age >= 18 && e.roleClass === "consort");
	if (!r.length) {
		t.status = "concluded";
		return;
	}
	let i = L(e, r), a = {
		id: `secret-heir-${e.legacy.lives}`,
		name: L(e, [
			"Cảnh Hành",
			"Minh Hiên",
			"Thừa An",
			"Dục Thành",
			"Hoài Cẩn"
		]),
		gender: "Hoàng tử",
		title: "Hoàng tử",
		month: e.p.months,
		father: n.name,
		portraits: Array.from({ length: 4 }, () => I(e, 0, 4)),
		biologicalFather: e.npcs.find((e) => e.id === "prince")?.name,
		secretHeir: !0
	};
	i.children ??= [], i.children.push(a), t.refusalMother = i.id, t.refusalChild = a.id, t.status = "concluded";
	let o = `Mười hai tháng trôi qua. Vừa rời lãnh cung, nàng nghe tin ${i.role} ${i.name} đã sinh Hoàng tử ${a.name}. Nhớ lại lời hoàng đế năm ấy, nàng thầm đoán đứa trẻ là con của Thân vương, nhưng vì mạng sống, nàng không dám hé môi.`;
	e.result = {
		title: "Tin vui sau cửa cung",
		text: o,
		success: !0,
		effects: {},
		npc: i.id
	}, z(e, o, "family");
}
function _r(e) {
	let t = e.imperialSecret, n = (e, t, n) => Number.isInteger(e) && e >= t && e <= n;
	if (!t || t.version !== 1 || typeof t.infertile != "boolean" || typeof t.emperor != "string" || ![
		"waiting",
		"fertile",
		"scene",
		"accepted",
		"refused",
		"amnesia",
		"executed",
		"cancelled",
		"concluded"
	].includes(t.status) || !n(t.nights, 0, 1e5) || t.refusalUntil !== null && !n(t.refusalUntil, 0, e.p.months + 12)) throw Error("Mật sự hoàng gia không hợp lệ.");
	let r = t.scene;
	if (r && (r.intro !== void 0 && typeof r.intro != "boolean" || r.intro === !0 && r.step !== 0)) throw Error("Lời dẫn mật sự không hợp lệ.");
	if (r && (!e.p.alive || !er(e) || t.status !== "scene" || !n(r.month, 38, e.p.months) || !["trust", "execution"].includes(r.branch) || !n(r.step, 0, r.branch === "trust" ? 7 : 4))) throw Error("CG mật sự không hợp lệ.");
	if (t.status === "scene" && !r || !t.infertile && !["fertile", "cancelled"].includes(t.status)) throw Error("Tiến trình mật sự không hợp lệ.");
	if (er(e) && e.p.pregnancy && e.p.pregnancy.father === t.emperor && !e.p.pregnancy.secretProxy) throw Error("Hoàng đế vô sinh không thể tạo thai kỳ.");
}
var vr = (e, t) => localStorage.getItem("camtu-free-wear") === "1" || e.role !== "maid" || e.outside || t?.type !== "hair" || t.luxury <= 40;
function yr(e, t) {
	if (localStorage.getItem("camtu-free-wear") === "1") return "";
	return vr(e, t) ? e.role === "maid" && !e.outside && t?.type === "robe" && Vn(t) !== e.serviceRank ? "Cung nữ chỉ được mặc y phục đúng cấp hiện tại. Bộ khác vẫn được giữ trong túi đồ." : "" : "Cung nữ chỉ được đeo trang sức có độ xa xỉ từ 40 trở xuống.";
}
function br(e) {
	let t = e.p;
	if (t.role !== "maid" || t.outside) return;
	let n = [
		t.appearance,
		t.coldPalace?.restore,
		e.festival,
		e.festival?.playerLook,
		e.lake,
		e.lake?.playerLook,
		e.coronation?.attendeeLook
	];
	for (let e of n) e?.ornament && !vr(t, M(e.ornament)) && (e.ornament = null);
	let r = e.coronation?.guests?.find((e) => e.id === "player");
	r?.appearance && !vr(t, M(r.appearance.ornament)) && (r.appearance.ornament = null);
}
