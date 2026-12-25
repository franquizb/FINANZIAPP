// Graba por adelantado las voces de los encargos (encargos/<n>-<tema>.md, apartado «Voz definitiva»), antes de montar el Reel.
//   node graba-encargos.cjs 30 31 …          graba lo que falte (gasta: 0,4 créditos por letra)
//   SIN_GASTAR=1 node graba-encargos.cjs 30  solo dice qué está grabado
// Deja la lista en voces-encargos.json. El Reel usará estas tomas solo si sus frases dicen lo mismo, partidas igual.
const fs = require('fs'), path = require('path'), ED = '/home/user/finanziapp/marketing/educativo/', SP = '/tmp/claude-0/s/026694574786/scratchpad/';
const { sintetizar } = require(ED + 'voz.cjs'), { VOZ_ELEVEN } = require(ED + 'reels-voz/_comun.js'), LISTA = SP + 'voces-encargos.json';
(async () => {
  const L = fs.existsSync(LISTA) ? JSON.parse(fs.readFileSync(LISTA, 'utf8')) : {}; let letras = 0;
  for (const n of process.argv.slice(2)) {
    const f = fs.readdirSync(SP + 'encargos').find(x => x.startsWith(n + '-')), s = fs.readFileSync(SP + 'encargos/' + f, 'utf8');
    const i = s.indexOf('## Voz definitiva'), V = s.slice(i, s.indexOf('\n## ', i + 5)), F = [...V.matchAll(/^\d+\.\s+(?:"(.*)"|«(.*)»)\s*$/gm)].map(m => m[1] || m[2]);
    const slug = (s.match(/Slug `([^`]+)`/) || [])[1], c = slug.slice(0, 2), v = await sintetizar(F, VOZ_ELEVEN[c], {});
    L[n] = { slug, c, frases: v.map((x, k) => ({ f: x.archivo, real: x.real, dur: +x.dur.toFixed(2), t: F[k] })) }; const falta = v.filter(x => !x.real).length;
    letras += F.join('').length; fs.writeFileSync(LISTA, JSON.stringify(L, null, 1));
    console.log(`@@${n} ${slug}: ${F.length} frases, ${v.reduce((a, x) => a + x.dur, 0).toFixed(1)} s` + (falta ? `, faltan ${falta}` : ''));
  }
  console.log('@@letras', letras);
})().catch(e => { console.log('@@ERROR ' + e.message.slice(0, 300)); process.exit(1); });
