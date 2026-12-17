// STS-ACID — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-ACID plugin face, v3 — the ACID's own part of the line's plugin layer (ui/src/sts-pro.js). The ACID's device code
// (ui/src/device.js: ui/src/device.js) is older than the family's shared sequencer, so this file first gives the
// shared layer the names it reads (seqCur, seqFlash, rec, the pattern library as the pattern bar …) on top of the ACID's
// own (cur, flash, PATTERNS, choosePattern …); nothing of the sound, the presets or the patterns changes. Then: its
// colours (acid green on the screen), its Quick Controls, the engine's own numbers — the main
// envelope and the accent's capacitor note by note, so the screen can draw the cutoff along the whole pattern — the
// diode ladder's response, the overlays that follow the touch and its hooks. The pages are ui/src/acid-v3.js.
var V3P = { name: 'ACID', screen: '#c4f55a', deep: '#6f9a22', light: '#eaffbf', dim: '#88aa4c', led: '#b2ee3c', dimAcid: '#7fa83a', light2: '#eaffbf' };
var V3PAGES = [['SOUND', 0], ['SEQ', 4]], PAGES = V3PAGES;
var V3SEQ = { slide: 'slide', mode: 'seqon', modeLabels: ['OFF', 'ON'], rec: false, arp: false, saved: false, genSlide: 'slides' };

// ---- the family's names on the ACID's device ----------------------------------------------------------------------------
var PRODUCT = 'STS-ACID', seqCur = -1, seqFlash = flash, rec = { on: false, pos: 0 }, arpPos = 0, userPatterns = [], curPattern = -1, patBrowse = null, patLoaded = false, PAT_PER_PAGE = 12, namingPattern = false;
function recNote() { } function recToggle() { } function loadUserPatterns() { }
function arpOrder() { return [48]; }
function shiftPattern(d) { shift(d); }
function patternClick() { return false; }
function stepPitch(s) { return 48 + (s.note | 0) + 12 * ((s.oct | 0) - 1) - 12 * Math.round(vals.octave); }   // the OCTAVE switch transposes the pattern
function doGenerate() { generateNow(); if (vals.seqon < 0.5) setVal('seqon', 1); var st = GEN_STYLES[gen.style]; patName = st.charAt(0) + st.slice(1).toLowerCase(); showOverlay('Pattern generated', 'Ctrl+Z undoes'); }
function doMutate() {
  var before = snap(), p = before;
  for (var k = 0; k < MUT_PASSES[mutLvl]; k++) p = PatternGen.mutate(p, genOptions(true));
  loadPattern(p); if (patName.indexOf('~') < 0) patName = patName + ' ~';
  showOverlay('Mutated · ' + MUT_LVLS[mutLvl].toLowerCase(), changedSteps(before, p) + ' steps changed');
}
ROW_NAMES.slide = 'Slide';
function productTick() {   // the device's step and flashes, as the shared layer reads them; something sounds while the VCA is open
  seqCur = cur; eng.active = eng.amp > 0.0005 ? 1 : 0;
}
/** the sequencer runs on its own clock, or with the host while the host plays (the engine reports step −1 when it stops) */
function seqRunning() { return Math.round(vals.sync) !== 1 || cur >= 0; }
function v3PatCount() { return (patIdx + 1) + '/' + PATTERNS.length + ' · ' + String(PATTERNS[patIdx].g || '').toUpperCase(); }

// ---- Quick Controls ------------------------------------------------------------------------------------------------------
var QC_DEFAULT = ['cutoff', 'resonance', 'envmod', 'decay', 'accent'], QC = QC_DEFAULT.slice();
var QC_CHOICES = ['tune', 'cutoff', 'resonance', 'envmod', 'decay', 'accent', 'sub', 'drive', 'tone', 'volume', 'swing', 'gatelen'];
var QC_NAMES = { tune: 'Tune', cutoff: 'Cutoff', resonance: 'Resonance', envmod: 'Env mod', decay: 'Decay', accent: 'Accent', sub: 'Sub', drive: 'Drive', tone: 'Tone', volume: 'Volume', swing: 'Swing', gatelen: 'Gate length' };
var QC_GROUPS = [['Filter', ['cutoff', 'resonance', 'envmod', 'decay', 'accent']], ['Voice', ['tune', 'sub']], ['Output', ['drive', 'tone', 'volume']], ['Groove', ['swing', 'gatelen']]];
var V3QCLAB = { tune: 'TUNE', cutoff: 'CUTOFF', resonance: 'RESONANCE', envmod: 'ENV MOD', decay: 'DECAY', accent: 'ACCENT', sub: 'SUB', drive: 'DRIVE', tone: 'TONE', volume: 'VOLUME', swing: 'SWING', gatelen: 'GATE' };
function infoOf(k) { return INFO[k] || ''; }
/** what the engine plays now (the cyan arc): the cutoff the envelope and the accent give this moment */
function modNow(k) {
  if (k !== 'cutoff' || !(eng.amp > 0.002)) return null;
  var ext = vals.extend > 0.5, f = eng.fc / (270 * (ext ? 0.5 : 1)) - 1;
  return Math.max(0, Math.min(100, f / (ext ? 15 : 7) * 100));
}

