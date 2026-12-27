// Benessere: quanto si può giocare e ogni quanto riparte il tempo.
const LIMITE_MIN = 35, FINESTRA_ORE = 8;
// Contenuti del gioco: qui si cambiano ristoranti, clienti, libri e negozio.
const RISTORANTI = [
 {id:'corallo',nome:'Osteria Corallo',terra:'Lago di Garda',col:'#ff8f86',muro:'#ffd3cc',libri:0,
  menu:['Bigoli con le sarde','Luccio in salsa','Polenta morbida','Spiedo bresciano','Tiramisù','Acqua frizzante'],
  clienti:[
   {nome:'Beppe',m:1,dia:{ciao:[3,4],ok:[2,1,6,0],err:[5],fine:[7]}, // numeri delle frasi bresciane in lingue.js
    look:{pelle:'#f3c3a4',capelli:'#e9e4e6',taglio:'corti',abito:'#5fb8a5',baffi:1},tipo:1,
    ciao:'Giulia! Il lago oggi era una tavola, ma il sole sei tu.',r:['Buonasera Beppe, come va la schiena?','Attento Beppe, che il sole scotta!'],
    ok:['Tutto giusto! Hai più memoria tu di tutti i miei cugini, e ne ho quaranta.','Con te in sala anche l’acqua frizzante fa festa.','Trent’anni di barca e non ho mai visto una rotta così precisa.']},
   {nome:'Signora Ines',look:{pelle:'#f6cdb2',capelli:'#cbb8d6',taglio:'chignon',abito:'#c96aa0',occhiali:1},tipo:0,
    ciao:'Cara, che portamento! Io ho insegnato danza, certe cose le noto.',r:['Da lei è un onore. Posso avvicinarle la sedia?','Allora stasera servo in punta di piedi!'],
    ok:['Impeccabile, e con che grazia. Brava davvero.','Lei ascolta le persone, cara. È una dote rara.','Se avessi avuto allieve come lei, avrei riempito la Scala.']},
   {nome:'Klaus',m:1,look:{pelle:'#f8d5bf',capelli:'#e8b860',taglio:'corti',abito:'#6d8fd8',barba:1},tipo:0,
    ciao:'Buonasera! Il mio italiano è piccolo, ma la mia fame è grande.',r:['Parliamo piano, abbiamo tutta la sera.','Con quella fame le porto anche il tavolo!'],
    ok:['Wunderbar! Tu capisci anche quello che io non so dire.','Torno ogni estate per il lago. Da oggi, anche per come lavori.','Perfetto! Tu sei la migliore insegnante di italiano.']},
   {nome:'Teo',m:1,look:{pelle:'#d9a07c',capelli:'#4b2c36',taglio:'ricci',abito:'#ffc55c'},tipo:1,
    ciao:'Ehi Giulia! Ho l’esame domani: dammi cibo e coraggio.',r:['Respira, andrà bene. Cosa ti porto?','Coraggio in omaggio, il dolce si paga!'],
    ok:['Ordine perfetto. Il trenta e lode però te lo meriti tu!','Sei la persona più in gamba del paese, e ho fatto un sondaggio.','Ma come fai? Io dimentico dove ho messo la matita. È sull’orecchio.']},
   {nome:'Dima',m:1,look:{pelle:'#f4cdb4',capelli:'#6b4a35',taglio:'corti',abito:'#8a9bd8',barba:1},tipo:1,
    ciao:'Ciao Giulia! Oggi giornata infinita, però adesso ti vedo e mi è già passata.',r:['Siediti, che ti porto qualcosa di buono.','Guarda che la medicina la metto sul conto!'],
    ok:['No vabbè, ti sei ricordata tutto! Ma come fai?','Senti, tu sei troppo forte. Lo dico a tutti, giuro.','Dai, è perfetto. Con te si mangia bene e si ride pure.']}]},
 {id:'lampone',nome:'Dar Lampone',terra:'Marocco',col:'#e0457b',muro:'#ffc2d6',libri:1,
  menu:['Tajine di verdure','Cuscus','Harira','Msemen','Briouat','Tè alla menta'],
  clienti:[
   {nome:'Fatima',look:{pelle:'#c98c66',capelli:'#8d5bb5',taglio:'velo',abito:'#a878d0'},tipo:0,
    ciao:'Benvenuta, figlia mia. Anzi, sei tu che dai il benvenuto a me!',r:['Per me è una gioia averla qui.','Allora ci diamo il benvenuto a turno!'],
    ok:['Hai servito con il cuore. A casa mia saresti di famiglia.','Che mani gentili e che testa sveglia!','Mia nonna diceva: chi ascolta bene, vale doppio. Tu vali triplo.']},
   {nome:'Youssef',m:1,look:{pelle:'#b87a55',capelli:'#2f2028',taglio:'ricci',abito:'#3fa7a0',barba:1},tipo:1,
    ciao:'Giulia, sono un musicista: la tua risata è in tonalità di festa.',r:['Grazie, che strumento suona?','Sul bis però applico il coperto!'],
    ok:['Neanche una nota sbagliata. Applausi!','Ti dedico il prossimo pezzo: si chiama «Tutto giusto al primo colpo».','Hai il ritmo della sala nelle scarpe.']},
   {nome:'Claire',look:{pelle:'#f7d3c0',capelli:'#b5502f',taglio:'lunghi',abito:'#f2f0ff',occhiali:1},tipo:0,
    ciao:'Bonsoir! Scrivo di viaggi. Mi hanno detto di cercare te.',r:['Che bello, mi racconti dove è stata.','Scriva che sono alta due metri!'],
    ok:['Nel mio articolo scriverò: andateci per il tè, restate per Giulia.','Professionale e luminosa: è una frase che non uso mai.','Che precisione! Ho riletto i miei appunti e i tuoi erano migliori.']},
   {nome:'Amin',m:1,look:{pelle:'#c78a62',capelli:'#241a22',taglio:'corti',abito:'#ff9d4d'},tipo:1,
    ciao:'Ciao! Io qui assaggio tutto. È un lavoro duro, ma lo faccio.',r:['Allora mi fido del suo palato.','Cerca un’assistente? Ho molta fame!'],
    ok:['Tu sei speciale: ricordi i piatti e anche le persone.','Sei forte, Giulia! Lo dico piano, ma lo pensa tutta la sala.','Dieci su dieci. Undici con il sorriso.']}]},
 {id:'lilla',nome:'Casa Lilla',terra:'Giappone',col:'#a980e0',muro:'#e5d4fb',libri:3,
  menu:['Ramen','Onigiri','Gyoza','Tempura','Mochi','Tè matcha'],
  clienti:[
   {nome:'Haruka',look:{pelle:'#f6d2b5',capelli:'#33222e',taglio:'lunghi',abito:'#f07ba5'},tipo:0,
    ciao:'Buonasera Giulia. Disegno fumetti: posso farti protagonista?',r:['Ne sarei onorata, davvero.','Solo se ho i superpoteri!'],
    ok:['Ho già il tuo superpotere: ti accorgi degli altri.','Ti ho disegnata con una stella in mano. Ti somiglia.','Che cura! Ogni piatto era al posto giusto.']},
   {nome:'Kenji',m:1,look:{pelle:'#efc39c',capelli:'#8f8790',taglio:'corti',abito:'#4d6fa8',occhiali:1},tipo:0,
    ciao:'Buonasera. Ho sentito che qui lavora una persona molto attenta.',r:['Farò del mio meglio per lei.','Chi? Me la presenti!'],
    ok:['Il suo lavoro è preciso e gentile. La ringrazio.','Una serata serena. Il merito è anche suo.','Ho gestito un albergo per anni: l’avrei assunta subito.']},
   {nome:'Sofia',look:{pelle:'#a96d4c',capelli:'#3a2028',taglio:'ricci',abito:'#ffd35c'},tipo:1,
    ciao:'Giulia!! Studio relazioni internazionali, ma con le bacchette ho una crisi diplomatica.',r:['Ti mostro come si tengono, è facile.','Convoco subito un vertice con la forchetta!'],
    ok:['Trattato firmato: sei la numero uno!','Ti voglio all’ONU. O almeno a casa mia quando cucino.','Intelligente, simpatica e non sbaglia un ordine. Lasciane un po’ anche a noi!']},
   {nome:'Nonno Aldo',m:1,look:{pelle:'#f1c4a8',capelli:'#f4f0f2',taglio:'calvo',abito:'#7fbf7a',baffi:1},tipo:1,
    ciao:'Signorina, a ottant’anni provo il ramen. Se mi piace, incolpo lei.',r:['Bravissimo, la accompagno io nella scelta.','E se non le piace, incolpiamo il cuoco!'],
    ok:['Mi ha fatto sentire un ragazzino. Settantanove al massimo.','Lei ha futuro, glielo dice uno che ha molto passato.','Perfetta! Domani torno con tutta la bocciofila.']}]}
];

