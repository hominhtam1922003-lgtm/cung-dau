import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const MOD_DIR = path.join(ROOT, 'src', 'modules');

function editMod(file, fn) {
  const full = path.join(MOD_DIR, file);
  const before = fs.readFileSync(full, 'utf8');
  const after = fn(before);
  fs.writeFileSync(full, after, 'utf8');
  console.log(`Patched ${file} (changed=${before !== after})`);
}

// 1. Release Info -> v7.0.0 Universal Diversity, Sharp Zoom & TDZ Fix Edition
editMod('081_game_release-info.mjs', (s) =>
  s
    .replace(/version:\s*"[^"]+"/, 'version: "7.0.0"')
    .replace(/title:\s*"[^"]+"/, 'title: "Mặc Ngọc Cung Ký · Đại Nâng Cấp Diện Mạo, Thương Hội & Cấm Thành"')
    .replace(/updatedAt:\s*"[^"]+"/, 'updatedAt: "2026-12-08T13:35:00.000Z"')
    .replace(/notes:\s*\[[^\]]*\]/, 'notes: ["Sửa triệt để lỗi TDZ khiến Cấm Thành 12 thẻ cảnh & modal địa điểm bị rơi về bản gốc", "Sửa lỗi mờ khi Zoom Cận mặt bằng SVG viewBox sắc nét chuẩn gốc", "Nâng cấp Dung nhan kiếp này: Miễn phí 0 điểm ngay Kiếp 1, mở sửa mọi lúc, 8 mẫu/trang, Đổi tên + 6 Tông da + 8 Màu tóc + 6 Trang điểm + 8 Diện mạo mẫu", "Nâng cấp Kỳ Trân Các (+6 vật phẩm & Lồng Thú 100% trúng), Thủ Công (+4 món chế tác), Sổ Luân Hồi & đồng bộ kính lụa cho 100% modal"]')
    .replaceAll('palace:last-seen-release', 'camtu:last-seen-release')
);

// 1c. Patch 078_game_fashion-festival-view.mjs -> Free Appearance (0 pts) & Open Anytime!
editMod('078_game_fashion-festival-view.mjs', (s) => {
  let out = s;
  out = out.replace(
    'Rv = (e) => Tr(e?.look?.vipFace) ? 5 : 3;',
    'Rv = () => 0;'
  );
  out = out.replace(
    'if (!e.intro || !e.p.alive) return null;',
    'if (!e.p?.alive) return null;'
  );
  out = out.replace(
    'if (!e.intro || !e.p.alive) return { error: "Chỉ được tự phối diện mạo khi tạo nhân vật mới." };',
    'if (!e.p?.alive) return { error: "Kiếp này đã kết thúc." };'
  );
  return out;
});

// 1d. Patch 079_game_appearance-view.mjs -> 8 options/page (4x2) & Free Copy
editMod('079_game_appearance-view.mjs', (s) => {
  let out = s;
  out = out.replace('Math.ceil(n.options.length / 4)', 'Math.ceil(n.options.length / 8)');
  out = out.replace('n.options.slice(i * 4, (i + 1) * 4)', 'n.options.slice(i * 8, (i + 1) * 8)');
  out = out.replace('4 - c.length', 'Math.max(0, 8 - c.length)');
  out = out.replace('${d} điểm / lần xác nhận', 'Miễn phí · Mặc Ngọc Họa Nhan');
  out = out.replace('<small>5 điểm</small>', '<small>32 mẫu</small>');
  out = out.replace('Xác nhận diện mạo · ${d} điểm', 'Xác nhận diện mạo mới');
  out = out.replace('Quay lại · Không dùng điểm', 'Đóng bảng');
  out = out.replace(
    'Tự phối: 3 điểm. Chọn Mặt VIP: 5 điểm. Không thay đổi chỉ số nhân vật.',
    'Miễn phí tùy biến mọi lúc (kể cả 32 Mặt VIP, Tông da, Màu tóc & Trang điểm).'
  );
  return out;
});

// 1b. Rewrite 073_game_entry-story.mjs opening prologue into original Mặc Ngọc Cung Ký premise
editMod('073_game_entry-story.mjs', (s) => {
  return s.replace(
    /function av\(e\) \{[\s\S]*?\n\}/,
    `function av(e) {
\tlet t = e.p, n = t.family, r = [n.fatherJob, n.fatherGrade].filter(Boolean).join(" ");
\treturn [
\t\t\`Nàng xuất thân từ gia tộc của \${n.father} (\${r}). Trước ngày rời nhà, mẫu thân trao lại nửa mảnh trâm mặc ngọc khắc bốn chữ "Mặc Ngọc Hồi Thanh" — di vật duy nhất còn sót sau trận hỏa hoạn bí ẩn tại Ngọc Điện mười năm trước.\`,
\t\te.legacy.phoenixWrit === !0
\t\t\t? "Mang mệnh Mặc Ngọc chiếu cửu trùng, nàng phụng chiếu nhập chủ trung cung. Cánh cửa Ngọc Điện mở ra, vừa là đỉnh vinh hoa, vừa là tâm bão của bí mật mười năm chưa lời giải."
\t\t\t: t.role === "maid"
\t\t\t\t? "Hôm nay nàng bước qua cửa son với thân phận cung nữ. Dưới mái ngói thanh hoa tĩnh lặng ấy, từng bước đi của nàng sẽ dần vén màn bí mật Ngọc Tỷ Mặc Long và viết lại vận mệnh chính mình."
\t\t\t\t: "Hôm nay nàng tiến cung dự kỳ tuyển tú giữa kinh thành phồn hoa. Mang theo mảnh trâm mặc ngọc cùng lời dặn phụ mẫu, ván cờ định mệnh của nàng chính thức khai cuộc."
\t];
}`
  );
});

