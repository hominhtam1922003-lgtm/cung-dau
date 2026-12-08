var be = (e) => e?.alive && !e.innerExiled && !e.departure;
function xe(e) {
	e.p.fantasyPets ??= {
		lastIncomeMonth: e.p.months,
		pending: [],
		attempts: []
	};
	for (let t of e.notices || []) {
		if (t.kind !== "fantasy-pet" || !t.person || !t.text?.includes("bị hủy dung")) continue;
		t.person.appearance ??= {}, t.person.appearance.disfigured = !0, t.person.appearance.scarStyle = "spirit-burn";
		let n = e.npcs.find((e) => e.id === t.person.id && e.name === t.person.name);
		n?.appearance?.disfigured && (n.appearance.scarStyle = "spirit-burn");
	}
	return e.p.fantasyPets;
}
function Se(e) {
	let t = xe(e);
	if (!e.p.alive || t.lastIncomeMonth >= e.p.months) return 0;
	t.lastIncomeMonth = e.p.months, t.attempts = t.attempts.filter((t) => t.month >= e.p.months - 1);
	let n = he(e), r = n?.perks.monthlySilver;
	if (!r) return 0;
	let i = I(e, ...r), a = e.p.silver;
	e.p.silver = P(a + i, 0, 999999);
	let o = e.p.silver - a;
	return o && z(e, `${n.name} nhả ra ${o} bạc, vui vẻ đẩy đến bên người.`, "pet"), o;
}
function Ce(e, t, n) {
	t = e.npcs.find((e) => e.id === t?.id && e.name === t.name);
	let r = he(e);
	if (!e.p.alive || !r?.perks.retaliation || !be(t)) return !1;
	let i = xe(e), a = t.id + ":" + t.name + ":" + n;
	if (i.attempts.some((t) => t.month === e.p.months && t.key === a) || (i.attempts.push({
		key: a,
		month: e.p.months
	}), F(e) >= r.perks.retaliation)) return !1;
	let o = F(e) < .5 ? "death" : t.id === "emperor" ? "injury" : "disfigurement";
	return i.pending.push({
		pet: r.id,
		npc: t.id,
		name: t.name,
		reason: n,
		month: e.p.months,
		outcome: o,
		damage: o === "injury" ? I(e, 15, 30) : 0
	}), !0;
}
function we(e, { onEmperorDeath: t } = {}) {
	let n = xe(e), r = n.pending.splice(0), i = [];
	for (let a of r) {
		let r = he(e), o = e.npcs.find((e) => e.id === a.npc && e.name === a.name);
		if (!e.p.alive || r?.id !== a.pet || !r.perks.retaliation || !be(o)) continue;
		let s = a.outcome, c = "";
		if (s === "injury") {
			let e = o.health ?? 100;
			o.health = Math.max(0, e - a.damage), c = `Sức khỏe hoàng nhi −${e - o.health}`, o.health === 0 && (s = "death");
		}
		if (s === "death" && o.id === "emperor" && !t) {
			n.pending.push(a);
			continue;
		}
		let l;
		s === "death" ? (l = o.id === "emperor" ? `Sáng hôm sau, hoàng nhi ${o.name} đột ngột băng hà. Y quan không tìm ra nguyên nhân; cung nhân xì xào về vết cắn của một ác linh.` : `Sáng hôm sau, ${o.role} ${o.name} được phát hiện đã qua đời, nguyên nhân chưa rõ. Trong cung lan lời đồn rằng một ác linh đã xuất hiện đêm qua.`, o.id !== "emperor" && (o.alive = !1, o.deathCause = "spirit", o.deathMonth = e.p.months, o.maleConsort && (o.maleConsort.active = !1, o.maleConsort.ended = e.p.months), e.courtCeremonies = e.courtCeremonies?.filter((e) => e.npc !== o.id) || [])) : s === "disfigurement" ? (o.appearance ??= {}, o.appearance.disfigured = !0, o.appearance.scarStyle = "spirit-burn", o.disfiguredMonth = e.p.months, l = `Sáng hôm sau, ${o.role} ${o.name} bị hủy dung sau một cuộc tấn công bí ẩn. Không ai nhìn rõ thủ phạm, chỉ nghe đồn một ác linh đã lướt qua cửa sổ.`) : l = `Sáng hôm sau, hoàng nhi ${o.name} bị cắn trong một cuộc tấn công bí ẩn. Long thể suy yếu, y quan phải túc trực. Cung nhân đồn rằng đó là dấu vết của ác linh.`, l += ` ${r.name} vẫn nằm yên bên người như chưa có chuyện gì. Người khẽ vuốt ve nó, trong lòng dường như đã hiểu.`, w(e, r.id);
		let u = JSON.parse(JSON.stringify(o));
		s === "death" && o.id === "emperor" && t(e, o), e.notices.push({
			kind: "fantasy-pet",
			title: s === "death" && a.npc === "emperor" ? "Tin dữ trong hoàng thành" : "Lời đồn sau đêm vắng",
			text: l,
			person: u,
			...c ? { effect: c } : {}
		}), z(e, l + (c ? " · " + c : ""), "pet"), i.push({
			npc: a.npc,
			name: a.name,
			outcome: s
		});
	}
	return i;
}
function Te(e) {
	let t = xe(e), n = (e, t, n) => Number.isInteger(e) && e >= t && e <= n;
	if (!n(t.lastIncomeMonth, 0, e.p.months) || !Array.isArray(t.pending) || !Array.isArray(t.attempts) || t.pending.length > 100 || t.attempts.length > 300) throw Error("Dữ liệu huyền thú không hợp lệ.");
	for (let r of t.pending) if (!me(r.pet)?.perks.retaliation || typeof r.npc != "string" || typeof r.name != "string" || typeof r.reason != "string" || !n(r.month, 0, e.p.months) || ![
		"death",
		"injury",
		"disfigurement"
	].includes(r.outcome) || !n(r.damage, 0, 30)) throw Error("Lời đồn huyền thú không hợp lệ.");
	for (let r of t.attempts) if (typeof r.key != "string" || !n(r.month, 0, e.p.months)) throw Error("Dấu vết huyền thú không hợp lệ.");
	for (let t of e.npcs) if (t.health !== void 0 && !n(t.health, 0, 100)) throw Error("Sức khỏe nhân vật không hợp lệ.");
}
