/* automatisch erzeugt (gram_build.js) – alle Englisch-Grammatik-Lektionen für die Trainings-Seite */
window.HUB_MODE=true;window.HUBL={};window.HUB_ORDER=[];
window.HUBCAP=function(slug){var W=window;W.HUBL[slug]={L:W.LESSON,C:W.CHAPTERS,T:W.TEST_EX||[],TR:W.TRACKS||{},WR:W.WRITERS||{}};W.HUB_ORDER.push(slug);W.TRACKS=undefined;W.WRITERS=undefined;W.TEST_EX=undefined;W.CHAPTERS=undefined;W.INTRO=undefined;};
(function(){
/* Lektion: going to future (Englisch-Hausaufgabe 10.11.2026, Tests 112–114) */
const {F,merk,attn,tip,hoer,card,spk}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det}=X;
const {tf}=GX;const B=BX;
const E=e=>`<span class="big-ic">${e}</span>`;
const PL=(t,rows)=>GV.planner(t,rows);
window.LESSON={slug:'en-going-to',title:'going to – Pläne & Vorhersagen',kicker:'Hausaufgabe 10.11. · Abgabe 17.11.',fr:'I’m going to play · Are you going to …? · be able to',icon:'🗓️',color:'#0f766e',testN:8,
 intro:'Alles zu den Arbeitsblättern <b>Test 112, 113 und 114</b>: der Bauplan <b>am / is / are + going to + Grundform</b>, Kurzformen, Verneinung, Fragen und Antworten, Plan oder Anzeichen, <b>be able to</b> und <b>have to</b>. Die Originalsätze von den Blättern übst du am Ende in der Lektion <b>Abschluss: Originalaufgaben</b>.'};
const BETAB=`<table class="t"><tr><th>Wer?</th><th>be</th></tr><tr><td>🙋 I</td><td><b>am</b></td></tr><tr><td>👦 he · 👧 she · 🐱 it · <i>Dad, Sophie, the dog</i> (einer)</td><td><b>is</b></td></tr><tr><td>🫵 you · 🙋‍♂️🙋 we · 👥 they · <i>Tom and Lily, my parents</i> (mehrere)</td><td><b>are</b></td></tr></table>`;
const KURZ=`<table class="t"><tr><th>Frage</th><th>✓ Yes</th><th>✗ No</th></tr><tr><td>Are you …?</td><td>Yes, I am.</td><td>No, I’m not.</td></tr><tr><td>Is he / she / it …?</td><td>Yes, he is.</td><td>No, he isn’t.</td></tr><tr><td>Are we …?</td><td>Yes, we are.</td><td>No, we aren’t.</td></tr><tr><td>Are they …?</td><td>Yes, they are.</td><td>No, they aren’t.</td></tr></table>`;
const FLEM=PL('Familie Flemings Woche (Test 113)',[['Monday','Dave','play tennis','🎾'],['Wednesday','Dad','meet Paul','🤝'],['Friday','Mum','go to the movies','🎬'],['Saturday','Alyssa','visit Aunt Betty','👵']]);
window.CHAPTERS=[
/* 1 – Bauplan */
{id:'bauplan',kind:'Regel',icon:'🧱',title:'Der Bauplan: am / is / are + going to + Grundform',sub:'Pläne für die Zukunft – vier Teile, immer gleich',lv:1,
html:card('Welche Form von be?','🙋',BETAB+'<p class="legend">Auch <b>be</b> ist eine Grundform: We are going to <b>be</b> fine. · It is going to <b>be</b> cold.</p>'),
ex:[
 seg('Welche Form von <b>be</b> passt?',['am','is','are'],[['I …','am'],['Sophie …','is'],['we …','are'],['Dad …','is'],['Tom and Lily …','are'],['you …','are']],'🙋 I → am · 👦👧 einer (he, she, it, ein Name) → is · 👥 mehrere und you → are.',{lv:1}),
 gap('Wähle die passende Form.','I {0} going to play tennis tomorrow.',[['am','is','are']],'🙋 I → <b>am</b>: I am going to play tennis.',{lv:1}),
 gap('Wähle die passende Form.','Emma {0} going to visit her grandma.',[['is','am','are']],'👧 Emma ist eine Person = she → <b>is</b>.',{lv:1}),
 gap('Wähle die passende Form.','My parents {0} going to buy a new car.',[['are','is','am']],'👫 my parents = they (mehrere) → <b>are</b>.',{lv:1}),
 mc('Welcher Satz ist richtig?',['Ben is going to watch a film.','Ben is going to watches a film.','Ben going to watch a film.','Ben is going watch a film.'],'🧱 Alle vier Teile: Ben + <b>is</b> + <b>going to</b> + Grundform <b>watch</b> (ohne -es).',{lv:1,fr:true}),
 gap('Wähle das Verb in der Grundform.','Max is going to {0} his bike.',[['clean','cleans','cleaning']],'🧱 Nach going to steht die Grundform <b>clean</b> – ohne -s und ohne -ing.',{lv:2}),
 ord('Bilde den Satz.',['Lily','is','going to','bake','a cake','.'],'👧 Lily + is + going to + bake + a cake.',[],{lv:2}),
 gapw('Schreibe die <b>Langform</b> mit going to (Verb in Klammern).','Tom {0} his room. (tidy)',[['is going to tidy']],'👦 Tom = he → <b>is going to tidy</b>.',{lv:2}),
 gapw('Schreibe die Langform mit going to.','We {0} a party on Saturday. (have)',[['are going to have']],'🙋‍♂️🙋 we → <b>are going to have</b>.',{lv:2}),
 gapw('Schreibe die Langform mit going to.','I {0} my grandpa next week. (visit)',[['am going to visit']],'🙋 I → <b>am going to visit</b>.',{lv:3}),
 gapw('Schreibe die Langform mit going to.','It {0} cold tomorrow. (be)',[['is going to be']],'🌡️ it → is going to + <b>be</b> (be ist die Grundform von am / is / are).',{lv:3}),
]},
/* 2 – Zwei Fallen */
{id:'fallen',kind:'Falle',icon:'⚠️',title:'Zwei Fallen: going to go · keine -ing-Form',sub:'Genau diese Fehler waren auf dem Blatt',lv:1,
html:attn(`<ul><li><s>I am going to the concert.</s> → I am going to <b>go</b> to the concert.</li><li><s>I am staying home tomorrow.</s> → I am <b>going to stay</b> home tomorrow.</li></ul><p class="legend">Die -ing-Form ist eine andere Zeitform (Verlaufsform). Wenn <b>going to</b> verlangt ist, gehört in jeden Satz: am / is / are + going to + Grundform.</p>`,'Achtung: Arjens Stolpersteine'),
ex:[
 mc('Welcher Satz hat den <b>vollständigen</b> going-to-Bauplan (be + going to + Verb)?',['Tom is going to go to the cinema tomorrow.','Tom is going to the cinema tomorrow.','Tom is going to goes to the cinema tomorrow.'],'🚶 going to (Plan) + <b>go</b> (gehen) + to the cinema.',{fr:true,lv:1}),
 seg('Fehlt das Verb <b>go</b>? Was gehört in die Lücke?',['going to go','going to'],[['I am … to the concert.','going to go'],['She is … play tennis.','going to'],['We are … to the beach.','going to go'],['He is … visit Paul.','going to'],['They are … home.','going to go']],'🚶 Kommt danach kein Verb (nur to the …, home), brauchst du <b>go</b>. Steht schon ein Verb da (play, visit), reicht going to.',{lv:1}),
 seg('-ing-Form (gerade jetzt) oder going to (Plan)?',['gerade jetzt','Plan'],[['Look! Mia is reading a book.','gerade jetzt'],['Mia is going to read a book tonight.','Plan'],['Sam is going to wash the car tomorrow.','Plan'],['Shh! The baby is sleeping.','gerade jetzt']],'🎬 am / is / are + -ing → passiert <b>gerade</b> · 🗓️ am / is / are + going to + Grundform → <b>Plan</b>.',{lv:1}),
 gap('Wähle (going to + Grundform).','Sophie is going to {0} me our homework.',[['bring','bringing','brings']],'🧱 going to + Grundform <b>bring</b> – keine -ing-Form.',{lv:2}),
 gap('Wähle.','I {0} to the swimming pool on Sunday.',[['am going to go','am going','go going to']],'🚶 Plan + gehen → am going to <b>go</b>.',{lv:2}),
 gapw('Schreibe mit going to (Langform).','Jack {0} home after school. (go)',[['is going to go']],'🚶 Jack = he → is going to <b>go</b> home.',{lv:2}),
 gapw('Schreibe mit going to (Langform).','We {0} at a hotel. (stay)',[['are going to stay']],'🧱 we → are going to + <b>stay</b> (nicht staying).',{lv:2}),
 det('Finde die zwei Fehler.','Tomorrow I [am staying|am going to stay] at home. Ruby [is going|is going to go] to the park.','🎬 going to + Grundform: am going to stay · 🚶 Ruby is going to go to the park.',{lv:3}),
 wr('Schreibe mit going to: <b>Ich werde ins Kino gehen.</b>',B('I {am|’m} going to go to the {cinema|movies}.'),'🚶 I am going to <b>go</b> to the cinema – going to + go.',{lv:3}),
]},
/* 3 – Kurzformen & Verneinung */
{id:'kurzform',kind:'Regel',icon:'✂️',title:'Kurzformen & Verneinung',sub:'I’m · he’s · isn’t · Satz umbauen mit „short forms“',lv:1,
html:card('Lang – kurz – verneint','✂️',GV.beTab()+'<p class="legend">Bei Namen geht die Kurzform auch: <b>Dad’s</b> going to … = Dad is going to … · verneint auch: he’s not, you’re not.</p>'),
ex:[
 mt('Verbinde Langform und Kurzform.',[['I am','I’m'],['you are','you’re'],['she is','she’s'],['we are','we’re'],['it is not','it isn’t']],'✂️ Der Apostroph ’ steht dort, wo ein Buchstabe weggefallen ist.',{lv:1}),
 mc('Welche Kurzform ist richtig? <b>They are going to …</b>',['They’re going to …','Their going to …','They’s going to …','We’re going to …'],'✂️ they are → <b>they’re</b> – Apostroph statt a.',{lv:1}),
 mc('Verneine: <b>I am going to cry.</b>',['I’m not going to cry.','I amn’t going to cry.','I don’t going to cry.','I’m going not to cry.'],'🙋 I am not → <b>I’m not</b> – not steht direkt nach am.',{lv:1,fr:true}),
 mc('Wie verneinst du? <b>Noah doesn’t help.</b> → mit going to',['Noah isn’t going to help.','Noah doesn’t going to help.','Noah isn’t going to helps.','Noah not going to help.'],'🚫 doesn’t fällt weg. Verneint wird mit <b>isn’t</b>: Noah isn’t going to help.',{lv:2,fr:true}),
 wr('Schreibe den Satz mit going to – <b>Kurzform</b>: <i>I play football.</i>',B('I’m going to play football.'),'✂️ I’m + going to + play football.',{lv:2,ph:'I’m going to …'}),
 wr('Mit going to – <b>Kurzform</b>: <i>You come home late.</i>',B('You’re going to come home late.'),'🫵 you are → <b>you’re</b> + going to + come.',{lv:2}),
 wr('Mit going to – <b>Kurzform</b>: <i>Emma calls her friend.</i>',B('{Emma’s|Emma is|She’s} going to call her friend.'),'👧 Emma’s (= Emma is) going to <b>call</b> – calls wird zur Grundform call.',{lv:2}),
 wr('Mit going to – <b>Kurzform</b>: <i>Max doesn’t do his homework.</i>',B('{Max isn’t|Max’s not|He isn’t|He’s not} going to do his homework.'),'🚫 doesn’t → <b>isn’t going to</b> + do.',{lv:3}),
 wr('Mit going to – <b>Kurzform</b>: <i>We go to the lake.</i>',B('We’re going to go to the lake.'),'🚶 We’re going to <b>go</b> to the lake – go nicht vergessen!',{lv:3}),
 wr('Mit going to – <b>Kurzform</b>: <i>She goes shopping instead.</i>',B('She’s going to go shopping instead.'),'🚶 goes → going to <b>go</b> · she is → she’s.',{lv:3}),
]},
/* 4 – Fragen & Antworten */
{id:'fragen',kind:'Regel',icon:'❓',title:'Fragen, Kurzantworten & ganze Antworten',sub:'Are you going to …? · Yes, I am. · Frage zur Antwort finden',lv:2,
html:card('Kurzantworten','✋',KURZ),
ex:[
 mc('Welche Frage ist richtig?',['Are you going to play football?','You are going to play football?','Do you going to play football?','Are you going play football?'],'❓ <b>Are</b> springt nach vorne: Are + you + going to + play?',{fr:true,lv:1}),
 gap('Wähle.','{0} Tom going to help us?',[['Is','Are','Does']],'👦 Tom = he → <b>Is</b> Tom going to help?',{lv:1}),
 seg('Wähle die passende Kurzantwort.',[],[['Are you going to swim? – Yes, …','I am','','',['I am','I’m','I do']],['Is Ruby going to come? – No, …','she isn’t','','',['she isn’t','she doesn’t','he isn’t']],['Are they going to win? – Yes, …','they are','','',['they are','they’re','they do']],['Is it going to rain? – No, …','it isn’t','','',['it isn’t','it doesn’t','it not']]],'✋ Kurzantwort = Hilfsverb aus der Frage (am / is / are). Bei Yes am Ende nie abkürzen: Yes, I am.',{lv:1}),
 ord('Bilde die Frage.',['Is','she','going to','come','with us','?'],'❓ Is + she + going to + come with us?',[],{lv:1}),
 gapw('Schreibe die Frage (Langform).','{0} to the party? (you / come)',[['Are you going to come']],'❓ <b>Are you</b> going to come – are steht vorne.',{lv:2}),
 gapw('Schreibe die Frage.','{0} cold tomorrow? (it / be)',[['Is it going to be']],'🌡️ <b>Is it</b> going to <b>be</b> cold?',{lv:2}),
 wr('Antworte mit einem <b>ganzen Satz</b>: <i>Are you going to read a book tonight?</i> – <b>Yes</b> …',B('Yes, {I’m|I am} going to read a book tonight.','Yes, I am. {I’m|I am} going to read a book tonight.'),'🙋 you → I: Yes, I’m going to read a book tonight.',{lv:2}),
 wr('Ganzer Satz: <i>Is the bus going to be late?</i> – <b>No</b> …',B('No, {it isn’t|it’s not|it is not} going to be late.','No, it isn’t. {It isn’t|It’s not|It is not} going to be late.'),'🚌 the bus = <b>it</b> → No, it isn’t going to be late.',{lv:3}),
 wr('Ganzer Satz: <i>Is Emma going to call Max?</i> – <b>No</b> …',B('No, {she isn’t|she’s not|she is not|Emma isn’t|Emma’s not|Emma is not} going to call {Max|him}.','No, she isn’t. {She isn’t|She’s not|She is not} going to call {Max|him}.'),'👧 Emma = <b>she</b> → No, she isn’t going to call Max.',{lv:3}),
 wr('Finde die Frage zur Antwort: <i>…? – Yes, I’m going to buy a new bike.</i>',B('Are you going to buy a new bike?'),'🔁 I → you · am → <b>Are</b> nach vorne: Are you going to buy a new bike?',{lv:3}),
 wr('Frage zur Antwort: <i>…? – No, my brother isn’t going to come.</i>',B('Is your brother going to come?'),'🔁 my brother → <b>your</b> brother · is nach vorne: Is your brother going to come?',{lv:3}),
]},
/* 5 – Plan oder Anzeichen, Zeitangaben, Planer, Übersetzen */
{id:'plan',kind:'Regel',icon:'🗓️',title:'Plan (A) oder Anzeichen (B)? · Zeitangaben · Übersetzen',sub:'Wochenplaner · on Monday · next week · Deutsch → Englisch',lv:2,
html:tip('<b>Zeitangaben</b> für die Zukunft: tomorrow · tonight · soon · next week · next summer · on Monday · on the weekend · after breakfast. Sie stehen ganz <b>hinten</b> – oder ganz <b>vorne</b>.','⏰'),
ex:[
 seg('A (Plan) oder B (Anzeichen)?',['A Plan','B Anzeichen'],[['I’m going to visit my aunt on Saturday.','A Plan'],['Look at the clouds! It’s going to rain.','B Anzeichen'],['Be careful! You’re going to fall!','B Anzeichen'],['We’re going to have a picnic tomorrow.','A Plan'],['The glass is at the edge of the table. It’s going to fall.','B Anzeichen']],'🗓️ vorgenommen → A Plan · 👀 man sieht es schon kommen → B Anzeichen.',{lv:1}),
 mc('Wo steht die Zeitangabe richtig?',['On Monday Sam is going to play tennis.','Sam on Monday is going to play tennis.','Sam is on Monday going to play tennis.'],'⏰ Zeitangabe ganz vorne (oder ganz hinten) – nie mitten im Bauplan.',{fr:true,lv:1}),
 gap('Wähle die Zeitangabe für die Zukunft.','We’re going to fly to Spain {0}.',[['next summer','last summer','yesterday']],'⏩ going to = Zukunft → <b>next</b> summer.',{lv:1}),
 wr('Schreibe einen Satz zum Planer – beginne mit <b>On Tuesday</b>.',B('On Tuesday {Tom is|Tom’s} going to play football.','{Tom is|Tom’s} going to play football on Tuesday.'),'⚽ On Tuesday + Tom + is going to + play football.',{lv:2,img:PL('Toms Woche',[['Tuesday','Tom','play football','⚽']])}),
 wr('Schreibe einen Satz zum Planer – beginne mit <b>On Thursday</b>.',B('On Thursday {Mum is|Mum’s} going to bake a cake.','{Mum is|Mum’s} going to bake a cake on Thursday.'),'🎂 On Thursday + Mum + is going to + bake a cake.',{lv:2,img:PL('Mums Woche',[['Thursday','Mum','bake a cake','🎂']])}),
 gapw('Ergänze mit going to (Langform).','Look at that dog! It {0} the sausage. (eat)',[['is going to eat']],'🐶 B Anzeichen: it → <b>is going to eat</b>.',{lv:2}),
 gapw('Ergänze mit going to (Langform).','My sister {0} a mile every morning. (run)',[['is going to run']],'🏃 A Plan: my sister = she → <b>is going to run</b>.',{lv:2}),
 wr('Übersetze mit going to (Kurzform): <b>Ich besuche morgen meinen Opa.</b>',B('I’m going to visit my {grandpa|grandad|granddad|grandfather} tomorrow.','Tomorrow I’m going to visit my {grandpa|grandad|granddad|grandfather}.'),'🗓️ Plan im deutschen Präsens → <b>I’m going to visit</b> … tomorrow.',{lv:3}),
 wr('Übersetze (Kurzform): <b>Sie spielen am Samstag nicht Fußball.</b> (sie = mehrere)',B('{They aren’t|They’re not} going to play football on Saturday.','On Saturday {they aren’t|they’re not} going to play football.'),'👥 they → <b>aren’t going to</b> play … on Saturday.',{lv:3}),
 wr('Übersetze (Kurzform): <b>Ich werde nächste Woche einen Kuchen backen.</b>',B('I’m going to bake a cake next week.','Next week I’m going to bake a cake.'),'🎂 Plan → <b>I’m going to bake</b> … next week (nicht will).',{lv:3}),
]},
/* 6 – be able to / have to */
{id:'able',kind:'Regel',icon:'💪',title:'can → be able to · must → have to',sub:'Was nach going to nicht stehen darf',lv:2,
html:card('Ersatzformen','💪','<table class="t"><tr><th>geht nicht nach going to</th><th>Ersatz</th><th>Deutsch</th></tr><tr><td><s>can</s></td><td><b>be able to</b></td><td>können</td></tr><tr><td><s>must</s></td><td><b>have to</b></td><td>müssen</td></tr></table><p class="legend">Ohne going to: <b>Do you have to …?</b> = Musst du …? · he / she / it <b>has to</b></p>'),
ex:[
 mc('Was passt? <b>I’m going to … swim 1 km.</b>',['be able to','can','can to','able'],'💪 can geht nicht nach going to → <b>be able to</b>.',{lv:1}),
 seg('Was gehört in die Lücke?',['be able to','have to'],[['We’re going to … get up early. (müssen)','have to'],['I’m going to … play the guitar. (können)','be able to'],['Is she going to … come? (können)','be able to'],['You’re going to … wait. (müssen)','have to']],'💪 können → be able to · 📋 müssen → have to.',{lv:1}),
 gap('Wähle.','Max is going to {0} help us tomorrow.',[['be able to','can','cans']],'💪 nach going to: <b>be able to</b> help.',{lv:1}),
 ord('Bilde den Satz.',['I’m','going to','be able to','visit','my aunt','next summer','.'],'💪 I’m going to <b>be able to</b> visit my aunt next summer.',[],{lv:2}),
 gapw('Schreibe mit going to (Langform).','Sophie {0} come to the party. (can)',[['is going to be able to']],'💪 can → be able to: Sophie <b>is going to be able to</b> come.',{lv:2}),
 gapw('Schreibe mit going to (Langform).','We {0} clean the kitchen. (must)',[['are going to have to']],'📋 must → have to: we <b>are going to have to</b> clean.',{lv:2}),
 wr('Baue den Satz mit going to: <i>Ben / can / ride / his new bike / tomorrow</i>',B('{Ben is|Ben’s} going to be able to ride his new bike tomorrow.','Tomorrow {Ben is|Ben’s} going to be able to ride his new bike.'),'💪 Ben is going to <b>be able to</b> ride his new bike tomorrow.',{lv:3}),
 wr('Übersetze: <b>Muss sie morgen arbeiten?</b>',B('Does she have to work tomorrow?','Is she going to have to work tomorrow?'),'📋 müssen → have to: <b>Does she have to</b> work tomorrow?',{lv:3}),
 wr('Baue den Satz mit going to: <i>I / not / can / come / to your party</i>',B('{I’m not|I am not} going to be able to come to your party.'),'💪 I’m not going to <b>be able to</b> come – can → be able to.',{lv:3}),
]},
/* 7 – Training leicht */
{id:'training1',kind:'Training ★',icon:'🌱',title:'Training ★: erkennen & wählen',sub:'Gemischte Aufgaben – leicht',lv:1,
html:merk('🧱 Bauplan',`<p>Wer? + <b>am / is / are</b> + <b>going to</b> + Grundform</p>${GV.plan('Dave','is','play','tennis.',{anim:false})}`,'blue'),
ex:[
 gap('Wähle.','Ruby and Jack {0} going to paint the fence.',[['are','is','am']],'👥 Ruby and Jack = they → <b>are</b>.',{lv:1}),
 gap('Wähle.','Look! The baby {0} going to cry.',[['is','are','am']],'👶 the baby = it / he / she (eins) → <b>is</b>.',{lv:1}),
 mc('Welcher Satz ist richtig?',['We’re going to go to the zoo.','We’re going to the zoo to go.','We going to go to the zoo.','We’re going to goes to the zoo.'],'🚶 We’re + going to + <b>go</b> to the zoo.',{fr:true,lv:1}),
 mc('Was ist die Kurzform von <b>he is not</b>?',['he isn’t','he aren’t','he doesn’t','he wasn’t'],'✂️ Die Schere schneidet das o weg: is not → <b>isn’t</b>. Der Apostroph ’ steht da, wo das o war.',{lv:1}),
 seg('Kurzantwort: Was passt?',[],[['Are you going to dance? – No, …','I’m not','','',['I’m not','I amn’t','I don’t']],['Is Dad going to cook? – Yes, …','he is','','',['he is','he’s','he does']]],'✋ Hilfsverb aus der Frage · Yes, he is. (lang) · No, I’m not.',{lv:1}),
 seg('A (Plan) oder B (Anzeichen)?',['A Plan','B Anzeichen'],[['Watch out! The ball is going to hit the window.','B Anzeichen'],['I’m going to learn French next year.','A Plan'],['Ben is going to sell his old bike.','A Plan']],'🗓️ vorgenommen → A · 👀 man sieht es schon → B.',{lv:1}),
 mc('Was passt? <b>She’s going to … help you.</b> (können)',['be able to','can','could','able to'],'💪 können nach going to → <b>be able to</b>.',{lv:1}),
 ord('Bilde die Frage.',['Are','they','going to','win','the match','?'],'❓ Are + they + going to + win …?',[],{lv:1}),
]},
/* 8 – Training mittel */
{id:'training2',kind:'Training ★★',icon:'🌿',title:'Training ★★: Formen selbst schreiben',sub:'Langform · Kurzform · Verneinung · Fragen · Planer',lv:2,
html:tip('Erst <b>Wer?</b> suchen → am / is / are → going to → Grundform. Bei <i>(not …)</i> kommt <b>not</b> hinter am / is / are. Bei <i>(you / …)</i> ist es eine <b>Frage</b>: am / is / are nach vorne.','🪜'),
ex:[
 gapw('Langform mit going to.','Mia {0} her bike. (repair)',[['is going to repair']],'👧 Mia = she → is going to repair.',{lv:2}),
 gapw('Langform mit going to.','The boys {0} football after school. (play)',[['are going to play']],'👦👦 the boys = they → are going to play.',{lv:2}),
 gapw('Langform mit going to.','I {0} TV tonight. (not watch)',[['am not going to watch']],'🙋 I am <b>not</b> going to watch – not hinter am.',{lv:2}),
 gapw('Langform mit going to.','Sam {0} us. (not visit)',[['is not going to visit']],'🚫 is <b>not</b> going to visit (Langform: is not).',{lv:2}),
 gapw('Frage mit going to.','{0} us tomorrow? (Grandma / call)',[['Is Grandma going to call']],'❓ <b>Is Grandma</b> going to call – is nach vorne.',{lv:2}),
 wr('Mit going to – <b>Kurzform</b>: <i>I walk to school.</i>',B('I’m going to walk to school.'),'✂️ I’m going to walk to school.',{lv:2}),
 wr('Mit going to – <b>Kurzform</b>: <i>Ruby doesn’t eat the soup.</i>',B('{Ruby isn’t|Ruby’s not|She isn’t|She’s not} going to eat the soup.'),'🚫 doesn’t → isn’t going to eat.',{lv:2}),
 wr('Mit going to – <b>Kurzform</b>: <i>He goes to bed early.</i>',B('He’s going to go to bed early.'),'🚶 He’s going to <b>go</b> to bed early.',{lv:3}),
 wr('Schreibe einen Satz zum Planer – beginne mit <b>On Sunday</b>.',B('On Sunday {Grandpa is|Grandpa’s} going to wash the car.','{Grandpa is|Grandpa’s} going to wash the car on Sunday.'),'🚗 On Sunday + Grandpa + is going to + wash the car.',{lv:3,img:PL('Opas Woche',[['Sunday','Grandpa','wash the car','🚗']])}),
]},
/* 9 – Training schwer */
{id:'training3',kind:'Training ★★★',icon:'🌳',title:'Training ★★★: Sätze bauen, fragen, übersetzen',sub:'Wie Test 113 und 114 – mit eigenen Sätzen',lv:3,
html:tip('Bei <i>Lily / can / swim …</i>: Verb in die richtige Form bringen und <b>can → be able to</b>. Bei Fragen zur Antwort: <b>I → you</b>, <b>my → your</b>.','🧠'),
ex:[
 wr('Baue den Satz mit going to: <i>Lily / win / the race</i>',B('{Lily is|Lily’s} going to win the race.'),'👧 Lily is going to win the race.',{lv:3}),
 wr('Baue den Satz mit going to: <i>Ben and Max / watch / a film / tonight</i>',B('Ben and Max {are|’re} going to watch a film tonight.','Tonight Ben and Max are going to watch a film.'),'👦👦 zwei Personen → <b>are</b> going to watch.',{lv:3}),
 wr('Baue den Satz mit going to: <i>We / can / swim / in the sea / next summer</i>',B('{We are|We’re} going to be able to swim in the sea next summer.','Next summer {we are|we’re} going to be able to swim in the sea.'),'💪 can → be able to: We’re going to be able to swim …',{lv:3}),
 wr('Ganzer Satz: <i>Are your friends going to come?</i> – <b>Yes</b> …',B('Yes, {they’re|they are} going to come.','Yes, they are. {They’re|They are} going to come.'),'👥 your friends = they → Yes, they’re going to come.',{lv:3}),
 wr('Ganzer Satz: <i>Is the cat going to jump?</i> – <b>No</b> …',B('No, {it isn’t|it’s not|it is not} going to jump.','No, it isn’t. {It isn’t|It’s not|It is not} going to jump.'),'🐱 the cat = it → No, it isn’t going to jump.',{lv:3}),
 wr('Frage zur Antwort: <i>…? – Yes, I’m going to sing a song.</i>',B('Are you going to sing a song?'),'🔁 I → you: Are you going to sing a song?',{lv:3}),
 wr('Frage zur Antwort: <i>…? – No, my parents aren’t going to sell the house.</i>',B('Are your parents going to sell the house?'),'🔁 my → your · are nach vorne: Are your parents going to sell the house?',{lv:3}),
 wr('Übersetze (Kurzform): <b>Er kauft morgen kein Eis.</b>',B('{He isn’t|He’s not} going to buy {an|any} ice cream tomorrow.','Tomorrow {he isn’t|he’s not} going to buy {an|any} ice cream.'),'🍦 Plan, verneint → He isn’t going to buy an ice cream tomorrow.',{lv:3}),
 wr('Übersetze: <b>Musst du heute Abend lernen?</b>',B('Do you have to {learn|study} tonight?','Do you have to {learn|study} this evening?','Are you going to have to {learn|study} tonight?'),'📋 müssen → have to: Do you have to learn tonight?',{lv:3}),
]},
/* 10 – Fehlerdetektiv */
{id:'detektiv',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv',sub:'Arjens typische Fehler finden und verbessern',lv:3,
html:tip('Prüfe jeden Satz mit der <b>Checkliste</b>: ① am / is / are da? ② going to? ③ Grundform (kein -ing, kein -s)? ④ go nicht vergessen? ⑤ Frage: Hilfsverb vorne? ⑥ can → be able to?','🔍'),
ex:[
 det('Finde die zwei Fehler.','I [am going|am going to go] to the cinema and Tom [is coming|is going to come] with me.','🚶 going to go · 🧱 is going to come (keine -ing-Form).',{lv:3}),
 det('Finde den Fehler.','[You are|Are you] going to be okay with that?','❓ In der Frage steht <b>Are</b> vorne: Are you going to …?',{lv:3}),
 det('Finde den Fehler.','I’m going to [can|be able to] see my cousin next summer.','💪 Nach going to steht immer eine Grundform – <i>can</i> hat keine. Darum wird can zu <b>be able to</b>.',{lv:3}),
 det('Finde den Fehler.','Is Sophie going to come? Yes, [he|she] is.','👧 Sophie ist ein Mädchen – in der Antwort wird sie zu <b>she</b> (nicht he).',{lv:3}),
 det('Finde die zwei Fehler.','Mum [is cooking|is going to cook] dinner tonight and Dad [is going to washes|is going to wash] the dishes.','🧱 going to + Grundform: cook · wash.',{lv:3}),
 mc('Die Aufgabe sagt: „Use short forms.“ Welche Lösung bekommt den Punkt?',['I’m going to go to the concert.','I am going to go to the concert.','I am going to the concert.','I’m going to the concert.'],'✂️ Kurzform <b>I’m</b> + 🚶 going to <b>go</b> – beides muss stimmen.',{fr:true,lv:3}),
]},
/* 11 – Hören & Aussprache (am Ende) */
{id:'hoeren',kind:'Hören & Aussprache',icon:'🎧',title:'Hören & Aussprache',sub:'Kurzformen hören · Frage oder Aussage · going to go',lv:2,
html:hoer(`<table class="t"><tr><th>So schreibt man</th><th>So klingt es</th></tr><tr><td>${F('I’m going to')}</td><td>„aim gouing tu“ – schnell gesprochen fast wie <i>gonna</i>. Schreiben musst du aber <b>going to</b>!</td></tr><tr><td>${F('they’re')}</td><td>klingt wie <i>their</i> und <i>there</i></td></tr><tr><td>${F('isn’t')}</td><td>„is-ent“ – das t ist kurz</td></tr><tr><td>${F('Are you going to come?')}</td><td>Frage: Die Stimme geht am Ende <b>hoch</b> ↗</td></tr><tr><td>${F('be able to')}</td><td>„bi ei-bel tu“</td></tr></table>`),
ex:[
 mc('Hör zu: Welchen Satz hörst du?',['I’m going to go home.','I’m going home.'],'🚶 Du hörst zweimal „go“: going to <b>go</b> home.',{au:'I’m going to go home.',say:false,lv:1}),
 mc('Hör zu: Kurzform oder Langform?',['Kurzform: She’s going to …','Langform: She is going to …'],'✂️ Man hört „shiiz“ – also die Kurzform <b>she’s</b>.',{au:'She’s going to call Ben.',say:false,lv:1}),
 mc('Hör zu: Frage oder Aussage?',['Frage','Aussage'],'❓ <b>Are</b> steht vorne und die Stimme geht hoch ↗ → Frage.',{au:'Are you going to come with us?',say:false,lv:1}),
 mc('Hör zu: Was hat Mia vor?',['Sie besucht morgen ihre Tante.','Sie besucht heute ihre Oma.','Sie backt einen Kuchen.','Sie geht ins Kino.'],'«Tomorrow I’m going to visit my aunt.» = Morgen besuche ich meine Tante.',{au:[['Mia','Tomorrow I’m going to visit my aunt.']],lv:1}),
 seg('Hör zu: A (Plan) oder B (Anzeichen)?',['A Plan','B Anzeichen'],[['Satz 1','A Plan','I’m going to bake a cake for Mum.'],['Satz 2','B Anzeichen','Look at the sky! It’s going to snow.'],['Satz 3','A Plan','We’re going to paint my room on Saturday.']],'🗓️ vorgenommen → A · 👀 Look at the sky! → B.',{lv:2}),
 gapw('Hör zu und ergänze.','We’re {0} to the zoo on Sunday.',[['going to go']],'🚶 We’re going to <b>go</b> to the zoo.',{au:'We’re going to go to the zoo on Sunday.',lv:2}),
 gapw('Hör zu und ergänze.','{0} it going to {1}?',[['Is'],['rain']],'❓ Frage = Hilfsverb nach vorne: <b>Is</b> it going to rain? – Is springt vor it.',{au:'Is it going to rain?',lv:2}),
 gapw('Hör zu und ergänze.','I’m going to be {0} to see my cousin.',[['able']],'💪 Der Muskel-Baustein heißt <b>be able to</b> + Grundform: be able to see.',{au:'I’m going to be able to see my cousin.',lv:2}),
]},
];
window.TEST_EX=[
 gap('Wähle.','My friends {0} going to play cards.',[['are','is','am']],'👥 my friends = they → are.',{ref:'bauplan',tag:'am / is / are'}),
 gapw('Langform mit going to.','I {0} to the library. (go)',[['am going to go']],'🚶 going to ist nur der Plan-Waggon – das Ziel-Verb <b>go</b> muss noch dazu: am going to <b>go</b>.',{ref:'fallen',tag:'going to go'}),
 wr('Mit going to – <b>Kurzform</b>: <i>Sophie brings the cake.</i>',B('{Sophie’s|Sophie is|She’s} going to bring the cake.'),'✂️ Sophie’s going to bring the cake.',{ref:'kurzform',tag:'Kurzform'}),
 gapw('Frage mit going to.','{0} with us? (Dad / come)',[['Is Dad going to come']],'❓ Dad = he → Hilfsverb <b>is</b> springt nach vorne: <b>Is</b> Dad going to come?',{ref:'fragen',tag:'Frage'}),
 seg('Kurzantwort.',[],[['Are you going to help? – Yes, …','I am','','',['I am','I’m','I do']]],'✋ Kurzantwort = Yes + Person + Hilfsverb: <b>Yes, I am.</b> (Frage mit are you → Antwort mit I am).',{ref:'fragen',tag:'Kurzantwort'}),
 seg('A (Plan) oder B (Anzeichen)?',['A Plan','B Anzeichen'],[['Look! The cup is going to fall.','B Anzeichen'],['I’m going to start a new hobby.','A Plan']],'👀 Man sieht ein Anzeichen → <b>B</b> (Vorhersage). 🗓️ Jemand hat es geplant → <b>A</b> (Plan).',{ref:'plan',tag:'Plan / Anzeichen'}),
 wr('Baue den Satz mit going to: <i>Mia / can / come / tomorrow</i>',B('{Mia is|Mia’s} going to be able to come tomorrow.','Tomorrow {Mia is|Mia’s} going to be able to come.'),'💪 Nach going to braucht man eine Grundform – can hat keine. Darum: going to <b>be able to</b> + Verb.',{ref:'able',tag:'be able to'}),
 wr('Ganzer Satz: <i>Is Ben going to cook?</i> – <b>No</b> …',B('No, {he isn’t|he’s not|he is not|Ben isn’t|Ben’s not|Ben is not} going to cook.','No, he isn’t. {He isn’t|He’s not|He is not} going to cook.'),'👦 No, he isn’t going to cook.',{ref:'fragen',tag:'ganze Antwort'}),
 wr('Übersetze (Kurzform): <b>Wir gehen morgen nicht schwimmen.</b>',B('{We aren’t|We’re not} going to go swimming tomorrow.','Tomorrow {we aren’t|we’re not} going to go swimming.'),'🏊 We aren’t going to go swimming tomorrow.',{ref:'plan',tag:'Übersetzen'}),
 det('Finde den Fehler.','Tom [is playing|is going to play] tennis tomorrow – that’s his plan.','🧱 going to + Grundform: is going to play.',{ref:'detektiv',tag:'Fehlerdetektiv'}),
];
H.setRun({bauplan:6,fallen:5,kurzform:6,fragen:6,plan:6,able:5,training1:5,training2:5,training3:5,detektiv:4,hoeren:5},
 {bauplan:[4],fallen:[0,7],kurzform:[3,8],fragen:[2,9],plan:[0],able:[6],detektiv:[5],test:[1,3]});
H.setIntro({
_lesson:{tab:'',vis:GV.plan('I','am','play','tennis tomorrow.')+GV.time('🗓️','Plan'),
 was:'Mit <b>going to</b> sagst du, was jemand <b>vorhat</b> – oder was gleich <b>passieren wird</b>.',
 warum:'Genau das kommt in Test 112–114: Formen bilden, Fragen stellen, antworten, übersetzen.',
 schritte:[[V.b('am / is / are','v'),'Form von be'],[V.b('going to','v'),'Plan-Teil'],[V.b('play','v'),'Grundform'],[E('❓'),'Fragen & Antworten']],
 merk:'am / is / are + going to + Grundform',
 fallen:[['I am going to the concert.','I am going to go to the concert.','🚶 Das Verb <b>go</b> fehlt.'],['I am staying home tomorrow.','I am going to stay home tomorrow.','🧱 going to + Grundform.']]},
bauplan:{h:'🧱 Der Bauplan',rule:'Wer? + am / is / are + going to + Grundform',t:'Der Bauplan',
 vis:GV.plan('I','am','play','tennis tomorrow.')+GV.time('🎾','morgen: Plan'),
 was:'Mit <b>going to</b> sagst du, was jemand <b>vorhat</b> (einen Plan) – zum Beispiel morgen, am Wochenende oder nächste Woche.',
 warumVis:GV.de('Morgen <b>spiele</b> ich Tennis.','Tomorrow I <b>am going to play</b> tennis.','🇩🇪 Präsens reicht · 🇬🇧 going to zeigt: Plan für die Zukunft'),
 warum:'Im Deutschen reicht oft das Präsens. Im Englischen zeigt <b>going to</b>: Das ist ein Plan für die Zukunft.',
 schritte:[[V.b('Wer?','s'),'Wer tut es? I, you, Dad, Sophie …'],[V.b('am / is / are','v'),'passende Form von be (Tabelle unten)'],[V.b('going to','v'),'immer gleich: going to'],[V.b('play','v'),'Verb in der Grundform – ohne -s, ohne -ing']],
 bsp:[['I am going to play tennis.','Ich werde Tennis spielen.','',E('🎾')],['Sophie is going to bring the homework.','Sophie wird die Hausaufgaben mitbringen.'],['Tom and Lily are going to clean the kitchen.','Tom und Lily werden die Küche putzen.'],['We are going to be fine.','Uns wird es gut gehen. (be = Grundform)','',E('😊')]],
 merk:'am / is / are + going to + Grundform',
 fallen:[['I going to play.','I am going to play.','🧩 <b>am / is / are</b> darf nicht fehlen.'],['She is going to plays.','She is going to play.','🧱 Nach going to: <b>Grundform</b> – ohne -s.'],['Dad are going to cook.','Dad is going to cook.','👨 Dad = he → <b>is</b>.']]},
fallen:{h:'⚠️ Zwei Fallen',rule:'going to + Grundform · bei „gehen“: going to go',t:'Zwei Fallen',
 vis:V.vs('I/s|am going/v|to the concert./r','I/s|am going to go/v|to the concert./r','🚶 going to = Plan · go = gehen'),
 was:'Zwei Fehler passieren besonders oft: Das Verb <b>go</b> wird vergessen – und statt der Grundform steht die <b>-ing-Form</b>.',
 warumVis:GV.plan('I','am','go','to the concert.'),
 warum:'<b>going to</b> ist nur der Plan-Teil („werden“). Was du tust, sagt das Verb danach. Wer zum Konzert <b>geht</b>, braucht <b>go</b>: going to go.',
 schritte:[[E('🔍'),'Welches Verb steckt im Satz? go, stay, bring …'],[V.b('going to','v'),'Plan-Teil davor'],[V.b('go','v'),'Verb in der Grundform dahinter – auch wenn es go ist!'],[E('🚫'),'keine -ing-Form: nicht <s>am staying</s>']],
 bsp:[['I am going to go to the concert.','Ich werde zum Konzert gehen.','',E('🎸')],['He is going to go to football practice.','Er wird zum Fußballtraining gehen.','',E('⚽')],['I am going to stay home tomorrow.','Ich werde morgen zu Hause bleiben.','',E('🏠')]],
 merk:'going to + Grundform · „gehen“ → going to go',
 fallen:[['I am going to the concert.','I am going to go to the concert.','🚶 Das Verb <b>go</b> fehlt.'],['Sophie is bringing me our homework.','Sophie is going to bring me our homework.','🎬 -ing-Form statt going to + Grundform.'],['He is going to football practice.','He is going to go to football practice.','🚶 going to <b>go</b> to …']],
 parts:[{h:'🎬 -ing-Form ≠ going to',vis:GV.de('Look! Mia <b>is reading</b>. (gerade jetzt)','Mia <b>is going to read</b> tonight. (Plan)','🎬 -ing = passiert jetzt · 🗓️ going to = Plan'),
  was:'<b>am staying</b> ist eine andere Zeitform (Verlaufsform: „gerade jetzt“). Wenn <b>going to</b> verlangt ist, gehört in jeden Satz: am / is / are + <b>going to</b> + Grundform.',
  schritte:[[E('🎬'),'is reading → gerade jetzt'],[E('🗓️'),'is going to read → Plan']],
  fallen:[['I am staying home tomorrow.','I am going to stay home tomorrow.','🧱 going to + Grundform <b>stay</b>.']]}]},
kurzform:{h:'✂️ Kurzformen & Verneinung',rule:'I’m · you’re · he’s · she’s · we’re · they’re · isn’t · aren’t · I’m not',t:'Kurzformen',
 vis:'<div class="aset">'+V.b('I am','s')+E('✂️')+V.b('I’m','s')+'</div><div class="aset">'+V.b('he is not','v')+E('✂️')+V.b('he isn’t','v')+'</div>',
 was:'Im Gespräch kürzt man ab: <b>I am → I’m</b>, <b>he is → he’s</b>. Verneinung: <b>not</b> steht nach am / is / are – kurz: <b>isn’t</b>, <b>aren’t</b>, <b>I’m not</b>.',
 warum:'Steht in der Aufgabe „Use <b>short forms</b>“, ist die Langform ein Fehler – auch wenn der Satz sonst stimmt.',
 schritte:[[V.b('I am','s'),'Langform'],[E('✂️'),'Buchstabe weg → Apostroph ’'],[V.b('I’m','s'),'Kurzform'],[V.b('isn’t','v'),'verneint: is not → isn’t · are not → aren’t · am not → I’m not']],
 bsp:[['I’m going to call you.','Ich werde dich anrufen.'],['He isn’t going to come.','Er wird nicht kommen.'],['They’re going to win.','Sie werden gewinnen.','',E('🏆')]],
 merk:'I’m · you’re · he’s · she’s · it’s · we’re · they’re · isn’t · aren’t · I’m not',
 fallen:[['I am going to go … (short form verlangt)','I’m going to go …','✂️ Kurzform: <b>I’m</b>.'],['I amn’t going to …','I’m not going to …','🙋 bei I nur: <b>I’m not</b>.']],
 parts:[{h:'🔁 Satz umbauen: simple present → going to',vis:GV.de('Dad <b>cleans</b> his car.','Dad’s <b>going to clean</b> his car.','cleans → Grundform clean'),
  was:'So machst du aus einem Satz im simple present einen going-to-Satz:',
  schritte:[[V.b('Dad','s'),'Wer? bleibt'],[V.b('’s','v'),'be dazu (Kurzform)'],[V.b('going to','v'),'Plan-Teil'],[V.b('clean','v'),'Verb in Grundform: cleans → clean, goes → go'],[V.b('his car','r'),'Rest bleibt gleich']],
  bsp:[['Dad’s going to clean his car.','Papa wird sein Auto putzen.'],['Emma isn’t going to help.','Emma wird nicht helfen. (doesn’t help → isn’t going to help)']],
  fallen:[['Noah doesn’t going to help.','Noah isn’t going to help.','🚫 Verneint wird mit <b>isn’t</b> – doesn’t fällt weg.'],['He’s going to goes …','He’s going to go …','🧱 goes → Grundform <b>go</b>.']]}]},
fragen:{h:'❓ Fragen & Antworten',rule:'Frage: Am / Is / Are + Wer? + going to + Grundform …?',t:'Fragen & Antworten',
 vis:GV.swap('You','are','watch TV tonight','Are you going to watch TV tonight?'),
 was:'Bei der Frage springt <b>am / is / are</b> nach vorne – vor das Subjekt. <b>going to + Grundform</b> bleibt gleich.',
 warum:'Wie im Deutschen: „Du wirst …“ → „<b>Wirst</b> du …?“ – das Hilfsverb kommt nach vorne.',
 schritte:[[V.b('You are …','s'),'Aussage'],[V.b('Are','v'),'are nach vorne'],[V.b('you','s'),'dann Wer?'],[V.b('going to watch …?','r'),'Rest + Fragezeichen']],
 bsp:[['Are you going to watch TV tonight?','Wirst du heute Abend fernsehen?','',E('📺')],['Is she going to come with us?','Wird sie mit uns kommen?'],['Is it going to rain?','Wird es regnen?','',E('🌧️')]],
 merk:'Am / Is / Are + Wer? + going to + Grundform …?',
 fallen:[['You are going to be okay?','Are you going to be okay?','❓ <b>Are</b> nach vorne.'],['Is she going to come? – Yes, he is.','Is she going to come? – Yes, she is.','👧 she bleibt she.']],
 parts:[{h:'✋ Kurzantworten',vis:KURZ,was:'Kurz antworten: <b>Yes / No</b> + Wer? + <b>am / is / are</b> aus der Frage.',
   schritte:[[V.b('Are','v'),'Hilfsverb aus der Frage nehmen'],[V.b('you → I','s'),'Wer? anpassen: you → I'],[E('✋'),'Yes: lang (Yes, I am.) · No: kurz erlaubt (No, I’m not.)']],
   fallen:[['Yes, I’m.','Yes, I am.','✋ Am Satzende nie abkürzen.'],['Yes, I do.','Yes, I am.','↩️ Frage mit Are → Antwort mit am.']]},
  {h:'📝 Ganze Antworten (full answers)',vis:V.train('No,/x|it/s|isn’t going to sink./v'),
   was:'Ganze Antwort = ganzer Satz: <b>Yes, I’m going to watch TV tonight.</b> · <b>No, it isn’t going to sink.</b>',
   schritte:[[V.b('Yes / No','x'),'Ja oder nein'],[V.b('it','s'),'Wer? als Pronomen: the boat → it, Mike → he'],[V.b('isn’t','v'),'am / is / are (+ not)'],[V.b('going to sink','v'),'Rest aus der Frage übernehmen']],
   bsp:[['Is Mike going to see Amy? – No, he isn’t going to see Amy.','Mike = he'],['Are you going to cook? – Yes, I’m going to cook.','you → I']],
   fallen:[['Is the boat going to sink? – No, he isn’t going to sink.','No, it isn’t going to sink.','🚤 the boat = <b>it</b>.']]},
  {h:'🔎 Die Frage zur Antwort finden',vis:GV.de('Antwort: Yes, <b>I’m</b> going to cry.','<b>Are you</b> going to cry?','Gesucht ist die Frage: I → you · am → Are nach vorne','💬','❓'),
   was:'Manchmal ist die Antwort gegeben und du baust die passende Frage.',
   schritte:[[V.b('I → you','s'),'Wer? umdrehen: I → you, my → your'],[V.b('Are','v'),'passendes be nach vorne'],[V.b('going to …?','r'),'Rest übernehmen + ?']],
   fallen:[['You are going to cry?','Are you going to cry?','❓ <b>Are</b> nach vorne.'],['Is my team going to lose?','Is your team going to lose?','🔁 my → <b>your</b>.']]}]},
plan:{h:'🗓️ Plan oder ☁️ Anzeichen?',rule:'A Plan 🗓️ · B Anzeichen 👀 – beide: am / is / are + going to + Grundform',t:'Plan oder Anzeichen',
 vis:GV.ab(),
 was:'going to hat zwei Aufgaben: <b>A</b> – ein <b>Plan</b> (jemand hat es sich vorgenommen). <b>B</b> – ein <b>Anzeichen</b>: Man sieht jetzt schon, was gleich passiert.',
 warum:'In der Arbeit sollst du A oder B zuordnen. Frag dich: Hat sich das jemand <b>vorgenommen</b> – oder <b>sieht man es kommen</b>?',
 schritte:[[E('🗓️'),'Will das jemand tun? → A Plan'],[E('👀'),'Gibt es einen Hinweis (Look!, Be careful!, The door is unlocked, Wolken …)? → B Anzeichen'],[E('🧱'),'Beide Male gleich: am / is / are + going to + Grundform']],
 bsp:[['I’m going to visit my aunt on Saturday.','A – Plan','',E('🗓️')],['Look at the clouds! It’s going to rain.','B – Anzeichen','',E('☁️')],['Be careful! You’re going to fall!','B – Anzeichen','',E('⚠️')]],
 merk:'A Plan 🗓️ · B Anzeichen 👀 – beide: am / is / are + going to + Grundform',
 fallen:[['Look at the clouds! It rains.','Look at the clouds! It’s going to rain.','☁️ Anzeichen → going to.']],
 parts:[{h:'⏰ Zeitangaben',vis:'<div class="aset">'+['tomorrow','tonight','soon','next week','next summer','on Monday','on the weekend','after breakfast'].map(t=>V.b(t,'t')).join('')+'</div>',
   was:'Zeitangaben zeigen: Es geht um die Zukunft. Sie stehen ganz <b>hinten</b> – oder ganz <b>vorne</b>: <i>On Monday Dave is going to …</i>',
   schritte:[[V.b('on Monday','t'),'on + Wochentag'],[V.b('next week','t'),'next + week / summer'],[E('↔️'),'ganz vorne oder ganz hinten – nie zwischen Wer? und Verb']],
   fallen:[['Dave on Monday is going to play tennis.','On Monday Dave is going to play tennis.','⏰ Zeit ganz vorne oder ganz hinten.']]},
  {h:'🗓️ Der Wochenplaner',vis:PL('Beispiel',[['Tuesday','Tom','play football','⚽'],['Thursday','Mum','bake a cake','🎂']]),
   was:'Aus einem Planer baust du Sätze: <b>On</b> + Tag + Wer? + <b>is going to</b> + Tätigkeit.',
   bsp:[['On Tuesday Tom is going to play football.','Am Dienstag wird Tom Fußball spielen.'],['On Thursday Mum is going to bake a cake.','Am Donnerstag wird Mama einen Kuchen backen.']],
   fallen:[['On Tuesday Tom going to play football.','On Tuesday Tom is going to play football.','🧩 <b>is</b> nicht vergessen.'],['On Friday Mum is going to the movies.','On Friday Mum is going to go to the movies.','🚶 go nicht vergessen.']]},
  {h:'🇩🇪→🇬🇧 Aus dem Deutschen übersetzen',vis:GV.de('Wir <b>besuchen</b> Opa am Sonntag.','We’re <b>going to visit</b> Grandpa on Sunday.','Deutsches Präsens + Zeitangabe = Plan → going to'),
   was:'Im Deutschen sagt man Pläne oft im Präsens („Wir besuchen …“) oder mit „werden“. Im Englischen nimmst du <b>going to</b>.',
   schritte:[[E('🗓️'),'Plan? → going to'],[V.b('aren’t','v'),'„nicht“ → isn’t / aren’t / I’m not'],[V.b('on Sunday','t'),'Zeitangabe ans Ende (oder an den Anfang)']],
   fallen:[['I will bake a cake. (Ich werde … – ein Plan)','I’m going to bake a cake.','🔮 „werden“ bei einem Plan → <b>going to</b>.'],['We don’t visit Grandpa on Sunday.','We aren’t going to visit Grandpa on Sunday.','🗓️ Plan in der Zukunft → going to.']]}]},
able:{h:'💪 <b>be able to</b> · 📋 <b>have to</b>',rule:'can → be able to · must → have to (nach going to)',t:'be able to · have to',
 vis:V.vs('I’m going to/v|can see/v|my cousin./r','I’m going to/v|be able to see/v|my cousin./r','💪 can passt nicht hinter going to'),
 was:'<b>can</b> und <b>must</b> haben keine Grundform. Nach going to brauchst du einen Ersatz: <b>be able to</b> (können) und <b>have to</b> (müssen).',
 warumVis:'<div class="aset">'+V.b('can','v',{lbl:'können'})+E('➜')+V.b('be able to','v',{lbl:'können'})+'</div><div class="aset">'+V.b('must','v',{lbl:'müssen'})+E('➜')+V.b('have to','v',{lbl:'müssen'})+'</div>',
 warum:'Nach going to muss eine Grundform stehen. can und must sind keine – deshalb „verkleiden“ sie sich.',
 schritte:[[V.b('I’m going to','v'),'going to'],[V.b('be able to','v'),'statt can'],[V.b('see','v'),'Verb in Grundform']],
 bsp:[['I’m going to be able to see my cousin next summer.','Ich werde meine Cousine nächsten Sommer sehen können.','',E('☀️')],['We’re going to have to get up early.','Wir werden früh aufstehen müssen.','',E('⏰')],['Are you going to be able to come?','Wirst du kommen können?']],
 merk:'can → be able to · must → have to',
 fallen:[['I’m going to can to see my cousin.','I’m going to be able to see my cousin.','💪 Nach going to steht immer eine Grundform – <i>can</i> hat keine. Darum wird can zu <b>be able to</b>.'],['She’s going to must work.','She’s going to have to work.','📋 must → <b>have to</b>.']],
 parts:[{h:'📋 have to auch ohne going to',vis:GV.de('<b>Musst</b> du morgen mit uns mitkommen?','<b>Do you have to</b> come with us tomorrow?','Frage mit do + have to'),
  was:'Für „müssen“ sagt man oft <b>have to</b>. Die Frage bildest du mit <b>do / does</b>: Do you have to …? · Does she have to …?',
  schritte:[[V.b('I / you / we / they','s'),'have to'],[V.b('he / she / it','s'),'has to'],[V.b('Do / Does …?','v'),'Frage: Do / Does + Wer? + have to …?']],
  bsp:[['Do you have to come with us tomorrow?','Musst du morgen mit uns mitkommen?'],['She has to tidy her room.','Sie muss ihr Zimmer aufräumen.','',E('🧹')]],
  fallen:[['Do you must come?','Do you have to come?','📋 must hat keine Frage mit do → <b>have to</b>.']]}]},
training1:{rule:'Wer? + am / is / are + going to + Grundform',t:'Training ★',vis:GV.plan('Dave','is','play','tennis.',{anim:false}),was:'Erkennen und wählen – zum Warmwerden.',schritte:[[E('👀'),'Satz lesen'],[V.b('am / is / are','v'),'passende Form wählen'],[E('✅'),'prüfen']],merk:'am / is / are + going to + Grundform',fallen:[['Ruby and Jack is going to …','Ruby and Jack are going to …','👥 zwei → are.']]},
training2:{rule:'Langform · Kurzform · not hinter am / is / are · Frage: Hilfsverb vorne',t:'Training ★★',vis:GV.plan('Mia','is','repair','her bike.',{anim:false}),was:'Jetzt schreibst du die Formen selbst – wie in Test 112.',schritte:[[V.b('Wer?','s'),'Wer?'],[V.b('is (not)','v'),'be (+ not)'],[V.b('going to repair','v'),'going to + Grundform']],merk:'not steht hinter am / is / are',fallen:[['I not am going to watch …','I am not going to watch …','🚫 not hinter am.']]},
training3:{rule:'Sätze bauen · ganze Antworten · Fragen finden · übersetzen',t:'Training ★★★',vis:GV.swap('You','are','sing a song','Are you going to sing a song?'),was:'Die schweren Aufgabentypen aus Test 113 und 114 – mit neuen Sätzen.',schritte:[[E('🧩'),'Bausteine ordnen'],[E('💪'),'can → be able to'],[E('🔁'),'Frage: I → you, Hilfsverb vorne']],merk:'can → be able to · Frage: Am / Is / Are vorne',fallen:[['Ben and Max is going to …','Ben and Max are going to …','👥 zwei → are.']]},
detektiv:{rule:'Checkliste: be? going to? Grundform? go? Frage-Stellung? be able to?',t:'Fehlerdetektiv',vis:V.vs('Tom/s|is coming/v|with me./r','Tom/s|is going to come/v|with me./r'),was:'Finde die Fehler, die auf dem Blatt passiert sind – in neuen Sätzen.',schritte:[[E('1️⃣'),'am / is / are da?'],[E('2️⃣'),'going to + Grundform?'],[E('3️⃣'),'go nicht vergessen?'],[E('4️⃣'),'Frage: Hilfsverb vorne?']],merk:'be + going to + Grundform',fallen:[['I’m going to can see …','I’m going to be able to see …','💪 Statt can nach going to: <b>be able to</b> – genau so hört man es im Satz.']]},
hoeren:{rule:'Kurzformen hören · Frage ↗ · going to go',t:'Hören & Aussprache',vis:'<div class="aset">'+V.b('I’m going to','v',{lbl:'„aim gouing tu“'})+V.b('they’re','s',{lbl:'= their / there'})+'</div>',was:'Hören, verstehen und nachsprechen.',warum:'Im Gespräch klingt going to oft verschluckt – trotzdem musst du es erkennen.',schritte:[[E('🔊'),'anhören'],[E('👂'),'Kurzform? Frage?'],[E('🗣️'),'nachsprechen']],merk:'Hören → erkennen → nachsprechen',fallen:[['I’m gonna go. (geschrieben)','I’m going to go.','✍️ <b>gonna</b> sagt man nur – schreiben: going to.']]}
});

})();
window.HUBCAP("en-going-to");
(function(){
/* Lektion: Wortstellung im Aussagesatz (Englisch-Hausaufgabe 10.11.2026, Test 115) */
const {F,merk,attn,tip,hoer,card,spk}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det}=X;
const {tf,tap}=GX;const B=BX;
const E=e=>`<span class="big-ic">${e}</span>`;
const BOX=(t,ws)=>`<div class="gplanner"><div class="gpl-h">🧺 ${t}</div><div class="aset">${ws.map(w=>V.b(w,'r')).join('')}</div></div>`;
window.LESSON={slug:'en-wortstellung',title:'Wortstellung im Satz',kicker:'Hausaufgabe 10.11. · Abgabe 17.11.',fr:'Subjekt → Prädikat → Objekt → Ort → Zeit',icon:'🧩',color:'#7c3aed',testN:8,
 intro:'Alles zum Arbeitsblatt <b>Test 115</b>: Subjekt finden, Prädikat mit <b>Hilfsverb</b> und <b>Vollverb</b>, die feste Reihenfolge <b>S → P → O → Ort → Zeit</b>, Person vor Sache und der englische <b>Nebensatz</b>.'};
window.CHAPTERS=[
/* 1 – Subjekt */
{id:'subjekt',kind:'Regel',icon:'👤',title:'Das Subjekt: Wer oder was?',sub:'Wer tut etwas? – das Subjekt steht vor dem Verb',lv:1,
html:card('So findest du das Subjekt','🔎',`${GV.predLeg()}${GV.pred('My little sister/s|plays/m|the piano./r')}<p class="legend">Frage: <b>Wer oder was</b> spielt? → <b>My little sister</b>. Begleiter wie <i>my, our, the, Ms</i> gehören dazu.</p>`),
ex:[
 mc('Was ist das Subjekt? <b>The dog eats a bone.</b>',['The dog','eats','a bone','The dog eats'],'🐶 Wer frisst? → <b>The dog</b>. Das Subjekt steht vor dem Verb.',{lv:1}),
 mc('Was ist das Subjekt? <b>We want pizza.</b>',['We','want','pizza','want pizza'],'🍕 Frag: <i>Wer</i> will etwas? Die Antwort ist das Subjekt → <b>We</b>.',{lv:1}),
 tap('Tippe das ganze <b>Subjekt</b> an.','Mr Brown reads the newspaper.',[0,1],'👨 Wer liest? → <b>Mr Brown</b> – Mr gehört zum Namen.',{lv:1}),
 tap('Tippe das ganze <b>Subjekt</b> an.','She is very tired.',[0],'👧 Frag: <i>Wer</i> ist müde? Die Antwort ist das Subjekt → <b>She</b>.',{lv:1}),
 tap('Tippe das ganze <b>Subjekt</b> an.','My little sister plays the piano.',[0,1,2],'👧 Wer spielt? → <b>My little sister</b> – drei Wörter.',{lv:2}),
 tap('Tippe das ganze <b>Subjekt</b> an.','Our teacher can help us.',[0,1],'👩‍🏫 Wer kann helfen? → <b>Our teacher</b>.',{lv:2}),
 tap('Tippe das ganze <b>Subjekt</b> an.','Dogs love long walks.',[0],'🐕 Wer liebt? → <b>Dogs</b> (mehrere Hunde allgemein).',{lv:2}),
 seg('Subjekt oder nicht?',['Subjekt','kein Subjekt'],[['<b>Ben</b> gives Lily a present.','Subjekt'],['Ben gives <b>Lily</b> a present.','kein Subjekt'],['Ben gives Lily <b>a present</b>.','kein Subjekt'],['<b>The children</b> are happy.','Subjekt']],'🔎 Subjekt = wer etwas <b>tut</b>. Lily bekommt nur etwas (Objekt).',{lv:3}),
]},
/* 2 – Prädikat */
{id:'praedikat',kind:'Regel',icon:'⚙️',title:'Das Prädikat: Hilfsverb + Vollverb',sub:'gestrichelt = Hilfsverb · durchgezogen = Vollverb',lv:1,
html:card('Hilfsverben','🧰','<table class="t"><tr><th>Hilfsverb (gestrichelt)</th><th>Bedeutung</th></tr><tr><td><b>can</b> · can’t</td><td>kann · kann nicht</td></tr><tr><td><b>must</b></td><td>muss</td></tr><tr><td><b>will</b> · won’t</td><td>wird · wird nicht</td></tr><tr><td><b>am / is / are</b> (going to)</td><td>Zukunft: going to</td></tr><tr><td><b>do / does / don’t / doesn’t</b></td><td>Fragen und Verneinung</td></tr></table><p class="legend">Das <b>Vollverb</b> sagt, was jemand <b>tut</b>: swim, help, give, play … Steht nur <b>ein</b> Verb da (gives, want, is), ist es das Vollverb.</p>'),
ex:[
 seg('Hilfsverb oder Vollverb?',['Hilfsverb','Vollverb'],[['We <b>can</b> swim.','Hilfsverb'],['We can <b>swim</b>.','Vollverb'],['She <b>won’t</b> come.','Hilfsverb'],['She won’t <b>come</b>.','Vollverb']],'🧰 can / won’t helfen nur · 🏃 swim / come = das Tun.',{lv:1}),
 mc('Was ist das <b>Vollverb</b>? <b>Tom must clean his room.</b>',['clean','must','Tom','room'],'🧹 Was tut Tom? → <b>clean</b>. must ist das Hilfsverb.',{lv:1}),
 mc('Was ist das <b>Hilfsverb</b>? <b>They will visit us.</b>',['will','visit','They','us'],'🧰 <b>will</b> hilft (Zukunft) · visit = Vollverb.',{lv:1}),
 seg('Hilfsverb oder Vollverb?',['Hilfsverb','Vollverb'],[['Dad <b>is</b> going to cook.','Hilfsverb'],['Dad is going to <b>cook</b>.','Vollverb'],['Mia <b>plays</b> tennis.','Vollverb'],['I <b>don’t</b> like fish.','Hilfsverb']],'🧰 is (going to) / don’t helfen · 🏃 cook / plays / like = Vollverb. Ein einzelnes Verb (plays) ist das Vollverb.',{lv:2}),
 tap('Tippe das ganze <b>Prädikat</b> an (Hilfsverb + Vollverb).','Lily can ride a horse.',[1,2],'⚙️ <b>can ride</b> = Hilfsverb + Vollverb.',{lv:2}),
 tap('Tippe das ganze <b>Prädikat</b> an.','My parents won’t buy a dog.',[2,3],'⚙️ <b>won’t buy</b> = Hilfsverb + Vollverb.',{lv:2}),
 tap('Tippe nur das <b>Vollverb</b> an.','You must tidy your desk.',[2],'🧹 Was tust du? → <b>tidy</b> (durchgezogen).',{lv:3}),
 tap('Tippe nur das <b>Hilfsverb</b> an.','Ben will help his grandma.',[1],'🧰 <b>will</b> hilft nur (gestrichelt) · help = Vollverb.',{lv:3}),
]},
/* 3 – Satzbau S-P-O-Ort-Zeit */
{id:'satzbau',kind:'Regel',icon:'🚂',title:'Der Satz-Zug: S → P → O → Ort → Zeit',sub:'Person vor Sache · Wo vor Wann',lv:2,
html:merk('🚂 Feste Reihenfolge',`${V.train('Ben/s|plays/v|football/o|in the park/w|on Sundays./t',{labels:true})}<p>Subjekt → Prädikat → Objekt → <b>Ort</b> (wo?) → <b>Zeit</b> (wann?)</p>`,'blue'),
ex:[
 mc('Welcher Satz hat die richtige Reihenfolge?',['Ben plays football in the park.','Ben football plays in the park.','Plays Ben football in the park.','In the park plays Ben football.'],'🚂 Subjekt (Ben) → Prädikat (plays) → Objekt (football) → Ort.',{fr:true,lv:1}),
 seg('Ort oder Zeit?',['Ort','Zeit'],[['in the park','Ort'],['on Sundays','Zeit'],['at school','Ort'],['tomorrow','Zeit']],'📍 wo? → Ort · ⏰ wann? → Zeit.',{lv:1}),
 mc('Was steht zuerst: Ort oder Zeit? <b>We have lunch … .</b>',['at school at 12 o’clock','at 12 o’clock at school'],'📍 Wo vor ⏰ Wann: at school at 12 o’clock.',{lv:1}),
 ord('Bilde den Satz.',['Mia','reads','a book','in bed','every evening','.'],'🚂 Mia → reads → a book → in bed (Ort) → every evening (Zeit).',[],{lv:2}),
 ord('Bilde den Satz (Person vor Sache).',['Mum','gives','me','an apple','.'],'👤 Person (me) vor 🍎 Sache (an apple).',[],{lv:2}),
 ord('Bilde den Satz.',['Our coach','won’t','give','us','a break','today','.'],'👤 give + us (Person) + a break (Sache) + today (Zeit).',[],{lv:2}),
 ord('Bilde den Satz.',['The kids','can','play','in the garden','after lunch','.'],'🚂 S → can play → Ort → Zeit.',['After lunch the kids can play in the garden.'],{lv:3}),
 wr('Übersetze: <b>Tom spielt am Samstag im Park Fußball.</b>',B('Tom plays football in the park on {Saturday|Saturdays}.','On {Saturday|Saturdays} Tom plays football in the park.'),'🚂 Tom plays football (O) in the park (Ort) on Saturday (Zeit).',{lv:3}),
]},
/* 4 – Nebensatz */
{id:'nebensatz',kind:'Regel',icon:'🔗',title:'Der Nebensatz: because, when, if, that',sub:'Anders als im Deutschen: Das Verb bleibt beim Subjekt',lv:2,
html:card('Bindewörter für Nebensätze','🔗','<table class="t"><tr><td><b>because</b></td><td>weil</td></tr><tr><td><b>when</b></td><td>wenn / als</td></tr><tr><td><b>if</b></td><td>falls / wenn</td></tr><tr><td><b>that</b></td><td>dass</td></tr></table>'+GV.neben()),
ex:[
 mc('Welcher Nebensatz ist richtig?',['… because I am tired.','… because I tired am.','… because am I tired.'],'🧷 Im Englischen bleibt <b>I am</b> zusammen – das Verb rutscht nicht ans Ende.',{fr:true,lv:1}),
 mc('Welcher Satz ist richtig?',['I think that Ben is right.','I think that Ben right is.','I think that is Ben right.'],'🔗 that + Ben (S) + is (P) + right.',{fr:true,lv:1}),
 seg('Richtig oder falsch gebaut?',['richtig','falsch'],[['We stay inside when it rains.','richtig'],['We stay inside when it rains not.','falsch'],['She is happy because her friends are here.','richtig'],['She is happy because her friends here are.','falsch']],'🧷 Nebensatz: Bindewort → Subjekt → Prädikat → Rest.',{lv:2}),
 ord('Bilde den Satz.',['I’m','hungry','because','I','didn’t','have','breakfast','.'],'🔗 because + I (S) + didn’t have (P) + breakfast.',[],{lv:2}),
 ord('Bilde den Satz.',['When','Dad','comes','home',',','we','eat','dinner','.'],'🔗 When + Dad (S) + comes (P) … , we eat dinner.',['We eat dinner when Dad comes home.'],{lv:2}),
 det('Finde den Fehler.','I can’t come because I [homework must do|must do homework].','🧷 Kein deutsches Verb-am-Ende: because I <b>must do</b> homework.',{lv:3}),
 wr('Übersetze: <b>Ich bleibe zu Hause, weil ich krank bin.</b>',B('{I’m|I am} staying at home because {I’m|I am} ill.','I stay at home because {I’m|I am} {ill|sick}.','{I’m|I am} staying at home because {I’m|I am} sick.','{I’m|I am} staying home because {I’m|I am} {ill|sick}.','I stay home because {I’m|I am} {ill|sick}.'),'🔗 because + I + am + ill – Subjekt und Verb bleiben zusammen.',{lv:3}),
 wr('Übersetze: <b>Wenn es regnet, spielen wir drinnen.</b>',B('When it rains{,|} we play inside.','We play inside when it rains.','If it rains{,|} we play inside.','We play inside if it rains.','When it rains{,|} we play indoors.','We play indoors when it rains.'),'🔗 When + it (S) + rains (P), we play inside.',{lv:3}),
]},
/* 5 – Regeln im Check */
{id:'regeln',kind:'Regel',icon:'📏',title:'Die Regeln im Check: true or false?',sub:'Deutsch und Englisch im Vergleich',lv:2,
html:tip('Im Deutschen steht das Verb im Aussagesatz an <b>Platz 2</b> – sogar vor dem Subjekt („Morgen <b>spiele</b> ich …“). Im Englischen steht das <b>Subjekt immer vor dem Prädikat</b>: Tomorrow <b>I play</b> …','🇩🇪🇬🇧'),
ex:[
 mc('Welcher Satz ist richtig?',['Tomorrow I am going to visit Ben.','Tomorrow am I going to visit Ben.','Tomorrow going to I am visit Ben.'],'🇬🇧 Auch nach einer Zeitangabe vorne: <b>Subjekt → Prädikat</b>: Tomorrow I am going …',{fr:true,lv:1}),
 mc('Welcher Satz ist richtig?',['On Sundays we sleep late.','On Sundays sleep we late.','On Sundays late we sleep.'],'🇬🇧 On Sundays + <b>we</b> (S) + <b>sleep</b> (P).',{fr:true,lv:1}),
 tf('Stimmt das?',[['In an English statement the subject comes before the verb.',true],['The object usually comes before the verb.',false],['Place (wo?) usually comes before time (wann?).',true],['In a subordinate clause (because …) the verb moves to the end.',false],['A time phrase can stand at the very beginning or at the very end.',true]],'🚂 S → P → O → Ort → Zeit – auch im Nebensatz. Zeit: ganz vorne oder ganz hinten.',{lv:2}),
 det('Finde den Fehler.','Today [play we|we play] basketball in the gym.','🇬🇧 Nach Today kein Platztausch: Today <b>we play</b> …',{lv:2}),
 det('Finde die zwei Fehler.','Next week [goes Lily|Lily goes] to Spain because her aunt [there lives|lives there].','🇬🇧 Next week <b>Lily goes</b> · because her aunt <b>lives there</b>.',{lv:3}),
]},
/* 6 – Training leicht */
{id:'w-training1',kind:'Training ★',icon:'🌱',title:'Training ★: finden & erkennen',sub:'Subjekt · Hilfsverb · Vollverb',lv:1,
html:GV.predLeg()+GV.pred('Our teacher/s|can/a|give/m|us a good tip./r'),
ex:[
 tap('Tippe das ganze <b>Subjekt</b> an.','The old man feeds the birds.',[0,1,2],'👴 Wer füttert? → <b>The old man</b>.',{lv:1}),
 tap('Tippe das ganze <b>Subjekt</b> an.','Jack and Ruby are best friends.',[0,1,2],'👦👧 Wer sind Freunde? → <b>Jack and Ruby</b>.',{lv:1}),
 tap('Tippe das <b>Hilfsverb</b> an.','I must go to the dentist.',[1],'🧰 <b>must</b> hilft · go = Vollverb.',{lv:1}),
 tap('Tippe das <b>Vollverb</b> an.','The kids will build a snowman.',[3],'⛄ Was tun sie? → <b>build</b> · will = Hilfsverb.',{lv:1}),
 seg('Subjekt, Hilfsverb oder Vollverb?',['Subjekt','Hilfsverb','Vollverb'],[['<b>Sam</b> can dance.','Subjekt'],['Sam <b>can</b> dance.','Hilfsverb'],['Sam can <b>dance</b>.','Vollverb']],'👤 wer → Subjekt · 🧰 can → Hilfsverb · 💃 dance → Vollverb.',{lv:1}),
 mc('Welcher Satz hat die richtige Reihenfolge?',['Emma drinks milk every morning.','Emma every morning drinks milk.','Every morning drinks Emma milk.'],'🚂 Der Satz-Zug fährt immer gleich: Subjekt → Prädikat → Objekt → <b>Zeit am Ende</b>.',{fr:true,lv:1}),
]},
/* 7 – Training mittel */
{id:'w-training2',kind:'Training ★★',icon:'🌿',title:'Training ★★: Sätze ordnen',sub:'Satzpuzzle mit Objekt, Ort und Zeit',lv:2,
html:tip('Lege zuerst <b>Wer?</b> und das <b>Prädikat</b>. Dann: wen / was? → wo? → wann?','🚂'),
ex:[
 ord('Bilde den Satz.',['Max','can','run','very fast','.'],'🏃 Max (S) + can run (P) + very fast.',[],{lv:2}),
 ord('Bilde den Satz.',['Grandma','tells','us','a story','.'],'👤 tells + us (Person) + a story (Sache).',[],{lv:2}),
 ord('Bilde den Satz.',['We','are going to','meet','our friends','at the cinema','tonight','.'],'🚂 S → P → O → Ort (at the cinema) → Zeit (tonight).',['Tonight we are going to meet our friends at the cinema.'],{lv:2}),
 ord('Bilde den Satz.',['The dog','plays','with its ball','in the garden','.'],'🐶 The dog (S) + plays (P) + with its ball + in the garden.',[],{lv:2}),
 ord('Bilde den Satz.',['Mr Green','won’t','show','us','the film','.'],'👤 won’t show + us + the film.',[],{lv:2}),
 ord('Bilde den Satz.',['I','can’t','play','because','I','am','ill','.'],'🔗 because + I + am + ill.',[],{lv:3}),
]},
/* 8 – Training schwer */
{id:'w-training3',kind:'Training ★★★',icon:'🌳',title:'Training ★★★: Bausteine-Kasten & Übersetzen',sub:'Wie Test 115 · Ex. 3 – mit eigenen Sätzen',lv:3,
html:tip('Im Kasten sind Bausteine aus <b>drei</b> Sätzen gemischt. Suche für jeden Satz: Subjekt → Prädikat → Rest. Verbform anpassen, wenn nötig (he / she / it → <b>-s</b>).','🧺'),
ex:[
 wr('Baue aus dem Kasten den Satz mit <b>Lily</b>.',B('Lily can ride a horse very well.'),'🐴 Lily (S) + can ride (P) + a horse (O) + very well.',{lv:3,img:BOX('Bausteine-Kasten',['Lily','sleeps','the baby','can','in its cot','ride','my dad','a horse','will','very well','cook','pizza tonight'])}),
 wr('Baue aus dem Kasten den Satz mit <b>my dad</b>.',B('My dad will cook pizza tonight.'),'🍕 My dad (S) + will cook (P) + pizza + tonight.',{lv:3,img:BOX('Bausteine-Kasten',['Lily','sleeps','the baby','can','in its cot','ride','my dad','a horse','will','very well','cook','pizza tonight'])}),
 wr('Baue aus dem Kasten den Satz mit <b>the baby</b>.',B('The baby sleeps in its cot.'),'👶 The baby (S) + sleeps (P) + in its cot (Ort).',{lv:3,img:BOX('Bausteine-Kasten',['Lily','sleeps','the baby','can','in its cot','ride','my dad','a horse','will','very well','cook','pizza tonight'])}),
 wr('Übersetze: <b>Heute Abend sehen wir einen Film.</b>',B('Tonight we{’re going to| are going to|} watch a film.','We{’re going to| are going to|} watch a film tonight.','Tonight we{’re going to| are going to|} see a film.','We{’re going to| are going to|} see a film tonight.','{This evening|Tonight} we{’re going to| are going to|} watch a {film|movie}.','We{’re going to| are going to|} watch a {film|movie} {this evening|tonight}.'),'🇬🇧 kein Platztausch: Tonight <b>we watch</b> … (oder: We watch a film tonight.)',{lv:3}),
 wr('Übersetze: <b>Mein Bruder gibt mir sein Fahrrad.</b>',B('My brother gives me his bike.','My brother gives me his bicycle.','My brother gives his bike to me.'),'👤 gives + me (Person) + his bike (Sache).',{lv:3}),
 wr('Übersetze: <b>Ich weiß, dass du müde bist.</b>',B('I know {that |}{you are|you’re} tired.'),'🔗 that + you (S) + are (P) + tired – nicht <s>that you tired are</s>.',{lv:3}),
]},
/* 9 – Hören & Aussprache */
{id:'w-hoeren',kind:'Hören & Aussprache',icon:'🎧',title:'Hören & Aussprache',sub:'Satzteile heraushören · Nebensätze verstehen',lv:2,
html:hoer(`<p>Englische Sätze haben eine Melodie: Die wichtigen Wörter (<b>Subjekt</b>, <b>Vollverb</b>, <b>Objekt</b>) werden betont, kleine Wörter wie <i>a, the, to, can</i> sind leise.</p><p>${F('Janet can swim very fast.')} – betont: JAnet · SWIM · FAST</p><p>${F('because')} spricht man „bi-KOS“.</p>`),
ex:[
 mc('Hör zu: Wer tut etwas? (Subjekt)',['the little boy','the ball','the window','the garden'],'👦 «The little boy kicks the ball.» – wer kickt? → the little boy.',{au:'The little boy kicks the ball.',lv:1}),
 mc('Hör zu: Welches Hilfsverb hörst du?',['can’t','can','must','will'],'🧰 «can’t» – mit t am Ende: kann nicht.',{au:'I can’t find my keys.',say:false,lv:1}),
 mc('Hör zu: Welcher Satz ist es?',['I’m late because the bus is slow.','I’m late because slow is the bus.'],'🔗 because + the bus (S) + is (P) + slow.',{au:'I’m late because the bus is slow.',say:false,lv:1}),
 gapw('Hör zu und ergänze.','We play {0} in the park {1}.',[['football'],['on Sundays']],'🚂 Hinter dem Verb kommt erst das Objekt, dann der <b>Ort</b>, ganz hinten die <b>Zeit</b>.',{au:'We play football in the park on Sundays.',lv:2}),
 gapw('Hör zu und ergänze.','Our teacher {0} give us any homework.',[['won’t',"won't"]],'🧰 won’t ist die Kurzform von <b>will not</b> – ein Hilfsverb mit Verneinung, das Vollverb folgt danach.',{au:'Our teacher won’t give us any homework.',lv:2}),
 gapw('Hör zu und ergänze.','I’m happy because my {0} {1} here.',[['friends'],['are']],'🔗 because my friends <b>are</b> here – Verb nach dem Subjekt.',{au:'I’m happy because my friends are here.',lv:2}),
]},
];
window.TEST_EX=[
 tap('Tippe das ganze <b>Subjekt</b> an.','My best friend lives in London.',[0,1,2],'👤 Wer wohnt? → My best friend.',{ref:'subjekt',tag:'Subjekt'}),
 tap('Tippe das <b>Hilfsverb</b> an.','We will win the match.',[1],'🧰 <b>will</b> hilft nur (gestrichelt) – die eigentliche Tätigkeit ist das Vollverb danach (durchgezogen).',{ref:'praedikat',tag:'Hilfsverb'}),
 seg('Hilfsverb oder Vollverb?',['Hilfsverb','Vollverb'],[['She <b>must</b> stay.','Hilfsverb'],['She must <b>stay</b>.','Vollverb']],'🧰 must hilft · stay = Tun.',{ref:'praedikat',tag:'Prädikat'}),
 ord('Bilde den Satz.',['Ruby','visits','her grandma','in Leeds','every summer','.'],'🚂 S → P → O → Ort → Zeit.',[],{ref:'satzbau',tag:'S-P-O-Ort-Zeit'}),
 ord('Bilde den Satz.',['Dad','buys','us','ice cream','.'],'👤 Bekommt jemand etwas, kommt die <b>Person zuerst</b>, dann die Sache: give <b>us</b> homework.',[],{ref:'satzbau',tag:'Person vor Sache'}),
 mc('Welcher Satz ist richtig?',['I’m sad because it is raining.','I’m sad because it raining is.','I’m sad because is it raining.'],'🔗 because + it + is raining.',{fr:true,ref:'nebensatz',tag:'Nebensatz'}),
 tf('Stimmt das?',[['Time phrases usually stand at the very end of the sentence.',true],['In English statements the verb can come before the subject.',false]],'🚂 Zeit am Ende (oder ganz vorne) · Subjekt vor Verb.',{ref:'regeln',tag:'Regeln'}),
 det('Finde den Fehler.','After school [watch I|I watch] TV.','🇬🇧 After school <b>I watch</b> TV.',{ref:'regeln',tag:'kein Platztausch'}),
 wr('Übersetze: <b>Wir spielen morgen im Garten.</b>',B('We{’re going to| are going to|} play in the garden tomorrow.','Tomorrow we{’re going to| are going to|} play in the garden.'),'🚂 Ort (in the garden) vor Zeit (tomorrow).',{ref:'satzbau',tag:'Übersetzen'}),
];
H.setRun({subjekt:5,praedikat:6,satzbau:6,nebensatz:6,regeln:4,'w-training1':5,'w-training2':5,'w-training3':5,'w-hoeren':5},{subjekt:[2],praedikat:[0],satzbau:[4],nebensatz:[0,5],regeln:[2],test:[3,5]});
H.setIntro({
_lesson:{tab:'',vis:V.train('Ben/s|plays/v|football/o|in the park/w|on Sundays./t',{labels:true}),
 was:'Englische Sätze sind wie ein <b>Zug</b> mit fester Wagen-Reihenfolge.',
 warum:'Genau das kommt in Test 115: Subjekt unterstreichen, Prädikat markieren, Sätze bauen, Regeln prüfen.',
 schritte:[[V.b('Subjekt','s'),'Wer?'],[V.b('Prädikat','v'),'Hilfsverb + Vollverb'],[V.b('Objekt','o'),'wen / was?'],[V.b('Ort · Zeit','w'),'wo? → wann?']],
 merk:'S → P → O → Ort → Zeit – auch im Nebensatz',
 fallen:[['… because I tired am.','… because I am tired.','🧷 Das Verb rutscht nicht ans Ende.']]},
subjekt:{h:'👤 Das Subjekt',rule:'Subjekt = Wer oder was tut etwas? Es steht vor dem Prädikat.',t:'Das Subjekt',
 vis:GV.pred('Ms Taylor/s|gives/m|her son a sandwich./r'),
 was:'Das <b>Subjekt</b> ist der Satzteil, der etwas <b>tut</b> (oder ist). Es kann ein Wort sein (<i>He</i>, <i>Children</i>) oder mehrere (<i>Ms Taylor</i>, <i>My little sister</i>).',
 warum:'Ohne Subjekt kein englischer Satz. Und: Es steht im Aussagesatz <b>immer vor</b> dem Verb.',
 schritte:[[V.b('gives','v'),'Verb suchen'],[E('❓'),'fragen: Wer oder was gibt?'],[V.b('Ms Taylor','s'),'Antwort = Subjekt – mit allen Begleitern (Ms, my, the …)']],
 bsp:[['Ms Taylor gives her son a sandwich.','Ms Taylor = Subjekt'],['Children want tasty food.','Children = Subjekt','',E('🧒')],['My little sister plays the piano.','My little sister = Subjekt','',E('🎹')]],
 merk:'Subjekt = Wer oder was? – steht vor dem Prädikat',
 fallen:[['Subjekt nur: Taylor','Ms Taylor gives her son a sandwich.','👩 <b>Ms</b> gehört zum Namen – das Subjekt ist <b>Ms Taylor</b>.'],['Subjekt: her son','Ms Taylor gives her son a sandwich.','🎁 Wer gibt? <b>Ms Taylor</b> – her son bekommt nur etwas.']]},
praedikat:{h:'⚙️ Das Prädikat',rule:'Prädikat = Hilfsverb (gestrichelt) + Vollverb (durchgezogen)',t:'Das Prädikat',
 vis:GV.predLeg()+GV.pred('Tom/s|must/a|clean/m|his room today./r'),
 was:'Das <b>Prädikat</b> ist der Verb-Teil. Oft hat es zwei Teile: ein <b>Hilfsverb</b> (can, must, will, won’t, am / is / are …) und ein <b>Vollverb</b> (clean, swim, give …).',
 warumVis:'<div class="aset">'+V.b('must','a',{lbl:'Hilfsverb'})+V.b('clean','m',{lbl:'Vollverb'})+'</div>',
 warum:'Das Hilfsverb „hilft“ nur (kann, muss, wird). Was wirklich <b>getan</b> wird, sagt das Vollverb.',
 schritte:[[V.b('Tom','s'),'Subjekt finden'],[V.b('must','a'),'Hilfsverb gestrichelt: can, must, will, won’t, am / is / are, do / does'],[V.b('clean','m'),'Vollverb durchgezogen: das Tun'],[V.b('gives','m'),'nur ein Verb? → es ist das Vollverb']],
 bsp:[['We can swim very fast.','can = Hilfsverb · swim = Vollverb','',E('🏊')],['She won’t eat the soup.','won’t = Hilfsverb · eat = Vollverb','',E('🥣')],['They are going to play football.','are (going to) = Hilfsverb · play = Vollverb','',E('⚽')]],
 merk:'Hilfsverb (gestrichelt) + Vollverb (durchgezogen) = Prädikat',
 fallen:[['will = Vollverb','I will help you.','🧰 will (Hilfsverb, gestrichelt) zeigt nur die Zukunft – das Tun ist <b>help</b> (Vollverb).'],['Prädikat: nur must','Layla must do her homework.','⚙️ Beide Teile – Hilfsverb <b>must</b> und Vollverb <b>do</b> – gehören zum Prädikat.']]},
satzbau:{h:'🚂 Der Satz-Zug',rule:'S → P → O → Ort → Zeit · Person vor Sache · Wo vor Wann',t:'Der Satz-Zug',
 vis:V.train('Ben/s|plays/v|football/o|in the park/w|on Sundays./t',{labels:true}),
 was:'Im englischen Aussagesatz ist die Reihenfolge fest: <b>Subjekt → Prädikat → Objekt → Ort → Zeit</b>.',
 warumVis:GV.de('Am Sonntag <b>spielt</b> Ben im Park Fußball.','Ben <b>plays</b> football in the park on Sundays.','🇩🇪 vieles darf nach vorne · 🇬🇧 fester Zug'),
 warum:'Im Deutschen darf vieles nach vorne rutschen. Im Englischen bleiben <b>Subjekt und Prädikat</b> zusammen – Objekt, Ort und Zeit kommen <b>danach</b>.',
 schritte:[[V.b('Ben','s'),'Subjekt: Wer?'],[V.b('plays','v'),'Prädikat'],[V.b('football','o'),'Objekt: wen / was?'],[V.b('in the park','w'),'Ort: wo?'],[V.b('on Sundays','t'),'Zeit: wann? (oder ganz vorne)']],
 bsp:[['Ben plays football in the park on Sundays.','Ben spielt sonntags im Park Fußball.','',E('⚽')],['We have lunch at school at 12 o’clock.','Wir essen um 12 Uhr in der Schule zu Mittag.','',E('🍽️')]],
 merk:'S → P → O → Ort → Zeit (Wo vor Wann)',
 fallen:[['Ben football plays.','Ben plays football.','🚂 Objekt <b>nach</b> dem Prädikat.'],['We play on Sundays in the park.','We play in the park on Sundays.','📍 Wo vor ⏰ Wann.']],
 parts:[{h:'👤 Person vor Sache',vis:V.train('Our teacher/s|won’t give/v|us/o|any homework./o'),
   was:'Bei Verben wie <b>give, show, tell, buy</b> gibt es zwei Objekte. Erst die <b>Person</b>, dann die <b>Sache</b>.',
   schritte:[[V.b('won’t give','v'),'Prädikat'],[V.b('us','o'),'wem? – Person'],[V.b('any homework','o'),'was? – Sache']],
   bsp:[['Mum gives me an apple.','Mama gibt mir einen Apfel.','',E('🍎')],['Grandma tells us a story.','Oma erzählt uns eine Geschichte.','',E('📖')]],
   fallen:[['Mum gives an apple me.','Mum gives me an apple.','👤 Person vor 🍎 Sache.']]},
  {h:'⏰ Zeit ganz vorne?',vis:V.train('After school/t|we/s|play/v|football/o|in the park./w'),
   was:'Die Zeit darf auch <b>ganz vorne</b> stehen. Dann kommt trotzdem sofort das <b>Subjekt</b> und dann das Prädikat.',
   schritte:[[V.b('After school','t'),'Zeit vorne'],[V.b('we','s'),'Subjekt'],[V.b('play','v'),'Prädikat']],
   fallen:[['After school play we football.','After school we play football.','🇬🇧 kein Platztausch wie im Deutschen.']]}]},
nebensatz:{h:'🔗 Der Nebensatz',rule:'Auch im Nebensatz: Subjekt → Prädikat (das Verb rutscht NICHT ans Ende).',t:'Der Nebensatz',
 vis:GV.neben(),
 was:'Nebensätze beginnen mit <b>because</b> (weil), <b>when</b> (wenn / als), <b>if</b> (falls) oder <b>that</b> (dass). Auch dort gilt: <b>Subjekt → Prädikat</b>.',
 warum:'Im Deutschen rutscht das Verb im Nebensatz ans Ende („weil ich müde <b>bin</b>“). Im Englischen nicht – das ist der typische Fehler!',
 schritte:[[V.b('because','x'),'Bindewort'],[V.b('I','s'),'Subjekt'],[V.b('am','v'),'Prädikat – gleich danach'],[V.b('tired','r'),'Rest']],
 bsp:[['I’m happy because my friends are here.','Ich bin froh, weil meine Freunde da sind.','',E('🥳')],['When it rains, we stay inside.','Wenn es regnet, bleiben wir drinnen.','',E('🌧️')],['I think that Ben is right.','Ich glaube, dass Ben recht hat.']],
 merk:'Nebensatz: Bindewort → Subjekt → Prädikat → Rest',
 fallen:[['… because I tired am.','… because I am tired.','🧷 Verb nicht ans Ende.'],['… when comes Dad home.','… when Dad comes home.','👤 Subjekt vor Verb.']]},
regeln:{h:'📏 Die Regeln im Check',rule:'S vor P – immer · O, Ort, Zeit danach · Zeit: ganz hinten oder ganz vorne',t:'Regeln im Check',
 vis:GV.de('Morgen <b>spiele</b> ich Fußball.','Tomorrow <b>I play</b> football.','🇩🇪 Verb an Platz 2 · 🇬🇧 Subjekt vor Verb'),
 was:'Hier prüfst du Regel-Sätze: Stimmen sie (<b>true</b>) oder nicht (<b>false</b>)?',
 warum:'In Test 115 sollst du solche Regeln bewerten – dafür musst du die Regeln wirklich verstanden haben.',
 schritte:[[E('📖'),'Regel genau lesen'],[E('🧪'),'mit einem Beispielsatz testen'],[E('✅'),'true oder false']],
 bsp:[['Tomorrow I play football.','Subjekt vor Verb – auch nach Tomorrow'],['We play in the park on Sundays.','Ort vor Zeit, beides nach dem Prädikat']],
 merk:'Subjekt vor Prädikat – immer, auch im Nebensatz',
 fallen:[['Tomorrow play I football.','Tomorrow I play football.','🇬🇧 kein Platztausch.']]},
'w-training1':{rule:'Subjekt · Hilfsverb · Vollverb finden',t:'Training ★',vis:GV.pred('Sam/s|can/a|dance/m|very well./r'),was:'Erst finden und erkennen.',schritte:[[V.b('Subjekt','s'),'Wer?'],[V.b('Hilfsverb','a'),'gestrichelt'],[V.b('Vollverb','m'),'durchgezogen']],merk:'Subjekt → Hilfsverb → Vollverb',fallen:[['old man feeds the birds (Subjekt nur: old man)','The old man feeds the birds.','👴 Der Begleiter <b>The</b> gehört mit zum Subjekt: <b>The old man</b>.']]},
'w-training2':{rule:'S → P → O → Ort → Zeit · Person vor Sache',t:'Training ★★',vis:V.train('Grandma/s|tells/v|us/o|a story./o'),was:'Satzpuzzle mit Objekt, Ort und Zeit.',schritte:[[V.b('Wer?','s'),'Subjekt'],[V.b('Prädikat','v'),'Prädikat'],[V.b('Rest','o'),'wen/was → wo → wann']],merk:'Person vor Sache · Wo vor Wann',fallen:[['Grandma tells a story us.','Grandma tells us a story.','👤 Bekommt jemand etwas, kommt die <b>Person zuerst</b>, dann die Sache: give <b>us</b> homework.']]},
'w-training3':{rule:'Bausteine-Kasten: für jeden Satz Subjekt → Prädikat → Rest',t:'Training ★★★',vis:'',was:'Bausteine aus drei Sätzen sind gemischt – wie in Test 115.',schritte:[[E('👤'),'Subjekte suchen'],[E('⚙️'),'passendes Prädikat'],[E('🧩'),'Rest dazu']],merk:'S → P → O → Ort → Zeit',fallen:[['The baby in its cot sleeps.','The baby sleeps in its cot.','🚂 Prädikat direkt nach dem Subjekt.']]},
'w-hoeren':{rule:'Betonte Wörter: Subjekt, Vollverb, Objekt',t:'Hören & Aussprache',vis:'<div class="aset">'+V.b('JAnet','s')+V.b('can SWIM','v')+V.b('very FAST','r')+'</div>',was:'Hören, verstehen und nachsprechen.',warum:'Wer die Satzteile hört, baut sie auch richtig.',schritte:[[E('🔊'),'anhören'],[E('👂'),'Wer? Was tut er?'],[E('🗣️'),'nachsprechen']],merk:'Hören → erkennen → nachsprechen',fallen:[['… because the bus slow is.','… because the bus is slow.','🔗 Subjekt → Verb.']]}
});

})();
window.HUBCAP("en-wortstellung");
(function(){
/* Lektion: Abschluss – die Originalaufgaben von Test 112–115 (Englisch-Hausaufgabe 10.11.2026) */
const {F,merk,attn,tip,hoer,card,spk}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det}=X;
const {tf,tap}=GX;const B=BX;
const E=e=>`<span class="big-ic">${e}</span>`;
const PL=(t,rows)=>GV.planner(t,rows);
const FLEM=PL('Familie Flemings Woche (Test 113)',[['Monday','Dave','play tennis','🎾'],['Wednesday','Dad','meet Paul','🤝'],['Friday','Mum','go to the movies','🎬'],['Saturday','Alyssa','visit Aunt Betty','👵']]);
const BOX115=`<div class="gplanner"><div class="gpl-h">🧺 Bausteine (Test 115)</div><div class="aset">${['Janet','can','swim','our teacher','with its toy mouse','won’t','us','any homework','give','very fast','the cat','play'].map(w=>V.b(w,'r')).join('')}</div></div>`;
window.LESSON={slug:'en-originale',title:'Abschluss: Originalaufgaben',kicker:'Hausaufgabe 10.11. · Abgabe 17.11.',fr:'Test 112 · 113 · 114 · 115 – die echten Sätze',icon:'📄',color:'#c2410c',testN:8,
 intro:'Zum Schluss die <b>echten Sätze</b> von allen vier Arbeitsblättern (Test 112–115). Mach diese Lektion, wenn die Lektionen <b>going to</b> und <b>Wortstellung</b> fertig sind – dann weißt du für jeden Satz, warum er so gebaut ist.'};
window.CHAPTERS=[
/* 1 – Original Test 112 */
{id:'o-112',kind:'Originalaufgaben',icon:'📄',title:'Original: Test 112',sub:'Die Sätze vom Arbeitsblatt – jetzt mit Bauplan',lv:3,keepOrder:true,
html:tip('<b>Exercise 1:</b> Rewrite the sentences with going to. Use <b>short forms</b>. · <b>Exercise 2:</b> Fill in the gaps with going to (<b>long forms</b>).','📄'),
ex:[
 wr('Test 112 · 1a – going to, <b>short form</b>: <i>I go to the concert.</i>',B('I’m going to go to the concert.'),'✂️ I’m + going to + 🚶 <b>go</b> to the concert.',{lv:3}),
 wr('Test 112 · 1b – <b>short form</b>: <i>You come home.</i>',B('You’re going to come home.'),'🫵 You’re going to come home.',{lv:3}),
 wr('Test 112 · 1c – <b>short form</b>: <i>Dad cleans his car.</i>',B('{Dad’s|Dad is|He’s} going to clean his car.'),'👨 Dad’s (= Dad is) going to clean his car – cleans → clean.',{lv:3}),
 wr('Test 112 · 1d – <b>short form</b>: <i>Timmy calls Debbie.</i>',B('{Timmy’s|Timmy is|He’s} going to call Debbie.'),'👦 Timmy’s going to call Debbie – calls → call.',{lv:3}),
 wr('Test 112 · 1e – <b>short form</b>: <i>Noah doesn’t help his mother.</i>',B('{Noah isn’t|Noah’s not|He isn’t|He’s not} going to help his mother.'),'🚫 doesn’t → Noah <b>isn’t</b> going to help his mother.',{lv:3}),
 wr('Test 112 · 1f – <b>short form</b>: <i>He goes to football practice instead.</i>',B('He’s going to go to football practice instead.'),'🚶 He’s going to <b>go</b> to football practice instead.',{lv:3}),
 gapw('Test 112 · 2 – <b>long forms</b>.','I {0} home tomorrow. (stay) <br>Sophie {1} me our homework. (bring) <br>Anna {2} her bike. (clean)',[['am going to stay'],['is going to bring'],['is going to clean']],'🧱 am / is + going to + Grundform – keine -ing-Form (nicht am staying, is bringing).',{lv:3}),
 gapw('Test 112 · 2 – <b>long forms</b>.','We {0} fine. (be) <br>Darla {1} the piano for you. (play) <br>Mr Sheffield {2} some days off work. (take)',[['are going to be'],['is going to play'],['is going to take']],'🧱 are going to be · is going to play · is going to take.',{lv:3}),
 gapw('Test 112 · 2 – <b>long forms</b>, verneint.','I {0} out tonight. (not go) <br>Hilary {1} happy after that game. (not feel)',[['am not going to go'],['is not going to feel']],'🚫 am <b>not</b> going to <b>go</b> · is <b>not</b> going to feel.',{lv:3}),
 gapw('Test 112 · 2 – <b>long forms</b>, Fragen.','{0} okay with that? (you / be) <br>{1} with us? (she / come)',[['Are you going to be'],['Is she going to come']],'❓ <b>Are you</b> going to be … · <b>Is she</b> going to come … – Hilfsverb vorne, she bleibt she.',{lv:3}),
]},
/* 2 – Original Test 113 */
{id:'o-113',kind:'Originalaufgaben',icon:'📄',title:'Original: Test 113',sub:'Wochenplaner · Plan oder Anzeichen · Sätze bauen',lv:3,keepOrder:true,
html:card('Familie Flemings Woche','🗓️',FLEM),
ex:[
 wr('Test 113 · 1 – Schreibe zum Planer: <b>On Monday</b> …',B('On Monday {Dave is|Dave’s} going to play tennis.','{Dave is|Dave’s} going to play tennis on Monday.'),'🎾 On Monday Dave is going to play tennis.',{lv:3,img:FLEM}),
 wr('Test 113 · 1 – <b>On Wednesday</b> …',B('On Wednesday {Dad is|Dad’s} going to meet Paul.','{Dad is|Dad’s} going to meet Paul on Wednesday.'),'🤝 On Wednesday Dad is going to meet Paul.',{lv:3,img:FLEM}),
 wr('Test 113 · 1 – <b>On Friday</b> …',B('On Friday {Mum is|Mum’s} going to go to the movies.','{Mum is|Mum’s} going to go to the movies on Friday.'),'🎬 On Friday Mum is going to <b>go</b> to the movies – go nicht vergessen!',{lv:3,img:FLEM}),
 wr('Test 113 · 1 – <b>On Saturday</b> …',B('On Saturday {Alyssa is|Alyssa’s} going to visit {Aunt|aunt} Betty.','{Alyssa is|Alyssa’s} going to visit {Aunt|aunt} Betty on Saturday.'),'👵 On Saturday Alyssa is going to visit Aunt Betty.',{lv:3,img:FLEM}),
 gapw('Test 113 · 2 – Ergänze mit going to.','Dad {0} the dishes after breakfast. (wash) <br>You haven’t done your homework? Mr Bark {1}. (notice)',[['is going to wash'],['is going to notice']],'🧽 is going to wash · 👀 is going to notice.',{lv:3}),
 gapw('Test 113 · 2 – Ergänze mit going to.','On the weekend I {0} a mile every morning. (run) <br>The door is unlocked. Someone {1}. (come in)',[['am going to run'],['is going to come in']],'🏃 am going to run · 🚪 is going to come in.',{lv:3}),
 seg('Test 113 · 2 – A (Plan) oder B (Anzeichen)?',['A Plan','B Anzeichen'],[['Dad is going to wash the dishes after breakfast.','A Plan'],['You haven’t done your homework? Mr Bark is going to notice.','B Anzeichen'],['On the weekend I am going to run a mile every morning.','A Plan'],['The door is unlocked. Someone is going to come in.','B Anzeichen']],'🗓️ Dad und ich haben es vor → A · 👀 keine Hausaufgaben / offene Tür → man sieht es kommen → B.',{lv:3}),
 wr('Test 113 · 3 – Baue den Satz: <i>Ella / fall / down the stairs</i>',B('{Ella is|Ella’s} going to fall down the stairs.'),'👧 Ella is going to fall down the stairs.',{lv:3}),
 wr('Test 113 · 3 – <i>Will and Robyn / come / to the party</i>',B('Will and Robyn {are|’re} going to come to the party.'),'👥 zwei Personen → <b>are</b> going to come.',{lv:3}),
 wr('Test 113 · 3 – <i>I / can / see / my cousin / next summer</i>',B('{I’m|I am} going to be able to see my cousin next summer.','Next summer {I’m|I am} going to be able to see my cousin.'),'💪 can → <b>be able to</b>: I’m going to be able to see my cousin next summer.',{lv:3}),
]},
/* 3 – Original Test 114 */
{id:'o-114',kind:'Originalaufgaben',icon:'📄',title:'Original: Test 114',sub:'Ganze Antworten · Fragen finden · Übersetzen',lv:3,keepOrder:true,
html:tip('<b>Exercise 1:</b> ganze Antworten · <b>Exercise 2:</b> die passende Frage · <b>Exercise 3:</b> übersetzen mit Kurzformen.','📄'),
ex:[
 wr('Test 114 · 1 – <i>Look at the boat! Is it going to sink?</i> – <b>No</b> …',B('No, {it isn’t|it’s not|it is not} going to sink.','No, it isn’t. {It isn’t|It’s not|It is not} going to sink.'),'🚤 the boat = it → No, it isn’t going to sink.',{lv:3}),
 wr('Test 114 · 1 – <i>Are you going to watch TV tonight?</i> – <b>Yes</b> …',B('Yes, {I’m|I am} going to watch TV tonight.','Yes, I am. {I’m|I am} going to watch TV tonight.'),'🙋 you → I: Yes, I’m going to watch TV tonight.',{lv:3}),
 wr('Test 114 · 1 – <i>Are we going to be in Hull soon?</i> – <b>Yes</b> …',B('Yes, {we’re|we are|you’re|you are} going to be in Hull soon.','Yes, we are. {We’re|We are} going to be in Hull soon.','Yes, you are. {You’re|You are} going to be in Hull soon.'),'🚗 Yes, we’re going to be in Hull soon.',{lv:3}),
 wr('Test 114 · 1 – <i>Is Mike going to see Amy?</i> – <b>No</b> …',B('No, {he isn’t|he’s not|he is not|Mike isn’t|Mike’s not|Mike is not} going to see {Amy|her}.','No, he isn’t. {He isn’t|He’s not|He is not} going to see {Amy|her}.'),'👦 Mike = he → No, he isn’t going to see Amy.',{lv:3}),
 wr('Test 114 · 2 – Frage zur Antwort: <i>…? – Yes, I’m going to cry.</i>',B('Are you going to cry?'),'🔁 I → you: Are you going to cry?',{lv:3}),
 wr('Test 114 · 2 – <i>…? – Yes, I’m going to spend a lot of money at the stores.</i>',B('Are you going to spend a lot of money at the {stores|store|shops}?'),'🔁 Are you going to spend a lot of money at the stores?',{lv:3}),
 wr('Test 114 · 2 – <i>…? – No, I am not going to be nice to Mr Owen.</i>',B('Are you going to be nice to Mr Owen?'),'🔁 Are you going to <b>be</b> nice to Mr Owen?',{lv:3}),
 wr('Test 114 · 2 – <i>…? – Yes, my team is going to lose the match.</i>',B('Is your team going to lose the match?'),'🔁 my team → <b>your</b> team · Is nach vorne.',{lv:3}),
 wr('Test 114 · 3 – Übersetze (Kurzform): <b>Wir besuchen Oma am Sonntag nicht.</b>',B('{We aren’t|We’re not} going to visit {Grandma|Granny|Gran|our grandma|our granny|Grandmother|our grandmother} on Sunday.','On Sunday {we aren’t|we’re not} going to visit {Grandma|Granny|Gran|our grandma|our granny|Grandmother|our grandmother}.'),'🗓️ Plan, verneint → We aren’t going to visit Grandma on Sunday.',{lv:3}),
 wr('Test 114 · 3 – Übersetze: <b>Musst du morgen mit uns mitkommen?</b>',B('Do you have to come with us tomorrow?','Are you going to have to come with us tomorrow?','Do you have to come along with us tomorrow?'),'📋 müssen → have to: Do you have to come with us tomorrow?',{lv:3}),
 wr('Test 114 · 3 – Übersetze (Kurzform): <b>Ich werde einen Kuchen für deinen Geburtstag nächste Woche backen.</b>',B('I’m going to bake a cake for your birthday next week.','Next week I’m going to bake a cake for your birthday.','I’m going to bake {a|you a} birthday cake next week.'),'🎂 I’m going to bake a cake for your birthday next week.',{lv:3}),
]},
/* 4 – Original Test 115 */
{id:'o-115',kind:'Originalaufgaben',icon:'📄',title:'Original: Test 115',sub:'Subjekt · Prädikat · Sätze bauen · true or false',lv:3,keepOrder:true,
html:tip('<b>Ex. 1:</b> Subjekt unterstreichen · <b>Ex. 2:</b> Prädikat: Hilfsverb gestrichelt, Vollverb durchgezogen · <b>Ex. 3:</b> Sätze aus dem Kasten · <b>Ex. 4:</b> true or false','📄')+GV.predLeg(),
ex:[
 tap('Test 115 · 1 – Tippe das <b>Subjekt</b> an.','Ms Taylor gives her son a sandwich.',[0,1],'👩 Wer gibt? → <b>Ms Taylor</b> (Ms gehört dazu).',{lv:3}),
 tap('Test 115 · 1 – Tippe das <b>Subjekt</b> an.','He is very hungry.',[0],'👦 Wer ist hungrig? → <b>He</b>.',{lv:3}),
 tap('Test 115 · 1 – Tippe das <b>Subjekt</b> an.','Children want tasty food.',[0],'🧒 Frag: <i>Wer</i> will etwas? Die Antwort ist das Subjekt → <b>Children</b>.',{lv:3}),
 seg('Test 115 · 2 – Hilfsverb (gestrichelt) oder Vollverb (durchgezogen)?',['Hilfsverb','Vollverb'],[['Layla <b>must</b> do her homework at once.','Hilfsverb'],['Layla must <b>do</b> her homework at once.','Vollverb'],['I <b>will</b> help her later.','Hilfsverb'],['I will <b>help</b> her later.','Vollverb'],['Her teacher <b>can</b> give her a good grade.','Hilfsverb'],['Her teacher can <b>give</b> her a good grade.','Vollverb']],'🧰 must / will / can = Hilfsverben (gestrichelt) · do / help / give = Vollverben (durchgezogen).',{lv:3}),
 wr('Test 115 · 3 – Baue aus dem Kasten den Satz mit <b>Janet</b>.',B('Janet can swim very fast.'),'🏊 Janet (S) + can swim (P) + very fast.',{lv:3,img:BOX115}),
 wr('Test 115 · 3 – Baue den Satz mit <b>our teacher</b>.',B('Our teacher won’t give us any homework.'),'👤 won’t give + us (Person) + any homework (Sache).',{lv:3,img:BOX115}),
 wr('Test 115 · 3 – Baue den Satz mit <b>the cat</b>. (Verb anpassen!)',B('The cat plays with its toy mouse.'),'🐱 the cat = it → play<b>s</b> + with its toy mouse.',{lv:3,img:BOX115}),
 tf('Test 115 · 4 – true or false?',[['A. The subject comes before the verb in every statement.',true],['B. Objects, place and time generally come before the predicate.',false],['C. In subordinate clauses the subject also always comes before the predicate.',true],['D. Time phrases usually stand at the very end of the sentence.',true]],'🚂 S → P → O → Ort → Zeit: Objekt, Ort und Zeit stehen <b>nach</b> dem Prädikat (B ist falsch).',{lv:3}),
]},
/* 5 – Hören & Aussprache */
{id:'o-hoeren',kind:'Hören & Aussprache',icon:'🎧',title:'Hören & Aussprache: Diktat',sub:'Originalsätze hören und ergänzen',lv:2,
html:hoer('<p>Hör jeden Satz genau an. Achte auf die <b>Kurzformen</b> (I’m, he’s) und darauf, ob <b>go</b> zweimal vorkommt.</p>'),
ex:[
 gapw('Hör zu und ergänze.','I’m {0} to the concert.',[['going to go']],'🚶 I’m going to <b>go</b> to the concert.',{au:'I’m going to go to the concert.',lv:2}),
 gapw('Hör zu und ergänze.','Sophie {0} me our homework.',[['is going to bring']],'🧱 Sophie = she → <b>is</b> going to <b>bring</b>: Hilfsverb is + going to + Grundform.',{au:'Sophie is going to bring me our homework.',lv:2}),
 gapw('Hör zu und ergänze.','{0} with us?',[['Is she going to come']],'❓ Is she going to come with us?',{au:'Is she going to come with us?',lv:2}),
 gapw('Hör zu und ergänze.','I’m going to {0} see my cousin next summer.',[['be able to']],'💪 Statt can nach going to: <b>be able to</b> – genau so hört man es im Satz.',{au:'I’m going to be able to see my cousin next summer.',lv:2}),
 gapw('Hör zu und ergänze.','Our teacher {0} us any homework.',[['won’t give',"won't give"]],'👤 won’t give + us + any homework.',{au:'Our teacher won’t give us any homework.',lv:2}),
 mc('Hör zu: Was ist das Subjekt?',['Her teacher','a good grade','her','can'],'👩‍🏫 Wer kann geben? → <b>Her teacher</b>.',{au:'Her teacher can give her a good grade.',lv:2}),
]},
];
window.TEST_EX=[
 wr('Mit going to – <b>Kurzform</b>: <i>I go to the party.</i>',B('I’m going to go to the party.'),'✂️ I’m going to <b>go</b> to the party.',{ref:'o-112',tag:'short forms'}),
 gapw('Langform mit going to.','{0} okay? (you / be)',[['Are you going to be']],'❓ Are you going to be okay?',{ref:'o-112',tag:'Frage'}),
 wr('Zum Planer: <b>On Monday</b> …',B('On Monday {Lily is|Lily’s} going to go swimming.','{Lily is|Lily’s} going to go swimming on Monday.'),'🏊 On Monday Lily is going to go swimming.',{ref:'o-113',tag:'Planer',img:PL('Lilys Woche',[['Monday','Lily','go swimming','🏊']])}),
 seg('A (Plan) oder B (Anzeichen)?',['A Plan','B Anzeichen'],[['The sky is black. It’s going to rain.','B Anzeichen']],'☁️ Der schwarze Himmel ist ein Anzeichen, das man sieht → Vorhersage <b>B</b>.',{ref:'o-113',tag:'A / B'}),
 wr('Baue: <i>you / can / come / tomorrow</i> (going to, Frage)',B('Are you going to be able to come tomorrow?','Tomorrow are you going to be able to come?'),'💪 Are you going to be able to come tomorrow?',{ref:'o-113',tag:'be able to'}),
 wr('Ganzer Satz: <i>Is the dog going to bark?</i> – <b>No</b> …',B('No, {it isn’t|it’s not|it is not} going to bark.','No, it isn’t. {It isn’t|It’s not|It is not} going to bark.'),'🐶 the dog = it → No, it isn’t going to bark.',{ref:'o-114',tag:'ganze Antwort'}),
 wr('Frage zur Antwort: <i>…? – Yes, I’m going to buy a cake.</i>',B('Are you going to buy a cake?'),'🔁 Are you going to buy a cake?',{ref:'o-114',tag:'Frage finden'}),
 tap('Tippe das <b>Subjekt</b> an.','The little children play in the snow.',[0,1,2],'🧒 Wer spielt? → The little children.',{ref:'o-115',tag:'Subjekt'}),
 ord('Bilde den Satz.',['Dad','will','show','us','the photos','.'],'👤 will show + us + the photos.',[],{ref:'o-115',tag:'Satzbau'}),
];
H.setRun({'o-112':10,'o-113':10,'o-114':11,'o-115':8,'o-hoeren':5},{test:[0,4]});
H.setIntro({
_lesson:{tab:'',vis:'<div class="aset">'+['112','113','114','115'].map(n=>V.b('Test '+n,'r',{icon:'📄'})).join('')+'</div>',
 was:'Die echten Sätze von allen vier Blättern – als Abschluss.',
 warum:'Wenn du diese Sätze sicher kannst, kannst du die Hausaufgabe abgeben.',
 schritte:[[E('🗓️'),'Test 112–114: going to'],[E('🧩'),'Test 115: Wortstellung'],[E('🎧'),'Diktat zum Schluss']],
 merk:'going to + Grundform · S → P → O → Ort → Zeit',
 fallen:[['I am going to the concert.','I’m going to go to the concert.','✂️ Kurzform + 🚶 go.']]},
'o-112':{rule:'Ex. 1: short forms · Ex. 2: long forms',t:'Original Test 112',vis:GV.plan('I','’m','go','to the concert.',{anim:false}),was:'Jetzt die echten Sätze von Test 112. Achte genau auf <b>short forms</b> (Ex. 1) und <b>long forms</b> (Ex. 2).',schritte:[[E('✂️'),'Ex. 1: Kurzform + going to + Grundform'],[E('📏'),'Ex. 2: Langform, not, Fragen']],merk:'short forms: I’m, you’re, he’s · long forms: I am, you are, he is',fallen:[['I am going to the concert.','I’m going to go to the concert.','✂️ Kurzform + 🚶 go.']]},
'o-113':{rule:'Planer: On + Tag + Wer? + is going to … · A Plan / B Anzeichen · can → be able to',t:'Original Test 113',vis:FLEM,was:'Die echten Sätze von Test 113: Planer, A oder B, Sätze bauen.',schritte:[[E('🗓️'),'Planer: On Monday Dave …'],[E('🅰️🅱️'),'erst die Form, dann A oder B'],[E('💪'),'can → be able to']],merk:'On Monday Dave is going to play tennis.',fallen:[['I’m going to can to see my cousin.','I’m going to be able to see my cousin.','💪 Statt can nach going to: <b>be able to</b> – genau so hört man es im Satz.']]},
'o-114':{rule:'ganze Antwort · Frage zur Antwort · übersetzen mit Kurzformen',t:'Original Test 114',vis:GV.swap('You','are','cry','Are you going to cry?'),was:'Die echten Sätze von Test 114.',schritte:[[E('📝'),'Ex. 1: Yes / No + ganzer Satz'],[E('🔎'),'Ex. 2: Frage zur Antwort'],[E('🇩🇪'),'Ex. 3: übersetzen']],merk:'Are you going to …? · No, it isn’t going to …',fallen:[['You are going to cry?','Are you going to cry?','❓ Are nach vorne.']]},
'o-115':{rule:'Subjekt unterstrichen · Hilfsverb gestrichelt · Vollverb durchgezogen · S → P → O → Ort → Zeit',t:'Original Test 115',vis:GV.predLeg()+GV.pred('Layla/s|must/a|do/m|her homework at once./r'),was:'Die echten Sätze von Test 115.',schritte:[[E('👤'),'Ex. 1: Wer oder was?'],[E('⚙️'),'Ex. 2: Hilfsverb + Vollverb'],[E('🧺'),'Ex. 3: Bausteine ordnen'],[E('✅'),'Ex. 4: true or false']],merk:'S → P → O → Ort → Zeit',fallen:[['The cat play with its toy mouse.','The cat plays with its toy mouse.','🐱 the cat = it → plays.']]},
'o-hoeren':{rule:'Kurzformen · going to go · be able to',t:'Diktat',vis:'<div class="aset">'+V.b('I’m going to go','v')+'</div>',was:'Originalsätze hören und ergänzen.',schritte:[[E('🔊'),'anhören'],[E('✍️'),'Lücke schreiben'],[E('🔁'),'nochmal anhören und prüfen']],merk:'Hören → schreiben → prüfen',fallen:[['I’m going to the concert.','I’m going to go to the concert.','🚶 zweimal go.']]}
});

})();
window.HUBCAP("en-originale");
/* >>> Class Test 2 (29.11.2026) */
(function(){
/* Lektion: Wortschatz zum Thema Unit 2 – London, Sightseeing, Pläne, Wetter & Adjektive (Class Test 2 · 29.11.2026)
   Hinweis: Das ist KEINE offizielle Buch-Vokabelliste, sondern passender Klasse-6-Wortschatz zum Thema der Unit. */
const {F,merk,attn,tip,hoer,card,spk,reveal}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det,mul,pick}=X;
const {tf}=GX;const B=BX;
const E=e=>`<span class="big-ic">${e}</span>`;
window.LESSON={slug:'ct2-vokabeln',title:'Wortschatz Unit 2: London & Pläne',kicker:'Class Test 2 · Teil A',fr:'sights · travel · plans · weather · adjectives',icon:'🎡',color:'#0369a1',testN:8,
 intro:'<b>Wortschatz zum Thema Unit 2</b> (keine offizielle Buchliste): London und seine Sehenswürdigkeiten, unterwegs in der Stadt, Pläne und Zeitangaben, Wetter und Adjektive. Erst die Erklärkarten, dann Übungen und Spiele – am Ende kommen die Fehler, die Deutschen oft passieren (<i>make photos</i> ✗).'};
const SIGHTS=[['the Tower of London','der Tower (alte Burg mit den Kronjuwelen)','🏰'],['Tower Bridge','die Tower Bridge (Brücke mit zwei Türmen)','🌉'],['Big Ben','Big Ben (die große Glocke im Uhrturm)','🕰️'],['the Houses of Parliament','das Parlamentsgebäude','🏛️'],['the London Eye','das London Eye (Riesenrad)','🎡'],['Buckingham Palace','der Buckingham-Palast (wohnt der König)','👑'],['Hyde Park','Hyde Park (großer Park)','🌳'],['St James’s Park','St James’s Park (Park beim Palast)','🦆'],['the River Thames','die Themse (der Fluss)','🌊'],['Trafalgar Square','der Trafalgar Square (Platz mit Löwen-Figuren)','🦁'],['City Hall','das Rathaus (City Hall)','🏢']];
const TRAVEL=[['the Underground','die U-Bahn (in London auch: the Tube)','🚇'],['a double-decker bus','ein Doppeldeckerbus','🚌'],['a boat trip','eine Bootsfahrt','⛴️'],['a ticket','eine Fahrkarte','🎫'],['a map','ein Stadtplan','🗺️'],['a guide','ein Fremdenführer / eine Fremdenführerin','🧑‍🏫'],['a tour','eine Rundfahrt, eine Führung','🚶'],['a tourist','ein Tourist / eine Touristin','📸'],['a station','ein Bahnhof','🚉'],['a bridge','eine Brücke','🌉'],['a river','ein Fluss','🏞️'],['a square','ein Platz','⛲'],['a palace','ein Palast','🏰'],['a tower','ein Turm','🗼'],['a museum','ein Museum','🏛️'],['a market','ein Markt','🧺'],['a souvenir','ein Andenken','🎁'],['a wheelchair','ein Rollstuhl','🦽']];
const VERBS=[['to go sightseeing','Sehenswürdigkeiten besichtigen'],['to take photos','Fotos machen'],['to get on (the bus)','(in den Bus) einsteigen'],['to get off (the bus)','(aus dem Bus) aussteigen'],['to visit','besuchen, besichtigen'],['to meet','treffen'],['to wait for','warten auf'],['to look at','anschauen'],['to show','zeigen'],['to buy','kaufen'],['to turn left','links abbiegen'],['to turn right','rechts abbiegen'],['to go straight on','geradeaus gehen']];
const TIME=[['tomorrow','morgen'],['the day after tomorrow','übermorgen'],['tonight','heute Abend'],['next week','nächste Woche'],['at the weekend','am Wochenende'],['on Saturday','am Samstag'],['in the afternoon','am Nachmittag'],['a plan','ein Plan'],['a trip','ein Ausflug, eine Reise'],['the holidays','die Ferien'],['yesterday','gestern'],['last week','letzte Woche'],['two days ago','vor zwei Tagen'],['first – then – after that – finally','zuerst – dann – danach – zum Schluss']];
const WEATHER=[['sunny','sonnig','☀️'],['rainy','regnerisch','🌧️'],['cloudy','bewölkt','☁️'],['windy','windig','💨'],['foggy','neblig','🌫️'],['cold','kalt','🥶'],['warm','warm','🌤️'],['hot','heiß','🥵'],['wet','nass','💦']];
const ADJ=[['famous','berühmt'],['exciting','aufregend, spannend'],['boring','langweilig'],['interesting','interessant'],['beautiful','schön'],['expensive','teuer'],['cheap','billig'],['busy','voll, belebt'],['quiet','ruhig, leise'],['noisy','laut'],['huge','riesig'],['modern','modern'],['high','hoch'],['tall','groß (Person), hoch (Gebäude)'],['nervous','nervös'],['excited','aufgeregt (vor Freude)'],['scared','ängstlich'],['tired','müde'],['proud','stolz']];
const TAB=(rows,h=['Englisch','Deutsch'])=>`<table class="t"><tr><th>${h[0]}</th><th>${h[1]}</th></tr>${rows.map(r=>`<tr><td>${r[2]?r[2]+' ':''}${F(r[0])}</td><td>${r[1]}</td></tr>`).join('')}</table>`;
const W2=(de,en,why,x={})=>wr(`Wie heißt das auf Englisch? <b>${de}</b>`,[].concat(en),why||`${de} = <b>${[].concat(en)[0]}</b>`,Object.assign({lv:2},x));
const PK=(q,list,why,x={})=>pick(q,list.map(r=>[E(r[2]),r[0]]),why,Object.assign({labels:false},x));
window.CHAPTERS=[
/* 1 – Sehenswürdigkeiten */
{id:'sights',kind:'Wortschatz',icon:'🏰',title:'Londons Sehenswürdigkeiten',sub:'the Tower · Tower Bridge · Big Ben · the London Eye …',lv:1,
html:card('Sights in London','🏰',TAB(SIGHTS,['Sight','Was ist das?']))+tip('Bei Flüssen steht <b>the River</b> vorne: <b>the River Thames</b> (nicht <s>the Thames River</s>). Bei vielen Gebäuden steht <b>the</b>: <b>the</b> Tower of London, <b>the</b> London Eye – aber <b>ohne</b> the: Big Ben, Tower Bridge, Hyde Park, Buckingham Palace.','💡'),
ex:[
 mt('Was gehört zusammen?',[['the London Eye','das Riesenrad'],['Big Ben','die große Glocke im Uhrturm'],['the River Thames','der Fluss'],['Buckingham Palace','dort wohnt der König'],['Tower Bridge','Brücke mit zwei Türmen']],'Die fünf wichtigsten Sights in London.',{lv:1}),
 mt('Was gehört zusammen?',[['the Tower of London','alte Burg mit den Kronjuwelen'],['Hyde Park','großer Park'],['the Houses of Parliament','das Parlament'],['Trafalgar Square','Platz mit Löwen-Figuren'],['City Hall','das Rathaus']],'Noch fünf Sights.',{lv:1}),
 PK('Welches Bild passt zu <b>the London Eye</b>?',[SIGHTS[4],SIGHTS[2],SIGHTS[6],SIGHTS[8]],'the London Eye = das Riesenrad 🎡.',{lv:1}),
 PK('Welches Bild passt zu <b>the River Thames</b>?',[SIGHTS[8],SIGHTS[1],SIGHTS[5],SIGHTS[9]],'the River Thames = die Themse 🌊.',{lv:1}),
 mc('Where does the King live in London?',['at Buckingham Palace','at the London Eye','at Tower Bridge','in the River Thames'],'👑 Buckingham Palace ist der Palast des Königs.',{lv:1,fr:true}),
 mc('What is <b>Big Ben</b>?',['a big bell in the clock tower','a big wheel','a bridge','a park'],'🕰️ Big Ben ist eigentlich die <b>Glocke</b> im Uhrturm am Parlament.',{lv:1}),
 mc('Where can you see the Crown Jewels?',['in the Tower of London','in Hyde Park','on the London Eye','at Trafalgar Square'],'🏰 Die Kronjuwelen liegen im Tower of London.',{lv:2}),
 mc('Which river goes through London?',['the River Thames','the River Rhine','the River Seine','the River Danube'],'🌊 Durch London fließt <b>the River Thames</b> (Rhein = Rhine, Seine = Paris).',{lv:1}),
 seg('Mit oder ohne <b>the</b>?',['the','ohne the'],[['… London Eye','the'],['… Big Ben','ohne the'],['… Tower of London','the'],['… Hyde Park','ohne the'],['… River Thames','the'],['… Buckingham Palace','ohne the']],'the London Eye · the Tower of London · the River Thames – aber Big Ben, Hyde Park, Buckingham Palace ohne the.',{lv:2}),
 W2('das Riesenrad in London',['the London Eye','London Eye'],'🎡 <b>the London Eye</b>.'),
 W2('die Themse',['the River Thames','the Thames','River Thames'],'🌊 <b>the River Thames</b> – River steht vorne.',{must:true}),
 W2('der Buckingham-Palast',['Buckingham Palace'],'👑 <b>Buckingham Palace</b> – ohne the.'),
 gapw('Ergänze die Sights.','We went up the London {0} and saw the River {1} and Tower {2}.',[['Eye'],['Thames'],['Bridge']],'the London <b>Eye</b> · the River <b>Thames</b> · Tower <b>Bridge</b>.',{lv:2}),
]},
/* 2 – Unterwegs */
{id:'unterwegs',kind:'Wortschatz',icon:'🚌',title:'Unterwegs in London',sub:'the Underground · a double-decker bus · a map · a guide …',lv:1,
html:card('Travel words','🚌',TAB(TRAVEL))+card('Useful phrases','🗣️',TAB(VERBS))+tip('Im britischen Englisch heißt die U-Bahn <b>the Underground</b> – in London sagen alle auch <b>the Tube</b>. Mit dem Bus: <b>get on</b> (einsteigen) · <b>get off</b> (aussteigen).','🚇'),
ex:[
 mt('Was gehört zusammen?',[['a map','ein Stadtplan'],['a ticket','eine Fahrkarte'],['a guide','ein Fremdenführer'],['a souvenir','ein Andenken'],['a wheelchair','ein Rollstuhl']],'map – ticket – guide – souvenir – wheelchair.',{lv:1}),
 mt('Was gehört zusammen?',[['a bridge','eine Brücke'],['a square','ein Platz'],['a tower','ein Turm'],['a station','ein Bahnhof'],['a market','ein Markt']],'bridge – square – tower – station – market.',{lv:1}),
 PK('Welches Bild passt zu <b>a double-decker bus</b>?',[TRAVEL[1],TRAVEL[0],TRAVEL[2],TRAVEL[17]],'🚌 double-decker = Bus mit zwei Etagen.',{lv:1}),
 PK('Welches Bild passt zu <b>a boat trip</b>?',[TRAVEL[2],TRAVEL[1],TRAVEL[4],TRAVEL[16]],'⛴️ a boat trip = eine Bootsfahrt.',{lv:1}),
 mc('Wie heißt „die U-Bahn“ in London?',['the Underground','the metro','the subway','the U-train'],'🚇 In London: <b>the Underground</b> oder <b>the Tube</b>. (subway = amerikanisch)',{lv:1,fr:true}),
 mc('Du willst <b>aus dem Bus aussteigen</b>. Was sagst du?',['I want to get off here.','I want to get on here.','I want to go out here.','I want to step off the bus here.'],'🚌 aussteigen = <b>get off</b> · einsteigen = get on.',{lv:2,fr:true}),
 mc('„Sehenswürdigkeiten besichtigen“ heißt …',['go sightseeing','make sightseeing','do sights','visit sightseeing'],'👀 <b>go sightseeing</b> – mit go!',{lv:2,fr:true}),
 seg('get on oder get off?',['get on','get off'],[['in den Bus einsteigen','get on'],['aus der U-Bahn aussteigen','get off'],['in den Zug einsteigen','get on'],['aus dem Bus aussteigen','get off']],'einsteigen = get on · aussteigen = get off.',{lv:1}),
 gap('Wähle das passende Wort.','Excuse me, how do I get to the station? – {0} left and then go straight {1}.',[['Turn','Go','Make'],['on','in','at']],'<b>Turn</b> left = links abbiegen · go straight <b>on</b> = geradeaus.',{lv:2}),
 gap('Wähle das passende Wort.','We bought a {0} for the Underground and a {1} of London.',[['ticket','map','guide'],['map','ticket','tower']],'a <b>ticket</b> = Fahrkarte · a <b>map</b> = Stadtplan.',{lv:2}),
 W2('eine Fahrkarte',['a ticket','ticket']),
 W2('ein Stadtplan',['a map','map']),
 W2('Fotos machen',['take photos','to take photos','take pictures','to take pictures'],'📸 <b>take</b> photos – nicht <s>make photos</s>!',{must:true}),
 W2('Sehenswürdigkeiten besichtigen',['go sightseeing','to go sightseeing']),
 W2('links abbiegen',['turn left','to turn left']),
 gapw('Ergänze (Anfangsbuchstaben helfen).','Mrs Kwan uses a w{0} all day. Mr Eaton is our g{1} for the tour.',[['heelchair'],['uide']],'w<b>heelchair</b> = Rollstuhl · g<b>uide</b> = Führer.',{lv:3}),
]},
/* 3 – Pläne & Zeitangaben */
{id:'zeit',kind:'Wortschatz',icon:'🗓️',title:'Pläne & Zeitangaben',sub:'tomorrow · next week · at the weekend · yesterday · … ago',lv:1,
html:card('Time words','🗓️',TAB(TIME))+`<div class="ct2-tl"><span class="past"><b>⏪ Vergangenheit</b>yesterday · last week · two days ago</span><span class="fut"><b>⏩ Zukunft / Pläne</b>tomorrow · tonight · next week · at the weekend</span></div>`+tip('Zeitangaben sind <b>Signalwörter</b>: yesterday, last …, … ago → simple past · tomorrow, next …, tonight → going to (Pläne).','🔔'),
ex:[
 mt('Was gehört zusammen?',[['tomorrow','morgen'],['yesterday','gestern'],['tonight','heute Abend'],['next week','nächste Woche'],['at the weekend','am Wochenende']],'Zeitangaben = Signalwörter.',{lv:1}),
 mt('Was gehört zusammen?',[['two days ago','vor zwei Tagen'],['last week','letzte Woche'],['the day after tomorrow','übermorgen'],['the holidays','die Ferien'],['a trip','ein Ausflug']],'… ago = vor … · last = letzte.',{lv:1}),
 seg('Vergangenheit oder Zukunft?',['⏪ Vergangenheit','⏩ Zukunft'],[['yesterday','⏪ Vergangenheit'],['tomorrow','⏩ Zukunft'],['last Saturday','⏪ Vergangenheit'],['next week','⏩ Zukunft'],['three days ago','⏪ Vergangenheit'],['tonight','⏩ Zukunft']],'yesterday / last / ago → vorbei · tomorrow / next / tonight → kommt noch.',{lv:1}),
 mc('„am Wochenende“ heißt im britischen Englisch …',['at the weekend','in the weekend','on weekend','at weekend'],'🗓️ BrE: <b>at the weekend</b>.',{lv:2,fr:true,must:true}),
 mc('„vor zwei Tagen“ heißt …',['two days ago','before two days','two days before now','ago two days'],'⏪ Zeitspanne + <b>ago</b>: two days <b>ago</b>.',{lv:2,fr:true}),
 mc('„am Samstag“ heißt …',['on Saturday','at Saturday','in Saturday','by Saturday'],'Wochentage mit <b>on</b>: on Saturday.',{lv:2,fr:true}),
 gap('Wähle die passende Zeitangabe.','We visited the Tower {0}. Tomorrow we’re going to see Big Ben.',[['two days ago','next week','tomorrow']],'visited = Vergangenheit → <b>two days ago</b>.',{lv:2}),
 gap('Wähle die passende Zeitangabe.','I’m going to meet Lily {0}.',[['at the weekend','last weekend','yesterday']],'going to = Plan → Zukunft: <b>at the weekend</b>.',{lv:2}),
 gap('Ordne die Reihenfolge.','{0}, we went to the Tower. {1}, we took a boat trip. {2}, we had lunch. {3}, we went home.',[['First','Finally','Then'],['Then','First','Finally'],['After that','First','Finally'],['Finally','First','Then']],'First → Then → After that → Finally.',{lv:2}),
 W2('morgen',['tomorrow']),
 W2('übermorgen',['the day after tomorrow']),
 W2('letzte Woche',['last week']),
 W2('vor drei Tagen',['three days ago'],'⏪ three days <b>ago</b>.'),
 W2('am Wochenende (britisch)',['at the weekend'],'🇬🇧 <b>at the weekend</b>.'),
]},
/* 4 – Wetter & Adjektive */
{id:'wetter',kind:'Wortschatz',icon:'🌦️',title:'Wetter & Adjektive',sub:'sunny · rainy · famous · exciting · expensive …',lv:1,
html:card('The weather','🌦️',TAB(WEATHER)+'<p class="legend">Frage: <b>What’s the weather like?</b> – Antwort: <b>It’s sunny.</b> · <b>It’s raining.</b> (es regnet gerade)</p>')+card('Adjectives','🎨',TAB(ADJ))+tip('<b>excited</b> = aufgeregt (Person, vor Freude) · <b>exciting</b> = aufregend, spannend (Sache). Ty is <b>excited</b>. The tour is <b>exciting</b>.','💡'),
ex:[
 PK('Welches Bild passt zu <b>foggy</b>?',[WEATHER[4],WEATHER[0],WEATHER[1],WEATHER[3]],'🌫️ foggy = neblig.',{lv:1}),
 PK('Welches Bild passt zu <b>windy</b>?',[WEATHER[3],WEATHER[2],WEATHER[5],WEATHER[0]],'💨 windy = windig.',{lv:1}),
 mt('Was gehört zusammen?',[['sunny','sonnig'],['cloudy','bewölkt'],['rainy','regnerisch'],['cold','kalt'],['hot','heiß']],'Wetterwörter auf -y: sun → sunny, cloud → cloudy, rain → rainy, wind → windy, fog → foggy.',{lv:1}),
 mt('Was gehört zusammen?',[['famous','berühmt'],['expensive','teuer'],['cheap','billig'],['boring','langweilig'],['huge','riesig']],'Adjektive für Sights und Einkäufe.',{lv:1}),
 mt('Was gehört zusammen?',[['nervous','nervös'],['excited','aufgeregt (vor Freude)'],['scared','ängstlich'],['tired','müde'],['proud','stolz']],'So fühlt sich Ty in London.',{lv:2}),
 seg('Was ist das Gegenteil?',['boring','cheap','quiet','cold'],[['exciting','boring'],['expensive','cheap'],['noisy','quiet'],['hot','cold']],'exciting ↔ boring · expensive ↔ cheap · noisy ↔ quiet · hot ↔ cold.',{lv:2}),
 gap('excited oder exciting?','Ty is very {0} about the tour. The London Eye is really {1}!',[['excited','exciting'],['exciting','excited']],'Person fühlt → <b>excited</b> · Sache ist spannend → <b>exciting</b>.',{lv:3,must:true}),
 mc('„Wie ist das Wetter?“',['What’s the weather like?','How is the weather like?','What weather is it?','How’s weather?'],'🌦️ <b>What’s the weather like?</b>',{lv:2,fr:true}),
 gap('Wähle.','Take your umbrella. It’s very {0} today.',[['rainy','sunny','hot']],'☔ Regenschirm → <b>rainy</b>.',{lv:1}),
 gap('Wähle.','London is very {0}. There are lots of people and cars everywhere.',[['busy','quiet','boring']],'Viele Leute → <b>busy</b> (voll, belebt).',{lv:2}),
 W2('berühmt',['famous']),
 W2('teuer',['expensive']),
 W2('neblig',['foggy']),
 W2('langweilig',['boring']),
 W2('aufregend, spannend (eine Sache)',['exciting'],'Sache → <b>exciting</b> (Person → excited).'),
]},
/* 5 – Buchstabensalat & Schreiben */
{id:'buchstaben',kind:'Rechtschreibung',icon:'🔤',title:'Richtig schreiben',sub:'Buchstabensalat · Wörter mit Tücken',lv:2,
html:tip('Hier zählen die Bedeutungen. Die richtige Schreibweise kannst du nebenbei üben. Achte auf: <b>beautiful</b> (b-e-a-u), <b>Thames</b> (mit h, gesprochen „Tems“), <b>souvenir</b>, <b>expensive</b>, <b>interesting</b>, <b>weather</b> (Wetter) ≠ <b>whether</b>.','🔤')+reveal('🧠 Merktricks',`<ul><li><b>beautiful</b>: <b>B</b>ig <b>E</b>lephants <b>A</b>re <b>U</b>gly → b-e-a-u + tiful</li><li><b>Thames</b>: man spricht „Tems“, schreibt aber T-h-a-m-e-s</li><li><b>Wednesday</b>: „Wed-nes-day“ denken</li><li><b>interesting</b>: inter + est + ing</li></ul>`),
ex:[
 ord('Buchstabensalat: Bilde das Wort (schön).',['b','e','a','u','t','i','f','u','l'],'b-e-a-u-t-i-f-u-l.',[],{lv:2}),
 ord('Buchstabensalat: Bilde das Wort (Brücke).',['b','r','i','d','g','e'],'b-r-i-d-g-e.',[],{lv:1}),
 ord('Buchstabensalat: Bilde das Wort (Themse).',['T','h','a','m','e','s'],'T-h-a-m-e-s – gesprochen „Tems“.',[],{lv:2}),
 ord('Buchstabensalat: Bilde das Wort (Andenken).',['s','o','u','v','e','n','i','r'],'s-o-u-v-e-n-i-r.',[],{lv:2}),
 ord('Buchstabensalat: Bilde das Wort (Wetter).',['w','e','a','t','h','e','r'],'w-e-a-t-h-e-r.',[],{lv:2}),
 mc('Was heißt „interessant“?',['interesting','boring','expensive','quiet'],'Ein interessantes Buch heißt auf Englisch <b>an interesting book</b>.',{lv:2}),
 mc('Was ist das Gegenteil von <b>cheap</b>?',['expensive','exciting','popular','busy'],'Cheap bedeutet günstig, expensive bedeutet teuer.',{lv:2}),
 mc('Welcher Tag kommt direkt nach Tuesday?',['Wednesday','Thursday','Monday','Friday'],'Auf Tuesday (Dienstag) folgt Wednesday (Mittwoch).',{lv:2}),
 W2('schön',['beautiful'],'b-e-a-u-t-i-f-u-l.'),
 W2('der Fremdenführer',['the guide','a guide','guide']),
 W2('ein Andenken',['a souvenir','souvenir']),
 W2('das Wetter',['the weather','weather'],'w-e-a-t-h-e-r.'),
]},
/* 6 – Spiele */
{id:'spiel',kind:'Spiel',icon:'🎮',title:'Spiele: Memory & Vokabel-Rennen',sub:'London-Memory · Wetter & Adjektive · Vokabel-Rennen',lv:1,openHtml:true,
html:'<div class="wg" data-wg="mem-london" style="--c:#0369a1"></div><div class="wg" data-wg="mem-adj" style="--c:#0369a1"></div><div class="wg" data-wg="race-vok" style="--c:#0369a1"></div>',
ex:[
 seg('Schnell-Check: Was heißt das?',['morgen','gestern','übermorgen'],[['tomorrow','morgen'],['yesterday','gestern'],['the day after tomorrow','übermorgen']],'tomorrow = morgen · yesterday = gestern · the day after tomorrow = übermorgen.'),
 seg('Schnell-Check: Was passt?',['take','go','get'],[['… photos','take'],['… sightseeing','go'],['… off the bus','get']],'take photos · go sightseeing · get off.'),
]},
/* 7 – Fehlerdetektiv */
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv: Typisch deutsch!',sub:'make photos · in the weekend · become · the Thames River',lv:2,
html:attn(`<ul><li><s>make photos</s> → ${F('take photos')}</li><li><s>in the weekend</s> → ${F('at the weekend')}</li><li><s>I become a present.</s> → ${F('I get a present.')} (become = werden!)</li><li><s>the Thames River</s> → ${F('the River Thames')}</li><li><s>on the picture</s> → ${F('in the picture')}</li></ul>`,'Achtung: Diese Fehler machen Deutsche oft'),
ex:[
 det('Finde den Fehler.','On the tour we [made|took] lots of photos.','📸 Fotos <b>machen</b> = <b>take</b> photos.',{lv:2}),
 det('Finde den Fehler.','What are you going to do [in|at] the weekend?','🇬🇧 <b>at</b> the weekend.',{lv:2}),
 det('Finde den Fehler.','For my birthday I [became|got] a new phone.','⚠️ become = <b>werden</b>! bekommen = <b>get</b> (Vergangenheit: got).',{lv:2,must:true}),
 det('Finde den Fehler.','We took a boat trip on the [Thames River|River Thames].','🌊 <b>the River Thames</b>.',{lv:2}),
 det('Finde den Fehler.','Look! Lily and Ty are [on|in] the picture.','🖼️ auf dem Bild = <b>in</b> the picture.',{lv:3}),
 det('Finde die zwei Fehler.','Yesterday we [made|went] sightseeing and Ty [maked|took] photos of Tower Bridge.','go sightseeing → <b>went</b> sightseeing · take photos → <b>took</b> photos.',{lv:3}),
 mc('Was bedeutet <b>I become a teacher</b>?',['Ich werde Lehrer.','Ich bekomme einen Lehrer.','Ich bin Lehrer.','Ich hatte einen Lehrer.'],'⚠️ become = <b>werden</b>.',{lv:2}),
 W2('Ich bekomme ein Ticket.',['I get a ticket.','I’m getting a ticket.'],'bekommen = <b>get</b> (nicht become).',{lv:3}),
]},
/* 8 – Hören */
{id:'hoeren',kind:'Hören & Aussprache',icon:'🎧',title:'Hören & Aussprache',sub:'Wörter hören · Wetterbericht · Aussprache-Fallen',lv:2,
html:hoer(`<table class="t"><tr><th>Wort</th><th>So klingt es</th></tr><tr><td>${F('Thames')}</td><td>„Tems“ – das h hört man nicht</td></tr><tr><td>${F('Leicester Square')}</td><td>„Lester Square“</td></tr><tr><td>${F('Buckingham Palace')}</td><td>„Bucking-em“</td></tr><tr><td>${F('souvenir')}</td><td>„su-ve-NIER“</td></tr><tr><td>${F('weather')}</td><td>wie „whether“ – das th mit der Zunge zwischen den Zähnen</td></tr></table>`),
ex:[
 mc('Hör zu: Welches Wort hörst du?',['foggy','funny','fifty','forty'],'🌫️ foggy = neblig.',{au:'foggy',say:false,lv:1}),
 mc('Hör zu: Welches Wort hörst du?',['the River Thames','the Tower of London','the London Eye','Tower Bridge'],'🌊 the River Thames – „Tems“.',{au:'the River Thames',say:false,lv:1}),
 mc('Hör zu: Wie wird das Wetter morgen?',['sonnig und warm','regnerisch und kalt','neblig','windig und bewölkt'],'«Tomorrow it’s going to be sunny and warm.»',{au:'Tomorrow it’s going to be sunny and warm in London.',lv:1}),
 mc('Hör zu: Wo treffen sich die Freunde?',['am London Eye','an der Tower Bridge','im Hyde Park','am Bahnhof'],'«Let’s meet at the London Eye at ten o’clock.»',{au:[['Lily','Let’s meet at the London Eye at ten o’clock.']],lv:2}),
 gapw('Hör zu und schreibe das Wort.','It’s very {0} today.',[['windy']],'💨 windy.',{au:'It’s very windy today.',lv:2}),
 gapw('Hör zu und schreibe das Wort.','The tickets are very {0}.',[['expensive']],'💷 expensive = teuer.',{au:'The tickets are very expensive.',lv:2}),
 gapw('Hör zu und ergänze.','We took a {0} {1} on the river.',[['boat'],['trip']],'⛴️ a boat trip.',{au:'We took a boat trip on the river.',lv:2}),
]},
];
window.TEST_EX=[
 W2('Fotos machen',['take photos','to take photos','take pictures','to take pictures'],'take photos',{ref:'unterwegs',tag:'take photos',sec:'A'}),
 W2('am Wochenende (britisch)',['at the weekend'],'at the weekend',{ref:'zeit',tag:'at the weekend'}),
 W2('teuer',['expensive'],'expensive',{ref:'wetter'}),
 W2('die Themse',['the River Thames','the Thames','River Thames'],'the River Thames',{ref:'sights'}),
 W2('vor zwei Tagen',['two days ago'],'two days ago',{ref:'zeit'}),
 gap('Wähle das passende Wort.','I’m so {0}! Tomorrow we’re going to London.',[['excited','exciting','boring']],'Person fühlt → excited.',{ref:'wetter'}),
 gap('Wähle das passende Wort.','We have to {0} the bus at the next stop.',[['get off','get on','get out']],'aussteigen = get off.',{ref:'unterwegs'}),
 mt('Was gehört zusammen?',[['a souvenir','ein Andenken'],['a guide','ein Fremdenführer'],['foggy','neblig'],['famous','berühmt']],'souvenir · guide · foggy · famous',{ref:'wetter'}),
 det('Finde den Fehler.','I [became|got] a souvenir from my aunt.','bekommen = get → got.',{ref:'fehler'}),
 mc('Where does the King live?',['at Buckingham Palace','at City Hall','on Tower Bridge','in Hyde Park'],'Buckingham Palace',{ref:'sights'}),
];
window.TEST_EX.forEach(e=>{e.sec='A · Vocabulary';});
H.setRun({sights:4,unterwegs:5,zeit:4,wetter:4,buchstaben:3,spiel:1,fehler:3,hoeren:3},{test:[0,1]});
const MP=r=>[r[0],r[1].replace(/\s*\(.*\)$/,'')];
window.WGAMES=Object.assign(window.WGAMES||{},{
'mem-london':{type:'memory',ic:'🏰',t:'London-Memory',n:6,sub:'Finde die Paare: Sight ↔ Deutsch. Jede Runde andere Karten.',pairs:SIGHTS.map(r=>[r[0],r[2]+' '+r[1].replace(/\s*\(.*\)$/,'')]).concat(TRAVEL.slice(0,6).map(r=>[r[0],r[2]+' '+r[1].replace(/\s*\(.*\)$/,'')]))},
'mem-adj':{type:'memory',ic:'🌦️',t:'Wetter- & Adjektiv-Memory',n:6,pairs:WEATHER.map(r=>[r[0],r[2]+' '+r[1]]).concat(ADJ.slice(0,12).map(MP))},
'race-vok':{type:'race',ic:'⚡',t:'Vokabel-Rennen',secs:75,sub:'Deutsch → Englisch: Tippe so schnell wie möglich das richtige Wort.',q:'Wie heißt das auf Englisch?',items:[
 {p:'die U-Bahn',a:'the Underground',o:['the subway train','the metro']},{p:'Fotos machen',a:'take photos',o:['make photos','do photos'],why:'take photos!'},{p:'am Wochenende',a:'at the weekend',o:['in the weekend','on weekend']},
 {p:'teuer',a:'expensive',o:['cheap','exciting']},{p:'berühmt',a:'famous',o:['funny','foggy']},{p:'bekommen',a:'get',o:['become','give'],why:'become = werden'},{p:'neblig',a:'foggy',o:['windy','cloudy']},
 {p:'vor zwei Tagen',a:'two days ago',o:['before two days','two days before']},{p:'die Themse',a:'the River Thames',o:['the River Rhine','the River Seine']},{p:'aussteigen',a:'get off',o:['get on','get out of']},
 {p:'ein Stadtplan',a:'a map',o:['a card','a plan']},{p:'aufgeregt (vor Freude)',a:'excited',o:['exciting','nervous']},{p:'Sehenswürdigkeiten besichtigen',a:'go sightseeing',o:['make sightseeing','see sightseeing']},
 {p:'übermorgen',a:'the day after tomorrow',o:['tomorrow','the day before yesterday']},{p:'laut',a:'noisy',o:['quiet','busy']},{p:'ein Andenken',a:'a souvenir',o:['a present card','a ticket']},{p:'riesig',a:'huge',o:['high','tall']},{p:'langweilig',a:'boring',o:['tired','scared']}]}
});
H.setIntro({
_lesson:{t:'Wortschatz Unit 2',was:'Die Wörter, die du für Unit 2 brauchst: <b>London</b>, <b>unterwegs sein</b>, <b>Pläne</b>, <b>Wetter</b> und <b>Adjektive</b>.',warum:'Teil 1 der Arbeit ist <b>Vocabulary</b>. Viele Wörter brauchst du auch beim Schreiben („What are we going to do in London?“).',
 schritte:['Erklärkarte lesen und jedes Wort anhören 🔊','Übungen: zuordnen, auswählen, schreiben','Spiele: Memory & Vokabel-Rennen','Fehlerdetektiv: typisch deutsche Fehler'],
 bsp:[['We went up the London Eye.','Wir sind mit dem London Eye gefahren.','Ty',E('🎡')],['We’re going to take a boat trip on the River Thames.','Wir machen eine Bootsfahrt auf der Themse.','Lily',E('⛴️')],['It’s cold and foggy today.','Heute ist es kalt und neblig.','',E('🌫️')]],
 merk:'take photos · go sightseeing · at the weekend · the River Thames',
 fallen:[['make photos','take photos','📸 Fotos machen = take photos.'],['I became a present.','I got a present.','⚠️ become = werden.']]},
sights:{rule:'the London Eye · the Tower of London · the River Thames – aber Big Ben, Tower Bridge, Hyde Park, Buckingham Palace ohne the',t:'Sights in London',was:'Die berühmtesten Sehenswürdigkeiten Londons auf Englisch.',warum:'Die London-Tour aus der Unit führt genau dorthin.',
 schritte:[[E('🔊'),'Namen anhören'],[E('🖼️'),'Bild und Name verbinden'],[E('📝'),'mit oder ohne the?']],bsp:[['Tower Bridge goes over the River Thames.','Die Tower Bridge führt über die Themse.','',E('🌉')],['The King lives at Buckingham Palace.','Der König wohnt im Buckingham-Palast.','',E('👑')]],merk:'the River Thames (River vorne!)',fallen:[['the Thames River','the River Thames','River steht vorne.']]},
unterwegs:{rule:'the Underground (the Tube) · get on / get off · take photos · go sightseeing',t:'Unterwegs',was:'Wörter für Busfahren, U-Bahn, Wege und Tickets.',warum:'Auf einem London-Trip brauchst du sie ständig.',
 schritte:[[E('🚇'),'Verkehrsmittel'],[E('🗺️'),'Dinge für die Tour'],[E('↩️'),'Wege: turn left / right · go straight on']],bsp:[['Let’s take the Underground.','Lass uns mit der U-Bahn fahren.','Karam',E('🚇')],['We get off at the next stop.','Wir steigen an der nächsten Haltestelle aus.','Ryan',E('🚌')]],merk:'get on = einsteigen · get off = aussteigen',fallen:[['make photos','take photos','📸 take!']]},
zeit:{rule:'Vergangenheit: yesterday · last … · … ago — Zukunft: tomorrow · tonight · next … · at the weekend',t:'Zeitangaben',was:'Wörter, die sagen, <b>wann</b> etwas passiert.',warum:'Sie sind <b>Signalwörter</b> für die richtige Zeitform.',
 schritte:[[E('⏪'),'vorbei: yesterday, last week, two days ago'],[E('⏩'),'kommt noch: tomorrow, next week, at the weekend'],[E('🔢'),'Reihenfolge: first – then – after that – finally']],bsp:[['Two days ago we visited the Tower.','Vor zwei Tagen haben wir den Tower besucht.','Lily'],['At the weekend I’m going to meet Ty.','Am Wochenende treffe ich Ty.','Ruby']],merk:'… ago = vor … · at the weekend',fallen:[['before two days','two days ago','ago steht hinten.'],['in the weekend','at the weekend','🇬🇧 at.']]},
wetter:{rule:'sun → sunny · rain → rainy · cloud → cloudy · wind → windy · fog → foggy · excited (Person) ≠ exciting (Sache)',t:'Wetter & Adjektive',was:'Wetterwörter und Adjektive, mit denen du Orte und Gefühle beschreibst.',warum:'Du brauchst sie für Texte und für die Steigerung (Teil G3).',
 schritte:[[E('☀️'),'Nomen + y = Wetter-Adjektiv'],[E('🎨'),'Sachen beschreiben: famous, expensive, exciting'],[E('😬'),'Gefühle: nervous, excited, scared']],bsp:[['What’s the weather like? – It’s sunny.','Wie ist das Wetter? – Es ist sonnig.','',E('☀️')],['Ty is excited. The tour is exciting.','Ty ist aufgeregt. Die Tour ist spannend.','Ty']],merk:'excited = aufgeregt · exciting = spannend',fallen:[['I’m very exciting.','I’m very excited.','Gefühl → excited.']]},
buchstaben:{rule:'beautiful · Thames · souvenir · weather · Wednesday · interesting · expensive',t:'Richtig schreiben',was:'Wörter, die man oft falsch schreibt.',schritte:['Wort anschauen','Buchstaben ordnen','selbst schreiben'],merk:'beautiful: b-e-a-u'},
spiel:{rule:'Memory & Rennen – je 1–2 Minuten',t:'Spiele',was:'Drei Spiele zum Wiederholen.',schritte:['Start tippen','Paare finden / schnell antworten','Rekord knacken 🏆'],merk:'Kurze Runden, oft wiederholen!'},
fehler:{rule:'take photos · at the weekend · get (bekommen) ≠ become (werden) · the River Thames · in the picture',t:'Fehlerdetektiv',was:'Fehler, die Deutsche im Englischen oft machen.',schritte:['Satz lesen','falsches Wort antippen','prüfen'],merk:'become = werden!',fallen:[['I become a phone.','I get a phone.','⚠️ become = werden.']]},
hoeren:{rule:'Thames = „Tems“ · Leicester = „Lester“',t:'Hören & Aussprache',was:'Wörter und kurze Sätze hören und verstehen.',schritte:[[E('🔊'),'anhören'],[E('👂'),'verstehen'],[E('✍️'),'aufschreiben']],merk:'Erst ganz hören, dann antworten.'}
});
window.CT2&&window.CT2.fix();

})();
window.HUBCAP("ct2-vokabeln");
(function(){
/* Lektion: G1 simple past – Aussagen, Schreibregeln, Aussprache, unregelmäßige Verben, was/were, Verneinung (Class Test 2 · 29.11.2026) */
const {F,merk,attn,tip,hoer,card,spk,reveal}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det,mul}=X;
const {tf,tap}=GX;const B=BX;const IRR=CT2.IRR;
const E=e=>`<span class="big-ic">${e}</span>`;
window.LESSON={slug:'ct2-past',title:'simple past: Aussagen & Verneinung',kicker:'Class Test 2 · Grammar G1',fr:'played · planned · tried · went · was / were · didn’t go',icon:'⏪',color:'#b91c1c',testN:8,
 intro:'Das <b>simple past</b> (G1 im Buch): regelmäßige Verben mit <b>-ed</b> und ihren Schreibregeln, die Aussprache <b>[d] [t] [ɪd]</b>, die wichtigsten <b>unregelmäßigen Verben</b>, <b>was / were</b> und die Verneinung mit <b>didn’t + Grundform</b>. Fragen kommen in der nächsten Lektion.'};
const REG=`<table class="t"><tr><th>normal</th><th>stummes -e</th><th>einfacher Konsonant</th><th>-y nach Konsonant</th></tr><tr><td>play – play<b>ed</b></td><td>like – like<b>d</b></td><td>plan – pla<b>nned</b></td><td>try – tr<b>ied</b></td></tr><tr><td>walk – walk<b>ed</b></td><td>dance – dance<b>d</b></td><td>stop – sto<b>pped</b></td><td>study – stud<b>ied</b></td></tr><tr><td>stay – stay<b>ed</b> <small>(Vokal + y!)</small></td><td>arrive – arrive<b>d</b></td><td>shop – sho<b>pped</b></td><td>carry – carr<b>ied</b></td></tr></table>`;
const AUS=`<table class="t"><tr><th>[d]</th><th>[t]</th><th>[ɪd]</th></tr><tr><td>nach Vokalen und <b>stimmhaften</b> Konsonanten</td><td>nach <b>stimmlosen</b> Konsonanten (p, k, s, sh, ch, f)</td><td>nach <b>t</b> oder <b>d</b> – eine Silbe mehr!</td></tr><tr><td>${F('loved')} ${F('organised')} ${F('played')}</td><td>${F('helped')} ${F('liked')} ${F('watched')}</td><td>${F('needed')} ${F('painted')} ${F('visited')}</td></tr></table>`;
const IRRTAB=IRR.map(r=>`<tr><td>${F(r[0])}</td><td>${F(r[1])}</td><td>${r[2]}</td></tr>`).join('');
const PST=(base,past,de)=>({base,past,de});
/* regelmäßige Verben: [Grundform, simple past, Regel, Laut] */
const RV=[['play','played','normal','[d]'],['walk','walked','normal','[t]'],['help','helped','normal','[t]'],['watch','watched','normal','[t]'],['visit','visited','normal','[ɪd]'],['want','wanted','normal','[ɪd]'],['need','needed','normal','[ɪd]'],['paint','painted','normal','[ɪd]'],['stay','stayed','normal','[d]'],['enjoy','enjoyed','normal','[d]'],['clean','cleaned','normal','[d]'],['ask','asked','normal','[t]'],['wait','waited','normal','[ɪd]'],['start','started','normal','[ɪd]'],['listen','listened','normal','[d]'],['call','called','normal','[d]'],
 ['like','liked','stummes -e','[t]'],['love','loved','stummes -e','[d]'],['live','lived','stummes -e','[d]'],['dance','danced','stummes -e','[t]'],['arrive','arrived','stummes -e','[d]'],['decide','decided','stummes -e','[ɪd]'],['invite','invited','stummes -e','[ɪd]'],['hope','hoped','stummes -e','[t]'],['phone','phoned','stummes -e','[d]'],['smile','smiled','stummes -e','[d]'],['organise','organised','stummes -e','[d]'],
 ['plan','planned','einfacher Konsonant','[d]'],['stop','stopped','einfacher Konsonant','[t]'],['shop','shopped','einfacher Konsonant','[t]'],['drop','dropped','einfacher Konsonant','[t]'],['hug','hugged','einfacher Konsonant','[d]'],['chat','chatted','einfacher Konsonant','[ɪd]'],
 ['try','tried','-y nach Konsonant','[d]'],['study','studied','-y nach Konsonant','[d]'],['carry','carried','-y nach Konsonant','[d]'],['cry','cried','-y nach Konsonant','[d]'],['tidy','tidied','-y nach Konsonant','[d]'],['hurry','hurried','-y nach Konsonant','[d]'],['worry','worried','-y nach Konsonant','[d]']];

const RWHY={'normal':'einfach <b>-ed</b> anhängen','stummes -e':'stummes -e → nur <b>-d</b>','einfacher Konsonant':'kurzer Vokal + ein Konsonant → Konsonant <b>verdoppeln</b>','-y nach Konsonant':'Konsonant + y → <b>-ied</b>'};
const rv=b=>RV.find(r=>r[0]===b);
const IP=b=>IRR.find(r=>r[0]===b)[1];
window.CHAPTERS=[
/* 1 – regelmäßige Verben */
{id:'regel-ed',kind:'Regel',icon:'✏️',title:'Regelmäßige Verben: -ed und die Schreibregeln',sub:'play – played · like – liked · plan – planned · try – tried',lv:1,
html:card('Grundform + -ed','✏️','<p>Das simple past hat in <b>allen Personen</b> die gleiche Form: I / you / he / she / it / we / they <b>played</b>. Regelmäßige Verben bekommen <b>-ed</b> – aber achte auf die Schreibung:</p>'+REG)+tip('Vokal + y bleibt: pl<b>ay</b> → played, st<b>ay</b> → stayed, enj<b>oy</b> → enjoyed. Nur <b>Konsonant</b> + y wird zu <b>-ied</b>: tr<b>y</b> → tried.','💡'),
ex:[
 seg('Welche Form passt im simple past?',[],[['Ty … chess yesterday.','played','','',['played','plays','playing','play']],['As a child, I … this book.','liked','','',['like','liked','likes','liking']],['Last week we … a trip.','planned','','',['planning','plan','planned','plans']],['I … skating yesterday.','tried','','',['try','trying','tries','tried']],['The train … here last night.','stopped','','',['stopping','stops','stopped','stop']],['The girls … at the party yesterday.','danced','','',['dance','danced','dancing','dances']]],'Alle sechs Handlungen sind vorbei. Für diese regelmäßigen Verben brauchst du die Vergangenheitsform mit -ed.',{lv:1}),
 seg('Ergänze die Sätze im simple past.',[],[['Last year I … French.','studied','','',['study','studies','studying','studied']],['Ty … at home yesterday.','stayed','','',['stayed','stays','staying','stay']],['The bus … an hour ago.','arrived','','',['arrives','arrived','arriving','arrive']],['We … in London yesterday.','shopped','','',['shop','shops','shopped','shopping']],['She … my bag last week.','carried','','',['carry','carrying','carries','carried']],['We … to school yesterday.','walked','','',['walked','walking','walk','walks']]],'Die Zeitangaben zeigen, dass die Handlung schon vorbei ist. Die Form im simple past ist für alle Personen gleich.',{lv:2}),
 mc('Welche Form passt im simple past? <i>We … a trip to London last week.</i>',['planned','plan','plans','planning'],'✌️ plan: kurzer Vokal + ein Konsonant → <b>nn</b>: planned.',{lv:1,fr:true}),
 mc('Welche Form passt im simple past? <i>Yesterday Lily … fish and chips.</i>',['tried','try','tries','trying'],'🔁 Konsonant + y → <b>-ied</b>: tried.',{lv:1,fr:true}),
 mc('Welche Form passt im simple past? <i>Ty … football yesterday.</i>',['played','plays','play','playing'],'Vokal + y → einfach <b>-ed</b>: played.',{lv:1,fr:true,must:true}),
 mc('Welche Form passt im simple past? <i>As a child, I … this song.</i>',['liked','likes','liking','like'],'🤫 stummes -e → nur <b>-d</b>: liked.',{lv:1,fr:true}),
 mc('Welche Form passt im simple past? <i>The bus … here an hour ago.</i>',['stopped','stops','stopping','stop'],'✌️ stop → sto<b>pp</b>ed.',{lv:2,fr:true}),
 mc('Welche Form passt im simple past? <i>Ruby … English last night.</i>',['studied','studying','study','studies'],'🔁 study → stud<b>ied</b>.',{lv:2,fr:true}),
 ...['walk','stay','dance','shop','carry','invite','hug','enjoy','tidy','chat'].map((b,i)=>gapw('Schreibe das simple past.',`${b} → {0}`,[[rv(b)[1]]],`${b} → <b>${rv(b)[1]}</b> (${RWHY[rv(b)[2]]}).`,{lv:i<4?1:2})),
 gapw('Setze ins simple past.','Last summer the Austins {0} to London. They {1} a new flat. (move · rent)',[['moved'],['rented']],'move → moved (stummes -e) · rent → rented.',{lv:2}),
 gapw('Setze ins simple past.','Ty {0} to Thomas Tallis School on his first day and {1} for the bus home. (walk · wait)',[['walked'],['waited']],'walk → walked · wait → waited.',{lv:2}),
 gapw('Setze ins simple past.','Lily {0} a party for Ty. They {1} and {2} a lot. (plan · dance · chat)',[['planned'],['danced'],['chatted']],'plan → pla<b>nn</b>ed · dance → dance<b>d</b> · chat → cha<b>tt</b>ed.',{lv:3,must:true}),
 gapw('Setze ins simple past.','Ruby {0} to carry the box, but it was too heavy. Karam {1} it for her. (try · carry)',[['tried'],['carried']],'try → tr<b>ied</b> · carry → carr<b>ied</b>.',{lv:3}),
]},
/* 2 – Aussprache */
{id:'aussprache',kind:'Aussprache',icon:'👄',title:'Aussprache: [d] – [t] – [ɪd]',sub:'loved [d] · helped [t] · needed [ɪd]',lv:2,
html:card('Drei Arten, -ed auszusprechen','👄',AUS)+hoer('Halte die Hand an den Hals: Bei <b>stimmhaften</b> Lauten (l, v, z, n, m, g, b und alle Vokale) brummt es → <b>[d]</b>. Bei <b>stimmlosen</b> (p, k, s, sh, ch, f) brummt nichts → <b>[t]</b>. Nach <b>t</b> oder <b>d</b> brauchst du eine Extra-Silbe → <b>[ɪd]</b>: need-ed, paint-ed.','Hörtipp'),
ex:[
 seg('Wie spricht man -ed aus? (🔊 anhören)',['[d]','[t]','[ɪd]'],[['loved','[d]','loved'],['helped','[t]','helped'],['needed','[ɪd]','needed'],['played','[d]','played'],['watched','[t]','watched'],['painted','[ɪd]','painted']],'loved [d] · helped [t] · needed [ɪd] · played [d] · watched [t] · painted [ɪd].',{lv:1}),
 seg('Wie spricht man -ed aus? (🔊 anhören)',['[d]','[t]','[ɪd]'],[['visited','[ɪd]','visited'],['liked','[t]','liked'],['cleaned','[d]','cleaned'],['wanted','[ɪd]','wanted'],['stopped','[t]','stopped'],['arrived','[d]','arrived']],'visited [ɪd] · liked [t] · cleaned [d] · wanted [ɪd] · stopped [t] · arrived [d].',{lv:2}),
 seg('Wie spricht man -ed aus? (🔊 anhören)',['[d]','[t]','[ɪd]'],[['decided','[ɪd]','decided'],['danced','[t]','danced'],['organised','[d]','organised'],['waited','[ɪd]','waited'],['asked','[t]','asked'],['tried','[d]','tried']],'decided [ɪd] · danced [t] (dance endet auf einen s-Laut) · organised [d] · waited [ɪd] · asked [t] · tried [d].',{lv:2}),
 mul('Bei welchen Verben hörst du eine <b>Extra-Silbe</b> [ɪd]?',[['needed',1],['started',1],['invited',1],['played',0],['walked',0],['loved',0]],'Nur nach <b>t</b> oder <b>d</b>: need-ed, start-ed, invit-ed.',{lv:2}),
 mc('Warum spricht man <b>helped</b> mit [t]?',['weil p ein stimmloser Laut ist','weil help mit h anfängt','weil es ein unregelmäßiges Verb ist','weil danach ein Vokal kommt'],'p ist <b>stimmlos</b> → [t].',{lv:3}),
 mc('Wie viele Silben hat <b>painted</b>?',['zwei: paint-ed','eine: paintd','drei: pa-in-ted','eine: paint'],'Nach t → [ɪd] = Extra-Silbe: <b>paint-ed</b>.',{lv:2}),
]},
/* 3 – Unregelmäßige Verben */
{id:'unregel',kind:'Verben-Liste',icon:'📚',title:'Unregelmäßige Verben',sub:'go – went · see – saw · take – took · make – made …',lv:1,
html:card('Die Liste zum Auswendiglernen','📚',`<p>Unregelmäßige Verben haben eine <b>eigene</b> simple-past-Form – die musst du lernen (im Buch S. 206–207).</p><table class="t"><tr><th>Grundform</th><th>simple past</th><th>Deutsch</th></tr>${IRRTAB}</table>`)+tip('Lern-Tipp: Lerne die Verben in kleinen Gruppen, laut, und immer mit Grundform: <b>go – went</b>, <b>see – saw</b>. Gruppen mit gleichem Klang: buy – <b>bought</b>, bring – <b>brought</b>, think – <b>thought</b> · catch – <b>caught</b>, teach – <b>taught</b>.','🧠'),
ex:[
 mt('Was gehört zusammen?',[['go','went'],['see','saw'],['take','took'],['make','made'],['come','came']],'go – went · see – saw · take – took · make – made · come – came (aus dem Buch).',{lv:1}),
 mt('Was gehört zusammen?',[['give','gave'],['have','had'],['put','put'],['do','did'],['get','got']],'give – gave · have – had · put – put · do – did · get – got.',{lv:1}),
 mt('Was gehört zusammen?',[['buy','bought'],['bring','brought'],['think','thought'],['catch','caught'],['teach','taught']],'Die „-ought / -aught“-Gruppe.',{lv:2}),
 mt('Was gehört zusammen?',[['meet','met'],['leave','left'],['feel','felt'],['sleep','slept'],['spend','spent']],'meet – met · leave – left · feel – felt · sleep – slept · spend – spent.',{lv:2}),
 mt('Was gehört zusammen?',[['write','wrote'],['ride','rode'],['drive','drove'],['speak','spoke'],['wake','woke']],'Diese Verben bekommen ein <b>o</b>: wrote, rode, drove, spoke, woke.',{lv:2}),
 mt('Was gehört zusammen?',[['swim','swam'],['sing','sang'],['drink','drank'],['begin','began'],['run','ran']],'i → a: swam, sang, drank, began · run → ran.',{lv:2}),
 ...['go','see','take','come','have','make','buy','eat','meet','write','tell','know','fly','find','lose','win','sit','wear','say','leave'].map((b,i)=>gapw('Schreibe das simple past.',`${b} → {0}`,[[IP(b)]],`${b} – <b>${IP(b)}</b> (unregelmäßig).`,{lv:i<6?1:i<14?2:3})),
 gap('Wähle die richtige Form.','The Austins {0} the plane from New York.',[['took','taked','take']],'take – <b>took</b> (Beispiel aus dem Buch).',{lv:1}),
 gap('Wähle die richtige Form.','Ava {0} pictures at Ty’s farewell party.',[['took','taked','tooked']],'take – <b>took</b>.',{lv:1}),
 gap('Wähle die richtige Form.','Ty {0} his friends in New York a postcard.',[['sent','sended','send']],'send – <b>sent</b>.',{lv:2}),
 gap('Wähle die richtige Form.','We {0} fish and chips and {1} lemonade.',[['ate','eated','eat'],['drank','drinked','drunk']],'eat – <b>ate</b> · drink – <b>drank</b>.',{lv:2}),
 gapw('Setze ins simple past.','Yesterday Lily {0} to the London Eye and {1} the whole city. (go · see)',[['went'],['saw']],'go – <b>went</b> · see – <b>saw</b>.',{lv:2,must:true}),
 gapw('Setze ins simple past.','Mr Eaton {0} us a map and {1} us about the Tower. (give · tell)',[['gave'],['told']],'give – <b>gave</b> · tell – <b>told</b>.',{lv:2}),
 gapw('Setze ins simple past.','Karam {0} a souvenir and Ryan {1} his ticket. (buy · lose)',[['bought'],['lost']],'buy – <b>bought</b> · lose – <b>lost</b>.',{lv:3}),
 wr('Übersetze: <b>Wir sind gestern ins Museum gegangen.</b>',B('We went to the museum yesterday.','Yesterday we went to the museum.'),'gehen → go – <b>went</b>. Zeit am Ende oder am Anfang.',{lv:3}),
 wr('Übersetze: <b>Ty hat viele Fotos gemacht.</b>',B('Ty took {a lot of|lots of|many} photos.','Ty took {a lot of|lots of|many} pictures.'),'Fotos machen = take photos → <b>took</b> photos.',{lv:3}),
]},
/* 4 – was / were */
{id:'waswere',kind:'Regel',icon:'⚖️',title:'be: was oder were?',sub:'I / he / she / it was · we / you / they were',lv:1,
html:card('be hat zwei Formen','⚖️',`<table class="t"><tr><th>was</th><th>were</th></tr><tr><td>I · he · she · it · <i>Ty, the tour</i> (einer)</td><td>you · we · they · <i>Ty and Lily, his friends</i> (mehrere)</td></tr><tr><td>${F('Ty was in the park yesterday.')}</td><td>${F('We were at a football match last week.')}</td></tr></table>`)+tip('Merk dir: <b>you</b> hat immer <b>were</b> – auch wenn du mit nur einer Person sprichst: <b>You were</b> late, Ty!','💡'),
ex:[
 seg('was oder were?',['was','were'],[['I …','was'],['we …','were'],['Ty …','was'],['his friends …','were'],['you …','were'],['the tour …','was']],'I / he / she / it / einer → was · we / you / they / mehrere → were.',{lv:1}),
 seg('was oder were?',['was','were'],[['Lily and Ruby …','were'],['it …','was'],['my parents …','were'],['Mrs Kwan …','was'],['they …','were'],['she …','was']],'mehrere → were · eine Person / Sache → was.',{lv:1}),
 gap('Wähle.','Ty {0} nervous and excited on his first day.',[['was','were']],'Ty = he → <b>was</b>.',{lv:1}),
 gap('Wähle.','His friends {0} sad when he left.',[['were','was']],'his friends = they → <b>were</b>.',{lv:1}),
 gap('Wähle.','You {0} late again, Karam!',[['were','was']],'you → immer <b>were</b>.',{lv:2,must:true}),
 gap('Wähle.','The weather {0} terrible, but the London Eye {1} great!',[['was','were'],['was','were']],'the weather = it → was · the London Eye = it → was.',{lv:2}),
 gapw('Schreibe was oder were.','Yesterday we {0} at the Tower. It {1} really interesting. The guides {2} very funny.',[['were'],['was'],['were']],'we → were · it → was · the guides → were.',{lv:2}),
 gapw('Schreibe was oder were.','Where {0} you last night? – I {1} at Lily’s house. Her parents {2} very nice.',[['were'],['was'],['were']],'you → were · I → was · her parents → were.',{lv:3}),
 wr('Übersetze: <b>Wir waren gestern in London.</b>',B('We were in London yesterday.','Yesterday we were in London.'),'we → <b>were</b>.',{lv:2}),
 wr('Übersetze: <b>Das Wetter war schön.</b>',B('The weather was {nice|beautiful|good|great|lovely}.'),'the weather → <b>was</b>.',{lv:2}),
]},
/* 5 – Verneinung */
{id:'verneinung',kind:'Regel',icon:'🚫',title:'Verneinung: didn’t + Grundform · wasn’t / weren’t',sub:'They didn’t take the ship. · He wasn’t scared.',lv:1,
html:card('Verneinen mit didn’t','🚫',`<table class="t"><tr><th>+</th><th>–</th></tr><tr><td>The Austins took the plane.</td><td>They <b>didn’t take</b> the ship.</td></tr><tr><td>Ty walked to school.</td><td>His parents <b>didn’t go</b> with him.</td></tr><tr><td>Ava took pictures.</td><td>Josh <b>didn’t wear</b> his funny hat.</td></tr></table><p>Das Hilfsverb hat nur <b>eine</b> Form: <b>didn’t</b> (= did not). Danach kommt die <b>Grundform</b>, weil didn’t schon die Vergangenheit zeigt.</p>`)
 +card('Bei was / were: kein didn’t!','⚖️',`<table class="t"><tr><th>+</th><th>–</th></tr><tr><td>Ty was nervous.</td><td>But he <b>wasn’t</b> scared.</td></tr><tr><td>His friends were sad.</td><td>They <b>weren’t</b> happy.</td></tr></table>`)
 +attn(`<ul><li><s>He didn’t went.</s> → ${F('He didn’t go.')}</li><li><s>She didn’t was there.</s> → ${F('She wasn’t there.')}</li><li><s>I not played.</s> → ${F('I didn’t play.')}</li></ul>`),
ex:[
 mc('Welcher Satz ist richtig?',['Ty didn’t take the bus.','Ty didn’t took the bus.','Ty not took the bus.','Ty doesn’t took the bus.'],'🧱 didn’t + Grundform: didn’t <b>take</b>.',{lv:1,fr:true,must:true}),
 mc('Welcher Satz ist richtig?',['We weren’t tired.','We didn’t be tired.','We didn’t were tired.','We wasn’t tired.'],'⚖️ be → <b>weren’t</b> (kein did).',{lv:1,fr:true}),
 mc('Welcher Satz ist richtig?',['Lily didn’t like the food.','Lily didn’t liked the food.','Lily don’t liked the food.','Lily didn’t likes the food.'],'didn’t + <b>like</b> (Grundform).',{lv:1,fr:true}),
 gap('Wähle.','His parents {0} go with him.',[['didn’t','don’t','wasn’t']],'Vergangenheit → <b>didn’t</b> + go.',{lv:1}),
 gap('Wähle.','Josh didn’t {0} his funny hat.',[['wear','wore','wears']],'didn’t + Grundform <b>wear</b>.',{lv:1}),
 gap('Wähle.','But he {0} scared.',[['wasn’t','didn’t','weren’t']],'he + be → <b>wasn’t</b>.',{lv:1}),
 gap('Wähle.','They {0} happy.',[['weren’t','wasn’t','didn’t']],'they + be → <b>weren’t</b>.',{lv:1}),
 wr('Verneine: <i>The Austins took the ship.</i>',B('The Austins didn’t take the ship.','They didn’t take the ship.'),'took → <b>didn’t take</b>.',{lv:2}),
 wr('Verneine: <i>Ty went to the cinema.</i>',B('Ty didn’t go to the cinema.','He didn’t go to the cinema.'),'went → <b>didn’t go</b>.',{lv:2,must:true}),
 wr('Verneine: <i>Lily saw the guards at Buckingham Palace.</i>',B('Lily didn’t see the guards at Buckingham Palace.','She didn’t see the guards at Buckingham Palace.'),'saw → <b>didn’t see</b>.',{lv:2}),
 wr('Verneine: <i>The tour was boring.</i>',B('The tour wasn’t boring.','It wasn’t boring.'),'was → <b>wasn’t</b>.',{lv:2}),
 wr('Verneine: <i>Karam and Ryan were at home.</i>',B('Karam and Ryan weren’t at home.','They weren’t at home.'),'were → <b>weren’t</b>.',{lv:2}),
 wr('Verneine: <i>Mrs Kwan planned the trip.</i>',B('Mrs Kwan didn’t plan the trip.','She didn’t plan the trip.'),'planned → <b>didn’t plan</b> (Grundform ohne nn!).',{lv:3}),
 wr('Übersetze: <b>Ich habe meine Hausaufgaben nicht gemacht.</b>',B('I didn’t do my homework.'),'machen (Hausaufgaben) = do → <b>didn’t do</b>.',{lv:3}),
 wr('Übersetze: <b>Wir waren nicht müde.</b>',B('We weren’t tired.'),'we → <b>weren’t</b>.',{lv:3}),
]},
/* 6 – Signalwörter & Text */
{id:'signal',kind:'Training',icon:'🔔',title:'Signalwörter & Erzählen',sub:'yesterday · last week · two days ago – Tys erster Tag',lv:2,
html:card('Signalwörter für das simple past','🔔',`<ul><li><b>yesterday</b> (gestern)</li><li><b>last</b> week / month / year / Saturday</li><li>two days / three weeks / one year <b>ago</b></li><li><b>in 2019</b>, <b>when</b> I was young</li></ul><p>Im Deutschen sagst du oft „ich <b>habe</b> gespielt“ (Perfekt). Im Englischen heißt das trotzdem <b>simple past</b>: Last year we <b>raised</b> lots of money. – Letztes Jahr <b>haben</b> wir viel Geld <b>gesammelt</b>.</p>`)
 +tip('Ein Bericht oder eine Geschichte über gestern, letzte Woche oder letzten Sommer steht im <b>simple past</b> – von Anfang bis Ende.','📖'),
ex:[
 tap('Tippe alle <b>Signalwörter</b> für das simple past an.','Two days ago Ty played football and last week he visited the Tower .',[0,1,2,7,8],'two days <b>ago</b> · <b>last week</b>.',{lv:1}),
 seg('simple past oder nicht? Achte auf das Signalwort.',['simple past','andere Zeit'],[['yesterday','simple past'],['every day','andere Zeit'],['last Monday','simple past'],['tomorrow','andere Zeit'],['in 2015','simple past'],['now','andere Zeit']],'yesterday · last … · in 2015 → simple past.',{lv:1}),
 gap('Wähle die richtige Form.','Last week we {0} the Tower of London.',[['visited','visit','are visiting']],'last week → <b>visited</b>.',{lv:1}),
 gap('Wähle die richtige Form.','Two days ago Lily {0} her phone on the bus.',[['left','leaves','leave']],'… ago → simple past: leave – <b>left</b>.',{lv:2}),
 gapw('Tys erster Schultag – setze die Verben ins simple past.','Ty {0} up early. He {1} breakfast and then he {2} to Thomas Tallis School. (wake · have · walk)',[['woke'],['had'],['walked']],'wake – woke · have – had · walk – walked.',{lv:2}),
 gapw('Tys erster Schultag (2).','He {0} nervous. A girl {1} to him. Her name {2} Lily. (be · come · be)',[['was'],['came'],['was']],'be – was · come – came · be – was.',{lv:2}),
 gapw('Tys erster Schultag (3).','Lily {0} him the school. At lunch they {1} pizza and {2} about New York. (show · eat · talk)',[['showed'],['ate'],['talked']],'show – showed · eat – ate · talk – talked.',{lv:3,must:true}),
 gapw('Tys erster Schultag (4).','Ty {0} a lot of new friends. He {1} sad any more. (make · not be)',[['made'],['wasn’t','was not']],'make – made · not be → <b>wasn’t</b>.',{lv:3}),
 wr('Übersetze: <b>Letztes Jahr haben wir viel Geld gesammelt.</b>',B('Last year we raised {lots of|a lot of} money.','We raised {lots of|a lot of} money last year.'),'Deutsches Perfekt → englisches <b>simple past</b>: raised.',{lv:3}),
 wr('Übersetze: <b>Vor drei Tagen hat Ty Lily angerufen.</b>',B('Three days ago Ty {called|phoned|rang} Lily.','Ty {called|phoned|rang} Lily three days ago.'),'three days <b>ago</b> + simple past: called / phoned.',{lv:3}),
]},
/* 7 – Spiele */
{id:'spiel',kind:'Spiel',icon:'🎮',title:'Spiele: Verben-Memory, Verben-Blitz & Aussprache',sub:'unregelmäßige Verben gegen die Uhr',lv:1,openHtml:true,
html:'<div class="wg" data-wg="mem-irr1" style="--c:#b91c1c"></div><div class="wg" data-wg="mem-irr2" style="--c:#b91c1c"></div><div class="wg" data-wg="race-irr" style="--c:#b91c1c"></div><div class="wg" data-wg="race-ed" style="--c:#b91c1c"></div><div class="wg" data-wg="race-laut" style="--c:#b91c1c"></div>',
ex:[
 seg('Schnell-Check',['went','saw','took'],[['go','went'],['see','saw'],['take','took']],'go – went · see – saw · take – took.'),
 seg('Schnell-Check',['was','were'],[['we …','were'],['Ty …','was'],['you …','were']],'we / you → were · Ty → was.'),
]},
/* 8 – Fehlerdetektiv */
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv',sub:'didn’t went · planed · tryed · goed · they was',lv:2,
html:attn(`<ul><li><s>didn’t went</s> → ${F('didn’t go')}</li><li><s>planed</s> → ${F('planned')} · <s>tryed</s> → ${F('tried')}</li><li><s>goed, buyed, taked</s> → ${F('went, bought, took')}</li><li><s>they was</s> → ${F('they were')}</li><li><s>didn’t was</s> → ${F('wasn’t')}</li></ul>`,'Die häufigsten Fehler'),
ex:[
 det('Finde den Fehler.','Ty [didn’t went|didn’t go] to school on Monday.','didn’t + Grundform: <b>didn’t go</b>.',{lv:2,must:true}),
 det('Finde den Fehler.','We [plan|planned] a trip to Hyde Park yesterday.','plan → pla<b>nn</b>ed.',{lv:2}),
 det('Finde den Fehler.','Lily [tries|tried] the fish and chips last night.','try → tr<b>ied</b>.',{lv:2}),
 det('Finde den Fehler.','Last week we [goed|went] to the London Eye.','go – <b>went</b> (unregelmäßig).',{lv:2}),
 det('Finde den Fehler.','Karam and Ruby [was|were] at the museum.','zwei Personen → <b>were</b>.',{lv:2}),
 det('Finde den Fehler.','The film [didn’t was|wasn’t] very good.','be → <b>wasn’t</b> (kein did).',{lv:2}),
 det('Finde die zwei Fehler.','Yesterday Ryan [buyed|bought] a map and [loosed|lost] it on the bus.','buy – <b>bought</b> · lose – <b>lost</b>.',{lv:3}),
 det('Finde die zwei Fehler.','Mrs Kwan [stops|stopped] the bus and we [get|got] off yesterday.','stop → sto<b>pp</b>ed · get – <b>got</b>.',{lv:3}),
 det('Finde die zwei Fehler.','I [didn’t saw|didn’t see] the King, but I [seed|saw] the palace.','didn’t + <b>see</b> · see – <b>saw</b>.',{lv:3}),
 wr('Verbessere: <i>They didn’t liked the weather.</i>',B('They didn’t like the weather.'),'didn’t + Grundform <b>like</b>.',{lv:2}),
 wr('Verbessere: <i>We was very happy.</i>',B('We were very happy.'),'we → <b>were</b>.',{lv:2}),
]},
/* 9 – Hören */
{id:'hoeren',kind:'Hören & Aussprache',icon:'🎧',title:'Hören & Aussprache',sub:'simple past heraushören · [ɪd] hören · kurze Geschichte',lv:2,
html:hoer('Im Satz hört man das -ed oft kaum: <i>I walked to school</i> klingt wie „I walkt to school“. Achte auf <b>Signalwörter</b> (yesterday, last …) – dann weißt du: Vergangenheit!'),
ex:[
 mc('Hör zu: Gegenwart oder Vergangenheit?',['Vergangenheit','Gegenwart'],'🔊 «I walked to school yesterday.» – yesterday + walked.',{au:'I walked to school yesterday.',say:false,lv:1}),
 mc('Hör zu: Gegenwart oder Vergangenheit?',['Gegenwart','Vergangenheit'],'🔊 «We play football every Saturday.» – every Saturday = Gewohnheit.',{au:'We play football every Saturday.',say:false,lv:1}),
 mc('Hör zu: Welches Verb hörst du?',['painted','paint','paints','painting'],'🔊 paint-ed – zwei Silben [ɪd].',{au:'Ruby painted a picture of Tower Bridge.',say:false,lv:2}),
 mc('Hör zu: Was hat Ty am Samstag gemacht?',['Er war mit seinem Vater im Hyde Park.','Er hat Fußball gespielt.','Er war im Kino.','Er hat Lily besucht.'],'«On Saturday I went to Hyde Park with my dad.»',{au:[['Ty','On Saturday I went to Hyde Park with my dad. We had a picnic and we fed the ducks.']],lv:2}),
 mc('Hör zu: Warum war Lily traurig?',['Sie hat ihre Fahrkarte verloren.','Sie hat ihr Handy vergessen.','Ihr Bus ist nicht gekommen.','Es hat geregnet.'],'«I was sad because I lost my ticket.»',{au:[['Lily','I was sad yesterday because I lost my ticket for the London Eye.']],lv:2}),
 gapw('Hör zu und ergänze.','We {0} the Tower and {1} lots of photos.',[['visited'],['took']],'visited · took.',{au:'We visited the Tower and took lots of photos.',lv:2}),
 gapw('Hör zu und ergänze.','Karam {0} come because he {1} ill.',[['didn’t','did not'],['was']],'didn’t come · was ill.',{au:'Karam didn’t come because he was ill.',lv:3}),
]},
];
window.TEST_EX=[
 gapw('Setze ins simple past.','Lily {0} a trip and Ty {1} to come. (plan · try)',[['planned'],['tried']],'planned · tried',{ref:'regel-ed',tag:'-ed Schreibung'}),
 gapw('Setze ins simple past.','We {0} to the museum and {1} a film about London. (go · see)',[['went'],['saw']],'went · saw',{ref:'unregel',tag:'unregelmäßig'}),
 gap('Wähle.','Ty and Lily {0} at the park yesterday.',[['were','was','did']],'zwei → were',{ref:'waswere',tag:'was / were'}),
 wr('Verneine: <i>Josh wore his funny hat.</i>',B('Josh didn’t wear his funny hat.','He didn’t wear his funny hat.'),'didn’t wear',{ref:'verneinung',tag:'didn’t + Grundform'}),
 wr('Verneine: <i>Ty was scared.</i>',B('Ty wasn’t scared.','He wasn’t scared.'),'wasn’t',{ref:'verneinung',tag:'wasn’t'}),
 det('Finde den Fehler.','Ryan [didn’t bought|didn’t buy] a ticket.','didn’t buy',{ref:'fehler'}),
 seg('Wie spricht man -ed aus?',['[d]','[t]','[ɪd]'],[['visited','[ɪd]','visited'],['helped','[t]','helped'],['loved','[d]','loved']],'visited [ɪd] · helped [t] · loved [d]',{ref:'aussprache'}),
 gapw('Setze ins simple past.','Mr Eaton {0} us about the Tower and {1} us a map. (tell · give)',[['told'],['gave']],'told · gave',{ref:'unregel'}),
 gapw('Setze ins simple past.','Two days ago it {0} and we {1} at home. (rain · stay)',[['rained'],['stayed']],'rained · stayed',{ref:'signal'}),
];
window.TEST_EX.forEach(e=>{e.sec='B · Grammar';});
H.setRun({'regel-ed':4,aussprache:3,unregel:5,waswere:3,verneinung:4,signal:3,spiel:1,fehler:3,hoeren:2},{test:[0,3]});
const IR=IRR.filter(r=>r[0]!=='be');
window.WGAMES=Object.assign(window.WGAMES||{},{
'mem-irr1':{type:'memory',ic:'📚',t:'Verben-Memory 1',n:6,sub:'Finde die Paare: Grundform ↔ simple past. Jede Runde andere Verben.',pairs:IR.slice(0,30).map(r=>[r[0],r[1]])},
'mem-irr2':{type:'memory',ic:'📚',t:'Verben-Memory 2',n:6,sub:'Noch mehr Verben: Grundform ↔ simple past.',pairs:IR.slice(30).map(r=>[r[0],r[1]])},
'race-irr':{type:'race',ic:'⚡',t:'Verben-Blitz',secs:60,sub:'Grundform → simple past. Wie viele schaffst du in 60 Sekunden?',q:'simple past von …',items:IR.map(r=>{const o=[...new Set([r[0]+(/e$/.test(r[0])?'d':'ed'),r[0]])].filter(x=>x!==r[1]).slice(0,2);return {p:r[0],a:r[1],o,why:`${r[0]} – ${r[1]}`};})},
'race-ed':{type:'race',ic:'✏️',t:'-ed-Rennen',secs:60,sub:'Wähle die Form im simple past.',q:'Grundform:',items:RV.map(r=>{const b=r[0],ok=r[1];const present=/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ies':b+(/(ch|sh|s|x|o)$/.test(b)?'es':'s');return {p:b,a:ok,o:[b,present],why:RWHY[r[2]].replace(/<[^>]+>/g,'')};})},
'race-laut':{type:'race',ic:'👄',t:'Aussprache-Sortierer',secs:60,sub:'Wie klingt das -ed: [d], [t] oder [ɪd]? Tippe auf 🔊, um das Wort zu hören.',q:'Wie klingt -ed?',opts:['[d]','[t]','[ɪd]'],items:RV.map(r=>({p:r[1]+' '+H.spk(r[1]),a:r[3],say:r[1],why:r[3]==='[ɪd]'?'nach t / d → [ɪd]':r[3]==='[t]'?'nach stimmlosem Laut → [t]':'nach Vokal / stimmhaftem Laut → [d]'}))}
});
H.setIntro({
_lesson:{t:'simple past',was:'Mit dem <b>simple past</b> erzählst du, was <b>früher</b> passiert ist und <b>vorbei</b> ist – in Berichten und Geschichten.',warum:'G1 ist der größte Grammatikteil der Class Test 2.',
 schritte:['regelmäßig: Grundform + -ed (Schreibregeln!)','unregelmäßig: auswendig lernen (go – went)','be: was / were','verneinen: didn’t + Grundform · wasn’t / weren’t'],
 bsp:[['The Austins took the plane from New York.','Die Austins sind mit dem Flugzeug aus New York gekommen.','Ty'],['Ty was nervous on his first day.','Ty war an seinem ersten Tag nervös.','Ty'],['His parents didn’t go with him.','Seine Eltern sind nicht mitgegangen.','']],
 merk:'Alle Personen gleich: played · went · didn’t go. Nur be hat was / were.',
 fallen:[['He didn’t went.','He didn’t go.','Nach didn’t: Grundform.'],['They was sad.','They were sad.','mehrere → were.']]},
'regel-ed':{rule:'normal: -ed · stummes -e: -d · kurzer Vokal + Konsonant: verdoppeln · Konsonant + y: -ied',t:'-ed und die Schreibregeln',was:'Regelmäßige Verben bekommen im simple past <b>-ed</b>.',warum:'Mit diesen vier Regeln erkennst du die Vergangenheitsformen leichter.',
 schritte:[[E('▶️'),'normal: play → played'],[E('🤫'),'stummes -e: like → liked'],[E('✌️'),'kurzer Vokal + ein Konsonant: plan → planned'],[E('🔁'),'Konsonant + y: try → tried']],
 bsp:[['We played football.','Wir haben Fußball gespielt.','Karam'],['Lily planned a party.','Lily hat eine Party geplant.','Lily'],['Ty tried fish and chips.','Ty hat Fish and Chips probiert.','Ty']],merk:'play – played · like – liked · plan – planned · try – tried',
 fallen:[['playied','played','Vokal + y → einfach -ed.'],['planed','planned','Konsonant verdoppeln.']]},
aussprache:{rule:'[d] nach Vokal / stimmhaft · [t] nach stimmlos (p, k, s, sh, ch, f) · [ɪd] nach t / d',t:'Aussprache',was:'-ed klingt nicht immer gleich.',warum:'Beim Vorlesen und im Hörteil.',schritte:[[E('🐝'),'brummt es? → [d]'],[E('🤐'),'kein Brummen → [t]'],[E('➕'),'nach t / d → [ɪd], eine Silbe mehr']],bsp:[['loved','geliebt','',E('[d]')],['helped','geholfen','',E('[t]')],['needed','gebraucht','',E('[ɪd]')]],merk:'Nur nach t und d hört man -ed als eigene Silbe.'},
unregel:{rule:'unregelmäßige Verben auswendig lernen: go – went · see – saw · take – took · buy – bought …',t:'Unregelmäßige Verben',was:'Diese Verben haben eine eigene Vergangenheitsform.',warum:'Die häufigsten Verben im Englischen sind unregelmäßig.',
 schritte:[[E('👀'),'Liste lesen und anhören'],[E('🧠'),'in Gruppen lernen (bought, brought, thought)'],[E('🎮'),'Memory & Verben-Blitz spielen']],bsp:[['We went to the London Eye.','Wir sind zum London Eye gegangen.','Lily'],['Ty saw Big Ben.','Ty hat Big Ben gesehen.','Ty'],['Karam bought a souvenir.','Karam hat ein Andenken gekauft.','Karam']],merk:'go – went · see – saw · take – took · make – made · come – came',fallen:[['goed','went','unregelmäßig!'],['buyed','bought','unregelmäßig!']]},
waswere:{rule:'I / he / she / it (einer) → was · you / we / they (mehrere) → were',t:'was oder were?',was:'be hat im simple past zwei Formen.',warum:'Kommt in fast jedem Bericht vor.',schritte:[[V.b('I / he / she / it','s'),'was'],[V.b('you / we / they','s'),'were']],bsp:[['Ty was in the park yesterday.','Ty war gestern im Park.','Ty'],['We were at a football match.','Wir waren bei einem Fußballspiel.','Ryan']],merk:'you → immer were',fallen:[['They was happy.','They were happy.','mehrere → were.']]},
verneinung:{rule:'didn’t + Grundform (alle Personen) · bei be: wasn’t / weren’t',t:'Verneinung',was:'So sagst du, dass etwas <b>nicht</b> passiert ist.',warum:'didn’t + falsche Form ist der häufigste Fehler.',
 schritte:[[V.b('didn’t','v'),'Hilfsverb (immer gleich)'],[V.b('go','v'),'Grundform'],[E('⚖️'),'be: wasn’t / weren’t – ohne did']],bsp:[['They didn’t take the ship.','Sie haben nicht das Schiff genommen.',''],['Josh didn’t wear his funny hat.','Josh hat seinen lustigen Hut nicht getragen.','Josh'],['He wasn’t scared.','Er hatte keine Angst.','Ty']],merk:'didn’t + Grundform – das did zeigt die Vergangenheit',fallen:[['He didn’t went.','He didn’t go.','Grundform!'],['She didn’t was there.','She wasn’t there.','be ohne did.']]},
signal:{rule:'yesterday · last … · … ago · in 2019 → simple past (auch für das deutsche Perfekt)',t:'Signalwörter & Erzählen',was:'Signalwörter verraten dir die Zeitform.',warum:'In der Arbeit musst du Texte ins simple past setzen.',schritte:[[E('🔔'),'Signalwort finden'],[E('⏪'),'simple past wählen'],[E('📚'),'regelmäßig oder unregelmäßig?']],bsp:[['Last year we raised lots of money.','Letztes Jahr haben wir viel Geld gesammelt.',''],['Two days ago Lily left her phone on the bus.','Vor zwei Tagen hat Lily ihr Handy im Bus liegen lassen.','Lily']],merk:'Deutsches Perfekt → oft englisches simple past',fallen:[['Last week I have visited the Tower.','Last week I visited the Tower.','last week → simple past.']]},
spiel:{rule:'Memory · Verben-Blitz · -ed-Rennen · Aussprache-Sortierer',t:'Spiele',was:'Fünf kurze Spiele.',schritte:['Start','spielen','Rekord knacken 🏆'],merk:'Jeden Tag eine Runde Verben-Blitz!'},
fehler:{rule:'didn’t + Grundform · planned · tried · went · they were · wasn’t',t:'Fehlerdetektiv',was:'Finde die typischen Fehler.',schritte:['lesen','Fehler antippen','prüfen'],merk:'Nach didn’t immer die Grundform',fallen:[['didn’t saw','didn’t see','Grundform!']]},
hoeren:{rule:'Signalwörter hören · -ed hören',t:'Hören',was:'Vergangenheit heraushören.',schritte:[[E('🔊'),'anhören'],[E('🔔'),'Signalwort?'],[E('✍️'),'antworten']],merk:'yesterday / last / ago → Vergangenheit'}
});
window.CT2&&window.CT2.fix();

})();
window.HUBCAP("ct2-past");
(function(){
/* Lektion: G1 simple past – Fragen, Kurzantworten, Fragewörter, Subjekt-/Objektfragen, Verb + Präposition (Class Test 2 · 29.11.2026) */
const {F,merk,attn,tip,hoer,card,spk,reveal}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det,mul}=X;
const {tf,tap}=GX;const B=BX;
const E=e=>`<span class="big-ic">${e}</span>`;
window.LESSON={slug:'ct2-past-fragen',title:'simple past: Fragen & Fragewörter',kicker:'Class Test 2 · Grammar G1 c + d',fr:'Did you go …? · Yes, I did. · Where were you? · Who told Ty …?',icon:'❓',color:'#c2410c',testN:8,
 intro:'Fragen im simple past: <b>Did</b> + Subjekt + <b>Grundform</b>, Kurzantworten (<b>Yes, I did. / No, he didn’t.</b>), Fragen mit <b>was / were</b>, Fragewörter, die Falle <b>Subjektfrage ohne did</b> (Who told Ty …?) und Verben mit Präposition (Who did Ty <b>talk to</b>?).'};
const TQ=(rows,h)=>`<table class="t"><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((c,i)=>`<td>${i===0?`<b>${c}</b>`:c}</td>`).join('')}</tr>`).join('')}</table>`;
window.CHAPTERS=[
/* 1 – Did-Fragen */
{id:'did-fragen',kind:'Regel',icon:'❓',title:'Fragen mit did + Kurzantworten',sub:'Did you arrive at Heathrow? – Yes, I did.',lv:1,
html:card('Im simple past fragst du mit did','❓','<p>Im simple present fragst du mit <b>do / does</b>. Im simple past gibt es nur <b>eine</b> Form: <b>did</b>. Danach kommt die <b>Grundform</b>, weil did schon die Vergangenheit zeigt.</p>'+TQ([['Did','you','arrive','at London Heathrow?','Yes, I <b>did</b>.'],['Did','Ty','take','lots of pictures at his party?','No, he <b>didn’t</b>.']],['did','Subjekt','Grundform','Rest','Antwort']))
 +card('Kurzantworten','✋',TQ([['Did you …?','Yes, I did.','No, I didn’t.'],['Did he / she / it …?','Yes, he did.','No, she didn’t.'],['Did we …?','Yes, we did.','No, we didn’t.'],['Did they …?','Yes, they did.','No, they didn’t.']],['Frage','✓','✗']))
 +attn(`<ul><li><s>Did you went?</s> → ${F('Did you go?')}</li><li><s>You went to London?</s> → ${F('Did you go to London?')}</li><li><s>Yes, I went.</s> → ${F('Yes, I did.')} (Kurzantwort mit did)</li></ul>`),
ex:[
 mc('Welche Frage ist richtig?',['Did you arrive at Heathrow?','Did you arrived at Heathrow?','Do you arrived at Heathrow?','You did arrive at Heathrow?'],'❓ Did + Subjekt + <b>Grundform</b>: Did you <b>arrive</b> …?',{lv:1,fr:true,must:true}),
 mc('Welche Frage ist richtig?',['Did Ty take lots of pictures?','Did Ty took lots of pictures?','Does Ty took lots of pictures?','Took Ty lots of pictures?'],'Did + Ty + <b>take</b>.',{lv:1,fr:true}),
 mc('<i>Did Lily visit the Tower?</i> – ✓',['Yes, she did.','Yes, she visited.','Yes, she does.','Yes, Lily did visit.'],'✋ Kurzantwort: Yes + Pronomen + <b>did</b>.',{lv:1,fr:true}),
 mc('<i>Did your parents come with you?</i> – ✗',['No, they didn’t.','No, they don’t.','No, they didn’t come.','No, we didn’t.'],'your parents = they → <b>No, they didn’t.</b>',{lv:1,fr:true}),
 seg('Welche Kurzantwort passt?',[],[['Did you like the tour? – Yes, …','I did','','',['I did','I liked','you did']],['Did Karam win? – No, …','he didn’t','','',['he didn’t','he doesn’t','he wasn’t']],['Did the girls enjoy it? – Yes, …','they did','','',['they did','she did','they enjoyed']],['Did it rain? – No, …','it didn’t','','',['it didn’t','it wasn’t','it doesn’t']]],'Kurzantwort = Pronomen + did / didn’t.',{lv:2}),
 gap('Ergänze die Frage.','{0} you {1} the London Eye?',[['Did','Do','Were'],['see','saw','seen']],'<b>Did</b> you <b>see</b> …? – Grundform nach did.',{lv:1}),
 gap('Ergänze die Frage.','Did Ruby {0} her homework?',[['do','did','does']],'Did + Grundform <b>do</b>.',{lv:1}),
 ord('Bilde die Frage.',['Did','Lily','meet','her','family','at','City Hall','?'],'Did + Lily + meet + her family + at City Hall?',[],{lv:2}),
 ord('Bilde die Frage.',['Did','you','buy','a','souvenir','?'],'Did + you + buy + a souvenir?',[],{lv:2}),
 wr('Bilde eine Frage: <i>you / enjoy / the boat trip</i>',B('Did you enjoy the boat trip?'),'Did + you + <b>enjoy</b> …?',{lv:2}),
 wr('Bilde eine Frage: <i>Ty / walk / to school</i>',B('Did Ty walk to school?'),'Did + Ty + <b>walk</b> …?',{lv:2}),
 wr('Mach eine Frage daraus: <i>Karam went to the museum.</i>',B('Did Karam go to the museum?','Did he go to the museum?'),'went → <b>Did</b> Karam <b>go</b> …?',{lv:3,must:true}),
 wr('Mach eine Frage daraus: <i>They saw the King.</i>',B('Did they see the King?'),'saw → <b>Did</b> they <b>see</b> …?',{lv:3}),
 wr('Antworte mit einer Kurzantwort (✓): <i>Did Mrs Kwan help you?</i>',B('Yes, she did.'),'Mrs Kwan = she → <b>Yes, she did.</b>',{lv:2}),
 wr('Antworte mit einer Kurzantwort (✗): <i>Did you and Lily take the bus?</i>',B('No, we didn’t.'),'you and Lily → <b>we</b>: No, we didn’t.',{lv:3}),
]},
/* 2 – was / were-Fragen */
{id:'waswere-fragen',kind:'Regel',icon:'⚖️',title:'Fragen mit was / were',sub:'Was Ty nervous? – Yes, he was.',lv:1,
html:card('Bei be: kein did!','⚖️','<p>Wenn im Satz <b>was / were</b> steht, springt es in der Frage einfach nach vorne – <b>ohne did</b>.</p>'+TQ([['Was','Ty','nervous on his first day?','Yes, he was.'],['Were','his friends','happy when he left?','No, they weren’t.']],['was / were','Subjekt','Rest','Antwort'])),
ex:[
 seg('Was oder Were?',['Was','Were'],[['… Ty nervous?','Was'],['… his friends sad?','Were'],['… you at home?','Were'],['… the tour exciting?','Was'],['… Lily and Ruby there?','Were'],['… it cold?','Was']],'einer → Was · mehrere und you → Were.',{lv:1}),
 mc('Welche Frage ist richtig?',['Were you at the cinema?','Did you be at the cinema?','Did you were at the cinema?','Was you at the cinema?'],'be → <b>Were</b> you …? (ohne did)',{lv:1,fr:true,must:true}),
 mc('<i>Was the museum interesting?</i> – ✓',['Yes, it was.','Yes, it did.','Yes, it were.','Yes, he was.'],'the museum = it → <b>Yes, it was.</b>',{lv:1,fr:true}),
 mc('<i>Were Karam and Ryan late?</i> – ✗',['No, they weren’t.','No, they didn’t.','No, they wasn’t.','No, he wasn’t.'],'zwei → <b>No, they weren’t.</b>',{lv:1,fr:true}),
 gap('Ergänze.','{0} Mr Eaton angry? – No, he {1}.',[['Was','Were','Did'],['wasn’t','didn’t','weren’t']],'Mr Eaton = he → Was … – No, he wasn’t.',{lv:2}),
 gap('Ergänze.','{0} the tickets expensive? – Yes, they {1}.',[['Were','Was','Did'],['were','was','did']],'the tickets = they → Were … – Yes, they were.',{lv:2}),
 wr('Mach eine Frage daraus: <i>Ty was in the park.</i>',B('Was Ty in the park?','Was he in the park?'),'<b>Was</b> springt nach vorne.',{lv:2}),
 wr('Mach eine Frage daraus: <i>The girls were tired.</i>',B('Were the girls tired?','Were they tired?'),'<b>Were</b> springt nach vorne.',{lv:2}),
 wr('Antworte (✓): <i>Was the weather nice?</i>',B('Yes, it was.'),'the weather = it → Yes, it was.',{lv:2}),
 seg('did oder was / were?',['Did','Was','Were'],[['… you see Big Ben?','Did'],['… you happy?','Were'],['… Ty take the bus?','Did'],['… Ty scared?','Was'],['… they enjoy the trip?','Did'],['… they at school?','Were']],'Vollverb (see, take, enjoy) → <b>Did</b> · Adjektiv / Ort ohne Vollverb → <b>Was / Were</b>.',{lv:3,must:true}),
]},
/* 3 – Fragewörter */
{id:'fragewoerter',kind:'Regel',icon:'🔎',title:'Fragen mit Fragewörtern',sub:'Why did you come late? · Where were you last night?',lv:2,
html:card('Fragewort + did / was / were','🔎','<p>Das Fragewort steht vorne, danach geht es weiter wie bei der Ja/Nein-Frage:</p>'+TQ([['Why','did','you','come','late this morning?'],['What','did','Ty','change','in his new room?']],['Fragewort','did','Subjekt','Grundform','Rest'])+TQ([['Where','were','you','last night?','I was at the cinema.'],['What','was','the problem','with your teacher?','We were late.']],['Fragewort','was / were','Subjekt','Rest','Antwort']))
 +card('Fragewörter','🗂️',TQ([['What?','Was?'],['Where?','Wo? Wohin?'],['When?','Wann?'],['Why?','Warum?'],['Who?','Wer? Wen?'],['How?','Wie?'],['What time?','Um wie viel Uhr?'],['How many?','Wie viele?']],['Englisch','Deutsch']))
 +tip('Mit <b>not</b>: Es hängt sich direkt an das Hilfsverb: Why <b>didn’t</b> you go home? · Why <b>weren’t</b> you at home?','💡'),
ex:[
 mt('Was gehört zusammen?',[['Where?','Wo? Wohin?'],['When?','Wann?'],['Why?','Warum?'],['How many?','Wie viele?'],['What time?','Um wie viel Uhr?']],'Fragewörter lernen!',{lv:1}),
 gap('Wähle das Fragewort.','{0} did you go? – To the London Eye.',[['Where','When','Who']],'Ort → <b>Where</b>.',{lv:1}),
 gap('Wähle das Fragewort.','{0} did you get up? – At seven o’clock.',[['What time','Where','How many']],'Uhrzeit → <b>What time</b>.',{lv:1}),
 gap('Wähle das Fragewort.','{0} were you late? – Because I missed the bus.',[['Why','Who','How']],'Grund (because) → <b>Why</b>.',{lv:1}),
 mc('Welche Frage ist richtig?',['Where did you go yesterday?','Where you went yesterday?','Where did you went yesterday?','Where went you yesterday?'],'Fragewort + <b>did</b> + Subjekt + <b>Grundform</b>.',{lv:1,fr:true,must:true}),
 mc('Welche Frage ist richtig?',['Why weren’t you at home?','Why didn’t you be at home?','Why you weren’t at home?','Why wasn’t you at home?'],'be → Why <b>weren’t</b> you …?',{lv:2,fr:true}),
 mc('Welche Frage ist richtig?',['What did Ty change in his room?','What changed Ty in his room?','What did Ty changed in his room?','What Ty did change in his room?'],'Ty ist Subjekt, „was“ ist Objekt → What <b>did</b> Ty <b>change</b> …?',{lv:2,fr:true}),
 ord('Bilde die Frage.',['When','did','the','Austins','arrive','in','London','?'],'When + did + the Austins + arrive + in London?',[],{lv:2}),
 ord('Bilde die Frage.',['Why','didn’t','you','go','home','after','the','film','?'],'Why + didn’t + you + go home + after the film?',[],{lv:2}),
 ord('Bilde die Frage.',['Where','were','you','last','night','?'],'Where + were + you + last night?',[],{lv:2}),
 wr('Frage mit <b>Where</b>: <i>Lily went to Hyde Park.</i>',B('Where did Lily go?','Where did she go?'),'Where + did + Lily + <b>go</b>?',{lv:2}),
 wr('Frage mit <b>When</b>: <i>Ty arrived on Monday.</i>',B('When did Ty arrive?','When did he arrive?'),'When + did + Ty + <b>arrive</b>?',{lv:2}),
 wr('Frage mit <b>Why</b>: <i>Karam was sad.</i>',B('Why was Karam sad?','Why was he sad?'),'be → Why <b>was</b> Karam sad?',{lv:3}),
 wr('Frage mit <b>What</b>: <i>Ruby bought a T-shirt.</i>',B('What did Ruby buy?','What did she buy?'),'What + did + Ruby + <b>buy</b>?',{lv:3,must:true}),
 wr('Frage mit <b>How many</b>: <i>They took 50 photos.</i>',B('How many photos did they take?','How many pictures did they take?'),'How many photos + did + they + <b>take</b>?',{lv:3}),
 wr('Übersetze: <b>Warum bist du nicht gekommen?</b>',B('Why didn’t you come?'),'Why + <b>didn’t</b> + you + come?',{lv:3}),
]},
/* 4 – Subjekt- und Objektfragen */
{id:'subjekt',kind:'Falle ★★',icon:'🎯',title:'Die Falle: Subjektfragen ohne did',sub:'Who told Ty …? ↔ Who did Ty tell …?',lv:2,
html:card('Wer? oder Wen?','🎯','<p><b>who</b> und <b>what</b> können <b>Subjekt</b> oder <b>Objekt</b> der Frage sein. Fragst du nach dem <b>Subjekt</b> (Wer? Was?), gibt es <b>kein did</b> – die Frage funktioniert wie im Deutschen.</p>'+TQ([['Who told Ty about the school clubs? – Ryan.','Who did Ty tell about the school clubs? – His friends.'],['<i>Wer</i> hat Ty von den AGs erzählt?','<i>Wem</i> hat Ty von den AGs erzählt?'],['What helped you? – The maths tutorial.','What did your brother do? – He helped me.'],['<i>Was</i> hat dir geholfen?','<i>Was</i> hat dein Bruder gemacht?']],['Subjektfrage – ohne did','Objektfrage – mit did']))
 +merk('⭐ So findest du es heraus','<ol><li>Schau dir die <b>Antwort</b> an: Ist sie das <b>Subjekt</b> (wer etwas tut)?</li><li>Ja → <b>Who / What + Verb im simple past</b> (told, helped) – <b>ohne did</b>.</li><li>Nein, das Subjekt steht schon in der Frage → <b>Who / What + did + Subjekt + Grundform</b>.</li></ol>'),
ex:[
 seg('Subjektfrage oder Objektfrage?',['Subjekt (ohne did)','Objekt (mit did)'],[['Who told Ty about the clubs?','Subjekt (ohne did)'],['Who did Ty tell about the clubs?','Objekt (mit did)'],['What helped you?','Subjekt (ohne did)'],['What did your brother do?','Objekt (mit did)'],['Who phoned you?','Subjekt (ohne did)'],['Who did you phone?','Objekt (mit did)']],'Antwort = Subjekt → ohne did · Subjekt steht in der Frage → mit did.',{lv:2}),
 mc('<i>Ryan told Ty about the school clubs.</i> Frag nach <b>Ryan</b>.',['Who told Ty about the school clubs?','Who did tell Ty about the school clubs?','Who did Ty tell about the school clubs?','Who Ty told about the school clubs?'],'Ryan ist das <b>Subjekt</b> → ohne did: Who <b>told</b> Ty …?',{lv:2,fr:true,must:true}),
 mc('<i>Ty told his friends about the clubs.</i> Frag nach <b>his friends</b>.',['Who did Ty tell about the clubs?','Who told Ty about the clubs?','Who did Ty told about the clubs?','Who Ty did tell about the clubs?'],'his friends ist <b>Objekt</b> (Ty ist Subjekt) → Who <b>did</b> Ty <b>tell</b> …?',{lv:2,fr:true}),
 mc('<i>The maths tutorial helped me.</i> Frag nach <b>the maths tutorial</b>.',['What helped you?','What did help you?','What did you help?','What helps you?'],'Subjekt → <b>What helped</b> you?',{lv:2,fr:true}),
 mc('<i>Lily met Ruby at the station.</i> Frag nach <b>Ruby</b>.',['Who did Lily meet at the station?','Who met Lily at the station?','Who did meet Lily at the station?','Who Lily met at the station?'],'Ruby ist Objekt (Lily ist Subjekt) → Who <b>did</b> Lily <b>meet</b>?',{lv:3}),
 mc('<i>Lily met Ruby at the station.</i> Frag nach <b>Lily</b>.',['Who met Ruby at the station?','Who did Ruby meet at the station?','Who did meet Ruby at the station?','Who Ruby met at the station?'],'Lily ist Subjekt → Who <b>met</b> Ruby? (ohne did)',{lv:3}),
 gap('Ergänze.','What {0}? – The bus was late.',[['happened','did happen','did it happen']],'Subjektfrage → <b>What happened?</b>',{lv:2}),
 gap('Ergänze.','Who {0} the photos? – Ava took them.',[['took','did take','did took']],'Ava = Subjekt → Who <b>took</b> …?',{lv:2}),
 gap('Ergänze.','Who {0} Ava {1} at the party? – Ty and his friends.',[['did','was','—'],['photograph','photographed','photographs']],'Ava ist Subjekt der Frage → Who <b>did</b> Ava <b>photograph</b>?',{lv:3}),
 wr('Frag nach dem unterstrichenen Teil: <i><u>Mr Eaton</u> showed us the Tower.</i>',B('Who showed you the Tower?','Who showed us the Tower?'),'Mr Eaton = Subjekt → Who <b>showed</b> you …? (ohne did)',{lv:3,must:true}),
 wr('Frag nach dem unterstrichenen Teil: <i>Mr Eaton showed us <u>the Tower</u>.</i>',B('What did Mr Eaton show you?','What did Mr Eaton show us?','What did he show you?'),'the Tower = Objekt → What <b>did</b> Mr Eaton <b>show</b> you?',{lv:3}),
 wr('Frag nach dem unterstrichenen Teil: <i><u>A big dog</u> scared Sherlock.</i>',B('What scared Sherlock?'),'Subjekt → What <b>scared</b> Sherlock?',{lv:3}),
]},
/* 5 – Verb + Präposition */
{id:'praep',kind:'Regel ★★',icon:'🔗',title:'Verb + Präposition bleiben zusammen',sub:'Who did Ty talk to? · What did he find out about TTS?',lv:2,
html:card('Die Präposition steht am Ende','🔗',`<p>Viele Verben haben eine feste Präposition: <b>come from, dream about, find out, get on / off, know about, look after, look like, point at, read about, talk to, think of / about, wait for</b>. In der Frage bleiben Verb und Präposition eng zusammen – die Präposition steht dann <b>am Ende</b>:</p>${TQ([['Who did Ty <b>talk to</b>?','<b>Mit</b> wem hat Ty gesprochen?'],['What did he <b>find out</b> about TTS?','Was hat er <b>über</b> die TTS herausgefunden?'],['Where did the others <b>wait for</b> us?','Wo haben die anderen <b>auf</b> uns gewartet?']],['Englisch','Deutsch'])}`)
 +attn(`<ul><li><s>With who did Ty talk?</s> → ${F('Who did Ty talk to?')}</li><li><s>For what did you wait?</s> → ${F('What did you wait for?')}</li></ul>`),
ex:[
 mt('Was gehört zusammen?',[['talk to','sprechen mit'],['wait for','warten auf'],['look after','aufpassen auf'],['dream about','träumen von'],['point at','zeigen auf']],'Verb + feste Präposition.',{lv:1}),
 mt('Was gehört zusammen?',[['come from','kommen aus'],['look like','aussehen wie'],['read about','lesen über'],['think of','denken an'],['find out','herausfinden']],'Verb + feste Präposition.',{lv:2}),
 gap('Ergänze die Präposition.','Who did Ty talk {0}?',[['to','with','about']],'talk <b>to</b> – sie steht am Ende.',{lv:1}),
 gap('Ergänze die Präposition.','What did you wait {0}? – The bus.',[['for','on','to']],'wait <b>for</b>.',{lv:1}),
 gap('Ergänze die Präposition.','Where did Ty come {0}? – From New York.',[['from','of','out']],'come <b>from</b>.',{lv:1}),
 gap('Ergänze die Präposition.','Who did you look {0} last weekend? – My little sister.',[['after','for','at']],'look <b>after</b> = aufpassen auf.',{lv:2}),
 mc('Welche Frage ist richtig?',['Who did you talk to?','To who did you talk?','Who did you talk?','Who talked you to?'],'🔗 Verb + Präposition zusammen, Präposition am Ende: Who did you <b>talk to</b>?',{lv:2,fr:true,must:true}),
 mc('Welche Frage ist richtig?',['What did Lily dream about?','About what did Lily dream?','What did Lily dream?','What dreamed Lily about?'],'dream <b>about</b> → am Ende.',{lv:2,fr:true}),
 ord('Bilde die Frage.',['Where','did','the','others','wait','for','us','?'],'Where did the others wait for us?',[],{lv:2}),
 ord('Bilde die Frage.',['What','did','he','find','out','about','TTS','?'],'What did he find out about TTS?',[],{lv:3}),
 wr('Übersetze: <b>Mit wem hat Lily gesprochen?</b>',B('Who did Lily talk to?','Who did Lily speak to?'),'Who did Lily <b>talk to</b>?',{lv:3}),
 wr('Übersetze: <b>Worauf hast du gewartet?</b>',B('What did you wait for?','What were you waiting for?'),'What did you <b>wait for</b>?',{lv:3}),
]},
/* 6 – Fragen bilden wie in der Arbeit */
{id:'interview',kind:'Training ★★★',icon:'🎤',title:'Training: Fragen bilden wie in der Arbeit',sub:'Frag nach dem unterstrichenen Teil',lv:3,
html:tip('In der Arbeit steht oft eine Antwort da, und du sollst die passende <b>Frage</b> schreiben. So gehst du vor: <b>1.</b> Was ist unterstrichen? → Fragewort. <b>2.</b> Steht was / were im Satz? → Was / Were vorne, ohne did. <b>3.</b> Ist das Unterstrichene das Subjekt? → ohne did. <b>4.</b> Sonst: Fragewort + did + Subjekt + Grundform.','🎤'),
ex:[
 wr('Frag nach dem unterstrichenen Teil: <i>Ty moved to London <u>last summer</u>.</i>',B('When did Ty move to London?','When did he move to London?'),'Zeit → When + did + Ty + <b>move</b>?',{lv:3}),
 wr('Frag nach dem unterstrichenen Teil: <i>The Austins came <u>from New York</u>.</i>',B('Where did the Austins come from?','Where did they come from?'),'Where did they <b>come from</b>? – Präposition am Ende.',{lv:3,must:true}),
 wr('Frag nach dem unterstrichenen Teil: <i>Lily was <u>at the cinema</u>.</i>',B('Where was Lily?','Where was she?'),'be → Where <b>was</b> Lily?',{lv:3}),
 wr('Frag nach dem unterstrichenen Teil: <i>They got up <u>at six o’clock</u>.</i>',B('What time did they get up?','When did they get up?'),'What time + did + they + <b>get up</b>?',{lv:3}),
 wr('Frag nach dem unterstrichenen Teil: <i><u>Karam</u> won the game.</i>',B('Who won the game?'),'Karam = Subjekt → <b>Who won</b> the game? (ohne did)',{lv:3,must:true}),
 wr('Frag nach dem unterstrichenen Teil: <i>Ruby painted <u>the walls</u>.</i>',B('What did Ruby paint?','What did she paint?'),'Objekt → What + did + Ruby + <b>paint</b>?',{lv:3}),
 wr('Frag nach dem unterstrichenen Teil: <i>I was late <u>because I missed the bus</u>.</i>',B('Why were you late?'),'Grund → Why + <b>were</b> you late?',{lv:3}),
 wr('Frag nach dem unterstrichenen Teil: <i>Ty talked <u>to Mr Eaton</u>.</i>',B('Who did Ty talk to?','Who did he talk to?'),'Who did Ty <b>talk to</b>?',{lv:3}),
 wr('Frag nach dem unterstrichenen Teil: <i>We saw <u>three</u> squirrels in Hyde Park.</i>',B('How many squirrels did you see in Hyde Park?','How many squirrels did you see?'),'How many squirrels + did + you + <b>see</b>?',{lv:3}),
 wr('Frag nach dem unterstrichenen Teil: <i><u>The rain</u> stopped the match.</i>',B('What stopped the match?'),'Subjekt → <b>What stopped</b> the match?',{lv:3}),
]},
/* 7 – Spiele */
{id:'spiel',kind:'Spiel',icon:'🎮',title:'Spiele: Chat-Interview & Fragen-Rennen',sub:'Frag Ty über seinen Umzug · did oder was / were?',lv:1,openHtml:true,
html:'<div class="wg" data-wg="chat-ty" style="--c:#c2410c"></div><div class="wg" data-wg="race-frage" style="--c:#c2410c"></div><div class="wg" data-wg="race-did" style="--c:#c2410c"></div>',
ex:[
 seg('Schnell-Check',['Did','Was','Were'],[['… you go?','Did'],['… he sad?','Was'],['… they late?','Were']],'Vollverb → Did · be → Was / Were.'),
 seg('Schnell-Check',['did','—'],[['Who … told you?','—'],['Who … you tell?','did']],'Subjektfrage → ohne did.'),
]},
/* 8 – Fehlerdetektiv */
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv',sub:'Did you went? · Did you be? · Who did tell …?',lv:2,
html:attn(`<ul><li><s>Did you went?</s> → ${F('Did you go?')}</li><li><s>Did you be at home?</s> → ${F('Were you at home?')}</li><li><s>Who did tell you?</s> → ${F('Who told you?')}</li><li><s>Where you were?</s> → ${F('Where were you?')}</li><li><s>Yes, I went.</s> → ${F('Yes, I did.')}</li></ul>`,'Die häufigsten Fehler'),
ex:[
 det('Finde den Fehler.','Did you [saw|see] the London Eye?','Did + Grundform: <b>see</b>.',{lv:2,must:true}),
 det('Finde den Fehler.','[Did you be|Were you] at the party?','be → <b>Were you</b> …? (ohne did)',{lv:2}),
 det('Finde den Fehler.','[Who did tell|Who told] you about the trip? – Lily did.','Lily = Subjekt → <b>Who told</b> …?',{lv:3}),
 det('Finde den Fehler.','Where [you were|were you] yesterday?','Frage: <b>were</b> vor das Subjekt.',{lv:2}),
 det('Finde den Fehler.','Did Ty take the bus? – Yes, he [took|did].','Kurzantwort: <b>Yes, he did.</b>',{lv:2}),
 det('Finde den Fehler.','[With who|Who] did you talk [—|to]?','Who did you talk <b>to</b>? – Präposition am Ende.',{lv:3}),
 det('Finde die zwei Fehler.','What [Lily bought|did Lily buy] and why [she was|was she] so happy?','What <b>did Lily buy</b> · why <b>was she</b> …?',{lv:3}),
 wr('Verbessere: <i>Why you didn’t come?</i>',B('Why didn’t you come?'),'Why + <b>didn’t</b> + you + come?',{lv:2}),
 wr('Verbessere: <i>Did they enjoyed the film?</i>',B('Did they enjoy the film?'),'Did + Grundform <b>enjoy</b>.',{lv:2}),
]},
/* 9 – Hören */
{id:'hoeren',kind:'Hören & Aussprache',icon:'🎧',title:'Hören & Aussprache',sub:'Frage oder Aussage? · Antworten verstehen',lv:2,
html:hoer('Bei Fragen mit <b>Fragewort</b> geht die Stimme am Ende meist <b>runter</b> ↘: Where did you go? ↘ · Bei <b>Ja/Nein-Fragen</b> geht sie <b>hoch</b> ↗: Did you go? ↗'),
ex:[
 mc('Hör zu: Frage oder Aussage?',['Frage','Aussage'],'🔊 «Did you like the film?» – Did vorne → Frage.',{au:'Did you like the film?',say:false,lv:1}),
 mc('Hör zu: Welche Kurzantwort passt?',['No, she didn’t.','No, she wasn’t.','Yes, she was.','No, he didn’t.'],'🔊 «Did Lily take the bus?» → <b>No, she didn’t.</b>',{au:'Did Lily take the bus?',say:false,lv:2}),
 mc('Hör zu: Wo war Karam?',['im Kino','zu Hause','im Park','in der Schule'],'«I was at the cinema with my cousin.»',{au:[['Ty','Where were you last night, Karam?'],['Karam','I was at the cinema with my cousin.']],lv:2}),
 mc('Hör zu: Warum kam Ruby zu spät?',['Sie hat den Wecker nicht gehört.','Der Bus war zu spät.','Sie war krank.','Sie hat den Weg nicht gefunden.'],'«I didn’t hear my alarm clock.»',{au:[['Eaton','Why did you come late this morning, Ruby?'],['Ruby','Because I didn’t hear my alarm clock. Sorry, Mr Eaton!']],lv:2}),
 mc('Hör zu: Wer hat Ty von den AGs erzählt?',['Ryan','Lily','Mr Eaton','Karam'],'«Who told you about the clubs? – Ryan did.»',{au:[['Lily','Who told you about the school clubs, Ty?'],['Ty','Ryan did. He’s in the football club.']],lv:2}),
 gapw('Hör zu und ergänze.','{0} did you {1} after school?',[['What'],['do']],'What did you do …?',{au:'What did you do after school?',lv:2}),
 gapw('Hör zu und ergänze.','Who did you {0} {1}?',[['talk'],['to']],'Who did you talk to?',{au:'Who did you talk to?',lv:2}),
]},
];
window.TEST_EX=[
 wr('Mach eine Frage daraus: <i>Lily visited the Tower.</i>',B('Did Lily visit the Tower?','Did she visit the Tower?'),'Did Lily visit …?',{ref:'did-fragen',tag:'Did-Frage'}),
 wr('Antworte (✗): <i>Did Ty and Karam win?</i>',B('No, they didn’t.'),'No, they didn’t.',{ref:'did-fragen',tag:'Kurzantwort'}),
 gap('Wähle.','{0} you at home last night?',[['Were','Did','Was']],'be → Were you …?',{ref:'waswere-fragen',tag:'Were …?'}),
 wr('Frage mit <b>Where</b>: <i>Ruby went to the market.</i>',B('Where did Ruby go?','Where did she go?'),'Where did Ruby go?',{ref:'fragewoerter',tag:'Fragewort + did'}),
 mc('<i>Ryan helped Ty.</i> Frag nach <b>Ryan</b>.',['Who helped Ty?','Who did help Ty?','Who did Ty help?','Who Ty helped?'],'Subjekt → Who helped Ty?',{ref:'subjekt',tag:'Subjektfrage'}),
 wr('Übersetze: <b>Mit wem hast du gesprochen?</b>',B('Who did you talk to?','Who did you speak to?'),'Who did you talk to?',{ref:'praep',tag:'Verb + Präposition'}),
 det('Finde den Fehler.','Why did you [came|come] so late?','did + come',{ref:'fehler'}),
 wr('Frag nach dem unterstrichenen Teil: <i>The Austins arrived <u>on Monday</u>.</i>',B('When did the Austins arrive?','When did they arrive?'),'When did they arrive?',{ref:'interview'}),
 wr('Frag nach dem unterstrichenen Teil: <i><u>Mrs Kwan</u> organised the tour.</i>',B('Who organised the tour?'),'Who organised the tour? (ohne did)',{ref:'interview'}),
];
window.TEST_EX.forEach(e=>{e.sec='B · Grammar';});
H.setRun({'did-fragen':4,'waswere-fragen':3,fragewoerter:4,subjekt:4,praep:3,interview:4,spiel:1,fehler:3,hoeren:2},{test:[0,4]});
window.WGAMES=Object.assign(window.WGAMES||{},{
'chat-ty':{type:'chat',ic:'💬',t:'Chat-Interview mit Ty',partner:'Ty',sub:'Ty ist neu in London. Du interviewst ihn für die Schülerzeitung. Wähle immer die richtige Frage oder Antwort. Gezählt wird der <b>erste</b> Versuch.',steps:[
 {them:'Hi! I’m Ty. We came to London in the summer.'},
 {task:'Frag Ty, ob er mit dem Flugzeug gekommen ist.',opts:['Did you come by plane?','Did you came by plane?','Do you came by plane?'],why:'Did + Grundform <b>come</b>.'},
 {them:'Yes, we took the plane from New York. It was a long flight!'},
 {task:'Frag Ty, ob er nervös war.',opts:['Were you nervous?','Did you be nervous?','Was you nervous?'],why:'be → <b>Were</b> you …? (ohne did)'},
 {them:'Yes, I was – very nervous! But I wasn’t scared.'},
 {task:'Frag Ty, wann er in London angekommen ist.',opts:['When did you arrive in London?','When you arrived in London?','When did you arrived in London?'],why:'When + did + you + <b>arrive</b>?'},
 {them:'We arrived on the 3rd of August.'},
 {task:'Frag Ty, wer ihm die Schule gezeigt hat.',opts:['Who showed you the school?','Who did show you the school?','Who did you show the school?'],why:'Die Antwort ist das Subjekt → <b>Who showed</b> you …? (ohne did)'},
 {them:'Lily did. She was really nice.'},
 {them:'And you, Arjen? Did you visit London last year?',opts:['No, I didn’t.','No, I wasn’t.','No, I don’t.'],why:'Did you …? → <b>No, I didn’t.</b>'},
 {task:'Frag Ty, mit wem er in der ersten Pause gesprochen hat.',opts:['Who did you talk to at break?','To who did you talk at break?','Who did you talk at break?'],why:'Verb + Präposition zusammen: Who did you <b>talk to</b>?'},
 {them:'I talked to Karam and Ryan. They’re in my class.'},
 {task:'Frag Ty, was ihm an London am besten gefallen hat.',opts:['What did you like best about London?','What liked you best about London?','What did you liked best about London?'],why:'What + did + you + <b>like</b> …?'},
 {them:'The London Eye! The view was amazing. Thanks for the interview!'}]},
'race-frage':{type:'race',ic:'❓',t:'Fragen-Rennen: Did, Was oder Were?',secs:60,sub:'Wie fängt die Frage an?',q:'Wähle den Anfang:',opts:['Did','Was','Were'],items:[
 {p:'… you see the Tower?',a:'Did'},{p:'… Ty nervous?',a:'Was'},{p:'… his friends sad?',a:'Were'},{p:'… Lily take photos?',a:'Did'},{p:'… you at home?',a:'Were',why:'you → Were'},{p:'… it cold?',a:'Was'},{p:'… they enjoy the trip?',a:'Did'},
 {p:'… the tickets expensive?',a:'Were'},{p:'… Karam win?',a:'Did'},{p:'… the film good?',a:'Was'},{p:'… we late?',a:'Were'},{p:'… your mum like it?',a:'Did'},{p:'… Mr Eaton angry?',a:'Was'},{p:'… the girls go home?',a:'Did'},
 {p:'… you tired?',a:'Were'},{p:'… she phone you?',a:'Did'},{p:'… the museum open?',a:'Was'},{p:'… Ryan and Ty there?',a:'Were'}]},
'race-did':{type:'race',ic:'🎯',t:'Mit oder ohne did?',secs:60,sub:'Subjektfrage (ohne did) oder Objektfrage (mit did)? Wähle die richtige Frage.',q:'Welche Frage ist richtig?',items:[
 {p:'Ryan told Ty. → Frag nach <b>Ryan</b>.',a:'Who told Ty?',o:['Who did tell Ty?','Who did Ty tell?']},{p:'Ty told Lily. → Frag nach <b>Lily</b>.',a:'Who did Ty tell?',o:['Who told Ty?','Who Ty told?']},
 {p:'The bus was late. → Frag nach dem Ereignis.',a:'What happened?',o:['What did happen?','What did it happen?']},{p:'Ruby bought a cap. → Frag nach <b>a cap</b>.',a:'What did Ruby buy?',o:['What bought Ruby?','What did Ruby bought?']},
 {p:'Karam phoned me. → Frag nach <b>Karam</b>.',a:'Who phoned you?',o:['Who did phone you?','Who did you phone?']},{p:'I phoned Karam. → Frag nach <b>Karam</b>.',a:'Who did you phone?',o:['Who phoned you?','Who you phoned?']},
 {p:'Ava took the photos. → Frag nach <b>Ava</b>.',a:'Who took the photos?',o:['Who did take the photos?','Who did the photos take?']},{p:'The rain stopped the game. → Frag nach <b>the rain</b>.',a:'What stopped the game?',o:['What did stop the game?','What did the game stop?']},
 {p:'Lily met Ty. → Frag nach <b>Ty</b>.',a:'Who did Lily meet?',o:['Who met Lily?','Who did Lily met?']},{p:'Mr Eaton helped us. → Frag nach <b>Mr Eaton</b>.',a:'Who helped you?',o:['Who did help you?','Who did you help?']}]}
});
H.setIntro({
_lesson:{t:'Fragen im simple past',was:'So fragst du, was <b>früher</b> passiert ist – und antwortest kurz.',warum:'In der Arbeit musst du Fragen bilden, Kurzantworten geben und nach unterstrichenen Teilen fragen.',
 schritte:['Ja/Nein-Frage: Did + Subjekt + Grundform …?','Kurzantwort: Yes, I did. / No, he didn’t.','be: Was / Were + Subjekt …? (ohne did)','Fragewort vorne · Subjektfrage ohne did · Präposition am Ende'],
 bsp:[['Did you arrive at London Heathrow? – Yes, I did.','Bist du in Heathrow angekommen? – Ja.','Ty'],['Where were you last night? – I was at the cinema.','Wo warst du gestern Abend? – Im Kino.','Karam'],['Who did Ty talk to?','Mit wem hat Ty gesprochen?','']],
 merk:'did + Grundform · Was / Were ohne did · Who told …? ohne did',
 fallen:[['Did you went?','Did you go?','Grundform nach did.'],['Who did tell you?','Who told you?','Subjektfrage → ohne did.']]},
'did-fragen':{rule:'Did + Subjekt + Grundform …? – Yes, I did. / No, I didn’t.',t:'Fragen mit did',was:'Ja/Nein-Fragen im simple past.',warum:'Genau wie do / does – nur in der Vergangenheit.',schritte:[[V.b('Did','v'),'Hilfsverb vorne'],[V.b('you','s'),'Subjekt'],[V.b('arrive','v'),'Grundform'],[E('✋'),'Kurzantwort mit did / didn’t']],bsp:[['Did you arrive at Heathrow? – Yes, I did.','Bist du in Heathrow angekommen? – Ja.','Ty'],['Did Ty take lots of pictures? – No, he didn’t.','Hat Ty viele Fotos gemacht? – Nein.','']],merk:'Did + Grundform',fallen:[['Did you saw it?','Did you see it?','Grundform!'],['Yes, I saw.','Yes, I did.','Kurzantwort mit did.']]},
'waswere-fragen':{rule:'Was / Were + Subjekt + Rest? – Yes, he was. / No, they weren’t.',t:'Fragen mit was / were',was:'Fragen mit be im simple past.',warum:'Hier ist did verboten!',schritte:[[V.b('Was / Were','v'),'nach vorne'],[V.b('Ty','s'),'Subjekt'],[E('✋'),'Kurzantwort mit was / were']],bsp:[['Was Ty nervous? – Yes, he was.','War Ty nervös? – Ja.','Ty'],['Were his friends happy? – No, they weren’t.','Waren seine Freunde glücklich? – Nein.','']],merk:'be → kein did',fallen:[['Did you be late?','Were you late?','be ohne did.']]},
fragewoerter:{rule:'Fragewort + did + Subjekt + Grundform … · Fragewort + was / were + Subjekt …',t:'Fragewörter',was:'Fragen mit what, where, when, why, who, how many, what time.',warum:'Die Wortstellung ist dieselbe wie bei der Ja/Nein-Frage – nur das Fragewort kommt davor.',schritte:[[E('🔎'),'Fragewort'],[V.b('did / was / were','v'),'Hilfsverb'],[V.b('you','s'),'Subjekt'],[V.b('go','v'),'Grundform (nur bei did)']],bsp:[['Why did you come late this morning?','Warum bist du heute Morgen zu spät gekommen?','Eaton'],['What did Ty change in his new room? – He painted the walls.','Was hat Ty in seinem Zimmer verändert? – Er hat die Wände gestrichen.','']],merk:'Fragewort + did + Subjekt + Grundform',fallen:[['Where you went?','Where did you go?','did nicht vergessen!'],['Why you weren’t at home?','Why weren’t you at home?','weren’t vor das Subjekt.']]},
subjekt:{rule:'Fragst du nach dem Subjekt (Wer? Was?) → ohne did: Who told Ty …? · sonst mit did: Who did Ty tell …?',t:'Subjekt- oder Objektfrage',was:'who und what können Subjekt oder Objekt sein.',warum:'Diese Falle steht extra im Buch (G1 d).',schritte:[[E('👀'),'Antwort anschauen'],[E('🧑'),'Antwort = Subjekt? → Who + Verb (told)'],[E('🎯'),'Antwort = Objekt? → Who + did + Subjekt + Grundform']],bsp:[['Who told Ty about the school clubs? – Ryan.','Wer hat Ty von den AGs erzählt? – Ryan.',''],['Who did Ty tell about the school clubs? – His friends.','Wem hat Ty von den AGs erzählt? – Seinen Freunden.',''],['What happened?','Was ist passiert?','']],merk:'Subjektfrage = wie ein Aussagesatz, ohne did',fallen:[['Who did tell Ty?','Who told Ty?','Subjekt → ohne did.'],['What did happen?','What happened?','Subjekt → ohne did.']]},
praep:{rule:'Verb + Präposition bleiben zusammen – die Präposition steht am Ende: Who did Ty talk to?',t:'Verb + Präposition',was:'Feste Verbindungen wie talk to, wait for, come from.',warum:'Im Deutschen steht die Präposition vorne („Mit wem …?“) – im Englischen am Ende!',schritte:[[E('🔗'),'Verb mit Präposition lernen'],[E('❓'),'Frage normal bilden'],[E('➡️'),'Präposition ans Ende']],bsp:[['Who did Ty talk to?','Mit wem hat Ty gesprochen?',''],['Where did the others wait for us?','Wo haben die anderen auf uns gewartet?','']],merk:'Who … to? · What … for? · Where … from?',fallen:[['With who did you talk?','Who did you talk to?','Präposition ans Ende.']]},
interview:{rule:'1. Fragewort · 2. be im Satz? → Was / Were · 3. Subjekt gefragt? → ohne did · 4. sonst did + Grundform',t:'Fragen bilden',was:'Zur Antwort die passende Frage finden – wie in der Arbeit.',schritte:[[E('🔎'),'Was ist unterstrichen?'],[E('⚖️'),'was / were im Satz?'],[E('🎯'),'Subjekt oder Objekt?'],[E('✍️'),'Frage schreiben']],merk:'Erst prüfen, dann schreiben',fallen:[['Who did win the game?','Who won the game?','Subjekt → ohne did.']]},
spiel:{rule:'Chat-Interview · Fragen-Rennen · Mit oder ohne did?',t:'Spiele',was:'Drei Spiele zu Fragen.',schritte:['Start','spielen','Rekord knacken 🏆'],merk:'Did · Was · Were – blitzschnell erkennen!'},
fehler:{rule:'Did + Grundform · Were you …? · Who told …? · Where were you? · Yes, I did.',t:'Fehlerdetektiv',was:'Finde die typischen Fehler bei Fragen.',schritte:['lesen','Fehler antippen','prüfen'],merk:'Kurzantwort mit did / was / were'},
hoeren:{rule:'Ja/Nein-Frage ↗ · Fragewort-Frage ↘',t:'Hören',was:'Fragen und Antworten hören.',schritte:[[E('🔊'),'anhören'],[E('❓'),'Frage oder Aussage?'],[E('✍️'),'antworten']],merk:'Erst das Fragewort hören!'}
});
window.CT2&&window.CT2.fix();

})();
window.HUBCAP("ct2-past-fragen");
(function(){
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

})();
window.HUBCAP("ct2-zeiten");
(function(){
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

const WHY=r=>[`${r[0]} → einfach <b>-er / -est</b>${r[0]==='shy'?' (Ausnahme: das y bleibt!)':''}.`,`kurzer Vokal + ein Konsonant → <b>verdoppeln</b>: ${r[1]}.`,`stummes -e fällt weg → nur <b>-r / -st</b>: ${r[1]}.`,`Konsonant + y → <b>i</b>: ${r[1]}.`,`zweisilbig auf -le / -ow / -er → <b>-er / -est</b>: ${r[1]}.`,`lang (zwei oder mehr Silben) → <b>more / most</b>: ${r[1]}.`,`<b>unregelmäßig</b>: ${r[0]} – ${r[1]} – ${r[2]}.`][r[3]];
const by=k=>AD.filter(r=>r[3]===k);
const TAB=`<table class="t"><tr><th>Grundform</th><th>1. Steigerung</th><th>2. Steigerung</th><th>Besonderheiten</th></tr>
<tr><td colspan="4"><i>einsilbige Adjektive</i></td></tr><tr><td>hard</td><td>hard<b>er</b></td><td>the hard<b>est</b></td><td>–</td></tr><tr><td>big</td><td>bi<b>gger</b></td><td>the bi<b>ggest</b></td><td>Endkonsonant nach kurzem Vokal verdoppelt</td></tr><tr><td>nice</td><td>nice<b>r</b></td><td>the nice<b>st</b></td><td>stummes -e am Ende fällt weg</td></tr>
<tr><td colspan="4"><i>zweisilbige Adjektive auf -y</i></td></tr><tr><td>easy</td><td>eas<b>ier</b></td><td>the eas<b>iest</b></td><td rowspan="2">y wird zu i, wenn das Adjektiv auf Konsonant + y endet (außer: shy – shyer – shyest)</td></tr><tr><td>funny</td><td>funn<b>ier</b></td><td>the funn<b>iest</b></td></tr>
<tr><td colspan="4"><i>andere zweisilbige sowie mehrsilbige Adjektive</i></td></tr><tr><td>awful</td><td><b>more</b> awful</td><td>the <b>most</b> awful</td><td>–</td></tr><tr><td>interesting</td><td><b>more</b> interesting</td><td>the <b>most</b> interesting</td><td>–</td></tr></table>`;
const pickN=(arr,n,seed)=>{const a=arr.slice();let s=seed;const out=[];while(out.length<n&&a.length){s=(s*9301+49297)%233280;out.push(a.splice(s%a.length,1)[0]);}return out;};

const wrongC=r=>[r[0],r[2]];
const wrongS=r=>[r[0],r[1]];
window.CHAPTERS=[
/* 1 – -er / -est */
{id:'kurz',kind:'Regel',icon:'📏',title:'Kurze Adjektive: -er / -est',sub:'hard – harder – the hardest',lv:1,
html:card('Adjektive steigern','📏','<p>Mit Steigerungsformen <b>vergleichst</b> du Personen und Dinge. <b>Einsilbige</b> Adjektive (und zweisilbige auf -y, -le, -ow, -er) bekommen <b>-er</b> (1. Steigerung / Komparativ) und <b>-est</b> (2. Steigerung / Superlativ). Vor den Superlativ kommt meistens <b>the</b>.</p>'+TAB)
 +merk('Zweisilbig auf -le, -ow, -er','simple – simpl<b>er</b> – the simpl<b>est</b> (-e fällt weg) · narrow – narrow<b>er</b> – the narrow<b>est</b> · clever – clever<b>er</b> – the clever<b>est</b>'),
ex:[
 ...pickN(by(0),8,7).map((r,i)=>gapw('Bilde die 1. Steigerung (Komparativ).',`${r[0]} → {0}`,[[r[1]]],WHY(r),{lv:1,must:i===0})),
 ...pickN(by(0),6,11).map(r=>gapw('Bilde die 2. Steigerung (Superlativ) mit the.',`${r[0]} → {0}`,[[r[2]]],WHY(r)+' Vor den Superlativ kommt <b>the</b>.',{lv:1})),
 ...by(4).map(r=>gapw('Bilde beide Steigerungen.',`${r[0]} → {0} → {1}`,[[r[1]],[r[2]]],WHY(r),{lv:2})),
 mc('Was ist die 1. Steigerung von <b>shy</b>?',['shyer','shy','the shyest','as shy as'],'⭐ Ausnahme: <b>shy – shyer – the shyest</b>.',{lv:2}),
 gapw('Ergänze den Vergleich.','Karam is {0} (old) than Ryan and Ruby.',[['older']],'old → old<b>er</b> than.',{lv:1}),
 gapw('Ergänze den Vergleich.','The Shard is {0} (tall) building in London.',[['the tallest']],'Superlativ: <b>the tallest</b>.',{lv:2}),
]},
/* 2 – Schreibregeln */
{id:'schreib',kind:'Regel ★★',icon:'✏️',title:'Schreibregeln: bigger, nicer, easier',sub:'verdoppeln · stummes -e · y → i',lv:2,
html:card('Drei Schreibregeln','✏️',`<table class="t"><tr><th>Regel</th><th>Beispiele</th></tr><tr><td>✌️ <b>kurzer Vokal + ein Konsonant</b> → Konsonant verdoppeln</td><td>big – bi<b>gg</b>er – the bi<b>gg</b>est · hot – ho<b>tt</b>er · sad – sa<b>dd</b>er · thin – thi<b>nn</b>er</td></tr><tr><td>🤫 <b>stummes -e</b> → nur -r / -st</td><td>nice – nice<b>r</b> – the nice<b>st</b> · large – large<b>r</b> · late – late<b>r</b></td></tr><tr><td>🔁 <b>Konsonant + y</b> → y wird zu i</td><td>easy – eas<b>ier</b> – the eas<b>iest</b> · funny – funn<b>ier</b> · happy – happ<b>ier</b></td></tr><tr><td>⭐ Ausnahme</td><td><b>shy – shyer – the shyest</b></td></tr></table>`)
 +attn(`<ul><li><s>biger</s> → ${F('bigger')}</li><li><s>niceer</s> → ${F('nicer')}</li><li><s>easyer</s> → ${F('easier')}</li></ul>`),
ex:[
 seg('Wähle die 1. Steigerung für einen Vergleich mit <b>than</b>.',[],pickN(AD.filter(r=>r[3]<4&&r[0]!=='shy'),10,3).map(r=>{const choices=[r[0],r[2],'as '+r[0]+' as'];choices.splice(r[3],0,r[1]);return [r[0],r[1],'','',choices];}),'Mit der 1. Steigerung und than vergleichst du zwei Dinge, zum Beispiel bigger than.',{lv:2,must:true}),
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
 det('Finde den Fehler.','Today is [hot|hotter] than yesterday.','Mit than brauchst du die 1. Steigerung von hot, also hotter.',{lv:2}),
 det('Finde den Fehler.','Ruby is as [taller|tall] as Lily.','as + <b>Grundform</b> + as.',{lv:2}),
 det('Finde den Fehler.','Ty is the [funnier|funniest] boy in our class.','Für den Vergleich mit der ganzen Klasse passt der Superlativ the funniest.',{lv:2}),
 det('Finde die zwei Fehler.','First we went to the zoo, [than|then] we had lunch. The zoo was [nicer then|nicer than] the museum.','dann → then · als → than.',{lv:3}),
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

})();
window.HUBCAP("ct2-adjektive");
(function(){
/* Lektion: Reading & Listening wie in der Class Test 2 (Class Test 2 · 29.11.2026) */
const {F,merk,attn,tip,hoer,card,spk,reveal,track}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det,mul}=X;
const B=BX;const tfn=CT2.tfn;const T=id=>'T:'+id;
const E=e=>`<span class="big-ic">${e}</span>`;
window.LESSON={slug:'ct2-lesen-hoeren',title:'Reading & Listening',kicker:'Class Test 2 · Teil 3',fr:'true · false · not in the text',icon:'📖',color:'#0369a1',testN:8,
 intro:'Teil 3 der Arbeit: ein <b>Lesetext</b> oder ein <b>Hörtext</b>. Du trainierst die Aufgabentypen <b>true / false / not in the text</b>, Fragen beantworten, Infos heraussuchen – mit drei Lesetexten und drei Hörtexten rund um London.'};
const TX=(t,html)=>`<div class="ct2-text"><h4>${t}</h4>${html}</div>`;
const DET=t=>`<details class="ct2-det" open><summary>📖 Text anzeigen / ausblenden</summary>${t}</details>`;
const STRAT=`<ol><li><b>Erst die Aufgaben lesen</b> – dann weißt du, worauf du achten musst.</li><li>Text einmal ganz lesen / hören, ohne Stress.</li><li>Beim zweiten Mal: <b>Schlüsselwörter</b> suchen (Namen, Zahlen, Zeiten, Orte).</li><li><b>true</b> = steht so im Text · <b>false</b> = im Text steht etwas anderes · <b>not in the text</b> = dazu steht gar nichts im Text.</li><li>Bei Fragen: kurz und mit Wörtern aus dem Text antworten.</li></ol>`;
const T1=TX('📧 Ty’s email: My first week in London',`<p>Hi Grandma,</p><p>We arrived in London last Sunday. The flight from New York was long, and I slept for four hours on the plane. Dad picked up the keys for our new house in Greenwich and Mum ordered pizza for dinner.</p><p>On Monday I started at my new school. I was really nervous, but a girl called Lily showed me around. She introduced me to her friends Karam and Ruby. At break Ryan told me about the school clubs. I joined the football club on Wednesday!</p><p>On Saturday we visited the Tower of London. We saw the Crown Jewels, but we didn’t see any ravens because it was very rainy. After that we walked across Tower Bridge. It was cold and wet, but the view was amazing.</p><p>I miss you! Can you visit us at Christmas?</p><p>Love, Ty</p>`);
const T2=TX('📰 School newsletter: Our London tour',`<p>Next Friday class 7C <b>is going to</b> go on a London tour. Mr Eaton is going to join the class, and Mrs Kwan is going to come too. She is going to use her wheelchair all day because the tour is long.</p><p>The class is going to meet at the school gate at 8.30. First they are going to take the train to London Bridge. Then they are going to walk to the Tower of London. At 12 o’clock they are going to have a picnic in a park near the river.</p><p>In the afternoon the students are going to take a boat to Westminster. They are going to see Big Ben and the Houses of Parliament. They aren’t going to visit Buckingham Palace because there isn’t enough time.</p><p>Don’t forget: bring a packed lunch, a raincoat and £5 for the boat ticket!</p>`);
const T3=TX('💻 Lily’s blog: The best views in London',`<p>Which is the best place for a view of London? Last month I tested three places with my friends.</p><p><b>The London Eye</b> is very popular. It is 135 metres high and the ride takes about 30 minutes. It was the most expensive ticket, but Ruby loved it.</p><p><b>The Shard</b> is the tallest building in London. The view is higher than the view from the London Eye, and you can see for 60 kilometres on a clear day. Karam thought it was the most exciting place.</p><p><b>Primrose Hill</b> is a park in north London. It is free, and it is quieter than the other two places. It isn’t as high as the Shard, of course, but the sunset was beautiful. For me it was the best view because we had a picnic there.</p>`);
window.TRACKS={
 plan:{title:'Lily und Ruby planen den Samstag',kind:'Hörtext 1 · Pläne',intro:'Lies zuerst die Aufgaben. Dann hör zu: Was wollen Lily und Ruby am Samstag machen?',lines:[
  ['Lily','Hi Ruby! What are you going to do on Saturday?','Hi Ruby! Was machst du am Samstag?'],
  ['Ruby','I’m not sure. My brother is going to play in a football match in the morning, so I’m going to watch him.','Ich weiß nicht genau. Mein Bruder spielt morgens ein Fußballspiel, also schaue ich ihm zu.'],
  ['Lily','And in the afternoon?','Und am Nachmittag?'],
  ['Ruby','Nothing. Why?','Nichts. Warum?'],
  ['Lily','I’m going to go to Camden Market with my cousin. Do you want to come?','Ich gehe mit meiner Cousine zum Camden Market. Willst du mitkommen?'],
  ['Ruby','Yes, great! What time are you going to meet?','Ja, super! Um wie viel Uhr trefft ihr euch?'],
  ['Lily','At two o’clock at Camden Town station. We’re going to take the bus there.','Um zwei Uhr an der Station Camden Town. Wir fahren mit dem Bus hin.'],
  ['Ruby','OK. I’m going to bring some money. I want to buy a new cap.','Okay. Ich bringe etwas Geld mit. Ich will eine neue Kappe kaufen.'],
  ['Lily','Cool. But look at the sky. It’s going to rain on Saturday, so bring an umbrella!','Cool. Aber schau dir den Himmel an. Am Samstag wird es regnen, also bring einen Regenschirm mit!']]},
 guide:{title:'Am Tower of London',kind:'Hörtext 2 · Führung',intro:'Ein Guide erzählt der Klasse etwas über den Tower. Achte auf Zahlen und Namen.',lines:[
  ['Guide','Good morning, everyone, and welcome to the Tower of London!','Guten Morgen und willkommen im Tower of London!'],
  ['Guide','William the Conqueror started to build the Tower almost a thousand years ago.','Wilhelm der Eroberer begann vor fast tausend Jahren, den Tower zu bauen.'],
  ['Guide','For many years it was a prison. Some famous people lived and died here.','Viele Jahre war er ein Gefängnis. Einige berühmte Menschen lebten und starben hier.'],
  ['Guide','Today you can see the Crown Jewels. The King wears the crown at very important events.','Heute kann man die Kronjuwelen sehen. Der König trägt die Krone bei sehr wichtigen Anlässen.'],
  ['Guide','And of course there are the ravens. There are at least six ravens at the Tower.','Und natürlich gibt es die Raben. Es gibt mindestens sechs Raben im Tower.'],
  ['Guide','An old story says: if the ravens leave, the Tower is going to fall!','Eine alte Geschichte sagt: Wenn die Raben gehen, wird der Tower einstürzen!'],
  ['Ty','Did the ravens ever leave?','Sind die Raben jemals weggeflogen?'],
  ['Guide','No, they didn’t. The Ravenmaster looks after them every day.','Nein. Der Ravenmaster kümmert sich jeden Tag um sie.']]},
 weg:{title:'Karam hat sich verlaufen',kind:'Hörtext 3 · Telefonat',intro:'Karam ruft Ty an. Wo ist er – und wie kommt er zum Treffpunkt?',lines:[
  ['Karam','Ty, it’s Karam. I think I’m lost!','Ty, hier ist Karam. Ich glaube, ich habe mich verlaufen!'],
  ['Ty','Where are you? What can you see?','Wo bist du? Was siehst du?'],
  ['Karam','I’m standing in front of a big red bus stop. I can see a church and a bookshop.','Ich stehe vor einer großen roten Bushaltestelle. Ich sehe eine Kirche und eine Buchhandlung.'],
  ['Ty','OK, I know that place. Go past the bookshop and turn left.','Okay, den Ort kenne ich. Geh an der Buchhandlung vorbei und bieg links ab.'],
  ['Karam','Left at the bookshop. And then?','Links bei der Buchhandlung. Und dann?'],
  ['Ty','Go straight on for about two minutes. The museum is on your right, opposite the park.','Geh etwa zwei Minuten geradeaus. Das Museum ist rechts, gegenüber vom Park.'],
  ['Karam','Great. Are you waiting for me at the entrance?','Super. Wartest du am Eingang auf mich?'],
  ['Ty','Yes, I’m standing next to the ticket office with Lily. Hurry up – the tour is going to start in ten minutes!','Ja, ich stehe mit Lily neben der Kasse. Beeil dich – die Führung beginnt in zehn Minuten!']]}
};
window.CHAPTERS=[
/* 0 – Strategien */
{id:'strategie',kind:'Strategie',icon:'🧭',title:'So löst du Lese- und Höraufgaben',sub:'true · false · not in the text',lv:1,
html:card('Schritt für Schritt','🧭',STRAT)+card('Der Unterschied: false oder not in the text?','🤔','<p><i>Text: „Ty slept for four hours on the plane.“</i></p><ul><li>„Ty slept on the plane.“ → <b>true</b></li><li>„Ty didn’t sleep on the plane.“ → <b>false</b> (der Text sagt das Gegenteil)</li><li>„Ty watched a film on the plane.“ → <b>not in the text</b> (dazu steht nichts)</li></ul>'),
ex:[
 tfn('Text: <i>„Lily has a dog called Sherlock. He is black and white.“</i> – Was stimmt?',[['Lily has a dog.',true],['Sherlock is brown.',false],['Sherlock likes cats.','n'],['The dog’s name is Sherlock.',true],['Sherlock is two years old.','n']],'Steht es so da → true · Gegenteil → false · nichts dazu → not in the text.',{lv:1,must:true}),
 tfn('Text: <i>„On Saturday it rained, so we didn’t go to the zoo. We watched a film at home.“</i>',[['It rained on Saturday.',true],['They went to the zoo.',false],['The film was very funny.','n'],['They stayed at home.',true]],'„didn’t go to the zoo“ → false · über den Film steht nur, dass sie ihn sahen.',{lv:2}),
 mc('Was machst du <b>zuerst</b>?',['Die Aufgaben lesen.','Den Text auswendig lernen.','Sofort ankreuzen.','Die Wörter nachschlagen.'],'Erst die Aufgaben → dann weißt du, worauf du achten musst.',{lv:1}),
]},
/* 1 – Lesetext 1 */
{id:'lesen1',kind:'Lesetext 1',icon:'📧',title:'Lesen: Ty’s first week in London',sub:'E-Mail im simple past',lv:2,
html:T1,
ex:[
 tfn('true, false or not in the text?',[['Ty and his family arrived in London on Sunday.',true],['Ty didn’t sleep on the plane.',false],['The new house is in Greenwich.',true],['Mum cooked dinner on the first evening.',false],['Ty’s new school is near the river.','n'],['Lily showed Ty around the school.',true],['Karam told Ty about the school clubs.',false],['Ty joined the football club.',true],['They saw some ravens at the Tower.',false],['Tower Bridge was very crowded.','n']],'Lies die Stellen genau: „slept for four hours“ · „Mum ordered pizza“ · „Ryan told me“ · „we didn’t see any ravens“.',{lv:2,must:true}),
 mc('How did Ty feel on his first day at school?',['nervous','bored','angry','happy'],'«I was really nervous».',{lv:1}),
 mc('Why didn’t they see any ravens?',['Because it was very rainy.','Because the Tower was closed.','Because they were late.','Because the ravens were asleep.'],'«we didn’t see any ravens because it was very rainy».',{lv:2}),
 mul('Wen hat Ty in der ersten Woche kennengelernt? Tippe alle an.',[['Lily',1],['Karam',1],['Ruby',1],['Ryan',1],['Ava',0],['Josh',0]],'Lily, Karam, Ruby und Ryan werden genannt.',{lv:2}),
 gapw('Answer the questions. Use words from the text.','When did Ty join the football club? – On {0}.<br>What did they see at the Tower? – The {1}.<br>Where did they walk after that? – Across {2}.',[['Wednesday'],['Crown Jewels'],['Tower Bridge']],'Wednesday · Crown Jewels · Tower Bridge.',{lv:2}),
 wr('Answer the question: <i>Who picked up the keys?</i>',B('Dad picked up the keys.','Dad.','Ty’s dad.','His dad.','Ty’s dad picked up the keys.','His dad picked up the keys.'),'«Dad picked up the keys».',{lv:2}),
 wr('Answer the question: <i>What does Ty ask his grandma?</i>',B('He asks her to visit them at Christmas.','Can you visit us at Christmas?','If she can visit them at Christmas.','He asks if she can visit them at Christmas.','She can visit them at Christmas.','To visit them at Christmas.'),'«Can you visit us at Christmas?»',{lv:3}),
 seg('Finde die Verbformen im Text: Welche Grundform gehört dazu?',[],[['slept','sleep','','',['sleep','slip','slap']],['saw','see','','',['see','saw','say']],['told','tell','','',['tell','talk','toll']],['showed','show','','',['show','shower','shoe']]],'slept ← sleep · saw ← see · told ← tell · showed ← show.',{lv:2}),
]},
/* 2 – Lesetext 2 */
{id:'lesen2',kind:'Lesetext 2',icon:'📰',title:'Lesen: Our London tour',sub:'Newsletter mit going to',lv:2,
html:T2,
ex:[
 tfn('true, false or not in the text?',[['The tour is next Friday.',true],['Mrs Kwan isn’t going to come.',false],['The class is going to meet at the station.',false],['They are going to take the train to London Bridge.',true],['They are going to eat in a restaurant.',false],['Mr Eaton is going to buy ice cream for everyone.','n'],['They are going to visit Buckingham Palace.',false],['The boat ticket costs £5.',true]],'Achte auf „aren’t going to“ und Orte / Zeiten.',{lv:2,must:true}),
 mc('Why is Mrs Kwan going to use her wheelchair all day?',['Because the tour is long.','Because she is ill.','Because it is going to rain.','Because she likes it.'],'«because the tour is long».',{lv:2}),
 ord('Bring den Ablauf in die richtige Reihenfolge.',['meet at the school gate','take the train to London Bridge','walk to the Tower','have a picnic','take a boat to Westminster'],'gate → train → Tower → picnic → boat.',[],{lv:2}),
 mul('Was sollen die Schüler mitbringen? Tippe alle an.',[['a packed lunch',1],['a raincoat',1],['£5',1],['a camera',0],['an umbrella',0],['a map',0]],'«bring a packed lunch, a raincoat and £5».',{lv:2}),
 gapw('Answer with words from the text.','What time is the class going to meet? – At {0}.<br>Where are they going to have a picnic? – In a {1} near the river.',[['8.30','half past eight','8:30'],['park']],'8.30 · park.',{lv:2}),
 wr('Answer the question: <i>Why aren’t they going to visit Buckingham Palace?</i>',B('Because there isn’t enough time.','Because there is not enough time.','There isn’t enough time.','There is not enough time.','Because they don’t have enough time.'),'«because there isn’t enough time».',{lv:3}),
 wr('Ask a question about the tour: <i>what / they / going to / see / in Westminster</i>',B('What are they going to see in Westminster?'),'What + <b>are</b> + they + going to + see …?',{lv:3}),
]},
/* 3 – Lesetext 3 */
{id:'lesen3',kind:'Lesetext 3',icon:'💻',title:'Lesen: The best views in London',sub:'Blog mit Steigerungsformen',lv:3,
html:T3,
ex:[
 tfn('true, false or not in the text?',[['Lily tested three places.',true],['The London Eye is 135 metres high.',true],['The London Eye ticket was the cheapest.',false],['The Shard is the tallest building in London.',true],['Ruby thought the Shard was the most exciting place.',false],['Primrose Hill is free.',true],['Primrose Hill is higher than the Shard.',false],['Lily’s dog came with them.','n']],'Karam (nicht Ruby) fand den Shard am spannendsten.',{lv:2,must:true}),
 mc('Which place was the best for Lily?',['Primrose Hill','The London Eye','The Shard','Big Ben'],'«For me it was the best view».',{lv:2}),
 mc('Which place was the quietest?',['Primrose Hill','The London Eye','The Shard','alle gleich'],'«it is quieter than the other two places».',{lv:3}),
 gapw('Ergänze mit Infos aus dem Text.','The ride on the London Eye takes about {0} minutes. From the Shard you can see for {1} kilometres.',[['30','thirty'],['60','sixty']],'30 · 60.',{lv:2}),
 seg('Wer hat was am liebsten gemocht?',['Ruby','Karam','Lily'],[['the London Eye','Ruby'],['the Shard','Karam'],['Primrose Hill','Lily']],'Ruby loved it · Karam: most exciting · Lily: best view.',{lv:2}),
 gapw('Finde im Text: Steigerungsformen.','The Shard is {0} building in London. The view is {1} than the view from the London Eye. Primrose Hill isn’t {2} high as the Shard.',[['the tallest'],['higher'],['as']],'the tallest · higher · as.',{lv:3}),
 wr('Write a sentence: <i>Compare Primrose Hill and the London Eye (quiet).</i>',B('Primrose Hill is quieter than the London Eye.'),'quiet → <b>quieter than</b>.',{lv:3}),
]},
/* 4 – Hörtext 1 */
{id:'hoeren1',kind:'Hörtext 1',icon:'🎧',title:'Hören: Plans for Saturday',sub:'Lily und Ruby · going to',lv:2,
html:card('Vor dem Hören','📝','<p>Lies zuerst die Aufgaben. Achte auf <b>Zeiten</b>, <b>Orte</b> und <b>was die beiden machen wollen</b>.</p>')+track('plan'),
ex:[
 tfn('true, false or not in the text?',[['Ruby’s brother is going to play football on Saturday.',true],['Ruby is going to play in the match.',false],['Lily is going to Camden Market with her cousin.',true],['They are going to meet at two o’clock.',true],['They are going to take the Tube.',false],['Lily is going to buy a T-shirt.','n']],'«We’re going to take the bus» · Was Lily kaufen will, sagt sie nicht.',{au:T('plan'),lv:2,must:true}),
 mc('Where are they going to meet?',['at Camden Town station','at the market','at Lily’s house','at the bus stop'],'«At two o’clock at Camden Town station».',{au:T('plan'),lv:2}),
 mc('What does Ruby want to buy?',['a new cap','a new bag','an umbrella','a T-shirt'],'«I want to buy a new cap».',{au:T('plan'),lv:2}),
 mc('What is the weather going to be like on Saturday?',['rainy','sunny','windy','snowy'],'«It’s going to rain on Saturday».',{au:T('plan'),lv:2}),
 gapw('Hör zu und ergänze.','I’m going to {0} to Camden Market with my {1}.',[['go'],['cousin']],'go · cousin.',{au:T('plan'),lv:2}),
]},
/* 5 – Hörtext 2 */
{id:'hoeren2',kind:'Hörtext 2',icon:'🏰',title:'Hören: At the Tower of London',sub:'Guide · Zahlen und Fakten',lv:2,
html:card('Vor dem Hören','📝','<p>Ein Guide erzählt etwas über den <b>Tower of London</b>. Achte auf <b>Zahlen</b>, <b>Namen</b> und <b>Tiere</b>.</p>')+track('guide'),
ex:[
 tfn('true, false or not in the text?',[['William the Conqueror started to build the Tower.',true],['The Tower is 500 years old.',false],['It was a prison for many years.',true],['You can see the Crown Jewels.',true],['There are only two ravens.',false],['The Ravenmaster has a dog.','n']],'„almost a thousand years ago“ · „at least six ravens“.',{au:T('guide'),lv:2,must:true}),
 mc('What happens if the ravens leave, says the old story?',['The Tower is going to fall.','The King is going to leave.','It is going to rain.','The Crown Jewels are going to disappear.'],'«if the ravens leave, the Tower is going to fall!»',{au:T('guide'),lv:2}),
 mc('Who looks after the ravens?',['the Ravenmaster','the King','the guide','William the Conqueror'],'«The Ravenmaster looks after them every day».',{au:T('guide'),lv:2}),
 gapw('Hör zu und ergänze.','There are at least {0} ravens at the Tower.',[['six','6']],'six.',{au:T('guide'),lv:2}),
 wr('Was hat Ty gefragt? Schreib die Frage auf.',B('Did the ravens ever leave?'),'«Did the ravens ever leave?»',{au:T('guide'),lv:3}),
]},
/* 6 – Hörtext 3 */
{id:'hoeren3',kind:'Hörtext 3',icon:'📱',title:'Hören: Karam is lost',sub:'Telefonat · Wegbeschreibung',lv:3,
html:card('Vor dem Hören','📝','<p>Karam hat sich verlaufen und ruft Ty an. Achte auf <b>left / right / straight on</b> und auf Orte.</p>')+track('weg'),
ex:[
 mul('Was kann Karam sehen? Tippe alle an.',[['a bus stop',1],['a church',1],['a bookshop',1],['a park',0],['a museum',0],['a cinema',0]],'«a big red bus stop … a church and a bookshop».',{au:T('weg'),lv:2}),
 ord('Bring die Wegbeschreibung in die richtige Reihenfolge.',['go past the bookshop','turn left','go straight on','the museum is on the right'],'past the bookshop → left → straight on → on the right.',[],{au:T('weg'),lv:3}),
 mc('Where is the museum?',['on the right, opposite the park','on the left, next to the church','opposite the bookshop','behind the bus stop'],'«on your right, opposite the park».',{au:T('weg'),lv:2}),
 tfn('true, false or not in the text?',[['Ty is waiting with Lily.',true],['Ty is standing next to the ticket office.',true],['The tour is going to start in twenty minutes.',false],['Karam is going to take a taxi.','n']],'«in ten minutes».',{au:T('weg'),lv:2}),
]},
/* 7 – Gemischt wie in der Arbeit */
{id:'mix',kind:'Training ★★★',icon:'📋',title:'Training: kurze Texte wie in der Arbeit',sub:'lesen · verstehen · beantworten',lv:3,
html:tip('Kurze Texte, gemischte Aufgaben. Lies jeden Text genau – die Antworten stehen im Text.','📋'),
ex:[
 tfn('Text: <i>„Ruby is twelve. She lives in Camden with her mum and her brother Josh. Josh is older than Ruby. Every Saturday Ruby plays the guitar in a band.“</i>',[['Ruby lives with her dad.',false],['Josh is older than Ruby.',true],['Ruby plays the guitar every Saturday.',true],['The band is very famous.','n']],'„with her mum and her brother“ → kein dad.',{lv:2}),
 tfn('Text: <i>„Yesterday Karam’s family went to the Science Museum. They didn’t go by car. They took the Tube. Karam liked the space exhibition best.“</i>',[['They went to the museum by car.',false],['They took the Tube.',true],['Karam liked the space exhibition best.',true],['The museum was free.','n']],'„They didn’t go by car.“',{lv:2}),
 tfn('Text: <i>„Next summer Lily is going to visit her aunt in Scotland. She isn’t going to fly. She’s going to take the train. It’s cheaper than the plane.“</i>',[['Lily is going to visit her aunt.',true],['Lily is going to fly to Scotland.',false],['The train is cheaper than the plane.',true],['Her aunt has a big garden.','n']],'„She isn’t going to fly.“',{lv:2}),
 wr('Text: <i>„Ty’s favourite place in London is Greenwich Park. It’s bigger than his old park in New York.“</i> – Question: <i>What is Ty’s favourite place in London?</i>',B('Greenwich Park.','It’s Greenwich Park.','His favourite place is Greenwich Park.','Ty’s favourite place in London is Greenwich Park.','His favourite place in London is Greenwich Park.'),'Greenwich Park.',{lv:2}),
]},
];
/* Lesetext bei jeder Aufgabe mitanzeigen (aufklappbar) */
const TXT={lesen1:T1,lesen2:T2,lesen3:T3};
window.CHAPTERS.forEach(c=>{if(TXT[c.id])c.ex.forEach(e=>{e.q=DET(TXT[c.id])+'<div class="ct2-qq">'+e.q+'</div>';});});
window.TEST_EX=[
 tfn('Lies den Text und entscheide.',[['Ty arrived in London on Sunday.',true],['Mum ordered pizza.',true],['Karam showed Ty around.',false],['Ty’s grandma lives in Boston.','n']],'Lily showed him around · über Grandmas Wohnort steht nichts.',{ref:'lesen1',tag:'Reading',pre:T1}),
 mc('Why aren’t they going to visit Buckingham Palace?',['There isn’t enough time.','It’s closed.','It’s too expensive.','It’s raining.'],'«there isn’t enough time».',{ref:'lesen2',tag:'Reading',pre:T2}),
 tfn('Lies den Text und entscheide.',[['The Shard is the tallest building in London.',true],['Primrose Hill was the most expensive.',false],['Karam thought the Shard was the most exciting place.',true]],'Primrose Hill is free.',{ref:'lesen3',tag:'Reading',pre:T3}),
 mc('Hör zu: What time are Lily and Ruby going to meet?',['at two o’clock','at ten o’clock','at three o’clock','at twelve o’clock'],'«At two o’clock».',{ref:'hoeren1',tag:'Listening',au:T('plan')}),
 mc('Hör zu: How many ravens are there at least?',['six','two','ten','four'],'«at least six ravens».',{ref:'hoeren2',tag:'Listening',au:T('guide')}),
 mc('Hör zu: When is the tour going to start?',['in ten minutes','in two minutes','in twenty minutes','at two o’clock'],'«in ten minutes».',{ref:'hoeren3',tag:'Listening',au:T('weg')}),
 tfn('Text: <i>„Josh is going to play football on Sunday. He isn’t going to play on Saturday because he’s ill.“</i>',[['Josh is going to play on Saturday.',false],['Josh is ill.',true],['Josh is the best player.','n']],'isn’t going to play on Saturday.',{ref:'mix',tag:'Reading'}),
 wr('Lies den Text und antworte: <i>Who looks after the ravens?</i> – Text: „The Ravenmaster looks after them every day.“',B('The Ravenmaster.','The Ravenmaster looks after them.','The Ravenmaster looks after the ravens.','The Ravenmaster does.'),'The Ravenmaster.',{ref:'hoeren2',tag:'Reading'}),
];
window.TEST_EX.forEach(e=>{e.sec='C · Reading & Listening';if(e.pre){e.q=DET(e.pre)+'<div class="ct2-qq">'+e.q+'</div>';delete e.pre;}});
H.setRun({strategie:2,lesen1:5,lesen2:4,lesen3:4,hoeren1:3,hoeren2:3,hoeren3:3,mix:2},{test:[0,3]});
H.setIntro({
_lesson:{t:'Reading & Listening',was:'Texte lesen und hören – und Aufgaben dazu lösen wie in der Arbeit.',warum:'Teil 3 der Class Test 2 ist ein Lese- oder Hörtext.',
 schritte:['Aufgaben zuerst lesen','Text lesen / hören','Schlüsselwörter suchen','true · false · not in the text'],
 bsp:[['Ty slept for four hours on the plane.','Ty hat im Flugzeug vier Stunden geschlafen.','Ty']],merk:'false ≠ not in the text',
 fallen:[['Ty watched a film on the plane. → false','Ty watched a film on the plane. → not in the text','Dazu steht nichts im Text → not in the text. false heißt: der Text sagt etwas anderes.']]},
strategie:{rule:'true = steht so da · false = Text sagt das Gegenteil · not in the text = steht nichts dazu',t:'Strategie',was:'So gehst du an Lese- und Höraufgaben heran.',schritte:[[E('📝'),'Aufgaben lesen'],[E('📖'),'Text lesen'],[E('🔎'),'Schlüsselwörter'],[E('✅'),'entscheiden']],merk:'Erst die Aufgaben!'},
lesen1:{rule:'E-Mail im simple past – achte auf didn’t und Namen',t:'Lesetext 1',was:'Ty schreibt seiner Oma über die erste Woche.',schritte:['lesen','Aufgaben lösen'],merk:'Namen genau lesen'},
lesen2:{rule:'Newsletter mit going to – achte auf aren’t going to',t:'Lesetext 2',was:'Der Plan für die London-Tour.',schritte:['lesen','Aufgaben lösen'],merk:'Zeiten und Orte markieren'},
lesen3:{rule:'Blog mit Steigerungsformen – wer findet was am besten?',t:'Lesetext 3',was:'Lily vergleicht drei Aussichtspunkte.',schritte:['lesen','Aufgaben lösen'],merk:'Wer sagt was?'},
hoeren1:{rule:'Pläne hören: going to',t:'Hörtext 1',was:'Lily und Ruby planen den Samstag.',schritte:[[E('📝'),'Aufgaben lesen'],[E('🔊'),'zweimal hören'],[E('✅'),'lösen']],merk:'Zeit und Ort notieren'},
hoeren2:{rule:'Fakten hören: Zahlen, Namen',t:'Hörtext 2',was:'Ein Guide im Tower of London.',schritte:[[E('📝'),'Aufgaben lesen'],[E('🔊'),'zweimal hören'],[E('✅'),'lösen']],merk:'Zahlen mitschreiben'},
hoeren3:{rule:'Wegbeschreibung: left · right · straight on · opposite',t:'Hörtext 3',was:'Karam hat sich verlaufen.',schritte:[[E('📝'),'Aufgaben lesen'],[E('🔊'),'zweimal hören'],[E('✅'),'lösen']],merk:'Richtungen notieren'},
mix:{rule:'kurze Texte, gemischte Aufgaben',t:'Training',was:'Kurze Texte wie in der Arbeit.',schritte:['lesen','lösen'],merk:'Die Antwort steht im Text'}
});
window.CT2&&window.CT2.fix();

})();
window.HUBCAP("ct2-lesen-hoeren");
(function(){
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

})();
window.HUBCAP("ct2-schreiben");
/* <<< Class Test 2 */
/* >>> Klassenarbeit-Vorbereitung (Dez 2026) */
(function(){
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

})();
window.HUBCAP("ws-present");
(function(){
/* Lektion: present progressive – -ing, am/is/are, Fragen, Verneinung, Szene beschreiben (Klassenarbeit-Vorbereitung, Dez 2026) */
const {F,merk,attn,tip,hoer,card,spk,reveal}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det,mul}=X;
const {tf,tap}=GX;const B=BX;const {s3,ing,ed,TQ,tapw,pickN,pron,is3,cap}=WS;
const E=e=>`<span class="big-ic">${e}</span>`;
window.LESSON={slug:'ws-progressive',title:'present progressive: Was passiert gerade?',kicker:'Klassenarbeit-Vorbereitung · Gegenwart',fr:'is smiling · are running · sitting · Is she …? · isn’t sleeping',icon:'🎬',color:'#0369a1',testN:8,
 intro:'Das <b>present progressive</b> sagt, was <b>gerade jetzt</b> passiert (<i>The cat is sleeping on a bench.</i>). Du übst <b>am / is / are + Verb-ing</b>, die <b>Schreibung</b> (smile → smiling, sit → sitting), <b>Fragen</b>, <b>Verneinung</b>, eine <b>Szene in Worten beschreiben</b> und den Unterschied zum <b>simple present</b>.'};
const PL=s=>/^(you|we|they|the (girls|boys|children|birds)|my parents|two .*)$/i.test(s);
const bePr=s=>s==='I'?'am':PL(s)?'are':'is';
/* [Subjekt, Grundform, Rest] */
const P=[['the girl','smile','at the camera'],['the cat','sleep','on a bench'],['a bird','walk','on the grass'],['another bird','fly','over the trees'],['a butterfly','fly','near the flowers'],['a man','walk','his dog'],['the man','drive','a car very fast'],['the children','play','football in the park'],['Ruby','sit','under a tree'],['Ty','run','to the bus stop'],['my parents','make','dinner'],['we','swim','in the lake'],['you','take','photos'],['Lily','lie','on the grass'],['the boys','get','on the bus'],['the dog','stop','at the gate'],['Karam','plan','a party'],['they','eat','ice cream'],['Ava','write','an email'],['Josh','ride','his bike to school']];
const PQ=P.filter(r=>r[0]!=='you'&&r[0]!=='we');
const stm=r=>`${cap(r[0])} ${bePr(r[0])} ${ing(r[1])} ${r[2]}.`;
const neg=r=>`${cap(r[0])} ${bePr(r[0])==='are'?'aren’t':'isn’t'} ${ing(r[1])} ${r[2]}.`;
const negL=r=>`${cap(r[0])} ${bePr(r[0])} not ${ing(r[1])} ${r[2]}.`;
const que=r=>`${cap(bePr(r[0]))} ${r[0]} ${ing(r[1])} ${r[2]}?`;
const yes=r=>`Yes, ${pron(r[0])} ${bePr(r[0])==='are'?'are':'is'}.`;
const no=r=>`No, ${pron(r[0])} ${bePr(r[0])==='are'?'aren’t':'isn’t'}.`;
const IV=['smile','sit','run','swim','lie','make','take','write','drive','ride','get','stop','plan','shop','play','fly','dance','come','eat','put','cry','have','see','tie'];
const IR={smile:'e',make:'e',take:'e',write:'e',drive:'e',ride:'e',dance:'e',come:'e',have:'e',sit:'dbl',run:'dbl',swim:'dbl',get:'dbl',stop:'dbl',plan:'dbl',shop:'dbl',put:'dbl',lie:'ie',tie:'ie'};
const RN={n:'normal: + ing',e:'stummes -e fällt weg',dbl:'Konsonant verdoppeln',ie:'ie → ying'};
const rule=v=>IR[v]||'n';
const IW=v=>`${v} → <b>${ing(v)}</b> (${RN[rule(v)]}).`;
const SIGP='now, at the moment, right now, look!, listen!';
window.CHAPTERS=[
{id:'regel-ing',kind:'Regel',icon:'🎬',title:'am / is / are + Verb-ing',sub:'The cat is sleeping. · We are running. · I am reading.',lv:1,
html:card('Was passiert gerade jetzt?','🎬','<p>Das <b>present progressive</b> brauchst du, wenn etwas <b>in diesem Moment</b> passiert – wie bei einer Live-Übertragung. Du bildest es aus <b>am / is / are + Verb mit -ing</b>:</p>'+TQ([['I','am','playing','I <b>am</b> playing.'],['he / she / it','is','playing','The cat <b>is</b> sleeping.'],['you / we / they','are','playing','The birds <b>are</b> flying.']],['Person','be','Verb-ing','Beispiel']))
 +card('Signalwörter','🔔','<p>Diese Wörter verraten dir das present progressive: <b>now, right now, at the moment, today, Look!, Listen!</b></p>')
 +attn(`<ul><li><s>The cat sleeping on a bench.</s> → ${F('The cat is sleeping on a bench.')} (is nicht vergessen)</li><li><s>The cat is sleeps.</s> → ${F('The cat is sleeping.')} (nach is / are: -ing, nicht -s)</li></ul>`),
ex:[
 mc('Welcher Satz ist richtig?',['The cat is sleeping on a bench.','The cat sleeping on a bench.','The cat is sleeps on a bench.','The cat are sleeping on a bench.'],'the cat = it → <b>is</b> + sleep<b>ing</b>.',{lv:1,fr:true,must:true}),
 mc('Welcher Satz ist richtig?',['Two birds are flying over the trees.','Two birds is flying over the trees.','Two birds flying over the trees.','Two birds are fly over the trees.'],'two birds = they → <b>are</b> + fly<b>ing</b>.',{lv:1,fr:true}),
 gap('Wähle am, is oder are.','I {0} reading a book right now.',[['am','is','are']],'I → <b>am</b>.',{lv:1}),
 gap('Wähle am, is oder are.','The man {0} driving very fast.',[['is','am','are']],'the man = he → <b>is</b>.',{lv:1}),
 gap('Wähle am, is oder are.','The children {0} playing football in the park.',[['are','is','am']],'the children = they → <b>are</b>.',{lv:1}),
 gap('Wähle am, is oder are.','Look! My parents {0} making dinner.',[['are','is','am']],'my parents = they → <b>are</b>.',{lv:1}),
 ...pickN(P,9,5).map((r,i)=>wr(`Schreibe den Satz im present progressive: <i>${cap(r[0])} – ${r[1]} – ${r[2]}</i>`,B(stm(r)),`${bePr(r[0])} + ${ing(r[1])}: <b>${stm(r)}</b>`,{lv:i<4?1:2,must:i===0})),
 gapw('Ergänze die richtige Form.','Listen! Ruby {0} (play) the guitar and her brothers {1} (sing).',[['is playing'],['are singing']],'Ruby = is playing · her brothers = are singing.',{lv:2}),
 gapw('Ergänze die richtige Form.','At the moment I {0} (write) an email, and my sister {1} (watch) TV.',[['am writing'],['is watching']],'I am writing · my sister is watching.',{lv:2}),
 wr('Übersetze: <b>Es regnet gerade.</b>',B('It is raining.','It’s raining.','It is raining now.','It’s raining now.','It is raining at the moment.','It’s raining at the moment.','It is raining right now.','It’s raining right now.'),'It <b>is raining</b>.',{lv:2}),
 wr('Übersetze: <b>Wir spielen gerade Fußball.</b>',B('We are playing football.','We’re playing football.','We are playing football now.','We’re playing football now.','We are playing football at the moment.','We’re playing football at the moment.','We are playing football right now.','We’re playing football right now.'),'We <b>are playing</b>.',{lv:2}),
]},
{id:'schreibung',kind:'Regel',icon:'✏️',title:'-ing richtig schreiben',sub:'smile → smiling · sit → sitting · lie → lying',lv:1,
html:card('Vier Schreibregeln für -ing','✏️',TQ([['normal → + <b>ing</b>','play – playing · eat – eating · fly – flying · look – looking'],['stummes -e fällt weg','smile – smil<b>ing</b> · make – making · write – writing · drive – driving'],['kurzer Vokal + 1 Konsonant → <b>verdoppeln</b>','sit – si<b>tt</b>ing · run – ru<b>nn</b>ing · swim – swi<b>mm</b>ing · get – getting · stop – stopping'],['-ie → <b>-ying</b>','lie – lying · die – dying · tie – tying']],['Regel','Beispiele']))
 +tip('Aufpassen: <b>see → seeing</b> (ee bleibt!), <b>play → playing</b> (y bleibt!), <b>be → being</b>.','💡'),
ex:[
 seg('Ergänze das present progressive.',[],[['We are … chess.','playing','','',['playing','play','plays','played']],['Ty is … at Lily.','smiling','','',['smiled','smiling','smiles','smile']],['They are … outside.','sitting','','',['sit','sits','sitting','sat']],['The cat is … in the sun.','lying','','',['lies','lay','lie','lying']],['She is … a cake.','making','','',['make','making','made','makes']],['We are … in the lake.','swimming','','',['swam','swim','swimming','swims']],['I am … lunch.','eating','','',['eating','eats','eat','ate']],['The bus is … here.','stopping','','',['stop','stops','stopping','stopped']]],'Nach am, is oder are steht im present progressive die -ing-Form.',{lv:2}),
 mc('Ergänze das present progressive. <i>Look! The baby is … at you.</i>',['smiling','smiles','smile','smiled'],'stummes -e fällt weg: <b>smiling</b>.',{lv:1,fr:true,must:true}),
 mc('Ergänze das present progressive. <i>We are … on a bench.</i>',['sitting','sat','sits','sit'],'sit: kurzer Vokal + t → <b>sitting</b>.',{lv:1,fr:true}),
 mc('Ergänze das present progressive. <i>They are … to the bus stop.</i>',['running','run','runs','ran'],'run → ru<b>nn</b>ing.',{lv:1,fr:true}),
 mc('Ergänze das present progressive. <i>The dog is … on the sofa.</i>',['lying','lies','lie','lay'],'lie → <b>lying</b>.',{lv:2,fr:true}),
 mc('Ergänze das present progressive. <i>I am … an email.</i>',['writing','write','wrote','writes'],'write → <b>writing</b> (e fällt weg).',{lv:2,fr:true}),
 mc('Ergänze das present progressive. <i>We are … our friends tonight.</i>',['seeing','see','sees','saw'],'see → <b>seeing</b> (ee bleibt).',{lv:3,fr:true}),
 ...IV.slice(0,16).map((v,i)=>gapw('Schreibe die -ing-Form.',`${v} → {0}`,[[ing(v)]],IW(v),{lv:rule(v)==='n'?1:rule(v)==='ie'?3:2})),
 gapw('Setze die richtige -ing-Form ein.','The girl is {0} (smile) and {1} (look) at a picnic basket.',[['smiling'],['looking']],'smile → smiling · look → looking.',{lv:2}),
 gapw('Setze die richtige -ing-Form ein.','Ty is {0} (run) and his friends are {1} (swim) in the lake.',[['running'],['swimming']],'run → running · swim → swimming.',{lv:2}),
 gapw('Setze die richtige -ing-Form ein.','Lily is {0} (lie) on the grass and Ava is {1} (sit) next to her.',[['lying'],['sitting']],'lie → lying · sit → sitting.',{lv:3}),
]},
{id:'fragen',kind:'Regel ★★',icon:'❓',title:'Fragen, Kurzantworten & Verneinung',sub:'Is she smiling? – Yes, she is. · They aren’t sleeping.',lv:2,
html:card('Frage: be nach vorne','❓','<p>Im present progressive ziehst du <b>am / is / are</b> an den Satzanfang – <b>kein do / does!</b></p>'+TQ([['Is','the cat','sleeping on a bench?','Yes, it <b>is</b>. / No, it <b>isn’t</b>.'],['Are','the birds','flying?','Yes, they <b>are</b>. / No, they <b>aren’t</b>.'],['Am','I','talking too loudly?','Yes, you <b>are</b>. / No, you <b>aren’t</b>.']],['be','Subjekt','Verb-ing','Kurzantwort']))
 +card('Verneinung: not hinter be','🚫','<p>Du setzt <b>not</b> hinter <b>am / is / are</b>: <i>I’m not · he <b>isn’t</b> · they <b>aren’t</b></i> sleeping.</p>')
 +card('Fragewörter','🔎','<p>Fragewort vorne, dann be: <i>What <b>is</b> the man doing? – Where <b>are</b> the birds flying? – Who <b>is</b> she talking to?</i></p>')
 +attn(`<ul><li><s>Does the cat sleeping?</s> → ${F('Is the cat sleeping?')}</li><li><s>The cat doesn’t sleeping.</s> → ${F('The cat isn’t sleeping.')}</li><li><s>Yes, it sleeps.</s> → ${F('Yes, it is.')}</li></ul>`),
ex:[
 mc('Welche Frage ist richtig?',['Is the cat sleeping on a bench?','Does the cat sleeping on a bench?','Is the cat sleeps on a bench?','The cat is sleeping on a bench?'],'<b>Is</b> + Subjekt + Verb-ing.',{lv:1,fr:true,must:true}),
 mc('Welche Verneinung ist richtig?',['The birds aren’t flying.','The birds don’t flying.','The birds not flying.','The birds doesn’t fly.'],'be + not: <b>aren’t</b> flying.',{lv:1,fr:true}),
 ...pickN(PQ,8,7).map((r,i)=>wr(`Mach eine Frage daraus: <i>${stm(r)}</i>`,B(que(r)),`<b>${cap(bePr(r[0]))}</b> ${r[0]} ${ing(r[1])} …? (kein do / does)`,{lv:i<4?2:3,must:i===0})),
 ...pickN(PQ,7,8).map(r=>wr(`Verneine: <i>${stm(r)}</i>`,B(neg(r),negL(r)),`${bePr(r[0])} + not: <b>${neg(r)}</b>`,{lv:2})),
 ...pickN(PQ,4,10).map(r=>wr(`Antworte mit <b>Ja</b> (Kurzantwort): <i>${que(r)}</i>`,B(yes(r)),`${r[0]} = ${pron(r[0])} → <b>${yes(r)}</b>`,{lv:2})),
 ...pickN(PQ,4,12).map(r=>wr(`Antworte mit <b>Nein</b> (Kurzantwort): <i>${que(r)}</i>`,B(no(r),no(r).replace('isn’t','is not').replace('aren’t','are not')),`${r[0]} = ${pron(r[0])} → <b>${no(r)}</b>`,{lv:2})),
 seg('Welche Kurzantwort passt?',[],[['Is the girl smiling? ✓','Yes, she is.','','',['Yes, she is.','Yes, she does.','Yes, she smiles.']],['Are the birds sleeping? ✗','No, they aren’t.','','',['No, they aren’t.','No, they don’t.','No, they not.']],['Is the man driving fast? ✓','Yes, he is.','','',['Yes, he is.','Yes, he does.','Yes, he drives.']],['Is the dog running? ✗','No, it isn’t.','','',['No, it isn’t.','No, it doesn’t.','No, he isn’t.']]],'Kurzantwort = Yes / No + Pronomen + <b>be</b> (nicht do / does!).',{lv:2}),
 ord('Bilde die Frage.',['What','is','the','man','doing','?'],'What is the man doing?',[],{lv:2}),
 ord('Bilde die Frage.',['Where','are','the','birds','flying','?'],'Where are the birds flying?',[],{lv:2}),
 ord('Bilde die Frage.',['Is','the','girl','looking','at','the','picnic','basket','?'],'Is the girl looking at the picnic basket?',[],{lv:2}),
 gap('Wähle.','{0} the children playing football? – Yes, they {1}.',[['Are','Is','Do'],['are','do','play']],'the children = they → <b>Are</b> … – Yes, they <b>are</b>.',{lv:2}),
 wr('Übersetze: <b>Schläft die Katze?</b>',B('Is the cat sleeping?'),'<b>Is</b> the cat sleeping?',{lv:2}),
 wr('Übersetze: <b>Sie schauen gerade kein Fernsehen.</b>',B('They aren’t watching TV.','They are not watching TV.','They’re not watching TV.','They aren’t watching TV at the moment.','They are not watching TV at the moment.','They’re not watching TV at the moment.','They aren’t watching TV now.','They are not watching TV now.','They’re not watching TV now.','They aren’t watching TV right now.','They are not watching TV right now.','They’re not watching TV right now.'),'They <b>aren’t</b> watching TV.',{lv:3}),
]},
{id:'szene',kind:'Training',icon:'🏞️',title:'Eine Szene im Park beschreiben',sub:'A girl is riding a skateboard. A cat is sleeping on a bench.',lv:2,
html:card('So beschreibst du eine Szene','🏞️','<p>Stell dir einen Park vor: Ein Mädchen fährt Skateboard, lächelt und schaut auf einen Picknickkorb. Auf einer Bank schläft eine Katze. Ein Vogel läuft über das Gras, ein anderer fliegt, ein Schmetterling flattert. Ein Mann geht mit seinem Hund spazieren, hinter ihm fährt ein Auto sehr schnell.</p><p>So sagst du das auf Englisch – <b>jeder Satz mit is / are + -ing</b>:</p><ul><li><b>A girl is riding a skateboard.</b> She <b>is smiling</b> and <b>looking</b> at a picnic basket.</li><li>A cat <b>is sleeping</b> on a bench.</li><li>One bird <b>is walking</b> on the grass. Another bird <b>is flying</b>. A butterfly <b>is flying</b>, too.</li><li>A man <b>is walking</b> his dog. A car <b>is driving</b> very fast on the road behind him.</li></ul>')
 +tip('Nützliche Wörter: <b>behind</b> (hinter) · <b>next to</b> (neben) · <b>in front of</b> (vor) · <b>on the bench</b> · <b>on the grass</b> · <b>in the sky</b> · <b>there is / there are</b>.','💡'),
ex:[
 mc('Im Park fährt ein Mädchen Skateboard. Welcher Satz beschreibt das richtig?',['A girl is riding a skateboard.','A girl rides a skateboard now.','A girl are riding a skateboard.','A girl is ride a skateboard.'],'<b>is riding</b> – ride → riding (e fällt weg).',{lv:1,must:true}),
 mc('Im Park schläft eine Katze auf einer Bank. Welcher Satz stimmt?',['A cat is sleeping on a bench.','A cat sleeping on a bench.','A cat are sleeping on a bench.','A cat is sleep on a bench.'],'is + sleeping.',{lv:1}),
 mc('Im Park gehen zwei Vögel: einer läuft, einer fliegt. Welcher Satz stimmt?',['One bird is walking and another bird is flying.','One bird are walking and another bird are flying.','One bird walks and another bird fly.','One bird is walking and another bird flying.'],'Jeder Satzteil braucht sein <b>is</b>.',{lv:2}),
 mc('Im Park geht ein Mann mit seinem Hund spazieren. Welcher Satz stimmt?',['A man is walking his dog.','A man is walks his dog.','A man walking his dog.','A man are walking his dog.'],'is + walking.',{lv:1}),
 mc('Hinter dem Mann fährt ein Auto sehr schnell auf der Straße. Welcher Satz stimmt?',['A car is driving very fast on the road behind him.','A car is drive very fast on the road behind him.','A car drives very fast on the road behind him now.','A car are driving very fast on the road behind him.'],'drive → driving.',{lv:2}),
 mc('Im Park lächelt ein Mädchen und schaut auf einen Picknickkorb. Welcher Satz stimmt?',['She is smiling and looking at a picnic basket.','She is smile and looking at a picnic basket.','She smiling and looking at a picnic basket.','She are smiling and looking at a picnic basket.'],'smile → smiling.',{lv:2}),
 wr('Beschreibe: <i>Auf einer Bank schläft gerade eine Katze.</i> (cat, sleep, bench)',B('A cat is sleeping on a bench.','The cat is sleeping on a bench.','A cat is sleeping on the bench.','The cat is sleeping on the bench.'),'A cat <b>is sleeping</b> on a bench.',{lv:2,must:true}),
 wr('Beschreibe: <i>Ein Schmetterling fliegt gerade.</i> (butterfly, fly)',B('A butterfly is flying.','The butterfly is flying.'),'A butterfly <b>is flying</b>.',{lv:2}),
 wr('Beschreibe: <i>Ein Mann geht gerade mit seinem Hund spazieren.</i> (man, walk, dog)',B('A man is walking his dog.','The man is walking his dog.','A man is walking with his dog.','The man is walking with his dog.'),'A man <b>is walking</b> his dog.',{lv:2}),
 wr('Beschreibe: <i>Ein Mädchen fährt gerade Skateboard.</i> (girl, ride, skateboard)',B('A girl is riding a skateboard.','The girl is riding a skateboard.','A girl is skateboarding.','The girl is skateboarding.'),'A girl <b>is riding</b> a skateboard.',{lv:2}),
 wr('Beschreibe: <i>Ein Mann fährt gerade sehr schnell Auto.</i> (man, drive, car, very fast)',B('A man is driving a car very fast.','The man is driving a car very fast.','A man is driving very fast.','The man is driving very fast.'),'A man <b>is driving</b> a car very fast.',{lv:3}),
 wr('Beschreibe: <i>Zwei Kinder spielen gerade Fußball im Park.</i> (two children, play, football, park)',B('Two children are playing football in the park.','The children are playing football in the park.','Two children are playing football.','The children are playing football.','Two children are playing football in a park.'),'Two children <b>are playing</b> football.',{lv:3}),
 tapw('Tippe alle Verben im present progressive an.','A girl is riding a skateboard and a cat is sleeping on a bench.',['is','riding','is','sleeping'],'is riding · is sleeping.',{lv:2}),
 ord('Bilde den Satz.',['A','man','is','walking','his','dog','in','the','park','.'],'A man is walking his dog in the park.',[],{lv:2}),
 ord('Bilde den Satz.',['Another','bird','is','flying','over','the','trees','.'],'Another bird is flying over the trees.',[],{lv:2}),
]},
{id:'unterschied',kind:'Regel ★★',icon:'⚖️',title:'simple present oder present progressive?',sub:'Ty plays football every Saturday. · Ty is playing football now.',lv:3,
html:card('Gewohnheit oder gerade jetzt?','⚖️',TQ([['simple present','immer, oft, jeden Tag – <b>Gewohnheit</b>','always, usually, often, every day, on Saturdays','Ty <b>plays</b> football every Saturday.'],['present progressive','<b>gerade jetzt</b> in diesem Moment','now, right now, at the moment, Look!','Ty <b>is playing</b> football now.']],['Zeit','Wann?','Signalwörter','Beispiel']))
 +tip('Manche Verben benutzt man <b>nicht</b> mit -ing: <b>like, love, want, know, have (= besitzen)</b>. Also: I <b>like</b> pizza (nicht: I’m liking).','💡'),
ex:[
 ...pickN([['Ty','play','football','every Saturday','right now'],['Lily','watch','TV','in the evening','at the moment'],['my dad','drive','to work','every morning','now'],['the girls','swim','in the lake','on Sundays','right now'],['Ruby','read','a book','before bed','at the moment'],['Karam','eat','lunch','at school','now'],['we','play','chess','on Fridays','right now'],['the cat','sleep','on the sofa','all day','at the moment']],8,3).flatMap((r,i)=>{const sp=is3(r[0]);const pres=`${cap(r[0])} ${sp?s3(r[1]):r[1]} ${r[2]} ${r[3]}.`;const prog=`${cap(r[0])} ${bePr(r[0])} ${ing(r[1])} ${r[2]} ${r[4]}.`;return [i%2?gap('Wähle die richtige Form.',`${cap(r[0])} {0} ${r[2]} ${r[3]}.`,[[sp?s3(r[1]):r[1],`${bePr(r[0])} ${ing(r[1])}`,sp?r[1]:s3(r[1])]],`<b>${r[3]}</b> = Gewohnheit → simple present.`,{lv:2}):gap('Wähle die richtige Form.',`${cap(r[0])} {0} ${r[2]} ${r[4]}.`,[[`${bePr(r[0])} ${ing(r[1])}`,sp?s3(r[1]):r[1],`${bePr(r[0])} ${r[1]}`]],`<b>${r[4]}</b> = gerade jetzt → present progressive.`,{lv:2})];}),
 seg('Welche Zeit?',['simple present','present progressive'],[['Look! The man is running.','present progressive'],['Karam plays chess on Fridays.','simple present'],['At the moment we are eating lunch.','present progressive'],['My mum always drives to work.','simple present'],['Listen! Ruby is singing.','present progressive'],['I usually get up at seven.','simple present']],'Gewohnheit (always, usually, on Fridays) → simple present · jetzt (look, listen, at the moment) → present progressive.',{lv:2,must:true}),
 mc('Welcher Satz ist richtig?',['I like pizza.','I am liking pizza.','I likes pizza.','I do like pizza now.'],'like benutzt man <b>nicht</b> mit -ing: I like pizza.',{lv:3,fr:true}),
 mc('Welcher Satz ist richtig?',['What are you doing right now?','What do you do right now?','What are you do right now?','What you are doing right now?'],'right now → <b>What are you doing</b>?',{lv:2,fr:true}),
 mc('Welcher Satz ist richtig?',['What do you do on weekends?','What are you doing on weekends?','What do you doing on weekends?','What does you do on weekends?'],'on weekends = Gewohnheit → <b>What do you do</b>?',{lv:2,fr:true}),
 wr('Übersetze: <b>Ich spiele jeden Samstag Fußball.</b>',B('I play football every Saturday.','I play football on Saturdays.'),'jeden Samstag = Gewohnheit → <b>play</b>.',{lv:2}),
 wr('Übersetze: <b>Ich spiele gerade Fußball.</b>',B('I am playing football.','I’m playing football.','I am playing football now.','I’m playing football now.','I am playing football at the moment.','I’m playing football at the moment.','I am playing football right now.','I’m playing football right now.'),'gerade = <b>am playing</b>.',{lv:2}),
 wr('Übersetze: <b>Er geht jeden Tag zu Fuß zur Schule.</b>',B('He walks to school every day.','He walks to school every morning.'),'jeden Tag → <b>walks</b>.',{lv:3}),
]},
{id:'spiel',kind:'Spiel',icon:'🎮',title:'Spiele: -ing-Blitz, Memory & Chat',sub:'Verb ↔ -ing · is oder are · Park-Chat',lv:1,openHtml:true,
html:'<div class="wg" data-wg="race-ing" style="--c:#0369a1"></div><div class="wg" data-wg="race-be" style="--c:#0369a1"></div><div class="wg" data-wg="mem-ing" style="--c:#0369a1"></div><div class="wg" data-wg="chat-park" style="--c:#0369a1"></div>',
ex:[seg('Schnell-Check',['am','is','are'],[['I …','am'],['she …','is'],['they …','are']],'I am · he / she / it is · you / we / they are.')]},
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv',sub:'is fehlt · smileing · Does she sleeping? · sitting',lv:2,
html:attn(`<ul><li><s>The cat sleeping.</s> → ${F('The cat is sleeping.')}</li><li><s>She is smileing.</s> → ${F('She is smiling.')}</li><li><s>He is siting.</s> → ${F('He is sitting.')}</li><li><s>Does she sleeping?</s> → ${F('Is she sleeping?')}</li><li><s>They doesn’t playing.</s> → ${F('They aren’t playing.')}</li></ul>`,'Die häufigsten Fehler'),
ex:[
 det('Finde den Fehler.','The cat [sleeping|is sleeping] on a bench.','is fehlt.',{lv:1,must:true}),
 det('Finde den Fehler.','The girl is [smiles|smiling].','Im present progressive brauchst du is und die -ing-Form.',{lv:1}),
 det('Finde den Fehler.','Ty is [sit|sitting] under a tree.','Ty is sitting beschreibt, was Ty gerade macht.',{lv:2}),
 det('Finde den Fehler.','[Does|Is] the man walking his dog?','Frage mit <b>Is</b>.',{lv:2}),
 det('Finde den Fehler.','The birds [is|are] flying.','birds = are.',{lv:1}),
 det('Finde den Fehler.','My parents [doesn’t|aren’t] watching TV.','be + not.',{lv:2}),
 det('Finde den Fehler.','Is she smiling? – Yes, she [does|is].','Kurzantwort mit <b>be</b>.',{lv:2}),
 det('Finde den Fehler.','We are [run|running] to the bus stop.','run → running.',{lv:2}),
 wr('Verbessere: <i>The man is drive a car.</i>',B('The man is driving a car.'),'is + driv<b>ing</b>.',{lv:2}),
 wr('Verbessere: <i>Are the girl swimming?</i>',B('Is the girl swimming?'),'the girl = she → <b>Is</b>.',{lv:2}),
]},
{id:'hoeren',kind:'Hören',icon:'🎧',title:'Hören: Was passiert gerade?',sub:'Szenen verstehen',lv:2,
html:hoer('Achte auf <b>is / are + -ing</b>. So hörst du, was <b>jetzt</b> passiert.'),
ex:[
 mc('Hör zu: Was macht die Katze?',['Sie schläft.','Sie läuft.','Sie frisst.','Sie spielt.'],'«The cat is sleeping on the bench.»',{au:'Look! The cat is sleeping on the bench.',lv:1}),
 mc('Hör zu: Was macht der Mann?',['Er geht mit seinem Hund spazieren.','Er fährt Auto.','Er liest.','Er schwimmt.'],'«A man is walking his dog.»',{au:'Look! A man is walking his dog in the park.',lv:1}),
 mc('Hör zu: Welche Frage hörst du?',['Is the girl smiling?','Does the girl smile?','Are the girls smiling?','Is the girl sleeping?'],'🔊 «Is the girl smiling?»',{au:'Is the girl smiling?',say:false,lv:2}),
 mc('Hör zu: Wo ist Ty?',['Er ist im Park.','Er ist zu Hause.','Er ist in der Schule.','Er ist im Bus.'],'«I’m in the park.»',{au:[['Lily','Hi Ty! What are you doing?'],['Ty','I’m in the park. I’m playing football with Karam.']],lv:2}),
 gapw('Hör zu und ergänze.','The birds {0} flying and the butterfly is {1}.',[['are'],['flying']],'are · flying.',{au:'The birds are flying and the butterfly is flying, too.',lv:2}),
]},
];
window.TEST_EX=[
 gapw('Ergänze (present progressive).','Look! The girl {0} (smile) and the cat {1} (sleep).',[['is smiling'],['is sleeping']],'is smiling · is sleeping',{ref:'regel-ing',tag:'is + -ing'}),
 mc('Ergänze das present progressive. <i>Ty is … under a tree.</i>',['sitting','sit','sat','sits'],'sit → sitting',{ref:'schreibung',tag:'-ing Schreibung'}),
 gapw('Schreibe die -ing-Form.','swim → {0} · make → {1}',[['swimming'],['making']],'swimming · making',{ref:'schreibung',tag:'-ing Schreibung'}),
 wr('Mach eine Frage daraus: <i>The man is driving fast.</i>',B('Is the man driving fast?'),'Is + man + driving',{ref:'fragen',tag:'Frage'}),
 wr('Verneine: <i>The birds are sleeping.</i>',B('The birds aren’t sleeping.','The birds are not sleeping.'),'aren’t sleeping',{ref:'fragen',tag:'Verneinung'}),
 wr('Antworte (✗): <i>Is the dog running?</i>',B('No, it isn’t.','No, it is not.'),'No, it isn’t.',{ref:'fragen',tag:'Kurzantwort'}),
 wr('Beschreibe: <i>Ein Mädchen fährt gerade Skateboard.</i>',B('A girl is riding a skateboard.','The girl is riding a skateboard.','A girl is skateboarding.','The girl is skateboarding.'),'is riding',{ref:'szene',tag:'Szene beschreiben'}),
 gap('Welche Zeit passt?','Ruby {0} to school every day.',[['walks','is walking','walk']],'every day → simple present',{ref:'unterschied',tag:'present vs. progressive'}),
 det('Finde den Fehler.','The cat [sleeping|is sleeping] on a bench.','is fehlt',{ref:'fehler'}),
];
window.TEST_EX.forEach(e=>{e.sec='Teil 2 · present progressive';});
H.setRun({'regel-ing':6,schreibung:6,fragen:9,szene:6,unterschied:6,spiel:1,fehler:5,hoeren:3},{test:[0,3]});
const IVG=IV.filter(v=>v!=='have'&&v!=='see');
window.WGAMES=Object.assign(window.WGAMES||{},{
'race-ing':{type:'race',ic:'⚡',t:'-ing-Blitz',secs:60,sub:'Welche Form brauchst du nach am, is oder are im present progressive?',q:'Verb:',items:IVG.map(v=>({p:v,a:ing(v),o:[v,s3(v)],why:IW(v).replace(/<[^>]+>/g,''),say:ing(v)}))},
'race-be':{type:'race',ic:'🔤',t:'am – is – are',secs:60,sub:'Welche Form von be fehlt?',q:'Wähle:',opts:['am','is','are'],items:[['I','playing'],['the cat','sleeping'],['the birds','flying'],['we','running'],['my dad','driving'],['Lily and Ruby','talking'],['she','smiling'],['you','reading'],['the girl','looking'],['they','eating'],['it','raining'],['the boys','swimming']].map(r=>({p:`${cap(r[0])} … ${r[1]}`,a:bePr(r[0].replace('Lily and Ruby','they')),why:`${r[0]} → ${bePr(r[0].replace('Lily and Ruby','they'))}`}))},
'mem-ing':{type:'memory',ic:'🃏',t:'Memory: Verb ↔ -ing-Form',n:6,sub:'Finde die Paare: Grundform ↔ -ing-Form.',pairs:IVG.map(v=>[v,ing(v)])},
'chat-park':{type:'chat',ic:'💬',t:'Telefonat mit Lily',partner:'Lily',sub:'Lily ruft dich aus dem Park an und ihr sprecht über das, was gerade passiert. Wähle immer die richtige Frage oder Antwort. Gezählt wird der <b>erste</b> Versuch.',steps:[
 {them:'Hi! I’m in the park with Ty and Karam.'},
 {task:'Frag Lily, was sie gerade macht.',opts:['What are you doing?','What do you doing?','What you are doing?'],why:'What + <b>are</b> + you + doing.'},
 {them:'I’m sitting under a tree and I’m eating an ice cream.'},
 {task:'Frag Lily, ob Ty Fußball spielt.',opts:['Is Ty playing football?','Does Ty playing football?','Is Ty plays football?'],why:'<b>Is</b> + Ty + playing.'},
 {them:'Yes, he is. And Karam is running after the ball.'},
 {task:'Frag Lily, ob die Sonne scheint.',opts:['Is the sun shining?','Does the sun shining?','Is the sun shine?'],why:'<b>Is</b> + the sun + shining.'},
 {them:'Yes, it is. Look – a man is walking his dog!',opts:['Is the dog running too?','Does the dog running too?','Is the dog run too?'],why:'Is + the dog + running (run → running).'},
 {them:'No, it isn’t. It’s sleeping!'},
 {them:'Are you doing your homework now?',opts:['No, I’m not. I’m talking to you.','No, I don’t. I’m talking to you.','No, I’m not. I talk to you.'],why:'Frage mit <b>Are you</b> → No, I’m not.'}]}
});
H.setIntro({
_lesson:{t:'present progressive',was:'Das <b>present progressive</b> beschreibt, was <b>gerade jetzt</b> passiert.',warum:'In der Arbeit musst du eine Szene beschreiben, -ing richtig schreiben und Fragen bilden.',
 schritte:['am / is / are + Verb-ing','-ing schreiben: smile → smiling · sit → sitting · lie → lying','Frage: Is she …? / Are they …?','Verneinung: isn’t / aren’t / I’m not'],
 bsp:[['The cat is sleeping on a bench.','Die Katze schläft auf einer Bank.','Ty'],['Is the girl smiling? – Yes, she is.','Lächelt das Mädchen? – Ja.',''],['The birds aren’t flying.','Die Vögel fliegen nicht.','']],
 merk:'be + Verb-ing · Frage mit be, nicht mit do',
 fallen:[['The cat sleeping.','The cat is sleeping.','is fehlt.'],['Does she sleeping?','Is she sleeping?','Frage mit be.']]},
'regel-ing':{rule:'am / is / are + Verb-ing',t:'am / is / are + -ing',was:'So bildest du das present progressive.',schritte:[[V.b('is','v'),'be'],[V.b('sleeping','v'),'Verb + ing']],bsp:[['The cat is sleeping on a bench.','Die Katze schläft auf einer Bank.','Ty']],merk:'Signalwörter: now, at the moment, Look!',fallen:[['The cat sleeping.','The cat is sleeping.','is fehlt.']]},
schreibung:{rule:'smile → smiling · sit → sitting · lie → lying · play → playing',t:'-ing schreiben',was:'Vier Schreibregeln.',schritte:[[E('▶️'),'normal: + ing'],[E('🤫'),'-e fällt weg'],[E('✌️'),'verdoppeln'],[E('🔁'),'ie → ying']],bsp:[['smiling','lächelnd','',E('smile')],['sitting','sitzend','',E('sit')]],merk:'smile → smiling · sit → sitting',fallen:[['smileing','smiling','e fällt weg.'],['siting','sitting','verdoppeln.']]},
fragen:{rule:'Is she …? – Yes, she is. · She isn’t … · Are they …?',t:'Fragen & Verneinung',was:'Fragen und Verneinung mit be.',schritte:[[V.b('Is','v'),'be nach vorne'],[V.b('isn’t','v'),'not hinter be']],bsp:[['Is the cat sleeping? – No, it isn’t.','Schläft die Katze? – Nein.','']],merk:'kein do / does!',fallen:[['Does she sleeping?','Is she sleeping?','be statt do.']]},
szene:{rule:'jeder Satz: is / are + -ing',t:'Szene beschreiben',was:'Beschreibe eine Szene in Worten.',schritte:['Wer? → Subjekt','is / are','Verb-ing','Wo? → Ort'],bsp:[['A man is walking his dog.','Ein Mann geht mit seinem Hund spazieren.','']],merk:'Eine Szene = present progressive',fallen:[['A cat sleeping on a bench.','A cat is sleeping on a bench.','is fehlt.']]},
unterschied:{rule:'Gewohnheit → simple present · jetzt → present progressive',t:'present vs. progressive',was:'Wann welche Zeit?',schritte:['Signalwort suchen','every day → simple present','now → progressive'],bsp:[['Ty plays football every Saturday.','Ty spielt jeden Samstag Fußball.','Ty'],['Ty is playing football now.','Ty spielt gerade Fußball.','Ty']],merk:'always / every day ≠ now / at the moment',fallen:[['I am liking pizza.','I like pizza.','like ohne -ing.']]},
spiel:{rule:'-ing-Blitz · am-is-are · Memory · Chat',t:'Spiele',was:'Vier Spiele zum present progressive.',schritte:['Start','spielen','Rekord knacken 🏆'],merk:'sit → sitting, smile → smiling'},
fehler:{rule:'is fehlt · smiling · sitting · Is she …?',t:'Fehlerdetektiv',was:'Typische Fehler finden.',schritte:['lesen','Fehler antippen','prüfen'],merk:'be nicht vergessen'},
hoeren:{rule:'is / are + -ing hören',t:'Hören',was:'Szenen verstehen.',schritte:[[E('🔊'),'anhören'],[E('✅'),'antworten']],merk:'Look! → jetzt'}
});
window.CT2&&window.CT2.fix();

})();
window.HUBCAP("ws-progressive");
(function(){
/* Lektion: simple past – Aussagen: -ed-Schreibung, unregelmäßige Verben, Signalwörter, Erzählen (Klassenarbeit-Vorbereitung, Dez 2026) */
const {F,merk,attn,tip,hoer,card,spk,reveal}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det,mul}=X;
const {tf,tap}=GX;const B=BX;const {s3,ing,ed,TQ,tapw,pickN,pron,is3,cap,PAST}=WS;
const E=e=>`<span class="big-ic">${e}</span>`;
window.LESSON={slug:'ws-past',title:'simple past: Aussagen & unregelmäßige Verben',kicker:'Klassenarbeit-Vorbereitung · Vergangenheit',fr:'played · studied · stopped · went · flew · had · quit · took',icon:'⏪',color:'#b45309',testN:8,
 intro:'Das <b>simple past</b> erzählt, was <b>früher passiert</b> und <b>vorbei</b> ist (<i>Last summer we flew to Spain.</i>). Du übst die <b>-ed-Endung und ihre Schreibregeln</b>, die wichtigsten <b>unregelmäßigen Verben</b> (go – went, fly – flew, have – had, quit – quit …), <b>Signalwörter</b> wie <i>yesterday</i> und <i>ago</i> und das <b>Erzählen</b> kleiner Geschichten.'};
/* regelmäßig: Regel */
const RR={e:'stummes -e → nur <b>-d</b>',dbl:'kurzer Vokal + 1 Konsonant → Konsonant <b>verdoppeln</b>',y:'Konsonant + y → <b>-ied</b>',n:'einfach <b>-ed</b> anhängen'};
const RV=['walk','play','watch','visit','like','love','dance','arrive','decide','plan','stop','shop','hug','chat','try','study','carry','cry','tidy','hurry','stay','enjoy','want','wait','help','clean','ask','smile'];
const rr=v=>/e$/.test(v)?'e':/[^aeiou]y$/.test(v)?'y':['plan','stop','shop','hug','chat'].includes(v)?'dbl':'n';
const RW=v=>`${v} → <b>${ed(v)}</b>: ${RR[rr(v)]}.`;
/* Satzbank unregelmäßig */
const SB=[['fly','Last summer we {0} to Spain.'],['leave','The bus {0} at eight o’clock.'],['have','Yesterday I {0} a big breakfast.'],['quit','My uncle {0} his job last year.'],['go','Ty {0} to the cinema on Saturday.'],['tell','Mr Eaton {0} us a funny story.'],['take','Lily {0} lots of photos at the zoo.'],['break','Ruby {0} her phone yesterday.'],['know','I {0} the answer, but I was too shy.'],['see','We {0} a fox in the garden last night.'],['hear','Nobody {0} the bell.'],['ride','Karam {0} his bike to school this morning.'],['forget','Josh {0} his homework yesterday.'],['win','Our team {0} the match on Friday.'],['find','Ava {0} a wallet in the park.'],['buy','My mum {0} some bread an hour ago.'],['eat','We {0} pizza for dinner last night.'],['drink','I {0} a glass of milk this morning.'],['write','Ty {0} an email to his gran yesterday.'],['make','Lily {0} a cake for the party.'],['give','Ryan {0} me a book for my birthday.'],['come','Our cousins {0} to visit us last week.'],['sleep','The baby {0} for ten hours last night.'],['sing','The girls {0} a song at the concert.'],['run','Ty {0} to the bus stop, but he missed the bus.'],['swim','We {0} in the lake last summer.'],['speak','Mrs Kwan {0} to my parents yesterday.'],['think','I {0} the test was easy.'],['lose','Ruby {0} her keys on the bus.'],['meet','We {0} Sam at the station.'],['send','Ava {0} me a message an hour ago.'],['sit','We {0} on the bench and ate sandwiches.'],['get','Karam {0} a new bike for his birthday.'],['throw','Josh {0} the ball over the fence.'],['wear','Lily {0} her blue dress at the party.'],['understand','Nobody {0} the question.'],['stand','The girls {0} at the bus stop for an hour.'],['read','Karam {0} two books last week.'],['say','Ty {0} goodbye and left.'],['pay','Dad {0} for the tickets.'],['catch','Ruby {0} the ball with one hand.'],['fall','Josh {0} off his bike on Monday.'],['feel','I {0} sick yesterday.'],['build','The children {0} a snowman last winter.'],['drive','My dad {0} us to the airport.'],['wake','I {0} up at six o’clock yesterday.'],['teach','Mr Eaton {0} us maths last year.'],['begin','The film {0} at eight.']];
const IRV=SB.map(s=>s[0]);
const wrongIrr=v=>{const a=[v,v+'ed',v+'d'].filter(x=>x!==PAST[v]);const c=[PAST[IRV[(IRV.indexOf(v)+7)%IRV.length]],PAST[IRV[(IRV.indexOf(v)+19)%IRV.length]]];return [...new Set([v,v+(/e$/.test(v)?'d':'ed'),...c])].filter(x=>x!==PAST[v]);};
const GRP=[['cut','bleibt gleich'],['put','bleibt gleich'],['hit','bleibt gleich'],['quit','bleibt gleich'],['read','bleibt gleich'],['buy','-ought / -aught'],['bring','-ought / -aught'],['think','-ought / -aught'],['catch','-ought / -aught'],['teach','-ought / -aught'],['fly','-ew'],['know','-ew'],['throw','-ew'],['grow','-ew'],['go','ganz anders'],['eat','ganz anders'],['see','ganz anders'],['have','ganz anders'],['do','ganz anders'],['take','ganz anders']];
window.CHAPTERS=[
{id:'regel-ed',kind:'Regel',icon:'✏️',title:'Regelmäßige Verben: -ed richtig schreiben',sub:'play – played · like – liked · plan – planned · study – studied',lv:1,
html:card('Im simple past bleibt das Verb für alle Personen gleich','✏️','<p>I / you / he / she / it / we / they <b>played</b> – kein -s, keine Extra-Form. Regelmäßige Verben bekommen <b>-ed</b>, mit vier Schreibregeln:</p>'+TQ([['normal','+ <b>ed</b>','walk – walked · play – played · watch – watched · visit – visited'],['stummes -e','+ <b>d</b>','like – liked · love – loved · dance – danced · arrive – arrived'],['kurzer Vokal + 1 Konsonant','Konsonant <b>verdoppeln</b>','plan – planned · stop – stopped · shop – shopped · hug – hugged'],['Konsonant + y','y → <b>ied</b>','try – tried · study – studied · carry – carried · cry – cried']],['Regel','Was passiert?','Beispiele']))
 +tip('Vokal + y bleibt: pl<b>ay</b> → played · st<b>ay</b> → stayed · enj<b>oy</b> → enjoyed.','💡'),
ex:[
 seg('Wähle die Form für einen Satz über gestern.',[],[['We … home.','walked','','',['walked','walk','walks','walking']],['Ty … the film.','liked','','',['like','liked','liking','likes']],['Lily … a party.','planned','','',['plans','planning','planned','plan']],['She … the soup.','tried','','',['tries','try','trying','tried']],['The car … suddenly.','stopped','','',['stop','stopping','stopped','stops']],['They … together.','danced','','',['dance','danced','dancing','dances']],['I … for my test.','studied','','',['studies','studying','study','studied']],['We … at home.','stayed','','',['stayed','stays','staying','stay']]],'Gestern liegt in der Vergangenheit. Hier brauchst du das simple past, auch bei he und she.',{lv:1}),
 mc('Welche Form passt im simple past? <i>Our train … twice yesterday.</i>',['stopped','stops','stopping','stop'],'stop → sto<b>pp</b>ed.',{lv:1,fr:true,must:true}),
 mc('Welche Form passt im simple past? <i>We … for the test last night.</i>',['studied','studying','study','studies'],'study → stud<b>ied</b>.',{lv:1,fr:true}),
 mc('Welche Form passt im simple past? <i>They … chess after school yesterday.</i>',['played','plays','play','playing'],'Vokal + y → <b>played</b>.',{lv:1,fr:true}),
 mc('Welche Form passt im simple past? <i>Lily … at the party last night.</i>',['danced','dance','dancing','dances'],'stummes -e → nur <b>-d</b>.',{lv:1,fr:true}),
 mc('Welche Form passt im simple past? <i>Ty … the bags home yesterday.</i>',['carried','carries','carry','carrying'],'carry → carr<b>ied</b>.',{lv:2,fr:true}),
 ...RV.slice(0,16).map((v,i)=>gapw('Schreibe das simple past.',`${v} → {0}`,[[ed(v)]],RW(v),{lv:i<6?1:2,must:i===0})),
 gapw('Setze ins simple past.','Yesterday Ty {0} (watch) a film, and Lily {1} (visit) her gran. (watch · visit)',[['watched'],['visited']],'watch → watched · visit → visited.',{lv:1}),
 gapw('Setze ins simple past.','We {0} (stop) at the shop and {1} (buy) some water. Then we {2} (hurry) home.',[['stopped'],['bought'],['hurried']],'stop → stopped · buy → bought (unregelmäßig!) · hurry → hurried.',{lv:3}),
 gapw('Setze ins simple past.','Ruby {0} (try) the new game, but she {1} (hate) it.',[['tried'],['hated']],'try → tried · hate → hated.',{lv:2}),
 wr('Übersetze: <b>Gestern habe ich den ganzen Tag gelernt.</b> (study)',B('Yesterday I studied all day.','I studied all day yesterday.'),'study → studied.',{lv:3}),
]},
{id:'unregel',kind:'Training',icon:'📚',title:'Unregelmäßige Verben im Satz',sub:'go – went · fly – flew · have – had · quit – quit · break – broke',lv:2,
html:card('Unregelmäßige Verben musst du lernen','📚','<p>Viele der häufigsten Verben haben <b>keine -ed-Endung</b>, sondern eine eigene Form. Lerne sie am besten in <b>Gruppen</b>:</p>'+TQ([['bleibt gleich','cut – cut · put – put · hit – hit · <b>quit – quit</b> · read – read'],['-ought / -aught','buy – bought · bring – brought · think – thought · catch – caught · teach – taught'],['-ew','fly – flew · know – knew · throw – threw · grow – grew'],['-o- / -ok-','take – took · break – broke · speak – spoke · forget – forgot · wake – woke'],['-e- / -a-','leave – left · meet – met · sleep – slept · feel – felt · sit – sat · run – ran · swim – swam'],['ganz anders','go – went · see – saw · have – had · do – did · eat – ate · win – won · find – found · hear – heard · tell – told · ride – rode']],['Gruppe','Beispiele']))
 +attn(`<ul><li><s>I goed home.</s> → ${F('I went home.')}</li><li><s>She taked a photo.</s> → ${F('She took a photo.')}</li><li><s>We buyed bread.</s> → ${F('We bought bread.')}</li></ul>`),
ex:[
 ...pickN(SB,22,3).map((s,i)=>gapw(`Setze die Vergangenheitsform von „${s[0]}“ ein.`,s[1],[[PAST[s[0]]]],`${s[0]} → <b>${PAST[s[0]]}</b>`,{lv:i<8?1:2,must:i===0})),
 ...pickN(SB,10,5).map(s=>gap('Wähle die richtige Form.',s[1],[[PAST[s[0]],...wrongIrr(s[0]).slice(0,2)]],`${s[0]} → <b>${PAST[s[0]]}</b> (unregelmäßig).`,{lv:2})),
 mt('Was gehört zusammen?',[['go','went'],['fly','flew'],['quit','quit'],['break','broke'],['know','knew'],['forget','forgot']],'unregelmäßige Verben.',{lv:1}),
 mt('Was gehört zusammen?',[['leave','left'],['have','had'],['win','won'],['find','found'],['hear','heard'],['ride','rode']],'unregelmäßige Verben.',{lv:2}),
 seg('Zu welcher Gruppe gehört das Verb?',['bleibt gleich','-ought / -aught','-ew','ganz anders'],GRP.filter((r,i)=>i%2===0).map(r=>[r[0],r[1]]),'cut / put / hit / quit / read → gleich · buy, bring, think → -ought · fly, know, throw → -ew.',{lv:2}),
 gapw('Setze ins simple past.','Last year my uncle {0} (quit) his job and {1} (go) to Spain. He {2} (have) a small shop there.',[['quit'],['went'],['had']],'quit → quit · go → went · have → had.',{lv:2}),
 gapw('Setze ins simple past.','The plane {0} (leave) at nine, and we {1} (see) the sea from the window.',[['left'],['saw']],'leave → left · see → saw.',{lv:2}),
 gapw('Setze ins simple past.','Ty {0} (ride) his bike, but he {1} (fall) and {2} (break) his arm.',[['rode'],['fell'],['broke']],'ride → rode · fall → fell · break → broke.',{lv:3}),
 wr('Übersetze: <b>Wir haben das Spiel gewonnen.</b>',B('We won the game.','We won the match.'),'win → won.',{lv:2}),
 wr('Übersetze: <b>Er hat mir die Wahrheit gesagt.</b>',B('He told me the truth.'),'tell → told.',{lv:3}),
 wr('Übersetze: <b>Sie hat ihren Schlüssel verloren.</b>',B('She lost her key.','She lost her keys.'),'lose → lost.',{lv:3}),
 wr('Übersetze: <b>Ich habe meine Hausaufgaben vergessen.</b>',B('I forgot my homework.'),'forget → forgot.',{lv:2}),
]},
{id:'erkennen',kind:'Regel',icon:'🔎',title:'Regelmäßig oder unregelmäßig?',sub:'Erst überlegen: -ed oder eigene Form?',lv:2,
html:card('So gehst du vor','🔎','<ol><li><b>Signalwort suchen</b> (yesterday, last week, ago …) → simple past.</li><li><b>Verb kennst du als unregelmäßig?</b> (go, see, have, take …) → eigene Form.</li><li>Sonst: <b>-ed</b> mit den vier Schreibregeln.</li></ol>')
 +tip('Im Zweifel: Wenn du die Form nicht „klingen“ hörst, ist sie meist regelmäßig. Aber die <b>häufigsten</b> Verben sind fast alle unregelmäßig!','💡'),
ex:[
 seg('Regelmäßig oder unregelmäßig?',['regelmäßig','unregelmäßig'],[['watch → watched','regelmäßig'],['go → went','unregelmäßig'],['play → played','regelmäßig'],['take → took','unregelmäßig'],['study → studied','regelmäßig'],['buy → bought','unregelmäßig'],['quit → quit','unregelmäßig'],['stop → stopped','regelmäßig']],'regelmäßig = -ed · unregelmäßig = eigene Form.',{lv:1}),
 seg('Regelmäßig oder unregelmäßig?',['regelmäßig','unregelmäßig'],[['visit','regelmäßig'],['find','unregelmäßig'],['try','regelmäßig'],['win','unregelmäßig'],['dance','regelmäßig'],['hear','unregelmäßig'],['carry','regelmäßig'],['forget','unregelmäßig']],'visit / try / dance / carry → -ed · find / win / hear / forget → eigene Form.',{lv:2}),
 ...[['see','Yesterday Ty {0} a fox in the garden.'],['visit','Yesterday Lily {0} her gran.'],['break','Yesterday Josh {0} his phone.'],['plan','Last week we {0} a party.'],['know','Yesterday I {0} the answer.'],['study','Last night Ruby {0} for the test.'],['tell','Mr Eaton {0} us a story yesterday.'],['stay','We {0} at home last Sunday.']].map((x,i)=>{const v=x[0];const o=PAST[v]?[ed(v),v,v+'ed']:[ed(v),v,ing(v)];return gap(`Wähle die richtige Form von „${v}“.`,x[1],[o.filter((q,j,a)=>a.indexOf(q)===j)],`${v} → <b>${ed(v)}</b>.`,{lv:2});}),
 mul('Welche Formen stehen im <b>simple past</b>?',[['went',1],['goes',0],['took',1],['taking',0],['played',1],['play',0]],'went · took · played.',{lv:2}),
 mul('Welche Formen stehen im <b>simple past</b>?',[['bought',1],['buying',0],['studied',1],['studies',0],['stopped',1],['stop',0]],'bought · studied · stopped.',{lv:3}),
]},
{id:'signal',kind:'Regel',icon:'🔔',title:'Signalwörter & Zeitangaben',sub:'yesterday · last week · two days ago · in 2019',lv:2,
html:card('Diese Wörter zeigen das simple past','🔔',TQ([['yesterday, yesterday morning','gestern'],['last night / week / month / year / summer','letzte Nacht / Woche …'],['two days / an hour / a year ago','vor zwei Tagen / einer Stunde …'],['in 2019 · on Monday · at six o’clock (vergangen)','Jahreszahl, Wochentag, Uhrzeit in der Vergangenheit'],['when I was five','als ich fünf war']],['Englisch','Deutsch']))
 +tip('Deutsch sagt oft das Perfekt („Ich <b>habe gesehen</b>“), Englisch sagt bei vergangener Zeitangabe das <b>simple past</b>: Yesterday I <b>saw</b> a film.','🇩🇪'),
ex:[
 mul('Welche Wörter zeigen das <b>simple past</b>?',[['yesterday',1],['two days ago',1],['last week',1],['every day',0],['usually',0],['in 2019',1]],'yesterday, … ago, last …, in 2019 → Vergangenheit.',{lv:1,must:true}),
 mul('Welche Wörter zeigen das <b>simple past</b>?',[['last summer',1],['now',0],['when I was five',1],['at the moment',0],['an hour ago',1],['always',0]],'last summer, when I was five, an hour ago.',{lv:2}),
 seg('Welche Zeit?',['simple past','simple present'],[['I got up at six yesterday.','simple past'],['I get up at six every day.','simple present'],['We went to Spain last summer.','simple past'],['We often go to the cinema.','simple present'],['She bought a new bag two days ago.','simple past'],['She usually buys a magazine.','simple present']],'yesterday / last … / … ago → past · every day / often / usually → present.',{lv:1}),
 gap('Wähle die richtige Form.','Last night we {0} a great film.',[['saw','see','sees']],'last night → simple past → saw.',{lv:1}),
 gap('Wähle die richtige Form.','Karam {0} his homework every evening.',[['does','did','doing']],'every evening → simple present.',{lv:2}),
 gap('Wähle die richtige Form.','Two days ago Lily {0} her phone on the bus.',[['left','leave','leaves']],'ago → simple past → left.',{lv:2}),
 gap('Wähle die richtige Form.','In 2019 my parents {0} a house.',[['bought','buy','buys']],'in 2019 → simple past → bought.',{lv:2}),
 gap('Wähle die richtige Form.','When I {0} five, I lived in Berlin.',[['was','am','were']],'when I was five → past; I → was.',{lv:2}),
 wr('Übersetze: <b>Gestern habe ich einen Film gesehen.</b>',B('Yesterday I saw a film.','I saw a film yesterday.','Yesterday I watched a film.','I watched a film yesterday.','Yesterday I saw a movie.','I saw a movie yesterday.','Yesterday I watched a movie.','I watched a movie yesterday.'),'gestern → simple past: saw / watched.',{lv:2}),
 wr('Übersetze: <b>Vor zwei Tagen sind wir nach London geflogen.</b>',B('Two days ago we flew to London.','We flew to London two days ago.'),'ago → simple past: flew.',{lv:3}),
 wr('Übersetze: <b>Letzte Woche hat Lily eine Party gemacht.</b>',B('Last week Lily had a party.','Lily had a party last week.','Last week Lily made a party.','Lily made a party last week.'),'last week → simple past: had.',{lv:3}),
]},
{id:'erzaehlen',kind:'Training',icon:'📖',title:'Geschichten im simple past',sub:'Last Saturday Ty got up early …',lv:3,
html:card('Eine Geschichte erzählen','📖','<p>Wenn du etwas Vergangenes erzählst, stehen <b>alle Verben</b> im simple past – auch die, die du bei anderen Personen im Present mit -s schreiben würdest: Ty <b>got</b> up, he <b>had</b> breakfast, he <b>rode</b> his bike. Gleiche Form für alle Personen!</p>'),
ex:[
 gapw('Setze die Geschichte ins simple past.','Last Saturday Ty {0} (get) up early. He {1} (have) breakfast and then he {2} (ride) his bike to the park. He {3} (meet) Karam there and they {4} (play) football. Later they {5} (buy) ice cream and {6} (go) home.',[['got'],['had'],['rode'],['met'],['played'],['bought'],['went']],'got · had · rode · met · played · bought · went.',{lv:3,must:true}),
 gapw('Setze die Geschichte ins simple past.','Last summer we {0} (fly) to Spain. We {1} (stay) in a small hotel near the beach. Every day we {2} (swim) in the sea and {3} (eat) fresh fish. On the last day I {4} (lose) my sunglasses, but my dad {5} (find) them under a towel.',[['flew'],['stayed'],['swam'],['ate'],['lost'],['found']],'flew · stayed · swam · ate · lost · found.',{lv:3}),
 gapw('Setze die Geschichte ins simple past.','On Friday our team {0} (win) the match. Ruby {1} (score) two goals and Josh {2} (run) very fast. After the game the coach {3} (give) us a medal and we {4} (sing) a song on the bus.',[['won'],['scored'],['ran'],['gave'],['sang']],'won · scored · ran · gave · sang.',{lv:3}),
 gapw('Setze die Geschichte ins simple past.','Yesterday Lily {0} (wake) up late. She {1} (hurry) to the bus stop, but the bus {2} (leave) without her. She {3} (call) her mum and her mum {4} (drive) her to school.',[['woke'],['hurried'],['left'],['called'],['drove']],'woke · hurried · left · called · drove.',{lv:3}),
 ord('Bilde den Satz.',['Last','summer','we','flew','to','Spain','.'],'Last summer we flew to Spain.',[],{lv:2}),
 ord('Bilde den Satz.',['Ty','quit','football','two','years','ago','.'],'Ty quit football two years ago.',[],{lv:2}),
 ord('Bilde den Satz.',['Josh','broke','his','phone','and','forgot','his','keys','.'],'Josh broke his phone and forgot his keys.',[],{lv:3}),
 wr('Schreibe einen Satz im simple past: <i>Ruby – take – photos – zoo</i>',B('Ruby took photos at the zoo.','Ruby took photos in the zoo.','Ruby took lots of photos at the zoo.','Ruby took lots of photos in the zoo.','Ruby took some photos at the zoo.','Ruby took pictures at the zoo.','Ruby took lots of pictures at the zoo.','Ruby took many photos at the zoo.'),'take → took.',{lv:3}),
 wr('Schreibe einen Satz im simple past: <i>we – watch – film – last night</i>',B('We watched a film last night.','Last night we watched a film.','We watched a movie last night.','Last night we watched a movie.'),'watch → watched.',{lv:2}),
]},
{id:'spiel',kind:'Spiel',icon:'🎮',title:'Spiele: Verben-Blitz, Memory & Chat',sub:'unregelmäßige Verben gegen die Uhr',lv:1,openHtml:true,
html:'<div class="wg" data-wg="mem-i1" style="--c:#b45309"></div><div class="wg" data-wg="mem-i2" style="--c:#b45309"></div><div class="wg" data-wg="race-i" style="--c:#b45309"></div><div class="wg" data-wg="race-r" style="--c:#b45309"></div><div class="wg" data-wg="race-ri" style="--c:#b45309"></div><div class="wg" data-wg="chat-wk" style="--c:#b45309"></div>',
ex:[seg('Schnell-Check',['went','flew','quit'],[['go','went'],['fly','flew'],['quit','quit']],'go – went · fly – flew · quit – quit.')]},
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv',sub:'goed · taked · studyed · planed · I have seen yesterday',lv:2,
html:attn(`<ul><li><s>I goed to school.</s> → ${F('I went to school.')}</li><li><s>She studyed English.</s> → ${F('She studied English.')}</li><li><s>We planed a trip.</s> → ${F('We planned a trip.')}</li><li><s>Yesterday I have seen a film.</s> → ${F('Yesterday I saw a film.')}</li><li><s>He flied to Rome.</s> → ${F('He flew to Rome.')}</li></ul>`,'Die häufigsten Fehler'),
ex:[
 det('Finde den Fehler.','Last night I [goed|went] to the cinema.','go → went.',{lv:1,must:true}),
 det('Finde den Fehler.','Lily [taked|took] a photo.','take → took.',{lv:1}),
 det('Finde den Fehler.','He [studies|studied] for the test last night.','study → studied.',{lv:1}),
 det('Finde den Fehler.','We [plan|planned] a party last week.','plan → planned.',{lv:2}),
 det('Finde den Fehler.','The bird [flied|flew] over the house.','fly → flew.',{lv:2}),
 det('Finde den Fehler.','Yesterday I [have seen|saw] a fox.','yesterday → simple past.',{lv:2}),
 det('Finde den Fehler.','My uncle [quitted|quit] his job.','quit – quit – quit.',{lv:3}),
 det('Finde die zwei Fehler.','Josh [breaked|broke] his phone and [forgeted|forgot] his keys.','broke · forgot.',{lv:3}),
 wr('Verbessere: <i>We buyed some bread yesterday.</i>',B('We bought some bread yesterday.','Yesterday we bought some bread.'),'buy → bought.',{lv:2}),
 wr('Verbessere: <i>She hurryed to the bus stop.</i>',B('She hurried to the bus stop.'),'hurry → hurried.',{lv:2}),
]},
{id:'hoeren',kind:'Hören',icon:'🎧',title:'Hören: Was ist passiert?',sub:'Vergangenheitsformen heraushören',lv:2,
html:hoer('Achte auf Signalwörter wie <b>yesterday</b> oder <b>last</b> und auf die Verbformen.'),
ex:[
 mc('Hör zu: Gegenwart oder Vergangenheit?',['Vergangenheit','Gegenwart'],'🔊 «We flew to Spain last summer.»',{au:'We flew to Spain last summer.',say:false,lv:1}),
 mc('Hör zu: Welche Form hörst du?',['took','taken','take','taking'],'🔊 took',{au:'Lily took lots of photos at the zoo.',say:false,lv:2}),
 mc('Hör zu: Wohin ist Ty gefahren?',['in den Park','ins Kino','nach London','zur Schule'],'«I rode my bike to the park.»',{au:[['Ty','Yesterday I rode my bike to the park. I met Karam there.']],lv:2}),
 mc('Hör zu: Was hat Ruby verloren?',['ihre Schlüssel','ihr Handy','ihre Jacke','ihr Buch'],'«Ruby lost her keys on the bus.»',{au:[['Lily','Ruby lost her keys on the bus yesterday.']],lv:2}),
 gapw('Hör zu und ergänze.','My uncle {0} his job and {1} to Spain.',[['quit'],['went']],'quit · went.',{au:'My uncle quit his job and went to Spain.',lv:2}),
]},
];
window.TEST_EX=[
 gapw('Setze ins simple past.','Yesterday Ty {0} (study) and Lily {1} (stop) at the shop.',[['studied'],['stopped']],'studied · stopped',{ref:'regel-ed',tag:'-ed Schreibung'}),
 gapw('Setze ins simple past.','Last summer we {0} (fly) to Spain and {1} (have) a great time.',[['flew'],['had']],'flew · had',{ref:'unregel',tag:'unregelmäßig'}),
 gapw('Setze ins simple past.','My uncle {0} (quit) his job and {1} (go) abroad.',[['quit'],['went']],'quit · went',{ref:'unregel',tag:'unregelmäßig'}),
 gap('Wähle.','Lily {0} lots of photos at the zoo.',[['took','taked','taken']],'take → took',{ref:'unregel',tag:'unregelmäßig'}),
 gap('Wähle.','Josh {0} his phone yesterday.',[['broke','breaked','broken']],'break → broke',{ref:'unregel',tag:'unregelmäßig'}),
 seg('Welche Zeit?',['simple past','simple present'],[['She goes to school by bus.','simple present'],['She went to school by bus yesterday.','simple past'],['We often play football.','simple present']],'Signalwörter',{ref:'signal',tag:'Signalwörter'}),
 wr('Übersetze: <b>Wir haben das Spiel gewonnen.</b>',B('We won the game.','We won the match.'),'won',{ref:'unregel',tag:'unregelmäßig'}),
 det('Finde den Fehler.','Yesterday I [have seen|saw] a film.','simple past',{ref:'fehler'}),
 gapw('Setze ins simple past.','Ty {0} (get) up early and {1} (ride) his bike to the park.',[['got'],['rode']],'got · rode',{ref:'erzaehlen',tag:'Erzählen'}),
];
window.TEST_EX.forEach(e=>{e.sec='Teil 3 · simple past';});
H.setRun({'regel-ed':6,unregel:8,erkennen:5,signal:6,erzaehlen:3,spiel:1,fehler:5,hoeren:3},{test:[0,3]});
const RVG=RV;
window.WGAMES=Object.assign(window.WGAMES||{},{
'mem-i1':{type:'memory',ic:'📚',t:'Verben-Memory 1',n:6,sub:'Finde die Paare: Grundform ↔ simple past.',pairs:IRV.slice(0,24).filter(v=>v!==PAST[v]).map(v=>[v,PAST[v]])},
'mem-i2':{type:'memory',ic:'📚',t:'Verben-Memory 2',n:6,sub:'Noch mehr Verben: Grundform ↔ simple past.',pairs:IRV.slice(24).filter(v=>v!==PAST[v]).map(v=>[v,PAST[v]])},
'race-i':{type:'race',ic:'⚡',t:'Verben-Blitz',secs:60,sub:'Grundform → simple past. Wie viele schaffst du in 60 Sekunden?',q:'simple past von …',items:IRV.map(v=>({p:v,a:PAST[v],o:wrongIrr(v).slice(0,2),why:`${v} – ${PAST[v]}`,say:PAST[v]}))},
'race-r':{type:'race',ic:'✏️',t:'-ed-Rennen',secs:60,sub:'Wähle die Form im simple past.',q:'Grundform:',items:RVG.map(v=>({p:v,a:ed(v),o:[v,s3(v)],why:RW(v).replace(/<[^>]+>/g,''),say:ed(v)}))},
'race-ri':{type:'race',ic:'🔎',t:'Regelmäßig oder unregelmäßig?',secs:60,sub:'Hat das Verb im simple past -ed oder eine eigene Form?',q:'Wähle:',opts:['regelmäßig','unregelmäßig'],items:[...RV.slice(0,12).map(v=>({p:`${v} → ${ed(v)}`,a:'regelmäßig',why:'-ed'})),...IRV.slice(0,12).map(v=>({p:`${v} → ${PAST[v]}`,a:'unregelmäßig',why:'eigene Form'}))]},
'chat-wk':{type:'chat',ic:'💬',t:'Chat: Wie war dein Wochenende?',partner:'Lily',sub:'Lily fragt dich nach dem Wochenende. Wähle immer die richtige Antwort oder Frage. Gezählt wird der <b>erste</b> Versuch.',steps:[
 {them:'Hi! What did you do on Saturday?',opts:['I went to the cinema.','I goed to the cinema.','I go to the cinema yesterday.'],why:'Saturday war vorbei → <b>went</b>.'},
 {them:'Cool! What did you see?'},
 {them:'And then?',opts:['We bought some popcorn and ate it in the film.','We buyed some popcorn and ate it in the film.','We bought some popcorn and eated it in the film.'],why:'buy → bought · eat → ate.'},
 {task:'Sag Lily, dass du Samstag deine Tante besucht hast.',opts:['I visited my aunt on Saturday.','I am visiting my aunt on Saturday.','I visit my aunt on Saturday.'],why:'Der Besuch ist vorbei. Du brauchst das simple past von visit, also visited.'},
 {them:'Nice! I stayed at home and watched TV.'},
 {task:'Sag Lily, dass du am Sonntag mit dem Fahrrad gefahren bist.',opts:['I rode my bike on Sunday.','I ridden my bike on Sunday.','I rided my bike on Sunday.'],why:'ride → rode.'},
 {them:'Wow! Did you take any photos?',opts:['Yes, I took lots of photos.','Yes, I taked lots of photos.','Yes, I did take lots of photo.'],why:'take → took.'}]}
});
H.setIntro({
_lesson:{t:'simple past – Aussagen',was:'Mit dem <b>simple past</b> erzählst du, was <b>früher</b> passiert ist und <b>vorbei</b> ist.',warum:'In der Arbeit musst du Verben ins simple past setzen, auch viele unregelmäßige.',
 schritte:['regelmäßig: -ed (vier Schreibregeln)','unregelmäßig: eigene Form (go – went)','Signalwörter: yesterday, last …, … ago','Alle Personen haben die gleiche Form'],
 bsp:[['Last summer we flew to Spain.','Letzten Sommer sind wir nach Spanien geflogen.','Lily'],['Ty studied for the test.','Ty hat für den Test gelernt.','Ty'],['My uncle quit his job.','Mein Onkel hat seinen Job gekündigt.','']],
 merk:'Alle Personen gleich: played · went · quit',
 fallen:[['I goed home.','I went home.','go ist unregelmäßig.'],['She studyed.','She studied.','Konsonant + y → ied.']]},
'regel-ed':{rule:'+ ed · + d · verdoppeln · y → ied',t:'-ed richtig schreiben',was:'Vier Schreibregeln für regelmäßige Verben.',schritte:[[E('▶️'),'normal: played'],[E('🤫'),'stummes -e: liked'],[E('✌️'),'verdoppeln: planned'],[E('🔁'),'y → ied: tried']],bsp:[['We played football.','Wir haben Fußball gespielt.','Karam']],merk:'play – played · like – liked · plan – planned · try – tried',fallen:[['planed','planned','verdoppeln.']]},
unregel:{rule:'go – went · fly – flew · have – had · quit – quit · take – took',t:'Unregelmäßige Verben',was:'Diese Verben haben eine eigene Form.',schritte:[[E('👀'),'Gruppen lernen'],[E('🧠'),'im Satz üben'],[E('🎮'),'Memory & Blitz']],bsp:[['Ty took the bus.','Ty ist mit dem Bus gefahren.','Ty']],merk:'quit – quit – quit: bleibt gleich!',fallen:[['goed','went','unregelmäßig!']]},
erkennen:{rule:'erst Signalwort, dann: unregelmäßig? sonst -ed',t:'regelmäßig oder unregelmäßig?',was:'So entscheidest du.',schritte:['Signalwort','unregelmäßig?','sonst -ed'],merk:'häufige Verben sind meist unregelmäßig'},
signal:{rule:'yesterday · last … · … ago · in 2019 → simple past',t:'Signalwörter',was:'Zeitwörter verraten die Zeit.',schritte:[[E('🔔'),'Signalwort finden'],[E('⏪'),'simple past']],bsp:[['Two days ago Lily left her phone on the bus.','Vor zwei Tagen hat Lily ihr Handy im Bus liegen lassen.','Lily']],merk:'deutsches Perfekt → oft simple past',fallen:[['Yesterday I have seen it.','Yesterday I saw it.','yesterday → simple past.']]},
erzaehlen:{rule:'alle Verben im simple past',t:'Geschichten erzählen',was:'Eine ganze Geschichte in der Vergangenheit.',schritte:['Verb für Verb','regelmäßig? unregelmäßig?','alle Personen gleich'],merk:'Alle Verben der Geschichte → simple past'},
spiel:{rule:'Memory · Verben-Blitz · -ed-Rennen · Chat',t:'Spiele',was:'Sechs Spiele zum simple past.',schritte:['Start','spielen','Rekord knacken 🏆'],merk:'Jeden Tag eine Runde Verben-Blitz!'},
fehler:{rule:'went · took · studied · planned · flew',t:'Fehlerdetektiv',was:'Typische Fehler finden.',schritte:['lesen','Fehler antippen','prüfen'],merk:'Kein -ed bei unregelmäßigen Verben'},
hoeren:{rule:'Vergangenheitsformen hören',t:'Hören',was:'Vergangenes verstehen.',schritte:[[E('🔊'),'anhören'],[E('✅'),'antworten']],merk:'last / ago / yesterday'}
});
window.CT2&&window.CT2.fix();

})();
window.HUBCAP("ws-past");
(function(){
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

})();
window.HUBCAP("ws-past-fragen");
(function(){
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

})();
window.HUBCAP("ws-goingto");
(function(){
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

})();
window.HUBCAP("ws-asas");
(function(){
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

})();
window.HUBCAP("ws-steigerung");
(function(){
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

})();
window.HUBCAP("ws-mix");
/* <<< Klassenarbeit-Vorbereitung */
/* >>> Klassenarbeit-Training (Dez 2026) */
(function(){
/* Klassenarbeit-Training: Tag 1 von 6 – komplette Klassenarbeit (Dez 2026); Aufgaben kommen aus shared/kt.js */
const {F,card,tip}=H;
const D=0;
window.LESSON={slug:'kt-tag1',title:'Tag 1 · Klassenarbeit',kicker:'Klassenarbeit-Training · Tag 1 von 6',fr:'Teil A–H · Punkte und Note',icon:'📝',color:'#be123c',testN:6,
 intro:'Das ist die <b>Klassenarbeit von Tag 1</b> (ca. 30–40 Minuten, alles in dieser App lösbar). Sie enthält alle wichtigen Themen: simple present, present progressive, simple past, going to, as … as / than und die Steigerung. Am Ende siehst du <b>Punkte und Note</b>. Vorher kannst du unten kurz die Themen wiederholen.<div class="toolbar center" style="margin-top:12px"><a class="btn green big" href="../training/#mini-kt-6-tage__kt-tag1">📝 Klassenarbeit Tag 1 starten</a></div>'};
window.CHAPTERS=KT.chapters(D);
window.TEST_EX=KT.day(D);
H.setRun({present:2,progressive:2,past:2,pastneg:2,goingto:2,asas:2,steigerung:2,mix:2},{});
H.setIntro(KT.intro(D,window.TEST_EX.length));

})();
window.HUBCAP("kt-tag1");
(function(){
/* Klassenarbeit-Training: Tag 2 von 6 – komplette Klassenarbeit (Dez 2026); Aufgaben kommen aus shared/kt.js */
const {F,card,tip}=H;
const D=1;
window.LESSON={slug:'kt-tag2',title:'Tag 2 · Klassenarbeit',kicker:'Klassenarbeit-Training · Tag 2 von 6',fr:'Teil A–H · Punkte und Note',icon:'📝',color:'#c2410c',testN:6,
 intro:'Das ist die <b>Klassenarbeit von Tag 2</b> (ca. 30–40 Minuten, alles in dieser App lösbar). Sie enthält alle wichtigen Themen: simple present, present progressive, simple past, going to, as … as / than und die Steigerung. Am Ende siehst du <b>Punkte und Note</b>. Vorher kannst du unten kurz die Themen wiederholen.<div class="toolbar center" style="margin-top:12px"><a class="btn green big" href="../training/#mini-kt-6-tage__kt-tag2">📝 Klassenarbeit Tag 2 starten</a></div>'};
window.CHAPTERS=KT.chapters(D);
window.TEST_EX=KT.day(D);
H.setRun({present:2,progressive:2,past:2,pastneg:2,goingto:2,asas:2,steigerung:2,mix:2},{});
H.setIntro(KT.intro(D,window.TEST_EX.length));

})();
window.HUBCAP("kt-tag2");
(function(){
/* Klassenarbeit-Training: Tag 3 von 6 – komplette Klassenarbeit (Dez 2026); Aufgaben kommen aus shared/kt.js */
const {F,card,tip}=H;
const D=2;
window.LESSON={slug:'kt-tag3',title:'Tag 3 · Klassenarbeit',kicker:'Klassenarbeit-Training · Tag 3 von 6',fr:'Teil A–H · Punkte und Note',icon:'📝',color:'#a16207',testN:6,
 intro:'Das ist die <b>Klassenarbeit von Tag 3</b> (ca. 30–40 Minuten, alles in dieser App lösbar). Sie enthält alle wichtigen Themen: simple present, present progressive, simple past, going to, as … as / than und die Steigerung. Am Ende siehst du <b>Punkte und Note</b>. Vorher kannst du unten kurz die Themen wiederholen.<div class="toolbar center" style="margin-top:12px"><a class="btn green big" href="../training/#mini-kt-6-tage__kt-tag3">📝 Klassenarbeit Tag 3 starten</a></div>'};
window.CHAPTERS=KT.chapters(D);
window.TEST_EX=KT.day(D);
H.setRun({present:2,progressive:2,past:2,pastneg:2,goingto:2,asas:2,steigerung:2,mix:2},{});
H.setIntro(KT.intro(D,window.TEST_EX.length));

})();
window.HUBCAP("kt-tag3");
(function(){
/* Klassenarbeit-Training: Tag 4 von 6 – komplette Klassenarbeit (Dez 2026); Aufgaben kommen aus shared/kt.js */
const {F,card,tip}=H;
const D=3;
window.LESSON={slug:'kt-tag4',title:'Tag 4 · Klassenarbeit',kicker:'Klassenarbeit-Training · Tag 4 von 6',fr:'Teil A–H · Punkte und Note',icon:'📝',color:'#15803d',testN:6,
 intro:'Das ist die <b>Klassenarbeit von Tag 4</b> (ca. 30–40 Minuten, alles in dieser App lösbar). Sie enthält alle wichtigen Themen: simple present, present progressive, simple past, going to, as … as / than und die Steigerung. Am Ende siehst du <b>Punkte und Note</b>. Vorher kannst du unten kurz die Themen wiederholen.<div class="toolbar center" style="margin-top:12px"><a class="btn green big" href="../training/#mini-kt-6-tage__kt-tag4">📝 Klassenarbeit Tag 4 starten</a></div>'};
window.CHAPTERS=KT.chapters(D);
window.TEST_EX=KT.day(D);
H.setRun({present:2,progressive:2,past:2,pastneg:2,goingto:2,asas:2,steigerung:2,mix:2},{});
H.setIntro(KT.intro(D,window.TEST_EX.length));

})();
window.HUBCAP("kt-tag4");
(function(){
/* Klassenarbeit-Training: Tag 5 von 6 – komplette Klassenarbeit (Dez 2026); Aufgaben kommen aus shared/kt.js */
const {F,card,tip}=H;
const D=4;
window.LESSON={slug:'kt-tag5',title:'Tag 5 · Klassenarbeit',kicker:'Klassenarbeit-Training · Tag 5 von 6',fr:'Teil A–H · Punkte und Note',icon:'📝',color:'#0e7490',testN:6,
 intro:'Das ist die <b>Klassenarbeit von Tag 5</b> (ca. 30–40 Minuten, alles in dieser App lösbar). Sie enthält alle wichtigen Themen: simple present, present progressive, simple past, going to, as … as / than und die Steigerung. Am Ende siehst du <b>Punkte und Note</b>. Vorher kannst du unten kurz die Themen wiederholen.<div class="toolbar center" style="margin-top:12px"><a class="btn green big" href="../training/#mini-kt-6-tage__kt-tag5">📝 Klassenarbeit Tag 5 starten</a></div>'};
window.CHAPTERS=KT.chapters(D);
window.TEST_EX=KT.day(D);
H.setRun({present:2,progressive:2,past:2,pastneg:2,goingto:2,asas:2,steigerung:2,mix:2},{});
H.setIntro(KT.intro(D,window.TEST_EX.length));

})();
window.HUBCAP("kt-tag5");
(function(){
/* Klassenarbeit-Training: Tag 6 von 6 – komplette Klassenarbeit (Dez 2026); Aufgaben kommen aus shared/kt.js */
const {F,card,tip}=H;
const D=5;
window.LESSON={slug:'kt-tag6',title:'Tag 6 · Klassenarbeit',kicker:'Klassenarbeit-Training · Tag 6 von 6',fr:'Teil A–H · Punkte und Note',icon:'📝',color:'#6d28d9',testN:6,
 intro:'Das ist die <b>Klassenarbeit von Tag 6</b> (ca. 30–40 Minuten, alles in dieser App lösbar). Sie enthält alle wichtigen Themen: simple present, present progressive, simple past, going to, as … as / than und die Steigerung. Am Ende siehst du <b>Punkte und Note</b>. Vorher kannst du unten kurz die Themen wiederholen.<div class="toolbar center" style="margin-top:12px"><a class="btn green big" href="../training/#mini-kt-6-tage__kt-tag6">📝 Klassenarbeit Tag 6 starten</a></div>'};
window.CHAPTERS=KT.chapters(D);
window.TEST_EX=KT.day(D);
H.setRun({present:2,progressive:2,past:2,pastneg:2,goingto:2,asas:2,steigerung:2,mix:2},{});
H.setIntro(KT.intro(D,window.TEST_EX.length));

})();
window.HUBCAP("kt-tag6");
/* <<< Klassenarbeit-Training */
/* >>> Lückentext-Training (Dez 2026) */
(function(){
/* Lückentext-Training: Tag 1 von 3 – Mehrfach-Lücken-Aufgaben zu allen Klassenarbeits-Themen (Dez 2026); Aufgaben kommen aus shared/lt.js */
const D=0;
window.LESSON={slug:'lt-tag1',title:'Tag 1 · Lückentexte',kicker:'Lückentext-Training · Tag 1 von 3',fr:'Teil A–H · Punkte pro Lücke · Note',icon:'✍️',color:'#0e7490',testN:6,
 intro:'Das ist das <b>Lückentext-Training von Tag 1</b> (ca. 40–45 Minuten, alles in dieser App lösbar): kurze Texte und Gespräche mit mehreren Lücken zu <b>allen Themen der Klassenarbeit</b>. Du erkennst die Zeit, bildest die Verbform und schreibst bei Fragen auch die passende Kurzantwort. Am Ende siehst du <b>Punkte, Prozent und Note</b>. Vorher kannst du unten kurz die Regeln wiederholen.<div class="toolbar center" style="margin-top:12px"><a class="btn green big" href="../training/#mini-lt-3-tage__lt-tag1">✍️ Lückentext-Arbeit Tag 1 starten</a></div>'};
window.CHAPTERS=LT.chapters(D);
window.TEST_EX=LT.day(D);
window.CT2&&window.CT2.fix();
H.setRun({present:2,progressive:2,past:2,pastneg:2,goingto:2,asas:2,steigerung:2,mix:2},{});
H.setIntro(LT.intro(D,window.TEST_EX.length,window.TEST_EX.reduce((a,e)=>a+e.ans.length,0)));

})();
window.HUBCAP("lt-tag1");
(function(){
/* Lückentext-Training: Tag 2 von 3 – Mehrfach-Lücken-Aufgaben zu allen Klassenarbeits-Themen (Dez 2026); Aufgaben kommen aus shared/lt.js */
const D=1;
window.LESSON={slug:'lt-tag2',title:'Tag 2 · Lückentexte',kicker:'Lückentext-Training · Tag 2 von 3',fr:'Teil A–H · Punkte pro Lücke · Note',icon:'✍️',color:'#7c3aed',testN:6,
 intro:'Das ist das <b>Lückentext-Training von Tag 2</b> (ca. 40–45 Minuten, alles in dieser App lösbar): kurze Texte und Gespräche mit mehreren Lücken zu <b>allen Themen der Klassenarbeit</b>. Du erkennst die Zeit, bildest die Verbform und schreibst bei Fragen auch die passende Kurzantwort. Am Ende siehst du <b>Punkte, Prozent und Note</b>. Vorher kannst du unten kurz die Regeln wiederholen.<div class="toolbar center" style="margin-top:12px"><a class="btn green big" href="../training/#mini-lt-3-tage__lt-tag2">✍️ Lückentext-Arbeit Tag 2 starten</a></div>'};
window.CHAPTERS=LT.chapters(D);
window.TEST_EX=LT.day(D);
window.CT2&&window.CT2.fix();
H.setRun({present:2,progressive:2,past:2,pastneg:2,goingto:2,asas:2,steigerung:2,mix:2},{});
H.setIntro(LT.intro(D,window.TEST_EX.length,window.TEST_EX.reduce((a,e)=>a+e.ans.length,0)));

})();
window.HUBCAP("lt-tag2");
(function(){
/* Lückentext-Training: Tag 3 von 3 – Mehrfach-Lücken-Aufgaben zu allen Klassenarbeits-Themen (Dez 2026); Aufgaben kommen aus shared/lt.js */
const D=2;
window.LESSON={slug:'lt-tag3',title:'Tag 3 · Lückentexte',kicker:'Lückentext-Training · Tag 3 von 3',fr:'Teil A–H · Punkte pro Lücke · Note',icon:'✍️',color:'#c2410c',testN:6,
 intro:'Das ist das <b>Lückentext-Training von Tag 3</b> (ca. 40–45 Minuten, alles in dieser App lösbar): kurze Texte und Gespräche mit mehreren Lücken zu <b>allen Themen der Klassenarbeit</b>. Du erkennst die Zeit, bildest die Verbform und schreibst bei Fragen auch die passende Kurzantwort. Am Ende siehst du <b>Punkte, Prozent und Note</b>. Vorher kannst du unten kurz die Regeln wiederholen.<div class="toolbar center" style="margin-top:12px"><a class="btn green big" href="../training/#mini-lt-3-tage__lt-tag3">✍️ Lückentext-Arbeit Tag 3 starten</a></div>'};
window.CHAPTERS=LT.chapters(D);
window.TEST_EX=LT.day(D);
window.CT2&&window.CT2.fix();
H.setRun({present:2,progressive:2,past:2,pastneg:2,goingto:2,asas:2,steigerung:2,mix:2},{});
H.setIntro(LT.intro(D,window.TEST_EX.length,window.TEST_EX.reduce((a,e)=>a+e.ans.length,0)));

})();
window.HUBCAP("lt-tag3");
/* <<< Lückentext-Training */
(function(){var W=window,ALL=[],TR={};W.HUB_WRITERS={};W.HUB_ORDER.forEach(function(slug){var h=W.HUBL[slug];Object.assign(TR,h.TR);Object.assign(W.HUB_WRITERS,h.WR);
 var tag=function(e){e._slug=slug;e._L=h.L;if(e.ref)e.ref=slug+':'+e.ref;};
 h.C.forEach(function(c){c.lid=c.id;c.id=slug+':'+c.id;c.slug=slug;c.c=c.c||h.L.color;c.ex.forEach(tag);ALL.push(c);});
 h.T.forEach(tag);ALL.push({id:slug+':test',lid:'test',slug:slug,title:'Abschlusstest · '+h.L.title,icon:'🏆',c:'#c8102e',lv:3,extra:true,noTest:true,take:0,ex:h.T});});
 W.LESSON={slug:'en-training',title:'Training',fr:'',icon:'🎯',color:'#0f766e',merk:'',intro:''};W.CHAPTERS=ALL;W.TRACKS=TR;W.TEST_EX=[];})();
