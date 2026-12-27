{
const prova={},$=i=>document.getElementById(i), PI=Math.PI, rnd=a=>a[Math.random()*a.length|0], mix=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
/* ---------- salvataggio ---------- */
const KEY='giulia.v1', base={tok:0,xp:0,vesti:['rosa'],abito:'rosa',acc:[],metti:[],casa:[],libri:[],letti:[],risolti:[],visite:{},viaggi:{},tappe:{},premi:[],grinta:0,suoni:true};
let S={...base}; try{S={...base,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}
let ultS=JSON.stringify(S),sporco=false;
const salva=()=>{if(JSON.stringify(S)==ultS)return;S.rev=(S.rev||0)+1;ultS=JSON.stringify(S);sporco=true;try{localStorage.setItem(KEY,ultS)}catch{}};
/* ---------- tempo di gioco: LIMITE_MIN minuti ogni FINESTRA_ORE ore (vedi dati.js) ---------- */
const KT='giulia.tempo',LIM=LIMITE_MIN*60,FIN=FINESTRA_ORE*36e5;
let T={da:0,us:0,vis:0};
const ora=()=>Math.max(Date.now(),T.vis||0);
const unisci=t=>{if(!t||!(t.da>0))return;const n=ora();T.vis=Math.max(T.vis||0,Math.min(t.vis||0,Date.now()));if(n>=t.da+FIN)return;if(T.da&&n<T.da+FIN){T.da=Math.min(T.da,t.da);T.us=Math.max(T.us,t.us)}else{T.da=t.da;T.us=t.us}};
const leggiT=()=>{try{unisci(JSON.parse(localStorage.getItem(KT)||'null'))}catch{}},scriviT=()=>{T.vis=ora();try{localStorage.setItem(KT,JSON.stringify(T))}catch{}};
const resta=()=>{if(T.da&&ora()>=T.da+FIN){T.da=0;T.us=0}return Math.max(0,LIM-T.us)};
leggiT();
/* copia sull'account, così il limite e i progressi restano anche se il telefono cancella i dati della pagina */
let nube=null,nubeOk=false,invio=false,ultInvio=0;
const manda=async()=>{if(!nube||!nubeOk||invio)return;invio=true;sporco=false;ultInvio=performance.now();try{await nube.set({S:JSON.parse(ultS),T:{...T}})}catch{sporco=true}invio=false};
const collega=(async()=>{try{if(!window.claude?.use)return;const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;nube=db.doc('data/users/'+id+'/giulia');
 const q=await nube.get();if(q.metadata?.fromCache&&!q.exists)return;if(q.exists){const d=q.data();unisci(d.T);if(d.S&&(d.S.rev||0)>(S.rev||0)){Object.assign(S,JSON.parse(JSON.stringify(d.S)));ultS=JSON.stringify(S);try{localStorage.setItem(KEY,ultS)}catch{}}}
 nubeOk=true;scriviT();if(pronto)hud();manda()}catch{}})();let pronto=false;
/* ---------- suoni ---------- */
let AC; const nota=(f,t=0,d=.18,v=.08)=>{if(!S.suoni||!AC)return;const o=AC.createOscillator(),g=AC.createGain(),q=AC.currentTime+t;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,q);g.gain.linearRampToValueAtTime(v,q+.01);g.gain.exponentialRampToValueAtTime(.0001,q+d);o.connect(g).connect(AC.destination);o.start(q);o.stop(q+d+.02)};
const festa=()=>[659,784,988,1319].forEach((f,i)=>nota(f,i*.08,.35)), tic=()=>nota(880,0,.08,.04), giu=()=>[440,370].forEach((f,i)=>nota(f,i*.12,.25));
/* ---------- 3D ---------- */
let R;
try{R=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'})}catch(e){$('itx').textContent='Questo telefono o browser non riesce ad aprire il 3D. Prova con Chrome o Safari aggiornati.';throw e}
let PR=Math.min(devicePixelRatio||1,2);R.setPixelRatio(PR);
const cam=new THREE.PerspectiveCamera(42,1,.1,220);
const gc=document.createElement('canvas');gc.width=4;gc.height=1;{const x=gc.getContext('2d');['#b9b9b9','#dcdcdc','#fff','#fff'].forEach((c,i)=>{x.fillStyle=c;x.fillRect(i,0,1,1)})}
const grad=new THREE.CanvasTexture(gc);grad.minFilter=grad.magFilter=THREE.NearestFilter;
const mats={},mat=c=>mats[c]||(mats[c]=new THREE.MeshToonMaterial({color:c,gradientMap:grad}));
const lum={},luce=c=>lum[c]||(lum[c]=new THREE.MeshBasicMaterial({color:c}));
const G={s:new THREE.SphereGeometry(1,24,18),b:new THREE.BoxGeometry(1,1,1),c:new THREE.CylinderGeometry(1,1,1,24),k:new THREE.ConeGeometry(1,1,24),p:new THREE.ConeGeometry(1,1,4),
 cap:new THREE.SphereGeometry(1,28,18,0,PI*2,0,PI*.52),veste:new THREE.CylinderGeometry(.24,.5,.8,22),t:new THREE.TorusGeometry(1,.12,10,30),d:new THREE.CircleGeometry(1,30)};
const m=(g,c,p,x=0,y=0,z=0,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(G[g]||g,c.isMaterial?c:mat(c));o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.set(rx,ry,rz);p.add(o);return o};
const starG=(()=>{const s=new THREE.Shape();for(let i=0;i<10;i++){const r=i%2?.45:1,a=i*PI/5+PI/2;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}s.closePath();return new THREE.ExtrudeGeometry(s,{depth:.25,bevelEnabled:false})})();
const omb=new THREE.MeshBasicMaterial({color:'#8a1c55',transparent:true,opacity:.2,depthWrite:false});
const ombra=(p,x,z,r,q=r,y=.03)=>m('d',omb,p,x,y,z,r,q,1,-PI/2);
const scritta=(t,bg,fg='#fff',w=512,h=112)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),tx=new THREE.CanvasTexture(c);const d=()=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';let s=64;do{x.font=`600 ${s}px Fredoka,Nunito,sans-serif`;s-=3}while(x.measureText(t).width>w-40);x.fillText(t,w/2,h/2+4);tx.needsUpdate=true};d();document.fonts?.load('600 60px Fredoka').then(d,()=>{});tx.anisotropy=4;return new THREE.MeshBasicMaterial({map:tx})};
/* ---------- persone ---------- */
function persona(l){
 const g=new THREE.Group(),P=l.pelle,H=l.capelli;g.u={};const giu_=l.giulia;
 for(const s of[-1,1]){const q=new THREE.Group();q.position.set(s*.15,.5,0);g.add(q);m('c',P,q,0,-.2,0,.08,.4,.08);m('s',giu_?'#d82a72':'#6b3550',q,0,-.42,.05,.12,.09,.17);g.u[s<0?'gs':'gd']=q}
 g.u.veste=m('veste',l.abito,g,0,.82,0);if(giu_){m(new THREE.CylinderGeometry(.325,.5,.55,18,1,true,-.62,1.24),'#fff6f9',g,0,.75,0);m(starG,'#ffc23d',g,0,.76,.42,.09,.09,.1,-.3)}
 for(const s of[-1,1]){const q=new THREE.Group();q.position.set(s*.27,1.13,0);q.rotation.z=s*.35;g.add(q);m('s',l.abito,q,0,-.03,0,.13);m('c',P,q,0,-.24,0,.065,.4,.065);m('s',P,q,0,-.46,0,.09);g.u[s<0?'bs':'bd']=q}
 const t=new THREE.Group();t.position.y=1.66;g.add(t);g.u.testa=t;
 m('s',P,t,0,0,0,.52,.49,.48);for(const s of[-1,1])m('s',P,t,s*.51,-.05,0,.08,.11,.07);
 g.u.occhi=[];
 for(const s of[-1,1]){const e=new THREE.Group();e.position.set(s*.19,-.02,.435);e.rotation.y=s*.28;t.add(e);g.u.occhi.push(e);const k=giu_?1.18:1;
  m('s',luce('#fff'),e,0,0,0,.105*k,.13*k,.04);m('s',luce(giu_?'#8a3d24':'#3a2030'),e,-s*.012,-.005,.022,.074*k,.1*k,.035);m('s',luce('#1d0d18'),e,-s*.012,-.01,.04,.043*k,.06*k,.022);m('s',luce('#fff'),e,.025,.045,.058,.026*k,.03*k,.01);
  if(giu_)for(let i=0;i<3;i++)m('b',luce('#3a1626'),e,s*(.05+i*.036),.135-i*.024,.02,.016,.062,.012,0,0,-s*(.35+i*.3));
  m('b',luce(l.taglio=='velo'?'#3a2028':H),t,s*.2,.2,.45,.14,.028,.03,-.3,s*.3,-s*.12);
  m('s',luce('#ff9ab5'),t,s*.32,-.16,.35,.075,.045,.03,0,s*.7)}
 m('s',P,t,0,-.09,.48,.04);m(new THREE.TorusGeometry(.085,.017,6,16,PI),luce('#a8264f'),t,0,-.17,.45,1,1,1,.25,0,PI);
 const T=l.taglio;
 if(T!='calvo')m('cap',H,t,0,.035,-.03,.565,.55,.545,-.42);
 if(T=='lunghi'){m('s',H,t,0,-.3,-.27,.5,.62,.25);for(const s of[-1,1]){m('s',H,t,s*.47,-.25,-.06,.13,.45,.17,0,0,s*.1);m('s',H,t,s*.24,.36,.31,.3,.13,.15,.5,0,-s*.5)}}
 if(T=='corti')m('s',H,t,.08,.4,.25,.36,.12,.2,.4,0,-.15);
 if(T=='chignon'){m('s',H,t,0,.58,-.18,.23);m('s',H,t,0,.38,.27,.36,.1,.16,.5)}
 if(T=='ricci')for(let i=0;i<14;i++){const a=i/14*PI*2;m('s',H,t,Math.sin(a)*.44,.24+.12*Math.cos(a*3)+(Math.cos(a)>.5?.1:-.06),Math.cos(a)*.4-.06,.19)}
 if(T=='velo'){m('s',H,t,0,-.36,-.04,.42,.24,.38);for(const s of[-1,1])m('s',H,t,s*.46,-.12,.02,.14,.4,.26)}
 if(T=='calvo')for(const s of[-1,1])m('s',H,t,s*.48,.04,-.12,.12,.17,.2);
 if(l.baffi)for(const s of[-1,1])m('s',H,t,s*.09,-.14,.49,.1,.045,.04,0,0,-s*.25);
 if(l.barba){m('s',H,t,0,-.33,.2,.34,.2,.27)}
 if(l.occhiali)occhiali(t);
 return g}
function occhiali(t){for(const s of[-1,1])m('t','#5a1238',t,s*.19,-.02,.51,.145,.145,.12,0,s*.2);m('b','#5a1238',t,0,0,.53,.09,.022,.02)}
const giulia=persona({giulia:1,pelle:'#f8cdb0',capelli:'#7a3b2a',taglio:'lunghi',abito:'#ff6fa8'});
const faiAcc=t=>{const acc={};const n=k=>{const g=new THREE.Group();t.add(g);return acc[k]=g};
 let g=n('stelle');for(const s of[-1,1])m(starG,'#ffc23d',g,s*.4,.32,.42,.13,.13,.13,0,s*.6);
 occhiali(n('occhiali'));g=n('basco');m('s','#c21f66',g,.08,.52,-.08,.5,.17,.46,0,0,-.18);m('s','#c21f66',g,.13,.71,-.08,.05);
 g=n('corona');m('c','#ffc23d',g,0,.58,-.05,.24,.1,.24);for(let i=0;i<7;i++){const a=i/7*PI*2;m('k','#ffc23d',g,Math.sin(a)*.21,.7,Math.cos(a)*.21-.05,.06,.18,.06)}return acc};const acc=faiAcc(giulia.u.testa);
const vesti=()=>{giulia.u.veste.material=mat(S.abito=='rosa'?daAspetto(S.io).abito:VESTITI.find(v=>v.id==S.abito).col);for(const k in acc)acc[k].visible=S.metti.includes(k)};
/* ---------- luccichii ---------- */
const lucci=(n,f,size,col='#fff')=>{const p=new Float32Array(n*3),q=new Float32Array(n);for(let i=0;i<n;i++){const v=f();p.set(v,i*3);q[i]=Math.random()*99}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('q',new THREE.BufferAttribute(q,1));
 return new THREE.Points(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:tempo,s:{value:size},c:{value:new THREE.Color(col)}},
 vertexShader:'attribute float q;uniform float t,s;varying float a;void main(){vec4 v=modelViewMatrix*vec4(position,1.);a=pow(.5+.5*sin(t*(1.+fract(q)*1.6)+q),5.);gl_PointSize=s*(.5+a)*2600./-v.z;gl_Position=projectionMatrix*v;}',
 fragmentShader:'uniform vec3 c;varying float a;void main(){vec2 p=abs(gl_PointCoord-.5)*2.;float d=pow(p.x,.5)+pow(p.y,.5);float k=smoothstep(1.,.55,d);if(k*a<.02)discard;gl_FragColor=vec4(c,k*a);}'}))};
