# Live Extracted HackerRank Bundles & Assets Report

> **Capture Method:** Passive REA CDP observation (`list_browser_targets` → `inspect_web_page` → `export_web_scripts`) on user-opened tabs at `http://127.0.0.1:9222`, followed by complete Webpack/Rspack/Next.js chunk & embedded asset resolution from `https://hrcdn.net`.
> **Local Extraction Directory:** `d:\REA\hackerrank-analysis\extracted\`

---

## 1. Extraction Totals (Zero Failed Downloads)

| Metric | Value |
|---|---:|
| **Total Extracted Files (`extracted/hrcdn/`)** | **3,053 files** |
| **Total Size on Disk** | **155.08 MB** |
| **JavaScript Chunks (`.js`)** | **2,469** |
| **Stylesheets (`.css`)** | **201** |
| **Fonts (`.woff2`, `.woff`, `.ttf`, `.eot`, `.otf`)** | **284** |
| **Images & Vectors (`.svg`, `.png`, `.jpg`, `.webp`)** | **99** |
| **Initial REA Script Exports (`extracted/{interview-pair,chakra-ai-interviews,work-dashboard}`)** | **225 scripts** (digest-verified manifests) |

### Breakdown by HackerRank Micro-Frontend

| Micro-Frontend | Build Tool / Framework | Extracted Files | Size |
|---|---|---:|---:|
| **`ai-interviews` (Chakra AI Interviews & ADE)** | Next.js Pages Router + Webpack (`_buildManifest.js`, 22 routes) | 1,347 | 56.02 MB |
| **`pair-frontend` (HackerRank Interview / CodePair)** | Next.js App Router + Webpack (`app/pair/[slug]/(interview)`) | 993 | 53.84 MB |
| **`fcore` (HackerRank for Work Platform)** | **Rspack** (`rspackChunkfrontend_core`, 408 async JS + 163 CSS) | 695 | 44.57 MB |
| **Shared Assets (`hackerrank`, `mxGraph`, `community-frontend`, `ckeditor`, `og`, `s3_pub`)** | Static CDN assets & diagrams | 18 | 0.65 MB |

---

## 2. Hard Code Evidence Verified Directly in Extracted Chunks

### A. Proctoring & Integrity Feature Flags (`fcore/assets/static/js/async/hackerrank_r_test_integrity_settings.195d228e04.js`)
Exact shipped toggle constants & test fields:
- `TOGGLE_ML_PLAGIARISM_ANALYSIS` (`AI_PLAGIARISM_DETECTION`)
- `TOGGLE_PROCTORING` (`enable_proctoring`, `IMAGE_PROCTORING`)
- `TOGGLE_ADVANCED_AI_PROCTORING` (`IMAGE_ANALYSIS`)
- `TOGGLE_PHOTO_INDENTIFICATION` (`image_proctoring_mode`, `enable_manual_photo_id`)
- `TOGGLE_SECURE_ASSESSMENT_MODE` (`enable_secure_assessment_mode`, `block_mmd_secure_mode` — Multi-Monitor Detection)
- `TOGGLE_AI_PROCTOR_MODE` (`enable_ai_proctor`, `ai_proctor_frozen_flag`, `enable_live_face_detection`, `enable_candidate_screenshare`)
- `TOGGLE_HACKERRANK_APP_MODE` (`enable_hackerrank_app`)

### B. HackerRank Desktop App Distribution (`fcore/assets/static/js/async/hackerrank_desktop_app.932dd11a85.js`)
Direct CloudFront installer endpoints shipped in the frontend:
- **Windows:** `https://dpl4ab1046dad.cloudfront.net/latest/HackerRank-latest-setup.exe`
- **macOS (Apple Silicon):** `https://dpl4ab1046dad.cloudfront.net/latest/HackerRank-latest-arm64.dmg`
- **macOS (Intel):** `https://dpl4ab1046dad.cloudfront.net/latest/HackerRank-latest.dmg`

