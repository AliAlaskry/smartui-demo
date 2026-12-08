// SmartUI concept demo. Everything runs in the browser; the layout rules mirror the SmartUI Core.
'use strict';

// ---------------------------------------------------------------------------------------------
// Language. Strings are written in English and looked up in window.AR (ar.js) when Arabic is on.
let lang = (() => { try { return localStorage.getItem('smartui-lang') || 'en'; } catch (e) { return 'en'; } })();
const t = s => (lang === 'ar' && window.AR && window.AR[s]) || s;
const tf = (s, vars) => t(s).replace(/\{(\w+)\}/g, (_, k) => vars[k]);
const clone = o => JSON.parse(JSON.stringify(o));
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------------------------------------------------------------------------------------------
// Devices (sizes in points). Safe-area insets are where notches and home bars live.
const DEVICES = [
  { id: 'pl', name: 'Phone · Landscape', w: 844, h: 390, safe: { l: 47, r: 47, t: 0, b: 21 }, notch: 'left' },
  { id: 'pp', name: 'Phone · Portrait', w: 390, h: 844, safe: { l: 0, r: 0, t: 47, b: 34 }, notch: 'top' },
  { id: 'sp', name: 'Small phone · Portrait', w: 360, h: 640, safe: { l: 0, r: 0, t: 20, b: 0 } },
  { id: 'tl', name: 'Tablet · Landscape', w: 1180, h: 820, safe: { l: 0, r: 0, t: 24, b: 20 } }
];
const safeOf = d => ({ x: d.safe.l, y: d.safe.t, w: d.w - d.safe.l - d.safe.r, h: d.h - d.safe.t - d.safe.b });
const orientationOf = d => d.w > d.h ? 'Landscape' : 'Portrait';
const devById = id => DEVICES.find(d => d.id === id);

// ---------------------------------------------------------------------------------------------
// Goal helpers shared by the problems.
const overlapArea = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
const isInside = (r, s) => r.w > 0 && r.h > 0 && r.x >= s.x - .5 && r.y >= s.y - .5 && r.x + r.w <= s.x + s.w + .5 && r.y + r.h <= s.y + s.h + .5;
const allowedOverlap = (a, b) => (P().contained || []).some(([i, o]) => (i === a && o === b) || (i === b && o === a));
function overlappingPairs(R) {
  const ids = Object.keys(R), out = [];
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++)
    if (!allowedOverlap(ids[i], ids[j]) && overlapArea(R[ids[i]], R[ids[j]]) > 1) out.push([ids[i], ids[j]]);
  return out;
}
const allInside = (d, R) => Object.values(R).every(r => isInside(r, safeOf(d)));
const share = (d, r) => r.w > 0 && r.h > 0 ? (r.w * r.h) / (safeOf(d).w * safeOf(d).h) : 0;
const contains = (o, i) => i.w > 0 && i.h > 0 && i.x >= o.x - .5 && i.y >= o.y - .5 && i.x + i.w <= o.x + o.w + .5 && i.y + i.h <= o.y + o.h + .5;

// ---------------------------------------------------------------------------------------------
// Problems. Each has its own design (rects x, y, w, h on its reference device), goals and guide.
const PROBLEMS = {
  A: {
    title: 'Action HUD',
    teaser: 'Controls must sit beside the game in landscape, but below it in portrait — and stay thumb-sized on tablets.',
    story: [
      'Your action game supports both orientations. The HUD was designed on a landscape phone: joystick on the left, Jump and Fire on the right, the game view in between.',
      'In portrait, the controls must move below the game view — a completely different arrangement, not a resize.',
      'On a tablet, the controls must stay thumb-sized instead of growing with the screen.'
    ],
    why: 'A RectTransform has one set of anchors and offsets. Nothing in Unity changes them per orientation or device, and a Layout Group cannot change its direction either. Canvas Scaler only scales everything by one factor. To get a different arrangement you have to write a runtime script that detects the screen and moves things — or keep duplicate canvases and a script that switches them.',
    ref: 'pl',
    design: {
      game: { name: 'Game View', r: [207, 40, 430, 320] },
      health: { name: 'Health', r: [60, 10, 180, 22] },
      pause: { name: 'Pause', r: [743, 8, 44, 44], label: 'II' },
      joystick: { name: 'Joystick', r: [60, 220, 130, 130] },
      fire: { name: 'Fire', r: [690, 258, 96, 96] },
      jump: { name: 'Jump', r: [700, 160, 80, 80] }
    },
    sizeModes: { game: ['pct', 'pct'] },
    relative: {},
    controls: ['joystick', 'fire', 'jump'],
    unityAnchors: { game: 'sa', health: 'tl', pause: 'tr', joystick: 'bl', fire: 'br', jump: 'br' },
    goals: [
      { t: 'Everything inside the safe area', ok: allInside },
      { t: 'Nothing overlaps', ok: (d, R) => overlappingPairs(R).length === 0 },
      { t: 'Game View covers at least 40% of the screen', ok: (d, R) => share(d, R.game) >= 0.4 },
      { t: 'Controls are thumb-sized (44–140 pt)', ok: (d, R) => ['joystick', 'fire', 'jump'].every(i => { const m = Math.min(R[i].w, R[i].h); return m >= 44 && m <= 140; }) }
    ],
    guide: [
      { t: 'Set the recording target to “Phone Portrait”.', hl: 'target', ok: () => S.rec.target === 'p_port' || S.savedTargets.has('p_port') },
      { t: 'Press ● Record. The stage switches to a phone that uses this profile.', hl: 'record', ok: () => S.rec.on || S.savedTargets.has('p_port') },
      { t: 'Rearrange: drag the Game View to the top, then put Joystick, Jump and Fire below it. Resize with the blue corner. Watch the goals for this phone turn green.', ok: () => devicePasses(devById('pp')) },
      { t: 'Press ■ Stop, then Save.', hl: 'stop', ok: () => S.savedTargets.has('p_port') && !S.rec.on },
      { t: 'Check the matrix: every device green means solved. Tip: the small phone uses the same profile — positions are fractions of the screen but control sizes are fixed, so leave some space between the controls. If it fails, record again and spread them out.', ok: () => allDevicesPass() }
    ]
  },
  B: {
    title: 'Shop screen',
    teaser: 'The details panel is a bottom sheet on portrait phones, a right sidebar on landscape phones, and a left sidebar on tablets.',
    story: [
      'Your shop was designed on a portrait phone: the item list on top, the details panel as a bottom sheet with the Buy button inside it.',
      'On a landscape phone, the details must become a sidebar on the right, next to the thumb.',
      'On a tablet, the designer wants the details on the left, next to the character preview, and the list on the right.'
    ],
    why: 'Each RectTransform has one set of anchors. The details panel cannot be anchored to the bottom on one device, the right edge on another and the left edge on a third. Even in landscape alone, “right on phones, left on tablets” needs a script that detects the device and moves the panel. Canvas Scaler only changes the scale.',
    ref: 'pp',
    design: {
      header: { name: 'Header', r: [0, 47, 390, 56], label: 'SHOP' },
      coins: { name: 'Coins', r: [290, 57, 90, 36], label: '◎ 1,250' },
      list: { name: 'Item List', r: [10, 113, 370, 420] },
      details: { name: 'Details', r: [10, 545, 370, 250] },
      buy: { name: 'Buy', r: [115, 715, 160, 48] }
    },
    sizeModes: { header: ['pct', 'pct'], list: ['pct', 'pct'], details: ['pct', 'pct'] },
    relative: { buy: 'details' },
    contained: [['buy', 'details'], ['coins', 'header']],
    controls: [],
    unityAnchors: { header: 'st', coins: 'tr', list: 'st', details: 'sb', buy: 'br' },
    want: { pp: 'below', sp: 'below', pl: 'right', tl: 'left' },
    goals: [
      { t: 'Everything inside the safe area', ok: allInside },
      { t: 'Nothing overlaps (Buy sits on Details, Coins on the Header)', ok: (d, R) => overlappingPairs(R).length === 0 },
      { t: 'List ≥ 30% and Details ≥ 20% of the screen', ok: (d, R) => share(d, R.list) >= 0.3 && share(d, R.details) >= 0.2 },
      {
        t: 'Details where the designer wants them (below / right / left)', ok: (d, R) => {
          const l = R.list, x = R.details, want = P().want[d.id];
          if (want === 'below') return x.y >= l.y + l.h - 1;
          if (want === 'right') return x.x >= l.x + l.w - 1;
          return x.x + x.w <= l.x + 1;
        }
      },
      { t: 'Buy button stays inside the Details panel', ok: (d, R) => contains(R.details, R.buy) }
    ],
    guide: [
      { t: 'Set the recording target to “Phone Landscape”.', hl: 'target', ok: () => S.rec.target === 'p_land' || S.savedTargets.has('p_land') },
      { t: 'Press ● Record.', hl: 'record', ok: () => (S.rec.on && S.rec.target === 'p_land') || S.savedTargets.has('p_land') },
      { t: 'Put the List on the left and the Details panel on the right (resize with the blue corner). Move the Header and Coins so they fit. The Buy button follows the Details panel by itself — it is “Relative to Details”.', ok: () => devicePasses(devById('pl')) },
      { t: 'Press ■ Stop, then Save.', hl: 'stop', ok: () => S.savedTargets.has('p_land') && !S.rec.on },
      { t: 'Now set the target to “Tablet”, press Record, and put the Details on the left and the List on the right.', hl: 'target', ok: () => devicePasses(devById('tl')) },
      { t: 'Stop and Save, then check the matrix: every device green means solved.', hl: 'stop', ok: () => S.savedTargets.has('p_tab') && !S.rec.on && allDevicesPass() }
    ]
  }
};
const PROFILES = [
  { id: 'p_land', name: 'Phone Landscape', type: 'aspectRange', min: 1.6, max: 2.6, ori: 'Landscape', on: true },
  { id: 'p_port', name: 'Phone Portrait', type: 'aspectRange', min: 0.4, max: 0.65, ori: 'Portrait', on: true },
  { id: 'p_tab', name: 'Tablet', type: 'aspectRange', min: 1.2, max: 1.6, ori: 'Any', on: true }
];

