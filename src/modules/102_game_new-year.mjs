var qb = [
	"Chúc nàng năm mới an khang, mọi điều mong ước đều thành sự thật.",
	"Mong một năm mới bình an, lòng luôn nhẹ nhõm như gió xuân.",
	"Chúc nàng tài hoa thêm rạng rỡ, phúc lành luôn ghé cửa.",
	"Mong những chuyện buồn ở lại năm cũ, từ nay chỉ đón tin vui.",
	"Chúc nàng và người thương luôn mạnh khỏe, gặp nhau trong tiếng cười.",
	"Pháo hoa đã nở trên hồ! Chúc năm mới của nàng cũng rực rỡ như vậy.",
	"Chúc nàng gặp nhiều may mắn, rút được một món quà thật vừa ý.",
	"Một chén trà xuân, một lời chúc tốt lành. Mong nàng luôn được bình yên."
], Jb = Object.freeze({
	light: .01,
	neutral: .01,
	dark: .01
}), Yb = [
	["silver", 35],
	["robe", 25],
	["hair", 25],
	["pet", 5],
	["fantasyPet", 3],
	["none", 7]
];
function Xb(e) {
	let t = Object.entries(Jb), n = e * t.reduce((e, [, t]) => e + t, 0);
	for (let [e, r] of t) {
		if (n < r) return e;
		n -= r;
	}
	return t.at(-1)[0];
}
var Zb = (e) => JSON.parse(JSON.stringify(e));
function Qb(e) {
	let t = e >>> 0, n = () => (t = Math.imul(t, 1664525) + 1013904223 >>> 0, t / 4294967296);
	return {
		random: n,
		integer: (e, t) => e + Math.floor(n() * (t - e + 1)),
		pick: (e) => e[Math.floor(n() * e.length)],
		shuffle: (e) => {
			e = [...e];
			for (let t = e.length - 1; t > 0; t--) {
				let r = Math.floor(n() * (t + 1));
				[e[t], e[r]] = [e[r], e[t]];
			}
			return e;
		}
	};
}
function $b(e, t) {
	let n = (e.rng ^ Math.imul(t, 2654435761) ^ e.legacy.lives) >>> 0;
	for (let t of e.p.name) n = Math.imul(n ^ t.charCodeAt(0), 16777619) >>> 0;
	return n;
}
var ex = [
	50,
	30,
	15,
	5
], tx = (e) => An.filter((t) => t.type === e && t.unlock === "chest" && ex[t.rarity] > 0);
function nx(e, t, n) {
	let r = tx(n), i = r.filter((e) => !t.p.inventory.includes(e.id)), a = i.length ? i : r, o = e.random() * a.reduce((e, t) => e + ex[t.rarity], 0), s = a.at(-1);
	for (let e of a) if (o -= ex[e.rarity], o < 0) {
		s = e;
		break;
	}
	return {
		type: n,
		item: s.id,
		duplicateSilver: 60
	};
}
function rx(e, t) {
	let n = e.random() * 100, r = "none";
	for (let [e, t] of Yb) {
		if (n < t) {
			r = e;
			break;
		}
		n -= t;
	}
	if (r === "none") return { type: r };
	if (r === "silver") return {
		type: r,
		amount: e.integer(35, 120)
	};
	if (r === "fantasyPet") {
		let n = Xb(e.random()), r = An.filter((e) => e.type === "pet" && e.unlock === "fantasy-gift" && e.fantasyGroup === n), i = r.filter((e) => !t.p.inventory.includes(e.id));
		return {
			type: "pet",
			item: e.pick(i.length ? i : r).id,
			duplicateSilver: 60
		};
	}
	return nx(e, t, r);
}
function ix(e, t) {
	let n = Qb(t ^ 1314476620), r = (t) => n.shuffle(An.filter((n) => h(n) && n.type === t && vr(e.p, n))).slice(0, 5).map((e) => e.id);
	return e.p.role === "maid" ? {
		loans: r("robe"),
		loanJewelry: r("hair")
	} : {
		loans: [],
		loanJewelry: []
	};
}
function ax(e) {
	e.festival ??= null, e.p.lastFestivalYear ??= 0;
	let t = e.festival;
	if (t?.version === 1) {
		if (t.year === 1 && t.month === 0 && e.p.months === 0) return e.festival = null, e;
		Object.assign(t, ix(e, t.seed)), t.version = 2, t.wardrobeType = "robe", t.ornament = e.p.appearance.ornament || null, cx(e).some((e) => e.id === t.robe) || (t.robe = e.p.appearance.robe), t.playerLook = {
			...t.playerLook || e.p.appearance,
			robe: t.robe,
			ornament: t.ornament
		};
	}
	if (e.p.role === "maid" && Array.isArray(t?.loanJewelry)) {
		let n = An.filter((t) => h(t) && t.type === "hair" && vr(e.p, t));
		t.loanJewelry = t.loanJewelry.map((r, i) => {
			let a = M(r);
			if (a?.type !== "hair" || vr(e.p, a)) return r;
			let o = n.filter((e) => !t.loanJewelry.includes(e.id)), s = o[((t.seed >>> 0) + i) % o.length]?.id;
			return s && (t.loanJewelry[i] = s), s || r;
		});
	}
	return e;
}
function ox(e) {
	return e.p.months >= 12 && !!e.p.alive && !e.intro && !e.p.outside && !e.p.prison && !N(e);
}
function sx(e) {
	ax(e);
	let t = e.p, n = Math.floor(t.months / 12) + 1;
	if (!ox(e) || t.months % 12 != 0 || e.festival || t.lastFestivalYear >= n) return !1;
	let r = $b(e, n), i = Qb(r), a = tx("robe"), o = tx("hair"), s = new Set(ct(e)), c = e.npcs.filter((e) => e.alive && !e.innerExiled && e.gender === "female").map((e) => ({
		id: e.id,
		sourceId: e.id,
		name: e.name,
		role: e.role,
		appearance: Zb(e.appearance)
	})), l = Array.from({ length: 12 }, (e, t) => {
		let c = st(i.pick, { used: s });
		return {
			id: `guest-${n}-${t}`,
			sourceId: null,
			name: c,
			role: i.pick([
				"Cung nhân dự yến",
				"Khách mừng xuân",
				"Nữ quan dự yến"
			]),
			appearance: {
				vipFace: Or(r ^ Math.imul(t + 1, 2654435761)),
				face: i.integer(0, 2),
				eyes: i.integer(0, Kr - 1),
				nose: i.integer(0, Wr - 1),
				mouth: i.integer(0, Gr - 1),
				front: i.integer(0, ei.length - 1),
				back: i.integer(0, 2),
				huadian: i.integer(0, Zr.length - 1),
				robe: i.pick(a).id,
				ornament: i.pick(o).id
			}
		};
	}), u = i.shuffle([...c, ...l]).slice(0, 9), d = i.shuffle(u.map((e, t) => t)).slice(0, 3), f = i.shuffle(qb).slice(0, 3).map((e, t) => ({
		guest: d[t],
		text: e
	}));
	return e.festival = {
		version: 2,
		year: n,
		month: t.months,
		seed: r,
		phase: "invite",
		robe: t.appearance.robe,
		ornament: t.appearance.ornament || null,
		wardrobeType: "robe",
		...ix(e, r),
		guests: u,
		wishes: f,
		wishIndex: 0,
		playerLook: Zb(t.appearance),
		gift: rx(i, e),
		receipt: null
	}, t.lastFestivalYear = n, z(e, `Mùng một tháng Giêng · Năm ${n}: Hoàng cung mở tiệc mừng xuân, mời nàng tới quảng trường ven hồ xem pháo hoa.`, "festival"), !0;
}
function cx(e, t = "robe") {
	let n = e.festival;
	if (!n || !["robe", "hair"].includes(t)) return [];
	let r = e.p.role === "maid" ? t === "robe" ? n.loans : n.loanJewelry : [];
	return [...new Set([...e.p.inventory.filter((e) => M(e)?.type === t), ...r || []])].map(M).filter((t) => vr(e.p, t));
}
function lx(e, t) {
	return ox(e) && e.festival?.phase === t;
}
function ux(e) {
	return lx(e, "invite") ? (e.festival.phase = "dress", { ok: !0 }) : { error: "Không có lời mời tiệc đầu năm." };
}
function dx(e, t) {
	return !lx(e, "dress") || !cx(e).some((e) => e.id === t) ? { error: "Y phục này không có trong phòng thay đồ dự tiệc." } : (e.festival.robe = t, { ok: !0 });
}
function fx(e, t) {
	return !lx(e, "dress") || !["robe", "hair"].includes(t) ? { error: "Không có ngăn đồ này." } : (e.festival.wardrobeType = t, { ok: !0 });
}
function px(e, t) {
	return !lx(e, "dress") || t !== null && !cx(e, "hair").some((e) => e.id === t) ? { error: "Trang sức này không có trong phòng thay đồ dự tiệc." } : (e.festival.ornament = t, { ok: !0 });
}
function mx(e) {
	if (!lx(e, "dress") || !cx(e).some((t) => t.id === e.festival.robe)) return { error: "Hãy chọn y phục dự tiệc trước." };
	let t = e.festival;
	return t.ornament !== null && !cx(e, "hair").some((e) => e.id === t.ornament) ? { error: "Hãy chọn trang sức trong phòng thay đồ dự tiệc." } : (t.playerLook = {
		...Zb(e.p.appearance),
		robe: t.robe,
		ornament: t.ornament
	}, t.phase = "fireworks", z(e, `Nàng mặc ${M(t.robe).name}${t.ornament ? ", cài " + M(t.ornament).name : ""}, tới quảng trường xem pháo hoa cùng chín khách dự tiệc.`, "festival"), { ok: !0 });
}
function hx(e) {
	if (!lx(e, "fireworks")) return { error: "Tiết mục chúc xuân đã khép." };
	let t = e.festival;
	return t.wishIndex < 2 ? t.wishIndex++ : t.phase = "lottery", { ok: !0 };
}
function gx(e) {
	ax(e);
	let t = e.festival;
	if (t?.phase === "result" && t.receipt) return {
		ok: !0,
		receipt: t.receipt
	};
	if (!lx(e, "lottery")) return { error: "Hãy xem pháo hoa và nghe những lời chúc trước khi rút thăm." };
	let n = t.gift, r;
	if (n.type === "none") r = {
		type: "none",
		text: "Lá thăm ghi: Bình an là phúc. Năm nay nàng chưa nhận được vật phẩm; chúc nàng may mắn trong năm tới!"
	};
	else if (n.type === "silver") {
		let t = Math.min(n.amount, 999999 - e.p.silver);
		e.p.silver += t, r = {
			type: "silver",
			amount: t,
			text: `Lộc đầu xuân: ${t} bạc đã vào túi.`
		};
	} else if (ec(e, n.item, "Rút thăm tiệc đầu năm", !1, "new-year-lottery")) r = {
		type: n.type,
		item: n.item,
		text: `Nàng rút được ${M(n.item).name}. Quà đã được cất vào túi đồ.`
	};
	else {
		let t = Math.min(n.duplicateSilver, 999999 - e.p.silver);
		e.p.silver += t, r = {
			type: "silver",
			amount: t,
			text: `Món quà đã có trong túi, người giữ lễ đổi thành ${t} bạc mừng xuân.`
		};
	}
	return t.receipt = r, t.phase = "result", z(e, `Rút thăm năm ${t.year}: ${r.text}`, "festival"), Xc(e), {
		ok: !0,
		receipt: r
	};
}
function _x(e) {
	let t = e.festival;
	return !t || ![
		"invite",
		"dress",
		"result"
	].includes(t.phase) ? { error: "Buổi tiệc vẫn đang diễn ra. Có thể đóng bảng để tiếp tục sau." } : (z(e, t.phase === "result" ? "Tiệc đầu năm khép lại. Nàng trở về viện, tiếp tục những việc còn lại trong tháng." : "Nàng xin vắng mặt trong tiệc đầu năm.", "festival"), e.festival = null, { ok: !0 });
}
function vx(e) {
	ax(e);
	let t = e.festival, n = e.p, r = (e, t, n) => Number.isInteger(e) && e >= t && e <= n;
	if (!r(n.lastFestivalYear, 0, Math.floor(n.months / 12) + 1)) throw Error("Năm dự tiệc không hợp lệ.");
	if (!t) return;
	let i = (e) => M(e)?.type === "robe", a = (e) => e && Er(e.vipFace) && ["face", "back"].every((t) => r(e[t], 0, 2)) && r(e.eyes, 0, Kr - 1) && r(e.nose, 0, Wr - 1) && r(e.mouth, 0, Gr - 1) && r(e.front, 0, ei.length - 1) && (e.huadian == null || r(e.huadian, 0, Zr.length - 1)) && i(e.robe) && (!e.ornament || M(e.ornament)?.type === "hair");
	if (t.version !== 2 || !ox(e) || t.month !== n.months || t.month % 12 != 0 || t.year !== Math.floor(t.month / 12) + 1 || n.lastFestivalYear !== t.year || !r(t.seed, 0, 4294967295) || ![
		"invite",
		"dress",
		"fireworks",
		"lottery",
		"result"
	].includes(t.phase)) throw Error("Tiệc đầu năm không hợp lệ.");
	let o = n.role === "maid" ? 5 : 0, s = (e, t) => Array.isArray(e) && e.length === o && new Set(e).size === o && e.every((e) => M(e)?.type === t);
	if (!s(t.loans, "robe") || !s(t.loanJewelry, "hair") || !["robe", "hair"].includes(t.wardrobeType) || !cx(e).some((e) => e.id === t.robe) || t.ornament !== null && !cx(e, "hair").some((e) => e.id === t.ornament) || !a(t.playerLook)) throw Error("Y phục dự tiệc không hợp lệ.");
	if ([
		"fireworks",
		"lottery",
		"result"
	].includes(t.phase) && (t.playerLook.robe !== t.robe || t.playerLook.ornament !== t.ornament)) throw Error("Ngoại hình dự tiệc không khớp đồ đã chọn.");
	if (!Array.isArray(t.guests) || t.guests.length !== 9 || new Set(t.guests.map((e) => e.id)).size !== 9 || t.guests.some((t) => typeof t.id != "string" || typeof t.name != "string" || t.name.length > 60 || typeof t.role != "string" || t.role.length > 60 || !a(t.appearance) || t.sourceId !== null && !e.npcs.some((e) => e.id === t.sourceId && e.gender === "female"))) throw Error("Khách dự tiệc không hợp lệ.");
	if (!Array.isArray(t.wishes) || t.wishes.length !== 3 || t.wishes.some((e) => !r(e.guest, 0, 8) || !qb.includes(e.text)) || !r(t.wishIndex, 0, 2) || ["lottery", "result"].includes(t.phase) && t.wishIndex !== 2) throw Error("Lời chúc năm mới không hợp lệ.");
	let c = t.gift;
	if (!c || !Yb.some(([e]) => e === c.type) || (c.type === "silver" ? !r(c.amount, 35, 120) : !["none", "silver"].includes(c.type) && (M(c.item)?.type !== c.type || c.duplicateSilver !== 60))) throw Error("Lá thăm không hợp lệ.");
	if (t.phase === "result") {
		let e = t.receipt;
		if (!e || typeof e.text != "string" || ![
			"none",
			"silver",
			"robe",
			"hair",
			"pet"
		].includes(e.type) || (e.type === "silver" ? !r(e.amount, 0, 120) : e.type !== "none" && (M(e.item)?.type !== e.type || !n.inventory.includes(e.item)))) throw Error("Quà đầu năm không hợp lệ.");
	} else if (t.receipt !== null) throw Error("Quà chưa được rút.");
}
var yx = [
	[1, 0],
	[0, 1],
	[1, 1],
	[1, -1]
], bx = (e, t) => e >= 0 && t >= 0 && e < 11 && t < 11;
function xx(e, t, n = e[t]) {
	if (!n) return [];
	let r = t % 11, i = Math.floor(t / 11);
	for (let [a, o] of yx) {
		let s = [t];
		for (let t of [-1, 1]) for (let c = 1; bx(r + a * c * t, i + o * c * t); c++) {
			let l = (i + o * c * t) * 11 + r + a * c * t;
			if (e[l] !== n) break;
			s.push(l);
		}
		if (s.length >= 5) return s;
	}
	return [];
}
function Sx(e, t, n) {
	let r = t % 11, i = Math.floor(t / 11), a = 0;
	for (let [t, o] of yx) {
		let s = 1, c = 0;
		for (let a of [-1, 1]) {
			let l = 1;
			for (; bx(r + t * l * a, i + o * l * a) && e[(i + o * l * a) * 11 + r + t * l * a] === n;) s++, l++;
			bx(r + t * l * a, i + o * l * a) && e[(i + o * l * a) * 11 + r + t * l * a] === 0 && c++;
		}
		a += s >= 5 ? 1e7 : c ? [
			0,
			2,
			14,
			110,
			1800
		][s] * (c === 2 ? 3 : 1) : 0;
	}
	return a;
}
function Cx(e, t = () => .5) {
	let n = e.map((e, t) => e === 0 ? t : -1).filter((e) => e >= 0);
	if (!n.length) return -1;
	for (let r of [2, 1]) {
		let i = n.filter((t) => {
			let n = [...e];
			return n[t] = r, xx(n, t, r).length;
		});
		if (i.length) return i[Math.min(i.length - 1, Math.floor(t() * i.length))];
	}
	let r = e.map((e, t) => e ? t : -1).filter((e) => e >= 0);
	if (!r.length) return Math.floor(e.length / 2);
	let i = n.filter((e) => r.some((t) => Math.abs(e % 11 - t % 11) <= 2 && Math.abs(Math.floor(e / 11) - Math.floor(t / 11)) <= 2)).map((t) => ({
		i: t,
		score: Sx(e, t, 2) + Sx(e, t, 1) * 1.1 + (11 - Math.abs(t % 11 - 5) - Math.abs(Math.floor(t / 11) - 5)) * .1
	}));
	i.sort((e, t) => t.score - e.score);
	let a = i[0].score, o = i.filter((e) => e.score >= a * .96);
	return o[Math.min(o.length - 1, Math.floor(t() * o.length))].i;
}
function wx(e, t) {
	return {
		board: Array(11 ** 2).fill(0),
		emperor: e,
		month: t,
		status: "playing",
		lastPlayer: null,
		lastBot: null,
		line: [],
		rewarded: !1,
		chest: null
	};
}
function Tx(e, t, n) {
	if (e.status !== "playing" || !Number.isInteger(t) || t < 0 || t >= e.board.length || e.board[t]) return { error: "Ô này không thể đặt quân." };
	if (e.board[t] = 1, e.lastPlayer = t, e.line = xx(e.board, t), e.line.length) return e.status = "won", { status: e.status };
	if (e.board.every(Boolean)) return e.status = "draw", { status: e.status };
	let r = Cx(e.board, n);
	return e.board[r] = 2, e.lastBot = r, e.line = xx(e.board, r), e.line.length ? e.status = "lost" : e.board.every(Boolean) && (e.status = "draw"), {
		status: e.status,
		bot: r
	};
}
function Ex(e) {
	if (!e) return;
	let t = e.board;
	if (!Array.isArray(t) || t.length !== 11 ** 2 || t.some((e) => ![
		0,
		1,
		2
	].includes(e)) || ![
		"playing",
		"won",
		"lost",
		"draw"
	].includes(e.status) || typeof e.rewarded != "boolean" || typeof e.emperor != "string" || !Number.isInteger(e.month) || e.month < 0) throw Error("Ván caro không hợp lệ.");
	let n = t.filter((e) => e === 1).length, r = t.filter((e) => e === 2).length;
	if (n < r || n > r + 1 || e.status === "playing" && n !== r) throw Error("Lượt caro không hợp lệ.");
	let i = t.some((e, n) => e === 1 && xx(t, n).length), a = t.some((e, n) => e === 2 && xx(t, n).length);
	if (i && a || e.status === "won" && (!i || n !== r + 1) || e.status === "lost" && (!a || n !== r) || e.status === "playing" && (i || a || t.every(Boolean)) || e.status === "draw" && (i || a || t.some((e) => !e))) throw Error("Kết quả caro không hợp lệ.");
	if (e.rewarded !== (e.status === "won") || e.rewarded && typeof e.chest != "string") throw Error("Ban thưởng caro không hợp lệ.");
	for (let n of ["lastPlayer", "lastBot"]) if (e[n] !== null && (!Number.isInteger(e[n]) || e[n] < 0 || e[n] >= t.length || t[e[n]] !== (n === "lastPlayer" ? 1 : 2))) throw Error("Nước cờ cuối không hợp lệ.");
	if (!Array.isArray(e.line) || e.line.some((e) => !Number.isInteger(e) || e < 0 || e >= t.length)) throw Error("Đường thắng caro không hợp lệ.");
	let o = e.status === "won" ? 1 : e.status === "lost" ? 2 : 0;
	o ? e.line = xx(t, t.findIndex((e, n) => e === o && xx(t, n, o).length), o) : e.line = [];
}
