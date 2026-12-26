// Voz en off para los Reels hablados: Google Cloud Text-to-Speech. Con `modelo`
// (Gemini TTS) la voz se dirige como a un actor: `estilo` da el tono y el texto
// admite etiquetas en inglés entre corchetes ([sarcasm], [sigh], [short pause]…).
// Cada frase se sintetiza por separado (así se sabe cuándo empieza cada una) y se
// guarda en cache-voz/ para no volver a pagarla al repetir el render.
// Sin credencial (o con --sin-voz) devuelve silencios con la duración estimada,
// para revisar la animación antes de tener la voz.
const fs = require('fs'), path = require('path'), crypto = require('crypto');

const SR = 44100;
const CACHE = path.join(__dirname, 'cache-voz');
// Texto que se lee: sin *resaltados* ni marcas § (ni su {sonido}); las [etiquetas] solo las entiende Gemini.
// {{subtítulo|voz}}: la voz lee la segunda parte y los subtítulos enseñan la primera (p. ej. {{COAG|Coag}}).
const limpiar = (txt, etiquetas = false) => {
  const t = txt.replace(/\{\{([^|{}]*)\|([^{}]*)\}\}/g, '$2').replace(/§(\{\w*\})?/g, '').replace(/\*/g, '');
  return (etiquetas ? t : t.replace(/\[[^\]]*\]\s*/g, '')).replace(/\s+/g, ' ').trim();
};
// Dos textos que se leen igual aunque cambien las comillas, los apóstrofos o los puntos suspensivos («don't» y «don’t»).
const igual = (t) => t.replace(/[’‘]/g, "'").replace(/[“”«»]/g, '"').replace(/…/g, '...').replace(/\s+/g, ' ').trim();
// Envuelve PCM de 16 bits sin cabecera en un WAV.
function aWav(pcm, sr) {
  const cab = Buffer.alloc(44);
  cab.write('RIFF', 0); cab.writeUInt32LE(36 + pcm.length, 4); cab.write('WAVEfmt ', 8);
  cab.writeUInt32LE(16, 16); cab.writeUInt16LE(1, 20); cab.writeUInt16LE(1, 22); cab.writeUInt32LE(sr, 24);
  cab.writeUInt32LE(sr * 2, 28); cab.writeUInt16LE(2, 32); cab.writeUInt16LE(16, 34); cab.write('data', 36); cab.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([cab, pcm]);
}

// Duración de un WAV PCM (busca el bloque «data»).
function durWav(archivo) {
  const b = fs.readFileSync(archivo);
  const canales = b.readUInt16LE(22), sr = b.readUInt32LE(24), bits = b.readUInt16LE(34);
  let i = 12;
  while (i < b.length - 8) {
    const id = b.toString('ascii', i, i + 4), tam = b.readUInt32LE(i + 4);
    if (id === 'data') return Math.min(tam, b.length - i - 8) / (sr * canales * bits / 8);
    i += 8 + tam + (tam % 2);
  }
  throw new Error('WAV sin datos: ' + archivo);
}

// ElevenLabs deja a veces un «tic» pegado al final de la toma: tras un silencio, los primeros milisegundos de la frase
// siguiente (previous_text / next_text). Se silencia sin cambiar la duración. Solo si toca el borde, dura menos de 0,09 s y
// lleva delante al menos 0,05 s de silencio: una «t» o una «k» final no toca el borde. (Visto el 25-dic-2026 en 1 de cada 5 tomas.)
function quitarTic(archivo) {
  const b = fs.readFileSync(archivo);
  if (b.readUInt16LE(22) !== 1 || b.readUInt16LE(34) !== 16) return false;
  const sr = b.readUInt32LE(24);
  let i = 12, ini = -1, tam = 0;
  while (i < b.length - 8) { const id = b.toString('ascii', i, i + 4); tam = b.readUInt32LE(i + 4); if (id === 'data') { ini = i + 8; break; } i += 8 + tam + (tam % 2); }
  if (ini < 0) return false;
  const n = Math.floor(Math.min(tam, b.length - ini) / 2), v = Math.round(0.005 * sr), T = Math.floor(n / v);
  const pico = (k) => { let m = 0; for (let j = n - (k + 1) * v; j < n - k * v; j++) m = Math.max(m, Math.abs(b.readInt16LE(ini + j * 2))); return m / 32768; };   // k = tramos de 5 ms desde el final
  if (T < 40 || pico(0) < 0.02) return false;
  let k = 0, q = 0;
  while (k < T && k < 40) { q = pico(k) < 0.02 ? q + 1 : 0; k++; if (q * 0.005 >= 0.05) break; }
  const largo = (k - q) * v;
  if (q * 0.005 < 0.05 || largo / sr > 0.09) return false;
  for (let j = n - largo - v; j < n; j++) b.writeInt16LE(0, ini + j * 2);
  fs.writeFileSync(archivo, b); return true;
}

