/* Lektion: être, Personalpronomen & c’est / ce sont (Wochenend-Training 28.11.2026) */
const {F,G,conj,dlg,merk,attn,tip,hoer,card,reveal,grp,spk}=H;
const {mc,gap,gapw,ord,wr,mt,dl,mul,seg,det,zl}=X;
window.LESSON={slug:'etre-pronoms',title:'être, Pronomen & c’est / ce sont',kicker:'Wochenend-Training 28.–29.11.',fr:'je suis · tu es · il est … · c’est / ce sont',icon:'🙋',color:'#ea580c',testN:8,
 intro:'Das wichtigste Verb überhaupt: <b>être</b> (sein). Dazu die <b>Personalpronomen</b> (je, tu, il, elle, nous, vous, ils, elles) – mit den Fallen <b>elle/elles</b> für Mädchen und Frauen und <b>vous</b> als ihr <i>und</i> Sie. Und du lernst, wann man <b>c’est / ce sont</b> sagt.'};
const LS=window.LS,LC=LS.C,LE=LS.E;
const ETRE=[['je','suis','ich bin'],['tu','es','du bist'],['il / elle / on','est','er / sie / man ist'],['nous','sommes','wir sind'],['vous','êtes','ihr seid / Sie sind'],['ils / elles','sont','sie sind']];
const TAB_ETRE=`<table class="t"><tr><th>Pronomen</th><th>être</th><th>Deutsch</th></tr>${ETRE.map(r=>`<tr><td><b>${r[0]}</b></td><td>${F(r[1])}</td><td>${r[2]}</td></tr>`).join('')}</table>`;
const TAB_PRON=`<table class="t"><tr><th></th><th>Pronomen</th><th>Wann?</th></tr>
<tr><td>👤</td><td>${F('je')} (j’ vor Vokal)</td><td>ich</td></tr>
<tr><td>👉</td><td>${F('tu')}</td><td>du – zu einem Kind, Freund, Familie</td></tr>
<tr><td>${grp('m')}</td><td>${F('il')}</td><td>er – ein Junge, ein Mann (auch: le prof, le collège …)</td></tr>
<tr><td>${grp('f')}</td><td>${F('elle')}</td><td>sie – <b>ein</b> Mädchen, <b>eine</b> Frau (auch: la classe …)</td></tr>
<tr><td>👥</td><td>${F('nous')}</td><td>wir</td></tr>
<tr><td>🫵🫵 / 🎩</td><td>${F('vous')}</td><td>ihr (mehrere) <b>oder</b> Sie (höflich, zu einem Erwachsenen)</td></tr>
<tr><td>${grp('mf')}</td><td>${F('ils')}</td><td>sie – mehrere Jungen <b>oder</b> gemischt (Jungen + Mädchen)</td></tr>
<tr><td>${grp('ff')}</td><td>${F('elles')}</td><td>sie – <b>nur</b> Mädchen / Frauen</td></tr></table>`;
window.CHAPTERS=[
/* 1 */
{id:'formen',kind:'Regel',icon:'🧩',title:'être – alle Formen',sub:'je suis · tu es · il/elle est · nous sommes · vous êtes · ils/elles sont',lv:1,
html:card('être = sein','🧩',TAB_ETRE+'<p class="legend">Die Formen sind unregelmäßig – du musst sie auswendig lernen. Sprich sie laut wie einen Rap: <i>je suis, tu es, il est, elle est …</i></p>')
 +merk('⭐ Schreib-Tipps',`<ul><li>${F('tu es')} – kein -t! · ${F('il est')} – mit -t (stumm)</li><li>${F('vous êtes')} – mit <b>ê</b> (Dach)</li><li>${F('nous sommes')} – 2 × m · ${F('ils sont')} – mit -t</li></ul>`),
ex:[
 mt('Was gehört zusammen?',[['je','suis'],['tu','es'],['il','est'],['nous','sommes'],['vous','êtes'],['elles','sont']],'je suis · tu es · il est · nous sommes · vous êtes · elles sont'),
 gap('Ergänze être.','Je {0} Arjen.',[['suis','es','est']],'je → <b>suis</b>.'),
 gap('Ergänze être.','Tu {0} de Paris?',[['es','est','êtes']],'tu → <b>es</b>.'),
 gap('Ergänze être.','Nous {0} en sixième D.',[['sommes','sont','êtes']],'nous → <b>sommes</b>.'),
 gap('Ergänze être.','Vous {0} madame Martin?',[['êtes','sommes','es']],'vous → <b>êtes</b>.'),
 gap('Ergänze être.','Nora et Flore {0} en sixième B.',[['sont','est','sommes']],'zwei Personen (elles) → <b>sont</b>.'),
 seg('Welche Form von être?',['suis','es','est','sommes','êtes','sont'],[['je …','suis'],['tu …','es'],['Clément …','est'],['Yann et moi, nous …','sommes'],['vous …','êtes'],['les surveillants …','sont']],'je suis · tu es · il est · nous sommes · vous êtes · ils sont'),
 gapw('Schreibe die Form von être.','Je {0} · Tu {1} · Il {2} · Nous {3} · Vous {4} · Ils {5}',[['suis'],['es'],['est'],['sommes'],['êtes'],['sont']],'je suis, tu es, il est, nous sommes, vous êtes, ils sont – vous êtes mit ê!',{lv:2,must:true}),
 wr('Übersetze: „Ihr seid in der 6D.“',['Vous êtes en sixième D.','Vous êtes en 6e D.','Vous êtes en 6D.'],'ihr → <b>vous êtes</b> (mit ê).',{lv:2}),
]},
/* 2 */
{id:'pronomen',kind:'Regel',icon:'👥',title:'Personalpronomen: il, elle, ils, elles, vous',sub:'Wer ist gemeint? Junge, Mädchen, gemischt, nur Mädchen – oder höflich?',lv:1,
html:card('Die Personalpronomen','👥',TAB_PRON)
 +(window.V.pronouns?card('So entscheidest du','🧭',window.V.pronouns()):'')
 +merk('⭐ Die zwei großen Fallen',`<ol><li><b>Nur Mädchen/Frauen → elles.</b> Sobald ein Junge dabei ist → ils.<br>${F('Nora et Flore? Elles sont nouvelles.')} · ${F('Nora et Yann? Ils sont en sixième B.')}</li><li><b>vous</b> = ihr (mehrere) <b>und</b> Sie (höflich zu einem Erwachsenen).<br>${F('Vous êtes le professeur de français?')} – Sind Sie der Französischlehrer?</li></ol>`),
ex:[
 seg('il, elle, ils oder elles?',['il','elle','ils','elles'],[[grp('m')+' Yann','il'],[grp('f')+' Nora','elle'],[grp('ff')+' Nora et Flore','elles'],[grp('mf')+' Clément et Valentine','ils'],[grp('mm')+' Yann et Clément','ils'],[grp('f')+' madame Martin','elle']],'Junge → il · Mädchen → elle · nur Mädchen → elles · gemischt / Jungen → ils.'),
 seg('il, elle, ils oder elles?',['il','elle','ils','elles'],[['madame Leroc et madame Marty','elles'],['monsieur Lepage','il'],['les surveillants (Männer)','ils'],['la sœur de Yann','elle'],['mes parents','ils'],['les filles','elles']],'zwei Frauen → elles · Eltern (Mann + Frau) → ils · les filles → elles.'),
 mc('Du sprichst mit Monsieur Lepage (höflich). Wie fragst du „Sind Sie …?“',['Vous êtes …?','Tu es …?','Il est …?','Ils sont …?'],'Höflich zu einem Erwachsenen → <b>vous</b> (Sie) + <b>êtes</b>.',{fr:true}),
 mc('Du sprichst mit Yann und Clément: „Seid ihr in der 6A?“',['Vous êtes en sixième A?','Tu es en sixième A?','Ils sont en sixième A?','Nous sommes en sixième A?'],'Mehrere ansprechen → <b>vous</b> (ihr) + <b>êtes</b>.',{fr:true}),
 mc('Nora und Flore sind neu. Welcher Satz ist richtig?',['Elles sont nouvelles.','Ils sont nouvelles.','Elle est nouvelles.','Elles est nouvelle.'],'Nur Mädchen → <b>elles sont</b>.',{fr:true,must:true}),
 mc('Was bedeutet «vous»? Tippe die beste Antwort.',['ihr – oder höflich: Sie','nur: ihr','nur: Sie','sie (Plural)'],'<b>vous</b> = ihr (mehrere) <b>und</b> Sie (höflich).'),
 gap('Ergänze das Pronomen.','Voilà Nora. {0} est nouvelle.',[['Elle','Il','Elles']],'Nora (Mädchen) → <b>Elle</b>.'),
 gap('Ergänze das Pronomen.','Voilà madame Leroc et madame Marty. {0} sont dans la cour.',[['Elles','Ils','Elle']],'Zwei Frauen → <b>Elles</b>.'),
 gap('Ergänze das Pronomen.','Voilà Valentine et Clément. {0} sont en sixième B.',[['Ils','Elles','Il']],'Junge + Mädchen gemischt → <b>Ils</b>.'),
 wr('Übersetze: „Sie (Nora und Flore) sind aus Berlin.“',['Elles sont de Berlin.'],'Nur Mädchen → <b>Elles</b> sont de Berlin.',{lv:2}),
 wr('Übersetze (höflich zu Herrn Lepage): „Sind Sie der Französischlehrer?“',['Vous êtes le professeur de français?','Est-ce que vous êtes le professeur de français?','Vous êtes le prof de français?'],'Höflich → <b>Vous êtes</b> le professeur de français?',{lv:2}),
]},
/* 3 */
{id:'ersetzen',kind:'Training',icon:'🔁',title:'Namen durch Pronomen ersetzen',sub:'Nora → elle · Yann et Clément → ils · Nora et Flore → elles',lv:2,
html:card('Ersetzen','🔁',`<p>Damit man nicht immer den Namen wiederholt, ersetzt man ihn durch ein Pronomen – und das Verb passt sich an:</p><ul><li>${F('Nora est nouvelle.')} → ${F('Elle est nouvelle.')}</li><li>${F('Yann et Clément sont en sixième A.')} → ${F('Ils sont en sixième A.')}</li><li>${F('Nora et Flore sont de Berlin.')} → ${F('Elles sont de Berlin.')}</li><li>${F('Yann et moi, nous sommes …')} – „Yann und ich“ = <b>nous</b></li><li>${F('Toi et Clément, vous êtes …')} – „du und Clément“ = <b>vous</b></li></ul>`),
ex:[
 seg('Ersetze durch ein Pronomen.',['il','elle','nous','vous','ils','elles'],[['Clément est de Paris. → … est de Paris.','il'],['Valentine et moi → …','nous'],['Toi et Yann → …','vous'],['Nora et Valentine → …','elles'],['Arjen et Nora → …','ils'],['la classe → …','elle']],'Arjen und ich → nous · du und Yann → vous · nur Mädchen → elles · gemischt → ils · la classe (weiblich) → elle.'),
 wr('Ersetze den Namen: «Nora est nouvelle.»',['Elle est nouvelle.'],'Nora → <b>Elle</b> est nouvelle.',{lv:2}),
 wr('Ersetze die Namen: «Yann et Clément sont en sixième A.»',['Ils sont en sixième A.'],'zwei Jungen → <b>Ils</b> sont …',{lv:2}),
 wr('Ersetze die Namen: «Nora et Flore sont de Berlin.»',['Elles sont de Berlin.'],'nur Mädchen → <b>Elles</b> sont …',{lv:2,must:true}),
 wr('Ersetze: «Madame Leroc et madame Marty sont dans la cour.»',['Elles sont dans la cour.'],'zwei Frauen → <b>Elles</b> sont dans la cour.',{lv:2}),
 gap('Ergänze Pronomen und Verb.','Yann et moi, {0} {1} amis.',[['nous','vous','ils'],['sommes','sont','êtes']],'„Yann und ich“ = <b>nous sommes</b>.'),
 gap('Ergänze Pronomen und Verb.','Toi et Clément, {0} {1} en sixième A?',[['vous','nous','ils'],['êtes','sommes','sont']],'„du und Clément“ = <b>vous êtes</b>.'),
 ord('Bilde den Satz.',['Valentine','et moi,','nous','sommes','en sixième B.'],'Valentine et moi, nous sommes en sixième B.',[],{lv:2}),
]},
/* 4 */
{id:'cest',kind:'Regel',icon:'👉',title:'c’est / ce sont – oder il est / ils sont?',sub:'Das ist … · Das sind … · Er ist … · Sie sind …',lv:2,
html:card('Das ist … / Das sind …','👉',`<table class="t"><tr><th></th><th>eine Person / Sache</th><th>mehrere</th></tr>
<tr><td><b>Das ist / Das sind</b><br><small>+ Name oder Artikel</small></td><td>${F('C’est Clément.')}<br>${F('C’est la récré.')}<br>${F('C’est l’amie de Nora.')}</td><td>${F('Ce sont les surveillants.')}<br>${F('Ce sont les amis de Yann.')}</td></tr>
<tr><td><b>Er/Sie ist · Sie sind</b><br><small>+ Eigenschaft / Ort / Herkunft</small></td><td>${F('Il est nouveau.')}<br>${F('Elle est de Berlin.')}</td><td>${F('Ils sont dans la cour.')}<br>${F('Elles sont nouvelles.')}</td></tr></table>`)
 +merk('⭐ So entscheidest du',`<ul><li>Danach kommt ein <b>Name</b> oder <b>le / la / l’ / les + Nomen</b>? → <b>c’est / ce sont</b></li><li>Danach kommt <b>nouveau, de Paris, en sixième, dans la cour</b> …? → <b>il est / elle est / ils sont / elles sont</b></li></ul>`)
 +attn(`<table class="t"><tr><th>✗ falsch</th><th>✓ richtig</th></tr><tr><td><s>Ils sont le surveillant.</s></td><td>${F('Ce sont les surveillants.')}</td></tr><tr><td><s>C’est les surveillants.</s></td><td>${F('Ce sont les surveillants.')} (mehrere → ce sont)</td></tr><tr><td><s>Il est Clément.</s></td><td>${F('C’est Clément.')}</td></tr></table>`),
ex:[
 seg('c’est oder ce sont?',['c’est','ce sont'],[['… Clément.','c’est'],['… les surveillants.','ce sont'],['… la récré!','c’est'],['… les amis de Yann.','ce sont'],['… l’amie de Nora.','c’est'],['… madame Leroc et madame Marty.','ce sont']],'eine Person/Sache → c’est · mehrere → ce sont.'),
 seg('c’est oder il/elle est?',['c’est','il est','elle est'],[['Voilà Yann. … nouveau.','il est'],['… Yann.','c’est'],['Voilà Nora. … de Berlin.','elle est'],['… l’ami de Clément.','c’est'],['Voilà madame Martin. … dans la cour.','elle est']],'Name / Artikel + Nomen → c’est · Eigenschaft, Ort, Herkunft → il est / elle est.'),
 mc('„Das sind die Aufsichtspersonen.“',['Ce sont les surveillants.','Ils sont le surveillant.','C’est les surveillants.','Ils sont les surveillant.'],'Das sind (mehrere) → <b>Ce sont les</b> surveillant<b>s</b>.',{fr:true,must:true}),
 mc('„Er ist neu.“ (Clément)',['Il est nouveau.','C’est nouveau.','Ce sont nouveau.','Il es nouveau.'],'Eigenschaft → <b>Il est</b> nouveau.',{fr:true}),
 gap('Ergänze.','Regarde! {0} les professeurs de la sixième B.',[['Ce sont','C’est','Ils sont']],'mehrere + les … → <b>Ce sont</b>.'),
 gap('Ergänze.','Voilà madame Leroc et madame Marty. {0} dans la cour.',[['Elles sont','Ce sont','Ils sont']],'Ort → Pronomen + être: <b>Elles sont</b> dans la cour.'),
 wr('Übersetze: „Das sind die Freunde von Yann.“',['Ce sont les amis de Yann.'],'<b>Ce sont les</b> amis de Yann.',{lv:2}),
 wr('Übersetze: „Das ist Nora. Sie ist neu.“',['C’est Nora. Elle est nouvelle.'],'C’est + Name · Elle est + Eigenschaft (nouvelle).',{lv:3}),
 wr('Übersetze: „Das sind die Aufsichtspersonen. Sie sind im Hof.“',['Ce sont les surveillants. Ils sont dans la cour.','Ce sont les surveillantes. Elles sont dans la cour.'],'Ce sont les surveillants. Ils sont dans la cour.',{lv:3,must:true}),
]},
/* 5 */
{id:'buch',kind:'Training',icon:'📗',title:'Wie im Buch: Formen von être einsetzen',sub:'Découvertes – Sätze aus der Rentrée',lv:2,
html:tip('Wie im Buch (S. 14): Setze die richtige Form von <b>être</b> ein. Frage dich immer zuerst: <b>Wer</b> ist das Subjekt?','📗'),
ex:[
 gap('Welche Form passt?','C’{0} la rentrée.',[['est','es','sont']],'C’ + <b>est</b> = c’est.'),
 gap('Welche Form passt?','Je {0} Stéphane Martel.',[['suis','es','est']],'je → <b>suis</b>.'),
 gap('Welche Form passt?','Alors, toi, tu {0} Clara?',[['es','est','êtes']],'tu → <b>es</b>.'),
 gap('Welche Form passt?','Il {0} de Berlin, monsieur.',[['est','es','sont']],'il → <b>est</b>.'),
 gap('Welche Form passt?','Elle {0} là?',[['est','es','sont']],'elle → <b>est</b>.'),
 gapw('Ergänze die Form von être.','– Toi, tu {0} Lara?<br>– Non! Moi, je {1} Clara.',[['es'],['suis']],'tu es · je suis.',{lv:2}),
 gapw('Ergänze die Form von être.','– Lukas {0} de Leipzig?<br>– Non, il {1} de Berlin.',[['est'],['est']],'Lukas / il → est.',{lv:2}),
 gapw('Ergänze die Form von être.','– Clara {0} de Paris?<br>– Non, elle {1} de Strasbourg.',[['est'],['est']],'Clara / elle → est.',{lv:2}),
 gapw('Ergänze die Form von être.','– Vous {0} de Kaiserslautern, Arjen et Lukas?<br>– Oui, nous {1} de Kaiserslautern.',[['êtes'],['sommes']],'vous êtes · nous sommes.',{lv:2}),
 gapw('Ergänze die Form von être.','– Nora et Flore {0} nouvelles?<br>– Oui, elles {1} en sixième B.',[['sont'],['sont']],'Nora et Flore / elles → sont.',{lv:2}),
]},
/* 6 */
{id:'gespraech',kind:'Training ★★',icon:'🗣️',title:'Ergänze das Gespräch: Pronomen + être',sub:'Wie Aufgabe 2 in der Arbeit',lv:2,keepOrder:true,
html:tip('Wie in der Arbeit: <b>1</b> = Personalpronomen · Verb = Form von <b>être</b>. Achte darauf, <b>mit wem</b> gesprochen wird: Erwachsener → <b>vous</b>!','🗣️'),
ex:[
 gapw('Du bist Austauschschüler in Straßburg und lernst Madame Dumas kennen. Ergänze.','Toi: Bonjour, Madame, {0} m’appelle Arjen. Et vous, {1} {2} le professeur d’allemand?<br>Mme Dumas: Oui, {3} {4} le professeur d’allemand de la cinquième A. Et toi, {5} {6} nouveau?<br>Toi: Oui, {7} {8} de Kaiserslautern.',
  [['je'],['vous'],['êtes'],['je'],['suis'],['tu'],['es'],['je'],['suis']],'je m’appelle · vous êtes (höflich) · je suis · tu es · je suis de …',{box:[1,1,0,1,0,1,0,1,0],lv:2,must:true}),
 gapw('Ergänze Pronomen und être.','Mme Dumas: Voilà Hugo. {0} {1} en cinquième A. Et voilà Inès et Manon. {2} {3} nouvelles aussi.<br>Toi: Ah, bonjour Hugo! {4} {5} en cinquième A et moi, {6} {7} en sixième D.',
  [['Il'],['est'],['Elles'],['sont'],['Tu'],['es'],['je'],['suis']],'Hugo → il est · Inès et Manon → elles sont · tu es · je suis.',{box:[1,0,1,0,1,0,1,0],lv:2}),
 gapw('Ergänze Pronomen und être.','Hugo: Inès et moi, {0} {1} amis. Regarde, ce {2} les surveillants. {3} {4} dans la cour.<br>Toi: Et vous, Inès et Manon, {5} {6} de Strasbourg?',
  [['nous'],['sommes'],['sont'],['Ils'],['sont'],['vous'],['êtes']],'nous sommes · ce sont · ils sont · vous êtes.',{box:[1,0,0,1,0,1,0],lv:3}),
 dl('Wähle die passende Form.',[['Arjen','Bonjour, monsieur Lepage! {0} êtes le professeur de français?'],['M. Lepage','Oui. Et toi, tu {1} nouveau?'],['Arjen','Oui. Clément et moi, {2} en sixième D.']],[['Vous','Tu','Ils'],['es','est','êtes'],['nous sommes','nous sont','vous êtes']],'Vous êtes (höflich) · tu es · nous sommes.'),
]},
/* 7 */
{id:'spiel',kind:'Spiel',icon:'⏱️',title:'Spiel: être-Rennen',sub:'60 Sekunden – wie viele Formen schaffst du?',lv:1,openHtml:true,
html:'<div class="wg" data-wg="race-etre" style="--c:#ea580c"></div><div class="wg" data-wg="race-pron" style="--c:#ea580c"></div>'+tip('Spiele beide Rennen ruhig mehrmals und versuche, deinen Rekord zu knacken! 🏆','💡'),
ex:[
 seg('Schnell-Check: Welche Form?',['suis','es','est','sommes','êtes','sont'],[['Clément et moi, nous …','sommes'],['Nora et Flore …','sont'],['Monsieur, vous …','êtes'],['Moi, je …','suis'],['Toi, tu …','es']],'nous sommes · elles sont · vous êtes · je suis · tu es.'),
 seg('Schnell-Check: Welches Pronomen?',['il','elle','ils','elles'],[['madame Martin','elle'],['Yann et Nora','ils'],['les filles','elles'],['le professeur','il']],'Frau → elle · gemischt → ils · nur Mädchen → elles · Mann → il.'),
]},
/* 8 */
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv',sub:'il ↔ elle · ils ↔ elles · c’est ↔ ce sont · Formen',lv:2,
html:attn(`<ul><li><s>Nora? Il est nouvelle.</s> → ${F('Elle est nouvelle.')}</li><li><s>Madame Leroc et madame Marty? Ils sont dans la cour.</s> → ${F('Elles sont dans la cour.')}</li><li><s>Ils sont le surveillant.</s> → ${F('Ce sont les surveillants.')}</li><li><s>Vous etes …</s> → ${F('Vous êtes …')}</li></ul>`,'Attention!'),
ex:[
 det('Finde die Fehler.','Voilà Nora. [Il|Elle] est nouvelle. Nora et Flore [est|sont] en sixième B.','Nora → elle · zwei Personen → sont.'),
 det('Finde die Fehler.','Voilà madame Leroc et madame Marty. [Ils|Elles] sont dans la cour. [Ils sont le surveillant|Ce sont les surveillantes].','Zwei Frauen → elles · Das sind … → ce sont les surveillantes.'),
 det('Finde die Fehler.','Bonjour, monsieur Lepage. [Tu es|Vous êtes] le professeur de français? – Oui, je [es|suis] le professeur de la sixième D.','Höflich → vous êtes · je suis.'),
 det('Finde die Fehler.','Yann et moi, nous [sont|sommes] amis. Toi et Clément, vous [ête|êtes] en sixième A?','nous sommes · vous êtes.'),
 det('Finde die Fehler.','[Il est|C’est] Clément. [C’est|Il est] nouveau. [C’est|Ce sont] les amis de Yann.','C’est + Name · il est + Eigenschaft · ce sont + mehrere.'),
 wr('Verbessere: «Ils sont le surveillant.»',['Ce sont les surveillants.','Ce sont les surveillantes.'],'Das sind … → <b>Ce sont les surveillants.</b>',{lv:2,must:true}),
 wr('Verbessere (Nora und Valentine): «Ils sont de Berlin.»',['Elles sont de Berlin.'],'nur Mädchen → <b>Elles</b>.',{lv:2}),
]},
];
window.TEST_EX=[
 gapw('Ergänze die Formen von être.','Je {0} de Kaiserslautern. Tu {1} de Paris? Nous {2} en sixième D. Vous {3} madame Martin?',[['suis'],['es'],['sommes'],['êtes']],'je suis · tu es · nous sommes · vous êtes.'),
 gap('Wähle das Pronomen.','Nora et Flore? {0} sont nouvelles.',[['Elles','Ils','Elle']],'nur Mädchen → Elles.'),
 gap('Wähle das Pronomen.','Voilà Nora. {0} est en sixième B.',[['Elle','Il','Elles']],'Mädchen → Elle.'),
 wr('Übersetze: „Das sind die Aufsichtspersonen.“',['Ce sont les surveillants.','Ce sont les surveillantes.'],'Ce sont les surveillants.'),
 wr('Übersetze (höflich): „Sind Sie die Französischlehrerin?“',['Vous êtes le professeur de français?','Vous êtes la professeure de français?','Vous êtes la prof de français?','Est-ce que vous êtes le professeur de français?'],'Höflich → vous êtes.'),
 wr('Übersetze: „Yann und ich, wir sind Freunde.“',['Yann et moi, nous sommes amis.','Yann et moi, nous sommes des amis.'],'Yann et moi, nous sommes amis.'),
 wr('Ersetze die Namen: «Madame Leroc et madame Marty sont dans la cour.»',['Elles sont dans la cour.'],'Elles sont dans la cour.'),
 seg('c’est oder ce sont?',['c’est','ce sont'],[['… la récré.','c’est'],['… les professeurs.','ce sont'],['… l’amie de Nora.','c’est']],'eins → c’est · mehrere → ce sont.'),
 mc('Welcher Satz ist richtig?',['Ils sont dans la cour.','Ils est dans la cour.','Ils sommes dans la cour.','Ils êtes dans la cour.'],'ils → sont.',{fr:true}),
];
H.setRun({formen:6,pronomen:6,ersetzen:5,cest:6,buch:6,gespraech:2,spiel:2,fehler:4},{gespraech:[0],test:[0,3]});
const RE=(p,a,o,why,say)=>({p,a,o,why,say});
window.WGAMES=Object.assign(window.WGAMES||{},{
'race-etre':{type:'race',ic:'⏱️',t:'être-Rennen',secs:60,sub:'Tippe so schnell du kannst die richtige Form von <b>être</b> an.',opts:['suis','es','est','sommes','êtes','sont'],q:'Welche Form von être?',items:[
 RE('je …','suis'),RE('tu …','es'),RE('il …','est'),RE('elle …','est'),RE('on …','est'),RE('nous …','sommes'),RE('vous …','êtes'),RE('ils …','sont'),RE('elles …','sont'),
 RE('Yann …','est'),RE('Nora et Flore …','sont','','zwei Personen → sont'),RE('Clément et moi, nous …','sommes'),RE('Toi et Yann, vous …','êtes'),RE('Moi, je …','suis'),
 RE('Toi, tu …','es'),RE('Monsieur, vous …','êtes','','höflich → vous êtes'),RE('Les surveillants …','sont'),RE('Madame Martin …','est'),RE('C’ …','est'),RE('Ce …','sont','','Ce sont les …')]},
'race-pron':{type:'race',ic:'👥',t:'Pronomen-Rennen',secs:60,sub:'Welches Pronomen ersetzt die Personen? Achtung bei <b>elles</b>!',opts:['il','elle','ils','elles','nous','vous'],q:'Welches Pronomen?',items:[
 RE('Yann','il'),RE('Nora','elle','','Mädchen → elle'),RE('Nora et Flore','elles','','nur Mädchen → elles'),RE('Yann et Clément','ils'),RE('Clément et Valentine','ils','','gemischt → ils'),
 RE('madame Leroc et madame Marty','elles','','zwei Frauen → elles'),RE('monsieur Lepage','il'),RE('Clément et moi','nous'),RE('toi et Yann','vous'),RE('mes parents','ils','','Mutter + Vater → ils'),
 RE('les filles','elles'),RE('les garçons','ils'),RE('la sœur de Yann','elle'),RE('le frère de Nora','il'),RE('ma mère et ma tante','elles'),RE('mon père et mon oncle','ils')]}});
