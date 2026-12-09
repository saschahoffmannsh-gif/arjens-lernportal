/* Lektion: Mix – Zeiten erkennen, Fragen, Kurzantworten und Verneinung in allen vier Zeiten (Klassenarbeit-Vorbereitung, Dez 2026) */
const {F,merk,attn,tip,hoer,card,spk,reveal}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det,mul}=X;
const {tf,tap}=GX;const B=BX;const {s3,ing,ed,TQ,tapw,pickN,pron,is3,cap}=WS;
const E=e=>`<span class="big-ic">${e}</span>`;
window.LESSON={slug:'ws-mix',title:'Alle Zeiten im Mix: Fragen, Antworten & Verneinung',kicker:'Klassenarbeit-Vorbereitung · Mix',fr:'plays · is playing · played · is going to play · Do / Is / Did / Are …?',icon:'🧩',color:'#be185d',testN:8,
 intro:'Hier kommt alles zusammen: Du erkennst an <b>Signalwörtern</b>, welche Zeit gebraucht wird (<i>every day · right now · yesterday · tomorrow</i>), und bildest in allen vier Zeiten <b>Aussagen</b>, <b>Fragen</b>, <b>Kurzantworten</b> und <b>Verneinungen</b>: <b>simple present</b>, <b>present progressive</b>, <b>simple past</b> und <b>going to</b>.'};
