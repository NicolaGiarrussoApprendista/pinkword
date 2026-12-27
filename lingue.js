// Lingue del gioco. Ogni frase: [originale, traduzione italiana, pinyin (solo cinese)].
const LINGUE = {
 it:{voce:'it-IT',
  torna:['Giulia! Speravo ci fossi tu. L’altra volta è stato perfetto.','Rieccoti! Ho detto a tutti di venire qui per te.'],
  bene:'Ahah, con te si sta proprio bene!',gentile:'Che gentile che sei.',
  err:['Non è proprio quello che avevo chiesto, ma con quel sorriso lo assaggio volentieri!','Piccola sorpresa nel piatto! Sei così simpatica che va benissimo.'],
  grazie:'Grazie!'},
 en:{voce:'en-GB',
  torna:[['Giulia! I was hoping you’d be here.','Giulia! Speravo che ci fossi tu.'],['You’re back! I told everyone about you.','Rieccoti! Ho parlato di te a tutti.']],
  bene:['Ha! You’re a delight.','Ah! Sei una delizia.'],gentile:['How kind of you.','Che gentile.'],
  err:[['Not quite what I ordered, but your smile makes up for it!','Non è proprio ciò che ho ordinato, ma il tuo sorriso rimedia!'],['A little surprise! You’re so lovely, I don’t mind at all.','Una piccola sorpresa! Sei così cara che va benissimo.']],
  abito:['And I love your dress!','E adoro il tuo vestito!'],grazie:['Thank you!','Grazie!']},
 zh:{voce:'zh-CN',
  torna:[['朱莉娅！你在这儿，太好了！','Giulia! Ci sei, che bello!','Zhūlìyà! Nǐ zài zhèr, tài hǎo le!'],['你回来了！大家都喜欢你。','Sei tornata! Ti vogliono bene tutti.','Nǐ huílái le! Dàjiā dōu xǐhuan nǐ.']],
  bene:['哈哈，你真有意思！','Ahah, sei proprio simpatica!','Hāhā, nǐ zhēn yǒu yìsi!'],gentile:['你真客气。','Che gentile che sei.','Nǐ zhēn kèqi.'],
  err:[['好像不太对，不过没关系！','Mi sembra non proprio giusto, ma non fa niente!','Hǎoxiàng bú tài duì, búguò méi guānxi!'],['点错了一点，可是你的笑容真好看！','C’è un piccolo errore, ma hai un sorriso bellissimo!','Diǎn cuò le yìdiǎn, kěshì nǐ de xiàoróng zhēn hǎokàn!']],
  abito:['你的裙子真漂亮！','Il tuo vestito è bellissimo!','Nǐ de qúnzi zhēn piàoliang!'],grazie:['谢谢！','Grazie!','Xièxie!']}
};
// Esclamazioni che si sentono nei locali. Quelle bresciane sono facili da correggere qui.
const ESCLAMAZIONI = {
 corallo:[['Pota!','Eh, beh!'],['Pota, che bèl!','Che bello!'],['Brava gnara!','Brava ragazza!'],['Come ala?','Come va?'],['Töt a pòst?','Tutto a posto?'],['Mòla mia!','Non mollare!'],['Che bu!','Che buono!'],['Se edóm!','Ci vediamo!']],
 teiera:[['Lovely!','Splendido!'],['Blimey, that’s good!','Accidenti, che buono!'],['Cheers, Giulia!','Grazie, Giulia!'],['You’re a star!','Sei una stella!'],['Brilliant!','Fantastico!'],['Fancy a cuppa?','Ti va un tè?']],
 giada:[['欢迎！','Benvenuta!','Huānyíng!'],['真好吃！','Che buono!','Zhēn hǎochī!'],['哇！','Uau!','Wā!'],['加油！','Forza!','Jiāyóu!'],['你真棒！','Sei bravissima!','Nǐ zhēn bàng!'],['干杯！','Cin cin!','Gānbēi!']],
 lampone:[['Marhaba!','Benvenuta!'],['Bssaha!','Buon appetito!'],['Che profumo di menta!']],
 lilla:[['Oishii!','Che buono!'],['Kanpai!','Cin cin!'],['Sugoi!','Fantastico!']]
};
const ENTRATA = {corallo:['Pota, che bèl pòst!','Che bel posto!'],teiera:['Good evening, everyone!','Buonasera a tutti!'],giada:['大家好！','Ciao a tutti!','Dàjiā hǎo!'],lampone:['Marhaba!','Benvenuti!'],lilla:['Konbanwa!','Buonasera!']};

