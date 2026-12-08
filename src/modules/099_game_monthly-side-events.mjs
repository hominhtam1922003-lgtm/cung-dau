var _b = {
	walk: .1,
	gift: .0175,
	bully: .07
}, vb = [
	"prince",
	"chancellor",
	"general",
	"physician"
], yb = (e) => !e.dowager?.active && e.p.alive && !e.intro && !e.p.outside && !e.p.prison && !N(e), bb = (e) => e.p.role === "consort" && e.p.rank >= 8;
function xb(e) {
	e.sideEvents ??= [], e.dateScene ??= null, e.p.lastSideEventMonth ??= -1, e.p.collectionRevision ??= 0, e.p.confiscatedItems ??= [], e.dowager?.active && (e.sideEvents = [], e.dateScene = null), bb(e) && (e.sideEvents = e.sideEvents.filter((e) => e.kind !== "bully"));
}
var Sb = (e) => e.roleClass === "consort" ? 200 + e.courtRank : e.roleClass === "candidate" || e.role === "candidate" ? 100 : e.role === "consort" ? 200 + e.rank : e.serviceRank || 0, Cb = (e) => bb(e) ? [] : e.npcs.filter((t) => t.gender === "female" && t.alive && !t.innerExiled && t.bond < 50 && Sb(t) > Sb(e.p)), wb = (e) => e.p.inventory.filter((t) => t !== "robe-0" && ![
	e.p.appearance.robe,
	e.p.appearance.ornament,
	e.p.pet
].includes(t) && M(t)), Tb = (e) => F(e) < .2 ? { kind: "life" } : {
	kind: "temporary",
	months: I(e, 3, 36)
};
function Eb(e) {
	if (xb(e), e.p.lastSideEventMonth === e.p.months || (e.p.lastSideEventMonth = e.p.months, !yb(e) || e.sideEvents.length)) return !1;
	let t = e.npcs.filter((e) => vb.includes(e.id) && e.alive && e.met), n = e.sideEvents.length;
	if (t.length && F(e) < _b.walk) {
		let n = L(e, t);
		e.sideEvents.push({
			kind: "walk",
			npc: n.id,
			month: e.p.months,
			exposed: F(e) < .3 && !nr(e, n.id),
			sentence: Tb(e)
		});
	}
	if (t.length && F(e) < _b.gift) {
		let n = L(e, t);
		e.sideEvents.push({
			kind: "gift",
			npc: n.id,
			month: e.p.months,
			gift: L(e, [
				"silk",
				"silk",
				"jade",
				"cage"
			]),
			bondGain: I(e, 1, 4)
		});
	}
	let r = Cb(e);
	if (F(e) < _b.bully && !bb(e)) {
		let t = r.length ? L(e, r) : null, n = wb(e), i = n.length && F(e) < .5 ? L(e, n) : null;
		e.sideEvents.push({
			kind: "bully",
			npc: t?.id ?? null,
			month: e.p.months,
			item: i,
			silver: I(e, 15, 45),
			envy: I(e, 5, 10)
		});
	}
	return hb(e), e.sideEvents.length > n;
}
function Db(e) {
	if (xb(e), !yb(e)) return e.sideEvents = [], null;
	let t = e.sideEvents[0];
	if (t?.kind === "bully" && t.npc && !Cb(e).some((e) => e.id === t.npc)) {
		let n = Cb(e);
		t.npc = n.length ? L(e, n).id : null;
	}
	return t || null;
}
function Ob(e, t = !1) {
	return yb(e) && !e.tea && !e.adoptionChoice && !e.dateScene && !e.event && !e.story && !e.result && !e.exam && !e.mini && !e.decree && !e.coronation && !e.fashion && !e.festival && !e.lake && !e.guqin && !e.caro && (t || !e.notices.length);
}
function kb(e, t) {
	return !bb(e) && t?.kind === "bully" && (t.item ? wb(e).includes(t.item) : e.p.silver >= t.silver);
}
function Ab(e, t) {
	return Mb(e, t, !1);
}
function jb(e) {
	let t = e.dateScene, n = e.sideEvents?.[0];
	if (!t || n?.kind !== "walk" || n.npc !== t.npc || n.month !== t.month) return { error: "Không có buổi hẹn đang chờ." };
	e.dateScene = null;
	let r = Mb(e, "accept", !0);
	return r?.error && (e.dateScene = t), r;
}
function Mb(e, t, n) {
	xb(e);
	let r = Db(e);
	if (!r || !Ob(e, n)) return { error: "Hãy hoàn thành việc trong tháng trước." };
	if (!({
		walk: ["accept", "decline"],
		gift: ["receive"],
		bully: ["give", "refuse"],
		disfigurement: ["continue"],
		fire: ["continue"]
	}[r.kind] || []).includes(t)) return { error: "Không có lựa chọn này." };
	if (["disfigurement", "fire"].includes(r.kind)) return e.sideEvents.shift(), gb(e, r);
	let i = e.npcs.find((e) => e.id === r.npc && e.alive);
	if (!i && r.kind !== "bully") return e.sideEvents.shift(), {
		ok: !0,
		unavailable: !0
	};
	if (r.kind === "walk" && t === "accept" && !n) return e.dateScene = {
		npc: r.npc,
		month: r.month
	}, {
		ok: !0,
		scene: !0
	};
	if (r.kind === "bully" && t === "give" && !kb(e, r)) return { error: "Món đồ đang được sử dụng, đã không còn trong túi hoặc nàng không đủ bạc." };
	e.sideEvents.shift(), i && (i.met = i.talked = !0);
	let a = i?.bond ?? 0, o = i ? `${i.role} ${i.name}` : "một vị phi tần phẩm cấp cao", s, c, l = !0, u = {};
	if (r.kind === "walk") {
		if (c = t === "accept" ? "Một cuộc dạo chơi" : "Khước từ lời hẹn", i.bond = P(i.bond + (t === "accept" ? 10 : -5), -100, 100), t === "decline") s = `Nàng từ chối lời mời của ${i.name}. Người ấy lặng lẽ cáo lui.`;
		else if (e.p.supplies.cage = Math.min(9999, e.p.supplies.cage + 1), s = `Nàng cùng ${i.name} dạo qua vườn vắng, trò chuyện bên hàng liễu. Người ấy tặng nàng một lồng thú kỳ duyên. Thiện cảm +${i.bond - a}.`, r.exposed && !nr(e, i.id)) {
			let t = s + " Chuyện bị người trong cung tố giác tới hoàng đế.";
			if (e.p.role === "maid") {
				let n = e.p.silver;
				e.p.silver = 0, u.silver = n ? -n : 0, c = "Lời nhắc nhở trong cung", l = !1, s = t + ` Nữ quan nhắc nhở nàng giữ phép tắc và phạt toàn bộ ${n} bạc đang có. Nàng được trở về tiếp tục công việc trong cung.`;
			} else {
				z(e, t, "encounter");
				let n = e.npcs.find((e) => e.id === "emperor" && e.alive);
				return n && n.bond < 50 ? (Zc(e, "punishment", t + " Hoàng đế nổi giận, ban chiếu xử tử."), e.p.death ? e.p.death.npc = i.id : e.result && (e.result.npc = i.id)) : (qn(e, t, r.sentence), e.p.death ? e.p.death.npc = i.id : e.result && (e.result.npc = i.id)), e.sideEvents = [], {
					ok: !0,
					exposed: !0,
					death: !e.p.alive
				};
			}
		}
	} else r.kind === "gift" ? (c = "Món quà gửi tới viện", i.bond = P(i.bond + (r.bondGain ?? I(e, 1, 4)), -100, 100), r.gift === "cage" ? (e.p.supplies.cage = Math.min(9999, e.p.supplies.cage + 1), s = `${i.name} sai người mang tới một lồng thú kỳ duyên, gửi lời chúc nàng bình an.`) : (Gc(e, r.gift, `Quà của ${i.name}`), s = `${i.name} gửi tặng nàng một ${r.gift === "jade" ? "rương ngọc" : "rương gấm"}, kèm đôi lời hỏi thăm.`), s += ` Thiện cảm +${i.bond - a}.`) : (c = t === "give" ? "Nhẫn nhịn cho qua" : "Không chịu khuất phục", Ce(e, i, "bully"), t === "give" ? r.item ? (e.p.inventory = e.p.inventory.filter((e) => e !== r.item), e.legacy.collection = e.legacy.collection.filter((e) => e !== r.item), e.p.confiscatedItems = [...new Set([...e.p.confiscatedItems, r.item])], e.p.collectionRevision++, s = `${o} lấy đi ${M(r.item).name}. Món đồ đã rời túi và không còn được tính trong bộ sưu tầm của kiếp này.`) : (e.p.silver -= r.silver, u.silver = -r.silver, s = `Nàng đưa ${r.silver} bạc cho ${o}, tạm tránh một trận gây khó dễ.`) : (u = {
		envy: r.envy,
		health: -5,
		reputation: -4,
		speech: -2
	}, cc(e, u), i && (i.rivalry = P(i.rivalry + 10)), l = !1, s = `Nàng không chịu giao nộp. ${o} làm nhục nàng trước mặt cung nhân rồi buông lời đe dọa. Đố kỵ +${r.envy}.`));
	return e.result = {
		title: c,
		text: s,
		dialogue: s,
		npc: i?.id ?? null,
		success: l,
		effects: u,
		bondBefore: a,
		bondAfter: i?.bond ?? 0,
		bondGain: (i?.bond ?? 0) - a,
		sideEvent: !0
	}, z(e, s, l ? "encounter" : "setback"), e.p.health <= 0 && Zc(e, "exhaustion", "Sức khỏe nàng suy kiệt sau những ngày bị chèn ép."), { ok: !0 };
}
function Nb(e) {
	xb(e);
	let t = (e, t, n) => Number.isInteger(e) && e >= t && e <= n;
	if (!Array.isArray(e.sideEvents) || e.sideEvents.length > 5 || !t(e.p.lastSideEventMonth, -1, e.p.months) || !t(e.p.collectionRevision, 0, 1e9) || !Array.isArray(e.p.confiscatedItems) || new Set(e.p.confiscatedItems).size !== e.p.confiscatedItems.length || e.p.confiscatedItems.some((e) => !M(e))) throw Error("Biến cố bên lề không hợp lệ.");
	if (e.dateScene) {
		let t = e.dateScene, n = e.sideEvents[0];
		if (!yb(e) || n?.kind !== "walk" || !vb.includes(t.npc) || t.npc !== n.npc || t.month !== n.month || t.month !== e.p.months || e.result || e.exam || e.event || e.story) throw Error("Buổi hẹn không hợp lệ.");
	}
	for (let n of e.sideEvents) {
		if (![
			"walk",
			"gift",
			"bully",
			"disfigurement",
			"fire"
		].includes(n.kind) || !["fire", "bully"].includes(n.kind) && !e.npcs.some((e) => e.id === n.npc) || n.month !== e.p.months) throw Error("Người hẹn gặp không hợp lệ.");
		if (n.kind === "fire" && (!Array.isArray(n.items) || n.items.length > 3 || new Set(n.items).size !== n.items.length || n.items.some((e) => !["robe", "hair"].includes(M(e)?.type) || [
			"robe-0",
			"robe-1",
			"robe-2",
			"robe-3"
		].includes(e)))) throw Error("Vật phẩm trong hỏa hoạn không hợp lệ.");
		if (n.kind === "disfigurement" && !e.npcs.some((e) => e.id === n.npc && e.gender === "female" && e.roleClass === "consort")) throw Error("Người hãm hại không hợp lệ.");
		if (["walk", "gift"].includes(n.kind) && !e.npcs.some((e) => e.id === n.npc && e.gender === "male" && e.met)) throw Error("Chưa từng gặp người hẹn.");
		if (n.kind === "bully" && n.npc !== null && !e.npcs.some((e) => e.id === n.npc && e.gender === "female")) throw Error("Người gây khó dễ không hợp lệ.");
		if (n.kind === "walk" && (!vb.includes(n.npc) || typeof n.exposed != "boolean" || !n.sentence || !["temporary", "life"].includes(n.sentence.kind) || n.sentence.kind === "temporary" && !t(n.sentence.months, 3, 36))) throw Error("Lời hẹn dạo chơi không hợp lệ.");
		if (n.kind === "gift" && (!vb.includes(n.npc) || ![
			"silk",
			"jade",
			"cage"
		].includes(n.gift) || n.bondGain !== void 0 && !t(n.bondGain, 1, 4))) throw Error("Quà tặng không hợp lệ.");
		if (n.kind === "bully" && (!t(n.silver, 15, 45) || !t(n.envy, 5, 10) || n.item !== null && !M(n.item))) throw Error("Yêu sách không hợp lệ.");
	}
}
function Pb(e) {
	let t = e.p;
	return !t.alive || t.outside || ![
		"maid",
		"candidate",
		"consort"
	].includes(t.role) ? null : t.role === "consort" && t.rank >= 5 ? "curse" : "water";
}
function Fb(e) {
	let t = Pb(e);
	return t ? e.npcs.filter((n) => n.alive && !n.innerExiled && n.gender === "female" && n.bond < 50 && (t === "curse" || Sb(n) > Sb(e.p))) : [];
}
function Ib(e) {
	let t = Pb(e), n = Fb(e);
	if (!t) return null;
	let r = n.length ? L(e, n) : null, i = r ? `${r.role} ${r.name}` : t === "water" ? "Một phi tần cấp cao" : "Một nữ nhân trong hậu cung";
	return t === "water" ? {
		kind: t,
		npc: r,
		title: "Nước lạnh giữa sân",
		text: `${i} cố tình hắt nước lên nàng rồi lớn tiếng trách mắng. Sức khỏe −4, uy danh −3. Lần đầu gặp để lại thiện cảm xấu.`
	} : {
		kind: t,
		npc: r,
		title: "Hình nhân yểm bùa",
		text: `${i} lén dùng hình nhân yểm bùa hãm hại nàng. Hình nhân bị phát hiện khiến nàng bất an, lời đồn lan khắp nội đình. Sức khỏe −4, uy danh −3.`
	};
}
