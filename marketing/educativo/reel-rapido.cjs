// Motor rápido: es reel-voz.js con cuatro añadidos, sin tocar el original (hecho para es-no-tires-decimo, 22-dic-2026).
// Vale para cualquier Reel cuyas escenas sean función del tiempo, sin estado entre fotogramas. ≈2 min en vez de ≈4.
//  1) render en paralelo (--partes=N navegadores, cada uno con su trozo de fotogramas; se unen sin recomprimir)
//  2) --tiempos=a,b,c --salida=dir: fotogramas sueltos para revisar el gancho
//  3) reel.golpes(L): efectos de sonido propios en segundos absolutos ({ t, archivo, vol })
//  4) --linea: solo imprime los tiempos de frases y marcas
// Uso: node reel-rapido.cjs <slug> <es|en> [--sin-voz] [--vista] [--partes=4] [--tiempos=…] [--salida=…]
const fs = require('fs'), path = require('path'), Module = require('module');
const ED = __dirname;
let src = fs.readFileSync(path.join(ED, 'reel-voz.js'), 'utf8');
const cambia = (de, a, todas) => { if (!src.includes(de)) throw new Error('reel-rapido.cjs: no encuentro «' + de.slice(0, 60) + '» en reel-voz.js (¿ha cambiado el motor?)'); src = todas ? src.split(de).join(a) : src.replace(de, () => a); };
cambia("const sonidos = L.sonidos.filter(", "const propios = (reel.golpes ? reel.golpes(L) : []).filter(x => fs.existsSync(x.archivo) || (console.log('⚠ falta el sonido', x.archivo), false));\n  const sonidos = L.sonidos.filter(");
cambia("frases: L.frases.map((f, i) => ({ archivo: voces[i].archivo, ini: f.ini })), sonidos }", "frases: L.frases.map((f, i) => ({ archivo: voces[i].archivo, ini: f.ini })), sonidos: [...sonidos, ...propios.map(x => ({ archivo: x.archivo, ini: Math.max(0, x.t), vol: x.vol == null ? 0.4 : x.vol, ...(x.fin != null ? { fin: x.fin } : {}) }))] }");
// fotogramas sueltos y línea de tiempos
cambia("  for (const f of fs.readdirSync(dir)) if (f.startsWith('vista-')) fs.unlinkSync(path.join(dir, f));",
`  if (op.linea) { console.log(JSON.stringify({ total: L.total, frases: L.frases.map(f => ({ esc: f.esc, ini: +f.ini.toFixed(2), dur: +f.dur.toFixed(2), marcas: f.marcas.map(x => +x.toFixed(2)), res: f.res.map(r => r.txt + '@' + r.ini.toFixed(2)) })), escenas: L.escenas.map(e => [+e.ini.toFixed(2), +e.fin.toFixed(2)]) }, null, 1)); await page.close(); fs.unlinkSync(tmp); return { total: L.total, real }; }
  if (op.tiempos) {
    fs.mkdirSync(op.salida, { recursive: true });
    for (const [i, x] of op.tiempos.entries()) { await page.evaluate((y) => pintar(y), x < 0 ? L.total + x : x); await page.screenshot({ path: path.join(op.salida, 't-' + String(i).padStart(3, '0') + '.jpg'), type: 'jpeg', quality: 82 }); }
    await page.close(); fs.unlinkSync(tmp); return { total: L.total, real };
  }
  for (const f of fs.readdirSync(dir)) if (f.startsWith('vista-')) fs.unlinkSync(path.join(dir, f));`);
cambia("const tmp = path.join(dir, '.tmp.html');", "const tmp = path.join(dir, '.tmp-' + process.pid + '.html');");
// render en paralelo
const a0 = src.indexOf("  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe'"), a1 = src.indexOf("  // Portada: el gancho, con su primera frase entera en pantalla.");
if (a0 < 0 || a1 < 0) throw new Error('reel-rapido.cjs: no encuentro el bucle de render en reel-voz.js');
src = src.slice(0, a0) + `
  const NF = Math.round(L.total * FPS), P = op.partes || 4, TROZO = Math.ceil(NF / Math.max(1, P * 3)), t0R = Date.now();
  const trozos = []; for (let a = 0; a < NF; a += TROZO) trozos.push([a, Math.min(NF, a + TROZO)]);
  const segs = trozos.map((_, k) => path.join(dir, '.seg-' + String(k).padStart(2, '0') + '.mp4'));
  let sig = 0, hechos = 0;
  const obrero = async () => {
    const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
    const pg = await br.newPage({ viewport: { width: F.w, height: F.h }, deviceScaleFactor: 1 });
    pg.on('pageerror', (e) => console.log('⚠ error en la página:', e.message));
    await pg.goto('file://' + tmp, { waitUntil: 'load' }); await pg.evaluate(() => document.fonts.ready);
    while (sig < trozos.length) {
      const k = sig++, [a, b] = trozos[k];
      const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'fast', '-crf', '18', '-threads', '2', '-bf', '0', '-pix_fmt', 'yuv420p', '-video_track_timescale', '15360', '-r', String(FPS), segs[k]]);
      let err = ''; ff.stderr.on('data', d => { err += d; });
      const fin = new Promise((ok, mal) => ff.on('close', c => (c === 0 ? ok() : mal(new Error('ffmpeg: ' + err)))));
      for (let i = a; i < b; i++) {
        await pg.evaluate((x) => pintar(x), i / FPS);
        const buf = await pg.screenshot({ type: 'jpeg', quality: 93 });
        if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      }
      ff.stdin.end(); await fin; hechos += b - a;
      console.log('· ' + hechos + '/' + NF + ' fotogramas (' + ((Date.now() - t0R) / 1000).toFixed(0) + ' s)');
    }
    await br.close();
  };
  await Promise.all(Array.from({ length: P }, obrero));
  const lista = path.join(dir, '.segs.txt'); fs.writeFileSync(lista, segs.map(s => "file '" + s + "'").join('\\n'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lista, '-c', 'copy', video]);
  for (const s of [...segs, lista]) fs.rmSync(s, { force: true });
` + src.slice(a1);
cambia("const op = { vista: args.includes('--vista'), sinVoz: args.includes('--sin-voz'), escena: esc ? +esc.split('=')[1] : null };",
`const val = (n) => { const x = args.find(a => a.startsWith('--' + n + '=')); return x ? x.split('=').slice(1).join('=') : null; };
  const op = { vista: args.includes('--vista'), sinVoz: args.includes('--sin-voz'), escena: esc ? +esc.split('=')[1] : null, linea: args.includes('--linea'),
    partes: +val('partes') || 4, tiempos: val('tiempos') ? val('tiempos').split(',').map(Number) : null, salida: val('salida') };`);
// se compila como si estuviera en la carpeta del motor (así valen sus require y su __dirname)
const m = new Module(path.join(ED, 'reel-voz.js'), null);
m.filename = path.join(ED, 'reel-voz.js'); m.paths = Module._nodeModulePaths(ED);
m._compile(src, m.filename);
