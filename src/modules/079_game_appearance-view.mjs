var Uv = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]), Wv = (e) => e === null ? "none" : e;
function Gv(e, t = 0) {
	let n = e === "vipFace" ? Lv : Pv.find((t) => t.key === e) || Pv[0], r = Math.ceil(n.options.length / 8), i = Math.max(0, Math.min(r - 1, Math.floor(Number(t) || 0)));
	return {
		current: n,
		index: i,
		count: r,
		options: n.options.slice(i * 8, (i + 1) * 8)
	};
}
function Kv(e, t, n, { character: r, page: i = 0 }) {
	if (!t) return "";
	let { current: a, index: o, count: s, options: c } = Gv(n, i), l = a.key === "vipFace", u = Tr(t.look.vipFace), d = Rv(t), f = e.legacy.points >= d, p = zv(e, t), m = a.key === "front" ? "head" : "portrait", h = (e) => {
		let n = {
			...t.look,
			[a.key]: e.id
		};
		return !l && a.key !== "front" && delete n.vipFace, n;
	};
	return `<div class="appearance-heading"><span class="eyebrow">LUÂN HỒI · DUNG NHAN</span><h2>Dung nhan kiếp này</h2></div>
 <div class="appearance-preview"><div class="appearance-mirror">${r(t.look, m)}</div><div class="appearance-summary"><strong>${Uv(e.p.name)}</strong><p>Đang có <b>${e.legacy.points}</b> điểm luân hồi</p><span class="appearance-price">Miễn phí · Mặc Ngọc Họa Nhan</span><small>${u ? "Mặt VIP · " + Uv(u.name) : "Tự phối ngũ quan"}<br>Thử mẫu không mất điểm.</small></div></div>
 <div class="appearance-tools"><button type="button" class="appearance-random" data-action="appearance-random"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="1.6"/><g fill="currentColor"><circle cx="8" cy="8" r="1.5"/><circle cx="16" cy="8" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="8" cy="16" r="1.5"/><circle cx="16" cy="16" r="1.5"/></g></svg>Ngẫu nhiên</button><button type="button" class="appearance-vip ${l ? "selected" : ""}" data-action="appearance-tab" data-id="vipFace" aria-pressed="${l}"><span aria-hidden="true">♛</span> Mặt VIP <small>32 mẫu</small></button></div>
 <div class="appearance-tabs" role="group" aria-label="Chọn phần diện mạo">${Pv.map((e) => `<button type="button" data-action="appearance-tab" data-id="${e.key}" aria-pressed="${e.key === a.key}" class="${e.key === a.key ? "selected" : ""}">${e.name}</button>`).join("")}</div>
 <div class="appearance-options" role="group" aria-label="${a.name}">${c.map((e) => {
		let n = (t.look[a.key] ?? null) === e.id && (!u || l || a.key === "front");
		return `<button type="button" class="appearance-option ${n ? "selected" : ""}" data-action="appearance-pick" data-part="${a.key}" data-id="${Wv(e.id)}" aria-label="${Uv(e.name)}" aria-pressed="${n}"><span class="appearance-option-art" aria-hidden="true">${r(h(e), m)}</span><span>${Uv(e.name)}</span>${n ? "<i aria-hidden=\"true\">✓</i>" : ""}</button>`;
	}).join("")}${"<span class=\"appearance-option-placeholder\" aria-hidden=\"true\"></span>".repeat(Math.max(0, 8 - c.length))}</div>
 <div class="appearance-pagination" aria-label="Chuyển trang diện mạo"><button type="button" data-action="appearance-page" data-id="${o - 1}" aria-label="Trang trước" ${o === 0 ? "disabled" : ""}><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M27 16H5M15 6 5 16l10 10"/></svg></button><span>${Uv(a.name)} · ${o + 1}/${s}</span><button type="button" data-action="appearance-page" data-id="${o + 1}" aria-label="Trang sau" ${o === s - 1 ? "disabled" : ""}><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 16h22M17 6l10 10-10 10"/></svg></button></div>
 <p class="appearance-note">${l ? "32 khuôn mặt có sẵn makeup. NPC và kiếp mới có thể nhận ngẫu nhiên miễn phí." : "Miễn phí tùy biến mọi lúc (kể cả 32 Mặt VIP, Tông da, Màu tóc & Trang điểm)."}</p>
 <p class="appearance-note appearance-balance" role="status">${f ? p ? `Xác nhận xong còn ${e.legacy.points - d} điểm luân hồi.` : "Chọn mẫu bên trên để thay đổi diện mạo." : `Cần thêm ${d - e.legacy.points} điểm để xác nhận.`}</p>
 <div class="choices"><button type="button" class="primary full" data-action="appearance-apply" ${!f || !p ? "disabled" : ""}>Xác nhận diện mạo mới</button><button type="button" class="subtle full" data-action="appearance-cancel">Đóng bảng</button></div>`;
}
