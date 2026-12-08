var bl = Object.freeze({
	neglectMonths: 10,
	jealousy: .12,
	refusalDeparture: .5
}), xl = (e) => Number.isInteger(e?.rarity) && e.rarity >= 0 ? Math.min(5, e.rarity + 1) / 20 : 0, Sl = (e) => !!(e?.alive && !e.innerExiled && !e.departure && e.maleConsort?.active), Cl = (e) => e.npcs.filter(Sl), wl = (e, t) => {
	let n = e.p.pregnancy;
	return !!(n?.consortChild && (n.fatherIdentity ? n.fatherIdentity === t.id + ":" + t.name : n.fatherId === t.id && n.father === t.name));
}, Tl = (e, t) => t < 0 ? `Ở gần ${e.name}, người thấy cơ thể mỏi mệt. Sức khỏe ${t}.` : `${e.name} ở bên chăm sóc, người cảm thấy khỏe khoắn hơn. Sức khỏe +${t}.`;
function El(e, t, n, r, i = "") {
	let a = {
		id: ++e.dowager.serial,
		kind: "notice",
		title: t,
		text: n,
		person: JSON.parse(JSON.stringify(r)),
		...i ? { effect: i } : {}
	};
	return e.dowager.queue.push(a), z(e, n + (i ? " · " + i : ""), "family"), a;
}
function Dl(e) {
	let t = e.dowager?.retinue;
	if (t) {
		t.lastFantasyMonth ??= e.p.months, t.lastFantasyJealousyMonth ??= e.p.months;
		for (let t of e.dowager.queue) {
			if (!["Tiên linh ở bên", "Tà khí vương vấn"].includes(t.title) || !ol(t.person) || !t.text?.includes("nhập cung với thân phận")) continue;
			let e = Number(t.effect?.match(/[+−-]\d+/)?.[0]?.replace("−", "-"));
			Number.isFinite(e) && (t.text = Tl(t.person, e));
		}
		for (let n of [
			...e.npcs,
			...t.archive || [],
			...e.dowager.queue.map((e) => e.person),
			t.pending?.npc
		]) {
			let t = ol(n);
			if (t) {
				n.fantasyLineageId = t.id, n.fantasyGroup = t.fantasyGroup, n.monthlyStipend = 0;
				for (let e of [
					"image",
					"fullBody",
					"portrait"
				]) n[e]?.startsWith("assets/fantasy-consorts/" + t.id + "/father.webp") && (n[e] = t.image);
				t.id === "f25" && (n.image = t.image, n.fullBody = t.image, n.portrait = t.image, n.origin === "Hải giao · Ẩn cư nơi linh cảnh" && (n.origin = t.lineage + " · " + t.origin), n.job === "Lữ khách" && (n.job = t.job), n.talent === "Kiếm thuật, thi họa" && (n.talent = t.talent)), (!n.personality || [
					"Kiêu ngạo, bí ẩn",
					"Dịu dàng, quyến luyến",
					"Mãnh liệt, hay ghen"
				].includes(n.personality)) && (n.personality = t.personality), delete n.stipendWorkReturnMonth, delete n.stipendMissedMonth, n.summonRefusalReason === "work" && (delete n.refusesSummonMonth, delete n.summonRefusalReason), n.maleConsort && (n.maleConsort.lastIntimateMonth ??= n.maleConsort.since ?? e.p.months);
			}
		}
	}
}
function Ol(e, t) {
	return ol(t) && Object.assign(e, {
		fantasyLineageId: t.id,
		fantasyGroup: t.fantasyGroup,
		origin: t.lineage + " · " + t.origin,
		job: t.job,
		talent: t.talent,
		personality: t.personality,
		monthlyStipend: 0
	}), e;
}
function kl(e, t, n) {
	t.maleConsort.active = !1, t.maleConsort.ended = e.p.months, t.consortDismissed = !0, (ol(t) || t.assetId) && (t.departure = n, t.innerExiled = !0), e.dowager.retinue.archive.push(JSON.parse(JSON.stringify(t)));
}
function Al(e) {
	if (!(!e.dowager?.active || !e.p.alive || e.p.health >= 25)) for (let t of Cl(e).filter((e) => ol(e)?.fantasyGroup === "dark")) wl(e, t) || (kl(e, t, "Đã rời cung"), El(e, "Lời từ biệt trước bình minh", `${t.name} nhìn sắc mặt người rồi lặng lẽ thu xếp rời cung: “Ta không muốn làm tổn hại nguyên khí của người. Xin người bảo trọng.”`, t));
}
function jl(e) {
	if (!e.dowager?.active || !e.p.alive) return [];
	Dl(e);
	let t = e.dowager.retinue;
	if (t.lastFantasyMonth >= e.p.months) return [];
	t.lastFantasyMonth = e.p.months;
	let n = [];
	Al(e);
	for (let t of Cl(e).filter(ol)) {
		if (!Sl(t)) continue;
		let r = ol(t).fantasyGroup;
		if (r === "light" && !wl(e, t) && e.p.months - t.maleConsort.lastIntimateMonth >= bl.neglectMonths) {
			kl(e, t, "Đã rời cung"), El(e, "Duyên cũ khép lại", `${t.name} chờ mãi không được ở gần người. Chàng để lại một lời từ biệt rồi rời khỏi cung.`, t);
			continue;
		}
		if (r === "neutral") continue;
		let i = e.p.health;
		cc(e, { health: I(e, 1, 3) * (r === "dark" ? -1 : 1) });
		let a = e.p.health - i, o = Tl(t, a);
		n.push({
			npc: t.id,
			delta: a,
			text: o
		}), Al(e), a && z(e, o, a < 0 ? "setback" : "health");
	}
	return n;
}
function Ml(e, { force: t = !1 } = {}) {
	if (!e.dowager?.active || !e.p.alive) return null;
	Dl(e);
	let n = e.dowager.retinue;
	if (!t && n.lastFantasyJealousyMonth >= e.p.months || (n.lastFantasyJealousyMonth = e.p.months, e.dowager.queue.some((e) => e.kind === "fantasyJealousy"))) return null;
	let r = Cl(e), i = r.filter((e) => ol(e)?.fantasyGroup === "neutral");
	if (r.length < 2 || !i.length || !t && F(e) >= bl.jealousy) return null;
	let a = L(e, i), o = L(e, r.filter((e) => e !== a)), s = {
		id: ++e.dowager.serial,
		kind: "fantasyJealousy",
		title: "Lời riêng trong nội điện",
		npc: a.id,
		name: a.name,
		target: o.id,
		targetName: o.name,
		person: JSON.parse(JSON.stringify(a)),
		targetPerson: JSON.parse(JSON.stringify(o)),
		leaveIfRefused: F(e) < bl.refusalDeparture,
		text: `${a.name} không giấu được lòng ghen: “Người có thể để ${o.name} rời khỏi nội điện không? Ta muốn được người dành lòng cho riêng mình.”`
	};
	return e.dowager.queue.push(s), s;
}
function Nl(e, t) {
	let n = e.dowager?.queue[0];
	if (!e.p.alive || n?.kind !== "fantasyJealousy" || typeof t != "boolean") return { error: "Lời hẹn không còn phù hợp." };
	let r = e.npcs.find((e) => e.id === n.npc && e.name === n.name), i = e.npcs.find((e) => e.id === n.target && e.name === n.targetName);
	return e.dowager.queue.shift(), !Sl(r) || !Sl(i) ? {
		ok: !0,
		unavailable: !0
	} : (t ? (kl(e, i, "Đã bị đuổi, rời khỏi cung"), El(e, "Duyên phận đổi thay", i.assetId ? `${i.name} lĩnh lời, thu xếp hành trang rời khỏi cung.` : `Người hủy quan hệ thị quân với ${i.name}.`, i)) : n.leaveIfRefused && !wl(e, r) ? (kl(e, r, "Đã rời cung"), El(e, "Người rời nội điện", `${r.name} không thể nguôi lòng ghen, lặng lẽ từ biệt người rồi rời cung.`, r)) : El(e, "Giữ người ở lại", `${r.name} vẫn còn hờn dỗi, nhưng cuối cùng chọn ở lại bên người.`, r), { ok: !0 });
}
function Pl(e, t) {
	let n = al(e?.fantasyLineageId);
	if (!n) return null;
	let r = e.gender === "Hoàng tử" ? "son" : "daughter", i = [
		"infant",
		"child",
		"teen",
		"adult"
	][t], a = e.fantasyPortraitVariant ?? 1;
	return a === 2 || a === 3 ? `assets/${t === 0 ? "fantasy-newborns-v5" : "fantasy-children-v4"}/${n.id}/${r}-v${a}-${i}.webp` : `assets/fantasy-consorts/${n.id}/${r}-${i}.webp${r === "daughter" && t >= 2 ? "?v=2" : ""}`;
}
function Fl(e) {
	let t = e.dowager?.retinue;
	if (t) {
		for (let n of ["lastFantasyMonth", "lastFantasyJealousyMonth"]) if (!Number.isInteger(t[n]) || t[n] < 0 || t[n] > e.p.months) throw Error("Thời điểm nội điện không hợp lệ.");
		for (let n of [...e.npcs, t.pending?.npc].filter(Boolean)) if (n.fantasyLineageId) {
			let t = ol(n);
			if (!t || n.assetId !== t.id || n.monthlyStipend !== 0 || n.fantasyGroup !== t.fantasyGroup) throw Error("Huyết thống thị quân không hợp lệ.");
			if (n.maleConsort && (!Number.isInteger(n.maleConsort.lastIntimateMonth) || n.maleConsort.lastIntimateMonth < 0 || n.maleConsort.lastIntimateMonth > e.p.months)) throw Error("Duyên sự thị quân không hợp lệ.");
		}
		for (let t of e.p.children) if (t.fantasyPortraitVariant !== void 0 && (!t.fantasyLineageId || !Number.isInteger(t.fantasyPortraitVariant) || t.fantasyPortraitVariant < 1 || t.fantasyPortraitVariant > 3)) throw Error("Mẫu chân dung huyết thống không hợp lệ.");
		for (let t of [...e.p.children, e.p.pregnancy].filter(Boolean)) if (t.fantasyLineageId && !al(t.fantasyLineageId)) throw Error("Huyết thống con cái không hợp lệ.");
		for (let t of e.dowager.queue) if (t.kind === "fantasyJealousy" && (typeof t.leaveIfRefused != "boolean" || typeof t.npc != "string" || typeof t.name != "string" || typeof t.target != "string" || typeof t.targetName != "string" || t.npc === t.target)) throw Error("Lời hẹn nội điện không hợp lệ.");
	}
}
