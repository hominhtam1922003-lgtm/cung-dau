var u = [
	[
		"01",
		"Dạ Huyền Ly",
		"Huyết Ảnh Miêu",
		[
			"Huyết Ảnh Cẩm Bào",
			"Hồng Dạ Miêu La",
			"Huyết Ngọc Miêu Quan",
			"Dạ Nguyệt Lưu Châu"
		],
		["black", "red"],
		"#ff667e"
	],
	[
		"02",
		"U Minh Khuyết",
		"U Minh Nghê",
		[
			"U Minh Nghê Thường",
			"Tử Vân Huyễn Sa",
			"U Minh Tử Ngọc Quan",
			"Nghê Vân Lưu Tô"
		],
		["purple", "gray"],
		"#c888ff"
	],
	[
		"03",
		"Xích Vô Trần",
		"Xích Tơ Linh Chu",
		[
			"Xích Tơ Huyền Y",
			"Hồng La Thiên Ti",
			"Xích Ngọc Thiên Ti Quan",
			"Huyết Ti Châu Liên"
		],
		["red", "black"],
		"#ff466c"
	],
	[
		"04",
		"Mộng Vô Nhai",
		"Dạ Mộng Điệp",
		[
			"Dạ Mộng Điệp Y",
			"Huyễn Điệp Lưu Sa",
			"Tử Điệp Mộng Quan",
			"Nguyệt Điệp Châu Liên"
		],
		["purple", "gray"],
		"#dcb4ff"
	],
	[
		"05",
		"Bạch Cửu Yêu",
		"Cửu Vĩ Ma Hồ",
		[
			"Cửu Vĩ Huyền Thường",
			"Hồ Hỏa Vân La",
			"Cửu Vĩ Kim Quan",
			"Hồng Hồ Lưu Châu"
		],
		["black", "red"],
		"#ff8c76"
	],
	[
		"06",
		"Long Mặc Uyên",
		"Minh Uyên Long",
		[
			"Minh Uyên Long Y",
			"Tử Kim Long Sa",
			"Minh Long Tử Kim Quan",
			"Long Uyên Châu Liên"
		],
		["purple", "yellow"],
		"#be83ff"
	],
	[
		"07",
		"Hắc Lẫm Phong",
		"Hắc Viêm Lang",
		[
			"Hắc Viêm Lang Bào",
			"Lam Diễm Nguyệt La",
			"Lam Ngọc Lang Quan",
			"Nguyệt Lang Lưu Tô"
		],
		["black", "blue"],
		"#75bdff"
	],
	[
		"08",
		"Phệ Dạ Thần",
		"Phệ Ảnh Hống",
		[
			"Phệ Ảnh Kim Thường",
			"Kim Vân Dạ La",
			"Phệ Ảnh Huyền Kim Quan",
			"Dạ Thần Lưu Kim"
		],
		["black", "yellow"],
		"#ffd275"
	]
], d = "Trang phục nhân gian không xứng với nàng, nhìn quê quá. Nào, mặc thứ này cho ta xem.", f = Object.freeze(u.flatMap(([e, t, n, r, i, a]) => ["robe", "hair"].flatMap((o, s) => ["a", "b"].map((c, l) => Object.freeze({
	id: `pact-${o}-${e}-${c}`,
	type: o,
	index: 200 + Number(e) * 2 + l,
	name: r[s * 2 + l],
	rarity: 3,
	qualityLabel: "Dị giới",
	luxury: 100,
	beauty: o === "robe" ? 13 : 10,
	art: o === "robe" ? 9 : 6,
	colors: Object.freeze(e === "02" && o === "robe" && c === "a" ? ["white", "purple"] : [...i]),
	unlock: "pact-gift",
	source: `Quà độc quyền của ${t} (${n})`,
	pactGiftPet: `pet-fantasy-${e}`,
	pactGiftMan: t,
	pactGiftVariant: c,
	glow: a
}))))), p = (e) => f.find((t) => t.id === e), m = (e) => f.filter((t) => t.pactGiftPet === e), h = (e) => !!e && !e.pactGiftPet;
function g(e, t, n) {
	if (!t.pactGiftPet) return !0;
	let r = e.p.darkPact, i = r?.scene, a = t.pactGiftPet;
	return !!(n === "pact-gift:" + a && e.p.alive && e.p.inventory.includes(a) && r?.transformed?.includes(a) && r.sources[a]?.source === "new-year-lottery" && i?.kind === "gift" && i.phase === "offer" && i.pet === a && i.item === t.id && e.npcs.some((e) => e.pactPet === a && e.pactActive && e.alive && !e.departure));
}
