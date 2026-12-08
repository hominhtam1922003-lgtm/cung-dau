var po = 3e4, mo = 2400, ho = {
	min: 45,
	max: 55
}, go = (e, t) => Math.abs(1 - 2 * Math.max(0, Math.min(1, (e - t.at) / t.window))) * 100, _o = /* @__PURE__ */ new Map();
function vo(e) {
	if (_o.has(e)) return _o.get(e);
	let t = e >>> 0, n = () => (t = Math.imul(t, 1664525) + 1013904223 >>> 0, t / 4294967296), r = -mo, i = Array.from({ length: 10 }, (e, t) => {
		let i = Math.max(1500 + t * 2800 + Math.floor(n() * 650), r + mo + 60);
		return r = i, n(), n(), {
			at: i,
			window: mo,
			x: 50
		};
	});
	return _o.size > 100 && _o.clear(), _o.set(e, i), i;
}
var yo = (e) => Math.round(e.marks.reduce((e, t) => e + (t || 0), 0) / e.marks.length), bo = (e) => {
	let t = yo(e);
	return t >= 90 ? 5 : t >= 70 ? 4 : t >= 45 ? 3 : t >= 20 ? 2 : 1;
}, xo = (e) => ({
	version: 2,
	seed: e >>> 0,
	status: "ready",
	elapsed: 0,
	marks: Array(10).fill(null),
	attempted: Array(10).fill(!1)
});
function So(e, t) {
	return e.status !== "playing" || !Number.isFinite(t) || t < e.elapsed ? !1 : (e.elapsed = Math.min(po, Math.round(t)), vo(e.seed).forEach((t, n) => {
		e.marks[n] === null && e.elapsed > t.at + t.window && (e.marks[n] = 0);
	}), e.elapsed === 3e4 && (e.marks = e.marks.map((e) => e ?? 0), e.status = "ended"), !0);
}
function Co(e) {
	return vo(e.seed).findIndex((t, n) => e.marks[n] === null && !e.attempted[n] && e.elapsed >= t.at && e.elapsed <= t.at + t.window);
}
function wo(e, t) {
	if (!So(e, t) || e.status !== "playing") return !1;
	let n = vo(e.seed), r = Co(e);
	if (r < 0) return !1;
	let i = go(e.elapsed, n[r]), a = i >= ho.min - 1e-9 && i <= ho.max + 1e-9;
	return e.attempted[r] = !0, e.marks[r] = a ? 100 : 0, {
		caught: a,
		score: e.marks[r],
		position: i
	};
}
function To(e) {
	return ["ready", "paused"].includes(e.status) ? (e.status = "playing", !0) : !1;
}
function Eo(e, t = e.elapsed) {
	e.status === "playing" && (So(e, t), e.status === "playing" && (e.status = "paused"));
}
function Do(e) {
	if (e == null) return;
	let t = (e, t, n) => Number.isInteger(e) && e >= t && e <= n;
	if (![1, 2].includes(e.version) || !t(e.seed, 0, 4294967295) || ![
		"ready",
		"playing",
		"paused",
		"ended"
	].includes(e.status) || !t(e.elapsed, 0, 3e4) || !Array.isArray(e.marks) || e.marks.length !== 10 || !Array.isArray(e.attempted) || e.attempted.length !== 10 || e.attempted.some((e) => typeof e != "boolean") || e.marks.some((e) => e !== null && ![
		0,
		75,
		100
	].includes(e))) throw Error("Buổi câu cá không hợp lệ.");
	if (e.status === "ready" && (e.elapsed || e.attempted.some(Boolean) || e.marks.some((e) => e !== null)) || e.status === "ended" && (e.elapsed !== 3e4 || e.marks.includes(null)) || e.status !== "ended" && e.elapsed === 3e4) throw Error("Thời gian câu cá không hợp lệ.");
	vo(e.seed).forEach((t, n) => {
		if (e.marks[n] > 0 && (!e.attempted[n] || e.elapsed < t.at - t.window) || e.attempted[n] && e.elapsed < t.at - 1100 || e.marks[n] === null && e.elapsed > t.at + t.window) throw Error("Lượt câu cá không hợp lệ.");
	}), e.version = 2;
}
