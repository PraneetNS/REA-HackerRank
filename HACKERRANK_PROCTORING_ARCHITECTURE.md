# Technical Architecture Analysis: HackerRank Proctoring & Integrity Stack

> **Workspace Directory:** `d:\REA\hackerrank-analysis\`
> **REA Capture Evidence:** `hackerrank-evidence.json` (`ev_fd6290ec3d319a17aa2cabe5514fd8d9227264480f09360a8da1bd90af54a47f` & `ev_b208f9912738c8359891552fa090bb5f7dbb3ccbb54185a7e57ce0f98d198e1b`)
> **Observation Boundary Note:** Automated headless Chromium hits Akamai Bot Manager (`server: AkamaiGHost`, HTTP `403`) on `www.hackerrank.com/test-v2/sample` and challenge routes after the initial `302` redirect from `/tests/sample` → `/test-v2/sample`. No WAF/anti-bot bypass was attempted. All findings below combine **direct REA HTTP/CSP header observations** with **HackerRank's official Integrity documentation, AI Feature Terms, and Sub-processor disclosures**.

---

## 1. Observed Live Infrastructure (From REA Capture)

Direct REA inspection of `https://www.hackerrank.com/tests/sample` and `https://www.hackerrank.com/challenges/solve-me-first/problem` revealed:

- **Edge / WAF / Bot Protection:** **Akamai** (`server: AkamaiGHost`, `akamai-cache-status: NotCacheable from child`)
- **Application Origin:** **nginx** + **Ruby on Rails** (`x-runtime: 0.018542`, `x-request-id` UUID, `x-download-options: noopen`, `x-frame-options: SAMEORIGIN`)
- **Assessment Engine Routing:** `/tests/sample` → `302` → `/test-v2/sample` (HackerRank Assessment Engine v2)
- **Shipped Domains Observed in Live `Content-Security-Policy-Report-Only` Header:**
  - `*.wsp.hackerrank.com` & `*.wss.hackerrank.com` — WebSocket real-time telemetry, coding session, and proctoring event transport
  - `hrcdn.net` & `www.vscode-web.hrcdn.net` — Primary frontend CDN and hosted **VS Code Web** IDE for project-based assessments
  - `*.private.hackerrank.link` & `download-cdn.perfext.hackerrank.link` — Private test session links and **Desktop App / Performance Extension** binary distribution CDN
  - `media.twiliocdn.com` — **Twilio Video / WebRTC** SDK for live technical interviews (CodePair / Interview)
  - `*.firebaseio.com` & `stats.pusher.com` — Real-time collaborative editor sync & pub-sub events
  - `s3.amazonaws.com` + 4 AWS CloudFront distributions (`d1ka33fs6lvw5x`, `d1ncy0v3du7k5q`, `d2a3h6e71jcifd`, `d2i34c80a0ftze`) — Media/snapshot upload buckets & asset delivery
  - `edge.fullstory.com` / `rs.fullstory.com`, `cdn.auryc.com`, `cdn.amplitude.com`, `js-agent.newrelic.com` — Session telemetry, analytics, and APM

---

## 2. The 4-Tier Proctoring Architecture

HackerRank separates assessment security into progressive enforcement tiers configurable per test:

| Tier | Runtime Environment | Core Controls | AI Vision / LLM Models |
|---|---|---|---|
| **1. Standard / Default** | Standard browser | Passive tab-switch logging, copy-paste tracking, Code Playback, MOSS plagiarism | MOSS only (optional AI Plagiarism) |
| **2. Secure Mode** | Hardened browser sandbox | Forced full-screen, copy-paste blocking, single-monitor check, tab-exit warnings/logging | No webcam/screenshots by default |
| **3. Proctor Mode (AI Add-on)** | Browser + Camera + Full-Screen Share | Everything in Secure Mode + periodic webcam snapshots (every ~5s) + periodic full-screen screenshots (every 15s, escalating to 5s on anomaly) + photo ID check | **AWS Rekognition**, **Google Gemini**, **OpenAI**, **Anthropic Claude**, internal ML |
| **4. Desktop App Mode (AI Add-on)** | Native/Electron lockdown container (Windows 10/11, macOS 12+; Linux & VMs blocked) | Everything in Proctor Mode + OS-level kiosk lock, 500ms focus polling, active process/app blocker, VM/hypervisor block, native screenshot/screen-share block, clipboard wiping, hard multi-monitor block | Full AI + OS telemetry stack |

