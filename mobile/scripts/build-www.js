// Copies the website (repo root) into mobile/www, which Capacitor packs inside the app.
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..', '..'), out = path.resolve(__dirname, '..', 'www');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const files = fs.readdirSync(root).filter(f => /\.(html|js|css|webmanifest)$/.test(f) && !['sw.js'].includes(f));
files.forEach(f => fs.copyFileSync(path.join(root, f), path.join(out, f)));
// the app shows ads from the live feed; drop the website's static link lists (their listings/ pages are not packed)
files.filter(f => f.endsWith('.html')).forEach(f => {
  const p = path.join(out, f), h = fs.readFileSync(p, 'utf8');
  const s = h.replace(/<!-- STATIC-LISTINGS:START[\s\S]*?<!-- STATIC-LISTINGS:END -->/, '');
  if (s !== h) fs.writeFileSync(p, s);
});
fs.cpSync(path.join(root, 'images'), path.join(out, 'images'), { recursive: true });
console.log('www ready:', files.length, 'files + images');
