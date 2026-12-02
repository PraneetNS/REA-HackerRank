# HackerRank Violation Flagging Engine & Hardware / OS-Level Architecture

> **Scope:** How HackerRank correlates raw telemetry into `Medium` and `High` Integrity Summary flags, how it interfaces with browser hardware APIs, how the **HackerRank Desktop App** enforces OS/hardware-level lockdowns, and where the **user-space vs. kernel boundary** sits.

---

## 1. Violation Flagging & Risk Aggregation Pipeline

HackerRank avoids naive single-event auto-disqualification (which causes massive false positives from OS notifications or brief network glitches). Instead, it runs a **multi-signal correlation and severity bucketing pipeline**:

### A. Signal Taxonomy

| Category | Raw Telemetry Signals | Escalation / Flag Trigger |
|---|---|---|
| **Window & Focus** | `visibilitychange`, `window.blur`, `fullscreenchange`, Desktop 500ms focus poll | Repeated exits or prolonged duration outside full-screen/test window; immediately tightens screenshot cadence from **15s → 5s** |
| **Clipboard & Code Injection** | `paste` event byte count, internal vs. external hash mismatch, `Code Playback` jump | Large external paste (blocked in Secure/Proctor/Desktop modes; logged & flagged in Standard Mode) |
| **Behavioral Biometrics (AI Plagiarism ML)** | Inter-keystroke interval (IKI) variance, backspace rate, compile-error progression, time-to-solution | Unnaturally uniform typing velocity (transcribing off a second screen) or zero-error one-shot solution right after focus loss |
| **Deleted-Code Semantics** | Editor deleted-text buffer → **Anthropic Claude** | Detects hidden chat/dictation typed & deleted inside editor (including transliterated regional languages) |
| **Webcam Vision** | **AWS Rekognition** + **Google Gemini** on 5s JPEG frames | `No Face`, `Multiple Faces`, `Different Person`, `Low Liveness / Spoof`, `Foreign Object (Phone/Tablet)` |
| **Screen Vision** | **OpenAI** + **Google Gemini** on 15s/5s full-screen captures | Visible LLM UIs (ChatGPT/Claude), unauthorized IDEs, search/answer sites, messaging/remote-desktop apps |
| **Environment / Hardware** | Multi-monitor API, VM checks, running processes, display sharing | Second monitor attached, AirPlay/Sidecar active, VM/hypervisor detected, blocked app running |
| **Code Similarity (MOSS)** | Tokenized AST / k-gram winnowing across test cohort + web corpus | Exceeds language-specific similarity threshold |

### B. Severity Bucketing & State Machine

```text
[Normal Monitoring State]
  • Webcam: 5s interval | Screenshots: 15s interval | Focus/Paste listeners active
        │
        ├── Minor / Isolated Event (e.g., 1 brief <3s focus drop, small internal paste)
        │     └── Logged to timeline (Low / Informational — no major flag)
        │
        ├── Threshold Breach OR Single Moderate Anomaly
        │     • Repeated short tab switches / brief webcam absence / moderate behavioral anomaly
        │     └── Escalates screenshot cadence to 5s → Tags session: [MEDIUM INTEGRITY RISK]
        │
        └── High-Confidence / Correlated Violation
              • Extended or repeated fullscreen exits + large external paste
              • Multiple faces / mobile phone / spoofed webcam detected
              • Screenshot vision detects ChatGPT / unauthorized IDE / remote desktop
              • High MOSS match OR High AI Plagiarism ML score
              • Deleted-code "Conversation in Editor" detected
              └── Tags session: [HIGH INTEGRITY RISK]
                        │
                        ▼
        [Recruiter Integrity Summary Dashboard]
          • Filterable by High / Medium severity checkboxes
          • Synchronized timeline: Code Playback + Flagged Screenshots + Webcam Frames + MOSS Diffs
          • Human reviewer makes final hiring decision (NO automatic rejection)
```

---

## 2. How HackerRank Accesses Hardware & OS-Level Controls

HackerRank operates at **two distinct technical privilege layers**: Browser Web APIs (Secure & Proctor Modes) and Native User-Space OS APIs (HackerRank Desktop App Mode).

### Layer 1: Browser Hardware & Display APIs (Sandboxed)
Even without installing anything, Chromium browsers (Chrome / Edge) expose powerful hardware-adjacent APIs that HackerRank uses:
1. **Camera & Device Enumeration (`navigator.mediaDevices`):**
   - `getUserMedia({ video: true })` captures live webcam streams.
   - `enumerateDevices()` reveals camera `label` and `deviceId` metadata, helping detect virtual camera drivers (e.g., OBS Virtual Camera, ManyCam) alongside AI liveness checks.
