var vv = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), yv = (e, t, n = "primary full", r = "") => `<button class="${n}" data-action="${t}" ${r}>${e}</button>`, bv = (e) => on.find((t) => t.id === e);
function xv(e) {
	return `<header class="fashion-heading"><small>THÁNG 6 · NĂM ${e.year}</small><h2>Lễ hội thời trang<br>cung đình</h2></header>`;
}
function Sv(e, t = null) {
	let n = e.theme, r = n.requirement === "luxury" ? null : bv(n.color), i = r ? `<p class="fashion-color-requirement ${t ? t.color ? "met" : "unmet" : ""}"><i style="--swatch:${r.swatch}"></i> Có màu <b>${r.name}</b>${t ? `<strong>${t.color ? "✓" : "✕"}</strong>` : ""}</p>` : "", a = n.requirement === "color" ? "" : `<p class="fashion-luxury-requirement ${t ? t.luxury ? "met" : "unmet" : ""}">Tổng xa xỉ <b>${Va(n)}</b>${t ? `<strong>${t.total}/200 ${t.luxury ? "✓" : "✕"}</strong>` : ""}</p>`;
	return `<div class="fashion-theme"><span>CHỦ ĐỀ</span><h3>${vv(n.name)}</h3><div class="fashion-requirements">${i}${a}</div></div>`;
}
function Cv(e) {
	return e.split(/(?<=[.!?])\s+/u).map((e, t) => `<span style="--caption-delay:${.35 + t * .8}s">${vv(e)}</span>`).join(" ");
}
function wv(e, t = null) {
	return `<header class="fashion-cg-heading"><small>${t ? "HOA KHÔI LỄ HỘI" : "THÁNG 6 · NĂM " + e.year}</small><h2>${t ? vv(t.name) : "Lễ hội thời trang cung đình"}</h2>${t ? "" : `<p>${vv(e.theme.name)}</p>`}</header>`;
}
function Tv(e) {
	return [{
		id: "player",
		name: e.p.name,
		appearance: e.fashion.playerLook
	}, ...e.fashion.guests];
}
function Ev(e, t, n = null) {
	let r = e.fashion;
	return `<div class="fashion-scene ${n ? "fashion-has-winner" : ""}"><img class="fashion-courtyard" src="assets/fashion31/courtyard.webp" alt="Sân cung đình rộng, trang hoàng đèn lồng và rèm đỏ vàng"><div class="fashion-stage-title">${vv(r.theme.name)}</div>${Tv(e).map((e, r) => {
		let i = +(r < 4), a = [
			13,
			37,
			63,
			87
		][r % 4], o = i ? 50 : 16;
		return `<figure class="fashion-person ${i ? "fashion-back-row" : "fashion-front-row"} ${e.id === "player" ? "fashion-player" : ""} ${n?.id === e.id ? "fashion-chosen" : ""}" style="--person-x:${a}%;--person-bottom:${o}%;--person-height:${i ? 31 : 32}%;--person-width:${i ? 31 : 34}%" aria-label="${vv(e.name)}${e.id === "player" ? " · Người chơi" : ""}">${t(e.appearance, "full")}<figcaption><span>${vv(e.name)}</span></figcaption></figure>`;
	}).join("")}<img class="fashion-emperor" src="assets/v51/emperor-back.webp" alt="Hoàng đế quay lưng, ngồi ngắm hội ở phía trước"><span class="fashion-emperor-label">${vv(e.npcs.find((e) => e.id === "emperor")?.name)}</span></div>`;
}
function Dv(e) {
	let t = eo(e);
	return t.id !== "player" && Ae(e) ? `Hoàng đế ban thưởng cho hoa khôi ${t.name}, nhưng không triệu nàng ấy đến tẩm điện.` : t.id === "player" && no(e) ? `Hoàng đế hài lòng, ban một Rương Ngọc cho hoa khôi ${t.name} rồi cho nàng ${no(e) === "pregnant" ? "trở về viện dưỡng thai" : "trở về viện"}.` : t.age < 18 ? `Hoàng đế hài lòng, ban lời khen cho hoa khôi ${t.name}.` : `Hoàng đế hài lòng, đêm đó mời ${t.name} đến tẩm điện để sủng ái.`;
}
function Ov(e, t = 0) {
	let n = e.fashion?.wardrobeType || "robe", r = [...n === "hair" ? [null] : [], ...Ga(e, n)], i = Math.max(1, Math.ceil(r.length / 3)), a = Math.max(0, Math.min(i - 1, Number.isFinite(t) ? Math.trunc(t) : 0));
	return {
		page: a,
		pages: i,
		total: r.length,
		items: r.slice(a * 3, (a + 1) * 3)
	};
}
function kv(e, { character: t, itemArt: n, wardrobePage: r = 0 }) {
	let i = e.fashion;
	if (!i) return "";
	if (i.phase === "invite") return `<article class="fashion-invitation">${xv(i)}<div class="fashion-invite-art"><img src="assets/fashion31/courtyard.webp" alt="Sân cung đình trang hoàng cho ngày hội"></div><p class="fashion-invite-copy">Xiêm y đã sẵn, sân hội đã mở.<br>Nàng có muốn dự hội cùng các mỹ nhân trong cung?</p>${e.p.role === "maid" ? "<p class=\"fashion-loan-note\">Hệ thống cho bạn mượn ngẫu nhiên <b>5 quần áo, 5 trang sức</b>. Trong lễ hội, cung nữ có thể mượn và mặc đồ xa xỉ &gt;40.</p>" : "<p class=\"fashion-loan-note\">Phối y phục và trang sức trong túi đồ của nàng để đáp ứng chủ đề.</p>"}<footer class="event-outfit-actions">${yv("Tham gia lễ hội", "fashion-accept")}${yv("Không tham gia", "fashion-leave", "subtle full")}</footer></article>`;
	if (i.phase === "dress") {
		let a = Ya(e), o = i.wardrobeType, s = o === "robe" ? i.robe : i.ornament, c = {
			...e.p.appearance,
			robe: i.robe || e.p.appearance.robe,
			ornament: i.ornament
		}, l = Ov(e, r), u = l.items.map((e) => e ? yv(`${n(e, "", { showDetails: !0 })}<strong>${vv(e.name)}</strong>`, "fashion-outfit", `fashion-item ${o === "hair" ? "fashion-jewel" : ""} ${s === e.id ? "selected" : ""}`, `data-id="${e.id}" data-type="${o}" aria-pressed="${s === e.id}" title="${vv(e.name)}"`) : yv("<span class=\"fashion-no-jewel\">—</span><strong>Không đeo</strong>", "fashion-outfit", `fashion-item ${s === null ? "selected" : ""}`, `data-type="hair" aria-pressed="${s === null}"`)).join("");
		return `<article class="fashion-dressing">
   <header class="fashion-dress-heading"><h2>Phối đồ dự hội</h2><small>THÁNG 6 · NĂM ${i.year}</small></header>
   <div class="fashion-dress-preview">
    <div class="fashion-dress-character">${t(c, "fitting")}</div>
    <aside class="fashion-dress-details">${Sv(i, a)}
     <strong class="fashion-fit-status ${a.valid ? "met" : "unmet"}" role="status">${a.valid ? "✓ Đủ điều kiện" : "Chưa đủ điều kiện"}</strong>
     <p class="fashion-wardrobe-note">${i.mode === "loan" ? "Mượn 5 y phục, 5 trang sức. Được mặc xa xỉ trên 40." : "Dùng đồ đang có."} ${i.theme.requirement === "luxury" ? "" : "Màu cần có ở 1 món. "}${i.theme.requirement === "color" ? "" : "Xa xỉ cộng cả 2 món."}</p>
    </aside>
   </div>
   <section class="fashion-closet" aria-label="Tủ đồ dự hội">
    <div class="festival-dress-tabs">${["robe", "hair"].map((e) => yv(e === "robe" ? "Y phục" : "Trang sức", "fashion-tab", e === o ? "selected" : "", `data-id="${e}" aria-pressed="${e === o}"`)).join("")}</div>
    <div class="fashion-wardrobe">${u || "<p class=\"empty\">Chưa có y phục.</p>"}</div>
    <nav class="fashion-pagination" aria-label="Trang tủ đồ">${yv("‹", "fashion-page", "fashion-page-arrow", `data-id="${l.page - 1}" aria-label="Trang trước" ${l.page === 0 ? "disabled" : ""}`)}<span role="status">${o === "robe" ? "Y phục" : "Trang sức"} · <b>${l.page + 1} / ${l.pages}</b></span>${yv("›", "fashion-page", "fashion-page-arrow", `data-id="${l.page + 1}" aria-label="Trang sau" ${l.page === l.pages - 1 ? "disabled" : ""}`)}</nav>
   </section>
   <footer class="event-outfit-actions">${yv("Tham gia", "fashion-enter", "primary full", a.valid ? "" : "disabled")}${yv("Rút lui", "fashion-leave", "subtle full")}</footer>
  </article>`;
	}
	if (i.phase === "scene") return `<article class="fashion-cg">${Ev(e, t)}${Pg(e)}${wv(i)}<div class="fashion-cg-dialogue"><p>${Cv(Ea[i.praiseIndex])}</p></div><footer class="event-outfit-actions">${yv(i.praiseIndex === 2 ? "Nghe xướng danh" : "Nghe tiếp", "fashion-praise")}</footer></article>`;
	if (i.phase === "awards") return Mg(e, t);
	if (i.phase === "winner" && i.skipPaid) return Mv(e, t);
	if (i.phase === "winner") {
		let n = eo(e);
		return `<article class="fashion-cg fashion-cg-winner">${i.ceremony ? jg(e, t, { finished: !0 }) : Ev(e, t, n)}${wv(i, n)}<div class="fashion-cg-dialogue"><p>${Cv(Dv(e))}</p></div><footer class="event-outfit-actions">${yv(n.id === "player" && no(e) ? "Nhận Rương Ngọc · Trở về viện" : n.id === "player" && ro(e) ? "Nhận lời · Tiến vào tẩm điện" : "Khép lại lễ hội", "fashion-claim")}</footer></article>`;
	}
	return "";
}
function Av(e, { complete: t }) {
	let n = e.querySelector("[data-fashion-motion]");
	if (!n) return () => {};
	let r = Number(n.dataset.fashionStep), i = n.dataset.fashionMotion === "depart", a = e.querySelector("[data-action=\"fashion-next\"]"), o = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 100 : 1800, s = !1, c = 0, l = 0, u = 0;
	function d(e) {
		if (!s) {
			if (l && !document.hidden && (u += Math.max(e - l, 0)), l = e, u >= o) {
				a && (a.disabled = !1), i && (s = !0, t(r));
				return;
			}
			c = requestAnimationFrame(d);
		}
	}
	let f = () => {
		n.classList.toggle("fashion-motion-paused", document.hidden), l = 0;
	};
	return document.addEventListener("visibilitychange", f), f(), c = requestAnimationFrame(d), () => {
		s = !0, cancelAnimationFrame(c), document.removeEventListener("visibilitychange", f);
	};
}
function jv(e) {
	return !e.fashion || !["scene", "awards"].includes(e.fashion.phase) ? "" : `<article class="fashion-skip-confirm"><span class="eyebrow">LỄ HOA KHÔI</span><h2>Bỏ qua CG?</h2><p>Nàng muốn dùng <strong>50 bạc</strong> để bỏ qua phần diễn cảnh còn lại?</p><p>Kết quả xếp hạng và phần thưởng vẫn được giữ nguyên.</p><p class="tip">Đang có <b>${e.p.silver} bạc</b></p><div class="choices">${yv("Xác nhận · 50 bạc", "fashion-skip-confirm", "primary full", e.p.silver < 50 ? "disabled" : "")}${yv("Xem tiếp · Không mất bạc", "fashion-skip-cancel", "subtle full")}</div></article>`;
}
function Mv(e, t) {
	let n = e.fashion, r = n.ceremony.order.indexOf(0) + 1, i = _a[r], a = r === 1 && no(e), o = eo(e), s = i.silver ? `+ ${i.silver} bạc` : i.chest ? i.chest === "wood" ? "Hộp gỗ" : "Hộp gấm" : a ? "Rương Ngọc" : "Lời mời đến tẩm điện", c = r === 1 ? a ? "Nhận Rương Ngọc · Trở về viện" : "Nhận lời · Tiến vào tẩm điện" : "Khép lại lễ hội";
	return `<article class="fashion-skip-result"><span class="eyebrow">LỄ HOA KHÔI · NĂM ${n.year}</span><h2>Kết quả của nàng</h2><div class="fashion-result-portrait">${t(n.playerLook, "head")}</div><h3>${vv(e.p.name)}</h3><strong class="fashion-result-rank">${vv(i.title || "Hạng " + r)}</strong><div class="fashion-result-prize">${kg(r)}<div><strong>${vv(i.flower)}</strong><span>${s}</span></div>${i.chest ? Eg(i.chest) : a ? Eg("jade") : ""}</div><p>${r === 1 ? a ? "Hoàng đế ban thưởng rương ngọc cho nàng." : "Hoàng đế mời nàng đến tẩm điện." : `Hoa khôi năm nay là ${vv(o.name)}. Hoa và phần thưởng của nàng đã được nhận.`}</p><p class="small">Đã dùng 50 bạc để bỏ qua CG.</p>${yv(c, "fashion-claim")}</article>`;
}
var Nv = (e, t) => Array.from({ length: e }, (e, n) => ({
	id: n,
	name: `${t} ${n + 1}`
})), Pv = [
	{
		key: "face",
		name: "Gương mặt",
		options: Nv(3, "Dáng mặt")
	},
	{
		key: "eyes",
		name: "Mắt",
		options: Nv(Kr, "Mắt").map((e) => ({
			...e,
			name: Jr[e.id] || qr.find((t) => t.id === e.id)?.name || e.name
		}))
	},
	{
		key: "nose",
		name: "Mũi",
		options: Nv(Wr, "Mũi").map((e) => ({
			...e,
			name: Xr[e.id] || e.name
		}))
	},
	{
		key: "mouth",
		name: "Môi",
		options: Nv(Gr, "Môi").map((e) => ({
			...e,
			name: Yr[e.id] || e.name
		}))
	},
	{
		key: "huadian",
		name: "Hoa điền",
		options: [{
			id: null,
			name: "Không dùng"
		}, ...Zr.map((e, t) => ({
			id: t,
			name: e
		}))]
	},
	{
		key: "front",
		name: "Kiểu tóc",
		options: ei
	}
], Fv = (e) => JSON.stringify([
	e.legacy.lives,
	e.rng,
	e.p.name,
	e.p.appearance
]);
function Iv(e) {
	return !e.intro || !e.p.alive ? null : {
		identity: Fv(e),
		look: { ...e.p.appearance }
	};
}
var Lv = {
	key: "vipFace",
	name: "Mặt VIP",
	options: wr
}, Rv = () => 0;
function zv(e, t) {
	return !!t && [...Pv, Lv].some(({ key: n }) => (t.look[n] ?? null) !== (e.p.appearance[n] ?? null));
}
function Bv(e, t, n) {
	return !e || ![...Pv, Lv].find((e) => e.key === t)?.options.some((e) => e.id === n) ? !1 : (t !== "vipFace" && t !== "front" && delete e.look.vipFace, e.look[t] = n, !0);
}
function Vv(e, t = Math.random) {
	if (!e?.look) return !1;
	let n = { ...e.look };
	for (let { key: n, options: r } of Pv) {
		let i = Math.max(0, Math.min(.999999999, Number(t()) || 0));
		e.look[n] = r[Math.floor(i * r.length)].id;
	}
	let r = Dr(t);
	if (r === null ? delete e.look.vipFace : e.look.vipFace = r, [...Pv, Lv].every(({ key: t }) => e.look[t] === n[t])) {
		if (r !== null) return e.look.vipFace = (r + 1) % wr.length, !0;
		let t = Pv.find((e) => e.key === "eyes").options;
		e.look.eyes = t[(t.findIndex((e) => e.id === n.eyes) + 1) % t.length].id;
	}
	return !0;
}
function Hv(e, t) {
	if (!e.p?.alive) return { error: "Kiếp này đã kết thúc." };
	if (!t?.look || t.identity !== Fv(e)) return { error: "Thân phận đã thay đổi. Hãy mở lại bảng phối diện mạo." };
	if (!Er(t.look.vipFace) || Pv.some((e) => !e.options.some((n) => n.id === (t.look[e.key] ?? null)))) return { error: "Mẫu diện mạo không hợp lệ." };
	if (!zv(e, t)) return { error: "Nàng chưa thay đổi diện mạo." };
	let n = Rv(t);
	if (!Number.isSafeInteger(e.legacy.points) || e.legacy.points < n) return { error: `Cần ${n} điểm luân hồi để xác nhận diện mạo.` };
	let r = { ...e.p.appearance };
	for (let { key: e } of Pv) r[e] = t.look[e] ?? null;
	return t.look.vipFace == null ? delete r.vipFace : r.vipFace = t.look.vipFace, e.legacy.points -= n, e.p.appearance = r, {
		ok: !0,
		cost: n
	};
}
