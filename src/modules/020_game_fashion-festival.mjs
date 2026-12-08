var Ta = (e) => JSON.parse(JSON.stringify(e)), Ea = [
	"Sân son hôm nay rực rỡ như một bức gấm. Tiếng nhạc hòa cùng hương hoa, thật xứng một ngày hội chốn cung đình.",
	"Mỗi nàng một vẻ, mỗi bộ xiêm y một nét tài hoa. Sắc màu hài hòa khiến cả sân cung như bừng sáng.",
	"Trẫm rất hài lòng. Giờ là lúc xướng danh và ban thưởng những giai nhân của lễ hội năm nay."
], Da = {
	white: ["Bạch Ngọc Thanh Hoa", "Mây Trắng Qua Thềm"],
	black: ["Huyền Dạ Ngọc Châu", "Mực Trầm Ánh Ngọc"],
	gray: ["Ngân Sương Cẩm Tú", "Khói Ngọc Sân Rồng"],
	red: ["Hồng Liên Thịnh Yến", "Đan Phượng Vũ Khúc"],
	orange: ["Hoàng Hôn Cẩm Điện", "Ánh Cam Ngày Hội"],
	yellow: ["Kim Quang Ngự Yến", "Nắng Vàng Cung Gấm"],
	green: ["Bích Diệp Thanh Xuân", "Lục Liễu Sân Son"],
	teal: ["Ngọc Bích Hồ Thu", "Thanh Ngọc Vân Thường"],
	blue: ["Lam Thiên Cẩm Hội", "Sóng Biếc Ngự Viên"],
	purple: ["Tử Vân Thiên Hương", "Tím Ngọc Đêm Yến"],
	pink: ["Đào Hoa Cẩm Mộng", "Phấn Hồng Ngự Yến"],
	brown: ["Trầm Hương Cổ Vận", "Nâu Gấm Chiều Thu"]
}, Oa = [
	"Cẩm Tú Ngự Yến",
	"Thanh Nhã Cung Đình",
	"Xiêm Y Hoa Hội",
	"Ngọc Điện Giai Nhân"
];
function ka(e) {
	let t = e >>> 0, n = () => (t = Math.imul(t, 1664525) + 1013904223 >>> 0) / 4294967296;
	return {
		pick: (e) => e[Math.floor(n() * e.length)],
		integer: (e, t) => e + Math.floor(n() * (t - e + 1)),
		shuffle: (e) => {
			e = [...e];
			for (let t = e.length - 1; t > 0; t--) {
				let r = Math.floor(n() * (t + 1));
				[e[t], e[r]] = [e[r], e[t]];
			}
			return e;
		}
	};
}
function Aa(e) {
	let t = e.integer(0, 34);
	return t < 7 ? 0 : 1 + Math.floor((t - 7) / 4);
}
var ja = (e) => An.filter((t) => h(t) && t.type === e), Ma = (e) => {
	let t = (e, t, n) => Number.isInteger(e) && e >= t && e <= n;
	return e && Er(e.vipFace) && ["face", "back"].every((n) => t(e[n], 0, 2)) && t(e.eyes, 0, Kr - 1) && t(e.nose, 0, Wr - 1) && t(e.mouth, 0, Gr - 1) && t(e.front, 0, ei.length - 1) && (e.huadian == null || t(e.huadian, 0, Zr.length - 1)) && M(e.robe)?.type === "robe" && (e.ornament == null || M(e.ornament)?.type === "hair");
};
function Na(e) {
	let t = e.fashion, n = e.p.fashionHonors;
	t?.winnerIndex !== 0 || !["winner", "night"].includes(t.phase) || t.year <= n.lastYear || Object.assign(n, {
		wins: n.wins + 1,
		lastYear: t.year,
		ageMonths: e.p.ageMonths,
		appearance: Ta(t.playerLook)
	});
}
function Pa(e) {
	let t = e.p;
	if (t.fashionHonors !== void 0) return;
	let n = /* @__PURE__ */ new Map();
	for (let r of e.log || []) {
		let e = /^Hoa khôi lễ hội năm (\d+): (.+)\.$/u.exec(r.text || "");
		r.kind === "festival" && e && e[2] === t.name && Number(e[1]) <= t.lastFashionYear && Number.isInteger(r.age) && r.age >= 156 && r.age <= 1500 && n.set(Number(e[1]), r);
	}
	let r = [...n.keys()].sort((e, t) => e - t), i = r.at(-1) || 0;
	t.fashionHonors = {
		wins: r.length,
		lastYear: i,
		ageMonths: i ? n.get(i).age : 0,
		appearance: i ? Ta(e.fashion?.year === i && e.fashion.playerLook || t.appearance) : null
	}, Na(e);
}
var Fa = (e) => !!e.p.alive && !e.intro && !e.p.outside && !e.p.prison && !N(e) && [
	"maid",
	"candidate",
	"consort"
].includes(e.p.role) && e.npcs.some((e) => e.id === "emperor" && e.alive);
function Ia(e) {
	e.fashion ??= null, e.p.lastFashionYear ??= 0, e.p.fashionAwards ??= [], Pa(e);
	let t = e.fashion;
	if (t?.version === 1) {
		if (t.phase !== "invite") {
			let e = t.theme;
			if (!e || !Da[e.color]?.includes(e.name) || ![
				"below",
				"above",
				"between"
			].includes(e.kind) || !Number.isInteger(e.low) || !Number.isInteger(e.high) || e.low < 0 || e.high < e.low || e.high > 200) throw Error("Chủ đề thời trang cũ không hợp lệ.");
			t.theme = {
				requirement: "color",
				color: e.color,
				name: e.name
			};
		}
		t.version = 2;
	}
	if (t?.version === 2 && t.phase === "dress") {
		let e = t.theme, n = (e) => Number.isInteger(e), r = e?.requirement === "color" && Da[e.color]?.includes(e.name) && e.kind == null && e.low == null && e.high == null, i = e?.requirement === "luxury" && e.color == null && Oa.includes(e.name) && [
			"below",
			"above",
			"between"
		].includes(e.kind) && n(e.low) && n(e.high) && e.low >= 0 && e.low <= 150 && e.high >= e.low && e.high <= (e.kind === "above" ? 200 : 150) && (e.kind !== "above" || e.high === 200) && (e.kind !== "below" || e.low === 0);
		if (!r && !i) throw Error("Chủ đề thời trang cũ không hợp lệ.");
		let a = ka(t.seed), o = Wa(a), s = a.shuffle(Ua(o));
		if (!Array.isArray(t.guests) || t.guests.length !== 7) throw Error("Khách dự hội không hợp lệ.");
		t.theme = o, t.guests = t.guests.map((e, t) => ({
			...e,
			appearance: {
				...e.appearance,
				robe: s[t].robe,
				ornament: s[t].ornament
			}
		})), t.version = 3;
	}
	return t && ["draw", "spinning"].includes(t.phase) && (xa(t), t.phase = "awards"), e.fashion?.phase === "invite" && !Fa(e) && (e.fashion = null), e;
}
function La(e) {
	Ia(e);
	let t = e.p, n = Math.floor(t.months / 12) + 1;
	if (!Fa(e) || t.months % 12 != 5 || e.fashion || t.lastFashionYear >= n) return !1;
	ma(e);
	let r = (e.rng ^ Math.imul(n, 2654435761) ^ e.legacy.lives ^ 1178686280) >>> 0;
	for (let e of t.name) r = Math.imul(r ^ e.charCodeAt(0), 16777619) >>> 0;
	return e.fashion = {
		version: 3,
		month: t.months,
		year: n,
		seed: r,
		phase: "invite"
	}, t.lastFashionYear = n, z(e, `Tháng 6 · Năm ${n}: Lễ hội thời trang cung đình mở hội sau chuyện trong tháng.`, "festival"), !0;
}
var Ra = (e) => !!e.fashion && Fa(e) && !e.event && !e.story && !e.result && !e.exam && !e.mini && !e.decree && !e.coronation && !e.festival && !e.lake && !e.imperialNight && !e.guqin && !e.caro && !e.notices.length;
function za(e, t) {
	let n = [M(e), M(t)].filter(Boolean);
	return {
		luxury: n.reduce((e, t) => e + t.luxury, 0),
		colors: [...new Set(n.flatMap((e) => e.colors || sn[e.id] || []))]
	};
}
function Ba(e, t) {
	return e.kind === "below" ? t < e.high : e.kind === "above" ? t > e.low : e.kind === "between" && t >= e.low && t <= e.high;
}
var Va = (e) => e.kind === "below" ? `Dưới ${e.high}` : e.kind === "above" ? `Trên ${e.low}` : `Từ ${e.low} đến ${e.high}`, Ha = (e, t, n) => {
	let r = za(t, n);
	return (e.requirement === "luxury" || r.colors.includes(e.color)) && (e.requirement === "color" || Ba(e, r.luxury));
};
function Ua(e) {
	let t = ja("robe"), n = ja("hair");
	return t.flatMap((t) => n.filter((n) => (e.requirement === "luxury" || t.colors.includes(e.color) || n.colors.includes(e.color)) && (e.requirement === "color" || Ba(e, t.luxury + n.luxury))).map((e) => ({
		robe: t.id,
		ornament: e.id,
		luxury: t.luxury + e.luxury
	})));
}
function Wa(e) {
	let t = e.pick(on).id, n = e.pick([
		"below",
		"above",
		"between"
	]), r = Ua({
		requirement: "color",
		color: t
	}), i = [];
	for (let e = 30; e <= 150; e += 10) {
		let t = n === "below" ? {
			kind: n,
			low: 0,
			high: e
		} : n === "above" ? {
			kind: n,
			low: e,
			high: 200
		} : {
			kind: n,
			low: Math.max(0, e - 30),
			high: e
		};
		r.filter((e) => Ba(t, e.luxury)).length >= 7 && i.push(t);
	}
	return i.length || i.push({
		kind: "between",
		low: 0,
		high: 150
	}), {
		requirement: "both",
		color: t,
		...e.pick(i),
		name: e.pick(Da[t])
	};
}
function Ga(e, t = "robe") {
	let n = e.fashion;
	if (!n || !["robe", "hair"].includes(t)) return [];
	let r = n.mode === "loan" ? t === "robe" ? n.loans : n.loanJewelry : e.p.inventory;
	return [...new Set(r || [])].map(M).filter((e) => e?.type === t);
}
function Ka(e) {
	let t = e.fashion;
	if (t?.phase !== "invite" || !Ra(e)) return { error: "Hãy giải quyết chuyện tháng 6 trước khi dự hội." };
	let n = ma(e), r = ka(t.seed), i = Wa(r), a = e.p.role === "maid" ? "loan" : "owned", o = a === "loan" ? r.shuffle(ja("robe")).slice(0, 5).map((e) => e.id) : [], s = a === "loan" ? r.shuffle(ja("hair")).slice(0, 5).map((e) => e.id) : [], c = r.shuffle(Ua(i));
	if (c.length < 7) return { error: "Chưa đủ y phục phù hợp với chủ đề." };
	Object.assign(t, {
		version: 3,
		mode: a,
		theme: i,
		loans: o,
		loanJewelry: s,
		wardrobeType: "robe",
		guests: r.shuffle(n).slice(0, 7).map((e, t) => ({
			id: e.id,
			name: e.name,
			age: e.age,
			appearance: {
				...Ta(e.appearance),
				robe: c[t].robe,
				ornament: c[t].ornament
			}
		})),
		winnerIndex: Aa(r),
		praiseIndex: 0,
		playerLook: null,
		phase: "dress"
	});
	let l = Ga(e), u = Ga(e, "hair");
	return t.robe = l.find((t) => t.id === e.p.appearance.robe)?.id ?? l[0]?.id ?? null, t.ornament = u.find((t) => t.id === e.p.appearance.ornament)?.id ?? (a === "loan" ? u[0]?.id : null) ?? null, { ok: !0 };
}
function qa(e, t) {
	return e.fashion?.phase !== "dress" || !Ra(e) || !["robe", "hair"].includes(t) ? { error: "Chưa mở tủ đồ dự hội." } : (e.fashion.wardrobeType = t, { ok: !0 });
}
function Ja(e, t, n) {
	let r = e.fashion;
	return r?.phase !== "dress" || !Ra(e) || !["robe", "hair"].includes(t) || !(t === "hair" && n === null) && !Ga(e, t).some((e) => e.id === n) ? { error: "Hãy chọn đồ trong tủ dự hội." } : (r[t === "robe" ? "robe" : "ornament"] = n, { ok: !0 });
}
function Ya(e) {
	let t = e.fashion;
	if (!t?.theme) return {
		valid: !1,
		color: !1,
		luxury: !1,
		owned: !1,
		total: 0
	};
	let n = za(t.robe, t.ornament), r = Ga(e).some((e) => e.id === t.robe) && (t.ornament === null || Ga(e, "hair").some((e) => e.id === t.ornament)), i = t.theme.requirement === "luxury" || n.colors.includes(t.theme.color), a = t.theme.requirement === "color" || Ba(t.theme, n.luxury);
	return {
		valid: r && i && a,
		owned: r,
		color: i,
		luxury: a,
		total: n.luxury
	};
}
function Xa(e) {
	let t = e.fashion;
	return t?.phase !== "dress" || !Ra(e) || !Ya(e).valid ? { error: "Bộ phối chưa đạt yêu cầu của chủ đề." } : (t.playerLook = {
		...Ta(e.p.appearance),
		robe: t.robe,
		ornament: t.ornament
	}, t.phase = "scene", z(e, `Nàng dự Lễ hội thời trang cung đình · ${t.theme.name}, mặc ${M(t.robe).name}${t.ornament ? ", cài " + M(t.ornament).name : ""}.`, "festival"), { ok: !0 });
}
function Za(e) {
	let t = e.fashion;
	return t?.phase !== "scene" || !Ra(e) ? { error: "Chưa đến buổi lễ." } : (t.praiseIndex < Ea.length - 1 ? t.praiseIndex++ : (xa(t), t.phase = "awards"), { ok: !0 });
}
function Qa(e, t) {
	let n = e.fashion;
	if (n?.phase !== "awards" || !Ra(e) || t !== void 0 && t !== n.ceremony.step) return { error: "Lễ xướng danh chưa sẵn sàng." };
	if (n.ceremony.step === va.length - 1) n.phase = "winner", Na(e), z(e, `Hoa khôi lễ hội năm ${n.year}: ${eo(e).name}.`, "festival");
	else {
		n.ceremony.step++;
		let t = ya(n);
		t.kind === "award" && Sa(e, t.rank);
	}
	return { ok: !0 };
}
function $a(e) {
	let t = e.fashion;
	if (!t || !["scene", "awards"].includes(t.phase) || t.skipPaid || !Ra(e)) return { error: "Không có CG Hoa khôi đang chờ để bỏ qua." };
	if (e.p.silver < 50) return { error: "Cần đủ 50 bạc để bỏ qua CG." };
	for (t.phase === "scene" && (t.ceremony || xa(t), t.praiseIndex = Ea.length - 1, t.phase = "awards"), e.p.silver -= 50; t.phase === "awards";) Qa(e);
	return t.skipPaid = !0, z(e, "Nàng dùng 50 bạc bỏ qua CG Hoa khôi; kết quả và phần thưởng được giữ nguyên.", "festival"), { ok: !0 };
}
function eo(e) {
	let t = e.fashion;
	return t?.guests ? t.winnerIndex === 0 ? {
		id: "player",
		name: e.p.name,
		age: qs(e.p),
		appearance: t.playerLook
	} : t.guests[t.winnerIndex - 1] : null;
}
var to = (e) => e.fashion?.phase === "winner" && eo(e)?.id === "player" && Ra(e), no = (e) => je(e) ? "waiting" : qs(e.p) < 18 ? "underage" : e.p.pregnancy ? "pregnant" : null, ro = (e) => !je(e) && !rr(e) && Fa(e) && qs(e.p) >= 18 && !e.p.pregnancy;
function io(e) {
	let t = e.fashion;
	return !t || ![
		"invite",
		"dress",
		"winner"
	].includes(t.phase) ? { error: "Hãy chờ lễ hội kết thúc." } : (z(e, t.phase === "winner" ? "Lễ hội thời trang khép lại. Nàng trở về viện." : "Nàng xin rút lui khỏi Lễ hội thời trang cung đình.", "festival"), e.fashion = null, { ok: !0 });
}
function ao(e) {
	Ia(e);
	let t = e.fashion, n = e.p, r = (e, t, n) => Number.isInteger(e) && e >= t && e <= n;
	if (!r(n.lastFashionYear, 0, Math.floor(n.months / 12) + 1)) throw Error("Năm dự hội không hợp lệ.");
	let i = n.fashionHonors;
	if (!i || !r(i.wins, 0, n.lastFashionYear) || !r(i.lastYear, i.wins, n.lastFashionYear) || (i.wins === 0 ? i.lastYear !== 0 || i.ageMonths !== 0 || i.appearance !== null : !r(i.ageMonths, 156, 1500) || !Ma(i.appearance))) throw Error("Thành tích hoa khôi không hợp lệ.");
	if (wa(e), !t) return;
	if (t.skipPaid !== void 0 && (t.skipPaid !== !0 || !["winner", "night"].includes(t.phase) || !t.ceremony)) throw Error("Phí bỏ qua CG không hợp lệ.");
	if (![2, 3].includes(t.version) || !Fa(e) || t.month !== n.months || t.month % 12 != 5 || t.year !== Math.floor(n.months / 12) + 1 || n.lastFashionYear !== t.year || !r(t.seed, 0, 4294967295) || ![
		"invite",
		"dress",
		"scene",
		"awards",
		"winner",
		"night"
	].includes(t.phase)) throw Error("Lễ hội thời trang không hợp lệ.");
	if (t.phase === "invite") return;
	if (e.event || e.story || e.result || e.exam || e.mini || e.decree || e.coronation || e.festival || e.lake || e.guqin || e.caro || e.notices.length) throw Error("Lễ hội chưa đến lượt.");
	let a = t.theme, o = a?.requirement === "color" && Da[a.color]?.includes(a.name) && a.kind == null && a.low == null && a.high == null, s = a?.requirement === "luxury" && a.color == null && Oa.includes(a.name) && [
		"below",
		"above",
		"between"
	].includes(a.kind) && r(a.low, 0, 150) && r(a.high, a.low, a.kind === "above" ? 200 : 150) && (a.kind !== "above" || a.high === 200) && (a.kind !== "below" || a.low === 0), c = a?.requirement === "both" && Da[a.color]?.includes(a.name) && [
		"below",
		"above",
		"between"
	].includes(a.kind) && r(a.low, 0, 150) && r(a.high, a.low, a.kind === "above" ? 200 : 150) && (a.kind !== "above" || a.high === 200) && (a.kind !== "below" || a.low === 0);
	if (t.version === 3 ? !c : !o && !s) throw Error("Chủ đề thời trang không hợp lệ.");
	let l = t.mode === "loan" ? 5 : 0, u = (e, t) => Array.isArray(e) && e.length === l && new Set(e).size === l && e.every((e) => M(e)?.type === t);
	if (!["loan", "owned"].includes(t.mode) || t.mode === "loan" != (n.role === "maid") || !u(t.loans, "robe") || !u(t.loanJewelry, "hair") || !["robe", "hair"].includes(t.wardrobeType) || !r(t.winnerIndex, 0, 7) || !r(t.praiseIndex, 0, 2) || t.robe !== null && !Ga(e).some((e) => e.id === t.robe) || t.ornament !== null && !Ga(e, "hair").some((e) => e.id === t.ornament)) throw Error("Tủ đồ dự hội không hợp lệ.");
	let d = (e) => e && Er(e.vipFace) && ["face", "back"].every((t) => r(e[t], 0, 2)) && r(e.eyes, 0, Kr - 1) && r(e.nose, 0, Wr - 1) && r(e.mouth, 0, Gr - 1) && r(e.front, 0, ei.length - 1) && (e.huadian == null || r(e.huadian, 0, Zr.length - 1)) && M(e.robe)?.type === "robe" && (e.ornament === null || M(e.ornament)?.type === "hair");
	if (!Array.isArray(t.guests) || t.guests.length !== 7 || new Set(t.guests.map((e) => e.id)).size !== 7 || new Set(t.guests.map((e) => e.appearance?.robe + ":" + e.appearance?.ornament)).size !== 7 || t.guests.some((t) => !e.npcs.some((e) => e.id === t.id && e.alive && e.gender === "female" && e.name === t.name) || !r(t.age, 16, 150) || !d(t.appearance) || !Ha(a, t.appearance.robe, t.appearance.ornament))) throw Error("Khách dự hội không hợp lệ.");
	if (t.phase === "dress") {
		if (t.playerLook !== null) throw Error("Chưa chốt y phục dự hội.");
	} else if (!d(t.playerLook) || t.playerLook.robe !== t.robe || t.playerLook.ornament !== t.ornament || !Ya(e).valid || [
		"awards",
		"winner",
		"night"
	].includes(t.phase) && t.praiseIndex !== 2) throw Error("Bộ phối dự hội không hợp lệ.");
	if (t.phase === "night" != (e.imperialNight?.source === "fashion") || t.phase === "night" && t.winnerIndex !== 0) throw Error("Lời mời hoa khôi không hợp lệ.");
}
