var Tg = {
	wood: {
		name: "Rương gỗ",
		asset: "assets/fashion32/chest-wood.webp"
	},
	silk: {
		name: "Rương gấm",
		asset: "assets/fashion32/chest-silk.webp"
	},
	jade: {
		name: "Rương ngọc",
		asset: "assets/fashion32/chest-jade.webp"
	}
};
function Eg(e = "wood", t = "treasure-chest") {
	let n = Tg[e] || Tg.wood;
	return `<img class="${t}" src="${n.asset}" alt="${n.name}" width="240" height="240">`;
}