// ---- the engine's numbers, for drawing only ---------------------------------------------------------
/** the cutoff with no envelope */
function acBase() { var ext = vals.extend > 0.5; return 270 * (ext ? 0.5 : 1) * (1 + (ext ? 15 : 7) * shown.cutoff / 100); }
/** the pattern played through the engine's control laws: per step a note retriggers the main envelope (τ 0.2 s accented,
 *  else 0.2 + 1.8·DECAY²) unless it slides on; the accent's capacitor charges toward ENV × ACCENT (τ 0.1 s) and drains
 *  (τ 0.25 + 0.8·RESONANCE); fc = base × 2^(ENV × ENV MOD × 4 + cap × 2.2). Two passes (the second starts where the
 *  first ended, as the loop does). Returns [{ t (steps), fc, gate, acc }] at n points a step. */
var ACSIM = { key: '', pts: null };
function acSim(n) {
  var len = activeLen(), bpm = Math.round(vals.sync) === 1 && window.STS_HOST_TEMPO > 0 ? window.STS_HOST_TEMPO : vals.bpm, stepS = 60 / Math.max(20, bpm) / 4;
  var key = [len, Math.round(bpm), shown.cutoff, shown.resonance, shown.envmod, shown.decay, shown.accent, vals.extend, vals.gatelen, vals.swing, JSON.stringify(snap())].join('|');
  if (key === ACSIM.key) return ACSIM.pts;
  var base = acBase(), em = shown.envmod / 100, dec = shown.decay / 100, acc = shown.accent / 100, res = shown.resonance / 100, gl = vals.gatelen / 100;
  var meg = 0, tau = 0.5, cap = 0, an = 0, gate = 0, pts = [], dt = stepS / n, kc = 1 - Math.exp(-dt / 0.1), kd = 1 - Math.exp(-dt / (0.25 + 0.8 * res));
  for (var pass = 0; pass < 2; pass++) for (var i = 0; i < len; i++) {
    var s = steps[i], prev = steps[(i - 1 + len) % len], on = s.gate > 0.5, slideOn = on && prev.gate > 0.5 && prev.slide > 0.5 && gate > 0.5;
    if (on && !slideOn) { meg = 1; an = s.acc > 0.5 ? 1 : 0; tau = an ? 0.2 : 0.2 + 1.8 * dec * dec; }
    if (on) gate = 1;
    for (var k = 0; k < n; k++) {
      var f = k / n;
      if (on && s.slide < 0.5 && f >= gl) gate = 0; if (!on) gate = 0;
      meg *= Math.exp(-dt / tau);
      var tgt = meg * (an ? acc : 0); if (tgt > cap) cap += (tgt - cap) * kc; else cap -= cap * kd;
      if (pass === 1) pts.push({ t: i + f, fc: Math.min(20000, base * Math.pow(2, meg * em * 4 + cap * 2.2)), gate: gate, acc: an, note: on });
    }
  }
  ACSIM.key = key; ACSIM.pts = pts; return pts;
}
/** one note's cutoff over 0.8 s, plain or accented (the touch overlay for ENV MOD, DECAY, ACCENT) */
function acNote(accd, T, n) {
  var base = acBase(), em = shown.envmod / 100, dec = shown.decay / 100, acc = shown.accent / 100, res = shown.resonance / 100, tau = accd ? 0.2 : 0.2 + 1.8 * dec * dec;
  var meg = 1, cap = 0, dt = T / n, kc = 1 - Math.exp(-dt / 0.1), kd = 1 - Math.exp(-dt / (0.25 + 0.8 * res)), out = [];
  for (var k = 0; k <= n; k++) { out.push(Math.min(20000, base * Math.pow(2, meg * em * 4 + cap * 2.2))); meg *= Math.exp(-dt / tau); var tg = accd ? meg * acc : 0; if (tg > cap) cap += (tg - cap) * kc; else cap -= cap * kd; }
  return out;
}
function acDb(f, fc) { return ladderDb(f, fc, shown.resonance / 100, eng.fs || 44100); }

