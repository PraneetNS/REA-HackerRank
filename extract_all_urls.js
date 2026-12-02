const fs = require('fs');
const path = require('path');
const vm = require('vm');

function findFile(dir, match) {
  if (!fs.existsSync(dir)) return null;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { const r = findFile(p, match); if (r) return r; }
    else if (match(e.name)) return p;
  }
  return null;
}

function extractWebpackUrls(filePath, publicPathOverride) {
  const code = fs.readFileSync(filePath, 'utf8');
  const pMatch = code.match(/\w\.p="([^"]*)"/);
  const pub = publicPathOverride || (pMatch ? pMatch[1] : '');

  // Evaluate webpack .u and .miniCssF / .k functions safely by parsing their expression
  const jsUrls = new Set();
  const cssUrls = new Set();

  // Extract .u=e=>... up to ,r.miniCssF or ,n.miniCssF or ,e.g or ;
  // Find all chunk IDs mentioned in the file first (including scientific notation like 24e3)
  const allIds = new Set();
  for (const m of code.matchAll(/(\d+(?:e\d+)?)===[a-z]|[a-z]===(\d+(?:e\d+)?)/g)) {
    allIds.add(Number(m[1] || m[2]));
  }
  for (const m of code.matchAll(/(?:^|[{,])(\d+(?:e\d+)?):"[^"]+"/g)) {
    allIds.add(Number(m[1]));
  }

  // Find .u= function (any single-letter param)
  const uMatch = code.match(/\.u=([a-z]=>[^;]+?)(?:,\w\.miniCssF=|,\w\.k=|,\w\.g=|,\w\.o=)/);
  if (uMatch) {
    try {
      const fn = vm.runInNewContext(`(${uMatch[1]})`);
      for (const id of allIds) {
        try {
          const res = fn(id);
          if (res && !res.includes('undefined') && res.endsWith('.js')) {
            jsUrls.add(pub + res);
          }
        } catch {}
      }
    } catch (err) {
      console.error('Failed eval .u in', path.basename(filePath), err.message);
    }
  } else {
    console.log('No .u match in', path.basename(filePath), 'snippet:', code.slice(code.indexOf('.u='), code.indexOf('.u=') + 200));
  }

  // Find .miniCssF= or .k= function (CSS chunks, any single-letter param)
  const cssMatch = code.match(/\.(?:miniCssF|k)=([a-z]=>[^;]+?)(?:,\w\.g=|,\w\.o=|,\w\.u=|,\w\.l=|,\w\.h=)/);
  if (cssMatch) {
    try {
      const fn = vm.runInNewContext(`(${cssMatch[1]})`);
      for (const id of allIds) {
        try {
          const res = fn(id);
          if (res && !res.includes('undefined') && res.endsWith('.css')) {
            cssUrls.add(pub + res);
          }
        } catch {}
      }
    } catch (err) {
      console.error('Failed eval css in', path.basename(filePath), err.message);
    }
  }

  return { pub, jsUrls: [...jsUrls], cssUrls: [...cssUrls], idCount: allIds.size };
}

const pfFile = findFile('d:/REA/hackerrank-analysis/extracted/interview-pair/files', n => n.startsWith('webpack-'));
const aiFile = findFile('d:/REA/hackerrank-analysis/extracted/chakra-ai-interviews/files', n => n.startsWith('webpack-'));
const aiManifestFile = findFile('d:/REA/hackerrank-analysis/extracted/chakra-ai-interviews/files', n => n.includes('buildManifest'));
const fcFile = findFile('d:/REA/hackerrank-analysis/extracted/work-dashboard/files', n => n.startsWith('hackerrank_r_client.'));

const pf = extractWebpackUrls(pfFile, 'https://hrcdn.net/pair-frontend/_next/');
const ai = extractWebpackUrls(aiFile, 'https://hrcdn.net/ai-interviews/_next/');
const fc = extractWebpackUrls(fcFile, 'https://hrcdn.net/fcore/assets/');

// Parse ai-interviews _buildManifest.js
const aiManifestUrls = new Set();
if (aiManifestFile) {
  const mCode = fs.readFileSync(aiManifestFile, 'utf8');
  const sandbox = { self: {} };
  try {
    vm.runInNewContext(mCode, sandbox);
    const bm = sandbox.self.__BUILD_MANIFEST;
    for (const [route, files] of Object.entries(bm || {})) {
      if (Array.isArray(files)) {
        for (const f of files) {
          if (typeof f === 'string' && f.startsWith('static/')) {
            aiManifestUrls.add('https://hrcdn.net/ai-interviews/_next/' + f);
          }
        }
      }
    }
    console.log('AI-Interviews _buildManifest routes:', Object.keys(bm || {}));
  } catch (e) {
    console.error('buildManifest eval error:', e.message);
  }
}

// Collect all captured resource URLs (CSS, fonts, images, scripts) from scratch JSONs
const scratch = 'C:/Users/savan/.gemini/antigravity/brain/c846f47c-f0c1-46a1-949e-06e673d5a9e8/scratch';
const capturedAssets = new Set();
const capturedScripts = new Set();
for (const tag of ['interview-pair', 'chakra-ai-interviews', 'work-dashboard']) {
  const r = JSON.parse(fs.readFileSync(`${scratch}/${tag}.json`, 'utf8'));
  for (const res of (r.normalized_result?.resources || [])) {
    if (!res.url || !res.url.startsWith('https://hrcdn.net/')) continue;
    if (res.url.endsWith('.js')) capturedScripts.add(res.url);
    else capturedAssets.add(res.url);
  }
}

const inventory = {
  pair_frontend: { js: pf.jsUrls, css: pf.cssUrls },
  ai_interviews: { js: [...new Set([...ai.jsUrls, ...[...aiManifestUrls].filter(u => u.endsWith('.js'))])], css: [...new Set([...ai.cssUrls, ...[...aiManifestUrls].filter(u => u.endsWith('.css'))])] },
  fcore_work: { js: fc.jsUrls, css: fc.cssUrls },
  captured_extra_scripts: [...capturedScripts],
  captured_static_assets: [...capturedAssets]
};

fs.writeFileSync('d:/REA/hackerrank-analysis/extracted/asset-inventory.json', JSON.stringify(inventory, null, 2));

console.log('\n=== FULL DISCOVERED INVENTORY ===');
console.log('pair-frontend:  JS =', inventory.pair_frontend.js.length, '| CSS =', inventory.pair_frontend.css.length);
console.log('ai-interviews:  JS =', inventory.ai_interviews.js.length, '| CSS =', inventory.ai_interviews.css.length);
console.log('fcore (work):   JS =', inventory.fcore_work.js.length, '| CSS =', inventory.fcore_work.css.length);
console.log('captured extra: JS =', inventory.captured_extra_scripts.length, '| Assets (fonts/img/css) =', inventory.captured_static_assets.length);
console.log('\nSample fcore named JS chunks:');
console.log(inventory.fcore_work.js.filter(u => u.includes('hackerrank_')).slice(0, 40));
