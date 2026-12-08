var Dg = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), Og = {
	1: "peony",
	2: "golden-orchid",
	3: "magnolia",
	4: "aster",
	5: "forget-me-not",
	6: "hibiscus",
	7: "jasmine",
	8: "chrysanthemum"
};
function kg(e) {
	return `<img class="fashion-flower" src="assets/fashion31/${Og[e]}.webp" alt="${Dg(_a[e].flower)}" width="320" height="320">`;
}
function Ag(e) {
	let t = _a[e];
	return `<aside class="fashion-award-gift ${t.chest ? "with-chest" : ""}" role="status" aria-label="Ngự thưởng">${kg(e)}<div class="fashion-gift-copy"><small>NGỰ THƯỞNG</small><strong>${Dg(t.flower)}</strong><span class="${t.silver ? "fashion-gift-amount" : ""}">${t.silver ? "+ " + t.silver + " bạc" : t.chest ? t.chest === "wood" ? "Hộp gỗ" : "Hộp gấm" : "Hoa khôi"}</span></div>${t.chest ? Eg(t.chest, "fashion-gift-chest") : ""}</aside>`;
}
function jg(e, t, { finished: n = !1 } = {}) {
	let r = e.fashion, i = r.ceremony, a = n ? {
		kind: "winner",
		rank: 1
	} : ya(r), o = ba(e);
	if (!i || !a) return "";
	let s = a.kind === "finalists" || a.rank <= 3, c = i.order.slice(0, 3).sort((e, t) => e - t), l = a.kind === "opening" || a.kind === "finalists" ? null : i.order[a.rank - 1];
	return `<div class="fashion-scene fashion-ceremony-scene"><img class="fashion-courtyard" src="assets/fashion31/courtyard.webp" alt="Sân lễ hội trong cung">${o.map((e, n) => {
		let r = i.order.indexOf(n) + 1;
		if (r > a.rank && a.kind !== "opening") return "";
		let o = n < 4, u = [
			13,
			37,
			63,
			87
		][n % 4], d = o ? 53 : 34, f = [
			25,
			50,
			75
		][c.indexOf(n)], p = n === l, m = p ? a.kind : a.kind === "finalists" ? "gather" : "waiting";
		return `<figure class="fashion-person fashion-award-person ${o ? "award-back-row" : "award-front-row"} ${e.id === "player" ? "fashion-player" : ""} ${s ? "in-final-line" : ""} is-${m}" style="--start-x:${u}%;--start-bottom:${d}%;--line-x:${f ?? u}%" aria-label="${Dg(e.name)}${e.id === "player" ? " · Người chơi" : ""}">${t(e.appearance, "full")}<figcaption>${Dg(e.name)}${p && r <= 3 ? `<b>${_a[r].title}</b>` : ""}</figcaption></figure>`;
	}).join("")}<img class="fashion-emperor" src="assets/v51/emperor-back.webp" alt="Hoàng đế ngồi trước sân hội"></div>`;
}
function Mg(e, t) {
	let n = e.fashion, r = ya(n), i = [
		"call",
		"depart",
		"finalists"
	].includes(r.kind), a = r.kind === "opening" ? "Hoa ngự ban" : r.kind === "finalists" ? "Ba giai nhân còn lại" : _a[r.rank].title || "Lễ xướng danh", o = n.ceremony.order[r.rank - 1] === 0, s = r.kind === "opening" ? "Bắt đầu xướng danh" : r.kind === "call" ? "Nghe ban thưởng" : r.kind === "award" ? o ? r.rank === 1 ? "Nghe lời hoàng đế" : "Tạ ơn · Lui về" : "Tiếp theo" : r.kind === "finalists" ? "Nghe xướng danh Á khôi" : "Xướng tên tiếp";
	return `<article class="fashion-cg fashion-ceremony" ${i ? `data-fashion-motion="${r.kind}" data-fashion-step="${n.ceremony.step}"` : ""}>
  ${jg(e, t)}${Pg(e)}
  <header class="fashion-cg-heading"><small>THÁNG 6 · NĂM ${n.year}</small><h2>${a}</h2></header>
  <div class="fashion-cg-dialogue" aria-live="polite"><small>${r.kind === "depart" ? "SÂN HỘI" : `HOÀNG ĐẾ · ${Dg(e.npcs.find((e) => e.id === "emperor")?.name)}`}</small><p>${Dg(Ca(e))}</p></div>
  ${r.kind === "award" ? Ag(r.rank) : ""}
  <footer class="event-outfit-actions"><button class="primary full" data-action="fashion-next" data-id="${n.ceremony.step}" ${i ? "disabled" : ""}>${s}</button></footer>
 </article>`;
}
function Ng(e) {
	let t = e.p.fashionAwards || [];
	return t.length ? `<section class="fashion-flower-collection"><h3>Hoa ngự thưởng</h3><div>${[...t].reverse().map((e) => `<article>${kg(e.rank)}<div><strong>${Dg(e.flower)}</strong><small>${_a[e.rank].title || "Hạng " + e.rank} · Lễ hội năm ${e.year}</small></div></article>`).join("")}</div></section>` : "";
}
function Pg(e) {
	return `<button class="fashion-skip" data-action="fashion-skip" ${e.p.silver < 50 ? "disabled" : ""} aria-label="Bỏ qua CG Hoa khôi · 50 bạc">Skip <small>50 bạc</small></button>`;
}
