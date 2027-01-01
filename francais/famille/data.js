/* Lektion: Wortschatz Famille & École (Wochenend-Training 28.11.2026 · Unité 1–3) */
const {F,G,dlg,merk,attn,tip,hoer,card,reveal,grp,spk}=H;
const {mc,gap,gapw,ord,wr,mt,dl,mul,seg,det}=X;
window.LESSON={slug:'famille',title:'Wortschatz: Famille & École',kicker:'Wochenend-Training 28.–29.11.',fr:'la mère · le père · la sœur · l’école · la cour',icon:'🌳',color:'#16a34a',testN:8,
 intro:'Alle Wörter für die <b>Familie</b> (Unité 3) und die <b>Schule</b> (Unité 1) – immer <b>mit Artikel</b>. Mit Memory, einem <b>Stammbaum</b> zum Beschriften und den Buchstabensalaten aus dem Buch.'};
const FAM=[['la mère','die Mutter','f'],['le père','der Vater','m'],['les parents','die Eltern','p'],['le frère','der Bruder','m'],['la sœur','die Schwester','f'],['le fils','der Sohn','m'],['la fille','die Tochter / das Mädchen','f'],['l’oncle','der Onkel','m'],['la tante','die Tante','f'],['le cousin','der Cousin','m'],['la cousine','die Cousine','f'],['le grand-père','der Großvater / Opa','m'],['la grand-mère','die Großmutter / Oma','f'],['les grands-parents','die Großeltern','p'],['l’arrière-grand-mère','die Urgroßmutter / Uroma','f'],['la famille','die Familie','f']];
const ECO=[['l’école','die Schule'],['le collège','die Gesamtschule (Kl. 6–9)'],['la classe','die Klasse'],['la cour','der Schulhof'],['la récréation / la récré','die Pause'],['le professeur / le prof','der Lehrer / die Lehrerin'],['le surveillant / la surveillante','die Aufsichtsperson'],['l’élève','der Schüler / die Schülerin'],['l’ami / l’amie','der Freund / die Freundin'],['la rentrée','der erste Schultag nach den Ferien'],['le garçon','der Junge'],['la sixième','die 6. Klasse']];
const tab=(L)=>`<table class="t">${L.map(r=>`<tr><td>${F(r[0])}</td><td>${r[1]}</td></tr>`).join('')}</table>`;
/* Buchstabensalat: deterministisch gemischt, nie das Originalwort */
function scr(w,seed){const base=w.replace(/^(le |la |l’|les )/,'');let s=seed||7;
 const mix=p=>{const a=[...p];for(let i=a.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a.join('');};
 let r=base.split('-').map(mix).join('-');if(r===base)r=base.split('-').map(p=>[...p].reverse().join('')).join('-');return r;}
window.CHAPTERS=[
/* 1 */
{id:'familie',kind:'Wortschatz',icon:'👪',title:'Die Familie – la famille',sub:'la mère · le père · le frère · la sœur · l’oncle · la tante …',lv:1,
html:card('Ma famille','👪',tab(FAM))
 +merk('⭐ Wörter mit Tücken',`<ul><li>${F('la fille')} = die <b>Tochter</b> <i>und</i> das <b>Mädchen</b> – aber <b>nicht</b> die Schwester! Schwester = ${F('la sœur')}</li><li>${F('le fils')} [fis] – das s spricht man!</li><li>${F('la sœur')} – mit <b>œ</b> (wenn du keine Taste hast: oe)</li><li>${F('les grands-parents')} – grand<b>s</b> mit s</li><li>${F('l’oncle')}, ${F('l’arrière-grand-mère')} – vor Vokal <b>l’</b></li></ul>`),
ex:[
 mt('Was gehört zusammen?',[['la mère','die Mutter'],['le père','der Vater'],['la sœur','die Schwester'],['le frère','der Bruder'],['la tante','die Tante'],['l’oncle','der Onkel']],'Familienwörter immer mit Artikel lernen.'),
 mt('Was gehört zusammen?',[['le fils','der Sohn'],['la fille','die Tochter'],['le cousin','der Cousin'],['la cousine','die Cousine'],['les grands-parents','die Großeltern']],'le fils · la fille · le cousin · la cousine · les grands-parents.'),
 mc('Was heißt «la sœur»?',['die Schwester','die Tochter','die Tante','die Mutter'],'la sœur = die Schwester.',{say:'la sœur'}),
 mc('Was heißt «la fille»?',['die Tochter / das Mädchen','die Schwester','die Freundin','die Cousine'],'la fille = die Tochter <b>oder</b> das Mädchen.',{say:'la fille'}),
 mc('Wie sagt man „die Urgroßmutter“?',['l’arrière-grand-mère','la grand-mère','la arrière-grand-mère','l’arrière-mère'],'<b>l’arrière-grand-mère</b> – vor Vokal l’.',{fr:true}),
 seg('le, la, l’ oder les?',['le','la','l’','les'],[['… oncle','l’'],['… tante','la'],['… fils','le'],['… grands-parents','les'],['… cousine','la'],['… frère','le']],'l’oncle · la tante · le fils · les grands-parents · la cousine · le frère.'),
 wr('Übersetze mit Artikel: „die Schwester“',['la sœur'],'<b>la sœur</b> – mit œ.',{lv:2,must:true}),
 wr('Übersetze mit Artikel: „der Onkel“',['l’oncle'],'<b>l’oncle</b> – vor Vokal l’.',{lv:2}),
 wr('Übersetze mit Artikel: „die Großeltern“',['les grands-parents'],'<b>les grands-parents</b>.',{lv:2}),
 wr('Übersetze mit Artikel: „der Sohn“',['le fils'],'<b>le fils</b> [fis].',{lv:2}),
 wr('Übersetze mit Artikel: „die Cousine“',['la cousine'],'<b>la cousine</b>.',{lv:2}),
]},
/* 2 */
{id:'schule',kind:'Wortschatz',icon:'🏫',title:'Die Schule – l’école',sub:'la classe · la cour · la récré · le professeur · l’élève …',lv:1,
html:card('À l’école','🏫',tab(ECO))+tip('In Frankreich geht man nach der Grundschule ins <b>collège</b>. Die Klassen heißen <b>sixième</b> (6.), <b>cinquième</b> (7.), <b>quatrième</b> (8.), <b>troisième</b> (9.).','🇫🇷'),
ex:[
 mt('Was gehört zusammen?',[['la cour','der Schulhof'],['la récré','die Pause'],['l’élève','der Schüler'],['la classe','die Klasse'],['la rentrée','der erste Schultag']],'la cour · la récré · l’élève · la classe · la rentrée.'),
 mc('Was heißt «la cour»?',['der Schulhof','die Pause','die Klasse','der Kurs'],'la cour = der Schulhof · la récré = die Pause.',{say:'la cour'}),
 mc('Was heißt «le surveillant»?',['die Aufsichtsperson','der Schüler','der Direktor','der Hausmeister'],'Le surveillant / la surveillante passt in der Pause und auf dem Hof auf.',{say:'le surveillant'}),
 mc('Was heißt «la rentrée»?',['der erste Schultag nach den Ferien','die Pause','der Heimweg','das Klassenzimmer'],'C’est la rentrée! = Die Schule fängt wieder an!',{say:'C’est la rentrée!'}),
 wr('Übersetze mit Artikel: „die Schule“',['l’école'],'<b>l’école</b>.',{lv:2}),
 wr('Übersetze mit Artikel: „der Schulhof“',['la cour'],'<b>la cour</b>.',{lv:2}),
 wr('Übersetze mit Artikel: „die Pause“',['la récré','la récréation'],'<b>la récré</b> (la récréation).',{lv:2}),
 wr('Übersetze mit Artikel: „der Schüler“',['l’élève'],'<b>l’élève</b>.',{lv:2}),
 wr('Übersetze mit Artikel: „die Aufsichtspersonen“',['les surveillants','les surveillantes'],'<b>les surveillants</b>.',{lv:2,must:true}),
]},
/* 3 */
{id:'beziehungen',kind:'Training ★★',icon:'🔗',title:'Wer ist wer? Familienrätsel',sub:'Le père de mon père, c’est mon grand-père.',lv:2,
html:card('Familienrätsel','🔗',`<p>Mit <b>de</b> sagst du, zu wem jemand gehört:</p><ul><li>${F('Le père de mon père, c’est mon grand-père.')}</li><li>${F('La sœur de ma mère, c’est ma tante.')}</li><li>${F('Le fils de mon oncle, c’est mon cousin.')}</li><li>${F('La mère de ma grand-mère, c’est mon arrière-grand-mère.')}</li></ul>`),
ex:[
 mc('Le père de mon père, c’est …',['mon grand-père','mon oncle','mon frère','mon cousin'],'Der Vater meines Vaters = mein Großvater.',{fr:true}),
 mc('La sœur de ma mère, c’est …',['ma tante','ma cousine','ma sœur','ma grand-mère'],'Die Schwester meiner Mutter = meine Tante.',{fr:true}),
 mc('Le fils de mon oncle, c’est …',['mon cousin','mon frère','mon fils','mon grand-père'],'Der Sohn meines Onkels = mein Cousin.',{fr:true}),
 mc('La fille de ma tante, c’est …',['ma cousine','ma sœur','ma fille','ma tante'],'Die Tochter meiner Tante = meine Cousine.',{fr:true}),
 mc('La mère de ma grand-mère, c’est …',['mon arrière-grand-mère','ma arrière-grand-mère','ma mère','ma tante'],'… = <b>mon</b> arrière-grand-mère (Vokal → mon).',{fr:true}),
 mc('Le frère de ma mère, c’est …',['mon oncle','mon cousin','mon père','mon grand-père'],'Der Bruder meiner Mutter = mein Onkel.',{fr:true}),
 gapw('Schreibe das Familienwort mit mon, ma oder mes.','La fille de mes parents, c’est {0}.',[['ma sœur']],'= meine Schwester → <b>ma sœur</b>.',{lv:2}),
 gapw('Schreibe das Familienwort mit mon, ma oder mes.','Le père et la mère de ma mère, ce sont {0}.',[['mes grands-parents']],'= meine Großeltern → <b>mes grands-parents</b>.',{lv:3}),
 gapw('Schreibe das Familienwort mit mon, ma oder mes.','Le mari (= der Ehemann) de ma tante, c’est {0}.',[['mon oncle']],'le mari = der Ehemann → <b>mon oncle</b>.',{lv:3}),
]},
/* 4 */
{id:'buchstaben',kind:'Training',icon:'🔤',title:'Buchstabensalat – wie im Buch',sub:'Bringe die Buchstaben in die richtige Reihenfolge und schreibe le, la oder l’ dazu',lv:2,keepOrder:true,
html:tip('Wie im Buch (Unité 3, Volet 1, Aufgabe 1): Ordne die Buchstaben und schreibe das Wort <b>mit</b> bestimmtem Artikel. Akzente kosten hier keine Punkte.','🔤'),
ex:[
 ...[['èrme','la mère'],['rèep','le père'],['osinuc','le cousin'],['drang-erèp','le grand-père'],['lifle','la fille'],['sifl','le fils'],['rusœ','la sœur'],['conle','l’oncle'],['grnad-emrè','la grand-mère'],['netat','la tante'],['isonuce','la cousine'],['rèref','le frère']].map(([s,a],i)=>
   wr(`Buchstabensalat ${i+1}: <b class="fr">${s}</b>`,[a],`${s} → <b>${a}</b>.`,{lv:2,ph:'mit le, la oder l’ …',strict:true})),
 ...[['la classe',3],['l’école',5],['la cour',11],['l’élève',4],['la récré',2],['le collège',9],['la rentrée',6],['les parents',8]].map(([a,seed],i)=>
   wr(`Neuer Buchstabensalat ${i+1}: <b class="fr">${scr(a,seed)}</b> (Schule & Familie)`,[a],`→ <b>${a}</b>.`,{lv:3,ph:'mit Artikel …',strict:true})),
]},
/* 5 */
{id:'memory',kind:'Spiel',icon:'🃏',title:'Spiel: Memory',sub:'Finde die Paare Französisch ↔ Deutsch',lv:1,openHtml:true,
html:'<div class="wg" data-wg="mem-fam" style="--c:#16a34a"></div><div class="wg" data-wg="mem-eco" style="--c:#16a34a"></div>',
ex:[
 mt('Nach dem Memory: Was gehört zusammen?',[['le grand-père','der Opa'],['la grand-mère','die Oma'],['la récré','die Pause'],['la cour','der Schulhof']],'le grand-père · la grand-mère · la récré · la cour.'),
]},
/* 6 */
{id:'stammbaum',kind:'Spiel',icon:'🌳',title:'Spiel: Mein Stammbaum',sub:'Beschrifte den Stammbaum mit mon, ma – aus Arjens Sicht',lv:2,openHtml:true,
html:'<div class="wg" data-wg="tree-arjen" style="--c:#16a34a"></div><div class="wg" data-wg="tree-lea" style="--c:#16a34a"></div>',
ex:[
 gapw('Arjen erzählt. Ergänze mon, ma oder mes.','Voilà {0} famille. {1} père s’appelle Thomas et {2} mère s’appelle Anna. {3} grands-parents sont de Kaiserslautern. Et voilà {4} arrière-grand-mère!',[['ma'],['Mon'],['ma'],['Mes'],['mon']],'la famille → ma · le père → mon · la mère → ma · les grands-parents → mes · Vokal → mon.',{lv:2}),
 gapw('Léa erzählt von Arjen. Ergänze son, sa oder ses.','Voilà Arjen et {0} famille. {1} père s’appelle Thomas. Et voilà {2} sœur Mia et {3} cousins.',[['sa'],['Son'],['sa'],['ses']],'la famille → sa · le père → son · la sœur → sa · les cousins → ses.',{lv:2}),
]},
/* 7 */
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv: Wörter verwechselt',sub:'sœur ≠ fille · cour ≠ récré · fils ≠ fille',lv:2,
html:attn(`<ul><li>${F('la sœur')} = Schwester · ${F('la fille')} = Tochter / Mädchen</li><li>${F('le fils')} = Sohn · ${F('la fille')} = Tochter</li><li>${F('la cour')} = Schulhof · ${F('la récré')} = Pause</li><li>${F('le cousin')} = Cousin · ${F('la cousine')} = Cousine</li></ul>`,'Nicht verwechseln!'),
ex:[
 det('Finde die Fehler. (Arjen zeigt Fotos.)','Voilà ma [fille|sœur] Mia. Et voilà mon [cousine|cousin] Tim.','Schwester = la sœur · Tim (Junge) = le cousin.'),
 det('Finde die Fehler.','Oh, c’est la [cour|récré]! Les élèves sont dans la [récré|cour].','Pause = la récré · im Hof = dans la cour.'),
 det('Finde die Fehler.','Le frère de ma mère, c’est mon [cousin|oncle]. Et la mère de mon père, c’est ma [tante|grand-mère].','Bruder der Mutter = Onkel · Mutter des Vaters = Oma.'),
 mc('„Meine Schwester heißt Mia.“',['Ma sœur s’appelle Mia.','Ma fille s’appelle Mia.','Mon sœur s’appelle Mia.','Ma sœur t’appelles Mia.'],'Schwester = <b>la sœur</b> → ma sœur · sie heißt = s’appelle.',{fr:true}),
 wr('Übersetze: „Das ist mein Onkel und das ist meine Tante.“',['C’est mon oncle et c’est ma tante.','Voilà mon oncle et voilà ma tante.','C’est mon oncle et ça, c’est ma tante.'],'mon oncle · ma tante.',{lv:3}),
]},
];
window.TEST_EX=[
 wr('Übersetze mit Artikel: „die Schwester“',['la sœur'],'la sœur'),
 wr('Übersetze mit Artikel: „der Schulhof“',['la cour'],'la cour'),
 wr('Übersetze mit Artikel: „die Urgroßmutter“',['l’arrière-grand-mère'],'l’arrière-grand-mère'),
 wr('Buchstabensalat: <b class="fr">isonuce</b>',['la cousine'],'la cousine',{strict:true}),
 wr('Buchstabensalat: <b class="fr">drang-erèp</b>',['le grand-père'],'le grand-père',{strict:true}),
 mc('La sœur de ma mère, c’est …',['ma tante','ma cousine','ma sœur','ma fille'],'ma tante',{fr:true}),
 mc('Le fils de mon oncle, c’est …',['mon cousin','mon frère','mon fils','mon oncle'],'mon cousin',{fr:true}),
 mt('Was gehört zusammen?',[['le fils','der Sohn'],['la fille','die Tochter'],['la récré','die Pause'],['l’élève','der Schüler']],'le fils · la fille · la récré · l’élève'),
];
H.setRun({familie:6,schule:5,beziehungen:5,buchstaben:6,memory:1,stammbaum:1,fehler:3},{familie:[6],test:[0,2]});
window.WGAMES=Object.assign(window.WGAMES||{},{
'mem-fam':{type:'memory',ic:'🃏',t:'Memory: la famille',n:6,sub:'Finde die Paare: Familienwort ↔ Deutsch. Jede Runde andere Wörter!',pairs:FAM.map(r=>[r[0],r[1].split(' / ')[0]])},
'mem-eco':{type:'memory',ic:'🏫',t:'Memory: l’école',n:6,sub:'Schulwörter ↔ Deutsch.',pairs:ECO.filter(r=>!/sixième/.test(r[0])).map(r=>[r[0].split(' / ')[0],r[1].split(' / ')[0]])},
'tree-arjen':{type:'tree',ic:'🌳',t:'Mein Stammbaum (Arjen)',ratio:72,sub:'Das ist Arjens Familie. Arjen spricht: Lege die richtigen Wörter mit <b>mon / ma</b> an die Personen. Achtung, es gibt zwei Wörter zu viel!',
 nodes:[
  {id:'agm',x:50,y:7,av:'👵',name:'Hélène',ans:'mon arrière-grand-mère',de:'Uroma',why:'Vokal → mon'},
  {id:'gp',x:36,y:24,av:'👴',name:'Paul',ans:'mon grand-père',de:'Opa'},{id:'gm',x:64,y:24,av:'👵',name:'Marie',ans:'ma grand-mère',de:'Oma'},
  {id:'mere',x:10,y:42,av:'👩',name:'Anna',ans:'ma mère',de:'Mutter'},{id:'pere',x:32,y:42,av:'👨',name:'Thomas',ans:'mon père',de:'Vater'},
  {id:'oncle',x:68,y:42,av:'🧔',name:'Mario',ans:'mon oncle',de:'Onkel'},{id:'tante',x:90,y:42,av:'👩‍🦰',name:'Charlotte',ans:'ma tante',de:'Tante'},
  {id:'frere',x:9,y:62,av:'👦',name:'Lukas',ans:'mon frère',de:'Bruder'},{id:'moi',x:25,y:62,av:'🧒',name:'Arjen',me:true,lbl:'moi'},{id:'soeur',x:41,y:62,av:'👧',name:'Mia',ans:'ma sœur',de:'Schwester'},
  {id:'cousin',x:70,y:62,av:'👦',name:'Tim',ans:'mon cousin',de:'Cousin'},{id:'cousine',x:88,y:62,av:'👧',name:'Lorette',ans:'ma cousine',de:'Cousine'}],
 links:[['gp','gm','='],['agm','gp'],['gp','pere'],['gm','oncle'],['mere','pere','='],['oncle','tante','='],['pere','frere'],['pere','moi'],['pere','soeur'],['oncle','cousin'],['oncle','cousine']],
 extra:['ma arrière-grand-mère','ma fille'],after:'Merke: <b>mon</b> arrière-grand-mère (Vokal!) · <b>ma</b> sœur (nicht ma fille – das wäre deine Tochter).'},
'tree-lea':{type:'tree',ic:'🌳',t:'Léa erzählt: der Stammbaum von Arjen',ratio:56,sub:'Léa zeigt Arjens Familie. Sie sagt <b>son / sa / ses</b> (sein / seine). Lege die Wörter richtig an.',
 nodes:[
  {id:'gp',x:36,y:8,av:'👴',name:'Paul',ans:'son grand-père',de:'sein Opa'},{id:'gm',x:64,y:8,av:'👵',name:'Marie',ans:'sa grand-mère',de:'seine Oma'},
  {id:'mere',x:14,y:28,av:'👩',name:'Anna',ans:'sa mère',de:'seine Mutter'},{id:'pere',x:36,y:28,av:'👨',name:'Thomas',ans:'son père',de:'sein Vater'},{id:'oncle',x:72,y:28,av:'🧔',name:'Mario',ans:'son oncle',de:'sein Onkel'},
  {id:'moi',x:24,y:48,av:'🧒',name:'Arjen',me:true,lbl:'Arjen'},{id:'soeur',x:44,y:48,av:'👧',name:'Mia',ans:'sa sœur',de:'seine Schwester'},{id:'cousine',x:76,y:48,av:'👧',name:'Lorette',ans:'sa cousine',de:'seine Cousine'}],
 links:[['gp','gm','='],['gp','pere'],['gm','oncle'],['mere','pere','='],['pere','moi'],['pere','soeur'],['oncle','cousine']],
 extra:['son mère','sa grand-père'],after:'Merke: Es zählt das Nomen: <b>son</b> père, <b>sa</b> mère – auch wenn Léa über einen Jungen spricht.'}});
