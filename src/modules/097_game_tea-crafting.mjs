function sb(e) {
	if (e.p.teaBoxes ??= [], e.tea ??= null, e.tea && e.tea.mode === void 0 && [
		"ready",
		"playing",
		"review"
	].includes(e.tea.phase) && Number.isInteger(e.tea.round) && Array.isArray(e.tea.targets) && Array.isArray(e.tea.scores) && (e.tea = v_(e.tea.month, (e.rng ^ e.tea.month) >>> 0)), e.tea?.version === 1 && k_(e.tea)) {
		for (let t of e.tea.items) t.speed *= c_;
		e.tea.version = 2;
	}
	if (e.tea?.version === 2 && k_(e.tea)) {
		for (let t of e.tea.items) p_(t.type) && (t.speed *= l_);
		e.tea.version = 3;
	}
	[3, 4].includes(e.tea?.version) && e.tea.phase === "ready" && k_(e.tea) && (e.tea = v_(e.tea.month, e.tea.rng));
}
function cb(e) {
	return sb(e), e.tea = v_(e.p.months, I(e, 0, 4294967295)), { ok: !0 };
}
function lb(e) {
	let t = e.tea;
	return !e.p.alive || !t || t.phase !== "ready" ? { error: "Chưa thể bắt đầu hứng nguyên liệu." } : (t.phase = "playing", { ok: !0 });
}
function ub(e) {
	let t = e.tea;
	if (!e.p.alive || !t || t.phase !== "review" || t.elapsed !== 3e4 || !k_(t)) return { error: "Hãy hoàn thành 30 giây hứng nguyên liệu." };
	let n = t.score, r = h_(n), i = {
		id: `tea-${e.legacy.lives}-${e.p.months}-${I(e, 0, 1e9)}`,
		name: "Hộp trà tự ủ",
		quality: r,
		score: n
	};
	e.p.teaBoxes.push(i), e.tea = null;
	let a = `Hộp trà tự ủ đạt ${n}/100 · ${ui[r]}. Đã cất vào Túi đồ → Thủ công để tặng NPC nữ.`;
	return e.result = {
		title: "Hương trà gửi ý",
		text: a,
		success: !0,
		effects: {},
		tea: i
	}, z(e, a, "craft"), {
		ok: !0,
		item: i
	};
}
function db(e) {
	sb(e);
	let t = (e, t, n) => Number.isInteger(e) && e >= t && e <= n, n = /* @__PURE__ */ new Set();
	if (!Array.isArray(e.p.teaBoxes) || e.p.teaBoxes.length > 2e3) throw Error("Hộp trà không hợp lệ.");
	for (let r of e.p.teaBoxes) {
		if (!r || typeof r.id != "string" || n.has(r.id) || r.name !== "Hộp trà tự ủ" || !t(r.quality, 0, 3) || !t(r.score, 0, 100) || r.quality !== h_(r.score)) throw Error("Phẩm cấp hộp trà không hợp lệ.");
		n.add(r.id);
	}
	let r = e.tea;
	if (r && (!e.p.alive || r.month !== e.p.months || !k_(r) || e.exam || e.mini || e.event || e.story)) throw Error("Minigame hứng trà không hợp lệ.");
}
