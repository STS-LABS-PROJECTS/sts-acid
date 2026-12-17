// STS-ACID — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The parameter table (order = the host's parameter ids: append, never reorder). ui/params.json lists the same
// parameters for the interface: change both together.
#pragma once

enum EParam {
  kTune = 0, kCutoff, kResonance, kEnvmod, kDecay, kAccent, kSub, kDrive, kTone, kVolume, kSwing, kGatelen, kWave, kExtend, kOctave, kSeqon, kSync, kBpm, kSeqlen,
  kStep0, // + step * 5 + {0 note, 1 oct, 2 acc, 3 slide, 4 gate}
  kNumParams = kStep0 + 80
};

struct AcidParamSpec { const char* key; const char* name; const char* shortName; double min, max, init;
  int nEnum; const char* const* enumLabels; const char* unit; const char* gen; double scale; };

static const char* const kE0[] = { "Saw", "Square" };
static const char* const kE1[] = { "Off", "On" };
static const char* const kE2[] = { "0", "-1", "-2" };
static const char* const kE3[] = { "Free", "Host" };
static const char* const kE4[] = { "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B", "C+" };
static const char* const kE5[] = { "-1", "0", "+1" };

static const AcidParamSpec kAcidParams[kNumParams] = {
  { "tune", "Tune", "Tune", -12.0, 12.0, 0.0, 0, nullptr, "st", "tune", 1.0 },
  { "cutoff", "Cutoff", "Cutoff", 0.0, 100.0, 35.0, 0, nullptr, "pct", "cutoff", 0.01 },
  { "resonance", "Resonance", "Reso", 0.0, 100.0, 60.0, 0, nullptr, "pct", "resonance", 0.01 },
  { "envmod", "Env Mod", "Env Mod", 0.0, 100.0, 60.0, 0, nullptr, "pct", "envmod", 0.01 },
  { "decay", "Decay", "Decay", 0.0, 100.0, 35.0, 0, nullptr, "pct", "decay", 0.01 },
  { "accent", "Accent", "Accent", 0.0, 100.0, 60.0, 0, nullptr, "pct", "accent", 0.01 },
  { "sub", "Sub Osc", "Sub", 0.0, 100.0, 40.0, 0, nullptr, "pct", "sublevel", 0.01 },
  { "drive", "Drive", "Drive", 0.0, 100.0, 0.0, 0, nullptr, "pct", "drive", 0.01 },
  { "tone", "Tone", "Tone", 0.0, 100.0, 60.0, 0, nullptr, "pct", "tone", 0.01 },
  { "volume", "Volume", "Volume", 0.0, 100.0, 58.0, 0, nullptr, "pct", "volume", 0.01 },
  { "swing", "Swing", "Swing", 0.0, 100.0, 0.0, 0, nullptr, "pct", "swing", 0.01 },
  { "gatelen", "Gate Length", "Gate", 5.0, 95.0, 55.0, 0, nullptr, "pct", "gatelen", 0.01 },
  { "wave", "Waveform", "Wave", 0.0, 1.0, 0.0, 2, kE0, "enum", "waveform", 1.0 },
  { "extend", "Extend", "Extend", 0.0, 1.0, 0.0, 2, kE1, "enum", "extend", 1.0 },
  { "octave", "Octave", "Octave", 0.0, 2.0, 1.0, 3, kE2, "enum", "octshift", -12.0 },
  { "seqon", "Sequencer", "Seq", 0.0, 1.0, 0.0, 2, kE1, "enum", "seqon", 1.0 },
  { "sync", "Sequencer Sync", "Sync", 0.0, 1.0, 1.0, 2, kE3, "enum", "sync", 1.0 },
  { "bpm", "Free Tempo", "BPM", 40.0, 220.0, 126.0, 0, nullptr, "float", "bpm", 1.0 },
  { "seqlen", "Steps", "Steps", 1.0, 16.0, 16.0, 0, nullptr, "int", "seqlen", 1.0 },
  { "s1_note", "Note", "Note", 0.0, 12.0, 0.0, 13, kE4, "enum", nullptr, 1.0 },
  { "s1_oct", "Octave", "Oct", 0.0, 2.0, 1.0, 3, kE5, "enum", nullptr, 1.0 },
  { "s1_acc", "Accent", "Acc", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s1_slide", "Slide", "Slide", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s1_gate", "Gate", "Gate", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s2_note", "Note", "Note", 0.0, 12.0, 0.0, 13, kE4, "enum", nullptr, 1.0 },
  { "s2_oct", "Octave", "Oct", 0.0, 2.0, 1.0, 3, kE5, "enum", nullptr, 1.0 },
  { "s2_acc", "Accent", "Acc", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s2_slide", "Slide", "Slide", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s2_gate", "Gate", "Gate", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s3_note", "Note", "Note", 0.0, 12.0, 0.0, 13, kE4, "enum", nullptr, 1.0 },
  { "s3_oct", "Octave", "Oct", 0.0, 2.0, 2.0, 3, kE5, "enum", nullptr, 1.0 },
  { "s3_acc", "Accent", "Acc", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s3_slide", "Slide", "Slide", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s3_gate", "Gate", "Gate", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s4_note", "Note", "Note", 0.0, 12.0, 0.0, 13, kE4, "enum", nullptr, 1.0 },
  { "s4_oct", "Octave", "Oct", 0.0, 2.0, 1.0, 3, kE5, "enum", nullptr, 1.0 },
  { "s4_acc", "Accent", "Acc", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s4_slide", "Slide", "Slide", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s4_gate", "Gate", "Gate", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s5_note", "Note", "Note", 0.0, 12.0, 3.0, 13, kE4, "enum", nullptr, 1.0 },
  { "s5_oct", "Octave", "Oct", 0.0, 2.0, 1.0, 3, kE5, "enum", nullptr, 1.0 },
  { "s5_acc", "Accent", "Acc", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s5_slide", "Slide", "Slide", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s5_gate", "Gate", "Gate", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s6_note", "Note", "Note", 0.0, 12.0, 5.0, 13, kE4, "enum", nullptr, 1.0 },
  { "s6_oct", "Octave", "Oct", 0.0, 2.0, 1.0, 3, kE5, "enum", nullptr, 1.0 },
  { "s6_acc", "Accent", "Acc", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s6_slide", "Slide", "Slide", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s6_gate", "Gate", "Gate", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s7_note", "Note", "Note", 0.0, 12.0, 0.0, 13, kE4, "enum", nullptr, 1.0 },
  { "s7_oct", "Octave", "Oct", 0.0, 2.0, 1.0, 3, kE5, "enum", nullptr, 1.0 },
  { "s7_acc", "Accent", "Acc", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s7_slide", "Slide", "Slide", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s7_gate", "Gate", "Gate", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s8_note", "Note", "Note", 0.0, 12.0, 10.0, 13, kE4, "enum", nullptr, 1.0 },
  { "s8_oct", "Octave", "Oct", 0.0, 2.0, 0.0, 3, kE5, "enum", nullptr, 1.0 },
  { "s8_acc", "Accent", "Acc", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s8_slide", "Slide", "Slide", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s8_gate", "Gate", "Gate", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s9_note", "Note", "Note", 0.0, 12.0, 0.0, 13, kE4, "enum", nullptr, 1.0 },
  { "s9_oct", "Octave", "Oct", 0.0, 2.0, 1.0, 3, kE5, "enum", nullptr, 1.0 },
  { "s9_acc", "Accent", "Acc", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s9_slide", "Slide", "Slide", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s9_gate", "Gate", "Gate", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s10_note", "Note", "Note", 0.0, 12.0, 0.0, 13, kE4, "enum", nullptr, 1.0 },
  { "s10_oct", "Octave", "Oct", 0.0, 2.0, 2.0, 3, kE5, "enum", nullptr, 1.0 },
  { "s10_acc", "Accent", "Acc", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s10_slide", "Slide", "Slide", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s10_gate", "Gate", "Gate", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s11_note", "Note", "Note", 0.0, 12.0, 7.0, 13, kE4, "enum", nullptr, 1.0 },
  { "s11_oct", "Octave", "Oct", 0.0, 2.0, 1.0, 3, kE5, "enum", nullptr, 1.0 },
  { "s11_acc", "Accent", "Acc", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s11_slide", "Slide", "Slide", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s11_gate", "Gate", "Gate", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s12_note", "Note", "Note", 0.0, 12.0, 0.0, 13, kE4, "enum", nullptr, 1.0 },
  { "s12_oct", "Octave", "Oct", 0.0, 2.0, 1.0, 3, kE5, "enum", nullptr, 1.0 },
  { "s12_acc", "Accent", "Acc", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s12_slide", "Slide", "Slide", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s12_gate", "Gate", "Gate", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s13_note", "Note", "Note", 0.0, 12.0, 0.0, 13, kE4, "enum", nullptr, 1.0 },
  { "s13_oct", "Octave", "Oct", 0.0, 2.0, 1.0, 3, kE5, "enum", nullptr, 1.0 },
  { "s13_acc", "Accent", "Acc", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s13_slide", "Slide", "Slide", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s13_gate", "Gate", "Gate", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s14_note", "Note", "Note", 0.0, 12.0, 0.0, 13, kE4, "enum", nullptr, 1.0 },
  { "s14_oct", "Octave", "Oct", 0.0, 2.0, 2.0, 3, kE5, "enum", nullptr, 1.0 },
  { "s14_acc", "Accent", "Acc", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s14_slide", "Slide", "Slide", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s14_gate", "Gate", "Gate", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s15_note", "Note", "Note", 0.0, 12.0, 0.0, 13, kE4, "enum", nullptr, 1.0 },
  { "s15_oct", "Octave", "Oct", 0.0, 2.0, 2.0, 3, kE5, "enum", nullptr, 1.0 },
  { "s15_acc", "Accent", "Acc", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s15_slide", "Slide", "Slide", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s15_gate", "Gate", "Gate", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s16_note", "Note", "Note", 0.0, 12.0, 3.0, 13, kE4, "enum", nullptr, 1.0 },
  { "s16_oct", "Octave", "Oct", 0.0, 2.0, 1.0, 3, kE5, "enum", nullptr, 1.0 },
  { "s16_acc", "Accent", "Acc", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s16_slide", "Slide", "Slide", 0.0, 1.0, 0.0, 2, kE1, "enum", nullptr, 1.0 },
  { "s16_gate", "Gate", "Gate", 0.0, 1.0, 1.0, 2, kE1, "enum", nullptr, 1.0 },
};

// DEFAULT_PATTERN: note, oct (0..2 = -1..+1), acc, slide, gate
static const int kDefaultPattern[16][5] = {
  { 0, 1, 0, 0, 1 },
  { 0, 1, 1, 0, 1 },
  { 0, 2, 0, 0, 1 },
  { 0, 1, 0, 0, 1 },
  { 3, 1, 0, 1, 1 },
  { 5, 1, 0, 0, 1 },
  { 0, 1, 0, 0, 1 },
  { 10, 0, 1, 0, 1 },
  { 0, 1, 0, 0, 1 },
  { 0, 2, 0, 0, 1 },
  { 7, 1, 0, 0, 1 },
  { 0, 1, 0, 0, 0 },
  { 0, 1, 0, 0, 1 },
  { 0, 2, 0, 1, 1 },
  { 0, 2, 0, 0, 1 },
  { 3, 1, 1, 0, 1 },
};
