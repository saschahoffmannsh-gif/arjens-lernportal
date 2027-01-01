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
