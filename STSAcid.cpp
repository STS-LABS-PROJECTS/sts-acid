// STS-ACID — STS LABS by Stereotape Syndicate
// Copyright (C) 2026 STS LABS by Stereotape Syndicate
// SPDX-License-Identifier: GPL-3.0-or-later
//
#include <cstring>
#include "STSAcid.h"
#include "IPlug_include_in_plug_src.h"
#include "IPlugPaths.h"
#include "shared/win/FileDialogs.h"
#include "shared/win/DragMidi.h"
#include <cmath>
#ifdef OS_WIN
#include <windows.h>
#include <shellapi.h>
#endif

#if defined OS_WIN
// the folder of this plugin's own binary (.clap / .exe / .vst3 module), ending with a separator. iPlug's PluginPath
// cuts at the last '\\' only, but hosts may load a module through a path with '/' (REAPER: "…\\CLAP\\STS LABS/STS-ACID.clap")
static void ModuleDir(WDL_String& dir)
{
  HMODULE m = nullptr; wchar_t w[MAX_PATH * 4] = {};
  GetModuleHandleExW(GET_MODULE_HANDLE_EX_FLAG_FROM_ADDRESS | GET_MODULE_HANDLE_EX_FLAG_UNCHANGED_REFCOUNT, (LPCWSTR) &ModuleDir, &m);
  GetModuleFileNameW(m, w, MAX_PATH * 4);
  int cut = -1; for (int i = 0; w[i]; i++) if (w[i] == L'\\' || w[i] == L'/') cut = i;
  w[cut + 1] = 0;
  char u[MAX_PATH * 12] = {}; WideCharToMultiByte(CP_UTF8, 0, w, -1, u, sizeof u, nullptr, nullptr);
  dir.Set(u);
}
#endif

STSAcid::STSAcid(const InstanceInfo& info)
: iplug::Plugin(info, MakeConfig(kNumParams, 0))
{
  for (int i = 0; i < kNumParams; i++)
  {
    const AcidParamSpec& s = kAcidParams[i];
    int initValue = i >= kStep0 ? kDefaultPattern[(i - kStep0) / 5][(i - kStep0) % 5] : (int) s.init;
    if (s.nEnum > 0)
    {
      IParam* p = GetParam(i);
      p->InitEnum(s.name, initValue, s.nEnum);
      for (int e = 0; e < s.nEnum; e++)
        p->SetDisplayText(e, s.enumLabels[e]);
    }
    else if (std::string_view(s.unit) == "int")
      GetParam(i)->InitInt(s.name, (int) s.init, (int) s.min, (int) s.max);
    else
      GetParam(i)->InitDouble(s.name, s.init, s.min, s.max, 0.01, std::string_view(s.unit) == "pct" ? "%" : std::string_view(s.unit) == "st" ? "st" : "");
  }

#ifdef WEBVIEW_EDITOR_DELEGATE
  SetMaxJSStringLength(1 << 16);
  mEditorInitFunc = [&]()
  {
    // the face lives next to the binary: inside the VST3 bundle, or in "STS-ACID-web" beside the .clap / .exe
    WDL_String webPath;
  #if defined OS_WIN && !defined _DEBUG
    ModuleDir(webPath);
    #ifdef VST3_API
    { // …\\STS-ACID.vst3\\Contents\\x86_64-win\\ → …\\Contents\\Resources\\web\\index.html
      webPath.SetLen(webPath.GetLength() - 1); webPath.remove_filepart(true);   // keep the separator
      webPath.Append("Resources\\web\\index.html");
    }
    #else
    webPath.Append("STS-ACID-web\\index.html");
    #endif
  #else
    webPath.Set(__FILE__); webPath.remove_filepart(); webPath.Append("web/index.html");
  #endif
    LoadFile(webPath.Get(), nullptr);
    EnableScroll(false);
    // iPlug sets the WebView's bounds only on a resize; without one they are garbage (65535 px) and nothing shows
    SetWebViewBounds(0, 0, (float) GetEditorWidth(), (float) GetEditorHeight());
  };
#endif
}

void STSAcid::OnUIOpen()
{
  iplug::Plugin::OnUIOpen();   // current parameter values
  nlohmann::json m; m["t"] = "zoom"; m["z"] = mZoom;
  const std::string s = m.dump();
  SendArbitraryMsgFromDelegate(kMsgJson, (int) s.size(), s.c_str());
  mLastSent = -2;
}

