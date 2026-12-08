var Gs = /* @__PURE__ */ t({
	DICH_DUNG_DAN: () => Le,
	DOWRY_MESSAGE: () => Nc,
	ELIXIR_DROP_RATES: () => Re,
	PET_DROP_RATES: () => Wc,
	SAVE_KEY: () => Ks,
	acknowledge: () => wc,
	addLog: () => z,
	advanceMonthlyHealth: () => gc,
	age: () => qs,
	ageLabel: () => Js,
	appearance: () => Qs,
	apply: () => cc,
	award: () => tc,
	begin: () => ic,
	blocked: () => uc,
	chance: () => lc,
	checkAchievements: () => Xc,
	checkFamilyAchievements: () => Yc,
	clamp: () => P,
	create: () => nc,
	currentEvent: () => yc,
	demote: () => Bc,
	department: () => Ys,
	die: () => Zc,
	dismissDowry: () => Fc,
	effective: () => Zs,
	eligible: () => mc,
	enforceMaidJewelry: () => br,
	equip: () => Uc,
	eventOutcome: () => bc,
	eventText: () => xc,
	format: () => sc,
	friendly: () => ac,
	giveChest: () => Gc,
	grant: () => ec,
	grantEntryDowry: () => Pc,
	grantFamilyWardrobe: () => jc,
	grantRankJewelry: () => Ac,
	grantRankRobe: () => kc,
	grantServiceRobe: () => Ec,
	increaseEnvy: () => Lc,
	interact: () => qc,
	issuePromotionDecree: () => Rc,
	newLife: () => rc,
	nextMonth: () => vc,
	openChest: () => Kc,
	pick: () => L,
	promote: () => zc,
	rand: () => F,
	range: () => I,
	rankLabel: () => R,
	resolve: () => Cc,
	resolveMonthlyMortality: () => _c,
	restoreServiceRobe: () => Dc,
	retireEmpressCommonEvents: () => Sc,
	rival: () => oc,
	runPlan: () => fc,
	salary: () => Xs,
	selectEvent: () => hc,
	setHairstyle: () => $s,
	setPlan: () => dc,
	startExam: () => Vc,
	submitExam: () => Hc,
	titleFor: () => Tc,
	treat: () => Jc,
	validate: () => Qc,
	validateDowry: () => Ic,
	validateEntryWardrobe: () => Mc
}), Ks = "cam-tu-cung-lifetimes-v2", P = (e, t = 0, n = 100) => Math.min(n, Math.max(t, e));
function F(e) {
	let t = e.rng >>> 0;
	return t ^= t << 13, t ^= t >>> 17, t ^= t << 5, e.rng = t >>> 0 || 2654435769, e.rng / 4294967296;
}
var I = (e, t, n) => Math.floor(F(e) * (n - t + 1)) + t, L = (e, t) => t[I(e, 0, t.length - 1)], qs = (e) => Math.floor(e.ageMonths / 12), Js = (e) => `${qs(e)} tuổi${e.ageMonths % 12 ? " " + e.ageMonths % 12 + " tháng" : ""}`;
function R(e) {
	return e.outside ? "Người tự do" : e.role === "candidate" ? "Tú nữ · Chờ tuyển" : e.role === "maid" ? Ct[e.serviceRank] : e.rankTitle || St[e.rank].name;
}
function Ys(e) {
	return wt.find((t) => t.id === e.department);
}
function Xs(e) {
	return e.outside ? 10 : e.role === "maid" ? [
		8,
		16,
		30,
		55
	][e.serviceRank] : e.role === "candidate" ? 8 : vt.includes(e.rankTitle) ? 150 : St[e.rank].pay;
}
function Zs(e, t) {
	if (t === "beauty" && oo(e)) return 0;
	let n = e.p, r = n.stats[t] || 0;
	for (let e of [n.appearance.robe, n.appearance.ornament]) {
		let n = M(e);
		n && (r += n[t] || 0);
	}
	return r += he(e)?.bonuses?.[t] || 0, P(r);
}
function Qs(e) {
	let t = {
		faceSystemVersion: 118,
		face: I(e, 0, 2),
		eyes: I(e, 0, Kr - 1),
		nose: I(e, 0, Wr - 1),
		mouth: I(e, 0, Gr - 1),
		huadian: I(e, 0, Zr.length - 1),
		front: I(e, 0, ei.length - 1),
		back: I(e, 0, 2),
		robe: "robe-0",
		ornament: null
	}, n = Or(e.rng);
	return n !== null && (t.vipFace = n), t;
}
function $s(e, t) {
	return !Number.isInteger(t) || !ei.some((e) => e.id === t) ? { error: "Kiểu tóc không hợp lệ." } : e.p.alive ? (e.p.appearance.front = t, { ok: !0 }) : { error: "Cuộc đời đã khép lại." };
}
function z(e, t, n = "event") {
	e.log.unshift({
		month: e.p.months,
		age: e.p.ageMonths,
		text: t,
		kind: n
	}), e.log.length > 350 && (e.log.length = 350);
}
function ec(e, t, n, r = !0, i = "other") {
	let a = M(t);
	if (!a || !g(e, a, i) || (e.p.confiscatedItems?.includes(t) && (e.p.confiscatedItems = e.p.confiscatedItems.filter((e) => e !== t), e.p.collectionRevision = (e.p.collectionRevision || 0) + 1), e.legacy.collection.includes(t) || e.legacy.collection.push(t), e.p.inventory.includes(t))) return !1;
	e.p.inventory.push(t), C(e, t, i);
	let o = me(t);
	if (o?.perks.bondGift && !(e.p.petBondClaims ??= []).includes(t)) {
		e.p.petBondClaims.push(t);
		for (let t of e.npcs.filter((e) => e.alive)) t.bond = P(t.bond + o.perks.bondGift, -100, 100), t.petBondGift = (t.petBondGift || 0) + o.perks.bondGift;
	}
	return r && e.notices.push({
		title: "Nhận vật phẩm",
		text: `${M(t).name} · ${n}`,
		item: t
	}), !0;
}
function tc(e, t) {
	let n = e.p.achievementClaims ??= [];
	if (e.legacy.achievements[t]) {
		let r = Wn[t];
		return r && !n.includes(t) && (n.push(t), ec(e, r, "Đạt lại thành tựu trong kiếp này", !1) && z(e, `Nhận ${M(r).name} khi đạt lại thành tựu.`, "reward")), !1;
	}
	n.push(t), e.legacy.achievements[t] = {
		life: e.legacy.lives,
		month: e.p.months
	};
	let r = Wn[t];
	return r && ec(e, r, "Thành tựu"), e.legacy.points = (e.legacy.points || 0) + 1, e.notices.push({
		title: "Thành tựu mới",
		achievement: t,
		text: "Điểm luân hồi +1"
	}), !0;
}
function nc(e = Date.now()) {
	let t = {
		version: 2,
		rankSchemaVersion: 2,
		faceSystemVersion: 118,
		rng: e >>> 0 || 372927,
		legacy: {
			lives: 0,
			deaths: 0,
			achievements: {},
			endings: {},
			histories: [],
			collection: [],
			chestsOpened: 0
		},
		p: null,
		npcs: [],
		event: null,
		result: null,
		exam: null,
		log: [],
		notices: [],
		intro: !0
	};
	return rc(t), t;
}
function rc(e) {
	if (e.p?.alive) return { error: "Cuộc đời hiện tại vẫn đang tiếp diễn." };
	let t = /* @__PURE__ */ new Set(), n = [
		...e.legacy.lastWorldNames || [],
		...ct(e),
		...(e.legacy.histories || []).map((e) => e.name)
	], r = (r = "female", i = null) => st((t) => L(e, t), {
		gender: r,
		surname: i,
		used: t,
		avoid: n
	});
	e.p && (e.legacy.lastWorldNames = ct(e)), e.legacy.lives++;
	let i = F(e) < .4, a = ks(() => F(e)), o = L(e, $e), s = Object.fromEntries(yt.map(([t]) => [t, I(e, 0, 30)]));
	i && (s.intelligence = P(s.intelligence + 4, 0, 30), s.art = P(s.art + 3, 0, 30));
	let c = L(e, wt), l = i ? Es(a[1]) : null;
	e.p = {
		name: r("female", o),
		ageMonths: 192,
		months: 0,
		lifespan: I(e, 576, 1020),
		alive: !0,
		origin: i ? "official" : "common",
		family: {
			surname: o,
			father: r("male", o),
			fatherJob: i ? a[0] : L(e, Et),
			fatherGrade: i ? a[1] : null,
			mother: r(),
			motherJob: i ? "Quản việc gia đình" : L(e, Dt)
		},
		stats: s,
		health: I(e, 72, 96),
		silver: I(e, l ?? 10, l ?? 50),
		role: i ? "candidate" : "maid",
		department: c.id,
		serviceRank: 0,
		rank: -1,
		rankTitle: null,
		highestRank: -1,
		highestService: 0,
		merit: 0,
		reputation: 0,
		favor: 0,
		envy: 0,
		prison: 0,
		outside: !1,
		illness: null,
		appearance: Qs(e),
		inventory: [],
		entryWardrobe: null,
		dowry: null,
		pet: null,
		petBondClaims: [],
		achievementClaims: [],
		chests: [],
		plan: "duty",
		actions: 5,
		visited: [],
		cooldowns: {},
		recent: [],
		counters: {
			charity: 0,
			schemes: 0,
			recoveries: 0,
			promotions: 0,
			paintings: 0,
			bestArt: 0
		},
		lastPromotion: -24,
		death: null
	}, e.p.entrySilver = e.p.silver, e.npcs = Array.from({ length: 7 }, (t, n) => ({
		id: "npc-" + n,
		name: r(),
		age: I(e, 16, 48),
		role: n === 0 ? "Cùng viện" : n === 1 ? "Cung nữ trưởng" : n === 2 ? "Nữ quan" : n === 3 ? "Tài nhân" : n === 4 ? "Mỹ nhân" : n === 5 ? "Thượng cung" : "Chưởng sự",
		bond: n === 0 ? I(e, 15, 30) : I(e, -10, 15),
		rivalry: n === 1 ? I(e, 15, 30) : I(e, 0, 10),
		kindness: I(e, 20, 90),
		alive: !0,
		appearance: {
			...Qs(e),
			robe: "robe-" + (n < 3 ? Math.min(n, 2) : n + 3)
		}
	}));
	for (let t of e.npcs) t.appearance.ornament = "hair-" + L(e, ai(t.role));
	return e.event = null, e.result = null, e.exam = null, e.entryStory = null, e.festival = e.guqin = e.caro = null, e.log = [], e.notices = [], e.intro = !0, e.legacy.collection = [], e.p.role === "maid" ? Ec(e, "Nhập cung · Cấp y phục") : jc(e), Ns(e.p), z(e, `${e.p.name}, 16 tuổi, con ${e.p.family.fatherJob}${i ? " " + e.p.family.fatherGrade : ""}, nhập cung với thân phận ${i ? "tú nữ" : `cung nữ tại ${c.name.toLowerCase()}`}.`, "birth"), { ok: !0 };
}
function ic(e) {
	return e.intro ? (e.intro = !1, tc(e, "first"), tc(e, e.p.origin === "official" ? "candidate" : e.p.department), e.legacy.lives >= 5 && tc(e, "fiveLives"), e.legacy.lives >= 10 && tc(e, "tenLives"), e.p.role === "candidate" && Vc(e, "selection"), !0) : !1;
}
function ac(e) {
	return e.npcs.filter((e) => e.alive && !e.innerExiled).sort((e, t) => t.bond - e.bond)[0];
}
function oc(e) {
	return e.npcs.filter((e) => e.alive && !e.innerExiled).sort((e, t) => t.rivalry - e.rivalry)[0];
}
function sc(e, t) {
	return t.replaceAll("{friend}", ac(e)?.name || "người cùng viện").replaceAll("{rival}", oc(e)?.name || "một cung nhân").replaceAll("{office}", e.p.outside ? "ngôi nhà mới" : Ys(e.p).office);
}
function cc(e, t) {
	for (let [n, r] of Object.entries(t || {})) {
		if (n === "beauty" && oo(e)) {
			e.p.stats.beauty = 0;
			continue;
		}
		if (yt.some(([e]) => e === n)) e.p.stats[n] = P(e.p.stats[n] + r);
		else if (n === "bond") {
			let t = ac(e);
			t && (t.bond = P(t.bond + r, -100, 100));
		} else if (n === "rivalry") {
			let t = oc(e);
			t && (t.rivalry = P(t.rivalry + r));
		} else n === "silver" ? e.p.silver = P(e.p.silver + r, 0, 999999) : [
			"health",
			"merit",
			"favor",
			"envy",
			"reputation"
		].includes(n) && (e.p[n] = P(e.p[n] + r));
	}
}
function lc(e, t) {
	if (!t.stat) return 100;
	let n = Zs(e, t.stat), r = Zs(e, "luck"), i = (e.p.role === "consort" ? Math.min(8, e.p.reputation / 12) : Math.min(6, e.p.merit / 15)) + (t.label.includes("người") ? Math.min(10, (ac(e)?.bond || 0) / 10) : 0);
	return Math.round(P((t.baseChance ?? 55) + (n - t.dc) * .85 + (r - 50) * .22 + i, 8, 96));
}
function uc(e) {
	return e.p.alive ? e.wishingPool ? "Hãy khép lại lời nguyện bên hồ." : e.intro ? "Hãy nhận thân phận của kiếp này." : e.exam ? "Hãy hoàn thành kỳ thi đang chờ." : e.event ? "Hãy giải quyết biến cố tháng này." : e.result ? "Hãy đọc kết quả trước khi sang tháng." : null : "Cuộc đời đã khép lại.";
}
function dc() {
	return !1;
}
function fc() {
	return "";
}
function pc(e) {
	return !e.outside && (e.role === "maid" ? e.serviceRank >= 2 : ["candidate", "consort"].includes(e.role));
}
function mc(e, t) {
	let n = e.p;
	return !(t.familyNews && n.familyNews?.[t.familyNews] !== void 0 || t.where === "empress" && !fs(e) || fs(e) && t.where !== "empress" && !["illness", "cold"].includes(t.group) || t.id === "sickfriend" && (n.outside || pc(n)) || t.id === "sick-matron" && !pc(n) || t.group === "white-moon" && mt(e) || t.group === "white-moon" && n.months - Math.max(n.cooldowns["white-moon-return"] ?? -60, n.cooldowns["white-moon-lake"] ?? -60) < 60 || t.group === "white-moon" && (!n.alive || n.prison || n.coldPalace || n.coldPalaceUntil != null || e.dynasty?.death || !e.npcs.some((e) => e.id === "emperor" && e.alive)) || [
		"promotion",
		"maidexam",
		"release"
	].includes(t.id) || t.group === "cold" || t.group === "hearing" || t.group === "illness" || t.where === "free" && !n.outside || n.outside && t.where && t.where !== "free" || n.outside && [
		"court",
		"intrigue",
		"promotion",
		"selection",
		"duty",
		"release",
		"danger"
	].includes(t.group) || t.where === "maid" && (n.role !== "maid" || n.outside) || t.where === "candidate-consort" && (!["candidate", "consort"].includes(n.role) || n.outside) || t.where === "consort" && (n.role !== "consort" || n.outside) || t.department && t.department !== n.department || t.minAge && qs(n) < t.minAge || t.minMonths && n.months < t.minMonths || n.cooldowns[t.id] !== void 0 && n.months - n.cooldowns[t.id] < (t.cooldown || 5) || t.id === "promotion" && (n.rank >= 9 || n.merit < 35 + n.rank * 4 || n.reputation < 20 + n.rank * 4 || n.months - n.lastPromotion < 12) || t.id === "maidexam" && (n.serviceRank >= 3 || n.merit < 25 + n.serviceRank * 15) || t.id === "specialselection" && (n.merit < 40 || n.stats.art < 35));
}
function hc(e) {
	let t = e.p;
	if (t.illness) return At.find((e) => e.id === "illness");
	if (!fs(e) && t.envy >= 70 && !t.outside && !t.prison && !t.coldPalace && t.coldPalaceUntil == null && t.months - (t.cooldowns.hearing ?? -12) >= 12) return At.find((e) => e.id === "hearing");
	let n = At.filter((t) => mc(e, t));
	n.length || (n = At.filter((t) => fs(e) ? t.where === "empress" && !t.familyNews : [
		"festival",
		"library",
		"rain"
	].includes(t.id)));
	let r = n.map((e) => {
		let n = e.group === "white-moon" ? .5 : 1;
		return e.department && (n = 3), e.group === "fortune" && (n *= .6 + t.stats.luck / 70), e.group === "intrigue" && (n *= .5 + t.stats.malice / 80 + t.envy / 60), e.group === "kind" && (n *= .6 + t.stats.kindness / 90), e.group === "promotion" && (n *= 3), e.group === "danger" && (n *= 1 + (100 - t.stats.luck) / 100), t.recent.includes(e.id) && (n *= .08), n;
	}), i = F(e) * r.reduce((e, t) => e + t, 0);
	for (let e = 0; e < n.length; e++) if (i -= r[e], i <= 0) return n[e];
	return n.at(-1);
}
function gc(e) {
	let t = e.p;
	qs(t) > 50 && F(e) < .25 && cc(e, { health: -1 }), !t.illness && F(e) < .012 + (100 - t.health) * 35e-5 + (qs(t) > 55 ? .008 : 0) + De(t) && (t.illness = {
		name: L(e, [
			"Phong hàn",
			"Sốt kéo dài",
			"Suy nhược",
			"Ho dai dẳng"
		]),
		months: 0
	}), t.illness && (t.illness.months++, cc(e, { health: -I(e, 3, 8) }));
}
function _c(e, t = Zc) {
	let n = e.p;
	return n.ageMonths >= n.lifespan ? (t(e, "longevity", "Tuổi cao đã khép lại cuộc đời của bạn. Bạn ra đi bình yên."), {
		death: !e.p.alive,
		rescued: e.p.alive
	}) : qs(n) > 60 && F(e) < Oe(n) ? (t(e, "disease", "Bạo bệnh đột ngột đã khép lại cuộc đời của bạn."), {
		death: !e.p.alive,
		rescued: e.p.alive
	}) : n.health <= 0 ? (t(e, n.illness ? "disease" : "exhaustion", n.illness ? "Cơn bệnh kéo dài đã lấy đi sức lực cuối cùng của nàng." : "Nàng đã không còn đủ sức để tiếp tục."), {
		death: !e.p.alive,
		rescued: e.p.alive
	}) : null;
}
function vc(e, { skipEvent: t = !1, onMonthStart: n } = {}) {
	let r = uc(e);
	if (r) return { error: r };
	let i = e.p;
	if (i.months++, i.ageMonths++, i.actions = 5, i.visited = [], n?.(e), Se(e), i.silver = P(i.silver + Xs(i), 0, 999999), i.prison > 0 && i.prison--, gc(e), i.months % 12 == 0) for (let t of e.npcs) t.age++;
	for (let t of e.npcs) t.alive && F(e) < .15 && (t.bond = P(t.bond + I(e, -2, 2), -100, 100));
	let a = _c(e);
	if (a) return a;
	if (t) return Xc(e), { month: i.months };
	let o = hc(e);
	return i.cooldowns[o.id] = i.months, i.recent.unshift(o.id), i.recent = i.recent.slice(0, 7), e.event = {
		id: o.id,
		month: i.months,
		roll: F(e),
		outcomeRoll: F(e),
		context: {
			friend: ac(e)?.name,
			rival: oc(e)?.name
		}
	}, z(e, `Tháng ${i.months}: ${o.title}.`, "month"), Xc(e), { event: o.id };
}
function yc(e) {
	return Fe(e, e.event ? At.find((t) => t.id === e.event.id) : null);
}
function bc(e, t) {
	let n = lc(e, t), r = e.event.roll * 100 < n, i = r ? t.success : t.failure || t.success;
	if (!i.variants?.length) return {
		odds: n,
		won: r,
		outcome: i
	};
	let a = e.event.outcomeRoll;
	if (a === void 0) {
		let t = Math.floor(e.event.roll * 4294967296) >>> 0;
		for (let n of e.event.id) t = Math.imul(t ^ n.charCodeAt(0), 16777619) >>> 0;
		t = Math.imul(t ^ t >>> 16, 2246822507) >>> 0, a = t / 4294967296;
	}
	let o = a * i.variants.reduce((e, t) => e + t.weight, 0);
	return {
		odds: n,
		won: r,
		outcome: i.variants.find((e) => (o -= e.weight) < 0) || i.variants.at(-1)
	};
}
function xc(e) {
	let t = yc(e);
	return t ? sc(e, t.text) : "";
}
function Sc(e) {
	if (!fs(e)) return !1;
	let t = !1, n = e.event && At.find((t) => t.id === e.event.id);
	return n && n.where !== "empress" && n.group !== "illness" && !(n.group === "cold" && (e.p.coldPalace || e.p.coldPalaceUntil != null)) && (e.event = null, t = !0), e.story?.kind === "envy" && (e.story = null, t = !0), t;
}
function Cc(e, t) {
	if (Sc(e) || ht(e)) return {
		ok: !0,
		skipped: !0
	};
	if (!e.p.alive || !e.event || e.exam) return { error: "Không có biến cố cần xử lý." };
	let n = yc(e), r = n?.choices[t];
	if (!r) return { error: "Lựa chọn không hợp lệ." };
	let i = r.cost ?? r.success?.cost ?? 0;
	if (i > e.p.silver) return { error: `Cần ${i} bạc để chọn việc này.` };
	let { odds: a, won: o, outcome: s } = bc(e, r);
	n.familyNews && ((e.p.familyNews ??= {})[n.familyNews] = e.p.months), e.p.silver -= i, cc(e, s.effects);
	let c = "";
	if (s.favoredMoon === "dismiss" && (e.favoredRoute.whiteMoonDismissed = !0), s.charity && e.p.counters.charity++, s.scheme && e.p.counters.schemes++, s.illness && !e.p.illness && (e.p.illness = {
		name: "Bệnh kéo dài",
		months: 0
	}), s.cure && (e.p.illness && e.p.counters.recoveries++, e.p.illness = null), s.promote && (c = zc(e, !1)), s.servicePromote && (c = zc(e, !0)), s.demote && (c += Bc(e)), s.prison && (e.p.prison = Math.max(e.p.prison, s.prison)), s.leave && (e.p.outside = !0, e.p.prison = 0, tc(e, "freedom")), s.punishment) {
		if (e.p.envy >= 90 && qs(e.p) >= 18) return e.event = null, Zc(e, "punishment", "Án phạt cuối cùng được ban xuống. Nàng không còn cơ hội trở về."), {
			death: !e.p.alive,
			rescued: e.p.alive
		};
		e.p.prison = 6, cc(e, { envy: -20 }), c += " Nàng bị quản thúc sáu tháng.";
	}
	return e.event = null, z(e, `${r.label}: ${s.text}${c}`, o ? "success" : "setback"), s.death ? (Zc(e, s.death, s.text), {
		death: !e.p.alive,
		rescued: e.p.alive
	}) : e.p.health <= 0 ? (Zc(e, e.p.illness ? "disease" : "exhaustion", "Sức khỏe suy kiệt sau biến cố tháng này."), {
		death: !e.p.alive,
		rescued: e.p.alive
	}) : (e.result = {
		title: o ? r.stat ? "Vượt qua phép thử" : n.title : "Một bước chông chênh",
		text: s.text + c,
		effects: s.effects,
		success: o,
		odds: r.stat ? a : null,
		nextExam: s.exam || null
	}, Xc(e), {
		success: o,
		odds: a
	});
}
function wc(e) {
	if (!e.result) return !1;
	let t = e.result.nextExam;
	return e.result = null, t && Vc(e, t), !0;
}
function Tc(e, t, n = "player") {
	return Fs(e, t, (t) => L(e, t), n);
}
function Ec(e, t, n = !0) {
	let r = Hn(e.p.serviceRank), i = r.filter((t) => !e.p.inventory.includes(t.id)), a = L(e, i.length ? i : r);
	return ec(e, a.id, t, n), e.p.appearance.robe = a.id, a;
}
function Dc(e) {
	let t = e.p, n = Hn(t.serviceRank).find((e) => t.inventory.includes(e.id)), r = M(t.appearance.robe), i = r?.type === "robe" && t.inventory.includes(r.id), a = n || (i ? r : t.inventory.map(M).find((e) => e?.type === "robe"));
	a && (t.appearance.robe = a.id), br(e);
}
function Oc(e) {
	let t = e.p;
	!t.alive || e.imperialSecret?.status !== "amnesia" || t.role !== "maid" || !t.petSacrifices?.some((e) => e.cause === "imperialSecret") || M(t.appearance?.robe)?.type === "robe" || !Array.isArray(t.inventory) || Dc(e);
}
function kc(e, t) {
	let n = Fn(e.p.rank), r = n.filter((t) => !e.p.inventory.includes(t.id)), i = L(e, r.length ? r : n);
	return ec(e, i.id, t), e.p.appearance.robe = i.id, i;
}
function Ac(e, t) {
	let n = In(e.p), r = n.filter((t) => !e.p.inventory.includes(t.id)), i = L(e, r.length ? r : n);
	return ec(e, i.id, t), i;
}
function jc(e) {
	let t = e.p;
	if (!e.intro || !t.alive || t.role !== "candidate" || t.entryWardrobe) return null;
	let n = t.family.fatherGrade ?? null, r = L(e, zn("robe", n)), i = L(e, zn("hair", n));
	for (let t of [r, i]) ec(e, t.id, "Y phục gia đình chuẩn bị", !1);
	return Object.assign(t.appearance, {
		robe: r.id,
		ornament: i.id
	}), t.entryWardrobe = {
		robe: r.id,
		ornament: i.id,
		fatherGrade: n
	}, t.entryWardrobe;
}
function Mc(e) {
	let t = e.p.entryWardrobe;
	if (t && (t.fatherGrade !== null && typeof t.fatherGrade != "string" || !zn("robe", t.fatherGrade).some((e) => e.id === t.robe) || !zn("hair", t.fatherGrade).some((e) => e.id === t.ornament))) throw Error("Y phục nhập cung không hợp lệ.");
}
var Nc = "Phụ mẫu tiễn bạn nhập cung, liền đem một phần gia sản làm của hồi môn cho bạn";
function Pc(e) {
	let t = e.p;
	if (!t.alive || t.dowry || !["candidate", "maid"].includes(t.role)) return null;
	let n = Bn(t.family.fatherGrade), r = Gc(e, n, "Của hồi môn", !1), i = t.origin === "official" ? t.entrySilver : void 0, a = i === void 0 ? {} : { silver: i };
	return t.dowry = {
		chest: r.id,
		tier: n,
		month: t.months,
		fatherGrade: t.family.fatherGrade ?? null,
		...a
	}, e.notices.push({
		kind: "dowry",
		title: "Phụ mẫu tiễn nhập cung",
		text: Nc,
		chest: n,
		chestId: r.id,
		month: t.months,
		...a
	}), z(e, `${Nc}. Nhận một rương ${n === "jade" ? "ngọc" : n === "silk" ? "gấm" : "gỗ"}${i === void 0 ? "" : ` cùng ${i} bạc khởi đầu`}.`, "reward"), r;
}
function Fc(e) {
	let t = e.notices.findIndex((e) => e.kind === "dowry");
	return t < 0 ? { error: "Không có hồi môn đang chờ." } : (e.notices.splice(t, 1), { ok: !0 });
}
function Ic(e) {
	let t = e.p.dowry, n = e.notices.filter((e) => e.kind === "dowry"), r = e.p.entrySilver;
	if (r !== void 0 && (!Number.isInteger(r) || (e.p.origin === "official" ? !Ds(e.p.family.fatherGrade, r) : r < 10 || r > 50))) throw Error("Bạc khởi đầu không hợp lệ.");
	if (t) {
		if (!(t.item === void 0 ? typeof t.chest == "string" && t.chest.length > 0 && t.tier === Bn(t.fatherGrade) : t.chest === void 0 && Rn(t.fatherGrade).some((e) => e.id === t.item)) || !Number.isInteger(t.month) || t.month < 0 || t.month > e.p.months || t.fatherGrade !== null && typeof t.fatherGrade != "string") throw Error("Hồi môn không hợp lệ.");
		let n = e.p.chests.find((e) => e.id === t.chest);
		if (n && n.tier !== t.tier) throw Error("Rương hồi môn không hợp lệ.");
		if (t.silver !== void 0 && (e.p.origin !== "official" || t.silver !== r)) throw Error("Bạc hồi môn không hợp lệ.");
	}
	if (n.length > 1 || n.some((e) => !t || e.month !== t.month || e.text !== "Phụ mẫu tiễn bạn nhập cung, liền đem một phần gia sản làm của hồi môn cho bạn" || e.silver !== t.silver || (t.item === void 0 ? e.item !== void 0 || e.chest !== t.tier || e.chestId !== t.chest : e.item !== t.item || e.chest !== void 0))) throw Error("Thông báo hồi môn không hợp lệ.");
}
function Lc(e, t) {
	let n = e.p.envy;
	cc(e, { envy: I(e, t === "pregnancy" ? 6 : 3, t === "pregnancy" ? 14 : 9) });
	let r = e.p.envy - n;
	return z(e, `${t === "pregnancy" ? "Tin thai lan khắp nội viện" : "Phẩm vị vừa thăng khiến người trong cung chú ý"} · Đố kỵ +${r}.`, "envy"), r;
}
function Rc(e, t) {
	let n = e.p;
	Lc(e, "promotion");
	let r = {
		kind: "rank-decree",
		title: n.role === "maid" ? "Chiếu chỉ bổ nhiệm" : "Chiếu chỉ sắc phong",
		rankTitle: R(n),
		role: n.role,
		reason: t,
		month: n.months,
		robe: n.appearance.robe,
		text: `Phụng chỉ, ${n.role === "maid" ? "bổ nhiệm" : "sắc phong"} ${n.name} làm ${R(n)}. ${t}. Ban bộ ${M(n.appearance.robe).name}.`
	};
	return e.notices.push(r), n.role === "consort" && n.rank >= 7 && Ai(e), r;
}
function zc(e, t = !1) {
	let n = e.p;
	if (ps(n), t) {
		if (n.serviceRank >= 3) return " Nàng đã ở bậc Tổng quản ma ma.";
		n.serviceRank++, n.highestService = Math.max(n.highestService, n.serviceRank), Ec(e, "Thăng cấp cung nữ"), Ac(e, "Thăng chức");
	} else {
		if (n.rank >= 8) return " Phụng vị cần được sắc phong qua kỳ ngộ riêng.";
		n.rank++, n.rankTitle = Tc(e, n.rank), n.highestRank = Math.max(n.highestRank, n.rank), kc(e, "Sắc phong " + R(n)), Ac(e, "Sắc phong");
	}
	return n.merit = Math.max(0, n.merit - 25), n.lastPromotion = n.months, n.counters.promotions++, Rc(e, t ? "Tận tâm phụng sự, thăng một cấp cung nữ" : "Tài đức được ghi nhận, thăng một phẩm"), tc(e, "promotion"), Xc(e), " Nàng được phong " + R(n) + ", nhận bộ y phục theo cấp mới.";
}
function Bc(e) {
	let t = e.p;
	ps(t);
	let n = R(t);
	if (t.role === "maid") t.serviceRank = Math.max(0, t.serviceRank - 1), Dc(e);
	else if (t.role === "consort") {
		t.rank = Math.max(0, t.rank - 1), t.rankTitle = Tc(e, t.rank);
		let n = "robe-" + bt(t.rank);
		t.inventory.includes(n) && (t.appearance.robe = n);
	}
	let r = R(t);
	return n === r ? "" : ` Nàng bị giáng từ ${n} xuống ${r}.`;
}
function Vc(e, t) {
	if (e.exam || !e.p.alive) return !1;
	let n = e.p.paintingPool;
	if (!Array.isArray(n) || !n.length) {
		n = Array.from({ length: Ls.length }, (e, t) => t);
		for (let t = n.length - 1; t > 0; t--) {
			let r = I(e, 0, t);
			[n[t], n[r]] = [n[r], n[t]];
		}
		n.at(-1) === e.p.lastPaintingSubject && ([n[0], n[n.length - 1]] = [n.at(-1), n[0]]), e.p.paintingPool = n;
	}
	let r = n.pop();
	return e.p.lastPaintingSubject = r, e.exam = {
		kind: t,
		subject: r,
		strokes: [],
		startedMonth: e.p.months
	}, !0;
}
function Hc(e, t) {
	if (!e.exam || !e.p.alive) return { error: "Không có kỳ thi đang diễn ra." };
	if (!Number.isFinite(t) || t < 0 || t > 100) return { error: "Điểm tranh không hợp lệ." };
	let n = e.exam, r = e.p;
	if (ps(r), n.kind === "selection" && r.role === "consort") return e.exam = null, e.result = {
		title: "Phẩm vị không đổi",
		text: `Nàng đã được sắc phong, tiếp tục giữ ngôi ${R(r)}.`,
		success: !0,
		effects: {}
	}, {
		ok: !0,
		stale: !0,
		rank: r.rank
	};
	let i = Us(t, Zs(e, "art"), Zs(e, "intelligence")), { artBonus: a, intBonus: o, total: s } = i;
	r.counters.paintings++, r.counters.bestArt = Math.max(r.counters.bestArt, Math.round(t)), e.exam = null;
	let c;
	if (n.kind === "selection" && s < 50) return e.story = {
		kind: "selectionFail",
		title: "Tuyển tú không đạt",
		text: `Bài họa được ${s}/100. Cần từ 50 điểm để được tuyển. Nàng có thể nhận việc cung nữ hoặc xuất cung.`,
		painting: i
	}, {
		total: s,
		passed: !1
	};
	if (n.kind === "selection") {
		let t = r.role === "maid";
		Pc(e), r.role = "consort", r.rank = Ws(s), r.rankTitle = St[r.rank].name, r.highestRank = Math.max(r.rank, r.highestRank), r.lastPromotion = r.months, kc(e, "Kết quả tuyển tú"), Ac(e, "Ban thưởng tuyển tú"), Rc(e, "Vượt kỳ tuyển tú"), t && tc(e, "maidToConsort"), r.rank === 2 && tc(e, "baolin"), c = `Bài họa đạt ${s} điểm. Nàng được xếp ${r.rankTitle}, ${St[r.rank].grade.toLowerCase()}, và nhận bộ ${M(r.appearance.robe).name}.`;
	} else {
		let t = Math.round(s * .4);
		r.silver += t, cc(e, {
			art: 2,
			merit: Math.round(s / 12),
			reputation: Math.round(s / 18)
		}), s >= 70 && Gc(e, s >= 90 ? "jade" : "silk", "Thi họa đạt " + s + " điểm"), c = `Bài họa đạt ${s} điểm. Nàng nhận ${t} bạc và tích thêm công trạng.`;
	}
	return e.result = {
		title: n.kind === "selection" ? "Kết quả tuyển tú" : "Kết quả thi họa",
		text: c,
		success: !0,
		painting: i,
		effects: {},
		nextExam: null
	}, z(e, c, "exam"), Xc(e), {
		total: s,
		similarity: Math.round(t),
		rank: r.rank
	};
}
function Uc(e, t) {
	let n = M(t);
	if (!n || !e.p.inventory.includes(t)) return { error: "Nàng chưa sở hữu vật phẩm này." };
	let r = yr(e.p, n);
	return r ? { error: r } : n.type === "pet" ? (e.p.pet !== t && e.p.fantasyPets && (e.p.fantasyPets.pending = []), e.p.pet = t, { ok: !0 }) : (n.type === "robe" ? e.p.appearance.robe = t : e.p.appearance.ornament = t, { ok: !0 });
}
var Wc = {
	wood: .04,
	silk: .07,
	jade: .1
};
function Gc(e, t = "wood", n = "Ban thưởng", r = !0) {
	Object.hasOwn(Wc, t) || (t = "wood");
	let i = t === "wood" ? 1 : t === "silk" ? 2 : 3, a = F(e), o = a < Wc[t], s = !o && a < Wc[t] + Re[t], c = o ? "pet" : F(e) < .5 ? "robe" : "hair", l = An.filter((e) => e.unlock === "chest" && e.type === c && e.rarity <= i);
	if (o) {
		let t = le, n = [...new Set(l.map((e) => e.rarity))], r = F(e) * n.reduce((e, n) => e + t[n], 0), i = n.at(-1);
		for (let e of n) if (r -= t[e], r < 0) {
			i = e;
			break;
		}
		l = l.filter((e) => e.rarity === i);
	}
	let u = new Set(e.p.inventory), d = l.filter((e) => !u.has(e.id)), f = s ? Le : L(e, d.length ? d : l), p = {
		id: "chest-" + e.legacy.lives + "-" + e.p.months + "-" + I(e, 0, 1e9),
		tier: t,
		loot: f.id,
		reason: n
	};
	return e.p.chests.push(p), r && e.notices.push({
		title: "Nhận rương báu",
		text: n,
		chest: t
	}), p;
}
function Kc(e, t) {
	if (!e.p.alive) return { error: "Kiếp này đã kết thúc." };
	let n = e.p.chests.findIndex((e) => e.id === t);
	if (n < 0) return { error: "Rương đã được mở." };
	let r = e.p.chests[n], i = r.loot === Le.id;
	if (i && (Ue(e), e.p.supplies[r.loot] >= 9999)) return { error: "Dịch Dung đan đã đầy. Hãy dùng bớt trước khi mở rương." };
	e.p.chests.splice(n, 1);
	let a = !0;
	return i ? (e.p.supplies[r.loot]++, e.notices.push({
		title: "Nhận Dịch Dung đan",
		text: "Nhận 1 viên · Đã cất vào Túi đồ → Đồ vật khác.",
		supply: r.loot
	})) : (a = ec(e, r.loot, "Rương báu"), a || (e.p.silver += 25, e.notices.push({
		title: "Vật phẩm trùng",
		text: "Đã đổi thành 25 bạc."
	}))), e.legacy.chestsOpened++, z(e, `Mở rương nhận ${i ? Le.name : M(r.loot).name}${a ? "" : " · trùng vật phẩm, đổi 25 bạc"}.`, "loot"), Xc(e), {
		item: r.loot,
		duplicate: !a
	};
}
function qc(e, t, n) {
	let r = uc(e);
	if (r) return { error: r };
	let i = e.p, a = e.npcs.find((e) => e.id === t && e.alive);
	if (!a) return { error: "Người này không còn ở trong cung." };
	if (i.outside) return { error: "Nàng đã rời cung, không thể gặp họ ở đây." };
	if (i.actions <= 0) return { error: "Đã dùng hết 5 thể lực trong tháng." };
	let o = t + ":" + n;
	if (i.visited.includes(o)) return { error: "Tháng này nàng đã làm việc này." };
	let s = n === "gift" ? 15 : 0;
	if (i.silver < s) return { error: "Cần 15 bạc để chuẩn bị quà." };
	i.silver -= s, i.actions--, i.visited.push(o);
	let c = n === "gift" ? 8 : n === "help" ? 7 : 4 + Math.floor(i.stats.speech / 25);
	return a.bond = P(a.bond + c, -100, 100), n === "help" && (cc(e, {
		kindness: 1,
		health: -2
	}), i.counters.charity++), n === "chat" && cc(e, { speech: 1 }), z(e, `${n === "gift" ? "Tặng quà cho" : n === "help" ? "Giúp đỡ" : "Trò chuyện cùng"} ${a.name} · Thiện cảm +${c}.`, "relationship"), Xc(e), { change: c };
}
function Jc(e) {
	let t = uc(e);
	return t ? { error: t } : e.p.actions <= 0 ? { error: "Đã dùng hết 5 thể lực trong tháng." } : e.p.health >= 100 && !e.p.illness ? { error: "Sức khỏe đang rất tốt." } : e.p.silver < 15 ? { error: "Cần 15 bạc để mời y quan." } : (e.p.silver -= 15, e.p.actions--, cc(e, { health: 22 }), e.p.illness && (e.p.illness = null, e.p.counters.recoveries++), z(e, "Mời y quan: sức khỏe hồi phục, cơn bệnh được điều trị.", "health"), Xc(e), { ok: !0 });
}
function Yc(e) {
	let t = (e.p.children || []).filter((e) => e.royal !== !1);
	t.length && tc(e, "firstChild"), t.some((e) => e.gender === "Hoàng tử") && t.some((e) => e.gender === "Công chúa") && tc(e, "bothChildren"), t.length >= 3 && tc(e, "largeFamily"), t.some((e) => e.gender === "Công chúa" && e.married) && tc(e, "princessMarriage"), t.some((e) => ["Vương gia", "Thân vương"].includes(e.title) || e.milestones?.some((e) => ["Phong vương", "Đặc cách phong Thân vương"].includes(e.title))) && tc(e, "princeInvestiture"), t.some((e) => ["Thái tử", "Hoàng đế"].includes(e.title)) && tc(e, "crownPrince"), vt.includes(e.p.rankTitle) && (e.dowager?.active || ["empressDowager", "imperialJourney"].includes(e.p.death?.cause)) && tc(e, "empressDowager");
}
function Xc(e) {
	if (!e.p.alive && e.p.death?.cause === "selectionFail") return;
	Yc(e);
	let t = e.p;
	t.months >= 120 && tc(e, "decade"), qs(t) >= 70 && tc(e, "longLife"), t.counters.charity >= 12 && tc(e, "kind"), t.counters.schemes >= 8 && tc(e, "schemer"), t.silver >= 1e3 && tc(e, "rich"), t.counters.recoveries >= 3 && tc(e, "recovery"), e.npcs.filter((e) => e.bond >= 60).length >= 3 && tc(e, "friends"), t.stats.art >= 95 && tc(e, "artist"), t.stats.intelligence >= 95 && tc(e, "wisdom"), t.counters.bestArt >= 90 && tc(e, "painter"), t.serviceRank >= 3 && tc(e, "chief"), t.rank >= 9 && tc(e, "empress"), t.inventory.filter((e) => M(e)?.type === "robe").length >= 50 && tc(e, "wardrobe"), Object.keys(e.legacy.endings).filter((e) => e !== "forced").length >= 8 && tc(e, "allEndings");
}
function Zc(e, t, n, { ignorePet: r = !1, ignoreIntercession: i = !1 } = {}) {
	if (!e.p.alive || !i && ns(e, t) || !i && t === "punishment" && en(e, n)) return !1;
	e.tea = e.sisterEvent = e.adoptionChoice = null, e.fashion = e.lake = e.wishingPool = e.imperialNight = e.dateScene = null, e.sideEvents = [];
	let a = e.p, o = r ? null : ye(e, t);
	if (o) return e.event = e.exam = e.story = e.mini = e.decree = e.pendingTitle = e.visit = e.coronation = null, e.festival = e.guqin = e.caro = null, e.result = {
		title: t === "longevity" ? "Thọ mệnh được nối dài" : "Linh thú thế mạng",
		text: t === "longevity" ? `${o.name} hóa thành một luồng linh quang ôm lấy người. Hơi thở dần ổn định, thọ mệnh được nối dài; linh thú đã tan biến.` : `${o.name} lao tới đỡ tai kiếp cho nàng. Nàng sống sót, nhưng người bạn nhỏ đã biến mất vĩnh viễn khỏi túi đồ.`,
		success: !1,
		effects: {},
		petSacrifice: o.id
	}, z(e, e.result.text, "pet"), !1;
	a.pregnancy && (a.coldPalace?.kind === "life" || a.coldPalaceUntil != null) && (n += " Thai nhi cũng không giữ được trong tai biến lãnh cung."), a.pregnancy = null, a.alive = !1, e.favoredRoute && (e.favoredRoute.scene = null, e.favoredRoute.pending = []), e.coronation = null, e.courtCeremonies = [];
	let s = [t];
	e.dowager?.active && t !== "forced" && s.push("empressDowager"), a.highestRank >= 9 && s.push("empress"), a.highestService >= 3 && s.push("chief"), a.stats.art >= 85 && a.counters.paintings >= 2 && s.push("artist"), a.counters.charity >= 12 && s.push("benevolent"), a.counters.schemes >= 8 && s.push("ruthless"), a.outside && s.push("free"), a.prison > 0 && s.push("coldpalace"), a.silver >= 1500 && s.push("wealth"), s.length === 1 && ![
		"favoredRevengeFailed",
		"rescueEmperor",
		"lakeAmbush",
		"punishment",
		"accident",
		"childbirth",
		"poison",
		"empressDowager",
		"imperialJourney",
		"imperialTemple",
		"funeralSacrifice",
		"palaceRetirement",
		"dynastyRelease"
	].includes(t) && s.push("quiet"), t === "selectionFail" && s.splice(0, s.length, "selectionFail");
	for (let n of new Set(s)) t !== "selectionFail" && (t !== "forced" || n === "forced") && (e.legacy.endings[n] = (e.legacy.endings[n] || 0) + 1);
	a.death = {
		cause: t,
		text: n,
		endings: [...new Set(s)]
	}, e.legacy.deaths++;
	let c = +!["forced", "selectionFail"].includes(t);
	return e.legacy.points = (e.legacy.points || 0) + c, e.notices.push({
		title: "Khép lại một kiếp",
		text: c ? "Điểm luân hồi +1" : t === "selectionFail" ? "Trượt tuyển tú · Không nhận điểm luân hồi" : "Cưỡng ép luân hồi · Không nhận điểm"
	}), e.legacy.histories.unshift({
		life: e.legacy.lives,
		...a.phoenixDestiny === !0 ? { phoenixDestiny: !0 } : {},
		name: a.name,
		age: a.ageMonths,
		months: a.months,
		rank: R(a),
		origin: a.origin,
		cause: t,
		endings: a.death.endings,
		appearance: { ...a.appearance },
		stats: { ...a.stats },
		children: JSON.parse(JSON.stringify(a.children || []))
	}), e.legacy.histories = e.legacy.histories.slice(0, 60), e.event = null, e.exam = null, e.festival = e.guqin = e.caro = null, e.result = null, z(e, n, "death"), t !== "forced" && Xc(e), !0;
}
function Qc(e) {
	if (!e || e.version !== 2 || !e.p || !e.legacy || !Array.isArray(e.npcs) || !Array.isArray(e.log)) throw Error("Bản lưu không đúng phiên bản.");
	ri(e), hs(e), l(e), Sc(e), Is(e), uo(e), Oc(e);
	let t = e.p;
	if (Ns(t), typeof t.name != "string" || t.name.length > 60 || !Number.isInteger(t.ageMonths) || t.ageMonths < 156 || t.ageMonths > 1500 || !Number.isInteger(t.months) || t.months < 0 || !Number.isFinite(e.rng)) throw Error("Dữ liệu cuộc đời không hợp lệ.");
	for (let [e] of yt) if (!Number.isFinite(t.stats[e]) || t.stats[e] < 0 || t.stats[e] > 100) throw Error("Chỉ số không hợp lệ.");
	for (let e of [
		"health",
		"merit",
		"reputation",
		"favor",
		"envy"
	]) if (!Number.isFinite(t[e]) || t[e] < 0 || t[e] > 100) throw Error("Chỉ số đời sống không hợp lệ.");
	if (![
		"maid",
		"candidate",
		"consort"
	].includes(t.role) || !Number.isInteger(t.serviceRank) || t.serviceRank < 0 || t.serviceRank > 3 || !Number.isInteger(t.rank) || t.rank < -1 || t.rank > 9) throw Error("Phẩm vị không hợp lệ.");
	if (!Array.isArray(t.inventory) || t.inventory.some((e) => !M(e)) || !t.inventory.includes(t.appearance.robe)) throw Error("Túi đồ không hợp lệ.");
	if (!Array.isArray(t.chests) || t.chests.some((e) => !e || !M(e.loot) && e.loot !== Le.id)) throw Error("Rương báu không hợp lệ.");
	if (e.event && !At.some((t) => t.id === e.event.id)) throw Error("Biến cố không hợp lệ.");
	if (e.event && (!Number.isFinite(e.event.roll) || e.event.roll < 0 || e.event.roll >= 1 || e.event.outcomeRoll !== void 0 && (!Number.isFinite(e.event.outcomeRoll) || e.event.outcomeRoll < 0 || e.event.outcomeRoll >= 1))) throw Error("Vận số của biến cố không hợp lệ.");
	if (e.exam && (![
		"selection",
		"art",
		"embroidery",
		"promotion"
	].includes(e.exam.kind) || !Number.isInteger(e.exam.subject) || e.exam.subject < 0 || e.exam.subject >= Ls.length || !Array.isArray(e.exam.strokes))) throw Error("Bài thi không hợp lệ.");
	if (t.paintingPool && (!Array.isArray(t.paintingPool) || t.paintingPool.length > Ls.length || new Set(t.paintingPool).size !== t.paintingPool.length || t.paintingPool.some((e) => !Number.isInteger(e) || e < 0 || e >= Ls.length))) throw Error("Danh sách đề không hợp lệ.");
	for (let n of [t.appearance, ...e.npcs.map((e) => e.appearance)]) {
		if (!Er(n.vipFace)) throw Error("Mặt VIP không hợp lệ.");
		for (let e of [
			"face",
			"eyes",
			"nose",
			"mouth",
			"front",
			"back"
		]) if (!Number.isInteger(n[e]) || n[e] < 0 || n[e] > (e === "front" ? ei.length - 1 : e === "eyes" ? Kr - 1 : e === "mouth" ? Gr - 1 : e === "nose" ? Wr - 1 : 2)) throw Error("Ngoại hình không hợp lệ.");
		if (n.huadian != null && (!Number.isInteger(n.huadian) || n.huadian < 0 || n.huadian >= Zr.length)) throw Error("Hoa điền không hợp lệ.");
		if (!M(n.robe) || n.ornament && !M(n.ornament)) throw Error("Lớp trang phục không hợp lệ.");
	}
	if (!Number.isFinite(t.silver) || t.silver < 0 || !Number.isFinite(t.lifespan) || t.lifespan < 156 || !Array.isArray(t.visited) || !Array.isArray(e.notices) || !Array.isArray(e.legacy.collection) || e.legacy.collection.some((e) => !M(e)) || !Array.isArray(e.legacy.histories) || e.legacy.histories.length > 60) throw Error("Bản lưu thiếu dữ liệu.");
	let n = [
		...Object.values(t.family),
		t.rankTitle,
		...e.npcs.flatMap((e) => [e.name, e.role]),
		t.illness?.name,
		t.death?.text,
		...e.legacy.histories.map((e) => e.rank),
		...e.notices.flatMap((e) => [e.title, e.text])
	];
	for (let e of n) if (typeof e == "string" && (/[<>]/.test(e) || e.length > 2e3)) throw Error("Nội dung bản lưu không hợp lệ.");
	if (e.exam) {
		if (e.exam.strokes.length > 3e3) throw Error("Bài vẽ quá lớn.");
		for (let t of e.exam.strokes) if (!Array.isArray(t.points) || t.points.length > 3e4 || !Number.isFinite(t.width) || t.width < 1 || t.width > 16 || t.points.some((e) => !Array.isArray(e) || e.length !== 2 || e.some((e) => !Number.isFinite(e) || e < 0 || e > 1))) throw Error("Nét vẽ không hợp lệ.");
	}
	return Mc(e), Ic(e), oi(e.npcs), _e(e), Te(e), br(e), Cs(e), e.event?.id === "sickfriend" && pc(t) && (e.event.id = "sick-matron", t.cooldowns["sick-matron"] = e.event.month ?? t.months, t.recent = t.recent.map((e) => e === "sickfriend" ? "sick-matron" : e)), e;
}
function $c(e, t) {
	if (!t) return 0;
	let n = e.p.children?.find((e) => e.id === t.id);
	return n && Number.isFinite(n.month) ? Math.max(0, e.p.months - n.month) : t.isChild && Number.isFinite(t.month) ? Math.max(0, e.p.months - t.month) : Math.max(0, Number.isFinite(t.ageMonths) ? t.ageMonths : (t.age ?? 18) * 12);
}
var el = (e, t) => !!t && $c(e, t) >= 36;
function tl(e, t) {
	let n = $c(e, t);
	return n < 12 ? ["đang cần được vỗ về và chăm sóc giấc ngủ", "nhớ hơi ấm của mẫu hậu, nằm yên hơn khi được người bế"] : n < 36 ? [
		"đang mải chơi với món đồ chơi yêu thích",
		"nhớ mẫu hậu, cứ ngóng về phía cửa khi nghe tiếng người",
		"đang buồn ngủ, muốn được nhũ mẫu dỗ dành"
	] : n < 72 ? [
		"đang mải chơi, muốn khoe món đồ chơi mới với mẫu hậu",
		"nhớ mẫu hậu và mong được người kể chuyện",
		"mong được ra vườn chơi cùng các anh chị"
	] : n < 144 ? [
		"đang mải chơi nên hơi lơ là bài học",
		"mong được mẫu hậu khen bài tập vừa hoàn thành",
		"nhớ mẫu hậu, muốn được ở bên người lâu hơn"
	] : n < 192 ? [
		"đang ham vui, đôi lúc xao nhãng việc học",
		"muốn được mẫu hậu tin tưởng nhưng còn nhiều điều bỡ ngỡ",
		"đang cố học cách gánh vác trách nhiệm, mong mẫu hậu chỉ bảo"
	] : null;
}
