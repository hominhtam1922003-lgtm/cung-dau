function wg(e = document, t = navigator) {
	if (!(/iP(?:hone|ad|od)/.test(t.userAgent || "") || t.platform === "MacIntel" && t.maxTouchPoints > 1)) return () => {};
	let n = null, r = null, i = () => {
		n = r = null;
	}, a = (e) => e?.closest?.("input, textarea, select, label, [contenteditable]:not([contenteditable=\"false\"]), canvas, .qin-stage, .tea-catch-board, .tea-catch-controls");
	function o(e) {
		if (e.touches.length !== 1 || n) {
			i();
			return;
		}
		if (a(e.target)) {
			i();
			return;
		}
		let t = e.touches[0];
		n = {
			id: t.identifier,
			x: t.clientX,
			y: t.clientY,
			time: e.timeStamp
		};
	}
	function s(e) {
		if (!n) return;
		let t = e.touches[0];
		(e.touches.length !== 1 || t.identifier !== n.id || Math.hypot(t.clientX - n.x, t.clientY - n.y) > 10) && i();
	}
	function c(t) {
		let i = n;
		n = null;
		let o = t.changedTouches[0];
		if (!i || t.touches.length || t.changedTouches.length !== 1 || o.identifier !== i.id || t.defaultPrevented || a(t.target) || t.timeStamp - i.time > 300 || Math.hypot(o.clientX - i.x, o.clientY - i.y) > 10) {
			r = null;
			return;
		}
		let s = r && t.timeStamp - r.time <= 350 && Math.hypot(o.clientX - r.x, o.clientY - r.y) <= 32;
		if (r = {
			x: o.clientX,
			y: o.clientY,
			time: t.timeStamp
		}, !s || !t.cancelable) return;
		t.preventDefault();
		let c = t.target?.closest?.("button, a[href], [role=\"button\"], [data-action]");
		c && e.contains(c) && !c.disabled && c.getAttribute("aria-disabled") !== "true" && c.click();
	}
	let l = [
		[
			"touchstart",
			o,
			{ passive: !0 }
		],
		[
			"touchmove",
			s,
			{ passive: !0 }
		],
		[
			"touchend",
			c,
			{ passive: !1 }
		],
		[
			"touchcancel",
			i,
			{ passive: !0 }
		]
	];
	for (let [t, n, r] of l) e.addEventListener(t, n, r);
	return e.addEventListener("visibilitychange", i), () => {
		for (let [t, n, r] of l) e.removeEventListener(t, n, r);
		e.removeEventListener("visibilitychange", i), i();
	};
}