const MALINTESI = {
 corallo:{libro:'geertz',titolo:'Le nocche di Klaus',
  t:'Uscendo, Klaus bussa con le nocche su un tavolo. La coppia seduta si irrigidisce: «Ma che modi! Ha fretta?»',
  o:['Chiedo a Klaus che cosa significa per lui quel gesto e lo racconto alla coppia.','Dico a Klaus che qui è maleducazione e basta.','Faccio finta di niente e porto il conto.'],
  s:'In Germania è un saluto a tutta la tavolata. La coppia ride e bussa a sua volta. Hai fatto una «descrizione densa»: non solo il gesto, ma il suo significato.'},
 lampone:{libro:'said',titolo:'«Qualcosa di esotico»',
  t:'Un turista dice alla cuoca: «Mi faccia qualcosa di esotico, come nei film!» Lei smette di sorridere.',
  o:['Propongo il piatto più scenografico, così è contento.','Invito la cuoca, se le va, a raccontare che cosa si mangia a casa sua, e lui ad ascoltare.','Dico al turista che ha offeso tutti e lo mando via.'],
  s:'La cuoca parla della harira di sua madre, il turista fa domande vere. L’immagine da film lascia il posto a una persona: è il punto di Said.'},
 lilla:{libro:'todorov',titolo:'La mancia restituita',
  t:'Una cliente lascia una mancia. Il cameriere, arrivato da poco dal Giappone, la rincorre per restituirla. Lei ci resta male: «Non gli va bene?»',
  o:['Spiego al cameriere che adesso deve fare come si fa qui.','Spiego alla cliente che ha sbagliato a lasciarla.','Spiego a ciascuno il punto di vista dell’altro e cerchiamo insieme una soluzione.'],
  s:'In Giappone la mancia non si usa: restituirla era onestà, lasciarla era gratitudine. Nasce un barattolo comune. Capire l’altro senza metterlo sotto: è la lezione di Todorov.'}
};

