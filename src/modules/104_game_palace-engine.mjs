function Mx(e, t) {
	return ss(e, t, {
		enterDowager: hu,
		assignRank: (e, t, n) => {
			e.p.rank = -1, e.p.rankTitle = null, e.p.role = "consort", MS(e, t, n);
		}
	});
}
var { rand: Nx, range: U, pick: Px, clamp: Fx, age: Ix, apply: Lx, addLog: Rx, award: zx, grant: Bx, giveChest: Vx, effective: Hx } = Gs, Ux = (e) => JSON.parse(JSON.stringify(e)), Wx = "Thân vương có vẻ không thoải mái nhưng không nói gì", W = (e, t, n, r = !0) => {
	e.result = {
		title: t,
		text: n,
		success: r,
		effects: {}
	}, Rx(e, n, r ? "success" : "setback");
};
function Gx(e, t = !1) {
	if (zl(e), hs(e), e.result?.imperial?.emperor === "prince") {
		let t = e.result, n = t.imperial;
		n.details = n.details.map((e) => e.replace("Có tin thai · Thai kỳ và những nguy cơ sinh nở diễn ra như thường lệ.", "Có tin thai.")), n.mood === "displeased" && (t.title = "Thân vương im lặng", t.success = !0, n.summary = Wx), t.text = n.summary + " " + n.details.join(" ");
	}
	e.story?.kind === "imperial" && typeof e.story.text == "string" && (e.story.text = e.story.text.replace(/ Xác suất có thai: \d+%\.$/u, "")), e.story?.kind === "guqin" && typeof e.story.text == "string" && (e.story.text = e.story.text.replace(/ Mỗi khúc dài 30 giây[\s\S]*$/u, "")), e.notices = e.notices.filter((e) => !e.text?.includes("Đạt lại thành tựu trong kiếp này")), Ue(e), xb(e), e.lake ??= null, e.wishingPool ??= null, e.imperialNight ??= null;
	let n = e.p, r = e.expansion !== 6;
	if (e.expansion = 6, e.examCadenceMonths !== 24) {
		for (let e of ["nextMaidExam", "nextConsortExam"]) Number.isInteger(n[e]) && (n[e] = Math.max(n.months, n[e] - 12));
		["maidExam", "promotion"].includes(e.story?.kind) && (e.story.text = e.story.text.replaceAll("ba năm", "hai năm").replaceAll("Ba năm", "Hai năm")), e.examCadenceMonths = 24;
	}
	e.legacy.points ??= e.legacy.deaths + Object.keys(e.legacy.achievements).length, Object.assign(n, {
		envy: n.envy ?? 0,
		pouches: n.pouches ?? [],
		children: n.children ?? [],
		pregnancy: n.pregnancy ?? null,
		palace: n.palace ?? null,
		coldPalaceUntil: n.coldPalaceUntil ?? null,
		lastImperialVisit: n.lastImperialVisit ?? null,
		retirementHandled: n.retirementHandled ?? !1,
		nextMaidExam: n.nextMaidExam ?? (Math.floor(n.months / 24) + 1) * 24,
		nextConsortExam: n.nextConsortExam ?? (Math.floor(n.months / 24) + 1) * 24
	}), r && (n.actions = 5);
	for (let t of e.npcs) t.gender ??= "female", t.met ??= !1, t.talked ??= !1;
	for (let t of ci) e.npcs.some((e) => e.id === t.id) || e.npcs.push({
		...t,
		gender: "male",
		bond: 0,
		rivalry: 0,
		alive: !0,
		met: !1,
		talked: !1,
		appearance: {
			face: 0,
			eyes: 0,
			nose: 0,
			mouth: 0,
			front: 0,
			back: 0,
			robe: "robe-0",
			ornament: null
		}
	});
	if (jc(e), br(e), ax(e), Ia(e), e.guqin ??= null, e.caro ??= null, e.story ??= null, e.mini ??= null, e.decree ??= null, e.pendingTitle ??= null, e.visit ??= null, n.role === "consort" && e.pendingTitle?.rank <= n.rank && (e.pendingTitle = null), e.world ??= {
		month: -1,
		positions: {},
		residents: {
			lotus: "npc-3",
			moon: "npc-4"
		}
	}, e.world.month !== n.months && uS(e), t && r && [
		"promotion",
		"maidexam",
		"release"
	].includes(e.event?.id)) {
		let t = e.event.id;
		e.event = null, t === "promotion" ? n.role === "consort" && n.rank < 5 ? (jS(e), n.nextConsortExam = n.months + 24) : W(e, "Đại khảo đã đổi quy chế", "Đại khảo định kỳ chỉ thăng đến Tiệp dư; phẩm vị cao hơn cần kỳ ngộ.") : t === "maidexam" ? (e.story = {
			kind: "maidExam",
			title: "Khảo hạch cung nữ",
			text: "Kỳ thi mới gồm ba vòng ghi nhớ ngự vật."
		}, n.nextMaidExam = n.months + 24) : e.story = {
			kind: "retirement",
			title: "Danh sách xuất cung",
			text: "Nàng có thể về quê, hoặc vượt khảo hạch Nữ quan để ở lại."
		};
	}
	for (let t of e.log) t.text = t.text.replace(/\p{Script=Han}+\s*·?\s*/gu, "");
	return e.result && (e.result.title = e.result.title.replace(/\p{Script=Han}+\s*·?\s*/gu, "")), fa(e), Zi(e), zr(e), ir(e), Xo(e), hd(e), Kt(e), sb(e), Ei(e), Ii(e), t && n.role === "maid" && !e.npcs.find((e) => e.id === "emperor")?.met && [
		"caro",
		"guqin",
		"imperial"
	].includes(e.story?.kind) && (e.story = null, Rx(e, "Lời triệu kiến cũ được gỡ: nàng cần gặp hoàng đế trước.", "court")), Yn(e), Xn(e), t && !e.intro && Yc(e), e.mini && !e.mini.scores && (e.mini.scores = Array(e.mini.round - 1).fill(100)), e;
}
function Kx(e) {
	let t = Gx(nc(e));
	return ha(t), ir(t, !0), uS(t), Xo(t, !0), t;
}
function qx(e) {
	if (e.p?.alive) return { error: "Cuộc đời hiện tại vẫn đang tiếp diễn." };
	e.dowager = null;
	let t = rc(e);
	return t?.error ? t : (e.sideEvents = [], e.tea = e.sisterEvent = e.adoptionChoice = null, e.fashion = e.lake = e.wishingPool = e.imperialNight = e.dateScene = null, e.expansion = 0, e.festival = e.guqin = e.caro = null, e.story = e.mini = e.decree = e.pendingTitle = e.visit = null, e.coronation = null, e.courtCeremonies = [], e.courtGrowthYear = null, e.nextNpcPhiMonth = null, e.world = null, e.dynasty = null, e.imperialSecret = null, e.favoredRoute = null, Gx(e), ha(e), ir(e, !0), uS(e), Xo(e, !0), { ok: !0 });
}
function Jx(e) {
	let t = e.p, n = [], r = Gn(e);
	return t.coldPalace?.kind === "life" ? n.push("Lãnh cung cả đời · Kiếp đã khép") : r > 0 ? n.push(`Cấm túc (còn ${r} tháng)`) : t.prison > 0 && n.push(`Cấm túc (còn ${t.prison} tháng)`), t.pregnancy && n.push(`Mang thai (tháng ${Math.min(9, t.months - t.pregnancy.since + 1)}/9)`), t.pregnancy?.anThaiProtected && n.push("An Thai Hoàn · Bảo hộ thai kỳ"), t.disfigurement && n.push("Hủy dung"), t.illness && n.push(t.illness.name), n.length ? n : ["Bình an dưới mái son"];
}
function Yx(e) {
	let t = e.p;
	return t.alive ? Gn(e) > 0 ? {
		text: "Tự luyện +1–2 điểm · Tạm hoãn đại khảo",
		action: !1
	} : e.exam?.kind === "selection" ? {
		text: "Tuyển tú · Bài họa đang chờ",
		action: !0
	} : e.exam?.kind === "promotion" ? {
		text: "Đại khảo thăng phẩm · Tiếp tục bài họa",
		action: !0
	} : e.mini ? {
		text: `Khảo hạch cung nữ · Vòng ${e.mini.round}/3`,
		action: !0
	} : e.story && [
		"maidExam",
		"promotion",
		"retirement",
		"selectionFail",
		"bribe"
	].includes(e.story.kind) ? {
		text: e.story.title,
		action: !0
	} : t.role === "candidate" ? {
		text: "Tú nữ · Vào tuyển tú",
		action: !0
	} : t.role === "maid" && t.serviceRank < 3 ? {
		text: `Khảo hạch cung nữ · Còn ${Math.max(0, t.nextMaidExam - t.months)} tháng`,
		action: !1
	} : t.role === "consort" && t.rank < 5 ? {
		text: `Đại khảo thăng phẩm · Còn ${Math.max(0, t.nextConsortExam - t.months)} tháng`,
		action: !1
	} : {
		text: t.role === "consort" ? "Từ Tiệp dư: thăng phẩm nhờ kỳ ngộ và sắc phong" : "Đã đạt bậc Tổng quản ma ma",
		action: !1
	} : null;
}
function Xx(e) {
	if (N(e)) return { error: "Chưa được dự tuyển khi đang ở lãnh cung." };
	if (e.exam?.kind === "selection") return { ok: !0 };
	let t = tS(e);
	return t ? { error: t } : e.p.role === "candidate" ? (Vc(e, "selection"), { ok: !0 }) : { error: "Nàng không thuộc diện tú nữ chờ tuyển." };
}
function Zx(e) {
	if (e.intro && e.p.alive && e.legacy.phoenixWrit === !0) {
		delete e.legacy.phoenixWrit, Object.assign(e.p, {
			role: "consort",
			rank: 9,
			rankTitle: "Hoàng hậu",
			highestRank: 9,
			phoenixDestiny: !0,
			prison: 0,
			outside: !1
		});
		for (let t of e.npcs) t.gender === "female" && t.role === "Hoàng hậu" && (t.role = "Hoàng quý phi");
		ec(e, "robe-70", "Mệnh Phượng Hoàng", !1), ec(e, "hair-70", "Mệnh Phượng Hoàng", !1), e.p.appearance.robe = "robe-70", e.p.appearance.ornament = "hair-70";
		let t = FS(e).find((e) => e.id === "phoenix") ?? FS(e)[0];
		t && (e.p.palace = t.id, e.world.residents[t.id] = "player");
	}
	let t = ic(e);
	return t && sx(e), t;
}
function Qx(e) {
	let t = sv(e);
	return t.finished && Zx(e), t;
}
function $x(e) {
	return !e.intro || !e.p.alive || e.entryStory ? { error: "Chỉ được đổi thân phận khi chưa bắt đầu kiếp mới." } : e.legacy.points < 1 ? { error: "Cần 1 điểm luân hồi để đổi thân phận." } : (e.legacy.points--, e.legacy.lives--, e.p.alive = !1, qx(e));
}
var eS = (e) => (Ia(e), !!e.fashion);
function tS(e) {
	return e.p.alive && (e.p.darkPact?.scene || e.p.darkPact?.pending?.length) ? "Hãy khép chuyện khế ước đang chờ." : B(e) ? e.p.alive ? lu(e) || e.dowager.retinue?.pending ? "Hãy khép chuyện đang chờ." : e.tea ? "Hãy hoàn thành hộp trà đang làm." : e.exam ? "Hãy hoàn thành bài đang làm." : e.wishingPool ? "Hãy khép lại lời nguyện bên hồ." : e.decree ? "Hãy nhận chiếu chỉ và chọn cung điện." : e.result || e.notices.length ? "Hãy đọc kết quả đang chờ." : e.p.innerCourt?.pending ? "Hãy chọn nhận hoặc từ bỏ nô bộc." : null : "Kiếp này đã khép lại." : (Yt(e), (Zo(e) ? "Hãy khép lại chuyện trong viện." : null) || (cr(e) ? "Hãy khép lại mật sự trong ngự uyển." : null) || (e.wishingPool ? "Hãy khép lại lời nguyện bên hồ." : e.tea ? "Hãy hoàn thành hộp trà đang làm." : e.sisterEvent ? "Hãy khép chuyện tỷ muội đang chờ." : e.adoptionChoice ? "Hãy nghe ân chỉ nhận con." : null) || (e.notices.some((e) => e.kind === "dowry") ? "Hãy nhận hồi môn phụ mẫu gửi tặng." : e.notices.some((e) => e.kind === "adoption-decree") ? "Hãy lĩnh chiếu chỉ nhận nuôi hoàng nhi." : e.dateScene ? "Hãy khép lại buổi hẹn." : e.imperialNight ? "Hãy hoàn thành buổi thị tẩm." : e.lake ? "Hãy khép buổi du hồ." : e.coronation ? "Hãy hoàn thành lễ sắc phong." : e.fashion && eS(e) ? "Hãy dự Lễ hội thời trang hoặc xin rút lui." : e.festival ? "Hãy dự tiệc đầu năm hoặc xin vắng mặt trước." : e.guqin ? "Hãy hoàn thành khúc đàn đang chờ." : e.caro ? "Hãy hoàn thành ván caro đang chờ." : null) || uc(e) || (e.story ? "Hãy giải quyết chuyện đang chờ." : e.mini ? "Hãy hoàn thành khảo hạch." : e.decree ? "Hãy nhận chiếu chỉ và chọn cung điện." : Db(e) ? "Có người đang tìm nàng." : null));
}
function nS(e) {
	return e.p.darkPact?.scene || e.p.darkPact?.pending?.length ? !0 : B(e) ? !!tS(e) : Zo(e) || cr(e) || !!e.wishingPool || !!e.tea || !!e.sisterEvent || !!e.adoptionChoice || !!e.dateScene || !!e.fashion || !!e.imperialNight || !!e.lake || !!Db(e) || !!e.coronation || !!e.festival || !!e.guqin || !!e.caro || !e.p.alive || e.intro || e.exam || e.story || e.mini || e.decree || e.result || e.event;
}
var rS = (e, t) => Gn(e) > 0 && ["medicine", ...Ke.map((e) => e.id)].includes(t);
function iS(e, t = null) {
	return !nS(e) && e.p.actions > 0 && (!e.p.prison && !Gn(e) || rS(e, t));
}
function aS(e, t = null) {
	let n = tS(e);
	return n ? { error: n } : (e.p.prison || Gn(e)) && !rS(e, t) ? { error: "Đang cấm túc, nàng chỉ có thể làm việc trong lãnh cung hoặc mời y quan." } : e.p.actions < 1 ? { error: "Đã hết 5 thể lực. Sang tháng mới để hồi đầy." } : (e.p.actions--, null);
}
function oS(e) {
	let t = e.notices.findIndex((e) => e.kind === "mortality");
	if (t >= 0) {
		e.notices.splice(t, 1);
		return;
	}
	let n = e.notices.some((e) => e.npcCoronation);
	e.notices = e.notices.filter((t) => ["adoption-decree", "dowry"].includes(t.kind) || e.p.alive && t.kind === "npc-rank-decree"), n && Li(e);
}
function sS(e, t, n) {
	let r = Zc(e, t, n);
	return r && (e.fashion = e.festival = e.guqin = e.story = e.mini = e.decree = e.pendingTitle = e.visit = null), r;
}
function cS(e, { onComplete: t } = {}) {
	return e.intro ? { error: "Hãy nhận thân phận trước; đổi thân phận ở đây dùng nút Roll lại." } : e.p.alive ? (sS(e, "forced", "Nàng tự khép lại mối duyên với cung thành, để linh hồn bắt đầu một kiếp khác."), e.p.alive || t?.(e), qx(e)) : { error: "Kiếp này đã khép lại." };
}
function lS(e, t, n = null, r = null) {
	let i = e.p, a = Ix(i), o = U(e, Math.max(45, a + 1), Math.max(88, a + 2)), s = Px(e, [
		"một thầy đồ hiền hậu",
		"một thương nhân tháo vát",
		"một người thợ mộc ít nói",
		"một y sĩ chu đáo",
		"một viên quan thanh liêm",
		"một điền chủ hào sảng",
		"một thư sinh chăm chỉ"
	]), c = !!n || Nx(e) < .86, l = c ? Math.min(o - 1, Math.max(18, a + U(e, 1, 5))) : null, u = n ? `${n.role} ${n.name}, ${n.kindness >= 65 ? "dịu dàng, luôn quan tâm gia đình" : "kiệm lời, coi trọng lời hứa"}` : c ? s : "Không kết hôn; nàng tự dựng một mái nhà cho riêng mình", d = c && !i.infertile ? U(e, 0, 5) : 0, f = Px(e, [
		"Gia đình sung túc nhờ buôn bán thuận lợi.",
		"Cuộc sống thanh đạm, bình yên qua bốn mùa.",
		"Có những năm mất mùa, cả nhà cùng nhau vượt khó.",
		"Nàng mở lớp dạy thêu, được dân làng quý mến.",
		"Nàng gây dựng một tiệm nhỏ, tuổi già đủ đầy.",
		"Một trận lụt cuốn đi của cải; nàng lại bắt đầu từ đôi bàn tay."
	]);
	i.outside = !0, i.prison = 0, r !== "selectionFail" && zx(e, "freedom");
	let p = `${t} Rời cung năm ${a} tuổi. ${c ? `Năm ${l} tuổi, nàng kết duyên cùng ${u}.` : `${u}.`} ${d ? `Có ${d} người con.` : "Không có con."} ${f} Nàng hưởng thọ ${o} tuổi.`;
	return sS(e, r || (n ? "marriage" : "free"), p), i.death.epilogue = {
		npc: n?.id || null,
		departure: a,
		marriageAge: l,
		partner: u,
		children: d,
		life: o,
		circumstance: f
	}, e.legacy.histories[0].epilogue = Ux(i.death.epilogue), e.legacy.histories[0].age = o * 12, { ended: !0 };
}
function uS(e) {
	let t = li.filter((e) => e.gate === "public").map((e) => e.id);
	e.world.month = e.p.months, e.world.positions = {};
	for (let n of e.npcs.filter((e) => e.alive && !e.innerExiled && !e.pactPet)) {
		let r = n.gender === "male" ? [
			n.home,
			n.home,
			...t
		] : n.roleClass === "consort" ? [
			"lotus",
			"moon",
			"garden",
			"pavilion"
		] : t;
		e.world.positions[n.id] = Px(e, r);
	}
	e.visit = null;
}
function dS(e, t) {
	if (N(e) || e.p.prison) return !1;
	let n = li.find((e) => e.id === t);
	return n ? n.gate === "public" ? !0 : n.gate === "emperor" ? e.p.role === "consort" && e.p.rank >= 6 : e.p.role === "consort" || e.p.role === "maid" && e.p.serviceRank >= 2 : !1;
}
function fS(e, t, n = 0) {
	let r = e.npcs.find((e) => e.id === t && e.alive);
	return r ? (r.met || (r.met = !0, r.bond = Fx(n + (r.petBondGift || 0), -100, 100), Rx(e, `Lần đầu gặp ${r.role} ${r.name}.`, "encounter")), r) : null;
}
function pS(e, t) {
	if (!dS(e, t)) return { error: "Chức vị hiện tại chưa được phép vào nơi này." };
	let n = aS(e);
	if (n) return n;
	let r = e.npcs.filter((n) => n.alive && e.world.positions[n.id] === t);
	for (let t of r) fS(e, t.id);
	return e.visit = {
		id: t,
		npcs: r.map((e) => e.id)
	}, Rx(e, `Thăm ${li.find((e) => e.id === t).name}${r.length ? " · gặp " + r.map((e) => e.name).join(", ") : " · sân viện vắng người"}.`, "visit"), { ok: !0 };
}
function mS(e) {
	let t = aS(e);
	if (t) return t;
	let n = Nx(e), r = e.npcs.filter((t) => t.alive && dS(e, e.world.positions[t.id]));
	if (n < .52 && r.length) {
		let t = Px(e, r);
		fS(e, t.id), e.visit = {
			id: e.world.positions[t.id],
			npcs: [t.id]
		}, W(e, "Một cuộc gặp bên hiên", `Trong lúc du ngoạn, nàng gặp ${t.role} ${t.name}. Có thể ghé trò chuyện sau khi đọc xong tin này.`);
	} else if (n < .55) Vx(e, "silk", "Nhặt được trong chuyến du ngoạn"), W(e, "Rương gấm bên gốc cây", "Người quản sự xác nhận rương vô chủ và cho nàng giữ lại.");
	else if (n < .72) {
		let t = U(e, 3, 8);
		Lx(e, {
			health: -t,
			reputation: -2
		}), e.p.envy = Fx(e.p.envy + 2), W(e, "Vấp ở bậc đá", `Nàng trượt chân, mất ${t} sức khỏe và 2 uy danh.`, !1);
	} else if (n < .87) {
		let t = U(e, 4, 14);
		e.p.silver += t, e.notices.push({
			title: "Nhặt được bạc",
			text: `${t} bạc đã vào túi đồ.`
		}), W(e, "Bạc lẻ trên đường", `Nàng nhặt được ${t} bạc.`);
	} else Lx(e, {
		health: 3,
		art: 1
	}), W(e, "Gió mát trong vườn", "Một buổi dạo bước yên bình. Sức khỏe +3, tài nghệ +1.");
	return e.p.health <= 0 && sS(e, "accident", "Nàng không qua khỏi tai nạn trong chuyến du ngoạn."), { ok: !0 };
}
function hS(e, t, n, r) {
	let i = e.npcs.find((e) => e.id === t && e.pactPet);
	if (i) {
		let t = tS(e);
		return t ? { error: t } : gp(e, i, n, r);
	}
	if (B(e)) return n === "chat" ? Nu(e, t) : { error: "Hãy chọn nô bộc chuẩn bị lễ vật trong Ban tặng." };
	let a = e.npcs.find((e) => e.id === t && e.alive && e.met);
	if (!a) return { error: "Nàng chưa gặp người này." };
	if (!a.talked && !e.visit?.npcs?.includes(t)) return { error: "Hãy gặp và trò chuyện làm quen tại Hoàng cung trước." };
	if (![
		"chat",
		"gift",
		"help"
	].includes(n)) return { error: "Tương tác không hợp lệ." };
	let o = t + ":" + n;
	if (e.p.visited.includes(o)) return { error: "Tháng này đã thực hiện tương tác này." };
	let s;
	if (n === "gift") {
		if (!a.talked) return { error: "Hãy trò chuyện làm quen trước." };
		if (s = (a.gender === "female" ? e.p.teaBoxes : e.p.pouches).find((e) => e.id === r), !s) return { error: a.gender === "female" ? "NPC nữ nhận hộp trà tự ủ. Hãy chọn hộp trà trong Thủ công." : "Hãy chọn một túi hương trong Thủ công." };
	}
	let c = aS(e);
	if (c) return c;
	e.p.visited.push(o);
	let l = a.gender === "female" && Lt(e, a).formal;
	if (s && a.gender === "female" && Nx(e) < .5) {
		let t = zt(e, a, l ? "Xin {you} thứ lỗi, hôm nay lòng {self} không yên, đành xin phép gửi lại hộp trà này" : "Hôm nay {self} không có tâm tình, thứ này {you} mang về đi");
		return W(e, "Khước từ hộp trà", `${a.name}: “${t}”. Hộp trà được trả lại, thiện cảm không đổi.`, !1), Object.assign(e.result, {
			npc: a.id,
			dialogue: t,
			bondBefore: a.bond,
			bondAfter: a.bond,
			bondGain: 0,
			giftRefused: !0
		}), {
			change: 0,
			reaction: "refused",
			returned: !0
		};
	}
	if (s && a.gender === "female" && a.roleClass === "consort" && a.courtRank - (e.p.role === "consort" ? e.p.rank : -1) >= 2 && Nx(e) < .5) return e.p.teaBoxes = e.p.teaBoxes.filter((e) => e.id !== s.id), W(e, "Hộp trà được ban cho hạ nhân", `${a.role} ${a.name} nhận hộp trà nhưng không dùng, sai người ban cho hạ nhân. Thiện cảm không đổi.`, !1), Object.assign(e.result, {
		npc: a.id,
		dialogue: "Hộp trà này cứ mang xuống ban cho hạ nhân dùng đi.",
		bondBefore: a.bond,
		bondAfter: a.bond,
		bondGain: 0,
		giftDelegated: !0,
		gift: {
			name: s.name,
			quality: s.quality
		}
	}), {
		change: 0,
		reaction: "delegated",
		returned: !1
	};
	let u = n === "gift" ? _S(a, s.quality) : n === "help" ? 5 : 3 + Math.floor(Hx(e, "speech") / 25), d = a.bond;
	a.bond = Fx(a.bond + u, -100, 100);
	let f = a.bond - d;
	n === "chat" && (a.talked = !0, Lx(e, { speech: 1 })), n === "help" && (Lx(e, {
		kindness: 1,
		health: -2
	}), e.p.counters.charity++), s && (a.gender === "female" ? e.p.teaBoxes = e.p.teaBoxes.filter((e) => e.id !== s.id) : e.p.pouches = e.p.pouches.filter((e) => e.id !== s.id)), a.id === "emperor" && Lx(e, { favor: Math.max(1, Math.floor(f / 2)) });
	let p = s ? gS(a, s.quality) : "chat", m = {
		love: [
			"Túi thêu này thật hợp ý ta! Từng đường kim đều có tâm. Cảm ơn nàng, ta sẽ luôn giữ bên mình.",
			"Thật tinh xảo! Ta rất thích món quà này. Nàng còn nhớ cả sở thích của ta, thật khiến ta vui lòng.",
			"Đây là món quà ta quý nhất hôm nay. Cảm ơn nàng, ta nhất định sẽ trân trọng."
		],
		like: [
			"Túi thêu rất vừa ý ta. Cảm ơn nàng đã dành công sức chuẩn bị.",
			"Màu sắc và đường thêu đều đẹp. Cảm ơn nàng, ta sẽ dùng chiếc túi này.",
			"Một món quà chu đáo. Ta thích lắm, cảm ơn nàng."
		],
		polite: [
			"Ta xin nhận tâm ý của nàng. Nhưng lần sau nàng không cần tặng nữa, đừng hao công vì ta.",
			"Nàng có lòng rồi. Chỉ là món này chưa hợp ý ta lắm, lần sau không cần tặng đâu.",
			"Cảm ơn tâm ý của nàng. Những món như thế này nàng cứ giữ dùng, sau không cần mang tặng ta nữa."
		]
	}, h = a.gender === "male" ? [
		a.quote,
		"Hôm nay gặp nàng ở đây cũng là một chuyện vui. Gần đây nàng sống trong cung có tốt không?",
		"Chuyện trong cung nhiều điều khó đoán. Có thời gian, chúng ta lại cùng nói chuyện."
	] : [
		"Hôm nay được trò chuyện cùng {you}, lòng {self} cũng nhẹ nhõm hơn.",
		"Trong cung nhiều chuyện, tìm được người chịu lắng nghe thật đáng quý.",
		"{Self} nghe hoa trong vườn vừa nở. Mong những ngày tới của {together} đều bình an."
	], g = l ? [
		"{Self} xin nhận hộp trà này. Đa tạ tâm ý của {you}.",
		"Hương trà thanh nhã thật. Đa tạ {you} đã ban trà cho {self}.",
		"Đa tạ {you} đã tự tay sao trà, ủ hương. {Self} nhất định sẽ trân trọng."
	] : [
		"{Self} nhận hộp trà này. Cảm ơn tâm ý của {you}.",
		"Hương trà thanh nhã thật. Hôm nào {together} cùng ngồi uống một chén nhé.",
		"Tự tay sao trà, ủ hương, hẳn đã tốn nhiều công sức. {Self} sẽ trân trọng."
	], _ = s ? a.gender === "female" ? g[s.quality === 3 ? 2 : +(s.quality === 2)] : Px(e, m[p]) : Px(e, h.filter(Boolean)), v = a.gender === "female" ? zt(e, a, _) : _;
	return W(e, s ? "Tặng quà" : "Trò chuyện", `${a.name}: ${v} Thiện cảm +${f}.`), Object.assign(e.result, {
		npc: a.id,
		dialogue: v,
		bondBefore: d,
		bondAfter: a.bond,
		bondGain: f,
		reaction: p,
		gift: s ? {
			name: s.name,
			quality: s.quality
		} : null
	}), Xc(e), {
		change: f,
		reaction: p
	};
}
function gS(e, t) {
	let n = Fx(t, 0, 3), r = e.kindness >= 70 ? [
		5,
		9,
		15,
		23
	][n] : e.kindness < 35 ? [
		1,
		2,
		8,
		18
	][n] : [
		2,
		6,
		12,
		20
	][n];
	return r >= 14 ? "love" : r >= 5 ? "like" : "polite";
}
function _S(e, t) {
	return [
		1,
		2,
		8,
		18
	][Fx(t, 0, 3)];
}
var vS = [
	...yt.map(([e]) => e),
	"health",
	"merit",
	"reputation",
	"favor"
], yS = (e) => yt.find(([t]) => t === e)?.[1] || {
	health: "Sức khỏe",
	merit: "Công trạng",
	reputation: "Uy danh",
	favor: "Ân điển"
}[e];
function bS(e, t, n, r = !1) {
	let i = Px(e, vS.filter((e) => e !== t)), a = {
		[t]: U(e, 1, r ? 2 : 5),
		[i]: U(e, r ? -1 : -3, r ? 1 : 3)
	}, o = Object.fromEntries(Object.keys(a).map((t) => [t, e.p.stats[t] ?? e.p[t]]));
	Lx(e, a);
	let s = Object.fromEntries(Object.keys(a).map((t) => [t, (e.p.stats[t] ?? e.p[t]) - o[t]])), c = Object.entries(s).map(([e, t]) => `${yS(e)} ${t >= 0 ? "+" : ""}${t}${t === a[e] ? "" : " (giới hạn)"}`).join(" · ");
	return e.p.activityFeedback = {
		title: n,
		text: c,
		effects: s,
		rolled: a,
		primary: t,
		secondary: i
	}, Rx(e, `${n}: ${c}.`, "activity"), Xc(e), e.p.health <= 0 && sS(e, "exhaustion", "Sức lực cạn kiệt sau một ngày trong cung."), {
		ok: !0,
		...e.p.activityFeedback
	};
}
function xS(e, t) {
	let n = (N(e) ? Ke : pi).find((e) => e.id === t);
	return n ? aS(e, t) || bS(e, n.primary, n.name, N(e)) : { error: "Hoạt động không hợp lệ." };
}
function SS(e) {
	return aS(e) || cb(e);
}
function CS(e) {
	return aS(e) || (Vc(e, "embroidery"), { ok: !0 });
}
function wS(e) {
	if (B(e)) {
		let t = tS(e);
		return t ? { error: t } : Tu(e);
	}
	let t = tS(e);
	return t ? { error: t } : e.p.health >= 100 && !e.p.illness ? { error: "Sức khỏe đang rất tốt." } : e.p.silver < 15 ? { error: "Cần 15 bạc để mời y quan." } : aS(e, "medicine") || (e.p.silver -= 15, e.p.illness && (e.p.illness = null, e.p.counters.recoveries++), bS(e, "health", "Mời y quan · −15 bạc"));
}
function TS(e, t = !1) {
	return N(e) ? { error: "Khảo hạch tạm hoãn trong thời gian ở lãnh cung." } : e.mini || e.exam || !e.p.alive ? { error: "Đã có bài thi đang diễn ra." } : (e.story = null, e.mini = {
		kind: "memory",
		scores: [],
		retirement: t,
		round: 1,
		deck: [],
		matched: [],
		flipped: [],
		mistakes: 0,
		limit: 4,
		status: "playing"
	}, ES(e), { ok: !0 });
}
function ES(e) {
	let t = e.mini, n = 3 + t.round;
	t.deck = Array.from({ length: n * 2 }, (e, t) => t % n);
	for (let n = t.deck.length - 1; n > 0; n--) {
		let r = U(e, 0, n);
		[t.deck[n], t.deck[r]] = [t.deck[r], t.deck[n]];
	}
	t.matched = [], t.flipped = [], t.mistakes = 0, t.limit = 3 + t.round, t.status = "playing";
}
function DS(e, t) {
	let n = e.mini;
	if (!n || n.status !== "playing" || !Number.isInteger(t) || t < 0 || t >= n.deck.length || n.flipped.length >= 2 || n.flipped.includes(t) || n.matched.includes(t)) return { error: "Không thể lật thẻ này." };
	if (n.flipped.push(t), n.flipped.length === 2) {
		let [e, t] = n.flipped;
		n.deck[e] === n.deck[t] ? (n.matched.push(e, t), n.flipped = [], n.matched.length === n.deck.length && (n.status = "won")) : (n.mistakes++, n.mistakes >= n.limit && (n.status = "lost"));
	}
	return { ok: !0 };
}
function OS(e) {
	return Math.round(100 * (e.matched.length / 2) / (e.deck.length / 2 + e.mistakes * .5));
}
function kS(e) {
	let t = e.mini;
	if (!t) return { error: "Không có bài khảo hạch." };
	if (t.status === "playing") return t.flipped.length === 2 && (t.flipped = []), { ok: !0 };
	if (t.scores.push(OS(t)), t.round < 3) return t.round++, ES(e), { round: t.round };
	let n = Math.round(t.scores.reduce((e, t) => e + t, 0) / 3), r = t.retirement, i = R(e.p), a = n > 50;
	if (e.p.lastMaidExam = {
		score: n,
		scores: [...t.scores],
		passed: a,
		month: e.p.months
	}, e.mini = null, !a) return r ? (lS(e, `Khảo hạch Nữ quan đạt ${n}/100, chưa vượt 50 điểm; nàng được đưa về quê.`), {
		failed: !0,
		score: n
	}) : (W(e, "Khảo hạch chưa đạt", `${n}/100 điểm. Cần trên 50 điểm để đậu. Nàng giữ chức ${i}, hẹn kỳ khảo hạch sau hai năm.`, !1), {
		failed: !0,
		score: n
	});
	let o = r ? Math.max(2, e.p.serviceRank) : Math.min(3, e.p.serviceRank + 1);
	for (; e.p.serviceRank < o;) zc(e, !0);
	return e.p.retirementHandled = r || e.p.retirementHandled, W(e, "Khảo hạch đỗ đạt", `${n}/100 điểm · ${i} → ${R(e.p)}. Đã bổ nhiệm và ban lễ phục theo chức mới.`), {
		passed: !0,
		score: n,
		rank: e.p.serviceRank
	};
}
function AS(e, t) {
	return t.every((t) => (e.p.stats[t.key] === void 0 ? e.p[t.key] : Hx(e, t.key)) >= t.value);
}
function jS(e) {
	let t = e.p.rank + 1, n = [...di];
	for (let t = n.length - 1; t > 0; t--) {
		let r = U(e, 0, t);
		[n[t], n[r]] = [n[r], n[t]];
	}
	let r = n.slice(0, 3).map(([n, r]) => ({
		key: n,
		name: r,
		value: Fx(40 + t * 8 + U(e, -4, 4), 0, 94)
	}));
	e.story = {
		kind: "promotion",
		title: "Đại khảo nội đình",
		text: `Kỳ xét phẩm hai năm đã mở. Muốn lên ${St[t].name}, nàng phải đủ ba chỉ số rồi vượt bài họa.`,
		req: r,
		target: t,
		threshold: 52 + t * 6,
		roll: Nx(e)
	};
}
function MS(e, t, n, { preserveExamSchedule: r = !1 } = {}) {
	t = Math.min(8, t);
	let i = e.p;
	if (ps(i), !i.alive || i.role === "consort" && t <= i.rank) return !1;
	let a = Ux(i.appearance), o = i.role === "maid";
	i.role = "consort", i.rank = t, i.rankTitle = Tc(e, i.rank), i.highestRank = Math.max(i.highestRank, i.rank), i.lastPromotion = i.months, e.pendingTitle?.rank <= i.rank && (e.pendingTitle = null), r || (i.nextConsortExam = i.months + 24), i.counters.promotions++;
	let s = kc(e, n);
	return Rc(e, n), e.coronation && (e.coronation.look = a), Ac(e, n), N(e) && (Xn(e), i.coldPalace.restore.robe = s.id, e.coronation &&= (i.coldPalace.coronation = e.coronation, null), Kn(e)), zx(e, "promotion"), o && zx(e, "maidToConsort"), Xc(e), !0;
}
function NS(e, t, n) {
	return ps(e.p), !Number.isInteger(t) || t > 8 || t <= Math.max(e.p.rank, e.pendingTitle?.rank ?? -1) ? !1 : (e.pendingTitle = {
		rank: t,
		reason: n,
		month: e.p.months + 1
	}, !0);
}
function PS(e, t) {
	ps(e.p);
	let n = e.p;
	if (!n.alive || n.health <= 0 || n.outside || n.role !== "consort" || t.consortChild || t.royal === !1 || t.deposedRoyal) return;
	let r = R(n), i = `Sinh ${t.gender.toLowerCase()} ${t.name}`, a;
	if (n.rank >= 8 && (a = n.rank === 9 ? "Nàng đã ở ngôi Hoàng hậu, tiếp tục giữ ngôi trung cung sau khi sinh con." : `Hoàng đế ban một rương ngọc mừng hoàng tự. Nàng giữ nguyên phẩm vị ${R(n)}.`, n.rank < 9 && Vx(e, "jade", i)), n.rank < 8) {
		if (MS(e, n.rank + 1, i, { preserveExamSchedule: !0 }), e.pendingTitle && e.pendingTitle.rank <= n.rank && (e.pendingTitle = null), n.rank >= 6) {
			let t = {
				title: n.rankTitle,
				reason: i,
				month: n.months
			};
			N(e) ? n.coldPalace.decree = t : e.decree = t;
		}
		a = `Mừng ${t.gender.toLowerCase()} ${t.name} chào đời, hoàng đế ban thưởng nàng tăng một bậc: ${r} → ${R(n)}. Đã nhận lễ phục và trang sức theo phẩm vị mới.`;
	}
	let o = e.notices.findIndex((e) => e.kind === "family" && e.child === t.id);
	e.notices.splice(o < 0 ? e.notices.length : o + 1, 0, {
		kind: "family",
		title: "Ân thưởng sau sinh",
		text: a
	}), Rx(e, a, "family");
}
function FS(e) {
	return li.filter((t) => t.residence && (!e.world.residents[t.id] || e.world.residents[t.id] === "player"));
}
function IS(e, t) {
	return N(e) ? { error: "Chiếu chỉ được lưu đến khi ra khỏi lãnh cung." } : e.decree ? FS(e).some((e) => e.id === t) ? (e.p.palace && delete e.world.residents[e.p.palace], e.p.palace = t, e.world.residents[t] = "player", e.decree = null, _h(e), W(e, "Nhập chủ cung điện", `${e.p.rankTitle} được ban ${li.find((e) => e.id === t).name}.`), { ok: !0 }) : { error: "Cung điện này đã có chủ." } : { error: "Không có chiếu chỉ." };
}
function LS(e, t, n = null) {
	let r = e.exam;
	if (!r || !e.p.alive) return { error: "Không có bài đang chờ." };
	if (!Number.isFinite(t) || t < 0 || t > 100) return { error: "Điểm không hợp lệ." };
	if (r.kind === "selection" && e.p.role === "consort") return Hc(e, t);
	let i = e.p, a = Us(t, Hx(e, "art"), Hx(e, "intelligence")), { total: o } = a;
	if (n && (a.metrics = n), i.lastPainting = {
		...a,
		subject: r.subject,
		kind: r.kind
	}, r.kind === "embroidery") {
		let t = o >= 88 ? 3 : o >= 65 ? 2 : +(o >= 35), n = {
			id: `pouch-${e.legacy.lives}-${i.months}-${U(e, 0, 1e9)}`,
			name: "Túi thêu · " + Ls[r.subject].name,
			subject: r.subject,
			quality: t,
			score: o
		};
		return i.pouches.push(n), e.exam = null, e.notices.push({
			title: "Nhận túi thêu",
			text: `${n.name} · ${ui[t]} · ${o} điểm`,
			pouch: n.id
		}), W(e, "Đường kim gửi ý", `Túi thêu được chấm ${o}/100 · ${ui[t]}. Đã cất vào túi đồ để đem tặng người quen. Thêu túi không tăng chỉ số nhân vật.`), e.result.effects = {}, e.result.painting = a, {
			total: o,
			quality: t,
			effects: {}
		};
	}
	if (r.kind === "promotion") {
		if (e.exam = null, i.counters.paintings++, i.counters.bestArt = Math.max(i.counters.bestArt, Math.round(t)), o >= r.threshold) {
			let t = MS(e, Math.min(5, r.target), "Vượt kỳ đại khảo");
			W(e, "Đại khảo đạt yêu cầu", `${o}/${r.threshold} điểm yêu cầu. ${t ? "Nàng được phong" : "Nàng tiếp tục giữ ngôi"} ${R(i)}.`);
		} else e.story = {
			kind: "bribe",
			title: "Bài họa chưa đạt",
			text: `Đạt ${o} điểm; cần ${r.threshold}. Một quan coi thi ngỏ ý nhận bạc. Thất bại sẽ bị đày vào lãnh cung và khép lại kiếp này.`,
			target: r.target,
			cost: 80 + r.target * 45,
			roll: Nx(e),
			odds: Fx(30 + Hx(e, "luck") * .25 + Hx(e, "speech") * .15, 10, 80)
		};
		return e.result && (e.result.painting = a), e.story && (e.story.painting = a), Xc(e), {
			total: o,
			passed: o >= r.threshold
		};
	}
	if (r.kind === "selection" && o < 50) return e.exam = null, i.counters.paintings++, i.counters.bestArt = Math.max(i.counters.bestArt, Math.round(t)), e.story = {
		kind: "selectionFail",
		title: "Tuyển tú không đạt",
		text: `Bài họa được ${o}/100, thấp hơn mức 50 điểm. Nàng có thể nhận việc cung nữ, hoặc rời cung và sống phần đời còn lại ở quê nhà. Kết thúc do trượt tuyển tú không nhận điểm luân hồi.`
	}, e.story.painting = a, Xc(e), {
		total: o,
		passed: !1
	};
	let s = Hc(e, t);
	return e.result && (e.result.painting = a), r.kind === "selection" && (i.nextConsortExam = i.months + 24), s;
}
var RS = (e) => e ? `${e.role} ${e.name} hẹn đưa nàng rời cung.` : "Người ấy hẹn đưa nàng rời cung.";
function zS(e, t, n) {
	return t?.pactPet ? !1 : !B(e) && e.p.alive && Ix(e.p) >= 18 && !e.p.outside && !e.p.prison && !Gn(e) && !!t && t.gender === "male" && t.id !== "emperor" && t.alive && t.met && t.talked && t.bond > 50 && (n === "proposal" ? e.p.role === "maid" : n === "elope" && ["candidate", "consort"].includes(e.p.role));
}
function BS(e) {
	return (.22 + Fx(e.p.envy) * .001) * .3;
}
function VS(e) {
	ps(e.p);
	let t = e.p;
	if (t.rank >= 8) return;
	t.rank < 7 && MS(e, 7, "Mẫu thân của Thái tử"), t.role = "consort", t.rank = 7, t.rankTitle = "Quý Phi", e.coronation && (e.coronation.title = "Quý Phi"), t.highestRank = Math.max(7, t.highestRank), e.pendingTitle?.rank <= 7 && (e.pendingTitle = null), e.decree && e.decree.title !== "Hoàng hậu" && (e.decree.title = "Quý Phi");
	let n = e.notices.findLast((e) => e.kind === "rank-decree");
	n && n.reason === "Mẫu thân của Thái tử" && (n.rankTitle = "Quý Phi", n.text = `Phụng chỉ, tôn ${t.name} làm Quý Phi, mẫu thân của Thái tử.`);
}
function HS(e, t = .25, n = "emperor") {
	return B(e) || !e.p.alive || e.p.infertile || Ix(e.p) < 18 || n === "emperor" && er(e) ? 0 : Fx(t + Hx(e, "luck") * .003 + (he(e)?.perks.fertility || 0), 0, 1) * Ee(e.p);
}
function US(e) {
	let t = e.p, n = e.npcs.find((e) => e.id === "emperor");
	return !B(e) && t.alive && !e.intro && !t.outside && Ix(t) >= 17 && !t.prison && !N(e) && [
		"candidate",
		"maid",
		"consort"
	].includes(t.role) && !!n?.alive && (t.role !== "maid" || n.met);
}
function WS(e) {
	let t = e.p, n = e.npcs.find((e) => e.id === "emperor"), r = Math.max(t.cooldowns.caro ?? -99, t.cooldowns.guqin ?? -99, t.cooldowns.lake ?? -99);
	return !US(e) || t.months - r < 4 ? 0 : Fx(.1 + Math.max(0, n.bond) * .001 + Hx(e, "intelligence") * 4e-4, .1, .24);
}
function GS(e, t) {
	let n = WS(e), r = n / (Oo(e) ? 3 : 2);
	return t < r ? "caro" : t < r * 2 ? "guqin" : t < n ? "lake" : null;
}
function KS(e) {
	if (e.story?.kind !== "guqin" || !US(e) || e.fashion && e.fashion.phase !== "invite" || e.festival || e.caro || e.guqin) return { error: "Chưa có lời mời đánh đàn hợp lệ." };
	let t = fS(e, "emperor");
	t.talked = !0, e.story = e.event = e.result = null;
	let n = U(e, 1, 4294967295);
	return n === e.p.lastGuqinSeed && (n = n + 1 >>> 0), e.p.lastGuqinSeed = n, e.guqin = zg(n, t.id, e.p.months), e.p.cooldowns.guqin = e.p.months, Rx(e, `Nhận lời đàn cổ cầm cho hoàng đế ${t.name}.`, "guqin"), { ok: !0 };
}
function qS(e, t = null) {
	let n = e.guqin;
	if (!n || n.status !== "ended" || !e.p.alive) return { error: "Khúc đàn chưa kết thúc." };
	if (n.outcome) return {
		ok: !0,
		...n.outcome
	};
	let r = e.npcs.find((e) => e.id === n.emperor && e.alive);
	if (!r) return { error: "Hoàng đế không còn ở đây." };
	t && (n.marks = [...t.marks]);
	let i = Bg(n), a = Vg(i), o = a === 1 ? U(e, 1, 10) : 0, s, c = null;
	return a === 1 ? (r.bond = Fx(r.bond - o, -100, 100), s = `Tiếng đàn rối loạn khiến trẫm không vui. Nàng lui về đi. Thiện cảm hoàng đế −${o}.`) : a === 2 ? s = "Hôm nay nàng có lẽ đã mệt. Hãy về luyện đàn thêm, hôm khác lại đến." : a === 3 ? s = "Tiếng đàn cũng tạm được, nhưng sao không hay như lần trước?" : (t?.chest ? (c = { ...t.chest }, e.p.chests.some((e) => e.id === c.id) || (e.p.chests.push(c), e.notices.push({
		title: "Nhận rương báu",
		text: c.reason,
		chest: c.tier
	}))) : c = Vx(e, a === 5 ? "jade" : "silk", `Đàn cổ cầm đạt ${a} sao`), s = a === 5 ? "Tuyệt diệu! Từng tiếng đàn như suối ngọc, khiến trẫm chẳng muốn khúc nhạc dừng. Ban nàng một rương ngọc!" : "Hay lắm! Tiếng đàn thanh nhã khiến trẫm thư thái. Ban nàng một rương gấm."), n.outcome = {
		score: i,
		stars: a,
		loss: o,
		text: s,
		chest: c?.id ?? null
	}, Rx(e, `Đàn cổ cầm: ${i}/100 · ${a} sao. ${s}`, "guqin"), {
		ok: !0,
		...n.outcome
	};
}
function JS(e) {
	return e.guqin?.outcome ? (e.guqin = null, { ok: !0 }) : { error: "Hãy đàn hết khúc nhạc trước." };
}
function YS(e) {
	if (e.story?.kind !== "caro" || !US(e) || e.fashion && e.fashion.phase !== "invite" || e.festival || e.caro || e.guqin) return { error: "Chưa có lời mời chơi caro hợp lệ." };
	let t = fS(e, "emperor");
	return t.talked = !0, e.story = e.event = e.result = null, e.caro = wx(t.id, e.p.months), e.p.cooldowns.caro = e.p.months, Rx(e, `Nhận lời chơi caro với hoàng đế ${t.name}.`, "caro"), { ok: !0 };
}
function XS(e, t) {
	if (!e.p.alive || !e.caro || Ix(e.p) < 17 || e.p.prison || N(e)) return { error: "Không có ván caro đang chơi." };
	let n = Tx(e.caro, t, () => Nx(e));
	if (n.error) return n;
	if (e.caro.status === "won" && !e.caro.rewarded) {
		let t = Vx(e, "silk", "Thắng hoàng đế trong ván caro");
		e.caro.rewarded = !0, e.caro.chest = t.id, Rx(e, "Thắng ván caro với hoàng đế, nhận một rương gấm ban thưởng.", "caro");
	} else ["lost", "draw"].includes(e.caro.status) && Rx(e, e.caro.status === "draw" ? "Ván caro với hoàng đế kết thúc hòa." : "Hoàng đế thắng ván caro. Hẹn nàng ở lần triệu kiến sau.", "caro");
	return n;
}
function ZS(e) {
	return e.caro ? (e.caro.status === "playing" && Rx(e, "Nàng xin khép ván caro trước khi phân thắng bại.", "caro"), e.caro = null, { ok: !0 }) : { error: "Không có ván caro." };
}
function QS(e) {
	let t = e.notices.findIndex((e) => e.kind === "rank-decree");
	return t < 0 ? { error: "Không có chiếu chỉ đang chờ." } : (e.notices.splice(t, 1), { ok: !0 });
}
function $S(e) {
	return e.p.alive ? (e.p.pet = null, e.p.fantasyPets && (e.p.fantasyPets.pending = []), { ok: !0 }) : { error: "Kiếp này đã khép." };
}
function eC(e) {
	if (B(e)) return 0;
	let t = e.p, n = e.npcs.find((e) => e.id === "emperor");
	return je(e) || rr(e) || !t.alive || t.outside || Ix(t) < 18 || t.prison || Gn(e) || t.pregnancy && !ae(e) || !n?.alive || !(t.role === "consort" || t.role === "maid" && n.met && n.talked) || t.months - (t.cooldowns.imperial ?? -99) < 3 ? 0 : Fx((t.role === "consort" ? .15 : .035) + n.bond * .0025 + Hx(e, "luck") * 55e-5, .01, .5);
}
function tC(e, t = !1, n = !1) {
	if (B(e)) return "Thái hậu không tham gia thị tẩm.";
	let r = e.p, i = e.npcs.find((e) => e.id === "emperor");
	return je(e) || rr(e) || !r.alive || e.intro || r.outside || Ix(r) < 18 || !i?.alive || !i.met || !i.talked || r.pregnancy || r.prison || Gn(e) || ![
		"maid",
		"consort",
		...t || n || e.imperialNight?.source === "favored-first" ? ["candidate"] : []
	].includes(r.role) ? "Chưa đủ điều kiện cho cuộc triệu kiến riêng." : !n && r.lastImperialVisit === r.months ? "Kết quả lần thị tẩm này đã được ghi nhận." : null;
}
function nC(e, { lakeReward: t = !1, fashionReward: n = !1 } = {}) {
	if (Me(e) && (e.imperialNight?.phase !== "scene" || typeof e.imperialNight.preventPregnancy != "boolean")) return { error: "Hãy chọn có dùng Tỵ tử thang trước khi thị tẩm." };
	if (e.fashion && e.fashion.phase !== "invite" && !n) return { error: "Hãy hoàn thành Lễ hội thời trang trước." };
	if (n && (e.fashion?.phase !== "night" || eo(e)?.id !== "player" || e.imperialNight?.source !== "fashion" || e.imperialNight.phase !== "scene" || !ro(e))) return { error: "Chưa có lời mời hoa khôi." };
	if (t && (!Lo(e) || !Ao(e))) return { error: "Chưa đủ điều kiện nhận phần thưởng này." };
	let r = tC(e, t, n);
	if (r) return { error: r };
	let i = fo(e);
	if (i) return Rx(e, so, "setback"), i;
	let a = e.p, o = e.npcs.find((e) => e.id === "emperor"), s = e.notices.length, c = e.imperialNight?.source === "favored-first" && e.favoredRoute?.phase === "first", l = a.role === "consort" ? a.rank : -1, u = e.imperialNight?.preventPregnancy === !0;
	n && (e.fashion = e.imperialNight = null), a.lastImperialVisit = a.months, a.cooldowns.imperial = a.months, !c && (a.role === "maid" || (t || n) && a.role === "candidate") && MS(e, 0, "Được hoàng đế sắc phong"), a.envy = Fx(a.envy + Ne(e));
	let d = Nx(e), f = Ae(e) && a.disfigurement ? "normal" : c || t || n ? "pleased" : Ae(e) ? d < Jd.normal / (Jd.normal + Jd.pleased) ? "normal" : "pleased" : d < Jd.normal ? "normal" : d < Jd.normal + Jd.pleased ? "pleased" : "displeased", p = !u && Nx(e) < HS(e, t ? .2 : .25), m = o.bond;
	p && (a.pregnancy = {
		since: a.months,
		due: a.months + 9,
		father: o.name
	});
	let h = f === "pleased" ? U(e, 1, 10) : f === "displeased" ? -U(e, 1, 20) : 0;
	o.bond = Fx(o.bond + h, -100, 100);
	let g = o.bond - m, _ = null, v = null, y = null, b = null;
	if (f === "pleased") (c || Nx(e) < .5) && (_ = Vx(e, "silk", "Hoàng đế hài lòng sau lần thị tẩm")), c && MS(e, l + 1, "Đêm đầu được hoàng đế đặc biệt sủng ái") && (v = a.rank), !c && Nx(e) < .33 && a.rank < 8 && NS(e, a.rank + 1, "Hoàng đế hài lòng, đặc cách thăng một phẩm") && (v = a.rank + 1);
	else if (f === "displeased" && !fs(e) && Nx(e) < .3 && (b = qn(e, "Hoàng đế không hài lòng, ban chiếu phạt."), y = b.confinedUntil, b.ended)) return {
		pregnant: !1,
		mood: f,
		bondGain: g,
		chest: null,
		promotedTo: null,
		confinedUntil: null,
		sentence: b.kind,
		ended: !0
	};
	let x = a.favor;
	Lx(e, { favor: f === "pleased" ? 8 : f === "displeased" ? -5 : 0 });
	let S = [];
	if (_ && S.push("Được ban một rương gấm · Đã cất vào túi đồ."), v !== null && S.push(`Được thăng một cấp lên ${St[v].name} · ${c ? "Đã được sắc phong ngay" : "Chiếu chỉ đến vào tháng sau"}.`), (b?.protected || b?.rescued) && S.push(b.text), y && S.push(`Bị đưa vào lãnh cung ${b.months} tháng. ${p ? "Thai kỳ vẫn tiếp tục; sinh hoàng tử hoặc công chúa bình an sẽ được tha, không phong thưởng." : "Hết hạn hoặc được triệu hồi sẽ phục chức."}`), p) {
		a.pregnancy = {
			since: a.months,
			due: a.months + 9,
			father: o.name
		};
		let t = Lc(e, "pregnancy");
		S.push(`Tin thai khiến Đố kỵ tăng ${t} điểm.`), S.push("Có tin thai · Thai kỳ kéo dài 9 tháng."), e.notices.push({
			kind: "pregnancy",
			title: "Tin mừng trong cung",
			text: "Thái y xác nhận nàng mang thai. Thai kỳ kéo dài chín tháng.",
			theme: "imperial"
		});
	} else S.push(u ? "Nàng đã dùng Tỵ tử thang. Lần này không có tin thai." : "Lần này không có tin thai.");
	c && (e.favoredRoute.phase = "active", e.favoredRoute.firstNightMonth = a.months), p && es(e);
	let ee = f === "normal" ? "Một đêm bình thường" : f === "pleased" ? "Hoàng đế hài lòng" : "Hoàng đế không thoải mái", C = f === "normal" ? "Lần thị tẩm trôi qua bình thường. Hoàng đế không chán ghét, nhưng cũng không quá thoải mái." : f === "pleased" ? "Hoàng đế hài lòng sau lần thị tẩm và dành thêm thiện cảm cho nàng." : "Hoàng đế không thoải mái sau lần thị tẩm, thiện cảm dành cho nàng giảm đi.";
	W(e, ee, `${C} ${`Thiện cảm ${g > 0 ? "+" : ""}${g} (${m} → ${o.bond}).`} ${S.join(" ")}`, f !== "displeased"), Object.assign(e.result, {
		theme: "imperial",
		imperial: {
			mood: f,
			summary: C,
			details: S,
			emperor: o.id,
			pregnant: p,
			chest: _?.id ?? null,
			promotedTo: v,
			confinedUntil: y,
			bondRoll: h
		},
		bondBefore: m,
		bondAfter: o.bond,
		bondGain: g,
		effects: { favor: a.favor - x }
	});
	for (let t of e.notices.slice(s)) t.theme = "imperial";
	return {
		pregnant: p,
		mood: f,
		bondGain: g,
		chest: _?.id ?? null,
		promotedTo: v,
		confinedUntil: y,
		sentence: b?.kind ?? null
	};
}
function rC(e) {
	let t = e.npcs.filter((e) => e.gender === "male" && e.alive && e.met && e.talked);
	if (!e.p.alive || e.p.outside || e.p.prison || Gn(e) || !t.length || e.p.cooldowns.maleSabotage === e.p.months) return !1;
	let n = qd.filter((t) => e.p.months - (e.p.cooldowns["rumor-" + t.id] ?? -99) >= 6), r = Px(e, n.length ? n : qd), i = Px(e, t), a = U(e, 1, 5), o = i.bond;
	i.bond = Fx(i.bond - a, -100, 100), e.p.cooldowns.maleSabotage = e.p.months, e.p.cooldowns["rumor-" + r.id] = e.p.months, e.event = null;
	let s = r.text.replaceAll("{role}", i.role).replaceAll("{name}", i.name), c = i.bond - o;
	return W(e, r.title, `${s} Thiện cảm ${i.name} ${c} (${o} → ${i.bond}).`, !1), Object.assign(e.result, {
		npc: i.id,
		dialogue: s,
		bondBefore: o,
		bondAfter: i.bond,
		bondGain: c,
		relationshipEvent: !0,
		rumor: r.id
	}), {
		npc: i.id,
		loss: Math.abs(c),
		rumor: r.id
	};
}
function iC(e) {
	let t = e.story;
	if (!t) return [];
	switch (t.kind) {
		case "lake": return [["play", "Nhận lời · Du hồ cùng người"], ["skip", "Xin hẹn dịp khác"]];
		case "succession": return Rd(e);
		case "imperialJourney": return [["accept", "Nhận lời · Cùng người du ngoạn"], ["stay", "Từ chối · Tiếp tục ở lại trong cung"]];
		case "crownOffer": return [["accept", "Chờ ý kiến đại thần"], ["skip", "Xin hoãn việc lập hậu"]];
		case "crownCouncil": return t.phase === "waiting" ? [["reveal", "Nghe kết quả nghị bàn"]] : t.support > 50 ? [["accept", "Lĩnh chỉ · Bước vào đại lễ"]] : [["leave", "Lui về cung · Chờ dịp khác"]];
		case "crownContest": return [["contest", `Tranh đoạt · ${t.odds}% thành công`], ["skip", "Không tranh đoạt"]];
		case "crownRevenge": return [["defend", "Tự tra xét · Trí tuệ và may mắn"], ["guard", "Tăng cường hộ vệ · 50 bạc"]];
		case "guqin": return [["play", "Nhận lời · Đàn cổ cầm"], ["skip", "Xin hẹn dịp khác"]];
		case "caro": return [["play", "Nhận lời · Chơi caro"], ["skip", "Xin hẹn dịp khác"]];
		case "selectionFail": return [["maid", "Ở lại làm cung nữ, tìm cơ hội khác"], ["leave", "Xuất cung · Sống đời bình thường"]];
		case "retirement": return [["leave", "Xuất cung về quê"], ["stay", e.p.serviceRank >= 2 ? "Ở lại tiếp tục giữ chức" : "Dự khảo hạch Nữ quan · 3 vòng"]];
		case "maidExam": return [["exam", "Vào khảo hạch · 3 vòng"], ["skip", "Bỏ kỳ thi này"]];
		case "promotion": return [["exam", AS(e, t.req) ? "Thi họa để thăng phẩm" : "Chưa đủ ba chỉ số"], ["skip", "Hẹn kỳ sau · 2 năm nữa"]];
		case "bribe": return [["bribe", `Hối lộ · ${t.cost} bạc · ${Math.round(t.odds)}% thành công`], ["skip", "Chấp nhận giữ phẩm vị cũ"]];
		case "proposal": return [["marry", "Nhận lời · Xuất cung thành hôn"], ["skip", "Khước từ, ở lại trong cung"]];
		case "elope": return [["escape", "Cùng bỏ trốn"], ["stay", "Khước từ · Ở lại trong cung"]];
		case "imperial": return [["accept", "Nhận lời thị tẩm"], ["skip", "Cáo bệnh xin khất"]];
		case "favor": return [["accept", "Nhận ân điển"], ["skip", "Xin giữ phẩm vị cũ"]];
		case "envy": return [["defend", "Thu thập chứng cứ · Trí tuệ"], ["endure", "Nhẫn nhịn chờ thời"]];
		default: return [["continue", "Tiếp tục"]];
	}
}
function aC(e, t) {
	if (fs(e) && e.story?.kind === "envy") return e.story = null, {
		ok: !0,
		skipped: !0
	};
	if (ps(e.p), e.coronation) return { error: "Hãy khép lễ sắc phong trước khi tiếp tục chuyện trong tháng." };
	if (e.festival) return { error: "Hãy khép tiệc đầu năm trước khi tiếp tục chuyện trong tháng." };
	let n = e.story, r = e.p;
	if (!n || !iC(e).some(([e]) => e === t)) return { error: "Không có lựa chọn này." };
	if (n.kind === "succession") return zd(e, t);
	if (n.kind === "imperialJourney") return Ud(e, t);
	if ([
		"crownOffer",
		"crownCouncil",
		"crownContest",
		"crownRevenge"
	].includes(n.kind)) return mC(e, t);
	if (n.kind === "lake") return t === "play" ? jo(e) : (r.cooldowns.lake = r.months, e.story = null, { ok: !0 });
	if (n.kind === "guqin") return Ix(r) < 17 ? { error: "Triệu kiến đánh đàn mở từ 17 tuổi." } : t === "play" ? KS(e) : (r.cooldowns.guqin = r.months, e.story = null, { ok: !0 });
	if (n.kind === "caro") return Ix(r) < 17 ? { error: "Triệu kiến chơi caro mở từ 17 tuổi." } : t === "play" ? YS(e) : (r.cooldowns.caro = r.months, e.story = null, { ok: !0 });
	if (n.kind === "selectionFail" && r.role === "consort") return e.story = null, W(e, "Phẩm vị không đổi", `Nàng đã được sắc phong, tiếp tục giữ ngôi ${R(r)}.`), { ok: !0 };
	if ([
		"promotion",
		"bribe",
		"favor"
	].includes(n.kind) && r.role === "consort" && Math.min(n.kind === "favor" ? 8 : 5, n.target) <= r.rank) return e.story = null, W(e, "Phẩm vị không đổi", `Nàng tiếp tục giữ ngôi ${R(r)}.`), { ok: !0 };
	if (n.kind === "promotion" && t === "exam" && !AS(e, n.req)) return { error: "Chưa đủ ba chỉ số cho kỳ thi." };
	if (n.kind === "bribe" && t === "bribe" && r.silver < n.cost) return { error: `Cần ${n.cost} bạc.` };
	if ([
		"proposal",
		"imperial",
		"elope"
	].includes(n.kind) && Ix(r) < 18) return { error: "Nhánh này chỉ mở từ 18 tuổi." };
	if (n.kind === "imperial" && t === "accept") return ae(e) ? hp(e) : Uo(e);
	switch (e.story = null, n.kind) {
		case "selectionFail":
			if (t === "leave") return lS(e, "Không được tuyển, nàng chọn trở về quê.", null, "selectionFail");
			r.role = "maid", r.rank = -1, r.rankTitle = null, r.serviceRank = 0, Ec(e, "Nhận việc cung nữ"), br(e), r.nextMaidExam = r.months + 24, W(e, "Một lối rẽ mới", `Nàng nhận việc cung nữ tại ${Ys(r).name}.`);
			break;
		case "retirement":
			if (r.retirementHandled = !0, t === "leave") return lS(e, "Đủ hai mươi lăm tuổi, nàng xin xuất cung.");
			if (r.serviceRank < 2) return TS(e, !0);
			W(e, "Ở lại nội đình", "Nàng tiếp tục đảm đương chức vụ nữ quan.");
			break;
		case "maidExam":
			if (t === "exam") return TS(e);
			break;
		case "promotion":
			t === "exam" && (Vc(e, "promotion"), Object.assign(e.exam, {
				threshold: n.threshold,
				target: n.target
			}));
			break;
		case "bribe":
			t === "bribe" && (r.silver -= n.cost, n.roll * 100 < n.odds ? (MS(e, Math.min(5, n.target), "Được xét thăng phẩm"), r.envy = Fx(r.envy + 15), W(e, "Được ghi tên thăng phẩm", "Quan coi thi đã sửa lời tâu. Đố kỵ +15; chuyện này chưa chắc mãi được giấu kín.")) : qn(e, "Việc hối lộ bị phát giác."));
			break;
		case "proposal":
			if (t === "marry") {
				let t = e.npcs.find((e) => e.id === n.npc);
				return zS(e, t, "proposal") ? lS(e, `${t.name} xin hoàng đế ban hôn và được chấp thuận.`, t) : { error: "Mối duyên đã thay đổi." };
			}
			r.cooldowns.proposal = r.months;
			break;
		case "elope": {
			let i = e.npcs.find((e) => e.id === n.npc && e.alive && e.met && e.talked);
			if (!zS(e, i, "elope")) return { error: "Mối duyên này không còn đủ điều kiện." };
			if (r.cooldowns.elope = r.months, t === "stay") {
				W(e, "Một lời từ biệt", `Nàng khước từ lời hẹn của ${i.name}, chọn ở lại cung thành.`), e.result.npc = i.id;
				break;
			}
			return e.event = null, n.roll * 100 < n.odds ? lS(e, `Nàng cùng ${i.name} vượt khỏi cửa cung, đổi tên và sống nơi xa.`, i, "elopeSuccess") : (n.fate < .5 ? qn(e, `Kế hoạch bỏ trốn cùng ${i.name} bị phát giác tại cửa thành.`, { cause: "elopeCaptured" }) : sS(e, "elopeLost", `Cuộc chạy trốn cùng ${i.name} thất bại. Giữa vòng truy bắt, hai người lạc nhau; số phận nàng khép lại trên đường trốn khỏi kinh thành.`), r.death ? r.death.npc = i.id : e.result && (e.result.npc = i.id), { ended: !r.alive });
		}
		case "imperial":
			r.cooldowns.imperial = r.months;
			break;
		case "favor":
			t === "accept" && (NS(e, n.target, "Hoàng đế đặc cách vì tài đức và duyên kỳ ngộ") ? W(e, "Ân điển đã định", "Chiếu chỉ chính thức sẽ đến vào tháng sau.") : W(e, "Phẩm vị không đổi", `Nàng tiếp tục giữ ngôi ${R(r)}.`));
			break;
		case "envy": return jx(e, n, t);
	}
	return { ok: !0 };
}
function oC(e) {
	let t = yc(e);
	if (!t) return;
	let n = t.text;
	for (let [t, r] of [["{friend}", ac(e)], ["{rival}", oc(e)]]) n.includes(t) && r && fS(e, r.id, t === "{rival}" ? -15 : 0);
}
function sC(e) {
	if (B(e)) {
		let t = tS(e);
		if (t) return { error: t };
		let n = wu(e);
		return !n?.error && e.p.alive && (e.p.visited = [], e.p.activityFeedback = null, uS(e), Ah(e), xC(e)), n;
	}
	if (xC(e) && e.notices.length) return { error: "Hãy đọc thông báo trong tháng trước khi tiếp tục." };
	let t = e.p.months, n = cC(e);
	return !n?.error && e.p.alive && !B(e) && !e.dynasty?.death && e.p.months === t + 1 && (Br(e), Bl(e), Vl(e), Li(e), sx(e), La(e), Eb(e), Jt(e), lr(e), $o(e)), n;
}
function cC(e) {
	Xn(e);
	let t = tS(e);
	if (t) return { error: t };
	let n = Gn(e) > 0;
	n && (e.p.nextMaidExam++, e.p.nextConsortExam++);
	let r = vc(e, {
		skipEvent: n,
		onMonthStart: (e) => {
			Ah(e), ea(e);
		}
	}), i = e.p;
	if (i.activityFeedback = null, r?.rescued) return r;
	if (!i.alive) return e.story = e.mini = e.decree = e.pendingTitle = e.visit = null, r;
	if (uS(e), i.envy = Fx(i.envy + ((i.favor >= 45 || Hx(e, "beauty") >= 75) && Nx(e) < .28 ? U(e, 2, 4) : -1)), oC(e), !n && e.pendingTitle && e.pendingTitle.month <= i.months) {
		let t = e.pendingTitle;
		e.pendingTitle = null, MS(e, t.rank, t.reason) && (e.decree = {
			title: i.rankTitle,
			reason: t.reason,
			month: i.months
		}, i.rank < 6 && (e.decree = null, W(e, "Chiếu chỉ sắc phong", `Phụng chỉ, phong ${i.name} làm ${i.rankTitle}. ${t.reason}.`)));
	}
	let a = Dd(e);
	if (a?.delivery && i.role === "consort" && i.nextConsortExam === i.months && (i.nextConsortExam += 24, i.alive && i.rank < 5 && Rx(e, "Tháng lâm bồn trùng kỳ đại khảo, nàng nghỉ thi để sinh con. Kỳ sau vẫn theo lịch hai năm.", "family")), a?.death) return {
		death: !0,
		rescued: !1
	};
	let o = !!a?.rescued;
	if (a?.delivery && i.health <= 0) {
		if (sS(e, "exhaustion", "Nàng không còn đủ sức hồi phục sau biến cố thai kỳ."), !i.alive) return {
			death: !0,
			rescued: !1
		};
		o = !0;
	}
	if (a?.child) {
		let t = a.child;
		if (a.confined && !t.consortChild && t.royal !== !1) {
			if (i.health > 0 && Jn(e, "Sinh hoàng tự, được đặc xá", !1)) {
				let n = `Vì sinh được ${t.gender.toLowerCase()} ${t.name}, nàng được hoàng đế tha khỏi lãnh cung, trở về cung viện. Giữ nguyên phẩm vị, không được phong thưởng thêm.`;
				e.notices.push({
					kind: "family",
					title: "Sinh hoàng tự · Được tha khỏi lãnh cung",
					text: n,
					child: t.id
				}), Rx(e, n, "family");
			}
		} else PS(e, t);
	}
	if (o) return {
		death: !1,
		rescued: !0
	};
	let s = Od(e, VS);
	if (i.health <= 0) return sS(e, "exhaustion", "Nàng không còn đủ sức hồi phục sau biến cố thai kỳ."), {
		death: !e.p.alive,
		rescued: e.p.alive
	};
	let c = Ad(e);
	if (c) {
		let t = Bd(e, c);
		return t?.pending ? {
			month: i.months,
			succession: !0,
			pending: !0
		} : t?.continued ? {
			month: i.months,
			succession: !0
		} : { death: !0 };
	}
	if (e.coronation) return e.event = null, r;
	if ((a || s) && (e.event = null, !n || !N(e))) return r;
	if (n) {
		e.event = e.story = e.visit = null;
		let t = Gn(e);
		return t ? (i.prison = t, Kn(e), Zn(e)) : Jn(e), {
			...r,
			event: e.event?.id
		};
	}
	if (i.role === "maid" && Ix(i) >= 25 && !i.retirementHandled) return e.story = {
		kind: "retirement",
		title: "Hai mươi lăm tuổi · Cửa cung mở",
		text: "Đã đến tuổi xét xuất cung. Nàng có thể về quê sống cuộc đời mới, hoặc vượt khảo hạch để ở lại với chức Nữ quan."
	}, r;
	if (i.role === "maid" && i.serviceRank < 3 && i.months >= i.nextMaidExam) return i.nextMaidExam = i.months + 24, e.story = {
		kind: "maidExam",
		title: "Kỳ khảo hạch cung nữ",
		text: "Hai năm một kỳ. Vượt ba vòng ghép thẻ ghi nhớ để thăng một cấp; dùng hết lượt sai sẽ bị đánh trượt."
	}, r;
	if (i.role === "consort" && i.rank < 5 && i.months >= i.nextConsortExam) return i.nextConsortExam = i.months + 24, jS(e), r;
	if (Hd(e) || ki(e)) return r;
	let l = e.npcs.find((e) => e.id === "emperor"), u = Ix(i) >= 18;
	if (u && i.role === "maid" && i.months - (i.cooldowns.proposal ?? -99) >= 12) {
		let t = e.npcs.filter((t) => zS(e, t, "proposal"));
		if (t.length && Nx(e) < .12 + Hx(e, "luck") * .001) {
			let n = Px(e, t);
			return e.story = {
				kind: "proposal",
				npc: n.id,
				title: "Một lời cầu hôn",
				text: `${n.role} ${n.name} ngỏ lời xin hoàng đế cưới nàng. Nhận lời sẽ rời cung và mở kết cục thành hôn.`
			}, r;
		}
	}
	if (u && ["candidate", "consort"].includes(i.role) && i.months - (i.cooldowns.elope ?? -99) >= 12) {
		let t = e.npcs.filter((t) => zS(e, t, "elope"));
		if (t.length && Nx(e) < .14 + Hx(e, "luck") * 6e-4) {
			let n = Px(e, t), a = Math.round(Fx(25 + Hx(e, "intelligence") * .2 + Hx(e, "luck") * .25 + n.bond * .2 - i.envy * .2, 15, 80));
			return i.cooldowns.elope = i.months, e.event = null, e.story = {
				kind: "elope",
				npc: n.id,
				title: "Mật thư ngoài cửa son",
				text: RS(n),
				odds: a,
				roll: Nx(e),
				fate: Nx(e)
			}, Rx(e, `${n.name} gửi mật thư rủ nàng bỏ trốn.`, "encounter"), r;
		}
	}
	let d = WS(e) > 0 ? GS(e, Nx(e)) : null;
	if (d) return i.cooldowns[d] = i.months, e.event = null, e.story = d === "lake" ? {
		kind: "lake",
		npc: "emperor",
		title: "Triệu kiến · Du hồ cùng hoàng đế",
		text: `Hoàng đế ${l.name} mời nàng thay y phục, cùng lên thuyền thưởng cảnh hồ sen trong ngự uyển.`
	} : d === "caro" ? {
		kind: "caro",
		title: "Triệu kiến · Ván cờ cùng hoàng đế",
		text: `Hoàng đế ${l.name} mời nàng đến đình ngự uyển chơi một ván caro. Nối năm quân liên tiếp để thắng; thắng được ban một rương gấm.`
	} : {
		kind: "guqin",
		title: "Triệu kiến · Một khúc cổ cầm",
		text: `Hoàng đế ${l.name} truyền lời: “Trẫm nhớ nàng có tài đánh đàn, đến đàn cho trẫm nghe một câu.”`
	}, Rx(e, e.story.title, d), r;
	let f = eC(e);
	if (f > 0 && Nx(e) < f) {
		i.cooldowns.imperial = i.months, e.event = null, fS(e, l.id), l.talked = !0;
		let t = tr(e), n = e.npcs.find((e) => e.id === "prince");
		return e.story = {
			kind: "imperial",
			title: t ? "Mật lệnh · Thân vương nhắc hẹn" : i.role === "consort" ? "Hoàng đế lật thẻ bài" : "Kỳ ngộ · Lệnh triệu kiến",
			text: t ? `Thân Vương ${n.name} nhắc nhở bạn đêm nay đến thực hiện nghĩa vụ. Mật ước với hoàng đế vẫn được giữ kín.` : `${i.role === "consort" ? "Thẻ bài mang tên nàng được chọn. " : ""}Hoàng đế ${l.name} cho người truyền lệnh triệu nàng thị tẩm. Nàng có thể nhận lời hoặc cáo bệnh.`,
			theme: "imperial"
		}, Rx(e, e.story.title + " · " + (t ? n.name : l.name), "imperial"), r;
	}
	if (i.role === "consort" && i.rank >= 5 && i.rank < 8 && u && l.met && l.talked && l.bond >= 40 && i.favor >= 45 && !e.pendingTitle && Nx(e) < .008 + Hx(e, "luck") * 35e-5) return e.story = {
		kind: "favor",
		target: i.rank + 1,
		title: "Kỳ ngộ bên rèm ngọc",
		text: "Hoàng đế nhớ đến tài đức của nàng, muốn đặc cách ban phẩm vị cao hơn. Đây là ân điển ngoài kỳ đại khảo."
	}, r;
	if (fs(e)) return r;
	let p = Ox(e);
	if (p > 0 && Nx(e) < p) return e.event = null, e.story = {
		kind: "envy",
		title: "Sóng ngầm sau cửa son",
		text: Px(e, [
			"Một phi tần cho người tráo vật dụng rồi đổ lỗi cho nàng.",
			"Một thái giám tung tin thất thiệt để làm mất ân điển của nàng.",
			"Một đại thần dâng lời can gián, cho rằng nàng được ưu ái quá mức."
		]),
		roll: Nx(e),
		outcomeRoll: Nx(e)
	}, r;
	if (e.npcs.some((e) => e.gender === "male" && e.alive && e.met && e.talked) && Nx(e) < BS(e) && rC(e)) return r;
	let m = Nx(e);
	if (m < .18) {
		let t = Ib(e);
		if (t) {
			let n = t.npc;
			e.event = null, n && (fS(e, n.id, -18), n.rivalry = Fx(n.rivalry + 10)), Lx(e, {
				health: -4,
				reputation: -3
			}), i.envy = Fx(i.envy + 5), W(e, t.title, t.text, !1), e.result.npc = n?.id ?? null, e.result.palaceHostility = t.kind, Ce(e, n, t.kind);
		}
	} else if (m < .3) {
		e.event = null;
		let t = U(e, 6, 18);
		Lx(e, {
			silver: -t,
			art: -1
		}), i.role === "consort" && i.rank >= 7 ? W(e, "Vòng ngọc bỗng vỡ", `Chiếc vòng ngọc bên tay bỗng nứt vỡ, những mảnh ngọc rơi xuống nền gạch. Điềm lạ khiến nàng thấp thỏm bất an. Nàng chi ${t} bạc làm lễ cầu an, tài nghệ giảm 1 vì tâm trí xáo trộn.`, !1) : W(e, "Lụa hỏng phải đền", `Một cuộn lụa bị ẩm, nàng bị trừ ${t} bạc và mất 1 tài nghệ vì gián đoạn luyện tập.`, !1);
	} else if (m < .54) {
		e.event = null;
		let t = Px(e, [
			[
				"Chén trà bị tráo",
				"Sau chén trà lạ, nàng đau bụng và phải nghỉ dưỡng.",
				{
					health: -U(e, 8, 16),
					art: -U(e, 2, 5),
					intelligence: -U(e, 1, 3)
				}
			],
			[
				"Bị vu oan lấy trộm",
				"Một món đồ bị giấu trong phòng nàng. Lời đồn khiến công trạng và uy danh tổn hại.",
				{
					merit: -U(e, 5, 10),
					reputation: -U(e, 4, 9),
					speech: -U(e, 1, 4)
				}
			],
			[
				"Phấn hương có độc",
				"Loại phấn được gửi tặng gây dị ứng, nàng phải ngừng trang điểm và dưỡng bệnh.",
				{
					beauty: -U(e, 3, 7),
					health: -U(e, 4, 9),
					favor: -U(e, 2, 5)
				}
			],
			[
				"Bài luyện bị phá",
				"Bản thêu bị cắt, sách bị vấy mực. Nàng mất công ôn luyện và bị trách phạt.",
				{
					art: -U(e, 3, 7),
					intelligence: -U(e, 2, 5),
					merit: -U(e, 2, 5)
				}
			],
			[
				"Lời gièm bên rèm",
				"Có người bóp méo lời nàng nói, khiến người trên mất lòng tin.",
				{
					speech: -U(e, 2, 6),
					favor: -U(e, 3, 8),
					reputation: -U(e, 3, 6)
				}
			],
			[
				"Đêm trực trong mưa",
				"Bị đổi ca trực giữa mưa lạnh, nàng mệt mỏi nhiều ngày.",
				{
					health: -U(e, 5, 10),
					beauty: -U(e, 1, 4),
					art: -U(e, 1, 3)
				}
			]
		]), n = Object.fromEntries(Object.keys(t[2]).map((e) => [e, i.stats[e] ?? i[e]]));
		Lx(e, t[2]);
		let r = Object.fromEntries(Object.keys(t[2]).map((e) => [e, (i.stats[e] ?? i[e]) - n[e]]));
		W(e, t[0], t[1], !1), e.result.effects = r;
	} else m < .56 && (e.event = null, Vx(e, Nx(e) < .2 ? "jade" : "silk", "Ban thưởng vì tận tâm trong tháng"), W(e, "Ban thưởng nội đình", "Công việc chu toàn được ghi nhận. Một rương trang phục được đưa đến viện."));
	return i.health <= 0 ? (sS(e, "exhaustion", "Sức khỏe cạn kiệt sau biến cố trong cung."), {
		death: !e.p.alive,
		rescued: e.p.alive
	}) : r;
}
function lC(e, t) {
	if (Sc(e) || ht(e)) return {
		ok: !0,
		skipped: !0
	};
	if (e.coronation) return { error: "Hãy khép lễ sắc phong trước khi tiếp tục biến cố tháng." };
	if (e.festival) return { error: "Hãy khép tiệc đầu năm trước khi tiếp tục sự kiện tháng." };
	let n = yc(e), r = n?.choices[t], i = n?.group === "cold" && r && e.event && bc(e, r).outcome.release, a = r?.cost ?? r?.success?.cost ?? 0;
	if (r && e.event && e.p.alive && !e.exam && e.p.silver >= a) {
		let t = bc(e, r).outcome?.text || "";
		for (let [n, r] of [["{friend}", ac(e)], ["{rival}", oc(e)]]) t.includes(n) && r && fS(e, r.id, n === "{rival}" ? -15 : 0);
	}
	let o = r && e.event ? bc(e, r).outcome : null, s = Cc(e, t);
	if (!s.error && e.p.alive && o?.coldPalace) {
		let t = qn(e, o.text, o.coldPalace);
		return e.p.alive || (e.story = e.mini = e.decree = e.pendingTitle = e.visit = null), {
			...s,
			success: !!t.protected,
			coldPalace: t.kind,
			death: !e.p.alive
		};
	}
	if (!s.error && e.result && o?.setback && (e.result.success = !1), !s.error && e.p.alive && i && Jn(e, "Hoàng đế nhớ người cũ, đặc xá triệu hồi"), !e.p.alive) e.story = e.mini = e.decree = e.pendingTitle = e.visit = null;
	else if (e.p.outside) return lS(e, "Nàng được phép rời cung.");
	return s;
}
function uC(e) {
	return !e.p.alive || e.result || !yc(e)?.autoResolve ? !1 : !lC(e, 0)?.error;
}
function dC(e) {
	let t = e.result?.favoredCourtAppointments, n = wc(e);
	return t && Li(e), n && we(e, { onEmperorDeath: (e) => B(e) ? Wu(e) : Bd(e, "suddenIllness") }), n;
}
function fC(e) {
	if (yp(e), B(e)) {
		let t = Ju(Qc(e));
		return Rr(t), Zi(t), Kh(t), db(t), hg(t), t.world.month !== t.p.months && uS(t), t;
	}
	let t = Qc(e);
	Yn(t), Gx(t, !0);
	let n = t.p;
	n.disfigurement?.npc && t.npcs.some((e) => e.id === n.disfigurement.npc && e.gender === "female") && jh(t, n.disfigurement.npc), Kh(t), _r(t), cs(t), hg(t), cv(t), ad(t), rn(t), db(t);
	let r = (e, t = 0) => {
		if (t > 32) throw Error("Bản lưu lồng quá sâu.");
		if (typeof e == "string" && (/[<>]/.test(e) || e.length > 5e3)) throw Error("Nội dung bản lưu không hợp lệ.");
		if (e && typeof e == "object") for (let n of Object.values(e)) r(n, t + 1);
	};
	r(t);
	let i = (e, t, n) => Number.isInteger(e) && e >= t && e <= n;
	if (!i(t.legacy.points, 0, 1e9) || !i(n.actions, 0, 5) || !i(n.envy, 0, 100) || !Array.isArray(n.pouches) || !Array.isArray(n.children)) throw Error("Dữ liệu nội đình không hợp lệ.");
	for (let e of n.pouches) if (typeof e.id != "string" || !i(e.quality, 0, 3) || !i(e.subject, 0, Ls.length - 1) || !Number.isFinite(e.score) || e.score < 0 || e.score > 100) throw Error("Túi thêu không hợp lệ.");
	if (n.coldPalaceUntil !== null && !i(n.coldPalaceUntil, n.months, n.months + 36) || n.lastImperialVisit !== null && !i(n.lastImperialVisit, 0, n.months) || !i(n.prison, 0, 999)) throw Error("Thời hạn cấm túc hoặc triệu kiến không hợp lệ.");
	if (n.pregnancy?.anThaiProtected !== void 0 && typeof n.pregnancy.anThaiProtected != "boolean") throw Error("Hiệu lực An Thai Hoàn không hợp lệ.");
	if (n.pregnancy && (Ix(n) < 18 || !i(n.pregnancy.since, 0, n.months) || !i(n.pregnancy.due, n.pregnancy.since + 9, n.pregnancy.since + 9))) throw Error("Thai kỳ không hợp lệ.");
	for (let e of t.npcs) if (typeof e.id != "string" || typeof e.met != "boolean" || typeof e.talked != "boolean" || !Number.isFinite(e.bond) || e.bond < -100 || e.bond > 100 || !Number.isFinite(e.kindness) || e.kindness < 0 || e.kindness > 100 || e.talked && !e.met) throw Error("Nhân duyên không hợp lệ.");
	if (We(t), Nb(t), zo(t), ao(t), qo(t), Vr(t), Ul(t), Ii(t), vx(t), Gd(t), Ex(t.caro), t.caro && (!n.alive || Ix(n) < 17 || t.caro.month > n.months || t.caro.emperor !== "emperor" || !t.npcs.some((e) => e.id === t.caro.emperor && e.alive) || t.story || t.exam || t.mini)) throw Error("Thời điểm ván caro không hợp lệ.");
	if (t.story?.kind === "caro" && Ix(n) < 17) throw Error("Chưa đủ tuổi chơi caro cùng hoàng đế.");
	if (Jg(t.guqin), t.guqin && (!n.alive || Ix(n) < 17 || t.guqin.month > n.months || !t.npcs.some((e) => e.id === t.guqin.emperor && e.alive) || t.caro || t.story || t.exam || t.mini || n.prison || N(t))) throw Error("Thời điểm bài đàn không hợp lệ.");
	if (t.story?.kind === "guqin" && Ix(n) < 17) throw Error("Chưa đủ tuổi đàn cùng hoàng đế.");
	if (t.guqin?.status === "playing" && Kg(t.guqin), t.story?.kind === "lake" && !Oo(t)) throw Error("Lời mời du hồ không hợp lệ.");
	let a = [
		"lake",
		"succession",
		"imperialJourney",
		"crownOffer",
		"crownCouncil",
		"crownContest",
		"crownRevenge",
		"guqin",
		"caro",
		"selectionFail",
		"retirement",
		"maidExam",
		"promotion",
		"bribe",
		"proposal",
		"imperial",
		"favor",
		"envy",
		"elope"
	];
	if (t.story?.kind === "elope" && (!Number.isFinite(t.story.roll) || t.story.roll < 0 || t.story.roll >= 1 || !Number.isFinite(t.story.fate) || t.story.fate < 0 || t.story.fate >= 1 || !i(t.story.odds, 15, 80))) throw Error("Mật thư không hợp lệ.");
	if (t.story && (!a.includes(t.story.kind) || typeof t.story.title != "string" || typeof t.story.text != "string")) throw Error("Chuyện nội đình không hợp lệ.");
	if (t.story && [
		"proposal",
		"imperial",
		"favor",
		"elope"
	].includes(t.story.kind) && Ix(n) < 18) throw Error("Nhánh nhân duyên chưa đủ tuổi.");
	if (t.story?.kind === "promotion" && (!Array.isArray(t.story.req) || t.story.req.length !== 3 || new Set(t.story.req.map((e) => e.key)).size !== 3 || t.story.req.some((e) => !di.some(([t]) => t === e.key) || !i(e.value, 0, 100)))) throw Error("Điều kiện đại khảo không hợp lệ.");
	if (t.story && [
		"bribe",
		"envy",
		"crownContest",
		"crownRevenge"
	].includes(t.story.kind) && (!Number.isFinite(t.story.roll) || t.story.roll < 0 || t.story.roll >= 1)) throw Error("Vận số của biến cố không hợp lệ.");
	if (t.story?.kind === "envy" && t.story.outcomeRoll !== void 0 && (!Number.isFinite(t.story.outcomeRoll) || t.story.outcomeRoll < 0 || t.story.outcomeRoll >= 1)) throw Error("Vận số lời gièm không hợp lệ.");
	if (t.story?.kind === "crownContest" && (!i(t.story.odds, 30, 100) || !t.npcs.some((e) => e.id === t.story.queen))) throw Error("Tranh đoạt không hợp lệ.");
	if (t.story?.kind === "crownCouncil" && (!["waiting", "verdict"].includes(t.story.phase) || !i(t.story.support, 30, 100) || !i(t.story.month, 0, n.months) || t.story.supportVersion !== 1 || Si(t) !== "vacant")) throw Error("Nghị bàn lập hậu không hợp lệ.");
	if (t.story?.kind === "bribe" && (!i(t.story.target, 1, 5) || !i(t.story.cost, 0, 999999) || !Number.isFinite(t.story.odds) || t.story.odds < 0 || t.story.odds > 100)) throw Error("Đề nghị hối lộ không hợp lệ.");
	for (let e of t.npcs) if (e.gender === "male" && !i(e.portraitVariant, 0, 9)) throw Error("Chân dung không hợp lệ.");
	if (t.mini) {
		let e = t.mini;
		if (!Array.isArray(e.scores) || e.scores.length !== e.round - 1 || e.scores.some((e) => !i(e, 0, 100))) throw Error("Điểm khảo hạch không hợp lệ.");
		if (e.kind !== "memory" || !i(e.round, 1, 3) || !Array.isArray(e.deck) || e.deck.length !== (3 + e.round) * 2 || e.deck.some((t) => !i(t, 0, 2 + e.round)) || ![
			"playing",
			"won",
			"lost"
		].includes(e.status) || !i(e.mistakes, 0, 20) || !Array.isArray(e.flipped) || e.flipped.length > 2 || !Array.isArray(e.matched) || [...e.matched, ...e.flipped].some((t) => !i(t, 0, e.deck.length - 1))) throw Error("Bàn khảo hạch không hợp lệ.");
	}
	if (t.exam?.kind === "promotion" && (!i(t.exam.target, 1, 5) || !i(t.exam.threshold, 0, 100))) throw Error("Bài đại khảo không hợp lệ.");
	if (t.pendingTitle && (!i(t.pendingTitle.rank, 1, 8) || !i(t.pendingTitle.month, 0, n.months + 1))) throw Error("Sắc phong không hợp lệ.");
	if (!t.world.positions || !t.world.residents || Object.values(t.world.positions).some((e) => !li.some((t) => t.id === e))) throw Error("Bản đồ không hợp lệ.");
	return t;
}
function pC(e, t) {
	return N(e) ? t === "robe-0" ? (Kn(e), { ok: !0 }) : { error: "Trong lãnh cung chỉ được mặc áo vải giản dị, không đeo trang sức." } : Uc(e, t);
}
function mC(e, t) {
	let n = e.story, r = e.p;
	if (!r.alive) return { error: "Kiếp này đã khép." };
	if (n.kind === "crownRevenge") {
		if (t === "guard" && r.silver < 50) return { error: "Cần 50 bạc để tăng cường hộ vệ." };
		t === "guard" && (r.silver -= 50);
		let i = Fx(35 + Hx(e, "intelligence") * .3 + Hx(e, "luck") * .15 + (t === "guard" ? 20 : 0), 25, 90);
		return e.story = e.event = null, n.roll * 100 < i ? (Lx(e, {
			health: -U(e, 2, 7),
			reputation: 3
		}), W(e, "Bóng dao đã bị chặn", "Âm mưu báo thù thất bại. Hộ vệ bảo toàn phụng điện, nhưng nàng vẫn phải dưỡng sức."), r.health <= 0 && sS(e, "crownRevenge", "Vết thương trong vụ báo thù đã lấy đi mạng sống của nàng.")) : sS(e, "crownRevenge", "Một mũi dao từ phe cánh bị phế truất khép lại cuộc đời nàng."), {
			ok: !0,
			death: !r.alive
		};
	}
	return t === "skip" ? (r.cooldowns.crown = r.months, e.story = e.event = null, W(e, "Phụng vị chưa đổi", "Nàng quyết định giữ phẩm vị hiện tại và chờ thời cơ khác."), { ok: !0 }) : ["crownOffer", "crownCouncil"].includes(n.kind) && Si(e) !== "vacant" || n.kind === "crownContest" && Si(e) !== "contest" ? { error: "Điều kiện phụng vị đã thay đổi." } : n.kind === "crownOffer" ? Di(e) : n.kind === "crownCouncil" ? t === "reveal" ? Oi(e) : t === "leave" ? (r.cooldowns.crown = r.months, e.story = e.event = null, {
		ok: !0,
		approved: !1
	}) : t === "accept" && n.phase === "verdict" && n.support > 50 ? (ji(e), { crowned: !0 }) : { error: "Triều thần chưa thông qua việc lập hậu." } : n.roll * 100 < n.odds ? (ji(e, !0), { crowned: !0 }) : (e.story = e.event = null, e.npcs.find((e) => e.id === "emperor").bond > 50 ? qn(e, "Tranh đoạt phụng vị thất bại. Hoàng đế giữ lại mạng nàng nhưng phạt lãnh cung trọn đời.", {
		kind: "life",
		ignoreProtection: !0,
		allowSisterPlea: !1
	}) : sS(e, "crownExecution", "Tranh đoạt phụng vị thất bại. Hoàng đế ban án tử, khép lại kiếp này."), {
		death: !r.alive,
		rescued: r.alive
	});
}
function hC(e, t) {
	if (e.imperialNight || !Lo(e) || !["chest", "night"].includes(t)) return { error: "Chưa có phần thưởng du hồ." };
	if (t === "night") return Uo(e, "lake");
	let n = bo(e.lake.game);
	return e.lake.claimed = !0, Vx(e, n === 5 ? "jade" : "silk", "Hoàng đế ban thưởng câu cá"), e.lake = null, W(e, "Ngự thưởng bên hồ", "Hoàng đế mỉm cười, ban rương thưởng cho tài câu cá của nàng."), e.result.npc = "emperor", { ok: !0 };
}
function gC(e) {
	let t = e.imperialNight;
	if (t?.phase !== "scene") return { error: "Chưa tiến vào tẩm điện." };
	let n = t.emperor === "prince" ? bC(e) : nC(e, {
		lakeReward: t.source === "lake",
		fashionReward: t.source === "fashion"
	});
	return n?.error || (e.imperialNight = null, t.source === "lake" && (e.lake = null), t.source === "fashion" && (e.fashion = null)), n;
}
function _C(e) {
	let t = e.fashion;
	if (t?.phase !== "winner") return { error: "Hoa khôi chưa được công bố." };
	let n = eo(e), r = e.npcs.find((e) => e.id === "emperor");
	if (n.id !== "player") {
		let i = Ae(e);
		return ts(e, t, n), io(e), i ? (W(e, "Lễ hội khép lại", `Hoàng đế ban thưởng cho hoa khôi ${n.name}, nhưng không triệu nàng ấy đến tẩm điện. Nàng trở về viện.`), {
			ok: !0,
			winner: n.id
		}) : (W(e, "Lễ hội khép lại", n.age >= 18 ? `Hoàng đế ${r.name} hài lòng, đêm đó mời ${n.name} đến tẩm điện. Nàng trở về viện, tiếp tục việc trong tháng.` : `Hoàng đế ${r.name} hài lòng, ban lời khen cho hoa khôi ${n.name}. Nàng trở về viện, tiếp tục việc trong tháng.`), {
			ok: !0,
			winner: n.id
		});
	}
	if (!to(e)) return { error: "Lời mời dự hội chưa sẵn sàng." };
	if (no(e)) {
		let t = no(e) === "pregnant" ? "trở về viện dưỡng thai" : "trở về viện";
		io(e);
		let n = Vx(e, "jade", "Hoa khôi Lễ hội thời trang cung đình");
		return W(e, "Ngự thưởng hoa khôi", `Hoàng đế ${r.name} hài lòng, ban cho hoa khôi ${e.p.name} một Rương Ngọc rồi cho nàng ${t}. Rương đã được cất vào túi đồ.`), {
			ok: !0,
			honored: !0,
			chest: n.id
		};
	}
	return ro(e) ? (r.met = r.talked = !0, Uo(e, "fashion")) : (io(e), W(e, "Hoa khôi cung đình", `Hoàng đế ${r.name} hài lòng, ban lời khen cho hoa khôi ${e.p.name}. ${e.p.pregnancy ? "Nàng được trở về viện dưỡng thai." : "Nàng nhận vinh danh và trở về viện."}`), {
		ok: !0,
		honored: !0
	});
}
function vC(e) {
	let t = tS(e);
	return t ? { error: t } : e.p.outside || !dS(e, "pavilion") ? { error: "Nàng chưa thể đến Thủy Tạ." } : ug(e);
}
function yC(e, t) {
	let n = hr(e, t);
	return n.startPrinceNight ? Uo(e, "prince-first") : n;
}
function bC(e) {
	let t = e.imperialNight, n = e.p, r = e.npcs.find((e) => e.id === "prince"), i = e.npcs.find((e) => e.id === "emperor");
	if (!tr(e) || !i?.alive || t?.emperor !== "prince" || t.month !== n.months || t.phase !== "scene" || !n.alive || Ix(n) < 18 || r.age < 18 || n.pregnancy || t.source !== "prince-first" && n.lastImperialVisit === n.months) return { error: "Chưa có mật hẹn hợp lệ." };
	let a = e.imperialSecret.nights === 0, o = r.bond, s = Nx(e), c = a || s < Jd.normal ? "normal" : s < Jd.normal + Jd.pleased ? "pleased" : "displeased", l = Nx(e) < HS(e, .25, "prince"), u = a ? 15 : c === "pleased" ? U(e, 1, 10) : c === "displeased" ? -U(e, 5, 10) : 0;
	r.bond = Fx(o + u, -100, 100);
	let d = null;
	if (c === "pleased" && (d = Vx(e, Nx(e) < .5 ? "silk" : "jade", "Thân vương hài lòng sau lần mật hẹn")), l) {
		n.pregnancy = {
			since: n.months,
			due: n.months + 9,
			father: i.name,
			secretProxy: {
				prince: r.name,
				emperor: i.name
			}
		};
		let t = Lc(e, "pregnancy");
		e.notices.push({
			kind: "pregnancy",
			theme: "imperial",
			title: "Tin mừng được giữ kín",
			text: `Thái y xác nhận nàng mang thai. Đứa trẻ được ghi vào hoàng tộc dưới danh nghĩa hoàng tự của ${i.name}. Đố kỵ +${t}.`
		});
	}
	n.lastImperialVisit = n.months, n.cooldowns.imperial = n.months, e.imperialSecret.nights++;
	let f = r.bond - o, p = a ? `Thân vương ${r.name} cùng nàng giữ kín mật ước. Lần đầu gặp riêng, thiện cảm +15.` : c === "pleased" ? "Thân vương hài lòng, gửi nàng một rương báu cùng đôi lời quan tâm." : c === "displeased" ? Wx : "Một đêm bình thường trôi qua, không có quà ban thưởng.", m = [l ? "Có tin thai." : "Lần này chưa có tin thai.", ...d ? ["Đã cất " + (d.tier === "jade" ? "rương ngọc" : "rương gấm") + " vào túi đồ."] : []];
	return W(e, a ? "Mật ước dưới đèn" : c === "pleased" ? "Thân vương hài lòng" : c === "displeased" ? "Thân vương im lặng" : "Một đêm bình thường", p + " " + m.join(" "), !0), Object.assign(e.result, {
		theme: "imperial",
		imperial: {
			mood: c,
			summary: p,
			details: m,
			emperor: r.id,
			pregnant: l,
			chest: d?.id ?? null,
			promotedTo: null,
			confinedUntil: null,
			bondRoll: u
		},
		bondBefore: o,
		bondAfter: r.bond,
		bondGain: f
	}), {
		ok: !0,
		pregnant: l,
		mood: c,
		bondGain: f,
		chest: d?.id ?? null,
		promotedTo: null,
		confinedUntil: null
	};
}
function xC(e) {
	return tS(e) || e.notices.length || e.sisterEvent || e.entryStory || e.favoredRoute?.scene ? !1 : Hl(e);
}
