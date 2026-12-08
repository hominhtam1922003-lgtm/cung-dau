var Jh = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), Yh = (e, t, n = "primary") => `<button class="${n} full" data-action="favored-choice" data-id="${t}">${e}</button>`;
function Xh(e, t) {
	let n = e.favoredRoute?.scene;
	if (!n) return "";
	let r = e.favoredRoute, i = e.npcs.find((e) => e.id === "emperor"), a = e.npcs.find((e) => e.id === "prince"), o = is(e);
	if (o) return `<article class="favored-cg" data-favored-cg>
  <img class="favored-garden" src="assets/secret45/garden.webp" alt="Sân vườn trong cung điện">
  <header class="favored-heading"><span>YÊU PHI HOẠ QUỐC</span><h2>${n.kind === "fashion" ? "Ngự giá ghé thăm" : n.kind === "pregnancy" ? "Tin vui trong viện" : "Vì nàng điều tra"}</h2></header>
  <div class="favored-stage"><div class="favored-player">${t(e.p.appearance, "full")}</div><img class="favored-emperor ${n.step === 0 ? "arriving" : ""}" src="assets/v51/emperor-back.webp" alt="Hoàng đế tiến vào từ phía dưới"></div>
  <section class="favored-dialogue"><h3>${Jh(o[0])}</h3><div class="favored-copy"><p class="favored-full-line">${Jh(o[1])}</p><p data-favored-line aria-hidden="true">${Jh(o[1])}</p></div></section>
  <footer class="favored-actions" data-favored-actions>${Yh("Tiếp tục", "next")}</footer>
 </article>`;
	let s, c, l, u = i;
	if (n.kind === "first") s = "Hoàng đế triệu kiến", c = `Nội thị mang thánh chỉ đến viện: đêm nay, hoàng đế ${i.name} muốn gặp ${e.p.name}. Nàng hãy chuẩn bị y phục để tiến vào tẩm điện.`, l = Yh("Nhận lời · Chọn y phục", "accept");
	else if (n.kind === "rebellion") s = "Thân vương làm phản", u = a, c = `Tin cấp báo truyền tới hậu cung. Thân vương ${a.name} đem quân vây kinh thành, binh đao đã nổi lên ngoài cửa điện. Số phận hoàng triều sắp được định đoạt…`, l = Yh("Nghe tin trong cung", "next");
	else if (n.kind === "usurpation") s = "Ngôi báu đổi chủ", c = `Tiên đế ${r.emperor} đã băng hà. ${r.usurper} đăng cơ, cho nàng lựa chọn số phận ở tân triều.`, l = Yh("Ở lại làm phi tần", "consort") + Yh("Tuẫn táng theo tiên đế", "sacrifice") + Yh("Vào chùa làm ni cô", "temple");
	else if (n.kind === "revenge") s = "Báo thù cho tiên đế", c = `Một cơ hội tiếp cận ${r.usurper} xuất hiện. Nhớ đến tiên đế ${r.emperor}, nàng có muốn liều mình ám sát tân đế? Nếu bị phát giác, án tử sẽ không ai cứu được.`, l = Yh("Ám sát tân đế", "assassinate") + Yh("Bỏ qua · Tiếp tục sống", "skip");
	else if (n.kind === "heir") return `<article class="favored-question"><span class="eyebrow">TÂN QUÂN KẾ VỊ</span><h2>Chọn người nối ngôi</h2><p class="story">Nàng đã báo thù cho tiên đế. Hãy chọn một người kế vị, rồi nhận ngôi Hoàng Thái hậu.</p><div class="favored-heirs">${e.p.children.filter((e) => e.gender === "Hoàng tử" && e.alive !== !1 && !e.consortChild).map((t) => {
		let n = vi(t);
		return `<button data-action="favored-choice" data-id="${Jh(t.id)}"><img src="${pd(e, t)}" width="76" height="90" alt="${Jh(t.name)}"><span><small>Con trai của nàng</small><strong class="aptitude-${n.id}">${Jh(t.name)}</strong><span class="child-aptitude aptitude-${n.id}">Tư chất · ${n.name}</span></span></button>`;
	}).join("")}</div>${Yh("Phò tá một hoàng tử khác", "other", "subtle")}</article>`;
	return `<article class="favored-question"><span class="eyebrow">YÊU PHI HOẠ QUỐC</span><h2>${s}</h2><figure class="favored-portrait"><img src="${da(u)}" alt="${Jh(u.name)}"><figcaption><small>${Jh(u.role)}</small><strong>${Jh(u.name)}</strong></figcaption></figure><p class="story">${Jh(c)}</p><div class="favored-actions">${l}</div></article>`;
}
function Zh(e) {
	let t = e.querySelector("[data-favored-cg]");
	if (!t) return () => {};
	let n = t.querySelector("[data-favored-line]"), r = Array.from(n.textContent), i = t.querySelector("[data-favored-actions]"), a, o = 0, s = !1, c = () => {
		s = !0, clearInterval(a), n.textContent = r.join("");
	}, l = (e) => {
		s || (e.preventDefault(), e.stopImmediatePropagation(), c());
	};
	return n.textContent = "", i.addEventListener("click", l, !0), matchMedia("(prefers-reduced-motion: reduce)").matches ? c() : a = setInterval(() => {
		document.hidden || (n.textContent = r.slice(0, ++o).join(""), o >= r.length && c());
	}, 28), () => {
		clearInterval(a), i.removeEventListener("click", l, !0);
	};
}
