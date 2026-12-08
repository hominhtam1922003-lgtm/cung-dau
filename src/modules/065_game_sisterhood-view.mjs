var t_ = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), n_ = (e, t, n = "primary") => `<button class="${n} full" data-action="sister-choice" data-id="${t}">${e}</button>`;
function r_(e, t) {
	let n = e.sisterEvent, r = e.npcs.find((e) => e.id === n?.npc);
	if (!n || !r) return "";
	let i = `${e.p.name} · ${r.name}`, a = zt(e, r, "Ở chốn thâm cung, gặp được {you} là duyên của {self}. {Self} mong được cùng {you} kết nghĩa tỷ muội, từ nay phúc họa cùng chia, có được không?");
	if (n.phase === "offer") return `<div class="sister-offer"><p class="eyebrow">${n.kind === "invite" ? "KIM LAN HỮU ƯỚC" : "TÌNH NGHĨA RẠN NỨT"}</p><div class="sister-offer-face">${t(r.appearance, "head")}</div><h2>${n.kind === "invite" ? "Lời kết nghĩa tỷ muội" : "Trở mặt thành thù"}</h2><h3>${t_(r.name)}</h3><p class="story">${n.kind === "invite" ? `“${t_(a)}”` : `Nàng tìm thấy chứng cứ cho thấy ${t_(r.name)}, người từng cùng mình thề nguyền, đang âm thầm tính kế hãm hại mình.`}</p>${n.kind === "invite" ? `<p class="footnote">Đang có ${Ut(e).length}/2 tỷ muội kết nghĩa.</p>${n_("Đồng ý · Cùng đến chùa", "accept")}${n_("Xin khất lời kết nghĩa", "decline", "subtle")}` : n_("Đến sân cung đối chất", "confront")}</div>`;
	if (n.phase === "portrait") return `<article class="kim-lan-scroll"><p class="eyebrow">THẦN PHẬT CHỨNG GIÁM</p><h2>Một lời kim lan</h2><div class="kim-lan-painting"><div class="kim-lan-person kim-lan-player">${t(e.p.appearance, "waist")}</div><div class="kim-lan-person kim-lan-sister">${t(r.appearance, "waist")}</div><div class="kim-lan-seal" aria-label="Kết nghĩa kim lan"><span>Kết nghĩa</span><strong>Kim lan</strong></div></div><p class="kim-lan-names">${t_(i)}</p><p>Phúc cùng hưởng · Họa cùng chia<br>Nguyện giữ trọn tình tỷ muội</p><small>Tháng ${e.p.months % 12 + 1} · Năm ${Math.floor(e.p.months / 12) + 1}</small></article>${n_("Ghi nhớ lời thề · Trở về cung", "finish")}`;
	let o = n.phase === "temple", s = o ? `Trước Thần Phật chứng giám, ${e.p.name} và ${r.name} nguyện kết nghĩa tỷ muội. Từ nay có phúc cùng hưởng, có họa cùng chia, hoạn nạn không rời, chẳng phụ lòng nhau.` : `${e.p.name}: “${Rt(e.p, r, "{Self} coi {you} như tỷ muội ruột thịt, vậy mà {you} lại âm thầm hại {self}!")}”\n${r.name}: “${zt(e, r, "Trong cung này, {self} cũng phải lo đường sống cho mình. Tình nghĩa với {you}, coi như chưa từng có!")}”`;
	return `<div class="sister-cg ${o ? "sister-temple" : "sister-courtyard"}" data-sister-cg><img class="sister-bg" src="assets/v121/kim-lan-${o ? "temple" : "courtyard"}.webp" alt="${o ? "Chùa trong hoàng cung" : "Sân cung lúc chạng vạng"}"><div class="sister-pair"><div class="sister-person first">${t(e.p.appearance, "full")}</div><div class="sister-person second">${t(r.appearance, "full")}</div></div><div class="sister-cg-copy"><h2>${o ? "Đồng hành đến cửa Phật" : "Lời thề tan vỡ"}</h2><p data-sister-text>${t_(s)}</p></div></div><button class="primary full" data-action="sister-choice" data-id="${o ? "vow" : "break"}" data-sister-next>${o ? "Lập lời thề · Kết nghĩa kim lan" : "Đoạn tuyệt · Hủy kết nghĩa"}</button>`;
}
function i_(e, t) {
	let n = e.adoptionChoice, r = e.npcs.find((e) => e.id === n?.npc), i = r?.children?.find((e) => e.id === n?.sourceChild);
	return n ? `<div class="decree-scroll"><p class="eyebrow">ÂN CHỈ TỪ ĐIỆN THỪA THIÊN</p><h2>Một duyên mẫu tử</h2><p class="story">Hoàng đế thương xót nàng không còn khả năng sinh nở, cho nàng lựa chọn một mối duyên mẫu tử để cùng chăm sóc, nuôi dạy đứa trẻ.</p><button class="primary full" data-action="adoption-choice" data-id="royal">Ban hoàng nhi khác</button>${i ? `<div class="godchild-mother">${t(r.appearance, "head")}<p>Tỷ muội <strong>${t_(r.name)}</strong><br>${t_(_l(i) + " " + i.name)}</p></div><button class="primary full" data-action="adoption-choice" data-id="godchild">Làm mẫu thân đỡ đầu con của ${t_(r.name)}</button>` : "<p class=\"footnote\">Chưa có tỷ muội kết nghĩa phù hợp để gửi con đỡ đầu. Nàng vẫn có thể lĩnh chỉ nhận hoàng nhi làm con nuôi.</p>"}</div>` : "";
}
function a_(e) {
	let t = e.querySelector("[data-sister-cg]"), n = t?.querySelector("[data-sister-text]"), r = e.querySelector("[data-sister-next]");
	if (!t || !n || !r) return () => {};
	let i = n.textContent, a = Array.from(i), o = matchMedia("(prefers-reduced-motion: reduce)").matches, s = 0, c = 0, l = !1;
	n.setAttribute("aria-label", i), n.textContent = "";
	function u() {
		l = !0, cancelAnimationFrame(s), n.textContent = i, t.classList.add("cg-complete");
	}
	function d(e) {
		c ||= e;
		let t = Math.floor((e - c) / 30);
		n.textContent = a.slice(0, t).join(""), t >= a.length ? u() : s = requestAnimationFrame(d);
	}
	function f(e) {
		l || (e.preventDefault(), e.stopImmediatePropagation(), u());
	}
	return o ? u() : s = requestAnimationFrame(d), r.addEventListener("click", f, !0), () => {
		cancelAnimationFrame(s), r.removeEventListener("click", f, !0);
	};
}
