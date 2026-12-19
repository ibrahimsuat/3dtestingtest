import { Viewer, makeRenderer, sunUp } from './viewer.js';
import { PhotoViewer } from './photo.js';
import { photoTour } from './views.js';
import { TOWERS, UNITS, GALLERY, towerById, unitById, unitsOnFloor, fmtArea, roomOf, roomsLabel, sideOf, ASPECT_NAME } from './data.js';
import { planSVG, planOverlay, planRooms, planAspect } from './plan.js';
import { clamp } from './util.js';

// ----------------------------------------------------------------------------
// helpers
// ----------------------------------------------------------------------------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const svg = (d) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICON = {
  heart: svg('<path d="M12 20s-7-4.400-7-10a4 4 0 0 1 7-2.600A4 4 0 0 1 19 10c0 5.600-7 10-7 10z"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  chev: svg('<path d="m9 6 6 6-6 6"/>'),
  back: svg('<path d="m15 6-6 6 6 6"/>'),
  up: svg('<path d="m6 15 6-6 6 6"/>'),
  down: svg('<path d="m6 9 6 6 6-6"/>'),
  link: svg('<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1"/>'),
  plan: svg('<path d="M4 4h16v16H4zM4 11h7M11 4v10M11 17v3M15 11h5"/>'),
  door: svg('<path d="M6 20V4h9l3 1.500V20M4 20h16M15 4v16M12 12h.1"/>'),
  search: svg('<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4 4"/>'),
  pause: svg('<path d="M9 6v12M15 6v12"/>'),
  play: svg('<path d="M8 5.500v13l10-6.500z"/>'),
  full: svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
};
// picture-based viewer when the photoreal pictures are part of the build
const PHOTO = __PHOTO__;
const tourOf = (tpl) => (PHOTO ? photoTour(tpl) : tpl.tour);
const stageEl = () => $(PHOTO ? '#photo' : '#scene');
const isMobile = () => matchMedia('(max-width: 720px)').matches;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage can be unavailable */ } },
};

const PHOTO_ALT = {
  'water-garden': 'Cam balkonlu kireçtaşı kuleler, otlar ve lavantayla bezeli uzun bir kanal bahçesinin üzerinde yükseliyor.',
  'garden-axis': 'Her iki yanında üçer kule, uzak ucunda tek bir kule bulunan bahçe boyunca bakış.',
  'from-above': 'Yedi kulenin, kanalın, oyun alanının, pergolanın, çimenlerin ve caddedeki giriş binasının havadan görünümü.',
  'evening-walk': 'Kanal kenarındaki bahçe yolu göz hizasından; bitkiler, banklar ve ileride oyun alanı.',
  gatehouse: 'Ahşap çıtalı kapılarıyla giriş binası ve kulelerin önündeki taş ön avlu.',
  'stone-bronze': 'Açık renk kireçtaşı paneller, koyu bronz pencere çerçeveleri ve cam balkona yakından bakış.',
};

// ----------------------------------------------------------------------------
// state and routes
// ----------------------------------------------------------------------------
const S = {
  route: { name: 'overview' },
  saved: new Set(store.get('sinter.saved', []).filter((id) => unitById[id])),
  filters: { q: '', tower: '', beds: 0, aspect: '', sort: 'tower' },
  planMode: 'furnished',
  planBack: null,
  motion: !matchMedia('(prefers-reduced-motion: reduce)').matches,
  hidden: false,
  guide: false,
  hintDone: {},
};
const app = $('#app');
let viewer = null;
let mouse = { x: 0, y: 0 };

const defaultFloor = (t) => Math.round(t.floors * 0.62);

