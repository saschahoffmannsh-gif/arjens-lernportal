/* Lektion: G3 comparison of adjectives – Steigerung und Vergleiche (Class Test 2 · 29.11.2026) */
const {F,merk,attn,tip,hoer,card,spk,reveal}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det,mul}=X;
const {tf,tap}=GX;const B=BX;
const E=e=>`<span class="big-ic">${e}</span>`;
window.LESSON={slug:'ct2-adjektive',title:'Steigerung der Adjektive & Vergleiche',kicker:'Class Test 2 · Grammar G3',fr:'big – bigger – the biggest · more interesting · as big as · older than',icon:'📏',color:'#0f766e',testN:8,
 intro:'Adjektive steigern: <b>-er / -est</b> bei kurzen Adjektiven (mit den Schreibregeln), <b>more / most</b> bei langen, die Unregelmäßigen <b>good – better – the best</b> und <b>bad – worse – the worst</b>. Dazu Vergleiche mit <b>as … as</b>, <b>not as … as</b> und <b>than</b> – und der Unterschied <b>than / then</b>.'};
/* [Grundform, Komparativ, Superlativ, Regel-Nr.] 0 normal · 1 verdoppeln · 2 stummes e · 3 y→i · 4 -le/-ow/-er · 5 more/most · 6 unregelmäßig */
const AD=[['hard','harder','the hardest',0],['tall','taller','the tallest',0],['old','older','the oldest',0],['fast','faster','the fastest',0],['cold','colder','the coldest',0],['small','smaller','the smallest',0],['cheap','cheaper','the cheapest',0],['long','longer','the longest',0],['young','younger','the youngest',0],['high','higher','the highest',0],['great','greater','the greatest',0],['cool','cooler','the coolest',0],['shy','shyer','the shyest',0],
 ['big','bigger','the biggest',1],['hot','hotter','the hottest',1],['sad','sadder','the saddest',1],['thin','thinner','the thinnest',1],['fat','fatter','the fattest',1],['wet','wetter','the wettest',1],
 ['nice','nicer','the nicest',2],['large','larger','the largest',2],['safe','safer','the safest',2],['late','later','the latest',2],['wide','wider','the widest',2],['cute','cuter','the cutest',2],
 ['easy','easier','the easiest',3],['funny','funnier','the funniest',3],['happy','happier','the happiest',3],['busy','busier','the busiest',3],['heavy','heavier','the heaviest',3],['dirty','dirtier','the dirtiest',3],['scary','scarier','the scariest',3],['early','earlier','the earliest',3],
 ['simple','simpler','the simplest',4],['narrow','narrower','the narrowest',4],['clever','cleverer','the cleverest',4],
 ['awful','more awful','the most awful',5],['interesting','more interesting','the most interesting',5],['beautiful','more beautiful','the most beautiful',5],['famous','more famous','the most famous',5],['expensive','more expensive','the most expensive',5],['exciting','more exciting','the most exciting',5],['boring','more boring','the most boring',5],['difficult','more difficult','the most difficult',5],['popular','more popular','the most popular',5],['modern','more modern','the most modern',5],['dangerous','more dangerous','the most dangerous',5],
 ['good','better','the best',6],['bad','worse','the worst',6]];
