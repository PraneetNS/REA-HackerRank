# HackerRank API Data Flow & Input/Output Token Architecture

> **Transparency Note:** HackerRank routes all AI and proctoring calls server-side (candidates never hold provider API keys, and exact server-side `max_tokens` constants are proprietary). Below, **providers, triggers, and payload types** reflect HackerRank's documented Sub-processor List, AI Feature Terms, and REA-observed endpoints, while **token counts** are concrete engineering estimates derived from standard vision-tile math (OpenAI/Gemini) and code-IDE context budgets.

---

## 1. End-to-End Request Architecture (Zero Direct Client→LLM Calls)

All client surfaces (Browser Monaco IDE, VS Code Web ADE, Electron Desktop App) communicate **only** with HackerRank's AWS-hosted backend (`www.hackerrank.com`, `*.wsp.hackerrank.com`, `*.wss.hackerrank.com`, `s3.amazonaws.com`):

```text
[Client: Browser / VS Code Web / Electron Desktop App]
   ├── Editor deltas, keystrokes, pastes, focus events ──► WebSocket / HTTPS ──► Telemetry Ingestion Service
   ├── Webcam JPEG frames (every ~5s) ───────────────────► Pre-signed S3 / API ─► Vision Proctoring Queue
   ├── Full-screen screenshots (15s → 5s on anomaly) ────► Pre-signed S3 / API ─► Screenshot Analysis Queue
   ├── Deleted code buffers ─────────────────────────────► Async Event Queue ───► Deleted-Code Classifier
   └── In-editor AI Assistant prompts / FIM / Agent ─────► Streaming SSE/WS ────► AI Orchestration Proxy
                                                                                       │
        ┌──────────────────────────────────────┬───────────────────┬───────────────────┴────────────────┐
        ▼                                      ▼                   ▼                                    ▼
[AWS Rekognition]                      [Google Gemini]        [OpenAI GPT]                    [Anthropic Claude]
• Face count / match                   • Webcam liveness      • Full-screen screenshot        • Deleted-code /
• Facial bounding box                  • Foreign objects        vision analysis                 editor-chat detection
• Baseline identity                      (phone/tablet)       • Guarded/Unguarded AI          • Guarded/Unguarded AI
                                       • Screenshot vision      Assistant & Agent               Assistant & Agent
                                       • AI Assistant option  • Inline completions            • Code rubric grading
```

---

## 2. What Gets Sent to Each API (Payload Anatomy)

### Pipeline 1: Webcam Frame Analysis (Every ~5s in Proctor Mode)
- **Trigger:** Timer loop captures `<video>` frame onto offscreen `<canvas>`, compresses to JPEG (typically ~640×480 or 720p, ~30–80 KB), uploads to S3 / API.
- **API 1 — AWS Rekognition (`DetectFaces` / `CompareFaces`):** Non-token CV API. Returns face count, bounding boxes, pose (`Yaw`, `Pitch`, `Roll`), eye/mouth landmarks, and similarity % vs. initial ID photo.
- **API 2 — Google Gemini Vision (sampled or escalated frames):** Sent when checking **image liveness** (spoof/replay detection) or **foreign objects** (phones/tablets).
  - *Payload:* Compressed JPEG frame + compact classification system prompt + JSON schema (`{ phone_detected, spoof_likelihood, anomaly_type, confidence }`).

### Pipeline 2: Adaptive Full-Screen Screenshot Analysis (15s Normal → 5s Escalated)
- **Trigger:** `getDisplayMedia()` video track sampled every 15s (automatically tightened to **every 5s** upon tab-switch, fullscreen exit, or suspicious flag).
- **API — OpenAI Vision / Google Gemini Vision:**
  - *Payload:* Downscaled full-screen JPEG/WebP + fixed classification prompt listing forbidden categories (LLM web UIs like ChatGPT/Claude, unauthorized IDEs, StackOverflow/Google, messaging apps, remote-desktop/screen-recorder indicators) + strict JSON output schema.
  - *Why downscaled + strict JSON?* Keeps per-image vision tokens low (~258–1,105 input tokens depending on resolution/detail mode) and output tokens tiny (~30–120 tokens) so a 60-minute test (240–400 screenshots) costs cents instead of dollars.

### Pipeline 3: Deleted-Code / "Conversation in Code Editor" Classifier
- **Trigger:** Fired when the editor detects significant text typed and subsequently deleted (or periodic batch over deleted-text buffers).
- **API — Anthropic Claude:**
  - *Payload:* System prompt defining editor-conversation/dictation/transliterated-chat detection + extracted deleted text diff fragments + question title/language context.
  - *Output:* Structured classification JSON (`{ is_conversation, reason, excerpt_timestamp, severity }`).

### Pipeline 4: In-Editor AI Assistant (Guarded vs. Unguarded Agent Mode)
- **Guarded Mode Payload:**
  1. Locked **Guarded System Prompt** (policy: syntax/debugging/hints only, never emit complete solutions).
  2. **Problem Statement & Constraints** (cached via prompt caching across turns!).
  3. **Current Editor File + Recent Compiler/Test Error Output** (trimmed around cursor/failing lines).
  4. **Sliding Window Conversation History** (last $N$ turns).