function parse(hash) {
  const h = (hash || '').replace(/^#/, '');
  let m;
  if ((m = /^tower-([A-G])(?:-(\d{1,2}))?$/.exec(h))) {
    const t = towerById[m[1]];
    return { name: 'tower', tower: t, floor: clamp(+m[2] || defaultFloor(t), 1, t.floors) };
  }
  if ((m = /^(home|plan)-([A-G]-\d{4})$/.exec(h)) && unitById[m[2]]) return { name: m[1], unit: unitById[m[2]] };
  if ((m = /^tour-([A-G]-\d{4})(?:-([a-z0-9]+))?$/.exec(h)) && unitById[m[1]]) {
    const u = unitById[m[1]];
    return { name: 'tour', unit: u, room: tourOf(u.tpl).includes(m[2]) ? m[2] : 'living' };
  }
  if (h === 'residences' || h === 'saved') return { name: h };
  if ((m = /^gallery(?:-([a-z-]+))?$/.exec(h))) return { name: 'gallery', photo: Math.max(0, GALLERY.findIndex((g) => g.id === m[1])) };
  return { name: 'overview' };
}

function toHash(r) {
  switch (r.name) {
    case 'tower': return `tower-${r.tower.id}-${r.floor}`;
    case 'home': case 'plan': return `${r.name}-${r.unit.id}`;
    case 'tour': return `tour-${r.unit.id}-${r.room}`;
    case 'gallery': return `gallery-${GALLERY[r.photo].id}`;
    default: return r.name;
  }
}

function writeHash(r, replace) {
  const h = `#${toHash(r)}`;
  try {
    if (location.hash === h) return;
    if (replace) history.replaceState(null, '', h); else location.hash = h;
  } catch { /* the page still works without an address */ }
}

function go(r, replace = false) {
  S.route = r;
  apply();
  writeHash(r, replace);
}

window.addEventListener('hashchange', () => {
  const r = parse(location.hash);
  if (toHash(r) !== toHash(S.route)) { S.route = r; apply(); }
});

function back() {
  const r = S.route;
  if (S.guide) { S.guide = false; renderModal(); return; }
  if (S.hidden) { setHidden(false); return; }
  switch (r.name) {
    case 'plan': { const b = S.planBack; S.planBack = null; go(b && b.unit === r.unit ? b : { name: 'home', unit: r.unit }); break; }
    case 'tour': go({ name: 'home', unit: r.unit }); break;
    case 'home': go({ name: 'tower', tower: r.unit.tower, floor: r.unit.floor }); break;
    case 'overview': break;
    default: go({ name: 'overview' });
  }
}

// ----------------------------------------------------------------------------
// applying a route to the 3D view and the interface
// ----------------------------------------------------------------------------
function pageTitle(r) {
  const u = r.unit, t = r.tower;
  const head = {
    tower: () => `${t.name}, ${r.floor}. kat`, home: () => `${u.id} · ${u.tower.name}`, plan: () => `${u.id} kat planı`,
    tour: () => `${u.id} · ${(roomOf(u.tpl, r.room) || { name: '' }).name}`,
    residences: () => 'Konutlar', saved: () => 'Kaydedilenler', gallery: () => 'Galeri',
  }[r.name];
  return head ? `${head()} · Sinter` : 'Sinter · 3B konut gezgini';
}

function apply() {
  const r = S.route;
  app.dataset.view = r.name;
  document.title = pageTitle(r);
  app.classList.toggle('is-photo', PHOTO);
  if (r.name !== 'plan') S.planBack = null;

  if (r.name === 'tour') {
    const u = r.unit;
    viewer.setSelection({ tower: u.tower, floor: u.floor, slot: u.slot });
    viewer.enterTour(u, r.room);
  } else {
    viewer.exitTour();
    if (r.name === 'tower') {
      viewer.setSelection({ tower: r.tower, floor: r.floor });
      viewer.setView({ type: 'tower', tower: r.tower, floor: r.floor });
    } else if (r.name === 'home' || r.name === 'plan') {
      const sel = { tower: r.unit.tower, floor: r.unit.floor, slot: r.unit.slot };
      viewer.setSelection(sel);
      viewer.setView({ type: 'unit', ...sel });
    } else if (r.name !== 'gallery') {
      viewer.setSelection(null);
      viewer.setView({ type: 'overview' });
    }
  }
  viewer.setHover(null);
  $('#tip').hidden = true;

  renderPanel();
  renderList();
  renderTour();
  renderGallery();
  renderModal();
  renderChrome();
  updateInset();
}

function updateInset() {
  const r = S.route;
  const panel = $('#panel'), list = $('#list');
  if (S.hidden || r.name === 'tour' || r.name === 'gallery') { viewer.setInset(0, 0); return; }
  if (isMobile()) {
    const el = !panel.hidden ? panel : null;
    viewer.setInset(0, el ? Math.min(el.offsetHeight, app.clientHeight * 0.6) : 0);
  } else {
    viewer.setInset(!panel.hidden ? panel.offsetWidth + 28 : !list.hidden ? -(list.offsetWidth + 28) : 0, 0);
  }
}

function renderChrome() {
  const r = S.route;
  for (const b of $$('.dock-b')) {
    const on = b.dataset.dock === r.name || (b.dataset.dock === 'overview' && ['tower', 'home', 'plan'].includes(r.name));
    b.classList.toggle('is-on', on);
    if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
  }
  const n = S.saved.size, badge = $('#saved-count');
  badge.textContent = n; badge.hidden = n === 0;
  $('#btn-saved').classList.toggle('is-on', r.name === 'saved');
  $('#btn-saved').setAttribute('aria-label', `Kaydedilen konutlar, ${n}`);
  const mb = $('#btn-motion');
  mb.innerHTML = S.motion ? ICON.pause : ICON.play;
  mb.setAttribute('aria-label', S.motion ? 'Hareketi duraklat' : 'Hareketi başlat');
  mb.title = S.motion ? 'Hareketi duraklat' : 'Hareketi başlat';
  mb.setAttribute('aria-pressed', String(!S.motion));
  app.classList.toggle('is-clean', S.hidden);
  renderHint();
}

function renderHint() {
  const r = S.route, el = $('#hint');
  const touch = matchMedia('(pointer: coarse)').matches;
  const text = {
    overview: touch ? 'Sürükleyerek döndürün, iki parmakla yakınlaştırın. Açmak için bir kuleye dokunun.' : 'Sürükleyerek döndürün, kaydırarak yakınlaştırın. Açmak için bir kuleye tıklayın.',
    tower: touch ? 'Bir kata, ardından o kattaki bir daireye dokunun.' : 'Seçmek için bir kata, ardından o kattaki bir daireye tıklayın.',
    tour: touch ? 'Sürükleyerek bakının, etikete dokunarak odaya geçin.' : 'Sürükleyerek etrafa bakının. Odaya geçmek için etiketine tıklayın.',
  }[r.name];
  const show = !!text && !S.hintDone[r.name] && !S.hidden;
  el.textContent = show ? text : '';
  el.classList.toggle('is-on', show);
}

// ----------------------------------------------------------------------------
// left panel: tower and residence
// ----------------------------------------------------------------------------
function heartButton(u, extra = '') {
  const on = S.saved.has(u.id);
  return `<button class="heart${on ? ' is-on' : ''} ${extra}" data-act="save" data-save="${u.id}" data-key="s${u.id}" aria-pressed="${on}" aria-label="${u.id} ${on ? 'kaydedilenlerden çıkar' : 'kaydet'}" title="${on ? 'Kaydedilenlerden çıkar' : 'Kaydet'}">${ICON.heart}</button>`;
}

function unitRow(u, where) {
  const line = where === 'floor'
    ? `${sideOf(u)} · ${u.facing} yönlü`
    : `${u.tower.name} · ${u.floor}. kat · ${sideOf(u)}`;
  return `<li class="row" data-row="${u.id}">
    <button class="row-main" data-act="home" data-unit="${u.id}" data-key="u${u.id}">
      <span class="row-id">${u.id}</span>
      <span class="row-meta"><b>${roomsLabel(u.beds)} · ${fmtArea(u.interior)}</b><small>${line}</small></span>
      ${ICON.chev}
    </button>
    ${heartButton(u)}
  </li>`;
}

function towerCard(t, floor) {
  const units = unitsOnFloor(t.id, floor);
  let lift = '';
  for (let f = t.floors; f >= 1; f--) {
    lift += `<button class="lift-b${f === floor ? ' is-on' : ''}" data-act="floor" data-floor="${f}" data-key="f${f}" aria-pressed="${f === floor}" aria-label="${f}. kat">${f}</button>`;
  }
  return `
  <header class="p-head">
    <div>
      <p class="eyebrow">${t.id} Kulesi · ${t.floors} kat · ${t.floors * 4} konut</p>
      <h2 class="p-title">${t.name}</h2>
    </div>
    <button class="icon-b" data-act="overview" aria-label="${t.name} kulesini kapat ve genel görünüme dön">${ICON.close}</button>
  </header>
  <nav class="tabs" aria-label="Kuleler">
    ${TOWERS.map((x) => `<button class="tab${x === t ? ' is-on' : ''}" data-act="tower" data-tower="${x.id}" data-key="t${x.id}" aria-pressed="${x === t}" aria-label="${x.name}, ${x.id} Kulesi" title="${x.name}">${x.id}</button>`).join('')}
  </nav>
  <div class="p-scroll">
    <section class="floors">
      <div class="sec-head">
        <h3><b>${floor}.</b> kat</h3>
        <div class="stepper">
          <button class="icon-b" data-act="step" data-step="-1" data-key="step-1" aria-label="Alt kat" ${floor <= 1 ? 'disabled' : ''}>${ICON.down}</button>
          <button class="icon-b" data-act="step" data-step="1" data-key="step1" aria-label="Üst kat" ${floor >= t.floors ? 'disabled' : ''}>${ICON.up}</button>
        </div>
      </div>
      <div class="lift" role="group" aria-label="Katlar, en üstten başlayarak">${lift}</div>
    </section>
    <section class="units">
      <div class="sec-head"><h3>Bu kattaki daireler</h3><span class="muted">${units.length}</span></div>
      <ul class="rows">${units.map((u) => unitRow(u, 'floor')).join('')}</ul>
    </section>
  </div>`;
}

function planThumb(u) {
  const img = viewer.planImage(u.tpl);
  return img ? `<img src="${img}" alt="" draggable="false">` : planSVG(u.tpl);
}

function homeCard(u) {
  const t = u.tower, tpl = u.tpl;
  const baths = tpl.rooms.filter((r) => r.kind === 'bath').length;
  const sibs = unitsOnFloor(t.id, u.floor);
  return `
  <header class="p-head">
    <nav class="crumbs" aria-label="Konum">
      <button data-act="tower" data-tower="${t.id}" data-floor="${u.floor}" data-key="crumb">${ICON.back}<span>${t.name} · ${u.floor}. kat</span></button>
    </nav>
    <div class="p-tools">
      <button class="icon-b" data-act="copy" data-key="copy" aria-label="${u.id} bağlantısını kopyala" title="Bağlantıyı kopyala">${ICON.link}</button>
      ${heartButton(u, 'icon-b')}
      <button class="icon-b" data-act="tower" data-tower="${t.id}" data-floor="${u.floor}" aria-label="${u.id} kartını kapat">${ICON.close}</button>
    </div>
  </header>
  <div class="p-scroll">
    <div class="p-titleblock">
      <p class="eyebrow">${roomsLabel(tpl.beds)} · ${tpl.beds} yatak odalı konut</p>
      <h2 class="p-title">${u.id}</h2>
      <p class="p-sub">${sideOf(u)}, ${u.facing.toLocaleLowerCase('tr')} yönlü. ${t.floors} katlı ${t.name} kulesinin ${u.floor}. katı.</p>
    </div>
    <button class="plan-thumb" data-act="plan" data-key="thumb" aria-label="${u.id} kat planını aç">
      ${planThumb(u)}
      <span class="plan-thumb-cta">${ICON.plan}Kat planı</span>
    </button>
    <dl class="facts">
      <div><dt>Net alan</dt><dd>${fmtArea(u.interior)}</dd></div>
      <div><dt>Balkon</dt><dd>${fmtArea(u.balcony)}</dd></div>
      <div><dt>Yatak odası</dt><dd>${tpl.beds}</dd></div>
      <div><dt>Banyo</dt><dd>${baths}</dd></div>
    </dl>
    <div class="cta">
      <button class="btn btn-primary" data-act="tour" data-key="tour">${ICON.door}İçeriyi gez</button>
      <button class="btn" data-act="plan" data-key="plan">${ICON.plan}Kat planı</button>
    </div>
    <div class="sibs">
      <span class="muted">${u.floor}. kat</span>
      ${sibs.map((x) => `<button class="sib${x === u ? ' is-on' : ''}" data-act="home" data-unit="${x.id}" data-key="sib${x.id}" aria-pressed="${x === u}" aria-label="${x.id}, ${roomsLabel(x.beds)}">${x.id.slice(-2)}<small>${roomsLabel(x.beds)}</small></button>`).join('')}
    </div>
    <p class="fine">Plan ve ölçüler temsilidir.</p>
  </div>`;
}

function renderPanel() {
  const r = S.route, el = $('#panel');
  const open = r.name === 'tower' || r.name === 'home' || r.name === 'plan';
  if (!open) { el.hidden = true; el.innerHTML = ''; return; }
  const key = document.activeElement && el.contains(document.activeElement) ? document.activeElement.dataset.key : null;
  const scroller = $('.p-scroll', el), top = scroller ? scroller.scrollTop : 0, kind = r.name === 'tower' ? 'tower' : 'home';
  el.innerHTML = kind === 'tower' ? towerCard(r.tower, r.floor) : homeCard(r.unit);
  el.hidden = false;
  if (el.dataset.kind === kind && $('.p-scroll', el)) $('.p-scroll', el).scrollTop = top;
  el.dataset.kind = kind;
  if (key) { const f = el.querySelector(`[data-key="${key}"]`); if (f) f.focus({ preventScroll: true }); }
}

// ----------------------------------------------------------------------------
// right panel: residences list and saved
// ----------------------------------------------------------------------------
function filtered() {
  const f = S.filters, q = f.q.trim().toUpperCase().replace(/[\s-]+/g, '');
  const out = UNITS.filter((u) => (!f.tower || u.tower.id === f.tower) && (!f.beds || u.beds === f.beds) && (!f.aspect || u.aspect === f.aspect)
    && (!q || u.id.replace('-', '').includes(q) || u.tower.name.toUpperCase().startsWith(q)));
  if (f.sort === 'high') out.sort((a, b) => b.floor - a.floor || a.id.localeCompare(b.id));
  if (f.sort === 'large') out.sort((a, b) => b.interior - a.interior || a.id.localeCompare(b.id));
  if (f.sort === 'small') out.sort((a, b) => a.interior - b.interior || a.id.localeCompare(b.id));
  return out;
}

const chip = (f, v, label, cur) => `<button class="chip${cur === v ? ' is-on' : ''}" data-act="filter" data-f="${f}" data-v="${v}" aria-pressed="${cur === v}">${label}</button>`;

function listShell(mode) {
  if (mode === 'saved') {
    return `
    <header class="p-head">
      <div><p class="eyebrow">Kısa listeniz</p><h2 class="p-title">Kaydedilenler</h2></div>
      <button class="icon-b" data-act="overview" aria-label="Kaydedilenleri kapat">${ICON.close}</button>
    </header>
    <div class="list-body"></div>`;
  }
  return `
  <header class="p-head">
    <div><p class="eyebrow">${TOWERS.length} kule · ${UNITS.length} daire</p><h2 class="p-title">Konutlar</h2></div>
    <button class="icon-b" data-act="overview" aria-label="Konutları kapat">${ICON.close}</button>
  </header>
  <div class="filters">
    <label class="search">${ICON.search}<input id="q" type="search" inputmode="search" autocomplete="off" spellcheck="false" placeholder="Daire no veya kule arayın, örn. B-1201" aria-label="Konut ara" value="${S.filters.q.replace(/"/g, '&quot;')}"></label>
    <div class="filter-rows"></div>
  </div>
  <div class="list-meta"></div>
  <div class="list-body"></div>`;
}

function renderFilters() {
  const f = S.filters, el = $('#list .filter-rows');
  if (!el) return;
  el.innerHTML = `
    <div class="filter"><span class="filter-l" id="fl-t">Kule</span><div class="chips" role="group" aria-labelledby="fl-t">${chip('tower', '', 'Tümü', f.tower)}${TOWERS.map((t) => chip('tower', t.id, t.id, f.tower)).join('')}</div></div>
    <div class="filter"><span class="filter-l" id="fl-b">Oda</span><div class="chips" role="group" aria-labelledby="fl-b">${chip('beds', 0, 'Tümü', f.beds)}${[1, 2, 3].map((n) => chip('beds', n, roomsLabel(n), f.beds)).join('')}</div></div>
    <div class="filter"><span class="filter-l" id="fl-a">Manzara</span><div class="chips" role="group" aria-labelledby="fl-a">${chip('aspect', '', 'Tümü', f.aspect)}${chip('aspect', 'Garden', ASPECT_NAME.Garden, f.aspect)}${chip('aspect', 'City', ASPECT_NAME.City, f.aspect)}</div></div>`;
}

function renderRows() {
  const r = S.route, el = $('#list'), body = $('.list-body', el);
  if (!body) return;
  if (r.name === 'saved') {
    const units = UNITS.filter((u) => S.saved.has(u.id));
    body.innerHTML = units.length
      ? `<ul class="rows">${units.map((u) => unitRow(u, 'list')).join('')}</ul><p class="fine">Yalnızca bu cihazda saklanır.</p>`
      : `<div class="empty">${ICON.heart}<h3>Henüz kayıt yok</h3><p>Karşılaştırırken burada tutmak için herhangi bir konuttaki kalbe dokunun.</p><button class="btn" data-act="residences">Konutlara göz atın</button></div>`;
    return;
  }
  const units = filtered(), f = S.filters, active = f.q || f.tower || f.beds || f.aspect;
  $('.list-meta', el).innerHTML = `
    <span>${active ? `<b>${units.length}</b> / ${UNITS.length} daire` : `<b>${units.length}</b> daire`}</span>
    ${active ? '<button class="text-b" data-act="clear" aria-label="Filtreleri temizle">Temizle</button>' : ''}
    <label class="sort">Sırala
      <select id="sort" aria-label="Konutları sırala">
        <option value="tower"${f.sort === 'tower' ? ' selected' : ''}>Kuleye göre</option>
        <option value="high"${f.sort === 'high' ? ' selected' : ''}>En yüksek kat</option>
        <option value="large"${f.sort === 'large' ? ' selected' : ''}>En büyük</option>
        <option value="small"${f.sort === 'small' ? ' selected' : ''}>En küçük</option>
      </select>
    </label>`;
  body.innerHTML = units.length
    ? `<ul class="rows">${units.map((u) => unitRow(u, 'list')).join('')}</ul>`
    : `<div class="empty">${ICON.search}<h3>Eşleşen daire yok</h3><p>Başka bir numara deneyin ya da bir filtreyi kaldırın.</p><button class="btn" data-act="clear">Filtreleri temizle</button></div>`;
  body.scrollTop = 0;
}

function renderList() {
  const r = S.route, el = $('#list');
  const open = r.name === 'residences' || r.name === 'saved';
  if (!open) { el.hidden = true; el.innerHTML = ''; el.dataset.mode = ''; return; }
  if (el.dataset.mode !== r.name) {
    el.innerHTML = listShell(r.name);
    el.dataset.mode = r.name;
    el.setAttribute('aria-label', r.name === 'saved' ? 'Kaydedilen konutlar' : 'Konutlar');
    renderFilters();
  }
  el.hidden = false;
  renderRows();
}

function toggleSave(id) {
  const on = !S.saved.has(id);
  if (on) S.saved.add(id); else S.saved.delete(id);
  store.set('sinter.saved', [...S.saved]);
  for (const b of $$(`[data-save="${id}"]`)) {
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-pressed', String(on));
    b.setAttribute('aria-label', `${id} ${on ? 'kaydedilenlerden çıkar' : 'kaydet'}`);
    b.title = on ? 'Kaydedilenlerden çıkar' : 'Kaydet';
  }
  if (S.route.name === 'saved') renderRows();
  renderChrome();
  toast(on ? `${id} kaydedildi` : `${id} kaydedilenlerden çıkarıldı`);
}

// ----------------------------------------------------------------------------
// modal: floor plan and viewer guide
// ----------------------------------------------------------------------------
function planModal(u) {
  const tpl = u.tpl, rooms = planRooms(tpl);
  const img = S.planMode === 'furnished' ? viewer.planImage(tpl) : null;
  const mode = img ? 'furnished' : 'drawing';
  return `
  <div class="sheet plan slab" role="dialog" aria-modal="true" aria-labelledby="plan-title">
    <header class="p-head">
      <div>
        <p class="eyebrow">${u.id} · ${u.tower.name}, ${u.floor}. kat</p>
        <h2 class="p-title" id="plan-title">${roomsLabel(tpl.beds)} kat planı</h2>
      </div>
      <div class="seg" role="group" aria-label="Plan görünümü">
        <button class="seg-b${mode === 'furnished' ? ' is-on' : ''}" data-act="plan-mode" data-mode="furnished" data-key="pm-f" aria-pressed="${mode === 'furnished'}">Döşenmiş</button>
        <button class="seg-b${mode === 'drawing' ? ' is-on' : ''}" data-act="plan-mode" data-mode="drawing" data-key="pm-d" aria-pressed="${mode === 'drawing'}">Çizim</button>
      </div>
      <button class="icon-b" data-act="back" data-key="close" aria-label="Kat planını kapat">${ICON.close}</button>
    </header>
    <div class="plan-body">
      <div class="plan-stage">
        <div class="plan-frame is-${mode}" style="--ar:${planAspect(tpl).toFixed(4)}">
          ${img ? `<img src="${img}" alt="${u.id} dairesinin yukarıdan döşenmiş planı" draggable="false">` : planSVG(tpl)}
          ${planOverlay(tpl)}
          ${rooms.map((p) => `<button class="pin" style="left:${p.left.toFixed(2)}%;top:${p.top.toFixed(2)}%" data-act="plan-room" data-room="${p.id}" aria-label="${p.name}, ${fmtArea(p.area)}">${p.n}</button>`).join('')}
          <span class="plan-side" aria-hidden="true">${sideOf(u)}</span>
        </div>
      </div>
      <aside class="plan-rooms">
        <ol class="rooms">
          ${rooms.map((p) => `<li><button class="room-row" data-act="plan-room" data-room="${p.id}"><span class="room-n">${p.n}</span><span class="room-name">${p.name}</span><span class="room-a">${fmtArea(p.area)}</span></button></li>`).join('')}
        </ol>
        <dl class="totals">
          <div><dt>Net alan</dt><dd>${fmtArea(u.interior)}</dd></div>
          <div><dt>Balkon</dt><dd>${fmtArea(u.balcony)}</dd></div>
        </dl>
        <button class="btn btn-primary" data-act="tour">${ICON.door}İçeriyi gez</button>
        <p class="fine">Plan ve ölçüler temsilidir. İçine girmek için bir oda seçin.</p>
      </aside>
    </div>
  </div>`;
}

function guideModal() {
  const touch = matchMedia('(pointer: coarse)').matches;
  const rows = (list) => list.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  return `
  <div class="sheet guide slab" role="dialog" aria-modal="true" aria-labelledby="guide-title">
    <header class="p-head">
      <div><p class="eyebrow">Kullanım kılavuzu</p><h2 class="p-title" id="guide-title">Yolunuzu bulun</h2></div>
      <button class="icon-b" data-act="help-close" data-key="close" aria-label="Kılavuzu kapat">${ICON.close}</button>
    </header>
    <div class="guide-body">
      <section>
        <h3>Model</h3>
        <dl class="keys">${rows(touch
    ? [['Sürükle', 'Görünümü döndür'], ['İki parmakla aç/kapat', 'Yakınlaştır ve uzaklaştır'], ['İki parmakla kaydır', 'Görünümü kaydır'], ['Kuleye dokun', 'Katlarını aç']]
    : [['Sürükle', 'Görünümü döndür'], ['Kaydır', 'Yakınlaştır ve uzaklaştır'], ['Sağ tuşla sürükle', 'Görünümü kaydır'], ['Kuleye tıkla', 'Katlarını aç']])}</dl>
      </section>
      <section>
        <h3>Daire seçmek</h3>
        <dl class="keys">${rows([['Kat düğmeleri', 'Kulede kat kat inip çıkın'], ['Seçili kat', `Daireyi açmak için bir köşeye ${touch ? 'dokunun' : 'tıklayın'}`], ['Kalp', 'Daireyi Kaydedilenler’e ekleyin'], ['Konutlar', `${UNITS.length} dairenin tümünde arayın ve filtreleyin`]])}</dl>
      </section>
      <section>
        <h3>Dairenin içinde</h3>
        <dl class="keys">${rows([['Sürükle', 'Odada etrafa bakın'], ['Oda etiketleri', 'Sonraki odaya geçin'], ['Oda şeridi', 'İstediğiniz odaya atlayın'], ['Kat planı', 'Oda ölçüleriyle yerleşimi görün']])}</dl>
      </section>
      ${touch ? '' : `<section>
        <h3>Klavye</h3>
        <dl class="keys">${rows([['Ok tuşları', 'Görünümü döndürün, kat değiştirin'], ['+ ve -', 'Yakınlaştırın'], ['0', 'Görünümü sıfırlayın'], ['Esc', 'Bir adım geri gidin']])}</dl>
      </section>`}
    </div>
  </div>`;
}

function renderModal() {
  const el = $('#modal'), r = S.route;
  const kind = S.guide ? 'guide' : r.name === 'plan' ? 'plan' : '';
  if (!kind) { el.hidden = true; el.innerHTML = ''; el.dataset.kind = ''; return; }
  const key = el.contains(document.activeElement) ? document.activeElement.dataset.key : null;
  el.innerHTML = kind === 'guide' ? guideModal() : planModal(r.unit);
  el.hidden = false;
  const fresh = el.dataset.kind !== kind;
  el.dataset.kind = kind;
  const f = (key && el.querySelector(`[data-key="${key}"]`)) || (fresh && el.querySelector('[data-key="close"]'));
  if (f) f.focus({ preventScroll: true });
}

function hotRoom(id) {
  for (const n of $$('#modal [data-room]')) n.classList.toggle('is-hot', !!id && n.dataset.room === id);
}

// ----------------------------------------------------------------------------
// interior walk-through chrome
// ----------------------------------------------------------------------------
function renderTour() {
  const r = S.route, el = $('#tour');
  if (r.name !== 'tour') { el.hidden = true; el.innerHTML = ''; el.dataset.unit = ''; return; }
  const u = r.unit, tpl = u.tpl, ids = tourOf(tpl), i = ids.indexOf(r.room);
  if (el.dataset.unit !== u.id) {
    const thumbs = viewer.roomThumbs(tpl) || {};
    el.innerHTML = `
    <div class="tour-top">
      <button class="pill" data-act="back" aria-label="İçeriden çık ve ${u.id} dairesine dön">${ICON.back}<span>${u.id}</span></button>
      <span class="tour-gap"></span>
      <button class="pill" data-act="plan">${ICON.plan}<span>Kat planı</span></button>
      <button class="pill is-icon" data-act="full" aria-label="Tam ekran">${ICON.full}</button>
    </div>
    <div class="tour-bar">
      <div class="tour-now slab">
        <button class="icon-b" data-act="room-step" data-step="-1" aria-label="Önceki oda">${ICON.back}</button>
        <div class="tour-title"><p class="eyebrow"></p><h2 class="p-title"></h2></div>
        <button class="icon-b" data-act="room-step" data-step="1" aria-label="Sonraki oda">${ICON.chev}</button>
      </div>
      <div class="strip" role="group" aria-label="Odalar">
        ${ids.map((id) => `<button class="thumb" data-act="room" data-room="${id}" aria-label="${roomOf(tpl, id).name}">${thumbs[id] ? `<img src="${thumbs[id]}" alt="" draggable="false">` : ''}<span>${roomOf(tpl, id).name}</span></button>`).join('')}
      </div>
    </div>`;
    el.dataset.unit = u.id;
  }
  el.hidden = false;
  $('.tour-title .eyebrow', el).textContent = `${u.id} · Oda ${i + 1} / ${ids.length}`;
  $('.tour-title .p-title', el).textContent = roomOf(tpl, r.room).name;
  for (const b of $$('.thumb', el)) {
    const on = b.dataset.room === r.room;
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-pressed', String(on));
    if (on) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }
}

// ----------------------------------------------------------------------------
// gallery
// ----------------------------------------------------------------------------
function renderGallery() {
  const r = S.route, el = $('#gallery');
  if (r.name !== 'gallery') { el.hidden = true; el.innerHTML = ''; return; }
  if (!el.innerHTML) {
    el.innerHTML = `
    <div class="g-top">
      <div><p class="eyebrow">Galeri</p><h2 class="p-title g-title"></h2></div>
      <span class="g-count"></span>
      <button class="icon-b on-dark" data-act="overview" data-key="close" aria-label="Galeriyi kapat">${ICON.close}</button>
    </div>
    <div class="g-track" tabindex="0" aria-label="Fotoğraflar. Kaydırın ya da ok tuşlarını kullanın.">
      ${GALLERY.map((g, i) => `<figure class="g-slide" data-i="${i}"><div class="g-bg" style="background-image:url(${g.file.replace('.webp', '-s.webp')})"></div><img src="${g.file}" alt="${PHOTO_ALT[g.id]}" ${i ? 'loading="lazy"' : ''} decoding="async" draggable="false"></figure>`).join('')}
    </div>
    <button class="g-arrow is-prev" data-act="g-step" data-step="-1" aria-label="Önceki fotoğraf">${ICON.back}</button>
    <button class="g-arrow is-next" data-act="g-step" data-step="1" aria-label="Sonraki fotoğraf">${ICON.chev}</button>
    <div class="g-thumbs" role="group" aria-label="Tüm fotoğraflar">
      ${GALLERY.map((g, i) => `<button class="g-thumb" data-act="g-go" data-i="${i}" aria-label="${g.title}"><img src="${g.file.replace('.webp', '-s.webp')}" alt="" draggable="false"></button>`).join('')}
    </div>`;
    el.hidden = false;
    const track = $('.g-track', el);
    track.scrollLeft = r.photo * track.clientWidth;
    let raf = 0;
    track.addEventListener('scroll', () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (S.route.name !== 'gallery') return;
        const i = clamp(Math.round(track.scrollLeft / Math.max(1, track.clientWidth)), 0, GALLERY.length - 1);
        if (i !== S.route.photo) { S.route = { name: 'gallery', photo: i }; writeHash(S.route, true); syncGallery(); }
      });
    }, { passive: true });
    $('[data-key="close"]', el).focus({ preventScroll: true });
  }
  el.hidden = false;
  syncGallery();
}

