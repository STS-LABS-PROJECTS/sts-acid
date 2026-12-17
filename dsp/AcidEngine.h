// STS-ACID — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The STS-ACID voice and sequencer: a line-by-line port of the instrument's gen~ engine (written
// first for its Max for Live version): 4-stage diode ladder 4× oversampled through two half-band FIRs, exponential main
// envelope, accent capacitor, RC slide, gate-driven VCA, sine sub, drive + tone, 16-step sequencer on the host
// beat or a free clock. It matches the gen~ engine sample by sample.
#pragma once

struct AcidSettings   // gen units (a parameter's value × its scale)
{
  double waveform = 0, sublevel = 0, tune = 0, cutoff = 0.35, resonance = 0.6, envmod = 0.6, decay = 0.35, accent = 0.6,
         extend = 0, drive = 0, tone = 0.6, volume = 0.7, seqon = 0, seqlen = 16, swing = 0, gatelen = 0.55, sync = 1, bpm = 126,
         octshift = 0;
  /** sets the field named like the gen~ Param (e.g. "sublevel", "octshift"); false if unknown */
  bool set(const char* genName, double value);
};

struct AcidStep { int note, oct /* -1..1 */, acc, slide, gate; };
struct AcidTransport { bool playing; double ppqAtBlockStart; double tempo; };
struct AcidMeter { double fc, amp, meg, acap, pitch, acc, gate, fs; int ntrig, step; };

class AcidEngine
{
public:
  static constexpr int kScopeLen = 512;
  AcidEngine();
  void setSampleRate(double fs);                   // resets all state
  void setSettings(const AcidSettings& s) { mS = s; }
  const AcidSettings& settings() const { return mS; }
  void setPattern(const AcidStep (&steps)[16]);
  void setTranspose(double semis) { mTranspose = semis; }
  void noteOn(int note, bool accent, bool slide);  // the brain's kn/ka/ks + kt change, gate key down
  void gateRelease();                              // the brain's kg falling (closes the gate with the sequencer off)
  void process(double* outL, double* outR, int n, const AcidTransport& t);
  AcidMeter meter() const { return mMeter; }
  int copyScope(float* dst, int max) const;        // last samples, oldest first

private:
  double tick(double bph, double tpos, bool tplay);
  void reset();

  AcidSettings mS;
  double mFs = 48000;
  double mPat[16 * 5] = {};
  double mTranspose = 0;
  // brain → engine (gen~ Params kn ka ks kt kg)
  double mKn = 48, mKa = 0, mKs = 0, mKt = 0, mKg = 0;
  // FIR
  int mNz = 0; int mTapIdx[47]; double mTap[47];
  double mFa[94], mFb[94];
  // gen~ Histories
  double v0, v1, v2, v3, hpf, phase, subph, pitch, target, meg, vca, vstage, acap, acnow, gateon, slideon, megtau,
         fpa, fpb, drlp, dcs, scpos, ntrig, beat, bint, lastph, lastpos, freebeat, lastkt, lastkg, curstep, playing, gateoff;
  AcidMeter mMeter {};
  float mScope[kScopeLen];
};
