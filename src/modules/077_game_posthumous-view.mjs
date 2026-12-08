var gv = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]);
function _v(e, t, { icon: n, button: r }) {
	return `<div class="decree-scroll posthumous-scroll"><div class="imperial-seal">${n("moon")}</div><h2 class="center">Chiếu truy phong</h2><p class="story center">Hoàng đế ${gv(t.emperor)} tưởng niệm<br>${gv(e.name)} · ${gv(t.fromTitle)}</p><p class="center">${t.reason === "rescueEmperor" ? t.fromRank === t.rank ? "Ban thụy hiệu · Ghi công cứu giá" : "Truy phong · Ghi công cứu giá" : "Đặc ân truy phong một bậc"}</p><h2 class="decree-title">${gv(t.rankTitle)}</h2><p class="story center">Ban thụy hiệu <strong>${gv(t.posthumousName)}</strong></p><div class="posthumous-mourning">${t.mourning.map((e) => `<p class="story">${gv(e)}</p>`).join("")}</div>${r("Kính nhận chiếu truy phong", "accept-rank-decree", "primary full")}</div>`;
}
