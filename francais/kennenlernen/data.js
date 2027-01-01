/* Lektion: Sich vorstellen & kennenlernen (Wochenend-Training 28.11.2026 · Unité 1) */
const {F,G,dlg,merk,attn,tip,hoer,card,reveal,grp,spk}=H;
const {mc,gap,gapw,ord,wr,mt,dl,mul,seg,det,zl}=X;
window.LESSON={slug:'kennenlernen',title:'Sich vorstellen & kennenlernen',kicker:'Wochenend-Training 28.–29.11.',fr:'Salut! Je m’appelle … · Tu es nouveau?',icon:'👋',color:'#2563eb',testN:8,
 intro:'Du triffst Yann an deiner französischen Partnerschule. Hier lernst du alles, was du dafür brauchst: <b>begrüßen</b>, <b>dich vorstellen</b>, nach dem <b>Namen</b> fragen, sagen, <b>woher</b> du kommst und in welcher <b>Klasse</b> du bist, <b>nouveau / nouvelle</b>, <b>c’est … / ce sont …</b> und dich <b>verabschieden</b>. Zum Schluss schreibst du ganze Dialoge – genau wie in der Arbeit.'};
const LS=window.LS,LC=LS.C,LE=LS.E;
/* Dialog zum Entdecken */
const D1=[
 ['Clara','Salut! Je m’appelle Clara. Et toi, comment tu t’appelles?','Hallo! Ich heiße Clara. Und du, wie heißt du?'],
 ['Karim','Salut, Clara! Je m’appelle Karim.','Hallo, Clara! Ich heiße Karim.'],
 ['Clara','Tu es nouveau?','Bist du neu?'],
 ['Karim','Oui, je suis nouveau. Je suis de Berlin.','Ja, ich bin neu. Ich komme aus Berlin.'],
 ['Clara','Cool! Voilà Théo. Nous sommes en sixième A.','Cool! Das ist Théo. Wir sind in der 6A.'],
 ['Karim','Moi, je suis en sixième B, dans la classe de madame Fournier.','Ich bin in der 6B, in der Klasse von Frau Fournier.'],
 ['Théo','Regarde, Karim! Ce sont les surveillants.','Schau mal, Karim! Das sind die Aufsichtspersonen.'],
 ['Karim','Et la fille avec Jade, c’est qui?','Und das Mädchen bei Jade, wer ist das?'],
 ['Clara','C’est Yasmine. C’est l’amie de Jade.','Das ist Yasmine. Das ist Jades Freundin.'],
 ['Théo','Oh, c’est la récré! À plus, Karim!','Oh, es ist Pause! Bis später, Karim!'],
 ['Karim','À plus!','Bis später!']];
const C1=[['Clara','Voilà Clara.','Das ist Clara.'],['Théo','Et la fille avec Clara, c’est qui?','Und das Mädchen bei Clara, wer ist das?'],['Clara','C’est Yasmine. C’est l’amie de Clara.','Das ist Yasmine. Das ist Claras Freundin.']];
const C2=[['Jade','Voilà Noah.','Das ist Noah.'],['Samira','Et le garçon avec Noah, c’est qui?','Und der Junge bei Noah, wer ist das?'],['Jade','C’est Karim. C’est l’ami de Noah.','Das ist Karim. Das ist Noahs Freund.']];
const TAB_HI=`<table class="t"><tr><th>Was willst du sagen?</th><th>Französisch</th></tr>
 <tr><td>👋 Hallo! (zu Freunden)</td><td>${F('Salut!')}</td></tr>
 <tr><td>👋 Guten Tag! (zu allen, auch Erwachsenen)</td><td>${F('Bonjour!')} · ${F('Bonjour, Madame!')} · ${F('Bonjour, Monsieur!')}</td></tr>
 <tr><td>🙋 Ich heiße Arjen.</td><td>${F('Je m’appelle Arjen.')} · ${F('Moi, c’est Arjen.')}</td></tr>
 <tr><td>❓ Wie heißt du?</td><td>${F('Comment tu t’appelles?')} · ${F('Tu t’appelles comment?')}</td></tr>
 <tr><td>❓ Und du? · Und Sie?</td><td>${F('Et toi?')} · ${F('Et vous?')} <span class="wo-de">(zu Erwachsenen)</span></td></tr>
 <tr><td>🙂 Wie geht’s? – Gut, und dir?</td><td>${F('Ça va?')} – ${F('Ça va, et toi?')}</td></tr></table>`;
const TAB_BYE=`<table class="t"><tr><th>Tschüss sagen</th><th>Französisch</th></tr>
 <tr><td>Auf Wiedersehen!</td><td>${F('Au revoir!')}</td></tr><tr><td>Tschüss! (zu Freunden)</td><td>${F('Salut!')}</td></tr>
 <tr><td>Bis später!</td><td>${F('À plus!')}</td></tr><tr><td>Bis morgen!</td><td>${F('À demain!')}</td></tr><tr><td>Bis bald!</td><td>${F('À bientôt!')}</td></tr></table>`;
