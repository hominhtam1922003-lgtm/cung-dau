var Yg = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]);
function Xg(e) {
	return e.notices.find((e) => e.kind === "sisterhood" && e.beforeEnding) || e.notices.find((e) => e.kind === "sisterhood");
}
function Zg(e) {
	let t = Xg(e);
	return t ? (e.notices.splice(e.notices.indexOf(t), 1), { ok: !0 }) : { error: "Không có lời thăm hỏi đang chờ." };
}
function Qg(e, t) {
	let n = Xg(e);
	if (!n) return "";
	let r = [...new Set(n.npcs || [n.npc])].map((t) => e.npcs.find((e) => e.id === t)).filter(Boolean), i = String(n.text ?? ""), a = r.length === 1 ? i.replace(/“([^”]*)”/gu, (t, n) => `“${Vt(e, r[0], n)}”`) : i;
	return `<section class="female-notice"><p class="eyebrow">${n.beforeEnding ? "TÌNH NGHĨA TRƯỚC ĐIỆN" : "TÌNH NGHĨA NỘI CUNG"}</p><h2>${Yg(n.title)}</h2><div class="female-notice-people">${r.map((e) => `<figure><div class="female-notice-avatar">${t(e.appearance, "head", "npc-floral-portrait")}</div><figcaption><span>${Yg(e.role)}</span><strong>${Yg(e.name)}</strong></figcaption></figure>`).join("")}</div><p class="story">${Yg(a)}</p>${n.silver > 0 ? `<p class="female-notice-silver">Đã nhận ${n.silver} bạc</p>` : ""}<button class="primary full" data-action="accept-female-notice">Tiếp tục</button></section>`;
}
function $g(e) {
	return e.bond > 50 ? `Có người thả linh miêu lao về phía nàng. Tin đồn kẻ đứng sau là ${e.role} ${e.name}, nhưng nàng chưa có căn cứ xác thực. Nàng không kịp tránh những móng vuốt sắc nhọn…` : `${e.role} ${e.name} vì ghen tị đã sai người thả linh miêu lao về phía nàng. Nàng không kịp tránh những móng vuốt sắc nhọn…`;
}
function e_(e, t) {
	return e ? `<figure class="side-portrait rumor-portrait"><div class="side-portrait-art"><div class="rumor-base">${t(e.appearance, "avatar", "npc-floral-portrait")}</div><div class="rumor-shadow" aria-hidden="true"></div></div><figcaption><span>${Yg(e.role)} · Lời đồn chưa rõ</span><strong>${Yg(e.name)}</strong></figcaption></figure>` : "";
}