- **Unguarded Agent Mode Payload (ADE / VS Code Web):**
  1. System prompt + optional **Creator Custom System Instructions** + tool definitions (`read_file`, `edit_file`, `list_dir`, `run_terminal`, `plan`).
  2. Repo directory tree + active open files / `@`-referenced files + recent terminal stdout/stderr.
  3. Multi-turn conversation & tool-call results (compacted/summarized as context grows).
- **Inline Code Completions (FIM):**
  - *Payload:* Prefix (~50–150 lines above cursor) + Suffix (~20–50 lines below cursor) + file language/imports. Ultra-low latency, small output cap.

### Pipeline 5: Behavioral AI Plagiarism & Post-Test Evaluation
- **AI Plagiarism ML Model (Internal):** Non-LLM tabular/sequence ML model ingesting numeric telemetry features (IKI variance, paste byte ratio, tab-exit count/duration, time-to-first-pass, compile-error count, MOSS similarity score) — **0 LLM tokens**!
- **Post-Test Rubric / AI Fluency Grading (LLM):** Ingests final git diff, unit test summary, and candidate's AI Assistant prompt transcript to generate structured rubric scores and recruiter takeaways.

---

## 3. Input & Output Token Budget Breakdown (Engineering Estimates)

*Note: Exact internal caps are server-configured by HackerRank and vary by model tier (e.g., Gemini Flash / GPT-4o-mini / Claude Haiku for high-frequency classification vs. Sonnet / GPT-4o / Gemini Pro for Agent Mode). The table below shows realistic production token envelopes per call and per 60-minute assessment:*

| Pipeline | Model Class | Est. Input Tokens / Call | Est. Output Tokens / Call | Calls per 60-Min Test | Est. Total Session Volume |
|---|---|---:|---:|---:|---:|
| **Webcam Face Check** | AWS Rekognition | N/A (CV API) | N/A (JSON bbox) | ~720 frames (every 5s) | Per-image pricing (no LLM tokens) |
| **Webcam Object / Liveness** | Gemini Vision (Flash-tier) | ~400 – 900 *(prompt + 1 image tile)* | ~30 – 80 *(strict JSON)* | ~60 – 240 *(sampled / triggered)* | ~50K – 200K input / ~5K – 15K output |
| **Screenshot Analysis** | OpenAI / Gemini Vision | ~600 – 1,500 *(prompt + 1080p/720p tiles)* | ~40 – 120 *(app labels + severity)* | ~240 (15s) up to ~450 (escalated 5s) | ~180K – 600K input / ~15K – 45K output |
| **Deleted-Code Classifier** | Anthropic Claude (Haiku/Sonnet) | ~500 – 2,500 *(prompt + deleted diffs)* | ~50 – 150 *(JSON verdict)* | ~0 – 15 *(event-triggered only)* | ~5K – 30K input / ~1K – 2K output |
| **AI Assistant (Guarded)** | Claude / GPT / Gemini | ~1,500 – 6,000 *(cached prompt + file + history)* | ~150 – 450 *(concise hint cap)* | ~5 – 20 turns | ~20K – 100K input / ~2K – 8K output |
| **AI Assistant (Unguarded Agent)** | Claude Sonnet / GPT / Gemini Pro | ~8,000 – 60,000+ *(repo context + tools + turns)* | ~400 – 2,500 *(plans / multi-file diffs)* | ~10 – 40 tool turns | ~200K – 1.5M+ input *(heavy prompt caching)* / ~10K – 60K output |
| **Inline Completions (FIM)** | Fast code/small LLM | ~400 – 1,500 *(prefix + suffix)* | ~15 – 120 *(1–8 lines)* | ~30 – 150 triggers | ~25K – 150K input / ~2K – 12K output |
| **Chakra AI Interviewer** | Multimodal / LLM + TTS/STT | ~2,000 – 15,000 *(rolling transcript + live code)* | ~80 – 250 *(spoken turn)* | ~25 – 60 turns | ~150K – 500K input / ~4K – 12K output |

### Key Cost & Latency Optimizations Used in This Architecture
1. **Tiered Vision Routing:** Cheap deterministic CV (**AWS Rekognition**) handles high-frequency 5-second face checks; multimodal LLMs (**Gemini / OpenAI**) are invoked selectively or on downscaled frames with tiny JSON outputs.
2. **Adaptive Sampling (15s → 5s):** Screenshots stay sparse during normal coding and only spike to 5-second cadence when a cheap DOM event (`blur` / `visibilitychange` / `fullscreenchange`) fires.
3. **Prompt Caching:** Static system prompts, problem descriptions, and repo manifests stay invariant across turns, cutting input token cost by 70–90% in Guarded/Agent modes.
4. **Structured Output Schemas:** Proctoring classifiers constrain output to compact JSON enums rather than free-form prose, keeping output token latency under ~500 ms.
