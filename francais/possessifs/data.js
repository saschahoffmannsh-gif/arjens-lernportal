/* Lektion: Possessivbegleiter mon/ma/mes · ton/ta/tes · son/sa/ses (Wochenend-Training 28.11.2026 · Unité 3) */
const {F,G,dlg,merk,attn,tip,hoer,card,reveal,grp,spk}=H;
const {mc,gap,gapw,ord,wr,mt,dl,mul,seg,det}=X;
window.LESSON={slug:'possessifs',title:'mon/ma/mes · ton/ta/tes · son/sa/ses',kicker:'Wochenend-Training 28.–29.11.',fr:'mon père · ma mère · mes parents',icon:'👨‍👩‍👧',color:'#7c3aed',testN:8,
 intro:'Mit <b>mon, ma, mes</b> sagst du „mein/meine“, mit <b>ton, ta, tes</b> „dein/deine“ und mit <b>son, sa, ses</b> „sein/seine“ <i>und</i> „ihr/ihre“. Du lernst die zwei wichtigsten Regeln: Der Begleiter richtet sich nach dem <b>Nomen</b> – und vor einem <b>Vokal</b> steht immer <b>mon / ton / son</b>.'};
const TAB_POSS=`<table class="t poss"><tr><th></th><th>${grp('m')} männlich<br><small>le père</small></th><th>${grp('f')} weiblich<br><small>la mère</small></th><th>👥 Plural<br><small>les parents</small></th></tr>
<tr><td><b>mein</b></td><td>${F('mon père')}</td><td>${F('ma mère')}</td><td>${F('mes parents')}</td></tr>
<tr><td><b>dein</b></td><td>${F('ton père')}</td><td>${F('ta mère')}</td><td>${F('tes parents')}</td></tr>
<tr><td><b>sein / ihr</b></td><td>${F('son père')}</td><td>${F('sa mère')}</td><td>${F('ses parents')}</td></tr></table>`;
const LIST=[['mein Cousin','mon cousin'],['deine Schwester','ta sœur'],['ihre Uroma','son arrière-grand-mère'],['seine Oma','sa grand-mère'],['ihr Opa','son grand-père'],['sein Onkel','son oncle'],['deine Tante','ta tante'],['ihre Mutter','sa mère'],['deine Cousine','ta cousine'],['meine Eltern','mes parents'],['seine Brüder','ses frères'],['dein Vater','ton père']];
window.CHAPTERS=[
/* 1 */
{id:'mon-ma-mes',kind:'Regel',icon:'👨‍👩‍👧',title:'mon, ma, mes – mein, meine',sub:'Der Begleiter passt sich an das Nomen an',lv:1,
html:card('mein / meine','👨‍👩‍👧',`<p>Statt dem Artikel (le, la, les) steht ein <b>Possessivbegleiter</b>. Er richtet sich nach dem Nomen:</p><ul><li>${F('le père')} → ${F('mon père')} (mein Vater)</li><li>${F('la mère')} → ${F('ma mère')} (meine Mutter)</li><li>${F('les parents')} → ${F('mes parents')} (meine Eltern)</li></ul><p class="legend">Trick: Ersetze den Artikel! <b>le → mon · la → ma · les → mes</b></p>`)
 +card('Alle Formen auf einen Blick','📋',TAB_POSS),
ex:[
 seg('mon, ma oder mes?',['mon','ma','mes'],[['… père (le père)','mon'],['… mère (la mère)','ma'],['… parents (les parents)','mes'],['… sœur (la sœur)','ma'],['… frère (le frère)','mon'],['… cousines (les cousines)','mes']],'le → mon · la → ma · les → mes.'),
 seg('mon, ma oder mes?',['mon','ma','mes'],[['… tante','ma'],['… cousin','mon'],['… grands-parents','mes'],['… grand-mère','ma'],['… grand-père','mon'],['… frères','mes']],'la tante → ma · le cousin → mon · les grands-parents → mes · la grand-mère → ma · le grand-père → mon.'),
 gap('Ergänze.','Voilà {0} père et {1} mère.',[['mon','ma','mes'],['ma','mon','mes']],'le père → mon · la mère → ma.'),
 gap('Ergänze.','Et voilà {0} grands-parents.',[['mes','mon','ma']],'Plural → mes.'),
 mt('Was gehört zusammen?',[['mon frère','mein Bruder'],['ma sœur','meine Schwester'],['mes cousins','meine Cousins'],['ma tante','meine Tante'],['mon oncle','mein Onkel']],'mon (m) · ma (f) · mes (Plural).'),
 wr('Übersetze: „meine Mutter“',['ma mère'],'la mère → <b>ma</b> mère.',{lv:2}),
 wr('Übersetze: „mein Großvater“',['mon grand-père'],'le grand-père → <b>mon</b> grand-père.',{lv:2,must:true}),
 wr('Übersetze: „meine Eltern“',['mes parents'],'les parents → <b>mes</b> parents.',{lv:2}),
 wr('Übersetze: „meine Schwester“',['ma sœur'],'la sœur → <b>ma</b> sœur (œ: oder oe tippen).',{lv:2}),
]},
/* 2 */
{id:'ton-son',kind:'Regel',icon:'👉',title:'ton, ta, tes – son, sa, ses',sub:'dein/deine · sein/seine · ihr/ihre',lv:1,
html:card('dein – sein – ihr','👉',`<p>Genauso funktionieren <b>dein</b> und <b>sein/ihr</b>:</p>${TAB_POSS}<ul><li>${F('Comment s’appelle ta sœur?')} – Wie heißt deine Schwester?</li><li>${F('Voilà Yann et son frère.')} – Da ist Yann mit seinem Bruder.</li><li>${F('Voilà Nora et ses parents.')} – Da ist Nora mit ihren Eltern.</li></ul>`)
 +merk('⭐ Das m-t-s-Prinzip',`<p><b>m</b> = mein · <b>t</b> = dein · <b>s</b> = sein / ihr</p><p>Dahinter immer das gleiche Muster: <b>-on</b> (männlich) · <b>-a</b> (weiblich) · <b>-es</b> (Plural).</p>`),
ex:[
 seg('ton, ta oder tes?',['ton','ta','tes'],[['… frère','ton'],['… sœur','ta'],['… parents','tes'],['… tante','ta'],['… cousins','tes'],['… père','ton']],'le → ton · la → ta · les → tes.'),
 seg('son, sa oder ses?',['son','sa','ses'],[['Yann et … père','son'],['Yann et … mère','sa'],['Nora et … parents','ses'],['Nora et … frère','son'],['Clément et … sœurs','ses'],['Valentine et … tante','sa']],'Es zählt das Nomen: le père → son · la mère → sa · les parents → ses.'),
 gap('Ergänze (dein).','Comment s’appelle {0} sœur?',[['ta','ton','tes']],'la sœur → <b>ta</b> sœur.'),
 gap('Ergänze (dein).','Ils sont où, {0} parents?',[['tes','ton','ta']],'les parents → <b>tes</b> parents.'),
 gap('Ergänze (sein).','Voilà Yann et {0} grand-père.',[['son','sa','ses']],'le grand-père → <b>son</b> grand-père.'),
 gap('Ergänze (ihr).','Voilà Nora et {0} mère.',[['sa','son','ses']],'la mère → <b>sa</b> mère.'),
 wr('Übersetze: „deine Tante“',['ta tante'],'la tante → <b>ta</b> tante.',{lv:2}),
 wr('Übersetze: „dein Bruder“',['ton frère'],'le frère → <b>ton</b> frère.',{lv:2}),
 wr('Übersetze: „seine Eltern“',['ses parents'],'les parents → <b>ses</b> parents.',{lv:2}),
 wr('Übersetze: „Wie heißt deine Schwester?“',['Comment s’appelle ta sœur?','Ta sœur s’appelle comment?'],'Comment s’appelle <b>ta</b> sœur?',{lv:3}),
]},
/* 3 */
{id:'sein-ihr',kind:'Regel ★★',icon:'⚖️',title:'Die große Falle: sein oder ihr? → son / sa / ses',sub:'Nicht der Besitzer zählt, sondern das Nomen!',lv:2,
html:card('son / sa / ses = sein UND ihr','⚖️',`<p>Im Deutschen fragst du: Gehört es einem <b>Jungen</b> (sein) oder einem <b>Mädchen</b> (ihr)? <b>Im Französischen ist das egal!</b> Nur das Nomen zählt:</p>
<table class="t"><tr><th>Deutsch</th><th>Französisch</th><th>Warum?</th></tr>
<tr><td>sein Vater (Yanns)</td><td>${F('son père')}</td><td>le père</td></tr><tr><td><b>ihr</b> Vater (Noras)</td><td>${F('son père')}</td><td>le père → auch <b>son</b>!</td></tr>
<tr><td><b>seine</b> Mutter (Yanns)</td><td>${F('sa mère')}</td><td>la mère → auch <b>sa</b>!</td></tr><tr><td>ihre Mutter (Noras)</td><td>${F('sa mère')}</td><td>la mère</td></tr>
<tr><td>seine / ihre Eltern</td><td>${F('ses parents')}</td><td>les parents</td></tr></table>`)
 +merk('⭐ So gehst du vor',`<ol><li>Welches Nomen? → ${F('le grand-père')}</li><li>Artikel austauschen: le → <b>son</b> · la → <b>sa</b> · les → <b>ses</b></li><li>Fertig: <b>ihr</b> Opa = ${F('son grand-père')} · <b>sein</b> Opa = ${F('son grand-père')}</li></ol>`)
 +attn(`<ul><li><s>ihr Opa = sa grand-père</s> → ${F('son grand-père')} (le grand-père!)</li><li><s>ihre Mutter = mère</s> → ${F('sa mère')} – der Begleiter darf nicht fehlen!</li></ul>`),
ex:[
 mc('Nora zeigt ein Foto: „Das ist ihr Opa.“',['C’est son grand-père.','C’est sa grand-père.','C’est ses grand-père.','C’est grand-père.'],'le grand-père → <b>son</b> grand-père – egal ob sein oder ihr!',{fr:true,must:true}),
 mc('Yann zeigt ein Foto: „Das ist seine Mutter.“',['C’est sa mère.','C’est son mère.','C’est ses mère.','C’est mère.'],'la mère → <b>sa</b> mère – auch wenn es „seine“ heißt.',{fr:true}),
 mc('„ihre Mutter“ (Noras Mutter)',['sa mère','son mère','mère','ta mère'],'la mère → <b>sa</b> mère. Der Begleiter muss da stehen!',{fr:true,must:true}),
 mc('„ihr Onkel“ (Noras Onkel)',['son oncle','sa oncle','ses oncle','oncle'],'l’oncle (männlich) → <b>son</b> oncle.',{fr:true}),
 seg('son, sa oder ses?',['son','sa','ses'],[['ihr Vater','son'],['seine Schwester','sa'],['ihr Bruder','son'],['seine Oma','sa'],['ihre Eltern','ses'],['sein Cousin','son']],'Nur das Nomen zählt: le père → son · la sœur → sa · le frère → son · la grand-mère → sa · les parents → ses · le cousin → son.'),
 wr('Übersetze: „ihr Opa“',['son grand-père'],'le grand-père → <b>son</b> grand-père.',{lv:2,must:true}),
 wr('Übersetze: „seine Oma“',['sa grand-mère'],'la grand-mère → <b>sa</b> grand-mère.',{lv:2}),
 wr('Übersetze: „ihre Mutter“',['sa mère'],'la mère → <b>sa</b> mère.',{lv:2}),
 wr('Übersetze: „sein Onkel“',['son oncle'],'l’oncle → <b>son</b> oncle.',{lv:2}),
 wr('Übersetze: „Nora ist mit ihrem Bruder im Hof.“',['Nora est dans la cour avec son frère.','Nora est avec son frère dans la cour.'],'le frère → <b>son</b> frère.',{lv:3}),
]},
/* 4 */
{id:'vokal',kind:'Regel ★★',icon:'🅰️',title:'Vor Vokal: mon amie, mon arrière-grand-mère',sub:'ma / ta / sa werden vor Vokal zu mon / ton / son',lv:2,
html:card('Vor einem Vokal','🅰️',`<p>Vor einem weiblichen Nomen, das mit einem <b>Vokal</b> (a, e, é, i, o, u) oder stummem <b>h</b> beginnt, sagt man <b>mon / ton / son</b> – sonst würden zwei Vokale zusammenstoßen (<s>ma amie</s>):</p>
<table class="t"><tr><th>weiblich + Vokal</th><th>✓</th></tr><tr><td>l’amie</td><td>${F('mon amie')} · ${F('ton amie')} · ${F('son amie')}</td></tr><tr><td>l’arrière-grand-mère</td><td>${F('mon arrière-grand-mère')} · ${F('son arrière-grand-mère')}</td></tr><tr><td>l’école</td><td>${F('mon école')} · ${F('ton école')}</td></tr></table>
<p class="legend">Man bindet: ${F('mon‿amie')} [mɔ̃nami], ${F('son‿arrière-grand-mère')}.</p>`)
 +attn(`<ul><li><s>ma arrière-grand-mère</s> → ${F('mon arrière-grand-mère')}</li><li><s>ma amie</s> → ${F('mon amie')}</li><li>Aber: ${F('ma grand-mère')} – „grand“ beginnt mit g, kein Vokal!</li></ul>`),
ex:[
 seg('ma oder mon?',['ma','mon'],[['… amie (Nora)','mon'],['… arrière-grand-mère','mon'],['… grand-mère','ma'],['… école','mon'],['… cousine','ma'],['… tante','ma']],'Vokal am Anfang → mon (auch bei weiblichen Nomen) · sonst la → ma.'),
 seg('sa oder son?',['sa','son'],[['… amie','son'],['… sœur','sa'],['… arrière-grand-mère','son'],['… mère','sa'],['… école','son']],'Vor Vokal → son · sonst sa.'),
 gap('Ergänze.','Ils sont chez {0} arrière-grand-mère à Nice.',[['mon','ma','mes']],'arrière beginnt mit Vokal → <b>mon</b> arrière-grand-mère.'),
 gap('Ergänze.','Voilà Nora. C’est {0} amie.',[['mon','ma','mes']],'amie beginnt mit Vokal → <b>mon</b> amie.'),
 mc('„meine Uroma“ – welche Form ist richtig?',['mon arrière-grand-mère','ma arrière-grand-mère','mes arrière-grand-mère','mon arrière-grand-père'],'Vokal → <b>mon</b> arrière-grand-mère.',{fr:true,must:true}),
 wr('Übersetze: „meine Uroma“',['mon arrière-grand-mère'],'Vokal → <b>mon</b> arrière-grand-mère.',{lv:2,must:true}),
 wr('Übersetze: „ihre Uroma“',['son arrière-grand-mère'],'Vokal → <b>son</b> arrière-grand-mère.',{lv:2}),
 wr('Übersetze: „deine Freundin“',['ton amie'],'Vokal → <b>ton</b> amie.',{lv:2}),
]},
/* 5 */
{id:'uebersetzen',kind:'Training ★★',icon:'📓',title:'Übersetzen wie im Heft',sub:'mein Cousin · deine Schwester · ihre Uroma …',lv:2,
html:tip('Wie im Heft: Übersetze jede Zeile. Denke an die drei Schritte: <b>1.</b> Nomen mit Artikel (le / la / l’ / les) · <b>2.</b> Person (m / t / s) · <b>3.</b> Vokal? → mon / ton / son.','📓')
 +reveal('📋 Die Liste aus dem Heft mit Lösung',`<table class="t">${LIST.map(r=>`<tr><td>${r[0]}</td><td>${F(r[1])}</td></tr>`).join('')}</table>`),
ex:LIST.map(([de,fr],i)=>wr(`Übersetze: „${de}“`,[fr],`${de} = <b>${fr}</b>.`,{lv:2,must:i<9&&i%3===2})).concat([
 mt('Was gehört zusammen?',[['ta sœur','deine Schwester'],['son oncle','sein Onkel'],['sa mère','ihre Mutter'],['son grand-père','ihr Opa'],['mon cousin','mein Cousin']],'Der Begleiter richtet sich nach dem Nomen.')]),
},
/* 6 */
{id:'text',kind:'Training ★★',icon:'🖼️',title:'Wie im Buch: Dans ma chambre, il y a un coin photos',sub:'Complète. Utilise mon, ma ou mes.',lv:2,keepOrder:true,
html:tip('Ein Mädchen erzählt von den Fotos in ihrem Zimmer. Ergänze <b>mon, ma oder mes</b>. Tipp: Denk dir den Artikel dazu (la chambre → ma chambre).','🖼️'),
ex:[
 gap('Complète avec mon, ma ou mes (1).','Dans {0} chambre, il y a un coin photos. Sur une photo, il y a {1} parents. Ils sont à Paris avec {2} sœur. Il y a aussi une photo avec {3} père et {4} tante Charlotte.',[['ma','mon','mes'],['mes','mon','ma'],['ma','mon','mes'],['mon','ma','mes'],['ma','mon','mes']],'la chambre → ma · les parents → mes · la sœur → ma · le père → mon · la tante → ma.'),
 gap('Complète avec mon, ma ou mes (2).','Ils sont chez {0} grands-parents. Il y a une photo avec {1} oncle Mario, {2} mère, {3} cousine Lorette et {4} grand-père.',[['mes','mon','ma'],['mon','ma','mes'],['ma','mon','mes'],['ma','mon','mes'],['mon','ma','mes']],'les grands-parents → mes · l’oncle → mon · la mère → ma · la cousine → ma · le grand-père → mon.'),
 gap('Complète avec mon, ma ou mes (3).','Ils sont chez {0} arrière-grand-mère à Nice. Il y a aussi une photo de {1} cousines Germaine et Léonie. Elles sont dans {2} chambre, devant {3} coin photos.',[['mon','ma','mes'],['mes','ma','mon'],['ma','mon','mes'],['mon','ma','mes']],'arrière-grand-mère (Vokal) → mon · les cousines → mes · la chambre → ma · le coin photos → mon.'),
 gapw('Schreibe mon, ma oder mes (neuer Text).','Voilà {0} famille! Ici, c’est {1} frère Lukas et {2} sœur Mia. Et là, ce sont {3} grands-parents de Kaiserslautern. Le monsieur avec {4} mère, c’est {5} oncle Mario. Et la dame, c’est {6} arrière-grand-mère.',[['ma'],['mon'],['ma'],['mes'],['ma'],['mon'],['mon']],'la famille → ma · le frère → mon · la sœur → ma · les grands-parents → mes · la mère → ma · l’oncle → mon · l’arrière-grand-mère → mon.',{lv:3,must:true}),
 gapw('Nora erzählt von Yann. Schreibe son, sa oder ses.','Voilà Yann avec {0} père et {1} mère. Et là, ce sont {2} grands-parents. La fille, c’est {3} sœur. Et le garçon, c’est {4} cousin.',[['son'],['sa'],['ses'],['sa'],['son']],'le père → son · la mère → sa · les grands-parents → ses · la sœur → sa · le cousin → son.',{lv:3}),
]},
/* 7 */
{id:'spiel',kind:'Spiel',icon:'⏱️',title:'Spiel: Begleiter-Rennen',sub:'mon/ma/mes · ton/ta/tes · son/sa/ses gegen die Uhr',lv:1,openHtml:true,
html:'<div class="wg" data-wg="race-poss" style="--c:#7c3aed"></div><div class="wg" data-wg="race-sein" style="--c:#7c3aed"></div>',
ex:[
 seg('Schnell-Check',['son','sa','ses'],[['ihr Vater','son'],['seine Mutter','sa'],['ihre Uroma','son'],['seine Cousinen','ses']],'le père → son · la mère → sa · Vokal → son · Plural → ses.'),
]},
/* 8 */
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv',sub:'Begleiter fehlt · falsche Person · ma vor Vokal · sein/ihr',lv:2,
html:attn(`<ul><li><s>deine Schwester = ta fille</s> → ${F('ta sœur')} (la fille = Tochter / Mädchen)</li><li><s>ihre Mutter = mère</s> → ${F('sa mère')}</li><li><s>ma arrière-grand-mère</s> → ${F('mon arrière-grand-mère')}</li><li><s>ihr Opa = sa grand-père</s> → ${F('son grand-père')}</li></ul>`,'Attention! Diese Fehler passieren oft'),
ex:[
 det('Finde die Fehler.','Voilà [ma|mon] arrière-grand-mère et [mon|ma] grand-mère.','Vokal → mon arrière-grand-mère · la grand-mère → ma.'),
 det('Finde die Fehler. (Nora zeigt ein Foto von Yanns Familie: „Das ist sein Opa und seine Mutter.“)','C’est [sa|son] grand-père et [son|sa] mère.','le grand-père → son · la mère → sa – egal, wem sie gehören.'),
 det('Finde die Fehler.','Comment s’appelle [ta fille|ta sœur]? Et [ton|tes] parents, ils sont de Paris?','Schwester = la sœur → ta sœur · les parents → tes.'),
 det('Finde die Fehler.','Voilà [mon|mes] cousines et [ma|mon] oncle Mario.','les cousines → mes · l’oncle → mon.'),
 wr('Verbessere: «ihre Mutter» = «mère»',['sa mère'],'Der Begleiter muss da stehen: <b>sa</b> mère.',{lv:2}),
 wr('Verbessere: «deine Schwester» = «ta fille»',['ta sœur'],'Schwester = <b>la sœur</b> → ta sœur.',{lv:2,must:true}),
 wr('Verbessere: «meine Uroma» = «ma arrière-grand-mère»',['mon arrière-grand-mère'],'Vokal → <b>mon</b>.',{lv:2}),
]},
];
window.TEST_EX=[
 wr('Übersetze: „deine Schwester“',['ta sœur'],'ta sœur'),
 wr('Übersetze: „ihre Uroma“',['son arrière-grand-mère'],'Vokal → son arrière-grand-mère'),
 wr('Übersetze: „ihr Opa“',['son grand-père'],'le grand-père → son'),
 wr('Übersetze: „seine Oma“',['sa grand-mère'],'la grand-mère → sa'),
 wr('Übersetze: „ihre Mutter“',['sa mère'],'sa mère'),
 wr('Übersetze: „sein Onkel“',['son oncle'],'son oncle'),
 gap('Complète avec mon, ma ou mes.','Sur la photo, il y a {0} parents, {1} sœur et {2} oncle Mario. Ils sont chez {3} arrière-grand-mère.',[['mes','mon','ma'],['ma','mon','mes'],['mon','ma','mes'],['mon','ma','mes']],'mes parents · ma sœur · mon oncle · mon arrière-grand-mère'),
 gapw('Schreibe ton, ta oder tes.','Comment s’appelle {0} sœur? Et {1} parents? Et {2} frère?',[['ta'],['tes'],['ton']],'ta sœur · tes parents · ton frère'),
 seg('son, sa oder ses?',['son','sa','ses'],[['ihr Vater','son'],['seine Mutter','sa'],['ihre Eltern','ses']],'le père → son · la mère → sa · les parents → ses'),
];
H.setRun({'mon-ma-mes':6,'ton-son':6,'sein-ihr':6,vokal:5,uebersetzen:8,text:3,spiel:1,fehler:4},{'sein-ihr':[0,5],uebersetzen:[2],text:[3],test:[1,2,4]});
const RP=(p,a,why)=>({p,a,why});
window.WGAMES=Object.assign(window.WGAMES||{},{
'race-poss':{type:'race',ic:'👨‍👩‍👧',t:'Begleiter-Rennen',secs:75,sub:'Wähle den passenden Begleiter. Achtung: Vor Vokal → <b>mon / ton / son</b>!',q:'Welcher Begleiter passt?',items:[
 {p:'mein Vater',a:'mon père',o:['ma père','mes père']},{p:'meine Mutter',a:'ma mère',o:['mon mère','mes mère']},{p:'meine Eltern',a:'mes parents',o:['mon parents','ma parents']},
 {p:'meine Uroma',a:'mon arrière-grand-mère',o:['ma arrière-grand-mère','mes arrière-grand-mère'],why:'Vokal → mon'},{p:'meine Freundin',a:'mon amie',o:['ma amie','mon ami'],why:'Vokal → mon · Freundin → amie'},
 {p:'deine Schwester',a:'ta sœur',o:['ta fille','ton sœur'],why:'Schwester = la sœur'},{p:'dein Bruder',a:'ton frère',o:['ta frère','tes frère']},{p:'deine Eltern',a:'tes parents',o:['ton parents','ta parents']},
 {p:'deine Tante',a:'ta tante',o:['ton tante','tes tante']},{p:'deine Cousine',a:'ta cousine',o:['ton cousine','ta cousin']},{p:'mein Cousin',a:'mon cousin',o:['ma cousin','mon cousine']},
 {p:'meine Oma',a:'ma grand-mère',o:['mon grand-mère','ma grand-père'],why:'grand beginnt mit g → ma'},{p:'meine Großeltern',a:'mes grands-parents',o:['mon grands-parents','ma grands-parents']},{p:'dein Onkel',a:'ton oncle',o:['ta oncle','tes oncle']}]},
'race-sein':{type:'race',ic:'⚖️',t:'sein-oder-ihr-Rennen',secs:60,sub:'son, sa oder ses? Denk dran: <b>Nur das Nomen zählt!</b>',opts:['son','sa','ses'],q:'son, sa oder ses?',items:[
 RP('ihr Vater (le père)','son','le père → son'),RP('sein Vater (le père)','son'),RP('ihre Mutter (la mère)','sa'),RP('seine Mutter (la mère)','sa','la mère → sa'),RP('ihr Opa (le grand-père)','son','le grand-père → son'),
 RP('seine Oma (la grand-mère)','sa','la grand-mère → sa'),RP('ihre Uroma (l’arrière-grand-mère)','son','Vokal → son'),RP('sein Onkel (l’oncle)','son'),RP('ihre Tante (la tante)','sa'),RP('seine Eltern (les parents)','ses'),
 RP('ihre Cousinen (les cousines)','ses'),RP('ihr Bruder (le frère)','son','le frère → son'),RP('seine Schwester (la sœur)','sa','la sœur → sa'),RP('ihre Freundin (l’amie)','son','Vokal → son'),RP('sein Sohn (le fils)','son'),RP('ihre Tochter (la fille)','sa')]}});
