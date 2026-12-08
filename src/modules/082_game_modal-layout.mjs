function ty(e) {
	let t = e.querySelector("#app .bottom-nav");
	if (!t) return;
	let n = Math.min(t.getBoundingClientRect().top, ...[...t.children].map((e) => e.getBoundingClientRect().top));
	e.documentElement.style.setProperty("--inner-court-nav-top", `${Math.floor(n - 12)}px`);
}
function ny(e = window) {
	let t = e.visualViewport, n = e.document.documentElement.style, r = () => {
		n.setProperty("--modal-viewport-height", `${Math.round(t?.height || e.innerHeight)}px`), n.setProperty("--modal-viewport-top", `${Math.round(t?.offsetTop || 0)}px`), ty(e.document);
	};
	r(), e.addEventListener("resize", r), t?.addEventListener("resize", r), t?.addEventListener("scroll", r);
}
function ry(e, t) {
	let n = e.querySelector(".modal"), r = n?.querySelector(".modal-content");
	if (!r) return;
	n.dataset.modal = t, t === "inner-court" && ty(e.ownerDocument);
	let i = [...r.querySelectorAll(":scope > .choices, .event-outfit-actions, .intro-actions, .lake-actions, .ceremony-controls, .wish-actions")], a = r.querySelector("#account-form"), o = a?.querySelector("button[type=submit]");
	o && o.setAttribute("form", a.id);
	let s = [...o ? [o] : [], ...r.querySelectorAll(":scope > button.full, :scope > a.full, .fitting-info > button, .decree-scroll > button, .decree-scroll > .choices, .coronation-decree > button, .qin-result > button, .festival-result > button, .lake-fishing > .fishing-reel")];
	if (!i.length && !s.length) return;
	let c = r.ownerDocument.createElement("footer");
	c.className = "modal-actions", c.setAttribute("aria-label", "Lựa chọn");
	for (let e of i) {
		for (let t of [...e.children]) t.matches("button") ? c.append(t) : r.append(t);
		e.remove();
	}
	for (let e of s) r.contains(e) && (e.matches(".choices") ? c.append(...e.children) : c.append(e), e.matches(".choices") && e.remove());
	if (c.children.length) {
		if (c.children.length > 3 && c.classList.add("many-actions"), t === "inner-court") {
			let e = r.querySelector(":scope > .inner-plot-warning");
			e && c.prepend(e);
		}
		n.classList.add("has-modal-actions"), n.append(c);
	}
}
