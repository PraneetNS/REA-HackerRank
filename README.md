# REA-HackerRank

Technical reverse-engineering and architectural analysis of **HackerRank's Assessment, Code Editor, Proctoring, AI Assistant, and Integrity Stack**, combining live HTTP/CSP evidence captured with REA and HackerRank's official Integrity, Sub-processor, and AI Feature disclosures.

## Repository Contents

| File | What It Covers |
|---|---|
| [`HACKERRANK_PROCTORING_ARCHITECTURE.md`](./HACKERRANK_PROCTORING_ARCHITECTURE.md) | Master overview: live REA-observed infrastructure (`Akamai`, `nginx`/`Rails`, `test-v2`, CSP domains), the 4-tier proctoring stack (Standard, Secure, Proctor, Desktop App), and human-in-the-loop Integrity Summary. |
| [`CODE_EDITOR_AND_SANDBOX_ARCHITECTURE.md`](./CODE_EDITOR_AND_SANDBOX_ARCHITECTURE.md) | Deep dive into HackerRank's two IDE engines (**Monaco Editor** & hosted **VS Code Web** `www.vscode-web.hrcdn.net`), CodePair collaboration (`Firebase`/`WebSockets`/`Twilio`), ephemeral **AWS EKS + Nix** sandboxes, CodeChecker grading, and delta/Code Playback instrumentation. |
| [`AI_ASSISTANT_HINTS_AND_AGENTIC_DESIGN.md`](./AI_ASSISTANT_HINTS_AND_AGENTIC_DESIGN.md) | In-editor AI Assistant (**Guarded Mode** hint ceilings vs. **Unguarded Mode**: Plan, Ask, Agent, Inline Completions), **Chakra** (Agentic AI Interviewer), AI Fluency grading, and which subsystems are agentic vs. deterministic workflows. |
| [`API_PIPELINE_AND_TOKEN_ARCHITECTURE.md`](./API_PIPELINE_AND_TOKEN_ARCHITECTURE.md) | End-to-end API data flows to **AWS Rekognition**, **Google Gemini**, **OpenAI**, **Anthropic Claude**, and internal ML models, plus per-call and per-session input/output token budget engineering estimates. |
| [`VIOLATION_FLAGGING_AND_HARDWARE_LEVEL.md`](./VIOLATION_FLAGGING_AND_HARDWARE_LEVEL.md) | Multi-signal violation state machine (`Medium` / `High` severity rules), browser hardware APIs (`getScreenDetails`, `getDisplayMedia`, `getUserMedia`), Electron Desktop App OS/hardware APIs (`WDA_EXCLUDEFROMCAPTURE`, `NSWindow.sharingType`, VM detection, 500ms focus polling), and the user-space vs. Ring-0 kernel boundary. |
| [`EXTRACTED_LIVE_BUNDLES_REPORT.md`](./EXTRACTED_LIVE_BUNDLES_REPORT.md) | Complete live extraction report across **3,053 shipped production files (155.08 MB)** from `pair-frontend`, `ai-interviews` (Chakra), and `fcore` (Work)—verifying exact ADE models (`Opus 4.7 1M`, `GPT-5.5`, `Gemini 2.5 Pro`), `mcp`/`subagents` flags, Desktop App installer URLs, regional VM/Ironpack/VS Code Web hosts, and exact proctoring feature flags. |
| [`hackerrank-evidence.json`](./hackerrank-evidence.json) | Filtered REA capture evidence records for `https://www.hackerrank.com/tests/sample` (`302` → `/test-v2/sample`) and `https://www.hackerrank.com/challenges/solve-me-first/problem`. |
