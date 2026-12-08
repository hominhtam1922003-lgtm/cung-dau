var Dx = {
	defend: {
		good: [
			{
				id: "proof",
				title: "Chứng cứ dưới ánh đèn",
				text: "Nàng tìm được dấu vết bị sửa trên vật chứng. Lời gièm không còn đứng vững.",
				effects: {
					reputation: [3, 6],
					favor: [1, 3],
					envy: [-9, -5]
				}
			},
			{
				id: "witness",
				title: "Một người chịu làm chứng",
				text: "Một cung nhân kể lại điều đã thấy, giúp nàng rũ bỏ phần lớn oan khuất.",
				effects: {
					reputation: [2, 4],
					merit: [2, 4],
					envy: [-7, -4]
				}
			},
			{
				id: "forgery",
				title: "Mật thư lộ nét giả",
				text: "Những nét chữ khác lạ khiến kẻ gièm pha bị tra hỏi. Nàng được trả lại lòng tin.",
				effects: {
					favor: [3, 5],
					envy: [-14, -7]
				}
			}
		],
		bad: [
			{
				id: "missing-proof",
				title: "Chứng cứ chưa đủ",
				text: "Vật chứng quan trọng đã biến mất. Nàng bị trách phạt vì chưa thể tự minh oan.",
				effects: {
					health: [-9, -4],
					reputation: [-6, -3],
					favor: [-4, -1],
					envy: [-5, -2]
				}
			},
			{
				id: "lost-letter",
				title: "Bức thư bị đánh tráo",
				text: "Thư nhờ người giúp bị tráo giữa đường. Nàng kiệt sức tìm manh mối, hao tổn cả bạc lẫn việc học.",
				effects: {
					health: [-8, -4],
					silver: [-14, -6],
					intelligence: [-3, -1],
					envy: [-2, 4]
				}
			},
			{
				id: "counter-trap",
				title: "Chứng cứ thành cạm bẫy",
				text: "Kẻ đứng sau chuẩn bị vật chứng giả, khiến lời biện bạch bị coi là chống đối. Nàng chịu một trận trách phạt nặng.",
				effects: {
					health: [-16, -9],
					reputation: [-10, -6],
					favor: [-8, -4],
					envy: [-6, -3]
				}
			}
		]
	},
	endure: {
		good: [
			{
				id: "rumor-fades",
				title: "Lời đồn tự lắng xuống",
				text: "Nàng giữ im lặng đúng lúc. Chuyện khác trong cung khiến lời đồn bị quên đi; lần này nàng thoát phạt.",
				effects: { envy: [-11, -5] }
			},
			{
				id: "intercession",
				title: "Có người nói đỡ",
				text: "Thái độ điềm tĩnh khiến một nữ quan đứng ra nói đỡ. Nàng được miễn phạt và giữ lại lòng tin.",
				effects: {
					reputation: [1, 3],
					favor: [1, 3],
					envy: [-6, -3]
				}
			},
			{
				id: "culprit",
				title: "Kẻ gièm pha tự lộ",
				text: "Những lời khai của kẻ gièm pha mâu thuẫn. Nàng không phải tranh cãi mà vẫn được minh oan.",
				effects: {
					reputation: [3, 5],
					envy: [-12, -7]
				}
			}
		],
		bad: [
			{
				id: "assumed-guilt",
				title: "Im lặng bị hiểu lầm",
				text: "Không ai biện bạch, sự im lặng bị coi là nhận lỗi. Nàng bị phạt quỳ, sức khỏe và lòng tin của người trên đều tổn hại.",
				effects: {
					health: [-9, -4],
					reputation: [-6, -3],
					favor: [-5, -2],
					envy: [-5, -2]
				}
			},
			{
				id: "night-duty",
				title: "Đêm dài chịu phạt",
				text: "Nàng bị buộc chép sổ và trực đêm giữa gió lạnh. Sức lực cùng công trạng đều hao hụt.",
				effects: {
					health: [-10, -5],
					merit: [-4, -2],
					envy: [-6, -3]
				}
			},
			{
				id: "tainted-tea",
				title: "Chén trà sau lời gièm",
				text: "Kẻ hãm hại tiếp tục ra tay, tráo chén trà đưa đến phòng. Nàng phát bệnh sau khi uống.",
				effects: {
					health: [-18, -10],
					beauty: [-3, -1],
					envy: [-5, -2]
				},
				illness: !0
			}
		]
	}
};
function Ox(e) {
	return !fs(e) && e.p.alive && !e.p.outside && e.p.envy > 40 ? .1 + P(e.p.envy) * .004 : 0;
}
function kx(e, t) {
	let n = Zs(e, "luck");
	return Math.round(t === "defend" ? P(28 + Zs(e, "intelligence") * .35 + n * .15 - e.p.envy * .1, 18, 78) : P(34 + Zs(e, "speech") * .2 + n * .12 - e.p.envy * .08, 20, 68));
}
function Ax(e) {
	if (e.outcomeRoll !== void 0) return e.outcomeRoll;
	let t = Math.floor(e.roll * 4294967296) >>> 0;
	return t = Math.imul(t ^ t >>> 16, 2246822507) >>> 0, t / 4294967296;
}
function jx(e, t, n) {
	let r = kx(e, n), i = t.roll * 100 < r, a = Dx[n][i ? "good" : "bad"], o = a[Math.min(a.length - 1, Math.floor(Ax(t) * a.length))], s = Object.fromEntries(Object.entries(o.effects).map(([t, [n, r]]) => [t, I(e, n, r)])), c = Object.fromEntries(Object.keys(s).map((t) => [t, e.p.stats[t] ?? e.p[t]]));
	cc(e, s);
	let l = Object.fromEntries(Object.keys(s).map((t) => [t, (e.p.stats[t] ?? e.p[t]) - c[t]]));
	o.illness && !e.p.illness && (e.p.illness = {
		name: "Trúng độc",
		months: 0
	});
	let u = {
		health: "Sức khỏe",
		reputation: "Uy danh",
		favor: "Ân điển",
		envy: "Đố kỵ",
		merit: "Công trạng",
		silver: "Bạc",
		intelligence: "Trí tuệ",
		beauty: "Dung mạo"
	}, d = Object.entries(l).filter(([, e]) => e).map(([e, t]) => `${u[e]} ${t > 0 ? "+" : ""}${t}`).join(" · ");
	return z(e, `${n === "defend" ? "Thu thập chứng cứ" : "Nhẫn nhịn chờ thời"}: ${o.text}${d ? " " + d + "." : ""}`, i ? "success" : "setback"), e.p.health <= 0 ? (Zc(e, o.illness ? "poison" : "exhaustion", "Sức khỏe suy kiệt sau lần bị hãm hại. " + o.text), e.story = e.mini = e.decree = e.pendingTitle = e.visit = null, {
		death: !e.p.alive,
		rescued: e.p.alive
	}) : (e.result = {
		title: o.title,
		text: o.text,
		success: i,
		effects: l,
		odds: r,
		envyEvent: {
			choice: n,
			outcome: o.id,
			odds: r
		}
	}, {
		ok: !0,
		success: i,
		outcome: o.id
	});
}