### C. Code Editor, VS Code Web, VM Providers & Playback Stack
Verified across `fcore/assets/static/js/async/1432.1f26aa0016.js`, `hackerrank_r_codeshell_lib.0d38ae1f89.js`, `hackerrank_r_asciinema_player.0cecaac571.js`, and `ai-interviews`/`pair-frontend` chunks:
- **Editors & Terminals:** **Monaco Editor** (1,754 refs), **CodeMirror** (313 refs), **Xterm.js** (296 refs), **Asciinema Player** (terminal session replay), **CodeShell** (`hackerrank_r_codeshell_lib`), **mxGraph** (whiteboard/system-design diagrams).
- **Real-Time Collaboration:** **Yjs CRDT**, **Firepad**, **Pusher**, **Socket.IO**.
- **IDE Types & Regional VM Hosts (`1432.1f26aa0016.js`):**
  - `Y.VSCODE` → `*.in-vmprovider.projects.hrcdn.net`, `*.us-vmprovider.projects.hrcdn.net`, `*.vscode-web.hrcdn.net`
  - `Y.VSCODE_WEB` → `*.vscode-web.hrcdn.net`, `*.ironpack-packager.hrcdn.net`, `*.ironpack.hrcdn.net`, `*.skills.hackerrank.com`
  - `Y.DEVOPS_TERMINAL` → Regional VM providers
  - VS Code Web CDN template: `https://www.vscode-web.hrcdn.net/assets/{{hrVariant}}/{{hrReleaseTag}}/{{quality}}/index.html` and `https://www.vscode-web-cdn-fe.hackerrank.link/assets/...`

### D. Agentic Development Environment (ADE) & Chakra AI Stack (`ai-interviews/_next/static/chunks/1f8aec76.0de32d9755112926.js`, `57714-...js`, `147.05bf606398.js`)
- **AI Gateway Host:** `https://platform.ai.hackerrank.com`
- **Capabilities Schema:** `models` (`"default"`, `"open-source"`, `"all"`, `"sample"`), `"enable-claude-codex-cli-proxy-auth"`, **`mcp`**, **`subagents`**
- **UI Modes:** `plan`, `ask`, `agent` with `@mention` targets (`file`, `folder`, `skill`, `command`, `pr`) and live port preview (`ports`)
- **Agent State Machine:** `running` ("Agent working") / `question` ("Awaiting your response") / `review` ("New response — not yet viewed")
- **Shipped LLM Model List (`n8`):**
  - `opus-4-7-1m` ("Opus 4.7 1M"), `claude-opus-4-7` ("Opus 4.7"), `opus-4-6-1m` ("Opus 4.6 1M"), `sonnet-4-6` ("Sonnet 4.6"), `haiku-4-5` ("Haiku 4.5")
  - `gemini-2.5-pro` ("Gemini 2.5 Pro")
  - `gpt-5.5` ("GPT-5.5"), `gpt-5.4` ("GPT-5.4"), `gpt-5.3-codex-spark` ("GPT-5.3-Codex-Spark")
- **Voice / STT Providers (Chakra AI Interviews):** **AssemblyAI** (`57714-be38192024ee68c5.js`) + **Whisper** (`6db77ab7-ed98598d7e292d7c.js`)

---

## 3. Directory Structure Created in `d:\REA\hackerrank-analysis\`

- `extracted/hrcdn/pair-frontend/` — 993 files (all CodePair / Interview JS, CSS, fonts, images)
- `extracted/hrcdn/ai-interviews/` — 1,347 files (all Chakra AI Interview & ADE JS, CSS, fonts, images)
- `extracted/hrcdn/fcore/` — 695 files (all HackerRank for Work Rspack JS, CSS, fonts, images)
- `extracted/interview-pair/`, `extracted/chakra-ai-interviews/`, `extracted/work-dashboard/` — Raw REA `export_web_scripts` exports + digest manifests
- `extracted/asset-inventory.json` — Complete URL manifest of all discovered chunks and assets
- `extracted/bundle-analysis-summary.json` — Automated cross-bundle symbol, API, provider, and host index
- `extracted/key-snippets.txt` — Extracted snippets from desktop app, integrity settings, CodeShell, and Asciinema chunks
