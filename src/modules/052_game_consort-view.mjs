var ah = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), oh = (e) => e ? `<span class="chip ${/−|-[0-9]|Điều tiếng \+/.test(e) ? "negative" : ""}">${ah(e)}</span>` : "", H = (e, t, n = "", r = "primary", i = !1) => `<button class="${r} full" data-action="cq-${t}" data-value="${ah(n)}" ${i ? "disabled" : ""}>${e}</button>`;
function sh(e, t = !1) {
	let n = ah(ol(e)?.image || e.fullBody || e.image), r = ah(e.name);
	return ol(e) && !t ? `<span class="consort-art consort-head fantasy-head">${th(ol(e).image, e.name)}</span>` : t ? `<span class="consort-art consort-full"><img src="${n}" alt="${r}" width="1024" height="1536" loading="lazy"></span>` : `<span class="consort-art consort-head"><svg class="consort-face" viewBox="${eh(e.fullBody || e.image)}" preserveAspectRatio="xMidYMin meet" role="img" aria-label="Chân dung ${r}"><image href="${n}" x="0" y="0" width="1024" height="1536"/></svg></span>`;
}
function ch(e, t = "cq-portrait") {
	return `<figure class="consort-profile-avatar"><div class="portrait">${sh(e)}</div><button class="consort-portrait-link" data-action="${t}">Xem chân dung toàn thân</button></figure>`;
}
function lh(e, t) {
	let n = null, r = null, i = 0, a = 0, o = null, s = null, c = null, l = null, u = () => e.getState(), d = () => {
		let t = n === "man-profile" || !!s;
		t || e.save(), e.refresh({ viewOnly: t });
	}, f = () => H("Quay lại", "back", "", "subtle");
	function p(t, r = null) {
		if (t?.error) {
			e.toast(t.error);
			return;
		}
		n = null, l = r, d();
	}
	let m = (e, n, r = "") => t.shell(e, n, r, "consort-content");
	function h() {
		return m("Thị quân", "<div class=\"consort-room\"><img src=\"assets/consorts/bedchamber.webp\" alt=\"Nội điện của thái hậu, rèm lụa và giường phượng xa hoa\"><span class=\"consort-room-name\">Nội điện</span></div>", H("Triệu kiến thị quân", "summon-menu") + H("Tuyển thị quân", "recruit-menu", "", "primary", !!uf(u())) + H("Bãi nhiệm thị quân", "dismiss-menu", "", "subtle"));
	}
	function g(e, n) {
		return (n === "recruit" ? e.npcs.filter((e) => Xd.includes(e.id) && e.alive && !e.innerExiled && !e.departure) : lf(e)).map((r) => {
			let i = n === "recruit" ? Df(e, r) : null;
			return `<article class="consort-choice consort-choice-${n}">${t.person(r, { portraitAction: n === "summon" ? "cq-man-profile" : "" })}${r.assetId && !ol(r) && n !== "summon" ? `<small class="consort-muted">Bổng lộc ${ah(zf(e, r))} bạc/tháng</small>` : ""}${H(n === "recruit" ? "Ngỏ lời chiêu mộ" : n === "dismiss" ? "Bãi nhiệm" : "Mời " + ah(r.name) + " đến", "pick-" + n, r.id, "subtle", !!i)}${i ? `<small class="consort-muted">${ah(i)}</small>` : ""}</article>`;
		}).join("") || "<p class=\"story center\">Nội điện chưa có người hữu duyên.</p>";
	}
	function _(e, n) {
		let r = e.npcs.find((e) => e.id === n.npc), i = {
			...e.p.appearance,
			robe: n.robe,
			ornament: n.ornament
		};
		if (n.phase === "announcement") return m("Diện kiến thái hậu", t.person(r) + `<p class="story">Đêm nay, ${ah(r.name)} sẽ đến diện kiến người tại nội điện.</p>`, H("Tiếp tục", "night:dress"));
		if (n.phase === "contraception") return m("Tỵ Tử Thang", t.person(r) + "<p class=\"story\">Người có muốn dùng Tỵ Tử Thang trước khi thị tẩm?</p>", H("Dùng Tỵ Tử Thang", "night:contraception", "yes") + H("Không dùng", "night:contraception", "no", "subtle"));
		if (n.phase === "dress") {
			let t = n.wardrobeType;
			return m("Y phục đêm nay", `<div class="consort-fitting">${V(i, "fitting")}</div><div class="two">${H("Y phục", "night:tab", "robe", t === "robe" ? "primary" : "subtle")}${H("Trang sức", "night:tab", "hair", t === "hair" ? "primary" : "subtle")}</div><div class="festival-wardrobe consort-wardrobe">${t === "hair" ? H("Không đeo", "night:outfit", "hair:none", "festival-robe") : ""}${An.filter((n) => n.type === t && e.p.inventory.includes(n.id)).map((e) => H(Im(e) + `<strong>${ah(e.name)}</strong>`, "night:outfit", t + ":" + e.id, "festival-robe " + ((t === "robe" ? n.robe : n.ornament) === e.id ? "selected" : ""))).join("")}</div>`, H("Tiến vào nội điện", "night:enter"));
		}
		return n.phase === "scene" ? `<article class="imperial-night consort-night-fullscreen">${wp({
			player: V(i, "ensemble"),
			companion: `<img class="night-emperor" src="${ah(r.fullBody || `assets/v91/${r.id}-back.webp`)}" alt="${ah(r.name)} bên long sàng">`,
			name: r.name,
			room: "assets/consorts/imperial-bedchamber-upper-right.webp",
			description: `Nàng từ cửa trái tiến đến đứng bên cạnh ${r.name}`
		})}<footer class="event-outfit-actions">${H("Xem kết quả", "night:finish", "", "subtle")}</footer></article>` : n.phase === "result" ? m("Sau đêm bên nhau", t.person(r) + `<p class="story">${ah(n.result.text)}</p>${n.result.bondDelta ? oh("Thiện cảm " + (n.result.bondDelta < 0 ? "−" : "+") + Math.abs(n.result.bondDelta)) : ""}`, H("Tiếp tục", "night:continue")) : m("Một mối duyên", t.person(r) + `<p class="story">Người có muốn công khai mối quan hệ với ${ah(r.name)}?</p>`, H("Công khai", "night:public") + H("Giữ mật ước", "night:secret", "", "subtle"));
	}
	function v() {
		let e = u();
		if (!B(e)) return "";
		Cf(e);
		let o = wf(e);
		if (s) return m(s.name, `<div class="consort-full-view">${sh(s, !0)}</div>`, H("Quay lại", "portrait-back", "", "subtle"));
		if (o?.kind === "night") return _(e, o);
		if (o?.kind === "candidate") {
			let n = pf(e, o.npc);
			return m("Người được tiến cử", `${ch(o.npc)}<h3 class="center consort-profile-name">${ah(o.npc.name)}</h3>${t.bio(o.npc)}${oh(o.effect)}${n ? `<p class="story" role="status">${ah(n)}</p>` : ""}`, H("Nhận làm thị quân", "candidate", "yes", "primary", !!n) + H("Cho lui về", "candidate", "no", "subtle"));
		}
		if (l && !o && !lu(e) && e.p.alive && (n = l, l = null), !n) return "";
		if (n === "home") return h();
		if (n === "man-profile") {
			let n = e.npcs.find((e) => e.id === r);
			if (!n) return m("Chân dung", "", H("Quay lại danh sách", "man-profile-back", "", "subtle"));
			let i = !!n.fullBody;
			return m(n.name, `<div class="consort-side-profile"><figure class="consort-profile-figure ${i ? "full" : "avatar"}">${t.portrait(n, i)}</figure><div class="consort-profile-details"><p class="consort-profile-role">${ah(n.role)}</p>${t.bio(n)}</div></div>`, H("Quay lại danh sách", "man-profile-back", "", "subtle"));
		}
		if (n === "recruit") return m("Tuyển thị quân", "", H("Chiêu mộ NPC nam", "recruit-list", "", "primary", !!uf(e)) + H("Tuyển trạch thị quân", "scout-list", "", "primary", !!uf(e)) + f());
		if (n === "summon") return m("Triệu kiến thị quân", "", H("Chọn trong danh sách", "summon-list") + H("Lật thẻ bài ngẫu nhiên", "random") + f());
		if ([
			"recruit-list",
			"summon-list",
			"dismiss-list"
		].includes(n)) {
			let t = n.split("-")[0];
			return m(t === "recruit" ? "Ngỏ lời chiêu mộ" : t === "summon" ? "Chọn người diện kiến" : "Bãi nhiệm thị quân", g(e, t), f());
		}
		if (n === "pouch") {
			let n = e.npcs.find((e) => e.id === r);
			return m("Gửi túi thơm", t.person(n) + `<div class="pouch-list">${e.p.pouches.map((e) => H(`<img class="pouch-icon" src="${hm["assets/pouches-v8/" + [
				"plain.png",
				"lotus.png",
				"crane.png",
				"phoenix.png"
			][e.quality]]}" alt="Túi thơm"><span><strong>${ah(e.name)}</strong><small>${[
				"Thô",
				"Thường",
				"Ưu Tú",
				"Tuyệt Tác"
			][e.quality]}</small></span>`, "recruit", e.id, "pouch-choice")).join("") || "<p class=\"story\">Chưa có túi thơm trong hành trang. Người có thể chuẩn bị tại mục Thủ công.</p>"}</div>`, f());
		}
		if (n === "scout") {
			let n = xf(e);
			return m("Sai người tuyển trạch", `<p class="story">${n.exhausted ? `Đợt này không còn ứng viên phù hợp. Còn ${n.monthsLeft} tháng đến đợt tuyển trạch mới.` : "Người muốn sai nô bộc nào đi tìm người hữu duyên? Mỗi 12 tháng sẽ có một lứa ứng viên mới."}</p><p class="story">Chỉ tiến cử người có tạo hình và huyết thống khác với thị quân đang có.</p>${iu(e).map((r) => {
				let i = Mf(e, r);
				return `<article>${t.person(r)}${H(i || (n.exhausted ? "Chờ đợt tuyển trạch mới" : "Sai đi tuyển trạch"), "scout", r.id, "subtle", !!i || n.exhausted)}</article>`;
			}).join("") || "<p>Nội viện chưa có nô bộc.</p>"}`, f());
		}
		if (n === "dismiss-confirm") {
			let n = e.npcs.find((e) => e.id === r);
			return m("Bãi nhiệm thị quân", t.person(n) + `<p class="story">Người quyết định bãi nhiệm ${ah(n.name)}?</p>`, H("Xác nhận bãi nhiệm", "dismiss", n.id) + f());
		}
		if (n === "souvenirs") {
			let e = Math.ceil(cl.length / 20);
			return m("100 món đồ lưu niệm", `<div class="souvenir-review-grid">${cl.slice(a * 20, a * 20 + 20).map((e) => `<button class="souvenir-review-card" data-action="cq-souvenir-person" data-value="${e.id}">${rh(e)}<strong>${ah(e.name)}</strong></button>`).join("")}</div><div class="consort-pagination">${Array.from({ length: e }, (e, t) => H(String(t + 1), "souvenir-page", t, t === a ? "primary" : "subtle")).join("")}</div>`, f());
		}
		if (n === "souvenir-person") {
			let e = cl.find((e) => e.id === r);
			return m(e.name, `<div class="souvenir-detail">${rh(e)}<p>${ah(e.description)}</p></div>`, H("Quay lại danh sách", "souvenirs", "", "subtle"));
		}
		if (n === "gallery") return m("50 tạo hình thị quân", `<div class="consort-gallery">${Kd.slice(i * 10, i * 10 + 10).map((e) => `<button class="consort-gallery-card" data-action="cq-gallery-person" data-value="${e.id}">${sh(e, !0)}<strong>${ah(e.name)}</strong><small>${e.age} tuổi · ${e.height} cm</small></button>`).join("")}</div><div class="consort-pagination">${Array.from({ length: 5 }, (e, t) => H(String(t + 1), "gallery-page", t, t === i ? "primary" : "subtle")).join("")}</div>`, f());
		if (n === "gallery-person") {
			let e = Kd.find((e) => e.id === r);
			return m(e.name, `${ch(e)}${t.bio({
				...e,
				gender: "male",
				role: "Thị quân"
			})}`, H("Quay lại danh sách", "gallery", "", "subtle"));
		}
		return "";
	}
	function y(t) {
		if (!t.dataset.action.startsWith("cq-")) return !1;
		let o = t.dataset.action.slice(3), l = t.dataset.value, f = u();
		if (o === "man-profile") return f.npcs.some((e) => e.id === l) ? (r = l, c = n, n = "man-profile", d(), !0) : !0;
		if (o === "man-profile-back") return n = c || "summon-list", c = null, d(), !0;
		if (o === "portrait") return s = wf(f)?.kind === "candidate" ? wf(f).npc : n === "gallery-person" ? Kd.find((e) => e.id === r) : null, e.refresh(), !0;
		if (o === "portrait-back") return s = null, d(), !0;
		if (o === "souvenirs") return n = "souvenirs", d(), !0;
		if (o === "souvenir-page") return a = Number(l), n = "souvenirs", d(), !0;
		if (o === "souvenir-person") return r = l, n = "souvenir-person", d(), !0;
		if (o === "gallery") return n = "gallery", d(), !0;
		if (o === "gallery-page") return i = Number(l), n = "gallery", d(), !0;
		if (o === "gallery-person") return r = l, n = "gallery-person", d(), !0;
		if (o === "back") return n = "home", d(), !0;
		let m = {
			"summon-menu": "summon",
			"recruit-menu": "recruit",
			"dismiss-menu": "dismiss-list",
			"recruit-list": "recruit-list",
			"summon-list": "summon-list",
			"scout-list": "scout"
		};
		return m[o] ? (n = m[o], d(), !0) : o === "pick-recruit" ? (r = l, n = "pouch", d(), !0) : o === "pick-dismiss" ? (r = l, n = "dismiss-confirm", d(), !0) : (o === "recruit" ? p(jf(f, r, l)) : o === "scout" ? p(Pf(f, l), "scout") : o === "candidate" ? p(Ff(f, l === "yes"), l === "no" ? "scout" : null) : o === "pick-summon" || o === "random" ? p(If(f, o === "random" ? null : l)) : o.startsWith("night:") ? p(Vf(f, o.slice(6), l)) : o === "dismiss" && p(Wf(f, l)), !0);
	}
	function b() {
		o?.(), o = null;
	}
	function x(e) {
		b(), wf(u())?.phase === "scene" && (o = Tp(e, { complete: () => {
			wf(u())?.phase === "scene" && p(Vf(u(), "finish"));
		} }));
	}
	return {
		content: v,
		click: y,
		mount: x,
		dispose: b,
		reset() {
			n = null, s = null, c = null, l = null;
		},
		open() {
			n = "home", s = null, c = null, l = null, d();
		}
	};
}
