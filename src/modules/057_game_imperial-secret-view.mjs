var tg = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]);
function ng(e, t) {
	let n = e.imperialSecret?.scene, r = fr(e);
	if (!n || !r) return "";
	if (n.intro === !0) return `<article class="secret-intro"><p class="eyebrow">NGỰ UYỂN · NĂM ${Math.floor(n.month / 12) + 1} · THÁNG ${n.month % 12 + 1}</p><h2>Một cuộc gặp tình cờ</h2><p class="secret-intro-copy">${tg(Qn)}</p><div class="intro-actions"><button class="primary full" data-action="secret-next">Tiếp tục</button></div></article>`;
	let i = n.branch === "trust" && n.step === 7, a = n.branch === "trust" && n.step >= 5, o = n.step >= 4;
	return `<article class="secret-cg ${n.step === 3 ? "secret-startled" : ""} ${o ? "secret-revealed" : ""} ${n.step === 4 ? "secret-player-emerges" : ""} ${a ? "secret-prince-arrives" : ""} ${n.step === 5 ? "secret-prince-enters" : ""}" data-secret-cg>
  <img class="secret-background" src="assets/secret45/garden.webp" alt="Ngự uyển bên hồ sen, lối đá rộng và đình ở xa">
  <header class="secret-heading"><span>NĂM ${Math.floor(n.month / 12) + 1} · THÁNG ${n.month % 12 + 1}</span><h2>Bí mật dưới hàng liễu</h2></header>
  <div class="secret-cast" aria-label="${o ? "Nữ chính bước ra trước cây" : "Nữ chính nấp sau cây ở phía trên bên trái"}, ${a ? "Thân vương ở bên trái gần nữ chính, hoàng đế ở bên phải" : "thần y đứng phía sau hoàng đế ở bên phải"}">
   <div class="secret-observer-space"><div class="secret-player" aria-label="${tg(e.p.name)} ${o ? "được gọi ra khỏi chỗ nấp" : "nấp sau gốc liễu"}">${t(e.p.appearance, "full")}</div></div>
   <img class="secret-willow" src="assets/secret45/willow-layer.png" alt="Cây liễu ở phía trên bên trái, che trước nữ chính khi nàng chưa được gọi ra">
   <img class="secret-king" src="assets/v51/emperor-back.webp" alt="Hoàng đế áo trắng vàng, toàn thân nhìn từ sau">
   ${a ? "" : "<img class=\"secret-doctor\" src=\"assets/v91/physician-back.webp\" alt=\"Thần y đứng phía sau lưng vua, gần phía người xem, toàn thân nhìn từ sau\">"}
   ${a ? "<img class=\"secret-prince\" src=\"assets/v91/prince-back.webp\" alt=\"Thân vương áo xanh ngọc tiến vào bên trái gần nữ chính, toàn thân nhìn từ sau\">" : ""}
  </div>
  <section class="secret-dialogue" aria-label="Lời thoại"><p class="secret-speaker">${tg(r[0])}<small>${tg(r[1])}</small></p><p class="secret-full-line">${tg(r[2])}</p><p data-secret-line aria-hidden="true">${tg(r[2])}</p></section>
  <footer class="secret-actions" data-secret-actions>${i ? `<button class="primary" data-action="secret-choice" data-id="accept" ${e.p.infertile ? "disabled" : ""}>Đồng ý · Giữ kín mật ước</button><button class="subtle" data-action="secret-choice" data-id="refuse">Từ chối</button>${e.p.infertile ? "<small>Nàng không còn khả năng mang thai.</small>" : ""}` : `<button class="primary" data-action="secret-next">${n.branch === "execution" && n.step === 4 ? "Nghe mật chỉ" : "Tiếp tục"}</button>`}</footer>
 </article>`;
}
function rg(e) {
	let t = e.querySelector("[data-secret-cg]");
	if (!t) return () => {};
	let n = t.querySelector("[data-secret-line]"), r = Array.from(n.textContent), i = t.querySelector("[data-secret-actions]"), a = null, o = 0, s = !1, c = () => {
		s || (s = !0, clearInterval(a), n.textContent = r.join(""), t.classList.add("secret-line-complete"));
	}, l = () => {
		document.hidden || (o++, n.textContent = r.slice(0, o).join(""), o >= r.length && c());
	}, u = (e) => {
		s || (e.preventDefault(), e.stopImmediatePropagation(), c());
	};
	return n.textContent = "", i.addEventListener("click", u, !0), matchMedia("(prefers-reduced-motion: reduce)").matches ? c() : a = setInterval(l, 30), () => {
		clearInterval(a), i.removeEventListener("click", u, !0);
	};
}
var ig = Object.freeze([
	Object.freeze({
		id: "empty",
		weight: 35,
		silver: 0,
		title: "Một lời nguyện gửi nước",
		text: "Mặt hồ khẽ gợn rồi lặng yên. Lễ vật đã tan vào làn nước, lần này nàng không nhận được gì."
	}),
	Object.freeze({
		id: "return",
		weight: 35,
		silver: 100,
		title: "Bạc trở về, lễ vật ở lại",
		text: "Tinh linh khẽ phất tay, một trăm bạc trở lại bên bờ. Món đồ đã hiến tế vẫn ở lại dưới hồ."
	}),
	Object.freeze({
		id: "fortune",
		weight: 20,
		silver: 500,
		title: "Phúc lộc bên hồ",
		text: "Ánh ngọc dâng lên từ mặt nước. Tinh linh mỉm cười, trao nàng năm trăm bạc."
	}),
	Object.freeze({
		id: "great-fortune",
		weight: 10,
		silver: 1e3,
		title: "Đại cát lâm môn",
		text: "Hoa sen bừng sáng giữa hồ. Vận may đã mỉm cười, tinh linh ban nàng một nghìn bạc."
	})
]);
function ag(e) {
	if (!Number.isFinite(e) || e < 0 || e >= 1) throw Error("Vận số hồ ước nguyện không hợp lệ.");
	let t = Math.floor(e * 100), n = 0;
	return ig.find((e) => t < (n += e.weight));
}
function og(e) {
	let t = e.p.cooldowns.wishingPool;
	return t == null ? 0 : Math.max(0, 12 - (e.p.months - t));
}
function sg(e, t) {
	let n = M(t);
	return !n || !["robe", "hair"].includes(n.type) || n.rarity < 1 || !e.p.inventory.includes(t) ? "Hãy chọn một trang phục hoặc trang sức từ phẩm Tinh xảo trở lên trong tủ." : [e.p.appearance.robe, e.p.appearance.ornament].includes(t) ? "Món này đang mặc. Hãy tháo hoặc đổi món khác trước khi hiến tế." : "";
}
function cg(e) {
	return [...new Set(e.p.inventory)].map(M).filter((e) => e && ["robe", "hair"].includes(e.type) && e.rarity >= 1);
}
function lg(e, t) {
	let n = og(e);
	return n ? `Nàng đã cầu may, còn ${n} tháng mới được trở lại.` : e.p.silver < 100 ? "Cần đủ 100 bạc để dâng lễ." : sg(e, t);
}
function ug(e) {
	let t = og(e);
	return t ? { error: `Nàng đã cầu may, còn ${t} tháng mới được trở lại.` } : (e.wishingPool = {
		phase: "greeting",
		month: e.p.months,
		item: null
	}, { ok: !0 });
}
function dg(e) {
	let t = e.wishingPool;
	return !t || !["greeting", "confirm"].includes(t.phase) ? { error: "Hãy nghe lời tinh linh trước." } : (t.phase = "offering", t.item = null, { ok: !0 });
}
function fg(e, t) {
	if (e.wishingPool?.phase !== "offering") return { error: "Chưa đến lúc chọn lễ vật." };
	let n = sg(e, t);
	return n ? { error: n } : (e.wishingPool.item = t, e.wishingPool.phase = "confirm", { ok: !0 });
}
function pg(e) {
	let t = e.wishingPool;
	if (!e.p.alive || t?.phase !== "confirm" || t.month !== e.p.months) return { error: "Lượt cầu may này không còn hiệu lực." };
	let n = lg(e, t.item);
	if (n) return { error: n };
	let r = M(t.item), i = ag(F(e)), a = e.p.silver;
	return e.p.silver = a - 100 + i.silver, e.p.inventory = e.p.inventory.filter((e) => e !== r.id), e.legacy.collection = e.legacy.collection.filter((e) => e !== r.id), e.p.confiscatedItems = [...new Set([...e.p.confiscatedItems || [], r.id])], e.p.collectionRevision = (e.p.collectionRevision || 0) + 1, e.p.cooldowns.wishingPool = e.p.months, t.phase = "result", t.receipt = {
		outcome: i.id,
		before: a,
		after: e.p.silver,
		award: i.silver
	}, z(e, `Hồ Ước Nguyện · Dâng 100 bạc và ${r.name}. ${i.silver ? `Nhận ${i.silver} bạc.` : "Không nhận được gì."}`, "wishing"), {
		ok: !0,
		...t.receipt
	};
}
function mg(e) {
	return e.wishingPool ? (e.wishingPool = null, { ok: !0 }) : { error: "Nàng không ở Hồ Ước Nguyện." };
}
function hg(e) {
	e.wishingPool ??= null;
	let t = e.p.cooldowns.wishingPool, n = e.wishingPool;
	if (t != null && (!Number.isInteger(t) || t < 0 || t > e.p.months)) throw Error("Thời hạn cầu may không hợp lệ.");
	if (n) {
		if (!e.p.alive || ![
			"greeting",
			"offering",
			"confirm",
			"result"
		].includes(n.phase) || n.month !== e.p.months) throw Error("Lượt cầu may không hợp lệ.");
		if (["confirm", "result"].includes(n.phase)) {
			let e = M(n.item);
			if (!e || !["robe", "hair"].includes(e.type) || e.rarity < 1) throw Error("Lễ vật không hợp lệ.");
		} else if (n.item !== null) throw Error("Lễ vật chưa được chọn.");
		if (n.phase === "result") {
			let r = n.receipt, i = ig.find((e) => e.id === r?.outcome);
			if (!i || t !== n.month || r.award !== i.silver || !Number.isInteger(r.before) || r.before < 100 || r.after !== r.before - 100 + i.silver || e.p.silver !== r.after || e.p.inventory.includes(n.item)) throw Error("Kết quả cầu may không hợp lệ.");
		} else if (og(e) || n.receipt || n.phase === "confirm" && sg(e, n.item)) throw Error("Lượt cầu may chưa thanh toán không hợp lệ.");
	}
}
function gg(e, t = 0, n = 3) {
	let r = Math.max(1, Math.ceil(e.length / n)), i = Math.max(0, Math.min(r - 1, Number.isFinite(Number(t)) ? Math.trunc(Number(t)) : 0));
	return {
		page: i,
		pages: r,
		total: e.length,
		items: e.slice(i * n, (i + 1) * n)
	};
}
function _g(e, t) {
	return `<nav class="item-pagination" aria-label="Trang danh sách đồ"><button data-action="${t}" data-id="${e.page - 1}" aria-label="Trang trước" ${e.page === 0 ? "disabled" : ""}>‹</button><span role="status">Trang <b>${e.page + 1} / ${e.pages}</b></span><button data-action="${t}" data-id="${e.page + 1}" aria-label="Trang sau" ${e.page === e.pages - 1 ? "disabled" : ""}>›</button></nav>`;
}