H.setIntro({
_lesson:{t:'mon/ma/mes · ton/ta/tes · son/sa/ses',
 was:'Mit den <b>Possessivbegleitern</b> sagst du, wem etwas gehört: mein, dein, sein/ihr.',
 warum:'Für Unité 3 (Ma famille) brauchst du sie in jedem Satz. In der Übersetzung „mein Cousin, deine Schwester, ihre Uroma …“ gab es viele Fehler – hier lernst du, wie es sicher klappt.',
 schritte:['Nomen mit Artikel denken: la mère.','Person wählen: m (mein) · t (dein) · s (sein/ihr).','Artikel tauschen: le → mon · la → ma · les → mes.','Vokal am Anfang? → mon / ton / son.'],
 bsp:[['mon père · ma mère · mes parents','mein Vater · meine Mutter · meine Eltern','Arjen'],['Comment s’appelle ta sœur?','Wie heißt deine Schwester?','Yann'],['C’est son grand-père.','Das ist ihr Opa.','Nora'],['mon arrière-grand-mère','meine Uroma','Arjen']],
 merk:'le → mon/ton/son · la → ma/ta/sa · les → mes/tes/ses · Vokal → mon/ton/son',
 fallen:[['ihr Opa = sa grand-père','son grand-père','Nur das Nomen zählt.'],['ma arrière-grand-mère','mon arrière-grand-mère','Vokal → mon.'],['ihre Mutter = mère','sa mère','Begleiter nie weglassen.']]},
'mon-ma-mes':{rule:'mein: le → mon · la → ma · les → mes',t:'mon, ma, mes',was:'„mein / meine“ auf Französisch.',warum:'Damit stellst du deine Familie vor.',
 schritte:['Artikel des Nomens?','le → mon · la → ma · les → mes'],bsp:[['mon père','mein Vater','Arjen'],['ma mère','meine Mutter','Arjen'],['mes parents','meine Eltern','Arjen']],merk:'Artikel tauschen!'},
'ton-son':{rule:'dein: ton/ta/tes · sein/ihr: son/sa/ses – gleiches Muster wie mon/ma/mes',t:'ton, ta, tes – son, sa, ses',was:'„dein“ und „sein/ihr“.',warum:'Damit fragst du nach der Familie anderer.',
 schritte:['m = mein · t = dein · s = sein/ihr','-on (m) · -a (f) · -es (Plural)'],bsp:[['Comment s’appelle ta sœur?','Wie heißt deine Schwester?','Yann'],['Voilà Yann et son frère.','Da ist Yann mit seinem Bruder.','']],merk:'m – t – s'},
'sein-ihr':{rule:'son/sa/ses = sein UND ihr. Es zählt nur das Nomen: le père → son père (sein/ihr Vater) · la mère → sa mère (seine/ihre Mutter)',t:'sein oder ihr?',
 was:'Im Französischen gibt es keinen Unterschied zwischen „sein“ und „ihr“.',warum:'Hier passieren die meisten Fehler: ihr Opa = <b>son</b> grand-père, nicht sa!',
 schritte:['Den Besitzer vergessen!','Nur aufs Nomen schauen: le / la / les?','le → son · la → sa · les → ses'],bsp:[['C’est son grand-père.','Das ist ihr/sein Opa.','Nora'],['C’est sa mère.','Das ist seine/ihre Mutter.','Yann']],
 merk:'Der Begleiter richtet sich nach dem Nomen, nicht nach dem Besitzer.',fallen:[['sa grand-père (ihr Opa)','son grand-père','le grand-père → son.']]},
vokal:{rule:'Vor Vokal/h: ma, ta, sa → mon, ton, son (mon amie, mon arrière-grand-mère)',t:'Vor Vokal',was:'Vor Vokal sagt man mon/ton/son – auch bei weiblichen Nomen.',warum:'<s>ma arrière-grand-mère</s> war ein Fehler in der Arbeit.',
 schritte:['Beginnt das Nomen mit a, e, é, i, o, u, h?','Dann mon / ton / son.'],bsp:[['mon arrière-grand-mère','meine Uroma','Arjen'],['mon amie Nora','meine Freundin Nora','Arjen']],merk:'Vokal → mon',fallen:[['ma amie','mon amie','Vokal → mon.']]},
uebersetzen:{rule:'1. Nomen + Artikel · 2. Person (m/t/s) · 3. Vokal → mon/ton/son',t:'Übersetzen wie im Heft',was:'Die Liste aus dem Heft – Wort für Wort.',schritte:['Nomen mit Artikel.','Person.','Vokal-Check.'],merk:'deine Schwester = ta sœur (la fille = die Tochter!)'},
text:{rule:'Artikel dazudenken: la chambre → ma chambre · le père → mon père · les parents → mes parents',t:'Wie im Buch',was:'Der Text aus dem Buch – und neue Texte.',schritte:['Nomen finden.','Artikel denken.','Begleiter einsetzen.'],merk:'l’oncle → mon oncle'},
spiel:{rule:'Schnell den passenden Begleiter finden.',t:'Spiel: Begleiter-Rennen',was:'Zwei Rennen.',schritte:['Start!','Tippen!'],merk:'Nur das Nomen zählt.'},
fehler:{rule:'Prüfe: Begleiter da? · richtige Person? · Vokal → mon? · sein/ihr → Nomen?',t:'Fehlerdetektiv',was:'Finde die Fehler.',schritte:['Lesen.','Nomen prüfen.','Fehler antippen.'],merk:'la sœur = Schwester · la fille = Tochter'}
});
(function(){const V=window.V;
window.HERO=window.HERO||{};window.HERO.possessifs='<div class="aset" style="justify-content:center">'+V.who(['Arjen','Nora','Yann'])+'</div>';
H.patchIntro({_lesson:{vis:TAB_POSS},'sein-ihr':{vis:V.vs('ihr Opa →/p|sa/v|grand-père/r','ihr Opa →/p|son/v|grand-père/r')}});
})();
window.WO&&window.WO.fix();
