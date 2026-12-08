var oa = (e, t) => {
	for (let n = t.length - 1; n > 0; n--) {
		let r = I(e, 0, n);
		[t[n], t[r]] = [t[r], t[n]];
	}
	return t;
}, sa = {
	emperor: 500,
	prince: 400,
	chancellor: 300,
	general: 200,
	physician: 100
};
function ca(e) {
	return e.gender === "male" ? sa[e.id] || 0 : e.roleClass === "consort" ? 100 + e.courtRank : 10 + (e.serviceRank || 0);
}
function la(e, t) {
	return e.npcs.filter((n) => n.alive && !n.innerExiled && (!n.pactPet || ne(e, n)) && n.met && n.talked && n.gender === t).sort((e, t) => ca(t) - ca(e) || e.name.localeCompare(t.name, "vi"));
}
var ua = {
	"emperor:3": "emperor-young3-v18.webp",
	"physician:3": "physician-young3-v18.webp",
	"physician:4": "physician-young4-v18.webp"
};
function da(e) {
	if (e.pactPet) return e.fullBody;
	e.portraitIdentity && (e = {
		...e,
		id: e.portraitIdentity
	});
	let t = ra(e);
	if (t) return t;
	let n = ua[e.id + ":" + (e.portraitVariant || 0)];
	return n ? "assets/npcs/" + n : e.id === "general" && [3, 4].includes(e.portraitVariant) ? `assets/npcs/general-young${e.portraitVariant}-v12.webp` : ["general", "chancellor"].includes(e.id) && e.portraitVariant === 1 ? `assets/npcs/${e.id}-young-v12.webp` : `assets/npcs/${e.id}${e.portraitVariant ? "-v" + e.portraitVariant : ""}.webp`;
}
function fa(e) {
	for (let t of e.npcs) {
		if (t.gender === "male") {
			t.portraitVariant ??= 0, (e.courtVersion || 0) < 12 && (t.age < 20 || t.age > 32) && (t.age = 20 + (t.age + t.id.length) % 13);
			continue;
		}
		if (t.roleClass) {
			t.roleClass === "service" && !vr({ role: "maid" }, M(t.appearance.ornament)) && (t.appearance.ornament = "hair-5");
			continue;
		}
		let n = St.findIndex((e) => e.name === t.role || e.titles?.includes(t.role));
		t.roleClass = n >= 0 ? "consort" : "service", t.courtRank = n, t.serviceRank = n < 0 ? Math.max(0, {
			Thượngcung: 3,
			Chưởngsự: 1
		}[t.role.replaceAll(" ", "")] ?? Ct.indexOf(t.role)) : 0, t.roleClass === "service" && !vr({ role: "maid" }, M(t.appearance.ornament)) && (t.appearance.ornament = "hair-5");
	}
	aa(e), e.courtVersion = 12;
}
var pa = (e) => e.npcs.filter((e) => e.gender === "female" && e.alive && !e.innerExiled && !e.departure && e.age >= 16 && e.age <= 150);
function ma(e) {
	let t = new Set([e.p.name, ...e.npcs.map((e) => e.name)]), n = pa(e);
	for (; n.length < 7;) {
		let r = 0;
		for (; e.npcs.some((e) => e.id === "npc-" + r);) r++;
		let i = st((t) => L(e, t), { used: t }), a = {
			id: "npc-" + r,
			name: i,
			gender: "female",
			age: I(e, 18, 32),
			role: Ct[0],
			roleClass: "service",
			courtRank: -1,
			serviceRank: 0,
			bond: 0,
			rivalry: I(e, 0, 15),
			kindness: I(e, 20, 90),
			alive: !0,
			met: !1,
			talked: !1,
			appearance: {
				...Qs(e),
				robe: L(e, Hn(0)).id,
				ornament: "hair-5"
			}
		};
		e.npcs.push(a), n.push(a), e.world?.positions && (e.world.positions[a.id] = "garden");
	}
	return n;
}
function ha(e) {
	let t = I(e, 7, 12), n = I(e, 2, Math.min(6, t - 2)), r = F(e) < .45, i = oa(e, [
		0,
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8
	]).slice(0, n - +!!r);
	r && i.push(9);
	let a = oa(e, [...i.map((t) => ({
		roleClass: "consort",
		courtRank: t,
		serviceRank: 0,
		role: Tc(e, t, "new-court")
	})), ...Array.from({ length: t - n }, () => {
		let t = I(e, 0, 3);
		return {
			roleClass: "service",
			courtRank: -1,
			serviceRank: t,
			role: Ct[t]
		};
	})]), o = new Set([
		e.p.name,
		e.p.family.father,
		e.p.family.mother
	]), s = e.legacy.lastWorldNames || [], c = (t = "female", n = null) => st((t) => L(e, t), {
		gender: t,
		surname: n,
		used: o,
		avoid: s
	}), l = a.map((t, n) => {
		let r = c();
		return {
			id: "npc-" + n,
			name: r,
			...t,
			gender: "female",
			age: I(e, t.courtRank >= 6 || t.serviceRank >= 2 ? 23 : 16, t.serviceRank === 3 ? 55 : 42),
			bond: I(e, -10, 15),
			rivalry: I(e, 0, 25),
			kindness: I(e, 20, 90),
			alive: !0,
			met: !1,
			talked: !1,
			appearance: {
				...Qs(e),
				robe: t.roleClass === "consort" ? "robe-" + bt(t.courtRank) : L(e, Hn(t.serviceRank)).id,
				ornament: "hair-" + L(e, t.roleClass === "consort" ? [
					9,
					12,
					13,
					15,
					18,
					20,
					23,
					38
				] : t.serviceRank >= 2 ? [
					5,
					17,
					23
				].filter((e) => vr({ role: "maid" }, M("hair-" + e))) : [
					0,
					3,
					5
				])
			}
		};
	});
	for (let e of l) e.roleClass === "service" && !vr({ role: "maid" }, M(e.appearance.ornament)) && (e.appearance.ornament = "hair-5");
	e.npcs = [...l, ...e.npcs.filter((e) => e.gender === "male")];
	let u = L(e, et), d = e.legacy.lastPortraits || {};
	e.legacy.lastPortraits = {};
	for (let t of oa(e, e.npcs.filter((e) => e.gender === "male"))) t.name = c("male", ["emperor", "prince"].includes(t.id) ? u : null), t.age = I(e, 20, 32), t.portraitVariant = L(e, na.filter((e) => e !== d[t.id])), e.legacy.lastPortraits[t.id] = t.portraitVariant;
	aa(e);
	let f = l.filter((e) => e.roleClass === "consort").sort((e, t) => t.courtRank - e.courtRank);
	e.world.residents = {
		lotus: f[0].id,
		moon: f[1].id
	}, e.courtVersion = 12, Xi(e, l), e.legacy.lastWorldNames = [
		e.p.name,
		e.p.family.father,
		e.p.family.mother,
		...e.npcs.map((e) => e.name)
	];
}