2. **Full-Screen Display Surface Enforcement (`getDisplayMedia`):**
   - Inspects `track.getSettings().displaySurface` to **require `"monitor"` (entire screen)**—rejecting `"window"` or `"browser"` tab-only shares so candidates cannot hide another app outside the shared tab.
   - Listens to `track.onended` so stopping screen share immediately halts/flags the session.
3. **Multi-Monitor Hardware Geometry (`Window Management API`):**
   - Checks `window.screen.isExtended` (boolean indicating >1 physical display) and `await window.getScreenDetails()` (returns array of all attached monitors, resolutions, and coordinates).
   - Also cross-checks `window.outerWidth`/`screen.availWidth` and `window.screenX`/`screenY` to catch off-screen window placement.

### Layer 2: HackerRank Desktop App (OS / Hardware-Level Lockdown)
Browser sandboxes **cannot** list running OS processes, detect hypervisors, wipe the OS clipboard globally, or prevent native OS screenshots. That is why HackerRank ships the **HackerRank Desktop App** (distributed via `download-cdn.perfext.hackerrank.link`, built on **Electron + native OS bindings** for Windows 10/11 and macOS 12+ Intel/Apple Silicon):

| Hardware / OS Control | Windows (Win32 / User-Space APIs) | macOS (Cocoa / CoreGraphics / IOKit) | Effect Enforced |
|---|---|---|---|
| **Block Screenshots & Screen Recording** | `SetWindowDisplayAffinity(hwnd, WDA_EXCLUDEFROMCAPTURE)` (`0x00000011`) | `NSWindow.sharingType = .none` + screen-capture entitlement checks | Test window renders **completely blank/black** in PrintScreen, OBS, Zoom, Discord, and screen-capture tools |
| **Hard Multi-Monitor & Mirroring Block** | `EnumDisplayMonitors`, `GetSystemMetrics(SM_CMONITORS)`, DXGI adapter enumeration | `CGGetActiveDisplayList`, `CGDisplayIsInMirrorSet`, AirPlay / Sidecar display detection | Blocks startup or blacks out secondary screens if >1 display or wireless mirroring is active |
| **Running Process & App Blocker** | `CreateToolhelp32Snapshot` / `EnumProcesses` / `EnumWindows` (checks process names & window titles) | `NSWorkspace.shared.runningApplications` + `CGWindowListCopyWindowInfo` | Detects and requires closing Slack, Discord, Zoom, TeamViewer, AnyDesk, ChatGPT Desktop, and overlay assistants |
| **Virtual Machine / Hypervisor Blocking** | User-space `CPUID` hypervisor bit (`ECX` bit 31), SMBIOS/BIOS strings via WMI (`Win32_ComputerSystem` / `Win32_BIOS` matching `VMware`, `VirtualBox`, `QEMU`, `Hyper-V`), MAC OUI & PCI vendor IDs | `sysctlbyname("kern.hv_vmm_present")`, `IOPlatformExpertDevice` hardware model/serial checks (Parallels, VMware Fusion, UTM) | Refuses to launch inside VMs; Linux is unsupported |
| **Kiosk Mode & 500ms Focus Watchdog** | Electron `kiosk: true`, `alwaysOnTop`, global shortcut suppression, `GetForegroundWindow()` polled every ~500 ms | `NSApplication.PresentationOptions` (hide Dock/MenuBar, disable Cmd+Tab/Mission Control), `NSWorkspace.frontmostApplication` polled every ~500 ms | Prevents switching apps, detects overlay steals within 500 ms |
| **System Clipboard Wiping** | `OpenClipboard` + `EmptyClipboard` (or Electron `clipboard.clear()`) | `NSPasteboard.general.clearContents()` | Wipes clipboard on app launch, focus loss, and test exit |

---

## 3. Crucial Security Boundary: User-Space vs. Ring-0 Kernel

HackerRank's official Windows documentation explicitly states that **no administrator privileges are required** to install and run the HackerRank Desktop App. Architecturally, this tells us something very important:

- **What it IS:** A hardened **user-space (Ring-3)** Electron + native-addon application using standard documented Windows Win32 and macOS Cocoa/CoreGraphics/IOKit APIs.
- **What it is NOT:** It is **not** a Ring-0 kernel-mode anti-cheat driver (like Riot Vanguard or BattlEye). Installing a kernel driver would require admin elevation, EV code-signing certificates, enterprise IT whitelisting (which corporate/university laptops block), and risk BSODs/kernel panics on candidate machines.
- **How HackerRank Compensates for User-Space Limits:** Because user-space OS checks alone can never guarantee 100% hardware-level infallibility (e.g., an external second laptop or phone on the desk), HackerRank intentionally layers **AI Vision (webcam object/gaze/liveness + screen analysis)**, **Behavioral Keystroke ML**, **Deleted-Code LLM checks**, and **Code Playback** on top of the Desktop App—combining prevention with forensic detection.
