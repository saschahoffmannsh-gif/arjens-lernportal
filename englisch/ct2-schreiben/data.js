/* Lektion: Writing – What are we / they going to do? What am I going to do? (Class Test 2 · 29.11.2026) */
const {F,merk,attn,tip,hoer,card,spk,reveal,writer}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det,mul}=X;
const B=BX;
const E=e=>`<span class="big-ic">${e}</span>`;
window.LESSON={slug:'ct2-schreiben',title:'Writing: What are we going to do?',kicker:'Class Test 2 · Teil 4',fr:'What am I going to do? · What are we / they going to do?',icon:'✍️',color:'#be185d',testN:8,
 intro:'Teil 4 der Arbeit: ein kurzer Text über <b>Pläne</b> – <i>What are we / they going to do …? What am I going to do …?</i> Du übst Sätze mit <b>going to</b> bauen, Fragen stellen und beantworten, einen <b>Plan in Sätze</b> verwandeln, <b>Verbindungswörter</b> benutzen – und schreibst drei eigene Texte mit Bausteinen, Checkliste und Musterlösung.'};
const GT='\\b(am|is|are|’m|’s|’re|\'m|\'s|\'re)( not)? going to [a-z]+';
const TIME='\\b(on (monday|tuesday|wednesday|thursday|friday|saturday|sunday)|tomorrow|tonight|next|this (weekend|morning|afternoon|evening|summer)|in the (morning|afternoon|evening|holidays|summer)|at the weekend|at \\d|at (nine|ten|eleven|twelve|one|two|three|four|five|six|seven|eight) )';
const LINK='\\b(first|then|after that|later|finally|in the end|and|but|because)\\b';
const CHK=n=>[['mind. '+n+' Sätze mit am / is / are + going to','\\b(am|is|are|’m|’s|’re|\'m|\'s|\'re)( not)? going to [a-z]+',n],['mind. 3 Zeitangaben (on Saturday, in the morning, at 10 …)',TIME,3],['mind. 3 Verbindungswörter (first, then, after that, finally, because …)',LINK,3],['mind. 1 Verneinung (’m not / isn’t / aren’t going to)','(’m not|\'m not|am not|isn’t|isn\'t|is not|aren’t|aren\'t|are not) going to'],['mind. 1 Frage (…?)','\\?'],['mind. 7 Sätze','SENT',7]];
window.WRITERS={
 weekend:{title:'Mein Text: What am I going to do at the weekend?',who:'Arjen',listen:false,hint:'Tippe Bausteine an oder schreibe selbst. Ersetze die Pläne durch deine eigenen! Die Checkliste hakt automatisch ab, was schon drin ist. Dein Text wird auf diesem Gerät gespeichert.',
  frame:[['Hi! I’m Arjen.','Hallo! Ich bin Arjen.'],['This weekend I’m going to','Dieses Wochenende werde ich'],['On Saturday morning','Am Samstagmorgen'],['First','Zuerst'],['Then','Dann'],['After that','Danach'],['In the afternoon','Am Nachmittag'],['Finally','Zum Schluss'],['play football with my friends.','mit meinen Freunden Fußball spielen.'],['visit my grandparents.','meine Großeltern besuchen.'],['do my homework.','meine Hausaufgaben machen.'],['watch a film.','einen Film schauen.'],['I’m not going to get up early','ich werde nicht früh aufstehen'],['because','weil'],['it’s going to rain.','es wird regnen.'],['What are you going to do at the weekend?','Was machst du am Wochenende?']],
  checks:CHK(4),
  sample:[['Hi! I’m Arjen.','Hallo! Ich bin Arjen.'],['This weekend I’m going to have a lot of fun.','Dieses Wochenende werde ich viel Spaß haben.'],['On Saturday morning I’m not going to get up early because I’m tired.','Am Samstagmorgen werde ich nicht früh aufstehen, weil ich müde bin.'],['First I’m going to have a big breakfast.','Zuerst werde ich ein großes Frühstück essen.'],['Then I’m going to play football with my friends.','Dann werde ich mit meinen Freunden Fußball spielen.'],['In the afternoon my family and I are going to visit my grandparents.','Am Nachmittag werden meine Familie und ich meine Großeltern besuchen.'],['On Sunday it’s going to rain, so I’m going to watch a film.','Am Sonntag wird es regnen, also werde ich einen Film schauen.'],['Finally I’m going to do my homework.','Zum Schluss werde ich meine Hausaufgaben machen.'],['What are you going to do at the weekend?','Was machst du am Wochenende?']]},
 trip:{title:'Mein Text: What are we going to do on our London trip?',who:'Arjen',listen:false,hint:'Schau auf den Plan der Klassenfahrt (oben) und schreibe, was ihr machen werdet. Benutze <b>we are going to</b> und Verbindungswörter.',
  frame:[['Next week our class is going to go to London.','Nächste Woche fährt unsere Klasse nach London.'],['On Monday','Am Montag'],['On Tuesday','Am Dienstag'],['On Wednesday','Am Mittwoch'],['in the morning','am Morgen'],['in the afternoon','am Nachmittag'],['we’re going to','werden wir'],['visit the Tower of London.','den Tower of London besuchen.'],['take a boat on the Thames.','eine Bootsfahrt auf der Themse machen.'],['go on the London Eye.','mit dem London Eye fahren.'],['see Big Ben.','Big Ben sehen.'],['go shopping in Camden.','in Camden einkaufen gehen.'],['We aren’t going to visit Buckingham Palace','Wir werden den Buckingham Palace nicht besuchen'],['because','weil'],['there isn’t enough time.','nicht genug Zeit ist.'],['It’s going to be great!','Es wird toll!']],
  checks:CHK(4),
  sample:[['Next week our class is going to go to London.','Nächste Woche fährt unsere Klasse nach London.'],['On Monday we’re going to take the train to London.','Am Montag fahren wir mit dem Zug nach London.'],['First we’re going to visit the Tower of London, and then we’re going to take a boat on the Thames.','Zuerst besuchen wir den Tower of London, und dann machen wir eine Bootsfahrt auf der Themse.'],['On Tuesday morning we’re going to go on the London Eye.','Am Dienstagmorgen fahren wir mit dem London Eye.'],['After that we’re going to see Big Ben.','Danach sehen wir Big Ben.'],['On Wednesday afternoon we’re going to go shopping in Camden.','Am Mittwochnachmittag gehen wir in Camden einkaufen.'],['We aren’t going to visit Buckingham Palace because there isn’t enough time.','Wir besuchen den Buckingham Palace nicht, weil nicht genug Zeit ist.'],['It’s going to be great!','Es wird toll!'],['What are you going to do in London?','Was wirst du in London machen?']]},
 holidays:{title:'Mein Text: What are they going to do in the holidays?',who:'Arjen',listen:false,hint:'Schreibe über <b>Ty und Lily</b> (Infos oben). Benutze <b>he / she is going to</b> und <b>they are going to</b>.',
  frame:[['In the holidays','In den Ferien'],['Ty is going to','Ty wird'],['Lily is going to','Lily wird'],['They are going to','Sie werden'],['fly to New York.','nach New York fliegen.'],['visit his grandma.','seine Oma besuchen.'],['go to Scotland by train.','mit dem Zug nach Schottland fahren.'],['stay with her aunt.','bei ihrer Tante wohnen.'],['go camping.','zelten gehen.'],['meet at the cinema.','sich im Kino treffen.'],['He isn’t going to','Er wird nicht'],['She isn’t going to','Sie wird nicht'],['First','Zuerst'],['After that','Danach'],['because','weil'],['What are you going to do in the holidays?','Was machst du in den Ferien?']],
  checks:CHK(4),
  sample:[['In the holidays Ty and Lily are going to do a lot of things.','In den Ferien werden Ty und Lily viele Dinge unternehmen.'],['First Ty is going to fly to New York on Saturday.','Zuerst fliegt Ty am Samstag nach New York.'],['He is going to visit his grandma, because he misses her.','Er wird seine Oma besuchen, weil er sie vermisst.'],['He isn’t going to stay for the whole holidays.','Er wird nicht die ganzen Ferien bleiben.'],['Lily is going to go to Scotland by train.','Lily fährt mit dem Zug nach Schottland.'],['She is going to stay with her aunt and go camping.','Sie wird bei ihrer Tante wohnen und zelten gehen.'],['After that they are going to meet at the cinema in London next month.','Danach treffen sie sich nächsten Monat im Kino in London.'],['It’s going to be a great holiday!','Das werden tolle Ferien!'],['What are you going to do in the holidays?','Was machst du in den Ferien?']]}
};
Object.values(window.WRITERS).forEach(W=>{W.hint+=' Der <b>Schreib-Check</b> unter der Checkliste zeigt dir typische going-to-Fehler.';W.sampleNote='🇩🇪 '+W.sample.map(x=>x[1]).join(' ');W.sample=W.sample.map(x=>x[0]);});
const PLAN=`<div class="ct2-plan"><b>🗓️ Class trip to London</b><table class="t"><tr><th></th><th>morning</th><th>afternoon</th></tr><tr><td><b>Monday</b></td><td>🚆 take the train to London</td><td>🏰 visit the Tower of London · ⛴️ boat on the Thames</td></tr><tr><td><b>Tuesday</b></td><td>🎡 go on the London Eye</td><td>🕰️ see Big Ben</td></tr><tr><td><b>Wednesday</b></td><td>🏛️ British Museum</td><td>🛍️ go shopping in Camden</td></tr><tr><td colspan="3">❌ no Buckingham Palace (not enough time)</td></tr></table></div>`;
const HOL=`<div class="ct2-plan"><b>🏖️ Holidays</b><table class="t"><tr><th>Ty</th><th>Lily</th><th>Ty + Lily</th></tr><tr><td>✈️ fly to New York<br>👵 visit his grandma<br>❌ not the whole holidays</td><td>🚆 go to Scotland by train<br>🏡 stay with her aunt<br>⛺ go camping</td><td>🎬 meet at the cinema in London</td></tr></table></div>`;
window.CHAPTERS=[
/* 1 – Aufbau */
{id:'aufbau',kind:'Strategie',icon:'🧭',title:'So schreibst du einen Text über Pläne',sub:'Aufbau · Zeitangaben · Verbindungswörter',lv:1,
html:card('Der Aufbau','🧭','<ol><li><b>Einleitung</b>: Wer? Wann? – <i>This weekend I’m going to …</i> / <i>Next week our class is going to …</i></li><li><b>Hauptteil</b>: Pläne der Reihe nach, mit <b>Zeitangaben</b> (on Saturday, in the morning, at 10 o’clock) und <b>Verbindungswörtern</b> (first, then, after that, finally).</li><li><b>Mehr Farbe</b>: ein Grund (<b>because</b> …), eine Verneinung (<b>I’m not going to</b> …), eine Vorhersage (<b>It’s going to rain</b>).</li><li><b>Schluss</b>: eine Frage oder ein Satz wie <i>It’s going to be great!</i></li></ol>')
 +card('Die Form – immer gleich','🧱',GV.plan('We','are','visit','the Tower.')+'<p><b>I</b> am (’m) · <b>he / she / it</b> is (’s) · <b>we / you / they</b> are (’re) + <b>going to</b> + <b>Grundform</b></p>')
 +card('Verbindungswörter','🔗','<table class="t"><tr><td><b>first</b></td><td>zuerst</td><td><b>then</b></td><td>dann</td></tr><tr><td><b>after that</b></td><td>danach</td><td><b>later</b></td><td>später</td></tr><tr><td><b>finally</b></td><td>zum Schluss</td><td><b>because</b></td><td>weil</td></tr><tr><td><b>and</b></td><td>und</td><td><b>but</b></td><td>aber</td></tr></table>'),
ex:[
 mt('Was gehört zusammen?',[['first','zuerst'],['then','dann'],['after that','danach'],['finally','zum Schluss'],['because','weil']],'Verbindungswörter machen deinen Text besser.',{lv:1,must:true}),
 gap('Wähle das passende Verbindungswort.','{0} we’re going to have breakfast. {1} we’re going to take the bus. {2} we’re going to go home.',[['First','Finally','Because'],['Then','First','But'],['Finally','First','Because']],'First → Then → Finally.',{lv:1}),
 gap('Wähle das passende Wort.','I’m going to stay at home {0} it’s going to rain.',[['because','but','then']],'Grund → <b>because</b>.',{lv:1}),
 gap('Wähle das passende Wort.','Lily is going to go to the park, {0} Ruby isn’t going to come.',[['but','because','first']],'Gegensatz → <b>but</b>.',{lv:2}),
 seg('Was gehört in welchen Teil des Textes?',['Einleitung','Hauptteil','Schluss'],[['This weekend I’m going to have a lot of fun.','Einleitung'],['First I’m going to play football.','Hauptteil'],['After that I’m going to visit Gran.','Hauptteil'],['What are you going to do at the weekend?','Schluss']],'Einleitung → Pläne der Reihe nach → Frage am Schluss.',{lv:1}),
 mul('Welche Wörter sind Zeitangaben? Tippe alle an.',[['on Saturday',1],['in the morning',1],['at 10 o’clock',1],['next week',1],['because',0],['football',0]],'Zeitangaben sagen, <b>wann</b>.',{lv:1}),
]},
/* 2 – Satzbausteine */
{id:'bausteine',kind:'Training',icon:'🧱',title:'Sätze mit going to bauen',sub:'Wer? + am / is / are + going to + Grundform',lv:1,
html:tip('Baue jeden Satz nach dem gleichen Muster: <b>Wer?</b> + <b>am / is / are</b> + <b>going to</b> + <b>Grundform</b> + Rest (wo? wann?).','🧱')+GV.plan('I','am','play','football on Saturday.'),
ex:[
 ord('Bilde den Satz.',['I’m','going','to','play','football','on','Saturday','.'],'I’m going to play football on Saturday.',[],{lv:1,must:true}),
 ord('Bilde den Satz.',['We','are','going','to','visit','the','Tower','tomorrow','.'],'We are going to visit the Tower tomorrow.',[['Tomorrow','we','are','going','to','visit','the','Tower','.']],{lv:1}),
 ord('Bilde den Satz.',['They','aren’t','going','to','take','the','bus','.'],'They aren’t going to take the bus.',[],{lv:1}),
 ord('Bilde den Satz.',['First','Ty','is','going','to','pack','his','bag','.'],'First Ty is going to pack his bag.',[],{lv:2}),
 ord('Bilde die Frage.',['What','are','we','going','to','do','on','Monday','?'],'What are we going to do on Monday?',[],{lv:2}),
 ord('Bilde die Frage.',['What','am','I','going','to','do','in','the','holidays','?'],'What am I going to do in the holidays?',[],{lv:2}),
 ord('Bilde die Frage.',['What','are','they','going','to','do','in','London','?'],'What are they going to do in London?',[],{lv:2}),
 wr('Schreib einen Satz: <i>I / visit / my grandparents / on Sunday</i>',B('I’m going to visit my grandparents on Sunday.','On Sunday I’m going to visit my grandparents.'),'I<b>’m going to visit</b> …',{lv:2}),
 wr('Schreib einen Satz: <i>my sister / not / come / with us</i>',B('My sister isn’t going to come with us.','My sister’s not going to come with us.'),'My sister <b>isn’t going to come</b> …',{lv:2}),
 wr('Schreib einen Satz: <i>we / have / a picnic / in Hyde Park</i>',B('We’re going to have a picnic in Hyde Park.'),'We<b>’re going to have</b> …',{lv:2}),
 wr('Schreib einen Satz: <i>Karam and Ty / watch / a football match / tonight</i>',B('Karam and Ty are going to watch a football match tonight.','Tonight Karam and Ty are going to watch a football match.'),'Karam and Ty <b>are going to watch</b> …',{lv:2}),
 wr('Schreib einen Satz (Vorhersage): <i>Look at the sky! It / rain</i>',B('Look at the sky! It’s going to rain.','It’s going to rain.'),'Anzeichen → It<b>’s going to rain</b>.',{lv:2}),
]},
/* 3 – Fragen und Antworten */
{id:'fragen',kind:'Training ★★',icon:'❓',title:'What are we / they going to do? What am I going to do?',sub:'Fragen stellen und beantworten',lv:2,
html:card('Fragen mit going to','❓','<table class="t"><tr><th>Frage</th><th>Antwort</th></tr><tr><td>What <b>am I</b> going to do on Saturday?</td><td>You<b>’re</b> going to … / I<b>’m</b> going to …</td></tr><tr><td>What <b>are we</b> going to do in London?</td><td>We<b>’re</b> going to visit the Tower.</td></tr><tr><td>What <b>are they</b> going to do tomorrow?</td><td>They<b>’re</b> going to play tennis.</td></tr><tr><td>What <b>is Ty</b> going to do?</td><td>He<b>’s</b> going to pack his bag.</td></tr><tr><td><b>Are</b> you going to come? </td><td>Yes, I <b>am</b>. / No, I<b>’m not</b>.</td></tr></table>')+attn('In der Antwort wechselt die Person: What are <b>you</b> going to do? → <b>I’m</b> going to … · What are <b>we</b> going to do? → <b>We’re</b> going to …'),
ex:[
 gap('Wähle.','What {0} they going to do tomorrow?',[['are','is','am']],'they → <b>are</b>.',{lv:1,must:true}),
 gap('Wähle.','What {0} I going to do in the holidays?',[['am','are','is']],'I → <b>am</b>.',{lv:1}),
 gap('Wähle.','What {0} we going to do on Monday?',[['are','is','am']],'we → <b>are</b>.',{lv:1}),
 gap('Wähle.','What {0} Lily going to do on Saturday?',[['is','are','am']],'Lily = she → <b>is</b>.',{lv:1}),
 wr('Frage: <i>What are you going to do on Saturday?</i> – Antworte: <i>Fußball spielen</i>',B('I’m going to play football.','I’m going to play football on Saturday.','On Saturday I’m going to play football.'),'you → <b>I’m</b> going to play football.',{lv:2}),
 wr('Frage: <i>What are we going to do on Monday?</i> (Plan: 🏰 Tower of London) – Antworte.',B('We’re going to visit the Tower of London.','On Monday we’re going to visit the Tower of London.','We’re going to see the Tower of London.','We’re going to go to the Tower of London.'),'We<b>’re going to visit</b> the Tower of London.',{lv:2}),
 wr('Frage: <i>What are they going to do tonight?</i> (🎬 Kino) – Antworte.',B('They’re going to go to the cinema.','Tonight they’re going to go to the cinema.','They’re going to watch a film.','They’re going to see a film.','They’re going to watch a film at the cinema.','They’re going to see a film at the cinema.'),'They<b>’re going to go</b> to the cinema.',{lv:2}),
 wr('Frage: <i>What is Ty going to do in the holidays?</i> (✈️ New York) – Antworte.',B('He’s going to fly to New York.','Ty is going to fly to New York.','He’s going to go to New York.','Ty is going to go to New York.','In the holidays he’s going to fly to New York.','He’s going to travel to New York.'),'He<b>’s going to fly</b> to New York.',{lv:2}),
 wr('Frage: <i>Are you going to visit Buckingham Palace?</i> – ✗',B('No, we aren’t.','No, I’m not.','No, we’re not.'),'Kurzantwort: <b>No, I’m not.</b> / <b>No, we aren’t.</b>',{lv:2}),
 wr('Stell die Frage: <i>Du willst wissen, was Ruby und Lily morgen machen.</i>',B('What are Ruby and Lily going to do tomorrow?','What are they going to do tomorrow?','What are Lily and Ruby going to do tomorrow?'),'What <b>are</b> Ruby and Lily going to do tomorrow?',{lv:3}),
 wr('Stell die Frage: <i>Du fragst dich selbst, was du am Wochenende machst.</i>',B('What am I going to do at the weekend?','What am I going to do this weekend?'),'What <b>am I</b> going to do …?',{lv:3}),
 wr('Stell die Frage: <i>Du fragst die Klasse, was ihr in London macht.</i>',B('What are we going to do in London?'),'What <b>are we</b> going to do in London?',{lv:3}),
]},
/* 4 – Plan in Sätze */
{id:'planer',kind:'Training ★★★',icon:'🗓️',title:'Vom Plan zum Text',sub:'Class trip to London',lv:3,
html:PLAN+tip('Verwandle jede Zeile des Plans in einen Satz mit <b>we’re going to</b>. Zeitangabe vorne oder hinten.','🗓️'),
ex:[
 wr('Plan → Satz: <b>Monday morning</b>',B('On Monday morning we’re going to take the train to London.','On Monday we’re going to take the train to London.','We’re going to take the train to London on Monday morning.','We’re going to take the train to London on Monday.'),'On Monday morning we<b>’re going to take</b> the train to London.',{lv:2,must:true}),
 wr('Plan → Satz: <b>Monday afternoon</b> (Tower)',B('On Monday afternoon we’re going to visit the Tower of London.','In the afternoon we’re going to visit the Tower of London.','We’re going to visit the Tower of London on Monday afternoon.','On Monday afternoon we’re going to visit the Tower.','In the afternoon we’re going to visit the Tower.'),'… we<b>’re going to visit</b> the Tower of London.',{lv:2}),
 wr('Plan → Satz: <b>Tuesday morning</b>',B('On Tuesday morning we’re going to go on the London Eye.','On Tuesday we’re going to go on the London Eye.','We’re going to go on the London Eye on Tuesday morning.','We’re going to go on the London Eye on Tuesday.'),'… we<b>’re going to go</b> on the London Eye.',{lv:2}),
 wr('Plan → Satz: <b>Tuesday afternoon</b>',B('On Tuesday afternoon we’re going to see Big Ben.','In the afternoon we’re going to see Big Ben.','We’re going to see Big Ben on Tuesday afternoon.'),'… we<b>’re going to see</b> Big Ben.',{lv:2}),
 wr('Plan → Satz: <b>Wednesday afternoon</b>',B('On Wednesday afternoon we’re going to go shopping in Camden.','We’re going to go shopping in Camden on Wednesday afternoon.','In the afternoon we’re going to go shopping in Camden.'),'… we<b>’re going to go shopping</b> in Camden.',{lv:2}),
 wr('Plan → Satz (verneint): <b>❌ Buckingham Palace</b> – mit Grund (because)',B('We aren’t going to visit Buckingham Palace because there isn’t enough time.','We’re not going to visit Buckingham Palace because there isn’t enough time.','We aren’t going to visit Buckingham Palace because we don’t have enough time.','We aren’t going to see Buckingham Palace because there isn’t enough time.'),'We <b>aren’t going to visit</b> … <b>because</b> there isn’t enough time.',{lv:3}),
 gapw('Ergänze den Text zum Plan.','On Wednesday morning we {0} the British Museum. {1} that we’re going to go shopping. It’s going to {2} great!',[['are going to visit','’re going to visit','are going to see','’re going to see','are going to go to','’re going to go to'],['After'],['be']],'are going to visit · After that · be.',{lv:3}),
 wr('Ty fragt: <i>What are we going to do on Tuesday?</i> – Antworte mit zwei Plänen (and).',B('We’re going to go on the London Eye and see Big Ben.','We’re going to go on the London Eye and we’re going to see Big Ben.','On Tuesday we’re going to go on the London Eye and see Big Ben.','On Tuesday we’re going to go on the London Eye and then we’re going to see Big Ben.','We’re going to go on the London Eye and then we’re going to see Big Ben.'),'We’re going to go on the London Eye <b>and</b> see Big Ben.',{lv:3}),
]},
/* 5 – Fehler im Text */
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehler im eigenen Text finden',sub:'So prüfst du deinen Text',lv:2,
html:card('Deine Prüf-Liste','✅','<ul><li>Steht vor going to <b>am / is / are</b>?</li><li>Steht nach going to die <b>Grundform</b> (kein -s, kein -ed)?</li><li>Passt <b>am / is / are</b> zur Person?</li><li>Hast du <b>Verbindungswörter</b> und <b>Zeitangaben</b>?</li><li>Großschreibung am Satzanfang, Punkt oder Fragezeichen am Ende?</li></ul>'),
ex:[
 det('Finde den Fehler.','On Saturday I [going|’m going] to visit my gran.','be fehlt: <b>I’m going to</b>.',{lv:2,must:true}),
 det('Finde den Fehler.','Then we are going to [visited|visit] the Tower.','going to + <b>Grundform</b>.',{lv:2}),
 det('Finde den Fehler.','My parents [is|are] going to come too.','my parents = they → <b>are</b>.',{lv:2}),
 det('Finde den Fehler.','What [is|are] they going to do?','they → <b>are</b>.',{lv:2}),
 det('Finde den Fehler.','Lily is going to [goes|go] to Scotland.','going to + <b>go</b>.',{lv:2}),
 det('Finde die zwei Fehler.','First we [going|’re going] to have lunch. [Than|Then] we’re going to play.','we’re going to · Then (dann).',{lv:3}),
 wr('Verbessere: <i>Tomorrow Ty is going to plays tennis.</i>',B('Tomorrow Ty is going to play tennis.','Ty is going to play tennis tomorrow.'),'going to + <b>play</b>.',{lv:2}),
 wr('Verbessere: <i>What we are going to do?</i>',B('What are we going to do?'),'Frage: <b>are we</b>.',{lv:2}),
]},
/* 6 – Writer 1 */
{id:'text-weekend',kind:'Schreibwerkstatt',icon:'🏡',title:'Dein Text: What am I going to do at the weekend?',sub:'Bausteine · Checkliste · Musterlösung',lv:2,
html:card('So gehst du vor','📝','<ol><li><b>Sammeln:</b> Was hast du vor? Samstag, Sonntag, morgens, nachmittags?</li><li><b>Schreiben:</b> Bausteine antippen oder selbst schreiben. Ersetze die Beispiele durch <b>deine</b> Pläne.</li><li><b>Prüfen:</b> Checkliste voll? am / is / are vor going to? Grundform danach?</li><li><b>Vergleichen:</b> Erst dann die Musterlösung öffnen.</li></ol>')+writer('weekend')+tip('In der Arbeit hast du keine Bausteine. Schreib deinen Text deshalb auch einmal ohne Hilfe ins Heft!','📝'),
ex:[
 wr('Schreib den ersten Satz deines Textes: <i>Dieses Wochenende werde ich viel Spaß haben.</i>',B('This weekend I’m going to have a lot of fun.','This weekend I’m going to have lots of fun.','I’m going to have a lot of fun this weekend.','This weekend I’m going to have fun.'),'This weekend I<b>’m going to have</b> a lot of fun.',{lv:2}),
 wr('Schreib einen Satz mit Grund: <i>Ich werde nicht früh aufstehen, weil ich müde bin.</i>',B('I’m not going to get up early because I’m tired.','I’m not going to get up early because I am tired.'),'I<b>’m not going to</b> get up early <b>because</b> …',{lv:3}),
 wr('Schreib die Schluss-Frage: <i>Was machst du am Wochenende?</i>',B('What are you going to do at the weekend?','What are you going to do this weekend?'),'What <b>are you going to do</b> at the weekend?',{lv:2}),
]},
/* 7 – Writer 2 */
{id:'text-trip',kind:'Schreibwerkstatt',icon:'🎡',title:'Dein Text: What are we going to do on our London trip?',sub:'Plan → Text',lv:3,
html:PLAN+writer('trip'),
ex:[
 wr('Schreib den ersten Satz: <i>Nächste Woche fährt unsere Klasse nach London.</i>',B('Next week our class is going to go to London.','Next week our class is going to travel to London.','Our class is going to go to London next week.','Next week we’re going to go to London.'),'Next week our class <b>is going to go</b> to London.',{lv:2}),
 wr('Schreib den letzten Satz (Vorhersage): <i>Es wird toll!</i>',B('It’s going to be great!','It is going to be great!','It’s going to be fun!','It’s going to be amazing!'),'It<b>’s going to be</b> great!',{lv:2}),
]},
/* 8 – Writer 3 */
{id:'text-holidays',kind:'Schreibwerkstatt',icon:'🏖️',title:'Dein Text: What are they going to do in the holidays?',sub:'Über Ty und Lily schreiben',lv:3,
html:HOL+writer('holidays'),
ex:[
 wr('Infos → Satz: <b>Ty ✈️ New York</b>',B('Ty is going to fly to New York.','He’s going to fly to New York.','In the holidays Ty is going to fly to New York.','Ty is going to go to New York.'),'Ty <b>is going to fly</b> to New York.',{lv:2}),
 wr('Infos → Satz: <b>Lily 🚆 Scotland</b>',B('Lily is going to go to Scotland by train.','She’s going to go to Scotland by train.','Lily is going to take the train to Scotland.','Lily is going to travel to Scotland by train.'),'Lily <b>is going to go</b> to Scotland by train.',{lv:2}),
 wr('Infos → Satz: <b>Ty + Lily 🎬</b>',B('They’re going to meet at the cinema in London.','Ty and Lily are going to meet at the cinema in London.','They’re going to meet at the cinema.','Ty and Lily are going to meet at the cinema.'),'They<b>’re going to meet</b> at the cinema.',{lv:2}),
 wr('Infos → Satz (verneint): <b>Ty ❌ the whole holidays</b>',B('He isn’t going to stay for the whole holidays.','Ty isn’t going to stay for the whole holidays.','He isn’t going to stay the whole holidays.','Ty isn’t going to stay in New York for the whole holidays.'),'He <b>isn’t going to stay</b> for the whole holidays.',{lv:3}),
]},
];
window.TEST_EX=[
 ord('Bilde die Frage.',['What','are','they','going','to','do','tomorrow','?'],'What are they going to do tomorrow?',[],{ref:'bausteine',tag:'Frage'}),
 wr('Schreib einen Satz: <i>we / visit / the London Eye / on Tuesday</i>',B('We’re going to visit the London Eye on Tuesday.','On Tuesday we’re going to visit the London Eye.','We’re going to go on the London Eye on Tuesday.','On Tuesday we’re going to go on the London Eye.'),'We’re going to visit the London Eye on Tuesday.',{ref:'bausteine',tag:'Satz'}),
 wr('Frage: <i>What are you going to do at the weekend?</i> – Antworte: <i>meine Oma besuchen</i>',B('I’m going to visit my gran.','I’m going to visit my grandma.','I’m going to visit my granny.','At the weekend I’m going to visit my gran.','At the weekend I’m going to visit my grandma.','I’m going to visit my grandmother.'),'I’m going to visit my gran.',{ref:'fragen',tag:'Antwort'}),
 wr('Stell die Frage: <i>Was werde ich in den Ferien machen?</i>',B('What am I going to do in the holidays?'),'What am I going to do in the holidays?',{ref:'fragen',tag:'What am I …?'}),
 gap('Wähle das Verbindungswort.','{0} we’re going to have lunch. {1} we’re going to go to the park.',[['First','Because','But'],['Then','Than','Because']],'First … Then …',{ref:'aufbau',tag:'Verbindungswörter'}),
 wr('Plan → Satz (verneint, mit Grund): <i>❌ Buckingham Palace – not enough time</i>',B('We aren’t going to visit Buckingham Palace because there isn’t enough time.','We’re not going to visit Buckingham Palace because there isn’t enough time.','We aren’t going to see Buckingham Palace because there isn’t enough time.'),'We aren’t going to visit … because …',{ref:'planer',tag:'Verneinung'}),
 det('Finde den Fehler.','Next week Lily [going|is going] to fly to Scotland.','is going to',{ref:'fehler'}),
 wr('Infos → Satz: <i>Ty and Karam / play tennis / tomorrow</i>',B('Ty and Karam are going to play tennis tomorrow.','Tomorrow Ty and Karam are going to play tennis.','They’re going to play tennis tomorrow.'),'Ty and Karam are going to play tennis tomorrow.',{ref:'text-holidays',tag:'Satz'}),
];
window.TEST_EX.forEach(e=>{e.sec='D · Writing';});
H.setRun({aufbau:3,bausteine:5,fragen:5,planer:4,fehler:3,'text-weekend':2,'text-trip':1,'text-holidays':2},{test:[0,3]});
H.setIntro({
_lesson:{t:'Writing: Pläne beschreiben',was:'Du schreibst einen kurzen Text über Pläne mit going to.',warum:'Teil 4 der Arbeit: What are we / they going to do …? What am I going to do …?',
 schritte:['Einleitung: Wer? Wann?','Pläne der Reihe nach (first, then, after that, finally)','Grund, Verneinung, Vorhersage','Schluss mit Frage'],
 vis:GV.plan('We','are','visit','the Tower of London.'),
 bsp:[['What are we going to do in London? – We’re going to visit the Tower.','Was machen wir in London? – Wir besuchen den Tower.',''],['What am I going to do at the weekend? – I’m going to play football.','Was mache ich am Wochenende? – Ich spiele Fußball.','']],
 merk:'am / is / are + going to + Grundform',
 fallen:[['I going to play.','I’m going to play.','be fehlt.'],['We are going to visited …','We are going to visit …','Grundform.']]},
aufbau:{rule:'Einleitung → Pläne mit Zeitangaben und Verbindungswörtern → Schluss mit Frage',t:'Aufbau',was:'So ist ein guter Text über Pläne aufgebaut.',schritte:[[E('👋'),'Einleitung'],[E('🗓️'),'Pläne der Reihe nach'],[E('🔗'),'first · then · after that · finally'],[E('❓'),'Schluss-Frage']],merk:'Zeitangabe + Verbindungswort in jedem Satz'},
bausteine:{rule:'Wer? + am / is / are + going to + Grundform + Rest',t:'Satzbausteine',was:'Sätze mit going to bauen.',schritte:[[V.b('I','s'),'Wer?'],[V.b('’m','v'),'be'],[V.b('going to','v'),'Plan'],[V.b('play','v'),'Grundform']],vis:GV.plan('I','am','play','football on Saturday.'),merk:'immer das gleiche Muster',fallen:[['I going to play.','I’m going to play.','be fehlt.']]},
fragen:{rule:'What am I / are we / are they / is he going to do? – I’m / We’re / They’re / He’s going to …',t:'Fragen und Antworten',was:'Fragen mit going to stellen und beantworten.',schritte:[[E('❓'),'What + am / is / are + Person + going to do?'],[E('🔄'),'Person in der Antwort wechseln'],[E('✍️'),'Antwort mit going to']],bsp:[['What are they going to do tomorrow? – They’re going to play tennis.','Was machen sie morgen? – Sie spielen Tennis.','']],merk:'you → I · we → we',fallen:[['What we are going to do?','What are we going to do?','Frage: be vor die Person.']]},
planer:{rule:'Jede Zeile im Plan → ein Satz mit going to + Zeitangabe',t:'Vom Plan zum Text',was:'Einen Plan in Sätze verwandeln.',schritte:['Zeile lesen','Zeitangabe wählen','Satz mit we’re going to'],merk:'On Monday morning we’re going to …'},
fehler:{rule:'be vor going to · Grundform danach · am / is / are zur Person',t:'Text prüfen',was:'Fehler im Text finden.',schritte:['lesen','Fehler antippen','prüfen'],merk:'Prüf-Liste nutzen!'},
'text-weekend':{rule:'What am I going to do at the weekend?',t:'Text 1',was:'Dein Wochenende.',schritte:['sammeln','schreiben','prüfen','vergleichen'],merk:'Checkliste voll machen'},
'text-trip':{rule:'What are we going to do on our London trip?',t:'Text 2',was:'Die Klassenfahrt nach London.',schritte:['Plan lesen','schreiben','prüfen','vergleichen'],merk:'we’re going to'},
'text-holidays':{rule:'What are they going to do in the holidays?',t:'Text 3',was:'Die Ferien von Ty und Lily.',schritte:['Infos lesen','schreiben','prüfen','vergleichen'],merk:'he’s / she’s / they’re going to'}
});
window.CT2&&window.CT2.fix();
