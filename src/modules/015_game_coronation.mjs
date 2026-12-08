var bi = (e) => JSON.parse(JSON.stringify(e)), xi = (e) => e.npcs.find((e) => e.alive && e.gender === "female" && e.roleClass === "consort" && e.courtRank === 9 && !e.deposed && !e.innerExiled);
function Si(e) {
	let t = e.p, n = e.npcs.find((e) => e.id === "emperor" && e.alive);
	if (!t.alive || t.outside || t.role !== "consort" || t.rank !== 8 || t.prison || t.coldPalaceUntil != null || t.coldPalace || !n) return null;
	let r = t.children.filter((e) => e.alive !== !1 && e.royal !== !1);
	if (xi(e)) return r.some((e) => e.gender === "Hoàng tử") ? "contest" : null;
	let i = mi.flat().map(([n]) => t.stats[n] === void 0 ? t[n] : Zs(e, n));
	return r.length >= 2 && i.every((e) => e > 80) && n.bond > 55 ? "vacant" : null;
}
function Ci(e) {
	return P(30 + e.p.children.filter((e) => e.alive !== !1 && e.royal !== !1).reduce((e, t) => e + vi(t).crownBonus, 0), 30, 100);
}
var wi = (e) => Ci(e), Ti = "Phụng vị đang trống. Hoàng đế muốn lập nàng làm Hoàng hậu, truyền đưa việc này ra trước triều thần để nghị bàn.";
function Ei(e) {
	let t = e.story;
	if (t) {
		if ([
			"crownOffer",
			"crownCouncil",
			"crownContest"
		].includes(t.kind) && (e.p.role !== "consort" || e.p.rank !== 8)) {
			e.story = null;
			return;
		}
		t.kind === "crownOffer" && (t.title = "Ý chỉ lập hậu", t.text = Ti), t.kind === "crownContest" && t.supportVersion === void 0 && (t.odds = wi(e), t.supportVersion = 1);
	}
}
function Di(e) {
	return Si(e) === "vacant" ? (e.story = {
		kind: "crownCouncil",
		phase: "waiting",
		title: "Đang chờ ý kiến đại thần…",
		text: "Tấu sớ lập hậu đã được đưa tới triều đường. Các đại thần đang nghị bàn về người sẽ giữ ngôi mẫu nghi; tư chất của các hoàng tự cũng được cân nhắc.",
		support: Ci(e),
		month: e.p.months,
		supportVersion: 1
	}, e.event = null, { pending: !0 }) : { error: "Chỉ Hoàng Quý Phi đủ điều kiện mới được đưa việc lập hậu ra nghị bàn." };
}
function Oi(e) {
	let t = e.story, n = t.support > 50;
	return t.phase = "verdict", t.title = n ? "Triều thần tán thành" : "Việc lập hậu tạm gác", t.text = n ? "Hơn một nửa triều thần tán thành. Hoàng đế chuẩn y lập nàng làm Hoàng hậu, truyền chuẩn bị đại lễ sắc phong." : "Triều thần chưa đạt quá nửa số ý kiến tán thành. Hoàng đế tạm gác việc lập hậu; nàng trở về cung, giữ nguyên phẩm vị và chờ cơ hội khác.", z(e, `Nghị bàn lập hậu: ${t.support}% đại thần tán thành. ${n ? "Đủ sự ủng hộ để chuẩn bị đại lễ." : "Việc lập hậu tạm gác."}`, "court"), {
		approved: n,
		support: t.support
	};
}
function ki(e) {
	let t = e.p;
	if (t.role === "consort" && t.rank === 9 && t.crownSeized && t.stats.malice >= 70 && t.months - (t.cooldowns.crownRevenge ?? -99) >= 6 && F(e) < .04 + (t.stats.malice - 70) * .002) return t.cooldowns.crownRevenge = t.months, e.event = null, e.story = {
		kind: "crownRevenge",
		title: "Bóng dao sau phụng điện",
		text: "Phe cánh của người bị phế truất âm thầm báo thù. Một cung nhân báo có kẻ lạ trà trộn vào đoàn dâng trà; nàng phải tự định đoạt.",
		roll: F(e)
	}, !0;
	let n = Si(e);
	if (!n || t.months - (t.cooldowns.crown ?? -99) < 12 || F(e) >= .08) return !1;
	t.cooldowns.crown = t.months, e.event = null;
	let r = xi(e);
	return e.story = n === "vacant" ? {
		kind: "crownOffer",
		title: "Ý chỉ lập hậu",
		text: Ti
	} : {
		kind: "crownContest",
		title: "Tranh đoạt phụng vị",
		text: `${r.name} đang giữ ngôi Hoàng hậu. Có hoàng tử làm chỗ dựa, nàng có thể tranh đoạt phụng vị. Tư chất của các con giúp tăng cơ hội thành công. Thành công: Ác +50, Đố kỵ +50. Thất bại khép lại kiếp này: thiện cảm hoàng đế trên 50 thì lãnh cung cả đời, từ 50 trở xuống thì ban chết.`,
		queen: r.id,
		odds: wi(e),
		roll: F(e),
		supportVersion: 1
	}, !0;
}
function Ai(e, t = e.p.appearance) {
	let n = e.p;
	if (n.role !== "consort" || n.rank < 7 || !n.alive) return;
	let r = n.rank === 9;
	e.coronation = {
		kind: r ? "empress" : "consort",
		phase: "entrance",
		wish: 0,
		month: n.months,
		title: R(n),
		look: bi(r ? {
			...n.appearance,
			robe: ln,
			ornament: un
		} : t),
		guests: e.npcs.filter((e) => e.alive && e.gender === "female" && !e.deposed && !e.innerExiled).slice(0, 8).map((e) => ({
			id: e.id,
			name: e.name,
			role: e.role,
			appearance: bi(e.appearance)
		}))
	}, e.event = null;
}
function ji(e, t = !1) {
	let n = e.p;
	n.rank = 9, n.role = "consort", n.rankTitle = "Hoàng hậu", n.highestRank = 9, n.lastPromotion = n.months, n.counters.promotions++, n.crownSeized = t;
	let r = xi(e);
	r && (r.deposed = !0, r.role = "Phế hậu", r.courtRank = -1, r.roleClass = "service"), t ? cc(e, {
		malice: 50,
		envy: 50
	}) : Lc(e, "promotion"), e.story = e.event = e.result = e.pendingTitle = e.decree = null, tc(e, "promotion"), Xc(e), Ai(e), z(e, t ? "Tranh đoạt thành công, phụng vị đổi chủ. Ác +50 · Đố kỵ +50." : "Hoàng đế ban chiếu lập nàng làm Hoàng hậu.", "court");
}
function Mi(e) {
	let t = e.coronation;
	return !t || t.npc ? [] : [...new Set(t.guests.map((e) => e.id))].filter((e) => e !== "player").map((t) => e.npcs.find((e) => e.id === t && e.alive)).filter(Boolean);
}
function Ni(e) {
	let t = e.coronation;
	return t.kind === "empress" && !t.npc && (ec(e, ln, "Đại lễ phong hậu", !1), ec(e, un, "Đại lễ phong hậu", !1), e.p.appearance.robe = ln, e.p.appearance.ornament = un), t.npc || (e.notices = e.notices.filter((e) => !(e.kind === "rank-decree" && e.month === t.month)), t.kind === "consort" && (e.decree ??= {
		title: t.title,
		reason: `Hoàn tất đại lễ sắc phong ${t.title}, được chọn cung điện`,
		month: e.p.months
	})), z(e, t.npc ? `Nàng đã dự lễ sắc phong ${t.title} cho ${t.name}, đứng cùng nội đình chúc tụng.` : `Hoàn tất đại lễ sắc phong ${t.title}.${t.kind === "empress" ? " Nhận Cửu Thiên Phụng Bào và Cửu Phụng Minh Châu Quan." : ""}`, "court"), e.coronation = null, Li(e), { completed: !0 };
}
function Pi(e) {
	let t = e.coronation;
	if (!t || !e.p.alive || ![
		"entrance",
		"congratulations",
		"decree",
		"gift",
		"envelope-result"
	].includes(t.phase)) return { error: "Không có đại lễ đang chờ." };
	if (t.phase === "entrance") t.phase = "congratulations";
	else if (t.phase === "congratulations") t.wish++, t.wish >= 3 && (t.phase = "decree");
	else if (t.phase === "decree") t.npc ? (t.giftAmount = I(e, 10, 50), cc(e, { silver: t.giftAmount }), t.phase = "gift", z(e, `${t.title} ${t.name} trong lòng phấn khởi, liền đem ${t.giftAmount} bạc tặng cho tất cả người đến dự. Nàng nhận được ${t.giftAmount} bạc.`, "court")) : t.phase = "envelopes";
	else return Ni(e);
	return { ok: !0 };
}
function Fi(e, t) {
	let n = e.coronation;
	if (!n || n.npc || n.phase !== "envelopes" || !e.p.alive || typeof t != "boolean") return { error: "Chưa đến lúc phát phong bao." };
	if (!t) return z(e, "Nàng cảm tạ khách dự lễ, không phát phong bao.", "court"), Ni(e);
	let r = Mi(e), i = r.length * 20;
	if (!r.length) return { error: "Không có khách dự lễ để nhận phong bao." };
	if (e.p.silver < i) return { error: `Cần đủ ${i} bạc để phát cho ${r.length} người dự lễ.` };
	cc(e, { silver: -i });
	for (let e of r) e.bond = P(e.bond + 20, -100, 100);
	return n.envelopes = {
		recipients: r.map((e) => e.id),
		cost: i
	}, n.phase = "envelope-result", z(e, `Nàng phát phong bao cho ${r.length} người dự lễ, mỗi người 20 bạc (tổng ${i} bạc). Thiện cảm với từng người tăng 20, tối đa 100.`, "court"), { ok: !0 };
}
function Ii(e) {
	if (e.coronation ??= null, e.p.crownSeized ??= !1, typeof e.p.crownSeized != "boolean") throw Error("Dấu phụng vị không hợp lệ.");
	if (e.p.rank === 9 && e.favoredRoute?.phase !== "usurpation") for (let t of e.npcs.filter((e) => e.gender === "female" && e.courtRank === 9)) t.deposed = !0, t.role = "Phế hậu", t.roleClass = "service", t.courtRank = -1;
	let t = e.coronation;
	if (!t) return;
	Gi(t);
	let n = (e) => e && Er(e.vipFace) && M(e.robe)?.type === "robe" && (e.ornament == null || M(e.ornament)?.type === "hair") && [
		"face",
		"eyes",
		"nose",
		"mouth",
		"front",
		"back"
	].every((t) => Number.isInteger(e[t]) && e[t] >= 0 && e[t] < (t === "front" ? ei.length : t === "eyes" ? Kr : t === "mouth" ? Gr : t === "nose" ? Wr : 3)) && (e.huadian == null || Number.isInteger(e.huadian) && e.huadian >= 0 && e.huadian < Zr.length);
	if (!n(t.look) || t.guests?.some((e) => !n(e.appearance))) throw Error("Ngoại hình đại lễ không hợp lệ.");
	if (!e.p.alive || !["empress", "consort"].includes(t.kind) || !(t.npc ? [
		"invite",
		"dress",
		"entrance",
		"congratulations",
		"decree",
		"gift"
	] : [
		"entrance",
		"congratulations",
		"decree",
		"envelopes",
		"envelope-result"
	]).includes(t.phase) || !Number.isInteger(t.wish) || t.wish < 0 || t.wish > 3 || !Number.isInteger(t.month) || t.month < 0 || t.month > e.p.months || typeof t.title != "string" || !t.look || !M(t.look.robe) || !Array.isArray(t.guests) || t.guests.length > 8 || t.guests.some((n) => !(t.npc && n.id === "player" || e.npcs.some((e) => e.id === n.id)) || typeof n.name != "string" || !n.appearance || !M(n.appearance.robe))) throw Error("Đại lễ sắc phong không hợp lệ.");
	if (t.npc && (!Ir(e) || t.kind !== (e.npcs.find((e) => e.id === t.npc)?.courtRank === 9 ? "empress" : "consort") || !e.npcs.some((e) => e.id === t.npc && e.alive && e.gender === "female" && [
		7,
		8,
		9
	].includes(e.courtRank)) || typeof t.name != "string" || !n(t.attendeeLook) || !["robe", "hair"].includes(t.wardrobeType) || !e.p.inventory.includes(t.attendeeLook.robe) || t.attendeeLook.ornament !== null && !e.p.inventory.includes(t.attendeeLook.ornament) || t.guests.filter((e) => e.id === "player").length !== 1 || t.guests.some((e) => e.id === t.npc))) throw Error("Khách dự lễ phong Phi không hợp lệ.");
}
function Li(e) {
	if (e.favoredRoute?.phase === "usurpation" || e.coronation || e.result?.innerCourtTarget || e.notices.some((e) => e.npcCoronation) || !e.courtCeremonies?.length) return !1;
	if (!Ir(e)) return e.courtCeremonies = [], !1;
	let t, n;
	for (; e.courtCeremonies.length && !n;) t = e.courtCeremonies.shift(), n = e.npcs.find((e) => e.id === t.npc && e.alive && e.gender === "female" && e.roleClass === "consort" && [
		7,
		8,
		9
	].includes(e.courtRank) && !e.deposed && !e.innerExiled);
	if (!n) return !1;
	let r = e.npcs.filter((e) => e.alive && e.gender === "female" && !e.deposed && !e.innerExiled && e.id !== n.id).slice(0, 7).map((e) => ({
		id: e.id,
		name: e.name,
		role: e.role,
		appearance: bi(e.appearance)
	}));
	return r.splice(Math.min(4, r.length), 0, {
		id: "player",
		name: e.p.name,
		role: R(e.p) + " · Bạn",
		appearance: bi(e.p.appearance)
	}), e.coronation = {
		kind: n.courtRank === 9 ? "empress" : "consort",
		npc: n.id,
		name: n.name,
		title: n.role,
		month: t.month,
		phase: "invite",
		wish: 0,
		look: bi(n.courtRank === 9 ? {
			...n.appearance,
			robe: ln,
			ornament: un
		} : n.appearance),
		attendeeLook: bi(e.p.appearance),
		wardrobeType: "robe",
		guests: r
	}, !0;
}
function Ri(e, t = "robe") {
	return ["robe", "hair"].includes(t) ? e.p.inventory.map(M).filter((n) => n?.type === t && vr(e.p, n)) : [];
}
var zi = (e, t) => Ir(e) && !!e.coronation?.npc && e.coronation.phase === t;
function Bi(e) {
	return zi(e, "invite") ? (e.coronation.phase = "dress", { ok: !0 }) : { error: "Không có lời mời dự lễ phù hợp." };
}
function Vi(e, t) {
	return !zi(e, "dress") || !["robe", "hair"].includes(t) ? { error: "Không có ngăn đồ này." } : (e.coronation.wardrobeType = t, { ok: !0 });
}
function Hi(e, t) {
	if (!zi(e, "dress")) return { error: "Chưa đến bước chọn lễ phục." };
	let n = e.coronation, r = n.wardrobeType;
	return t === null && r === "hair" ? (n.attendeeLook.ornament = null, { ok: !0 }) : Ri(e, r).some((e) => e.id === t) ? (n.attendeeLook[r === "robe" ? "robe" : "ornament"] = t, { ok: !0 }) : { error: "Hãy chọn trang phục đã sở hữu." };
}
function Ui(e) {
	if (!zi(e, "dress")) return { error: "Hãy nhận lời và chọn lễ phục trước." };
	let t = e.coronation, n = t.attendeeLook;
	return !Ri(e).some((e) => e.id === n.robe) || n.ornament !== null && !Ri(e, "hair").some((e) => e.id === n.ornament) ? { error: "Trang phục dự lễ không thuộc tủ đồ." } : (t.guests.find((e) => e.id === "player").appearance = bi(n), t.phase = "entrance", z(e, `Nàng mặc ${M(n.robe).name} đến dự lễ phong ${t.title} cho ${t.name}.`, "court"), { ok: !0 });
}
function Wi(e) {
	let t = e.coronation;
	return !t?.npc || !["invite", "dress"].includes(t.phase) ? { error: "Đại lễ đang diễn ra." } : (z(e, `Nàng xin vắng mặt trong lễ phong ${t.title} cho ${t.name}.`, "court"), e.coronation = null, Li(e), { ok: !0 });
}
function Gi(e) {
	if (e.phase === "gift" ? !e.npc || !Number.isInteger(e.giftAmount) || e.giftAmount < 10 || e.giftAmount > 50 : e.giftAmount !== void 0) throw Error("Phong bao dự lễ không hợp lệ.");
	let t = e.envelopes;
	if (e.phase === "envelope-result") {
		if (e.npc || !t || !Array.isArray(t.recipients) || !t.recipients.length || new Set(t.recipients).size !== t.recipients.length || t.recipients.some((t) => t === "player" || !e.guests.some((e) => e.id === t)) || t.cost !== t.recipients.length * 20) throw Error("Phong bao sắc phong không hợp lệ.");
	} else if (t !== void 0) throw Error("Phong bao chưa đến lượt.");
}