const tempo={value:0};
const luci=s=>{s.add(new THREE.HemisphereLight('#fff4fa','#ffb0cf',.78));const d=new THREE.DirectionalLight('#fff0dc',.42);d.position.set(6,14,10);s.add(d)};
function aereo(){const g=new THREE.Group();m('s','#fff',g,0,0,0,2.6,.62,.62);m('s','#ff8fc0',g,0,-.12,0,2.45,.55,.6);m('s',luce('#8fd8f8'),g,2.05,.2,0,.42,.26,.4);m('b','#ff4f93',g,-.1,-.05,0,.95,.1,5.2,0,0,0);m('b','#ff4f93',g,-2.2,.75,0,.6,1.2,.1,0,0,.35);m('b','#ff4f93',g,-2.2,.2,0,.5,.08,1.8);for(let i=0;i<6;i++)for(const k of[-1,1])m('s',luce('#8fd8f8'),g,-1.2+i*.48,.16,k*.6,.12,.13,.05);for(const k of[-1,1])m('c','#ffc23d',g,.25,-.32,k*1.45,.2,.75,.2,0,0,PI/2);m(starG,'#ffc23d',g,-2.32,.95,.1,.2);return g}
/* ---------- paese ---------- */
const paese=new THREE.Scene();paese.background=new THREE.Color('#ffc4d8');paese.fog=new THREE.Fog('#ffc9da',38,95);luci(paese);
{const g=new THREE.SphereGeometry(100,24,16),c=[],a=g.attributes.position,k=new THREE.Color();for(let i=0;i<a.count;i++){const y=a.getY(i)/100;k.set('#ffe3c8').lerp(new THREE.Color('#ff9cc4'),Math.min(1,Math.max(0,y*3.2)));if(y>.3)k.lerp(new THREE.Color('#b58be8'),Math.min(1,(y-.3)*1.8));c.push(k.r,k.g,k.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));paese.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false})))}
m('c','#ffb8d2',paese,0,-.5,0,31,1,31);m('d',luce('#ffd9e6'),paese,0,.012,0,16.5,16.5,1,-PI/2);m('d',luce('#ffeaf1'),paese,0,.018,0,6,6,1,-PI/2);
m('d',luce('#ffc6e4'),paese,0,-.6,0,95,95,1,-PI/2);
for(let i=0;i<9;i++){const a=(i-4)/4*1.25;m('s',i%2?'#f7a8d6':'#ff93c0',paese,Math.sin(a)*70,-6,-Math.cos(a)*70,17,14+i%3*6,12)}
const EDI=[...RISTORANTI.map((r,i)=>({...r,tipo:'rist',idx:i})),
 {id:'moda',tipo:'moda',nome:'Boutique',col:'#ff4f93',muro:'#ffe0ec'},{id:'libri',tipo:'libri',nome:'Libreria',col:'#b862c4',muro:'#fbdcfb'},
 {id:'dolci',tipo:'dolci',nome:'Pasticceria',col:'#ff9aa8',muro:'#fff0f0'},{id:'casa',tipo:'casa',nome:'Casa di Giulia',col:'#ff86b8',muro:'#ffe6f0'},{id:'volo',tipo:'volo',nome:'Aeroporto',col:'#7d8fe8',muro:'#eef0ff'}];
const posti=['casa','moda','teiera','lampone','corallo','volo','giada','lilla','libri','dolci'],colP=[];
posti.forEach((id,i)=>{const e=EDI.find(x=>x.id==id),a=(i-4.5)*.435,X=Math.sin(a)*21,Z=-Math.cos(a)*21,g=new THREE.Group();g.position.set(X,0,Z);g.rotation.y=-a;paese.add(g);
 e.x=X;e.z=Z;e.px=Math.sin(a)*16.5;e.pz=-Math.cos(a)*16.5;colP.push([X,Z,3.7]);const h=4+(i%3)*.5;
 ombra(g,0,.3,4,3.6);m('b',e.muro,g,0,h/2,0,6,h,5);m('b','#fff6f9',g,0,.2,0,6.2,.4,5.2);
 if(i%2)m('p',e.col,g,0,h+1.1,0,4.9,2.2,4.3,0,PI/4);else{m('b',e.col,g,0,h+.2,0,6.5,.45,5.5);m('s',e.col,g,0,h+.4,0,2.3,1.5,2.1);m(starG,'#ffc23d',g,0,h+2.3,0,.45)}
 m('b',e.col,g,0,1.25,2.5,1.5,2.5,.12);m('c',e.col,g,0,2.5,2.5,.75,.12,.75,PI/2);m('s','#ffc23d',g,.5,1.2,2.62,.09);
 for(const s of[-1,1]){m('b','#fff',g,s*1.95,1.55,2.5,1.5,1.5,.1);m('b',luce('#fff0b8'),g,s*1.95,1.55,2.56,1.25,1.25,.05);m('b','#fff',g,s*1.95,1.55,2.6,.07,1.25,.04);m('b','#b45a86',g,s*1.95,.62,2.75,1.5,.3,.4);for(let k=0;k<4;k++)m('s',['#ff4f93','#fff','#ffc23d','#a980e0'][k],g,s*1.95-.52+k*.35,.87,2.78,.17)}
 for(let k=0;k<10;k++)m('b',k%2?'#fff':e.col,g,-2.7+k*.6,2.85,2.95,.6,.08,1.1,.4);
 m(new THREE.PlaneGeometry(4.6,1),scritta(e.nome,e.col),g,0,3.6,2.56);
 e.lucc=g;if(e.id=='volo'){m('c','#fff',g,2.2,h+1.6,-.6,.55,3.2,.55);m('c','#7d8fe8',g,2.2,h+3.4,-.6,1,.8,1);m('c',luce('#dff4ff'),g,2.2,h+3.5,-.6,1.04,.4,1.04);m('k','#ff4f93',g,2.2,h+4.2,-.6,1,.8,1);const a=aereo();a.scale.setScalar(.62);a.position.set(-1.1,h+2.6,1.2);a.rotation.set(.12,-.7,.1);g.add(a)}});
// fontana
{ombra(paese,0,0,3);m('c','#fff',paese,0,.3,0,2.5,.6,2.5);m('c',luce('#ff9fd0'),paese,0,.56,0,2.2,.12,2.2);m('c','#ffd0e2',paese,0,1.1,0,.35,1.3,.35);m('c','#fff',paese,0,1.75,0,1.1,.2,1.1);m('c',luce('#ff9fd0'),paese,0,1.82,0,.95,.1,.95)}
const stella=m(starG,'#ffc23d',paese,0,3,0,.65);colP.push([0,0,2.7]);
const inst=(g,c,l)=>{const o=new THREE.InstancedMesh(G[g],mat(c),l.length),d=new THREE.Object3D();l.forEach((v,i)=>{d.position.set(v[0],v[1],v[2]);d.scale.set(v[3],v[4]??v[3],v[5]??v[3]);d.updateMatrix();o.setMatrixAt(i,d.matrix)});o.frustumCulled=false;paese.add(o)};
{const al=[];for(let i=0;i<11;i++){const a=(i-5)*.435;al.push([Math.sin(a)*20.4,-Math.cos(a)*20.4])}for(let i=0;i<18;i++){const a=(i-8.5)*.25;al.push([Math.sin(a)*28,-Math.cos(a)*28])}
 inst('c','#b06a7e',al.map(p=>[p[0],.9,p[1],.16,1.8,.16]));inst('s','#ff8fbd',al.map(p=>[p[0],2.6,p[1],1.15]));inst('s','#ffb7d5',al.map(p=>[p[0]+.5,3.2,p[1]+.3,.75]));inst('s','#ff77ae',al.map(p=>[p[0]-.65,2.3,p[1]+.35,.7]));al.slice(0,11).forEach(p=>{ombra(paese,p[0],p[1],1.2);colP.push([p[0],p[1],.5])});
 const la=[];for(let i=0;i<8;i++){const a=i/8*PI*2+.39;la.push([Math.sin(a)*9,Math.cos(a)*9])}la.forEach(p=>colP.push([p[0],p[1],.35]));
 inst('c','#fff',la.map(p=>[p[0],1.3,p[1],.07,2.6,.07]));for(let k=0;k<5;k++)inst('s','#ff6fa8',la.map(p=>[p[0]+Math.sin(k*1.257)*.27,2.8,p[1]+Math.cos(k*1.257)*.27,.2,.11,.2]));la.forEach(p=>m('s',luce('#fff3b0'),paese,p[0],2.85,p[1],.2));
 const fi=[[],[],[]];for(let i=0;i<150;i++){const a=Math.random()*PI*2,r=16.8+Math.random()*12.5;const x=Math.sin(a)*r,z=Math.cos(a)*r;if(colP.every(c=>Math.hypot(x-c[0],z-c[1])>c[2]-.4))fi[i%3].push([x,.12,z,.13])}inst('s','#fff',fi[0]);inst('s','#ff4f93',fi[1]);inst('s','#ffd86b',fi[2]);
 for(const s of[-1,1]){m('b','#fff',paese,s*5,.55,11,2.2,.14,.7);m('b','#ff8fbd',paese,s*5,1,11.3,2.2,.6,.1);m('b','#fff',paese,s*5,.28,11,1.8,.5,.4);colP.push([s*5,11,1.1])}}
paese.add(lucci(420,()=>{const a=Math.random()*6.3,r=Math.random()*29;return[Math.sin(a)*r,.08,Math.cos(a)*r]},.11));
paese.add(lucci(260,()=>[(Math.random()-.5)*46,1+Math.random()*9,(Math.random()-.5)*40-4],.13,'#fff6c9'));
/* petali */{const n=130,a=new Float32Array(n*3),q=new Float32Array(n);for(let i=0;i<n;i++){a[i*3]=(Math.random()-.5)*56;a[i*3+1]=Math.random()*13;a[i*3+2]=(Math.random()-.5)*52-4;q[i]=Math.random()*99}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));g.setAttribute('q',new THREE.BufferAttribute(q,1));
 const o=new THREE.Points(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:tempo},vertexShader:'attribute float q;uniform float t;varying float a;void main(){vec3 p=position;p.y=mod(p.y-t*(.5+fract(q)*.5),13.);p.x+=sin(t*.8+q)*1.2;a=t*1.3+q;vec4 v=modelViewMatrix*vec4(p,1.);gl_PointSize=min(26.,260./-v.z);gl_Position=projectionMatrix*v;}',fragmentShader:'varying float a;void main(){vec2 p=gl_PointCoord-.5;float c=cos(a),s=sin(a);p=vec2(c*p.x-s*p.y,(s*p.x+c*p.y)*1.8);if(dot(p,p)>.2)discard;gl_FragColor=vec4(1.,.45+.2*p.x,.7,.9);}'}));o.frustumCulled=false;paese.add(o)}
