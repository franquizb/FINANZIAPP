// Copia de seguridad de las voces de ElevenLabs de los Reels sin publicar: se pagaron con créditos y no se pueden repetir gratis.
//   node voces.cjs guarda <slug> …   cache-voz → taller/voces (FLAC, sin pérdida, y los tiempos por palabra)
//   node voces.cjs guarda-encargos <voces-encargos.json>   las voces grabadas antes de montar el Reel
//   node voces.cjs restaura          taller/voces → cache-voz, en otra máquina (no pisa lo que ya exista)
// Nunca graba nada. Cuando un Reel ya está publicado, sus voces se pueden quitar de aquí.
process.env.SIN_GASTAR = '1';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ED = '/home/user/finanziapp/marketing/educativo', CACHE = path.join(ED, 'cache-voz'), DIR = path.join(ED, 'taller/voces'), LISTA = path.join(DIR, 'lista.json');
const NO = new Set(['e5f0176b4b0bdf04', 'e9e74c4683559105', '1519b83c8cfb92da']);   // frases de prueba con ceros del Reel del Niño: no sirven
const flac = (a, b, ...o) => execFileSync('ffmpeg', ['-nostdin', '-y', '-loglevel', 'error', '-i', a, ...o, b]);
(async () => {
  const [, , que, ...slugs] = process.argv; fs.mkdirSync(DIR, { recursive: true });
  const L = fs.existsSync(LISTA) ? JSON.parse(fs.readFileSync(LISTA, 'utf8')) : {};
  if (que === 'guarda') {
    const { sintetizar, limpiar } = require(path.join(ED, 'voz.cjs')), cargar = require(path.join(ED, 'reels-voz/cargar.js'));
    for (const s of slugs) {
      const r = cargar(s), c = ['es', 'en'].find(c => r.T[c] && r.T[c].guion), f = r.T[c].guion.map(x => x[1]), v = await sintetizar(f, r.voz[c] || r.voz, null); L[s] = []; let falta = 0;
      v.forEach((x, i) => {
        const base = path.basename(x.archivo), clave = base.slice(0, 16); if (!x.real || NO.has(clave)) { falta++; return; }
        flac(path.join(CACHE, clave + '.wav'), path.join(DIR, clave + '.flac'), '-c:a', 'flac', '-compression_level', '12');
        const p = x.archivo + '.palabras.json'; if (fs.existsSync(p)) fs.copyFileSync(p, path.join(DIR, base + '.palabras.json'));
        L[s].push({ clave, final: base, texto: limpiar(f[i]) });
      });
      console.log(`@@${s}: ${L[s].length} tomas guardadas${falta ? `, ${falta} sin voz definitiva` : ''}`);
    }
    fs.writeFileSync(LISTA, JSON.stringify(L, null, 1) + '\n');
  } else if (que === 'guarda-encargos') {   // las grabadas por adelantado: lee voces-encargos.json (la carpeta temporal) y lo guarda aquí también
    const E = JSON.parse(fs.readFileSync(slugs[0], 'utf8')); let n = 0;
    for (const k of Object.keys(E)) for (const x of E[k].frases) {
      const base = path.basename(x.f), clave = base.slice(0, 16), d = path.join(DIR, clave + '.flac'); flac(path.join(CACHE, clave + '.wav'), d, '-c:a', 'flac', '-compression_level', '12'); x.f = base; n++;
    }
    fs.writeFileSync(path.join(DIR, 'encargos.json'), JSON.stringify(E, null, 1) + '\n'); console.log(`@@${n} tomas de ${Object.keys(E).length} encargos guardadas`);
  } else if (que === 'restaura') {
    fs.mkdirSync(CACHE, { recursive: true }); let n = 0;
    for (const f of fs.readdirSync(DIR)) {
      if (f.endsWith('.flac')) { const w = path.join(CACHE, f.replace('.flac', '.wav')); if (!fs.existsSync(w)) { flac(path.join(DIR, f), w, '-c:a', 'pcm_s16le'); n++; } }
      if (f.endsWith('.palabras.json')) { const p = path.join(CACHE, f); if (!fs.existsSync(p)) fs.copyFileSync(path.join(DIR, f), p); }
    }
    console.log(`@@${n} tomas devueltas a cache-voz`);
  } else console.log('@@uso: node voces.cjs guarda <slug> … | restaura');
})();
