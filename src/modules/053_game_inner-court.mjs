var uh = [
	{
		name: "Bình thường",
		color: "#272022",
		weight: 48,
		min: 0,
		max: 34,
		wage: [2, 4],
		next: 95,
		cost: 100
	},
	{
		name: "Ưu tú",
		color: "#256237",
		weight: 28,
		min: 24,
		max: 55,
		wage: [5, 7],
		next: 150,
		cost: 200
	},
	{
		name: "Tinh anh",
		color: "#2058a0",
		weight: 15,
		min: 44,
		max: 73,
		wage: [8, 11],
		next: 210,
		cost: 300
	},
	{
		name: "Kiệt xuất",
		color: "#7938a0",
		weight: 7,
		min: 63,
		max: 90,
		wage: [12, 16]
	},
	{
		name: "Siêu việt",
		color: "#8a5700",
		weight: 2,
		min: 82,
		max: 100,
		wage: [17, 20]
	}
], dh = {
	skill: "Khéo léo",
	wit: "Mưu trí",
	courage: "Dũng cảm"
}, fh = (e) => e.p.alive && !e.p.outside && e.p.role === "consort" && (e.dowager?.active === !0 || e.p.rank >= 6), ph = (e) => fh(e) ? e.dowager?.active ? 10 : e.p.rank - 5 : 0;
function mh(e, t = e.p.palace) {
	return fh(e) && t && t === e.p.palace && e.world.residents[t] === "player" ? li.find((e) => e.residence && e.id === t) : null;
}
function hh(e) {
	return e.p.innerCourt ??= {
		introduced: !1,
		draws: 0,
		lastPayroll: e.p.months,
		staff: [],
		lynx: []
	};
}
function gh(e) {
	!fh(e) || e.p.prison || N(e) || mh(e) || e.decree || li.some((t) => t.residence && !e.world.residents[t.id]) && (e.decree = {
		title: R(e.p),
		reason: "Được ban nơi ở riêng trong hậu cung",
		month: e.p.months
	});
}
function _h(e) {
	let t = mh(e);
	if (!t) return;
	let n = hh(e);
	n.introduced || (n.introduced = !0, e.notices.push({
		kind: "inner-court",
		title: "Phân phó Nội viện",
		text: `Mời nương nương ghé ${t.name} ở bản đồ Hoàng cung để phân phó công việc.`
	}));
}
var vh = (e) => !!mh(e) && !e.p.prison && !N(e), yh = (e) => e.p.innerCourt?.draws ? 100 : 0, bh = () => ({ error: "Thuộc hạ này không còn ở Nội viện." }), xh = (e) => Object.values(e.stats).reduce((e, t) => e + t, 0);
function Sh(e) {
	let t = uh[e.rarity];
	return !!t.next && xh(e) >= t.next;
}
function Ch(e) {
	if (!vh(e)) return { error: "Chưa thể vào Nội viện." };
	let t = e.p, n = hh(e), r = yh(e);
	if (n.pending) return {
		ok: !0,
		servant: n.pending
	};
	if (n.staff.length >= ph(e)) return { error: "Nội viện đã đủ thuộc hạ." };
	if (t.silver < r || r && t.actions < 1) return { error: "Cần 100 bạc và 1 thể lực để rút thẻ." };
	let i = I(e, 1, 100), a = uh.findIndex((e) => (i -= e.weight) <= 0), o = uh[a], s = F(e) < .5 ? "eunuch" : "maid", c = st((t) => L(e, t), {
		gender: s === "eunuch" ? "male" : "female",
		used: new Set([
			t.name,
			...e.npcs.map((e) => e.name),
			...n.staff.map((e) => e.name)
		])
	}), l = {
		id: "servant-" + ++n.draws,
		type: s,
		name: c,
		rarity: a,
		loyalty: 30,
		wage: I(e, ...o.wage),
		stats: Object.fromEntries(Object.keys(dh).map((t) => [t, I(e, o.min, o.max)])),
		train: -1,
		reward: -1,
		task: -1
	};
	return s === "eunuch" ? l.portrait = I(e, 0, 19) : l.appearance = {
		...Qs(e),
		robe: L(e, Hn(0)).id,
		ornament: "hair-5"
	}, t.silver -= r, r && t.actions--, n.pending = l, z(e, `Nội vụ phủ tiến cử ${c}.`, "court"), {
		ok: !0,
		servant: l
	};
}
function wh(e, t) {
	let n = hh(e), r = n.pending;
	if (!r) return { error: "Không có nô bộc đang chờ lựa chọn." };
	if (t) {
		if (!vh(e)) return { error: "Chưa thể vào Nội viện." };
		if (n.staff.length >= ph(e)) return { error: "Nội viện đã đủ thuộc hạ." };
		r.serviceSince = e.p.months, n.staff.push(r);
	}
	n.pending = null;
	let i = t ? `${r.name} vào hầu tại Nội viện.` : `Đã từ bỏ ${r.name}.`;
	return z(e, i, "court"), {
		ok: !0,
		servant: r,
		text: i
	};
}
function Th(e, t, n) {
	if (!vh(e)) return { error: "Chưa thể vào Nội viện." };
	let r = hh(e), i = r.staff.find((e) => e.id === t);
	return i ? n(i, e.p, r) : bh();
}
function Eh(e, t, n, r) {
	return Th(e, t, (t, i, a) => {
		if (n === "dismiss") return a.staff = a.staff.filter((e) => e !== t), z(e, `${t.name} đã rời Nội viện.`, "court"), {
			ok: !0,
			text: `Đã cho ${t.name} rời Nội viện.`
		};
		if (n === "reward") {
			if (t.reward === i.months || i.silver < 10 || i.actions < 1 || t.loyalty === 100) return { error: "Cần 10 bạc và 1 thể lực. Mỗi tháng chỉ ban thưởng một lần." };
			let n = Math.min(100 - t.loyalty, I(e, 1, 10));
			return i.silver -= 10, i.actions--, t.loyalty += n, t.reward = i.months, {
				ok: !0,
				text: `${t.name} nhận thưởng. Trung thành +${n}.`
			};
		}
		if (n === "train" && Object.hasOwn(dh, r)) {
			if (t.rarity >= 3 || t.train === i.months || i.silver < 10 || t.stats[r] >= 100) return { error: "Chưa thể bồi dưỡng chỉ số này." };
			let n = Math.min(100 - t.stats[r], I(e, 1, 4));
			return i.silver -= 10, t.stats[r] += n, t.train = i.months, {
				ok: !0,
				text: `${t.name} · ${dh[r]} +${n}.`
			};
		}
		if (n === "upgrade") {
			let n = uh[t.rarity];
			return !Sh(t) || i.silver < n.cost ? { error: "Chưa đủ điều kiện nâng tư chất." } : (i.silver -= n.cost, t.rarity++, t.wage = I(e, ...uh[t.rarity].wage), {
				ok: !0,
				text: `${t.name} đạt tư chất ${uh[t.rarity].name}.`
			});
		}
		return { error: "Lựa chọn không hợp lệ." };
	});
}
function Dh(e) {
	return (e.roleClass === "consort" ? [
		12,
		14,
		16,
		18,
		20,
		23,
		26,
		29,
		32,
		35
	][P(e.courtRank ?? 0, 0, 9)] : [
		5,
		7,
		9,
		11
	][P(e.serviceRank ?? 0, 0, 3)]) / 100;
}
function Oh(e) {
	if (e.p.alive) {
		for (let t of e.npcs) if (!(!t.alive || t.innerDeparture || !t.appearance?.disfigured || t.disfiguredMonth >= e.p.months || t.lastRecoveryMonth >= e.p.months) && (t.lastRecoveryMonth = e.p.months, !(F(e) >= Dh(t)) && (t.appearance.disfigured = !1, delete t.appearance.scarStyle, delete t.disfiguredMonth, t.met))) {
			let n = `${t.name} đã tự mua Dịch Dung Đan chữa vết thương, khôi phục dung mạo.`;
			z(e, n, "court"), e.notices.push({
				kind: "inner-court",
				title: "Khôi phục dung mạo",
				text: n
			});
		}
	}
}
function kh(e) {
	for (let t of e.npcs) if (t.slapUntil != null && e.p.months >= t.slapUntil && (delete t.slapUntil, delete t.appearance.slapped), t.innerExileUntil != null && e.p.months >= t.innerExileUntil) {
		if (t.roleClass === "consort") {
			let n = Nr(e, t, t.courtRank);
			n !== t.courtRank && (t.courtRank = n, t.role = Tc(e, n, t.id), t.appearance.robe = "robe-" + bt(n));
		}
		t.innerExiled = !1, delete t.innerExileUntil, e.world.positions[t.id] = "garden";
		let n = `${t.name} hết hạn lãnh cung, được trở lại hậu cung.`;
		e.notices.push({
			kind: "inner-court",
			title: "Mãn hạn lãnh cung",
			text: n
		}), z(e, n, "court");
	}
}
function Ah(e) {
	Vl(e), kh(e), Oh(e);
	let t = e.p.innerCourt;
	if (!(!t || t.lastPayroll >= e.p.months || !e.p.alive)) {
		t.lastPayroll = e.p.months;
		for (let n of t.staff) {
			if (e.p.silver >= n.wage) {
				e.p.silver -= n.wage;
				continue;
			}
			let t = Math.min(n.loyalty, 20);
			n.loyalty -= t;
			let r = n.loyalty ? `${n.name} chưa được lĩnh bổng lộc. Trung thành −${t}.` : `${n.name} bỏ đi vì không được trả bổng lộc.`;
			e.notices.push({
				kind: "inner-court",
				title: "Bổng lộc Nội viện",
				text: r
			}), z(e, r, "court");
		}
		t.staff = t.staff.filter((e) => e.loyalty > 0);
	}
}
function jh(e, t) {
	let n = hh(e);
	n.lynx.includes(t) || n.lynx.push(t);
}
function Mh(e) {
	if (!vh(e)) return null;
	let t = (e.p.innerCourt?.staff.filter((e) => e.loyalty > 0) ?? []).reduce((e, t) => !e || t.stats.courage > e.stats.courage ? t : e, null);
	return t && F(e) < t.stats.courage * .006 ? t : null;
}
var Nh = (e) => e.roleClass === "consort" ? 4 + e.courtRank : e.serviceRank ?? 0, Ph = (e) => e.p.role === "consort" ? 4 + e.p.rank : e.p.serviceRank ?? 0;
function Fh(e, t) {
	return e.npcs.filter((n) => n.alive && n.met && n.talked && !n.innerExiled && (t === "flatter" ? n.gender === "male" || n.gender === "female" && Nh(n) >= Ph(e) : t === "punish" ? n.gender === "female" && Nh(n) < Ph(e) : t === "plot" ? n.gender === "female" && Nh(n) >= Ph(e) : !1));
}
function Ih(e, t, n, r) {
	let i = Ph(e) - Nh(n);
	return P(((r === "slap" ? 35 : 20) + i * 5 + t.rarity * 6) / 100, .05, r === "slap" ? .9 : .85);
}
function Lh(e, t, n, r) {
	if (F(e) < Ih(e, t, n, r)) {
		if (r === "slap") return n.appearance.slapped = !0, n.slapUntil = e.p.months + 3, zh(e, "Vả mặt", `${t.name} tuân lệnh vả mặt ${n.name}. Một dấu tay đỏ hiện trên má, sẽ tan sau 3 tháng.`, !0);
		let i = n.roleClass === "service", a = i || F(e) < .2;
		n.innerExiled = !0, e.courtCeremonies = e.courtCeremonies.filter((e) => e.npc !== n.id), e.coronation?.npc === n.id && (e.coronation = null);
		for (let [t, r] of Object.entries(e.world.residents)) r === n.id && delete e.world.residents[t];
		delete e.world.positions[n.id];
		let o;
		if (a) n.alive = !1, n.innerDeparture = i ? "expelled" : "permanent-exile", delete n.innerExileUntil, o = i ? "bị phạt đánh và đuổi khỏi cung" : "bị đày vào lãnh cung vĩnh viễn";
		else {
			let t = I(e, 3, 36);
			n.innerExileUntil = e.p.months + t, o = `bị đày vào lãnh cung ${t} tháng`;
		}
		return zh(e, "Giáng tội", `${t.name} dựng lời buộc tội ${n.name}. ${n.name} ${o}.`, !0);
	}
	if (r === "slap" && F(e) < .5) return zh(e, "Tránh được cái tát", `${n.name} kịp tránh khỏi tay ${t.name}. Lệnh trừng phạt không thành.`, !1);
	let i = e.npcs.find((e) => e.id === "emperor" && e.alive), a = I(e, 5, 20), o = I(e, 1, 6), s = i?.bond;
	i && (i.bond = P(i.bond - a, -100, 100));
	let c = `${n.name} tố ngược việc bạn lạm quyền đến tai Hoàng đế.${i ? ` Thiện cảm Hoàng đế ${i.bond - s}.` : ""}`;
	return F(e) < .5 ? (qn(e, c, {
		kind: "temporary",
		months: o,
		minMonths: 1
	}), { ok: !0 }) : (e.p.prison = Math.max(e.p.prison, o), zh(e, "Bị tố lạm quyền", c + ` Bạn bị cấm túc ${o} tháng.`, !1));
}
function Rh(e, t) {
	let n = [];
	return (t.roleClass === "consort" ? t.courtRank >= 0 : t.serviceRank > 0) && n.push(["demote", "Làm cho người đó bị giáng cấp"]), t.innerExiled || n.push(["exile", t.roleClass === "service" ? "Phạt đánh và đuổi khỏi cung" : "Làm cho người đó vào lãnh cung"]), (e.p.innerCourt?.lynx.includes(t.id) || e.p.disfigurement?.npc === t.id) && !t.appearance.disfigured && n.push(["lynx", "Trả thù việc thả linh miêu"]), n;
}
function zh(e, t, n, r) {
	return e.result = {
		title: t,
		text: n,
		success: r,
		effects: {}
	}, z(e, n, r ? "success" : "setback"), { ok: !0 };
}
var Bh = (e) => (12 + e.rarity * 6 + e.stats.skill * .45) / 100;
function Vh(e, t) {
	let n = t.roleClass === "consort" ? t.courtRank : t.serviceRank;
	return t.roleClass === "consort" && n === 9 ? Math.min(20, 2 + e.rarity * 2 + e.stats.wit * .1) / 100 : P((15 + e.rarity * 3 + e.stats.wit * .6 - n * 2.3) / 100, .07, .88);
}
function Hh(e, t) {
	if (e.p.role === "consort" && e.p.rank >= 8 || e.npcs.some((e) => e !== t && e.alive && !e.deposed && !e.innerExiled && e.roleClass === "consort" && e.courtRank === 9)) return "";
	let n = e.npcs.filter((e) => e !== t && e.alive && e.gender === "female" && e.roleClass === "consort" && !e.deposed && !e.innerExiled);
	if (!n.length) {
		let t = 0;
		for (; e.npcs.some((e) => e.id === "npc-" + t);) t++;
		let r = {
			id: "npc-" + t,
			name: st((t) => L(e, t), { used: new Set([e.p.name, ...e.npcs.map((e) => e.name)]) }),
			gender: "female",
			age: I(e, 20, 35),
			roleClass: "consort",
			courtRank: 6,
			serviceRank: 0,
			bond: 0,
			rivalry: 0,
			kindness: I(e, 20, 90),
			alive: !0,
			met: !1,
			talked: !1,
			appearance: {
				...Qs(e),
				robe: "robe-" + bt(6)
			}
		};
		e.npcs.push(r), n = [r];
	}
	for (let t of n) t.emperorFavor ??= I(e, 0, 100);
	n.sort((e, t) => t.courtRank - e.courtRank || t.emperorFavor - e.emperorFavor || e.id.localeCompare(t.id));
	let r = n[0];
	r.courtRank = 9, r.role = Tc(e, 9, r.id), r.lastPromotionMonth = e.p.months, r.appearance.robe = "robe-" + bt(9), e.courtCeremonies = e.courtCeremonies.filter((e) => e.npc !== r.id), e.coronation?.npc === r.id && (e.coronation = null), e.world.positions[r.id] = Object.entries(e.world.residents).find(([, e]) => e === r.id)?.[0] || "garden";
	let i = `Hoàng đế lập ${r.name} làm Hoàng hậu, tiếp quản trung cung.`;
	return e.notices.push({
		kind: "inner-court",
		title: "Sắc lập Hoàng hậu",
		text: i,
		npcCoronation: r.id
	}), Ir(e) && e.courtCeremonies.push({
		npc: r.id,
		month: e.p.months
	}), z(e, i, "court"), " " + i;
}
function Uh(e, t, n, r) {
	let i = F(e) < Bh(t), a = n.bond, o = I(e, 1, 10);
	n.bond = P(a + (i ? o : -o), -100, 100);
	let s = n.bond - a;
	if (i) {
		let r = "";
		if (F(e) < .35) {
			let t = I(e, 0, 4);
			if (t === 4) {
				let t = e.p.silver;
				e.p.silver = Math.min(999999, e.p.silver + I(e, 50, 200)), r = ` và tặng bạn ${e.p.silver - t} bạc`;
			} else t === 3 ? e.p.supplies.cage < 9999 ? (e.p.supplies.cage++, r = " và tặng bạn một lồng thú kỳ duyên") : (Gc(e, "jade", "Quà đáp lễ từ " + n.name, !1), r = " và tặng bạn một rương ngọc") : (Gc(e, [
				"wood",
				"silk",
				"jade"
			][t], "Quà đáp lễ từ " + n.name, !1), r = " và tặng bạn một " + [
				"rương gỗ",
				"rương gấm",
				"rương ngọc"
			][t]);
		}
		return zh(e, "Khéo lời lấy lòng", `${t.name} giúp bạn lấy lòng ${n.name} thành công. ${n.name} vui vẻ khen bạn có thuộc hạ giỏi ăn nói${r}. Thiện cảm ${s > 0 ? "+" : ""}${s}.`, !0);
	}
	let c = F(e) < .25, l = c ? 0 : Math.min(t.loyalty, I(e, 10, 20));
	t.loyalty -= l, (c || t.loyalty === 0) && (r.staff = r.staff.filter((e) => e !== t));
	let u = c ? ` ${t.name} bị đuổi vào tạp dịch.` : t.loyalty === 0 ? ` ${t.name} bỏ đi.` : ` Trung thành của ${t.name} −${l}.`;
	return zh(e, "Lời nói phật lòng", `${t.name} thay bạn lấy lòng ${n.name}, nhưng lời nói thiếu khéo léo khiến đối phương phật lòng. Thiện cảm ${s}.${u}`, !1);
}
function Wh(e, t, n, r) {
	let i = n.roleClass === "consort" ? n.courtRank : n.serviceRank;
	if (F(e) < Vh(t, n)) {
		let a;
		if (r === "lynx") n.appearance.disfigured = !0, delete n.appearance.scarStyle, n.disfiguredMonth = e.p.months, a = "bị hủy dung";
		else if (e.courtCeremonies = e.courtCeremonies.filter((e) => e.npc !== n.id), r === "exile") {
			n.innerExiled = !0;
			for (let [t, r] of Object.entries(e.world.residents)) r === n.id && delete e.world.residents[t];
			delete e.world.positions[n.id], n.roleClass === "service" ? (n.alive = !1, n.innerDeparture = "expelled", delete n.innerExileUntil, a = "bị phạt đánh và đuổi khỏi cung") : a = "bị đưa vào lãnh cung";
		} else {
			if (n.roleClass === "consort") {
				if (n.courtRank = Nr(e, n, n.courtRank - 1), n.courtRank < 0 ? (n.roleClass = "service", n.serviceRank = 0, n.deposed = !0, n.role = Ct[0], n.appearance.robe = L(e, Hn(0)).id) : (n.role = Tc(e, n.courtRank, n.id), n.appearance.robe = "robe-" + bt(n.courtRank)), n.courtRank < 6) for (let [t, r] of Object.entries(e.world.residents)) r === n.id && delete e.world.residents[t];
			} else n.role = Ct[--n.serviceRank], n.appearance.robe = L(e, Hn(n.serviceRank)).id;
			a = `bị giáng xuống ${n.role}`;
		}
		let o = zh(e, "Kế đã thành", `${t.name} thực hiện kế hoạch thành công. ${n.name} ${a}.`, !0);
		return i === 9 && n.roleClass === "consort" && r !== "lynx" && Hh(e, n), o;
	}
	let a = e.npcs.find((e) => e.id === "emperor" && e.alive), o = a?.bond;
	a && (a.bond = P(a.bond - I(e, 5 + i, 10 + i * 2), -100, 100));
	let s = a ? ` Thiện cảm Hoàng đế ${a.bond - o}.` : "", c = `Kế của ${t.name} nhằm vào ${n.name} bị phát giác.${s}`, l = F(e);
	if (a && l < .12 + i * .065) {
		if (i >= 8 && l < .12) return qn(e, c, { kind: "life" }), { ok: !0 };
		if (l < .12 + i * .035) return qn(e, c, {
			kind: "temporary",
			months: I(e, 1, Math.min(36, 4 + i * 4)),
			minMonths: 1
		}), { ok: !0 };
		let t = I(e, 1, 2 + i);
		return e.p.prison = Math.max(e.p.prison, t), zh(e, "Âm mưu bại lộ", c + ` Bạn bị cấm túc ${t} tháng.`, !1);
	}
	return zh(e, "Âm mưu bại lộ", c, !1);
}
function Gh(e, t, n, r, i) {
	return Th(e, t, (t, a, o) => {
		if (t.loyalty <= 50 || t.task === a.months || a.actions < 1) return { error: "Cần trung thành trên 50 và 1 thể lực. Mỗi tháng chỉ sai một việc." };
		if (![
			"flatter",
			"plot",
			"punish"
		].includes(n)) return { error: "Công việc không hợp lệ." };
		let s = Fh(e, n).find((e) => e.id === r);
		if (!s || n === "plot" && !Rh(e, s).some(([e]) => e === i) || n === "punish" && !["slap", "condemn"].includes(i)) return { error: "Không thể chọn người hoặc công việc này." };
		if (a.actions--, t.task = a.months, n === "plot" || n === "punish") {
			let t = a.stats.malice, n = a.envy;
			cc(e, {
				malice: I(e, 1, 20),
				envy: I(e, 1, 20)
			}), z(e, `Sai thuộc hạ hại ${s.name}: Ác +${a.stats.malice - t}, Đố kỵ +${a.envy - n}.`, "setback");
		}
		let c = n === "flatter" ? Uh(e, t, s, o) : n === "punish" ? Lh(e, t, s, i) : Wh(e, t, s, i);
		return e.p.alive && e.result && (e.result.innerCourtTarget = s.id), c;
	});
}
function Kh(e) {
	let t = e.p.innerCourt;
	if (!t) return;
	let n = (e, t, n) => Number.isInteger(e) && e >= t && e <= n;
	if (typeof t.introduced != "boolean" || !n(t.draws, 0, 1e8) || !n(t.lastPayroll, 0, e.p.months) || !Array.isArray(t.lynx) || t.lynx.some((t) => !e.npcs.some((e) => e.id === t && e.gender === "female")) || !Array.isArray(t.staff) || t.staff.length > (e.dowager?.active ? 10 : 4) || new Set(t.staff.map((e) => e.id)).size !== t.staff.length || [...t.staff, ...t.pending ? [t.pending] : []].some((t) => !/^servant-\d+$/.test(t.id) || !["maid", "eunuch"].includes(t.type) || typeof t.name != "string" || t.name.length > 60 || !n(t.rarity, 0, 4) || !n(t.loyalty, 1, 100) || !n(t.wage, ...uh[t.rarity].wage) || !Object.keys(dh).every((e) => n(t.stats?.[e], 0, 100)) || ![
		"train",
		"reward",
		"task"
	].every((r) => n(t[r], -1, e.p.months)) || (t.type === "eunuch" ? !n(t.portrait, 0, 19) : !t.appearance))) throw Error("Dữ liệu Nội viện không hợp lệ.");
}