const LIBRI = [
 {id:'geertz',a:'Clifford Geertz',t:'Interpretazione di culture',anno:1973,costo:15,col:'#ff8f86',
  p:['Un ragazzo chiude di scatto una palpebra. È un tic o un occhiolino? Da fuori il movimento è uguale. Cambia tutto il significato.',
     'Geertz riprende questo esempio dal filosofo Gilbert Ryle e chiama «descrizione densa» il lavoro dell’antropologo: raccontare il gesto insieme al senso che ha per chi lo compie.',
     'Per lui l’essere umano vive dentro reti di significati che ha tessuto da sé. Studiare una cultura vuol dire interpretarla, più che cercarne le leggi.'],
  q:'Che cosa aggiunge una «descrizione densa»?',r:['Il significato del gesto per chi lo fa','Più aggettivi','La misura esatta del movimento']},
 {id:'said',a:'Edward Said',t:'Orientalismo',anno:1978,costo:20,col:'#e0457b',
  p:['Che cosa vedi se dico «Oriente»? Said nota che molte di quelle immagini nascono in Europa: romanzi, quadri, studi, resoconti di viaggio.',
     'Secondo lui non sono ritratti neutrali. Descrivono un mondo immobile e misterioso, l’opposto di come l’Occidente vuole vedere se stesso.',
     'Quel sapere è legato al potere: ha accompagnato e giustificato il dominio coloniale. Il libro è molto discusso e ha contribuito a far nascere gli studi postcoloniali.'],
  q:'Per Said, l’immagine dell’«Oriente»…',r:['È legata ai rapporti di potere','È una fotografia fedele','Riguarda solo la geografia']},
 {id:'todorov',a:'Tzvetan Todorov',t:'La conquista dell’America',anno:1982,costo:25,col:'#a980e0',
  p:['Todorov rilegge l’incontro tra europei e popoli d’America come una storia su di noi: che cosa facciamo davanti a chi è diverso?',
     'Cortés capisce gli Aztechi meglio di altri, eppure li distrugge. Comprendere, da solo, non basta: serve riconoscere l’altro come soggetto.',
     'Una figura centrale è la Malinche, interprete tra due mondi. La sfida che resta aperta: essere uguali senza dover essere identici, e diversi senza essere inferiori.'],
  q:'Che cosa insegna il caso di Cortés?',r:['Capire l’altro non basta, se non lo si riconosce come pari','Le lingue non servono','Chi capisce, rispetta sempre']},
 {id:'kant',a:'Immanuel Kant',t:'Per la pace perpetua',anno:1795,costo:25,col:'#ffc55c',
  p:['Kant scrive il suo progetto come se fosse un trattato, con articoli veri e propri. La pace, dice, non è naturale: va istituita.',
     'Propone tre pilastri: costituzioni repubblicane, una federazione di Stati liberi e un diritto cosmopolitico.',
     'Quest’ultimo riguarda l’ospitalità: lo straniero che arriva ha diritto a non essere trattato da nemico. Non è gentilezza, è un diritto.'],
  q:'Che cos’è l’ospitalità per Kant?',r:['Un diritto dello straniero','Un favore di chi ospita','Una regola di galateo']},
 {id:'anderson',a:'Benedict Anderson',t:'Comunità immaginate',anno:1983,costo:30,col:'#5fb8a5',
  p:['Non incontrerai mai quasi nessuno dei tuoi connazionali. Eppure li senti vicini. Come è possibile?',
     'Anderson chiama la nazione una «comunità immaginata». Immaginata non vuol dire falsa: vuol dire che esiste perché molti la pensano insieme.',
     'Un ruolo decisivo lo ha la stampa: romanzi e giornali nella stessa lingua fanno sentire contemporanee persone che non si conoscono.'],
  q:'Perché la nazione è «immaginata»?',r:['I membri si sentono uniti senza conoscersi tutti','È una bugia','Esiste solo nei romanzi']},
 {id:'bull',a:'Hedley Bull',t:'La società anarchica',anno:1977,costo:35,col:'#6d8fd8',
  p:['Sopra gli Stati non c’è un governo mondiale. In questo senso la politica internazionale è anarchica. Ma anarchia vuol dire caos?',
     'Bull risponde di no. Gli Stati possono formare una società: riconoscono interessi comuni e regole condivise.',
     'L’ordine passa per istituzioni come l’equilibrio di potenza, il diritto internazionale e la diplomazia. Bull include anche le grandi potenze e, in certi casi, la guerra.'],
  q:'«Società anarchica» vuol dire…',r:['Regole comuni anche senza un governo mondiale','Caos totale','Un unico Stato mondiale']}
];