// ---------------------------------------------------------------------------------------------
// State
const S = {
  screen: 'intro', problem: null, device: 0, sel: null, visited: new Set(), savedTargets: new Set(), guideStep: 0, sc: 1,
  unity: { scaler: 'scale', match: 0.5, anchors: {} },
  profiles: [], els: [],
  rec: { on: false, target: 'default', snapshot: null, undo: [], redo: [] },
  log: [], solved: new Set()
};
const SCREENS = ['intro', 'choose', 'problem', 'try', 'profiles', 'record', 'test', 'done'];
const SCREEN_NAMES = { intro: 'Intro', choose: 'Problem', problem: 'The issue', try: 'Try it', profiles: 'Profiles', record: 'Record', test: 'Test', done: 'Done' };
const P = () => PROBLEMS[S.problem];
const dev = () => DEVICES[S.device];
const REF = () => devById(P().ref);

// ---------------------------------------------------------------------------------------------
// Unity simulation: anchors + offsets from the reference design, scaled by a Canvas Scaler.
const ANCH = { tl: [0, 0, 0, 0], t: [.5, 0, .5, 0], tr: [1, 0, 1, 0], l: [0, .5, 0, .5], c: [.5, .5, .5, .5], r: [1, .5, 1, .5], bl: [0, 1, 0, 1], b: [.5, 1, .5, 1], br: [1, 1, 1, 1], st: [0, 0, 1, 0], sb: [0, 1, 1, 1], sl: [0, 0, 0, 1], sr: [1, 0, 1, 1], sa: [0, 0, 1, 1] };
const ANCH_NAMES = { tl: 'Top-left', t: 'Top', tr: 'Top-right', l: 'Left', c: 'Center', r: 'Right', bl: 'Bottom-left', b: 'Bottom', br: 'Bottom-right', st: 'Stretch top', sb: 'Stretch bottom', sl: 'Stretch left', sr: 'Stretch right', sa: 'Stretch all' };
function unityScale(d) {
  if (S.unity.scaler !== 'scale') return 1; // Constant Pixel / Physical: sizes stay in points here
  const ref = REF(), a = Math.log2(d.w / ref.w), b = Math.log2(d.h / ref.h);
  return Math.pow(2, a + (b - a) * S.unity.match);
}
function resolveUnity(d) {
  const ref = REF(), s = unityScale(d), Cw = d.w / s, Ch = d.h / s, R = {};
  for (const [id, e] of Object.entries(P().design)) {
    const [x, y, w, h] = e.r, [ax0, ay0, ax1, ay1] = ANCH[S.unity.anchors[id]];
    const X0 = ax0 * Cw + (x - ax0 * ref.w), Y0 = ay0 * Ch + (y - ay0 * ref.h);
    const X1 = ax1 * Cw + (x + w - ax1 * ref.w), Y1 = ay1 * Ch + (y + h - ay1 * ref.h);
    R[id] = { x: X0 * s, y: Y0 * s, w: (X1 - X0) * s, h: (Y1 - Y0) * s };
  }
  return R;
}

// ---------------------------------------------------------------------------------------------
// SmartUI model (same rules as the Core): default layout + per-profile overrides.
// Position: fraction of the safe area, or an offset from another element's centre.
// Size: fixed points, or a percentage of the safe area.
function buildElements() {
  const s = safeOf(REF()), p = P();
  const centre = id => { const [x, y, w, h] = p.design[id].r; return [x + w / 2, y + h / 2]; };
  return Object.entries(p.design).map(([id, e]) => {
    const [, , w, h] = e.r, [cx, cy] = centre(id), [wm, hm] = p.sizeModes[id] || ['px', 'px'], ref = p.relative[id];
    let pos;
    if (ref) { const [rx, ry] = centre(ref); pos = { mode: 'rel', ref, x: cx - rx, y: cy - ry }; }
    else pos = { mode: 'abs', x: (cx - s.x) / s.w, y: (cy - s.y) / s.h, ref: null };
    return {
      id, name: e.name, label: e.label,
      def: { pos, w: wm === 'pct' ? { mode: 'pct', v: w / s.w } : { mode: 'px', v: w }, h: hm === 'pct' ? { mode: 'pct', v: h / s.h } : { mode: 'px', v: h } },
      ov: {}
    };
  });
}
const eff = (el, pid) => { const o = (pid && el.ov[pid]) || {}; return { pos: o.pos || el.def.pos, w: o.w || el.def.w, h: o.h || el.def.h }; };
function resolveSmart(d, pid) {
  const s = safeOf(d), R = {}, E = S.els.map(el => [el, eff(el, pid)]);
  for (const [el, f] of E) R[el.id] = { w: f.w.mode === 'px' ? f.w.v : f.w.v * s.w, h: f.h.mode === 'px' ? f.h.v : f.h.v * s.h };
  const done = new Set();
  for (let pass = 0; pass < 5; pass++) for (const [el, f] of E) {
    if (done.has(el.id)) continue;
    let cx, cy;
    if (f.pos.mode === 'abs') { cx = s.x + f.pos.x * s.w; cy = s.y + f.pos.y * s.h; }
    else if (done.has(f.pos.ref)) { const r = R[f.pos.ref]; cx = r.x + r.w / 2 + f.pos.x; cy = r.y + r.h / 2 + f.pos.y; }
    else if (pass < 4) continue;
    else { cx = s.x + s.w / 2; cy = s.y + s.h / 2; } // cycle or missing reference: fall back to the centre
    const q = R[el.id]; q.x = cx - q.w / 2; q.y = cy - q.h / 2; done.add(el.id);
  }
  return R;
}

