var Py = (e, t) => {
	let n = Dy(e, t.pointCredit), r = ky(e, t.rankRecovery);
	return n || r;
}, Fy = (e, t, n) => Oy(e, t, [...n.pointCreditRevisions || [], ...n.rankRecoveryRevisions || []]);
function Iy() {
	let e = crypto.getRandomValues(new Uint8Array(16));
	e[6] = e[6] & 15 | 64, e[8] = e[8] & 63 | 128;
	let t = Array.from(e, (e) => e.toString(16).padStart(2, "0")).join("");
	return `${t.slice(0, 8)}-${t.slice(8, 12)}-${t.slice(12, 16)}-${t.slice(16, 20)}-${t.slice(20)}`;
}
async function Ly(e, t = {}) {
	let n = await fetch("/api" + e, {
		credentials: "same-origin",
		cache: "no-store",
		...t,
		headers: {
			...t.body ? {
				"content-type": "application/json",
				"x-game-request": "1"
			} : {},
			...t.headers
		},
		signal: AbortSignal.timeout(2e4)
	}), r = await n.json().catch(() => ({ error: "Không kết nối được máy chủ." }));
	if (!n.ok) {
		let e = Error(r.error || "Chưa hoàn tất thao tác.");
		throw e.status = n.status, e.code = r.code, e;
	}
	return r;
}
function Ry({ guestKey: e, getState: t, setState: n, createState: r, initialLoadError: i = "", normalizeState: a = (e) => e, onReload: o, onStatus: s, toast: c }) {
	let l = null, u = 0, d = null, f = null, p = null, m, h = !1, g = !1, _ = "Đang kết nối…", v = null, y = 0, b = 0, x = i, S = null, ee = null, C = null, w = null, te = "", ne = null, T = null, re = null, ie = null, ae, oe = 0, se, ce = !1, le = null, ue = !1, de = (e) => a(structuredClone(e)), fe = (e, t) => {
		if (!e || !t) return !1;
		try {
			return JSON.stringify(de(e)) === JSON.stringify(de(t));
		} catch {
			return !1;
		}
	}, pe = (e) => fy(e, T);
	function me(e) {
		xe(), w = {
			revision: e.revision,
			updatedAt: e.updatedAt || 0,
			local: pe(t()),
			remote: fy(e.state, e.updatedAt ? e.updatedAt * 1e3 : null),
			localOlder: jy(e.state, t()),
			remoteOlder: jy(t(), e.state)
		}, g = !0, ie = "conflict", te = "Chưa xác định được bản mới hơn · Mở Tài khoản để đối chiếu", ge(te);
	}
	let he = () => l ? "camtu-account:" + l.id : e;
	function ge(e) {
		_ = e, s?.();
	}
	let _e = Ey({
		api: Ly,
		canSync: () => h && !x && !g && navigator.onLine && !document.hidden,
		onStatus: (e) => {
			!x && !g && ge(e);
		}
	});
	function ve() {
		let e = l?.id ?? null;
		se !== e && (_e.activate(l), se = e);
	}
	let ye = () => JSON.stringify(t());
	function be(e) {
		x = e, g = !0, ie = "load", Ae(), xe(), ge(e);
	}
	function xe() {
		clearTimeout(ae), ae = void 0, oe = 0;
	}
	function Se() {
		if (ae !== void 0 || !h || !l || x || ie !== "connection" || !navigator.onLine || document.hidden) return;
		let e = Math.min(6e4, 5e3 * 2 ** Math.min(oe++, 4));
		ae = setTimeout(() => {
			ae = void 0, Ge().catch(() => {});
		}, e);
	}
	function Ce(e) {
		e.status === 401 || e.code === "account_changed" ? (xe(), g = !0, ie = e.status === 401 ? "auth" : "account", te = e.status === 401 ? "Phiên đăng nhập đã hết · Đã giữ bản trên máy · Đăng nhập lại để đồng bộ" : "Tài khoản đã đổi ở tab khác · Hãy tải lại game") : (g = !0, ie = "connection", te = "Đã lưu trên máy · Tự đồng bộ khi kết nối lại", Se()), ge(te);
	}
	function we(e, t, n, r, i = T) {
		localStorage.setItem("camtu-recovery:" + e, JSON.stringify({
			state: t,
			revision: n,
			savedAt: i,
			capturedAt: Date.now()
		})), r.state && localStorage.setItem("camtu-recovery-cloud:" + e, JSON.stringify({
			state: r.state,
			revision: r.revision,
			savedAt: r.updatedAt ? r.updatedAt * 1e3 : null,
			capturedAt: Date.now()
		}));
	}
	function Te() {
		S = he(), ee = localStorage.getItem(S);
	}
	function Ee() {
		if (S === he() && localStorage.getItem(he()) !== ee) {
			try {
				localStorage.setItem("camtu-recovery-tab:" + (l?.id || "guest"), JSON.stringify({
					state: t(),
					revision: u,
					savedAt: Date.now()
				}));
			} catch {}
			return be("Bản lưu đã thay đổi ở tab khác. Hãy tải lại để tiếp tục đúng ván; tiến trình ở tab này đã được giữ dự phòng."), !0;
		}
		return !1;
	}
	function De(e = ye()) {
		if (!x) try {
			if (Ee()) return;
			let t = l ? `{"state":${e},"revision":${u},"pending":${!!d},"flight":${JSON.stringify(f)},"savedAt":${JSON.stringify(T)}}` : e;
			try {
				localStorage.setItem(he(), t);
			} catch (e) {
				if (e?.name !== "QuotaExceededError") throw e;
				_e.releaseCacheSpace(l), localStorage.setItem(he(), t);
			}
			S = he(), ee = t, l && localStorage.setItem("camtu-active-account", JSON.stringify(l)), ue = !1;
		} catch {
			ue = !0, ge("Chưa ghi được bản trên máy · Hãy giữ kết nối mạng");
		}
	}
	let Oe = () => d !== null && d === v;
	function ke() {
		m !== void 0 || !l || g || !d || Oe() || !navigator.onLine || document.hidden || (m = setTimeout(() => {
			m = void 0, Ne({ automatic: !0 }).catch(() => {});
		}, Math.max(2500, b - Date.now())));
	}
	function Ae() {
		clearTimeout(m), m = void 0, v = null, y = 0, b = 0;
	}
	function je() {
		if (x) return null;
		try {
			return _e.observe(t());
		} catch {
			return ge("Thành tích chờ cập nhật · Tiến trình vẫn trên máy"), null;
		}
	}
	function Me() {
		if (!(!h || x)) {
			if (l) {
				let e = ye();
				if (!d && e === C) {
					De(e), je();
					return;
				}
				if (e !== re && (T = Date.now()), re = e, d = e, De(d), x) return;
				ge(g ? te || _ : Oe() ? "Chưa lưu online · Bản trên máy vẫn còn" : "Chờ đồng bộ…"), ke();
			} else De();
			je();
		}
	}
	async function Ne({ automatic: e = !1 } = {}) {
		if (!ce) {
			if (p) return await p, e ? void 0 : Ne();
			if (x) throw Error(x);
			if (l && !(g && (e || await Ue(), g)) && d) {
				if (Oe()) throw e || await Ue({ compare: !0 }), Error("Bản lưu này chưa được máy chủ chấp nhận. Tiến trình trên thiết bị vẫn được giữ.");
				if (e && Date.now() < b) {
					ke();
					return;
				}
				if (clearTimeout(m), m = void 0, !navigator.onLine) throw ge("Ngoại tuyến · Đã lưu trên máy"), Error("Chưa có mạng. Tiến trình vẫn ở thiết bị này.");
				return p = (async () => {
					for (; d && !g;) {
						let r = f ? JSON.stringify(f.state) : d;
						f ||= {
							state: JSON.parse(r),
							revision: u,
							operationId: Iy()
						};
						let i = f;
						if (De(), x) throw Error(x);
						ge("Đang lưu online…");
						try {
							let a = await Ly("/progress", {
								method: "PUT",
								headers: { "x-game-account": l.id },
								body: JSON.stringify(i)
							});
							if (u = a.revision, d === r && (d = null), f = null, v = null, y = 0, b = 0, Py(t(), a) && (n(t()), d &&= ye()), d || (C = ye()), De(), x || (ge(d ? "Chờ đồng bộ…" : "Đã lưu online"), e)) break;
						} catch (e) {
							throw e.status === 409 ? Ce(e.code === "account_changed" ? e : {
								...e,
								status: 409
							}) : e.status === 401 ? Ce(e) : (e.status === 400 || e.status === 413 ? (v = r, f = null, b = 0) : (y++, b = Date.now() + Math.min(6e4, 5e3 * 2 ** Math.min(y - 1, 4))), De(), ge("Chưa lưu online · Bản trên máy vẫn còn")), e;
						}
					}
				})().finally(() => {
					p = null, ke();
				}), p;
			}
		}
	}
	function Pe(e) {
		let t = localStorage.getItem("camtu-account:" + e.id);
		if (t === null) return null;
		let n = JSON.parse(t);
		if (!n?.state || !Number.isSafeInteger(n.revision) || n.revision < 0) throw Error("Chưa đọc được bản lưu tài khoản trên thiết bị. Dữ liệu cũ được giữ nguyên.");
		return de(n.state), n;
	}
	function Fe(e, t) {
		if (t === null) return;
		let n = "camtu-recovery-unreadable:" + e.id + ":" + Iy();
		try {
			if (localStorage.setItem(n, t), localStorage.getItem(n) !== t) throw Error("Backup was not retained");
		} catch {
			throw Error("Chưa giữ được bản lưu cũ trên thiết bị. Hãy thử lại; bản cũ chưa bị thay đổi.");
		}
	}
	async function Ie(e, r = null, { allowGuestImport: i = !1, initialState: a = null } = {}) {
		let o = r ?? await Ly("/progress", { headers: { "x-game-account": e.id } });
		o.state && de(o.state);
		let s = null, c = null;
		try {
			s = Pe(e);
		} catch (t) {
			c = localStorage.getItem("camtu-account:" + e.id);
			try {
				let e = JSON.parse(c);
				if (!e?.state) throw t;
				de(e.state), s = {
					state: e.state,
					revision: 0,
					pending: !0,
					flight: null,
					savedAt: e.savedAt || null
				};
			} catch {
				if (!o.state) throw t;
			}
		}
		if (!o.state && !s?.state && !i) throw Error("Tài khoản chưa có bản lưu online. Hãy mở game trên máy cũ, đăng nhập và bấm Lưu ngay trước khi đổi máy.");
		let p = !!s && fe(s.state, o.state), m = s?.flight?.operationId && s.flight.operationId === o.operationId && o.revision === s.flight.revision + 1, h = !!s && (m || s.revision === o.revision || Fy(s.revision, o.revision, o)), _ = s ? My(s.state, o.state, {
			localSavedAt: s.savedAt,
			remoteSavedAt: o.updatedAt ? o.updatedAt * 1e3 : 0
		}) : "remote", v = !!s && !p && (_ === "local" || (s.pending || s.flight) && (h && !jy(o.state, s.state) || _ !== "remote")), y = structuredClone(v ? s.state : o.state || a || t()), b = Py(y, o), S = y.faceSystemVersion;
		s && !p && (v && !h || !v && (s.pending || s.flight)) && we(e.id, s.state, s.revision, o, s.savedAt || null), c !== null && Fe(e, c), n(y), Ae(), xe(), l = e, g = !1, ie = null, te = "", w = null, x = "", f = null, d = null, u = o.revision, C = null, T = v ? s.savedAt || null : o.updatedAt ? o.updatedAt * 1e3 : null, re = ye(), Te(), v ? (d = ye(), m && !jy(o.state, y) ? ge("Đang nối lại bản lưu…") : s.revision === o.revision && !jy(o.state, y) ? (f = b ? null : s.flight || null, ge("Đang nối lại bản lưu…")) : Fy(s.revision, o.revision, o) && !jy(o.state, y) ? ge("Đang nối lại bản lưu…") : _ === "local" && !jy(o.state, y) ? (f = {
			state: JSON.parse(d),
			revision: o.revision,
			operationId: Iy(),
			preservePrevious: !0
		}, ge("Đang đồng bộ tiến trình mới hơn…")) : (u = s.revision, me(o))) : (!o.state || b || S !== t().faceSystemVersion ? d = ye() : C = ye(), ge(o.state ? "Đã tải tiến trình online" : "Đang lưu kiếp hiện tại…")), De();
	}
	function Le(e, t, r = "connection") {
		let i = Pe(e);
		if (!i) throw Error("Chưa tải được bản lưu tài khoản. Hãy đăng nhập lại; game sẽ không tạo kiếp mới thay thế.");
		n(structuredClone(i.state)), Ae(), l = e, u = i.revision, d = i.pending || i.flight ? ye() : null, f = i.flight || null, x = "", g = !0, ie = r, C = d ? null : ye(), w = null, T = i.savedAt || null, re = ye(), te = t, Te(), ge(t);
	}
	function Re() {
		return le || (ce = !0, le = ze().finally(() => {
			ce = !1, le = null;
		}), le);
	}
	async function ze() {
		let e = null, t = null, n = !1;
		try {
			if (t = JSON.parse(localStorage.getItem("camtu-active-account")), t) try {
				Le(t, "Đã lưu trên máy · Đang kết nối…"), h = !0, ve(), n = !0, o?.();
			} catch {}
			if (e = (await Ly("/account/session")).user, e && n && e.id !== t.id) Ce({ code: "account_changed" });
			else if (e) {
				let t = n ? ye() : null;
				await Ie(e), n && t !== ye() && o?.();
			} else t ? Le(t, "Phiên đăng nhập đã hết · Đã giữ bản trên máy", "auth") : x ? be(x) : (Te(), ge("Chơi trên thiết bị · Chưa đăng nhập"));
		} catch (n) {
			let r = e || t;
			if (r) try {
				Le(r, n.status === 401 ? "Phiên đăng nhập đã hết · Đã giữ bản trên máy" : "Đã lưu trên máy · Tự đồng bộ khi kết nối lại", n.status === 401 ? "auth" : "connection");
			} catch {
				be("Chưa đọc được bản lưu tài khoản. Dữ liệu cũ được giữ nguyên; hãy thử tải lại hoặc đăng nhập.");
			}
			else x || localStorage.getItem("camtu-active-account") ? be(x || "Chưa đọc được tài khoản đã lưu. Dữ liệu cũ được giữ nguyên.") : (Te(), ge("Chưa kết nối máy chủ · Tiến trình ở thiết bị"));
		}
		h = !0, ce = !1, !x && (ve(), De(), je(), _e.flush({ automatic: !0 }).catch(() => {}), Se(), d && !g && Ne().catch(() => {}));
	}
	async function Be(n, i, a) {
		le && await le;
		let o = !!x;
		if (a && l && !o) throw Error("Hãy đăng xuất trước khi tạo tài khoản mới.");
		if (a && o && !r) throw Error("Chưa thể tạo ván riêng khi bản lưu cũ chưa đọc được. Hãy thử tải lại.");
		l && d && !g && await Ne(), o || (a ? await _e.flush() : await _e.flush({ automatic: !0 }).catch(() => {}));
		let s = a ? o ? de(r()) : t() : null, c = !l && a && !o ? _e.key() : null, u = await Ly(a ? "/account/register" : "/account/login", {
			method: "POST",
			body: JSON.stringify({
				username: n,
				password: i,
				...a ? { state: s } : {},
				...c ? { guestKey: c } : {}
			})
		});
		return c && !u.progress && (localStorage.setItem("camtu-account:" + u.user.id, JSON.stringify({
			state: t(),
			revision: 0,
			pending: !0,
			flight: null
		})), localStorage.setItem("camtu-active-account", JSON.stringify(u.user))), await Ie(u.user, u.progress, {
			allowGuestImport: a,
			initialState: s
		}), c && (_e.claimed(), localStorage.removeItem(e)), ve(), je(), h = !0, De(), ke(), _e.flush({ automatic: !0 }).catch(() => {}), u.user;
	}
	async function Ve() {
		if (await _e.flush(), await Ne(), d || g) throw Error("Hãy xử lý bản lưu chưa đồng bộ trước khi đăng xuất.");
		let t = localStorage.getItem(e), r = null, i = "";
		try {
			t !== null && (r = de(JSON.parse(t)));
		} catch {
			i = "Chưa đọc được bản lưu trên thiết bị. Bản cũ vẫn được giữ nguyên; hãy đăng nhập hoặc tạo tài khoản mới.";
		}
		if (await Ly("/account/logout", {
			method: "POST",
			body: "{}"
		}), i || n(r), l = null, u = 0, f = d = C = null, ie = null, te = "", w = null, x = "", xe(), localStorage.removeItem("camtu-active-account"), Te(), i) {
			be(i);
			return;
		}
		ve(), je(), De(), ge("Đã đăng xuất · Trở về kiếp chơi vô danh");
	}
	async function He({ choose: e = !1 } = {}) {
		if (!l) return;
		await p?.catch(() => {});
		let r = l.id, i = e ? w : null, a = ye(), o = u;
		if (e && !i) throw Error("Hãy đối chiếu hai bản lưu trước.");
		let s = await Ly("/progress", { headers: { "x-game-account": r } });
		if (!s.state) throw Error("Chưa có bản lưu online.");
		if (l?.id !== r || u !== o || a !== ye() || x) throw Error("Ván đang chơi vừa thay đổi. Hãy đối chiếu lại.");
		if (i && i.revision !== s.revision) throw me(s), Error("Bản online vừa thay đổi. Hãy đối chiếu lại trước khi chọn.");
		let c = Pe(l);
		if (!e && (jy(t(), s.state) || jy(c?.state, s.state))) throw me(s), Error("Bản online đang ở kiếp hoặc tháng cũ hơn. Hãy đối chiếu hai bản và chọn bản muốn tiếp tục.");
		localStorage.setItem("camtu-recovery:" + l.id, JSON.stringify({
			state: t(),
			revision: u,
			savedAt: T,
			capturedAt: Date.now()
		})), n(structuredClone(s.state)), T = s.updatedAt ? s.updatedAt * 1e3 : null, re = ye(), u = s.revision, d = f = null, C = ye(), g = !1, ie = null, te = "", w = null, x = "", Ae(), xe(), Te(), De(), ge("Đã tải bản online mới nhất");
	}
	async function Ue({ compare: e = !1 } = {}) {
		if (!l || x || ce || (await p?.catch(() => {}), Ee()) || w && !e) return;
		let r = l.id, i = ye(), a = u;
		if (!d && C !== null && i !== C && (d = i, T = Date.now(), re = i, De(i), x)) return;
		let s;
		try {
			s = await Ly("/progress", { headers: { "x-game-account": r } });
		} catch (e) {
			throw l?.id === r && u === a && !x && Ce(e), e;
		}
		if (l?.id !== r || u !== a || x) return;
		s.state && de(s.state);
		let c = i !== ye();
		if (c && (De(), x)) return;
		if (fe(t(), s.state)) {
			u = s.revision, f = d = null, C = ye(), g = !1, ie = null, te = "", w = null, Ae(), xe(), De(), ge("Đã đồng bộ");
			return;
		}
		if (e) {
			me(s), De();
			return;
		}
		if (!d && !c && !jy(t(), s.state)) {
			await Ie(l, s), o?.();
			return;
		}
		let m = f?.operationId && f.operationId === s.operationId && s.revision === f.revision + 1;
		if ((s.revision === u || m || Fy(u, s.revision, s)) && !jy(s.state, t())) {
			let e = Py(t(), s);
			e && n(t()), u = s.revision, (m || e) && (f = null), d = ye(), g = !1, ie = null, te = "", w = null, Ae(), xe(), De(), ge("Đã kết nối lại · Đang đồng bộ");
			return;
		}
		let h = My(t(), s.state, {
			localSavedAt: T,
			remoteSavedAt: s.updatedAt ? s.updatedAt * 1e3 : 0
		});
		if (h) {
			we(r, t(), u, s), h === "remote" ? (n(structuredClone(s.state)), T = s.updatedAt ? s.updatedAt * 1e3 : null, d = f = null, C = ye()) : (Py(t(), s) && n(t()), d = ye(), f = {
				state: JSON.parse(d),
				revision: s.revision,
				operationId: Iy(),
				preservePrevious: !0
			}, C = null), re = ye(), u = s.revision, g = !1, ie = null, te = "", w = null, Ae(), xe(), De(), ge(h === "remote" ? "Đã tải tiến trình mới hơn" : "Đang đồng bộ tiến trình mới hơn…"), h === "remote" && o?.();
			return;
		}
		me(s), De();
	}
	async function We() {
		if (!l || x || !w) throw Error("Hãy kiểm tra hai bản lưu trước.");
		await p?.catch(() => {});
		let e = l.id, r = w.revision, i = await Ly("/progress", { headers: { "x-game-account": e } });
		if (l?.id !== e || x) throw Error("Tài khoản đã thay đổi. Hãy kiểm tra lại.");
		if (i.revision !== r) throw me(i), Error("Bản online vừa thay đổi. Hãy đối chiếu lại trước khi chọn.");
		localStorage.setItem("camtu-recovery:" + e, JSON.stringify({
			state: t(),
			revision: u,
			savedAt: Date.now()
		})), localStorage.setItem("camtu-recovery-cloud:" + e, JSON.stringify({
			state: i.state,
			revision: i.revision,
			savedAt: Date.now()
		})), Py(t(), i) && n(t()), u = i.revision, d = ye(), f = {
			state: JSON.parse(d),
			revision: u,
			operationId: Iy(),
			resolveConflict: !0
		}, g = !1, ie = null, te = "", w = null, Ae(), xe(), De(), await Ne();
	}
	async function Ge() {
		if (!(ne || ce || !h || !l || x || w || document.hidden || !navigator.onLine)) return ne = (async () => {
			await Ue(), d && !g && await Ne({ automatic: !0 }), _e.flush({ automatic: !0 }).catch(() => {});
		})().finally(() => {
			ne = null, Se();
		}), ne;
	}
	window.addEventListener("online", () => {
		Ge().catch(() => {}), _e.flush({ automatic: !0 }).catch(() => {});
	}), window.addEventListener("storage", (e) => {
		h && !x && e.key === he() && Ee();
	}), document.addEventListener("visibilitychange", () => {
		document.hidden ? (Ne({ automatic: !0 }).catch(() => {}), _e.flush({ automatic: !0 }).catch(() => {})) : Ge().catch(() => {});
	}), window.addEventListener("pagehide", () => {
		h && !x && De();
	}), window.addEventListener("beforeunload", (e) => {
		d && De(), d && ue && (e.preventDefault(), e.returnValue = "");
	});
	async function Ke(e, t) {
		if (!h || g || x) throw Error("Chưa kết nối được máy chủ. Hãy thử lại.");
		return Ly("/guqin/" + e, {
			method: "POST",
			headers: l ? { "x-game-account": l.id } : {},
			body: JSON.stringify({
				...t,
				...l ? {} : { guestKey: _e.key() }
			})
		});
	}
	return {
		guqin: Ke,
		bootstrap: Re,
		queue: Me,
		flush: Ne,
		flushRanking: () => (h && je(), _e.flush()),
		record: () => h ? je() : null,
		authenticate: Be,
		logout: Ve,
		useCloud: He,
		useLocal: We,
		checkSync: Ue,
		refresh: Ge,
		info: () => ({
			user: l,
			status: _,
			pending: !!d,
			blocked: g,
			revision: u,
			loadError: x,
			needsAuth: ie === "auth",
			needsAttention: ue || [
				"auth",
				"account",
				"conflict",
				"load"
			].includes(ie),
			reconnecting: ie === "connection",
			conflict: w ? {
				...w,
				local: pe(t())
			} : null
		})
	};
}
