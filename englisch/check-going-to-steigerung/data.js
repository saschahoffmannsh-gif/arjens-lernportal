/* Kurzer Check zum Heftaufschrieb 1.12.2026: going to future + Steigerung der Adjektive (G2 + G3) */
const {F,merk,attn,tip,card,spk}=H;
const {mc,gap,gapw,wr,seg,det}=X;
const B=BX;
LANG.end=['Verstanden! going to und die Steigerung sitzen.','Gut! Fast alles verstanden.','G2 und G3 noch einmal ansehen – ein paar typische Fehler sind dabei.','G2 und G3 noch einmal im Heft ansehen (going to und die Steigerung).'];
LANG.mini=['Verstanden! Das sitzt.','Gut! Fast alles verstanden.','G2 und G3 noch einmal ansehen.','G2 und G3 noch einmal im Heft ansehen.'];
H.TEST_N=0;
window.LESSON={slug:'check-going-to-steigerung',title:'Check: going to & Steigerung',kicker:'Heft 1.12. · G2 + G3',fr:'I am going to play · Am I going to …? · Yes, I am. · high – higher – the highest',icon:'✅',color:'#0f766e',testN:0,
 intro:'20 Aufgaben, etwa 10–15 Minuten. Klappe zuerst die <b>Merkkarte</b> auf (wie im Heft vom 1.12.), dann prüfe, ob going to und die Steigerung sitzen. Für den Haken brauchst du mindestens 70 % – das heißt: verstanden.'};

const MERK=`<details class="reveal merkkarte" open><summary><span>📒 Merkkarte aus dem Heft (1.12.)</span><span class="rv-hint">auf- und zuklappen</span></summary><div class="rv-a">
${card('going to-future · Aussage, Frage und Kurzantwort','🗓️',
`<p>So bildest du das <b>going to future</b>:</p>
${GV.plan('I','am','play','football later today.')}
<p>Bauplan: <b>Person</b> + <b>am / is / are</b> + <b>going to</b> + <b>Verb in der Grundform</b> (infinitive) + Rest.</p>
${GV.swap('I','am','play football later today','Am I going to play football later today?')}
<table class="t"><tr><th></th><th>Beispiel</th></tr>
<tr><td><b>Aussage</b></td><td>${F('I am going to play football later today.')}</td></tr>
<tr><td><b>Frage</b></td><td>${F('Am I going to play football later today?')}</td></tr>
<tr><td><b>Kurzantwort</b></td><td>${F('Yes, I am.')} · ${F('No, I’m not.')}<br><small>he / she / it: ${F('Yes, she is.')} / ${F('No, she isn’t.')} · they / we / you: ${F('Yes, they are.')} / ${F('No, they aren’t.')}</small></td></tr>
</table>`)}
${attn(`<ul><li>In der Kurzantwort <b>keine</b> Kurzform nach Yes: <s>Yes, I’m.</s> → ${F('Yes, I am.')} · <s>Yes, she’s.</s> → ${F('Yes, she is.')} · <s>Yes, they’re.</s> → ${F('Yes, they are.')}</li><li><s>I going to play.</s> → ${F('I am going to play.')} – <b>am / is / are</b> darf nicht fehlen.</li><li>Nach going to kommt die <b>Grundform</b>: going to <b>play</b> (nicht playing, nicht plays).</li></ul>`)}
${card('Comparison of adjectives · Steigerung (Heft, S. 43)','📏',
`<p>Reihenfolge: Adjektiv → <b>comparative</b> (1. Steigerung) → <b>superlative</b> (2. Steigerung, meist mit <b>the</b>).</p>
<table class="t"><tr><th>Adjektiv</th><th>comparative</th><th>superlative</th><th>Regel</th></tr>
<tr><td colspan="4"><i>1 Silbe → -er / the -est</i></td></tr>
<tr><td>high</td><td>high<b>er</b></td><td>the high<b>est</b></td><td rowspan="4">einsilbig: nur -er / the -est</td></tr>
<tr><td>cool</td><td>cool<b>er</b></td><td>the cool<b>est</b></td></tr>
<tr><td>tight</td><td>tight<b>er</b></td><td>the tight<b>est</b></td></tr>
<tr><td>tall</td><td>tall<b>er</b></td><td>the tall<b>est</b></td></tr>
<tr><td colspan="4"><i>mehrsilbig → more / the most</i></td></tr>
<tr><td>fantastic</td><td><b>more</b> fantastic</td><td>the <b>most</b> fantastic</td><td rowspan="5">zwei oder mehr Silben: more / the most + Grundform</td></tr>
<tr><td>beautiful</td><td><b>more</b> beautiful</td><td>the <b>most</b> beautiful</td></tr>
<tr><td>relaxing</td><td><b>more</b> relaxing</td><td>the <b>most</b> relaxing</td></tr>
<tr><td>expensive</td><td><b>more</b> expensive</td><td>the <b>most</b> expensive</td></tr>
<tr><td>interesting</td><td><b>more</b> interesting</td><td>the <b>most</b> interesting</td></tr>
<tr><td colspan="4"><i>unregelmäßig – auswendig lernen</i></td></tr>
<tr><td>bad</td><td>worse</td><td>the worst</td><td rowspan="2">eigene Formen</td></tr>
<tr><td>good</td><td>better</td><td>the best</td></tr>
</table>`)}
${attn(`<ul><li><s>more cool</s> → ${F('cooler')} · <s>more tight</s> → ${F('tighter')} – kurze Adjektive nicht mit more.</li><li><s>beautifuller</s> · <s>interestinger</s> → ${F('more beautiful')} · ${F('more interesting')}.</li><li><s>the most good</s> · <s>gooder</s> → ${F('the best')} · ${F('better')}.</li><li><s>the most bad</s> · <s>badder</s> → ${F('the worst')} · ${F('worse')}.</li></ul>`)}
<p class="legend">Hausaufgabe im Heft: <b>G2 + G3</b> – read and understand. Dieser Check fragt genau das ab.</p>
</div></details>`;

