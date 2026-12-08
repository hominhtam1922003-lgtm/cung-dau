function Qh(e, t) {
	let n = e.dowager?.active ? [...Du(e, "male"), ...Du(e, "female")].filter((e) => t.task === "spy" || e.gender === "female" || t.task === "punish" && (cf(e) || Xd.includes(e.id))) : Fh(e, t.task).sort((e, t) => ca(t) - ca(e) || e.name.localeCompare(t.name, "vi")), r = {
		male: n.filter((e) => e.gender === "male").length,
		female: n.filter((e) => e.gender === "female").length
	}, i = ["male", "female"].includes(t.targetGender) ? t.targetGender : r.male ? "male" : "female", a = n.filter((e) => e.gender === i), o = Math.max(1, Math.ceil(a.length / 3)), s = Math.max(0, Math.min(t.targetPages?.[i] || 0, o - 1));
	return {
		gender: i,
		counts: r,
		targets: a,
		pages: o,
		page: s,
		items: a.slice(s * 3, s * 3 + 3)
	};
}
function $h(e, { esc: t, npcAvatar: n, npcRelation: r }) {
	if (!e) return "";
	let i = e.bond < 0 ? "Ác cảm" : e.bond >= 80 ? "Thân thiết" : e.bond >= 50 ? "Thiện cảm" : e.bond > 0 ? "Hòa hảo" : "Bình thường";
	return `<article class="inner-subject"><div class="inner-portrait" role="img" aria-label="Chân dung ${t(e.name)}">${n(e)}</div><h3>${t(e.name)}</h3><p class="inner-subject-rank">${t(e.role || "Cung nhân")}</p><div class="inner-subject-meta"><span>${t(r(e))}</span><span>Thiện cảm <b>${e.bond > 0 ? "+" : ""}${e.bond}</b> · ${i}</span></div>${e.appearance?.disfigured ? "<p class=\"inner-subject-status\">Đang bị hủy dung</p>" : e.appearance?.slapped ? "<p class=\"inner-subject-status\">Có dấu tay trên má</p>" : ""}</article>`;
}
function eg(e, t, { title: n, button: r, esc: i, character: a, npcAvatar: o, npcRelation: s }) {
	let c = mh(e), l = e.p;
	if (!c) return "";
	let u = l.innerCourt?.staff ?? [], d = u.find((e) => e.id === t.servant), f = (e, t, n = "", i = "choice") => r(e, "inner-" + t, i, n), p = (e) => `<div class="inner-focus">${e}</div>`, m = (e) => $h(e, {
		esc: i,
		npcAvatar: o,
		npcRelation: s
	}), h = (e, t = "Quay lại") => f(t, e, "", "subtle full inner-back"), g = (e) => {
		let t = uh[e.rarity];
		return f(`<span class="inner-portrait">${e.type === "maid" ? a(e.appearance, "head", "npc-floral-portrait") : `<img src="assets/inner-court/eunuch-${e.portrait}.webp" alt="" width="240" height="240">`}</span><span class="inner-summary-text"><strong style="color:${t.color}">${i(e.name)}</strong><span>${e.type === "maid" ? "Cung nữ" : "Thái giám"} · <b style="color:${t.color}">${t.name}</b></span><span>Trung thành ${e.loyalty}/100</span></span><span class="inner-chevron" aria-hidden="true">›</span>`, "detail", `data-id="${i(e.id)}"`, "inner-staff-row");
	}, _ = (e, t = !0) => {
		let n = uh[e.rarity], r = e.type === "maid" ? a(e.appearance, "head", "npc-floral-portrait") : `<img src="assets/inner-court/eunuch-${e.portrait}.webp" alt="" width="240" height="240">`, o = e.task !== l.months && e.loyalty > 50 && l.actions > 0;
		return `<article class="inner-staff"><div class="inner-profile"><div class="inner-portrait">${r}</div><div><h3 style="color:${n.color}">${i(e.name)}</h3><span>${e.type === "maid" ? "Cung nữ" : "Thái giám"} · <b style="color:${n.color}">${n.name}</b></span><span>Trung thành <b>${e.loyalty}/100</b> · ${e.wage} bạc/tháng</span></div></div><dl class="inner-stats">${Object.entries(dh).map(([t, n]) => `<div><dt>${n}</dt><dd>${e.stats[t]}</dd></div>`).join("")}</dl>${t ? `<div class="inner-actions">
  ${f("Ban thưởng", "reward", `data-id="${e.id}" ${e.reward === l.months || l.silver < 10 || !l.actions || e.loyalty === 100 ? "disabled" : ""}`)}
  ${f("Bồi dưỡng", "train", `data-id="${e.id}" ${e.rarity >= 3 ? "disabled" : ""}`)}
  ${f("Sai việc", "tasks", `data-id="${e.id}" ${o ? "" : "disabled"}`)}
  ${f("Đuổi đi", "dismiss", `data-id="${e.id}"`, "choice inner-danger")}</div>
  ${e.rarity < 3 && Sh(e) ? f("Nâng tư chất · " + n.cost + " bạc", "upgrade", `data-id="${e.id}" ${l.silver < n.cost ? "disabled" : ""}`, "subtle full") : ""}
  ` : ""}</article>`;
	};
	if (l.innerCourt?.pending) return n("", "Nội vụ phủ") + "<div class=\"inner-reveal\">" + _(l.innerCourt.pending, !1) + "<p class=\"tip\">Chọn nhận hoặc từ bỏ. Chi phí rút thẻ không được hoàn lại.</p></div>" + f("Nhận", "accept-recruit", "", "inner-pink full") + f("Từ bỏ", "reject-recruit", "", "subtle full");
	switch (t.screen) {
		case "staff": {
			let n = Math.max(1, Math.ceil(u.length / 3)), r = Math.min(t.page, n - 1);
			return `<header class="inner-list-heading"><h2>Thuộc hạ</h2><span aria-label="Số thuộc hạ">${u.length}/${ph(e)}</span></header><p class="tip inner-loyalty-note">Trung thành trên 50 có thể sai việc.</p>
    ${u.slice(r * 3, r * 3 + 3).map(g).join("") || "<p class=\"inner-empty\">Nội viện chưa có nô bộc.</p>"}
    ${n > 1 ? `<div class="inner-pagination">${f("Trước", "page", `data-id="${r - 1}" ${r === 0 ? "disabled" : ""}`, "subtle")}<span>Trang ${r + 1}/${n}</span>${f("Sau", "page", `data-id="${r + 1}" ${r === n - 1 ? "disabled" : ""}`, "subtle")}</div>` : ""}
    ${f("Nhận thêm nô bộc", "recruit", "", "inner-pink full")}${h("map", "Về Nội viện")}`;
		}
		case "detail": return d ? n("", "Thuộc hạ") + p(_(d)) + h("staff", "Về danh sách thuộc hạ") : h("staff");
		case "recruit": {
			let t = yh(e), r = u.length >= ph(e);
			return n("", "Nội vụ phủ") + "<p class=\"story\">Nội vụ phủ chuyên tìm kiếm nô bộc cho nương nương.</p><div class=\"inner-deck-space\"><div class=\"inner-deck\" aria-hidden=\"true\"><i></i><i></i><i><span>內務府</span></i></div></div>" + (r ? "<p class=\"inner-empty\">Nội viện đã đủ thuộc hạ.</p>" : "") + f(`<strong>Nhận nô bộc</strong><small>${t ? "100 bạc · 1 thể lực" : "Lần đầu miễn phí"}</small>`, "draw", `${r || t && (l.silver < t || l.actions < 1) ? "disabled" : ""}`, "choice full inner-draw") + h("staff");
		}
		case "train": {
			if (!d) return h("staff");
			let e = uh[d.rarity];
			return n("", "Bồi dưỡng") + p(_(d, !1)) + `<p class="story">Mỗi tháng bồi dưỡng một chỉ số · 10 bạc.</p><div class="choices">${Object.entries(dh).map(([e, t]) => f(`${t} · ${d.stats[e]}/100`, "train-stat", `data-id="${e}" ${d.rarity >= 3 || d.train === l.months || l.silver < 10 || d.stats[e] === 100 ? "disabled" : ""}`)).join("")}</div>` + (e.next ? `<p class="tip">Tổng chỉ số ${Object.values(d.stats).reduce((e, t) => e + t, 0)}/${e.next} để lên ${uh[d.rarity + 1].name}.</p>` : "") + h("detail");
		}
		case "tasks": return e.dowager?.active ? n("", "Sai việc") + (d ? p(_(d, !1)) : "") + "<p class=\"story\">Trung thành trên 50 · Mỗi tháng nhận một việc.<br>Mỗi công việc tốn 1 thể lực.</p><div class=\"choices\">" + f("Trừng phạt", "targets", "data-id=\"punish\"", "primary inner-task-choice") + f("Dò la tâm tư", "targets", "data-id=\"spy\"", "primary inner-task-choice") + "</div>" + h("detail") : n("", "Sai việc") + (d ? p(_(d, !1)) : "") + "<p class=\"story\">Trung thành trên 50 · Mỗi tháng nhận một việc.<br>Mỗi công việc tốn 1 thể lực.</p><div class=\"choices\">" + f("Nịnh bợ", "targets", "data-id=\"flatter\"", "primary inner-task-choice") + f("Tính kế", "targets", `data-id="plot" ${Fh(e, "plot").length ? "" : "disabled title=\"Không có NPC nữ ngang hoặc trên chức để tính kế\""}`, "primary inner-task-choice") + f("Trừng phạt", "targets", "data-id=\"punish\"", "primary inner-task-choice") + "</div>" + h("detail");
		case "targets": {
			let { gender: r, counts: a, pages: c, page: l, items: u } = Qh(e, t);
			return n("", "Chọn người trong Nhân duyên") + `<div class="inner-target-tabs" role="tablist" aria-label="Chọn giới tính">${[["male", "Nam"], ["female", "Nữ"]].map(([e, t]) => f(`${t} <span>${a[e]}</span>`, "target-tab", `data-id="${e}" role="tab" aria-selected="${r === e}" aria-controls="inner-target-panel"`, r === e ? "primary" : "subtle")).join("")}</div><div class="inner-target-list" id="inner-target-panel" role="tabpanel" aria-label="${r === "male" ? "Nam" : "Nữ"}">${u.map((e) => f(`<span class="inner-portrait">${o(e)}</span><span class="inner-summary-text"><strong>${i(e.name)}</strong><span>${i(e.role)}</span><span>${i(s(e))}</span><span>Thiện cảm <b>${e.bond > 0 ? "+" : ""}${e.bond}</b> · ${e.bond < 0 ? "Ác cảm" : e.bond >= 80 ? "Thân thiết" : e.bond >= 50 ? "Thiện cảm" : e.bond > 0 ? "Hòa hảo" : "Bình thường"}</span></span>`, "target", `data-id="${i(e.id)}"`, "inner-staff-row")).join("") || "<p class=\"inner-empty\">Chưa có người phù hợp trong Nhân duyên.</p>"}</div>` + (c > 1 ? `<div class="inner-pagination">${f("Trước", "target-page", `data-id="${l - 1}" ${l === 0 ? "disabled" : ""}`, "subtle")}<span>Trang ${l + 1}/${c}</span>${f("Sau", "target-page", `data-id="${l + 1}" ${l === c - 1 ? "disabled" : ""}`, "subtle")}</div>` : "") + h("tasks");
		}
		case "punish": {
			if (e.dowager?.active) {
				let r = [...Du(e, "male"), ...Du(e, "female")].find((e) => e.id === t.target);
				if (!r) return h("targets");
				let i = r.gender === "female";
				return n("", "Chọn mức trừng phạt") + p(m(r)) + "<div class=\"choices\">" + f("<strong>Trừng phạt nhẹ</strong><small>" + (i ? "Cấm túc và chép phạt" : "Hạ bổng lộc") + "</small>", "send-punish", "data-id=\"light\"", "primary inner-task-choice inner-punishment-choice") + f("<strong>Trừng phạt nặng</strong><small>" + (i ? r.roleClass === "consort" && r.dowagerCourt ? "Đánh và đưa vào lãnh cung" : "Đánh và đuổi khỏi cung" : "Giáng phẩm và đánh trượng") + "</small>", "send-punish", "data-id=\"heavy\"", "primary inner-task-choice inner-punishment-choice") + "</div>" + h("targets");
			}
			let r = Fh(e, "punish").find((e) => e.id === t.target);
			return r ? n("", "Trừng phạt") + p(m(r)) + `<p class="story">Phân phó ${i(d?.name)} trừng phạt cấp dưới.</p><div class="choices">` + f("<strong>Vả mặt</strong><small>Để lại dấu tay trên mặt trong 3 tháng.</small>", "send-punish", "data-id=\"slap\"", "primary inner-task-choice") + f("<strong>Giáng tội</strong><small>Vu oan để triệt hạ đối phương.</small>", "send-punish", "data-id=\"condemn\"", "primary inner-task-choice") + "</div>" + h("targets") : h("targets");
		}
		case "plot": {
			let r = Fh(e, "plot").find((e) => e.id === t.target);
			return r ? n("", "Muốn trả thù thế nào?") + p(m(r)) + `<p class="inner-plot-warning">Tính kế người phẩm cấp cao hơn rất khó và có thể bị trừng phạt lại. Cẩn thận!</p><div class="choices">${Rh(e, r).map(([e, t]) => f(t, "send-plot", `data-id="${e}"`, "primary inner-task-choice")).join("")}</div>` + h("targets") : h("staff");
		}
		case "dismiss": return n("", "Đuổi thuộc hạ") + (d ? p(_(d, !1)) : "") + `<p class="story">Cho ${i(d?.name)} rời Nội viện?</p>` + f("Xác nhận đuổi đi", "confirm-dismiss", "", "inner-pink full") + h("detail");
		default: return n("", "Nội viện", i(c.name)) + `<div class="inner-map"><img src="assets/inner-court/courtyard.webp" alt="Ba dãy nhà bao quanh sân vườn"><div class="inner-left-wing">${f("Thuộc hạ", "staff", "", "inner-map-pin")}</div>${e.dowager?.active ? "<div class=\"inner-consort-wing\"><button class=\"inner-map-pin\" data-action=\"dh-consort-home\">Thị quân</button></div>" : ""}</div>` + h("location", "Về cung điện");
	}
}
