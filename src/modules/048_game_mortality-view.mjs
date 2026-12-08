var Xm = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]);
function Zm(e, t) {
	let n = e.person;
	return `<article class="dowager-content mortality-notice"><header class="section-title"><h2>${Xm(e.title || "Cáo phó")}</h2></header>${n ? `<div class="person large"><div class="portrait">${t(n)}</div><div class="person-info"><small>${Xm(n.role)} · ${Xm(n.age)} tuổi</small><h3>${Xm(n.name)}</h3></div></div>` : ""}<p class="story">${Xm(e.text)}</p></article><button class="primary full" data-action="accept-rewards">Tiếp tục</button>`;
}
