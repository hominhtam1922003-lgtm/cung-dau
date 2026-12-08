var lv = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]);
function uv(e) {
	let t = e.entryStory;
	if (!t) return "";
	let n = js[t.background], r = av(e)[t.step];
	return `<article class="entry-story-panel"><img class="entry-story-background" src="${n.asset}" alt="${lv(n.label)}"><div class="entry-story-shade"></div><header><small>${lv(n.label)}</small><h2>${t.step === 0 ? "Một đời mới" : "Ngày tiến cung"}</h2></header><div class="entry-story-copy"><p class="entry-story-spoken">${lv(r)}</p><p class="entry-story-typed" data-entry-typing aria-hidden="true">${lv(r)}</p></div></article><button class="primary full" data-action="entry-story-next">${t.step === 0 ? "Tiếp tục" : e.p.role === "candidate" ? "Vào tuyển tú" : "Nhập cung"}</button>`;
}
function dv(e) {
	let t = e.querySelector("[data-entry-typing]");
	if (!t) return () => {};
	let n = t.textContent, r = Array.from(n), i = e.querySelector("[data-action=\"entry-story-next\"]");
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
	let a = 0, o = null, s = !1;
	t.textContent = "";
	function c() {
		s = !0, cancelAnimationFrame(a), t.textContent = n, t.classList.add("entry-text-complete");
	}
	function l(e) {
		o ??= e;
		let n = Math.floor((e - o) / 28);
		t.textContent = r.slice(0, n).join(""), n >= r.length ? c() : a = requestAnimationFrame(l);
	}
	function u(e) {
		s || (e.preventDefault(), e.stopImmediatePropagation(), c());
	}
	return i?.addEventListener("click", u, !0), a = requestAnimationFrame(l), () => {
		cancelAnimationFrame(a), i?.removeEventListener("click", u, !0);
	};
}
