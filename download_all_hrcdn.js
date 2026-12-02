const fs = require('fs');
const path = require('path');

const invPath = 'd:/REA/hackerrank-analysis/extracted/asset-inventory.json';
const inv = JSON.parse(fs.readFileSync(invPath, 'utf8'));

const tasks = [];
const seen = new Set();

function addUrl(url, outDir) {
  if (!url || seen.has(url)) return;
  seen.add(url);
  let u;
  try { u = new URL(url); } catch { return; }
  // Preserve relative path under outDir cleanly
  const safePath = decodeURIComponent(u.pathname)
    .replace(/^\/+/, '')
    .replace(/[<>:"|?*]/g, '_');
  tasks.push({ url, dest: path.join(outDir, safePath) });
}

const base = 'd:/REA/hackerrank-analysis/extracted/hrcdn';
for (const u of inv.pair_frontend.js) addUrl(u, base);
for (const u of inv.pair_frontend.css) addUrl(u, base);
for (const u of inv.ai_interviews.js) addUrl(u, base);
for (const u of inv.ai_interviews.css) addUrl(u, base);
for (const u of inv.fcore_work.js) addUrl(u, base);
for (const u of inv.fcore_work.css) addUrl(u, base);
for (const u of inv.captured_extra_scripts) addUrl(u, base);
for (const u of inv.captured_static_assets) addUrl(u, base);

console.log(`Total unique hrcdn.net files to fetch: ${tasks.length}`);

const CONCURRENCY = 20;
let idx = 0;
let ok = 0;
let skipped = 0;
let failed = 0;
let totalBytes = 0;
const failures = [];

async function worker() {
  while (idx < tasks.length) {
    const t = tasks[idx++];
    if (fs.existsSync(t.dest) && fs.statSync(t.dest).size > 0) {
      skipped++;
      totalBytes += fs.statSync(t.dest).size;
      continue;
    }
    try {
      const res = await fetch(t.url);
      if (!res.ok) {
        failed++;
        failures.push({ url: t.url, status: res.status });
        continue;
      }
      const buf = Buffer.from(await res.arrayBuffer());
      fs.mkdirSync(path.dirname(t.dest), { recursive: true });
      fs.writeFileSync(t.dest, buf);
      ok++;
      totalBytes += buf.length;
    } catch (err) {
      failed++;
      failures.push({ url: t.url, error: err.message });
    }
    const done = ok + skipped + failed;
    if (done % 200 === 0 || done === tasks.length) {
      console.log(`Progress: ${done}/${tasks.length} | ok=${ok} skipped=${skipped} failed=${failed} | ${(totalBytes / 1048576).toFixed(2)} MB`);
    }
  }
}

(async () => {
  const start = Date.now();
  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
  const elapsed = ((Date.now() - start) / 1000).toFixed(1);
  console.log(`\nDONE in ${elapsed}s | ok=${ok} skipped=${skipped} failed=${failed} | Total=${(totalBytes / 1048576).toFixed(2)} MB`);
  if (failures.length) {
    fs.writeFileSync('d:/REA/hackerrank-analysis/extracted/download-failures.json', JSON.stringify(failures, null, 2));
    console.log('Sample failures:', failures.slice(0, 10));
  }
})();
