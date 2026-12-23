const path = require('path'); const [, , fbt, sa] = process.argv;
(async () => {
  const { GoogleAuth } = require(path.join(fbt, 'node_modules/google-auth-library'));
  const c = await new GoogleAuth({ keyFile: sa, scopes: ['https://www.googleapis.com/auth/cloud-platform'] }).getClient();
  const r = await c.request({ url: 'https://firestore.googleapis.com/v1/projects/personal-franquizb/databases/(default)/documents/estadisticas/cola', headers: { 'x-goog-user-project': 'personal-franquizb' } });
  const cola = JSON.parse(r.data.fields.json.stringValue);
  const f = (d, tz) => new Intl.DateTimeFormat('es-ES', { timeZone: tz, weekday: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' }).format(new Date(d));
  for (const x of cola.items.filter(x => x.estado === 'pendiente' || Date.parse(x.cuando) > Date.now() - 36e5 * 24 * 10).sort((a, b) => Date.parse(a.cuando) - Date.parse(b.cuando)))
    console.log(x.cuenta, x.estado.padEnd(10), x.cuando, '| Canarias', f(x.cuando, 'Atlantic/Canary'), '|', x.slug, x.error ? '| ' + String(x.error).slice(0, 120) : '');
})().catch(e => { console.error(e.message); process.exit(1); });
