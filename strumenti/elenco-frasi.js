// Elenca tutte le frasi parlate del gioco e fissa gli ordini. Uso: node strumenti/elenco-frasi.js frasi.json
// Scrive ordini.js (gli ordini possibili di ogni cliente) e l'elenco delle frasi da registrare.
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto'),R=path.join(__dirname,'..');
const c={};vm.createContext(c);
vm.runInContext(['dati.js','lingue.js','mondo.js'].map(f=>fs.readFileSync(path.join(R,f),'utf8')).join('\n')+';Object.assign(globalThis,{RISTORANTI,LINGUE,ESCLAMAZIONI,ENTRATA,VESTITI,frasiOrdine,MONDO,RISPOSTE,TAPPE,CURIOSITA});',c);
let sm=7;const caso=()=>{sm=(sm*1103515245+12345)%2147483648;return sm/2147483648},mix=a=>a.map(v=>[caso(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const T=f=>typeof f=='string'?f:f[0],out=[],visti=new Set(),ORD={};
const agg=(chi,lg,f,voce)=>{if(!f)return;const t=T(f),k=chi+'|'+t;if(visti.has(k))return;visti.add(k);
 out.push({chi,lg,t,...(voce?{voce}:{}),f:(voce||chi).toLowerCase().normalize('NFD').replace(/[^a-z]+/g,'-').replace(/-$/,'')+'-'+crypto.createHash('sha1').update((voce||chi)+'|'+t).digest('hex').slice(0,8)+'.mp3'})};
for(const r of c.RISTORANTI){const lg=r.lingua||'it',L=c.LINGUE[lg];
 if(r.lingua||r.id=='corallo')agg('Giulia',lg,c.ENTRATA[r.id]);agg('Giulia',lg,L.grazie);
 if(lg!='it')r.menu.forEach(x=>agg('Giulia',lg,r.voci[x][0]));
 for(const k of r.clienti){const n=k.nome,o=ORD[n]=[],gia=new Set();
  [k.ciao,...k.ok,...L.torna,L.bene,L.gentile,...L.err].forEach(f=>agg(n,lg,f));k.r.forEach(f=>agg('Giulia',lg,f));
  if(lg=='it')c.VESTITI.filter(v=>v.id!='rosa').forEach(v=>agg(n,lg,`E ${v.n.toLowerCase().replace('abito','quell’abito')} ti sta d’incanto.`));else agg(n,lg,L.abito);
  if(k.dia||r.lingua)c.ESCLAMAZIONI[r.id].forEach(f=>agg(n,lg,f));
  for(const[q,volte]of[[2,2],[3,3],[4,3]])for(let i=0;i<volte;){const m=mix(r.menu),p=m.slice(0,q),s=[...p].sort().join();if(gia.has(s))continue;gia.add(s);i++;o.push({p,no:m[q]});
   const[O,no]=c.frasiOrdine(r,lg,p,m[q]);agg(n,lg,O);agg(n,lg,no)}}}
for(const n of c.MONDO){const{nome,voce}=n.chi;agg('Giulia','it',n.arrivo);if(n.saluto[2])agg(nome,n.saluto[2],n.saluto[0],voce);
 [n.dice,...c.RISPOSTE.bene,...c.RISPOSTE.male,...c.RISPOSTE.cibo].forEach(f=>agg(nome,'it',f,voce))}
for(const n of c.TAPPE){agg('Giulia','it',n.arrivo);agg(n.chi.nome,'it',n.dice,n.chi.voce)}
for(const id in c.CURIOSITA){const{nome,voce}=[...c.MONDO,...c.TAPPE].find(n=>n.id==id).chi;c.CURIOSITA[id].forEach(q=>agg(nome,'it',q[3],voce))}
fs.writeFileSync(path.join(R,'ordini.js'),'// Creato da strumenti/elenco-frasi.js: ordini già registrati a voce per ogni cliente.\nwindow.ORDINI='+JSON.stringify(ORD).replace(/("[^"]{2,}":\[\{)/g,'\n$1')+';\n');
fs.writeFileSync(process.argv[2],JSON.stringify(out,null,0));
const n={};out.forEach(x=>n[x.chi]=(n[x.chi]||0)+1);console.log(out.length,out.reduce((a,x)=>a+x.t.length,0),n);
