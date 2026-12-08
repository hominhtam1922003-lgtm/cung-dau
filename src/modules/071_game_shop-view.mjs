var J_ = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), Y_ = (e, t, n = "", r = "") => `<button class="${n}" data-action="${t}" ${r}>${e}</button>`, X_ = {
	pastries: "Biếu tặng người trong cung, giảm 10 Đố kỵ.",
	cage: "Mở một lần tìm thú. Bắt trượt: lồng trống. Thú trùng đổi bạc theo độ hiếm."
};
function Z_(e, { tab: t = "items", type: n = "all", page: r = 0, selected: i = null } = {}) {
	let a = t === "items";
	return `<div class="shop-shell"><header class="shop-heading"><h2>Kỳ trân các</h2><span class="shop-wallet"><img src="assets/v35/shop-silver.webp" alt=""><b>${e.p.silver} bạc</b></span></header><div class="shop-tabs" role="tablist" aria-label="Kỳ trân các">${[["items", "Vật phẩm"], ["trade", "Thu Mua"]].map(([e, n]) => Y_(n, "shop-tab", t === e ? "primary" : "subtle", `id="shop-tab-${e}" role="tab" aria-selected="${t === e}" aria-controls="shop-panel" data-id="${e}"`)).join("")}</div><section id="shop-panel" class="shop-tab-panel ${a ? "shop-items-panel" : "shop-trade-panel"}" role="tabpanel" aria-labelledby="shop-tab-${t}">${a ? Q_(e) : $_(e, {
		type: n,
		page: r,
		selected: i
	})}</section></div>`;
}
function Q_(e) {
	return `<div class="shop-catalog">${Ve.map((t) => {
		let n = Be(e, t.id);
		return `<article class="shop-product"><img src="${t.asset}" alt=""><div class="shop-product-copy"><h3>${t.name}</h3><p>${Qm(e, X_[t.id] || t.description)}</p>${n ? `<p class="small">Còn ${n} tháng mới được mua tiếp.</p>` : ""}${Y_(`Mua · ${t.price.toLocaleString("vi-VN")} bạc`, "buy-supply", "primary", `data-id="${t.id}" ${e.p.silver < t.price || n ? "disabled" : ""}`)}</div></article>`;
	}).join("")}</div><details class="shop-help"><summary>Thông tin vật phẩm</summary><p>Lồng thú: 60% bắt được, 40% bắt trượt. Khi bắt được: Thường 60% · Tinh xảo 26% · Quý giá 11% · Trân bảo 3%. Mỗi thú cùng phẩm chất có cơ hội như nhau.</p><p>Dịch Dung đan cũng có thể nhận từ rương thưởng.</p>${Y_("Xem và sử dụng đồ vật", "supply-bag", "subtle")}</details>`;
}
function $_(e, { type: t, page: n, selected: r }) {
	let i = W_(e, t), a = Math.max(1, Math.ceil(i.length / 3)), o = Math.max(0, Math.min(a - 1, n)), s = i.slice(o * 3, (o + 1) * 3), c = i.find((e) => e.id === r), l = c ? K_(e, c.id) : "";
	return `<div class="shop-filters" aria-label="Loại đồ thu mua">${[
		["all", "Tất cả"],
		["robe", "Y phục"],
		["hair", "Trang sức"],
		["pet", "Thú cưng"]
	].map(([e, n]) => Y_(n, "shop-filter", t === e ? "active" : "", `data-id="${e}" aria-pressed="${t === e}"`)).join("")}</div><div class="shop-sale-scroll"><div class="shop-sale-grid">${s.map((t) => Y_(`<span class="shop-sale-image">${Im(t)}</span><strong>${J_(t.name)}</strong>${[
		e.p.appearance.robe,
		e.p.appearance.ornament,
		e.p.pet
	].includes(t.id) ? "<small>Đang dùng</small>" : ""}`, "shop-select", "shop-sale-tile" + (r === t.id ? " selected" : ""), `data-id="${t.id}" aria-label="${J_(t.name)}${[
		e.p.appearance.robe,
		e.p.appearance.ornament,
		e.p.pet
	].includes(t.id) ? " · Đang dùng" : ""}" aria-pressed="${r === t.id}"`)).join("")}</div>${i.length ? "" : "<p class=\"shop-empty\">Chưa có món nào thuộc nhóm này.</p>"}</div><nav class="shop-pages" aria-label="Trang đồ thu mua">${Y_("‹", "shop-page", "subtle", `data-id="${o - 1}" aria-label="Trang trước" ${o === 0 ? "disabled" : ""}`)}<span>Trang ${o + 1}/${a} · ${i.length} món</span>${Y_("›", "shop-page", "subtle", `data-id="${o + 1}" aria-label="Trang sau" ${o === a - 1 ? "disabled" : ""}`)}</nav><div class="shop-sale-review" aria-live="polite">${c ? `<div><strong>${J_(c.name)}</strong><span>Giá thu mua <b>${H_(c.id)} bạc</b></span></div>${Y_("Bán", "shop-sell", "primary", `data-id="${c.id}" ${l ? "disabled" : ""}`)}${l ? `<p>${J_(l)}</p>` : ""}` : "<p>Chạm vào món đồ để xem giá và chọn bán.</p>"}</div>`;
}