const cuore=(()=>{const h=new THREE.Shape();h.moveTo(0,-1);h.bezierCurveTo(-1.6,.2,-.9,1.3,0,.5);h.bezierCurveTo(.9,1.3,1.6,.2,0,-1);return new THREE.ExtrudeGeometry(h,{depth:.35,bevelEnabled:false,curveSegments:8})})();
EDI.forEach((e,i)=>{for(const k of[-1,1])m(cuore,k*(i%2?1:-1)>0?'#ff4f93':'#fff',e.lucc,k*2.75,3.7,2.55,.26,.26,.4)});
paese.add(lucci(90,()=>[(Math.random()-.5)*60,-.4,33+Math.random()*20],.2));
const stelleLibri=LIBRI.map((l,i)=>{const o=m(starG,luce(l.col),paese,(i-2.5)*7,17+(i%2)*3,-44,1.3);o.material=new THREE.MeshBasicMaterial({color:l.col,fog:false});return o});
const passanti=[['#f3c3a4','#5b3324','chignon','#7fbfe0'],['#a96d4c','#2b1a20','corti','#ffc55c'],['#f8d5bf','#d98a3d','lunghi','#58c2a8'],['#c98c66','#3a2028','ricci','#fff']].map((v,i)=>{const o=persona({pelle:v[0],capelli:v[1],taglio:v[2],abito:v[3]});o.a=i*1.6+.7;o.r=11.6+i%2*1.4;o.v=(i%2?-1:1)*.055;ombra(o,0,0,.5);paese.add(o);return o});
/* ---------- interni ---------- */
function stanza(col,muro,nome){const s=new THREE.Scene();s.background=new THREE.Color(muro);luci(s);m('b','#ffe9f0',s,0,-.1,0,14,.2,13);
 for(let i=0;i<7;i++)for(let j=0;j<6;j++)if((i+j)%2)m('b','#ffd3e2',s,-6+i*2,.005,-5.4+j*2.16,2,.02,2.160);
 m('b',muro,s,0,2.4,-6.5,14,5,.3);for(const k of[-1,1])m('b',muro,s,k*7,2.4,0,.3,5,13);m('b',col,s,0,.55,-6.32,14,1.1,.1);
 for(const k of[-1,1]){m('b','#fff',s,k*4.6,3,-6.3,2.2,1.9,.1);m('b',luce('#ffd0b8'),s,k*4.6,3,-6.24,1.9,1.6,.06);m('b','#fff',s,k*4.6,3,-6.2,.08,1.6,.05)}
 m(new THREE.PlaneGeometry(4.8,1.05),scritta(nome,col),s,0,3.1,-6.2);m('b',col,s,0,.04,6,2.4,.05,.9);s.add(lucci(60,()=>[(Math.random()-.5)*13,.3+Math.random()*4,(Math.random()-.5)*12],.09));return s}
const TAV=[[-2.95,-1.9],[2.95,-1.9],[-2.95,2.6],[2.95,2.6]],TAV5=[[-3.8,-1.9],[3.8,-1.9],[-2.95,2.6],[2.95,2.6],[0,-1.9]];
const sale=RISTORANTI.map(r=>{const s=stanza(r.col,r.muro,r.nome),col=[];
 m('b',r.col,s,0,.6,-4.7,5,1.2,1);m('b','#fff',s,0,1.23,-4.7,5.3,.1,1.2);for(let i=0;i<5;i++){m('c','#fff',s,-1.8+i*.9,1.32,-4.6,.3,.06,.3);m('s',['#ffc23d','#ff6fa8','#58c2a8','#fff','#a980e0'][i],s,-1.8+i*.9,1.42,-4.6,.18,.13,.18)}
 col.push([-1.6,-4.7,1.3],[0,-4.7,1.3],[1.6,-4.7,1.3]);
 for(const k of[-1,1]){m('c','#fff',s,k*6.1,.35,-5.4,.42,.7,.42);m('s','#ff9cc8',s,k*6.1,1.2,-5.4,.6,.7,.6);m('s','#ff8fbd',s,k*5.8,1.6,-5,.17)}
 const cl=r.clienti.map((c,i)=>{const[x,z]=(r.clienti.length>4?TAV5:TAV)[i];ombra(s,x,z-.2,1.7);m('c','#fff',s,x,.95,z,1.15,.1,1.15);m('c',r.col,s,x,.9,z,1.2,.06,1.2);m('c','#fff',s,x,.45,z,.13,.9,.13);m('b',r.col,s,x,1,z-1.55,.9,1.1,.14);m('c','#fff',s,x+.5,1.02,z+.3,.28,.04,.28);m('c','#fff',s,x-.6,1.12,z,.08,.22,.08);m('s','#ff4f93',s,x-.6,1.32,z,.14);
  const o=persona(c.look);o.position.set(x,.15,z-1.08);s.add(o);const f=m(starG,'#ffc23d',s,x,3,z-1.1,.22);col.push([x,z-.35,1.55]);return{...c,o,f,x,z,fatto:false}});
 return{scena:s,col,clienti:cl,r,box:1}});
const casa=(()=>{const s=stanza('#ff8fbd','#ffe3ee','Casa di Giulia'),o={},col=[[-4.6,-4.3,1.9]];m('b','#fff',s,-4.6,.35,-4.3,2.6,.7,3.6);m('b','#ff8fbd',s,-4.6,.78,-3.7,2.5,.3,2.4);m('s','#fff',s,-4.6,.95,-5.4,.9,.22,.45);m('b','#ff6fa8',s,-4.6,1.1,-6.1,2.8,1.7,.2);
 const n=k=>{const g=new THREE.Group();s.add(g);return o[k]=g};let g=n('tappeto');for(let i=0;i<6;i++)m('c','#ff9fc6',g,Math.sin(i*1.047)*1.3,.03,Math.cos(i*1.047)*1.3+1,1,.05,1);m('c','#ffe08a',g,0,.05,1,1,.05,1);
 g=n('pianta');m('c','#ffc23d',g,5.6,.4,2.6,.5,.8,.5);for(let i=0;i<7;i++)m('s','#ff9cc8',g,5.6+Math.sin(i)*.45,1.5+i*.16,2.6+Math.cos(i)*.4,.3,.75,.16,0,i,.4);
 g=n('lampada');m('c','#fff',g,-2.6,1.1,-5.3,.06,2.2,.06);m('c','#fff',g,-2.6,.05,-5.3,.4,.1,.4);m('s',luce('#fff3b0'),g,-2.6,2.4,-5.3,.5);
 g=n('divano');m('s','#fff',g,4.6,.5,-1,1,.55,1.9);m('s','#ffe0ec',g,5.5,1,-1,.5,.95,1.9);for(const k of[-1,1])m('s','#fff',g,4.8,.8,-1+k*1.75,.9,.6,.45);
 g=n('libreria');m('b','#b0608a',g,2.6,1.5,-5.9,2.6,3,.6);for(let j=0;j<3;j++){m('b','#ffe0ec',g,2.6,.65+j*.9,-5.65,2.3,.72,.2);for(let i=0;i<9;i++)m('b',LIBRI[(i+j)%6].col,g,1.62+i*.24,.58+j*.9,-5.5,.17,.5+(i%3)*.06,.25)}
 return{scena:s,col,o,box:1}})();
const disco=creaDiscoteca({THREE,m,luce,persona,starG,cuore,scritta,lucci,ombra,paese,colP,EDI});
/* ---------- stato di gioco ---------- */
let AM=null,specchio=false;
let dove='ini',sala=null,scena=paese,bloc=false,meta=null,vicino=null,fuoco=null;const pos=giulia.position;paese.add(giulia);ombra(giulia,0,0,.55);pos.set(0,0,4.6);
const tasti={},joy={on:false,x:0,y:0};
let grA=-1,qui=null;const nViste=()=>Object.keys(S.viaggi).length;
const hud=()=>{$('tok').textContent=S.tok;let i=GRADI.findLastIndex?GRADI.findLastIndex(g=>S.xp>=g[0]):GRADI.filter(g=>S.xp>=g[0]).length-1;const a=GRADI[i],b=GRADI[i+1];$('gn').textContent=a[1];$('gb').style.width=(b?(S.xp-a[0])/(b[0]-a[0])*100:100)+'%';$('snd').textContent=S.suoni?'Suoni sì':'Suoni no';
 if(grA>=0&&i>grA)setTimeout(()=>avviso('Nuovo livello: '+a[1]),1500);grA=i;
 stelleLibri.forEach((s,k)=>s.visible=S.letti.includes(LIBRI[k].id));for(const k in casa.o)casa.o[k].visible=S.casa.includes(k);vesti();
 let t;const n=S.letti.length,nl=LIBRI.find(l=>!S.libri.includes(l.id)),dl=S.libri.find(l=>!S.letti.includes(l)),mal=RISTORANTI.find(r=>!S.risolti.includes(r.id)&&S.letti.includes(MALINTESI[r.id].libro)&&n>=r.libri);
 if(dove=='sala'){const r=sala.clienti.filter(c=>!c.fatto).length;t=r?`Clienti da servire: ${r}`:'Sala servita! Esci o torna più tardi'}
 else if(dove=='estero'){const v=stato(qui),n=['p','c','f'].filter(k=>!v[k]);t=n.length?`${qui.citta}: ${n.map(k=>({p:'parla',c:'assaggia',f:'foto'})[k]).join(', ')}`:tappe(qui).some(t=>!stato(t).f)?'Riparti: ci sono altre tappe da vedere':`Visita completa! Nazioni ${nViste()} di ${MONDO.length}`}
 else if(dove=='volo')t='In volo verso '+qui.citta;else if(!nViste()&&S.tok>=12&&S.xp)t='Hai i token per un volo: vai all’Aeroporto';else if(dl)t='Leggi il libro nuovo in Libreria';else if(mal&&S.xp)t=`Risolvi il malinteso: ${mal.nome}`;else if(nl&&S.tok>=nl.costo)t='Hai i token per un libro: vai in Libreria';else if(n==LIBRI.length)t=nViste()<MONDO.length?`Nazioni viste: ${nViste()} di ${MONDO.length}`:'Hai letto tutti i libri e visto tutto il mondo';else t='Prendi le ordinazioni nei ristoranti';
 $('mt').textContent=t;salva()};
