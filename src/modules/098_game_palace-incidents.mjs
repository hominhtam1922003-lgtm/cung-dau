var fb = Object.freeze({
	disfigurement: .015,
	fire: .02
}), pb = (e) => e.npcs.filter((e) => e.alive && !e.innerExiled && e.gender === "female" && e.roleClass === "consort"), mb = (e) => e.p.inventory.filter((e) => {
	let t = M(e);
	return t && ["robe", "hair"].includes(t.type) && ![
		"robe-0",
		"robe-1",
		"robe-2",
		"robe-3"
	].includes(e);
});
function hb(e) {
	let t = pb(e);
	if (["candidate", "consort"].includes(e.p.role) && !oo(e) && t.length && F(e) < fb.disfigurement && e.sideEvents.push({
		kind: "disfigurement",
		npc: L(e, t).id,
		month: e.p.months
	}), F(e) < fb.fire) {
		let t = mb(e), n = [];
		if (t.length) {
			let r = I(e, 1, Math.min(3, t.length));
			for (let i = 0; i < r; i++) n.push(t.splice(I(e, 0, t.length - 1), 1)[0]);
		}
		e.sideEvents.push({
			kind: "fire",
			month: e.p.months,
			items: n
		});
	}
}
function gb(e, t) {
	if (t.kind === "disfigurement") {
		let n = e.npcs.find((e) => e.id === t.npc);
		if (!n || n.innerExiled || oo(e)) return {
			ok: !0,
			unavailable: !0
		};
		n.met = n.talked = !0;
		let r = e.p.stats.beauty, i = n.bond > 50, a = n.bond, o = i ? I(e, 1, 10) : 20;
		n.bond = P(n.bond - o, -100, 100), jh(e, n.id), Ce(e, n, "lynx");
		let s = Mh(e);
		if (s) {
			let t = `${n.role} ${n.name} sai người thả linh miêu hại bạn. ${s.name} dũng cảm chống lại thú dữ để bảo vệ chủ. Bạn không sao cả.`;
			return e.result = {
				title: "Thuộc hạ bảo vệ chủ",
				text: t,
				success: !0,
				effects: {},
				bondBefore: a,
				bondAfter: n.bond,
				bondGain: n.bond - a
			}, z(e, t, "success"), {
				ok: !0,
				protected: !0
			};
		}
		co(e, n.id);
		let c = (i ? `Có người thả linh miêu hại bạn. Tin đồn đó là ${n.role} ${n.name}, nhưng bạn không có căn cứ. Thiện cảm vì thế giảm ${a - n.bond} điểm. ` : `Vì ghen tị, ${n.role} ${n.name} sai người thả linh miêu tấn công nàng. Thiện cảm −${a - n.bond}. `) + " Ba vết móng vuốt cào dài trên gương mặt, hủy hoại dung mạo. Dung mạo về 0 và không thể tăng. Nghe đồn Dịch Dung đan có thể chỉnh lại gương mặt.";
		return e.result = {
			title: "Dung mạo bị hủy hoại",
			text: c,
			success: !1,
			effects: { beauty: -r },
			disfigurement: !0,
			bondBefore: a,
			bondAfter: n.bond,
			bondGain: n.bond - a,
			rumor: i
		}, z(e, c, "setback"), $t(e, "disfigurement"), { ok: !0 };
	}
	let n = t.items.filter((t) => e.p.inventory.includes(t)), r = n.length ? Mh(e) : null, i = r ? n.slice(0, I(e, 1, n.length)) : [], a = n.filter((e) => !i.includes(e)), o = new Set(a);
	e.p.inventory = e.p.inventory.filter((e) => !o.has(e)), e.legacy.collection = e.legacy.collection.filter((e) => !o.has(e)), a.length && (e.p.confiscatedItems = [...new Set([...e.p.confiscatedItems, ...a])], e.p.collectionRevision++);
	let s = null;
	if (o.has(e.p.appearance.robe)) {
		let t = e.p.inventory.find((t) => {
			let n = M(t);
			return n?.type === "robe" && (e.p.role !== "maid" || Vn(n) === e.p.serviceRank);
		}), n = t || `robe-${e.p.role === "maid" ? e.p.serviceRank : 0}`;
		t || (ec(e, n, "Cấp lại áo sau hỏa hoạn", !1), s = M(n).name), e.p.appearance.robe = n;
	}
	o.has(e.p.appearance.ornament) && (e.p.appearance.ornament = null);
	let c = "Nửa đêm, lửa bùng lên trong hậu cung và lan đến nơi cất y phục của nàng. " + (a.length ? `Đã cháy mất: ${a.map((e) => M(e).name).join(", ")}.` : "May thay, y phục và trang sức của nàng đều được cứu kịp.") + (s ? ` Nàng được cấp lại ${s}.` : "");
	return i.length && e.notices.push({
		kind: "inner-court",
		title: "Thuộc hạ xông vào cứu đồ",
		text: `${r.name} dũng cảm xông vào đám cháy và cứu được ${i.map((e) => M(e).name).join(", ")}.`
	}), e.result = {
		title: "Hỏa hoạn trong cung",
		text: c,
		success: !1,
		effects: {},
		burnedItems: a,
		...i.length ? {
			savedItems: i,
			theme: "inner-fire"
		} : {}
	}, z(e, c, "setback"), {
		ok: !0,
		lost: a,
		visitors: a.length ? nn(e) : []
	};
}
