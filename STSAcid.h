// STS-ACID — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
#pragma once

#include "IPlug_include_in_plug_hdr.h"
#include "dsp/AcidParams.h"
#include "dsp/AcidEngine.h"
#include "dsp/AcidBrain.h"
#include "IPlugMidi.h"
#include "shared/win/KeyForward.h"
#include <atomic>
#include <mutex>
#include <set>
#include <string>

using namespace iplug;

enum EMsgTag { kMsgMeter = 1, kMsgJson = 2 };
#include "FaceSize.h"

class STSAcid final : public iplug::Plugin
{
public:
  STSAcid(const InstanceInfo& info);
  bool OnMessage(int msgTag, int ctrlTag, int dataSize, const void* pData) override;
  void OnIdle() override;
  void OnUIOpen() override;
  void* OpenWindow(void* pParent) override;
  void CloseWindow() override;
  // the host's computer MIDI keyboard: plain keys the face gets go on to the host (shared/win/KeyForward.h)
  bool OnKeyDown(const IKeyPress& key) override;
  bool OnKeyUp(const IKeyPress& key) override;
  void OnMessageFromWebView(const char* json) override;
  // the state chunk: the parameters, then the face's UI state (preset name, pattern name, generator) as a UTF-8 string
  bool SerializeState(IByteChunk& chunk) const override;
  int UnserializeState(const IByteChunk& chunk, int startPos) override;

#if IPLUG_DSP
  void ProcessBlock(sample** inputs, sample** outputs, int nFrames) override;
  void ProcessMidiMsg(const IMidiMsg& msg) override;
  void OnReset() override;

private:
  void PublishMeter(double hostTempo);
  void ApplyMidi(const IMidiMsg& msg);
  void ReadParams();

  AcidEngine mEngine;
  AcidBrain mBrain { mEngine };
  IMidiQueue mMidiQueue;
  int mMeterCountdown = 0;
#endif
  // engine → face: [fc, amp, meg, acap, pitch, acc, gate, fs, ntrig, step, -, -, scope × 512], double-buffered
  struct MeterFrame { float d[12 + AcidEngine::kScopeLen]; };
  MeterFrame mFrames[2] {};
  std::atomic<int> mPublished { -1 };
  int mLastSent = -2;
  double mZoom = 1.0;
  // the face's UI state (JSON), kept with the project; sent to the face when it opens or a state is restored
  mutable std::mutex mUiMutex;
  std::string mUiState;
  std::atomic<bool> mUiStatePending { false };
  // files: the presets folder plus the paths the user picked in a dialog (or that the User bank imports)
  std::set<std::wstring> mAllowed;
  void* mParentWnd = nullptr;
  bool mWebKey = false;   // inside OnMessageFromWebView: the key came from the page
#ifdef OS_WIN
  sts::KeyForward mKeys;
#endif
  void SendJson(const std::string& s) { SendArbitraryMsgFromDelegate(kMsgJson, (int) s.size(), s.c_str()); }
  bool Allowed(const std::wstring& path);
  void OnHello();
};
