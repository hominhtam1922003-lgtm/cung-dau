var iy = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), ay = (e, t, n = "primary full", r = "") => `<button class="${n}" data-action="${t}" ${r}>${e}</button>`;
function oy(e, t) {
	let n = e.lake;
	return `<div class="lake-scene" aria-label="Nàng đứng trên thuyền bên bóng lưng hoàng đế"><img class="lake-background" src="assets/v51/imperial-lake-boat.webp" alt="Thuyền gỗ trên hồ sen trong ngự uyển"><div class="lake-player">${t(n.playerLook || {
		...e.p.appearance,
		robe: n.robe,
		ornament: n.ornament
	}, "fitting")}</div><img class="lake-emperor" src="assets/v51/emperor-back.webp" alt="Hoàng đế đứng ngắm hồ, nhìn từ phía sau"><span class="lake-scene-seal">NGỰ UYỂN · DU HỒ</span></div>`;
}
function sy(e, { character: t, itemArt: n }) {
	let r = e.lake;
	if (!r) return "";
	let i = `<header class="lake-heading"><span class="eyebrow">NGỰ UYỂN · ${iy(e.npcs.find((e) => e.id === "emperor").name)}</span><h2>${r.phase === "ambush" ? "Thích khách trên hồ" : r.phase === "dress" ? "Y phục du hồ" : r.phase === "fishing" ? "Buông câu bên người" : "Một chuyến du hồ"}</h2></header>`;
	if (r.phase === "dress") {
		let a = r.wardrobeType, o = M(r.robe), s = M(r.ornament), c = a === "robe" ? r.robe : r.ornament;
		return `<article class="event-outfit-panel lake-dressing">${i}<div class="festival-fitting"><div class="festival-fitting-person">${t({
			...e.p.appearance,
			robe: r.robe,
			ornament: r.ornament
		}, "fitting")}</div><div class="festival-fitting-label"><span>${Un[o.rarity]}</span><h3>${iy(o.name)}</h3><p>${s ? iy(s.name) : "Không đeo trang sức"}</p></div></div><div class="festival-dress-tabs">${["robe", "hair"].map((e) => ay(e === "robe" ? "Y phục" : "Trang sức", "lake-tab", e === a ? "selected" : "", `data-id="${e}"`)).join("")}</div><p class="festival-wardrobe-note">Chọn y phục và trang sức đã có trong tủ.</p><div class="festival-wardrobe">${a === "hair" ? ay("<strong>Không đeo</strong>", "lake-outfit", `festival-robe ${c === null ? "selected" : ""}`, "data-type=\"hair\"") : ""}${ko(e, a).map((e) => ay(`${n(e)}<strong>${iy(e.name)}</strong>`, "lake-outfit", `festival-robe ${a === "hair" ? "festival-hair" : ""} ${c === e.id ? "selected" : ""}`, `data-id="${e.id}" data-type="${a}" aria-pressed="${c === e.id}"`)).join("")}</div><footer class="event-outfit-actions">${ay("Lên thuyền cùng hoàng đế", "lake-enter")}${ay("Xin hẹn dịp khác", "lake-leave", "subtle full")}</footer></article>`;
	}
	if (r.phase === "ambush") return `<article class="lake-trip lake-ambush">${i}<div class="lake-danger-scene">${oy(e, t)}<span class="lake-danger-seal">NGUY CẤP · HỘ GIÁ</span></div><p class="lake-dialogue">Một đoàn thích khách nguy hiểm trồi lên từ dưới mặt nước, muốn ám sát hoàng đế. Tiếng binh khí vang lên giữa sóng nước. Nàng sẽ lựa chọn thế nào?</p><div class="lake-actions">${ay("Tìm chỗ ẩn nấp, lo cho mình trước", "lake-ambush", "subtle full", "data-id=\"hide\"")}${ay("Lao ra cứu giá", "lake-ambush", "primary full", "data-id=\"rescue\"")}</div></article>`;
	if (r.phase === "cruise") return `<article class="lake-trip">${i}${oy(e, t)}<p class="lake-dialogue">Gió nhẹ lướt qua mặt hồ. Hoàng đế nghiêng người hỏi: “Nàng có muốn cùng trẫm câu cá không?”</p><div class="lake-actions">${ay("Đồng ý · Câu cá 30 giây", "lake-fish")}${ay("Chỉ ngắm hồ rồi cáo lui", "lake-leave", "subtle full")}</div></article>`;
	if (r.phase === "reward") {
		let n = bo(r.game), a = yo(r.game);
		return `<article class="lake-trip lake-reward">${i}${oy(e, t)}<div class="lake-stars" aria-label="${n} trên 5 sao">${"★".repeat(n)}<span>${"☆".repeat(5 - n)}</span></div><p class="lake-score">${a}/100 điểm</p><p class="lake-dialogue">${n >= 4 ? "“Nàng khéo tay lắm! Hôm nay khiến trẫm rất vui. Nàng muốn được ban thưởng điều gì?”" : "“Được ngồi bên hồ thư thái thế này cũng đã là một niềm vui. Lần sau lại cùng trẫm thử nhé.”"}</p><div class="lake-actions">${n >= 4 ? ay(`Nhận 1 ${n === 5 ? "rương ngọc" : "rương gấm"}`, "lake-reward", "primary full", "data-id=\"chest\"") + (Ao(e) ? ay("Ở bên hoàng đế đêm nay", "lake-reward", "primary full", "data-id=\"night\"") : "") : ay("Cáo lui · Khép buổi du hồ", "lake-leave")}</div></article>`;
	}
	let a = r.game;
	return `<article class="lake-trip lake-fishing">${i}<div class="fishing-hud"><span>Còn <b data-fish-time>${Math.ceil((po - a.elapsed) / 1e3)}</b>s</span><span>Đã câu <b data-fish-caught>${a.marks.filter((e) => e > 0).length}</b>/10 cá</span><button data-fish-pause aria-label="Tạm dừng câu cá"><svg viewBox="0 0 14 16" width="14" height="16" aria-hidden="true"><path fill="#793e49" d="M1 1h4v14H1zm8 0h4v14H9z"/></svg></button></div><div class="fishing-signal" data-fish-signal data-state="ready" role="status" aria-live="polite"><strong data-fish-state>Sẵn sàng buông câu</strong><span class="fishing-feedback">Dừng con lăn đúng ô vàng nhỏ ở giữa thanh.</span><div class="fishing-track" data-fish-track aria-label="Thanh câu cá"><span class="fishing-target" style="left:${ho.min}%;width:${ho.max - ho.min}%"></span><i class="fishing-roller" data-fish-roller style="left:100%"></i></div></div><div class="fishing-water">${oy(e, t)}<div class="fishing-float" data-fish-float><i></i><b></b></div><div class="fishing-overlay"><strong data-fish-title>Canh đúng ô vàng để câu cá</strong><p>Mỗi lượt, con lăn đi hết sang trái rồi trở lại phải một lần. Bấm <b>Dừng</b> trong ô vàng giữa thanh mới câu được cá.</p><button class="primary full" data-fish-start>${a.status === "ready" ? "Bắt đầu · 30 giây" : "Tiếp tục câu cá"}</button></div></div><button class="primary full fishing-reel" data-fish-reel disabled>Chờ cá cắn…</button><p class="fishing-hint">Dừng đúng ô vàng · Mỗi lượt chỉ bấm một lần · Sai hoặc hết lượt là trượt</p></article>`;
}
function cy(e, t, { persist: n, complete: r }) {
	let i = t.lake?.game;
	if (!i || t.lake.phase !== "fishing") return () => {};
	if (i.status === "ended") return queueMicrotask(r), () => {};
	let a = vo(i.seed), o = e.querySelector("[data-fish-float]"), s = e.querySelector(".fishing-overlay"), c = e.querySelector("[data-fish-start]"), l = e.querySelector("[data-fish-pause]"), u = e.querySelector("[data-fish-reel]"), d = e.querySelector(".fishing-feedback"), f = e.querySelector("[data-fish-signal]"), p = e.querySelector("[data-fish-state]"), m = e.querySelector("[data-fish-roller]"), h = e.querySelector("[data-fish-track]"), g = 0, _ = 0, v = 0, y = !1, b = !1, x = 0, S = 0, ee = "", C = !1, w = i.marks.filter((e) => e !== null).length, te = "", ne = 100, T = () => i.status === "playing" ? _ + performance.now() - v : i.elapsed;
	function re() {
		e.querySelector("[data-fish-time]").textContent = Math.ceil((po - i.elapsed) / 1e3), e.querySelector("[data-fish-caught]").textContent = i.marks.filter((e) => e > 0).length;
		let t = i.status === "playing", n = a[t ? Co(i) : -1], r = i.marks.filter((e) => e !== null).length;
		r > w && i.elapsed >= S && (ee = "Cá bơi đi rồi. Chờ lượt tiếp nhé!", C = !1, S = i.elapsed + 900), w = r;
		let s = t ? n ? "bite" : i.elapsed < S ? "receipt" : "waiting" : i.status === "paused" ? "paused" : "ready";
		o.hidden = !t, o.style.left = "50%", o.classList.toggle("biting", !!n), o.style.setProperty("--bob", Math.sin(i.elapsed / 200) * 2 + "px"), u.disabled = !n, u.classList.toggle("fish-ready", !!n), u.textContent = n ? "DỪNG CON LĂN" : s === "receipt" ? "Chờ lượt tiếp…" : s === "paused" ? "Đang tạm dừng" : "Chờ cá cắn…", l.disabled = !t;
		let c = n ? go(i.elapsed, n) : ne;
		m.style.left = c + "%", h.dataset.active = String(!!n), h.setAttribute("aria-label", `Con lăn ${Math.round(c)}%, ô vàng từ ${ho.min}% đến ${ho.max}%`), s !== te && (te = s, f.dataset.state = s === "receipt" && !C ? "missed" : s, p.textContent = s === "bite" ? "CANH Ô VÀNG · BẤM DỪNG" : s === "receipt" ? ee : s === "paused" ? "Đã tạm dừng" : s === "ready" ? "Sẵn sàng buông câu" : "Chờ cá cắn…", d.textContent = s === "bite" ? "Chỉ dừng một lần. Trượt ô vàng là mất cá." : s === "receipt" ? "Phao sẽ tự thả xuống cho lượt kế tiếp." : s === "paused" ? "Bấm Tiếp tục câu cá để chơi tiếp." : s === "ready" ? "Canh con lăn vào ô vàng nhỏ ở giữa." : "Chuẩn bị cho lượt con lăn tiếp theo.");
	}
	function ie() {
		b || y || (b = !0, cancelAnimationFrame(g), n(), r());
	}
	function ae() {
		if (!(y || i.status !== "playing")) {
			if (So(i, T()), re(), i.elapsed - x >= 500 && (x = i.elapsed, n()), i.status === "ended") return ie();
			g = requestAnimationFrame(ae);
		}
	}
	function oe() {
		To(i) && (_ = i.elapsed, v = performance.now(), s.hidden = !0, n(), re(), g = requestAnimationFrame(ae));
	}
	function se() {
		if (i.status === "playing") {
			if (Eo(i, T()), cancelAnimationFrame(g), n(), i.status === "ended") return ie();
			s.hidden = !1, e.querySelector("[data-fish-title]").textContent = "Buổi câu cá tạm dừng", c.textContent = "Tiếp tục câu cá", re();
		}
	}
	function ce() {
		if (i.status !== "playing") return;
		let e = wo(i, T());
		e && (C = e.caught, ne = e.position, ee = e.caught ? "Câu được cá! Dừng rất chuẩn!" : "Trượt! Con lăn nằm ngoài ô vàng.", S = i.elapsed + 1e3, w = i.marks.filter((e) => e !== null).length, te = ""), n(), re(), i.status === "ended" && ie();
	}
	let le = (e) => {
		e.code === "Space" && !e.repeat && ![
			"INPUT",
			"TEXTAREA",
			"BUTTON",
			"A"
		].includes(e.target.tagName) && (e.preventDefault(), ce());
	}, ue = () => {
		document.hidden && se();
	};
	return c.addEventListener("click", oe), l.addEventListener("click", se), u.addEventListener("click", ce), document.addEventListener("keydown", le), document.addEventListener("visibilitychange", ue), window.addEventListener("blur", se), window.addEventListener("pagehide", se), re(), () => {
		y || (se(), y = !0, cancelAnimationFrame(g), document.removeEventListener("keydown", le), document.removeEventListener("visibilitychange", ue), window.removeEventListener("blur", se), window.removeEventListener("pagehide", se));
	};
}