// ---- the overlays that follow the touch -----------------------------------------------------------------------------------
function v3ProductTouchKind(k) { if (k === 'cutoff' || k === 'resonance') return 'filter'; if (k === 'envmod' || k === 'decay' || k === 'accent') return 'squelch'; return 'readout'; }
function v3ProductTouch(tc, H) {
  var k = tc.key, kind = tc.kind, i;
  if (kind === 'filter') {
    v3ftouch(H, acDb, acBase(), acBase() * Math.pow(2, shown.envmod / 100 * 4), eng.amp > 0.002 ? eng.fc : null, vals.extend > 0.5 ? 'EXTEND' : 'FILTER',
      [['cutoff', 'CUT', fmt('cutoff', vals.cutoff)], ['resonance', 'RES', fmt('resonance', vals.resonance)], ['envmod', 'ENV', fmt('envmod', vals.envmod)]]);
    return true;
  }
  if (kind === 'squelch') {   // one note's cutoff over 0.8 s: plain (amber) and accented (cream)
    var x = H.x0 + 90, w = H.w0 - 180, y = H.y0 + 64, h = 112, T = 0.8, N = 120, Y = function (f) { return y + h - h * Math.log(Math.max(30, Math.min(20000, f)) / 30) / Math.log(20000 / 30); };
    [100, 1000, 10000].forEach(function (f) { hline(x, x + w, Y(f), V3C.amber, 0.1); text(f >= 1000 ? f / 1000 + 'k' : '' + f, x - 8, Y(f) + 4, F3NM, 11, V3C.amberText, 1, 1, 0); });
    [0, 0.2, 0.4, 0.6, 0.8].forEach(function (t) { text(Math.round(t * 1000) + ' ms', x + w * t / T, y + h + 16, F3NM, 11, V3C.amberText, 1, 0.5, 0); });
    [[false, V3C.amber, 'NOTE'], [true, V3C.cream, 'ACCENT']].forEach(function (q) {
      var fs = acNote(q[0], T, N), pts = [], top = 0; for (i = 0; i <= N; i++) { pts.push([x + w * i / N, Y(fs[i])]); if (pts[i][1] < pts[top][1]) top = i; }
      v3path(pts); glowOn(q[1], 5, 0.8); rgba(q[1], 1); g.set_line_width(q[0] ? 2 : 2.6); g.set_line_join('round'); g.stroke(); glowOff();
      var li = q[0] ? top : Math.round(N * 0.55); text(q[2], pts[li][0] + (q[0] ? 8 : 0), pts[li][1] + (q[0] ? -10 : 18), F3B, 11, q[1], 0.9, 0, 1.2);   // ACCENT at its peak, NOTE under its line
    });
    hline(x, x + w, Y(acBase()), V3C.amber, 0.45); text('CUTOFF', x + w + 8, Y(acBase()) + 4, F3B, 11, V3C.amber, 0.6, 0, 1.2);
    H.head('ENVELOPE'); H.legend([['envmod', 'ENV', fmt('envmod', vals.envmod)], ['decay', 'DECAY', fmt('decay', vals.decay)], ['accent', 'ACCENT', fmt('accent', vals.accent)]]);
    return true;
  }
  return false;
}