const NUOVI = [
 {id:'teiera',nome:'The Pink Teapot',terra:'Londra',lingua:'en',col:'#d86aa8',muro:'#ffdcee',libri:0,
  menu:['Tè','Scones con marmellata','Fish and chips','Torta di mele','Zuppa di pomodoro','Toast al formaggio'],
  voci:{'Tè':['a pot of tea'],'Scones con marmellata':['scones with jam'],'Fish and chips':['fish and chips'],'Torta di mele':['apple pie'],'Zuppa di pomodoro':['tomato soup'],'Toast al formaggio':['cheese on toast']},
  clienti:[
   {nome:'Margaret',look:{pelle:'#f8d9c8',capelli:'#e4dce8',taglio:'chignon',abito:'#8d6fc0',occhiali:1},tipo:0,
    ciao:['Good evening, dear. What a radiant smile!','Buonasera, cara. Che sorriso radioso!'],
    r:[['Good evening! It’s lovely to see you.','Buonasera! Che piacere vederla.'],['It’s the lamp behind me!','È la lampada dietro di me!']],
    ok:[['Everything is perfect. You have a wonderful memory.','È tutto perfetto. Hai una memoria magnifica.'],['You are as clever as you are kind.','Sei tanto brava quanto gentile.'],['The Queen of the tea room, that’s what you are!','La regina della sala da tè, ecco chi sei!']]},
   {nome:'Oliver',look:{pelle:'#f2c6a6',capelli:'#a65a2a',taglio:'corti',abito:'#3f9e8a'},m:1,tipo:1,
    ciao:['Hello Giulia! It’s raining, but you brought the sun.','Ciao Giulia! Piove, ma tu hai portato il sole.'],
    r:[['Come in and get warm!','Entra e scaldati!'],['The sun is extra, it’s on the bill!','Il sole è un extra, è sul conto!']],
    ok:[['Spot on! You’re the best waitress in town.','Azzeccato! Sei la migliore cameriera del paese.'],['How do you remember it all? You’re amazing!','Come fai a ricordare tutto? Sei incredibile!'],['Ten out of ten, and one more for the jokes.','Dieci su dieci, più uno per le battute.']]},
   {nome:'Priya',look:{pelle:'#b57a52',capelli:'#241820',taglio:'lunghi',abito:'#ff9d4d'},tipo:0,
    ciao:['Hi! I work in diplomacy. Tell me, what’s your secret?','Ciao! Lavoro nella diplomazia. Dimmi, qual è il tuo segreto?'],
    r:[['I listen to people.','Ascolto le persone.'],['Cake. Always cake.','La torta. Sempre la torta.']],
    ok:[['Good listeners make great mediators. You’re both.','Chi sa ascoltare è un’ottima mediatrice. Tu sei entrambe le cose.'],['I’d hire you tomorrow!','Ti assumerei domani!'],['You make everyone feel at home.','Fai sentire tutti a casa.']]},
   {nome:'Angus',look:{pelle:'#f6cfb8',capelli:'#d0622c',taglio:'ricci',abito:'#4f8f5f',barba:1},m:1,tipo:1,
    ciao:['Evening! I’m as hungry as a bear.','Buonasera! Ho una fame da orso.'],
    r:[['Let’s fix that right away.','Rimediamo subito.'],['Please don’t eat the table!','Non mangi il tavolo, per favore!']],
    ok:[['Perfect! You’ve made this bear very happy.','Perfetto! Hai reso felice quest’orso.'],['You’re funny and quick. I like that!','Sei spiritosa e veloce. Mi piace!'],['Best evening of the week, thanks to you.','La serata migliore della settimana, grazie a te.']]}]},
 {id:'giada',nome:'Giada 翡翠',terra:'Cina',lingua:'zh',col:'#d8335f',muro:'#ffd3dc',libri:0,
  menu:['Ravioli','Ravioli al vapore','Riso saltato','Tofu piccante','Zuppa di wonton','Tè al gelsomino'],
  voci:{'Ravioli':['饺子','jiǎozi'],'Ravioli al vapore':['小笼包','xiǎolóngbāo'],'Riso saltato':['炒饭','chǎofàn'],'Tofu piccante':['麻婆豆腐','mápó dòufu'],'Zuppa di wonton':['馄饨汤','húntun tāng'],'Tè al gelsomino':['茉莉花茶','mòlì huāchá']},
  clienti:[
   {nome:'Nonna Li',look:{pelle:'#f3cfac',capelli:'#dcd6dc',taglio:'chignon',abito:'#b0486a'},tipo:0,
    ciao:['孩子，你好！你笑得真好看。','Ciao, figliola! Hai un sorriso bellissimo.','Háizi, nǐ hǎo! Nǐ xiào de zhēn hǎokàn.'],
    r:[['您好！很高兴见到您。','Buonasera! Sono felice di vederla.','Nín hǎo! Hěn gāoxìng jiàndào nín.'],['我今天很饿，您呢？','Io oggi ho fame, e lei?','Wǒ jīntiān hěn è, nín ne?']],
    ok:[['都对了！你真聪明。','Tutto giusto! Sei proprio intelligente.','Dōu duì le! Nǐ zhēn cōngming.'],['你又细心又温柔。','Sei attenta e gentile.','Nǐ yòu xìxīn yòu wēnróu.'],['谢谢你，好孩子。','Grazie, sei una brava figliola.','Xièxie nǐ, hǎo háizi.']]},
   {nome:'Xiao Ming',look:{pelle:'#f0c79e',capelli:'#221a20',taglio:'corti',abito:'#ffc23d'},m:1,tipo:1,
    ciao:['朱莉娅！你的中文真棒！','Giulia! Il tuo cinese è fantastico!','Zhūlìyà! Nǐ de Zhōngwén zhēn bàng!'],
    r:[['哪里哪里，我还在学习。','Ma no, sto ancora imparando.','Nǎlǐ nǎlǐ, wǒ hái zài xuéxí.'],['我只会说菜名！','So dire solo i nomi dei piatti!','Wǒ zhǐ huì shuō cài míng!']],
    ok:[['太厉害了！你是第一名！','Che forte! Sei la numero uno!','Tài lìhai le! Nǐ shì dì yī míng!'],['你又快又好！','Sei veloce e brava!','Nǐ yòu kuài yòu hǎo!'],['跟你聊天真开心。','Chiacchierare con te mette allegria.','Gēn nǐ liáotiān zhēn kāixīn.']]},
   {nome:'Prof.ssa Chen',look:{pelle:'#f5d3b4',capelli:'#2c2026',taglio:'lunghi',abito:'#5a8fc0',occhiali:1},tipo:0,
    ciao:['晚上好。听说你喜欢看书？','Buonasera. Ho sentito che ti piace leggere?','Wǎnshang hǎo. Tīngshuō nǐ xǐhuan kàn shū?'],
    r:[['是的，我很喜欢看书。','Sì, mi piace molto leggere.','Shì de, wǒ hěn xǐhuan kàn shū.'],['我也喜欢看菜单！','Mi piace leggere anche i menù!','Wǒ yě xǐhuan kàn càidān!']],
    ok:[['非常好！你是一个好学生。','Ottimo! Sei una brava studentessa.','Fēicháng hǎo! Nǐ shì yí ge hǎo xuésheng.'],['你很了解别人。','Tu capisci bene gli altri.','Nǐ hěn liǎojiě biérén.'],['我为你骄傲！','Sono fiera di te!','Wǒ wèi nǐ jiāo’ào!']]},
   {nome:'Wei',look:{pelle:'#e8bb90',capelli:'#30242a',taglio:'ricci',abito:'#58c2a8'},m:1,tipo:1,
    ciao:['你好！我饿死了！','Ciao! Muoio di fame!','Nǐ hǎo! Wǒ è sǐ le!'],
    r:[['请坐，菜马上来。','Si accomodi, il cibo arriva subito.','Qǐng zuò, cài mǎshàng lái.'],['别吃我的本子！','Non mangiare il mio taccuino!','Bié chī wǒ de běnzi!']],
    ok:[['太好了！你救了我！','Che bello! Mi hai salvato!','Tài hǎo le! Nǐ jiù le wǒ!'],['你真幽默！','Che spiritosa che sei!','Nǐ zhēn yōumò!'],['明天我还来！','Domani torno!','Míngtiān wǒ hái lái!']]}]}
];
RISTORANTI.splice(1,0,...NUOVI);
MALINTESI.teiera={libro:'anderson',titolo:'«You English!»',giusta:1,
 t:'Un turista dice ad Angus: «Voi inglesi bevete sempre il tè!» Angus posa la tazza: «I’m Scottish.» Cala il silenzio.',
 o:['Dico che inglesi o scozzesi, in fondo, è uguale.','Chiedo ad Angus di raccontare che cosa vuol dire per lui essere scozzese.','Cambio discorso e porto altro tè.'],
 s:'Angus racconta canzoni, storie e una partita persa male. Non ha mai incontrato tutti gli scozzesi, eppure li sente suoi: è la «comunità immaginata» di Anderson. Il turista brinda alla Scozia.'};
