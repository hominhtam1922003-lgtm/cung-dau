var Il = new Set([
	"prince",
	"general",
	"physician",
	"chancellor"
]), Ll = (e) => e <= 60 ? 0 : Math.min(.9, .02 + (e - 60) * .008), Rl = (e) => 1 - (1 - Ll(e)) ** (1 / 12);
function zl(e) {
	e.p.mortality ??= {
		lastMonth: e.p.months,
		pending: []
	};
	for (let t of e.p.innerCourt?.staff || []) t.serviceSince ??= e.p.months;
}
function Bl(e) {
	zl(e);
	let t = e.p.mortality;
	if (!(!e.p.alive || t.lastMonth >= e.p.months)) {
		t.lastMonth = e.p.months;
		for (let n of e.npcs) n.alive && !n.innerExiled && !n.departure && (n.gender === "female" || Il.has(n.id) || n.assetId) && n.age > 60 && !t.pending.some((e) => e.id === n.id) && F(e) < Rl(n.age) && t.pending.push({
			id: n.id,
			name: n.name,
			cause: F(e) < .5 ? "disease" : "longevity"
		});
	}
}
function Vl(e) {
	zl(e);
	let t = e.p.innerCourt;
	if (!e.p.alive || !t) return 0;
	let n = t.staff.filter((t) => e.p.months - t.serviceSince >= 360);
	if (!n.length) return 0;
	t.staff = t.staff.filter((e) => !n.includes(e));
	for (let t of n) e.p.mortality.pending.push({
		servant: t.id,
		name: t.name,
		cause: "longevity"
	});
	return n.length;
}
function Hl(e) {
	if (zl(e), !e.p.alive) return !1;
	let t = e.p.mortality.pending.splice(0);
	if (!t.length) return !1;
	let n = new Set([e.p.name, ...e.npcs.map((e) => e.name)]);
	for (let r of t) {
		if (r.servant) {
			let t = `Nô bộc ${r.name} đã qua đời vì tuổi cao sau 30 năm phục vụ.`;
			e.notices.push({
				kind: "mortality",
				title: "Tin buồn Nội viện",
				text: t
			}), z(e, t, "court");
			continue;
		}
		let t = e.npcs.find((e) => e.id === r.id && e.name === r.name && e.alive);
		if (!t) continue;
		let i = JSON.parse(JSON.stringify(t)), a = t.maleConsort?.active === !0;
		if (a && (t.maleConsort.active = !1, t.maleConsort.ended = e.p.months, e.dowager?.retinue?.archive.push({
			...t,
			alive: !1,
			deathCause: r.cause
		})), t.assetId) {
			t.alive = !1, t.deathCause = r.cause;
			let n = `Thị quân ${t.name} đã qua đời vì ${r.cause === "disease" ? "bệnh tật" : "tuổi cao"}, hưởng thọ ${t.age} tuổi.`;
			e.notices.push({
				kind: "mortality",
				title: "Cáo phó thị quân",
				text: n,
				person: i,
				cause: r.cause
			}), z(e, n, "family");
			continue;
		}
		let o = st((t) => L(e, t), {
			gender: t.gender,
			used: n,
			surname: t.id === "prince" ? L(e, et) : null
		}), s = I(e, 20, Math.min(35, t.age - 1)), c;
		if (Il.has(t.id)) {
			c = {
				...ci.find((e) => e.id === t.id),
				name: o,
				age: s,
				gender: "male",
				alive: !0,
				bond: 0,
				rivalry: 0,
				met: !1,
				talked: !1,
				portraitVariant: L(e, na.filter((e) => e !== t.portraitVariant)),
				appearance: { ...Qs(e) }
			}, c.ageMonths = c.age * 12, c.formerPrince = !1, t.id === "prince" && e.imperialSecret?.status === "accepted" && (e.imperialSecret.status = "concluded");
			let n = r.cause === "disease" ? `${t.role} ${t.name} đã qua đời vì bệnh tật. ${c.name}, ${c.age} tuổi, được bổ nhiệm làm ${c.role}.` : `${t.role} ${t.name} đã qua đời vì tuổi cao. ${c.name}, ${c.age} tuổi, được bổ nhiệm làm ${c.role}.`;
			e.notices.push({
				kind: "mortality",
				title: a ? "Cáo phó thị quân" : "Cáo phó và bổ nhiệm",
				text: n,
				person: i,
				cause: r.cause
			}), z(e, n, "court"), e.npcs[e.npcs.indexOf(t)] = c;
		} else {
			let n = 0;
			for (; e.npcs.some((e) => e.id === "npc-" + n);) n++;
			t.alive = !1, t.deathCause = r.cause;
			let i = Qi(e, {
				roleClass: t.roleClass,
				courtRank: t.courtRank,
				serviceRank: t.serviceRank || 0
			});
			c = {
				id: "npc-" + n,
				name: o,
				age: s,
				gender: "female",
				alive: !0,
				...i,
				bond: 0,
				rivalry: 0,
				kindness: I(e, 20, 90),
				met: !1,
				talked: !1,
				arrivalMonth: e.p.months,
				appearance: {
					...Qs(e),
					robe: i.roleClass === "consort" ? "robe-" + bt(i.courtRank) : L(e, Hn(i.serviceRank)).id,
					ornament: i.roleClass === "consort" ? t.appearance.ornament : "hair-5"
				}
			}, c.role = i.roleClass === "consort" ? Tc(e, i.courtRank, c.id) : Ct[i.serviceRank], c.ageMonths = c.age * 12, c.dowagerCourt = t.dowagerCourt, e.npcs.push(c), $i(e, c), e.courtCeremonies = e.courtCeremonies?.filter((e) => e.npc !== t.id) || [];
			for (let [n, r] of Object.entries(e.world?.residents || {})) r === t.id && (e.world.residents[n] = c.id);
			e.world?.positions && (e.world.positions[c.id] = e.world.positions[t.id] || "garden", delete e.world.positions[t.id]);
		}
	}
	return !0;
}
function Ul(e) {
	zl(e);
	let t = e.p.mortality, n = (e, t, n) => Number.isInteger(e) && e >= t && e <= n;
	if (!n(t.lastMonth, 0, e.p.months) || !Array.isArray(t.pending) || t.pending.length > e.npcs.length + 10 || t.pending.some((t) => !t || typeof t.name != "string" || t.name.length > 60 || !["disease", "longevity"].includes(t.cause) || !(typeof t.id == "string" && e.npcs.some((e) => e.id === t.id) || typeof t.servant == "string" && /^servant-\d+$/.test(t.servant)))) throw Error("Invalid monthly mortality state.");
	for (let t of e.p.innerCourt?.staff || []) if (!n(t.serviceSince, 0, e.p.months)) throw Error("Invalid servant service duration.");
}
