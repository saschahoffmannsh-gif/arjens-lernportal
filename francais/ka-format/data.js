/* Lektion: Wie in der Arbeit – gemischte Aufgaben im Klassenarbeits-Format (Wochenend-Training 28.11.2026) */
const {F,G,dlg,merk,attn,tip,hoer,card,reveal,grp,spk}=H;
const {mc,gap,gapw,ord,wr,mt,dl,mul,seg,det,zl}=X;
window.LESSON={slug:'ka-format',title:'Wie in der Arbeit',kicker:'Wochenend-Training 28.–29.11.',fr:'Ergänze das Gespräch · Écris le dialogue · Grammaire',icon:'📝',color:'#dc2626',testN:8,
 intro:'Hier kommen <b>alle Themen gemischt</b> – genau in den Aufgabenformen der Arbeit: das <b>Gespräch mit Kästchen</b> (1 Pronomen · 2 Artikel · 3 Info), der <b>Dialog Zeile für Zeile</b>, <b>Singular</b>, <b>être</b>, <b>mon/ma/mes</b> und <b>Buchstabensalat</b>. Mach diese Lektion zum Schluss – sie zeigt dir, ob alles sitzt.'};
const LS=window.LS,LC=LS.C,LE=LS.E;
function scr(w,seed){const base=w.replace(/^(le |la |l’|les )/,'');let s=seed||7;
 const mix=p=>{const a=[...p];for(let i=a.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a.join('');};
 let r=base.split('-').map(mix).join('-');if(r===base)r=base.split('-').map(p=>[...p].reverse().join('')).join('-');return r;}
window.CHAPTERS=[
/* 1 */
{id:'gespraech',kind:'Arbeit · Aufgabe 1',icon:'🧩',title:'Ergänze das Gespräch (Kästchen 1 · 2 · 3)',sub:'Pronomen · bestimmter Artikel · Information',lv:3,keepOrder:true,
html:tip(`Genau wie in der Arbeit:<br><span class="kb kb1">1</span> Personalpronomen (je, tu, il / elle, nous, vous, ils / elles)<br><span class="kb kb2">2</span> bestimmter Artikel (le, la, l’, les)<br><span class="kb kb3">3</span> passende Information (Name, Wohnort, nouveau / nouvelle …)<br><b>Achtung:</b> zum Lehrer → <b>vous</b> · zwei Frauen → <b>elles</b> · du bist ein Junge → <b>nouveau</b> · Wohnort → dein Ort, nicht „à la maison“!`,'🧩'),
ex:[
 gapw('Du bist Austauschschüler an der Schule „Victor Hugo“ in Paris und lernst die Klassenlehrerin der sixième C, madame Dumas, kennen.',
  'Toi: Bonjour, Madame, {0} m’appelle {1} (dein Vorname). Et vous, {2} êtes le professeur de français de {3} sixième C?<br>Mme Dumas: Oui, {4} suis le professeur de {5} sixième C. {6} es {7} (nouveau – passende Form) dans {8} classe?<br>Toi: Oui, {9} suis de {10} (dein Wohnort).',
  [['je'],['Arjen'],['vous'],['la'],['je'],['la'],['Tu'],['nouveau'],['la'],['je'],['Kaiserslautern']],
  'je m’appelle · vous êtes (höflich!) · la sixième · Tu es nouveau (du bist ein Junge) · la classe · je suis de Kaiserslautern.',{box:[1,3,1,2,1,2,1,3,2,1,3],lv:3,must:true}),
 gapw('Madame Dumas stellt dir die Klasse vor. Ergänze.',
  'Mme Dumas: Voilà {0} filles et {1} garçons de {2} sixième C. Là, c’est Inès. {3} est aussi nouvelle à {4} école. Et voilà Hugo. {5} est en sixième A.<br>Toi: Ah, bonjour Hugo! {6} es en sixième A, et moi, {7} suis en sixième C. {8} sommes ensemble à {9} récréation.',
  [['les'],['les'],['la'],['Elle'],['l’'],['Il'],['Tu'],['je'],['Nous'],['la']],
  'les filles · les garçons · la sixième · Inès → Elle · l’école · Hugo → Il · tu es · je suis · nous sommes · la récréation.',{box:[2,2,2,1,2,1,1,1,1,2],lv:3}),
 gapw('Zum Schluss zeigt Madame Dumas auf den Hof. Ergänze.',
  'Mme Dumas: Et voilà {0} professeurs. C’est madame Blanc avec madame Roux. {1} sont dans {2} cour avec {3} surveillantes.<br>Toi: Et {4} garçon avec Hugo, c’est qui?<br>Mme Dumas: C’est Malik. C’est {5} ami de Hugo.',
  [['les'],['Elles'],['la'],['les'],['le'],['l’']],
  'les professeurs · zwei Frauen → Elles · la cour · les surveillantes · le garçon · l’ami (Malik ist ein Junge).',{box:[2,1,2,2,2,2],lv:3,must:true}),
 gapw('Neue Szene: Du stellst Nora deinem Lehrer vor. Ergänze.',
  'Toi: Bonjour, monsieur Lepage! Voilà Nora. {0} est {1} (nouveau – passende Form) dans {2} classe.<br>M. Lepage: Bonjour, Nora! {3} es de Strasbourg?<br>Nora: Non, {4} suis de Berlin. Et voilà Flore, {5} amie de Francine. {6} sommes en sixième D.',
  [['Elle'],['nouvelle'],['la'],['Tu'],['je'],['l’'],['Nous']],
  'Nora → Elle est nouvelle · la classe · tu es · je suis · l’amie (Flore!) · nous sommes.',{box:[1,3,2,1,1,2,1],lv:3}),
]},
/* 2 */
{id:'dialog',kind:'Arbeit · Aufgabe 2',icon:'💬',title:'Écris le dialogue – Zeile für Zeile',sub:'Nach deutschen Vorgaben, 2 Punkte pro Zeile',lv:3,keepOrder:true,
html:tip('Lass <b>keine Zeile leer</b> – auch ein halber Satz bringt einen Punkt. Lies die Vorgabe genau: <b>Wer</b> spricht? <b>Was</b> soll gesagt werden (begrüßen, fragen, verneinen, verabschieden …)?','💬'),
ex:[
 zl('Deine französische Austauschpartnerin Léa besucht deine Klasse. Écris le dialogue.',[
  {de:'1. Du begrüßt Léa, stellst dich vor und fragst nach ihrem Namen.',voice:'Arjen',sol:['Salut! Je m’appelle Arjen. Comment tu t’appelles?','Bonjour! Je m’appelle Arjen. Et toi, tu t’appelles comment?'],core:[LC.GREET,LC.NAME,LC.ASK]},
  {de:'2. Sie stellt sich vor und sagt, dass sie aus Lyon kommt.',who:'Léa',voice:'Léa',sol:['Je m’appelle Léa. Je suis de Lyon.','Moi, c’est Léa. Je suis de Lyon.'],core:[['Je m’appelle Léa',/je m'?\s?appelle lea|moi c'?\s?est lea/],['Je suis de Lyon',/je suis de lyon/]],errs:[LE.DEMAISON]},
  {de:'3. Du fragst, ob sie neu in der Klasse ist.',voice:'Arjen',sol:['Tu es nouvelle dans la classe?','Est-ce que tu es nouvelle dans la classe?'],core:[['Tu es …?',/\btu es\b/],['nouvelle',/\bnouvelle\b/]],errs:[[/\bnouveau\b/,'👧 Léa ist ein Mädchen → <b>nouvelle</b>.']]},
  {de:'4. Sie bejaht und fragt, ob du in der Klasse von Frau Martin bist.',who:'Léa',voice:'Léa',sol:['Oui. Tu es dans la classe de madame Martin?'],core:[LC.OUI,['dans la classe de madame Martin',/dans la classe de (madame|mme) martin/]]},
  {de:'5. Du verneinst und sagst, dass du in der 6D bist, der Klasse von Herrn Lepage.',voice:'Arjen',sol:['Non. Je suis en sixième D, la classe de monsieur Lepage.'],core:[LC.NON,LC.EN6D,['la classe de monsieur Lepage',/classe de (monsieur|m) lepage/]],errs:[LE.DANSCLASSE]},
  {de:'6. Du zeigst auf zwei Mädchen und sagst: Das sind Nora und Flore. Sie sind Freundinnen.',voice:'Arjen',sol:['Ce sont Nora et Flore. Elles sont amies.','Voilà Nora et Flore. Elles sont amies.'],core:[['Ce sont / Voilà Nora et Flore',/(ce sont|voila) nora et flore/],['Elles sont amies',/\belles sont (des )?amies\b/]],errs:[LE.ILS_F,[/\bamis\b/,'👧👧 Zwei Mädchen → ami<b>es</b>.']]},
  {de:'7. Léa sagt, dass Pause ist, und verabschiedet sich bis später.',who:'Léa',voice:'Léa',sol:['C’est la récré! À plus!'],core:[LC.RECRE,['À plus',/\ba plus\b/]],errs:[LE.COUR]}],'Musterdialog: siehe Lösung.',{must:true}),
 zl('Am ersten Schultag in Straßburg triffst du Valentine. Écris le dialogue.',[
  {de:'1. Valentine begrüßt dich und fragt, wie du heißt.',who:'Valentine',voice:'Valentine',sol:['Salut! Comment tu t’appelles?','Bonjour! Tu t’appelles comment?'],core:[LC.GREET,LC.ASK]},
  {de:'2. Du stellst dich vor und sagst, dass du neu bist.',voice:'Arjen',sol:['Je m’appelle Arjen. Je suis nouveau.'],core:[LC.NAME,['Je suis nouveau',/je suis nouveau\b/]],errs:[LE.NOUVELLE_M]},
  {de:'3. Sie fragt, ob du aus Paris kommst.',who:'Valentine',voice:'Valentine',sol:['Tu es de Paris?'],core:[['Tu es de Paris?',/tu es de paris/]]},
  {de:'4. Du verneinst und sagst, woher du kommst.',voice:'Arjen',sol:['Non, je suis de Kaiserslautern.'],core:[LC.NON,['Je suis de + Ort',/je suis de (?!a\b|la\b|le\b|l')[a-z]+/]],errs:[LE.DEMAISON]},
  {de:'5. Sie zeigt auf zwei Erwachsene und sagt: Das sind die Lehrer. Sie sind auf dem Hof.',who:'Valentine',voice:'Valentine',sol:['Ce sont les professeurs. Ils sont dans la cour.'],core:[['Ce sont les professeurs',/ce sont les (professeurs|profs)\b/],['Ils sont dans la cour',/\b(ils|elles) sont dans la cour\b/]],errs:[LE.ILSSONTLE]},
  {de:'6. Du verabschiedest dich bis morgen.',voice:'Arjen',sol:['À demain, Valentine!','Au revoir, Valentine! À demain!'],core:[['À demain',/\ba demain\b/]]}],'Musterdialog: siehe Lösung.'),
]},
/* 3 */
{id:'grammatik',kind:'Arbeit · Grammaire',icon:'🧠',title:'Grammaire: Singular, être, mon/ma/mes',sub:'Die Grammatik-Aufgaben aus der Arbeit – neu gemischt',lv:3,keepOrder:true,
ex:[
 gapw('Wie lautet der Singular?','– Voilà les surveillantes.<br>– Oui, voilà madame Leroc, {0} de l’école.<br>– Voilà les amies de Nora.<br>– Et voilà Flore. C’est {1} de Nora.<br>– Voilà les garçons de la sixième D.<br>– Et là, c’est Clément, {2} avec Arjen.',[['la surveillante'],['l’amie'],['le garçon']],'la surveillante · l’amie (Flore!) · le garçon.',{lv:3,must:true}),
 gapw('Ergänze die Formen von être.','– Toi, tu {0} Hugo?<br>– Non! Moi, je {1} Malik. Hugo {2} là, avec Inès.<br>– Inès et Hugo {3} en sixième A?<br>– Oui. Et vous, Arjen et Lukas, vous {4} de Kaiserslautern?<br>– Oui, nous {5} de Kaiserslautern.',[['es'],['suis'],['est'],['sont'],['êtes'],['sommes']],'tu es · je suis · il est · ils sont · vous êtes · nous sommes.',{lv:3,must:true}),
 gapw('Complète avec mon, ma ou mes.','Sur la photo, il y a {0} famille: {1} parents, {2} frère Lukas et {3} sœur Mia. Et voilà {4} oncle Mario avec {5} tante Charlotte. La dame, c’est {6} arrière-grand-mère.',[['ma'],['mes'],['mon'],['ma'],['mon'],['ma'],['mon']],'ma famille · mes parents · mon frère · ma sœur · mon oncle · ma tante · mon arrière-grand-mère (Vokal!).',{lv:3,must:true}),
 gapw('Übersetze mit dem richtigen Begleiter.','mein Cousin = {0} · deine Schwester = {1} · ihre Uroma = {2} · seine Oma = {3} · ihr Opa = {4} · ihre Mutter = {5}',[['mon cousin'],['ta sœur'],['son arrière-grand-mère'],['sa grand-mère'],['son grand-père'],['sa mère']],'mon cousin · ta sœur · son arrière-grand-mère · sa grand-mère · son grand-père · sa mère.',{lv:3}),
 det('Finde die 5 Fehler im Text.','Voilà Nora. [Il|Elle] est [nouveau|nouvelle] dans la classe. Nora et Flore, [ils|elles] sont en sixième B. [Ils sont le surveillant|Ce sont les surveillants]. Et voilà [ma|mon] arrière-grand-mère.','Elle · nouvelle · elles · Ce sont les surveillants · mon arrière-grand-mère.'),
]},
/* 4 */
{id:'vokabeln',kind:'Arbeit · Vocabulaire',icon:'🔤',title:'Vocabulaire: neue Buchstabensalate',sub:'Ordne die Buchstaben und schreibe le, la, l’ oder les dazu',lv:2,keepOrder:true,
ex:[...[['la grand-mère',4],['le cousin',13],['les parents',3],['la tante',8],['l’oncle',6],['le fils',2],['la cousine',10],['le frère',5],['l’arrière-grand-mère',12],['les grands-parents',9],['la surveillante',7],['le professeur',11]].map(([a,seed],i)=>
 wr(`Buchstabensalat ${i+1}: <b class="fr">${scr(a,seed)}</b>`,[a],`→ <b>${a}</b>.`,{lv:i<6?2:3,ph:'mit le, la, l’ oder les …',strict:true}))]},
];
window.TEST_EX=[
 gapw('Ergänze das Gespräch.','Toi: Bonjour, Madame! {0} êtes le professeur de {1} sixième C?<br>Mme Dumas: Oui. Et toi, {2} es {3} (nouveau – passende Form)?',[['Vous'],['la'],['tu'],['nouveau']],'Vous (höflich) · la sixième · tu es nouveau.',{box:[1,2,1,3]}),
 gapw('Ergänze.','Voilà madame Blanc et madame Roux. {0} sont dans {1} cour avec {2} élèves.',[['Elles'],['la'],['les']],'Elles · la cour · les élèves.',{box:[1,2,2]}),
 gapw('Wie lautet der Singular?','– Voilà les amies de Nora.<br>– Et voilà Flore. C’est {0} de Nora.',[['l’amie']],'l’amie'),
 gapw('Complète avec mon, ma ou mes.','Voilà {0} parents, {1} sœur et {2} arrière-grand-mère.',[['mes'],['ma'],['mon']],'mes · ma · mon (Vokal)'),
 wr('Übersetze: „Ich bin neu. Ich komme aus Kaiserslautern.“ (Arjen)',['Je suis nouveau. Je suis de Kaiserslautern.'],'Je suis nouveau. Je suis de Kaiserslautern.'),
 wr('Übersetze: „Das sind die Aufsichtspersonen.“',['Ce sont les surveillants.','Ce sont les surveillantes.'],'Ce sont les surveillants.'),
 wr('Übersetze: „Bist du neu, Léa?“',['Tu es nouvelle, Léa?','Léa, tu es nouvelle?','Est-ce que tu es nouvelle, Léa?'],'Léa → nouvelle.'),
 wr('Übersetze: „ihr Opa“',['son grand-père'],'son grand-père'),
];
H.setRun({gespraech:2,dialog:1,grammatik:3,vokabeln:5},{gespraech:[0],dialog:[0],grammatik:[0,1,2],test:[0,4]});
H.setIntro({
_lesson:{t:'Wie in der Arbeit',
 was:'Alle Themen gemischt in den Aufgabenformen der Arbeit.',
 warum:'So merkst du, ob du alles kannst – und du kennst die Aufgaben schon, wenn die nächste Arbeit kommt.',
 schritte:['Aufgabe genau lesen (Kästchen 1 / 2 / 3).','Junge oder Mädchen? Einer oder mehrere? Höflich?','Akzente und Apostroph kontrollieren.','Nie etwas leer lassen.'],
 bsp:[['Vous êtes le professeur de français?','Sind Sie der Französischlehrer?','Arjen'],['Tu es nouvelle, Léa?','Bist du neu, Léa?','Arjen'],['Ce sont les surveillants.','Das sind die Aufsichtspersonen.','Yann']],
 merk:'vous (höflich) · elles (nur Frauen) · nouveau/nouvelle · je suis de … · ce sont les … · mon + Vokal',
 fallen:[['Je suis à la maison.','Je suis de Kaiserslautern.','Wohnort!'],['Ils sont le surveillant.','Ce sont les surveillants.','Plural!'],['ma arrière-grand-mère','mon arrière-grand-mère','Vokal!']]},
gespraech:{rule:'Kästchen 1 = Pronomen · 2 = Artikel · 3 = Information',t:'Ergänze das Gespräch',was:'Das Gespräch mit Kästchen – wie Aufgabe 1 der Arbeit.',warum:'Hier gab es 12 Punkte.',
 schritte:['Kästchen-Nummer ansehen.','1: Wer? → Pronomen · 2: Nomen → Artikel · 3: Info (Name, Ort, nouveau …)','Lehrer → vous · zwei Frauen → elles.'],merk:'Wohnort = dein Ort (Kaiserslautern)',fallen:[['à la maison (Wohnort)','Kaiserslautern','Ort einsetzen.']]},
dialog:{rule:'Zeile für Zeile: Kernteile richtig = 2 Punkte · nie leer lassen',t:'Écris le dialogue',was:'Zwei neue Dialoge.',schritte:['Vorgabe lesen.','Feste Sätze nutzen.','Prüfen: nouveau/nouvelle, il/elle.'],merk:'Léa (Mädchen) → nouvelle'},
grammatik:{rule:'Singular · être · mon/ma/mes · son/sa/ses',t:'Grammaire',was:'Die Grammatik-Aufgaben neu gemischt.',schritte:['Regel erinnern.','Einsetzen.','Kontrollieren.'],merk:'Nur das Nomen zählt bei son/sa/ses.'},
vokabeln:{rule:'Buchstaben ordnen + Artikel (le, la, l’, les)',t:'Vocabulaire',was:'Neue Buchstabensalate.',schritte:['Ordnen.','Artikel dazu.','Akzente!'],merk:'l’ vor Vokal'}
});
(function(){const V=window.V;window.HERO=window.HERO||{};window.HERO['ka-format']='<div class="aset" style="justify-content:center">'+V.who(['Arjen','Lepage','Nora'])+'</div>';})();
window.WO&&window.WO.fix();