bool STSAcid::OnMessage(int msgTag, int ctrlTag, int dataSize, const void* pData)
{
  if (msgTag != kMsgJson || !pData) return false;
  auto j = nlohmann::json::parse(std::string((const char*) pData, dataSize), nullptr, false);
  if (j.is_discarded()) return false;
  const std::string t = j.value("t", "");
  if (t == "hello") { OnHello(); return true; }
#ifdef OS_WIN
  if (t == "keysUp") { mKeys.ReleaseAll(); return true; }   // the page lost focus: nothing stays down in the host
#endif
  if (t == "uiState") { std::lock_guard<std::mutex> l(mUiMutex); mUiState = j.value("json", ""); return true; }
  if (t == "writeFile")
  {
    const std::wstring path = sts::FullPath(sts::Widen(j.value("path", "")));
    const bool ok = Allowed(path) && sts::WriteText(path, j.value("text", ""));
    nlohmann::json r; r["t"] = "file"; r["id"] = j.value("id", 0); r["ok"] = ok; SendJson(r.dump());
    return true;
  }
  if (t == "dragMidi") { sts::DragMidiFile(sts::Base64Decode(j.value("b64", ""))); return true; }   // the system drag runs here, with the button down
  if (t == "dialog" && j.value("kind", "") == "saveMidi")
  {
    const std::wstring path = sts::SaveMidiDialog(mParentWnd, sts::Widen(j.value("name", "")));
    nlohmann::json r; r["t"] = "dialog"; r["id"] = j.value("id", 0); r["path"] = nullptr;
    if (!path.empty())
    {
      const auto smf = sts::Base64Decode(j.value("b64", ""));
      if (sts::WriteText(path, std::string(smf.begin(), smf.end()))) r["path"] = sts::Narrow(path); else r["error"] = true;
    }
    SendJson(r.dump(-1, ' ', false, nlohmann::json::error_handler_t::replace));
    return true;
  }
  if (t == "dialog")
  {
    const bool open = j.value("kind", "") == "open";
    const std::wstring path = open ? sts::OpenJsonDialog(mParentWnd) : sts::SaveJsonDialog(mParentWnd, sts::Widen(j.value("name", "")));
    nlohmann::json r; r["t"] = "dialog"; r["id"] = j.value("id", 0);
    if (path.empty()) r["path"] = nullptr;
    else
    {
      const std::wstring full = sts::FullPath(path); mAllowed.insert(full);
      r["path"] = sts::Narrow(full);
      std::string text; if (open && sts::ReadText(full, text)) r["text"] = text;
      if (open && !r.contains("text")) r["path"] = nullptr;
    }
    SendJson(r.dump(-1, ' ', false, nlohmann::json::error_handler_t::replace));
    return true;
  }
  if (t == "openUrl")   // About's links: only these two, never a URL the page made up
  {
    const std::string u = j.value("url", "");
    if (u == "https://stslabs.tech" || u == "https://instagram.com/sts.labs") ShellExecuteW(nullptr, L"open", sts::Widen(u).c_str(), nullptr, nullptr, SW_SHOWNORMAL);
    return true;
  }
  if (t == "zoom")
  {
    const double z = j.value("z", 1.0);
    if (z == 0.75 || z == 1.0 || z == 1.25 || z == 1.5 || z == 2.0) { mZoom = z; Resize((int) std::lround(kFaceW * z), (int) std::lround(kFaceH * z)); }
    return true;
  }
  return false;
}