---

## 3. Exact Proctoring Signals & How Each Is Implemented

### A. Browser & Window Telemetry Layer
1. **Tab & Focus Loss (`Tab Proctoring`):** Listens to DOM Page Visibility & Focus events (`document.visibilitychange`, `window.blur`, `window.focus`, `fullscreenchange`). Logs exact exit timestamps, exit counts, and total time spent outside the assessment window.
2. **Full-Screen Enforcement:** Uses the Fullscreen API (`requestFullscreen()`); exiting full-screen triggers an alert, escalates screenshot frequency, and writes a timeline flag.
3. **Copy-Paste Tracking & Blocking:** Hooks `copy`, `paste`, and `cut` events inside the code editor (Monaco / CodeMirror / VS Code Web). Logs pasted character counts, timestamps, and whether pasted text originated inside or outside the editor; in Secure/Proctor/Desktop modes, blocks external pastes completely.
4. **Multi-Monitor Detection:** Uses Chromium Window Management APIs (`window.getScreenDetails()` / `screen.isExtended`) in browser modes, and OS display enumeration APIs in Desktop App Mode (also catches AirPlay / macOS Sidecar / mirrored displays).
5. **Browser & Extension Hygiene:** Recommends/targets Chromium-based browsers (Chrome/Edge); warns or conflicts when injecting extensions modify the DOM/clipboard/fullscreen state.

