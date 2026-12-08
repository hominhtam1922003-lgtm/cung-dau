var o_ = 3e4, s_ = 3e3, c_ = 1.2, l_ = 1.2, u_ = 26.8 * 1.1, d_ = 100 - u_, f_ = Object.freeze({
	leaf: {
		name: "Lá trà non",
		points: 4,
		weight: 44 * u_ / 76
	},
	flower: {
		name: "Hoa cúc",
		points: 6,
		weight: 20 * u_ / 76
	},
	berry: {
		name: "Kỷ tử",
		points: 5,
		weight: 12 * u_ / 76
	},
	spoiled: {
		name: "Lá trà hỏng",
		points: -8,
		weight: d_ * 2 / 3
	},
	thorn: {
		name: "Quả gai",
		points: 0,
		weight: d_ / 3,
		stun: !0
	}
}), p_ = (e) => e === "spoiled" || e === "thorn", m_ = (e, t) => (e === 1 ? 1 : c_) * (e >= 3 && p_(t) ? l_ : 1), h_ = (e) => e >= 88 ? 3 : e >= 65 ? 2 : +(e >= 35), g_ = (e, t, n) => Math.max(t, Math.min(n, e));
function __(e) {
	return e.rng = Math.imul(e.rng, 1664525) + 1013904223 >>> 0, e.rng / 4294967296;
}
function v_(e, t) {
	return {
		mode: "catch",
		version: 5,
		month: e,
		phase: "ready",
		rng: t >>> 0,
		elapsed: 0,
		nextSpawn: 250,
		serial: 0,
		bowl: 50,
		target: 50,
		stunUntil: 0,
		score: 0,
		goodPointProgress: 0,
		goodDropsStopped: !1,
		goodDropWeight: u_,
		totalGoodPoints: x_(t),
		good: 0,
		bad: 0,
		shocks: 0,
		missed: 0,
		items: [],
		feedback: null
	};
}
function y_(e, t) {
	e.phase === "playing" && Number.isFinite(t) && e.elapsed >= e.stunUntil && (e.target = g_(t, 10, 90));
}
function b_(e, t) {
	let n = __(e) * 100, r = "leaf";
	for (let [t, i] of Object.entries(f_)) {
		let a = e.version >= 4 ? p_(t) ? (100 - e.goodDropWeight) * (t === "spoiled" ? 2 / 3 : 1 / 3) : e.goodDropWeight * {
			leaf: 44,
			flower: 20,
			berry: 12
		}[t] / 76 : i.weight;
		if (n -= a, n < 0) {
			r = t;
			break;
		}
	}
	let i = {
		id: ++e.serial,
		type: r,
		x: 6 + __(e) * 88,
		y: -5,
		speed: (24 + __(e) * 15 + t / o_ * 13) * m_(e.version, r),
		tilt: Math.round(__(e) * 70 - 35)
	};
	return e.nextSpawn += 620 + __(e) * 220 - t / o_ * 260, i;
}
function x_(e) {
	let t = {
		rng: e >>> 0,
		version: 4,
		goodDropWeight: u_,
		nextSpawn: 250,
		serial: 0
	}, n = 0;
	for (; t.nextSpawn < o_ - 1800;) {
		let e = t.nextSpawn, r = b_(t, e), i = f_[r.type].points;
		i > 0 && e + 89 / r.speed * 1e3 <= 3e4 && (n += i);
	}
	return n;
}
function S_(e, t) {
	let n = f_[t].points;
	return e.version < 4 || n <= 0 ? n : e.totalGoodPoints ? e.version >= 5 ? Math.round(100 * (e.goodPointProgress + n) / e.totalGoodPoints) - Math.round(100 * e.goodPointProgress / e.totalGoodPoints) : 100 * n / e.totalGoodPoints : 0;
}
var C_ = (e) => Math.round(e).toLocaleString("vi-VN");
function w_(e, t) {
	let n = S_(e, t);
	return e.version === 4 ? Math.round(g_(e.scoreRaw + n, 0, 100)) - e.score : g_(e.score + n, 0, 100) - e.score;
}
function T_(e) {
	e.score >= 100 && (e.goodDropsStopped = !0), e.goodDropsStopped && (e.items = e.items.filter((e) => p_(e.type)));
}
function E_(e, t) {
	let n = e.version >= 4 ? e.nextSpawn : e.elapsed, r = b_(e, n);
	e.goodDropsStopped && !p_(r.type) || (e.version >= 4 && (r.y -= r.speed * (n - t) / 1e3), e.items.push(r));
}
function D_(e, t) {
	let n = f_[t.type];
	n.stun ? (e.shocks++, e.stunUntil = e.elapsed + s_, e.target = e.bowl) : n.points < 0 ? e.bad++ : e.good++;
	let r = S_(e, t.type), i = e.score;
	e.version === 4 ? (e.scoreRaw = g_(e.scoreRaw + r, 0, 100), e.score = Math.round(e.scoreRaw)) : e.score = g_(e.score + r, 0, 100), e.version >= 5 && n.points > 0 && (e.goodPointProgress += n.points), e.score >= 100 && (e.goodDropsStopped = !0);
	let a = e.score - i;
	e.feedback = {
		kind: t.type,
		text: n.stun ? "Choáng 3 giây" : `${a > 0 ? "+" : ""}${C_(a)} điểm`,
		until: e.elapsed + 850
	};
}
function O_(e, t) {
	if (e.phase !== "playing" || !Number.isFinite(t) || t <= 0) return;
	T_(e);
	let n = Math.min(t, o_ - e.elapsed);
	for (; n > 0;) {
		let t = Math.min(20, n), r = e.elapsed;
		if (n -= t, e.elapsed = Math.min(o_, e.elapsed + t), e.elapsed >= e.stunUntil) {
			let n = e.target - e.bowl;
			e.bowl += Math.sign(n) * Math.min(Math.abs(n), t * .105);
		}
		for (; e.elapsed >= e.nextSpawn && e.nextSpawn < 28200;) E_(e, r);
		e.items = e.items.filter((n) => {
			if (e.goodDropsStopped && !p_(n.type)) return !1;
			let r = n.y;
			return n.y += n.speed * t / 1e3, r < 84 && n.y >= 84 && Math.abs(n.x - e.bowl) <= 11.4 ? (D_(e, n), !1) : n.y > 108 ? (f_[n.type].points > 0 && e.missed++, !1) : !0;
		}), T_(e);
	}
	e.elapsed >= 3e4 && (e.elapsed = o_, e.phase = "review", e.items = [], e.feedback = null);
}
function k_(e) {
	let t = (e, t, n) => Number.isFinite(e) && e >= t && e <= n, n = (e, n, r) => Number.isInteger(e) && t(e, n, r);
	if (!e || e.mode !== "catch" || ![
		1,
		2,
		3,
		4,
		5
	].includes(e.version) || ![
		"ready",
		"playing",
		"review"
	].includes(e.phase) || !n(e.rng, 0, 4294967295) || !t(e.elapsed, 0, 3e4) || !t(e.nextSpawn, 0, 31e3) || !n(e.serial, 0, 100) || !t(e.bowl, 10, 90) || !t(e.target, 10, 90) || !t(e.stunUntil, 0, 33e3) || !n(e.score, 0, 100) || ![
		"good",
		"bad",
		"shocks",
		"missed"
	].every((t) => n(e[t], 0, 100)) || !Array.isArray(e.items) || e.items.length > 20 || e.version >= 4 && (!t(e.goodDropWeight, 0, 100) || !n(e.totalGoodPoints, 0, 600)) || e.version === 4 && (!t(e.scoreRaw, 0, 100) || e.score !== Math.round(e.scoreRaw) || e.phase === "ready" && e.scoreRaw !== 0) || e.goodDropsStopped !== void 0 && typeof e.goodDropsStopped != "boolean" || e.version >= 5 && (!n(e.goodPointProgress, 0, e.totalGoodPoints) || typeof e.goodDropsStopped != "boolean" || e.score === 100 && !e.goodDropsStopped || e.phase === "ready" && (e.goodPointProgress || e.goodDropsStopped)) || e.good + e.bad + e.shocks + e.missed > e.serial || e.phase === "review" && e.elapsed !== 3e4 || e.phase === "playing" && e.elapsed >= 3e4 || e.phase === "ready" && (e.elapsed || e.serial || e.score)) return !1;
	let r = /* @__PURE__ */ new Set();
	for (let i of e.items) {
		let a = m_(e.version, i?.type);
		if (!i || !n(i.id, 1, e.serial) || r.has(i.id) || !Object.hasOwn(f_, i.type) || !t(i.x, 6, 94) || !t(i.y, -5, 108) || !t(i.speed, 24 * a - 1e-9, 52 * a + 1e-9) || !n(i.tilt, -35, 35)) return !1;
		r.add(i.id);
	}
	return !(e.feedback && (!Object.hasOwn(f_, e.feedback.kind) || typeof e.feedback.text != "string" || e.feedback.text.length > 30 || !t(e.feedback.until, 0, 30850)));
}
