function Bo(e, t) {
	let n = e.imperialNight;
	return !Me(e) || n?.phase !== "contraception" || typeof t != "boolean" ? { error: "Không có lựa chọn Tỵ tử thang." } : (n.preventPregnancy = t, n.phase = n.source === "fashion" ? "scene" : "dress", { ok: !0 });
}
var Vo = (e, t = "robe") => e.p.inventory.map(M).filter((e) => e?.type === t);
function Ho(e, t) {
	let n = e.p, r = e.npcs.find((e) => e.id === "emperor");
	return je(e) || rr(e) ? !1 : t === "favored-first" ? Ae(e) && e.favoredRoute.phase === "first" && n.ageMonths >= 219 && n.alive && !n.pregnancy && !n.prison && !N(e) && !n.outside && r?.alive : t === "prince-first" ? tr(e) && e.imperialSecret.nights === 0 && n.alive && n.ageMonths >= 216 && !n.pregnancy && !n.prison && !n.outside && r?.alive : t === "fashion" ? ro(e) && eo(e)?.id === "player" && ["winner", "night"].includes(e.fashion?.phase) && r?.met && r?.talked : n.alive && !e.intro && !n.outside && qs(n) >= 18 && !n.pregnancy && !n.prison && !N(e) && r?.alive && r.met && r.talked && n.lastImperialVisit !== n.months && (t === "lake" ? Lo(e) && Ao(e) : t === "summons" && ["maid", "consort"].includes(n.role));
}
function Uo(e, t = "summons") {
	if (e.imperialNight || !Ho(e, t) || t === "summons" && e.story?.kind !== "imperial" || e.exam || e.mini || e.guqin || e.caro || e.coronation || e.festival || e.fashion && t !== "fashion" && e.fashion.phase !== "invite") return { error: "Chưa có buổi thị tẩm đang chờ." };
	if (t === "fashion" && !to(e)) return { error: "Chưa có lời mời hoa khôi." };
	let n = t === "prince-first" || t === "summons" && tr(e) ? null : fo(e);
	if (n) return z(e, so, "setback"), n;
	let r = t === "fashion" ? e.fashion.playerLook : t === "lake" ? e.lake.playerLook : e.p.appearance;
	if (e.imperialNight = {
		version: 1,
		month: e.p.months,
		emperor: t === "prince-first" || t === "summons" && tr(e) ? "prince" : "emperor",
		source: t,
		phase: Me(e) ? "contraception" : t === "fashion" ? "scene" : "dress",
		preventPregnancy: Me(e) ? null : !1,
		wardrobeType: "robe",
		robe: r.robe,
		ornament: r.ornament ?? null
	}, t === "fashion" && (e.fashion.phase = "night"), t === "favored-first") {
		let t = e.npcs.find((e) => e.id === "emperor");
		t.met = t.talked = !0;
	}
	return e.story = e.event = e.result = null, { ok: !0 };
}
function Wo(e, t) {
	return e.imperialNight?.phase !== "dress" || !["robe", "hair"].includes(t) ? { error: "Chưa mở phòng thay đồ." } : (e.imperialNight.wardrobeType = t, { ok: !0 });
}
function Go(e, t, n) {
	let r = e.imperialNight;
	return r?.phase !== "dress" || !["robe", "hair"].includes(t) || !(t === "hair" && n === null) && !Vo(e, t).some((e) => e.id === n) ? { error: "Hãy chọn đồ trong tủ của nàng." } : (r[t === "robe" ? "robe" : "ornament"] = n, { ok: !0 });
}
function Ko(e) {
	let t = e.imperialNight;
	return t?.phase !== "dress" || !Ho(e, t.source) || !Vo(e).some((e) => e.id === t.robe) || t.ornament !== null && !Vo(e, "hair").some((e) => e.id === t.ornament) ? { error: "Y phục thị tẩm chưa hợp lệ." } : (t.phase = "scene", { ok: !0 });
}
function qo(e) {
	e.imperialNight ??= null;
	let t = e.imperialNight;
	if (!t) return;
	let n = t.source === "fashion" ? e.fashion?.phase === "night" && ["contraception", "scene"].includes(t.phase) && t.robe === e.fashion.playerLook?.robe && t.ornament === e.fashion.playerLook?.ornament : Vo(e).some((e) => e.id === t.robe) && (t.ornament === null || Vo(e, "hair").some((e) => e.id === t.ornament));
	if (t.version !== 1 || !Number.isInteger(t.month) || t.month !== e.p.months || t.emperor !== (t.source === "prince-first" || t.source === "summons" && tr(e) ? "prince" : "emperor") || !Ho(e, t.source) || ![
		"contraception",
		"dress",
		"scene"
	].includes(t.phase) || (t.phase === "contraception" ? !Me(e) || t.preventPregnancy !== null : Me(e) && typeof t.preventPregnancy != "boolean") || !["robe", "hair"].includes(t.wardrobeType) || !n || e.story || e.event || e.result || e.exam || e.mini || e.guqin || e.caro || e.festival || e.coronation || t.source === "summons" && e.lake) throw Error("Buổi thị tẩm không hợp lệ.");
}
