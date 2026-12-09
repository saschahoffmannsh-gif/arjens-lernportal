/* Lektion: simple past – Verneinung und Fragen: didn’t + Grundform, wasn’t / weren’t, Did you …? / Were you …?, kurze Antworten (Klassenarbeit-Vorbereitung, Dez 2026) */
const {F,merk,attn,tip,hoer,card,spk,reveal}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det,mul}=X;
const {tf,tap}=GX;const B=BX;const {s3,ing,ed,TQ,tapw,pickN,pron,is3,cap,PAST}=WS;
const E=e=>`<span class="big-ic">${e}</span>`;
window.LESSON={slug:'ws-past-fragen',title:'simple past: Verneinung, Fragen & Kurzantworten',kicker:'Klassenarbeit-Vorbereitung · Vergangenheit',fr:'didn’t go · wasn’t · weren’t · Did you …? · Were you …? · Yes, I did.',icon:'❓',color:'#9333ea',testN:8,
 intro:'Hier lernst du, wie du im <b>simple past</b> <b>verneinst</b> und <b>fragst</b>: <b>didn’t + Grundform</b> (<i>Patrick didn’t go to work.</i>), <b>wasn’t / weren’t</b> bei <i>be</i> (<i>This quiz wasn’t difficult.</i>), <b>Did you …?</b> und <b>Were you …?</b> mit Kurzantworten, Fragewörter und Zeitangaben wie <i>yesterday</i> und <i>last night</i>.'};