// Profile selection: enabled, orientation matches, condition matches; most specific wins.
function profileMatches(p, d) {
  if (!p.on) return false;
  if (p.ori !== 'Any' && p.ori !== orientationOf(d)) return false;
  const a = d.w / d.h;
  switch (p.type) {
    case 'exactRes': return d.w === +p.w && d.h === +p.h;
    case 'exactAspect': return Math.abs(a - p.aspect) <= p.aspect * 0.005;
    case 'resRange': return d.w >= p.minW && d.w <= p.maxW && d.h >= p.minH && d.h <= p.maxH;
    case 'aspectRange': return a >= p.min && a <= p.max;
  }
  return false;
}
const RANK = { exactRes: 0, exactAspect: 1, resRange: 2, aspectRange: 3 };
const span = p => p.type === 'resRange' ? (p.maxW - p.minW) * (p.maxH - p.minH) : p.type === 'aspectRange' ? p.max - p.min : 0;
function selectProfile(d) {
  const m = S.profiles.map((p, i) => [p, i]).filter(([p]) => profileMatches(p, d));
  m.sort(([a, i], [b, j]) => (RANK[a.type] - RANK[b.type]) || (span(a) - span(b)) || ((a.ori === 'Any') - (b.ori === 'Any')) || i - j);
  return { profile: m.length ? m[0][0] : null, candidates: m.map(x => x[0]) };
}
const pidFor = d => (selectProfile(d).profile || {}).id || null;
const pname = p => esc(t(p.name));
function describeCondition(p) {
  const o = p.ori === 'Any' ? t('any orientation') : t(p.ori);
  switch (p.type) {
    case 'exactRes': return tf('exactly {w}×{h}, {o}', { w: p.w, h: p.h, o });
    case 'exactAspect': return tf('aspect {a}, {o}', { a: p.aspect, o });
    case 'resRange': return tf('{a}–{b} × {c}–{d}, {o}', { a: p.minW, b: p.maxW, c: p.minH, d: p.maxH, o });
    default: return tf('aspect {a}–{b}, {o}', { a: p.min, b: p.max, o });
  }
}

// What is on the stage now: recording shows the target; otherwise each device picks its profile.
function layoutFor(d) {
  if (S.screen === 'try') return { R: resolveUnity(d), pid: null };
  const pid = S.rec.on ? targetPid() : pidFor(d);
  return { R: resolveSmart(d, pid), pid };
}
const goalsFor = (d, R) => P().goals.map(g => g.ok(d, R));
const resolvedFor = d => S.screen === 'try' ? resolveUnity(d) : resolveSmart(d, pidFor(d));
const devicePasses = d => goalsFor(d, resolvedFor(d)).every(Boolean);
const allDevicesPass = () => DEVICES.every(devicePasses);

// Validation of the layout on the stage, like the Editor's report.
const elName = id => t(S.els.find(e => e.id === id).name);
function validate(d, R, pid) {
  const out = [], s = safeOf(d);
  for (const [a, b] of overlappingPairs(R)) out.push(['E', tf('{a} overlaps {b}.', { a: elName(a), b: elName(b) })]);
  for (const id of Object.keys(R)) if (!isInside(R[id], s)) out.push(['W', tf('{a} is outside the safe area.', { a: elName(id) })]);
  for (const id of P().controls) { const m = Math.min(R[id].w, R[id].h); if (m < 44 || m > 140) out.push(['W', tf('{a} is {n} pt — not thumb-sized.', { a: elName(id), n: Math.round(m) })]); }
  for (const [i, o] of P().contained || []) if (!contains(R[o], R[i])) out.push(['W', tf('{a} is not inside {b}.', { a: elName(i), b: elName(o) })]);
  if (pid) for (const el of S.els) for (const k of ['pos', 'w', 'h']) {
    const v = el.ov[pid] && el.ov[pid][k];
    if (v && sameRule(v, el.def[k])) out.push(['I', tf('{a}: {prop} override equals the Default — removed on save.', { a: t(el.name), prop: t(PROP[k]) })]);
  }
  return out;
}
const PROP = { pos: 'position', w: 'width', h: 'height' };
const near = (a, b) => Math.abs(a - b) < 1e-4;
const sameRule = (a, b) => a.mode === b.mode && (a.ref || null) === (b.ref || null) && near(a.x ?? a.v, b.x ?? b.v) && near(a.y ?? 0, b.y ?? 0);

// ---------------------------------------------------------------------------------------------
// Recording: reverse layout. Each rule keeps its mode; only its value is solved.
const targetPid = () => S.rec.target === 'default' ? null : S.rec.target;
const targetName = () => S.rec.target === 'default' ? t('Default layout') : pname(S.profiles.find(p => p.id === S.rec.target));
function setRule(el, k, v) {
  const pid = targetPid();
  if (!pid) el.def[k] = v; else (el.ov[pid] = el.ov[pid] || {})[k] = v;
}
function recordRect(el, r) {
  const d = dev(), s = safeOf(d), pid = targetPid(), f = eff(el, pid), all = resolveSmart(d, pid), cur = all[el.id];
  if (Math.abs(r.w - cur.w) > .5) setRule(el, 'w', { ...f.w, v: f.w.mode === 'px' ? r.w : r.w / s.w });
  if (Math.abs(r.h - cur.h) > .5) setRule(el, 'h', { ...f.h, v: f.h.mode === 'px' ? r.h : r.h / s.h });
  const cx = r.x + r.w / 2, cy = r.y + r.h / 2;
  if (Math.abs(cx - (cur.x + cur.w / 2)) > .5 || Math.abs(cy - (cur.y + cur.h / 2)) > .5) {
    const p = { ...f.pos };
    if (p.mode === 'abs') { p.x = (cx - s.x) / s.w; p.y = (cy - s.y) / s.h; }
    else { const q = all[p.ref]; p.x = cx - (q.x + q.w / 2); p.y = cy - (q.y + q.h / 2); }
    setRule(el, 'pos', p);
  }
}
// Changing a rule's mode keeps the element where it is.
function changeMode(el, k, mode, ref) {
  pushUndo();
  const d = dev(), s = safeOf(d), pid = targetPid(), all = resolveSmart(d, pid), r = all[el.id];
  if (k === 'pos') {
    const cx = r.x + r.w / 2, cy = r.y + r.h / 2;
    if (mode === 'abs') setRule(el, 'pos', { mode, x: (cx - s.x) / s.w, y: (cy - s.y) / s.h, ref: null });
    else { const q = all[ref]; setRule(el, 'pos', { mode, ref, x: cx - (q.x + q.w / 2), y: cy - (q.y + q.h / 2) }); }
  } else {
    const size = k === 'w' ? r.w : r.h, full = k === 'w' ? s.w : s.h;
    setRule(el, k, { mode, v: mode === 'px' ? size : size / full });
  }
  render();
}
function pushUndo() { S.rec.undo.push(clone(S.els)); if (S.rec.undo.length > 100) S.rec.undo.shift(); S.rec.redo = []; }
function undo() { if (!S.rec.undo.length) return; S.rec.redo.push(clone(S.els)); S.els = S.rec.undo.pop(); render(); }
function redo() { if (!S.rec.redo.length) return; S.rec.undo.push(clone(S.els)); S.els = S.rec.redo.pop(); render(); }
function startRecording() {
  S.rec.on = true; S.rec.snapshot = clone(S.els); S.rec.undo = []; S.rec.redo = [];
  const pid = targetPid(), i = DEVICES.findIndex(d => pidFor(d) === pid);
  if (i >= 0) S.device = i;
  render();
}
function stopRecording() {
  showModal(`<div class="card"><h3>${t('Stop recording')}</h3><p>${tf('Keep the changes you recorded into {target}?', { target: `<b>${targetName()}</b>` })}</p>
    <div class="row"><button class="pri" id="mSave">${t('Save')}</button><button id="mDiscard">${t('Discard')}</button><button id="mCancel">${t('Cancel')}</button></div></div>`);
  $('#mSave').onclick = () => { prune(); S.savedTargets.add(S.rec.target); S.rec.on = false; closeModal(); render(); };
  $('#mDiscard').onclick = () => { S.els = S.rec.snapshot; S.rec.on = false; closeModal(); S.log.unshift(t('Discarded the recording.')); render(); };
  $('#mCancel').onclick = closeModal;
}
// On save: an override must differ from the Default, so equal rules are removed.
function prune() {
  let n = 0;
  for (const el of S.els) for (const pid of Object.keys(el.ov)) {
    for (const k of ['pos', 'w', 'h']) if (el.ov[pid][k] && sameRule(el.ov[pid][k], el.def[k])) { delete el.ov[pid][k]; n++; S.log.unshift(tf('{a}: removed an override equal to the Default.', { a: t(el.name) })); }
    if (!Object.keys(el.ov[pid]).length) delete el.ov[pid];
  }
  S.log.unshift(tf('Saved into {target}.', { target: targetName() }) + (n ? ' ' + tf('{n} redundant override(s) removed.', { n }) : ''));
}

