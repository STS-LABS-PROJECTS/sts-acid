// STS-ACID — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The voice engine, ported by hand from the instrument's GenExpr (gen~) patch, written first for its Max for Live
// version. The variable names follow the GenExpr source.
#include "AcidEngine.h"
#include <cmath>
#include <cstring>
#include <algorithm>

namespace {
constexpr double kTwoPi = 6.28318530717958647692;
inline double sat(double x) { return x > 3 ? 1 : (x < -3 ? -1 : (x * (27 + x * x)) / (27 + 9 * x * x)); }
inline double blep(double t, double dt)
{
  double r = 0;
  if (t < dt) { double u = t / dt; r = u + u - u * u - 1; }
  else if (t > 1 - dt) { double u = (t - 1) / dt; r = u * u + u + u + 1; }
  return r;
}
inline double clampd(double x, double a, double b) { return x < a ? a : (x > b ? b : x); }
}

bool AcidSettings::set(const char* g, double v)
{
  struct F { const char* n; double AcidSettings::*f; };
  static const F fields[] = { {"waveform", &AcidSettings::waveform}, {"sublevel", &AcidSettings::sublevel}, {"tune", &AcidSettings::tune},
    {"cutoff", &AcidSettings::cutoff}, {"resonance", &AcidSettings::resonance}, {"envmod", &AcidSettings::envmod}, {"decay", &AcidSettings::decay},
    {"accent", &AcidSettings::accent}, {"extend", &AcidSettings::extend}, {"drive", &AcidSettings::drive}, {"tone", &AcidSettings::tone},
    {"volume", &AcidSettings::volume}, {"seqon", &AcidSettings::seqon}, {"seqlen", &AcidSettings::seqlen}, {"swing", &AcidSettings::swing},
    {"gatelen", &AcidSettings::gatelen}, {"sync", &AcidSettings::sync}, {"bpm", &AcidSettings::bpm}, {"octshift", &AcidSettings::octshift} };
  for (const F& f : fields) if (std::strcmp(f.n, g) == 0) { this->*f.f = v; return true; }
  return false;
}

AcidEngine::AcidEngine()
{
  // a half-band kernel: 47 taps, Blackman-windowed sinc, unity DC; only the
  // non-zero taps are summed, in index order (as the GenExpr source inlines them)
  const int T = 47; const double mid = (T - 1) / 2.0; double h[47], sum = 0;
  for (int i = 0; i < T; i++)
  {
    double n = i - mid, sinc = n == 0 ? 0.5 : std::sin(3.14159265358979323846 * n * 0.5) / (3.14159265358979323846 * n);
    double w = 0.42 - 0.5 * std::cos((2 * 3.14159265358979323846 * i) / (T - 1)) + 0.08 * std::cos((4 * 3.14159265358979323846 * i) / (T - 1));
    h[i] = sinc * w; sum += sinc * w;
  }
  for (int i = 0; i < T; i++) { double v = h[i] / sum; if (std::fabs(v) > 1e-9) { mTapIdx[mNz] = i; mTap[mNz] = v; mNz++; } }
  for (int i = 0; i < 16; i++) { mPat[i * 5 + 4] = 1; }
  reset();
}

void AcidEngine::reset()
{
  v0 = v1 = v2 = v3 = hpf = phase = subph = 0; pitch = target = 48;
  meg = vca = vstage = acap = acnow = gateon = slideon = 0; megtau = 0.5;
  fpa = fpb = drlp = dcs = scpos = ntrig = beat = bint = lastph = 0; lastpos = -1; freebeat = lastkt = lastkg = 0;
  curstep = -1; playing = 0; gateoff = -1;
  mKt = 0; mKg = 0;
  std::memset(mFa, 0, sizeof mFa); std::memset(mFb, 0, sizeof mFb); std::memset(mScope, 0, sizeof mScope);
  mMeter = {}; mMeter.step = 0;
}

void AcidEngine::setSampleRate(double fs) { mFs = fs; reset(); }