void* STSAcid::OpenWindow(void* pParent)
{
  mParentWnd = pParent;
#ifdef OS_WIN
  mKeys.SetHostWindow(pParent);
#endif
  return iplug::Plugin::OpenWindow(pParent);
}
void STSAcid::CloseWindow()
{
#ifdef OS_WIN
  mKeys.ReleaseAll(); mKeys.SetHostWindow(nullptr);
#endif
  iplug::Plugin::CloseWindow();
}
// The same OnKeyDown / OnKeyUp serves two callers: the page (SKPFUI — the WebView has the keyboard) and the host
// (VST3 onKeyDown — the host's window has it, often because of the key we posted to it). Only the page's keys are
// passed on; to the host we always answer "not mine", or it drops the note (Live did: the computer keyboard went
// dead with the plugin in focus; REAPER never asks for letters, so the REAPER test could not see it).
void STSAcid::OnMessageFromWebView(const char* json)
{
#ifdef OS_WIN
  const bool k = json && std::strstr(json, "\"SKPFUI\"") != nullptr;
  mWebKey = k;
#endif
  iplug::Plugin::OnMessageFromWebView(json);
  mWebKey = false;
}
bool STSAcid::OnKeyDown(const IKeyPress& key)
{
#ifdef OS_WIN
  if (!mWebKey) return false;   // the host asked (VST3 onKeyDown: its own window has the key) — the key is the host's, never claim it
  if (mKeys.Down(key.VK, key.C, key.A)) return true;
#endif
  return iplug::Plugin::OnKeyDown(key);
}
bool STSAcid::OnKeyUp(const IKeyPress& key)
{
#ifdef OS_WIN
  if (!mWebKey) return false;
  if (mKeys.Up(key.VK)) return true;
#endif
  return iplug::Plugin::OnKeyUp(key);
}

// the face asked for its files: the presets folder, the User bank and the banks it imports, and the saved UI state
void STSAcid::OnHello()
{
  const std::wstring dir = sts::PresetsDir();
  nlohmann::json r; r["t"] = "files"; r["dir"] = sts::Narrow(dir); r["files"] = nlohmann::json::object();
  std::string text;
  if (!dir.empty() && sts::ReadText(dir + L"STS-ACID User Bank.json", text))
  {
    r["files"][sts::Narrow(dir + L"STS-ACID User Bank.json")] = text;
    auto bank = nlohmann::json::parse(text, nullptr, false);
    if (!bank.is_discarded() && bank.contains("imports") && bank["imports"].is_array())
      for (auto& p : bank["imports"]) if (p.is_string())
      {
        const std::wstring full = sts::FullPath(sts::Widen(p.get<std::string>())); std::string t2;
        if (sts::ReadText(full, t2)) { mAllowed.insert(full); r["files"][p.get<std::string>()] = t2; }
      }
  }
  { std::lock_guard<std::mutex> l(mUiMutex); r["ui"] = mUiState; }
  mUiStatePending = false;
  SendJson(r.dump(-1, ' ', false, nlohmann::json::error_handler_t::replace));
}

bool STSAcid::Allowed(const std::wstring& path)
{
  const std::wstring dir = sts::PresetsDir();
  auto lower = [](std::wstring s) { for (auto& c : s) c = (wchar_t) towlower(c); return s; };
  if (!dir.empty() && lower(path).rfind(lower(dir), 0) == 0 && path.find(L"..") == std::wstring::npos) return true;
  for (auto& a : mAllowed) if (lower(a) == lower(path)) return true;
  return false;
}

bool STSAcid::SerializeState(IByteChunk& chunk) const
{
  if (!SerializeParams(chunk)) return false;
  std::lock_guard<std::mutex> l(mUiMutex);
  chunk.PutStr(mUiState.c_str());
  return true;
}

int STSAcid::UnserializeState(const IByteChunk& chunk, int startPos)
{
  int pos = UnserializeParams(chunk, startPos);
  if (pos < 0) return pos;
  WDL_String s; const int next = chunk.GetStr(s, pos);
  { std::lock_guard<std::mutex> l(mUiMutex); mUiState = next >= 0 ? s.Get() : ""; }   // an older chunk without the string: defaults
  mUiStatePending = true;
  return next >= 0 ? next : pos;
}

// UI thread: the newest meter frame to the face, ~30 per second (OnIdle runs at the host's idle rate)
void STSAcid::OnIdle()
{
  if (mUiStatePending.exchange(false))   // a state was restored while the window is open: the face takes its UI part
  {
    nlohmann::json m; m["t"] = "uiState"; { std::lock_guard<std::mutex> l(mUiMutex); m["json"] = mUiState; }
    SendJson(m.dump(-1, ' ', false, nlohmann::json::error_handler_t::replace));
  }
  const int p = mPublished.load(std::memory_order_acquire);
  if (p < 0 || p == mLastSent) return;
  MeterFrame f = mFrames[p & 1];
  mLastSent = p;
  SendArbitraryMsgFromDelegate(kMsgMeter, (int) sizeof f.d, f.d);
}

