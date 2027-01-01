/* Lektion: Zeitformen-Mix – simple present, present progressive, going to future, simple past (Class Test 2 · 29.11.2026) */
const {F,merk,attn,tip,hoer,card,spk,reveal}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det,mul}=X;
const {tf,tap}=GX;const B=BX;
const E=e=>`<span class="big-ic">${e}</span>`;
window.LESSON={slug:'ct2-zeiten',title:'Zeitformen-Mix: present, progressive, going to',kicker:'Class Test 2 · Grammar G1 + G2',fr:'Ty usually walks · He is running now · He is going to play · He played',icon:'⏳',color:'#7c3aed',testN:8,
 intro:'Die vier Zeitformen der Arbeit im Vergleich: <b>simple present</b> (immer, oft), <b>present progressive</b> (gerade jetzt), <b>going to future</b> (Pläne, Vorhersagen) und <b>simple past</b> (abgeschlossen). Mit Signalwörtern findest du die richtige Zeit.'};
const TL='<div class="ct2-tl"><div class="past"><b>simple past</b><small>yesterday · last week · ago</small><i>Ty played football.</i></div><div class="pres"><b>simple present</b><small>every day · usually · often</small><i>Ty plays football.</i></div><div class="prog"><b>present progressive</b><small>now · at the moment · Look!</small><i>Ty is playing football.</i></div><div class="fut"><b>going to future</b><small>tomorrow · next week · tonight</small><i>Ty is going to play football.</i></div></div>';
const TQ=(rows,h)=>`<table class="t"><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((c,i)=>`<td>${i===0?`<b>${c}</b>`:c}</td>`).join('')}</tr>`).join('')}</table>`;
const ZT=['simple present','present progressive','going to future','simple past'];
/* Zeiten-Sortieren: Satz → Zeitform */
const ZS=[['Ty walks to school every day.',0],['Look! Ty is running for the bus.',1],['Ty is going to visit the Tower next week.',2],['Ty walked to school yesterday.',3],['Lily often takes the Tube.',0],['Lily is taking photos at the moment.',1],['Lily is going to meet her family at City Hall.',2],['Lily met her family two days ago.',3],
 ['We usually have lunch at one.',0],['Listen! The guide is talking about the Tower.',1],['We are going to have a picnic tomorrow.',2],['We had a picnic last Sunday.',3],['Karam never eats fish.',0],['Karam is eating a sandwich now.',1],['Karam isn’t going to eat fish tonight.',2],['Karam didn’t eat fish last night.',3],
 ['Does Ruby like London?',0],['Is Ruby sleeping?',1],['Is Ruby going to come?',2],['Did Ruby come?',3],['Look at those clouds! It’s going to rain.',2],['It rains a lot in London in November.',0],['It is raining right now.',1],['It rained all day yesterday.',3]];
window.CHAPTERS=[
/* 1 – simple present */
{id:'present',kind:'Wiederholung',icon:'🔁',title:'simple present: immer, oft, nie',sub:'Ty usually walks to school. · Does he …? · He doesn’t …',lv:1,
html:card('Gewohnheiten und Fakten','🔁','<p>Das <b>simple present</b> benutzt du für Dinge, die <b>regelmäßig</b> passieren oder <b>immer</b> stimmen. Signalwörter: <b>always, usually, often, sometimes, never, every day, on Mondays</b>.</p>'+TQ([['I / you / we / they','play','don’t play','Do you play …?'],['he / she / it','play<b>s</b> · watch<b>es</b> · tr<b>ies</b>','<b>doesn’t</b> play','<b>Does</b> he play …?']],['Person','✓','✗','Frage']))
 +merk('he, she, it – das s muss mit!','<ul><li>normal: play<b>s</b>, walk<b>s</b></li><li>nach s, sh, ch, x, o: watch<b>es</b>, go<b>es</b>, do<b>es</b></li><li>Konsonant + y: tr<b>ies</b>, stud<b>ies</b> · aber: play<b>s</b></li><li>have → <b>has</b></li></ul>')
 +attn(`Nach <b>doesn’t</b> und <b>does</b> kein -s mehr: <s>He doesn’t plays.</s> → ${F('He doesn’t play.')}`),
ex:[
 gapw('Setze das simple present ein.','Ty {0} (walk) to school every day.',[['walks']],'he / she / it → <b>-s</b>.',{lv:1,must:true}),
 gapw('Setze das simple present ein.','Lily {0} (watch) TV in the evening.',[['watches']],'nach ch → <b>-es</b>.',{lv:1}),
 gapw('Setze das simple present ein.','Karam {0} (try) to be on time.',[['tries']],'Konsonant + y → <b>-ies</b>.',{lv:1}),
 gapw('Setze das simple present ein.','Ruby {0} (play) the guitar.',[['plays']],'Vokal + y → nur <b>-s</b>.',{lv:1}),
 gapw('Setze das simple present ein.','My parents {0} (go) to work by bus.',[['go']],'they → <b>kein -s</b>.',{lv:1}),
 gapw('Setze das simple present ein.','Sherlock {0} (have) a big bed.',[['has']],'have → <b>has</b>.',{lv:1}),
 gapw('Setze das simple present ein.','Mrs Kwan {0} (go) shopping on Saturdays.',[['goes']],'go → <b>goes</b>.',{lv:2}),
 gapw('Verneine.','Ty {0} (not / like) fish.',[['doesn’t like','does not like']],'he → <b>doesn’t</b> + Grundform.',{lv:2}),
 gapw('Verneine.','We {0} (not / have) school on Sundays.',[['don’t have','do not have']],'we → <b>don’t</b> + Grundform.',{lv:2}),
 mc('Welcher Satz ist richtig?',['He doesn’t play football.','He doesn’t plays football.','He don’t play football.','He not plays football.'],'<b>doesn’t</b> + Grundform – das s steckt schon in does.',{lv:1,fr:true}),
 mc('Welche Frage ist richtig?',['Does Lily like London?','Do Lily like London?','Does Lily likes London?','Lily likes London?'],'<b>Does</b> + Lily + Grundform <b>like</b>.',{lv:1,fr:true}),
 gap('Do oder Does?','{0} your friends live in London?',[['Do','Does','Are']],'your friends = they → <b>Do</b>.',{lv:1}),
 wr('Bilde eine Frage: <i>Ty / take / the bus</i>',B('Does Ty take the bus?','Does he take the bus?'),'<b>Does</b> + Ty + take …?',{lv:2}),
 wr('Übersetze: <b>Er geht nie ins Kino.</b>',B('He never goes to the cinema.'),'never steht <b>vor</b> dem Verb · goes mit -es.',{lv:3}),
]},
/* 2 – present progressive */
{id:'progressive',kind:'Wiederholung',icon:'🎬',title:'present progressive: gerade jetzt',sub:'Look! Ty is running for the bus.',lv:1,
html:card('Was passiert gerade?','🎬','<p>Das <b>present progressive</b> benutzt du für Handlungen, die <b>genau jetzt</b> passieren. Signalwörter: <b>now, right now, at the moment, Look!, Listen!</b></p>'+TQ([['I','am / ’m','playing','I’m not playing.','Am I playing?'],['he / she / it','is / ’s','playing','She isn’t playing.','Is she playing?'],['you / we / they','are / ’re','playing','They aren’t playing.','Are they playing?']],['Person','be','-ing','✗','Frage']))
 +merk('-ing richtig schreiben','<ul><li>normal: play → play<b>ing</b></li><li>stummes -e fällt weg: make → ma<b>king</b>, take → ta<b>king</b></li><li>kurzer Vokal + Konsonant: swim → swi<b>mming</b>, run → ru<b>nning</b>, sit → si<b>tting</b></li><li>-ie → -y: lie → l<b>ying</b></li></ul>')
 +attn(`Ohne <b>be</b> geht es nicht: <s>Ty running.</s> → ${F('Ty is running.')}`),
ex:[
 gapw('Setze das present progressive ein.','Look! Ty {0} (run) for the bus.',[['is running','’s running']],'is + ru<b>nn</b>ing (Konsonant verdoppeln).',{lv:1,must:true}),
 gapw('Setze das present progressive ein.','Listen! The guide {0} (talk) about the Tower.',[['is talking','’s talking']],'is + talk<b>ing</b>.',{lv:1}),
 gapw('Setze das present progressive ein.','I {0} (write) a postcard at the moment.',[['am writing','’m writing']],'am + wri<b>ting</b> (stummes -e fällt weg).',{lv:1}),
 gapw('Setze das present progressive ein.','The girls {0} (sit) on the bus now.',[['are sitting','’re sitting']],'are + si<b>tt</b>ing.',{lv:1}),
 gapw('Setze das present progressive ein.','We {0} (have) lunch right now.',[['are having','’re having']],'are + hav<b>ing</b>.',{lv:2}),
 gapw('Setze das present progressive ein.','Sherlock {0} (lie) on the sofa.',[['is lying','’s lying']],'lie → l<b>ying</b>.',{lv:2}),
 seg('Welche Form passt im present progressive?',[],[['Ty is … in the lake.','swimming','','',['swimming','swim','swims']],['I am … lunch.','making','','',['making','make','made']],['They are … football.','playing','','',['playing','play','plays']],['We are … in London.','shopping','','',['shopping','shop','shopped']],['Lily is … a photo.','taking','','',['taking','takes','take']]],'Im present progressive folgt auf am, is oder are die -ing-Form.',{lv:2}),
 mc('Welcher Satz ist richtig?',['Ty is taking photos.','Ty taking photos.','Ty is take photos.','Ty are taking photos.'],'is + <b>taking</b> (stummes -e fällt weg).',{lv:1,fr:true}),
 gapw('Verneine.','Lily {0} (not / sleep). She’s reading.',[['isn’t sleeping','is not sleeping','’s not sleeping']],'<b>isn’t</b> + sleeping.',{lv:2}),
 wr('Bilde eine Frage: <i>you / listen / to me</i>',B('Are you listening to me?'),'<b>Are</b> you listen<b>ing</b> …?',{lv:2}),
 wr('Bilde eine Frage: <i>what / Karam / do / now</i>',B('What is Karam doing now?','What’s Karam doing now?'),'What + <b>is</b> + Karam + do<b>ing</b>?',{lv:3}),
 wr('Übersetze: <b>Wir warten gerade auf den Bus.</b>',B('We are waiting for the bus.','We are waiting for the bus now.','We are waiting for the bus at the moment.','We are waiting for the bus right now.'),'we <b>are</b> wait<b>ing</b> for …',{lv:3}),
]},
/* 3 – present vs progressive */
{id:'vergleich',kind:'Vergleich ★★',icon:'⚖️',title:'simple present oder progressive?',sub:'usually ↔ now',lv:2,
html:card('Immer oder gerade?','⚖️',TQ([['simple present','<b>immer, regelmäßig</b>','always, usually, often, sometimes, never, every …','Ty usually <b>walks</b> to school.'],['present progressive','<b>gerade jetzt</b>','now, at the moment, Look!, Listen!','Today he <b>is taking</b> the bus.']],['Zeitform','wann?','Signalwörter','Beispiel']))
 +tip('Verben wie <b>like, love, hate, want, know, need, understand</b> stehen fast nie im progressive: <s>I’m liking London.</s> → '+F('I like London.'),'💡'),
ex:[
 gap('Wähle die richtige Form.','Ty usually {0} to school, but today he {1} the bus.',[['walks','is walking','walk'],['is taking','takes','taking']],'usually → simple present · today (jetzt, anders als sonst) → progressive.',{lv:2,must:true}),
 gap('Wähle die richtige Form.','Look! Sherlock {0} in the garden.',[['is playing','plays','play']],'Look! → <b>progressive</b>.',{lv:1}),
 gap('Wähle die richtige Form.','Sherlock {0} in the garden every morning.',[['plays','is playing','playing']],'every morning → <b>simple present</b>.',{lv:1}),
 gap('Wähle die richtige Form.','Be quiet! The baby {0}.',[['is sleeping','sleeps','sleep']],'Be quiet! → passiert gerade → <b>progressive</b>.',{lv:2}),
 gap('Wähle die richtige Form.','Lily {0} London. It’s her favourite city.',[['loves','is loving','love']],'love → kein progressive → <b>loves</b>.',{lv:2}),
 gap('Wähle die richtige Form.','I {0} what you mean.',[['know','am knowing','knows']],'know → kein progressive.',{lv:2}),
 gap('Wähle die richtige Form.','What {0} you {1} at the moment? – A book about London.',[['are','do','does'],['reading','read','reads']],'at the moment → <b>are</b> you <b>reading</b>?',{lv:2}),
 gap('Wähle die richtige Form.','How often {0} Karam {1} football?',[['does','is','do'],['play','playing','plays']],'How often → Gewohnheit → <b>does</b> Karam <b>play</b>?',{lv:3}),
 seg('simple present oder progressive?',['simple present','present progressive'],[['every Sunday','simple present'],['at the moment','present progressive'],['usually','simple present'],['Listen!','present progressive'],['never','simple present'],['right now','present progressive'],['often','simple present'],['Look!','present progressive']],'Gewohnheit → simple present · gerade jetzt → progressive.',{lv:1}),
 gapw('Setze die richtige Form ein.','Ruby often {0} (wear) jeans, but today she {1} (wear) a dress.',[['wears'],['is wearing','’s wearing']],'often → wears · today → is wearing.',{lv:3}),
 gapw('Setze die richtige Form ein.','Mr Eaton {0} (not / work) on Saturdays. Now he {1} (watch) a match.',[['doesn’t work','does not work'],['is watching','’s watching']],'on Saturdays → doesn’t work · now → is watching.',{lv:3}),
 wr('Übersetze: <b>Normalerweise trinkt Ty Wasser, aber jetzt trinkt er Tee.</b>',B('Ty usually drinks water, but now he is drinking tea.','Usually Ty drinks water, but now he is drinking tea.'),'usually → drinks · now → is drinking.',{lv:3}),
]},
/* 4 – going to: Form */
{id:'goingto',kind:'Regel',icon:'🗓️',title:'going to future: die Form',sub:'Mr Eaton is going to join the friends on their London tour.',lv:1,
html:card('be + going to + Grundform','🗓️','<p>Das <b>going to future</b> bildest du aus einer Form von <b>be (am / is / are)</b> + <b>going to</b> + <b>Grundform</b> des Verbs.</p>'+GV.plan('Mr Eaton','is','join','the friends on their London tour.')+TQ([['Aussage','Mr Eaton is going to join the friends on their London tour.<br>They’re going to meet Lily and her family at City Hall.'],['Verneinung','Lily isn’t going to see her friends on Saturday.'],['Frage + Kurzantwort','Are you going to go to London tomorrow, Ty? – Yes, I am. / No, I’m not.'],['Fragewort','What are you going to do tomorrow, Ty?<br>Why is Mrs Kwan going to use her wheelchair all day?']],['','Beispiele']))
 +attn(`<ul><li><s>Ty going to play.</s> → ${F('Ty is going to play.')} (be fehlt)</li><li><s>Ty is going to plays.</s> → ${F('Ty is going to play.')} (Grundform)</li><li><s>Are you going to go? – Yes, I going.</s> → ${F('Yes, I am.')}</li></ul>`),
ex:[
 gap('Ergänze am / is / are.','Mr Eaton {0} going to join the tour.',[['is','are','am']],'Mr Eaton = he → <b>is</b>.',{lv:1,fr:true}),
 gap('Ergänze am / is / are.','They {0} going to meet Lily at City Hall.',[['are','is','am']],'they → <b>are</b>.',{lv:1}),
 gap('Ergänze am / is / are.','I {0} going to buy a souvenir.',[['am','is','are']],'I → <b>am</b>.',{lv:1}),
 gapw('Setze going to ein.','Ty {0} (visit) the Tower tomorrow.',[['is going to visit','’s going to visit']],'is + going to + <b>visit</b>.',{lv:1,must:true}),
 gapw('Setze going to ein.','We {0} (take) the Tube.',[['are going to take','’re going to take']],'are + going to + take.',{lv:1}),
 gapw('Setze going to ein.','I {0} (have) a party!',[['am going to have','’m going to have']],'am + going to + have.',{lv:1}),
 gapw('Setze going to ein (verneint).','Lily {0} (see) her friends on Saturday.',[['isn’t going to see','is not going to see','’s not going to see']],'<b>isn’t</b> going to see.',{lv:2}),
 gapw('Setze going to ein (verneint).','My parents {0} (come) with us.',[['aren’t going to come','are not going to come','’re not going to come']],'<b>aren’t</b> going to come.',{lv:2}),
 mc('Welcher Satz ist richtig?',['Ty is going to play football.','Ty going to play football.','Ty is going to plays football.','Ty is go to play football.'],'is + going to + <b>Grundform</b>.',{lv:1,fr:true}),
 mc('<i>Are you going to go to London tomorrow?</i> – ✓',['Yes, I am.','Yes, I do.','Yes, I going.','Yes, I’m.'],'Kurzantwort mit be: <b>Yes, I am.</b> (nie „Yes, I’m.“)',{lv:2,fr:true}),
 mc('<i>Is Karam going to come?</i> – ✗',['No, he isn’t.','No, he doesn’t.','No, he isn’t going.','No, he not.'],'<b>No, he isn’t.</b>',{lv:2,fr:true}),
 ord('Bilde die Frage.',['What','are','you','going','to','do','tomorrow',',','Ty','?'],'What + are + you + going to + do …?',[],{lv:2}),
 ord('Bilde die Frage.',['Why','is','Mrs Kwan','going','to','use','her','wheelchair','?'],'Why + is + Mrs Kwan + going to + use …?',[],{lv:3}),
 wr('Bilde eine Frage: <i>you / going to / visit / Buckingham Palace</i>',B('Are you going to visit Buckingham Palace?'),'<b>Are</b> you going to visit …?',{lv:2}),
 wr('Bilde eine Frage: <i>where / Lily / going to / meet / her family</i>',B('Where is Lily going to meet her family?','Where’s Lily going to meet her family?'),'Where + <b>is</b> + Lily + going to + meet …?',{lv:3}),
 wr('Übersetze: <b>Wir werden morgen eine Bootsfahrt machen.</b> (Plan)',B('We are going to go on a boat trip tomorrow.','We are going to take a boat trip tomorrow.','We are going to do a boat trip tomorrow.','Tomorrow we are going to go on a boat trip.','Tomorrow we are going to take a boat trip.'),'Plan → <b>are going to</b> + go on / take a boat trip.',{lv:3}),
]},
/* 5 – going to: Verwendung */
{id:'goingto-use',kind:'Regel ★★',icon:'🔮',title:'going to: Pläne und Anzeichen',sub:'I’m going to have a party! · Look at the clouds – it’s going to rain.',lv:2,
html:card('Wann benutzt du going to?','🔮',TQ([['📝 Plan / Absicht','Du hast dich schon <b>entschieden</b>.','Everyone is out – I’m going to have a party in the house today!'],['👀 Anzeichen','Du <b>siehst jetzt</b> schon, was passieren wird.','Look at those clouds! It’s going to rain.<br>Our tour of London is going to be fun.']],['wofür?','Erklärung','Beispiel']))
 +tip('Signalwörter für die Zukunft: <b>tomorrow, tonight, next week / month / year, this weekend, soon, on Saturday, in 2030</b>.','🗓️'),
ex:[
 seg('Plan oder Anzeichen?',['Plan','Anzeichen'],[['I’m going to have a party today.','Plan'],['Look at the clouds! It’s going to rain.','Anzeichen'],['We’re going to visit Gran next week.','Plan'],['Be careful! You’re going to fall!','Anzeichen'],['Ty is going to join the football club.','Plan'],['The bus is late. We’re going to miss the film!','Anzeichen']],'Entscheidung → Plan · Man sieht es kommen → Anzeichen.',{lv:2}),
 mc('Was sagst du? Du siehst dunkle Wolken.',['It’s going to rain.','It rains.','It’s raining yesterday.','It rained.'],'Anzeichen → <b>going to</b>.',{lv:2}),
 mc('Was sagst du? Du hast beschlossen, Ty zu besuchen.',['I’m going to visit Ty.','I visit Ty yesterday.','I’m visiting Ty every day.','I visited Ty tomorrow.'],'Plan → <b>I’m going to visit</b>.',{lv:2}),
 gapw('Was wird passieren? Benutze going to.','Ruby is very tired. She {0} (go) to bed early.',[['is going to go','’s going to go']],'Anzeichen → is going to go.',{lv:2,must:true}),
 gapw('Was wird passieren? Benutze going to.','Look at Karam’s face! He {0} (be) angry.',[['is going to be','’s going to be']],'is going to <b>be</b>.',{lv:2}),
 gapw('Was wird passieren? Benutze going to.','Our tour of London {0} (be) fun.',[['is going to be','’s going to be']],'is going to be fun.',{lv:2}),
 tap('Tippe alle <b>Signalwörter</b> für die Zukunft an.','Next week Ty is going to visit his gran , and tonight he is going to pack .',[0,1,11],'<b>Next week</b> · <b>tonight</b>.',{lv:1}),
 mt('Was gehört zusammen?',[['tomorrow','morgen'],['tonight','heute Abend'],['next week','nächste Woche'],['soon','bald'],['this weekend','dieses Wochenende']],'Signalwörter für going to.',{lv:1}),
 wr('Schreib einen Plan mit going to: <i>Lily / buy / a London bus / for her brother</i>',B('Lily is going to buy a London bus for her brother.','She is going to buy a London bus for her brother.'),'Lily <b>is going to buy</b> …',{lv:3}),
 wr('Was sagt Sherlock? <i>Everyone is out – I / have / a party / in the house / today!</i>',B('Everyone is out – I’m going to have a party in the house today!','I’m going to have a party in the house today!','Everyone is out. I’m going to have a party in the house today!'),'I<b>’m going to have</b> a party …',{lv:3}),
]},
/* 6 – Signalwörter */
{id:'signal',kind:'Training',icon:'🚦',title:'Signalwörter: Welche Zeit?',sub:'yesterday · every day · now · tomorrow',lv:1,
html:TL+tip('Erst das <b>Signalwort</b> suchen, dann die Zeit wählen, dann die Form bilden.','🚦'),
ex:[
 seg('Welche Zeit passt zum Signalwort?',ZT,[['yesterday','simple past'],['every day','simple present'],['at the moment','present progressive'],['tomorrow','going to future'],['last week','simple past'],['usually','simple present'],['Look!','present progressive'],['next year','going to future'],['two days ago','simple past'],['never','simple present'],['right now','present progressive'],['tonight','going to future']],'past: yesterday, last, ago · present: every, usually, never · progressive: now, Look! · going to: tomorrow, next, tonight.',{lv:1,must:true}),
 seg('Welche Zeitform ist das?',ZT,ZS.slice(0,8).map(r=>[r[0],ZT[r[1]]]),'Schau auf be + -ing, be + going to, -s / Grundform, -ed / unregelmäßig.',{lv:2}),
 seg('Welche Zeitform ist das?',ZT,ZS.slice(8,16).map(r=>[r[0],ZT[r[1]]]),'Schau auf die Form und die Signalwörter.',{lv:2}),
 seg('Welche Zeitform ist das?',ZT,ZS.slice(16).map(r=>[r[0],ZT[r[1]]]),'Fragen: Does → present · Is …-ing → progressive · Is … going to → future · Did → past.',{lv:3}),
 tap('Tippe alle <b>Signalwörter</b> an.','Ty usually plays football , but at the moment he is sleeping .',[1,6,7,8],'<b>usually</b> → simple present · <b>at the moment</b> → progressive.',{lv:2}),
]},
/* 7 – Mix */
{id:'mix',kind:'Training ★★★',icon:'🧩',title:'Training: Alle Zeiten gemischt',sub:'wie in der Arbeit: Verb in Klammern richtig einsetzen',lv:3,
html:tip('In der Arbeit kommt oft ein <b>Lückentext mit Verben in Klammern</b>. So gehst du vor: <b>1.</b> Signalwort suchen. <b>2.</b> Zeit wählen. <b>3.</b> Person prüfen (he/she/it → -s / is / was). <b>4.</b> Bei Verneinung und Frage: Hilfsverb!','🧩'),
ex:[
 gapw('Setze die richtige Zeitform ein.','Yesterday Ty {0} (go) to Camden Market.',[['went']],'Yesterday → simple past: go → <b>went</b>.',{lv:2,must:true}),
 gapw('Setze die richtige Zeitform ein.','Ty {0} (go) to school by bus every day.',[['goes']],'every day → simple present: <b>goes</b>.',{lv:2}),
 gapw('Setze die richtige Zeitform ein.','Look! Ty {0} (go) into the shop.',[['is going','’s going']],'Look! → progressive: <b>is going</b>.',{lv:2}),
 gapw('Setze die richtige Zeitform ein.','Tomorrow Ty {0} (go) to the zoo.',[['is going to go','’s going to go']],'Tomorrow (Plan) → <b>is going to go</b>.',{lv:2,must:true}),
 gapw('Setze die richtige Zeitform ein.','Last weekend we {0} (not / visit) the museum.',[['didn’t visit','did not visit']],'Last weekend + Verneinung → <b>didn’t visit</b>.',{lv:2}),
 gapw('Setze die richtige Zeitform ein.','Lily {0} (not / like) spiders.',[['doesn’t like','does not like']],'Fakt, she → <b>doesn’t like</b>.',{lv:2}),
 gapw('Setze die richtige Zeitform ein.','Listen! Somebody {0} (sing).',[['is singing','’s singing']],'Listen! → <b>is singing</b>.',{lv:2}),
 gapw('Setze die richtige Zeitform ein.','Next summer my family {0} (travel) to Scotland.',[['is going to travel','’s going to travel']],'Next summer → <b>is going to travel</b>.',{lv:2}),
 gapw('Setze die richtige Zeitform ein.','Two weeks ago Karam {0} (be) ill.',[['was']],'ago → <b>was</b>.',{lv:2}),
 gapw('Setze die richtige Zeitform ein.','{0} you {1} (see) the King last summer?',[['Did'],['see']],'Frage im past: <b>Did</b> you <b>see</b>?',{lv:3}),
 gapw('Setze die richtige Zeitform ein.','{0} Ruby {1} (like) pizza? – Yes, she does.',[['Does'],['like']],'Kurzantwort „she does“ → simple present: <b>Does</b> Ruby <b>like</b>?',{lv:3}),
 gapw('Setze die richtige Zeitform ein.','What {0} you {1} (do) right now?',[['are'],['doing']],'right now → <b>are</b> you <b>doing</b>?',{lv:3}),
 gapw('Setze die richtige Zeitform ein.','What {0} you {1} (do) this weekend? – I’m going to visit my gran.',[['are'],['going to do']],'Plan → What <b>are</b> you <b>going to do</b>?',{lv:3}),
 gapw('Lückentext: Ty schreibt.','Hi Arjen! Last Saturday we {0} (visit) the Tower. Now I {1} (sit) on a bus. I {2} (love) London! Tomorrow we {3} (see) a musical.',[['visited'],['am sitting','’m sitting'],['love'],['are going to see','’re going to see']],'Last Saturday → past · Now → progressive · love → simple present · Tomorrow → going to.',{lv:3,must:true}),
 gapw('Lückentext: Lily schreibt.','Every morning I {0} (take) the bus. But yesterday I {1} (walk). Look, it {2} (rain) again! I think I {3} (stay) at home tonight.',[['take'],['walked'],['is raining','’s raining'],['am going to stay','’m going to stay']],'Every morning → take · yesterday → walked · Look → is raining · tonight → am going to stay.',{lv:3}),
 wr('Übersetze: <b>Gestern hat Karam Fußball gespielt.</b>',B('Yesterday Karam played football.','Karam played football yesterday.'),'Yesterday → <b>played</b>.',{lv:2}),
 wr('Übersetze: <b>Morgen wird Karam Fußball spielen.</b> (Plan)',B('Tomorrow Karam is going to play football.','Karam is going to play football tomorrow.'),'Plan → <b>is going to play</b>.',{lv:2}),
 wr('Übersetze: <b>Karam spielt gerade Fußball.</b>',B('Karam is playing football.','Karam is playing football now.','Karam is playing football at the moment.','Karam is playing football right now.'),'gerade → <b>is playing</b>.',{lv:2}),
 wr('Übersetze: <b>Karam spielt jeden Freitag Fußball.</b>',B('Karam plays football every Friday.','Every Friday Karam plays football.'),'jeden Freitag → <b>plays</b>.',{lv:2}),
]},
/* 8 – Spiele */
{id:'spiel',kind:'Spiel',icon:'🎮',title:'Spiele: Zeiten-Sortieren & Formen-Blitz',sub:'Welche Zeit? · Welche Form passt?',lv:1,openHtml:true,
html:'<div class="wg" data-wg="race-zeit" style="--c:#7c3aed"></div><div class="wg" data-wg="race-form" style="--c:#7c3aed"></div><div class="wg" data-wg="mem-signal" style="--c:#7c3aed"></div>',
ex:[
 seg('Schnell-Check',ZT,[['Ty is going to swim.','going to future'],['Ty swims.','simple present'],['Ty is swimming.','present progressive'],['Ty swam.','simple past']],'going to · -s · be + -ing · past.'),
]},
/* 9 – Fehlerdetektiv */
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv',sub:'Ty going to … · He is play … · He don’t …',lv:2,
html:attn(`<ul><li><s>Ty going to play.</s> → ${F('Ty is going to play.')}</li><li><s>He is play.</s> → ${F('He is playing.')}</li><li><s>He don’t like it.</s> → ${F('He doesn’t like it.')}</li><li><s>I’m liking it.</s> → ${F('I like it.')}</li><li><s>Yesterday I am going …</s> → ${F('Yesterday I went …')}</li></ul>`,'Die häufigsten Fehler'),
ex:[
 det('Finde den Fehler.','Tomorrow Ty [going|is going] to visit the Tower.','going to braucht <b>be</b>: is going to.',{lv:2,must:true}),
 det('Finde den Fehler.','Look! The dog [run|is running] after a squirrel.','Look! → <b>is running</b>.',{lv:2}),
 det('Finde den Fehler.','My brother [don’t|doesn’t] like football.','he → <b>doesn’t</b>.',{lv:2}),
 det('Finde den Fehler.','Lily [is knowing|knows] the way.','know → kein progressive.',{lv:3}),
 det('Finde den Fehler.','Last week we [are going|went] to the cinema.','Last week → <b>went</b>.',{lv:2}),
 det('Finde den Fehler.','Are you going to [came|come] tomorrow?','going to + <b>Grundform</b>.',{lv:2}),
 det('Finde die zwei Fehler.','Every day Ty [walk|walks] to school, but today he [take|is taking] the bus.','every day → walks · today → is taking.',{lv:3}),
 wr('Verbessere: <i>Ruby is going to buys a cap.</i>',B('Ruby is going to buy a cap.'),'going to + <b>buy</b>.',{lv:2}),
 wr('Verbessere: <i>Karam is swiming.</i>',B('Karam is swimming.'),'swim → swi<b>mm</b>ing.',{lv:2}),
]},
/* 10 – Hören */
{id:'hoeren',kind:'Hören',icon:'🎧',title:'Hören: Welche Zeit hörst du?',sub:'Hör genau auf die Verbform',lv:2,
html:hoer('Achte auf kleine Wörter: <b>is … -ing</b>, <b>going to</b>, <b>did / -ed</b>, <b>-s</b>.'),
ex:[
 mc('Hör zu: Welche Zeitform?',ZT,'🔊 «Ty is going to visit the Tower.» → going to future.',{au:'Ty is going to visit the Tower.',say:false,a:2,lv:1}),
 mc('Hör zu: Welche Zeitform?',ZT,'🔊 «Lily is waiting for the bus.» → present progressive.',{au:'Lily is waiting for the bus.',say:false,a:1,lv:1}),
 mc('Hör zu: Welche Zeitform?',ZT,'🔊 «We visited the museum.» → simple past.',{au:'We visited the museum.',say:false,a:3,lv:1}),
 mc('Hör zu: Welche Zeitform?',ZT,'🔊 «Karam plays football on Mondays.» → simple present.',{au:'Karam plays football on Mondays.',say:false,a:0,lv:1}),
 mc('Hör zu: Was macht Ruby am Samstag?',['Sie besucht ihre Oma.','Sie geht ins Kino.','Sie spielt Fußball.','Sie bleibt zu Hause.'],'«I’m going to visit my gran.»',{au:[['Lily','What are you going to do on Saturday, Ruby?'],['Ruby','I’m going to visit my gran. She lives in Brighton.']],lv:2}),
 mc('Hör zu: Was macht Ty gerade?',['Er macht Hausaufgaben.','Er spielt Fußball.','Er schläft.','Er isst.'],'«I’m doing my homework.»',{au:[['Karam','Hi Ty! Are you coming to the park?'],['Ty','Sorry, not now. I’m doing my homework.']],lv:2}),
 gapw('Hör zu und ergänze.','We {0} {1} {2} the London Eye tomorrow.',[['are'],['going to'],['visit']],'We are going to visit …',{au:'We are going to visit the London Eye tomorrow.',lv:2}),
]},
];
/* mc mit a-Index: richtige Option nach vorne holen (die Engine mischt die Optionen) */
window.CHAPTERS.forEach(c=>c.ex.forEach(e=>{if(e.type==='mc'&&typeof e.a==='number'&&e.o){const o=e.o.slice();const r=o.splice(e.a,1)[0];e.o=[r].concat(o);delete e.a;}}));
window.TEST_EX=[
 gapw('Setze das simple present ein.','Lily {0} (watch) TV every evening.',[['watches']],'watches',{ref:'present',tag:'simple present'}),
 gapw('Setze das present progressive ein.','Look! Ty {0} (swim) in the lake.',[['is swimming','’s swimming']],'is swimming',{ref:'progressive',tag:'progressive'}),
 gap('Wähle.','Karam usually {0} the bus, but today he {1}.',[['takes','is taking','take'],['is walking','walks','walking']],'usually → takes · today → is walking',{ref:'vergleich',tag:'Vergleich'}),
 gapw('Setze going to ein.','We {0} (meet) Lily at City Hall.',[['are going to meet','’re going to meet']],'are going to meet',{ref:'goingto',tag:'going to'}),
 wr('Bilde eine Frage: <i>what / you / going to / do / tomorrow</i>',B('What are you going to do tomorrow?'),'What are you going to do tomorrow?',{ref:'goingto',tag:'going-to-Frage'}),
 mc('Du siehst dunkle Wolken. Was sagst du?',['It’s going to rain.','It rains.','It rained.','It’s rain.'],'Anzeichen → going to',{ref:'goingto-use'}),
 gapw('Setze die richtige Zeitform ein.','Two days ago Ruby {0} (buy) a cap.',[['bought']],'ago → bought',{ref:'mix',tag:'Mix'}),
 gapw('Setze die richtige Zeitform ein.','Next week Ruby {0} (buy) a jacket.',[['is going to buy','’s going to buy']],'Next week → is going to buy',{ref:'mix',tag:'Mix'}),
 det('Finde den Fehler.','He [don’t|doesn’t] play tennis.','he → doesn’t',{ref:'fehler'}),
];
window.TEST_EX.forEach(e=>{e.sec='B · Grammar';});
H.setRun({present:3,progressive:3,vergleich:4,goingto:5,'goingto-use':3,signal:2,mix:5,spiel:1,fehler:3,hoeren:2},{test:[1,3]});
window.WGAMES=Object.assign(window.WGAMES||{},{
'race-zeit':{type:'race',ic:'⏳',t:'Zeiten-Sortieren',secs:75,sub:'Welche Zeitform steckt im Satz? So schnell du kannst!',q:'Welche Zeitform?',opts:ZT,items:ZS.map(r=>({p:r[0],a:ZT[r[1]],say:r[0],why:['-s / Gewohnheit','be + -ing / jetzt','be + going to / Plan','-ed / unregelmäßig / did'][r[1]]}))},
'race-form':{type:'race',ic:'⚡',t:'Formen-Blitz',secs:60,sub:'Welche Verbform passt in die Lücke?',q:'Wähle die richtige Form:',items:[
 {p:'Look! Ty ___ for the bus.',a:'is running',o:['runs','run']},{p:'Ty ___ to school every day.',a:'walks',o:['is walking','walk']},{p:'Tomorrow Ty ___ the Tower.',a:'is going to visit',o:['visits','visited']},{p:'Yesterday Ty ___ a film.',a:'watched',o:['watches','is watching']},
 {p:'Listen! The girls ___.',a:'are singing',o:['sing','sings']},{p:'Lily ___ London.',a:'loves',o:['is loving','love']},{p:'Next week we ___ Gran.',a:'are going to visit',o:['visit','visited']},{p:'Last week we ___ Gran.',a:'visited',o:['visit','are visiting']},
 {p:'Karam ___ like fish.',a:'doesn’t',o:['don’t','isn’t']},{p:'___ you going to come?',a:'Are',o:['Do','Did']},{p:'___ you see the King?',a:'Did',o:['Were','Are']},{p:'___ Ruby like pizza?',a:'Does',o:['Do','Is']},
 {p:'It’s cloudy. It ___ rain.',a:'is going to',o:['is going','going to']},{p:'I ___ my homework at the moment.',a:'am doing',o:['do','did']},{p:'Two days ago it ___ a lot.',a:'rained',o:['rains','is raining']},{p:'Sherlock usually ___ on the sofa.',a:'sleeps',o:['is sleeping','sleep']},
 {p:'We ___ going to take the bus.',a:'aren’t',o:['don’t','doesn’t']},{p:'Look! He ___ a photo.',a:'is taking',o:['is take','takes']}]},
'mem-signal':{type:'memory',ic:'🃏',t:'Memory: Signalwörter',n:6,sub:'Finde die Paare: Signalwort ↔ Deutsch.',pairs:[['yesterday','gestern'],['two days ago','vor zwei Tagen'],['last week','letzte Woche'],['every day','jeden Tag'],['usually','normalerweise'],['often','oft'],['never','nie'],['at the moment','im Moment'],['right now','genau jetzt'],['tomorrow','morgen'],['tonight','heute Abend'],['next year','nächstes Jahr'],['soon','bald'],['sometimes','manchmal']]}
});
H.setIntro({
_lesson:{t:'Vier Zeitformen',was:'Du lernst, wann du welche Zeit benutzt – und wie du sie richtig bildest.',warum:'In der Arbeit werden die Zeiten gemischt abgefragt (G1 + G2).',
 schritte:['simple present: Gewohnheit (-s bei he / she / it)','present progressive: gerade jetzt (am / is / are + -ing)','going to: Plan oder Anzeichen (am / is / are + going to + Grundform)','simple past: abgeschlossen (-ed oder unregelmäßig)'],
 vis:TL,
 bsp:[['Ty usually walks to school.','Ty geht normalerweise zu Fuß zur Schule.','Ty'],['Look! Ty is running for the bus.','Schau! Ty rennt zum Bus.','Ty'],['Mr Eaton is going to join the friends on their London tour.','Mr Eaton wird die Freunde auf ihrer London-Tour begleiten.','Eaton']],
 merk:'Signalwort → Zeit → Person → Form',
 fallen:[['Ty going to play.','Ty is going to play.','be nicht vergessen.'],['He is play.','He is playing.','-ing nicht vergessen.']]},
present:{rule:'Gewohnheit / Fakt → simple present: I play · he plays · he doesn’t play · Does he play?',t:'simple present',was:'Gewohnheiten und Fakten.',warum:'Das s bei he / she / it wird in der Arbeit immer geprüft.',schritte:[[E('🔁'),'Gewohnheit?'],[V.b('he / she / it','s'),'→ -s'],[V.b('doesn’t / does','v'),'→ Grundform']],bsp:[['Ty walks to school every day.','Ty geht jeden Tag zu Fuß zur Schule.','Ty'],['Lily doesn’t like spiders.','Lily mag keine Spinnen.','']],merk:'he, she, it – das s muss mit!',fallen:[['He play.','He plays.','-s!'],['He doesn’t plays.','He doesn’t play.','nach doesn’t kein -s.']]},
progressive:{rule:'Gerade jetzt → am / is / are + -ing',t:'present progressive',was:'Handlungen, die genau jetzt passieren.',warum:'Signalwörter: now, at the moment, Look!, Listen!',schritte:[[V.b('am / is / are','v'),'be'],[V.b('-ing','v'),'Verb + -ing']],bsp:[['Look! Ty is running for the bus.','Schau! Ty rennt zum Bus.','Ty'],['Listen! The guide is talking about the Tower.','Hör mal! Der Guide spricht über den Tower.','Guide']],merk:'be + -ing',fallen:[['Ty running.','Ty is running.','be fehlt.'],['swiming','swimming','verdoppeln.']]},
vergleich:{rule:'usually / every day → simple present · now / Look! → progressive · like, love, know, want → kein progressive',t:'Immer oder gerade?',was:'simple present und progressive unterscheiden.',schritte:[[E('🔁'),'immer / oft → present'],[E('🎬'),'jetzt → progressive'],[E('❤️'),'like, love, know → present']],bsp:[['Ty usually walks to school, but today he is taking the bus.','Ty geht normalerweise zu Fuß, aber heute nimmt er den Bus.','Ty']],merk:'Signalwort entscheidet',fallen:[['I’m liking it.','I like it.','like → kein progressive.']]},
goingto:{rule:'am / is / are + going to + Grundform · Are you going to …? – Yes, I am. / No, I’m not.',t:'going to future',was:'So bildest du das going to future.',warum:'G2 im Buch – und Teil 4 der Arbeit (Writing).',schritte:[[V.b('Mr Eaton','s'),'Wer?'],[V.b('is','v'),'be'],[V.b('going to','v'),'Plan'],[V.b('join','v'),'Grundform']],vis:GV.plan('They','are','meet','Lily and her family at City Hall.'),bsp:[['Lily isn’t going to see her friends on Saturday.','Lily wird ihre Freunde am Samstag nicht sehen.','Lily'],['Are you going to go to London tomorrow, Ty? – Yes, I am.','Fährst du morgen nach London, Ty? – Ja.','Ty']],merk:'be + going to + Grundform',fallen:[['Ty going to play.','Ty is going to play.','be fehlt.'],['Yes, I’m.','Yes, I am.','Kurzantwort mit Langform.']]},
'goingto-use':{rule:'going to → Plan / Absicht · Anzeichen in der Gegenwart',t:'Pläne und Anzeichen',was:'Wofür du going to benutzt.',schritte:[[E('📝'),'Plan: schon entschieden'],[E('👀'),'Anzeichen: man sieht es kommen']],bsp:[['Everyone is out – I’m going to have a party in the house today!','Alle sind weg – ich werde heute eine Party im Haus feiern!','Sherlock'],['Our tour of London is going to be fun.','Unsere London-Tour wird bestimmt lustig.','']],merk:'Plan + Anzeichen → going to'},
signal:{rule:'yesterday / ago / last → past · every / usually → present · now / Look! → progressive · tomorrow / next / tonight → going to',t:'Signalwörter',was:'Signalwörter den Zeitformen zuordnen.',vis:TL,schritte:['Signalwort','Zeitform','Form'],merk:'Erst das Signalwort!'},
mix:{rule:'1. Signalwort · 2. Zeit · 3. Person · 4. Hilfsverb bei Frage / Verneinung',t:'Mix',was:'Verben in Klammern in der richtigen Zeit einsetzen.',schritte:['Signalwort','Zeit','Person','Form'],merk:'Sorgfältig prüfen!'},
spiel:{rule:'Zeiten-Sortieren · Formen-Blitz · Memory: Signalwörter',t:'Spiele',was:'Drei Spiele zu den Zeitformen.',schritte:['Start','spielen','Rekord knacken 🏆'],merk:'Schnell erkennen = sicher in der Arbeit'},
fehler:{rule:'is going to · is running · doesn’t · I like · went',t:'Fehlerdetektiv',was:'Typische Fehler finden.',schritte:['lesen','Fehler antippen','prüfen'],merk:'be + going to · be + -ing'},
hoeren:{rule:'is …-ing · going to · -ed · -s',t:'Hören',was:'Zeitformen am Klang erkennen.',schritte:[[E('🔊'),'anhören'],[E('⏳'),'Zeit wählen']],merk:'Genau auf die Verbform hören!'}
});
window.CT2&&window.CT2.fix();
