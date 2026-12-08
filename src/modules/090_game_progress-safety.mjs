function jy(e, t) {
	let n = e?.legacy?.lives, r = t?.legacy?.lives;
	if (!Number.isSafeInteger(n) || !Number.isSafeInteger(r)) return !1;
	if (r !== n) return r < n;
	let i = e?.p?.months, a = t?.p?.months;
	return Number.isSafeInteger(i) && Number.isSafeInteger(a) && a < i ? !0 : e.intro === !1 && t.intro === !0;
}
function My(e, t, { localSavedAt: n = 0, remoteSavedAt: r = 0, now: i = Date.now() } = {}) {
	if (!e) return t ? "remote" : null;
	if (!t) return "local";
	for (let [n, r] of [[e.legacy?.lives, t.legacy?.lives], [e.p?.months, t.p?.months]]) {
		if (!Number.isSafeInteger(n) || !Number.isSafeInteger(r)) return null;
		if (n !== r) return n > r ? "local" : "remote";
	}
	if (e.intro !== t.intro && [e.intro, t.intro].every((e) => typeof e == "boolean")) return e.intro ? "remote" : "local";
	if (e.p?.alive !== t.p?.alive && [e.p?.alive, t.p?.alive].every((e) => typeof e == "boolean")) return e.p.alive ? "remote" : "local";
	let a = (e) => Number.isFinite(e) && e > 0 && e <= i + 3e5;
	return a(n) && a(r) && Math.abs(n - r) > 2e3 ? n > r ? "local" : "remote" : null;
}
function Ny({ storage: e, key: t, validate: n, create: r }) {
	try {
		let i = e.getItem(t);
		return {
			state: i === null ? r() : n(JSON.parse(i)),
			error: ""
		};
	} catch {
		return {
			state: r(),
			error: "Chưa đọc được bản lưu. Dữ liệu cũ được giữ nguyên; hãy thử tải lại hoặc đăng nhập để kiểm tra bản online."
		};
	}
}