// Recorta el silencio de los bordes (deja 0,05 s delante y 0,12 s detrás). Idempotente.
function recortar(archivo) {
  quitarTic(archivo);
  const b = fs.readFileSync(archivo);
  if (b.readUInt16LE(22) !== 1 || b.readUInt16LE(34) !== 16) return;
  const sr = b.readUInt32LE(24);
  let i = 12, ini = -1, tam = 0;
  while (i < b.length - 8) { const id = b.toString('ascii', i, i + 4); tam = b.readUInt32LE(i + 4); if (id === 'data') { ini = i + 8; break; } i += 8 + tam + (tam % 2); }
  if (ini < 0) return;
  const n = Math.floor(Math.min(tam, b.length - ini) / 2), muestra = (k) => Math.abs(b.readInt16LE(ini + k * 2)) / 32768;
  let a = 0, z = n - 1;
  while (a < n && muestra(a) < 0.02) a++;
  while (z > a && muestra(z) < 0.02) z--;
  const desde = Math.max(0, a - Math.round(0.05 * sr)), hasta = Math.min(n, z + Math.round(0.12 * sr));
  if (desde === 0 && hasta === n) return;
  fs.writeFileSync(archivo, aWav(b.subarray(ini + desde * 2, ini + hasta * 2), sr));
}

// Acorta las pausas internas largas a `max` segundos (deja la mitad a cada lado).
function comprimirPausas(entrada, salida, max) {
  const b = fs.readFileSync(entrada), sr = b.readUInt32LE(24);
  let i = 12, ini = -1, tam = 0;
  while (i < b.length - 8) { const id = b.toString('ascii', i, i + 4); tam = b.readUInt32LE(i + 4); if (id === 'data') { ini = i + 8; break; } i += 8 + tam + (tam % 2); }
  const n = Math.floor(Math.min(tam, b.length - ini) / 2), v = Math.round(0.02 * sr), nv = Math.floor(n / v);
  const quieta = [];
  for (let k = 0; k < nv; k++) { let e = 0; for (let j = 0; j < v; j++) { const x = b.readInt16LE(ini + (k * v + j) * 2) / 32768; e += x * x; } quieta.push(Math.sqrt(e / v) < 0.012); }
  const trozos = [];
  let desde = 0, k = 0;
  while (k < nv) {
    if (!quieta[k]) { k++; continue; }
    let f = k; while (f < nv && quieta[f]) f++;
    const largo = (f - k) * v, deja = Math.round(max * sr);
    if (k > 0 && f < nv && largo > deja) {   // solo pausas internas
      trozos.push(b.subarray(ini + desde * 2, ini + (k * v + deja / 2) * 2));
      desde = f * v - deja / 2;
    }
    k = f;
  }
  trozos.push(b.subarray(ini + desde * 2, ini + n * 2));
  fs.writeFileSync(salida, aWav(Buffer.concat(trozos), sr));
}

function silencio(archivo, segundos) {
  const n = Math.round(segundos * SR), datos = Buffer.alloc(n * 2), cab = Buffer.alloc(44);
  cab.write('RIFF', 0); cab.writeUInt32LE(36 + datos.length, 4); cab.write('WAVEfmt ', 8);
  cab.writeUInt32LE(16, 16); cab.writeUInt16LE(1, 20); cab.writeUInt16LE(1, 22); cab.writeUInt32LE(SR, 24);
  cab.writeUInt32LE(SR * 2, 28); cab.writeUInt16LE(2, 32); cab.writeUInt16LE(16, 34); cab.write('data', 36); cab.writeUInt32LE(datos.length, 40);
  fs.writeFileSync(archivo, Buffer.concat([cab, datos]));
}

