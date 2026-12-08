var ev = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), tv = [
	"prince",
	"chancellor",
	"general",
	"physician"
];
function nv(e, t) {
	let n = e.dateScene, r = e.npcs.find((e) => e.id === n?.npc);
	return !r || !tv.includes(r.id) ? "" : rv({
		kind: "date",
		background: "assets/v91/date-garden.webp",
		title: "Lời hẹn dưới hàng liễu",
		caption: `${r.name} đang đợi bên lối nhỏ. Nàng bước tới, cùng người ấy dạo qua vườn vắng, lắng nghe tiếng gió giữa những tán liễu.`,
		people: `<div class="journey-hero" aria-label="${ev(e.p.name)} tiến đến buổi hẹn">${t(e.p.appearance, "full")}</div><img class="journey-man" src="assets/v91/${r.id}-back.webp" alt="${ev(r.name)} nhìn từ phía sau, toàn thân"><span class="journey-name">${ev(r.name)}</span>`,
		action: "date-finish",
		label: "Kết thúc buổi hẹn"
	});
}
function rv({ kind: e, background: t, title: n, caption: r, people: i, action: a, label: o }) {
	return `<article class="journey-cg journey-${e}" data-journey style="--journey-bg:url('${t}')"><div class="journey-fit"><img class="journey-background" src="${t}" alt="Khu vườn hẹn hò bên hàng liễu">${i}<header class="journey-copy"><h2>${n}</h2><p class="journey-spoken">${ev(r)}</p><p data-journey-text aria-hidden="true">${ev(r)}</p></header></div></article><button class="primary full" data-action="${a}" data-journey-next data-finished-label="${o}">Tiếp tục</button>`;
}
function iv(e) {
	let t = e.querySelector("[data-journey]");
	if (!t) return () => {};
	let n = t.querySelector(".journey-fit"), r = t.querySelector("[data-journey-text]"), i = r.textContent, a = Array.from(i), o = e.querySelector("[data-journey-next]"), s = !1, c = !1, l = !1, u = 0, d = 0, f = 0, p = window.matchMedia("(prefers-reduced-motion: reduce)").matches, m = p ? 0 : 8e3;
	function h() {
		let { width: e, height: r } = t.getBoundingClientRect(), i = Math.min(e, r * 2 / 3);
		n.style.width = i + "px", n.style.height = i * 1.5 + "px";
	}
	let g = new ResizeObserver(h);
	g.observe(t), h();
	function _(e) {
		t.style.setProperty("--journey-progress", e), r.textContent = a.slice(0, Math.floor(a.length * Math.min(1, e * 1.6))).join("");
	}
	function v() {
		s || (c = !0, cancelAnimationFrame(u), _(1), t.classList.add("journey-finished"), o.textContent = o.dataset.finishedLabel);
	}
	function y(e) {
		if (s) return;
		d && !document.hidden && (f += Math.min(100, e - d)), d = e;
		let t = Math.min(1, f / m);
		_(t), t === 1 ? v() : u = requestAnimationFrame(y);
	}
	function b() {
		s || l || c || (l = !0, clearTimeout(ee), t.classList.add("journey-running"), p ? v() : u = requestAnimationFrame(y));
	}
	function x(e) {
		c || (e.preventDefault(), e.stopImmediatePropagation(), v());
	}
	function S() {
		d = 0, t.classList.toggle("journey-paused", document.hidden);
	}
	_(0), o.addEventListener("click", x, !0), document.addEventListener("visibilitychange", S);
	let ee = setTimeout(b, 6e3), C = [...t.querySelectorAll("img")].map((e) => e.decode());
	for (let e of t.querySelectorAll("svg image")) {
		let t = e.getAttribute("href");
		if (t) {
			let e = new Image();
			e.src = t, C.push(e.decode());
		}
	}
	return Promise.allSettled(C).then(b), () => {
		s = !0, clearTimeout(ee), cancelAnimationFrame(u), g.disconnect(), o.removeEventListener("click", x, !0), document.removeEventListener("visibilitychange", S);
	};
}
