function jt(e, t) {
	return t?.id === "player" ? e.p : e.npcs?.find((e) => e.id === (t?.sourceId ?? t?.id)) || t;
}
var Mt = (e) => e?.role === "maid" || e?.roleClass === "service" || !e?.roleClass && (Ct.includes(e?.role) || /^(Cung nhân|Nữ quan)\b/u.test(e?.role || "")), Nt = (e) => ["candidate", "consort"].includes(e?.role) || ["candidate", "consort"].includes(e?.roleClass), Pt = (e) => Number.isFinite(e?.ageMonths) ? e.ageMonths : Number.isFinite(e?.age) ? e.age * 12 : null, Ft = (e) => e.charAt(0).toLocaleUpperCase("vi") + e.slice(1);
function It(e, t) {
	let n = Mt(e) && Nt(t), r = t?.courtRank ?? t?.rank ?? -1, i = Pt(e), a = Pt(t), o = Nt(e) && Mt(t), s = n ? (t?.role === "consort" || t?.roleClass === "consort") && r >= 6 ? "nương nương" : "tiểu chủ" : o ? "ngươi" : i === null || a === null ? "nàng" : a > i ? "tỷ" : a < i ? "muội" : "bạn", c = n ? "nô tỳ" : "ta";
	return {
		formal: n,
		you: s,
		self: c,
		together: n ? `${c} và ${s}` : "chúng ta"
	};
}
var Lt = (e, t) => It(jt(e, t), e.p);
function Rt(e, t, n) {
	let r = It(e, t);
	return n.replace(/\{(self|Self|you|You|together|Together)\}/g, (e, t) => {
		let n = r[t.toLowerCase()];
		return t[0] === t[0].toUpperCase() ? Ft(n) : n;
	});
}
var zt = (e, t, n) => Rt(jt(e, t), e.p, n), Bt = new Map([
	["Hôm nay được trò chuyện cùng nàng, lòng ta cũng nhẹ nhõm hơn.", "Hôm nay được trò chuyện cùng {you}, lòng {self} cũng nhẹ nhõm hơn."],
	["Ta nghe hoa trong vườn vừa nở. Mong những ngày tới của chúng ta đều bình an.", "{Self} nghe hoa trong vườn vừa nở. Mong những ngày tới của {together} đều bình an."],
	["Hương trà thanh nhã thật. Hôm nào chúng ta cùng ngồi uống một chén nhé.", "Hương trà thanh nhã thật. Đa tạ {you} đã ban trà cho {self}."],
	["Tự tay sao trà, ủ hương, hẳn đã tốn nhiều công sức. Ta sẽ trân trọng.", "Đa tạ {you} đã tự tay sao trà, ủ hương. {Self} nhất định sẽ trân trọng."],
	["Của cải mất rồi còn có thể làm lại. Chỉ cần người bình an, chúng ta sẽ qua được chuyện này.", "Của cải mất rồi còn có thể làm lại. Chỉ cần {you} bình an, {together} sẽ qua được chuyện này."],
	["Đêm nay cứ sang chỗ ta nghỉ. Một mình chịu đựng mãi cũng mệt, có ta ở đây rồi.", "Đêm nay {you} cứ sang chỗ {self} nghỉ. Một mình chịu đựng mãi cũng mệt, có {self} ở đây rồi."],
	["Đừng tự trách nữa. Vật ngoài thân rồi sẽ có, nàng hãy chăm sóc mình trước.", "Đừng tự trách nữa. Vật ngoài thân rồi sẽ có, xin {you} chăm sóc mình trước."],
	["Ta nghe tin liền đến. Có điều gì cần giúp, nàng cứ nói với ta.", "{Self} nghe tin liền đến. Có điều gì cần giúp, {you} cứ nói với {self}."],
	["Phía trước còn gian nan, sẽ có lúc dùng đến.", "Phía trước còn gian nan, {you} sẽ có lúc dùng đến."],
	["Dung mạo có đổi, tình tỷ muội của chúng ta vẫn còn. Hãy giữ lấy 50 bạc này để dưỡng thương.", "Dung mạo có đổi, tình tỷ muội giữa {self} và {you} vẫn còn. Xin {you} giữ lấy 50 bạc này để dưỡng thương."]
]);
function Vt(e, t, n) {
	if (!Lt(e, t).formal) return n;
	let r = Bt.get(n);
	return !r && /^Ta nhận hộp trà này\. Cảm ơn tâm ý của (tỷ|muội|bạn)\.$/u.test(n) && (r = "{Self} xin nhận hộp trà này. Đa tạ tâm ý của {you}."), !r && /^Hôm nay ta không có tâm tình, thứ này (tỷ|muội|bạn) mang về đi$/u.test(n) && (r = "Xin {you} thứ lỗi, hôm nay lòng {self} không yên, đành xin phép gửi lại hộp trà này"), r ? zt(e, t, r) : n;
}
