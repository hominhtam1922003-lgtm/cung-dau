var py = "BXH reset vào lúc 21:00 mỗi ngày";
function my(e = Date.now()) {
	return "v78:" + (/* @__PURE__ */ new Date(Number(e) - 840 * 60 * 1e3)).toISOString().slice(0, 10);
}
var hy = (e) => Number.isSafeInteger(e) && e >= 217, gy = (e, t) => Number(hy(e)) - Number(hy(t)), _y = An.filter((e) => [
	"robe",
	"hair",
	"pet"
].includes(e.type)).map((e) => e.id), vy = new Set(_y), yy = (e) => [...new Set([
	...e.legacy.collection || [],
	...e.p.inventory,
	...(e.p.petSacrifices || []).map((e) => e.id)
].filter((t) => vy.has(t) && !e.p.confiscatedItems?.includes(t)))].sort();
function by(e) {
	if (e.intro) return null;
	let t = e.p, n = Math.max(t.fashionHonors?.ageMonths || t.ageMonths, Math.min(t.ageMonths, 217));
	return JSON.parse(JSON.stringify({
		rankSchemaVersion: 2,
		life: e.legacy.lives,
		completed: !t.alive,
		endedAgeMonths: t.alive ? 0 : t.ageMonths,
		endedAppearance: t.alive ? null : t.appearance,
		name: t.name,
		role: t.role,
		rankIndex: t.rank,
		serviceRank: t.serviceRank,
		rankTitle: t.rankTitle || "",
		outside: !!t.outside,
		ageMonths: t.ageMonths,
		appearance: t.appearance,
		fashionWins: t.fashionHonors?.wins ?? 0,
		fashionAgeMonths: n,
		fashionAppearance: t.fashionHonors?.appearance ?? t.appearance,
		collectionItems: yy(e),
		collectionRevision: t.collectionRevision ?? 0,
		collectionExclusions: t.confiscatedItems ?? []
	}));
}
function xy(e) {
	e = gs(e);
	let t = (e, t, n) => Number.isSafeInteger(e) && e >= t && e <= n, n = (e, t) => typeof e == "string" && e.length <= t && !/[<>\u0000-\u001f]/.test(e);
	if (!e || typeof e.completed != "boolean" || !t(e.life, 1, 1e6) || !n(e.name, 60) || !e.name.trim() || ![
		"maid",
		"candidate",
		"consort"
	].includes(e.role) || !t(e.rankIndex, -1, 9) || !t(e.serviceRank, 0, 3) || !t(e.ageMonths, 156, 1500) || !n(e.rankTitle, 100)) throw Error("Thành tích không hợp lệ.");
	if (e.role === "consort" && e.rankIndex < 0) throw Error("Phẩm vị không hợp lệ.");
	let r = (e) => {
		if (!e || typeof e != "object" || !Er(e.vipFace)) throw Error("Thiếu ngoại hình.");
		let n = {};
		e.faceSystemVersion === 118 && (n.faceSystemVersion = 118);
		for (let [r, i] of Object.entries({
			face: 2,
			eyes: Kr - 1,
			nose: Wr - 1,
			mouth: Gr - 1,
			front: ei.length - 1,
			back: 2
		})) {
			if (!t(e[r], 0, i)) throw Error("Ngoại hình không hợp lệ.");
			n[r] = e[r];
		}
		if (e.huadian != null && !t(e.huadian, 0, Zr.length - 1)) throw Error("Hoa điền không hợp lệ.");
		if (M(e.robe)?.type !== "robe" || e.ornament != null && M(e.ornament)?.type !== "hair") throw Error("Trang phục không hợp lệ.");
		return Object.assign(n, {
			huadian: e.huadian ?? null,
			robe: e.robe,
			ornament: e.ornament ?? null
		}), e.vipFace != null && (n.vipFace = e.vipFace), n;
	}, i = r(e.appearance), a = e.endedAgeMonths ?? 0;
	if (!t(a, 0, 1500) || a > 0 && (!e.completed || a < Math.max(156, e.ageMonths))) throw Error("Tuổi kết thúc kiếp không hợp lệ.");
	let o = a ? r(e.endedAppearance) : null, s = e.collectionItems ?? [];
	if (!Array.isArray(s) || s.length > 1e3 || s.some((e) => !vy.has(e))) throw Error("Bộ sưu tập không hợp lệ.");
	let c = e.collectionRevision ?? 0, l = e.collectionExclusions ?? [];
	if (!t(c, 0, 1e9) || !Array.isArray(l) || l.length > 1e3 || l.some((e) => !vy.has(e))) throw Error("Dữ liệu mất vật phẩm không hợp lệ.");
	let u = [...new Set(s)].filter((e) => !l.includes(e)).sort(), d = e.collectionAgeMonths ?? e.ageMonths;
	if (!t(d, 156, 1500)) throw Error("Tuổi sưu tầm không hợp lệ.");
	let f = r(e.collectionAppearance ?? e.appearance), p = e.fashionWins ?? 0, m = e.fashionAgeMonths ?? e.ageMonths;
	if (!t(p, 0, 125) || !t(m, 156, 1500) || p > Math.floor((m - 156) / 12) + 1) throw Error("Thành tích hoa khôi không hợp lệ.");
	let h = r(e.fashionAppearance ?? e.appearance), g = {
		role: e.role,
		rank: e.rankIndex,
		serviceRank: e.serviceRank,
		rankTitle: e.rankTitle,
		outside: !!e.outside
	}, _ = e.role === "consort" && vt.includes(e.rankTitle);
	return {
		life: e.life,
		completed: +!!e.completed,
		endedAge: a,
		endedAppearance: o,
		name: e.name,
		power: _ ? 100 : e.role === "consort" ? 20 + e.rankIndex : e.role === "candidate" ? 10 : e.serviceRank + 1,
		rank: _ ? e.rankTitle : R(g),
		age: e.ageMonths,
		appearance: i,
		collectionItems: u,
		collectionRevision: c,
		collectionExclusions: [...new Set(l)].sort(),
		collectionAge: d,
		collectionAppearance: f,
		fashionWins: p,
		fashionAge: m,
		fashionAppearance: h
	};
}
function Sy(e, t) {
	if (!t) return !0;
	let n = xy(e), r = xy(t), i = gy(n.age, r.age);
	return i ? i > 0 : n.power > r.power || n.power === r.power && n.age < r.age;
}