const PL=s=>/^(you|we|they|the girls|my parents)$/i.test(s);
const be=s=>s==='I'?'am':PL(s)?'are':'is';
const bn=s=>PL(s)?'aren’t':'isn’t';
const qp=s=>pron(s);
/* [Subjekt, Grundform, Objekt] */
const R=[['Ty','play','football'],['Lily','watch','a film'],['Karam','eat','pizza'],['my parents','visit','London'],['Ruby','read','a book'],['the girls','ride','their bikes'],['Josh','write','an email'],['we','see','a film'],['Ava','make','a cake'],['Ryan','drink','milk'],['my mum','cook','dinner'],['they','take','photos']];
const SIG={pres:'every day',prog:'right now',past:'yesterday',gt:'tomorrow'};
const ZN={pres:'simple present',prog:'present progressive',past:'simple past',gt:'going to future'};
const ZK=['pres','prog','past','gt'];
const form=(r,z)=>{const [s,v,o]=r;return z==='pres'?(is3(s)?s3(v):v):z==='prog'?`${be(s)} ${ing(v)}`:z==='past'?ed(v):`${be(s)} going to ${v}`;};
const st=(r,z)=>`${cap(r[0])} ${form(r,z)} ${r[2]} ${SIG[z]}.`;
const stAlt=(r,z)=>z==='pres'?[`Every day ${r[0]} ${form(r,z)} ${r[2]}.`,`${cap(r[0])} ${form(r,z)} ${r[2]} every day.`]:z==='prog'?[`${cap(r[0])} ${form(r,z)} ${r[2]} right now.`,`${cap(r[0])} ${form(r,z)} ${r[2]} now.`,`${cap(r[0])} ${form(r,z)} ${r[2]} at the moment.`]:z==='past'?[`Yesterday ${r[0]} ${form(r,z)} ${r[2]}.`,`${cap(r[0])} ${form(r,z)} ${r[2]} yesterday.`]:[`Tomorrow ${r[0]} ${form(r,z)} ${r[2]}.`,`${cap(r[0])} ${form(r,z)} ${r[2]} tomorrow.`];
const stB=(r,z)=>B(...stAlt(r,z));
const qu=(r,z)=>{const [s,v,o]=r;return z==='pres'?`${is3(s)?'Does':'Do'} ${s} ${v} ${o} ${SIG[z]}?`:z==='prog'?`${cap(be(s))} ${s} ${ing(v)} ${o} ${SIG[z]}?`:z==='past'?`Did ${s} ${v} ${o} ${SIG[z]}?`:`${cap(be(s))} ${s} going to ${v} ${o} ${SIG[z]}?`;};
const aux=(r,z)=>z==='pres'?(is3(r[0])?'does':'do'):z==='past'?'did':be(r[0]);
const ayes=(r,z)=>`Yes, ${qp(r[0])} ${aux(r,z)}.`;
const ano=(r,z)=>{const a=aux(r,z);const n={does:'doesn’t',do:'don’t',did:'didn’t',is:'isn’t',are:'aren’t'}[a];return B(`No, ${qp(r[0])} ${n}.`,`No, ${qp(r[0])} ${a} not.`);};
const ngS=(r,z)=>{const [s,v,o]=r;return z==='pres'?`${cap(s)} ${is3(s)?'doesn’t':'don’t'} ${v} ${o} ${SIG[z]}.`:z==='prog'?`${cap(s)} ${bn(s)} ${ing(v)} ${o} ${SIG[z]}.`:z==='past'?`${cap(s)} didn’t ${v} ${o} ${SIG[z]}.`:`${cap(s)} ${bn(s)} going to ${v} ${o} ${SIG[z]}.`;};
const ngL=(r,z)=>{const [s,v,o]=r;return z==='pres'?`${cap(s)} ${is3(s)?'does':'do'} not ${v} ${o} ${SIG[z]}.`:z==='prog'?`${cap(s)} ${be(s)} not ${ing(v)} ${o} ${SIG[z]}.`:z==='past'?`${cap(s)} did not ${v} ${o} ${SIG[z]}.`:`${cap(s)} ${be(s)} not going to ${v} ${o} ${SIG[z]}.`;};
const SGW=[['every day','pres'],['always','pres'],['usually','pres'],['on Saturdays','pres'],['often','pres'],['right now','prog'],['at the moment','prog'],['Look!','prog'],['Listen!','prog'],['now','prog'],['yesterday','past'],['last week','past'],['two days ago','past'],['in 2019','past'],['last night','past'],['tomorrow','gt'],['next week','gt'],['tonight','gt'],['after class','gt'],['soon','gt']];
const TW=Object.assign(Object.fromEntries(ZK.map(k=>[k,ZN[k]])),{gt:'going to'});
window.CHAPTERS=[
{id:'ueberblick',kind:'Überblick',icon:'🧩',title:'Die vier Zeiten auf einen Blick',sub:'plays · is playing · played · is going to play',lv:1,
html:card('Vier Zeiten – vier Muster','🧩',TQ([['simple present','Gewohnheit','plays · doesn’t play · Does he play?','every day, always, usually, on Saturdays'],['present progressive','gerade jetzt','is playing · isn’t playing · Is he playing?','now, right now, at the moment, Look!'],['simple past','vorbei','played · didn’t play · Did he play?','yesterday, last week, … ago, in 2019'],['going to','Plan / Zukunft','is going to play · isn’t going to play · Is he going to play?','tomorrow, tonight, next week, soon']],['Zeit','Wann?','Muster','Signalwörter']))
 +card('Hilfsverben bei Fragen & Verneinung','🔧',TQ([['simple present','do / does','don’t / doesn’t','Yes, I do. / No, he doesn’t.'],['present progressive','am / is / are','isn’t / aren’t / I’m not','Yes, she is. / No, they aren’t.'],['simple past','did','didn’t','Yes, I did. / No, I didn’t.'],['going to','am / is / are','isn’t / aren’t / I’m not','Yes, I am. / No, he isn’t.']],['Zeit','Frage mit','Verneinung','Kurzantwort']))
 +tip('Nach <b>do / does / did / didn’t / doesn’t / don’t</b> steht immer die <b>Grundform</b>. Nach <b>to</b> (going to) auch.','💡'),
ex:[
 mt('Was gehört zusammen?',[['simple present','plays'],['present progressive','is playing'],['simple past','played'],['going to','is going to play']],'Die vier Muster.',{lv:1,must:true}),
 mt('Welches Hilfsverb gehört zur Frage?',[['simple present','Do / Does'],['present progressive','Am / Is / Are'],['simple past','Did'],['going to','Am / Is / Are']].slice(0,3).concat([['Frage mit be','Is she …?']]),'Hilfsverben.',{lv:2}),
 mc('Welcher Satz steht im present progressive?',['Ty is playing football right now.','Ty plays football every day.','Ty played football yesterday.','Ty is going to play football tomorrow.'],'is + -ing = gerade jetzt.',{lv:1}),
 mc('Welcher Satz steht im simple past?',['Ty played football yesterday.','Ty plays football every day.','Ty is playing football now.','Ty is going to play football.'],'played + yesterday.',{lv:1}),
 mc('Welcher Satz steht im going to future?',['Ty is going to play football tomorrow.','Ty plays football every day.','Ty is playing football now.','Ty played football yesterday.'],'is going to + Grundform.',{lv:1}),
 seg('Welche Zeit?',['simple present','present progressive','simple past','going to'],[['She plays tennis.','simple present'],['She is playing tennis.','present progressive'],['She played tennis.','simple past'],['She is going to play tennis.','going to']],'Die vier Muster erkennen.',{lv:1}),
 seg('Welche Zeit?',['simple present','present progressive','simple past','going to'],[['We watched a film.','simple past'],['We are watching a film.','present progressive'],['We watch a film.','simple present'],['We are going to watch a film.','going to']],'Die vier Muster erkennen.',{lv:1}),
 seg('Welche Zeit?',['simple present','present progressive','simple past','going to'],[['Does he play?','simple present'],['Is he playing?','present progressive'],['Did he play?','simple past'],['Is he going to play?','going to']],'Frage: do / be / did / be + going to.',{lv:2}),
 seg('Welche Zeit?',['simple present','present progressive','simple past','going to'],[['He doesn’t play.','simple present'],['He isn’t playing.','present progressive'],['He didn’t play.','simple past'],['He isn’t going to play.','going to']],'Verneinung: doesn’t / isn’t / didn’t / isn’t going to.',{lv:2}),
]},
{id:'signal',kind:'Regel',icon:'🔔',title:'Signalwörter: Welche Zeit steckt dahinter?',sub:'every day · right now · yesterday · tomorrow',lv:1,
html:card('Das Signalwort verrät die Zeit','🔔',TQ([['every day, always, usually, often, on Saturdays','simple present'],['now, right now, at the moment, Look!, Listen!','present progressive'],['yesterday, last night / week / year, two days ago, in 2019','simple past'],['tomorrow, tonight, next week, after class, soon','going to future']],['Signalwörter','Zeit']))
 +attn(`<ul><li><s>Yesterday I go to school.</s> → ${F('Yesterday I went to school.')}</li><li><s>Right now I play football.</s> → ${F('Right now I’m playing football.')}</li><li><s>Tomorrow I play football.</s> → ${F('Tomorrow I’m going to play football.')}</li></ul>`),
ex:[
 seg('Welche Zeit gehört zum Signalwort?',['simple present','present progressive','simple past','going to'],SGW.filter((x,i)=>i%2===0).map(x=>[x[0],TW[x[1]]]),'Signalwort → Zeit.',{lv:1,must:true}),
 seg('Welche Zeit gehört zum Signalwort?',['simple present','present progressive','simple past','going to'],SGW.filter((x,i)=>i%2===1).map(x=>[x[0],TW[x[1]]]),'Signalwort → Zeit.',{lv:2}),
 mul('Welche Signalwörter gehören zum <b>simple past</b>?',[['yesterday',1],['two days ago',1],['right now',0],['last night',1],['tomorrow',0],['usually',0]],'yesterday, … ago, last night.',{lv:2}),
 mul('Welche Signalwörter gehören zum <b>present progressive</b>?',[['at the moment',1],['now',1],['yesterday',0],['Look!',1],['always',0],['next week',0]],'at the moment, now, Look!',{lv:2}),
 mul('Welche Signalwörter gehören zu <b>going to</b>?',[['tomorrow',1],['next week',1],['tonight',1],['last week',0],['every day',0],['right now',0]],'tomorrow, next week, tonight.',{lv:2}),
 ...pickN(R,12,3).map((r,i)=>{const z=ZK[i%4];const forms=ZK.map(k=>form(r,k));const ord=[form(r,z),...forms.filter(f=>f!==form(r,z))];return gap('Wähle die richtige Form.',`${cap(r[0])} {0} ${r[2]} ${SIG[z]}.`,[ord],`<b>${SIG[z]}</b> → ${ZN[z]}.`,{lv:i<4?1:2,must:i===0});}),
]},
{id:'formen',kind:'Training',icon:'🔁',title:'Sätze in eine andere Zeit setzen',sub:'Ty plays football every day. → Ty played football yesterday.',lv:2,
html:card('Zeit wechseln: Signalwort + Verbform','🔁','<p>Beim Wechseln der Zeit änderst du <b>zwei Dinge</b>: das <b>Signalwort</b> und die <b>Verbform</b>. Das Muster kennst du jetzt:</p>'+TQ([['simple present','Ty plays football every day.'],['present progressive','Ty is playing football right now.'],['simple past','Ty played football yesterday.'],['going to','Ty is going to play football tomorrow.']],['Zeit','Beispielsatz'])),
ex:[
 ...pickN(R,4,5).map((r,i)=>wr(`Setze in das <b>simple past</b> (every day → yesterday): <i>${st(r,'pres')}</i>`,stB(r,'past'),`<b>${st(r,'past')}</b>`,{lv:2,must:i===0})),
 ...pickN(R,3,7).map(r=>wr(`Setze in das <b>present progressive</b> (every day → right now): <i>${st(r,'pres')}</i>`,stB(r,'prog'),`<b>${st(r,'prog')}</b>`,{lv:2})),
 ...pickN(R,3,9).map(r=>wr(`Setze in das <b>going to future</b> (yesterday → tomorrow): <i>${st(r,'past')}</i>`,stB(r,'gt'),`<b>${st(r,'gt')}</b>`,{lv:3})),
 ...pickN(R,3,11).map(r=>wr(`Setze in das <b>simple present</b> (right now → every day): <i>${st(r,'prog')}</i>`,stB(r,'pres'),`<b>${st(r,'pres')}</b>`,{lv:2})),
 ...pickN(R,2,13).map(r=>wr(`Setze in das <b>simple past</b> (tomorrow → yesterday): <i>${st(r,'gt')}</i>`,stB(r,'past'),`<b>${st(r,'past')}</b>`,{lv:3})),
 gapw('Setze das Verb in die richtige Zeit.','Look! Karam {0} (run) to the bus stop. Yesterday he {1} (miss) the bus, but today he {2} (be) early.',[['is running'],['missed'],['is']],'Look! → is running · yesterday → missed · today he is early.',{lv:3}),
 gapw('Setze das Verb in die richtige Zeit.','Every Saturday Ty {0} (play) football. Last Saturday he {1} (win) a match, and next Saturday he {2} (play) again.',[['plays'],['won'],['is going to play']],'every Saturday → plays · last Saturday → won · next Saturday → is going to play.',{lv:3}),
]},
{id:'fragen',kind:'Regel ★★',icon:'❓',title:'Fragen und Kurzantworten in allen Zeiten',sub:'Do you …? · Are you …ing? · Did you …? · Are you going to …?',lv:2,
html:card('Frage = Hilfsverb vorne','❓',TQ([['simple present','<b>Do / Does</b> he play football every day?','Yes, he <b>does</b>. / No, he <b>doesn’t</b>.'],['present progressive','<b>Is</b> he playing football now?','Yes, he <b>is</b>. / No, he <b>isn’t</b>.'],['simple past','<b>Did</b> he play football yesterday?','Yes, he <b>did</b>. / No, he <b>didn’t</b>.'],['going to','<b>Is</b> he going to play football tomorrow?','Yes, he <b>is</b>. / No, he <b>isn’t</b>.']],['Zeit','Frage','Kurzantwort']))
 +tip('Die Kurzantwort wiederholt das <b>Hilfsverb der Frage</b> (do / does / is / are / did) – nie das Vollverb!','💡'),
ex:[
 ...pickN(R,2,2).flatMap((r,i)=>ZK.map((z,j)=>wr(`Mach eine Frage daraus (${ZN[z]}): <i>${st(r,z)}</i>`,B(qu(r,z)),`<b>${qu(r,z)}</b>`,{lv:z==='pres'||z==='prog'?2:3,must:i===0&&j===0}))),
 ...pickN(R,4,4).map((r,i)=>{const z=ZK[i%4];return wr(`Antworte mit <b>Ja</b> (Kurzantwort): <i>${qu(r,z)}</i>`,B(ayes(r,z)),`<b>${ayes(r,z)}</b>`,{lv:2});}),
 ...pickN(R,4,6).map((r,i)=>{const z=ZK[(i+1)%4];return wr(`Antworte mit <b>Nein</b> (Kurzantwort): <i>${qu(r,z)}</i>`,ano(r,z),`<b>${ano(r,z)[0]}</b>`,{lv:2});}),
 ...ZK.map(z=>gap('Wähle die richtige Frage.',`{0} Karam ${z==='pres'?'play':z==='prog'?'playing':z==='past'?'play':'going to play'} football ${SIG[z]}?`,[z==='pres'?['Does','Is','Did']:z==='prog'?['Is','Does','Did']:z==='past'?['Did','Does','Is']:['Is','Does','Did']],`${SIG[z]} → ${ZN[z]}.`,{lv:2})),
 mc('Welche Frage passt zur Antwort <i>Yes, I did.</i>?',['Did you see the film?','Do you see the film?','Are you seeing the film?','Are you going to see the film?'],'Kurzantwort mit did → Frage mit Did.',{lv:2}),
 mc('Welche Frage passt zur Antwort <i>No, she isn’t.</i>?',['Is she going to come?','Does she come?','Did she come?','Do you come?'],'isn’t → Frage mit Is (progressive oder going to).',{lv:3}),
 mc('Welche Frage passt zur Antwort <i>Yes, they do.</i>?',['Do they play every day?','Are they playing now?','Did they play yesterday?','Are they going to play?'],'do → simple present.',{lv:2}),
 ord('Bilde die Frage.',['What','do','you','do','on','weekends','?'],'What do you do on weekends?',[],{lv:2}),
 ord('Bilde die Frage.',['What','are','you','doing','right','now','?'],'What are you doing right now?',[],{lv:2}),
 ord('Bilde die Frage.',['What','did','you','do','yesterday','?'],'What did you do yesterday?',[],{lv:2}),
 ord('Bilde die Frage.',['What','are','you','going','to','do','tomorrow','?'],'What are you going to do tomorrow?',[],{lv:2}),
]},
{id:'verneinung',kind:'Regel',icon:'🚫',title:'Verneinung in allen Zeiten',sub:'doesn’t play · isn’t playing · didn’t play · isn’t going to play',lv:2,
html:card('Verneinung = Hilfsverb + not','🚫',TQ([['simple present','Ty <b>doesn’t play</b> football every day.','don’t / doesn’t + Grundform'],['present progressive','Ty <b>isn’t playing</b> football now.','isn’t / aren’t / I’m not + -ing'],['simple past','Ty <b>didn’t play</b> football yesterday.','didn’t + Grundform'],['going to','Ty <b>isn’t going to play</b> football tomorrow.','isn’t / aren’t + going to + Grundform']],['Zeit','Beispiel','Muster'])),
ex:[
 ...pickN(R,2,3).flatMap((r,i)=>ZK.map((z,j)=>wr(`Verneine (${ZN[z]}): <i>${st(r,z)}</i>`,B(ngS(r,z),ngL(r,z)),`<b>${ngS(r,z)}</b>`,{lv:z==='pres'||z==='past'?2:3,must:i===0&&j===0}))),
 ...ZK.map(z=>gap('Wähle die richtige Verneinung.',`Karam {0} ${z==='pres'?'play':z==='prog'?'playing':z==='past'?'play':'going to play'} football ${SIG[z]}.`,[z==='pres'?['doesn’t','isn’t','didn’t']:z==='prog'?['isn’t','doesn’t','didn’t']:z==='past'?['didn’t','doesn’t','isn’t']:['isn’t','doesn’t','didn’t']],`${SIG[z]} → ${ZN[z]}.`,{lv:2})),
 seg('Welche Verneinung passt?',['don’t / doesn’t','isn’t / aren’t','didn’t'],[['She … play tennis. (every day)','don’t / doesn’t'],['She … playing tennis. (right now)','isn’t / aren’t'],['She … play tennis. (yesterday)','didn’t'],['They … going to play. (tomorrow)','isn’t / aren’t'],['They … play tennis. (on Saturdays)','don’t / doesn’t'],['They … playing. (at the moment)','isn’t / aren’t']],'Signalwort → Zeit → Hilfsverb.',{lv:2}),
 wr('Übersetze: <b>Ich spiele nicht jeden Tag Fußball.</b>',B('I don’t play football every day.','I do not play football every day.'),'don’t + Grundform.',{lv:2}),
 wr('Übersetze: <b>Ich spiele gerade nicht Fußball.</b>',B('I’m not playing football right now.','I am not playing football right now.','I’m not playing football now.','I am not playing football now.','I’m not playing football at the moment.','I am not playing football at the moment.'),'I’m not + -ing.',{lv:3}),
 wr('Übersetze: <b>Ich habe gestern nicht Fußball gespielt.</b>',B('I didn’t play football yesterday.','I did not play football yesterday.','Yesterday I didn’t play football.','Yesterday I did not play football.'),'didn’t + Grundform.',{lv:3}),
 wr('Übersetze: <b>Ich werde morgen nicht Fußball spielen.</b>',B('I’m not going to play football tomorrow.','I am not going to play football tomorrow.','Tomorrow I’m not going to play football.','Tomorrow I am not going to play football.'),'I’m not going to + Grundform.',{lv:3}),
]},
{id:'text',kind:'Training ★★',icon:'📖',title:'Kleine Texte: Zeiten aus dem Zusammenhang',sub:'Every Saturday Ty plays … Last Saturday it rained … Right now …',lv:3,
html:card('Im Text wechseln die Zeiten','📖','<p>In einem Text stehen oft <b>mehrere Zeiten</b> nebeneinander. Such bei <b>jeder Lücke</b> das <b>Signalwort</b>: every Saturday → plays · last Saturday → rained · right now → is watching · next Saturday → is going to play.</p>'),
ex:[
 gapw('Setze die Verben in die richtige Zeit.','Every Saturday Ty {0} (play) football with his friends. Last Saturday it {1} (rain), so they {2} (stay) at home. Look! Right now Ty {3} (watch) TV. Next Saturday the sun is going to shine, so the boys {4} (play) outside.',[['plays'],['rained'],['stayed'],['is watching'],['are going to play']],'plays · rained · stayed · is watching · are going to play.',{lv:3,must:true}),
 gapw('Setze die Verben in die richtige Zeit.','Yesterday Lily {0} (go) to the cinema. She {1} (not / like) the film. Now she {2} (talk) to Ruby about it. Ruby {3} (not / watch) it, because she usually {4} (watch) comedies. Tomorrow they {5} (see) another film.',[['went'],['didn’t like','did not like'],['is talking'],['isn’t watching','is not watching','’s not watching'],['watches'],['are going to see']],'went · didn’t like · is talking · isn’t watching · watches · are going to see.',{lv:3}),
 gapw('Setze die Verben in die richtige Zeit.','My parents usually {0} (drive) to work, but today they {1} (take) the bus. Yesterday they {2} (have) a flat tyre. Next week they {3} (buy) a new car.',[['drive'],['are taking'],['had'],['are going to buy']],'usually → drive · today (jetzt) → are taking · yesterday → had · next week → are going to buy.',{lv:3}),
 gapw('Setze die Verben in die richtige Zeit.','A: What {0} you {1} (do) on weekends? B: I usually {2} (play) football. A: And what {3} you {4} (do) yesterday? B: I {5} (go) to the cinema.',[['do'],['do'],['play'],['did'],['do'],['went']],'do you do · play · did you do · went.',{lv:3}),
 mc('Welche Zeit passt? <i>Last year my uncle … to Spain.</i>',['went','goes','is going','is going to go'],'last year → simple past.',{lv:2}),
 mc('Welche Zeit passt? <i>Look! The cat … on the bench.</i>',['is sleeping','sleeps','slept','is going to sleep'],'Look! → present progressive.',{lv:2}),
 mc('Welche Zeit passt? <i>We … to London next summer.</i>',['are going to fly','flew','fly every day','are flying yesterday'],'next summer → going to.',{lv:2}),
 mc('Welche Zeit passt? <i>My brother … the guitar every evening.</i>',['plays','is playing','played','is going to play'],'every evening → simple present.',{lv:2}),
]},
{id:'spiel',kind:'Spiel',icon:'🎮',title:'Spiele: Zeiten-Sortieren, Hilfsverb-Blitz & Memory',sub:'Welche Zeit? Welches Hilfsverb?',lv:1,openHtml:true,
html:'<div class="wg" data-wg="race-zeit" style="--c:#be185d"></div><div class="wg" data-wg="race-aux" style="--c:#be185d"></div><div class="wg" data-wg="mem-sig" style="--c:#be185d"></div><div class="wg" data-wg="chat-mix" style="--c:#be185d"></div>',
ex:[seg('Schnell-Check',['do / does','is / are','did'],[['Frage im simple present','do / does'],['Frage im present progressive','is / are'],['Frage im simple past','did']],'Hilfsverben.')]},
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv',sub:'falsche Zeit · falsches Hilfsverb · Vollverb in der Kurzantwort',lv:3,
html:attn(`<ul><li><s>Yesterday I go to school.</s> → ${F('Yesterday I went to school.')}</li><li><s>Do you going to see a film?</s> → ${F('Are you going to see a film?')}</li><li><s>She doesn’t playing.</s> → ${F('She isn’t playing.')}</li><li><s>Did you went?</s> → ${F('Did you go?')}</li><li><s>Yes, she plays.</s> → ${F('Yes, she does.')}</li></ul>`,'Die häufigsten Fehler'),
ex:[
 det('Finde den Fehler.','Yesterday I [go|went] to the cinema.','yesterday → simple past.',{lv:1,must:true}),
 det('Finde den Fehler.','Look! The cat [sleeps|is sleeping] on the bench.','Look! → progressive.',{lv:1}),
 det('Finde den Fehler.','[Do you|Are you] going to see a movie?','going to → Are you.',{lv:2}),
 det('Finde den Fehler.','She [doesn’t|isn’t] playing tennis now.','progressive → isn’t.',{lv:2}),
 det('Finde den Fehler.','Did you [went|go] home?','Did + Grundform.',{lv:2}),
 det('Finde den Fehler.','Does Ty play football? – Yes, he [plays|does].','Kurzantwort mit does.',{lv:2}),
 det('Finde den Fehler.','Tomorrow I [play|am going to play] football.','tomorrow → going to.',{lv:2}),
 det('Finde den Fehler.','Karam [didn’t went|didn’t go] to school.','didn’t + Grundform.',{lv:2}),
 det('Finde den Fehler.','This quiz [didn’t|wasn’t] difficult.','be → wasn’t.',{lv:3}),
 wr('Verbessere: <i>Right now I play football.</i>',B('Right now I’m playing football.','Right now I am playing football.'),'right now → progressive.',{lv:3}),
]},
{id:'hoeren',kind:'Hören',icon:'🎧',title:'Hören: Welche Zeit ist das?',sub:'Zeiten und Kurzantworten verstehen',lv:2,
html:hoer('Achte auf die <b>Signalwörter</b> und auf das <b>Hilfsverb</b>.'),
ex:[
 mc('Hör zu: Welche Zeit ist das?',['simple past','simple present','present progressive','going to'],'🔊 «We went to Spain last summer.» → last summer + went.',{au:'We went to Spain last summer.',say:false,lv:1}),
 mc('Hör zu: Welche Zeit ist das?',['present progressive','simple past','simple present','going to'],'🔊 «Look! The cat is sleeping.» → is + -ing.',{au:'Look! The cat is sleeping.',say:false,lv:1}),
 mc('Hör zu: Welche Kurzantwort passt?',['Yes, I am.','Yes, I do.','Yes, I did.','Yes, I was.'],'🔊 «Are you going to see a movie?» → <b>Yes, I am.</b>',{au:'Are you going to see a movie next week?',say:false,lv:2}),
 mc('Hör zu: Welche Kurzantwort passt?',['No, she doesn’t.','No, she isn’t.','No, she didn’t.','No, she wasn’t.'],'🔊 «Does Lily play tennis?» → <b>No, she doesn’t.</b>',{au:'Does Lily play tennis every Saturday?',say:false,lv:2}),
 gapw('Hör zu und ergänze.','Yesterday Ty {0} football, but today he {1} TV.',[['played'],['is watching']],'played · is watching.',{au:'Yesterday Ty played football, but today he is watching TV.',lv:3}),
]},
];
window.TEST_EX=[
 seg('Welche Zeit?',['simple present','present progressive','simple past','going to'],[['She played tennis yesterday.','simple past'],['She is playing tennis now.','present progressive'],['She is going to play tennis tomorrow.','going to']],'Signalwörter',{ref:'signal',tag:'Zeit erkennen'}),
 gap('Wähle die richtige Form.','Ty {0} football every Saturday.',[['plays','is playing','played']],'every Saturday → plays',{ref:'signal',tag:'Zeit erkennen'}),
 gapw('Setze das Verb in die richtige Zeit.','Look! Karam {0} (run) to the bus stop. Yesterday he {1} (miss) the bus.',[['is running'],['missed']],'is running · missed',{ref:'formen',tag:'Zeit wechseln'}),
 wr('Setze in das simple past: <i>Ty plays football every day.</i>',B('Ty played football yesterday.','Yesterday Ty played football.'),'played … yesterday',{ref:'formen',tag:'Zeit wechseln'}),
 wr('Mach eine Frage (simple past): <i>Lily watched a film yesterday.</i>',B('Did Lily watch a film yesterday?'),'Did + watch',{ref:'fragen',tag:'Frage'}),
 wr('Antworte (✗): <i>Is Ty going to play tomorrow?</i>',B('No, he isn’t.','No, he is not.'),'No, he isn’t.',{ref:'fragen',tag:'Kurzantwort'}),
 wr('Verneine (present progressive): <i>The girls are playing now.</i>',B('The girls aren’t playing now.','The girls are not playing now.','The girls aren’t playing right now.','The girls are not playing right now.','The girls aren’t playing at the moment.','The girls are not playing at the moment.'),'aren’t playing',{ref:'verneinung',tag:'Verneinung'}),
 gap('Wähle.','Karam {0} go to school yesterday.',[['didn’t','doesn’t','isn’t']],'yesterday → didn’t',{ref:'verneinung',tag:'Verneinung'}),
 det('Finde den Fehler.','[Do you|Are you] going to see a film?','going to → Are you',{ref:'fehler'}),
];
window.TEST_EX.forEach(e=>{e.sec='Teil 8 · Zeiten im Mix';});
H.setRun({ueberblick:5,signal:7,formen:7,fragen:8,verneinung:7,text:4,spiel:1,fehler:5,hoeren:3},{test:[0,3]});
window.WGAMES=Object.assign(window.WGAMES||{},{
'race-zeit':{type:'race',ic:'🧩',t:'Zeiten-Sortieren',secs:60,sub:'Welche Zeit ist das?',q:'Welche Zeit?',opts:['present','progressive','past','going to'],items:[...R.slice(0,7).flatMap(r=>[{p:st(r,'pres'),a:'present'},{p:st(r,'prog'),a:'progressive'},{p:st(r,'past'),a:'past'},{p:st(r,'gt'),a:'going to'}])].map(x=>Object.assign(x,{why:'Signalwort und Verbform verraten die Zeit.'}))},
'race-aux':{type:'race',ic:'🔧',t:'Hilfsverb-Blitz',secs:60,sub:'Welches Hilfsverb gehört in die Frage?',q:'Wähle:',opts:['do / does','am / is / are','did'],items:[...R.slice(0,6).flatMap(r=>[{p:`… ${r[0]} ${r[1]} ${r[2]} every day?`,a:'do / does'},{p:`… ${r[0]} ${ing(r[1])} ${r[2]} right now?`,a:'am / is / are'},{p:`… ${r[0]} ${r[1]} ${r[2]} yesterday?`,a:'did'},{p:`… ${r[0]} going to ${r[1]} ${r[2]} tomorrow?`,a:'am / is / are'}])].map(x=>Object.assign(x,{why:'Signalwort → Zeit → Hilfsverb.'}))},
'mem-sig':{type:'memory',ic:'🃏',t:'Memory: Signalwort ↔ Zeit',n:6,sub:'Finde die Paare: Signalwort ↔ Zeit.',pairs:[['every day','present'],['right now','progressive'],['yesterday','past'],['tomorrow','going to'],['usually','present'],['at the moment','progressive'],['two days ago','past'],['next week','going to'],['always','present'],['Look!','progressive'],['last night','past'],['tonight','going to']]},
'chat-mix':{type:'chat',ic:'💬',t:'Chat: Ein ganzer Tag',partner:'Ruby',sub:'Ruby fragt dich über deinen Tag. Wähle immer die richtige Frage oder Antwort. Gezählt wird der <b>erste</b> Versuch.',steps:[
 {them:'Hi! What are you doing right now?',opts:['I’m doing my homework.','I do my homework.','I did my homework.'],why:'right now → <b>I’m doing</b>.'},
 {task:'Frag Ruby, was sie gestern gemacht hat.',opts:['What did you do yesterday?','What do you do yesterday?','What did you did yesterday?'],why:'yesterday → <b>did</b> + Grundform.'},
 {them:'I went to the cinema. And you? What are you going to do tomorrow?',opts:['I’m going to visit my gran.','I going to visit my gran.','I visit my gran tomorrow going.'],why:'tomorrow → <b>am going to</b>.'},
 {task:'Frag Ruby, ob sie jeden Tag Hausaufgaben macht.',opts:['Do you do your homework every day?','Are you doing your homework every day?','Did you do your homework every day?'],why:'every day → <b>Do you</b>.'},
 {them:'No, I don’t. I usually do it on Sundays.'}]}
});
H.setIntro({
_lesson:{t:'Zeiten im Mix',was:'Alle vier Zeiten zusammen – mit <b>Aussage, Frage, Kurzantwort und Verneinung</b>.',warum:'In der Arbeit mischen sich die Zeiten. Das Signalwort sagt dir, welche du brauchst.',
 schritte:['Signalwort suchen','Zeit bestimmen','Hilfsverb wählen: do / does · am / is / are · did','Muster anwenden'],
 bsp:[['Ty plays football every day.','Ty spielt jeden Tag Fußball.','Ty'],['Ty is playing football now.','Ty spielt gerade Fußball.',''],['Did Ty play football yesterday? – No, he didn’t.','Hat Ty gestern Fußball gespielt? – Nein.','']],
 merk:'every day / now / yesterday / tomorrow',
 fallen:[['Yesterday I go.','Yesterday I went.','yesterday → past.'],['Do you going to …?','Are you going to …?','going to → be.']]},
ueberblick:{rule:'plays · is playing · played · is going to play',t:'Überblick',was:'Die vier Zeiten.',schritte:[[V.b('plays','v'),'present'],[V.b('is playing','v'),'progressive'],[V.b('played','v'),'past'],[V.b('is going to play','v'),'going to']],bsp:[['Ty plays football every day.','Ty spielt jeden Tag Fußball.','Ty']],merk:'Signalwort → Zeit',fallen:[['Yesterday I go.','Yesterday I went.','past.']]},
signal:{rule:'every day · right now · yesterday · tomorrow',t:'Signalwörter',was:'Das Signalwort verrät die Zeit.',schritte:[[E('🔔'),'Signalwort suchen'],[E('🧩'),'Zeit zuordnen']],merk:'every day · now · yesterday · tomorrow'},
formen:{rule:'Signalwort + Verbform wechseln',t:'Zeit wechseln',was:'Zwei Dinge ändern.',schritte:['Signalwort','Verbform'],merk:'Muster der vier Zeiten'},
fragen:{rule:'Do / Does · Am / Is / Are · Did · Are … going to',t:'Fragen',was:'Fragen in allen Zeiten.',schritte:[[V.b('Do','v'),'present'],[V.b('Is','v'),'progressive'],[V.b('Did','v'),'past'],[V.b('Is … going to','v'),'going to']],merk:'Kurzantwort wiederholt das Hilfsverb'},
verneinung:{rule:'doesn’t · isn’t · didn’t · isn’t going to',t:'Verneinung',was:'Verneinung in allen Zeiten.',schritte:[[V.b('doesn’t','v'),'present'],[V.b('isn’t','v'),'progressive'],[V.b('didn’t','v'),'past'],[V.b('isn’t going to','v'),'going to']],merk:'Hilfsverb + not'},
text:{rule:'bei jeder Lücke das Signalwort suchen',t:'Texte',was:'Zeiten im Text.',schritte:['Lücke','Signalwort','Zeit'],merk:'jede Lücke einzeln'},
spiel:{rule:'Zeiten-Sortieren · Hilfsverb-Blitz · Memory · Chat',t:'Spiele',was:'Vier Spiele.',schritte:['Start','spielen','Rekord knacken 🏆'],merk:'Signalwort → Zeit'},
fehler:{rule:'falsche Zeit · falsches Hilfsverb',t:'Fehlerdetektiv',was:'Typische Fehler finden.',schritte:['lesen','Fehler antippen','prüfen'],merk:'Hilfsverb statt Vollverb in der Kurzantwort'},
hoeren:{rule:'Signalwörter und Hilfsverben hören',t:'Hören',was:'Zeiten erkennen.',schritte:[[E('🔊'),'anhören'],[E('✅'),'antworten']],merk:'Welche Zeit?'}
});
window.CT2&&window.CT2.fix();
