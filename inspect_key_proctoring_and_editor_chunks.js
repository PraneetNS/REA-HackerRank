const fs = require('fs');
const path = require('path');

const base = 'd:/REA/hackerrank-analysis/extracted/hrcdn';

function grepSnippet(filePath, regex, maxHits = 12, radius = 160) {
  if (!fs.existsSync(filePath)) return [];
  const txt = fs.readFileSync(filePath, 'utf8');
  const out = [];
  let m;
  regex.lastIndex = 0;
  while ((m = regex.exec(txt)) !== null && out.length < maxHits) {
    const start = Math.max(0, m.index - radius);
    const end = Math.min(txt.length, m.index + m[0].length + radius);
    out.push({ match: m[0], snippet: txt.slice(start, end).replace(/\s+/g, ' ') });
  }
  return out;
}

const namedTargets = [
  'fcore/assets/static/js/async/hackerrank_desktop_app.932dd11a85.js',
  'fcore/assets/static/js/async/hackerrank_r_test_integrity_settings.195d228e04.js',
  'fcore/assets/static/js/async/hackerrank_r_codeshell_lib.0d38ae1f89.js',
  'fcore/assets/static/js/async/hackerrank_r_asciinema_player.0cecaac571.js',
  'fcore/assets/static/js/async/hackerrank_r_test_configurations.8f112ad50e.js',
  'fcore/assets/static/js/async/hackerrank_r_packet.d56f6ff3ba.js',
];

for (const rel of namedTargets) {
  const full = path.join(base, rel);
  if (!fs.existsSync(full)) { console.log('MISSING:', rel); continue; }
  const txt = fs.readFileSync(full, 'utf8');
  console.log(`\n==================== ${rel} (${txt.length} bytes) ====================`);
  const hits = grepSnippet(full, /proctor|integrity|plagiarism|desktop|perfext|secure_mode|proctor_mode|monaco|vscode|asciinema|codeshell|watermark|screenshot|webcam|tab_proctor|copy_paste|ai_assistant|guarded|unguarded|chakra|download/gi, 10, 140);
  for (const h of hits) console.log(`  [${h.match}] ...${h.snippet}...`);
}
