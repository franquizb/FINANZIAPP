// Prueba una portada sin tocar portadas.json ni out-reels/: REELS=<carpeta> DATOS=<json> node portada-prueba.cjs <slug>
const fs = require('fs'), path = require('path'), Module = require('module'), ED = '/home/user/finanziapp/marketing/educativo';
let src = fs.readFileSync(path.join(ED, 'portada.js'), 'utf8').replace(/^#!.*\n/, '\n'); const pon = (de, a) => { if (!src.includes(de)) throw new Error('portada.js ha cambiado'); src = src.replace(de, a); };
pon("const REELS = path.join(DIR, 'out-reels');", 'const REELS = ' + JSON.stringify(process.env.REELS) + ';'); pon("const DATOS = path.join(DIR, 'portadas.json');", 'const DATOS = ' + JSON.stringify(process.env.DATOS) + ';');
process.argv = [process.argv[0], path.join(ED, 'portada.js'), process.argv[2], 'es']; const m = new Module(path.join(ED, 'portada.js'), null); m.filename = path.join(ED, 'portada.js'); m.paths = Module._nodeModulePaths(ED); m._compile(src, m.filename);
