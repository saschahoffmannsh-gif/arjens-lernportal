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
