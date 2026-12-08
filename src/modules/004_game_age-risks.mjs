var Ee = (e) => .96 ** Math.max(0, Math.floor(e.ageMonths / 12) - 50), De = (e) => Math.min(.08, Math.max(0, Math.floor(e.ageMonths / 12) - 60) * .002), Oe = (e) => 1 - (1 - Math.min(.2, Math.max(0, Math.floor(e.ageMonths / 12) - 60) * .005)) ** (1 / 12), ke = (e) => e.npcs.find((e) => e.id === "emperor"), Ae = (e) => !!(e.favoredRoute?.enabled && [
	"waiting",
	"first",
	"active"
].includes(e.favoredRoute.phase) && ke(e)?.alive && e.favoredRoute.emperor === ke(e).name), je = (e) => Ae(e) && e.favoredRoute.phase === "waiting", Me = (e) => !!(e.favoredRoute?.phase === "usurper" && ke(e)?.alive && ke(e).name === e.favoredRoute.usurper), Ne = (e) => Ae(e) ? 15 : 10, Pe = (e) => Ae(e) ? 1.3 : 1;
function Fe(e, t) {
	if (!t || !Ae(e) || !["white-moon-lake", "white-moon-return"].includes(t.id)) return t;
	let n = t.id === "white-moon-lake", r = e.p.name, i = n ? `Bạch nguyệt quang của hoàng đế được vớt lên từ hồ, vừa khóc vừa chỉ tay vu oan cho ${r}. Hoàng đế trừng mắt nhìn nàng ta: “Chuyện này phải điều tra cho rõ. Kẻ nào dám vu oan cho ${r}, trẫm nhất định trừng phạt thật nặng!”` : `Bạch nguyệt quang của hoàng đế tựa vào người, khóc lóc nói rằng mỗi lần người quan tâm đến ${r}, lòng nàng ta lại đau. Hoàng đế đẩy nàng ta ra: “Đủ rồi. Đưa nàng ấy vào lãnh cung, không được quấy rầy ${r} nữa.”`;
	return {
		...t,
		text: i,
		autoResolve: !0,
		choices: [{
			label: "Tiếp tục",
			success: {
				text: i + (n ? "" : " Từ đó, bạch nguyệt quang của hoàng đế không còn xuất hiện."),
				effects: { envy: 20 },
				favoredMoon: n ? "lake" : "dismiss"
			}
		}]
	};
}
function Ie(e, t) {
	if (!Ae(e) || !t) return;
	let n = `injury:${e.p.months}:${t}`, r = e.favoredRoute;
	r.pending ??= [], !(r.pending.some((e) => e.key === n) || r.scene?.key === n || r.lastInjury === n) && r.pending.push({
		kind: "injury",
		key: n,
		npc: t,
		month: e.p.months,
		step: 0,
		granted: !1
	});
}
