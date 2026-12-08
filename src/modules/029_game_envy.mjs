function Is(e) {
	let t = e.p;
	if (!t) return;
	if (t.suspicion !== void 0) {
		if (!Number.isFinite(t.suspicion) || t.suspicion < 0 || t.suspicion > 100) throw Error("Đố kỵ trong bản lưu cũ không hợp lệ.");
		t.envy = Math.max(t.envy ?? 0, t.suspicion), delete t.suspicion;
	}
	t.envy ??= 0;
	let n = (e, t = 0) => {
		if (t > 32) throw Error("Bản lưu lồng quá sâu.");
		if (!(!e || typeof e != "object")) for (let r of Object.keys(e)) r === "suspicion" ? (e.envy = (e.envy || 0) + e[r], delete e[r]) : typeof e[r] == "string" ? e[r] = e[r].replaceAll("Nghi kỵ", "Đố kỵ").replaceAll("nghi kỵ", "đố kỵ").replaceAll("Nghi kị", "Đố kỵ").replaceAll("nghi kị", "đố kỵ") : n(e[r], t + 1);
	};
	for (let t of [
		e.result,
		e.story,
		e.notices,
		e.log,
		e.legacy?.histories
	]) n(t);
}
