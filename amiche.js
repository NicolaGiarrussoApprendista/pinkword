// Giocare con le amiche: stanza con link, presenza, saluti e ballo insieme.
// Tra i telefoni passano solo nome scelto, aspetto, posizione, mossa di ballo e saluti già scritti. Niente testo libero e niente archivio.
const RETE = {chiave:'2RTsKQ.xL3Djg:MGB_y3wQw6zO7WIDtuoESJmAvrnpVT9DuK8AHaLHV3c'}; // chiave Ably limitata al gioco
const STANZA_MAX = 6;
const SALUTI = ['Ciao!','Ahah!','Che bella che sei!','Ti voglio bene','Venite qui!','Andiamo a ballare!','Bravissima!','Devo andare, a dopo!'];
const ASPETTO = [
 {n:'Pelle',v:['#f8cdb0','#f6dccb','#d9a07c','#b87a55','#7d4a34']},
 {n:'Capelli',v:['#7a3b2a','#2b1a20','#e8b860','#b5502f','#8d5bb5','#ff8fbd']},
 {n:'Taglio',v:['lunghi','ricci','chignon','corti','velo'],t:['Lunghi','Ricci','Chignon','Corti','Velo']},
 {n:'Vestito',v:['#ff6fa8','#6db8ff','#58c2a8','#ffc23d','#a980e0','#ff8f86']}];
const daAspetto = a => {const i=k=>{const n=+String(a||'')[k];return ASPETTO[k].v[n]??ASPETTO[k].v[0]};return{giulia:1,pelle:i(0),capelli:i(1),taglio:i(2),abito:i(3)}};

/* Collegamento: Ably, un canale per stanza. La libreria (ably.min.js) si scarica solo quando serve.
   La chiave è pubblica: deve poter solo pubblicare e ricevere sui canali "pinkword:*". */
const caricaAbly = () => window.AblyPubSub?Promise.resolve():caricaAbly.p??=new Promise((si,no)=>{const s=document.createElement('script');s.src='ably.min.js?v=3.4.1';s.onload=si;s.onerror=()=>{caricaAbly.p=null;s.remove();no()};document.head.append(s)});
// nome casuale del telefono: resta uguale, perché Ably conta i telefoni diversi di ogni mese (500 gratis)
const telefono = () => {const K='giulia.telefono',n=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('');let v;try{v=localStorage.getItem(K);if(!/^[0-9a-f]{24}$/.test(v||''))localStorage.setItem(K,v=n())}catch{v=v||n()}return v};
const creaRete = (stanza,{ricevi,stato}) => {
 let ab=null,can=null,chiuso=false,unita=false,attesa=0;
 const segna=v=>{if(!chiuso&&v!=unita){unita=v;stato(v)}};
 const apri=()=>caricaAbly().then(()=>{if(chiuso||ab)return;
  ab=AblyPubSub.createClient({key:RETE.chiave,clientId:telefono(),useTokenAuth:true,echoMessages:false,queueMessages:false,useBinaryProtocol:false,disconnectedRetryTimeout:3000,suspendedRetryTimeout:8000,logLevel:0});
  can=ab.channels.get('pinkword:'+stanza);can.on(c=>segna(c.current=='attached'&&ab.connection.state=='connected'));
  ab.connection.on(c=>segna(c.current=='connected'&&can.state=='attached'));
  can.subscribe('g',m=>{if(!chiuso)ricevi(m.data)}).catch(()=>{})}).catch(()=>{if(!chiuso)attesa=setTimeout(apri,5000)});
 apri();
 return{manda:p=>{if(!unita)return false;can.publish('g',p).catch(()=>{});return true},
  chiudi:()=>{chiuso=true;unita=false;clearTimeout(attesa);const a=ab;if(a)setTimeout(()=>{try{a.close()}catch{}},300)}, // il tempo di far partire l'ultimo saluto
  sveglia:()=>{if(ab&&ab.connection.state!='connected')ab.connect()},unita:()=>unita}};