// ---------------------------------------------------------------------------------------------
// Rendering
function stage(opts = {}) {
  const d = dev(), { R, pid } = layoutFor(d), s = safeOf(d);
  const sc = Math.min((stageWidth() - 30) / d.w, 430 / d.h); S.sc = sc;
  const bad = new Set(), warn = new Set();
  for (const [a, b] of overlappingPairs(R)) { bad.add(a); bad.add(b); }
  for (const id of Object.keys(R)) if (!isInside(R[id], s)) warn.add(id);
  const notch = d.notch === 'top' ? `<div class="notch" style="left:${(d.w / 2 - 60) * sc}px;top:0;width:${120 * sc}px;height:${30 * sc}px"></div>`
    : d.notch === 'left' ? `<div class="notch" style="left:0;top:${(d.h / 2 - 60) * sc}px;width:${30 * sc}px;height:${120 * sc}px;border-radius:0 12px 12px 0"></div>` : '';
  const els = Object.entries(R).map(([id, r]) => {
    const e = P().design[id], cls = `el k-${id} ${S.sel === id ? 'sel' : ''} ${bad.has(id) ? 'bad' : warn.has(id) ? 'warn' : ''}`;
    const rz = opts.edit && S.rec.on && S.sel === id ? '<div class="rz" data-rz="1"></div>' : '';
    return `<div class="${cls}" data-id="${id}" style="left:${r.x * sc}px;top:${r.y * sc}px;width:${Math.max(0, r.w) * sc}px;height:${Math.max(0, r.h) * sc}px">${e.label || t(e.name)}${rz}</div>`;
  }).join('');
  const label = S.screen === 'try' ? t('Unity: anchors + Canvas Scaler')
    : (S.rec.on ? '● ' + t('Recording') + ': ' : '') + (pid ? pname(S.profiles.find(p => p.id === pid)) : t('Default layout'));
  return `<div class="stagewrap ${opts.edit && S.rec.on ? 'rec' : ''}" id="stage"><div class="devlabel">${t(d.name)} · ${d.w}×${d.h}</div><div class="prolabel">${label}</div>
    <div class="screen" id="screen" style="width:${d.w * sc + 6}px;height:${d.h * sc + 6}px">
    <div class="safe" style="left:${s.x * sc}px;top:${s.y * sc}px;width:${s.w * sc}px;height:${s.h * sc}px"></div>${notch}${els}</div></div>`;
}
// Width of the middle column, so the device always fits beside the side panels.
function stageWidth() {
  const main = Math.min(1320, document.documentElement.clientWidth) - 36;
  return document.documentElement.clientWidth > 1000 ? main - 220 - 300 - 28 : main;
}
function devicesPane() {
  return `<div class="pane" id="devices"><h4>${t('Device')}</h4>${DEVICES.map((d, i) => {
    const pass = devicePasses(d), p = selectProfile(d).profile;
    return `<button class="dev ${i === S.device ? 'on' : ''}" data-dev="${i}"><span class="${pass ? 'y' : 'n'}">${pass ? '✔' : '✖'}</span> ${t(d.name)}<small><span class="ltr">${d.w}×${d.h}</span>${S.screen !== 'try' ? ' · ' + (p ? pname(p) : t('Default layout')) : ''}</small></button>`;
  }).join('')}</div>`;
}
function matrixPane() {
  const rows = P().goals.map((g, gi) => `<tr><td>${t(g.t)}</td>${DEVICES.map(d => {
    const ok = g.ok(d, resolvedFor(d));
    return `<td class="${ok ? 'y' : 'n'}">${ok ? '✔' : '✖'}</td>`;
  }).join('')}</tr>`).join('');
  return `<div class="pane" id="matrix"><h4>${t('Goals on every device')}</h4><table class="m"><tr><th></th>${DEVICES.map(d => `<th title="${t(d.name)}">${d.id.toUpperCase()}</th>`).join('')}</tr>${rows}</table></div>`;
}
function nav(back, next, nextEnabled = true, nextLabel = 'Next') {
  const arrowB = lang === 'ar' ? '→' : '←', arrowN = lang === 'ar' ? '←' : '→';
  return `<div class="nav"><div>${back ? `<button data-go="${back}">${arrowB} ${t('Back')}</button>` : ''}</div><div>${next ? `<button class="pri" data-go="${next}" ${nextEnabled ? '' : 'disabled'}>${t(nextLabel)} ${arrowN}</button>` : ''}</div></div>`;
}
const hl = key => { const g = P().guide[S.guideStep]; return g && g.hl === key ? 'hl' : ''; };