// ElevenLabs (voz.proveedor === 'elevenlabs'): voz.voiceId, voz.modelo y voz.ajustes (voice_settings).
// La clave NO está en el código: el proxy del entorno la añade a las peticiones a api.elevenlabs.io (por eso va con curl,
// que usa HTTPS_PROXY). Cada frase se pide con la anterior y la siguiente como contexto (previous_text / next_text),
// para que la entonación encadene entre frases. Gasta créditos: 1 por carácter con multilingual v2.
function elevenlabs(texto, voz, prev, next, archivo) {
  const { execFileSync } = require('child_process');
  const mp3 = archivo.replace(/\.wav$/, '.eleven.mp3');
  const cuerpo = JSON.stringify({
    // Con AIRE=1 se le da un respiro antes de hablar: a veces arranca en el instante cero y se come la primera letra
    // («What the news…» sonaba «With the news…»). El silencio lo quita luego recortar(). Cuesta 24 caracteres más.
    text: (process.env.AIRE ? '<break time="0.3s" /> ' : '') + texto, model_id: voz.modelo || 'eleven_multilingual_v2',
    ...(prev ? { previous_text: prev } : {}), ...(next ? { next_text: next } : {}),
    voice_settings: { stability: 0.5, similarity_boost: 0.75, style: 0, use_speaker_boost: true, speed: 1, ...(voz.ajustes || {}) }
  });
  // 429 (demasiadas peticiones a la vez: el plan Starter admite pocas simultáneas, y hay varios agentes) y 5xx no
  // gastan créditos: se reintenta con espera creciente. 400/401/402 son definitivos y fallan a la primera.
  let codigo = '000';
  for (const espera of [0, 5, 10, 20, 30, 45, 60]) {
    if (espera) execFileSync('sleep', [String(espera)]);
    try {
      codigo = execFileSync('curl', ['-sS', '-m', '120', '-o', mp3, '-w', '%{http_code}', '-X', 'POST',
        `https://api.elevenlabs.io/v1/text-to-speech/${voz.voiceId}?output_format=mp3_44100_128`,
        '-H', 'Content-Type: application/json', '-H', 'Accept: audio/mpeg', '--data-binary', '@-'], { input: cuerpo }).toString().trim();
    } catch (e) { codigo = '000'; } // la conexión se cortó: también se reintenta
    if (codigo === '200' || !(codigo === '000' || codigo === '429' || codigo >= '500')) break;
    console.error(`  ElevenLabs ${codigo}: reintento en unos segundos («${texto.slice(0, 40)}…»)`);
  }
  if (codigo !== '200') {
    const err = fs.existsSync(mp3) ? fs.readFileSync(mp3, 'utf8').slice(0, 300) : '';
    try { fs.unlinkSync(mp3); } catch (e) { /* nada que borrar */ }
    throw new Error(`ElevenLabs ${codigo} «${texto}»: ${err}`);
  }
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mp3, '-ac', '1', '-ar', String(SR), '-c:a', 'pcm_s16le', archivo]);
  fs.unlinkSync(mp3);
}