// 2. Patch 095_game_dom-update.mjs so nb() cleanly ignores data-camtu-ui & data-camtu-preserve nodes!
editMod('095_game_dom-update.mjs', (s) => {
  let out = s;
  if (!out.includes('data-camtu-preserve')) {
    out = out.replace(
      'if (e.nodeType !== 1 || e.hasAttribute("data-look")',
      'if (e.nodeType !== 1 || e.hasAttribute("data-camtu-preserve") || e.hasAttribute("data-look")'
    );
  }
  if (!out.includes('data-camtu-ui')) {
    out = out.replace(
      'let n = [...e.childNodes], r = [...t.childNodes];',
      'let n = [...e.childNodes].filter((x) => !(x.nodeType === 1 && x.hasAttribute("data-camtu-ui"))), r = [...t.childNodes];'
    );
  }
  return out;
});

// 3. Patch 012_game_inventory.mjs for optional "Mặc Tự Do" toggle
editMod('012_game_inventory.mjs', (s) => {
  let out = s;
  if (!out.includes('camtu-free-wear')) {
    out = out.replace(
      'var vr = (e, t) => e.role !== "maid" ||',
      'var vr = (e, t) => localStorage.getItem("camtu-free-wear") === "1" || e.role !== "maid" ||'
    );
    out = out.replace(
      'function yr(e, t) {\n\treturn vr(e, t)',
      'function yr(e, t) {\n\tif (localStorage.getItem("camtu-free-wear") === "1") return "";\n\treturn vr(e, t)'
    );
  }
  return out;
});

for (const f of ['087_game_ranking-client.mjs', '091_game_online-client.mjs', '106_game_new-year-view.mjs']) {
  editMod(f, (s) => s.replaceAll('phoenix-', 'camtu-'));
}

editMod('092_game_online-ui.mjs', (s) => {
  let out = s.replace(
    /<button data-action="online-donate">[\s\S]*?<\/a>/,
    `<button data-action="online-donate"><span aria-hidden="true">❖</span><div><strong>Giao diện &amp; Tiện ích</strong><small>Ngọc Lụa / Dạ Yến · Chế độ chơi · 3 Ô lưu</small></div><b aria-hidden="true">›</b></button>`
  );
  out = out.replace(
    /function Jy\(\)\s*\{[\s\S]*?\n\}/,
    `function Jy() {
\treturn \`<div class="camtu-studio-panel" data-camtu-studio><div class="section-title"><h2>Giao diện &amp; Tiện ích</h2><p>Tùy biến trải nghiệm Mặc Ngọc Cung Ký (Offline Độc Lập).</p></div><div class="camtu-studio-mount">Đang nạp bảng điều khiển…</div></div>\`;
}`
  );
  return out;
});

const NEW_MW = `function Mw() {
\tlet e = q.p, n = z_(e.months);
\tlet orbs = Array.from({ length: 5 }, (_, idx) => \`<i class="vn-orb \${idx < e.actions ? "on" : "off"}"></i>\`).join("");
\treturn \`<header class="topbar vn-hud-top" aria-label="Thanh trạng thái nhân vật"><div class="vn-hud-left">\${K(V(e.appearance, "avatar") + \`<span class="vn-id-copy"><span class="vn-id-top"><small class="life-number">KIẾP \${q.legacy.lives}</small><strong class="character-name">\${G(e.name)}</strong></span><small class="character-status">\${G(R(e))} · \${Js(e)}</small></span>\`, "profile", "identity vn-crest")}<div class="vn-date-pill"><b>\${n.label}</b><span>N\${Math.floor(e.months / 12) + 1} · T\${e.months % 12 + 1}</span></div>\${K("Nhật ký", "journal", "vn-icon-pill vn-journal-open", 'aria-label="Mở nhật ký toàn kiếp"')}</div><div class="vn-hud-right"><span class="vn-pill vn-stamina" aria-label="\${e.actions} trên 5 thể lực"><span class="vn-orbs">\${orbs}</span><b>\${e.actions}/5</b></span><span class="vn-pill vn-silver" aria-label="\${e.silver} bạc">\${IC("coin")} <b>\${e.silver}</b></span><span class="vn-pill vn-envy \${e.envy >= 50 ? "high" : ""}">Đố kỵ <b>\${e.envy}</b></span><button type="button" class="vn-icon-pill camtu-theme-btn" data-camtu-theme-toggle aria-label="Đổi chủ đề Ngọc Lụa / Dạ Yến">☀ Ngọc Lụa</button><div class="header-buttons vn-icon-group">\${K(IC("hourglass") + \`<span class="point-count">\${q.legacy.points}</span>\`, "legacy", "vn-icon-btn point-link", \`aria-label="Sổ luân hồi · \${q.legacy.points} điểm"\`)}\${K(IC("settings") + (zC.unread() ? Zv : ""), "settings", "vn-icon-btn update-anchor", \`aria-label="Menu tài khoản và cài đặt\${zC.unread() ? " · Có cập nhật mới" : ""}"\`)}\${K("<span aria-hidden=\\"true\\">♫</span>", "music-toggle", "vn-icon-btn music-toggle", "aria-label=\\"Bật hoặc tắt nhạc nền\\"")}</div></div></header>\`;
}`;

