var ws = Object.freeze({
	"Cửu phẩm": 60,
	"Bát phẩm": 80,
	"Thất phẩm": 100,
	"Lục phẩm": 120,
	"Ngũ phẩm": 140,
	"Tứ phẩm": 160,
	"Tam phẩm": 180,
	"Nhị phẩm": 190,
	"Nhất phẩm": 200
}), Ts = Object.freeze({
	"Cửu phẩm": 100,
	"Bát phẩm": 150,
	"Thất phẩm": 200,
	"Lục phẩm": 250,
	"Ngũ phẩm": 300,
	"Tứ phẩm": 350,
	"Tam phẩm": 400,
	"Nhị phẩm": 450,
	"Nhất phẩm": 500
}), Es = (e) => ws[e] ?? 60, Ds = (e, t) => t === Es(e) || t === (Ts[e] ?? 100), Os = Object.freeze([
	60,
	50,
	36,
	24,
	16,
	8,
	3,
	1,
	2
]);
function ks(e) {
	let t = Math.min(199, Math.floor(Math.max(0, e()) * 200));
	for (let e = 0; e < Tt.length; e++) if (t -= Os[e], t < 0) return Tt[e];
	return Tt.at(-1);
}
function As(e) {
	return e.origin === "common" ? "common" : ["Hầu gia", "Vương gia"].includes(e.family.fatherJob) ? "noble" : "official";
}
var js = Object.freeze({
	common: {
		label: "Gia đình bình dân",
		asset: "assets/v90/family-common.webp"
	},
	official: {
		label: "Gia đình quan lại",
		asset: "assets/v90/family-official.webp"
	},
	noble: {
		label: "Gia đình quý tộc",
		asset: "assets/v90/family-noble.webp"
	}
}), Ms = Object.freeze([
	"Chính thất",
	"Trắc thất",
	"Tiểu thiếp"
]);
function Ns(e) {
	let t = e.family;
	if (t.motherStatus === void 0) {
		let e = 2166136261;
		for (let n of `${t.father}|${t.mother}`) e = Math.imul(e ^ n.codePointAt(0), 16777619) >>> 0;
		let n = e % 100;
		t.motherStatus = Ms.includes(t.motherJob) ? t.motherJob : Ms[n < 60 ? 0 : n < 85 ? 1 : 2];
	}
	if (!Ms.includes(t.motherStatus)) throw Error("Thân phận của mẹ không hợp lệ.");
	return t.motherStatus;
}
