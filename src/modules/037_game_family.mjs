var od = [
	["infant", "Sơ sinh"],
	["child", "Thiếu nhi"],
	["teen", "Thiếu niên"],
	["adult", "Trưởng thành"]
], sd = [
	10,
	10,
	10,
	10
], cd = (e) => [...e].reduce((e, t) => Math.imul(e, 31) + t.charCodeAt(0) >>> 0, 7), ld = (e, t) => Math.max(0, e.p.months - t.month), ud = (e, t) => Math.floor(ld(e, t) / 12), dd = (e, t) => ud(e, t) < 3 ? 0 : ud(e, t) < 10 ? 1 : ud(e, t) < 18 ? 2 : 3;
function fd(e, t) {
	let n = ld(e, t);
	return n < 12 ? n === 0 ? "Mới chào đời" : n + " tháng tuổi" : Math.floor(n / 12) + " tuổi" + (n % 12 ? " " + n % 12 + " tháng" : "");
}
function pd(e, t) {
	let n = se(t);
	if (n) return n;
	let r = dd(e, t), i = Pl(t, r);
	if (i) return i;
	let a = t.portraits[1] >= 5 ? t.portraits[1] : t.portraits[r];
	return `assets/children/${r === 0 && a >= 5 ? "swaddled-close/" : ""}${t.gender === "Hoàng tử" ? "male" : "female"}-${od[r][0]}-${a}.webp`;
}
function md(e, t) {
	if (oe(t)) return "Đã ẩn giấu ngoài cung";
	if (t.pactPet && !e.dowager?.active) return t.pactNoTitle ? "Không được ban phong hiệu" : "Con của khế ước";
	if (t.deposedRoyal) return "Tân triều · Đã bị tước phong hiệu cũ";
	if (t.consortChild) return t.married ? "Đã thành hôn · " + t.spouse : t.consortTitleGranted ? "Đã thụ phong " + _l(t) : "Đang trưởng thành trong sự chăm sóc của gia đình";
	if (t.royal === !1) return "Con đỡ đầu · Được yêu thương, chăm sóc qua từng tháng";
	let n = ud(e, t);
	return t.title === "Hoàng đế" ? "Đã kế vị ngai vàng" : t.title === "Thái tử" ? "Đông cung · Người kế vị" : !e.dowager?.active && t.gender === "Hoàng tử" && t.title === "Hoàng tử" && t.secretProxy?.promised && !Number.isInteger(t.secretProxy.appointed) && e.npcs.some((e) => e.id === "emperor" && e.alive && e.name === t.secretProxy.emperor) && !e.p.children.some((e) => e !== t && e.alive !== !1 && ["Thái tử", "Hoàng đế"].includes(e.title)) ? n < 1 ? "Đủ 1 tuổi sẽ được lập làm Thái tử theo mật chỉ" : "Đã đủ một tuổi · Chờ chiếu lập Thái tử" : n < 6 ? "Đủ 6 tuổi sẽ được xét phong tước" : t.title === "Hoàng tử" || t.gender === "Công chúa" && !t.titleHonorific ? "Đã đủ 6 tuổi · Chờ chiếu sắc phong" : t.married ? (t.gender === "Công chúa" ? "Đã xuất giá · " : "Đã thành hôn · ") + t.spouse : t.gender === "Công chúa" ? "Đủ 18 tuổi sẽ được ban hôn" : "Đã thụ phong " + _l(t);
}
function hd(e) {
	if (e.p.infertile ??= !1, e.p.infertilityGrantHandled ??= e.p.children?.some((e) => e.adoption?.reason === "infertility") || !1, e.adoptionChoice ??= null, e.dynasty ??= { death: null }, e.dynasty.predecessors ??= [], e.dynasty.lastSuccessionMonth ??= null, !Array.isArray(e.p.children)) throw Error("Danh sách con cái không hợp lệ.");
	for (let [t, n] of e.p.children.entries()) {
		if (!n || typeof n != "object") throw Error("Hoàng tự không hợp lệ.");
		if (n.id ??= `child-${e.legacy.lives}-${t}`, n.title ??= n.gender, n.father ??= e.npcs.find((e) => e.id === "emperor")?.name || "Tiên đế", n.portraits ??= od.map((e, t) => cd(n.id + ":" + n.name + ":" + t) % 5), n.married ??= !1, n.spouse ??= null, n.milestones ??= [], n.aptitude ??= yi(e, n), n.titleHonorific == null && n.gender === "Hoàng tử" && ["Vương gia", "Thân vương"].includes(n.title)) {
			let t = vl(e.p.children, n);
			n.titleHonorific = t[cd(n.id + ":" + n.name + ":title") % t.length];
		}
	}
}
function gd(e, t, n, r = null, i = !1, a = "family") {
	e.notices.push({
		kind: a,
		title: t,
		text: n,
		child: r?.id || null,
		negative: i
	}), z(e, n, i ? "setback" : "family");
}
function _d(e, t, n) {
	let r = e.p, i = L(e, ["Hoàng tử", "Công chúa"]), a = st((t) => L(e, t), {
		gender: i === "Hoàng tử" ? "male" : "female",
		used: new Set(ct(e)),
		givenOnly: !0
	}), o = r.children.length;
	for (; r.children.some((t) => t.id === `child-${e.legacy.lives}-${o}`);) o++;
	let s = od.map((t, n) => I(e, 0, sd[n] - 1)), c = {
		id: `child-${e.legacy.lives}-${o}`,
		name: a,
		gender: i,
		title: i,
		month: t,
		father: n,
		portraits: od.map(() => s[1]),
		married: !1,
		spouse: null,
		milestones: []
	};
	return c.aptitude = _i(F(e), he(e)?.perks.offspringQuality || 0), c;
}
function vd(e) {
	let t = e.p;
	if (!t.alive || !t.pregnancy || t.months < t.pregnancy.due || t.ageMonths < 216) return null;
	let n = t.coldPalace?.kind === "life" || t.coldPalaceUntil != null && t.coldPalaceUntil >= t.months, r = t.pregnancy.anThaiProtected === !0, i = !!e.dowager?.active && !t.pregnancy.consortChild, a = _d(e, t.months, t.pregnancy.father), o = a.gender;
	if (t.pregnancy.consortChild) {
		let e = t.pregnancy;
		Object.assign(a, {
			consortChild: !0,
			royal: !1,
			successionEligible: !1,
			fatherId: e.fatherId,
			fatherIdentity: e.fatherIdentity,
			publicParentage: e.publicParentage === !0,
			title: o === "Hoàng tử" ? "Công tử" : "Tiểu thư"
		}), a.name = ot(e.father) + " " + a.name, e.fantasyLineageId && (a.fantasyLineageId = e.fantasyLineageId, a.fantasyPortraitVariant = 1 + cd(a.id + ":" + a.name + ":" + e.fantasyLineageId) % 3);
	}
	i && (a.name = ot(a.father) + " " + a.name, a.royal = !0), t.pregnancy.secretProxy && (a.secretProxy = {
		...t.pregnancy.secretProxy,
		promised: !0
	}), _p(e, a, t.pregnancy);
	let s = n || a.consortChild || i ? 0 : 12;
	return t.children.push(a), e.favoredRoute?.phase === "usurper" && a.father === e.favoredRoute.emperor && os(e, a), t.pregnancy = null, cc(e, {
		health: -8,
		favor: s
	}), r && (t.health = Math.max(1, t.health)), gd(e, a.consortChild ? "Đón con chào đời" : i || a.deposedRoyal ? "Con của tiên đế chào đời" : "Hoàng tự chào đời", `Sau chín tháng thai nghén, ${a.consortChild ? "bé" : a.deposedRoyal ? a.title : o} ${a.name} chào đời.${i ? ` Đứa trẻ là hoàng tự của tiên đế ${a.father}.` : ""} Tư chất: ${vi(a).name}.${s ? " Ân điển +12." : ""}${r ? " Nhờ An Thai Hoàn, mẹ tròn con vuông." : ""}`, a), Yc(e), a;
}
function yd(e) {
	if (e.dowager?.active) return null;
	let t = e.p, n = e.npcs.find((e) => e.id === "emperor" && e.alive);
	if (er(e) || !t.alive || t.health <= 0 || !t.infertile || !n || t.infertilityGrantHandled || e.adoptionChoice || t.children.some((e) => e.adoption?.reason === "infertility")) return null;
	let r = Ut(e).filter((e) => e.age >= 18), i = r.length ? L(e, r) : null, a = null;
	if (i && (i.children ??= [], a = i.children.find((e) => t.months - e.month <= 72 && !t.children.some((t) => t.adoption?.sourceChild === e.id)), !a)) {
		let r = I(e, 0, Math.min(6, i.age - 18));
		a = _d(e, t.months - r * 12, i.roleClass === "consort" ? n.name : "Phụ thân ngoài cung"), a.id = `npc-child-${e.legacy.lives}-${i.id}-${i.children.length}`, a.royal = i.roleClass === "consort", i.children.push(a);
	}
	return e.adoptionChoice = {
		month: t.months,
		npc: i?.id ?? null,
		sourceChild: a?.id ?? null
	}, { pending: !0 };
}
function bd(e, t) {
	let n = e.p, r = e.adoptionChoice, i = e.npcs.find((e) => e.id === "emperor" && e.alive);
	if (!r || !n.alive || !n.infertile || n.infertilityGrantHandled || !i || !["royal", "godchild"].includes(t)) return { error: "Không có ân chỉ nhận con đang chờ." };
	let a, o;
	if (t === "godchild") {
		a = e.npcs.find((e) => e.id === r.npc && e.alive);
		let t = a?.children?.find((e) => e.id === r.sourceChild);
		if (!a || !Wt(e, a) || !t) return { error: "Tỷ muội này không còn phù hợp. Nàng có thể nhận hoàng nhi được ban." };
		o = _d(e, t.month, t.father);
		let n = o.id;
		Object.assign(o, JSON.parse(JSON.stringify(t)), { id: n });
	} else {
		let t = I(e, 0, 6), r = e.npcs.filter((e) => e.gender === "female" && e.roleClass === "consort" && e.courtRank < 9 && e.alive && e.age >= 18 + t);
		a = r.length ? L(e, r) : {
			id: null,
			name: st((t) => L(e, t), {
				gender: "female",
				used: new Set(ct(e))
			}),
			role: "Mỹ nhân"
		}, o = _d(e, n.months - t * 12, i.name);
	}
	o.adoption = {
		reason: "infertility",
		kind: t === "godchild" ? "godchild" : "adopted",
		month: n.months,
		mother: {
			id: a.id,
			name: a.name,
			title: a.role
		},
		...t === "godchild" ? { sourceChild: r.sourceChild } : {}
	}, o.milestones.push({
		month: n.months,
		title: t === "godchild" ? n.name + " trở thành mẫu thân đỡ đầu" : "Hoàng đế ban cho " + n.name + " nuôi dưỡng"
	}), n.children.push(o), n.infertilityGrantHandled = !0, e.adoptionChoice = null;
	let s = t === "godchild" ? `Hoàng đế ${i.name} ban chiếu, cho ${n.name} làm mẫu thân đỡ đầu của ${o.name}, con của tỷ muội ${a.name}. Từ nay cùng chăm sóc, dạy dỗ đứa trẻ nên người.` : `Hoàng đế ${i.name} thương xót nàng không còn khả năng sinh nở, ban ${o.gender.toLowerCase()} ${o.name}, con của ${a.role} ${a.name}, cho ${n.name} nuôi dưỡng.`;
	return e.notices.push({
		kind: "adoption-decree",
		title: t === "godchild" ? "Chiếu chỉ nhận con đỡ đầu" : "Chiếu chỉ ban hoàng nhi",
		child: o.id,
		month: n.months,
		text: s
	}), z(e, s, "family"), Yc(e), {
		ok: !0,
		child: o
	};
}
function xd(e) {
	let t = e.notices.findIndex((e) => e.kind === "adoption-decree");
	return t < 0 ? { error: "Không có chiếu chỉ nhận nuôi đang chờ." } : (e.notices.splice(t, 1), { ok: !0 });
}
var Sd = Object.freeze({
	childLoss: .2,
	maternalDeath: .2,
	infertilityAfterLoss: .3
});
function Cd(e) {
	let t = e.p;
	if (!t.alive || !t.pregnancy || t.months < t.pregnancy.due || t.ageMonths < 216) return null;
	let n = t.coldPalace?.kind === "life" || t.coldPalaceUntil != null && t.coldPalaceUntil >= t.months, r = t.pregnancy.anThaiProtected === !0, i = F(e), a = F(e), o = hf(e) ? .5 : 1, s = !r && i < Sd.childLoss * o, c = !r && a < Sd.maternalDeath * o, l = s && F(e) < Sd.infertilityAfterLoss, u = null;
	s ? (t.pregnancy = null, t.infertile = !!(t.infertile || l), cc(e, { health: -30 }), gd(e, "Khó sinh · Không giữ được con", "Sau chín tháng mang thai, nàng gặp cơn khó sinh. Thái y không giữ được con. Sức khỏe −30." + (l ? e.dowager?.active ? " Thái y phát hiện chứng vô sinh sau cơn khó sinh." : " Thái y xác nhận nàng không còn khả năng mang thai trong kiếp này." : ""), null, !0)) : u = vd(e);
	let d = !1, f = !1;
	c && (d = Zc(e, "childbirth", "Cơn khó sinh lấy đi sinh mạng của nàng." + (s ? " Hoàng tự cũng không qua khỏi." : u ? " Hoàng tự được cứu sống và được lưu trong hồ sơ con cái." : "")), f = !d, d && (e.story = e.mini = e.decree = e.pendingTitle = e.visit = null, e.dowager?.active || nd(e)));
	let p = l ? yd(e) : null;
	return {
		delivery: !0,
		child: u,
		ward: p,
		childLost: s,
		infertile: l,
		maternalRisk: c,
		death: d,
		rescued: f,
		confined: n
	};
}
var wd = .004, Td = 1 - .8 ** (1 / 8);
function Ed(e) {
	let t = e.p, n = t.pregnancy;
	return !t.alive || t.ageMonths < 216 || !n || n.anThaiProtected === !0 || t.months <= n.since || t.months >= n.due ? 0 : t.envy > 40 && !hf(e) ? Td : wd;
}
function Dd(e) {
	let t = e.p;
	if (!t.alive || !t.pregnancy || t.ageMonths < 216 || t.months <= t.pregnancy.since || t.cooldowns.pregnancyCheck === t.months) return null;
	if (t.cooldowns.pregnancyCheck = t.months, t.months >= t.pregnancy.due) return Cd(e);
	let n = F(e), r = Ed(e);
	if (n < r) {
		let i = r > wd && n >= wd, a = I(e, 10, 18);
		return t.pregnancy = null, cc(e, { health: -a }), gd(e, i ? "Thai kỳ bị hãm hại" : "Tin buồn trong cung", i ? `Giữa những lời ${e.dowager?.active ? "điều tiếng" : "đố kỵ"}, có người âm thầm hãm hại nàng. Thái y đã hết sức nhưng không giữ được thai. Sức khỏe −${a}; nàng cần nghỉ dưỡng.` : `Thái y báo thai kỳ không thể tiếp tục. Nàng mất ${a} sức khỏe và cần thời gian hồi phục.`, null, !0), {
			miscarriage: !0,
			harmed: i
		};
	}
	return null;
}
function Od(e, t) {
	if (!e.p.alive || e.p.cooldowns.childrenCheck === e.p.months) return !1;
	e.p.cooldowns.childrenCheck = e.p.months;
	let n = !1;
	for (let r of e.p.children) {
		if (r.alive === !1 || r.royal === !1 || r.consortChild) continue;
		let i = ud(e, r), a = r.gender === "Hoàng tử";
		if (a && r.secretProxy?.promised && ld(e, r) >= 12 && !r.secretProxy.appointed && e.npcs.some((e) => e.id === "emperor" && e.alive && e.name === r.secretProxy.emperor) && (e.p.children.some((e) => e !== r && e.alive !== !1 && ["Thái tử", "Hoàng đế"].includes(e.title)) || (r.title = "Thái tử", r.secretProxy.appointed = e.p.months, r.milestones.push({
			month: e.p.months,
			title: "Mật chỉ · Lập làm Thái tử khi tròn một tuổi"
		}), e.p.rank < 8 && t(e, r), gd(e, "Chiếu lập Thái tử", `${r.name} vừa tròn một tuổi. Hoàng đế giữ lời, lập hoàng tử làm Thái tử, nhận ngôi Đông cung.`, r), n = !0)), ld(e, r) >= 72 && (a ? r.title === "Hoàng tử" : !r.titleHonorific)) {
			if (a && (r.title = gl(r, F(e), e.p.children.some((e) => e.alive !== !1 && ["Thái tử", "Hoàng đế"].includes(e.title)))), r.title === "Thái tử") r.milestones.push({
				month: e.p.months,
				title: "Lập làm Thái tử"
			}), e.p.rank < 8 && t(e, r), gd(e, "Chiếu lập Thái tử", `${r.name} được lập làm Thái tử khi ${i} tuổi, nhận ngôi Đông cung. ${e.p.rank >= 9 ? "Mẫu thân giữ ngôi Hoàng hậu." : e.p.rank === 8 ? `Mẫu thân giữ ngôi ${e.p.rankTitle}.` : "Mẫu thân được tôn làm Quý Phi."}`, r);
			else {
				r.titleHonorific = L(e, vl(e.p.children, r));
				let t = _l(r);
				r.milestones.push({
					month: e.p.months,
					title: "Sắc phong " + t
				}), gd(e, "Chiếu sắc phong hoàng tự", `${r.name} được ban tước ${t} khi ${i} tuổi.`, r);
			}
			n = !0;
		}
		if (!a && i >= 18 && !r.married) {
			let t = L(e, [
				"một công tử văn võ song toàn",
				"một thiếu tướng thanh liêm",
				"một thế tử ôn hòa",
				"một tân khoa tài giỏi"
			]);
			r.married = !0, r.spouse = t, r.milestones.push({
				month: e.p.months,
				title: "Ban hôn · Xuất giá"
			}), gd(e, "Công chúa xuất giá", `Công chúa ${r.name} đã trưởng thành, được ban hôn cùng ${t}. Nàng rời cung về phủ phò mã.`, r), n = !0;
		}
	}
	return n && Yc(e), n;
}
function kd(e) {
	let t = e.npcs.find((e) => e.id === "emperor");
	if (!t || e.dynasty?.death || e.dynasty?.lastSuccessionMonth === e.p.months) return null;
	let n = t.age >= 40 ? Math.min(.12, .02 + (t.age - 40) * .003) : 0, r = Pe(e);
	return {
		oldAge: n * r,
		poison: 25e-5 * r,
		assassination: 35e-5 * r,
		suddenIllness: 45e-5 * r
	};
}
function Ad(e) {
	let t = e.npcs.find((e) => e.id === "emperor"), n = kd(e);
	if (!n) return null;
	if (!t.alive) return "suddenIllness";
	let r = F(e), i = 0;
	for (let [e, t] of Object.entries(n)) if (i += t, r < i) return e;
	return null;
}
function jd(e, t) {
	let n = st((t) => L(e, t), {
		gender: "male",
		surname: ot(t.name),
		used: new Set(ct(e))
	}), r = L(e, na.filter((e) => e !== t.portraitVariant));
	Object.assign(t, {
		name: n,
		age: I(e, 20, 32),
		portraitVariant: r,
		alive: !0,
		bond: 0,
		rivalry: 0,
		met: !1,
		talked: !1
	}), aa(e), e.legacy.lastPortraits ??= {}, e.legacy.lastPortraits.emperor = r, e.p.visited = e.p.visited.filter((e) => !e.startsWith("emperor:")), e.p.lastImperialVisit = null, delete e.p.cooldowns.imperial;
}
var Md = (e) => e.p.children.find((e) => e.royal !== !1 && e.gender === "Hoàng tử" && e.title === "Thái tử" && e.alive !== !1), Nd = (e) => e.p.children.filter((e) => e.royal !== !1 && e.gender === "Hoàng tử" && e.alive !== !1), Pd = (e) => e.p.role === "consort" && e.p.rank === 9;
function Fd(e) {
	let t = e.dynasty.death, n = {
		oldAge: "băng hà vì tuổi cao",
		poison: "băng hà vì trúng độc",
		assassination: "băng hà sau một vụ ám sát",
		suddenIllness: "đột ngột băng hà vì bạo bệnh"
	}[t.cause];
	return `Hoàng đế ${t.name} ${n}. `;
}
function Id(e, t) {
	t.title = "Hoàng đế", t.milestones.push({
		month: e.p.months,
		title: "Đăng cơ"
	}), e.p.role = "consort", e.p.rank = Math.max(0, e.p.rank), e.p.rankTitle = t.adoption ? L(e, _t) : "Thánh Mẫu Hoàng Thái Hậu", e.dynasty.successor = {
		name: t.name,
		child: t.id,
		month: e.p.months
	};
}
function Ld(e, t, n, r) {
	if (t === "empressDowager") return hu(e, { text: n.replace(/ Một đời[\s\S]*$/, "") });
	if (e.notices = [], e.p.prison = 0, e.p.coldPalaceUntil = null, e.p.coldPalace = null, Zc(e, t, n), e.p.alive) {
		let t = e.npcs.find((e) => e.id === "emperor"), n = t.name;
		return e.dynasty.predecessors.push(e.dynasty.death), e.dynasty.death = null, e.dynasty.lastSuccessionMonth = e.p.months, jd(e, t), e.p.role = "maid", e.p.rank = -1, e.p.rankTitle = null, e.p.serviceRank = 0, Ec(e, "Tân triều · Nhận việc cung nữ"), br(e), e.p.palace = null, e.result.text += " Tân triều xá tội, cho nàng trở lại làm cung nữ với thân phận mới.", vp(e, n), {
			continued: !0,
			rescued: !0,
			cause: r
		};
	}
	return e.story = e.mini = e.decree = e.pendingTitle = e.visit = null, {
		ending: t,
		cause: r
	};
}
function Rd(e) {
	return e.story?.kind !== "succession" || !e.p.alive || !Pd(e) || !e.dynasty?.death || Md(e) ? [] : [...Nd(e).map((e) => ["child:" + e.id, `Đưa hoàng tử ${e.name} lên ngôi${e.adoption?.kind === "godchild" ? " · Con đỡ đầu" : e.adoption ? " · Con nuôi" : " · Con ruột"}`]), ["other", `Phò tá ${e.story.otherPrince.source === "royalClan" ? "hoàng thân" : "hoàng tử"} ${e.story.otherPrince.name} · ${e.story.otherPrince.source === "royalClan" ? "Tôn thất hoàng gia" : "Con của phi tần khác"}`]];
}
function zd(e, t) {
	if (!Rd(e).some(([e]) => e === t)) return { error: "Không có lựa chọn kế vị này." };
	let n = e.story, r = Fd(e), i = e.dynasty.death.cause, a;
	if (t === "other") e.p.rankTitle = L(e, _t), e.dynasty.successor = {
		name: n.otherPrince.name,
		child: null,
		ageMonths: n.otherPrince.age * 12,
		month: e.p.months
	}, a = r + `Nàng phò tá ${n.otherPrince.source === "royalClan" ? "hoàng thân" : "hoàng tử"} ${n.otherPrince.name}, ${n.otherPrince.source === "royalClan" ? "một người trong tôn thất hoàng gia" : "con của một phi tần khác"}, lên ngôi. Tân đế kính tôn nàng làm ${e.p.rankTitle}, giữ trọn ngôi vị đích mẫu của hoàng triều.`;
	else {
		let n = Nd(e).find((e) => "child:" + e.id === t);
		Id(e, n), a = r + `Nàng đưa hoàng tử ${n.name}${n.adoption?.kind === "godchild" ? ", người con đỡ đầu của nàng," : n.adoption ? ", người con nuôi của nàng," : ""} lên ngôi. Tân đế kính tôn nàng làm ${e.p.rankTitle}. Một đời trong cung khép lại trong vinh hiển.`;
	}
	return Ld(e, "empressDowager", a, i);
}
function Bd(e, t, { forceEnd: n = !1 } = {}) {
	if (!e.p.alive || e.dowager?.active || e.dynasty?.death || e.dynasty?.lastSuccessionMonth === e.p.months || ![
		"oldAge",
		"poison",
		"assassination",
		"suddenIllness"
	].includes(t)) return !1;
	let r = e.npcs.find((e) => e.id === "emperor");
	if (!r) return !1;
	e.fashion = null, r.alive = !1, e.dynasty.death = {
		cause: t,
		month: e.p.months,
		name: r.name,
		age: r.age
	};
	let i = Fd(e), a = Md(e), o, s;
	if (a) return Id(e, a), Ld(e, "empressDowager", i + `Thái tử ${a.name} kế vị ngai vàng, tôn nàng làm ${e.p.rankTitle}. Một đời trong cung khép lại ở ngôi mẫu nghi của tân triều.`, t);
	if (Pd(e)) {
		let n = er(e) ? e.npcs.flatMap((e) => e.children || []).find((e) => e.secretHeir && e.gender === "Hoàng tử" && e.alive !== !1) : null, a = n ? {
			name: n.name,
			age: Math.floor((e.p.months - n.month) / 12),
			source: "otherConsort"
		} : {
			name: st((t) => L(e, t), {
				gender: "male",
				surname: ot(r.name),
				used: new Set(ct(e))
			}),
			age: I(e, 10, 24),
			...er(e) ? { source: "royalClan" } : {}
		};
		return e.event = e.result = e.exam = e.mini = e.decree = e.pendingTitle = e.visit = e.coronation = e.festival = e.guqin = e.caro = null, e.courtCeremonies = [], e.notices = [], e.story = {
			kind: "succession",
			title: "Hoàng triều chờ người kế vị",
			text: i + "Tiên đế chưa lập Thái tử. Với ngôi Hoàng hậu, nàng có quyền định người nối ngôi. " + (Nd(e).length ? "Hãy chọn một hoàng tử trong các con của nàng, hoặc phò tá hoàng tử của phi tần khác." : "Nàng chưa có hoàng tử đủ điều kiện kế vị; có thể phò tá hoàng tử của phi tần khác."),
			otherPrince: a
		}, a.source === "royalClan" && (e.story.text = i + "Tiên đế không có hậu duệ. Với ngôi Hoàng hậu, nàng có quyền phò tá một người trong tôn thất hoàng gia nối ngôi."), z(e, e.story.text, "dynasty"), {
			pending: !0,
			cause: t
		};
	}
	if (e.p.role === "maid") {
		let n = r.name;
		return e.dynasty.predecessors.push(e.dynasty.death), e.dynasty.death = null, e.dynasty.lastSuccessionMonth = e.p.months, jd(e, r), e.event = e.result = e.story = e.visit = null, gd(e, "Tân đế đăng cơ", i + `Hoàng đế ${r.name}, ${r.age} tuổi, kế vị. Nàng tiếp tục công việc trong cung, giữ chức vụ và tiến độ khảo hạch. Phải gặp và trò chuyện với tân đế để mở nhân duyên mới.`, null, !1, "dynasty"), vp(e, n), {
			continued: !0,
			cause: t,
			emperor: r.name
		};
	}
	return e.p.role === "consort" ? e.p.children.length || e.p.pregnancy ? (o = "palaceRetirement", s = i + (e.p.children.some((e) => e.gender === "Hoàng tử") ? "Con nàng không phải người kế vị. Mẹ con được lui về đất phong, sống xa vòng tranh quyền." : e.p.pregnancy ? "Nàng được đưa đến biệt cung dưỡng thai, rời xa cuộc tranh ngôi của tân triều." : "Nàng lui về biệt cung, được các công chúa phụng dưỡng, khép lại những năm tháng tranh sủng.")) : n || F(e) < .65 ? (o = "imperialTemple", s = i + "Không có con nối dõi, nàng được đưa vào chùa hoàng gia, xuống tóc và sống quãng đời còn lại bên tiếng chuông.") : (o = "funeralSacrifice", s = i + "Lệnh tuẫn táng được ban xuống. Không có hoàng tự che chở, số phận nàng khép lại cùng tang lễ tiên đế.") : (o = "dynastyRelease", s = i + "Tân triều cho cung nhân hồi hương. Nàng rời cửa son, bắt đầu những ngày bình yên ngoài cung."), Ld(e, o, s, t);
}
function Vd(e) {
	return e.p.alive && !e.intro && e.p.role === "consort" && e.p.ageMonths >= 216 && !e.p.prison && !e.p.coldPalace && !e.p.coldPalaceUntil && !e.dynasty?.death && !!Md(e) && !!e.npcs.find((e) => e.id === "emperor" && e.alive);
}
function Hd(e) {
	if (!Vd(e) || e.story || e.result || e.coronation || e.festival || e.exam || e.mini || e.p.months - (e.p.cooldowns.imperialJourney ?? -99) < 12 || F(e) >= .015) return !1;
	let t = e.npcs.find((e) => e.id === "emperor");
	return e.event = null, e.p.cooldowns.imperialJourney = e.p.months, e.story = {
		kind: "imperialJourney",
		title: "Cùng người du ngoạn thiên hạ",
		text: `Hoàng đế ${t.name} ngỏ lời: “Thái tử đã được định. Trẫm muốn nhường ngôi, cùng nàng rời chốn cung thành, ngắm non sông bốn bể.” Nhận lời sẽ mở một kết thúc mới; nàng cũng có thể từ chối để tiếp tục cuộc sống trong cung.`
	}, z(e, "Hoàng đế ngỏ lời nhường ngôi để cùng nàng du ngoạn thiên hạ.", "dynasty"), !0;
}
function Ud(e, t) {
	if (e.story?.kind !== "imperialJourney" || !Vd(e) || !["accept", "stay"].includes(t)) return { error: "Lời hẹn du ngoạn không còn hợp lệ." };
	if (e.story = null, e.p.cooldowns.imperialJourney = e.p.months, t === "stay") return e.result = {
		title: "Ở lại cùng giang sơn",
		text: "Nàng dịu dàng khước từ lời hẹn. Hoàng đế tôn trọng ý nàng, tiếp tục trị vì; câu chuyện trong cung vẫn còn tiếp diễn.",
		success: !0,
		effects: {}
	}, z(e, e.result.text, "dynasty"), { ok: !0 };
	let n = e.npcs.find((e) => e.id === "emperor"), r = Md(e);
	return Id(e, r), n.retired = !0, n.role = "Thái thượng hoàng", e.dynasty.abdication = {
		name: n.name,
		successor: r.name,
		month: e.p.months
	}, Ld(e, "imperialJourney", `Hoàng đế ${n.name} nhường ngôi cho Thái tử ${r.name}, lui làm Thái thượng hoàng. Tân đế đăng cơ, kính tôn nàng làm ${e.p.rankTitle}. Hai người rời cung, cùng ngắm núi sông, nghe mưa bên quán trọ và đón những mùa hoa nở. Một kiếp khép lại nơi trời rộng, có người thương sánh bước.`, "abdication");
}
function Wd(e) {
	let t = e.p, n = t.death;
	if (t.alive || n?.cause !== "rescueEmperor" || n.posthumous?.fromRank !== 9 || n.rescueHeirChecked || (n.rescueHeirChecked = !0, [...t.children, ...e.npcs.flatMap((e) => e.children || [])].some((e) => e.alive !== !1 && e.royal !== !1 && ["Thái tử", "Hoàng đế"].includes(e.title)))) return null;
	let r = t.children.filter((e) => e.alive !== !1 && e.gender === "Hoàng tử" && e.royal !== !1).sort((e, t) => vi(t).crownBonus - vi(e).crownBonus || e.month - t.month || e.id.localeCompare(t.id))[0];
	if (!r) return null;
	r.title = "Thái tử", delete r.titleHonorific, r.rescueAppointment = { month: t.months }, r.milestones.push({
		month: t.months,
		title: "Lập làm Thái tử · Tưởng niệm Hoàng hậu cứu giá"
	}), n.rescueHeir = r.id;
	let i = `Hoàng đế lập hoàng tử ${r.name} làm Thái tử, tưởng niệm Hoàng hậu đã hy sinh cứu giá.`;
	n.text += " " + i, z(e, i, "family");
	let a = e.legacy.histories.find((t) => t.life === e.legacy.lives);
	return a && (a.children = JSON.parse(JSON.stringify(t.children))), e.notices.push({
		title: "Chiếu lập Thái tử",
		text: i,
		kind: "family"
	}), r;
}
function Gd(e) {
	let t = (e, t, n) => Number.isInteger(e) && e >= t && e <= n, n = /* @__PURE__ */ new Set();
	if (typeof e.p.infertile != "boolean" || e.p.infertile && e.p.pregnancy) throw Error("Tình trạng sinh sản không hợp lệ.");
	if (e.p.children.length > 200) throw Error("Quá nhiều hoàng tự.");
	for (let r of e.p.children) {
		if (!hi.some((e) => e.id === r.aptitude)) throw Error("Tư chất hoàng tự không hợp lệ.");
		if (r.fantasyPortraitVariant !== void 0 && (!r.fantasyLineageId || !t(r.fantasyPortraitVariant, 1, 3))) throw Error("Mẫu chân dung huyết thống không hợp lệ.");
		if (typeof r.id != "string" || n.has(r.id) || typeof r.name != "string" || !r.name || r.name.length > 60 || !["Hoàng tử", "Công chúa"].includes(r.gender) || !t(r.month, r.adoption ? -72 : 0, e.p.months) || !Array.isArray(r.portraits) || r.portraits.length !== 4 || r.portraits.some((e, n) => !t(e, 0, sd[n] - 1)) || !(r.pactPet ? [
			"Công tử",
			"Tiểu thư",
			"Huyện công",
			"Huyện chủ"
		] : [
			"Hoàng tử",
			"Công chúa",
			"Thân vương",
			"Vương gia",
			"Thái tử",
			"Hoàng đế",
			"Quận vương",
			"Quận chúa"
		]).includes(r.title) || typeof r.married != "boolean" || !Array.isArray(r.milestones)) throw Error("Hồ sơ hoàng tự không hợp lệ.");
		if (r.pactPet) {
			if (r.royal !== !1 || r.successionEligible !== !1 || !r.consortChild || r.gender === "Hoàng tử" && !["Công tử", "Huyện công"].includes(r.title) || r.gender === "Công chúa" && !["Tiểu thư", "Huyện chủ"].includes(r.title) || r.married && ld(e, r) < 216) throw Error("Thân phận con khế ước không hợp lệ.");
			n.add(r.id);
			for (let n of r.milestones) if (!t(n.month, r.month, e.p.months) || typeof n.title != "string") throw Error("Mốc con khế ước không hợp lệ.");
			continue;
		}
		if (r.adoption) {
			let n = r.adoption, i = n.mother;
			if (n.kind !== void 0 && !["adopted", "godchild"].includes(n.kind) || n.kind === "godchild" && (typeof n.sourceChild != "string" || !e.npcs.some((e) => e.id === i?.id && e.children?.some((e) => e.id === n.sourceChild))) || n.reason !== "infertility" || !e.p.infertile || !t(n.month, 0, e.p.months) || !t(n.month - r.month, 0, 72) || !i || i.id !== null && typeof i.id != "string" || typeof i.name != "string" || !i.name || i.name.length > 60 || typeof i.title != "string" || !i.title || i.title.length > 60) throw Error("Hồ sơ nhận nuôi không hợp lệ.");
		}
		n.add(r.id);
		let i = r.rescueAppointment !== void 0;
		if (i && (e.p.alive || e.p.death?.cause !== "rescueEmperor" || e.p.death.posthumous?.fromRank !== 9 || e.p.death.rescueHeir !== r.id || r.title !== "Thái tử" || r.rescueAppointment.month !== e.p.months)) throw Error("Đặc chỉ lập Thái tử không hợp lệ.");
		if (r.gender === "Công chúa" && !["Công chúa", "Quận chúa"].includes(r.title) || r.gender === "Hoàng tử" && ["Công chúa", "Quận chúa"].includes(r.title) || ["Quận vương", "Quận chúa"].includes(r.title) && (!r.deposedRoyal || r.royal !== !1) || r.married && (r.gender !== "Công chúa" || ud(e, r) < 18 || typeof r.spouse != "string") || [
			"Thân vương",
			"Thái tử",
			"Vương gia"
		].includes(r.title) && ld(e, r) < 72 && !i && !(r.title === "Thái tử" && r.secretProxy?.promised && Number.isInteger(r.secretProxy.appointed) && ld(e, r) >= 12) || r.titleHonorific != null && ld(e, r) < 72) throw Error("Mốc trưởng thành không hợp lệ.");
		if (!yl(r)) throw Error("Phong hiệu hoàng tự không hợp lệ.");
		for (let n of r.milestones) if (!t(n.month, r.month, e.p.months) || typeof n.title != "string") throw Error("Mốc hoàng tự không hợp lệ.");
	}
	if (e.p.children.filter((e) => e.adoption?.reason === "infertility").length > 1) throw Error("Ân chỉ nhận nuôi chỉ được ban một lần.");
	if (typeof e.p.infertilityGrantHandled != "boolean") throw Error("Ân chỉ nhận con không hợp lệ.");
	let r = e.adoptionChoice;
	if (r && (!e.p.alive || !e.p.infertile || e.p.infertilityGrantHandled || r.month !== e.p.months || r.npc !== null && !e.npcs.some((e) => e.id === r.npc && e.gender === "female" && e.children?.some((e) => e.id === r.sourceChild)))) throw Error("Lựa chọn nhận con không hợp lệ.");
	for (let n of e.npcs) if (n.children && (!Array.isArray(n.children) || n.children.length > 200 || n.children.some((n) => typeof n.id != "string" || typeof n.name != "string" || !t(n.month, -72, e.p.months) || !["Hoàng tử", "Công chúa"].includes(n.gender) || !Array.isArray(n.portraits) || n.portraits.length !== 4 || n.portraits.some((e, n) => !t(e, 0, sd[n] - 1))))) throw Error("Con của tỷ muội không hợp lệ.");
	let i = e.notices.filter((e) => e.kind === "adoption-decree");
	if (i.length > 1 || i.some((t) => !e.p.children.some((e) => e.id === t.child && e.adoption?.month === t.month) || typeof t.text != "string")) throw Error("Chiếu chỉ nhận nuôi không hợp lệ.");
	if (e.p.children.filter((e) => e.alive !== !1 && ["Thái tử", "Hoàng đế"].includes(e.title)).length > 1) throw Error("Chỉ có một người kế vị.");
	if (e.story?.kind === "succession") {
		let n = e.story.otherPrince;
		if (!e.p.alive || !Pd(e) || !e.dynasty.death || Md(e) || e.npcs.some((e) => e.id === "emperor" && e.alive) || !n || typeof n.name != "string" || !n.name || n.name.length > 60 || !t(n.age, n.source === "otherConsort" ? 0 : 10, 24)) throw Error("Lựa chọn kế vị không hợp lệ.");
	}
	if (e.story?.kind === "imperialJourney" && !Vd(e)) throw Error("Lời hẹn du ngoạn không hợp lệ.");
	if (!Array.isArray(e.dynasty.predecessors) || e.dynasty.lastSuccessionMonth !== null && !t(e.dynasty.lastSuccessionMonth, 0, e.p.months)) throw Error("Dữ liệu tân triều không hợp lệ.");
	for (let n of [...e.dynasty.predecessors, ...e.dynasty.death ? [e.dynasty.death] : []]) if (!n || ![
		"oldAge",
		"poison",
		"assassination",
		"suddenIllness",
		"rebellion"
	].includes(n.cause) || !t(n.month, 0, e.p.months)) throw Error("Dữ liệu đổi triều không hợp lệ.");
}