let avT;const avviso=t=>{const a=$('av');a.textContent=t;a.style.opacity=1;clearTimeout(avT);avT=setTimeout(()=>a.style.opacity=0,2300)};
const guad=(t,x)=>{S.tok+=t;S.xp+=x;hud()};
/* ---------- pannelli ---------- */
const pan=(h,az={})=>{bloc=true;meta=null;joy.on=false;$('joy').hidden=true;$('az').hidden=true;const p=$('pan');p.innerHTML=h;p.hidden=false;p.scrollTop=0;p.classList.remove('su');void p.offsetWidth;p.classList.add('su');p.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{tic();const[k,v]=b.dataset.a.split(':');az[k](v,b)})};
const chiudi=()=>{zitto();$('pan').hidden=true;bloc=false;fuoco=null;if(sala)sala.clienti.forEach(o=>{o.o.visible=true;o.f.visible=!o.fatto});hud()};
const bt=(a,t,c='')=>`<button data-a="${a}" class="${c}">${t}</button>`;
/* ---------- voci ---------- */
const fr=f=>typeof f=='string'?f:`<span lang="${/[\u4e00-\u9fff]/.test(f[0])?'zh-CN':/[öü]|Pota|gnara|Come ala|Che bu|edóm|Mòla/.test(f[0])?'lmo':'en'}">${f[0]}</span>${f[2]?`<small class="py">${f[2]}</small>`:''}${f[1]?`<small class="tr">${f[1]}</small>`:''}`;
const zitto=VOCI.zitto;const parlato=(ff,lg,c,coda)=>{if(S.suoni)VOCI.di(ff,lg,c.nome,c.m,coda)};const IO={nome:'Giulia'};
function parla(c){fuoco=c;const lato=c.x>0?-1:1;pos.set(c.x+lato*1.75,0,c.z-.95);giulia.rotation.y=-lato*.75;sala.clienti.forEach(o=>o.o.visible=o.f.visible=o.z<=c.z&&(o==c||!o.fatto||o.z<=c.z));sala.clienti.forEach(o=>o.f.visible=!o.fatto&&o.z<=c.z);const k=sala.r.id+c.nome,v=S.visite[k]||0,r=sala.r,lg=r.lingua||'it',L=LINGUE[lg],it=lg=='it';
 const saluto=v?rnd([...L.torna,c.ciao]):c.ciao;
 const quanti=Math.min(4,2+(v>0)+(S.xp>150)),scelti=(window.ORDINI?.[c.nome]||[]).filter(o=>o.p.length==quanti),scelto=scelti.length?rnd(scelti):null,ord=scelto?scelto.p:mix(r.menu).slice(0,quanti),mai=scelto?scelto.no:r.menu.find(x=>!ord.includes(x));let bonus=0,ripeti=0,reaz=null;prova.ord=ord;if(S.suoni){VOCI.prepara('Giulia',[...c.r,L.grazie]);VOCI.prepara(c.nome,[L.bene,L.gentile,...L.err,c.ok[v%c.ok.length],...frasiOrdine(r,lg,ord,mai)])}
 const D=k=>c.dia?ESCLAMAZIONI[r.id][c.dia[k][v%c.dia[k].length]]:null,sal=[D('ciao'),saluto].filter(Boolean);
 const V=x=>it?x:r.voci[x][0],Y=x=>r.voci[x][1];
 const asc=f=>VOCI.puo(lg,c.nome,f)?bt('h','Ascolta'):'',sente=f=>()=>parlato(f,lg,c);
 const frasi=(...a)=>a.filter(Boolean).map(f=>`<p class="${it?'':'est'}">${fr(f)}</p>`).join('');
 pan(`<h2>${c.nome}</h2>${frasi(...sal)}<div class="col">${[0,1].map(i=>bt('r:'+i,fr(c.r[i]))).join('')}${asc(sal)}</div>`,{h:sente(sal),r:i=>{bonus=+i==c.tipo?3:1;reaz=bonus==3?L.bene:L.gentile;ordina(true,c.r[i])}});parlato(sal,lg,c);
 function ordina(primo,detto){let O,no;
  [O,no]=frasiOrdine(r,lg,ord,mai);
  const tutto=[primo&&reaz,O,primo&&no].filter(Boolean);
  pan(`<h2>${c.nome}</h2>${frasi(...tutto)}<p class="s">Tieni a mente l’ordine: poi lo segni sul taccuino${it?'':', nella sua lingua'}.</p><div class="col">${asc(tutto)}${bt('v','Segno tutto!','p')}</div>`,{v:tacc,h:sente(tutto)});
  if(detto)parlato([detto],lg,IO);parlato(tutto,lg,c,!!detto)}
 function tacc(){zitto();const sc=new Set();const M=mix(r.menu);pan(`<h2>Taccuino</h2><p class="s">Che cosa ha ordinato ${c.nome}? Tocca i piatti.</p><div class="g2">${M.map((x,i)=>`<button data-a="p:${i}" data-n="${x}" aria-pressed="false" lang="${L.voce}">${V(x)}${!it&&Y(x)?`<small>${Y(x)}</small>`:''}</button>`).join('')}</div><div class="row">${bt('q','Può ripetere?')}${bt('ok','In cucina!','p')}</div>`,
  {p:(i,b)=>{const x=M[i];sc.has(x)?sc.delete(x):sc.add(x);b.classList.toggle('on',sc.has(x));b.setAttribute('aria-pressed',sc.has(x));if(!it&&sc.has(x))parlato([[V(x)]],lg,IO)},q:()=>{ripeti++;ordina()},ok:()=>{if(!sc.size)return avviso('Il taccuino è vuoto');fine(sc)}})}
 function fine(sc){const g=ord.filter(x=>sc.has(x)).length,err=ord.length-g+[...sc].filter(x=>!ord.includes(x)).length,perf=!err;
  let t=Math.max(2,3+g*2-err*2+(perf?3:0)-ripeti)+bonus+(it?0:2),gr=0;if(S.grinta){S.grinta--;gr=1;t=Math.round(t*1.5)}
  c.fatto=true;c.f.visible=false;c.salta=1.6;S.visite[k]=v+1;const ab=perf&&S.abito!='rosa'&&Math.random()<.35?(it?`E ${VESTITI.find(x=>x.id==S.abito).n.toLowerCase().replace('abito','quell’abito')} ti sta d’incanto.`:L.abito):null;
  perf?festa():giu();guad(t,perf?t:Math.ceil(t/2));const F=[D(perf?'ok':'err'),perf?c.ok[v%c.ok.length]:rnd(L.err),ab,D('fine')].filter(Boolean);
  pan(`<h2>${c.nome}</h2>${frasi(...F)}<p class="s">${perf?'Ordine perfetto':`Ordine giusto: ${lista(ord)}`}. Hai guadagnato <b>${t} token</b>${it?'':', 2 in più per la lingua straniera'}${gr?', con la carica del dolce':''}.</p><div class="col">${asc(F)}${bt('x',fr(L.grazie),'p')}</div>`,{h:sente(F),x:()=>{chiudi();parlato([L.grazie],lg,IO);if(sala.clienti.every(c=>c.fatto))malinteso()}});setTimeout(()=>parlato(F,lg,c),450)}
}
function malinteso(){const r=sala.r,M=MALINTESI[r.id],l=LIBRI.find(l=>l.id==M.libro);if(S.risolti.includes(r.id))return avviso('Sala servita, bravissima!');
 if(!S.letti.includes(M.libro))return pan(`<h2>${M.titolo}</h2><p>${M.t}</p><p class="s">Giulia sente che c’è un malinteso, ma le mancano le parole. Forse la aiuta «${l.t}» di ${l.a}, in Libreria. Poi torna qui e servi di nuovo la sala.</p><div class="col">${bt('x','Ci torno','p')}</div>`,{x:chiudi});
 const ord=mix([0,1,2]),giusta=M.giusta??{corallo:0,lampone:1,lilla:2}[r.id];
 pan(`<h2>${M.titolo}</h2><p>${M.t}</p><div class="col">${ord.map(i=>bt('o:'+i,M.o[i])).join('')}</div>`,{o:i=>{if(+i==giusta){S.risolti.push(r.id);festa();guad(30,50);pan(`<h2>Malinteso risolto</h2><p>${M.s}</p><p class="s">Hai guadagnato <b>30 token</b>.</p><div class="col">${bt('x','Che bella serata','p')}</div>`,{x:chiudi})}else{giu();pan(`<h2>${M.titolo}</h2><p>Così qualcuno resta ferito e nessuno ha capito l’altro. Riprova pensando a ${l.a}.</p><div class="col">${bt('x','Riprovo','p')}</div>`,{x:malinteso})}}})}
const compra=c=>{if(S.tok<c){avviso(`Ti mancano ${c-S.tok} token`);giu();return false}S.tok-=c;festa();return true};
function moda(){const r=(a,k,h,on,e)=>a.map(x=>`<button data-a="${k}:${x.id}" class="${on(x)?'on':''}">${x.n}<small>${on(x)?e:h(x)?'Tuo':x.c+' token'}</small></button>`).join('');
 pan(`<h2>Boutique</h2><p class="s">Hai ${S.tok} token.</p><b class="n">Abiti</b><div class="g2">${r(VESTITI,'v',x=>S.vesti.includes(x.id),x=>S.abito==x.id,'Indossato')}</div><b class="n">Accessori</b><div class="g2">${r(ACCESSORI,'a',x=>S.acc.includes(x.id),x=>S.metti.includes(x.id),'Indossato')}</div><b class="n">Per la casa</b><div class="g2">${r(CASA,'c',x=>S.casa.includes(x.id),x=>S.casa.includes(x.id),'A casa tua')}</div><div class="col">${bt('x','Esci','p')}</div>`,
 {v:i=>{const x=VESTITI.find(v=>v.id==i);if(!S.vesti.includes(i)){if(!compra(x.c))return;S.vesti.push(i)}S.abito=i;ri()},a:i=>{const x=ACCESSORI.find(v=>v.id==i);if(!S.acc.includes(i)){if(!compra(x.c))return;S.acc.push(i);S.metti.push(i)}else S.metti=S.metti.includes(i)?S.metti.filter(k=>k!=i):[...S.metti,i];ri()},c:i=>{if(S.casa.includes(i))return;if(!compra(CASA.find(v=>v.id==i).c))return;S.casa.push(i);ri()},x:chiudi});
 function ri(){const y=$('pan').scrollTop;hud();moda();$('pan').classList.remove('su');$('pan').scrollTop=y}}
function dolci(){pan(`<h2>Pasticceria</h2><p class="s">Hai ${S.tok} token. Un dolce dà la carica: i prossimi ordini valgono una volta e mezza.${S.grinta?` Ordini con la carica: ${S.grinta}.`:''}</p><div class="col">${DOLCI.map((d,i)=>bt('d:'+i,`${d.n}: ${d.c} token, carica per ${d.g} ordini`)).join('')}${bt('x','Esci','p')}</div>`,{d:i=>{if(!compra(DOLCI[i].c))return;S.grinta+=DOLCI[i].g;hud();avviso('Che bontà!');dolci()},x:chiudi})}
function libreria(){pan(`<h2>Libreria</h2><p class="s">Hai ${S.tok} token. Ogni libro letto accende una stella nel cielo.</p><div class="lib">${LIBRI.map(l=>`<button data-a="l:${l.id}"><i style="background:${l.col}"></i><span>${l.t}<small>${l.a}, ${l.anno}</small></span><small>${S.letti.includes(l.id)?'Letto':S.libri.includes(l.id)?'Leggi':l.costo+' token'}</small></button>`).join('')}</div><div class="col">${bt('x','Esci','p')}</div>`,
 {l:i=>{const l=LIBRI.find(x=>x.id==i);if(!S.libri.includes(i)){if(!compra(l.costo))return;S.libri.push(i);hud()}leggi(l,0)},x:chiudi})}
