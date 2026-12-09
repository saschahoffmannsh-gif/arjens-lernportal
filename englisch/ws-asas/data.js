/* Lektion: as … as / not as … as und Komparativ + than, Umformen, Meinungsfragen (Klassenarbeit-Vorbereitung, Dez 2026) */
const {F,merk,attn,tip,hoer,card,spk,reveal}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det,mul}=X;
const {tf,tap}=GX;const B=BX;const {CMP,TQ,tapw,pickN,pron,cap}=WS;
const E=e=>`<span class="big-ic">${e}</span>`;
window.LESSON={slug:'ws-asas',title:'as … as, not as … as und than',kicker:'Klassenarbeit-Vorbereitung · Vergleiche',fr:'as old as · not as cold as · colder than · than ≠ then',icon:'⚖️',color:'#7c3aed',testN:8,
 intro:'Wenn zwei Dinge <b>gleich</b> sind, sagst du <b>as … as</b> (<i>This chair is as expensive as that chair.</i>). Wenn eins <b>weniger</b> ist, sagst du <b>not as … as</b> (<i>My brother isn’t as old as Patrick.</i>). Wenn eins <b>mehr</b> ist, brauchst du die <b>1. Steigerung + than</b> (<i>Iceland is colder than England.</i>). Du lernst, die drei zu unterscheiden und <b>Sätze umzuschreiben</b>.'};
