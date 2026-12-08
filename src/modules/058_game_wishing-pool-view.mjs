var vg = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]);
function yg(e, t = !1) {
	let n = og(e);
	return `<div class="wish-entry"><button class="primary full wish-open" data-action="wish-open" ${t || n ? "disabled" : ""}>Ước nguyện cầu may</button><small>${n ? `Còn ${n} tháng mới được cầu may tiếp` : "Mỗi năm một lần · 100 bạc + một trang phục / trang sức từ Tinh xảo trở lên"}</small></div>`;
}
function bg(e, { itemArt: t, page: n = 0 }) {
	let r = e.wishingPool;
	if (!r) return "";
	let i = "<img class=\"wish-cg\" src=\"assets/v136/wishing-merman.webp\" alt=\"Mỹ nam ngư hiện lên giữa hồ sen dưới ánh trăng\" width=\"1024\" height=\"1536\">", a = "<p class=\"wish-kicker\">THỦY TẠ · DUYÊN KHỞI BÊN HỒ</p><h2>Hồ Ước Nguyện</h2>", o = (e) => `<button class="subtle full" data-action="wish-leave">${e}</button>`;
	if (r.phase === "greeting") return `<section class="wish-scene">${i}<div class="wish-scene-shade"></div><div class="wish-dialogue">${a}<p class="wish-speaker">Ngư linh giữ hồ</p><p class="wish-speech">“Người hữu duyên, nàng có muốn thử vận may? Hãy gửi xuống hồ một trăm bạc cùng một món bảo vật, rồi để mặt nước trả lời.”</p><p class="wish-terms">Lễ vật: <b>100 bạc + 1 trang phục hoặc trang sức từ phẩm Tinh xảo trở lên.</b> Món đồ đã dâng sẽ mất trong mọi kết quả. Mỗi 12 tháng chỉ được cầu may một lần.</p><div class="wish-actions"><button class="primary full" data-action="wish-browse">Chọn lễ vật</button>${o("Để dịp khác")}</div></div></section>`;
	if (r.phase === "offering") {
		let r = gg(cg(e), n);
		return `<section class="wish-offerings">${a}<p class="center">Chọn một lễ vật trong tủ · Đang có <b>${e.p.silver} bạc</b></p><p class="tip">Từ phẩm Tinh xảo trở lên. Đồ đang mặc cần tháo trước; mỗi món đã dâng đều mất. Chọn đồ chưa trừ bạc.</p><div class="wish-items">${r.items.map((n) => {
			let r = sg(e, n.id);
			return `<button class="wish-item rarity-${n.rarity}" data-action="wish-select" data-id="${vg(n.id)}" ${r ? "disabled" : ""}>${t(n)}<strong>${vg(n.name)}</strong><small>${Un[n.rarity]} · ${[
				"Thường",
				"Xanh",
				"Tím",
				"Vàng"
			][n.rarity]}</small><span>${r ? "Đang mặc" : "Dâng món này + 100 bạc"}</span></button>`;
		}).join("") || "<p class=\"wish-empty\">Chưa có trang phục hoặc trang sức từ phẩm Tinh xảo trở lên. Nàng hãy mang lễ vật trở lại sau.</p>"}</div>${r.total > 3 ? _g(r, "wish-page") : ""}<div class="wish-actions">${o("Rời hồ · Không dâng lễ")}</div></section>`;
	}
	let s = M(r.item);
	if (r.phase === "confirm") {
		let n = lg(e, r.item);
		return `<section class="wish-confirm">${a}<h3 class="center">Dâng lễ cầu may?</h3><div class="wish-sacrifice-art">${t(s)}</div><h3 class="center">${vg(s.name)}</h3><p class="wish-cost">−100 bạc <span>và mất vĩnh viễn món đồ này</span></p><p class="tip">Hồ có thể trả 0, 100, 500 hoặc 1.000 bạc. Kết quả không làm thay đổi việc mất lễ vật.</p>${n ? `<p class="wish-error" role="status">${vg(n)}</p>` : ""}<div class="wish-actions"><button class="primary full" data-action="wish-confirm" ${n ? "disabled" : ""}>Ném 100 bạc và lễ vật xuống hồ</button><button class="subtle full" data-action="wish-browse">Chọn món khác</button>${o("Thôi, giữ lại lễ vật")}</div></section>`;
	}
	let c = ig.find((e) => e.id === r.receipt.outcome), l = c.silver - 100;
	return `<section class="wish-scene wish-result">${i}<div class="wish-scene-shade"></div><div class="wish-dialogue">${a}<h3>${c.title}</h3><p class="wish-speech">${c.text}</p><div class="wish-receipt"><span>Nhận được</span><strong>${c.silver ? `+${c.silver.toLocaleString("vi-VN")} bạc` : "Không có phần thưởng"}</strong><small>Bạc ${r.receipt.before.toLocaleString("vi-VN")} → ${r.receipt.after.toLocaleString("vi-VN")} (${l > 0 ? "+" : ""}${l})</small><p>Đã dâng 100 bạc và ${vg(s.name)}.</p><small>Lần cầu may tiếp theo: sau 12 tháng.</small></div><div class="wish-actions"><button class="primary full" data-action="wish-leave">Rời Hồ Ước Nguyện</button></div></div></section>`;
}
