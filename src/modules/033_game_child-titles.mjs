var pl = Object.freeze({
	ordinary: {
		prince: .89,
		royal: .09,
		crown: .02
	},
	promising: {
		prince: .84,
		royal: .13,
		crown: .03
	},
	outstanding: {
		prince: .78,
		royal: .18,
		crown: .04
	},
	exceptional: {
		prince: .7,
		royal: .24,
		crown: .06
	},
	genius: {
		prince: .6,
		royal: .32,
		crown: .08
	}
}), ml = Object.freeze("An Bình Cảnh Chiêu Dự Duệ Duy Định Đức Hàm Hằng Hiền Hiển Hoài Hòa Hoằng Hưng Khang Khánh Khiêm Kiến Lâm Lễ Liêm Lương Minh Mục Nghi Ninh Phúc Quảng Quang Sùng Thái Thành Thiệu Thịnh Thuận Tĩnh Trạch Triệu Túc Tuyên Uy Vinh Vĩnh Vũ Ý".split(" ")), hl = Object.freeze([
	"An",
	"Trường",
	"Chiêu",
	"Hoài",
	"Vĩnh",
	"Đoan",
	"Phúc",
	"Nhạc",
	"Thanh",
	"Thuận",
	"Gia",
	"Ngọc"
].flatMap((e) => [
	"Ninh",
	"An",
	"Hòa",
	"Lạc",
	"Nghi",
	"Khang",
	"Bình",
	"Hoa",
	"Dung"
].filter((t) => e !== t).map((t) => e + " " + t)));
function gl(e, t, n = !1) {
	let r = pl[vi(e).id];
	return !n && t < r.crown ? "Thái tử" : t >= r.crown && t < r.crown + r.royal ? "Thân vương" : "Vương gia";
}
function _l(e) {
	if (e.deposedRoyal) return e.title;
	if (e.consortChild && e.consortTitleGranted) return [e.titleHonorific, e.title].filter(Boolean).join(" ");
	if (e.royal === !1) return e.gender === "Hoàng tử" ? "Công tử" : "Tiểu thư";
	let t = e.titleHonorific;
	return e.title === "Vương gia" ? t ? `${t} Vương` : "Vương gia" : e.title === "Thân vương" ? t ? `${t} Thân Vương` : "Thân Vương" : e.gender === "Công chúa" && t ? `${t} Công chúa` : e.title || e.gender;
}
function vl(e, t) {
	let n = t.gender === "Hoàng tử" ? ml : hl, r = new Set(e.filter((e) => e !== t && e.gender === t.gender && e.alive !== !1).map((e) => e.titleHonorific)), i = n.filter((e) => !r.has(e));
	return i.length ? i : n;
}
function yl(e) {
	return e.titleHonorific == null ? !0 : (e.gender === "Hoàng tử" ? ml : hl).includes(e.titleHonorific) && (e.gender === "Công chúa" || e.consortChild && ["Hầu", "Huyện công"].includes(e.title) || [
		"Vương gia",
		"Thân vương",
		"Thái tử",
		"Hoàng đế"
	].includes(e.title));
}
