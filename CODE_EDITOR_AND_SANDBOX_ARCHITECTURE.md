# HackerRank Code Editor, IDE & Execution Sandbox Architecture

> **Scope:** How HackerRank builds, manages, executes, and monitors its coding environments across single-file assessments, full-stack/repository projects, and live technical interviews.

---

## 1. The Two-Engine IDE Architecture

HackerRank runs **two distinct browser-based IDE engines** depending on question complexity:

| Dimension | Engine 1: Single-File Coding IDE | Engine 2: Agentic Development Environment (ADE) / Project IDE |
|---|---|---|
| **Use Case** | DSA, Algorithms, SQL, Data Science snippets, timed screening tests | Full-stack apps, Backend APIs, Frontend (React/Angular), DevOps, Multi-file Code Repositories, AI-native projects |
| **Frontend Core** | **Monaco Editor** (the open-source editor engine behind VS Code) | Hosted **VS Code Web** (directly observed in REA CSP header: `www.vscode-web.hrcdn.net`) |
| **Backend Runtime** | Stateless ephemeral judge runners (**AWS EKS / Kubernetes** containers) | Stateful ephemeral dev containers / Linux VMs with **Nix** reproducible environments, full filesystem, terminal, and port forwarding |
| **Real-Time Sync** | WebSocket telemetry (`*.wsp.hackerrank.com`, `*.wss.hackerrank.com`) | WebSockets + **Firebase Realtime DB** (`*.firebaseio.com`) / **Pusher** (`stats.pusher.com`) for live CodePair multi-cursor collaboration |
| **Language Services** | Language Server Protocol (LSP) for IntelliSense, parameter hints, live syntax linting | Full VS Code extension host, multi-file AST indexing, integrated bash/zsh terminal, package managers, live preview |

---

## 2. How the Code Editor Is Managed & Instrumented

Rather than embedding a vanilla `<textarea>` or raw Monaco instance, HackerRank wraps the editor in a **strictly instrumented telemetry harness**:

### A. Editor State & Delta Capture (Code Playback Engine)
1. **Incremental Mutation Stream:** Hooks Monaco's `onDidChangeModelContent(e)` event. Every edit produces a structured delta event:
   - `timestamp_ms` (relative to question start)
   - `range` (`startLine`, `startColumn`, `endLine`, `endColumn`)
   - `text` inserted + `rangeLength` deleted
   - `source` tag (`typing`, `paste`, `undo`, `redo`, `autocomplete`, `ai_inline`, `ai_agent_patch`)
2. **Batched Persistence:** Deltas are buffered locally in memory (e.g., every few seconds or on significant milestones/runs) and flushed over HTTPS/WebSocket to HackerRank's backend (`test-v2` API) + object storage (`s3.amazonaws.com`).
3. **Code Playback Reconstruction:** On the recruiter report side, the playback engine replays the initial starter template plus every recorded delta frame-by-frame—overlaid with vertical timeline markers for:
   - `Compile / Run` executions & test-case pass counts
   - `Paste` bursts (with exact character count)
   - `Tab Switch / Focus Loss` windows
   - `Deleted Code` anomaly flags
   - `AI Assistant` prompts & patches

### B. Clipboard, Selection & Keystroke Monitoring
- **DOM & Editor Hooks:** Intercepts `copy`, `cut`, `paste`, `keydown`, and `contextmenu` events on the editor DOM container and Monaco's clipboard actions.
- **Internal vs. External Paste Attribution:** Tracks a hash/buffer of text copied *from inside* the editor or problem description. When a `paste` event fires:
  - If the pasted content matches the internal buffer → classified as **internal refactor/move** (low risk).
  - If the pasted content does **not** match internal buffers and exceeds character thresholds → classified as **external paste** (logged in Standard Mode; actively prevented via `e.preventDefault()` in Secure/Proctor/Desktop modes).
- **Deleted-Code Buffer ("Conversation in Code Editor"):** Captures deleted text blocks whenever a candidate types substantial text and deletes it before submission. This buffer is forwarded asynchronously to an LLM classifier (**Anthropic Claude**) to detect hidden editor chats, pasted prompts, or transliterated dictation.
- **Keystroke Dynamics / Cadence Metrics:** Computes inter-keystroke intervals (IKI), burst length, backspace/correction ratio, and pause distribution without needing raw OS keyloggers—feeding directly into HackerRank's **Advanced AI Plagiarism Detection** ML model.

### C. CodePair & Live Collaboration Layer
- In live interviews (`CodePair`), Monaco / VS Code Web synchronizes editor buffers across candidate and interviewer via Operational Transformation / CRDT backed by **Firebase (`*.firebaseio.com`)** and HackerRank's WebSocket cluster (`*.wss.hackerrank.com`).
- Supports **multi-cursor presence**, **follower mode** (interviewer viewport follows candidate's cursor/active file), shared integrated terminal, and **Twilio WebRTC (`media.twiliocdn.com`)** audio/video streams.

---

## 3. Code Execution & Automated Grading Engine ("CodeChecker" / Sandboxes)

When a candidate clicks **Run Code** or **Submit**, HackerRank never executes code in the browser (except optional frontend previews):

```text
Browser (Monaco / VS Code Web)
   │  HTTPS POST / WebSocket (code snapshot + language_id + question_id)
   ▼
HackerRank API Gateway (Rails + Microservices on AWS)
   │  Enqueues execution job
   ▼
Containerized Runner Pool (AWS EKS / Kubernetes + Linux Sandboxes)
   ├── Security isolation: unprivileged container, seccomp syscall filter,
   │   disabled outbound internet, read-only rootfs, PID/file-descriptor caps
   ├── Resource limits: strict CPU quota, RAM cgroup cap, wall-clock timeout
   ├── Compilation step (for C++, Java, Go, Rust, TypeScript, etc.)
   └── Test harness execution:
        ├── Sample Test Cases (visible stdout/stderr/diff to candidate)
        └── Hidden Test Cases (run on Submit; edge cases, scale/TLE checks)
   │
   ▼
Grading & Scoring Service
   ├── Deterministic unit test pass/fail & weighted partial scoring
   ├── Performance/complexity bounds (TLE / MLE detection)
   ├── Code quality & rubric evaluation (for repo/ADE tasks)
   └── Triggers async MOSS + AI Plagiarism + Integrity aggregation
```

### Repository / ADE Container Lifecycle
For full-stack and project assessments (`www.vscode-web.hrcdn.net`):
1. **Warm Pool Provisioning:** Ephemeral Linux containers (pre-baked with **Nix** environments/packages so Node, Python, Docker, databases, and compilers boot reproducibly) are assigned to the candidate session.
2. **Workspace Isolation:** The candidate gets a real git repository, filesystem, and terminal connected to VS Code Web over WebSocket (`*.wsp.hackerrank.com`).
3. **Evaluation:** On submit, HackerRank freezes the container/git diff, runs hidden automated test suites (Jest, PyTest, Cypress, JUnit, API integration tests), and archives the git diff + terminal history + AI Assistant transcript for grading.
