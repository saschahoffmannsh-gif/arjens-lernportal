/* Lektion: Bestimmter Artikel le, la, l’, les & Singular / Plural (Wochenend-Training 28.11.2026) */
const {F,G,dlg,merk,attn,tip,hoer,card,reveal,grp,spk}=H;
const {mc,gap,gapw,ord,wr,mt,dl,mul,seg,det}=X;
window.LESSON={slug:'artikel-plural',title:'le, la, l’, les & Singular/Plural',kicker:'Wochenend-Training 28.–29.11.',fr:'le garçon · la fille · l’élève · les amis',icon:'🏷️',color:'#0d9488',testN:8,
 intro:'Im Französischen hat jedes Nomen einen <b>Artikel</b>: <b>le</b> (männlich), <b>la</b> (weiblich), <b>l’</b> (vor Vokal und stummem h) und <b>les</b> (Plural). Du lernst, wie man den <b>Plural</b> bildet – und umgekehrt aus dem Plural wieder den <b>Singular</b> macht, genau wie in Aufgabe 3 der Arbeit.'};
const TAB_ART=`<table class="t"><tr><th></th><th>Singular</th><th>Plural</th></tr>
<tr><td>${grp('m')} männlich</td><td>${F('le garçon')} · ${F('le professeur')} · ${F('le surveillant')}</td><td rowspan="3">${F('les garçons')}<br>${F('les filles')}<br>${F('les élèves')}<br>${F('les amis')}</td></tr>
<tr><td>${grp('f')} weiblich</td><td>${F('la fille')} · ${F('la classe')} · ${F('la cour')}</td></tr>
<tr><td>🅰️ vor Vokal / h</td><td>${F('l’élève')} · ${F('l’ami')} · ${F('l’amie')} · ${F('l’école')} · ${F('l’oncle')}</td></tr></table>`;
window.CHAPTERS=[
/* 1 */
{id:'regel',kind:'Regel',icon:'🏷️',title:'Der bestimmte Artikel: le, la, l’, les',sub:'männlich · weiblich · vor Vokal · Plural',lv:1,
html:card('Der, die, das – le, la, l’, les','🏷️',TAB_ART)
 +merk('⭐ Die Regeln',`<ol><li>Männlich → <b>le</b> · weiblich → <b>la</b></li><li>Beginnt das Nomen mit <b>a, e, é, i, o, u</b> oder stummem <b>h</b> → <b>l’</b> (le/la verliert den Vokal)</li><li>Plural → immer <b>les</b> – egal ob männlich oder weiblich</li><li>Vor Vokal wird <b>les</b> gebunden: ${F('les‿élèves')} [lezelɛv], ${F('les‿amis')} [lezami]</li></ol>`)
 +attn(`<ul><li><s>le ami</s> / <s>la amie</s> → ${F('l’ami')} / ${F('l’amie')}</li><li><s>la école</s> → ${F('l’école')}</li><li>Lerne jedes Nomen <b>mit</b> Artikel – ${F('la classe')}, nicht nur „classe“.</li></ul>`),
ex:[
 seg('le, la oder l’?',['le','la','l’'],[['… garçon','le'],['… fille','la'],['… élève','l’'],['… classe','la'],['… professeur','le'],['… école','l’'],['… cour','la'],['… ami','l’']],'Junge → le · Mädchen → la · Vokal am Anfang → l’.'),
 seg('le, la oder l’?',['le','la','l’'],[['… surveillant','le'],['… récré','la'],['… amie','l’'],['… collège','le'],['… rentrée','la'],['… oncle','l’']],'le surveillant · la récré · l’amie · le collège · la rentrée · l’oncle.'),
 mc('Warum heißt es «l’école» und nicht «la école»?',['Weil école mit einem Vokal beginnt.','Weil école männlich ist.','Weil école Plural ist.','Das ist eine Ausnahme.'],'Vor einem Vokal wird <b>la → l’</b>. Man spricht dann [lekɔl].'),
 mc('Welcher Artikel gehört zu «surveillants»?',['les','le','la','l’'],'Plural → immer <b>les</b>.',{fr:true}),
 gap('Ergänze den Artikel.','Voilà {0} professeur de français.',[['le','la','les']],'professeur → <b>le</b> professeur.'),
 gap('Ergänze den Artikel.','Et voilà {0} cour de l’école.',[['la','le','l’']],'cour ist weiblich → <b>la</b> cour.'),
 gap('Ergänze den Artikel.','C’est {0} amie de Nora.',[['l’','la','le']],'amie beginnt mit Vokal → <b>l’</b>amie.'),
 gap('Ergänze den Artikel.','Ce sont {0} surveillants.',[['les','le','la']],'Plural → <b>les</b>.'),
 gapw('Schreibe den Artikel.','{0} fille · {1} garçon · {2} élève · {3} amis · {4} récré',[['la'],['le'],['l’'],['les'],['la']],'la fille · le garçon · l’élève · les amis · la récré.',{lv:2}),
]},
/* 2 */
{id:'plural',kind:'Regel',icon:'➕',title:'Den Plural bilden',sub:'le garçon → les garçons · la fille → les filles',lv:1,
html:card('Singular → Plural','➕',`<p>Die meisten Nomen bekommen im Plural ein <b>-s</b> – und der Artikel wird <b>les</b>. Das -s hört man nicht, man <b>sieht</b> es nur!</p><table class="t"><tr><th>Singular</th><th>Plural</th></tr>
<tr><td>${F('le garçon')}</td><td>${F('les garçons')}</td></tr><tr><td>${F('la fille')}</td><td>${F('les filles')}</td></tr><tr><td>${F('l’élève')}</td><td>${F('les élèves')}</td></tr><tr><td>${F('le surveillant')}</td><td>${F('les surveillants')}</td></tr><tr><td>${F('la surveillante')}</td><td>${F('les surveillantes')}</td></tr>
<tr><td>${F('le fils')} ⚠️</td><td>${F('les fils')} – endet schon auf -s, bleibt gleich</td></tr><tr><td>${F('le grand-père')}</td><td>${F('les grands-pères')} – beide Teile bekommen -s</td></tr></table>`)
 +merk('⭐ Im Plural ändert sich alles mit',`<p>${F('C’est le surveillant.')} → ${F('Ce sont les surveillants.')}</p><p>c’est → <b>ce sont</b> · le → <b>les</b> · surveillant → surveillant<b>s</b></p>`),
ex:[
 mt('Singular und Plural',[['le garçon','les garçons'],['la fille','les filles'],['l’élève','les élèves'],['l’ami','les amis'],['le professeur','les professeurs']],'Plural: les + Nomen mit -s.'),
 wr('Setze in den Plural: «le surveillant»',['les surveillants'],'le → les · + s.',{lv:2,must:true}),
 wr('Setze in den Plural: «la fille»',['les filles'],'la → les · + s.',{lv:2}),
 wr('Setze in den Plural: «l’élève»',['les élèves'],'l’ → les · + s.',{lv:2}),
 wr('Setze in den Plural: «l’amie»',['les amies'],'l’ → les · + s.',{lv:2}),
 wr('Setze in den Plural: «le fils»',['les fils'],'fils endet schon auf -s → <b>les fils</b>.',{lv:2}),
 wr('Setze in den Plural: «C’est le professeur.»',['Ce sont les professeurs.'],'c’est → ce sont · le → les · + s.',{lv:3}),
 wr('Setze in den Plural: «C’est l’ami de Yann.»',['Ce sont les amis de Yann.'],'Ce sont les amis de Yann.',{lv:3}),
 mc('Was hört man im Plural?',['Nur den Artikel: le → les (und die Bindung bei Vokal).','Das -s am Ende.','Gar nichts.','Ein -e am Ende.'],'Das Plural-s ist stumm. Man hört <b>les</b> [le] statt le [lə] – und bei Vokal die Bindung: les‿amis [lezami].'),
]},
/* 3 */
{id:'singular',kind:'Training ★★',icon:'➖',title:'Wie in der Arbeit: Wie lautet der Singular?',sub:'Voilà les élèves … – Et là, c’est Nora. C’est l’élève …',lv:2,keepOrder:true,
html:tip(`So sieht die Aufgabe aus:<br>– ${F('Voilà les surveillants.')}<br>– ${F('Oui, voilà monsieur Plessis, le surveillant de l’école.')}<br><b>Trick:</b> Erst den Artikel umbauen (les → le / la / l’), dann das -s weg. Und: Junge oder Mädchen? <b>Flore</b> → l’amie, <b>Marty</b> → le professeur.`,'➖'),
ex:[
 gapw('Wie lautet der Singular?','– Voilà les élèves de la cinquième A.<br>– Et là, c’est Nora. C’est {0} de la sixième B.',[['l’élève']],'les élèves → <b>l’élève</b> (Vokal → l’).',{lv:2}),
 gapw('Wie lautet der Singular?','– Voilà les professeurs.<br>– Et là, c’est monsieur Marty, {0} de la cinquième A.',[['le professeur']],'les professeurs → <b>le professeur</b>.',{lv:2}),
 gapw('Wie lautet der Singular?','– Voilà les amies dans la classe.<br>– Et voilà Flore dans la classe. C’est {0} de Francine.',[['l’amie']],'Flore ist ein Mädchen → <b>l’amie</b> (mit -e).',{lv:2,must:true}),
 gapw('Wie lautet der Singular?','– Voilà les filles Marie et Barbara.<br>– {0} avec Marie, elle est dans la classe de Clara.',[['La fille']],'les filles → <b>la fille</b>.',{lv:2}),
 gapw('Wie lautet der Singular?','– Voilà les garçons de la sixième D.<br>– Et là, c’est Clément. C’est {0} avec Arjen.',[['le garçon']],'les garçons → <b>le garçon</b>.',{lv:2}),
 gapw('Wie lautet der Singular?','– Voilà les surveillantes.<br>– Oui, voilà madame Leroc, {0} de l’école.',[['la surveillante']],'les surveillantes → <b>la surveillante</b> (Frau).',{lv:2}),
 gapw('Wie lautet der Singular?','– Voilà les amis de Yann.<br>– Et voilà Clément. C’est {0} de Yann.',[['l’ami']],'Clément ist ein Junge → <b>l’ami</b>.',{lv:2}),
 gapw('Wie lautet der Singular?','– Voilà les élèves de la sixième B.<br>– Et là, c’est Valentine. C’est {0} de madame Martin.',[['l’élève']],'les élèves → <b>l’élève</b>.',{lv:2}),
]},
/* 4 */
{id:'training',kind:'Training',icon:'🎯',title:'Gemischtes Training',sub:'Artikel, Plural und c’est / ce sont im Satz',lv:2,
ex:[
 dl('Wähle die richtigen Wörter.',[['Yann','Regarde, {0} les professeurs!'],['Arjen','Et la dame avec monsieur Lepage, c’est qui?'],['Yann','C’est madame Leroc, {1} surveillante de {2} école.']],[['ce sont','c’est','ils sont'],['la','le','les'],['l’','la','le']],'ce sont les … · la surveillante · l’école.'),
 dl('Wähle die richtigen Wörter.',[['Nora','Voilà {0} filles de la sixième B.'],['Arjen','Et {1} garçon avec Flore?'],['Nora','C’est Clément, {2} ami de Flore.']],[['les','la','le'],['le','la','l’'],['l’','le','la']],'les filles · le garçon · l’ami.'),
 gap('Ergänze Artikel.','{0} élèves sont dans {1} cour. C’est {2} récré!',[['Les','L’','La'],['la','le','l’'],['la','le','les']],'les élèves · la cour · la récré.'),
 gap('Singular oder Plural?','Voilà les {0}.',[['surveillants','surveillant']],'nach les → Plural mit -s.'),
 mul('Welche Wörter sind Plural? Tippe alle an.',[['les amis',1],['les fils',1],['les élèves',1],['le fils',0],['l’amie',0],['la classe',0]],'Plural erkennst du am Artikel <b>les</b>. Bei <i>fils</i> sieht man es nur am Artikel!'),
 wr('Übersetze: „Das ist die Schule.“',['C’est l’école.'],'école → <b>l’école</b>.',{lv:2}),
 wr('Übersetze: „Das sind die Mädchen der 6B.“',['Ce sont les filles de la sixième B.','Ce sont les filles de la 6e B.','Ce sont les filles de la 6B.'],'Ce sont les filles de la sixième B.',{lv:3}),
 wr('Übersetze: „Die Schüler sind auf dem Hof.“',['Les élèves sont dans la cour.'],'Les élèves sont dans la cour. (auf dem Hof = dans la cour)',{lv:3}),
 ord('Bilde den Satz.',['Voilà','les garçons','et','les filles','de la sixième D.'],'Voilà les garçons et les filles de la sixième D.',['Voilà les filles et les garçons de la sixième D.'],{lv:2}),
]},
/* 5 */
{id:'spiel',kind:'Spiel',icon:'⏱️',title:'Spiel: Artikel-Rennen',sub:'le, la, l’ oder les? 60 Sekunden!',lv:1,openHtml:true,
html:'<div class="wg" data-wg="race-art" style="--c:#0d9488"></div><div class="wg" data-wg="race-plural" style="--c:#0d9488"></div>',
ex:[
 seg('Schnell-Check',['le','la','l’','les'],[['… élèves','les'],['… oncle','l’'],['… tante','la'],['… cousin','le'],['… parents','les']],'les élèves · l’oncle · la tante · le cousin · les parents.'),
]},
/* 6 */
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv',sub:'le/la vor Vokal · vergessenes -s · c’est statt ce sont',lv:2,
html:attn(`<ul><li><s>Ils sont le surveillant.</s> → ${F('Ce sont les surveillants.')}</li><li><s>la école</s> → ${F('l’école')}</li><li><s>les élève</s> → ${F('les élèves')}</li><li><s>C’est l’ami de Francine.</s> (Flore) → ${F('C’est l’amie de Francine.')}</li></ul>`,'Attention!'),
ex:[
 det('Finde die Fehler.','Voilà [la école|l’école] Voltaire. Ce sont [les élève|les élèves] de la cinquième B.','l’école (Vokal) · les élèves (Plural -s).'),
 det('Finde die Fehler.','Regarde! [Ils sont le surveillant|Ce sont les surveillants]. Et voilà [le ami|l’ami] de Yann.','Ce sont les surveillants · l’ami.'),
 det('Finde die Fehler.','Voilà Flore. C’est [l’ami|l’amie] de Francine. Elle est dans [le classe|la classe] de madame Martin.','Flore → l’amie · la classe.'),
 det('Finde die Fehler.','Voilà [le professeurs|les professeurs]. Et là, c’est monsieur Marty, [les professeur|le professeur] de la cinquième A.','Plural: les professeurs · Singular: le professeur.'),
 wr('Verbessere: «Voilà le surveillants.»',['Voilà les surveillants.','Voilà le surveillant.'],'Plural → <b>les</b> surveillants (oder Singular: le surveillant).',{lv:2}),
 wr('Verbessere: «C’est la amie de Nora.»',['C’est l’amie de Nora.'],'Vor Vokal → <b>l’amie</b>.',{lv:2}),
]},
];
window.TEST_EX=[
 gapw('Wie lautet der Singular?','– Voilà les élèves de la cinquième A.<br>– Et là, c’est Nora. C’est {0} de la sixième B.',[['l’élève']],'l’élève'),
 gapw('Wie lautet der Singular?','– Voilà les amies.<br>– Et voilà Flore. C’est {0} de Francine.',[['l’amie']],'Flore → l’amie'),
 gapw('Wie lautet der Singular?','– Voilà les professeurs.<br>– Et là, c’est monsieur Marty, {0} de la cinquième A.',[['le professeur']],'le professeur'),
 wr('Setze in den Plural: «C’est le surveillant.»',['Ce sont les surveillants.'],'Ce sont les surveillants.'),
 gapw('Schreibe den Artikel.','{0} école · {1} cour · {2} garçon · {3} filles',[['l’'],['la'],['le'],['les']],'l’école · la cour · le garçon · les filles'),
 seg('le, la, l’ oder les?',['le','la','l’','les'],[['… ami','l’'],['… récré','la'],['… surveillants','les'],['… professeur','le']],'l’ami · la récré · les surveillants · le professeur'),
 wr('Übersetze: „Die Schüler sind auf dem Hof.“',['Les élèves sont dans la cour.'],'Les élèves sont dans la cour.'),
];
H.setRun({regel:6,plural:6,singular:5,training:6,spiel:1,fehler:4},{singular:[2],test:[3]});
const RE=(p,a,why,say)=>({p,a,why,say});
window.WGAMES=Object.assign(window.WGAMES||{},{
'race-art':{type:'race',ic:'🏷️',t:'Artikel-Rennen',secs:60,sub:'Welcher Artikel passt? <b>le</b>, <b>la</b>, <b>l’</b> oder <b>les</b>?',opts:['le','la','l’','les'],q:'Welcher Artikel?',items:[
 RE('… garçon','le',0,'le garçon'),RE('… fille','la',0,'la fille'),RE('… élève','l’','Vokal → l’','l’élève'),RE('… ami','l’','Vokal → l’','l’ami'),RE('… amie','l’','Vokal → l’','l’amie'),RE('… école','l’','Vokal → l’','l’école'),
 RE('… classe','la',0,'la classe'),RE('… cour','la',0,'la cour'),RE('… récré','la',0,'la récré'),RE('… professeur','le',0,'le professeur'),RE('… surveillant','le',0,'le surveillant'),RE('… surveillants','les','Plural → les','les surveillants'),
 RE('… élèves','les','Plural → les','les élèves'),RE('… oncle','l’','Vokal → l’','l’oncle'),RE('… tante','la',0,'la tante'),RE('… cousin','le',0,'le cousin'),RE('… parents','les','Plural → les','les parents'),RE('… sœur','la',0,'la sœur'),
 RE('… frère','le',0,'le frère'),RE('… arrière-grand-mère','l’','Vokal → l’','l’arrière-grand-mère'),RE('… collège','le',0,'le collège'),RE('… rentrée','la',0,'la rentrée'),RE('… fils (Plural)','les','Plural → les fils','les fils')]},
'race-plural':{type:'race',ic:'➕',t:'Plural-Rennen',secs:60,sub:'Tippe die richtige <b>Pluralform</b> an.',q:'Wie heißt der Plural?',items:[
 {p:'le garçon',a:'les garçons',o:['les garçon','le garçons']},{p:'la fille',a:'les filles',o:['les fille','la filles']},{p:'l’élève',a:'les élèves',o:['les élève','l’élèves']},
 {p:'le surveillant',a:'les surveillants',o:['les surveillant','le surveillants']},{p:'l’amie',a:'les amies',o:['les amie','l’amies']},{p:'le fils',a:'les fils',o:['les fil','les fille'],why:'fils endet schon auf -s'},
 {p:'C’est le professeur.',a:'Ce sont les professeurs.',o:['Ils sont le professeur.','C’est les professeurs.'],why:'c’est → ce sont'},{p:'C’est l’ami de Yann.',a:'Ce sont les amis de Yann.',o:['C’est les amis de Yann.','Ils sont l’ami de Yann.']},
 {p:'la cousine',a:'les cousines',o:['les cousine','la cousines']},{p:'le grand-père',a:'les grands-pères',o:['les grand-père','les grand-pères'],why:'beide Teile + s'}]}});