window.CHAPTERS=[
/* 1 */
{id:'entdecken',kind:'Einstieg',icon:'🔎',title:'Entdecken: Premier jour!',sub:'Clara lernt den neuen Schüler Karim kennen',lv:1,
html:card('Lies mit und hör zu','📖','<p>Erster Schultag am Collège. Clara lernt Karim kennen. Oben spielst du den ganzen Dialog ab, neben jeder Sprechblase einen einzelnen Satz. <b>Sprich laut mit!</b></p>'+dlg('Premier jour au collège',D1,{bg:'cour'}))
 +reveal('🔍 Welche Sätze brauchst du, wenn du jemanden kennenlernst?',`<ul><li>Begrüßen: ${F('Salut!')}</li><li>Name sagen und fragen: ${F('Je m’appelle Clara.')} ${F('Comment tu t’appelles?')}</li><li>Neu? ${F('Tu es nouveau?')} – ${F('Oui, je suis nouveau.')}</li><li>Woher? ${F('Je suis de Berlin.')}</li><li>Klasse: ${F('Nous sommes en sixième A.')}</li><li>Jemanden zeigen: ${F('Voilà Théo.')} ${F('C’est Yasmine.')} ${F('Ce sont les surveillants.')}</li><li>Tschüss: ${F('À plus!')}</li></ul>`),
ex:[
 mc('Was bedeutet «Comment tu t’appelles?»',['Wie heißt du?','Wie geht es dir?','Woher kommst du?','Wer ist das?'],'<i>Comment</i> = wie · <i>tu t’appelles</i> = du heißt. Also: Wie heißt du?',{say:'Comment tu t’appelles?'}),
 mc('Was bedeutet «Tu es nouveau?»',['Bist du neu?','Bist du nett?','Bist du Karim?','Bist du in der 6A?'],'<i>tu es</i> = du bist · <i>nouveau</i> = neu.',{say:'Tu es nouveau?'}),
 mc('Was bedeutet «Je suis de Berlin.»',['Ich komme aus Berlin.','Ich wohne in Berlin.','Ich bin in Berlin.','Ich fahre nach Berlin.'],'<i>être de</i> + Ort = aus … kommen. Je suis de Berlin. = Ich komme aus Berlin.',{say:'Je suis de Berlin.'}),
 mc('Was bedeutet «Ce sont les surveillants.»',['Das sind die Aufsichtspersonen.','Das ist der Lehrer.','Sie sind auf dem Schulhof.','Das sind die Schüler.'],'<i>Ce sont</i> = das sind (mehrere) · <i>les surveillants</i> = die Aufsichtspersonen.',{say:'Ce sont les surveillants.'}),
 mc('Was bedeutet «C’est la récré!»',['Es ist Pause!','Das ist der Schulhof!','Das ist die Klasse!','Es ist Schulschluss!'],'<i>la récré</i> (kurz für <i>la récréation</i>) = die Pause. Der Schulhof heißt <i>la cour</i>.',{say:'C’est la récré!'}),
 mc('Karim sagt: «Je suis en sixième B.» Was heißt das?',['Ich bin in der 6B.','Ich bin sechs Jahre alt.','Ich komme aus der 6B.','Ich bin der Sechste.'],'<i>en sixième B</i> = in der Klasse 6B.',{say:'Je suis en sixième B.'}),
 mt('Was gehört zusammen?',[['Salut!','Hallo!'],['À plus!','Bis später!'],['Voilà Théo.','Das ist Théo.'],['C’est qui?','Wer ist das?'],['Regarde!','Schau mal!']],'Diese Sätze brauchst du in jedem Kennenlern-Dialog.',{say:[['','Salut! À plus! Voilà Théo. C’est qui? Regarde!']]}),
 mul('Mit welchen Sätzen verabschiedest du dich? Tippe alle an.',[['À plus!',1],['À demain!',1],['Au revoir!',1],['Bonjour!',0],['Ça va?',0],['Voilà!',0]],'À plus! (bis später) · À demain! (bis morgen) · Au revoir! (auf Wiedersehen). <i>Bonjour</i> und <i>Ça va?</i> sagst du zur Begrüßung.',{sub:'Mehrere sind richtig.'}),
]},
/* 2 */
{id:'begruessen',kind:'Regel',icon:'🙋',title:'Begrüßen, vorstellen, verabschieden',sub:'Salut! · Je m’appelle … · Comment tu t’appelles? · À plus!',lv:1,
html:card('Begrüßen und vorstellen','👋',TAB_HI)+card('Verabschieden','🚪',TAB_BYE)
 +merk('⭐ So schreibst du „heißen“ richtig',`<ul><li>${F('Je m’appelle Arjen.')} – <b>m’</b> + appe<b>ll</b>e (2 × p, 2 × l, am Ende -e)</li><li>${F('Comment tu t’appelles?')} – <b>t’</b> + appe<b>ll</b>e<b>s</b> (bei tu immer <b>-s</b>!)</li><li>${F('Il s’appelle Yann.')} · ${F('Elle s’appelle Nora.')} – <b>s’</b> + appelle</li></ul>`)
 +attn(`<table class="t"><tr><th>✗ falsch</th><th>✓ richtig</th><th>Warum?</th></tr><tr><td><s>Comment tu t’appelle?</s></td><td>${F('Comment tu t’appelles?')}</td><td>tu → Endung <b>-es</b></td></tr><tr><td><s>Je m’apelle …</s></td><td>${F('Je m’appelle …')}</td><td>2 × p und 2 × l</td></tr><tr><td><s>Salut, Monsieur Lepage!</s></td><td>${F('Bonjour, Monsieur!')}</td><td>Zu Erwachsenen sagt man <b>Bonjour</b>.</td></tr></table>`),
ex:[
 seg('Begrüßung oder Verabschiedung?',['👋 Begrüßung','🚪 Tschüss'],[['Bonjour, Madame!','👋 Begrüßung'],['À plus!','🚪 Tschüss'],['À demain, Yann!','🚪 Tschüss'],['Salut, ça va?','👋 Begrüßung'],['Au revoir, Monsieur!','🚪 Tschüss']],'Bonjour / Salut, ça va? = Begrüßung · À plus / À demain / Au revoir = Tschüss.'),
 gap('Ergänze.','Salut! Je {0} Arjen.',[['m’appelle','t’appelles','appelle']],'ich → <b>je m’appelle</b>.'),
 gap('Ergänze die Frage.','Et toi, comment tu {0}?',[['t’appelles','m’appelle','t’appelle']],'du → <b>tu t’appelles</b> – mit -s am Ende!'),
 gap('Ergänze.','Voilà Yann. Il {0} Yann.',[['s’appelle','t’appelles','m’appelle']],'er → <b>il s’appelle</b>.'),
 mc('Wie fragst du ein Kind nach seinem Namen?',['Comment tu t’appelles?','Comment je m’appelle?','Tu es de Strasbourg?','C’est qui?'],'Wie heißt du? = <b>Comment tu t’appelles?</b> (oder: Tu t’appelles comment?)',{fr:true}),
 mc('Du begrüßt Monsieur Lepage, den Lehrer. Was passt?',['Bonjour, Monsieur!','Salut, Lepage!','À plus, Monsieur!','Ça va, toi?'],'Zu Erwachsenen: <b>Bonjour, Monsieur / Madame!</b> – <i>Salut</i> nur zu Freunden.',{fr:true}),
 mc('Du verabschiedest dich bis <b>morgen</b>.',['À demain!','À plus!','Bonjour!','Voilà!'],'Bis morgen = <b>À demain!</b> · Bis später = À plus!',{fr:true}),
 mc('Du verabschiedest dich bis <b>später</b>.',['À plus!','À demain!','Ça va?','Merci!'],'Bis später = <b>À plus!</b>',{fr:true}),
 wr('Schreibe auf Französisch: „Wie heißt du?“',['Comment tu t’appelles?','Tu t’appelles comment?','Comment t’appelles-tu?'],'Comment tu t’appelles? – t’ + appelles (pp, ll, -es).',{lv:2}),
 wr('Schreibe auf Französisch: „Hallo! Ich heiße Arjen.“',['Salut! Je m’appelle Arjen.','Bonjour! Je m’appelle Arjen.','Salut! Moi, c’est Arjen.'],'Salut! Je m’appelle Arjen. – m’ + appelle.',{lv:2}),
 wr('Schreibe auf Französisch: „Bis später, Yann!“',['À plus, Yann!','À tout à l’heure, Yann!'],'Bis später = <b>À plus!</b> – mit à (Akzent!).',{lv:2}),
 ord('Bilde die Frage.',['Et toi,','comment','tu','t’appelles','?'],'Et toi, comment tu t’appelles?',['Et toi, tu t’appelles comment?'],{lv:2}),
]},
/* 3 */
{id:'herkunft',kind:'Regel',icon:'📍',title:'Woher kommst du? In welcher Klasse bist du?',sub:'Je suis de Kaiserslautern · en sixième D · la classe de madame Martin',lv:1,
html:card('Woher kommst du?','📍',`<p>Für die <b>Herkunft</b> nimmst du <b>être de</b> + Ort:</p><ul><li>${F('Je suis de Kaiserslautern.')} – Ich komme aus Kaiserslautern.</li><li>${F('Tu es de Paris?')} – Kommst du aus Paris?</li><li>${F('Yann est de Strasbourg.')} – Yann kommt aus Straßburg.</li><li>${F('Lukas est de Leipzig? – Non, il est de Berlin.')}</li></ul><p class="legend">Achtung: ${F('à la maison')} heißt „zu Hause“ – das ist keine Herkunft!</p>`)
 +card('In welcher Klasse bist du?','🏫',`<p>Für die <b>Klassenstufe</b> nimmst du <b>en</b> – ohne Artikel:</p><ul><li>${F('Je suis en sixième D.')} – Ich bin in der 6D.</li><li>${F('Nous sommes en sixième A.')} – Wir sind in der 6A.</li><li>${F('Tu es en cinquième B?')} – Bist du in der 7B?</li></ul><p>In Frankreich zählen die Klassen <b>rückwärts</b>: <b>la sixième</b> = 6. Klasse, <b>la cinquième</b> = 7. Klasse.</p><p>Für die Klasse <b>einer Lehrerin / eines Lehrers</b> sagst du <b>la classe de</b> …:</p><ul><li>${F('Je suis dans la classe de madame Martin.')}</li><li>${F('Je suis avec Valentine en sixième B, la classe de madame Martin.')}</li></ul>`)
 +attn(`<table class="t"><tr><th>✗ falsch</th><th>✓ richtig</th><th>Warum?</th></tr><tr><td><s>Je suis à la maison.</s></td><td>${F('Je suis de Kaiserslautern.')}</td><td>Woher? → <b>être de</b> + Ort</td></tr><tr><td><s>Je suis dans la sixième D.</s></td><td>${F('Je suis en sixième D.')}</td><td>Klassenstufe → <b>en</b></td></tr><tr><td><s>la classe à madame Martin</s></td><td>${F('la classe de madame Martin')}</td><td>von = <b>de</b></td></tr></table>`),
ex:[
 mc('Du sagst, woher du kommst (Kaiserslautern).',['Je suis de Kaiserslautern.','Je suis à la maison.','Je suis en Kaiserslautern.','Je m’appelle Kaiserslautern.'],'Woher? → <b>Je suis de</b> + Ort. <i>à la maison</i> heißt „zu Hause“.',{fr:true}),
 gap('Ergänze.','Lukas est {0} Leipzig?',[['de','à la','en']],'Herkunft → <b>être de</b> + Ort.'),
 gap('Ergänze.','Clément et moi, nous sommes {0} sixième A.',[['en','de','dans']],'Klassenstufe → <b>en</b> sixième A.'),
 gap('Ergänze.','Je suis dans la classe {0} madame Martin.',[['de','en','à']],'die Klasse <b>von</b> Frau Martin = la classe <b>de</b> madame Martin.'),
 seg('de, en oder dans?',['de','en','dans'],[['Je suis … Kaiserslautern.','de'],['Clément est … sixième A.','en'],['Tu es … la classe de monsieur Lepage?','dans'],['Nora est … Strasbourg.','de'],['Nous sommes … cinquième B.','en']],'Herkunft → de · Klassenstufe → en · in der Klasse von … → dans la classe de …'),
 mc('Was bedeutet «Je suis en cinquième B.»?',['Ich bin in der 7B.','Ich bin in der 5B.','Ich komme aus der 5B.','Ich bin fünf Jahre alt.'],'In Frankreich zählt man rückwärts: <b>la cinquième</b> = die 7. Klasse, <b>la sixième</b> = die 6. Klasse.',{say:'Je suis en cinquième B.'}),
 wr('Übersetze: „Ich komme aus Kaiserslautern.“',['Je suis de Kaiserslautern.','Moi, je suis de Kaiserslautern.'],'Herkunft → <b>Je suis de</b> Kaiserslautern.',{lv:2,must:true}),
 wr('Übersetze: „Wir sind in der 6A.“',['Nous sommes en sixième A.','On est en sixième A.','Nous sommes en 6e A.','Nous sommes en 6A.'],'Nous sommes <b>en</b> sixième A.',{lv:2}),
 wr('Übersetze: „Ich bin in der Klasse von Herrn Lepage.“',['Je suis dans la classe de monsieur Lepage.','Je suis dans la classe de M. Lepage.'],'Je suis dans la classe <b>de</b> monsieur Lepage.',{lv:2}),
 ord('Bilde den Satz: „Ich bin mit Valentine in der 6B, der Klasse von Frau Martin.“',['Je suis','avec Valentine','en sixième B,','la classe','de madame Martin.'],'Je suis avec Valentine en sixième B, la classe de madame Martin.',['Je suis en sixième B, avec Valentine, la classe de madame Martin.'],{lv:2}),
 wr('Übersetze: „Kommst du aus Paris?“',['Tu es de Paris?','Est-ce que tu es de Paris?'],'Tu es <b>de</b> Paris? – Frage = Stimme hoch.',{lv:2}),
]},
/* 4 */
{id:'nouveau',kind:'Regel',icon:'👦👧',title:'Junge oder Mädchen? nouveau · nouvelle · l’ami · l’amie',sub:'Das Wort passt sich an die Person an, über die man spricht',lv:1,
html:card('Ein Junge – ein Mädchen','👦👧',`<p>Manche Wörter verändern sich, je nachdem, ob es um einen <b>Jungen</b> oder ein <b>Mädchen</b> geht:</p>${window.V.agree()}<p class="legend">Man hört bei l’ami / l’amie keinen Unterschied – aber man <b>schreibt</b> ihn!</p>`)
 +merk('⭐ Wichtig: Um wen geht es?',`<ul><li>Yann fragt <b>dich</b> (Arjen, ein Junge): ${F('Tu es nouveau?','Yann')} – du antwortest: ${F('Oui, je suis nouveau.','Arjen')}</li><li>Yann fragt <b>Nora</b> (ein Mädchen): ${F('Tu es nouvelle?','Yann')} – Nora: ${F('Oui, je suis nouvelle.','Nora')}</li><li>Flore ist ein Mädchen: ${F('C’est l’amie de Francine.')} · Karim ist ein Junge: ${F('C’est l’ami de Noah.')}</li></ul>`)
 +attn(`<table class="t"><tr><th>✗ falsch</th><th>✓ richtig</th><th>Warum?</th></tr><tr><td><s>(Arjen) Je suis nouvelle.</s></td><td>${F('Je suis nouveau.')}</td><td>👦 Du bist ein Junge → nouveau</td></tr><tr><td><s>Flore, c’est l’ami de Francine.</s></td><td>${F('Flore, c’est l’amie de Francine.')}</td><td>👧 Freundin → l’amie</td></tr><tr><td><s>Nora? Il est nouvelle.</s></td><td>${F('Nora? Elle est nouvelle.')}</td><td>👧 Mädchen → elle</td></tr></table>`),
ex:[
 seg('nouveau oder nouvelle?',['nouveau','nouvelle'],[[grp('m')+' Arjen: Je suis …','nouveau'],[grp('f')+' Nora: Je suis …','nouvelle'],[grp('m')+' Yann fragt Arjen: Tu es …?','nouveau'],[grp('f')+' Clara fragt Valentine: Tu es …?','nouvelle'],[grp('m')+' Clément est …','nouveau']],'Junge → <b>nouveau</b> · Mädchen → <b>nouvelle</b>. Entscheidend ist die Person, um die es geht.'),
 seg('l’ami oder l’amie?',['l’ami','l’amie'],[[grp('f')+' Flore, c’est … de Francine.','l’amie'],[grp('m')+' Karim, c’est … de Noah.','l’ami'],[grp('f')+' Yasmine, c’est … de Clara.','l’amie'],[grp('m')+' Tim, c’est … de David.','l’ami']],'Freund (Junge) → <b>l’ami</b> · Freundin (Mädchen) → <b>l’amie</b>.'),
 gap('Monsieur Lepage fragt dich (Arjen):','Tu es {0}?',[['nouveau','nouvelle','nouveaux']],'👦 Du bist ein Junge → <b>nouveau</b>.'),
 gap('Ergänze.','Voilà Nora. {0} est nouvelle.',[['Elle','Il','Elles']],'👧 Nora ist ein Mädchen → <b>elle</b>.'),
 gap('Ergänze.','Et voilà Flore dans la classe. C’est {0} de Francine.',[['l’amie','l’ami','le ami']],'👧 Flore → <b>l’amie</b> (mit -e).'),
 mc('Ein Junge sagt: „Ich bin neu.“',['Je suis nouveau.','Je suis nouvelle.','Je suis nouveaux.','Je es nouveau.'],'👦 je suis + <b>nouveau</b>.',{fr:true}),
 mc('Welcher Satz ist richtig? (Sara ist ein Mädchen.)',['Sara est l’amie de Lara.','Sara est l’ami de Lara.','Sara est le ami de Lara.','Sara est la amie de Lara.'],'👧 l’<b>amie</b> – und vor Vokal immer <b>l’</b> (nie le / la ami).',{fr:true}),
 wr('Übersetze (du bist ein Junge): „Ja, ich bin neu.“',['Oui, je suis nouveau.'],'👦 Oui, je suis <b>nouveau</b>.',{lv:2,must:true}),
 wr('Übersetze: „Das ist Flore, die Freundin von Francine.“',['C’est Flore, l’amie de Francine.','C’est Flore. C’est l’amie de Francine.','Voilà Flore, l’amie de Francine.'],'👧 l’<b>amie</b> de Francine.',{lv:2}),
 wr('Übersetze: „Bist du neu, Nora?“',['Tu es nouvelle, Nora?','Nora, tu es nouvelle?','Est-ce que tu es nouvelle, Nora?'],'👧 Nora ist ein Mädchen → tu es <b>nouvelle</b>.',{lv:2}),
 wr('Schreibe das Wort richtig: „nouvau“ (neu, Junge)',['nouveau'],'n-o-u-v-<b>eau</b>.',{lv:2}),
]},
/* 5 */
{id:'cest-qui',kind:'Szenen',icon:'🎭',title:'Szenen: Et la fille avec Clara, c’est qui?',sub:'Jemanden zeigen und vorstellen: Voilà … · C’est … · Ce sont …',lv:2,
html:card('C’est qui?','💬','<p>Lies die zwei Mini-Dialoge. Achte auf <b>la fille → l’amie</b> und <b>le garçon → l’ami</b>.</p>'+dlg('La fille avec Clara',C1,{bg:'cour'})+dlg('Le garçon avec Noah',C2,{bg:'cour'}))
 +merk('⭐ Jemanden zeigen',`<ul><li>${F('Voilà Clément.')} – Das ist / Da ist Clément.</li><li>${F('C’est Clément.')} – Das ist Clément. (<b>eine</b> Person)</li><li>${F('Ce sont les surveillants.')} – Das sind die Aufsichtspersonen. (<b>mehrere</b>)</li><li>${F('C’est la récré!')} – Es ist Pause!</li></ul>`),
ex:[
 dl('Ergänze den Dialog (Barbara / Marie).',[['Clara','Voilà Barbara.'],['Théo','Et la {0} avec Barbara, c’est qui?'],['Clara','C’est Marie. C’est {1} de Barbara.']],[['fille','garçon','fils'],['l’amie','l’ami','la amie']],'Marie ist ein Mädchen → <b>la fille</b> · <b>l’amie</b>.'),
 dl('Ergänze den Dialog (Pascal / Simon).',[['Jade','Voilà Pascal.'],['Samira','Et le {0} avec Pascal, c’est qui?'],['Jade','C’est Simon. C’est {1} de Pascal.']],[['garçon','fille','frère'],['l’ami','l’amie','le ami']],'Simon ist ein Junge → <b>le garçon</b> · <b>l’ami</b>.'),
 dl('Ergänze den Dialog (Sonia / Nora).',[['Théo','Voilà Sonia.'],['Clara','Et la fille avec Sonia, {0} qui?'],['Théo','{1} Nora. C’est l’amie de Sonia.']],[['c’est','ce sont','elle est'],['C’est','Il est','Ce sont']],'Wer ist das? → <b>c’est qui?</b> – <b>C’est</b> Nora.'),
 gapw('Schreibe die fehlenden Wörter (Lara / Sara).','– Voilà Lara.<br>– Et la fille avec Lara, {0} qui?<br>– C’est Sara. C’est {1} de Lara.',[['c’est'],['l’amie']],'c’est qui? · Sara ist ein Mädchen → l’amie.',{lv:2}),
 gapw('Schreibe die fehlenden Wörter (David / Tim).','– Voilà David.<br>– Et le {0} avec David, c’est qui?<br>– C’est Tim. C’est {1} de David.',[['garçon'],['l’ami']],'Tim ist ein Junge → le garçon · l’ami.',{lv:2}),
 mc('Yann zeigt auf zwei Aufsichtspersonen: „Das sind die Aufsichtspersonen.“',['Ce sont les surveillants.','Ils sont le surveillant.','C’est les surveillants.','Ce sont le surveillant.'],'Das sind … (mehrere) → <b>Ce sont les</b> surveillant<b>s</b>.',{fr:true,must:true}),
 mc('Yann stellt dir Clément vor: „Das ist Clément.“',['C’est Clément.','Il est Clément.','Ce sont Clément.','Elle est Clément.'],'Das ist + Name → <b>C’est</b> Clément.',{fr:true}),
 mc('„Es ist Pause!“',['C’est la récré!','C’est la cour!','Ce sont la récré!','Il est la récréation!'],'Pause = <b>la récré</b> (la récréation). <i>la cour</i> ist der Schulhof.',{fr:true}),
 wr('Übersetze: „Und der Junge bei Noah, wer ist das?“',['Et le garçon avec Noah, c’est qui?','Et le garçon avec Noah, qui est-ce?'],'Et le garçon avec Noah, c’est qui?',{lv:3}),
 wr('Übersetze: „Schau mal! Das sind die Aufsichtspersonen.“',['Regarde! Ce sont les surveillants.','Regarde! Ce sont les surveillantes.'],'Regarde! <b>Ce sont les</b> surveillants.',{lv:3,must:true}),
]},
/* 6 */
{id:'dialog',kind:'Training ★★★',icon:'📝',title:'Dialoge schreiben – wie in der Arbeit',sub:'Zeile für Zeile nach deutschen Vorgaben',lv:3,keepOrder:true,
html:tip('So sieht die Aufgabe in der Arbeit aus: Du bekommst auf Deutsch gesagt, <b>was</b> jemand sagt, und schreibst es auf Französisch. Pro Zeile gibt es <b>2 Punkte</b>. Wichtig sind die <b>Kernteile</b> – Groß-/Kleinschreibung und Satzzeichen sind egal.<br><b>Checkliste:</b> Junge → nouveau · Mädchen → nouvelle · Woher? → je suis de … · Das sind … → ce sont les … · Klasse → en sixième …','📝'),
ex:[
 zl('Tu es à l’école en France et tu discutes avec Yann. Écris le dialogue. – Schreibe den Dialog.',[
  {de:'1. Du begrüßt Yann, stellst dich vor und fragst nach seinem Namen.',sol:['Salut! Je m’appelle Arjen. Comment tu t’appelles?','Salut! Je m’appelle Arjen. Et toi, tu t’appelles comment?'],core:[LC.GREET,LC.NAME,LC.ASK],voice:'Arjen'},
  {de:'2. Yann stellt sich vor und fragt, ob du neu an der Schule bist.',who:'Yann',voice:'Yann',sol:['Je m’appelle Yann. Tu es nouveau?','Moi, c’est Yann. Tu es nouveau?'],core:[['Je m’appelle Yann',/je m'?\s?appelle yann|moi c'?\s?est yann/],['Tu es nouveau?',/tu es nouveau/]],errs:[LE.NOUVELLE_M]},
  {de:'3. Du bejahst und teilst Yann mit, woher du kommst.',voice:'Arjen',sol:['Oui, je suis nouveau. Je suis de Kaiserslautern.'],core:[LC.OUI,['Je suis de + Ort',/je suis de (?!a\b|la\b|le\b|l')[a-z]+/]],errs:[LE.DEMAISON,LE.NOUVELLE_M]},
  {de:'4. Yann stellt dir Clément vor und sagt, dass die beiden in der 6A sind.',who:'Yann',voice:'Yann',sol:['C’est Clément. Nous sommes en sixième A.','Voilà Clément. Nous sommes en sixième A.'],core:[['C’est / Voilà Clément',/(c'?\s?est|voila) clement/],['Nous sommes en sixième A',/(nous sommes|on est) en (sixieme|6e?|6 e) ?a\b/]],errs:[LE.NOUSSONT,LE.DANSCLASSE]},
  {de:'5. Du sagst, dass du mit Valentine zusammen in der 6B bist, der Klasse von Frau Martin.',voice:'Arjen',sol:['Je suis avec Valentine en sixième B, la classe de madame Martin.','Valentine et moi, nous sommes en sixième B, la classe de madame Martin.'],core:[['avec Valentine',/avec valentine|valentine et moi/],['en sixième B',/en (sixieme|6e?|6 e) ?b\b/],['la classe de madame Martin',/classe de (madame|mme) martin/]],errs:[LE.DANSCLASSE]},
  {de:'6. Yann zeigt auf zwei Personen auf dem Hof und sagt, dass das die Aufsichtspersonen sind.',who:'Yann',voice:'Yann',sol:['Regarde! Ce sont les surveillants.'],core:[LC.CESONT,LC.SURV],errs:[LE.ILSSONTLE,LE.PLS]},
  {de:'7. Yann fügt hinzu, dass Pause ist. Dann verabschiedet er sich.',who:'Yann',voice:'Yann',sol:['C’est la récré! À plus!','C’est la récréation! Au revoir!'],core:[LC.RECRE,LC.BYE],errs:[LE.COUR]},
  {de:'8. Du verabschiedest dich von Yann bis später.',voice:'Arjen',sol:['À plus, Yann!'],core:[['À plus',/\ba plus\b/]]}],'Musterdialog: siehe Lösung.',{must:true}),
 zl('Dein französischer Austauschpartner Hugo besucht deine Schule. Schreibe den Dialog.',[
  {de:'1. Du begrüßt Hugo und fragst, wie es ihm geht.',voice:'Arjen',sol:['Salut, Hugo! Ça va?','Bonjour, Hugo! Ça va?'],core:[LC.GREET,LC.CAVA]},
  {de:'2. Er antwortet: Gut, und dir?',who:'Hugo',voice:'Yann',sol:['Ça va, et toi?','Ça va bien, et toi?'],core:[['Ça va',/\bca va\b/],['et toi?',/\bet toi\b/]]},
  {de:'3. Du sagst, in welche Klasse du gehst (6D).',voice:'Arjen',sol:['Je suis en sixième D.'],core:[LC.EN6D],errs:[LE.DANSCLASSE]},
  {de:'4. Er fragt, ob du in der Klasse von Herrn Lepage bist.',who:'Hugo',voice:'Yann',sol:['Tu es dans la classe de monsieur Lepage?'],core:[['Tu es …?',/\btu es\b/],['dans la classe de monsieur Lepage',/dans la classe de (monsieur|m) lepage/]]},
  {de:'5. Du verneinst und sagst, dass du in der Klasse von Frau Martin bist.',voice:'Arjen',sol:['Non. Je suis dans la classe de madame Martin.'],core:[LC.NON,['Je suis dans la classe de madame Martin',/je suis dans la classe de (madame|mme) martin/]]},
  {de:'6. Du zeigst auf ein Mädchen und sagst, dass das Nora ist. Sie ist neu.',voice:'Arjen',sol:['C’est Nora. Elle est nouvelle.','Voilà Nora. Elle est nouvelle.'],core:[['C’est / Voilà Nora',/(c'?\s?est|voila) nora/],['Elle est nouvelle',/\belle est nouvelle\b/]],errs:[LE.IL_F,LE.NOUVEAU_F]},
  {de:'7. Du verabschiedest dich bis morgen.',voice:'Arjen',sol:['À demain, Hugo!','Au revoir, Hugo! À demain!'],core:[['À demain',/\ba demain\b/]]}],'Musterdialog: siehe Lösung.'),
 zl('Du zeigst Yann deine Freundinnen. Schreibe die Sätze.',[
  {de:'1. Du sagst: Das ist Flore. Sie ist die Freundin von Francine.',voice:'Arjen',sol:['C’est Flore. C’est l’amie de Francine.','Voilà Flore. Elle est l’amie de Francine.'],core:[['C’est / Voilà Flore',/(c'?\s?est|voila) flore/],['l’amie de Francine',/l'?\s?amie de francine/]],errs:[LE.LAMI_F,LE.IL_F]},
  {de:'2. Du sagst: Flore und Nora sind in der 6B.',voice:'Arjen',sol:['Flore et Nora sont en sixième B.','Elles sont en sixième B.'],core:[['… sont',/\bsont\b/],['en sixième B',/en (sixieme|6e?|6 e) ?b\b/]],errs:[LE.DANSCLASSE]},
  {de:'3. Du sagst: Sie (die beiden Mädchen) sind aus Berlin.',voice:'Arjen',sol:['Elles sont de Berlin.'],core:[['Elles sont',/\belles sont\b/],['de Berlin',/\bde berlin\b/]],errs:[LE.ILS_F,LE.DEMAISON]},
  {de:'4. Yann fragt: Und die zwei Frauen auf dem Hof, wer ist das?',who:'Yann',voice:'Yann',sol:['Et les deux dames dans la cour, c’est qui?','Et les deux femmes dans la cour, c’est qui?'],core:[['dans la cour',/dans la cour/],['c’est qui?',/c'?\s?est qui|qui est ce/]]},
  {de:'5. Du antwortest: Das sind die Aufsichtspersonen, Frau Leroc und Frau Marty.',voice:'Arjen',sol:['Ce sont les surveillantes, madame Leroc et madame Marty.'],core:[LC.CESONT,['les surveillantes',/\bles surveillantes\b/]],errs:[LE.ILSSONTLE,LE.PLS,[/\bles surveillants\b/,'👩👩 Zwei Frauen → les surveillant<b>es</b> (weiblich, Plural).']]}],'Musterlösung: siehe Lösung.'),
]},
/* 7 */
{id:'spiel',kind:'Spiel',icon:'💬',title:'Spiel: Chat mit Yann',sub:'Wähle im Chat immer die richtige Antwort',lv:2,openHtml:true,
html:'<div class="wg" data-wg="chat-yann" style="--c:#2563eb"></div>'+tip('Nach dem Chat: Bei <b>„Jetzt üben“</b> baust du die wichtigsten Sätze noch einmal selbst.','💡'),
ex:[
 ord('Bilde den Satz.',['Moi,','je suis','en sixième D','.'],'Moi, je suis en sixième D.',[]),
 ord('Bilde den Satz.',['Salut!','Je m’appelle','Arjen.','Je suis','de Kaiserslautern.'],'Salut! Je m’appelle Arjen. Je suis de Kaiserslautern.',[]),
 ord('Bilde die Frage.',['Et','la fille','avec Clément,','c’est qui','?'],'Et la fille avec Clément, c’est qui?',[]),
 ord('Bilde den Satz.',['Regarde!','Ce sont','les surveillants.'],'Regarde! Ce sont les surveillants.',[]),
 ord('Bilde den Satz.',['Oh,','c’est','la récré!','À plus,','Yann!'],'Oh, c’est la récré! À plus, Yann!',[]),
]},
/* 8 */
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv',sub:'Finde die typischen Fehler – deine Stolpersteine',lv:2,
html:attn(`<table class="t"><tr><th>✗ falsch</th><th>✓ richtig</th></tr><tr><td><s>Comment tu t’appelle?</s></td><td>${F('Comment tu t’appelles?')}</td></tr><tr><td><s>(Arjen) Je suis nouvelle.</s></td><td>${F('Je suis nouveau.')}</td></tr><tr><td><s>Je suis à la maison.</s> (Woher?)</td><td>${F('Je suis de Kaiserslautern.')}</td></tr><tr><td><s>Ils sont le surveillant.</s></td><td>${F('Ce sont les surveillants.')}</td></tr><tr><td><s>C’est l’ami de Francine.</s> (Flore)</td><td>${F('C’est l’amie de Francine.')}</td></tr><tr><td><s>Clement</s></td><td>${F('Clément')} – mit Akzent!</td></tr></table>`,'Attention! Diese Fehler passieren oft')
 +tip('<b>Detektiv-Trick:</b> Frag bei jedem Satz: <b>Junge oder Mädchen?</b> · <b>einer oder mehrere?</b> · <b>Woher / welche Klasse?</b>','🔍'),
ex:[
 det('Finde die Fehler im Dialog.','Salut! Je [m’appelles|m’appelle] Arjen. Et toi, comment tu [t’appelle|t’appelles]? – Je m’appelle Yann. Tu es nouveau?','Je m’appelle (pp, ll) · tu t’appelles (mit -s).'),
 det('Finde die Fehler. (Arjen ist ein Junge.)','Oui, je suis [nouvelle|nouveau]. Je suis [à la maison|de Kaiserslautern]. Je suis en sixième D.','Junge → nouveau · Woher? → je suis de + Ort.'),
 det('Finde die Fehler.','Regarde! [Ils sont|Ce sont] [le surveillant|les surveillants]. C’est la récré. À plus!','Das sind … (mehrere) → Ce sont les surveillants.'),
 det('Finde die Fehler.','Voilà Flore. C’est [l’ami|l’amie] de Francine. [Il|Elle] est en sixième B.','Flore ist ein Mädchen → l’amie · elle.'),
 det('Finde die Fehler.','Voilà madame Leroc et madame Marty. [Ils|Elles] sont dans la cour. Ce sont les [surveillants|surveillantes].','Zwei Frauen → elles · les surveillantes.'),
 wr('Verbessere den Satz: «Je suis dans la sixième D.»',['Je suis en sixième D.'],'Klassenstufe → <b>en</b> sixième D.',{lv:2}),
 wr('Verbessere den Satz: «Clément sont l’ami de Yann.»',['Clément est l’ami de Yann.'],'Clément ist eine Person. Deshalb passt <b>est</b>.',{lv:2}),
 mc('Welcher Satz ist <b>falsch</b>?',['Nora? Il est nouvelle.','Nora? Elle est nouvelle.','Yann? Il est nouveau.','Clément? Il est de Paris.'],'Nora ist ein Mädchen → <b>Elle</b> est nouvelle.',{fr:true}),
]},
/* 9 */
{id:'hoeren',kind:'Hören',icon:'🎧',title:'Hören & Aussprache',sub:'Genau hinhören: Wer? Woher? Welche Klasse?',lv:2,
html:hoer(`<ul><li>${F('Je m’appelle')} [ʒə mapɛl] – das e am Ende hört man nicht.</li><li>${F('nouveau')} [nuvo] – ${F('nouvelle')} [nuvɛl]: bei nouvelle hört man das <b>l</b>!</li><li>${F('Ce sont')} [sə sɔ̃] – ${F('Ils sont')} [il sɔ̃]: hör auf den Anfang.</li><li>${F('l’ami')} und ${F('l’amie')} klingen <b>gleich</b> – den Unterschied siehst du nur beim Schreiben.</li></ul>`),
ex:[
 mc('Hör zu: Woher kommt Yann?',['aus Straßburg','aus Paris','aus Berlin','aus Kaiserslautern'],'«Je suis de Strasbourg.» = Ich komme aus Straßburg.',{au:[['Yann','Salut! Je m’appelle Yann. Je suis de Strasbourg.']]}),
 mc('Hör zu: In welcher Klasse ist Nora?',['in der 7B','in der 6B','in der 5B','in der 6A'],'«Je suis en cinquième B.» – la cinquième = 7. Klasse.',{au:[['Nora','Bonjour! Je suis Nora. Je suis en cinquième B.']]}),
 mc('Hör zu: Wer wird gefragt – ein Junge oder ein Mädchen?',['ein Mädchen (nouvelle)','ein Junge (nouveau)'],'Man hört das <b>l</b> am Ende: nouve<b>lle</b> → ein Mädchen.',{au:[['Yann','Tu es nouvelle?']],say:false}),
 mc('Hör zu: Was sagt Clément?',['Bis morgen, Arjen!','Bis später, Arjen!','Hallo, Arjen!','Auf Wiedersehen, Arjen!'],'«À demain!» = Bis morgen!',{au:[['Clément','À demain, Arjen!']]}),
 seg('Hör zu: Begrüßung oder Verabschiedung?',['👋 Begrüßung','🚪 Tschüss'],[['Satz 1','👋 Begrüßung','Bonjour, Madame!'],['Satz 2','🚪 Tschüss','Au revoir, Monsieur!'],['Satz 3','🚪 Tschüss','À plus!'],['Satz 4','👋 Begrüßung','Salut, ça va?']],'Bonjour / Salut, ça va? → Begrüßung · Au revoir / À plus → Tschüss.',{sub:'Tippe auf 🔊 und wähle dann.'}),
 gapw('Hör zu und ergänze.','Comment tu {0}?',[['t’appelles']],'Comment tu t’appelles? – t’ + appelles.',{au:'Comment tu t’appelles?'}),
 gapw('Hör zu und ergänze.','Je suis {0} Kaiserslautern. Je suis {1} sixième D.',[['de'],['en']],'Je suis de Kaiserslautern. Je suis en sixième D.',{au:[['Arjen','Je suis de Kaiserslautern. Je suis en sixième D.']]}),
 gapw('Hör zu und ergänze.','{0} les surveillants. C’est la {1}!',[['Ce sont'],['récré']],'Ce sont les surveillants. C’est la récré!',{au:[['Yann','Ce sont les surveillants. C’est la récré!']]}),
]},
];
window.TEST_EX=[
 wr('Übersetze: „Wie heißt du?“',['Comment tu t’appelles?','Tu t’appelles comment?','Comment t’appelles-tu?'],'Comment tu t’appelles?'),
 wr('Übersetze: „Ich komme aus Kaiserslautern.“',['Je suis de Kaiserslautern.','Moi, je suis de Kaiserslautern.'],'Je suis de Kaiserslautern.'),
 wr('Übersetze (Arjen spricht): „Ja, ich bin neu.“',['Oui, je suis nouveau.'],'Junge → nouveau.'),
 wr('Übersetze: „Das sind die Aufsichtspersonen.“',['Ce sont les surveillants.','Ce sont les surveillantes.'],'Ce sont les surveillants.'),
 wr('Übersetze: „Wir sind in der 6A.“',['Nous sommes en sixième A.','On est en sixième A.','Nous sommes en 6e A.','Nous sommes en 6A.'],'Nous sommes en sixième A.'),
 wr('Übersetze: „Es ist Pause! Bis später!“',['C’est la récré! À plus!','C’est la récréation! À plus!'],'C’est la récré! À plus!'),
 wr('Übersetze: „Und das Mädchen bei Clara, wer ist das?“',['Et la fille avec Clara, c’est qui?','Et la fille avec Clara, qui est-ce?'],'Et la fille avec Clara, c’est qui?'),
 gapw('Ergänze den Dialog.','Yann: Salut! Je m’appelle Yann. Et toi, comment tu {0}?<br>Arjen: Je m’appelle Arjen. Je suis {1} Kaiserslautern. Je suis {2} sixième D.',[['t’appelles'],['de'],['en']],'tu t’appelles · je suis de … · en sixième D.'),
 gap('Wähle die richtigen Wörter.','Voilà Flore. C’est {0} de Francine. {1} est en sixième B.',[['l’amie','l’ami','la amie'],['Elle','Il','Elles']],'Flore ist ein Mädchen → l’amie · Elle.'),
 mc('Du (Arjen) antwortest auf «Tu es nouveau?»:',['Oui, je suis nouveau.','Oui, je suis nouvelle.','Oui, tu es nouveau.','Oui, il est nouveau.'],'Von dir selbst: je suis · Junge: nouveau.',{fr:true}),
];
H.setRun({entdecken:4,begruessen:5,herkunft:5,nouveau:5,'cest-qui':4,dialog:1,spiel:2,fehler:3,hoeren:4},{dialog:[0],test:[0,2]});
window.WGAMES=Object.assign(window.WGAMES||{},{
'chat-yann':{type:'chat',ic:'💬',t:'Chat mit Yann',partner:'Yann',sub:'Yann aus deiner Partnerschule schreibt dir. Wähle immer die passende Antwort. Gezählt wird, was beim <b>ersten</b> Versuch richtig ist.',steps:[
 {them:'Salut! Je m’appelle Yann. Et toi, comment tu t’appelles?',opts:['Salut, Yann! Je m’appelle Arjen.','Salut! Tu t’appelles Arjen.','Au revoir, Yann!'],why:'Yann fragt nach deinem Namen → <b>Je m’appelle</b> Arjen.'},
 {them:'Tu es nouveau?',opts:['Oui, je suis nouveau.','Oui, je suis nouvelle.','Oui, tu es nouveau.'],why:'Du bist ein Junge → <b>nouveau</b>. Und über dich selbst: <b>je suis</b>.'},
 {them:'Tu es de Paris?',opts:['Non, je suis de Kaiserslautern.','Non, je suis à la maison.','Oui, je suis de Kaiserslautern.'],why:'Paris? Nein → <b>Non</b>. Woher → <b>Je suis de</b> + Ort.'},
 {them:'Moi, je suis en sixième A. Et toi?',opts:['Moi, je suis en sixième D.','Moi, tu es en sixième D.','Moi, je suis dans la sixième D.'],why:'Klasse → <b>je suis en</b> sixième D.'},
 {them:'Regarde! C’est Clément. C’est mon ami.',opts:['Salut, Clément!','Au revoir, Clément!','C’est qui?'],why:'Du lernst Clément kennen → begrüßen: <b>Salut!</b>'},
 {task:'Du zeigst auf ein Mädchen bei Clément und fragst, wer das ist.',opts:['Et la fille avec Clément, c’est qui?','Et le garçon avec Clément, c’est qui?','Et la fille avec Clément, ce sont qui?'],why:'Mädchen = <b>la fille</b> · Wer ist das? = <b>c’est qui?</b>'},
 {them:'C’est Nora. C’est l’amie de Clément. Elle est nouvelle aussi.'},
 {them:'Et voilà madame Leroc et madame Marty. Ce sont les surveillantes.',task:'Du sagst: „Sie sind auf dem Schulhof.“',opts:['Elles sont dans la cour.','Ils sont dans la cour.','Elle est dans la cour.'],why:'Zwei Frauen → <b>elles sont</b>.'},
 {them:'Oh! C’est la récré. À plus, Arjen!',task:'Du verabschiedest dich bis später.',opts:['À plus, Yann!','Bonjour, Yann!','À la maison, Yann!'],why:'Bis später = <b>À plus!</b>'}]}});
H.setIntro({
_lesson:{t:'Sich vorstellen & kennenlernen',
 was:'Du lernst jemanden an der französischen Schule kennen: Du <b>begrüßt</b>, sagst deinen <b>Namen</b>, fragst nach seinem, sagst, <b>woher</b> du kommst und in welcher <b>Klasse</b> du bist – und verabschiedest dich.',
 warum:'Genau so eine Aufgabe kommt in der Arbeit: <b>Dialog Zeile für Zeile</b> nach deutschen Vorgaben. Wer die festen Sätze sicher kann, holt hier viele Punkte.',
 schritte:['Begrüßen: Salut! / Bonjour!','Name: Je m’appelle … – Comment tu t’appelles?','Neu? Woher? Klasse? – Je suis nouveau · Je suis de … · Je suis en sixième D.','Zeigen: Voilà … · C’est … · Ce sont les …','Tschüss: À plus! · À demain! · Au revoir!'],
 bsp:[['Salut! Je m’appelle Arjen. Comment tu t’appelles?','Hallo! Ich heiße Arjen. Wie heißt du?','Arjen'],['Tu es nouveau? – Oui, je suis nouveau.','Bist du neu? – Ja, ich bin neu.','Yann'],['Je suis de Kaiserslautern.','Ich komme aus Kaiserslautern.','Arjen'],['Ce sont les surveillants. C’est la récré!','Das sind die Aufsichtspersonen. Es ist Pause!','Yann']],
 merk:'Woher? → je suis de … · Klasse → en sixième … · Junge → nouveau · Mädchen → nouvelle · mehrere → ce sont les …',
 fallen:[['Comment tu t’appelle?','Comment tu t’appelles?','tu → <b>-es</b>.'],['Je suis à la maison.','Je suis de Kaiserslautern.','📍 Woher? → <b>Je suis de</b> + Ort.'],['Ils sont le surveillant.','Ce sont les surveillants.','👥 Das sind … → <b>Ce sont les</b> …']]},
entdecken:{rule:'Die wichtigsten Kennenlern-Sätze: Salut! · Je m’appelle … · Comment tu t’appelles? · Tu es nouveau? · Je suis de … · À plus!',t:'Entdecken: Premier jour!',
 was:'Clara lernt Karim kennen. Du hörst und liest den ganzen Dialog und findest die wichtigsten Sätze.',
 warum:'Wenn du die Sätze einmal im Zusammenhang gehört hast, kannst du sie dir viel leichter merken.',
 schritte:['Dialog einmal ganz anhören.','Satz für Satz mitlesen und laut nachsprechen.','Die Aufgaben lösen.'],
 bsp:[['Tu es nouveau?','Bist du neu?','Clara'],['Je suis de Berlin.','Ich komme aus Berlin.','Karim'],['C’est la récré!','Es ist Pause!','Théo']],
 merk:'Erst hören, dann nachsprechen, dann schreiben.',fallen:['<i>la cour</i> = der Schulhof · <i>la récré</i> = die Pause.']},
begruessen:{rule:'Hallo = Salut (Freunde) / Bonjour (alle) · Ich heiße = je m’appelle · Wie heißt du? = Comment tu t’appelles? · Bis später = À plus · Bis morgen = À demain',t:'Begrüßen, vorstellen, verabschieden',
 was:'Feste Sätze zum Begrüßen, Vorstellen und Verabschieden.',
 warum:'Sie kommen in jedem Dialog vor – und in der Arbeit gibt es dafür sichere Punkte, wenn die Schreibweise stimmt.',
 schritte:['Mit wem sprichst du? Freund → Salut · Erwachsene → Bonjour, Madame / Monsieur.','Name: je m’appelle (m’ + appelle).','Frage: Comment tu t’appelles? (t’ + appelles mit -s).','Tschüss: À plus! (später) · À demain! (morgen) · Au revoir!'],
 bsp:[['Salut! Je m’appelle Arjen.','Hallo! Ich heiße Arjen.','Arjen'],['Comment tu t’appelles?','Wie heißt du?','Yann'],['Bonjour, Monsieur!','Guten Tag!','Arjen'],['À plus, Yann!','Bis später, Yann!','Arjen']],
 merk:'je m’appelle · tu t’appelles · il / elle s’appelle',
 fallen:[['Comment tu t’appelle?','Comment tu t’appelles?','tu → immer <b>-s</b>.'],['Je m’apelle Arjen.','Je m’appelle Arjen.','2 × p, 2 × l.']]},
herkunft:{rule:'Woher? → être de + Ort (Je suis de Kaiserslautern.) · Klasse → en sixième D · Klasse von … → la classe de madame Martin',t:'Woher kommst du? In welcher Klasse bist du?',
 was:'Du sagst, woher du kommst und in welcher Klasse du bist.',
 warum:'In der Arbeit kam genau das dran: „Du teilst Yann mit, wo du herkommst.“ Die Antwort ist <b>Je suis de Kaiserslautern.</b>',
 schritte:['Woher? → Je suis <b>de</b> + Stadt.','Klassenstufe → <b>en</b> sixième / cinquième + Buchstabe.','Klasse einer Lehrerin → <b>dans la classe de</b> madame …'],
 bsp:[['Je suis de Kaiserslautern.','Ich komme aus Kaiserslautern.','Arjen'],['Je suis en sixième D.','Ich bin in der 6D.','Arjen'],['Je suis dans la classe de madame Martin.','Ich bin in der Klasse von Frau Martin.','Valentine']],
 merk:'de = aus (Herkunft) · en = in (Klassenstufe)',
 fallen:[['Je suis à la maison.','Je suis de Kaiserslautern.','<i>à la maison</i> = zu Hause.'],['Je suis dans la sixième D.','Je suis en sixième D.','Klassenstufe → <b>en</b>.']]},
nouveau:{rule:'Junge → nouveau / l’ami · Mädchen → nouvelle / l’amie – es zählt die Person, um die es geht.',t:'nouveau · nouvelle · l’ami · l’amie',
 was:'Manche Wörter haben eine Form für Jungen und eine für Mädchen.',
 warum:'Hier hast du in der Arbeit Punkte verloren: Du bist ein Junge → <b>nouveau</b>. Flore ist ein Mädchen → <b>l’amie</b>.',
 schritte:['Um wen geht es?','Junge → nouveau, l’ami, il.','Mädchen → nouvelle, l’amie, elle.'],
 bsp:[['Tu es nouveau, Arjen?','Bist du neu, Arjen?','Yann'],['Tu es nouvelle, Nora?','Bist du neu, Nora?','Yann'],['C’est l’amie de Francine.','Das ist Francines Freundin.','Arjen']],
 merk:'👦 nouveau · l’ami · il — 👧 nouvelle · l’amie · elle',
 fallen:[['(Arjen) Je suis nouvelle.','Je suis nouveau.','👦 Junge → nouveau.'],['Flore, c’est l’ami de Francine.','Flore, c’est l’amie de Francine.','👧 Freundin → l’amie.']]},
'cest-qui':{rule:'Wer ist das? → C’est + Name. Mehrere → Ce sont les … · la fille → l’amie · le garçon → l’ami',t:'Szenen: C’est qui?',
 was:'Du zeigst jemanden und sagst, wer das ist – wie in den Dialogen aus dem Buch.',
 warum:'Mit <b>c’est</b> und <b>ce sont</b> stellst du Personen vor. Das brauchst du in fast jedem Dialog.',
 schritte:['Voilà … = Das ist / Da ist …','Wer ist das? → c’est qui?','Eine Person → C’est … · mehrere → Ce sont les …'],
 bsp:[['Et la fille avec Clara, c’est qui?','Und das Mädchen bei Clara, wer ist das?','Théo'],['C’est Yasmine. C’est l’amie de Clara.','Das ist Yasmine. Das ist Claras Freundin.','Clara'],['Ce sont les surveillants.','Das sind die Aufsichtspersonen.','Yann']],
 merk:'eine Person → C’est … · mehrere → Ce sont les …',
 fallen:[['Ils sont le surveillant.','Ce sont les surveillants.','Das sind … → Ce sont les …'],['C’est la cour! (Pause)','C’est la récré!','Pause = la récré.']]},
dialog:{rule:'Zeile für Zeile: jede Zeile 2 Punkte – Kernteile richtig: Name, nouveau/nouvelle, je suis de …, en sixième …, ce sont les …',t:'Dialoge schreiben',
 was:'Du schreibst ganze Dialoge nach deutschen Vorgaben – genau wie in der Arbeit.',
 warum:'So bekommst du Routine. Jede Zeile wird mit Punkten bewertet – wie beim Lehrer.',
 schritte:['Deutsche Vorgabe lesen: Wer spricht? Mit wem?','Passenden festen Satz wählen.','Junge/Mädchen, einer/mehrere prüfen.','Akzente und Apostroph kontrollieren.'],
 bsp:[['Salut! Je m’appelle Arjen. Comment tu t’appelles?','Du begrüßt Yann und fragst nach seinem Namen.','Arjen'],['Oui, je suis nouveau. Je suis de Kaiserslautern.','Du bejahst und sagst, woher du kommst.','Arjen']],
 merk:'Keine Teilaufgabe auslassen – auch ein halber Satz bringt Punkte!',
 fallen:['Teilaufgabe leer gelassen = 0 Punkte. Schreib immer etwas!']},
spiel:{rule:'Im Chat: Name (je m’appelle) · nouveau · je suis de … · en sixième … · c’est qui? · elles sont · À plus!',t:'Spiel: Chat mit Yann',
 was:'Ein Chat mit Yann – du wählst immer die passende Antwort.',schritte:['Lies, was Yann schreibt.','Wähle die passende Antwort.','Danach: Sätze selbst bauen (Jetzt üben).'],
 merk:'Erst lesen, dann antworten.'},
fehler:{rule:'Prüfe: tu t’appelles (-s) · Junge nouveau / Mädchen nouvelle · Woher → je suis de · mehrere → ce sont les · Freundin → l’amie · Akzente',t:'Fehlerdetektiv',
 was:'Hier findest du die Fehler, die oft passieren.',schritte:['Satz zweimal lesen.','Junge / Mädchen? einer / mehrere?','Falsches Wort antippen.'],
 merk:'Detektiv-Fragen: Wer? Wie viele? Woher?',fallen:[['Je suis à la maison.','Je suis de Kaiserslautern.','Herkunft → de.']]},
hoeren:{rule:'Genau hinhören: nouveau [nuvo] / nouvelle [nuvɛl] · ce sont / ils sont · de (Herkunft) / en (Klasse)',t:'Hören & Aussprache',
 was:'Du hörst kurze Sätze und verstehst, wer spricht, woher er kommt und in welche Klasse er geht.',schritte:['Erst anhören.','Auf Schlüsselwörter achten (de …, en …).','Antworten, dann Transkript lesen.'],
 merk:'Hören → verstehen → schreiben',fallen:['l’ami und l’amie klingen gleich – beim Schreiben aufpassen!']}
});
(function(){const V=window.V;
window.HERO=window.HERO||{};window.HERO.kennenlernen='<div class="aset" style="justify-content:center">'+V.who(['Arjen','Yann','Nora'])+'</div>';
H.patchIntro({
_lesson:{vis:'<div class="aset">'+V.who(['Arjen','Yann'])+'</div>'+V.train('Je/p|suis/v|de Kaiserslautern./r')},
herkunft:{vis:V.train('Je/p|suis/v|de Kaiserslautern./r')+V.train('Je/p|suis/v|en sixième D./r')},
nouveau:{vis:window.V.agree()},
'cest-qui':{vis:V.vs('Ils/p|sont/v|le surveillant./r','Ce/p|sont/v|les surveillants./r')}
});
})();
window.WO&&window.WO.fix();
