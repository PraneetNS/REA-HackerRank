const fs = require('fs');
const path = require('path');

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, out);
    else if (entry.name.endsWith('.js')) out.push(p);
  }
  return out;
}

function parseWebpackChunkMap(code) {
  const urls = new Set();
  // Match webpack chunk maps like {123:"abc123def",...} inside __webpack_require__.u
  // Pattern 1: Next.js webpack runtime: (e=>".../"+(({...})[e]||e)+"."+({...})[e]+".js")
  const mapMatches = [...code.matchAll(/(\{[^{}]*?(?:"[a-f0-9]{8,20}"|'[a-f0-9]{8,20}')[^{}]*?\})/g)];
  const maps = [];
  for (const m of mapMatches) {
    const raw = m[1];
    const pairs = {};
    for (const pm of raw.matchAll(/(?:"([^"]+)"|'([^']+)'|(\d+))\s*:\s*(?:"([^"]+)"|'([^']+)')/g)) {
      const k = pm[1] ?? pm[2] ?? pm[3];
      const v = pm[4] ?? pm[5];
      pairs[k] = v;
    }
    if (Object.keys(pairs).length >= 3) {
      maps.push({ index: m.index, count: Object.keys(pairs).length, pairs, sample: raw.slice(0, 120) });
    }
  }
  return maps;
}

const apps = [
  { name: 'interview-pair', dir: 'd:/REA/hackerrank-analysis/extracted/interview-pair/files', prefix: 'https://hrcdn.net/pair-frontend/_next/' },
  { name: 'chakra-ai-interviews', dir: 'd:/REA/hackerrank-analysis/extracted/chakra-ai-interviews/files', prefix: 'https://hrcdn.net/ai-interviews/_next/' },
  { name: 'work-dashboard', dir: 'd:/REA/hackerrank-analysis/extracted/work-dashboard/files', prefix: 'https://hrcdn.net/fcore/assets/' },
];

for (const app of apps) {
  const jsFiles = walk(app.dir);
  let totalBytes = 0;
  console.log(`\n================ ${app.name} (${jsFiles.length} exported JS files) ================`);
  for (const f of jsFiles) {
    const stat = fs.statSync(f);
    totalBytes += stat.size;
    const code = fs.readFileSync(f, 'utf8');
    const rel = path.relative(app.dir, f);
    if (rel.includes('webpack') || rel.includes('buildManifest') || rel.includes('runtime') || code.includes('.u=') || code.includes('__webpack_require__.u')) {
      const maps = parseWebpackChunkMap(code);
      console.log(`  [RUNTIME/MANIFEST] ${rel} (${stat.size} B) -> ${maps.length} chunk maps`);
      for (const mp of maps) {
        console.log(`     map entries=${mp.count} sample=${mp.sample}`);
      }
      // Also print the __webpack_require__.u function body if present
      const uIdx = code.indexOf('.u=');
      if (uIdx !== -1) {
        console.log('     .u= snippet:', code.slice(uIdx, uIdx + 400).replace(/\n/g, ' '));
      }
      if (rel.includes('buildManifest')) {
        console.log('     buildManifest:', code.slice(0, 800).replace(/\n/g, ' '));
      }
    }
  }
  console.log(`  Total exported JS size: ${(totalBytes / 1048576).toFixed(2)} MB`);
}

// Check resources from scratch inspect_web_page captures
console.log('\n================ CAPTURED RESOURCES (CSS/IMG/FONT/ETC) ================');
const scratch = 'C:/Users/savan/.gemini/antigravity/brain/c846f47c-f0c1-46a1-949e-06e673d5a9e8/scratch';
for (const tag of ['interview-pair', 'chakra-ai-interviews', 'work-dashboard']) {
  const r = JSON.parse(fs.readFileSync(`${scratch}/${tag}.json`, 'utf8'));
  const res = r.normalized_result?.resources || [];
  const byType = {};
  const assetUrls = [];
  for (const item of res) {
    const t = item.type || item.resource_type || item.initiator_type || 'other';
    byType[t] = (byType[t] || 0) + 1;
    if (item.url && item.url.startsWith('https://hrcdn.net/')) assetUrls.push(item.url);
  }
  console.log(`  ${tag}: total=${res.length}, hrcdn=${assetUrls.length}, types=`, byType);
  console.log('    sample hrcdn resources:', assetUrls.slice(0, 8));
}
