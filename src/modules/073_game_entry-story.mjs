function av(e) {
	let t = e.p, n = t.family, r = [n.fatherJob, n.fatherGrade].filter(Boolean).join(" ");
	return [
		`Nàng xuất thân từ gia tộc của ${n.father} (${r}). Trước ngày rời nhà, mẫu thân trao lại nửa mảnh trâm mặc ngọc khắc bốn chữ "Mặc Ngọc Hồi Thanh" — di vật duy nhất còn sót sau trận hỏa hoạn bí ẩn tại Ngọc Điện mười năm trước.`,
		e.legacy.phoenixWrit === !0
			? "Mang mệnh Mặc Ngọc chiếu cửu trùng, nàng phụng chiếu nhập chủ trung cung. Cánh cửa Ngọc Điện mở ra, vừa là đỉnh vinh hoa, vừa là tâm bão của bí mật mười năm chưa lời giải."
			: t.role === "maid"
				? "Hôm nay nàng bước qua cửa son với thân phận cung nữ. Dưới mái ngói thanh hoa tĩnh lặng ấy, từng bước đi của nàng sẽ dần vén màn bí mật Ngọc Tỷ Mặc Long và viết lại vận mệnh chính mình."
				: "Hôm nay nàng tiến cung dự kỳ tuyển tú giữa kinh thành phồn hoa. Mang theo mảnh trâm mặc ngọc cùng lời dặn phụ mẫu, ván cờ định mệnh của nàng chính thức khai cuộc."
	];
}
function ov(e) {
	return !e.intro || !e.p.alive || e.entryStory ? { error: "Thân phận đã được nhận." } : (e.entryStory = {
		step: 0,
		background: As(e.p)
	}, { ok: !0 });
}
function sv(e) {
	return !e.entryStory || !e.intro ? { error: "Không có câu chuyện nhập cung đang chờ." } : e.entryStory.step === 0 ? (e.entryStory.step = 1, { ok: !0 }) : (e.entryStory = null, {
		ok: !0,
		finished: !0
	});
}
function cv(e) {
	let t = e.entryStory;
	if (t != null && (!e.intro || !e.p.alive || ![0, 1].includes(t.step) || !Object.hasOwn(js, t.background) || t.background !== As(e.p) || e.exam)) throw Error("Câu chuyện nhập cung không hợp lệ.");
}
