var Le = {
	id: "dich-dung-dan",
	name: "Dịch Dung đan",
	price: 500,
	asset: "assets/v71/dich-dung-dan.webp",
	description: "Thay đổi gương mặt ngẫu nhiên, chữa hủy dung.",
	useLabel: "Uống Dịch Dung đan"
}, Re = {
	wood: .025,
	silk: .05,
	jade: .075
}, ze = {
	id: "an-thai-hoan",
	name: "An Thai Hoàn",
	price: 1e3,
	asset: "assets/v135/an-thai-hoan.webp",
	description: "Dùng khi mang thai, bảo đảm thai kỳ và lần sinh này mẹ tròn con vuông. Chỉ được mua 1 viên mỗi 5 năm (60 tháng).",
	useLabel: "Uống An Thai Hoàn"
};
function Be(e, t) {
	let n = e.p.cooldowns?.anThaiPurchase;
	return t === ze.id && n !== void 0 ? Math.max(0, n + 60 - e.p.months) : 0;
}
var Ve = [
	{
		id: "pastries",
		name: "Hộp quà bánh",
		price: 30,
		asset: "assets/v35/shop-pastries.webp",
		description: "Bánh ngon gói lụa, dùng đem đi biếu tặng người trong cung. Mỗi hộp giảm 10 Đố kỵ.",
		useLabel: "Biếu tặng · Giảm Đố kỵ"
	},
	{
		id: "cage",
		name: "Lồng thú kỳ duyên",
		price: 100,
		asset: "assets/v35/shop-cage.webp",
		description: "Mở một lần để tìm thú đồng hành. Bắt trượt thì lồng trống; thú trùng đổi thành bạc theo độ hiếm.",
		useLabel: "Mở lồng thú"
	},
	Le,
	ze
], He = (e) => Ve.find((t) => t.id === e);
function Ue(e) {
	if (e.p.supplies ??= {}, typeof e.p.supplies != "object" || Array.isArray(e.p.supplies)) throw Error("Đồ vật khác không hợp lệ.");
	for (let t of Ve) e.p.supplies[t.id] === void 0 && (e.p.supplies[t.id] = 0);
}
function We(e) {
	if (Ue(e), Object.keys(e.p.supplies).some((e) => !He(e)) || Ve.some((t) => !Number.isInteger(e.p.supplies[t.id]) || e.p.supplies[t.id] < 0 || e.p.supplies[t.id] > 9999)) throw Error("Đồ vật khác không hợp lệ.");
	let t = e.p.cooldowns?.anThaiPurchase;
	if (t !== void 0 && (!Number.isSafeInteger(t) || t < 0 || t > e.p.months)) throw Error("Mốc mua An Thai Hoàn không hợp lệ.");
}