#if IPLUG_DSP
static_assert(std::is_same<sample, double>::value, "the engine renders double samples");

void STSAcid::OnReset()
{
  mEngine.setSampleRate(GetSampleRate());
  mBrain.init(GetParam(kSeqon)->Int() == 1);
  mMidiQueue.Resize(GetBlockSize());
  mMidiQueue.Clear();
  mMeterCountdown = 0;
}

void STSAcid::ProcessMidiMsg(const IMidiMsg& msg) { mMidiQueue.Add(msg); }

void STSAcid::ApplyMidi(const IMidiMsg& msg)
{
  switch (msg.StatusMsg())
  {
    case IMidiMsg::kNoteOn: mBrain.noteOn(msg.NoteNumber(), msg.Velocity()); break;
    case IMidiMsg::kNoteOff: mBrain.noteOff(msg.NoteNumber()); break;
    case IMidiMsg::kControlChange:
      if (msg.ControlChangeIdx() == IMidiMsg::kAllNotesOff || (int) msg.ControlChangeIdx() == 120) mBrain.allNotesOff();
      break;
    default: break;
  }
}

// parameters → engine, as the M4L brain forwards them: value × scale to the gen~ Param of the same name
void STSAcid::ReadParams()
{
  AcidSettings S;
  for (int i = 0; i < kStep0; i++)
    if (kAcidParams[i].gen) S.set(kAcidParams[i].gen, GetParam(i)->Value() * kAcidParams[i].scale);
  mEngine.setSettings(S);
  AcidStep steps[16];
  for (int i = 0; i < 16; i++)
  {
    const int b = kStep0 + i * 5;
    steps[i] = { GetParam(b)->Int(), GetParam(b + 1)->Int() - 1, GetParam(b + 2)->Int(), GetParam(b + 3)->Int(), GetParam(b + 4)->Int() };
  }
  mEngine.setPattern(steps);
  const bool seqOn = S.seqon > 0.5;
  if (seqOn != mBrain.seqOn()) mBrain.setSeqOn(seqOn);
}

void STSAcid::ProcessBlock(sample** inputs, sample** outputs, int nFrames)
{
  ReadParams();
  const bool playing = mTimeInfo.mTransportIsRunning;
  const double tempo = mTimeInfo.mTempo > 0 ? mTimeInfo.mTempo : 120.0, ppq0 = mTimeInfo.mPPQPos;
  const double ppqPerSample = tempo / (60.0 * GetSampleRate());
  int pos = 0;
  while (pos < nFrames)
  {
    while (!mMidiQueue.Empty() && mMidiQueue.Peek().mOffset <= pos) { ApplyMidi(mMidiQueue.Peek()); mMidiQueue.Remove(); }
    int end = nFrames;
    if (!mMidiQueue.Empty() && mMidiQueue.Peek().mOffset < nFrames) end = std::max(pos + 1, mMidiQueue.Peek().mOffset);
    mEngine.process(outputs[0] + pos, outputs[1] + pos, end - pos, { playing, ppq0 + pos * ppqPerSample, tempo });
    pos = end;
  }
  mMidiQueue.Flush(nFrames);
  if ((mMeterCountdown -= nFrames) <= 0) { mMeterCountdown += (int) (GetSampleRate() / 30); PublishMeter(mTimeInfo.mTempo > 0 ? mTimeInfo.mTempo : 0); }
}

// audio thread: write the frame the face is not reading, then publish it (no locks, no allocation)
void STSAcid::PublishMeter(double hostTempo)
{
  const int p = mPublished.load(std::memory_order_relaxed), w = p + 1;
  MeterFrame& f = mFrames[w & 1];
  const AcidMeter m = mEngine.meter();
  const float h[12] = { (float) m.fc, (float) m.amp, (float) m.meg, (float) m.acap, (float) m.pitch, (float) m.acc, (float) m.gate, (float) m.fs, (float) m.ntrig, (float) m.step, (float) hostTempo, 0 };   // [10] the host's tempo (the face shows it in HOST)
  for (int i = 0; i < 12; i++) f.d[i] = h[i];
  mEngine.copyScope(f.d + 12, AcidEngine::kScopeLen);
  mPublished.store(w, std::memory_order_release);
}
#endif
