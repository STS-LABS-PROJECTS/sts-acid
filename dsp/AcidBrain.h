// STS-ACID — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
// The note stack of a mono bass line — what the M4L device's brain does in midinote()/resetNotes()
//. In a plugin the face is not always open, so this lives with the DSP.
#pragma once
#include "AcidEngine.h"

class AcidBrain
{
public:
  explicit AcidBrain(AcidEngine& e) : mE(e) {}
  void init(bool seqOn) { mSeqOn = seqOn; mN = 0; }
  void noteOn(int note, int velocity);   // accent = velocity/127 > 0.85; legato = keys already held
  void noteOff(int note);
  void setSeqOn(bool on);                // a change forgets held keys, transpose 0, gate released
  void allNotesOff();
  bool seqOn() const { return mSeqOn; }

private:
  AcidEngine& mE;
  bool mSeqOn = true;
  int mHeld[128]; int mN = 0;
};