const VIEWS = {
  intro: () => `<div class="hero"><h1>${t('Your UI breaks on every new screen.')}</h1>
    <p>${t('SmartUI is a Unity tool that lets you record a different layout for each kind of screen — phone, tablet, portrait, landscape — by simply moving things in the scene. No runtime code.')}</p>
    <div class="note">${t('This is an interactive prototype to collect feedback. It runs in your browser and simulates the tool; the Unity package is in development.')}</div>
    <p>${t('Pick a real layout problem, see why Unity alone cannot solve it, then solve it yourself with SmartUI. Each problem takes about 3 minutes.')}</p>
    <button class="pri big" data-go="choose">${t('Start')}</button></div>`,

  choose: () => `<h2 class="center">${t('Choose a problem to solve')}</h2><p class="center why">${t('Pick either one, in any order.')}</p><div class="cards">
    ${Object.entries(PROBLEMS).map(([id, p]) => `<div class="card"><h3>${id} · ${t(p.title)}${S.solved.has(id) ? `<span class="solved">✔ ${t('Solved')}</span>` : ''}</h3><p>${t(p.teaser)}</p>
      <button class="pri" data-problem="${id}">${S.solved.has(id) ? t('Solve again') : t('Solve this')}</button></div>`).join('')}
    </div>${nav('intro', null)}`,

  problem: () => `<div class="hero" style="text-align:start"><h2>${t(P().title)}</h2>${P().story.map(p => `<p>${t(p)}</p>`).join('')}
    <div class="pane"><h4>${t('Why Unity alone cannot do it')}</h4><p style="margin:0">${t(P().why)}</p></div>
    <p>${t('Next, try it yourself with Unity’s own tools: anchors and the Canvas Scaler.')}</p>${nav('choose', 'try')}</div>`,

  try: () => {
    const u = S.unity, allSeen = S.visited.size >= DEVICES.length, ref = REF();
    return `<div class="ws"><div>${devicesPane()}<div class="pane"><h4>${t('Your task')}</h4><p style="margin:0">${t('Switch devices and try any anchors and Canvas Scaler settings. Can you make every device green?')}</p></div></div>
    <div>${stage()}${allSeen ? `<div class="note">${t('Every combination fails on at least one device: one set of anchors cannot place an element differently per device, and scaling cannot move things. In Unity this needs custom runtime code.')}</div>` : `<p class="why">${t('Visit every device to continue')} (${S.visited.size}/${DEVICES.length})</p>`}
    ${nav('problem', 'profiles', allSeen, 'Solve it with SmartUI')}</div>
    <div><div class="pane"><h4>Canvas Scaler</h4>
      <div class="row"><label>${t('Mode')}</label><select id="scaler"><option value="pixel" ${u.scaler === 'pixel' ? 'selected' : ''}>Constant Pixel Size</option><option value="scale" ${u.scaler === 'scale' ? 'selected' : ''}>Scale With Screen Size</option><option value="physical" ${u.scaler === 'physical' ? 'selected' : ''}>Constant Physical Size</option></select></div>
      ${u.scaler === 'scale' ? `<div class="row ltr"><label>Match</label>W<input type="range" id="match" min="0" max="1" step=".05" value="${u.match}">H <span id="matchval">${u.match}</span></div>` : ''}
      <p class="why">${tf('Reference resolution {w}×{h}. Sizes are in points, so Constant Pixel and Constant Physical behave the same here.', { w: ref.w, h: ref.h })}</p></div>
      <div class="pane"><h4>${t('Anchors')}</h4>${Object.entries(P().design).map(([id, e]) => `<div class="row"><label>${t(e.name)}</label><select data-anchor="${id}">${Object.keys(ANCH).map(k => `<option value="${k}" ${u.anchors[id] === k ? 'selected' : ''}>${t(ANCH_NAMES[k])}</option>`).join('')}</select></div>`).join('')}</div>
      ${matrixPane()}</div></div>`;
  },

  profiles: () => {
    const d = dev(), sel = selectProfile(d);
    const why = sel.profile ? tf('Matched “{p}”: {c}.', { p: pname(sel.profile), c: describeCondition(sel.profile) }) +
      (sel.candidates.length > 1 ? ' ' + tf('Also matched: {list} — less specific.', { list: sel.candidates.slice(1).map(pname).join(', ') }) : '')
      : t('No profile matches this screen, so the Default layout is used.');
    return `<div class="ws"><div>${devicesPane()}<div class="pane"><h4>${t('What you see')}</h4><p style="margin:0">${t('Nothing is recorded yet, so every profile still shows the Default layout. Profiles only decide which layout applies to which screen.')}</p></div></div>
    <div>${stage()}<div class="pane"><h4>${t('Why this layout?')}</h4><p style="margin:0">${why}</p><p class="why">${t('When several profiles match, the most specific wins: exact resolution, exact aspect, resolution range, aspect range — then the narrower range, then a specific orientation over Any.')}</p></div>
    ${nav('try', 'record', true, 'Start recording')}</div>
    <div><div class="pane"><h4>${t('Profiles (shared by the whole project)')}</h4>${S.profiles.map(profileEditor).join('')}
      <div class="row"><button id="addProfile">+ ${t('Add profile')}</button><button id="resetProfiles">${t('Reset to defaults')}</button></div></div></div></div>`;
  },

  record: () => {
    const d = dev(), { R, pid } = layoutFor(d), el = S.els.find(e => e.id === S.sel), g = P().guide;
    while (S.guideStep < g.length && g[S.guideStep].ok()) S.guideStep++;
    const msgs = validate(d, R, pid), kind = { E: t('Error'), W: t('Warning'), I: t('Info') };
    return `<div class="ws"><div>${devicesPane()}<div class="pane guide"><h4>${t('Guide')}</h4><ol style="padding-inline-start:18px;margin:0">${g.map((s, i) => `<li class="${i < S.guideStep ? 'ok' : i === S.guideStep ? 'cur' : ''}">${i < S.guideStep ? '✔ ' : ''}${t(s.t)}</li>`).join('')}</ol></div></div>
    <div><div class="recbar"><label>${t('Record into')}</label><select id="target" class="${hl('target')}" ${S.rec.on ? 'disabled' : ''}><option value="default">${t('Default layout')}</option>${S.profiles.map(p => `<option value="${p.id}" ${S.rec.target === p.id ? 'selected' : ''}>${pname(p)}</option>`).join('')}</select>
      ${S.rec.on ? `<button id="stop" class="${hl('stop')}"><span class="dot recon"></span>${t('Stop')}</button>` : `<button id="record" class="pri ${hl('record')}"><span class="dot"></span>${t('Record')}</button>`}
      <button id="undo" ${S.rec.on && S.rec.undo.length ? '' : 'disabled'}>↶ ${t('Undo')}</button><button id="redo" ${S.rec.on && S.rec.redo.length ? '' : 'disabled'}>↷ ${t('Redo')}</button>
      <span class="why">${S.rec.on ? t('Drag to move · blue corner to resize · Ctrl+Z / Ctrl+Y') : t('Not recording: the stage shows the profile each device picks.')}</span></div>
      ${stage({ edit: true })}
      <div class="pane"><h4>${t('Log')}</h4><div class="log">${S.log.map(l => `<div>${l}</div>`).join('') || t('Nothing recorded yet.')}</div></div>
      ${nav('profiles', 'test', allDevicesPass() && !S.rec.on)}</div>
    <div>${inspector(el, pid)}<div class="pane"><h4>${t('Validation')} (${t(d.name)})</h4>${msgs.length ? msgs.map(([k, m]) => `<div class="msg ${k}"><b>${kind[k]}</b>${m}</div>`).join('') : `<div class="y">${t('No issues.')}</div>`}</div>${matrixPane()}</div></div>`;
  },

  test: () => {
    const ok = allDevicesPass();
    if (ok) S.solved.add(S.problem);
    return `<div class="ws"><div>${devicesPane()}</div><div>${stage()}<div class="note center big">${ok ? t('Solved! Every device gets the right layout automatically — no runtime code.') : t('Not solved yet: some devices still fail. Go back and record more.')}</div>
    ${nav('record', ok ? 'done' : null)}</div><div>${matrixPane()}<div class="pane"><h4>${t('What happened')}</h4><p style="margin:0">${t('Each device picks its profile from its screen condition. A profile only stores what differs from the Default; everything else falls back to it. Sizes recorded as % stay %, fixed sizes stay fixed — so new screens keep working.')}</p></div></div></div>`;
  },

  done: () => {
    const other = Object.keys(PROBLEMS).find(id => !S.solved.has(id));
    if (!other && !S.fb.sent && !S.fb.autoShown) { S.fb.autoShown = true; setTimeout(openSurvey, 500); }
    return `<div class="hero" style="max-width:980px"><h2>${t('Problem solved')} 🎉</h2>
    <div class="info">
      <div class="card"><h3>UGUI + UI Toolkit</h3><p>${t('The package is planned for both UGUI and UI Toolkit. The layout rules are the same; only the part that writes to the scene differs (anchors and offsets in UGUI, left/top/width/height in UI Toolkit).')}</p></div>
      <div class="card"><h3>${t('What it controls')}</h3><p>${t('Position, size, pivot and sibling order — per profile. It never reparents, adds, removes, enables or disables elements; changing the hierarchy while recording is reverted.')}</p></div>
      <div class="card"><h3>${t('Several canvases')}</h3><p>${t('Each canvas has its own configuration; profiles are shared by the whole project.')}</p></div>
      <div class="card"><h3>${t('Prefabs')}</h3><p>${t('Popups and other prefabs spawned at runtime get the right layout for the current screen as soon as they appear.')}</p></div>
    </div>
    <div class="row" style="justify-content:center">${S.fb.sent ? `<span class="y">✔ ${t('Thanks for your feedback!')}</span><button data-survey="1">${t('Edit your feedback')}</button>` : `<button class="pri" data-survey="1">${t('Give feedback')}</button>`}
    ${other ? `<button data-problem="${other}">${tf('Solve problem {id}: {title}', { id: other, title: t(PROBLEMS[other].title) })}</button>` : ''}<button data-go="choose">${t('All problems')}</button></div></div>`;
  }
};