function leggi(l,n){if(n<l.p.length)return pan(`<h2>${l.t}</h2><p class="s">${l.a}. Le idee del libro raccontate da noi, ${n+1} di ${l.p.length}.</p><p>${l.p[n]}</p><div class="row">${bt('b',n?'Indietro':'Chiudi')}${bt('a','Avanti','p')}</div>`,{a:()=>leggi(l,n+1),b:()=>n?leggi(l,n-1):libreria()});
 pan(`<h2>Ne parliamo?</h2><p>${l.q}</p><div class="col">${mix([0,1,2]).map(i=>bt('q:'+i,l.r[i])).join('')}</div>`,{q:i=>{if(+i){giu();avviso('Rileggiamo insieme');return leggi(l,0)}
  const nuovo=!S.letti.includes(l.id);if(nuovo){S.letti.push(l.id);festa();guad(0,25)}const ap=nuovo&&RISTORANTI.find(r=>r.libri==S.letti.length);
  pan(`<h2>Esatto!</h2><p>${nuovo?'Nel cielo del paese si accende una stella nuova.':'Lo ricordi benissimo.'}${ap?` E ${ap.nome} (${ap.terra}) ora ti aspetta in sala.`:''}</p><div class="col">${bt('x','Torna agli scaffali','p')}</div>`,{x:libreria})}})}
/* ---------- luoghi ---------- */
const vai=(s,d,x,z)=>{zitto();bC=null;scena=s;dove=d;s.add(giulia);pos.set(x,0,z);meta=null;giulia.rotation.y=d=='paese'?0:PI;camOk=false;hud()};
let giroD=0,fumT=0,fumN=0,camOk=false,ultimo=null;
function entra(e){if(e.tipo=='disco'){ultimo=e;return vai(disco.scena,'disco',(Math.random()-.5)*4,3.6)}if(e.tipo=='moda')return moda();if(e.tipo=='libri')return libreria();if(e.tipo=='dolci')return dolci();ultimo=e;if(e.tipo=='volo')return partenze();
 if(e.tipo=='casa'){vai(casa.scena,'casa',0,4.6);if(!S.casa.length)avviso('Casa tua! Arredala dalla Boutique');return}
 if(S.letti.length<e.libri){giu();return avviso(`${e.nome} apre quando avrai letto ${e.libri==1?'un libro':e.libri+' libri'}`)}
 sala=sale[e.idx];sala.clienti.forEach(c=>{c.fatto=false;c.f.visible=true});vai(sala.scena,'sala',0,4.6);{if(S.suoni){VOCI.prepara('Giulia',[ENTRATA[sala.r.id]]);sala.clienti.forEach(c=>VOCI.prepara(c.nome,[c.ciao]))}}fumT=.5;fumN=0}
const esci=()=>{vai(paese,'paese',ultimo.px*.92,ultimo.pz*.92);sala=null};
function cerca(){if(dove=='paese'){const e=EDI.find(e=>Math.hypot(pos.x-e.px,pos.z-e.pz)<2.3);return e&&{t:e.tipo=='rist'&&S.letti.length<e.libri?'Bussa: '+e.nome:'Entra: '+e.nome,f:()=>entra(e)}}
 if(dove=='sala'){const c=sala.clienti.filter(c=>!c.fatto).map(c=>[Math.hypot(pos.x-c.x,pos.z-c.z+.35),c]).sort((a,b)=>a[0]-b[0])[0];if(c&&c[0]<2.7)return{t:'Parla con '+c[1].nome,f:()=>parla(c[1])}}
 if(dove=='estero'){const v=stato(qui),q=luogo.cur.find(c=>Math.hypot(pos.x-c[1],pos.z-c[2])<1.75);if(q)return{t:'Guarda '+q[0],f:()=>curiosa(q)};if(Math.hypot(pos.x+2.7,pos.z+1.9)<2.3)return{t:'Parla con '+qui.chi.nome,f:incontra};if(Math.hypot(pos.x-2.9,pos.z+1.9)<2.3)return{t:(v.c?'Ancora: ':'Assaggia: ')+qui.piatto,f:assaggia};if(Math.hypot(pos.x,pos.z+4.6)<1.9)return{t:'Fai una foto',f:foto};if(pos.z>4.6&&Math.abs(pos.x)<2)return{t:tappe(qui).length>1?'Riparti':'Aeroporto',f:()=>partenze(naz(qui).cont)};return null}
 if(dove!='ini'&&dove!='volo'&&pos.z>4.9&&Math.abs(pos.x)<1.8)return{t:'Esci',f:esci};return null}
/* ---------- viaggi (nazioni in mondo.js, monumenti in monumenti.js) ---------- */
const ban=id=>String.fromCodePoint(...[...id.toUpperCase()].map(c=>127397+c.charCodeAt()));
let luogo=null,voloT=0;const naz=q=>q.base||q,stato=q=>q.base?(S.tappe[q.id]??={}):(S.viaggi[q.id]??={}),tappe=q=>[naz(q),...TAPPE.filter(t=>t.base==naz(q))];
const AMB={citta:['#ffe9d2','#9fd0f4','#e8d8dc','#f6ecee'],mare:['#fff0d8','#7fcdf0','#f2dcb4','#fbeed2'],deserto:['#ffe2b8','#8fc8ec','#eec68c','#f7ddb0'],neve:['#fbe8f4','#94bce8','#eef4fb','#ffffff'],giungla:['#fff0cc','#86d0d8','#8cc878','#c8e0a0'],monti:['#ffe8dc','#88bff0','#a8c890','#dcd8b0'],prato:['#fff0dc','#8accf4','#a4d684','#dcebb0'],bambu:['#fff0d8','#9ad8d0','#9ad880','#d4ecb0'],isole:['#fff0dc','#6fc8f0','#4fd0c8','#fbeac4'],notte:['#ff9fb8','#4a3f8c','#8a78b8','#d8b8d8'],savana:['#ffdca8','#f0a890','#e0c070','#f0dca0']};
// unisce i pezzi fermi dello stesso colore: molte meno operazioni per il telefono
function fondi(g){g.updateMatrixWorld(true);const per=new Map();g.traverse(o=>{if(o.isMesh){if(!per.has(o.material))per.set(o.material,[]);per.get(o.material).push(o)}});const out=new THREE.Group();
 per.forEach((l,mt)=>{let nv=0,ni=0;const G=l.map(o=>{const q=o.geometry.clone().applyMatrix4(o.matrixWorld);nv+=q.attributes.position.count;ni+=q.index?q.index.count:q.attributes.position.count;return q});
  const P=new Float32Array(nv*3),N=new Float32Array(nv*3),I=new Uint32Array(ni);let a=0,b=0;for(const q of G){const c=q.attributes.position.count;P.set(q.attributes.position.array,a*3);N.set(q.attributes.normal.array,a*3);if(q.index)for(let i=0;i<q.index.count;i++)I[b++]=q.index.array[i]+a;else for(let i=0;i<c;i++)I[b++]=i+a;a+=c}
  const f=new THREE.BufferGeometry();f.setAttribute('position',new THREE.BufferAttribute(P,3));f.setAttribute('normal',new THREE.BufferAttribute(N,3));f.setIndex(new THREE.BufferAttribute(I,1));out.add(new THREE.Mesh(f,mt))});return out}
const cielo=(s,basso,alto)=>{const g=new THREE.SphereGeometry(100,24,16),c=[],a=g.attributes.position,x=new THREE.Color(basso),y=new THREE.Color(alto),k=new THREE.Color();for(let i=0;i<a.count;i++){k.copy(x).lerp(y,Math.min(1,Math.max(0,a.getY(i)/42)));c.push(k.r,k.g,k.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));s.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false})))};
const nuvola=(p,x,y,z,s)=>{for(const[a,b,c]of[[0,0,1],[.95,-.15,.7],[-.95,-.18,.75],[.35,.4,.7]])m('s',luce('#fff'),p,x+a*s,y+b*s,z,c*s,c*s*.72,c*s*.6)};
const caso=q=>{let x=[...q].reduce((a,c)=>a*31+c.charCodeAt()|0,7);return()=>{x=Math.imul(x^x>>>15,2246822507)+0x9e3779b9|0;return((x^x>>>13)>>>0)/4294967296}};
function costruisci(n){const s=new THREE.Scene(),[basso,alto,terra,piazza]=AMB[n.amb],R_=caso(n.id),f=new THREE.Group();s.background=new THREE.Color(basso);s.fog=new THREE.Fog(basso,42,105);luci(s);cielo(s,basso,alto);
 m('c',terra,f,0,-.5,-6,60,1,60);{const q=PRESENZE[n.id]?9.6:7.6;m('c',piazza,f,0,-.47,0,q,1,q)}m('c',n.chi.look.abito,f,0,-.46,-4.6,1.3,1,1.3);m('c','#fff',f,0,-.455,-4.6,1.1,1,1.1);
 const mon=new THREE.Group();mon.position.set(0,0,-12);f.add(mon);MONUMENTI[n.id]((g,c,...a)=>m(g,c,mon,...a));
 for(const[x,y,z,q]of[[-15,17,-46,3],[9,21,-50,3.6],[22,14,-44,2.6]])nuvola(f,x,y,z,q);
 // contorno: cambia con l'ambiente
 const lati=(q,fn)=>{for(let i=0;i<q;i++){const k=i%2?1:-1;fn(k*(8.8+R_()*7),-15+R_()*19,.8+R_()*.6,i)}};
 const palma=(x,z,q)=>{m('c','#a87858',f,x,1.7*q,z,.16*q,3.4*q,.16*q);for(let i=0;i<7;i++){const a=i*.9;m('s','#58b068',f,x+Math.sin(a)*.8*q,3.35*q,z+Math.cos(a)*.8*q,.85*q,.1*q,.26*q,0,a-PI/2,-.35)}m('s','#ff8fbd',f,x,3.3*q,z,.2*q)};
 const albero=(x,z,q,c='#7ac078')=>{m('c','#a06a5a',f,x,.8*q,z,.16*q,1.6*q,.16*q);m('s',c,f,x,2.2*q,z,1.05*q);m('s',c,f,x+.6*q,1.8*q,z+.3*q,.65*q)};
 const pino=(x,z,q,neve)=>{for(let i=0;i<3;i++)m('k',i==2&&neve?'#fff':'#5a9a7c',f,x,(1+i*.85)*q,z,(1.1-i*.27)*q,1.4*q,(1.1-i*.27)*q)};
 ({citta:()=>lati(12,(x,z,q,i)=>i%3?albero(x,z,q,i%2?'#ff9cc8':'#8ac888'):(m('c','#fff',f,x,1.3,z,.07,2.6,.07),m('s',luce('#fff3b0'),f,x,2.75,z,.24))),
  mare:()=>lati(11,(x,z,q)=>palma(x,z,q)),deserto:()=>lati(13,(x,z,q,i)=>i%3?m('s','#f2d09a',f,x*1.2,0,z,4*q,.9*q,2.4*q):palma(x,z,q)),
  neve:()=>lati(16,(x,z,q,i)=>i%4?pino(x,z,q,1):m('s','#fff',f,x,.1,z,1.6*q,.5,1.2*q)),giungla:()=>lati(18,(x,z,q,i)=>i%2&&i%3?palma(x,z,q*1.1):albero(x,z,q,i%3?'#58a868':'#7ac068')),
  monti:()=>lati(14,(x,z,q,i)=>i%2?pino(x,z,q):m('s','#a8a0a0',f,x,.2,z,.9*q,.6*q,.7*q)),bambu:()=>lati(8,(x,z,q,i)=>m('s',i%2?'#8ccc78':'#7ac068',f,x*1.3,0,z,3*q,1*q,2.4*q)),isole:()=>{},notte:()=>lati(12,(x,z,q,i)=>i%3?albero(x,z,q,i%2?'#a878c0':'#7a70b8'):(m('c','#5a3a58',f,x,1.3,z,.07,2.6,.07),m('s',luce('#ffe08a'),f,x,2.75,z,.3))),prato:()=>lati(14,(x,z,q,i)=>i%3?albero(x,z,q):m('s','#8ac870',f,x*1.15,0,z,2.4*q,.9*q,2*q)),
  savana:()=>lati(12,(x,z,q,i)=>{if(i%2){m('c','#8a5a48',f,x,1.3*q,z,.16*q,2.6*q,.16*q);m('s','#8ab058',f,x,2.8*q,z,1.7*q,.35*q,1.3*q)}else for(let j=0;j<4;j++)m('k','#d8a850',f,x+j*.2,.4,z+(j%2)*.2,.07,.9,.07,0,0,(j-1.5)*.2)})})[n.amb]();
 if(n.amb!='isole')for(let i=0;i<34;i++){const a=R_()*PI*2,q=7.9+R_()*2.2;if(Math.sin(a)*q*0+Math.cos(a)*q>-6.5)m('s',['#ff6fa8','#fff','#ffc23d'][i%3],f,Math.sin(a)*q,.1,Math.cos(a)*q,.13)}
 // banchetto del piatto tipico
 const B=[2.9,-2.6];m('b','#fff',f,B[0],.55,B[1],2.3,1.1,1);m('b',n.chi.look.abito,f,B[0],1.12,B[1],2.45,.1,1.15);for(const k of[-1,1])m('c','#fff',f,B[0]+k*1.1,1.6,B[1]-.4,.05,3.2,.05);for(let i=0;i<6;i++)m('b',i%2?'#fff':n.chi.look.abito,f,B[0]-1.02+i*.41,3.15,B[1],.41,.1,1.5,.25);
 m('c','#fff',f,B[0],1.2,B[1]+.1,.5,.06,.5);const cc=['#ff9d4d','#e8604f','#7ac068','#ffd070','#c88a58'];for(let i=0;i<5;i++)m('s',cc[(i+n.piatto.length)%5],f,B[0]+Math.sin(i*1.26)*.22,1.32,B[1]+.1+Math.cos(i*1.26)*.22,.16,.12,.16);m('c','#ffe0ec',f,B[0]+.8,1.32,B[1],.13,.3,.13);m('c','#ffe0ec',f,B[0]-.8,1.32,B[1],.13,.3,.13);
 // uscita e bandiera
 for(const k of[-1,1])m('c','#7d8fe8',f,k*1.7,1.3,6.9,.1,2.6,.1);m('c','#fff',f,-4.3,2.4,-5.4,.07,4.8,.07);m('s','#ffc23d',f,-4.3,4.85,-5.4,.13);
 ombra(f,-2.7,-2.5,.6);ombra(f,B[0],B[1],1.7,1);s.add(fondi(f));
 {const c=document.createElement('canvas');c.width=128;c.height=96;const x=c.getContext('2d');x.font='112px system-ui,"Apple Color Emoji","Noto Color Emoji"';x.textAlign='center';x.textBaseline='middle';x.fillText(ban(naz(n).id),64,54);const b=m(new THREE.PlaneGeometry(1.6,1.2),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,side:THREE.DoubleSide}),s,-3.45,4.05,-5.4)}
 const o=persona(n.chi.look);o.position.set(-2.7,0,-2.6);o.rotation.y=.25;s.add(o);const punto=m(starG,'#ffc23d',s,0,.5,-4.6,.24);s.add(lucci(110,()=>[(R_()-.5)*18,.3+R_()*7,-9+R_()*12],.1));
 const vivo=[];for(const[tipo,x,z,q,ry,mossa,y=0]of PRESENZE[n.id]||[]){const pz=(t,yy)=>{const g=new THREE.Group();MODELLI[t]((a,c,...b)=>m(a,c[0]=='L'?luce(c.slice(1)):c,g,...b));const u=fondi(g);u.position.set(x,yy,z);u.scale.setScalar(q);u.rotation.y=ry;s.add(u);return u};if(tipo=='drago')for(let i=0;i<13;i++)vivo.push({o:pz(i?'dragoCorpo':'dragoTesta',y),x,z,y,ry,mossa,i,q});else{vivo.push({o:pz(tipo,y),x,z,y,ry,mossa,i:vivo.length,q});if(!y&&!['bambu','isola','mercato','barca'].includes(tipo))ombra(s,x,z,.95*q)}}
 const cur=CURIOSITA[n.id]||[],P=PRESENZE[n.id];cur.forEach(c=>{c.st=m(starG,'#ffc23d',s,c[1],.4,c[2],.17);c.st.visible=!stato(n)['q'+c[0]]});
 return{scena:s,o,punto,vivo,cur,lim:P?[8.6,8.2]:[6.3,5.8],col:[...(P||[]).filter(p=>!p[6]&&Math.abs(p[1])<10&&p[2]>-10).map(p=>[p[1],p[2],.85*p[3]]),[-2.7,-2.6,.5],[2.9,-2.6,1.25],[-4.3,-5.4,.2]],n}}
