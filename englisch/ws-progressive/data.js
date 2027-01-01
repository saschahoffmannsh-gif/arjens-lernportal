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