function syncGallery() {
  const el = $('#gallery'), i = S.route.photo;
  $('.g-title', el).textContent = GALLERY[i].title;
  $('.g-count', el).textContent = `${i + 1} / ${GALLERY.length}`;
  for (const b of $$('.g-thumb', el)) { const on = +b.dataset.i === i; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', String(on)); }
  $('.g-arrow.is-prev', el).disabled = i === 0;
  $('.g-arrow.is-next', el).disabled = i === GALLERY.length - 1;
}

function galleryTo(i) {
  const track = $('#gallery .g-track');
  if (!track) return;
  i = clamp(i, 0, GALLERY.length - 1);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  track.scrollTo({ left: i * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
}

// ----------------------------------------------------------------------------
// small things
// ----------------------------------------------------------------------------
let toastTimer = 0;
function toast(text) {
  const el = $('#toast');
  el.textContent = text;
  el.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-on'), 2200);
}

function setHidden(v) {
  S.hidden = v;
  renderChrome();
  updateInset();
  if (v) $('.show').focus({ preventScroll: true });
}

function placeTip() {
  const tip = $('#tip');
  const w = tip.offsetWidth, x = clamp(mouse.x + 16, 8, app.clientWidth - w - 8), y = Math.max(8, mouse.y - 38);
  tip.style.transform = `translate(${x}px, ${y}px)`;
}

function currentFloor() {
  const r = S.route;
  if (r.name === 'tower') return { tower: r.tower, floor: r.floor };
  if (r.name === 'home' || r.name === 'plan') return { tower: r.unit.tower, floor: r.unit.floor };
  return null;
}

function onHover(hit) {
  const r = S.route, tip = $('#tip'), canvas = stageEl();
  if (!hit || !['overview', 'tower', 'home', 'residences', 'saved'].includes(r.name)) {
    viewer.setHover(null); tip.hidden = true; canvas.classList.remove('is-hit'); return;
  }
  const cur = currentFloor();
  if (cur && hit.tower === cur.tower && hit.floor === cur.floor) {
    const u = unitsOnFloor(hit.tower.id, hit.floor).find((x) => x.slot === hit.slot);
    viewer.setHover({ tower: hit.tower, floor: hit.floor, slot: hit.slot });
    tip.innerHTML = `<b>${u.id}</b>${roomsLabel(u.beds)} · ${fmtArea(u.interior)}`;
  } else {
    viewer.setHover({ tower: hit.tower, floor: hit.floor });
    tip.innerHTML = `<b>${hit.tower.name}</b>${hit.floor}. kat`;
  }
  tip.hidden = false; canvas.classList.add('is-hit');
  placeTip();
}

function onPick(hit) {
  const r = S.route;
  if (!hit || !['overview', 'tower', 'home', 'residences', 'saved'].includes(r.name)) return;
  const cur = currentFloor();
  if (cur && hit.tower === cur.tower && hit.floor === cur.floor) {
    const u = unitsOnFloor(hit.tower.id, hit.floor).find((x) => x.slot === hit.slot);
    go({ name: 'home', unit: u });
  } else go({ name: 'tower', tower: hit.tower, floor: hit.floor }, r.name === 'tower' && r.tower === hit.tower);
}

function doneHint() {
  const n = S.route.name;
  if (S.hintDone[n]) return;
  S.hintDone[n] = true;
  renderHint();
}

// ----------------------------------------------------------------------------
// actions
// ----------------------------------------------------------------------------
const ACT = {
  overview: () => go({ name: 'overview' }),
  residences: () => go(S.route.name === 'residences' ? { name: 'overview' } : { name: 'residences' }),
  saved: () => go(S.route.name === 'saved' ? { name: 'overview' } : { name: 'saved' }),
  gallery: () => go({ name: 'gallery', photo: 0 }),
  back,
  tower(b) {
    const t = towerById[b.dataset.tower], cur = currentFloor();
    const floor = +b.dataset.floor || (cur ? Math.min(cur.floor, t.floors) : defaultFloor(t));
    go({ name: 'tower', tower: t, floor });
  },
  floor(b) { go({ name: 'tower', tower: S.route.tower, floor: +b.dataset.floor }, true); },
  step(b) { const r = S.route; go({ name: 'tower', tower: r.tower, floor: clamp(r.floor + +b.dataset.step, 1, r.tower.floors) }, true); },
  home(b) { go({ name: 'home', unit: unitById[b.dataset.unit] }, S.route.name === 'home'); },
  plan() { const r = S.route, from = r.name === 'tour' ? r : null; go({ name: 'plan', unit: r.unit }); S.planBack = from; },
  tour(b) { const r = S.route; go({ name: 'tour', unit: r.unit, room: b.dataset.room || 'living' }); },
  room(b) { go({ name: 'tour', unit: S.route.unit, room: b.dataset.room }, true); },
  'room-step'(b) { const r = S.route, ids = tourOf(r.unit.tpl), i = (ids.indexOf(r.room) + +b.dataset.step + ids.length) % ids.length; go({ name: 'tour', unit: r.unit, room: ids[i] }, true); },
  'plan-room'(b) { const r = S.route, id = b.dataset.room; if (tourOf(r.unit.tpl).includes(id)) { go({ name: 'tour', unit: r.unit, room: id }); } else toast('Bu odanın iç görünümü yok'); },
  'plan-mode'(b) { S.planMode = b.dataset.mode; renderModal(); },
  save(b) { toggleSave(b.dataset.save); },
  async copy() {
    try { await navigator.clipboard.writeText(location.href); toast('Bağlantı kopyalandı'); } catch { toast('Kopyalama burada kullanılamıyor'); }
  },
  filter(b) { const f = b.dataset.f; S.filters[f] = f === 'beds' ? +b.dataset.v : b.dataset.v; renderFilters(); renderRows(); },
  clear() { Object.assign(S.filters, { q: '', tower: '', beds: 0, aspect: '' }); const q = $('#q'); if (q) q.value = ''; renderFilters(); renderRows(); },
  'turn-left': () => { viewer.rotateBy(-0.5); doneHint(); },
  'turn-right': () => { viewer.rotateBy(0.5); doneHint(); },
  'zoom-in': () => viewer.zoomBy(0.8),
  'zoom-out': () => viewer.zoomBy(1.25),
  reset: () => viewer.reset(),
  north: () => viewer.faceNorth(),
  motion() { S.motion = !S.motion; viewer.setMotion(S.motion); renderChrome(); toast(S.motion ? 'Hareket açık' : 'Hareket duraklatıldı'); },
  sky() { const p = $('#sky'), b = $('#btn-sky'); p.hidden = !p.hidden; b.setAttribute('aria-expanded', String(!p.hidden)); if (!p.hidden) $('#tod').focus({ preventScroll: true }); },
  weather(b) {
    viewer.setWeather(b.dataset.w);
    for (const x of document.querySelectorAll('[data-act="weather"]')) { const on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); }
  },
  hide: () => setHidden(true),
  show: () => setHidden(false),
  help() { S.guide = true; renderModal(); },
  'help-close'() { S.guide = false; renderModal(); $('#btn-help').focus({ preventScroll: true }); },
  full() {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else { const p = document.documentElement.requestFullscreen(); if (p && p.catch) p.catch(() => toast('Tam ekran burada kullanılamıyor')); }
    } catch { toast('Tam ekran burada kullanılamıyor'); }
  },
  'g-step'(b) { galleryTo(S.route.photo + +b.dataset.step); },
  'g-go'(b) { galleryTo(+b.dataset.i); },
};

function bind() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled) {
      // click on the dimmed area around a sheet closes it
      if (e.target.id === 'modal') back();
      return;
    }
    if (b.tagName === 'A') e.preventDefault();
    const fn = ACT[b.dataset.act];
    if (fn) fn(b, e);
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'q') { S.filters.q = e.target.value; renderRows(); }
  });
  document.addEventListener('change', (e) => {
    if (e.target.id === 'sort') { S.filters.sort = e.target.value; renderRows(); }
  });

  // rows light up their home in the model; rooms light up on the plan
  document.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse') return;
    const row = e.target.closest('[data-row]'), lift = e.target.closest('.lift-b'), room = e.target.closest('#modal [data-room]');
    if (row) { const u = unitById[row.dataset.row]; viewer.setHover({ tower: u.tower, floor: u.floor, slot: u.slot }); }
    else if (lift && S.route.name === 'tower') viewer.setHover({ tower: S.route.tower, floor: +lift.dataset.floor });
    if (room) hotRoom(room.dataset.room);
  });
  document.addEventListener('pointerout', (e) => {
    if (e.pointerType !== 'mouse') return;
    if (e.target.closest('[data-row], .lift-b')) viewer.setHover(null);
    if (e.target.closest('#modal [data-room]')) hotRoom(null);
  });
  document.addEventListener('focusin', (e) => { const room = e.target.closest('#modal [data-room]'); hotRoom(room ? room.dataset.room : null); });

  const canvas = stageEl();
  canvas.addEventListener('pointermove', (e) => { mouse = { x: e.clientX, y: e.clientY }; if (!$('#tip').hidden) placeTip(); });
  canvas.addEventListener('pointerdown', () => { $('#tip').hidden = true; });

  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const r = S.route, tag = e.target.tagName;
    if (e.key === 'Escape') { if (tag === 'INPUT' && e.target.value) return; e.preventDefault(); back(); return; }
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    if (S.guide || r.name === 'plan') return;
    if (r.name === 'gallery') {
      if (e.key === 'ArrowLeft') { e.preventDefault(); galleryTo(r.photo - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); galleryTo(r.photo + 1); }
      return;
    }
    // leave arrow keys alone inside scrolling lists
    if (e.target.closest && e.target.closest('.list-body') && e.key.startsWith('Arrow')) return;
    switch (e.key) {
      case 'ArrowLeft': e.preventDefault(); viewer.rotateBy(-0.22); doneHint(); break;
      case 'ArrowRight': e.preventDefault(); viewer.rotateBy(0.22); doneHint(); break;
      case 'ArrowUp': case 'ArrowDown': {
        const d = e.key === 'ArrowUp' ? 1 : -1;
        if (r.name === 'tower') { e.preventDefault(); go({ name: 'tower', tower: r.tower, floor: clamp(r.floor + d, 1, r.tower.floors) }, true); }
        else if (r.name === 'tour') { e.preventDefault(); ACT['room-step']({ dataset: { step: String(d) } }); }
        break;
      }
      case '+': case '=': viewer.zoomBy(0.8); break;
      case '-': case '_': viewer.zoomBy(1.25); break;
      case '0': case 'Home': viewer.reset(); break;
      case '?': ACT.help(); break;
      default:
    }
  });

  const onResize = () => { viewer.resize(); updateInset(); if (S.route.name === 'gallery') { const t = $('#gallery .g-track'); if (t) t.scrollLeft = S.route.photo * t.clientWidth; } };
  window.addEventListener('resize', onResize);
  if ('ResizeObserver' in window) new ResizeObserver(onResize).observe(app);
  document.addEventListener('fullscreenchange', () => { $('#btn-full').classList.toggle('is-on', !!document.fullscreenElement); });
  if (!document.fullscreenEnabled) for (const b of $$('[data-act="full"]')) b.hidden = true;
}

