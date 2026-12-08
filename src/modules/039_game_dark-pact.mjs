var rp = Object.freeze({
	transformation: .015,
	giftRefusal: .7,
	slander: .12,
	slanderRetaliation: .5,
	nightCooldown: 4
}), ip = (e) => structuredClone(e), ap = (e) => e.npcs.filter((t) => ne(e, t));
function op(e, t, n = "Khế ước đã khép") {
	e.p.inventory = e.p.inventory.filter((e) => e !== t), e.p.pet === t && (e.p.pet = null), ie(e, t, n);
}
function sp(e) {
	let t = ee(e);
	t.gifts ??= [];
	for (let t of [...e.notices || [], ...e.dowager?.queue || []]) {
		t.title === "Khế ước trong bóng tối" && t.person?.pactPet && (t.text = `${t.person.name} đã lập khế ước bí mật với nàng. Một dấu ấn tím sẫm lưu lại khế ước giữa hai người.`);
		let e = t.person;
		!e?.isChild || !e.pactPet || (t.title === "Đón con về cung" && (t.text = `${e.name} đã được đón về cung, đoàn tụ với mẫu thân.${e.consortTitleGranted ? ` ${e.name} được phong làm ${e.titleHonorific} ${e.title}.` : ""}`), t.title === "Chiếu ban phong hiệu" && (t.text = `${e.name} được phong làm ${e.titleHonorific} ${e.title}.`));
	}
	for (let t of x) e.p.inventory.includes(t.pet) || ie(e, t.pet, e.npcs.find((e) => e.pactPet === t.pet)?.departure || "Linh thể đã tan biến");
	return t.pending = t.pending.filter((t) => re(e, t)), t.scene && !re(e, t.scene) && (t.scene = null), e.p.alive || (t.scene = null, t.pending = []), t;
}
function cp(e, t, n, r) {
	let i = r ? {
		person: ip(r),
		...r.isChild ? { child: r.id } : {}
	} : {};
	r?.isChild && e.dowager?.active ? e.dowager.queue.push({
		id: ++e.dowager.serial,
		kind: "notice",
		title: t,
		text: n,
		...i
	}) : e.notices.push({
		kind: r?.isChild ? "family" : "dark-pact",
		title: t,
		text: n,
		...i
	}), z(e, n, "family");
}
function lp(e, t) {
	let n = S(t);
	if (!n) return null;
	let r = e.npcs.find((e) => e.id === n.id);
	return r || (r = {
		...n,
		pactPet: t,
		pactActive: !0,
		name: n.name,
		gender: "male",
		role: "Khế ước",
		age: 25,
		ageMonths: 300,
		portraitVariant: 0,
		bond: 20,
		kindness: 10,
		met: !0,
		talked: !0,
		alive: !0,
		appearance: ip(e.p.appearance),
		temper: "Tà mị, chiếm hữu",
		personality: "Tà mị, kiêu ngạo",
		pactSince: e.p.months,
		portrait: n.fullBody,
		image: n.fullBody
	}, e.npcs.push(r), r);
}
function up(e) {
	let t = e.npcs.find((e) => e.id === "emperor"), n = P((e.p.role === "consort" ? .15 : .035) + (t?.bond || 0) * .0025 + Zs(e, "luck") * 55e-5, .01, .5);
	return Math.min(.06, n * .3);
}
var dp = (e, t) => m(t).filter((t) => !e.p.inventory.includes(t.id) && !ee(e).gifts?.includes(t.id));
function fp(e, t, n = null) {
	let r = sp(e), i = T(e, t), a = dp(e, t);
	if (!e.p.alive || !i || !r.transformed.includes(t) || r.sources[t]?.source !== "new-year-lottery" || !a.length || [r.scene, ...r.pending].some((e) => e?.kind === "gift")) return !1;
	let o = n ? a.find((e) => e.id === n) : L(e, a);
	return o ? (r.pending.push({
		kind: "gift",
		pet: t,
		item: o.id,
		phase: "offer",
		month: e.p.months
	}), !0) : !1;
}
function pp(e) {
	let t = sp(e);
	if (t.scene) return !0;
	if (!e.p.alive || e.intro || e.p.outside || e.p.ageMonths < 216 || [
		"entryStory",
		"event",
		"story",
		"result",
		"exam",
		"mini",
		"decree",
		"coronation",
		"festival",
		"fashion",
		"imperialNight",
		"lake",
		"guqin",
		"caro",
		"tea",
		"wishingPool",
		"sisterEvent",
		"adoptionChoice",
		"dateScene"
	].some((t) => e[t]) || e.notices?.length || e.sideEvents?.length || e.courtCeremonies?.length || e.favoredRoute?.scene || e.favoredRoute?.pending?.length || e.imperialSecret?.scene || e.dowager?.queue?.length || e.dowager?.retinue?.pending || e.p.innerCourt?.pending) return !1;
	if (t.pending.length) return t.scene = t.pending.shift(), !0;
	if (t.lastMonth >= e.p.months) return !1;
	t.lastMonth = e.p.months;
	for (let n of x) te(e, n.pet) && F(e) < rp.transformation && t.pending.push({
		kind: "transform",
		pet: n.pet,
		phase: "omen",
		step: 0,
		month: e.p.months
	});
	let n = e.p.pregnancy;
	if (n?.pactPet && T(e, n.pactPet) && F(e) < rp.slander) {
		let r = e.npcs.filter((e) => e.alive && !e.departure && !e.innerExiled && e.gender === "female");
		if (r.length) {
			let i = L(e, r);
			t.pending.push({
				kind: "slander",
				pet: n.pactPet,
				npc: i.id,
				name: i.name,
				phase: "notice",
				month: e.p.months,
				retaliate: F(e) < rp.slanderRetaliation,
				outcome: F(e) < .5 ? "death" : "disfigurement"
			});
		}
	} else if (!n && ap(e).length && e.p.months - t.lastNight >= rp.nightCooldown && !e.p.prison && !e.p.coldPalace && F(e) < up(e)) {
		let n = L(e, ap(e));
		t.pending.push({
			kind: "night",
			pet: n.pactPet,
			phase: "invite",
			month: e.p.months
		});
	}
	let r = ap(e).filter((n) => t.sources[n.pactPet]?.source === "new-year-lottery" && dp(e, n.pactPet).length);
	return r.length && !e.p.prison && !e.p.coldPalace && F(e) < .12 && fp(e, L(e, r).pactPet), t.pending.length ? (t.scene = t.pending.shift(), !0) : !1;
}
function mp(e, t) {
	let n = sp(e), r = n.scene;
	if (!r || !e.p.alive) return { error: "Không còn chuyện khế ước đang chờ." };
	if (r.kind === "gift" && t === "receive") {
		let t = T(e, r.pet), i = p(r.item);
		if (!t || !i || i.pactGiftPet !== r.pet) return n.scene = null, {
			ok: !0,
			cancelled: !0
		};
		let a = ec(e, i.id, "Khế ước · " + t.name, !1, "pact-gift:" + r.pet);
		return a && (n.gifts.push(i.id), ((e.p.giftOrigins ??= {})[i.id] ??= []).push({
			from: t.name,
			fromId: t.id,
			month: e.p.months
		}), z(e, `${t.name} tặng nàng ${i.name}.`, "reward")), n.scene = null, {
			ok: !0,
			item: a ? i.id : null
		};
	}
	if (r.kind === "transform") {
		if (!te(e, r.pet)) return n.scene = null, { ok: !0 };
		if (r.phase === "omen" && t === "enter") return r.phase = "cg", r.step = 0, { ok: !0 };
		if (r.phase === "cg" && r.step >= 2 && (r.phase = "choice"), r.phase === "cg" && t === "next") return r.step++, r.step >= 2 && (r.phase = "choice"), { ok: !0 };
		if (r.phase !== "choice" || !["accept", "refuse"].includes(t)) return { error: "Hãy nghe hết lời của ác linh." };
		if (n.transformed.push(r.pet), n.scene = null, t === "refuse") op(e, r.pet, "Khế ước bị cự tuyệt"), cc(e, { health: -50 }), cp(e, "Vết cắn trong đêm", `${S(r.pet).name} cúi xuống cắn nàng rồi tan vào bóng tối. Sức khỏe −50. Linh thú đã bỏ đi.`), e.p.health <= 0 && Zc(e, "exhaustion", "Vết cắn của ác linh khiến nàng không thể gượng dậy.");
		else {
			let t = lp(e, r.pet);
			cp(e, "Khế ước trong bóng tối", `${t.name} đã lập khế ước bí mật với nàng. Một dấu ấn tím sẫm lưu lại khế ước giữa hai người.`, t);
		}
		return { ok: !0 };
	}
	if (r.kind === "night") {
		let i = T(e, r.pet);
		if (!i || e.p.pregnancy) return n.scene = null, {
			ok: !0,
			cancelled: !0
		};
		if (r.phase === "invite") {
			if (t === "decline") return n.lastNight = e.p.months, n.scene = null, cc(e, { health: -10 }), cp(e, "Khước từ lời gọi", `Vì nàng khước từ lời gọi, ${i.name} nổi giận, khiến dấu ấn khế ước nhói lên. Sức khỏe −10.`, i), e.p.health <= 0 && Zc(e, "exhaustion", "Dấu ấn khế ước rút cạn sức lực sau khi nàng khước từ lời gọi."), {
				ok: !0,
				health: 10
			};
			if (t === "accept") return r.phase = "night", { ok: !0 };
		}
		if (r.phase === "night" && t === "finish") {
			let t = F(e), a = t < .4 ? "Hài lòng" : t < .8 ? "Bình thường" : "Không hài lòng", o = I(e, 5, 10), s = a === "Hài lòng" ? I(e, 6, 12) : a === "Không hài lòng" ? -I(e, 4, 8) : 0, c = F(e) < Hf(e);
			return cc(e, { health: -o }), i.bond = P(i.bond + s, -100, 100), n.lastNight = e.p.months, i.pactNights = (i.pactNights || 0) + 1, c && (e.p.pregnancy = {
				since: e.p.months,
				due: e.p.months + 9,
				father: i.name,
				fatherId: i.id,
				fatherIdentity: i.id + ":" + i.name,
				consortChild: !0,
				publicParentage: !1,
				pactPet: r.pet,
				conceivedUnder: e.npcs.find((e) => e.id === "emperor")?.name
			}), Object.assign(r, {
				phase: "result",
				mood: a,
				health: o,
				bond: s,
				pregnant: c
			}), z(e, `Một đêm trôi qua bên ${i.name}. ${a}. Sức khỏe −${o}${s ? `, thiện cảm ${s > 0 ? "+" : ""}${s}` : ""}.`, "family"), e.p.health <= 0 && (n.scene = null, Zc(e, "exhaustion", "Nguyên khí suy kiệt sau đêm dài trong tẩm điện."), sp(e)), {
				ok: !0,
				pregnant: c,
				mood: a,
				health: o,
				bond: s
			};
		}
		if (r.phase === "result" && t === "continue") return n.scene = null, { ok: !0 };
	}
	if (r.kind === "slander" && t === "continue") {
		n.scene = null;
		let t = T(e, r.pet), i = e.npcs.find((e) => e.id === r.npc && e.name === r.name && e.alive);
		return !t || !i || e.p.pregnancy?.pactPet !== r.pet ? { ok: !0 } : (cc(e, { health: -2 }), z(e, `${i.name} dèm pha thai nhi của nàng; lời nhục mạ khiến nàng tổn thương. Sức khỏe −2.`, "setback"), r.retaliate && (r.outcome === "death" ? (i.alive = !1, i.deathCause = "spirit", i.deathMonth = e.p.months) : (i.appearance ??= {}, i.appearance.disfigured = !0, i.appearance.scarStyle = "spirit-burn", i.disfiguredMonth = e.p.months), cp(e, "Lời đồn sau đêm vắng", `${t.name} tự tay trả đũa kẻ đã xúc phạm mẹ con nàng. ${i.name} ${r.outcome === "death" ? "đã qua đời" : "bị hủy dung"}.`, i)), e.p.health <= 0 && Zc(e, "exhaustion", "Nàng suy kiệt sau biến cố thai kỳ."), { ok: !0 });
	}
	return r.kind === "discovery" && ["keep", "abort"].includes(t) ? (t === "abort" ? (e.p.pregnancy = null, cp(e, "Khép lại một đoạn duyên", "Nàng nghe lời hoàng đế, dùng thuốc bỏ ma thai.")) : (e.p.pregnancy && (e.p.pregnancy.pactNoTitle = !0), cp(e, "Giữ lại đứa trẻ", "Nàng xin giữ lại đứa trẻ. Hoàng đế chấp thuận, nhưng không công nhận là hoàng tự và không ban phong thưởng.")), n.scene = null, { ok: !0 }) : { error: "Lựa chọn không hợp lệ." };
}
function hp(e) {
	if (!ae(e)) return null;
	let t = e.p.pregnancy, n = ee(e), r = e.npcs.find((e) => e.id === "emperor");
	if (e.story = null, e.favoredRoute?.enabled) return op(e, t.pactPet, "Bị hoàng đế tru diệt"), t.pactNoTitle = !0, n.scene = {
		kind: "discovery",
		pet: t.pactPet,
		phase: "choice",
		month: e.p.months,
		emperor: r.name
	}, z(e, `${r.name} phát hiện ma thai, tru diệt ${S(t.pactPet).name} rồi khuyên nàng bỏ thai.`, "dynasty"), { ok: !0 };
	let i = ye(e, "punishment");
	if (i) {
		sp(e);
		let t = e.p;
		return t.role = "maid", t.rank = -1, t.rankTitle = null, t.serviceRank = 0, t.palace = null, t.prison = 0, t.coldPalace = null, t.coldPalaceUntil = null, t.nextMaidExam = t.months + 24, e.pendingTitle = e.coronation = e.decree = null, Ec(e, "Giáng làm cung nữ", !1), br(e), cp(e, "Thoát án tử", `${r.name} phát hiện nàng mang thai con của ác linh và ban án tử. ${i.name} thế mạng, tan biến. Nàng bị giáng làm cung nữ.`), {
			ok: !0,
			rescued: !0
		};
	}
	return Zc(e, "punishment", `${r.name} phát hiện nàng mang thai con của ác linh và ban án tử.`, {
		ignorePet: !0,
		ignoreIntercession: !0
	}), n.scene = null, {
		ok: !0,
		ended: !0
	};
}
function gp(e, t, n, r) {
	if (!t?.pactPet) return null;
	if (!e.p.alive || T(e, t.pactPet) !== t || e.p.actions < 1 || !["chat", "gift"].includes(n)) return { error: "Chưa thể gặp người trong khế ước." };
	let i = t.id + ":" + n;
	if (e.p.visited.includes(i)) return { error: "Tháng này đã gặp người ấy." };
	let a = n === "gift" ? e.p.pouches.find((e) => e.id === r) : null;
	if (n === "gift" && !a) return { error: "Hãy chọn một túi hương." };
	e.p.actions--, e.p.visited.push(i);
	let o = t.bond, s = a && F(e) < rp.giftRefusal, c = s ? 0 : I(e, n === "gift" ? 5 : 2, n === "gift" ? 10 : 5);
	a && !s && (e.p.pouches = e.p.pouches.filter((e) => e.id !== r)), t.bond = P(t.bond + c, -100, 100);
	let l = s ? "Đồ của con người chẳng có gì thú vị. Chi bằng cùng ta làm việc khác thú vị hơn." : a ? "Lần này ta nhận. Tâm ý của nàng, ta sẽ nhớ." : L(e, [
		"Những kẻ từng cản đường nàng, ta vẫn nhớ rõ.",
		"Đừng gọi hạ nhân. Đêm nay ta chỉ muốn nghe nàng nói.",
		"Khế ước còn đó. Nàng nghĩ ta có thể quên nàng sao?"
	]);
	return e.result = {
		title: s ? "Khước từ quà tặng" : "Lời riêng của khế ước",
		text: `${t.name}: “${l}”`,
		dialogue: l,
		npc: t.id,
		success: !s,
		effects: {},
		bondBefore: o,
		bondAfter: t.bond,
		bondGain: t.bond - o,
		giftRefused: !!s
	}, {
		ok: !0,
		change: c,
		returned: !!s
	};
}
function _p(e, t, n) {
	n.pactPet && (Object.assign(t, {
		pactPet: n.pactPet,
		pactPortraitVariant: I(e, 1, 3),
		pactNoTitle: !!n.pactNoTitle,
		hiddenOutside: !e.dowager?.active && !!T(e, n.pactPet),
		hiddenUntilEmperor: e.npcs.find((e) => e.id === "emperor")?.name,
		publicParentage: !!e.dowager?.active && !n.pactNoTitle
	}), t.hiddenOutside && cp(e, "Ẩn giấu ngoài cung", `${n.father} bế ${t.name} vào màn sương: “Ta sẽ đưa con đi. Đợi hoàng đế băng hà, mẹ con nàng sẽ gặp lại.” Đứa trẻ đã ẩn giấu ngoài cung.`));
}
function vp(e, t = null) {
	for (let n of e.p.children.filter((e) => e.pactPet && e.alive !== !1)) {
		let r = !1, i = !1;
		if (n.hiddenOutside && (e.dowager?.active || t && n.hiddenUntilEmperor === t) && (n.hiddenOutside = !1, n.pactReturned = e.p.months, n.publicParentage = !n.pactNoTitle, r = !0, (n.milestones ??= []).push({
			month: e.p.months,
			title: "Trở về cung đoàn tụ với mẫu thân"
		})), e.dowager?.active && !n.hiddenOutside && !n.pactNoTitle && !n.consortTitleGranted && e.p.months - n.month >= 72 && (n.title = n.gender === "Hoàng tử" ? "Huyện công" : "Huyện chủ", n.titleHonorific = L(e, vl(e.p.children, n)), n.consortTitleGranted = !0, i = !0, (n.milestones ??= []).push({
			month: e.p.months,
			title: "Sắc phong " + n.titleHonorific + " " + n.title
		})), r) {
			let t = n.consortTitleGranted ? ` ${n.name} được phong làm ${n.titleHonorific} ${n.title}.` : "";
			cp(e, "Đón con về cung", `${n.name} đã được đón về cung, đoàn tụ với mẫu thân.${t}`, {
				...n,
				isChild: !0
			});
		} else i && cp(e, "Chiếu ban phong hiệu", `${n.name} được phong làm ${n.titleHonorific} ${n.title}.`, {
			...n,
			isChild: !0
		});
	}
}
function yp(e) {
	let t = sp(e), n = (e, t, n) => Number.isInteger(e) && e >= t && e <= n;
	if (t.version !== 1 || !n(t.serial, 0, 1e9) || !n(t.lastMonth, 0, e.p.months) || !n(t.lastNight, -99, e.p.months) || !Array.isArray(t.transformed) || new Set(t.transformed).size !== t.transformed.length || t.transformed.some((e) => !S(e)) || !Array.isArray(t.pending) || t.pending.length > 10) throw Error("Khế ước không hợp lệ.");
	for (let [r, i] of Object.entries(t.sources)) if (!S(r) || ![
		"new-year-lottery",
		"consort-gift",
		"other"
	].includes(i.source) || !n(i.serial, 1, t.serial) || !n(i.month, 0, e.p.months)) throw Error("Nguồn linh thú không hợp lệ.");
	for (let [r, i] of Object.entries(t.revenge)) if (!S(r) || !n(i.serial, 1, t.serial) || !n(i.month, 0, e.p.months)) throw Error("Dấu vết trả thù không hợp lệ.");
	if (!Array.isArray(t.gifts) || new Set(t.gifts).size !== t.gifts.length || t.gifts.some((e) => !p(e))) throw Error("Quà khế ước không hợp lệ.");
	for (let r of [...t.pending, ...t.scene ? [t.scene] : []]) {
		if (!S(r.pet) || ![
			"transform",
			"night",
			"slander",
			"discovery",
			"gift"
		].includes(r.kind) || !n(r.month, 0, e.p.months) || typeof r.phase != "string") throw Error("Sự kiện khế ước không hợp lệ.");
		if (r.kind === "gift" && (r.phase !== "offer" || p(r.item)?.pactGiftPet !== r.pet)) throw Error("Quà của tà linh không hợp lệ.");
	}
	for (let t of (e.p.children ?? []).filter((e) => e.pactPet)) if (!S(t.pactPet) || !n(t.pactPortraitVariant, 1, 3) || t.royal !== !1 || t.successionEligible !== !1 || !t.consortChild || typeof t.hiddenOutside != "boolean") throw Error("Con của khế ước không hợp lệ.");
	return e;
}