/* [A, be A, B, be B, Adjektiv]  (A ist mehr als B) */
const CF=[['Iceland','is','England','is','cold'],['a cheetah','is','a horse','is','fast'],['the Nile','is','the Thames','is','long'],['a lion','is','a mouse','is','big'],['Mount Everest','is','Big Ben','is','high'],['gold','is','silver','is','expensive'],['maths','is','art','is','difficult'],['summer','is','winter','is','warm'],['a car','is','a bike','is','fast'],['action movies','are','comedies','are','interesting'],['my bag','is','your bag','is','heavy'],['elephants','are','mice','are','big'],['Ruby','is','Ty','is','tall'],['Lily’s dog','is','Karam’s cat','is','lazy']];
const comp=r=>CMP[r[4]][1];
const sC=r=>`${cap(r[0])} ${r[1]} ${comp(r)} than ${r[2]}.`;
const sN=r=>`${cap(r[2])} ${r[3]==='is'?'isn’t':'aren’t'} as ${r[4]} as ${r[0]}.`;
const sNL=r=>`${cap(r[2])} ${r[3]} not as ${r[4]} as ${r[0]}.`;
const EQ=[['Carol','David','old','Carol and David are both ten.'],['This chair','that chair','expensive','This chair and that chair both cost 50 euros.'],['Ruby','Lily','tall','Ruby and Lily are both 1.55 metres tall.'],['The bus','the train','slow','The bus and the train are both slow.'],['Josh','Ava','fast','Josh and Ava both run 100 metres in 15 seconds.'],['Ty','Karam','strong','Ty and Karam are both very strong.'],['My phone','your phone','new','My phone and your phone are both from this year.']];
const sE=r=>`${cap(r[0])} is as ${r[2]} as ${r[1]}.`;
const sE2=r=>`${cap(r[1])} is as ${r[2]} as ${r[0]}.`;
const eqA=r=>B(sE(r),sE2(r));
const DE={dogs:'Hunde',are:'sind',cats:'Katzen',better:'besser',Ty:'Ty',is:'ist',go:'geht','the teacher':'der Lehrer',taller:'größer',reading:'Lesen','going online':'Online-Sein','more fun':'mehr Spaß macht',spiders:'Spinnen',bees:'Bienen','more dangerous':'gefährlicher',English:'Englisch',maths:'Mathe','more difficult':'schwieriger',football:'Fußball',tennis:'Tennis','more exciting':'spannender'};
const sa=r=>r[1]==='is'?(r[0]==='Ty'?'he is':'it is'):'they are';
const na=r=>r[1]==='is'?(r[0]==='Ty'?'he isn’t':'it isn’t'):'they aren’t';
const nl=r=>r[1]==='is'?(r[0]==='Ty'?'he is not':'it is not'):'they are not';
const Q=[['dogs','are','cats','better'],['Ty','is','the teacher','taller'],['reading','is','going online','more fun'],['spiders','are','bees','more dangerous'],['English','is','maths','more difficult'],['football','is','tennis','more exciting']];
window.CHAPTERS=[
{id:'gleich',kind:'Regel',icon:'🟰',title:'as … as – gleich',sub:'This chair is as expensive as that chair.',lv:1,
html:card('as + Adjektiv + as','🟰','<p>Wenn zwei Dinge <b>gleich</b> sind, benutzt du <b>as + Grundform des Adjektivs + as</b>. Das Adjektiv wird <b>nicht gesteigert</b>:</p>'+TQ([['Carol and David are both ten.','Carol is <b>as old as</b> David.'],['This chair and that chair cost the same.','This chair is <b>as expensive as</b> that chair.'],['Ruby and Lily are both tall.','Ruby is <b>as tall as</b> Lily.']],['gleich','Satz mit as … as']))
 +attn(`<ul><li><s>Carol is as older as David.</s> → ${F('Carol is as old as David.')}</li><li><s>Carol is as old than David.</s> → ${F('Carol is as old as David.')}</li><li><s>Carol is same old as David.</s> → ${F('Carol is as old as David.')}</li></ul>`),
ex:[
 mc('Welcher Satz ist richtig?',['Carol is as old as David.','Carol is as older as David.','Carol is as old than David.','Carol is as older than David.'],'as + <b>Grundform</b> + as.',{lv:1,fr:true,must:true}),
 mc('Welcher Satz ist richtig?',['This chair is as expensive as that chair.','This chair is as more expensive as that chair.','This chair is as expensive than that chair.','This chair is as expensively as that chair.'],'as + expensive + as.',{lv:1,fr:true}),
 ...pickN(EQ,7,3).map((r,i)=>wr(`Schreibe einen Satz mit <b>as … as</b>: <i>${r[3]}</i> (${r[2]})`,eqA(r),`as ${r[2]} as: <b>${sE(r)}</b>`,{lv:i<3?1:2,must:i===0})),
 gap('Wähle.','Ty is as tall {0} Karam.',[['as','than','then']],'as … <b>as</b>.',{lv:1}),
 gap('Wähle.','Ruby is as {0} as Lily.',[['tall','taller','tallest']],'zwischen as … as: Grundform.',{lv:1}),
 gap('Wähle.','The bus is as {0} as the train.',[['slow','slower','more slow']],'Grundform slow.',{lv:1}),
 gap('Wähle.','My phone is as {0} as yours.',[['new','newer','more new']],'Grundform new.',{lv:1}),
 gapw('Ergänze das Wort.','This book is as {0} as that book. (interesting)',[['interesting']],'as interesting as.',{lv:2}),
 gapw('Ergänze die zwei fehlenden Wörter.','Josh runs {0} fast {1} Ava.',[['as'],['as']],'as fast as.',{lv:2}),
 wr('Übersetze: <b>Ty ist so groß wie Karam.</b>',B('Ty is as tall as Karam.'),'as tall as.',{lv:2}),
 wr('Übersetze: <b>Mein Hund ist so alt wie dein Hund.</b>',B('My dog is as old as your dog.','My dog is as old as yours.'),'as old as.',{lv:2}),
 wr('Übersetze: <b>Dieser Film ist so gut wie der andere.</b>',B('This film is as good as the other one.','This film is as good as the other.','This movie is as good as the other one.','This movie is as good as the other.'),'as good as (good bleibt!).',{lv:3}),
]},
{id:'nicht-so',kind:'Regel',icon:'➖',title:'not as … as – nicht so … wie',sub:'My brother isn’t as old as Patrick.',lv:2,
html:card('not as + Adjektiv + as','➖','<p>Wenn das erste weniger ist als das zweite, sagst du <b>not as … as</b> (nicht so … wie). Das heißt dasselbe wie „B ist mehr als A“:</p>'+TQ([['My brother isn’t <b>as old as</b> Patrick.','Patrick is <b>older than</b> my brother.'],['England isn’t <b>as cold as</b> Iceland.','Iceland is <b>colder than</b> England.']],['not as … as','Komparativ + than']))
 +attn(`<ul><li><s>He isn’t so tall as Ben.</s> → ${F('He isn’t as tall as Ben.')}</li><li><s>He isn’t as taller as Ben.</s> → ${F('He isn’t as tall as Ben.')}</li><li><s>He isn’t as tall than Ben.</s> → ${F('He isn’t as tall as Ben.')}</li></ul>`)
 +tip('Nach <b>as … as</b> bleibt das Adjektiv immer in der <b>Grundform</b>. Nur nach <b>than</b> steht die 1. Steigerung.','💡'),
ex:[
 mc('Welcher Satz ist richtig?',['My brother isn’t as old as Patrick.','My brother isn’t so old as Patrick.','My brother isn’t as older as Patrick.','My brother isn’t as old than Patrick.'],'not <b>as</b> + Grundform + <b>as</b>.',{lv:1,fr:true,must:true}),
 mc('Tom isn’t as tall as Ben. Wer ist größer?',['Ben','Tom','beide gleich','man weiß es nicht'],'Tom ist weniger groß → <b>Ben</b> ist größer.',{lv:2}),
 mc('This phone isn’t as expensive as that phone. Welches Handy ist teurer?',['that phone','this phone','beide gleich','man weiß es nicht'],'Das erste ist weniger teuer → <b>that phone</b> ist teurer.',{lv:2}),
 mc('Ruby is as old as Lily. Was stimmt?',['Beide sind gleich alt.','Ruby ist älter.','Lily ist älter.','Ruby ist jünger.'],'as … as = gleich.',{lv:2}),
 mc('Welcher Satz bedeutet dasselbe wie „Mount Everest is higher than Big Ben“?',['Big Ben isn’t as high as Mount Everest.','Mount Everest isn’t as high as Big Ben.','Big Ben is as high as Mount Everest.','Big Ben is higher than Mount Everest.'],'Big Ben ist weniger hoch.',{lv:3}),
 ...pickN(CF,8,5).map((r,i)=>wr(`Schreibe mit <b>not as … as</b> (gleiche Bedeutung): <i>${sC(r)}</i>`,B(sN(r),sNL(r)),`${cap(r[2])} → weniger: <b>${sN(r)}</b>`,{lv:i<4?2:3,must:i===0})),
 gap('Wähle.','Ty isn’t as strong {0} Karam.',[['as','than','then']],'not as … <b>as</b>.',{lv:1}),
 gap('Wähle.','My bag isn’t as {0} as your bag.',[['heavy','heavier','heaviest']],'Grundform heavy.',{lv:2}),
 gapw('Ergänze das Wort.','England isn’t {0} cold as Iceland.',[['as']],'not <b>as</b> … as (nicht so!).',{lv:2}),
 wr('Übersetze: <b>Mein Bruder ist nicht so alt wie Patrick.</b>',B('My brother isn’t as old as Patrick.','My brother is not as old as Patrick.'),'isn’t as old as.',{lv:2}),
 wr('Übersetze: <b>Das Buch ist nicht so langweilig wie der Film.</b>',B('The book isn’t as boring as the film.','The book is not as boring as the film.','The book isn’t as boring as the movie.','The book is not as boring as the movie.'),'isn’t as boring as.',{lv:3}),
]},
{id:'than',kind:'Regel ★★',icon:'⬆️',title:'Komparativ + than',sub:'Iceland is colder than England. · Action movies are more interesting than comedies.',lv:2,
html:card('1. Steigerung + than','⬆️','<p>Wenn das eine <b>mehr</b> ist als das andere, steigerst du das Adjektiv (<b>-er</b> oder <b>more …</b>) und benutzt <b>than</b> (= <b>als</b>):</p>'+TQ([['Iceland is <b>colder than</b> England.','kurz → -er'],['Action movies are <b>more interesting than</b> comedies.','lang → more'],['Gold is <b>more expensive than</b> silver.','lang → more'],['My phone is <b>better than</b> yours.','unregelmäßig']],['Satz','Regel']))
 +card('than ≠ then','🔀',TQ([['than','als (beim Vergleich)','Iceland is colder <b>than</b> England.'],['then','dann, danach','First we ate, <b>then</b> we played.'],['as … as','so … wie (gleich)','Ty is <b>as</b> tall <b>as</b> Karam.']],['Wort','Bedeutung','Beispiel']))
 +attn(`<ul><li><s>Iceland is more cold than England.</s> → ${F('Iceland is colder than England.')}</li><li><s>Iceland is colder as England.</s> → ${F('Iceland is colder than England.')}</li><li><s>Iceland is colder then England.</s> → ${F('Iceland is colder than England.')}</li><li><s>Action movies are interestinger than comedies.</s> → ${F('Action movies are more interesting than comedies.')}</li></ul>`),
ex:[
 mc('Welcher Satz ist richtig?',['Iceland is colder than England.','Iceland is colder as England.','Iceland is colder then England.','Iceland is more cold than England.'],'kurzes Adjektiv: cold → <b>colder than</b>.',{lv:1,fr:true,must:true}),
 mc('Welcher Satz ist richtig?',['Action movies are more interesting than comedies.','Action movies are interestinger than comedies.','Action movies are more interesting as comedies.','Action movies are more interesting then comedies.'],'langes Adjektiv: <b>more interesting than</b>.',{lv:1,fr:true}),
 ...pickN(CF,7,3).map((r,i)=>gap('Wähle than, as oder then.',`${cap(r[0])} ${r[1]} ${comp(r)} {0} ${r[2]}.`,[['than','as','then']],`Nach der 1. Steigerung (${comp(r)}) → <b>than</b>.`,{lv:i<3?1:2})),
 gap('Wähle than, as oder then.','Ty is as tall {0} Karam.',[['as','than','then']],'as … as.',{lv:2}),
 gap('Wähle than, as oder then.','First we ate pizza, {0} we played a game.',[['then','than','as']],'then = dann.',{lv:2}),
 gap('Wähle than, as oder then.','My bag isn’t as heavy {0} yours.',[['as','than','then']],'not as … as.',{lv:2}),
 ...pickN(CF,7,9).map((r,i)=>wr(`Schreibe den Vergleich: <i>${cap(r[0])} – ${r[1]} – ${r[4]} (mehr) – ${r[2]}</i>`,B(sC(r)),`${r[4]} → ${comp(r)} + than: <b>${sC(r)}</b>`,{lv:i<3?2:3})),
 ord('Bilde den Satz.',['Iceland','is','colder','than','England','.'],'Iceland is colder than England.',[],{lv:1}),
 ord('Bilde den Satz.',['Action','movies','are','more','interesting','than','comedies','.'],'Action movies are more interesting than comedies.',[],{lv:2}),
 ord('Bilde den Satz.',['England','isn’t','as','cold','as','Iceland','.'],'England isn’t as cold as Iceland.',[],{lv:2}),
 wr('Übersetze: <b>Island ist kälter als England.</b>',B('Iceland is colder than England.'),'colder than.',{lv:2}),
 wr('Übersetze: <b>Actionfilme sind spannender als Komödien.</b>',B('Action movies are more exciting than comedies.','Action movies are more interesting than comedies.','Action films are more exciting than comedies.','Action films are more interesting than comedies.'),'more exciting than.',{lv:3}),
]},
{id:'umformen',kind:'Training',icon:'🔄',title:'Sätze umformen: as … as ↔ than',sub:'Iceland is colder than England. = England isn’t as cold as Iceland.',lv:3,
html:card('Gleiche Bedeutung, andere Form','🔄',TQ([['A is <b>older than</b> B.','B isn’t <b>as old as</b> A.'],['A and B are both ten.','A is <b>as old as</b> B.'],['A is <b>not as tall as</b> B.','B is <b>taller than</b> A.']],['Satz 1','gleiche Bedeutung']))
 +tip('Beim Umformen <b>tauschst du A und B</b> – und aus „mehr“ wird „nicht so … wie“.','💡'),
ex:[
 ...pickN(CF,6,2).map((r,i)=>wr(`Schreibe den Satz mit <b>than</b> um: <i>${sN(r)}</i>`,B(sC(r)),`Tauschen: <b>${sC(r)}</b>`,{lv:3,must:i===0})),
 ...pickN(CF,6,6).map(r=>wr(`Schreibe den Satz mit <b>not as … as</b> um: <i>${sC(r)}</i>`,B(sN(r),sNL(r)),`Tauschen: <b>${sN(r)}</b>`,{lv:3})),
 ...pickN(EQ,4,4).map(r=>wr(`Mach <b>einen</b> Satz mit as … as: <i>${r[3]}</i>`,eqA(r),`<b>${sE(r)}</b>`,{lv:2})),
 wr('Schreibe mit <b>as … as</b>: <i>Carol and David are both ten.</i> (old)',B('Carol is as old as David.','David is as old as Carol.'),'as old as.',{lv:2,must:true}),
 mc('Welcher Satz hat dieselbe Bedeutung wie „A is taller than B“?',['B isn’t as tall as A.','A isn’t as tall as B.','A is as tall as B.','B is taller than A.'],'Tauschen: B ist weniger groß.',{lv:3}),
 mc('Welcher Satz hat dieselbe Bedeutung wie „My brother isn’t as old as Patrick“?',['Patrick is older than my brother.','My brother is older than Patrick.','Patrick isn’t as old as my brother.','They are both the same age.'],'Patrick ist älter.',{lv:3}),
 seg('Was bedeutet der Satz?',['gleich','A mehr','B mehr'],[['A is as old as B.','gleich'],['A is older than B.','A mehr'],['A isn’t as old as B.','B mehr'],['B is older than A.','B mehr'],['B isn’t as old as A.','A mehr']],'as … as = gleich · A than B = A mehr · A not as … as B = B mehr.',{lv:3}),
]},
{id:'meinung',kind:'Training',icon:'🗣️',title:'Meinungsfragen: Is English more difficult than maths?',sub:'Do you think dogs are better than cats? – Yes, I do. / No, I don’t.',lv:2,
html:card('Fragen mit Vergleichen','🗣️','<p>Mit Vergleichen kannst du <b>Meinungsfragen</b> stellen:</p><ul><li><b>Are</b> dogs <b>better than</b> cats? – Yes, they <b>are</b>. / No, they <b>aren’t</b>.</li><li><b>Is</b> reading <b>more fun than</b> going online? – Yes, it <b>is</b>. / No, it <b>isn’t</b>.</li><li><b>Do you think</b> English is <b>more difficult than</b> maths? – Yes, <b>I do</b>. / No, <b>I don’t</b>.</li></ul>')
 +tip('Bei <b>Are / Is …?</b> antwortest du mit <b>are / is</b>, bei <b>Do you think …?</b> mit <b>do / don’t</b>.','💡'),
ex:[
 mc('Welche Frage ist richtig?',['Are spiders more dangerous than bees?','Are spiders more dangerous as bees?','Do spiders more dangerous than bees?','Are spiders dangerouser than bees?'],'Are + Subjekt + more dangerous + <b>than</b>.',{lv:2,fr:true,must:true}),
 mc('Welche Frage ist richtig?',['Is English more difficult than maths?','Does English more difficult than maths?','Is English difficulter than maths?','Is English more difficult then maths?'],'Is + English + more difficult + than.',{lv:2,fr:true}),
 mc('Welche Frage ist richtig?',['Do you think dogs are better than cats?','Do you think dogs better than cats?','Do you think dogs are gooder than cats?','Are you think dogs are better than cats?'],'Do you think + Aussagesatz.',{lv:2,fr:true}),
 ...Q.map((r,i)=>wr(`Stell die Frage: <i>Du willst wissen, ob ${DE[r[0]]} ${r[0]==='reading'?DE[r[3]]:DE[r[3]]+' '+(r[1]==='is'?'ist':'sind')} als ${DE[r[2]]}.</i> (${r[0]} – ${r[3]} – ${r[2]})`,B(`${cap(r[1])} ${r[0]} ${r[3]} than ${r[2]}?`),`<b>${cap(r[1])}</b> ${r[0]} ${r[3]} <b>than</b> ${r[2]}?`,{lv:3,must:i===0})),
 ...Q.slice(0,4).map(r=>wr(`Antworte mit <b>Ja</b> (Kurzantwort): <i>${cap(r[1])} ${r[0]} ${r[3]} than ${r[2]}?</i>`,B(`Yes, ${sa(r)}.`,`Yes, ${sa(r)}.`),`Yes, ${sa(r)}.`,{lv:2})),
 ...Q.slice(2).map(r=>wr(`Antworte mit <b>Nein</b> (Kurzantwort): <i>${cap(r[1])} ${r[0]} ${r[3]} than ${r[2]}?</i>`,B(`No, ${na(r)}.`,`No, ${nl(r)}.`),`No, ${na(r)}.`,{lv:2})),
 wr('Antworte (✓): <i>Do you think English is more difficult than maths?</i>',B('Yes, I do.'),'Yes, I <b>do</b>.',{lv:2}),
 wr('Antworte (✗): <i>Do you think spiders are more dangerous than bees?</i>',B('No, I don’t.','No, I do not.'),'No, I <b>don’t</b>.',{lv:2}),
 wr('Antworte (✓): <i>Are you taller than your teacher?</i>',B('Yes, I am.'),'Yes, I <b>am</b>.',{lv:2}),
 wr('Antworte (✗): <i>Are you taller than your teacher?</i>',B('No, I’m not.','No, I am not.'),'No, I’m <b>not</b>.',{lv:2}),
 ord('Bilde die Frage.',['Do','you','think','dogs','are','better','than','cats','?'],'Do you think dogs are better than cats?',[],{lv:2}),
 ord('Bilde die Frage.',['Is','reading','more','fun','than','going','online','?'],'Is reading more fun than going online?',[],{lv:3}),
]},
{id:'spiel',kind:'Spiel',icon:'🎮',title:'Spiele: as – than – then & Umform-Memory',sub:'Blitz · Memory · Chat',lv:1,openHtml:true,
html:'<div class="wg" data-wg="race-ath" style="--c:#7c3aed"></div><div class="wg" data-wg="race-umf" style="--c:#7c3aed"></div><div class="wg" data-wg="mem-umf" style="--c:#7c3aed"></div><div class="wg" data-wg="chat-vgl" style="--c:#7c3aed"></div>',
ex:[seg('Schnell-Check',['as','than'],[['as old … David','as'],['older … David','than'],['not as tall … Ben','as']],'as … as · Komparativ + than.')]},
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv',sub:'as older as · colder as · so tall as · more cold',lv:2,
html:attn(`<ul><li><s>He is as older as me.</s> → ${F('He is as old as me.')}</li><li><s>He isn’t so tall as me.</s> → ${F('He isn’t as tall as me.')}</li><li><s>Iceland is colder as England.</s> → ${F('Iceland is colder than England.')}</li><li><s>Iceland is colder then England.</s> → ${F('Iceland is colder than England.')}</li><li><s>Iceland is more cold than England.</s> → ${F('Iceland is colder than England.')}</li></ul>`,'Die häufigsten Fehler'),
ex:[
 det('Finde den Fehler.','Carol is as [older|old] as David.','as + Grundform + as.',{lv:1,must:true}),
 det('Finde den Fehler.','My brother isn’t [so|as] old as Patrick.','nicht so … wie = not as … as.',{lv:1}),
 det('Finde den Fehler.','Iceland is colder [as|than] England.','nach -er: than.',{lv:1}),
 det('Finde den Fehler.','Iceland is colder [then|than] England.','than ≠ then.',{lv:1}),
 det('Finde den Fehler.','Action movies are [more interesting|interestinger] than comedies.','langes Adjektiv → more.',{lv:2}),
 det('Finde den Fehler.','Ty is as tall [than|as] Karam.','as … as.',{lv:2}),
 det('Finde den Fehler.','England isn’t as [colder|cold] as Iceland.','Grundform.',{lv:2}),
 det('Finde den Fehler.','Gold is more [expensive|expensiver] than silver.','more + Grundform.',{lv:2}),
 wr('Verbessere: <i>This chair is as expensive than that chair.</i>',B('This chair is as expensive as that chair.'),'as … as.',{lv:2}),
 wr('Verbessere: <i>Maths is more difficult as art.</i>',B('Maths is more difficult than art.'),'than.',{lv:2}),
]},
{id:'hoeren',kind:'Hören',icon:'🎧',title:'Hören: Wer ist größer, älter, schneller?',sub:'Vergleiche verstehen',lv:2,
html:hoer('Achte auf <b>as … as</b>, <b>not as … as</b> und <b>than</b>.'),
ex:[
 mc('Hör zu: Wer ist älter?',['Patrick','der Bruder','beide gleich','man weiß es nicht'],'«My brother isn’t as old as Patrick.»',{au:'My brother isn’t as old as Patrick.',lv:2}),
 mc('Hör zu: Was stimmt?',['Beide Stühle kosten gleich viel.','Der erste Stuhl ist teurer.','Der zweite Stuhl ist teurer.','Beide Stühle sind kaputt.'],'«This chair is as expensive as that chair.»',{au:'This chair is as expensive as that chair.',lv:1}),
 mc('Hör zu: Wo ist es kälter?',['in Island','in England','überall gleich','in Spanien'],'«Iceland is colder than England.»',{au:'Iceland is colder than England.',lv:1}),
 mc('Hör zu: Welches Wort hörst du?',['than','then','as','that'],'🔊 than – nach colder.',{au:'Maths is more difficult than art.',lv:2}),
 gapw('Hör zu und ergänze.','Carol is {0} old {1} David.',[['as'],['as']],'as … as.',{au:'Carol is as old as David.',lv:2}),
]},
];
window.TEST_EX=[
 gap('Wähle.','Carol is as old {0} David.',[['as','than','then']],'as … as',{ref:'gleich',tag:'as … as'}),
 wr('Schreibe mit as … as: <i>Ruby and Lily are both tall.</i>',B('Ruby is as tall as Lily.','Lily is as tall as Ruby.'),'as tall as',{ref:'gleich',tag:'as … as'}),
 mc('Welcher Satz ist richtig?',['My brother isn’t as old as Patrick.','My brother isn’t as older as Patrick.','My brother isn’t so old as Patrick.','My brother isn’t as old than Patrick.'],'not as … as',{ref:'nicht-so',tag:'not as … as'}),
 mc('Tom isn’t as tall as Ben. Wer ist größer?',['Ben','Tom','beide gleich','man weiß es nicht'],'Ben',{ref:'nicht-so',tag:'Bedeutung'}),
 gap('Wähle.','Iceland is colder {0} England.',[['than','as','then']],'than',{ref:'than',tag:'than'}),
 wr('Schreibe mit than: <i>Action movies are interesting. Comedies are less interesting.</i>',B('Action movies are more interesting than comedies.'),'more interesting than',{ref:'than',tag:'Komparativ + than'}),
 wr('Schreibe mit not as … as: <i>Iceland is colder than England.</i>',B('England isn’t as cold as Iceland.','England is not as cold as Iceland.'),'England isn’t as cold as Iceland.',{ref:'umformen',tag:'umformen'}),
 det('Finde den Fehler.','Iceland is colder [then|than] England.','than ≠ then',{ref:'fehler'}),
 wr('Stell die Frage: <i>Sind Spinnen gefährlicher als Bienen?</i>',B('Are spiders more dangerous than bees?'),'Are … more dangerous than …?',{ref:'meinung',tag:'Meinungsfrage'}),
];
window.TEST_EX.forEach(e=>{e.sec='Teil 6 · as … as & than';});
H.setRun({gleich:6,'nicht-so':7,than:8,umformen:6,meinung:6,spiel:1,fehler:5,hoeren:3},{test:[0,3]});
window.WGAMES=Object.assign(window.WGAMES||{},{
'race-ath':{type:'race',ic:'⚖️',t:'as – than – then',secs:60,sub:'Welches Wort fehlt?',q:'Wähle:',opts:['as','than','then'],items:[
 {p:'Ty is as tall … Karam.',a:'as'},{p:'Iceland is colder … England.',a:'than'},{p:'First we ate, … we played.',a:'then'},{p:'Maths isn’t as easy … art.',a:'as'},{p:'A lion is bigger … a mouse.',a:'than'},{p:'Josh is as fast … Ava.',a:'as'},
 {p:'Gold is more expensive … silver.',a:'than'},{p:'We went home and … we slept.',a:'then'},{p:'This chair is as cheap … that chair.',a:'as'},{p:'Summer is warmer … winter.',a:'than'},{p:'He isn’t as old … me.',a:'as'},{p:'Action movies are more exciting … comedies.',a:'than'}].map(x=>Object.assign(x,{why:x.a==='as'?'as … as':x.a==='than'?'nach der 1. Steigerung → than':'then = dann'}))},
'race-umf':{type:'race',ic:'🔄',t:'Gleiche Bedeutung?',secs:60,sub:'Welcher Satz sagt dasselbe?',q:'Welcher Satz hat dieselbe Bedeutung?',items:CF.slice(0,8).map(r=>({p:sC(r),a:sN(r),o:[`${cap(r[2])} ${r[3]} ${comp(r)} than ${r[0]}.`,`${cap(r[0])} ${r[1]==='is'?'isn’t':'aren’t'} as ${r[4]} as ${r[2]}.`]}))},
'mem-umf':{type:'memory',ic:'🃏',t:'Memory: than ↔ not as … as',n:5,sub:'Finde die Paare mit gleicher Bedeutung.',pairs:CF.slice(0,10).map(r=>[sC(r),sN(r)])},
'chat-vgl':{type:'chat',ic:'💬',t:'Chat: Wer ist besser?',partner:'Josh',sub:'Josh und du vergleicht Tiere und Fächer. Wähle immer die richtige Frage oder Antwort. Gezählt wird der <b>erste</b> Versuch.',steps:[
 {them:'Hi! Let’s compare some things.'},
 {task:'Frag Josh, ob Hunde besser sind als Katzen.',opts:['Are dogs better than cats?','Are dogs gooder than cats?','Do dogs better than cats?'],why:'good → <b>better</b> + than.'},
 {them:'I think so. A dog is more friendly than a cat.'},
 {task:'Sag: Mathe ist nicht so leicht wie Kunst.',opts:['Maths isn’t as easy as art.','Maths isn’t as easier as art.','Maths isn’t so easy than art.'],why:'not as + Grundform + as.'},
 {them:'Really? I think art is more difficult than maths!'},
 {task:'Sag: Du und Josh seid beide zwölf.',opts:['I’m as old as you.','I’m as older as you.','I’m as old than you.'],why:'as + Grundform + as.'},
 {them:'Yes! And you’re as tall as me, too.'}]}
});
H.setIntro({
_lesson:{t:'as … as und than',was:'<b>as … as</b> heißt „so … wie“ (gleich), <b>than</b> heißt „als“ (mehr).',warum:'In der Arbeit musst du die beiden unterscheiden und Sätze umschreiben.',
 schritte:['gleich: as + Grundform + as','weniger: not as + Grundform + as','mehr: 1. Steigerung + than','umformen: A und B tauschen'],
 bsp:[['This chair is as expensive as that chair.','Dieser Stuhl ist so teuer wie jener Stuhl.','Lily'],['My brother isn’t as old as Patrick.','Mein Bruder ist nicht so alt wie Patrick.',''],['Iceland is colder than England.','Island ist kälter als England.','']],
 merk:'as … as: Grundform · than: nur nach der 1. Steigerung · than ≠ then',
 fallen:[['as older as','as old as','Grundform!'],['colder as','colder than','than!']]},
gleich:{rule:'as + Grundform + as',t:'as … as',was:'Zwei Dinge sind gleich.',schritte:[[V.b('as','v'),'as'],[V.b('old','v'),'Grundform'],[V.b('as','v'),'as']],bsp:[['Carol is as old as David.','Carol ist so alt wie David.','']],merk:'kein -er zwischen as … as',fallen:[['as older as','as old as','Grundform.']]},
'nicht-so':{rule:'not as + Grundform + as',t:'not as … as',was:'Das erste ist weniger.',schritte:[[V.b('isn’t','v'),'not'],[V.b('as old as','v'),'as … as']],bsp:[['My brother isn’t as old as Patrick.','Mein Bruder ist nicht so alt wie Patrick.','']],merk:'nicht so … wie = not as … as',fallen:[['isn’t so old as','isn’t as old as','not as … as!']]},
than:{rule:'1. Steigerung + than · than ≠ then',t:'Komparativ + than',was:'Das erste ist mehr.',schritte:[[V.b('colder','v'),'1. Steigerung'],[V.b('than','v'),'than']],bsp:[['Iceland is colder than England.','Island ist kälter als England.','']],merk:'than = als',fallen:[['colder as','colder than','than!']]},
umformen:{rule:'A und B tauschen: than ↔ not as … as',t:'Umformen',was:'Gleiche Bedeutung.',schritte:['A und B tauschen','more ↔ not as … as'],merk:'A older than B = B not as old as A'},
meinung:{rule:'Are dogs better than cats? · Do you think …?',t:'Meinungsfragen',was:'Fragen mit Vergleichen.',schritte:['Is / Are + Vergleich','Do you think + Aussage'],merk:'Yes, they are. / Yes, I do.'},
spiel:{rule:'as-than-then · Gleiche Bedeutung · Memory · Chat',t:'Spiele',was:'Vier Spiele.',schritte:['Start','spielen','Rekord knacken 🏆'],merk:'as … as ≠ than'},
fehler:{rule:'as old as · colder than · not as … as',t:'Fehlerdetektiv',was:'Typische Fehler finden.',schritte:['lesen','Fehler antippen','prüfen'],merk:'than ≠ then'},
hoeren:{rule:'as … as · than hören',t:'Hören',was:'Vergleiche verstehen.',schritte:[[E('🔊'),'anhören'],[E('✅'),'antworten']],merk:'not as old as = jünger'}
});
window.CT2&&window.CT2.fix();
