var fv = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]);
function pv(e, { itemArt: t, chestArt: n, chestName: r, button: i }) {
	let a = e.notices.find((e) => e.kind === "dowry"), o = M(a?.item);
	if (!a || !o && !a.chest) return "";
	let s = o ? t(o.id) : n(a.chest), c = o?.name || r(a.chest);
	return `<section class="dowry-panel"><h2>Phụ mẫu tiễn nhập cung</h2><p class="story">${fv(a.text)}</p><div class="dowry-gift">${s}</div><h3>${fv(c)}</h3>${a.silver === void 0 ? "" : `<p class="dowry-silver">+ ${fv(a.silver)} bạc</p>`}<p class="footnote">${o ? "Của hồi môn đã được cất vào túi đồ." : "Hộp hồi môn đã được cất vào Túi đồ · Rương."}</p></section>${i("Nhận hồi môn · Tiếp tục", "accept-dowry", "primary full")}`;
}
