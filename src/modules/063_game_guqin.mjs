var Fg = 3e4, Ig = /* @__PURE__ */ new Map(), Lg = (e, t, n) => Math.max(t, Math.min(n, e));
function Rg(e) {
	if (Ig.has(e)) return Ig.get(e);
	let t = e >>> 0, n = () => (t = Math.imul(t, 1664525) + 1013904223 >>> 0, t / 4294967296), r = (e, t) => e + Math.floor(n() * (t - e + 1)), i = [
		"Nguyệt ảnh",
		"Trúc phong",
		"Hoa bên thềm",
		"Mây qua điện",
		"Sen đầu hạ",
		"Sương ngọc",
		"Gió hồ thu",
		"Đêm trường an"
	], a = i[r(0, i.length - 1)], o = [
		48,
		50,
		53,
		55
	][r(0, 3)], s = [
		0,
		2,
		4,
		7,
		9
	], c = [], l = 1700, u = r(2, 5);
	for (; l < 27800;) {
		let e = n() < .3 ? r(700, 1150) : 0, t = r(800, 1450), i = Array.from({ length: 9 }, (e, t) => t).filter((e) => !c.some((n) => n.cell === e && n.at + n.hold + 340 > l - t - 150)), a = i[r(0, i.length - 1)];
		u = c.length % 5 == 0 ? Math.floor(c.length / 5) % 5 : Lg(u + r(-2, 2), 0, 9), c.push({
			id: c.length,
			at: l,
			travel: t,
			hold: e,
			cell: a,
			pitch: o + 12 * Math.floor(u / 5) + s[u % 5]
		}), l += e + r(760, 1150);
	}
	let d = Object.freeze({
		title: a,
		notes: Object.freeze(c.map(Object.freeze))
	});
	return Ig.size > 100 && Ig.clear(), Ig.set(e, d), d;
}
function zg(e, t, n) {
	return {
		version: 1,
		seed: e >>> 0,
		emperor: t,
		month: n,
		status: "ready",
		elapsed: 0,
		marks: Rg(e >>> 0).notes.map(() => null),
		holding: null,
		outcome: null
	};
}
function Bg(e) {
	return Math.round(e.marks.reduce((e, t) => e + (t ?? 0), 0) / e.marks.length);
}
function Vg(e) {
	return e >= 90 ? 5 : e >= 70 ? 4 : e >= 50 ? 3 : e >= 25 ? 2 : 1;
}
function Hg(e, t) {
	if (e.status !== "playing" || !Number.isFinite(t) || t < e.elapsed) return !1;
	e.elapsed = Lg(Math.round(t), 0, Fg);
	let n = Rg(e.seed).notes;
	e.holding && e.elapsed - e.holding.at >= n[e.holding.id].hold && (e.marks[e.holding.id] = e.holding.accuracy, e.holding = null);
	for (let t of n) e.marks[t.id] === null && e.holding?.id !== t.id && e.elapsed > t.at + 340 && (e.marks[t.id] = 0);
	return e.elapsed === 3e4 && (e.holding && Gg(e, e.holding.id, e.elapsed), e.marks = e.marks.map((e) => e ?? 0), e.status = "ended"), !0;
}
function Ug(e, t, n, r = -1) {
	if (!e.audit || !Number.isFinite(n)) return;
	let i = e.audit.events;
	if (!Array.isArray(i) || i.length >= 2e3) {
		delete e.audit;
		return;
	}
	let a = Math.min(Fg, Math.max(e.elapsed, Math.round(n)));
	i.push([
		t,
		a,
		r
	]);
}
function Wg(e, t, n) {
	if (Ug(e, "press", n, t), !Number.isInteger(t) || t < 0 || t >= e.marks.length || !Hg(e, n) || e.status !== "playing") return !1;
	let r = Rg(e.seed).notes[t];
	if (!r || e.marks[t] !== null || e.holding?.id === t || r.hold && e.holding) return !1;
	let i = Math.abs(e.elapsed - r.at);
	if (e.elapsed < r.at - r.travel) return !1;
	let a = i <= 110 ? 100 : i <= 220 ? 85 : i <= 340 ? 55 : 0;
	return r.hold && a ? e.holding = {
		id: t,
		at: e.elapsed,
		accuracy: a
	} : e.marks[t] = a, !0;
}
function Gg(e, t, n) {
	if (Ug(e, "release", n, t), e.status !== "playing" || e.holding?.id !== t || !Number.isFinite(n) || n < e.elapsed) return !1;
	let r = e.holding, i = Rg(e.seed).notes[t], a = Lg((n - r.at) / i.hold, 0, 1);
	return e.elapsed = Lg(Math.round(n), 0, Fg), e.marks[t] = a < .2 ? 0 : Math.round(r.accuracy * a * (a < .85 ? .5 : 1)), e.holding = null, !0;
}
function Kg(e, t = e.elapsed) {
	e.status === "playing" && (Ug(e, "pause", t), Hg(e, t), e.holding && Gg(e, e.holding.id, e.elapsed), e.status === "playing" && (e.status = "paused"));
}
function qg(e) {
	return ["ready", "paused"].includes(e.status) ? (Ug(e, "start", e.elapsed), e.status = "playing", !0) : !1;
}
function Jg(e) {
	if (e == null) return;
	let t = (e, t, n) => Number.isInteger(e) && e >= t && e <= n;
	if (e.version !== 1 || !t(e.seed, 0, 4294967295) || !t(e.month, 0, 1e5) || e.emperor !== "emperor" || ![
		"ready",
		"playing",
		"paused",
		"ended"
	].includes(e.status) || !t(e.elapsed, 0, 3e4)) throw Error("Bài đàn không hợp lệ.");
	let n = Rg(e.seed).notes;
	if (!Array.isArray(e.marks) || e.marks.length !== n.length || e.marks.some((e) => e !== null && !t(e, 0, 100))) throw Error("Điểm nốt đàn không hợp lệ.");
	if (e.holding) {
		let r = e.holding;
		if (e.status !== "playing" || !t(r.id, 0, n.length - 1) || !n[r.id].hold || !t(r.at, 0, e.elapsed) || Math.abs(r.at - n[r.id].at) > 340 || ![
			55,
			85,
			100
		].includes(r.accuracy) || e.marks[r.id] !== null || e.elapsed > r.at + n[r.id].hold) throw Error("Nốt giữ không hợp lệ.");
	}
	if (e.status === "ready" && (e.elapsed !== 0 || e.marks.some((e) => e !== null)) || e.status === "ended" && (e.elapsed !== 3e4 || e.marks.includes(null) || e.holding) || e.status !== "ended" && e.elapsed === 3e4) throw Error("Tiến trình bài đàn không hợp lệ.");
	if (n.some((t) => e.marks[t.id] !== null && e.elapsed < t.at - t.travel || e.marks[t.id] === null && e.holding?.id !== t.id && e.elapsed > t.at + 340)) throw Error("Thời điểm nốt đàn không hợp lệ.");
	if (e.outcome) {
		let n = e.outcome, r = Vg(Bg(e));
		if (e.status !== "ended" || n.stars !== r || n.score !== Bg(e) || typeof n.text != "string" || !t(n.loss, 0, 10) || (r === 1 ? n.loss < 1 : n.loss !== 0) || (r >= 4 ? typeof n.chest != "string" : n.chest !== null)) throw Error("Kết quả bài đàn không hợp lệ.");
	}
}