// frases: textos del guion. voz: { nombre, idioma, modelo?, estilo?, ritmo?, tempo?, pausaMax? }
// o, con ElevenLabs, { proveedor: 'elevenlabs', voiceId, modelo?, ajustes?, tempo?, pausaMax? }.
// cred: { fbt, sa } o null (sin credencial no se sintetiza nada). Devuelve [{ archivo, dur, real }].
// Con SIN_GASTAR=1 en el entorno no se graba nada, pase lo que pase: lo que falte sale en silencio (real: false).
// Úsalo siempre que solo quieras mirar o medir. (Poner HTTPS_PROXY a una dirección muerta NO sirve: curl lee antes https_proxy.)
async function sintetizar(frases, voz, cred) {
  if (process.env.SIN_GASTAR) cred = null;
  fs.mkdirSync(CACHE, { recursive: true });
  const eleven = voz.proveedor === 'elevenlabs';
  let cliente = null;
  if (cred && !eleven) {
    const { GoogleAuth } = require(path.join(cred.fbt, 'node_modules/google-auth-library'));
    cliente = await new GoogleAuth({ keyFile: cred.sa, scopes: ['https://www.googleapis.com/auth/cloud-platform'] }).getClient();
  }
  const out = [], intentos = {}, frasesPend = frases.map((f, i) => ({ f, i }));
  while (frasesPend.length) {
    const { f, i: idx } = frasesPend.shift();
    const txt = limpiar(f, !!voz.modelo && !eleven);
    const clave = crypto.createHash('sha1').update((eleven
      ? ['elevenlabs', voz.voiceId, voz.modelo || 'eleven_multilingual_v2', JSON.stringify(voz.ajustes || {}), txt]
      : [voz.modelo || '', voz.estilo || '', voz.nombre, voz.ritmo || 1, txt]).join('|')).digest('hex').slice(0, 16);
    let archivo = path.join(CACHE, `${clave}.wav`);
    // Las voces de ElevenLabs se pagan: si la misma frase ya está grabada con otras comillas, se usa esa toma. (Desde el
    // 25-dic-2026 hay voces grabadas por adelantado, antes de montar el Reel: taller/herramientas/graba-encargos.cjs.)
    const alias = eleven ? path.join(CACHE, 'alias-' + crypto.createHash('sha1').update([voz.voiceId, voz.modelo || '', JSON.stringify(voz.ajustes || {}), igual(txt)].join('|')).digest('hex').slice(0, 16) + '.txt') : null;
    if (alias && !fs.existsSync(archivo) && fs.existsSync(alias)) {
      const otra = path.join(CACHE, fs.readFileSync(alias, 'utf8').trim() + '.wav');
      if (fs.existsSync(otra)) archivo = otra;
    }
    if (!fs.existsSync(archivo) && eleven && cred) {
      elevenlabs(txt, voz, idx > 0 ? limpiar(frases[idx - 1]) : '', idx < frases.length - 1 ? limpiar(frases[idx + 1]) : '', archivo);
      recortar(archivo);
      const esperado = limpiar(f).length / 15;
      if (durWav(archivo) > esperado * 1.9 + 1.5) {
        fs.unlinkSync(archivo);
        if ((intentos[clave] = (intentos[clave] || 0) + 1) < 3) { frasesPend.unshift({ f, i: idx }); continue; }
        throw new Error(`voz «${txt}»: la toma sale demasiado larga tras 3 intentos`);
      }
    }
    if (!fs.existsSync(archivo) && cliente) {
      // El filtro de Gemini rechaza a veces frases inocentes; empezar con una etiqueta de tono lo evita.
      const pedir = (texto) => cliente.request({
        url: 'https://texttospeech.googleapis.com/v1/text:synthesize', method: 'POST',
        headers: { 'x-goog-user-project': 'personal-franquizb' },
        data: voz.modelo
          ? { input: { prompt: voz.estilo, text: texto }, voice: { languageCode: voz.idioma, name: voz.nombre, modelName: voz.modelo }, audioConfig: { audioEncoding: 'LINEAR16' } }
          : { input: { text: texto }, voice: { languageCode: voz.idioma, name: voz.nombre },
            audioConfig: { audioEncoding: 'LINEAR16', sampleRateHertz: SR, ...(voz.ritmo ? { speakingRate: voz.ritmo } : {}) } }
      });
      const filtro = (e) => /usage guidelines/.test(e.response?.data?.error?.message || '');
      // Reintentos: el mismo texto otra vez (el filtro no es determinista) y luego empezando con [amusement].
      const alternativas = [txt, txt, /^\[[^\]]*\]/.test(txt) ? txt.replace(/^\[[^\]]*\]/, '[amusement]') : '[amusement] ' + txt];
      let r = null, ultimo = null;
      for (const alt of alternativas) {
        try { r = await pedir(alt); break; } catch (e) { ultimo = e; if (!(voz.modelo && filtro(e))) break; }
      }
      if (!r) throw new Error(`voz «${txt}»: ${ultimo.response?.data?.error?.message || ultimo.message}`);
      const b = Buffer.from(r.data.audioContent, 'base64');
      fs.writeFileSync(archivo, b.toString('ascii', 0, 4) === 'RIFF' ? b : aWav(b, 24000));
      recortar(archivo);
      // A veces el modelo se inventa frases: si la toma dura mucho más de lo que da el texto, se repite.
      const esperado = limpiar(f).length / 15;
      if (durWav(archivo) > esperado * 1.9 + 1.5) {
        fs.unlinkSync(archivo);
        if ((intentos[clave] = (intentos[clave] || 0) + 1) < 3) { frasesPend.unshift({ f, i: idx }); continue; }
        throw new Error(`voz «${txt}»: la toma sale demasiado larga tras 3 intentos`);
      }
    }
    if (fs.existsSync(archivo)) {
      if (alias && !fs.existsSync(alias)) fs.writeFileSync(alias, path.basename(archivo, '.wav'));
      // Ritmo: pausas internas acortadas (voz.pausaMax) y un punto más de velocidad sin
      // cambiar el tono (voz.tempo, atempo). Se guarda aparte en la caché.
      let final = archivo;
      if (voz.pausaMax || (voz.tempo && voz.tempo !== 1)) {
        final = archivo.replace(/\.wav$/, `-p${Math.round((voz.pausaMax || 0) * 100)}-t${Math.round((voz.tempo || 1) * 100)}.wav`);
        if (!fs.existsSync(final)) {
          const medio = final.replace(/\.wav$/, '.tmp.wav');
          if (voz.pausaMax) comprimirPausas(archivo, medio, voz.pausaMax); else fs.copyFileSync(archivo, medio);
          require('child_process').execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', medio, '-filter:a', `atempo=${voz.tempo || 1}`, '-c:a', 'pcm_s16le', final]);
          fs.unlinkSync(medio);
        }
      }
      out.push({ archivo: final, dur: durWav(final), real: true });
    }
    else {
      // Estimación: unos 15 caracteres por segundo, más un respiro.
      const prov = path.join(CACHE, `prov-${clave}.wav`), dur = limpiar(f).length / 16.5 + 0.2 + (txt.match(/\[[^\]]*pause\]/g) || []).length * 0.5;
      silencio(prov, dur);
      out.push({ archivo: prov, dur, real: false });
    }
  }
  return out;
}

module.exports = { sintetizar, limpiar, quitarTic, SR };
