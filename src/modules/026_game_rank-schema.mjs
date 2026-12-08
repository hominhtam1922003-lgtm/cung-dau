var ls = (e) => String(e || "").normalize("NFC").toLocaleLowerCase("vi-VN").trim().replace(/\s+/g, " "), us = new Map(St.flatMap((e, t) => [e.name, ...e.titles || []].map((e) => [ls(e), t])));
us.set("tần", 6), us.set("phi", 7);
var ds = (e) => us.get(ls(e)) ?? null, fs = (e) => e?.p?.alive === !0 && e.p.role === "consort" && e.p.rank === 9 && !e.p.outside && !e.dowager?.active;
function ps(e) {
	if (e?.role !== "consort" || e.death?.posthumous) return;
	let t = ls(e.rankTitle), n = ds(t);
	t.includes("thái hậu") || (n !== null && Number.isInteger(e.rank) && e.rank >= -1 && e.rank <= 9 && (e.rank = Math.max(e.rank, n), n < e.rank && (e.rankTitle = St[e.rank].name)), e.rank === 9 && (e.rankTitle = "Hoàng hậu"), n !== null && (e.highestRank = Math.max(e.highestRank ?? -1, e.rank)));
}
var ms = ps;
function hs(e) {
	if (e.rankSchemaVersion === 2) return ms(e.p), e;
	if (e.rankSchemaVersion != null && e.rankSchemaVersion !== 1) throw Error("Phiên bản phẩm vị không hợp lệ.");
	let t = (e) => e === 8 ? 9 : e;
	e.p.rank = t(e.p.rank), e.p.highestRank = t(e.p.highestRank);
	for (let n of e.npcs || []) Number.isInteger(n.courtRank) && (n.courtRank = t(n.courtRank));
	let n = (e) => {
		e && (e.rank === 8 && (e.rank = 9, e.legacyRankSchema = 1), e.fromRank = t(e.fromRank));
	};
	n(e.p.death?.posthumous);
	for (let t of e.legacy?.histories || []) n(t.posthumous);
	for (let t of e.notices || []) t.posthumous && n(t);
	return e.pendingTitle?.rank === 8 && (e.pendingTitle = null), e.story?.kind === "favor" && e.story.target === 8 && (e.story = null), e.rankSchemaVersion = 2, ms(e.p), e;
}
function gs(e) {
	if (!e || e.rankSchemaVersion === 2) return e;
	if (e.rankSchemaVersion != null && e.rankSchemaVersion !== 1) throw Error("Phiên bản phẩm vị không hợp lệ.");
	return {
		...e,
		rankIndex: e.rankIndex === 8 ? 9 : e.rankIndex,
		rankSchemaVersion: 2
	};
}
var _s = [
	"face",
	"eyes",
	"nose",
	"mouth",
	"huadian",
	"vipFace"
], vs = (e) => JSON.stringify(_s.map((t) => e[t] ?? null)), ys = (e) => e && typeof e == "object" && [
	"face",
	"eyes",
	"nose",
	"mouth",
	"front",
	"back"
].every((t) => Number.isInteger(e[t]));
function bs(e) {
	let t = 2166136261;
	for (let n of e) t ^= n.charCodeAt(0), t = Math.imul(t, 16777619);
	return () => {
		t += 1831565813;
		let e = t;
		return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function xs(e) {
	if (e.faceSystemVersion === 118) return;
	let t = bs("legacy:" + vs(e));
	for (let [n, r] of [
		["eyes", 21],
		["nose", 11],
		["mouth", 14]
	]) e[n] = e[n] >= r && e[n] < r + 10 ? e[n] - r : Math.floor(t() * Wr);
	e.faceSystemVersion = 118;
}
function Ss(e, t) {
	for (let n of _s) e[n] == null ? delete t[n] : t[n] = e[n];
	t.faceSystemVersion = 118;
}
function Cs(e) {
	if (e.faceSystemVersion === 118) return !1;
	let t = e.p.appearance, n = vs(t), r = e.p.alive && t.faceSystemVersion !== 118;
	if (r) {
		let r = bs(JSON.stringify([
			"faces-118",
			e.p.name,
			e.p.family,
			e.legacy.lives,
			n
		]));
		t.face = Math.floor(r() * 3);
		for (let e of [
			"eyes",
			"nose",
			"mouth"
		]) t[e] = Math.floor(r() * Wr);
		t.huadian = Math.floor(r() * 10);
		let i = Dr(r);
		i === null ? delete t.vipFace : t.vipFace = i, vs(t) === n && (i === null ? t.eyes = (t.eyes + 1) % Wr : t.vipFace = (i + 1) % wr.length), t.faceSystemVersion = 118;
	}
	let i = (e, a = !0) => {
		if (!(!e || typeof e != "object")) {
			if (ys(e)) {
				e !== t && a && r && e.faceSystemVersion !== 118 && vs(e) === n ? Ss(t, e) : xs(e);
				return;
			}
			for (let [t, n] of Object.entries(e)) i(n, a && !["legacy", "npcs"].includes(t));
		}
	};
	return i(e), e.faceSystemVersion = 118, r && e.notices.push({
		title: "Cập nhật hệ thống gương mặt",
		text: "Nàng đã nhận một dung mạo ngẫu nhiên mới. Tiến trình và trang phục được giữ nguyên."
	}), !0;
}
