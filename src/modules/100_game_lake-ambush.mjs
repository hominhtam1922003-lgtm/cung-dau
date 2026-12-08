function Lb(e, t) {
	return !Number.isFinite(t) || t < 0 || t >= 1 ? null : e === "hide" ? [
		"both-die",
		"escape",
		"emperor-dies",
		"demotion"
	][Math.floor(t * 4)] : e === "rescue" ? t < .34 ? "sacrifice" : t < .67 ? "saved" : "scolded" : null;
}
function Rb(e) {
	let t = e.p, n = R(t);
	return e.pendingTitle = e.decree = e.coronation = null, e.notices = e.notices.filter((e) => e.kind !== "rank-decree"), t.rank < 2 ? (t.role = "maid", t.rank = -1, t.rankTitle = null, t.serviceRank = 0, t.palace = null, t.nextMaidExam = t.months + 24, Dc(e)) : (Bc(e), Bc(e)), `Hoàng đế trách nàng tham sống sợ chết, giáng từ ${n} xuống ${R(t)}.`;
}
function zb(e) {
	let t = e.p;
	if (t.rank >= 9) return "Nàng tiếp tục giữ ngôi Hoàng hậu.";
	if (t.rank === 8) return ji(e), "Hoàng đế đặc cách lập nàng làm Hoàng hậu vì công cứu giá.";
	let n = t.merit;
	return t.role = "consort", zc(e), t.merit = n, `Hoàng đế phong nàng một cấp, trở thành ${R(t)}.`;
}
function Bb(e) {
	let t = e.npcs.find((e) => e.id === "emperor");
	t.alive = !1, e.dynasty.death = {
		cause: "assassination",
		month: e.p.months,
		name: t.name,
		age: t.age
	};
}
function Vb(e, t) {
	let n = e.lake, r = Lb(t, n?.outcomeRoll);
	if (Ae(e) && (r === "demotion" && (r = "escape"), r === "scolded" && (r = "saved")), n?.phase !== "ambush" || !Oo(e) || !r || e.result) return { error: "Không có lựa chọn thích khách này." };
	let i = e.p, a = e.npcs.find((e) => e.id === "emperor"), o = i.health, s = a.bond;
	e.lake = null;
	let c, l, u = !1, d = {}, f = null, p = null;
	return r === "both-die" ? (c = "Sóng dữ ngự hồ", l = "Nàng tìm nơi ẩn nấp nhưng thích khách vẫn đuổi theo. Cấm vệ đến quá muộn; nàng cùng hoàng đế tử nạn giữa sóng nước.", Bb(e), Zc(e, "lakeAmbush", l)) : r === "escape" ? (c = "Qua cơn hiểm nguy", u = !0, l = "Nàng ẩn nấp thành công. Hoàng đế thi triển võ nghệ cao cường, tự mình giải quyết hết thích khách. Cấm vệ sau đó xuất hiện, hộ tống hai người trở về cung.") : r === "emperor-dies" ? (c = "Hoàng đế băng hà", Bd(e, "assassination", { forceEnd: !0 }), l = e.story?.kind === "succession" ? "Hoàng đế tử nạn trong cuộc tập kích. Nàng được cấm vệ đưa về cung. Với ngôi Hoàng hậu, nàng phải định người kế vị theo quy củ hoàng triều." : i.death?.text || "Hoàng đế tử nạn trong cuộc tập kích trên hồ.") : r === "demotion" ? (c = "Thánh nhan nổi giận", l = "Hoàng đế một mình dẹp yên thích khách. Khi tìm thấy nàng đang trốn, người nổi giận. " + Rb(e)) : r === "sacrifice" ? (c = "Xả thân cứu giá", l = "Nàng lao ra đỡ kiếm cho hoàng đế. Thích khách bị tiêu diệt, nhưng nàng không qua khỏi vết thương.", Zc(e, "rescueEmperor", l), i.alive ? (p = e.result?.petSacrifice, c = "Linh thú cứu chủ", u = !0, l = e.result?.text || "Linh thú gánh lấy lưỡi kiếm, cứu nàng thoát chết.", l += " Hoàng đế dẹp yên thích khách, cấm vệ hộ tống nàng về cung dưỡng thương.") : (rd(e), f = Wd(e), l = i.death.text)) : r === "saved" ? (c = "Cứu giá thành công", u = !0, i.health = Math.max(0, i.health - 30), d.health = i.health - o, l = (i.health === 0 ? "Nàng cứu được hoàng đế nhưng bị thương nặng, sức khỏe về 0. Ngự y kịp thời giữ lại tính mạng. " : "Nàng cứu được hoàng đế, chịu một vết thương khiến sức khỏe giảm 30. ") + zb(e), Gc(e, "jade", "Có công cứu giá trên hồ"), a.bond = P(s + 25, -100, 100), l += " Hoàng đế ban một rương ngọc và càng thêm cảm kích nàng.") : (c = "Lời trách giữa hiểm nguy", l = "Hoàng đế quát: “Nàng chạy ra đây làm gì cho vướng chân? Trẫm lo được, đám súc sinh này có là gì!” Người tự mình xử hết thích khách, rồi cùng nàng trở về cung.", a.bond = P(s - 30, -100, 100)), e.result = {
		theme: "lake-ambush",
		title: c,
		text: l,
		success: u,
		effects: d,
		outcome: r,
		emperor: a.id,
		petSacrifice: p,
		...r === "saved" || r === "scolded" ? {
			bondBefore: s,
			bondAfter: a.bond,
			bondGain: a.bond - s
		} : {},
		heir: f?.id ?? null
	}, z(e, l, "lake"), {
		ok: !0,
		outcome: r,
		death: !i.alive,
		heir: f?.id ?? null
	};
}