const NEW_NW = `function Nw() {
\tlet t = N(q);
\tconst dock = (act, label, ico) => K(\`<span class="vn-dock-ico">\${ico}</span><span>\${label}</span>\`, act, "nav-button vn-dock-btn " + (mw === act ? "active" : ""), \`aria-current="\${mw === act ? "page" : "false"}"\`);
\tconst iHome = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 11 12 3l9 8M5.5 10v10h13V10M9.5 20v-6h5v6"/></svg>';
\tconst iMap = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20V6.5Zm6-2.5v13.5m6-11V20"/></svg>';
\tconst iBag = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 8h14l1.5 12H3.5L5 8Zm3.5 0V6a3.5 3.5 0 0 1 7 0v2"/></svg>';
\tconst iPpl = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M16.5 6.5a2.6 2.6 0 0 1 0 5.2m1.5 2.3a4.3 4.3 0 0 1 3 4"/></svg>';
\tconst iShop = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 9h16l-1 11H5L4 9Zm2-5h12l2 5H4l2-5Z"/></svg>';
\tconst iHub = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3 3V4Zm0 14h14"/></svg>';
\tconst iCam = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6H8l1.6-2h4.8L16 6h1.5A2.5 2.5 0 0 1 20 8.5v9A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-9Z"/><circle cx="12" cy="12.5" r="3"/></svg>';
\treturn \`<nav class="bottom-nav vn-dock" aria-label="Điều hướng Ngọc Điện">\${dock("home", "Chính Điện", iHome)}\${dock("map", "Cấm Thành", iMap)}\${dock("bag", "Tủ Y Phục", iBag)}\${dock("people", "Quan Hệ", iPpl)}\${t ? "" : K(\`<span class="vn-dock-ico">\${iShop}</span><span>Kỳ Trân</span>\`, "shop", "vn-dock-btn")}<span class="vn-dock-sep"></span><button type="button" class="vn-dock-btn vn-exp-btn" data-camtu-exp="hub"><span class="vn-dock-ico">\${iHub}</span><span>Đại Điển ✦</span></button><button type="button" class="vn-dock-btn vn-photo-dock" data-camtu-photo-open><span class="vn-dock-ico">\${iCam}</span><span>Họa Ảnh</span></button></nav>\`;
}`;

