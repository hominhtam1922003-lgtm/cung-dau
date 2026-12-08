function qh(e) {
	let t = e.getState(), n = null, r = null, i = null, a = null, o = null, s = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		"\"": "&quot;",
		"'": "&#39;"
	})[e]), c = lh(e, {
		portrait: d,
		person: p,
		bio: m,
		shell: h
	}), l = (e) => `${Math.floor(e / 12)} tuổi${e % 12 ? " " + e % 12 + " tháng" : ""}`, u = (e, t, n = "", r = "", i = !1) => `<button class="${r.includes("gold") ? "subtle" : "primary"} full ${r.replace("gold", "")}" data-action="dh-${t}" data-value="${s(n)}" ${i ? "disabled" : ""}>${e}</button>`;
	function d(e, n = !1) {
		if (!e) return "";
		if (e.fullBody) return sh(e, n);
		if (e.isChild) return Wm(e, Math.max(0, [
			36,
			120,
			216
		].filter((n) => t.p.months - e.month >= n).length), "") || `<img src="${pd(t, e)}" alt="${s(e.name)}" loading="lazy">`;
		if (typeof e.portrait == "string") return `<img src="${e.portrait}" alt="${s(e.name)}" loading="lazy">`;
		if (e.type === "eunuch") return `<img src="assets/inner-court/eunuch-${e.portraitIndex ?? e.portrait ?? 3}.webp" alt="${s(e.name)}">`;
		if (e.id === "emperor") {
			let n = $l(t)?.name === e.name ? eu(t) : [...t.p.children, ...t.dowager?.otherPrinces || []].find((t) => t.name === e.name);
			return `<img src="${n ? pd(t, n) : da(e)}" alt="${s(e.name)}">`;
		}
		return e.gender === "male" ? `<img src="${da(e)}" alt="${s(e.name)}" loading="lazy">` : V(e.appearance || t.p.appearance, n ? "ensemble" : "portrait");
	}
	function f(e) {
		return e.isChild ? `${_l(e)} · ${l(tu(t, e))}` : e.father ? `${e.role || (e.gender === "male" ? e.job : e.birth)} · ${e.age} tuổi` : e.type ? `${uh[e.rarity].name} · Trung thành ${e.loyalty}/100` : `${e.role || "Cung nhân"}${e.ageMonths ? " · " + l(e.ageMonths) : ""}`;
	}
	function p(e, { extra: t = "", large: n = !1, portraitAction: r = "" } = {}) {
		return `<article class="person ${n ? "large" : ""}"><div class="portrait">${d(e)}</div><div class="person-info"><div class="person-meta"><span class="person-rank">${s(f(e).split(" · ")[0])}</span><small>${s(f(e).split(" · ").slice(1).join(" · "))}</small></div><h3>${s(e.name)}</h3>${_f(e) ? `<span class="consort-relation">${_f(e)}${r ? `<button type="button" class="consort-portrait-link consort-inline-portrait" data-action="${s(r)}" data-value="${s(e.id)}">${r === "dh-event-profile" ? "Xem thông tin" : "Xem chân dung"}</button>` : ""}</span>` : ""}${t}</div></article>`;
	}
	function m(e) {
		return e.gender === "male" && (e.origin || e.height) ? `<dl class="consort-profile-bio">${[
			["Tuổi", e.age + " tuổi"],
			["Xuất thân", e.origin || e.father],
			["Nghề nghiệp", e.job || e.role],
			["Tài nghệ", e.talent],
			["Tính cách", e.personality || e.temper],
			["Chiều cao", e.height + " cm"],
			["Cân nặng", e.weight + " kg"],
			...ol(e) ? [["Đặc thù", sl(e)]] : e.assetId && Number.isInteger(e.monthlyStipend) ? [["Bổng lộc", zf(t, e) + " bạc/tháng"]] : []
		].map(([e, t]) => `<div><dt>${s(e)}</dt><dd>${s(t)}</dd></div>`).join("")}</dl>` : !["male", "female"].includes(e.gender) || !e.father ? "" : `<dl><div><dt>Xuất thân</dt><dd>Con của ${s(e.father)}</dd></div>${e.gender === "female" ? `<div><dt>Thân phận</dt><dd>${s(e.birth)}</dd></div>` : `<div><dt>Nghề nghiệp</dt><dd>${s(e.job)}</dd></div>`}<div><dt>Sở trường</dt><dd>${s(e.talent)}</dd></div><div><dt>Tính cách</dt><dd>${s(e.personality)}</dd></div></dl>`;
	}
	function h(e, t, n = "", r = "") {
		return `<div class="dowager-content ${r}"><div class="section-title"><h2>${s(e)}</h2></div>${t}</div>${n ? `<div class="choices">${n}</div>` : ""}`;
	}
	function g(e) {
		let n = t.npcs.filter((t) => t.alive && !t.innerExiled && !t.departure && t.gender === "female" && t.id !== e.id && t.appearance), r = n.filter((e) => e.roleClass === "consort").sort((e, t) => (t.courtRank ?? -1) - (e.courtRank ?? -1)), i = n.filter((e) => e.roleClass === "service");
		return `<div class="ceremony-row women-row" aria-label="Hàng phi tần và cung nữ">${[...r.slice(0, 2), ...i.slice(0, 1)].map((e, t) => `<div class="ceremony-attendee female-attendee depth-${t}" role="img" aria-label="${s(e.role + " " + e.name)}">${V(e.appearance, "ensemble")}</div>`).join("")}</div><div class="ceremony-row officials-row" aria-label="Hàng quan lại">${[
			["crimson", "đỏ sẫm"],
			["blue", "xanh lam"],
			["green", "xanh lục"]
		].map(([e, t], n) => `<div class="ceremony-attendee official-attendee depth-${n}"><img src="assets/dowager-officials/${e}.png" alt="Đại thần mặc quan phục ${t}, đứng chính diện, toàn thân"></div>`).join("")}</div>`;
	}
	function _(e, { throne: n = !1, text: r = "", speaker: i = n ? "" : "Hoàng đế" } = {}) {
		return `<div class="cg ${n ? "throne-scene queen-ceremony" : "garden-scene"}">${n ? `<img class="throne" src="assets/v35/phoenix-throne.webp" alt="Ngai phượng"><div class="dowager-figure">${V(t.p.appearance, "ensemble")}</div><div class="visitor-figure">${d(e, !0)}</div>${g(e)}` : `<div class="garden-figure">${d(e, !0)}</div>`}</div><div class="dialogue">${i ? `<b>${s(i)}</b>` : ""}<p data-typed="${s(r)}">${s(r)}</p></div>`;
	}
	function v() {
		return `<section class="page">${iu(t).map((e) => p(e, { extra: u(e.task === t.p.months ? "Đã sai việc tháng này" : "Sai việc", "staff", e.id, "", !t.p.alive || e.loyalty <= 50 || e.task === t.p.months || t.p.actions < 1) })).join("")}</section>`;
	}
	function y(e) {
		let n = (e) => e.map(([e, t, n, r, i]) => u(t, "choose:" + e, n ?? "", r || "", i)).join("");
		if (e.kind === "notice") {
			let t = e.gift, r = t?.item && M(t.item), i = r ? Im(r) : t?.supply === ze.id ? `<img src="${ze.asset}" alt="An Thai Hoàn">` : t?.souvenir ? rh(t.souvenir) : "";
			return h(e.title, e.cg ? _(e.person, {
				throne: e.cg === "throne",
				text: e.text
			}) : `${e.person ? p(e.person, {
				large: !0,
				portraitAction: e.person.maleConsort?.active ? "dh-event-profile" : ""
			}) : ""}<p class="story"><strong>${s(e.text)}</strong></p>${i ? `<div class="consort-gift-art">${i}</div>` : ""}${e.person ? m(e.person) : ""}${e.effect ? `<span class="chip ${/−|-[0-9]|Điều tiếng \+/.test(e.effect) ? "negative" : ""}">${s(e.effect)}</span>` : ""}`, n([["continue", "Tiếp tục"]]) + (t ? u("Xem trong túi đồ", "gift-in-bag", "", "gold") : ""), `dowager-event ${e.title === "Thỉnh an mẫu hậu" ? "greeting-sheet" : ""}`);
		}
		if (e.kind === "fantasyJealousy") return h(e.title, p(e.person, {
			large: !0,
			portraitAction: "dh-event-profile"
		}) + `<p class="story"><strong>${s(e.text)}</strong></p>`, n([["dismiss", "Bãi nhiệm " + e.targetName], ["refuse", "Không đồng ý"]]));
		if (e.kind === "consortRemarriage") return h(e.title, p(e.person) + `<p class="story">${s(e.text)}</p>`, n([["yes", "Đồng ý tái hôn"], ["no", "Giữ duyên như cũ"]]));
		if (e.kind === "banishment") return h("Chiếu chỉ rời cung", `<div class="decree-symbol">詔</div>${p($l(t))}<p class="story">${e.text === "temple" ? "Sau những bất đồng với mẫu hậu, hoàng đế ban chỉ đưa người lên chùa hoàng gia tu hành." : "Sau những bất đồng với mẫu hậu, hoàng đế ban chỉ đưa người đến trông coi hoàng lăng."}</p>`, n([["accept", "Chấp nhận"], ["resist", "Tập hợp thế lực chống lại"]]));
		if (e.kind === "successionChoice") return h(e.title, `<p class="story">${s(e.text)}</p>${e.outside ? "<p class=\"hint\">Không còn con trai khác đủ điều kiện. Chọn một hoàng tử của phi tần tiền triều; người sẽ được tôn làm Mẫu Hậu Hoàng Thái Hậu.</p>" : ""}${e.candidates.map((e) => `<article class="candidate">${p({
			...e,
			isChild: !0
		})}<p>Tư chất: <strong>${s(vi(e).name)}</strong></p><p>Mẫu thân: ${s(e.mother ? e.mother.role + " " + e.mother.name : e.adoption ? e.adoption.mother?.title + " " + e.adoption.mother?.name : t.p.name)}</p>${u("Lập " + s(e.name) + " làm hoàng đế", "choose:successor", e.id)}</article>`).join("")}`);
		if (e.kind === "marriageInvite") return h(e.title, p(e.person, { large: !0 }) + `<p class="story">${s(e.text)}</p>`, n([["arrange", "Ban hôn cho " + e.person.name], ["self", "Cho " + e.person.name + " tự chọn hôn phối"]]));
		if (e.kind === "marriageCandidates") return h(e.title, `<p class="intro">Chọn một trong ba người để kết duyên cùng ${s(e.person.name)}.</p>${e.candidates.map((e) => `<article class="candidate">${p(e, { large: !0 })}${m(e)}${u("Chọn " + s(e.name), "choose:spouse", e.id)}</article>`).join("")}`);
		if (e.kind === "rebellion") return h(e.title, p(e.person, { large: !0 }) + `<p class="story">${s(e.text)}</p>`, n([
			["mediate", "Đứng ra khuyên giải"],
			["exile", "Trừng phạt · Lưu đày"],
			["support", "Ủng hộ người cướp ngôi"]
		]));
		if (e.kind === "queen") return h(e.title, p(e.person, { large: !0 }) + `<p class="story">${s(e.text)}</p>`, n([["yes", "Đồng ý lập hậu"], ["no", "Từ chối"]]));
		if ([
			"fashionInvite",
			"newyearInvite",
			"selectionInvite"
		].includes(e.kind)) return h(e.title, p($l(t)) + `<p class="story">${s(e.text)}</p>`, n([["yes", "Nhận lời"], ["skip", "Không tham dự"]]));
		if (e.kind === "fashionJudge") return h(e.title, `<p class="intro">Chạm từng người theo thứ tự hạng 1 đến 8.<br>Đã xếp ${e.order.length}/8</p><div class="fashion-grid">${e.candidates.map((t) => `<button class="fashion-card ${e.order.includes(t.id) ? "ranked" : ""}" data-action="dh-choose:rank" data-value="${t.id}" ${e.order.includes(t.id) ? "disabled" : ""}><span class="rank-tag">${e.order.includes(t.id) ? "Hạng " + (e.order.indexOf(t.id) + 1) : "Chọn hạng " + (e.order.length + 1)}</span><div class="fashion-look">${d(t, !0)}</div><strong>${s(t.name)}</strong><small>${s(t.role)}</small></button>`).join("")}</div>`, n([[
			"confirm",
			"Chốt bảng xếp hạng",
			"",
			"",
			e.order.length !== 8
		], [
			"reset",
			"Chấm lại",
			"",
			"gold"
		]]));
		if (e.kind === "newyearGifts") {
			let r = e.guests[e.index];
			if (e.phase === "arrival") {
				let n = [
					"Thần thiếp kính chúc thái hậu phúc như Đông Hải, thọ tỷ Nam Sơn.",
					"Kính chúc người năm mới an khang, con cháu hòa thuận.",
					"Xin người luôn mạnh khỏe, mọi chuyện trong cung đều thuận ý.",
					"Chúc người một năm bình an, ngày ngày đón tin vui.",
					"Kính dâng người lời chúc phúc, nguyện cung từ luôn ấm áp."
				][e.index];
				return `<div class="dowager-content blessing-content"><div class="cg throne-scene blessing-scene"><div class="scene-caption">${s(r.role)} ${s(r.name)} vào chúc phúc</div><img class="throne" src="assets/v35/phoenix-throne.webp" alt="Ngai phượng"><div class="dowager-figure">${V(t.p.appearance, "ensemble")}</div><div class="visitor-figure visitor-entering">${d(r, !0)}</div><div class="dialogue blessing-dialogue"><b>${s(r.name)}</b><p data-typed="${s(n)}" data-blessing="${e.id}:${e.index}">${s(n)}</p></div></div></div>`;
			}
			return h("Ban thưởng", p(r, { large: !0 }), n([[
				"silver",
				"Ban 30 bạc",
				"",
				"",
				t.p.silver < 30
			], ["chest", "Ban rương y phục"]]));
		}
		if (e.kind === "selectionJudge") {
			let t = e.candidates[e.index], r = Zl[t.painting]?.title || "Bài họa tuyển tú";
			return h(`Bài thi ${e.index + 1}/6`, `<div class="painting-wrap"><img class="painting" src="assets/dowager-paintings/${String(t.painting + 1).padStart(2, "0")}.webp" alt="Bài họa ${s(r)}"><span>${r}</span></div><div class="submission"><h3>${s(t.name)}</h3><p>${t.age} tuổi · ${s(t.birth)}<br>Con của ${s(t.father)}</p>${u("Xem dung mạo", "candidateLook", t.id, "gold small")}</div>${e.phase === "grade" ? `<label class="score-label" for="score">Điểm bài thi <output id="scoreValue">${e.score}</output>/100</label><input id="score" type="range" min="0" max="100" step="1" value="${e.score}" aria-label="Điểm bài thi"><div class="score-input"><label for="scoreNumber">Nhập điểm</label><input id="scoreNumber" type="number" min="0" max="100" value="${e.score}"></div>` : `<div class="verdict"><b>${e.score} điểm</b><h3>${e.rank < 0 ? "Không trúng tuyển" : "Dự kiến nhận chức " + St[e.rank].name}</h3><p>${e.rank < 0 ? "Có thể chấm lại hoặc đặc cách lên Thải nữ." : "Người được chọn sẽ nhập cung vào tháng sau."}</p></div>`}`, e.phase === "grade" ? u("Chấm điểm", "grade") : n([
				["accept", e.rank < 0 ? "Đồng ý cho trượt" : "Đồng ý chức " + St[e.rank].name],
				["regrade", "Chấm lại"],
				["exception", "Ngoại lệ · Tăng 1 bậc"]
			]), "selection-sheet");
		}
		return h(e.title || "Chuyện trong cung", `<p>${s(e.text)}</p>`, n([["continue", "Tiếp tục"]]));
	}
	function b() {
		if (n?.kind === "punishment") {
			let e = t.npcs.find((e) => e.id === n.npc), i = e?.gender === "female";
			return h("Chọn mức trừng phạt", p(e), u("Trừng phạt nhẹ · " + (i ? "Cấm túc và chép phạt" : "Hạ bổng lộc"), "punish", "light", "inner-punishment-choice") + u("Trừng phạt nặng · " + (i ? e.roleClass === "consort" && e.dowagerCourt ? "Đánh và đưa vào lãnh cung" : "Đánh và đuổi khỏi cung" : "Giáng phẩm và đánh trượng"), "punish", "heavy", "inner-punishment-choice") + u("Quay lại", "staff", r, "gold"));
		}
		if (n?.kind === "bestow") {
			let e = t.npcs.find((e) => e.id === n.npc && e.alive && !e.innerExiled && !e.departure);
			return e ? h("Ban tặng cho " + e.name, `<p class="story">Người muốn sai nô bộc nào chuẩn bị quà?</p><p class="hint">Mỗi lần chuẩn bị quà dùng 1 thể lực và một lượt sai việc của nô bộc trong tháng.</p>${iu(t).map((e) => {
				let n = ju(t, e);
				return p(e, { extra: `<p>Khéo léo ${e.stats.skill}/100</p>${u(n || "Giao chuẩn bị quà", "prepare-gift", e.id, "", !!n)}` });
			}).join("") || "<p>Nội viện chưa có nô bộc. Hãy nhận thuộc hạ trước.</p>"}`, u("Quay lại", "close", "", "gold")) : h("Ban tặng", "<p>Người nhận không còn ở trong cung.</p>", u("Quay lại", "close", "", "gold"));
		}
		if (n === "servants") return h("Nô bộc", v());
		if (n === "log") return h("Nhật ký cung từ", `<div class="journal">${t.log.slice(0, 100).map((e) => `<article><small>Tháng ${e.month ?? ""}</small><p>${s(e.text)}</p></article>`).join("")}</div>`, u("Quay lại", "close", "", "gold"));
		if (n?.kind === "person-full") {
			let e = n.person;
			return h(e.name, `<div class="consort-full-view">${d(e, !0)}</div>`, u("Quay lại", "portraitBack", "", "gold"));
		}
		if (n?.kind === "person") {
			let e = n.person;
			return h(e.name, `<p class="center profile-details">${s(f(e))}</p>${e.fullBody ? ch(e, "dh-fullPortrait") : `<div class="full-look">${d(e, !0)}</div>`}${m(e)}`, u("Quay lại", "close", "", "gold"));
		}
		if (n?.kind === "staff") {
			let e = iu(t).find((e) => e.id === r);
			return h("Sai việc · " + e.name, p(e) + `<p class="intro">Chọn người muốn dò la tâm tư hoặc trừng phạt.</p>${[...Du(t, "male"), ...Du(t, "female")].map((e) => `<article class="target">${p(e)}<div class="two">${u("Dò la tâm tư", "task:spy", e.id, "small")}${e.gender === "female" || cf(e) || Xd.includes(e.id) ? u("Trừng phạt", "punishment", e.id, "small") : ""}</div></article>`).join("")}`, u("Quay lại", "close", "", "gold"));
		}
		return "";
	}
	function x(i) {
		let a = i.dataset.action.slice(3), o = i.dataset.value;
		if (t = e.getState(), a === "event-profile") {
			let e = t.npcs.find((e) => e.id === o) || lu(t)?.person;
			e && (n = {
				kind: "person",
				person: e
			}, C());
			return;
		}
		if (a === "gift-in-bag") {
			let r = lu(t);
			if (r?.kind === "notice" && r.gift) {
				let i = r.gift, a = Gu(t, "continue");
				if (a.error) {
					w(a);
					return;
				}
				n = null, S(), e.giftInventory?.(i);
			}
			return;
		}
		if (a === "fullPortrait" && n?.kind === "person") {
			n = {
				...n,
				kind: "person-full"
			}, C();
			return;
		}
		if (a === "portraitBack" && n?.kind === "person-full") {
			n = {
				...n,
				kind: "person"
			}, C();
			return;
		}
		if (a === "consort-home") {
			if (n = null, uu(t)) {
				C();
				return;
			}
			c.open();
			return;
		}
		if ([
			"punishment",
			"male-punishment",
			"task:punish"
		].includes(a)) {
			n = {
				kind: "punishment",
				npc: o
			}, C();
			return;
		}
		if (a === "punish") {
			if (n?.kind !== "punishment") return;
			let e = Pu(t, r, n.npc, "punish", o);
			e.error || (n = null), w(e);
			return;
		}
		if (a === "prepare-gift") {
			let e = Mu(t, n.npc, o);
			e.error || (n = null), w(e);
			return;
		}
		if (a.startsWith("choose:")) {
			n = null, w(Gu(t, a.slice(7), o));
			return;
		}
		if (a.startsWith("task:")) {
			let e = Pu(t, r, o, a.slice(5));
			e.error || (n = null), w(e);
			return;
		}
		if (a === "close") {
			n = null, C();
			return;
		}
		if (a === "month") {
			w(wu(t));
			return;
		}
		if (a === "doctor") {
			w(Tu(t));
			return;
		}
		if (a === "log") {
			n = "log", C();
			return;
		}
		if (a === "staff") {
			r = o, n = { kind: "staff" }, C();
			return;
		}
		if (a === "profile") {
			n = {
				kind: "person",
				person: t.npcs.find((e) => e.id === o)
			}, C();
			return;
		}
		if (a === "spouseInfo") {
			n = {
				kind: "person",
				person: t.p.children.find((e) => e.id === o).spouseInfo
			}, C();
			return;
		}
		if (a === "candidateLook") {
			n = {
				kind: "person",
				person: lu(t).candidates.find((e) => e.id === o)
			}, C();
			return;
		}
		if (a === "grade") {
			w(Gu(t, "grade", Math.round(Number(document.querySelector("#scoreNumber").value))));
			return;
		}
		if (a === "equip") {
			t.p.alive && t.p.inventory.includes(o) && (t.p.appearance.robe = o, C());
			return;
		}
		if (a === "ending" && (n = null, C()), a === "read-decree") {
			e.ending();
			return;
		}
		if (a === "legacy") {
			e.legacy();
			return;
		}
	}
	function S() {
		e.save();
	}
	function ee(t) {
		e.toast(t);
	}
	function C() {
		if (n?.kind === "person" || n?.kind === "person-full") {
			e.refresh({ viewOnly: !0 });
			return;
		}
		S(), e.refresh();
	}
	function w(e) {
		return e?.error ? (ee(e.error), !1) : (C(), !0);
	}
	function te() {
		t = e.getState();
		let r = lu(t);
		return n ? b() : c.content() || (r ? y(r) : t.p.alive ? "" : h(t.dowager.exileEnding ? "Chiếu chỉ rời cung" : "Chiếu cáo thiên hạ", `<div class="decree-symbol">詔</div><h3 class="posthumous">${s(t.dowager.posthumous || "Rời chốn cung đình")}</h3><p class="story">${s(t.dowager.decree || t.p.death?.text)}</p>`, u("Tiếp tục", "read-decree")));
	}
	function ne() {
		c.dispose(), clearInterval(i), clearTimeout(a), clearTimeout(o);
	}
	function T(n) {
		ne(), c.mount(n);
		let r = n.querySelector("[data-typed]");
		if (!r) return;
		let s = r.dataset.typed, l = r.dataset.blessing, u = window.matchMedia("(prefers-reduced-motion: reduce)").matches, d = () => {
			l && (o = setTimeout(() => {
				t = e.getState();
				let n = lu(t);
				n?.kind === "newyearGifts" && n.phase === "arrival" && `${n.id}:${n.index}` === l && (Gu(t, "greeting-finished", l), C());
			}, 1200));
		};
		if (u) {
			r.textContent = s, d();
			return;
		}
		let f = 0;
		r.textContent = "", a = setTimeout(() => {
			i = setInterval(() => {
				f++, r.textContent = s.slice(0, f), f >= s.length && (clearInterval(i), d());
			}, 28);
		}, l ? 900 : 0);
	}
	function re(n) {
		if (!["score", "scoreNumber"].includes(n.target.id)) return;
		t = e.getState();
		let r = lu(t);
		if (r?.kind !== "selectionJudge") return;
		let i = Math.max(0, Math.min(100, Math.round(Number(n.target.value) || 0)));
		document.querySelector("#score").value = i, document.querySelector("#scoreNumber").value = i, document.querySelector("#scoreValue").textContent = i, r.score = i, S();
	}
	return {
		content: te,
		mount: T,
		input: re,
		reset() {
			n = null, c.reset();
		},
		open(r) {
			t = e.getState(), n = r, e.refresh();
		},
		bestow(r) {
			t = e.getState(), n = {
				kind: "bestow",
				npc: r
			}, e.refresh();
		},
		person(r) {
			r && (t = e.getState(), n = {
				kind: "person",
				person: r
			}, e.refresh({ viewOnly: !0 }));
		},
		portrait(n) {
			return t = e.getState(), d(n);
		},
		personCard(n, r) {
			return t = e.getState(), p(n, r);
		},
		click(e) {
			return e.dataset.action.startsWith("cq-") ? (n = null, c.click(e)) : e.dataset.action.startsWith("dh-") ? (x(e), !0) : !1;
		},
		dispose: ne
	};
}
