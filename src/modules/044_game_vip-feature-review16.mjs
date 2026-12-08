var Yp = wr, Xp = [
	"eyes",
	"nose",
	"mouth"
], Zp = (e) => Number.isInteger(e) ? Yp.find((t) => t.id === e) : void 0;
function Qp(e, t, n = 0) {
	if (!Zp(t) || !Xp.includes(e)) return "";
	let r = [
		0,
		1,
		2
	].includes(n) ? n : 0;
	return `<g data-layer="vip-feature-${e}" data-source-face="${t}" data-base-shape="${r}"><image href="${Hr[t][r][e]}" x="${qp.x}" y="${qp.y}" width="${qp.w}" height="${qp.h}"/></g>`;
}