// Activity hints & keycaps rendered NATIVELY inside Lw() so nb() NEVER fights with JS DOM wrapping!
const NEW_LW = `function Lw() {
\tlet e = q.p, t = N(q), n = z_(e.months);
\tconst HINTS = {
\t\t"Lễ nghi": "Dung mạo ++ · Uy danh",
\t\t"Đọc sách": "Trí tuệ ++ · Dung mạo -1",
\t\t"Tài nghệ": "Tài nghệ ++",
\t\t"Đối đáp": "Hoạt ngôn ++",
\t\t"Y quan": "Sức khỏe +22 · -15 bạc",
\t\t"Nhận việc": "Công trạng ++ · Ác -",
\t\t"Lập danh": "Uy danh ++",
\t\t"Dâng công": "Ân điển ++ · Khấu kiến",
\t\t"Tĩnh tâm": "Sức khỏe + · Giảm đố kỵ",
\t\t"Khâu vá": "Kiếm bạc · Thủ công",
\t\t"Cầu phúc": "Thiện + · May mắn"
\t};
\tconst allStats = [...mi[0], ...mi[1]];
\tlet statCards = allStats.map(([k, lbl]) => \`<div class="rail-stat vn-stat-pill" data-stat-key="\${k}"><span>\${lbl}</span><b>\${e.stats[k] === void 0 ? e[k] : Zs(q, k)}</b></div>\`).join("");
\tlet actBtn = (id, label, action = "activity", illus = id, idx = 0) => {
\t\tconst hint = HINTS[label] || "1 thể lực";
\t\treturn K(\`<span class="vn-chibi-wrap"><img src="\${NC("assets/chibi/" + illus + ".png")}" alt="" draggable="false"></span><div class="camtu-act-copy"><strong>\${label}</strong><span class="camtu-act-hint">\${hint}</span></div><span class="camtu-act-key">\${idx + 1}</span>\`, action, "activity vn-act-btn", \`data-id="\${id}" title="\${label} · \${hint} (Phím \${idx + 1})" aria-label="\${label} · 1 thể lực\${id === "medicine" ? B(q) ? " · Miễn phí" : " · 15 bạc" : ""}" \${iS(q, id) ? "" : "disabled"}\`);
\t};
\tlet recentLogs = [...q.log].slice(-2).reverse().map((l) => \`<li>✦ \${G(l.text || "")}</li>\`).join("");
\treturn \`<div class="home vn-scene \${t ? "cold-palace" : ""}"><section class="stage ct-hero-stage vn-panoramic-stage"\${t ? "" : \` data-season="\${n.id}"\`}>\${B_(e.months, t)}<div class="vn-hero-column"><div class="stage-label ct-hero-badge vn-rank-crest"><span>\${t ? "LÃNH CUNG" : "MẶC NGỌC CUNG KÝ"}</span><strong>\${t ? "Lãnh cung" : G(R(e))}</strong><small>\${t ? "Cửa khóa · Viện hoang" : G(e.palace ? li.find((x) => x.id === e.palace)?.name : e.role === "maid" ? Ys(e).office : "Trường An · Cấm Thành")}</small></div>\${he(q) ? \`<img class="stage-pet vn-pet" src="\${he(q).asset}" alt="Thú cưng \${he(q).name}" width="300" height="300">\` : ""}<div class="hero vn-hero-rig">\${V(e.appearance)}</div><div class="stage-footer vn-hero-footer">\${Pw()}<div class="stage-caption vn-status-bar"><div class="stage-statuses">\${G(Jx(q).join(" · "))}</div>\${t ? "" : K('<img src="assets/embroidery-icon-v27.webp" alt="" width="18" height="18"><span>Thủ công</span>', "craft-picker", "vn-craft-chip", iS(q) ? "" : "disabled")}\${t ? "" : K('<img src="assets/v35/shop-silver.webp" alt="" width="18" height="18"><span>Cửa tiệm</span>', "shop", "vn-craft-chip")}\${e.alive && e.role === "consort" && e.rank >= 6 ? K('<img src="assets/inner-court/palace-icon.svg" alt="" width="16" height="16"><span>Nội viện</span>', "inner-shortcut", "vn-craft-chip", t || e.prison ? "disabled" : "") : ""}</div></div></div><aside class="vn-drawer" aria-label="Bảng điều hành Ngọc Điện"><div class="vn-drawer-tabs" role="tablist"><button type="button" class="vn-dtab active" data-vn-tab="train">Tu Luyện</button><button type="button" class="vn-dtab" data-vn-tab="story">Cốt Truyện</button><button type="button" class="vn-dtab" data-vn-tab="log">Biên Niên</button></div><div class="vn-drawer-body"><div class="vn-pane active" data-vn-pane="train"><div class="vn-stats-strip">\${statCards}</div><section class="quick-activities vn-actions-block"><div class="quick-heading"><h2>\${t ? "Việc trong lãnh cung" : "Việc trong tháng"}</h2><span class="quick-stamina" aria-label="\${e.actions} trên 5 thể lực"><b>\${e.actions}/5</b> TL</span></div><div class="activity-grid vn-act-grid">\${Iw(t).map((x, idx) => actBtn(x.id, x.name, x.action || "activity", x.illustration || x.id, idx)).join("")}</div>\${Fw()}</section>\${recentLogs ? \`<ul class="vn-live-ticker" aria-live="polite">\${recentLogs}</ul>\` : ""}<div class="vn-goal-slot" data-camtu-preserve="1"></div></div><div class="vn-pane" data-vn-pane="story"><div class="vn-story-slot" data-camtu-preserve="1"></div></div><div class="vn-pane" data-vn-pane="log"><section class="month-journal vn-journal-block"><div class="section-heading"><h2>Biên niên sử</h2><div style="display:flex;gap:6px">\${K("Toàn kiếp", "journal", "vn-craft-chip")}\${K("↑", "log-up", "journal-scroll", "aria-label=\\"Cuộn lên xem sự kiện cũ\\"")}</div></div><div class="journal-feed" tabindex="0" role="log" aria-live="polite"><ol>\${Rw()}</ol></div></section></div></div><footer class="vn-drawer-foot">\${K(\`<span class="vn-next-title">Chuyển Sang Tháng Mới</span><span class="vn-next-sub">Tháng \${(e.months + 1) % 12 + 1} ✦</span>\`, "month", "month-button vn-next-cta", \`aria-label="Qua tháng mới"\`)}</footer></aside></section></div>\`;
}`;

