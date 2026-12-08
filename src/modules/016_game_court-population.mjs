var Ki = (e) => e.gender === "female" && ["service", "consort"].includes(e.roleClass), qi = (e) => e.npcs.filter((e) => Ki(e) && e.alive && !e.departure && !e.innerDeparture && (!e.innerExiled || Number.isInteger(e.innerExileUntil))), Ji = (e) => ({
	roleClass: e.roleClass,
	courtRank: e.courtRank,
	serviceRank: e.serviceRank || 0
}), Yi = (e) => e.roleClass === "consort" ? "c" + e.courtRank : "s" + e.serviceRank;
function Xi(e, t = qi(e)) {
	return e.courtPopulation = {
		initialCount: t.length,
		roles: t.map(Ji),
		lastMonth: e.p.months,
		serial: e.courtPopulation?.serial || 0
	}, e.courtPopulation;
}
function Zi(e) {
	if (!e.courtPopulation) {
		let t = new Set((e.dowager?.formerCourt || []).map((e) => e.id));
		Xi(e, e.npcs.filter((n) => Ki(n) && n.innerDeparture !== "dynasty-change" && !(e.dowager?.active && t.has(n.id))));
	}
	return e.courtPopulation;
}
function Qi(e, t) {
	let n = e.npcs.find((e) => e.id === "emperor" && e.alive), r = qi(e);
	return t.roleClass === "consort" && (!n || (n.ageMonths ?? n.age * 12) < 192) ? {
		roleClass: "service",
		courtRank: -1,
		serviceRank: 0
	} : (t.roleClass === "consort" && (t = {
		...t,
		courtRank: Math.min(7, t.courtRank)
	}), t.roleClass === "consort" && t.courtRank === 7 && r.filter((e) => e.roleClass === "consort" && e.courtRank === 7 && !e.deposed).length >= 3 ? {
		roleClass: "consort",
		courtRank: I(e, 0, 6),
		serviceRank: 0
	} : t);
}
function $i(e, t) {
	if (t.roleClass !== "consort" || t.courtRank !== 7) return;
	t.met = t.talked = !0;
	let n = `${t.name} đã được tấn phong làm ${t.role}.`;
	e.notices.push({
		kind: "npc-rank-decree",
		title: "Chiếu chỉ sắc phong",
		text: n,
		npc: t.id,
		name: t.name,
		rankTitle: t.role,
		appearance: structuredClone(t.appearance),
		month: e.p.months
	}), z(e, n, "court");
}
function ea(e) {
	let t = Zi(e);
	if (!e.p.alive || e.intro || e.p.outside || e.dowager?.active || !["maid", "consort"].includes(e.p.role) || e.p.months <= t.lastMonth) return [];
	t.lastMonth = e.p.months;
	let n = qi(e);
	if (!t.initialCount || n.length * 10 >= t.initialCount * 3) return [];
	let r = /* @__PURE__ */ new Map();
	for (let e of n) r.set(Yi(e), (r.get(Yi(e)) || 0) + 1);
	let i = t.roles.filter((e) => {
		let t = Yi(e), n = r.get(t) || 0;
		return n ? (r.set(t, n - 1), !1) : !0;
	});
	i.sort((e, t) => (t.courtRank ?? -1) - (e.courtRank ?? -1));
	let a = [], o = new Set(ct(e));
	for (; n.length + a.length < t.initialCount;) {
		let n = Qi(e, i.shift() || {
			roleClass: "service",
			courtRank: -1,
			serviceRank: 0
		}), r;
		do
			r = "court-arrival-" + ++t.serial;
		while (e.npcs.some((e) => e.id === r));
		let s = n.roleClass === "consort" && n.courtRank === 7, c = I(e, n.roleClass === "consort" ? 18 : 16, 25), l = st((t) => L(e, t), { used: o }), u = {
			id: r,
			name: l,
			...n,
			gender: "female",
			age: c,
			ageMonths: c * 12,
			bond: I(e, -10, 15),
			rivalry: I(e, 0, 25),
			kindness: I(e, 20, 90),
			alive: !0,
			met: !!e.dowager?.active || s,
			talked: !!e.dowager?.active || s,
			arrivalMonth: e.p.months,
			role: n.roleClass === "consort" ? Tc(e, n.courtRank, r) : Ct[n.serviceRank],
			appearance: {
				...Qs(e),
				robe: n.roleClass === "consort" ? "robe-" + bt(n.courtRank) : L(e, Hn(n.serviceRank)).id,
				ornament: n.roleClass === "consort" ? "hair-" + L(e, [
					9,
					12,
					13,
					15,
					18,
					20,
					23,
					38
				]) : "hair-5"
			}
		};
		e.dowager?.active && n.roleClass === "consort" && (u.dowagerCourt = !0), e.npcs.push(u), a.push(u), e.world?.positions && (e.world.positions[r] = "garden"), $i(e, u);
	}
	return e.world && (e.world.month = -1), a;
}
function ta(e) {
	let t = e.notices.findIndex((e) => e.kind === "npc-rank-decree");
	if (t >= 0) {
		let [n] = e.notices.splice(t, 1), r = e.npcs.find((e) => e.id === n.npc && e.alive && !e.deposed && !e.innerExiled);
		if (r && !e.dowager?.active) {
			let t = e.courtCeremonies ??= [];
			!t.some((e) => e.npc === r.id) && e.coronation?.npc !== r.id && t.unshift({
				npc: r.id,
				month: n.month
			}), Li(e);
		}
	}
	return { ok: t >= 0 };
}
