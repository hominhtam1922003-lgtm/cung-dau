var na = Object.freeze(Array.from({ length: 10 }, (e, t) => t)), ra = (e) => Number.isInteger(e.portraitVariant) && e.portraitVariant >= 5 && e.portraitVariant < 10 && [
	"emperor",
	"prince",
	"general",
	"chancellor",
	"physician"
].includes(e.id) ? `assets/npcs/v78/${e.id}-v${e.portraitVariant}.webp` : null, ia = (e) => e.gender === "female" && e.alive !== !1 && (["candidate", "consort"].includes(e.roleClass) || ["candidate", "consort"].includes(e.role) || e.role === "Tú nữ" || e.role?.startsWith("Tú nữ ·"));
function aa(e) {
	let t = e.npcs?.find((e) => e.id === "emperor" && e.alive !== !1);
	if (!Number.isInteger(t?.age)) return 0;
	let n = t.age + 7, r = 0;
	for (let t of e.npcs) ia(t) && Number.isFinite(t.age) && t.age > n && (t.age = n, r++);
	return r;
}
