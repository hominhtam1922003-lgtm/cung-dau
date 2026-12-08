var TC = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), EC = (e, t, n = "primary full", r = "") => `<button class="${n}" data-action="${t}" ${r}>${e}</button>`, DC = (e, t) => `<header class="festival-heading"><span class="eyebrow">MÙNG MỘT THÁNG GIÊNG · NĂM ${e}</span><h2>${t}</h2></header>`;
function OC(e) {
	let t = e.festival;
	if (t.phase === "lottery") return "<span class=\"festival-wish-speaker\">LỘC ĐẦU XUÂN</span><p>Pháo hoa đã nở, lời chúc đã trao.<br>Mời nàng rút một lá thăm may mắn!</p>";
	let n = t.wishes[t.wishIndex], r = t.guests[n.guest];
	return `<span class="festival-wish-speaker">${TC(r.name)} chúc nàng</span><p>“${TC(zt(e, r, n.text.replaceAll("nàng", "{you}")))}”</p>`;
}
function kC(e, t) {
	let n = e.festival, r = n.guests.slice(0, 5), i = [
		n.guests[5],
		n.guests[6],
		{
			id: "player",
			name: e.p.name,
			role: "Nàng",
			appearance: n.playerLook
		},
		n.guests[7],
		n.guests[8]
	], a = (e, n) => e.map((e, r) => `<figure class="festival-person ${n} ${e.id === "player" ? "festival-player" : ""}" style="--person-x:${10 + r * 20}%" aria-label="${TC(e.role + " " + e.name)}">${t(e.appearance, "ensemble")}<figcaption>${e.id === "player" ? "Nàng" : TC(e.name)}</figcaption></figure>`).join("");
	return `<div class="festival-scene" aria-label="Quảng trường ven hồ, nàng và chín khách đang ngắm pháo hoa"><img class="festival-backdrop" src="assets/v32/festival-plaza-v32.webp" width="900" height="1350" alt="Quảng trường hoàng cung ven hồ trong đêm đầu năm"><canvas class="festival-fireworks" aria-label="Pháo hoa bay lên và nở trên mặt hồ"></canvas><div class="festival-sky-title" aria-hidden="true">Xuân an lành <span>✦</span></div><div class="festival-wish" role="status" aria-live="polite">${OC(e)}</div><div class="festival-people">${a(r, "festival-back-row")}${a(i, "festival-front-row")}</div><button class="festival-motion" type="button" aria-label="Tạm dừng chuyển động pháo hoa">Ⅱ Pháo hoa</button><span class="festival-scene-seal">TIỆC MỪNG XUÂN · ${n.year}</span></div>`;
}
function AC(e, { character: t, itemArt: n }) {
	let r = e.festival;
	if (!r) return "";
	let i = M(r.robe);
	if (r.phase === "invite") return `<div class="festival-invitation event-outfit-panel">${DC(r.year, "Thiệp mời đầu xuân")}<div class="festival-invite-art"><img src="assets/v32/festival-plaza-v32.webp" width="900" height="1350" alt="Đèn hoa soi bóng hồ trong sân hoàng cung"><span>Mừng xuân mới</span></div><p class="festival-letter">Hoàng cung mở tiệc mừng năm mới. Mời nàng chọn một bộ y phục đẹp, đến quảng trường ven hồ ngắm pháo hoa, trao lời chúc và rút thăm lộc xuân.</p><p class="festival-note">${e.p.role === "maid" ? "Cung nữ được mượn 5 bộ y phục và 5 món trang sức ngẫu nhiên trong buổi tiệc." : "Nàng chọn y phục và trang sức đã sở hữu trong tủ đồ để dự tiệc."}</p><small>Tiệc đầu năm là dịp riêng. Các sự kiện trong tháng vẫn chờ nàng trở về.</small><footer class="event-outfit-actions">${EC("Chọn y phục · Dự tiệc", "festival-accept")}${EC("Xin vắng mặt", "festival-leave", "subtle full")}</footer></div>`;
	if (r.phase === "dress") {
		let a = r.wardrobeType, o = cx(e, a), s = !e.p.inventory.includes(r.robe), c = M(r.ornament), l = a === "robe" ? r.robe : r.ornament, u = o.map((t) => EC(`${n(t)}<strong>${TC(t.name)}</strong><small>${e.p.inventory.includes(t.id) ? "Đã sở hữu" : "Mượn dự tiệc"}</small>`, a === "robe" ? "festival-robe" : "festival-jewelry", `festival-robe ${a === "hair" ? "festival-hair" : ""} ${l === t.id ? "selected" : ""}`, `data-id="${t.id}" aria-pressed="${l === t.id}"`)).join("");
		return `<article class="festival-dressing event-outfit-panel">${DC(r.year, "Y phục dự yến")}<div class="festival-fitting"><div class="festival-fitting-person">${t({
			...e.p.appearance,
			robe: r.robe,
			ornament: r.ornament
		}, "fitting")}</div><div class="festival-fitting-label"><span>${Un[i.rarity]}</span><h3>${TC(i.name)}</h3><p>${s ? "Mượn trong buổi tiệc" : "Y phục trong tủ của nàng"}</p><p class="festival-jewelry-name">${c ? "Trang sức: " + TC(c.name) : "Không đeo trang sức"}</p><small>${e.p.role === "maid" ? "Rời tiệc sẽ trả đồ mượn và trở lại đồng phục." : "Chọn từ tủ đồ đã sở hữu."}</small></div></div><div class="festival-dress-tabs" role="group" aria-label="Ngăn đồ dự tiệc">${EC("Y phục", "festival-tab", a === "robe" ? "selected" : "", `data-id="robe" aria-pressed="${a === "robe"}"`)}${EC("Trang sức", "festival-tab", a === "hair" ? "selected" : "", `data-id="hair" aria-pressed="${a === "hair"}"`)}</div><p class="festival-wardrobe-note">${e.p.role === "maid" ? `Có 5 ${a === "robe" ? "bộ y phục" : "món trang sức"} mượn ngẫu nhiên năm nay, bên cạnh đồ đã sở hữu.` : "Chỉ hiển thị đồ đã có trong tủ của nàng."}</p><div class="festival-wardrobe" role="group" aria-label="${a === "robe" ? "Chọn một bộ y phục dự tiệc" : "Chọn trang sức dự tiệc"}">${a === "hair" ? EC("<span class=\"festival-unequipped\" aria-hidden=\"true\">✧</span><strong>Không đeo</strong><small>Để tóc tự nhiên</small>", "festival-jewelry", `festival-robe festival-hair ${r.ornament === null ? "selected" : ""}`, `aria-pressed="${r.ornament === null}"`) : ""}${u}</div>${a === "hair" && !o.length ? "<p class=\"festival-wardrobe-note\">Tủ chưa có trang sức. Nàng vẫn có thể dự tiệc không đeo trang sức.</p>" : ""}<footer class="event-outfit-actions">${EC("Tiến vào quảng trường", "festival-enter")}${EC("Xin vắng mặt", "festival-leave", "subtle full")}</footer></article>`;
	}
	if (r.phase === "result") {
		let t = r.receipt, i = t.item ? M(t.item) : null;
		return `<div class="festival-result">${DC(r.year, "Lộc đầu xuân")}<div class="festival-gift-glow">${i ? n(i) : `<span class="festival-lucky-seal ${t.type === "none" ? "empty-lot" : ""}">${t.type === "silver" ? "✦" : "Bình<br>an"}</span>`}</div><span class="eyebrow">${i ? Un[i.rarity] : t.type === "silver" ? "BẠC MỪNG XUÂN" : "LÁ THĂM BÌNH AN"}</span><h3>${i ? TC(i.name) : t.type === "silver" ? `+${t.amount} bạc` : "Hẹn lộc năm sau"}</h3><p>${TC(t.text)}</p><div class="festival-return-note">Tiệc đầu năm đã khép.<br>${e.p.role === "maid" ? "Nàng trở về viện trong bộ đồng phục quen thuộc." : "Nàng trở về viện, mang theo lời chúc tốt lành."}</div>${EC("Rời tiệc · Tiếp tục tháng", "festival-leave")}</div>`;
	}
	return `${DC(r.year, "Đêm pháo hoa đầu xuân")}${kC(e, t)}<div class="festival-scene-footer"><span class="festival-progress">${r.phase === "lottery" ? "Lộc đầu xuân" : `Lời chúc ${r.wishIndex + 1}/3`}</span>${EC(r.phase === "lottery" ? "Rút thăm mừng xuân" : r.wishIndex === 2 ? "Đến tiết mục rút thăm" : "Nghe lời chúc tiếp", r.phase === "lottery" ? "festival-draw" : "festival-wish", "primary festival-next")}</div>`;
}
function jC(e, t, n) {
	let r = e.getContext("2d");
	if (!r) return () => {};
	let i = matchMedia("(prefers-reduced-motion: reduce)"), a = [
		"#ffda80",
		"#ffa9c4",
		"#c5ddff",
		"#efbdff",
		"#fff5bc"
	], o = n >>> 0, s = () => (o = Math.imul(o, 1664525) + 1013904223 >>> 0, o / 4294967296), c = 0, l = 0, u = 1, d = 0, f = 0, p = 0, m = 0, h = i.matches, g = !1, _ = [], v = [];
	function y(e, t, n) {
		v.push({
			x: e,
			y: t,
			colour: n,
			age: 0,
			particles: Array.from({ length: 52 }, (e, t) => {
				let n = t / 52 * Math.PI * 2;
				return {
					vx: Math.cos(n) * (25 + s() * 42),
					vy: Math.sin(n) * (25 + s() * 42),
					tail: s() > .65
				};
			})
		}), v.length > 4 && v.shift();
	}
	function b() {
		r.clearRect(0, 0, c, l), r.globalCompositeOperation = "lighter";
		for (let e of _) {
			let t = Math.min(1, e.age / .75), n = e.start + (e.x - e.start) * t, i = l * .405 + (e.y - l * .405) * t;
			r.strokeStyle = "#ffe9ad", r.lineWidth = 1.5, r.globalAlpha = .9, r.beginPath(), r.moveTo(n, i + 14), r.lineTo(n, i), r.stroke(), r.beginPath(), r.arc(n, i, 2, 0, Math.PI * 2), r.fillStyle = "#fff3ce", r.fill();
		}
		for (let e of v) {
			let t = e.age, n = Math.max(0, 1 - t / 1.9), i = c / 390;
			r.strokeStyle = r.fillStyle = e.colour, r.lineWidth = 1.3;
			for (let a of e.particles) {
				let o = e.x + a.vx * t * i, s = e.y + (a.vy * t + 20 * t * t) * i;
				r.globalAlpha = n, r.beginPath(), r.moveTo(o - a.vx * .045 * i, s - a.vy * .045 * i), r.lineTo(o, s), r.stroke(), a.tail && t < 1.2 && (r.beginPath(), r.arc(o, s, 1.4, 0, Math.PI * 2), r.fill());
				let c = l * .434 - s * .18;
				c > l * .36 && c < l * .435 && (r.globalAlpha = n * .28, r.fillRect(o - 2, c, 4, 1));
			}
		}
		r.globalAlpha = 1, r.globalCompositeOperation = "source-over";
	}
	function x() {
		_.length = v.length = 0, y(c * .26, l * .13, a[0]), y(c * .7, l * .19, a[1]), y(c * .52, l * .075, a[2]);
		for (let e of v) e.age = .6;
		b();
	}
	function S() {
		let t = e.getBoundingClientRect();
		c = t.width, l = t.height, u = Math.min(devicePixelRatio || 1, 1.5), e.width = Math.round(c * u), e.height = Math.round(l * u), r.setTransform(u, 0, 0, u, 0, 0), h && x();
	}
	function ee(e) {
		if (g || h || document.hidden || (d = requestAnimationFrame(ee), f && e - f < 1e3 / 30)) return;
		let t = Math.min(.05, (e - (f || e)) / 1e3);
		f = e, p += t, p >= m && (_.push({
			start: c * (.2 + s() * .6),
			x: c * (.16 + s() * .68),
			y: l * (.07 + s() * .17),
			colour: a[Math.floor(s() * a.length)],
			age: 0
		}), m = p + .65 + s() * .55);
		for (let e = _.length - 1; e >= 0; e--) {
			let n = _[e];
			n.age += t, n.age >= .75 && (y(n.x, n.y, n.colour), _.splice(e, 1));
		}
		for (let e = v.length - 1; e >= 0; e--) v[e].age += t, v[e].age >= 1.9 && v.splice(e, 1);
		b();
	}
	function C() {
		t.textContent = h ? "▷ Pháo hoa" : "Ⅱ Pháo hoa", t.setAttribute("aria-label", h ? "Bật chuyển động pháo hoa" : "Tạm dừng chuyển động pháo hoa"), t.setAttribute("aria-pressed", String(!h));
	}
	let w = () => {
		h = !h, cancelAnimationFrame(d), f = 0, C(), h ? x() : d = requestAnimationFrame(ee);
	}, te = () => {
		cancelAnimationFrame(d), f = 0, !document.hidden && !h && (d = requestAnimationFrame(ee));
	}, ne = () => {
		i.matches && !h && w();
	};
	S(), C();
	let T = new ResizeObserver(S);
	return T.observe(e), t.addEventListener("click", w), document.addEventListener("visibilitychange", te), i.addEventListener("change", ne), h || (d = requestAnimationFrame(ee)), () => {
		g = !0, cancelAnimationFrame(d), T.disconnect(), t.removeEventListener("click", w), document.removeEventListener("visibilitychange", te), i.removeEventListener("change", ne);
	};
}
function MC(e, t, n = {
	p: {},
	npcs: [],
	festival: t
}) {
	let r = e.querySelector(".festival-fireworks"), i = e.querySelector(".festival-motion");
	return r ? {
		dispose: jC(r, i, t.seed),
		refresh: () => {
			e.querySelector(".festival-wish").innerHTML = OC(n), e.querySelector(".festival-progress").textContent = t.phase === "lottery" ? "Lộc đầu xuân" : `Lời chúc ${t.wishIndex + 1}/3`;
			let r = e.querySelector(".festival-next");
			r.textContent = t.phase === "lottery" ? "Rút thăm mừng xuân" : t.wishIndex === 2 ? "Đến tiết mục rút thăm" : "Nghe lời chúc tiếp", r.dataset.action = t.phase === "lottery" ? "festival-draw" : "festival-wish";
		}
	} : {
		dispose() {},
		refresh() {}
	};
}
wg(), ny();
var NC = (e) => hm[e] || e, PC = (e) => document.querySelector(e), G = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), FC = {
	home: "M3 11 12 3l9 8M5 10v11h14V10M9 21v-7h6v7",
	bag: "M5 7h14l2 14H3L5 7Zm3 0V5a4 4 0 0 1 8 0v2",
	people: "M16 21v-3a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v3M9 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8m8-7a4 4 0 0 1 0 8m1 3a4 4 0 0 1 4 4v3",
	rebirth: "M20 7A9 9 0 1 0 21 16M20 2v6h-6",
	hourglass: "M5 2h14M5 22h14M6 2v5l6 5-6 5v5M18 2v5l-6 5 6 5v5M8 6h8M9 19h6",
	moon: "M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z",
	close: "m6 6 12 12M6 18 18 6",
	book: "M12 5Q6 1 2 4v16q5-3 10 1 5-4 10-1V4q-4-3-10 1v16",
	chest: "M3 10h18v11H3V10Zm0 0V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v4M2 12h20m-12 0v4h4v-4",
	star: "m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6Z",
	health: "M12 21S2 15 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8c0 7-10 13-10 13Z",
	coin: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9 9h6v6H9z",
	brush: "m14 3 7 7-9 9-7-7 9-9ZM5 12l-3 9 10-2",
	crown: "m2 5 5 5 5-7 5 7 5-5-3 15H5L2 5Z",
	settings: "M9.5 2h5l.7 2.8 2 1.2 2.8-.8 2.5 4.3-2.1 2v2.3l2.1 2-2.5 4.3-2.8-.8-2 1.2-.7 2.5h-5l-.7-2.5-2-1.2-2.8.8L1.5 16l2.1-2v-2.3l-2.1-2L4 5.2l2.8.8 2-1.2.7-2.8Z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0",
	arrow: "m5 12 7-7 7 7M12 5v16"
}, IC = (e, t = "") => `<svg class="icon ${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${FC[e] || FC.star}"/></svg>`, K = (e, t, n = "", r = "") => `<button class="${n}" data-action="${t}" ${r}>${e}</button>`, { state: q, error: LC } = Ny({
	storage: localStorage,
	key: Ks,
	validate: fC,
	create: Kx
}), RC;
try {
	RC = localStorage;
} catch {}
var zC = ey({ storage: RC }), BC = null, VC = "", HC = !1, UC = !1, WC = "status", GC = 0, KC = null, qC = !1, JC = "", YC = Ry({
	guestKey: Ks,
	initialLoadError: LC,
	createState: Kx,
	normalizeState: fC,
	onReload: () => {
		qC = !0, Y = null, aT(!1, !1), tT();
	},
	getState: () => q,
	setState: (e) => {
		q = e ? fC(e) : Kx();
	},
	toast: X,
	onStatus: UT
}), XC = null, ZC = null, QC = null, $C = null, ew = null, tw = null, nw = null, rw = null, iw = null, aw = "face", ow = 0, sw = {
	tab: "items",
	type: "all",
	page: 0,
	selected: null
}, cw = {
	robe: 0,
	hair: 0,
	pet: 0,
	hairstyle: 0
}, lw = 0, uw = 0, dw = {
	seed: null,
	pages: {
		robe: 0,
		hair: 0
	}
}, J = {
	screen: "map",
	page: 0,
	servant: null,
	task: null,
	target: null
}, fw = !1, pw = !1, mw = "home", hw = "male", Y = null, gw = "robe", _w = !0, vw = "all", yw = "achievements", bw = null, xw = "brush", Sw = 4, Cw, ww = qh({
	getState: () => q,
	setState: (e) => {
		q = e;
	},
	save: Ow,
	toast: X,
	giftInventory: sT,
	refresh: ({ viewOnly: e = !1 } = {}) => {
		Y = e ? "dowager" : uu(q) || "dowager", tT();
	},
	ending: () => {
		q.dowager.decreeRead = !0, Ow(), aT(!1), tT();
	},
	legacy: () => {
		Y = null, mw = "legacy", tT();
	}
}), Tw = eb({ onChange: Ew });
function Ew() {
	let e = PC("[data-action=\"music-toggle\"]");
	if (!e) return;
	let t = Tw.status();
	e.setAttribute("aria-pressed", String(t.enabled)), e.setAttribute("aria-label", t.enabled ? "Tắt nhạc nền" : "Bật nhạc nền"), e.title = t.blocked ? "Nhạc nền tạm ngừng khi đánh đàn" : t.enabled ? "Tắt nhạc nền" : "Bật nhạc nền", e.dataset.musicState = t.blocked ? "paused-for-guqin" : t.playing ? "playing" : t.enabled ? "ready" : "off", e.classList.toggle("music-off", !t.enabled), e.innerHTML = "<span aria-hidden=\"true\">" + (t.enabled ? "♫" : "♪") + "</span>";
}
document.addEventListener("pointerdown", (e) => {
	e.target.closest("[data-action=\"music-toggle\"]") || Tw.unlock();
}, { passive: !0 }), document.addEventListener("keydown", (e) => {
	e.repeat || Tw.unlock();
});
function Dw() {
	document.documentElement.toggleAttribute("data-game-hidden", document.hidden);
}
document.addEventListener("visibilitychange", () => {
	Tw.setHidden(document.hidden), Dw();
}), Dw(), window.addEventListener("pagehide", () => Tw.setHidden(!0)), window.addEventListener("pageshow", () => Tw.setHidden(document.hidden));
function Ow() {
	try {
		YC.queue();
	} catch (e) {
		console.error("Không lưu được tiến trình trên thiết bị", e), X("Chưa lưu được thao tác trên thiết bị. Hãy mở Tài khoản và thử Lưu ngay.");
	}
}
function X(e) {
	PC("#toast").textContent = Qm(q, e), PC("#toast").classList.add("show"), clearTimeout(Cw), Cw = setTimeout(() => PC("#toast").classList.remove("show"), 4200);
}
function Z(e, t, n = "") {
	return `<div class="section-title"><h2>${t}</h2>${n ? `<p>${n}</p>` : ""}</div>`;
}
var kw = (e) => yt.find((t) => t[0] === e)?.[1] || {
	health: "Sức khỏe",
	silver: "Bạc",
	merit: "Công trạng",
	reputation: "Uy danh",
	favor: "Ân điển",
	envy: "Đố kỵ",
	bond: "Thiện cảm",
	rivalry: "Thù địch"
}[e] || e;
function Aw() {
	return `<div class="stats-grid">${yt.map(([e, t, n, r]) => `<div class="stat" title="${n}"><div><span>${t}</span><b>${Zs(q, e)}${Zs(q, e) > q.p.stats[e] ? "<small> +đồ</small>" : ""}</b></div><i><em style="width:${Zs(q, e)}%;background:${r}"></em></i></div>`).join("")}</div>`;
}
function jw(e) {
	return `<div class="effects">${Object.entries(e || {}).filter(([e, t]) => t && !(e === "beauty" && t > 0 && q.p.disfigurement)).map(([e, t]) => `<span class="${t > 0 ? "positive" : "negative"}">${kw(e)} ${t > 0 ? "+" : ""}${t}</span>`).join("")}</div>`;
}
function Mw() {
	let e = q.p, n = z_(e.months);
	let orbs = Array.from({ length: 5 }, (_, idx) => `<i class="vn-orb ${idx < e.actions ? "on" : "off"}"></i>`).join("");
	return `<header class="topbar vn-hud-top" aria-label="Thanh trạng thái nhân vật"><div class="vn-hud-left">${K(V(e.appearance, "avatar") + `<span class="vn-id-copy"><span class="vn-id-top"><small class="life-number">KIẾP ${q.legacy.lives}</small><strong class="character-name">${G(e.name)}</strong></span><small class="character-status">${G(R(e))} · ${Js(e)}</small></span>`, "profile", "identity vn-crest")}<div class="vn-date-pill"><b>${n.label}</b><span>N${Math.floor(e.months / 12) + 1} · T${e.months % 12 + 1}</span></div>${K("Nhật ký", "journal", "vn-icon-pill vn-journal-open", 'aria-label="Mở nhật ký toàn kiếp"')}</div><div class="vn-hud-right"><span class="vn-pill vn-stamina" aria-label="${e.actions} trên 5 thể lực"><span class="vn-orbs">${orbs}</span><b>${e.actions}/5</b></span><span class="vn-pill vn-silver" aria-label="${e.silver} bạc">${IC("coin")} <b>${e.silver}</b></span><span class="vn-pill vn-envy ${e.envy >= 50 ? "high" : ""}">Đố kỵ <b>${e.envy}</b></span><button type="button" class="vn-icon-pill camtu-theme-btn" data-camtu-theme-toggle aria-label="Đổi chủ đề Ngọc Lụa / Dạ Yến">☀ Ngọc Lụa</button><div class="header-buttons vn-icon-group">${K(IC("hourglass") + `<span class="point-count">${q.legacy.points}</span>`, "legacy", "vn-icon-btn point-link", `aria-label="Sổ luân hồi · ${q.legacy.points} điểm"`)}${K(IC("settings") + (zC.unread() ? Zv : ""), "settings", "vn-icon-btn update-anchor", `aria-label="Menu tài khoản và cài đặt${zC.unread() ? " · Có cập nhật mới" : ""}"`)}${K("<span aria-hidden=\"true\">♫</span>", "music-toggle", "vn-icon-btn music-toggle", "aria-label=\"Bật hoặc tắt nhạc nền\"")}</div></div></header>`;
}
function Nw() {
	let t = N(q);
	const dock = (act, label, ico) => K(`<span class="vn-dock-ico">${ico}</span><span>${label}</span>`, act, "nav-button vn-dock-btn " + (mw === act ? "active" : ""), `aria-current="${mw === act ? "page" : "false"}"`);
	const iHome = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 11 12 3l9 8M5.5 10v10h13V10M9.5 20v-6h5v6"/></svg>';
	const iMap = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20V6.5Zm6-2.5v13.5m6-11V20"/></svg>';
	const iBag = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 8h14l1.5 12H3.5L5 8Zm3.5 0V6a3.5 3.5 0 0 1 7 0v2"/></svg>';
	const iPpl = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M16.5 6.5a2.6 2.6 0 0 1 0 5.2m1.5 2.3a4.3 4.3 0 0 1 3 4"/></svg>';
	const iShop = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 9h16l-1 11H5L4 9Zm2-5h12l2 5H4l2-5Z"/></svg>';
	const iHub = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3 3V4Zm0 14h14"/></svg>';
	const iCam = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6H8l1.6-2h4.8L16 6h1.5A2.5 2.5 0 0 1 20 8.5v9A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-9Z"/><circle cx="12" cy="12.5" r="3"/></svg>';
	return `<nav class="bottom-nav vn-dock" aria-label="Điều hướng Ngọc Điện">${dock("home", "Chính Điện", iHome)}${dock("map", "Cấm Thành", iMap)}${dock("bag", "Tủ Y Phục", iBag)}${dock("people", "Quan Hệ", iPpl)}${t ? "" : K(`<span class="vn-dock-ico">${iShop}</span><span>Kỳ Trân</span>`, "shop", "vn-dock-btn")}<span class="vn-dock-sep"></span><button type="button" class="vn-dock-btn vn-exp-btn" data-camtu-exp="hub"><span class="vn-dock-ico">${iHub}</span><span>Đại Điển ✦</span></button><button type="button" class="vn-dock-btn vn-photo-dock" data-camtu-photo-open><span class="vn-dock-ico">${iCam}</span><span>Họa Ảnh</span></button></nav>`;
}
function Pw() {
	if (B(q)) {
		if (uu(q) === "inner-court") return K(IC("book") + " Chọn nô bộc đang chờ", "resume", "primary full pending-button");
		let e = lu(q);
		if (e || !q.p.alive) return K(IC("book") + " " + G(e?.title || (q.dowager.decreeRead ? "Kiếp này đã khép · Xem kết cục" : "Xem chiếu cáo")), "resume", "primary full pending-button");
	}
	let e = cr(q) ? "Bí mật dưới hàng liễu" : Xg(q)?.beforeEnding ? "Tỷ muội cầu tình" : q.tea ? "Tiếp tục làm hộp trà" : q.adoptionChoice ? "Ân chỉ nhận con" : Xt(q) ? "Chuyện tỷ muội kim lan" : q.dateScene ? "Tiếp tục buổi hẹn" : q.imperialNight ? "Tiếp tục buổi thị tẩm" : q.lake ? "Tiếp tục du hồ cùng hoàng đế" : q.coronation ? "Tiếp tục đại lễ sắc phong" : q.festival ? "Tiệc mừng xuân · Quảng trường ven hồ" : q.guqin ? "Tiếp tục khúc cổ cầm" : q.caro ? "Tiếp tục ván caro" : q.p.alive ? q.intro ? "Nhận thân phận kiếp này" : q.result?.theme === "imperial" ? "Kết quả thị tẩm" : q.notices.some((e) => e.kind === "pregnancy") ? "Tin mừng trong cung" : q.notices.some((e) => e.kind === "dynasty") ? "Chiếu báo tân triều" : q.notices.some((e) => e.kind === "family") ? "Tin về hoàng tự" : q.notices.length ? "Sự kiện đang chờ" : q.decree ? "Chiếu chỉ sắc phong đã đến" : q.mini ? "Tiếp tục khảo hạch ba vòng" : q.exam ? q.exam.kind === "embroidery" ? "Tiếp tục thêu túi" : "Tiếp tục bài họa" : q.story ? q.story.title : q.result ? "Đọc kết quả vừa xảy ra" : q.event ? yc(q).title : Ra(q) ? "Lễ hội thời trang cung đình" : Db(q) ? {
		fire: "Hỏa hoạn trong cung",
		disfigurement: "Linh miêu trong vườn vắng"
	}[Db(q).kind] || "Có người tìm nàng" : null : "Kiếp này đã khép · Xem kết cục";
	return e ? K(IC("book") + " " + G(e), "resume", "primary full pending-button" + (["imperial", "proposal"].includes(q.story?.kind) || q.result?.theme === "imperial" ? " imperial-pending" : "")) : "";
}
function Fw() {
	if (B(q)) return "";
	let e = Yx(q);
	return e ? `<div class="exam-reminder">${IC("book")}${e.action ? K(G(e.text), "examination", "exam-reminder-button") : `<span>${G(e.text)}</span>`}</div>` : "";
}
function Iw(e) {
	let t = mi.flat().map(([e]) => e);
	return [...e ? Ke : pi, {
		id: "medicine",
		name: "Y quan",
		primary: "health",
		action: "treat"
	}].sort((e, n) => (t.indexOf(e.primary) < 0 ? t.length : t.indexOf(e.primary)) - (t.indexOf(n.primary) < 0 ? t.length : t.indexOf(n.primary)));
}
function Lw() {
	let e = q.p, t = N(q), n = z_(e.months);
	const HINTS = {
		"Lễ nghi": "Dung mạo ++ · Uy danh",
		"Đọc sách": "Trí tuệ ++ · Dung mạo -1",
		"Tài nghệ": "Tài nghệ ++",
		"Đối đáp": "Hoạt ngôn ++",
		"Y quan": "Sức khỏe +22 · -15 bạc",
		"Nhận việc": "Công trạng ++ · Ác -",
		"Lập danh": "Uy danh ++",
		"Dâng công": "Ân điển ++ · Khấu kiến",
		"Tĩnh tâm": "Sức khỏe + · Giảm đố kỵ",
		"Khâu vá": "Kiếm bạc · Thủ công",
		"Cầu phúc": "Thiện + · May mắn"
	};
	const allStats = [...mi[0], ...mi[1]];
	let statCards = allStats.map(([k, lbl]) => `<div class="rail-stat vn-stat-pill" data-stat-key="${k}"><span>${lbl}</span><b>${e.stats[k] === void 0 ? e[k] : Zs(q, k)}</b></div>`).join("");
	let actBtn = (id, label, action = "activity", illus = id, idx = 0) => {
		const hint = HINTS[label] || "1 thể lực";
		return K(`<span class="vn-chibi-wrap"><img src="${NC("assets/chibi/" + illus + ".png")}" alt="" draggable="false"></span><div class="camtu-act-copy"><strong>${label}</strong><span class="camtu-act-hint">${hint}</span></div><span class="camtu-act-key">${idx + 1}</span>`, action, "activity vn-act-btn", `data-id="${id}" title="${label} · ${hint} (Phím ${idx + 1})" aria-label="${label} · 1 thể lực${id === "medicine" ? B(q) ? " · Miễn phí" : " · 15 bạc" : ""}" ${iS(q, id) ? "" : "disabled"}`);
	};
	let recentLogs = [...q.log].slice(-2).reverse().map((l) => `<li>✦ ${G(l.text || "")}</li>`).join("");
	return `<div class="home vn-scene ${t ? "cold-palace" : ""}"><section class="stage ct-hero-stage vn-panoramic-stage"${t ? "" : ` data-season="${n.id}"`}>${B_(e.months, t)}<div class="vn-hero-column"><div class="stage-label ct-hero-badge vn-rank-crest"><span>${t ? "LÃNH CUNG" : "MẶC NGỌC CUNG KÝ"}</span><strong>${t ? "Lãnh cung" : G(R(e))}</strong><small>${t ? "Cửa khóa · Viện hoang" : G(e.palace ? li.find((x) => x.id === e.palace)?.name : e.role === "maid" ? Ys(e).office : "Trường An · Cấm Thành")}</small></div>${he(q) ? `<img class="stage-pet vn-pet" src="${he(q).asset}" alt="Thú cưng ${he(q).name}" width="300" height="300">` : ""}<div class="hero vn-hero-rig">${V(e.appearance)}</div><div class="stage-footer vn-hero-footer">${Pw()}<div class="stage-caption vn-status-bar"><div class="stage-statuses">${G(Jx(q).join(" · "))}</div>${t ? "" : K('<img src="assets/embroidery-icon-v27.webp" alt="" width="18" height="18"><span>Thủ công</span>', "craft-picker", "vn-craft-chip", iS(q) ? "" : "disabled")}${t ? "" : K('<img src="assets/v35/shop-silver.webp" alt="" width="18" height="18"><span>Cửa tiệm</span>', "shop", "vn-craft-chip")}${e.alive && e.role === "consort" && e.rank >= 6 ? K('<img src="assets/inner-court/palace-icon.svg" alt="" width="16" height="16"><span>Nội viện</span>', "inner-shortcut", "vn-craft-chip", t || e.prison ? "disabled" : "") : ""}</div></div></div><aside class="vn-drawer" aria-label="Bảng điều hành Ngọc Điện"><div class="vn-drawer-tabs" role="tablist"><button type="button" class="vn-dtab active" data-vn-tab="train">Tu Luyện</button><button type="button" class="vn-dtab" data-vn-tab="story">Cốt Truyện</button><button type="button" class="vn-dtab" data-vn-tab="log">Biên Niên</button></div><div class="vn-drawer-body"><div class="vn-pane active" data-vn-pane="train"><div class="vn-stats-strip">${statCards}</div><section class="quick-activities vn-actions-block"><div class="quick-heading"><h2>${t ? "Việc trong lãnh cung" : "Việc trong tháng"}</h2><span class="quick-stamina" aria-label="${e.actions} trên 5 thể lực"><b>${e.actions}/5</b> TL</span></div><div class="activity-grid vn-act-grid">${Iw(t).map((x, idx) => actBtn(x.id, x.name, x.action || "activity", x.illustration || x.id, idx)).join("")}</div>${Fw()}</section>${recentLogs ? `<ul class="vn-live-ticker" aria-live="polite">${recentLogs}</ul>` : ""}<div class="vn-goal-slot" data-camtu-preserve="1"></div></div><div class="vn-pane" data-vn-pane="story"><div class="vn-story-slot" data-camtu-preserve="1"></div></div><div class="vn-pane" data-vn-pane="log"><section class="month-journal vn-journal-block"><div class="section-heading"><h2>Biên niên sử</h2><div style="display:flex;gap:6px">${K("Toàn kiếp", "journal", "vn-craft-chip")}${K("↑", "log-up", "journal-scroll", "aria-label=\"Cuộn lên xem sự kiện cũ\"")}</div></div><div class="journal-feed" tabindex="0" role="log" aria-live="polite"><ol>${Rw()}</ol></div></section></div></div><footer class="vn-drawer-foot">${K(`<span class="vn-next-title">Chuyển Sang Tháng Mới</span><span class="vn-next-sub">Tháng ${(e.months + 1) % 12 + 1} ✦</span>`, "month", "month-button vn-next-cta", `aria-label="Qua tháng mới"`)}</footer></aside></section></div>`;
}
function Rw() {
	let e = -1;
	return [...q.log].reverse().map((t) => {
		let n = t.month === e ? "" : `<li class="journal-month">Tháng ${t.month % 12 + 1} · Năm ${Math.floor(t.month / 12) + 1}</li>`;
		return e = t.month, n + `<li class="journal-entry journal-kind-${G(t.kind)}"><span aria-hidden="true">✦</span><p>${G(t.text)}</p></li>`;
	}).join("") || "<li class=\"journal-empty\">Những chuyện trong tháng sẽ được ghi lại tại đây.</li>";
}
function zw() {
	let e = Sg(ei, cw.hairstyle, "hairstyle");
	return cw.hairstyle = e.page, `<p class="tip">Chọn một trong ${ei.length} kiểu tóc. Đổi tóc không tốn bạc và không làm trôi tháng.</p>${Cg(e)}<div class="hairstyle-grid">${e.items.map((e) => `<button class="hairstyle-card ${q.p.appearance.front === e.id ? "selected" : ""}" data-action="hairstyle" data-id="${e.id}" aria-pressed="${q.p.appearance.front === e.id}" ${q.p.alive ? "" : "disabled"}>${V({
		...q.p.appearance,
		front: e.id
	}, "head")}<strong>${e.name}</strong><small>${q.p.appearance.front === e.id ? "Đang dùng" : e.id >= 3 ? "Tóc búi mới" : "Chọn kiểu tóc"}</small></button>`).join("")}</div>${Cg(e)}`;
}
function Bw() {
	let e = q.p.inventory, t = An.filter((t) => t.type === gw && (!_w || e.includes(t.id)) && (vw === "all" || (vw === "otherworldly" ? !!t.pactGiftPet : !t.pactGiftPet && t.rarity === Number(vw)))), n = Sg(t, cw[gw], gw);
	return [
		"robe",
		"hair",
		"pet"
	].includes(gw) && (cw[gw] = n.page), `<section class="content">${Z("", "Túi đồ", `${e.filter((e) => M(e)?.type === "robe").length}/${An.filter((e) => e.type === "robe").length} y phục · ${e.filter((e) => M(e)?.type === "hair").length}/${An.filter((e) => e.type === "hair").length} trang sức tóc`)}<div class="tabs">${[
		["robe", "Y phục"],
		["hair", "Trang sức tóc"],
		["hairstyle", "Kiểu tóc"],
		["supplies", "Đồ vật khác"],
		["pet", `Thú cưng (${e.filter((e) => e.startsWith("pet-")).length}/${pe.length})`],
		["pouch", `Thủ công (${q.p.pouches.length + q.p.teaBoxes.length})`],
		["chest", `Rương (${q.p.chests.length})`]
	].map(([e, t]) => K(t, "bag-type", e === gw ? "selected" : "", `data-id="${e}"`)).join("")}</div>${gw === "supplies" ? NT() + ih(q) + Ng(q) : gw === "pouch" ? mT() : gw === "hairstyle" ? zw() : gw === "chest" ? Vw() : `<div class="row-between filter"><label><input type="checkbox" id="owned" ${_w ? "checked" : ""}> Chỉ hiện đồ đã có</label><small>${t.length} món</small></div><label class="rarity-filter">Phẩm chất <select id="rarity-filter" aria-label="Lọc phẩm chất"><option value="all">Tất cả</option>${["robe", "hair"].includes(gw) ? `<option value="otherworldly" ${vw === "otherworldly" ? "selected" : ""}>Dị giới</option>` : ""}${Un.map((e, t) => `<option value="${t}" ${vw === String(t) ? "selected" : ""}>${e}</option>`).join("")}</select></label>${N(q) ? "<p class=\"tip cold-note\">Trong lãnh cung chỉ mặc áo vải giản dị, không đeo trang sức. Trang phục cũ được cất giữ đến khi phục chức.</p>" : q.p.role === "maid" && !q.p.outside ? "<p class=\"tip\">Cung nữ mặc đúng bộ được cấp theo chức vị.</p>" : ""}${Cg(n)}<div class="inventory-grid">${n.items.map((t) => `<button class="item-card ${t.type === "robe" || t.type === "hair" || t.type === "pet" ? "wardrobe-card" : ""} rarity-${t.rarity} ${e.includes(t.id) ? "" : "locked"}" data-action="item" data-id="${t.id}">${t.type === "robe" || t.type === "hair" || t.type === "pet" ? "<span class=\"wardrobe-corners\" aria-hidden=\"true\"><i></i><i></i><i></i></span>" : ""}<div class="item-visual">${Im(t, "", { showDetails: !0 })}${t.type === "pet" ? `<span class="luxury-score" aria-label="Xa xỉ ${t.luxury} trên 100"><small>Xa xỉ</small><b>${t.luxury}</b><small>/100</small></span>` : ""}<span class="item-badge ${t.pactGiftPet ? "otherworldly-quality" : ""}">${q.p.pet === t.id ? "Đang đi cùng" : q.p.appearance.robe === t.id || q.p.appearance.ornament === t.id ? "Đang mặc" : e.includes(t.id) ? t.qualityLabel || Un[t.rarity] : "Chưa có"}</span></div><strong class="${t.rarity === 4 ? "mythic-name" : ""}">${t.name}</strong><span class="item-bonuses">${t.type === "pet" ? Object.entries(t.bonuses).map(([e, t]) => kw(e) + " +" + t).join(" · ") : `Dung mạo +${t.beauty} · Tài nghệ +${t.art}`}</span><small>${t.id === q.p.entryWardrobe?.robe ? "Hồi môn" : t.source}</small>${oT(t.id)}</button>`).join("") || "<div class=\"empty\">Chưa có món nào. Thành tựu và ban thưởng sẽ mở thêm những món mới.</div>"}</div>${Cg(n)}`}<p class="footnote">Y phục, trang sức, thú cưng, bạc, rương và vật phẩm chỉ thuộc kiếp hiện tại; không mang sang kiếp sau.</p></section>`;
}
function Vw() {
	return `<div class="chest-list">${q.p.chests.map((e) => `<article class="chest-card ${e.tier}">${Eg(e.tier)}<div><h3>${Hw(e.tier)}</h3><p>${G(e.reason)}</p><small>Y phục, trang sức · ${Math.round(Wc[e.tier] * 100)}% thú cưng · ${(Re[e.tier] * 100).toLocaleString("vi-VN", { maximumFractionDigits: 1 })}% Dịch Dung đan</small></div>${K("Mở rương", "open-chest", "primary", `data-id="${e.id}"`)}</article>`).join("") || `<div class="empty">${Eg()}<h3>Chiếc hòm còn trống</h3><p>Rương xuất hiện khi được ban thưởng trong biến cố hoặc hiếm khi nhặt được lúc du ngoạn.</p></div>`}</div>`;
}
var Hw = (e) => ({
	wood: "Rương gỗ",
	silk: "Rương gấm",
	jade: "Rương ngọc"
})[e];
function Uw() {
	let e = hw === "children", t = e ? q.p.children : B(q) ? Du(q, hw) : la(q, hw);
	return `<section class="content relationships">${Z(e ? "CÀNH NGỌC · LÁ VÀNG" : "DUYÊN KHỞI GIỮA CỬA SON", "Nhân duyên", e ? "Những mầm non lớn lên qua từng tháng" : "Những người đã trò chuyện, xếp theo chức vị")}${N(q) ? "<p class=\"tip cold-note\">Cửa lãnh cung đã khóa. Không thể trò chuyện hay tặng quà; chỉ có thể mời y quan ở mục Cuộc đời.</p>" : ""}${e ? "" : Qw()}<div class="people-tabs" role="tablist" aria-label="Nhân duyên và con cái">${[
		["male", "Nam"],
		["female", "Nữ"],
		["children", "Con cái"]
	].map(([e, t]) => K(`${t}<span>${e === "children" ? q.p.children.length : (B(q) ? Du(q, e) : la(q, e)).length}</span>`, "people-tab", hw === e ? "selected" : "", `data-id="${e}" id="tab-${e}" role="tab" aria-selected="${hw === e}" aria-controls="people-panel" tabindex="${hw === e ? "0" : "-1"}"`)).join("")}</div>${B(q) ? "" : hw === "male" ? "<p class=\"male-affinity-note\">Thiện cảm 50 sẽ kích hoạt sự kiện ngẫu nhiên</p>" : hw === "female" ? `<p class="tip">Từ 50: Bạn hữu · Từ 80: Có thể được mời kết nghĩa.<br>Tỷ muội kết nghĩa: ${Ut(q).length}/2. NPC nữ nhận hộp trà tự ủ.</p>` : ""}<div class="people-list ${e ? "children-list" : ""}" id="people-panel" role="tabpanel" aria-labelledby="tab-${hw}">${e ? Yw() : t.map(eT).join("") || `<div class="empty"><h3>Chưa gặp người hữu duyên</h3><p>Ghé Hoàng cung để tìm những cuộc gặp mới.</p>${K("Đến Hoàng cung", "map", "primary full")}</div>`}</div></section>`;
}
function Ww(e) {
	return `<span class="child-name aptitude-${vi(e).id}">${G(e.name)}</span>`;
}
function Gw(e) {
	let t = vi(e);
	return `<span class="child-aptitude aptitude-${t.id}">Tư chất · ${t.name}</span>`;
}
function Kw(e, t) {
	return t ? G(e).split(G(t.name)).join(Ww(t)) : G(e);
}
function qw(e, t = "child-portrait-large") {
	return Wm(e, dd(q, e), t) || `<img class="${t}" src="${pd(q, e)}" alt="${G(e.name)}" width="320" height="320" loading="lazy">`;
}
function Jw(e) {
	return `<button class="child-card ${e.title === "Thái tử" ? "crown-child" : ""}" data-action="child-profile" data-id="${G(e.id)}" aria-label="Hồ sơ ${G(e.name)}">${qw(e, "child-card-portrait")}<span class="child-info"><span class="child-title">${G(_l(e))}</span><strong>${Ww(e)}</strong>${Gw(e)}${e.adoption ? `<span class="child-adopted">${e.adoption.kind === "godchild" ? "Con đỡ đầu" : "Con nuôi"} · Hoàng đế ban</span>` : ""}<span>${fd(q, e)} · ${od[dd(q, e)][1]}</span><small>${G(B(q) ? e.exiled ? "Đã bị lưu đày" : e.spouse ? "Hôn phối: " + e.spouse : e.title === "Hoàng đế" ? "Đang trị vì" : e.title === "Phế đế" ? "Đã bị phế truất" : md(q, e) : md(q, e))}</small><span class="child-open">Xem hồ sơ ›</span></span></button>`;
}
function Yw() {
	return B(q) ? `${q.p.pregnancy ? `<div class="family-pregnancy"><div><strong>Đang mang thai · Tháng ${Math.min(9, q.p.months - q.p.pregnancy.since + 1)}/9</strong><span>Dự sinh sau ${Math.max(0, q.p.pregnancy.due - q.p.months)} tháng.</span></div></div>` : ""}<p class="children-crown-note">Khi con tròn 18 tuổi, người có thể ban hôn hoặc để con tự chọn hôn phối.</p>${q.p.children.map(Jw).join("")}` : `${q.p.infertile ? "<p class=\"tip\">Sau biến cố khó sinh, nàng không còn khả năng mang thai trong kiếp này.</p>" : ""}${q.p.pregnancy ? `<div class="family-pregnancy">${IC("health")}<div><strong>Đang mang thai · Tháng ${Math.min(9, q.p.months - q.p.pregnancy.since + 1)}/9</strong><span>Dự sinh sau ${Math.max(0, q.p.pregnancy.due - q.p.months)} tháng. Điểm đố kỵ cao có thể bị hãm hại, ảnh hưởng quá trình mang thai</span></div></div>` : ""}${q.p.children.map(Jw).join("") || `<div class="empty family-empty">${IC("health")}<h3>Cành ngọc chưa đơm hoa</h3><p>${q.p.pregnancy ? "Nàng đang chờ ngày hoàng tự chào đời." : "Khi có con, hồ sơ và những dấu mốc trưởng thành sẽ được lưu ở đây."}</p></div>`}`;
}
function Xw() {
	let e = q.p.children.find((e) => e.id === bw);
	if (!e) return "";
	let t = dd(q, e);
	return `<div class="child-profile">${qw(e)}<span class="eyebrow">${G(_l(e))}</span><h2>${Ww(e)}</h2>${Gw(e)}<p>${fd(q, e)}</p><div class="child-stages" aria-label="Bốn giai đoạn trưởng thành">${od.map(([, e], n) => `<span class="${n === t ? "current" : n < t ? "passed" : ""}">${e}</span>`).join("")}</div><p class="tip">${G(B(q) ? e.exiled ? "Đã bị lưu đày" : e.spouse ? "Hôn phối: " + e.spouse : e.title === "Hoàng đế" ? "Đang trị vì" : e.title === "Phế đế" ? "Đã bị phế truất" : md(q, e) : md(q, e))}</p><p class="footnote">${e.royal === !1 ? "Phụ thân" : "Phụ hoàng"}: ${G(e.father)}<br>${e.adoption ? `${e.adoption.kind === "godchild" ? "Mẫu thân đỡ đầu" : "Dưỡng mẫu"}: ${G(q.p.name)}<br>Mẹ ruột: ${G(e.adoption.mother.title + " " + e.adoption.mother.name)}` : `Mẫu thân: ${G(q.p.name)}`}</p>${B(q) && e.spouseInfo ? K("Xem hôn phối", "dowager-spouse", "subtle full", `data-id="${e.id}"`) : ""}<ol class="child-timeline"><li><b>Chào đời</b><span>${e.month < 0 ? "Trước khi nàng nhập cung" : `Tháng ${e.month % 12 + 1} · Năm ${Math.floor(e.month / 12) + 1}`}</span></li>${e.milestones.map((t) => `<li><b>${G(t.title)}</b><span>${Math.floor((t.month - e.month) / 12)} tuổi</span></li>`).join("")}</ol></div>`;
}
function Zw() {
	return `<section class="content legacy-content">${Z("HOA TÀN RỒI LẠI NỞ", "Sổ luân hồi", `${q.legacy.lives} kiếp · ${Object.keys(q.legacy.achievements).length}/${Ot.length} thành tựu · ${Object.keys(q.legacy.endings).length}/${ly.length} kết cục`)}<div class="reincarnation-balance">${IC("rebirth")} <b>${q.legacy.points}</b> điểm luân hồi</div>${q.p.alive ? K("Cưỡng ép luân hồi", "force", "force-rebirth full", q.intro ? "disabled" : "") : K("Luân hồi · Bắt đầu một kiếp mới", "reborn", "primary full")}<div class="tabs">${[
		["achievements", "Thành tựu"],
		["endings", "Kết cục"],
		["history", "Tiền kiếp"]
	].map(([e, t]) => K(t, "legacy-type", yw === e ? "selected" : "", `data-id="${e}"`)).join("")}</div>${yw === "achievements" ? `<div class="record-list">${Ot.map(([e, t, n]) => `<article class="record ${q.legacy.achievements[e] ? "earned" : ""}">${IC(q.legacy.achievements[e] ? "star" : "moon")}<div><h3>${t}</h3><p>${n}</p><small>${q.legacy.achievements[e] ? "Đạt ở kiếp " + q.legacy.achievements[e].life : "Chưa đạt"}${" · +1 điểm luân hồi" + (Wn[e] ? " · " + M(Wn[e]).name : "")}</small></div></article>`).join("")}</div>` : yw === "endings" ? `<div class="record-list">${ly.map(([e, t, n]) => `<article class="record ${q.legacy.endings[e] ? "earned" : ""}">${IC("book")}<div><h3>${t}</h3><p>${n}</p><small>${q.legacy.endings[e] ? "Đã ghi nhận " + q.legacy.endings[e] + " lần" : "Chưa mở kết cục"}</small></div></article>`).join("")}</div>` : `<div class="record-list">${q.legacy.histories.map((e) => `<article class="history-card"><div class="npc-avatar">${V(e.appearance, "head")}</div><div><small>KIẾP ${e.life} · ${Js({ ageMonths: e.age })}</small><h3>${G(e.name)}</h3><p>${e.rank}</p><div class="effects">${e.endings.map((e) => `<span>${dy(e)}</span>`).join("")}</div></div></article>`).join("") || "<div class=\"empty\">Nàng đang sống kiếp đầu tiên. Câu chuyện vẫn chưa khép lại.</div>"}</div><p class="footnote">Giữ chi tiết 60 tiền kiếp gần nhất; thành tựu, kết cục và tổng số kiếp luôn được tích lũy.</p>`}</section>`;
}
function Qw() {
	return `<div class="stamina"><span>THỂ LỰC</span><div aria-label="${q.p.actions} trên 5 thể lực">${Array.from({ length: 5 }, (e, t) => `<i class="${t < q.p.actions ? "filled" : ""}">✦</i>`).join("")}</div><b>${q.p.actions}/5</b></div>`;
}
function $w(e) {
	return e.pactPet ? Um(e) : B(q) ? ww.portrait(e) : e.talked ? e.gender === "male" ? `<img src="${da(e)}" alt="Chân dung ${G(e.name)}" loading="lazy">` : V(e.appearance, "head", "npc-floral-portrait") : `<div class="unrevealed">${IC("people")}<small>Chưa trò chuyện</small></div>`;
}
function eT(e) {
	return e.pactPet ? `<article class="npc-card male-card pact-npc"><div class="npc-avatar">${rb(Um(e))}</div><div class="npc-details"><small class="npc-rank">Khế ước</small><h3>${G(Hm(e))}</h3><span class="consort-relation">Khế ước bí mật</span><span class="bond">Thiện cảm <b>${e.bond}</b></span><div class="npc-actions">${K("Trò chuyện", "interact", "subtle", `data-id="${e.id}" data-kind="chat" ${!iS(q) || q.p.visited.includes(e.id + ":chat") ? "disabled" : ""}`)}${K("Tặng quà", "gift-picker", "subtle", `data-id="${e.id}" ${!iS(q) || q.p.visited.includes(e.id + ":gift") ? "disabled" : ""}`)}</div></div></article>` : B(q) ? `<article class="npc-card ${e.gender === "male" ? "male-card" : ""}"><div class="npc-avatar">${rb($w(e))}</div><div class="npc-details"><small class="npc-rank">${G(e.role)}</small><h3>${G(e.name)}</h3>${_f(e) ? `<span class="consort-relation">${_f(e)}</span>` : ""}<span class="npc-temper">${e.age} tuổi · ${G(e.temper || e.personality || (e.gender === "male" ? "Trầm tĩnh" : "Cung nhân"))}</span><span class="bond">Thiện cảm <b>${e.bond > 0 ? "+" : ""}${e.bond}</b></span><div class="npc-actions">${K("Trò chuyện", "interact", "subtle", `data-id="${e.id}" data-kind="chat" ${!iS(q) || q.p.visited.includes(e.id + ":chat") ? "disabled" : ""}`)}${K("Ban tặng", "dowager-bestow", "subtle", `data-id="${e.id}" ${!iS(q) || q.p.visited.includes(e.id + ":gift") ? "disabled" : ""}`)}</div>${K("Xem hồ sơ", "dowager-person", "dowager-profile-link", `data-id="${e.id}"`)}</div></article>` : `<article class="npc-card ${e.gender === "male" ? "male-card" : ""}"><div class="npc-avatar">${rb($w(e))}</div><div class="npc-details"><small class="npc-rank">${G(e.role)}</small><h3>${G(e.name)}</h3><span class="npc-temper">${e.age} tuổi · ${G(e.temper || "Cung nhân")}</span>${e.gender === "female" ? `<span class="female-relation" data-relation="${Gt(q, e)}">${Gt(q, e)}</span>` : ""}<span class="bond">Thiện cảm <b>${e.bond > 0 ? "+" : ""}${e.bond}</b></span><div class="npc-actions">${K(e.talked ? "Trò chuyện" : "Làm quen", "interact", "subtle", `data-id="${e.id}" data-kind="chat" ${!iS(q) || q.p.visited.includes(e.id + ":chat") ? "disabled" : ""}`)}${K("Tặng quà", "gift-picker", "subtle", `data-id="${e.id}" ${!e.talked || !iS(q) || q.p.visited.includes(e.id + ":gift") ? "disabled" : ""}`)}</div></div></article>`;
}
function tT() {
	let e = YC.info();
	if (e.loadError) {
		Y = null, nb(PC("#app"), `<section class="content save-recovery"><h1>Tiến trình đang được bảo vệ</h1><p class="tip" role="alert">${G(e.loadError)}</p>${K("Thử tải lại", "save-retry", "primary full")}${Hy({
			...e,
			user: null
		}, HC)}</section>`), Q();
		return;
	}
	let t = PC(".scroll-area")?.scrollTop || 0, n = PC(".journal-feed"), r = n?.scrollTop, i = !n || n.scrollHeight - n.clientHeight - n.scrollTop < 20, a = n?.querySelectorAll(".journal-entry").length;
	nb(PC("#app"), Qm(q, Mw() + `<div class="scroll-area vn-viewport">${mw === "home" ? Lw() : mw === "map" ? fT() : mw === "bag" ? Bw() : mw === "people" ? Uw() : Zw()}</div>` + Nw())), PC(".scroll-area").scrollTop = t, ob(PC("#app")), HT();
	let o = PC(".journal-feed");
	o && (o.scrollTop = i || a !== q.log.length ? o.scrollHeight : r || 0), Q();
}
function nT(e = !1) {
	let t = PC(".scroll-area"), n = t.scrollTop;
	nb(t, Bw()), t.scrollTop = e ? 0 : n;
	window.dispatchEvent(new CustomEvent("camtu:render", { detail: { state: q, modal: Y, screen: mw } }));
}
function rT() {
	for (let e of [
		"robe",
		"hair",
		"pet"
	]) cw[e] = 0;
}
function iT(e) {
	if (YC.info().loadError) {
		Y = null, tT();
		return;
	}
	Y = e, Q();
}
function aT(e = !0, t = !0) {
	if (YC.info().loadError) return;
	if (B(q)) {
		ww.reset();
		let t = uu(q);
		!t && pp(q) && (Ow(), t = "dark-pact"), pw && !t && (pw = !1, J.screen = "staff", t = "inner-court"), e ? iT(t) : Y = t;
		return;
	}
	Ia(q), q.p.alive && !q.intro && (gh(q), _h(q)), !q.result?.innerCourtTarget && ur(q) && Ow(), Qo(q) && Ow();
	let n = q.favoredRoute?.scene ? "favored-route" : q.result?.innerCourtTarget ? "result" : q.imperialSecret?.scene ? "imperial-secret" : ["lake-ambush", "inner-fire"].includes(q.result?.theme) ? "result" : Xg(q)?.beforeEnding ? "female-notice" : q.dateScene ? "date-scene" : q.entryStory ? "entry-story" : q.intro ? t ? "intro" : null : q.notices.some((e) => e.kind === "dowry") ? "dowry" : q.imperialNight ? "imperial-night" : q.lake ? "lake" : q.wishingPool ? "wishing-pool" : q.coronation ? "coronation" : q.festival ? "festival" : q.guqin ? "guqin" : q.caro ? "caro" : q.tea ? "tea" : q.notices.some((e) => e.kind === "rank-decree") ? "rank-decree" : q.notices.some((e) => e.kind === "npc-rank-decree") ? "npc-rank-decree" : q.result?.theme === "imperial" || q.result && q.notices.some((e) => e.kind === "sisterhood") ? "result" : Xg(q) ? "female-notice" : q.notices.some((e) => !["adoption-decree", "dowry"].includes(e.kind)) ? "rewards" : q.notices.some((e) => e.kind === "adoption-decree") ? "adoption-decree" : q.p.alive ? q.decree ? "decree" : q.mini ? "memory" : q.exam ? "exam" : q.story ? "court-story" : q.result ? "result" : q.event ? "event" : q.adoptionChoice ? "adoption-choice" : Ra(q) ? "fashion" : Db(q) ? "side-event" : Xt(q) ? "sister-event" : null : "death";
	n === "event" && uC(q) && (Ow(), n = q.result ? "result" : null), pw && !vh(q) && (pw = !1), pw && !n && (pw = !1, J.servant && !q.p.innerCourt?.staff.some((e) => e.id === J.servant) && (J.screen = "staff"), n = "inner-court"), !n && xC(q) && (Ow(), q.notices.length && (n = "rewards")), !n && pp(q) && (Ow(), n = "dark-pact"), e ? iT(n) : Y = n;
}
function oT(e) {
	let t = Yf(q, e);
	return t.length ? `<small class="gift-giver">Người tặng: ${t.map(G).join(", ")}</small>` : "";
}
function sT(e) {
	let t = e.item && M(e.item);
	if (mw = "bag", _w = !0, vw = "all", gw = t?.type || "supplies", t) {
		let e = An.filter((e) => e.type === gw && q.p.inventory.includes(e.id));
		cw[gw] = Math.floor(Math.max(0, e.findIndex((e) => e.id === t.id)) / Sg(e, 0, gw).size), bw = t.id, Y = "item";
	} else Y = null;
	ww.reset(), Ow(), tT(), e.souvenir && document.querySelector(".consort-souvenirs")?.scrollIntoView({ block: "start" });
}
function cT(e) {
	if (e.pactGiftPet) return e.source + ".";
	if (e.id === q.p.entryWardrobe?.robe) return "Hồi môn";
	if (e.type === "pet") return (e.fantasyGroup ? "Quà năm mới hoặc thị quân huyền giới cùng nhóm khi đã lên Thái hậu. " : "Thú cưng hiếm trong rương báu. ") + ge(e);
	if (e.rankGrant !== void 0) return "Ban ngẫu nhiên khi lên " + St[e.rankGrant].name + " hoặc nhận từ rương.";
	if (Vn(e) >= 0) return "Ban ngẫu nhiên 1 trong 4 bộ khi " + (Vn(e) === 0 ? "nhập cung với thân phận cung nữ" : "lên " + Ct[Vn(e)]) + ".";
	if (e.type === "robe" && e.index < 13) return "Được ban khi được phong " + St[xt(e.index - 4)].name + ".";
	let t = Object.entries(Wn).find(([, t]) => t === e.id);
	return t ? "Thành tựu: " + Ot.find((e) => e[0] === t[0])[1] + "." : e.unlock === "rank" ? "Ban theo sắc phong " + St[xt(e.index - 8)].name + (e.index < 11 ? " hoặc thăng cấp cung nữ." : ".") : "Nhận trong rương " + (e.rarity === 3 ? "ngọc" : e.rarity === 2 ? "gấm hoặc ngọc" : "gỗ, gấm hoặc ngọc") + " từ ban thưởng hiếm hoặc du ngoạn.";
}
function lT(e) {
	if (!e) return "";
	let t = e.metrics;
	return `<div class="score-detail"><strong>${e.total}<small>/100</small></strong><div><p>Giống mẫu <b>${e.similarity}%</b> × ${e.algorithm === 3 ? "80" : e.algorithm === 2 ? "95" : "85"}%</p><p>Điểm hỗ trợ khi chấm: Tài nghệ ${e.artBonus} · Trí tuệ ${e.intBonus}</p></div>${t ? `<div class="painting-metrics"><span>Khớp hình <b>${t.precision}%</b></span><span>Độ hoàn thiện <b>${t.recall}%</b></span><span>Bố cục <b>${t.layout}%</b></span></div>` : ""}</div>`;
}
function uT(e) {
	return Number.isFinite(e.bondGain) ? `<div class="affinity-receipt ${e.bondGain < 0 ? "affinity-loss" : ""}"><span>Thiện cảm ${e.bondGain < 0 ? "giảm" : e.bondGain > 0 ? "tăng" : "không đổi"}</span><strong>${e.bondGain > 0 ? "+" : ""}${e.bondGain}</strong><small>${e.bondBefore} → ${e.bondAfter}${Math.abs(e.bondAfter) === 100 ? " · Đã chạm giới hạn" : ""}</small></div>` : "";
}
function dT() {
	if (Y === "dowager") return ww.content();
	if (Y === "inner-court") return eg(q, J, {
		title: Z,
		button: K,
		esc: G,
		character: V,
		npcAvatar: $w,
		npcRelation: (e) => e.gender === "female" ? Gt(q, e) : e.id === q.p.husband ? "Phu quân" : e.id === "emperor" ? "Hoàng đế" : e.bond >= 50 ? "Tri kỷ" : "Người quen"
	});
	let e = _T();
	if (e !== null) return e;
	let t = q.p;
	if (Y === "craft-picker") return `${Z("", "Thủ công", "Bạn muốn làm món quà nào?")}<div class="craft-choices">${K("<strong>Thêu túi hương</strong><small>Dành tặng NPC nam · 1 thể lực</small>", "embroider", "choice primary full")}${K("<strong>Làm hộp trà</strong><small>Dành tặng NPC nữ · 1 thể lực</small>", "tea-begin", "choice primary full")}${K("Bỏ qua", "close", "subtle full")}</div>`;
	if (Y === "wishing-pool") return bg(q, {
		itemArt: Im,
		page: uw
	});
	if (Y === "tea") return I_(q);
	if (Y === "sister-event") return r_(q, V);
	if (Y === "adoption-choice") return i_(q, V);
	if (Y === "date-scene") return nv(q, V);
	if (Y === "entry-story") return uv(q);
	if (Y === "dowry") return pv(q, {
		itemArt: Im,
		chestArt: Eg,
		chestName: Hw,
		button: K
	});
	if (Y === "adoption-decree") return hv(q, {
		icon: IC,
		button: K
	});
	if (Y === "imperial-night") return Cp(q, {
		character: V,
		itemArt: Im
	});
	if (Y === "lake") return sy(q, {
		character: V,
		itemArt: Im
	});
	if (Y === "side-event") return LT();
	if (Y === "event") {
		let e = yc(q);
		return e ? `${Z((e.group === "cold" ? "LÃNH CUNG · " : "BIẾN CỐ · ") + Js(t), e.title)}<p class="story">${G(xc(q))}</p><div class="choices">${e.choices.map((e, n) => {
			let r = e.cost ?? e.success?.cost ?? 0, i = [e.stat ? kw(e.stat) + " · Thuận lợi " + lc(q, e) + "%" : "", r ? r + " bạc" : ""].filter(Boolean).join(" · ");
			return K(`<strong>${e.label}</strong>${i ? `<small>${i}</small>` : ""}`, "choose", "choice", `data-index="${n}" ${t.silver < r ? "disabled" : ""}`);
		}).join("")}</div>${e.group === "white-moon" || e.group === "empress" && !e.choices.some((e) => e.stat) ? "" : "<p class=\"footnote\">Cùng một lựa chọn có thể dẫn đến kết quả khác nhau ở mỗi lần gặp. Chỉ số tốt giúp tăng cơ hội thuận lợi.</p>"}` : "";
	}
	if (Y === "result" && q.result?.shop) {
		let e = q.result.shop, n = e.item ? M(e.item) : null;
		return `${Z("KỲ TRÂN CÁC", q.result.title)}${e.id === Le.id ? `<div class="elixir-portrait">${V(t.appearance, "avatar")}</div>` : `<img class="shop-receipt-art" src="${n?.asset || Ve.find((t) => t.id === e.id).asset}" alt="${n?.name || ""}">`}<p class="story center">${G(q.result.text)}</p>${K("Tiếp tục", "ack", "primary full")}`;
	}
	if (Y === "result") {
		let e = q.result;
		if (!e) return "";
		if (e.petSacrifice) {
			let t = M(e.petSacrifice);
			return `<article class="pet-rescue-result">${Z("", G(e.title))}${t?.type === "pet" ? `<figure class="pet-rescue-avatar"><img src="${t.asset}" alt="${G(t.name)}"></figure>` : ""}<p class="story">${G(e.text)}</p></article>${K("Tiếp tục", "ack", "primary full")}`;
		}
		if (e.innerCourtTarget) {
			let t = q.npcs.find((t) => t.id === e.innerCourtTarget);
			return Z("", G(e.title)) + `<div class="inner-order-result">${$h(t, {
				esc: G,
				npcAvatar: $w,
				npcRelation: (e) => e.gender === "female" ? Gt(q, e) : e.id === "emperor" ? "Hoàng đế" : e.bond >= 50 ? "Tri kỷ" : "Người quen"
			})}<p class="story">${G(e.text)}</p></div>` + jw(e.effects) + K("Tiếp tục", "ack", "primary full");
		}
		if (e.theme === "lake-ambush") {
			let t = q.npcs.find((t) => t.id === e.emperor);
			return `${Z("NGỰ HỒ · BIẾN CỐ", G(e.title))}<div class="conversation-portrait">${$w(t)}</div><div class="conversation-speaker"><strong>${G(t.name)}</strong><span>Hoàng đế</span></div><p class="story">${G(e.text)}</p>${uT(e)}${jw(e.effects)}${K("Tiếp tục", "ack", "primary full")}`;
		}
		if (e.disfigurement) return `${Z("", G(e.title))}<div class="injury-portrait">${V(t.appearance, "portrait")}</div><p class="story">${G(e.text)}</p><p class="injury-lock">Dung mạo 0 · Không thể tăng</p>${K("Tiếp tục", "ack", "primary full")}`;
		if (e.imperial) {
			let t = q.npcs.find((t) => t.id === e.imperial.emperor);
			return `${Z("THỊ TẨM · KẾT QUẢ", G(e.title))}<div class="imperial-emperor">${$w(t)}<span>${G(t.role)}<br><strong>${G(t.name)}</strong></span></div><p class="story">${G(e.imperial.summary.replaceAll("triệu kiến", "thị tẩm"))}</p>${uT(e)}${jw(e.effects)}<ul class="imperial-details">${e.imperial.details.map((e) => `<li>${G(e)}</li>`).join("")}</ul>${K("Tiếp tục", "ack", "primary full")}`;
		}
		if (e.npc) {
			let t = q.npcs.find((t) => t.id === e.npc);
			return `${Z("NHÂN DUYÊN", e.title)}<div class="conversation-portrait">${$w(t)}</div><div class="conversation-speaker"><strong>${G(t.name)}</strong><span>${G(t.role)}</span></div><div class="dialogue-bubble"><p>${G(t.gender === "female" ? Vt(q, t, e.dialogue || e.text) : e.dialogue || e.text)}</p></div>${e.giftRefused ? "<p class=\"gift-caption\">Hộp trà đã trả về túi đồ · Thiện cảm không đổi</p>" : ""}${e.giftDelegated ? "<p class=\"gift-caption\">Hộp trà đã được ban cho hạ nhân · Thiện cảm không đổi</p>" : ""}${e.gift ? `<p class="gift-caption">Đã tặng ${G(e.gift.name)} · ${ui[e.gift.quality]}</p>` : ""}${uT(e)}${jw(e.effects)}${K("Tiếp tục", "ack", "primary full")}`;
		}
		return `${e.npc ? `<div class="dialogue-portrait">${$w(q.npcs.find((t) => t.id === e.npc))}</div>` : ""}${IC(e.success ? "star" : "moon", "result-icon")}${Z(e.success ? "MỘT TRANG ĐỜI MỚI" : "GIỮ LẤY BÌNH TÂM", e.title)}<p class="story">${G(e.text)}</p>${jw(e.effects)}${lT(e.painting)}${K(e.nextExam ? "Bước vào kỳ thi" : "Tiếp tục", "ack", "primary full")}`;
	}
	if (Y === "profile") return `${Z("HỒ SƠ NHÂN VẬT", G(t.name), Js(t) + " · " + R(t))}<div class="profile-overview"><figure class="profile-portrait">${V(t.appearance, "waist")}</figure><div class="profile-data">${Aw()}<div class="profile-metrics">${[
		["Sức khỏe", t.health],
		["Công trạng", t.merit],
		["Uy danh", t.reputation],
		["Ân điển", t.favor],
		["Đố kỵ", t.envy],
		["Thể lực", t.actions + "/5"],
		["Bổng lộc", Xs(t) + " bạc/tháng"]
	].map(([e, t]) => `<span>${e}<b>${t}</b></span>`).join("")}</div></div></div><h3>Gia thế</h3><p class="story">${t.family.father} · ${t.family.fatherJob} ${t.family.fatherGrade || ""}<br>${t.family.mother} · ${t.family.motherStatus}</p><h3>Con đường trong cung</h3><p class="story small">${t.role === "maid" ? Ct.join(" → ") : St.map((e) => e.name).join(" → ")}</p><p class="tip">Hai năm một kỳ đại khảo. Tích công trạng, uy danh và luyện chỉ số để vượt khảo hạch. Cung nữ có cơ hội chuyển sang tuyển tú qua biến cố sau hai năm.</p>${t.lastMaidExam ? `<p class="tip">Khảo hạch gần nhất: <b>${t.lastMaidExam.score}/100 · ${t.lastMaidExam.passed ? "Đậu" : "Trượt"}</b></p>` : ""}`;
	if (Y === "journal") return `${Z("TỪ NGÀY BƯỚC QUA CỬA SON", "Nhật ký cuộc đời")}<ol class="timeline">${q.log.map((e) => `<li><small>${Js({ ageMonths: e.age })}</small><p>${G(e.text)}</p></li>`).join("")}</ol>`;
	if (Y === "item") {
		let e = M(bw), n = t.inventory.includes(e.id);
		if (e.type === "pet") return hT(e, n);
		let r = N(q), i = yr(t, e);
		return `<div class="fitting-room"><div class="fitting-character">${V(r ? t.appearance : {
			...t.appearance,
			[e.type === "robe" ? "robe" : "ornament"]: e.id
		}, "fitting")}</div><aside class="fitting-info"><span class="fitting-rarity ${e.pactGiftPet ? "otherworldly-quality" : ""}">${e.qualityLabel || Un[e.rarity]}</span><h3>${e.name}</h3><div class="fitting-properties">${Fm(e)}</div>${jw({
			beauty: e.beauty,
			art: e.art
		})}<p class="fitting-source">${cT(e)}</p>${oT(e.id)}${r ? "<p class=\"locked-note\">Chỉ mặc áo vải lãnh cung</p>" : n ? i ? `<p class="locked-note">${i}</p>` : K("Mặc lên người", "equip", "primary full", `data-id="${e.id}"`) : "<p class=\"locked-note\">Chưa sở hữu</p>"}${e.type === "hair" && t.appearance.ornament === e.id ? K("Tháo", "unequip", "subtle full") : ""}</aside></div>`;
	}
	if (Y === "loot") {
		let e = Ve.find((e) => e.id === bw.item);
		if (e) return `${Z("RƯƠNG BÁU ĐÃ MỞ", e.name)}<img class="shop-receipt-art" src="${e.asset}" alt="${e.name}"><p class="story center">Nhận 1 viên · Đã cất vào Đồ vật khác.</p>${K("Đến Đồ vật khác", "supply-bag", "primary full")}`;
		let t = M(bw.item);
		return `${Z("RƯƠNG BÁU ĐÃ MỞ", t.name)}<div class="loot-art">${Im(t)}</div><p class="story center">${bw.duplicate ? "Đã sở hữu món này · Nhận 25 bạc." : "Vật phẩm mới đã được cất vào túi đồ của kiếp này."}</p>${K("Xem vật phẩm", "item", "primary full", `data-id="${t.id}"`)}`;
	}
	if (Y === "death") return `<div class="ending-emblem" aria-hidden="true">${IC("moon")}</div><p class="ending-kicker">KIẾP THỨ ${q.legacy.lives} · ĐÃ KHÉP LẠI</p><h2 class="ending-heading">Một kiếp phù sinh</h2>${Z("DẤU ẤN MỘT ĐỜI", G(t.name), (t.death.epilogue ? "Xuất cung năm " + t.death.epilogue.departure + " tuổi" : Js(t)) + " · " + R(t))}${IT(t.death)}<p class="story">${G(t.death.text)}</p>${t.death.epilogue ? `<div class="epilogue-grid"><span>Hưởng thọ<b>${t.death.epilogue.life} tuổi</b></span><span>Con cái<b>${t.death.epilogue.children}</b></span></div>` : ""}${t.death.cause === "selectionFail" ? "<p class=\"tip\">Trượt tuyển tú · Không nhận điểm luân hồi.</p>" : ""}<div class="ending-tags">${t.death.endings.map((e) => `<span>${dy(e)}</span>`).join("")}</div><p class="tip">Thành tựu, kết cục và điểm luân hồi được giữ lại. Mọi y phục, trang sức và vật phẩm đều mất. Kiếp mới bắt đầu ở tuổi 16 với gia thế và chỉ số khác.</p>${K("Luân hồi · Một kiếp mới", "reborn", "primary full")}${K("Đọc lại cuộc đời", "journal", "subtle full")}`;
	if (Y === "settings") return By(YC.info(), zC.unread());
	if (Y === "account") return Hy(UC ? {
		...YC.info(),
		user: null
	} : YC.info(), HC);
	if (Y === "online-donate") return Jy();
	if (Y === "online-updates") return Yy(zC.current());
	if (Y === "online-leaderboard") return Ky(BC || {}, V, WC, {
		loading: !BC && !VC,
		error: VC
	});
	if (Y === "online-stats") return VC ? `<p class="tip">${G(VC)}</p>${K("Thử lại", Y, "primary full")}` : BC ? qy(BC) : "<p class=\"center\" role=\"status\">Đang tải từ hoàng thành…</p>";
	if (Y === "exam") {
		let e = q.exam;
		return e ? `${Z(e.kind === "embroidery" ? "THÊU TÚI HƯƠNG" : e.kind === "promotion" ? "ĐẠI KHẢO NỘI ĐÌNH" : e.kind === "selection" ? "TUYỂN TÚ · BÀI HỌA" : "HỘI THI TÀI NGHỆ", Ls[e.subject].name || Ls[e.subject][0] || "Họa theo mẫu")}<div class="painting-reference"><canvas id="reference" width="320" height="320" aria-label="Tranh mẫu"></canvas><div><strong>Đề ${e.subject + 1}/10</strong><p>Vẽ lại bố cục và đường nét trên giấy bên dưới.</p><small>${e.kind === "embroidery" ? "Dưới 35: Tệ · Từ 35: Thường<br>Từ 65: Ưu Tú · Từ 88: Tuyệt Tác" : e.kind === "promotion" ? "Cần " + e.threshold + " điểm để đậu" : "85–100: Bảo lâm · 70–84: Ngự nữ<br>50–69: Thải nữ · Dưới 50: Trượt"}</small></div></div><div class="paint-wrap"><canvas id="drawing" width="640" height="640" aria-label="Vùng vẽ bằng cảm ứng hoặc chuột"></canvas><span>${e.kind === "embroidery" ? "Khung thêu" : "Giấy họa"}</span></div><div class="paint-tools">${K("Bút", "paint-tool", xw === "brush" ? "selected" : "", "data-id=\"brush\"")}${K("Tẩy", "paint-tool", xw === "erase" ? "selected" : "", "data-id=\"erase\"")}${K("Hoàn tác", "undo-paint")}${K("Xóa hết", "clear-paint")}<label>Nét <input id="brush-size" type="range" min="2" max="8" value="${Sw}" aria-label="Độ dày nét bút"></label></div><p class="footnote">Chấm hình dáng và bố cục, tự căn vị trí và kích thước vừa phải; nét run hoặc dày mỏng khác mẫu được chấp nhận. Bài thiếu hình, nhiều nét thừa vẫn bị trừ điểm. Độ giống đóng góp 80%. Tài nghệ thưởng tối đa 18 điểm, trí tuệ tối đa 2 điểm. Bài ít nét nhận thưởng theo mức hoàn thiện; bài trắng 0 điểm.</p>${K(e.kind === "embroidery" ? "Thêu xong · Đánh giá chất lượng" : "Nộp tranh · Chấm điểm", "submit-paint", "primary full")}` : "";
	}
	return "";
}
function fT() {
	return `<section class="content map-content">${Z("CỬA NGỌC · LẦU SON", "Hoàng cung")}${Qw()}<div class="map-art-stage"><div class="palace-map"><img class="map-illustration" src="assets/palace-map-v7.webp" alt="Dư đồ hoàng cung với điện Thừa Thiên, bốn cung viện, hoa viên, hồ và các công sở"><div class="map-pins">${li.map((e) => {
		let t = !dS(q, e.id), n = Object.values(q.world?.positions || {}).filter((t) => t === e.id).length;
		return `<button class="map-place ${t ? "restricted" : ""} ${e.id === q.p.palace ? "my-palace" : ""}" style="left:${e.x}%;top:${e.y}%" data-action="location" data-id="${e.id}" aria-label="${e.name}${t ? ", chưa đủ chức vị" : ""}"><strong>${e.short}</strong><small>${t ? "◆ Giới hạn" : n ? n + " bóng người" : e.residence ? "Cung viện" : "Ghé thăm"}</small></button>`;
	}).join("")}</div></div></div><div class="map-bottom">${K("Du ngoạn · 1 thể lực", "wander", "primary", iS(q) ? "" : "disabled")}${q.visit ? K("Người vừa gặp", "visit-panel", "subtle") : ""}</div><p class="footnote center">Chạm tên địa điểm để xem quyền vào và ghé thăm.</p></section>`;
}
function pT(e) {
	let t = [
		"plain",
		"lotus",
		"crane",
		"phoenix"
	][e.quality] || "plain";
	return `<img class="pouch-icon q${e.quality}" src="${NC("assets/pouches-v8/" + t + ".png")}" alt="Túi thêu ${ui[e.quality]}" loading="lazy">`;
}
function mT() {
	return `<p class="tip">Túi hương dành tặng NPC nam; hộp trà tự ủ dành tặng NPC nữ. Quà bị từ chối vẫn được giữ trong hành trang.</p><div class="pouch-list">${[...q.p.pouches.map((e) => ({
		...e,
		craft: "pouch"
	})), ...q.p.teaBoxes.map((e) => ({
		...e,
		craft: "tea"
	}))].map((e) => `<article>${e.craft === "tea" ? P_(e.quality) : pT(e)}<div><h3>${G(e.name)}</h3><p>${ui[e.quality]} · ${e.score}/100</p><small>${e.craft === "tea" ? "Tặng NPC nữ" : "Tặng NPC nam"}</small></div></article>`).join("") || "<div class=\"empty\">Chưa có quà thủ công. Hãy dành một thể lực để làm món quà đầu tiên.</div>"}</div>${K("Làm thủ công · 1 thể lực", "craft-picker", "primary full", iS(q) ? "" : "disabled")}`;
}
function hT(e, t) {
	return `<article class="pet-detail event-outfit-panel ${e.rarity === 4 ? "mythic-pet" : ""}">${Z("BẠN ĐỒNG HÀNH", e.name)}<figure class="pet-solo"><img src="${e.asset}" alt="${e.name}"><figcaption class="pet-quality rarity-${e.rarity}">${e.qualityLabel || Un[e.rarity]}</figcaption></figure><div class="pet-description">${oT(e.id)}${jw(e.bonuses)}<p class="tip">${ge(e) || "Mang theo để nhận chỉ số hỗ trợ. Chỉ một thú cưng đi cùng mỗi lần."}</p><p class="footnote">Thú cưng thuộc kiếp hiện tại. Hiệu ứng chỉ số không cộng dồn khi đổi qua lại.</p></div><footer class="event-outfit-actions">${t ? K(q.p.pet === e.id ? "Đang đi cùng" : "Cho đi cùng", "equip", "primary full", `data-id="${e.id}" ${q.p.pet === e.id ? "disabled" : ""}`) : `<p class="locked-note">${e.fantasyGroup ? "Có thể nhận từ quà năm mới hoặc thị quân huyền giới cùng nhóm khi đã lên Thái hậu. Không mở ra từ lồng thú hay rương báu." : "Có thể nhận từ lồng thú hoặc rương báu."}</p>`}${q.p.pet === e.id ? K("Cho nghỉ trong viện", "unequip-pet", "subtle full") : ""}</footer></article>`;
}
function gT() {
	let e = q.caro;
	if (!e) return "";
	let t = q.npcs.find((t) => t.id === e.emperor), n = e.status === "playing", r = {
		playing: "Lượt của nàng",
		won: "Nàng thắng!",
		lost: "Hoàng đế thắng",
		draw: "Ván cờ hòa"
	}[e.status];
	return `<div class="caro-heading"><img src="${da(t)}" alt="Hoàng đế ${G(t.name)}" width="64" height="80"><div><span class="eyebrow">TRIỆU KIẾN · ĐẤU TRÍ</span><h2>Caro ngự uyển</h2><p>${G(t.name)} · Hoàng đế</p></div></div><p class="caro-rules">Nàng: <b class="caro-x">X</b> · Hoàng đế: <b class="caro-o">O</b><br>Nối 5 quân theo hàng, cột hoặc đường chéo.</p><div class="caro-status" role="status">${r}</div><div class="caro-board" role="group" aria-label="Bàn caro 11 hàng 11 cột">${e.board.map((t, r) => K(t === 1 ? "×" : t === 2 ? "○" : "", "caro-move", `caro-cell ${t === 1 ? "caro-x" : t === 2 ? "caro-o" : ""} ${e.line?.includes(r) ? "winning" : ""} ${e.lastBot === r ? "last-move" : ""}`, `data-index="${r}" aria-label="Hàng ${Math.floor(r / 11) + 1}, cột ${r % 11 + 1}, ${t === 1 ? "quân nàng" : t === 2 ? "quân hoàng đế" : "trống"}" ${t || !n ? "disabled" : ""}`)).join("")}</div>${e.status === "won" ? `<div class="caro-prize">${Eg("silk")}<p>Một rương gấm đã vào túi đồ.</p></div>` : ""}<p class="footnote center">${n ? "Hoàng đế tự đánh sau mỗi nước của nàng. Có thể đóng bảng rồi tiếp tục ván đã lưu." : e.status === "won" ? "Hoàng đế khen nàng tinh ý, ban rương thưởng tài." : "Thắng thua là chuyện thường. Hẹn nàng một ván khác trong lần triệu kiến sau."}</p>${K(n ? "Xin khép ván cờ" : "Tiếp tục", "caro-finish", n ? "subtle full" : "primary full")}`;
}
function _T() {
	if (Y === "dark-pact") return Gm(q, V);
	if (Y === "favored-route") return Xh(q, V);
	if (Y === "imperial-secret") return ng(q, V);
	let e = q.p, t = q.notices.filter((e) => !["adoption-decree", "dowry"].includes(e.kind));
	if (Y === "female-notice") return Qg(q, V);
	if (Y === "shop") return MT();
	if (Y === "coronation") return Qy(q, {
		character: V,
		itemArt: Im,
		wardrobePage: lw
	});
	if (Y === "fashion-skip-confirm") return jv(q);
	if (Y === "festival") return AC(q, {
		character: V,
		itemArt: Im
	});
	if (Y === "fashion") return dw.seed !== q.fashion?.seed && (dw = {
		seed: q.fashion?.seed,
		pages: {
			robe: 0,
			hair: 0
		}
	}), kv(q, {
		character: V,
		itemArt: Im,
		wardrobePage: dw.pages[q.fashion?.wardrobeType] || 0
	});
	if (Y === "child-profile") return Xw();
	if (Y === "visit-panel") return `${Z("MỘT CUỘC GẶP", li.find((e) => e.id === q.visit?.id)?.name || "Hoàng cung")}<div class="visit-panel">${(q.visit?.npcs || []).map((e) => q.npcs.find((t) => t.id === e)).filter(Boolean).map(eT).join("") || "<p class=\"story center\">Sân viện vắng người. Tháng sau mọi người sẽ đổi nơi.</p>"}</div>`;
	if (Y === "appearance") return Kv(q, iw, aw, {
		character: V,
		page: ow
	});
	if (Y === "rebirth-shop") return Ym(q, {
		title: Z,
		button: K,
		icon: IC
	});
	if (Y === "intro") return `<article class="intro-sheet">${Z("LUÂN HỒI · KIẾP THỨ " + q.legacy.lives, "Một đời mới")}<div class="intro-summary"><div class="intro-portrait">${V(e.appearance, "waist")}</div><div class="intro-details"><span class="role-badge">${qm(q) ? "MỆNH PHƯỢNG HOÀNG" : e.role === "candidate" ? "TÚ NỮ" : "CUNG NỮ"}</span><h3>${G(e.name)}</h3><p class="intro-age">${Js(e)}</p><p class="intro-origin">${qm(q) ? "Nhập cung · Hoàng hậu" : e.role === "candidate" ? As(e) === "noble" ? "Gia đình quý tộc · Vào tuyển tú" : "Gia đình quan lại · Vào tuyển tú" : Ys(e).name}</p>${Aw()}</div></div><div class="family"><p>Cha: <b>${G(e.family.father)}</b><br>${G(e.family.fatherJob)} ${G(e.family.fatherGrade || "")}</p><p>Mẹ: <b>${G(e.family.mother)}</b><br>${G(e.family.motherStatus)}</p></div><div class="intro-points-row">${K(`<svg class="icon shop-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5.2 8.5h13.6l1.1 10.6a1.8 1.8 0 0 1-1.8 2H5.9a1.8 1.8 0 0 1-1.8-2L5.2 8.5Z" fill="currentColor" fill-opacity=".12" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.5 9.5V6a3.5 3.5 0 0 1 7 0v3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="m12 12 1.1 2.5 2.4 1-2.4 1L12 19l-1.1-2.5-2.4-1 2.4-1L12 12Z" fill="currentColor"/></svg><span class="reincarnation-shop-copy">${q.legacy.points} Điểm luân hồi</span>`, "rebirth-shop-open", "primary reincarnation-shop-button" + (String(q.legacy.points).length > 4 ? " is-large-balance" : ""), "aria-label=\"Mở cửa hàng điểm luân hồi\"")}${K("Tự chọn diện mạo", "appearance-open", "primary appearance-open")}</div><div class="intro-actions">${K("Roll lại thân phận · 1 điểm", "reroll", "subtle full", q.legacy.points < 1 ? "disabled" : "")}${K(qm(q) ? "Dùng Phượng Hoàng Lệnh · Nhập cung làm Hoàng hậu" : e.role === "candidate" ? "Nhận thân phận · Vào tuyển tú" : "Nhận thân phận · Nhập cung", "begin", "primary full")}</div><p class="footnote center">Kiếp kết thúc tự nhiên +1 điểm; cưỡng ép luân hồi hoặc kết thúc do trượt tuyển tú không nhận điểm. Mỗi thành tựu mới +1 điểm.<br>Roll đổi gia thế, chỉ số và diện mạo; chưa làm tăng số kiếp.</p></article>`;
	if (Y === "rewards" && q.notices.some((e) => e.kind === "mortality")) return Zm(q.notices.find((e) => e.kind === "mortality"), (e) => ww.portrait(e));
	if (Y === "rewards" && q.notices.length === 1 && q.notices[0].kind === "pregnancy") return `${Z("HOÀNG TỰ · TIN THAI", "Tin mừng trong cung")}<p class="story">${G(q.notices[0].text)}</p><ul class="imperial-details"><li>Thai kỳ đã được ghi vào hồ sơ nhân vật.</li><li>Dự sinh sau 9 tháng; cần giữ gìn sức khỏe trong thai kỳ.</li><li>Điểm đố kỵ cao có thể bị hãm hại, ảnh hưởng quá trình mang thai</li></ul>${K("Tiếp tục", "accept-rewards", "primary full")}`;
	if (Y === "rewards") return `${e.alive ? t.some((e) => e.kind === "fantasy-pet") ? Z("CHUYỆN TRONG CUNG", "Tin sau đêm vắng") : t.some((e) => e.kind === "dynasty") ? Z("CHIẾU BÁO TÂN TRIỀU", "Hoàng triều đổi ngôi") : t.some((e) => e.kind === "family") ? Z("GIA SỰ HOÀNG CUNG", "Tin từ nội viện") : Z("ÂN BAN ĐÃ ĐẾN", "Đã nhận được") : `<div class="ending-emblem" aria-hidden="true">${IC("moon")}</div><p class="ending-kicker">KIẾP THỨ ${q.legacy.lives} · ĐÃ KHÉP LẠI</p><h2 class="ending-heading">Một kiếp phù sinh</h2>${Z("DẤU ẤN MỘT ĐỜI", G(e.name))}`}<div class="reward-list">${t.map((e) => `<article class="${e.kind === "family" ? "family-notice" : e.kind === "fantasy-pet" ? "fantasy-pet-notice" : M(e.item)?.type === "pet" ? "pet-reward-notice" : ""}">${e.kind === "fantasy-pet" && e.person ? `<div class="dowager-content fantasy-pet-person-row">${ww.personCard(e.person, { large: !0 })}</div>` : e.child && q.p.children.some((t) => t.id === e.child) ? qw(q.p.children.find((t) => t.id === e.child), "family-notice-avatar") : e.supply ? `<img class="supply-reward-art" src="${Ve.find((t) => t.id === e.supply)?.asset}" alt="Dịch Dung đan">` : e.item ? `<div class="reward-art">${Im(M(e.item))}</div>` : e.chest ? Eg(e.chest) : IC(e.achievement ? "star" : e.kind === "dynasty" ? "crown" : e.pouch ? "bag" : "coin")}<div class="reward-copy"><h3>${G(e.achievement && Ot.find((t) => t[0] === e.achievement)?.[1] || e.title)}</h3><p>${Kw(e.text || "Đã được ghi vào bộ sưu tập.", q.p.children.find((t) => t.id === e.child))}</p>${e.kind === "fantasy-pet" && e.effect ? `<b class="event-effect">${G(e.effect)}</b>` : ""}</div></article>`).join("")}</div>${K(t.some((e) => e.kind === "fantasy-pet") || t.every((e) => e.kind === "dynasty") ? "Tiếp tục" : "Đã nhận · Tiếp tục", "accept-rewards", "primary full")}`;
	if (Y === "court-story") {
		let t = q.story;
		if (!t) return "";
		if (t.kind === "crownCouncil") return CT(t);
		let n = t.kind === "imperial" && tr(q) ? q.npcs.find((e) => e.id === "prince" && e.alive) : [
			"caro",
			"guqin",
			"lake",
			"imperial",
			"favor",
			"imperialJourney",
			"crownOffer"
		].includes(t.kind) ? q.npcs.find((e) => e.id === "emperor" && e.alive) : t.npc ? q.npcs.find((e) => e.id === t.npc && e.gender === "male" && e.alive) : null;
		return `${Z(t.kind === "proposal" ? "NHÂN DUYÊN · LỜI HẸN TRĂM NĂM" : t.kind === "imperial" ? "ÂN SỦNG · LỆNH TRIỆU KIẾN" : "CHUYỆN NỘI ĐÌNH", G(t.title))}${n ? `<figure class="proposal-portrait"><img src="${da(n)}" alt="${G(n.role + " " + n.name)}" width="144" height="180"><figcaption><span>${G(n.role)} · ${n.age} tuổi</span><strong>${G(n.name)}</strong></figcaption></figure>` : ""}<p class="story">${G(t.kind === "elope" ? RS(n) : t.text)}</p>${lT(t.painting)}${t.req ? `<div class="requirement-list">${t.req.map((t) => {
			let n = e.stats[t.key] === void 0 ? e[t.key] : Zs(q, t.key);
			return `<div class="${n >= t.value ? "met" : "unmet"}"><span>${t.name}</span><b>${n} / ${t.value}</b><small>${n >= t.value ? "Đủ" : "Thiếu"}</small></div>`;
		}).join("")}</div><p class="footnote">Bài họa cần ${t.threshold} điểm. Đại khảo chỉ thăng tối đa Tiệp dư.</p>` : ""}<div class="choices">${iC(q).map(([n, r]) => K(t.kind === "envy" ? `<strong>${r}</strong><small>${kx(q, n)}% thuận lợi · Kết quả ngẫu nhiên</small>` : t.kind === "succession" ? Kw(r, q.p.children.find((e) => "child:" + e.id === n)) : r, "story-choice", "choice", `data-id="${n}" ${t.kind === "promotion" && n === "exam" && !AS(q, t.req) || t.kind === "bribe" && n === "bribe" && e.silver < t.cost ? "disabled" : ""}`)).join("")}</div>${t.kind === "envy" ? "<p class=\"footnote\">Mỗi cách đều có thể thoát nạn hoặc gặp bất lợi. Trí tuệ giúp tìm chứng cứ; hoạt ngôn giúp chờ thời.</p>" : ""}`;
	}
	if (Y === "guqin") {
		let e = q.guqin, t = q.npcs.find((t) => t.id === e?.emperor);
		return t ? SC(e, t, da(t), G, Eg) : "";
	}
	if (Y === "caro") return gT();
	if (Y === "npc-rank-decree") {
		let e = q.notices.find((e) => e.kind === "npc-rank-decree");
		return e ? `<div class="decree-scroll"><div class="imperial-seal">${IC("crown")}</div>${Z("PHỤNG THIÊN THỪA VẬN", "Chiếu chỉ sắc phong")}<div class="npc-investiture-portrait">${V(e.appearance, "head", "npc-floral-portrait")}</div><p class="story center">${G(e.name)} đã được tấn phong làm</p><h2 class="decree-title">${G(e.rankTitle)}</h2>${K("Tiếp tục", "accept-npc-investiture", "primary full")}</div>` : "";
	}
	if (Y === "rank-decree") {
		let t = q.notices.find((e) => e.kind === "rank-decree");
		return t ? t.posthumous ? _v(e, t, {
			icon: IC,
			button: K
		}) : `<div class="decree-scroll"><div class="imperial-seal">${IC("crown")}</div>${Z("PHỤNG THIÊN THỪA VẬN", t.title)}<p class="story center">Phụng chỉ ${t.role === "maid" ? "bổ nhiệm" : "sắc phong"} ${G(e.name)}</p><h2 class="decree-title">${G(t.rankTitle)}</h2><p class="story center">${G(t.reason)}.</p><div class="decree-garment">${Im(t.robe)}</div><p class="center">Ban y phục ${G(M(t.robe)?.name)}</p>${K("Lĩnh chỉ", "accept-rank-decree", "primary full")}</div>` : "";
	}
	if (Y === "memory") {
		let e = q.mini;
		if (!e) return "";
		let t = (t) => e.matched.includes(t) || e.flipped.includes(t);
		return `${Z("KHẢO HẠCH CUNG NỮ", "Ghi nhớ ngự vật", `Vòng ${e.round}/3 · Tổng điểm trên 50 là đậu`)}<div class="memory-scores">${[
			0,
			1,
			2
		].map((t) => `<span>Vòng ${t + 1}<b>${e.scores[t] ?? (t === e.round - 1 ? OS(e) : "—")}</b></span>`).join("")}</div><div class="memory-status"><span>Sai <b>${e.mistakes}/${e.limit}</b></span><span>Cặp đúng <b>${e.matched.length / 2}/${e.deck.length / 2}</b></span></div><div class="memory-grid">${e.deck.map((n, r) => K(t(r) ? Im(M("hair-" + [
			0,
			9,
			13,
			18,
			23,
			38
		][n])) : "❖", "flip-card", "memory-card " + (e.matched.includes(r) ? "matched" : e.flipped.includes(r) ? "flipped" : ""), `data-index="${r}" aria-label="Thẻ ${r + 1}${t(r) ? " · " + M("hair-" + [
			0,
			9,
			13,
			18,
			23,
			38
		][n]).name : ", úp"}" ${e.status !== "playing" || e.matched.includes(r) || e.flipped.includes(r) || e.flipped.length === 2 ? "disabled" : ""}`)).join("")}</div>${e.status === "playing" ? e.flipped.length === 2 ? K("Úp lại hai thẻ", "memory-next", "subtle full") : "<p class=\"footnote center\">Lật hai thẻ để tìm cặp giống nhau.<br>Sai nhiều sẽ giảm điểm. Điểm chung là trung bình ba vòng.</p>" : `<p class="tip">Vòng ${e.round}: <b>${OS(e)}/100 điểm</b>. ${e.status === "won" ? "Đã tìm đủ các cặp." : "Hết lượt sai; vẫn được dự vòng tiếp theo."}</p>${K(e.round === 3 ? "Tổng kết · Nhận kết quả" : "Sang vòng " + (e.round + 1), "memory-next", "primary full")}`}`;
	}
	if (Y === "decree") return `<div class="decree-scroll"><div class="imperial-seal">${IC("crown")}</div>${Z("PHỤNG THIÊN THỪA VẬN", "Chiếu chỉ sắc phong")}<p class="story center">Xét ${G(e.name)} có duyên lành, nay sắc phong</p><h2 class="decree-title">${G(q.decree.title)}</h2><p class="story center">${G(q.decree.reason)}.<br>Ban lễ phục và quyền chọn một cung điện còn trống.</p><span class="eyebrow">CHỌN NƠI NHẬP CHỦ</span><div class="choices">${FS(q).map((t) => K(`${t.name}${t.id === e.palace ? " · Tiếp tục ở đây" : ""}`, "accept-decree", "choice", `data-id="${t.id}"`)).join("")}</div></div>`;
	if (Y === "location") {
		let e = li.find((e) => e.id === bw);
		return e ? `${Z("DƯ ĐỒ HOÀNG CUNG", e.name)}<div class="location-overview"><img class="location-building" src="assets/v40/palace-pavilion.webp" alt="Lầu cung điện cổ trang" width="480" height="480"><p class="story">${e.desc}</p></div><p class="tip">${dS(q, e.id) ? "Chức vị của nàng được phép ghé thăm." : "Chưa đủ chức vị để vào nơi này."} Mỗi lượt tốn 1 thể lực.</p>${e.id === "pavilion" ? "<div class=\"pavilion-actions\">" : ""}${K(e.id === "pavilion" || mh(q, e.id) ? "Dạo chơi · 1 thể lực" : "Ghé thăm · 1 thể lực", "visit-location", "primary full", `data-id="${e.id}" ${!dS(q, e.id) || !iS(q) ? "disabled" : ""}`)}${mh(q, e.id) ? K("Nội viện", "inner-open", "inner-pink full", `data-id="${e.id}" ${vh(q) && !tS(q) ? "" : "disabled"}`) : ""}${e.id === "pavilion" ? yg(q, !!tS(q) || !dS(q, e.id) || q.p.outside) + "</div>" : ""}` : "";
	}
	if (Y === "gift") {
		let t = q.npcs.find((e) => e.id === bw);
		if (!t) return "";
		let n = t.gender === "female", r = n ? e.teaBoxes : e.pouches;
		return `${Z("TÂM Ý GỬI TRAO", n ? "Tặng hộp trà" : "Tặng túi hương", G(t.name) + " · " + G(t.temper || t.role))}<div class="pouch-list">${r.map((e) => K(`${n ? P_(e.quality) : pT(e)}<span><strong>${G(e.name)}</strong><small>${ui[e.quality]} · Thiện cảm +${_S(t, e.quality)}</small></span>`, "give-pouch", "pouch-choice", `data-npc="${t.id}" data-id="${e.id}"`)).join("") || `<div class="empty">Chưa có ${n ? "hộp trà" : "túi hương"} để tặng. Hãy vào Thủ công để làm một món.</div>`}</div><p class="footnote">Mỗi lần tặng tốn 1 thể lực, tối đa một lần mỗi người mỗi tháng.${n ? " Có 50% khả năng từ chối; hộp trà được trả lại và thiện cảm không đổi." : ""}</p>`;
	}
	return Y === "force" ? `${Z("KHÉP MỘT KIẾP HOA", "Cưỡng ép luân hồi")}<p class="story">Kết thúc ngay cuộc đời của ${G(e.name)} và không nhận điểm luân hồi. Y phục, trang sức, bạc, rương, túi thêu và các mối duyên đều kết thúc cùng kiếp này. Chỉ thành tựu, kết cục và điểm luân hồi được giữ lại.</p>${K("Kết thúc kiếp này · Đầu thai", "confirm-force", "primary full")}${K("Ở lại cuộc đời này", "close", "subtle full")}` : Y === "guide" ? `${Z("MỖI KIẾP MỘT LỰA CHỌN", "Cách chơi")}<ol class="guide-list guide-brief"><li><strong>Sống từng tháng.</strong> Chọn việc để rèn chỉ số, kiếm bạc hoặc thăm viếng. Bấm +1 tháng để hồi thể lực và đón biến cố.</li><li><strong>Tìm đường tiến thân.</strong> Dự tuyển tú và khảo hạch để thăng chức; phẩm vị cao còn cần cơ duyên.</li><li><strong>Kết duyên trong cung.</strong> Trò chuyện, tặng quà để tăng thiện cảm và mở các sự kiện riêng.</li><li><strong>Giữ mình giữa cung đấu.</strong> Chăm sức khỏe, biếu quà bánh để giảm Đố kỵ. Tranh quyền luôn đi cùng rủi ro.</li><li><strong>Sưu tầm và dự hội.</strong> Chơi caro, đánh đàn, dự tiệc và mở rương để nhận y phục, trang sức, thú cưng và ghi danh bảng xếp hạng.</li><li><strong>Triều đại đổi thay.</strong> Hoàng đế có nguy cơ băng hà từ tuổi 40. Hoàng hậu có thể định người nối ngôi khi chưa có thái tử; khi đã có, có cơ duyên cùng vua nhường ngôi du ngoạn.</li><li><strong>Viết lại một kiếp đời.</strong> Trùng sinh giữ thành tựu và điểm luân hồi; vật phẩm, nhân duyên bắt đầu lại. Đăng nhập để lưu tiến trình online.</li></ol>` : null;
}
var vT, yT = null, bT = null, xT = null, ST = null;
function CT(e) {
	let t = e.phase === "waiting", n = e.support > 50;
	return `${Z("TRIỀU NGHỊ · LẬP TRUNG CUNG", G(e.title))}<div class="crown-council ${t ? "council-waiting" : n ? "council-approved" : "council-deferred"}">${t ? `<div class="council-emblem" aria-hidden="true">${IC("crown")}</div><div class="council-dots" aria-hidden="true"><i></i><i></i><i></i></div>` : `<div class="council-tally"><strong>${e.support}<small>%</small></strong><span>Đại thần tán thành</span></div><div class="council-meter" aria-hidden="true"><i style="width:${e.support}%"></i></div><div class="council-opposition">${100 - e.support}% chưa tán thành</div>`}<p>${G(e.text)}</p></div><div class="choices">${iC(q).map(([e, t]) => K(t, "story-choice", "choice", `data-id="${e}"`)).join("")}</div>`;
}
function Q() {
	XC?.(), XC = null, ww.dispose(), ZC?.(), ZC = null, QC?.(), QC = null, nw?.(), nw = null, rw?.(), rw = null, tw?.(), tw = null, ew?.(), ew = null, ST?.(), ST = null;
	let e = $C;
	$C = null, e?.();
	let t = yT;
	yT = null, t?.(), Tw.setBlocked(Y === "guqin"), Ew(), xT?.dispose(), xT = null;
	let n = bT;
	bT = null, n?.(), clearTimeout(vT);
	let r = PC("#modal-root");
	if (document.documentElement.toggleAttribute("data-game-covered", !!Y), !Y) {
		r.innerHTML = "";
		window.dispatchEvent(new CustomEvent("camtu:render", { detail: { state: q, modal: Y, screen: mw } }));
		return;
	}
	let i = !q.p.alive && [
		"death",
		"rewards",
		"result"
	].includes(Y), a = Y === "court-story" && q.story?.kind === "proposal", o = Y === "dowager" && wf(q)?.kind === "night" && wf(q)?.phase === "scene", s = Y === "dowager" && wf(q)?.kind === "night" && [
		"announcement",
		"contraception",
		"result",
		"visibility"
	].includes(wf(q)?.phase), c = !i && (s || o || Y === "imperial-night" || Y === "court-story" && q.story?.kind === "imperial" || Y === "result" && q.result?.theme === "imperial" || Y === "rewards" && q.notices.some((e) => e.theme === "imperial")), l = Qm(q, dT());
	if (!l) {
		Y = null, document.documentElement.removeAttribute("data-game-covered"), r.innerHTML = "";
		window.dispatchEvent(new CustomEvent("camtu:render", { detail: { state: q, modal: Y, screen: mw } }));
		return;
	}
	let u = `<div class="modal-backdrop ${Y === "fashion" ? "fashion-backdrop" : ""} ${c || a ? "imperial-backdrop" : ""} ${a ? "proposal-backdrop" : ""} ${Y === "lake" && q.lake?.phase === "ambush" ? "lake-ambush-backdrop" : ""} ${i ? "ending-backdrop" : ""}"><section class="modal ${Y === "dark-pact" ? "pact-modal" : ""} ${Y === "favored-route" ? "favored-modal" : ""} ${c || a ? "imperial-modal" : ""} ${a ? "proposal-modal" : ""} ${i ? "ending-modal" : ""} ${Y === "imperial-secret" ? q.imperialSecret?.scene?.intro === !0 ? "secret-intro-modal" : "secret-modal" : ""} ${Y === "imperial-night" || o ? "night-modal" : ""} ${o ? "consort-night-modal" : ""} ${s ? "consort-romance-modal" : ""} ${Y === "lake" ? "lake-modal" : ""} ${Y === "side-event" ? "side-event-modal" : ""} ${Y === "caro" ? "caro-modal" : ""} ${Y === "guqin" ? "guqin-modal" : ""} ${Y === "festival" ? "festival-modal" : ""} ${Y === "fashion" ? "fashion-modal" + (q.fashion?.phase === "dress" ? " fashion-dress-modal" : "") + ([
		"scene",
		"awards",
		"winner"
	].includes(q.fashion?.phase) && !q.fashion?.skipPaid ? " fashion-cg-modal" : "") : ""} ${Y === "sister-event" ? "sister-modal" : ""} ${Y === "wishing-pool" ? "wish-modal" : ""} ${Y === "tea" ? "tea-modal" : ""} ${Y === "coronation" ? "coronation-modal" : ""} ${Y === "shop" ? "shop-modal" : ""} ${Y === "exam" ? "exam-modal" : ""} ${Y === "entry-story" ? "entry-story-modal" : ""} ${Y === "date-scene" ? "journey-modal" : ""} ${Y === "intro" ? "intro-modal" : ""} ${Y === "appearance" ? "appearance-modal" : ""} ${Y === "profile" ? "profile-modal" : ""} ${Y === "item" ? "fitting-modal" : ""} ${Y === "result" && q.result?.npc ? "conversation-modal" : ""}" role="dialog" aria-modal="true" aria-label="${Y === "appearance" ? "Tự phối diện mạo" : Y === "festival" ? "Tiệc đầu năm" : Y === "fashion" ? "Lễ hội thời trang cung đình" : Y === "guqin" ? "Đàn cổ cầm" : Y === "exam" ? "Kỳ thi họa" : Y === "profile" ? "Hồ sơ nhân vật" : "Thông tin cuộc đời"}">${Y === "profile" ? "<div class=\"profile-palace\" aria-hidden=\"true\"></div>" : ""}<div class="modal-top"><span>MẶC NGỌC CUNG KÝ · ${i ? "KẾT CỤC" : a ? "NHÂN DUYÊN" : c ? "ÂN SỦNG" : "NGỌC ĐIỆN"}</span>${K(IC("close"), "close", "icon-button", "aria-label=\"Đóng bảng\"")}</div><div class="modal-content">${l}</div></section></div>`;
	if (Y === "fashion" || Y === "visit-panel" ? nb(r, u) : r.innerHTML = u, ry(r, Y), Y === "dark-pact" && (XC = Km(r, { complete: (e) => $(() => mp(q, e)) })), Y === "dowager" && ww.mount(r), Y === "favored-route" && (ZC = Zh(r)), Y === "imperial-secret" && (QC = rg(r)), Y === "tea" && (nw = L_(r, q, {
		persist: Ow,
		complete: () => {
			Ow(), Q();
		}
	})), Y === "sister-event" && (rw = a_(r)), Y === "date-scene" && (tw = iv(r)), Y === "entry-story" && (ew = dv(r)), Y === "imperial-night" && q.imperialNight?.phase === "scene" && ($C = Tp(r, { complete: () => $(() => gC(q)) })), Y === "lake" && q.lake?.phase === "fishing" && (yT = cy(r, q, {
		persist: Ow,
		complete: () => $(() => Io(q))
	})), Y === "festival" && (xT = MC(r, q.festival, q)), Y === "fashion" && (ST = Av(r, { complete: (e) => $(() => Qa(q, e)) })), Y === "guqin" && (bT = wC(r, q.guqin, {
		persist: Ow,
		complete: OT,
		prepare: DT
	})), Y === "exam" && wT(), ob(r), r.querySelector("button")?.focus({ preventScroll: !0 }), Y === "memory" && q.mini?.status === "playing" && q.mini.flipped.length === 2) {
		let e = q.mini;
		vT = setTimeout(() => {
			Y === "memory" && q.mini === e && (kS(q), Ow(), Q());
		}, 900);
	}
	window.dispatchEvent(new CustomEvent("camtu:render", { detail: { state: q, modal: Y, screen: mw } }));
}
function wT() {
	let e = PC("#reference"), t = PC("#drawing");
	if (!e || !t || !q.exam) return;
	Rs(e.getContext("2d"), q.exam.subject, 320);
	let n = t.getContext("2d"), r = () => zs(n, q.exam.strokes, 640);
	r();
	let i = null;
	function a(e) {
		let n = t.getBoundingClientRect();
		return [P((e.clientX - n.left) / n.width, 0, 1), P((e.clientY - n.top) / n.height, 0, 1)];
	}
	t.onpointerdown = (e) => {
		i || (e.preventDefault(), t.setPointerCapture(e.pointerId), i = {
			points: [a(e)],
			width: Sw,
			erase: xw === "erase"
		}, q.exam.strokes.push(i), r());
	}, t.onpointermove = (e) => {
		if (i) {
			e.preventDefault();
			for (let t of e.getCoalescedEvents?.() || [e]) i.points.push(a(t));
			r();
		}
	};
	let o = () => {
		i = null, Ow();
	};
	t.onpointerup = o, t.onpointercancel = o, t.onlostpointercapture = o;
}
var TT = !1, ET = !1;
async function DT() {
	let e = q, t = q.guqin;
	if (!t || t.status !== "ready" || t.audit || TT) return !1;
	TT = !0;
	try {
		let n = await YC.guqin("start", {
			life: q.legacy.lives,
			month: t.month,
			ageMonths: q.p.ageMonths
		});
		return q !== e || q.guqin !== t ? !0 : (q.guqin = {
			...zg(n.seed, t.emperor, t.month),
			audit: {
				runId: n.runId,
				events: []
			}
		}, Ow(), Q(), Y === "guqin" && queueMicrotask(() => document.querySelector("[data-qin-start]")?.click()), !0);
	} catch {
		return X("Chưa kết nối được máy chủ · Khúc đàn được lưu trên thiết bị."), !1;
	} finally {
		TT = !1;
	}
}
async function OT() {
	let e = q, t = q.guqin;
	if (!(!t || t.outcome || ET)) {
		ET = !0;
		try {
			let n = null;
			t.audit && (n = await YC.guqin("complete", {
				runId: t.audit.runId,
				events: t.audit.events,
				inventory: q.p.inventory
			})), q === e && q.guqin === t && $(() => qS(q, n));
		} catch (n) {
			n.status === 410 || n.status === 400 || n.status === 404 ? (delete t.audit, q === e && q.guqin === t && $(() => qS(q))) : X("Chưa nhận được kết quả. Đóng bảng và mở lại để thử tiếp.");
		} finally {
			ET = !1;
		}
	}
}
async function kT(e, t) {
	let n = q, r = q.p.chests.find((t) => t.id === e);
	if (r) {
		if (!r.guqinRun) {
			$(() => Kc(q, e));
			return;
		}
		t.disabled = !0;
		try {
			let t = await YC.guqin("open", {
				runId: r.guqinRun,
				life: q.legacy.lives
			});
			if (q !== n || !q.p.chests.includes(r)) return;
			Object.assign(r, t.chest), $(() => Kc(q, e)), YC.flushRanking().catch(() => {});
		} catch (e) {
			X(e.message);
		} finally {
			t.disabled = !1;
		}
	}
}
function AT(e, t, n) {
	$(() => Gh(q, J.servant, e, t, n))?.error || (fw = Y === "result" && vh(q));
}
function jT() {
	$(() => dC(q)), fw && !Y && vh(q) && (J.screen = "staff", iT("inner-court")), fw = !1;
}
function $(e, { mayStartLife: t = !1 } = {}) {
	if (YC.info().loadError) return X(YC.info().loadError), { error: YC.info().loadError };
	t && YC.record();
	let n = e();
	return n?.error ? (X(n.error), n) : (Ow(), aT(!1), tT(), n);
}
document.addEventListener("click", (e) => {
	if (!YC.info().loadError) return;
	let t = e.target.closest("[data-action]")?.dataset.action;
	t === "save-retry" ? (e.preventDefault(), e.stopImmediatePropagation(), location.reload()) : t && ![
		"online-account",
		"account-login-mode",
		"account-register-mode",
		"account-reauth"
	].includes(t) && (e.preventDefault(), e.stopImmediatePropagation());
}, !0), document.addEventListener("click", (e) => {
	let t = e.target.closest("[data-action]");
	if (!t || t.disabled) return;
	let n = t.dataset.action, r = t.dataset.id;
	if (!ww.click(t)) {
		if (B(q)) {
			if (n === "dowager-children") {
				hw = "children", mw = "people", Y = null, tT();
				return;
			}
			if (n === "dowager-bestow") {
				iS(q) && ww.bestow(r);
				return;
			}
			if (n === "dowager-person") {
				ww.person(q.npcs.find((e) => e.id === r));
				return;
			}
			if (n === "dowager-spouse") {
				ww.person(q.p.children.find((e) => e.id === r)?.spouseInfo);
				return;
			}
		}
		if (n === "log-up") {
			PC(".journal-feed")?.scrollBy({
				top: -100,
				behavior: "smooth"
			});
			return;
		}
		if ([
			"home",
			"map",
			"bag",
			"people",
			"legacy"
		].includes(n)) {
			pw = !1, mw = n, Y = null, tT(), PC(".scroll-area").scrollTop = 0;
			return;
		}
		switch (n) {
			case "pact-choice":
				$(() => mp(q, r));
				break;
			case "favored-choice":
				$(() => Mx(q, r));
				break;
			case "night-contraception":
				$(() => Bo(q, r === "yes"));
				break;
			case "npc-coronation-accept":
				lw = 0, $(() => Bi(q));
				break;
			case "npc-coronation-enter":
				$(() => Ui(q));
				break;
			case "npc-coronation-skip":
				$(() => Wi(q));
				break;
			case "coronation-page":
				lw = Number(r), Q();
				break;
			case "coronation-wardrobe":
				lw = 0, $(() => Vi(q, r));
				break;
			case "coronation-outfit":
				$(() => Hi(q, r === "none" ? null : r));
				break;
			case "coronation-envelopes":
				$(() => Fi(q, r === "give"));
				break;
			case "coronation-next":
				$(() => Pi(q));
				break;
			case "shop":
				sw = {
					tab: "items",
					type: "all",
					page: 0,
					selected: null
				}, iT("shop");
				break;
			case "shop-tab":
				["items", "trade"].includes(r) && (sw.tab = r, Q(), document.querySelector("#shop-tab-" + r)?.focus());
				break;
			case "shop-filter":
				[
					"all",
					"robe",
					"hair",
					"pet"
				].includes(r) && (sw.type = r, sw.page = 0, sw.selected = null, Q());
				break;
			case "shop-page": {
				let e = Math.max(1, Math.ceil(W_(q, sw.type).length / 3));
				sw.page = Math.max(0, Math.min(e - 1, Number(r) || 0)), sw.selected = null, Q();
				break;
			}
			case "shop-select":
				W_(q, sw.type).some((e) => e.id === r) && (sw.selected = r, Q());
				break;
			case "shop-sell": {
				if (sw.tab !== "trade" || sw.selected !== r) break;
				let e = q_(q, r);
				e.error ? X(e.error) : (sw.selected = null, Ow(), tT(), X(e.text));
				break;
			}
			case "buy-supply": {
				let e = Gb(q, r);
				e.error ? X(e.error) : (Ow(), tT(), X(e.text));
				break;
			}
			case "use-supply":
				$(() => Kb(q, r));
				break;
			case "supply-bag":
				Y = null, mw = "bag", gw = "supplies", tT();
				break;
			case "music-toggle":
				Tw.toggle(), Ew();
				break;
			case "month":
				if (Y === "inner-court") {
					if (q.p.innerCourt?.pending) {
						X("Hãy chọn nhận hoặc từ bỏ nô bộc trước.");
						break;
					}
					pw = !0;
				}
				if (tS(q) || q.notices.length) {
					aT();
					return;
				}
				$(() => sC(q));
				break;
			case "resume":
				aT();
				break;
			case "examination":
				tS(q) || q.notices.length ? aT() : $(() => Xx(q));
				break;
			case "close":
				if (Y === "result") {
					jT();
					break;
				}
				if (Y === "wishing-pool") {
					$(() => mg(q));
					break;
				}
				if (Y === "fashion-skip-confirm") {
					iT("fashion");
					break;
				}
				if (Y === "appearance") {
					iw = null, iT("intro");
					break;
				}
				if (Y === "rewards") {
					$(() => oS(q));
					break;
				}
				Y = null, Q();
				break;
			case "profile":
			case "journal":
			case "settings":
			case "guide":
			case "force":
			case "visit-panel":
				iT(n);
				break;
			case "begin":
				$(() => ov(q));
				break;
			case "entry-story-next":
				$(() => Qx(q));
				break;
			case "reroll":
				iw = null, $(() => $x(q));
				break;
			case "rebirth-shop-open":
				iT("rebirth-shop");
				break;
			case "rebirth-shop-back":
				iT(q.intro ? "intro" : null);
				break;
			case "rebirth-shop-buy": {
				let e = Jm(q);
				if (e.error) {
					X(e.error);
					break;
				}
				Ow(), iT("rebirth-shop"), X("Đã mua Phượng Hoàng Lệnh · Dùng khi nhận thân phận.");
				break;
			}
			case "appearance-open":
				iw = Iv(q), iw && (aw = iw.look.vipFace == null ? "face" : "vipFace", ow = 0, iT("appearance"));
				break;
			case "appearance-tab":
				iw && (aw = r, ow = 0, Q(), PC(`[data-action="appearance-tab"][data-id="${r}"]`)?.focus({ preventScroll: !0 }));
				break;
			case "appearance-pick":
				Bv(iw, t.dataset.part, r === "none" ? null : Number(r)) && (Q(), PC(`[data-action="appearance-pick"][data-id="${r}"]`)?.focus({ preventScroll: !0 }));
				break;
			case "appearance-page":
				iw && (ow = Gv(aw, Number(r)).index, Q());
				break;
			case "appearance-cancel":
				iw = null, iT(q.intro ? "intro" : null);
				break;
			case "appearance-random":
				Vv(iw) && (aw = iw.look.vipFace == null ? "face" : "vipFace", ow = 0, Q(), document.querySelector("[data-action=\"appearance-random\"]")?.focus({ preventScroll: !0 }));
				break;
			case "appearance-apply": {
				let e = Hv(q, iw);
				if (e.error) {
					X(e.error);
					break;
				}
				iw = null, Ow(), Y = q.intro ? "intro" : null, tT(), X("Đã lưu diện mạo mới thành công!");
				break;
			}
			case "confirm-force":
				mw = "home", $(() => cS(q, { onComplete: () => YC.record() }), { mayStartLife: !0 });
				break;
			case "choose":
				$(() => lC(q, Number(t.dataset.index)));
				break;
			case "date-finish":
				$(() => jb(q));
				break;
			case "side-choice":
				$(() => Ab(q, r));
				break;
			case "night-tab":
				$(() => Wo(q, r));
				break;
			case "night-outfit":
				$(() => Go(q, t.dataset.type, r || null));
				break;
			case "night-enter":
				$(() => Ko(q));
				break;
			case "secret-next":
				$(() => pr(q));
				break;
			case "secret-choice":
				$(() => yC(q, r));
				break;
			case "night-finish":
				$(() => gC(q));
				break;
			case "lake-tab":
				$(() => Mo(q, r));
				break;
			case "lake-outfit":
				$(() => No(q, t.dataset.type, r || null));
				break;
			case "lake-ambush":
				$(() => Vb(q, r));
				break;
			case "lake-enter":
				$(() => Po(q));
				break;
			case "lake-fish":
				$(() => Fo(q));
				break;
			case "lake-leave":
				$(() => Ro(q));
				break;
			case "lake-reward":
				$(() => hC(q, r));
				break;
			case "story-choice":
				$(() => aC(q, r));
				break;
			case "ack":
				jT();
				break;
			case "accept-female-notice":
				$(() => Zg(q));
				break;
			case "accept-rewards":
				$(() => oS(q));
				break;
			case "accept-dowry":
				$(() => Fc(q));
				break;
			case "accept-adoption-decree":
				$(() => xd(q));
				break;
			case "accept-npc-investiture":
				$(() => ta(q));
				break;
			case "accept-rank-decree":
				$(() => QS(q));
				break;
			case "caro-move":
				$(() => XS(q, Number(t.dataset.index)));
				break;
			case "fashion-accept":
				$(() => Ka(q));
				break;
			case "fashion-tab":
				$(() => qa(q, r));
				break;
			case "fashion-page":
				if (q.fashion?.phase === "dress") {
					let e = q.fashion.wardrobeType;
					dw.pages[e] = Ov(q, Number(r)).page, Q(), PC("#modal-root [data-action=\"fashion-page\"]:not(:disabled)")?.focus({ preventScroll: !0 });
				}
				break;
			case "fashion-outfit":
				$(() => Ja(q, t.dataset.type, r || null));
				break;
			case "fashion-enter":
				$(() => Xa(q));
				break;
			case "fashion-praise":
				$(() => Za(q));
				break;
			case "fashion-next":
				$(() => Qa(q, Number(r)));
				break;
			case "fashion-skip":
				["scene", "awards"].includes(q.fashion?.phase) && iT("fashion-skip-confirm");
				break;
			case "fashion-skip-cancel":
				iT("fashion");
				break;
			case "fashion-skip-confirm":
				Y === "fashion-skip-confirm" && $(() => $a(q));
				break;
			case "fashion-claim":
				$(() => _C(q));
				break;
			case "fashion-leave":
				$(() => io(q));
				break;
			case "festival-accept":
				$(() => ux(q));
				break;
			case "festival-robe":
				$(() => dx(q, r));
				break;
			case "festival-tab":
				$(() => fx(q, r));
				break;
			case "festival-jewelry":
				$(() => px(q, r || null));
				break;
			case "festival-enter":
				$(() => mx(q));
				break;
			case "festival-wish": {
				let e = hx(q);
				e?.error ? X(e.error) : (Ow(), xT?.refresh());
				break;
			}
			case "festival-draw":
				$(() => gx(q));
				break;
			case "festival-leave":
				$(() => _x(q));
				break;
			case "guqin-finish":
				$(() => JS(q));
				break;
			case "caro-finish":
				$(() => ZS(q));
				break;
			case "unequip-pet":
				$(() => $S(q));
				break;
			case "accept-decree":
				$(() => IS(q, r));
				break;
			case "child-profile":
				bw = r, iT("child-profile");
				break;
			case "people-tab":
				hw = r, tT(), PC("#tab-" + r)?.focus({ preventScroll: !0 });
				break;
			case "activity": {
				let e = $(() => xS(q, r));
				!e?.error && typeof e?.title == "string" && typeof e?.text == "string" && X(e.title + " · " + e.text);
				break;
			}
			case "craft-picker":
				iT("craft-picker");
				break;
			case "tea-begin":
				$(() => SS(q));
				break;
			case "tea-catch-start":
				$(() => lb(q));
				break;
			case "tea-pack":
				$(() => ub(q));
				break;
			case "sister-choice":
				$(() => Zt(q, r));
				break;
			case "adoption-choice":
				$(() => bd(q, r));
				break;
			case "embroider":
				$(() => CS(q));
				break;
			case "flip-card":
				$(() => DS(q, +t.dataset.index));
				break;
			case "memory-next":
				$(() => kS(q));
				break;
			case "location":
				bw = r, iT("location");
				break;
			case "inner-shortcut":
				if (q.p.role !== "consort" || q.p.rank < 6) break;
				if (tS(q)) {
					aT();
					break;
				}
				if (!mh(q)) {
					gh(q), Ow(), aT();
					break;
				}
				if (!vh(q)) break;
				bw = q.p.palace, J = {
					screen: "map",
					page: 0,
					servant: null,
					task: null,
					target: null
				}, iT("inner-court");
				break;
			case "inner-open":
				mh(q, r) && vh(q) && !tS(q) && (J = {
					screen: "map",
					page: 0,
					servant: null,
					task: null,
					target: null
				}, iT("inner-court"));
				break;
			case "inner-location":
				iT("location");
				break;
			case "inner-detail":
				r && (J.servant = r), J.screen = "detail", Q();
				break;
			case "inner-map":
			case "inner-staff":
			case "inner-recruit":
				J.screen = n.slice(6), Q();
				break;
			case "inner-page":
				J.page = Math.max(0, Number(r) || 0), Q();
				break;
			case "inner-train":
			case "inner-dismiss":
			case "inner-tasks":
				r && (J.servant = r), J.screen = n.slice(6), Q();
				break;
			case "inner-targets":
				r && (J.task = r, J.targetPages = {}, J.targetGender = null), J.screen = "targets", Q();
				break;
			case "inner-target-tab":
				["male", "female"].includes(r) && (J.targetGender = r, Q());
				break;
			case "inner-target-page": {
				let { gender: e } = Qh(q, J);
				(J.targetPages ??= {})[e] = Math.max(0, Number(r) || 0), Q();
				break;
			}
			case "inner-target":
				if (B(q) && J.task !== "punish") {
					$(() => Pu(q, J.servant, r, J.task));
					break;
				}
				["plot", "punish"].includes(J.task) ? (J.target = r, J.screen = J.task, Q()) : AT("flatter", r);
				break;
			case "inner-send-punish":
				B(q) ? $(() => Pu(q, J.servant, J.target, "punish", r)) : AT("punish", J.target, r);
				break;
			case "inner-send-plot":
				AT("plot", J.target, r);
				break;
			case "inner-draw": {
				let e = Ch(q);
				if (e.error) {
					X(e.error);
					break;
				}
				J.screen = "recruit", Ow(), tT();
				break;
			}
			case "inner-accept-recruit":
			case "inner-reject-recruit": {
				let e = wh(q, n === "inner-accept-recruit");
				if (e.error) {
					X(e.error);
					break;
				}
				J.servant = e.servant.id, J.screen = n === "inner-accept-recruit" ? "detail" : "recruit", J.page = Math.max(0, Math.floor((q.p.innerCourt.staff.length - 1) / 3)), Ow(), tT(), X(e.text);
				break;
			}
			case "inner-reward":
			case "inner-upgrade":
			case "inner-train-stat":
			case "inner-confirm-dismiss": {
				let e = n === "inner-train-stat" ? "train" : n === "inner-confirm-dismiss" ? "dismiss" : n.slice(6), t = Eh(q, ["train", "dismiss"].includes(e) ? J.servant : r, e, r);
				if (t.error) {
					X(t.error);
					break;
				}
				J.servant = ["train", "dismiss"].includes(e) ? J.servant : r, J.screen = e === "dismiss" ? "staff" : "detail", Ow(), tT(), X(t.text);
				break;
			}
			case "wish-open":
				uw = 0, $(() => vC(q));
				break;
			case "wish-browse":
				uw = 0, $(() => dg(q));
				break;
			case "wish-select":
				$(() => fg(q, r));
				break;
			case "wish-confirm":
				$(() => pg(q));
				break;
			case "wish-leave":
				$(() => mg(q));
				break;
			case "wish-page":
				uw = Number(r) || 0, Q();
				break;
			case "visit-location":
				$(() => pS(q, r))?.error || (mw = "map", Y = "visit-panel", tT());
				break;
			case "wander":
				$(() => mS(q));
				break;
			case "gift-picker":
				bw = r, iT("gift");
				break;
			case "give-pouch":
				$(() => hS(q, t.dataset.npc, "gift", r));
				break;
			case "bag-type":
				gw = r, vw === "otherworldly" && !["robe", "hair"].includes(r) && (vw = "all"), nT(!0);
				break;
			case "bag-page":
				cw[gw] = Number(r), nT(!0);
				break;
			case "hairstyle": {
				let e = $s(q, Number(r));
				e.error ? X(e.error) : (Ow(), tT(), X("Đã đổi sang tóc " + ei[Number(r)].name));
				break;
			}
			case "legacy-type":
				yw = r, tT();
				break;
			case "item":
				bw = r, iT("item");
				break;
			case "equip": {
				let e = pC(q, r);
				e.error ? X(e.error) : (Ow(), Y = null, tT(), X((M(r).type === "pet" ? "Đang đi cùng " : "Đã mặc ") + M(r).name));
				break;
			}
			case "unequip":
				q.p.appearance.ornament = null, Ow(), Y = null, tT();
				break;
			case "open-chest":
				kT(r, t);
				break;
			case "interact":
				$(() => hS(q, r, t.dataset.kind));
				break;
			case "treat": {
				let e = $(() => wS(q));
				!e?.error && typeof e?.title == "string" && typeof e?.text == "string" && X(e.title + " · " + e.text);
				break;
			}
			case "reborn":
				mw = "home", $(() => qx(q), { mayStartLife: !0 });
				break;
			case "paint-tool":
				xw = r, Q();
				break;
			case "undo-paint":
				q.exam.strokes.pop(), Ow(), Q();
				break;
			case "clear-paint":
				q.exam.strokes = [], Ow(), Q();
				break;
			case "submit-paint": {
				let e = q.exam;
				if (!e || t.disabled) break;
				t.disabled = !0, t.textContent = "Đang chấm tranh…", requestAnimationFrame(() => setTimeout(() => {
					if (!(q.exam !== e || !t.isConnected)) try {
						let t = Hs(e.subject, e.strokes);
						$(() => LS(q, t.similarity, t));
					} catch {
						q.exam === e ? X("Chưa nộp được bài. Nét vẽ vẫn còn, hãy thử lại.") : (aT(!1), tT());
					} finally {
						t.isConnected && (t.disabled = !1, t.textContent = "Nộp tranh · Chấm điểm");
					}
				}, 0));
				break;
			}
		}
	}
}), document.addEventListener("input", (e) => ww.input(e)), document.addEventListener("change", (e) => {
	e.target.id === "rarity-filter" && (vw = e.target.value, rT(), nT()), e.target.id === "owned" && (_w = e.target.checked, rT(), nT()), e.target.id === "brush-size" && (Sw = +e.target.value);
}), document.addEventListener("keydown", (e) => {
	if (e.target.closest?.("[role=tablist].people-tabs") && [
		"ArrowLeft",
		"ArrowRight",
		"Home",
		"End"
	].includes(e.key)) {
		e.preventDefault();
		let t = [
			"male",
			"female",
			"children"
		];
		hw = e.key === "Home" ? t[0] : e.key === "End" ? t[2] : t[(t.indexOf(hw) + (e.key === "ArrowRight" ? 1 : 2)) % 3], tT(), PC("#tab-" + hw)?.focus();
		return;
	}
	if (e.key === "Escape" && Y && (Y === "result" ? jT() : Y === "wishing-pool" ? $(() => mg(q)) : Y === "appearance" ? (iw = null, iT("intro")) : (Y = null, Q())), e.key === "Tab" && Y) {
		let t = [...document.querySelectorAll(Y === "inner-court" ? "#modal-root button:not(:disabled),#modal-root input,#modal-root select,#modal-root a[href],.bottom-nav button:not(:disabled)" : "#modal-root button:not(:disabled),#modal-root input,#modal-root select,#modal-root a[href]")];
		if (!t.length) return;
		let n = t[0], r = t.at(-1);
		e.shiftKey && document.activeElement === n ? (e.preventDefault(), r.focus()) : !e.shiftKey && document.activeElement === r && (e.preventDefault(), n.focus());
	}
}), queueMicrotask(async () => {
	await YC.bootstrap(), qC || (qC = !0, aT(!1, !1)), tT(), Ow();
});
function MT() {
	return Z_(q, sw);
}
function NT() {
	return `<p class="tip">Quà bánh dùng biếu tặng người trong cung để giảm Đố kỵ. Mỗi lồng thú mở một lần. Dịch Dung đan thay đổi gương mặt ngẫu nhiên, chữa hủy dung; mỗi lần uống dùng 1 viên. Đồ vật chỉ thuộc kiếp hiện tại.</p><div class="supply-list">${Ve.filter((e) => q.p.supplies[e.id] > 0).map((e) => `<article class="supply-card"><img src="${e.asset}" alt="${e.name}"><div><h3>${e.name} ×${q.p.supplies[e.id]}</h3>${oT(e.id)}<p>${e.description}</p>${K(e.useLabel, "use-supply", "primary", `data-id="${e.id}"`)}</div></article>`).join("") || "<div class=\"empty\">Chưa có đồ vật. Ghé Kỳ trân các để chọn một món.</div>"}</div>${N(q) ? "" : K("Đến Kỳ trân các", "shop", "subtle full")}`;
}
async function PT(e) {
	clearTimeout(KC);
	let t = ++GC;
	Y = e, BC = null, VC = "", Q();
	try {
		await YC.flushRanking().catch(() => {});
		let n = await Ly(e === "online-stats" ? "/stats" : "/leaderboard?board=" + WC);
		Y === e && t === GC && (BC = n, e === "online-leaderboard" && n.nextResetAt && (KC = setTimeout(() => {
			Y === e && PT(e);
		}, Math.max(1e3, n.nextResetAt - Date.now() + 100))));
	} catch (e) {
		t === GC && (VC = e.message);
	}
	Y === e && t === GC && Q();
}
document.addEventListener("click", async (e) => {
	let t = e.target.closest("[data-action]");
	if (!t || t.disabled) return;
	let n = t.dataset.action;
	try {
		n === "online-account" && (UC = !1, HC = !1, iT("account")), (n === "account-register-mode" || n === "account-login-mode") && (HC = n === "account-register-mode", iT("account")), n === "account-reauth" && (UC = !0, HC = !1, iT("account")), (n === "online-leaderboard" || n === "online-stats") && await PT(n), n === "leaderboard-tab" && [
			"status",
			"longevity",
			"fashion"
		].includes(t.dataset.id) && (WC = t.dataset.id, await PT("online-leaderboard")), n === "online-donate" && iT("online-donate"), n === "online-updates" && (iT("online-updates"), zC.markSeen(), RT()), n === "cloud-save" && (t.disabled = !0, await YC.flush(), X(YC.info().status), Q()), n === "cloud-check" && (t.disabled = !0, await YC.checkSync({ compare: !0 }), Q()), n === "cloud-keep-local" && (t.disabled = !0, await YC.useLocal(), tT(), X(YC.info().status)), n === "cloud-choose-online" && (t.disabled = !0, await YC.useCloud({ choose: !0 }), Y = null, tT(), aT(!0, !1)), n === "cloud-reload" && (t.disabled = !0, await YC.useCloud(), Y = null, tT(), aT(!0, !1)), n === "account-logout" && (t.disabled = !0, await YC.logout(), Y = null, mw = "home", tT(), aT(!0, !1));
	} catch (e) {
		X(e.message), t.disabled = !1, n.startsWith("cloud-") && Q();
	}
}), document.addEventListener("submit", qv({
	authenticate: (...e) => YC.authenticate(...e),
	onSuccess: () => {
		UC = !1, HC = !1;
		let e = YC.info();
		Y = e.blocked ? "account" : null, mw = "home", tT(), e.blocked || aT(!0, !1), X(e.status);
	}
}));
function FT(e) {
	return e ? `<figure class="side-portrait"><div class="side-portrait-art">${e.gender === "male" ? `<img src="${da(e)}" alt="${G(e.name)}">` : V(e.appearance, "avatar", "npc-floral-portrait")}</div><figcaption><span>${G(e.role)}</span><strong>${G(e.name)}</strong></figcaption></figure>` : "";
}
function IT(e) {
	let t = q.npcs.find((t) => t.id === (e.npc || e.epilogue?.npc));
	return t ? `<div class="ending-partner">${FT(t)}</div>` : "";
}
function LT() {
	let e = Db(q), t = q.npcs.find((t) => t.id === e?.npc);
	if (!e || !t && !["fire", "bully"].includes(e.kind)) return "";
	let n, r, i;
	if (e.kind === "walk") n = "Lời hẹn dưới hàng liễu", r = `${t.name} đến tìm nàng, muốn cùng nàng ra vườn dạo chơi và tâm sự đôi điều. Nàng có nhận lời không?`, i = K("Nhận lời đi dạo", "side-choice", "primary full", "data-id=\"accept\"") + K("Khước từ lời hẹn", "side-choice", "subtle full", "data-id=\"decline\"");
	else if (e.kind === "gift") n = "Một món quà bất ngờ", r = `${t.name} gửi tới một ${e.gift === "cage" ? "lồng thú kỳ duyên" : e.gift === "jade" ? "rương ngọc" : "rương gấm"}, kèm lời hỏi thăm nàng.`, i = K("Nhận quà · Ghi nhớ tấm lòng", "side-choice", "primary full", "data-id=\"receive\"");
	else if (e.kind === "disfigurement") n = "Linh miêu trong vườn vắng", r = $g(t), i = K("Tiếp tục", "side-choice", "primary full", "data-id=\"continue\"");
	else if (e.kind === "fire") n = "Lửa cháy trong hậu cung", r = "Tiếng kêu cứu đánh thức nàng giữa đêm. Ngọn lửa đã lan đến nơi cất y phục và trang sức.", i = K("Kiểm tra túi đồ", "side-choice", "primary full", "data-id=\"continue\"");
	else {
		let a = e.item ? M(e.item) : null;
		n = "Kẻ trên gây khó dễ", r = `${t ? t.role + " " + t.name : "Một vị phi tần phẩm cấp cao"} chặn đường nàng, đòi ${a ? a.name : e.silver + " bạc"}. “${t ? zt(q, t, "Thứ này {you} cứ giao cho {self}, đừng làm mất thời gian.") : "Thứ này cứ giao cho ta, đừng làm mất thời gian."}”`, i = (a ? `<div class="side-demand">${Im(a)}<strong>${G(a.name)}</strong></div>` : "") + K("Nhẫn nhịn · Giao " + (a ? "món đồ" : e.silver + " bạc"), "side-choice", "primary full", `data-id="give" ${kb(q, e) ? "" : "disabled"}`) + K("Không giao · Giữ lại của mình", "side-choice", "subtle full", "data-id=\"refuse\"");
	}
	return `${Z("CHUYỆN BÊN LỀ TRONG CUNG", n)}${e.kind === "disfigurement" && t?.bond > 50 ? e_(t, V) : FT(t)}<p class="story">${G(r)}</p><div class="choices">${i}</div>`;
}
function RT() {
	let e = zC.unread(), t = PC(".header-buttons [data-action=\"settings\"]"), n = PC("[data-action=\"online-updates\"]");
	for (let r of [t, n]) r && (r.querySelector(".update-dot")?.remove(), e && r.insertAdjacentHTML("beforeend", Zv));
	t?.setAttribute("aria-label", "Menu tài khoản và cộng đồng" + (e ? " · Có cập nhật mới" : "")), n?.setAttribute("aria-label", "Thông báo cập nhật" + (e ? " · Có cập nhật mới" : ""));
}
var zT = !1, BT = 0;
async function VT() {
	if (!(zT || document.hidden || Date.now() - BT < 6e4)) {
		zT = !0, BT = Date.now();
		try {
			let e = await fetch("release.json", {
				cache: "no-store",
				credentials: "omit"
			});
			e.ok && zC.accept(await e.json()) && (Y === "online-updates" && (Q(), zC.markSeen()), RT());
		} catch {} finally {
			zT = !1;
		}
	}
}
window.addEventListener("storage", (e) => {
	e.key === "camtu:last-seen-release" && (zC.syncSeen(), RT());
}), window.addEventListener("focus", VT), document.addEventListener("visibilitychange", () => {
	document.hidden || VT();
}), setInterval(VT, 300 * 1e3), VT();
function HT() {
	let e = PC(".header-buttons [data-action=\"settings\"]");
	if (!e) return;
	let t = YC.info().needsAttention, n = e.querySelector(".save-attention");
	t && !n && e.insertAdjacentHTML("beforeend", "<span class=\"save-attention\" aria-hidden=\"true\">!</span>"), t || n?.remove(), e.title = t ? "Bản lưu cần kiểm tra trong Tài khoản" : "Menu tài khoản và cộng đồng";
}
function UT() {
	let e = YC.info();
	e.loadError && (Y = null, tT()), document.querySelectorAll(".cloud-status").forEach((t) => t.textContent = e.status), HT();
	let t = JSON.stringify([
		e.user?.id,
		e.needsAuth,
		e.conflict?.revision,
		e.blocked
	]);
	t !== JC && (JC = t, (Y === "settings" || Y === "account" && !UC) && Q());
}

;window.__CAMTU__ = {
	getState: () => q,
	getScreen: () => mw,
	getModal: () => Y,
	toast: (msg) => X(msg),
	rerender: () => { tT(); },
	openStudio: () => { Y = "online-donate"; Q(); },
	applyPreset: (preset) => {
		if (!q?.p?.alive || !preset) return { error: "Không thể đổi trang phục lúc này." };
		const inv = new Set(q.p.inventory || []);
		if (preset.robe && inv.has(preset.robe)) {
			const err = yr(q.p, M(preset.robe));
			if (!err) q.p.appearance.robe = preset.robe;
		}
		if (preset.ornament === null) q.p.appearance.ornament = null;
		else if (preset.ornament && inv.has(preset.ornament)) {
			const err = yr(q.p, M(preset.ornament));
			if (!err) q.p.appearance.ornament = preset.ornament;
		}
		if (Number.isInteger(preset.front)) q.p.appearance.front = preset.front;
		if (Number.isInteger(preset.back)) q.p.appearance.back = preset.back;
		if (preset.huadian === null || Number.isInteger(preset.huadian)) q.p.appearance.huadian = preset.huadian;
		Ow(); tT();
		return { ok: true };
	},
	loadState: (nextState) => {
		if (!nextState || !nextState.p || !nextState.legacy) return { error: "Dữ liệu bản lưu không hợp lệ." };
		try {
			q = fC(structuredClone(nextState));
		} catch (err) {
			return { error: err?.message || "Bản lưu không hợp lệ." };
		}
		Y = null;
		Ow(); tT();
		return { ok: true };
	},
	getGameMode: () => localStorage.getItem("camtu-mode") || "classic",
	setGameMode: (mode) => {
		const valid = ["classic", "hardcore", "sandbox"].includes(mode) ? mode : "classic";
		localStorage.setItem("camtu-mode", valid);
		tT();
		return valid;
	},
	grantQuestReward: (d = {}) => window.__CAMTU__.applyDelta({ ...d, kind: "quest" }),
	applyHardcoreTick: () => {
		if (!q?.p?.alive || localStorage.getItem("camtu-mode") !== "hardcore") return false;
		const k = "camtu-hc-tick:" + (q.legacy?.lives || 1);
		if (Number(localStorage.getItem(k)) === q.p.months) return false;
		localStorage.setItem(k, String(q.p.months));
		return window.__CAMTU__.applyDelta({ envy: 2, health: -2, log: "Chế độ Sinh Tử: áp lực hậu cung tăng cao (Đố kỵ +2 · Sức khỏe -2)." }).ok;
	},
	sandboxRefill: () => {
		if (!q?.p?.alive) return { error: "Không thể hồi lúc này." };
		q.p.actions = 5;
		q.p.silver = Math.max(Math.round(q.p.silver || 0), 5000);
		Ow(); tT();
		return { ok: true };
	},
	sandboxUnlockWardrobe: () => {
		if (!q?.p) return { error: "Chưa có nhân vật." };
		const set = new Set(q.p.inventory || []);
		let added = 0;
		for (const item of An) {
			if (["robe", "hair", "pet"].includes(item.type) && !item.pactGiftPet && !set.has(item.id)) {
				set.add(item.id); added++;
			}
		}
		q.p.inventory = [...set];
		Ow(); tT();
		return { ok: true, added };
	},
	applyDelta: (d = {}) => {
		if (!q?.p?.alive) return { error: "Kiếp này đã kết thúc." };
		const p = q.p;
		const actDelta = Math.trunc(Number(d.actions || 0));
		const silDelta = Math.trunc(Number(d.silver || 0));
		if (actDelta < 0 && (p.actions || 0) + actDelta < 0) return { error: "Không đủ thể lực trong tháng." };
		if (silDelta < 0 && (p.silver || 0) + silDelta < 0) return { error: "Không đủ bạc." };
		// Strictly respect fC() integer bounds: actions 0..5, envy 0..100, health 1..100, stats 0..100
		if (actDelta) p.actions = Math.max(0, Math.min(5, Math.trunc((p.actions || 0) + actDelta)));
		if (silDelta) p.silver = Math.max(0, Math.trunc((p.silver || 0) + silDelta));
		if (d.health) p.health = Math.max(1, Math.min(100, Math.trunc((p.health || 0) + Number(d.health))));
		if (d.envy) p.envy = Math.max(0, Math.min(100, Math.trunc((p.envy || 0) + Number(d.envy))));
		if (d.merit) p.merit = Math.max(0, Math.min(100, Math.trunc((p.merit || 0) + Number(d.merit))));
		if (d.reputation) p.reputation = Math.max(0, Math.min(100, Math.trunc((p.reputation || 0) + Number(d.reputation))));
		if (d.favor) p.favor = Math.max(0, Math.min(100, Math.trunc((p.favor || 0) + Number(d.favor))));
		if (d.points && q.legacy) q.legacy.points = Math.max(0, Math.min(1e9, Math.trunc((q.legacy.points || 0) + Number(d.points))));
		for (const k of ["beauty", "intelligence", "art", "speech", "luck", "kindness", "evil"]) {
			if (d[k] && p.stats && typeof p.stats[k] === "number") {
				p.stats[k] = Math.max(0, Math.min(100, Math.trunc(p.stats[k] + Number(d[k]))));
			}
		}
		if (d.log) {
			const cleanLog = String(d.log).replace(/[<>]/g, "").slice(0, 400);
			q.log.push({ month: p.months, text: cleanLog, kind: d.kind || "event" });
		}
		Ow(); tT();
		return { ok: true };
	},
	getHeroHtml: () => q?.p ? V(q.p.appearance, "full") : "",
	previewLookHtml: (override = {}) => q?.p ? V({ ...q.p.appearance, ...override }, "full") : "",
	getCatalogByType: (type = "robe") => An.filter((x) => x.type === type && !x.pactGiftPet).map((x) => ({ id: x.id, name: x.name, rarity: x.rarity, luxury: x.luxury || 0, beauty: x.beauty || 0, art: x.art || 0, owned: !!q?.p?.inventory?.includes(x.id) })),
	tailorExactItem: (id) => {
		if (!q?.p?.alive) return { error: "Kiếp này đã kết thúc." };
		const item = M(id);
		if (!item || !["robe", "hair"].includes(item.type)) return { error: "Vật phẩm không hỗ trợ đặt may." };
		if (q.p.inventory.includes(id)) {
			const err = yr(q.p, item);
			if (err) return { error: err };
			if (item.type === "robe") q.p.appearance.robe = id;
			else q.p.appearance.ornament = id;
			Ow(); tT();
			return { ok: true, alreadyOwned: true, item: { id: item.id, name: item.name } };
		}
		const costs = [120, 180, 280, 420, 560];
		const cost = costs[Math.min(4, Math.max(0, item.rarity || 0))];
		if ((q.p.silver || 0) < cost) return { error: `Cần ${cost} bạc để đặt may riêng "${item.name}".` };
		q.p.silver = Math.max(0, Math.trunc(q.p.silver - cost));
		q.p.inventory.push(id);
		if (Array.isArray(q.legacy?.collection) && !q.legacy.collection.includes(id)) q.legacy.collection.push(id);
		if (!yr(q.p, item)) {
			if (item.type === "robe") q.p.appearance.robe = id;
			else q.p.appearance.ornament = id;
		}
		q.log.push({ month: q.p.months, text: `Đặt may riêng "${item.name}" tại Cẩm Y Họa Các (-${cost} bạc).`, kind: "loot" });
		Ow(); tT();
		return { ok: true, cost, item: { id: item.id, name: item.name } };
	},
	openAppearanceAnytime: () => {
		if (!q?.p?.alive) return { error: "Kiếp này đã kết thúc." };
		iw = Iv(q);
		if (!iw) return { error: "Không thể mở bảng diện mạo lúc này." };
		aw = iw.look.vipFace == null ? "face" : "vipFace";
		ow = 0;
		iT("appearance");
		return { ok: true };
	},
	setCharacterName: (rawName) => {
		if (!q?.p) return { error: "Chưa có nhân vật." };
		const clean = String(rawName || "").replace(/[<>\u0000-\u001f]/g, "").trim().slice(0, 32);
		if (clean.length < 2) return { error: "Tên phải dài ít nhất 2 ký tự." };
		q.p.name = clean;
		Ow(); tT();
		return { ok: true, name: clean };
	},
	applyAppearancePreset: (look = {}) => {
		if (!q?.p?.alive) return { error: "Không thể đổi diện mạo lúc này." };
		const target = iw?.look || q.p.appearance;
		if (look.vipFace != null && Er(look.vipFace)) target.vipFace = look.vipFace;
		else delete target.vipFace;
		if (Number.isInteger(look.face)) target.face = Math.max(0, Math.min(2, look.face));
		if (Number.isInteger(look.front)) target.front = Math.max(0, Math.min(ei.length - 1, look.front));
		if (look.huadian === null || Number.isInteger(look.huadian)) target.huadian = look.huadian;
		if (iw) { Q(); } else { Ow(); tT(); }
		return { ok: true };
	},
	buyGuaranteedPet: (cost = 260) => {
		if (!q?.p?.alive) return { error: "Kiếp này đã kết thúc." };
		if ((q.p.silver || 0) < cost) return { error: `Cần ${cost} bạc để mở Lồng Huyền Thú.` };
		const inv = new Set(q.p.inventory || []);
		const pool = pe.filter((x) => !x.pactGiftPet && !inv.has(x.id));
		if (!pool.length) return { error: "Nàng đã sưu tầm trọn bộ thú cưng rồi!" };
		const picked = pool[Math.floor(Math.random() * pool.length)];
		q.p.silver = Math.max(0, Math.trunc(q.p.silver - cost));
		q.p.inventory.push(picked.id);
		if (Array.isArray(q.legacy?.collection) && !q.legacy.collection.includes(picked.id)) q.legacy.collection.push(picked.id);
		q.log.push({ month: q.p.months, text: `Thương Hội Mặc Ngọc: triệu hồi thành công thú cưng "${picked.name}" (-${cost} bạc).`, kind: "loot" });
		Ow(); tT();
		return { ok: true, pet: { id: picked.id, name: picked.name } };
	},
	getItemInfo: (id) => M(id) || null,
	getWardrobeCounts: () => {
		if (!q?.p) return { robes: 0, totalRobes: 0, hairs: 0, totalHairs: 0, luxury: 0, beauty: 0, art: 0 };
		const inv = new Set(q.p.inventory || []);
		const robe = M(q.p.appearance?.robe);
		const orn = M(q.p.appearance?.ornament);
		return {
			robes: An.filter((x) => x.type === "robe" && inv.has(x.id)).length,
			totalRobes: An.filter((x) => x.type === "robe").length,
			hairs: An.filter((x) => x.type === "hair" && inv.has(x.id)).length,
			totalHairs: An.filter((x) => x.type === "hair").length,
			robeName: robe?.name || "Thanh Bố",
			ornName: orn?.name || "Chưa cài trâm",
			luxury: (robe?.luxury || 0) + (orn?.luxury || 0),
			beauty: (robe?.beauty || 0) + (orn?.beauty || 0),
			art: (robe?.art || 0) + (orn?.art || 0)
		};
	},
	tailorItem: ({ type = "robe", minRarity = 0, maxRarity = 3, cost = 120, label = "Xưởng May Mặc Ngọc" } = {}) => {
		if (!q?.p?.alive) return { error: "Kiếp này đã kết thúc." };
		if ((q.p.silver || 0) < cost) return { error: `Cần ${cost} bạc để đặt may.` };
		const inv = new Set(q.p.inventory || []);
		let pool = An.filter((x) => x.type === type && !x.pactGiftPet && x.rarity >= minRarity && x.rarity <= maxRarity && !inv.has(x.id));
		if (!pool.length) pool = An.filter((x) => x.type === type && !x.pactGiftPet && !inv.has(x.id));
		if (!pool.length) return { error: "Nàng đã sở hữu trọn bộ danh mục này rồi!" };
		const picked = pool[Math.floor(Math.random() * pool.length)];
		q.p.silver = Math.max(0, Math.trunc(q.p.silver - cost));
		q.p.inventory.push(picked.id);
		if (Array.isArray(q.legacy?.collection) && !q.legacy.collection.includes(picked.id)) q.legacy.collection.push(picked.id);
		if (!yr(q.p, picked)) {
			if (type === "robe") q.p.appearance.robe = picked.id;
			else if (type === "hair") q.p.appearance.ornament = picked.id;
		}
		q.log.push({ month: q.p.months, text: `${label}: đặt may thành công "${picked.name}" (-${cost} bạc).`, kind: "loot" });
		Ow(); tT();
		return { ok: true, item: { id: picked.id, name: picked.name, rarity: picked.rarity } };
	},
	randomizeOwnedLook: () => {
		if (!q?.p?.alive) return { error: "Không thể đổi lúc này." };
		const inv = q.p.inventory || [];
		const robes = inv.map((id) => M(id)).filter((x) => x?.type === "robe" && !yr(q.p, x));
		const hairs = inv.map((id) => M(id)).filter((x) => x?.type === "hair" && !yr(q.p, x));
		if (robes.length) q.p.appearance.robe = robes[Math.floor(Math.random() * robes.length)].id;
		if (hairs.length) q.p.appearance.ornament = hairs[Math.floor(Math.random() * hairs.length)].id;
		Ow(); tT();
		return { ok: true };
	}
};
