// Rehace solo el sonido (y portada.jpg, meta.json y texto.txt) de un Reel ya montado: reel-rapido.cjs sin volver a pintar los fotogramas.
// Uso: SPEC_COPIA=<json> node solo-audio.cjs <slug> <es|en>   (el vídeo de reel.mp4 se copia tal cual; la duración tiene que ser la misma)
const fs = require('fs'), path = require('path'), Module = require('module');
const ED = '/home/user/finanziapp/marketing/educativo';
let s = fs.readFileSync(path.join(ED, 'reel-rapido.cjs'), 'utf8');
const A = '  const NF = Math.round(L.total * FPS)', B = '  for (const s of [...segs, lista]) fs.rmSync(s, { force: true });', C = '// se compila como si estuviera';
for (const x of [A, B, C]) if (!s.includes(x)) throw new Error('no encuentro ' + x);
const a = s.indexOf(A), b = s.indexOf(B) + B.length;
s = s.slice(0, a) + "  { const ya = +execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=nb_frames', '-of', 'csv=p=0', path.join(dir, 'reel.mp4')]).toString().trim(), nf = Math.round(L.total * FPS); if (ya !== nf) throw new Error('el vídeo tiene ' + ya + ' fotogramas y ahora harían falta ' + nf); }\n  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(dir, 'reel.mp4'), '-map', '0:v:0', '-c', 'copy', video]);" + s.slice(b);
s = s.replace(C, () => `cambia("execFileSync('python3', [path.join(__dirname, 'mezcla.py'), spec]);", "if (process.env.SPEC_COPIA) fs.copyFileSync(spec, process.env.SPEC_COPIA);\\n  execFileSync('python3', [path.join(__dirname, 'mezcla.py'), spec]);");\n` + C);
const m = new Module(path.join(ED, 'reel-rapido.cjs'), null); m.filename = path.join(ED, 'reel-rapido.cjs'); m.paths = Module._nodeModulePaths(ED); m._compile(s, m.filename);