// ----------------------------------------------------------------------------
// start
// ----------------------------------------------------------------------------
async function start() {
  const needle = $('#needle');
  try {
    // the live view draws with WebGPU, or with WebGL 2 where the browser has no WebGPU
    const renderer = __PHOTO__ ? null : await makeRenderer($('#scene'));
    viewer = new (__PHOTO__ ? PhotoViewer : Viewer)({
      host: $('#photo'), canvas: $('#scene'), markers: $('#markers'), chips: $('#chips'), renderer,
      on: {
        // a plan or a room picture has been drawn: show it where it belongs
        snapshot() { renderPanel(); renderModal(); const t = $('#tour'); if (t) t.dataset.unit = ''; renderTour(); },
        hover: onHover,
        pick: onPick,
        marker(t) { const cur = currentFloor(); go({ name: 'tower', tower: t, floor: cur ? Math.min(cur.floor, t.floors) : defaultFloor(t) }); },
        waypoint(roomId) { if (S.route.name === 'tour') go({ name: 'tour', unit: S.route.unit, room: roomId }, true); },
        camera(a) { needle.style.transform = `rotate(${a.toFixed(4)}rad)`; },
        interact: doneHint,
      },
    });
    viewer.setMotion(S.motion);
    window.sinter = viewer;
    {
      const tod = $('#tod'), out = $('#tod-v');
      const phase = $('#tod-p');
      // the track is coloured by the sky over the day: night blue, a warm band at sunrise and sunset, pale daylight
      const night = [43, 51, 80], warm = [231, 160, 102], day = [214, 228, 236], mixc = (a, b, k) => a.map((x, i) => Math.round(x + (b[i] - x) * k));
      const stops = [];
      for (let m = 0; m <= 1440; m += 20) {
        const up = sunUp(m), lit = clamp((up + 0.12) / 0.16, 0, 1), high = clamp((up - 0.04) / 0.22, 0, 1);
        stops.push(`rgb(${mixc(mixc(night, warm, lit), day, high).join(',')}) ${(m / 14.4).toFixed(1)}%`);
      }
      tod.style.setProperty('--day', `linear-gradient(90deg, ${stops.join(', ')})`);
      const phaseOf = (m) => { const up = sunUp(m); return up < -0.1 ? 'Gece' : up < 0.14 ? (m < 780 ? 'Gün doğumu' : 'Gün batımı') : 'Gündüz'; };
      const show = () => { const m = +tod.value; out.textContent = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; phase.textContent = phaseOf(m); tod.setAttribute('aria-valuetext', `${out.textContent}, ${phase.textContent.toLocaleLowerCase('tr')}`); };
      tod.addEventListener('input', () => { show(); viewer.setTime(+tod.value); });
      show();
    }
  } catch (err) {
    // no WebGPU and no WebGL: keep the lists, drawings and gallery working
    console.error(err);
    viewer = new Proxy({}, { get: () => () => null });
    $('#fallback').hidden = false;
    app.classList.add('no-gl');
  }
  bind();
  S.route = parse(location.hash);
  apply();
  // the first route is shown without a camera move
  if (viewer.setView && S.route.name !== 'tour' && S.route.name !== 'gallery') {
    const r = S.route;
    if (r.name === 'tower') viewer.setView({ type: 'tower', tower: r.tower, floor: r.floor }, true);
    else if (r.name === 'home' || r.name === 'plan') viewer.setView({ type: 'unit', tower: r.unit.tower, floor: r.unit.floor, slot: r.unit.slot }, true);
  }
  const reveal = () => requestAnimationFrame(() => requestAnimationFrame(() => {
    const l = $('#loader');
    l.classList.add('is-done');
    setTimeout(() => l.remove(), 700);
  }));
  // the picture-based viewer waits for its first picture, but never for long
  if (viewer.ready && viewer.ready.then) Promise.race([viewer.ready, new Promise((res) => setTimeout(res, 6000))]).then(reveal); else reveal();
}

// let the loading screen paint before the model is built
requestAnimationFrame(() => setTimeout(start, 30));
