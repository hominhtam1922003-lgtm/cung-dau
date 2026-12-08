var V_ = Object.freeze([
	20,
	50,
	100,
	200,
	300
]);
function H_(e) {
	let t = M(e);
	return t?.type === "robe" && t.pactGiftPet ? 300 : t?.type === "pet" ? V_[t.rarity] : t?.type === "robe" || t?.type === "hair" ? t.luxury : 0;
}
