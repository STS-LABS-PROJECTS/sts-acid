// STS-ACID — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// acid-render <scenario.json> <out.f64> — renders a scenario (see the README) through the plugin's engine
// with no UI, mono, as raw little-endian float64.
#include "../dsp/AcidEngine.h"
#include "../dsp/AcidBrain.h"
#include "../dsp/AcidParams.h"
#include "nlohmann/json.hpp"
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <fstream>
#include <string>
#include <vector>

using json = nlohmann::json;

static double hostBeat(const json& sc, double fs, long i, bool& playing)
{
  playing = false;
  if (!sc.contains("transport")) return 0;
  const json& t = sc["transport"];
  if (!t.value("playing", false)) return 0;
  if (t.contains("stopAt") && i >= std::lround(t["stopAt"].get<double>() * fs)) return 0;
  playing = true;
  double b = t.value("startPpq", 0.0) + (i * t["bpm"].get<double>()) / (60 * fs);
  if (t.contains("loop")) { double a = t["loop"][0], z = t["loop"][1]; if (b >= z) b = a + std::fmod(b - a, z - a); }
  return b;
}

int main(int argc, char** argv)
{
  if (argc < 3) { std::fprintf(stderr, "usage: acid-render <scenario.json> <out.f64>\n"); return 2; }
  std::ifstream in(argv[1]); if (!in) { std::fprintf(stderr, "cannot read %s\n", argv[1]); return 1; }
  json sc = json::parse(in);
  const double fs = sc["fs"]; const long n = std::lround(sc["seconds"].get<double>() * fs);
  const json set = sc.value("settings", json::object());

  // parameters: the device defaults, then the scenario's UI values, forwarded as value × scale (like the M4L brain)
  AcidSettings S; double ui[kStep0];
  for (int i = 0; i < kStep0; i++) ui[i] = set.contains(kAcidParams[i].key) ? set[kAcidParams[i].key].get<double>() : kAcidParams[i].init;
  for (int i = 0; i < kStep0; i++) if (kAcidParams[i].gen) S.set(kAcidParams[i].gen, ui[i] * kAcidParams[i].scale);
  AcidStep steps[16];
  for (int i = 0; i < 16; i++)
  {
    const int* d = kDefaultPattern[i]; int v[5] = { d[0], d[1], d[2], d[3], d[4] };
    if (sc.contains("pattern")) for (int j = 0; j < 5; j++) v[j] = sc["pattern"][i][j];
    steps[i] = { v[0], v[1] - 1, v[2], v[3], v[4] };
  }

  AcidEngine e; e.setSampleRate(fs); e.setSettings(S); e.setPattern(steps);
  AcidBrain brain(e); brain.init(S.seqon > 0.5);

  // events at their sample offsets
  struct Ev { long at; int kind; double a, b; };   // kind 0 note on (a note, b vel), 1 note off, 2 seqon
  std::vector<Ev> evs;
  if (sc.contains("events"))
    for (const json& j : sc["events"])
    {
      long at = std::lround(j["t"].get<double>() * fs);
      if (j.contains("seqon")) evs.push_back({ at, 2, j["seqon"].get<double>(), 0 });
      else if (j.contains("on")) evs.push_back({ at, 0, j["on"].get<double>(), j.value("vel", 100.0) });
      else evs.push_back({ at, 1, j["off"].get<double>(), 0 });
    }
  std::stable_sort(evs.begin(), evs.end(), [](const Ev& x, const Ev& y) { return x.at < y.at; });

  // block sizes: one block, or random sizes 1..4096 ("random:<seed>"); blocks are also cut at events, at a loop's
  // wrap and where the transport stops, as a host does
  unsigned seed = 0; bool random = false;
  if (sc.contains("blocks") && sc["blocks"].is_string()) { std::string b = sc["blocks"]; if (b.rfind("random:", 0) == 0) { random = true; seed = (unsigned) std::stoul(b.substr(7)); } }
  const double tempo = sc.contains("transport") ? sc["transport"].value("bpm", 120.0) : 120.0;
  std::vector<double> out(n);
  size_t ev = 0; long segStart = 0, nextRandom = 0;
  bool prevPlaying = false; double prevBeat = 0;
  auto nextRandomEnd = [&](long from) { seed = seed * 1664525u + 1013904223u; return from + 1 + (long) ((seed >> 8) % 4096); };
  if (random) nextRandom = nextRandomEnd(0);
  for (long i = 0; i <= n; i++)
  {
    bool playing = false; double b = i < n ? hostBeat(sc, fs, i, playing) : 0;
    bool cut = i == n || (ev < evs.size() && evs[ev].at == i) || (random && i == nextRandom) || (i > 0 && playing != prevPlaying) || (playing && prevPlaying && b < prevBeat);
    if (cut && i > segStart)
    {
      bool p0; double b0 = hostBeat(sc, fs, segStart, p0);
      e.process(out.data() + segStart, nullptr, (int) (i - segStart), { p0, b0, tempo });
      segStart = i;
      if (random && i == nextRandom) nextRandom = nextRandomEnd(i);
    }
    while (ev < evs.size() && evs[ev].at == i)
    {
      const Ev& x = evs[ev++];
      if (x.kind == 0) brain.noteOn((int) x.a, (int) x.b);
      else if (x.kind == 1) brain.noteOff((int) x.a);
      else { S.seqon = x.a; e.setSettings(S); brain.setSeqOn(x.a > 0.5); }
    }
    prevPlaying = playing; prevBeat = b;
  }
  std::FILE* f = std::fopen(argv[2], "wb"); if (!f) { std::fprintf(stderr, "cannot write %s\n", argv[2]); return 1; }
  std::fwrite(out.data(), sizeof(double), out.size(), f); std::fclose(f);
  return 0;
}