function profileEditor(p) {
  const act = pidFor(dev()) === p.id;
  const f = k => `<input type="text" inputmode="decimal" data-pf="${p.id}" data-k="${k}" value="${p[k] ?? ''}">`;
  const params = { exactRes: `${f('w')}×${f('h')}`, exactAspect: f('aspect'), resRange: `W ${f('minW')}–${f('maxW')} H ${f('minH')}–${f('maxH')}`, aspectRange: `${f('min')}–${f('max')}` }[p.type];
  return `<div class="prof ${act ? 'act' : ''}"><div class="row"><input data-pf="${p.id}" data-k="name" value="${esc(t(p.name))}" style="flex:1"><label style="min-width:0"><input type="checkbox" data-pf="${p.id}" data-k="on" ${p.on ? 'checked' : ''}> ${t('on')}</label><button data-del="${p.id}" title="${t('Delete')}">✕</button></div>
    <div class="row"><select data-pf="${p.id}" data-k="type">${[['exactRes', 'Exact resolution'], ['exactAspect', 'Exact aspect'], ['resRange', 'Resolution range'], ['aspectRange', 'Aspect range']].map(([v, n]) => `<option value="${v}" ${p.type === v ? 'selected' : ''}>${t(n)}</option>`).join('')}</select>
    <select data-pf="${p.id}" data-k="ori">${['Any', 'Portrait', 'Landscape'].map(o => `<option value="${o}" ${p.ori === o ? 'selected' : ''}>${t(o)}</option>`).join('')}</select></div><div class="row ltr">${params}</div></div>`;
}

function inspector(el, pid) {
  if (!el) return `<div class="pane"><h4>${t('Inspector')}</h4><p class="why">${t('Click an element on the stage.')}</p></div>`;
  const f = eff(el, pid), dis = S.rec.on ? '' : 'disabled', ov = k => pid && el.ov[pid] && el.ov[pid][k];
  const mark = k => ov(k) ? `<span class="ovr">● ${t('overridden')}</span> <button data-reset="${k}" ${dis}>${t('Reset')}</button>` : '';
  const others = S.els.filter(e => e.id !== el.id);
  const posMode = f.pos.mode === 'abs' ? 'abs' : 'rel:' + f.pos.ref;
  const size = k => `<div class="row"><label>${k === 'w' ? t('Width') : t('Height')}</label><select data-mode="${k}" ${dis}><option value="px" ${f[k].mode === 'px' ? 'selected' : ''}>${t('Fixed (pt)')}</option><option value="pct" ${f[k].mode === 'pct' ? 'selected' : ''}>${t('% of safe area')}</option></select>
    <input type="text" inputmode="decimal" data-val="${k}" value="${f[k].mode === 'px' ? Math.round(f[k].v) : (f[k].v * 100).toFixed(1)}" ${dis}>${f[k].mode === 'px' ? 'pt' : '%'}${mark(k)}</div>`;
  return `<div class="pane"><h4>${t('Inspector')} · ${t(el.name)}</h4><p class="why" style="margin-top:0">${t('Rules for')} <b>${pid ? pname(S.profiles.find(p => p.id === pid)) : t('Default layout')}</b>${S.rec.on ? '' : ' — ' + t('press Record to change')}</p>
    <div class="row"><label>${t('Position')}</label><select data-mode="pos" ${dis}><option value="abs" ${posMode === 'abs' ? 'selected' : ''}>${t('In the safe area')}</option>${others.map(o => `<option value="rel:${o.id}" ${posMode === 'rel:' + o.id ? 'selected' : ''}>${tf('Relative to {a}', { a: t(o.name) })}</option>`).join('')}</select>${mark('pos')}</div>
    <div class="row"><label></label><span class="ltr">X <input type="text" inputmode="decimal" data-val="px" value="${f.pos.mode === 'abs' ? (f.pos.x * 100).toFixed(1) : Math.round(f.pos.x)}" ${dis}> Y <input type="text" inputmode="decimal" data-val="py" value="${f.pos.mode === 'abs' ? (f.pos.y * 100).toFixed(1) : Math.round(f.pos.y)}" ${dis}> ${f.pos.mode === 'abs' ? '%' : 'pt'}</span></div>
    ${size('w')}${size('h')}<p class="why">${t('Pivot is the centre in this prototype. Sibling order is also recorded in the real tool.')}</p></div>`;
}

// ---------------------------------------------------------------------------------------------
function applyLanguage() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('SmartUI — Concept Demo');
}
function render() {
  applyLanguage();
  $('#badge').textContent = t('Concept prototype — for feedback');
  $('#lang').textContent = lang === 'ar' ? 'English' : 'عربي';
  $('#fb').textContent = S.fb.sent ? t('Edit your feedback') : t('Give feedback');
  $('#fb').style.display = S.screen === 'intro' ? 'none' : '';
  const i = SCREENS.indexOf(S.screen);
  $('#steps').innerHTML = SCREENS.map((s, j) => `<i class="${j === i ? 'on' : j < i ? 'done' : ''}">${t(SCREEN_NAMES[s])}</i>`).join('');
  $('#app').innerHTML = VIEWS[S.screen]();
  bind();
}
// Re-renders only some parts (by id), so a control being dragged (like a slider) is not replaced.
function refresh(ids) {
  const tpl = document.createElement('template');
  tpl.innerHTML = VIEWS[S.screen]();
  for (const id of ids) { const now = document.getElementById(id), next = tpl.content.getElementById(id); if (now && next) now.replaceWith(next); }
  bind();
}
function go(screen) {
  if (screen === 'try') { S.visited = new Set([S.device]); }
  if (screen === 'record') { S.guideStep = 0; }
  S.screen = screen; S.sel = null; window.scrollTo(0, 0); render();
}
function startProblem(id) {
  S.problem = id; S.device = 0; S.savedTargets = new Set(); S.log = []; S.guideStep = 0;
  S.unity = { scaler: 'scale', match: 0.5, anchors: { ...PROBLEMS[id].unityAnchors } };
  S.profiles = clone(PROFILES); S.els = buildElements();
  S.rec = { on: false, target: 'default', snapshot: null, undo: [], redo: [] };
  go('problem');
}

