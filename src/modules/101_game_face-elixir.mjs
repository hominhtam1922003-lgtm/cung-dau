function Hb(e, t) {
	let n = (e) => Math.floor(Math.max(0, Math.min(.999999999, Number(t()) || 0)) * e), r = {
		...e,
		face: n(3),
		eyes: n(Kr),
		nose: n(Wr),
		mouth: n(Gr)
	}, i = Dr(t);
	return i === null ? (delete r.vipFace, e.vipFace == null && [
		"face",
		"eyes",
		"nose",
		"mouth"
	].every((t) => r[t] === e[t]) && (r.eyes = (r.eyes + 1) % Kr)) : r.vipFace = i === e.vipFace ? (i + 1 + n(wr.length - 1)) % wr.length : i, r;
}
var Ub = le;
function Wb(e) {
	return e.p.alive ? e.intro ? "Hãy nhập cung trước." : e.p.prison || e.p.coldPalaceUntil != null ? "Trong lãnh cung không thể đến Kỳ trân các hay biếu tặng." : e.wishingPool || e.fashion || e.lake || e.imperialNight || e.sideEvents?.length || e.coronation || e.festival || e.guqin || e.caro || e.story || e.event || e.exam || e.mini || e.decree || e.result ? "Hãy hoàn thành việc đang chờ trước." : null : "Kiếp này đã khép lại.";
}
function Gb(e, t) {
	let n = Ve.find((e) => e.id === t), r = Wb(e);
	if (r) return { error: r };
	if (!n) return { error: "Vật phẩm không có trong cửa hàng." };
	Ue(e);
	let i = Be(e, t);
	return i ? { error: `An Thai Hoàn chỉ được mua 1 viên mỗi 5 năm. Còn ${i} tháng mới được mua tiếp.` } : e.p.supplies[t] >= 9999 ? { error: "Túi đã đầy vật phẩm này." } : e.p.silver < n.price ? { error: `Cần ${n.price} bạc.` } : (e.p.silver -= n.price, e.p.supplies[t]++, t === ze.id && (e.p.cooldowns.anThaiPurchase = e.p.months), z(e, `Kỳ trân các: mua ${n.name}, −${n.price} bạc.`, "shop"), {
		ok: !0,
		text: `Đã mua ${n.name} · Cất tại Đồ vật khác.`
	});
}
function Kb(e, t) {
	let n = Wb(e);
	if (n) return { error: n };
	if (Ue(e), !Ve.some((e) => e.id === t) || !e.p.supplies[t]) return { error: "Không có vật phẩm này." };
	if (t === ze.id) {
		if (!e.p.pregnancy) return { error: "Chỉ dùng An Thai Hoàn khi đang mang thai." };
		if (e.p.pregnancy.anThaiProtected) return { error: "Thai kỳ này đã được An Thai Hoàn bảo vệ." };
	}
	if (t === "pastries" && e.p.envy === 0) return { error: Qm(e, "Đố kỵ đã bằng 0; hãy giữ hộp quà dùng sau.") };
	e.p.supplies[t]--;
	let r, i, a = null, o = !1, s = !0;
	if (t === ze.id) e.p.pregnancy.anThaiProtected = !0, r = "An Thai Hoàn · Thai kỳ bình an", i = "Nàng dùng một viên An Thai Hoàn. Thai kỳ này được bảo vệ, không sảy thai và không gặp tai biến khi sinh; mẹ tròn con vuông 100%.";
	else if (t === Le.id) {
		let t = lo(e);
		e.p.appearance = Hb(e.p.appearance, () => F(e)), r = "Dịch Dung đan · Diện mạo mới", i = "Nàng uống một viên Dịch Dung đan. Gương mặt trong gương đã đổi sang một dung mạo ngẫu nhiên mới." + (t ? " Những vết cào đã biến mất. Dung mạo được khôi phục và có thể tăng trở lại." : "");
	} else if (t === "pastries") {
		let t = Math.min(10, e.p.envy);
		e.p.envy -= t, r = "Tâm ý gửi trong hộp bánh", i = `Nàng biếu quà bánh cho người trong cung, làm dịu lời dị nghị. Đố kỵ −${t}, còn ${e.p.envy}.`;
	} else if (F(e) >= .6) r = "Lồng trống · Bắt thú trượt", i = "Thú nhỏ đã chạy mất trước khi cửa lồng khép lại. Lần này không nhận được thú hay bạc.", s = !1;
	else {
		let t = F(e) * 100, n = 3;
		for (let e = 0; e < 4; e++) if (t -= Ub[e], t < 0) {
			n = e;
			break;
		}
		let s = L(e, pe.filter((e) => e.rarity === n && e.unlock === "chest"));
		if (a = s.id, o = e.p.inventory.includes(a), o) {
			let t = H_(s.id);
			e.p.silver = P(e.p.silver + t, 0, 999999), r = "Gặp lại thú đã có", i = `${s.name} đã có trong viện. Tự bán lại, nhận ${t} bạc.`;
		} else ec(e, a, "Lồng thú Kỳ trân các", !1), r = "Một người bạn mới", i = `Nàng nhận được ${s.name}. Thú đã vào tab Thú cưng; có thể chọn cho đi cùng.`;
	}
	return i = Qm(e, i), e.result = {
		title: r,
		text: i,
		success: s,
		effects: {},
		shop: {
			id: t,
			item: a,
			duplicate: o
		}
	}, z(e, i, "shop"), {
		ok: !0,
		item: a,
		duplicate: o,
		success: s
	};
}