void AcidEngine::setPattern(const AcidStep (&steps)[16])
{
  for (int i = 0; i < 16; i++)
  {
    const AcidStep& s = steps[i]; double* p = mPat + i * 5;
    p[0] = s.note; p[1] = s.oct; p[2] = s.acc ? 1 : 0; p[3] = s.slide ? 1 : 0; p[4] = s.gate ? 1 : 0;
  }
}

void AcidEngine::noteOn(int note, bool accent, bool slide) { mKn = note; mKa = accent ? 1 : 0; mKs = slide ? 1 : 0; mKt += 1; mKg = 1; }
void AcidEngine::gateRelease() { mKg = 0; }

int AcidEngine::copyScope(float* dst, int max) const
{
  int n = std::min(max, kScopeLen), sc = (int) scpos;
  for (int i = 0; i < n; i++) dst[i] = mScope[(sc + 1 + kScopeLen - n + i) % kScopeLen];
  return n;
}

void AcidEngine::process(double* outL, double* outR, int n, const AcidTransport& t)
{
  const double perSample = t.tempo / (60.0 * mFs);
  for (int i = 0; i < n; i++)
  {
    double bph = 0, tpos = 0;
    if (t.playing) { double b = t.ppqAtBlockStart + i * perSample; tpos = b; bph = b - std::floor(b); }
    double y = tick(bph, tpos, t.playing);
    outL[i] = y; if (outR) outR[i] = y;
  }
}