const butta=l=>{if(!l)return;const U=new Set(Object.values(G).concat(starG));l.scena.remove(giulia);l.scena.traverse(o=>{if(o==giulia)return;if(o.geometry&&!U.has(o.geometry))o.geometry.dispose();const k=o.material;if(k&&!Object.values(mats).includes(k)&&!Object.values(lum).includes(k)&&k!=omb){k.map?.dispose();k.dispose()}})};
// scena del volo
const volo=(()=>{const s=new THREE.Scene(),nu=[];s.background=new THREE.Color('#ffd3e4');luci(s);cielo(s,'#ffe3cf','#9cc4f4');const a=aereo();s.add(a);for(let i=0;i<12;i++){const g=new THREE.Group();nuvola(g,0,0,0,1+i%3*.6);g.position.set(-22+i*4,(i*7%5-2)*2.3,-3-(i*5%4)*4);s.add(g);nu.push(g)}s.add(lucci(90,()=>[(Math.random()-.5)*26,(Math.random()-.5)*16,-5-Math.random()*6],.12));return{scena:s,a,nu}})();
function vola(dt,t){volo.a.position.y=Math.sin(t*1.6)*.35;volo.a.rotation.z=.1+Math.sin(t*1.3)*.05;volo.a.rotation.x=Math.sin(t*.9)*.12;volo.nu.forEach((n,i)=>{n.position.x-=dt*(7+i%4*2.5);if(n.position.x<-24)n.position.x=24});if((voloT-=dt)<=0)arriva()}
const MOSSE={fermo(){},mangia(v,t){v.o.rotation.x=Math.sin(t*3+v.i)*.06;v.o.position.y=v.y+Math.abs(Math.sin(t*3+v.i))*.05},dondola(v,t){v.o.rotation.z=Math.sin(t*1.6+v.i)*.09},saluta(v,t){v.o.rotation.z=Math.sin(t*5+v.i)*.1;v.o.position.y=v.y+Math.abs(Math.sin(t*2.5+v.i))*.16},
 rotola(v,t){const a=Math.sin(t*.7+v.i);v.o.position.x=v.x+a*1.5;v.o.rotation.z=-a*PI*1.02;v.o.position.y=v.y+(1-Math.cos(a*PI*1.02))*.9*v.q},vola(v,t){v.o.position.y=v.y+Math.sin(t*1.1+v.i*2)*.3;v.o.position.x=v.x+Math.sin(t*.7+v.i)*.25;v.o.rotation.z=Math.sin(t*1.3+v.i)*.12},
 sale(v,t){const h=(t*.55+v.y*1.7)%15;v.o.position.y=.6+h;v.o.position.x=v.x+Math.sin(t*.5+v.i)*.5},mare(v,t){v.o.position.y=Math.sin(t*1.4+v.i)*.08;v.o.rotation.z=Math.sin(t*1.1+v.i)*.04},cammina(v,t){v.o.position.z=v.z+Math.sin(t*.35+v.i)*.7;v.o.rotation.z=Math.sin(t*3)*.05},motore(v,t){v.o.position.y=Math.abs(Math.sin(t*16))*.035},
 drago(v,t){const a=t*.55-v.i*.17,f=x=>[Math.sin(x)*5.4,Math.sin(x*2)*1.1],[x,z]=f(a),[X,Z]=f(a+.05);v.o.position.set(v.x+x,v.y+Math.sin(t*3-v.i*.65)*.38,v.z+z);v.o.rotation.y=Math.atan2(X-x,Z-z)}};
function curiosa(c){const n=qui,v=luogo.vivo[luogo.cur.indexOf(c)];if(v)v.salta=1.2;const k='q'+c[0],nuova=!stato(n)[k];if(nuova){stato(n)[k]=1;c.st.visible=false;guad(1,3);festa()}else nota(784,0,.3);parlato([c[3]],'it',n.chi);const q=luogo.cur.filter(x=>stato(n)['q'+x[0]]).length;
 pan(`<h2>${c[0][0].toUpperCase()+c[0].slice(1)}</h2><p>${n.chi.nome}: «${c[3]}»</p><p class="s">${nuova?'Hai guadagnato <b>1 token</b>. ':''}Curiosità scoperte qui: ${q} di ${luogo.cur.length}.</p><div class="col">${VOCI.puo('it',n.chi.nome,[c[3]])?bt('h','Ascolta'):''}${bt('x','Che bello!','p')}</div>`,{h:()=>parlato([c[3]],'it',n.chi),x:chiudi})}
function tappa(n){const l=luogo;chiudi();luogo=null;qui=n;luogo=costruisci(n);vai(luogo.scena,'estero',0,4.2);butta(l);avviso(n.citta);[523,659,784].forEach((f,i)=>nota(f,i*.1,.3));parlato([n.arrivo],'it',IO)}
function vivi(dt,t){for(const v of luogo.vivo){MOSSE[v.mossa](v,t);if(v.salta>0){v.salta-=dt;v.o.position.y=v.y+Math.abs(Math.sin(v.salta*8))*.5}}luogo.cur.forEach((c,i)=>{c.st.rotation.y=t*2.4;c.st.position.y=.45+Math.sin(t*3+i)*.1});luogo.punto.rotation.y=t*2;luogo.punto.position.y=.55+Math.sin(t*3)*.1;const o=luogo.o;batti(o,t,1);o.u.testa.rotation.z=Math.sin(t*1.4)*.05;const vic=Math.hypot(pos.x+2.7,pos.z+2.6)<4.5;o.u.bd.rotation.z=vic?.35:2+Math.sin(t*8)*.3;let a=Math.max(-.8,Math.min(.8,Math.atan2(pos.x+2.7,pos.z+2.6)));o.u.testa.rotation.y+=(a-o.u.testa.rotation.y)*Math.min(1,dt*4)}
let tabC='Europa';
function partenze(c=tabC){tabC=c;const F=dove=='estero',V=S.viaggi,CC=Object.keys(PREZZI),di=k=>MONDO.filter(n=>n.cont==k),pross=TRAGUARDI.find(x=>nViste()<x[0]);
 pan(`<h2>Aeroporto</h2><p class="s">Hai ${S.tok} token. Nazioni viste: ${nViste()} di ${MONDO.length}${pross?`; a ${pross[0]} diventi «${pross[1]}»`:''}. Dove sei già stata ci torni gratis.</p>${F?`<div class="col" style="margin-bottom:12px">${bt('t','Torna al paese, gratis','p')}${tappe(qui).length>1?`<b class="n">Altre tappe: ${naz(qui).nome}</b>`+tappe(qui).filter(t=>t!=qui).map(t=>bt('g:'+t.id,`${t.citta}<small class="tr">${t.luogo[0].toUpperCase()+t.luogo.slice(1)}, gratis</small>`)).join(''):''}</div>`:''}
 <div class="tab">${CC.map(k=>`<button data-a="c:${k}" class="${k==c?'on':''}">${k} ${di(k).filter(n=>V[n.id]).length}/${di(k).length}</button>`).join('')}</div>
 <div class="g2">${di(c).map(n=>`<button data-a="n:${n.id}" class="${V[n.id]?'vis':''}" ${F&&n==naz(qui)?'disabled':''}><span class="ba">${ban(n.id)}</span>${n.nome}<small>${F&&n==naz(qui)?'Sei qui':V[n.id]?'Già vista, gratis':n.costo+' token'}</small></button>`).join('')}</div><div class="row">${bt('p','Passaporto')}${bt('x',F?'Resto qui':'Esci','p')}</div>`,
 {c:k=>{const l=$('pan').querySelector('.tab').scrollLeft;partenze(k);$('pan').classList.remove('su');$('pan').querySelector('.tab').scrollLeft=l},n:i=>biglietto(MONDO.find(n=>n.id==i)),t:()=>{chiudi();const l=luogo;ultimo=EDI.find(e=>e.id=='volo');esci();qui=null;luogo=null;butta(l);hud()},p:passaporto,g:i=>tappa(tappe(qui).find(t=>t.id==i)),x:chiudi})}
