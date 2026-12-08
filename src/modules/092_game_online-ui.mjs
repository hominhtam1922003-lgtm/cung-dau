var zy = (e) => String(e ?? "").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]);
function By(e, t = !1) {
	return `<div class="settings-menu"><nav class="online-menu" aria-label="Menu trò chơi"><button data-action="guide"><span aria-hidden="true">?</span><div><strong>Cách chơi</strong><small>Hướng dẫn & phẩm cấp</small></div><b aria-hidden="true">›</b></button><button data-action="online-account"><span aria-hidden="true">♙</span><div><strong>Tài khoản</strong><small>${e.user ? "@" + zy(e.user.username) + " · Quản lý đăng nhập" : "Đăng nhập / Tạo tài khoản"}</small></div><b aria-hidden="true">›</b></button><button data-action="online-leaderboard"><span aria-hidden="true">♛</span><div><strong>Bảng Quyền Lực</strong><small>Top Địa Vị · Top Thời Gian · Top Hoa Khôi</small></div><b aria-hidden="true">›</b></button><button data-action="online-stats"><span aria-hidden="true">✦</span><div><strong>Thông số</strong><small>Tài khoản, khách và các kiếp đã kết thúc</small></div><b aria-hidden="true">›</b></button><button class="update-anchor" data-action="online-updates" aria-label="Thông báo cập nhật${t ? " · Có cập nhật mới" : ""}">${t ? Zv : ""}<span aria-hidden="true">◷</span><div><strong>Thông báo cập nhật</strong><small>Phiên bản và lần cập nhật gần nhất</small></div><b aria-hidden="true">›</b></button><button data-action="online-donate"><span aria-hidden="true">❖</span><div><strong>Giao diện &amp; Tiện ích</strong><small>Chủ đề Thanh Hoa / Hắc Kim · 3 Ô lưu · Phím tắt</small></div><b aria-hidden="true">›</b></button></nav><p class="cloud-status" role="status">${zy(e.status)}</p></div>`;
}
function Vy(e) {
	let t = e.conflict;
	if (!t) return "";
	let n = (e) => e ? new Intl.DateTimeFormat("vi-VN", {
		timeZone: "Asia/Ho_Chi_Minh",
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23"
	}).format(new Date(e)) : "Chưa ghi nhận thời điểm", r = (e, t, r, i) => t ? `<article><h3>${e}</h3><strong>${zy(t.name)}</strong><span>${zy(t.rank)}</span><span>${Math.floor(t.ageMonths / 12)} tuổi${t.ageMonths % 12 ? " " + t.ageMonths % 12 + " tháng" : ""}</span><span>Kiếp ${t.life} · Đã chơi ${t.months} tháng</span><small>${t.alive ? "Đang chơi" : "Đã kết thúc kiếp"}</small><small>Lưu: ${zy(n(t.savedAt))}</small>${i ? "<small class=\"save-older\">Tiến trình cũ hơn bản còn lại</small>" : ""}<button class="primary full" data-action="${r}" aria-label="Dùng bản ${e.toLowerCase()}">Dùng bản này</button></article>` : "<article><h3>" + e + "</h3><p>Chưa có bản lưu.</p></article>";
	return `<section class="save-comparison" aria-label="Đối chiếu hai bản lưu"><p>Chọn bản muốn tiếp tục. Bản còn lại sẽ ngừng dùng và được giữ dự phòng.</p><div class="save-options">${r("Trên máy này", t.local, "cloud-keep-local", t.localOlder)}${r("Online", t.remote, "cloud-choose-online", t.remoteOlder)}</div></section>`;
}
function Hy(e, t = !1) {
	let n = `<div class="section-title"><h2>${e.user ? "Tài khoản" : t ? "Tạo tài khoản" : "Đăng nhập"}</h2></div>${e.user ? `<p class="account-name">@${zy(e.user.username)}</p><p class="cloud-status" role="status">${zy(e.status)}</p>${Vy(e)}<button class="primary full" data-action="cloud-save">${e.blocked ? "Kiểm tra đồng bộ" : "Lưu ngay"}</button>${!e.conflict && (e.pending || e.blocked) ? "<button class=\"subtle full\" data-action=\"cloud-check\">Đối chiếu hai bản lưu</button>" : ""}${e.conflict ? "" : "<button class=\"subtle full\" data-action=\"cloud-reload\">Tải bản online mới nhất</button><p class=\"footnote\">Game tự ưu tiên tiến trình mới hơn và giữ bản còn lại dự phòng. Chỉ cần đối chiếu khi chưa xác định được bản mới hơn.</p>"}${e.conflict ? "" : "<button class=\"subtle full\" data-action=\"account-logout\">Đăng xuất</button>"}${e.needsAuth && !e.conflict ? "<button class=\"primary full\" data-action=\"account-reauth\">Đăng nhập lại</button>" : ""}` : `<form id="account-form" data-register="${t}"><label>Tên đăng nhập<input name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" inputmode="text" pattern="[A-Za-z0-9_]{3,24}" minlength="3" maxlength="24" required placeholder="Ví dụ: ngoclan_01"></label><label>Mật khẩu<input name="password" type="password" autocomplete="${t ? "new-password" : "current-password"}" minlength="6" maxlength="64" required placeholder="6–64 ký tự"></label>${t ? "<label>Nhập lại mật khẩu<input name=\"confirmation\" type=\"password\" autocomplete=\"new-password\" minlength=\"6\" maxlength=\"64\" required></label>" : ""}<p class="footnote">${t ? e.loadError ? "Tài khoản mới sẽ bắt đầu một kiếp riêng. Bản lưu cũ trên thiết bị vẫn được giữ nguyên. Hãy ghi nhớ tên và mật khẩu; hiện chưa có khôi phục qua email." : "Kiếp đang chơi và thành tích vô danh sẽ được chuyển vào tài khoản mới. Hãy ghi nhớ tên và mật khẩu; hiện chưa có khôi phục qua email." : "Khách vô danh vẫn được ghi danh trên Bảng Quyền Lực. Tiến trình khách lưu tại trình duyệt; đăng nhập để đồng bộ tiến trình giữa các thiết bị."}</p><p class="account-error" role="alert"></p><button class="primary full" type="submit">${t ? "Tạo tài khoản & Lưu tiến trình" : "Đăng nhập"}</button></form><button class="subtle full" data-action="${t ? "account-login-mode" : "account-register-mode"}">${t ? "Đã có tài khoản · Đăng nhập" : "Chưa có tài khoản · Tạo ngay"}</button>`}<button class="text-button full" data-action="settings">← Menu</button>`;
	return e.loadError ? n.replace(/<button[^>]+data-action="settings"[^>]*>[^<]*<\/button>/g, "") : n;
}
var Uy = (e) => `${Math.floor(e / 12)} tuổi${e % 12 ? " " + e % 12 + " tháng" : ""}`, Wy = (e) => (e.guest ? "" : "@") + zy(e.username);
function Gy(e, t, n = !1) {
	return `<div class="${n ? "power-avatar" : "power-avatar-small"}"><div class="power-portrait-clip">${t(e.appearance, "portrait", "power-portrait")}</div>${n ? "<img class=\"power-frame\" src=\"assets/ranking-v48/imperial-frame.webp\" alt=\"\" width=\"512\" height=\"512\">" : ""}</div>`;
}
function Ky(e, t, n = "status", { loading: r = !1, error: i = "" } = {}) {
	let a = n === "longevity", o = n === "fashion", s = (e.entries || []).filter((e) => hy(e.ageMonths) && (!a || e.completed === !0)).slice(0, 10), c = (e) => o ? `<b class="collection-score">${e.fashionWins || 0}</b><span class="collection-caption">lần hoa khôi</span><span class="power-age">${Uy(e.ageMonths)}</span>` : a ? `<b class="power-rank">${Uy(e.ageMonths)}</b>` : `<b class="power-rank">${zy(e.rank)}</b><span class="power-age">${Uy(e.ageMonths)}</span>`, l = o ? "Nhiều lần đoạt hoa khôi hơn đứng trước. Cùng số lần, người đạt thành tích khi nhỏ tuổi hơn đứng trước." : a ? "Chỉ xếp hạng các kiếp đã kết thúc. Nhân vật sống lâu hơn đứng trước." : "Phẩm vị cao hơn đứng trước. Cùng bậc, người đạt chức khi trẻ hơn đứng trước.";
	return `<section class="leaderboard-shell"><div class="section-title"><h2>Bảng Quyền Lực</h2></div><div class="power-tabs" role="tablist" aria-label="Chọn bảng xếp hạng">${[
		["status", "Top Địa Vị"],
		["longevity", "Top Thời Gian"],
		["fashion", "Top Hoa Khôi"]
	].map(([e, t]) => `<button data-action="leaderboard-tab" data-id="${e}" role="tab" id="power-tab-${e}" aria-selected="${e === n}" aria-controls="power-ranking-panel" class="${e === n ? "selected" : ""}">${t}</button>`).join("")}</div><p class="power-reset-notice"><strong>${py}</strong><small>Giờ Việt Nam</small></p><p class="power-intro">${l}</p><div id="power-ranking-panel" role="tabpanel" aria-labelledby="power-tab-${n}" aria-busy="${r}">${i ? `<p class="tip" role="alert">${zy(i)}</p><button class="primary full" data-action="online-leaderboard">Thử lại</button>` : r ? "<p class=\"center\" role=\"status\">Đang tải bảng xếp hạng…</p>" : s.length ? `<div class="power-podium">${s.slice(0, 3).map((e, n) => `<article class="power-top top-${n + 1}" aria-label="Hạng ${n + 1}: ${zy(e.name)}"><span class="top-medal">TOP ${n + 1}</span>${Gy(e, t, !0)}<strong>${zy(e.name)}</strong><small class="power-owner">${Wy(e)}</small><div class="power-score">${c(e)}</div><span class="power-life">Kiếp ${e.life}</span></article>`).join("")}</div><ol class="power-list" start="4">${s.slice(3).map((e, n) => `<li><b class="power-number">${n + 4}</b>${Gy(e, t)}<div class="power-person"><strong>${zy(e.name)}</strong><small>${Wy(e)}</small><span>Kiếp ${e.life}</span></div><div class="power-row-score">${c(e)}</div></li>`).join("")}</ol>` : `<div class="empty">${o ? "Chưa có hoa khôi được ghi danh. Đoạt hoa khôi trong Lễ hội thời trang cung đình để lên bảng." : a ? "Chưa có kiếp nào được xếp hạng trong kỳ này." : "Chưa có nhân vật được ghi danh. Khách vô danh cũng được xếp hạng."}</div>`}</div><p class="footnote">${o ? "Tính số lần đoạt hoa khôi trong từng kiếp; tuổi hiển thị là tuổi ghi danh khi đã đủ điều kiện." : a ? "Tính tuổi thực tế khi hết kiếp theo năm và tháng. Cùng số tháng, kiếp ghi nhận trước đứng trên." : "Giữ phẩm vị cao nhất ghi nhận trong ngày của mỗi kiếp, kể cả khi bị giáng chức. Các danh hiệu Tứ phi cùng một bậc."} Thành tích của khách được chuyển sang tài khoản khi đăng ký, không ghi trùng.</p></section>`;
}
function qy(e) {
	return `<div class="section-title"><h2>Thông số toàn game</h2></div><div class="online-stat"><span>Tài khoản đã đăng ký</span><b>${Number(e.accounts || 0).toLocaleString("vi-VN")}</b></div><div class="online-stat"><span>Khách vô danh đã chơi</span><b>${Number(e.guests || 0).toLocaleString("vi-VN")}</b></div><div class="online-stat"><span>Tổng số kiếp đã kết thúc</span><b>${Number(e.lifetimes || 0).toLocaleString("vi-VN")}</b></div><p class="footnote">Chỉ cộng kiếp đã kết thúc của cả tài khoản và khách vô danh, ghi nhận từ khi bật bộ đếm. Kiếp đang chơi chưa tính. Tải lại trang hoặc tạo tài khoản từ khách không cộng trùng. Khách được nhận diện theo trình duyệt; xóa dữ liệu hoặc đổi trình duyệt có thể được tính là khách mới.</p>`;
}
function Jy() {
	return `<div class="camtu-studio-panel" data-camtu-studio><div class="section-title"><h2>Giao diện &amp; Tiện ích</h2><p>Tùy biến trải nghiệm Mặc Ngọc Cung Ký (Offline Độc Lập).</p></div><div class="camtu-studio-mount">Đang nạp bảng điều khiển…</div></div>`;
}
function Yy(e = Jv) {
	let t = new Date(e.updatedAt), n = new Intl.DateTimeFormat("vi-VN", {
		timeZone: "Asia/Ho_Chi_Minh",
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23"
	}).format(t);
	return `<div class="section-title"><h2>Thông báo cập nhật</h2></div><dl class="release-info"><div><dt>Phiên bản</dt><dd>Ver ${zy(e.version)}</dd></div><div><dt>Cập nhật gần nhất</dt><dd><time datetime="${zy(e.updatedAt)}">${zy(n)}</time><small>Giờ Việt Nam</small></dd></div></dl>${Array.isArray(e.notes) && e.notes.length ? `<section class="release-notes"><h3>${zy(e.title || "Nội dung cập nhật")}</h3><ul>${e.notes.map((e) => `<li>${zy(e)}</li>`).join("")}</ul></section>` : ""}<p class="release-reopen">(vui lòng mở lại trò chơi để áp dụng)</p><button class="text-button full" data-action="settings">← Menu</button>`;
}
