// Archivos de las tomas de un Reel, sin grabar nada. SIN_GASTAR=1 node lista-tomas.cjs <slug>
const { sintetizar } = require('/home/user/finanziapp/marketing/educativo/voz.cjs'), r = require('/home/user/finanziapp/marketing/educativo/reels-voz/cargar.js')(process.argv[2]);
(async () => (await sintetizar(r.T.es.guion.map(x => x[1]), r.voz.es, null)).forEach((v, i) => console.log('@@' + i, v.real, v.archivo)))();