function biglietto(n){const g=S.viaggi[n.id];pan(`<h2>${ban(n.id)} ${n.nome}</h2><div class="big"><div><small>Da</small><b>${dove=='estero'?qui.citta:'Il paese'}</b></div><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#d82a72" d="M21 16v-2l-8-5V3.500a1.500 1.500 0 0 0-3 0V9l-8 5v2l8-2.500V19l-2 1.500V22l3.500-1 3.500 1v-1.500L13 19v-5.500z" transform="rotate(90 12 12)"/></svg><div><small>A</small><b>${n.citta}</b></div></div><p>Ti aspettano ${n.luogo} e ${n.chi.nome}, che vive lì.${tappe(n).length>1?` E da lì continui il viaggio: ${tappe(n).slice(1).map(t=>t.citta).join(' e ')}.`:''}</p><div class="col">${bt('v',g?'Parti, è gratis':`Compra il biglietto: ${n.costo} token`,'p')}${bt('b','Scegli un’altra nazione')}</div>`,
 {v:()=>{if(!g){if(!compra(n.costo)){avviso(`Ti mancano ${n.costo-S.tok} token: servi qualche tavolo`);return}}parti(n)},b:()=>partenze()})}
function parti(n){if(typeof n=='string')n=MONDO.find(x=>x.id==n);n.nuova=!S.viaggi[n.id];if(n.nuova)S.viaggi[n.id]={};chiudi();const l=luogo;qui=n;voloT=4.5;vai(volo.scena,'volo',0,0);volo.scena.remove(giulia);luogo=null;butta(l);avviso('In volo verso '+n.citta);[392,523,659].forEach((f,i)=>nota(f,i*.14,.4));
 if(S.suoni){VOCI.prepara('Giulia',[n.arrivo]);VOCI.prepara(n.chi.nome,[n.saluto[0],n.dice])}}
function arriva(){luogo=costruisci(qui);vai(luogo.scena,'estero',0,4.2);parlato([qui.arrivo],'it',IO);if(qui.nuova){qui.nuova=false;festa();guad(0,10);const p=TRAGUARDI.find(x=>nViste()>=x[0]&&!S.premi.includes(x[0]));
  if(p){S.premi.push(p[0]);guad(p[2],20);pan(`<h2>${p[1]}!</h2><p>Hai già visto ${nViste()} nazioni. Il paese è fiero di te e ti regala <b>${p[2]} token</b>.</p><div class="col">${bt('x','Che bello viaggiare','p')}</div>`,{x:chiudi})}else avviso(`Timbro nuovo: ${qui.nome}`)}}
const fatto=(k,t)=>{const v=stato(qui);if(v[k])return'';v[k]=1;const tutto=v.p&&v.c&&v.f;guad(t+(tutto?3:0),4);festa();return`<p class="s">${t+(tutto?3:0)?`Hai guadagnato <b>${t+(tutto?3:0)} token</b>. `:''}${tutto?'Visita completa: hai parlato, assaggiato e fotografato!':''}</p>`};
function incontra(){const n=qui,c=n.chi,[sal,pr,lg]=n.saluto;pos.set(-1.1,0,-2.2);giulia.rotation.y=-1.2;fuoco={x:-2.7,z:-1.5};
 const di=()=>{if(lg)parlato([sal],lg,c);parlato([n.dice],'it',c,!!lg)};
 pan(`<h2>${c.nome}</h2><p class="est">${sal}<small class="py">si legge «${pr}»</small></p><p>${n.dice}</p><div class="col">${VOCI.puo('it',c.nome,[n.dice])?bt('h','Ascolta'):''}${bt('a',stato(n).p?'Rispondi di nuovo':'Ho ascoltato, chiedimi!','p')}</div>`,{h:di,a:dom});di();
 function dom(){zitto();VOCI.prepara(c.nome,[...RISPOSTE.bene,...RISPOSTE.male]);pan(`<h2>${c.nome} ti chiede</h2><p>${n.q}</p><div class="col">${mix([0,1,2]).map(i=>bt('r:'+i,n.r[i])).join('')}</div>`,{r:i=>{if(+i){giu();parlato(RISPOSTE.male,'it',c);return avviso(RISPOSTE.male[0])}const b=rnd(RISPOSTE.bene);parlato([b],'it',c);const f=fatto('p',3);
  pan(`<h2>${c.nome}</h2><p>${b}</p>${f}<div class="col">${bt('x','A presto!','p')}</div>`,{x:chiudi})}})}}
function assaggia(){const n=qui,b=RISPOSTE.cibo[0],f=fatto('c',0);parlato([b],'it',n.chi);pan(`<h2>${n.piatto}</h2><p>${n.chi.nome}: «${b}»</p>${f}<div class="col">${bt('x','Buonissimo!','p')}</div>`,{x:chiudi})}
function foto(){const n=qui,q=new THREE.PerspectiveCamera(60,1,.1,220),sc=giulia.u;pos.set(1.15,0,-5.2);giulia.rotation.y=-.18;passo(giulia,0,0);sc.bd.rotation.z=1.9;sc.bs.rotation.z=-.6;sc.occhi.forEach(e=>e.scale.y=1);q.position.set(-.5,1.7,.6);q.lookAt(-.3,3.5,-12);luogo.punto.visible=false;let u='';
 try{R.setPixelRatio(1);R.setSize(720,720,false);R.render(luogo.scena,q);u=C.toDataURL('image/jpeg',.88)}catch{}R.setPixelRatio(PR);mis();luogo.punto.visible=true;sc.bs.rotation.z=-.35;nota(1400,0,.05,.1);nota(900,.07,.06,.08);const f=fatto('f',0);
 pan(`<div class="pol"><img alt="Giulia davanti a: ${n.luogo}" src="${u}">${n.citta}, ${n.nome}</div>${f}<p class="s">Per tenerla, tieni premuta la foto e salvala.</p><div class="col">${bt('x','Che ricordo!','p')}</div>`,{x:chiudi})}
function passaporto(){const V=S.viaggi;pan(`<h2>Passaporto di Giulia</h2><p class="s">${nViste()} nazioni su ${MONDO.length}. Le visite complete hanno la stella.</p>${Object.keys(PREZZI).map(c=>{const l=MONDO.filter(n=>n.cont==c&&V[n.id]);return l.length?`<b class="n">${c}</b><div class="tim">${l.map(n=>`<div><span>${ban(n.id)}</span>${n.nome}<small>${V[n.id].p&&V[n.id].c&&V[n.id].f?'★ completa':n.citta}</small></div>`).join('')}</div>`:''}).join('')||'<p>Ancora nessun timbro. Il primo viaggio ti aspetta!</p>'}<div class="col">${bt('b','Torna ai voli','p')}</div>`,{b:()=>partenze()})}

$('az').onclick=()=>{tic();vicino?.f()};
/* ---------- comandi ---------- */
const C=$('c'),ray=new THREE.Raycaster(),piano=new THREE.Plane(new THREE.Vector3(0,1,0),0);let giuP=null;const molla=()=>{giuP=null;joy.on=false;joy.x=joy.y=0;$('joy').hidden=true};
C.onpointerdown=e=>{if(dove=='volo'){voloT=Math.min(voloT,.3);return}if(bloc||dove=='ini')return;giuP={x:e.clientX,y:e.clientY,t:performance.now(),id:e.pointerId};try{C.setPointerCapture(e.pointerId)}catch{}};
C.onpointermove=e=>{if(!giuP||e.pointerId!=giuP.id||bloc)return;let x=e.clientX-giuP.x,y=e.clientY-giuP.y,d=Math.hypot(x,y);if(!joy.on&&d>9){joy.on=true;meta=null;$('joy').hidden=false;$('joy').style.left=giuP.x+'px';$('joy').style.top=giuP.y+'px'}if(joy.on){const k=Math.min(1,d/46);joy.x=x/d*k||0;joy.y=y/d*k||0;$('joy').firstChild.style.transform=`translate(${joy.x*38}px,${joy.y*38}px)`}};
C.onpointerup=C.onpointercancel=e=>{if(giuP&&!joy.on&&!bloc&&e.type=='pointerup'){const p=new THREE.Vector3();ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);
  if(ray.ray.intersectPlane(piano,p)){if(dove=='paese'){const s=EDI.find(b=>Math.hypot(p.x-b.x,p.z-b.z)<4.2);if(s)p.set(s.px,0,s.pz)}meta=p;meta.t=0}}giuP=null;joy.on=false;joy.x=joy.y=0;$('joy').hidden=true};
