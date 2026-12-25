// reel-rapido.cjs con dos cambios, para es-no-tires-nino: (1) las frases sin grabar se reparten según lo que dice la VOZ («trece»), no el subtítulo («13»): el ensayo va casi al ritmo de verdad;
// (2) DESTINO=<carpeta>: el resultado se guarda ahí y no en out-reels/ (para que nadie publique un ensayo por error). Mismo uso que reel-rapido.cjs.
const fs = require('fs'), path = require('path'), Module = require('module'), ED = '/home/user/finanziapp/marketing/educativo';
let s = fs.readFileSync(path.join(ED, 'reel-rapido.cjs'), 'utf8'); const C = '// se compila como si estuviera'; if (!s.includes(C)) throw new Error('reel-rapido.cjs ha cambiado');
const parche = `cambia("const limpio = texto.replace(/\\\\{\\\\{([^|{}]*)\\\\|([^{}]*)\\\\}\\\\}/g, '$1')", "const limpio = texto.replace(/\\\\{\\\\{([^|{}]*)\\\\|([^{}]*)\\\\}\\\\}/g, (m, a, b) => a + '\\\\u2060' + (b.length + 2.5 * (b.split(' ').length - 1)) + '\\\\u2060')");
cambia("const txt = p.replace(/\\\\*/g, '');", "let txt = p.replace(/\\\\*/g, ''), largo = null; txt = txt.replace(/\\\\u2060([\\\\d.]+)\\\\u2060/, (m, n) => { largo = +n; return ''; });");
cambia("palabras.push({ txt, res: resaltada })", "palabras.push({ txt, res: resaltada, largo: largo == null ? txt.length : largo })");
cambia("w.txt.length + 1.5", "w.largo + 1.5 + (/[.,:?]$/.test(w.txt) ? 3 : 0)");
if (process.env.DESTINO) cambia("path.join(__dirname, 'out-reels', reel.slug, lang)", "path.join(process.env.DESTINO, lang)");\n`;
s = s.replace(C, () => parche + C); const m = new Module(path.join(ED, 'reel-rapido.cjs'), null); m.filename = path.join(ED, 'reel-rapido.cjs'); m.paths = Module._nodeModulePaths(ED); m._compile(s, m.filename);
