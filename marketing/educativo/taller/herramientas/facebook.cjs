// Reproducciones de los últimos Reels en las dos páginas de Facebook: node facebook.cjs [cuántos=12]
const fs=require('fs'),G='https://graph.facebook.com/v23.0',src=fs.readFileSync('/home/user/finanziapp/marketing/educativo/publicar-facebook.cjs','utf8');
const P=[...src.matchAll(/(es|en)\s*:\s*'(\d{10,})'/g)].map(m=>[m[1],m[2]]);
const q=async u=>{const r=await fetch(u);return r.json();};
(async()=>{for(const [l,id] of P){const p=await q(`${G}/${id}?fields=name,followers_count,access_token`);if(p.error){console.log(l,p.error.message);continue;}console.log('==',l,p.name,'seguidores',p.followers_count);
 const v=await q(`${G}/${id}/video_reels?fields=id,description,created_time,published&limit=${+process.argv[2]||12}&access_token=${p.access_token}`);if(v.error){console.log(v.error.message);continue;}
 for(const x of v.data){if(x.published===false)continue;const j=await q(`${G}/${x.id}/video_insights?access_token=${p.access_token}`);const m=Object.fromEntries((j.data||[]).map(d=>[d.name,d.values?.[0]?.value]));console.log(x.created_time?.slice(5,16),String(m.fb_reels_total_plays??m.blue_reels_play_count??'—').padStart(6),'| alcance',m.post_impressions_unique??'—','|',(x.description||'').split('\n')[0].slice(0,70));}}
})();
