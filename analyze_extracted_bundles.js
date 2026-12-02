const fs = require('fs');
const path = require('path');

const rootDir = 'd:/REA/hackerrank-analysis/extracted/hrcdn';

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const allFiles = walk(rootDir);
const byExt = {};
const byApp = {};
let totalBytes = 0;

const patterns = {
  proctoring_apis: /\b(getScreenDetails|isExtended|getDisplayMedia|visibilitychange|fullscreenchange|requestFullscreen|webkitRequestFullscreen|clipboard|readText|writeText|onpaste|oncopy|tab_proctor|image_proctor|proctor_mode|proctorMode|secure_mode|secureMode|desktop_app|desktopApp|perfext)\b/g,
  integrity_signals: /\b(integrity_summary|integritySummary|suspicious_activity|suspiciousActivity|plagiarism|moss|code_playback|codePlayback|asciinema|conversation_in_editor|deleted_code|watermark|multiple_faces|no_face|foreign_object|face_liveness|tab_switch|tabSwitch|fullscreen_exit|fullscreenExit|multi_monitor|multiMonitor)\b/gi,
  ai_assistant_modes: /\b(guarded_mode|guardedMode|unguarded_mode|unguardedMode|agent_mode|agentMode|plan_mode|planMode|ask_mode|askMode|ai_assistant|aiAssistant|ai_fluency|aiFluency|chakra|inline_completion|inlineCompletion|system_instruction|systemInstruction|max_tokens|maxTokens|token_limit|tokenLimit|prompt_limit|promptLimit|hint_level|hintLevel)\b/gi,
  editor_and_rtc: /\b(monaco-editor|monaco\.editor|vscode-web|firepad|y-websocket|yjs|codemirror|xterm|livekit|twilio-video|agora|daily-co|pusher|socket\.io|codeshell|codepair)\b/gi,
  ai_providers: /\b(anthropic|claude|openai|gpt-4|gpt-5|gemini|rekognition|bedrock|vertex|deepgram|elevenlabs|cartesia|assemblyai|whisper)\b/gi,
  api_endpoints: /["'`](\/(?:rest|x\/api|api|v\d+|pair|ai-interviews|interviews|tests|proctor|integrity|assistant|copilot|chakra|sandbox|codeshell)[a-zA-Z0-9_/:.\-${}?=&]*)["'`]/g,
  ws_urls: /wss?:\/\/[a-zA-Z0-9._:/?=&%-]+/g,
  external_hosts: /https:\/\/[a-zA-Z0-9.-]+\.(?:hackerrank\.(?:com|net|io|link)|hrcdn\.net|cloudfront\.net|amazonaws\.com|livekit\.cloud|twilio\.com|twiliocdn\.com|firebaseio\.com|pusher\.com|deepgram\.com|elevenlabs\.io|anthropic\.com|openai\.com|googleapis\.com)/g,
};

const hits = {};
for (const k of Object.keys(patterns)) hits[k] = new Map();

// Also collect exact files for key named modules
const keyNamedFiles = [];

for (const f of allFiles) {
  const stat = fs.statSync(f);
  totalBytes += stat.size;
  const ext = path.extname(f).toLowerCase() || '(none)';
  byExt[ext] = (byExt[ext] || 0) + 1;
  const rel = path.relative(rootDir, f).replace(/\\/g, '/');
  const app = rel.split('/')[0];
  byApp[app] = byApp[app] || { count: 0, bytes: 0 };
  byApp[app].count++;
  byApp[app].bytes += stat.size;

  if (/(desktop_app|integrity|asciinema|codeshell|proctor|chakra|interview|playback|plagiarism|assistant)/i.test(path.basename(f))) {
    keyNamedFiles.push({ rel, bytes: stat.size });
  }

  if (ext !== '.js') continue;
  const code = fs.readFileSync(f, 'utf8');

  for (const [cat, rx] of Object.entries(patterns)) {
    rx.lastIndex = 0;
    let m;
    while ((m = rx.exec(code)) !== null) {
      const val = (m[1] || m[0]).slice(0, 140);
      const entry = hits[cat].get(val) || { count: 0, files: new Set() };
      entry.count++;
      if (entry.files.size < 5) entry.files.add(rel);
      hits[cat].set(val, entry);
    }
  }
}

const summary = {
  total_files: allFiles.length,
  total_mb: Number((totalBytes / 1048576).toFixed(2)),
  by_extension: byExt,
  by_app: Object.fromEntries(Object.entries(byApp).map(([k, v]) => [k, { count: v.count, mb: Number((v.bytes / 1048576).toFixed(2)) }])),
  key_named_files: keyNamedFiles.sort((a, b) => b.bytes - a.bytes),
  findings: {}
};

for (const [cat, map] of Object.entries(hits)) {
  summary.findings[cat] = [...map.entries()]
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 80)
    .map(([term, info]) => ({ term, count: info.count, sample_files: [...info.files] }));
}

fs.writeFileSync('d:/REA/hackerrank-analysis/extracted/bundle-analysis-summary.json', JSON.stringify(summary, null, 2));
console.log('Total files:', summary.total_files, '| Total MB:', summary.total_mb);
console.log('By extension:', summary.by_extension);
console.log('By app:', summary.by_app);
console.log('\nKey named files:', keyNamedFiles.length);
for (const kf of keyNamedFiles.slice(0, 25)) console.log(' ', kf.bytes, kf.rel);
for (const cat of ['proctoring_apis', 'integrity_signals', 'ai_assistant_modes', 'editor_and_rtc', 'ai_providers', 'external_hosts']) {
  console.log(`\n=== TOP ${cat} ===`);
  for (const item of summary.findings[cat].slice(0, 20)) {
    console.log(`  [${item.count}] ${item.term}  (${item.sample_files[0]})`);
  }
}