const RN=['-er / -est','Konsonant verdoppeln','stummes -e weg','y → i','-le / -ow / -er + -er / -est','more / most','unregelmäßig'];
const WHY=r=>[`${r[0]} → einfach <b>-er / -est</b>${r[0]==='shy'?' (Ausnahme: das y bleibt!)':''}.`,`kurzer Vokal + ein Konsonant → <b>verdoppeln</b>: ${r[1]}.`,`stummes -e fällt weg → nur <b>-r / -st</b>: ${r[1]}.`,`Konsonant + y → <b>i</b>: ${r[1]}.`,`zweisilbig auf -le / -ow / -er → <b>-er / -est</b>: ${r[1]}.`,`lang (zwei oder mehr Silben) → <b>more / most</b>: ${r[1]}.`,`<b>unregelmäßig</b>: ${r[0]} – ${r[1]} – ${r[2]}.`][r[3]];
const by=k=>AD.filter(r=>r[3]===k);
const TAB=`<table class="t"><tr><th>Grundform</th><th>1. Steigerung</th><th>2. Steigerung</th><th>Besonderheiten</th></tr>
<tr><td colspan="4"><i>einsilbige Adjektive</i></td></tr><tr><td>hard</td><td>hard<b>er</b></td><td>the hard<b>est</b></td><td>–</td></tr><tr><td>big</td><td>bi<b>gger</b></td><td>the bi<b>ggest</b></td><td>Endkonsonant nach kurzem Vokal verdoppelt</td></tr><tr><td>nice</td><td>nice<b>r</b></td><td>the nice<b>st</b></td><td>stummes -e am Ende fällt weg</td></tr>
<tr><td colspan="4"><i>zweisilbige Adjektive auf -y</i></td></tr><tr><td>easy</td><td>eas<b>ier</b></td><td>the eas<b>iest</b></td><td rowspan="2">y wird zu i, wenn das Adjektiv auf Konsonant + y endet (außer: shy – shyer – shyest)</td></tr><tr><td>funny</td><td>funn<b>ier</b></td><td>the funn<b>iest</b></td></tr>
<tr><td colspan="4"><i>andere zweisilbige sowie mehrsilbige Adjektive</i></td></tr><tr><td>awful</td><td><b>more</b> awful</td><td>the <b>most</b> awful</td><td>–</td></tr><tr><td>interesting</td><td><b>more</b> interesting</td><td>the <b>most</b> interesting</td><td>–</td></tr></table>`;
const pickN=(arr,n,seed)=>{const a=arr.slice();let s=seed;const out=[];while(out.length<n&&a.length){s=(s*9301+49297)%233280;out.push(a.splice(s%a.length,1)[0]);}return out;};
const dbl=b=>b+b.slice(-1);
const wrongC=r=>{const b=r[0],k=r[3];const c=k===0?['more '+b,r[2].replace(/^the /,'')]:k===1?[b+'er','more '+b]:k===2?[b+'er','more '+b]:k===3?[b+'er','more '+b]:k===4?[(b.endsWith('e')?b+'er':dbl(b)+'er'),b.replace(/e$/,'')+'ier']:k===5?[b+'er','most '+b]:[b+'er','more '+b];return [...new Set(c.filter(x=>x!==r[1]))];};
const wrongS=r=>{const b=r[0],k=r[3];const c=k===0?['the most '+b,r[2].replace(/^the /,'')]:k===1?['the '+b+'est','the most '+b]:k===2?['the '+b+'est','the most '+b]:k===3?['the '+b+'est','the most '+b]:k===4?['the '+(b.endsWith('e')?b+'est':dbl(b)+'est'),r[2].replace(/^the /,'')]:k===5?['the '+b+'est','the more '+b]:['the '+b+'est','the most '+b];return [...new Set(c.filter(x=>x!==r[2]))];};
window.CHAPTERS=[
/* 1 – -er / -est */
{id:'kurz',kind:'Regel',icon:'📏',title:'Kurze Adjektive: -er / -est',sub:'hard – harder – the hardest',lv:1,
html:card('Adjektive steigern','📏','<p>Mit Steigerungsformen <b>vergleichst</b> du Personen und Dinge. <b>Einsilbige</b> Adjektive (und zweisilbige auf -y, -le, -ow, -er) bekommen <b>-er</b> (1. Steigerung / Komparativ) und <b>-est</b> (2. Steigerung / Superlativ). Vor den Superlativ kommt meistens <b>the</b>.</p>'+TAB)
 +merk('Zweisilbig auf -le, -ow, -er','simple – simpl<b>er</b> – the simpl<b>est</b> (-e fällt weg) · narrow – narrow<b>er</b> – the narrow<b>est</b> · clever – clever<b>er</b> – the clever<b>est</b>'),
ex:[
 ...pickN(by(0),8,7).map((r,i)=>gapw('Bilde die 1. Steigerung (Komparativ).',`${r[0]} → {0}`,[[r[1]]],WHY(r),{lv:1,must:i===0})),
 ...pickN(by(0),6,11).map(r=>gapw('Bilde die 2. Steigerung (Superlativ) mit the.',`${r[0]} → {0}`,[[r[2]]],WHY(r)+' Vor den Superlativ kommt <b>the</b>.',{lv:1})),
 ...by(4).map(r=>gapw('Bilde beide Steigerungen.',`${r[0]} → {0} → {1}`,[[r[1]],[r[2]]],WHY(r),{lv:2})),
 mc('Welche Form ist richtig?',['shyer','shier','more shy','shyier'],'⭐ Ausnahme: <b>shy – shyer – the shyest</b>.',{lv:2}),
 gapw('Ergänze den Vergleich.','Karam is {0} (old) than Ryan and Ruby.',[['older']],'old → old<b>er</b> than.',{lv:1}),
 gapw('Ergänze den Vergleich.','The Shard is {0} (tall) building in London.',[['the tallest']],'Superlativ: <b>the tallest</b>.',{lv:2}),
]},
/* 2 – Schreibregeln */
{id:'schreib',kind:'Regel ★★',icon:'✏️',title:'Schreibregeln: bigger, nicer, easier',sub:'verdoppeln · stummes -e · y → i',lv:2,
html:card('Drei Schreibregeln','✏️',`<table class="t"><tr><th>Regel</th><th>Beispiele</th></tr><tr><td>✌️ <b>kurzer Vokal + ein Konsonant</b> → Konsonant verdoppeln</td><td>big – bi<b>gg</b>er – the bi<b>gg</b>est · hot – ho<b>tt</b>er · sad – sa<b>dd</b>er · thin – thi<b>nn</b>er</td></tr><tr><td>🤫 <b>stummes -e</b> → nur -r / -st</td><td>nice – nice<b>r</b> – the nice<b>st</b> · large – large<b>r</b> · late – late<b>r</b></td></tr><tr><td>🔁 <b>Konsonant + y</b> → y wird zu i</td><td>easy – eas<b>ier</b> – the eas<b>iest</b> · funny – funn<b>ier</b> · happy – happ<b>ier</b></td></tr><tr><td>⭐ Ausnahme</td><td><b>shy – shyer – the shyest</b></td></tr></table>`)
 +attn(`<ul><li><s>biger</s> → ${F('bigger')}</li><li><s>niceer</s> → ${F('nicer')}</li><li><s>easyer</s> → ${F('easier')}</li></ul>`),
ex:[
 seg('Welche Schreibregel gilt?',RN.slice(0,4),pickN(AD.filter(r=>r[3]<4&&r[0]!=='shy'),10,3).map(r=>[`${r[0]} → ${r[1]}`,RN[r[3]]]),'Vokal + Konsonant → verdoppeln · -e → weg · Konsonant + y → i · sonst nur -er.',{lv:2,must:true}),
 ...by(1).map(r=>gapw('Bilde die 1. Steigerung.',`${r[0]} → {0}`,[[r[1]]],WHY(r),{lv:2})),
 ...by(2).map(r=>gapw('Bilde die 2. Steigerung mit the.',`${r[0]} → {0}`,[[r[2]]],WHY(r),{lv:2})),
 ...by(3).slice(0,7).map(r=>gapw('Bilde die 1. Steigerung.',`${r[0]} → {0}`,[[r[1]]],WHY(r),{lv:2})),
 ...pickN(AD.filter(r=>r[3]>=1&&r[3]<=3),5,5).map(r=>mc(`Welche Form ist richtig? (<i>${r[0]}</i>, 1. Steigerung)`,[r[1]].concat(wrongC(r)),WHY(r),{lv:2})),
]},
/* 3 – more / most */
{id:'lang',kind:'Regel',icon:'🐘',title:'Lange Adjektive: more / most',sub:'interesting – more interesting – the most interesting',lv:1,
html:card('more und most','🐘','<p>Fast alle anderen <b>zweisilbigen</b> Adjektive und alle mit <b>mehr als zwei Silben</b> steigerst du mit <b>more</b> (1. Steigerung) und <b>most</b> (2. Steigerung) vor der Grundform.</p><p>awful – <b>more</b> awful – the <b>most</b> awful · interesting – <b>more</b> interesting – the <b>most</b> interesting</p>')
 +attn(`Nie beides: <s>more bigger</s> → ${F('bigger')} · <s>beautifuller</s> → ${F('more beautiful')}`),
ex:[
 seg('-er / -est oder more / most?',['-er / -est','more / most'],pickN(AD.filter(r=>r[3]!==6),12,13).map(r=>[r[0],r[3]===5?'more / most':'-er / -est']),'kurz (eine Silbe, -y, -le, -ow, -er) → -er / -est · lang → more / most.',{lv:1,must:true}),
 ...by(5).slice(0,6).map(r=>gapw('Bilde die 1. Steigerung.',`${r[0]} → {0}`,[[r[1]]],WHY(r),{lv:1})),
 ...by(5).slice(6).map(r=>gapw('Bilde die 2. Steigerung mit the.',`${r[0]} → {0}`,[[r[2]]],WHY(r),{lv:1})),
 gapw('Ergänze.','History is {0} (interesting) than science.',[['more interesting']],'lang → <b>more interesting</b> than.',{lv:2}),
 gapw('Ergänze.','Buckingham Palace is one of {0} (famous) buildings in London.',[['the most famous']],'lang → <b>the most famous</b>.',{lv:2}),
 mc('Welcher Satz ist richtig?',['This is the most exciting film.','This is the excitingest film.','This is the most excitingest film.','This is most exciting film.'],'<b>the most</b> + exciting.',{lv:2}),
]},
/* 4 – good / bad */
{id:'unregel',kind:'Regel',icon:'⚡',title:'Unregelmäßig: good – better – the best',sub:'bad – worse – the worst',lv:1,
html:card('Zwei Formen auswendig lernen','⚡',`<table class="t"><tr><th>Grundform</th><th>1. Steigerung</th><th>2. Steigerung</th></tr><tr><td>${F('good')}</td><td>${F('better')}</td><td>${F('the best')}</td></tr><tr><td>${F('bad')}</td><td>${F('worse')}</td><td>${F('the worst')}</td></tr></table>`)+attn('<s>gooder</s>, <s>badder</s>, <s>more good</s>, <s>bestest</s> gibt es nicht!'),
ex:[
 gapw('Ergänze.','good → {0} → {1}',[['better'],['the best']],'good – <b>better</b> – <b>the best</b>.',{lv:1,must:true}),
 gapw('Ergänze.','bad → {0} → {1}',[['worse'],['the worst']],'bad – <b>worse</b> – <b>the worst</b>.',{lv:1}),
 gapw('Ergänze.','My English is {0} (good) than my maths.',[['better']],'good → <b>better</b> than.',{lv:1}),
 gapw('Ergänze.','This is {0} (bad) day of my life!',[['the worst']],'bad → <b>the worst</b>.',{lv:1}),
 gapw('Ergänze.','Lily is {0} (good) player in the team.',[['the best']],'good → <b>the best</b>.',{lv:1}),
 gapw('Ergänze.','The weather today is {0} (bad) than yesterday.',[['worse']],'bad → <b>worse</b> than.',{lv:2}),
 mc('Welche Form ist richtig?',['better','gooder','more good','best'],'good – <b>better</b>.',{lv:1}),
 mc('Welche Form ist richtig?',['the worst','the baddest','the most bad','the worse'],'bad – worse – <b>the worst</b>.',{lv:1}),
]},
/* 5 – Vergleiche */
{id:'vergleich',kind:'Regel ★★',icon:'⚖️',title:'Vergleiche: as … as · not as … as · than',sub:'Our school is as big as … · London isn’t as big as New York.',lv:2,
html:card('Gleich oder verschieden?','⚖️',`<table class="t"><tr><th></th><th>Form</th><th>Beispiel</th></tr><tr><td><b>gleich</b> (genauso … wie)</td><td>as + <b>Grundform</b> + as</td><td>Our school is <b>as big as</b> Thomas Tallis School.<br>For me St James’s Park is <b>as beautiful as</b> Hyde Park.</td></tr><tr><td><b>verschieden</b> (nicht so … wie)</td><td>not as + <b>Grundform</b> + as</td><td>London <b>isn’t as big as</b> New York.</td></tr><tr><td><b>verschieden</b> (… als)</td><td><b>1. Steigerung</b> + than</td><td>Karam is <b>older than</b> Ryan and Ruby.<br>History is <b>more interesting than</b> science.</td></tr></table>`)
 +attn(`<b>than</b> (als) ≠ <b>then</b> (dann): First we met my friends, <b>then</b> we went to the Tower. · Let’s run, I’m faster <b>than</b> you!`,'Verwechsle nicht than und then!'),
ex:[
 gap('Wähle.','Our school is as {0} as Thomas Tallis School.',[['big','bigger','biggest']],'as + <b>Grundform</b> + as.',{lv:1,must:true}),
 gap('Wähle.','Karam is older {0} Ryan.',[['than','then','as']],'Komparativ + <b>than</b>.',{lv:1}),
 gap('Wähle.','London isn’t as big {0} New York.',[['as','than','then']],'not as … <b>as</b>.',{lv:1}),
 gap('Wähle.','First we had lunch, {0} we went to the museum.',[['then','than','as']],'zeitlich (dann) → <b>then</b>.',{lv:1}),
 gap('Wähle.','Let’s run, I’m faster {0} you!',[['than','then','as']],'Vergleich (als) → <b>than</b>.',{lv:1}),
 seg('than oder then?',['than','then'],[['Ty is taller … Lily.','than'],['We went to Hyde Park and … to the zoo.','then'],['Maths is more difficult … art.','than'],['First I did my homework, … I played.','then'],['My dog is cooler … your dog.','than'],['Eat your lunch, … you can go.','then']],'als (Vergleich) → than · dann (Reihenfolge) → then.',{lv:2,must:true}),
 gapw('Vergleiche.','Ty is 12. Karam is 13. → Karam is {0} Ty.',[['older than']],'Komparativ + than: <b>older than</b>.',{lv:2}),
 gapw('Vergleiche.','Ty is 12. Ruby is 12. → Ruby is {0} Ty.',[['as old as']],'gleich → <b>as old as</b>.',{lv:2}),
 gapw('Vergleiche.','The bus costs £2. The taxi costs £20. → The bus isn’t {0} the taxi.',[['as expensive as']],'not as + Grundform + as: <b>as expensive as</b>.',{lv:3}),
 gapw('Vergleiche.','The film was boring. The book was exciting. → The book was {0} the film.',[['more exciting than']],'lang → <b>more exciting than</b>.',{lv:3}),
 mc('Welcher Satz ist richtig?',['Lily is as tall as Ruby.','Lily is as taller as Ruby.','Lily is as tall than Ruby.','Lily is taller as Ruby.'],'gleich → as + <b>Grundform</b> + as.',{lv:2}),
 mc('Welcher Satz ist richtig?',['History is more interesting than science.','History is interestinger than science.','History is more interesting then science.','History is more interesting as science.'],'more interesting + <b>than</b>.',{lv:2}),
 wr('Übersetze: <b>London ist nicht so groß wie New York.</b>',B('London isn’t as big as New York.','London is not as big as New York.'),'not as + big + as.',{lv:2}),
 wr('Übersetze: <b>Karam ist älter als Ryan.</b>',B('Karam is older than Ryan.'),'older <b>than</b>.',{lv:2}),
 wr('Übersetze: <b>Der St James’s Park ist genauso schön wie der Hyde Park.</b>',B('St James’s Park is as beautiful as Hyde Park.','St James’s Park is as nice as Hyde Park.'),'as beautiful as.',{lv:3}),
 wr('Was sagt Sherlock? <b>Ich bin cooler als alle anderen Hunde!</b>',B('I’m cooler than all the other dogs!','I am cooler than all the other dogs!','I’m cooler than all other dogs!'),'cool → cool<b>er than</b>.',{lv:3}),
]},
/* 6 – Training: Sätze */
{id:'saetze',kind:'Training ★★★',icon:'🏙️',title:'Training: London vergleichen',sub:'Komparativ, Superlativ und as … as im Satz',lv:3,
html:'<div class="ct2-text"><b>London facts</b> <small>(Höhen und Baujahre echt, Ticketpreise sind Beispielzahlen)</small><table class="t"><tr><th></th><th>height</th><th>age</th><th>ticket</th></tr><tr><td>The Shard</td><td>310 m</td><td>2012</td><td>£28</td></tr><tr><td>The London Eye</td><td>135 m</td><td>2000</td><td>£32</td></tr><tr><td>Big Ben (Elizabeth Tower)</td><td>96 m</td><td>1859</td><td>–</td></tr><tr><td>Tower Bridge</td><td>65 m</td><td>1894</td><td>£14</td></tr></table></div>'+tip('Schau in die Tabelle und vergleiche. Achte auf <b>than</b> und <b>the</b>.','🏙️'),
ex:[
 gapw('Vergleiche (Tabelle).','The Shard is {0} (tall) than the London Eye.',[['taller']],'tall → <b>taller</b> than.',{lv:2}),
 gapw('Vergleiche (Tabelle).','The Shard is {0} (tall) building in the table.',[['the tallest']],'<b>the tallest</b>.',{lv:2}),
 gapw('Vergleiche (Tabelle).','Big Ben is {0} (old) than Tower Bridge.',[['older']],'1859 vor 1894 → <b>older</b>.',{lv:2}),
 gapw('Vergleiche (Tabelle).','Big Ben is {0} (old) of the four.',[['the oldest']],'<b>the oldest</b>.',{lv:2}),
 gapw('Vergleiche (Tabelle).','The London Eye ticket is {0} (expensive) than the Shard ticket.',[['more expensive']],'lang → <b>more expensive</b>.',{lv:3}),
 gapw('Vergleiche (Tabelle).','The Tower Bridge ticket is {0} (cheap).',[['the cheapest']],'£14 → <b>the cheapest</b>.',{lv:3}),
 gapw('Vergleiche (Tabelle).','Tower Bridge isn’t {0} (high) Big Ben.',[['as high as']],'not as … as → <b>as high as</b>.',{lv:3}),
 gapw('Vergleiche (Tabelle).','The London Eye is {0} (new) than Big Ben.',[['newer']],'<b>newer</b>.',{lv:2}),
 wr('Schreib einen Satz: <i>the Shard / modern / Big Ben</i> (Komparativ)',B('The Shard is more modern than Big Ben.'),'modern → <b>more modern than</b>.',{lv:3}),
 wr('Schreib einen Satz: <i>Hyde Park / big / St James’s Park</i> (Komparativ)',B('Hyde Park is bigger than St James’s Park.'),'big → <b>bigger than</b>.',{lv:3}),
 wr('Schreib einen Satz: <i>London / busy / city in the UK</i> (Superlativ)',B('London is the busiest city in the UK.'),'busy → <b>the busiest</b>.',{lv:3}),
 wr('Schreib einen Satz: <i>my maths test / bad / my English test</i> (Komparativ)',B('My maths test was worse than my English test.','My maths test is worse than my English test.'),'bad → <b>worse than</b>.',{lv:3}),
]},
/* 7 – Spiele */
{id:'spiel',kind:'Spiel',icon:'🎮',title:'Spiele: Steigerungs-Duell & Memory',sub:'Wer kennt alle Formen?',lv:1,openHtml:true,
html:'<div class="wg" data-wg="race-steig" style="--c:#0f766e"></div><div class="wg" data-wg="race-duell" style="--c:#0f766e"></div><div class="wg" data-wg="mem-steig" style="--c:#0f766e"></div>',
ex:[
 seg('Schnell-Check',['-er / -est','more / most','unregelmäßig'],[['hot','-er / -est'],['famous','more / most'],['good','unregelmäßig'],['funny','-er / -est']],'kurz → -er · lang → more · good / bad → unregelmäßig.'),
]},
/* 8 – Fehlerdetektiv */
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv',sub:'biger · more bigger · gooder · then statt than',lv:2,
html:attn(`<ul><li><s>biger</s> → ${F('bigger')}</li><li><s>more bigger</s> → ${F('bigger')}</li><li><s>interestinger</s> → ${F('more interesting')}</li><li><s>gooder</s> → ${F('better')}</li><li><s>taller then</s> → ${F('taller than')}</li><li><s>as taller as</s> → ${F('as tall as')}</li><li><s>He is tallest.</s> → ${F('He is the tallest.')}</li></ul>`,'Die häufigsten Fehler'),
ex:[
 det('Finde den Fehler.','The Shard is [taller then|taller than] the London Eye.','Vergleich → <b>than</b>.',{lv:2,must:true}),
 det('Finde den Fehler.','My dog is [more bigger|bigger] than your dog.','Nie beides → <b>bigger</b>.',{lv:2}),
 det('Finde den Fehler.','This is the [goodest|best] pizza in London.','good → <b>the best</b>.',{lv:2}),
 det('Finde den Fehler.','Maths is [difficulter|more difficult] than English.','lang → <b>more difficult</b>.',{lv:2}),
 det('Finde den Fehler.','Today is [hoter|hotter] than yesterday.','hot → ho<b>tt</b>er.',{lv:2}),
 det('Finde den Fehler.','Ruby is as [taller|tall] as Lily.','as + <b>Grundform</b> + as.',{lv:2}),
 det('Finde den Fehler.','Ty is the [funnyest|funniest] boy in our class.','y → i: <b>funniest</b>.',{lv:2}),
 det('Finde die zwei Fehler.','First we went to the zoo, [than|then] we had lunch. The zoo was [nicer than|nicer then] the museum.','dann → then · als → than.',{lv:3}),
 wr('Verbessere: <i>Big Ben is older as Tower Bridge.</i>',B('Big Ben is older than Tower Bridge.'),'Komparativ + <b>than</b>.',{lv:2}),
 wr('Verbessere: <i>The Shard is tallest building in London.</i>',B('The Shard is the tallest building in London.'),'Superlativ mit <b>the</b>.',{lv:2}),
]},
/* 9 – Hören */
{id:'hoeren',kind:'Hören',icon:'🎧',title:'Hören: Wer ist größer?',sub:'Vergleiche hören und verstehen',lv:2,
html:hoer('Achte auf <b>-er … than</b>, <b>as … as</b> und <b>the …-est</b>.'),
ex:[
 mc('Hör zu: Wer ist älter?',['Karam','Ryan','beide gleich','Ruby'],'«Karam is older than Ryan.»',{au:'Karam is older than Ryan.',say:false,lv:1}),
 mc('Hör zu: Was stimmt?',['Beide Schulen sind gleich groß.','Die eine Schule ist größer.','Thomas Tallis ist kleiner.','Unsere Schule ist größer.'],'«Our school is as big as Thomas Tallis School.» → gleich groß.',{au:'Our school is as big as Thomas Tallis School.',say:false,lv:2}),
 mc('Hör zu: Was stimmt?',['New York ist größer als London.','London ist größer als New York.','Beide sind gleich groß.','London ist die größte Stadt.'],'«London isn’t as big as New York.»',{au:'London isn’t as big as New York.',say:false,lv:2}),
 mc('Hör zu: Welches Fach findet Lily am besten?',['Kunst','Mathe','Geschichte','Englisch'],'«Art is the best subject.»',{au:[['Ty','Which subject do you like best, Lily?'],['Lily','Maths is OK, but history is more interesting. And art is the best subject of all!']],lv:3}),
 gapw('Hör zu und ergänze.','Let’s run, I’m {0} {1} you!',[['faster'],['than']],'faster than.',{au:'Let’s run, I’m faster than you!',lv:2}),
 gapw('Hör zu und ergänze.','That was {0} {1} {2} film ever!',[['the'],['most'],['boring']],'the most boring.',{au:'That was the most boring film ever!',lv:2}),
]},
];
window.TEST_EX=[
 gapw('Bilde die 1. Steigerung.','big → {0}',[['bigger']],'bigger',{ref:'schreib',tag:'verdoppeln'}),
 gapw('Bilde die 2. Steigerung mit the.','easy → {0}',[['the easiest']],'the easiest',{ref:'schreib',tag:'y → i'}),
 gapw('Bilde die 1. Steigerung.','beautiful → {0}',[['more beautiful']],'more beautiful',{ref:'lang',tag:'more'}),
 gapw('Ergänze.','My test was {0} (good) than last time.',[['better']],'better',{ref:'unregel',tag:'good – better'}),
 gap('Wähle.','Karam is older {0} Ryan.',[['than','then','as']],'than',{ref:'vergleich',tag:'than'}),
 gapw('Vergleiche.','Ty is 12. Ruby is 12. → Ruby is {0} Ty.',[['as old as']],'as old as',{ref:'vergleich',tag:'as … as'}),
 det('Finde den Fehler.','This is [the most hottest|the hottest] day of the year.','the hottest',{ref:'fehler'}),
 wr('Übersetze: <b>Geschichte ist interessanter als Naturwissenschaften.</b>',B('History is more interesting than science.'),'more interesting than',{ref:'vergleich'}),
 gapw('Bilde die 2. Steigerung mit the.','shy → {0}',[['the shyest']],'the shyest (Ausnahme)',{ref:'kurz',tag:'shy'}),
];
window.TEST_EX.forEach(e=>{e.sec='B · Grammar';});
H.setRun({kurz:4,schreib:5,lang:3,unregel:3,vergleich:5,saetze:4,spiel:1,fehler:3,hoeren:2},{test:[0,4]});
const ADS=AD;
window.WGAMES=Object.assign(window.WGAMES||{},{
'race-steig':{type:'race',ic:'⚔️',t:'Steigerungs-Duell',secs:60,sub:'Komparativ oder Superlativ – welche Form ist richtig?',items:ADS.flatMap((r,i)=>i%2?[{q:`<b>${r[0]}</b> · 1. Steigerung`,p:r[0]+' → ?',a:r[1],o:wrongC(r),why:WHY(r),say:r[1]}]:[{q:`<b>${r[0]}</b> · 2. Steigerung`,p:r[0]+' → ?',a:r[2],o:wrongS(r),why:WHY(r),say:r[2]}])},
'race-duell':{type:'race',ic:'⚖️',t:'Vergleichs-Blitz: than, as oder then?',secs:60,sub:'Welches Wort fehlt?',q:'Wähle:',opts:['than','as','then'],items:[
 {p:'Karam is older ___ Ryan.',a:'than'},{p:'Our school is as big ___ Thomas Tallis School.',a:'as'},{p:'First we met my friends, ___ we went to the Tower.',a:'then'},{p:'Let’s run, I’m faster ___ you!',a:'than'},{p:'London isn’t as big ___ New York.',a:'as'},{p:'History is more interesting ___ science.',a:'than'},
 {p:'We had lunch and ___ we played.',a:'then'},{p:'Lily is as tall ___ Ruby.',a:'as'},{p:'I’m cooler ___ all the other dogs!',a:'than'},{p:'My bag is heavier ___ yours.',a:'than'},{p:'Is it as cold ___ yesterday?',a:'as'},{p:'Do your homework, ___ you can watch TV.',a:'then'},{p:'The Shard is taller ___ Big Ben.',a:'than'},{p:'This film isn’t as good ___ the book.',a:'as'}]},
'mem-steig':{type:'memory',ic:'🃏',t:'Memory: Grundform ↔ Steigerung',n:6,sub:'Finde die Paare: Grundform ↔ 2. Steigerung (Superlativ).',pairs:pickN(AD,AD.length,17).filter((r,i)=>i<20).map(r=>[r[0],r[2]])}
});
H.setIntro({
_lesson:{t:'Adjektive steigern und vergleichen',was:'So vergleichst du Personen und Dinge.',warum:'G3 im Buch – in der Arbeit kommen Steigerungsformen, as … as und than.',
 schritte:['kurz → -er / -est (Schreibregeln!)','lang → more / most','good – better – the best · bad – worse – the worst','gleich: as … as · verschieden: not as … as / Komparativ + than'],
 bsp:[['Karam is older than Ryan and Ruby.','Karam ist älter als Ryan und Ruby.','Karam'],['History is more interesting than science.','Geschichte ist interessanter als Naturwissenschaften.',''],['I’m cooler than all the other dogs!','Ich bin cooler als alle anderen Hunde!','Sherlock']],
 merk:'than = als · then = dann',
 fallen:[['more bigger','bigger','nie beides.'],['taller then','taller than','als = than.']]},
kurz:{rule:'kurz → -er / the -est: hard – harder – the hardest',t:'-er / -est',was:'Einsilbige (und zweisilbige auf -y, -le, -ow, -er) Adjektive.',schritte:[[V.b('hard','v'),'Grundform'],[V.b('harder','v'),'+ -er'],[V.b('the hardest','v'),'the + -est']],bsp:[['Karam is older than Ryan.','Karam ist älter als Ryan.','Karam']],merk:'Superlativ mit the',fallen:[['He is tallest.','He is the tallest.','the!']]},
schreib:{rule:'big → bigger · nice → nicer · easy → easier · shy → shyer',t:'Schreibregeln',was:'Verdoppeln, stummes -e, y → i.',schritte:[[E('✌️'),'kurzer Vokal + Konsonant → verdoppeln'],[E('🤫'),'stummes -e → nur -r / -st'],[E('🔁'),'Konsonant + y → i']],bsp:[['Today is hotter than yesterday.','Heute ist es heißer als gestern.','']],merk:'Ausnahme: shy – shyer – the shyest',fallen:[['biger','bigger','verdoppeln.'],['easyer','easier','y → i.']]},
lang:{rule:'lang → more / the most: interesting – more interesting – the most interesting',t:'more / most',was:'Zwei- und mehrsilbige Adjektive.',schritte:[[V.b('more','v'),'1. Steigerung'],[V.b('the most','v'),'2. Steigerung']],bsp:[['History is more interesting than science.','Geschichte ist interessanter als Naturwissenschaften.','']],merk:'Nie more + -er!',fallen:[['interestinger','more interesting','lang → more.']]},
unregel:{rule:'good – better – the best · bad – worse – the worst',t:'unregelmäßig',was:'Zwei Adjektive mit eigenen Formen.',schritte:[[E('👍'),'good – better – the best'],[E('👎'),'bad – worse – the worst']],merk:'auswendig lernen!',fallen:[['gooder','better','unregelmäßig.']]},
vergleich:{rule:'as + Grundform + as · not as … as · Komparativ + than · than = als, then = dann',t:'Vergleiche',was:'Gleiche und verschiedene Dinge vergleichen.',schritte:[[E('🟰'),'gleich: as big as'],[E('≠'),'verschieden: not as big as / bigger than']],bsp:[['Our school is as big as Thomas Tallis School.','Unsere Schule ist genauso groß wie die Thomas Tallis School.',''],['London isn’t as big as New York.','London ist nicht so groß wie New York.','']],merk:'than = als · then = dann',fallen:[['as bigger as','as big as','Grundform.'],['older as','older than','Komparativ + than.']]},
saetze:{rule:'Tabelle lesen → Komparativ + than · the + Superlativ · (not) as … as',t:'London vergleichen',was:'Sätze mit Steigerungsformen bilden.',schritte:['Tabelle lesen','Form wählen','than / the / as nicht vergessen'],merk:'than und the nicht vergessen'},
spiel:{rule:'Steigerungs-Duell · Vergleichs-Blitz · Memory',t:'Spiele',was:'Drei Spiele zur Steigerung.',schritte:['Start','spielen','Rekord knacken 🏆'],merk:'Schnell = sicher'},
fehler:{rule:'bigger · better · more difficult · than · as tall as · the tallest',t:'Fehlerdetektiv',was:'Typische Fehler finden.',schritte:['lesen','Fehler antippen','prüfen'],merk:'Nie beides: more + -er'},
hoeren:{rule:'-er … than · as … as · the …-est',t:'Hören',was:'Vergleiche hören.',schritte:[[E('🔊'),'anhören'],[E('⚖️'),'gleich oder verschieden?']],merk:'as … as = gleich'}
});
window.CT2&&window.CT2.fix();
