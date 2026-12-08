var oo = (e) => !!e.p.disfigurement, so = "hoàng đế chợt nhớ ra ngươi đã bị hủy dung, gương mặt gớm ghiếc, liền đuổi về";
function co(e, t) {
	return oo(e) ? !1 : (e.p.disfigurement = {
		beauty: e.p.stats.beauty,
		month: e.p.months,
		npc: t
	}, e.p.stats.beauty = 0, e.p.appearance.disfigured = !0, Ie(e, t), !0);
}
function lo(e) {
	return oo(e) ? (e.p.stats.beauty = e.p.disfigurement.beauty, e.p.disfigurement = null, delete e.p.appearance.disfigured, !0) : !1;
}
function uo(e) {
	let t = e.p.disfigurement;
	if (t != null && (typeof t != "object" || !Number.isFinite(t.beauty) || t.beauty < 0 || t.beauty > 100 || !Number.isInteger(t.month) || t.month < 0 || t.month > e.p.months || typeof t.npc != "string" || !e.npcs.some((e) => e.id === t.npc))) throw Error("Tình trạng dung mạo không hợp lệ.");
	t ? (e.p.stats.beauty = 0, e.p.appearance.disfigured = !0) : delete e.p.appearance.disfigured;
}
function fo(e) {
	return Ae(e) || !oo(e) ? !1 : (e.p.lastImperialVisit = e.p.months, e.p.cooldowns.imperial = e.p.months, (e.imperialNight?.source === "fashion" || e.fashion?.phase === "winner") && (e.fashion = null), e.story = e.event = e.imperialNight = e.lake = null, e.result = {
		title: "Bị đuổi khỏi tẩm điện",
		text: so,
		dialogue: so,
		npc: "emperor",
		success: !1,
		effects: {},
		theme: "imperial"
	}, {
		ok: !0,
		rejected: !0,
		pregnant: !1
	});
}
