/* Lektion: going to future – Pläne, Fragen, Kurzantworten, Verneinung, Zeitangaben (Klassenarbeit-Vorbereitung, Dez 2026) */
const {F,merk,attn,tip,hoer,card,spk,reveal}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det,mul}=X;
const {tf,tap}=GX;const B=BX;const {s3,ing,ed,TQ,tapw,pickN,pron,is3,cap,PAST}=WS;
const E=e=>`<span class="big-ic">${e}</span>`;
window.LESSON={slug:'ws-goingto',title:'going to future: Pläne & Vorhersagen',kicker:'Klassenarbeit-Vorbereitung · Zukunft',fr:'I’m going to … · Are you going to …? · She isn’t going to …',icon:'🚀',color:'#0d9488',testN:8,
 intro:'Mit <b>going to</b> sprichst du über <b>Pläne</b> (<i>I’m going to see a movie next week.</i>) und über <b>Vorhersagen mit Anzeichen</b> (<i>Look at the clouds! It’s going to rain.</i>). Du übst <b>am / is / are + going to + Grundform</b>, <b>Fragen</b> (<i>What are you going to do tonight?</i>), <b>Kurzantworten</b>, <b>Verneinung</b> und <b>Zeitangaben</b>.'};
const PL=s=>/^(you|we|they|the (girls|boys)|my parents)$/i.test(s);
const bp=s=>s==='I'?'am':PL(s)?'are':'is';
const qp=s=>s==='you'?'I':pron(s);
/* [Subjekt, Grundform, Rest] */
const G=[['I','see','a movie next week'],['Lily','visit','her gran tomorrow'],['we','play','football after school'],['Ty','cook','dinner tonight'],['my parents','travel','to Spain in the summer'],['Karam','buy','a new bike next month'],['the girls','watch','a film on Saturday'],['Ruby','study','for the test this weekend'],['they','have','a party on Friday'],['my brother','get','a puppy soon'],['you','do','your homework after class'],['Josh','take','the bus tomorrow morning'],['Ava','make','a cake for the party'],['we','go','to London next summer'],['my mum','call','the doctor in the morning']];
const GQ=G.filter(r=>r[0]!=='I');
const stm=r=>r[0]==='I'?B(`I am going to ${r[1]} ${r[2]}.`,`I’m going to ${r[1]} ${r[2]}.`):B(`${cap(r[0])} ${bp(r[0])} going to ${r[1]} ${r[2]}.`);
const stmS=r=>r[0]==='I'?`I’m going to ${r[1]} ${r[2]}.`:`${cap(r[0])} ${bp(r[0])} going to ${r[1]} ${r[2]}.`;
const negs=r=>{const be=bp(r[0]);if(r[0]==='I')return B(`I’m not going to ${r[1]} ${r[2]}.`,`I am not going to ${r[1]} ${r[2]}.`);const sh=be==='are'?'aren’t':'isn’t';return B(`${cap(r[0])} ${sh} going to ${r[1]} ${r[2]}.`,`${cap(r[0])} ${be} not going to ${r[1]} ${r[2]}.`,`${cap(r[0])}’${be==='are'?'re':'s'} not going to ${r[1]} ${r[2]}.`);};
const negS=r=>negs(r)[0];
const que=r=>`${cap(bp(r[0]))} ${r[0]} going to ${r[1]} ${r[2]}?`;
const yes=r=>`Yes, ${qp(r[0])} ${bp(r[0])==='are'&&qp(r[0])==='I'?'am':bp(r[0])}.`;
const no=r=>{const w=qp(r[0]);const b=w==='I'?'am':w==='we'||w==='they'?'are':'is';return b==='am'?B('No, I’m not.','No, I am not.'):B(`No, ${w} ${b==='are'?'aren’t':'isn’t'}.`,`No, ${w} ${b} not.`,`No, ${w}’${b==='are'?'re':'s'} not.`);};
const yesA=r=>{const w=qp(r[0]);const b=w==='I'?'am':w==='we'||w==='they'?'are':'is';return `Yes, ${w} ${b}.`;};
const noS=r=>no(r)[0];
const QB=[['What are you going to do after class?','I’m going to play football.'],['What are you going to do tomorrow morning?','I’m going to sleep late.'],['What are you going to do tonight?','I’m going to watch a film.'],['How are you going to get home?','I’m going to take the bus.'],['Are you going to see a movie next week?','Yes, I am. I’m going to see a comedy.'],['Where are you going to go on Saturday?','I’m going to go to the park.'],['Who are you going to meet after school?','I’m going to meet my friend Karam.'],['What time are you going to leave?','I’m going to leave at six o’clock.'],['Why are you going to study tonight?','Because I’m going to write a test tomorrow.'],['When are you going to do your homework?','I’m going to do it after dinner.']];
const DIS=a=>a.startsWith('Yes')?[a,'Yes, I did. I’m going to see a comedy.','Yes, I do. I’m going to see a comedy.']:[a,a.replace('I’m going to','I am going'),a.replace('Because I’m going to','Because I going to').replace('I’m going to','I going to')];
const GS=['going to ist','tomorrow','tonight','next week','after class','this weekend','soon','in two days'];
window.CHAPTERS=[
{id:'regel',kind:'Regel',icon:'🚀',title:'am / is / are + going to + Grundform',sub:'I’m going to see a movie. · It’s going to rain.',lv:1,
html:card('Pläne und Vorhersagen','🚀','<p>Mit <b>going to</b> sagst du, was du <b>vorhast</b> (Plan) oder was <b>gleich passieren wird</b>, weil man es schon sieht (Vorhersage):</p><ul><li>Plan: <i>I’m going to see a movie next week.</i></li><li>Vorhersage: <i>Look at the clouds! It’s going to rain.</i></li></ul>'+TQ([['I','am','going to','play','I’m going to play football.'],['he / she / it','is','going to','play','Ty is going to play football.'],['you / we / they','are','going to','play','We are going to play football.']],['Person','be','','Grundform','Beispiel']))
 +attn(`<ul><li><s>I going to play.</s> → ${F('I’m going to play.')} (be nicht vergessen)</li><li><s>She is going to plays.</s> → ${F('She is going to play.')} (nach to: Grundform, kein -s)</li><li><s>We are going play.</s> → ${F('We are going to play.')} (to nicht vergessen)</li></ul>`),
ex:[
 mc('Welcher Satz ist richtig?',['I’m going to see a movie next week.','I going to see a movie next week.','I’m going to seeing a movie next week.','I’m go to see a movie next week.'],'<b>am</b> + going to + Grundform.',{lv:1,fr:true,must:true}),
 mc('Welcher Satz ist richtig?',['Lily is going to visit her gran tomorrow.','Lily is going to visits her gran tomorrow.','Lily going to visit her gran tomorrow.','Lily are going to visit her gran tomorrow.'],'is + going to + <b>visit</b> (ohne -s).',{lv:1,fr:true}),
 gap('Wähle am, is oder are.','We {0} going to play football after school.',[['are','is','am']],'we → are.',{lv:1}),
 gap('Wähle am, is oder are.','My brother {0} going to get a puppy soon.',[['is','are','am']],'my brother = he → is.',{lv:1}),
 gap('Wähle am, is oder are.','I {0} going to study tonight.',[['am','is','are']],'I → am.',{lv:1}),
 gap('Wähle am, is oder are.','The girls {0} going to watch a film on Saturday.',[['are','is','am']],'the girls = they → are.',{lv:1}),
 ...pickN(G,9,5).map((r,i)=>wr(`Schreibe den Satz mit going to: <i>${cap(r[0])} – ${r[1]} – ${r[2]}</i>`,stm(r),`${bp(r[0])} going to + ${r[1]}: <b>${stmS(r)}</b>`,{lv:i<4?1:2,must:i===0})),
 mc('Vorhersage: Am Himmel sind dunkle Wolken. Welcher Satz passt?',['It’s going to rain.','It rains tomorrow.','It’s going to raining.','It going to rain.'],'Vorhersage mit Anzeichen → <b>is going to</b>.',{lv:2}),
 mc('Vorhersage: Ein Mann auf dem Fahrrad sieht die Straße nicht und fährt auf eine Mauer zu. Welcher Satz passt?',['Look out! He’s going to crash!','Look out! He crashes!','Look out! He’s going to crashes!','Look out! He going to crash!'],'Anzeichen + gleich → <b>is going to</b>.',{lv:3}),
 gapw('Ergänze going to + Verb.','Ty {0} (play) football and his sisters {1} (watch) TV.',[['is going to play'],['are going to watch']],'is going to play · are going to watch.',{lv:2}),
 wr('Übersetze: <b>Ich werde morgen meine Oma besuchen.</b>',B('I am going to visit my gran tomorrow.','I’m going to visit my gran tomorrow.','I am going to visit my grandma tomorrow.','I’m going to visit my grandma tomorrow.','I am going to visit my grandmother tomorrow.','I’m going to visit my grandmother tomorrow.'),'am going to visit.',{lv:2}),
 wr('Übersetze: <b>Wir werden nächste Woche nach London fliegen.</b>',B('We are going to fly to London next week.','We’re going to fly to London next week.'),'are going to fly.',{lv:2}),
]},
{id:'fragen',kind:'Regel ★★',icon:'❓',title:'Fragen & Kurzantworten mit going to',sub:'Are you going to see a movie next week? – Yes, I am.',lv:2,
html:card('be nach vorne','❓','<p>Bei <b>going to</b> ziehst du <b>am / is / are</b> an den Satzanfang – <b>kein do / does</b>:</p>'+TQ([['Are','you','going to','see a movie next week?','Yes, I <b>am</b>. / No, I’m <b>not</b>.'],['Is','Lily','going to','visit her gran?','Yes, she <b>is</b>. / No, she <b>isn’t</b>.'],['Are','they','going to','play football?','Yes, they <b>are</b>. / No, they <b>aren’t</b>.']],['be','Subjekt','','Rest','Kurzantwort']))
 +card('Mit Fragewort','🔎','<p><b>What</b> are you going to do after class? · <b>How</b> are you going to get home? · <b>Where</b> is she going to go? · <b>Who</b> are you going to meet? · <b>When</b> is he going to leave?</p>')
 +attn(`<ul><li><s>Do you going to see a movie?</s> → ${F('Are you going to see a movie?')}</li><li><s>Yes, I do.</s> → ${F('Yes, I am.')}</li><li><s>No, I’m going not.</s> → ${F('No, I’m not.')}</li></ul>`),
ex:[
 mc('Welche Frage ist richtig?',['Are you going to see a movie next week?','Do you going to see a movie next week?','Are you going to seeing a movie next week?','You are going to see a movie next week?'],'<b>Are</b> + you + going to + Grundform.',{lv:1,fr:true,must:true}),
 mc('Welche Frage ist richtig?',['What are you going to do tonight?','What do you going to do tonight?','What you are going to do tonight?','What are you go to do tonight?'],'What + <b>are</b> + you + going to + do.',{lv:1,fr:true}),
 ...pickN(GQ,8,3).map((r,i)=>wr(`Mach eine Frage daraus: <i>${stmS(r)}</i>`,B(que(r)),`<b>${cap(bp(r[0]))}</b> ${r[0]} going to ${r[1]} …?`,{lv:i<4?2:3,must:i===0})),
 ...pickN(GQ,5,7).map(r=>wr(`Antworte mit <b>Ja</b> (Kurzantwort): <i>${que(r)}</i>`,B(yesA(r)),`<b>${yesA(r)}</b>`,{lv:2})),
 ...pickN(GQ,5,9).map(r=>wr(`Antworte mit <b>Nein</b> (Kurzantwort): <i>${que(r)}</i>`,no(r),`<b>${noS(r)}</b>`,{lv:2})),
 seg('Welche Kurzantwort passt?',[],[['Are you going to see a movie? ✓','Yes, I am.','','',['Yes, I am.','Yes, I do.','Yes, I go.']],['Is Lily going to come? ✗','No, she isn’t.','','',['No, she isn’t.','No, she doesn’t.','No, she not.']],['Are they going to win? ✓','Yes, they are.','','',['Yes, they are.','Yes, they do.','Yes, they will.']],['Is Ty going to play? ✗','No, he isn’t.','','',['No, he isn’t.','No, he doesn’t.','No, he don’t.']]],'Kurzantwort = Yes / No + Pronomen + <b>be</b>.',{lv:2}),
 ord('Bilde die Frage.',['What','are','you','going','to','do','after','class','?'],'What are you going to do after class?',[],{lv:2}),
 ord('Bilde die Frage.',['How','are','you','going','to','get','home','?'],'How are you going to get home?',[],{lv:2}),
 ord('Bilde die Frage.',['Are','you','going','to','see','a','movie','next','week','?'],'Are you going to see a movie next week?',[],{lv:2}),
 ord('Bilde die Frage.',['What','are','you','going','to','do','tomorrow','morning','?'],'What are you going to do tomorrow morning?',[],{lv:2}),
 ord('Bilde die Frage.',['Where','is','Ty','going','to','go','on','Saturday','?'],'Where is Ty going to go on Saturday?',[],{lv:3}),
 wr('Übersetze: <b>Was wirst du heute Abend machen?</b>',B('What are you going to do tonight?','What are you going to do this evening?'),'What + are + you + going to + do.',{lv:2}),
 wr('Übersetze: <b>Wie wirst du nach Hause kommen?</b>',B('How are you going to get home?','How are you going to go home?','How are you going to come home?'),'How + are + you + going to + get.',{lv:3}),
 wr('Stell die Frage: <i>Du fragst Ruby, wen sie nach der Schule treffen wird.</i>',B('Who is Ruby going to meet after school?','Who is she going to meet after school?','Who are you going to meet after school?'),'Who + is + Ruby + going to + meet.',{lv:3}),
]},
{id:'verneinung',kind:'Regel',icon:'🚫',title:'Verneinung: isn’t / aren’t / I’m not going to',sub:'She isn’t going to come. · We aren’t going to play.',lv:2,
html:card('not gehört hinter am / is / are','🚫',TQ([['I','I’m <b>not</b> going to','I’m not going to watch TV.'],['he / she / it','<b>isn’t</b> going to','Lily isn’t going to come.'],['you / we / they','<b>aren’t</b> going to','We aren’t going to play.']],['Person','Verneinung','Beispiel']))
 +attn(`<ul><li><s>She doesn’t going to come.</s> → ${F('She isn’t going to come.')}</li><li><s>I amn’t going to watch.</s> → ${F('I’m not going to watch.')}</li></ul>`),
ex:[
 mc('Welcher Satz ist richtig?',['She isn’t going to come tomorrow.','She doesn’t going to come tomorrow.','She not going to come tomorrow.','She isn’t going to comes tomorrow.'],'is + not → <b>isn’t</b> going to + Grundform.',{lv:1,fr:true,must:true}),
 mc('Welcher Satz ist richtig?',['We aren’t going to play football.','We don’t going to play football.','We aren’t going play football.','We aren’t going to playing football.'],'<b>aren’t</b> going to play.',{lv:1,fr:true}),
 ...pickN(G,10,4).map((r,i)=>wr(`Verneine den Satz: <i>${stmS(r)}</i>`,negs(r),`be + not: <b>${negS(r)}</b>`,{lv:i<4?2:3,must:i===0})),
 gap('Wähle.','Karam {0} going to buy a new bike this month.',[['isn’t','doesn’t','aren’t']],'Karam = he → <b>isn’t</b>.',{lv:2}),
 gap('Wähle.','My parents {0} going to travel this summer.',[['aren’t','isn’t','don’t']],'my parents = they → <b>aren’t</b>.',{lv:2}),
 gap('Wähle (du verneinst für dich selbst).','{0} going to study tomorrow.',[['I’m not','I don’t','I amn’t']],'I → <b>I’m not</b> going to.',{lv:2}),
 wr('Übersetze: <b>Ich werde morgen nicht lernen.</b>',B('I’m not going to study tomorrow.','I am not going to study tomorrow.'),'I’m not going to study.',{lv:2}),
 wr('Übersetze: <b>Er wird nicht kommen.</b>',B('He isn’t going to come.','He is not going to come.','He’s not going to come.'),'isn’t going to come.',{lv:2}),
 wr('Übersetze: <b>Wir werden nicht mit dem Bus fahren.</b>',B('We aren’t going to take the bus.','We are not going to take the bus.','We’re not going to take the bus.','We aren’t going to go by bus.','We are not going to go by bus.','We’re not going to go by bus.'),'aren’t going to take.',{lv:3}),
].filter(Boolean)},
{id:'zeitangaben',kind:'Regel',icon:'🗓️',title:'Zeitangaben für die Zukunft',sub:'tomorrow · tonight · next week · after class · in two days',lv:1,
html:card('Diese Wörter passen zu going to','🗓️',TQ([['tomorrow (morning / afternoon)','morgen (früh / Nachmittag)'],['tonight','heute Abend / heute Nacht'],['next week / month / year / summer','nächste Woche / …'],['after class / school / dinner','nach dem Unterricht / der Schule / dem Essen'],['this weekend · on Saturday','dieses Wochenende · am Samstag'],['in two days · soon','in zwei Tagen · bald']],['Englisch','Deutsch']))
 +tip('Vorsicht: <b>last</b> week = letzte Woche (Vergangenheit), <b>next</b> week = nächste Woche (Zukunft).','⚠️'),
ex:[
 mul('Welche Zeitangaben passen zu <b>going to</b> (Zukunft)?',[['tomorrow',1],['next week',1],['tonight',1],['yesterday',0],['last night',0],['in two days',1]],'tomorrow, next …, tonight, in … days → Zukunft.',{lv:1,must:true}),
 mt('Was gehört zusammen?',[['tomorrow','morgen'],['tonight','heute Abend'],['next week','nächste Woche'],['after class','nach dem Unterricht'],['soon','bald']],'Zeitangaben.',{lv:1}),
 gap('Wähle.','We’re going to see a film {0}.',[['next week','last week','yesterday']],'going to → Zukunft: next week.',{lv:1}),
 gap('Wähle.','I’m going to do my homework {0}.',[['after dinner','two days ago','last night']],'going to → Zukunft.',{lv:1}),
 gap('Wähle.','Lily’s going to call you {0}.',[['tomorrow','yesterday','last year']],'going to → Zukunft.',{lv:1}),
 seg('Zukunft oder Vergangenheit?',['Zukunft','Vergangenheit'],[['We’re going to fly to Rome next summer.','Zukunft'],['We flew to Rome last summer.','Vergangenheit'],['Ty is going to play tonight.','Zukunft'],['Ty played yesterday.','Vergangenheit'],['I’m going to visit my gran in two days.','Zukunft'],['I visited my gran two days ago.','Vergangenheit']],'going to / next / tomorrow → Zukunft · simple past + yesterday / last / ago → Vergangenheit.',{lv:2}),
 wr('Übersetze: <b>Was wirst du morgen früh machen?</b>',B('What are you going to do tomorrow morning?'),'What + are + you + going to + do.',{lv:2}),
 wr('Übersetze: <b>Ich werde heute Abend kochen.</b>',B('I’m going to cook tonight.','I am going to cook tonight.','I’m going to cook this evening.','I am going to cook this evening.'),'tonight → going to.',{lv:2}),
 wr('Übersetze: <b>Sie werden bald ankommen.</b>',B('They are going to arrive soon.','They’re going to arrive soon.'),'soon → going to.',{lv:3}),
]},
{id:'antworten',kind:'Training',icon:'💬',title:'Fragen beantworten: Pläne ausdrücken',sub:'What are you going to do tonight? – I’m going to …',lv:2,
html:card('Ganze Sätze mit I’m going to …','💬','<p>Auf Fragen mit <b>going to</b> antwortest du auch mit <b>going to</b> (oder kurz mit <b>Yes, I am. / No, I’m not.</b>).</p>'+TQ(QB.slice(0,6),['Frage','Antwort'])),
ex:[
 ...QB.map((q,i)=>mc(`Welche Antwort passt? <i>${q[0]}</i>`,DIS(q[1]),`Frage mit going to → <b>${q[1]}</b>`,{lv:2,must:i===0})),
 wr('Antworte auf <i>What are you going to do tonight?</i> – du willst einen Film schauen.',B('I’m going to watch a film.','I am going to watch a film.','I’m going to watch a movie.','I am going to watch a movie.','I’m going to watch TV.','I am going to watch TV.'),'I’m going to watch …',{lv:2}),
 wr('Antworte auf <i>How are you going to get home?</i> – du fährst mit dem Bus.',B('I’m going to take the bus.','I am going to take the bus.','I’m going to go by bus.','I am going to go by bus.','I’m going to take a bus.'),'I’m going to take the bus.',{lv:2}),
 wr('Antworte auf <i>Are you going to see a movie next week?</i> – nein, du hast keine Zeit.',B('No, I’m not.','No, I am not.','No, I’m not. I don’t have time.','No, I’m not. I haven’t got time.','No, I’m not. I’m too busy.'),'No, I’m not.',{lv:2}),
 wr('Antworte auf <i>Where are you going to go on Saturday?</i> – du gehst in den Park.',B('I’m going to go to the park.','I am going to go to the park.','I’m going to the park.','I am going to the park.'),'I’m going to go to the park.',{lv:3}),
 ord('Bilde den Satz.',['I’m','going','to','play','football','after','class','.'],'I’m going to play football after class.',[],{lv:2}),
 ord('Bilde den Satz.',['She','isn’t','going','to','come','tomorrow','.'],'She isn’t going to come tomorrow.',[],{lv:2}),
]},
{id:'spiel',kind:'Spiel',icon:'🎮',title:'Spiele: going-to-Blitz, Memory & Pläne-Chat',sub:'am – is – are · Fragen & Antworten finden',lv:1,openHtml:true,
html:'<div class="wg" data-wg="race-gtbe" style="--c:#0d9488"></div><div class="wg" data-wg="race-gtq" style="--c:#0d9488"></div><div class="wg" data-wg="mem-qa" style="--c:#0d9488"></div><div class="wg" data-wg="chat-plan" style="--c:#0d9488"></div>',
ex:[seg('Schnell-Check',['am','is','are'],[['I … going to','am'],['she … going to','is'],['they … going to','are']],'I am · he / she / it is · you / we / they are.')]},
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv',sub:'I going to · Do you going to · is going to plays',lv:2,
html:attn(`<ul><li><s>I going to play.</s> → ${F('I’m going to play.')}</li><li><s>Do you going to see a film?</s> → ${F('Are you going to see a film?')}</li><li><s>She is going to plays.</s> → ${F('She is going to play.')}</li><li><s>We are going play.</s> → ${F('We are going to play.')}</li><li><s>He doesn’t going to come.</s> → ${F('He isn’t going to come.')}</li></ul>`,'Die häufigsten Fehler'),
ex:[
 det('Finde den Fehler.','[I going|I’m going] to see a movie next week.','be fehlt.',{lv:1,must:true}),
 det('Finde den Fehler.','[Do you|Are you] going to see a movie?','Frage mit be.',{lv:1}),
 det('Finde den Fehler.','Lily is going to [visits|visit] her gran.','nach to: Grundform.',{lv:1}),
 det('Finde den Fehler.','We are going [play|to play] football.','to fehlt.',{lv:2}),
 det('Finde den Fehler.','He [doesn’t|isn’t] going to come.','be + not.',{lv:2}),
 det('Finde den Fehler.','Are you going to see a film? – Yes, I [do|am].','Kurzantwort mit be.',{lv:2}),
 det('Finde den Fehler.','What [do you|are you] going to do tonight?','What + are + you.',{lv:2}),
 det('Finde den Fehler.','They [is|are] going to win.','they → are.',{lv:1}),
 wr('Verbessere: <i>Is they going to play?</i>',B('Are they going to play?'),'they → <b>Are</b>.',{lv:2}),
 wr('Verbessere: <i>She is going to goes home.</i>',B('She is going to go home.'),'going to + Grundform.',{lv:2}),
]},
{id:'hoeren',kind:'Hören',icon:'🎧',title:'Hören: Pläne verstehen',sub:'Was werden sie tun?',lv:2,
html:hoer('Achte auf <b>going to</b> und die Zeitangabe (tomorrow, tonight, next week).'),
ex:[
 mc('Hör zu: Was ist Tys Plan für heute Abend?',['Er wird kochen.','Er wird fernsehen.','Er wird lernen.','Er wird Fußball spielen.'],'«I’m going to cook dinner tonight.»',{au:[['Lily','What are you going to do tonight, Ty?'],['Ty','I’m going to cook dinner for my family.']],lv:1}),
 mc('Hör zu: Wie kommt Karam nach Hause?',['mit dem Bus','zu Fuß','mit dem Fahrrad','mit dem Auto'],'«I’m going to take the bus.»',{au:[['Ruby','How are you going to get home, Karam?'],['Karam','I’m going to take the bus.']],lv:2}),
 mc('Hör zu: Welche Frage hörst du?',['Are you going to see a movie next week?','Did you see a movie last week?','Do you see a movie every week?','Are you seeing a movie now?'],'🔊 «Are you going to see a movie next week?»',{au:'Are you going to see a movie next week?',say:false,lv:2}),
 mc('Hör zu: Wann kommt Lily?',['morgen','heute','nächste Woche','gestern'],'«Lily is going to come tomorrow.»',{au:'Lily isn’t going to come today, but she is going to come tomorrow.',lv:2}),
 gapw('Hör zu und ergänze.','We {0} going to play football {1} class.',[['are'],['after']],'are · after.',{au:'We are going to play football after class.',lv:2}),
]},
];
window.TEST_EX=[
 gapw('Ergänze going to + Verb.','Ty {0} (cook) dinner tonight.',[['is going to cook']],'is going to cook',{ref:'regel',tag:'going to'}),
 gap('Wähle.','We {0} going to play football after school.',[['are','is','am']],'we → are',{ref:'regel',tag:'am / is / are'}),
 wr('Mach eine Frage daraus: <i>Lily is going to visit her gran.</i>',B('Is Lily going to visit her gran?','Is she going to visit her gran?'),'Is + Lily + going to + visit',{ref:'fragen',tag:'Frage'}),
 wr('Antworte (✓): <i>Are you going to see a movie next week?</i>',B('Yes, I am.'),'Yes, I am.',{ref:'fragen',tag:'Kurzantwort'}),
 ord('Bilde die Frage.',['What','are','you','going','to','do','tonight','?'],'What are you going to do tonight?',[],{ref:'fragen',tag:'Frage'}),
 wr('Verneine: <i>She is going to come tomorrow.</i>',B('She isn’t going to come tomorrow.','She is not going to come tomorrow.','She’s not going to come tomorrow.'),'isn’t going to come',{ref:'verneinung',tag:'Verneinung'}),
 mul('Welche Zeitangaben passen zu <b>going to</b>?',[['tomorrow',1],['next week',1],['yesterday',0],['tonight',1]],'tomorrow, next week, tonight',{ref:'zeitangaben',tag:'Zeitangaben'}),
 det('Finde den Fehler.','[Do you|Are you] going to see a film?','Frage mit be',{ref:'fehler'}),
 wr('Übersetze: <b>Wie wirst du nach Hause kommen?</b>',B('How are you going to get home?','How are you going to go home?','How are you going to come home?'),'How are you going to get home?',{ref:'antworten',tag:'Frage'}),
];
window.TEST_EX.forEach(e=>{e.sec='Teil 5 · going to future';});
H.setRun({regel:6,fragen:9,verneinung:6,zeitangaben:5,antworten:5,spiel:1,fehler:5,hoeren:3},{test:[0,3]});
window.WGAMES=Object.assign(window.WGAMES||{},{
'race-gtbe':{type:'race',ic:'🔤',t:'am – is – are – going to',secs:60,sub:'Welche Form von be fehlt?',q:'Wähle:',opts:['am','is','are'],items:[['I','play'],['Ty','cook'],['we','leave'],['my parents','travel'],['she','call'],['they','win'],['you','see'],['the bus','stop'],['Lily and Ruby','study'],['it','rain'],['my sister','buy'],['the girls','swim']].map(r=>({p:`${cap(r[0])} … going to ${r[1]}`,a:bp(r[0].replace('Lily and Ruby','they')),why:`${r[0]} → ${bp(r[0].replace('Lily and Ruby','they'))}`}))},
'race-gtq':{type:'race',ic:'🎯',t:'Welcher Satz ist richtig?',secs:60,sub:'Wähle den richtigen Satz.',q:'Welcher Satz ist richtig?',items:[
 {p:'Du hast vor, einen Film zu sehen.',a:'I’m going to see a film.',o:['I going to see a film.','I’m going to seeing a film.']},{p:'Du fragst: Wirst du heute Abend kochen?',a:'Are you going to cook tonight?',o:['Do you going to cook tonight?','Are you going cook tonight?']},
 {p:'Lily wird morgen nicht kommen.',a:'Lily isn’t going to come tomorrow.',o:['Lily doesn’t going to come tomorrow.','Lily isn’t going to comes tomorrow.']},{p:'Du fragst: Wie wirst du nach Hause kommen?',a:'How are you going to get home?',o:['How do you going to get home?','How are you get home?']},
 {p:'Sie werden bald gewinnen.',a:'They are going to win soon.',o:['They is going to win soon.','They are going to wins soon.']},{p:'Kurzantwort (Nein) auf: Is Ty going to play?',a:'No, he isn’t.',o:['No, he doesn’t.','No, he don’t.']},
 {p:'Du fragst: Was wirst du morgen früh machen?',a:'What are you going to do tomorrow morning?',o:['What do you going to do tomorrow morning?','What are you going do tomorrow morning?']},{p:'Du wirst nicht lernen.',a:'I’m not going to study.',o:['I amn’t going to study.','I don’t going to study.']}]},
'mem-qa':{type:'memory',ic:'🃏',t:'Memory: Frage ↔ Antwort',n:5,sub:'Finde die Paare: Frage ↔ passende Antwort.',pairs:QB.filter(q=>!q[1].startsWith('Yes')).map(q=>[q[0],q[1]])},
'chat-plan':{type:'chat',ic:'💬',t:'Chat: Pläne fürs Wochenende',partner:'Karam',sub:'Karam und du planst das Wochenende. Wähle immer die richtige Frage oder Antwort. Gezählt wird der <b>erste</b> Versuch.',steps:[
 {them:'Hi! It’s Friday. I’ve got lots of plans for the weekend.'},
 {task:'Frag Karam, was er am Samstag vorhat.',opts:['What are you going to do on Saturday?','What do you going to do on Saturday?','What are you going do on Saturday?'],why:'What + <b>are</b> + you + going <b>to</b> + do.'},
 {them:'I’m going to play football in the morning and then I’m going to see a movie.'},
 {task:'Frag Karam, ob Ryan auch Fußball spielt.',opts:['Is Ryan going to play football, too?','Does Ryan going to play football, too?','Is Ryan going to plays football, too?'],why:'<b>Is</b> + Ryan + going to + play.'},
 {them:'No, he isn’t. He’s going to visit his gran.'},
 {them:'And you? Are you going to do something nice?',opts:['Yes, I am. I’m going to ride my bike.','Yes, I do. I’m going to ride my bike.','Yes, I am. I going to ride my bike.'],why:'Are you …? → <b>Yes, I am.</b> + I’m going to …'},
 {task:'Frag Karam, wie er nach Hause kommen wird.',opts:['How are you going to get home?','How do you going to get home?','How you are going to get home?'],why:'How + <b>are</b> + you + going to + get.'},
 {them:'I’m going to take the bus. See you on Monday!'}]}
});
H.setIntro({
_lesson:{t:'going to future',was:'Mit <b>going to</b> sprichst du über <b>Pläne</b> und <b>Vorhersagen</b>.',warum:'In der Arbeit musst du Fragen, Kurzantworten und Verneinungen mit going to bilden.',
 schritte:['Aussage: am / is / are + going to + Grundform','Frage: Are you going to …? – Yes, I am.','Verneinung: isn’t / aren’t / I’m not going to','Zeitangaben: tomorrow, tonight, next week, after class'],
 bsp:[['I’m going to see a movie next week.','Ich werde nächste Woche einen Film sehen.','Ty'],['What are you going to do after class?','Was wirst du nach dem Unterricht machen?',''],['Lily isn’t going to come.','Lily wird nicht kommen.','']],
 merk:'be + going to + Grundform · Frage mit be, nicht mit do',
 fallen:[['I going to play.','I’m going to play.','be fehlt.'],['Do you going to …?','Are you going to …?','be statt do.']]},
regel:{rule:'am / is / are + going to + Grundform',t:'going to',was:'Pläne und Vorhersagen.',schritte:[[V.b('am / is / are','v'),'be'],[V.b('going to','v'),'going to'],[V.b('play','v'),'Grundform']],bsp:[['Ty is going to play football.','Ty wird Fußball spielen.','Ty']],merk:'nach to: Grundform',fallen:[['She is going to plays.','She is going to play.','Grundform.']]},
fragen:{rule:'Are you going to …? – Yes, I am. · What are you going to do?',t:'Fragen & Kurzantworten',was:'Fragen mit be.',schritte:[[V.b('Are','v'),'be nach vorne'],[V.b('you','s'),'Subjekt'],[V.b('going to','v'),'going to']],bsp:[['Are you going to see a movie? – Yes, I am.','Wirst du einen Film sehen? – Ja.','']],merk:'Kurzantwort mit be',fallen:[['Yes, I do.','Yes, I am.','be.']]},
verneinung:{rule:'I’m not going to · isn’t going to · aren’t going to',t:'Verneinung',was:'not hinter be.',schritte:[[V.b('isn’t','v'),'he / she / it'],[V.b('aren’t','v'),'you / we / they'],[V.b('I’m not','v'),'I']],bsp:[['She isn’t going to come.','Sie wird nicht kommen.','']],merk:'be + not + going to',fallen:[['doesn’t going to','isn’t going to','be.']]},
zeitangaben:{rule:'tomorrow · tonight · next week · after class · in two days',t:'Zeitangaben',was:'Wörter für die Zukunft.',schritte:[[E('🔔'),'Signalwort'],[E('🚀'),'going to']],merk:'next ≠ last'},
antworten:{rule:'Frage mit going to → Antwort mit going to',t:'Antworten',was:'Pläne beschreiben.',schritte:['Frage lesen','going to erkennen','ganzen Satz schreiben'],merk:'I’m going to …'},
spiel:{rule:'am-is-are · Welcher Satz? · Memory · Chat',t:'Spiele',was:'Vier Spiele.',schritte:['Start','spielen','Rekord knacken 🏆'],merk:'be + going to'},
fehler:{rule:'I’m going to · Are you going to · going to + Grundform',t:'Fehlerdetektiv',was:'Typische Fehler finden.',schritte:['lesen','Fehler antippen','prüfen'],merk:'be nicht vergessen'},
hoeren:{rule:'going to hören',t:'Hören',was:'Pläne verstehen.',schritte:[[E('🔊'),'anhören'],[E('✅'),'antworten']],merk:'tomorrow / tonight → Zukunft'}
});
window.CT2&&window.CT2.fix();
