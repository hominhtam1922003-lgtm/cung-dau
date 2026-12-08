var bp = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), xp = (e, t, n = "primary full", r = "") => `<button class="${n}" data-action="${t}" ${r}>${e}</button>`, Sp = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 21S2 15 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8c0 7-10 13-10 13Z\"/></svg>";
function Cp(e, { character: t, itemArt: n }) {
	let r = e.imperialNight;
	if (!r) return "";
	let i = {
		...e.p.appearance,
		robe: r.robe,
		ornament: r.ornament
	}, a = e.npcs.find((e) => e.id === r.emperor);
	if (r.phase === "contraception") return `<article class="favored-question"><span class="eyebrow">TRƯỚC LẦN TRIỆU KIẾN</span><h2>Tỵ tử thang</h2><p class="story">Tân đế ${bp(a.name)} triệu nàng đến tẩm điện. Nàng có muốn dùng Tỵ tử thang để tránh thai trong lần này không?</p><div class="choices">${xp("Dùng Tỵ tử thang", "night-contraception", "primary full", "data-id=\"yes\"")}${xp("Không dùng · Tiếp tục", "night-contraception", "subtle full", "data-id=\"no\"")}</div></article>`;
	if (r.phase === "dress") {
		let o = r.wardrobeType, s = M(r.robe), c = M(r.ornament), l = o === "robe" ? r.robe : r.ornament;
		return `<article class="event-outfit-panel night-dressing"><header class="lake-heading"><span class="eyebrow">ÂN SỦNG · ${bp(a.name)}</span><h2>Y phục thị tẩm</h2></header><div class="festival-fitting"><div class="festival-fitting-person">${t(i, "fitting")}</div><div class="festival-fitting-label"><span>${Un[s.rarity]}</span><h3>${bp(s.name)}</h3><p>${c ? bp(c.name) : "Không đeo trang sức"}</p></div></div><div class="festival-dress-tabs">${["robe", "hair"].map((e) => xp(e === "robe" ? "Y phục" : "Trang sức", "night-tab", e === o ? "selected" : "", `data-id="${e}"`)).join("")}</div><p class="festival-wardrobe-note">Chọn y phục và trang sức đã có trong tủ.</p><div class="festival-wardrobe">${o === "hair" ? xp("<strong>Không đeo</strong>", "night-outfit", `festival-robe ${l === null ? "selected" : ""}`, "data-type=\"hair\"") : ""}${Vo(e, o).map((e) => xp(`${n(e)}<strong>${bp(e.name)}</strong>`, "night-outfit", `festival-robe ${o === "hair" ? "festival-hair" : ""} ${l === e.id ? "selected" : ""}`, `data-id="${e.id}" data-type="${o}" aria-pressed="${l === e.id}"`)).join("")}</div><footer class="event-outfit-actions">${xp("Đã chọn · Tiến vào tẩm điện", "night-enter")}</footer></article>`;
	}
	return `<article class="imperial-night">${wp({
		player: t(i, "full"),
		companion: `<img class="night-emperor" src="${r.emperor === "prince" || a.portraitIdentity === "prince" ? "assets/v91/prince-back.webp" : "assets/v51/emperor-back.webp"}" alt="Bóng lưng ${r.emperor === "prince" ? "Thân vương" : "hoàng đế"} bên long sàng">`,
		name: a.name,
		description: `Nàng tiến vào tẩm điện, bên dưới là bóng lưng ${r.emperor === "prince" ? "Thân vương" : "hoàng đế"} và long sàng`
	})}<footer class="event-outfit-actions">${xp("Xem kết quả", "night-finish", "subtle full")}</footer></article>`;
}
function wp({ player: e, companion: t, name: n, description: r, room: i = "assets/v58/imperial-bedchamber.webp", caption: a = null, hearts: o = !0, castClass: s = "", typedCaption: c = !1 }) {
	return `<div class="night-scene" data-night-scene aria-label="${bp(r)}"><img class="night-room" src="${bp(i)}" alt="Tẩm điện với long sàng chạm rồng, ánh nến ấm">${s ? `<div class="${bp(s)}">` : ""}<div class="night-player">${e}</div>${t}${s ? "</div>" : ""}<div class="night-curtain night-curtain-left" aria-hidden="true"><img src="assets/v58/crimson-dragon-phoenix.webp" alt=""></div><div class="night-curtain night-curtain-right" aria-hidden="true"><img src="assets/v58/crimson-dragon-phoenix.webp" alt=""></div><div class="night-hearts" aria-hidden="true">${(o ? Array.from({ length: 11 }, (e, t) => `<i style="--heart-x:${12 + t * 29 % 78}%;--heart-delay:${t % 6 * .28}s;--heart-size:${18 + t * 7 % 18}px;--heart-drift:${t % 2 ? 20 : -20}px">${Sp}</i>`) : []).join("")}</div><p class="night-caption"${c ? " data-night-typewriter" : ""}>${a ? bp(a) : "Một đêm ân ái trôi qua,<br>kết quả…"}</p><p class="night-loading" role="status">Đang mở tẩm điện…</p><span class="night-seal">TẨM ĐIỆN · ${bp(n)}</span></div>`;
}
function Tp(e, { complete: t }) {
	let n = e.querySelector("[data-night-scene]");
	if (!n) return () => {};
	let r = !1, i = !1, a = !1, o = 0, s = 0, c = 0, l = window.matchMedia("(prefers-reduced-motion: reduce)").matches, u = n.querySelector("[data-night-typewriter]"), d = u?.textContent || "";
	u && !l && (u.textContent = "");
	function f() {
		r || i || (i = !0, cancelAnimationFrame(o), t());
	}
	function p(e) {
		if (!r) {
			if (s && !document.hidden && (c += Math.min(100, e - s)), s = e, u && !l && (u.textContent = d.slice(0, Math.max(0, Math.floor((c - 5400) / 90)))), c >= (l ? 2500 : 9e3)) return f();
			o = requestAnimationFrame(p);
		}
	}
	function m() {
		a || r || (a = !0, clearTimeout(h), n.classList.add("night-running"), n.classList.toggle("night-reduced", l), o = requestAnimationFrame(p));
	}
	let h = setTimeout(m, 6e3), g = [...n.querySelectorAll("img")];
	Promise.allSettled(g.map((e) => e.decode())).then(m);
	let _ = () => {
		n.classList.toggle("night-paused", document.hidden), s = 0;
	};
	return document.addEventListener("visibilitychange", _), _(), () => {
		r = !0, clearTimeout(h), cancelAnimationFrame(o), document.removeEventListener("visibilitychange", _);
	};
}
