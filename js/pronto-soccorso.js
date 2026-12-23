/* Pronto Soccorso Pane: diagnosi guidata dei difetti. Nessun dato lascia il telefono. */
(() => {
const FONTI='Su questo punto le fonti non concordano: alcune indicano una lievitazione troppo corta, altre una troppo lunga. ';
const DITO='Prima di infornare, premendo con un dito infarinato, l’impronta…';
const NO=['Non lo so',{}];
// Ogni risposta: [testo, {causa: peso}]. Ogni causa: t titolo, p perché, s come riconoscerla, f una cosa da cambiare.
const D={
buchi:{n:'Buchi grandi e irregolari',q:[
 ['Com’è la mollica intorno ai buchi?',[['Fitta, o un po’ gommosa',{giovane:3,lievito:1}],['Ben sviluppata: i buchi sono pochi, o seguono le pieghe dell’impasto',{forma:5}],['Soffice ovunque, con alveoli di tante misure',{normale:5}]]],
 ['Quanto era cresciuto l’impasto prima di dividerlo o formarlo?',[['Meno della metà',{giovane:2,lievito:1}],['Almeno della metà, con bolle visibili',{forma:1,normale:1}],['Più del doppio, e cominciava a cedere',{maturo:5}]]],
 ['Che lievito hai usato?',[['Lievito madre: dopo il rinfresco cresceva bene',{giovane:1}],['Lievito madre: crescita lenta, o diversa ogni volta',{lievito:4}],['Lievito di birra',{giovane:1}]]]],
 c:{giovane:{t:'L’impasto ha fermentato poco',p:'Il gas è ancora poco e mal distribuito. Alcune bolle si allargano molto in forno, mentre il resto della mollica rimane chiuso.',s:'Intorno ai buchi la mollica è fitta, a volte un po’ gommosa.',f:'Allunga la puntata, cioè la prima lievitazione. Segna il livello sul contenitore e aspetta che l’impasto sia cresciuto almeno della metà, con bolle visibili ai lati.',n:FONTI+'Conta quanto era cresciuto il tuo impasto.'},
 lievito:{t:'Il lievito madre non è ancora in forza',p:'Un lievito giovane o debole produce poco gas nei tempi della ricetta, e l’impasto resta indietro anche se rispetti le ore.',s:'Dopo il rinfresco il lievito cresce poco, o si comporta in modo diverso ogni volta.',f:'Impasta solo quando il lievito, dopo il rinfresco, è ben cresciuto e stabile, con alveoli diffusi e un profumo acido pulito. Se non ci arriva, fai altri rinfreschi e rimanda il pane.'},
 maturo:{t:'L’impasto ha fermentato troppo',p:'Quando la struttura si indebolisce, le pareti tra le bolle cedono: alcune si uniscono, altre si richiudono.',s:'A fine puntata l’impasto era più che raddoppiato e cominciava ad afflosciarsi.',f:'Accorcia la puntata e formalo quando è cresciuto tra la metà e il doppio, prima che ceda.',n:FONTI+'Conta quanto era cresciuto il tuo impasto.'},
 forma:{t:'È rimasta aria chiusa nella formatura',p:'Una bolla grande, o un vuoto tra due strati di impasto, in forno si dilata e diventa un buco isolato.',s:'I buchi sono pochi e seguono le pieghe, mentre il resto della mollica è ben sviluppato.',f:'In preforma sgonfia con delicatezza le bolle più grandi, poi chiudi l’impasto senza lasciare vuoti tra uno strato e l’altro.'},
 normale:{t:'Forse non è un difetto',p:'In un pane a lievito madre, o con molta acqua, alveoli di misure diverse sono normali.',s:'Tra un buco e l’altro la mollica è soffice, con pareti sottili e lucide.',f:'Se il pane ti piace, niente. Se vuoi una mollica più regolare, sgonfia un po’ di più l’impasto in formatura.'}}},
caverna:{n:'Un vuoto sotto la crosta',q:[
 ['Com’è la mollica sotto il vuoto?',[['Fitta e compatta',{giovane:3}],['Ben alveolata',{forma:3}]]],
 ['Com’era l’impasto quando lo hai formato?',[['Molto morbido, si allargava',{strutt:3}],['Con bolle grandi, che non ho sgonfiato',{forma:3}],['Facile da lavorare',{forma:1}]]],
 [DITO,[['tornava su subito',{giovane:3}],['tornava su lentamente',{forma:1}],['non tornava su',{maturo:4}]]]],
 c:{forma:{t:'È rimasta aria chiusa nella formatura',p:'L’aria intrappolata vicino alla superficie si dilata in forno e solleva la crosta.',s:'Il vuoto è netto, ma la mollica sotto è ben alveolata.',f:'Sgonfia le bolle grandi in preforma, poi chiudi il pezzo senza lasciare pieghe d’aria.'},
 giovane:{t:'Il pane è entrato in forno troppo giovane',p:'La superficie si fissa presto mentre dentro la spinta è ancora forte. Il gas si raccoglie in alto e sotto resta una mollica compatta.',s:'Sotto il vuoto la mollica è fitta, e l’impronta del dito tornava su subito.',f:'Allunga l’ultima lievitazione. Riprova il test del dito ogni 15 minuti e inforna quando l’impronta torna su lentamente.',n:FONTI+'Il test del dito serve proprio a distinguerle.'},
 maturo:{t:'Il pane ha lievitato troppo',p:'Le pareti delle bolle sono deboli: vicino alla superficie si rompono, e la crosta si stacca dalla mollica.',s:'Prima di infornare l’impronta del dito non tornava su.',f:'Accorcia l’ultima lievitazione e inforna quando l’impronta torna su lentamente.',n:FONTI+'Il test del dito serve proprio a distinguerle.'},
 strutt:{t:'L’impasto molto idratato aveva poca struttura',p:'Se la maglia di glutine è debole, il gas non resta distribuito: sale e si raccoglie sotto la crosta.',s:'In formatura l’impasto era molto morbido e si allargava.',f:'Aggiungi una piega nella prima ora di puntata e lascia uguale tutto il resto.'}}},
piatto:{n:'Piatto e largo',q:[
 ['Quando ha perso la forma?',[['Subito dopo la formatura',{acqua:3,tens:2}],['Dopo la lievitazione, quando l’ho rovesciato',{maturo:3}],['In forno: si è allargato invece di salire',{forno:3,tens:1}]]],
 ['Com’era l’impasto in formatura?',[['Appiccicoso, non teneva la forma',{acqua:3}],['Gestibile, ma l’ho chiuso senza stringere',{tens:3}],['Teso e liscio',{forno:1,maturo:1}]]],
 [DITO,[['tornava su, subito o lentamente',{forno:1,tens:1}],['non tornava su e il pane cedeva',{maturo:4}]]],
 ['Come hai scaldato il forno?',[['Almeno 40 minuti, con pietra, acciaio o pentola in ghisa dentro',{acqua:1,tens:1}],['Meno di 40 minuti, o su una teglia fredda',{forno:3}]]]],
 c:{maturo:{t:'Il pane ha lievitato troppo',p:'A fine corsa la struttura è debole e non trattiene più il gas. Il pane si allarga e in forno cresce poco.',s:'L’impronta del dito non torna su, e il pane cede quando lo rovesci o lo tagli.',f:'Accorcia l’ultima lievitazione. Fai il test del dito prima del solito e inforna quando l’impronta torna su lentamente.'},
 acqua:{t:'C’è troppa acqua per quella farina',p:'Se la farina non regge tutta l’acqua, l’impasto non sostiene il proprio peso.',s:'È appiccicoso e si allarga già appena formato.',f:'Togli il 2–3% di acqua: su 500 g di farina sono 10–15 g. Lascia uguale tutto il resto.'},
 tens:{t:'La formatura era poco tesa',p:'È la pelle tesa che guida il pane verso l’alto. Se è lenta, il pane si apre di lato.',s:'L’impasto si lavorava bene, ma la superficie era morbida e non tirata.',f:'Stringi di più la formatura: trascina il pezzo verso di te sul banco poco infarinato, finché la superficie è liscia e tesa.'},
 forno:{t:'Il forno, o il piano, non era abbastanza caldo',p:'Senza una spinta forte dal basso il pane si allarga prima di riuscire a salire.',s:'Aveva una buona forma fino al momento di infornare.',f:'Scalda il forno per almeno 45 minuti alla temperatura di partenza, con dentro la pietra, l’acciaio o la pentola che userai.'}}},
gommosa:{n:'Mollica gommosa',q:[
 ['Quanto tempo dopo la cottura lo hai tagliato?',[['Meno di un’ora',{caldo:6}],['Tra una e due ore',{caldo:2}],['Quando era del tutto freddo',{crudo:1}]]],
 ['Come hai capito che era cotto?',[['Dal colore o dal tempo della ricetta',{crudo:3}],['Batteva sordo, o la crosta si è ammorbidita presto',{crudo:4}],['Con la sonda: almeno 96 °C al cuore',{giovane:1,enzimi:1}]]],
 ['Come si presenta la mollica?',[['Fitta, con qualche buco grande',{giovane:4}],['Alveoli regolari, ma umida',{crudo:2,caldo:1}],['Appiccicosa ovunque, con la crosta molto scura',{enzimi:4}]]]],
 c:{caldo:{t:'Lo hai tagliato troppo presto',p:'Appena sfornato il pane è pieno di vapore e la mollica si sta ancora assestando. Tagliata calda sembra gommosa anche se è cotta.',s:'La parte lasciata raffreddare, dopo qualche ora, è meno appiccicosa.',f:'Lascialo raffreddare su una griglia: almeno 1 ora per un filone, 2 ore per una pagnotta da un chilo.'},
 crudo:{t:'Il cuore non era ancora cotto',p:'La crosta colora prima che il calore arrivi al centro, quindi il colore da solo inganna.',s:'Anche da freddo il centro resta umido, e sotto il pane non suona vuoto.',f:'Allunga la fase finale di 5–10 minuti, a temperatura un po’ più bassa. Per un pane magro cerca 96–98 °C al cuore e un suono vuoto.'},
 giovane:{t:'L’impasto ha fermentato poco',p:'Dove la mollica non si è aperta, resta densa e al morso sembra gommosa anche se la cottura è giusta.',s:'Ci sono zone fitte accanto a qualche buco grande.',f:'Allunga la puntata: aspetta che l’impasto sia cresciuto almeno della metà, con bolle visibili ai lati del contenitore.'},
 enzimi:{t:'Troppo malto, o una farina con molti enzimi',p:'Troppi enzimi spezzano l’amido, che non riesce più a trattenere bene l’acqua. La mollica resta collosa e la crosta scurisce in fretta.',s:'Succede con quel sacco di farina o con il malto, anche quando il pane è ben cotto e freddo.',f:'Se usi malto, toglilo. Se non lo usi, rifai lo stesso pane con un’altra farina.'}}},
fitta:{n:'Mollica fitta, pane pesante',q:[
 ['Quanto era cresciuto prima di infornare?',[['Poco',{giovane:3,lievito:1}],['Tra una volta e mezza e il doppio',{mano:1,acqua:1}],['Molto, poi si è sgonfiato',{maturo:5}]]],
 ['Come si comportava il lievito?',[['Bene, come al solito',{giovane:1}],['Lento, o non lo usavo da un po’',{lievito:4}]]],
 ['Com’era l’impasto in formatura?',[['Sodo e asciutto',{acqua:3}],['Pieno di bolle, ma l’ho schiacciato parecchio',{mano:4}],['Si strappava, non era liscio ed elastico',{incord:5}],['Morbido, e l’ho toccato poco',{}]]]],
 c:{giovane:{t:'Ha lievitato troppo poco',p:'C’era poco gas da far espandere in forno. Una cucina fredda basta a rallentare tutto, anche rispettando le ore.',s:'Il pezzo era cresciuto poco e l’impronta del dito tornava su subito.',f:'Dagli più tempo, senza cambiare la ricetta. Inforna quando il pezzo è cresciuto tra una volta e mezza e il doppio.'},
 lievito:{t:'Il lievito era debole',p:'Con un lievito poco attivo l’impasto resta indietro, anche se tutto il resto è fatto bene.',s:'Anche la prima lievitazione era lenta, e il lievito madre cresceva poco dopo il rinfresco.',f:'Parti da un lievito in forma: il madre ben cresciuto dopo il rinfresco, quello di birra fresco e non scaduto.'},
 acqua:{t:'L’impasto era troppo asciutto',p:'Un impasto sodo si allunga con fatica, così gli alveoli restano piccoli. Le farine integrali assorbono più acqua delle bianche.',s:'L’impasto era duro da lavorare fin dall’inizio.',f:'Aggiungi il 2–3% di acqua: su 500 g di farina sono 10–15 g.'},
 incord:{t:'L’impasto era poco incordato',p:'Senza una maglia di glutine ben formata il gas scappa, e il pane cresce poco.',s:'L’impasto era ruvido e si strappava invece di allungarsi.',f:'Impasta finché è liscio ed elastico: un pezzetto tirato con le dita deve diventare un velo sottile prima di rompersi. Se impasti a mano, aggiungi un giro di pieghe.'},
 mano:{t:'Hai perso gas in formatura',p:'Il gas costruito in ore se ne va in pochi secondi, se l’impasto viene schiacciato.',s:'Prima di formarlo era gonfio e pieno di bolle.',f:'Forma con meno passaggi e mani leggere, sgonfiando solo le bolle più grandi.'},
 maturo:{t:'Ha lievitato troppo',p:'La struttura ha ceduto: il gas è uscito e la mollica si è richiusa.',s:'Era cresciuto molto, poi si è abbassato prima di infornare o al momento del taglio.',f:'Accorcia l’ultima lievitazione e inforna quando l’impronta del dito torna su lentamente.'}}},
fianco:{n:'Si è aperto di lato',q:[
 ['Dove si è aperto?',[['Sul fianco',{taglio:2,giovane:1}],['Sotto, lungo la chiusura',{chius:5}],['In più punti, con strappi',{giovane:3}]]],
 ['Com’era il taglio?',[['Leggero, corto, o non l’ho fatto',{taglio:3}],['Deciso e lungo',{giovane:1}],['La superficie era secca e si strappava',{pelle:5}]]],
 [DITO,[['tornava su subito',{giovane:3}],['tornava su lentamente',{taglio:1}],['non tornava su',{}]]]],
 c:{taglio:{t:'Il taglio era troppo leggero',p:'Il pane si apre dove trova il punto più debole. Se il taglio non basta, lo sceglie da solo.',s:'Il taglio è rimasto quasi chiuso e la crosta ha ceduto accanto.',f:'Fai un taglio più lungo e deciso, profondo mezzo centimetro o poco più, con una lama nuova.'},
 giovane:{t:'È entrato in forno troppo giovane',p:'Aveva ancora molta forza, e la spinta è stata più veloce della crosta.',s:'L’impronta del dito tornava su subito, e l’apertura è violenta.',f:'Aspetta ancora 15–30 minuti prima di infornare, poi rifai il test del dito: l’impronta deve tornare su lentamente.'},
 chius:{t:'La chiusura non era sigillata',p:'La giuntura della formatura è un punto debole, e in forno si riapre.',s:'L’apertura segue proprio la linea dove hai chiuso l’impasto.',f:'Pizzica bene la chiusura e inforna con quella parte sotto e il taglio sopra.'},
 pelle:{t:'La superficie si era seccata',p:'Una pelle secca non si allunga: si strappa.',s:'Prima di infornare la superficie era opaca e dura, e la lama la strappava.',f:'Copri meglio il pezzo mentre lievita, con un sacchetto per alimenti gonfio o un coperchio.'}}},
pallida:{n:'Crosta pallida',q:[
 ['Hai usato vapore, o una pentola con coperchio?',[['Sì, fino a fine cottura',{vapore:5}],['Sì, ma l’ho tolto a metà',{cott:1}],['No',{cott:1}]]],
 ['Conosci la temperatura vera del forno?',[['Sì, l’ho misurata e l’ho scaldato a lungo',{maturo:1,zucc:1}],['No, mi fido della manopola',{cott:3}]]],
 ['Quale di queste ti suona familiare?',[['Lievitazione molto lunga, l’impasto quasi cedeva',{maturo:4}],['Con questa farina viene sempre pallido',{zucc:4}],['L’ho sfornato appena finito il tempo della ricetta',{cott:2}]]]],
 c:{cott:{t:'Forno poco caldo, o cottura troppo breve',p:'La crosta colora quando è asciutta e ben calda. Molti forni di casa non raggiungono la temperatura che segnano.',s:'Se lo lasci dentro di più, il colore arriva.',f:'Allunga la fase finale, senza vapore, finché la crosta è color nocciola. Decide il colore, non il timer.'},
 vapore:{t:'Il vapore è rimasto troppo a lungo',p:'Il vapore serve all’inizio. Dopo tiene umida la superficie e le impedisce di colorare.',s:'La crosta è chiara e anche un po’ gommosa.',f:'Togli il coperchio dopo 20 minuti, oppure la teglia d’acqua dopo 12–15, e finisci la cottura all’asciutto.'},
 maturo:{t:'Il lievito aveva consumato gli zuccheri',p:'In una lievitazione troppo lunga restano pochi zuccheri, e sono quelli che danno colore alla crosta.',s:'L’impasto era molto gonfio e quasi cedeva prima di infornare.',f:'Accorcia la lievitazione, senza toccare il forno.'},
 zucc:{t:'La farina libera pochi zuccheri',p:'Se gli enzimi naturali della farina sono pochi, il lievito e la crosta hanno meno zuccheri a disposizione.',s:'Succede sempre con quella farina, anche con il forno ben caldo e tempi giusti.',f:'Aggiungi lo 0,3–0,5% di malto diastasico: su 500 g di farina sono 1,5–2,5 g. Non di più, o la mollica diventa collosa.'}}},
dura:{n:'Crosta spessa e dura',q:[
 ['Come hai impostato il forno?',[['Sotto i 220 °C dall’inizio alla fine',{lento:3}],['Molto caldo dall’inizio alla fine',{alto:4}],['Molto caldo all’inizio, poi più basso',{vapore:1,lunga:1}]]],
 ['C’era vapore nei primi minuti?',[['Sì: pentola coperta o teglia con acqua bollente',{lento:1,lunga:1}],['No, o solo qualche spruzzo',{vapore:3}]]],
 ['Che colore ha la crosta?',[['Chiaro',{lento:3}],['Molto scuro',{lunga:3,alto:2}],['Nocciola, ma opaco',{vapore:2}]]]],
 c:{vapore:{t:'È mancato il vapore all’inizio',p:'Senza umidità la superficie si asciuga e si indurisce subito, e la crosta viene spessa e opaca.',s:'La crosta è opaca e il taglio si è aperto poco.',f:'Cuoci i primi 20 minuti in una pentola di ghisa coperta, già calda.'},
 lento:{t:'Il forno era troppo basso, troppo a lungo',p:'Per arrivare a cottura il pane è rimasto dentro molto tempo, e la crosta ha continuato ad asciugarsi.',s:'La crosta è spessa ma ancora piuttosto chiara.',f:'Parti più caldo, intorno a 240–250 °C, poi scendi a 220–230 °C. Così finisci prima.'},
 alto:{t:'Il forno è rimasto troppo caldo fino alla fine',p:'La crosta diventa scura e spessa prima che il cuore sia cotto.',s:'Fuori è molto scura, mentre il centro è ancora umido.',f:'Dopo la prima fase abbassa a 220–230 °C e finisci la cottura lì.'},
 lunga:{t:'È rimasto in forno troppo tempo',p:'Quando il cuore è già cotto, ogni minuto in più asciuga e ispessisce la crosta.',s:'Anche la mollica è piuttosto asciutta.',f:'Comincia a controllare 5–10 minuti prima: se al cuore ci sono 96–98 °C e sotto suona vuoto, sfornalo.'}}}
};
// Disegni delle fette
const STD='M22 130Q8 126 11 92Q18 24 100 22Q182 24 189 92Q192 126 178 130Z';
const LOW='M12 130Q0 126 3 112Q14 78 100 76Q186 78 197 112Q200 126 188 130Z';
const MID='M34 130Q22 127 25 104Q32 58 100 56Q168 58 175 104Q178 127 166 130Z';
const dots=(n,a,b,s,y0=30)=>{let r=s,o='';const R=()=>(r=r*16807%2147483647)/2147483647;for(let i=0;i<n;i++){const w=a+R()*(b-a);o+=`<ellipse cx="${(16+R()*168).toFixed(1)}" cy="${(y0+R()*(124-y0)).toFixed(1)}" rx="${w.toFixed(1)}" ry="${(w*.65).toFixed(1)}"/>`}return o};
const S={
buchi:[STD,8,dots(60,.8,1.7,7)+'<path d="M48 58q14-14 30-4t10 20q-14 10-30 4t-10-20ZM112 46q20-8 32 6t-4 22q-16 2-24-8t-4-20ZM92 96q18-10 34 0t4 16q-20 6-34 0t-4-16ZM34 100q10-6 18 2t-4 12q-14 2-14-14Z"/>'],
caverna:[STD,8,'<path d="M34 70Q46 34 100 33Q154 34 166 70Q130 54 100 55Q66 56 34 70Z"/>'+dots(90,.8,1.9,11,68)],
piatto:[LOW,7,dots(60,1.5,4.5,5,82)],
gommosa:[STD,8,dots(45,1.2,3.4,9),'<path d="M46 122Q38 84 78 78Q100 62 126 80Q162 86 154 122Z" fill="#b98d55" opacity=".75"/><path d="M62 106q12-14 28-10M104 92q16-4 26 8M84 114q20-8 36-2" fill="none" stroke="#fff3d6" stroke-width="4" stroke-linecap="round" opacity=".8"/>'],
fitta:[MID,8,dots(150,.6,1.3,3,60)],
fianco:[STD,8,dots(60,1.4,4,13),'','<path d="M166 58L176 54L188 66L203 78L198 92L206 104L190 116L182 124L172 112L177 98L166 86L171 72Z" fill="#f3dcae" stroke="#c98a45" stroke-width="2.5" stroke-linejoin="round"/><path d="M160 54Q172 46 180 56M170 120Q180 132 188 120" fill="none" stroke="#7b421c" stroke-width="7" stroke-linecap="round"/><path d="M180 72l9 8M184 88l10 2M182 104l9 3" stroke="#c4965a" stroke-width="3" stroke-linecap="round"/>'],
pallida:[STD,8,'','','','#f0dcb4'],
dura:[STD,20,dots(50,1.4,4,17)]};
let uid=0;
const pic=k=>{const[p,w,h,x='',out='',pale]=S[k],i='c'+uid++;
 const body=pale?`<path d="${p}" fill="${pale}" stroke="#d3b27c" stroke-width="4"/><path d="M24 104Q34 40 84 32Q40 58 40 124Q26 122 24 104Z" fill="#fff4da"/><path d="M66 100Q82 62 136 44Q124 82 78 108Z" fill="#fffaf0" stroke="#d3b27c" stroke-width="3" stroke-linejoin="round"/>`
 :`<clipPath id="${i}"><path d="${p}"/></clipPath><g clip-path="url(#${i})"><path d="${p}" fill="#f3dcae"/>${x}<g fill="#c4965a">${h}</g><path d="${p}" fill="none" stroke="#c98a45" stroke-width="${w*2+5}"/><path d="${p}" fill="none" stroke="#7b421c" stroke-width="${w*2}"/></g>`;
 return `<svg viewBox="0 0 208 146" aria-hidden="true"><ellipse cx="102" cy="133" rx="96" ry="8" fill="#000" opacity=".22"/>${body}${out}</svg>`};

const $=i=>document.getElementById(i),home=$('home'),view=$('view');
let st={k:null,a:[]};
$('grid').innerHTML=Object.keys(D).map(k=>`<button type="button" id="d-${k}" data-k="${k}">${pic(k)}${D[k].n}</button>`).join('');

const judge=(k,a)=>{const d=D[k],sc={};Object.keys(d.c).forEach(c=>sc[c]=0);
 a.forEach((n,i)=>{const o=d.q[i][1][n];if(o)for(const c in o[1])sc[c]+=o[1][c]});
 const r=Object.keys(sc).sort((x,y)=>sc[y]-sc[x]);return{r,sc}};
const summary=()=>{const d=D[st.k],{r,sc}=judge(st.k,st.a);if(!sc[r[0]])return'';const c=d.c[r[0]];
 return `Pronto Soccorso Pane\nDifetto: ${d.n}\nCausa probabile: ${c.t}\nCome riconoscerla: ${c.s}\nLa prossima volta: ${c.f}`};

function draw(focus){
 const d=D[st.k];home.hidden=!!d;view.hidden=!d;
 if(!d){if(focus)home.querySelector('h1').focus({preventScroll:true});return}
 const n=st.a.length,T=d.q.length;let h;
 if(n<T){const[q,o]=d.q[n];
  h=`<div class="top"><button class="link" id="back" type="button">Indietro</button><span>Domanda ${n+1} di ${T}</span></div>
  <h2 tabindex="-1">${q}</h2><div class="opts">${[...o,NO].map((x,i)=>`<button type="button" data-a="${i}"${x===NO?' class="no"':''}>${x[0]}</button>`).join('')}</div>`;
 }else{
  const{r,sc}=judge(st.k,st.a),A=d.c[r[0]],B=d.c[r[1]],top=sc[r[0]],gap=top-sc[r[1]];
  const why=st.a.map((x,i)=>[d.q[i],d.q[i][1][x]]).filter(([,o])=>o&&o[1][r[0]]);
  h=`<div class="top"><button class="link" id="back" type="button">Cambia l’ultima risposta</button></div>`;
  if(!top)h+=`<h2 tabindex="-1">Servono più indizi</h2><p class="sure">Con queste risposte non posso indicare una causa. La prossima volta osserva questi segnali:</p><ul>${r.map(c=>`<li><b>${d.c[c].t}.</b> ${d.c[c].s}</li>`).join('')}</ul>`;
  else h+=`<p class="name">Causa probabile</p><h2 tabindex="-1">${A.t}</h2>
  <p class="sure">${top>=4&&gap>=2?'Gli indizi puntano soprattutto qui.':gap>0?'È il primo sospetto, ma non l’unico.':'Due cause sono alla pari: controlla i segnali qui sotto prima di cambiare qualcosa.'}</p>
  <p>${A.p}</p>
  <div class="do"><h3>La prossima volta cambia solo questo</h3><p>${A.f}</p></div>
  ${A.n?`<p><b>Da sapere.</b> ${A.n}</p>`:''}<div class="parte"><h3>Come distinguerla</h3><ul><li><b>È questa se:</b> ${A.s}</li><li><b>Potrebbe essere un’altra se:</b> ${B.s} In quel caso guarda qui: ${B.t.charAt(0).toLowerCase()+B.t.slice(1)}.</li></ul></div>
  <div class="parte"><h3>Gli indizi che hai dato</h3><ul>${why.map(([q,o])=>`<li>${q[0]} <b>${o[0]}</b></li>`).join('')}</ul></div>`;
  h+=`<div class="acts"><button class="go" id="again" type="button">Controlla un altro difetto</button>${top?'<button class="go" id="copy" type="button">Copia la diagnosi</button>':''}</div>
  <div class="guide"><h3>Vuoi evitare gli errori più comuni?</h3><p>«I 5 errori del pane fatto in casa» è una guida gratuita di una pagina.</p><a class="go" id="guida" href="https://paneconmetodo.gumroad.com/l/guida-gratis" target="_blank" rel="noopener">Scarica la guida gratuita</a></div>`;
 }
 view.innerHTML=`<div id="case">${pic(st.k)}<div>${h}</div></div>`;
 if(focus){scrollTo(0,0);view.querySelector('h2').focus({preventScroll:true})}
}
const open=k=>{st={k:D[k]?k:null,a:[]};draw(true)};
const goHome=()=>{const k=st.k;history.replaceState(null,'',location.pathname+location.search);open(null);scrollTo(0,0);k&&$('d-'+k).focus({preventScroll:true})};
$('grid').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)location.hash=b.dataset.k});
view.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.a){st.a.push(+b.dataset.a);draw(true)}
 else if(b.id==='back'){if(st.a.length){st.a.pop();draw(true)}else goHome()}
 else if(b.id==='again')goHome();
 else if(b.id==='copy'){try{await navigator.clipboard.writeText(summary());b.textContent='Copiata'}catch{b.textContent='Copia non riuscita'}}
});
addEventListener('hashchange',()=>{const k=location.hash.slice(1);if(k!==(st.k||''))open(k)});
const start=()=>{const k=location.hash.slice(1);if(D[k])st.k=k;draw(false)};
start();
})();
