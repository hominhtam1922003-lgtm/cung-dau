var Ps = (e) => String(e || "").toLocaleLowerCase("vi-VN").trim();
function Fs(e, t, n, r = "player") {
	let i = St[t]?.titles;
	if (!i) return St[t]?.name;
	let a = new Set((e.npcs || []).filter((e) => e.id !== r && e.alive && e.gender === "female" && !e.deposed).map((e) => Ps(e.role)));
	r !== "player" && e.p.alive && e.p.role === "consort" && a.add(Ps(e.p.rankTitle)), a.add(Ps(r === "player" ? e.p.rankTitle : e.npcs.find((e) => e.id === r)?.role));
	let o = i.filter((e) => !a.has(Ps(e)));
	return n(o.length ? o : i);
}
