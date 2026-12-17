// STS-ACID — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// STS-ACID plugin face, v3 — the pages on the line's kit (ui/src/sts-v3-kit.js, sts-v3-synth.js):
//   SOUND — the cutoff along the whole pattern, as the engine's main envelope and accent capacitor make it note by note
//           (accents peak and pile up, slides hold the envelope, rests let it fall); the step playing lit cyan with the
//           cutoff the engine reports now; beside it the diode ladder's response, which you drag. On the deck the voice,
//           the filter, what the engine is doing (the output, the envelope, the accent, the VCA) and the output stage
//   SEQ   — the line's shared page (ui/src/sts-v3-seq.js) on the ACID's own sequencer: OFF / ON, the pattern library
// The region ids and kinds are the device's (k: knobs, sw: switches, seg rows). Names start ac / v3.

// ---- SOUND: the cutoff along the pattern, the filter ------------------------------------------------------------------------------
function acSoundScreen() {
  var x = V3X, y = V3Y, w = V3W, len = activeLen(), live = eng.amp > 0.002, on = vals.seqon > 0.5, i;
  v3ScreenHead(vals.wave > 0.5 ? 'SQUARE' : 'SAW', 'OCTAVE ' + spec.octave.e[Math.round(vals.octave)] + ' · TUNE ' + fmt('tune', vals.tune).toUpperCase() + (vals.extend > 0.5 ? ' · EXTEND' : '') + ' · ' + fit(patName.toUpperCase(), 220, F3S, 11, 1.2));
  if (V3A.headA > 0.01) {
    g.save(); if (g.set_alpha) g.set_alpha(V3A.headA);
    text('CUTOFF', x + w - 22, y + 30, F3B, 11, V3C.amber, 0.6, 1, 1.4);
    v3big(hz(acBase()).toUpperCase(), x + w - 22, y + 66, 32, V3C.amber, 1);
    text('RES ' + fmt('resonance', vals.resonance) + ' · ENV ' + fmt('envmod', vals.envmod), x + w - 22, y + 88, F3NM, 13, V3C.amber, 0.75, 1, 0);
    if (live) { text('NOW', x + w - 22, y + 118, F3B, 11, V3C.cyan, 0.7, 1, 1.4); glowOn(V3C.cyan, 2.8, 0.8); text(noteName(eng.pitch) + ' · ' + hz(eng.fc).toUpperCase(), x + w - 22, y + 136, F3NM, 14, eng.acc > 0.5 ? V3C.cream : V3C.cyan, 1, 1, 0); glowOff(); dirty = true; }
    g.restore();
  }
  g.save(); if (g.set_alpha) g.set_alpha(1 - 0.92 * V3A.dim);
  // the cutoff along the pattern (log frequency up), the steps' gates and notes along the foot
  var gx = x + 34, gw = 600, gy = y + 58, gh = 128, n = 24, P = acSim(n), Y = function (f) { return gy + gh - gh * Math.log(Math.max(30, Math.min(20000, f)) / 30) / Math.log(20000 / 30); }, X = function (t) { return gx + gw * t / len; };
  [100, 1000, 10000].forEach(function (f) { hline(gx, gx + gw, Y(f), V3C.amber, 0.08); text(f >= 1000 ? f / 1000 + 'k' : '' + f, gx - 6, Y(f) + 4, F3NM, 11, V3C.amberText, 1, 1, 0); });
  for (i = 1; i < len; i++) vline(X(i), gy, gy + gh, V3C.amber, i % 4 ? 0.04 : 0.12);
  var pts = P.map(function (q) { return [X(q.t), Y(q.fc)]; });
  v3path(pts); g.line_to(gx + gw, gy + gh); g.line_to(gx, gy + gh); g.close_path(); vgrad(gy, gy + gh, [[0, V3C.amber, 0.28], [1, V3C.amber, 0.02]]); g.fill();
  v3path(pts); glowOn(V3C.amber, 6, 0.8); rgba(V3C.amber, 1); g.set_line_width(2.2); g.set_line_join('round'); g.stroke(); glowOff();
  hline(gx, gx + gw, Y(acBase()), V3C.amber, 0.35);   // the cutoff set: where the line falls back to
  for (i = 0; i < len; i++) {   // accents: their peaks lit cream; the gates and notes under the line
    var s = steps[i], sx = X(i), sw = gw / len, gate = s.gate > 0.5;
    if (gate && s.acc > 0.5) { var seg = pts.slice(i * n, i * n + n); if (seg.length) { v3path(seg); glowOn(V3C.cream, 4, 0.8); rgba(V3C.cream, 1); g.set_line_width(2.6); g.stroke(); glowOff(); } }
    if (gate) fillBox(sx + 2, gy + gh + 10, (s.slide > 0.5 ? sw : sw * vals.gatelen / 100) - (s.slide > 0.5 ? 0 : 3), 4, 1, s.slide > 0.5 ? V3C.cyan : V3C.amber, 0.8);
    text(gate ? noteName(stepPitch(s)) : '·', sx + sw / 2, gy + gh + 30, F3NM, 11, s.acc > 0.5 && gate ? V3C.cream : V3C.amber, gate ? 0.8 : 0.3, 0.5, 0);
  }
  if (on && seqCur >= 0 && seqCur < len && live) {   // the step playing, and the cutoff the engine reports now
    var cx = X(seqCur), cw = gw / len; fillBox(cx, gy, cw, gh, 2, V3C.cyan, 0.1);
    v3circle(cx + cw / 2, Y(eng.fc), 4.5); glowOn(V3C.cyan, 5, 0.9); rgba(V3C.cyan, 1); g.fill(); glowOff(); dirty = true;
  }
  if (!on) text('SEQUENCER OFF · THE KEYS PLAY', gx + gw / 2, gy + 14, F3B, 11, V3C.amberText, 0.9, 0.5, 1.2);
  v3fgraph(x + 668, y + 66, 206, 112, acDb, acBase(), acBase() * Math.pow(2, shown.envmod / 100 * 4), live ? eng.fc : null, { drag: true });
  g.restore();
}
function acSoundDeck() {
  var T0 = V3TOP;
  // VOICE: the wave, the octave, tune, sub
  v3title(24, 330, T0 + 12, 'VOICE');
  v3seg('sw:wave', 'wave', 24, T0 + 34, 306, 30, ['SAW', 'SQUARE'], 4);
  v3seg('sw:octave', 'octave', 24, T0 + 72, 306, 28, ['0', '−1', '−2'], 4, { noLed: true });
  v3knob('tune', 100, T0 + 152, 24, 'TUNE', T0 + 196); v3knob('sub', 254, T0 + 152, 24, 'SUB', T0 + 196);

  // FILTER: the diode ladder, its envelope, the accent, EXTEND (a lower, wider range)
  v3title(370, 960, T0 + 12, 'FILTER');
  v3tog('extend', 972, T0 - 2, 104, 28, 'EXTEND');
  [['cutoff', 'CUTOFF', 34], ['resonance', 'RESONANCE', 30], ['envmod', 'ENV MOD', 27], ['decay', 'DECAY', 27], ['accent', 'ACCENT', 27]].forEach(function (q, j) { v3knob(q[0], 370 + 706 / 5 * (j + 0.5), T0 + 112, q[2], q[1], T0 + 170); });
  // what the engine is doing: the output, then the envelope, the accent's charge and the VCA, live
  var EY = V3EY;
  v3title(24, 560, EY + 6, 'OUTPUT', 'NOW');
  var sx = 24, sw = 536, sy = EY + 20, sh = 130, my = sy + sh / 2; v3lcd(sx, sy, sw, sh); hline(sx + 8, sx + sw - 8, my, V3C.amber, 0.15);
  if (scope.length && eng.amp > 0.0005) {
    var period = (eng.fs || 44100) / (440 * Math.pow(2, (eng.pitch - 69) / 12)), n = Math.min(scope.length - 2, Math.max(64, Math.round(period * 3))), st = scope.length - n - 1, pk = 0.05, j, pts = [];
    while (st > 1 && !(scope[st - 1] < 0 && scope[st] >= 0)) st--;
    for (j = 0; j < n; j++) pk = Math.max(pk, Math.abs(scope[st + j]));
    for (j = 0; j < n; j++) pts.push([sx + 10 + (sw - 20) * j / (n - 1), my - (scope[st + j] / pk) * (sh * 0.4)]);
    v3path(pts); glowOn(V3C.cyan, 4, 0.8); rgba(V3C.cyan, 1); g.set_line_width(1.6); g.set_line_join('round'); g.stroke(); glowOff(); dirty = true;
  } else text('SILENT', sx + sw / 2, my + 5, F3B, 12, V3C.amber, 0.4, 0.5, 1.4);

  v3title(600, 780, EY + 6, 'ENGINE');
  [['ENV', eng.meg], ['ACCENT', eng.acap], ['VCA', eng.amp]].forEach(function (q, j) {
    var bx = 612 + j * 58, by = EY + 24, bh = 108, lv = eng.amp > 0.0005 || j < 2 ? clamp01(q[1] || 0) : 0;
    v3lcd(bx, by, 22, bh); if (lv > 0.003) { glowOn(j === 1 ? V3C.cream : V3C.cyan, 4, 0.8); fillBox(bx + 5, by + bh - 4 - (bh - 8) * lv, 12, (bh - 8) * lv, 1, j === 1 ? V3C.cream : V3C.cyan, 1); glowOff(); dirty = true; }
    text(q[0], bx + 11, EY + 148, F3S, 11, V3C.label, 1, 0.5, 0.9);
  });

  v3title(820, 1076, EY + 6, 'DRIVE · TONE');
  [['drive', 'DRIVE'], ['tone', 'TONE'], ['volume', 'VOLUME']].forEach(function (q, j) { v3knob(q[0], 820 + 256 / 3 * (j + 0.5), EY + 96, 22, q[1], EY + 144); });
}
/** SEQ, left of the generator: the library's group and the OCTAVE the pattern plays in */
function v3SeqLeft(px, pw, B1, R1, R2, R3) {
  v3title(px, px + pw, B1 + 10, 'LIBRARY');
  var pg = patternGroupOf(patIdx);
  text('GROUP', px, R1 + 18.5, F3B, 11, V3C.dim, 1, 0, 1.2); v3lcd(px + 66, R1, pw - 66, 28); glowOn(V3C.amber, 2.8, 0.85); text(fit(String(PAT_GROUPS[pg[0]].name).toUpperCase(), pw - 86, F3B, 12, 0.8), px + 66 + (pw - 66) / 2, R1 + 18.5, F3B, 12, V3C.amber, 1, 0.5, 0.8); glowOff();
  R.push({ id: 'pt:name', kind: 'button', x: px + 66, y: R1, w: pw - 66, h: 28 });
  text('OCTAVE', px, R2 + 18.5, F3B, 11, V3C.dim, 1, 0, 1.2); v3seg('sw:octave', 'octave', px + 66, R2, pw - 66, 28, ['0', '−1', '−2'], 4, { noLed: true });
}
