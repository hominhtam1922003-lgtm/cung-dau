var $y = "phuong-hoang-trung-sinh-music-v1";
function eb({ makeAudio: e = () => new Audio("assets/audio/ho-trang-nguyet-v33.mp3"), storage: t = globalThis.localStorage, onChange: n = () => {} } = {}) {
	let r = !0, i = !1, a = !1, o = !1, s = null, c = !1, l = !1;
	try {
		r = t.getItem($y) !== "off";
	} catch {}
	let u = () => ({
		enabled: r,
		playing: c,
		blocked: a,
		hidden: o
	}), d = () => n(u());
	function f() {
		if (!l) {
			if (!r || !i || a || o) {
				s?.pause(), c = !1, d();
				return;
			}
			try {
				if (s || (s = e(), s.loop = !0, s.preload = "none", s.volume = .45), !s.paused) {
					c = !0, d();
					return;
				}
				Promise.resolve(s.play()).then(() => {
					l || !r || a || o ? (s.pause(), c = !1) : c = !0, d();
				}).catch(() => {
					c = !1, d();
				});
			} catch {
				c = !1, d();
			}
		}
	}
	return {
		status: u,
		unlock() {
			l || (i = !0, f());
		},
		toggle() {
			r = !r, i = !0;
			try {
				t.setItem($y, r ? "on" : "off");
			} catch {}
			return f(), r;
		},
		setBlocked(e) {
			let t = !!e;
			a !== t && (a = t, f());
		},
		setHidden(e) {
			let t = !!e;
			o !== t && (o = t, f());
		},
		dispose() {
			l = !0, s?.pause(), s && (s.removeAttribute("src"), s.load()), c = !1;
		}
	};
}
