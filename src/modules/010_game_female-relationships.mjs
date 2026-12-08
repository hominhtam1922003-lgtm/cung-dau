var Ht = Object.freeze({
	friend: 50,
	sworn: 80,
	maxSisters: 2,
	inviteChance: .12,
	betrayChance: .01,
	mercyChance: .2
}), Ut = (e) => (e.p.sisterhoods || []).filter((e) => e.status === "active").map((t) => e.npcs.find((e) => e.id === t.npc && e.alive && !e.innerExiled && e.gender === "female")).filter(Boolean), Wt = (e, t) => Ut(e).some((e) => e.id === t?.id), Gt = (e, t) => Wt(e, t) ? "Kết nghĩa" : t.bond < 0 ? "Thù địch" : t.bond >= 50 ? "Bạn hữu" : "Quen biết";
function Kt(e) {
	e.p.sisterhoods ??= [], e.p.lastSisterEventMonth ??= -1, e.p.sisterInviteCooldowns ??= {}, e.sisterEvent ??= null;
	for (let t of e.p.sisterhoods) t.status === "active" && !e.npcs.some((e) => e.id === t.npc && e.alive) && (t.status = "departed", t.ended = e.p.months);
}
var qt = (e) => e.p.alive && !e.intro && !e.p.outside && !e.p.prison && !e.p.coldPalace;
function Jt(e) {
	if (Kt(e), e.p.lastSisterEventMonth === e.p.months || (e.p.lastSisterEventMonth = e.p.months, !qt(e) || e.sisterEvent)) return !1;
	let t = Ut(e), n = t.filter((t) => e.p.sisterhoods.some((n) => n.npc === t.id && n.status === "active" && n.since < e.p.months));
	if (n.length && F(e) < Ht.betrayChance) return e.sisterEvent = {
		kind: "betrayal",
		phase: "offer",
		npc: L(e, n).id,
		month: e.p.months
	}, !0;
	if (t.length >= 2) return !1;
	let r = e.npcs.filter((t) => t.alive && !t.innerExiled && t.gender === "female" && t.met && t.talked && t.bond >= 80 && !Wt(e, t) && e.p.months - (e.p.sisterInviteCooldowns[t.id] ?? -12) >= 12);
	return r.length && F(e) < Ht.inviteChance ? (e.sisterEvent = {
		kind: "invite",
		phase: "offer",
		npc: L(e, r).id,
		month: e.p.months
	}, !0) : !1;
}
function Yt(e) {
	e.sisterEvent && (!qt(e) || !e.npcs.some((t) => t.id === e.sisterEvent.npc && t.alive)) && (e.sisterEvent = null);
}
function Xt(e) {
	return Yt(e), qt(e) && !!e.sisterEvent && !e.event && !e.story && !e.result && !e.exam && !e.mini && !e.decree && !e.coronation && !e.fashion && !e.festival && !e.lake && !e.guqin && !e.caro && !e.tea && !e.dateScene && !e.adoptionChoice && !e.sideEvents?.length && !e.notices.length;
}
function Zt(e, t) {
	let n = e.sisterEvent;
	if (!Xt(e) || !n) return { error: "Hãy khép lại biến cố trong tháng trước." };
	let r = e.npcs.find((e) => e.id === n.npc && e.alive && !e.innerExiled && e.gender === "female");
	if (!r) return e.sisterEvent = null, {
		ok: !0,
		unavailable: !0
	};
	if (n.kind === "invite") {
		if (n.phase === "offer") return ["accept", "decline"].includes(t) ? t === "decline" ? (e.p.sisterInviteCooldowns[r.id] = e.p.months, e.sisterEvent = null, z(e, `Nàng xin khất lời kết nghĩa của ${r.name}. Tình bằng hữu vẫn được trân trọng.`, "encounter"), { ok: !0 }) : Wt(e, r) || Ut(e).length >= 2 ? (e.sisterEvent = null, {
			ok: !0,
			unavailable: !0
		}) : r.bond < 80 ? (e.sisterEvent = null, e.result = {
			title: "Lời hẹn kim lan tạm khép",
			text: "Tình nghĩa chưa đủ sâu để lập lời thề kim lan.",
			effects: {}
		}, {
			ok: !0,
			unavailable: !0
		}) : (n.phase = "temple", { ok: !0 }) : { error: "Lựa chọn không hợp lệ." };
		if (n.phase === "temple" && t === "vow") return Ut(e).length >= 2 || Wt(e, r) ? (e.sisterEvent = null, {
			ok: !0,
			unavailable: !0
		}) : r.bond < 80 ? { error: "Tình nghĩa chưa đủ sâu để lập lời thề kim lan." } : (e.p.sisterhoods.push({
			npc: r.id,
			since: e.p.months,
			status: "active"
		}), n.phase = "portrait", z(e, `${e.p.name} và ${r.name} trước Thần Phật kết nghĩa kim lan, nguyện phúc họa cùng chia.`, "sisterhood"), { ok: !0 });
		if (n.phase === "portrait" && t === "finish") return e.sisterEvent = null, { ok: !0 };
	} else if (n.kind === "betrayal") {
		if (!Wt(e, r)) return e.sisterEvent = null, {
			ok: !0,
			unavailable: !0
		};
		if (n.phase === "offer" && t === "confront") return n.phase = "courtyard", { ok: !0 };
		if (n.phase === "courtyard" && t === "break") {
			let t = r.bond;
			r.bond = Math.max(-100, t - 100), r.rivalry = 100;
			let n = {
				beauty: -20,
				intelligence: -20,
				art: -20,
				speech: -20,
				health: -20,
				merit: -20,
				reputation: -20,
				favor: -20,
				envy: 20
			}, i = Object.fromEntries(Object.keys(n).map((t) => [t, e.p.stats[t] ?? e.p[t]]));
			cc(e, n);
			let a = Object.fromEntries(Object.keys(n).map((t) => [t, (e.p.stats[t] ?? e.p[t]) - i[t]]));
			for (let t of e.p.sisterhoods) t.npc === r.id && t.status === "active" && (t.status = "broken", t.ended = e.p.months);
			e.p.sisterInviteCooldowns[r.id] = e.p.months;
			let o = e.p.children.filter((e) => e.adoption?.mother?.id === r.id);
			if (o.length) {
				let t = new Set(o.map((e) => e.id));
				e.p.children = e.p.children.filter((e) => !t.has(e.id)), e.notices = e.notices.filter((e) => !t.has(e.child));
			}
			e.sisterEvent = null;
			let s = `Nàng phát hiện ${r.name} âm thầm tính kế hãm hại mình. Lời thề kim lan tan vỡ, hai người trở mặt thành thù. Thiện cảm giảm ${t - r.bond} điểm, còn ${r.bond}. Âm mưu khiến dung mạo, trí tuệ, tài nghệ, hoạt ngôn, sức khỏe, công trạng, uy danh và ân điển đều giảm 20; đố kỵ tăng 20.` + (o.length ? ` ${o.map((e) => e.name).join(", ")} rời nàng, trở về bên mẹ ruột.` : "");
			return e.result = {
				title: "Trở mặt thành thù",
				text: s,
				npc: r.id,
				success: !1,
				effects: a,
				bondBefore: t,
				bondAfter: r.bond,
				bondGain: r.bond - t
			}, z(e, s, "setback"), e.p.health <= 0 && Zc(e, "exhaustion", s + " Nàng suy kiệt, không qua khỏi biến cố bị tỷ muội hãm hại."), {
				ok: !0,
				leaving: o.map((e) => e.id)
			};
		}
	}
	return { error: "Bước kết nghĩa không hợp lệ." };
}
function Qt(e, t, n, r, i = 0, a = {}) {
	e.p.silver += i, e.notices.push({
		kind: "sisterhood",
		title: t,
		text: n,
		npc: r.id,
		silver: i,
		...a
	}), z(e, n, "sisterhood");
}
function $t(e, t) {
	let n = Ut(e);
	if (!n.length || !e.p.alive) return [];
	let r = t === "cold" ? 100 : 50;
	for (let i of n) {
		let n = zt(e, i, t === "cold" ? "Phía trước còn gian nan, {you} sẽ có lúc dùng đến." : "Dung mạo có đổi, tình tỷ muội giữa {self} và {you} vẫn còn. Xin {you} giữ lấy 50 bạc này để dưỡng thương.");
		Qt(e, t === "cold" ? "Tỷ muội ghé lãnh cung" : "Tỷ muội đến an ủi", t === "cold" ? `${i.role} ${i.name} đến thăm, đặt vào tay nàng 100 bạc: “${n}”` : `${i.role} ${i.name} nắm tay nàng: “${n}”`, i, r);
	}
	return n.map((e) => e.id);
}
function en(e, t) {
	let n = Ut(e).filter((e) => e.roleClass === "consort" && e.courtRank >= 0 && !e.deposed), r = e.npcs.find((e) => e.id === "emperor" && e.alive);
	if (!e.p.alive || !n.length || !r || e.p.outside) return !1;
	let i = n.map((e) => `${e.role} ${e.name}`).join(" và ");
	if (!(F(e) < Ht.mercyChance)) return Qt(e, "Tỷ muội cầu tình · Thánh ý không đổi", `${i} quỳ trước điện xin hoàng đế thu hồi án phạt cho nàng, nhưng thánh ý không đổi.`, n[0], 0, {
		beforeEnding: !0,
		npcs: n.map((e) => e.id)
	}), !1;
	let a = I(e, 3, 6), o = `${t} ${i} quỳ trước điện cầu tình. Hoàng đế thu hồi lệnh, chỉ phạt nàng cấm túc ${a} tháng.`;
	return e.p.prison = a, e.p.coldPalace = null, e.p.coldPalaceUntil = null, e.event = e.exam = e.story = e.mini = e.decree = e.pendingTitle = e.visit = e.coronation = e.fashion = e.festival = e.lake = e.imperialNight = e.dateScene = e.tea = e.sisterEvent = null, e.sideEvents = [], e.result = {
		title: "Tỷ muội cầu tình · Thu hồi án",
		text: o,
		success: !0,
		effects: {},
		sisterRescue: !0,
		months: a,
		npc: n[0].id
	}, z(e, o, "sisterhood"), !0;
}
var tn = [
	"Của cải mất rồi còn có thể làm lại. Chỉ cần {you} bình an, {together} sẽ qua được chuyện này.",
	"Đêm nay {you} cứ sang chỗ {self} nghỉ. Một mình chịu đựng mãi cũng mệt, có {self} ở đây rồi.",
	"Đừng tự trách nữa. Vật ngoài thân rồi sẽ có, xin {you} chăm sóc mình trước.",
	"{Self} nghe tin liền đến. Có điều gì cần giúp, {you} cứ nói với {self}."
];
function nn(e) {
	let t = e.npcs.filter((e) => e.alive && !e.innerExiled && e.gender === "female" && e.met && e.talked && e.bond > 50), n = [];
	if (!t.length) return n;
	let r = I(e, 1, Math.min(3, t.length));
	for (let i = 0; i < r; i++) {
		let r = t.splice(I(e, 0, t.length - 1), 1)[0], i = F(e) < .5 ? I(e, 10, 50) : 0;
		Qt(e, "Bạn hữu đến thăm", `${r.role} ${r.name} đến an ủi: “${zt(e, r, L(e, tn))}”` + (i ? ` Người ấy gửi nàng ${i} bạc để sắm lại đồ dùng.` : " Người ấy ngồi bên nàng, lặng lẽ lắng nghe."), r, i), n.push({
			npc: r.id,
			silver: i
		});
	}
	return n;
}
function rn(e) {
	Kt(e);
	let t = (e, t, n) => Number.isInteger(e) && e >= t && e <= n;
	if (!Array.isArray(e.p.sisterhoods) || e.p.sisterhoods.length > 500 || !t(e.p.lastSisterEventMonth, -1, e.p.months) || !e.p.sisterInviteCooldowns || typeof e.p.sisterInviteCooldowns != "object") throw Error("Quan hệ tỷ muội không hợp lệ.");
	let n = /* @__PURE__ */ new Set();
	for (let r of e.p.sisterhoods) {
		if (!e.npcs.some((e) => e.id === r.npc && e.gender === "female") || ![
			"active",
			"broken",
			"departed"
		].includes(r.status) || !t(r.since, 0, e.p.months) || r.status !== "active" && !t(r.ended, r.since, e.p.months)) throw Error("Lời thề kim lan không hợp lệ.");
		if (r.status === "active") {
			if (n.has(r.npc)) throw Error("Tỷ muội bị lặp.");
			n.add(r.npc);
		}
	}
	if (n.size > 2) throw Error("Chỉ có thể kết nghĩa với hai tỷ muội cùng lúc.");
	for (let [n, r] of Object.entries(e.p.sisterInviteCooldowns)) if (!e.npcs.some((e) => e.id === n) || !t(r, 0, e.p.months)) throw Error("Thời điểm kết nghĩa không hợp lệ.");
	let r = e.sisterEvent;
	if (r && (!e.p.alive || !e.npcs.some((e) => e.id === r.npc && e.gender === "female") || r.month !== e.p.months || !({
		invite: [
			"offer",
			"temple",
			"portrait"
		],
		betrayal: ["offer", "courtyard"]
	}[r.kind] || []).includes(r.phase))) throw Error("Sự kiện kim lan không hợp lệ.");
}
