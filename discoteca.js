// Discoteca: la pista in paese, la sala da ballo, le mosse e la musica.
// La musica nasce dal telefono, senza file audio, e segue l'orologio: così chi balla insieme sente lo stesso ritmo.
const MOSSE = ['Salto','Mani su','Giro','Onda','Robot'];
const DISCO = {nome:'Discoteca Stella', x:-10.5, z:11.5, bpm:116};
window.creaDiscoteca = K => {
 const {THREE,m,luce,persona,starG,cuore,scritta,lucci,ombra,paese,colP,EDI}=K, PI=Math.PI, {x:X,z:Z}=DISCO;
 const COL=['#ff4f93','#ffc23d','#a980e0','#58c2a8','#6db8ff'], tinte=COL.map(c=>new THREE.MeshBasicMaterial({color:c}));
 const battito=()=>Date.now()/60000*DISCO.bpm;
 const sfera=(p,x,y,z,r)=>{const c=document.createElement('canvas');c.width=64;c.height=32;const g=c.getContext('2d');for(let i=0;i<16;i++)for(let j=0;j<8;j++){g.fillStyle=['#fff','#ffd9e7','#ff9fd0','#d8c2ff','#fff6c9'][(i*7+j*5+i*j)%5];g.fillRect(i*4,j*4,3.5,3.5)}
  const t=new THREE.CanvasTexture(c);t.magFilter=THREE.NearestFilter;return m('s',new THREE.MeshBasicMaterial({map:t}),p,x,y,z,r)};
 /* pista all'aperto: bassa, così non copre la vista */
 const g=new THREE.Group();g.position.set(X,0,Z);paese.add(g);ombra(g,0,0,3.4);
 m('c','#8a4fc0',g,0,.1,0,3,.2,3);for(let i=0;i<8;i++){const a=i/8*PI*2;m('c',tinte[i%5],g,Math.sin(a)*2,.215,Math.cos(a)*2,.62,.03,.62)}m('c',tinte[1],g,0,.215,0,1,.03,1);
 for(const s of[-1,1])m('c','#fff',g,s*2.7,1.7,-1,.08,3.4,.08);m('b','#fff',g,0,3.4,-1,5.5,.1,.1);
 const pallaP=sfera(g,0,2.75,-1,.5);m('b','#fff',g,0,3.3,-1,.04,.25,.04);
 const ins=m(new THREE.PlaneGeometry(4.6,.9),scritta(DISCO.nome,'#7a3fb0'),g,0,4,-1);ins.material.side=THREE.DoubleSide;
 for(const s of[-1,1])colP.push([X+s*2.7,Z-1,.2]);
 const edificio={id:'disco',tipo:'disco',nome:DISCO.nome,x:X,z:Z,px:X,pz:Z,libri:0};EDI.push(edificio);
 /* sala */
 const s=new THREE.Scene();s.background=new THREE.Color('#2c0f45');
 s.add(new THREE.HemisphereLight('#ffe3f6','#8a4fc0',.72));const fari=[0,1].map(i=>{const l=new THREE.PointLight(COL[i],.7,14);l.position.set(i?4:-4,4,0);s.add(l);return l});
 m('b','#4a1d6b',s,0,-.1,0,14,.2,13);for(let i=0;i<6;i++)for(let j=0;j<5;j++)m('b',tinte[(i*2+j*3)%5],s,-4+i*1.6,.01,-2.7+j*1.6,1.5,.04,1.5);
 m('b','#43195f',s,0,2.4,-6.5,14,5,.3);for(const k of[-1,1])m('b','#3a1454',s,k*7,2.4,0,.3,5,13);
 m(new THREE.PlaneGeometry(5.4,1.05),scritta(DISCO.nome,'#d82a72'),s,0,3.7,-6.3);m('b','#ff4f93',s,0,.04,6,2.4,.05,.9);
 m('b','#d82a72',s,0,.6,-4.6,3.6,1.2,1);m('b','#fff',s,0,1.23,-4.6,3.8,.1,1.2);for(const k of[-1,1]){m('c','#2c0f45',s,k*.95,1.32,-4.5,.42,.06,.42);m('c','#ffc23d',s,k*.95,1.36,-4.5,.12,.04,.12)}m(starG,'#ffc23d',s,0,.65,-4.08,.3,.3,.2);
 const casse=[];for(const k of[-1,1]){m('b','#1f0a33',s,k*3.4,1.3,-5.3,1.5,2.6,1.2);for(const y of[.8,1.9])casse.push(m('s',tinte[k>0?0:2],s,k*3.4,y,-4.7,y>1?.32:.5,y>1?.32:.5,.12))}
 const dj=persona({pelle:'#a96d4c',capelli:'#3a2028',taglio:'ricci',abito:'#ffc23d'});dj.position.set(0,.35,-5.55);s.add(dj);m('t','#ff4f93',dj.u.testa,0,.06,0,.6,.6,.5);
 const palle=[-1,1].map(k=>{m('b','#fff',s,k*2.7,4.9,-2.5,.03,.9,.03);return sfera(s,k*2.7,4.2,-2.5,.5)});
 const raggi=COL.slice(0,4).map((c,i)=>{const p=new THREE.Group();p.position.set(-4.5+i*3,5.2,-2);s.add(p);m('k',new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.16,depthWrite:false,blending:THREE.AdditiveBlending}),p,0,-2.6,0,1.1,5.2,1.1);return p});
 s.add(lucci(110,()=>[(Math.random()-.5)*13,.3+Math.random()*4.6,(Math.random()-.5)*12],.12,'#ffe3f6'));
 const gente=[['#f3c3a4','#e8b860','chignon','#58c2a8',-5.2,-1.6],['#c98c66','#241a22','corti','#6d8fd8',5.2,-1.6],['#f8d5bf','#b5502f','lunghi','#ffc55c',5.4,1.6]].map((v,i)=>{const o=persona({pelle:v[0],capelli:v[1],taglio:v[2],abito:v[3]});o.position.set(v[4],0,v[5]);o.rotation.y=-v[4]*.12;o.base=o.rotation.y;ombra(o,0,0,.5);s.add(o);return o});
 const col=[[-1.2,-4.8,1.2],[0,-4.8,1.2],[1.2,-4.8,1.2],[-3.4,-5.3,1],[3.4,-5.3,1],...gente.map(o=>[o.position.x,o.position.z,.35])];
 /* coriandoli */
 const cori=Array.from({length:30},(_,i)=>{const o=m(i%2?cuore:starG,tinte[i%5],s,0,-9,0,.13);o.visible=false;return o});let corT=0;
 const festa=()=>{corT=3.2;cori.forEach(o=>{o.visible=true;o.position.set((Math.random()-.5)*9,4+Math.random()*2.5,(Math.random()-.5)*7);o.vy=1.4+Math.random()*1.4})};
 /* mosse: b = battiti trascorsi, uguali per tutte */
 const balla=(o,k,b,base=0,suolo=0)=>{const u=o.u,w=Math.sin(b*PI),h=Math.abs(w);let y=0,rz=0,ry=base,gs=0,gd=0,sx=0,dx=0,sz=.35,dz=.35,te=w*.08;
  if(k==0){y=h*.42;sz=dz=1.2+h*1.2;gs=gd=-h*.35}
  else if(k==1){y=h*.08;rz=w*.1;sz=2.6+w*.3;dz=2.6-w*.3;gs=w*.2;gd=-w*.2}
  else if(k==2){ry=base+b*PI/2;y=h*.1;sz=dz=1.5;gs=w*.3;gd=-w*.3}
  else if(k==3){y=h*.06;rz=-w*.07;sx=-1.4+w*.8;dx=-1.4-w*.8;gs=w*.35;gd=-w*.35;te=w*.16}
  else{const q=Math.floor(b)%4;ry=base+[-.5,0,.5,0][q];sz=q%2?1.55:.2;dz=q%2?.2:1.55;sx=q%2?0:-1.5;dx=q%2?-1.5:0;te=[-.15,0,.15,0][q]}
  o.position.y=suolo+y;o.rotation.z=rz;o.rotation.y=ry;u.gs.rotation.x=gs;u.gd.rotation.x=gd;u.bs.rotation.x=sx;u.bd.rotation.x=dx;u.bs.rotation.z=-sz;u.bd.rotation.z=dz;u.testa.rotation.z=te};
 const composto=o=>{o.rotation.z=0;o.u.bs.rotation.z=-.35;o.u.bd.rotation.z=.35;o.u.testa.rotation.z=0};
 /* musica: tre brani originali che si alternano ogni 16 battute */
 const BRANI=[{b:[57,53,60,55],m:[12,0,16,19,0,16,12,0]},{b:[62,59,55,57],m:[0,12,15,0,19,15,0,12]},{b:[60,57,53,55],m:[19,16,0,12,16,0,19,24]}],hz=n=>440*2**((n-69)/12);
 let vol=null,rum=null,pross=0;
 const suona=(AC,si)=>{if(!AC||AC.state!='running'||!si){pross=0;if(vol){vol.gain.setTargetAtTime(0,AC?.currentTime||0,.05);const v=vol;vol=null;setTimeout(()=>v.disconnect(),400)}return}
  if(!vol){vol=AC.createGain();vol.gain.value=.55;vol.connect(AC.destination)}
  if(!rum){rum=AC.createBuffer(1,AC.sampleRate*.06,AC.sampleRate);const d=rum.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const passi=DISCO.bpm/30,ad=Date.now()/1000,fino=Math.floor((ad+.28)*passi);if(!pross||pross<ad*passi-1)pross=Math.ceil(ad*passi);
  const tono=(tipo,f,t,d,v,f2)=>{const o=AC.createOscillator(),q=AC.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d*.8);q.gain.setValueAtTime(.0001,t);q.gain.exponentialRampToValueAtTime(v,t+.008);q.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(q).connect(vol);o.start(t);o.stop(t+d+.02)};
  for(;pross<=fino;pross++){const n=pross,t=Math.max(AC.currentTime+.002,AC.currentTime+n/passi-ad),br=BRANI[Math.floor(n/128)%3],ba=Math.floor(n/8)%4,r=br.b[ba],q=n%8,min=[0,3,7],mag=[0,4,7],acc=(r==57||r==62||r==59)?min:mag;
   if(q%2==0)tono('sine',165,t,.2,.5,48);else{const c=AC.createBufferSource(),v=AC.createGain(),f=AC.createBiquadFilter();f.type='highpass';f.frequency.value=6500;c.buffer=rum;v.gain.value=.12;c.connect(f).connect(v).connect(vol);c.start(t);tono('triangle',hz(r-12),t,.2,.3)}
   if(q==0||q==3||q==6)acc.forEach(k=>tono('sawtooth',hz(r+k),t,.16,.035));
   const me=br.m[(q+ba)%8];if(me){const k=me-12;tono('triangle',hz(r+12+(k==4&&acc==min?3:k==3&&acc==mag?4:k)),t,.17,.1)}}};
 /* ogni fotogramma */
 let tinta=-1;
 const agg=(dt,t,dentro,mossaTua)=>{pallaP.rotation.y=t*.7;palle.forEach(p=>p.rotation.y=t*.7);const b=battito(),i=Math.floor(b);if(i!=tinta){tinta=i;tinte.forEach((q,k)=>q.color.set(COL[(k+i)%5]))}if(!dentro)return;
  fari.forEach((l,k)=>{l.color.set(COL[(i+k*2)%5]);l.position.x=Math.sin(t*.9+k*PI)*4.5});raggi.forEach((r,k)=>{r.rotation.z=Math.sin(t*1.1+k*1.4)*.45;r.rotation.x=Math.cos(t*.8+k)*.25});
  const h=1-(b%1);casse.forEach((c,k)=>{const q=(k%2?.32:.5)*(1+h*.14);c.scale.set(q,q,.12)});
  gente.forEach((o,k)=>balla(o,mossaTua>=0?mossaTua:(Math.floor(b/16)+k*2)%5,b,o.base));balla(dj,1,b,0,.35);
  if(corT>0){corT-=dt;cori.forEach((o,k)=>{o.position.y-=o.vy*dt;o.rotation.y+=dt*(2+k%3);if(o.position.y<.1||corT<=0)o.visible=false})}};
 return{scena:s,col,edificio,agg,balla,composto,battito,suona,festa}};