H.setIntro({
_lesson:{t:'le, la, l’, les & Singular/Plural',
 was:'Jedes Nomen hat einen Artikel: <b>le</b> (männlich), <b>la</b> (weiblich), <b>l’</b> (vor Vokal), <b>les</b> (Plural). Im Plural bekommt das Nomen meist ein <b>-s</b>.',
 warum:'In Aufgabe 3 der Arbeit musstest du aus dem Plural den Singular machen – mit dem richtigen Artikel. Und im Gespräch (Kästchen 2) musst du den Artikel einsetzen.',
 schritte:['Männlich oder weiblich? → le / la','Beginnt mit Vokal? → l’','Mehrere? → les + Nomen mit -s','Umgekehrt: les → le/la/l’ und -s weg.'],
 bsp:[['le garçon · la fille · l’élève','der Junge · das Mädchen · der/die Schüler/in',''],['Ce sont les surveillants.','Das sind die Aufsichtspersonen.','Yann'],['C’est l’amie de Francine.','Das ist Francines Freundin.','']],
 merk:'le · la · l’ (vor Vokal) · les (Plural)',
 fallen:[['la école','l’école','Vokal → l’.'],['les élève','les élèves','Plural → -s.'],['Ils sont le surveillant.','Ce sont les surveillants.','alles in den Plural.']]},
regel:{rule:'männlich → le · weiblich → la · Vokal/h → l’ · Plural → les',t:'Der bestimmte Artikel',was:'Welcher Artikel passt?',warum:'Ohne Artikel kein Nomen – in der Arbeit ist das Kästchen 2.',
 schritte:['Anfangsbuchstabe: Vokal? → l’','Sonst: männlich le / weiblich la.','Plural → les.'],bsp:[['l’école','die Schule',''],['la cour','der Schulhof',''],['le surveillant','die Aufsichtsperson','']],merk:'Nomen immer mit Artikel lernen!',fallen:[['le ami','l’ami','Vokal → l’.']]},
plural:{rule:'Plural: les + Nomen + s (stumm) · fils bleibt fils · c’est → ce sont',t:'Den Plural bilden',was:'Aus einem Nomen mehrere machen.',warum:'Im Plural ändern sich Artikel, Nomen und c’est.',
 schritte:['le/la/l’ → les','Nomen + s','c’est → ce sont'],bsp:[['le surveillant → les surveillants','',''],['C’est l’ami. → Ce sont les amis.','','']],merk:'les … s',fallen:[['C’est les surveillants.','Ce sont les surveillants.','mehrere → ce sont.']]},
singular:{rule:'Singular: les → le / la / l’ · -s weg · Junge/Mädchen beachten (l’ami / l’amie)',t:'Wie lautet der Singular?',was:'Genau die Aufgabe aus der Arbeit.',warum:'Hier gab es 3 Punkte. Achte bei Flore auf <b>l’amie</b>.',
 schritte:['Plural im ersten Satz finden.','Wer ist im zweiten Satz gemeint – Junge oder Mädchen?','Artikel + Nomen im Singular schreiben.'],bsp:[['Voilà les élèves. – C’est l’élève de la sixième B.','','']],merk:'Flore → l’amie · Marty → le professeur'},
training:{rule:'Artikel + Plural + c’est/ce sont im Zusammenhang.',t:'Gemischtes Training',was:'Alles zusammen im Satz.',schritte:['Satz lesen.','Artikel wählen.','Plural prüfen.'],merk:'les + -s · ce sont'},
spiel:{rule:'Schnell den Artikel und den Plural erkennen.',t:'Spiel: Artikel-Rennen',was:'Zwei Rennen gegen die Uhr.',schritte:['Start!','Schnell tippen.'],merk:'Vokal → l’'},
fehler:{rule:'Prüfe: l’ vor Vokal · les + -s · ce sont · l’amie für Mädchen',t:'Fehlerdetektiv',was:'Finde die Fehler.',schritte:['Lesen.','Fehler antippen.'],merk:'Vokal? Plural? Mädchen?'}
});
(function(){const V=window.V;
window.HERO=window.HERO||{};window.HERO['artikel-plural']='<div class="aset" style="justify-content:center">'+V.who(['Clément','Nora','Yann'])+'</div>';
H.patchIntro({_lesson:{vis:V.vs('Ils/p|sont/v|le surveillant./r','Ce/p|sont/v|les surveillants./r')}});
})();
window.WO&&window.WO.fix();
