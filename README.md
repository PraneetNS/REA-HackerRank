# REA-HackerRank

Technical architecture analysis of **HackerRank's proctoring and assessment integrity stack**, combining live HTTP/CSP evidence captured with REA and HackerRank's official Integrity & AI Feature disclosures.

## Contents

- [`HACKERRANK_PROCTORING_ARCHITECTURE.md`](./HACKERRANK_PROCTORING_ARCHITECTURE.md) — Complete technical report covering observed live infrastructure, the 4-tier proctoring stack (Standard, Secure Mode, Proctor Mode, Desktop App Mode), browser/DOM telemetry, multi-vendor AI vision/LLM pipelines (AWS Rekognition, Google Gemini, OpenAI, Anthropic Claude), MOSS + behavioral ML plagiarism detection, Code Playback, and OS-level lockdown controls.
- [`hackerrank-evidence.json`](./hackerrank-evidence.json) — Filtered REA capture evidence records for `https://www.hackerrank.com/tests/sample` (`302` → `/test-v2/sample`) and `https://www.hackerrank.com/challenges/solve-me-first/problem`.
