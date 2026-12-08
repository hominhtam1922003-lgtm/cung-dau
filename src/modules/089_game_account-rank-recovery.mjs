function ky(e, t) {
	let n = e?.p;
	return !t || typeof t.id != "string" || !Number.isInteger(t.life) || t.rank !== 9 || t.title !== "Hoàng hậu" || t.fromRank !== 8 || !Number.isInteger(t.fromPromotion) || typeof t.name != "string" || typeof t.fromTitle != "string" || !n || n.accountRankRecovery === t.id || e.legacy?.lives !== t.life || n.name !== t.name || n.alive !== !0 || n.role !== "consort" || n.phoenixDestiny !== !0 || e.dowager?.active || n.rank !== t.fromRank || n.rankTitle !== t.fromTitle || n.lastPromotion !== t.fromPromotion || n.months < t.fromPromotion ? !1 : (n.rank = t.rank, n.rankTitle = t.title, n.accountRankRecovery = t.id, Ay(e.coronation, t) && !e.coronation.npc && (e.coronation = null), Ay(e.decree, t) && (e.decree = null), Array.isArray(e.notices) && (e.notices = e.notices.filter((e) => !(e.kind === "rank-decree" && e.month === t.fromPromotion && e.rankTitle === t.fromTitle))), !0);
}
var Ay = (e, t) => e?.month === t.fromPromotion && e.title === t.fromTitle;
