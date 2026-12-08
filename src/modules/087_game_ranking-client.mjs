var Cy = "camtu-guest-ranking-key", wy = 172, Ty = new TextEncoder();
function Ey({ api: e, storage: t = localStorage, onStatus: n = () => {}, now: r = () => Date.now(), canSync: i = () => !0 }) {
	let a = null, o = null, s = [], c = null, l = null, u = my(r()), d = "", f = 0, p = 0;
	function m() {
		l !== null || !s.length || !i() || (l = setTimeout(() => {
			l = null, b({ automatic: !0 }).catch(() => {});
		}, Math.max(5e3, p - r())), l?.unref?.());
	}
	let h = () => a ? "camtu-ranking:" + a.id : "camtu-ranking:guest";
	function g() {
		try {
			t.setItem(h(), JSON.stringify({
				policy: wy,
				period: u,
				pending: s
			}));
		} catch {
			n("Bộ nhớ thiết bị đầy · Cần kết nối để lưu thành tích");
		}
	}
	function _() {
		let e = my(r());
		e !== u && (u = e, s = [], d = "", clearTimeout(l), l = null, f = 0, p = 0, g());
	}
	function v(e) {
		clearTimeout(l), l = null, f = 0, p = 0, a = e, s = [], o = null, d = "", u = my(r()), a || (o = t.getItem(Cy), /^[a-f0-9]{64}$/.test(o || "") || (o = Array.from(crypto.getRandomValues(new Uint8Array(32)), (e) => e.toString(16).padStart(2, "0")).join(""), t.setItem(Cy, o)));
		try {
			let e = JSON.parse(t.getItem(h()));
			e?.policy === wy && e.period === u && Array.isArray(e.pending) && (s = e.pending.filter((e) => e?.state?.p && e?.state?.legacy).slice(-120));
		} catch {}
	}
	function y(e) {
		_();
		let t = by(e);
		if (!t) return null;
		let n = JSON.stringify(t);
		if (n === d) return t;
		d = n;
		let r = {
			id: crypto.randomUUID(),
			state: JSON.parse(JSON.stringify(e))
		}, i = s.filter((e) => e.state.legacy.lives === t.life), a = r;
		for (let e of i) try {
			Sy(by(e.state), by(a.state)) && (a = e);
		} catch {}
		return s = s.filter((e) => e.state.legacy.lives !== t.life), a !== r && s.push(a), s.push(r), s = s.slice(-120), g(), m(), t;
	}
	async function b({ automatic: t = !1 } = {}) {
		if (_(), c) return c;
		if (!s.length || !i()) return;
		if (t && r() < p) {
			m();
			return;
		}
		clearTimeout(l), l = null;
		let d = a, h = o, v = u;
		return c = (async () => {
			let r = 0;
			for (; s.length && a === d && o === h && u === v;) {
				let n = [], i = 0;
				for (let e of s.slice(0, t ? 4 : 1)) {
					let t = Ty.encode(JSON.stringify(e.state)).byteLength;
					if (n.length && i + t > 15e5) break;
					n.push(e), i += t;
				}
				let c = await e("/ranking/snapshots", {
					method: "POST",
					headers: a ? { "x-game-account": a.id } : {},
					body: JSON.stringify({
						policy: wy,
						period: v,
						snapshots: n.map((e) => e.state),
						...a ? {} : { guestKey: o }
					})
				});
				if (a !== d || o !== h || u !== v) return;
				f = 0, p = 0, r += c?.rejected || 0;
				let l = new Set(n.map((e) => e.id));
				if (s = s.filter((e) => !l.has(e.id)), g(), t) break;
			}
			!d && !s.length && n(r ? "Thành tích chưa đủ điều kiện BXH · Tiến trình vẫn được lưu" : "Chơi vô danh · Thành tích đã lưu online");
		})().catch((e) => {
			throw a === d && o === h && u === v && (p = r() + Math.min(6e4, 5e3 * 2 ** Math.min(f++, 4)), a || n("Thành tích chờ kết nối · Tiến trình vẫn trên máy")), e;
		}).finally(() => {
			c = null, m();
		}), c;
	}
	function x() {
		t.removeItem("camtu-ranking:guest"), t.removeItem(Cy);
	}
	function S(e = a) {
		t.removeItem(e ? "camtu-ranking:" + e.id : "camtu-ranking:guest");
	}
	return {
		activate: v,
		observe: y,
		flush: b,
		claimed: x,
		releaseCacheSpace: S,
		key: () => o
	};
}