window.creaAmiche = K => {
 const {THREE,S,$,m,persona,faiAcc,mat,ombra,pan,bt,chiudi,avviso,tic,festa,guad,salva,passo,batti,disco,cam,giulia,pos}=K, PI=Math.PI, KS='giulia.stanza';
 const pulisci=t=>String(t??'').replace(/[^\p{L}\p{N} '’.-]/gu,'').replace(/\s+/g,' ').trim().slice(0,14), num=(v,a,b)=>Math.max(a,Math.min(b,+v||0));
 const casuale=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>'abcdefghjkmnpqrstuvwxyz23456789'[b%31]).join('');
 const valido=c=>/^[a-z0-9]{12}$/.test(c||'');
 const io=casuale(8);let codice=null,invito=null,rete=null,altre=new Map(),mossa=-1,base=0,prima='',ultimo=0,entrata=0,sint=0,piena=false;
 try{const c=localStorage.getItem(KS);if(valido(c))codice=c}catch{}
 {const c=new URLSearchParams(location.hash.slice(1)).get('amiche');if(valido(c)){invito=c;history.replaceState(null,'',location.pathname+location.search)}}
 const ricorda=c=>{codice=c;try{c?localStorage.setItem(KS,c):localStorage.removeItem(KS)}catch{}};
 /* elementi della pagina */
 const el=(tag,cl,p=document.body)=>{const e=document.createElement(tag);e.className=cl;p.append(e);return e};
 const lato=el('div','lato');lato.hidden=true;const bA=el('button','',lato),bS=el('button','',lato);bA.setAttribute('aria-label','Gioca con le amiche');
 bA.innerHTML='<svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path fill="#d82a72" d="M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4 0-7 2-7 5v2h14v-2c0-3-3-5-7-5zm9-2a3.300 3.300 0 1 0 0-6.600A3.300 3.300 0 0 0 17 11zm0 2c-.7 0-1.400.100-2 .3 1.300 1.100 2 2.700 2 4.700v2h6v-2c0-3-2.500-5-6-5z"/></svg><b></b>';bS.textContent='Saluta';
 const pista=el('div','pista');pista.hidden=true;MOSSE.forEach((n,i)=>{const b=el('button','',pista);b.textContent=n;b.onclick=()=>{tic();inizia(mossa==i?-1:i)}});
 const barra=el('div','sint');barra.hidden=true;barra.innerHTML='<span>Sintonia</span><i><b></b></i>';
 const inizia=i=>{if(i>=0&&mossa<0)base=0;if(i<0&&mossa>=0){disco.composto(giulia);giulia.rotation.y=0}mossa=i;[...pista.children].forEach((b,k)=>{b.classList.toggle('on',k==i);b.setAttribute('aria-pressed',k==i)})};
 /* aspetto */
 const applica=()=>{K.rifai(daAspetto(S.io))};
 /* messaggi */
 const luogo=()=>K.luogo(io);
 const mio=()=>({k:'s',i:io,n:S.nome||'Amica',l:S.io||'0000',v:S.abito,a:S.metti,p:luogo(),x:+pos.x.toFixed(2),z:+pos.z.toFixed(2),r:+(giulia.rotation.y%(PI*2)).toFixed(2),b:mossa});
 const mandaStato=()=>{const q=mio();if(rete?.manda(q)){ultimo=performance.now();prima=JSON.stringify(q)}};
 const togli=(a,t)=>{a.o?.parent?.remove(a.o);a.o?.traverse(q=>{if(q.isMesh&&q.geometry&&!K.condivisa(q.geometry))q.geometry.dispose()});a.e.remove();altre.delete(a.i);if(t)avviso(t);conta()};
 const conta=()=>{const n=altre.size;bA.querySelector('b').textContent=n?n+1:'';bS.hidden=!rete;if(!n)barra.hidden=true;if(!$('pan').hidden&&$('pan').querySelector('.chi')&&rete){apri();$('pan').classList.remove('su')}};
 const costruisci=a=>{a.o?.parent?.remove(a.o);const l=daAspetto(a.l);if(a.v!='rosa')l.abito=VESTITI.find(v=>v.id==a.v).col;a.o=persona(l);const c=faiAcc(a.o.u.testa);for(const k in c)c[k].visible=a.a.includes(k);ombra(a.o,0,0,.5);a.o.position.set(a.x,0,a.z);a.o.rotation.y=a.r;a.ballava=false};
 const ricevi=d=>{if(!d||typeof d!='object'||typeof d.i!='string'||!/^[a-z0-9]{8}$/.test(d.i)||d.i==io)return;let a=altre.get(d.i);const ora=performance.now();
  if(d.k=='c')return void setTimeout(mandaStato,Math.random()*500);
  if(d.k=='v'){if(a)togli(a,d.m?`${a.n} va a riposare: ha finito i minuti`:`${a.n} è uscita`);return}
  if(d.k=='e'){const t=SALUTI[d.e];if(a&&t&&ora-(a.te||0)>700){a.te=ora;a.dice=t;a.dt=3.5;if(t=='Andiamo a ballare!'&&a.p!=luogo())avviso(`${a.n}: ${t}`)}return}
  if(d.k=='b'){if(a&&ora-(a.tb||-1e9)>15000){a.tb=ora;proposta(a)}return}
  if(d.k!='s')return;
  const nuova=!a;if(nuova){if(altre.size>=STANZA_MAX+1)return;a={i:d.i,e:el('div','nome',K.fumEl),dt:0};altre.set(d.i,a)}
  const f=[pulisci(d.n)||'Amica',/^[0-9]{4}$/.test(d.l)?d.l:'0000',VESTITI.some(v=>v.id==d.v)?d.v:'rosa',Array.isArray(d.a)?ACCESSORI.map(x=>x.id).filter(x=>d.a.includes(x)):[]],firma=JSON.stringify(f);
  a.t=ora;a.gap=Math.max(.2,Math.min(1.2,(ora-(a.up||ora-300))/1000));a.up=ora;const p=String(d.p||'').slice(0,30),salto=a.p!=p;a.p=p;a.tx=num(d.x,-23,23);a.tz=num(d.z,-23,23);a.tr=num(d.r,-7,7);a.b=Number.isInteger(d.b)&&d.b>=0&&d.b<MOSSE.length?d.b:-1;
  if(nuova||salto){a.x=a.tx;a.z=a.tz;a.r=a.tr;if(a.o){a.o.position.set(a.x,0,a.z);a.o.rotation.y=a.r}}
  if(a.firma!=firma){a.firma=firma;[a.n,a.l,a.v,a.a]=f;a.vivo=null;costruisci(a)}
  if(nuova){conta();if(ora-entrata>4000)avviso(`${a.n} è arrivata`);else avviso(altre.size==1?`C’è ${a.n}!`:`Ci sono ${altre.size} amiche!`)
   // stanza piena: resta chi c'era già (chi entra ora ha tempo di contare le presenti)
   if(ora-entrata<4000&&altre.size>=STANZA_MAX&&!piena){piena=true;setTimeout(()=>{esci();avviso('La stanza è piena: siete già in '+STANZA_MAX)},0)}}};
 const proposta=a=>{if(luogo()=='disco')return;avviso(`${a.n} ti invita a ballare`);const b=el('button','p invito');b.textContent='Vai a ballare';b.onclick=()=>{tic();b.remove();if(!K.fermo()&&$('pan').hidden)K.inDisco()};setTimeout(()=>b.remove(),12000)};
 const entra=c=>{if(!RETE.chiave)return avviso('Il collegamento con le amiche arriva presto');esci(true);ricorda(c);invito=null;piena=false;entrata=performance.now();
  rete=creaRete(c,{ricevi,stato:su=>{if(su){entrata=performance.now();rete.manda({k:'c',i:io});mandaStato();if(!altre.size)setTimeout(()=>{if(rete&&!altre.size)avviso('Stanza aperta: manda il link alle amiche')},2500);conta()}else if(rete)avviso('Collegamento perso, riprovo…')}});conta()};
 const esci=(zitta,riposo)=>{if(!rete)return;rete.manda({k:'v',i:io,m:riposo?1:0});const r=rete;rete=null;r.chiudi();[...altre.values()].forEach(a=>togli(a));sint=0;if(!zitta)avviso('Sei uscita dalla stanza');conta()};
 const saluta=i=>{if(performance.now()-(saluta.t||0)<800)return;saluta.t=performance.now();rete?.manda({k:'e',i:io,e:i});tuo.t=3.5;tuo.e.textContent=SALUTI[i]};
 const tuo={e:el('div','nome dice',K.fumEl),t:0};tuo.e.hidden=true;
 /* pannelli */
 const link=()=>location.origin+location.pathname+'#amiche='+codice;
 const DOVE=p=>p=='disco'?'in discoteca':p=='paese'?'in paese':p.startsWith('sala:')?'al ristorante '+(RISTORANTI.find(r=>r.id==p.slice(5))?.nome||''):p.startsWith('casa')?'a casa sua':p=='volo'?'in volo':p.startsWith('estero:')&&K.nazione(p.slice(7))?'a '+K.nazione(p.slice(7)).citta:'in giro';
 const manda=async()=>{const u=link();if(navigator.share){try{await navigator.share({title:'Il paese di Giulia',text:'Vieni a giocare con me!',url:u});return}catch(e){if(e?.name=='AbortError')return}}
  try{await navigator.clipboard.writeText(u);avviso('Link copiato: incollalo in chat')}catch{pan(`<h2>Il tuo link</h2><p>Tieni premuto per copiarlo.</p><p class="link">${u}</p><div class="col">${bt('x','Fatto','p')}</div>`,{x:apri})}};
 const nomePuo=()=>{const c=$('nam');if(c)S.nome=pulisci(c.value);salva();return S.nome||(avviso('Scrivi il tuo nome'),c?.focus(),'')};
 const fine=()=>{K.specchio(false);chiudi()};
 const chi=(dopo,testo)=>{K.specchio(true);if(invito&&!S.io){S.io=ASPETTO.map(g=>Math.random()*g.v.length|0).join('');applica()} // chi arriva con un invito parte con un aspetto suo, diverso da Giulia
  const a=(S.io||'0000').split('');
  pan(`<h2>Come ti vedono</h2><p class="s">${testo}</p><input id="nam" maxlength="14" autocomplete="off" autocapitalize="words" enterkeyhint="done" placeholder="Il tuo nome" aria-label="Il tuo nome"><div class="g2">${ASPETTO.map((g,i)=>`<button data-a="g:${i}">${g.n}<small>${g.t?g.t[+a[i]]:`<i class="tin" style="background:${g.v[+a[i]]}"></i>`}</small></button>`).join('')}</div><div class="col">${bt('ok',dopo.t,'p')}${bt('x','Non ora')}</div>`,
   {g:i=>{S.nome=pulisci($('nam').value);a[i]=(+a[i]+1)%ASPETTO[i].v.length;S.io=a.join('');if(+i==3)S.abito='rosa';salva();applica();const y=$('pan').scrollTop;chi(dopo,testo);$('pan').classList.remove('su');$('pan').scrollTop=y},ok:()=>{if(!nomePuo())return;K.specchio(false);dopo.f()},x:fine});
  $('nam').value=S.nome||'';$('nam').onkeydown=e=>{e.stopPropagation();if(e.key=='Enter')e.target.blur()}};
 const apri=()=>{
  if(!rete)return chi({t:codice?'Rientra nella stanza':'Crea la stanza',f:()=>{entra(codice||casuale(12));fine();apri()}},'Giocate insieme, ognuna dal suo telefono. Entra solo chi ha il link. Il limite di 35 minuti vale per tutte.');
  const l=[...altre.values()];
  pan(`<h2>La stanza</h2><p class="s">${rete.unita()?`Siete in ${l.length+1}. Il posto è per ${STANZA_MAX}.`:'Mi sto collegando…'}</p><div class="chi"></div><div class="col">${bt('l','Manda il link alle amiche','p')}${bt('b','Invitale tutte a ballare')}${bt('a','Cambia nome o aspetto')}${bt('n','Cambia link: il vecchio non vale più')}${bt('u','Esci dalla stanza')}${bt('x','Torna al gioco')}</div>`,
   {l:manda,b:()=>{rete?.manda({k:'b',i:io});chiudi();if(luogo()!='disco')K.inDisco()},a:()=>chi({t:'Fatto',f:()=>{mandaStato();fine()}},'Le amiche vedono subito il cambio.'),n:()=>{entra(casuale(12));avviso('Link nuovo: mandalo a chi vuoi');apri()},u:()=>{chiudi();esci()},x:chiudi});
  const c=$('pan').querySelector('.chi');[{n:(S.nome||'Tu')+' (tu)',p:luogo()},...l].forEach(a=>{const r=el('p','',c);r.textContent=`${a.n}, ${DOVE(a.p)}`;
   if(a.i&&a.p!=luogo()&&/^(disco|paese|sala:|estero:)/.test(a.p)){const b=el('button','',r);b.textContent='Raggiungila';b.onclick=()=>{tic();chiudi();K.raggiungi(a.p)}}})};
 bA.onclick=()=>{tic();if(!$('pan').hidden)return;inizia(-1);apri()};
 bS.onclick=()=>{tic();if(!$('pan').hidden)return;pan(`<h2>Saluta</h2><div class="g2">${SALUTI.map((s,i)=>`<button data-a="s:${i}">${s}</button>`).join('')}</div><div class="col">${bt('x','Chiudi','p')}</div>`,{s:i=>{chiudi();saluta(+i)},x:chiudi})};
 /* nomi sopra la testa */
 const v3=new THREE.Vector3(),etichetta=(e,p,h)=>{v3.set(p.x,h,p.z).project(cam);if(v3.z>1||Math.abs(v3.x)>1.1||Math.abs(v3.y)>1.1){e.hidden=true;return}e.hidden=false;const w=e.offsetWidth;e.style.transform=`translate(${Math.max(4,Math.min(innerWidth-w-4,(v3.x+1)/2*innerWidth-w/2))}px,${(1-v3.y)/2*innerHeight-e.offsetHeight}px)`};
 /* ogni fotogramma, dopo il passo di Giulia */
 const agg=(dt,t,cammina,scena,occupata)=>{const qui=luogo(),inD=qui=='disco',ora=performance.now(),b=disco.battito();
  document.body.classList.toggle('balla',inD);lato.hidden=qui=='ini'||qui=='volo'||occupata;pista.hidden=!inD||occupata;if(mossa>=0&&(!inD||cammina>.05))inizia(-1);
  if(mossa>=0)disco.balla(giulia,mossa,b);disco.agg(dt,t,inD,mossa);disco.suona(K.AC(),inD&&S.suoni&&!K.fermo());
  let insieme=0;
  altre.forEach(a=>{if(ora-a.t>16000)return togli(a,`${a.n} non è più collegata`);const o=a.o,vis=a.p==qui&&qui!='ini';if(vis&&o.parent!=scena)scena.add(o);o.visible=vis;if(a.dt>0)a.dt-=dt;
   if(!vis){o.parent?.remove(o);a.e.hidden=true;return}
   const dx=a.tx-a.x,dz=a.tz-a.z,d=Math.hypot(dx,dz);let v=0;if(d>7){a.x=a.tx;a.z=a.tz}else if(d>.04){v=Math.min(8.5,Math.max(1.5,d/a.gap));const q=Math.min(1,v*dt/d);a.x+=dx*q;a.z+=dz*q}
   const w=v>0&&d>.15?Math.atan2(dx,dz):a.tr;let g=w-a.r;g=Math.atan2(Math.sin(g),Math.cos(g));a.r+=g*Math.min(1,dt*10);o.position.x=a.x;o.position.z=a.z;
   if(a.b>=0&&inD&&d<.3){disco.balla(o,a.b,b);a.ballava=true;if(a.b==mossa)insieme++}
   else{if(a.ballava){disco.composto(o);a.ballava=false}const k=Math.min(1,v/7);passo(o,t,k);o.position.y=Math.abs(Math.sin(t*11))*.07*k;o.rotation.y=a.r}
   batti(o,t,a.i.charCodeAt(0));const te=a.dt>0?`${a.n}: ${a.dice}`:a.n;if(a.e.textContent!=te){a.e.textContent=te;a.e.classList.toggle('dice',a.dt>0)}if(occupata)a.e.hidden=true;else etichetta(a.e,o.position,2.45+o.position.y)});
  if(tuo.t>0&&!occupata){tuo.t-=dt;etichetta(tuo.e,pos,2.5)}else tuo.e.hidden=true;
  // sintonia: stessa mossa, stesso momento
  barra.hidden=!inD||occupata||![...altre.values()].some(a=>a.p==qui);sint=Math.max(0,Math.min(1,sint+(insieme?dt/12*Math.min(2,insieme):-dt/20)));barra.querySelector('b').style.width=sint*100+'%';
  if(sint>=1){sint=0;disco.festa();festa();const w=K.finestra();if(S.ballo!=w){S.ballo=w;guad(10,10);avviso('Ballo perfetto insieme! 10 token')}else avviso('Ballo perfetto insieme!')}
  // spedizione: poche volte al secondo, meno se siete in tante; il servizio conta un messaggio per ogni telefono che lo riceve
  if(rete&&ora-ultimo>150){const n=altre.size+1,passo_=Math.max(200,n*n/55*1000),q=JSON.stringify(mio()),via=JSON.parse(prima||'{}'),scatto=via.p!=qui||via.b!=mossa||via.v!=S.abito;
   if(scatto||(mossa<0&&q!=prima&&ora-ultimo>passo_)||ora-ultimo>5000)mandaStato()}};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)rete?.sveglia()});
 addEventListener('pagehide',()=>rete?.manda({k:'v',i:io}));addEventListener('pageshow',e=>{if(e.persisted&&rete)mandaStato()});
 conta();if(S.io)applica();
 let daRiprendere=false;
 return{agg,invito:()=>!!invito,avvia:()=>{if(invito)chi({t:'Entra nella stanza',f:()=>{const c=invito;fine();entra(c)}},'Un’amica ti aspetta in paese! Scegli nome e aspetto. Si gioca 35 minuti ogni 8 ore.')},
  pausa:()=>{inizia(-1);$('rip').querySelector('h2').textContent=(S.nome||'Giulia')+' va a riposare';disco.suona(K.AC(),false);lato.hidden=pista.hidden=barra.hidden=true;tuo.e.hidden=true;document.querySelector('.invito')?.remove();daRiprendere=!!rete;esci(true,true)},riprendi:()=>{if(daRiprendere&&codice){daRiprendere=false;entra(codice)}},
  prova:{altre,entra,esci,inizia,saluta,apri,sint:v=>v==null?sint:sint=v,io,rete:()=>rete,mio}}};
