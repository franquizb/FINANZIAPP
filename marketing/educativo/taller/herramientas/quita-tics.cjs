// Silencia el «tic» final en las tomas (cruda y final) de las listas dadas, guardando antes una copia: node quita-tics.cjs <carpeta-copia> <tomas.json> …
const fs = require('fs'), path = require('path'), { quitarTic } = require('/home/user/finanziapp/marketing/educativo/voz.cjs'), [, , copia, ...L] = process.argv; fs.mkdirSync(copia, { recursive: true }); let n = 0, m = 0;
for (const p of L) for (const x of JSON.parse(fs.readFileSync(p, 'utf8'))) for (const f of new Set([x.f.replace(/-p\d+-t\d+\.wav$/, '.wav'), x.f])) { if (!fs.existsSync(f)) continue; m++; const c = path.join(copia, path.basename(f)); if (!fs.existsSync(c)) fs.copyFileSync(f, c); if (quitarTic(f)) { n++; } else fs.unlinkSync(c); }
console.log(`${n} archivos arreglados de ${m} (${n / 2} tomas)`);