MALINTESI.giada={libro:'bull',titolo:'La battaglia del conto',giusta:0,
 t:'Due amici si strappano il conto di mano, a voce alta. Al tavolo vicino si spaventano: «Stanno litigando! Chiamiamo qualcuno?»',
 o:['Spiego che ognuno insiste per offrire: è un gesto di affetto, con le sue regole.','Divido il conto a metà e chiudo la faccenda.','Chiedo ai due di abbassare la voce.'],
 s:'Tutti ridono, e alla fine paga Wei. Sembrava caos, invece c’erano regole che i due conoscevano bene. Bull dice qualcosa di simile degli Stati: anche senza un capo può esserci un ordine.'};

// Come un cliente ordina: [ordine, piatto che non vuole]. La usano il gioco e lo strumento che genera le voci.
const lista=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' e '+a[a.length-1];
const frasiOrdine=(r,lg,ord,mai)=>{const V=x=>r.voci[x][0],Y=x=>r.voci[x][1];
 if(lg=='it')return[[`Allora, vorrei ${lista(ord)}.`],[`${mai} stasera no, grazie.`]];
 if(lg=='en')return[[`I’d like ${ord.length>1?ord.slice(0,-1).map(V).join(', ')+' and '+V(ord[ord.length-1]):V(ord[0])}, please.`,`Vorrei ${lista(ord)}, per favore.`],[`No ${V(mai).replace(/^a pot of /,'')} tonight, thank you.`,`${mai}: stasera no, grazie.`]];
 return[[`我想要${ord.map(V).join('、')}。`,`Vorrei ${lista(ord)}.`,`Wǒ xiǎng yào ${ord.map(Y).join(', ')}.`],[`今天不要${V(mai)}，谢谢。`,`${mai}: oggi no, grazie.`,`Jīntiān bú yào ${Y(mai)}, xièxie.`]]};