H.setIntro({
_lesson:{t:'Wortschatz: Famille & École',
 was:'Die Wörter für <b>Familie</b> und <b>Schule</b> – immer mit Artikel.',
 warum:'Ohne Wörter keine Sätze! In der Arbeit wurden <i>sœur</i> und <i>fille</i> verwechselt – hier übst du die Wörter so, dass sie sitzen.',
 schritte:['Wörter mit Artikel lesen und anhören.','Memory spielen.','Stammbaum beschriften.','Buchstabensalate lösen und Wörter schreiben.'],
 bsp:[['la sœur · le frère','die Schwester · der Bruder',''],['la fille · le fils','die Tochter · der Sohn',''],['la cour · la récré','der Schulhof · die Pause','']],
 merk:'la sœur = Schwester · la fille = Tochter/Mädchen · la cour = Hof · la récré = Pause',
 fallen:[['deine Schwester = ta fille','ta sœur','Schwester = la sœur.']]},
familie:{rule:'Familienwörter mit Artikel: la mère, le père, les parents, le frère, la sœur, le fils, la fille, l’oncle, la tante, le cousin, la cousine, le grand-père, la grand-mère, l’arrière-grand-mère',t:'Die Familie',was:'Alle Familienwörter.',schritte:['Anhören.','Mit Artikel lernen.','Schreiben.'],merk:'la sœur ≠ la fille'},
schule:{rule:'Schulwörter: l’école, la classe, la cour, la récré, le professeur, le surveillant, l’élève, l’ami(e), la rentrée',t:'Die Schule',was:'Die Wörter aus Unité 1.',schritte:['Anhören.','Mit Artikel lernen.'],merk:'la cour = Hof · la récré = Pause'},
beziehungen:{rule:'X de mon/ma … = … : Le père de mon père, c’est mon grand-père.',t:'Familienrätsel',was:'Wer ist wer in der Familie?',schritte:['Rätsel lesen.','Im Kopf den Stammbaum malen.','Antwort mit mon/ma/mes.'],merk:'de = von'},
buchstaben:{rule:'Buchstaben ordnen + Artikel: èrme → la mère',t:'Buchstabensalat',was:'Wie im Buch.',schritte:['Buchstaben ordnen.','Artikel dazu.','Akzente prüfen.'],merk:'Denk an den Artikel.'},
memory:{rule:'Paare finden: Französisch ↔ Deutsch',t:'Memory',was:'Memory mit Familien- und Schulwörtern.',schritte:['Karten aufdecken.','Paare finden.'],merk:'Wenige Züge = viele Punkte.'},
stammbaum:{rule:'Stammbaum: mon/ma (Arjen spricht) · son/sa (Léa spricht über Arjen)',t:'Stammbaum',was:'Beschrifte die Stammbäume.',schritte:['Wort antippen.','Person antippen.','Prüfen.'],merk:'mon arrière-grand-mère'},
fehler:{rule:'Nicht verwechseln: sœur/fille · fils/fille · cour/récré · cousin/cousine',t:'Fehlerdetektiv',was:'Verwechselte Wörter finden.',schritte:['Lesen.','Fehler antippen.'],merk:'Schwester = la sœur'}
});
(function(){const V=window.V;
window.HERO=window.HERO||{};window.HERO.famille='<div style="font-size:2.4rem;text-align:center">👵👴 👨👩 🧒👧</div>';
})();
window.WO&&window.WO.fix();
