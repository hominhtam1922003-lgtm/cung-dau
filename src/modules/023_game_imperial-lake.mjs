var Oo = (e) => e.p.alive && !e.intro && ["candidate", "consort"].includes(e.p.role) && qs(e.p) >= 17 && !e.p.outside && !e.p.prison && !N(e) && e.npcs.some((e) => e.id === "emperor" && e.alive), ko = (e, t = "robe") => e.p.inventory.map(M).filter((n) => n?.type === t && vr(e.p, n)), Ao = (e) => !je(e) && !rr(e) && Oo(e) && qs(e.p) >= 18 && !e.p.pregnancy && e.p.lastImperialVisit !== e.p.months;
function jo(e) {
	if (e.story?.kind !== "lake" || !Oo(e) || e.lake || e.guqin || e.caro || e.fashion && e.fashion.phase !== "invite" || e.festival || e.coronation) return { error: "Chưa có lời mời du hồ." };
	let t = e.npcs.find((e) => e.id === "emperor");
	return t.met = t.talked = !0, e.story = e.event = e.result = null, e.p.cooldowns.lake = e.p.months, e.lake = {
		version: 2,
		ambushRoll: F(e),
		outcomeRoll: F(e),
		month: e.p.months,
		phase: "dress",
		robe: e.p.appearance.robe,
		ornament: e.p.appearance.ornament,
		wardrobeType: "robe",
		playerLook: null,
		game: null,
		claimed: !1
	}, { ok: !0 };
}
function Mo(e, t) {
	return e.lake?.phase !== "dress" || !["robe", "hair"].includes(t) ? { error: "Chưa mở phòng thay đồ." } : (e.lake.wardrobeType = t, { ok: !0 });
}
function No(e, t, n) {
	return e.lake?.phase !== "dress" || !["robe", "hair"].includes(t) || (n !== null || t !== "hair") && !ko(e, t).some((e) => e.id === n) ? { error: "Hãy chọn đồ trong tủ của nàng." } : (e.lake[t === "robe" ? "robe" : "ornament"] = n, { ok: !0 });
}
function Po(e) {
	return e.lake?.phase !== "dress" || !Oo(e) || !ko(e).some((t) => t.id === e.lake.robe) || e.lake.ornament !== null && !ko(e, "hair").some((t) => t.id === e.lake.ornament) ? { error: "Y phục du hồ chưa hợp lệ." } : (e.lake.playerLook = {
		...e.p.appearance,
		robe: e.lake.robe,
		ornament: e.lake.ornament
	}, e.lake.phase = e.lake.ambushRoll < .3 ? "ambush" : "cruise", z(e, "Nàng thay y phục, lên thuyền ngắm hồ cùng hoàng đế.", "lake"), { ok: !0 });
}
function Fo(e) {
	return e.lake?.phase !== "cruise" || !Oo(e) ? { error: "Chưa đến buổi câu cá." } : (e.lake.game = xo(I(e, 1, 4294967295)), e.lake.phase = "fishing", { ok: !0 });
}
function Io(e) {
	return e.lake?.phase !== "fishing" || e.lake.game?.status !== "ended" ? { error: "Hãy câu đủ 30 giây." } : (e.lake.phase = "reward", z(e, `Câu cá trên hồ: ${yo(e.lake.game)}/100 · ${bo(e.lake.game)} sao.`, "lake"), { ok: !0 });
}
var Lo = (e) => e.lake?.phase === "reward" && e.lake.game?.status === "ended" && !e.lake.claimed && bo(e.lake.game) >= 4 && Oo(e);
function Ro(e) {
	return e.lake ? e.lake.phase === "ambush" ? { error: "Hãy lựa chọn cách ứng phó với thích khách." } : e.lake.phase === "fishing" ? { error: "Hãy kết thúc buổi câu cá." } : (e.lake = null, { ok: !0 }) : { error: "Không có buổi du hồ." };
}
function zo(e) {
	e.lake ??= null;
	let t = e.lake;
	if (!t) return;
	t.version === 1 && (t.version = 2, t.ambushRoll = 1, t.outcomeRoll = 0);
	let n = e.npcs.find((e) => e.id === "emperor");
	if (t.version !== 2 || !Number.isFinite(t.ambushRoll) || t.ambushRoll < 0 || t.ambushRoll > 1 || !Number.isFinite(t.outcomeRoll) || t.outcomeRoll < 0 || t.outcomeRoll >= 1 || t.phase === "ambush" && t.ambushRoll >= .3 || !Oo(e) || !n?.met || !n?.talked || !Number.isInteger(t.month) || t.month !== e.p.months || ![
		"dress",
		"ambush",
		"cruise",
		"fishing",
		"reward"
	].includes(t.phase) || !["robe", "hair"].includes(t.wardrobeType) || typeof t.claimed != "boolean" || !ko(e).some((e) => e.id === t.robe) || t.ornament !== null && !ko(e, "hair").some((e) => e.id === t.ornament) || e.story || e.event || e.result || e.exam || e.mini || e.caro || e.guqin) throw Error("Du hồ không hợp lệ.");
	if (t.phase !== "dress" && (!t.playerLook || t.playerLook.robe !== t.robe || t.playerLook.ornament !== t.ornament)) throw Error("Y phục trên thuyền không hợp lệ.");
	if (t.playerLook) {
		if (!Er(t.playerLook.vipFace)) throw Error("Mặt VIP du hồ không hợp lệ.");
		for (let [e, n] of Object.entries({
			face: 2,
			eyes: Kr - 1,
			nose: Wr - 1,
			mouth: Gr - 1,
			front: ei.length - 1,
			back: 2,
			huadian: Zr.length - 1
		})) {
			let r = t.playerLook[e];
			if (!(e === "huadian" && r == null) && (!Number.isInteger(r) || r < 0 || r > n)) throw Error("Ngoại hình du hồ không hợp lệ.");
		}
	}
	if (Do(t.game), ["fishing", "reward"].includes(t.phase) !== !!t.game || t.phase === "reward" && t.game.status !== "ended") throw Error("Lượt câu cá không hợp lệ.");
	t.game?.status === "playing" && Eo(t.game);
}
