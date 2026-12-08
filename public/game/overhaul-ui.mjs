// Cẩm Tú Luân Hồi · Modular UI-UX & Phase 3 Gameplay Enhancement Layer
// Runs alongside client-camtu.mjs via window.__CAMTU__ & camtu:render events

const THEME_KEY = 'camtu-theme';
const PRESETS_KEY = 'camtu-outfit-presets';
const SFX_KEY = 'camtu-sfx';
const CLAIMED_QUESTS_KEY = 'camtu-claimed-quests';
const STAGE_FILTER_KEY = 'camtu-stage-filter';

const STAGE_FILTERS = [
  { id: 'none', name: 'Nguyên bản', css: 'none' },
  { id: 'ink', name: 'Thủy Mặc', css: 'saturate(0.45) contrast(1.08) brightness(0.96)' },
  { id: 'sunset', name: 'Hoàng Hôn', css: 'sepia(0.24) saturate(1.22) hue-rotate(-12deg) brightness(0.97)' },
  { id: 'moonlit', name: 'Nguyệt Quang', css: 'saturate(0.75) hue-rotate(18deg) brightness(0.86) contrast(1.1)' },
  { id: 'golden', name: 'Hoàng Kim', css: 'sepia(0.18) saturate(1.18) contrast(1.06) brightness(1.02)' },
  { id: 'film', name: 'Phim Cổ Trang', css: 'sepia(0.28) contrast(0.96) saturate(0.92) brightness(1.01)' },
  { id: 'banquet', name: 'Đêm Dạ Yến', css: 'contrast(1.18) saturate(1.15) brightness(0.84)' },
  { id: 'ethereal', name: 'Mộng Ảo', css: 'brightness(1.08) contrast(0.95) saturate(1.12)' }
];

const PHOTO_BACKDROPS = [
  { id: 'spring', name: 'Xuân Hoa', src: 'assets/overhaul/spring.jpg' },
  { id: 'summer', name: 'Hạ Liên', src: 'assets/overhaul/summer.jpg' },
  { id: 'autumn', name: 'Thu Phong', src: 'assets/overhaul/autumn.jpg' },
  { id: 'winter', name: 'Đông Tuyết', src: 'assets/overhaul/winter.jpg' },
  { id: 'palace', name: 'Hoàng Điện', src: 'assets/palace-scene-v7.webp' },
  { id: 'empress', name: 'Phượng Nghi', src: 'assets/v35/empress-hall.webp' },
  { id: 'consort', name: 'Điện Sắc Phong', src: 'assets/v35/consort-hall.webp' },
  { id: 'bedchamber', name: 'Tẩm Điện', src: 'assets/v58/imperial-bedchamber.webp' },
  { id: 'festival', name: 'Pháo Hoa', src: 'assets/v32/festival-plaza-v32.webp' },
  { id: 'garden', name: 'Hoa Viên Đêm', src: 'assets/v91/date-garden.webp' },
  { id: 'kimlan', name: 'Sân Kim Lan', src: 'assets/v121/kim-lan-courtyard.webp' },
  { id: 'temple', name: 'Chùa Kim Lan', src: 'assets/v121/kim-lan-temple.webp' },
  { id: 'inner', name: 'Nội Viện', src: 'assets/inner-court/courtyard.webp' },
  { id: 'cold', name: 'Lãnh Cung', src: 'assets/cold-palace-v28.webp' }
];

const PHOTO_COMPANIONS = [
  { id: 'none', name: 'Một mình', src: '' },
  { id: 'emperor', name: 'Hoàng Đế', src: 'assets/npcs/emperor.webp' },
  { id: 'prince', name: 'Thân Vương', src: 'assets/npcs/prince.webp' },
  { id: 'general', name: 'Tướng Quân', src: 'assets/npcs/general.webp' },
  { id: 'chancellor', name: 'Thừa Tướng', src: 'assets/npcs/chancellor.webp' },
  { id: 'physician', name: 'Thái Y', src: 'assets/npcs/physician.webp' }
];

const PHOTO_FX_TYPES = [
  { id: 'none', name: 'Không' },
  { id: 'petals', name: 'Hoa Mai' },
  { id: 'gold', name: 'Kim Phấn' },
  { id: 'firefly', name: 'Đom Đóm' },
  { id: 'snow', name: 'Tuyết Rơi' },
  { id: 'moonbeam', name: 'Ánh Trăng' }
];

const PHOTO_FRAMES = [
  { id: 'none', name: 'Không khung' },
  { id: 'gold', name: 'Kim Tuyến' },
  { id: 'qinghua', name: 'Thanh Hoa' },
  { id: 'scroll', name: 'Trục Thư Pháp' },
  { id: 'magazine', name: 'Bìa Họa Báo' }
];

const PHOTO_RATIOS = [
  { id: 'portrait', name: '3:4 Thẻ', w: 900, h: 1200 },
  { id: 'square', name: '1:1 Avatar', w: 1080, h: 1080 },
  { id: 'wide', name: '16:9 Nền PC', w: 1600, h: 900 }
];

const PHOTO_SEALS = ['MẶC NGỌC', 'NGỌC ĐIỆN', 'PHƯỢNG CA', 'THANH HOA', 'TUYỆT SẮC'];

const PHOTO_VERSES = [
  '',
  'Mặc ngọc hàm huy chiếu cửu trùng',
  'Thanh hoa nhất mộng lạc cung đình',
  'Nguyệt ảnh trầm ngư, hoa hương dẫn điệp',
  'Tuyết áp hàn mai hương cánh viễn',
  'Phượng vũ cửu thiên, cẩm tú giang sơn',
  'Nhất diệp tiêu dao, bất phụ xuân hoa'
];

const PHOTO_ALBUM_KEY = 'camtu-photo-album-v7';

const ACTIVITY_HINTS_BY_LABEL = {
  'Lễ nghi': 'Dung mạo ++ · Uy danh',
  'Đọc sách': 'Trí tuệ ++ · Dung mạo -1',
  'Tài nghệ': 'Tài nghệ ++',
  'Đối đáp': 'Hoạt ngôn ++',
  'Y quan': 'Sức khỏe +22 · -15 bạc',
  'Nhận việc': 'Công trạng ++ · Ác -',
  'Lập danh': 'Uy danh ++',
  'Dâng công': 'Ân điển ++ · Khấu kiến',
  'Tĩnh tâm': 'Sức khỏe + · Giảm đố kỵ',
  'Khâu vá': 'Kiếm bạc · Thủ công',
  'Cầu phúc': 'Thiện + · May mắn'
};

const MAID_EXAM_THRESHOLDS = [
  { next: 'Cung nữ trưởng', merit: 25, beauty: 20, intelligence: 20, speech: 15 },
  { next: 'Nữ quan', merit: 55, beauty: 35, intelligence: 40, speech: 35 },
  { next: 'Tổng quản ma ma', merit: 90, beauty: 45, intelligence: 60, speech: 55 }
];

const CONSORT_EXAM_THRESHOLDS = [
  { next: 'Đáp ứng / Quý nhân', favor: 25, beauty: 30, art: 25, reputation: 20 },
  { next: 'Tài nhân / Mỹ nhân', favor: 50, beauty: 50, art: 45, reputation: 45 },
  { next: 'Tiệp dư / Cửu tần', favor: 75, beauty: 65, art: 65, reputation: 70 },
  { next: 'Tứ phi / Hoàng hậu', favor: 95, beauty: 85, art: 80, reputation: 90 }
];

const STAT_LABELS = {
  merit: 'Công trạng',
  beauty: 'Dung mạo',
  intelligence: 'Trí tuệ',
  speech: 'Hoạt ngôn',
  favor: 'Ân điển',
  art: 'Tài nghệ',
  reputation: 'Uy danh',
  health: 'Sức khỏe'
};

const GAME_MODES = [
  { id: 'classic', name: 'Cổ Điển', badge: 'Chuẩn', desc: 'Cân bằng tiêu chuẩn của Ngọc Điện.' },
  { id: 'hardcore', name: 'Sinh Tử Hậu Cung', badge: 'Khó', desc: 'Mỗi tháng Đố kỵ +2, Sức khỏe -2 · Thử thách sinh tồn.' },
  { id: 'sandbox', name: 'Cẩm Tú Tự Do', badge: 'Tự do', desc: 'Mở nút Hồi thể lực, +5.000 bạc & Mở khóa toàn bộ Tủ đồ.' }
];

let activeLogFilter = 'all';
let activePeopleFilter = 'all';
let activeDrawerTab = 'train';
let peopleSearchQuery = '';
let stageZoomLevel = 0; // 0 = full, 1 = bust, 2 = closeup
let stageFxRaf = null;
let stageFxSeason = null;
let quickBatchMode = false;
let batchRunning = false;
let prevStats = null;
let lastObservedMonth = null;
let audioCtx = null;

// --- Procedural Pentatonic Jade-Chime SFX ---
function isSfxEnabled() {
  return localStorage.getItem(SFX_KEY) !== 'off';
}

function setSfxEnabled(on) {
  localStorage.setItem(SFX_KEY, on ? 'on' : 'off');
}

function playJadeChime(kind = 'tap') {
  if (!isSfxEnabled()) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});

    const now = audioCtx.currentTime;
    const patterns = {
      tap: [[587.33, 0, 0.09, 0.04]],
      theme: [[523.25, 0, 0.11, 0.045], [659.25, 0.06, 0.14, 0.04]],
      month: [[523.25, 0, 0.14, 0.05], [659.25, 0.08, 0.16, 0.045], [783.99, 0.16, 0.24, 0.04]],
      reward: [[523.25, 0, 0.12, 0.05], [659.25, 0.07, 0.14, 0.05], [783.99, 0.14, 0.16, 0.05], [1046.5, 0.22, 0.32, 0.055]]
    };
    const notes = patterns[kind] || patterns.tap;
    for (const [freq, offset, dur, gainPeak] of notes) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + offset);
      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + offset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.02);
    }
  } catch {}
}

// --- Theme Engine (Default: Ngọc Lụa Thanh Hoa · Luminous Frosted Silk Glass) ---
function getTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  return saved === 'obsidian' ? 'obsidian' : 'porcelain';
}

function applyTheme(theme) {
  const next = theme === 'obsidian' ? 'obsidian' : 'porcelain';
  document.documentElement.setAttribute('data-theme', next);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', next === 'obsidian' ? '#12151e' : '#1b365d');
  localStorage.setItem(THEME_KEY, next);
  updateThemeButton();
}

function toggleTheme() {
  applyTheme(getTheme() === 'porcelain' ? 'obsidian' : 'porcelain');
  playJadeChime('theme');
}

function updateThemeButton() {
  const btn = document.querySelector('.camtu-theme-btn');
  if (!btn) return;
  const dark = getTheme() === 'obsidian';
  btn.textContent = dark ? '☾ Dạ Yến · v7.5' : '☀ Ngọc Lụa · v7.5';
  btn.title = 'Đổi chủ đề Ngọc Lụa Thanh Hoa / Dạ Yến Sơn Mài (Phím T)';
}

// Single delegated click listener for theme toggle & subtle UI SFX
document.addEventListener('click', (e) => {
  const photoDock = e.target?.closest?.('[data-camtu-photo-open]');
  if (photoDock) {
    e.preventDefault();
    e.stopPropagation();
    playJadeChime('theme');
    openPhotoStudio(window.__CAMTU__?.getState?.());
    return;
  }
  const themeBtn = e.target?.closest?.('[data-camtu-theme-toggle]');
  if (themeBtn) {
    e.preventDefault();
    e.stopPropagation();
    toggleTheme();
    window.__CAMTU__?.toast(
      getTheme() === 'obsidian' ? 'Đã chuyển sang chủ đề Hắc Kim Dạ Yến' : 'Đã chuyển sang chủ đề Thanh Hoa Sứ'
    );
    return;
  }

  // Quick-Train x3 interceptor for monthly activity buttons
  const actBtn = e.target?.closest?.('#app .quick-activities .activity-grid button');
  if (actBtn && quickBatchMode && !batchRunning && !actBtn.disabled) {
    const label = actBtn.querySelector('strong')?.textContent?.trim();
    if (!label) return;
    batchRunning = true;
    let remaining = 2; // current click runs #1; queue 2 more safely
    const step = () => {
      if (remaining <= 0 || window.__CAMTU__?.getModal()) {
        batchRunning = false;
        return;
      }
      const st = window.__CAMTU__?.getState();
      if (!st?.p?.alive || (st.p.actions || 0) <= 0) {
        batchRunning = false;
        return;
      }
      const nextBtn = [...document.querySelectorAll('#app .quick-activities .activity-grid button')].find(
        (b) => b.querySelector('strong')?.textContent?.trim() === label && !b.disabled
      );
      if (!nextBtn) {
        batchRunning = false;
        return;
      }
      remaining--;
      nextBtn.click();
      setTimeout(step, 90);
    };
    setTimeout(step, 90);
  }

  if (e.target?.closest?.('#app .bottom-nav .month-button')) {
    playJadeChime('month');
  } else if (e.target?.closest?.('button')) {
    playJadeChime('tap');
  }
});

// --- Stat Bars & Floating Delta Popups ---
function enhanceStatRails(state) {
  if (!state?.p) return;
  const rails = document.querySelectorAll('#app .vn-stat-pill, #app .ct-stat-tile, #app .stage .rail-stat');
  if (!rails.length) return;

  const currentMap = {};
  rails.forEach((el) => {
    const label = el.querySelector('span')?.textContent?.trim() || '';
    const val = Number(el.querySelector('b')?.textContent?.trim() || 0);
    currentMap[label] = val;

    if (!el.querySelector('.camtu-stat-bar')) {
      const bar = document.createElement('div');
      bar.className = 'camtu-stat-bar';
      bar.setAttribute('data-camtu-ui', '1');
      const fill = document.createElement('i');
      fill.style.width = `${Math.max(4, Math.min(100, val))}%`;
      bar.appendChild(fill);
      el.appendChild(bar);
    } else {
      const fill = el.querySelector('.camtu-stat-bar > i');
      if (fill) fill.style.width = `${Math.max(4, Math.min(100, val))}%`;
    }

    if (prevStats && typeof prevStats[label] === 'number' && prevStats[label] !== val) {
      const diff = val - prevStats[label];
      if (Math.abs(diff) <= 50) {
        const pop = document.createElement('span');
        pop.className = `camtu-stat-delta ${diff > 0 ? 'pos' : 'neg'}`;
        pop.setAttribute('data-camtu-ui', '1');
        pop.textContent = `${diff > 0 ? '+' : ''}${diff}`;
        el.appendChild(pop);
        setTimeout(() => pop.remove(), 1550);
      }
    }
  });
  prevStats = currentMap;
}

// --- Activity Grid: Shortcuts, Hints, Quick-Train x3 Toggle & Sandbox Tools ---
function enhanceActivityGrid(state) {
  const host = document.querySelector('#app .quick-activities');
  if (!host) return;

  const heading = host.querySelector('.quick-heading');
  if (heading && !heading.querySelector('.camtu-batch-btn')) {
    const mode = window.__CAMTU__?.getGameMode?.() || 'classic';
    if (mode === 'hardcore' && !heading.querySelector('.camtu-mode-tag')) {
      const tag = document.createElement('span');
      tag.className = 'camtu-mode-tag hardcore';
      tag.setAttribute('data-camtu-ui', '1');
      tag.setAttribute('data-camtu-screen', 'home');
      tag.textContent = 'Sinh Tử';
      heading.insertBefore(tag, heading.querySelector('.quick-stamina'));
    }

    const batchBtn = document.createElement('button');
    batchBtn.type = 'button';
    batchBtn.className = `camtu-batch-btn ${quickBatchMode ? 'active' : ''}`;
    batchBtn.setAttribute('data-camtu-ui', '1');
    batchBtn.setAttribute('data-camtu-screen', 'home');
    batchBtn.textContent = quickBatchMode ? '⚡ x3 Nhanh' : 'x1 Thường';
    batchBtn.title = 'Bật để mỗi lần bấm rèn luyện chạy tự động 3 lượt thể lực';
    batchBtn.onclick = (e) => {
      e.stopPropagation();
      quickBatchMode = !quickBatchMode;
      batchBtn.classList.toggle('active', quickBatchMode);
      batchBtn.textContent = quickBatchMode ? '⚡ x3 Nhanh' : 'x1 Thường';
      window.__CAMTU__?.toast(quickBatchMode ? 'Đã bật Luyện nhanh x3 (1 chạm = 3 thể lực).' : 'Đã về chế độ bấm từng lượt.');
    };
    const staminaEl = heading.querySelector('.quick-stamina');
    if (staminaEl) heading.insertBefore(batchBtn, staminaEl);
    else heading.appendChild(batchBtn);
  }

  // Sandbox convenience bar
  host.querySelector('.camtu-sandbox-bar')?.remove();
  if ((window.__CAMTU__?.getGameMode?.() || 'classic') === 'sandbox' && state?.p?.alive) {
    const sb = document.createElement('div');
    sb.className = 'camtu-sandbox-bar';
    sb.setAttribute('data-camtu-ui', '1');
    sb.setAttribute('data-camtu-screen', 'home');
    sb.innerHTML = `
      <span>✦ Chế độ Tự Do</span>
      <div>
        <button type="button" data-sb-refill>Hồi Thể lực + Bạc</button>
        <button type="button" data-sb-wardrobe>Mở hết Tủ đồ</button>
      </div>
    `;
    sb.onclick = (e) => {
      if (e.target.closest('[data-sb-refill]')) {
        window.__CAMTU__?.sandboxRefill?.();
        playJadeChime('reward');
        window.__CAMTU__?.toast('Đã hồi đầy 5/5 thể lực và bổ sung ngân lượng!');
      } else if (e.target.closest('[data-sb-wardrobe]')) {
        const res = window.__CAMTU__?.sandboxUnlockWardrobe?.();
        playJadeChime('reward');
        window.__CAMTU__?.toast(`Đã mở khóa thêm ${res?.added || 0} y phục, trang sức & thú cưng!`);
      }
    };
    heading?.insertAdjacentElement('afterend', sb);
  }
}

// --- Populate V5 Floating Right Glass Drawer: Tab 1 (Khảo Hạch) & Tab 2 (Cốt Truyện + Định Mệnh + Nhiệm Vụ) ---
function syncDrawerTabs() {
  const drawer = document.querySelector('#app .vn-drawer');
  if (!drawer) return;
  drawer.querySelectorAll('[data-vn-tab]').forEach((b) => b.classList.toggle('active', b.dataset.vnTab === activeDrawerTab));
  drawer.querySelectorAll('[data-vn-pane]').forEach((p) => p.classList.toggle('active', p.dataset.vnPane === activeDrawerTab));
}

document.addEventListener('click', (e) => {
  const tab = e.target?.closest?.('[data-vn-tab]');
  if (!tab) return;
  activeDrawerTab = tab.dataset.vnTab;
  syncDrawerTabs();
});