H.setIntro({
_lesson:{t:'être, Pronomen & c’est / ce sont',
 was:'<b>être</b> heißt „sein“. Du lernst alle Formen und die Pronomen, die davor stehen. Dazu: Wann sagt man <b>c’est / ce sont</b> und wann <b>il est / ils sont</b>?',
 warum:'être steckt in fast jedem Satz: Je suis de …, Il est nouveau, Ce sont les … Und bei <b>il/elle</b> und <b>ils/elles</b> gab es in der Arbeit Punktabzug.',
 schritte:['Formen lernen: je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont.','Pronomen wählen: Junge? Mädchen? gemischt? nur Mädchen? höflich?','c’est / ce sont + Name oder Artikel – il est / ils sont + Eigenschaft oder Ort.'],
 bsp:[['Nora et Flore? Elles sont nouvelles.','Nora und Flore? Sie sind neu.','Nora'],['Vous êtes le professeur de français?','Sind Sie der Französischlehrer?','Arjen'],['Ce sont les surveillants. Ils sont dans la cour.','Das sind die Aufsichtspersonen. Sie sind im Hof.','Yann']],
 merk:'nur Mädchen/Frauen → elles · vous = ihr / Sie · mehrere → ce sont',
 fallen:[['Nora? Il est nouvelle.','Elle est nouvelle.','👧 → elle.'],['Madame Leroc et madame Marty? Ils sont …','Elles sont …','👩👩 → elles.'],['Ils sont le surveillant.','Ce sont les surveillants.','Das sind … → ce sont les …']]},
formen:{rule:'je suis · tu es · il/elle/on est · nous sommes · vous êtes · ils/elles sont',t:'être – alle Formen',
 was:'Die sechs Formen von être.',warum:'Ohne être kannst du dich nicht vorstellen: Je suis …, Tu es …?',
 schritte:['Pronomen ansehen.','Passende Form wählen.','Schreibweise prüfen: êtes mit ê, sommes mit mm.'],
 bsp:[['Je suis Arjen.','Ich bin Arjen.','Arjen'],['Vous êtes de Paris?','Seid ihr / Sind Sie aus Paris?','Arjen'],['Elles sont en sixième B.','Sie sind in der 6B.','Nora']],
 merk:'suis · es · est · sommes · êtes · sont',fallen:[['tu est','tu es','tu → es (ohne t).'],['vous etes','vous êtes','mit ê!']]},
pronomen:{rule:'Junge → il · Mädchen → elle · gemischt/Jungen → ils · nur Mädchen → elles · vous = ihr oder Sie (höflich)',t:'Personalpronomen',
 was:'Wer ist gemeint? Danach wählst du il, elle, ils, elles – oder vous.',
 warum:'Hier passieren die meisten Fehler: Für zwei Frauen sagt man <b>elles</b>, nicht ils. Und zu einem Lehrer sagt man <b>vous</b>.',
 schritte:['Wie viele Personen?','Jungen/Männer dabei? → ils · nur Mädchen/Frauen → elles.','Sprichst du einen Erwachsenen an → vous.'],
 bsp:[['Nora? Elle est nouvelle.','Nora? Sie ist neu.','Nora'],['Nora et Yann? Ils sont en sixième B.','Nora und Yann? Sie sind in der 6B.','Yann'],['Vous êtes le professeur?','Sind Sie der Lehrer?','Arjen']],
 merk:'Ein Junge reicht für ils!',fallen:[['Nora et Flore? Ils sont …','Elles sont …','nur Mädchen → elles.']]},
ersetzen:{rule:'Name → Pronomen: Nora → elle · Yann et Clément → ils · Nora et Flore → elles · X et moi → nous · toi et X → vous',t:'Namen ersetzen',
 was:'Du ersetzt Namen durch Pronomen.',warum:'So klingen Texte natürlich – und genau das wird in der Arbeit geprüft.',
 schritte:['Namen ansehen: wie viele, Junge/Mädchen?','Pronomen wählen.','Verb anpassen.'],
 bsp:[['Nora est nouvelle. → Elle est nouvelle.','','Nora'],['Valentine et moi, nous sommes en sixième B.','Valentine und ich, wir sind in der 6B.','Valentine']],
 merk:'… et moi → nous · toi et … → vous'},
cest:{rule:'C’est / Ce sont + Name oder Artikel + Nomen · il est / elle est / ils sont / elles sont + Eigenschaft, Ort, Herkunft',t:'c’est / ce sont',
 was:'Wann „Das ist / Das sind“ und wann „Er ist / Sie sind“?',warum:'In der Arbeit stand <s>Ils sont le surveillant</s> – richtig ist <b>Ce sont les surveillants</b>.',
 schritte:['Was kommt danach? Name / le, la, les + Nomen → c’est / ce sont.','Eigenschaft, Ort, Herkunft → il est / ils sont …','Eins → c’est · mehrere → ce sont.'],
 bsp:[['C’est Clément. Il est nouveau.','Das ist Clément. Er ist neu.','Yann'],['Ce sont les surveillants. Ils sont dans la cour.','Das sind die Aufsichtspersonen. Sie sind im Hof.','Yann']],
 merk:'Das sind die … = Ce sont les …',fallen:[['Ils sont le surveillant.','Ce sont les surveillants.','Das sind → ce sont, Plural → les …s.']]},
buch:{rule:'Subjekt suchen → passende Form von être einsetzen.',t:'Wie im Buch',was:'Sätze aus dem Buch mit être.',schritte:['Subjekt finden.','Form einsetzen.'],merk:'C’est la rentrée! · Je suis … · Tu es …? · Il est de …'},
gespraech:{rule:'1 = Pronomen (je, tu, il/elle, nous, vous, ils/elles) + Form von être · Erwachsener → vous',t:'Ergänze das Gespräch',was:'Ein Gespräch wie in der Arbeit: Pronomen und être einsetzen.',
 schritte:['Wer spricht mit wem?','Pronomen eintragen.','être anpassen.'],merk:'Zum Lehrer: vous êtes · zum Kind: tu es'},
spiel:{rule:'Schnell und sicher: être-Formen und Pronomen.',t:'Spiel: être-Rennen',was:'Zwei Zeitrennen.',schritte:['Start drücken.','Schnell tippen.','Rekord knacken!'],merk:'Je öfter, desto schneller!'},
fehler:{rule:'Prüfe: il/elle · ils/elles · c’est/ce sont · Form von être · ê bei êtes',t:'Fehlerdetektiv',was:'Finde die Fehler.',schritte:['Satz lesen.','Wer? Wie viele?','Fehler antippen.'],merk:'Detektiv-Fragen: Wer? Wie viele? Was folgt?'}
});
(function(){const V=window.V;
window.HERO=window.HERO||{};window.HERO['etre-pronoms']=V.etreGrid?V.etreGrid():'';
H.patchIntro({_lesson:{vis:V.etreGrid?V.etreGrid():''},formen:{vis:V.etreGrid?V.etreGrid():''},pronomen:{vis:V.pronouns?V.pronouns():''},cest:{vis:V.vs('Ils/p|sont/v|le surveillant./r','Ce/p|sont/v|les surveillants./r')}});
})();
window.WO&&window.WO.fix();