const VESTITI = [
 {id:'rosa',n:'Abito confetto',c:0,col:'#ff6fa8'},{id:'lilla',n:'Abito glicine',c:25,col:'#a980e0'},
 {id:'menta',n:'Abito menta',c:25,col:'#58c2a8'},{id:'oro',n:'Abito di stelle',c:60,col:'#ffc23d'}];
const ACCESSORI = [
 {id:'stelle',n:'Fermagli a stella',c:15},{id:'occhiali',n:'Occhiali tondi',c:20},
 {id:'basco',n:'Basco lampone',c:30},{id:'corona',n:'Coroncina',c:70}];
const CASA = [
 {id:'tappeto',n:'Tappeto a fiore',c:15},{id:'pianta',n:'Pianta gigante',c:20},{id:'lampada',n:'Lampada luna',c:25},
 {id:'divano',n:'Divano nuvola',c:45},{id:'libreria',n:'Libreria',c:50}];
const DOLCI = [
 {n:'Macaron al lampone',c:5,g:2},{n:'Fetta di torta rosa',c:9,g:4},{n:'Merenda da regina',c:16,g:8}];
const PASSANTI = ['Giulia, che luce che porti!','Ecco la migliore del paese!','Che stile oggi!','Mi hai messo di buonumore.','Quando apri un locale tuo?','Ma quanto sei simpatica!','Hai letto un libro nuovo? Si vede!','Il paese è più bello quando passi tu.'];
const GRADI = [[0,'Cameriera'],[60,'Cameriera del cuore'],[150,'Amica del paese'],[280,'Ponte tra culture'],[450,'Mediatrice culturale']];
