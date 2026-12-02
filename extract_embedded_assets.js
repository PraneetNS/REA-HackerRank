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

const files = walk(rootDir);
const assetUrls = new Set();

const rxAbs = /https:\/\/hrcdn\.net\/[a-zA-Z0-9_./%-]+\.(?:png|jpg|jpeg|webp|svg|gif|ico|woff2?|ttf|eot|otf|wasm|mp3|mp4|webm|lottie|json|css)/gi;
const rxNextMedia = /static\/(?:media|assets)\/[a-zA-Z0-9_./%-]+\.(?:png|jpg|jpeg|webp|svg|gif|ico|woff2?|ttf|eot|otf|wasm|mp3|mp4|webm|json)/gi;

for (const f of files) {
  const ext = path.extname(f).toLowerCase();
  if (ext !== '.js' && ext !== '.css') continue;
  const txt = fs.readFileSync(f, 'utf8');
  const rel = path.relative(rootDir, f).replace(/\\/g, '/');
  const app = rel.split('/')[0];

  for (const m of txt.matchAll(rxAbs)) assetUrls.add(m[0]);
  for (const m of txt.matchAll(rxNextMedia)) {
    if (app === 'pair-frontend') assetUrls.add('https://hrcdn.net/pair-frontend/_next/' + m[0]);
    else if (app === 'ai-interviews') assetUrls.add('https://hrcdn.net/ai-interviews/_next/' + m[0]);
    else if (app === 'fcore') assetUrls.add('https://hrcdn.net/fcore/assets/' + m[0]);
  }
}

console.log('Embedded asset URLs discovered across JS/CSS:', assetUrls.size);
const tasks = [];
for (const url of assetUrls) {
  let u;
  try { u = new URL(url); } catch { continue; }
  const safePath = decodeURIComponent(u.pathname).replace(/^\/+/, '').replace(/[<>:"|?*]/g, '_');
  const dest = path.join(rootDir, safePath);
  if (!fs.existsSync(dest)) tasks.push({ url, dest });
}
console.log('New embedded assets to download:', tasks.length);

(async () => {
  let i = 0, ok = 0, fail = 0, bytes = 0;
  async function worker() {
    while (i < tasks.length) {
      const t = tasks[i++];
      try {
        const res = await fetch(t.url);
        if (!res.ok) { fail++; continue; }
        const buf = Buffer.from(await res.arrayBuffer());
        fs.mkdirSync(path.dirname(t.dest), { recursive: true });
        fs.writeFileSync(t.dest, buf);
        ok++; bytes += buf.length;
      } catch { fail++; }
    }
  }
  await Promise.all(Array.from({ length: 20 }, () => worker()));
  console.log(`Embedded assets done: ok=${ok} fail=${fail} | ${(bytes / 1048576).toFixed(2)} MB`);
})();
