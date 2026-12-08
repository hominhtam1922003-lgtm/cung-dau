function SC(e, t, n, r, i) {
	if (!e) return "";
	let a = Rg(e.seed), o = e.outcome;
	return o ? `<div class="qin-result"><span class="eyebrow">NGỰ TIỀN · THƯỞNG ÂM</span><h2>Khúc đàn đã khép</h2><p>${r(a.title)} · 30 giây</p><div class="qin-stars" aria-label="${o.stars} trên 5 sao">${Array.from({ length: 5 }, (e, t) => `<span class="${t < o.stars ? "lit" : ""}">★</span>`).join("")}</div><strong class="qin-final-score">${o.score}<small>/100 điểm</small></strong><p class="qin-tally">${e.marks.filter((e) => e >= 85).length} nốt tốt · ${e.marks.filter((e) => e > 0 && e < 85).length} nốt lệch · ${e.marks.filter((e) => e === 0).length} nốt lỡ</p><div class="qin-emperor"><img src="${n}" alt="Hoàng đế ${r(t.name)}"><div><small>Hoàng đế ${r(t.name)}</small><p>“${r(o.text)}”</p></div></div>${o.chest ? `<div class="qin-prize">${i(o.stars === 5 ? "jade" : "silk")}<strong>+1 ${o.stars === 5 ? "rương ngọc" : "rương gấm"}</strong><span>Đã cất vào túi đồ</span></div>` : o.loss ? `<p class="qin-loss">Thiện cảm hoàng đế −${o.loss}</p>` : ""}<button class="primary full" data-action="guqin-finish">Tiếp tục</button></div>` : `<div class="qin-heading"><span class="eyebrow">NGỰ TIỀN · ĐÀN CỔ CẦM</span><h2>${r(a.title)}</h2><p>Một khúc riêng cho lần gặp này</p></div><div class="qin-hud"><span>CÒN <b data-qin-time>30.0</b>s</span><span><b data-qin-score>${Bg(e)}</b><small>/100</small></span><button class="qin-small" data-qin-sound aria-label="Tắt âm thanh" aria-pressed="true">♫ Bật</button><button class="qin-small" data-qin-pause aria-label="Tạm dừng bài đàn">Ⅱ</button></div><div class="qin-stage" role="group" aria-label="Sân khấu đàn cổ cầm"><img class="qin-art" src="assets/v31/guqin-v31.webp" width="800" height="1200" alt="Đàn cổ cầm bằng gỗ bên ánh đèn cung điện"><div class="qin-targets"></div><div class="qin-feedback" role="status" aria-live="polite">Chạm đúng nhịp · Giữ trọn nốt</div><div class="qin-overlay"><div class="qin-instructions"><span class="qin-emblem">♫</span><h3 data-qin-pause-title>Gảy một khúc tri âm</h3><p><b>Nốt vàng:</b> chạm khi vòng sáng khép lại.<br><b>Nốt hồng:</b> giữ đến khi vòng hồng đầy.</p><p class="qin-key-help">Có thể dùng phím 1–9 theo vị trí nốt.</p><button class="primary full" data-qin-start>Bắt đầu · 30 giây</button><small>Âm thanh mở khi bắt đầu. Rời màn hình sẽ tạm dừng; nốt đang giữ tính theo phần đã giữ.</small></div></div><div class="qin-song-seal">CỔ CẦM <span>✦</span> TRI ÂM</div></div><p class="qin-hint"><span>Vàng: chạm · Hồng: giữ</span><span><b data-qin-progress>0/${e.marks.length}</b> nốt</span></p><details class="qin-rewards"><summary>Thưởng phạt theo số sao</summary><p>★ dưới 25: −1–10 thiện cảm<br>★★ 25–49: lui về luyện thêm<br>★★★ 50–69: tiếng đàn tạm được<br>★★★★ 70–89: khen ngợi, 1 rương gấm<br>★★★★★ 90–100: tán thưởng, 1 rương ngọc</p></details>`;
}
function CC() {
	let e = null, t = !1, n = /* @__PURE__ */ new Set();
	function r() {
		let t = globalThis.AudioContext || globalThis.webkitAudioContext;
		if (!t) return !1;
		try {
			return e ??= new t(), e.resume().catch(() => {}), !0;
		} catch {
			return !1;
		}
	}
	function i(r, i = !1) {
		if (!e || t || e.state !== "running") return;
		let a = e.currentTime, o = 440 * 2 ** ((r - 69) / 12), s = e.createGain(), c = e.createBiquadFilter();
		c.type = "lowpass", c.frequency.setValueAtTime(i ? 1700 : 3800, a), c.frequency.exponentialRampToValueAtTime(550, a + 1.1), s.gain.setValueAtTime(1e-4, a), s.gain.exponentialRampToValueAtTime(i ? .15 : .3, a + .008), s.gain.exponentialRampToValueAtTime(1e-4, a + 1.65), c.connect(s), s.connect(e.destination);
		let l = [
			1,
			2,
			3
		].map((t, n) => {
			let r = e.createOscillator(), i = e.createGain();
			return r.type = n ? "sine" : "triangle", r.frequency.value = o * t, i.gain.value = [
				.65,
				.22,
				.09
			][n], r.connect(i), i.connect(c), r.start(a), r.stop(a + 1.7), r.onended = () => {
				r.disconnect(), i.disconnect();
			}, r;
		});
		n.add(s), l[0].addEventListener("ended", () => {
			s.disconnect(), c.disconnect(), n.delete(s);
		});
	}
	function a() {
		for (let t of n) try {
			t.gain.cancelScheduledValues(e.currentTime), t.gain.setTargetAtTime(1e-4, e.currentTime, .015);
		} catch {}
	}
	return {
		start: r,
		pluck: i,
		silence: a,
		toggle() {
			return t = !t, t ? a() : r(), !t;
		},
		close() {
			a(), e?.close().catch(() => {}), e = null;
		}
	};
}
function wC(e, t, { persist: n, complete: r, prepare: i }) {
	if (t.outcome) return () => {};
	if (t.status === "ended") {
		let t = document.createElement("button");
		return t.className = "primary full", t.textContent = "Nhận kết quả khúc đàn", t.onclick = () => r(), e.querySelector(".qin-overlay .qin-instructions")?.replaceChildren(t), queueMicrotask(r), () => {};
	}
	let a = Rg(t.seed), o = e.querySelector(".qin-stage"), s = e.querySelector(".qin-targets"), c = e.querySelector(".qin-overlay"), l = e.querySelector(".qin-feedback"), u = e.querySelector("[data-qin-start]"), d = e.querySelector("[data-qin-pause]"), f = e.querySelector("[data-qin-sound]"), p = e.querySelector("[data-qin-time]"), m = e.querySelector("[data-qin-score]"), h = e.querySelector("[data-qin-progress]"), g = CC(), _ = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map(), b = new Set(a.notes.filter((e) => e.at < t.elapsed).map((e) => e.id)), x = 0, S = 0, ee = 0, C = 0, w = !1, te = !1, ne = "", T = () => t.status === "playing" ? Math.min(Fg, S + performance.now() - ee) : t.elapsed, re = (e) => {
		l.textContent = e;
	};
	function ie() {
		p.textContent = ((Fg - t.elapsed) / 1e3).toFixed(1), m.textContent = Bg(t), h.textContent = `${t.marks.filter((e) => e !== null).length}/${t.marks.length}`;
		let e = t.marks.join(",");
		e !== ne && (ne = e, n());
		for (let e of a.notes) {
			let n = t.status === "playing" && t.marks[e.id] === null && t.elapsed >= e.at - e.travel && (t.elapsed <= e.at + 340 || t.holding?.id === e.id), r = _.get(e.id);
			if (!n) {
				r && (r.remove(), _.delete(e.id));
				continue;
			}
			r || (r = document.createElement("button"), r.type = "button", r.className = `qin-note ${e.hold ? "hold-note" : "tap-note"}`, r.dataset.note = e.id, r.setAttribute("aria-label", `${e.hold ? "Giữ" : "Chạm"} nốt ${e.id + 1}, phím ${e.cell + 1}`), r.style.left = `${18 + e.cell % 3 * 32}%`, r.style.top = `${17 + Math.floor(e.cell / 3) * 32}%`, r.innerHTML = `<i class="qin-approach"></i><i class="qin-hold-progress"></i><b>${e.hold ? "♬" : "♪"}</b><span>${e.hold ? "GIỮ" : "CHẠM"}</span><small>${e.cell + 1}</small>`, s.append(r), _.set(e.id, r));
			let i = t.holding?.id === e.id, a = Math.max(0, (e.at - t.elapsed) / e.travel);
			r.classList.toggle("holding", i), r.classList.toggle("on-beat", Math.abs(e.at - t.elapsed) <= 110), r.style.setProperty("--approach", 1 + a * 1.25), r.style.setProperty("--held", `${i ? Math.min(100, (t.elapsed - t.holding.at) / e.hold * 100) : 0}%`);
		}
	}
	function ae() {
		if (te || w) return;
		te = !0, cancelAnimationFrame(x), g.silence(), n(), c.hidden = !1;
		let t = document.createElement("button");
		t.className = "primary full", t.textContent = "Nhận kết quả khúc đàn", t.onclick = () => r(), e.querySelector(".qin-instructions")?.replaceChildren(t), r();
	}
	function oe() {
		if (w || t.status !== "playing") return;
		let e = t.holding?.id, r = t.marks.filter((e) => e === 0).length;
		Hg(t, T()), e !== void 0 && !t.holding && t.marks[e] > 0 ? re("Giữ trọn nốt!") : t.marks.filter((e) => e === 0).length > r && re("Lỡ nhịp · Đón nốt tiếp theo");
		for (let e of a.notes) e.at <= t.elapsed && !b.has(e.id) && (b.add(e.id), g.pluck(e.pitch, !0));
		if (ie(), t.elapsed - C >= 500 && (C = t.elapsed, n()), t.status === "ended") {
			ae();
			return;
		}
		x = requestAnimationFrame(oe);
	}
	function se() {
		if (t.status === "playing") {
			if (Kg(t, T()), cancelAnimationFrame(x), g.silence(), v.clear(), y.clear(), n(), t.status === "ended") {
				ae();
				return;
			}
			ce(), ie();
		}
	}
	function ce() {
		c.hidden = !1, d.disabled = !0, e.querySelector("[data-qin-pause-title]").textContent = t.status === "ready" ? "Gảy một khúc tri âm" : "Khúc đàn tạm dừng", u.textContent = t.status === "ready" ? "Bắt đầu · 30 giây" : `Tiếp tục · ${Math.ceil((Fg - t.elapsed) / 1e3)} giây`;
	}
	async function le() {
		if (!u.disabled) {
			if (i && t.status === "ready" && !t.audit) {
				u.disabled = !0;
				try {
					if (await i()) return;
				} catch (e) {
					re(e.message);
					return;
				} finally {
					u.disabled = !1;
				}
			}
			qg(t) && (g.start(), S = t.elapsed, ee = performance.now(), c.hidden = !0, d.disabled = !1, n(), x = requestAnimationFrame(oe));
		}
	}
	function ue(e) {
		if (t.status !== "playing") return !1;
		let r = Wg(t, e, T());
		if (r) {
			let r = a.notes[e];
			if (t.holding?.id === e) re("Giữ đến khi vòng hồng đầy…"), g.pluck(r.pitch);
			else {
				let n = t.marks[e];
				re(n === 100 ? "Chuẩn nhịp!" : n >= 85 ? "Êm tai" : n > 0 ? "Hơi lệch nhịp" : "Chạm chưa đúng nhịp"), n && g.pluck(r.pitch);
			}
			n(), ie();
		}
		return r;
	}
	function de(e, r = !1) {
		if (t.holding?.id !== e) return;
		Gg(t, e, T());
		let i = t.marks[e];
		re(r ? "Nốt giữ đã ngắt" : i >= 85 ? "Giữ trọn nốt!" : i > 0 ? "Buông hơi sớm" : "Nốt giữ chưa đủ"), n(), ie();
	}
	function fe(e) {
		let n = e.target.closest("[data-note]");
		if (!n || t.status !== "playing") return;
		e.preventDefault();
		let r = Number(n.dataset.note);
		ue(r) && t.holding?.id === r && (v.set(e.pointerId, r), o.setPointerCapture(e.pointerId));
	}
	function pe(e) {
		let t = v.get(e.pointerId);
		t !== void 0 && (e.preventDefault(), v.delete(e.pointerId), de(t, e.type === "pointercancel"));
	}
	function me(e) {
		if (e.repeat || t.status !== "playing" || !/^[1-9]$/.test(e.key)) return;
		let n = a.notes.find((t) => t.cell === Number(e.key) - 1 && _.has(t.id));
		n && (e.preventDefault(), ue(n.id) && t.holding?.id === n.id && y.set(e.key, n.id));
	}
	function he(e) {
		y.has(e.key) && (e.preventDefault(), de(y.get(e.key)), y.delete(e.key));
	}
	let ge = () => {
		document.hidden && se();
	};
	return u.addEventListener("click", le), d.addEventListener("click", se), f.addEventListener("click", () => {
		let e = g.toggle();
		f.textContent = e ? "♫ Bật" : "♫ Tắt", f.setAttribute("aria-pressed", String(e)), f.setAttribute("aria-label", e ? "Tắt âm thanh" : "Bật âm thanh");
	}), o.addEventListener("pointerdown", fe), o.addEventListener("pointerup", pe), o.addEventListener("pointercancel", pe), o.addEventListener("lostpointercapture", pe), document.addEventListener("keydown", me), document.addEventListener("keyup", he), document.addEventListener("visibilitychange", ge), window.addEventListener("pagehide", se), window.addEventListener("blur", se), ce(), ie(), () => {
		w || (se(), w = !0, cancelAnimationFrame(x), g.close(), document.removeEventListener("keydown", me), document.removeEventListener("keyup", he), document.removeEventListener("visibilitychange", ge), window.removeEventListener("pagehide", se), window.removeEventListener("blur", se));
	};
}
