var Jv = {
	version: "7.0.0",
	title: "Mặc Ngọc Cung Ký · Đại Nâng Cấp Diện Mạo, Thương Hội & Cấm Thành",
	updatedAt: "2026-12-08T13:35:00.000Z",
	notes: ["Sửa triệt để lỗi TDZ khiến Cấm Thành 12 thẻ cảnh & modal địa điểm bị rơi về bản gốc", "Sửa lỗi mờ khi Zoom Cận mặt bằng SVG viewBox sắc nét chuẩn gốc", "Nâng cấp Dung nhan kiếp này: Miễn phí 0 điểm ngay Kiếp 1, mở sửa mọi lúc, 8 mẫu/trang, Đổi tên + 6 Tông da + 8 Màu tóc + 6 Trang điểm + 8 Diện mạo mẫu", "Nâng cấp Kỳ Trân Các (+6 vật phẩm & Lồng Thú 100% trúng), Thủ Công (+4 món chế tác), Sổ Luân Hồi & đồng bộ kính lụa cho 100% modal"]
}, Yv = "camtu:last-seen-release", Xv = (e) => e.version + "@" + e.updatedAt, Zv = "<i class=\"update-dot\" aria-hidden=\"true\"></i>", Qv = (e) => {
	if (typeof e != "string" || !/^\d+(?:\.\d+){0,2}$/.test(e)) return null;
	let t = e.includes(".") ? e.split(".").map(Number) : [Math.floor(Number(e) / 100), Number(e) % 100];
	return t.every(Number.isSafeInteger) ? t : null;
}, $v = (e, t) => {
	let n = Qv(e), r = Qv(t);
	if (!n || !r) return null;
	for (let e = 0; e < 3; e++) {
		let t = (n[e] ?? 0) - (r[e] ?? 0);
		if (t) return Math.sign(t);
	}
	return 0;
};
function ey({ storage: e, release: t = Jv } = {}) {
	let n = t, r = null;
	try {
		r = e?.getItem("camtu:last-seen-release") || null;
	} catch {}
	return {
		current: () => n,
		unread() {
			if (r === Xv(n)) return !1;
			let [e, t] = String(r || "").split("@"), i = $v(e, n.version);
			return !(i === 1 || i === 0 && Date.parse(t) >= Date.parse(n.updatedAt));
		},
		markSeen() {
			if (this.unread()) {
				r = Xv(n);
				try {
					e?.setItem(Yv, r);
				} catch {}
			}
		},
		syncSeen() {
			try {
				r = e?.getItem("camtu:last-seen-release") || r;
			} catch {}
		},
		accept(e) {
			return !e || !Qv(e.version) || typeof e.updatedAt != "string" || !Number.isFinite(Date.parse(e.updatedAt)) || $v(e.version, n.version) === -1 || Date.parse(e.updatedAt) < Date.parse(n.updatedAt) || Xv(e) === Xv(n) ? !1 : (n = {
				version: e.version,
				updatedAt: e.updatedAt,
				...Array.isArray(e.notes) ? { notes: e.notes.filter((e) => typeof e == "string").slice(0, 20) } : {}
			}, !0);
		}
	};
}