function bind() {
  document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
  document.querySelectorAll('[data-problem]').forEach(b => b.onclick = () => startProblem(b.dataset.problem));
  document.querySelectorAll('[data-survey]').forEach(b => b.onclick = openSurvey);
  document.querySelectorAll('[data-dev]').forEach(b => b.onclick = () => { S.device = +b.dataset.dev; if (S.screen === 'try') S.visited.add(S.device); render(); });
  const on = (sel, ev, fn) => { const e = $(sel); if (e) e[ev] = fn; };
  on('#scaler', 'onchange', e => { S.unity.scaler = e.target.value; render(); });
  on('#match', 'oninput', e => { S.unity.match = +e.target.value; $('#matchval').textContent = S.unity.match; refresh(['stage', 'devices', 'matrix']); });
  document.querySelectorAll('[data-anchor]').forEach(s => s.onchange = () => { S.unity.anchors[s.dataset.anchor] = s.value; render(); });
  // Profiles
  document.querySelectorAll('[data-pf]').forEach(inp => inp.onchange = () => {
    const p = S.profiles.find(x => x.id === inp.dataset.pf), k = inp.dataset.k;
    if (k === 'on') p.on = inp.checked;
    else if (k === 'type') { p.type = inp.value; Object.assign(p, { w: dev().w, h: dev().h, aspect: +(dev().w / dev().h).toFixed(2), minW: 800, maxW: 900, minH: 350, maxH: 450, min: 1, max: 2 }); }
    else if (k === 'name' || k === 'ori') p[k] = inp.value;
    else p[k] = +inp.value;
    render();
  });
  document.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
    const id = b.dataset.del, used = S.els.some(e => e.ov[id]);
    if (used && !confirm(t('This profile has recorded overrides. Delete it and its overrides?'))) return;
    S.profiles = S.profiles.filter(p => p.id !== id); S.els.forEach(e => delete e.ov[id]);
    if (S.rec.target === id) S.rec.target = 'default';
    render();
  });
  on('#addProfile', 'onclick', () => { const d = dev(); S.profiles.push({ id: 'p' + Date.now(), name: t('New profile'), type: 'exactRes', w: d.w, h: d.h, ori: 'Any', on: true }); render(); });
  on('#resetProfiles', 'onclick', () => { S.profiles = clone(PROFILES); S.els.forEach(e => Object.keys(e.ov).forEach(k => { if (!S.profiles.some(p => p.id === k)) delete e.ov[k]; })); render(); });
  // Recording
  on('#target', 'onchange', e => { S.rec.target = e.target.value; render(); });
  on('#record', 'onclick', startRecording);
  on('#stop', 'onclick', stopRecording);
  on('#undo', 'onclick', undo); on('#redo', 'onclick', redo);
  const el = S.els.find(e => e.id === S.sel);
  document.querySelectorAll('[data-mode]').forEach(s => s.onchange = () => {
    if (s.dataset.mode === 'pos') { const [m, ref] = s.value.split(':'); changeMode(el, 'pos', m, ref); } else changeMode(el, s.dataset.mode, s.value);
  });
  document.querySelectorAll('[data-val]').forEach(inp => inp.onchange = () => {
    const v = parseFloat(String(inp.value).replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(',', '.'));
    if (!isFinite(v)) { render(); return; }
    pushUndo(); const k = inp.dataset.val, f = eff(el, targetPid());
    if (k === 'px' || k === 'py') { const p = { ...f.pos }, axis = k === 'px' ? 'x' : 'y'; p[axis] = p.mode === 'abs' ? v / 100 : v; setRule(el, 'pos', p); }
    else setRule(el, k, { ...f[k], v: f[k].mode === 'px' ? v : v / 100 });
    render();
  });
  document.querySelectorAll('[data-reset]').forEach(b => b.onclick = () => { pushUndo(); const pid = targetPid(); delete el.ov[pid][b.dataset.reset]; if (!Object.keys(el.ov[pid]).length) delete el.ov[pid]; render(); });
  // Stage: select, drag, resize
  const scr = $('#screen');
  if (scr) scr.onpointerdown = e => {
    const node = e.target.closest('.el'); if (!node) { S.sel = null; render(); return; }
    S.sel = node.dataset.id;
    if (S.screen !== 'record' || !S.rec.on) { render(); return; }
    e.preventDefault();
    const resize = !!e.target.dataset.rz, d = dev(), start = resolveSmart(d, targetPid())[S.sel], x0 = e.clientX, y0 = e.clientY;
    pushUndo();
    const move = ev => {
      const dx = (ev.clientX - x0) / S.sc, dy = (ev.clientY - y0) / S.sc;
      const r = resize ? { x: start.x, y: start.y, w: Math.max(10, start.w + dx), h: Math.max(10, start.h + dy) } : { x: start.x + dx, y: start.y + dy, w: start.w, h: start.h };
      recordRect(S.els.find(x => x.id === S.sel), r); render();
    };
    const up = () => {
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up);
      const elx = S.els.find(x => x.id === S.sel), now = resolveSmart(d, targetPid())[S.sel];
      if (Math.abs(now.x - start.x) > .5 || Math.abs(now.y - start.y) > .5 || Math.abs(now.w - start.w) > .5 || Math.abs(now.h - start.h) > .5) {
        S.log.unshift(tf('{a}: {what} recorded into {target}.', { a: t(elx.name), what: resize ? t('size') : t('position'), target: targetName() })); render();
      } else S.rec.undo.pop();
    };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    render();
  };
}
document.addEventListener('keydown', e => {
  if (S.screen !== 'record' || !S.rec.on || !(e.ctrlKey || e.metaKey)) return;
  const k = e.key.toLowerCase();
  if (k === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
  if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); redo(); }
});
$('#lang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; try { localStorage.setItem('smartui-lang', lang); } catch (e) { } render(); };

// ---------------------------------------------------------------------------------------------
// Feedback survey. Sends one JSON response to the Google Apps Script web app set in config.js.
const CFG = Object.assign({ feedbackUrl: '', priceShown: 50 }, window.SMARTUI_CONFIG || {});
const store = {
  get: (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
};
// One id per browser, kept across visits, so a visitor can edit their answers instead of adding new ones.
const RESPONDENT = (() => {
  let id = store.get('smartui-respondent', null);
  if (!id) { id = Math.random().toString(36).slice(2) + Date.now().toString(36); store.set('smartui-respondent', id); }
  return id;
})();
const ANSWER_KEYS = ['rating', 'suggestions', 'fair', 'why', 'price', 'email', 'consent'];
S.fb = Object.assign({ step: 0, rating: 0, suggestions: '', fair: null, why: '', price: '', email: '', consent: false, website: '', error: '', autoShown: false, done: false },
  store.get('smartui-feedback-answers', {}));
S.fb.sent = !!store.get('smartui-feedback-answers', null);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
$('#fb').onclick = openSurvey;

function openSurvey() { S.fb.step = 0; S.fb.error = ''; S.fb.done = false; renderSurvey(); }
function closeSurvey() { closeModal(); render(); }

function surveyStep() {
  const f = S.fb;
  switch (f.step) {
    case 0: return `<h3>${t('How useful would SmartUI be for your projects?')}</h3>
      <div class="stars">${[1, 2, 3, 4, 5].map(n => `<button data-star="${n}" class="${n <= f.rating ? 'on' : ''}" aria-label="${n}">★</button>`).join('')}</div>
      <p class="why">${t('1 = not useful, 5 = I need this')}</p>`;
    case 1: return `<h3>${t('What would you add or change?')}</h3>
      <textarea id="fbText" maxlength="2000" placeholder="${t('Optional')}">${esc(f.suggestions)}</textarea>`;
    case 2: return `<h3>${t('Planned price')}</h3><div class="price">$${CFG.priceShown}</div>
      <p>${t('Is this price fair for what you saw?')}</p>
      <div class="row"><button data-fair="yes" class="${f.fair === 'yes' ? 'pri' : ''}">${t('Yes, fair')}</button><button data-fair="no" class="${f.fair === 'no' ? 'pri' : ''}">${t('No')}</button></div>
      ${f.fair === 'no' ? `<p class="why">${t('Why not?')}</p><textarea id="fbWhy" maxlength="500">${esc(f.why)}</textarea>
        <p class="why">${t('What price would feel right? (USD)')}</p><input type="text" inputmode="decimal" id="fbPrice" value="${esc(f.price)}" style="width:120px">` : ''}`;
    default: return `<h3>${t('Want to know when it launches?')}</h3>
      <input type="email" id="fbEmail" value="${esc(f.email)}" placeholder="${t('Email (optional)')}" autocomplete="email">
      <label class="chk"><input type="checkbox" id="fbConsent" ${f.consent ? 'checked' : ''}> ${t('Email me once when SmartUI launches. Your email is used for nothing else.')}</label>
      <div class="hp" aria-hidden="true"><input type="text" id="fbHp" tabindex="-1" autocomplete="off"></div>`;
  }
}

function renderSurvey() {
  const f = S.fb, last = 3, back = lang === 'ar' ? '→' : '←', next = lang === 'ar' ? '←' : '→';
  if (f.done) {
    showModal(`<div class="survey"><div class="card center"><h3>${t('Thank you!')}</h3><p>${t('Your feedback shapes what gets built first.')}</p><p class="why">${t('You can change your answers any time with the “Edit your feedback” button.')}</p><button class="pri" id="fbClose">${t('Close')}</button></div></div>`);
    $('#fbClose').onclick = closeSurvey;
    return;
  }
  const canNext = f.step !== 0 || f.rating > 0;
  showModal(`<div class="survey"><div class="card">
    <div class="row" style="justify-content:space-between"><div class="dots">${[0, 1, 2, 3].map(i => `<i class="${i <= f.step ? 'on' : ''}"></i>`).join('')}</div><button id="fbX" aria-label="${t('Close')}">✕</button></div>
    ${surveyStep()}
    ${f.error ? `<div class="err">${f.error}</div>` : ''}
    <div class="nav"><div>${f.step > 0 ? `<button id="fbBack">${back} ${t('Back')}</button>` : ''}</div>
    <div>${f.step < last ? `<button class="pri" id="fbNext" ${canNext ? '' : 'disabled'}>${t('Next')} ${next}</button>` : `<button class="pri" id="fbSend">${f.sent ? t('Update feedback') : t('Send feedback')}</button>`}</div></div>
  </div></div>`);
  const on = (id, ev, fn) => { const e = document.getElementById(id); if (e) e[ev] = fn; };
  document.querySelectorAll('[data-star]').forEach(b => b.onclick = () => { f.rating = +b.dataset.star; f.error = ''; renderSurvey(); });
  document.querySelectorAll('[data-fair]').forEach(b => b.onclick = () => { f.fair = b.dataset.fair; f.error = ''; renderSurvey(); });
  on('fbText', 'oninput', e => f.suggestions = e.target.value);
  on('fbWhy', 'oninput', e => f.why = e.target.value);
  on('fbPrice', 'oninput', e => f.price = e.target.value);
  on('fbEmail', 'oninput', e => f.email = e.target.value.trim());
  on('fbConsent', 'onchange', e => f.consent = e.target.checked);
  on('fbHp', 'oninput', e => f.website = e.target.value);
  on('fbX', 'onclick', closeSurvey);
  on('fbBack', 'onclick', () => { f.step--; f.error = ''; renderSurvey(); });
  on('fbNext', 'onclick', () => {
    if (f.step === 2 && !f.fair) { f.error = t('Please choose Yes or No.'); return renderSurvey(); }
    if (f.step === 2 && f.fair === 'no' && f.price !== '' && !isFinite(toNumber(f.price))) { f.error = t('Please enter a price as a number.'); return renderSurvey(); }
    f.step++; f.error = ''; renderSurvey();
  });
  on('fbSend', 'onclick', sendFeedback);
}

const toNumber = v => parseFloat(String(v).replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(',', '.'));

function sendFeedback() {
  const f = S.fb;
  if (f.email && !EMAIL_RE.test(f.email)) { f.error = t('Please enter a valid email, or leave it empty.'); return renderSurvey(); }
  if (f.email && !f.consent) { f.error = t('Tick the box so we may email you at launch, or leave the email empty.'); return renderSurvey(); }
  if (!CFG.feedbackUrl) { f.error = t('The feedback service is not connected yet.'); return renderSurvey(); }
  const payload = {
    rating: f.rating, suggestions: f.suggestions, priceShown: CFG.priceShown, priceFair: f.fair,
    why: f.fair === 'no' ? f.why : '', suggestedPrice: f.fair === 'no' && f.price !== '' ? toNumber(f.price) : '',
    email: f.email, consent: !!(f.email && f.consent), solved: [...S.solved].sort(), lang, respondent: RESPONDENT, website: f.website
  };
  // The visitor never waits for Google: thank them now and deliver in the background.
  const answers = {}; ANSWER_KEYS.forEach(k => answers[k] = f[k]);
  store.set('smartui-feedback-answers', answers);
  store.set('smartui-feedback-pending', payload);
  f.sent = true; f.done = true; f.error = '';
  renderSurvey(); render();
  deliverPending();
}

// Sends the saved response, if any. Kept until the server accepts it, so a failed send is retried on the next visit.
let delivering = false;
async function deliverPending() {
  const payload = store.get('smartui-feedback-pending', null);
  if (!payload || !CFG.feedbackUrl || delivering) return;
  delivering = true;
  try {
    const res = await fetch(CFG.feedbackUrl, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
    const out = await res.json();
    if (out.ok) { if (JSON.stringify(store.get('smartui-feedback-pending', null)) === JSON.stringify(payload)) store.set('smartui-feedback-pending', null); }
    else if (out.error === 'too_fast') setTimeout(deliverPending, 11000);
    else store.set('smartui-feedback-pending', null); // rejected by the server checks: resending would not help
  } catch (e) {
    // Offline or blocked: keep it for the next visit.
  } finally {
    delivering = false;
    // A newer edit may have been saved while this one was on its way.
    const next = store.get('smartui-feedback-pending', null);
    if (next && JSON.stringify(next) !== JSON.stringify(payload)) setTimeout(deliverPending, 11000);
  }
}
deliverPending();

function showModal(html) { $('#modal').innerHTML = `<div class="modal">${html}</div>`; }
function closeModal() { $('#modal').innerHTML = ''; }
render();