function injectProgressionHub(state) {
  if (!state?.p || state.intro || !state.p.alive) return;
  syncDrawerTabs();

  const p = state.p;
  let target = null;
  if (p.role === 'maid') {
    target = MAID_EXAM_THRESHOLDS[Math.min(p.serviceRank || 0, MAID_EXAM_THRESHOLDS.length - 1)];
  } else if (p.role === 'consort') {
    const tier = Math.min(Math.floor((p.rank || 0) / 2), CONSORT_EXAM_THRESHOLDS.length - 1);
    target = CONSORT_EXAM_THRESHOLDS[tier];
  } else {
    target = { next: 'Nhập hậu cung', beauty: 25, intelligence: 25, art: 25, speech: 20 };
  }
  const getVal = (k) => (p.stats && p.stats[k] !== undefined ? p.stats[k] : Number(p[k] || 0));
  const entries = target ? Object.entries(target).filter(([k]) => k !== 'next') : [];
  const metCount = entries.filter(([k, req]) => getVal(k) >= req).length;

  // 1. Goal Tracker inside Tab 1 (.vn-goal-slot)
  const goalSlot = document.querySelector('#app .vn-goal-slot');
  if (goalSlot) {
    goalSlot.innerHTML = `
      <div class="vn-glass-subcard">
        <div class="vn-subcard-head">
          <strong>Khảo hạch · ${target?.next || ''}</strong>
          <span>Đạt ${metCount}/${entries.length}</span>
        </div>
        <div class="camtu-goal-bars">
          ${entries
            .map(([k, req]) => {
              const cur = getVal(k);
              const pct = Math.min(100, Math.round((cur / req) * 100));
              return `<div class="camtu-goal-metric">
                <div class="camtu-goal-metric-head"><span>${STAT_LABELS[k] || k}</span><b>${cur}/${req}</b></div>
                <div class="camtu-goal-track"><span class="${cur >= req ? 'met' : ''}" style="width:${pct}%"></span></div>
              </div>`;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  // 2. Story Front-and-Center inside Tab 2 (.vn-story-slot): Destiny Path + Featured CG Chapter + Quests
  const storySlot = document.querySelector('#app .vn-story-slot');
  if (storySlot) {
    const expApi = window.__CAMTU_EXP__;
    const exp = expApi?.loadExp?.(state) || { chaptersDone: [], destiny: { loyal: 0, power: 0, free: 0 }, storyFlags: [] };
    const dest = exp.destiny || { loyal: 0, power: 0, free: 0 };
    const flagLabels = expApi?.STORY_FLAG_LABELS || {};
    const flags = exp.storyFlags || [];
    const chapters = expApi?.ALL_VN_CHAPTERS || [];
    const nextCh = chapters.find((c) => !exp.chaptersDone.includes(c.id) && ((p.months || 0) >= c.req.months || c.num === 1))
      || chapters.find((c) => !exp.chaptersDone.includes(c.id))
      || chapters[0];
    const unlocked = nextCh && ((p.months || 0) >= nextCh.req.months || nextCh.num === 1);

    const cycle = Math.floor(Math.max(0, (p.months || 1) - 1) / 6) + 1;
    const claimed = getClaimedQuests();
    const quests = buildDynastyQuests(state);

    storySlot.innerHTML = `
      <div class="vn-destiny-bars">
        <div class="vn-destiny-pill"><span>Minh Quân</span><b>${dest.loyal || 0}</b></div>
        <div class="vn-destiny-pill"><span>Quyền Mưu</span><b>${dest.power || 0}</b></div>
        <div class="vn-destiny-pill"><span>Tiêu Dao</span><b>${dest.free || 0}</b></div>
      </div>
      ${
        flags.length
          ? `<div class="vn-flags-bar">${flags.map((f) => `<span class="vn-flag-chip">✦ ${flagLabels[f] || f}</span>`).join('')}</div>`
          : ''
      }
      ${
        nextCh
          ? `<div class="vn-featured-chapter" style="background-image:url('${nextCh.bg}')" data-launch-vn="${nextCh.id}">
              <small>MẬT KÝ HỌA QUYỂN · ${exp.chaptersDone.length}/${chapters.length} CHƯƠNG</small>
              <strong>${nextCh.title}</strong>
              <p>${unlocked ? (nextCh.beats?.[0] || nextCh.story || '').slice(0, 92) + '…' : `Mở khóa ở tháng thứ ${nextCh.req.months}.`}</p>
              <button type="button" data-launch-vn="${nextCh.id}" ${unlocked ? '' : 'disabled'}>${unlocked ? '▶ Mở Họa Quyển Visual Novel' : `Khóa · Tháng ${nextCh.req.months}`}</button>
            </div>`
          : ''
      }
      <div class="vn-quick-portals">
        <button type="button" data-camtu-exp="cases">Mật Vụ (20)</button>
        <button type="button" data-camtu-exp="vault">Tàng Bảo (16)</button>
        <button type="button" data-camtu-exp="spies">Điệp Báo (6)</button>
        <button type="button" data-camtu-exp="tour">Du Ngoạn (6)</button>
        <button type="button" data-camtu-exp="poetry">Phi Hoa (24)</button>
        <button type="button" data-camtu-exp="saga">16 Chương</button>
      </div>
      <div class="vn-glass-subcard">
        <div class="vn-subcard-head">
          <strong>Nhiệm vụ Triều đại · Kỳ ${cycle}</strong>
          <span>6 tháng</span>
        </div>
        <div class="camtu-quest-list">
          ${quests
            .map((q) => {
              const isClaimed = !!claimed[q.key];
              const done = q.cur >= q.req;
              const pct = Math.min(100, Math.round((Math.max(0, q.cur) / q.req) * 100));
              return `<div class="camtu-quest-item ${isClaimed ? 'claimed' : done ? 'ready' : ''}">
                <div class="camtu-quest-info">
                  <strong>${q.title}</strong>
                  <small>${q.rewardText} · ${Math.max(0, q.cur)}/${q.req}</small>
                  <div class="camtu-goal-track"><span class="${done ? 'met' : ''}" style="width:${pct}%"></span></div>
                </div>
                <div class="camtu-quest-cta">
                  ${
                    isClaimed
                      ? '<span class="camtu-quest-done">✓ Nhận</span>'
                      : done
                        ? `<button type="button" class="camtu-quest-claim" data-claim-quest="${q.key}">Nhận</button>`
                        : `<span class="camtu-quest-pct">${pct}%</span>`
                  }
                </div>
              </div>`;
            })
            .join('')}
        </div>
      </div>
    `;

    storySlot.onclick = (e) => {
      const vn = e.target.closest('[data-launch-vn]');
      if (vn && !vn.disabled) {
        window.__CAMTU_EXP__?.openVisualNovelChapter?.(vn.dataset.launchVn);
        return;
      }
      const btn = e.target.closest('[data-claim-quest]');
      if (!btn) return;
      const key = btn.dataset.claimQuest;
      const found = quests.find((q) => q.key === key);
      if (!found || getClaimedQuests()[key]) return;
      markQuestClaimed(key);
      playJadeChime('reward');
      window.__CAMTU__?.grantQuestReward?.(found.reward);
      window.__CAMTU__?.toast(`Nhận thưởng nhiệm vụ: ${found.rewardText}!`);
    };
  }
}

// --- Dynamic 6-Month Dynasty Quests ---
function getClaimedQuests() {
  try {
    return JSON.parse(localStorage.getItem(CLAIMED_QUESTS_KEY) || '{}');
  } catch {
    return {};
  }
}

function markQuestClaimed(key) {
  const all = getClaimedQuests();
  all[key] = true;
  localStorage.setItem(CLAIMED_QUESTS_KEY, JSON.stringify(all));
}

function buildDynastyQuests(state) {
  const p = state.p;
  const life = state.legacy?.lives || 1;
  const cycle = Math.floor(Math.max(0, (p.months || 1) - 1) / 6);
  const statVal = (k) => (p.stats && p.stats[k] !== undefined ? p.stats[k] : Number(p[k] || 0));
  const npcs = Array.isArray(state.npcs) ? state.npcs.filter((n) => n.alive !== false) : [];
  const maxBond = npcs.reduce((m, n) => Math.max(m, Number(n.bond || 0)), 0);
  const metCount = npcs.filter((n) => n.met || Number(n.bond || 0) !== 0).length;

  const isConsort = p.role === 'consort';
  const virtueKey = cycle % 2 === 0 ? 'beauty' : 'intelligence';
  const virtueReq = 20 + cycle * 15;
  const dutyKey = isConsort ? 'favor' : 'merit';
  const dutyReq = 12 + cycle * 16;
  const socialReq = Math.max(1, Math.min(6, 2 + cycle));
  const bondReq = 8 + cycle * 12;

  return [
    {
      key: `${life}:${cycle}:virtue`,
      title: `Rèn ${STAT_LABELS[virtueKey]} đạt ${virtueReq}`,
      cur: statVal(virtueKey),
      req: virtueReq,
      rewardText: '+45 bạc · Uy danh +4',
      reward: { silver: 45, reputation: 4, log: `Hoàn thành Nhiệm vụ Triều đại (${STAT_LABELS[virtueKey]} ${virtueReq}): nhận 45 bạc & +4 Uy danh.` }
    },
    {
      key: `${life}:${cycle}:duty`,
      title: `Tích lũy ${STAT_LABELS[dutyKey]} đạt ${dutyReq}`,
      cur: statVal(dutyKey),
      req: dutyReq,
      rewardText: '+60 bạc · Đố kỵ -5',
      reward: { silver: 60, envy: -5, log: `Hoàn thành Nhiệm vụ Triều đại (${STAT_LABELS[dutyKey]} ${dutyReq}): nhận 60 bạc & giảm 5 Đố kỵ.` }
    },
    {
      key: `${life}:${cycle}:social`,
      title: cycle === 0 ? `Kết giao ${socialReq} nhân vật trong cung` : `Đạt thiện cảm ${bondReq} với 1 người`,
      cur: cycle === 0 ? metCount : maxBond,
      req: cycle === 0 ? socialReq : bondReq,
      rewardText: '+50 bạc · Sức khỏe +10',
      reward: { silver: 50, health: 10, log: `Hoàn thành Nhiệm vụ Triều đại (Nhân duyên): nhận 50 bạc & +10 Sức khỏe.` }
    }
  ];
}

function injectDynastyQuests(state) {
  const host = document.querySelector('#app .quick-activities');
  if (!host || !state?.p || state.intro || !state.p.alive) return;
  host.querySelector('.camtu-quest-card')?.remove();

  const cycle = Math.floor(Math.max(0, (state.p.months || 1) - 1) / 6) + 1;
  const claimed = getClaimedQuests();
  const quests = buildDynastyQuests(state);

  const card = document.createElement('section');
  card.className = 'camtu-quest-card';
  card.innerHTML = `
    <div class="camtu-goal-top">
      <strong>Nhiệm vụ Triều đại · Kỳ ${cycle}</strong>
      <span class="camtu-goal-pill">Chu kỳ 6 tháng</span>
    </div>
    <div class="camtu-quest-list">
      ${quests
        .map((q) => {
          const isClaimed = !!claimed[q.key];
          const done = q.cur >= q.req;
          const pct = Math.min(100, Math.round((Math.max(0, q.cur) / q.req) * 100));
          return `<div class="camtu-quest-item ${isClaimed ? 'claimed' : done ? 'ready' : ''}">
            <div class="camtu-quest-info">
              <strong>${q.title}</strong>
              <small>${q.rewardText} · Tiến độ ${Math.max(0, q.cur)}/${q.req}</small>
              <div class="camtu-goal-track"><span class="${done ? 'met' : ''}" style="width:${pct}%"></span></div>
            </div>
            <div class="camtu-quest-cta">
              ${
                isClaimed
                  ? '<span class="camtu-quest-done">✓ Đã nhận</span>'
                  : done
                    ? `<button type="button" class="camtu-quest-claim" data-claim-quest="${q.key}">Nhận thưởng</button>`
                    : `<span class="camtu-quest-pct">${pct}%</span>`
              }
            </div>
          </div>`;
        })
        .join('')}
    </div>
  `;

  card.onclick = (e) => {
    const btn = e.target.closest('[data-claim-quest]');
    if (!btn) return;
    const key = btn.dataset.claimQuest;
    const found = quests.find((q) => q.key === key);
    if (!found || getClaimedQuests()[key]) return;
    markQuestClaimed(key);
    playJadeChime('reward');
    window.__CAMTU__?.grantQuestReward?.(found.reward);
    window.__CAMTU__?.toast(`Nhận thưởng nhiệm vụ: ${found.rewardText}!`);
  };

  host.appendChild(card);
}

// --- Chronicle Filter Pills ---
function classifyLogText(text) {
  const t = text.toLowerCase();
  if (/thiện cảm|gặp|trò chuyện|tặng|hoàng đế|phi|cung nữ|tỷ muội|con/.test(t)) return 'people';
  if (/bạc|mua|bán|bổng lộc|rương|thưởng|y phục|trâm|thú|nhiệm vụ/.test(t)) return 'wealth';
  if (/lễ nghi|đọc sách|tài nghệ|đối đáp|công trạng|uy danh|y quan|khảo hạch/.test(t)) return 'train';
  return 'event';
}

function enhanceChronicle() {
  const journal = document.querySelector('#app .month-journal');
  if (!journal) return;

  if (!journal.querySelector('.camtu-log-tools')) {
    const tools = document.createElement('div');
    tools.className = 'camtu-log-tools';
    tools.setAttribute('data-camtu-ui', '1');
    tools.setAttribute('data-camtu-screen', 'home');
    const filters = [
      ['all', 'Tất cả'],
      ['event', 'Sự kiện'],
      ['people', 'Nhân duyên'],
      ['train', 'Rèn luyện'],
      ['wealth', 'Tài sản']
    ];
    tools.innerHTML = filters
      .map(
        ([id, label]) =>
          `<button type="button" class="camtu-log-chip ${id === activeLogFilter ? 'active' : ''}" data-log-filter="${id}">${label}</button>`
      )
      .join('');
    tools.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-log-filter]');
      if (!btn) return;
      activeLogFilter = btn.dataset.logFilter;
      tools.querySelectorAll('.camtu-log-chip').forEach((b) => b.classList.toggle('active', b === btn));
      applyLogFilter(journal);
    });
    const heading = journal.querySelector('.section-heading');
    if (heading) heading.insertAdjacentElement('afterend', tools);
  }
  applyLogFilter(journal);
}

function applyLogFilter(journal) {
  const items = journal.querySelectorAll('.journal-feed li');
  items.forEach((li) => {
    if (activeLogFilter === 'all') {
      li.classList.remove('camtu-hidden');
      return;
    }
    const cat = classifyLogText(li.textContent || '');
    li.classList.toggle('camtu-hidden', cat !== activeLogFilter);
  });
}

// --- Nhân Duyên 2.0: Court Faction Overview & Affinity Filter ---
function classifyNpcFaction(npc) {
  if (npc.id === 'emperor' || npc.id === 'prince' || /hoàng đế|thân vương|thái hậu|hoàng hậu/i.test(npc.role || '')) return 'royal';
  if (npc.gender === 'male' || /tướng|thừa tướng|thái y|đại thần/i.test(npc.role || '')) return 'court';
  if (/phi|tần|tiệp dư|mỹ nhân|tài nhân|quý nhân|đáp ứng|thường tại|tú nữ/i.test(npc.role || '')) return 'harem';
  return 'inner';
}

function enhanceRelationships(state, screen) {
  if (screen !== 'people' || !state?.npcs) return;
  const host = document.querySelector('#app .scroll-area .content.relationships');
  if (!host) return;
  host.querySelector('.camtu-factions-panel')?.remove();

  const alive = state.npcs.filter((n) => n.alive !== false && (n.met || n.talked || Number(n.bond || 0) !== 0));
  const groups = {
    royal: { name: 'Đế Hệ', items: [] },
    harem: { name: 'Hậu Cung', items: [] },
    court: { name: 'Triều Thần', items: [] },
    inner: { name: 'Nội Viện', items: [] }
  };
  for (const npc of alive) groups[classifyNpcFaction(npc)].items.push(npc);

  const panel = document.createElement('section');
  panel.className = 'camtu-factions-panel';
  panel.setAttribute('data-camtu-ui', '1');
  panel.setAttribute('data-camtu-screen', 'people');
  panel.innerHTML = `
    <div class="camtu-faction-grid">
      ${Object.values(groups)
        .map((g) => {
          const avg = g.items.length
            ? Math.round(g.items.reduce((s, n) => s + Number(n.bond || 0), 0) / g.items.length)
            : 0;
          return `<div class="camtu-faction-card">
            <span>${g.name}</span>
            <b>${g.items.length} người</b>
            <small>Thiện cảm TB: ${avg >= 0 ? '+' : ''}${avg}</small>
          </div>`;
        })
        .join('')}
    </div>
    <div class="camtu-people-controls">
      <div class="camtu-log-tools">
        ${[
          ['all', 'Tất cả'],
          ['friendly', 'Thân thiết ≥20'],
          ['neutral', 'Trung lập'],
          ['hostile', 'Bất hòa <0']
        ]
          .map(
            ([id, label]) =>
              `<button type="button" class="camtu-log-chip ${id === activePeopleFilter ? 'active' : ''}" data-people-filter="${id}">${label}</button>`
          )
          .join('')}
      </div>
      <input type="search" class="camtu-people-search" placeholder="Tìm tên hoặc chức vị…" value="${peopleSearchQuery.replace(/"/g, '&quot;')}">
    </div>
  `;

  const applyFilter = () => {
    const qLower = peopleSearchQuery.trim().toLowerCase();
    const cards = host.querySelectorAll('article.person-card, article.npc-card, .person-list > article, .people-list > article');
    cards.forEach((card) => {
      const txt = (card.textContent || '').toLowerCase();
      const bondMatch = txt.match(/thiện cảm[^-\d−]*([−-]?\d+)/i);
      const bond = bondMatch ? Number(bondMatch[1].replace('−', '-')) : 0;
      let ok = true;
      if (activePeopleFilter === 'friendly') ok = bond >= 20;
      else if (activePeopleFilter === 'neutral') ok = bond >= 0 && bond < 20;
      else if (activePeopleFilter === 'hostile') ok = bond < 0;
      if (ok && qLower) ok = txt.includes(qLower);
      card.style.display = ok ? '' : 'none';
    });
  };

  panel.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-people-filter]');
    if (!btn) return;
    activePeopleFilter = btn.dataset.peopleFilter;
    panel.querySelectorAll('[data-people-filter]').forEach((b) => b.classList.toggle('active', b === btn));
    applyFilter();
  });
  panel.querySelector('.camtu-people-search')?.addEventListener('input', (e) => {
    peopleSearchQuery = e.target.value;
    applyFilter();
  });

  const tabs = host.querySelector('.people-tabs');
  if (tabs) tabs.insertAdjacentElement('beforebegin', panel);
  else host.prepend(panel);
  applyFilter();
}

// --- Wardrobe 2.0: 5-Slot Outfit Presets ---
function loadPresets() {
  try {
    const raw = JSON.parse(localStorage.getItem(PRESETS_KEY) || '[]');
    return Array.isArray(raw) ? raw.slice(0, 5) : [];
  } catch {
    return [];
  }
}

function savePresets(list) {
  localStorage.setItem(PRESETS_KEY, JSON.stringify(list.slice(0, 5)));
}

function injectOutfitPresets(state, screen) {
  if (screen !== 'bag' || !state?.p) return;
  const content = document.querySelector('#app .scroll-area .content');
  if (!content) return;
  content.querySelector('.camtu-presets-bar')?.remove();

  const presets = loadPresets();
  const bar = document.createElement('section');
  bar.className = 'camtu-presets-bar';
  bar.setAttribute('data-camtu-ui', '1');
  bar.setAttribute('data-camtu-screen', 'bag');
  bar.innerHTML = `
    <div class="camtu-presets-head">
      <strong>Bộ Phối Nhanh (5 Ô)</strong>
      <small>Lưu trang phục hiện tại &amp; đổi 1 chạm</small>
    </div>
    <div class="camtu-presets-grid">
      ${Array.from({ length: 5 }, (_, idx) => {
        const slot = presets[idx];
        return `<div class="camtu-preset-slot ${slot ? 'filled' : ''}">
          <span>${slot ? slot.label : `Ô trống ${idx + 1}`}</span>
          <div class="camtu-preset-actions">
            ${slot ? `<button type="button" data-preset-apply="${idx}">Mặc</button>` : ''}
            <button type="button" class="save-btn" data-preset-save="${idx}">Lưu</button>
          </div>
        </div>`;
      }).join('')}
    </div>
  `;

  bar.addEventListener('click', (e) => {
    const saveBtn = e.target.closest('[data-preset-save]');
    if (saveBtn) {
      const idx = Number(saveBtn.dataset.presetSave);
      const ap = state.p.appearance;
      const list = loadPresets();
      while (list.length <= idx) list.push(null);
      list[idx] = {
        label: `Bộ ${idx + 1} · ${ap.robe}`,
        robe: ap.robe,
        ornament: ap.ornament ?? null,
        front: ap.front,
        back: ap.back,
        huadian: ap.huadian ?? null
      };
      savePresets(list);
      playJadeChime('reward');
      window.__CAMTU__?.toast(`Đã lưu bộ phối hiện tại vào Ô ${idx + 1}.`);
      injectOutfitPresets(state, screen);
      return;
    }
    const applyBtn = e.target.closest('[data-preset-apply]');
    if (applyBtn) {
      const idx = Number(applyBtn.dataset.presetApply);
      const slot = loadPresets()[idx];
      if (!slot) return;
      const res = window.__CAMTU__?.applyPreset(slot);
      if (res?.error) window.__CAMTU__?.toast(res.error);
      else {
        playJadeChime('theme');
        window.__CAMTU__?.toast(`Đã khoác ${slot.label}.`);
      }
    }
  });

  const title = content.querySelector('.section-title');
  if (title) title.insertAdjacentElement('afterend', bar);
  else content.prepend(bar);
}

// --- Inject Game Mode Selector inside Character Roll ("Một đời mới") ---
function injectIntroModePicker() {
  const sheet = document.querySelector('#modal-root .intro-sheet');
  if (!sheet || sheet.querySelector('.camtu-mode-picker')) return;
  const curMode = window.__CAMTU__?.getGameMode?.() || 'classic';

  const box = document.createElement('div');
  box.className = 'camtu-mode-picker';
  box.innerHTML = `
    <div class="camtu-mode-head"><strong>Chế độ chơi kiếp này</strong></div>
    <div class="camtu-mode-row">
      ${GAME_MODES.map(
        (m) => `<button type="button" class="camtu-mode-pill ${m.id === curMode ? 'active' : ''}" data-intro-mode="${m.id}" title="${m.desc}">
          <strong>${m.name}</strong><small>${m.badge}</small>
        </button>`
      ).join('')}
    </div>
  `;
  box.onclick = (e) => {
    const btn = e.target.closest('[data-intro-mode]');
    if (!btn) return;
    const next = btn.dataset.introMode;
    window.__CAMTU__?.setGameMode?.(next);
    box.querySelectorAll('[data-intro-mode]').forEach((b) => b.classList.toggle('active', b === btn));
    const info = GAME_MODES.find((m) => m.id === next);
    window.__CAMTU__?.toast(`Đã chọn chế độ: ${info?.name} — ${info?.desc}`);
  };

  const family = sheet.querySelector('.family');
  if (family) family.insertAdjacentElement('afterend', box);
  else sheet.appendChild(box);
}

// --- Studio Modal (Theme Picker + Game Mode + SFX + 3 Save Slots + Export/Import + Shortcuts) ---
async function mountStudioPanel() {
  const mount = document.querySelector('#modal-root [data-camtu-studio] .camtu-studio-mount');
  if (!mount) return;
  const theme = getTheme();
  const mode = window.__CAMTU__?.getGameMode?.() || 'classic';
  const sfx = isSfxEnabled();

  let slots = {};
  try {
    const res = await fetch('/api/saves/slots', { cache: 'no-store' });
    if (res.ok) slots = (await res.json()).slots || {};
  } catch {}

  const renderSlotRow = (slotNum) => {
    const s = slots[String(slotNum)];
    const meta = s
      ? `<strong>Ô ${slotNum} · ${s.name}</strong><small>Kiếp ${s.life} · ${s.rank} · ${Math.floor((s.ageMonths || 192) / 12)} tuổi</small>`
      : `<strong>Ô lưu ${slotNum} (Trống)</strong><small>Chưa có dữ liệu</small>`;
    return `<div class="camtu-slot-row">
      <div class="camtu-slot-meta">${meta}</div>
      <div class="camtu-slot-btns">
        <button type="button" data-slot-save="${slotNum}">Lưu</button>
        ${s ? `<button type="button" data-slot-load="${slotNum}">Tải</button>` : ''}
        ${s ? `<button type="button" data-slot-del="${slotNum}">Xóa</button>` : ''}
      </div>
    </div>`;
  };

  mount.innerHTML = `
    <div class="camtu-studio-section">
      <h3>Chủ đề Giao diện &amp; Âm thanh Ngọc Bội</h3>
      <div class="camtu-theme-cards">
        <button type="button" class="camtu-theme-card ${theme === 'porcelain' ? 'active' : ''}" data-pick-theme="porcelain">
          <div class="camtu-theme-swatches">
            <i style="background:#1b365d"></i><i style="background:#f3f6fa"></i><i style="background:#c84b31"></i>
          </div>
          <strong>Thanh Hoa Sứ</strong><br><small>Men lam · Bạch ngọc (Sáng)</small>
        </button>
        <button type="button" class="camtu-theme-card ${theme === 'obsidian' ? 'active' : ''}" data-pick-theme="obsidian">
          <div class="camtu-theme-swatches">
            <i style="background:#12151e"></i><i style="background:#d9b26a"></i><i style="background:#c94735"></i>
          </div>
          <strong>Hắc Kim Dạ Yến</strong><br><small>Sơn mài · Vàng khói (Tối)</small>
        </button>
      </div>
      <div style="margin-top:10px;display:flex;align-items:center;justify-content:space-between;gap:8px">
        <span style="font-size:12px">Hiệu ứng âm thanh ngọc bội ngũ cung</span>
        <button type="button" class="camtu-log-chip ${sfx ? 'active' : ''}" data-toggle-sfx>${sfx ? 'Đang bật' : 'Đã tắt'}</button>
      </div>
    </div>

    <div class="camtu-studio-section">
      <h3>Chế độ chơi (Game Mode)</h3>
      <div class="camtu-mode-row">
        ${GAME_MODES.map(
          (m) => `<button type="button" class="camtu-mode-pill ${m.id === mode ? 'active' : ''}" data-pick-mode="${m.id}" title="${m.desc}">
            <strong>${m.name}</strong><small>${m.badge}</small>
          </button>`
        ).join('')}
      </div>
      <p style="font-size:11.5px;margin:8px 0 0;opacity:.82">${GAME_MODES.find((m) => m.id === mode)?.desc || ''}</p>
    </div>

    <div class="camtu-studio-section">
      <h3>Quản lý 3 Ô Lưu Độc Lập</h3>
      <div class="camtu-slot-list">
        ${renderSlotRow(1)}
        ${renderSlotRow(2)}
        ${renderSlotRow(3)}
      </div>
      <div style="display:flex;gap:8px;margin-top:10px">
        <button type="button" class="subtle full" data-export-json>Xuất JSON dự phòng</button>
        <button type="button" class="subtle full" data-import-json>Nhập file JSON</button>
      </div>
      <input type="file" accept="application/json" style="display:none" data-import-input>
    </div>

    <div class="camtu-studio-section">
      <h3>Phím tắt nhanh (Desktop)</h3>
      <div class="camtu-kbd-grid">
        <div><kbd>1</kbd>–<kbd>8</kbd> Việc trong tháng</div>
        <div><kbd>Space</kbd> +1 Tháng mới</div>
        <div><kbd>H</kbd> Cuộc đời</div>
        <div><kbd>M</kbd> Hoàng cung</div>
        <div><kbd>B</kbd> Túi đồ</div>
        <div><kbd>R</kbd> Nhân duyên</div>
        <div><kbd>T</kbd> Đổi chủ đề</div>
        <div><kbd>Esc</kbd> Đóng bảng</div>
      </div>
    </div>
    <button class="text-button full" data-action="settings">← Menu</button>
  `;

  mount.onclick = async (e) => {
    const pick = e.target.closest('[data-pick-theme]');
    if (pick) {
      applyTheme(pick.dataset.pickTheme);
      playJadeChime('theme');
      mountStudioPanel();
      return;
    }

    if (e.target.closest('[data-toggle-sfx]')) {
      setSfxEnabled(!isSfxEnabled());
      if (isSfxEnabled()) playJadeChime('reward');
      mountStudioPanel();
      return;
    }

    const pickMode = e.target.closest('[data-pick-mode]');
    if (pickMode) {
      const m = window.__CAMTU__?.setGameMode?.(pickMode.dataset.pickMode);
      window.__CAMTU__?.toast(`Đã chuyển chế độ: ${GAME_MODES.find((x) => x.id === m)?.name}`);
      mountStudioPanel();
      return;
    }

    const saveBtn = e.target.closest('[data-slot-save]');
    if (saveBtn) {
      const slot = saveBtn.dataset.slotSave;
      const state = window.__CAMTU__?.getState();
      if (!state) return;
      const res = await fetch(`/api/saves/slots/${slot}`, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ state })
      });
      if (res.ok) {
        playJadeChime('reward');
        window.__CAMTU__?.toast(`Đã lưu tiến trình vào Ô ${slot}.`);
        mountStudioPanel();
      }
      return;
    }

    const loadBtn = e.target.closest('[data-slot-load]');
    if (loadBtn) {
      const slot = loadBtn.dataset.slotLoad;
      const res = await fetch(`/api/saves/slots/${slot}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        const r = window.__CAMTU__?.loadState(data.state);
        if (r?.ok) {
          playJadeChime('month');
          window.__CAMTU__?.toast(`Đã nạp tiến trình từ Ô ${slot}.`);
        }
      }
      return;
    }

    const delBtn = e.target.closest('[data-slot-del]');
    if (delBtn) {
      const slot = delBtn.dataset.slotDel;
      await fetch(`/api/saves/slots/${slot}`, { method: 'DELETE' });
      window.__CAMTU__?.toast(`Đã xóa Ô lưu ${slot}.`);
      mountStudioPanel();
      return;
    }

    if (e.target.closest('[data-export-json]')) {
      const state = window.__CAMTU__?.getState();
      if (!state) return;
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `camtu-kiep-${state.legacy?.lives || 1}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      window.__CAMTU__?.toast('Đã tải xuống file dự phòng JSON.');
      return;
    }

    if (e.target.closest('[data-import-json]')) {
      mount.querySelector('[data-import-input]')?.click();
    }
  };

  const fileInput = mount.querySelector('[data-import-input]');
  if (fileInput) {
    fileInput.onchange = async () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        const r = window.__CAMTU__?.loadState(parsed);
        if (r?.error) window.__CAMTU__?.toast(r.error);
        else window.__CAMTU__?.toast('Đã nhập bản lưu JSON thành công.');
      } catch {
        window.__CAMTU__?.toast('File JSON không hợp lệ.');
      }
    };
  }
}

// --- Keyboard Shortcuts ---
function setupShortcuts() {
  window.addEventListener('keydown', (e) => {
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.ctrlKey || e.metaKey || e.altKey) return;

    const modalOpen = !!window.__CAMTU__?.getModal();
    if (e.key === 'Escape' && modalOpen) {
      document.querySelector('#modal-root [data-action="close"]')?.click();
      return;
    }
    if (modalOpen) return;

    if (e.key >= '1' && e.key <= '8') {
      const btns = document.querySelectorAll('#app .quick-activities .activity-grid button');
      const target = btns[Number(e.key) - 1];
      if (target && !target.disabled) {
        e.preventDefault();
        target.click();
      }
      return;
    }

    if (e.code === 'Space') {
      const monthBtn = document.querySelector('#app .vn-next-cta, #app .month-button');
      if (monthBtn && !monthBtn.disabled) {
        e.preventDefault();
        monthBtn.click();
      }
      return;
    }

    const lower = e.key.toLowerCase();
    if (lower === 't') {
      e.preventDefault();
      toggleTheme();
    } else if (lower === 'h') {
      document.querySelector('#app .vn-dock [data-action="home"]')?.click();
    } else if (lower === 'm') {
      document.querySelector('#app .vn-dock [data-action="map"]')?.click();
    } else if (lower === 'b') {
      document.querySelector('#app .vn-dock [data-action="bag"]')?.click();
    } else if (lower === 'r') {
      document.querySelector('#app .vn-dock [data-action="people"]')?.click();
    }
  });
}

// --- Render Sync ---
function onGameRender(ev) {
  const detail = ev?.detail || {};
  const state = detail.state || window.__CAMTU__?.getState();
  const screen = detail.screen || window.__CAMTU__?.getScreen() || 'home';
  const modal = detail.modal ?? window.__CAMTU__?.getModal();

  // Trigger Hardcore monthly pressure once per month advance
  if (state?.p?.alive && !state.intro) {
    const mKey = `${state.legacy?.lives || 1}:${state.p.months}`;
    if (lastObservedMonth && lastObservedMonth !== mKey && state.p.months > 1) {
      lastObservedMonth = mKey;
      if (window.__CAMTU__?.getGameMode?.() === 'hardcore') {
        window.__CAMTU__?.applyHardcoreTick?.(mKey);
        return;
      }
    }
    lastObservedMonth = mKey;
  }

  // Clean up any data-camtu-ui widgets left over from OTHER screens (since nb() preserves data-camtu-ui nodes)
  document.querySelectorAll('[data-camtu-screen]').forEach((el) => {
    if (el.dataset.camtuScreen !== screen) el.remove();
  });

  const safeRun = (fn) => { try { fn(); } catch (err) { console.error('[macngoc-ui]', err); } };
  safeRun(() => updateThemeButton());
  safeRun(() => applyBeautyLayersGlobally());
  safeRun(() => enhanceStatRails(state));
  safeRun(() => enhanceActivityGrid(state));
  safeRun(() => injectProgressionHub(state));
  safeRun(() => enhanceChronicle());
  safeRun(() => injectStageVisualTools(state));
  safeRun(() => mountStageFxCanvas());
  safeRun(() => mountHeroAtmosphereAndAura(state));
  safeRun(() => injectOutfitPresets(state, screen));
  safeRun(() => enhanceWardrobeSalon(state, screen));
  safeRun(() => { if (screen === 'bag') upgradeWardrobeCoutureAndPreview(); });
  safeRun(() => enhancePalaceMapView(state, screen));
  safeRun(() => enhanceRelationships(state, screen));
  safeRun(() => enhanceLocationModal(state));
  safeRun(() => enhanceAppearanceStudio(state));
  safeRun(() => enhanceShopBoutique(state));
  safeRun(() => enhanceCraftWorkshop(state));
  safeRun(() => enhanceLegacyAndProfile(state));
  safeRun(() => { if (modal === 'online-donate') mountStudioPanel(); });
  safeRun(() => { if (document.querySelector('#modal-root .intro-sheet')) injectIntroModePicker(); });
}

// ==========================================================================
// V3.1 VISUAL & IMAGE TOOLS: STAGE ZOOM, LIGHTING, 60FPS FX & HỌA ẢNH STUDIO
// ==========================================================================
function getStageFilter() {
  return localStorage.getItem(STAGE_FILTER_KEY) || 'none';
}

function setStageFilter(id) {
  localStorage.setItem(STAGE_FILTER_KEY, id);
  const stage = document.querySelector('#app .ct-hero-stage');
  if (stage) {
    if (id === 'none') stage.removeAttribute('data-stage-filter');
    else stage.setAttribute('data-stage-filter', id);
  }
}

// Razor-Sharp SVG viewBox Zoom (ZERO CSS scale texture blur!)
function applyStageZoom(stage) {
  if (!stage) return;
  stage.classList.remove('ct-zoom-bust', 'ct-zoom-closeup');
  const svg = stage.querySelector('.vn-hero-rig svg');
  if (!svg) return;
  if (!svg.dataset.origVb) {
    const cur = svg.getAttribute('viewBox') || '0 0 320 620';
    svg.dataset.origVb = cur;
  }
  const orig = svg.dataset.origVb.split(/\s+/).map(Number);
  if (orig.length !== 4 || orig.some(Number.isNaN)) return;
  const [ox, oy, ow, oh] = orig;

  if (stageZoomLevel === 0) {
    svg.setAttribute('viewBox', svg.dataset.origVb);
  } else if (stageZoomLevel === 1) {
    // Crisp Bust crop
    stage.classList.add('ct-zoom-bust');
    const w = ow * 0.72;
    const h = oh * 0.72;
    svg.setAttribute('viewBox', `${(ox + (ow - w) / 2).toFixed(1)} ${(oy + oh * 0.02).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
  } else {
    // Razor-sharp Closeup on Face, Eyes, Huadian & Hairpin
    stage.classList.add('ct-zoom-closeup');
    const w = ow * 0.48;
    const h = oh * 0.48;
    svg.setAttribute('viewBox', `${(ox + (ow - w) / 2).toFixed(1)} ${(oy + oh * 0.015).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`);
  }
}

