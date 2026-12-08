var nh = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]);
function rh(e) {
	let t = e.image ? e : ul(e);
	return t ? `<img class="souvenir-art" src="${nh(t.image)}" alt="${nh(e.name || t.name)}" width="384" height="384" decoding="async">` : "";
}
function ih(e) {
	let t = e.p.souvenirs || [];
	return t.length ? `<section class="consort-souvenirs"><h3>Đồ lưu niệm</h3><div class="souvenir-collection">${t.map((e) => `<article>${rh(e)}<div><strong>${nh(e.name)}</strong><small>Người tặng: ${nh(e.from)}</small><p>${nh(e.description)}</p></div></article>`).join("")}</div></section>` : "";
}