// ---- the ACID's hooks into the line's plugin layer -------------------------------------------------------------------------
function productPage() { if (page === 4) v3Page(v3SeqScreen, v3SeqDeck); else v3Page(acSoundScreen, acSoundDeck); }
var acPat = null;   // the pattern library panel: { g: group, page }
function productPanelOpen() { return !!acPat; }
function productClosePanels() { acPat = null; }
function productClick(r, x, y, cmd, sh) {
  if (r.kind === 'fscr') return v3fscrClick(x, y, r, 'cutoff', 'resonance');
  if (r.id === 'pt:prev' || r.id === 'pt:next') { gestureStart(); choosePattern(r.id === 'pt:prev' ? -1 : 1); gestureEnd(); dirty = true; return true; }
  if (r.id === 'pt:name') { var pg = patternGroupOf(patIdx); acPat = { g: pg[0], page: Math.floor(pg[1] / 24) }; dirty = true; return true; }
  return false;
}
function productDrag(x, y, but, cmd, sh) { if (drag.id === 'fscr') return v3fscrDrag(x, y, but, sh); return false; }
/** the pattern library: its groups as tabs, the patterns of one, a click loads it */
function productPanels() {
  if (!acPat) return;
  var w = 760, h = 420, x = (PW - w) / 2, y = 150, grp = PAT_GROUPS[acPat.g], per = 24;
  shade(); panelBg(x, y, w, h); R.push({ id: 'ap:bg', kind: 'block', x: x, y: y, w: w, h: h });
  text('Pattern library', x + 24, y + 34, F_T, 18, T.t1, 1, 0, 0.2); closeX('ap:close', x + w - 46, y + 14);
  var tx = x + 24; PAT_GROUPS.forEach(function (gq, gi) {
    font(F_LS, 13); var tw = g.text_measure(gq.name)[0] + 28, id = 'ap:g:' + gi, on = gi === acPat.g;
    R.push({ id: id, kind: 'apg', i: gi, x: tx, y: y + 54, w: tw, h: 28 });
    fillBox(tx, y + 54, tw, 28, 4, on ? T.acid : (hover === id ? lighten(T.raised, 0.1) : T.raised), on ? 0.18 : 1);
    text(gq.name, tx + 14, y + 73, F_LS, 13, on ? T.acid : T.t1, 1, 0, TR_LAB); tx += tw + 6;
  });
  var pages = Math.max(1, Math.ceil(grp.presets.length / per)); acPat.page = Math.min(acPat.page, pages - 1);
  for (var k = 0; k < per; k++) {
    var e = grp.presets[acPat.page * per + k]; if (!e) break;
    var ix = x + 24 + (k % 3) * 238, iy = y + 98 + Math.floor(k / 3) * 34, id2 = 'ap:p:' + e.i, cur0 = e.i === patIdx;
    R.push({ id: id2, kind: 'app', i: e.i, x: ix, y: iy, w: 230, h: 30 });
    if (cur0 || hover === id2) fillBox(ix, iy, 230, 30, 4, cur0 ? T.acid : WHITE, cur0 ? 0.16 : 0.06);
    text(fit(e.n, 210, F_LS, 14, TR_LAB), ix + 10, iy + 20, F_LS, 14, cur0 ? T.acid : T.t1, 1, 0, TR_LAB);
  }
  if (pages > 1) { [['ap:pgprev', -1, x + w - 110], ['ap:pgnext', 1, x + w - 56]].forEach(function (q) { R.push({ id: q[0], kind: 'appg', d: q[1], x: q[2], y: y + h - 44, w: 40, h: 30 }); fillBox(q[2], y + h - 44, 40, 30, 4, hover === q[0] ? lighten(T.raised, 0.1) : T.raised); rgba(T.t1, 1); chev(q[2] + 20, y + h - 29, q[1]); }); text((acPat.page + 1) + '/' + pages, x + w - 128, y + h - 24, F_M, 13, T.t2, 1, 1, 0); }
}
function productPanelClick(r, x, y) {
  if (!acPat) return false;
  if (!r || r.kind === 'shade' || r.id === 'ap:close') { acPat = null; dirty = true; return true; }
  if (r.kind === 'apg') { acPat.g = r.i; acPat.page = 0; dirty = true; return true; }
  if (r.kind === 'appg') { acPat.page = Math.max(0, acPat.page + r.d); dirty = true; return true; }
  if (r.kind === 'app') { gestureStart(); applyPattern(r.i); gestureEnd(); dirty = true; return true; }
  return true;
}
function productTip(id) {
  if (id.indexOf('bt:') === 0) return [{ 0: 'SOUND', 4: 'SEQ' }[+id.slice(3)], { 0: 'The voice, the filter and the output; the cutoff along the pattern on the screen', 4: 'The 16 steps, the library and the generator' }[+id.slice(3)]];
  if (id === 'fscr') return ['Filter', 'Drag sideways for CUTOFF, up or down for RESONANCE (Shift: finer)'];
  if (id === 'pt:name') return ['Pattern library', 'Click to choose a pattern; ‹ › walk the library'];
  return undefined;
}
