/* Lektion: simple present – Fragen, Kurzantworten, Verneinung, 3. Person -s (Klassenarbeit-Vorbereitung, Dez 2026) */
const {F,merk,attn,tip,hoer,card,spk,reveal}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det,mul}=X;
const {tf,tap}=GX;const B=BX;const {s3,ing,ed,TQ,tapw,pickN,pron,is3,cap}=WS;
const E=e=>`<span class="big-ic">${e}</span>`;
window.LESSON={slug:'ws-present',title:'simple present: Fragen, Antworten, Verneinung',kicker:'Klassenarbeit-Vorbereitung · Gegenwart',fr:'Do you …? · Does he …? · I don’t · she doesn’t · he plays',icon:'🔁',color:'#0f766e',testN:8,
 intro:'Das <b>simple present</b> benutzt du für Dinge, die du <b>regelmäßig</b> tust oder die <b>immer</b> stimmen (<i>What time do you get up? – I get up at seven.</i>). Du übst das <b>-s bei he / she / it</b>, die <b>Verneinung</b> mit <b>don’t / doesn’t</b>, <b>Fragen</b> mit <b>Do / Does</b>, <b>Kurzantworten</b> und <b>Fragewörter</b>.'};
/* Satzmuster: [Subjekt, Grundform, Rest] */
const R=[['Ty','play','football on Saturdays'],['Lily','watch','TV in the evening'],['Karam','go','to school by bus'],['my mum','work','in a hospital'],['the girls','eat','lunch in the canteen'],['Ruby','study','English every day'],['my cat','sleep','on the sofa'],['my brother','have','a shower in the morning'],['Mr Eaton','teach','maths on Mondays'],['they','live','in London'],['Ava','cry','at sad films'],['my dad','wash','the car on Saturdays'],['Josh','fix','bikes for his friends'],['Olivia','try','new food'],['my parents','drive','to work'],['Mrs Kwan','read','the newspaper at breakfast'],['you','do','your homework after school'],['we','walk','to the park on Sundays'],['the bus','stop','at the corner'],['Ryan','listen','to music on the bus']];
const RQ=R.filter(r=>!['I'].includes(r[0]));
const stm=r=>`${cap(r[0])} ${is3(r[0])?s3(r[1]):r[1]} ${r[2]}.`;
const neg=r=>`${cap(r[0])} ${is3(r[0])?'doesn’t':'don’t'} ${r[1]} ${r[2]}.`;
const que=r=>`${is3(r[0])?'Does':'Do'} ${r[0]} ${r[1]} ${r[2]}?`;
const qpr=n=>n==='you'?'I':pron(n);
const shortYes=r=>`Yes, ${qpr(r[0])} ${is3(r[0])?'does':'do'}.`;
const shortNo=r=>`No, ${qpr(r[0])} ${is3(r[0])?'doesn’t':'don’t'}.`;
const VS=['play','watch','go','do','have','try','study','fix','wash','stay','carry','miss','teach','cry','push','buy','fly','relax','finish','pass'];
const SW={play:'normal',stay:'normal',buy:'normal',relax:'-x → -es',watch:'-ch → -es',go:'-o → -es',do:'-o → -es',wash:'-sh → -es',fix:'-x → -es',miss:'-s → -es',teach:'-ch → -es',push:'-sh → -es',finish:'-sh → -es',pass:'-ss → -es',try:'Konsonant + y → -ies',study:'Konsonant + y → -ies',carry:'Konsonant + y → -ies',cry:'Konsonant + y → -ies',fly:'Konsonant + y → -ies',have:'unregelmäßig: has'};
const S3WHY=v=>`${v} → <b>${s3(v)}</b> (${SW[v]||'+ s'}).`;
window.CHAPTERS=[
/* 1 – 3. Person -s */
{id:'regel-s',kind:'Regel',icon:'🐍',title:'he, she, it – das s muss mit!',sub:'plays · watches · tries · goes · has',lv:1,
html:card('Wann brauchst du das -s?','🐍','<p>Im <b>simple present</b> bleibt das Verb gleich – <b>nur bei he / she / it</b> (und bei einem Namen oder einer einzelnen Sache) kommt ein <b>-s</b> dazu:</p>'+TQ([['I / you / we / they','play','I play football. · They play football.'],['he / she / it','play<b>s</b>','Ty plays football. · She plays football. · My dog plays outside.']],['Person','Verb','Beispiel']))
 +card('So schreibst du das -s','✏️',TQ([['normal → <b>-s</b>','play – plays · stay – stays · buy – buys'],['s, sh, ch, x, o → <b>-es</b>','miss – misses · wash – washes · watch – watches · fix – fixes · go – goes · do – does'],['Konsonant + y → <b>-ies</b>','try – tries · study – studies · cry – cries · fly – flies'],['Vokal + y → nur <b>-s</b>','play – plays · enjoy – enjoys'],['Sonderfall','have – <b>has</b>']],['Regel','Beispiele']))
 +attn('Nur <b>ein</b> Verb bekommt das -s – nie zwei: <s>He doesn’t plays.</s> → '+F('He doesn’t play.')),
ex:[
 mc('Welcher Satz ist richtig?',['Ty plays football on Saturdays.','Ty play football on Saturdays.','Ty playing football on Saturdays.','Ty are playing football on Saturdays.'],'🐍 Ty = he → Verb + <b>-s</b>: plays.',{lv:1,fr:true,must:true}),
 mc('Welcher Satz ist richtig?',['My parents drive to work.','My parents drives to work.','My parents is driving to work.','My parents driving to work.'],'my parents = they → <b>kein -s</b>.',{lv:1,fr:true}),
 ...VS.slice(0,16).map((v,i)=>gapw('Schreibe die Form für he / she / it (simple present).',`She … : ${v} → She {0}`,[[s3(v)]],S3WHY(v),{lv:i<6?1:2,must:i===0})),
 seg('Ergänze das Verb im simple present.',[],[['He … football.','plays','','',['plays','play','playing']],['She … TV.','watches','','',['watch','watches','watching']],['He … hard.','tries','','',['trying','try','tries']],['She … to school.','goes','','',['go','goes','going']],['Lily … English.','studies','','',['studying','study','studies']],['He … at home.','stays','','',['stays','stay','staying']],['Ty … his bike.','fixes','','',['fixing','fixes','fix']],['She … bread.','buys','','',['buys','buying','buy']]],'Bei he, she, it oder einem einzelnen Namen braucht das Verb im simple present die Endung -s oder -es.',{lv:2}),
 gapw('Setze das Verb richtig ein.','Karam {0} (go) to school by bus, but his sisters {1} (walk).',[['goes'],['walk']],'Karam = he → goes · his sisters = they → walk.',{lv:2}),
 gapw('Setze das Verb richtig ein.','My mum {0} (have) a shower in the morning and my dad {1} (have) a bath in the evening.',[['has'],['has']],'have → <b>has</b> bei he / she / it.',{lv:2}),
 gapw('Setze das Verb richtig ein.','Lily {0} (study) English and she {1} (enjoy) it.',[['studies'],['enjoys']],'study → studies · enjoy (Vokal + y) → enjoys.',{lv:3}),
 wr('Übersetze: <b>Sie schaut jeden Abend fern.</b>',B('She watches TV every evening.','She watches TV every night.'),'she → watch<b>es</b>.',{lv:2}),
 wr('Übersetze: <b>Er geht nach der Schule nach Hause.</b>',B('He goes home after school.'),'he → go<b>es</b>.',{lv:2}),
]},
/* 2 – Verneinung */
{id:'verneinung',kind:'Regel',icon:'🚫',title:'Verneinung: don’t und doesn’t',sub:'I don’t like fish. · She doesn’t like fish.',lv:1,
html:card('don’t oder doesn’t + Grundform','🚫','<p>Im simple present verneinst du mit <b>don’t</b> (do not) oder <b>doesn’t</b> (does not) <b>+ Grundform</b>. Das <b>-s</b> wandert dabei zu <b>does</b> – das Verb bleibt <b>ohne -s</b>.</p>'+TQ([['I / you / we / they','don’t','play','I <b>don’t</b> play football.'],['he / she / it','doesn’t','play','Ty <b>doesn’t</b> play football.']],['Person','Hilfsverb','Grundform','Beispiel']))
 +attn(`<ul><li><s>He doesn’t plays.</s> → ${F('He doesn’t play.')}</li><li><s>She don’t like it.</s> → ${F('She doesn’t like it.')}</li><li><s>I not like fish.</s> → ${F('I don’t like fish.')}</li></ul>`),
ex:[
 mc('Welcher Satz ist richtig?',['Lily doesn’t watch TV in the morning.','Lily don’t watch TV in the morning.','Lily doesn’t watches TV in the morning.','Lily not watch TV in the morning.'],'she → <b>doesn’t</b> + Grundform.',{lv:1,fr:true,must:true}),
 mc('Welcher Satz ist richtig?',['We don’t go to school on Sundays.','We doesn’t go to school on Sundays.','We don’t goes to school on Sundays.','We no go to school on Sundays.'],'we → <b>don’t</b> + Grundform.',{lv:1,fr:true}),
 ...pickN(R,10,3).map((r,i)=>wr(`Verneine den Satz: <i>${stm(r)}</i>`,B(neg(r),neg(r).replace('doesn’t','does not').replace('don’t','do not')),`${is3(r[0])?'he / she / it → <b>doesn’t</b>':'I / you / we / they → <b>don’t</b>'} + Grundform <b>${r[1]}</b> (ohne -s).`,{lv:i<4?2:3,must:i===0})),
 ...pickN(R,6,9).map(r=>gap('Wähle: don’t oder doesn’t?',`${cap(r[0])} {0} ${r[1]} ${r[2]}.`,[is3(r[0])?['doesn’t','don’t','isn’t']:['don’t','doesn’t','isn’t']],`${r[0]} = ${pron(r[0])} → <b>${is3(r[0])?'doesn’t':'don’t'}</b>.`,{lv:1})),
 gapw('Verneine mit der richtigen Form.','My cat {0} (not / like) fish. My friends {1} (not / like) cats either.',[['doesn’t like','does not like'],['don’t like','do not like']],'my cat = it → doesn’t like · my friends = they → don’t like.',{lv:3}),
 wr('Übersetze: <b>Ich schaue abends nicht fern.</b>',B('I don’t watch TV in the evening.','I don’t watch TV in the evenings.','I don’t watch TV at night.'),'I → <b>don’t</b> watch.',{lv:2}),
 wr('Übersetze: <b>Er isst keinen Fisch.</b>',B('He doesn’t eat fish.'),'he → <b>doesn’t</b> eat (ohne -s).',{lv:2}),
 wr('Übersetze: <b>Wir haben samstags keine Schule.</b>',B('We don’t have school on Saturdays.','We don’t have school on Saturday.'),'we → <b>don’t</b> have.',{lv:2}),
]},
/* 3 – Fragen und Kurzantworten */
{id:'fragen',kind:'Regel ★★',icon:'❓',title:'Fragen mit Do / Does und Kurzantworten',sub:'Does Ty play football? – Yes, he does. / No, he doesn’t.',lv:2,
html:card('Do oder Does an den Anfang','❓','<p>Im simple present fragst du mit <b>Do</b> (I / you / we / they) oder <b>Does</b> (he / she / it) <b>+ Subjekt + Grundform</b>. Das Verb hat in der Frage <b>kein -s</b>.</p>'+TQ([['Do','you','play','football on Saturdays?','Yes, I <b>do</b>. / No, I <b>don’t</b>.'],['Does','Ty','play','football on Saturdays?','Yes, he <b>does</b>. / No, he <b>doesn’t</b>.']],['Hilfsverb','Subjekt','Grundform','Rest','Kurzantwort']))
 +card('Kurzantwort = Yes / No + Pronomen + do / does','✋','<p>In der Kurzantwort wiederholst du <b>nicht das Verb</b>, nur das Hilfsverb. Aus dem Namen wird ein Pronomen: Ty → <b>he</b>, Lily → <b>she</b>, the girls → <b>they</b>, you and I → <b>we</b>.</p>')
 +attn(`<ul><li><s>You like pizza?</s> → ${F('Do you like pizza?')}</li><li><s>Does she likes pizza?</s> → ${F('Does she like pizza?')}</li><li><s>Yes, she likes.</s> → ${F('Yes, she does.')}</li></ul>`),
ex:[
 mc('Welche Frage ist richtig?',['Does Ty play football on Saturdays?','Do Ty play football on Saturdays?','Does Ty plays football on Saturdays?','Ty does play football on Saturdays?'],'Ty = he → <b>Does</b> + Grundform <b>play</b>.',{lv:1,fr:true,must:true}),
 mc('Welche Frage ist richtig?',['Do your friends live near you?','Does your friends live near you?','Do your friends lives near you?','Your friends do live near you?'],'your friends = they → <b>Do</b> + Grundform.',{lv:1,fr:true}),
 ...pickN(RQ,10,5).map((r,i)=>wr(`Mach eine Frage daraus: <i>${stm(r)}</i>`,B(que(r)),`${is3(r[0])?'<b>Does</b>':'<b>Do</b>'} ${r[0]} <b>${r[1]}</b> …? (Verb ohne -s)`,{lv:i<4?2:3,must:i===0})),
 ...pickN(RQ,5,11).map(r=>wr(`Antworte mit <b>Ja</b> (Kurzantwort): <i>${que(r)}</i>`,B(shortYes(r)),`${r[0]} = ${qpr(r[0])} → <b>${shortYes(r)}</b>`,{lv:2})),
 ...pickN(RQ,5,13).map(r=>wr(`Antworte mit <b>Nein</b> (Kurzantwort): <i>${que(r)}</i>`,B(shortNo(r)),`${r[0]} = ${qpr(r[0])} → <b>${shortNo(r)}</b>`,{lv:2})),
 seg('Welche Kurzantwort passt?',[],[['Does Lily like pizza? ✓','Yes, she does.','','',['Yes, she does.','Yes, she do.','Yes, she likes.']],['Do you play tennis? ✗','No, I don’t.','','',['No, I don’t.','No, I doesn’t.','No, I not.']],['Do the girls swim? ✓','Yes, they do.','','',['Yes, they do.','Yes, they does.','Yes, they swim.']],['Does my cat sleep a lot? ✗','No, it doesn’t.','','',['No, it doesn’t.','No, he doesn’t.','No, it don’t.']]],'Kurzantwort = Yes / No + Pronomen + do / does (don’t / doesn’t).',{lv:2}),
 gap('Do oder Does?','{0} your brother like football? – Yes, he {1}.',[['Does','Do','Is'],['does','do','likes']],'your brother = he → <b>Does</b> … – Yes, he <b>does</b>.',{lv:2}),
 gap('Do oder Does?','{0} you and your friends play football? – Yes, we {1}.',[['Do','Does','Are'],['do','does','play']],'you and your friends = we → <b>Do</b> … – Yes, we <b>do</b>.',{lv:2}),
]},
/* 4 – Fragewörter */
{id:'fragewoerter',kind:'Regel',icon:'🔎',title:'Fragewörter: What time …? Where …? Why …?',sub:'What time do you get up on weekdays?',lv:2,
html:card('Fragewort + do / does + Subjekt + Grundform','🔎','<p>Mit einem Fragewort stellst du <b>offene</b> Fragen. Das Fragewort steht <b>ganz vorne</b>, dann kommt wieder <b>do / does</b>:</p>'+TQ([['What time','do','you','get up on weekdays?','I get up at seven o’clock.'],['Where','does','Lily','eat lunch?','She eats lunch in the canteen.'],['Why','do','you','study English?','Because I want to travel.']],['Fragewort','do / does','Subjekt','Rest','Antwort']))
 +card('Wichtige Fragewörter','🗂️',TQ([['What … ?','Was?'],['What time … ?','Um wie viel Uhr?'],['Where … ?','Wo? Wohin?'],['When … ?','Wann?'],['Why … ?','Warum?'],['Who … ?','Wer? Wen?'],['How … ?','Wie?'],['How often … ?','Wie oft?']],['Englisch','Deutsch']))
 +tip('Auf <b>Why</b>-Fragen antwortest du meistens mit <b>Because …</b> (weil …).','💡'),
ex:[
 mt('Was gehört zusammen?',[['What time …?','Um wie viel Uhr …?'],['Where …?','Wo / Wohin …?'],['Why …?','Warum …?'],['How often …?','Wie oft …?'],['Who …?','Wer / Wen …?']],'Fragewörter sicher kennen.',{lv:1}),
 gap('Wähle das passende Fragewort.','{0} do you eat lunch? – In the canteen.',[['Where','When','Why']],'Ort → <b>Where</b>.',{lv:1}),
 gap('Wähle das passende Fragewort.','{0} do you get up on weekdays? – At half past six.',[['What time','Where','Who']],'Uhrzeit → <b>What time</b>.',{lv:1}),
 gap('Wähle das passende Fragewort.','{0} do you study English? – Because I want to travel.',[['Why','What','How often']],'Grund (Because …) → <b>Why</b>.',{lv:1}),
 gap('Wähle das passende Fragewort.','{0} do you go shopping? – Twice a week.',[['How often','Where','Who']],'„zweimal pro Woche“ → <b>How often</b>.',{lv:2}),
 gap('Wähle das passende Fragewort.','{0} does Ty relax in the evenings? – He listens to music.',[['How','Why','Where']],'Art und Weise → <b>How</b>.',{lv:2}),
 mc('Welche Frage ist richtig?',['What time do you get up on weekdays?','What time you get up on weekdays?','What time does you get up on weekdays?','What time do you gets up on weekdays?'],'Fragewort + <b>do</b> + you + Grundform.',{lv:2,fr:true,must:true}),
 mc('Welche Frage ist richtig?',['Where does Lily eat lunch?','Where do Lily eat lunch?','Where does Lily eats lunch?','Where Lily eats lunch?'],'Fragewort + <b>does</b> + Lily + Grundform <b>eat</b>.',{lv:2,fr:true}),
 ord('Bilde die Frage.',['What','do','you','do','on','weekends','?'],'What do you do on weekends?',[],{lv:2}),
 ord('Bilde die Frage.',['Where','do','you','go','shopping','?'],'Where do you go shopping?',[],{lv:2}),
 ord('Bilde die Frage.',['What','TV','programmes','do','you','watch','?'],'What TV programmes do you watch?',[['What','TV','programs','do','you','watch','?']],{lv:2}),
 ord('Bilde die Frage.',['Why','does','Karam','study','English','?'],'Why does Karam study English?',[],{lv:2}),
 ord('Bilde die Frage.',['How','do','you','relax','in','the','evenings','?'],'How do you relax in the evenings?',[],{lv:3}),
 wr('Stell die Frage: <i>Du willst wissen, was Ruby am Wochenende macht.</i>',B('What does Ruby do at the weekend?','What does Ruby do on weekends?','What does Ruby do at weekends?','What does she do at the weekend?'),'What + <b>does</b> + Ruby + <b>do</b> …?',{lv:3}),
 wr('Stell die Frage: <i>Du fragst, wo Ty einkaufen geht.</i>',B('Where does Ty go shopping?','Where does he go shopping?'),'Where + <b>does</b> + Ty + <b>go</b> …?',{lv:3}),
 wr('Stell die Frage: <i>Du fragst, welche Bücher oder Zeitschriften jemand liest.</i>',B('What books or magazines do you read?'),'What books or magazines + <b>do</b> you <b>read</b>?',{lv:3}),
]},
/* 5 – Antworten über sich selbst */
{id:'antworten',kind:'Training',icon:'💬',title:'Antworten über dich selbst',sub:'I usually … · I never … · Because …',lv:2,
html:card('Gute Antworten auf Fragen über dich','💬','<p>Antworte immer mit einem <b>ganzen Satz</b> im simple present. Mit <b>Häufigkeitswörtern</b> sagst du, wie oft: <b>always, usually, often, sometimes, never</b> – sie stehen <b>vor</b> dem Verb: <i>I <b>usually</b> get up at seven.</i></p>'+TQ([['What time do you get up on weekdays?','I get up at half past six.'],['Where do you eat lunch?','I eat lunch in the canteen.'],['What do you do on weekends?','I usually play football with my friends.'],['How do you relax in the evenings?','I listen to music or read a book.']],['Frage','Antwort'])),
ex:[
 mc('Welche Antwort passt? <i>What time do you get up on weekdays?</i>',['I get up at seven o’clock.','I got up at seven o’clock yesterday.','I’m getting up now.','I go to school by bus.'],'Frage nach der Uhrzeit, Gewohnheit → simple present: I get up at …',{lv:1,must:true}),
 mc('Welche Antwort passt? <i>Where do you eat lunch?</i>',['In the canteen.','At half past twelve.','Because I’m hungry.','Pizza.'],'Where → Ort: <b>In the canteen.</b>',{lv:1}),
 mc('Welche Antwort passt? <i>Why do you study English?</i>',['Because I want to talk to people from other countries.','At school.','Every day.','English is a language.'],'Why → <b>Because …</b>',{lv:1}),
 mc('Welche Antwort passt? <i>What TV programmes do you watch?</i>',['I watch cartoons and football matches.','I watched a film yesterday.','I am watching TV now.','I like the sofa.'],'Gewohnheit → simple present.',{lv:1}),
 mc('Welche Antwort passt? <i>How do you relax in the evenings?</i>',['I read a book or listen to music.','At home.','Yes, I do.','Because I’m tired.'],'How … → Art und Weise.',{lv:2}),
 mc('Welche Antwort passt? <i>Where do you go shopping?</i>',['I go shopping in the town centre.','I went shopping yesterday.','I’m going shopping tomorrow.','I like shopping.'],'Gewohnheit + Ort.',{lv:2}),
 wr('Antworte auf die Frage <i>What time do you get up on weekdays?</i> – du stehst um sieben Uhr auf.',B('I get up at seven o’clock.','I get up at seven.','I get up at 7 o’clock.','I get up at 7.','I usually get up at seven o’clock.','I usually get up at seven.','I get up at 7:00.','I get up at 7.00.'),'I <b>get up</b> at seven o’clock.',{lv:2}),
 wr('Antworte auf die Frage <i>Where do you eat lunch?</i> – du isst in der Kantine.',B('I eat lunch in the canteen.','I eat in the canteen.','I usually eat lunch in the canteen.','I have lunch in the canteen.'),'I <b>eat</b> lunch in the canteen.',{lv:2}),
 wr('Antworte auf die Frage <i>What do you do on weekends?</i> – du spielst Fußball mit Freunden.',B('I play football with my friends.','I usually play football with my friends.','On weekends I play football with my friends.','I play football with friends.'),'I <b>play</b> football with my friends.',{lv:2}),
 wr('Antworte auf die Frage <i>Why do you study English?</i> – weil du nach London reisen willst.',B('Because I want to travel to London.','Because I want to go to London.','Because I want to visit London.'),'<b>Because</b> I want to travel to London.',{lv:3}),
 wr('Antworte auf die Frage <i>Do you read books?</i> – nein, aber du liest Comics.',B('No, I don’t, but I read comics.','No, I don’t. I read comics.','No, I don’t, but I read comic books.','No, I don’t. I read comic books.'),'No, I <b>don’t</b>, but I <b>read</b> comics.',{lv:3}),
 gap('Wo steht das Häufigkeitswort?','I {0} watch TV in the morning.',[['never','don’t','not']],'never = nie, vor dem Verb.',{lv:1}),
 ord('Bilde den Satz.',['I','usually','get','up','at','seven','o’clock','.'],'I usually get up at seven o’clock.',[],{lv:2}),
 ord('Bilde den Satz.',['Ty','often','plays','football','on','Saturdays','.'],'Ty often plays football on Saturdays.',[],{lv:2}),
]},
/* 6 – Spiele */
{id:'spiel',kind:'Spiel',icon:'🎮',title:'Spiele: Do-oder-Does-Blitz & Chat-Interview',sub:'Verb-Memory · Do / Does · Interview mit Sam',lv:1,openHtml:true,
html:'<div class="wg" data-wg="race-dodoes" style="--c:#0f766e"></div><div class="wg" data-wg="race-s3" style="--c:#0f766e"></div><div class="wg" data-wg="mem-s3" style="--c:#0f766e"></div><div class="wg" data-wg="chat-sam" style="--c:#0f766e"></div>',
ex:[seg('Schnell-Check',['Do','Does'],[['… you like fish?','Do'],['… she like fish?','Does'],['… they play?','Do']],'he / she / it → Does · sonst Do.')]},
/* 7 – Fehlerdetektiv */
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv',sub:'He play · She don’t · Does he likes · You like pizza?',lv:2,
html:attn(`<ul><li><s>He play football.</s> → ${F('He plays football.')}</li><li><s>She don’t like it.</s> → ${F('She doesn’t like it.')}</li><li><s>Does he likes pizza?</s> → ${F('Does he like pizza?')}</li><li><s>You like pizza?</s> → ${F('Do you like pizza?')}</li><li><s>Yes, he likes.</s> → ${F('Yes, he does.')}</li></ul>`,'Die häufigsten Fehler'),
ex:[
 det('Finde den Fehler.','Ty [play|plays] football every Saturday.','he → <b>plays</b>.',{lv:1,must:true}),
 det('Finde den Fehler.','My sister [don’t|doesn’t] like spiders.','she → <b>doesn’t</b>.',{lv:1}),
 det('Finde den Fehler.','Does Lily [likes|like] pizza?','Does + <b>Grundform</b>.',{lv:2}),
 det('Finde den Fehler.','[You like|Do you like] London?','Frage: <b>Do</b> you like …?',{lv:2}),
 det('Finde den Fehler.','Does Karam play tennis? – Yes, he [plays|does].','Kurzantwort: <b>Yes, he does.</b>',{lv:2}),
 det('Finde den Fehler.','He doesn’t [goes|go] to school on Sundays.','doesn’t + Grundform.',{lv:2}),
 det('Finde den Fehler.','My parents [works|work] in London.','my parents = they → <b>work</b>.',{lv:2}),
 det('Finde die zwei Fehler.','Lily [don’t|doesn’t] like football. She [play|plays] tennis.','she → doesn’t like · plays.',{lv:3}),
 wr('Verbessere: <i>Does she studys English?</i>',B('Does she study English?'),'Does + Grundform <b>study</b>.',{lv:2}),
 wr('Verbessere: <i>Where you eat lunch?</i>',B('Where do you eat lunch?'),'Where + <b>do</b> + you + eat.',{lv:2}),
]},
/* 8 – Hören */
{id:'hoeren',kind:'Hören',icon:'🎧',title:'Hören: Fragen und Kurzantworten',sub:'Welche Antwort passt?',lv:2,
html:hoer('Achte auf <b>Do / Does</b> am Anfang und auf das Hilfsverb in der Kurzantwort.'),
ex:[
 mc('Hör zu: Welche Kurzantwort passt?',['Yes, she does.','Yes, she is.','Yes, she do.','Yes, he does.'],'🔊 «Does Ruby play the guitar?» → <b>Yes, she does.</b>',{au:'Does Ruby play the guitar?',say:false,lv:1}),
 mc('Hör zu: Welche Kurzantwort passt?',['No, I don’t.','No, I’m not.','No, I doesn’t.','No, I didn’t.'],'🔊 «Do you eat fish?» → <b>No, I don’t.</b>',{au:'Do you eat fish?',say:false,lv:1}),
 mc('Hör zu: Wann steht Karam auf?',['um halb sieben','um sieben','um acht','um halb acht'],'«I get up at half past six.»',{au:[['Ty','What time do you get up on weekdays, Karam?'],['Karam','I get up at half past six.']],lv:2}),
 mc('Hör zu: Wo isst Lily zu Mittag?',['in der Kantine','zu Hause','im Park','im Café'],'«I eat lunch in the canteen.»',{au:[['Ruby','Where do you eat lunch, Lily?'],['Lily','I eat lunch in the canteen with my friends.']],lv:2}),
 gapw('Hör zu und ergänze.','What {0} you do on weekends? – I play {1} with my friends.',[['do'],['football']],'do · football.',{au:[['Ty','What do you do on weekends?'],['Karam','I play football with my friends.']],lv:2}),
]},
];
window.TEST_EX=[
 gapw('Setze das simple present ein.','Lily {0} (watch) TV every evening.',[['watches']],'watch → watches',{ref:'regel-s',tag:'3. Person -s'}),
 wr('Verneine: <i>Ty plays football on Sundays.</i>',B('Ty doesn’t play football on Sundays.','Ty does not play football on Sundays.'),'doesn’t + Grundform',{ref:'verneinung',tag:'Verneinung'}),
 wr('Mach eine Frage daraus: <i>Karam goes to school by bus.</i>',B('Does Karam go to school by bus?','Does he go to school by bus?'),'Does + go',{ref:'fragen',tag:'Frage'}),
 wr('Antworte (✓): <i>Do your friends live in London?</i>',B('Yes, they do.'),'Yes, they do.',{ref:'fragen',tag:'Kurzantwort'}),
 wr('Antworte (✗): <i>Does my cat like fish?</i>',B('No, it doesn’t.','No, he doesn’t.'),'No, it doesn’t.',{ref:'fragen',tag:'Kurzantwort'}),
 gap('Wähle das Fragewort.','{0} do you get up on weekdays? – At seven.',[['What time','Where','Why']],'What time',{ref:'fragewoerter',tag:'Fragewort'}),
 ord('Bilde die Frage.',['Where','does','Ruby','eat','lunch','?'],'Where does Ruby eat lunch?',[],{ref:'fragewoerter',tag:'Frage'}),
 det('Finde den Fehler.','She [don’t|doesn’t] like football.','she → doesn’t',{ref:'fehler'}),
 wr('Antworte auf die Frage <i>Why do you study English?</i> – weil du gern reist.',B('Because I like travelling.','Because I like to travel.','Because I love travelling.','Because I like traveling.','Because I want to travel.'),'Because …',{ref:'antworten',tag:'Antwort'}),
];
window.TEST_EX.forEach(e=>{e.sec='Teil 1 · simple present';});
H.setRun({'regel-s':6,verneinung:6,fragen:9,fragewoerter:6,antworten:5,spiel:1,fehler:5,hoeren:3},{test:[0,3]});
window.WGAMES=Object.assign(window.WGAMES||{},{
'race-dodoes':{type:'race',ic:'❓',t:'Do-oder-Does-Blitz',secs:60,sub:'Wie fängt die Frage an?',q:'Wähle den Anfang:',opts:['Do','Does'],items:RQ.map(r=>({p:`… ${r[0]} ${r[1]} ${r[2]}?`,a:is3(r[0])?'Does':'Do',why:`${r[0]} = ${pron(r[0])} → ${is3(r[0])?'Does':'Do'}`}))},
'race-s3':{type:'race',ic:'⚡',t:'-s-Blitz: Welche Form stimmt?',secs:60,sub:'Welche Form passt im simple present zu he, she oder it?',items:VS.map(v=>({q:`<b>${v}</b> → He / she / it …`,p:v+' → ?',a:s3(v),o:[v,ing(v)],why:S3WHY(v).replace(/<[^>]+>/g,''),say:s3(v)}))},
'mem-s3':{type:'memory',ic:'🃏',t:'Memory: Grundform ↔ he / she / it',n:6,sub:'Finde die Paare: Grundform ↔ Form mit -s.',pairs:VS.map(v=>[v,s3(v)])},
'chat-sam':{type:'chat',ic:'💬',t:'Chat-Interview mit Sam',partner:'Sam',sub:'Sam ist neu in deiner Klasse und fragt dich aus. Wähle immer die richtige Frage oder Antwort. Gezählt wird der <b>erste</b> Versuch.',steps:[
 {them:'Hi! I’m Sam. I’m new at this school.'},
 {task:'Frag Sam, ob er gern Fußball spielt.',opts:['Do you like football?','Does you like football?','You like football?'],why:'you → <b>Do</b> you like …?'},
 {them:'Yes, I do. I play football every Saturday.'},
 {task:'Frag Sam, wo er zu Mittag isst.',opts:['Where do you eat lunch?','Where you eat lunch?','Where does you eat lunch?'],why:'Where + <b>do</b> + you + Grundform.'},
 {them:'I eat in the canteen. And you?',opts:['I eat in the canteen, too.','I eats in the canteen, too.','I am eat in the canteen, too.'],why:'I → Grundform <b>eat</b> (ohne -s).'},
 {task:'Frag Sam, ob seine Schwester auch Fußball spielt.',opts:['Does your sister play football?','Do your sister play football?','Does your sister plays football?'],why:'your sister = she → <b>Does</b> + Grundform <b>play</b>.'},
 {them:'No, she doesn’t. She plays the guitar.'},
 {task:'Frag Sam, warum er Englisch lernt.',opts:['Why do you study English?','Why you study English?','Why does you study English?'],why:'Why + <b>do</b> + you + study.'},
 {them:'Because I want to travel to London!'},
 {them:'Do you watch TV in the evenings?',opts:['No, I don’t. I read a book.','No, I doesn’t. I read a book.','No, I not. I read a book.'],why:'Kurzantwort: <b>No, I don’t.</b>'}]}
});
H.setIntro({
_lesson:{t:'simple present',was:'Das simple present sagt, was du <b>regelmäßig</b> tust oder was <b>immer</b> gilt.',warum:'Fragen, Kurzantworten und Verneinungen im simple present sind in jeder Englischarbeit dabei.',
 schritte:['he / she / it → Verb + -s','Verneinung: don’t / doesn’t + Grundform','Frage: Do / Does + Subjekt + Grundform','Kurzantwort: Yes, I do. / No, she doesn’t.'],
 bsp:[['What time do you get up on weekdays? – I get up at seven.','Um wie viel Uhr stehst du an Schultagen auf? – Ich stehe um sieben auf.','Ty'],['Does Ty play football? – No, he doesn’t.','Spielt Ty Fußball? – Nein.',''],['Lily doesn’t like spiders.','Lily mag keine Spinnen.','']],
 merk:'he / she / it → s · doesn’t + Grundform · Does + Grundform',
 fallen:[['He play football.','He plays football.','-s nicht vergessen.'],['Does she likes it?','Does she like it?','nach does: Grundform.']]},
'regel-s':{rule:'he / she / it + Verb-s: plays · watches · tries · goes · has',t:'das -s',was:'Bei he / she / it bekommt das Verb ein -s.',schritte:[[V.b('Ty','s'),'er'],[V.b('plays','v'),'Verb + s']],bsp:[['Ty plays football on Saturdays.','Ty spielt samstags Fußball.','Ty']],merk:'he, she, it – das s muss mit!',fallen:[['He play.','He plays.','-s!'],['She watchs.','She watches.','ch → es']]},
verneinung:{rule:'don’t / doesn’t + Grundform',t:'Verneinung',was:'Mit don’t / doesn’t verneinst du im simple present.',schritte:[[V.b('doesn’t','v'),'Hilfsverb'],[V.b('play','v'),'Grundform (ohne -s)']],bsp:[['Lily doesn’t like spiders.','Lily mag keine Spinnen.','']],merk:'doesn’t + Grundform',fallen:[['She doesn’t likes.','She doesn’t like.','Grundform.']]},
fragen:{rule:'Do / Does + Subjekt + Grundform? – Yes, I do. / No, he doesn’t.',t:'Fragen und Kurzantworten',was:'So fragst du und antwortest kurz.',schritte:[[V.b('Does','v'),'Do / Does'],[V.b('Ty','s'),'Subjekt'],[V.b('play','v'),'Grundform']],bsp:[['Does Ty play football? – Yes, he does.','Spielt Ty Fußball? – Ja.','']],merk:'Kurzantwort: Pronomen + do / does',fallen:[['You like pizza?','Do you like pizza?','Do fehlt.'],['Yes, he plays.','Yes, he does.','Kurzantwort.']]},
fragewoerter:{rule:'Fragewort + do / does + Subjekt + Grundform',t:'Fragewörter',was:'What, where, when, why, who, how, what time, how often.',schritte:[[E('🔎'),'Fragewort'],[V.b('do / does','v'),'Hilfsverb'],[V.b('you','s'),'Subjekt'],[V.b('get up','v'),'Grundform']],bsp:[['What time do you get up on weekdays?','Um wie viel Uhr stehst du an Schultagen auf?','Ty']],merk:'Fragewort + do / does + Grundform',fallen:[['Where you eat lunch?','Where do you eat lunch?','do fehlt.']]},
antworten:{rule:'Ganze Sätze im simple present · always, usually, often, sometimes, never vor dem Verb',t:'Antworten',was:'Gute Antworten über dich selbst.',schritte:['Frage lesen','Zeitform erkennen','ganzen Satz schreiben'],merk:'Why? → Because …'},
spiel:{rule:'Do-oder-Does-Blitz · -s-Blitz · Memory · Chat',t:'Spiele',was:'Vier Spiele zum simple present.',schritte:['Start','spielen','Rekord knacken 🏆'],merk:'Do / Does blitzschnell'},
fehler:{rule:'plays · doesn’t · Does + Grundform · Do you …? · Yes, he does.',t:'Fehlerdetektiv',was:'Typische Fehler finden.',schritte:['lesen','Fehler antippen','prüfen'],merk:'Hilfsverb statt Vollverb in der Kurzantwort'},
hoeren:{rule:'Do / Does am Anfang · Hilfsverb in der Kurzantwort',t:'Hören',was:'Fragen und Antworten hören.',schritte:[[E('🔊'),'anhören'],[E('✅'),'antworten']],merk:'Genau auf Do / Does hören!'}
});
window.CT2&&window.CT2.fix();
