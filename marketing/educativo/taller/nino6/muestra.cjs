// Muestrario: pinta trozos sueltos de un mundo 3D sin montar el Reel entero.
// node muestra.cjs <mundos: PAQ,FAM,CAR,archivo.js…> <casos.js> <salida.jpg> [cols=5] [ancho=432] [solo=1,3]
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'); const ED = '/home/user/finanziapp/marketing/educativo';
const { chromium } = require(require.resolve('playwright', { paths: [ED, '/opt/node22/lib/node_modules', '/usr/lib/node_modules', '/usr/local/lib/node_modules'].concat((process.env.NODE_PATH || '').split(':').filter(Boolean)) })); const { SCRIPT_3D, CSS_3D } = require(path.join(ED, 'reels-voz/tres.js'));
const [, , mundos, casosF, salida, cols = '5', ancho = '432', solo] = process.argv, dir = fs.mkdtempSync(path.join(__dirname, 'm/x-'));
const src = mundos.split(',').map(m => { const f = m.includes('/') ? m : path.join(ED, 'reels-voz', m); return m.endsWith('.txt') ? fs.readFileSync(m, 'utf8') : require(f).SCRIPT; }).join('\n');
const casos = fs.readFileSync(casosF, 'utf8');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;background:#000;width:1080px;height:1920px;position:relative;overflow:hidden}${CSS_3D}.vin{background:radial-gradient(140% 90% at 50% 48%, transparent 62%, rgba(3,5,12,.3) 100%), linear-gradient(rgba(7,11,22,.66) 0%, rgba(7,11,22,.44) 17%, transparent 30%, transparent 84%, rgba(7,11,22,.45) 100%)!important}</style></head><body><canvas id="c3d" style="position:absolute;left:0;top:0;width:1080px;height:1920px"></canvas><div class="vin"></div><div id="sub"></div>
<script src="file://${path.join(ED, 'node_modules/three/build/three.min.js')}"></script><script>
const LANG='es',D={},ESC=[{ini:0,fin:9,seg:[]}];const tramo=(t,a,b)=>Math.min(1,Math.max(0,(t-a)/(b-a)));const sale=(x)=>1-Math.pow(1-x,3);const rebote=(x)=>{const c=1.70158,d=c+1;return x<=0?0:x>=1?1:1+d*Math.pow(x-1,3)+c*Math.pow(x-1,2);};const lerp=(a,b,p)=>a+(b-a)*p;
${SCRIPT_3D}
var SIN_TABLERO = true;
${src}
${casos}
window.CASOS=CASOS;</script></body></html>`;
const f = path.join(dir, 'p.html'); fs.writeFileSync(f, html);
(async () => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); let mal = 0; p.on('pageerror', e => { mal++; console.log('⚠', e.message, (e.stack || '').split('\n').slice(1, 4).join(' | ').slice(0, 500)); }); p.on('console', m => { if (m.type() === 'error' || m.type() === 'log') console.log('·', m.text().slice(0, 300)); }); const t0 = Date.now(); await p.goto('file://' + f, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
  const n = await p.evaluate(() => window.CASOS ? CASOS.length : 0), L = solo ? solo.split(',').map(Number) : Array.from({ length: n }, (_, i) => i); console.log('carga', Date.now() - t0, 'ms ·', n, 'casos'); const S = [];
  for (const i of L) { const t1 = Date.now(); const r = await p.evaluate((i) => { try { W3.fotograma(0, 0, 0, {}, (t, k, s, e, W) => { const X = W.X; X.apagar(); if (W.F) W.F.empieza(); if (W.K) W.K.empieza(); if (W.Y) W.Y.empieza(); if (W.Q) W.Q.empieza(); CASOS[i](W, X, W.F, W.K, W.Y || W.Q); if (W.Y) W.Y.acaba(); if (W.Q) W.Q.acaba(); if (W.K) W.K.acaba(); if (W.F) W.F.acaba(); X.cierra(); }); return null; } catch (e) { return e.stack; } }, i); if (r) console.log('✗ caso', i, r.slice(0, 700)); const o = path.join(dir, `c-${String(i).padStart(2, '0')}.jpg`); await p.screenshot({ path: o, type: 'jpeg', quality: 88 }); S.push(o); if (i === L[0]) console.log('fotograma', Date.now() - t1, 'ms'); }
  await b.close(); if (S.length) execFileSync('python3', ['-c', `
import sys
from PIL import Image, ImageDraw
out,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); fs=sys.argv[4:]; c=min(c,len(fs)); h=w*16//9; R=(len(fs)+c-1)//c
W=Image.new('RGB',(w*c,h*R),(20,20,20)); d=ImageDraw.Draw(W)
for i,f in enumerate(fs):
  W.paste(Image.open(f).resize((w,h),Image.LANCZOS),((i%c)*w,(i//c)*h)); d.text(((i%c)*w+6,(i//c)*h+4),f[-6:-4],fill=(255,255,0))
W.save(out,quality=88)`, salida, cols, ancho, ...S]); console.log(salida); })();