function injectStageVisualTools(state) {
  const stage = document.querySelector('#app .ct-hero-stage');
  if (!stage) return;

  const curFilter = getStageFilter();
  if (curFilter === 'none') stage.removeAttribute('data-stage-filter');
  else stage.setAttribute('data-stage-filter', curFilter);
  applyStageZoom(stage);

  if (stage.querySelector('.ct-visual-bar')) return;

  const bar = document.createElement('div');
  bar.className = 'ct-visual-bar';
  bar.setAttribute('data-camtu-ui', '1');
  bar.setAttribute('data-camtu-screen', 'home');
  bar.innerHTML = `
    <button type="button" class="ct-vis-btn ${stageZoomLevel > 0 ? 'active' : ''}" data-vis-zoom title="Thu phóng chân dung (Toàn thân / Bán thân / Cận mặt)" aria-label="Thu phóng chân dung">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2M11 8v6M8 11h6"/></svg>
    </button>
    <button type="button" class="ct-vis-btn ${curFilter !== 'none' ? 'active' : ''}" data-vis-filter title="Đổi bộ lọc ánh sáng sân khấu" aria-label="Bộ lọc ánh sáng">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 3v2.5M12 18.5V21M4.9 4.9l1.8 1.8m10.6 10.6 1.8 1.8M3 12h2.5m13 0H21M4.9 19.1l1.8-1.8m10.6-10.6 1.8-1.8"/><circle cx="12" cy="12" r="3.5"/></svg>
    </button>
    <button type="button" class="ct-vis-btn" data-vis-photo title="Họa Ảnh Studio · Chụp & xuất ảnh HD PNG" aria-label="Mở Họa Ảnh Studio">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6H8l1.6-2h4.8L16 6h1.5A2.5 2.5 0 0 1 20 8.5v9A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-9Z"/><circle cx="12" cy="12.5" r="3.2"/></svg>
    </button>
  `;

  bar.onclick = (e) => {
    e.stopPropagation();
    const zBtn = e.target.closest('[data-vis-zoom]');
    if (zBtn) {
      stageZoomLevel = (stageZoomLevel + 1) % 3;
      applyStageZoom(stage);
      zBtn.classList.toggle('active', stageZoomLevel > 0);
      playJadeChime('tap');
      const labels = ['Toàn thân', 'Bán thân', 'Cận cảnh diện mạo'];
      window.__CAMTU__?.toast(`Góc nhìn: ${labels[stageZoomLevel]}`);
      return;
    }
    const fBtn = e.target.closest('[data-vis-filter]');
    if (fBtn) {
      const idx = STAGE_FILTERS.findIndex((f) => f.id === getStageFilter());
      const next = STAGE_FILTERS[(idx + 1) % STAGE_FILTERS.length];
      setStageFilter(next.id);
      fBtn.classList.toggle('active', next.id !== 'none');
      playJadeChime('theme');
      window.__CAMTU__?.toast(`Ánh sáng sân khấu: ${next.name}`);
      return;
    }
    if (e.target.closest('[data-vis-photo]')) {
      playJadeChime('theme');
      openPhotoStudio(state);
    }
  };

  const hostCol = stage.querySelector('.vn-hero-column') || stage;
  hostCol.appendChild(bar);
}