### B. Visual & Multimodal AI Proctoring Layer (`Proctor Mode`)
Rather than streaming costly 24/7 raw HD video to human proctors, HackerRank runs an **event-driven snapshot + multi-vendor AI vision pipeline** (explicitly disclosed in HackerRank's AI Feature Terms & Sub-processor List):

| Signal | Capture Mechanism | Exact AI / Tech Provider | What It Detects |
|---|---|---|---|
| **Photo ID Verification** | Pre-test webcam capture (`getUserMedia`, auto-captures after countdown) | Stored on AWS S3 for recruiter comparison + facial baseline | Candidate identity match against government/student ID |
| **Webcam Image Analysis & Face Tracking** | Periodic JPEG frames every **~5 seconds** via `MediaStream` → canvas → HTTPS upload | **Amazon Rekognition** + **Google Gemini** | **No Face** (candidate left), **Multiple Faces** (impersonation/helper), **Different Person** (face mismatch), gaze/head-pose deviation |
| **Image Liveness / Anti-Spoofing** | Frame sequence & liveness checks | **Amazon Rekognition** + **Google Gemini** | Static photos held to camera, video replays, virtual camera spoofing |
| **Foreign Object Detection** | Webcam frames inspected by multimodal vision | **Google Gemini** | Smartphones, tablets, secondary screens, unauthorized physical devices in frame |
| **Adaptive Full-Screen Screenshot Analysis** | Requires entire-screen share (`navigator.mediaDevices.getDisplayMedia`); captures **every 15 seconds**, automatically escalating to **every 5 seconds** when a violation/tab-switch occurs | **OpenAI** + **Google Gemini** | External AI assistants (ChatGPT, Claude, Copilot), unauthorized IDEs, StackOverflow/Google searches, messaging apps, screen-recording/remote-desktop tools |

### C. Code Editor Forensics, Behavioral Biometrics & Plagiarism Layer
HackerRank treats the **process of writing code** as a forensic signal, not just the final submitted source file:

1. **Code Playback (Chronological Timeline Replay):** Captures incremental editor diffs/mutations (keystrokes, insertions, deletions, compile/run events) and reconstructs a scrubbable video-like replay synchronized with focus-loss, paste, and screenshot markers.
2. **Standard Plagiarism Detection (MOSS):** Uses Stanford's **MOSS (Measure of Software Similarity)** algorithm (tokenization + AST/k-gram winnowing) comparing submissions against other candidates and known web solutions with language-specific length thresholds.
3. **Advanced AI Plagiarism Detection (Behavioral ML Model):** Proprietary ML classifier evaluating:
   - **Typing Cadence & Velocity Variance:** Human problem-solving has bursty rhythm (pauses during logic design, fast typing during boilerplate, refactoring/backtracking); uniformly flat typing speed (transcribing from another screen/phone) or sudden massive clean insertions raise risk scores.
   - **Time-to-Solution & Debugging Trajectory:** Solves hard problems in one spotless pass with zero compile/logic errors vs. iterative debugging.
   - **Cross-Signal Correlation:** Linking tab-switches or off-screen gaze directly before clean solution blocks appear.
   - Outputs **High / Medium** suspicion probabilities into the **Integrity Summary**.
4. **Deleted Code / "Conversation in Code Editor" Detection:** Uses **Anthropic Claude** to analyze **deleted text fragments** and rapid type-and-delete cycles inside the code editor—catching candidates who type prompts, chat with a remote helper inside the editor (including transliterated regional languages in English), or paste LLM explanations and then erase them.

### D. OS-Level Lockdown (`HackerRank Desktop App Mode`)
For high-stakes assessments where browser sandboxes are insufficient, HackerRank delivers a lightweight **Electron / native desktop container** (Windows 10/11 without admin rights; macOS 12+ Intel & Apple Silicon; distributed via `download-cdn.perfext.hackerrank.link`):
- **Kiosk & Focus Polling:** Locks window into non-resizable full-screen kiosk and polls OS window focus **every ~500 ms**.
- **Process & Window Scanning:** Enumerates running OS processes and window titles to detect and block/flag messaging apps (Slack, WhatsApp, Discord), video/remote-access tools (Zoom, TeamViewer, AnyDesk), and desktop AI overlay tools.
- **Anti-Capture / Screen-Share Block:** Sets OS display-affinity protection (preventing native screenshots and screen-recording tools so captures render blank) and blocks AirPlay / mirroring.
- **Virtual Machine Block:** Inspects hardware/hypervisor signatures and refuses to launch inside VMs (VirtualBox, VMware, Parallels, WSL/Linux).
- **Clipboard Wiping:** Clears the OS clipboard at launch, on focus-loss events, and on test completion.
- **Strict Single-Display Enforcement:** Blocks startup or blacks out secondary monitors.

### E. Content Security & Live Interview Integrity
- **Question Watermarking & Leak-Protected Skill Bundles:** Embeds traceable watermarks to identify leak sources; continuously monitors the web for leaked questions and automatically rotates compromised questions out of customer test bundles.
- **Interview Integrity Signals (Live CodePair / Interviews):** Runs alongside **Twilio WebRTC** + **Firebase** collaborative editor / **VS Code Web**; groups real-time alerts (window resizes, focus drops, large paste events) into a non-intrusive signal feed for the human interviewer.

---

## 4. Decision Philosophy: Human-in-the-Loop (No Auto-Rejection)

Every proctoring tier funnels signals into a unified **Integrity Summary** (High / Medium risk flags, synchronized Code Playback timeline, annotated webcam/screen snapshots, and plagiarism similarity diffs). HackerRank explicitly positions these as **decision-support evidence for human reviewers** rather than automated disqualification, minimizing false positives (e.g., accidental notification popups, lighting drops, or legitimate library lookups).
