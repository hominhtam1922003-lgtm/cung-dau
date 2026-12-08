var mv = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]);
function hv(e, { icon: t, button: n }) {
	let r = e.notices.find((e) => e.kind === "adoption-decree"), i = e.p.children.find((e) => e.id === r?.child);
	if (!i) return "";
	let a = vi(i), o = i.adoption?.kind === "godchild";
	return `<div class="decree-scroll adoption-scroll"><div class="imperial-seal">${t("crown")}</div><h2 class="center">${o ? "Chiếu chỉ nhận con đỡ đầu" : "Chiếu chỉ ban hoàng nhi"}</h2><p class="story">${mv(r.text)}</p><img class="adoption-portrait" src="${pd(e, i)}" width="140" height="140" alt="${mv(i.gender + " " + i.name)}"><p class="center adoption-child-title">${mv(i.royal === !1 ? i.gender === "Hoàng tử" ? "Công tử" : "Tiểu thư" : i.gender)} · ${fd(e, i)}</p><h2 class="decree-title child-name aptitude-${a.id}">${mv(i.name)}</h2><p class="center"><span class="child-aptitude aptitude-${a.id}">Tư chất · ${a.name}</span></p><p class="footnote center">Con đã được ghi vào Nhân duyên · Con cái.</p>${n(o ? "Lĩnh chỉ · Nhận con đỡ đầu" : "Lĩnh chỉ · Nhận nuôi hoàng nhi", "accept-adoption-decree", "primary full")}</div>`;
}