editMod('106_game_new-year-view.mjs', (s) => {
  let out = s;
  out = out.replaceAll('PHƯỢNG HOÀNG TRÙNG SINH · ', 'MẶC NGỌC CUNG KÝ · ');
  out = out.replaceAll('CẨM TÚ LUÂN HỒI · ', 'MẶC NGỌC CUNG KÝ · ');
  out = out.replaceAll('"CẨM ĐIỆN"', '"NGỌC ĐIỆN"');
  out = out.replaceAll('palace:last-seen-release', 'camtu:last-seen-release');
  out = out.replaceAll('assets/overhaul/palace-map.svg', 'assets/palace-map-v7.webp');

  const replaceFn = (src, startSig, nextSig, replacement) => {
    const a = src.indexOf(startSig);
    const b = src.indexOf(nextSig, a + 10);
    if (a < 0 || b < 0) throw new Error(`Could not locate ${startSig} .. ${nextSig}`);
    return src.slice(0, a) + replacement + '\n' + src.slice(b);
  };

  out = replaceFn(out, 'function Mw()', 'function Nw()', NEW_MW);
  out = replaceFn(out, 'function Nw()', 'function Pw()', NEW_NW);
  out = replaceFn(out, 'function Lw()', 'function Rw()', NEW_LW);

  out = out.replace(
    'nb(PC("#app"), Qm(q, Mw() + `<div class="ct-workspace">${Nw()}<div class="scroll-area">${mw === "home" ? Lw() : mw === "map" ? fT() : mw === "bag" ? Bw() : mw === "people" ? Uw() : Zw()}</div></div>`))',
    'nb(PC("#app"), Qm(q, Mw() + `<div class="scroll-area vn-viewport">${mw === "home" ? Lw() : mw === "map" ? fT() : mw === "bag" ? Bw() : mw === "people" ? Uw() : Zw()}</div>` + Nw()))'
  );

  out = out.replace(
    'case "appearance-cancel":\n\t\t\t\tiw = null, iT("intro");',
    'case "appearance-cancel":\n\t\t\t\tiw = null, iT(q.intro ? "intro" : null);'
  );
  out = out.replace(
    'iw = null, Ow(), Y = "intro", tT(), X(`Đã lưu diện mạo · Dùng ${e.cost} điểm luân hồi.`);',
    'iw = null, Ow(), Y = q.intro ? "intro" : null, tT(), X("Đã lưu diện mạo mới thành công!");'
  );

  if (!out.includes('camtu:render')) {
    out = out.replace(
      'if (document.documentElement.toggleAttribute("data-game-covered", !!Y), !Y) {\n\t\tr.innerHTML = "";\n\t\treturn;\n\t}',
      'if (document.documentElement.toggleAttribute("data-game-covered", !!Y), !Y) {\n\t\tr.innerHTML = "";\n\t\twindow.dispatchEvent(new CustomEvent("camtu:render", { detail: { state: q, modal: Y, screen: mw } }));\n\t\treturn;\n\t}'
    );
    out = out.replace(
      'if (!l) {\n\t\tY = null, document.documentElement.removeAttribute("data-game-covered"), r.innerHTML = "";\n\t\treturn;\n\t}',
      'if (!l) {\n\t\tY = null, document.documentElement.removeAttribute("data-game-covered"), r.innerHTML = "";\n\t\twindow.dispatchEvent(new CustomEvent("camtu:render", { detail: { state: q, modal: Y, screen: mw } }));\n\t\treturn;\n\t}'
    );
    out = out.replace(
      'vT = setTimeout(() => {\n\t\t\tY === "memory" && q.mini === e && (kS(q), Ow(), Q());\n\t\t}, 900);\n\t}\n}',
      'vT = setTimeout(() => {\n\t\t\tY === "memory" && q.mini === e && (kS(q), Ow(), Q());\n\t\t}, 900);\n\t}\n\twindow.dispatchEvent(new CustomEvent("camtu:render", { detail: { state: q, modal: Y, screen: mw } }));\n}'
    );
    out = out.replace(
      'nb(t, Bw()), t.scrollTop = e ? 0 : n;\n}',
      'nb(t, Bw()), t.scrollTop = e ? 0 : n;\n\twindow.dispatchEvent(new CustomEvent("camtu:render", { detail: { state: q, modal: Y, screen: mw } }));\n}'
    );
  }

  const bridgeIdx = out.indexOf('\n;window.__CAMTU__ = {');
  if (bridgeIdx >= 0) out = out.slice(0, bridgeIdx);
  out += `\n;window.__CAMTU__ = {
\tgetState: () => q,
\tgetScreen: () => mw,
\tgetModal: () => Y,
\ttoast: (msg) => X(msg),
\trerender: () => { tT(); },
\topenStudio: () => { Y = "online-donate"; Q(); },
\tapplyPreset: (preset) => {
\t\tif (!q?.p?.alive || !preset) return { error: "Không thể đổi trang phục lúc này." };
\t\tconst inv = new Set(q.p.inventory || []);
\t\tif (preset.robe && inv.has(preset.robe)) {
\t\t\tconst err = yr(q.p, M(preset.robe));
\t\t\tif (!err) q.p.appearance.robe = preset.robe;
\t\t}
\t\tif (preset.ornament === null) q.p.appearance.ornament = null;
\t\telse if (preset.ornament && inv.has(preset.ornament)) {
\t\t\tconst err = yr(q.p, M(preset.ornament));
\t\t\tif (!err) q.p.appearance.ornament = preset.ornament;
\t\t}
\t\tif (Number.isInteger(preset.front)) q.p.appearance.front = preset.front;
\t\tif (Number.isInteger(preset.back)) q.p.appearance.back = preset.back;
\t\tif (preset.huadian === null || Number.isInteger(preset.huadian)) q.p.appearance.huadian = preset.huadian;
\t\tOw(); tT();
\t\treturn { ok: true };
\t},
\tloadState: (nextState) => {
\t\tif (!nextState || !nextState.p || !nextState.legacy) return { error: "Dữ liệu bản lưu không hợp lệ." };
\t\ttry {
\t\t\tq = fC(structuredClone(nextState));
\t\t} catch (err) {
\t\t\treturn { error: err?.message || "Bản lưu không hợp lệ." };
\t\t}
\t\tY = null;
\t\tOw(); tT();
\t\treturn { ok: true };
\t},
\tgetGameMode: () => localStorage.getItem("camtu-mode") || "classic",
\tsetGameMode: (mode) => {
\t\tconst valid = ["classic", "hardcore", "sandbox"].includes(mode) ? mode : "classic";
\t\tlocalStorage.setItem("camtu-mode", valid);
\t\ttT();
\t\treturn valid;
\t},
\tgrantQuestReward: (d = {}) => window.__CAMTU__.applyDelta({ ...d, kind: "quest" }),
\tapplyHardcoreTick: () => {
\t\tif (!q?.p?.alive || localStorage.getItem("camtu-mode") !== "hardcore") return false;
\t\tconst k = "camtu-hc-tick:" + (q.legacy?.lives || 1);
\t\tif (Number(localStorage.getItem(k)) === q.p.months) return false;
\t\tlocalStorage.setItem(k, String(q.p.months));
\t\treturn window.__CAMTU__.applyDelta({ envy: 2, health: -2, log: "Chế độ Sinh Tử: áp lực hậu cung tăng cao (Đố kỵ +2 · Sức khỏe -2)." }).ok;
\t},
\tsandboxRefill: () => {
\t\tif (!q?.p?.alive) return { error: "Không thể hồi lúc này." };
\t\tq.p.actions = 5;
\t\tq.p.silver = Math.max(Math.round(q.p.silver || 0), 5000);
\t\tOw(); tT();
\t\treturn { ok: true };
\t},
\tsandboxUnlockWardrobe: () => {
\t\tif (!q?.p) return { error: "Chưa có nhân vật." };
\t\tconst set = new Set(q.p.inventory || []);
\t\tlet added = 0;
\t\tfor (const item of An) {
\t\t\tif (["robe", "hair", "pet"].includes(item.type) && !item.pactGiftPet && !set.has(item.id)) {
\t\t\t\tset.add(item.id); added++;
\t\t\t}
\t\t}
\t\tq.p.inventory = [...set];
\t\tOw(); tT();
\t\treturn { ok: true, added };
\t},
\tapplyDelta: (d = {}) => {
\t\tif (!q?.p?.alive) return { error: "Kiếp này đã kết thúc." };
\t\tconst p = q.p;
\t\tconst actDelta = Math.trunc(Number(d.actions || 0));
\t\tconst silDelta = Math.trunc(Number(d.silver || 0));
\t\tif (actDelta < 0 && (p.actions || 0) + actDelta < 0) return { error: "Không đủ thể lực trong tháng." };
\t\tif (silDelta < 0 && (p.silver || 0) + silDelta < 0) return { error: "Không đủ bạc." };
\t\t// Strictly respect fC() integer bounds: actions 0..5, envy 0..100, health 1..100, stats 0..100
\t\tif (actDelta) p.actions = Math.max(0, Math.min(5, Math.trunc((p.actions || 0) + actDelta)));
\t\tif (silDelta) p.silver = Math.max(0, Math.trunc((p.silver || 0) + silDelta));
\t\tif (d.health) p.health = Math.max(1, Math.min(100, Math.trunc((p.health || 0) + Number(d.health))));
\t\tif (d.envy) p.envy = Math.max(0, Math.min(100, Math.trunc((p.envy || 0) + Number(d.envy))));
\t\tif (d.merit) p.merit = Math.max(0, Math.min(100, Math.trunc((p.merit || 0) + Number(d.merit))));
\t\tif (d.reputation) p.reputation = Math.max(0, Math.min(100, Math.trunc((p.reputation || 0) + Number(d.reputation))));
\t\tif (d.favor) p.favor = Math.max(0, Math.min(100, Math.trunc((p.favor || 0) + Number(d.favor))));
\t\tif (d.points && q.legacy) q.legacy.points = Math.max(0, Math.min(1e9, Math.trunc((q.legacy.points || 0) + Number(d.points))));
\t\tfor (const k of ["beauty", "intelligence", "art", "speech", "luck", "kindness", "evil"]) {
\t\t\tif (d[k] && p.stats && typeof p.stats[k] === "number") {
\t\t\t\tp.stats[k] = Math.max(0, Math.min(100, Math.trunc(p.stats[k] + Number(d[k]))));
\t\t\t}
\t\t}
\t\tif (d.log) {
\t\t\tconst cleanLog = String(d.log).replace(/[<>]/g, "").slice(0, 400);
\t\t\tq.log.push({ month: p.months, text: cleanLog, kind: d.kind || "event" });
\t\t}
\t\tOw(); tT();
\t\treturn { ok: true };
\t},
\tgetHeroHtml: () => q?.p ? V(q.p.appearance, "full") : "",
\tpreviewLookHtml: (override = {}) => q?.p ? V({ ...q.p.appearance, ...override }, "full") : "",
\tgetCatalogByType: (type = "robe") => An.filter((x) => x.type === type && !x.pactGiftPet).map((x) => ({ id: x.id, name: x.name, rarity: x.rarity, luxury: x.luxury || 0, beauty: x.beauty || 0, art: x.art || 0, owned: !!q?.p?.inventory?.includes(x.id) })),
\ttailorExactItem: (id) => {
\t\tif (!q?.p?.alive) return { error: "Kiếp này đã kết thúc." };
\t\tconst item = M(id);
\t\tif (!item || !["robe", "hair"].includes(item.type)) return { error: "Vật phẩm không hỗ trợ đặt may." };
\t\tif (q.p.inventory.includes(id)) {
\t\t\tconst err = yr(q.p, item);
\t\t\tif (err) return { error: err };
\t\t\tif (item.type === "robe") q.p.appearance.robe = id;
\t\t\telse q.p.appearance.ornament = id;
\t\t\tOw(); tT();
\t\t\treturn { ok: true, alreadyOwned: true, item: { id: item.id, name: item.name } };
\t\t}
\t\tconst costs = [120, 180, 280, 420, 560];
\t\tconst cost = costs[Math.min(4, Math.max(0, item.rarity || 0))];
\t\tif ((q.p.silver || 0) < cost) return { error: \`Cần \${cost} bạc để đặt may riêng "\${item.name}".\` };
\t\tq.p.silver = Math.max(0, Math.trunc(q.p.silver - cost));
\t\tq.p.inventory.push(id);
\t\tif (Array.isArray(q.legacy?.collection) && !q.legacy.collection.includes(id)) q.legacy.collection.push(id);
\t\tif (!yr(q.p, item)) {
\t\t\tif (item.type === "robe") q.p.appearance.robe = id;
\t\t\telse q.p.appearance.ornament = id;
\t\t}
\t\tq.log.push({ month: q.p.months, text: \`Đặt may riêng "\${item.name}" tại Cẩm Y Họa Các (-\${cost} bạc).\`, kind: "loot" });
\t\tOw(); tT();
\t\treturn { ok: true, cost, item: { id: item.id, name: item.name } };
\t},
\topenAppearanceAnytime: () => {
\t\tif (!q?.p?.alive) return { error: "Kiếp này đã kết thúc." };
\t\tiw = Iv(q);
\t\tif (!iw) return { error: "Không thể mở bảng diện mạo lúc này." };
\t\taw = iw.look.vipFace == null ? "face" : "vipFace";
\t\tow = 0;
\t\tiT("appearance");
\t\treturn { ok: true };
\t},
\tsetCharacterName: (rawName) => {
\t\tif (!q?.p) return { error: "Chưa có nhân vật." };
\t\tconst clean = String(rawName || "").replace(/[<>\\u0000-\\u001f]/g, "").trim().slice(0, 32);
\t\tif (clean.length < 2) return { error: "Tên phải dài ít nhất 2 ký tự." };
\t\tq.p.name = clean;
\t\tOw(); tT();
\t\treturn { ok: true, name: clean };
\t},
\tapplyAppearancePreset: (look = {}) => {
\t\tif (!q?.p?.alive) return { error: "Không thể đổi diện mạo lúc này." };
\t\tconst target = iw?.look || q.p.appearance;
\t\tif (look.vipFace != null && Er(look.vipFace)) target.vipFace = look.vipFace;
\t\telse delete target.vipFace;
\t\tif (Number.isInteger(look.face)) target.face = Math.max(0, Math.min(2, look.face));
\t\tif (Number.isInteger(look.front)) target.front = Math.max(0, Math.min(ei.length - 1, look.front));
\t\tif (look.huadian === null || Number.isInteger(look.huadian)) target.huadian = look.huadian;
\t\tif (iw) { Q(); } else { Ow(); tT(); }
\t\treturn { ok: true };
\t},
\tbuyGuaranteedPet: (cost = 260) => {
\t\tif (!q?.p?.alive) return { error: "Kiếp này đã kết thúc." };
\t\tif ((q.p.silver || 0) < cost) return { error: \`Cần \${cost} bạc để mở Lồng Huyền Thú.\` };
\t\tconst inv = new Set(q.p.inventory || []);
\t\tconst pool = pe.filter((x) => !x.pactGiftPet && !inv.has(x.id));
\t\tif (!pool.length) return { error: "Nàng đã sưu tầm trọn bộ thú cưng rồi!" };
\t\tconst picked = pool[Math.floor(Math.random() * pool.length)];
\t\tq.p.silver = Math.max(0, Math.trunc(q.p.silver - cost));
\t\tq.p.inventory.push(picked.id);
\t\tif (Array.isArray(q.legacy?.collection) && !q.legacy.collection.includes(picked.id)) q.legacy.collection.push(picked.id);
\t\tq.log.push({ month: q.p.months, text: \`Thương Hội Mặc Ngọc: triệu hồi thành công thú cưng "\${picked.name}" (-\${cost} bạc).\`, kind: "loot" });
\t\tOw(); tT();
\t\treturn { ok: true, pet: { id: picked.id, name: picked.name } };
\t},
\tgetItemInfo: (id) => M(id) || null,
\tgetWardrobeCounts: () => {
\t\tif (!q?.p) return { robes: 0, totalRobes: 0, hairs: 0, totalHairs: 0, luxury: 0, beauty: 0, art: 0 };
\t\tconst inv = new Set(q.p.inventory || []);
\t\tconst robe = M(q.p.appearance?.robe);
\t\tconst orn = M(q.p.appearance?.ornament);
\t\treturn {
\t\t\trobes: An.filter((x) => x.type === "robe" && inv.has(x.id)).length,
\t\t\ttotalRobes: An.filter((x) => x.type === "robe").length,
\t\t\thairs: An.filter((x) => x.type === "hair" && inv.has(x.id)).length,
\t\t\ttotalHairs: An.filter((x) => x.type === "hair").length,
\t\t\trobeName: robe?.name || "Thanh Bố",
\t\t\tornName: orn?.name || "Chưa cài trâm",
\t\t\tluxury: (robe?.luxury || 0) + (orn?.luxury || 0),
\t\t\tbeauty: (robe?.beauty || 0) + (orn?.beauty || 0),
\t\t\tart: (robe?.art || 0) + (orn?.art || 0)
\t\t};
\t},
\ttailorItem: ({ type = "robe", minRarity = 0, maxRarity = 3, cost = 120, label = "Xưởng May Mặc Ngọc" } = {}) => {
\t\tif (!q?.p?.alive) return { error: "Kiếp này đã kết thúc." };
\t\tif ((q.p.silver || 0) < cost) return { error: \`Cần \${cost} bạc để đặt may.\` };
\t\tconst inv = new Set(q.p.inventory || []);
\t\tlet pool = An.filter((x) => x.type === type && !x.pactGiftPet && x.rarity >= minRarity && x.rarity <= maxRarity && !inv.has(x.id));
\t\tif (!pool.length) pool = An.filter((x) => x.type === type && !x.pactGiftPet && !inv.has(x.id));
\t\tif (!pool.length) return { error: "Nàng đã sở hữu trọn bộ danh mục này rồi!" };
\t\tconst picked = pool[Math.floor(Math.random() * pool.length)];
\t\tq.p.silver = Math.max(0, Math.trunc(q.p.silver - cost));
\t\tq.p.inventory.push(picked.id);
\t\tif (Array.isArray(q.legacy?.collection) && !q.legacy.collection.includes(picked.id)) q.legacy.collection.push(picked.id);
\t\tif (!yr(q.p, picked)) {
\t\t\tif (type === "robe") q.p.appearance.robe = picked.id;
\t\t\telse if (type === "hair") q.p.appearance.ornament = picked.id;
\t\t}
\t\tq.log.push({ month: q.p.months, text: \`\${label}: đặt may thành công "\${picked.name}" (-\${cost} bạc).\`, kind: "loot" });
\t\tOw(); tT();
\t\treturn { ok: true, item: { id: picked.id, name: picked.name, rarity: picked.rarity } };
\t},
\trandomizeOwnedLook: () => {
\t\tif (!q?.p?.alive) return { error: "Không thể đổi lúc này." };
\t\tconst inv = q.p.inventory || [];
\t\tconst robes = inv.map((id) => M(id)).filter((x) => x?.type === "robe" && !yr(q.p, x));
\t\tconst hairs = inv.map((id) => M(id)).filter((x) => x?.type === "hair" && !yr(q.p, x));
\t\tif (robes.length) q.p.appearance.robe = robes[Math.floor(Math.random() * robes.length)].id;
\t\tif (hairs.length) q.p.appearance.ornament = hairs[Math.floor(Math.random() * hairs.length)].id;
\t\tOw(); tT();
\t\treturn { ok: true };
\t}
};
`;
  return out;
});
