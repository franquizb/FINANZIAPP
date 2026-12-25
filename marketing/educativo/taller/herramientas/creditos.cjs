// Cuenta los caracteres (= créditos) de ElevenLabs que hay grabados, Reel a Reel: node creditos.cjs [slug …]   (no graba nada)
// Es el MÍNIMO gastado: no ve las tomas que se repitieron o se borraron.
process.env.SIN_GASTAR = '1';
const fs = require('fs'), path = '/home/user/finanziapp/marketing/educativo/', { sintetizar, limpiar } = require(path + 'voz.cjs'), cargar = require(path + 'reels-voz/cargar.js');
(async () => {
  const L = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(JSON.parse(fs.readFileSync(path + 'portadas.json', 'utf8'))); const visto = new Set(); let total = 0;
  for (const slug of L) for (const c of ['es', 'en']) {
    let r; try { r = cargar(slug); } catch (e) { continue; }
    const t = r.T && r.T[c], voz = t && (r.voz[c] || r.voz); if (!t || !t.guion || voz.proveedor !== 'elevenlabs') continue;
    const f = t.guion.map(x => x[1]), v = await sintetizar(f, voz, null); let hecho = 0, falta = 0;
    v.forEach((x, i) => { const n = limpiar(f[i]).length; if (!x.real) falta += n; else if (!visto.has(x.archivo)) { visto.add(x.archivo); hecho += n; } });
    total += hecho; console.log('@@' + String(hecho).padStart(6) + (falta ? `  (faltan ${falta})` : '') + '  ' + slug + ' ' + c);
  }
  console.log('@@' + String(total).padStart(6) + '  TOTAL grabado');
})();
