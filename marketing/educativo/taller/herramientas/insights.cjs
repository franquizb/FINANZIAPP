// Métricas completas de los Reels propios. Salida: JSON + tabla.
// Uso: node insights.cjs <salida.json> [--ultimos=N]   (N Reels más recientes de cada cuenta; sin la opción, todos)
// Pide todas las métricas de un Reel en una sola llamada; si Instagram la rechaza, de una en una.
const fs=require('fs'),G='https://graph.facebook.com/v23.0';
const C={'17841480765193424':'EN','17841411098796089':'ES'};
const pedir=async u=>{const r=await fetch(u);const j=await r.json();if(j.error)throw new Error(j.error.message);return j;};
const M=['views','reach','likes','comments','shares','saved','ig_reels_avg_watch_time','reels_skip_rate'];
const ult=(process.argv.find(x=>x.startsWith('--ultimos='))||'').split('=')[1];
const valor=d=>d&&(d.values&&d.values[0]?d.values[0].value:d.total_value&&d.total_value.value);
(async()=>{
  const todo=[];
  await Promise.all(Object.entries(C).map(async([id,c])=>{
    const suyos=[];
    pedir(`${G}/${id}?fields=followers_count,media_count,username`).then(p=>console.error(c,p.username,'seguidores',p.followers_count,'publicaciones',p.media_count)).catch(()=>{});
    let u=`${G}/${id}/media?fields=id,permalink,timestamp,media_product_type,caption,media_url&limit=${ult?Math.min(100,+ult+10):100}`;
    while(u){const j=await pedir(u);for(const m of j.data)if(m.media_product_type==='REELS')suyos.push({c,...m});u=ult?null:(j.paging&&j.paging.next);}
    suyos.sort((a,b)=>b.timestamp.localeCompare(a.timestamp));todo.push(...(ult?suyos.slice(0,+ult):suyos));
  }));
  const cola=[...todo];let sueltas=0;
  await Promise.all(Array.from({length:12},async()=>{while(cola.length){const m=cola.shift();
    try{const j=await pedir(`${G}/${m.id}/insights?metric=${M.join(',')}`);for(const k of M)m[k]=valor(j.data.find(d=>d.name===k))??null;}
    catch(e){sueltas++;await Promise.all(M.map(async k=>{try{const j=await pedir(`${G}/${m.id}/insights?metric=${k}`);m[k]=valor(j.data[0])??null;}catch(e2){m[k]=null;}}));}}}));
  if(sueltas)console.error('Reels pedidos métrica a métrica:',sueltas);
  todo.sort((a,b)=>a.c===b.c?a.timestamp.localeCompare(b.timestamp):a.c.localeCompare(b.c));
  fs.writeFileSync(process.argv[2],JSON.stringify(todo));
  for(const m of todo)console.log(m.c,m.timestamp.slice(5,16),String(m.views).padStart(5),String(m.reach).padStart(5),'skip',String(m.reels_skip_rate).padStart(5),'media',((m.ig_reels_avg_watch_time||0)/1000).toFixed(1).padStart(5),'❤',m.likes,'com',m.comments,'env',m.shares,'guard',m.saved,'|',(m.caption||'').split('\n')[0].slice(0,78));
})().catch(e=>{console.error(e.message);process.exit(1)});
