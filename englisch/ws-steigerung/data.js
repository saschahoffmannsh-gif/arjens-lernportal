/* Lektion: Steigerung der Adjektive – high / higher / the highest, -er/-est, more/most, good/better/best (Klassenarbeit-Vorbereitung, Dez 2026) */
const {F,merk,attn,tip,hoer,card,spk,reveal}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det,mul}=X;
const {tf,tap}=GX;const B=BX;const {AD,CMP,TQ,tapw,pickN,pron,cap}=WS;
const E=e=>`<span class="big-ic">${e}</span>`;
window.LESSON={slug:'ws-steigerung',title:'Steigerung: high – higher – the highest',kicker:'Klassenarbeit-Vorbereitung · Vergleiche',fr:'higher · the highest · bigger · happier · more famous · better · the best',icon:'📈',color:'#c2410c',testN:8,
 intro:'Adjektive kann man <b>steigern</b>: <b>high – higher – the highest</b>. Du lernst, wann man <b>-er / -est</b> anhängt, wie man sie <b>schreibt</b> (big → bigger, happy → happier), wann man <b>more / the most</b> braucht und die <b>unregelmäßigen</b> Formen <b>good – better – the best</b> und <b>bad – worse – the worst</b>.'};
const KN={er:'kurz → -er / -est',e:'endet auf -e → nur -r / -st',dbl:'kurzer Vokal + 1 Konsonant → verdoppeln',y:'Konsonant + y → -ier / -iest',more:'lang → more / the most',irr:'unregelmäßig'};
const KL=['kurz: -er','-e: nur -r','verdoppeln','y → -ier','lang: more','unregelmäßig'];
const kl=k=>({er:'kurz: -er',e:'-e: nur -r',dbl:'verdoppeln',y:'y → -ier',more:'lang: more',irr:'unregelmäßig'}[k]);
const W1=a=>`${a} → <b>${CMP[a][1]}</b> → <b>${CMP[a][2]}</b> (${KN[CMP[a][3]]}).`;
const K=k=>AD.filter(r=>r[3]===k).map(r=>r[0]);
/* Drei Dinge: [Adjektiv, Einleitung, A (am meisten), B (mittel), ] */
const T3=[['tall','Ruby is 1.70 m tall, Karam is 1.60 m tall and Ty is 1.50 m tall.','Ruby','Karam','Ty'],['old','Ava is 13, Josh is 12 and Lily is 11.','Ava','Josh','Lily'],['fast','A cheetah runs 110 km/h, a horse runs 70 km/h and a dog runs 50 km/h.','The cheetah','The horse','The dog'],['expensive','The gold ring costs 500 euros, the silver ring costs 100 euros and the plastic ring costs 2 euros.','The gold ring','The silver ring','The plastic ring'],['heavy','The elephant weighs 5,000 kg, the horse weighs 500 kg and the dog weighs 20 kg.','The elephant','The horse','The dog'],['long','The Nile is 6,650 km long, the Rhine is 1,230 km long and the Thames is 346 km long.','The Nile','The Rhine','The Thames'],['hot','On Monday it was 31 degrees, on Tuesday it was 27 degrees and on Wednesday it was 22 degrees.','Monday','Tuesday','Wednesday'],['big','Berlin has 3.7 million people, Hamburg has 1.9 million and Munich has 1.5 million.','Berlin','Hamburg','Munich'],['easy','Test A had two mistakes, test B had five mistakes and test C had nine mistakes.','Test A','Test B','Test C'],['interesting','Ty gave the film 5 stars, the book 3 stars and the game 1 star.','The film','The book','The game']];
const SUP=[['high','Mount Everest is {0} mountain in the world.'],['long','The Nile is {0} river in Africa.'],['big','Russia is {0} country in the world.'],['fast','The cheetah is {0} animal on land.'],['cold','January is {0} month in Germany.'],['old','Granny is {0} person in our family.'],['funny','Josh is {0} boy in our class.'],['tall','The Eiffel Tower is {0} building in Paris.'],['expensive','This is {0} bike in the shop.'],['interesting','Geography is {0} subject for me.'],['beautiful','This is {0} beach in Spain.'],['easy','That was {0} test of all.'],['good','This is {0} pizza I have ever eaten.'],['bad','That was {0} film of the year.']];
const COMP=[['difficult','Maths is {0} than art.'],['cold','Iceland is {0} than England.'],['big','A lion is {0} than a cat.'],['happy','I was {0} as a child than I am now.'],['good','My new phone is {0} than my old phone.'],['bad','The weather today is {0} than yesterday.'],['easy','English is {0} than maths for Ty.'],['fast','A car is {0} than a bike.'],['interesting','History is {0} than science for Lily.'],['high','The Eiffel Tower is {0} than Big Ben.'],['nice','Today’s weather is {0} than yesterday’s.'],['hot','July is {0} than May.']];
window.CHAPTERS=[
{id:'grundregel',kind:'Regel',icon:'📈',title:'high – higher – the highest',sub:'kurze Adjektive: -er und the -est',lv:1,
html:card('Drei Stufen','📈',TQ([['Grundform','high','Mount Everest is high.'],['1. Steigerung (Komparativ)','high<b>er</b>','Mount Everest is <b>higher than</b> Big Ben.'],['2. Steigerung (Superlativ)','<b>the</b> high<b>est</b>','Mount Everest is <b>the highest</b> mountain in the world.']],['Stufe','Form','Beispiel']))
 +card('Wann benutze ich was?','🧭',TQ([['Grundform','1 Sache beschreiben, oder gleich: <b>as … as</b>'],['1. Steigerung + than','2 Dinge vergleichen: höher <b>als</b>'],['the + 2. Steigerung','3 oder mehr Dinge: der / die / das <b>höchste</b> (in / of …)']],['Stufe','Wann?']))
 +attn(`<ul><li><s>He is tallest.</s> → ${F('He is the tallest.')} (the nicht vergessen)</li><li><s>Ty is more tall than Karam.</s> → ${F('Ty is taller than Karam.')} (kurzes Adjektiv: -er)</li><li><s>the most tallest</s> → ${F('the tallest')} (nie more + -er)</li></ul>`),
ex:[
 mc('Welche Form ist richtig? Mount Everest is … than Big Ben.',['higher','more high','highest','the highest'],'Vergleich mit than → <b>higher</b>.',{lv:1,fr:true,must:true}),
 mc('Welche Form ist richtig? Mount Everest is … mountain in the world.',['the highest','higher','the higher','most high'],'3 oder mehr → <b>the highest</b>.',{lv:1,fr:true}),
 mc('Welche Form ist richtig? Karam is … than Ty.',['taller','more tall','tallest','the taller'],'kurzes Adjektiv → tall<b>er</b> than.',{lv:1,fr:true}),
 ...K('er').slice(0,12).map((a,i)=>gapw('Schreibe die 1. und 2. Steigerung.',`${a} → {0} → {1}`,[[CMP[a][1]],[CMP[a][2],CMP[a][2].replace('the ','')]],W1(a),{lv:1,must:i===0})),
 seg('Welche Stufe?',['Grundform','1. Steigerung','2. Steigerung'],[['high','Grundform'],['higher','1. Steigerung'],['the highest','2. Steigerung'],['taller','1. Steigerung'],['the oldest','2. Steigerung'],['fast','Grundform']],'high – higher – the highest.',{lv:1}),
 gap('Wähle.','Ruby is 1.70 m, Karam is 1.60 m. Ruby is {0} than Karam.',[['taller','tall','the tallest']],'2 Personen + than → <b>taller</b>.',{lv:1}),
 gap('Wähle.','Ruby is 1.70 m, Karam is 1.60 m and Ty is 1.50 m. Ruby is {0} of the three.',[['the tallest','taller','tall']],'3 Personen → <b>the tallest</b>.',{lv:2}),
 wr('Übersetze: <b>Der Berg ist höher als das Haus.</b>',B('The mountain is higher than the house.'),'higher than.',{lv:1}),
 wr('Übersetze: <b>Das ist der höchste Berg der Welt.</b>',B('That is the highest mountain in the world.','This is the highest mountain in the world.','It is the highest mountain in the world.','It’s the highest mountain in the world.'),'the highest … in the world.',{lv:2}),
]},
{id:'schreibung',kind:'Regel ★★',icon:'✏️',title:'-er / -est richtig schreiben',sub:'nice – nicer · big – bigger · happy – happier',lv:2,
html:card('Vier Schreibregeln','✏️',TQ([['normal','+ er / + est','cold – colder – the coldest · tall – taller – the tallest'],['endet auf -e','nur + r / + st','nice – nicer – the nicest · large – larger – the largest'],['kurzer Vokal + 1 Konsonant','Konsonant <b>verdoppeln</b>','big – bigger – the biggest · hot – hotter – the hottest · thin – thinner'],['Konsonant + y','y → <b>ier / iest</b>','happy – happier – the happiest · easy – easier – the easiest · funny – funnier']],['Regel','Was passiert?','Beispiele']))
 +tip('Die Regeln sind dieselben wie beim -ed und -ing: stummes e fällt weg · Konsonant verdoppeln · y → i.','💡'),
ex:[
 seg('Wie heißt der Vergleich auf Englisch?',[],[['kälter','colder','','',['colder','cold','the coldest','warmer']],['netter','nicer','','',['the nicest','nicer','nice','meaner']],['größer (big)','bigger','','',['big','the biggest','bigger','smaller']],['glücklicher','happier','','',['the happiest','happy','sadder','happier']],['heißer','hotter','','',['hot','the hottest','hotter','colder']],['größer (large)','larger','','',['large','larger','the largest','smaller']],['leichter (easy)','easier','','',['the easiest','easy','harder','easier']],['größer (tall)','taller','','',['taller','the tallest','tall','shorter']]],'Für den Vergleich von zwei Dingen brauchst du die erste Steigerung, etwa bigger oder easier.',{lv:2}),
 mc('Was ist die 1. Steigerung von <b>big</b>?',['bigger','big','the biggest','as big as'],'big → bi<b>gg</b>er.',{lv:1,fr:true,must:true}),
 mc('Was ist die 1. Steigerung von <b>happy</b>?',['happier','the happiest','happy','as happy as'],'happy → happ<b>ier</b>.',{lv:1,fr:true}),
 mc('Was ist die 1. Steigerung von <b>nice</b>?',['nicer','nice','as nice as','the nicest'],'nice → nic<b>er</b> (nur r).',{lv:1,fr:true}),
 mc('Was ist die 2. Steigerung von <b>hot</b>?',['the hottest','hot','hotter','as hot as'],'hot → ho<b>tt</b>est.',{lv:2,fr:true}),
 mc('Was ist die 1. Steigerung von <b>easy</b>?',['easier','as easy as','the easiest','easy'],'easy → eas<b>ier</b>.',{lv:2,fr:true}),
 ...[...K('e').slice(0,3),...K('dbl').slice(0,5),...K('y').slice(0,6)].map((a,i)=>gapw('Schreibe die 1. und 2. Steigerung.',`${a} → {0} → {1}`,[[CMP[a][1]],[CMP[a][2],CMP[a][2].replace('the ','')]],W1(a),{lv:K('e').includes(a)||K('dbl').includes(a)?2:3})),
 gapw('Setze die richtige Form ein.','I was {0} (happy) as a child than I am now.',[['happier']],'happy → happier.',{lv:2}),
 gapw('Setze die richtige Form ein.','Today is {0} (hot) than yesterday, and the weather is {1} (nice) than last week.',[['hotter'],['nicer']],'hot → hotter · nice → nicer.',{lv:3}),
 wr('Übersetze: <b>Heute ist es heißer als gestern.</b>',B('It’s hotter today than yesterday.','Today it’s hotter than yesterday.','It is hotter today than yesterday.','Today it is hotter than yesterday.','It’s hotter than yesterday.','It is hotter than yesterday.'),'hot → hotter.',{lv:2}),
 wr('Übersetze: <b>Ich hatte als Kind ein größeres Frühstück.</b>',B('I had a bigger breakfast when I was a child.','When I was a child, I had a bigger breakfast.','I had a bigger breakfast as a child.'),'big → bigger.',{lv:3}),
]},
{id:'more-most',kind:'Regel',icon:'🧮',title:'Lange Adjektive: more / the most',sub:'expensive – more expensive – the most expensive',lv:2,
html:card('more und the most','🧮',TQ([['Grundform','<b>expensive</b>','This bike is expensive.'],['1. Steigerung','<b>more</b> expensive','Gold is <b>more expensive than</b> silver.'],['2. Steigerung','<b>the most</b> expensive','This is <b>the most expensive</b> bike in the shop.']],['Stufe','Form','Beispiel']))
 +card('Welche Adjektive nehmen more / most?','🔢','<ul><li>Adjektive mit <b>drei oder mehr Silben</b>: beautiful, interesting, dangerous, expensive, important.</li><li>Viele <b>zweisilbige</b> auf -ful, -ing, -ous, -ed: boring, famous, careful.</li><li>Aber: zweisilbige auf <b>-y</b> → -ier (happy – happier).</li></ul>')
 +attn(`<ul><li><s>more expensiver</s> → ${F('more expensive')} (nie more + -er)</li><li><s>interestinger</s> → ${F('more interesting')}</li><li><s>the most expensivest</s> → ${F('the most expensive')}</li></ul>`),
ex:[
 seg('-er oder more?',['-er / -est','more / most'],[['tall','-er / -est'],['expensive','more / most'],['cold','-er / -est'],['interesting','more / most'],['fast','-er / -est'],['dangerous','more / most'],['happy','-er / -est'],['beautiful','more / most']],'kurz und -y → -er · lang → more.',{lv:2,must:true}),
 mc('Welche Form ist richtig?',['more interesting','interestinger','more interestinger','most interesting'],'lang → <b>more interesting</b>.',{lv:1,fr:true}),
 mc('Welche Form ist richtig?',['the most expensive','the expensivest','the more expensive','most expensive'],'lang → <b>the most expensive</b>.',{lv:1,fr:true}),
 mc('Welcher Satz ist richtig?',['Gold is more expensive than silver.','Gold is expensiver than silver.','Gold is more expensiver than silver.','Gold is the most expensive than silver.'],'more + Grundform + than.',{lv:1,fr:true}),
 ...K('more').slice(0,11).map((a,i)=>gapw('Schreibe die 1. und 2. Steigerung.',`${a} → {0} → {1}`,[[CMP[a][1]],[CMP[a][2]]],W1(a),{lv:2,must:i===0})),
 ...pickN(COMP.filter(r=>CMP[r[0]][3]==='more'),2,3).map(r=>gapw(`Setze die 1. Steigerung ein (${r[0]}).`,r[1],[[CMP[r[0]][1]]],`${r[0]} → ${CMP[r[0]][1]}.`,{lv:2})),
 gapw('Setze die richtige Form ein.','Action movies are {0} (exciting) than comedies, and this is {1} (exciting) film of the year.',[['more exciting'],['the most exciting']],'more exciting than · the most exciting.',{lv:3}),
 wr('Übersetze: <b>Englisch ist schwieriger als Mathe.</b>',B('English is more difficult than maths.','English is more difficult than math.','English is harder than maths.','English is harder than math.'),'more difficult than.',{lv:2}),
 wr('Übersetze: <b>Das ist das interessanteste Buch.</b>',B('This is the most interesting book.','That is the most interesting book.','It is the most interesting book.','It’s the most interesting book.'),'the most interesting.',{lv:2}),
 wr('Übersetze: <b>Lesen macht mehr Spaß als Online-Sein.</b>',B('Reading is more fun than going online.','Reading is more fun than being online.'),'more fun than.',{lv:3}),
]},
{id:'unregel',kind:'Regel',icon:'⭐',title:'Unregelmäßig: good – better – the best',sub:'bad – worse – the worst',lv:1,
html:card('Zwei Sonderfälle','⭐',TQ([['good','<b>better</b>','<b>the best</b>','This is a good pizza. · It’s better than that one. · It’s the best pizza ever.'],['bad','<b>worse</b>','<b>the worst</b>','The weather is bad. · It’s worse than yesterday. · It’s the worst day of the year.']],['Grundform','1. Steigerung','2. Steigerung','Beispiele']))
 +attn(`<ul><li><s>gooder / more good</s> → ${F('better')}</li><li><s>the goodest</s> → ${F('the best')}</li><li><s>badder / more bad</s> → ${F('worse')}</li><li><s>the baddest</s> → ${F('the worst')}</li></ul>`),
ex:[
 mc('Welche Form ist richtig? This phone is … than my old phone.',['better','gooder','more good','best'],'good → <b>better</b>.',{lv:1,fr:true,must:true}),
 mc('Welche Form ist richtig? This is … pizza I have ever eaten.',['the best','the goodest','the most good','the better'],'good → <b>the best</b>.',{lv:1,fr:true}),
 mc('Welche Form ist richtig? Today’s weather is … than yesterday’s.',['worse','badder','more bad','worst'],'bad → <b>worse</b>.',{lv:1,fr:true}),
 mc('Welche Form ist richtig? That was … film of the year.',['the worst','the baddest','the most bad','the worse'],'bad → <b>the worst</b>.',{lv:2,fr:true}),
 mt('Was gehört zusammen?',[['good','better'],['bad','worse'],['better','the best'],['worse','the worst']],'good – better – the best · bad – worse – the worst.',{lv:1}),
 gapw('Ergänze.','good → {0} → {1}',[['better'],['the best']],'good – better – the best.',{lv:1}),
 gapw('Ergänze.','bad → {0} → {1}',[['worse'],['the worst']],'bad – worse – the worst.',{lv:1}),
 gapw('Setze ein.','My new phone is {0} (good) than my old phone.',[['better']],'better than.',{lv:1}),
 gapw('Setze ein.','The weather today is {0} (bad) than yesterday.',[['worse']],'worse than.',{lv:1}),
 gapw('Setze ein.','This is {0} (good) pizza in town.',[['the best']],'the best.',{lv:2}),
 gapw('Setze ein.','That was {0} (bad) test of all.',[['the worst']],'the worst.',{lv:2}),
 wr('Übersetze: <b>Hunde sind besser als Katzen.</b>',B('Dogs are better than cats.'),'better than.',{lv:2}),
 wr('Übersetze: <b>Ich spreche besser Englisch als Karam.</b>',B('I speak English better than Karam.','I speak better English than Karam.'),'better than.',{lv:3}),
 wr('Übersetze: <b>Das ist die schlechteste Idee.</b>',B('That is the worst idea.','This is the worst idea.','It is the worst idea.','It’s the worst idea.'),'the worst.',{lv:2}),
]},
{id:'superlativ',kind:'Regel',icon:'🏆',title:'Der / die / das … ste: the + Superlativ im Satz',sub:'the highest mountain in the world',lv:2,
html:card('the + Superlativ + in / of','🏆','<p>Den Superlativ benutzt du für <b>das Höchste, Größte, Beste</b> – immer mit <b>the</b>. Danach kommt oft <b>in</b> (Ort / Gruppe) oder <b>of</b> (mehrere Dinge):</p>'+TQ([['Mount Everest is <b>the highest</b> mountain <b>in</b> the world.','in + Ort, Gruppe'],['Ruby is <b>the tallest</b> girl <b>in</b> the class.','in + Gruppe'],['This is <b>the best</b> film <b>of</b> the year.','of + Zeit, Menge']],['Satz','Wort danach']))
 +tip('Fragen: <b>Which</b> mountain is the highest? · <b>Who</b> is the tallest in your class? · <b>What</b> is the biggest animal?','💡'),
ex:[
 ...pickN(SUP,12,5).map((r,i)=>gapw(`Setze die 2. Steigerung von „${r[0]}“ ein.`,r[1],[[CMP[r[0]][2]]],W1(r[0]),{lv:i<4?1:2,must:i===0})),
 ...pickN(SUP,4,9).map(r=>gap('Wähle die richtige Form.',r[1],[[CMP[r[0]][2],CMP[r[0]][1],CMP[r[0]][3]==='more'||CMP[r[0]][3]==='irr'?CMP[r[0]][2].replace('the ','the most '):'the more '+r[0]].filter((x,j,a)=>a.indexOf(x)===j)],`${r[0]} → ${CMP[r[0]][2]}.`,{lv:2})),
 gap('Wähle in oder of.','Ruby is the tallest girl {0} the class.',[['in','of','than']],'in + Gruppe.',{lv:2}),
 gap('Wähle in oder of.','This is the best film {0} the year.',[['of','in','than']],'of + Zeitraum.',{lv:2}),
 gap('Wähle in, of oder than.','Mount Everest is higher {0} Big Ben.',[['than','in','of']],'Komparativ → than.',{lv:2}),
 ord('Bilde den Satz.',['Mount','Everest','is','the','highest','mountain','in','the','world','.'],'Mount Everest is the highest mountain in the world.',[],{lv:2}),
 ord('Bilde die Frage.',['Which','mountain','is','the','highest','?'],'Which mountain is the highest?',[],{lv:3}),
 ord('Bilde die Frage.',['Who','is','the','tallest','in','your','class','?'],'Who is the tallest in your class?',[],{lv:3}),
 wr('Übersetze: <b>Das ist der größte Hund der Welt.</b>',B('That is the biggest dog in the world.','This is the biggest dog in the world.','It is the biggest dog in the world.','It’s the biggest dog in the world.'),'the biggest … in the world.',{lv:2}),
 wr('Übersetze: <b>Karam ist der Schnellste in der Klasse.</b>',B('Karam is the fastest in the class.','Karam is the fastest boy in the class.'),'the fastest in the class.',{lv:3}),
]},
{id:'mix',kind:'Training ★★',icon:'🎯',title:'Alle Stufen mischen: Grundform – Komparativ – Superlativ',sub:'Ruby is 1.70 m, Karam 1.60 m, Ty 1.50 m – wer ist was?',lv:3,
html:card('So entscheidest du','🎯','<ol><li><b>Wie viele Dinge</b> werden verglichen? 1 → Grundform · 2 → 1. Steigerung + than · 3 oder mehr → the + 2. Steigerung.</li><li><b>Welche Sorte Adjektiv?</b> kurz → -er / -est · lang → more / most · y → -ier · good / bad → unregelmäßig.</li></ol>'),
ex:[
 ...T3.slice(0,5).flatMap((t,i)=>{const a=t[0],c=CMP[a];return [gapw('Setze die richtige Form ein.',`${t[1]} ${t[2]} is {0} than ${t[3].replace(/^The /,'the ')}.`,[[c[1]]],`2 Dinge → ${c[1]} than.`,{lv:3,must:i===0}),gapw('Setze die richtige Form ein.',`${t[1]} ${t[2]} is {0} of the three. (${a})`,[[c[2],c[2].replace('the ','')]],`3 Dinge → ${c[2]}.`,{lv:3})];}),
 ...T3.slice(5).map(t=>{const c=CMP[t[0]];return gap('Wähle die richtige Form.',`${t[1]} ${t[2]} is {0} of the three.`,[[c[2],c[1],c[3]==='more'?'the '+t[0]:'the more '+t[0]]],`3 Dinge → ${c[2]}.`,{lv:3});}),
 ...COMP.slice(0,8).map((r,i)=>gapw(`Setze die 1. Steigerung von „${r[0]}“ ein.`,r[1],[[CMP[r[0]][1]]],`${r[0]} → ${CMP[r[0]][1]}.`,{lv:2})),
 seg('Welche Stufe fehlt?',['Grundform','1. Steigerung','2. Steigerung'],[['Ty is as tall … Karam.','Grundform'],['Ty is taller … Karam.','1. Steigerung'],['Ty is the tallest … the class.','2. Steigerung'],['The cat is not as big … the dog.','Grundform'],['The dog is bigger … the cat.','1. Steigerung'],['The elephant is the biggest … all.','2. Steigerung']],'as … as → Grundform · than → 1. Steigerung · the … -est → 2. Steigerung.',{lv:3}),
]},
{id:'spiel',kind:'Spiel',icon:'🎮',title:'Spiele: Steigerungs-Duell, Memory & Chat',sub:'Grundform ↔ Steigerung gegen die Uhr',lv:1,openHtml:true,
html:'<div class="wg" data-wg="race-st" style="--c:#c2410c"></div><div class="wg" data-wg="race-mo" style="--c:#c2410c"></div><div class="wg" data-wg="mem-st" style="--c:#c2410c"></div><div class="wg" data-wg="chat-rek" style="--c:#c2410c"></div>',
ex:[seg('Schnell-Check',['higher','the highest'],[['high → 1. Steigerung','higher'],['high → 2. Steigerung','the highest']],'high – higher – the highest.')]},
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv',sub:'more tall · gooder · the most tallest · biger · the best of the class',lv:2,
html:attn(`<ul><li><s>Ty is more tall than Karam.</s> → ${F('Ty is taller than Karam.')}</li><li><s>This phone is gooder.</s> → ${F('This phone is better.')}</li><li><s>the most tallest</s> → ${F('the tallest')}</li><li><s>biger / happyer</s> → ${F('bigger / happier')}</li><li><s>He is tallest in the class.</s> → ${F('He is the tallest in the class.')}</li></ul>`,'Die häufigsten Fehler'),
ex:[
 det('Finde den Fehler.','Ty is [more tall|taller] than Karam.','kurz → -er.',{lv:1,must:true}),
 det('Finde den Fehler.','My new phone is [gooder|better] than my old phone.','good → better.',{lv:1}),
 det('Finde den Fehler.','Ruby is [tallest|the tallest] girl in the class.','the fehlt.',{lv:1}),
 det('Finde den Fehler.','Gold is [expensiver|more expensive] than silver.','lang → more.',{lv:2}),
 det('Finde den Fehler.','A lion is [big|bigger] than a cat.','Für den Vergleich mit than brauchst du bigger.',{lv:2}),
 det('Finde den Fehler.','I was [happy|happier] as a child than I am now.','Than zeigt den Vergleich. Die erste Steigerung von happy ist happier.',{lv:2}),
 det('Finde den Fehler.','That was [the baddest|the worst] film of the year.','bad → worst.',{lv:2}),
 det('Finde den Fehler.','This is the [most easy|easiest] test of all.','easy → easiest.',{lv:3}),
 wr('Verbessere: <i>Mount Everest is the most highest mountain.</i>',B('Mount Everest is the highest mountain.'),'the highest.',{lv:2}),
 wr('Verbessere: <i>English is more easy than maths.</i>',B('English is easier than maths.'),'easy → easier.',{lv:3}),
]},
{id:'hoeren',kind:'Hören',icon:'🎧',title:'Hören: Wer ist der Größte, Beste, Schnellste?',sub:'Steigerungsformen heraushören',lv:2,
html:hoer('Achte auf <b>-er</b>, <b>-est</b>, <b>more</b> und <b>the most</b>.'),
ex:[
 mc('Hör zu: Welche Form hörst du?',['higher','high','highest','the highest'],'🔊 higher',{au:'Mount Everest is higher than Big Ben.',say:false,lv:1}),
 mc('Hör zu: Welche Form hörst du?',['the highest','higher','high','the most high'],'🔊 the highest',{au:'Mount Everest is the highest mountain in the world.',say:false,lv:1}),
 mc('Hör zu: Wer ist die Größte?',['Ruby','Lily','Ava','Ty'],'«Ruby is the tallest girl in our class.»',{au:[['Ty','Ruby is the tallest girl in our class. Lily is taller than Ava.']],lv:2}),
 mc('Hör zu: Was ist am teuersten?',['der goldene Ring','der silberne Ring','das Fahrrad','das Handy'],'«The gold ring is the most expensive.»',{au:'The silver ring is expensive, but the gold ring is the most expensive.',lv:2}),
 gapw('Hör zu und ergänze.','My new phone is {0} than my old phone. It is the {1} phone in the shop.',[['better'],['best']],'better · best.',{au:'My new phone is better than my old phone. It is the best phone in the shop.',lv:2}),
]},
];
window.TEST_EX=[
 gapw('Schreibe die 1. und 2. Steigerung.','high → {0} → {1}',[['higher'],['the highest','highest']],'higher · the highest',{ref:'grundregel',tag:'-er / -est'}),
 gapw('Schreibe die 1. und 2. Steigerung.','big → {0} → {1}',[['bigger'],['the biggest','biggest']],'bigger · the biggest',{ref:'schreibung',tag:'Schreibung'}),
 gapw('Schreibe die 1. und 2. Steigerung.','happy → {0} → {1}',[['happier'],['the happiest','happiest']],'happier · the happiest',{ref:'schreibung',tag:'Schreibung'}),
 gapw('Schreibe die 1. und 2. Steigerung.','expensive → {0} → {1}',[['more expensive'],['the most expensive']],'more expensive · the most expensive',{ref:'more-most',tag:'more / most'}),
 gapw('Setze ein.','good → {0} → {1} · bad → {2} → {3}',[['better'],['the best','best'],['worse'],['the worst','worst']],'better · best · worse · worst',{ref:'unregel',tag:'unregelmäßig'}),
 gap('Wähle.','Mount Everest is {0} mountain in the world.',[['the highest','higher','highest']],'the highest',{ref:'superlativ',tag:'Superlativ'}),
 gap('Wähle.','Ty is {0} than Karam.',[['taller','more tall','the tallest']],'taller',{ref:'grundregel',tag:'Komparativ'}),
 gapw('Setze die richtige Form ein.','Ava is 13, Josh is 12 and Lily is 11. Ava is {0} (old) of the three.',[['the oldest','oldest']],'the oldest',{ref:'mix',tag:'Stufen mischen'}),
 det('Finde den Fehler.','This phone is [gooder|better] than my old phone.','better',{ref:'fehler'}),
];
window.TEST_EX.forEach(e=>{e.sec='Teil 7 · Steigerung der Adjektive';});
H.setRun({grundregel:6,schreibung:7,'more-most':7,unregel:6,superlativ:7,mix:6,spiel:1,fehler:5,hoeren:3},{test:[0,3]});
window.WGAMES=Object.assign(window.WGAMES||{},{
'race-st':{type:'race',ic:'⚔️',t:'Steigerungs-Duell',secs:60,sub:'Welche Steigerungsform ist gefragt?',items:AD.flatMap((r,i)=>i%2?[{q:`<b>${r[0]}</b> · 1. Steigerung`,p:r[0]+' → ?',a:r[1],o:badC(r),why:W1(r[0]).replace(/<[^>]+>/g,''),say:r[1]}]:[{q:`<b>${r[0]}</b> · 2. Steigerung`,p:r[0]+' → ?',a:r[2],o:badS(r),why:W1(r[0]).replace(/<[^>]+>/g,''),say:r[2]}])},
'race-mo':{type:'race',ic:'🔎',t:'-er oder more?',secs:60,sub:'Wie wird das Adjektiv gesteigert?',q:'Wähle:',opts:['-er / -est','more / most','unregelmäßig'],items:AD.map(r=>({p:r[0],a:r[3]==='more'?'more / most':r[3]==='irr'?'unregelmäßig':'-er / -est',why:KN[r[3]]}))},
'mem-st':{type:'memory',ic:'🃏',t:'Memory: Grundform ↔ 2. Steigerung',n:6,sub:'Finde die Paare: Grundform ↔ 2. Steigerung.',pairs:pickN(AD,20,5).map(r=>[r[0],r[2]])},
'chat-rek':{type:'chat',ic:'💬',t:'Chat: Rekorde',partner:'Ava',sub:'Ava und du sprecht über Rekorde. Wähle immer die richtige Frage oder Antwort. Gezählt wird der <b>erste</b> Versuch.',steps:[
 {them:'Do you know the highest mountain in the world?'},
 {task:'Sag: Mount Everest ist der höchste Berg der Welt.',opts:['Mount Everest is the highest mountain in the world.','Mount Everest is highest mountain in the world.','Mount Everest is the most high mountain in the world.'],why:'the + highest.'},
 {them:'Right! And it’s much higher than Big Ben.'},
 {task:'Sag: Dein neues Handy ist besser als dein altes.',opts:['My new phone is better than my old phone.','My new phone is gooder than my old phone.','My new phone is more good than my old phone.'],why:'good → better.'},
 {them:'Nice! Is it more expensive than mine?',opts:['No, it’s cheaper than yours.','No, it’s more cheap than yours.','No, it’s cheap than yours.'],why:'cheap → cheaper.'},
 {them:'Great. Last question: who is the funniest boy in our class?',opts:['I think Josh is the funniest.','I think Josh is the most funny.','I think Josh is funniest.'],why:'funny → the funniest (y → ie).'}]}
});
function badC(r){return [r[0],r[2]];}
function badS(r){return [r[0],r[1]];}
H.setIntro({
_lesson:{t:'Steigerung der Adjektive',was:'Mit der <b>Steigerung</b> vergleichst du: <b>high – higher – the highest</b>.',warum:'In der Arbeit musst du Adjektive steigern, richtig schreiben und in Sätze einsetzen.',
 schritte:['kurz: -er / the -est','Schreibung: nice – nicer · big – bigger · happy – happier','lang: more / the most','unregelmäßig: good – better – the best · bad – worse – the worst'],
 bsp:[['Mount Everest is the highest mountain in the world.','Der Mount Everest ist der höchste Berg der Welt.','Ty'],['Ty is taller than Karam.','Ty ist größer als Karam.',''],['This is the most expensive bike.','Das ist das teuerste Fahrrad.','']],
 merk:'2 Dinge: Komparativ + than · 3 oder mehr: the + Superlativ',
 fallen:[['more tall','taller','kurz → -er.'],['gooder','better','unregelmäßig!']]},
grundregel:{rule:'high – higher – the highest',t:'-er / -est',was:'Kurze Adjektive.',schritte:[[V.b('high','v'),'Grundform'],[V.b('higher','v'),'+ er'],[V.b('the highest','v'),'the + est']],bsp:[['Ty is taller than Karam.','Ty ist größer als Karam.','Ty']],merk:'Superlativ mit the',fallen:[['He is tallest.','He is the tallest.','the!']]},
schreibung:{rule:'nice – nicer · big – bigger · happy – happier',t:'Schreibung',was:'Vier Schreibregeln.',schritte:[[E('▶️'),'+ er'],[E('🤫'),'-e: nur r'],[E('✌️'),'verdoppeln'],[E('🔁'),'y → ier']],bsp:[['bigger','größer','',E('big')]],merk:'wie bei -ed und -ing',fallen:[['biger','bigger','verdoppeln.']]},
'more-most':{rule:'more expensive – the most expensive',t:'more / most',was:'Lange Adjektive.',schritte:[[V.b('more','v'),'1. Steigerung'],[V.b('the most','v'),'2. Steigerung']],bsp:[['Gold is more expensive than silver.','Gold ist teurer als Silber.','']],merk:'Nie more + -er!',fallen:[['expensiver','more expensive','lang → more.']]},
unregel:{rule:'good – better – the best · bad – worse – the worst',t:'good / bad',was:'Zwei Sonderfälle.',schritte:[[V.b('better','v'),'good'],[V.b('worse','v'),'bad']],bsp:[['This is the best pizza.','Das ist die beste Pizza.','']],merk:'better · best · worse · worst',fallen:[['gooder','better','unregelmäßig.']]},
superlativ:{rule:'the + Superlativ + in / of',t:'Superlativ im Satz',was:'Das Höchste, Größte, Beste.',schritte:['the','2. Steigerung','in / of'],bsp:[['Ruby is the tallest girl in the class.','Ruby ist das größte Mädchen der Klasse.','']],merk:'the + -est + in the class',fallen:[['tallest in class','the tallest in the class','the!']]},
mix:{rule:'1 Ding → Grundform · 2 → Komparativ + than · 3+ → the + Superlativ',t:'Stufen mischen',was:'Welche Stufe passt?',schritte:['Wie viele Dinge?','Welche Sorte Adjektiv?'],merk:'als = than'},
spiel:{rule:'Steigerungs-Duell · -er oder more · Memory · Chat',t:'Spiele',was:'Vier Spiele.',schritte:['Start','spielen','Rekord knacken 🏆'],merk:'high – higher – the highest'},
fehler:{rule:'taller · better · the tallest · bigger · happier',t:'Fehlerdetektiv',was:'Typische Fehler finden.',schritte:['lesen','Fehler antippen','prüfen'],merk:'nie more + -er'},
hoeren:{rule:'-er / -est / more / most hören',t:'Hören',was:'Steigerungen verstehen.',schritte:[[E('🔊'),'anhören'],[E('✅'),'antworten']],merk:'the highest = der höchste'}
});
window.CT2&&window.CT2.fix();
