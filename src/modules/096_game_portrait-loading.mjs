function rb(e) {
	if (!e || !/<(?:img|image)\b/.test(e)) return e;
	let t = 2166136261;
	for (let n = 0; n < e.length; n++) t = Math.imul(t ^ e.charCodeAt(n), 16777619);
	let n = `${e.length}-${(t >>> 0).toString(16)}`;
	return e.replace(/^<([a-z][\w-]*)\b/i, `<$1 data-portrait-key="${n}"`).replace(/<(?:img|image)\b[^>]*>/g, (e) => e.replace(/\s(src|href)="([^"]*)"/g, (e, t, n) => ` data-portrait-${t}="${n}"`));
}
function ib({ Observer: e = globalThis.IntersectionObserver, viewport: t = () => ({
	width: globalThis.innerWidth,
	height: globalThis.innerHeight
}) } = {}) {
	let n = /* @__PURE__ */ new Set(), r = null;
	function i(e, t = !1) {
		let i = [e, ...e.querySelectorAll("[data-portrait-src],[data-portrait-href]")];
		for (let e of i) for (let n of ["src", "href"]) {
			let r = "data-portrait-" + n, i = e.getAttribute(r);
			i !== null && (n === "src" && (e.setAttribute("decoding", "async"), e.setAttribute("loading", "eager"), e.setAttribute("fetchpriority", t ? "high" : "auto")), e.setAttribute(n, i), e.removeAttribute(r));
		}
		e.setAttribute("data-portrait-ready", ""), n.delete(e), r?.unobserve(e);
	}
	function a(a) {
		if (!a) return;
		for (let e of n) e.isConnected || (r?.unobserve(e), n.delete(e));
		!r && e && (r = new e((e) => {
			for (let t of e) t.isIntersecting && t.target.isConnected && i(t.target);
		}, {
			rootMargin: "220px 0px",
			threshold: 0
		}));
		let { width: o, height: s } = t();
		for (let e of a.querySelectorAll("[data-portrait-key]:not([data-portrait-ready])")) {
			let t = e.getBoundingClientRect(), a = t.width > 0 && t.height > 0 && t.bottom > 0 && t.top < s && t.right > 0 && t.left < o, c = t.width > 0 && t.height > 0 && t.bottom > -220 && t.top < s + 220 && t.right > 0 && t.left < o;
			if (!r || c) {
				i(e, a);
				continue;
			}
			n.has(e) || (n.add(e), r.observe(e));
		}
	}
	return {
		mount: a,
		dispose() {
			r?.disconnect(), r = null, n.clear();
		}
	};
}
var ab;
function ob(e) {
	(ab ??= ib()).mount(e);
}
