var U_ = new Set([
	"robe",
	"hair",
	"pet"
]);
function W_(e, t = "all") {
	return [...new Set(e.p.inventory)].map(M).filter((e) => e && U_.has(e.type) && (t === "all" || e.type === t));
}
function G_(e, t) {
	return W_(e, "robe").find((n) => n.id !== t && !yr(e.p, n));
}
function K_(e, t) {
	if (!e.p.alive) return "Kiếp này đã khép lại.";
	if (e.intro || e.p.outside) return "Hãy nhập cung trước.";
	if (e.p.prison || N(e)) return "Đang ở lãnh cung, chưa thể đến Kỳ trân các.";
	if (e.wishingPool || e.entryStory || e.dateScene || e.fashion || e.lake || e.imperialNight || e.sideEvents?.length || e.coronation || e.festival || e.guqin || e.caro || e.story || e.event || e.exam || e.mini || e.decree || e.result || e.notices?.length) return "Hãy hoàn thành việc đang chờ trước.";
	let n = M(t);
	return !n || !U_.has(n.type) || !e.p.inventory.includes(t) ? "Nàng không còn sở hữu món này." : e.p.appearance.robe === t && !G_(e, t) ? "Cần giữ một bộ y phục phù hợp để mặc." : e.p.silver + H_(t) > 999999 ? "Bạc đã gần đầy, chưa thể bán món này." : "";
}
function q_(e, t) {
	let n = K_(e, t);
	if (n) return { error: n };
	let r = M(t), i = H_(t);
	e.p.appearance.robe === t && (e.p.appearance.robe = G_(e, t).id), e.p.appearance.ornament === t && (e.p.appearance.ornament = null), e.p.pet === t && (e.p.pet = null), e.p.inventory = e.p.inventory.filter((e) => e !== t), e.legacy.collection = e.legacy.collection.filter((e) => e !== t), e.p.confiscatedItems = [...new Set([...e.p.confiscatedItems || [], t])], e.p.collectionRevision = (e.p.collectionRevision || 0) + 1, e.p.silver += i;
	let a = `Đã bán ${r.name} · Nhận ${i} bạc.`;
	return z(e, a, "shop"), {
		ok: !0,
		id: t,
		price: i,
		text: a
	};
}
