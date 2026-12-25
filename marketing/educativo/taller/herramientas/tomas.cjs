// lista las tomas de voz (en caché) de un Reel con su texto: node tomas.cjs <slug> <es|en>
const path='/home/user/finanziapp/marketing/educativo/';const {sintetizar,limpiar}=require(path+'voz.cjs');
(async()=>{const [,,slug,cta]=process.argv;const r=require(path+'reels-voz/cargar.js')(slug);const fr=r.T[cta].guion.map(x=>x[1]);
const v=await sintetizar(fr,r.voz[cta]||r.voz,null); /* null: mirar no graba nada */ console.log('@@'+JSON.stringify(v.map((x,i)=>({f:x.archivo,real:x.real,t:limpiar(fr[i])}))));})();