addEventListener('keydown',e=>{tasti[e.key.toLowerCase()]=1;if((e.key=='Enter'||e.key==' ')&&!bloc&&vicino&&document.activeElement.tagName!='BUTTON'){e.preventDefault();vicino.f()}});addEventListener('keyup',e=>tasti[e.key.toLowerCase()]=0);addEventListener('blur',()=>{molla();for(const k in tasti)tasti[k]=0});
$('snd').onclick=()=>{S.suoni=!S.suoni;if(!S.suoni)zitto();hud();tic()};
/* ---------- ciclo ---------- */
const fumEl=$('fum'),bolla=document.createElement('div');bolla.className='fum';bolla.hidden=true;fumEl.append(bolla);let bC=null,bT=0;
const mira=new THREE.Vector3(),cp=new THREE.Vector3(),v3=new THREE.Vector3();
const passo=(o,t,k)=>{const a=Math.sin(t*11)*.75*k;o.u.gs.rotation.x=a;o.u.gd.rotation.x=-a;o.u.bs.rotation.x=-a;o.u.bd.rotation.x=a};
const batti=(o,t,q)=>{const s=(t+q)%3.7<.12?.12:1;o.u.occhi.forEach(e=>e.scale.y=s)};
function agg(dt,t){tempo.value=t;stella.visible=dove!='ini';stella.rotation.y=t*.8;stella.position.y=3+Math.sin(t*2)*.12;
 let x=0,z=0;if(!bloc&&dove!='ini'&&dove!='volo'){x=joy.x+((tasti.d||tasti.arrowright)?1:0)-((tasti.a||tasti.arrowleft)?1:0);z=joy.y+((tasti.s||tasti.arrowdown)?1:0)-((tasti.w||tasti.arrowup)?1:0);
  if(x||z)meta=null;else if(meta){x=meta.x-pos.x;z=meta.z-pos.z;meta.t+=dt;if(Math.hypot(x,z)<.2||meta.t>6){meta=null;x=z=0}}}
 let d=Math.hypot(x,z);if(d>1){x/=d;z/=d;d=1}
 if(d>.05){pos.x+=x*7*dt;pos.z+=z*7*dt;let a=Math.atan2(x,z)-giulia.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));giulia.rotation.y+=a*Math.min(1,dt*12);
  const L=dove=='paese'?colP:dove=='sala'?sala.col:dove=='estero'?luogo.col:dove=='disco'?disco.col:casa.col;for(const c of L){const ex=pos.x-c[0],ez=pos.z-c[1],r=c[2]+.4,q=Math.hypot(ex,ez);if(q<r&&q>0){pos.x=c[0]+ex/q*r;pos.z=c[1]+ez/q*r}}
  if(dove=='paese'){const q=Math.hypot(pos.x,pos.z);if(q>23){pos.x*=23/q;pos.z*=23/q}if(pos.z>15)pos.z=15}else{const[lx,lz]=dove=='estero'?luogo.lim:[6.3,5.8];pos.x=Math.max(-lx,Math.min(lx,pos.x));pos.z=Math.max(-lz,Math.min(6,pos.z))}}
 passo(giulia,t,d);pos.y=Math.abs(Math.sin(t*11))*.07*d;batti(giulia,t,0);giulia.u.testa.rotation.z=Math.sin(t*1.7)*.035;
 if(dove=='ini'){giulia.rotation.y=Math.sin(t*.8)*.2;giulia.u.bd.rotation.z=1.95+Math.sin(t*7)*.25}else giulia.u.bd.rotation.z=.35;
 AM?.agg(dt,t,d,scena,bloc);
 if(scena==paese){let vic=null;passanti.forEach((o,i)=>{const n=Math.hypot(o.position.x-pos.x,o.position.z-pos.z)<2.6&&dove=='paese';if(n){vic=o;o.rotation.y=Math.atan2(pos.x-o.position.x,pos.z-o.position.z)}else{o.a+=o.v*dt*5;o.rotation.y=o.a+(o.v>0?PI/2:-PI/2)}o.position.x=Math.sin(o.a)*o.r;o.position.z=Math.cos(o.a)*o.r*.95;passo(o,t*.7+i,n?0:.7);batti(o,t,i)});
  if(vic!=bC){bC=vic;if(vic){bolla.textContent=rnd(PASSANTI);tic()}}}else if(scena!=paese&&dove!='sala')bC=null;
 if(dove=='sala'&&!bloc){fumT-=dt;if(fumT<=0){const id=sala.r.id,lg=sala.r.lingua||'it';if(bC){bC=null;fumT=2.6}else{const E=ESCLAMAZIONI[id],be=sala.clienti.find(c=>c.dia),c=be||rnd(sala.clienti),f=!fumN?ENTRATA[id]:be?E[giroD++%E.length]:rnd(E);bC=fumN?c.o:giulia;bolla.innerHTML=fr(f);if(sala.r.lingua||id=='corallo')parlato([f],lg,fumN?c:IO);fumT=2.8;fumN++}}}
 if(dove=='sala')sala.clienti.forEach((c,i)=>{c.f.rotation.y=t*2;c.f.position.y=3+Math.sin(t*3+i)*.1;batti(c.o,t,i*.9);c.o.u.testa.rotation.z=Math.sin(t*1.5+i)*.06;if(c.salta>0){c.salta-=dt;c.o.position.y=.15+Math.abs(Math.sin(c.salta*9))*.28;c.o.u.bs.rotation.z=-2.4;c.o.u.bd.rotation.z=2.4}else{c.o.position.y=.15;c.o.u.bs.rotation.z=-.35;c.o.u.bd.rotation.z=.35}
  let a=Math.atan2(pos.x-c.o.position.x,pos.z-c.o.position.z);c.o.u.testa.rotation.y+=(Math.max(-.7,Math.min(.7,a))-c.o.u.testa.rotation.y)*Math.min(1,dt*4)});
 if(dove=='estero')vivi(dt,t);if(dove=='volo')vola(dt,t);
 // camera
 const st=cam.aspect<.8?1.32:cam.aspect<1.2?1.12:1;
 if(dove=='ini'){mira.set(0,1.55,4.6);cp.set(0,2,4.6+6.2*(cam.aspect<.8?1.1:1))}
 else if(specchio){giulia.rotation.y=0;mira.set(pos.x,.35,pos.z);cp.set(pos.x,1.9,pos.z+7*st)}
 else if(dove=='volo'){mira.set(0,0,0);cp.set(1.5,1.6,cam.aspect<.8?15:10)}
 else if(fuoco){mira.set(fuoco.x*.76,.35,fuoco.z-1);cp.set(fuoco.x*.7,3.1,fuoco.z+5*st)}
 else if(dove=='estero'){mira.set(pos.x*.6,3.1,pos.z*.5-6);cp.set(pos.x*.75,4.9*st,pos.z*.6+9.2*st)}
 else if(dove=='paese'){mira.set(pos.x,2,pos.z-2.5);cp.set(pos.x,6.4*st,pos.z+9.6*st)}
 else{mira.set(pos.x*.75,cam.aspect<.8?1.9:1.2,pos.z*.6-.9);cp.set(pos.x*.75,7.4*st,pos.z*.6+8.6*st)}
 const k=camOk?Math.min(1,dt*5):1;cam.position.lerp(cp,k);(cam.m=cam.m||mira.clone()).lerp(mira,k);cam.lookAt(cam.m);camOk=true;
 vicino=bloc||dove=='ini'?null:cerca();const A=$('az');if(vicino){if(A.textContent!=vicino.t)A.textContent=vicino.t}A.hidden=!vicino;
 if(bC&&!bloc){v3.copy(bC.position);v3.y=2.7;v3.project(cam);bolla.hidden=false;const w=bolla.offsetWidth;bolla.style.transform=`translate(${Math.max(6,Math.min(innerWidth-w-6,(v3.x+1)/2*innerWidth-w/2))}px,${Math.max(104,(1-v3.y)/2*innerHeight-bolla.offsetHeight)}px)`}else bolla.hidden=true}
const mis=()=>{const w=C.clientWidth||innerWidth,h=C.clientHeight||innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?50:42;cam.updateProjectionMatrix()};addEventListener('resize',mis);addEventListener('orientationchange',()=>setTimeout(mis,350));mis();
/* limite di gioco */
let avv=9e9,extra=0,ultT=0,fermo=false;
const orario=()=>new Date(T.da+FIN).toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'});
const controlla=()=>{const q=resta();if(!q&&!fermo){fermo=true;chiudi();bloc=true;zitto();molla();scriviT();manda();$('az').hidden=true;bolla.hidden=true;$('rip').hidden=false;specchio=false;AM?.pausa()}
 if(q&&fermo){fermo=false;bloc=false;extra=0;avv=9e9;$('rip').hidden=true;hud();AM?.riprendi()}
 if(fermo)$('rio').textContent=orario();$('min').textContent=q?Math.ceil(q/60)+' min':'Pausa'};
const conta=dt=>{if(fermo||dove=='ini'||document.hidden)return;if(!T.da||ora()>=T.da+FIN){T={da:ora(),us:0,vis:ora()};avv=9e9}
 T.us+=dt;const q=LIM-T.us;for(const m of[5,1])if(q<=m*60&&avv>m){avv=m;if(q>5)avviso(m==1?'Ultimo minuto: finisci con calma':'Mancano 5 minuti alla pausa')}
 ultT+=dt;if(ultT>=5){ultT=0;scriviT();$('min').textContent=Math.max(1,Math.ceil(q/60))+' min'}
 const n=performance.now();if(n-ultInvio>(sporco?8e3:25e3))manda();
 if(q<=0){if($('pan').hidden||(extra+=dt)>60)controlla()}};
setInterval(()=>{if(fermo)controlla()},15000);
let pr=0,lenti=0,quanti=0;const giro=n=>{if(!window.giuliaFermo)requestAnimationFrame(giro);const v=Math.max(0,(n-pr)/1000),dt=Math.min(.05,v);pr=n;if(fermo)return;conta(Math.min(v,1));agg(dt,n/1000);R.render(scena,cam);
 // se il telefono fatica, abbassa un po' la nitidezza invece di andare a scatti
 if(v<.5){quanti++;lenti+=v;if(quanti==90){if(lenti/90>.026&&PR>1){PR=Math.max(1,PR-.35);R.setPixelRatio(PR);mis()}quanti=lenti=0}}};
$('via').textContent='Un momento…';const attendi=Promise.race([collega,new Promise(f=>setTimeout(f,6000))]).then(()=>{$('via').disabled=false;$('via').textContent=S.xp?'Continua':'Gioca';hud();controlla()});
$('via').onclick=()=>{if(!resta())return controlla();try{if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}}catch{}try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume();VOCI.audio(AC)}catch{}festa();$('ini').remove();$('hud').hidden=$('meta').hidden=false;dove='paese';hud();AM.avvia()};
/* ---------- amiche: vedi amiche.js e discoteca.js ---------- */
const rifai=l=>{const n=persona(l),t=giulia.u.testa;for(const k in acc)n.u.testa.add(acc[k]);[...giulia.children].forEach(c=>{if(!c.isMesh||c==giulia.u.veste||c.geometry!=G.d)giulia.remove(c)});[...n.children].forEach(c=>giulia.add(c));giulia.u=n.u;vesti()};
const posto=id=>dove=='sala'?'sala:'+sala.r.id:dove=='casa'?'casa:'+id:dove=='estero'?'estero:'+qui.id:dove, nazione=id=>[...MONDO,...TAPPE].find(n=>n.id==id);
// cambia posto da dovunque, liberando la scena all'estero
const sposta=f=>{const l=luogo;f();if(dove!='estero'){qui=null;luogo=null;if(l)butta(l);hud()}};
// raggiunge un'amica: nei posti nuovi valgono le regole di sempre (libri letti, biglietto)
const raggiungi=p=>{const[t,id]=p.split(':');if(p=='disco')sposta(()=>{sala=null;entra(disco.edificio)});else if(p=='paese'){if(dove!='paese')sposta(()=>{ultimo=ultimo||disco.edificio;if(luogo)ultimo=EDI.find(e=>e.id=='volo');esci()})}
 else if(t=='sala'){const e=EDI.find(e=>e.id==id);if(e)S.letti.length<e.libri?entra(e):sposta(()=>entra(e))}
 else if(t=='estero'){const n=nazione(id);if(!n)return;if(dove=='estero'&&naz(qui)==naz(n))tappa(n);else biglietto(naz(n))}};
AM=creaAmiche({THREE,S,$,m,persona,faiAcc,mat,ombra,pan,bt,chiudi,avviso,tic,festa,guad,salva,passo,batti,disco,cam,giulia,pos,rifai,luogo:posto,raggiungi,nazione,fumEl,specchio:v=>{specchio=v},fermo:()=>fermo||dove=='volo',AC:()=>AC,finestra:()=>T.da,condivisa:g=>Object.values(G).includes(g)||g==starG||g==cuore,inDisco:()=>raggiungi('disco')});
if(AM.invito())$('itx').textContent='Un’amica ti ha invitata nel paese di Giulia. Si gioca 35 minuti ogni 8 ore.';
pronto=true;hud();controlla();requestAnimationFrame(giro);
Object.assign(prova,{AM:AM.prova,disco,S,agg,pos,entra:i=>entra(EDI.find(e=>e.id==i)),cl:i=>parla(sala.clienti[i]),disegna:()=>R.render(scena,cam),info:R.info,vicino:()=>vicino,hud,moda,libreria,conta,controlla,T:()=>T,setT:t=>{T=t},LIM,FIN,fum:()=>bolla.innerText});window.giuliaProva=prova;Object.assign(prova,{tappa:i=>tappa(TAPPE.find(t=>t.id==i)||MONDO.find(t=>t.id==i)),curiosa:i=>curiosa(luogo.cur[i]),parti,arriva,partenze,incontra,assaggia,foto,passaporto,dove:()=>dove});
}
