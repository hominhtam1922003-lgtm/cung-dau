var xg = {
	robe: 3,
	hair: 3,
	pet: 3,
	hairstyle: 4
};
function Sg(e, t = 0, n = "robe") {
	let r = xg[n] || 6, i = Math.max(1, Math.ceil(e.length / r)), a = Math.max(0, Math.min(i - 1, Number.isFinite(Number(t)) ? Math.trunc(Number(t)) : 0));
	return {
		page: a,
		pages: i,
		total: e.length,
		size: r,
		items: e.slice(a * r, (a + 1) * r)
	};
}
function Cg(e) {
	return e.pages <= 1 ? "" : `<nav class="bag-pagination" aria-label="Chuyển trang túi đồ"><button type="button" data-action="bag-page" data-id="${e.page - 1}" aria-label="Trang trước" ${e.page === 0 ? "disabled" : ""}>‹</button><span role="status">Trang ${e.page + 1} / ${e.pages}</span><button type="button" data-action="bag-page" data-id="${e.page + 1}" aria-label="Trang sau" ${e.page === e.pages - 1 ? "disabled" : ""}>›</button></nav>`;
}
