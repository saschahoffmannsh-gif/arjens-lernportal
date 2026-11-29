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
