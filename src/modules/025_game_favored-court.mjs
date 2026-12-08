function Jo(e) {
	let t = e.favoredRoute;
	if (t?.phase !== "usurpation" || t.courtAccession) return !1;
	let n = e.npcs.filter((e) => e.alive && e.gender === "female" && ["service", "consort"].includes(e.roleClass) && !e.innerDeparture && (!e.innerExiled || Number.isInteger(e.innerExileUntil))), r = [], i = [], a = [];
	for (let t of n) F(e) < .5 ? r.push(t) : (t.alive = !1, t.innerExiled = !0, t.innerDeparture = "dynasty-change", delete t.innerExileUntil, delete e.world.positions[t.id], i.push(t), z(e, `${t.name} rời cung sau khi tân đế lên ngôi.`, "dynasty"));
	let o = new Set(ct(e));
	for (let t = 0; t < Math.ceil(n.length / 2); t++) {
		let t = 0;
		for (; e.npcs.some((e) => e.id === "npc-" + t);) t++;
		let n = {
			id: "npc-" + t,
			name: st((t) => L(e, t), { used: o }),
			gender: "female",
			age: I(e, 18, 32),
			bond: I(e, -10, 15),
			rivalry: I(e, 0, 25),
			kindness: I(e, 20, 90),
			alive: !0,
			met: !1,
			talked: !1,
			appearance: {
				...Qs(e),
				ornament: "hair-" + L(e, [
					9,
					12,
					13,
					15,
					18,
					20,
					23,
					38
				])
			}
		};
		e.npcs.push(n), a.push(n);
	}
	let s = [...r, ...a];
	for (let t = s.length - 1; t > 0; t--) {
		let n = I(e, 0, t);
		[s[t], s[n]] = [s[n], s[t]];
	}
	let c = [...Ct.map((e, t) => ({
		roleClass: "service",
		courtRank: -1,
		serviceRank: t
	})), ...St.map((e, t) => ({
		roleClass: "consort",
		courtRank: t,
		serviceRank: 0
	}))], l = !1;
	for (let e of r) e.roleClass = "service", e.courtRank = -1, e.role = "Cung nhân";
	for (let t of s) {
		let n = L(e, c.filter((n) => (n.courtRank !== 9 || !l) && Mr(e, n.courtRank, t)));
		Object.assign(t, n, {
			deposed: !1,
			innerExiled: !1,
			lastPromotionMonth: e.p.months
		}), delete t.innerExileUntil, t.courtRank === 9 && (l = !0), t.role = t.roleClass === "consort" ? Tc(e, t.courtRank, t.id) : Ct[t.serviceRank], t.appearance.robe = t.roleClass === "consort" ? "robe-" + bt(t.courtRank) : L(e, Hn(t.serviceRank)).id, t.roleClass === "service" && !vr({ role: "maid" }, M(t.appearance.ornament)) && (t.appearance.ornament = "hair-5"), e.world.positions[t.id] = "garden", z(e, `Tân đế phong ${t.name} làm ${t.role}.`, "court");
	}
	let u = new Set(n.map((e) => e.id));
	for (let [t, n] of Object.entries(e.world.residents)) u.has(n) && delete e.world.residents[t];
	let d = s.filter((e) => e.roleClass === "consort").sort((e, t) => t.courtRank - e.courtRank);
	for (let t of ["lotus", "moon"]) if (!e.world.residents[t] && d.length) {
		let n = d.shift();
		e.world.residents[t] = n.id, e.world.positions[n.id] = t;
	}
	return e.visit = null, Kt(e), aa(e), e.courtCeremonies = s.filter((e) => e.courtRank >= 7).sort((e, t) => t.courtRank - e.courtRank).map((t) => ({
		npc: t.id,
		month: e.p.months
	})), Xi(e), t.courtAccession = {
		month: e.p.months,
		retained: r.map((e) => e.id),
		departed: i.map((e) => e.id),
		added: a.map((e) => e.id)
	}, e.legacy.lastWorldNames = [...new Set([...e.legacy.lastWorldNames || [], ...ct(e)])], !0;
}
var Yo = (e) => !e.intro && !e.entryStory && !e.notices.length && !e.sideEvents?.length && !e.imperialSecret?.scene && ![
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
	"fashion",
	"guqin",
	"caro",
	"tea",
	"sisterEvent",
	"adoptionChoice"
].some((t) => e[t]);
function Xo(e, t = !1) {
	if (!e.favoredRoute || t) {
		let n = !!(t && !e.imperialSecret?.infertile && F(e) < .1 / .8);
		e.favoredRoute = {
			version: 1,
			enabled: n,
			phase: n ? "waiting" : "ordinary",
			emperor: ke(e)?.name || "",
			usurper: null,
			firstNightMonth: null,
			pregnancySeen: !1,
			pregnancyGift: !1,
			whiteMoonDismissed: !1,
			lastMonth: -1,
			lastFashionYear: 0,
			pending: [],
			scene: null
		};
	}
	return e.favoredRoute;
}
function Zo(e) {
	let t = e.favoredRoute;
	return !t?.enabled || !e.p.alive || e.p.outside ? !1 : t.scene ? !0 : Yo(e) ? !!(je(e) && e.p.ageMonths >= 219 && !e.p.prison && !N(e) || t.pending.length) : !1;
}
function Qo(e) {
	if (!Zo(e)) return !1;
	let t = e.favoredRoute;
	return t.scene ? !0 : (t.pending = t.pending.filter((t) => [
		"rebellion",
		"fashion",
		"pregnancy",
		"injury"
	].includes(t.kind) ? Ae(e) : t.kind === "revenge" && Me(e)), t.pending.length ? t.scene = t.pending.shift() : je(e) && e.p.ageMonths >= 219 && !e.p.prison && !N(e) && (t.scene = {
		kind: "first",
		month: e.p.months,
		step: 0,
		granted: !1
	}), !!t.scene);
}
function $o(e) {
	let t = Xo(e);
	if (t.lastMonth === e.p.months || (t.lastMonth = e.p.months, !e.p.alive || e.p.outside)) return !1;
	let n = e.npcs.find((e) => e.id === "prince" && e.alive);
	return Ae(e) && t.phase === "active" && n && n.age >= 18 && !t.pending.some((e) => e.kind === "rebellion") && F(e) < .01 ? (t.pending.push({
		kind: "rebellion",
		month: e.p.months,
		step: 0,
		won: F(e) < .5
	}), !0) : Me(e) && !t.pending.some((e) => e.kind === "revenge") && F(e) < .01 ? (t.pending.push({
		kind: "revenge",
		month: e.p.months,
		step: 0,
		won: F(e) < .5
	}), !0) : !1;
}
function es(e) {
	let t = e.favoredRoute;
	return !Ae(e) || !e.p.pregnancy || e.p.pregnancy.consortChild || t.pregnancySeen ? !1 : (t.pregnancySeen = !0, t.pending.push({
		kind: "pregnancy",
		month: e.p.months,
		step: 0,
		granted: !1
	}), !0);
}
function ts(e, t, n) {
	let r = e.favoredRoute;
	return !Ae(e) || !t?.playerLook || n?.id === "player" || r.lastFashionYear === t.year || (r.lastFashionYear = t.year, F(e) >= .5) ? !1 : (r.pending.push({
		kind: "fashion",
		month: e.p.months,
		year: t.year,
		step: 0,
		granted: !1
	}), !0);
}
function ns(e, t) {
	if (!Ae(e) || ![
		"punishment",
		"crownExecution",
		"coldpalace",
		"imperialSecret"
	].includes(t)) return !1;
	let n = "Hoàng đế nổi giận nhưng không nỡ lấy mạng nàng, đổi án phạt thành lãnh cung ba mươi sáu tháng.";
	return N(e) ? (e.p.coldPalace.kind = "temporary", e.p.coldPalace.since = e.p.months, e.p.coldPalace.months = 36, e.p.coldPalaceUntil = e.p.months + 36, e.p.prison = 36, e.result = {
		title: "Chiếu phạt được đổi",
		text: n,
		success: !1,
		effects: {}
	}) : qn(e, n, {
		kind: "temporary",
		months: 36,
		ignoreProtection: !0,
		allowSisterPlea: !1
	}), z(e, n, "court"), !0;
}
function rs(e, t) {
	if (!t.granted) {
		if (t.granted = !0, t.kind === "fashion") {
			for (let t = 0; t < 3; t++) Gc(e, "jade", "Hoàng đế bù đắp sau hội hoa khôi", !1);
			z(e, "Hoàng đế đến viện, ban ba rương ngọc để bù đắp sau hội hoa khôi.", "court");
		} else if (t.kind === "pregnancy") Ue(e), e.p.supplies[ze.id] = Math.min(9999, e.p.supplies[ze.id] + 1), e.favoredRoute.pregnancyGift = !0, z(e, "Hoàng đế ban một viên An Thai Hoàn trong lần mang thai đầu tiên, dặn nàng nhất định phải dùng.", "family");
		else if (t.kind === "injury") {
			let n = e.npcs.find((e) => e.id === t.npc);
			n && (n.innerExiled = !0, n.innerColdUntil = "life", n.deposed = !0), Ue(e), e.p.supplies[Le.id] = Math.min(9999, e.p.supplies[Le.id] + 1), e.favoredRoute.lastInjury = t.key, z(e, `Hoàng đế điều tra việc hủy dung, đày ${n?.name || "kẻ thủ ác"} vào lãnh cung vĩnh viễn và ban một viên Dịch Dung đan cho nàng.`, "court");
		}
	}
}
function is(e) {
	let t = e.favoredRoute?.scene;
	if (!t) return null;
	let n = e.p.name;
	return (t.kind === "fashion" ? [
		["Hoàng đế", `Nàng có vẻ không vui sao, ${n}?`],
		[n, "Nàng lặng im, không đáp."],
		["Hoàng đế", "Bảo bối, năm nay ta không thể công khai thiên vị nàng là hoa khôi. Nhưng mà ta sẽ bù đắp cho nàng…"],
		["Ngự thưởng", "Đã nhận 3 rương ngọc."],
		["Hoàng đế", "Đến hoa khôi tranh nhau sứt đầu mẻ trán cũng chỉ được nhận một rương. Bảo bối, nàng xem, trân bảo ta đều dành cho nàng. Ta không thèm triệu kiến hoa khôi, mà chạy đến với nàng…"]
	] : t.kind === "pregnancy" ? [
		["Hoàng đế", `${n}, nghe tin nàng có thai, ta liền tới thăm.`],
		["Hoàng đế", "Đây là An Thai Hoàn. Linh dược này rất quý, hiếm có khó tìm, vài năm mới luyện được một viên."],
		["Ngự thưởng", "Đã nhận 1 viên An Thai Hoàn · Cất trong Túi đồ → Đồ vật khác."],
		["Hoàng đế", "Bảo bối, nàng nhất định phải ăn. Ta muốn nàng và con đều bình an."]
	] : t.kind === "injury" ? [
		["Hoàng đế", `Ai dám làm tổn thương ${n}, trẫm nhất định điều tra đến cùng.`],
		["Thánh chỉ", `${e.npcs.find((e) => e.id === t.npc)?.name || "Kẻ thủ ác"} bị đày vào lãnh cung vĩnh viễn, không còn được xuất hiện trong cung.`],
		["Ngự thưởng", "Đã nhận 1 viên Dịch Dung đan · Cất trong Túi đồ → Đồ vật khác."],
		["Hoàng đế", "Nàng hãy dưỡng thương. Dịch Dung đan này ta đã chuẩn bị cho nàng."]
	] : null)?.[t.step] ?? null;
}
function as(e) {
	let t = e.favoredRoute, n = ke(e), r = e.npcs.find((e) => e.id === "prince");
	t.oldEmperor = {
		name: n.name,
		age: n.age,
		month: e.p.months
	}, t.usurper = r.name, t.phase = "usurpation", t.pending = [], e.dynasty.predecessors.push({
		cause: "rebellion",
		...t.oldEmperor
	}), e.dynasty.death = null, e.dynasty.lastSuccessionMonth = e.p.months;
	let i = {
		...structuredClone(r),
		id: "emperor",
		role: "Hoàng đế",
		portraitIdentity: "prince",
		alive: !0,
		met: !0,
		talked: !0,
		retired: !1
	};
	e.npcs[e.npcs.indexOf(n)] = i, r.alive = !1, r.promotedToEmperor = !0, e.pendingTitle = e.decree = e.coronation = e.story = null, e.courtCeremonies = [], e.imperialSecret.status = "cancelled", e.imperialSecret.scene = null, t.scene = {
		kind: "usurpation",
		month: e.p.months,
		step: 0
	}, z(e, `Thân vương ${i.name} làm phản thành công. Hoàng đế ${n.name} băng hà, ngôi báu đổi chủ.`, "dynasty"), Jo(e), vp(e, n.name);
}
function os(e, t) {
	t.deposedRoyal || t.royal === !1 || (t.deposedRoyal = {
		title: t.title,
		titleHonorific: t.titleHonorific ?? null,
		month: e.p.months
	}, t.title = t.gender === "Hoàng tử" ? "Quận vương" : "Quận chúa", t.titleHonorific = null, t.royal = !1, t.secretProxy && (t.secretProxy.promised = !1), t.milestones.push({
		month: e.p.months,
		title: `Tân triều tước phong hiệu cũ, đổi thành ${t.title}`
	}));
}
function ss(e, t, { assignRank: n, enterDowager: r } = {}) {
	let i = e.favoredRoute, a = i?.scene;
	if (!a || !e.p.alive) return { error: "Không có sự kiện đang chờ." };
	if (a.kind === "first") {
		if (t !== "accept") return { error: "Hãy nhận lời triệu kiến." };
		i.scene = null, i.phase = "first";
		let n = Uo(e, "favored-first");
		return n.error && (i.phase = "waiting", i.scene = a), n;
	}
	if (is(e)) return t === "next" ? (a.step++, a.step === (a.kind === "fashion" ? 3 : 2) && rs(e, a), is(e) ? { ok: !0 } : (i.scene = null, {
		ok: !0,
		finished: !0
	})) : { error: "Hãy đọc tiếp lời thoại." };
	if (a.kind === "rebellion") {
		if (t !== "next") return { error: "Hãy nghe tin trong cung." };
		let n = e.npcs.find((e) => e.id === "prince" && e.alive);
		if (!Ae(e) || !n) return i.scene = null, {
			ok: !0,
			unavailable: !0
		};
		if (a.won) return as(e), { ok: !0 };
		n.alive = !1, n.departure = "imprisoned", i.scene = null;
		let r = `Thân vương ${n.name} làm phản thất bại, bị tống vào ngục tối đợi ngày xử.`;
		return e.result = {
			title: "Loạn đảng bị dẹp",
			text: r,
			success: !0,
			effects: {}
		}, z(e, r, "dynasty"), { ok: !0 };
	}
	if (a.kind === "usurpation") {
		if (![
			"consort",
			"sacrifice",
			"temple"
		].includes(t)) return { error: "Hãy chọn số phận ở tân triều." };
		if (t !== "consort") return i.scene = null, i.phase = "ended", Zc(e, t === "sacrifice" ? "funeralSacrifice" : "imperialTemple", t === "sacrifice" ? `Nàng chọn tuẫn táng, đi theo tiên đế ${i.emperor}.` : "Nàng chọn rời cung, vào chùa xuống tóc làm ni cô.", { ignorePet: !0 }), {
			ok: !0,
			ended: !0
		};
		let r = I(e, 0, 7);
		i.phase = "usurper", i.scene = null, e.p.coldPalace = null, e.p.coldPalaceUntil = null, e.p.prison = 0, e.p.lastImperialVisit = null, e.p.cooldowns.imperial = -99, n(e, r, "Tân đế thu nhận vào hậu cung");
		for (let t of e.p.children) os(e, t);
		let a = `Tân đế ${i.usurper} phong nàng làm ${R(e.p)}. Các con của tiên đế mất phong hiệu cũ: con trai trở thành Quận vương, con gái trở thành Quận chúa. Cuộc sống ở tân triều bắt đầu.`;
		return e.result = {
			title: "Ở lại tân triều",
			text: a,
			success: !0,
			effects: {},
			favoredCourtAppointments: !0
		}, z(e, a, "dynasty"), { ok: !0 };
	}
	if (a.kind === "revenge") return t === "skip" ? (i.scene = null, z(e, "Nàng gác ý định trả thù, tiếp tục cuộc sống ở tân triều.", "court"), { ok: !0 }) : t !== "assassinate" || !Me(e) ? { error: "Không thể thực hiện việc này." } : a.won ? (ke(e).alive = !1, i.scene = {
		kind: "heir",
		month: e.p.months,
		step: 0
	}, z(e, `Nàng ám sát tân đế ${i.usurper} thành công, trả thù cho tiên đế ${i.emperor}.`, "dynasty"), { ok: !0 }) : (i.scene = null, i.phase = "ended", Zc(e, "favoredRevengeFailed", `Âm mưu ám sát ${i.usurper} bị phát giác. Tân đế ban án tử, không ai có thể cứu nàng.`, { ignorePet: !0 }), {
		ok: !0,
		ended: !0
	});
	if (a.kind === "heir") {
		let n = e.p.children.find((e) => e.id === t && e.gender === "Hoàng tử" && e.alive !== !1 && !e.consortChild);
		if (!n && t !== "other") return { error: "Hãy chọn một người kế vị." };
		let a;
		n ? (a = n.name, n.title = "Hoàng đế", n.royal = !0, n.titleHonorific = null, delete n.deposedRoyal, n.milestones.push({
			month: e.p.months,
			title: "Đăng cơ sau biến loạn"
		})) : a = st((t) => L(e, t), {
			gender: "male",
			surname: ot(i.emperor),
			used: new Set(ct(e))
		}), e.dynasty.successor = {
			name: a,
			child: n?.id ?? null,
			month: e.p.months
		}, e.p.rankTitle = n ? "Thánh Mẫu Hoàng Thái Hậu" : "Mẫu Hậu Hoàng Thái Hậu";
		let o = ke(e);
		return e.dynasty.predecessors.push({
			cause: "assassination",
			month: e.p.months,
			name: o.name,
			age: o.age
		}), e.dynasty.lastSuccessionMonth = e.p.months, {
			ok: !0,
			...r(e, { text: `${n ? "Con trai nàng" : "Hoàng tử"} ${a} đăng cơ. Nàng được tôn làm ${e.p.rankTitle}, tiếp tục cuộc sống ở tân triều.` })
		};
	}
	return { error: "Lựa chọn không hợp lệ." };
}
function cs(e) {
	let t = Xo(e);
	if (t.version !== 1 || typeof t.enabled != "boolean" || ![
		"ordinary",
		"waiting",
		"first",
		"active",
		"usurpation",
		"usurper",
		"ended"
	].includes(t.phase) || typeof t.emperor != "string" || !Array.isArray(t.pending) || t.pending.length > 20 || !Number.isInteger(t.lastMonth) || t.lastMonth > e.p.months) throw Error("Tuyến Yêu phi không hợp lệ.");
	if (t.enabled && e.imperialSecret?.infertile) throw Error("Hai tuyến Yêu phi và hoàng đế vô sinh không thể cùng xuất hiện.");
	if (t.courtAccession) {
		let n = t.courtAccession, r = [
			n.retained,
			n.departed,
			n.added
		];
		if (!Number.isInteger(n.month) || n.month < 0 || n.month > e.p.months || r.some((t) => !Array.isArray(t) || t.some((t) => !e.npcs.some((e) => e.id === t && e.gender === "female"))) || new Set(r.flat()).size !== r.flat().length) throw Error("Danh sách hậu cung tân triều không hợp lệ.");
	}
	for (let n of [...t.pending, ...t.scene ? [t.scene] : []]) {
		if (![
			"first",
			"fashion",
			"pregnancy",
			"injury",
			"rebellion",
			"usurpation",
			"revenge",
			"heir"
		].includes(n.kind) || !Number.isInteger(n.month) || n.month < 0 || n.month > e.p.months || !Number.isInteger(n.step) || n.step < 0 || n.step > 4) throw Error("Sự kiện Yêu phi không hợp lệ.");
		if (["rebellion", "revenge"].includes(n.kind) && typeof n.won != "boolean") throw Error("Kết quả biến loạn không hợp lệ.");
	}
}