// 60fps Seasonal Atmospheric Particle Canvas
function mountStageFxCanvas() {
  const stage = document.querySelector('#app .ct-hero-stage');
  if (!stage) {
    if (stageFxRaf) {
      cancelAnimationFrame(stageFxRaf);
      stageFxRaf = null;
    }
    return;
  }
  const season = stage.getAttribute('data-season') || 'spring';
  let canvas = stage.querySelector('.ct-fx-canvas');
  if (canvas && stageFxSeason === season && stageFxRaf) return;

  if (stageFxRaf) {
    cancelAnimationFrame(stageFxRaf);
    stageFxRaf = null;
  }
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.className = 'ct-fx-canvas';
    canvas.setAttribute('data-camtu-ui', '1');
    canvas.setAttribute('data-camtu-screen', 'home');
    stage.appendChild(canvas);
  }
  stageFxSeason = season;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const resize = () => {
    const rect = stage.getBoundingClientRect();
    canvas.width = Math.max(160, Math.round(rect.width));
    canvas.height = Math.max(240, Math.round(rect.height));
  };
  resize();

  const count = season === 'winter' ? 32 : 20;
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: season === 'summer' ? 1.8 + Math.random() * 2.2 : 3 + Math.random() * 4.5,
    vx: (Math.random() - 0.5) * 0.45,
    vy: season === 'summer' ? (Math.random() - 0.5) * 0.3 : 0.35 + Math.random() * 0.65,
    rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.03,
    phase: Math.random() * Math.PI * 2
  }));

  const tick = (t) => {
    if (!canvas.isConnected) {
      stageFxRaf = null;
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      p.x += p.vx + Math.sin(t * 0.001 + p.phase) * 0.25;
      p.y += p.vy;
      p.rot += p.vrot;
      if (p.y > canvas.height + 12) { p.y = -12; p.x = Math.random() * canvas.width; }
      if (p.y < -12) p.y = canvas.height + 12;
      if (p.x > canvas.width + 12) p.x = -12;
      if (p.x < -12) p.x = canvas.width + 12;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      if (season === 'spring') {
        ctx.fillStyle = 'rgba(255, 224, 232, 0.72)';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (season === 'summer') {
        const glow = 0.3 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.003 + p.phase));
        ctx.fillStyle = `rgba(244, 225, 146, ${glow})`;
        ctx.beginPath();
        ctx.arc(0, 0, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (season === 'autumn') {
        ctx.fillStyle = p.r > 5 ? 'rgba(218, 165, 68, 0.75)' : 'rgba(196, 78, 52, 0.75)';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.1, p.r * 0.6, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = 'rgba(240, 248, 255, 0.8)';
        ctx.beginPath();
        ctx.arc(0, 0, p.r * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    stageFxRaf = requestAnimationFrame(tick);
  };
  stageFxRaf = requestAnimationFrame(tick);
}

// Họa Ảnh Studio: Live Portrait Compositor + HD PNG Export
function loadImageSafe(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function renderCharacterSvgToImage() {
  const svgEl = document.querySelector('#app .ct-hero-stage .hero svg') || document.querySelector('#app .vn-mirror-rig svg');
  let clone;
  if (svgEl) {
    clone = svgEl.cloneNode(true);
    // Reset any cropped closeup viewBox back to full body for crisp studio framing
    if (svgEl.dataset.origVb) clone.setAttribute('viewBox', svgEl.dataset.origVb);
  } else {
    const html = window.__CAMTU__?.getHeroHtml?.();
    if (!html) return null;
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    clone = tmp.querySelector('svg');
  }
  if (!clone) return null;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');

  // Bake active Silk Dye + Beauty Studio filters directly into cloned SVG layers
  const dye = SILK_DYES.find((d) => d.id === getActiveSilkDye());
  const prefs = loadBeautyPrefs();
  const skin = SKIN_TONES.find((s) => s.id === prefs.skin);
  const hair = HAIR_COLORS.find((h) => h.id === prefs.hair);
  const makeup = MAKEUP_STYLES.find((m) => m.id === prefs.makeup);
  if (dye?.css && dye.css !== 'none') clone.querySelectorAll('[data-layer="robe"]').forEach((n) => (n.style.filter = dye.css));
  if (skin?.css) clone.querySelectorAll('[data-layer="head-base"], [data-layer="fitted-neck"]').forEach((n) => (n.style.filter = skin.css));
  if (hair?.css) clone.querySelectorAll('[data-layer="back-hair"], [data-layer="hair-under-openwork"], [data-layer="hair-under-cap"]').forEach((n) => (n.style.filter = hair.css));
  if (makeup?.css) clone.querySelectorAll('[data-layer="basic-blush"], [data-layer="face-makeup-top"], [data-layer="huadian"]').forEach((n) => (n.style.filter = makeup.css));

  // Inline all <image> hrefs as data URLs so canvas export stays 100% taint-free
  const imgNodes = [...clone.querySelectorAll('image')];
  await Promise.all(
    imgNodes.map(async (node) => {
      const href = node.getAttribute('href') || node.getAttribute('xlink:href');
      if (!href || href.startsWith('data:')) return;
      try {
        const res = await fetch(href);
        if (!res.ok) return;
        const blob = await res.blob();
        const dataUrl = await new Promise((r) => {
          const fr = new FileReader();
          fr.onload = () => r(fr.result);
          fr.onerror = () => r(null);
          fr.readAsDataURL(blob);
        });
        if (dataUrl) node.setAttribute('href', dataUrl);
      } catch {}
    })
  );

  const xml = new XMLSerializer().serializeToString(clone);
  const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const img = await loadImageSafe(url);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return img;
}

function loadPhotoAlbum() {
  try {
    const arr = JSON.parse(localStorage.getItem(PHOTO_ALBUM_KEY) || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch { return []; }
}

function savePhotoAlbum(arr) {
  try {
    localStorage.setItem(PHOTO_ALBUM_KEY, JSON.stringify(arr.slice(0, 12)));
    return true;
  } catch { return false; }
}

function drawCanvasParticles(ctx, W, H, fxType, seed = 42) {
  if (!fxType || fxType === 'none') return;
  let s = seed;
  const rnd = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0), s / 4294967296);

  if (fxType === 'moonbeam') {
    const g = ctx.createRadialGradient(W * 0.24, H * 0.16, 10, W * 0.24, H * 0.16, W * 0.65);
    g.addColorStop(0, 'rgba(255, 248, 224, 0.34)');
    g.addColorStop(0.5, 'rgba(186, 218, 250, 0.12)');
    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    return;
  }

  const count = fxType === 'snow' ? 65 : 42;
  for (let i = 0; i < count; i++) {
    const x = rnd() * W;
    const y = rnd() * H;
    const r = 4 + rnd() * 10;
    const rot = rnd() * Math.PI * 2;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    if (fxType === 'petals') {
      ctx.fillStyle = `rgba(255, 218, 228, ${0.45 + rnd() * 0.45})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.15, r * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (fxType === 'gold') {
      ctx.fillStyle = `rgba(244, 206, 118, ${0.4 + rnd() * 0.5})`;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
      ctx.fill();
    } else if (fxType === 'firefly') {
      const fg = ctx.createRadialGradient(0, 0, 1, 0, 0, r * 1.4);
      fg.addColorStop(0, 'rgba(255, 246, 180, 0.95)');
      fg.addColorStop(1, 'rgba(255, 232, 130, 0)');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.4, 0, Math.PI * 2);
      ctx.fill();
    } else if (fxType === 'snow') {
      ctx.fillStyle = `rgba(245, 250, 255, ${0.5 + rnd() * 0.45})`;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function openPhotoStudio(state) {
  document.querySelector('.ct-photo-backdrop')?.remove();
  const p = state?.p || {};
  const season = document.querySelector('#app .ct-hero-stage')?.getAttribute('data-season') || 'spring';

  const cfg = {
    tab: 'studio', // studio | album
    backdrop: PHOTO_BACKDROPS.some((b) => b.id === season) ? season : 'spring',
    filter: getStageFilter(),
    companion: 'none',
    fx: season === 'spring' ? 'petals' : season === 'summer' ? 'firefly' : season === 'winter' ? 'snow' : 'gold',
    frame: 'gold',
    ratio: 'portrait',
    scale: 100,
    offsetX: 0,
    offsetY: 0,
    seal: true,
    sealText: PHOTO_SEALS[0],
    verse: PHOTO_VERSES[1],
    seed: Math.floor(Math.random() * 99999)
  };

  const backdrop = document.createElement('div');
  backdrop.className = 'ct-photo-backdrop';
  document.body.appendChild(backdrop);

  let charImgPromise = renderCharacterSvgToImage();

  const renderShell = () => {
    const album = loadPhotoAlbum();
    const rDef = PHOTO_RATIOS.find((x) => x.id === cfg.ratio) || PHOTO_RATIOS[0];

    backdrop.innerHTML = `
      <div class="ct-photo-modal vn-photo-v2" role="dialog" aria-label="Cổ Phong Họa Ảnh Studio 2.0">
        <div class="ct-photo-head">
          <div style="display:flex;align-items:center;gap:12px">
            <h3>CỔ PHONG HỌA ẢNH · STUDIO 2.0</h3>
            <div style="display:flex;gap:5px">
              <button type="button" class="camtu-log-chip ${cfg.tab === 'studio' ? 'active' : ''}" data-ps-tab="studio">Phòng Chụp</button>
              <button type="button" class="camtu-log-chip ${cfg.tab === 'album' ? 'active' : ''}" data-ps-tab="album">Album (${album.length}/12)</button>
            </div>
          </div>
          <button type="button" class="ct-photo-close" aria-label="Đóng">✕</button>
        </div>
        ${
          cfg.tab === 'album'
            ? `<div class="ct-exp-body">
                ${
                  album.length
                    ? `<div class="ct-exp-grid">
                        ${album
                          .map(
                            (item, i) => `<article class="ct-exp-card">
                              <img class="ct-exp-thumb contain" style="height:210px" src="${item.data}" alt="${item.title}">
                              <h4>${item.title}</h4>
                              <small style="color:var(--vn-muted)">${item.date}</small>
                              <div style="display:flex;gap:6px;margin-top:4px">
                                <button type="button" class="primary full" data-alb-dl="${i}">Tải PNG</button>
                                <button type="button" class="subtle" data-alb-del="${i}">Xóa</button>
                              </div>
                            </article>`
                          )
                          .join('')}
                      </div>`
                    : `<p style="text-align:center;padding:36px 12px;color:var(--vn-muted)">Chưa có bức họa nào trong Album. Hãy bấm <b>Lưu vào Album</b> ở Phòng Chụp!</p>`
                }
              </div>`
            : `<div class="ct-photo-body vn-photo-v2-body">
                <div class="ct-photo-preview-wrap">
                  <canvas class="ct-photo-canvas" width="${rDef.w}" height="${rDef.h}" style="aspect-ratio:${rDef.w}/${rDef.h}"></canvas>
                </div>
                <div class="ct-photo-controls vn-photo-scroll">
                  <div class="vn-photo-quickrow">
                    <div class="ct-photo-chips" data-photo-ratio>
                      ${PHOTO_RATIOS.map((r) => `<button type="button" class="ct-photo-chip ${r.id === cfg.ratio ? 'active' : ''}" data-val="${r.id}">${r.name}</button>`).join('')}
                    </div>
                    <button type="button" class="ct-photo-chip" data-photo-rand>🎲 Ngẫu nhiên</button>
                  </div>

                  <div class="ct-photo-group">
                    <label>14 Bối cảnh cung đình</label>
                    <div class="ct-photo-chips" data-photo-bg>
                      ${PHOTO_BACKDROPS.map((b) => `<button type="button" class="ct-photo-chip ${b.id === cfg.backdrop ? 'active' : ''}" data-val="${b.id}">${b.name}</button>`).join('')}
                    </div>
                  </div>

                  <div class="ct-photo-group">
                    <label>Chụp chung nhân vật</label>
                    <div class="ct-photo-chips" data-photo-comp>
                      ${PHOTO_COMPANIONS.map((c) => `<button type="button" class="ct-photo-chip ${c.id === cfg.companion ? 'active' : ''}" data-val="${c.id}">${c.name}</button>`).join('')}
                    </div>
                  </div>

                  <div class="ct-photo-group">
                    <label>8 Bộ lọc ánh sáng &amp; màu phim</label>
                    <div class="ct-photo-chips" data-photo-filter>
                      ${STAGE_FILTERS.map((f) => `<button type="button" class="ct-photo-chip ${f.id === cfg.filter ? 'active' : ''}" data-val="${f.id}">${f.name}</button>`).join('')}
                    </div>
                  </div>

                  <div class="ct-photo-group">
                    <label>Hiệu ứng hạt &amp; ánh sáng (vẽ lên PNG)</label>
                    <div class="ct-photo-chips" data-photo-fx>
                      ${PHOTO_FX_TYPES.map((f) => `<button type="button" class="ct-photo-chip ${f.id === cfg.fx ? 'active' : ''}" data-val="${f.id}">${f.name}</button>`).join('')}
                    </div>
                  </div>

                  <div class="ct-photo-group">
                    <label>5 Kiểu khung tranh &amp; Ấn triện</label>
                    <div class="ct-photo-chips" data-photo-frame>
                      ${PHOTO_FRAMES.map((f) => `<button type="button" class="ct-photo-chip ${f.id === cfg.frame ? 'active' : ''}" data-val="${f.id}">${f.name}</button>`).join('')}
                    </div>
                    <div class="ct-photo-chips" style="margin-top:6px" data-photo-seal>
                      <button type="button" class="ct-photo-chip ${cfg.seal ? 'active' : ''}" data-toggle-seal>${cfg.seal ? '✓ Có ấn triện' : 'Ẩn ấn triện'}</button>
                      ${PHOTO_SEALS.map((s) => `<button type="button" class="ct-photo-chip ${cfg.sealText === s ? 'active' : ''}" data-seal-text="${s}">${s}</button>`).join('')}
                    </div>
                  </div>

                  <div class="ct-photo-group">
                    <label>Đề thơ cổ phong lên tranh</label>
                    <div style="display:flex;gap:6px">
                      <input type="text" class="vn-bs-input" data-photo-verse maxlength="64" value="${cfg.verse.replace(/"/g, '&quot;')}" placeholder="Nhập câu thơ hoặc để trống…">
                      <button type="button" class="ct-photo-chip" data-photo-nextverse>Đổi thơ</button>
                    </div>
                  </div>

                  <div class="ct-photo-group vn-photo-sliders">
                    <label>Thu phóng (${cfg.scale}%) · Dịch X (${cfg.offsetX}) · Dịch Y (${cfg.offsetY})</label>
                    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px">
                      <input type="range" min="70" max="185" value="${cfg.scale}" data-ps-range="scale" aria-label="Thu phóng">
                      <input type="range" min="-220" max="220" value="${cfg.offsetX}" data-ps-range="offsetX" aria-label="Dịch ngang">
                      <input type="range" min="-220" max="220" value="${cfg.offsetY}" data-ps-range="offsetY" aria-label="Dịch dọc">
                    </div>
                  </div>

                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px">
                    <button type="button" class="subtle" style="padding:10px;border-radius:10px;font-weight:700" data-photo-save-album>💾 Lưu vào Album</button>
                    <button type="button" class="ct-photo-export" style="margin:0" data-photo-download>⬇ Tải HD PNG (${rDef.w}×${rDef.h})</button>
                  </div>
                </div>
              </div>`
        }
      </div>
    `;

    if (cfg.tab === 'studio') draw();
  };

  const draw = async () => {
    const canvas = backdrop.querySelector('.ct-photo-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.save();
    ctx.clearRect(0, 0, W, H);

    const fDef = STAGE_FILTERS.find((x) => x.id === cfg.filter) || STAGE_FILTERS[0];
    ctx.filter = fDef.css;

    const bgDef = PHOTO_BACKDROPS.find((x) => x.id === cfg.backdrop) || PHOTO_BACKDROPS[0];
    const bgImg = await loadImageSafe(bgDef.src);
    if (bgImg) {
      const sc = Math.max(W / bgImg.width, H / bgImg.height);
      const dw = bgImg.width * sc;
      const dh = bgImg.height * sc;
      ctx.drawImage(bgImg, (W - dw) / 2, (H - dh) / 2, dw, dh);
    } else {
      ctx.fillStyle = '#142033';
      ctx.fillRect(0, 0, W, H);
    }

    ctx.filter = 'none';
    const vig = ctx.createLinearGradient(0, H * 0.52, 0, H);
    vig.addColorStop(0, 'rgba(8, 12, 20, 0)');
    vig.addColorStop(1, 'rgba(8, 12, 20, 0.76)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    // Optional Companion Medallion Portrait (when taking a Couple Photo!)
    const compDef = PHOTO_COMPANIONS.find((c) => c.id === cfg.companion);
    if (compDef?.src) {
      const cImg = await loadImageSafe(compDef.src);
      if (cImg) {
        ctx.save();
        const rad = Math.min(W, H) * 0.19;
        const cx = W * 0.76;
        const cy = H * 0.36;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.clip();
        ctx.filter = fDef.css;
        ctx.drawImage(cImg, cx - rad, cy - rad, rad * 2, rad * 2);
        ctx.restore();
        ctx.strokeStyle = '#e6c47e';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // Hero Character Composite with Scale & X/Y Pan
    const charImg = await charImgPromise;
    if (charImg) {
      ctx.save();
      ctx.filter = fDef.css;
      const baseH = H * 0.88 * (cfg.scale / 100);
      const baseW = (charImg.width / Math.max(1, charImg.height)) * baseH;
      const shiftLeft = compDef?.src ? -W * 0.1 : 0;
      const cx = (W - baseW) / 2 + shiftLeft + cfg.offsetX;
      const cy = H - baseH - H * 0.03 + cfg.offsetY;
      ctx.drawImage(charImg, cx, cy, baseW, baseH);
      ctx.restore();
    }

    // Atmospheric Particles Overlay
    drawCanvasParticles(ctx, W, H, cfg.fx, cfg.seed);

    // 5 Frame Styles
    if (cfg.frame === 'gold') {
      ctx.strokeStyle = 'rgba(226, 190, 118, 0.88)';
      ctx.lineWidth = 5;
      ctx.strokeRect(24, 24, W - 48, H - 48);
      ctx.strokeStyle = 'rgba(226, 190, 118, 0.44)';
      ctx.lineWidth = 2;
      ctx.strokeRect(38, 38, W - 76, H - 76);
    } else if (cfg.frame === 'qinghua') {
      ctx.strokeStyle = 'rgba(34, 78, 134, 0.9)';
      ctx.lineWidth = 14;
      ctx.strokeRect(18, 18, W - 36, H - 36);
      ctx.strokeStyle = 'rgba(235, 244, 255, 0.85)';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(32, 32, W - 64, H - 64);
    } else if (cfg.frame === 'scroll') {
      ctx.fillStyle = '#efe6d2';
      ctx.fillRect(0, 0, 42, H);
      ctx.fillRect(W - 42, 0, 42, H);
      ctx.strokeStyle = '#9c7840';
      ctx.lineWidth = 3;
      ctx.strokeRect(42, 0, W - 84, H);
    } else if (cfg.frame === 'magazine') {
      ctx.fillStyle = 'rgba(12, 18, 30, 0.65)';
      ctx.fillRect(0, 0, W, 92);
      ctx.fillStyle = '#f2d394';
      ctx.font = '700 42px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('MẶC NGỌC HOA CHƯƠNG', W / 2, 62);
      ctx.textAlign = 'left';
    }

    // Poetic Calligraphy Verse (top-left vertical/editorial plaque)
    if (cfg.verse?.trim()) {
      ctx.save();
      ctx.fillStyle = 'rgba(12, 16, 26, 0.66)';
      const vx = cfg.frame === 'scroll' ? 62 : 48;
      const vy = cfg.frame === 'magazine' ? 114 : 56;
      ctx.font = 'italic 600 24px Georgia, serif';
      const tw = Math.min(W - 140, ctx.measureText(cfg.verse).width + 36);
      ctx.fillRect(vx, vy, tw, 46);
      ctx.strokeStyle = 'rgba(226, 190, 118, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(vx, vy, tw, 46);
      ctx.fillStyle = '#f8f2e4';
      ctx.fillText(cfg.verse, vx + 18, vy + 31);
      ctx.restore();
    }

    // Name Plaque + Custom Red Seal
    if (cfg.seal) {
      const name = p.name || 'Vô danh';
      const rank = document.querySelector('#app .vn-rank-crest strong')?.textContent?.trim() || 'Ngọc Điện';
      const life = state?.legacy?.lives || 1;
      const padX = cfg.frame === 'scroll' ? 62 : 52;

      ctx.fillStyle = 'rgba(12, 16, 26, 0.78)';
      ctx.fillRect(padX, H - 142, W - padX * 2, 92);
      ctx.strokeStyle = 'rgba(226, 190, 118, 0.6)';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(padX, H - 142, W - padX * 2, 92);

      ctx.fillStyle = '#f8f2e4';
      ctx.font = '700 32px Georgia, serif';
      ctx.fillText(name, padX + 24, H - 96);

      ctx.fillStyle = '#e2be76';
      ctx.font = '600 19px system-ui, sans-serif';
      ctx.fillText(`${rank} · Kiếp ${life}${compDef?.src ? ` · Cùng ${compDef.name}` : ''}`, padX + 24, H - 64);

      const sealX = W - padX - 88;
      ctx.fillStyle = '#b93424';
      ctx.fillRect(sealX, H - 130, 68, 68);
      ctx.strokeStyle = '#f2d394';
      ctx.lineWidth = 2;
      ctx.strokeRect(sealX + 4, H - 126, 60, 60);
      ctx.fillStyle = '#fff5e4';
      ctx.font = '700 17px Georgia, serif';
      const words = cfg.sealText.split(' ');
      ctx.fillText(words[0] || 'MẶC', sealX + 10, H - 102);
      ctx.fillText(words[1] || 'NGỌC', sealX + 8, H - 76);
    }

    ctx.restore();
  };

  backdrop.oninput = (e) => {
    const rng = e.target.closest('[data-ps-range]');
    if (rng) {
      cfg[rng.dataset.psRange] = Number(rng.value);
      const lbl = backdrop.querySelector('.vn-photo-sliders label');
      if (lbl) lbl.textContent = `Thu phóng (${cfg.scale}%) · Dịch X (${cfg.offsetX}) · Dịch Y (${cfg.offsetY})`;
      draw();
      return;
    }
    if (e.target.matches('[data-photo-verse]')) {
      cfg.verse = e.target.value;
      draw();
    }
  };

  backdrop.onclick = (e) => {
    if (e.target === backdrop || e.target.closest('.ct-photo-close')) {
      backdrop.remove();
      return;
    }
    const tabBtn = e.target.closest('[data-ps-tab]');
    if (tabBtn) { cfg.tab = tabBtn.dataset.psTab; renderShell(); return; }

    if (e.target.closest('[data-photo-rand]')) {
      cfg.backdrop = PHOTO_BACKDROPS[Math.floor(Math.random() * PHOTO_BACKDROPS.length)].id;
      cfg.filter = STAGE_FILTERS[Math.floor(Math.random() * STAGE_FILTERS.length)].id;
      cfg.fx = PHOTO_FX_TYPES[Math.floor(Math.random() * PHOTO_FX_TYPES.length)].id;
      cfg.frame = PHOTO_FRAMES[1 + Math.floor(Math.random() * (PHOTO_FRAMES.length - 1))].id;
      cfg.verse = PHOTO_VERSES[1 + Math.floor(Math.random() * (PHOTO_VERSES.length - 1))];
      cfg.seed = Math.floor(Math.random() * 99999);
      playJadeChime('theme');
      renderShell();
      return;
    }

    if (e.target.closest('[data-photo-nextverse]')) {
      const idx = PHOTO_VERSES.indexOf(cfg.verse);
      cfg.verse = PHOTO_VERSES[(idx + 1) % PHOTO_VERSES.length];
      const inp = backdrop.querySelector('[data-photo-verse]');
      if (inp) inp.value = cfg.verse;
      draw();
      return;
    }

    const rBtn = e.target.closest('[data-photo-ratio] [data-val]');
    if (rBtn) { cfg.ratio = rBtn.dataset.val; renderShell(); return; }

    const bgBtn = e.target.closest('[data-photo-bg] [data-val]');
    if (bgBtn) { cfg.backdrop = bgBtn.dataset.val; backdrop.querySelectorAll('[data-photo-bg] button').forEach((b) => b.classList.toggle('active', b === bgBtn)); draw(); return; }

    const cBtn = e.target.closest('[data-photo-comp] [data-val]');
    if (cBtn) { cfg.companion = cBtn.dataset.val; backdrop.querySelectorAll('[data-photo-comp] button').forEach((b) => b.classList.toggle('active', b === cBtn)); draw(); return; }

    const fBtn = e.target.closest('[data-photo-filter] [data-val]');
    if (fBtn) { cfg.filter = fBtn.dataset.val; backdrop.querySelectorAll('[data-photo-filter] button').forEach((b) => b.classList.toggle('active', b === fBtn)); draw(); return; }

    const fxBtn = e.target.closest('[data-photo-fx] [data-val]');
    if (fxBtn) { cfg.fx = fxBtn.dataset.val; cfg.seed = Math.floor(Math.random() * 99999); backdrop.querySelectorAll('[data-photo-fx] button').forEach((b) => b.classList.toggle('active', b === fxBtn)); draw(); return; }

    const frBtn = e.target.closest('[data-photo-frame] [data-val]');
    if (frBtn) { cfg.frame = frBtn.dataset.val; backdrop.querySelectorAll('[data-photo-frame] button').forEach((b) => b.classList.toggle('active', b === frBtn)); draw(); return; }

    if (e.target.closest('[data-toggle-seal]')) { cfg.seal = !cfg.seal; renderShell(); return; }

    const stBtn = e.target.closest('[data-seal-text]');
    if (stBtn) { cfg.sealText = stBtn.dataset.sealText; cfg.seal = true; backdrop.querySelectorAll('[data-seal-text]').forEach((b) => b.classList.toggle('active', b === stBtn)); draw(); return; }

    if (e.target.closest('[data-photo-save-album]')) {
      const canvas = backdrop.querySelector('.ct-photo-canvas');
      if (!canvas) return;
      // Save compact JPEG thumbnail into localStorage album (so 12 photos fit effortlessly!)
      const thumbCanvas = document.createElement('canvas');
      const sc = Math.min(1, 520 / Math.max(canvas.width, canvas.height));
      thumbCanvas.width = Math.round(canvas.width * sc);
      thumbCanvas.height = Math.round(canvas.height * sc);
      thumbCanvas.getContext('2d').drawImage(canvas, 0, 0, thumbCanvas.width, thumbCanvas.height);
      const data = thumbCanvas.toDataURL('image/jpeg', 0.82);
      const alb = loadPhotoAlbum();
      alb.unshift({
        title: `${p.name || 'Vô danh'} · ${PHOTO_BACKDROPS.find((x) => x.id === cfg.backdrop)?.name || ''}`,
        date: new Date().toLocaleString('vi-VN'),
        data
      });
      if (savePhotoAlbum(alb)) {
        playJadeChime('reward');
        window.__CAMTU__?.toast(`Đã lưu bức họa vào Album (${Math.min(12, alb.length)}/12)!`);
        const tab = backdrop.querySelector('[data-ps-tab="album"]');
        if (tab) tab.textContent = `Album (${Math.min(12, alb.length)}/12)`;
      } else {
        window.__CAMTU__?.toast('Bộ nhớ Album đã đầy, hãy xóa bớt ảnh cũ.');
      }
      return;
    }

    if (e.target.closest('[data-photo-download]')) {
      const canvas = backdrop.querySelector('.ct-photo-canvas');
      if (!canvas) return;
      try {
        const url = canvas.toDataURL('image/png');
        const a = document.createElement('a');
        a.href = url;
        a.download = `macngoc-${(p.name || 'chan-dung').replace(/\s+/g, '-')}-${cfg.ratio}.png`;
        a.click();
        playJadeChime('reward');
        window.__CAMTU__?.toast(`Đã xuất ảnh HD PNG (${canvas.width}×${canvas.height})!`);
      } catch {
        window.__CAMTU__?.toast('Không thể xuất ảnh PNG.');
      }
      return;
    }

    const dlIdx = e.target.closest('[data-alb-dl]');
    if (dlIdx) {
      const item = loadPhotoAlbum()[Number(dlIdx.dataset.albDl)];
      if (!item) return;
      const a = document.createElement('a');
      a.href = item.data;
      a.download = `album-macngoc-${Number(dlIdx.dataset.albDl) + 1}.jpg`;
      a.click();
      return;
    }

    const delIdx = e.target.closest('[data-alb-del]');
    if (delIdx) {
      const alb = loadPhotoAlbum();
      alb.splice(Number(delIdx.dataset.albDel), 1);
      savePhotoAlbum(alb);
      renderShell();
    }
  };

  renderShell();
}

// (Boot block moved to the absolute end of overhaul-ui.mjs to prevent ES module TDZ!)

// ============================================================================
// V5.2 OVERHAUL OF CẤM THÀNH (12 ILLUSTRATED LOCATION CARDS + UNIQUE MODALS)
// Replaces generic repeated palace-pavilion.webp & single-button location popup
// ============================================================================

const LOCATION_CATALOG = {
  'Điện Thừa Thiên': {
    id: 'throne', bg: 'assets/v35/empress-hall.webp', tag: 'Chính Điện',
    flavor: 'Nơi nghị sự tối cao của hoàng triều, cột son chạm rồng uy nghiêm rực rỡ.',
    special: { label: 'Quan sát lễ nghi triều đình · 1 TL', delta: { actions: -1, intelligence: 4, reputation: 4, merit: 3, log: 'Tại Điện Thừa Thiên: lĩnh hội điển lễ triều chính (Trí tuệ +4 · Uy danh +4 · Công trạng +3).' } }
  },
  'Cung Phượng Nghi': {
    id: 'phoenix', bg: 'assets/v58/crimson-dragon-phoenix.webp', tag: 'Trung Cung',
    flavor: 'Điện mẫu nghi rực sắc phượng hoàng, trung tâm quyền lực lục cung.',
    special: { label: 'Kính lễ học phong thái trung cung · 1 TL', delta: { actions: -1, beauty: 4, reputation: 5, envy: -4, log: 'Tại Cung Phượng Nghi: tu dưỡng phong thái đoan trang (Dung mạo +4 · Uy danh +5 · Đố kỵ -4).' } }
  },
  'Cung Liên Hoa': {
    id: 'lotus', bg: 'assets/overhaul/summer.jpg', tag: 'Tứ Cung',
    flavor: 'Tựa bên hồ sen thanh mát, hương hoa lan tỏa dịu lòng người.',
    special: { label: 'Thưởng sen điều tức dưỡng tâm · 1 TL', delta: { actions: -1, health: 12, envy: -8, beauty: 2, log: 'Tại Cung Liên Hoa: ngắm sen tĩnh tâm (Sức khỏe +12 · Đố kỵ -8 · Dung mạo +2).' } }
  },
  'Cung Vọng Nguyệt': {
    id: 'moon', bg: 'assets/v32/festival-plaza-v32.webp', tag: 'Tứ Cung',
    flavor: 'Lầu cao đón gió trăng thanh, chốn giao hội của thi từ và cầm khúc.',
    special: { label: 'Ngắm trăng vịnh thơ luyện cầm · 1 TL', delta: { actions: -1, art: 5, speech: 3, favor: 2, log: 'Tại Cung Vọng Nguyệt: vịnh trăng gảy đàn (Tài nghệ +5 · Hoạt ngôn +3 · Ân điển +2).' } }
  },
  'Cung Ngọc Lan': {
    id: 'orchid', bg: 'assets/v121/kim-lan-courtyard.webp', tag: 'Tứ Cung',
    flavor: 'Sân điện thoảng hương ngọc lan trắng muốt, thanh nhã mà sâu lắng.',
    special: { label: 'Điều chế hương ngọc lan · 1 TL', delta: { actions: -1, beauty: 4, art: 4, silver: 25, log: 'Tại Cung Ngọc Lan: pha chế túi hương ngọc lan (Dung mạo +4 · Tài nghệ +4 · +25 bạc).' } }
  },
  'Ngự hoa viên': {
    id: 'garden', bg: 'assets/v91/date-garden.webp', tag: 'Danh Thắng',
    flavor: 'Trăm hoa đua nở quanh năm, nơi hội tụ những cuộc gặp gỡ định mệnh.',
    special: { label: 'Hái hoa thưởng cảnh tìm kỳ ngộ · 1 TL', delta: { actions: -1, beauty: 3, luck: 4, silver: 30, envy: -4, log: 'Tại Ngự hoa viên: hái hoa gặp vận may (Dung mạo +3 · May mắn +4 · +30 bạc · Đố kỵ -4).' } }
  },
  'Thủy Tạ': {
    id: 'pavilion', bg: 'assets/overhaul/spring.jpg', tag: 'Ven Hồ',
    flavor: 'Lầu nước soi bóng mây trời, gió mát đưa hương trà tỏa khắp mặt hồ.',
    special: { label: 'Thả hoa đăng cầu bình an · 1 TL', delta: { actions: -1, envy: -9, kindness: 3, favor: 2, log: 'Tại Thủy Tạ: thả hoa đăng trên mặt hồ (Đố kỵ -9 · Thiện +3 · Ân điển +2).' } }
  },
  'Tàng Thư các': {
    id: 'library', bg: 'assets/overhaul/autumn.jpg', tag: 'Thư Khố',
    flavor: 'Nghìn cuốn cổ tịch sử ký và binh pháp lưu giữ trí tuệ nhiều triều đại.',
    special: { label: 'Đọc mật điển lịch sử · 1 TL', delta: { actions: -1, intelligence: 6, merit: 3, log: 'Tại Tàng Thư các: nghiên cứu cổ tịch mật điển (Trí tuệ +6 · Công trạng +3).' } }
  },
  'Thái Y viện': {
    id: 'medical', bg: 'assets/inner-court/courtyard.webp', tag: 'Y Dược',
    flavor: 'Hương thuốc bắc quyện trong sân tĩnh, nơi chăm lo sức khỏe toàn cung.',
    special: { label: 'Bắt mạch & học nhận biết dược thảo · 1 TL', delta: { actions: -1, health: 16, intelligence: 3, log: 'Tại Thái Y viện: bồi bổ thể trạng & học dược tính (Sức khỏe +16 · Trí tuệ +3).' } }
  },
  'Thượng Phục cục': {
    id: 'wardrobe', bg: 'assets/v35/consort-hall.webp', tag: 'Chế Tác',
    flavor: 'Gấm vóc tơ lụa sắc màu rực rỡ, nơi thêu nên lễ phục chốn cung đình.',
    special: { label: 'Phụ thêu gấm nhận thưởng · 1 TL', delta: { actions: -1, art: 4, beauty: 3, silver: 40, log: 'Tại Thượng Phục cục: phụ giúp thêu gấm cao cấp (Tài nghệ +4 · Dung mạo +3 · +40 bạc).' } }
  },
  'Cửa Chu Tước': {
    id: 'gate', bg: 'assets/v121/kim-lan-temple.webp', tag: 'Nam Môn',
    flavor: 'Cổng son nối hoàng thành với kinh đô phồn hoa, nơi tin tức lưu thông tấp nập.',
    special: { label: 'Nghe tin phố chợ kinh thành · 1 TL', delta: { actions: -1, speech: 5, silver: 45, log: 'Tại Cửa Chu Tước: thu thập tin tức kinh thành (Hoạt ngôn +5 · +45 bạc).' } }
  },
  'Ngự Thiện phòng': {
    id: 'kitchen', bg: 'assets/v35/shop-pastries.webp', tag: 'Ẩm Thực',
    flavor: 'Hương trà điểm tâm và mỹ vị hoàng gia thơm ngát suốt bốn mùa.',
    special: { label: 'Học chế điểm tâm ngự thiện · 1 TL', delta: { actions: -1, health: 12, silver: 35, envy: -5, log: 'Tại Ngự Thiện phòng: chế biến điểm tâm ngự thiện (Sức khỏe +12 · +35 bạc · Đố kỵ -5).' } }
  }
};

let mapViewMode = 'cards'; // 'cards' | 'map'

function enhancePalaceMapView(state, screen) {
  if (screen !== 'map' || !state?.p) return;
  const content = document.querySelector('#app .map-content');
  if (!content) return;

  // Toggle bar (12 Cung Điện Cards vs Classic Map)
  let switcher = content.querySelector('.vn-map-switcher');
  if (!switcher) {
    switcher = document.createElement('div');
    switcher.className = 'vn-map-switcher';
    switcher.setAttribute('data-camtu-ui', '1');
    switcher.setAttribute('data-camtu-screen', 'map');
    switcher.innerHTML = `
      <button type="button" class="camtu-log-chip ${mapViewMode === 'cards' ? 'active' : ''}" data-map-mode="cards">❖ 12 Cung Điện (Thẻ Cảnh)</button>
      <button type="button" class="camtu-log-chip ${mapViewMode === 'map' ? 'active' : ''}" data-map-mode="map">🗺 Bản Đồ Tổng Quan</button>
    `;
    switcher.onclick = (e) => {
      const btn = e.target.closest('[data-map-mode]');
      if (!btn) return;
      mapViewMode = btn.dataset.mapMode;
      enhancePalaceMapView(state, screen);
    };
    const title = content.querySelector('.section-title');
    if (title) title.insertAdjacentElement('afterend', switcher);
    else content.prepend(switcher);
  } else {
    switcher.querySelectorAll('[data-map-mode]').forEach((b) => b.classList.toggle('active', b.dataset.mapMode === mapViewMode));
  }

  const mapStage = content.querySelector('.map-art-stage');
  let gallery = content.querySelector('.vn-palace-gallery');

  if (mapViewMode === 'map') {
    if (mapStage) mapStage.style.display = '';
    if (gallery) gallery.style.display = 'none';
    return;
  }

  if (mapStage) mapStage.style.display = 'none';
  if (!gallery) {
    gallery = document.createElement('div');
    gallery.className = 'vn-palace-gallery';
    gallery.setAttribute('data-camtu-ui', '1');
    gallery.setAttribute('data-camtu-screen', 'map');
    mapStage?.insertAdjacentElement('afterend', gallery);
  }
  gallery.style.display = '';

  const pins = [...content.querySelectorAll('.map-pins .map-place')];
  const positions = state.world?.positions || {};
  const npcs = state.npcs || [];

  gallery.innerHTML = pins
    .map((pin) => {
      const locId = pin.dataset.id;
      const aria = pin.getAttribute('aria-label') || '';
      const rawName = pin.querySelector('strong, span')?.textContent?.trim() || aria.split('·')[0].trim();
      const matchedKey = Object.keys(LOCATION_CATALOG).find(
        (k) => k.toLowerCase().includes(rawName.toLowerCase()) || rawName.toLowerCase().includes(k.toLowerCase())
      );
      const meta = LOCATION_CATALOG[matchedKey] || { bg: 'assets/v40/palace-pavilion.webp', tag: 'Cung Viện', flavor: 'Chốn cung đình trang nghiêm.' };
      const restricted = pin.classList.contains('restricted');
      const isMine = pin.classList.contains('my-palace');
      const present = npcs.filter((n) => n.alive !== false && positions[n.id] === locId);

      return `<article class="vn-loc-card ${restricted ? 'restricted' : ''} ${isMine ? 'mine' : ''}" data-loc-trigger="${locId}">
        <div class="vn-loc-banner" style="background-image:url('${meta.bg}')">
          <span class="vn-loc-tag">${isMine ? '✦ Cung của nàng' : meta.tag}</span>
          <span class="vn-loc-count">${present.length ? `${present.length} nhân vật` : 'Yên tĩnh'}</span>
        </div>
        <div class="vn-loc-body">
          <h4>${matchedKey || rawName}</h4>
          <p>${meta.flavor}</p>
          <div class="vn-loc-npcs">
            ${
              present.length
                ? present.slice(0, 3).map((n) => `<span>${n.name}</span>`).join('')
                : '<small>Không có người qua lại lúc này</small>'
            }
          </div>
          <button type="button" class="${restricted ? 'subtle' : 'primary'} full" data-loc-trigger="${locId}">${restricted ? 'Giới hạn chức vị · Xem' : 'Bước vào cung →'}</button>
        </div>
      </article>`;
    })
    .join('');

  gallery.onclick = (e) => {
    const trig = e.target.closest('[data-loc-trigger]');
    if (!trig) return;
    const locId = trig.dataset.locTrigger;
    const realPin = content.querySelector(`.map-pins .map-place[data-id="${locId}"]`);
    realPin?.click();
  };
}

function enhanceLocationModal(state) {
  const modal = document.querySelector('#modal-root .modal');
  if (!modal || !state?.p) return;
  const overview = modal.querySelector('.location-overview');
  if (!overview || modal.dataset.vnLocEnhanced) return;

  const heading = modal.querySelector('.section-title h2')?.textContent?.trim() || '';
  const meta = LOCATION_CATALOG[heading];
  if (!meta) return;
  modal.dataset.vnLocEnhanced = '1';

  // Find location id from visit button or map
  const visitBtn = modal.querySelector('[data-action="visit-location"]');
  const locId = visitBtn?.dataset?.id || '';
  const positions = state.world?.positions || {};
  const present = (state.npcs || []).filter((n) => n.alive !== false && locId && positions[n.id] === locId);
  const allowed = visitBtn && !visitBtn.disabled;

  // Replace generic repeated palace-pavilion.webp with lush full-width unique CG banner!
  const banner = document.createElement('div');
  banner.className = 'vn-loc-modal-hero';
  banner.style.backgroundImage = `url('${meta.bg}')`;
  banner.innerHTML = `
    <span class="vn-loc-tag">${meta.tag}</span>
    <p>${meta.flavor}</p>
  `;
  overview.replaceWith(banner);

  // Inject Live NPC Roster currently at this location!
  const roster = document.createElement('div');
  roster.className = 'vn-loc-roster';
  roster.innerHTML = `
    <small>Nhân vật đang có mặt (${present.length}):</small>
    <div class="vn-loc-npcs">
      ${present.length ? present.map((n) => `<span>${n.role ? n.role + ' ' : ''}${n.name}</span>`).join('') : '<small>Hiện không có nhân vật quen mặt tại đây.</small>'}
    </div>
  `;
  banner.insertAdjacentElement('afterend', roster);

  // Inject Location-Specific Special Action Button right below Visit button!
  if (allowed && meta.special && state.p.alive) {
    const spBtn = document.createElement('button');
    spBtn.type = 'button';
    spBtn.className = 'vn-loc-special-btn full';
    spBtn.innerHTML = `✦ ${meta.special.label}`;
    spBtn.onclick = () => {
      const res = window.__CAMTU__?.applyDelta?.(meta.special.delta);
      if (res?.error) {
        window.__CAMTU__?.toast(res.error);
        return;
      }
      playJadeChime('reward');
      window.__CAMTU__?.toast(meta.special.delta.log);
      document.querySelector('#modal-root [data-action="close"]')?.click();
    };
    const tip = modal.querySelector('.tip');
    if (tip) tip.insertAdjacentElement('afterend', spBtn);
    else modal.querySelector('.modal-content')?.appendChild(spBtn);
  }
}

  // Single unified camtu:render pipeline already invokes enhancePalaceMapView & enhanceLocationModal


// ============================================================================
// V5.3 TỦ Y PHỤC 3.0: LIVE DRESS-UP MIRROR, XƯỞNG MAY MẶC NGỌC, 8 SẮC NHUỘM LỤA
// ============================================================================

const SILK_DYE_KEY = 'camtu-silk-dye';
const FREE_WEAR_KEY = 'camtu-free-wear';

const SILK_DYES = [
  { id: 'none', name: 'Nguyên Sắc', color: '#d8cfc0', css: 'none' },
  { id: 'qinghua', name: 'Thanh Hoa', color: '#2b5f9e', css: 'hue-rotate(190deg) saturate(1.18)' },
  { id: 'vermilion', name: 'Chu Sa', color: '#c43e2d', css: 'hue-rotate(-18deg) saturate(1.32)' },
  { id: 'jade', name: 'Bích Ngọc', color: '#248f73', css: 'hue-rotate(115deg) saturate(1.12)' },
  { id: 'wisteria', name: 'Tử Đằng', color: '#7a52a8', css: 'hue-rotate(255deg) saturate(1.18)' },
  { id: 'imperial', name: 'Hoàng Kim', color: '#d6a23d', css: 'sepia(0.45) saturate(1.45) brightness(1.04)' },
  { id: 'blossom', name: 'Hồng Mai', color: '#d97290', css: 'hue-rotate(-32deg) saturate(1.22) brightness(1.03)' },
  { id: 'ink', name: 'Mặc Lụa', color: '#2d3748', css: 'saturate(0.35) contrast(1.14) brightness(0.9)' }
];

let wardrobeSearch = '';

function getActiveSilkDye() {
  return localStorage.getItem(SILK_DYE_KEY) || 'none';
}

function applySilkDyeGlobally() {
  const id = getActiveSilkDye();
  const dye = SILK_DYES.find((d) => d.id === id) || SILK_DYES[0];
  document.documentElement.setAttribute('data-silk-dye', dye.id);
  document.querySelectorAll('#app .vn-hero-rig svg [data-layer="robe"], #app .vn-mirror-rig svg [data-layer="robe"]').forEach((el) => {
    el.style.filter = dye.css === 'none' ? '' : dye.css;
  });
  // Fallback: tint subtle robe layer via CSS custom property on hero
  document.documentElement.style.setProperty('--vn-silk-dye-filter', dye.css === 'none' ? 'none' : dye.css);
}

function enhanceWardrobeSalon(state, screen) {
  applySilkDyeGlobally();
  if (screen !== 'bag' || !state?.p) return;
  const content = document.querySelector('#app .scroll-area .content');
  if (!content) return;

  content.querySelector('.vn-wardrobe-salon')?.remove();

  const stats = window.__CAMTU__?.getWardrobeCounts?.() || {};
  const heroHtml = window.__CAMTU__?.getHeroHtml?.() || '';
  const freeWear = localStorage.getItem(FREE_WEAR_KEY) === '1';
  const curDye = getActiveSilkDye();

  const salon = document.createElement('section');
  salon.className = 'vn-wardrobe-salon';
  salon.setAttribute('data-camtu-ui', '1');
  salon.setAttribute('data-camtu-screen', 'bag');
  salon.innerHTML = `
    <div class="vn-mirror-col">
      <div class="vn-mirror-stage">
        <div class="vn-mirror-rig">${heroHtml}</div>
      </div>
      <div class="vn-mirror-meta">
        <strong>${stats.robeName || 'Y phục hiện tại'}</strong>
        <small>${stats.ornName || 'Chưa cài trâm'}</small>
        <div class="vn-mirror-badges">
          <span>Xa xỉ <b>${stats.luxury || 0}</b></span>
          <span>Dung mạo <b>+${stats.beauty || 0}</b></span>
          <span>Tài nghệ <b>+${stats.art || 0}</b></span>
        </div>
        <div class="vn-mirror-btns">
          <button type="button" class="subtle" data-wd-random>🎲 Phối ngẫu nhiên</button>
          <button type="button" class="subtle" data-open-appear>✨ Sửa diện mạo</button>
          <button type="button" class="primary" style="grid-column:1/-1" data-camtu-photo-open>📷 Mở Họa Ảnh Studio</button>
        </div>
      </div>
    </div>

    <div class="vn-tailor-col">
      <div class="vn-tailor-head">
        <div>
          <h3>Xưởng May Mặc Ngọc</h3>
          <small>Sở hữu ${stats.robes || 0}/${stats.totalRobes || 139} y phục · ${stats.hairs || 0}/${stats.totalHairs || 127} trâm · Hiện có <b>${state.p.silver} bạc</b></small>
        </div>
        <button type="button" class="camtu-log-chip ${freeWear ? 'active' : ''}" data-wd-freewear title="Cho phép cung nữ mặc mọi bộ y phục & trâm đã sở hữu">${freeWear ? '✦ Đang Mặc Tự Do' : 'Bật Mặc Tự Do'}</button>
      </div>

      <div class="vn-tailor-grid">
        <button type="button" class="vn-tailor-btn" data-tailor="robe-common">
          <strong>May Lụa Thanh Nhã</strong>
          <small>Y phục Thường / Đẹp · <b>120 bạc</b></small>
        </button>
        <button type="button" class="vn-tailor-btn" data-tailor="robe-fine">
          <strong>May Gấm Tinh Xảo</strong>
          <small>Y phục Tinh Xảo · <b>240 bạc</b></small>
        </button>
        <button type="button" class="vn-tailor-btn gold" data-tailor="robe-rare">
          <strong>May Phượng Bào Trân Bảo</strong>
          <small>Y phục Quý Giá / Trân Bảo · <b>420 bạc</b></small>
        </button>
        <button type="button" class="vn-tailor-btn" data-tailor="hair-any">
          <strong>Chế Tác Trâm Ngọc</strong>
          <small>Trang sức tóc chưa sở hữu · <b>140 bạc</b></small>
        </button>
      </div>

      <div class="vn-dye-box">
        <div class="vn-dye-head">
          <strong>Nhuộm Lụa Họa Sắc (8 Màu)</strong>
          <small>Đổi sắc y phục trực tiếp trên Gương &amp; Chính Điện</small>
        </div>
        <div class="vn-dye-row">
          ${SILK_DYES.map(
            (d) => `<button type="button" class="vn-dye-pill ${d.id === curDye ? 'active' : ''}" data-wd-dye="${d.id}">
              <i style="background:${d.color}"></i><span>${d.name}</span>
            </button>`
          ).join('')}
        </div>
      </div>
    </div>
  `;

  salon.onclick = (e) => {
    if (e.target.closest('[data-wd-random]')) {
      window.__CAMTU__?.randomizeOwnedLook?.();
      playJadeChime('theme');
      window.__CAMTU__?.toast('Đã đổi phối đồ ngẫu nhiên từ tủ đồ!');
      return;
    }
    if (e.target.closest('[data-wd-freewear]')) {
      const next = localStorage.getItem(FREE_WEAR_KEY) === '1' ? '0' : '1';
      localStorage.setItem(FREE_WEAR_KEY, next);
      playJadeChime('theme');
      window.__CAMTU__?.toast(next === '1' ? 'Đã bật Mặc Tự Do — cung nữ có thể mặc mọi y phục & trâm!' : 'Đã khôi phục quy định phẩm cấp cung nữ.');
      window.__CAMTU__?.rerender?.();
      return;
    }
    const dyeBtn = e.target.closest('[data-wd-dye]');
    if (dyeBtn) {
      localStorage.setItem(SILK_DYE_KEY, dyeBtn.dataset.wdDye);
      applySilkDyeGlobally();
      playJadeChime('tap');
      const d = SILK_DYES.find((x) => x.id === dyeBtn.dataset.wdDye);
      window.__CAMTU__?.toast(`Đã nhuộm sắc lụa: ${d?.name}`);
      salon.querySelectorAll('[data-wd-dye]').forEach((b) => b.classList.toggle('active', b === dyeBtn));
      return;
    }
    const tBtn = e.target.closest('[data-tailor]');
    if (tBtn) {
      const plans = {
        'robe-common': { type: 'robe', minRarity: 0, maxRarity: 1, cost: 120, label: 'May Lụa Thanh Nhã' },
        'robe-fine': { type: 'robe', minRarity: 2, maxRarity: 2, cost: 240, label: 'May Gấm Tinh Xảo' },
        'robe-rare': { type: 'robe', minRarity: 3, maxRarity: 4, cost: 420, label: 'May Phượng Bào Trân Bảo' },
        'hair-any': { type: 'hair', minRarity: 0, maxRarity: 4, cost: 140, label: 'Chế Tác Trâm Ngọc' }
      };
      const plan = plans[tBtn.dataset.tailor];
      if (!plan) return;
      const res = window.__CAMTU__?.tailorItem?.(plan);
      if (res?.error) {
        window.__CAMTU__?.toast(res.error);
      } else {
        playJadeChime('reward');
        window.__CAMTU__?.toast(`May thành công "${res.item.name}"!`);
      }
    }
  };

  // Search bar for quick filtering of wardrobe items (preserve focus across renders!)
  let searchBar = content.querySelector('.vn-bag-search-bar');
  const applySearch = () => {
    const q = wardrobeSearch.trim().toLowerCase();
    content.querySelectorAll('.inventory-grid .item-card, .wardrobe-card, .item-card').forEach((card) => {
      if (!q) { card.style.display = ''; return; }
      card.style.display = (card.textContent || '').toLowerCase().includes(q) ? '' : 'none';
    });
  };
  if (!searchBar) {
    searchBar = document.createElement('div');
    searchBar.className = 'vn-bag-search-bar';
    searchBar.setAttribute('data-camtu-ui', '1');
    searchBar.setAttribute('data-camtu-screen', 'bag');
    searchBar.innerHTML = `<input type="search" class="vn-bag-search-input" placeholder="Tìm tên y phục, trâm, kiểu tóc hoặc thú cưng…" value="${wardrobeSearch.replace(/"/g, '&quot;')}">`;
    searchBar.querySelector('input').addEventListener('input', (e) => {
      wardrobeSearch = e.target.value;
      applySearch();
    });
    const tabs = content.querySelector('.tabs');
    if (tabs) tabs.insertAdjacentElement('afterend', searchBar);
  }

  const title = content.querySelector('.section-title');
  if (title) title.insertAdjacentElement('afterend', salon);
  else content.prepend(salon);
  applySilkDyeGlobally();
  applySearch();
}


// ============================================================================
// V6.0 LIVE2D ATMOSPHERE, 12 ANIMATED COUTURE SETS, TAP-TO-REACT HERO &
// LIVE 139-OUTFIT MIRROR PREVIEW + EXACT TAILORING
// ============================================================================

const COUTURE_SET_KEY = 'camtu-couture-set';

const COUTURE_SETS = [
  { id: 'none', name: 'Tự Nhiên', dye: 'none', aura: '', color: '#c8bfb0' },
  { id: 'thanh-hoa', name: 'Thanh Hoa Vụ Ảnh', dye: 'qinghua', aura: 'jade', color: '#3b82b6' },
  { id: 'phuong-vu', name: 'Phượng Vũ Kim Lũ', dye: 'imperial', aura: 'gold', color: '#e2b454' },
  { id: 'chu-sa', name: 'Chu Sa Huyết Điệp', dye: 'vermilion', aura: 'crimson', color: '#d44c3b' },
  { id: 'bich-thuy', name: 'Bích Thủy Liên Hoa', dye: 'jade', aura: 'jade', color: '#28a384' },
  { id: 'tu-vi', name: 'Tử Vi Dạ Yến', dye: 'wisteria', aura: 'wisteria', color: '#9c6ade' },
  { id: 'hong-mai', name: 'Hồng Mai Tuyết Ảnh', dye: 'blossom', aura: 'snow', color: '#e47c9d' },
  { id: 'huyen-mac', name: 'Huyền Mặc Đế Hậu', dye: 'ink', aura: 'gold', color: '#3a465c' },
  { id: 'nguyet-lo', name: 'Nguyệt Lộ Ngân Sa', dye: 'none', aura: 'moon', color: '#9ac2e8' },
  { id: 'xuan-yen', name: 'Xuân Yến Trường An', dye: 'blossom', aura: 'crimson', color: '#e68c9a' },
  { id: 'thu-phong', name: 'Thu Phong Cẩm Tú', dye: 'imperial', aura: 'crimson', color: '#d9903b' },
  { id: 'cuu-trong', name: 'Cửu Trọng Mặc Ngọc', dye: 'wisteria', aura: 'gold', color: '#7b52ab' }
];

const HERO_QUOTES = {
  spring: [
    'Gió xuân qua thềm ngọc, hoa mai rơi nhẹ như lời hẹn ước.',
    'Một tách trà bạch cúc sáng sớm đủ giữ lòng tĩnh lặng giữa cung sâu.',
    'Mảnh trâm mặc ngọc trong tay áo dường như đang nhắc ta chuyện xưa.'
  ],
  summer: [
    'Hương sen đầu hạ lan khắp mặt hồ, mát dịu cả nỗi lo trong lòng.',
    'Trời hạ trong xanh, thích hợp luyện cổ cầm bên Thủy Tạ.',
    'Gấm lụa nhẹ bay trong gió hồ, khí chất đoan trang tự nhiên tỏa sáng.'
  ],
  autumn: [
    'Lá ngân hạnh rơi đầy sân điện, mùa thu hoàng thành thật trầm mặc.',
    'Đêm thu gió lạnh, lòng người chốn thâm cung lại càng khó đoán.',
    'Đèn lồng đã thắp sáng hành lang, đã đến lúc suy tính bước cờ tiếp theo.'
  ],
  winter: [
    'Tuyết phủ mái ngói thanh hoa, giữa giá rét càng rõ bản lĩnh người đứng vững.',
    'Lò trầm ấm áp trong điện, ngoài kia tuyết rơi như ngọc vỡ.',
    'Qua hết mùa đông lạnh giá này, vận mệnh của ta sẽ bước sang trang mới.'
  ]
};

let activeMirrorPreview = null; // { id, type, name, luxury, rarity, owned }
let speechTimer = null;

function getActiveCoutureSet() {
  const id = localStorage.getItem(COUTURE_SET_KEY) || 'none';
  return COUTURE_SETS.find((c) => c.id === id) || COUTURE_SETS[0];
}

function mountHeroAtmosphereAndAura(state) {
  const stage = document.querySelector('#app .ct-hero-stage');
  if (!stage) return;

  // Volumetric sunbeams layer
  if (!stage.querySelector('.vn-sunbeams')) {
    const sun = document.createElement('div');
    sun.className = 'vn-sunbeams';
    sun.setAttribute('data-camtu-ui', '1');
    sun.setAttribute('data-camtu-screen', 'home');
    stage.prepend(sun);
  }

  // Living Aura Halo behind hero character (auto activates for high luxury >= 45 OR Couture Set!)
  const heroCol = stage.querySelector('.vn-hero-column') || stage;
  let halo = heroCol.querySelector('.vn-aura-halo');
  if (!halo) {
    halo = document.createElement('div');
    halo.className = 'vn-aura-halo';
    halo.setAttribute('data-camtu-ui', '1');
    halo.setAttribute('data-camtu-screen', 'home');
    heroCol.prepend(halo);
  }
  const couture = getActiveCoutureSet();
  const wd = window.__CAMTU__?.getWardrobeCounts?.() || {};
  let aura = couture.aura;
  if (!aura && (wd.luxury || 0) >= 85) aura = 'gold';
  else if (!aura && (wd.luxury || 0) >= 45) aura = 'moon';

  if (aura) {
    halo.setAttribute('data-aura', aura);
    halo.classList.add('active');
  } else {
    halo.classList.remove('active');
  }
}

// Interactive Tap-to-React Hero Character + Speech Bubble
document.addEventListener('click', (e) => {
  const rig = e.target?.closest?.('#app .vn-hero-rig');
  if (!rig) return;
  const stage = rig.closest('.ct-hero-stage');
  const heroCol = rig.closest('.vn-hero-column');
  if (!stage || !heroCol) return;

  rig.classList.remove('vn-reacting');
  void rig.offsetWidth;
  rig.classList.add('vn-reacting');
  setTimeout(() => rig.classList.remove('vn-reacting'), 750);
  playJadeChime('tap');

  const season = stage.getAttribute('data-season') || 'spring';
  const st = window.__CAMTU__?.getState?.();
  const pool = [...(HERO_QUOTES[season] || HERO_QUOTES.spring)];
  if ((st?.p?.envy || 0) >= 40) pool.push('Ánh mắt quanh đây đầy ghen ghét… ta càng phải cẩn trọng từng lời ăn tiếng nói.');
  if ((window.__CAMTU__?.getWardrobeCounts?.()?.luxury || 0) >= 80) pool.push('Bộ cẩm y hoa lệ này thật xứng với khí độ Ngọc Điện!');
  const quote = pool[Math.floor(Math.random() * pool.length)];

  heroCol.querySelector('.vn-hero-speech')?.remove();
  const bubble = document.createElement('div');
  bubble.className = 'vn-hero-speech';
  bubble.setAttribute('data-camtu-ui', '1');
  bubble.setAttribute('data-camtu-screen', 'home');
  bubble.textContent = `“${quote}”`;
  heroCol.appendChild(bubble);
  clearTimeout(speechTimer);
  speechTimer = setTimeout(() => bubble.remove(), 3600);
});

// Augment Wardrobe 4.0 after salon render: add 12 Animated Couture Sets + Live 139-Outfit Mirror Preview & Exact Tailor!
function upgradeWardrobeCoutureAndPreview() {
  const salon = document.querySelector('#app .vn-wardrobe-salon');
  if (!salon) return;
  const tailorCol = salon.querySelector('.vn-tailor-col');
  if (!tailorCol) return;

  // 1. Mount 12 Animated Couture Sets strip
  if (!tailorCol.querySelector('.vn-couture-strip')) {
    const activeSet = getActiveCoutureSet();
    const strip = document.createElement('div');
    strip.className = 'vn-couture-strip';
    strip.innerHTML = `
      <div class="vn-couture-head">
        <strong>Cẩm Y Hào Quang · 12 Tuyệt Phẩm Động</strong>
        <small>Đổi màu lụa + vòng hào quang sống trên sân khấu</small>
      </div>
      <div class="vn-couture-grid">
        ${COUTURE_SETS.map(
          (c) => `<button type="button" class="vn-couture-btn ${c.id === activeSet.id ? 'active' : ''}" data-pick-couture="${c.id}">
            <i class="vn-couture-dot" style="background:${c.color};color:${c.color}"></i>
            <span>${c.name}</span>
          </button>`
        ).join('')}
      </div>
    `;
    strip.onclick = (e) => {
      const btn = e.target.closest('[data-pick-couture]');
      if (!btn) return;
      const set = COUTURE_SETS.find((x) => x.id === btn.dataset.pickCouture) || COUTURE_SETS[0];
      localStorage.setItem(COUTURE_SET_KEY, set.id);
      localStorage.setItem(SILK_DYE_KEY, set.dye);
      applySilkDyeGlobally();
      playJadeChime('theme');
      strip.querySelectorAll('[data-pick-couture]').forEach((b) => b.classList.toggle('active', b === btn));
      salon.querySelectorAll('[data-wd-dye]').forEach((b) => b.classList.toggle('active', b.dataset.wdDye === set.dye));
      window.__CAMTU__?.toast(`Đã khoác hào quang Cẩm Y: ${set.name}!`);
    };
    tailorCol.appendChild(strip);
  }

  // 2. Render Live Preview Banner if user is previewing an unowned/selected item on the Mirror
  const mirrorMeta = salon.querySelector('.vn-mirror-meta');
  if (mirrorMeta && activeMirrorPreview) {
    const rigEl = salon.querySelector('.vn-mirror-rig');
    const override = activeMirrorPreview.type === 'hair'
      ? { ornament: activeMirrorPreview.id }
      : { robe: activeMirrorPreview.id };
    if (rigEl) {
      rigEl.innerHTML = window.__CAMTU__?.previewLookHtml?.(override) || rigEl.innerHTML;
      applySilkDyeGlobally();
    }
    mirrorMeta.querySelector('.vn-preview-banner')?.remove();
    const costs = [120, 180, 280, 420, 560];
    const price = costs[Math.min(4, Math.max(0, activeMirrorPreview.rarity || 0))];
    const ban = document.createElement('div');
    ban.className = 'vn-preview-banner';
    ban.innerHTML = `
      <span>Thử: <b>${activeMirrorPreview.name}</b></span>
      <div style="display:flex;gap:4px">
        <button type="button" data-tailor-exact="${activeMirrorPreview.id}">${activeMirrorPreview.owned ? 'Mặc bộ này' : `May · ${price}b`}</button>
        <button type="button" data-preview-clear style="background:var(--ct-surface-2);color:var(--ct-ink)">✕</button>
      </div>
    `;
    ban.onclick = (e) => {
      e.stopPropagation();
      if (e.target.closest('[data-preview-clear]')) {
        activeMirrorPreview = null;
        window.__CAMTU__?.rerender?.();
        return;
      }
      const ex = e.target.closest('[data-tailor-exact]');
      if (ex) {
        const res = window.__CAMTU__?.tailorExactItem?.(ex.dataset.tailorExact);
        if (res?.error) window.__CAMTU__?.toast(res.error);
        else {
          activeMirrorPreview = null;
          playJadeChime('reward');
          window.__CAMTU__?.toast(res.alreadyOwned ? `Đã mặc "${res.item.name}"!` : `Đặt may riêng thành công "${res.item.name}" (-${res.cost} bạc)!`);
        }
      }
    };
    mirrorMeta.prepend(ban);
  }

  // 3. Inject "👁 Thử trên Gương" button on every Robe / Hair card in .inventory-grid!
  const cards = document.querySelectorAll('#app .inventory-grid .item-card');
  cards.forEach((card) => {
    const id = card.dataset.id || card.querySelector('[data-id]')?.dataset?.id;
    if (!id || (!id.startsWith('robe-') && !id.startsWith('hair-'))) return;
    if (card.querySelector('.vn-card-try-btn')) return;
    const info = window.__CAMTU__?.getItemInfo?.(id);
    if (!info) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'vn-card-try-btn';
    btn.setAttribute('data-camtu-ui', '1');
    btn.textContent = '👁 Thử trên Gương';
    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const st = window.__CAMTU__?.getState?.();
      activeMirrorPreview = {
        id: info.id,
        type: info.type,
        name: info.name,
        luxury: info.luxury || 0,
        rarity: info.rarity || 0,
        owned: !!st?.p?.inventory?.includes(info.id)
      };
      playJadeChime('tap');
      upgradeWardrobeCoutureAndPreview();
      salon.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    card.appendChild(btn);
  });
}

// Invoked directly inside unified onGameRender pipeline when screen === 'bag'


// ============================================================================
// V7.0 UNIVERSAL DIVERSITY OVERHAUL:
// 1) DUNG NHAN KIẾP NÀY BEAUTY STUDIO (Name, 8 Archetypes, 6 Skin, 8 Hair Color, 6 Makeup)
// 2) KỲ TRÂN CÁC 2.0 (Thương Hội Mặc Ngọc · +6 Direct-Buy Luxury Goods)
// 3) XƯỞNG THỦ CÔNG 2.0 (+4 New Craftable Creations)
// 4) SỔ LUÂN HỒI & HỒ SƠ HUB + FINAL TDZ-SAFE MODULE BOOT
// ============================================================================

const BEAUTY_KEY = 'camtu-beauty-v7';
const LEGACY_CLAIM_KEY = 'camtu-legacy-pts-claimed';

const POETIC_NAMES = [
  'Tô Cẩm Niên', 'Thẩm Thanh Dao', 'Lâm Mặc Tuyết', 'Cố Vân Khanh',
  'Hạ Lan Yên', 'Ninh Nguyệt Ly', 'Diệp Thanh Hoa', 'Sở Tịch Dao',
  'Mộ Dung Tuyết', 'Bạch Liên Sương', 'Tạ Minh Nguyệt', 'Lục Cẩm Tú',
  'Vân Thư Uyển', 'Thôi Bích Dao', 'Ngụy Tố Tâm', 'Lý Ngọc Hoan',
  'Ôn Hoài Ninh', 'Kiều Mộng Huyên', 'Giang Tĩnh Lam', 'Tần Phượng Ca',
  'Tiêu Lạc Thần', 'Yến Nhược Lan', 'Hứa Thanh Âm', 'Đường Tuyết Mai'
];

const SKIN_TONES = [
  { id: 'none', name: 'Nguyên Bản', color: '#f6dfd4', css: '' },
  { id: 'porcelain', name: 'Bạch Ngọc', color: '#fdf5f0', css: 'brightness(1.07) saturate(0.84)' },
  { id: 'peach', name: 'Hồng Phấn', color: '#f9d4cf', css: 'saturate(1.16) hue-rotate(-5deg) brightness(1.02)' },
  { id: 'warm', name: 'Ngưng Chi', color: '#efd0b8', css: 'sepia(0.14) saturate(1.08) brightness(0.99)' },
  { id: 'honey', name: 'Mật Ong', color: '#ddb693', css: 'sepia(0.24) saturate(1.12) brightness(0.93)' },
  { id: 'frost', name: 'Tuyết Lạnh', color: '#eef3f9', css: 'brightness(1.06) saturate(0.75) hue-rotate(8deg)' }
];

const HAIR_COLORS = [
  { id: 'none', name: 'Mực Đen', color: '#242024', css: '' },
  { id: 'chestnut', name: 'Hạt Dẻ', color: '#5c3c2e', css: 'sepia(0.45) saturate(1.35) brightness(1.14)' },
  { id: 'qinghua', name: 'Lam Thanh Hoa', color: '#274c77', css: 'hue-rotate(190deg) saturate(1.85) brightness(1.18)' },
  { id: 'wisteria', name: 'Tím Tử Đằng', color: '#5a3d7a', css: 'hue-rotate(255deg) saturate(1.65) brightness(1.18)' },
  { id: 'silver', name: 'Bạch Ngân', color: '#cbd5e1', css: 'saturate(0.12) brightness(2.05) contrast(0.92)' },
  { id: 'wine', name: 'Đỏ Rượu Vang', color: '#7a2835', css: 'sepia(0.5) hue-rotate(-38deg) saturate(2.1) brightness(1.12)' },
  { id: 'honeytea', name: 'Trà Mật Ong', color: '#8a6540', css: 'sepia(0.65) saturate(1.5) brightness(1.3)' },
  { id: 'jade', name: 'Lục Bích Khói', color: '#2a5e56', css: 'hue-rotate(135deg) saturate(1.7) brightness(1.16)' }
];

const MAKEUP_STYLES = [
  { id: 'none', name: 'Tự Nhiên', color: '#e8a2a8', css: '' },
  { id: 'peach', name: 'Hồng Đào', color: '#f28c9f', css: 'saturate(1.35) brightness(1.04)' },
  { id: 'crimson', name: 'Chu Sa Đậm', color: '#c4312b', css: 'saturate(1.75) contrast(1.08) hue-rotate(-8deg)' },
  { id: 'plum', name: 'Tử Đằng', color: '#8f4c88', css: 'hue-rotate(-32deg) saturate(1.45) brightness(0.95)' },
  { id: 'coral', name: 'Cam San Hô', color: '#e87c5d', css: 'hue-rotate(16deg) saturate(1.4) brightness(1.03)' },
  { id: 'jade', name: 'Ngọc Lộ', color: '#a8c6df', css: 'saturate(0.72) brightness(1.08)' }
];

const FACE_ARCHETYPES = [
  { name: 'Thanh Lãnh Tiên Tử', look: { vipFace: 0, front: 2 }, beauty: { skin: 'porcelain', hair: 'qinghua', makeup: 'jade' } },
  { name: 'Khuynh Quốc Yêu Cơ', look: { vipFace: 5, front: 6 }, beauty: { skin: 'porcelain', hair: 'wine', makeup: 'crimson' } },
  { name: 'Đoan Trang Mẫu Nghi', look: { vipFace: 1, front: 4 }, beauty: { skin: 'warm', hair: 'none', makeup: 'coral' } },
  { name: 'Xuân Đào Thiếu Nữ', look: { vipFace: 8, front: 1 }, beauty: { skin: 'peach', hair: 'chestnut', makeup: 'peach' } },
  { name: 'Mặc Ngọc Huyền Nữ', look: { vipFace: 12, front: 9 }, beauty: { skin: 'frost', hair: 'silver', makeup: 'plum' } },
  { name: 'Tuyết Mai Cô Nương', look: { vipFace: 15, front: 3 }, beauty: { skin: 'frost', hair: 'none', makeup: 'crimson' } },
  { name: 'Tử Vi Quý Phi', look: { vipFace: 20, front: 7 }, beauty: { skin: 'warm', hair: 'wisteria', makeup: 'plum' } },
  { name: 'Dị Giới Linh Hồ', look: { vipFace: 25, front: 10 }, beauty: { skin: 'porcelain', hair: 'jade', makeup: 'peach' } }
];

function loadBeautyPrefs() {
  try {
    return { skin: 'none', hair: 'none', makeup: 'none', ...JSON.parse(localStorage.getItem(BEAUTY_KEY) || '{}') };
  } catch {
    return { skin: 'none', hair: 'none', makeup: 'none' };
  }
}

function saveBeautyPrefs(patch) {
  const next = { ...loadBeautyPrefs(), ...patch };
  localStorage.setItem(BEAUTY_KEY, JSON.stringify(next));
  applyBeautyLayersGlobally();
  return next;
}

function applyBeautyLayersGlobally() {
  const prefs = loadBeautyPrefs();
  const skin = SKIN_TONES.find((x) => x.id === prefs.skin) || SKIN_TONES[0];
  const hair = HAIR_COLORS.find((x) => x.id === prefs.hair) || HAIR_COLORS[0];
  const makeup = MAKEUP_STYLES.find((x) => x.id === prefs.makeup) || MAKEUP_STYLES[0];

  document.documentElement.style.setProperty('--vn-skin-filter', skin.css || 'none');
  document.documentElement.style.setProperty('--vn-hair-filter', hair.css || 'none');
  document.documentElement.style.setProperty('--vn-makeup-filter', makeup.css || 'none');
  document.documentElement.setAttribute('data-beauty-skin', skin.id);
  document.documentElement.setAttribute('data-beauty-hair', hair.id);
  document.documentElement.setAttribute('data-beauty-makeup', makeup.id);
}

// Delegated open appearance anytime
document.addEventListener('click', (e) => {
  if (e.target?.closest?.('[data-open-appear]')) {
    e.preventDefault();
    e.stopPropagation();
    window.__CAMTU__?.openAppearanceAnytime?.();
  }
});

// 1. Enhance "Dung nhan kiếp này" Modal with Name Editor, 8 Archetypes, 6 Skin, 8 Hair Colors, 6 Makeup
function enhanceAppearanceStudio(state) {
  const modal = document.querySelector('#modal-root .modal');
  if (!modal || !modal.querySelector('.appearance-preview')) return;
  modal.classList.add('vn-wide-modal');
  applyBeautyLayersGlobally();

  const preview = modal.querySelector('.appearance-preview');
  if (!preview || modal.querySelector('.vn-beauty-studio')) return;

  const prefs = loadBeautyPrefs();
  const studio = document.createElement('section');
  studio.className = 'vn-beauty-studio';
  studio.setAttribute('data-camtu-ui', '1');
  studio.innerHTML = `
    <div class="vn-bs-row">
      <div class="vn-bs-name">
        <input type="text" class="vn-bs-input" maxlength="28" value="${(state?.p?.name || '').replace(/"/g, '&quot;')}" placeholder="Đặt tên nhân vật…">
        <button type="button" class="subtle" data-bs-randname>🎲 Gieo tên</button>
        <button type="button" class="primary" data-bs-savename>Lưu tên</button>
      </div>
    </div>

    <div class="vn-bs-group">
      <small>8 Khí Chất Diện Mạo (1 Chạm)</small>
      <div class="vn-bs-chips">
        ${FACE_ARCHETYPES.map((a, i) => `<button type="button" class="vn-bs-chip" data-bs-arch="${i}">✦ ${a.name}</button>`).join('')}
      </div>
    </div>

    <div class="vn-bs-tri">
      <div class="vn-bs-group">
        <small>Tông Da (6)</small>
        <div class="vn-bs-swatches">
          ${SKIN_TONES.map((s) => `<button type="button" class="vn-dye-pill ${s.id === prefs.skin ? 'active' : ''}" data-bs-skin="${s.id}"><i style="background:${s.color}"></i><span>${s.name}</span></button>`).join('')}
        </div>
      </div>
      <div class="vn-bs-group">
        <small>Màu Tóc (8)</small>
        <div class="vn-bs-swatches">
          ${HAIR_COLORS.map((h) => `<button type="button" class="vn-dye-pill ${h.id === prefs.hair ? 'active' : ''}" data-bs-hair="${h.id}"><i style="background:${h.color}"></i><span>${h.name}</span></button>`).join('')}
        </div>
      </div>
      <div class="vn-bs-group">
        <small>Trang Điểm &amp; Son (6)</small>
        <div class="vn-bs-swatches">
          ${MAKEUP_STYLES.map((m) => `<button type="button" class="vn-dye-pill ${m.id === prefs.makeup ? 'active' : ''}" data-bs-makeup="${m.id}"><i style="background:${m.color}"></i><span>${m.name}</span></button>`).join('')}
        </div>
      </div>
    </div>
  `;

  studio.onclick = (e) => {
    const inp = studio.querySelector('.vn-bs-input');
    if (e.target.closest('[data-bs-randname]')) {
      const pick = POETIC_NAMES[Math.floor(Math.random() * POETIC_NAMES.length)];
      if (inp) inp.value = pick;
      window.__CAMTU__?.setCharacterName?.(pick);
      playJadeChime('tap');
      return;
    }
    if (e.target.closest('[data-bs-savename]')) {
      const r = window.__CAMTU__?.setCharacterName?.(inp?.value);
      if (r?.error) window.__CAMTU__?.toast(r.error);
      else {
        playJadeChime('reward');
        window.__CAMTU__?.toast(`Đã đổi tên thành "${r.name}"!`);
      }
      return;
    }
    const archBtn = e.target.closest('[data-bs-arch]');
    if (archBtn) {
      const arch = FACE_ARCHETYPES[Number(archBtn.dataset.bsArch)];
      if (!arch) return;
      saveBeautyPrefs(arch.beauty);
      window.__CAMTU__?.applyAppearancePreset?.(arch.look);
      playJadeChime('theme');
      window.__CAMTU__?.toast(`Đã áp dụng khí chất: ${arch.name}!`);
      return;
    }
    const sk = e.target.closest('[data-bs-skin]');
    if (sk) {
      saveBeautyPrefs({ skin: sk.dataset.bsSkin });
      studio.querySelectorAll('[data-bs-skin]').forEach((b) => b.classList.toggle('active', b === sk));
      playJadeChime('tap');
      return;
    }
    const hr = e.target.closest('[data-bs-hair]');
    if (hr) {
      saveBeautyPrefs({ hair: hr.dataset.bsHair });
      studio.querySelectorAll('[data-bs-hair]').forEach((b) => b.classList.toggle('active', b === hr));
      playJadeChime('tap');
      return;
    }
    const mk = e.target.closest('[data-bs-makeup]');
    if (mk) {
      saveBeautyPrefs({ makeup: mk.dataset.bsMakeup });
      studio.querySelectorAll('[data-bs-makeup]').forEach((b) => b.classList.toggle('active', b === mk));
      playJadeChime('tap');
    }
  };

  preview.insertAdjacentElement('afterend', studio);
}

// 2. Enhance "Kỳ trân các" Modal with Thương Hội Mặc Ngọc (+6 Luxury Direct-Buy Goods)
const SHOP_EXTRA_GOODS = [
  { id: 'sg-silk', img: 'assets/v35/shop-pastries.webp', name: 'Rương Gấm Mặc Ngọc', price: 180, desc: 'Mở ngay 1 Y phục Tinh Xảo chưa sở hữu', run: () => window.__CAMTU__.tailorItem({ type: 'robe', minRarity: 1, maxRarity: 2, cost: 180, label: 'Rương Gấm Mặc Ngọc' }) },
  { id: 'sg-jade', img: 'assets/v35/phoenix-seal.webp', name: 'Rương Ngọc Phượng Hoàng', price: 360, desc: 'Mở ngay 1 Y phục Trân Bảo chưa sở hữu', run: () => window.__CAMTU__.tailorItem({ type: 'robe', minRarity: 3, maxRarity: 4, cost: 360, label: 'Rương Ngọc Phượng Hoàng' }) },
  { id: 'sg-pet', img: 'assets/v35/shop-cage.webp', name: 'Lồng Huyền Thú (100% Trúng)', price: 260, desc: 'Triệu hồi ngay 1 Thú cưng chưa có, không hụt', run: () => window.__CAMTU__.buyGuaranteedPet(260) },
  { id: 'sg-book', img: 'assets/souvenirs/souvenir-003.webp', name: 'Sách Mật Điển Cổ', price: 95, desc: 'Trí tuệ +6 · Công trạng +4', run: () => window.__CAMTU__.applyDelta({ silver: -95, intelligence: 6, merit: 4, log: 'Mua Sách Mật Điển Cổ tại Kỳ Trân Các (Trí tuệ +6 · Công trạng +4).' }) },
  { id: 'sg-qin', img: 'assets/souvenirs/souvenir-001.webp', name: 'Phổ Cầm Bích Thủy', price: 95, desc: 'Tài nghệ +6 · Hoạt ngôn +4', run: () => window.__CAMTU__.applyDelta({ silver: -95, art: 6, speech: 4, log: 'Mua Phổ Cầm Bích Thủy tại Kỳ Trân Các (Tài nghệ +6 · Hoạt ngôn +4).' }) },
  { id: 'sg-tea', img: 'assets/v121/tea-box.webp', name: 'Trà Hoa Bạch Ngọc', price: 75, desc: 'Đố kỵ -15 · Sức khỏe +15', run: () => window.__CAMTU__.applyDelta({ silver: -75, envy: -15, health: 15, log: 'Thưởng Trà Hoa Bạch Ngọc (Đố kỵ -15 · Sức khỏe +15).' }) }
];

function enhanceShopBoutique(state) {
  const modal = document.querySelector('#modal-root .modal');
  if (!modal || !state?.p) return;
  const title = modal.querySelector('.section-title h2, .shop-header h2, h2')?.textContent?.trim() || '';
  if (title !== 'Kỳ trân các') return;
  modal.classList.add('vn-wide-modal');
  if (modal.querySelector('.vn-shop-extra')) return;

  const box = document.createElement('section');
  box.className = 'vn-shop-extra';
  box.setAttribute('data-camtu-ui', '1');
  box.innerHTML = `
    <div class="vn-subcard-head">
      <strong>✦ Thương Hội Mặc Ngọc · Đặc Sản Độc Quyền</strong>
      <button type="button" class="camtu-log-chip" data-camtu-exp="vault">Mở Tàng Bảo Các →</button>
    </div>
    <div class="vn-shop-extra-grid">
      ${SHOP_EXTRA_GOODS.map(
        (g) => `<article class="vn-shop-extra-card">
          <img src="${g.img}" alt="${g.name}" decoding="async">
          <div>
            <strong>${g.name}</strong>
            <small>${g.desc}</small>
            <button type="button" class="primary" data-shop-extra="${g.id}">Mua · ${g.price} bạc</button>
          </div>
        </article>`
      ).join('')}
    </div>
  `;
  box.onclick = (e) => {
    const btn = e.target.closest('[data-shop-extra]');
    if (!btn) return;
    const item = SHOP_EXTRA_GOODS.find((x) => x.id === btn.dataset.shopExtra);
    if (!item) return;
    const res = item.run();
    if (res?.error) window.__CAMTU__?.toast(res.error);
    else {
      playJadeChime('reward');
      const got = res.item?.name || res.pet?.name;
      window.__CAMTU__?.toast(got ? `Nhận thành công "${got}"!` : `Đã mua ${item.name}!`);
    }
  };
  modal.querySelector('.modal-content')?.appendChild(box);
}

// 3. Enhance "Thủ công" Modal with 4 New Craftable Creations
const EXTRA_CRAFTS = [
  { id: 'cr-candle', name: 'Đúc Nến Hương Trầm', desc: '1 TL · Đố kỵ -10 · Sức khỏe +8 · +35 bạc', delta: { actions: -1, envy: -10, health: 8, silver: 35, log: 'Xưởng Thủ Công: Đúc Nến Hương Trầm (Đố kỵ -10 · Sức khỏe +8 · +35 bạc).' } },
  { id: 'cr-fan', name: 'Vẽ Quạt Lụa Thanh Hoa', desc: '1 TL · Tài nghệ +5 · Dung mạo +3 · +55 bạc', delta: { actions: -1, art: 5, beauty: 3, silver: 55, log: 'Xưởng Thủ Công: Vẽ Quạt Lụa Thanh Hoa (Tài nghệ +5 · Dung mạo +3 · +55 bạc).' } },
  { id: 'cr-tea', name: 'Chế Trà Tuyết Liên', desc: '1 TL · Sức khỏe +14 · Uy danh +4 · +40 bạc', delta: { actions: -1, health: 14, reputation: 4, silver: 40, log: 'Xưởng Thủ Công: Chế Trà Tuyết Liên (Sức khỏe +14 · Uy danh +4 · +40 bạc).' } },
  { id: 'cr-seal', name: 'Khắc Ấn Ngọc Tỷ Nhỏ', desc: '1 TL · Trí tuệ +4 · Công trạng +5 · +60 bạc', delta: { actions: -1, intelligence: 4, merit: 5, silver: 60, log: 'Xưởng Thủ Công: Khắc Ấn Ngọc Tỷ Nhỏ (Trí tuệ +4 · Công trạng +5 · +60 bạc).' } }
];

function enhanceCraftWorkshop(state) {
  const modal = document.querySelector('#modal-root .modal');
  if (!modal || !state?.p?.alive) return;
  const h2 = modal.querySelector('h2')?.textContent?.trim() || '';
  if (!/thủ công/i.test(h2) || modal.querySelector('.vn-craft-extra')) return;

  const box = document.createElement('section');
  box.className = 'vn-craft-extra';
  box.setAttribute('data-camtu-ui', '1');
  box.innerHTML = `
    <div class="vn-subcard-head">
      <strong>✦ Kỹ Nghệ Mặc Ngọc (Chế Tác Mở Rộng)</strong>
      <span>Thể lực: ${state.p.actions}/5</span>
    </div>
    <div class="vn-tailor-grid">
      ${EXTRA_CRAFTS.map(
        (c) => `<button type="button" class="vn-tailor-btn" data-extra-craft="${c.id}">
          <strong>${c.name}</strong>
          <small>${c.desc}</small>
        </button>`
      ).join('')}
    </div>
  `;
  box.onclick = (e) => {
    const btn = e.target.closest('[data-extra-craft]');
    if (!btn) return;
    const craft = EXTRA_CRAFTS.find((x) => x.id === btn.dataset.extraCraft);
    if (!craft) return;
    const res = window.__CAMTU__?.applyDelta?.(craft.delta);
    if (res?.error) window.__CAMTU__?.toast(res.error);
    else {
      playJadeChime('reward');
      window.__CAMTU__?.toast(`Hoàn thành chế tác: ${craft.name}!`);
      document.querySelector('#modal-root [data-action="close"]')?.click();
    }
  };
  modal.querySelector('.modal-content')?.appendChild(box);
}

// 4. Enhance "Sổ luân hồi" & "Hồ sơ" Modals
function enhanceLegacyAndProfile(state) {
  const modal = document.querySelector('#modal-root .modal');
  if (!modal || !state?.p) return;
  const h2 = modal.querySelector('h2')?.textContent?.trim() || '';

  if (/luân hồi/i.test(h2) && !modal.querySelector('.vn-legacy-hub')) {
    modal.classList.add('vn-wide-modal');
    const exp = window.__CAMTU_EXP__?.loadExp?.(state) || { chaptersDone: [], casesDone: [], relicsOwned: [], achClaimed: [] };
    const earnedPts = Math.floor(exp.chaptersDone.length / 4) + Math.floor(exp.casesDone.length / 5) + Math.floor(exp.relicsOwned.length / 3);
    const alreadyClaimed = Number(localStorage.getItem(LEGACY_CLAIM_KEY) || 0);
    const claimable = Math.max(0, earnedPts - alreadyClaimed);

    const hub = document.createElement('section');
    hub.className = 'vn-legacy-hub';
    hub.setAttribute('data-camtu-ui', '1');
    hub.innerHTML = `
      <div class="vn-subcard-head">
        <strong>✦ Tổng Quan Đại Điển Mặc Ngọc</strong>
        <button type="button" class="camtu-log-chip" data-camtu-exp="saga">Mở 16 Chương &amp; 5 Kết Cục →</button>
      </div>
      <div class="vn-destiny-bars" style="grid-template-columns:repeat(4,1fr)">
        <div class="vn-destiny-pill"><span>Mật Ký</span><b>${exp.chaptersDone.length}/16</b></div>
        <div class="vn-destiny-pill"><span>Kỳ Án</span><b>${exp.casesDone.length}/20</b></div>
        <div class="vn-destiny-pill"><span>Cổ Vật</span><b>${exp.relicsOwned.length}/8</b></div>
        <div class="vn-destiny-pill"><span>Thành Tựu</span><b>${exp.achClaimed.length}/24</b></div>
      </div>
      ${claimable > 0 ? `<button type="button" class="primary full" data-claim-legacy-pts>✦ Quy đổi +${claimable} Điểm Luân Hồi từ thành tích Mặc Ngọc</button>` : ''}
    `;
    hub.onclick = (e) => {
      if (e.target.closest('[data-claim-legacy-pts]') && claimable > 0) {
        localStorage.setItem(LEGACY_CLAIM_KEY, String(alreadyClaimed + claimable));
        window.__CAMTU__?.applyDelta?.({ points: claimable, log: `Quy đổi thành tích Đại Điển nhận +${claimable} Điểm Luân Hồi.` });
        playJadeChime('reward');
        window.__CAMTU__?.toast(`Đã nhận +${claimable} Điểm Luân Hồi!`);
      }
    };
    const content = modal.querySelector('.modal-content');
    if (content) content.prepend(hub);
  }

  if (/hồ sơ/i.test(h2) && !modal.querySelector('.vn-profile-appear-btn')) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'primary full vn-profile-appear-btn';
    btn.setAttribute('data-camtu-ui', '1');
    btn.setAttribute('data-open-appear', '1');
    btn.style.marginTop = '10px';
    btn.textContent = '✨ Mở Xưởng Dung Nhan (Đổi mặt, tóc, tông da, trang điểm, tên — Miễn phí)';
    modal.querySelector('.modal-content')?.appendChild(btn);
  }
}

// ============================================================================
// TDZ-SAFE FINAL MODULE BOOT (ALWAYS AT ABSOLUTE END OF FILE!)
// ============================================================================
applyTheme(getTheme());
applyBeautyLayersGlobally();
setupShortcuts();
window.addEventListener('camtu:render', onGameRender);

if (window.__CAMTU__) {
  onGameRender({
    detail: {
      state: window.__CAMTU__.getState(),
      screen: window.__CAMTU__.getScreen(),
      modal: window.__CAMTU__.getModal()
    }
  });
}