double AcidEngine::tick(double in1, double tpos, bool tplayB)
{
  const AcidSettings& S = mS;
  const double fs = mFs, fsos = fs * 4, tplay = tplayB ? 1 : 0;
  double p_v0 = v0, p_v1 = v1, p_v2 = v2, p_v3 = v3, p_hp = hpf, p_ph = phase, p_pitch = pitch, p_target = target;
  double p_meg = meg, p_vca = vca, p_vst = vstage, p_acap = acap, p_acnow = acnow, p_gate = gateon, p_slide = slideon, p_megtau = megtau;
  double p_fpa = fpa, p_fpb = fpb, p_drlp = drlp, p_dc = dcs, p_sc = scpos, p_nt = ntrig, p_beat = beat, p_bint = bint, p_lastph = lastph,
         p_lastpos = lastpos, p_free = freebeat, p_lastkt = lastkt, p_lastkg = lastkg;
  double p_cur = curstep, p_playing = playing, p_gateoff = gateoff;
  double trig = 0, tnote = 0, tacc = 0, tslide = 0, rel = 0;
  // notes from MIDI
  if (mKt != p_lastkt) { trig = 1; tnote = mKn; tacc = mKa; tslide = mKs; p_lastkt = mKt; }
  if (mKg < 0.5 && p_lastkg > 0.5 && S.seqon < 0.5) { rel = 1; }
  p_lastkg = mKg;
  // sequencer
  double run = 0, bph = in1;
  if (S.seqon > 0.5)
  {
    if (S.sync > 0.5)
    {
      run = tplay;
      if (tplay > 0.5)
      {
        if (bph < p_lastph - 0.5) { p_bint = p_bint + 1; }
        if (tpos != p_lastpos || p_playing < 0.5) { p_bint = std::floor(tpos - bph + 0.5); p_lastpos = tpos; }
      }
      p_beat = p_bint + bph;
    }
    else { run = 1; p_free = p_free + S.bpm / 60 / fs; p_beat = p_free; }
  }
  p_lastph = bph;
  if (run > 0.5)
  {
    double q = p_beat * 4, s = std::floor(q + 0.000001), fr = q - s;
    double dly = std::fmod(s, 2) > 0.5 ? S.swing * 0.33 : 0;
    double idx = fr >= dly ? s : s - 1;
    double len = std::floor(S.seqlen + 0.5);
    double adv = (idx == p_cur + 1 || std::fmod(idx, len) != std::fmod(p_cur, len)) ? 1 : 0;
    if (idx != p_cur && idx >= 0) { p_cur = idx; } else { adv = 0; }
    if (adv > 0.5)
    {
      int st = (int) std::fmod(idx, len), pv = (int) std::fmod(idx - 1 + len * 64, len);
      const double* sb = mPat + st * 5; const double* pb = mPat + pv * 5;
      double g = sb[4], pg = pb[4], psl = pb[3];
      mMeter.step = st;
      if (g > 0.5)
      {
        trig = 1; tnote = 48 + sb[0] + 12 * sb[1] + mTranspose; tacc = sb[2]; tslide = (pg > 0.5 && psl > 0.5) ? 1 : 0;
        p_gateoff = sb[3] > 0.5 ? -1 : 1;
      }
      else { p_gateoff = -1; rel = 1; }
    }
    if (p_gateoff > 0.5)
    {
      double q2 = p_beat * 4, s2 = std::floor(q2 + 0.000001), f2 = q2 - s2, d2 = std::fmod(s2, 2) > 0.5 ? S.swing * 0.33 : 0;
      if (s2 == p_cur && f2 - d2 >= S.gatelen) { rel = 1; p_gateoff = -1; }
    }
  }
  else
  {
    if (p_playing > 0.5) { rel = 1; p_cur = -1; p_free = 0; }
  }
  p_playing = run;
  // trigger / release
  if (trig > 0.5)
  {
    p_target = tnote;
    double slideNow = (tslide > 0.5 && p_gate > 0.5) ? 1 : 0;
    if (slideNow < 0.5)
    {
      p_pitch = tnote; p_vst = 1; p_meg = 1; p_acnow = tacc; p_nt = p_nt + 1;
      p_megtau = tacc > 0.5 ? 0.2 : 0.2 + 1.8 * S.decay * S.decay;
    }
    p_slide = slideNow; p_gate = 1;
  }
  if (rel > 0.5 && trig < 0.5) { p_gate = 0; }
  // control rate
  double slideC = 1 - std::exp(-1 / (0.06 * fs));
  double vcaA = 1 - std::exp(-1 / (0.0015 * fs)), vcaD = std::exp(-1 / (1.4 * fs)), vcaR = std::exp(-1 / (0.004 * fs));
  double accCh = 1 - std::exp(-1 / (0.1 * fs)), accDis = 1 - std::exp(-1 / ((0.25 + 0.8 * S.resonance) * fs));
  double resamt = 0.92 * (1 - (1 - S.resonance) * (1 - S.resonance));
  double unit = 270 * (S.extend > 0.5 ? 0.5 : 1);
  double baseHz = unit * (1 + (S.extend > 0.5 ? 15 : 7) * S.cutoff);
  double drv = 1 + S.drive * 14;
  double toneC = 1 - std::exp((0 - kTwoPi * (600 + 9000 * S.tone)) / fs);
  p_pitch = p_pitch + (p_target - p_pitch) * (p_slide > 0.5 ? slideC : 1);
  p_meg = p_meg * std::exp(-1 / (p_megtau * fs));
  double accAmt = p_acnow > 0.5 ? S.accent : 0;
  double accT = p_meg * accAmt;
  if (accT > p_acap) { p_acap = p_acap + (accT - p_acap) * accCh; } else { p_acap = p_acap - p_acap * accDis; }
  if (p_gate < 0.5) { p_vca = p_vca * vcaR; p_vst = 0; }
  else if (p_vst > 0.5 && p_vst < 1.5) { p_vca = p_vca + (1.02 - p_vca) * vcaA; if (p_vca >= 1) { p_vca = 1; p_vst = 2; } }
  else { p_vca = p_vca * vcaD; }
  double fc = baseHz * std::pow(2, p_meg * S.envmod * 4 + p_acap * 2.2);
  double freq = 440 * std::pow(2, (p_pitch + S.tune + S.octshift - 69) / 12);
  double dt = freq / fsos;
  double amp = p_vca * (1 + accAmt * 0.9);
  double gl = std::min((kTwoPi * fc * 0.5586592178770949) / fsos, 0.35);
  double chp = 1 - std::exp((0 - kTwoPi * 60) / fsos);
  double kres = (47.5 / (1 + 4 * gl)) * (1 + (0.75 * chp) / gl) * resamt, bcomp = 1 + 0.45 * kres / 5;
  // audio, 4x oversampled
  for (int o = 0; o < 4; o++)
  {
    double ph = p_ph + dt; if (ph >= 1) { ph = ph - 1; } p_ph = ph;
    double y = 0;
    if (S.waveform < 0.5) { y = 2 * ph - 1 - blep(ph, dt); }
    else { y = (ph < 0.5 ? 1 : -1) + blep(ph, dt); double qq = ph - 0.5; if (qq < 0) { qq = qq + 1; } y = y - blep(qq, dt); }
    p_hp = p_hp + chp * (p_v3 - p_hp);
    double xin = sat(y * 0.9 - kres * (p_v3 - p_hp));
    double d0 = sat(xin - p_v0), d1 = sat(p_v0 - p_v1), d2l = sat(p_v1 - p_v2), d3 = sat(p_v2 - p_v3), d4 = sat(p_v3);
    p_v0 = p_v0 + 2 * gl * (d0 - d1); p_v1 = p_v1 + gl * (d1 - d2l); p_v2 = p_v2 + gl * (d2l - d3); p_v3 = p_v3 + gl * (d3 - d4);
    double ladout = p_v3 * bcomp; int pa = ((int) p_fpa + 1) % 47; mFa[pa] = ladout; mFa[pa + 47] = ladout; p_fpa = pa;
    if (o % 2 == 1)
    {
      int start = pa + 1; double xa = 0;
      for (int k = 0; k < mNz; k++) xa += mTap[k] * mFa[start + mTapIdx[k]];
      int pb = ((int) p_fpb + 1) % 47; mFb[pb] = xa; mFb[pb + 47] = xa; p_fpb = pb;
    }
  }
  int start = (int) p_fpb + 1; double fb = 0;
  for (int k = 0; k < mNz; k++) fb += mTap[k] * mFb[start + mTapIdx[k]];
  double yo = fb * 5 * 0.75 * amp;
  if (S.sublevel > 0) { yo = yo + S.sublevel * 0.55 * amp * (S.waveform < 0.5 ? -1 : 1) * std::sin(kTwoPi * p_ph); }
  if (S.drive > 0)
  {
    double dd = yo * drv;
    double cc = dd > 0 ? std::tanh(dd) : std::tanh(dd * 0.8) / 0.8;
    p_drlp = p_drlp + (cc - p_drlp) * toneC;
    yo = (p_drlp / std::sqrt(drv)) * 1.4;
  }
  p_dc = p_dc + (yo - p_dc) * 0.0005;
  double outv = clampd((yo - p_dc) * S.volume, -1, 1);
  // the display's view
  p_sc = std::fmod(p_sc + 1, (double) kScopeLen); mScope[(int) p_sc] = (float) outv;
  if (std::fmod(p_sc, 32) == 0)
  {
    mMeter.fc = fc; mMeter.amp = amp; mMeter.meg = p_meg; mMeter.acap = p_acap; mMeter.pitch = p_pitch + S.tune + S.octshift;
    mMeter.acc = p_acnow; mMeter.fs = fs; mMeter.gate = p_gate; mMeter.ntrig = (int) p_nt;
  }
  v0 = p_v0; v1 = p_v1; v2 = p_v2; v3 = p_v3; hpf = p_hp; phase = p_ph; pitch = p_pitch; target = p_target;
  meg = p_meg; vca = p_vca; vstage = p_vst; acap = p_acap; acnow = p_acnow; gateon = p_gate; slideon = p_slide; megtau = p_megtau;
  fpa = p_fpa; fpb = p_fpb; drlp = p_drlp; dcs = p_dc; scpos = p_sc; ntrig = p_nt; beat = p_beat; bint = p_bint; lastph = p_lastph;
  lastpos = p_lastpos; freebeat = p_free; lastkt = p_lastkt; lastkg = p_lastkg; curstep = p_cur; playing = p_playing; gateoff = p_gateoff;
  return outv;
}
