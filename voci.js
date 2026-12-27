// Voci dei personaggi. Per ogni frase il gioco usa il file registrato, se c'è; altrimenti la voce migliore del telefono.
// L'elenco dei file registrati è in registrate.js: personaggio -> { frase identica a quella del gioco : file nella cartella voci/ }
const REGISTRATE=window.VOCI_FILE||{};
// Carattere di ogni voce del telefono: t = tono, v = velocità (1 = naturale). Vicini a 1: più ci si allontana, più suona finta.
const CARATTERE = {
 Giulia:{t:1.08,v:1.02},
 Beppe:{t:.92,v:.95},'Signora Ines':{t:.97,v:.92},Klaus:{t:.96,v:.9},Teo:{t:1.05,v:1.08},Dima:{t:.88,v:1},
 Fatima:{t:.96,v:.94},Youssef:{t:.98,v:1},Claire:{t:1.03,v:.98},Amin:{t:1.04,v:1.05},
 Haruka:{t:1.06,v:.96},Kenji:{t:.94,v:.92},Sofia:{t:1.07,v:1.08},'Nonno Aldo':{t:.9,v:.88},
 Margaret:{t:.96,v:.9},Oliver:{t:1.02,v:.97},Priya:{t:1.04,v:.96},Angus:{t:.92,v:.95},
 'Nonna Li':{t:.95,v:.82},'Xiao Ming':{t:1.05,v:.92},'Prof.ssa Chen':{t:1,v:.86},Wei:{t:.98,v:.92}
};
const VOCI = (()=>{
 const SY=window.speechSynthesis;let elenco=[],ac=null,giro=0,suona=null,attesa=null;
 const carica=()=>{try{elenco=SY.getVoices()}catch{}};if(SY){carica();SY.addEventListener?.('voiceschanged',carica)}
 const UOMO=/\b(luca|cosimo|diego|giuseppe|benigno|calimero|cataldo|gianni|lisandro|rinaldo|riccardo|daniel|arthur|oliver|ryan|george|thomas|james|yunxi|yunjian|yunyang|yunze|kangkang|li-?mu|male|uomo)\b/i,
  DONNA=/\b(alice|federica|emma|paola|elsa|isabella|fabiola|fiamma|imelda|irma|palmira|pierina|kate|serena|stephanie|martha|sonia|libby|maisie|hazel|susan|ting-?ting|xiaoxiao|xiaoyi|huihui|yaoyao|yu-?shu|lili|female|donna)\b/i,
  BUONA=/premium|enhanced|natural|neural|migliorat|ottimizzat|siri|高级|优化|增强/i,
  // voci robotiche o scherzose di iPhone e Mac: mai
  FINTA=/\b(eddy|flo|grandma|grandpa|nonna|nonno|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|fred|good news|jester|junior|kathy|organ|ralph|superstar|trinoids|whisper|wobble|zarvox)\b|eloquence|espeak|compact/i;
 const cerca=(lg,uomo)=>{if(!elenco.length&&SY)carica();if(!LINGUE[lg])return null;const q=LINGUE[lg].voce,n=v=>v.lang.replace('_','-');let m=null,mp=-1e9;
  for(const v of elenco){if(!n(v).startsWith(lg))continue;const s=v.name+' '+v.voiceURI,su=UOMO.test(s.replace(/female/ig,'')),sd=DONNA.test(s);
   const p=(n(v)==q?30:0)+(BUONA.test(s)?25:0)+(/google/i.test(s)?10:0)+(FINTA.test(s)?-100:0)+((uomo?su:sd)?20:0)+((uomo?sd:su)?-5:0);
   if(p>mp){m=v;mp=p}}
  return m&&{v:m,uomo:UOMO.test((m.name+' '+m.voiceURI).replace(/female/ig,''))}};
 const testo=f=>typeof f=='string'?f:f[0];
 const file=(chi,f)=>REGISTRATE[chi]?.[testo(f)];
 // un respiro tra una frase e l'altra, e un'intonazione diversa per domande ed esclamazioni
 const pezzi=t=>t.match(/[^.!?。！？…]+[.!?。！？…]+[»"”’]?|[^.!?。！？…]+$/g)?.map(x=>x.trim()).filter(Boolean)||[t];
 const dormi=ms=>new Promise(f=>{attesa=setTimeout(f,ms)});
 const memo={};
 const prendi=u=>memo[u]??=(Object.keys(memo).length>70&&delete memo[Object.keys(memo)[0]],0)||fetch('voci/'+u).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((s,n)=>ac.decodeAudioData(b,s,n))).catch(()=>{delete memo[u];return null});
 // scarica in anticipo le frasi probabili, così la voce parte subito
 const prepara=(chi,ff)=>{if(ac)ff.forEach(f=>{const u=f&&file(chi,f);if(u)prendi(u)})};
 const daFile=async(u,g)=>{if(!ac)return false;const b=await prendi(u);if(!b)return false;if(g!=giro)return true;
  try{if(ac.state!='running')await ac.resume()}catch{}if(g!=giro)return true;
  await new Promise(f=>{const s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.onended=f;suona=s;s.start();setTimeout(f,b.duration*1000+600)});return true};
 const daTelefono=(f,lg,chi,uomo,g)=>{const c=cerca(lg,uomo);if(!c)return Promise.resolve();const k=CARATTERE[chi]||{t:1,v:1},P=pezzi(testo(f));
  return Promise.all(P.map(x=>new Promise(fine=>{const u=new SpeechSynthesisUtterance(x),dom=/[?？]/.test(x),esc=/[!！]/.test(x),caso=()=>(Math.random()-.5)*.05;
   u.voice=c.v;u.lang=c.v.lang;
   u.pitch=Math.max(.75,Math.min(1.25,k.t*(uomo&&!c.uomo?.86:1)+(dom?.04:esc?.05:-.01)+caso()));
   u.rate=Math.max(.75,Math.min(1.2,k.v*(esc?1.04:1)+caso()));
   u.onend=u.onerror=fine;setTimeout(fine,2500+x.length*220);if(g==giro)SY.speak(u);else fine()})))};
 let coda=Promise.resolve();
 const zitto=()=>{giro++;clearTimeout(attesa);coda=Promise.resolve();try{suona?.stop()}catch{}suona=null;try{SY?.cancel()}catch{}};
 const di=(ff,lg,chi,uomo,inCoda)=>{if(!inCoda)zitto();const g=giro;
  coda=coda.then(async()=>{for(const f of ff){if(!f||g!=giro)continue;const u=file(chi,f);
   if(!(u&&await daFile(u,g))&&g==giro)await daTelefono(f,lg,chi,uomo,g);
   if(g==giro)await dormi(140)}}).catch(()=>{})};
 return{di,zitto,cerca,prepara,puo:(lg,chi,ff=[])=>!!cerca(lg)||ff.some(f=>f&&file(chi,f)),audio:a=>{ac=a}};
})();
