var A_ = (e, t = "") => `<svg class="tea-token ${t}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${e}</svg>`;
function j_(e) {
	if (e === "leaf" || e === "spoiled") {
		let t = e === "spoiled";
		return A_(`<path d="M14 48C3 22 30 9 56 8C55 32 43 58 14 48Z" fill="${t ? "#957340" : "#7c9b5c"}" stroke="${t ? "#593e2f" : "#315846"}" stroke-width="2"/><path d="M9 55L49 15M20 43L18 28M29 34L30 20M29 34L43 35M37 26L48 27" fill="none" stroke="${t ? "#c2a376" : "#cdd69a"}" stroke-width="2" stroke-linecap="round"/>${t ? "<path d=\"M24 20l5 4-4 6-4-3M39 39l7-5 2 5-7 6\" fill=\"#4e3c2e\"/><circle cx=\"37\" cy=\"20\" r=\"3\" fill=\"#4e3c2e\"/>" : ""}`, t ? "spoiled" : "leaf");
	}
	return e === "flower" ? A_(`<g fill="#fff0bc" stroke="#ceab60" stroke-width="1.2">${Array.from({ length: 10 }, (e, t) => `<ellipse cx="32" cy="18" rx="6" ry="13" transform="rotate(${t * 36} 32 32)"/>`).join("")}</g><circle cx="32" cy="32" r="10" fill="#dbad45" stroke="#a97d31" stroke-width="2"/><g fill="#fff3c2"><circle cx="29" cy="29" r="2"/><circle cx="36" cy="31" r="2"/><circle cx="31" cy="36" r="2"/></g>`, "flower") : e === "berry" ? A_("<path d=\"M24 23Q32 15 39 9M34 16Q49 7 53 16Q42 23 34 16\" fill=\"#719668\" stroke=\"#345e45\" stroke-width=\"2\"/><ellipse cx=\"23\" cy=\"36\" rx=\"10\" ry=\"19\" transform=\"rotate(24 23 36)\" fill=\"#b8463c\" stroke=\"#7c2c32\" stroke-width=\"2\"/><ellipse cx=\"42\" cy=\"38\" rx=\"9\" ry=\"17\" transform=\"rotate(-18 42 38)\" fill=\"#d36c4c\" stroke=\"#8a3932\" stroke-width=\"2\"/><path d=\"M21 25Q16 32 18 37M40 27l-2 8\" fill=\"none\" stroke=\"#f4b58b\" stroke-width=\"3\" stroke-linecap=\"round\"/>", "berry") : A_("<path d=\"M32 3l6 12 13-6-2 14 13 6-12 8 7 14-15-2-9 13-7-13-16 5 4-15L2 31l13-7-5-14 15 4Z\" fill=\"#77647e\" stroke=\"#46364e\" stroke-width=\"2\"/><circle cx=\"32\" cy=\"32\" r=\"16\" fill=\"#574759\" stroke=\"#b6a1ac\" stroke-width=\"2\"/><path d=\"M34 19l-10 15h8l-2 12 11-17h-9Z\" fill=\"#f4dbb0\"/>", "thorn");
}
var M_ = () => "<svg class=\"tea-bowl-art\" viewBox=\"0 0 180 108\" aria-hidden=\"true\" focusable=\"false\"><ellipse cx=\"90\" cy=\"98\" rx=\"65\" ry=\"7\" fill=\"#455d4920\"/><path d=\"M69 86h42l-4 13H73Z\" fill=\"#557e72\" stroke=\"#385a51\" stroke-width=\"2\"/><path d=\"M9 28Q17 91 90 94Q163 91 171 28Z\" fill=\"#bad0b8\" stroke=\"#3f6658\" stroke-width=\"3\"/><path d=\"M20 36Q35 83 90 84Q145 83 160 36\" fill=\"#dce6cc\"/><path d=\"M29 52Q90 86 152 52\" fill=\"none\" stroke=\"#8da98a\" stroke-width=\"2\"/><ellipse cx=\"90\" cy=\"28\" rx=\"81\" ry=\"22\" fill=\"#e6e9cd\" stroke=\"#4f7963\" stroke-width=\"3\"/><ellipse cx=\"90\" cy=\"29\" rx=\"70\" ry=\"15\" fill=\"#73927a\"/><ellipse cx=\"90\" cy=\"32\" rx=\"60\" ry=\"11\" fill=\"#a7b593\"/><path d=\"M68 65Q82 53 90 69Q98 53 112 65Q106 79 90 78Q74 79 68 65Z\" fill=\"none\" stroke=\"#b8934f\" stroke-width=\"2.4\"/><path d=\"M90 59v20\" stroke=\"#b8934f\" stroke-width=\"2\"/></svg>", N_ = [
	"assets/v127/tea-poor.webp",
	"assets/v127/tea-common.webp",
	"assets/v127/tea-fine.webp",
	"assets/v121/tea-box.webp"
], P_ = (e) => `<img class="tea-box-art tea-q${e}" src="${N_[e] ?? N_[0]}" alt="Hộp trà tự ủ · ${ui[e] ?? ui[0]}" loading="lazy">`, F_ = (e) => Object.entries(f_).map(([t, n]) => `<span class="tea-ingredient-key ${n.points < 0 || n.stun ? "tea-harmful" : ""}">${j_(t)}<span>${n.name}<b>${n.stun ? "Choáng 3s" : n.points > 0 && e.goodDropsStopped ? "Đã ngừng rơi" : `${n.points > 0 ? "+" : ""}${C_(n.points > 0 ? w_(e, t) : n.points)} điểm`}</b></span></span>`).join("");
function I_(e) {
	let t = e.tea;
	if (!t) return "";
	let n = t.phase === "review", r = t.phase === "ready";
	return n ? `<section class="tea-workshop tea-catch-result"><p class="eyebrow">HƯƠNG TRÀ GỬI Ý</p><h2>Một hộp trà, một tâm ý</h2><div class="tea-result-art">${P_(h_(t.score))}</div><p class="tea-result-grade">${ui[h_(t.score)]}</p><p class="tea-final-score"><strong>${t.score}</strong> / 100 điểm</p><div class="tea-result-counts"><span><b>${t.good}</b> nguyên liệu tốt</span><span><b>${t.bad}</b> lá hỏng</span><span><b>${t.shocks}</b> lần choáng</span></div><p>Đã hoàn thành 30 giây hứng nguyên liệu.</p><button class="primary full" data-action="tea-pack">Đóng hộp · Cất vào Thủ công</button></section>` : `<section class="tea-workshop tea-catch-workshop"><div class="tea-catch-title"><div><p class="eyebrow">THỦ CÔNG · TRÀ HOA CUNG ĐÌNH</p><h2>Hứng hương trà</h2></div><span class="tea-stamina-note">1 thể lực / lượt</span></div><div class="tea-catch-hud"><div><small>Còn lại</small><strong data-tea-time>${Math.ceil((o_ - t.elapsed) / 1e3)}<span>s</span></strong></div><div><small>Hương trà</small><strong data-tea-score>${t.score}<span>/100</span></strong></div><div class="tea-live-grade"><small>Phẩm cấp</small><strong data-tea-grade>${ui[h_(t.score)]}</strong></div></div><div class="tea-time-track"><i data-tea-timebar style="width:${(1 - t.elapsed / o_) * 100}%"></i></div><div class="tea-catch-board ${r ? "is-ready" : ""}" data-tea-board tabindex="0" role="application" aria-label="Hứng nguyên liệu trà. Kéo ngang để di chuyển bát, hoặc dùng phím mũi tên trái phải."><div class="tea-garden-mist" aria-hidden="true"></div><div class="tea-board-branch tea-branch-left" aria-hidden="true">${j_("leaf")}${j_("flower")}${j_("leaf")}</div><div class="tea-board-branch tea-branch-right" aria-hidden="true">${j_("leaf")}${j_("flower")}</div><div class="tea-drop-layer" data-tea-drops aria-hidden="true"></div><div class="tea-bowl" data-tea-bowl style="left:${t.bowl}%">${M_()}<span class="tea-stun-stars" aria-hidden="true">✦ ✧ ✦</span></div><div class="tea-catch-feedback" data-tea-feedback aria-live="polite"></div><div class="tea-stun-notice" data-tea-stun role="status" hidden></div><div class="tea-pause-cover" data-tea-paused hidden>Tạm dừng</div>${r ? `<div class="tea-ready-cover"><div class="tea-ready-sprig">${j_("leaf")}${j_("flower")}</div><h3>Gom lá, giữ hương</h3><p>Kéo bát hứng lá trà, hoa cúc và kỷ tử.<br>Né lá hỏng và quả gai.${t.version >= 4 ? "<br>Hứng đủ nguyên liệu tốt được 100 điểm, trước khi trừ lá hỏng." : ""}</p><button class="primary" data-action="tea-catch-start">Bắt đầu · 30 giây</button><small>Đã dùng 1 thể lực cho lượt này</small></div>` : ""}</div><div class="tea-catch-controls"><button type="button" class="subtle" data-tea-left aria-label="Di chuyển bát sang trái" ${r ? "disabled" : ""}>←</button><p>Kéo bát sang trái / phải<br><small>Hoặc giữ nút mũi tên</small></p><button type="button" class="subtle" data-tea-right aria-label="Di chuyển bát sang phải" ${r ? "disabled" : ""}>→</button></div><div class="tea-ingredient-legend" data-tea-legend>${F_(t)}</div><p class="tea-quality-guide">35 điểm: Thường · 65: Ưu Tú · 88: Tuyệt Tác</p></section>`;
}
function L_(e, t, { persist: n = () => {}, complete: r = () => {} } = {}) {
	let i = t.tea, a = e.querySelector("[data-tea-board]");
	if (!i || i.phase !== "playing" || !a) return () => {};
	let o = (t) => e.querySelector(t), s = o("[data-tea-drops]"), c = o("[data-tea-bowl]"), l = o("[data-tea-time]"), u = o("[data-tea-score]"), d = o("[data-tea-grade]"), f = o("[data-tea-timebar]"), p = o("[data-tea-feedback]"), m = o("[data-tea-stun]"), h = o("[data-tea-paused]"), g = o("[data-tea-legend]"), _ = /* @__PURE__ */ new Map(), v = [], y = 0, b = null, x = i.elapsed, S = !1, ee = null, C = !1, w = !1, te = "", ne = "", T = (e, t, n, r) => {
		e.addEventListener(t, n, r), v.push(() => e.removeEventListener(t, n, r));
	}, re = (e) => {
		let t = a.getBoundingClientRect();
		y_(i, (e.clientX - t.left) / t.width * 100);
	};
	T(a, "pointerdown", (e) => {
		e.button && e.button !== 0 || (e.preventDefault(), ee = e.pointerId, a.focus({ preventScroll: !0 }), a.setPointerCapture?.(e.pointerId), re(e));
	}), T(a, "pointermove", (e) => {
		ee === e.pointerId && (e.preventDefault(), re(e));
	});
	let ie = (e) => {
		ee === e.pointerId && (ee = null), C = w = !1;
	};
	T(window, "pointerup", ie), T(window, "pointercancel", ie), T(a, "keydown", (e) => {
		[
			"ArrowLeft",
			"ArrowRight",
			"a",
			"d"
		].includes(e.key) && (e.preventDefault(), e.key === "ArrowLeft" || e.key === "a" ? C = !0 : w = !0);
	}), T(window, "keyup", (e) => {
		(e.key === "ArrowLeft" || e.key === "a") && (C = !1), (e.key === "ArrowRight" || e.key === "d") && (w = !1);
	});
	for (let [e, t] of [["[data-tea-left]", -1], ["[data-tea-right]", 1]]) {
		let n = o(e);
		T(n, "pointerdown", (e) => {
			e.preventDefault(), t < 0 ? C = !0 : w = !0, n.setPointerCapture?.(e.pointerId);
		}), T(n, "click", (e) => {
			e.detail === 0 && y_(i, i.bowl + t * 12);
		});
	}
	let ae = () => {
		b = null, C = w = !1, ee = null, n();
	};
	T(window, "blur", ae), T(window, "pagehide", ae), T(document, "visibilitychange", () => {
		ae(), h.hidden = !document.hidden;
	});
	function oe() {
		let e = `${i.goodPointProgress}:${i.scoreRaw}:${i.score}:${i.goodDropsStopped}`;
		g && e !== ne && (ne = e, g.innerHTML = F_(i)), l.innerHTML = `${Math.ceil((o_ - i.elapsed) / 1e3)}<span>s</span>`, u.innerHTML = `${i.score}<span>/100</span>`, d.textContent = ui[h_(i.score)], f.style.width = (1 - i.elapsed / o_) * 100 + "%", c.style.left = i.bowl + "%";
		let t = i.elapsed < i.stunUntil;
		c.classList.toggle("is-stunned", t), m.hidden = !t, t && (m.textContent = `Choáng · ${((i.stunUntil - i.elapsed) / 1e3).toFixed(1)}s`);
		let n = i.feedback && i.elapsed < i.feedback.until ? i.feedback.text : "";
		n !== te && (te = n, p.textContent = n, p.className = "tea-catch-feedback " + (i.feedback?.kind === "spoiled" || i.feedback?.kind === "thorn" ? "is-harmful" : ""));
		let r = new Set(i.items.map((e) => e.id));
		for (let [e, t] of _) r.has(e) || (t.remove(), _.delete(e));
		for (let e of i.items) {
			let t = _.get(e.id);
			t || (t = document.createElement("div"), t.className = "tea-falling " + (f_[e.type].points < 0 || f_[e.type].stun ? "is-harmful" : ""), t.innerHTML = j_(e.type), s.append(t), _.set(e.id, t)), t.style.left = e.x + "%", t.style.top = e.y + "%", t.style.transform = `translate(-50%,-50%) rotate(${e.tilt}deg)`;
		}
	}
	function se(e) {
		if (S) return;
		let t = b === null || document.hidden ? 0 : Math.max(0, e - b);
		if (b = e, C !== w && y_(i, i.bowl + (w ? 1 : -1) * Math.max(12, t * .105)), O_(i, t), oe(), i.elapsed - x >= 1e3 && (x = i.elapsed, n()), i.phase === "review") {
			S = !0, n(), r();
			return;
		}
		y = requestAnimationFrame(se);
	}
	return oe(), y = requestAnimationFrame(se), () => {
		S = !0, cancelAnimationFrame(y);
		for (let e of v) e();
		t.tea === i && n();
	};
}
