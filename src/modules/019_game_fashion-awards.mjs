function ga(e, t) {
	let n = (e ^ 1213153611) >>> 0, r = Array.from({ length: 8 }, (e, t) => t).filter((e) => e !== t);
	for (let e = r.length - 1; e > 0; e--) {
		n = Math.imul(n, 1664525) + 1013904223 >>> 0;
		let t = Math.floor(n / 4294967296 * (e + 1));
		[r[e], r[t]] = [r[t], r[e]];
	}
	return [t, ...r];
}
var _a = {
	8: {
		flower: "Cúc trắng",
		silver: 10,
		color: "#f5e6b8",
		praise: "nàng hôm nay giản dị mà duyên dáng, tựa một nhành cúc thanh khiết bên thềm"
	},
	7: {
		flower: "Hoa nhài",
		silver: 20,
		color: "#fff4da",
		praise: "nàng hôm nay có nét dịu dàng kín đáo, cử chỉ đoan trang khiến trẫm rất hài lòng"
	},
	6: {
		flower: "Hoa dâm bụt",
		silver: 30,
		color: "#eb8d91",
		praise: "nàng hôm nay tươi tắn như nắng sớm, sắc áo cùng dáng đi đều mang vẻ tự nhiên đáng quý"
	},
	5: {
		flower: "Hoa lưu ly",
		silver: 40,
		color: "#abcce8",
		praise: "nàng hôm nay phối sắc thật hài hòa, mỗi bước đi đều nhẹ nhàng, thanh thoát"
	},
	4: {
		flower: "Hoa thạch thảo",
		silver: 50,
		color: "#c7a6df",
		praise: "nàng hôm nay nhã nhặn mà có nét riêng, tà áo và phong thái đều để lại ấn tượng đẹp"
	},
	3: {
		flower: "Bạch Ngọc Lan",
		chest: "wood",
		color: "#fff0d3",
		title: "Á khôi đệ nhị",
		praise: "nàng có vẻ thanh nhã tựa ngọc lan, đoan trang mà không mờ nhạt. Danh vị Á khôi đệ nhị thật xứng đáng với nàng"
	},
	2: {
		flower: "Kim Lan",
		chest: "silk",
		color: "#f6ce6b",
		title: "Á khôi đệ nhất",
		praise: "nàng có phong tư kiều diễm và thần thái ung dung, rực rỡ mà vẫn giữ nét cao quý. Trẫm phong nàng làm Á khôi đệ nhất"
	},
	1: {
		flower: "Mẫu Đơn",
		color: "#e97999",
		title: "Hoa khôi",
		praise: "phong thái của nàng nổi bật nhất trong ngày hội, cốt cách thanh nhã hòa cùng vẻ rạng rỡ khó quên. Trẫm phong nàng làm Hoa khôi năm nay"
	}
}, va = [
	{
		kind: "opening",
		rank: 8
	},
	...[
		8,
		7,
		6,
		5,
		4
	].flatMap((e) => [
		"call",
		"award",
		"depart"
	].map((t) => ({
		kind: t,
		rank: e
	}))),
	{
		kind: "finalists",
		rank: 3
	},
	...[3, 2].flatMap((e) => [
		"call",
		"award",
		"depart"
	].map((t) => ({
		kind: t,
		rank: e
	}))),
	{
		kind: "call",
		rank: 1
	},
	{
		kind: "award",
		rank: 1
	}
], ya = (e) => va[e?.ceremony?.step] || null, ba = (e) => [{
	id: "player",
	name: e.p.name,
	age: Math.floor(e.p.ageMonths / 12),
	appearance: e.fashion.playerLook
}, ...e.fashion.guests];
function xa(e) {
	e.ceremony = {
		version: 1,
		order: ga(e.seed, e.winnerIndex),
		step: 0,
		rewarded: []
	};
}
function Sa(e, t) {
	let n = e.fashion, r = n.ceremony;
	if (r.rewarded.includes(t)) return !1;
	let i = ba(e)[r.order[t - 1]], a = _a[t];
	if (i.id === "player") {
		let r = e.p.fashionAwards ??= [];
		if (!r.some((e) => e.year === n.year)) {
			a.silver && cc(e, { silver: a.silver });
			let i = a.chest ? Gc(e, a.chest, `${a.title} · Lễ hội năm ${n.year}`, !1) : null;
			r.push({
				year: n.year,
				rank: t,
				flower: a.flower,
				silver: a.silver || 0,
				chest: i?.id || null
			});
		}
	}
	return r.rewarded.push(t), z(e, `${a.title || "Hạng " + t} · ${i.name}: nhận ${a.flower}${a.silver ? ", " + a.silver + " bạc" : ""}${a.chest ? ", " + (a.chest === "wood" ? "hộp gỗ" : "hộp gấm") : ""} trong lễ hội năm ${n.year}.`, "festival"), !0;
}
function Ca(e) {
	let t = e.fashion, n = ya(t);
	if (!n) return "";
	if (n.kind === "opening") return "Các nàng sau đây đều được tặng hoa và ngân lượng. Hãy lần lượt bước lên trước điện nhận thưởng.";
	if (n.kind === "finalists") return "Ba nàng còn lại, hãy tiến lại đứng cùng một hàng. Trẫm sẽ công bố hai danh vị Á khôi và Hoa khôi của năm nay.";
	let r = ba(e)[t.ceremony.order[n.rank - 1]], i = _a[n.rank];
	return n.kind === "depart" ? `${r.name} tạ ơn hoàng đế, nâng hoa ngự thưởng rồi lui sang bên, rời khỏi sân hội.` : n.kind === "call" ? n.rank === 1 ? `${r.name}, nàng là người có phong thái nổi bật nhất ngày hội năm nay. Hãy bước lên nhận danh vị Hoa khôi!` : n.rank <= 3 ? `${i.title} năm nay là… ${r.name}. Nàng hãy tiến lên trước mặt trẫm.` : `${r.name}, nàng hãy bước lên nhận thưởng.` : `${r.name}, ${i.praise}. Ban thưởng nàng ${i.flower}${i.silver ? " cùng " + i.silver + " bạc" : i.chest ? " cùng một " + (i.chest === "wood" ? "hộp gỗ" : "hộp gấm") : ""}.`;
}
function wa(e) {
	let t = e.p.fashionAwards;
	if (!Array.isArray(t) || t.length > 125 || new Set(t.map((e) => e.year)).size !== t.length || t.some((t) => !Number.isInteger(t.year) || t.year < 1 || t.year > e.p.lastFashionYear || !Number.isInteger(t.rank) || !_a[t.rank] || t.flower !== _a[t.rank].flower || t.silver !== (_a[t.rank].silver || 0) || (_a[t.rank].chest ? typeof t.chest != "string" : t.chest !== null))) throw Error("Hoa ngự thưởng không hợp lệ.");
	let n = e.fashion, r = n?.ceremony;
	if (!r) {
		if (n?.phase === "awards") throw Error("Thiếu lễ xướng danh.");
		return;
	}
	if (r.version !== 1 || !Array.isArray(r.order) || r.order.length !== 8 || new Set(r.order).size !== 8 || r.order.some((e) => !Number.isInteger(e) || e < 0 || e > 7) || r.order[0] !== n.winnerIndex || !Number.isInteger(r.step) || r.step < 0 || r.step >= va.length || !Array.isArray(r.rewarded)) throw Error("Thứ tự xướng danh không hợp lệ.");
	let i = va.slice(0, r.step + 1).filter((e) => e.kind === "award").map((e) => e.rank);
	if (JSON.stringify(r.rewarded) !== JSON.stringify(i)) throw Error("Ban thưởng lễ hội không hợp lệ.");
	if (["winner", "night"].includes(n.phase) && r.step !== va.length - 1) throw Error("Lễ xướng danh chưa hoàn tất.");
}
