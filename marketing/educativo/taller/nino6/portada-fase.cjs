// Portada con el titular salido de SORTEO: usa portada.js tal cual, con una copia de portadas.json en memoria (no toca el archivo del repo).
const fs = require('fs'), path = require('path'), Module = require('module');
const ED = '/home/user/finanziapp/marketing/educativo', SLUG = 'es-no-tires-nino', tmp = path.join(__dirname, '.portadas-fase.json');
const { PORTADA } = require(path.join(ED, 'reels-voz/extenso-nino-tirar-es.js'));
const tabla = JSON.parse(fs.readFileSync(path.join(ED, 'portadas.json'), 'utf8'));
if (!tabla[SLUG]) throw new Error('falta la entrada de ' + SLUG + ' en portadas.json');
const REEL = path.join(process.env.REELS || path.join(ED, 'out-reels'), SLUG, 'es/reel.mp4'), dur = +require('child_process').execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', REEL]).toString();
// el fotograma se cuenta desde el final (0,62 s antes): el décimo cayendo en la boca, sin subtítulos ni letreros, dure lo que dure la voz de ese día
fs.writeFileSync(tmp, JSON.stringify({ [SLUG]: { ...tabla[SLUG], ...PORTADA, fotograma_ms: Math.round(1000 * (dur - 0.62)) } }));
let src = fs.readFileSync(path.join(ED, 'portada.js'), 'utf8').replace(/^#!.*\n/, '\n');
const de = "const DATOS = path.join(DIR, 'portadas.json');"; if (!src.includes(de)) throw new Error('portada.js ha cambiado');
src = src.replace(de, 'const DATOS = ' + JSON.stringify(tmp) + ';');
if (process.env.REELS) { const r = "const REELS = path.join(DIR, 'out-reels');"; if (!src.includes(r)) throw new Error('portada.js ha cambiado'); src = src.replace(r, 'const REELS = ' + JSON.stringify(process.env.REELS) + ';'); }   // solo para el ensayo: lee y guarda en otra carpeta
process.argv = [process.argv[0], path.join(ED, 'portada.js'), SLUG, 'es'];
const m = new Module(path.join(ED, 'portada.js'), null); m.filename = path.join(ED, 'portada.js'); m.paths = Module._nodeModulePaths(ED); m._compile(src, m.filename);
