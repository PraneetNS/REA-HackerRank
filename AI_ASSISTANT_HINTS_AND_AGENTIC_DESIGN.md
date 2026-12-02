# HackerRank In-Editor AI Guidance, Hint Levels & Agentic Architecture

> **Scope:** How HackerRank's built-in AI Assistant works inside the code editor, how much guidance/hints it gives, how **Chakra** (the AI Interviewer) operates, and a strict engineering breakdown of what is **agentic** vs. **non-agentic**.

---

## 1. How Much Guidance Does the In-Editor AI Give? (The 2-Mode System)

HackerRank explicitly separates in-editor AI guidance into **two employer-configurable modes** (part of the AI Add-on for Screen and Interview):

### Mode A: Guarded Mode (Default for Timed / Single-File Coding Tests)
Designed to provide **calibrated hints without solving the problem**:

| Allowed Guidance (Hint Level) | Explicitly Blocked by System Guardrails |
|---|---|
| Language syntax reminders (e.g., Python dict methods, C++ STL signatures) | Generating complete or near-complete problem solutions |
| Explaining compiler / runtime error messages | Writing core algorithmic logic that directly solves the prompt |
| IDE / platform navigation help | Outputting copy-pasteable passing code blocks |
| High-level conceptual nudges (e.g., *"Consider how you can avoid nested loops using a hash map"*) | Circumventing hidden test cases |

- **How Guarded Mode Enforces the Hint Ceiling:**
  - The candidate **never talks directly** to OpenAI/Anthropic/Gemini; every message routes through HackerRank's backend orchestration layer.
  - HackerRank injects a locked **system prompt** containing: (1) strict non-solution policy instructions, (2) the problem statement and constraints, and (3) the candidate's current code snapshot / error output.
  - Because the model is constrained to Socratic/syntax/debugging assistance, even if a candidate asks *"Give me the full solution"*, the guarded system prompt refuses and redirects to conceptual hints.

### Mode B: Unguarded Mode (Used in Project / Repository ADE & Live Interviews)
Designed to mirror **real-world AI-assisted software engineering** (like Cursor or GitHub Copilot), where candidates are judged on **AI fluency + architectural verification** rather than memorizing syntax. It exposes **four distinct sub-modes**:

1. **Plan Mode (Read-Only Architectural Guidance):**
   - Inspects the repository and problem requirements, asks clarifying questions, and outputs a structured Markdown implementation plan (requirements, edge cases, architecture)—**without editing any files**.
2. **Ask Mode (File-Aware Q&A):**
   - Context-aware chat over workspace files, terminal errors, and documentation.
3. **Agent Mode (Multi-Step Autonomous Coding Loop):**
   - Multi-turn agentic loop capable of reading repository files, proposing multi-file diffs/patches, explaining logic, and executing terminal/test commands inside the sandbox (**requiring candidate confirmation on tool calls**).
4. **Inline Code Completions:**
   - Real-time Fill-in-the-Middle (FIM) ghost-text suggestions directly inside Monaco / VS Code Web as the candidate types.

- **Model Selection & Custom System Prompts:**
  - Enterprise configurations allow switching across foundation models (**Anthropic Claude**, **OpenAI GPT**, **Google Gemini**).
  - For Frontend, Backend, Full-Stack, Mobile, and GenAI questions, **test creators can author custom system instructions** to tune how strict or permissive the assistant behaves for a specific role.
- **Full Auditability & AI Fluency Grading:**
  - Every prompt, model response, accepted diff, and tool call is logged in real time and attached to the recruiter report.
  - Recruiters (and HackerRank's evaluation layer) assess **how** the candidate used AI: problem decomposition, prompt specificity, catching AI hallucinations/bugs, and validating with tests.

---

## 2. Chakra: HackerRank's Agentic AI Interviewer

Beyond passive screening tests, HackerRank deploys **Chakra**, an autonomous AI technical interviewer:

- **Multimodal Live Loop:** Conducts automated first-round interviews over voice/video while sharing the live coding workspace (Monaco / ADE).
- **Adaptive Probing:** Reads the candidate's live code changes and verbal explanations, dynamically branching follow-up questions (e.g., probing time/space complexity, asking *"Why did you choose a min-heap here?"*, or introducing a new scaling constraint).
- **Progressive Hint Ladder:** When a candidate stalls, Chakra gives tiered nudges rather than immediately spoiling the answer—while recording that a hint was required against the scoring rubric.
- **Structured Rubric Evaluation:** Scores technical correctness, communication clarity, system-design depth, and **AI fluency** inside ADE tasks.

---

## 3. Verdict: Is HackerRank Agentic?

The accurate engineering answer is **hybrid**—different subsystems use completely different architectures:

| Subsystem | Agentic? | Actual Architecture |
|---|---|---|
| **Proctoring & Plagiarism Engine** | **No** (Deterministic Event Pipeline) | Event-driven triggers (timers, DOM focus, paste, submit) → specialized single-shot classifiers (AWS Rekognition, Gemini Vision, OpenAI Vision, Claude deleted-code classifier, MOSS, behavioral ML) → deterministic rule-based aggregation into `Medium` / `High` Integrity Summary. **Why not agentic?** Proctoring needs deterministic latency, bounded cost, reproducible audit trails, and zero hallucinated autonomous disqualifications. |
| **In-Editor AI Assistant (Guarded Mode)** | **No** (Constrained Single-Turn / Multi-Turn RAG Chat) | Fixed system prompt + current file/error context → single LLM completion enforcing hint-only guardrails. No autonomous file-editing or shell tools. |
| **In-Editor AI Assistant (Unguarded Agent Mode in ADE)** | **Yes** (Human-in-the-Loop Coding Agent) | Multi-step tool-calling agent inside the VS Code Web sandbox (`read_file`, `edit_file`/patch, `run_terminal`, `plan`) with user confirmation gates and full prompt/tool audit logging. |
| **Chakra (AI Interviewer)** | **Yes** (Stateful Goal-Driven Conversational Agent) | Stateful interview state machine + voice/text turn manager + live workspace observer + adaptive questioning/hint policy + post-interview rubric evaluator. |
