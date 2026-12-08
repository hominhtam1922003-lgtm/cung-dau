var Bm = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), Vm = (e, t, n = "primary full") => `<button class="${n}" data-action="pact-choice" data-id="${t}">${e}</button>`;
function Hm(e) {
	let t = S(e.pactPet || e.pet) || e;
	return `${e.name} (${t.petName})`;
}
function Um(e) {
	let t = S(e.pactPet || e.pet) || e, n = 180 - (t.portraitX || 500);
	return `<svg class="pact-avatar" viewBox="0 0 360 440" preserveAspectRatio="xMidYMin slice" role="img" aria-label="${Bm(e.name)}"><image class="pact-avatar-background" href="assets/dark-pacts/avatar-wine-array.webp" width="360" height="440" preserveAspectRatio="xMidYMid slice"/><image href="${Bm(t.fullBody)}" x="${n}" y="-20" width="1024" height="1536"/></svg>`;
}
function Wm(e, t, n = "child-portrait-large") {
	let r = se(e);
	return r ? `<svg class="pact-child-portrait ${Bm(n)}" preserveAspectRatio="xMidYMid slice" viewBox="${t % 2 * 512} ${Math.floor(t / 2) * 512} 512 512" role="img" aria-label="${Bm(e.name)}"><image href="${r}" width="1024" height="1024"/></svg>` : "";
}
function Gm(e, t) {
	let n = ee(e).scene;
	if (!re(e, n)) return "";
	let r = S(n.pet), i = me(n.pet);
	if (n.kind === "gift") {
		let e = p(n.item);
		return `<article class="pact-warning pact-gift"><h2>Tâm ý của khế ước</h2><div class="pact-gift-giver"><div class="pact-result-avatar">${Um(r)}</div><h3>${Bm(Hm(r))}</h3></div><p class="story">“${d}”</p><div class="pact-gift-item">${Im(e)}<strong>${Bm(e.name)}</strong><span>Xa xỉ 100</span></div>${Vm("Nhận quà", "receive")}</article>`;
	}
	if (n.kind === "transform") return n.phase === "omen" ? `<article class="pact-warning"><span class="eyebrow">ĐÊM KHÔNG TIẾNG ĐỘNG</span><h2>Một cơn lạnh bất chợt</h2><p class="story">Đêm ấy, nàng thấy bồn chồn, lạnh buốt dọc sống lưng. Tẩm điện chợt im bặt. Không một bóng người, không một tiếng bước chân.</p><p class="story">Nàng mở miệng gọi hạ nhân, nhưng cổ họng không phát ra được âm thanh…</p>${Vm("Nhìn vào bóng tối", "enter")}</article>` : `<article class="pact-cg pact-facing-${r.facing} ${n.step > 0 ? "pact-revealed" : ""}" data-pact-cg data-step="${n.step}"><img class="pact-room" src="assets/dark-pacts/chamber.webp" alt="Tẩm điện tĩnh lặng trong đêm"><div class="pact-stage"><div class="pact-cast"><div class="pact-player">${t(e.p.appearance, "ensemble").replace("<svg ", "<svg preserveAspectRatio=\"xMidYMax meet\" ")}</div><img class="pact-beast" src="${i.asset}" alt="${Bm(i.name)}"><img class="pact-human" src="${r.fullBody}" alt="${Bm(r.name)}"></div><div class="pact-flash" aria-hidden="true"></div></div><footer class="pact-dialogue"><strong>${n.step > 0 ? Bm(Hm(r)) : ""}</strong><p data-pact-typewriter>${Bm([
		"Một luồng sáng đen tím bùng lên. Bóng hình nhỏ bé trước mặt bỗng vươn cao giữa màn sương lạnh.",
		"“Những kẻ ngáng đường nàng, ta đã thay nàng thanh lý. Nàng tưởng chút ân tình ấy không cần hồi đáp sao?”",
		"“Ký khế ước với ta. Từ đêm nay, nàng là người của ta.”"
	][Math.min(n.step, 2)])}</p>${n.phase === "choice" || n.step >= 2 ? `<div class="pact-choices">${Vm("Ký khế ước", "accept")}${Vm("Không đồng ý", "refuse", "subtle full")}</div>` : Vm("Tiếp tục", "next", "subtle pact-next")}</footer></article>`;
	if (n.kind === "night") return n.phase === "night" ? `<article class="imperial-night pact-night pact-facing-${r.facing}">${wp({
		player: t(e.p.appearance, "ensemble").replace("<svg ", "<svg preserveAspectRatio=\"xMidYMax meet\" "),
		companion: `<img class="night-emperor pact-night-man" src="${r.fullBody}" alt="${Bm(r.name)}">`,
		name: r.name,
		description: "Một đêm trong tẩm điện u ám",
		room: "assets/dark-pacts/chamber.webp",
		caption: "Một đêm trôi qua",
		hearts: !0,
		castClass: "pact-cast",
		typedCaption: !0
	})}<footer class="event-outfit-actions">${Vm("Tiếp tục", "finish", "subtle full")}</footer></article>` : n.phase === "result" ? `<article class="pact-warning pact-night-result"><h2>${Bm(n.mood)}</h2><figure class="pact-result-person"><div class="pact-result-avatar">${Um(r)}</div><figcaption>${Bm(Hm(r))}</figcaption></figure><p class="story">${Bm(r.name)} ${n.mood === "Bình thường" ? "giữ vẻ bình thản" : "tỏ ra " + n.mood.toLowerCase()} sau đêm vừa qua.</p><p class="story">Sức khỏe −${n.health}${n.bond ? ` · Thiện cảm ${n.bond > 0 ? "+" : ""}${n.bond}` : ""}</p>${n.pregnant ? "<p class=\"story\">Y quan bắt mạch báo nàng đã mang thai. Dấu ấn khế ước khẽ nóng lên.</p>" : ""}${Vm("Tiếp tục", "continue")}</article>` : `<article class="pact-warning pact-invite"><span class="eyebrow">LỜI GỌI TRONG ĐÊM</span><div class="pact-invite-heading"><div class="pact-result-avatar">${Um(r)}</div><h2>${Bm(Hm(r))}</h2></div><p class="story">Dấu ấn khế ước khẽ nóng lên. Một giọng nói truyền đến: “Đến tẩm điện. Ta đang chờ nàng.”</p>${Vm("Nhận lời", "accept")}${Vm("Khước từ", "decline", "subtle full")}</article>`;
	if (n.kind === "slander") {
		let r = e.npcs.find((e) => e.id === n.npc);
		return `<article class="pact-warning"><h2>Lời dèm pha trong cung</h2><div class="pact-slanderer">${t(r?.appearance || e.p.appearance, "head", "npc-floral-portrait")}</div><h3>${Bm(r?.role || "Cung nhân")} ${Bm(n.name)}</h3><p class="story">“Bệ hạ đã lâu không triệu kiến, cái thai ấy từ đâu mà có? Chẳng lẽ trong tẩm điện giấu thứ tà ma nào?”</p>${Vm("Nghe hết lời dèm pha", "continue")}</article>`;
	}
	let a = e.npcs.find((e) => e.id === "emperor");
	return `<article class="pact-warning pact-discovery"><h2>Ma thai bị phát hiện</h2><figure class="pact-result-person"><div class="pact-result-avatar">${a ? `<img src="${Bm(da(a))}" alt="Hoàng đế ${Bm(n.emperor)}">` : ""}</div><figcaption>Hoàng đế ${Bm(n.emperor)}</figcaption></figure><p class="story">${Bm(n.emperor)} phát hiện thai nhi mang tà khí. Trong cơn giận, hoàng đế tru diệt ${Bm(r.name)}, khiến cả linh thú lẫn bóng hình người ấy tan biến.</p><p class="story">“Nàng còn có trẫm. Hãy bỏ ma thai ấy, đừng để tà vật tiếp tục làm hại nàng.”</p>${Vm("Nghe lời · Bỏ ma thai", "abort")}${Vm("Xin giữ lại đứa trẻ", "keep", "subtle full")}</article>`;
}
function Km(e, { complete: t }) {
	if (e.querySelector(".pact-night")) return Tp(e, { complete: () => t("finish") });
	let n = e.querySelector("[data-pact-cg]"), r = e.querySelector("[data-pact-typewriter]");
	if (!n || !r) return () => {};
	let i = matchMedia("(prefers-reduced-motion: reduce)").matches, a = r.textContent, o = !1, s = 0, c, l = [...n.querySelectorAll("button")];
	l.forEach((e) => e.disabled = !0), i || (r.textContent = "");
	function u() {
		o || (r.textContent = a.slice(0, ++s), s < a.length ? c = setTimeout(u, 28) : l.forEach((e) => e.disabled = !1));
	}
	let d = () => {
		o || (i || n.classList.add("pact-animating"), c = setTimeout(() => {
			if (i) {
				l.forEach((e) => e.disabled = !1);
				return;
			}
			u();
		}, i ? 0 : n.dataset.step === "0" ? 3300 : 200));
	};
	return Promise.allSettled([...n.querySelectorAll("img")].map((e) => e.decode())).then(d), () => {
		o = !0, clearTimeout(c);
	};
}
var qm = (e) => e.legacy?.phoenixWrit === !0;
function Jm(e) {
	return !e.intro || !e.p.alive || e.entryStory ? { error: "Chỉ mua trước khi nhận thân phận của kiếp mới." } : qm(e) ? { error: "Nàng đã sở hữu Phượng Hoàng Lệnh cho kiếp này." } : !Number.isSafeInteger(e.legacy.points) || e.legacy.points < 50 ? { error: "Cần đủ 50 điểm luân hồi." } : (e.legacy.points -= 50, e.legacy.phoenixWrit = !0, { ok: !0 });
}
function Ym(e, { title: t, button: n }) {
	let r = qm(e), i = e.intro && e.p.alive && !e.entryStory, a = e.legacy.points >= 50, o = r ? "Đã mua" : "Mua";
	return `<section class="rebirth-shop">${t("MỘT KIẾP PHƯỢNG HOÀNG", "Cửa hàng luân hồi")}
  <div class="rebirth-shop-wallet"><strong>${e.legacy.points}</strong><span>Điểm luân hồi</span></div>
  <div class="rebirth-shop-items" role="list" aria-label="Vật phẩm luân hồi">
   <article class="rebirth-product" role="listitem">
    <div class="rebirth-product-icon"><img src="assets/rebirth-shop/phoenix-writ-v1.webp" width="64" height="64" alt="Lệnh bài phượng hoàng vàng trên nền ngọc đỏ"></div>
    <div class="rebirth-product-info"><h3>Phượng Hoàng Lệnh</h3><p>Nhập cung làm hoàng hậu, sử dụng ngay kiếp kế tiếp</p></div>
    ${n(`<span>${o}</span><b>50 <small>điểm</small></b>`, "rebirth-shop-buy", "primary rebirth-product-buy", `${r || !i || !a ? "disabled " : ""}aria-label="${o} Phượng Hoàng Lệnh, 50 điểm luân hồi"`)}
   </article>
  </div>
  ${n("Trở lại · Một đời mới", "rebirth-shop-back", "subtle full rebirth-shop-back")}
 </section>`;
}
