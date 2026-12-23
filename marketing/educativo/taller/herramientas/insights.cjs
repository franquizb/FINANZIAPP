// Métricas completas de los Reels propios, en paralelo. Salida: JSON + tabla.
const fs=require('fs'),G='https://graph.facebook.com/v23.0';
const C={'17841480765193424':'EN','17841411098796089':'ES'};
const pedir=async u=>{const r=await fetch(u);const j=await r.json();if(j.error)throw new Error(j.error.message);return j;};
const M=['views','reach','likes','comments','shares','saved','ig_reels_avg_watch_time','reels_skip_rate'];
(async()=>{
  const todo=[];
  await Promise.all(Object.entries(C).map(async([id,c])=>{
    const p=await pedir(`${G}/${id}?fields=followers_count,media_count,username`);console.error(c,p.username,'seguidores',p.followers_count,'publicaciones',p.media_count);
    let u=`${G}/${id}/media?fields=id,permalink,timestamp,media_product_type,caption,media_url&limit=100`;
    while(u){const j=await pedir(u);for(const m of j.data)if(m.media_product_type==='REELS')todo.push({c,...m});u=j.paging&&j.paging.next;}
  }));
  const cola=[...todo];
  await Promise.all(Array.from({length:12},async()=>{while(cola.length){const m=cola.shift();
    for(const k of M){try{const j=await pedir(`${G}/${m.id}/insights?metric=${k}`);m[k]=j.data[0]&&j.data[0].values[0].value;}catch(e){m[k]=null;}}}}));
  todo.sort((a,b)=>a.c===b.c?a.timestamp.localeCompare(b.timestamp):a.c.localeCompare(b.c));
  fs.writeFileSync(process.argv[2],JSON.stringify(todo));
  for(const m of todo)console.log(m.c,m.timestamp.slice(5,16),String(m.views).padStart(5),String(m.reach).padStart(5),'skip',String(m.reels_skip_rate).padStart(5),'media',((m.ig_reels_avg_watch_time||0)/1000).toFixed(1).padStart(5),'❤',m.likes,'com',m.comments,'env',m.shares,'guard',m.saved,'|',(m.caption||'').split('\n')[0].slice(0,78));
})().catch(e=>{console.error(e.message);process.exit(1)});
