const G='https://graph.facebook.com/v23.0',fs=require('fs');
const pedir=async u=>{const r=await fetch(u);const j=await r.json();if(j.error)throw new Error(j.error.message);return j;};
(async()=>{const l=JSON.parse(fs.readFileSync(process.argv[2]));
 await Promise.all(l.filter(m=>m.comments>0).map(async m=>{const j=await pedir(`${G}/${m.id}/comments?fields=text,timestamp,like_count,replies{text}`);
  for(const c of j.data)console.log(m.c,m.timestamp.slice(5,10),'|',c.timestamp.slice(5,16),'| ❤',c.like_count,'|',c.text.replace(/\n/g,' '),c.replies?('→ '+c.replies.data.map(r=>r.text).join(' / ')):'');}));
})().catch(e=>{console.error(e.message)});
