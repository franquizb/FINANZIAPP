// Voz por frases sueltas (ElevenLabs) + revisión de Gemini, en paralelo. Solo gasta créditos en las frases que se le piden.
// Uso (con drive.sh): node voz-fase.cjs <fbt> <sa> <slug> <índices 0,1,4> [intentos=2]
// Códigos: 0 bien · 3 una frase no dice el texto · 6 ElevenLabs contesta 401 o 402 (sin créditos) · 1 otro fallo
const fs = require('fs'), path = require('path'), Module = require('module');
const ED = '/home/user/finanziapp/marketing/educativo';
const [, , fbt, sa, slug, idx, nInt] = process.argv, SOLO = idx.split(',').map(Number), INTENTOS = +nInt || 2;
// voz.cjs con dos cambios: solo pide a ElevenLabs las frases de SOLO y la llamada es asíncrona (varias a la vez).
let src = fs.readFileSync(path.join(ED, 'voz.cjs'), 'utf8');
const de = "if (!fs.existsSync(archivo) && eleven && cred) {"; if (!src.includes(de)) throw new Error('voz.cjs ha cambiado');
src = src.replace(de, "if (!fs.existsSync(archivo) && eleven && cred && global.__SOLO.includes(idx)) { console.log('  · grabando la frase', idx, '(' + txt.length + ' caracteres)'); global.__CREDITOS = (global.__CREDITOS || 0) + txt.length;");
const m = new Module(path.join(ED, 'voz.cjs'), null); m.filename = path.join(ED, 'voz.cjs'); m.paths = Module._nodeModulePaths(ED); m._compile(src, m.filename);
const { sintetizar, limpiar } = m.exports;
const reel = require(path.join(ED, 'reels-voz/cargar.js'))(slug), frases = reel.T.es.guion.map(([, x]) => x);
const JUEZ = (txt) => `Texto del guion: «${txt}»
Escucha esta frase de una locución en español y responde SOLO con JSON:
{"transcripcion":"lo que oyes","coincide":true|false,"acento":"españa|latinoamerica|mixto","peninsular":0-10,"nota":"comentario breve"}
- coincide: dice el texto del guion sin añadir ni quitar frases y todos los números son exactamente los del guion (ignora puntuación y si están escritos con cifras o letras).
- peninsular: lo claramente que suena a hablante nativo de España (10 = locutor español; 0 = latinoamericano). Juzga SOLO la pronunciación y la entonación.`;
(async () => {
  const { GoogleAuth } = require(path.join(fbt, 'node_modules/google-auth-library'));
  const c = await new GoogleAuth({ keyFile: sa, scopes: ['https://www.googleapis.com/auth/cloud-platform'] }).getClient();
  const juzgar = async (wav, pregunta, n = 0) => {
    try {
      const r = await c.request({ url: 'https://aiplatform.googleapis.com/v1/projects/personal-franquizb/locations/global/publishers/google/models/gemini-3-flash-preview:generateContent', method: 'POST',
        data: { contents: [{ role: 'user', parts: [{ inlineData: { mimeType: 'audio/wav', data: fs.readFileSync(wav).toString('base64') } }, { text: pregunta }] }], generationConfig: { temperature: 0, responseMimeType: 'application/json' } } });
      return JSON.parse(r.data.candidates[0].content.parts.map(p => p.text || '').join(''));
    } catch (e) { if (n < 2) { await new Promise(ok => setTimeout(ok, 2500)); return juzgar(wav, pregunta, n + 1); } throw e; }
  };
  let pend = SOLO.slice(), malas = [];
  for (let n = 1; n <= INTENTOS && pend.length; n++) {
    global.__SOLO = pend; const v = await sintetizar(frases, reel.voz.es, { fbt, sa });
    const r = await Promise.all(pend.map(async (i) => { if (!v[i].real) return [i, null, 'sin toma']; const j = await juzgar(v[i].archivo, JUEZ(limpiar(frases[i]))); return [i, j, v[i]]; }));
    malas = [];
    for (const [i, j, toma] of r) {
      const ok = j && j.coincide && j.acento === 'españa' && j.peninsular >= 8;
      console.log(`${ok ? '✓' : '✗'} frase ${i} toma ${n}${j ? ` · ${toma.dur.toFixed(1)} s · ${j.acento} ${j.peninsular}/10 · ${j.coincide ? 'texto exacto' : 'NO COINCIDE: «' + j.transcripcion + '»'} · ${j.nota}` : ' · ' + toma}`);
      if (!ok) { malas.push([i, j && j.coincide]); if (n < INTENTOS && j) for (const f of [toma.archivo, toma.archivo + '.palabras.json', toma.archivo.replace(/-p\d+-t\d+\.wav$/, '.wav')]) if (fs.existsSync(f)) fs.unlinkSync(f); }
    }
    pend = malas.map(x => x[0]);
  }
  console.log(reel.voz.es.proveedor === 'elevenlabs' ? `créditos gastados: ≈${global.__CREDITOS || 0}` : 'voz de Google: no gasta créditos de ElevenLabs');
  const graves = malas.filter(x => !x[1]);
  if (graves.length) { console.log('✗ frases que NO dicen el texto: ' + graves.map(x => x[0]).join(',')); process.exit(3); }
  console.log(malas.length ? `⚠ ${malas.length} frase(s) solo fallan por acento; se dejan` : '✓ voz revisada');
})().catch(e => { const x = e.response?.data?.error?.message || e.message; console.log('error', e.response?.status || '', x); process.exit(/ElevenLabs 40[12]/.test(x) ? 6 : 1); });