const PL=s=>/^(you|we|they|.* and .*|the (shops|girls|boys)|my parents)$/i.test(s);
const bw=s=>PL(s)?'were':'was';
const qp=s=>s==='you'?'I':pron(s);
/* [Subjekt, Grundform, Rest] */
const PS=[['Ty','go','to the cinema yesterday'],['Lily','buy','a new bag last week'],['my dad','drive','to work this morning'],['the girls','win','the game on Saturday'],['Karam','forget','his keys yesterday'],['Ruby','take','photos at the party'],['my parents','visit','London last year'],['Josh','break','his phone last night'],['Mr Eaton','tell','us a story yesterday'],['they','watch','a film on Friday'],['Ava','eat','pizza for lunch'],['Ryan','play','football after school'],['we','see','a fox in the garden'],['you','do','your homework last night'],['my mum','make','a cake for my birthday'],['Lily','meet','her friends in the park'],['Ty','study','for the test on Sunday'],['the bus','leave','at eight o’clock']];
const sta=r=>`${cap(r[0])} ${ed(r[1])} ${r[2]}.`;
const neg=r=>`${cap(r[0])} didn’t ${r[1]} ${r[2]}.`;
const negL=r=>`${cap(r[0])} did not ${r[1]} ${r[2]}.`;
const que=r=>`Did ${r[0]} ${r[1]} ${r[2]}?`;
const yes=r=>`Yes, ${qp(r[0])} did.`;
const no=r=>`No, ${qp(r[0])} didn’t.`;
const noL=r=>`No, ${qp(r[0])} did not.`;
/* be: [Subjekt, Rest] */
const BS=[['Ty','late for school yesterday'],['the shops','open on Sunday'],['you','at home last night'],['the film','boring'],['Ruby and Lily','at the party'],['the weather','cold last week'],['we','busy last weekend'],['my dad','tired after work'],['the test','easy'],['they','in London last summer']];
const bsta=r=>`${cap(r[0])} ${bw(r[0])} ${r[1]}.`;
const bneg=r=>`${cap(r[0])} ${bw(r[0])}n’t ${r[1]}.`;
const bnegL=r=>`${cap(r[0])} ${bw(r[0])} not ${r[1]}.`;
const abw=s=>s==="you"?"was":bw(s);
const bque=r=>`${cap(bw(r[0]))} ${r[0]} ${r[1]}?`;
const byes=r=>`Yes, ${qp(r[0])} ${abw(r[0])}.`;
const bno=r=>`No, ${qp(r[0])} ${abw(r[0])}n’t.`;
const bnoL=r=>`No, ${qp(r[0])} ${abw(r[0])} not.`;
/* Faktenbank: [Satz mit {0}, richtig, Erklärung] */
const FB=[['Patrick {0} go to work because he was sick.','didn’t','go ist ein Vollverb → <b>didn’t go</b>.'],['Alaska and Hawaii {0} US states until 1959.','weren’t','be (mehrere) → <b>weren’t</b>.'],['Neil Armstrong {0} walk on Mars in 1969.','didn’t','Vollverb walk → <b>didn’t walk</b>.'],['Pluto {0} discovered until 1930.','wasn’t','be + Partizip (discovered) → <b>wasn’t</b>.'],['Our hamster {0} run away.','didn’t','Vollverb run → <b>didn’t run</b>.'],['This quiz {0} difficult.','wasn’t','be + Adjektiv → <b>wasn’t</b>.'],['The dinosaurs {0} use phones.','didn’t','Vollverb use → <b>didn’t use</b>.'],['Mozart {0} born in London.','wasn’t','born → be → <b>wasn’t</b>.'],['We {0} at home last night. We were at the cinema.','weren’t','we → <b>weren’t</b>.'],['My parents {0} watch TV yesterday.','didn’t','Vollverb watch → <b>didn’t watch</b>.'],['The shops {0} open on Sunday.','weren’t','mehrere → <b>weren’t</b>.'],['Ruby {0} do her homework.','didn’t','Vollverb do → <b>didn’t do</b>.'],['The film {0} very good.','wasn’t','be + Adjektiv → <b>wasn’t</b>.'],['You {0} late for school today.','weren’t','you → <b>weren’t</b>.'],['They {0} play football in the rain.','didn’t','Vollverb play → <b>didn’t play</b>.'],['The Titanic {0} arrive in New York.','didn’t','Vollverb arrive → <b>didn’t arrive</b>.'],['I {0} hungry after the big lunch.','wasn’t','I + be → <b>wasn’t</b>.'],['Lily {0} sleep well last night.','didn’t','Vollverb sleep → <b>didn’t sleep</b>.']];
const OPT=['didn’t','wasn’t','weren’t'];
const fbo=r=>[r[1],...OPT.filter(o=>o!==r[1])];
window.CHAPTERS=[
{id:'verneinung',kind:'Regel',icon:'🚫',title:'Verneinung: didn’t + Grundform',sub:'Patrick didn’t go to work. · Our hamster didn’t run away.',lv:1,
html:card('didn’t + Grundform – für alle Personen','🚫','<p>Im simple past verneinst du ein Vollverb mit <b>didn’t</b> (did not) <b>+ Grundform</b>. Das <b>did</b> zeigt schon die Vergangenheit – das Verb selbst bleibt in der <b>Grundform</b>:</p>'+TQ([['Ty went to the cinema.','Ty <b>didn’t go</b> to the cinema.'],['I bought a bag.','I <b>didn’t buy</b> a bag.'],['They watched TV.','They <b>didn’t watch</b> TV.']],['Aussage','Verneinung']))
 +attn(`<ul><li><s>He didn’t went.</s> → ${F('He didn’t go.')}</li><li><s>We didn’t played.</s> → ${F('We didn’t play.')}</li><li><s>She not went home.</s> → ${F('She didn’t go home.')}</li></ul>`),
ex:[
 mc('Welcher Satz ist richtig?',['Patrick didn’t go to work.','Patrick didn’t went to work.','Patrick not go to work.','Patrick doesn’t go to work.'],'didn’t + <b>Grundform</b> go.',{lv:1,fr:true,must:true}),
 mc('Welcher Satz ist richtig?',['Our hamster didn’t run away.','Our hamster didn’t ran away.','Our hamster wasn’t run away.','Our hamster doesn’t run away.'],'didn’t + <b>run</b>.',{lv:1,fr:true}),
 ...pickN(PS,10,4).map((r,i)=>wr(`Verneine den Satz: <i>${sta(r)}</i>`,B(neg(r),negL(r)),`didn’t + Grundform <b>${r[1]}</b>: ${neg(r)}`,{lv:i<4?1:2,must:i===0})),
 ...pickN(PS,6,6).map(r=>gap('Wähle die richtige Form.',`${cap(r[0])} didn’t {0} ${r[2]}.`,[[r[1],ed(r[1]),ed(r[1])===r[1]?r[1]+'ed':s3(r[1])]],`nach didn’t: Grundform <b>${r[1]}</b>.`,{lv:2})),
 gapw('Verneine das Verb in Klammern.','Karam {0} (not / eat) lunch, and Lily {1} (not / drink) any juice.',[['didn’t eat','did not eat'],['didn’t drink','did not drink']],'didn’t eat · didn’t drink.',{lv:2}),
 wr('Übersetze: <b>Ich habe gestern nicht gelernt.</b>',B('I didn’t study yesterday.','I did not study yesterday.'),'didn’t + study.',{lv:2}),
 wr('Übersetze: <b>Wir haben den Bus nicht genommen.</b>',B('We didn’t take the bus.','We did not take the bus.'),'didn’t + take.',{lv:2}),
 wr('Übersetze: <b>Sie hat mich nicht angerufen.</b>',B('She didn’t call me.','She did not call me.','She didn’t phone me.','She did not phone me.'),'didn’t + call.',{lv:3}),
]},
{id:'be-verneinung',kind:'Regel ★★',icon:'⚖️',title:'wasn’t / weren’t oder didn’t?',sub:'Pluto wasn’t discovered until 1930. · Alaska and Hawaii weren’t US states.',lv:2,
html:card('be hat eine eigene Verneinung','⚖️',TQ([['I / he / she / it','<b>wasn’t</b>','This quiz <b>wasn’t</b> difficult.'],['you / we / they','<b>weren’t</b>','Alaska and Hawaii <b>weren’t</b> US states.'],['alle anderen Verben','<b>didn’t</b> + Grundform','Neil Armstrong <b>didn’t walk</b> on Mars.']],['Person','Verneinung','Beispiel']))
 +tip('Faustregel: Steht im Satz <b>sein</b> (war, waren – auch in „wurde entdeckt“, „wurde geboren“) → <b>wasn’t / weren’t</b>. Steht ein <b>Tun-Wort</b> (go, walk, run …) → <b>didn’t + Grundform</b>.','💡')
 +attn(`<ul><li><s>This quiz didn’t difficult.</s> → ${F('This quiz wasn’t difficult.')}</li><li><s>Pluto didn’t discovered.</s> → ${F('Pluto wasn’t discovered until 1930.')}</li><li><s>We didn’t was at home.</s> → ${F('We weren’t at home.')}</li></ul>`),
ex:[
 ...pickN(FB,12,3).map((r,i)=>gap('Wähle: didn’t, wasn’t oder weren’t?',r[0],[fbo(r)],r[2],{lv:i<4?1:2,must:i===0})),
 ...FB.slice(12).map(r=>gap('Wähle: didn’t, wasn’t oder weren’t?',r[0],[fbo(r)],r[2],{lv:2})),
 seg('didn’t, wasn’t oder weren’t?',OPT,[['The test … easy.','wasn’t'],['They … go to school.','didn’t'],['You … late.','weren’t'],['Ty … at home.','wasn’t'],['We … play football.','didn’t'],['The girls … at the party.','weren’t']],'be (sein) → wasn’t / weren’t · Vollverb → didn’t.',{lv:2}),
 ...pickN(BS,6,8).map((r,i)=>wr(`Verneine den Satz: <i>${bsta(r)}</i>`,B(bneg(r),bnegL(r)),`${bw(r[0])} → <b>${bw(r[0])}n’t</b>: ${bneg(r)}`,{lv:2})),
 wr('Übersetze: <b>Das Quiz war nicht schwer.</b>',B('The quiz wasn’t difficult.','The quiz wasn’t hard.','The quiz was not difficult.','The quiz was not hard.'),'wasn’t difficult.',{lv:2}),
 wr('Übersetze: <b>Wir waren gestern nicht zu Hause.</b>',B('We weren’t at home yesterday.','We were not at home yesterday.','Yesterday we weren’t at home.','Yesterday we were not at home.'),'we → weren’t.',{lv:2}),
 wr('Übersetze: <b>Mozart wurde nicht in London geboren.</b>',B('Mozart wasn’t born in London.','Mozart was not born in London.'),'born = be → wasn’t.',{lv:3}),
]},
{id:'fragen',kind:'Regel ★★',icon:'❓',title:'Fragen: Did you …? Were you …?',sub:'Did you do homework yesterday? – Yes, I did. · Were you busy? – No, I wasn’t.',lv:2,
html:card('Did + Subjekt + Grundform','❓','<p>Ja/Nein-Fragen im simple past beginnen mit <b>Did</b> (für alle Personen!). Danach kommt das Subjekt und die <b>Grundform</b>:</p>'+TQ([['Did','you','do','your homework yesterday?','Yes, I <b>did</b>. / No, I <b>didn’t</b>.'],['Did','Ty','go','to the cinema?','Yes, he <b>did</b>. / No, he <b>didn’t</b>.']],['Hilfsverb','Subjekt','Grundform','Rest','Kurzantwort']))
 +card('Bei be: Was / Were an den Anfang','🔄',TQ([['Were','you','late?','Yes, I <b>was</b>. / No, I <b>wasn’t</b>.'],['Was','the film','good?','Yes, it <b>was</b>. / No, it <b>wasn’t</b>.'],['Were','they','at home?','Yes, they <b>were</b>. / No, they <b>weren’t</b>.']],['Was / Were','Subjekt','Rest','Kurzantwort']))
 +attn(`<ul><li><s>Did you went?</s> → ${F('Did you go?')}</li><li><s>Did you were late?</s> → ${F('Were you late?')}</li><li><s>Yes, I went.</s> → ${F('Yes, I did.')}</li></ul>`),
ex:[
 mc('Welche Frage ist richtig?',['Did you do your homework yesterday?','Did you did your homework yesterday?','Do you did your homework yesterday?','You did do your homework yesterday?'],'Did + you + Grundform <b>do</b>.',{lv:1,fr:true,must:true}),
 mc('Welche Frage ist richtig?',['Were you busy yesterday?','Did you be busy yesterday?','Was you busy yesterday?','Did you were busy yesterday?'],'be → <b>Were</b> you …? (ohne did)',{lv:1,fr:true}),
 ...pickN(PS,8,5).map((r,i)=>wr(`Mach eine Frage daraus: <i>${sta(r)}</i>`,B(que(r)),`<b>Did</b> ${r[0]} <b>${r[1]}</b> …? (Grundform)`,{lv:i<4?2:3,must:i===0})),
 ...pickN(BS.filter(r=>r[0]!=='I'),5,7).map(r=>wr(`Mach eine Frage daraus: <i>${bsta(r)}</i>`,B(bque(r)),`<b>${cap(bw(r[0]))}</b> ${r[0]} …?`,{lv:2})),
 ...pickN(PS,5,9).map(r=>wr(`Antworte mit <b>Ja</b> (Kurzantwort): <i>${que(r)}</i>`,B(yes(r)),`<b>${yes(r)}</b>`,{lv:2})),
 ...pickN(PS,5,11).map(r=>wr(`Antworte mit <b>Nein</b> (Kurzantwort): <i>${que(r)}</i>`,B(no(r),noL(r)),`<b>${no(r)}</b>`,{lv:2})),
 ...pickN(BS,4,13).map(r=>wr(`Antworte mit <b>Nein</b> (Kurzantwort): <i>${bque(r)}</i>`,B(bno(r),bnoL(r)),`<b>${bno(r)}</b>`,{lv:2})),
 ...pickN(BS,3,15).map(r=>wr(`Antworte mit <b>Ja</b> (Kurzantwort): <i>${bque(r)}</i>`,B(byes(r)),`<b>${byes(r)}</b>`,{lv:2})),
 seg('Did, Was oder Were?',['Did','Was','Were'],[['… you see the film?','Did'],['… you tired?','Were'],['… Ty go home?','Did'],['… the film good?','Was'],['… they at school?','Were'],['… she phone you?','Did']],'Vollverb → Did · be (sein) → Was / Were.',{lv:2}),
 seg('Welche Kurzantwort passt?',[],[['Did Lily like the film? ✓','Yes, she did.','','',['Yes, she did.','Yes, she was.','Yes, she liked.']],['Were you late? ✗','No, I wasn’t.','','',['No, I wasn’t.','No, I didn’t.','No, I weren’t.']],['Did they win? ✗','No, they didn’t.','','',['No, they didn’t.','No, they weren’t.','No, they don’t.']],['Was the test difficult? ✓','Yes, it was.','','',['Yes, it was.','Yes, it did.','Yes, it were.']]],'Kurzantwort wiederholt das Hilfsverb: did / was / were.',{lv:2}),
]},
{id:'fragewoerter',kind:'Regel',icon:'🔎',title:'Fragewörter im simple past',sub:'What did you do yesterday? · What time did you go to bed?',lv:2,
html:card('Fragewort + did + Subjekt + Grundform','🔎','<p>Mit Fragewort kommt das <b>Fragewort ganz vorne</b>, dann <b>did</b>, das Subjekt und die <b>Grundform</b>:</p>'+TQ([['What did','you','do','yesterday?'],['What time did','you','go','to bed last night?'],['Where did','Lily','eat','lunch?'],['How much money did','you','spend','yesterday?'],['Who did','you','meet','at the party?']],['Fragewort + did','Subjekt','Grundform','Rest']))
 +tip('Bei <b>be</b> gibt es kein did: <i>Where <b>were</b> you last night? – Why <b>was</b> he late?</i>','💡'),
ex:[
 ord('Bilde die Frage.',['What','did','you','do','yesterday','?'],'What did you do yesterday?',[],{lv:2,must:true}),
 ord('Bilde die Frage.',['What','time','did','you','go','to','bed','last','night','?'],'What time did you go to bed last night?',[],{lv:2}),
 ord('Bilde die Frage.',['How','much','money','did','you','spend','yesterday','?'],'How much money did you spend yesterday?',[],{lv:3}),
 ord('Bilde die Frage.',['Where','did','Lily','eat','lunch','?'],'Where did Lily eat lunch?',[],{lv:2}),
 ord('Bilde die Frage.',['Why','did','Ty','leave','early','?'],'Why did Ty leave early?',[],{lv:2}),
 ord('Bilde die Frage.',['Who','did','you','meet','at','the','party','?'],'Who did you meet at the party?',[],{lv:2}),
 ord('Bilde die Frage.',['Were','you','late','?'],'Were you late?',[],{lv:1}),
 ord('Bilde die Frage.',['Did','you','do','homework','yesterday','?'],'Did you do homework yesterday?',[],{lv:1}),
 ord('Bilde die Frage.',['Were','you','busy','?'],'Were you busy?',[],{lv:1}),
 gap('Wähle das Hilfsverb.','What time {0} you go to bed last night?',[['did','were','do']],'Vollverb go → <b>did</b>.',{lv:1}),
 gap('Wähle das Hilfsverb.','Where {0} you last night?',[['were','did','was']],'be → <b>were</b> (you).',{lv:2}),
 gap('Wähle das Hilfsverb.','Why {0} Ty late for school?',[['was','did','were']],'be → <b>was</b> (Ty).',{lv:2}),
 gap('Wähle das Hilfsverb.','How much money {0} you spend yesterday?',[['did','were','do']],'Vollverb spend → <b>did</b>.',{lv:2}),
 gap('Wähle das Fragewort.','{0} did you do yesterday? – I played football.',[['What','Where','Who']],'Antwort ist eine Tätigkeit → What.',{lv:1}),
 gap('Wähle das Fragewort.','{0} did you go last weekend? – To London.',[['Where','When','What']],'Antwort = Ort → Where.',{lv:1}),
 gap('Wähle das Fragewort.','{0} did you get home? – At six o’clock.',[['What time','Where','Why']],'Uhrzeit → What time.',{lv:2}),
 wr('Stell die Frage: <i>Du willst wissen, was Ty gestern gemacht hat.</i>',B('What did Ty do yesterday?','What did he do yesterday?'),'What + <b>did</b> + Ty + <b>do</b>?',{lv:2}),
 wr('Stell die Frage: <i>Du fragst, wann Lily gestern ins Bett gegangen ist.</i>',B('What time did Lily go to bed yesterday?','When did Lily go to bed yesterday?','What time did she go to bed yesterday?','When did she go to bed yesterday?','What time did Lily go to bed last night?','When did Lily go to bed last night?'),'What time + did + Lily + <b>go</b> …?',{lv:3}),
 wr('Stell die Frage: <i>Du fragst, wo Karam gestern gegessen hat.</i>',B('Where did Karam eat yesterday?','Where did he eat yesterday?'),'Where + did + Karam + <b>eat</b>?',{lv:2}),
 wr('Stell die Frage: <i>Du fragst, wie viel Geld Ruby ausgegeben hat.</i>',B('How much money did Ruby spend?','How much money did she spend?','How much money did Ruby spend yesterday?','How much money did she spend yesterday?'),'How much money + did + Ruby + <b>spend</b>?',{lv:3}),
]},
{id:'zeitangaben',kind:'Regel',icon:'🕰️',title:'Zeitangaben: yesterday, last night, ago',sub:'yesterday · last night · two days ago · in 2020 · this morning',lv:1,
html:card('Zeitangaben im simple past','🕰️',TQ([['yesterday','gestern'],['yesterday morning / afternoon / evening','gestern Morgen / Nachmittag / Abend'],['last night / week / month / year / weekend','letzte Nacht / Woche / …'],['two days ago · an hour ago','vor zwei Tagen · vor einer Stunde'],['this morning (wenn es schon vorbei ist)','heute Morgen'],['in 2020 · on Monday · at six o’clock','2020 · am Montag · um sechs']],['Englisch','Deutsch']))
 +tip('Zeitangaben stehen am <b>Ende</b> oder am <b>Anfang</b> des Satzes: <i>Ty went home <b>yesterday</b>.</i> – <i><b>Yesterday</b> Ty went home.</i>','💡'),
ex:[
 mul('Welche Zeitangaben passen zum <b>simple past</b>?',[['yesterday',1],['last night',1],['two days ago',1],['every day',0],['tomorrow',0],['in 2020',1]],'yesterday, last …, … ago, in 2020 → Vergangenheit.',{lv:1,must:true}),
 mt('Was gehört zusammen?',[['yesterday','gestern'],['last night','letzte Nacht'],['two days ago','vor zwei Tagen'],['last weekend','letztes Wochenende'],['this morning','heute Morgen']],'Zeitangaben.',{lv:1}),
 gap('Wähle die passende Zeitangabe.','I went to bed at ten {0}.',[['last night','tomorrow','every day']],'went → Vergangenheit.',{lv:1}),
 gap('Wähle die passende Zeitangabe.','We visited my gran {0}.',[['two days ago','next week','tomorrow']],'visited → Vergangenheit.',{lv:1}),
 gap('Wähle die passende Zeitangabe.','Ty didn’t come to school {0} because he was ill.',[['yesterday','tomorrow','next week']],'didn’t come → Vergangenheit.',{lv:2}),
 gapw('Ergänze: <i>vor drei Tagen</i>','We saw a film three days {0}.',[['ago']],'… ago = vor …',{lv:1}),
 gapw('Ergänze: <i>letzte Woche</i>','Lily bought a new phone {0} week.',[['last']],'last week = letzte Woche.',{lv:1}),
 wr('Übersetze: <b>Wo warst du gestern Abend?</b>',B('Where were you last night?','Where were you yesterday evening?','Where were you yesterday?'),'be → Where <b>were</b> you …?',{lv:2}),
 wr('Übersetze: <b>Hast du gestern Hausaufgaben gemacht?</b>',B('Did you do homework yesterday?','Did you do your homework yesterday?'),'Did + you + do.',{lv:2}),
 wr('Übersetze: <b>Wie viel Geld hast du gestern ausgegeben?</b>',B('How much money did you spend yesterday?'),'How much money + did + you + spend.',{lv:3}),
 wr('Übersetze: <b>Warst du gestern beschäftigt?</b>',B('Were you busy yesterday?'),'Were you …?',{lv:2}),
]},
{id:'spiel',kind:'Spiel',icon:'🎮',title:'Spiele: didn’t-Blitz, Fragen-Rennen & Interview',sub:'didn’t · wasn’t · weren’t · Did · Was · Were',lv:1,openHtml:true,
html:'<div class="wg" data-wg="race-neg" style="--c:#9333ea"></div><div class="wg" data-wg="race-dwv" style="--c:#9333ea"></div><div class="wg" data-wg="race-qq" style="--c:#9333ea"></div><div class="wg" data-wg="chat-yes" style="--c:#9333ea"></div>',
ex:[seg('Schnell-Check',['Did','Were'],[['… you see it?','Did'],['… you late?','Were'],['… they win?','Did']],'Vollverb → Did · be → Was / Were.')]},
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv',sub:'didn’t went · Did you were …? · This quiz didn’t difficult',lv:2,
html:attn(`<ul><li><s>He didn’t went.</s> → ${F('He didn’t go.')}</li><li><s>This quiz didn’t difficult.</s> → ${F('This quiz wasn’t difficult.')}</li><li><s>Did you went home?</s> → ${F('Did you go home?')}</li><li><s>Did you were late?</s> → ${F('Were you late?')}</li><li><s>Yes, I went.</s> → ${F('Yes, I did.')}</li></ul>`,'Die häufigsten Fehler'),
ex:[
 det('Finde den Fehler.','Patrick [didn’t went|didn’t go] to work.','didn’t + Grundform.',{lv:1,must:true}),
 det('Finde den Fehler.','This quiz [didn’t|wasn’t] difficult.','be → wasn’t.',{lv:1}),
 det('Finde den Fehler.','Did you [went|go] to school yesterday?','Did + Grundform.',{lv:1}),
 det('Finde den Fehler.','[Did you be|Were you] busy?','be → Were you …?',{lv:2}),
 det('Finde den Fehler.','Did Ty go to London? – Yes, he [went|did].','Kurzantwort mit did.',{lv:2}),
 det('Finde den Fehler.','Alaska and Hawaii [wasn’t|weren’t] US states in 1950.','mehrere → weren’t.',{lv:2}),
 det('Finde den Fehler.','What time [you did|did you] go to bed?','Fragewort + did + you.',{lv:2}),
 det('Finde den Fehler.','Our hamster didn’t [ran|run] away.','didn’t + Grundform.',{lv:2}),
 wr('Verbessere: <i>We didn’t played football.</i>',B('We didn’t play football.'),'didn’t + Grundform <b>play</b>.',{lv:2}),
 wr('Verbessere: <i>Where did you were yesterday?</i>',B('Where were you yesterday?'),'be → Where <b>were</b> you?',{lv:3}),
]},
{id:'hoeren',kind:'Hören',icon:'🎧',title:'Hören: Fragen und Antworten über gestern',sub:'Did you …? Were you …?',lv:2,
html:hoer('Achte auf <b>Did / Were / Was</b> am Anfang und auf <b>didn’t / wasn’t</b> in den Antworten.'),
ex:[
 mc('Hör zu: Welche Kurzantwort passt?',['No, I didn’t.','No, I wasn’t.','No, I don’t.','No, I weren’t.'],'🔊 «Did you do your homework yesterday?» → <b>No, I didn’t.</b>',{au:'Did you do your homework yesterday?',say:false,lv:1}),
 mc('Hör zu: Welche Kurzantwort passt?',['Yes, I was.','Yes, I did.','Yes, I were.','Yes, I am.'],'🔊 «Were you busy yesterday?» → <b>Yes, I was.</b>',{au:'Were you busy yesterday?',say:false,lv:1}),
 mc('Hör zu: Wann ist Ty ins Bett gegangen?',['um zehn','um neun','um elf','um Mitternacht'],'«I went to bed at ten.»',{au:[['Lily','What time did you go to bed last night, Ty?'],['Ty','I went to bed at ten.']],lv:2}),
 mc('Hör zu: Warum war Josh nicht in der Schule?',['Er war krank.','Er hatte Urlaub.','Er hat den Bus verpasst.','Er hat verschlafen.'],'«He wasn’t at school because he was ill.»',{au:[['Ruby','Josh wasn’t at school yesterday because he was ill.']],lv:2}),
 gapw('Hör zu und ergänze.','Karam {0} come to the party because he {1} ill.',[['didn’t','did not'],['was']],'didn’t · was.',{au:'Karam didn’t come to the party because he was ill.',lv:2}),
]},
];
window.TEST_EX=[
 wr('Verneine: <i>Patrick went to work.</i>',B('Patrick didn’t go to work.','Patrick did not go to work.'),'didn’t + go',{ref:'verneinung',tag:'didn’t + Grundform'}),
 gap('Wähle.','This quiz {0} difficult.',[['wasn’t','didn’t','weren’t']],'be → wasn’t',{ref:'be-verneinung',tag:'wasn’t / weren’t'}),
 gap('Wähle.','Alaska and Hawaii {0} US states until 1959.',[['weren’t','wasn’t','didn’t']],'mehrere → weren’t',{ref:'be-verneinung',tag:'wasn’t / weren’t'}),
 gap('Wähle.','Neil Armstrong {0} walk on Mars.',[['didn’t','wasn’t','weren’t']],'Vollverb → didn’t',{ref:'be-verneinung',tag:'didn’t vs. wasn’t'}),
 wr('Mach eine Frage daraus: <i>Karam did his homework yesterday.</i>',B('Did Karam do his homework yesterday?','Did he do his homework yesterday?'),'Did + do',{ref:'fragen',tag:'Frage mit Did'}),
 wr('Antworte (✗): <i>Were you late?</i>',B('No, I wasn’t.','No, I was not.'),'No, I wasn’t.',{ref:'fragen',tag:'Kurzantwort'}),
 ord('Bilde die Frage.',['What','time','did','you','go','to','bed','?'],'What time did you go to bed?',[],{ref:'fragewoerter',tag:'Frage'}),
 gap('Welches Hilfsverb?','Where {0} you last night?',[['were','did','was']],'be → were',{ref:'fragewoerter',tag:'Frage'}),
 det('Finde den Fehler.','Did you [went|go] home?','Did + Grundform',{ref:'fehler'}),
];
window.TEST_EX.forEach(e=>{e.sec='Teil 4 · simple past: Verneinung & Fragen';});
H.setRun({verneinung:6,'be-verneinung':7,fragen:9,fragewoerter:6,zeitangaben:4,spiel:1,fehler:5,hoeren:3},{test:[0,3]});
window.WGAMES=Object.assign(window.WGAMES||{},{
'race-neg':{type:'race',ic:'🚫',t:'didn’t, wasn’t oder weren’t?',secs:60,sub:'Welche Verneinung passt?',q:'Wähle:',opts:OPT,items:FB.map(r=>({p:r[0].replace('{0}','…'),a:r[1],why:r[2].replace(/<[^>]+>/g,'')}))},
'race-dwv':{type:'race',ic:'❓',t:'Fragen-Rennen: Did, Was oder Were?',secs:60,sub:'Wie fängt die Frage an?',q:'Wähle den Anfang:',opts:['Did','Was','Were'],items:[...PS.map(r=>({p:`… ${r[0]} ${r[1]} ${r[2]}?`,a:'Did',why:'Vollverb → Did'})),...BS.filter(r=>r[0]!=='I').map(r=>({p:`… ${r[0]} ${r[1]}?`,a:cap(bw(r[0])),why:`${r[0]} → ${bw(r[0])}`}))]},
'race-qq':{type:'race',ic:'🎯',t:'Welche Frage ist richtig?',secs:60,sub:'Wähle die richtige Frage.',q:'Welche Frage ist richtig?',items:[
 {p:'Du fragst: Was hast du gestern gemacht?',a:'What did you do yesterday?',o:['What did you did yesterday?','What you did yesterday?']},{p:'Du fragst: Warst du spät dran?',a:'Were you late?',o:['Did you be late?','Was you late?']},
 {p:'Du fragst: Hast du Hausaufgaben gemacht?',a:'Did you do homework?',o:['Did you did homework?','Do you did homework?']},{p:'Du fragst: Wo warst du?',a:'Where were you?',o:['Where did you were?','Where you were?']},
 {p:'Du fragst: Wann bist du gegangen?',a:'When did you go?',o:['When did you went?','When you did go?']},{p:'Du fragst: War Ty beschäftigt?',a:'Was Ty busy?',o:['Did Ty be busy?','Were Ty busy?']},
 {p:'Du fragst: Hat Lily gewonnen?',a:'Did Lily win?',o:['Did Lily won?','Was Lily win?']},{p:'Du fragst: Was hast du gekauft?',a:'What did you buy?',o:['What did you bought?','What bought you?']}]},
'chat-yes':{type:'chat',ic:'💬',t:'Interview: Dein gestriger Tag',partner:'Ruby',sub:'Ruby macht ein Interview für die Schülerzeitung. Wähle immer die richtige Frage oder Antwort. Gezählt wird der <b>erste</b> Versuch.',steps:[
 {them:'Hi! Can I ask you a few questions about yesterday?'},
 {them:'Were you busy yesterday?',opts:['Yes, I was. I had lots of homework.','Yes, I did. I had lots of homework.','Yes, I were. I had lots of homework.'],why:'Were you …? → <b>Yes, I was.</b>'},
 {them:'Did you play football after school?',opts:['No, I didn’t. I stayed at home.','No, I wasn’t. I stayed at home.','No, I don’t. I stayed at home.'],why:'Did you …? → <b>No, I didn’t.</b>'},
 {task:'Frag Ruby, was sie gestern gemacht hat.',opts:['What did you do yesterday?','What you did yesterday?','What did you did yesterday?'],why:'What + did + you + do.'},
 {them:'I went to the cinema with Lily.'},
 {task:'Frag Ruby, ob der Film gut war.',opts:['Was the film good?','Did the film good?','Did the film be good?'],why:'be → <b>Was</b> the film …?'},
 {them:'No, it wasn’t. It was boring!'},
 {task:'Frag Ruby, wann sie nach Hause gegangen ist.',opts:['What time did you go home?','What time you went home?','What time did you went home?'],why:'What time + did + you + go.'},
 {them:'We went home at nine. Thanks for the interview!'}]}
});
H.setIntro({
_lesson:{t:'simple past – Verneinung & Fragen',was:'So <b>verneinst</b> du und <b>fragst</b> du im simple past.',warum:'In der Arbeit musst du mit didn’t, wasn’t / weren’t und Did you …? / Were you …? arbeiten.',
 schritte:['Verneinung: didn’t + Grundform','be: wasn’t / weren’t','Frage: Did + Subjekt + Grundform …?','be-Frage: Was / Were + Subjekt …?'],
 bsp:[['Patrick didn’t go to work.','Patrick ist nicht zur Arbeit gegangen.','Ty'],['Did you do homework yesterday? – Yes, I did.','Hast du gestern Hausaufgaben gemacht? – Ja.',''],['Were you busy? – No, I wasn’t.','Warst du beschäftigt? – Nein.','']],
 merk:'didn’t + Grundform · Was / Were ohne did',
 fallen:[['He didn’t went.','He didn’t go.','Grundform nach didn’t.'],['Did you were late?','Were you late?','be ohne did.']]},
verneinung:{rule:'didn’t + Grundform',t:'didn’t + Grundform',was:'Verneinung von Vollverben.',schritte:[[V.b('didn’t','v'),'Hilfsverb'],[V.b('go','v'),'Grundform']],bsp:[['Ty didn’t go to the cinema.','Ty ist nicht ins Kino gegangen.','Ty']],merk:'Das did zeigt die Vergangenheit',fallen:[['He didn’t went.','He didn’t go.','Grundform!']]},
'be-verneinung':{rule:'wasn’t / weren’t bei be · didn’t bei Vollverben',t:'wasn’t / weren’t oder didn’t',was:'be hat eine eigene Verneinung.',schritte:[[V.b('wasn’t','v'),'I / he / she / it'],[V.b('weren’t','v'),'you / we / they'],[V.b('didn’t','v'),'Vollverb']],bsp:[['This quiz wasn’t difficult.','Das Quiz war nicht schwer.','']],merk:'sein → wasn’t / weren’t',fallen:[['didn’t difficult','wasn’t difficult','be!']]},
fragen:{rule:'Did + Subjekt + Grundform? · Was / Were + Subjekt …?',t:'Fragen und Kurzantworten',was:'Ja/Nein-Fragen im simple past.',schritte:[[V.b('Did','v'),'Hilfsverb'],[V.b('you','s'),'Subjekt'],[V.b('go','v'),'Grundform']],bsp:[['Did you do homework yesterday? – Yes, I did.','Hast du gestern Hausaufgaben gemacht? – Ja.','']],merk:'Kurzantwort wiederholt did / was / were',fallen:[['Did you went?','Did you go?','Grundform.']]},
fragewoerter:{rule:'Fragewort + did + Subjekt + Grundform',t:'Fragewörter',was:'What did you do yesterday?',schritte:[[E('🔎'),'Fragewort'],[V.b('did','v'),'Hilfsverb'],[V.b('you','s'),'Subjekt'],[V.b('do','v'),'Grundform']],bsp:[['What time did you go to bed last night?','Um wie viel Uhr bist du gestern ins Bett gegangen?','']],merk:'bei be: Where were you?',fallen:[['Where did you were?','Where were you?','be ohne did.']]},
zeitangaben:{rule:'yesterday · last night · … ago · in 2020',t:'Zeitangaben',was:'Signalwörter für die Vergangenheit.',schritte:[[E('🔔'),'Signalwort'],[E('⏪'),'simple past']],merk:'Zeitangaben am Ende oder Anfang'},
spiel:{rule:'didn’t-Blitz · Fragen-Rennen · Interview',t:'Spiele',was:'Vier Spiele.',schritte:['Start','spielen','Rekord knacken 🏆'],merk:'Did · Was · Were – blitzschnell!'},
fehler:{rule:'didn’t go · wasn’t · Were you …? · Yes, I did.',t:'Fehlerdetektiv',was:'Typische Fehler finden.',schritte:['lesen','Fehler antippen','prüfen'],merk:'Nach did / didn’t immer die Grundform'},
hoeren:{rule:'Did / Were / Was hören',t:'Hören',was:'Fragen und Antworten verstehen.',schritte:[[E('🔊'),'anhören'],[E('✅'),'antworten']],merk:'Kurzantwort = Hilfsverb'}
});
window.CT2&&window.CT2.fix();
