// STS-ACID — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
#include "AcidBrain.h"

// With the sequencer on, a key transposes the pattern only while it is held (C3 = as written); switching between
// the sequencer and MIDI play forgets held notes, so nothing stays transposed or gated.
void AcidBrain::noteOn(int note, int velocity)
{
  if (velocity <= 0) { noteOff(note); return; }
  bool legato = mN > 0;
  if (mN < 128) mHeld[mN++] = note;
  if (mSeqOn) { mE.setTranspose(note - 60); return; }
  mE.noteOn(note, velocity / 127.0 > 0.85, legato);
}

void AcidBrain::noteOff(int note)
{
  for (int i = 0; i < mN; i++)
    if (mHeld[i] == note) { for (int j = i; j < mN - 1; j++) mHeld[j] = mHeld[j + 1]; mN--; break; }
  if (mSeqOn) { mE.setTranspose(mN ? mHeld[mN - 1] - 60 : 0); return; }
  if (mN) mE.noteOn(mHeld[mN - 1], false, true);
  else mE.gateRelease();
}

void AcidBrain::setSeqOn(bool on)
{
  if (on == mSeqOn) return;
  mSeqOn = on;
  allNotesOff();
}

void AcidBrain::allNotesOff() { mN = 0; mE.setTranspose(0); mE.gateRelease(); }
