// Repite UNA frase de un encargo guardando la toma anterior: node repite-toma.cjs <n> <índice> [veces=1]   → deja cada intento en tomas-alt/<n>.<i>-<k>.wav y la última puesta
const fs=require('fs'),path=require('path'),ED='/home/user/finanziapp/marketing/educativo/',SP='/tmp/claude-0/s/026694574786/scratchpad/';const {sintetizar}=require(ED+'voz.cjs'),{VOZ_ELEVEN}=require(ED+'reels-voz/_comun.js');
(async()=>{const [,,n,i,v=1]=process.argv,L=JSON.parse(fs.readFileSync(SP+'voces-encargos.json','utf8'))[n],F=L.frases.map(x=>x.t),fin=L.frases[i].f,raw=fin.replace(/-p\d+-t\d+\.wav$/,'.wav'),D=SP+'tomas-alt/';fs.mkdirSync(D,{recursive:true});const b=`${n}.${i}`;
if(!fs.existsSync(D+b+'-0.wav')){fs.copyFileSync(raw,D+b+'-0.wav');fs.copyFileSync(fin,D+b+'-0-final.wav');}
let k=fs.readdirSync(D).filter(x=>x.startsWith(b+'-')&&x.endsWith('-final.wav')).length;
for(let j=0;j<+v;j++,k++){for(const f of [raw,fin,fin+'.palabras.json'])if(fs.existsSync(f))fs.unlinkSync(f);await sintetizar(F,VOZ_ELEVEN[L.c],{});fs.copyFileSync(raw,D+b+`-${k}.wav`);fs.copyFileSync(fin,D+b+`-${k}-final.wav`);console.log('@@'+b+'-'+k);}})();