window.CHAPTERS=[
{id:'check',kind:'Check',icon:'✅',title:'going to & Steigerung',sub:'20 Aufgaben · ca. 10–15 Min. · Heft 1.12.',lv:2,keepOrder:true,openHtml:true,
 html:MERK,
 ex:[
  gap('Ergänze am, is oder are.','I {0} going to play football later today.',[['am','is','are']],'I → <b>am</b> + going to + Grundform: I <b>am</b> going to play …',{lv:1,must:true}),
  gapw('Bilde beide Steigerungen.','high → {0} → {1}',[['higher'],['the highest']],'einsilbig: high – high<b>er</b> – <b>the</b> high<b>est</b>.',{lv:1,must:true}),
  gap('Ergänze am, is oder are.','She {0} going to visit her aunt later today.',[['is','am','are']],'she → <b>is</b> going to visit …',{lv:1,must:true}),
  gapw('Bilde beide Steigerungen.','cool → {0} → {1}',[['cooler'],['the coolest']],'einsilbig: cool – cool<b>er</b> – <b>the</b> cool<b>est</b>. Nicht <s>more cool</s>!',{lv:1,must:true}),
  gapw('Ergänze am / is / are und das Verb in der Grundform.','They {0} going to {1} (watch) a film tonight.',[['are'],['watch']],'they → <b>are</b>. Nach going to kommt die <b>Grundform</b>: watch (nicht watching, nicht watches).',{lv:2,must:true}),
  seg('-er / -est oder more / the most?',['-er / -est','more / the most'],
   [['cool','-er / -est'],['tight','-er / -est'],['tall','-er / -est'],['high','-er / -est'],['fantastic','more / the most'],['beautiful','more / the most'],['relaxing','more / the most'],['expensive','more / the most'],['interesting','more / the most']],
   'Eine Silbe → <b>-er / the -est</b> (cool, tight, tall, high). Mehrere Silben → <b>more / the most</b> (fantastic, beautiful, relaxing, expensive, interesting).',{lv:2,must:true}),
  wr('Bilde die Frage zu: <i>I am going to play football later today.</i>',B('Am I going to play football later today?'),'am springt nach vorne: <b>Am I</b> going to play football later today?',{lv:2,must:true}),
  gapw('Bilde beide Steigerungen.','tight → {0} → {1}',[['tighter'],['the tightest']],'einsilbig: tight – tight<b>er</b> – <b>the</b> tight<b>est</b>.',{lv:1,must:true}),
  mc('Are you going to play football later today? – ✓',['Yes, I am.','Yes, I’m.','Yes, I do.','Yes, I going.'],'Kurzantwort mit be in der <b>Langform</b>: <b>Yes, I am.</b> – nie „Yes, I’m.“',{lv:2,must:true}),
  gapw('Bilde beide Steigerungen.','beautiful → {0} → {1}',[['more beautiful'],['the most beautiful']],'mehrsilbig: beautiful – <b>more</b> beautiful – <b>the most</b> beautiful.',{lv:2,must:true}),
  wr('Bilde die Frage: <i>he / stay at home later</i>',B('Is he going to stay at home later?','Is he going to stay at home later'),'he → <b>Is he</b> going to + Grundform: Is he going to stay …?',{lv:2,must:true}),
  gapw('Ergänze (unregelmäßig).','good → {0} → {1}',[['better'],['the best']],'unregelmäßig: good – <b>better</b> – <b>the best</b>. Nicht <s>gooder</s> und nicht <s>the most good</s>.',{lv:2,must:true}),
  mc('Is she going to come? – ✗',['No, she isn’t.','No, she isn’t going.','No, she doesn’t.','No, she not.'],'Kurzantwort: <b>No, she isn’t.</b> (oder: No, she is not.)',{lv:2,must:true}),
  gapw('Setze die Steigerung ein.','This book is {0} (interesting) than that one.',[['more interesting']],'interesting ist mehrsilbig → <b>more interesting</b> than. Nicht <s>interestinger</s>.',{lv:2,must:true}),
  mc('Are they going to stay? – ✓',['Yes, they are.','Yes, they’re.','Yes, they do.','Yes, they going.'],'they → <b>Yes, they are.</b> – nach Yes keine Kurzform (nicht „Yes, they’re.“).',{lv:2,must:true}),
  gapw('Ergänze (unregelmäßig).','bad → {0} → {1}',[['worse'],['the worst']],'unregelmäßig: bad – <b>worse</b> – <b>the worst</b>. Nicht <s>badder</s> und nicht <s>the most bad</s>.',{lv:2,must:true}),
  det('Finde den Fehler.','I [going|am going] to play football later today.','Bauplan: Person + <b>am / is / are</b> + going to + Grundform. Hier fehlt <b>am</b>: I <b>am</b> going to play …',{lv:2,must:true}),
  det('Finde den Fehler.','This film is [more cool|cooler] than that one.','cool ist einsilbig → cool<b>er</b>, nicht <s>more cool</s>.',{lv:2,must:true}),
  gapw('Ergänze den Superlativ.','My brother is {0} (tall) boy in our class.',[['the tallest']],'einsilbig + Superlativ: <b>the tallest</b>.',{lv:2,must:true}),
  det('Finde den Fehler.','This is [the most good|the best] pizza in town.','good ist unregelmäßig: good – better – <b>the best</b>. Nicht <s>the most good</s>.',{lv:2,must:true}),
 ]}
];
H.setRun({check:20});
window.TEST_EX=[];
window.INTRO={
 check:{rule:'am / is / are + going to + Grundform · kurz: -er / the -est · lang: more / the most · good – better – the best · bad – worse – the worst',t:'going to & Steigerung',was:'Ein kurzer Check zum Heftaufschrieb vom 1.12.',merk:'G2 + G3: erst merken, dann abfragen'}
};
H.setIntro(window.INTRO);
