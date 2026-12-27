// Quita de la cola un Reel programado (Instagram y Facebook) sin publicarlo. El vídeo sigue en out-reels/ y se puede volver a programar
// con reprogramar.cjs. Nunca toca nada ya publicado.
// Uso: node quitar-de-la-cola.cjs <dir google-auth-library> <credencial.json> es|en <slug>
const path = require('path'), fs = require('fs'), { execFileSync } = require('child_process');
const [, , fbt, sa, cuenta, slug] = process.argv;
if (!['es', 'en'].includes(cuenta) || !slug) { console.error('Uso: … es|en <slug>'); process.exit(1); }
(async () => {
  const { GoogleAuth } = require(path.join(fbt, 'node_modules/google-auth-library'));
  const c = await new GoogleAuth({ keyFile: sa, scopes: ['https://www.googleapis.com/auth/cloud-platform'] }).getClient();
  const URL = 'https://firestore.googleapis.com/v1/projects/personal-franquizb/databases/(default)/documents/estadisticas/', h = { 'x-goog-user-project': 'personal-franquizb' };
  const leer = async (doc) => JSON.parse((await c.request({ url: URL + doc, headers: h })).data.fields.json.stringValue);
  const guardar = (doc, v) => c.request({ url: URL + doc, method: 'PATCH', headers: h, data: { fields: { json: { stringValue: JSON.stringify(v) }, actualizado: { integerValue: String(Date.now()) } } } });
  const cola = await leer('cola'), pend = cola.items.filter(x => x.cuenta === cuenta && x.slug === slug && x.estado === 'pendiente');
  if (!pend.length) { console.log(`· ${slug}: no está pendiente en Instagram`); return; }
  if (pend.some(x => new Date(x.cuando) - Date.now() < 15 * 60e3)) { console.log(`· ${slug}: faltan menos de 15 minutos: no lo toco`); return; }
  for (const it of pend) {
    Object.assign(it, { estado: 'cancelado', hecho: new Date().toISOString(), error: 'retirado' });
    await c.request({ url: `https://storage.googleapis.com/storage/v1/b/finanziapp-publicar/o/${encodeURIComponent(it.objeto)}`, method: 'DELETE', headers: h }).catch(() => {});
  }
  await guardar('cola', cola);
  execFileSync('node', [path.join(__dirname, 'publicar-facebook.cjs'), cuenta, '--borrar-programado', slug], { stdio: 'inherit' });
  const cuaderno = await leer('cuaderno'), cu = cuaderno.cuentas[cuenta];
  cu.proximos = cu.proximos.filter(x => x.slug !== slug); await guardar('cuaderno', cuaderno);
  fs.writeFileSync(path.join(__dirname, 'cuaderno.json'), JSON.stringify(cuaderno, null, 2) + '\n');
  console.log(`✓ ${slug} retirado de la cola`);
})().catch(e => { console.error('error:', e.response ? JSON.stringify(e.response.data).slice(0, 300) : e.message); process.exit(1); });
