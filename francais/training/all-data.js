/* automatisch erzeugt (build.js) – alle Lektionsdaten für die Trainings-Seite */
window.HUB_MODE=true;window.HUBL={};window.HUB_ORDER=[];
window.HUBCAP=function(slug){var W=window;W.HUBL[slug]={L:W.LESSON,C:W.CHAPTERS,T:W.TEST_EX||[],TR:W.TRACKS||{},WR:W.WRITERS||{}};W.HUB_ORDER.push(slug);W.TRACKS=undefined;W.WRITERS=undefined;W.TEST_EX=undefined;W.CHAPTERS=undefined;W.INTRO=undefined;};
(function(){
/* Lektion: Das Verb être */
const {F,G,conj,dlg,merk,attn,tip,hoer,card,reveal,tabs,track,steps,grp,ob,spk,spkLines}=H;
const {mc,pick,gap,gapw,ord,wr,mt,dl,clk,mark,mul,seg,tf,det}=X;
/* ---------- Fehler-Erkenner für die Extra-Übung „Nachholbedarf 1“ (Arjens typische Fehler) ---------- */
const NH=(()=>{
 const N=s=>window.DN(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/^m /,'monsieur ').trim();
 const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const BE=/^(est|sont|suis|es|sommes|etes)$/;const PR=['il','elle','ils','elles'];const PV={il:'est',elle:'est',ils:'sont',elles:'sont'};
 const M_ORD='Wer → Verb → Rest. Nie ans Ende.';
 const M_ERS='Person raus, Pronomen rein – der Rest bleibt.';
 const M_PR='👦 il · 👧 elle · 👧👧 elles · 👦👦 / 👧👦 ils';
 return function(raw,r,e){const out=[];const add=(t,m)=>out.push({t,m});
  const sol=window.strip(String(r.sol||'')).trim();const g=N(raw),s=N(sol);if(!g||g===s)return out;
  const gw=g.split(' '),sw=s.split(' '),sol_w=sol.split(/\s+/);
  if(/(^| )(mr|mrs|mister|miss|ms)( |$)/.test(g))add('«Mr» ist <b>Englisch</b>. Herr = <b>Monsieur</b>, Frau = <b>Madame</b>.','Herr = Monsieur · Frau = Madame');
  if(/(^| )la professeur/.test(g)&&/(^| )le professeur/.test(s))add('👨 Ein <b>Mann</b> → <b>le</b> professeur. <i>la</i> nur bei Madame.','Monsieur … → le professeur · Madame … → la professeur');
  else if(/(^| )(les|l') professeur/.test(g)&&/(^| )le professeur/.test(s))add('👨 Ein Mann → <b>le</b> professeur.','Monsieur … → le professeur');
  if(/(^| )monsieur/.test(g)&&/(^| )madame/.test(s)||/(^| )madame/.test(g)&&/(^| )monsieur/.test(s))add('<b>Monsieur</b> = Herr (Mann) · <b>Madame</b> = Frau.','Herr = Monsieur · Frau = Madame');
  const lastG=gw[gw.length-1],lastS=sw[sw.length-1];
  if(gw.length>2&&BE.test(lastG)&&!BE.test(lastS))add(`Dein Verb <b>${lastG}</b> steht am <b>Ende</b>. Es gehört direkt hinter das Wer.`,M_ORD);
  else if(gw.length>2&&BE.test(gw[0])&&!BE.test(sw[0]))add(`Dein Verb <b>${gw[0]}</b> steht am <b>Anfang</b>. Erst Wer, dann Verb.`,M_ORD);
  else if(gw.length>2&&gw.slice().sort().join(' ')===sw.slice().sort().join(' '))add('Wörter richtig, <b>Reihenfolge</b> falsch: Wer → Verb → Rest.',M_ORD);
  if(e.noun){const nn=N(e.noun),core=nn.replace(/^(les|le|la|l') /,'').replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
   if(new RegExp('(^| )'+core+'( |$)').test(g)||(!PR.includes(gw[0])&&PR.includes(sw[0])&&gw[0]===nn.split(' ')[0]))add(`Du hast <b>«${e.noun}»</b> stehen lassen. Ersetzen = raus damit, <b>${sol_w[0]}</b> rein.`,M_ERS);
   else if(PR.includes(gw[0])&&PR.includes(sw[0])&&gw[0]!==sw[0]){const t=sw[0],w=gw[0];let why;
    if(t==='elles')why=w==='ils'?`👧👧 «${e.noun}» = <b>nur Mädchen</b> → <b>elles</b>.`:`«${e.noun}» = <b>mehrere</b> → <b>elles</b>.`;
    else if(t==='ils')why=e.mixed?`👧👦 «${e.noun}» = <b>gemischte Gruppe</b> → <b>ils</b>.`:w==='elles'?`👦👦 «${e.noun}» = <b>Jungen</b> → <b>ils</b>.`:`«${e.noun}» = <b>mehrere</b> → <b>ils</b>.`;
    else if(t==='il')why=`👦 «${e.noun}» = <b>ein Junge / Mann</b> → <b>il</b>.`;
    else why=`👧 «${e.noun}» = <b>ein Mädchen / eine Frau</b> → <b>elle</b>.`;
    add(why,M_PR);}
   else if(gw.length===1&&sw.length===1&&!PR.includes(gw[0]))add(`Gesucht ist eins der Pronomen <b>il, elle, ils, elles</b>. Für «${e.noun}» passt <b>${sol_w[0]}</b>.`,M_PR);
   if(PR.includes(gw[0])&&BE.test(gw[1]||'')&&gw[1]!==PV[gw[0]])add(`Zu <b>${gw[0]}</b> gehört <b>${PV[gw[0]]}</b>.`,'il / elle → est · ils / elles → sont');
   const vi=a=>a.findIndex(x=>BE.test(x));const ig=vi(gw),is=vi(sw);
   if(ig>=0&&is>=0){const rg=gw.slice(ig+1).join(' '),rs=sw.slice(is+1).join(' ');
    if(rg!==rs){const ow=String(raw).trim().split(/\s+/).slice(ig+1);const orig=ow.join(' ').replace(/[.!?]+$/,'');const aw=ow.find(x=>/^(a|à)$/i.test(x));const right=sol_w.slice(is+1).join(' ').replace(/[.!?]+$/,'');
     if(/(^| )dans( |$)/.test(rs)&&!/(^| )dans( |$)/.test(rg)&&/(^| )a( |$)/.test(rg))add(`Du hast <b>dans</b> in «${E(aw||'a')}» geändert. 🔒 Der Rest bleibt gleich.`,'Nur die Person tauschen – der Rest bleibt.');
     else add(`🔒 Der Rest bleibt gleich: «${E(right)}».`,M_ERS);}}}
  return out;};})();
window.LESSON={slug:'etre',title:'Das Verb être',fr:'je suis, tu es, il est …',icon:'🙋',color:'#ea580c',testN:18,
 intro:'<b>être</b> heißt <b>sein</b> und ist das wichtigste Verb im Französischen. Es ist <b>unregelmäßig</b> – du musst die sechs Formen auswendig können. Hier lernst du sie mit Dialogen, Bildern und vielen Aufgaben (Hörübungen kommen am Ende im Teil „Hörverstehen“).'};
const D1=[
 ['Martel','Bonjour! Je suis Monsieur Martel. Je suis le professeur de français.','Guten Tag! Ich bin Herr Martel. Ich bin der Französischlehrer.'],
 ['Clara','Bonjour, Monsieur! Moi, je suis Clara. Et voilà Théo.','Guten Tag! Ich bin Clara. Und das ist Théo.'],
 ['Théo','Salut! Nous sommes en sixième A.','Hallo! Wir sind in der 6A.'],
 ['Martel','Ah, vous êtes la classe de sixième A! Très bien.','Ah, ihr seid die Klasse 6A! Sehr gut.'],
 ['Karim','Et moi, je suis Karim. Je suis nouveau. Je suis de Berlin.','Und ich bin Karim. Ich bin neu. Ich bin aus Berlin.'],
 ['Clara','Regarde, Théo! Jade et Yasmine sont là, dans la cour.','Schau mal, Théo! Jade und Yasmine sind da, auf dem Schulhof.'],
 ['Théo','Elles sont aussi en sixième A? Cool!','Sind sie auch in der 6A? Cool!']];
const D2=[
 ['Léo','Salut, Samira! Ça va?','Hallo, Samira! Wie geht’s?'],
 ['Samira','Ça va. Et toi?','Gut. Und dir?'],
 ['Léo','Ça va. Regarde! C’est qui?','Gut. Schau mal! Wer ist das?'],
 ['Samira','C’est Lucas. Il est en cinquième.','Das ist Lucas. Er ist in der 7. Klasse.'],
 ['Léo','Et la fille avec Lucas, c’est qui?','Und das Mädchen bei Lucas, wer ist das?'],
 ['Samira','C’est Yasmine. Elle est de Strasbourg.','Das ist Yasmine. Sie ist aus Straßburg.'],
 ['Léo','Lucas et Yasmine sont amis?','Sind Lucas und Yasmine Freunde?'],
 ['Samira','Oui, ils sont amis.','Ja, sie sind Freunde.']];
const D3=[
 ['Fournier','Bonjour! Vous êtes en sixième A?','Hallo! Seid ihr in der 6A?'],
 ['Noah','Oui, nous sommes en sixième A. Je suis Noah, et voilà Karim.','Ja, wir sind in der 6A. Ich bin Noah, und das ist Karim.'],
 ['Fournier','Moi, je suis Madame Fournier. Je suis la surveillante.','Ich bin Frau Fournier. Ich bin die Aufsicht.'],
 ['Karim','Pardon, Madame. Monsieur Martel est là?','Entschuldigung. Ist Herr Martel da?'],
 ['Fournier','Oui, il est dans la classe.','Ja, er ist in der Klasse.']];
const L2=l=>l.map(x=>[x[0],x[1]]);
const ETRE={v:'être',de:'sein – unregelmäßig!',irr:true,rows:[['je','','suis','ich bin'],['tu','','es','du bist'],['il / elle / on','','est','er / sie / man ist','il est, elle est, on est'],['nous','','sommes','wir sind'],['vous','','êtes','ihr seid / Sie sind'],['ils / elles','','sont','sie sind','ils sont, elles sont']]};
const pron=(p,g,de,ex)=>`<div class="objc ${g}"><b class="fr" style="font-size:22px">${p}</b><span>${de}</span>${ex||''}</div>`;
window.CHAPTERS=[
/* ---------------- 1 */
{id:'entdecken',kind:'Einstieg',icon:'🔎',title:'Entdecken: Bonjour, la 6e A!',sub:'Erster Schultag in Straßburg – finde die Formen von être',lv:1,
html:card('Lies mit','📖','<p>Erster Schultag am Collège in Straßburg. Monsieur Martel begrüßt die neue Klasse. Tippe auf 🔊 – oben spielst du den ganzen Dialog ab, neben jeder Sprechblase einen einzelnen Satz.</p>'+dlg('Premier jour au collège',D1,{bg:'cour'}))
 +reveal('🔍 Was fällt dir auf? Welche Wörter bedeuten „bin, bist, ist, sind, seid“?',`<p>Das sind alles Formen von <b>être</b> (sein):</p><p><span class="fr">je <span class="hl">suis</span></span> · <span class="fr">nous <span class="hl">sommes</span></span> · <span class="fr">vous <span class="hl">êtes</span></span> · <span class="fr">Jade et Yasmine <span class="hl">sont</span></span> · <span class="fr">elles <span class="hl">sont</span></span></p><p>Jede Person hat eine <b>eigene</b> Form, und sie sehen ganz verschieden aus. Darum heißt être <b>unregelmäßig</b>.</p>`)
 +tip('<b>Übrigens:</b> In <span class="fr">c’est</span> (das ist) steckt auch être: <span class="fr">ce + est = c’est</span>. Das kennst du schon aus <span class="fr">C’est moi.</span> und <span class="fr">C’est qui?</span>'),
ex:[
 mul('Welche Wörter aus dem Dialog sind Formen von <b>être</b>? Tippe alle an.',[['suis',1],['sommes',1],['êtes',1],['sont',1],['est',1],['voilà',0],['regarde',0],['nouveau',0]],'suis, es, est, sommes, êtes, sont sind die Formen von être. <i>voilà</i> (das ist / da ist), <i>regarde</i> (schau) und <i>nouveau</i> (neu) gehören nicht dazu.',{sub:'Mehrere sind richtig.'}),
 mc('Was bedeutet «Je suis de Berlin.»?',['Ich bin aus Berlin.','Ich wohne in Berlin.','Er ist aus Berlin.','Wir sind aus Berlin.'],'<i>je suis</i> = ich bin, <i>de</i> = aus. Karim sagt das, denn er ist neu und kommt aus Berlin.',{say:'Je suis de Berlin.'}),
 mc('Was bedeutet «Vous êtes la classe de sixième A.»?',['Ihr seid die Klasse 6A.','Wir sind die Klasse 6A.','Sie ist die Klasse 6A.','Du bist in der 6A.'],'<i>vous êtes</i> = ihr seid. Monsieur Martel spricht mit der ganzen Klasse.',{say:'Vous êtes la classe de sixième A.'}),
 mt('Was gehört zusammen?',[['je suis','ich bin'],['tu es','du bist'],['il est','er ist'],['nous sommes','wir sind']],'Lerne die Formen immer mit dem Pronomen zusammen: je suis, tu es, il est, nous sommes …'),
 mt('Und die anderen Formen:',[['vous êtes','ihr seid'],['elle est','sie ist'],['ils sont','sie sind (Jungen)'],['elles sont','sie sind (nur Mädchen)']],'vous êtes = ihr seid · elle est = sie ist · ils sont / elles sont = sie sind.'),
 mc('Monsieur Martel fragt: «Vous êtes la classe de sixième A?» Warum sagt er <b>vous</b>?',['Er spricht mit mehreren Kindern (ihr).','Er spricht mit einem Kind (du).','Er spricht über sich selbst.','Er spricht über Jade und Yasmine.'],'<i>vous</i> = ihr (mehrere Personen). Zu einem einzelnen Kind würde er <i>tu</i> sagen.'),
 mc('Was bedeutet «C’est moi.»?',['Ich bin’s. / Das bin ich.','Das ist meins.','Wer ist das?','Ich heiße …'],'<i>C’est moi.</i> = Ich bin’s. In <i>c’est</i> steckt <i>est</i> von être.',{say:'C’est moi.'}),
]},
/* ---------------- 2 */
{id:'formen',kind:'Regel',icon:'📐',title:'Die Formen von être',sub:'je suis, tu es, il est, nous sommes, vous êtes, ils sont',lv:1,
html:card('So konjugierst du être','📋','<p>Tippe auf 🔊, um jede Form zu hören. Sprich laut nach!</p>'+conj(ETRE)
  +`<div class="tip"><span class="tip-ic">🎤</span><div><b>Der être-Rap</b> – sag ihn dreimal laut, immer schneller: ${F('je suis, tu es, il est – nous sommes, vous êtes, ils sont!')}</div></div>`)
 +merk('⭐ Merkkasten: être ist unregelmäßig','<ul><li>Jede Person hat ihre <b>eigene Form</b> – es gibt keinen Stamm und keine Endungen wie bei den Verben auf -er.</li><li><span class="fr">vous êtes</span> schreibt man mit <b>ê</b> (Accent circonflexe).</li><li><span class="fr">nous sommes</span>: zwei m und am Ende -es.</li><li><span class="fr">on est</span> = <span class="fr">nous sommes</span> (wir sind) – so spricht man im Alltag.</li></ul>')
 +hoer(`<ul><li>${F('tu es')} und ${F('il est')} klingen <b>gleich</b> [ɛ] – das <b>s</b> und das <b>t</b> am Ende spricht man nicht!</li><li>${F('vous‿êtes')}: Hier wird gebunden: [vuzɛt]. Das s klingt wie ein weiches <b>s</b> (wie in „Rose“).</li><li>${F('ils sont')} [ilsɔ̃] – mit scharfem s, das n hört man kaum (Nasal).</li></ul>`)
 +card('Wer ist wer? Die Personalpronomen','👥',`<div class="objrow">${pron('je','m','ich')}${pron('tu','m','du – zu einem Kind oder Freund')}${pron('il','m','er – auch für männliche Sachen',grp('m'))}${pron('elle','f','sie (eine) – auch für weibliche Sachen',grp('f'))}${pron('on','m','man / wir – Verb wie il: <b>on est</b>')}${pron('nous','m','wir')}${pron('vous','m','ihr – oder höflich: Sie')}${pron('ils','m','sie – Gruppe mit mind. einem Jungen',grp('mf'))}${pron('elles','f','sie – nur Mädchen',grp('ff'))}</div>`)
 +attn('<ul><li><b>tu es</b> – nicht „tu est“ (das t gehört zu il/elle/on)</li><li><b>vous êtes</b> – nicht „vous etes“ (Akzent!)</li><li><b>ils sont</b> – nicht „ils est“ (ils = mehrere → sont)</li></ul>'),
ex:[
 gap('Setze die richtige Form von être ein.','Je {0} Clara.',[['suis','es','est','sont']],'je → <b>suis</b>: Je suis Clara.'),
 gap('Setze die richtige Form von être ein.','Tu {0} en sixième?',[['es','est','suis','êtes']],'tu → <b>es</b> (ohne t!): Tu es en sixième?'),
 gap('Setze die richtige Form von être ein.','Théo {0} de Strasbourg.',[['est','es','sont','suis']],'Théo = il → <b>est</b>.'),
 gap('Setze die richtige Form von être ein.','Nous {0} dans la cour.',[['sommes','sont','êtes','est']],'nous → <b>sommes</b>.'),
 gap('Setze die richtige Form von être ein.','Vous {0} nouveaux?',[['êtes','etes','sommes','sont']],'vous → <b>êtes</b> – mit Accent circonflexe ê!'),
 gap('Setze die richtige Form von être ein.','Jade et Yasmine {0} en sixième A.',[['sont','est','sommes','êtes']],'Jade et Yasmine = elles → <b>sont</b>.'),
 seg('Welche Form von être passt zum Pronomen?',['suis','es','est','sommes','êtes','sont'],[['je …','suis'],['tu …','es'],['on …','est'],['vous …','êtes'],['elles …','sont']],'je suis · tu es · on est · vous êtes · elles sont.'),
 wr('Schreibe die Form: <b>nous</b> + être',['nous sommes','sommes'],'nous sommes – zwei m, Endung -es.',{ph:'nous …'}),
 wr('Schreibe die Form: <b>vous</b> + être',['vous êtes','êtes'],'vous êtes – mit ê.',{ph:'vous …'}),
 wr('Schreibe die Form: <b>ils</b> + être',['ils sont','sont'],'ils sont – mehrere Personen.',{ph:'ils …'}),
 ord('Bilde den Satz: „Ich bin der Französischlehrer.“',['Je','suis','le professeur','de français','.'],'Je suis le professeur de français. – So stellt sich Monsieur Martel vor.'),
 mc('Welche Form ist richtig geschrieben?',['vous êtes','vous etes','vous êtez','vous ête'],'Richtig: <b>vous êtes</b> – mit ê und mit -es am Ende.',{fr:true,lv:2}),
 mc('Welcher Satz ist richtig?',['On est ensemble.','On sommes ensemble.','On es ensemble.','On êtes ensemble.'],'<i>on</i> hat dieselbe Form wie il/elle: <b>on est</b>. Es bedeutet aber „wir“: On est ensemble = Nous sommes ensemble.',{fr:true,lv:2}),
]},
/* ---------------- 3 */
{id:'pronomen',kind:'Regel',icon:'👫',title:'il, elle, ils oder elles?',sub:'Personen und Sachen durch Pronomen ersetzen',lv:1,
html:card('Ein Junge reicht!','🧠',`<table class="t"><tr><th>Personen</th><th>Pronomen</th></tr>
 <tr><td>${grp('m')} Noah</td><td><span class="fr c-m">il</span> + est</td></tr>
 <tr><td>${grp('f')} Samira</td><td><span class="fr c-f">elle</span> + est</td></tr>
 <tr><td>${grp('ff')} Jade et Yasmine</td><td><span class="fr c-f">elles</span> + sont</td></tr>
 <tr><td>${grp('mf')} Théo et Clara</td><td><span class="fr c-m">ils</span> + sont</td></tr>
 <tr><td>${grp('fffm')} Clara, Jade, Samira et Léo</td><td><span class="fr c-m">ils</span> + sont</td></tr></table>
 <p><b>ils</b> nimmst du, sobald <b>mindestens ein Junge</b> (oder Mann) dabei ist. <b>elles</b> nur, wenn alle weiblich sind.</p>`)
 +card('Auch Sachen haben ein Pronomen','🛏️',`<p>Im Französischen ist jede Sache männlich oder weiblich. Darum ersetzt du auch Sachen durch <b>il / elle / ils / elles</b>:</p>
 <div class="objrow"><div class="objc m">${ob('lit')}${G('le','lit','m')}<span>→ <b class="c-m">il</b> est là.</span></div><div class="objc f">${ob('chaise')}${G('la','chaise','f')}<span>→ <b class="c-f">elle</b> est là.</span></div>
 <div class="objc p">${ob('poster',3)}${G('les','posters','p')}<span>→ <b class="c-m">ils</b> sont là.</span></div><div class="objc p">${ob('photo',3)}${G('les','photos','p')}<span>→ <b class="c-f">elles</b> sont là.</span></div></div>`)
 +merk('⭐ Merkkasten: Wer bin ich – mit anderen zusammen?',`<ul><li>${F('Théo et moi, nous sommes en sixième.')} – ich + jemand = <b>nous</b></li><li>${F('Karim et toi, vous êtes de Berlin?')} – du + jemand = <b>vous</b></li></ul>`),
ex:[
 seg('Welches Pronomen passt zu den Personen?',['il','elle','ils','elles'],[[grp('m')+' Noah','il'],[grp('f')+' Samira','elle'],[grp('mf')+' Théo et Clara','ils'],[grp('ff')+' Jade et Yasmine','elles'],[grp('ffm')+' Clara, Jade et Karim','ils']],'Ein Junge in der Gruppe → <b>ils</b>. Nur Mädchen → <b>elles</b>.'),
 seg('Auch Sachen! Welches Pronomen passt?',['il','elle','ils','elles'],[[ob('lit')+' le lit','il'],[ob('chaise')+' la chaise','elle'],[ob('poster',3)+' les posters','ils'],[ob('photo',3)+' les photos','elles']],'le lit (m.) → il · la chaise (f.) → elle · les posters (m.) → ils · les photos (f.) → elles.'),
 gap('Ersetze den Namen.','Monsieur Martel est là? – Oui, {0} est dans la classe.',[['il','elle','ils','elles']],'Monsieur Martel = ein Mann → <b>il</b>.'),
 gap('Ersetze den Namen.','Madame Fournier est là? – Oui, {0} est dans la cour.',[['elle','il','elles','ils']],'Madame Fournier = eine Frau → <b>elle</b>.'),
 gap('Ersetze die Namen.','Lucas et Noah? {0} sont en cinquième.',[['Ils','Elles','Il','Nous']],'Zwei Jungen → <b>Ils</b>.'),
 gap('Ersetze die Namen.','Clara et Jade? {0} sont très cool.',[['Elles','Ils','Elle','Vous']],'Zwei Mädchen → <b>Elles</b>.'),
 gap('Welches Pronomen passt?','Théo et moi, {0} sommes ensemble.',[['nous','vous','ils','on']],'ich + Théo = wir → <b>nous</b> (passt zu sommes).'),
 gap('Welches Pronomen passt?','Karim et toi, {0} êtes en sixième B?',[['vous','nous','ils','tu']],'du + Karim = ihr → <b>vous</b> (passt zu êtes).'),
 mc('«Clara, Jade, Yasmine et Léo sont dans la cour.» – Welches Pronomen passt?',['ils','elles','il','nous'],'Léo ist ein Junge – ein Junge reicht für <b>ils</b>.',{lv:2}),
 mc('«La guitare est là.» – Ersetze <i>la guitare</i>.',['Elle est là.','Il est là.','Ils sont là.','Elles sont là.'],'<i>la guitare</i> ist weiblich → <b>elle</b>.',{fr:true,lv:2}),
 wr('Ersetze durch ein Pronomen und schreibe den ganzen Satz: «Le globe est dans la chambre.»',['Il est dans la chambre.'],'<i>le globe</i> ist männlich → <b>Il</b> est dans la chambre.',{lv:2}),
 wr('Ersetze durch ein Pronomen und schreibe den ganzen Satz: «Les filles sont dans la cour.»',['Elles sont dans la cour.'],'<i>les filles</i> = nur Mädchen → <b>Elles</b> sont dans la cour.',{lv:2}),
]},
/* ---------------- 4 */
{id:'szenen',kind:'Szenen',icon:'🎭',title:'Szenen: C’est qui?',sub:'être im Alltag – lesen, verstehen, mitreden',lv:2,
html:card('Auf dem Schulhof','💬','<p>Léo und Samira sehen zwei Kinder. Lies mit: Welche Formen von être findest du? (🔊 = Aussprache)</p>'+dlg('Dans la cour',D2,{bg:'cour'}))
 +merk('⭐ C’est … oder il / elle est …?',`<ul><li><b>Wer ist das?</b> → ${F('C’est Lucas.')} ${F('C’est Yasmine.')} (c’est + Name)</li><li><b>Mehr über die Person</b> → ${F('Il est en cinquième.')} ${F('Elle est de Strasbourg.')}</li></ul>`)
 +card('Im Klassenzimmer','🏫',dlg('En classe',D3,{bg:'classe'})),
ex:[
 dl('Ergänze den Dialog mit être.',[['Clara','Salut! Je {0} Clara. Et toi?'],['Karim','Moi, c’est Karim. Je {1} de Berlin.'],['Clara','Tu {2} nouveau?'],['Karim','Oui. Noah et moi, nous {3} en sixième B.']],[['suis','es','est'],['suis','es','sommes'],['es','est','êtes'],['sommes','sont','êtes']],'je suis · je suis · tu es · nous sommes.'),
 mc('Jemand fragt dich: «C’est qui?» und zeigt auf Clara. Was antwortest du?',['C’est Clara. Elle est en sixième A.','Il est Clara.','C’est Clara. Il est en sixième A.','Elle sont Clara.'],'Wer? → <b>C’est</b> Clara. Mehr über sie → <b>Elle est</b> en sixième A.',{fr:true}),
]},
/* ---------------- 5 */
{id:'leicht',kind:'Training ★',icon:'🌱',title:'Training: leicht',sub:'Formen sicher erkennen und einsetzen',lv:1,
html:merk('🔁 Kurz wiederholt',conj(ETRE)+'<p style="margin-top:10px">Tipp: Sag zuerst das Pronomen leise vor dich hin – dann fällt dir die Form ein.</p>','blue'),
ex:[
 gap('Setze ein.','Tu {0} l’ami de Théo?',[['es','est','êtes']],'tu → es.'),
 gap('Setze ein.','Elle {0} en cinquième.',[['est','es','sont']],'elle → est.'),
 gap('Setze ein.','On {0} ensemble!',[['est','sommes','sont']],'Nach <b>on</b> steht immer <b>est</b>. <i>on</i> bedeutet hier „wir“, wird aber wie il / elle behandelt: On est ensemble! = Nous sommes ensemble! (Wir sind zusammen!)'),
 gap('Setze ein.','Nous {0} à Strasbourg.',[['sommes','sont','êtes']],'nous → sommes.'),
 gap('Setze ein.','Ils {0} dans la classe.',[['sont','est','sommes']],'ils → sont.'),
 gap('Setze ein.','Je {0} élève.',[['suis','es','est']],'je → suis. (Je suis élève. = Ich bin Schüler.)'),
 seg('Welches Pronomen passt zur Form?',['je','tu','nous','vous','ils'],[['… sommes','nous'],['… êtes','vous'],['… suis','je'],['… sont','ils'],['… es','tu']],'nous sommes · vous êtes · je suis · ils sont · tu es.'),
 mt('Verbinde die Satzhälften.',[['Je','suis Noah.'],['Tu','es de Berlin?'],['Nous','sommes en sixième.'],['Elles','sont là.']],'Je suis · Tu es · Nous sommes · Elles sont.',{say:[['','Je suis Noah. Tu es de Berlin? Nous sommes en sixième. Elles sont là.']]}),
 mc('Welche Form passt? «Vous … de Strasbourg?»',['êtes','sommes','est','sont'],'vous → êtes.',{fr:true}),
 mc('Was heißt «Il est très cool.»?',['Er ist sehr cool.','Sie ist sehr cool.','Es ist total cool!','Wir sind sehr cool.'],'il = er, est = ist, très = sehr.',{say:'Il est très cool.'}),
]},
/* ---------------- 6 */
{id:'mittel',kind:'Training ★★',icon:'🌿',title:'Training: mittel',sub:'Formen selbst schreiben und Sätze bauen',lv:2,
html:tip('Hier schreibst du die Formen selbst. Achte auf die Akzente – die Knöpfe <b>é è ê</b> unter dem Eingabefeld helfen dir. Bei Namen überlegst du zuerst: Wer ist das? → <b>il, elle, ils</b> oder <b>elles</b>?','✍️'),
ex:[
 gapw('Schreibe die richtige Form von être.','Clara {0} de Berlin? – Non, elle {1} de Strasbourg.',[['est'],['est']],'Clara = elle → est (zweimal).'),
 gapw('Schreibe die richtige Form von être.','Karim et Noah {0} en sixième B.',[['sont']],'Karim et Noah = ils → sont.'),
 gapw('Schreibe die richtige Form von être.','Lucas et moi, nous {0} amis.',[['sommes']],'nous → sommes.'),
 gapw('Schreibe die richtige Form von être.','Jade, tu {0} là?',[['es']],'tu → es (ohne t).'),
 gapw('Schreibe die richtige Form von être.','Madame Fournier, vous {0} la surveillante?',[['êtes']],'vous → êtes (mit ê). Hier ist vous höflich: „Sie“.'),
 ord('Bilde den Satz.',['Les élèves','sont','dans','la cour','.'],'Les élèves sont dans la cour.'),
 ord('Bilde die Frage.',['Vous','êtes','en','sixième','?'],'Vous êtes en sixième? – Die Stimme geht am Ende nach oben.'),
 ord('Bilde den Satz.',['Monsieur Martel','est','le professeur','de français','.'],'Monsieur Martel est le professeur de français.'),
 mc('Théo und Clara sprechen über Lucas und Noah: «… sont en cinquième.»',['Ils','Elles','Nous','Vous'],'Lucas und Noah sind Jungen → Ils sont.',{fr:true}),
 wr('Übersetze: „Wir sind zusammen.“',['Nous sommes ensemble.','On est ensemble.'],'„Wir sind“ geht auf zwei Arten: <b>Nous sommes</b> ensemble. oder <b>On est</b> ensemble. Beides ist richtig! Achtung: Nach <i>on</i> immer <b>est</b>, nach <i>nous</i> immer <b>sommes</b>.'),
 wr('Übersetze: „Sie (Clara und Jade) sind in der Klasse.“',['Elles sont dans la classe.','Clara et Jade sont dans la classe.'],'Nur Mädchen → Elles sont dans la classe.'),
]},
/* ---------------- 7 */
{id:'schwer',kind:'Training ★★★',icon:'🌳',title:'Training: schwer',sub:'Übersetzen, umformen, ganze Texte – Klassenarbeitsniveau',lv:3,
html:tip('Jetzt wird’s knifflig – wie in der Klassenarbeit: Du übersetzt, setzt Sätze in den Plural und füllst einen ganzen Text aus. Denk an <b>Pronomen + passende Form</b> und an die <b>Akzente</b>.','🏋️'),
ex:[
 wr('Übersetze: „Ich bin aus Berlin.“',['Je suis de Berlin.'],'Je suis de Berlin. – de = aus.'),
 wr('Übersetze: „Bist du neu?“ (Du fragst einen Jungen.)',['Tu es nouveau?','Es-tu nouveau?'],'Tu es nouveau? – Frage mit Stimme nach oben.'),
 wr('Übersetze: „Ihr seid sehr cool!“',['Vous êtes très cool!'],'Vous êtes très cool! – très = sehr.'),
 wr('Setze in den Plural: «Il est dans la cour.»',['Ils sont dans la cour.'],'il est → ils sont.'),
 wr('Setze in den Plural: «Elle est de Strasbourg.»',['Elles sont de Strasbourg.'],'elle est → elles sont.'),
 wr('Ändere die Person: «Je suis en sixième.» → mit <b>nous</b>',['Nous sommes en sixième.'],'je suis → nous sommes.'),
 wr('Ändere die Person: «Vous êtes nouveaux?» → mit <b>tu</b> (ein Junge)',['Tu es nouveau?'],'vous êtes → tu es. Und nouveaux (Plural) → nouveau.'),
 gapw('Samira stellt sich vor. Schreibe die Formen von être.','Salut! Je {0} Samira. Je {1} de Strasbourg. Lucas et moi, nous {2} en sixième A. Monsieur Martel {3} le professeur de français. Il {4} très cool. Et toi, tu {5} en sixième?',[['suis'],['suis'],['sommes'],['est'],['est'],['es']],'suis · suis · sommes · est · est · es.'),
 mc('Welcher Satz ist richtig?',['Clara et Théo sont amis.','Clara et Théo est amis.','Clara et Théo sommes amis.','Clara et Théo êtes amis.'],'Clara et Théo = ils → sont.',{fr:true}),
 mt('Verbinde die Satzhälften.',[['Je','suis élève.'],['Tu','es nouveau?'],['Monsieur Martel','est là.'],['Nous','sommes à Strasbourg.'],['Vous','êtes de Berlin?'],['Clara et Jade','sont dans la cour.']],'Je suis · Tu es · Monsieur Martel est · Nous sommes · Vous êtes · Clara et Jade sont.'),
]},
/* ---------------- 8 */
{id:'fehler',kind:'Fehlerdetektiv',icon:'🕵️',title:'Fehlerdetektiv',sub:'Typische Fehler finden und verbessern',lv:2,
html:attn(`<table class="t"><tr><th>✗ falsch</th><th>✓ richtig</th><th>Warum?</th></tr>
 <tr><td><s>je es</s></td><td>${F('je suis')}</td><td>zu je gehört suis</td></tr>
 <tr><td><s>tu est</s></td><td>${F('tu es')}</td><td>das t gibt es nur bei il / elle / on</td></tr>
 <tr><td><s>ils est</s></td><td>${F('ils sont')}</td><td>mehrere Personen → sont</td></tr>
 <tr><td><s>nous somme</s></td><td>${F('nous sommes')}</td><td>Endung -es nicht vergessen</td></tr>
 <tr><td><s>vous etes</s></td><td>${F('vous êtes')}</td><td>Akzent ê!</td></tr>
 <tr><td><s>on sommes</s></td><td>${F('on est')}</td><td>on hat die Form von il / elle</td></tr></table>`,'Attention! Diese Fehler passieren oft')
 +tip('<b>Detektiv-Trick:</b> Lies jeden Satz zweimal. Frag dich: <b>Wer?</b> (Pronomen oder Name) und dann: <b>Passt die Form von être dazu?</b>','🔍'),
ex:[
 det('Fehlerdetektiv: Finde die Fehler in Karims Text.','Salut! Je [es|suis] Karim. Je suis de Berlin. Théo et moi, nous [sont|sommes] en sixième A. Vous [etes|êtes] en sixième A aussi?','je suis · nous sommes · vous êtes (mit ê).'),
 det('Fehlerdetektiv: Finde die Fehler.','Clara [es|est] l’amie de Jade. Elles [est|sont] dans la cour. Et toi, tu [est|es] là?','Clara est · elles sont · tu es.'),
 det('Fehlerdetektiv: Finde die Fehler.','Monsieur Martel est le professeur de français. Il est très cool. Les élèves [est|sont] dans la classe. On [sommes|est] ensemble!','<b>les élèves</b> sind mehrere (= ils) → <b>sont</b>. Nach <b>on</b> steht immer <b>est</b> – auch wenn on „wir“ bedeutet.'),
 mc('Welcher Satz ist <b>falsch</b>?',['Ils est de Berlin.','Ils sont de Berlin.','Il est de Berlin.','Elle est de Berlin.'],'«Ils est» ist falsch: ils (mehrere) → <b>sont</b>.',{say:'Ils sont de Berlin.'}),
 wr('Verbessere den Satz: «Tu est en sixième?»',['Tu es en sixième?'],'tu → es (ohne t).'),
 wr('Verbessere den Satz: «Nous somme amis.»',['Nous sommes amis.'],'nous → sommes (mit -es).'),
 wr('Verbessere den Satz: «Vous etes nouveaux?»',['Vous êtes nouveaux?'],'vous → êtes mit Accent circonflexe.'),
 mc('Jemand schreibt: «Je es Clara.» Was ist der Fehler?',['Zu je gehört suis: Je suis Clara.','Es fehlt ein Akzent: Je ès Clara.','Es muss heißen: Je est Clara.','Da ist kein Fehler.'],'je → <b>suis</b>. «es» gehört zu tu.'),
]},
/* ---------------- 10 · Extra-Übung: Nachholbedarf 1 (Arjens Fehler aus dem Abschlusstest) */
{id:'nachholbedarf',kind:'Nachholbedarf',nh:true,icon:'🎯',title:'Nachholbedarf 1',sub:'Satzbau · „Ersetze durch ein Pronomen“ · le professeur / Monsieur',lv:1,extra:true,c:'#f97316',
plan:{A1:1,A2:2,A3:1,B1:2,B2:2,B3:2,C1:1,C2:1,C3:1},
html:attn(`<table class="t"><tr><th>✗ So war es im Test</th><th>✓ So ist es richtig</th><th>Warum?</th></tr>
 <tr><td><s>Monsieur Martel le professeur de français est.</s></td><td>${F('Monsieur Martel est le professeur de français.','Martel')}</td><td>Wer? → <b>Verb</b> → Rest. Das Verb steht direkt nach dem Subjekt, nie am Ende.</td></tr>
 <tr><td><s>les filles sont a la cour</s></td><td>${F('Elles sont dans la cour.')}</td><td><b>Ersetzen</b> = les filles raus, <b>elles</b> rein. Der Rest (<b>dans</b> la cour) bleibt gleich.</td></tr>
 <tr><td><s>Mr Martel est la professeur</s></td><td>${F('Monsieur Martel est le professeur.','Martel')}</td><td>Herr = <b>Monsieur</b> (Mr ist Englisch). Ein Mann → <b>le</b> professeur.</td></tr></table>`,'Deine 3 Stolpersteine aus dem Test')
 +tip('<b>So übst du:</b> Erst kommen ganz leichte Aufgaben (antippen, auswählen), dann Bausteine ordnen, zum Schluss schreibst du selbst. Nach jeder Aufgabe steht direkt, <b>warum</b> etwas richtig oder falsch ist.','🧡'),
ex:[
 /* A · Satzbau */
 mc('Welcher Satz ist richtig gebaut?',['Monsieur Martel est le professeur de français.','Monsieur Martel le professeur de français est.','Est Monsieur Martel le professeur de français.','Le professeur de français Monsieur Martel est.'],'Erst <b>wer</b> (Monsieur Martel), dann gleich das <b>Verb</b> (est), dann der Rest (le professeur de français).',{grp:'A1',lv:1,dx:NH,say:[['Martel','Monsieur Martel est le professeur de français.']]}),
 mc('Welcher Satz ist richtig gebaut?',['Clara est en sixième A.','Clara en sixième A est.','En sixième A Clara est.','Est Clara en sixième A.'],'<b>Clara</b> (wer?) → <b>est</b> (Verb) → <b>en sixième A</b> (Rest). Das Verb kommt direkt nach dem Subjekt.',{grp:'A1',lv:1,dx:NH,say:'Clara est en sixième A.'}),
 mc('Was steht im französischen Satz <b>direkt nach dem Subjekt</b> (wer?)?',['das Verb (z. B. est, sont)','der Rest des Satzes – das Verb kommt ans Ende','der Artikel le / la','ein Komma'],'Wer? → <b>Verb</b> → Rest. Das Verb ist der „Motor“ des Satzes und steht gleich hinter dem Subjekt – wie im deutschen Satz „Clara <b>ist</b> in der 6A“.',{grp:'A1',lv:1}),
 ord('Bring die Bausteine in die richtige Reihenfolge.',['Monsieur Martel','est','le professeur','de français.'],'Monsieur Martel (wer?) → <b>est</b> (Verb) → le professeur de français (Rest).',['M. Martel est le professeur de français.'],{grp:'A2',lv:2,must:true,dx:NH,say:[['Martel','Monsieur Martel est le professeur de français.']]}),
 ord('Bring die Bausteine in die richtige Reihenfolge.',['Jade et Yasmine','sont','dans la cour.'],'Jade et Yasmine (wer? – zwei Mädchen) → <b>sont</b> → dans la cour (wo?).',[],{grp:'A2',lv:2,dx:NH}),
 ord('Bring die Bausteine in die richtige Reihenfolge.',['Je','suis','de Berlin.'],'Je (wer?) → <b>suis</b> (Verb) → de Berlin (woher?).',[],{grp:'A2',lv:2,dx:NH}),
 ord('Bring die Bausteine in die richtige Reihenfolge.',['Madame Fournier','est','la surveillante.'],'Madame Fournier (wer?) → <b>est</b> (Verb) → la surveillante (was ist sie?).',[],{grp:'A2',lv:2,dx:NH,say:[['Fournier','Madame Fournier est la surveillante.']]}),
 wr('Bau einen richtigen Satz aus den Wörtern und schreibe ihn auf: <span class="fr">nouveau · Karim · est</span>',['Karim est nouveau.'],'Karim (wer?) → <b>est</b> (Verb) → nouveau (wie?). = Karim ist neu.',{grp:'A3',lv:3,dx:NH,ph:'Karim …'}),
 wr('Übersetze: „Herr Martel ist der Französischlehrer.“',['Monsieur Martel est le professeur de français.','M. Martel est le professeur de français.'],'Herr = <b>Monsieur</b>, dann direkt das Verb <b>est</b>, dann <b>le professeur de français</b> (ein Mann → le).',{grp:'A3',lv:3,must:true,dx:NH}),
 wr('Übersetze: „Clara ist in der 6A.“',['Clara est en sixième A.','Clara est en 6e A.','Clara est en sixième.'],'Clara → <b>est</b> → en sixième A. Das Verb kommt gleich nach dem Namen.',{grp:'A3',lv:3,dx:NH}),
 /* B · Ersetzen durch ein Pronomen */
 mc('«<u>Les filles</u> sont dans la cour.» – Welches Pronomen ersetzt <b>Les filles</b>?',['Elles','Ils','Elle','Il'],'Les filles = <b>mehrere Mädchen</b> → <b>elles</b>. Damit sagst du „sie“, ohne „die Mädchen“ zu wiederholen.',{grp:'B1',lv:1,dx:NH,noun:'Les filles',de:'Die Mädchen',deP:'Sie',say:'Elles sont dans la cour.'}),
 mc('«<u>Monsieur Martel</u> est dans la classe.» – Welches Pronomen ersetzt <b>Monsieur Martel</b>?',['Il','Elle','Ils','Elles'],'Monsieur Martel ist <b>ein Mann</b> → <b>il</b> (er).',{grp:'B1',lv:1,dx:NH,noun:'Monsieur Martel',de:'Herr Martel',deP:'Er',say:'Il est dans la classe.'}),
 mc('«<u>Théo et Karim</u> sont de Berlin.» – Welches Pronomen ersetzt <b>Théo et Karim</b>?',['Ils','Elles','Il','Nous'],'Théo et Karim = <b>zwei Jungen</b> → <b>ils</b>.',{grp:'B1',lv:1,dx:NH,noun:'Théo et Karim',de:'Théo und Karim',deP:'Sie',say:'Ils sont de Berlin.'}),
 mc('«<u>Clara et Théo</u> sont amis.» – Ein Mädchen und ein Junge. Welches Pronomen passt?',['Ils','Elles','Il','Elle'],'Clara et Théo ist eine <b>gemischte Gruppe</b> → <b>ils</b>. Sobald ein Junge dabei ist, nimmt man ils.',{grp:'B1',lv:1,dx:NH,noun:'Clara et Théo',mixed:true,de:'Clara und Théo',deP:'Sie',say:'Ils sont amis.'}),
 mc('In der Aufgabe steht: „<b>Ersetze</b> durch ein Pronomen.“ Was sollst du tun?',['Die Person (mit Artikel) gegen il / elle / ils / elles austauschen – der Rest bleibt gleich.','Den Satz noch einmal genau abschreiben.','Den Satz ins Deutsche übersetzen.','Die Wörter am Ende des Satzes ändern.'],'<b>Ersetzen = austauschen.</b> Les filles → Elles. Nur die Person wird ausgetauscht (und das Verb passend gemacht), alles andere bleibt gleich.',{grp:'B1',lv:1}),
 mc('Ersetze durch ein Pronomen: «<u>Les filles</u> sont dans la cour.» Welcher Satz ist richtig?',['Elles sont dans la cour.','Les filles sont à la cour.','Elles est dans la cour.','Elles sont à la cour.'],'Les filles → <b>Elles</b>, das Verb bleibt <b>sont</b> (mehrere), und der Rest <b>dans la cour</b> bleibt genau gleich.',{grp:'B1',lv:1,dx:NH,noun:'Les filles',de:'Die Mädchen',deP:'Sie',say:'Elles sont dans la cour.'}),
 gap('Ersetze durch ein Pronomen: «<u>Théo et Karim</u> sont dans la classe.»','{0} {1} dans la classe.',[['Ils','Elles','Il'],['sont','est','sommes']],'Théo et Karim (zwei Jungen) → <b>Ils</b> → Verb <b>sont</b>. „dans la classe“ bleibt.',{grp:'B2',lv:2,dx:NH,noun:'Théo et Karim',de:'Théo und Karim',deP:'Sie'}),
 gap('Ersetze durch ein Pronomen: «<u>Jade et Yasmine</u> sont amies.»','{0} {1} amies.',[['Elles','Ils','Elle'],['sont','est','es']],'Jade et Yasmine (zwei Mädchen) → <b>Elles</b> → <b>sont</b>. „amies“ bleibt.',{grp:'B2',lv:2,dx:NH,noun:'Jade et Yasmine',de:'Jade und Yasmine',deP:'Sie'}),
 gap('Ersetze durch ein Pronomen: «<u>Le professeur</u> est dans la classe.»','{0} est {1} la classe.',[['Il','Elle','Le'],['dans','à','de']],'Le professeur (ein Mann) → <b>Il</b>. Und <b>dans</b> la classe bleibt dans – der Rest ändert sich nicht.',{grp:'B2',lv:2,dx:NH,noun:'Le professeur',de:'Der Lehrer',deP:'Er'}),
 gap('Ersetze durch ein Pronomen: «<u>Clara et Léo</u> sont dans la cour.»','{0} {1} dans la cour.',[['Ils','Elles','Elle'],['sont','est','êtes']],'Clara et Léo = gemischt (Mädchen + Junge) → <b>Ils</b> → <b>sont</b>.',{grp:'B2',lv:2,dx:NH,noun:'Clara et Léo',mixed:true,de:'Clara und Léo',deP:'Sie'}),
 wr('Ersetze das Unterstrichene durch ein Pronomen und schreibe den ganzen Satz: «<u>Les filles</u> sont dans la cour.»',['Elles sont dans la cour.'],'Les filles = mehrere Mädchen → <b>Elles</b>. Verb: <b>sont</b>. Rest Wort für Wort: <b>dans la cour</b>.',{grp:'B3',lv:3,must:true,dx:NH,noun:'Les filles',de:'Die Mädchen',deP:'Sie',ph:'… sont dans la cour.'}),
 wr('Ersetze das Unterstrichene durch ein Pronomen: «<u>Monsieur Martel</u> est dans la classe.»',['Il est dans la classe.'],'Monsieur Martel = ein Mann → <b>Il</b> → <b>est</b>. Der Rest „dans la classe“ bleibt.',{grp:'B3',lv:3,dx:NH,noun:'Monsieur Martel',de:'Herr Martel',deP:'Er'}),
 wr('Ersetze das Unterstrichene durch ein Pronomen: «<u>Théo et Clara</u> sont dans la cour.»',['Ils sont dans la cour.'],'Théo et Clara = gemischte Gruppe → <b>Ils</b> → <b>sont</b>. Rest gleich: dans la cour.',{grp:'B3',lv:3,dx:NH,noun:'Théo et Clara',mixed:true,de:'Théo und Clara',deP:'Sie'}),
 wr('Ersetze das Unterstrichene durch ein Pronomen: «<u>Madame Fournier</u> est la surveillante.»',['Elle est la surveillante.'],'Madame Fournier = eine Frau → <b>Elle</b> → <b>est</b>. Rest gleich: la surveillante.',{grp:'B3',lv:3,dx:NH,noun:'Madame Fournier',de:'Frau Fournier',deP:'Sie'}),
 wr('Ersetze das Unterstrichene durch ein Pronomen: «<u>Les garçons</u> sont de Berlin.»',['Ils sont de Berlin.'],'Les garçons = mehrere Jungen → <b>Ils</b> → <b>sont</b>. Rest gleich: de Berlin.',{grp:'B3',lv:3,dx:NH,noun:'Les garçons',de:'Die Jungen',deP:'Sie'}),
 /* C · le professeur / Monsieur */
 mc('Monsieur Martel ist ein <b>Mann</b>. Welcher Satz ist richtig?',['Monsieur Martel est le professeur de français.','Monsieur Martel est la professeur de français.','Monsieur Martel est les professeur de français.','Monsieur Martel est l’professeur de français.'],'Ein Mann → <b>le</b> professeur (der Lehrer).',{grp:'C1',lv:1,dx:NH,say:[['Martel','Monsieur Martel est le professeur de français.']]}),
 mc('Wie schreibt man „<b>Herr</b> Martel“ auf Französisch?',['Monsieur Martel','Mr Martel','Mister Martel','Madame Martel'],'Herr = <b>Monsieur</b> (abgekürzt M.). „Mr“ und „Mister“ sind Englisch, „Madame“ heißt Frau.',{grp:'C1',lv:1,dx:NH,say:'Monsieur Martel'}),
 mc('Wie sagt man „<b>Frau</b> Fournier“ auf Französisch?',['Madame Fournier','Mrs Fournier','Monsieur Fournier','Miss Fournier'],'Frau = <b>Madame</b> (abgekürzt Mme). „Mrs“ und „Miss“ sind Englisch.',{grp:'C1',lv:1,dx:NH,say:'Madame Fournier'}),
 gap('Wähle die richtigen Wörter.','{0} Martel est {1} professeur de français.',[['Monsieur','Mr','Madame'],['le','la','les']],'Herr = <b>Monsieur</b>; ein Mann → <b>le</b> professeur.',{grp:'C2',lv:2,dx:NH}),
 det('Fehlerdetektiv: Finde die 2 Fehler.','[Mr|Monsieur] Martel est [la|le] professeur de français.','Mr ist Englisch → <b>Monsieur</b>. Ein Mann → <b>le</b> professeur.',{grp:'C2',lv:2,dx:NH}),
 wr('Verbessere den Satz: «Mr Martel est la professeur de français.»',['Monsieur Martel est le professeur de français.','M. Martel est le professeur de français.'],'Zwei Sachen: Herr = <b>Monsieur</b> (nicht Mr) und Monsieur Martel ist ein Mann → <b>le</b> professeur.',{grp:'C3',lv:3,dx:NH}),
 wr('Übersetze: „Frau Fournier ist die Aufsicht.“',['Madame Fournier est la surveillante.','Mme Fournier est la surveillante.'],'Frau = <b>Madame</b>, dann direkt <b>est</b>, dann <b>la surveillante</b> (eine Frau → la).',{grp:'C3',lv:3,dx:NH}),
]},
];
window.TEST_EX=[
 gapw('Ergänze die Formen von être.','1. Je {0} élève. 2. Tu {1} de Berlin? 3. Yasmine {2} en sixième A. 4. Nous {3} dans la cour. 5. Vous {4} nouveaux? 6. Lucas et Karim {5} amis.',[['suis'],['es'],['est'],['sommes'],['êtes'],['sont']],'suis · es · est · sommes · êtes · sont.',{ref:'formen',tag:'Formen von être'}),
 wr('Übersetze: „Wir sind in der 6A.“',['Nous sommes en sixième A.','On est en sixième A.','Nous sommes en 6e A.','On est en 6e A.','Nous sommes en sixième.','On est en sixième.'],'„Wir sind“ = <b>nous sommes</b> (oder <b>on est</b> – beides richtig). „in der 6A“ = <b>en sixième A</b>.',{ref:'formen',tag:'Übersetzen'}),
 wr('Übersetze: „Herr Martel ist der Französischlehrer.“',['Monsieur Martel est le professeur de français.','M. Martel est le professeur de français.'],'Monsieur Martel est le professeur de français.',{ref:'schwer',tag:'Übersetzen'}),
 det('Fehlerdetektiv: Finde die 4 Fehler.','Bonjour! Je [suit|suis] Jade. Yasmine et moi, nous [somme|sommes] en sixième A. Clara [es|est] là. Karim et Noah [est|sont] dans la cour.','suis · sommes · est · sont.',{ref:'fehler',tag:'Fehler finden'}),
 wr('Setze in den Plural: «Elle est nouvelle.»',['Elles sont nouvelles.'],'elle est → elles sont; nouvelle → nouvelles.',{ref:'schwer',tag:'Plural'}),
];
/* Pro Durchgang: so viele Aufgaben je Kapitel (Rest = Reserve-Pool); Pflichtaufgaben zu den Heftfehlern */
H.setRun({entdecken:2,formen:3,pronomen:2,szenen:2,leicht:4,mittel:4,schwer:4,fehler:3,nachholbedarf:13},{fehler:[0],test:[3]});
/* INTRO */
H.setIntro({
_lesson:{t:'être – das Verb „sein“',
 was:'<b>être</b> heißt <b>sein</b> (ich bin, du bist …). Du brauchst es ständig: wenn du sagst, wer du bist, woher du kommst oder wie etwas ist.',
 warum:'In der Klassenarbeit musst du die sechs Formen sicher können – beim Ausfüllen von Lücken, beim Übersetzen und in deinem eigenen Text (<i>Je suis de Berlin.</i>).',
 schritte:['Frag dich zuerst: <b>Wer</b> ist es? (ich, du, er/sie, wir, ihr, sie)','Such das passende <b>Pronomen</b>: je, tu, il / elle / on, nous, vous, ils / elles.','Nimm die Form, die zu diesem Pronomen gehört – <b>être ist unregelmäßig</b>, die Formen musst du auswendig lernen.'],
 tab:'<table class="cj"><tr><td>je <b>suis</b></td><td>ich bin</td></tr><tr><td>tu <b>es</b></td><td>du bist</td></tr><tr><td>il / elle / on <b>est</b></td><td>er / sie / man (wir) ist</td></tr><tr><td>nous <b>sommes</b></td><td>wir sind</td></tr><tr><td>vous <b>êtes</b></td><td>ihr seid / Sie sind</td></tr><tr><td>ils / elles <b>sont</b></td><td>sie sind</td></tr></table>',
 bsp:[['Je suis de Berlin.','Ich bin aus Berlin.'],['Tu es nouveau?','Bist du neu?'],['Clara est en sixième A.','Clara ist in der 6A.'],['Nous sommes ensemble.','Wir sind zusammen.'],['On est ensemble.','Wir sind zusammen. (genauso richtig – on = wir)'],['Vous êtes de Strasbourg?','Seid ihr aus Straßburg?'],['Théo et Karim sont dans la cour.','Théo und Karim sind auf dem Schulhof.']],
 merk:'je suis · tu es · il / elle / on est · nous sommes · vous êtes · ils / elles sont',
 fallen:['<b>on</b> heißt oft „wir“, bekommt aber die Form von il / elle: <b>on est</b> (nie „on sommes“!).','<b>tu es</b> ohne t – <b>il est</b> mit t.','Mehrere Personen (Clara et Jade) → <b>sont</b>, nicht est.','Akzent nicht vergessen: vous <b>ê</b>tes.'],
 check:['Wer ist es? → Pronomen finden (bei Namen: il, elle, ils oder elles).','Passende Form aus dem Merksatz nehmen.','Schreibweise prüfen: t bei est? s bei sommes? Akzent bei êtes?']},
entdecken:{rule:"Vor jeder Form von être steht ein Pronomen oder Name: je suis, tu es, il / elle / on est, nous sommes, vous êtes, ils / elles sont.",t:'Dialog: Formen von être entdecken',
 was:'Im Dialog stellen sich die Kinder am ersten Schultag vor. Dabei kommt <b>être</b> ganz oft vor. Lies mit und achte auf die kleinen Wörter <i>suis, es, est …</i> (🔊 = Aussprache)',
 schritte:['Lies den Dialog einmal ganz (tippe auf 🔊, wenn du die Aussprache hören willst).','Such alle Formen von être (suis, es, est, sommes, êtes, sont).','Schau, welches Pronomen oder welcher Name davor steht.'],
 bsp:[['Je suis le professeur de français.','Ich bin der Französischlehrer.','Martel'],['Tu es Clara?','Bist du Clara?','Martel'],['Oui, c’est moi.','Ja, das bin ich.','Clara'],['Il est de Berlin.','Er ist aus Berlin.','Théo']],
 merk:'Vor jeder Form von être steht ein Pronomen oder ein Name – das zeigt dir, welche Form passt.',
 fallen:['<i>c’est</i> = das ist (c’ + est). Auch hier steckt <b>est</b> drin!'],
 check:['Dialog lesen.','Formen von être suchen.','Fragen beantworten – im Zweifel nochmal nachlesen.']},
formen:{rule:"être ist unregelmäßig – jede Person hat ihre eigene Form: je suis, tu es, il / elle / on est, nous sommes, vous êtes, ils / elles sont.",t:'Die sechs Formen von être',
 was:'Hier lernst du die sechs Formen von être auswendig. Sie sind unregelmäßig – es gibt keinen Bauplan, du musst sie einfach können.',
 schritte:['Sprich jede Form laut mit Pronomen: <i>je suis, tu es …</i>','Achte auf die Schreibweise: <b>es</b> (tu) und <b>est</b> (il) klingen gleich, werden aber anders geschrieben.','Lerne die Formen in der Reihenfolge: je – tu – il/elle/on – nous – vous – ils/elles.'],
 bsp:[['je suis','ich bin'],['tu es','du bist'],['il est · elle est · on est','er ist · sie ist · man ist / wir sind'],['nous sommes','wir sind'],['vous êtes','ihr seid / Sie sind'],['ils sont · elles sont','sie sind']],
 merk:'je suis · tu es · il / elle / on est · nous sommes · vous êtes · ils / elles sont',
 fallen:['tu <b>es</b> – ohne t!','nous somm<b>es</b> – das -es am Ende nicht vergessen.','vous <b>ê</b>tes – mit Akzent (Hütchen).','<b>on est</b> – auch wenn on „wir“ bedeutet.'],
 check:['Pronomen ansehen.','Form aus dem Merksatz sagen.','Schreibweise kontrollieren (t, s, ê).']},
pronomen:{rule:"Ein Name = il oder elle → est. Mehrere Personen = ils oder elles → sont (ein Junge dabei → ils). „… et moi“ = nous → sommes.",t:'Namen durch il, elle, ils, elles ersetzen',
 was:'Oft steht im Satz kein Pronomen, sondern ein <b>Name</b> (Clara, Théo et Karim). Dann musst du selbst überlegen, welches Pronomen dazu passt – und damit die Form von être.',
 schritte:['Wie viele Personen? <b>Eine</b> → il / elle → <b>est</b>. <b>Mehrere</b> → ils / elles → <b>sont</b>.','Junge oder Mädchen? Ein Junge → il, ein Mädchen → elle.','Mehrere: nur Mädchen → <b>elles</b>. Sobald ein Junge dabei ist → <b>ils</b>.','„… et moi“ (… und ich) → <b>nous sommes</b>.'],
 bsp:[['Noah est de Strasbourg.','Noah ist aus Straßburg. (il)'],['Samira est très cool.','Samira ist sehr cool. (elle)'],['Jade et Yasmine sont amies.','Jade und Yasmine sind Freundinnen. (elles)'],['Clara et Léo sont en sixième.','Clara und Léo sind in der 6. Klasse. (ils – ein Junge reicht!)'],['Théo et moi, nous sommes ensemble.','Théo und ich, wir sind zusammen.']],
 merk:'Einer → est. Mehrere → sont. Ein Junge dabei → ils.',
 fallen:['Clara et Jade <b>sont</b> – nicht est! (zwei Personen)','Clara, Jade et Léo → <b>ils</b> (ein Junge reicht).','Théo et moi → <b>nous sommes</b>.'],
 check:['Personen zählen.','Junge/Mädchen prüfen → Pronomen.','Form von être dazu nehmen.']},
szenen:{rule:"Achte auf das Pronomen oder den Namen vor dem Verb: einer → est, mehrere → sont, „wir“ → nous sommes oder on est.",t:'Szenen: être im Gespräch',
 was:'Hier liest du kurze Gespräche auf dem Schulhof und in der Klasse. Du sollst verstehen, wer wer ist, und selbst die richtigen Formen von être einsetzen. (Hör-Aufgaben dazu kommen später im Teil „Hörverstehen“.)',
 schritte:['Lies zuerst die Aufgabe.','Lies das Gespräch – achte auf Namen und auf die Formen von être.','Antworte – Pronomen bestimmen, dann die Form.'],
 bsp:[['C’est qui?','Wer ist das?','Samira'],['C’est Karim. Il est nouveau.','Das ist Karim. Er ist neu.','Léo'],['Regarde! Ce sont les surveillants.','Schau! Das sind die Aufsichtspersonen.','Samira'],['Ils sont en cinquième.','Sie sind in der 7. Klasse.','Léo'],['On est ensemble!','Wir sind zusammen!','Samira']],
 merk:'C’est qui? – C’est … (Das ist …). Mehrere: Ce sont les … Danach: il est / elle est / ils sont.',
 fallen:['<i>en cinquième</i> ist die 7. Klasse (in Frankreich wird rückwärts gezählt), <i>en sixième</i> die 6.','<b>on est</b> = wir sind (umgangssprachlich).'],
 check:['Aufgabe lesen.','Gespräch lesen, auf Namen achten.','Antwort wählen, dann Erklärung lesen.']},
leicht:{rule:"Erst das Pronomen suchen, dann die passende Form: je suis, tu es, il / elle / on est, nous sommes, vous êtes, ils / elles sont.",t:'Training ★: Formen auswählen',
 was:'Hier wählst du die richtige Form von être aus. So prägst du dir die Formen ein.',
 schritte:['Such das Pronomen (oder den Namen) vor der Lücke.','Ersetze einen Namen im Kopf durch il / elle / ils / elles.','Wähle die passende Form.'],
 bsp:[['Je suis Clara.','Ich bin Clara.'],['Tu es de Berlin?','Bist du aus Berlin?'],['Léo et Noah sont là.','Léo und Noah sind da.'],['On est en sixième A.','Wir sind in der 6A.']],
 merk:'je suis · tu es · il / elle / on est · nous sommes · vous êtes · ils / elles sont',
 fallen:['Nach <b>on</b> immer <b>est</b>.','tu es / il est – gleich gesprochen, anders geschrieben.'],
 check:['Pronomen finden.','Form sagen.','Antippen.']},
mittel:{rule:"Pronomen bestimmen, Form schreiben – und auf die Schreibweise achten: tu es (ohne t), nous sommes, vous êtes (mit ê), ils sont.",t:'Training ★★: Formen selbst schreiben',
 was:'Jetzt schreibst du die Formen selbst. Dabei zählt jeder Buchstabe – auch der Akzent.',
 schritte:['Pronomen bestimmen (bei Namen: il, elle, ils, elles).','Form schreiben.','Akzent prüfen: <b>ê</b>tes. Endung prüfen: somm<b>es</b>, so<b>nt</b>.'],
 bsp:[['Vous êtes de Strasbourg.','Ihr seid aus Straßburg.'],['Nous sommes amis.','Wir sind Freunde.'],['Elles sont en cinquième.','Sie sind in der 7. Klasse.'],['Il est très cool.','Er ist sehr cool.']],
 merk:'Akzent bei vous êtes – das Hütchen ê gehört dazu.',
 fallen:['„vous etes“ ohne Akzent ist in der Arbeit ein Fehler.','„nous somme“ – das -s fehlt.'],
 check:['Pronomen bestimmen.','Form schreiben – mit den Akzent-Knöpfen.','Noch einmal Buchstabe für Buchstabe lesen.']},
schwer:{rule:"Wer ist es? → Pronomen + passende Form von être. Im Plural ändern sich Pronomen und Verb (il est → ils sont).",t:'Training ★★★: übersetzen und Texte',
 was:'Wie in der Klassenarbeit: Du übersetzt ganze Sätze, setzt sie in den Plural und füllst Texte aus.',
 schritte:['Deutschen Satz genau lesen: Wer ist es?','Pronomen + passende Form von être.','Rest des Satzes übersetzen (Wortstellung wie im Deutschen: wer – ist – Rest).'],
 bsp:[['Nous sommes en sixième A.','Wir sind in der 6A.'],['On est en sixième A.','Wir sind in der 6A. (auch richtig!)'],['Elles sont amies.','Sie (Clara und Jade) sind Freundinnen.'],['Ils sont de Berlin.','Sie sind aus Berlin. (Plural von: Il est de Berlin.)']],
 merk:'„Wir sind …“ kannst du auf zwei Arten sagen: nous sommes … oder on est … – beides ist richtig.',
 fallen:['Plural: Pronomen <b>und</b> Verb ändern (il est → ils sont).','„Wir“ mit on → <b>on est</b>, nicht on sommes.'],
 check:['Wer? → Pronomen.','Form von être.','Satz zu Ende schreiben, Punkt nicht vergessen.']},
fehler:{rule:"Bei jeder Form von être prüfen: Passt sie zum Pronomen davor? Nach on immer est.",t:'Fehlerdetektiv: typische être-Fehler',
 was:'In jedem Text stecken Fehler, die oft passieren. Finde sie – so passieren sie dir in der Arbeit nicht.',
 schritte:['Lies jeden Satz langsam.','Prüfe bei jeder Form von être: Passt sie zum Pronomen davor?','Tippe die falschen Wörter an.'],
 bsp:[['je suis','nicht: <s>je es</s> – zu je gehört suis'],['tu es','nicht: <s>tu est</s> – bei tu kein t'],['ils sont','nicht: <s>ils est</s> – mehrere → sont'],['on est','nicht: <s>on sommes</s> – nach on immer est']],
 merk:'Bei jedem Verb fragen: Wer? – Passt die Form dazu?',
 fallen:['<b>on sommes</b> klingt richtig, ist aber falsch → <b>on est</b>.','<b>vous etes</b> → vous <b>ê</b>tes.'],
 check:['Satz lesen.','Pronomen + Verb prüfen.','Fehler antippen.']},
nachholbedarf:{t:'Nachholbedarf 1 – deine 3 Stolpersteine',rule:'Wer? › Verb › Rest · Ersetzen: Person raus, Pronomen rein, Rest gleich · Monsieur → le professeur.',
 vis:V.skel([['🚂','Satzbau','Wer › Verb › Rest'],['🔄','Ersetzen','les filles → elles'],['👨‍🏫','Monsieur','le professeur']]),
 was:'Drei Sachen aus deinem Test – hier übst du genau die.',
 warum:'Alle drei kommen in der Arbeit wieder dran: sichere Punkte!',
 merk:'Wer › Verb › Rest · Ersetzen = austauschen · Monsieur → le professeur',
 parts:[
 {h:'Satzbau: Wer › Verb › Rest',
  vis:V.train('Monsieur Martel/s|est/v|le professeur de français./r',{labels:true,ok:true,who:'Martel'}),
  was:'Ein Satz ist wie ein Zug: erst <b>Wer?</b>, dann das <b>Verb</b>, dann der <b>Rest</b>.',
  warumVis:'<div class="cmp2"><span class="c2-f">🇩🇪</span>'+V.train('Herr Martel/s|ist/v|der Lehrer./r',{say:false})+'</div><div class="cmp2"><span class="c2-f">🇫🇷</span>'+V.train('Monsieur Martel/s|est/v|le professeur./r',{who:'Martel'})+'</div>',
  warum:'Wie im deutschen Hauptsatz: Das Verb steht gleich hinter dem Wer – nie am Ende.',
  schritte:[[V.b('Monsieur Martel','s'),'<b>Wer?</b> zuerst'],[V.b('est','v'),'<b>Verb</b> direkt dahinter'],[V.b('le professeur …','r'),'dann der <b>Rest</b>']],
  bsp:[['Monsieur Martel est le professeur de français.','Herr Martel ist der Französischlehrer.','Martel'],['Jade et Yasmine sont dans la cour.','Jade und Yasmine sind auf dem Schulhof.'],['Je suis de Berlin.','Ich bin aus Berlin.'],['Madame Fournier est la surveillante.','Frau Fournier ist die Aufsicht.','Fournier']],
  merk:'Wer › Verb › Rest – das Verb nie ans Ende.',
  fallen:[['Monsieur Martel/s|le professeur de français/r|est./v','Monsieur Martel/s|est/v|le professeur de français./r','<b>est</b> gehört direkt hinter Monsieur Martel.']]},
 {h:'Ersetzen durch ein Pronomen',
  vis:V.swap({fig:'ff',noun:'Les filles',pron:'Elles',verb:'sont',rest:'dans la cour.',de:'Die Mädchen sind … → <b>Sie</b> sind …'}),
  was:'Ersetzen = austauschen: Person raus, Pronomen rein. Der Rest bleibt 🔒.',
  warumVis:V.pronouns(),
  warum:'So wiederholt man keine Namen – wie „er / sie“ im Deutschen.',
  schritte:[[V.fig('ff'),'<b>Wer</b> ist gemeint?'],['<span class="big-ic">👤 / 👥</span>','<b>Einer</b> oder <b>mehrere</b>? Junge oder Mädchen?'],[V.b('elles','p'),'Pronomen wählen'],[V.b('sont','v'),'Verb anpassen: il / elle → est · ils / elles → sont'],['<span class="big-ic">🔒</span>','Rest <b>genau</b> abschreiben']],
  bsp:[['Elles sont dans la cour.','aus: Les filles … – Sie sind auf dem Schulhof.','',V.fig('ff')],['Il est dans la classe.','aus: Monsieur Martel … – Er ist in der Klasse.','',V.fig('M')],['Elle est la surveillante.','aus: Madame Fournier … – Sie ist die Aufsicht.','',V.fig('F')],['Ils sont amis.','aus: Clara et Théo … – gemischt → ils','',V.fig('fm')]],
  merk:'Person raus, Pronomen rein, Verb anpassen – Rest 🔒.',
  fallen:[['les filles/s|sont/v|a la cour/r','Elles/p|sont/v|dans la cour./r','<b>les filles</b> ersetzen – und <b>dans</b> bleibt dans.'],['Clara et Théo/s|elles/p','Clara et Théo/s|ils/p','Ein Junge dabei → <b>ils</b>.']]},
 {h:'le professeur · Monsieur · Madame',
  vis:'<div class="aset"><span class="ocard oc-m">'+V.who('Martel')+'<span class="oc-t">Monsieur Martel<br>'+V.art('le')+' professeur</span></span><span class="ocard oc-f">'+V.who('Fournier')+'<span class="oc-t">Madame Fournier<br>'+V.art('la')+' surveillante</span></span></div>',
  was:'Herr = <b>Monsieur</b>, Frau = <b>Madame</b>. Ein Mann → <b>le</b> professeur.',
  warumVis:'<div class="flagcmp"><span class="fc bad">🇬🇧 <s>Mr</s> · <s>Mrs</s></span><span class="fc ok">🇫🇷 <b>Monsieur</b> · <b>Madame</b></span></div>',
  warum:'Mr ist Englisch. Bei Personen zeigt der Artikel: Mann oder Frau.',
  schritte:[[V.fig('M'),'<b>Mann</b> oder <b>Frau</b>?'],[V.art('le')+' / '+V.art('la'),'Mann → le · Frau → la'],['<span class="big-ic">🇫🇷</span>','Anrede: Monsieur (M.) · Madame (Mme)']],
  bsp:[['Monsieur Martel est le professeur de français.','Herr Martel ist der Französischlehrer.','Martel'],['Bonjour, Monsieur!','Guten Tag! (zu einem Mann)','',V.fig('M')],['Bonjour, Madame!','Guten Tag! (zu einer Frau)','Fournier',V.fig('F')],['Madame Fournier est la surveillante.','Frau Fournier ist die Aufsicht.','Fournier']],
  merk:'Monsieur … → le professeur · nie Mr.',
  fallen:[['Mr Martel est la professeur.','Monsieur Martel est le professeur.','Mr → <b>Monsieur</b> · la → <b>le</b> (ein Mann).']]}],
 ende:'Mach die Extra-Übung, bis du sie <b>2× hintereinander mit über 90 %</b> schaffst – dann sitzt es.'}
});
(function(){const W=window,V=window.V;
/* Bildliche Erklärungen (feste Vorlage) – être */
H.patchIntro({
_lesson:{tab:'',vis:V.etreGrid(),
 was:'<b>être</b> = <b>sein</b>. Jede Person hat ihre eigene Form.',
 warumVis:V.train('Je/s|suis/v|de Berlin./r',{labels:true}),
 warum:'Du brauchst être ständig: wer du bist, woher du kommst, wo jemand ist.',
 schritte:[[V.fig('mf'),'<b>Wer?</b> Person bestimmen'],[V.b('il','p'),'Pronomen finden (bei Namen: il, elle, ils, elles)'],[V.b('est','v'),'die passende Form nehmen']],
 merk:'je suis · tu es · il / elle / on est · nous sommes · vous êtes · ils / elles sont',
 fallen:[['on sommes ensemble.','On est ensemble.','<b>on</b> = wir, aber Form von il → <b>est</b>.'],['Tu est de Berlin?','Tu es de Berlin?','tu <b>es</b> – ohne t.'],['Clara et Jade est là.','Clara et Jade sont là.','Zwei Personen → <b>sont</b>.']]},
entdecken:{parts:[{h:'📍 Kleine Wörter: <b>de</b> · <b>en</b> · <b>dans</b>',
  vis:'<div class="aset">'+V.b('de Berlin','r',{icon:'📍',lbl:'aus Berlin'})+V.b('en sixième A','r',{icon:'🏫',lbl:'in der 6A'})+V.b('dans la cour','r',{icon:'🏃',lbl:'auf dem Schulhof'})+'</div>',
  was:'Drei kleine Wörter sagen dir: <b>woher</b>, <b>welche Klasse</b>, <b>wo</b>.',
  warumVis:V.train('Je/s|suis/v|de Berlin./r',{labels:true}),
  warum:'Nach être kommt oft so ein kleines Wort – es steht im <b>Rest</b> des Satzes.',
  schritte:[['<span class="big-ic">📍</span>','Woher? → <b>de</b> (aus): de Berlin'],['<span class="big-ic">🏫</span>','Welche Klasse? → <b>en</b>: en sixième A'],['<span class="big-ic">🏃</span>','Wo? → <b>dans</b> (in): dans la cour, dans la classe']],
  bsp:[['Je suis de Berlin.','Ich bin aus Berlin.'],['Je suis de Mainz. Je suis en sixième D.','Ich komme aus Mainz. Ich bin in der 6d.'],['Nous sommes en sixième A.','Wir sind in der 6A.'],['Jade et Yasmine sont dans la cour.','Jade und Yasmine sind auf dem Schulhof.'],['C’est la récré!','Es ist Pause!'],['Monsieur Martel est dans la classe.','Herr Martel ist in der Klasse.']],
  merk:'de = aus · en sixième = in der 6. · dans = in',
  fallen:[['Elles sont à la cour.','Elles sont dans la cour.','auf dem Schulhof = <b>dans</b> la cour.'],['Je suis de à la maison.','Je suis de Mainz.','📍 Woher? → <b>de</b> + Ort. <i>à la maison</i> = zu Hause.'],['Je suis dans la classe de sixième D.','Je suis en sixième D.','🏫 Klasse → <b>en</b> sixième D. (auch: Nous sommes <b>en</b> sixième A.)'],['C’est la cour! (es ist Pause)','C’est la récré!','🏃 la cour = der Schulhof · ⏰ la récré (la récréation) = die Pause.']]},
 {h:'✨ Wörter passen sich an: <b>nouveau</b> · <b>ami</b>',
  vis:V.agree(),
  was:'„neu“ und „Freund“ ändern sich – je nachdem, <b>wer</b> gemeint ist.',
  warumVis:'<div class="aset">'+V.fig('m')+V.b('nouveau','r')+' <span class="big-ic">→</span> '+V.fig('f')+V.b('nouvelle','r')+'</div>',
  warum:'Am Wort siehst du: Junge oder Mädchen? Einer oder mehrere?',
  schritte:[[V.fig('m'),'ein Junge → <b>nouveau</b> · <b>l’ami</b>'],[V.fig('f'),'ein Mädchen → + e: <b>nouvelle</b> (mit ll) · <b>l’amie</b>'],[V.fig('mm'),'mehrere → + s: <b>amis</b> · nouveau bekommt <b>x</b>: <b>nouveaux</b>'],[V.fig('ff'),'nur Mädchen → <b>nouvelles</b> · <b>amies</b>']],
  bsp:[['Karim est nouveau.','Karim ist neu.'],['Je suis nouveau. (Arjen)','Ich bin neu. (ein Junge)'],['Vous êtes nouveaux?','Seid ihr neu?'],['Jade et Yasmine sont amies.','Jade und Yasmine sind Freundinnen.'],['Samira est l’amie de Noah.','Samira ist Noahs Freundin.'],['Tu es l’ami de Théo?','Bist du der Freund von Théo?']],
  merk:'Mädchen → + e · mehrere → + s (nouveau → nouveaux)',
  fallen:[['Elle est nouveau.','Elle est nouvelle.','Mädchen → <b>nouvelle</b>.'],['Je suis nouvelle. (Arjen)','Je suis nouveau.','👦 Du bist ein Junge → <b>nouveau</b>.'],['Samira, c’est l’ami de Noah.','Samira, c’est l’amie de Noah.','👧 Freundin → <b>l’amie</b> (mit -e).'],['Vous êtes nouveaus?','Vous êtes nouveaux?','nouveau → mehrere mit <b>x</b>.']]}],
 vis:H.dlg?'<div class="aset">'+V.who(['Martel','Clara','Théo'])+'</div>'+V.train('Je/s|suis/v|le professeur./r',{who:'Martel'}):'',
 was:'Erster Schultag: Alle stellen sich vor – und benutzen <b>être</b>.',
 warum:'Vor jeder Form steht ein <b>Wer</b>: Daran erkennst du die Form.',
 schritte:[['<span class="big-ic">📖</span>','Dialog lesen (🔊 = Aussprache)'],[V.b('suis','v')+V.b('est','v'),'Formen von être suchen'],[V.b('Je','s'),'Wer steht davor?']],
 fallen:[['C est moi.','C’est moi.','<b>c’est</b> = c’ + est – mit Apostroph.']]},
formen:{parts:[V.onPart('etre')],vis:V.etreGrid(),
 was:'Sechs Formen – unregelmäßig, also auswendig lernen.',
 warumVis:'<div class="aset">'+V.b('tu','p')+V.b('es','v')+' <span class="big-ic">≈</span> '+V.b('il','p')+V.b('est','v')+'</div>',
 warum:'Manche klingen gleich, werden aber anders geschrieben.',
 schritte:[['<span class="big-ic">🗣️</span>','laut mit Pronomen sprechen'],[V.b('es','v')+' / '+V.b('est','v'),'Schreibweise prüfen'],['<span class="big-ic">🔁</span>','Reihe: je – tu – il – nous – vous – ils']],
 fallen:[['Tu est nouveau?','Tu es nouveau?','tu <b>es</b> – ohne t.'],['Vous etes de Strasbourg?','Vous êtes de Strasbourg?','vous <b>ê</b>tes – mit Hütchen.'],['Nous somme amis.','Nous sommes amis.','somm<b>es</b> – mit -es.']]},
pronomen:{vis:V.pronouns(),
 was:'Steht ein <b>Name</b> da, ersetzt du ihn im Kopf durch il, elle, ils oder elles.',
 warumVis:V.swap({fig:'mf',noun:'Clara et Léo',pron:'Ils',verb:'sont',rest:'en sixième.'}),
 warum:'Das Pronomen zeigt dir die richtige Form von être.',
 schritte:[['<span class="big-ic">👤 / 👥</span>','<b>Einer</b> → est · <b>mehrere</b> → sont'],[V.fig('m')+V.fig('f'),'Junge → il · Mädchen → elle'],[V.fig('mf'),'gemischt → <b>ils</b>']],
 merk:'Einer → est · mehrere → sont · ein Junge dabei → ils',
 fallen:[['Clara et Jade est amies.','Clara et Jade sont amies.','Zwei Personen → <b>sont</b>.'],['Samira est nouvelle. → Il est nouvelle.','Elle est nouvelle.','👧 Mädchen → <b>elle</b> – auch wenn es schnell gehen muss!'],['Madame Fournier et Jade? → Ils sont là.','Elles sont là.','👩👧 nur Frauen / Mädchen → <b>elles</b>.'],['Théo et moi, ils sont là.','Théo et moi, nous sommes là.','„… et moi“ → <b>nous sommes</b>.']]},
szenen:{vis:'<div class="aset">'+V.who(['Samira','Léo'])+'</div>'+V.train('C’/s|est/v|Karim./r',{who:'Léo'})+V.train('Il/s|est/v|nouveau./r',{who:'Léo'}),
 was:'Kurze Gespräche: <i>C’est qui? – C’est Karim. Il est nouveau.</i> Mehrere zeigen: <i>Ce sont les surveillants.</i>',
 warum:'So stellst du Leute vor: erst <b>C’est …</b>, dann <b>il / elle est …</b>.',
 schritte:[['<span class="big-ic">❓</span>','Aufgabe lesen'],['<span class="big-ic">💬</span>','Gespräch lesen: Namen + être'],[V.b('il','p')+V.b('est','v'),'Pronomen → Form']],
 fallen:[['Il est Karim.','C’est Karim.','Name vorstellen → <b>C’est</b> …'],['Ils sont le surveillant.','Ce sont les surveillants.','👥 Mehrere zeigen → <b>Ce sont</b> les … (Plural mit -s).']]},
leicht:{vis:V.etreGrid(),
 was:'Du wählst die passende Form von être aus.',
 warum:'Antippen prägt die Formen ein – ohne Schreibstress.',
 schritte:[[V.b('Je','s'),'Wer steht vor der Lücke?'],[V.b('il','p'),'Name → il / elle / ils / elles'],[V.b('suis','v'),'Form wählen']],
 fallen:[['On sommes en sixième A.','On est en sixième A.','Nach <b>on</b> immer <b>est</b>.']]},
mittel:{vis:V.train('Vous/s|êtes/v|de Strasbourg./r',{labels:true}),
 was:'Jetzt schreibst du die Formen selbst – jeder Buchstabe zählt.',
 warum:'In der Arbeit musst du sie richtig schreiben, auch mit Akzent.',
 schritte:[[V.b('vous','p'),'Pronomen bestimmen'],[V.b('êtes','v'),'Form schreiben'],['<span class="big-ic">ê</span>','Akzent und Endung prüfen']],
 fallen:[['Vous etes de Strasbourg.','Vous êtes de Strasbourg.','<b>ê</b> gehört dazu.'],['Nous somme amis.','Nous sommes amis.','Das -s fehlt.']]},
schwer:{vis:'<div class="cmp2"><span class="c2-f">🇩🇪</span>'+V.train('Wir/s|sind/v|in der 6A./r',{say:false})+'</div><div class="cmp2"><span class="c2-f">🇫🇷</span>'+V.train('Nous/s|sommes/v|en sixième A./r')+'</div>',
 was:'Wie in der Arbeit: übersetzen und in den Plural setzen.',
 warum:'Die Reihenfolge ist wie im Deutschen: Wer › Verb › Rest.',
 schritte:[['<span class="big-ic">🇩🇪</span>','Wer ist es?'],[V.b('nous','p')+V.b('sommes','v'),'Pronomen + Form'],[V.b('en sixième A','r'),'Rest übersetzen']],
 merk:'„Wir sind“ = nous sommes oder on est.',
 fallen:[['Il est de Berlin. → Ils est de Berlin.','Ils sont de Berlin.','Plural: Pronomen <b>und</b> Verb ändern.'],['Elle est nouvelle. → Elles sont nouvelle.','Elles sont nouvelles.','Plural: auch das Wie-Wort bekommt <b>-s</b>.']]},
fehler:{vis:V.vs('ils/p|est/v|de Berlin./r','Ils/p|sont/v|de Berlin./r'),
 was:'Finde typische Fehler – dann passieren sie dir nicht.',
 warum:'Wer Fehler finden kann, macht sie selbst seltener.',
 schritte:[['<span class="big-ic">🔍</span>','Satz langsam lesen'],[V.b('ils','p')+'?'+V.b('sont','v'),'Passt die Form zum Wer?'],['<span class="big-ic">👆</span>','falsche Wörter antippen']],
 fallen:[['Je es Clara.','Je suis Clara.','zu je gehört <b>suis</b>.'],['On sommes ensemble.','On est ensemble.','nach on → <b>est</b>.']]}
});

})();

})();
window.HUBCAP("etre");
(function(){
/* Lektion: Der bestimmte Artikel le, la, l', les */
const {F,G,conj,dlg,merk,attn,tip,hoer,card,reveal,tabs,track,steps,grp,ob,room,spk,spkLines}=H;
const {mc,pick,gap,gapw,ord,wr,mt,dl,clk,mark,mul,seg,tf,det}=X;
window.LESSON={slug:'artikel-bestimmt',title:'Der bestimmte Artikel',fr:'le · la · l’ · les',icon:'🏷️',color:'#0d9488',testN:18,
 intro:'Im Französischen ist jedes Nomen <b>männlich</b> oder <b>weiblich</b>. Das zeigt dir der Artikel: <b class="c-m">le</b> lit, <b class="c-f">la</b> chaise, <b>l’</b>armoire, <b class="c-p">les</b> posters. Hier lernst du, wann du welchen Artikel nimmst – mit Bildern und Farben (Hörübungen kommen am Ende im Teil „Hörverstehen“).'};
const ROOM=room('theo','La chambre de Théo',[
 ['poster',20,14,52,'le poster'],['armoire',332,100,68,'l’armoire'],['lit',4,112,108,'le lit'],['etagere',118,80,88,'l’étagère'],['minichaine',128,46,38,'la minichaîne'],
 ['table',214,112,80,'la table'],['ordinateur',220,78,44,'l’ordinateur'],['globe',264,82,40,'le globe'],['chaise',280,128,52,'la chaise'],['guitare',176,164,50,'la guitare'],['lampe',236,168,48,'la lampe']],{wx:100});
const D1=[
 ['Théo','Salut, Clara! Voilà ma chambre.','Hallo, Clara! Das ist mein Zimmer.'],
 ['Clara','Oh, cool! Le lit est super!','Oh, cool! Das Bett ist super!'],
 ['Théo','Regarde, là: la guitare et la minichaîne.','Schau mal, da: die Gitarre und die Stereoanlage.'],
 ['Clara','Et voilà l’ordinateur et le globe!','Und da sind der Computer und der Globus!'],
 ['Théo','Oui. Et l’étagère, c’est l’étagère de Lucas.','Ja. Und das Regal, das ist das Regal von Lucas.'],
 ['Clara','Et les posters sont partout. C’est trop cool!','Und die Poster sind überall. Das ist total cool!']];
const D2=[
 ['Jade','Pardon, Lucas. C’est le stylo de Noah?','Entschuldigung, Lucas. Ist das der Kuli von Noah?'],
 ['Lucas','Non, c’est le stylo de Karim.','Nein, das ist der Kuli von Karim.'],
 ['Jade','Et la règle?','Und das Lineal?'],
 ['Lucas','La règle, c’est la règle de Samira.','Das Lineal, das ist das Lineal von Samira.'],
 ['Jade','Et l’effaceur? C’est l’effaceur de Clara?','Und der Tintenkiller? Ist das der Tintenkiller von Clara?'],
 ['Lucas','Oui. Et voilà les crayons de couleur de Théo.','Ja. Und da sind die Buntstifte von Théo.'],
 ['Jade','Et le cahier?','Und das Heft?'],
 ['Lucas','Le cahier? Je ne sais pas.','Das Heft? Ich weiß es nicht.']];
const L2=l=>l.map(x=>[x[0],x[1]]);
const ART=['le','la','l’','les'];
const TAB=`<table class="gtab"><tr><th class="h"></th><th class="m">♂ männlich</th><th class="f">♀ weiblich</th><th class="p">Plural</th></tr>
 <tr><td class="rl">vor Konsonant</td><td><span class="big c-m">le</span>${G('le','lit','m')}</td><td><span class="big c-f">la</span>${G('la','chaise','f')}</td><td><span class="big c-p">les</span>${G('les','lits','p')}</td></tr>
 <tr><td class="rl">vor Vokal</td><td><span class="big c-m">l’</span>${G('l’','ordinateur','m')}</td><td><span class="big c-f">l’</span>${G('l’','armoire','f')}</td><td><span class="big c-p">les</span>${G('les‿','armoires','p')}</td></tr></table>`;
/* Nachholbedarf: Geschlecht der Nomen – alle Nomen der Vokabelliste bis „le globe“ (Unité 1 Volet 1 – Unité 2 Volet 1) */
const GN=(()=>{const O=k=>ob(k),E=t=>`<span class="gl-em">${t}</span>`;
 // [Wort, Geschlecht, Deutsch, Bild, Extras]  dt = deutscher Artikel (für die Begründung), warn = Arjens Stolperstein
 const n=(w,g,de,ic,x={})=>Object.assign({w,g,de,ic},x);
 const M=[n('français','m','Französisch (Fach)',E('🇫🇷'),{dt:''}),n('garçon','m','der Junge',E('👦')),n('crayon de couleur','m','der Buntstift',O('crayoncouleur')),n('crayon','m','der Bleistift',O('crayon')),
  n('stylo','m','der Kugelschreiber',O('stylo')),n('cahier','m','das Heft',O('cahier'),{warn:1}),n('papier','m','das Papier',O('papier')),n('classeur','m','der Ordner',O('classeur')),
  n('livre','m','das Buch',O('livre')),n('lit','m','das Bett',O('lit')),n('poster','m','das Poster',O('poster')),n('coin musique','m','die Musikecke',E('🎸🎶')),n('coin','m','die Ecke',E('📐')),
  n('CD','m','die CD',O('cd'),{pl:'les CD'}),n('hamac','m','die Hängematte',O('hamac'),{alt:'trotz h: le, nicht l’',why:'<b>le hamac</b> – trotz h kein l’. Das Wort ist <b>männlich</b>: le hamac.'}),n('globe','m','der Globus',O('globe'))];
 const F=[n('classe','f','die Klasse',E('🏫')),n('sixième','f','die 6. Klasse',E('6️⃣')),n('récréation','f','die Pause',E('🔔'),{warn:1}),n('cour','f','der Schulhof',E('⛹️')),
  n('cinquième','f','die 7. Klasse',E('7️⃣')),n('fille','f','das Mädchen',E('👧')),n('règle','f','das Lineal',O('regle')),n('maison','f','das Haus',O('maison')),n('lampe','f','die Lampe',O('lampe')),
  n('minichaîne','f','die Mini-Stereoanlage',O('minichaine')),n('chaise','f','der Stuhl',O('chaise')),n('chambre','f','das Zimmer',E('🛏️')),n('photo','f','das Foto',O('photo')),n('musique','f','die Musik',E('🎵')),
  n('guitare','f','die Gitarre',O('guitare'),{warn:1}),n('table','f','der Tisch',O('table')),n('B.D.','f','der Comic',O('bd'),{pl:'les B.D.',alt:'auch: la bédé'}),n('collection','f','die Sammlung',E('🗂️')),
  n('figurine','f','die Figur',O('figurine')),n('géo','f','Erdkunde',E('🌍'),{dt:'',alt:'= la géographie'}),n('pierre','f','der Stein',O('pierre'))];
 const L=[n('école','f','die Schule',E('🏫')),n('effaceur','m','der Tintenkiller',O('effaceur')),n('armoire','f','der Schrank',O('armoire')),n('étagère','f','das Regal',O('etagere')),n('ordinateur','m','der Computer',O('ordinateur'))].map(x=>Object.assign(x,{k:'mf'}));
 const P=[n('professeur','m','der Lehrer',E('👨‍🏫'),{ctx:'Monsieur Martel',why:'Monsieur Martel ist ein Mann → <b>le professeur</b>. Bei einer Frau: <b>la professeur</b>.'}),
  n('professeur','f','die Lehrerin',E('👩‍🏫'),{ctx:'Madame Fournier',why:'Madame Fournier ist eine Frau → <b>la professeur</b>. Bei einem Mann: <b>le professeur</b>.'}),
  n('surveillant','m','die Aufsicht (Mann)',E('🧍‍♂️'),{why:'surveillant <b>ohne -e</b> → männlich: <b>le surveillant</b>.'}),
  n('surveillante','f','die Aufsicht (Frau)',E('🧍‍♀️'),{why:'surveillant<b>e</b> mit <b>-e</b> am Ende → weiblich: <b>la surveillante</b>.'}),
  n('élève','m','der Schüler',E('👦'),{k:'mf',ctx:'Théo',why:'<b>l’élève</b> passt für Jungen und Mädchen. Hier ist es Théo, ein Junge → <b>m.</b>'}),
  n('élève','f','die Schülerin',E('👧'),{k:'mf',ctx:'Clara',why:'<b>l’élève</b> passt für Jungen und Mädchen. Hier ist es Clara, ein Mädchen → <b>f.</b>'}),
  n('ami','m','der Freund',E('👦'),{k:'mf',why:'<b>l’ami</b> ohne -e = der Freund → <b>m.</b> Die Freundin ist l’ami<b>e</b>.'}),
  n('amie','f','die Freundin',E('👧'),{k:'mf',why:'l’ami<b>e</b> mit <b>-e</b> = die Freundin → <b>f.</b>'})].map(x=>Object.assign(x,{per:1}));
 const AR={m:'le',f:'la'},GW={m:'männlich',f:'weiblich'},DT={der:'m',die:'f',das:'n'};
 [...M,...F,...L,...P].forEach(x=>{x.k=x.k||'art';x.say=x.k==='mf'?'l’'+x.w:AR[x.g]+' '+x.w;
  if(x.why)return;const d=x.dt!=null?x.dt:x.de.split(' ')[0],dg=DT[d];const W=x.k==='mf'?`<b>l’${x.w}</b> (${x.g}.)`:`<b>${x.say}</b>`;
  let w=x.k==='mf'?`Bei <b>l’</b> hörst und siehst du das Geschlecht nicht – du musst es mitlernen: ${W} ist ${GW[x.g]}.`:`${x.w} ist ${GW[x.g]} → ${W}.`;
  if(dg&&dg!==x.g)w+=` Deutsch hilft nicht: „<b>${x.de}</b>“${dg==='n'?' – im Französischen gibt es kein „das“':''}.`;else if(dg)w+=` Wie im Deutschen: ${x.de}.`;
  if(x.warn)w=`⚠️ Dein Stolperstein! `+w;x.why=w;});
 return {M,F,L,P,ALL:[...M,...F,...L,...P]};})();
const glRow=x=>`<div class="gl-r g-${x.g}${x.warn?' warn':''}" data-g="${x.g}"><span class="gl-ic">${x.ic}</span><span class="gl-b"><span class="gl-fr">${x.k==='mf'?`<b class="gl-ap">l’</b>${x.w} <i class="gl-mf">${x.g}.</i>`:`<b class="gl-a">${x.say.split(' ')[0]}</b> ${x.w}`}</span><span class="gl-de">${x.ctx?x.ctx+' · ':''}${x.de}${x.pl?` · Plural: ${x.pl}`:''}${x.alt?` · ${x.alt}`:''}</span>${x.warn?'<span class="gl-warn">⚠️ Stolperstein</span>':''}</span>${spk(x.say,'','mini')}</div>`;
const GL_HTML=`<div class="genlist" id="lernliste">
 <div class="gl-bar"><button type="button" class="btn small gl-cover">🙈 Abdecken &amp; selbst testen</button><span class="gl-hint">Alle ${GN.ALL.length} Wörter bis „le globe“ · 🔊 = anhören</span></div>
 <div class="gl-mixhint" hidden>Die Artikel sind verdeckt. Sag laut: <b>le</b> oder <b>la</b> (bei l’: m. oder f.)? Dann tippe auf das Wort zum Aufdecken.</div>
 <div class="gl-cols">
  <section class="gl-g gl-m"><h3 class="gl-h"><span class="gl-big">le</span><span>männlich ♂<small>${GN.M.length} Wörter</small></span></h3>${GN.M.map(glRow).join('')}</section>
  <section class="gl-g gl-f"><h3 class="gl-h"><span class="gl-big">la</span><span>weiblich ♀<small>${GN.F.length} Wörter</small></span></h3>${GN.F.map(glRow).join('')}</section>
 </div>
 <section class="gl-g gl-l"><h3 class="gl-h"><span class="gl-big">l’</span><span>Geschlecht mitlernen!<small>${GN.L.length} Wörter · <i class="gl-mf m">m.</i> = männlich, <i class="gl-mf f">f.</i> = weiblich</small></span></h3>${GN.L.map(glRow).join('')}</section>
 <section class="gl-g gl-p"><h3 class="gl-h"><span class="gl-big">👥</span><span>Personen: beide Formen<small>Mann/Junge → männlich · Frau/Mädchen → weiblich · weibliche Form oft mit <b>-e</b>: l’ami → l’ami<b>e</b></small></span></h3>${GN.P.map(glRow).join('')}</section>
 <div class="gl-mix" hidden></div>
</div>`;
const GL_AFTER=`<div class="gl-after"><div><b>🎮 Danach: Spiel zum Festigen</b><span>Im Vokabel-Memory findest du Bild und Wort und tippst dann le / la / l’.</span></div><a class="btn" href="../training/#spiel-memory">🃏 Vokabel-Memory</a><a class="btn ghost" href="../training/#spiel-artikel">🧺 Artikel-Sortierer</a></div>`;
window.CHAPTERS=[
/* 1 */
{id:'entdecken',kind:'Einstieg',icon:'🔎',title:'Entdecken: Voilà ma chambre!',sub:'Théo zeigt Clara sein Zimmer – le, la, l’ oder les?',lv:1,
html:card('Lies mit','📖','<p>Clara besucht Théo. Lies genau: Vor jedem Gegenstand steht ein kleines Wort – der <b>Artikel</b>.</p>'+dlg('La chambre de Théo',D1,{bg:'chambre'}))
 +card('Théos Zimmer','🛏️',`<div class="roomwrap">${ROOM}</div><div class="objrow">${G('le','lit','m')}${G('le','globe','m')}${G('le','poster','m')}${G('la','guitare','f')}${G('la','chaise','f')}${G('la','lampe','f')}${G('l’','ordinateur','m')}${G('l’','étagère','f')}${G('les','posters','p')}</div>`)
 +reveal('🔍 Was fällt dir auf? Wann steht le, la, l’ oder les?',`<ul><li><b class="c-m">le</b> steht vor <b>männlichen</b> Nomen: le lit, le globe.</li><li><b class="c-f">la</b> steht vor <b>weiblichen</b> Nomen: la guitare, la chaise.</li><li><b>l’</b> steht vor einem <b>Vokal</b> (a, e, i, o, u, é …): l’ordinateur, l’étagère.</li><li><b class="c-p">les</b> steht vor allem, was <b>mehrere</b> sind: les posters.</li></ul><p>In dieser App sind männliche Wörter immer <b class="c-m">blau</b>, weibliche <b class="c-f">rot</b> und der Plural <b class="c-p">lila</b>.</p>`),
ex:[
 mul('Tippe alle Wörter an, die im Dialog mit <b>la</b> stehen.',[['guitare',1],['minichaîne',1],['lit',0],['globe',0],['ordinateur',0],['posters',0]],'la guitare, la minichaîne – aber <b>le</b> lit, <b>le</b> globe, <b>l’</b>ordinateur, <b>les</b> posters.'),
 mc('Was bedeutet «Le lit est super!»?',['Das Bett ist super!','Ein Bett ist super!','Die Betten sind super!','Das Zimmer ist super!'],'<i>le lit</i> = das Bett. le ist ein bestimmter Artikel (der, die, das).',{say:'Le lit est super!'}),
 mc('Warum heißt es <b>les</b> posters?',['Weil es mehrere Poster sind.','Weil poster weiblich ist.','Weil poster mit p anfängt.','Weil Théo es so mag.'],'les steht im Plural – bei männlichen <i>und</i> weiblichen Nomen.'),
 mc('Warum heißt es <b>l’</b>ordinateur und nicht „le ordinateur“?',['Weil ordinateur mit einem Vokal anfängt.','Weil ordinateur weiblich ist.','Weil es mehrere Computer sind.','Weil ordinateur ein langes Wort ist.'],'Vor einem Vokal wird le/la zu <b>l’</b>. Das klingt flüssiger: [lɔʁdinatœʁ].'),
]},
/* 2 */
{id:'regel',kind:'Regel',icon:'📐',title:'Die Regel: le, la, l’, les',sub:'männlich, weiblich, vor Vokal, Plural',lv:1,
html:card('Auf einen Blick','📋',TAB+'<p class="legend">Tippe auf 🔊 neben einem Wort, um es zu hören.</p>')
 +merk('⭐ Merkkasten: der bestimmte Artikel',`<ul><li><b class="c-m">le</b> + männliches Nomen: ${G('le','livre','m')} ${G('le','cahier','m')}</li><li><b class="c-f">la</b> + weibliches Nomen: ${G('la','table','f')} ${G('la','photo','f')}</li><li><b>l’</b> + Nomen mit Vokal am Anfang (egal ob m. oder f.): ${G('l’','école','f')} ${G('l’','ami','m')}</li><li><b class="c-p">les</b> + Plural (immer!): ${G('les','livres','p')} ${G('les','photos','p')}</li><li><b>Ausnahme:</b> ${G('le','hamac','m')} – hier gibt es kein l’, obwohl das Wort mit h anfängt.</li></ul>`)
 +card('Deutsch ≠ Französisch','🇩🇪',`<p>Das Geschlecht ist im Französischen oft <b>anders</b> als im Deutschen. Darum: <b>Lerne jedes Nomen mit Artikel!</b></p><table class="t"><tr><th>Deutsch</th><th>Französisch</th></tr>
 <tr><td><b>der</b> Stuhl</td><td>${G('la','chaise','f')}</td></tr><tr><td><b>der</b> Tisch</td><td>${G('la','table','f')}</td></tr><tr><td><b>das</b> Bett</td><td>${G('le','lit','m')}</td></tr>
 <tr><td><b>die</b> CD</td><td>${G('le','CD','m')}</td></tr><tr><td><b>das</b> Foto</td><td>${G('la','photo','f')}</td></tr><tr><td><b>der</b> Comic</td><td>${G('la','B.D.','f')}</td></tr>
 <tr><td><b>der</b> Schrank</td><td>${G('l’','armoire','f')} <small>(f.)</small></td></tr><tr><td><b>das</b> Regal</td><td>${G('l’','étagère','f')} <small>(f.)</small></td></tr><tr><td><b>der</b> Computer</td><td>${G('l’','ordinateur','m')} <small>(m.)</small></td></tr></table>`)
 +tip('<b>Trick für l’-Wörter:</b> Bei <b>l’</b> sieht man nicht, ob das Wort männlich oder weiblich ist. Lerne es zusätzlich mit <b>un / une</b>: l’armoire → <b>une</b> armoire (f.), l’ordinateur → <b>un</b> ordinateur (m.).','🧠'),
ex:[
 seg('le, la oder l’? Wähle den Artikel.',ART,[[ob('lit')+' lit','le'],[ob('chaise')+' chaise','la'],[ob('ordinateur')+' ordinateur','l’'],[ob('lampe')+' lampe','la'],[ob('globe')+' globe','le']],'le lit · la chaise · l’ordinateur · la lampe · le globe.'),
 seg('le, la oder l’? Wähle den Artikel.',ART,[[ob('armoire')+' armoire','l’'],[ob('livre')+' livre','le'],[ob('guitare')+' guitare','la'],[ob('etagere')+' étagère','l’'],[ob('table')+' table','la']],'l’armoire · le livre · la guitare · l’étagère · la table.'),
 seg('le, la, l’ oder les?',ART,[['garçon','le'],['fille','la'],['école','l’'],['posters','les'],['classe','la']],'le garçon · la fille · l’école · les posters · la classe.'),
 seg('le, la, l’ oder les?',ART,[[ob('stylo')+' stylo','le'],[ob('regle')+' règle','la'],[ob('effaceur')+' effaceur','l’'],[ob('cahier')+' cahier','le'],[ob('photo',3)+' photos','les']],'le stylo · la règle · l’effaceur · le cahier · les photos.'),
 mc('Welcher Artikel passt? «… hamac»',['le','l’','la','les'],'Ausnahme: <b>le hamac</b> – kein l’!',{fr:true,say:'le hamac'}),
 mc('Welcher Artikel passt? «… CD» (eine CD)',['le','la','l’','les'],'Achtung: Im Deutschen „die CD“, im Französischen <b>le CD</b> (männlich).',{fr:true,say:'le CD'}),
 mc('Welcher Artikel passt? «… photo» (ein Foto)',['la','le','l’','les'],'Im Deutschen „das Foto“, im Französischen <b>la photo</b> (weiblich).',{fr:true,say:'la photo'}),
 gap('Setze den bestimmten Artikel ein.','Voilà {0} chambre de Théo.',[['la','le','l’','les']],'chambre ist weiblich → la chambre.'),
 gap('Setze den bestimmten Artikel ein.','{0} ordinateur est super.',[['L’','Le','La','Les']],'ordinateur beginnt mit Vokal → L’ordinateur.'),
 wr('Schreibe das Nomen mit bestimmtem Artikel: <b>Schule</b>',['l’école'],'l’école – vor Vokal l’. Achte auf den Akzent é!',{lv:2}),
 wr('Schreibe das Nomen mit bestimmtem Artikel: <b>Stuhl</b>',['la chaise'],'la chaise – im Französischen weiblich!',{lv:2}),
 wr('Schreibe das Nomen mit bestimmtem Artikel: <b>Bett</b>',['le lit'],'le lit – männlich.',{lv:2}),
]},
/* 3 */
{id:'plural',kind:'Regel',icon:'👯',title:'Der Plural: les',sub:'les + Nomen + s – und warum man das s nicht hört',lv:1,
html:card('Aus eins mach viele','🔢',`<div class="bau"><span class="blk b-m">le<small>m.</small></span><span class="op">/</span><span class="blk b-f">la<small>f.</small></span><span class="op">/</span><span class="blk" style="background:#64748b">l’<small>vor Vokal</small></span><span class="op">→</span><span class="blk b-pl">les<small>Plural</small></span></div>
 <div class="objrow"><div class="objc m">${ob('livre')}${G('le','livre','m')}</div><div class="objc p">${ob('livre',3)}${G('les','livres','p')}</div><div class="objc f">${ob('photo')}${G('la','photo','f')}</div><div class="objc p">${ob('photo',3)}${G('les','photos','p')}</div><div class="objc f">${ob('armoire')}${G('l’','armoire','f')}</div><div class="objc p">${ob('armoire',3)}${G('les‿','armoires','p')}</div></div>`)
 +merk('⭐ Merkkasten: der Plural',`<ul><li>Im Plural heißt der Artikel <b>immer les</b> – egal ob männlich oder weiblich.</li><li>Das Nomen bekommt meistens ein <b>-s</b>: la photo → les photos. Dieses s <b>hört man nicht</b>!</li><li>Ohne -s bleiben: ${G('les','CD','p')} ${G('les','B.D.','p')}</li></ul>`),
ex:[
 wr('Setze in den Plural: <b>la fille</b>',['les filles'],'la → les, und ein stummes -s: les filles.'),
 wr('Setze in den Plural: <b>le garçon</b>',['les garçons'],'les garçons – mit ç!'),
 wr('Setze in den Plural: <b>l’élève</b>',['les élèves'],'les‿élèves – mit Liaison [lezelɛv].'),
 wr('Setze in den Plural: <b>le CD</b>',['les CD'],'les CD – ohne s!'),
 wr('Setze in den Plural: <b>la B.D.</b>',['les B.D.','les BD','les bédés','les bédé'],'les B.D. – ohne s!'),
 mc('Welcher Plural ist richtig?',['les élèves','les élève','le élèves','les élévés'],'les + élève + s = les élèves.',{fr:true,lv:2}),
 mc('Wie spricht man «les amis» aus?',['[lezami] – mit Liaison','[leami] – ohne Bindung','[lesami] – mit scharfem s','[lami] – wie l’ami'],'Vor Vokal bindet man: les‿amis [lezami].',{say:'les amis',lv:2}),
]},
/* 4 */
{id:'szenen',kind:'Szenen',icon:'🎭',title:'Szenen: C’est le stylo de Karim',sub:'In der Klasse: Wem gehört was?',lv:2,
html:card('Wem gehört was?','✏️','<p>Nach der Stunde liegen überall Sachen herum. Jade fragt Lucas. Achte auf <b>le, la, l’, les</b> – und auf <span class="fr">de</span> = von.</p>'+dlg('Dans la classe',D2,{bg:'classe'}))
 +merk('⭐ Wann nimmt man den bestimmten Artikel?',`<ul><li>Wenn man <b>eine bestimmte</b> Sache meint: ${F('le stylo de Karim')} (der Kuli von Karim).</li><li>Wenn die Sache <b>schon bekannt</b> ist: ${F('Regarde la guitare!')}</li><li>Bei Fächern und Sprachen: ${F('le français')}</li></ul>`),
ex:[
 dl('Ergänze den Dialog mit le, la, l’ oder les.',[['Jade','C’est {0} règle de Lucas?'],['Samira','Non, c’est {1} règle de Noah.'],['Jade','Et {2} ordinateur?'],['Samira','C’est {3} ordinateur de Monsieur Martel.']],[['la','le','l’'],['la','le','les'],['l’','le','la'],['l’','le','la']],'la règle · la règle · l’ordinateur · l’ordinateur.'),
 mc('Was bedeutet «C’est le cahier de Théo.»?',['Das ist das Heft von Théo.','Das ist ein Heft von Théo.','Das sind die Hefte von Théo.','Théo hat kein Heft.'],'le cahier = das Heft, de = von.',{say:'C’est le cahier de Théo.'}),
]},
/* 5 */
{id:'leicht',kind:'Training ★',icon:'🌱',title:'Training: leicht',sub:'Artikel sicher zuordnen',lv:1,
html:merk('🔁 Kurz wiederholt',TAB+'<p style="margin-top:8px">Und nicht vergessen: <b>le hamac</b> (kein l’), <b>les CD</b> und <b>les B.D.</b> (ohne s).</p>','blue'),
ex:[
 seg('le, la oder l’?',ART,[['coin','le'],['maison','la'],['ami','l’'],['pierre','la'],['papier','le']],'le coin · la maison · l’ami · la pierre · le papier.'),
 seg('le, la oder l’?',ART,[['classeur','le'],['figurine','la'],['étagère','l’'],['collection','la'],['crayon','le']],'le classeur · la figurine · l’étagère · la collection · le crayon.'),
 seg('Singular oder Plural? Welcher Artikel?',ART,[['livres','les'],['musique','la'],['cour','la'],['professeur','le'],['élèves','les']],'les livres · la musique · la cour · le professeur · les élèves.'),
 mt('Was gehört zusammen?',[['le','lit'],['la','chambre'],['l’','armoire'],['les','posters']],'le lit · la chambre · l’armoire · les posters.',{say:[['','le lit, la chambre, l’armoire, les posters']]}),
 mc('Welcher Artikel passt? «… guitare»',['la','le','l’','les'],'la guitare (f.).',{fr:true,say:'la guitare'}),
 mc('Welcher Artikel passt? «… école»',['l’','la','le','les'],'école beginnt mit Vokal → l’école.',{fr:true,say:'l’école'}),
 mc('Welcher Artikel passt? «… figurines»',['les','la','le','l’'],'figurines = Plural → les.',{fr:true,say:'les figurines'}),
 gap('Setze den Artikel ein.','{0} lampe est dans {1} chambre.',[['La','Le','L’'],['la','le','l’']],'La lampe · la chambre – beide weiblich.'),
 gap('Setze den Artikel ein.','{0} élèves sont dans {1} cour.',[['Les','Le','La'],['la','le','les']],'Les élèves (Plural) · la cour (f.).'),
 mc('Was bedeutet «la récréation»?',['die Pause','die Klasse','der Schulhof','die Schule'],'la récréation = die Pause (kurz: la récré).',{say:'la récréation'}),
]},
/* 6 */
{id:'mittel',kind:'Training ★★',icon:'🌿',title:'Training: mittel',sub:'Artikel schreiben, Plural bilden, Sätze ergänzen',lv:2,
html:tip('Jetzt schreibst du selbst. Denk an <b>l’</b> vor Vokal und an das <b>stumme -s</b> im Plural. Akzente nicht vergessen: l’<b>é</b>cole, l’<b>é</b>l<b>è</b>ve, l’<b>é</b>tag<b>è</b>re.','✍️'),
ex:[
 gapw('Schreibe den bestimmten Artikel.','{0} chaise, {1} hamac, {2} étagère, {3} posters',[['la'],['le'],['l’',"l'"],['les']],'la chaise · le hamac · l’étagère · les posters.'),
 gapw('Schreibe den bestimmten Artikel.','{0} ordinateur, {1} table, {2} CD (Plural), {3} garçon',[['l’',"l'"],['la'],['les'],['le']],'l’ordinateur · la table · les CD · le garçon.',{say:false}),
 wr('Schreibe mit bestimmtem Artikel: <b>Regal</b>',['l’étagère'],'l’étagère (f.) – mit é und è!'),
 wr('Schreibe mit bestimmtem Artikel: <b>Computer</b>',['l’ordinateur'],'l’ordinateur (m.).'),
 wr('Schreibe mit bestimmtem Artikel: <b>Fotos</b>',['les photos'],'les photos – mit stummem s.'),
 wr('Setze in den Plural: <b>l’amie</b>',['les amies'],'les‿amies – mit Liaison.'),
 wr('Setze in den Plural: <b>la chaise</b>',['les chaises'],'les chaises.'),
 gap('Ergänze den Text.','Voilà {0} chambre de Clara. {1} lit est super. {2} armoire est dans {3} coin.',[['la','le','l’'],['Le','La','L’'],['L’','La','Le'],['le','la','l’']],'la chambre · Le lit · L’armoire · le coin.'),
 ord('Bilde den Satz.',['Les élèves','sont','dans','la cour','.'],'Les élèves sont dans la cour.'),
 ord('Bilde den Satz.',['Le globe','est','dans','la chambre','de Théo','.'],'Le globe est dans la chambre de Théo.'),
 mc('Welche Reihe ist ganz richtig?',['la chaise, le lit, l’armoire, les CD','le chaise, la lit, l’armoire, les CD','la chaise, le lit, la armoire, les CDs','la chaise, le lit, l’armoire, le CD (Plural)'],'la chaise (f.) · le lit (m.) · l’armoire (Vokal) · les CD (Plural ohne s).',{fr:true,say:'la chaise, le lit, l’armoire, les CD'}),
]},
/* 7 */
{id:'schwer',kind:'Training ★★★',icon:'🌳',title:'Training: schwer',sub:'Übersetzen und ganze Texte – Klassenarbeitsniveau',lv:3,
html:tip('Klassenarbeitsniveau: Du übersetzt mit Artikel, setzt ganze Sätze in den Plural und ergänzt Texte ohne Hilfe. Lies jede Aufgabe genau!','🏋️'),
ex:[
 wr('Übersetze: „das Zimmer von Clara“',['la chambre de Clara'],'la chambre de Clara – de = von.'),
 wr('Übersetze: „der Schulhof“',['la cour'],'la cour – weiblich!'),
 wr('Übersetze: „die Schüler“',['les élèves'],'les élèves.'),
 wr('Übersetze: „Das Bett ist super.“',['Le lit est super.'],'Le lit est super.'),
 wr('Setze den ganzen Satz in den Plural: «La fille est dans la cour.»',['Les filles sont dans la cour.'],'La fille → Les filles, est → sont. «la cour» bleibt (es gibt nur einen Schulhof).'),
 wr('Setze den ganzen Satz in den Plural: «Le garçon est nouveau.»',['Les garçons sont nouveaux.'],'Les garçons sont nouveaux. – nouveau → nouveaux (mit x).'),
 gapw('Ergänze den bestimmten Artikel.','Voilà {0} chambre de Jade. {1} lit est dans {2} coin. Et voilà {3} hamac. {4} hamac est trop cool! Et {5} posters? Ils sont partout. {6} ordinateur est là.',[['la'],['Le'],['le'],['le'],['Le'],['les'],['L’',"L'"]],'la chambre · Le lit · le coin · le hamac · Le hamac · les posters · L’ordinateur.'),
 mt('Deutsch → Französisch: Was gehört zusammen?',[['der Stuhl','la chaise'],['das Regal','l’étagère'],['die CD','le CD'],['das Foto','la photo'],['der Comic','la B.D.']],'Das Geschlecht ist oft anders als im Deutschen!',{say:[['','la chaise, l’étagère, le CD, la photo, la B.D.']]}),
 mc('Welcher Satz ist richtig?',['L’élève est dans la classe.','Le élève est dans la classe.','La élève est dans le classe.','Les élève est dans la classe.'],'L’élève (Vokal) · la classe (f.).',{fr:true}),
]},
/* 8 */
{id:'fehler',kind:'Fehlerdetektiv',icon:'🕵️',title:'Fehlerdetektiv',sub:'Typische Artikel-Fehler finden und verbessern',lv:2,
html:attn(`<table class="t"><tr><th>✗ falsch</th><th>✓ richtig</th><th>Warum?</th></tr>
 <tr><td><s>le chambre</s></td><td>${G('la','chambre','f')}</td><td>chambre ist weiblich</td></tr>
 <tr><td><s>la lit</s></td><td>${G('le','lit','m')}</td><td>lit ist männlich (das Bett)</td></tr>
 <tr><td><s>le école</s></td><td>${G('l’','école','f')}</td><td>vor Vokal → l’</td></tr>
 <tr><td><s>l’hamac</s></td><td>${G('le','hamac','m')}</td><td>Ausnahme!</td></tr>
 <tr><td><s>les poster</s></td><td>${G('les','posters','p')}</td><td>Plural-s nicht vergessen</td></tr>
 <tr><td><s>les CDs</s></td><td>${G('les','CD','p')}</td><td>CD bleibt ohne s</td></tr>
 <tr><td><s>l’ecole</s></td><td>${G('l’','école','f')}</td><td>Akzent é!</td></tr></table>`,'Attention! Diese Fehler passieren oft')
 +tip('<b>Detektiv-Trick:</b> Prüfe bei jedem Nomen drei Dinge: 1. männlich oder weiblich? 2. Vokal am Anfang? 3. eins oder mehrere?','🔍'),
ex:[
 det('Fehlerdetektiv: Finde die Fehler in Claras Text.','Voilà [le|la] chambre de Clara. [La|Le] lit est super. [Le|L’] armoire est dans le coin. [L’hamac|Le hamac] est cool!','la chambre · Le lit · L’armoire · Le hamac.'),
 det('Fehlerdetektiv: Finde die Fehler.','[Le|L’] école est cool. [La|Les] élèves sont dans la cour. Regarde [les poster|les posters] et [les CDs|les CD]!','L’école · Les élèves · les posters · les CD.'),
 det('Fehlerdetektiv: Finde die Fehler.','[Le|La] guitare est dans le coin. [La|L’] ordinateur est super. [Le|La] photo de Karim est là.','La guitare · L’ordinateur · La photo.'),
 mc('Welche Form ist <b>falsch</b>?',['l’hamac','l’armoire','l’élève','l’ordinateur'],'«l’hamac» ist falsch – es heißt <b>le hamac</b>.',{fr:true,say:'le hamac'}),
 mc('Welche Form ist <b>falsch</b>?',['la lit','la table','la lampe','la chaise'],'«la lit» ist falsch – es heißt <b>le lit</b> (männlich).',{fr:true,say:'le lit'}),
 wr('Verbessere: «le chambre»',['la chambre'],'chambre ist weiblich → la chambre.'),
 wr('Verbessere: «la ordinateur»',['l’ordinateur'],'Vor Vokal → l’ordinateur.'),
 wr('Verbessere: «les élève»',['les élèves'],'Im Plural mit -s: les élèves.'),
]},
{id:'geschlecht',kind:'Nachholbedarf',nh:true,extra:true,icon:'⚖️',title:'Nachholbedarf: Geschlecht der Nomen (le / la)',sub:'Alle Nomen bis „le globe“: erst die Lernliste, dann bei jedem Wort le / la (bei l’: m. / f.) tippen',lv:1,c:'#f97316',
 lbl:GN.ALL.length+' Wörter: le / la?',openHtml:true,matTitle:'📋 Lernliste: le (blau) · la (rot) · l’ (m./f.)',introEnd:{label:'📋 Zur Lernliste',act:'#lernliste'},after:GL_AFTER,
 html:GL_HTML,
 ex:[{type:'genus',q:'Männlich oder weiblich? Tippe bei jedem Nomen auf <b class="c-m">le</b> oder <b class="c-f">la</b> – bei l’-Wörtern auf <b class="c-m">m.</b> oder <b class="c-f">f.</b>',items:GN.ALL,lv:1,must:true,
  why:'Für die Punkte zählt dein erster Versuch bei jedem Wort. Die falschen Wörter stehen oben – lies sie in der Lernliste noch einmal nach und spiel danach das Vokabel-Memory.'}]},
];
window.TEST_EX=[
 gapw('Setze den bestimmten Artikel ein (le, la, l’, les).','1. {0} chaise 2. {1} lit 3. {2} armoire 4. {3} posters 5. {4} garçon 6. {5} école 7. {6} hamac 8. {7} B.D. (Plural)',[['la'],['le'],['l’',"l'"],['les'],['le'],['l’',"l'"],['le'],['les']],'la chaise · le lit · l’armoire · les posters · le garçon · l’école · le hamac · les B.D.',{ref:'regel',tag:'Artikel einsetzen',say:false}),
 wr('Setze in den Plural: «l’élève»',['les élèves'],'les élèves.',{ref:'plural',tag:'Plural'}),
 wr('Setze in den Plural: «le CD»',['les CD'],'les CD – ohne s.',{ref:'plural',tag:'Plural'}),
 wr('Übersetze: „Die Lampe ist im Zimmer.“',['La lampe est dans la chambre.'],'La lampe est dans la chambre.',{ref:'schwer',tag:'Übersetzen'}),
 det('Fehlerdetektiv: Finde die 4 Fehler.','Voilà [le|la] classe de sixième A. [Le|Les] élèves sont dans la cour. [La|L’] étagère est dans [la|le] coin.','la classe · Les élèves · L’étagère · le coin.',{ref:'fehler',tag:'Fehler finden'}),
];
/* Pro Durchgang: so viele Aufgaben je Kapitel (Rest = Reserve-Pool); Pflichtaufgaben zu den Heftfehlern */
H.setRun({entdecken:2,regel:3,plural:2,szenen:2,leicht:4,mittel:4,schwer:4,fehler:3,geschlecht:1},{fehler:[0],test:[4]});
/* INTRO */
H.setIntro({
_lesson:{t:'Der bestimmte Artikel: le, la, l’, les',
 was:'Der bestimmte Artikel ist im Deutschen <b>der, die, das</b>. Im Französischen gibt es <b>le, la, l’</b> und im Plural <b>les</b>. Jedes Nomen ist entweder <b>männlich</b> (m.) oder <b>weiblich</b> (f.) – das zeigt der Artikel.',
 warum:'Du brauchst den Artikel in fast jedem Satz – vor allem, wenn du dein Zimmer beschreibst (<i>Le lit est super.</i>). In der Arbeit zählt jeder falsche Artikel als Fehler.',
 schritte:['Ist es <b>eins</b> oder sind es <b>mehrere</b>? Mehrere → immer <b>les</b>.','Bei einem: Ist das Nomen <b>männlich</b> → <b>le</b>, <b>weiblich</b> → <b>la</b>.','Fängt das Nomen mit einem <b>Vokal</b> (a, e, i, o, u, é) an? Dann wird le / la zu <b>l’</b>.'],
 tab:'<table class="cj"><tr><td><b>le</b> + männlich</td><td>le lit, le livre</td></tr><tr><td><b>la</b> + weiblich</td><td>la chaise, la lampe</td></tr><tr><td><b>l’</b> + Vokal</td><td>l’armoire, l’ordinateur</td></tr><tr><td><b>les</b> + Plural</td><td>les posters, les photos</td></tr></table>',
 bsp:[['le lit','das Bett (m.)'],['la chaise','der Stuhl (f.)'],['l’armoire','der Schrank (f., Vokal am Anfang)'],['l’ordinateur','der Computer (m., Vokal am Anfang)'],['les posters','die Poster (Plural)']],
 merk:'le (m.) · la (f.) · l’ vor Vokal · les im Plural',
 fallen:['Das Geschlecht ist oft anders als im Deutschen: <b>la</b> chaise (der Stuhl), <b>le</b> lit (das Bett).','<b>le hamac</b> – trotz h kein l’.','Im Plural bekommt das Nomen ein <b>-s</b>: les poster<b>s</b>. Ausnahme: les CD, les B.D.'],
 check:['Eins oder mehrere?','Männlich oder weiblich? (Lerne jedes Nomen mit Artikel!)','Vokal am Anfang? → l’']},
entdecken:{rule:"Plural → les. Vokal am Anfang → l’. Sonst männlich → le, weiblich → la.",t:'Dialog: Artikel entdecken',
 was:'Théo zeigt Clara sein Zimmer. Vor jedem Gegenstand steht ein kleines Wort – der <b>Artikel</b>. Finde heraus, wann le, la, l’ oder les steht.',
 schritte:['Lies den Dialog (🔊 = Aussprache).','Such alle Artikel (le, la, l’, les).','Überlege: Was haben die Wörter mit le gemeinsam? Und die mit la?'],
 bsp:[['Voilà ma chambre.','Das ist mein Zimmer.','Théo'],['Le lit est super!','Das Bett ist super!','Clara'],['La lampe est cool.','Die Lampe ist cool.','Clara'],['Les posters sont super!','Die Poster sind super!','Clara']],
 merk:'Vor jedem Nomen steht ein Artikel – lerne ihn immer mit!',
 fallen:['Deutsches Geschlecht hilft nicht immer: der Stuhl = <b>la</b> chaise.'],
 check:['Dialog lesen.','Artikel suchen.','Fragen beantworten.']},
regel:{rule:"Plural → les. Vokal am Anfang → l’. Sonst männlich → le, weiblich → la.",t:'Die Regel: le, la, l’, les',
 was:'Hier lernst du die Regel genau: Welcher Artikel passt zu welchem Nomen?',
 schritte:['<b>le</b> steht vor männlichen Nomen: le lit, le livre, le poster.','<b>la</b> steht vor weiblichen Nomen: la chaise, la table, la lampe.','Vor einem Vokal oder stummen h wird le / la zu <b>l’</b>: l’armoire, l’étagère, l’ordinateur.','<b>les</b> steht vor allen Nomen im Plural – egal ob männlich oder weiblich.'],
 bsp:[['le livre','das Buch'],['la table','der Tisch'],['l’étagère','das Regal'],['l’école','die Schule'],['les livres','die Bücher']],
 merk:'le (m.) · la (f.) · l’ vor Vokal · les im Plural',
 fallen:['<b>l’</b> sagt dir nicht, ob ein Nomen männlich oder weiblich ist: l’armoire (f.), l’ordinateur (m.).','le <b>h</b>amac – hier kein l’!'],
 check:['Plural? → les.','Vokal am Anfang? → l’.','Sonst: männlich → le, weiblich → la.']},
plural:{rule:"Im Plural heißt der Artikel immer les, und das Nomen bekommt ein -s (Ausnahme: les CD, les B.D.).",t:'Der Plural: les',
 was:'Wenn es <b>mehrere</b> sind, heißt der Artikel immer <b>les</b>. Das Nomen bekommt meistens ein <b>-s</b>, das man nicht hört.',
 schritte:['Artikel le, la oder l’ wird zu <b>les</b>.','Ans Nomen kommt ein <b>-s</b>: le livre → les livre<b>s</b>.','Vor einem Vokal spricht man das s von les wie [z]: les‿armoires.'],
 bsp:[['les livres','die Bücher'],['les photos','die Fotos'],['les armoires','die Schränke (mit Bindung [z])'],['les CD','die CDs (ohne s!)'],['Voilà les élèves. Et là, c’est Jade: c’est l’élève de Madame Fournier.','Eine Person aus der Gruppe → Singular: l’élève']],
 merk:'Plural: les + Nomen mit -s (Ausnahme: les CD, les B.D.)',
 fallen:['Das -s hört man nicht – aber du musst es schreiben!','<b>les CD</b>, <b>les B.D.</b> – ohne -s.'],
 check:['Artikel → les.','-s ans Nomen.','Ausnahme CD / B.D. beachten.']},
szenen:{rule:"Plural → les. Vokal am Anfang → l’. Sonst männlich → le, weiblich → la.",t:'Szenen: Wem gehört was?',
 was:'Jade und Lucas räumen die Klasse auf. Du liest, wem welche Sachen gehören: <i>C’est le stylo de Noah.</i> (Das ist der Kuli von Noah.)',
 schritte:['Lies das Gespräch.','Achte auf den Artikel vor jedem Gegenstand.','<b>de</b> + Name = „von“: le stylo de Noah = Noahs Kuli.'],
 bsp:[['C’est le stylo de Noah?','Ist das der Kuli von Noah?','Jade'],['Non, c’est le stylo de Karim.','Nein, das ist der Kuli von Karim.','Lucas'],['C’est la règle de Clara.','Das ist das Lineal von Clara.','Lucas'],['Voilà les crayons de Jade.','Da sind die Stifte von Jade.','Lucas']],
 merk:'le / la / l’ / les + Sache + de + Name = die Sache von …',
 fallen:['<b>la</b> règle – im Deutschen „das Lineal“.','<b>l’</b>effaceur (m.) – Vokal am Anfang.'],
 check:['Gegenstand erkennen.','Artikel bestimmen.','Besitzer finden.']},
leicht:{rule:"Plural → les. Vokal am Anfang → l’. Sonst männlich → le, weiblich → la.",t:'Training ★: Artikel wählen',
 was:'Wähle zu jedem Nomen den passenden Artikel. Denk an die drei Fragen.',
 schritte:['Plural? → les.','Vokal am Anfang? → l’.','Sonst le (m.) oder la (f.).'],
 bsp:[['le cahier','das Heft'],['la règle','das Lineal'],['l’armoire','der Schrank'],['les stylos','die Kulis']],
 merk:'le (m.) · la (f.) · l’ vor Vokal · les im Plural',
 fallen:['le hamac (kein l’).','les CD, les B.D. (ohne s).'],
 check:['Die drei Fragen stellen.','Artikel antippen.','Erklärung lesen, wenn es falsch war.']},
mittel:{rule:"Plural → les. Vokal am Anfang → l’. Sonst männlich → le, weiblich → la.",t:'Training ★★: Artikel selbst schreiben',
 was:'Jetzt schreibst du die Artikel selbst – und manchmal auch das Nomen. Achte auf l’ und auf das Plural-s.',
 schritte:['Artikel bestimmen.','Bei l’ den Apostroph ’ setzen (Knopf unter dem Feld).','Akzente: l’<b>é</b>cole, l’<b>é</b>tag<b>è</b>re, l’<b>é</b>l<b>è</b>ve.'],
 bsp:[['l’école','die Schule'],['l’élève','der Schüler / die Schülerin'],['l’étagère','das Regal'],['les photos','die Fotos']],
 merk:'Vor Vokal: l’ – mit Apostroph und ohne Leerzeichen.',
 fallen:['„le école“ ✗ → <b>l’école</b>.','Akzente bei école, élève, étagère nicht vergessen.'],
 check:['Artikel schreiben.','Apostroph und Akzente prüfen.','Plural-s prüfen.']},
schwer:{rule:"Plural: Artikel les + Nomen mit -s + Verb im Plural (le lit est → les lits sont).",t:'Training ★★★: übersetzen und Plural',
 was:'Klassenarbeitsniveau: Übersetze mit Artikel und setze ganze Sätze in den Plural.',
 schritte:['Nomen finden, Artikel bestimmen.','Im Plural: Artikel → les, Nomen + s, Verb anpassen (est → sont).','Satz noch einmal ganz lesen.'],
 bsp:[['Le lit est super.','Das Bett ist super.'],['Les lits sont super.','Die Betten sind super. (Plural)'],['L’ordinateur est là.','Der Computer ist da.'],['Les ordinateurs sont là.','Die Computer sind da.']],
 merk:'Plural = Artikel les + Nomen-s + Verb im Plural (est → sont).',
 fallen:['Im Plural auch das Verb ändern: le lit <b>est</b> → les lits <b>sont</b>.'],
 check:['Artikel.','Nomen.','Verb.']},
fehler:{rule:"Plural → les. Vokal am Anfang → l’. Sonst männlich → le, weiblich → la.",t:'Fehlerdetektiv: Artikel-Fehler',
 was:'Finde die typischen Artikel-Fehler in den Sätzen.',
 schritte:['Bei jedem Nomen den Artikel prüfen.','Passt das Geschlecht? Vokal? Plural?','Fehler antippen.'],
 bsp:[['la chambre','nicht: <s>le chambre</s> – chambre ist weiblich'],['le lit','nicht: <s>la lit</s> – lit ist männlich'],['l’école','nicht: <s>le école</s> – Vokal → l’'],['les posters','nicht: <s>les poster</s> – Plural-s']],
 merk:'Bei jedem Nomen: Geschlecht? Vokal? Plural?',
 fallen:['le hamac – hier ist l’ falsch.'],
 check:['Lesen.','Prüfen.','Antippen.']},
geschlecht:{t:'Geschlecht der Nomen',rule:'Blau = le (männlich) · Rot = la (weiblich) · bei l’ das Geschlecht mitlernen',
 vis:`<div class="gi-vis"><span class="gi-c g-m">${ob('lit')}<span><b>le</b> lit</span><small>♂ männlich</small></span><span class="gi-c g-f">${ob('chaise')}<span><b>la</b> chaise</span><small>♀ weiblich</small></span></div>`,
 was:'Jedes Nomen hat ein Geschlecht. <b class="c-m">Blau = le</b> (männlich), <b class="c-f">Rot = la</b> (weiblich). Lerne das Wort <b>immer mit Artikel</b>.',
 merk:'Bei <b>l’</b> siehst du das Geschlecht nicht: <b>l’armoire</b> <i class="gl-mf f">f.</i>, <b>l’ordinateur</b> <i class="gl-mf m">m.</i> – das musst du mitlernen.',
 fallen:[['le chaise','la chaise','Deutsch hilft nicht: „<b>der</b> Stuhl“, aber <b>la chaise</b>.']]}
});
(function(){const W=window,V=window.V;
/* Bildliche Erklärungen (feste Vorlage) – le, la, l’, les */
H.patchIntro({
_lesson:{tab:'',vis:V.artSet([['lit','le','lit'],['chaise','la','chaise'],['armoire','l’','armoire'],['livre','les','livres']]),
 was:'Vor jedem Nomen steht ein Artikel: <b>le</b>, <b>la</b>, <b>l’</b> oder <b>les</b> (= der, die, das).',
 warumVis:'<div class="aset">'+V.obj('lit','le','lit')+' <span class="big-ic">≠</span> '+V.obj('chaise','la','chaise')+'</div>',
 warum:'Jedes Nomen ist männlich oder weiblich – oft anders als im Deutschen (<i>der</i> Stuhl = <b>la</b> chaise).',
 schritte:[['<span class="big-ic">👥?</span>','Mehrere? → '+V.art('les')],['<span class="big-ic">🅰️?</span>','Vokal am Anfang? → '+V.art('l’')],['<span class="big-ic">♂ / ♀</span>','männlich → '+V.art('le')+' · weiblich → '+V.art('la')]],
 merk:'le (m.) · la (f.) · l’ vor Vokal · les im Plural',
 fallen:[['le ordinateur','l’ordinateur','Vokal → <b>l’</b>.'],['le chaise','la chaise','chaise ist weiblich.'],['les livre','les livres','Plural: -s ans Nomen.']]},
entdecken:{vis:'<div class="aset">'+V.who('Théo')+'</div>'+V.artSet([['lit','le','lit'],['lampe','la','lampe'],['ordinateur','l’','ordinateur'],['poster','les','posters']]),
 was:'Théo zeigt sein Zimmer. Vor jeder Sache steht ein <b>Artikel</b>.',
 warum:'Am Artikel siehst du: männlich, weiblich, Vokal oder Plural.',
 schritte:[['<span class="big-ic">📖</span>','Dialog lesen'],[V.art('le')+' '+V.art('la')+' '+V.art('l’')+' '+V.art('les'),'Artikel suchen'],['<span class="big-ic">🎨</span>','Farbe merken: blau m. · rot f. · lila Plural']],
 fallen:[['la lit','le lit','lit ist männlich – Artikel immer mitlernen.']]},
regel:{vis:'<div class="rulefl">'+V.b('mehrere?','x')+' → '+V.art('les')+'<br>'+V.b('Vokal?','x')+' → '+V.art('l’')+'<br>'+V.b('m. / f.?','x')+' → '+V.art('le')+' / '+V.art('la')+'</div>',
 was:'Drei Fragen – immer in dieser Reihenfolge.',
 warumVis:V.elision('le','ordinateur','ordinateur'),
 warum:'Vor einem Vokal fällt e / a weg – so spricht es sich leichter.',
 schritte:[['<span class="big-ic">👥</span>','Mehrere? → les'],['<span class="big-ic">🅰️</span>','Vokal (a, e, i, o, u, h)? → l’'],['<span class="big-ic">♂♀</span>','sonst: le (m.) oder la (f.)']],
 fallen:[['la armoire','l’armoire','Vokal → <b>l’</b>, egal ob m. oder f.'],['l’ chaise','la chaise','l’ nur vor Vokal.'],['l’hamac','le hamac','Ausnahme: <b>le hamac</b> – trotz h kein l’.']]},
plural:{vis:'<div class="aset">'+V.obj('livre','le','livre',{n:1})+' <span class="big-ic">→</span> '+V.obj('livre','les','livres')+'</div>',
 was:'Mehrere → immer <b>les</b>, und das Nomen bekommt ein stummes <b>-s</b>.',
 warum:'Das -s hört man nicht – aber man schreibt es.',
 schritte:[[V.art('le')+' / '+V.art('la')+' / '+V.art('l’'),'wird zu '+V.art('les')],['<span class="big-ic">+s</span>','Nomen mit -s'],[V.obj('cd','les','CD',{say:false}),'Ausnahme: les CD, les B.D.'],[V.fig('mm'),'auch Wörter wie „neu“ / „Freund“: nouveau → nouveau<b>x</b>, l’amie → les amie<b>s</b>']],
 fallen:[['les poster','les posters','-s nicht vergessen.'],['Jade? C’est les élève.','C’est l’élève.','👤 Eine Person → Singular: <b>l’</b>élève, <b>la</b> fille (ohne -s).'],['Samira? C’est l’ami de Noah.','C’est l’amie de Noah.','👧 Mädchen → l’ami<b>e</b>.'],['Les garçons sont nouveau.','Les garçons sont nouveaux.','Mehrere → auch <b>nouveaux</b> (mit x).']]},
szenen:{vis:V.train('C’/s|est/v|le stylo de Noah./r',{labels:true})+'<div class="aset">'+V.obj('stylo','le','stylo')+V.who('Noah')+'</div>',
 was:'Wem gehört was? <i>C’est le stylo de Noah.</i>',
 warum:'Sache + <b>de</b> + Name = die Sache von …',
 schritte:[[V.obj('stylo','le','stylo',{say:false}),'Sache mit Artikel'],[V.b('de','r'),'„von“'],[V.who('Noah'),'Name']],
 fallen:[['C’est Noah stylo.','C’est le stylo de Noah.','Erst die Sache, dann <b>de</b> + Name.']]},
leicht:{vis:V.artSet([['table','la','table'],['globe','le','globe'],['etagere','l’','étagère'],['cahier','les','cahiers']]),
 was:'Wähle zu jedem Nomen den Artikel.',
 warum:'So lernst du jedes Nomen mit seinem Artikel.',
 schritte:[['<span class="big-ic">👥</span>','mehrere? → les'],['<span class="big-ic">🅰️</span>','Vokal? → l’'],['<span class="big-ic">♂♀</span>','m. → le · f. → la']],
 fallen:[['le table','la table','table ist weiblich.']]},
mittel:{vis:V.elision('la','étagère','etagere'),
 was:'Du schreibst die Artikel selbst – achte auf l’ und das Plural-s.',
 warum:'In der Arbeit zählt jeder Apostroph.',
 schritte:[['<span class="big-ic">🅰️</span>','Vokal? → l’ ohne Leerzeichen'],['<span class="big-ic">+s</span>','Plural-s'],['<span class="big-ic">✍️</span>','Artikel + Nomen schreiben']],
 fallen:[['l’ étagère','l’étagère','Kein Leerzeichen nach l’.'],['les règle','les règles','Plural-s.']]},
schwer:{vis:V.vs('Le livre/s|sont/v|là./r','Les livres/s|sont/v|là./r'),
 was:'Übersetzen und ganze Sätze in den Plural setzen.',
 warum:'Im Plural ändert sich alles: Artikel, Nomen und Verb.',
 schritte:[[V.art('les'),'Artikel → les'],['<span class="big-ic">+s</span>','Nomen + s'],[V.b('sont','v'),'est → sont']],
 merk:'Plural = les + Nomen-s + sont',
 fallen:[['Le lit est là. → Les lits est là.','Les lits sont là.','Auch das Verb in den Plural.']]},
fehler:{vis:V.vs('le/r|ordinateur/r','l’ordinateur/r'),
 was:'Finde typische Artikel-Fehler.',
 warum:'Wer Fehler sieht, macht sie seltener.',
 schritte:[['<span class="big-ic">♂♀</span>','Geschlecht?'],['<span class="big-ic">🅰️</span>','Vokal?'],['<span class="big-ic">👥</span>','Plural?']],
 fallen:[['la professeur (Monsieur Martel)','le professeur','Ein Mann → <b>le</b>.']]}
});

})();

})();
window.HUBCAP("artikel-bestimmt");
(function(){
/* Lektion: Der unbestimmte Artikel un, une, des */
const {F,G,conj,dlg,merk,attn,tip,hoer,card,reveal,tabs,track,steps,grp,ob,room,spk,spkLines}=H;
const {mc,pick,gap,gapw,ord,wr,mt,dl,clk,mark,mul,seg,tf,det}=X;
window.LESSON={slug:'artikel-unbestimmt',title:'Der unbestimmte Artikel',fr:'un · une · des',icon:'🎁',color:'#c026d3',testN:18,
 intro:'<b class="c-m">un</b> lit, <b class="c-f">une</b> chaise, <b class="c-p">des</b> livres – mit dem unbestimmten Artikel sagst du, <b>was es gibt</b>. Du brauchst ihn vor allem für <span class="fr">Il y a …</span> und für die Beschreibung deines Zimmers.'};
room('noah','La chambre de Noah',[
 ['poster',20,14,46,'des posters',2],['armoire',330,100,68,'une armoire'],['hamac',4,92,96,'un hamac'],['lit',110,120,96,'un lit'],
 ['table',226,112,78,'une table'],['ordinateur',232,78,42,'un ordinateur'],['chaise',282,128,50,'une chaise'],['figurine',268,90,26,'des figurines',3],
 ['livre',184,178,36,'des livres',3],['guitare',190,26,48,'une guitare'],['lampe',252,166,44,'une lampe'],['cd',304,190,26,'des CD',3]],{wx:110});
const D1=[
 ['Yasmine','Salut, Noah! Qu’est-ce qu’il y a dans ta chambre?','Hallo, Noah! Was gibt es in deinem Zimmer?'],
 ['Noah','Dans ma chambre, il y a un lit, une table et une chaise.','In meinem Zimmer gibt es ein Bett, einen Tisch und einen Stuhl.'],
 ['Yasmine','Il y a aussi un ordinateur?','Gibt es auch einen Computer?'],
 ['Noah','Oui, il y a un ordinateur. Et il y a des livres et des posters.','Ja, es gibt einen Computer. Und es gibt Bücher und Poster.'],
 ['Yasmine','Et une guitare?','Und eine Gitarre?'],
 ['Noah','Oui, il y a une guitare. Et il y a un hamac!','Ja, es gibt eine Gitarre. Und es gibt eine Hängematte!'],
 ['Yasmine','Un hamac? C’est trop cool!','Eine Hängematte? Das ist total cool!']];
const D2=[
 ['Martel','Bonjour! Voilà la classe de sixième A.','Guten Tag! Das ist die Klasse 6A.'],
 ['Martel','Dans la classe, il y a des tables et des chaises.','In der Klasse gibt es Tische und Stühle.'],
 ['Martel','Il y a aussi un ordinateur et un globe.','Es gibt auch einen Computer und einen Globus.'],
 ['Martel','Et là, il y a une étagère. Dans l’étagère, il y a des livres et des B.D.','Und da gibt es ein Regal. Im Regal gibt es Bücher und Comics.']];
const L2=l=>l.map(x=>[x[0],x[1]]);
const ART=['un','une','des'];
const TAB=`<table class="gtab"><tr><th class="h"></th><th class="m">♂ männlich</th><th class="f">♀ weiblich</th><th class="p">Plural</th></tr>
 <tr><td class="rl">vor Konsonant</td><td><span class="big c-m">un</span>${G('un','lit','m')}</td><td><span class="big c-f">une</span>${G('une','chaise','f')}</td><td><span class="big c-p">des</span>${G('des','lits','p')}</td></tr>
 <tr><td class="rl">vor Vokal</td><td><span class="big c-m">un</span>${G('un‿','ordinateur','m')}</td><td><span class="big c-f">une</span>${G('une','armoire','f')}</td><td><span class="big c-p">des</span>${G('des‿','armoires','p')}</td></tr>
 <tr><td class="rl">Deutsch</td><td>ein</td><td>eine</td><td>– (wird nicht übersetzt)</td></tr></table>`;
const LEUN=`<table class="gtab"><tr><th class="h">bestimmt</th><th class="h"></th><th class="h">unbestimmt</th></tr>
 <tr><td>${G('le','lit','m')}</td><td>→</td><td>${G('un','lit','m')}</td></tr><tr><td>${G('la','lampe','f')}</td><td>→</td><td>${G('une','lampe','f')}</td></tr>
 <tr><td>${G('l’','ordinateur','m')}</td><td>→</td><td>${G('un','ordinateur','m')}</td></tr><tr><td>${G('l’','armoire','f')}</td><td>→</td><td>${G('une','armoire','f')}</td></tr>
 <tr><td>${G('les','livres','p')}</td><td>→</td><td>${G('des','livres','p')}</td></tr></table>`;
window.CHAPTERS=[
/* 1 */
{id:'entdecken',kind:'Einstieg',icon:'🔎',title:'Entdecken: Qu’est-ce qu’il y a?',sub:'Noah erzählt Yasmine von seinem Zimmer',lv:1,
html:card('Lies mit','📖','<p>Yasmine ist neugierig: Was gibt es in Noahs Zimmer? Achte auf die kleinen Wörter vor den Sachen.</p>'+dlg('Au téléphone',D1,{bg:'maison'}))
 +card('Noahs Zimmer','🛏️',`<div class="roomwrap">${ROOMS.noah.svg}</div><p class="legend">Im Zimmer gibt es: ${G('un','lit','m')} ${G('une','table','f')} ${G('une','chaise','f')} ${G('un','ordinateur','m')} ${G('des','livres','p')} ${G('des','posters','p')} ${G('une','guitare','f')} ${G('un','hamac','m')}</p>`)
 +reveal('🔍 Was fällt dir auf? Was bedeuten un, une und des?',`<ul><li><b class="c-m">un</b> = <b>ein</b> – vor männlichen Nomen: un lit, un ordinateur.</li><li><b class="c-f">une</b> = <b>eine</b> – vor weiblichen Nomen: une table, une chaise.</li><li><b class="c-p">des</b> = Plural – das übersetzt man <b>nicht</b>: des livres = Bücher.</li><li><span class="fr">il y a</span> = es gibt. <span class="fr">Qu’est-ce qu’il y a?</span> = Was gibt es?</li></ul>`),
ex:[
 mc('Was bedeutet «Il y a un ordinateur.»?',['Es gibt einen Computer.','Das ist der Computer.','Da ist der Computer von Noah.','Es gibt Computer.'],'il y a = es gibt · un ordinateur = einen Computer.',{say:'Il y a un ordinateur.'}),
 mc('Was bedeutet «Il y a des livres.»?',['Es gibt Bücher.','Es gibt die Bücher.','Es gibt ein Buch.','Das sind Bücher von Noah.'],'des wird nicht übersetzt: des livres = Bücher.',{say:'Il y a des livres.'}),
 mc('Was fragt Yasmine mit «Qu’est-ce qu’il y a dans ta chambre?»',['Was gibt es in deinem Zimmer?','Wo ist dein Zimmer?','Wie ist dein Zimmer?','Wer ist in deinem Zimmer?'],'Qu’est-ce qu’il y a …? = Was gibt es …?',{say:'Qu’est-ce qu’il y a dans ta chambre?'}),
 seg('un oder une? Schau auf die Farbe!',['un','une'],[[`<span class="c-m">lit</span>`,'un'],[`<span class="c-f">table</span>`,'une'],[`<span class="c-f">chaise</span>`,'une'],[`<span class="c-m">ordinateur</span>`,'un']],'Blau = männlich → un · Rot = weiblich → une.'),
]},
/* 2 */
{id:'regel',kind:'Regel',icon:'📐',title:'Die Regel: un, une, des',sub:'ein, eine – und der Plural ohne Übersetzung',lv:1,
html:card('Auf einen Blick','📋',TAB)
 +merk('⭐ Merkkasten: der unbestimmte Artikel',`<ul><li><b class="c-m">un</b> + männliches Nomen: ${G('un','cahier','m')} ${G('un','stylo','m')}</li><li><b class="c-f">une</b> + weibliches Nomen: ${G('une','règle','f')} ${G('une','photo','f')}</li><li><b class="c-p">des</b> + Plural (m. und f.): ${G('des','crayons','p')} ${G('des','photos','p')}</li><li><b>Kein Apostroph!</b> Anders als bei le/la wird un/une vor Vokal <b>nicht</b> verkürzt: un ordinateur, une armoire.</li><li><b>des</b> übersetzt man nicht: ${F('Il y a des posters.')} = Es gibt Poster.</li></ul>`)
 +hoer(`<ul><li>${F('un')} [œ̃] klingt nasal – das n spricht man nicht.</li><li>${F('une')} [yn] – hier hörst du das <b>n</b>! (u wie „ü“)</li><li>${F('des')} [de] – wie „deh“.</li><li>Vor Vokal wird gebunden: ${F('un‿ordinateur')} [œ̃nɔʁdinatœʁ] · ${F('des‿armoires')} [dezaʁmwaʁ] · ${F('une‿étagère')} [ynetaʒɛʁ]</li></ul>`)
 +card('Il y a … – es gibt …','🏠',`<p>Nach <span class="fr">il y a</span> steht meistens <b>un, une</b> oder <b>des</b>:</p><p>${F('Dans ma chambre, il y a un lit, une table et des posters.')}</p><p>Und die Frage dazu: ${F('Qu’est-ce qu’il y a dans ta chambre?')}</p>`),
ex:[
 seg('un, une oder des?',ART,[[ob('lit')+' lit','un'],[ob('lampe')+' lampe','une'],[ob('livre',3)+' livres','des'],[ob('ordinateur')+' ordinateur','un'],[ob('armoire')+' armoire','une']],'un lit · une lampe · des livres · un ordinateur · une armoire.'),
 seg('un, une oder des?',ART,[[ob('poster')+' poster','un'],[ob('photo',3)+' photos','des'],[ob('etagere')+' étagère','une'],[ob('cahier')+' cahier','un'],[ob('figurine',3)+' figurines','des']],'un poster · des photos · une étagère · un cahier · des figurines.'),
 seg('un, une oder des?',ART,[[ob('guitare')+' guitare','une'],[ob('globe')+' globe','un'],[ob('cd',3)+' CD','des'],[ob('minichaine')+' minichaîne','une'],[ob('hamac')+' hamac','un']],'une guitare · un globe · des CD · une minichaîne · un hamac.'),
 mc('Was ist richtig?',['un ordinateur','un’ordinateur','une ordinateur','l’un ordinateur'],'Kein Apostroph bei un: <b>un ordinateur</b> (gebunden gesprochen: [œ̃nɔʁdinatœʁ]).',{fr:true}),
 mc('Was ist richtig?',['une armoire','un armoire','un’armoire','une’armoire'],'armoire ist weiblich → <b>une armoire</b>, ohne Apostroph.',{fr:true}),
 mc('Wie übersetzt du «des» in «Il y a des CD.»?',['gar nicht: Es gibt CDs.','mit „die“: Es gibt die CDs.','mit „ein“: Es gibt eine CD.','mit „von“: Es gibt von CDs.'],'des wird nicht übersetzt.',{say:'Il y a des CD.'}),
 gap('Setze un, une oder des ein.','Il y a {0} chaise et {1} lit.',[['une','un','des'],['un','une','des']],'une chaise (f.) · un lit (m.).'),
 gap('Setze un, une oder des ein.','Il y a {0} photos et {1} poster.',[['des','une','un'],['un','une','des']],'des photos (Pl.) · un poster (m.).'),
 wr('Schreibe mit unbestimmtem Artikel: <b>ein Buch</b>',['un livre'],'un livre (m.).'),
 wr('Schreibe mit unbestimmtem Artikel: <b>ein Regal</b>',['une étagère'],'une étagère (f.) – mit é und è!',{lv:2}),
 wr('Schreibe mit unbestimmtem Artikel: <b>Bücher</b> (mehrere)',['des livres'],'des livres – des wird im Deutschen nicht übersetzt.',{lv:2}),
]},
/* 3 */
{id:'le-un',kind:'Regel',icon:'⚖️',title:'le oder un? bestimmt oder unbestimmt?',sub:'Wann sagt man „der“ und wann „ein“?',lv:2,
html:card('Zuerst un – dann le','💡',`<p>Wenn du etwas <b>zum ersten Mal</b> nennst, nimmst du <b>un / une / des</b>. Wenn klar ist, <b>welche</b> Sache gemeint ist, nimmst du <b>le / la / l’ / les</b>:</p>
 <div class="dlg" style="margin-top:6px"><div class="row"><div class="av">${CHARS['Noah']}<span>Noah</span></div><div class="bub"><span class="tx">Il y a <span class="c-m">un</span> hamac. <span class="c-m">Le</span> hamac est super!<span class="deu">Es gibt eine Hängematte. Die Hängematte ist super!</span></span>${spk('Il y a un hamac. Le hamac est super!','Noah')}</div></div>
 <div class="row r"><div class="av">${CHARS['Jade']}<span>Jade</span></div><div class="bub"><span class="tx">Il y a <span class="c-f">une</span> étagère. Dans <span class="c-f">l’</span>étagère, il y a <span class="c-p">des</span> B.D.<span class="deu">Es gibt ein Regal. Im Regal gibt es Comics.</span></span>${spk('Il y a une étagère. Dans l’étagère, il y a des B.D.','Jade')}</div></div></div>`)
 +card('Umwandeln: bestimmt → unbestimmt','🔁',LEUN)
 +merk('⭐ Merkkasten',`<ul><li><span class="fr">il y a</span> + <b>un / une / des</b> (etwas Neues)</li><li><span class="fr">voilà</span>, <span class="fr">regarde</span>, <span class="fr">c’est … de …</span> + oft <b>le / la / les</b> (etwas Bestimmtes): ${F('Regarde le globe!')} ${F('C’est la guitare de Théo.')}</li><li>Der Trick für <b>l’</b>-Wörter: Mit un/une siehst du das Geschlecht: l’étagère → <b>une</b> étagère.</li></ul>`),
ex:[
 gap('Bestimmt oder unbestimmt?','Il y a {0} lit. {1} lit est super.',[['un','le'],['Le','Un']],'Erst nennen: un lit. Dann ist er bekannt: Le lit.'),
 gap('Bestimmt oder unbestimmt?','Dans ma chambre, il y a {0} guitare. {1} guitare est cool.',[['une','la'],['La','Une']],'une guitare – dann la guitare.'),
 gap('Bestimmt oder unbestimmt?','Il y a {0} posters. {1} posters sont partout.',[['des','les'],['Les','Des']],'des posters – dann les posters.'),
 seg('Wandle um: bestimmt → unbestimmt',ART,[['le livre →','un'],['la photo →','une'],['l’ordinateur →','un'],['l’étagère →','une'],['les CD →','des']],'le → un · la → une · l’ → un oder une (je nach Geschlecht!) · les → des.'),
 wr('Wandle um: <b>l’armoire</b> → unbestimmter Artikel',['une armoire'],'armoire ist weiblich → une armoire.'),
 wr('Wandle um: <b>l’effaceur</b> → unbestimmter Artikel',['un effaceur'],'effaceur ist männlich → un effaceur.'),
 wr('Wandle um: <b>les chaises</b> → unbestimmter Artikel',['des chaises'],'les → des.'),
 wr('Wandle um: <b>l’ami</b> → unbestimmter Artikel',['un ami'],'l’ami (der Freund) → un ami.'),
 mc('Welcher Satz passt am besten zum ersten Mal Nennen?',['Dans ma chambre, il y a une lampe.','Dans ma chambre, il y a la lampe.','Dans ma chambre, il y a lampe.','Dans ma chambre, il y a les lampe.'],'Nach il y a steht meist un/une/des: il y a une lampe.',{fr:true}),
 mc('«Regarde … globe de Théo!» – Welcher Artikel?',['le','un','une','des'],'Ein bestimmter Globus (der von Théo) → le globe.',{fr:true,say:'Regarde le globe de Théo!'}),
]},
/* 4 */
{id:'szenen',kind:'Szenen',icon:'🎭',title:'Szenen: Was gibt es in der Klasse?',sub:'un, une, des im Klassenzimmer',lv:2,
html:card('In der Klasse','🏫','<p>Monsieur Martel stellt das Klassenzimmer vor. Welche Sachen gibt es?</p>'+dlg('Dans la classe',D2,{bg:'classe'})),
ex:[
 dl('Ergänze den Dialog mit un, une oder des.',[['Samira','Qu’est-ce qu’il y a dans ta chambre, Léo?'],['Léo','Il y a {0} lit, {1} table et {2} posters.'],['Samira','Il y a aussi {3} ordinateur?'],['Léo','Oui. Et il y a {4} étagère.']],[['un','une','des'],['une','un','des'],['des','un','une'],['un','une','des'],['une','un','des']],'un lit · une table · des posters · un ordinateur · une étagère.'),
]},
/* 5 */
{id:'leicht',kind:'Training ★',icon:'🌱',title:'Training: leicht',sub:'un, une, des sicher zuordnen',lv:1,
html:merk('🔁 Kurz wiederholt',TAB,'blue'),
ex:[
 seg('un, une oder des?',ART,[['classeur','un'],['règle','une'],['crayons','des'],['effaceur','un'],['photo','une']],'un classeur · une règle · des crayons · un effaceur · une photo.'),
 seg('un, une oder des?',ART,[['garçon','un'],['fille','une'],['élèves','des'],['école','une'],['ami','un']],'un garçon · une fille · des élèves · une école · un ami.'),
 mt('Was gehört zusammen?',[['un','hamac'],['une','minichaîne'],['des','B.D.'],['une','collection']],'un hamac · une minichaîne · des B.D. · une collection.',{say:[['','un hamac, une minichaîne, des B.D., une collection']]}),
 mc('«Il y a … table.»',['une','un','des'],'table ist weiblich → une table.',{fr:true,say:'Il y a une table.'}),
 mc('«Il y a … CD.» (mehrere)',['des','un','une'],'Plural → des CD.',{fr:true,say:'Il y a des CD.'}),
 mc('«Il y a … globe.»',['un','une','des'],'globe ist männlich → un globe.',{fr:true,say:'Il y a un globe.'}),
 gap('Setze ein.','Dans ma chambre, il y a {0} lampe et {1} poster.',[['une','un','des'],['un','une','des']],'une lampe · un poster.'),
 gap('Setze ein.','Il y a {0} livres et {1} ordinateur.',[['des','un','une'],['un','une','des']],'des livres · un ordinateur.'),
 mc('Was bedeutet «Il y a une pierre.»?',['Es gibt einen Stein.','Es gibt Steine.','Da ist der Stein.','Es gibt eine Pierre.'],'une pierre = ein Stein (im Französischen weiblich).',{say:'Il y a une pierre.'}),
]},
/* 6 */
{id:'mittel',kind:'Training ★★',icon:'🌿',title:'Training: mittel',sub:'Artikel schreiben und Sätze mit il y a bilden',lv:2,
html:tip('Jetzt schreibst du selbst. Denk daran: <b>kein Apostroph</b> bei un/une – und <b>des</b> im Plural.','✍️'),
ex:[
 gapw('Schreibe un, une oder des.','Il y a {0} chaise, {1} hamac, {2} armoire et {3} figurines.',[['une'],['un'],['une'],['des']],'une chaise · un hamac · une armoire · des figurines.'),
 gapw('Schreibe un, une oder des.','Dans la classe, il y a {0} globe, {1} tables et {2} étagère.',[['un'],['des'],['une']],'un globe · des tables · une étagère.'),
 wr('Schreibe mit unbestimmtem Artikel: <b>eine Sammlung</b>',['une collection'],'une collection (f.).'),
 wr('Schreibe mit unbestimmtem Artikel: <b>ein Computer</b>',['un ordinateur'],'un ordinateur (m.) – ohne Apostroph.'),
 wr('Schreibe mit unbestimmtem Artikel: <b>Comics</b>',['des B.D.','des BD','des bédés'],'des B.D. – ohne s.'),
 ord('Bilde den Satz.',['Dans','ma chambre',',','il y a','un lit','et','une table','.'],'Dans ma chambre, il y a un lit et une table.',['Il y a un lit et une table dans ma chambre.','Dans ma chambre, il y a une table et un lit.']),
 ord('Bilde die Frage.',['Qu’est-ce qu’','il y a','dans','ta chambre','?'],'Qu’est-ce qu’il y a dans ta chambre?'),
 wr('Setze in den Plural: <b>un poster</b>',['des posters'],'un → des, poster → posters.'),
 wr('Setze in den Plural: <b>une photo</b>',['des photos'],'une → des, photo → photos.'),
 mc('Welcher Satz ist richtig?',['Il y a des livres et une lampe.','Il y a des livre et une lampe.','Il y a un livres et une lampe.','Il y a des livres et un lampe.'],'des livres (Pl. mit s) · une lampe (f.).',{fr:true}),
 mark('Schau dir Noahs Zimmer an: Tippe alle Sachen an, vor denen <b>une</b> steht.','noah',['armoire','table','chaise','guitare','lampe'],'une armoire · une table · une chaise · une guitare · une lampe. (Aber: un lit, un hamac, un ordinateur, des livres …)'),
]},
/* 7 */
{id:'schwer',kind:'Training ★★★',icon:'🌳',title:'Training: schwer',sub:'Bestimmt oder unbestimmt? Übersetzen – Klassenarbeitsniveau',lv:3,
html:tip('Klassenarbeitsniveau: Hier musst du entscheiden, ob <b>le/la/l’/les</b> oder <b>un/une/des</b> passt – und ganze Sätze übersetzen.','🏋️'),
ex:[
 gapw('le, la, l’, les oder un, une, des? Schreibe.','Voilà {0} chambre de Clara. Dans {1} chambre, il y a {2} lit, {3} table et {4} chaises. Il y a aussi {5} hamac. {6} hamac est trop cool!',[['la'],['la'],['un'],['une'],['des'],['un'],['Le']],'la chambre (bestimmt) · la chambre · un lit · une table · des chaises · un hamac (neu) · Le hamac (bekannt).'),
 gapw('le, la, l’, les oder un, une, des? Schreibe.','Dans le coin, il y a {0} étagère. Dans {1} étagère, il y a {2} livres et {3} collection de figurines.',[['une'],['l’',"l'"],['des'],['une']],'une étagère (neu) · l’étagère (bekannt) · des livres · une collection.'),
 wr('Übersetze: „Es gibt einen Tisch und einen Stuhl.“',['Il y a une table et une chaise.'],'Achtung: der Tisch = la table, der Stuhl = la chaise → beide weiblich: une table, une chaise!'),
 wr('Übersetze: „In meinem Zimmer gibt es Poster.“',['Dans ma chambre, il y a des posters.','Il y a des posters dans ma chambre.'],'Poster (mehrere) → des posters – des nicht vergessen, auch wenn es im Deutschen fehlt!'),
 wr('Übersetze: „Was gibt es in deinem Zimmer?“',['Qu’est-ce qu’il y a dans ta chambre?'],'Qu’est-ce qu’il y a dans ta chambre?'),
 wr('Übersetze: „Es gibt ein Regal.“',['Il y a une étagère.'],'das Regal = l’étagère (f.) → une étagère.'),
 mc('Welcher Satz ist richtig?',['Il y a un ordinateur. L’ordinateur est super.','Il y a l’ordinateur. Un ordinateur est super.','Il y a une ordinateur. L’ordinateur est super.','Il y a un’ordinateur. Le ordinateur est super.'],'Erst un ordinateur (neu), dann l’ordinateur (bekannt).',{fr:true}),
 mt('Deutsch → Französisch',[['ein Schrank','une armoire'],['ein Computer','un ordinateur'],['ein Regal','une étagère'],['eine CD','un CD'],['Fotos','des photos']],'Das Geschlecht ist oft anders als im Deutschen!',{say:[['','une armoire, un ordinateur, une étagère, un CD, des photos']]}),
]},
/* 8 */
{id:'fehler',kind:'Fehlerdetektiv',icon:'🕵️',title:'Fehlerdetektiv',sub:'Typische Fehler mit un, une, des',lv:2,
html:attn(`<table class="t"><tr><th>✗ falsch</th><th>✓ richtig</th><th>Warum?</th></tr>
 <tr><td><s>un chaise</s></td><td>${G('une','chaise','f')}</td><td>chaise ist weiblich</td></tr>
 <tr><td><s>une lit</s></td><td>${G('un','lit','m')}</td><td>lit ist männlich</td></tr>
 <tr><td><s>un’armoire</s></td><td>${G('une','armoire','f')}</td><td>kein Apostroph – und armoire ist weiblich</td></tr>
 <tr><td><s>une ordinateur</s></td><td>${G('un','ordinateur','m')}</td><td>ordinateur ist männlich</td></tr>
 <tr><td><s>des poster</s></td><td>${G('des','posters','p')}</td><td>Plural-s</td></tr>
 <tr><td><s>Il y a posters.</s></td><td>${F('Il y a des posters.')}</td><td>des darf nicht fehlen!</td></tr></table>`,'Attention! Diese Fehler passieren oft')
 +tip('<b>Detektiv-Trick:</b> Im Deutschen fehlt im Plural der Artikel („Es gibt Poster“). Im Französischen brauchst du <b>immer</b> des!','🔍'),
ex:[
 det('Fehlerdetektiv: Finde die Fehler in Léos Text.','Dans ma chambre, il y a [une|un] lit, [un|une] table et [un’armoire|une armoire]. Il y a aussi [des poster|des posters].','un lit · une table · une armoire · des posters.'),
 det('Fehlerdetektiv: Finde die Fehler.','Il y a [une|un] ordinateur et [un|une] étagère. Dans l’étagère, il y a [livres|des livres].','un ordinateur · une étagère · des livres.'),
 det('Fehlerdetektiv: Finde die Fehler.','Il y a [un|une] guitare et [une|un] globe. [Une|Le] globe est super!','une guitare · un globe · Le globe (jetzt bekannt → bestimmt).'),
 mc('Welche Form ist <b>falsch</b>?',['un’ordinateur','un ordinateur','une armoire','une étagère'],'«un’ordinateur» ist falsch – bei un gibt es keinen Apostroph.',{say:'un ordinateur'}),
 mc('Welche Form ist <b>falsch</b>?',['une lit','une lampe','une chaise','une table'],'«une lit» ist falsch: <b>un lit</b>.',{say:'un lit'}),
 wr('Verbessere: «Il y a posters.»',['Il y a des posters.'],'Im Französischen brauchst du des.'),
 wr('Verbessere: «un chaise»',['une chaise'],'chaise ist weiblich → une chaise.'),
 wr('Verbessere: «des CDs»',['des CD'],'CD bleibt im Plural ohne s.'),
]},
];
window.TEST_EX=[
 gapw('Setze un, une oder des ein.','1. {0} lit 2. {1} lampe 3. {2} livres 4. {3} armoire 5. {4} ordinateur 6. {5} photos 7. {6} étagère 8. {7} poster',[['un'],['une'],['des'],['une'],['un'],['des'],['une'],['un']],'un lit · une lampe · des livres · une armoire · un ordinateur · des photos · une étagère · un poster.',{ref:'regel',tag:'un, une, des einsetzen',say:false}),
 wr('Wandle um: <b>l’étagère</b> → unbestimmter Artikel',['une étagère'],'une étagère (f.).',{ref:'le-un',tag:'le → un'}),
 wr('Übersetze: „Es gibt einen Computer und Bücher.“',['Il y a un ordinateur et des livres.'],'Il y a un ordinateur et des livres.',{ref:'schwer',tag:'Übersetzen'}),
 det('Fehlerdetektiv: Finde die 4 Fehler.','Dans ma chambre, il y a [une|un] lit et [un|une] chaise. Il y a [photos|des photos] et [une|un] globe.','un lit · une chaise · des photos · un globe.',{ref:'fehler',tag:'Fehler finden'}),
];
/* Pro Durchgang: so viele Aufgaben je Kapitel (Rest = Reserve-Pool); Pflichtaufgaben zu den Heftfehlern */
H.setRun({entdecken:2,regel:3,"le-un":3,szenen:2,leicht:4,mittel:4,schwer:4,fehler:3},{fehler:[0],test:[3]});
/* INTRO */
H.setIntro({
_lesson:{t:'Der unbestimmte Artikel: un, une, des',
 was:'Der unbestimmte Artikel ist im Deutschen <b>ein, eine</b>. Im Französischen heißt er <b>un</b> (männlich), <b>une</b> (weiblich) und im Plural <b>des</b>. <i>des</i> wird im Deutschen nicht übersetzt.',
 warum:'Mit <b>il y a</b> („es gibt“) und dem unbestimmten Artikel beschreibst du dein Zimmer: <i>Dans ma chambre, il y a un lit et une table.</i> Das kommt in der Arbeit sicher dran.',
 schritte:['Eins oder mehrere? Mehrere → <b>des</b>.','Bei einem: männlich → <b>un</b>, weiblich → <b>une</b>.','Vor Vokal gibt es <b>keinen Apostroph</b>: un ordinateur (man spricht es nur zusammen).'],
 tab:'<table class="cj"><tr><td><b>un</b> + männlich</td><td>un lit, un ordinateur</td></tr><tr><td><b>une</b> + weiblich</td><td>une chaise, une armoire</td></tr><tr><td><b>des</b> + Plural</td><td>des livres, des photos</td></tr></table>',
 bsp:[['un lit','ein Bett'],['une chaise','ein Stuhl'],['un ordinateur','ein Computer'],['des livres','Bücher (des wird nicht übersetzt)'],['Il y a une table.','Es gibt einen Tisch.']],
 merk:'un (m.) · une (f.) · des im Plural – nie ein Apostroph!',
 fallen:['<b>un’</b> gibt es nicht: <b>un ordinateur</b>, <b>une armoire</b>.','Geschlecht wie bei le / la: le lit → <b>un</b> lit, la chaise → <b>une</b> chaise.','des + Nomen mit <b>-s</b>: des poster<b>s</b> (aber: des CD, des B.D.).'],
 check:['Eins oder mehrere?','Männlich oder weiblich?','Plural-s nicht vergessen.']},
entdecken:{rule:"Plural → des. Männlich → un, weiblich → une. Nie ein Apostroph (un ordinateur, une armoire).",t:'Dialog: Was gibt es im Zimmer?',
 was:'Yasmine fragt Noah am Telefon: <i>Qu’est-ce qu’il y a dans ta chambre?</i> (Was gibt es in deinem Zimmer?) Achte auf die kleinen Wörter vor den Sachen.',
 schritte:['Lies den Dialog (🔊 = Aussprache).','Such alle un, une und des.','Überlege: Was bedeuten sie auf Deutsch?'],
 bsp:[['Qu’est-ce qu’il y a dans ta chambre?','Was gibt es in deinem Zimmer?','Yasmine'],['Il y a un lit et une table.','Es gibt ein Bett und einen Tisch.','Noah'],['Il y a aussi des posters.','Es gibt auch Poster.','Noah']],
 merk:'il y a = es gibt. Danach steht meistens un, une oder des.',
 fallen:['<b>des</b> übersetzt man nicht: des posters = Poster.'],
 check:['Lesen.','Artikel suchen.','Fragen beantworten.']},
regel:{rule:"Plural → des. Männlich → un, weiblich → une. Nie ein Apostroph (un ordinateur, une armoire).",t:'Die Regel: un, une, des',
 was:'Welcher unbestimmte Artikel passt zu welchem Nomen? Es ist wie bei le / la – nur mit un / une.',
 schritte:['Männlich (le …) → <b>un</b>: le lit → un lit.','Weiblich (la …) → <b>une</b>: la lampe → une lampe.','Plural → <b>des</b>: des lits, des lampes.','Kein l’ und kein Apostroph: l’armoire → <b>une armoire</b>, l’ordinateur → <b>un ordinateur</b>.'],
 bsp:[['un livre','ein Buch'],['une lampe','eine Lampe'],['une étagère','ein Regal'],['un hamac','eine Hängematte'],['des photos','Fotos']],
 merk:'le → un · la → une · les → des',
 fallen:['l’armoire: Aus l’ wird <b>une</b> (weiblich), nicht un.','<b>un hamac</b> ist männlich (im Deutschen: <i>die</i> Hängematte).'],
 check:['Bestimmten Artikel denken (le / la).','Umwandeln in un / une.','Plural → des.']},
'le-un':{rule:"Etwas Neues (zum ersten Mal genannt, nach il y a) → un / une / des. Etwas Bekanntes → le / la / l’ / les.",t:'le oder un? – bestimmt oder unbestimmt',
 was:'Wann sagt man <b>un lit</b> (ein Bett) und wann <b>le lit</b> (das Bett)? Das ist wie im Deutschen.',
 schritte:['Etwas wird <b>zum ersten Mal</b> genannt (neu) → <b>un / une / des</b>.','Es ist schon <b>bekannt</b>, man weiß, welche Sache gemeint ist → <b>le / la / l’ / les</b>.','Nach <b>il y a</b> steht fast immer un / une / des.'],
 bsp:[['Il y a un hamac.','Es gibt eine Hängematte. (neu)','Noah'],['Le hamac est super!','Die Hängematte ist super! (bekannt)','Noah'],['Il y a une armoire.','Es gibt einen Schrank.','Jade'],['L’armoire est là.','Der Schrank ist da.','Jade']],
 merk:'Neu → un / une / des. Bekannt → le / la / l’ / les.',
 fallen:['„Il y a le lit“ ist meistens falsch → <b>Il y a un lit.</b>','Wenn es auf Deutsch „der / die / das“ heißt → le / la / l’ / les; bei „ein / eine“ → un / une.'],
 check:['Deutsch denken: ein oder der?','Neu oder bekannt?','Artikel wählen.']},
szenen:{rule:"Plural → des. Männlich → un, weiblich → une. Nie ein Apostroph (un ordinateur, une armoire).",t:'Szenen: Was gibt es in der Klasse?',
 was:'Monsieur Martel zeigt das Klassenzimmer. Lies, was es gibt, und setze selbst un, une oder des ein. (Das Hören von un / une übst du später im Teil „Hörverstehen“.)',
 schritte:['Lies den Text.','Bestimme bei jedem Nomen: männlich, weiblich oder Plural?','Wähle un, une oder des.'],
 bsp:[['Dans la classe, il y a des tables et des chaises.','In der Klasse gibt es Tische und Stühle.','Martel'],['Il y a un ordinateur.','Es gibt einen Computer.','Martel'],['Il y a une étagère.','Es gibt ein Regal.','Martel']],
 merk:'un (m.) · une (f.) · des (Plural) – nach il y a fast immer.',
 fallen:['<b>un ordinateur</b> ist männlich – auch wenn man es zusammen spricht.','des + Nomen mit -s.'],
 check:['Lesen.','Geschlecht bestimmen.','Antwort wählen.']},
leicht:{rule:"Plural → des. Männlich → un, weiblich → une. Nie ein Apostroph (un ordinateur, une armoire).",t:'Training ★: un, une, des wählen',
 was:'Wähle zu jedem Nomen un, une oder des.',
 schritte:['Plural? → des.','Männlich → un, weiblich → une.','Kein Apostroph!'],
 bsp:[['un cahier','ein Heft'],['une règle','ein Lineal'],['une armoire','ein Schrank'],['des crayons','Stifte']],
 merk:'un (m.) · une (f.) · des im Plural',
 fallen:['un’armoire gibt es nicht → une armoire.'],
 check:['Fragen stellen.','Antippen.','Erklärung lesen.']},
mittel:{rule:"Plural → des. Männlich → un, weiblich → une. Nie ein Apostroph (un ordinateur, une armoire).",t:'Training ★★: selbst schreiben',
 was:'Jetzt schreibst du die Artikel selbst. Denk an des im Plural und das Plural-s.',
 schritte:['Artikel bestimmen.','Schreiben – ohne Apostroph.','Bei des: Nomen mit -s.'],
 bsp:[['un ordinateur','ein Computer'],['une étagère','ein Regal'],['des figurines','Figuren'],['des B.D.','Comics (ohne s)']],
 merk:'Nie ein Apostroph bei un / une – und des im Plural.',
 fallen:['„un ordinateurs“ ✗ – bei un nur eins, ohne s.'],
 check:['Artikel.','Nomen.','s prüfen.']},
schwer:{rule:"„ein / eine“ → un / une, „der / die / das“ → le / la / l’. Ohne Artikel im Plural (Bücher) → des.",t:'Training ★★★: le oder un – und übersetzen',
 was:'Klassenarbeitsniveau: Entscheide, ob der bestimmte oder unbestimmte Artikel passt, und übersetze ganze Sätze.',
 schritte:['Deutsch: „ein / eine“ → un / une; „der / die / das“ → le / la / l’; ohne Artikel im Plural → des.','Geschlecht bestimmen.','Satz schreiben.'],
 bsp:[['Dans ma chambre, il y a un lit.','In meinem Zimmer gibt es ein Bett.'],['Le lit est super.','Das Bett ist super.'],['Il y a des livres.','Es gibt Bücher.'],['Les livres sont là.','Die Bücher sind da.']],
 merk:'il y a + un / une / des · danach: le / la / l’ / les',
 fallen:['„Es gibt Bücher“ → il y a <b>des</b> livres (des darf nicht fehlen!).'],
 check:['Bestimmt oder unbestimmt?','Geschlecht?','Satz schreiben.']},
fehler:{rule:"Plural → des. Männlich → un, weiblich → une. Nie ein Apostroph (un ordinateur, une armoire).",t:'Fehlerdetektiv: un, une, des',
 was:'Finde die typischen Fehler mit un, une, des.',
 schritte:['Jeden Artikel prüfen.','Geschlecht, Apostroph, Plural.','Fehler antippen.'],
 bsp:[['une chaise','nicht: <s>un chaise</s> – chaise ist weiblich'],['un lit','nicht: <s>une lit</s> – lit ist männlich'],['une armoire','nicht: <s>un’armoire</s>'],['des posters','nicht: <s>des poster</s>']],
 merk:'Geschlecht? Plural? – und nie un’.',
 fallen:['un ordinateur ist männlich: <s>une ordinateur</s>.'],
 check:['Lesen.','Prüfen.','Antippen.']}
});
(function(){const W=window,V=window.V;
/* Bildliche Erklärungen (feste Vorlage) – un, une, des */
H.patchIntro({
_lesson:{tab:'',vis:V.artSet([['lit','un','lit'],['lampe','une','lampe'],['ordinateur','un','ordinateur'],['photo','des','photos']]),
 was:'<b>un</b> / <b>une</b> = ein / eine. Mehrere: <b>des</b> (wird nicht übersetzt).',
 warumVis:'<div class="aset">'+V.obj('lit','le','lit')+' <span class="big-ic">↔</span> '+V.obj('lit','un','lit')+'</div>',
 warum:'Wie im Deutschen: „ein Bett“ (neu, irgendeins) – „das Bett“ (bekannt).',
 schritte:[['<span class="big-ic">👥?</span>','mehrere? → '+V.art('des')],['<span class="big-ic">♂ / ♀</span>','m. → '+V.art('un')+' · f. → '+V.art('une')],['<span class="big-ic">🚫’</span>','nie ein Apostroph: un ordinateur']],
 merk:'un (m.) · une (f.) · des im Plural – nie ein Apostroph!',
 fallen:[['un’ordinateur','un ordinateur','Bei un nie ein Apostroph.'],['un posters','des posters','Mehrere → <b>des</b>.']]},
entdecken:{vis:V.train('Il/s|y a/v|un hamac./r',{labels:true})+'<div class="aset">'+V.obj('hamac','un','hamac')+V.obj('guitare','une','guitare')+V.obj('cd','des','CD')+'</div>',
 was:'Noah erzählt, was es in seinem Zimmer gibt: <i>Il y a …</i>',
 warum:'Nach <b>il y a</b> (es gibt) steht fast immer un, une oder des.',
 schritte:[['<span class="big-ic">📖</span>','Dialog lesen'],[V.b('il y a','v'),'„es gibt“ suchen'],[V.art('un')+' '+V.art('une')+' '+V.art('des'),'Artikel danach ansehen']],
 fallen:[['Il y a le lit.','Il y a un lit.','Nach il y a → <b>un / une / des</b>.']]},
regel:{vis:'<div class="rulefl">'+V.art('le')+' → '+V.art('un')+'<br>'+V.art('la')+' → '+V.art('une')+'<br>'+V.art('les')+' → '+V.art('des')+'</div>',
 was:'Wie bei le / la – nur mit un / une / des.',
 warum:'Das Geschlecht bleibt gleich: la chaise → une chaise.',
 schritte:[['<span class="big-ic">👥</span>','mehrere? → des'],['<span class="big-ic">♂</span>','männlich → un'],['<span class="big-ic">♀</span>','weiblich → une']],
 fallen:[['un chaise','une chaise','chaise ist weiblich.']]},
'le-un':{vis:V.train('Il y a/v|un lit./r')+V.train('Le lit/s|est/v|super./r'),
 was:'Neu → <b>un</b> lit. Schon bekannt → <b>le</b> lit.',
 warum:'Genau wie im Deutschen: „ein Bett … das Bett“.',
 schritte:[['<span class="big-ic">🆕</span>','neu erwähnt? → un / une / des'],['<span class="big-ic">👆</span>','bekannt / bestimmt? → le / la / l’ / les'],[V.b('il y a','v'),'nach il y a → un / une / des']],
 merk:'Neu → un / une / des · bekannt → le / la / l’ / les',
 fallen:[['Il y a la lampe. Une lampe est super.','Il y a une lampe. La lampe est super.','Erst neu (une), dann bekannt (la).']]},
szenen:{vis:'<div class="aset">'+V.who('Martel')+'</div>'+V.artSet([['classeur','un','classeur'],['regle','une','règle'],['cahier','des','cahiers']]),
 was:'Monsieur Martel zeigt das Klassenzimmer: Was gibt es?',
 warum:'Sachen aufzählen → un, une, des.',
 schritte:[['<span class="big-ic">🔎</span>','Sache finden'],['<span class="big-ic">♂♀👥</span>','m., f. oder mehrere?'],[V.art('un')+' '+V.art('une')+' '+V.art('des'),'Artikel wählen']],
 fallen:[['Il y a un règle.','Il y a une règle.','règle ist weiblich.']]},
leicht:{vis:V.artSet([['stylo','un','stylo'],['figurine','une','figurine'],['livre','des','livres']]),
 was:'Wähle un, une oder des.',
 warum:'So lernst du jedes Nomen mit Artikel.',
 schritte:[['<span class="big-ic">👥</span>','mehrere? → des'],['<span class="big-ic">♂</span>','m. → un'],['<span class="big-ic">♀</span>','f. → une']],
 fallen:[['une stylo','un stylo','stylo ist männlich.']]},
mittel:{vis:V.vs('un’/r|ordinateur/r','un ordinateur/r'),
 was:'Du schreibst die Artikel selbst.',
 warum:'In der Arbeit zählen Plural-s und kein Apostroph.',
 schritte:[['<span class="big-ic">👥</span>','des + Nomen-s'],['<span class="big-ic">🚫’</span>','un / une ohne Apostroph'],['<span class="big-ic">✍️</span>','schreiben']],
 fallen:[['des livre','des livres','Plural-s.']]},
schwer:{vis:'<div class="cmp2"><span class="c2-f">🇩🇪</span>'+V.train('Es gibt/v|einen Tisch./r',{say:false})+'</div><div class="cmp2"><span class="c2-f">🇫🇷</span>'+V.train('Il y a/v|une table./r')+'</div>',
 was:'le oder un? Und ganze Sätze übersetzen.',
 warum:'„es gibt“ = <b>il y a</b> – danach un / une / des.',
 schritte:[[V.b('il y a','v'),'es gibt'],['<span class="big-ic">♂♀</span>','Geschlecht im Französischen prüfen'],['<span class="big-ic">🆕/👆</span>','neu oder bekannt?']],
 fallen:[['Il y a un table.','Il y a une table.','Deutsch „einen“, aber table ist weiblich → <b>une</b>.']]},
fehler:{vis:V.vs('des/r|poster/r','des posters/r'),
 was:'Finde typische Fehler mit un, une, des.',
 warum:'Wer Fehler sieht, macht sie seltener.',
 schritte:[['<span class="big-ic">♂♀</span>','Geschlecht?'],['<span class="big-ic">👥</span>','Plural?'],['<span class="big-ic">🚫’</span>','kein un’']],
 fallen:[['un’armoire','une armoire','armoire ist weiblich – und kein Apostroph.']]}
});

})();

})();
window.HUBCAP("artikel-unbestimmt");
(function(){
/* Lektion: Regelmäßige Verben auf -er */
const {F,G,conj,dlg,merk,attn,tip,hoer,card,reveal,tabs,track,steps,grp,ob,spk,spkLines}=H;
const {mc,pick,gap,gapw,ord,wr,mt,dl,clk,mark,mul,seg,tf,det}=X;
window.LESSON={slug:'verben-er',title:'Verben auf -er',fr:'regarder, écouter, parler …',icon:'🧩',color:'#16a34a',testN:18,
 intro:'Die meisten französischen Verben enden auf <b>-er</b> und funktionieren alle nach demselben Bauplan: <b>Stamm + Endung</b>. Wenn du den Bauplan kannst, kannst du hunderte Verben! Hier übst du die Verben aus deinem Heft – und die Fallen, in die man leicht tappt.'};
const MUTE=[0,1,2,5];
const V={
 regarder:{v:'regarder',de:'(an)schauen, ansehen',rows:[['je','regard','e','ich schaue'],['tu','regard','es','du schaust'],['il / elle / on','regard','e','er / sie / man schaut','il regarde, elle regarde, on regarde'],['nous','regard','ons','wir schauen'],['vous','regard','ez','ihr schaut / Sie schauen'],['ils / elles','regard','ent','sie schauen','ils regardent, elles regardent']],mute:MUTE},
 presenter:{v:'présenter',de:'vorstellen, präsentieren',rows:[['je','présent','e','ich stelle vor'],['tu','présent','es','du stellst vor'],['il / elle / on','présent','e','er / sie / man stellt vor','il présente, elle présente, on présente'],['nous','présent','ons','wir stellen vor'],['vous','présent','ez','ihr stellt vor'],['ils / elles','présent','ent','sie stellen vor','ils présentent, elles présentent']],mute:MUTE},
 ecouter:{v:'écouter',de:'(an)hören, zuhören',rows:[['j’','écout','e','ich höre'],['tu','écout','es','du hörst'],['il / elle / on','écout','e','er / sie / man hört','il écoute, elle écoute, on écoute'],['nous‿','écout','ons','wir hören','nous écoutons'],['vous‿','écout','ez','ihr hört','vous écoutez'],['ils‿ / elles‿','écout','ent','sie hören','ils écoutent, elles écoutent']],mute:MUTE},
 telephoner:{v:'téléphoner',de:'telefonieren (téléphoner à qn = jdn. anrufen)',rows:[['je','téléphon','e','ich telefoniere'],['tu','téléphon','es','du telefonierst'],['il / elle / on','téléphon','e','er / sie / man telefoniert','il téléphone, elle téléphone, on téléphone'],['nous','téléphon','ons','wir telefonieren'],['vous','téléphon','ez','ihr telefoniert'],['ils / elles','téléphon','ent','sie telefonieren','ils téléphonent, elles téléphonent']],mute:MUTE},
 parler:{v:'parler',de:'sprechen, reden',rows:[['je','parl','e','ich spreche'],['tu','parl','es','du sprichst'],['il / elle / on','parl','e','er / sie / man spricht','il parle, elle parle, on parle'],['nous','parl','ons','wir sprechen'],['vous','parl','ez','ihr sprecht'],['ils / elles','parl','ent','sie sprechen','ils parlent, elles parlent']],mute:MUTE},
 appeler:{v:'appeler',de:'rufen, anrufen (s’appeler = heißen)',rows:[['j’','appe<b class="ll">ll</b>','e','ich rufe','j’appelle'],['tu','appe<b class="ll">ll</b>','es','du rufst','tu appelles'],['il / elle / on','appe<b class="ll">ll</b>','e','er / sie / man ruft','il appelle, elle appelle, on appelle'],['nous‿','appe<b class="l1">l</b>','ons','wir rufen','nous appelons'],['vous‿','appe<b class="l1">l</b>','ez','ihr ruft','vous appelez'],['ils‿ / elles‿','appe<b class="ll">ll</b>','ent','sie rufen','ils appellent, elles appellent']],mute:MUTE},
};
const SC=(who,fr,de,o)=>`<div class="objc" style="width:auto;flex:1 1 150px">${CHARS[who]?`<div style="width:64px">${CHARS[who]}</div>`:''}${o?ob(o):''}<span class="fr">${fr}</span>${spk(fr)}<span class="legend">${de}</span></div>`;
const D1=[
 ['Clara','Salut, Théo! Tu écoutes un CD?','Hallo, Théo! Hörst du eine CD?'],
 ['Théo','Oui, j’écoute un CD de Lucas. Et toi?','Ja, ich höre eine CD von Lucas. Und du?'],
 ['Clara','Moi, je regarde des photos. Regarde!','Ich schaue Fotos an. Schau mal!'],
 ['Théo','Cool! Et Jade?','Cool! Und Jade?'],
 ['Clara','Jade téléphone à Yasmine. Elles parlent, elles parlent …','Jade telefoniert mit Yasmine. Sie reden und reden …'],
 ['Théo','Et nous, nous regardons les photos ensemble!','Und wir schauen die Fotos zusammen an!']];
const L2=l=>l.map(x=>[x[0],x[1]]);
const BAU=`<div class="bau"><span class="blk b-st">regard<small>Stamm</small></span><span class="blk b-x">er</span><span class="op">→</span><span class="blk b-st">regard<small>Stamm</small></span><span class="op">+</span><span class="blk b-en">e<small>Endung</small></span></div>`;
const ENDT=`<table class="gtab"><tr><th class="h">Person</th><th class="h">Endung</th><th class="h">hört man?</th></tr>
 <tr><td>je / j’</td><td><span class="en mute">-e</span></td><td>🔇 nein</td></tr><tr><td>tu</td><td><span class="en mute">-es</span></td><td>🔇 nein</td></tr><tr><td>il / elle / on</td><td><span class="en mute">-e</span></td><td>🔇 nein</td></tr>
 <tr><td>nous</td><td><span class="en">-ons</span></td><td>🔊 ja [ɔ̃]</td></tr><tr><td>vous</td><td><span class="en">-ez</span></td><td>🔊 ja [e]</td></tr><tr><td>ils / elles</td><td><span class="en mute">-ent</span></td><td>🔇 nein</td></tr></table>`;
window.CHAPTERS=[
/* 1 */
{id:'entdecken',kind:'Einstieg',icon:'🔎',title:'Entdecken: Was machen sie?',sub:'Freizeit zu Hause – finde die Verben',lv:1,
html:card('Was machen die Kinder?','🏠',`<div class="objrow">${SC('Clara','Clara regarde des photos.','Clara schaut Fotos an.')}${SC('Théo','Théo écoute un CD.','Théo hört eine CD.')}${SC('Jade','Jade téléphone à Yasmine.','Jade telefoniert mit Yasmine.')}${SC('Karim','Noah et Karim parlent français.','Noah und Karim sprechen Französisch.')}${SC('Martel','Monsieur Martel présente la classe.','Herr Martel stellt die Klasse vor.')}${SC('Lucas','Lucas appelle Léo: «Léo, regarde!»','Lucas ruft Léo: „Léo, schau mal!“')}</div>`)
 +card('Lies mit','📖',dlg('À la maison',D1,{bg:'maison'}))
 +reveal('🔍 Was fällt dir auf? Vergleiche: tu écout<b>es</b> – j’écout<b>e</b> – elles parl<b>ent</b> – nous regard<b>ons</b>',`<p>Der <b>vordere Teil</b> des Verbs bleibt gleich (écout-, parl-, regard-). Das nennt man den <b>Stamm</b>. Hinten ändert sich die <b>Endung</b> – je nachdem, <b>wer</b> etwas tut:</p>${BAU}<p>Und: Vor einem Vokal wird <b>je</b> zu <b>j’</b>: j’écoute.</p>`),
ex:[
 mt('Was bedeuten die Verben?',[['regarder','anschauen'],['écouter','hören'],['parler','sprechen'],['téléphoner','telefonieren'],['présenter','vorstellen'],['appeler','rufen']],'Das sind die sechs Verben aus deinem Heft.',{say:[['','regarder, écouter, parler, téléphoner, présenter, appeler']]}),
 mc('Was bedeutet «Théo écoute un CD.»?',['Théo hört eine CD.','Théo schaut eine CD an.','Théo kauft eine CD.','Théo spricht über eine CD.'],'écouter = hören.',{say:'Théo écoute un CD.'}),
 mc('Was bedeutet «Jade téléphone à Yasmine.»?',['Jade telefoniert mit Yasmine.','Jade schaut Yasmine an.','Jade stellt Yasmine vor.','Jade hört Yasmine zu.'],'téléphoner à … = mit … telefonieren / … anrufen.',{say:'Jade téléphone à Yasmine.'}),
 mul('Tippe alle Formen von <b>regarder</b> an.',[['regarde',1],['regardons',1],['regardent',1],['regardes',1],['écoute',0],['parlent',0],['regard',0]],'regarde, regardes, regardons, regardent sind Formen von regarder. «regard» allein ist nur der Stamm – ohne Endung gibt es das Verb nicht.'),
 mc('Was ist der <b>Stamm</b> von <b>parler</b>?',['parl-','parle-','par-','parler-'],'Infinitiv minus -er: parl|er → <b>parl-</b>.'),
 seg('Wer macht was? Ordne zu.',['regarde','écoute','téléphone','parlent'],[[CHARS.Clara.replace('class="kid"','class="kid" style="width:34px"')+' Clara …','regarde'],[CHARS['Théo'].replace('class="kid"','class="kid" style="width:34px"')+' Théo …','écoute'],[CHARS.Jade.replace('class="kid"','class="kid" style="width:34px"')+' Jade …','téléphone'],[CHARS.Karim.replace('class="kid"','class="kid" style="width:34px"')+' Noah et Karim …','parlent']],'Clara regarde des photos · Théo écoute un CD · Jade téléphone à Yasmine · Noah et Karim parlent français.'),
]},
/* 2 */
{id:'bauplan',kind:'Regel',icon:'🧱',title:'Der Bauplan: Stamm + Endung',sub:'Infinitiv minus -er – dann die passende Endung',lv:1,
html:card('So baust du jede Form','🧱',`${steps(['Nimm den Infinitiv: <span class="fr">regarder</span>','Streiche <b>-er</b> weg → Stamm: <span class="st">regard</span>','Hänge die Endung an, die zur Person passt: je <span class="st">regard</span><span class="en">e</span>'])}${BAU}`)
 +card('Die Endungen','🔚',ENDT+`<p style="margin-top:8px">Merkspruch: <b>e – es – e – ons – ez – ent</b> ${spk('regarde, regardes, regarde, regardons, regardez, regardent','','mini','Alle Formen anhören')}</p>`)
 +card('Beispiel: regarder','📋',conj(V.regarder))
 +hoer(`<p>Die Formen mit <b>orangem Hintergrund</b> klingen alle <b>gleich</b> – die Endungen -e, -es, -ent sind stumm:</p><p>${F('je regarde · tu regardes · il regarde · ils regardent')}</p><p>Nur bei <b>nous</b> [ɔ̃] und <b>vous</b> [e] hörst du die Endung: ${F('nous regardons')} ${F('vous regardez')}</p>`)
 +merk('⭐ Merkkasten',`<ul><li><b>Stamm = Infinitiv minus -er</b>: regard|er, écout|er, parl|er, téléphon|er, présent|er.</li><li>Endungen: <b>-e, -es, -e, -ons, -ez, -ent</b></li><li>Vor Vokal wird <b>je → j’</b>: ${F('j’écoute')} ${F('j’appelle')}</li><li>Der Stamm bleibt <b>immer gleich</b> – auch mit Akzenten: téléphon-, écout-, présent-.</li></ul>`),
ex:[
 mc('Was ist der Stamm von <b>téléphoner</b>?',['téléphon-','téléphones-','télépho-','téléphone-'],'Infinitiv minus -er: téléphon|er → <b>téléphon-</b>. (Nicht „telephones“!)',{lv:1}),
 mc('Was ist der Stamm von <b>écouter</b>?',['écout-','écoute-','ecout-','écou-'],'écout|er → <b>écout-</b> – mit Akzent é!'),
 mc('Was ist der Stamm von <b>présenter</b>?',['présent-','présente-','present-','prés-'],'présent|er → <b>présent-</b>.'),
 seg('Welche Endung passt?',['-e','-es','-ons','-ez','-ent'],[['tu regard…','-es'],['nous regard…','-ons'],['vous regard…','-ez'],['ils regard…','-ent'],['je regard…','-e']],'je -e · tu -es · nous -ons · vous -ez · ils -ent.'),
 gap('Setze die Endung ein.','Tu regard{0} des photos.',[['es','e','ez','ent']],'tu → -es: tu regardes.'),
 gap('Setze die Endung ein.','Nous regard{0} la photo.',[['ons','onz','ont','ez']],'nous → -ons (mit s!): nous regardons.'),
 gap('Setze die Endung ein.','Vous regard{0} le globe.',[['ez','es','ent','ons']],'vous → -ez: vous regardez.'),
 gap('Setze die Endung ein.','Les élèves regard{0} la photo.',[['ent','ont','e','es']],'ils (les élèves) → -ent: ils regardent.'),
 wr('Schreibe die Form: <b>je</b> + regarder',['je regarde','regarde'],'je regarde.',{ph:'je …'}),
 wr('Schreibe die Form: <b>nous</b> + parler',['nous parlons','parlons'],'nous parlons – Stamm parl- + -ons.',{ph:'nous …',lv:2}),
 wr('Schreibe die Form: <b>ils</b> + parler',['ils parlent','parlent'],'ils parlent – Stamm parl- + -ent.',{ph:'ils …',lv:2}),
 mc('Welche Formen klingen <b>gleich</b>?',['je regarde – tu regardes – ils regardent','nous regardons – vous regardez','tu regardes – vous regardez','je regarde – nous regardons'],'Die Endungen -e, -es, -ent sind stumm – diese Formen klingen alle [ʁəɡaʁd].',{say:'je regarde, tu regardes, ils regardent',lv:2}),
]},
/* 3 */
{id:'heftverben',kind:'Regel',icon:'📒',title:'Die Verben aus deinem Heft',sub:'regarder, présenter, écouter, téléphoner, parler',lv:1,
html:card('Alle Formen zum Anhören','🎧','<p>Tippe oben auf ein Verb. Hör dir jede Form an und sprich laut nach – erst langsam, dann schneller.</p>'+tabs([['regarder',conj(V.regarder)],['présenter',conj({...V.presenter,note:'Akzent: pr<b>é</b>senter – das é bleibt in allen Formen.'})],['écouter',conj({...V.ecouter,note:'Vor Vokal: <b>j’</b>écoute. Liaison: nous‿écoutons [nuzekutɔ̃], vous‿écoutez, ils‿écoutent [ilzekut].'})],['téléphoner',conj({...V.telephoner,note:'Zwei Akzente: t<b>é</b>l<b>é</b>phoner. Stamm: <b>téléphon-</b> (ohne -es!).'})],['parler',conj(V.parler)]]))
 +attn(`<ul><li><b>Akzente gehören zum Stamm</b> und bleiben in allen Formen: ${F('je téléphone')} ${F('nous écoutons')} ${F('vous présentez')}</li><li>Stamm von téléphoner ist <b>téléphon-</b>, nicht „telephones-“: ${F('je téléphone')}, ${F('tu téléphones')}</li><li><b>tu</b> + <b>-es</b> (nicht -ez): ${F('tu présentes')}</li></ul>`,'Attention! Hier passieren die meisten Fehler')
 +hoer(`<p>Bei Verben, die mit einem <b>Vokal</b> anfangen, hörst du die Liaison:</p><ul><li>${F('il écoute')} [ilekut] – ${F('ils‿écoutent')} [ilzekut]: Das <b>[z]</b> verrät dir den Plural!</li><li>${F('elle écoute')} – ${F('elles‿écoutent')} genauso.</li></ul>`),
ex:[
 gap('Setze die richtige Form ein.','Tu {0} des photos.',[['regardes','regardez','regarde','regardent']],'tu → -es: tu regardes.'),
 gap('Setze die richtige Form ein.','Nous {0} un CD.',[['écoutons','écoutez','écoutent','écoutonz']],'nous → -ons: nous écoutons.'),
 gap('Setze die richtige Form ein.','Clara {0} avec Yasmine.',[['parle','parles','parlent','parlez']],'Clara = elle → -e: elle parle.'),
 gap('Setze die richtige Form ein.','Vous {0} la classe.',[['présentez','présentes','présentons','présente']],'vous → -ez: vous présentez.'),
 gap('Setze die richtige Form ein.','Je {0} à Karim.',[['téléphone','téléphones','telephone','téléphonez']],'je téléphone – mit zwei Akzenten.'),
 gap('Setze die richtige Form ein.','Karim et Noah {0} la guitare de Théo.',[['écoutent','écoutont','écoute','écoutez']],'Karim et Noah = ils → -ent: ils écoutent.'),
 gap('Setze die richtige Form ein.','On {0} français.',[['parle','parlons','parlent','parles']],'on → wie il/elle: on parle.'),
 gap('Setze die richtige Form ein.','Je {0} ma chambre.',[['présente','présentes','présent','présentez']],'je présente.'),
 gap('Setze die richtige Form ein.','{0} un CD.',[['J’écoute','Je écoute','J’écoutes','Je écoutes']],'Vor Vokal: je → j’: J’écoute un CD.'),
 wr('Konjugiere: <b>tu</b> + présenter',['tu présentes','présentes'],'tu présentes – mit -es, nicht -ez!',{strict:true,lv:2}),
 wr('Konjugiere: <b>vous</b> + téléphoner',['vous téléphonez','téléphonez'],'vous téléphonez – zwei Akzente!',{strict:true,lv:2}),
 wr('Konjugiere: <b>elles</b> + écouter',['elles écoutent','écoutent'],'elles écoutent – Endung -ent.',{strict:true,lv:2}),
]},
/* 4 */
{id:'appeler',kind:'Besonderheit',icon:'📣',title:'appeler: mal ll, mal l',sub:'Doppel-l nur, wenn die Endung stumm ist',lv:2,
html:card('appeler – rufen, anrufen','📣',conj({...V.appeler,note:'<b class="ll">ll</b> bei stummer Endung (-e, -es, -ent) · <b class="l1">l</b> bei hörbarer Endung (-ons, -ez) und im Infinitiv appe<b class="l1">l</b>er.'}))
 +merk('⭐ Merkkasten: Die ll-Regel',`<ul><li><b>Doppel-l</b>, wenn man die Endung <b>nicht hört</b>: ${F('j’appelle')} ${F('tu appelles')} ${F('il appelle')} ${F('ils appellent')}</li><li><b>Ein l</b>, wenn man die Endung <b>hört</b>: ${F('nous appelons')} ${F('vous appelez')}</li><li>Auch der Infinitiv hat nur <b>ein l</b>: <span class="fr">appeler</span> (nicht „appeller“!)</li><li>Es sind genau die Formen mit <b>orangem Hintergrund</b> – dieselben, die gleich klingen!</li></ul>`)
 +card('s’appeler – heißen','🙋',`<p>Das kennst du schon! <span class="fr">s’appeler</span> = heißen (wörtlich: sich rufen):</p><table class="t"><tr><td>${F('Je m’appelle Clara.')}</td><td>Ich heiße Clara.</td></tr><tr><td>${F('Tu t’appelles comment?')}</td><td>Wie heißt du?</td></tr><tr><td>${F('Il s’appelle Karim.')}</td><td>Er heißt Karim.</td></tr><tr><td>${F('Elle s’appelle Jade.')}</td><td>Sie heißt Jade.</td></tr></table><p class="legend">Auch hier: Doppel-l bei stummer Endung (m’appe<b>ll</b>e, t’appe<b>ll</b>es, s’appe<b>ll</b>e).</p>`)
 +attn('<ul><li>Nicht überall „appell“ schreiben! <s>nous appellons</s> → <b>nous appelons</b>, <s>vous appellez</s> → <b>vous appelez</b></li><li>Infinitiv: <s>appeller</s> → <b>appeler</b></li><li>Vor Vokal: <s>je appelle</s> → <b>j’appelle</b></li></ul>'),
ex:[
 seg('ll oder l?',['ll','l'],[['j’appe__e','ll'],['nous appe__ons','l'],['tu appe__es','ll'],['vous appe__ez','l'],['ils appe__ent','ll']],'ll bei stummer Endung (-e, -es, -ent), l bei -ons und -ez.'),
 seg('ll oder l?',['ll','l'],[['appe__er (Infinitiv)','l'],['il appe__e','ll'],['elles appe__ent','ll'],['je m’appe__e','ll']],'Infinitiv appeler: ein l. Sonst bei stummer Endung: ll.'),
 gap('Setze die richtige Form ein.','Nous {0} Monsieur Martel.',[['appelons','appellons','appelont','appellez']],'nous → hörbare Endung -ons → ein l: nous appelons.'),
 gap('Setze die richtige Form ein.','Tu {0} Clara?',[['appelles','appeles','appellez','appelez']],'tu → stumme Endung -es → ll: tu appelles.'),
 gap('Setze die richtige Form ein.','Vous {0} Madame Fournier?',[['appelez','appellez','appelles','appelons']],'vous → hörbare Endung -ez → ein l: vous appelez.'),
 gap('Setze die richtige Form ein.','Léo et Lucas {0} Noah.',[['appellent','appelent','appellont','appelons']],'ils → stumme Endung -ent → ll: ils appellent.'),
 wr('Konjugiere: <b>je</b> + appeler',['j’appelle','appelle'],'j’appelle – j’ vor Vokal und ll.',{strict:true}),
 wr('Konjugiere: <b>nous</b> + appeler',['nous appelons','appelons'],'nous appelons – nur ein l!',{strict:true}),
 wr('Konjugiere: <b>ils</b> + appeler',['ils appellent','appellent'],'ils appellent – ll, Endung -ent.',{strict:true}),
 mc('Wie schreibt man den Infinitiv?',['appeler','appeller','apeler','appelé'],'appeler – nur ein l (die Endung -er hört man!).',{fr:true}),
 mc('Was bedeutet «Il s’appelle Noah.»?',['Er heißt Noah.','Er ruft Noah.','Er ruft Noah an.','Er stellt Noah vor.'],'s’appeler = heißen.',{say:'Il s’appelle Noah.'}),
]},
/* 5 */

{id:'leicht',kind:'Training ★',icon:'🌱',title:'Training: leicht',sub:'Endungen sicher einsetzen',lv:1,
html:merk('🔁 Kurz wiederholt',ENDT+'<p style="margin-top:8px">Stamm = Infinitiv minus -er · <b>j’</b> vor Vokal.</p>','blue'),
ex:[
 gap('Setze die Endung ein.','Tu écout{0} la musique?',[['es','ez','e']],'tu → -es.'),
 gap('Setze die Endung ein.','Nous parl{0} avec Jade.',[['ons','ez','ent']],'nous → -ons.'),
 gap('Setze die Endung ein.','Elles regard{0} le globe.',[['ent','ont','e']],'elles → -ent.'),
 gap('Setze die Endung ein.','Vous téléphon{0} à Samira?',[['ez','es','ons']],'vous → -ez.'),
 gap('Setze die Endung ein.','Je présent{0} Lucas.',[['e','es','ent']],'je → -e.'),
 gap('Setze die Endung ein.','Il appell{0} Clara.',[['e','es','ent']],'il → -e: il appelle.'),
 seg('Welches Pronomen passt? (Manchmal passen mehrere – wähle das eine, das hier steht.)',['tu','nous','vous','ils'],[['… regardez','vous'],['… écoutons','nous'],['… parles','tu'],['… téléphonent','ils']],'vous -ez · nous -ons · tu -es · ils -ent.'),
 mt('Verbinde die Satzhälften.',[['Je','regarde des B.D.'],['Tu','parles français?'],['Nous','écoutons un CD.'],['Vous','présentez la classe.']],'je -e · tu -es · nous -ons · vous -ez.',{say:[['','Je regarde des B.D. Tu parles français? Nous écoutons un CD. Vous présentez la classe.']]}),
 mc('Welche Form passt? «Les filles … à Karim.»',['téléphonent','téléphonont','téléphone','téléphonez'],'les filles = elles → -ent.',{fr:true}),
 mc('Welche Form passt? «… regarde la photo.»',['Je','Nous','Vous','Ils'],'regarde passt zu je (und il/elle/on).',{fr:true}),
]},
/* 7 */
{id:'mittel',kind:'Training ★★',icon:'🌿',title:'Training: mittel',sub:'Formen selbst schreiben und Sätze bauen',lv:2,
html:tip('Jetzt schreibst du die Formen selbst. <b>Achtung:</b> In diesen Aufgaben zählen die Akzente mit – wie in der Klassenarbeit!','✍️'),
ex:[
 gapw('Schreibe die richtige Form (Verb in Klammern).','Lucas {0} des photos. (regarder)',[['regarde']],'Lucas = il → regarde.',{strict:true}),
 gapw('Schreibe die richtige Form (Verb in Klammern).','Nous {0} la musique de Jade. (écouter)',[['écoutons']],'nous écoutons – mit é!',{strict:true}),
 gapw('Schreibe die richtige Form (Verb in Klammern).','Tu {0} à Clara? (téléphoner)',[['téléphones']],'tu téléphones – zwei Akzente, Endung -es.',{strict:true}),
 gapw('Schreibe die richtige Form (Verb in Klammern).','Les filles {0} avec Monsieur Martel. (parler)',[['parlent']],'les filles = elles → parlent.',{strict:true}),
 gapw('Schreibe die richtige Form (Verb in Klammern).','Vous {0} l’école. (présenter)',[['présentez']],'vous présentez.',{strict:true}),
 gapw('Schreibe die richtige Form (Verb in Klammern).','{0} un CD. (je / écouter)',[['J’écoute',"J'écoute"]],'Vor Vokal: J’écoute.',{strict:true}),
 gapw('Schreibe die richtige Form (Verb in Klammern).','Théo et moi, nous {0} les figurines. (regarder)',[['regardons']],'Théo et moi = nous → regardons.',{strict:true}),
 gapw('Schreibe die richtige Form (Verb in Klammern).','Karim {0} allemand et français. (parler)',[['parle']],'Karim = il → parle.',{strict:true}),
 ord('Bilde den Satz.',['Nous','regardons','des','photos','.'],'Nous regardons des photos.'),
 ord('Bilde den Satz.',['Clara et Jade','téléphonent','à','Yasmine','.'],'Clara et Jade téléphonent à Yasmine.'),
 ord('Bilde die Frage.',['Vous','parlez','français','?'],'Vous parlez français?'),
]},
/* 8 */
{id:'schwer',kind:'Training ★★★',icon:'🌳',title:'Training: schwer',sub:'Konjugieren, übersetzen, Texte – Klassenarbeitsniveau',lv:3,
html:tip('Klassenarbeitsniveau: ganze Verben konjugieren, übersetzen und Texte ergänzen. Akzente zählen mit!','🏋️'),
ex:[
 gapw('Konjugiere <b>écouter</b>.','j’{0}<br>tu {1}<br>il {2}<br>nous {3}<br>vous {4}<br>ils {5}',[['écoute'],['écoutes'],['écoute'],['écoutons'],['écoutez'],['écoutent']],'écoute · écoutes · écoute · écoutons · écoutez · écoutent – überall mit é.',{strict:true,say:'j’écoute, tu écoutes, il écoute, nous écoutons, vous écoutez, ils écoutent'}),
 gapw('Konjugiere <b>téléphoner</b>.','je {0}<br>tu {1}<br>elle {2}<br>nous {3}<br>vous {4}<br>elles {5}',[['téléphone'],['téléphones'],['téléphone'],['téléphonons'],['téléphonez'],['téléphonent']],'Stamm téléphon- + e, es, e, ons, ez, ent.',{strict:true,say:'je téléphone, tu téléphones, elle téléphone, nous téléphonons, vous téléphonez, elles téléphonent'}),
 gapw('Konjugiere <b>appeler</b>.','j’{0}<br>tu {1}<br>il {2}<br>nous {3}<br>vous {4}<br>ils {5}',[['appelle'],['appelles'],['appelle'],['appelons'],['appelez'],['appellent']],'ll bei stummer Endung, l bei -ons und -ez.',{strict:true,say:'j’appelle, tu appelles, il appelle, nous appelons, vous appelez, ils appellent'}),
 wr('Übersetze: „Wir hören eine CD.“',['Nous écoutons un CD.','On écoute un CD.'],'Nous écoutons un CD. – le CD ist männlich → un CD.',{strict:true}),
 wr('Übersetze: „Sprichst du Französisch?“',['Tu parles français?','Est-ce que tu parles français?','Parles-tu français?'],'Tu parles français? – tu + -es.',{strict:true}),
 wr('Übersetze: „Sie (Jade und Clara) telefonieren mit Karim.“',['Elles téléphonent à Karim.','Jade et Clara téléphonent à Karim.','Clara et Jade téléphonent à Karim.'],'Elles téléphonent à Karim. – téléphoner à …',{strict:true}),
 wr('Übersetze: „Ich stelle mein Zimmer vor.“',['Je présente ma chambre.'],'Je présente ma chambre.',{strict:true}),
 gapw('Ergänze den Text mit den Verben in Klammern.','À la maison, je {0} (regarder) des B.D. et j’{1} (écouter) des CD. Théo et moi, nous {2} (parler) ensemble. Et toi, tu {3} (téléphoner) à Lucas?',[['regarde'],['écoute'],['parlons'],['téléphones']],'regarde · écoute · parlons · téléphones.',{strict:true}),
 mt('Welche Form gehört zu welchem Pronomen?',[['je','présente'],['tu','présentes'],['nous','présentons'],['vous','présentez'],['ils','présentent']],'e – es – ons – ez – ent.',{say:[['','je présente, tu présentes, nous présentons, vous présentez, ils présentent']]}),
 wr('Setze in den Plural: «Il écoute la guitare.» → Ils …',['Ils écoutent la guitare.'],'il écoute → ils écoutent.',{strict:true}),
]},
/* 9 */
{id:'fehler',kind:'Fehlerdetektiv',icon:'🕵️',title:'Fehlerdetektiv: die Heft-Fehler',sub:'Genau diese Fehler standen im Heft – jetzt findest du sie!',lv:2,
html:attn(`<table class="t"><tr><th>✗ falsch</th><th>✓ richtig</th><th>Warum?</th></tr>
 <tr><td><s>telephones|e</s></td><td><span class="fr">téléphon|e</span></td><td>Stamm = Infinitiv minus -er: téléphon|er</td></tr>
 <tr><td><s>telephoner</s></td><td>${F('téléphoner')}</td><td>zwei Akzente é</td></tr>
 <tr><td><s>nous appellons</s></td><td>${F('nous appelons')}</td><td>Endung hörbar → nur ein l</td></tr>
 <tr><td><s>appeller</s></td><td>${F('appeler')}</td><td>Infinitiv mit einem l</td></tr>
 <tr><td><s>nous regardonz</s></td><td>${F('nous regardons')}</td><td>Endung -ons (mit s)</td></tr>
 <tr><td><s>ils regardont</s></td><td>${F('ils regardent')}</td><td>Endung -ent (-ont gibt es nur bei ils sont)</td></tr>
 <tr><td><s>tu présentez</s></td><td>${F('tu présentes')}</td><td>tu → -es; -ez gehört zu vous</td></tr>
 <tr><td><s>ecouter, presenter</s></td><td>${F('écouter')} ${F('présenter')}</td><td>Akzente nicht vergessen</td></tr></table>`,'Attention! Die Fehler aus dem Heft')
 +tip('<b>Selbst-Check für jede Verbform:</b> 1. Stamm richtig? (Infinitiv minus -er, Akzente!) 2. Endung passt zur Person? (e, es, e, ons, ez, ent) 3. Bei appeler: ll oder l?','🔍'),
ex:[
 det('Fehlerdetektiv: Finde die Fehler im Hefteintrag.','je [telephonese|téléphone] · tu téléphones · il téléphone · nous [téléphononz|téléphonons] · vous téléphonez · ils [téléphonont|téléphonent]','téléphone (Stamm téléphon-) · téléphonons (-ons) · téléphonent (-ent).',{speak:false}),
 det('Fehlerdetektiv: Finde die Fehler bei appeler.','j’appelle · tu appelles · il appelle · nous [appellons|appelons] · vous [appellez|appelez] · ils appellent','Bei nous und vous hört man die Endung → nur ein l.',{speak:false}),
 det('Fehlerdetektiv: Finde die Fehler bei présenter.','je présente · tu [présentez|présentes] · il présente · nous [présentonz|présentons] · vous présentez · ils [présentont|présentent]','tu présentes · nous présentons · ils présentent.',{speak:false}),
 det('Fehlerdetektiv: Finde die Fehler im Text.','Clara et Jade [regardont|regardent] des photos. Nous [ecoutons|écoutons] un CD. Tu [parlez|parles] français? Je [telephone|téléphone] à Karim.','regardent · écoutons · parles · téléphone.'),
 mc('Was ist der Stamm von téléphoner?',['téléphon-','telephones-','téléphone-','téléph-'],'Infinitiv minus -er: téléphon|er → téléphon-. Im Heft stand fälschlich „telephones“.'),
 mc('Welche Form ist richtig?',['nous appelons','nous appellons','nous appelonz','nous appellonz'],'nous appelons: ein l (Endung hörbar) und -ons.',{fr:true}),
 mc('Welche Form ist richtig?',['ils regardent','ils regardont','ils regardents','ils regarde'],'ils → -ent. „-ont“ gibt es nur bei ils sont.',{fr:true}),
 wr('Verbessere: «tu présentez»',['tu présentes'],'tu → -es.',{strict:true}),
 wr('Verbessere: «vous appellez»',['vous appelez'],'vous → hörbare Endung -ez → ein l.',{strict:true}),
 wr('Verbessere: «nous ecoutonz»',['nous écoutons'],'Akzent é und Endung -ons.',{strict:true}),
]},
];
window.TEST_EX=[
 gapw('Setze die richtige Form ein (Verb in Klammern).','1. Tu {0} (regarder) des photos. 2. Nous {1} (écouter) un CD. 3. Clara {2} (parler) avec Yasmine. 4. Vous {3} (présenter) la classe. 5. Les élèves {4} (regarder) le globe. 6. Je {5} (téléphoner) à Karim.',[['regardes'],['écoutons'],['parle'],['présentez'],['regardent'],['téléphone']],'regardes · écoutons · parle · présentez · regardent · téléphone.',{strict:true,say:'Tu regardes des photos. Nous écoutons un CD. Clara parle avec Yasmine. Vous présentez la classe. Les élèves regardent le globe. Je téléphone à Karim.',ref:'heftverben',tag:'Endungen'}),
 gapw('Konjugiere <b>parler</b>.','je {0}<br>tu {1}<br>on {2}<br>nous {3}<br>vous {4}<br>elles {5}',[['parle'],['parles'],['parle'],['parlons'],['parlez'],['parlent']],'parle · parles · parle · parlons · parlez · parlent.',{strict:true,ref:'bauplan',tag:'Konjugation',say:'je parle, tu parles, on parle, nous parlons, vous parlez, elles parlent'}),
 gapw('appeler: Schreibe die Formen.','nous {0}<br>ils {1}<br>tu {2}',[['appelons'],['appellent'],['appelles']],'nous appelons (l) · ils appellent (ll) · tu appelles (ll).',{strict:true,ref:'appeler',tag:'appeler: ll/l',say:'nous appelons, ils appellent, tu appelles'}),
 det('Fehlerdetektiv: Finde die 4 Fehler.','Les élèves [écoutont|écoutent] Monsieur Martel. Tu [téléphonez|téléphones] à Léo? Nous [appellons|appelons] Samira. Vous [presentez|présentez] la classe.','écoutent · téléphones · appelons · présentez.',{ref:'fehler',tag:'Fehler finden'}),
 wr('Übersetze: „Ihr schaut die Fotos an.“',['Vous regardez les photos.'],'Vous regardez les photos.',{strict:true,ref:'schwer',tag:'Übersetzen'}),
];
/* Pro Durchgang: so viele Aufgaben je Kapitel (Rest = Reserve-Pool); Pflichtaufgaben zu den Heftfehlern */
H.setRun({entdecken:2,bauplan:3,heftverben:3,appeler:3,leicht:4,mittel:4,schwer:4,fehler:3},{bauplan:[0],heftverben:[9],appeler:[0],fehler:[0,1,2],test:[2,3]});
/* INTRO */
H.setIntro({
_lesson:{t:'Verben auf -er: Stamm + Endung',
 was:'Die meisten französischen Verben enden auf <b>-er</b>: regarder, écouter, parler … Sie funktionieren alle nach demselben <b>Bauplan</b>: <b>Stamm + Endung</b>.',
 warum:'In der Arbeit musst du Verben aus dem Heft konjugieren (regarder, présenter, écouter, téléphoner, parler, appeler) und in Sätze einsetzen. Mit dem Bauplan schaffst du jedes davon.',
 schritte:['Nimm den Infinitiv (die Grundform): <b>regarder</b>.','Streiche <b>-er</b> weg → Stamm: <b>regard</b>.','Häng die Endung an, die zur Person passt: je regard<b>e</b>, nous regard<b>ons</b> …'],
 tab:'<table class="cj"><tr><td>je regard<b>e</b></td><td>-e (stumm)</td></tr><tr><td>tu regard<b>es</b></td><td>-es (stumm)</td></tr><tr><td>il / elle / on regard<b>e</b></td><td>-e (stumm)</td></tr><tr><td>nous regard<b>ons</b></td><td>-ons (hörbar)</td></tr><tr><td>vous regard<b>ez</b></td><td>-ez (hörbar)</td></tr><tr><td>ils / elles regard<b>ent</b></td><td>-ent (stumm!)</td></tr></table>',
 bsp:[['Je regarde des photos.','Ich schaue Fotos an.'],['Tu écoutes un CD?','Hörst du eine CD?'],['On parle français.','Wir sprechen Französisch. (on → -e)'],['Nous téléphonons à Clara.','Wir telefonieren mit Clara.'],['Vous présentez la classe.','Ihr stellt die Klasse vor.'],['Ils écoutent la musique.','Sie hören die Musik.']],
 merk:'Stamm + Endung: -e, -es, -e, -ons, -ez, -ent',
 fallen:['<b>tu</b> → -es, <b>vous</b> → -ez. Nicht verwechseln: tu présent<b>es</b>, vous présent<b>ez</b>.','<b>ils / elles</b> → <b>-ent</b> (stumm), nicht -ont! (-ont gibt es nur bei ils sont.)','<b>nous</b> → -ons mit <b>s</b>, nicht -onz.','<b>on</b> → wie il: on regard<b>e</b>, on <b>est</b>.','<b>appeler</b>: ll bei stummer Endung (j’appelle), l bei -ons / -ez (nous appelons).','Vor Vokal: je → <b>j’</b> (j’écoute, j’appelle).'],
 check:['Wer tut es? → Pronomen.','Stamm bilden (Infinitiv minus -er).','Passende Endung anhängen – Akzente vom Infinitiv mitnehmen (téléphoner → je téléphone).']},
entdecken:{rule:"Stamm (Infinitiv minus -er) + Endung: je -e, tu -es, il / elle / on -e, nous -ons, vous -ez, ils / elles -ent.",t:'Entdecken: Was machen sie?',
 was:'Die Kinder machen verschiedene Dinge: Fotos anschauen, CDs hören, telefonieren … Schau dir die Verben an: Was bleibt gleich, was ändert sich?',
 schritte:['Lies die Sätze und hör sie dir an.','Vergleiche die Verben: regard<b>e</b>, regard<b>ent</b> …','Der Anfang (Stamm) bleibt gleich, nur das Ende (Endung) ändert sich.'],
 bsp:[['Clara regarde des photos.','Clara schaut Fotos an.'],['Théo écoute un CD.','Théo hört eine CD.'],['Jade téléphone à Yasmine.','Jade telefoniert mit Yasmine.'],['Noah et Karim parlent français.','Noah und Karim sprechen Französisch.']],
 merk:'Der Stamm bleibt gleich – nur die Endung passt sich der Person an.',
 fallen:['Noah et Karim (mehrere) → parl<b>ent</b>, nicht parle.'],
 check:['Lesen und hören.','Stamm und Endung erkennen.','Fragen beantworten.']},
bauplan:{rule:"Stamm (Infinitiv minus -er) + Endung: je -e, tu -es, il / elle / on -e, nous -ons, vous -ez, ils / elles -ent.",t:'Der Bauplan: Stamm + Endung',
 was:'So baust du jede Form eines -er-Verbs – Schritt für Schritt.',
 schritte:['Infinitiv: <b>parler</b>.','-er weg → Stamm <b>parl</b>.','Endung dazu: je parl<b>e</b>, tu parl<b>es</b>, il parl<b>e</b>, nous parl<b>ons</b>, vous parl<b>ez</b>, ils parl<b>ent</b>.'],
 bsp:[['je parle','ich spreche'],['tu parles','du sprichst'],['elle parle','sie spricht'],['nous parlons','wir sprechen'],['vous parlez','ihr sprecht'],['elles parlent','sie sprechen']],
 merk:'-e, -es, -e, -ons, -ez, -ent',
 fallen:['-e, -es und -ent hört man nicht – parle, parles, parlent klingen gleich! Du musst trotzdem die richtige Endung schreiben.','-ent bei ils / elles ist stumm, nicht wie „-ent“ im Deutschen sprechen.'],
 check:['Pronomen ansehen.','Stamm bilden.','Endung aus dem Merksatz anhängen.']},
heftverben:{rule:"Stamm (Infinitiv minus -er) + Endung: je -e, tu -es, il / elle / on -e, nous -ons, vous -ez, ils / elles -ent.",t:'Die Verben aus deinem Heft',
 was:'Diese Verben musst du für die Arbeit können: <b>regarder</b> (anschauen), <b>présenter</b> (vorstellen), <b>écouter</b> (hören), <b>téléphoner</b> (telefonieren), <b>parler</b> (sprechen).',
 schritte:['Stamm bilden: regard-, présent-, écout-, téléphon-, parl-.','Akzente aus dem Infinitiv bleiben: <b>é</b>couter → j’<b>é</b>coute, t<b>é</b>l<b>é</b>phoner → je t<b>é</b>l<b>é</b>phone.','Bei écouter (Vokal am Anfang): je → <b>j’</b>écoute.'],
 bsp:[['je présente','ich stelle vor'],['j’écoute','ich höre'],['tu téléphones','du telefonierst'],['nous regardons','wir schauen an'],['ils parlent','sie sprechen']],
 merk:'Akzente vom Infinitiv immer mitnehmen – und j’ vor Vokal.',
 fallen:['Stamm von téléphoner ist <b>téléphon-</b> (nicht „telephones“).','<b>je écoute</b> ✗ → <b>j’écoute</b>.'],
 check:['Verb hören und nachsprechen.','Stamm + Endung.','Akzente prüfen.']},
appeler:{rule:"appeler: Endung stumm (-e, -es, -ent) → ll (j’appelle). Endung hörbar (-ons, -ez, -er) → ein l (nous appelons).",t:'appeler: mal ll, mal l',
 was:'<b>appeler</b> (rufen, anrufen) ist fast regelmäßig – aber es hat mal <b>ll</b> und mal <b>l</b>. Auch <b>s’appeler</b> (heißen) funktioniert so: je m’appe<b>ll</b>e.',
 schritte:['Hörst du die Endung <b>nicht</b> (-e, -es, -ent)? → <b>ll</b>: j’appe<b>ll</b>e, tu appe<b>ll</b>es, il appe<b>ll</b>e, ils appe<b>ll</b>ent.','Hörst du die Endung (-ons, -ez, -er)? → nur <b>ein l</b>: nous appe<b>l</b>ons, vous appe<b>l</b>ez, appe<b>l</b>er.'],
 tab:'<table class="cj"><tr><td>j’appe<b>ll</b>e</td><td>tu appe<b>ll</b>es</td></tr><tr><td>il / elle / on appe<b>ll</b>e</td><td>nous appe<b>l</b>ons</td></tr><tr><td>vous appe<b>l</b>ez</td><td>ils / elles appe<b>ll</b>ent</td></tr></table>',
 bsp:[['J’appelle Clara.','Ich rufe Clara an.'],['Nous appelons Monsieur Martel.','Wir rufen Monsieur Martel an.'],['Vous appelez Jade?','Ruft ihr Jade an?'],['Ils appellent Karim.','Sie rufen Karim an.'],['Je m’appelle Léo.','Ich heiße Léo.']],
 merk:'Endung stumm (-e, -es, -ent) → ll. Endung hörbar (-ons, -ez, -er) → l.',
 fallen:['<b>nous appellons</b> ✗ → nous appe<b>l</b>ons.','<b>appeller</b> ✗ → appe<b>l</b>er (Infinitiv mit einem l).','<b>je m’apelle</b> ✗ → je m’appe<b>ll</b>e (zwei p, zwei l).'],
 check:['Endung bestimmen.','Hörbar oder stumm?','ll oder l schreiben – und immer zwei p.']},
leicht:{rule:"Stamm (Infinitiv minus -er) + Endung: je -e, tu -es, il / elle / on -e, nous -ons, vous -ez, ils / elles -ent.",t:'Training ★: Endungen wählen',
 was:'Wähle die richtige Form. So lernst du die Endungen.',
 schritte:['Wer? → Pronomen (bei Namen: il, elle, ils, elles).','Endung aus dem Merksatz.','Antippen.'],
 bsp:[['je regarde','ich schaue an'],['tu parles','du sprichst'],['nous écoutons','wir hören'],['elles téléphonent','sie telefonieren']],
 merk:'-e, -es, -e, -ons, -ez, -ent',
 fallen:['tu -es / vous -ez nicht verwechseln.'],
 check:['Pronomen.','Endung.','Antippen.']},
mittel:{rule:"Stamm (Infinitiv minus -er) + Endung: je -e, tu -es, il / elle / on -e, nous -ons, vous -ez, ils / elles -ent.",t:'Training ★★: Formen schreiben',
 was:'Jetzt schreibst du die Formen selbst. Hier zählen die Akzente mit – wie in der Klassenarbeit.',
 schritte:['Stamm bilden (mit Akzenten!).','Endung anhängen.','Bei appeler: ll oder l?'],
 bsp:[['vous écoutez','ihr hört'],['je téléphone','ich telefoniere'],['ils présentent','sie stellen vor'],['nous appelons','wir rufen an']],
 merk:'Akzente gehören zum Wort: écouter, téléphoner, présenter.',
 fallen:['„telephone“ ohne Akzente zählt als Fehler.','„ils presentont“ ✗ → ils présent<b>ent</b>.'],
 check:['Stamm.','Endung.','Akzente.']},
schwer:{rule:"Stamm (Infinitiv minus -er) + Endung: je -e, tu -es, il / elle / on -e, nous -ons, vous -ez, ils / elles -ent.",t:'Training ★★★: konjugieren und übersetzen',
 was:'Klassenarbeitsniveau: ganze Verben konjugieren, Sätze übersetzen, Texte ergänzen.',
 schritte:['Wer tut es?','Verb finden, Stamm + Endung.','Rest des Satzes übersetzen – Akzente!'],
 bsp:[['Nous écoutons un CD.','Wir hören eine CD.'],['On écoute un CD.','Wir hören eine CD. (auch richtig)'],['Clara et Jade regardent des photos.','Clara und Jade schauen Fotos an.'],['Tu présentes Karim?','Stellst du Karim vor?']],
 merk:'„Wir …“ = nous …-ons oder on …-e – beides richtig.',
 fallen:['on écout<b>e</b> – nicht on écoutons.','Mehrere Namen → -ent.'],
 check:['Pronomen.','Verbform.','Satz prüfen.']},
fehler:{rule:"Stamm (Infinitiv minus -er) + Endung: je -e, tu -es, il / elle / on -e, nous -ons, vous -ez, ils / elles -ent.",t:'Fehlerdetektiv: die Heft-Fehler',
 was:'Diese Fehler standen in deinem Heft. Finde sie in den Sätzen – dann passieren sie dir in der Arbeit nicht mehr.',
 schritte:['Jedes Verb ansehen.','Stamm richtig? Endung passt zur Person? Akzente da?','Fehler antippen.'],
 bsp:[['je téléphone','Stamm ist téléphon- (nicht <s>telephones-</s>) + Endung -e'],['nous appelons','nicht: <s>nous appellons</s> – Endung hörbar → ein l'],['ils regardent','nicht: <s>ils regardont</s> – ils → -ent'],['tu présentes','nicht: <s>tu présentez</s> – tu → -es']],
 merk:'Stamm (mit Akzenten) + passende Endung – bei appeler ll/l prüfen.',
 fallen:['nous -on<b>s</b>, nicht -onz.'],
 check:['Lesen.','Verb prüfen.','Antippen.']}
});
(function(){const W=window,V=window.V;
/* Bildliche Erklärungen (feste Vorlage) – Verben auf -er */
H.patchIntro({
_lesson:{tab:'',vis:V.legoGrid('regarder'),
 was:'Jedes -er-Verb = <b>Stamm</b> + <b>Endung</b>, wie Lego.',
 warumVis:'<div class="aset">'+V.lego('regard','er',{ear:false})+' <span class="big-ic">→</span> '+V.lego('regard','ons')+'</div>',
 warum:'Ein Bauplan für alle: regarder, écouter, parler, présenter, téléphoner.',
 schritte:[[V.lego('regard','er',{ear:false}),'-er weg → <b>Stamm</b>'],[V.b('nous','p'),'Wer?'],[V.lego('regard','ons'),'passende <b>Endung</b> dran']],
 merk:'Stamm + Endung: -e, -es, -e, -ons, -ez, -ent',
 fallen:[['ils regardont','ils regardent','ils → <b>-ent</b> (stumm).'],['je écoute','j’écoute','Vokal → <b>j’</b>.'],['nous regardonz','nous regardons','nous → <b>-ons</b>.']]},
entdecken:{vis:'<div class="aset">'+V.who('Clara')+'</div>'+V.train('Clara/s|regarde/v|des photos./r')+V.train('Ils/s|écoutent/v|des CD./r'),
 was:'Was machen die Kinder? Fotos ansehen, CDs hören, telefonieren …',
 warum:'Der Stamm bleibt gleich – nur die Endung ändert sich.',
 schritte:[['<span class="big-ic">📖</span>','Sätze lesen'],[V.lego('regard','e'),'Stamm finden'],['<span class="big-ic">🎨</span>','Endung ansehen (orange)']],
 fallen:[['Clara regarder des photos.','Clara regarde des photos.','Nicht die Grundform – Endung -e.']]},
bauplan:{parts:[V.onPart('er')],vis:V.legoGrid('parler'),
 was:'So baust du jede Form – Schritt für Schritt.',
 warumVis:'<div class="aset">'+V.lego('parl','e')+V.lego('parl','es')+V.lego('parl','ent')+' <span class="big-ic">≈</span> „parl“</div>',
 warum:'-e, -es, -ent hört man nicht – trotzdem muss man sie schreiben.',
 schritte:[[V.lego('parl','er',{ear:false}),'-er streichen'],[V.b('vous','p'),'Person bestimmen'],[V.lego('parl','ez'),'Endung anhängen']],
 fallen:[['vous parles','vous parlez','vous → <b>-ez</b>.'],['tu parle','tu parles','tu → <b>-es</b>.']]},
heftverben:{vis:'<div class="aset">'+[['regard','er','anschauen'],['présent','er','vorstellen'],['écout','er','hören'],['téléphon','er','telefonieren'],['parl','er','sprechen']].map(v=>'<span class="vcard">'+V.lego(v[0],v[1],{ear:false})+'<small>'+v[2]+'</small></span>').join('')+'</div>',
 was:'Diese 5 Verben brauchst du für die Arbeit.',
 warum:'Akzente gehören zum Stamm – sie bleiben in jeder Form.',
 schritte:[[V.lego('écout','er',{ear:false}),'Stamm mit Akzent'],[V.b('j’','p'),'Vokal → j’'],[V.lego('écout','e'),'Endung dran']],
 merk:'Akzente immer mitnehmen – und j’ vor Vokal.',
 fallen:[['je ecoute','j’écoute','j’ + Akzent é.'],['il telephone','il téléphone','zwei Akzente: é, é.']]},
appeler:{tab:'',vis:V.appeler(),
 was:'<b>appeler</b> hat mal <b>ll</b>, mal <b>l</b>.',
 warum:'Hört man die Endung nicht 🔇 → ll. Hört man sie 🔊 → l.',
 schritte:[['<span class="big-ic">👂</span>','Endung hörbar?'],['<span class="big-ic">🔇</span>','nein (-e, -es, -ent) → <b>ll</b>'],['<span class="big-ic">🔊</span>','ja (-ons, -ez, -er) → <b>l</b>']],
 fallen:[['nous appellons','nous appelons','-ons hört man → ein <b>l</b>.'],['je m’apelle','je m’appelle','stumme Endung → <b>ll</b> (und pp).']]},
leicht:{vis:V.legoGrid('écouter',{legend:false}),
 was:'Wähle die richtige Form.',
 warum:'So prägst du dir die Endungen ein.',
 schritte:[[V.b('ils','p'),'Wer?'],['<span class="big-ic">🧩</span>','passende Endung'],['<span class="big-ic">👆</span>','antippen']],
 fallen:[['ils écoute','ils écoutent','ils → -ent.']]},
mittel:{vis:V.train('Nous/s|téléphonons/v|à Clara./r',{labels:true}),
 was:'Du schreibst die Formen selbst – Akzente zählen.',
 warum:'In der Arbeit ist ein fehlender Akzent ein Fehler.',
 schritte:[[V.lego('téléphon','er',{ear:false}),'Stamm (mit Akzenten)'],['<span class="big-ic">🧩</span>','Endung'],['<span class="big-ic">é</span>','Akzente prüfen']],
 fallen:[['nous telephonons','nous téléphonons','Akzente bleiben.']]},
schwer:{vis:'<div class="cmp2"><span class="c2-f">🇩🇪</span>'+V.train('Wir/s|hören/v|Musik./r',{say:false})+'</div><div class="cmp2"><span class="c2-f">🇫🇷</span>'+V.train('Nous/s|écoutons/v|la musique./r')+'</div>',
 was:'Konjugieren und übersetzen wie in der Arbeit.',
 warum:'„Wir“ = nous …-ons oder on …-e – beides richtig.',
 schritte:[['<span class="big-ic">🇩🇪</span>','Wer?'],[V.lego('écout','ons'),'Stamm + Endung'],[V.b('la musique','r'),'Rest']],
 fallen:[['on écoutons','on écoute','on → Form von il: <b>-e</b>.']]},
fehler:{vis:V.vs('ils/p|regardont/v','ils/p|regardent/v'),
 was:'Diese Fehler standen in deinem Heft – finde sie.',
 warum:'Dann passieren sie dir in der Arbeit nicht mehr.',
 schritte:[['<span class="big-ic">🔍</span>','Stamm prüfen (Akzente?)'],['<span class="big-ic">🧩</span>','Endung prüfen'],['<span class="big-ic">ll/l</span>','bei appeler: ll oder l?']],
 fallen:[['nous regardonz','nous regardons','-ons mit s.'],['vous appellez','vous appelez','-ez hört man → ein l.']]}
});

})();

})();
window.HUBCAP("verben-er");
(function(){
/* Lektion: Texte schreiben – C'est moi & C'est ma chambre */
const {F,G,conj,dlg,merk,attn,tip,hoer,card,reveal,tabs,track,steps,grp,ob,room,spk,spkLines,writer}=H;
const {mc,pick,gap,gapw,ord,wr,mt,dl,clk,mark,mul,seg,tf,det}=X;const LS=window.LS;
window.LESSON={slug:'texte',readAu:true,title:'Texte schreiben',fr:'C’est moi! · C’est ma chambre!',icon:'✍️',color:'#ca8a04',testN:16,
 intro:'In der Klassenarbeit schreibst du einen kurzen Text oder Dialog: <b>dich vorstellen</b> oder <b>dein Zimmer beschreiben</b>. Hier liest du Mustertexte (mit 🔊 für die Aussprache), sammelst Bausteine, baust Sätze – übst Lückentexte mit Kästchen <b>1</b> <b>2</b> <b>3</b> wie im Test – und schreibst zum Schluss Zeile für Zeile nach deutschen Vorgaben.'};
room('jade','La chambre de Jade',[
 ['poster',8,10,42,'des posters',2],['photo',232,22,34,'des photos',2],['hamac',2,94,88,'un hamac'],['lit',90,118,92,'un lit'],
 ['table',186,118,72,'une table'],['ordinateur',204,104,36,'un ordinateur'],['chaise',250,132,46,'une chaise'],
 ['armoire',306,96,72,'une armoire'],['etagere',300,4,94,'une étagère'],['livre',306,10,27,'des livres',3],['bd',306,54,27,'des B.D.',3],
 ['minichaine',58,184,40,'une minichaîne'],['cd',104,198,22,'des CD',3],['pierre',196,190,26,'des pierres (la collection)',3]],{wx:140,wall:'#ede9fe'});
window.TRACKS={
 leo:{title:'Léo: «C’est moi!»',kind:'Mustertext 1',open:true,intro:'Lies mit (🔊 = Aussprache). Achte darauf, wie Léo seinen Text aufbaut.',lines:[
  ['Léo','Salut! Je me présente: c’est moi, Léo.','Hallo! Ich stelle mich vor: Das bin ich, Léo.'],
  ['Léo','Je suis de Berlin.','Ich komme aus Berlin.'],
  ['Léo','Je suis élève à Strasbourg. Je suis en sixième A.','Ich bin Schüler in Straßburg. Ich bin in der 6A.'],
  ['Léo','Le professeur de français, c’est Monsieur Martel. Il est très cool.','Der Französischlehrer ist Herr Martel. Er ist sehr cool.'],
  ['Léo','Voilà Lucas. Lucas et moi, nous sommes ensemble dans la classe.','Das ist Lucas. Lucas und ich sind zusammen in der Klasse.'],
  ['Léo','À la maison, je regarde des B.D. et j’écoute des CD.','Zu Hause schaue ich Comics an und höre CDs.'],
  ['Léo','Je téléphone à Lucas et nous parlons ensemble.','Ich rufe Lucas an und wir reden zusammen.'],
  ['Léo','Et toi? Tu t’appelles comment? Au revoir!','Und du? Wie heißt du? Auf Wiedersehen!']]},
 jade:{title:'Jade: «C’est ma chambre!»',kind:'Mustertext 2',open:true,intro:'Lies mit (🔊 = Aussprache). Schau dabei auf das Bild von Jades Zimmer.',lines:[
  ['Jade','Salut! C’est Jade. Voilà ma chambre!','Hallo! Hier ist Jade. Das ist mein Zimmer!'],
  ['Jade','Dans ma chambre, il y a un lit, une armoire et une étagère.','In meinem Zimmer gibt es ein Bett, einen Schrank und ein Regal.'],
  ['Jade','Dans l’étagère, il y a des livres et des B.D.','Im Regal gibt es Bücher und Comics.'],
  ['Jade','Et voilà ma collection de pierres!','Und hier ist meine Steinsammlung!'],
  ['Jade','Là, dans le coin, il y a une table, une chaise et un ordinateur.','Da, in der Ecke, gibt es einen Tisch, einen Stuhl und einen Computer.'],
  ['Jade','Dans le coin musique, il y a une minichaîne et des CD.','In der Musikecke gibt es eine Mini-Stereoanlage und CDs.'],
  ['Jade','J’écoute des CD et je regarde des photos.','Ich höre CDs und schaue Fotos an.'],
  ['Jade','Il y a des posters partout.','Überall gibt es Poster.'],
  ['Jade','Et voilà le hamac – c’est trop cool!','Und hier ist die Hängematte – das ist total cool!'],
  ['Jade','Et toi? Qu’est-ce qu’il y a dans ta chambre?','Und du? Was gibt es in deinem Zimmer?']]},
};
const LEO=window.TRACKS.leo.lines, JADE=window.TRACKS.jade.lines;
const L2=l=>l.map(x=>[x[0],x[1]]);
const RM=(rows)=>`<table class="t rm">${rows.map(([k,fr])=>`<tr><th>${k}</th><td>${[].concat(fr).map(x=>F(x)).join(' ')}</td></tr>`).join('')}</table>`;
window.WRITERS={
 moi:{title:'Mein Text: «C’est moi!»',who:'Arjen',listen:true,hint:'Die Bausteine sind fertige Sätze: Tippe sie der Reihe nach an – dann steht Arjens kompletter Text da (Klasse 6d). Danach kannst du ihn ändern – und übe ihn auch ohne Hilfe im Heft. Die Checkliste hakt automatisch ab, was schon drin ist. Dein Text wird auf diesem Gerät gespeichert.',
  frame:[['Salut! Je m’appelle Arjen.','Hallo! Ich heiße Arjen.'],['Je suis de Mainz.','Ich komme aus Mainz.'],['Je suis élève à Mainz.','Ich bin Schüler in Mainz.'],['Je suis en sixième D.','Ich bin in der 6d.'],['Le professeur de français, c’est Monsieur Martel.','Der Französischlehrer ist Herr Martel.'],['Il est très cool.','Er ist sehr cool.'],['Voilà Noah.','Das ist Noah.'],['Noah et moi, nous sommes ensemble dans la classe.','Noah und ich sind zusammen in der Klasse.'],['À la maison, je regarde des B.D.','Zu Hause schaue ich Comics an.'],['J’écoute des CD.','Ich höre CDs.'],['Je téléphone à Noah et nous parlons ensemble.','Ich rufe Noah an und wir reden miteinander.'],['Et toi? Tu t’appelles comment?','Und du? Wie heißt du?'],['Au revoir!','Auf Wiedersehen!']],
  checks:[['Begrüßung (Bonjour! / Salut!)','bonjour|salut'],['Name (Je m’appelle … / c’est moi, …)','m.\\s?appelle|c.\\s?est moi'],['Herkunft (Je suis de …)','je suis de'],['Schule oder Klasse (élève … / en sixième …)','[ée]l[eè]ve|sixi[eè]me|classe'],['mind. 3 Formen von être (suis, es, est, sommes …)','\\b(suis|es|est|sommes|[eê]tes|sont)\\b',3],['mind. 2 Verben auf -er (regarde, écoute, parle …)','\\b(regard|[ée]cout|t[ée]l[ée]phon|parl|pr[ée]sent)\\w*',2],['Schluss (Et toi? / Au revoir!)','et toi|au revoir'],['mind. 5 Sätze','SENT',5]],
  sample:[['Salut! Je m’appelle Arjen.','Hallo! Ich heiße Arjen.'],['Je suis de Mainz.','Ich komme aus Mainz.'],['Je suis élève à Mainz.','Ich bin Schüler in Mainz.'],['Je suis en sixième D.','Ich bin in der 6d.'],['Le professeur de français, c’est Monsieur Martel.','Der Französischlehrer ist Herr Martel.'],['Il est très cool.','Er ist sehr cool.'],['Voilà Noah.','Das ist Noah.'],['Noah et moi, nous sommes ensemble dans la classe.','Noah und ich sind zusammen in der Klasse.'],['À la maison, je regarde des B.D.','Zu Hause schaue ich Comics an.'],['J’écoute des CD.','Ich höre CDs.'],['Je téléphone à Noah et nous parlons ensemble.','Ich rufe Noah an und wir reden miteinander.'],['Et toi? Tu t’appelles comment?','Und du? Wie heißt du?'],['Au revoir!','Auf Wiedersehen!']].map(x=>x[0]),sampleNote:'Das ist Arjens Mustertext – genau die Bausteine von oben, der Reihe nach. Übe ihn, bis du ihn ohne Hilfe schreiben kannst!'},
 chambre:{title:'Mein Text: «C’est ma chambre!»',who:'Arjen',listen:true,hint:'Die Bausteine sind fertige Sätze: Tippe sie der Reihe nach an – dann steht Arjens kompletter Zimmertext da. Achte beim Lesen auf un / une / des!',
  frame:[['Salut! C’est Arjen.','Hallo! Hier ist Arjen.'],['Voilà ma chambre!','Das ist mein Zimmer!'],['Dans ma chambre, il y a un lit, une armoire et une étagère.','In meinem Zimmer gibt es ein Bett, einen Schrank und ein Regal.'],['Dans l’étagère, il y a des livres et des photos.','Im Regal gibt es Bücher und Fotos.'],['Et voilà ma collection de B.D.!','Und hier ist meine Comic-Sammlung!'],['Là, dans le coin, il y a une table, une chaise et un ordinateur.','Da, in der Ecke, gibt es einen Tisch, einen Stuhl und einen Computer.'],['Là, il y a une lampe.','Dort gibt es eine Lampe.'],['Dans le coin musique, il y a une minichaîne et des CD.','In der Musikecke gibt es eine Mini-Stereoanlage und CDs.'],['J’écoute des CD et je regarde des B.D.','Ich höre CDs und schaue Comics an.'],['Il y a des posters partout.','Überall gibt es Poster.'],['C’est trop cool!','Das ist total cool!'],['Et toi? Qu’est-ce qu’il y a dans ta chambre?','Und du? Was gibt es in deinem Zimmer?']],
  checks:[['Einleitung (Voilà ma chambre! / C’est ma chambre.)','ma chambre'],['mind. 3× il y a','il y a',3],['mind. 6 Sachen mit un / une / des','\\b(un|une|des)\\s+[a-zàâçéèêëîïôûù]',6],['Wo? (là, dans le coin, dans l’étagère …)','\\blà|dans le coin|dans l.\\s?[ée]tag|dans l.\\s?armoire'],['mind. 1 Verb auf -er (j’écoute, je regarde …)','\\b(regard|[ée]cout|t[ée]l[ée]phon|parl|pr[ée]sent)\\w*'],['Schluss mit Frage (Et toi? …?)','\\?'],['mind. 5 Sätze','SENT',5]],
  sample:[['Salut! C’est Arjen.','Hallo! Hier ist Arjen.'],['Voilà ma chambre!','Das ist mein Zimmer!'],['Dans ma chambre, il y a un lit, une armoire et une étagère.','In meinem Zimmer gibt es ein Bett, einen Schrank und ein Regal.'],['Dans l’étagère, il y a des livres et des photos.','Im Regal gibt es Bücher und Fotos.'],['Et voilà ma collection de B.D.!','Und hier ist meine Comic-Sammlung!'],['Là, dans le coin, il y a une table, une chaise et un ordinateur.','Da, in der Ecke, gibt es einen Tisch, einen Stuhl und einen Computer.'],['Là, il y a une lampe.','Dort gibt es eine Lampe.'],['Dans le coin musique, il y a une minichaîne et des CD.','In der Musikecke gibt es eine Mini-Stereoanlage und CDs.'],['J’écoute des CD et je regarde des B.D.','Ich höre CDs und schaue Comics an.'],['Il y a des posters partout.','Überall gibt es Poster.'],['C’est trop cool!','Das ist total cool!'],['Et toi? Qu’est-ce qu’il y a dans ta chambre?','Und du? Was gibt es in deinem Zimmer?']].map(x=>x[0]),sampleNote:'Das ist Arjens Mustertext – genau die Bausteine von oben, der Reihe nach. Tipp: lieber einfache, richtige Sätze!'},
};
window.CHAPTERS=[
/* ===== Block A ===== */
{id:'moi-text',block:'Teil A · C’est moi!',kind:'Mustertext',icon:'🙋',title:'Léo stellt sich vor',sub:'Lesen und verstehen (🔊 = Aussprache)',lv:1,
html:track('leo')+tip('Lies den Text zweimal: einmal mit Ton, einmal leise. Tippe auf 🔊 neben einem Satz, um ihn einzeln zu hören.','📖')
 +reveal('🔍 Wie ist Léos Text aufgebaut?',steps(['<b>Begrüßung</b> und <b>Name</b>: Salut! Je me présente: c’est moi, Léo.','<b>Herkunft</b>: Je suis de Berlin.','<b>Schule und Klasse</b>: Je suis élève à Strasbourg. Je suis en sixième A.','<b>Lehrer</b> und <b>Freund</b>: Le professeur de français, c’est … / Voilà Lucas …','<b>Zu Hause</b> (Verben auf -er): je regarde, j’écoute, je téléphone …','<b>Schluss</b> mit Frage: Et toi? Tu t’appelles comment? Au revoir!'])),
ex:[
 tf('Richtig oder falsch? (Lies den Text.)',[['Léo est de Berlin.',true],['Léo est en cinquième.',false],['Le professeur de français, c’est Madame Fournier.',false],['Lucas et Léo sont ensemble dans la classe.',true],['À la maison, Léo regarde des B.D.',true]],'Léo ist in der <b>sixième</b> A, der Lehrer ist <b>Monsieur Martel</b>.',{au:'T:leo'}),
 mc('Woher kommt Léo?',['aus Berlin','aus Straßburg','aus Paris','Das steht nicht im Text.'],'«Je suis de Berlin.»',{au:'T:leo'}),
 mc('Was macht Léo zu Hause? (2 Dinge passen – wähle die Antwort mit beiden.)',['Er schaut Comics an und hört CDs.','Er spielt Gitarre und schaut Fotos an.','Er hört CDs und spricht Deutsch.','Er schaut Fotos an und ruft Clara an.'],'«À la maison, je regarde des B.D. et j’écoute des CD.»'),
 mc('Mit welchem Satz <b>beginnt</b> man eine Selbstvorstellung?',['Salut! Je me présente: c’est moi, Léo.','Au revoir!','Et toi? Tu t’appelles comment?','Il est très cool.'],'Am Anfang: Begrüßung und Name.',{fr:true}),
 mul('Tippe alle Formen von <b>être</b> an, die in Léos Text vorkommen.',[['je suis',1],['il est',1],['nous sommes',1],['c’est',1],['vous êtes',0],['ils sont',0]],'Im Text: je suis, c’est, il est, nous sommes.'),
 mul('Tippe alle <b>Verben auf -er</b> an, die in Léos Text vorkommen.',[['je regarde',1],['j’écoute',1],['je téléphone',1],['nous parlons',1],['je suis',0],['il y a',0]],'regarde, écoute, téléphone, parlons – alle Verben auf -er. «je suis» ist être.'),
 seg('Welcher Teil des Textes ist das?',['Anfang','Mitte','Schluss'],[['Salut! Je me présente.','Anfang'],['Je suis en sixième A.','Mitte'],['Au revoir!','Schluss'],['À la maison, j’écoute des CD.','Mitte']],'Anfang: Begrüßung · Mitte: Infos über dich · Schluss: Frage und Verabschiedung.'),
 mt('Was bedeutet das?',[['Je me présente.','Ich stelle mich vor.'],['Je suis de Berlin.','Ich komme aus Berlin.'],['Je suis en sixième A.','Ich bin in der 6A.'],['Tu t’appelles comment?','Wie heißt du?']],'Diese Sätze brauchst du für deinen eigenen Text.',{say:[['Léo','Je me présente. Je suis de Berlin. Je suis en sixième A. Tu t’appelles comment?']]}),
]},
{id:'moi-bausteine',kind:'Redemittel',icon:'🧱',title:'Bausteine: sich vorstellen',sub:'Die wichtigsten Sätze zum Anhören',lv:1,
html:card('Redemittel – C’est moi!','🧰',RM([['Begrüßung',['Bonjour!','Salut!']],['Name',['Je me présente: c’est moi, Clara.','Je m’appelle Clara.','Moi, c’est Clara.','Clara, avec un C.']],['Herkunft',['Je suis de Berlin.']],['Schule',['Je suis élève à Strasbourg.','Je suis en sixième A.']],['Lehrer/in',['Le professeur de français, c’est Monsieur Martel.','Il est très cool.','La professeur de français, c’est Madame Fournier.','Elle est très cool.']],['Freunde',['Voilà Karim. Karim et moi, nous sommes ensemble dans la classe.','C’est l’amie de Jade.']],['zu Hause',['À la maison, je regarde des B.D.','J’écoute des CD.','Je téléphone à Lucas.','Je parle avec Clara.']],['Schluss',['Et toi? Tu t’appelles comment?','Au revoir!','Salut!']]]))
 +attn(`<ul><li>${F('Je m’appelle')} – mit Apostroph und <b>ll</b> (nicht <s>Je mapelle</s>).</li><li>${F('Je suis de Berlin.')} – Herkunft mit <b>de</b> (nicht <s>Je suis von Berlin</s>).</li><li>${F('j’écoute')} – vor Vokal <b>j’</b> (nicht <s>je écoute</s>).</li><li>${F('il est')} = er ist – nicht mit <b>et</b> (und) verwechseln!</li></ul>`),
ex:[
 seg('Wozu gehört der Satz?',['Name','Herkunft','Schule','zu Hause'],[['Je m’appelle Yasmine.','Name'],['Je suis de Berlin.','Herkunft'],['Je suis en sixième A.','Schule'],['Je regarde des B.D.','zu Hause'],['Moi, c’est Karim.','Name']],'Name: Je m’appelle … / Moi, c’est … · Herkunft: Je suis de … · Schule: en sixième … · zu Hause: Verben auf -er.'),
 mc('Wie sagst du: „Ich komme aus Berlin.“?',['Je suis de Berlin.','Je suis à Berlin.','Je m’appelle Berlin.','C’est Berlin.'],'Herkunft: Je suis <b>de</b> …',{fr:true}),
 mc('Wie fragst du: „Wie heißt du?“',['Tu t’appelles comment?','Tu es comment?','Comment est-ce qu’on dit?','C’est qui?'],'Tu t’appelles comment?',{fr:true}),
 mc('Wie sagst du: „Ich bin in der 6B.“?',['Je suis en sixième B.','Je suis sixième B.','Je suis dans sixième B.','J’ai sixième B.'],'Je suis <b>en</b> sixième B.',{fr:true}),
 gap('Ergänze.','Je {0} Samira. Je {1} de Berlin. Je suis {2} sixième A.',[['m’appelle','suis','est'],['suis','m’appelle','es'],['en','à','de']],'Je m’appelle Samira. Je suis de Berlin. Je suis en sixième A.'),
 gap('Ergänze.','Le professeur de français, {0} Monsieur Martel. Il {1} très cool.',[['c’est','il est','et'],['est','et','es']],'c’est Monsieur Martel · Il est très cool.'),
 ord('Bilde den Satz.',['Je','suis','élève','à','Strasbourg','.'],'Je suis élève à Strasbourg.'),
 ord('Bilde den Satz.',['Clara','et','moi',',','nous','sommes','ensemble','dans','la','classe','.'],'Clara et moi, nous sommes ensemble dans la classe.'),
 ord('Bilde den Satz.',['À la maison',',','je','regarde','des','B.D.'],'À la maison, je regarde des B.D.'),
 ord('Bilde die Frage.',['Et','toi','?','Tu','t’appelles','comment','?'],'Et toi? Tu t’appelles comment?'),
 wr('Übersetze: „Ich heiße Noah.“',['Je m’appelle Noah.','Moi, c’est Noah.','C’est moi, Noah.'],'Je m’appelle Noah.',{strict:true}),
 wr('Übersetze: „Zu Hause höre ich CDs.“',['À la maison, j’écoute des CD.','À la maison j’écoute des CD.','J’écoute des CD à la maison.'],'À la maison, j’écoute des CD. – j’ vor Vokal, des CD ohne s.',{strict:true,lv:2}),
]},
{id:'moi-schreiben',kind:'Schreibwerkstatt',icon:'✍️',title:'Dein Text: C’est moi!',sub:'Mit Schreibrahmen und Checkliste',lv:2,
html:steps(['<b>Sammeln:</b> Name, woher, Schule/Klasse, Lehrer/in, Freund/in, was du zu Hause machst.','<b>Bausteine antippen:</b> Die Bausteine sind ganze Sätze – der Reihe nach ergeben sie Arjens Mustertext. Danach änderst du, was bei dir anders ist.','<b>Prüfen:</b> Checkliste voll? Akzente (é, à)? Endungen (je regard<b>e</b>, nous somm<b>es</b>)?','<b>Vergleichen:</b> Erst dann die Beispiellösung öffnen.'])+writer('moi')
 +tip('In der Klassenarbeit hast du keine Bausteine zum Antippen. Schreibe deinen Text deshalb auch einmal mit der Hand ins Heft – am besten ohne Hilfe!','📝'),
ex:[
 wr('Steckbrief → Satz: <b>Name: Lucas</b>',['Je m’appelle Lucas.','Moi, c’est Lucas.','C’est moi, Lucas.','Je me présente: c’est moi, Lucas.'],'Je m’appelle Lucas.',{strict:true}),
 wr('Steckbrief → Satz: <b>Herkunft: Berlin</b>',['Je suis de Berlin.'],'Je suis de Berlin.',{strict:true}),
 wr('Steckbrief → Satz: <b>Klasse: 6A</b>',['Je suis en sixième A.','Je suis en 6e A.'],'Je suis en sixième A.',{strict:true}),
 wr('Steckbrief → Satz: <b>Französischlehrerin: Madame Fournier</b>',['La professeur de français, c’est Madame Fournier.','Le professeur de français, c’est Madame Fournier.','La prof de français, c’est Madame Fournier.'],'La professeur de français, c’est Madame Fournier.',{strict:true,lv:3}),
 wr('Steckbrief → Satz: <b>zu Hause: Comics anschauen</b>',['À la maison, je regarde des B.D.','Je regarde des B.D.','À la maison je regarde des B.D.','Je regarde des B.D. à la maison.','À la maison, je regarde des BD.','Je regarde des BD.'],'À la maison, je regarde des B.D.',{strict:true}),
 mc('Welcher Satz passt <b>nicht</b> in eine Selbstvorstellung?',['Il y a un hamac dans la cour.','Je suis de Berlin.','Je suis en sixième B.','J’écoute des CD.'],'Ein Hamac im Schulhof hat mit dir nichts zu tun 😉',{fr:true}),
 dl('Ergänze den Text.',[['Clara','Bonjour! Je {0}: c’est moi, Clara.'],['Clara','Je {1} de Berlin. Je {2} en sixième A.'],['Clara','Jade et moi, nous {3} ensemble dans la classe.']],[['me présente','m’appelle','présente'],['suis','es','est'],['suis','sommes','es'],['sommes','sont','êtes']],'me présente · suis · suis · sommes.'),
]},
/* ===== Wie in der Klassenarbeit: Lückentext mit Kästchen [1] [2] [3], dann Zeile für Zeile ===== */
{id:'moi-luecke',kind:'Wie in der Arbeit',icon:'🔢',title:'Lückentext leicht: C’est moi!',sub:'Kästchen 1 · 2 · 3 – mit Wortkasten',lv:2,
html:card('So sieht es in der Arbeit aus','🔢','<p>In der Klassenarbeit stehen vor den Lücken kleine <b>Kästchen</b>:</p><p><span class="kb kb1">1</span> = <b>Personalpronomen</b> (je, tu, il, elle, nous …)<br><span class="kb kb2">2</span> = <b>bestimmter Artikel</b> (le, la, l’, les)<br><span class="kb kb3">3</span> = <b>passende Information</b> (Vorname, Wohnort, Klasse, nouveau / nouvelle …)</p>')
 +tip('Hier hilft dir noch der <b>Wortkasten</b>. Schau bei jeder Lücke zuerst auf die Zahl im Kästchen!','🧺'),
ex:[
 gapw('Complète le texte. Ergänze Arjens Text.','Salut! {0} m’appelle Arjen. {1} suis de {2} (dein Wohnort). Je suis en sixième D.',{0:['Je'],1:['Je'],2:['Mainz']},'Je m’appelle Arjen. Je suis de <b>Mainz</b> – Woher? → <b>de</b> + Ort.',{box:{0:1,1:1,2:3},bank:true}),
 gapw('Complète le texte.','Voilà Noah. {0} est {1} (neu). Noah et moi, {2} sommes ensemble dans {3} classe de Monsieur Martel.',{0:['Il'],1:['nouveau'],2:['nous'],3:['la']},'Noah ist ein Junge → <b>il</b> est <b>nouveau</b>. „Noah und ich“ → <b>nous</b> sommes. la classe.',{box:{0:1,1:3,2:1,3:2},bank:true}),
 gapw('Complète le texte.','Et voilà Samira. {0} est {1} (neu) aussi. {2} est {3} amie de Jade.',{0:['Elle'],1:['nouvelle'],2:['Elle'],3:['l’',"l'"]},'Samira ist ein Mädchen → <b>elle</b> est <b>nouvelle</b>, <b>l’amie</b> (mit -e).',{box:{0:1,1:3,2:1,3:2},bank:true}),
 dl('Junge oder Mädchen? Wähle.',[['Théo','Salut! Tu es {0}, Arjen?'],['Clara','Et moi, je suis {1}!'],['Théo','Regarde, c’est Jade. {2} est en sixième D.']],[['nouveau','nouvelle'],['nouvelle','nouveau'],['Elle','Il']],'Arjen ist ein Junge → <b>nouveau</b>. Clara ist ein Mädchen → <b>nouvelle</b>. Jade → <b>elle</b>.'),
 gapw('Complète le texte.','Regarde! Ce sont {0} surveillants. {1} sont dans {2} cour. C’est {3} récré!',{0:['les'],1:['Ils'],2:['la'],3:['la']},'Mehrere zeigen → <b>Ce sont les</b> surveillants. la cour = Schulhof, la récré = Pause.',{box:{0:2,1:1,2:2,3:2},bank:true}),
]},
{id:'moi-luecke2',kind:'Wie in der Arbeit',icon:'🔢',title:'Lückentext schwer: Dialog',sub:'Mehr Lücken, alle Kästchen gemischt – ohne Hilfe',lv:3,
html:tip('Jetzt <b>ohne Wortkasten</b> – genau wie in der Klassenarbeit. Bei <span class="kb kb3">3</span> steht in Klammern, was du einsetzen sollst.','💪'),
ex:[
 gapw('Complète le dialogue. Du bist Austauschschüler in Strasbourg und lernst Madame Fournier kennen.','<b>Toi:</b> Bonjour, Madame! {0} m’appelle {1} (dein Vorname). Vous êtes {2} professeur de géo?<br><b>Mme Fournier:</b> Oui, {3} suis {4} professeur de géo de {5} sixième D. Et toi, {6} es {7} (neu)?<br><b>Toi:</b> Oui, {8} suis de {9} (dein Wohnort).<br><b>Mme Fournier:</b> Regarde, voilà Jade et Yasmine. {10} sont dans {11} classe. Et là, c’est Noah. {12} est {13} ami de Jade.',
  {0:['Je'],1:['Arjen'],2:['la'],3:['je'],4:['la'],5:['la'],6:['tu'],7:['nouveau'],8:['je'],9:['Mainz'],10:['Elles'],11:['la'],12:['Il'],13:['l’',"l'"]},'Du bist ein Junge → <b>nouveau</b>. Jade und Yasmine → <b>elles</b>. Noah → <b>il</b>, <b>l’ami</b>.',{box:{0:1,1:3,2:2,3:1,4:2,5:2,6:1,7:3,8:1,9:3,10:1,11:2,12:1,13:2}}),
 gapw('Complète le texte.','Voilà Madame Fournier et Clara. {0} sont dans {1} cour. Madame Fournier est {2} professeur de Clara. {3} est très cool. Et voilà Théo et Samira. {4} sont {5} (neu) à {6} école. {7} élèves de {8} sixième D sont ensemble.',
  {0:['Elles'],1:['la'],2:['la'],3:['Elle'],4:['Ils'],5:['nouveaux'],6:['l’',"l'"],7:['Les'],8:['la']},'Zwei Frauen/Mädchen → <b>elles</b>. Junge + Mädchen → <b>ils</b>, mehrere → nouveau<b>x</b>. l’école, les élèves.',{box:{0:1,1:2,2:2,3:1,4:1,5:3,6:2,7:2,8:2}}),
 gapw('Complète le dialogue. In der Pause.','<b>Karim:</b> Salut! {0} es {1} (neu)?<br><b>Toi:</b> Oui. {2} suis en {3} (deine Klasse), avec Noah. Noah et moi, {4} sommes ensemble.<br><b>Karim:</b> Cool! Regarde, c’est {5} récré. Et là, ce sont {6} surveillants. {7} sont dans {8} cour avec {9} élèves.',
  {0:['Tu'],1:['nouveau'],2:['Je'],3:['sixième D','6e D','sixieme D'],4:['nous'],5:['la'],6:['les'],7:['Ils'],8:['la'],9:['les']},'Je suis <b>en sixième D</b> · Noah et moi, <b>nous</b> sommes · <b>ce sont les</b> surveillants.',{box:{0:1,1:3,2:1,3:3,4:1,5:2,6:2,7:1,8:2,9:2}}),
]},
{id:'moi-zeilen',kind:'Wie in der Arbeit',icon:'📝',title:'Zeile für Zeile: C’est moi!',sub:'Deutsche Vorgabe → dein französischer Satz',lv:3,
html:tip('Wie in der Klassenarbeit: Zu jeder Zeile steht auf Deutsch, <b>was</b> du sagen sollst. Du schreibst den Satz selbst. Jede Zeile gibt <b>2 Punkte</b> – wichtig sind die Kernteile.','📝'),
ex:[
 X.zl('Production de texte: Stell dich vor.',[
  {de:'Du begrüßt und sagst, wie du heißt.',sol:['Salut! Je m’appelle Arjen.','Bonjour! Je m’appelle Arjen.'],core:[LS.C.GREET,LS.C.NAME]},
  {de:'Du sagst, woher du kommst (Mainz).',sol:['Je suis de Mainz.'],core:[LS.C.JESUIS,LS.C.JSDE],errs:[LS.E.DEMAISON]},
  {de:'Du sagst, in welche Klasse du gehst (6d).',sol:['Je suis en sixième D.','Je suis en 6e D.'],core:[LS.C.JESUIS,LS.C.EN6D],errs:[LS.E.DANSCLASSE]},
  {de:'Du sagst, dass du neu bist.',sol:['Je suis nouveau.'],core:[LS.C.JESUIS,LS.C.NOUVEAU],errs:[LS.E.NOUVELLE_M]},
  {de:'Du stellst Samira vor und sagst, dass sie auch in der 6d ist.',sol:['Voilà Samira. Elle est en sixième D.','C’est Samira. Elle est en sixième D.'],core:[['Voilà / C’est Samira',/\b(voila|c'?\s?est) samira\b/],['elle est',/\belle est\b/],LS.C.EN6D],errs:[LS.E.IL_F,LS.E.DANSCLASSE]},
  {de:'Du fragst, wie er/sie heißt, und verabschiedest dich.',sol:['Et toi? Tu t’appelles comment? Au revoir!','Tu t’appelles comment? Salut!'],core:[LS.C.ASK,LS.C.BYE]}],
  'Muster: Salut! Je m’appelle Arjen. Je suis de Mainz. Je suis en sixième D. Je suis nouveau. Voilà Samira. Elle est en sixième D. Tu t’appelles comment? Au revoir!'),
 X.zl('Écris le dialogue. In der Pause lernst du einen Jungen kennen.',[
  {de:'Du begrüßt ihn, sagst, wie du heißt, und fragst nach seinem Namen.',sol:['Salut! Je m’appelle Arjen. Tu t’appelles comment?','Bonjour! Je m’appelle Arjen. Et toi, tu t’appelles comment?'],core:[LS.C.GREET,LS.C.NAME,LS.C.ASK]},
  {de:'Er heißt Lucas und fragt, ob du neu bist. Du bejahst und sagst, woher du kommst.',sol:['Oui, je suis nouveau. Je suis de Mainz.'],core:[LS.C.OUI,LS.C.NOUVEAU,LS.C.JSDE],errs:[LS.E.NOUVELLE_M,LS.E.DEMAISON]},
  {de:'Du stellst ihm Jade vor und sagst, dass ihr beide in der 6d seid.',sol:['Voilà Jade. Nous sommes en sixième D.','C’est Jade. Jade et moi, nous sommes en sixième D.','Voilà Jade. On est en sixième D.'],core:[['Voilà / C’est Jade',/\b(voila|c'?\s?est) jade\b/],['nous sommes / on est',/\bnous sommes\b|\bon est\b/],LS.C.EN6D],errs:[LS.E.NOUSSONT,LS.E.DANSCLASSE]},
  {de:'Du sagst, dass Jade in der Klasse von Madame Fournier ist.',sol:['Elle est dans la classe de Madame Fournier.','Jade est dans la classe de Madame Fournier.'],core:[['elle est',/\b(elle|jade) est\b/],['dans la classe de Madame Fournier',/\bdans la classe de (madame|mme) fournier\b/]],errs:[LS.E.IL_F]},
  {de:'Du zeigst auf zwei Personen auf dem Schulhof und sagst, dass das die Aufsichtspersonen sind.',sol:['Regarde! Ce sont les surveillants.','Ce sont les surveillants.'],core:[LS.C.CESONT,LS.C.SURV],errs:[LS.E.ILSSONTLE,LS.E.PLS]},
  {de:'Du sagst, dass Pause ist, und verabschiedest dich.',sol:['C’est la récré! Salut!','C’est la récréation. Au revoir!'],core:[LS.C.RECRE,LS.C.BYE],errs:[LS.E.COUR]}],
  'Muster: Salut! Je m’appelle Arjen. Tu t’appelles comment? – Oui, je suis nouveau. Je suis de Mainz. – Voilà Jade. Nous sommes en sixième D. – Elle est dans la classe de Madame Fournier. – Regarde! Ce sont les surveillants. – C’est la récré! Salut!'),
]},
/* ===== Block B ===== */
{id:'chambre-text',block:'Teil B · C’est ma chambre!',kind:'Mustertext',icon:'🛏️',title:'Jade zeigt ihr Zimmer',sub:'Lesen, verstehen, im Bild finden',lv:1,
html:card('La chambre de Jade','🖼️','<div class="roomwrap">'+window.ROOMS.jade.svg+'</div>')+track('jade')
 +reveal('🔍 Wie ist Jades Text aufgebaut?',steps(['<b>Einleitung</b>: Salut! C’est Jade. Voilà ma chambre!','<b>Möbel</b> mit il y a: un lit, une armoire, une étagère …','<b>Wo?</b> Dans l’étagère … / Là, dans le coin … / Dans le coin musique …','<b>Lieblingssachen</b>: ma collection de pierres, le hamac','<b>Was sie macht</b>: J’écoute … / je regarde …','<b>Schluss</b> mit Frage: Et toi? Qu’est-ce qu’il y a dans ta chambre?'])),
ex:[
 mc('Qu’est-ce qu’il y a dans l’étagère de Jade?',['des livres et des B.D.','des CD et une minichaîne','des pierres','un ordinateur'],'«Dans l’étagère, il y a des livres et des B.D.»',{au:'T:jade',fr:true}),
 mc('Voilà ma collection de …?',['pierres','B.D.','CD','posters'],'«Et voilà ma collection de pierres!»',{au:'T:jade',fr:true}),
 mc('Qu’est-ce qu’il y a dans le coin musique?',['une minichaîne et des CD','une guitare et des CD','un ordinateur et une table','des posters'],'«Dans le coin musique, il y a une minichaîne et des CD.»',{au:'T:jade',fr:true}),
 tf('Richtig oder falsch?',[['Dans la chambre de Jade, il y a un hamac.',true],['Il y a une guitare.',false],['Il y a des posters partout.',true],['Dans le coin, il y a une table, une chaise et un ordinateur.',true]],'Eine Gitarre kommt in Jades Text nicht vor.',{au:'T:jade'}),
 mark('Markiere alle Möbel, die Jade im <b>2. Satz</b> nennt.','jade',['lit','armoire','etagere'],'«Dans ma chambre, il y a un lit, une armoire et une étagère.»',{au:[['Jade','Dans ma chambre, il y a un lit, une armoire et une étagère.']]}),
 mt('Was bedeutet das?',[['partout','überall'],['dans le coin','in der Ecke'],['le coin musique','die Musikecke'],['la collection','die Sammlung'],['C’est trop cool!','Das ist total cool!']],'Diese Wörter machen deinen Text lebendig.',{say:[['','partout, dans le coin, le coin musique, la collection, C’est trop cool!']]}),
]},
{id:'chambre-bausteine',kind:'Redemittel',icon:'🧱',title:'Bausteine: mein Zimmer',sub:'il y a + un / une / des, Wo?',lv:2,
html:card('Redemittel – C’est ma chambre!','🧰',RM([['Einleitung',['Salut! C’est Noah.','Voilà ma chambre!','C’est ma chambre.']],['Möbel',['Dans ma chambre, il y a un lit, une table et une chaise.']],['Wo?',['Là, il y a une lampe.','Dans le coin, il y a un ordinateur.','Dans l’étagère, il y a des livres.','Dans l’armoire, il y a des B.D.']],['Lieblingssachen',['Voilà ma collection de figurines!','Dans le coin musique, il y a une guitare.','Il y a des posters partout.']],['Was ich mache',['J’écoute des CD.','Je regarde des photos.']],['Schluss',['C’est trop cool!','Et toi? Qu’est-ce qu’il y a dans ta chambre?']]]))
 +merk('⭐ Merkkasten: il y a + Artikel',`<p>${F('il y a')} = es gibt. Danach steht meist der <b>unbestimmte Artikel</b>:</p><p>${G('un','lit','m')} ${G('une','lampe','f')} ${G('des','posters','p')}</p><p>Aber: ${F('Voilà ma chambre!')} / ${F('Et voilà le hamac.')} – bei voilà kann auch le / la / ma stehen.</p><p>Plural: <b>des</b> + Nomen mit <b>-s</b> (des poster<b>s</b>, des livre<b>s</b>) – Ausnahme: <b>des CD</b>, <b>des B.D.</b></p>`),
ex:[
 gap('Setze un, une oder des ein.','Dans ma chambre, il y a {0} lit, {1} armoire et {2} posters.',[['un','une','des'],['une','un','des'],['des','un','une']],'un lit (m.) · une armoire (f.) · des posters (Pl.).'),
 gap('Setze un, une oder des ein.','Dans le coin, il y a {0} ordinateur et {1} chaise.',[['un','une','des'],['une','un','des']],'un ordinateur (m.) · une chaise (f.).'),
 gap('Setze un, une oder des ein.','Dans l’étagère, il y a {0} livres et {1} globe.',[['des','un','une'],['un','une','des']],'des livres (Pl.) · un globe (m.).'),
 gap('Ergänze.','{0} ma chambre! Dans ma chambre, {1} un hamac. C’est {2} cool!',[['Voilà','Il y a','Regarde'],['il y a','voilà','c’est'],['trop','très','bien']],'Voilà ma chambre! · il y a un hamac · C’est trop cool!'),
 ord('Bilde den Satz.',['Dans','ma','chambre',',','il y a','un','lit','et','une','armoire','.'],'Dans ma chambre, il y a un lit et une armoire.'),
 ord('Bilde den Satz.',['Là',',','dans','le','coin',',','il y a','une','guitare','.'],'Là, dans le coin, il y a une guitare.'),
 ord('Bilde die Frage.',['Qu’est-ce qu’','il y a','dans','ta','chambre','?'],'Qu’est-ce qu’il y a dans ta chambre?'),
 wr('Übersetze: „In meinem Zimmer gibt es einen Tisch.“',['Dans ma chambre, il y a une table.','Dans ma chambre il y a une table.','Il y a une table dans ma chambre.'],'la table ist weiblich → <b>une</b> table!',{strict:true}),
 wr('Übersetze: „Überall gibt es Poster.“',['Il y a des posters partout.','Partout, il y a des posters.','Partout il y a des posters.'],'Il y a des posters partout.',{strict:true,lv:3}),
]},
{id:'chambre-schreiben',kind:'Schreibwerkstatt',icon:'✍️',title:'Dein Text: C’est ma chambre!',sub:'Zeichnen, beschriften, beschreiben',lv:2,
html:steps(['<b>Zeichnen:</b> Zeichne dein Zimmer (oder dein Traumzimmer) auf Papier und beschrifte es mit <b>un / une / des</b>.','<b>Bausteine antippen:</b> Die Bausteine sind ganze Sätze – der Reihe nach ergeben sie Arjens Zimmertext. Achte auf <b>il y a</b> + un / une / des und darauf, <b>wo</b> etwas ist.','<b>Prüfen:</b> Stimmt der Artikel (m./f./Pl.)? Plural-s? Frage am Schluss?','<b>Vergleichen:</b> Erst dann die Beispiellösung öffnen.'])+writer('chambre'),
ex:[
 gapw('Beschreibe Jades Zimmer: Schreibe den Artikel.','Il y a {0} hamac, {1} étagère et {2} posters.',[['un'],['une'],['des']],'un hamac (m.) · une étagère (f.) · des posters (Pl.).'),
 gapw('Beschreibe Jades Zimmer: Schreibe die fehlenden Wörter.','Dans {0} chambre, {1} {2} lit.',[['ma'],['il y a'],['un']],'Dans ma chambre, il y a un lit.',{strict:true,lv:3}),
 mc('Welcher Satz ist richtig?',['Il y a des posters partout.','Il y a des poster partout.','Il y a une posters partout.','Il y a un posters partout.'],'des + Plural-s: des posters.',{fr:true}),
 mc('Welcher Satz ist richtig?',['Dans ma chambre, il y a une armoire.','Dans ma chambre, il y a un armoire.','Dans ma chambre, il y a une armoires.','Dans ma chambre, il est une armoire.'],'l’armoire ist weiblich → une armoire. Und: „es gibt“ = il y a.',{fr:true}),
 seg('Passt der Satz in eine Zimmerbeschreibung?',['passt','passt nicht'],[['Voilà ma chambre!','passt'],['Je suis en sixième A.','passt nicht'],['Dans le coin, il y a une lampe.','passt'],['Le professeur de français, c’est Monsieur Martel.','passt nicht']],'Bei der Zimmerbeschreibung geht es um Möbel, Sachen und wo sie sind.'),
 wr('Schreibe einen Satz über Jades Zimmer mit <b>Dans l’étagère, il y a …</b>',['Dans l’étagère, il y a des livres et des B.D.','Dans l’étagère, il y a des livres.','Dans l’étagère, il y a des B.D.','Dans l’étagère, il y a des B.D. et des livres.','Dans l’étagère, il y a des livres et des BD.','Dans l’étagère, il y a des BD.'],'Dans l’étagère, il y a des livres et des B.D.',{strict:true,lv:3}),
]},
/* ===== Fehler ===== */
{id:'chambre-luecke',kind:'Wie in der Arbeit',icon:'🔢',title:'Lückentext leicht: C’est ma chambre!',sub:'Kästchen 1 · 2 – mit Wortkasten',lv:2,
html:card('Kästchen im Zimmertext','🔢','<p><span class="kb kb1">1</span> = <b>Personalpronomen</b> (je, tu, il, elle, nous …)<br><span class="kb kb2">2</span> = <b>Artikel</b>: Was es <b>gibt</b> (neu) → <b>un / une / des</b>. Was schon <b>bekannt</b> ist → <b>le / la / l’ / les</b>.<br><span class="kb kb3">3</span> = <b>passende Information</b></p>')+tip('<i>Il y a <b>un</b> ordinateur. <b>L’</b>ordinateur est super!</i> – erst neu (un), dann bekannt (l’).','💡'),
ex:[
 gapw('Complète le texte.','Salut! C’est Arjen. Voilà ma chambre! Il y a {0} lit, {1} armoire et {2} posters. {3} regarde des B.D.',{0:['un'],1:['une'],2:['des'],3:['Je']},'un lit (m.) · une armoire (f.) · des posters (Pl.) · <b>je</b> regarde.',{box:{0:2,1:2,2:2,3:1},bank:true}),
 gapw('Complète le texte.','Dans le coin, il y a {0} ordinateur. {1} ordinateur est super! Noah est dans ma chambre. {2} regarde {3} photos de Mainz.',{0:['un'],1:['L’',"L'"],2:['Il'],3:['les']},'Erst neu: <b>un</b> ordinateur – dann bekannt: <b>l’</b>ordinateur. Noah → <b>il</b>.',{box:{0:2,1:2,2:1,3:2},bank:true}),
 dl('Wähle das passende Wort.',[['Noah','Qu’est-ce qu’il y a dans ta chambre, Arjen?'],['Toi','Il y a {0} lit et {1} table. {2} table est dans le coin.']],[['un','une','le'],['une','un','la'],['La','Une','Le']],'il y a <b>un</b> lit, <b>une</b> table – dann bekannt: <b>la</b> table.'),
 gapw('Complète le texte.','Et voilà Clara et Jade. {0} sont dans {1} chambre de Jade. {2} regardent {3} hamac.',{0:['Elles'],1:['la'],2:['Elles'],3:['le']},'Zwei Mädchen → <b>elles</b> (nicht ils!). la chambre, le hamac.',{box:{0:1,1:2,2:1,3:2},bank:true}),
]},
{id:'chambre-luecke2',kind:'Wie in der Arbeit',icon:'🔢',title:'Lückentext schwer: Mein Zimmer',sub:'Mehr Lücken, gemischt – ohne Hilfe',lv:3,
html:tip('Jetzt <b>ohne Wortkasten</b>. Frag dich bei <span class="kb kb2">2</span>: neu (un / une / des) oder schon bekannt (le / la / l’ / les)?','💪'),
ex:[
 gapw('Complète le texte.','Voilà ma chambre! Dans ma chambre, il y a {0} lit, {1} chaise et {2} étagère. Dans {3} étagère, il y a {4} livres et {5} B.D. Là, dans {6} coin, il y a {7} ordinateur. {8} ordinateur est super! Il y a {9} posters partout.',
  {0:['un'],1:['une'],2:['une'],3:['l’',"l'"],4:['des'],5:['des'],6:['le'],7:['un'],8:['L’',"L'"],9:['des']},'un lit · une chaise · une étagère · dans l’étagère · des livres · des B.D. · dans le coin · un ordinateur → l’ordinateur · des posters.',{box:{0:2,1:2,2:2,3:2,4:2,5:2,6:2,7:2,8:2,9:2}}),
 gapw('Complète le dialogue.','<b>Noah:</b> Salut, Arjen! {0} es dans ta chambre?<br><b>Toi:</b> Oui, {1} suis là. Regarde, voilà {2} minichaîne et {3} CD. Noah et moi, {4} écoutons {5} CD ensemble.<br><b>Noah:</b> Et Clara? {6} est là aussi?<br><b>Toi:</b> Oui, {7} regarde {8} photos.',
  {0:['Tu'],1:['je'],2:['la','ma','une'],3:['les','des'],4:['nous'],5:['les','des'],6:['Elle'],7:['elle'],8:['les','des']},'tu es · je suis · nous écoutons · Clara → <b>elle</b>.',{box:{0:1,1:1,2:2,3:2,4:1,5:2,6:1,7:1,8:2}}),
 gapw('Complète le texte.','Salut! {0} suis Arjen. Je suis de {1} (dein Wohnort). Je suis en {2} (deine Klasse). Voilà ma chambre: il y a {3} hamac et {4} guitare. {5} hamac est dans {6} coin. C’est trop cool!',
  {0:['Je'],1:['Mainz'],2:['sixième D','6e D','sixieme D'],3:['un'],4:['une'],5:['Le'],6:['le']},'Je suis de <b>Mainz</b> · en <b>sixième D</b> · un hamac → <b>le</b> hamac · dans <b>le</b> coin.',{box:{0:1,1:3,2:3,3:2,4:2,5:2,6:2}}),
]},
{id:'chambre-zeilen',kind:'Wie in der Arbeit',icon:'📝',title:'Zeile für Zeile: C’est ma chambre!',sub:'Deutsche Vorgabe → dein französischer Satz',lv:3,
html:tip('Jede Zeile gibt <b>2 Punkte</b>. Denk an <b>il y a + un / une / des</b> und sag, <b>wo</b> etwas ist.','📝'),
ex:[
 X.zl('Production de texte: Beschreibe dein Zimmer.',[
  {de:'Du begrüßt und sagst: Das ist mein Zimmer.',sol:['Salut! Voilà ma chambre!','Bonjour! C’est ma chambre.'],core:[LS.C.GREET,['Voilà / C’est ma chambre',/\b(voila|c'?\s?est) ma chambre\b/]]},
  {de:'Du sagst, dass es ein Bett, einen Schrank und ein Regal gibt.',sol:['Dans ma chambre, il y a un lit, une armoire et une étagère.','Il y a un lit, une armoire et une étagère.'],core:[LS.C.ILYA,['un lit',/\bun lit\b/],['une armoire',/\bune armoire\b/],['une étagère',/\bune etagere\b/]],errs:[LS.E.ARTNEU,LS.E.UNF]},
  {de:'Du sagst, dass es im Regal Bücher und Comics gibt.',sol:['Dans l’étagère, il y a des livres et des B.D.'],core:[['dans l’étagère',/\bdans l'?\s?etagere\b/],LS.C.ILYA,['des livres',/\bdes livres\b/],['des B.D.',/\bdes (b ?d|bd|bede)\b/]],errs:[[/\bdans la etagere\b/,'Vokal → dans <b>l’</b>étagère.'],[/\bdes livre\b/,'Plural: livre<b>s</b>.']]},
  {de:'Du sagst, dass in der Ecke ein Computer steht.',sol:['Dans le coin, il y a un ordinateur.','L’ordinateur est dans le coin.'],core:[['dans le coin',/\bdans le coin\b/],['ordinateur',/\b(un|l'?)\s?ordinateur\b/]],errs:[[/\bdans (la|l'?) ?coin\b/,'le coin ist männlich → dans <b>le</b> coin.'],[/\b(une|le) ordinateur\b/,'un ordinateur (m.) · bekannt: <b>l’</b>ordinateur.']]},
  {de:'Du sagst, dass überall Poster sind.',sol:['Il y a des posters partout.'],core:[LS.C.ILYA,['des posters',/\bdes posters\b/],['partout',/\bpartout\b/]],errs:[[/\bdes poster\b/,'Plural: poster<b>s</b>.']]},
  {de:'Du sagst, was du in deinem Zimmer machst (CDs hören, Comics anschauen).',sol:['J’écoute des CD et je regarde des B.D.','J’écoute des CD.','Je regarde des B.D.'],core:[['j’écoute / je regarde',/\bj'?\s?ecoute\b|\bje regarde\b/],['des CD / des B.D.',/\bdes (cd|b ?d|bd|bede|livres|photos|posters)\b/]],errs:[LS.E.JEECOUTE,[/\bdes cds\b/,'des CD – ohne -s.']]},
  {de:'Du fragst, was es in seinem/ihrem Zimmer gibt.',sol:['Et toi? Qu’est-ce qu’il y a dans ta chambre?'],core:[['Qu’est-ce qu’il y a',/qu'?\s?est ce qu'?\s?il y a/],['dans ta chambre',/\bdans ta chambre\b/]]}],
  'Muster: Salut! Voilà ma chambre! Dans ma chambre, il y a un lit, une armoire et une étagère. Dans l’étagère, il y a des livres et des B.D. Dans le coin, il y a un ordinateur. Il y a des posters partout. J’écoute des CD et je regarde des B.D. Et toi? Qu’est-ce qu’il y a dans ta chambre?'),
 X.zl('Écris le dialogue. Noah ist zum ersten Mal bei dir.',[
  {de:'Noah fragt: „Qu’est-ce qu’il y a dans ta chambre?“ Du sagst: ein Bett und einen Tisch.',sol:['Il y a un lit et une table.','Dans ma chambre, il y a un lit et une table.'],core:[LS.C.ILYA,['un lit',/\bun lit\b/],['une table',/\bune table\b/]],errs:[LS.E.ARTNEU,LS.E.UNF]},
  {de:'Du sagst, dass der Computer in der Ecke ist.',sol:['L’ordinateur est dans le coin.','Dans le coin, il y a un ordinateur.'],core:[['ordinateur',/\b(un|l'?)\s?ordinateur\b/],['dans le coin',/\bdans le coin\b/]],errs:[[/\bdans (la|l'?) ?coin\b/,'le coin ist männlich → dans <b>le</b> coin.'],[/\ble ordinateur\b/,'Vokal → <b>l’</b>ordinateur.']]},
  {de:'Du zeigst deine Sammlung: „Und hier ist meine Steinsammlung!“',sol:['Et voilà ma collection de pierres!','Voilà ma collection de pierres!'],core:[['voilà',/\bvoila\b/],['ma collection de pierres',/\bma collection de pierres?\b/]]},
  {de:'Du sagst, dass Clara und Jade auch da sind.',sol:['Clara et Jade sont là aussi.','Elles sont là aussi.'],core:[['Clara et Jade / Elles sont',/\b(clara et jade|elles) sont\b/],['là aussi',/\bla aussi\b|\baussi la\b/]],errs:[LS.E.ILS_F]},
  {de:'Du sagst: Wir hören zusammen CDs.',sol:['Nous écoutons des CD ensemble.','On écoute des CD ensemble.'],core:[['nous écoutons / on écoute',/\bnous ecoutons\b|\bon ecoute\b/],['des CD',/\bdes cd\b/],['ensemble',/\bensemble\b/]],errs:[[/\bdes cds\b/,'des CD – ohne -s.'],[/\bnous ecoute\b|\bnous ecoutez\b/,'nous → -<b>ons</b>: nous écout<b>ons</b>.']]},
  {de:'Du fragst Noah, was es in seinem Zimmer gibt.',sol:['Et toi? Qu’est-ce qu’il y a dans ta chambre?'],core:[['Qu’est-ce qu’il y a',/qu'?\s?est ce qu'?\s?il y a/],['dans ta chambre',/\bdans ta chambre\b/]]}],
  'Muster: Il y a un lit et une table. – L’ordinateur est dans le coin. – Et voilà ma collection de pierres! – Clara et Jade sont là aussi. – Nous écoutons des CD ensemble. – Et toi? Qu’est-ce qu’il y a dans ta chambre?'),
]},
{id:'fehler',block:'Zum Schluss',kind:'Fehlerdetektiv',icon:'🕵️',title:'Fehlerdetektiv: Texte prüfen',sub:'So korrigierst du deinen eigenen Text',lv:2,
html:attn(`<table class="t"><tr><th>✗ falsch</th><th>✓ richtig</th></tr>
 <tr><td><s>Je mapelle Léo.</s></td><td>${F('Je m’appelle Léo.')}</td></tr><tr><td><s>Je suis von Berlin.</s></td><td>${F('Je suis de Berlin.')}</td></tr>
 <tr><td><s>Il et très cool.</s></td><td>${F('Il est très cool.')}</td></tr><tr><td><s>je ecoute / je écoute</s></td><td>${F('j’écoute')}</td></tr>
 <tr><td><s>Lucas et moi, nous sont …</s></td><td>${F('Lucas et moi, nous sommes …')}</td></tr><tr><td><s>il y a une lit</s></td><td>${F('il y a un lit')}</td></tr>
 <tr><td><s>des poster</s></td><td>${F('des posters')}</td></tr><tr><td><s>une ordinateur</s></td><td>${F('un ordinateur')}</td></tr></table>`,'Attention! Typische Fehler in Texten')
 +tip('<b>Korrektur-Runde für deinen Text:</b> 1. Jeder Satz mit Großbuchstabe und Punkt? 2. être richtig (suis, es, est, sommes, êtes, sont)? 3. Verben auf -er mit richtiger Endung? 4. un/une/des passt zum Nomen? 5. Akzente und j’ / m’ / l’?','🔍'),
ex:[
 det('Fehlerdetektiv: Finde die Fehler in Samiras Text.','Salut! Je [mapelle|m’appelle] Samira. Je suis de Berlin. Je [et|suis] en sixième A. Jade et moi, nous [sont|sommes] ensemble dans la classe. À la maison, [je écoute|j’écoute] des CD.','m’appelle · suis · sommes · j’écoute.'),
 det('Fehlerdetektiv: Finde die Fehler in Karims Text.','Voilà ma chambre! Dans ma chambre, il y a [une|un] lit et [un|une] armoire. Il y a des [poster|posters] partout. Dans le coin, il y a [une|un] ordinateur.','un lit · une armoire · des posters · un ordinateur.'),
 det('Fehlerdetektiv: Finde die Fehler.','Le professeur de français, c’est Monsieur Martel. Il [et|est] très cool. Clara et Yasmine [est|sont] dans la cour. Et toi? Tu [tapelles|t’appelles] comment?','est · sont · t’appelles.'),
 mc('Welcher Satz ist richtig?',['Lucas et moi, nous sommes ensemble dans la classe.','Lucas et moi, nous sont ensemble dans la classe.','Lucas et moi, nous est ensemble dans la classe.','Lucas et moi, nous êtes ensemble dans la classe.'],'… et moi = nous → nous sommes.',{fr:true}),
 wr('Verbessere: «Je suis von Strasbourg.»',['Je suis de Strasbourg.'],'Herkunft: Je suis de …',{strict:true}),
 wr('Verbessere: «Il y a une ordinateur.»',['Il y a un ordinateur.'],'l’ordinateur ist männlich → un ordinateur.',{strict:true}),
 wr('Verbessere: «Je ecoute des CD.»',['J’écoute des CD.'],'Vor Vokal: j’ – und écoute mit é.',{strict:true}),
]},
/* ---------------- Nachholbedarf: Lückentext mit Wortkasten & Wortpaare (Cornelsen-Leistungsmessung Unité 1, Aufg. 2 + 3) */
{id:'nh-wortkasten',kind:'Nachholbedarf',nh:true,extra:true,keepOrder:true,icon:'🧺',title:'Nachholbedarf: Lückentext & Wortpaare',sub:'Wortkasten (3 Wörter zu viel) · Ça va? – Pas mal! · Il est cool · Gegensatz-Paare',lv:1,c:'#f97316',
html:card('Das war im Test','🧺','<p>✓ Wortpaare (Aufgabe 3): <b>alles richtig</b>.<br>✓ Lückentext (Aufgabe 2): 11 von 14.<br>✗ <b>Leer</b> geblieben: <b>Ça va?</b> · <b>Oui, pas mal!</b> · <b>Il est cool.</b></p><p>Hier übst du genau diese Aufgaben – erst die Paare, dann den Original-Lückentext, dann neue Texte.</p>'),
ex:[
 mt('Quels mots vont ensemble? – Welche Wörter bilden ein Paar? (wie Aufgabe 3)',[['Oui','Non.','Oui ↔ <b>Non</b> = ja ↔ nein.'],['Super!','Bof!','😄 Super! ↔ 😐 <b>Bof!</b> = toll ↔ na ja.'],['monsieur','madame','👨 monsieur (Herr) ↔ 👩 <b>madame</b> (Frau).'],['elles','ils','👧👧 elles ↔ 👦👦 <b>ils</b>.'],['vous','nous','vous (ihr / Sie) ↔ <b>nous</b> (wir).'],['le garçon','la fille','👦 le garçon ↔ 👧 <b>la fille</b>.'],['Bonjour!','Au revoir!','👋 Bonjour! (Hallo, kommen) ↔ <b>Au revoir!</b> (Tschüss, gehen) – höflich.'],['À plus!','Salut!','Locker zum Abschied: <b>À plus!</b> (bis später) ↔ <b>Salut!</b> (tschüss).'],['la cour','la récréation','🏃 la cour (Schulhof) ↔ ⏰ <b>la récréation</b> (Pause): In der Pause sind alle auf dem Schulhof.'],['le / la professeur','l’élève','👩‍🏫 le / la professeur ↔ 🧒 <b>l’élève</b>.']],'Oui–Non · Super!–Bof! · monsieur–madame · elles–ils · vous–nous · le garçon–la fille · Bonjour!–Au revoir! · À plus!–Salut! · la cour–la récréation · le/la professeur–l’élève.',{lv:1,say:false}),
 mt('Smalltalk: Welche Antwort passt zur Frage?',[['Ça va?','Pas mal!','❓ «Ça va?» = Wie geht’s? → Antwort: <b>Ça va. / Super! / Pas mal! / Bof.</b>'],['Tu t’appelles comment?','Je m’appelle Clara.','Wie heißt du? → <b>Je m’appelle …</b>'],['C’est qui?','C’est Monsieur Martel.','Wer ist das? → <b>C’est …</b> + Name.'],['Il est comment, Noah?','Il est cool!','Wie ist er? → <b>Il est cool / super / pas mal.</b>']],'Ça va? – Pas mal! · Tu t’appelles comment? – Je m’appelle Clara. · C’est qui? – C’est Monsieur Martel. · Il est comment, Noah? – Il est cool!',{lv:1,say:[['','Ça va? Pas mal!'],['','Tu t’appelles comment? Je m’appelle Clara.'],['','C’est qui? C’est Monsieur Martel.']]}),
 X.wk('Complète le texte. Utilise les mots suivants. Attention, il y a trois mots en trop. (Original-Aufgabe 2, 7 P.)',
  'C’est la {0} à l’école «Émile Zola». Les élèves sont dans la {1}. Les {2} sont là aussi.<br><i>Flore:</i> Bonjour, {3} Flore. Et toi?<br><i>Sandrine:</i> Bonjour, Flore. Moi, c’est Sandrine. {4}?<br><i>Flore:</i> Oui, {5}! Je suis {6} à l’école. Je suis en {7} C.<br><i>Sandrine:</i> Je suis en {8} B. Regarde, Flore. Là, c’est Monsieur Monin, le {9} de français.<br><i>Flore:</i> Et la {10}, c’est qui?<br><i>Sandrine:</i> C’est Sylvie.<br><i>Flore:</i> Et le {11} avec Sylvie?<br><i>Sandrine:</i> C’est Marc. C’est l’{12} de Sylvie. Il est {13}.',
  [['récréation'],['cour'],['surveillants'],['je m’appelle',"je m'appelle"],['Ça va'],['pas mal','cool'],['nouvelle'],['sixième','cinquième'],['cinquième','sixième'],['professeur'],['fille'],['garçon'],['ami'],['cool','pas mal']],
  ['sixième','surveillants','récréation','cool','professeur','regarde','nouvelle','fille','pas mal','cour','garçon','je m’appelle','pardon','cinquième','ça va','à demain','ami'],
  'Übrig bleiben: regarde (steht schon im Text), pardon, à demain.',
  {lv:2,distinct:[[5,13],[7,8]],
   tip:{0:'⏰ <b>C’est la récréation</b> = Es ist Pause. Danach: die Schüler sind <b>dans la cour</b> (auf dem Schulhof).',1:'📍 <b>dans la …</b> → ein Ort → <b>la cour</b> (Schulhof).',2:'👥 <b>Les … sont là</b> → Nomen im Plural (mit -s): <b>les surveillants</b>.',3:'Vor dem Namen: <b>Je m’appelle</b> Flore.',4:'❓ Hinter der Lücke steht ein <b>Fragezeichen</b>, und Flore antwortet «Oui, …!» → Sandrine fragt nach dem Befinden: <b>Ça va?</b>',5:'😄 Auf «Ça va?» antwortest du: <b>Ça va. / Super! / Pas mal! / Bof.</b> Im Kasten stehen <b>pas mal</b> und <b>cool</b>.',6:'👧 Flore ist ein Mädchen → <b>nouvelle</b>.',7:'🏫 Nach <b>en</b> kommt die Klasse: en <b>sixième</b> / en <b>cinquième</b>.',8:'🏫 Nach <b>en</b> kommt die Klasse: en <b>cinquième</b> B.',9:'Monsieur Monin, <b>le professeur</b> de français.',10:'👧 <b>la …</b> + Mädchenname (Sylvie) → <b>la fille</b>.',11:'👦 <b>le …</b> + Jungenname (Marc) → <b>le garçon</b>.',12:'👦 Marc ist ein Junge → <b>l’ami</b> (ohne -e).',13:'✨ Nach <b>Il est …</b> kommt, wie jemand ist: <b>cool</b> / <b>pas mal</b>.'},
   xtip:{'regarde':'👀 <b>regarde</b> steht schon im Text («Regarde, Flore.») – es bleibt übrig.','pardon':'🙏 <b>pardon</b> = Entschuldigung – passt hier nirgends, bleibt übrig.','a demain':'👋 <b>à demain</b> = bis morgen – hier verabschiedet sich niemand, bleibt übrig.','ca va':'❓ <b>Ça va?</b> ist eine Frage – passt nur vor ein Fragezeichen.'},
   say:[['','C’est la récréation à l’école Émile Zola. Les élèves sont dans la cour. Les surveillants sont là aussi.'],['Clara','Bonjour, je m’appelle Flore. Et toi?'],['Jade','Bonjour, Flore. Moi, c’est Sandrine. Ça va?'],['Clara','Oui, pas mal! Je suis nouvelle à l’école. Je suis en sixième C.'],['Jade','Je suis en cinquième B. Regarde, Flore. Là, c’est Monsieur Monin, le professeur de français.'],['Clara','Et la fille, c’est qui?'],['Jade','C’est Sylvie.'],['Clara','Et le garçon avec Sylvie?'],['Jade','C’est Marc. C’est l’ami de Sylvie. Il est cool.']]}),
 X.wk('Neuer Text: Complète le dialogue. Attention, il y a trois mots en trop.',
  'C’est la {0} au collège. Théo et Yasmine sont dans la {1}.<br><b>Théo:</b> Salut, Yasmine! {2}?<br><b>Yasmine:</b> {3}! Et toi?<br><b>Théo:</b> Bof … Regarde, là, c’est Karim. Il est {4} à l’école.<br><b>Yasmine:</b> Il est en {5} D?<br><b>Théo:</b> Oui. Et il est {6}!<br><b>Yasmine:</b> Super! À plus, Théo!',
  [['récréation'],['cour'],['Ça va'],['Super','cool'],['nouveau'],['sixième'],['cool','super']],
  ['nouvelle','récréation','super','à demain','cour','sixième','ça va','pardon','cool','nouveau'],
  'Übrig bleiben: nouvelle (Karim ist ein Junge), à demain, pardon.',
  {lv:2,distinct:[[3,6]],
   tip:{0:'⏰ <b>C’est la récréation</b> = Es ist Pause.',1:'📍 <b>dans la …</b> → Ort → <b>la cour</b>.',2:'❓ Fragezeichen + Yasmine antwortet → Théo fragt: <b>Ça va?</b>',3:'😄 Antwort auf «Ça va?»: <b>Super!</b> (oder Pas mal! / Bof.)',4:'👦 Karim ist ein Junge → <b>nouveau</b>.',5:'🏫 en + Klasse → en <b>sixième</b> D.',6:'✨ Nach <b>Il est …</b> → wie er ist: <b>cool</b> / <b>super</b>.'},
   xtip:{'nouvelle':'👦 Karim ist ein <b>Junge</b> → nouveau. <b>nouvelle</b> nur für Mädchen – bleibt übrig.','pardon':'🙏 <b>pardon</b> = Entschuldigung – passt nicht, bleibt übrig.','a demain':'👋 <b>à demain</b> = bis morgen – Yasmine sagt am Ende schon «À plus!». Bleibt übrig.','ca va':'❓ <b>Ça va?</b> ist eine Frage.'},
   say:[['','C’est la récréation au collège. Théo et Yasmine sont dans la cour.'],['Théo','Salut, Yasmine! Ça va?'],['Yasmine','Super! Et toi?'],['Théo','Bof… Regarde, là, c’est Karim. Il est nouveau à l’école.'],['Yasmine','Il est en sixième D?'],['Théo','Oui. Et il est cool!'],['Yasmine','Super! À plus, Théo!']]}),
 X.wk('Neuer Text: Complète le dialogue. Attention, il y a trois mots en trop.',
  '<b>Clara:</b> Bonjour! {0} Clara. Et toi?<br><b>Arjen:</b> Moi, c’est Arjen. Je suis {1} ici. Je suis en {2} D.<br><b>Clara:</b> Super! {3}?<br><b>Arjen:</b> {4}! Et la {5} avec Noah, c’est qui?<br><b>Clara:</b> C’est Jade. C’est l’{6} de Noah. Elle est {7}!<br><b>Arjen:</b> Et le {8} de géo?<br><b>Clara:</b> C’est Madame Fournier. Elle est cool.',
  [['Je m’appelle',"Je m'appelle"],['nouveau'],['sixième'],['Ça va'],['Pas mal','Super'],['fille'],['amie'],['super','pas mal'],['professeur']],
  ['amie','ça va','garçon','professeur','pas mal','nouvelle','je m’appelle','fille','super','ami','sixième','nouveau'],
  'Übrig bleiben: garçon, nouvelle, ami.',
  {lv:2,distinct:[[4,7]],
   tip:{0:'Vor dem Namen: <b>Je m’appelle</b> Clara.',1:'👦 Arjen ist ein Junge → <b>nouveau</b>.',2:'🏫 en + Klasse → en <b>sixième</b> D.',3:'❓ Fragezeichen + Arjen antwortet → <b>Ça va?</b>',4:'😄 Antwort auf «Ça va?»: <b>Pas mal!</b> / <b>Super!</b>',5:'👧 <b>la …</b> und dann «C’est Jade» → <b>la fille</b>.',6:'👧 Jade ist ein Mädchen → <b>l’amie</b> (mit -e).',7:'✨ Nach <b>Elle est …</b> → wie sie ist: <b>super</b> / <b>pas mal</b>.',8:'<b>le professeur</b> de géo – Madame Fournier.'},
   xtip:{'nouvelle':'👦 Arjen ist ein <b>Junge</b> → nouveau. nouvelle bleibt übrig.','ami':'👧 Jade ist ein Mädchen → <b>l’amie</b>. l’ami bleibt übrig.','garcon':'👧 Jade ist ein Mädchen → <b>la fille</b>. garçon bleibt übrig.'},
   say:[['Clara','Bonjour! Je m’appelle Clara. Et toi?'],['Arjen','Moi, c’est Arjen. Je suis nouveau ici. Je suis en sixième D.'],['Clara','Super! Ça va?'],['Arjen','Pas mal! Et la fille avec Noah, c’est qui?'],['Clara','C’est Jade. C’est l’amie de Noah. Elle est super!'],['Arjen','Et le professeur de géo?'],['Clara','C’est Madame Fournier. Elle est cool.']]}),
 X.wk('Neuer Text: Complète le dialogue. Attention, il y a trois mots en trop.',
  'C’est la {0}. Lucas et Samira sont dans la cour.<br><b>Lucas:</b> Salut, Samira! {1}?<br><b>Samira:</b> {2} … Et toi?<br><b>Lucas:</b> {3}! Regarde, là, c’est Monsieur Martel, le {4} de français. Il est {5}!<br><b>Samira:</b> Oui. Et le {6} avec Monsieur Martel, c’est qui?<br><b>Lucas:</b> C’est Noah. Il est en {7} A.<br><b>Samira:</b> {8}, Lucas!<br><b>Lucas:</b> Salut, Samira!',
  [['récréation'],['Ça va'],['Bof','Pas mal'],['Super','Pas mal','Cool'],['professeur'],['cool','super'],['garçon'],['cinquième'],['À plus','Au revoir']],
  ['à plus','garçon','bof','bonjour','récréation','cool','pardon','ça va','professeur','fille','super','cinquième'],
  'Übrig bleiben: bonjour (Begrüßung, nicht Abschied), pardon, fille.',
  {lv:3,distinct:[[2,3,5]],
   tip:{0:'⏰ <b>C’est la récréation</b> = Es ist Pause.',1:'❓ Fragezeichen + Samira antwortet → <b>Ça va?</b>',2:'😐 Samira antwortet auf «Ça va?» und fragt zurück: <b>Bof …</b> (na ja) – oder Pas mal.',3:'😄 Lucas geht es gut: <b>Super!</b>',4:'Monsieur Martel, <b>le professeur</b> de français.',5:'✨ Nach <b>Il est …</b> → wie er ist: <b>cool</b> / <b>super</b>.',6:'👦 <b>le …</b> und dann «C’est Noah» → <b>le garçon</b>.',7:'🏫 en + Klasse → en <b>cinquième</b> A.',8:'👋 Am Ende verabschiedet sich Samira: <b>À plus!</b> (bis später)'},
   xtip:{'bonjour':'👋 <b>Bonjour</b> sagt man beim <b>Kommen</b>. Am Ende geht Samira → <b>À plus!</b> Bonjour bleibt übrig.','pardon':'🙏 <b>pardon</b> = Entschuldigung – bleibt übrig.','fille':'👦 Noah ist ein Junge → <b>le garçon</b>. fille bleibt übrig.','ca va':'❓ <b>Ça va?</b> ist die Frage – die Antwort ist Super! / Pas mal! / Bof.'},
   say:[['','C’est la récréation. Lucas et Samira sont dans la cour.'],['Lucas','Salut, Samira! Ça va?'],['Samira','Bof… Et toi?'],['Lucas','Super! Regarde, là, c’est Monsieur Martel, le professeur de français. Il est cool!'],['Samira','Oui. Et le garçon avec Monsieur Martel, c’est qui?'],['Lucas','C’est Noah. Il est en cinquième A.'],['Samira','À plus, Lucas!'],['Lucas','Salut, Samira!']]}),
 X.wk('Schwer: Schreibe selbst in die Lücken. Der Wortkasten hilft – aber nichts wird abgehakt. Drei Wörter bleiben übrig.',
  '<b>Jade:</b> Bonjour, Madame Fournier!<br><b>Mme Fournier:</b> Bonjour, Jade! {0}?<br><b>Jade:</b> {1}, Madame. Et vous?<br><b>Mme Fournier:</b> {2}! Et le {3} avec toi, c’est qui?<br><b>Jade:</b> C’est Noah. Il est {4} à l’école. Il est en {5} D, avec moi.<br><b>Noah:</b> Bonjour, Madame! {6}, Jade: c’est la {7}! On est dans la cour?<br><b>Jade:</b> Oui! {8}, Madame!',
  [['Ça va'],['Pas mal','Ça va','Super'],['Super','Pas mal','Ça va'],['garçon'],['nouveau'],['sixième'],['Regarde'],['récréation'],['Au revoir']],
  ['ça va','pas mal','super','garçon','nouveau','sixième','regarde','récréation','au revoir','nouvelle','cour','à demain'],
  'Übrig bleiben: nouvelle, cour, à demain.',
  {lv:3,tap:false,mark:false,distinct:[[0,1,2]],
   tip:{0:'❓ Fragezeichen + Jade antwortet → <b>Ça va?</b>',1:'😄 Antwort auf «Ça va?»: <b>Pas mal</b> / Ça va / Super.',2:'😄 Madame Fournier antwortet auf «Et vous?»: <b>Super!</b> / Pas mal!',3:'👦 <b>le …</b> + «C’est Noah» → <b>le garçon</b>.',4:'👦 Noah ist ein Junge → <b>nouveau</b>.',5:'🏫 en + Klasse → en <b>sixième</b> D.',6:'👀 Noah zeigt Jade etwas: <b>Regarde</b>, Jade!',7:'⏰ <b>C’est la récréation</b> = Es ist Pause. (dans <b>la cour</b> steht schon da)',8:'👋 Jade geht: zur Lehrerin höflich <b>Au revoir</b>, Madame!'},
   xtip:{'nouvelle':'👦 Noah ist ein Junge → <b>nouveau</b>. nouvelle bleibt übrig.','cour':'🏃 <b>la cour</b> ist der Schulhof (Ort). «C’est la …!» = Es ist Pause → <b>récréation</b>.','a demain':'👋 <b>à demain</b> = bis morgen – die Pause ist gleich vorbei, nicht der Tag → <b>Au revoir</b>.'},
   say:[['Jade','Bonjour, Madame Fournier!'],['Fournier','Bonjour, Jade! Ça va?'],['Jade','Pas mal, Madame. Et vous?'],['Fournier','Super! Et le garçon avec toi, c’est qui?'],['Jade','C’est Noah. Il est nouveau à l’école. Il est en sixième D, avec moi.'],['Noah','Bonjour, Madame! Regarde, Jade: c’est la récréation! On est dans la cour?'],['Jade','Oui! Au revoir, Madame!']]}),
]},
];
window.TEST_EX=[
 det('Fehlerdetektiv: Korrigiere Lucas’ Text (5 Fehler).','Bonjour! Je [mapelle|m’appelle] Lucas. Je suis [von|de] Berlin. Je suis en sixième A. Léo et moi, nous [sont|sommes] ensemble dans la classe. Dans ma chambre, il y a [une|un] lit et des [poster|posters].','m’appelle · de · sommes · un lit · des posters.',{ref:'fehler',tag:'Texte korrigieren'}),
 gap('Ergänze den Text.','Salut! Je {0} Yasmine. Je {1} de Berlin. À la maison, {2} des CD. Dans ma chambre, il y a {3} armoire et {4} hamac. Et toi? {5} il y a dans ta chambre?',[['m’appelle','suis','est'],['suis','es','m’appelle'],['j’écoute','je écoute','j’écoutes'],['une','un','des'],['un','une','des'],['Qu’est-ce qu’','C’est qui','Comment']],'m’appelle · suis · j’écoute · une armoire · un hamac · Qu’est-ce qu’il y a …?',{ref:'moi-bausteine',tag:'Redemittel'}),
 wr('Übersetze: „Ich bin Schülerin in Straßburg. Ich bin in der 6B.“',['Je suis élève à Strasbourg. Je suis en sixième B.','Je suis élève à Strasbourg. Je suis en 6e B.'],'Je suis élève à Strasbourg. Je suis en sixième B.',{strict:true,ref:'moi-schreiben',tag:'Sich vorstellen'}),
 wr('Übersetze: „In der Ecke gibt es eine Lampe.“',['Dans le coin, il y a une lampe.','Dans le coin il y a une lampe.','Il y a une lampe dans le coin.'],'Dans le coin, il y a une lampe.',{strict:true,ref:'chambre-bausteine',tag:'Zimmer beschreiben'}),
];
/* Pro Durchgang: so viele Aufgaben je Kapitel (Rest = Reserve-Pool); Pflichtaufgaben zu den Heftfehlern */
H.setRun({"nh-wortkasten":7,"moi-luecke":5,"moi-luecke2":3,"moi-zeilen":2,"chambre-luecke":4,"chambre-luecke2":3,"chambre-zeilen":2,"moi-text":3,"moi-bausteine":4,"moi-schreiben":3,"chambre-text":3,"chambre-bausteine":4,"chambre-schreiben":3,fehler:3},{fehler:[0],test:[0]});
/* INTRO */
H.setIntro({
_lesson:{t:'Eigene Texte schreiben',
 was:'In der Arbeit schreibst du wahrscheinlich einen kurzen Text: <b>dich vorstellen</b> (C’est moi!) oder <b>dein Zimmer beschreiben</b> (C’est ma chambre!).',
 warum:'Ein guter Text hat einen klaren Aufbau, ganze Sätze und richtige Formen. Mit den Bausteinen (fertigen Sätzen aus Arjens Mustertexten) schaffst du das sicher.',
 schritte:['<b>Sammeln:</b> Was willst du sagen? (Name, Herkunft, Klasse … oder: Möbel, Sachen, wo sie sind.)','<b>Bausteine nehmen:</b> Je m’appelle Arjen. / Je suis en sixième D. / Dans ma chambre, il y a …','<b>Schreiben:</b> ganze Sätze mit Punkt, 5–8 Sätze.','<b>Prüfen:</b> Verbformen, Artikel, Akzente, Plural-s.'],
 bsp:[['Salut! Je m’appelle Arjen.','Hallo! Ich heiße Arjen.'],['Je suis de Mainz.','Ich komme aus Mainz.'],['Je suis en sixième D.','Ich bin in der 6d.'],['Dans ma chambre, il y a un lit et une table.','In meinem Zimmer gibt es ein Bett und einen Tisch.'],['Il y a des posters partout.','Überall gibt es Poster.']],
 merk:'Begrüßung – Infos in ganzen Sätzen – Schluss. Danach alles prüfen!',
 fallen:['<b>Je suis de Berlin</b> – nicht „von“.','<b>il est</b> (ist) – nicht „il et“ (und).','<b>j’écoute</b> – nicht „je écoute“.','Mit „… et moi“: <b>nous sommes</b> (oder on est).','<b>il y a un / une / des</b> – nicht le / la.'],
 check:['Bausteine auswählen.','Sätze schreiben.','Checkliste abhaken: Formen, Artikel, Akzente.']},
'moi-luecke':{rule:"Kästchen 1 = Personalpronomen · 2 = Artikel le / la / l’ / les · 3 = passende Information (Name, Ort, nouveau / nouvelle).",t:'Lückentext wie in der Arbeit (leicht)',
 was:'In der Arbeit steht vor jeder Lücke ein Kästchen mit einer Zahl. Die Zahl sagt dir, <b>welche Art Wort</b> fehlt.',
 schritte:['Zahl im Kästchen lesen.','Wer ist gemeint? Junge → il / nouveau · Mädchen → elle / nouvelle.','Wort aus dem Wortkasten einsetzen.'],
 bsp:[['Voilà Noah. Il est nouveau.','Das ist Noah. Er ist neu.'],['Voilà Samira. Elle est nouvelle.','Das ist Samira. Sie ist neu.'],['Je suis de Mainz.','Ich komme aus Mainz.'],['Ce sont les surveillants.','Das sind die Aufsichtspersonen.']],
 merk:'1 = je, tu, il, elle … · 2 = le, la, l’, les · 3 = Info',
 fallen:['Mädchen → <b>elle</b> (nicht il) und <b>nouvelle</b>.','Du (Junge) → <b>nouveau</b>.'],
 check:['Kästchen-Zahl lesen.','Person bestimmen.','Einsetzen.']},
'moi-luecke2':{rule:"Ohne Hilfe: Zahl im Kästchen lesen – Person bestimmen (Junge / Mädchen / mehrere) – Form wählen.",t:'Lückentext wie in der Arbeit (schwer)',
 was:'Mehr Lücken, gemischt – und <b>ohne Wortkasten</b>, genau wie in der Arbeit.',
 schritte:['Den ganzen Dialog einmal lesen.','Bei 1: Wer spricht? Über wen?','Bei 2: le / la / l’ / les? Bei 3: steht in Klammern, was gefragt ist.'],
 bsp:[['Et toi, tu es nouveau?','Und du, bist du neu?'],['Jade et Yasmine? Elles sont dans la classe.','Jade und Yasmine? Sie sind in der Klasse.'],['C’est la récré!','Es ist Pause!']],
 merk:'Nur Mädchen/Frauen → elles · gemischt → ils · Junge → nouveau',
 fallen:['<b>Madame</b> … et Clara → <b>elles</b> sont.','Pause = <b>la récré</b>, Schulhof = <b>la cour</b>.'],
 check:['Lesen.','Kästchen beachten.','Prüfen.']},
'moi-zeilen':{rule:"Zu jeder deutschen Zeile ein ganzer französischer Satz: Je m’appelle … · Je suis de + Ort · Je suis en sixième D · Je suis nouveau · Ce sont les …",t:'Zeile für Zeile schreiben',
 was:'In der Arbeit steht in jeder Zeile auf Deutsch, was du sagen sollst – du schreibst den Satz selbst. Jede Zeile gibt 2 Punkte.',
 schritte:['Deutsche Vorgabe genau lesen: Was genau soll rein?','Satz mit den Bausteinen bauen.','Kernteile prüfen: Person, Verb, Ort / Klasse.'],
 bsp:[['Je suis de Mainz.','Ich komme aus Mainz.'],['Je suis en sixième D.','Ich bin in der 6d.'],['Je suis nouveau.','Ich bin neu.'],['Regarde! Ce sont les surveillants.','Schau! Das sind die Aufsichtspersonen.'],['C’est la récré! Salut!','Es ist Pause! Tschüs!']],
 merk:'Woher → de + Ort · Klasse → en · Junge → nouveau · mehrere zeigen → ce sont les',
 fallen:['<s>Je suis de à la maison</s> → Je suis de Mainz.','<s>dans la classe de sixième D</s> → en sixième D.','<s>Ils sont le surveillant</s> → Ce sont les surveillants.'],
 check:['Vorgabe lesen.','Satz schreiben.','Kernteile prüfen.']},
'chambre-luecke':{rule:"Was es gibt (neu) → un / une / des. Was schon bekannt ist → le / la / l’ / les.",t:'Lückentext Zimmer (leicht)',
 was:'Im Zimmertext fehlen vor allem <b>Artikel</b> (Kästchen 2) und <b>Pronomen</b> (Kästchen 1).',
 schritte:['Zahl im Kästchen lesen.','Neu (il y a …) → un / une / des · bekannt → le / la / l’.','Wortkasten benutzen.'],
 bsp:[['Il y a un ordinateur. L’ordinateur est super!','Es gibt einen Computer. Der Computer ist super!'],['Clara et Jade? Elles regardent le hamac.','Clara und Jade? Sie schauen die Hängematte an.']],
 merk:'il y a + un / une / des · danach le / la / l’ / les',
 fallen:['<s>un armoire</s> → <b>une</b> armoire (weiblich).','Zwei Mädchen → <b>elles</b>.'],
 check:['Kästchen lesen.','neu oder bekannt?','Einsetzen.']},
'chambre-luecke2':{rule:"Ohne Hilfe: bei jedem Kästchen 2 fragen: neu (un / une / des) oder bekannt (le / la / l’ / les)?",t:'Lückentext Zimmer (schwer)',
 was:'Viele Lücken, gemischt, ohne Wortkasten.',
 schritte:['Text einmal ganz lesen.','Artikel: männlich / weiblich / Plural? Vokal → l’.','Pronomen: wer ist gemeint?'],
 bsp:[['Dans l’étagère, il y a des livres.','Im Regal gibt es Bücher.'],['Dans le coin, il y a un ordinateur.','In der Ecke gibt es einen Computer.']],
 merk:'dans le coin · dans l’étagère · il y a des posters partout',
 fallen:['<s>dans la coin</s> → dans <b>le</b> coin.','<s>des CDs</s> → des CD.'],
 check:['Lesen.','Artikel prüfen.','Pronomen prüfen.']},
'chambre-zeilen':{rule:"Zu jeder deutschen Zeile ein ganzer Satz: il y a + un / une / des · wo: dans le coin, dans l’étagère · j’écoute / je regarde.",t:'Zeile für Zeile: Zimmer',
 was:'Wie in der Arbeit: Zu jeder Zeile steht auf Deutsch, was du sagen sollst.',
 schritte:['Vorgabe lesen.','Mit il y a + un / une / des schreiben.','Sagen, wo etwas ist.'],
 bsp:[['Il y a un lit, une armoire et une étagère.','Es gibt ein Bett, einen Schrank und ein Regal.'],['Dans le coin, il y a un ordinateur.','In der Ecke steht ein Computer.'],['Il y a des posters partout.','Überall sind Poster.']],
 merk:'il y a + un / une / des – und wo: dans le coin, dans l’étagère',
 fallen:['<s>Il y a la table</s> → Il y a <b>une</b> table.','<s>je écoute</s> → j’écoute.'],
 check:['Vorgabe lesen.','Satz schreiben.','Artikel prüfen.']},
'moi-text':{rule:"Ein Vorstellungstext hat einen Aufbau: Begrüßung und Name – Herkunft, Schule, Klasse – Lehrer und Freunde – was du gern machst – Schluss.",t:'Mustertext: sich vorstellen',
 was:'Léo stellt sich vor. Lies seinen Text (🔊 = Aussprache). Achte darauf, <b>wie</b> er aufgebaut ist – so kannst du deinen eigenen Text genauso bauen.',
 schritte:['Begrüßung und Name.','Woher kommt er? Welche Schule, welche Klasse?','Lehrer, Freunde, was er gern macht.','Schluss / Verabschiedung.'],
 bsp:[['Salut! Je me présente: c’est moi, Léo.','Hallo! Ich stelle mich vor: Das bin ich, Léo.','Léo'],['Je suis de Berlin.','Ich bin aus Berlin.','Léo'],['Je suis élève à Strasbourg.','Ich bin Schüler in Straßburg.','Léo'],['À la maison, j’écoute des CD.','Zu Hause höre ich CDs.','Léo']],
 merk:'Ein Text hat einen Aufbau: Anfang – Infos – Schluss.',
 fallen:['<b>élève</b> mit zwei Akzenten.','<b>à</b> Strasbourg (in) – mit Akzent.'],
 check:['Lesen.','Aufbau erkennen.','Fragen beantworten.']},
'moi-bausteine':{rule:"Name: Je m’appelle … · Herkunft: Je suis de … · Klasse: Je suis en sixième … · Freunde: … et moi, nous sommes …",t:'Bausteine: sich vorstellen',
 was:'Bausteine sind fertige Satzanfänge. Du musst nur noch deine eigenen Infos einsetzen.',
 schritte:['Name: <i>Je m’appelle … / Moi, c’est …</i>','Herkunft: <i>Je suis de …</i>','Schule: <i>Je suis en sixième A. / Je suis élève à …</i>','Freunde: <i>… et moi, nous sommes ensemble.</i>'],
 bsp:[['Je m’appelle Clara.','Ich heiße Clara.'],['Moi, c’est Clara.','Ich bin Clara.'],['Je suis en sixième A.','Ich bin in der 6A.'],['Le professeur de français, c’est Monsieur Martel.','Der Französischlehrer ist Monsieur Martel.'],['Jade et moi, on est ensemble.','Jade und ich sind zusammen.']],
 merk:'je m’appelle (zwei p, zwei l) · je suis de … · … et moi, nous sommes / on est …',
 fallen:['<b>je m’appelle</b>: Apostroph und zwei l – nicht „je mapelle“.','<b>Jade et moi, nous sommes</b> – nicht „nous sont“.'],
 check:['Baustein wählen.','Lücke füllen.','Form prüfen.']},
'moi-schreiben':{rule:"Tippe die Bausteine der Reihe nach an – das ist Arjens kompletter Text (Je m’appelle Arjen. … Je suis en sixième D. …). Dann übe ihn, bis du ihn ohne Hilfe schreiben kannst.",t:'Dein Text: C’est moi!',
 was:'Jetzt schreibst du deinen Text über dich. Die Bausteine sind ganze Sätze – zusammen ergeben sie Arjens Mustertext für die 6d.',
 schritte:['Sammle Stichpunkte (Name, woher, Klasse, Lehrer/in, Freund/in, zu Hause).','Schreib mit den Bausteinen ganze Sätze.','Prüfe mit der Checkliste.','Vergleiche erst danach mit dem Mustertext.'],
 bsp:[['Salut! Je m’appelle Arjen.','Hallo! Ich heiße Arjen.'],['Je suis en sixième D.','Ich bin in der 6d.'],['Noah et moi, nous sommes ensemble dans la classe.','Noah und ich sind zusammen in der Klasse.']],
 merk:'Lieber kurze, richtige Sätze als lange mit Fehlern.',
 fallen:['Nach je kommt -e (je regard<b>e</b>), nach nous -ons.','Am Satzende Punkt.'],
 check:['Sammeln.','Schreiben.','Prüfen.']},
'chambre-text':{rule:"Eine Zimmerbeschreibung: Voilà ma chambre! – Il y a + un / une / des … – wo etwas ist (dans le coin, là …).",t:'Mustertext: das Zimmer',
 was:'Jade beschreibt ihr Zimmer. Lies ihren Text (🔊 = Aussprache). Achte auf <b>il y a</b> + un / une / des und darauf, wie sie sagt, <b>wo</b> etwas ist.',
 schritte:['Einleitung: <i>Voilà ma chambre!</i>','Möbel: <i>Il y a un lit, une table …</i>','Wo? <i>Dans le coin … / Là …</i>','Was sie besonders mag (die Sammlung).'],
 bsp:[['Voilà ma chambre!','Das ist mein Zimmer!','Jade'],['Il y a un lit et une armoire.','Es gibt ein Bett und einen Schrank.','Jade'],['Dans le coin, il y a un hamac.','In der Ecke gibt es eine Hängematte.','Jade'],['Il y a des posters partout.','Überall gibt es Poster.','Jade']],
 merk:'il y a + un / une / des – damit sagst du, was es gibt.',
 fallen:['<b>partout</b> = überall.','<b>des CD</b> und <b>des B.D.</b> ohne s.'],
 check:['Lesen.','Aufbau erkennen.','Fragen beantworten.']},
'chambre-bausteine':{rule:"Was es gibt: il y a + un (m.) / une (f.) / des (Plural, Nomen mit -s). Wo: dans le coin, là, dans l’étagère.",t:'Bausteine: mein Zimmer',
 was:'Mit diesen Bausteinen beschreibst du jedes Zimmer.',
 schritte:['Einleitung: <i>Voilà ma chambre! / C’est ma chambre.</i>','Was gibt es? <i>Dans ma chambre, il y a …</i>','Wo? <i>Dans le coin, … / Là, … / Dans l’étagère, …</i>','Bewertung: <i>Le hamac est super!</i>'],
 bsp:[['Dans ma chambre, il y a une table et une chaise.','In meinem Zimmer gibt es einen Tisch und einen Stuhl.'],['Là, il y a une lampe.','Da gibt es eine Lampe.'],['Dans l’étagère, il y a des livres.','Im Regal gibt es Bücher.'],['Le coin musique est super!','Die Musikecke ist super!']],
 merk:'Erst un / une / des (neu), dann le / la / les (bekannt).',
 fallen:['<i>Dans ma chambre, il y a <b>une</b> armoire</i> – nicht „un armoire“.'],
 check:['Baustein wählen.','Artikel prüfen.','Satz fertig schreiben.']},
'chambre-schreiben':{rule:"Il y a + un / une / des – und jedes Nomen mit dem richtigen Artikel und Plural-s.",t:'Dein Text: C’est ma chambre!',
 was:'Jetzt beschreibst du dein Zimmer. Die Bausteine sind ganze Sätze – zusammen ergeben sie Arjens Mustertext.',
 schritte:['Zeichne dein Zimmer und beschrifte es mit un / une / des.','Schreib 5–8 Sätze mit il y a und sag, wo etwas ist.','Prüfe Artikel, Plural-s und Akzente.'],
 bsp:[['Salut! C’est Arjen. Voilà ma chambre!','Hallo! Hier ist Arjen. Das ist mein Zimmer!'],['Et voilà ma collection de B.D.!','Und hier ist meine Comic-Sammlung!'],['Il y a des posters partout.','Überall gibt es Poster.']],
 merk:'il y a mehrmals benutzen – und jedes Nomen mit dem richtigen Artikel.',
 fallen:['Plural: des livre<b>s</b>, des photo<b>s</b>.'],
 check:['Zeichnen.','Schreiben.','Prüfen.']},
'nh-wortkasten':{rule:"Wortkasten: Lücke anschauen – ❓ dahinter → Frage (Ça va?) · le / la davor → Nomen · nach Il / Elle est → wie jemand ist (cool, pas mal) · benutzte Wörter abhaken · 3 bleiben übrig.",t:'Nachholbedarf: Lückentext & Wortpaare',
 was:'Im Test sind genau die <b>Smalltalk-Lücken</b> leer geblieben: <i>Ça va?</i> · <i>Oui, pas mal!</i> · <i>Il est cool.</i> Hier lernst du, woran du sie erkennst.',
 schritte:['Ganzen Text einmal lesen.','Bei jeder Lücke fragen: Was fehlt hier?','Wort einsetzen und im Kasten abhaken – 3 Wörter bleiben übrig.'],
 bsp:[['Ça va? – Oui, pas mal!','Wie geht’s? – Ja, nicht schlecht!'],['C’est Marc. Il est cool.','Das ist Marc. Er ist cool.'],['Bonjour! ↔ Au revoir!','Hallo! ↔ Auf Wiedersehen!']],
 merk:'Ça va? → Super! / Ça va. / Pas mal! / Bof. · Il / Elle est cool · 3 Wörter bleiben übrig.',
 fallen:['regarde steht schon im Text → bleibt übrig.'],
 check:['Lesen.','Lücke prüfen.','Abhaken.']},
fehler:{rule:"Text prüfen: Passt die Verbform zur Person? Stimmt der Artikel? Apostroph (j’, m’, l’)? Akzente? Keine deutschen Wörter?",t:'Fehlerdetektiv: Texte prüfen',
 was:'In diesen Texten stecken typische Fehler. Wenn du sie findest, findest du sie auch in deinem eigenen Text.',
 schritte:['Lies jeden Satz.','Prüfe: Verbform, Artikel, Apostroph, Akzente, deutsche Wörter.','Tippe die Fehler an.'],
 bsp:[['Je m’appelle Léo.','nicht: <s>Je mapelle Léo.</s>'],['Je suis de Berlin.','nicht: <s>Je suis von Berlin.</s>'],['Il est très cool.','nicht: <s>Il et très cool.</s> – est = ist'],['Lucas et moi, nous sommes …','nicht: <s>nous sont</s>']],
 merk:'Text immer am Ende prüfen: Verb – Artikel – Akzente.',
 fallen:['j’écoute – nicht je écoute.'],
 check:['Lesen.','Prüfen.','Antippen.']}
});
(function(){const W=window,V=window.V;
/* Bildliche Erklärungen (feste Vorlage) – Texte */
const SK_MOI=[['👋','Begrüßung','Salut!'],['🙋','Name','Je m’appelle …'],['🏙️','Woher?','Je suis de …'],['🏫','Klasse','Je suis en sixième A.'],['👫','Freunde','… et moi, nous sommes …'],['🏠','Zu Hause','À la maison, j’écoute …'],['👋','Schluss','Salut!']];
const SK_MOI_A=[['👋','Begrüßung','Salut! Je m’appelle Arjen.'],['🏙️','Woher?','Je suis de Mainz.'],['🏫','Klasse','Je suis en sixième D.'],['👨‍🏫','Lehrer','Le professeur de français, c’est Monsieur Martel.'],['👫','Freund','Noah et moi, nous sommes ensemble dans la classe.'],['🏠','Zu Hause','À la maison, je regarde des B.D.'],['👋','Schluss','Et toi? Tu t’appelles comment? Au revoir!']];
const SK_CH_A=[['🚪','Einleitung','Salut! C’est Arjen. Voilà ma chambre!'],['🛏️','Was gibt es?','Il y a un lit, une armoire et une étagère.'],['📍','Wo?','Là, dans le coin, il y a une table …'],['📚','Sammlung','Et voilà ma collection de B.D.!'],['❓','Schluss','Et toi? Qu’est-ce qu’il y a dans ta chambre?']];
const SK_CH=[['🚪','Einleitung','Voilà ma chambre!'],['🛏️','Was gibt es?','Il y a un lit, une …'],['📍','Wo?','Dans le coin, il y a …'],['⭐','Lieblingssache','Le hamac est super!']];
H.patchIntro({
_lesson:{vis:V.skel(SK_MOI.slice(0,4))+V.skel(SK_CH.slice(0,3)),
 was:'In der Arbeit schreibst du einen kurzen Text: <b>C’est moi!</b> oder <b>C’est ma chambre!</b>',
 warum:'Mit fertigen Bausteinen schreibst du sicher und schnell.',
 schritte:[['<span class="big-ic">📝</span>','Infos sammeln'],['<span class="big-ic">🧱</span>','Bausteine nehmen'],['<span class="big-ic">✅</span>','prüfen: Verb, Artikel, Akzente']],
 merk:'Begrüßung – Infos in ganzen Sätzen – Schluss. Dann prüfen!',
 fallen:[['Je suis von Berlin.','Je suis de Berlin.','„aus“ = <b>de</b>.'],['je écoute','j’écoute','Vokal → <b>j’</b>.'],['Il y a le lit.','Il y a un lit.','il y a + un / une / des.']]},
'moi-luecke':{vis:'<div class="aset"><span class="kb kb1">1</span>'+V.b('il / elle','p')+' <span class="kb kb2">2</span>'+V.b('le / la / l’ / les','r')+' <span class="kb kb3">3</span>'+V.b('Mainz · nouveau','v')+'</div>',
 was:'Die Zahl im Kästchen sagt dir, welche Art Wort fehlt.',
 warum:'So musst du nicht raten – du weißt sofort, ob ein Pronomen, ein Artikel oder eine Info fehlt.',
 schritte:[['<span class="kb kb1">1</span>','Pronomen: wer?'],['<span class="kb kb2">2</span>','Artikel: le, la, l’, les'],['<span class="kb kb3">3</span>','Info: Name, Ort, nouveau']],
 fallen:[['Voilà Samira. Il est nouvelle.','Voilà Samira. Elle est nouvelle.','👧 Mädchen → <b>elle</b>.'],['Je suis nouvelle. (Arjen)','Je suis nouveau.','👦 Junge → <b>nouveau</b>.']]},
'moi-luecke2':{vis:'<div class="aset">'+V.fig('ff')+V.b('Elles','p')+' · '+V.fig('mf')+V.b('Ils','p')+' · '+V.fig('m')+V.b('nouveau','v')+'</div>',
 was:'Mehr Lücken, ohne Wortkasten – wie in der Arbeit.',
 warum:'Vor jeder Lücke: Wer ist gemeint? Daran hängt alles.',
 schritte:[['<span class="big-ic">📖</span>','ganz lesen'],[V.fig('ff'),'nur Mädchen → elles'],[V.fig('mf'),'gemischt → ils']],
 fallen:[['Madame Fournier et Clara? Ils sont là.','Elles sont là.','👩👧 → <b>elles</b>.'],['C’est la cour! (Pause)','C’est la récré!','⏰ Pause = <b>la récré</b>.']]},
'moi-zeilen':{vis:V.train('Je/s|suis/v|de Mainz./r',{labels:true})+V.train('Je/s|suis/v|en sixième D./r'),
 was:'Deutsche Vorgabe → ganzer französischer Satz.',
 warum:'Jede Zeile gibt Punkte für die Kernteile – auch wenn ein Akzent fehlt.',
 schritte:[['<span class="big-ic">🇩🇪</span>','Vorgabe lesen'],['<span class="big-ic">🧱</span>','Satz bauen'],['<span class="big-ic">✅</span>','Kernteile prüfen']],
 fallen:[['Je suis de à la maison.','Je suis de Mainz.','📍 Woher → de + Ort.'],['Je suis dans la classe de sixième D.','Je suis en sixième D.','🏫 Klasse → en.'],['Ils sont le surveillant.','Ce sont les surveillants.','👥 → <b>Ce sont les</b> …']]},
'chambre-luecke':{vis:'<div class="aset">'+V.b('il y a','v')+V.art('un')+' <span class="big-ic">→</span> '+V.art('l’')+'</div>',
 was:'Erst neu (un / une / des), dann bekannt (le / la / l’ / les).',
 warum:'Der Artikel zeigt, ob etwas neu ins Spiel kommt.',
 schritte:[['<span class="kb kb2">2</span>','Artikel'],[V.b('il y a','v'),'neu → un / une / des'],['<span class="big-ic">👀</span>','bekannt → le / la / l’']],
 fallen:[['Il y a la table.','Il y a une table.','nach il y a → <b>une</b>.']]},
'chambre-luecke2':{vis:'<div class="aset">'+V.b('dans le coin','r')+V.b('dans l’étagère','r')+'</div>',
 was:'Viele Artikel, ohne Hilfe.',
 warum:'Vokal am Anfang → l’; männlich → le / un; weiblich → la / une.',
 schritte:[['<span class="big-ic">📖</span>','lesen'],[V.art('l’'),'Vokal → l’'],['<span class="kb kb1">1</span>','Pronomen prüfen']],
 fallen:[['dans la coin','dans le coin','le coin ist männlich.']]},
'chambre-zeilen':{vis:V.train('Il y a/v|un lit/r|dans ma chambre./r'),
 was:'Zu jeder Zeile ein ganzer Satz über dein Zimmer.',
 warum:'il y a + un / une / des ist das Herz jeder Zimmerbeschreibung.',
 schritte:[['<span class="big-ic">🇩🇪</span>','Vorgabe lesen'],[V.b('il y a','v'),'Sachen nennen'],['<span class="big-ic">📍</span>','wo? dans le coin …']],
 fallen:[['je écoute des CD','j’écoute des CD','Vokal → <b>j’</b>.']]},
'moi-text':{vis:'<div class="aset">'+V.who('Léo')+'</div>'+V.skel(SK_MOI),
 was:'Léo stellt sich vor. Schau, wie sein Text gebaut ist.',
 warum:'Dein Text bekommt denselben Bauplan.',
 schritte:[['<span class="big-ic">👋</span>','Begrüßung + Name'],['<span class="big-ic">🏙️🏫</span>','Woher? Klasse?'],['<span class="big-ic">👫🏠</span>','Freunde, zu Hause – Schluss']],
 fallen:[['Je suis eleve a Strasbourg.','Je suis élève à Strasbourg.','élève: 2 Akzente · à mit Akzent.']]},
'moi-bausteine':{vis:V.skel(SK_MOI.slice(1,5)),
 was:'Bausteine = fertige Satzanfänge. Du setzt nur deine Infos ein.',
 warum:'So sind die Sätze automatisch richtig gebaut.',
 schritte:[[V.b('Je m’appelle','v'),'Name'],[V.b('Je suis de','v'),'Herkunft'],[V.b('… et moi, nous sommes','v'),'Freunde']],
 fallen:[['je mapelle Clara','Je m’appelle Clara.','m’ + pp + ll.'],['Jade et moi, nous sont amis.','Jade et moi, nous sommes amis.','nous → <b>sommes</b>.']]},
'moi-schreiben':{vis:V.skel(SK_MOI_A),
 was:'Die Bausteine sind ganze Sätze – zusammen ergeben sie Arjens Text (6d).',
 warum:'Lieber kurze, richtige Sätze als lange mit Fehlern.',
 schritte:[['<span class="big-ic">📝</span>','Stichpunkte sammeln'],['<span class="big-ic">🧱</span>','Bausteine der Reihe nach antippen'],['<span class="big-ic">✅</span>','Checkliste – dann Mustertext vergleichen']],
 fallen:[['Je regardes des photos.','Je regarde des photos.','je → <b>-e</b>.']]},
'chambre-text':{vis:(W.ROOMS&&W.ROOMS.jade?W.ROOMS.jade.svg:'')+V.skel(SK_CH),
 was:'Jade beschreibt ihr Zimmer: was es gibt und wo.',
 warum:'il y a + un / une / des – damit zählst du Sachen auf.',
 schritte:[['<span class="big-ic">🚪</span>','Voilà ma chambre!'],[V.b('Il y a','v')+V.art('un'),'Sachen aufzählen'],['<span class="big-ic">📍</span>','Wo? Dans le coin …']],
 fallen:[['Il y a des CDs.','Il y a des CD.','CD ohne -s.']]},
'chambre-bausteine':{vis:V.skel(SK_CH),
 was:'Mit diesen Bausteinen beschreibst du jedes Zimmer.',
 warum:'Einleitung – was gibt es – wo – was ist super.',
 schritte:[[V.b('Dans ma chambre, il y a','v'),'Was gibt es?'],[V.b('Dans le coin,','x'),'Wo?'],[V.b('… est super!','v'),'Bewertung']],
 fallen:[['Dans ma chambre, il y a la table.','Dans ma chambre, il y a une table.','nach il y a → <b>une</b>.']]},
'chambre-schreiben':{vis:V.skel(SK_CH_A),
 was:'Die Bausteine sind ganze Sätze – zusammen ergeben sie Arjens Zimmertext.',
 warum:'Der gleiche Bauplan – nur deine Sachen.',
 schritte:[['<span class="big-ic">🛏️</span>','Sachen sammeln (mit un / une / des)'],['<span class="big-ic">🧱</span>','Bausteine der Reihe nach antippen'],['<span class="big-ic">✅</span>','prüfen']],
 fallen:[['Il y a un lampe.','Il y a une lampe.','lampe ist weiblich.']]},
'nh-wortkasten':{h:'💬 Smalltalk: <b>Ça va?</b>',
 vis:'<div class="aset">'+V.b('Ça va?','v',{icon:'❓',lbl:'Wie geht’s?'})+'</div><div class="wk-scale"><span>😄 Super!<small>toll</small></span><span>🙂 Ça va.<small>gut</small></span><span>🙂 Pas mal!<small>nicht schlecht</small></span><span>😐 Bof.<small>na ja</small></span></div>',
 was:'<b>Ça va?</b> ist die Frage „Wie geht’s?“. Die Antwort sagt, wie es dir geht.',
 warum:'Im Lückentext erkennst du die Frage am <b>Fragezeichen</b> hinter der Lücke – und daran, dass der andere mit <i>Oui, …!</i> antwortet.',
 schritte:[['<span class="big-ic">❓</span>','Lücke + <b>?</b> und danach eine Antwort → <b>Ça va?</b>'],['<span class="big-ic">💬</span>','Antwort: <b>Ça va. / Super! / Pas mal! / Bof.</b>'],['<span class="big-ic">🔁</span>','Zurückfragen: <b>Et toi?</b> – zur Lehrerin: <b>Et vous?</b>']],
 bsp:[['Salut, Flore! Ça va? – Oui, pas mal!','Hallo, Flore! Wie geht’s? – Ja, nicht schlecht!'],['Ça va? – Bof … Et toi? – Super!','Wie geht’s? – Na ja … Und dir? – Super!']],
 fallen:[['Bonjour, Flore. Moi, c’est Sandrine. ___? (leer)','Bonjour, Flore. Moi, c’est Sandrine. Ça va?','❓ Fragezeichen + Antwort «Oui, …!» → <b>Ça va?</b>'],['Oui, ___! (leer)','Oui, pas mal!','Antwort auf Ça va?: <b>pas mal / super / cool</b>.']],
 parts:[
 {h:'✨ Leute beschreiben: <b>Il est cool</b>',
  vis:'<div class="aset">'+V.fig('m')+V.train('Il/p|est/v|cool./r',{labels:false})+'</div><div class="aset">'+V.fig('f')+V.train('Elle/p|est/v|super./r',{labels:false})+'</div>',
  was:'Nach <b>Il est …</b> / <b>Elle est …</b> kommt, <b>wie</b> jemand ist: <b>cool</b>, <b>super</b>, <b>pas mal</b> – oder <b>nouveau / nouvelle</b>.',
  schritte:[[V.b('Il est','v'),'+ wie er ist: cool / super / pas mal / nouveau'],[V.b('Elle est','v'),'+ wie sie ist: cool / super / nouvelle'],['<span class="big-ic">❓</span>','Fragen: <b>C’est qui?</b> = Wer ist das? · <b>Il est comment?</b> = Wie ist er?']],
  bsp:[['C’est Marc. C’est l’ami de Sylvie. Il est cool.','Das ist Marc, Sylvies Freund. Er ist cool.'],['C’est Jade. C’est l’amie de Noah. Elle est super!','Das ist Jade, Noahs Freundin. Sie ist super!']],
  fallen:[['Il est ça va.','Il est cool.','<b>Ça va?</b> ist eine Frage, keine Eigenschaft.'],['Jade? C’est l’ami de Noah.','C’est l’amie de Noah.','👧 Mädchen → l’ami<b>e</b> · 👦 Junge → l’ami.']]},
 {h:'🔁 Wortpaare: Gegenteile & Paare',
  vis:'<div class="wk-pairs">'+[['Oui','Non'],['Super!','Bof!'],['Bonjour!','Au revoir!'],['À plus!','Salut!'],['monsieur','madame'],['le garçon','la fille'],['le / la professeur','l’élève'],['la cour','la récréation'],['vous','nous'],['ils','elles']].map(p=>V.b(p[0],'r')+'<span class="ar">↔</span>'+V.b(p[1],'r')).join('')+'</div>',
  was:'Zwei Wörter gehören zusammen, wenn sie <b>Gegenteile</b> sind (Oui ↔ Non) oder <b>zusammen passen</b> (la cour ↔ la récréation: in der Pause sind alle im Hof).',
  schritte:[['<span class="big-ic">👋</span>','<b>Bonjour!</b> beim Kommen ↔ <b>Au revoir!</b> beim Gehen'],['<span class="big-ic">✌️</span>','Locker: <b>À plus!</b> (bis später) ↔ <b>Salut!</b> (hallo / tschüss)'],['<span class="big-ic">⏰</span>','<b>la récréation</b> (la récré) = Pause · <b>la cour</b> = Schulhof']],
  fallen:[['la cour – la fille','la cour – la récréation','🏃 Schulhof ↔ ⏰ Pause gehören zusammen.']]},
 {h:'🧺 So knackst du den Wortkasten',
  vis:'<div class="kb-bank wk-bank"><span class="lbl">🧺</span> <span class="kb-w wk-w used">cour</span><span class="kb-w wk-w">ça va</span><span class="kb-w wk-w">pas mal</span><span class="kb-w wk-w">regarde</span><span class="kb-w wk-w">pardon</span><span class="kb-w wk-w">à demain</span></div>',
  was:'Bei jeder Lücke fragst du: <b>Welche Art Wort</b> fehlt hier?',
  schritte:[['<span class="big-ic">❓</span>','<b>?</b> hinter der Lücke → Frage: <b>Ça va?</b>'],[V.b('la / le / l’ / les','r'),'Artikel davor → <b>Nomen</b>: la cour, le garçon, les surveillants'],[V.b('Il est','v'),'nach Il / Elle est → <b>wie</b>: cool, pas mal, nouvelle'],[V.b('en','r'),'nach en → Klasse: <b>sixième</b> (6.) / <b>cinquième</b> (7.) · vor einem Namen → <b>je m’appelle</b>'],['<span class="big-ic">✅</span>','Benutzte Wörter <b>abhaken</b> – am Ende bleiben <b>3</b> übrig.']],
  fallen:[['… Regarde, Flore. (regarde noch einmal einsetzen)','regarde bleibt übrig','👀 <b>regarde</b> steht schon im Text.'],['à demain / pardon in eine Lücke','bleiben übrig','<b>à demain</b> = bis morgen · <b>pardon</b> = Entschuldigung – passen hier nicht.']]}]},
fehler:{vis:V.vs('Il/s|et/v|de Berlin./r','Il/s|est/v|de Berlin./r'),
 was:'Finde typische Text-Fehler.',
 warum:'Wer Fehler findet, macht sie seltener.',
 schritte:[['<span class="big-ic">🔍</span>','Satz für Satz lesen'],[V.b('est','v')+' / '+V.b('et','r'),'Verb, Artikel, Akzente prüfen'],['<span class="big-ic">👆</span>','Fehler antippen']],
 fallen:[['Il et nouveau.','Il est nouveau.','<b>est</b> = ist · <b>et</b> = und.']]}
});

})();

})();
window.HUBCAP("texte");
(function(){
/* Lektion: Écouter – Hörverstehen */
const {F,G,conj,dlg,merk,attn,tip,hoer,card,reveal,tabs,track,steps,grp,ob,room,spk,spkLines}=H;
const {mc,pick,gap,gapw,ord,wr,mt,dl,clk,mark,mul,seg,tf,det}=X;
window.LESSON={slug:'ecouter',title:'Hörverstehen',fr:'Écouter – bien écouter!',icon:'🎧',color:'#0284c7',testN:16,
 intro:'In der Klassenarbeit gibt es Hörtexte: eine Vorstellung, eine Zimmerbeschreibung oder ein Gespräch auf dem Schulhof. Hier lernst du die besten <b>Hör-Strategien</b> und trainierst mit Hörtexten wie in der Arbeit. <b>Das Transkript</b> (der Text zum Mitlesen) wird erst freigeschaltet, wenn du die Aufgaben gemacht hast.'};
/* Zimmer aus den Grammatik-Lektionen (für „Hören zur Grammatik“) */
room('theo','La chambre de Théo',[
 ['poster',20,14,52,'le poster'],['armoire',332,100,68,'l’armoire'],['lit',4,112,108,'le lit'],['etagere',118,80,88,'l’étagère'],['minichaine',128,46,38,'la minichaîne'],
 ['table',214,112,80,'la table'],['ordinateur',220,78,44,'l’ordinateur'],['globe',264,82,40,'le globe'],['chaise',280,128,52,'la chaise'],['guitare',176,164,50,'la guitare'],['lampe',236,168,48,'la lampe']],{wx:100});
room('noah','La chambre de Noah',[
 ['poster',20,14,46,'des posters',2],['armoire',330,100,68,'une armoire'],['hamac',4,92,96,'un hamac'],['lit',110,120,96,'un lit'],
 ['table',226,112,78,'une table'],['ordinateur',232,78,42,'un ordinateur'],['chaise',282,128,50,'une chaise'],['figurine',268,90,26,'des figurines',3],
 ['livre',184,178,36,'des livres',3],['guitare',190,26,48,'une guitare'],['lampe',252,166,44,'une lampe'],['cd',304,190,26,'des CD',3]],{wx:110});
room('jade','La chambre de Jade',[
 ['poster',8,10,42,'des posters',2],['photo',232,22,34,'des photos',2],['hamac',2,94,88,'un hamac'],['lit',90,118,92,'un lit'],
 ['table',186,118,72,'une table'],['ordinateur',204,104,36,'un ordinateur'],['chaise',250,132,46,'une chaise'],
 ['armoire',306,96,72,'une armoire'],['etagere',300,4,94,'une étagère'],['livre',306,10,27,'des livres',3],['bd',306,54,27,'des B.D.',3],
 ['minichaine',58,184,40,'une minichaîne'],['cd',104,198,22,'des CD',3],['pierre',196,190,26,'des pierres (la collection)',3]],{wx:140,wall:'#ede9fe'});
room('karim','La chambre de Karim',[
 ['poster',10,12,42,'des posters',2],['etagere',296,4,94,'une étagère'],['bd',302,10,27,'des B.D.',3],['figurine',302,54,26,'des figurines',3],
 ['lit',8,116,98,'un lit'],['armoire',112,102,70,'une armoire'],['table',196,118,74,'une table'],['ordinateur',214,104,36,'un ordinateur'],
 ['guitare',282,112,52,'une guitare'],['minichaine',336,136,42,'une minichaîne'],['globe',236,184,34,'un globe'],['cd',300,196,22,'des CD',3]],{wx:150,wall:'#e0f2fe'});
const T=(id)=>'T:'+id;
window.TRACKS={
 samira:{title:'Je me présente',kind:'Hörtext 1 · Vorstellung',intro:'Samira stellt sich vor. Lies zuerst die Aufgaben, dann hör zu.',lines:[
  ['Samira','Bonjour! Je me présente: je m’appelle Samira. Samira, avec un S.','Guten Tag! Ich stelle mich vor: Ich heiße Samira. Samira, mit S.'],
  ['Samira','Je suis de Berlin.','Ich komme aus Berlin.'],
  ['Samira','Je suis élève à Strasbourg. Je suis en sixième B.','Ich bin Schülerin in Straßburg. Ich bin in der 6B.'],
  ['Samira','La professeur de français, c’est Madame Fournier. Elle est très cool.','Die Französischlehrerin ist Frau Fournier. Sie ist sehr cool.'],
  ['Samira','Voilà Jade. Jade et moi, nous sommes ensemble dans la classe.','Das ist Jade. Jade und ich sind zusammen in der Klasse.'],
  ['Samira','À la maison, je parle avec Yasmine, j’écoute des CD et je regarde des photos.','Zu Hause rede ich mit Yasmine, höre CDs und schaue Fotos an.'],
  ['Samira','Dans ma chambre, il y a un lit, une étagère et des figurines.','In meinem Zimmer gibt es ein Bett, ein Regal und Figuren.'],
  ['Samira','Et toi? Tu t’appelles comment? Au revoir!','Und du? Wie heißt du? Auf Wiedersehen!']]},
 karim:{title:'La chambre de Karim',kind:'Hörtext 2 · Zimmer',intro:'Karim zeigt sein Zimmer. Was gibt es dort – und was nicht?',lines:[
  ['Karim','Salut! C’est Karim. Voilà ma chambre!','Hallo! Hier ist Karim. Das ist mein Zimmer!'],
  ['Karim','Il y a un lit et une armoire.','Es gibt ein Bett und einen Schrank.'],
  ['Karim','Là, il y a une table et un ordinateur.','Da gibt es einen Tisch und einen Computer.'],
  ['Karim','Dans l’étagère, il y a des B.D. et des figurines.','Im Regal gibt es Comics und Figuren.'],
  ['Karim','Dans le coin musique, il y a une guitare et une minichaîne.','In der Musikecke gibt es eine Gitarre und eine Mini-Stereoanlage.'],
  ['Karim','Il y a aussi un globe – la géo, c’est super!','Es gibt auch einen Globus – Erdkunde ist super!'],
  ['Karim','Un hamac? Non, le hamac est dans la chambre de Noah.','Eine Hängematte? Nein, die Hängematte ist in Noahs Zimmer.']]},
 cour:{title:'À la récré',kind:'Hörtext 3 · Gespräch auf dem Schulhof',intro:'Clara und Théo sind in der Pause auf dem Schulhof. Dann kommt ein Junge dazu.',lines:[
  ['Clara','Salut, Théo! Ça va?','Hallo, Théo! Wie geht’s?'],
  ['Théo','Ça va très bien. Et toi?','Sehr gut. Und dir?'],
  ['Clara','Super! Regarde, le garçon avec la guitare. C’est qui?','Super! Schau mal, der Junge mit der Gitarre. Wer ist das?'],
  ['Théo','Je ne sais pas.','Ich weiß es nicht.'],
  ['Karim','Salut! Je m’appelle Karim. Je suis nouveau.','Hallo! Ich heiße Karim. Ich bin neu.'],
  ['Clara','Salut, Karim! Moi, c’est Clara. Clara, avec un C. Et voilà Théo.','Hallo, Karim! Ich bin Clara. Clara mit C. Und das ist Théo.'],
  ['Théo','Tu es de Strasbourg?','Kommst du aus Straßburg?'],
  ['Karim','Non, je suis de Berlin. Je suis en sixième A.','Nein, ich komme aus Berlin. Ich bin in der 6A.'],
  ['Clara','Cool! Nous sommes aussi en sixième A!','Cool! Wir sind auch in der 6A!'],
  ['Théo','Et la fille, là? C’est qui?','Und das Mädchen da? Wer ist das?'],
  ['Karim','C’est Yasmine. Elle est en cinquième.','Das ist Yasmine. Sie ist in der 7. Klasse.']]},
 tel:{title:'Au téléphone',kind:'Hörtext 4 · Probe-Hörverstehen',intro:'Lucas telefoniert mit Jade. Lies zuerst alle Aufgaben!',lines:[
  ['Lucas','Salut, Jade! Ça va?','Hallo, Jade! Wie geht’s?'],
  ['Jade','Ça va bien. Je regarde des photos de la classe. Et toi?','Gut. Ich schaue Fotos von der Klasse an. Und du?'],
  ['Lucas','Moi, j’écoute un CD de Théo. C’est trop cool!','Ich höre eine CD von Théo. Die ist total cool!'],
  ['Jade','Et Léo? Il est chez toi?','Und Léo? Ist er bei dir?'],
  ['Lucas','Non, Léo et Noah sont à la maison. Ils regardent des B.D.','Nein, Léo und Noah sind zu Hause. Sie schauen Comics an.'],
  ['Jade','Et Clara et Yasmine?','Und Clara und Yasmine?'],
  ['Lucas','Elles sont chez Clara. Elles parlent, elles parlent …','Sie sind bei Clara. Sie reden und reden …'],
  ['Jade','Ah, cool! Salut, Lucas! Au revoir!','Ach, cool! Tschüs, Lucas! Auf Wiedersehen!']]},
};
const STRAT=steps(['<b>Vor dem Hören: Aufgaben lesen!</b> Was sollst du herausfinden? Unterstreiche Schlüsselwörter (Namen, Orte, Zahlen, Sachen).','<b>Vermuten:</b> Worum geht es wohl? Welche Wörter könnten vorkommen (z. B. il y a, un lit, une table …)?','<b>1. Hören:</b> Nur zuhören – Worum geht es? Wer spricht? Nicht jedes Wort verstehen wollen!','<b>2. Hören:</b> Jetzt gezielt die Antworten suchen und Notizen machen (Stichworte reichen).','<b>Danach:</b> Lücken mit Logik füllen. Nichts leer lassen – lieber raten!']);
window.CHAPTERS=[
{id:'strategien',kind:'Strategien',icon:'🧭',title:'So hörst du wie ein Profi',sub:'5 Schritte für jeden Hörtext',lv:1,
html:card('Die 5 Schritte','🧭',STRAT)
 +tip('<b>Signalwörter</b> helfen dir: <span class="fr">il y a</span> → jetzt kommen Sachen · <span class="fr">Je suis de</span> → Herkunft · <span class="fr">C’est qui?</span> → eine Person wird vorgestellt · <span class="fr">Et toi?</span> → eine Frage.','🔑')
 +hoer(`<ul><li><b>Endungen hört man oft nicht:</b> ${F('il regarde')} = ${F('ils regardent')}. Achte auf den Zusammenhang (Namen, <span class="fr">et</span>).</li><li><b>Liaison verrät den Plural:</b> ${F('ils‿écoutent')} [z]</li><li><b>le – les</b> klingt verschieden: ${F('le livre')} [lə] – ${F('les livres')} [le]</li><li><b>Frage oder Aussage?</b> Hör auf die Stimme: ${F('Tu es nouveau?')} geht am Ende nach oben ↗.</li></ul>`,'Worauf du beim Hören achtest')
 +tip('Auf dem iPhone: <b>Stummschalter aus</b> und Lautstärke hoch – oder Kopfhörer benutzen.','🔊'),
ex:[
 mc('Was machst du <b>zuerst</b>, bevor der Hörtext startet?',['Die Aufgaben lesen und Schlüsselwörter markieren.','Sofort alles mitschreiben.','Die Augen zumachen.','Die Lösung raten.'],'Wenn du die Aufgaben kennst, weißt du, worauf du achten musst.'),
 mc('Du verstehst ein Wort nicht. Was tust du?',['Weiterhören – man muss nicht jedes Wort verstehen.','Aufhören und auf den Anfang warten.','Die Aufgabe leer lassen.','Laut fragen.'],'Konzentriere dich auf das, was du für die Aufgabe brauchst.'),
 mc('Warum hört man einen Hörtext <b>zweimal</b>?',['Beim 1. Mal: Worum geht es? Beim 2. Mal: Details und Antworten.','Weil es beim 1. Mal zu leise ist.','Beim 2. Mal liest man das Transkript.','Das braucht man nicht.'],'Erst das Ganze, dann die Details.'),
 mc('Hör zu: Frage oder Aussage?',['Frage','Aussage'],'Die Stimme geht am Ende hoch ↗ – das ist eine Frage: «Tu es nouveau?»',{au:[['Clara','Tu es nouveau?']]}),
 mc('Hör zu: Frage oder Aussage?',['Aussage','Frage'],'«Il est de Berlin.» – die Stimme geht am Ende nach unten: Aussage.',{au:[['Théo','Il est de Berlin.']]}),
 mc('Welches Signalwort zeigt: Jetzt werden Sachen in einem Zimmer aufgezählt?',['il y a','je suis de','au revoir','c’est qui?'],'il y a = es gibt.',{fr:true}),
 mc('Hör zu: Wie schreibt man den Namen?',['Karim','Carim','Karime','Carime'],'«Karim, avec un K.»',{au:[['Karim','Je m’appelle Karim. Karim, avec un K.']]}),
]},
{id:'hoergym',kind:'Hör-Gym',icon:'💪',title:'Hör-Gym: genau hinhören',sub:'le/la/les, un/une, il/ils, nous/vous',lv:1,
html:hoer(`<table class="t"><tr><th>Das hörst du</th><th>Beispiel</th></tr><tr><td>[lə] / [la] / [le]</td><td>${F('le lit')} ${F('la lampe')} ${F('les lits')}</td></tr><tr><td>[œ̃] / [yn]</td><td>${F('un lit')} ${F('une table')}</td></tr><tr><td>[ilɛ] / [ɛlɛ]</td><td>${F('il est')} ${F('elle est')}</td></tr><tr><td>[ilsɔ̃] / [ɛlsɔ̃]</td><td>${F('ils sont')} ${F('elles sont')}</td></tr><tr><td>[z] bei Liaison</td><td>${F('ils‿écoutent')} ${F('les‿armoires')}</td></tr></table>`,'Kleine Wörter – großer Unterschied'),
ex:[
 mc('Hör zu: Welchen Artikel hörst du?',['les','le','la','l’'],'[le] = les → Plural: les chaises.',{au:'les chaises',say:false}),
 mc('Hör zu: Welchen Artikel hörst du?',['le','les','la','l’'],'[lə] = le: le cahier.',{au:'le cahier',say:false}),
 mc('Hör zu: Welchen Artikel hörst du?',['une','un','des'],'[yn] = une: une lampe.',{au:'une lampe',say:false}),
 mc('Hör zu: Welchen Artikel hörst du?',['un','une','des'],'[œ̃n] = un mit Liaison: un‿ordinateur.',{au:'un ordinateur',say:false}),
 pick('Hör zu und tippe auf das passende Bild.',[[ob('livre',3),'les livres'],[ob('livre'),'le livre'],[ob('cahier',3),'les cahiers'],[ob('cahier'),'le cahier']],'Du hörst [le livʁ] – les livres, Plural.',{au:'les livres'}),
 pick('Hör zu und tippe auf das passende Bild.',[[ob('chaise'),'une chaise'],[ob('chaise',3),'des chaises'],[ob('table'),'une table'],[ob('lampe'),'une lampe']],'une chaise = ein Stuhl.',{au:'une chaise'}),
 pick('Hör zu: Wer ist gemeint?',[[grp('ff'),'elles sont – mehrere Mädchen'],[grp('f'),'elle est – ein Mädchen'],[grp('m'),'il est – ein Junge'],[grp('mm'),'ils sont – mehrere Jungen']],'«Elles sont dans la cour.» – [ɛlsɔ̃] = elles sont.',{au:'Elles sont dans la cour.',say:false}),
 pick('Hör zu: Wer ist gemeint?',[[grp('m'),'il est – ein Junge'],[grp('mm'),'ils sont – mehrere'],[grp('f'),'elle est – ein Mädchen'],[grp('ff'),'elles sont – mehrere Mädchen']],'«Il est nouveau.» – [ilɛ] = il est.',{au:'Il est nouveau.',say:false}),
 seg('Hör zu: Einer oder mehrere?',['einer','mehrere','hört man nicht'],[['Satz 1','mehrere','Ils écoutent un CD.'],['Satz 2','einer','Il écoute un CD.'],['Satz 3','hört man nicht','Elle parle avec Jade.'],['Satz 4','mehrere','Ils sont en sixième.']],'ils‿écoutent [z] → mehrere · il écoute → einer · elle parle = elles parlent · ils sont [ilsɔ̃] → mehrere.',{sub:'Tippe auf 🔊 und entscheide.'}),
 pick('Hör zu und tippe auf das passende Bild.',[[ob('stylo',3),'des stylos'],[ob('stylo'),'un stylo'],[ob('crayon',3),'des crayons'],[ob('regle'),'une règle']],'des stylos = Kulis (Plural).',{au:'des stylos'}),
 pick('Hör zu und tippe auf das passende Bild.',[[ob('classeur'),'un classeur'],[ob('cahier'),'un cahier'],[ob('livre'),'un livre'],[ob('papier'),'le papier']],'un classeur = ein Ordner.',{au:'un classeur'}),
 mc('Hör zu: Was hörst du?',['les élèves','l’élève','le élève','la élève'],'[lezelɛv] – das [z] der Liaison zeigt: les‿élèves, Plural.',{au:'les élèves',fr:true}),
 seg('Hör zu: nous oder vous?',['nous','vous'],[['Satz 1','vous','Vous êtes de Berlin?'],['Satz 2','nous','Nous sommes en sixième A.'],['Satz 3','nous','Nous regardons des photos.'],['Satz 4','vous','Vous parlez français?']],'nous [nu] · vous [vu].',{sub:'Tippe auf 🔊 und entscheide.'}),
]},
{id:'vorstellung',kind:'Hörtext 1',icon:'🙋',title:'Samira stellt sich vor',sub:'Steckbrief ausfüllen, vrai ou faux',lv:2,
html:card('Vor dem Hören','📝','<p>Lies zuerst die Aufgaben. Du sollst einen <b>Steckbrief</b> ausfüllen: Vorname, Herkunft, Klasse, Lehrerin, Freundin, was sie zu Hause macht, was in ihrem Zimmer ist.</p>'+tip('Signalwörter: <span class="fr">je m’appelle</span> → Name · <span class="fr">je suis de</span> → Herkunft · <span class="fr">en sixième</span> → Klasse · <span class="fr">à la maison</span> → Hobbys · <span class="fr">il y a</span> → Zimmer','🔑'))+track('samira'),
ex:[
 gapw('Steckbrief: Hör zu und notiere (Stichworte genügen).','Vorname: {0}<br>Sie kommt aus: {1}<br>Klasse: {2}<br>Französischlehrerin: {3}<br>Freundin in der Klasse: {4}',[['Samira'],['Berlin'],['sixième B','6e B','6B','6 B','sixieme B','6. Klasse B','B'],['Madame Fournier','Mme Fournier','Fournier','Frau Fournier'],['Jade']],'Samira · Berlin · sixième B · Madame Fournier · Jade.',{au:T('samira'),say:false,sub:'Hör den Text (gern zweimal) und schreibe in die Lücken.'}),
 mul('Was macht Samira zu Hause? Tippe alle 3 an.',[['Sie redet mit Yasmine.',1],['Sie hört CDs.',1],['Sie schaut Fotos an.',1],['Sie schaut Comics an.',0],['Sie ruft Clara an.',0],['Sie spielt Gitarre.',0]],'«je parle avec Yasmine, j’écoute des CD et je regarde des photos.»',{au:T('samira')}),
 mul('Was gibt es in Samiras Zimmer? Tippe alles an, was du hörst.',[['un lit',1],['une étagère',1],['des figurines',1],['un hamac',0],['une guitare',0],['des posters',0]],'«il y a un lit, une étagère et des figurines.»',{au:T('samira')}),
 tf('Vrai ou faux?',[['Samira est de Strasbourg.',false],['Elle est en sixième B.',true],['Madame Fournier est très cool.',true],['Samira et Jade sont ensemble dans la classe.',true],['On écrit Samira avec un Z.',false]],'Samira ist aus <b>Berlin</b> und schreibt sich mit <b>S</b>.',{au:T('samira')}),
 mc('Wie schreibt man den Namen?',['Samira','Zamira','Sammira','Samirah'],'«Samira, avec un S.»',{au:[['Samira','Je m’appelle Samira. Samira, avec un S.']]}),
 mc('Was fragt Samira am Ende?',['Wie heißt du?','Woher kommst du?','Was gibt es in deinem Zimmer?','Wie geht’s?'],'«Et toi? Tu t’appelles comment?»',{au:T('samira')}),
]},
{id:'zimmer',kind:'Hörtext 2',icon:'🛏️',title:'Karims Zimmer',sub:'Hören und im Bild markieren',lv:2,
html:card('Vor dem Hören','📝',`<p>Schau dir das Bild an. Welche Sachen kennst du schon auf Französisch? Sag sie leise mit Artikel (<span class="fr">un lit, une armoire …</span>).</p><div class="roomwrap">${window.ROOMS.karim.svg}</div><p class="legend">Achtung: Im Bild ist mehr, als Karim sagt – in der Aufgabe sind auch Sachen, die es gar nicht gibt.</p>`)+track('karim'),
ex:[
 mul('Was gibt es in Karims Zimmer? Tippe alles an, was du hörst. (Vier Sachen gibt es nicht!)',[['un lit',1],['une armoire',1],['une table',1],['un ordinateur',1],['des B.D.',1],['des figurines',1],['une guitare',1],['une minichaîne',1],['un globe',1],['un hamac',0],['une lampe',0],['une chaise',0],['des pierres',0]],'Nicht in Karims Zimmer: un hamac, une lampe, une chaise, des pierres.',{au:T('karim')}),
 mark('Hör zu und markiere im Bild, was im <b>Regal</b> ist.','karim',['bd','figurine'],'«Dans l’étagère, il y a des B.D. et des figurines.»',{au:[['Karim','Dans l’étagère, il y a des B.D. et des figurines.']]}),
 mark('Hör zu und markiere im Bild, was in der <b>Musikecke</b> ist.','karim',['guitare','minichaine'],'«Dans le coin musique, il y a une guitare et une minichaîne.»',{au:[['Karim','Dans le coin musique, il y a une guitare et une minichaîne.']]}),
 tf('Vrai ou faux?',[['Dans la chambre de Karim, il y a un lit.',true],['Il y a une lampe.',false],['Dans l’étagère, il y a des livres.',false],['Il y a un ordinateur.',true]],'Im Regal sind <b>des B.D.</b> und <b>des figurines</b>, keine Bücher. Eine Lampe nennt Karim nicht.',{au:T('karim')}),
 gap('Wo ist die Hängematte? Ergänze.','Le hamac est dans la chambre de {0}.',[['Noah','Karim','Jade','Théo']],'«Le hamac est dans la chambre de Noah.»',{au:T('karim')}),
 mc('Welches Schulfach findet Karim super?',['Erdkunde (la géo)','Französisch','Musik','Deutsch'],'«Il y a aussi un globe – la géo, c’est super!» – la géo = Erdkunde.',{au:T('karim')}),
 clk('Hör zu und tippe im Bild an.','karim','globe','«Il y a aussi un globe.»',{au:[['Karim','Il y a aussi un globe.']]}),
]},
{id:'pausenhof',kind:'Hörtext 3',icon:'🏫',title:'Gespräch auf dem Schulhof',sub:'Vrai ou faux & Qui dit quoi?',lv:2,
html:card('Vor dem Hören','📝',`<p>Drei Kinder sprechen: <b>Clara</b>, <b>Théo</b> und ein neuer Junge. Achte auf <b>Namen</b>, <b>Herkunft</b> und <b>Klasse</b>.</p><div class="objrow">${['Clara','Théo','Karim'].map(w=>`<div class="objc"><div style="width:62px">${CHARS[w]}</div><span>${w}</span></div>`).join('')}</div>`)+track('cour'),
ex:[
 tf('Vrai ou faux?',[['Théo va très bien.',true],['Le garçon avec la guitare, c’est Karim.',true],['Karim est de Strasbourg.',false],['Karim est nouveau.',true],['Clara et Théo sont en sixième B.',false],['Yasmine est en cinquième.',true]],'Karim ist aus <b>Berlin</b>; Clara und Théo sind wie Karim in der <b>sixième A</b>.',{au:T('cour')}),
 seg('Qui dit quoi? – Wer sagt das?',['Clara','Théo','Karim'],[['«Je ne sais pas.»','Théo'],['«Je suis nouveau.»','Karim'],['«Clara, avec un C.»','Clara'],['«Tu es de Strasbourg?»','Théo'],['«C’est Yasmine.»','Karim']],'Théo: Je ne sais pas / Tu es de Strasbourg? · Karim: Je suis nouveau / C’est Yasmine · Clara: Clara, avec un C.',{au:T('cour')}),
 mc('Woher kommt Karim?',['aus Berlin','aus Straßburg','aus Paris','Das sagt er nicht.'],'«Non, je suis de Berlin.»',{au:T('cour')}),
 mc('Wie geht es Clara?',['super','sehr gut','nicht so gut','Das sagt sie nicht.'],'Théo: «Ça va très bien. Et toi?» – Clara: «Super!»',{au:T('cour')}),
 mc('Wer hat eine Gitarre?',['der neue Junge (Karim)','Théo','Clara','Yasmine'],'«Regarde, le garçon avec la guitare.»',{au:T('cour')}),
 mc('In welcher Klasse ist Karim?',['sixième A','sixième B','cinquième','Das wird nicht gesagt.'],'«Je suis en sixième A.»',{au:T('cour'),fr:true}),
 mc('Was bedeutet «Je ne sais pas.»?',['Ich weiß es nicht.','Ich bin nicht da.','Ich heiße nicht so.','Ich verstehe nicht.'],'Je ne sais pas. = Ich weiß es nicht.',{say:[['Théo','Je ne sais pas.']]}),
]},
{id:'diktat',kind:'Diktat',icon:'✏️',title:'Lückendiktat',sub:'Hören und richtig schreiben – mit Akzenten und Endungen',lv:2,
html:tip('Bei einem Diktat zählt jeder Buchstabe. <b>Endungen</b> hört man oft nicht (ils regard<b>ent</b>) – überlege, <b>wer</b> etwas tut. Und: Akzente! Bei diesen Aufgaben zählen Akzente mit.','✏️')
 +hoer(`<p>Hör jeden Satz so oft du willst. Schreibe erst, was du sicher hörst, dann prüfe die Grammatik:</p><ul><li>Wer? → Endung (je regarde, nous regardons, ils regardent)</li><li>Welches Nomen? → Artikel (le/la/les, un/une/des)</li></ul>`),
ex:[
 gapw('Hör zu und ergänze.','Voilà {0} classe de sixième B. Les élèves {1} dans la classe.',[['la'],['sont']],'la classe · les élèves sont.',{au:'Voilà la classe de sixième B. Les élèves sont dans la classe.',strict:true}),
 gapw('Hör zu und ergänze.','{0} professeur de français, c’est Madame Fournier. Elle {1} très cool.',[['La','Le'],['est']],'La (oder Le) professeur … · Elle est très cool.',{au:'La professeur de français, c’est Madame Fournier. Elle est très cool.',strict:true}),
 gapw('Hör zu und ergänze.','Lucas et Jade {0} des photos. Jade {1} un CD.',[['regardent'],['écoute']],'Lucas et Jade → regardent (-ent, stumm!) · Jade écoute (mit é).',{au:'Lucas et Jade regardent des photos. Jade écoute un CD.',strict:true}),
 gapw('Hör zu und ergänze.','Nous {0} français. Et toi, tu {1} à Karim?',[['parlons'],['téléphones']],'nous parlons · tu téléphones.',{au:'Nous parlons français. Et toi, tu téléphones à Karim?',strict:true,lv:3}),
 gapw('Hör zu und ergänze.','Dans ma chambre, il y a {0} lit, {1} lampe et {2} posters.',[['un'],['une'],['des']],'un lit · une lampe · des posters.',{au:'Dans ma chambre, il y a un lit, une lampe et des posters.',strict:true}),
 gapw('Hör zu und ergänze.','Clara et moi, nous {0} ensemble. Vous {1} de Berlin?',[['sommes'],['êtes']],'nous sommes · vous êtes (mit ê!).',{au:'Clara et moi, nous sommes ensemble. Vous êtes de Berlin?',strict:true,lv:3}),
]},
{id:'probe',kind:'Probe-Hörverstehen',icon:'🎯',title:'Probe-Hörverstehen',sub:'Wie in der Klassenarbeit: ein Text, mehrere Aufgaben',lv:3,keepOrder:true,
html:card('So läuft es in der Arbeit','📋',STRAT)+track('tel')+tip('Mach alle Aufgaben zu diesem Hörtext nacheinander. Hör den Text höchstens <b>zweimal</b> pro Aufgabe – wie in der Klassenarbeit!','⏱️'),
ex:[
 mc('Was macht Jade?',['Sie schaut Fotos von der Klasse an.','Sie hört eine CD.','Sie schaut Comics an.','Sie redet mit Clara.'],'«Je regarde des photos de la classe.»',{au:T('tel'),lv:3}),
 mc('Was macht Lucas?',['Er hört eine CD von Théo.','Er schaut Fotos an.','Er ruft Léo an.','Er spielt Gitarre.'],'«Moi, j’écoute un CD de Théo.»',{au:T('tel'),lv:3}),
 seg('Wer macht was?',['regardent des B.D.','parlent','écoute un CD'],[['Léo et Noah','regardent des B.D.'],['Clara et Yasmine','parlent'],['Lucas','écoute un CD']],'Léo et Noah regardent des B.D. · Clara et Yasmine parlent · Lucas écoute un CD.',{au:T('tel'),lv:3}),
 mc('Wo sind Clara und Yasmine?',['bei Clara','in der Schule','bei Lucas','auf dem Schulhof'],'«Elles sont chez Clara.»',{au:T('tel'),lv:3}),
 tf('Vrai ou faux?',[['Léo est chez Lucas.',false],['Léo et Noah sont à la maison.',true],['Clara et Yasmine sont chez Clara.',true],['Le CD est de Théo.',true]],'Léo ist <b>nicht</b> bei Lucas, er ist mit Noah zu Hause.',{au:T('tel'),lv:3}),
 pick('Was macht Jade? Tippe auf das passende Bild.',[[ob('photo'),'des photos'],[ob('cd'),'un CD'],[ob('bd'),'des B.D.'],[ob('guitare'),'une guitare']],'Jade regarde des photos.',{au:T('tel'),labels:true,lv:3}),
]},
];
window.TEST_EX=[
 tf('Hörtext «À la récré»: Vrai ou faux?',[['Clara va super bien.',true],['Karim est en cinquième.',false],['On écrit Clara avec un C.',true]],'Karim ist in der <b>sixième A</b>; Yasmine ist in der cinquième.',{au:T('cour'),ref:'pausenhof',tag:'Gespräch verstehen'}),
 mul('Hörtext «La chambre de Karim»: Was gibt es nicht? Tippe die 2 Sachen an, die es <b>nicht</b> gibt.',[['un hamac',1],['une lampe',1],['un globe',0],['une guitare',0],['un lit',0]],'Den Hamac gibt es nur bei Noah, eine Lampe nennt Karim nicht.',{au:T('karim'),ref:'zimmer',tag:'Zimmer: Hören'}),
 gapw('Diktat: Hör zu und ergänze.','Les filles {0} des photos. Vous {1} en sixième?',[['regardent'],['êtes']],'regardent · êtes.',{au:'Les filles regardent des photos. Vous êtes en sixième?',strict:true,ref:'diktat',tag:'Diktat'}),
 seg('Hör zu: Welchen Artikel hörst du?',['le','la','les','un','une'],[['Wort 1','les','les cahiers'],['Wort 2','une','une règle'],['Wort 3','le','le classeur'],['Wort 4','un','un stylo']],'les cahiers · une règle · le classeur · un stylo.',{ref:'hoergym',tag:'Genau hinhören',sub:'Tippe auf 🔊 und entscheide.'}),
 gapw('Hörtext «Samira»: Ergänze den Steckbrief.','Herkunft: {0}<br>Klasse: {1}',[['Berlin'],['sixième B','6e B','6B','6 B','sixieme B']],'Berlin · sixième B.',{au:T('samira'),say:false,ref:'vorstellung',tag:'Steckbrief'}),
];
/* Pro Durchgang: so viele Aufgaben je Kapitel (Rest = Reserve-Pool); Pflichtaufgaben zu den Heftfehlern */
/* ===== TEIL B · HÖREN ZUR GRAMMATIK =====
   Diese Hör-Aufgaben standen früher in den Grammatik-Lektionen. Jetzt wird zuerst die Grammatik gelernt,
   das Hören kommt hier am Ende (Wunsch des Vaters). Herkunft jeder Aufgabe: Feld „from“. */
{const MV={"etre":[{"type":"mc","q":"Hör zu: Wer sagt das?","o":["Karim","Théo","Monsieur Martel","Clara"],"why":"Karim sagt: «Je suis nouveau. Je suis de Berlin.» – Er ist neu in der Klasse.","au":[["Karim","Je suis nouveau. Je suis de Berlin."]],"from":"etre/entdecken-3","lv":2},{"type":"seg","tf":true,"q":"Hör dir den Dialog an. Richtig oder falsch?","opts":["vrai","faux"],"rows":[["Monsieur Martel est le professeur de français.","vrai",null],["Karim est de Strasbourg.","faux",null],["Clara et Théo sont en sixième A.","vrai",null],["Jade et Yasmine sont dans la classe.","faux",null]],"why":"Karim ist aus <b>Berlin</b>. Jade und Yasmine sind <b>dans la cour</b> (auf dem Schulhof), nicht in der Klasse.","au":[["Martel","Bonjour! Je suis Monsieur Martel. Je suis le professeur de français."],["Clara","Bonjour, Monsieur! Moi, je suis Clara. Et voilà Théo."],["Théo","Salut! Nous sommes en sixième A."],["Martel","Ah, vous êtes la classe de sixième A! Très bien."],["Karim","Et moi, je suis Karim. Je suis nouveau. Je suis de Berlin."],["Clara","Regarde, Théo! Jade et Yasmine sont là, dans la cour."],["Théo","Elles sont aussi en sixième A? Cool!"]],"from":"etre/entdecken-7","lv":2},{"type":"seg","q":"Hör zu: Welche Form von être hörst du?","opts":["suis","es / est","sommes","êtes","sont"],"rows":[["Satz 1","sommes","Nous sommes en sixième."],["Satz 2","sont","Ils sont dans la cour."],["Satz 3","êtes","Vous êtes de Berlin?"],["Satz 4","suis","Je suis Jade."],["Satz 5","es / est","Elle est très cool."]],"why":"Satz 1: nous <b>sommes</b> · Satz 2: ils <b>sont</b> · Satz 3: vous <b>êtes</b> · Satz 4: je <b>suis</b> · Satz 5: elle <b>est</b>.","sub":"Tippe auf 🔊 und wähle dann die Form.","from":"etre/szenen-0","lv":2},{"type":"seg","q":"Hör zu: Ist es <b>einer</b> (il) oder sind es <b>mehrere</b> (ils)?","opts":["il","ils"],"rows":[["Satz 1","ils","Ils sont en cinquième."],["Satz 2","il","Il est nouveau."],["Satz 3","ils","Ils sont de Strasbourg."],["Satz 4","il","Il est dans la classe."]],"why":"Du hörst es am Verb: <b>il est</b> [ilɛ] – <b>ils sont</b> [ilsɔ̃].","sub":"Tippe auf 🔊 und entscheide.","from":"etre/szenen-1","lv":2},{"type":"mc","q":"Hör zu: In welcher Klasse ist Lucas?","o":["in der 7. Klasse (en cinquième)","in der 6. Klasse (en sixième)","in der 6A","Das wird nicht gesagt."],"why":"Samira sagt: «C’est Lucas. Il est <b>en cinquième</b>.» – en cinquième = in der 7. Klasse.","au":[["Samira","C’est Lucas. Il est en cinquième."]],"from":"etre/szenen-2","lv":2},{"type":"seg","tf":true,"q":"Hör dir den Dialog „Dans la cour“ an. Richtig oder falsch?","opts":["vrai","faux"],"rows":[["Lucas est en sixième.","faux",null],["Yasmine est de Strasbourg.","vrai",null],["Lucas et Yasmine sont amis.","vrai",null],["La fille avec Lucas, c’est Samira.","faux",null]],"why":"Lucas ist <b>en cinquième</b>. Die Freundin von Lucas ist <b>Yasmine</b> – Samira erzählt Léo von ihr.","au":[["Léo","Salut, Samira! Ça va?"],["Samira","Ça va. Et toi?"],["Léo","Ça va. Regarde! C’est qui?"],["Samira","C’est Lucas. Il est en cinquième."],["Léo","Et la fille avec Lucas, c’est qui?"],["Samira","C’est Yasmine. Elle est de Strasbourg."],["Léo","Lucas et Yasmine sont amis?"],["Samira","Oui, ils sont amis."]],"from":"etre/szenen-3","lv":2},{"type":"gapw","q":"Hör zu und schreibe die Form von être.","text":"Madame Fournier {0} la surveillante.","ans":[["est"]],"why":"Madame Fournier = elle → <b>est</b>.","au":[["Fournier","Madame Fournier est la surveillante."]],"from":"etre/szenen-5","lv":2},{"type":"gapw","q":"Hör zu und schreibe die Formen von être.","text":"Vous {0} en sixième A? – Oui, nous {1} en sixième A.","ans":[["êtes"],["sommes"]],"why":"vous <b>êtes</b> (mit ê!) · nous <b>sommes</b>.","au":[["Fournier","Vous êtes en sixième A?"],["Noah","Oui, nous sommes en sixième A."]],"from":"etre/szenen-6","lv":2},{"type":"pick","q":"Hör zu: Wer ist gemeint? Tippe das passende Bild an.","cards":[["<svg class=\"grp\" viewBox=\"0 0 48 34\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"13\" cy=\"7\" r=\"6\" fill=\"#dc2626\"/><path d=\"M4,34 V22 Q4,14 13,14 Q22,14 22,22 V34Z\" fill=\"#dc2626\"/><path d=\"M3,34 L13,18 L23,34Z\" fill=\"#dc2626\"/><circle cx=\"35\" cy=\"7\" r=\"6\" fill=\"#dc2626\"/><path d=\"M26,34 V22 Q26,14 35,14 Q44,14 44,22 V34Z\" fill=\"#dc2626\"/><path d=\"M25,34 L35,18 L45,34Z\" fill=\"#dc2626\"/></svg>","elles – nur Mädchen"],["<svg class=\"grp\" viewBox=\"0 0 48 34\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"13\" cy=\"7\" r=\"6\" fill=\"#2563eb\"/><path d=\"M4,34 V22 Q4,14 13,14 Q22,14 22,22 V34Z\" fill=\"#2563eb\"/><circle cx=\"35\" cy=\"7\" r=\"6\" fill=\"#dc2626\"/><path d=\"M26,34 V22 Q26,14 35,14 Q44,14 44,22 V34Z\" fill=\"#dc2626\"/><path d=\"M25,34 L35,18 L45,34Z\" fill=\"#dc2626\"/></svg>","ils – Junge und Mädchen"],["<svg class=\"grp\" viewBox=\"0 0 26 34\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"13\" cy=\"7\" r=\"6\" fill=\"#dc2626\"/><path d=\"M4,34 V22 Q4,14 13,14 Q22,14 22,22 V34Z\" fill=\"#dc2626\"/><path d=\"M3,34 L13,18 L23,34Z\" fill=\"#dc2626\"/></svg>","elle – ein Mädchen"],["<svg class=\"grp\" viewBox=\"0 0 26 34\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"13\" cy=\"7\" r=\"6\" fill=\"#2563eb\"/><path d=\"M4,34 V22 Q4,14 13,14 Q22,14 22,22 V34Z\" fill=\"#2563eb\"/></svg>","il – ein Junge"]],"why":"Du hörst «<b>Elles sont</b> dans la cour.» – elles sont = mehrere, nur Mädchen.","au":"Elles sont dans la cour.","labels":false,"say":false,"from":"etre/szenen-7","lv":2},{"type":"pick","q":"Hör zu: Wer ist gemeint? Tippe das passende Bild an.","cards":[["<svg class=\"grp\" viewBox=\"0 0 26 34\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"13\" cy=\"7\" r=\"6\" fill=\"#2563eb\"/><path d=\"M4,34 V22 Q4,14 13,14 Q22,14 22,22 V34Z\" fill=\"#2563eb\"/></svg>","il – ein Junge"],["<svg class=\"grp\" viewBox=\"0 0 48 34\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"13\" cy=\"7\" r=\"6\" fill=\"#2563eb\"/><path d=\"M4,34 V22 Q4,14 13,14 Q22,14 22,22 V34Z\" fill=\"#2563eb\"/><circle cx=\"35\" cy=\"7\" r=\"6\" fill=\"#2563eb\"/><path d=\"M26,34 V22 Q26,14 35,14 Q44,14 44,22 V34Z\" fill=\"#2563eb\"/></svg>","ils – zwei Jungen"],["<svg class=\"grp\" viewBox=\"0 0 26 34\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"13\" cy=\"7\" r=\"6\" fill=\"#dc2626\"/><path d=\"M4,34 V22 Q4,14 13,14 Q22,14 22,22 V34Z\" fill=\"#dc2626\"/><path d=\"M3,34 L13,18 L23,34Z\" fill=\"#dc2626\"/></svg>","elle – ein Mädchen"],["<svg class=\"grp\" viewBox=\"0 0 48 34\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"13\" cy=\"7\" r=\"6\" fill=\"#dc2626\"/><path d=\"M4,34 V22 Q4,14 13,14 Q22,14 22,22 V34Z\" fill=\"#dc2626\"/><path d=\"M3,34 L13,18 L23,34Z\" fill=\"#dc2626\"/><circle cx=\"35\" cy=\"7\" r=\"6\" fill=\"#dc2626\"/><path d=\"M26,34 V22 Q26,14 35,14 Q44,14 44,22 V34Z\" fill=\"#dc2626\"/><path d=\"M25,34 L35,18 L45,34Z\" fill=\"#dc2626\"/></svg>","elles – zwei Mädchen"]],"why":"Du hörst «<b>Il est</b> dans la classe.» – il est = ein Junge oder Mann.","au":"Il est dans la classe.","labels":false,"say":false,"from":"etre/szenen-8","lv":2},{"type":"seg","q":"Hör zu: Welches Pronomen hörst du?","opts":["il","ils","elle","elles"],"rows":[["Satz 1","elles","Elles sont dans la classe."],["Satz 2","il","Il est de Strasbourg."],["Satz 3","ils","Ils sont en cinquième."],["Satz 4","elle","Elle est très cool."]],"why":"elles sont · il est · ils sont · elle est – das Verb hilft dir beim Hören.","tag":"Hören: il/ils, elle/elles","sub":"Tippe auf 🔊 und wähle.","from":"etre/test-1","lv":3},{"type":"seg","tf":true,"q":"Hör dir die Szene an. Richtig oder falsch?","opts":["vrai","faux"],"rows":[["Noah et Karim sont en sixième A.","vrai",null],["Madame Fournier est le professeur de français.","faux",null],["Monsieur Martel est dans la classe.","vrai",null]],"why":"Madame Fournier ist <b>la surveillante</b> (die Aufsicht). Monsieur Martel ist in der Klasse.","au":[["Fournier","Bonjour! Vous êtes en sixième A?"],["Noah","Oui, nous sommes en sixième A. Je suis Noah, et voilà Karim."],["Fournier","Moi, je suis Madame Fournier. Je suis la surveillante."],["Karim","Pardon, Madame. Monsieur Martel est là?"],["Fournier","Oui, il est dans la classe."]],"tag":"Hörverstehen","from":"etre/test-5","lv":3}],"ab":[{"type":"click","q":"Hör zu und tippe den Gegenstand im Bild an.","room":"theo","target":"guitare","why":"Du hörst «Regarde la guitare!» – la guitare = die Gitarre.","au":[["Théo","Regarde la guitare!"]],"from":"artikel-bestimmt/entdecken-4","lv":2},{"type":"click","q":"Hör zu und tippe den Gegenstand im Bild an.","room":"theo","target":"globe","why":"Du hörst «Voilà le globe.» – le globe = der Globus.","au":[["Théo","Voilà le globe."]],"from":"artikel-bestimmt/entdecken-5","lv":2},{"type":"click","q":"Hör zu und tippe den Gegenstand im Bild an.","room":"theo","target":"armoire","why":"Du hörst «L’armoire est là.» – l’armoire = der Schrank (im Französischen weiblich!).","au":[["Clara","L’armoire est là."]],"from":"artikel-bestimmt/entdecken-6","lv":2},{"type":"seg","tf":true,"q":"Hör dir den Dialog an. Richtig oder falsch?","opts":["vrai","faux"],"rows":[["Le lit est super.","vrai",null],["L’étagère, c’est l’étagère de Clara.","faux",null],["Les posters sont partout.","vrai",null]],"why":"Das Regal ist von <b>Lucas</b>: «l’étagère, c’est l’étagère de Lucas».","au":[["Théo","Salut, Clara! Voilà ma chambre."],["Clara","Oh, cool! Le lit est super!"],["Théo","Regarde, là: la guitare et la minichaîne."],["Clara","Et voilà l’ordinateur et le globe!"],["Théo","Oui. Et l’étagère, c’est l’étagère de Lucas."],["Clara","Et les posters sont partout. C’est trop cool!"]],"from":"artikel-bestimmt/entdecken-7","lv":2},{"type":"seg","q":"Hör zu: Hörst du <b>le</b> oder <b>les</b>?","opts":["le","les"],"rows":[["Satz 1","les","Regarde les livres!"],["Satz 2","le","Voilà le livre."],["Satz 3","les","Les CD sont là."],["Satz 4","le","Le poster est cool."]],"why":"Den Plural hörst du nur am Artikel: le [lə] – les [le].","sub":"Tippe auf 🔊 und entscheide.","from":"artikel-bestimmt/plural-5","lv":2},{"type":"seg","q":"Hör zu: Hörst du <b>la</b> oder <b>les</b>?","opts":["la","les"],"rows":[["Satz 1","la","Voilà la photo."],["Satz 2","les","Voilà les photos."],["Satz 3","les","Les chaises sont là."],["Satz 4","la","La lampe est super."]],"why":"la [la] – les [le]. Das -s von photos hört man nicht!","sub":"Tippe auf 🔊 und entscheide.","from":"artikel-bestimmt/plural-6","lv":2},{"type":"pick","q":"Hör zu: Welches Bild passt?","cards":[["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(4,16) scale(.62)\"><path d=\"M8,14 Q19,10 30,15 Q41,10 52,14 V48 Q41,44 30,49 Q19,44 8,48Z\" fill=\"#fff\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><path d=\"M30,15 V49\" stroke=\"#1e3a8a\" stroke-width=\"1.5\"/><path d=\"M13,22 H25 M13,28 H25 M35,22 H47 M35,28 H47 M13,34 H25 M35,34 H47\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/></g><g transform=\"translate(18,8) scale(.62)\"><path d=\"M8,14 Q19,10 30,15 Q41,10 52,14 V48 Q41,44 30,49 Q19,44 8,48Z\" fill=\"#fff\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><path d=\"M30,15 V49\" stroke=\"#1e3a8a\" stroke-width=\"1.5\"/><path d=\"M13,22 H25 M13,28 H25 M35,22 H47 M35,28 H47 M13,34 H25 M35,34 H47\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/></g><g transform=\"translate(32,0) scale(.62)\"><path d=\"M8,14 Q19,10 30,15 Q41,10 52,14 V48 Q41,44 30,49 Q19,44 8,48Z\" fill=\"#fff\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><path d=\"M30,15 V49\" stroke=\"#1e3a8a\" stroke-width=\"1.5\"/><path d=\"M13,22 H25 M13,28 H25 M35,22 H47 M35,28 H47 M13,34 H25 M35,34 H47\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/></g></svg>","les livres"],["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M8,14 Q19,10 30,15 Q41,10 52,14 V48 Q41,44 30,49 Q19,44 8,48Z\" fill=\"#fff\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><path d=\"M30,15 V49\" stroke=\"#1e3a8a\" stroke-width=\"1.5\"/><path d=\"M13,22 H25 M13,28 H25 M35,22 H47 M35,28 H47 M13,34 H25 M35,34 H47\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/></svg>","le livre"],["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"14\" y=\"6\" width=\"34\" height=\"48\" rx=\"2\" fill=\"#16a34a\"/><rect x=\"14\" y=\"6\" width=\"6\" height=\"48\" fill=\"#15803d\"/><rect x=\"24\" y=\"14\" width=\"20\" height=\"9\" rx=\"1\" fill=\"#fff\"/></svg>","le cahier"],["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(4,16) scale(.62)\"><rect x=\"14\" y=\"6\" width=\"34\" height=\"48\" rx=\"2\" fill=\"#16a34a\"/><rect x=\"14\" y=\"6\" width=\"6\" height=\"48\" fill=\"#15803d\"/><rect x=\"24\" y=\"14\" width=\"20\" height=\"9\" rx=\"1\" fill=\"#fff\"/></g><g transform=\"translate(18,8) scale(.62)\"><rect x=\"14\" y=\"6\" width=\"34\" height=\"48\" rx=\"2\" fill=\"#16a34a\"/><rect x=\"14\" y=\"6\" width=\"6\" height=\"48\" fill=\"#15803d\"/><rect x=\"24\" y=\"14\" width=\"20\" height=\"9\" rx=\"1\" fill=\"#fff\"/></g><g transform=\"translate(32,0) scale(.62)\"><rect x=\"14\" y=\"6\" width=\"34\" height=\"48\" rx=\"2\" fill=\"#16a34a\"/><rect x=\"14\" y=\"6\" width=\"6\" height=\"48\" fill=\"#15803d\"/><rect x=\"24\" y=\"14\" width=\"20\" height=\"9\" rx=\"1\" fill=\"#fff\"/></g></svg>","les cahiers"]],"why":"Du hörst «les livres» – les = mehrere.","au":"les livres","from":"artikel-bestimmt/plural-7","lv":2},{"type":"pick","q":"Hör zu: Welches Bild passt?","cards":[["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"8\" y=\"12\" width=\"44\" height=\"36\" rx=\"2\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"12\" y=\"16\" width=\"36\" height=\"24\" fill=\"#bfdbfe\"/><circle cx=\"24\" cy=\"26\" r=\"4\" fill=\"#f2c9a0\"/><path d=\"M18,40 Q24,30 30,40Z\" fill=\"#3b82f6\"/><circle cx=\"36\" cy=\"26\" r=\"4\" fill=\"#d9a77c\"/><path d=\"M30,40 Q36,30 42,40Z\" fill=\"#ef4444\"/></svg>","la photo"],["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(4,16) scale(.62)\"><rect x=\"8\" y=\"12\" width=\"44\" height=\"36\" rx=\"2\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"12\" y=\"16\" width=\"36\" height=\"24\" fill=\"#bfdbfe\"/><circle cx=\"24\" cy=\"26\" r=\"4\" fill=\"#f2c9a0\"/><path d=\"M18,40 Q24,30 30,40Z\" fill=\"#3b82f6\"/><circle cx=\"36\" cy=\"26\" r=\"4\" fill=\"#d9a77c\"/><path d=\"M30,40 Q36,30 42,40Z\" fill=\"#ef4444\"/></g><g transform=\"translate(18,8) scale(.62)\"><rect x=\"8\" y=\"12\" width=\"44\" height=\"36\" rx=\"2\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"12\" y=\"16\" width=\"36\" height=\"24\" fill=\"#bfdbfe\"/><circle cx=\"24\" cy=\"26\" r=\"4\" fill=\"#f2c9a0\"/><path d=\"M18,40 Q24,30 30,40Z\" fill=\"#3b82f6\"/><circle cx=\"36\" cy=\"26\" r=\"4\" fill=\"#d9a77c\"/><path d=\"M30,40 Q36,30 42,40Z\" fill=\"#ef4444\"/></g><g transform=\"translate(32,0) scale(.62)\"><rect x=\"8\" y=\"12\" width=\"44\" height=\"36\" rx=\"2\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"12\" y=\"16\" width=\"36\" height=\"24\" fill=\"#bfdbfe\"/><circle cx=\"24\" cy=\"26\" r=\"4\" fill=\"#f2c9a0\"/><path d=\"M18,40 Q24,30 30,40Z\" fill=\"#3b82f6\"/><circle cx=\"36\" cy=\"26\" r=\"4\" fill=\"#d9a77c\"/><path d=\"M30,40 Q36,30 42,40Z\" fill=\"#ef4444\"/></g></svg>","les photos"],["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"12\" y=\"6\" width=\"36\" height=\"48\" rx=\"1\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/><circle cx=\"30\" cy=\"22\" r=\"8\" fill=\"#f97316\"/><path d=\"M14,52 L26,34 L34,44 L40,38 L46,52 Z\" fill=\"#22c55e\"/><circle cx=\"14\" cy=\"8\" r=\"1.6\" fill=\"#ef4444\"/><circle cx=\"46\" cy=\"8\" r=\"1.6\" fill=\"#ef4444\"/></svg>","le poster"],["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(4,16) scale(.62)\"><rect x=\"12\" y=\"6\" width=\"36\" height=\"48\" rx=\"1\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/><circle cx=\"30\" cy=\"22\" r=\"8\" fill=\"#f97316\"/><path d=\"M14,52 L26,34 L34,44 L40,38 L46,52 Z\" fill=\"#22c55e\"/><circle cx=\"14\" cy=\"8\" r=\"1.6\" fill=\"#ef4444\"/><circle cx=\"46\" cy=\"8\" r=\"1.6\" fill=\"#ef4444\"/></g><g transform=\"translate(18,8) scale(.62)\"><rect x=\"12\" y=\"6\" width=\"36\" height=\"48\" rx=\"1\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/><circle cx=\"30\" cy=\"22\" r=\"8\" fill=\"#f97316\"/><path d=\"M14,52 L26,34 L34,44 L40,38 L46,52 Z\" fill=\"#22c55e\"/><circle cx=\"14\" cy=\"8\" r=\"1.6\" fill=\"#ef4444\"/><circle cx=\"46\" cy=\"8\" r=\"1.6\" fill=\"#ef4444\"/></g><g transform=\"translate(32,0) scale(.62)\"><rect x=\"12\" y=\"6\" width=\"36\" height=\"48\" rx=\"1\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/><circle cx=\"30\" cy=\"22\" r=\"8\" fill=\"#f97316\"/><path d=\"M14,52 L26,34 L34,44 L40,38 L46,52 Z\" fill=\"#22c55e\"/><circle cx=\"14\" cy=\"8\" r=\"1.6\" fill=\"#ef4444\"/><circle cx=\"46\" cy=\"8\" r=\"1.6\" fill=\"#ef4444\"/></g></svg>","les posters"]],"why":"Du hörst «la photo» – la = eine (weiblich).","au":"la photo","from":"artikel-bestimmt/plural-8","lv":2},{"type":"seg","q":"Hör zu: le, la, l’ oder les?","opts":["le","la","l’","les"],"rows":[["Satz 1","la","Voilà la règle de Samira."],["Satz 2","le","C’est le stylo de Karim."],["Satz 3","l’","C’est l’effaceur de Clara."],["Satz 4","les","Regarde les crayons de couleur!"]],"why":"la règle · le stylo · l’effaceur · les crayons de couleur.","sub":"Tippe auf 🔊 und wähle den Artikel.","from":"artikel-bestimmt/szenen-0","lv":2},{"type":"seg","q":"Hör zu: le, la, l’ oder les?","opts":["le","la","l’","les"],"rows":[["Satz 1","les","Les élèves sont dans la cour."],["Satz 2","l’","L’école est cool."],["Satz 3","le","Le professeur est là."],["Satz 4","la","La fille est nouvelle."]],"why":"Les élèves · L’école · Le professeur · La fille.","sub":"Tippe auf 🔊 und wähle den Artikel.","from":"artikel-bestimmt/szenen-1","lv":2},{"type":"seg","tf":true,"q":"Hör dir den Dialog an. Richtig oder falsch?","opts":["vrai","faux"],"rows":[["Le stylo, c’est le stylo de Noah.","faux",null],["La règle, c’est la règle de Samira.","vrai",null],["L’effaceur, c’est l’effaceur de Clara.","vrai",null],["Le cahier, c’est le cahier de Théo.","faux",null]],"why":"Der Kuli gehört <b>Karim</b>. Beim Heft sagt Lucas: «Je ne sais pas.» – das wissen wir also nicht.","au":[["Jade","Pardon, Lucas. C’est le stylo de Noah?"],["Lucas","Non, c’est le stylo de Karim."],["Jade","Et la règle?"],["Lucas","La règle, c’est la règle de Samira."],["Jade","Et l’effaceur? C’est l’effaceur de Clara?"],["Lucas","Oui. Et voilà les crayons de couleur de Théo."],["Jade","Et le cahier?"],["Lucas","Le cahier? Je ne sais pas."]],"from":"artikel-bestimmt/szenen-2","lv":2},{"type":"mc","q":"Hör zu: Wem gehört der Tintenkiller?","o":["Clara","Samira","Karim","Théo"],"why":"«L’effaceur? C’est l’effaceur de Clara?» – «Oui.»","au":[["Jade","Et l’effaceur? C’est l’effaceur de Clara?"],["Lucas","Oui."]],"from":"artikel-bestimmt/szenen-3","lv":2},{"type":"gapw","q":"Hör zu und ergänze den Artikel.","text":"Voilà {0} classe de sixième A. {1} élèves sont dans {2} cour.","ans":[["la"],["Les"],["la"]],"why":"la classe · Les élèves · la cour.","au":"Voilà la classe de sixième A. Les élèves sont dans la cour.","from":"artikel-bestimmt/szenen-5","lv":2},{"type":"click","q":"Hör zu und tippe den Gegenstand an.","room":"theo","target":"minichaine","why":"«Voilà la minichaîne.» – die Mini-Stereoanlage.","au":[["Théo","Voilà la minichaîne."]],"from":"artikel-bestimmt/szenen-6","lv":2},{"type":"click","q":"Hör zu und tippe den Gegenstand an.","room":"theo","target":"etagere","why":"«L’étagère est super.» – das Regal (weiblich).","au":[["Clara","L’étagère est super."]],"from":"artikel-bestimmt/szenen-7","lv":2},{"type":"click","q":"Hör zu und tippe den Gegenstand an.","room":"theo","target":"ordinateur","why":"«Regarde l’ordinateur!» – der Computer (männlich).","au":[["Théo","Regarde l’ordinateur!"]],"from":"artikel-bestimmt/szenen-8","lv":2},{"type":"seg","q":"Hör zu: Ist es <b>einer</b> oder sind es <b>mehrere</b>?","opts":["einer","mehrere"],"rows":[["Satz 1","mehrere","Regarde les posters!"],["Satz 2","einer","Voilà le poster."],["Satz 3","mehrere","Les élèves sont là."],["Satz 4","einer","L’élève est là."]],"why":"les [le] / les‿élèves [lez…] = mehrere · le [lə] / l’élève = einer.","sub":"Tippe auf 🔊 und entscheide.","from":"artikel-bestimmt/schwer-9","lv":2},{"type":"seg","q":"Hör zu: le, la, l’ oder les?","opts":["le","la","l’","les"],"rows":[["Satz 1","les","Les figurines sont là."],["Satz 2","la","Regarde la photo!"],["Satz 3","l’","L’ami de Karim est là."],["Satz 4","le","Le livre est dans l’étagère."]],"why":"Les figurines · la photo · L’ami · Le livre.","tag":"Hören: Artikel erkennen","sub":"Tippe auf 🔊 und wähle.","from":"artikel-bestimmt/test-1","lv":3}],"au":[{"type":"multi","q":"Was gibt es in Noahs Zimmer? Hör dir den Dialog an und tippe alles an, was Noah nennt.","o":[["un lit",1],["une table",1],["un ordinateur",1],["des livres",1],["un hamac",1],["une armoire",0],["un globe",0],["une lampe",0]],"why":"Noah nennt: un lit, une table, une chaise, un ordinateur, des livres, des posters, une guitare, un hamac. Eine armoire, einen globe und eine lampe nennt er nicht.","au":[["Yasmine","Salut, Noah! Qu’est-ce qu’il y a dans ta chambre?"],["Noah","Dans ma chambre, il y a un lit, une table et une chaise."],["Yasmine","Il y a aussi un ordinateur?"],["Noah","Oui, il y a un ordinateur. Et il y a des livres et des posters."],["Yasmine","Et une guitare?"],["Noah","Oui, il y a une guitare. Et il y a un hamac!"],["Yasmine","Un hamac? C’est trop cool!"]],"from":"artikel-unbestimmt/entdecken-0","lv":2},{"type":"click","q":"Hör zu und tippe im Bild an, was du hörst.","room":"noah","target":"hamac","why":"«Il y a un hamac.» – un hamac = eine Hängematte (im Französischen männlich).","au":[["Noah","Il y a un hamac."]],"from":"artikel-unbestimmt/entdecken-4","lv":2},{"type":"click","q":"Hör zu und tippe im Bild an, was du hörst.","room":"noah","target":"guitare","why":"«Il y a une guitare.» – une guitare = eine Gitarre.","au":[["Noah","Il y a une guitare."]],"from":"artikel-unbestimmt/entdecken-5","lv":2},{"type":"seg","tf":true,"q":"Hör dir den Dialog an. Richtig oder falsch?","opts":["vrai","faux"],"rows":[["Dans la chambre de Noah, il y a un ordinateur.","vrai",null],["Il y a une armoire.","faux",null],["Il y a un hamac.","vrai",null]],"why":"Eine Armoire nennt Noah nicht. Ordinateur und hamac gibt es.","au":[["Yasmine","Salut, Noah! Qu’est-ce qu’il y a dans ta chambre?"],["Noah","Dans ma chambre, il y a un lit, une table et une chaise."],["Yasmine","Il y a aussi un ordinateur?"],["Noah","Oui, il y a un ordinateur. Et il y a des livres et des posters."],["Yasmine","Et une guitare?"],["Noah","Oui, il y a une guitare. Et il y a un hamac!"],["Yasmine","Un hamac? C’est trop cool!"]],"from":"artikel-unbestimmt/entdecken-7","lv":2},{"type":"pick","q":"Hör zu: Welches Bild passt?","cards":[["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(4,16) scale(.62)\"><path d=\"M8,14 Q19,10 30,15 Q41,10 52,14 V48 Q41,44 30,49 Q19,44 8,48Z\" fill=\"#fff\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><path d=\"M30,15 V49\" stroke=\"#1e3a8a\" stroke-width=\"1.5\"/><path d=\"M13,22 H25 M13,28 H25 M35,22 H47 M35,28 H47 M13,34 H25 M35,34 H47\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/></g><g transform=\"translate(18,8) scale(.62)\"><path d=\"M8,14 Q19,10 30,15 Q41,10 52,14 V48 Q41,44 30,49 Q19,44 8,48Z\" fill=\"#fff\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><path d=\"M30,15 V49\" stroke=\"#1e3a8a\" stroke-width=\"1.5\"/><path d=\"M13,22 H25 M13,28 H25 M35,22 H47 M35,28 H47 M13,34 H25 M35,34 H47\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/></g><g transform=\"translate(32,0) scale(.62)\"><path d=\"M8,14 Q19,10 30,15 Q41,10 52,14 V48 Q41,44 30,49 Q19,44 8,48Z\" fill=\"#fff\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><path d=\"M30,15 V49\" stroke=\"#1e3a8a\" stroke-width=\"1.5\"/><path d=\"M13,22 H25 M13,28 H25 M35,22 H47 M35,28 H47 M13,34 H25 M35,34 H47\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/></g></svg>","des livres"],["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M8,14 Q19,10 30,15 Q41,10 52,14 V48 Q41,44 30,49 Q19,44 8,48Z\" fill=\"#fff\" stroke=\"#1e3a8a\" stroke-width=\"2\"/><path d=\"M30,15 V49\" stroke=\"#1e3a8a\" stroke-width=\"1.5\"/><path d=\"M13,22 H25 M13,28 H25 M35,22 H47 M35,28 H47 M13,34 H25 M35,34 H47\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/></svg>","un livre"],["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"8\" y=\"12\" width=\"44\" height=\"36\" rx=\"2\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"12\" y=\"16\" width=\"36\" height=\"24\" fill=\"#bfdbfe\"/><circle cx=\"24\" cy=\"26\" r=\"4\" fill=\"#f2c9a0\"/><path d=\"M18,40 Q24,30 30,40Z\" fill=\"#3b82f6\"/><circle cx=\"36\" cy=\"26\" r=\"4\" fill=\"#d9a77c\"/><path d=\"M30,40 Q36,30 42,40Z\" fill=\"#ef4444\"/></svg>","une photo"],["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(4,16) scale(.62)\"><rect x=\"8\" y=\"12\" width=\"44\" height=\"36\" rx=\"2\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"12\" y=\"16\" width=\"36\" height=\"24\" fill=\"#bfdbfe\"/><circle cx=\"24\" cy=\"26\" r=\"4\" fill=\"#f2c9a0\"/><path d=\"M18,40 Q24,30 30,40Z\" fill=\"#3b82f6\"/><circle cx=\"36\" cy=\"26\" r=\"4\" fill=\"#d9a77c\"/><path d=\"M30,40 Q36,30 42,40Z\" fill=\"#ef4444\"/></g><g transform=\"translate(18,8) scale(.62)\"><rect x=\"8\" y=\"12\" width=\"44\" height=\"36\" rx=\"2\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"12\" y=\"16\" width=\"36\" height=\"24\" fill=\"#bfdbfe\"/><circle cx=\"24\" cy=\"26\" r=\"4\" fill=\"#f2c9a0\"/><path d=\"M18,40 Q24,30 30,40Z\" fill=\"#3b82f6\"/><circle cx=\"36\" cy=\"26\" r=\"4\" fill=\"#d9a77c\"/><path d=\"M30,40 Q36,30 42,40Z\" fill=\"#ef4444\"/></g><g transform=\"translate(32,0) scale(.62)\"><rect x=\"8\" y=\"12\" width=\"44\" height=\"36\" rx=\"2\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"12\" y=\"16\" width=\"36\" height=\"24\" fill=\"#bfdbfe\"/><circle cx=\"24\" cy=\"26\" r=\"4\" fill=\"#f2c9a0\"/><path d=\"M18,40 Q24,30 30,40Z\" fill=\"#3b82f6\"/><circle cx=\"36\" cy=\"26\" r=\"4\" fill=\"#d9a77c\"/><path d=\"M30,40 Q36,30 42,40Z\" fill=\"#ef4444\"/></g></svg>","des photos"]],"why":"Du hörst «Il y a des livres.» – des = mehrere.","au":"Il y a des livres.","lv":2,"from":"artikel-unbestimmt/regel-11"},{"type":"seg","q":"Hör zu: un, une oder des?","opts":["un","une","des"],"rows":[["Satz 1","une","Il y a une lampe."],["Satz 2","un","Il y a un poster."],["Satz 3","des","Il y a des photos."],["Satz 4","une","Il y a une chaise."],["Satz 5","un","Il y a un ordinateur."]],"why":"une lampe · un poster · des photos · une chaise · un‿ordinateur.","sub":"Tippe auf 🔊 und wähle.","from":"artikel-unbestimmt/szenen-0","lv":2},{"type":"seg","q":"Hör zu: un, une oder des?","opts":["un","une","des"],"rows":[["Satz 1","des","Il y a des figurines."],["Satz 2","une","Il y a une armoire."],["Satz 3","un","Il y a un globe."],["Satz 4","des","Il y a des CD."]],"why":"des figurines · une‿armoire · un globe · des CD.","sub":"Tippe auf 🔊 und wähle.","from":"artikel-unbestimmt/szenen-1","lv":2},{"type":"pick","q":"Hör zu: Welches Bild passt?","cards":[["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(4,16) scale(.62)\"><rect x=\"12\" y=\"6\" width=\"36\" height=\"48\" rx=\"1\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/><circle cx=\"30\" cy=\"22\" r=\"8\" fill=\"#f97316\"/><path d=\"M14,52 L26,34 L34,44 L40,38 L46,52 Z\" fill=\"#22c55e\"/><circle cx=\"14\" cy=\"8\" r=\"1.6\" fill=\"#ef4444\"/><circle cx=\"46\" cy=\"8\" r=\"1.6\" fill=\"#ef4444\"/></g><g transform=\"translate(18,8) scale(.62)\"><rect x=\"12\" y=\"6\" width=\"36\" height=\"48\" rx=\"1\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/><circle cx=\"30\" cy=\"22\" r=\"8\" fill=\"#f97316\"/><path d=\"M14,52 L26,34 L34,44 L40,38 L46,52 Z\" fill=\"#22c55e\"/><circle cx=\"14\" cy=\"8\" r=\"1.6\" fill=\"#ef4444\"/><circle cx=\"46\" cy=\"8\" r=\"1.6\" fill=\"#ef4444\"/></g><g transform=\"translate(32,0) scale(.62)\"><rect x=\"12\" y=\"6\" width=\"36\" height=\"48\" rx=\"1\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/><circle cx=\"30\" cy=\"22\" r=\"8\" fill=\"#f97316\"/><path d=\"M14,52 L26,34 L34,44 L40,38 L46,52 Z\" fill=\"#22c55e\"/><circle cx=\"14\" cy=\"8\" r=\"1.6\" fill=\"#ef4444\"/><circle cx=\"46\" cy=\"8\" r=\"1.6\" fill=\"#ef4444\"/></g></svg>","des posters"],["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"12\" y=\"6\" width=\"36\" height=\"48\" rx=\"1\" fill=\"#fff\" stroke=\"#334155\" stroke-width=\"1.5\"/><circle cx=\"30\" cy=\"22\" r=\"8\" fill=\"#f97316\"/><path d=\"M14,52 L26,34 L34,44 L40,38 L46,52 Z\" fill=\"#22c55e\"/><circle cx=\"14\" cy=\"8\" r=\"1.6\" fill=\"#ef4444\"/><circle cx=\"46\" cy=\"8\" r=\"1.6\" fill=\"#ef4444\"/></svg>","un poster"],["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M20,8 H40 L46,28 H14 Z\" fill=\"#facc15\"/><rect x=\"28\" y=\"28\" width=\"4\" height=\"20\" fill=\"#475569\"/><rect x=\"18\" y=\"48\" width=\"24\" height=\"5\" rx=\"2\" fill=\"#334155\"/><path d=\"M14,30 L6,46 M46,30 L54,46\" stroke=\"#fde68a\" stroke-width=\"2\" opacity=\".8\"/></svg>","une lampe"],["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(4,16) scale(.62)\"><circle cx=\"30\" cy=\"30\" r=\"22\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><path d=\"M30,8 A22,22 0 0 1 52,30 L38,30 A8,8 0 0 0 30,22Z\" fill=\"#c4b5fd\" opacity=\".8\"/><circle cx=\"30\" cy=\"30\" r=\"5\" fill=\"#fff\" stroke=\"#94a3b8\"/></g><g transform=\"translate(18,8) scale(.62)\"><circle cx=\"30\" cy=\"30\" r=\"22\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><path d=\"M30,8 A22,22 0 0 1 52,30 L38,30 A8,8 0 0 0 30,22Z\" fill=\"#c4b5fd\" opacity=\".8\"/><circle cx=\"30\" cy=\"30\" r=\"5\" fill=\"#fff\" stroke=\"#94a3b8\"/></g><g transform=\"translate(32,0) scale(.62)\"><circle cx=\"30\" cy=\"30\" r=\"22\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><path d=\"M30,8 A22,22 0 0 1 52,30 L38,30 A8,8 0 0 0 30,22Z\" fill=\"#c4b5fd\" opacity=\".8\"/><circle cx=\"30\" cy=\"30\" r=\"5\" fill=\"#fff\" stroke=\"#94a3b8\"/></g></svg>","des CD"]],"why":"«Il y a des posters.» – des = mehrere Poster.","au":"Il y a des posters.","from":"artikel-unbestimmt/szenen-2","lv":2},{"type":"pick","q":"Hör zu: Welches Bild passt?","cards":[["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"30\" cy=\"12\" r=\"7\" fill=\"#f2c9a0\"/><path d=\"M22,8 Q30,0 38,8 L37,10 H23Z\" fill=\"#111827\"/><rect x=\"22\" y=\"19\" width=\"16\" height=\"18\" rx=\"3\" fill=\"#dc2626\"/><rect x=\"23\" y=\"37\" width=\"6\" height=\"14\" fill=\"#1e3a8a\"/><rect x=\"31\" y=\"37\" width=\"6\" height=\"14\" fill=\"#1e3a8a\"/><rect x=\"16\" y=\"20\" width=\"5\" height=\"14\" rx=\"2\" fill=\"#f2c9a0\"/><rect x=\"39\" y=\"20\" width=\"5\" height=\"14\" rx=\"2\" fill=\"#f2c9a0\"/><rect x=\"18\" y=\"51\" width=\"24\" height=\"5\" rx=\"1\" fill=\"#94a3b8\"/></svg>","une figurine"],["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(4,16) scale(.62)\"><circle cx=\"30\" cy=\"12\" r=\"7\" fill=\"#f2c9a0\"/><path d=\"M22,8 Q30,0 38,8 L37,10 H23Z\" fill=\"#111827\"/><rect x=\"22\" y=\"19\" width=\"16\" height=\"18\" rx=\"3\" fill=\"#dc2626\"/><rect x=\"23\" y=\"37\" width=\"6\" height=\"14\" fill=\"#1e3a8a\"/><rect x=\"31\" y=\"37\" width=\"6\" height=\"14\" fill=\"#1e3a8a\"/><rect x=\"16\" y=\"20\" width=\"5\" height=\"14\" rx=\"2\" fill=\"#f2c9a0\"/><rect x=\"39\" y=\"20\" width=\"5\" height=\"14\" rx=\"2\" fill=\"#f2c9a0\"/><rect x=\"18\" y=\"51\" width=\"24\" height=\"5\" rx=\"1\" fill=\"#94a3b8\"/></g><g transform=\"translate(18,8) scale(.62)\"><circle cx=\"30\" cy=\"12\" r=\"7\" fill=\"#f2c9a0\"/><path d=\"M22,8 Q30,0 38,8 L37,10 H23Z\" fill=\"#111827\"/><rect x=\"22\" y=\"19\" width=\"16\" height=\"18\" rx=\"3\" fill=\"#dc2626\"/><rect x=\"23\" y=\"37\" width=\"6\" height=\"14\" fill=\"#1e3a8a\"/><rect x=\"31\" y=\"37\" width=\"6\" height=\"14\" fill=\"#1e3a8a\"/><rect x=\"16\" y=\"20\" width=\"5\" height=\"14\" rx=\"2\" fill=\"#f2c9a0\"/><rect x=\"39\" y=\"20\" width=\"5\" height=\"14\" rx=\"2\" fill=\"#f2c9a0\"/><rect x=\"18\" y=\"51\" width=\"24\" height=\"5\" rx=\"1\" fill=\"#94a3b8\"/></g><g transform=\"translate(32,0) scale(.62)\"><circle cx=\"30\" cy=\"12\" r=\"7\" fill=\"#f2c9a0\"/><path d=\"M22,8 Q30,0 38,8 L37,10 H23Z\" fill=\"#111827\"/><rect x=\"22\" y=\"19\" width=\"16\" height=\"18\" rx=\"3\" fill=\"#dc2626\"/><rect x=\"23\" y=\"37\" width=\"6\" height=\"14\" fill=\"#1e3a8a\"/><rect x=\"31\" y=\"37\" width=\"6\" height=\"14\" fill=\"#1e3a8a\"/><rect x=\"16\" y=\"20\" width=\"5\" height=\"14\" rx=\"2\" fill=\"#f2c9a0\"/><rect x=\"39\" y=\"20\" width=\"5\" height=\"14\" rx=\"2\" fill=\"#f2c9a0\"/><rect x=\"18\" y=\"51\" width=\"24\" height=\"5\" rx=\"1\" fill=\"#94a3b8\"/></g></svg>","des figurines"],["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"30\" cy=\"24\" r=\"17\" fill=\"#60a5fa\"/><path d=\"M20,14 Q26,12 28,18 Q24,24 18,22Z M32,24 Q40,20 44,26 Q40,34 34,32Z M24,32 Q28,30 30,36 Q26,38 24,32Z\" fill=\"#22c55e\"/><path d=\"M8,24 A22,22 0 0 0 52,24\" stroke=\"#92400e\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"28\" y=\"44\" width=\"4\" height=\"8\" fill=\"#92400e\"/><rect x=\"18\" y=\"52\" width=\"24\" height=\"4\" rx=\"2\" fill=\"#78350f\"/></svg>","un globe"],["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(4,16) scale(.62)\"><path d=\"M10,44 Q8,30 20,24 Q30,16 42,24 Q54,30 50,44 Q30,52 10,44Z\" fill=\"#94a3b8\"/><path d=\"M20,30 Q26,26 30,30\" stroke=\"#cbd5e1\" stroke-width=\"2\" fill=\"none\"/></g><g transform=\"translate(18,8) scale(.62)\"><path d=\"M10,44 Q8,30 20,24 Q30,16 42,24 Q54,30 50,44 Q30,52 10,44Z\" fill=\"#94a3b8\"/><path d=\"M20,30 Q26,26 30,30\" stroke=\"#cbd5e1\" stroke-width=\"2\" fill=\"none\"/></g><g transform=\"translate(32,0) scale(.62)\"><path d=\"M10,44 Q8,30 20,24 Q30,16 42,24 Q54,30 50,44 Q30,52 10,44Z\" fill=\"#94a3b8\"/><path d=\"M20,30 Q26,26 30,30\" stroke=\"#cbd5e1\" stroke-width=\"2\" fill=\"none\"/></g></svg>","des pierres"]],"why":"«Il y a une figurine.» – une = eine.","au":"Il y a une figurine.","from":"artikel-unbestimmt/szenen-3","lv":2},{"type":"mark","q":"Hör zu: Was gibt es in Noahs Zimmer? Markiere alles, was du hörst.","room":"noah","targets":["lit","armoire","guitare","livre"],"why":"Du hörst: un lit, une armoire, une guitare und des livres.","au":[["Noah","Dans ma chambre, il y a un lit et une armoire. Il y a aussi une guitare et des livres."]],"from":"artikel-unbestimmt/szenen-4","lv":2},{"type":"seg","tf":true,"q":"Hör dir Monsieur Martel an. Richtig oder falsch?","opts":["vrai","faux"],"rows":[["Dans la classe, il y a des tables et des chaises.","vrai",null],["Il y a un hamac.","faux",null],["Dans l’étagère, il y a des livres et des B.D.","vrai",null],["Il y a une guitare.","faux",null]],"why":"In der Klasse gibt es Tische, Stühle, einen Computer, einen Globus und ein Regal mit Büchern und Comics. Keine Hängematte und keine Gitarre!","au":[["Martel","Bonjour! Voilà la classe de sixième A."],["Martel","Dans la classe, il y a des tables et des chaises."],["Martel","Il y a aussi un ordinateur et un globe."],["Martel","Et là, il y a une étagère. Dans l’étagère, il y a des livres et des B.D."]],"from":"artikel-unbestimmt/szenen-5","lv":2},{"type":"gapw","q":"Hör zu und schreibe den Artikel.","text":"Dans la classe, il y a {0} ordinateur, {1} étagère et {2} chaises.","ans":[["un"],["une"],["des"]],"why":"un ordinateur · une étagère · des chaises.","au":"Dans la classe, il y a un ordinateur, une étagère et des chaises.","from":"artikel-unbestimmt/szenen-6","lv":2},{"type":"mc","q":"Hör zu: Was hat Léo in seinem Zimmer?","o":["un globe et des pierres","une guitare et un hamac","des CD et une minichaîne","des figurines et des B.D."],"why":"Léo sagt: «Il y a un globe et des pierres.»","au":[["Léo","Dans ma chambre, il y a un globe et des pierres."]],"from":"artikel-unbestimmt/szenen-8","lv":2},{"type":"pick","q":"Hör zu: Welches Bild passt?","cards":[["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"14\" y=\"6\" width=\"34\" height=\"48\" rx=\"2\" fill=\"#16a34a\"/><rect x=\"14\" y=\"6\" width=\"6\" height=\"48\" fill=\"#15803d\"/><rect x=\"24\" y=\"14\" width=\"20\" height=\"9\" rx=\"1\" fill=\"#fff\"/></svg>","un cahier"],["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(4,16) scale(.62)\"><rect x=\"14\" y=\"6\" width=\"34\" height=\"48\" rx=\"2\" fill=\"#16a34a\"/><rect x=\"14\" y=\"6\" width=\"6\" height=\"48\" fill=\"#15803d\"/><rect x=\"24\" y=\"14\" width=\"20\" height=\"9\" rx=\"1\" fill=\"#fff\"/></g><g transform=\"translate(18,8) scale(.62)\"><rect x=\"14\" y=\"6\" width=\"34\" height=\"48\" rx=\"2\" fill=\"#16a34a\"/><rect x=\"14\" y=\"6\" width=\"6\" height=\"48\" fill=\"#15803d\"/><rect x=\"24\" y=\"14\" width=\"20\" height=\"9\" rx=\"1\" fill=\"#fff\"/></g><g transform=\"translate(32,0) scale(.62)\"><rect x=\"14\" y=\"6\" width=\"34\" height=\"48\" rx=\"2\" fill=\"#16a34a\"/><rect x=\"14\" y=\"6\" width=\"6\" height=\"48\" fill=\"#15803d\"/><rect x=\"24\" y=\"14\" width=\"20\" height=\"9\" rx=\"1\" fill=\"#fff\"/></g></svg>","des cahiers"],["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"rotate(-20 30 30)\"><rect x=\"2\" y=\"22\" width=\"56\" height=\"14\" rx=\"1\" fill=\"#fde68a\" stroke=\"#ca8a04\"/><path d=\"M8,22 v6 M14,22 v4 M20,22 v6 M26,22 v4 M32,22 v6 M38,22 v4 M44,22 v6 M50,22 v4\" stroke=\"#92400e\" stroke-width=\"1.2\"/></g></svg>","une règle"],["<svg class=\"obj \" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><g transform=\"translate(4,16) scale(.62)\"><g transform=\"rotate(-40 30 30)\"><rect x=\"26\" y=\"4\" width=\"8\" height=\"40\" rx=\"2\" fill=\"#2563eb\"/><path d=\"M26,44 H34 L30,56Z\" fill=\"#cbd5e1\"/><rect x=\"34\" y=\"6\" width=\"2\" height=\"14\" fill=\"#1e3a8a\"/></g></g><g transform=\"translate(18,8) scale(.62)\"><g transform=\"rotate(-40 30 30)\"><rect x=\"26\" y=\"4\" width=\"8\" height=\"40\" rx=\"2\" fill=\"#2563eb\"/><path d=\"M26,44 H34 L30,56Z\" fill=\"#cbd5e1\"/><rect x=\"34\" y=\"6\" width=\"2\" height=\"14\" fill=\"#1e3a8a\"/></g></g><g transform=\"translate(32,0) scale(.62)\"><g transform=\"rotate(-40 30 30)\"><rect x=\"26\" y=\"4\" width=\"8\" height=\"40\" rx=\"2\" fill=\"#2563eb\"/><path d=\"M26,44 H34 L30,56Z\" fill=\"#cbd5e1\"/><rect x=\"34\" y=\"6\" width=\"2\" height=\"14\" fill=\"#1e3a8a\"/></g></g></svg>","des stylos"]],"why":"«un cahier» = ein Heft.","au":"un cahier","from":"artikel-unbestimmt/leicht-9","lv":2},{"type":"seg","q":"Hör zu: Welchen Artikel hörst du?","opts":["un","une","le","la","les","des"],"rows":[["Satz 1","une","Il y a une minichaîne."],["Satz 2","la","Voilà la minichaîne de Jade."],["Satz 3","des","Il y a des pierres."],["Satz 4","les","Regarde les pierres!"]],"why":"une · la · des · les.","sub":"Tippe auf 🔊 und wähle.","from":"artikel-unbestimmt/schwer-8","lv":2},{"type":"seg","q":"Hör zu: un, une oder des?","opts":["un","une","des"],"rows":[["Satz 1","une","Il y a une table."],["Satz 2","des","Il y a des B.D."],["Satz 3","un","Il y a un hamac."],["Satz 4","une","Il y a une étagère."]],"why":"une table · des B.D. · un hamac · une étagère.","tag":"Hören: un/une/des","sub":"Tippe auf 🔊 und wähle.","from":"artikel-unbestimmt/test-1","lv":3},{"type":"mark","q":"Hör zu und markiere im Bild, was es in Noahs Zimmer gibt.","room":"noah","targets":["hamac","ordinateur","lampe","cd"],"why":"Du hörst: un hamac, un ordinateur, une lampe et des CD.","au":[["Noah","Il y a un hamac, un ordinateur, une lampe et des CD."]],"tag":"Hören: Bild markieren","from":"artikel-unbestimmt/test-5","lv":3}],"ve":[{"type":"mc","q":"Hör zu: Wer schaut Fotos an?","o":["Clara","Théo","Jade","Yasmine"],"why":"Clara sagt: «Moi, je regarde des photos.»","au":[["Clara","Salut, Théo! Tu écoutes un CD?"],["Théo","Oui, j’écoute un CD de Lucas. Et toi?"],["Clara","Moi, je regarde des photos. Regarde!"],["Théo","Cool! Et Jade?"],["Clara","Jade téléphone à Yasmine. Elles parlent, elles parlent …"],["Théo","Et nous, nous regardons les photos ensemble!"]],"from":"verben-er/entdecken-5","lv":2},{"type":"seg","tf":true,"q":"Hör dir den Dialog an. Richtig oder falsch?","opts":["vrai","faux"],"rows":[["Théo écoute un CD de Lucas.","vrai",null],["Jade téléphone à Clara.","faux",null],["Clara et Théo regardent les photos ensemble.","vrai",null]],"why":"Jade telefoniert mit <b>Yasmine</b>.","au":[["Clara","Salut, Théo! Tu écoutes un CD?"],["Théo","Oui, j’écoute un CD de Lucas. Et toi?"],["Clara","Moi, je regarde des photos. Regarde!"],["Théo","Cool! Et Jade?"],["Clara","Jade téléphone à Yasmine. Elles parlent, elles parlent …"],["Théo","Et nous, nous regardons les photos ensemble!"]],"from":"verben-er/entdecken-6","lv":2},{"type":"seg","q":"Hör zu: <b>il</b> oder <b>ils</b>? Oder hört man keinen Unterschied?","opts":["il","ils","hört man nicht"],"rows":[["Satz 1","ils","Ils écoutent un CD."],["Satz 2","il","Il écoute un CD."],["Satz 3","hört man nicht","Il regarde la photo."],["Satz 4","ils","Ils appellent Clara."]],"why":"Satz 1: [ilzekut] → ils · Satz 2: [ilekut] → il · Satz 3: il regarde / ils regardent klingen gleich · Satz 4: [ilzapɛl] → ils.","sub":"Tippe auf 🔊 und entscheide.","from":"verben-er/hoeren-0","lv":2},{"type":"seg","q":"Hör zu: <b>elle</b> oder <b>elles</b>? Oder hört man keinen Unterschied?","opts":["elle","elles","hört man nicht"],"rows":[["Satz 1","hört man nicht","Elle parle français."],["Satz 2","elles","Elles écoutent la guitare."],["Satz 3","elle","Elle appelle Théo."],["Satz 4","hört man nicht","Elle téléphone à Jade."]],"why":"Nur bei Verben mit Vokal am Anfang hörst du das [z] von elles‿…","sub":"Tippe auf 🔊 und entscheide.","from":"verben-er/hoeren-1","lv":2},{"type":"seg","q":"Hör zu: Welche Endung hörst du?","opts":["-ons","-ez","stumm"],"rows":[["Satz 1","-ons","Nous regardons la photo."],["Satz 2","-ez","Vous parlez français?"],["Satz 3","stumm","Tu écoutes un CD?"],["Satz 4","stumm","Ils téléphonent à Jade."],["Satz 5","-ez","Vous appelez Léo?"]],"why":"-ons [ɔ̃] und -ez [e] hört man. -e, -es, -ent sind stumm.","sub":"Tippe auf 🔊 und entscheide.","from":"verben-er/hoeren-2","lv":2},{"type":"gapw","q":"Diktat: Hör zu und schreibe das Verb.","text":"Clara et Jade {0} des photos.","ans":[["regardent"]],"why":"Clara et Jade = elles → regardent. Die Endung -ent hörst du nicht – du musst sie wissen!","au":"Clara et Jade regardent des photos.","strict":true,"from":"verben-er/hoeren-3","lv":2},{"type":"gapw","q":"Diktat: Hör zu und schreibe das Verb.","text":"Nous {0} français.","ans":[["parlons"]],"why":"nous parlons – Endung -ons.","au":"Nous parlons français.","strict":true,"from":"verben-er/hoeren-4","lv":2},{"type":"gapw","q":"Diktat: Hör zu und schreibe das Verb.","text":"Et toi, tu {0} à Karim?","ans":[["téléphones"]],"why":"tu téléphones – zwei Akzente und -es.","au":"Et toi, tu téléphones à Karim?","strict":true,"from":"verben-er/hoeren-5","lv":2},{"type":"gapw","q":"Diktat: Hör zu und schreibe die Verben.","text":"Jade {0} un CD. Lucas et Noah {1} Léo.","ans":[["écoute"],["appellent"]],"why":"Jade écoute (é!) · Lucas et Noah appellent (ll, -ent).","au":"Jade écoute un CD. Lucas et Noah appellent Léo.","strict":true,"lv":3,"from":"verben-er/hoeren-6"},{"type":"mc","q":"Du hörst: [il paʁl fʁɑ̃sɛ]. Was kann es heißen?","o":["Il parle français. oder Ils parlent français.","Nur: Il parle français.","Nur: Ils parlent français.","Nous parlons français."],"why":"Ohne Zusammenhang kann man il parle und ils parlent beim Hören nicht unterscheiden.","au":"Il parle français.","from":"verben-er/hoeren-7","lv":2},{"type":"pick","q":"Hör zu: Wer ist gemeint?","cards":[["<svg class=\"grp\" viewBox=\"0 0 48 34\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"13\" cy=\"7\" r=\"6\" fill=\"#2563eb\"/><path d=\"M4,34 V22 Q4,14 13,14 Q22,14 22,22 V34Z\" fill=\"#2563eb\"/><circle cx=\"35\" cy=\"7\" r=\"6\" fill=\"#2563eb\"/><path d=\"M26,34 V22 Q26,14 35,14 Q44,14 44,22 V34Z\" fill=\"#2563eb\"/></svg>","ils – mehrere"],["<svg class=\"grp\" viewBox=\"0 0 26 34\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"13\" cy=\"7\" r=\"6\" fill=\"#2563eb\"/><path d=\"M4,34 V22 Q4,14 13,14 Q22,14 22,22 V34Z\" fill=\"#2563eb\"/></svg>","il – einer"],["<svg class=\"grp\" viewBox=\"0 0 26 34\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"13\" cy=\"7\" r=\"6\" fill=\"#dc2626\"/><path d=\"M4,34 V22 Q4,14 13,14 Q22,14 22,22 V34Z\" fill=\"#dc2626\"/><path d=\"M3,34 L13,18 L23,34Z\" fill=\"#dc2626\"/></svg>","elle – eine"],["<svg class=\"grp\" viewBox=\"0 0 48 34\" xmlns=\"http://www.w3.org/2000/svg\"><circle cx=\"13\" cy=\"7\" r=\"6\" fill=\"#dc2626\"/><path d=\"M4,34 V22 Q4,14 13,14 Q22,14 22,22 V34Z\" fill=\"#dc2626\"/><path d=\"M3,34 L13,18 L23,34Z\" fill=\"#dc2626\"/><circle cx=\"35\" cy=\"7\" r=\"6\" fill=\"#dc2626\"/><path d=\"M26,34 V22 Q26,14 35,14 Q44,14 44,22 V34Z\" fill=\"#dc2626\"/><path d=\"M25,34 L35,18 L45,34Z\" fill=\"#dc2626\"/></svg>","elles – mehrere Mädchen"]],"why":"«Ils‿écoutent la musique.» – das [z] zeigt: mehrere.","au":"Ils écoutent la musique.","say":false,"from":"verben-er/hoeren-8","lv":2},{"type":"seg","q":"Hör zu: <b>il</b>, <b>ils</b> – oder hört man es nicht?","opts":["il","ils","hört man nicht"],"rows":[["Satz 1","ils","Ils écoutent le professeur."],["Satz 2","hört man nicht","Il présente Clara."],["Satz 3","il","Il appelle Jade."]],"why":"[ilzekut] → ils · il présente = ils présentent (gleicher Klang) · [ilapɛl] → il.","tag":"Hören: il/ils","sub":"Tippe auf 🔊 und entscheide.","from":"verben-er/test-3","lv":3}],"tx":[{"type":"click","q":"Hör zu und tippe im Bild an.","room":"jade","target":"pierre","why":"«Et voilà ma collection de pierres!»","au":[["Jade","Et voilà ma collection de pierres!"]],"from":"texte/chambre-text-5","lv":2},{"type":"click","q":"Hör zu und tippe im Bild an.","room":"jade","target":"minichaine","why":"une minichaîne = eine Mini-Stereoanlage.","au":[["Jade","Dans le coin musique, il y a une minichaîne."]],"from":"texte/chambre-text-6","lv":2},{"type":"click","q":"Hör zu und tippe im Bild an.","room":"jade","target":"armoire","why":"«Il y a une armoire.»","au":[["Jade","Il y a une armoire."]],"from":"texte/chambre-bausteine-9","lv":2},{"type":"mark","q":"Hör zu: Was steht <b>in der Ecke</b>? Markiere alles.","room":"jade","targets":["table","chaise","ordinateur"],"why":"«Là, dans le coin, il y a une table, une chaise et un ordinateur.»","au":[["Jade","Là, dans le coin, il y a une table, une chaise et un ordinateur."]],"from":"texte/chambre-bausteine-10","lv":2},{"type":"mark","q":"Hör zu: Was gibt es in Jades Zimmer? Markiere alles, was du hörst.","room":"jade","targets":["lit","hamac","cd","photo"],"why":"Du hörst: un lit, un hamac, des CD und des photos.","au":[["Jade","Voilà ma chambre! Il y a un lit et un hamac. J’écoute des CD et je regarde des photos."]],"tag":"Hören: Zimmer","from":"texte/test-4","lv":3}]};
const G=[
{id:'hoeren-etre',block:'Teil B · Hören zur Grammatik',kind:'Hören: être',icon:'🙋',title:'Hören: être',sub:'suis, es, est, sommes, êtes, sont heraushören',lv:2,
 html:card('Worauf hörst du?','👂','<p>Die Grammatik von <b>être</b> kennst du schon aus Lektion 1. Jetzt trainierst du, die Formen <b>beim Hören</b> zu erkennen.</p>')
 +hoer(`<ul><li>${F('il est')} [ilɛ] und ${F('ils sont')} [ilsɔ̃] klingen ganz verschieden – beim Hören verrät dir das <b>Verb</b>, ob es einer oder mehrere sind.</li><li>${F('elle est')} [ɛlɛ] und ${F('elles sont')} [ɛlsɔ̃] genauso.</li><li>Aber: ${F('tu es')} und ${F('il est')} klingen gleich – hier hilft nur der Zusammenhang.</li></ul>`),
 ex:MV.etre},
{id:'hoeren-artikel',kind:'Hören: le, la, l’, les',icon:'🏷️',title:'Hören: le, la, l’, les',sub:'Artikel und Plural am Klang erkennen',lv:2,
 html:card('Worauf hörst du?','👂','<p>Den bestimmten Artikel kennst du aus Lektion 2. Beim Hören verrät dir der <b>Artikel</b>, ob es einer oder mehrere sind – das Plural-s hört man nicht.</p>')
 +hoer(`<ul><li>Weil man das -s nicht hört, erkennst du den Plural beim Hören am <b>Artikel</b>: ${F('le livre')} [lə] – ${F('les livres')} [le].</li><li>Vor einem Vokal wird <b>les</b> gebunden (Liaison): ${F('les‿élèves')} [lezelɛv], ${F('les‿amis')} [lezami]. Das s klingt dann wie ein weiches <b>s</b> [z].</li></ul>`)
 +hoer(`<p>Diese Paare klingen verschieden – hör genau hin:</p><ul><li>${F('le')} [lə] – ${F('la')} [la] – ${F('les')} [le]</li><li>${F('l’ami')} und ${F('l’amie')} klingen <b>gleich</b>! Ob männlich oder weiblich, hörst du nur am Zusammenhang.</li></ul>`),
 ex:MV.ab},
{id:'hoeren-unbestimmt',kind:'Hören: un, une, des',icon:'🎁',title:'Hören: un, une, des',sub:'[œ̃] oder [yn]? – genau hinhören',lv:2,
 html:card('Worauf hörst du?','👂','<p>un, une, des kennst du aus Lektion 3. Jetzt hörst du genau hin: <b>un</b> klingt durch die Nase, bei <b>une</b> hörst du ein n.</p>')
 +hoer(`<p>So unterscheidest du beim Hören:</p><ul><li>${F('un livre')} – nasal, ohne n: [œ̃]</li><li>${F('une lampe')} – mit hörbarem n: [yn]</li><li>${F('des livres')} – [de]: mehrere. Das -s am Nomen hörst du nicht, nur das <b>des</b>!</li><li>Liaison: ${F('un‿ordinateur')} – hier hörst du ein n, aber es ist trotzdem <b>un</b> (Nasal + Bindung).</li></ul>`)
 +tip('<b>Hör-Strategie:</b> Konzentriere dich nur auf das kleine Wort vor dem Nomen. Du darfst so oft hören, wie du willst – in der Klassenarbeit meistens zweimal.','🎧'),
 ex:MV.au},
{id:'hoeren-verben',kind:'Hören: Verben auf -er',icon:'🧩',title:'Hören: Verben auf -er',sub:'il oder ils? Was man hört – und was nicht',lv:2,
 html:"<div class=\"hoer\"><h3>👂 Hörtipp: Was hört man?</h3><p>Weil -e, -es und -ent stumm sind, klingen viele Formen <b>gleich</b>. Beim Hören hilft dir:</p><ul><li><b>Konsonant am Anfang</b>: <span class=\"frs\"><span class=\"fr\">il regarde</span><button class=\"speak mini\" type=\"button\" title=\"Anhören\" aria-label=\"Anhören\" data-say=\"il regarde\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 9v6h4l5 4V5L7 9H3z\" fill=\"currentColor\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></svg></button></span> = <span class=\"frs\"><span class=\"fr\">ils regardent</span><button class=\"speak mini\" type=\"button\" title=\"Anhören\" aria-label=\"Anhören\" data-say=\"ils regardent\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 9v6h4l5 4V5L7 9H3z\" fill=\"currentColor\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></svg></button></span> – kein Unterschied! Du musst den <b>Zusammenhang</b> verstehen (z. B. <span class=\"fr\">Clara et Jade</span> regardent …).</li><li><b>Vokal am Anfang</b>: <span class=\"frs\"><span class=\"fr\">il écoute</span><button class=\"speak mini\" type=\"button\" title=\"Anhören\" aria-label=\"Anhören\" data-say=\"il écoute\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 9v6h4l5 4V5L7 9H3z\" fill=\"currentColor\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></svg></button></span> [ilekut] ≠ <span class=\"frs\"><span class=\"fr\">ils‿écoutent</span><button class=\"speak mini\" type=\"button\" title=\"Anhören\" aria-label=\"Anhören\" data-say=\"ils écoutent\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 9v6h4l5 4V5L7 9H3z\" fill=\"currentColor\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></svg></button></span> [ilzekut] – das <b>[z]</b> verrät den Plural.</li><li><span class=\"frs\"><span class=\"fr\">il appelle</span><button class=\"speak mini\" type=\"button\" title=\"Anhören\" aria-label=\"Anhören\" data-say=\"il appelle\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 9v6h4l5 4V5L7 9H3z\" fill=\"currentColor\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></svg></button></span> [ilapɛl] ≠ <span class=\"frs\"><span class=\"fr\">ils‿appellent</span><button class=\"speak mini\" type=\"button\" title=\"Anhören\" aria-label=\"Anhören\" data-say=\"ils appellent\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 9v6h4l5 4V5L7 9H3z\" fill=\"currentColor\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></svg></button></span> [ilzapɛl]</li><li><b>nous</b> und <b>vous</b> hörst du immer: -ons [ɔ̃], -ez [e].</li></ul></div><div class=\"card\"><h3><span class=\"ic\">🎧</span>Hör-Training</h3><table class=\"t\"><tr><th>einer</th><th>mehrere</th><th>Unterschied?</th></tr>\n <tr><td><span class=\"frs\"><span class=\"fr\">Il parle.</span><button class=\"speak mini\" type=\"button\" title=\"Anhören\" aria-label=\"Anhören\" data-say=\"Il parle.\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 9v6h4l5 4V5L7 9H3z\" fill=\"currentColor\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></svg></button></span></td><td><span class=\"frs\"><span class=\"fr\">Ils parlent.</span><button class=\"speak mini\" type=\"button\" title=\"Anhören\" aria-label=\"Anhören\" data-say=\"Ils parlent.\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 9v6h4l5 4V5L7 9H3z\" fill=\"currentColor\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></svg></button></span></td><td>🔇 keiner</td></tr><tr><td><span class=\"frs\"><span class=\"fr\">Elle regarde.</span><button class=\"speak mini\" type=\"button\" title=\"Anhören\" aria-label=\"Anhören\" data-say=\"Elle regarde.\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 9v6h4l5 4V5L7 9H3z\" fill=\"currentColor\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></svg></button></span></td><td><span class=\"frs\"><span class=\"fr\">Elles regardent.</span><button class=\"speak mini\" type=\"button\" title=\"Anhören\" aria-label=\"Anhören\" data-say=\"Elles regardent.\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 9v6h4l5 4V5L7 9H3z\" fill=\"currentColor\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></svg></button></span></td><td>🔇 keiner</td></tr>\n <tr><td><span class=\"frs\"><span class=\"fr\">Il écoute.</span><button class=\"speak mini\" type=\"button\" title=\"Anhören\" aria-label=\"Anhören\" data-say=\"Il écoute.\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 9v6h4l5 4V5L7 9H3z\" fill=\"currentColor\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></svg></button></span></td><td><span class=\"frs\"><span class=\"fr\">Ils‿écoutent.</span><button class=\"speak mini\" type=\"button\" title=\"Anhören\" aria-label=\"Anhören\" data-say=\"Ils écoutent.\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 9v6h4l5 4V5L7 9H3z\" fill=\"currentColor\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></svg></button></span></td><td>🔊 [z]</td></tr><tr><td><span class=\"frs\"><span class=\"fr\">Elle appelle.</span><button class=\"speak mini\" type=\"button\" title=\"Anhören\" aria-label=\"Anhören\" data-say=\"Elle appelle.\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 9v6h4l5 4V5L7 9H3z\" fill=\"currentColor\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></svg></button></span></td><td><span class=\"frs\"><span class=\"fr\">Elles‿appellent.</span><button class=\"speak mini\" type=\"button\" title=\"Anhören\" aria-label=\"Anhören\" data-say=\"Elles appellent.\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 9v6h4l5 4V5L7 9H3z\" fill=\"currentColor\"/><path d=\"M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/></svg></button></span></td><td>🔊 [z]</td></tr></table></div>",
 ex:MV.ve},
{id:'hoeren-texte',kind:'Hören: Texte',icon:'🛏️',title:'Hören: Jades Zimmer',sub:'Hören und im Bild finden',lv:2,
 html:card('Worauf hörst du?','👂','<p>Jades Text kennst du aus Lektion 5. Jetzt hörst du ihn nur – und tippst im Bild an, was sie sagt.</p>'),
 ex:MV.tx}];
const at=CHAPTERS.findIndex(c=>c.id==='vorstellung');CHAPTERS.splice(at,0,...G);
CHAPTERS.find(c=>c.id==='strategien').block='Teil A · Hör-Strategien';
CHAPTERS.find(c=>c.id==='vorstellung').block='Teil C · Hörtexte wie in der Arbeit';}
H.setRun({strategien:2,hoergym:2,'hoeren-etre':2,'hoeren-artikel':2,'hoeren-unbestimmt':2,'hoeren-verben':2,'hoeren-texte':2,vorstellung:3,zimmer:3,pausenhof:2,diktat:2,probe:3},{vorstellung:[0],zimmer:[0],pausenhof:[0]});
/* INTRO */
H.setIntro({
_lesson:{t:'Hörverstehen wie in der Arbeit',
 was:'Hörverstehen kommt <b>am Ende</b> – wenn die Grammatik sitzt. Teil A: Hör-Strategien. Teil B: Hören zur Grammatik (être, Artikel, Verben, Texte). Teil C: Hörtexte wie in der Arbeit (Vorstellung, Zimmer, Gespräch). Du musst nicht jedes Wort verstehen – nur die Infos, nach denen gefragt wird.',
 warum:'Wer vorher weiß, worauf er achten muss, hört viel mehr heraus. Die 5 Schritte helfen dir dabei.',
 schritte:['<b>Vor dem Hören:</b> Aufgaben lesen. Was sollst du herausfinden?','<b>Vermuten:</b> Welche Wörter kommen wohl vor? (Namen, il y a, un lit …)','<b>1. Hören:</b> nur zuhören – worum geht es?','<b>2. Hören:</b> gezielt auf die gesuchten Infos achten, Stichpunkte machen.','<b>Prüfen:</b> Passt die Antwort? Im Zweifel noch einmal hören.'],
 bsp:[['Je m’appelle Samira.','Ich heiße Samira. → Signalwort für den Namen','Samira'],['Je suis de Berlin.','Ich bin aus Berlin. → Herkunft','Samira'],['Je suis en sixième B.','Ich bin in der 6B. → Klasse','Samira'],['Dans ma chambre, il y a un lit.','In meinem Zimmer gibt es ein Bett. → Zimmer','Karim']],
 merk:'Erst die Aufgabe lesen, dann hören – du suchst nur bestimmte Infos.',
 fallen:['un [œ̃] und une [yn] klingen verschieden – hör genau hin.','il est und ils sont klingen anders: [ilɛ] – [ilsɔ̃].','Nicht bei einem unbekannten Wort hängen bleiben – weiterhören!'],
 check:['Aufgabe lesen.','Zweimal hören.','Antwort prüfen.']},
strategien:{rule:"Erst die Aufgabe lesen, dann hören: Du suchst nur die Infos, nach denen gefragt wird.",t:'Die 5 Hör-Schritte',
 was:'Profis hören nicht einfach los. Sie bereiten sich vor. Hier lernst du die 5 Schritte.',
 schritte:['Aufgaben lesen, Schlüsselwörter unterstreichen.','Vermuten, welche Wörter vorkommen.','1. Hören: nur zuhören.','2. Hören: Stichpunkte machen.','Prüfen und ggf. nochmal hören.'],
 bsp:[['C’est qui?','Wer ist das? → Es geht um eine Person.'],['Qu’est-ce qu’il y a?','Was gibt es? → Es geht um Sachen.'],['Il est de Strasbourg.','Er ist aus Straßburg. → Herkunft']],
 merk:'Lesen – vermuten – hören – hören – prüfen.',
 fallen:['Unbekannte Wörter überspringen – die Aufgabe fragt meist nach bekannten Wörtern.'],
 check:['Schritte merken.','Aufgaben lösen.','Erklärung lesen.']},
hoergym:{rule:"Kleine Wörter genau hören: le [lə] – les [le], un [œ̃] – une [yn], il est [ilɛ] – ils sont [ilsɔ̃]. Bei Vokal hörst du bei ils ein [z].",t:'Hör-Gym: kleine Wörter',
 was:'Kleine Wörter machen einen großen Unterschied: le / la / les, un / une, il est / ils sont. Hier trainierst du, sie genau zu hören.',
 schritte:['Hör das Wort oder den Satz.','Achte auf den Anfang: [lə] le, [la] la, [le] les.','Achte auf [z] bei der Bindung: les‿armoires, ils‿écoutent.'],
 bsp:[['le lit','[lə] – ein Bett'],['les lits','[le] – mehrere Betten'],['une table','[yn] – mit n'],['un lit','[œ̃] – durch die Nase'],['ils sont','[ilsɔ̃] – sie sind']],
 merk:'le [lə] – les [le]; un [œ̃] – une [yn]; il est – ils sont.',
 fallen:['Die Endungen -e, -es, -ent hört man nicht – il regarde = ils regardent.'],
 check:['Hören.','Auf den Anfang achten.','Antippen.']},
'hoeren-etre':{rule:"il est [ilɛ] – ils sont [ilsɔ̃]: am Verb hörst du, ob es einer oder mehrere sind. tu es und il est klingen gleich – dann hilft der Zusammenhang.",t:'Hören: être',
 was:'Die Formen von être kennst du schon. Jetzt hörst du sie in Sätzen und Gesprächen und erkennst, wer gemeint ist.',
 schritte:['Aufgabe lesen: Was sollst du heraushören?','Auf das Verb achten: [sɥi] suis, [ɛ] es/est, [sɔm] sommes, [ɛt] êtes, [sɔ̃] sont.','Bei il est / ils sont: Das Verb verrät, ob es einer oder mehrere sind.'],
 bsp:[['Il est dans la classe.','Er ist in der Klasse. → einer'],['Ils sont dans la cour.','Sie sind auf dem Schulhof. → mehrere'],['Vous êtes en sixième A?','Seid ihr in der 6A?'],['Nous sommes en sixième A.','Wir sind in der 6A.']],
 merk:'est [ɛ] = einer · sont [sɔ̃] = mehrere',
 fallen:['<b>tu es</b> und <b>il est</b> klingen gleich – achte auf das Pronomen.','<b>elle est</b> und <b>elles sont</b> klingen verschieden.'],
 check:['Aufgabe lesen.','Zweimal hören.','Antworten.']},
'hoeren-artikel':{rule:"le [lə] – la [la] – les [le]. Den Plural hörst du am Artikel, nicht am Nomen (das -s ist stumm). Vor Vokal: les‿armoires mit [z].",t:'Hören: le, la, l’, les',
 was:'Den bestimmten Artikel kennst du. Jetzt hörst du genau hin: le, la oder les?',
 schritte:['Nur auf das kleine Wort vor dem Nomen achten.','[lə] = le, [la] = la, [le] = les.','Vor Vokal: [z] bei les‿amis → Plural.'],
 bsp:[['le livre','[lə] – ein Buch'],['les livres','[le] – mehrere Bücher'],['la lampe','[la]'],['les armoires','[lez] – mit Bindung']],
 merk:'Den Plural hörst du am Artikel: le [lə] – les [le].',
 fallen:['l’ami und l’amie klingen gleich.'],
 check:['Hören.','Artikel erkennen.','Antippen.']},
'hoeren-unbestimmt':{rule:"un [œ̃] klingt durch die Nase, bei une [yn] hörst du ein n, des [de] = mehrere.",t:'Hören: un, une, des',
 was:'un, une und des kennst du. Jetzt unterscheidest du sie beim Hören.',
 schritte:['Auf das Wort vor dem Nomen achten.','Nasal, ohne n → un. Mit hörbarem n → une. [de] → des.','Achtung Bindung: un‿ordinateur – trotzdem un.'],
 bsp:[['un livre','[œ̃] – nasal'],['une lampe','[yn] – mit n'],['des livres','[de] – mehrere'],['un ordinateur','[œ̃n] – Bindung, aber un']],
 merk:'un [œ̃] · une [yn] · des [de]',
 fallen:['un‿ordinateur: Man hört ein n – es ist trotzdem un.'],
 check:['Hören.','Klang erkennen.','Antippen.']},
'hoeren-verben':{rule:"-e, -es, -ent hört man nicht. Fängt das Verb mit Vokal an, hörst du bei ils / elles ein [z]: ils‿écoutent.",t:'Hören: Verben auf -er – il oder ils?',
 was:'Weil die Endungen -e, -es und -ent stumm sind, klingen <i>il regarde</i> und <i>ils regardent</i> gleich. Hier lernst du, woran du trotzdem hörst, wer gemeint ist.',
 schritte:['Fängt das Verb mit einem <b>Vokal</b> an, hörst du bei ils / elles ein <b>[z]</b>: ils‿écoutent [ilzekut], il écoute [ilekut].','Bei nous und vous hörst du die Endung: -ons, -ez.','Sonst hilft der Zusammenhang: Clara et Jade → mehrere.'],
 bsp:[['Il écoute un CD.','Er hört eine CD. (kein [z])'],['Ils écoutent un CD.','Sie hören eine CD. (mit [z])'],['Elle regarde la photo.','Sie schaut das Foto an.'],['Elles regardent la photo.','Sie schauen das Foto an. (klingt gleich!)']],
 merk:'Vokal am Anfang: [z] = mehrere (ils‿écoutent).',
 fallen:['Bei Konsonant am Anfang (regarde / regardent) hört man keinen Unterschied – achte auf Namen und Zusammenhang.'],
 check:['Hören.','Auf [z] und Endungen achten.','Antwort wählen.']},
'hoeren-texte':{rule:"Nach il y a kommt eine Sache aus dem Zimmer. Hör auf das Nomen und tippe es im Bild an.",t:'Hören: Jades Zimmer',
 was:'Jades Text kennst du aus der Lektion „Texte“. Jetzt hörst du ihn nur und findest die Sachen im Bild.',
 schritte:['Bild ansehen: Welche Sachen kennst du auf Französisch?','Hören: Was sagt Jade?','Im Bild antippen.'],
 bsp:[['Il y a un hamac.','Es gibt eine Hängematte.','Jade'],['Dans le coin, il y a une guitare.','In der Ecke gibt es eine Gitarre.','Jade']],
 merk:'il y a = jetzt kommt eine Sache.',
 fallen:['Nicht alles im Bild wird genannt.'],
 check:['Bild ansehen.','Hören.','Antippen.']},
vorstellung:{rule:"Signalwörter: je m’appelle → Name, je suis de → Herkunft, en sixième → Klasse, c’est … → Lehrer/Freund.",t:'Hörtext: Samira stellt sich vor',
 was:'Samira erzählt von sich. Du füllst einen Steckbrief aus: Name, Herkunft, Klasse, Lehrerin, Freundin, was sie zu Hause macht.',
 schritte:['Steckbrief lesen.','Auf Signalwörter achten: je m’appelle → Name, je suis de → Herkunft, en sixième → Klasse.','Stichpunkte machen, dann antworten.'],
 bsp:[['Je m’appelle Samira.','Ich heiße Samira.','Samira'],['La professeur de français, c’est Madame Fournier.','Die Französischlehrerin ist Madame Fournier.','Samira'],['Jade et moi, nous sommes ensemble dans la classe.','Jade und ich sind zusammen in der Klasse. → Freundin','Samira']],
 merk:'Signalwörter zeigen dir, welche Info gleich kommt.',
 fallen:['Herkunft (je suis de …) und Wohnort/Schule (à Strasbourg) nicht verwechseln.'],
 check:['Steckbrief lesen.','Hören.','Ausfüllen.']},
zimmer:{rule:"Nach „il y a“ kommt eine Sache aus dem Zimmer – mit un, une oder des.",t:'Hörtext: Karims Zimmer',
 was:'Karim beschreibt sein Zimmer. Du sollst herausfinden, was es gibt – und was nicht.',
 schritte:['Bild ansehen und die Sachen leise auf Französisch sagen (mit Artikel).','Hören: Bei jedem „il y a“ kommt eine Sache.','Antworten.'],
 bsp:[['Dans ma chambre, il y a un lit.','In meinem Zimmer gibt es ein Bett.','Karim'],['Il y a une guitare.','Es gibt eine Gitarre.','Karim'],['Il y a des B.D. partout.','Überall gibt es Comics.','Karim']],
 merk:'il y a = jetzt kommt eine Sache.',
 fallen:['Nicht alles auf dem Bild wird genannt – hör genau hin.'],
 check:['Bild ansehen.','Hören.','Antworten.']},
pausenhof:{rule:"Wer spricht? Was sagt die Person über sich: Name, Herkunft (je suis de …), Klasse (en sixième / en cinquième)?",t:'Hörtext: Gespräch auf dem Schulhof',
 was:'Drei Kinder sprechen auf dem Schulhof. Achte auf Namen, Herkunft und Klasse.',
 schritte:['Aufgaben lesen.','Hören: Wer spricht? (Stimmen unterscheiden)','Auf c’est qui?, il / elle s’appelle, il est de … achten.'],
 bsp:[['Salut! Tu es nouveau?','Hallo! Bist du neu?','Clara'],['Oui, je m’appelle Karim.','Ja, ich heiße Karim.','Karim'],['On est en sixième A.','Wir sind in der 6A.','Théo']],
 merk:'Bei Gesprächen: Wer spricht? Was sagt er über sich?',
 fallen:['on est = wir sind.'],
 check:['Lesen.','Hören.','Antworten.']},
diktat:{rule:"Was man nicht hört, muss man denken: Endungen (-e, -es, -ent), Plural-s und Akzente.",t:'Lückendiktat',
 was:'Du hörst Sätze und schreibst die fehlenden Wörter. Hier zählt jeder Buchstabe – auch Akzente und stumme Endungen.',
 schritte:['Satz hören und mitlesen.','Erst schreiben, was du sicher hörst.','Dann überlegen: Wer tut es? → Endung (-e, -es, -ent …). Akzente prüfen.'],
 bsp:[['Ils regardent des photos.','Sie schauen Fotos an. (-ent hört man nicht!)'],['Nous écoutons un CD.','Wir hören eine CD.'],['Elle est de Strasbourg.','Sie ist aus Straßburg.']],
 merk:'Was man nicht hört, muss man denken: Endung und Akzente.',
 fallen:['ils regard<b>ent</b> – das -ent hörst du nicht.','é bei écouter, élève, étagère.'],
 check:['Hören.','Schreiben.','Endung + Akzente prüfen.']},
probe:{rule:"Aufgabe lesen – zweimal hören – Antwort prüfen.",t:'Probe-Hörverstehen',
 was:'Jetzt ist es wie in der Arbeit: Hörtexte mit Aufgaben. Wende die 5 Schritte an.',
 schritte:['Aufgaben lesen.','Zweimal hören.','Antworten und prüfen.'],
 bsp:[['Qu’est-ce qu’il y a dans la chambre?','Was gibt es im Zimmer?'],['C’est qui?','Wer ist das?'],['Ils sont de Berlin.','Sie sind aus Berlin.']],
 merk:'Lesen – vermuten – hören – hören – prüfen.',
 fallen:['Nicht raten, bevor du die Aufgabe gelesen hast.'],
 check:['Lesen.','Hören.','Prüfen.']}
});
(function(){const W=window,V=window.V;
/* Bildliche Erklärungen (feste Vorlage) – Hörverstehen */
const SK_H=[['👀','Lesen','die Aufgabe'],['💭','Vermuten','Was kommt?'],['🎧','Hören 1','Überblick'],['🎧','Hören 2','Details'],['✅','Prüfen','alles da?']];
const PAIR=(a,b)=>`<div class="pair">${H.F(a)}<span class="big-ic">↔</span>${H.F(b)}</div>`;
H.patchIntro({
_lesson:{vis:V.skel([['🧠','Teil A','Hör-Strategien'],['🔤','Teil B','Hören zur Grammatik'],['🎧','Teil C','Hörtexte wie in der Arbeit']]),
 was:'Hörverstehen kommt <b>zum Schluss</b> – wenn die Grammatik sitzt.',
 warum:'Wer weiß, worauf er hören muss, versteht viel mehr.',
 schritte:SK_H.slice(0,3).map(s=>['<span class="big-ic">'+s[0]+'</span>','<b>'+s[1]+'</b>: '+s[2]]),
 merk:'Erst die Aufgabe lesen, dann hören.',
 fallen:['Nicht jedes Wort verstehen wollen – nur die gesuchten Infos!']},
strategien:{vis:V.skel(SK_H),
 was:'Profis hören nicht einfach los – sie bereiten sich vor.',
 warum:'Wer weiß, was er sucht, hört es auch.',
 schritte:SK_H.map(s=>['<span class="big-ic">'+s[0]+'</span>','<b>'+s[1]+'</b>: '+s[2]]),
 fallen:['Beim 1. Hören nicht schreiben – erst zuhören.']},
hoergym:{vis:PAIR('le livre','les livres')+PAIR('un lit','une lampe')+PAIR('il est','ils sont'),
 was:'Kleine Wörter – großer Unterschied.',
 warum:'Am Artikel oder Verb hörst du: einer oder mehrere?',
 schritte:[['<span class="big-ic">🎧</span>','genau hinhören'],['<span class="big-ic">🔤</span>','auf das kleine Wort achten'],['<span class="big-ic">👆</span>','antippen']],
 fallen:['le [lə] und les [le] klingen ähnlich – genau hinhören!']},
'hoeren-etre':{vis:'<div class="aset"><span class="ocard oc-m">'+V.fig('m')+V.b('il est','v')+'</span><span class="ocard oc-p">'+V.fig('mm')+V.b('ils sont','v')+'</span></div>'+PAIR('il est','ils sont'),
 was:'Du hörst être in Sätzen: Wer ist gemeint?',
 warum:'est [ɛ] = einer · sont [sɔ̃] = mehrere.',
 schritte:[['<span class="big-ic">🎧</span>','Verb hören'],[V.b('est','v')+' / '+V.b('sont','v'),'einer oder mehrere?'],['<span class="big-ic">👆</span>','Antwort wählen']],
 fallen:[['Il sont','Ils sont','Hörst du [sɔ̃] → mehrere.']]},
'hoeren-artikel':{vis:'<div class="aset">'+V.obj('livre','le','livre')+V.obj('livre','les','livres')+'</div>',
 was:'le, la oder les? Hör auf den Artikel.',
 warum:'Das Plural-s hört man nicht – aber den Artikel les [le].',
 schritte:[['<span class="big-ic">🎧</span>','Artikel hören'],[V.art('le')+' [lə] / '+V.art('les')+' [le]','einer oder mehrere?'],['<span class="big-ic">👆</span>','wählen']],
 fallen:[['le livres','les livres','Hörst du [le] → les.']]},
'hoeren-unbestimmt':{vis:'<div class="aset">'+V.obj('lit','un','lit')+V.obj('lampe','une','lampe')+V.obj('photo','des','photos')+'</div>',
 was:'un, une oder des? Hör genau hin.',
 warum:'un [œ̃] klingt nasal, une [yn] endet mit n.',
 schritte:[['<span class="big-ic">🎧</span>','Artikel hören'],[V.art('un')+' / '+V.art('une')+' / '+V.art('des'),'unterscheiden'],['<span class="big-ic">👆</span>','wählen']],
 fallen:[['un lampe','une lampe','[yn] → une.']]},
'hoeren-verben':{vis:PAIR('il regarde','ils regardent')+PAIR('il écoute','ils écoutent'),
 was:'il regarde und ils regardent klingen gleich!',
 warum:'Vor Vokal hörst du bei ils ein [z]: ils‿écoutent.',
 schritte:[['<span class="big-ic">🔇</span>','Endung -ent hört man nicht'],['<span class="big-ic">🐝</span>','[z] vor Vokal → mehrere'],['<span class="big-ic">👀</span>','Kontext: Namen, sont …']],
 merk:'Vokal am Anfang: [z] = mehrere (ils‿écoutent).',
 fallen:[['ils écoute','ils écoutent','Mehrere → -ent, auch wenn man es nicht hört.']]},
'hoeren-texte':{vis:(W.ROOMS&&W.ROOMS.jade?W.ROOMS.jade.svg:''),
 was:'Jades Text – diesmal nur hören und im Bild finden.',
 warum:'il y a = jetzt kommt eine Sache.',
 schritte:[['<span class="big-ic">👀</span>','Bild ansehen'],['<span class="big-ic">🎧</span>','bei il y a aufpassen'],['<span class="big-ic">👆</span>','Sache antippen']],
 fallen:['Nicht alles im Bild kommt im Text vor!']},
vorstellung:{vis:'<div class="aset">'+V.who('Samira')+'</div>'+V.skel([['🙋','Name',''],['🏙️','Woher?',''],['🏫','Klasse',''],['👩‍🏫','Lehrerin',''],['👭','Freundin',''],['🏠','Zu Hause','']]),
 was:'Samira erzählt von sich – du füllst den Steckbrief.',
 warum:'Signalwörter zeigen dir, welche Info kommt.',
 schritte:[['<span class="big-ic">👀</span>','Steckbrief lesen'],['<span class="big-ic">🔔</span>','Signalwörter: Je suis de …, en …'],['<span class="big-ic">✍️</span>','eintragen']],
 fallen:['en cinquième = 7. Klasse (nicht 5.)!']},
zimmer:{vis:(W.ROOMS&&W.ROOMS.karim?W.ROOMS.karim.svg:''),
 was:'Karim beschreibt sein Zimmer: Was gibt es – und was nicht?',
 warum:'il y a = jetzt kommt eine Sache.',
 schritte:[['<span class="big-ic">👀</span>','Bild ansehen'],['<span class="big-ic">🎧</span>','auf il y a achten'],['<span class="big-ic">✅</span>','abhaken']],
 fallen:['Im Bild ist mehr, als Karim sagt!']},
pausenhof:{parts:[{h:'🤷 <b>Je ne sais pas.</b> – Ich weiß es nicht.',
  vis:'<div class="aset"><span class="big-ic">🤷</span>'+V.b('Je','p')+V.b('ne','r',{lbl:'nicht …'})+V.b('sais','v')+V.b('pas','r',{lbl:'… nicht'})+'</div>',
  was:'Ein fester Satz: <b>Je ne sais pas.</b> = Ich weiß es nicht.',
  warum:'Den hörst du oft, wenn jemand eine Antwort nicht weiß.',
  schritte:[['<span class="big-ic">❓</span>','Jemand fragt etwas'],['<span class="big-ic">🤷</span>','Die Person weiß es nicht'],[V.b('ne','r')+' … '+V.b('pas','r'),'<b>ne … pas</b> = nicht – zwei Teile um das Verb']],
  bsp:[['Je ne sais pas.','Ich weiß es nicht.']],
  merk:'Je ne sais pas. = Ich weiß es nicht.',
  fallen:['Auch in <b>pas mal</b> (nicht schlecht) steckt <b>pas</b> = nicht.']}],
 vis:'<div class="aset">'+V.who(['Léo','Samira','Lucas'])+'</div>',
 was:'Drei Kinder sprechen: Namen, Herkunft, Klasse.',
 warum:'Bei Gesprächen: Wer spricht – und was sagt er über sich?',
 schritte:[['<span class="big-ic">🗣️</span>','Wer spricht?'],['<span class="big-ic">🔔</span>','je suis … / il est …'],['<span class="big-ic">✍️</span>','zuordnen']],
 fallen:['moi = ich · toi = du – hör genau, wer gemeint ist.']},
diktat:{vis:'<div class="aset">'+V.lego('regard','ent')+' <span class="big-ic">=</span> „regard“</div>',
 was:'Du hörst Sätze und schreibst die fehlenden Wörter.',
 warum:'Stumme Endungen und Akzente musst du <b>denken</b>.',
 schritte:[['<span class="big-ic">🎧</span>','hören'],['<span class="big-ic">🧠</span>','Wer? → Endung denken'],['<span class="big-ic">é</span>','Akzente prüfen']],
 fallen:[['ils regarde','ils regardent','Man hört es nicht – man schreibt es.']]},
probe:{vis:V.skel(SK_H),
 was:'Wie in der Arbeit: Hörtexte mit Aufgaben.',
 warum:'Mit den 5 Schritten bist du vorbereitet.',
 schritte:SK_H.map(s=>['<span class="big-ic">'+s[0]+'</span>','<b>'+s[1]+'</b>']),
 fallen:['Am Ende alles prüfen: Ist jede Lücke gefüllt?']}
});

})();

})();
window.HUBCAP("ecouter");
(function(){
/* Lektion: Unité 2 · Volet 3 – Besonderheiten der neuen Vokabeln (Hausaufgabe 09.11.2026) */
const {F,G,dlg,merk,attn,tip,hoer,card,reveal,tabs,spk}=H;
const {mc,gap,gapw,ord,wr,mt,seg}=X;
window.LESSON={slug:'unite2-volet3',title:'Unité 2 · Volet 3',kicker:'Hausaufgabe 09.11.',fr:'elle rentre, tu joues, je travaille …',icon:'🏠',color:'#1e40af',testN:8,
 intro:'Die neuen Vokabeln lernst du mit den <b>Vokabel-Spielen</b>. Hier geht es um die <b>Besonderheiten</b>: Verbformen mit elle, tu und je, le copain / la copine, s’il te plaît / s’il vous plaît, kleine Sätze für Gespräche, les devoirs und rentrer à la maison.'};
/* Verb-Tabelle: elle / tu / je */
const VB=[['rentrer','rentr','nach Hause gehen'],['chercher','cherch','suchen'],['chatter','chatt','chatten'],['téléphoner','téléphon','telefonieren'],['rêver','rêv','träumen'],['chanter','chant','singen'],['jouer','jou','spielen'],['travailler','travaill','arbeiten, lernen'],['écouter','écout','hören']];
const VTAB=`<table class="t"><tr><th>Verb</th><th>elle …</th><th>tu …</th><th>je …</th></tr>${VB.map(v=>`<tr><td><b>${v[0]}</b><br><small>${v[2]}</small></td><td>${F('elle '+v[1]+'e')}</td><td>${F('tu '+v[1]+'es')}</td><td>${F((/^[aeiouéè]/.test(v[1])?'j’':'je ')+v[1]+'e')}</td></tr>`).join('')}</table>`;
const SC=(who,fr,de)=>`<div class="objc" style="width:auto;flex:1 1 150px"><div style="width:64px">${(window.CHARS||{})[who]||''}</div><span class="fr">${fr}</span>${spk(fr)}<span class="legend">${de}</span></div>`;
/* Dialog-Szenen (Redewendungen) */
const S1=[['Clara','Théo, qu’est-ce qu’il y a?','Théo, was ist los?'],['Théo','Jade chante toujours! Tu m’énerves, Jade!','Jade singt immer! Du nervst, Jade!']];
const S2=[['Noah','Salut, Clara! Qu’est-ce que tu fais?','Hallo, Clara! Was machst du?'],['Clara','Je travaille. Les devoirs …','Ich lerne. Die Hausaufgaben …']];
const S3=[['Karim','Théo, tu joues avec moi?','Théo, spielst du mit mir?'],['Théo','Pas maintenant. Je travaille.','Nicht jetzt. Ich lerne.']];
const S4=[['Lucas','Une partie de cartes, s’il te plaît!','Eine Runde Karten, bitte!'],['Noah','D’accord!','Einverstanden!'],['Lucas','Merci, Noah!','Danke, Noah!']];
window.CHAPTERS=[
/* 1 – Erklärung: Verben */
{id:'er-verben',kind:'Regel',icon:'🧩',title:'Verben: elle chante, tu joues, je travaille',sub:'Neue -er-Verben – gleicher Bauplan wie regarder',lv:1,
html:card('Was machen sie?','🏠',`<div class="objrow">${SC('Clara','Elle rentre à la maison.','Sie geht nach Hause.')}${SC('Jade','Elle chante.','Sie singt.')}${SC('Samira','Elle rêve.','Sie träumt.')}${SC('Yasmine','Elle cherche le livre.','Sie sucht das Buch.')}</div>`)
 +card('Der Bauplan kennst du schon!','🧱',`<p>Die neuen Verben enden alle auf <b>-er</b> – genau wie <span class="fr">regarder</span>, <span class="fr">écouter</span>, <span class="fr">parler</span> und <span class="fr">téléphoner</span>. Also: <b>-er weg → Stamm</b>, dann die Endung dran:</p><ul><li><b>elle</b> + Stamm + <b>-e</b> → ${F('elle chante')}</li><li><b>tu</b> + Stamm + <b>-es</b> → ${F('tu joues')}</li><li><b>je</b> + Stamm + <b>-e</b> → ${F('je travaille')}</li></ul><p class="legend">-e und -es hört man nicht: chante und chantes klingen gleich – schreiben musst du sie trotzdem richtig.</p>`)
 +card('Alle neuen Verben','📋',VTAB)
 +attn(`<ul><li><b>tu</b> → immer <b>-es</b>: ${F('tu joues')} (nicht <s>tu joue</s>)</li><li><b>je travaille</b>: Stamm <b>travaill-</b> mit <b>ill</b> – man spricht [tʁavaj].</li><li>Vor Vokal: ${F('j’écoute')} (nicht <s>je écoute</s>).</li><li>${F('elle rêve')} – das ê bleibt. ${F('elle téléphone')} – zwei é.</li></ul>`,'Attention!'),
ex:[
 gap('Welche Form passt?','Clara {0} à la maison.',[['rentre','rentres','rentrer']],'👧 Clara = elle → -e: elle rentre.'),
 gap('Welche Form passt?','Tu {0} avec Karim?',[['joues','joue','jouer']],'🫵 tu → -es: tu joues.'),
 gap('Welche Form passt?','Je {0}. Pas maintenant!',[['travaille','travailles','travailler']],'🙋 je → -e: je travaille.'),
 gap('Welche Form passt?','Samira est dans le hamac. Elle {0}.',[['rêve','rêves','rêver']],'👧 elle → -e: elle rêve.'),
 gap('Welche Form passt?','Tu {0} le livre de géo?',[['cherches','cherche','chercher']],'🫵 tu → -es: tu cherches.'),
 gap('Welche Form passt?','{0} la musique.',[['J’écoute','Je écoute','J’écoutes']],'Vor Vokal: je → j’ · je → -e.'),
 seg('Welches Pronomen passt?',['elle','tu'],[['… chantes','tu'],['… chatte','elle'],['… joues','tu'],['… téléphone','elle']],'-es → tu · -e → elle.'),
 mc('Wie heißt die Form? <b>tu</b> + chanter',['tu chantes','tu chante','tu chantez','tu chanter'],'🫵 tu → Stamm chant- + -es.',{fr:true}),
 mc('Was bedeutet «Je travaille.»?',['Ich lerne. / Ich arbeite.','Ich träume.','Ich suche.','Ich spiele.'],'travailler = arbeiten, lernen (für die Schule).',{say:'Je travaille.'}),
]},
/* 2 – Erklärung: Wörter mit Besonderheit */
{id:'woerter',kind:'Besonderheit',icon:'💡',title:'Wörter mit Trick',sub:'le copain / la copine · les devoirs · rentrer à la maison',lv:1,
html:card('le copain – la copine','🧑‍🤝‍🧑',`<div class="objrow">${SC('Karim','Voilà Karim, le copain de Théo.','Das ist Karim, Théos Kumpel.')}${SC('Jade','Voilà Jade, la copine de Clara.','Das ist Jade, Claras Freundin.')}</div><p>👦 Junge → <b>le copain</b> · 👧 Mädchen → <b>la copine</b> (mit -ine). Wie bei <span class="fr">l’ami</span> / <span class="fr">l’amie</span>.</p>`)
 +card('les devoirs – immer Plural','📝',`<p>${F('les devoirs')} = die Hausaufgaben. Im Französischen sagt man es (fast) nur im <b>Plural</b>: <b>les</b> devoir<b>s</b> – mit <b>s</b> am Ende.</p><p>${F('Les devoirs? Pas maintenant!')}</p>`)
 +card('rentrer à la maison','🏠',`<p>${F('rentrer à la maison')} = nach Hause gehen. Drei Teile, immer zusammen: <b>rentrer</b> + <b>à</b> + <b>la maison</b>.</p><p>${F('Après l’école, Noah rentre à la maison.')}<br><span class="legend">Nach der Schule geht Noah nach Hause.</span></p>`)
 +attn(`<ul><li>Clara ist ein Mädchen → <b>la copine</b>, nicht <s>le copain</s>.</li><li><s>le devoir</s> für „die Hausaufgaben“ → <b>les devoirs</b>.</li><li><s>Il rentre la maison.</s> → Il rentre <b>à</b> la maison.</li></ul>`,'Attention!'),
ex:[
 mc('Clara ist Jades …',['la copine','le copain','les copains','la copain'],'👧 Clara ist ein Mädchen → la copine.',{fr:true}),
 mc('Théo ist Karims …',['le copain','la copine','le copine','la copain'],'👦 Théo ist ein Junge → le copain.',{fr:true}),
 gap('Ergänze.','Voilà Yasmine, {0} de Samira.',[['la copine','le copain','les devoirs']],'👧 Yasmine → la copine.'),
 gap('Ergänze.','{0}? Pas maintenant!',[['Les devoirs','Le devoir','La devoir']],'📝 Hausaufgaben → immer les devoirs (Plural).'),
 gap('Ergänze.','Après l’école, Léo rentre {0} maison.',[['à la','la','à le']],'🏠 rentrer à la maison – das à nicht vergessen.'),
 mc('Was heißt „die Hausaufgaben“?',['les devoirs','le devoir','la devoir','les devoir'],'📝 les devoirs – mit les und s.',{fr:true}),
 mc('Was bedeutet «Elle rentre à la maison.»?',['Sie geht nach Hause.','Sie ist im Haus.','Sie sucht das Haus.','Sie träumt vom Haus.'],'🏠 rentrer à la maison = nach Hause gehen.',{say:'Elle rentre à la maison.'}),
]},
/* 3 – Erklärung: bitte / danke */
{id:'bitte',kind:'Besonderheit',icon:'🙏',title:'s’il te plaît oder s’il vous plaît?',sub:'Bitte sagen – zu Freunden und zu Erwachsenen',lv:1,
html:card('Zwei Mal „bitte“','🙏',`<table class="t"><tr><th>Zu wem?</th><th>Bitte</th></tr><tr><td>🧒 ein Kind, ein Freund (tu)</td><td>${F('s’il te plaît')}</td></tr><tr><td>👩‍🏫 Lehrer, Erwachsene (vous)</td><td>${F('s’il vous plaît')}</td></tr><tr><td>👥 mehrere Leute (vous)</td><td>${F('s’il vous plaît')}</td></tr></table><p>Es ist wie <b>tu</b> und <b>vous</b>: Zu dem du „du“ sagst → <b>te</b>. Zu dem du „Sie“ sagst → <b>vous</b>.</p>`)
 +card('Danke und einverstanden','🤝',`<ul><li>${F('Merci!')} = Danke!</li><li>${F('D’accord!')} = Einverstanden! / Okay!</li></ul>`)
 +attn(`<ul><li>Zu Madame Fournier: <s>s’il te plaît</s> → <b>s’il vous plaît</b>.</li><li>Schreiben: <b>s’il</b> mit Apostroph, <b>plaît</b> mit î.</li></ul>`,'Attention!'),
ex:[
 seg('te oder vous?',['s’il te plaît','s’il vous plaît'],[['Karim, tu joues avec moi, …?','s’il te plaît'],['Madame Fournier, …','s’il vous plaît'],['Clara, …','s’il te plaît'],['Monsieur Martel, …','s’il vous plaît'],['Théo et Noah, …','s’il vous plaît']],'🧒 ein Freund → te · 👩‍🏫 Erwachsene oder mehrere → vous.'),
 mc('Du bittest Monsieur Martel um das Buch. Was sagst du?',['Le livre, s’il vous plaît.','Le livre, s’il te plaît.','Le livre, merci.','Le livre, d’accord.'],'👨‍🏫 Lehrer → s’il vous plaît.',{fr:true}),
 mc('Lucas sagt: «Une partie de cartes?» Du willst mitspielen. Du sagst:',['D’accord!','Merci!','Pas maintenant.','Tu m’énerves.'],'🤝 D’accord! = Einverstanden!',{fr:true}),
 mc('Clara gibt dir das Buch. Du sagst:',['Merci, Clara!','D’accord, Clara!','S’il te plaît, Clara!','Pas maintenant, Clara!'],'🎁 Wenn du etwas bekommst → Merci!',{fr:true}),
 mc('Was bedeutet «D’accord!»?',['Einverstanden!','Danke!','Bitte!','Nicht jetzt!'],'🤝 d’accord = einverstanden.',{say:'D’accord!'}),
]},
/* 4 – Erklärung: Redewendungen als Szenen */
{id:'szenen',kind:'Dialog',icon:'💬',title:'Kleine Szenen: Was ist los?',sub:'Qu’est-ce qu’il y a? · Qu’est-ce que tu fais? · Pas maintenant. · Tu m’énerves.',lv:1,
html:card('Szene 1: Was ist los?','😠',dlg('Théo ist sauer',S1,{bg:'maison'}))
 +card('Szene 2: Was machst du?','📝',dlg('Clara lernt',S2,{bg:'chambre'}))
 +card('Szene 3: Nicht jetzt!','⏳',dlg('Keine Zeit',S3,{bg:'chambre'}))
 +card('Szene 4: Bitte – okay – danke','🃏',dlg('Eine Runde Karten',S4,{bg:'maison'}))
 +tip(`<b>Qu’est-ce qu’il y a?</b> kennst du schon als „Was gibt es?“. Wenn jemand traurig oder sauer aussieht, heißt es <b>„Was ist los?“</b>.<br><b>Qu’est-ce que tu fais?</b> = Was machst du? – das lernst du hier als festen Satz.`,'💡'),
ex:[
 mt('Verbinde: Französisch – Deutsch.',[['Qu’est-ce qu’il y a?','Was ist los?'],['Qu’est-ce que tu fais?','Was machst du?'],['Pas maintenant.','Nicht jetzt.'],['Tu m’énerves.','Du nervst.'],['D’accord!','Einverstanden!'],['Merci!','Danke!']],'Die sechs Sätze aus den Szenen.'),
 mc('Théo sieht sauer aus. Clara fragt:',['Qu’est-ce qu’il y a?','Qu’est-ce que tu fais?','D’accord?','Merci?'],'😠 Jemand ist sauer → Was ist los? = Qu’est-ce qu’il y a?',{fr:true}),
 mc('Du willst wissen, was Noah gerade macht. Du fragst:',['Qu’est-ce que tu fais?','Qu’est-ce qu’il y a?','Tu m’énerves?','Pas maintenant?'],'❓ Was machst du? = Qu’est-ce que tu fais?',{fr:true}),
 mc('Karim will spielen, aber du lernst. Du sagst:',['Pas maintenant.','D’accord!','Merci!','Qu’est-ce que tu fais?'],'⏳ Nicht jetzt = Pas maintenant.',{fr:true}),
 mc('Jade singt immer und immer. Du sagst:',['Tu m’énerves!','Merci, Jade!','D’accord, Jade!','S’il te plaît!'],'😤 Du nervst! = Tu m’énerves!',{fr:true}),
 mc('Was bedeutet «Tu m’énerves.»?',['Du nervst (mich).','Du träumst.','Du spielst mit mir.','Du bist nett.'],'😤 Tu m’énerves. = Du nervst (mich).',{say:'Tu m’énerves.'}),
]},
/* 5 – Training leicht */
{id:'leicht',kind:'Training ★',icon:'🌱',title:'Training: leicht',sub:'Wörter erkennen und zuordnen',lv:1,
html:card('Die neuen Wörter','📋',`<table class="t"><tr><td>⏭️</td><td>${F('après')}</td><td>nach</td></tr><tr><td>⏰</td><td>${F('maintenant')}</td><td>jetzt</td></tr><tr><td>🔁</td><td>${F('toujours')}</td><td>immer</td></tr><tr><td>🔍</td><td>${F('chercher')}</td><td>suchen</td></tr><tr><td>💭</td><td>${F('rêver')}</td><td>träumen</td></tr><tr><td>🎤</td><td>${F('chanter')}</td><td>singen</td></tr><tr><td>🎲</td><td>${F('jouer')}</td><td>spielen</td></tr><tr><td>💬</td><td>${F('chatter')}</td><td>chatten</td></tr><tr><td>📚</td><td>${F('travailler')}</td><td>arbeiten, lernen</td></tr><tr><td>📺</td><td>${F('regarder la télé')}</td><td>fernsehen</td></tr><tr><td>ℹ️</td><td>${F('l’information')}</td><td>die Information</td></tr><tr><td>🃏</td><td>${F('la carte')}</td><td>die Karte</td></tr><tr><td>🃏</td><td>${F('la partie de cartes')}</td><td>die Runde Karten</td></tr></table><p class="legend">Alle Wörter mit Bild und Ton: Vokabel-Spiele (Teil 1 der Hausaufgabe).</p>`)+merk('🔁 Kurz wiederholt',`<ul><li>elle + Stamm-<b>e</b> · tu + Stamm-<b>es</b> · je + Stamm-<b>e</b> (j’ vor Vokal)</li><li>le copain 👦 · la copine 👧 · <b>les</b> devoirs 📝</li><li>s’il <b>te</b> plaît 🧒 · s’il <b>vous</b> plaît 👩‍🏫</li></ul>`,'blue'),
ex:[
 mt('Verbinde: Französisch – Deutsch.',[['après','nach'],['maintenant','jetzt'],['toujours','immer'],['la carte','die Karte']],'⏭️ après · ⏰ maintenant · 🔁 toujours · 🃏 la carte.'),
 mt('Verbinde: Verb – Bedeutung.',[['chercher','suchen'],['rêver','träumen'],['chanter','singen'],['jouer','spielen']],'🔍 chercher · 💭 rêver · 🎤 chanter · 🎲 jouer.'),
 mt('Verbinde: Französisch – Deutsch.',[['regarder la télé','fernsehen'],['chatter','chatten'],['travailler','arbeiten, lernen'],['l’information','die Information']],'📺 regarder la télé = fernsehen.'),
 mc('Was bedeutet «toujours»?',['immer','jetzt','nach','nie'],'🔁 toujours = immer.',{say:'toujours'}),
 mc('Was bedeutet «maintenant»?',['jetzt','immer','nach','heute'],'⏰ maintenant = jetzt.',{say:'maintenant'}),
 mc('Was bedeutet «Lucas regarde la télé.»?',['Lucas sieht fern.','Lucas sucht die Karte.','Lucas telefoniert.','Lucas chattet.'],'📺 regarder la télé = fernsehen.',{say:'Lucas regarde la télé.'}),
 mc('Was heißt „die Runde Karten“?',['la partie de cartes','la carte','les devoirs','la télé'],'🃏 la partie de cartes.',{fr:true}),
 gap('Welches Wort passt?','Jade chante {0}!',[['toujours','après','merci']],'🔁 Jade singt immer → toujours.'),
]},
/* 6 – Übersetzen (Probe) */
{id:'uebersetzen',kind:'Training ★★',icon:'🔁',title:'Übersetzen: hin und zurück',sub:'Deutsch → Französisch und Französisch → Deutsch',lv:2,
html:tip('Wie in der Probearbeit: Du schreibst selbst. Bei Französisch zählen <b>Akzente und Apostrophe</b> (é, ê, î, ’). Bei Nomen den <b>Artikel</b> mitschreiben!','✍️'),
ex:[
 wr('Übersetze ins Französische: „die Hausaufgaben“',['les devoirs'],'📝 les devoirs – immer Plural.',{strict:true,ph:'les …'}),
 wr('Übersetze ins Französische: „jetzt“',['maintenant'],'⏰ maintenant.',{strict:true}),
 wr('Übersetze ins Französische: „immer“',['toujours'],'🔁 toujours.',{strict:true}),
 wr('Übersetze ins Französische: „suchen“',['chercher'],'🔍 chercher – mit ch … ch.',{strict:true}),
 wr('Übersetze ins Französische: „träumen“',['rêver'],'💭 rêver – mit ê.',{strict:true}),
 wr('Übersetze ins Französische: „die Freundin“ (Kumpel, Mädchen)',['la copine'],'👧 la copine.',{strict:true}),
 wr('Übersetze ins Französische: „Nicht jetzt.“',['Pas maintenant.','Pas maintenant'],'⏳ Pas maintenant.',{strict:true}),
 wr('Übersetze ins Französische: „Danke!“',['Merci!','Merci'],'🎁 Merci!',{strict:true}),
 wr('Übersetze ins Französische: „Einverstanden!“',['D’accord!','D’accord',"D'accord!","D'accord"],'🤝 D’accord! – mit Apostroph.',{strict:true}),
 wr('Übersetze ins Französische: „Was ist los?“',['Qu’est-ce qu’il y a?','Qu’est-ce qu’il y a',"Qu'est-ce qu'il y a?","Qu'est-ce qu'il y a"],'😠 Qu’est-ce qu’il y a?',{strict:true}),
 wr('Übersetze ins Deutsche: «après»',['nach','danach'],'⏭️ après = nach.'),
 wr('Übersetze ins Deutsche: «chanter»',['singen'],'🎤 chanter = singen.'),
 wr('Übersetze ins Deutsche: «jouer»',['spielen'],'🎲 jouer = spielen.'),
 wr('Übersetze ins Deutsche: «la carte»',['die Karte','Karte'],'🃏 la carte = die Karte.'),
 wr('Übersetze ins Deutsche: «Tu m’énerves.»',['Du nervst.','Du nervst mich.','Du nervst','Du nervst mich'],'😤 Du nervst (mich).'),
 wr('Übersetze ins Deutsche: «Qu’est-ce que tu fais?»',['Was machst du?','Was machst du'],'❓ Was machst du?'),
 wr('Übersetze ins Deutsche: «Elle rentre à la maison.»',['Sie geht nach Hause.','Sie geht nach Hause'],'🏠 rentrer à la maison = nach Hause gehen.'),
]},
/* 7 – Verbformen (Probe) */
{id:'verben',kind:'Training ★★',icon:'✍️',title:'Verbformen: elle, tu, je',sub:'Selbst schreiben – Endung und Akzente',lv:2,
html:merk('🧱 Bauplan',`<p>Verb ohne -er = Stamm → <b>elle</b> Stamm<b>e</b> · <b>tu</b> Stamm<b>es</b> · <b>je</b> Stamm<b>e</b></p><p>${F('elle chante')} ${F('tu chantes')} ${F('je chante')}</p>`,'blue'),
ex:[
 gapw('Schreibe die Form (Verb in Klammern).','Clara {0} le livre de géo. (chercher)',[['cherche']],'👧 Clara = elle → cherche.',{strict:true}),
 gapw('Schreibe die Form (Verb in Klammern).','Tu {0} avec Jade? (chatter)',[['chattes']],'🫵 tu → chattes (-es).',{strict:true}),
 gapw('Schreibe die Form (Verb in Klammern).','Je {0} maintenant. (travailler)',[['travaille']],'🙋 je travaille – mit ill.',{strict:true}),
 gapw('Schreibe die Form (Verb in Klammern).','Samira {0}. (rêver)',[['rêve']],'👧 elle rêve – das ê bleibt.',{strict:true}),
 gapw('Schreibe die Form (Verb in Klammern).','Tu {0} toujours! (chanter)',[['chantes']],'🫵 tu chantes.',{strict:true}),
 gapw('Schreibe die Form (Verb in Klammern).','Après l’école, je {0} à la maison. (rentrer)',[['rentre']],'🙋 je rentre.',{strict:true}),
 gapw('Schreibe die Form (Verb in Klammern).','Tu {0} avec moi? (jouer)',[['joues']],'🫵 tu joues – mit -es.',{strict:true}),
 gapw('Schreibe die Form (Verb in Klammern).','Jade {0} à Yasmine. (téléphoner)',[['téléphone']],'👧 elle téléphone – zwei é.',{strict:true}),
 gapw('Schreibe die Form (Verb in Klammern).','{0} la musique. (je / écouter)',[['J’écoute',"J'écoute"]],'Vor Vokal: J’écoute.',{strict:true}),
 gapw('Konjugiere <b>travailler</b>.','elle {0}<br>tu {1}<br>je {2}',[['travaille'],['travailles'],['travaille']],'travaille · travailles · travaille.',{strict:true,say:'elle travaille, tu travailles, je travaille'}),
 gapw('Konjugiere <b>jouer</b>.','elle {0}<br>tu {1}<br>je {2}',[['joue'],['joues'],['joue']],'joue · joues · joue.',{strict:true,say:'elle joue, tu joues, je joue'}),
]},
/* 8 – Lückendialog (Probe) */
{id:'lueckendialog',kind:'Training ★★★',icon:'🧩',title:'Lückendialoge',sub:'Ganze Gespräche ergänzen – wie in der Probearbeit',lv:3,
html:tip('Lies erst den ganzen Dialog. Dann frag bei jeder Lücke: <b>Wer spricht mit wem?</b> (te / vous) · <b>Frage oder Antwort?</b> · <b>Welche Verbform?</b>','🧩'),
ex:[
 gapw('Ergänze den Dialog.','Clara: Salut, Noah! Qu’est-ce que tu {0}?<br>Noah: Je {1}. (travailler) Les {2} …',[['fais'],['travaille'],['devoirs']],'fais (fester Satz) · je travaille · les devoirs.',{strict:true}),
 gapw('Ergänze den Dialog.','Karim: Théo, tu {0} avec moi? (jouer)<br>Théo: Pas {1}. Je travaille.',[['joues'],['maintenant']],'tu joues · Pas maintenant.',{strict:true}),
 gapw('Ergänze den Dialog.','Lucas: Une partie de cartes, s’il {0} plaît, Noah!<br>Noah: D’{1}!<br>Lucas: {2}, Noah!',[['te'],['accord'],['Merci']],'Noah ist ein Freund → s’il te plaît · D’accord! · Merci!',{strict:true}),
 gapw('Ergänze den Dialog.','Clara: Théo, qu’est-ce qu’il y {0}?<br>Théo: Jade chante {1}! Tu m’{2}, Jade!',[['a'],['toujours'],['énerves']],'qu’est-ce qu’il y a · toujours · tu m’énerves.',{strict:true}),
 gapw('Ergänze den Dialog.','Arjen: Le livre, s’il {0} plaît, Madame Fournier.<br>Madame Fournier: Voilà le livre.<br>Arjen: {1}!',[['vous'],['Merci']],'Lehrerin → s’il vous plaît · Merci!',{strict:true}),
 gap('Wähle die passenden Wörter.','Yasmine: Samira, qu’est-ce que tu {0}?<br>Samira: Je {1} avec Jade.',[['fais','joues','chantes'],['chatte','chattes','chatter']],'Qu’est-ce que tu fais? (fester Satz) · je → -e: je chatte.'),
 ord('Bilde den Satz.',['Après','l’école',',','Clara','rentre','à','la','maison','.'],'Après l’école, Clara rentre à la maison.'),
 ord('Bilde die Frage.',['Tu','joues','avec','moi','?'],'Tu joues avec moi?'),
]},
/* 9 – Hören & Aussprache (am Ende) */
{id:'hoeren',kind:'Hören & Aussprache',icon:'🎧',title:'Hören & Aussprache',sub:'Genau hinhören und nachsprechen',lv:2,
html:hoer(`<table class="t"><tr><th>Wort</th><th>So klingt es</th></tr><tr><td>${F('je travaille')}</td><td>[tʁavaj] – <b>ill</b> klingt wie „j“</td></tr><tr><td>${F('le copain')} · ${F('la copine')}</td><td>[kɔpɛ̃] nasal · [kɔpin] mit n</td></tr><tr><td>${F('s’il te plaît')}</td><td>[siltəplɛ] – das t von plaît ist stumm</td></tr><tr><td>${F('Qu’est-ce que tu fais?')}</td><td>[kɛskə ty fɛ] – „kess-ke“</td></tr><tr><td>${F('toujours')}</td><td>[tuʒuʁ] – j wie in „Garage“</td></tr><tr><td>${F('tu chantes')} · ${F('elle chante')}</td><td>klingen gleich – -es / -e sind stumm</td></tr></table><p>Tippe auf 🔊, hör zu und sprich laut nach.</p>`,'Hör genau hin'),
ex:[
 mc('Hör zu: Welches Wort hörst du?',['la copine','le copain'],'[kɔpin] mit hörbarem n → la copine.',{au:'la copine',say:false}),
 mc('Hör zu: Welches Wort hörst du?',['le copain','la copine'],'[kɔpɛ̃] nasal, ohne n → le copain.',{au:'le copain',say:false}),
 mc('Hör zu: Was sagt Lucas?',['s’il te plaît','s’il vous plaît'],'[təplɛ] → s’il te plaît.',{au:[['Lucas','S’il te plaît!']],say:false}),
 mc('Hör zu: Was fragt Clara?',['Was machst du?','Was ist los?','Spielst du mit mir?','Wo ist das Buch?'],'«Qu’est-ce que tu fais?» = Was machst du?',{au:[['Clara','Qu’est-ce que tu fais?']]}),
 mc('Hör zu: Was sagt Théo?',['Nicht jetzt.','Einverstanden!','Danke!','Du nervst.'],'«Pas maintenant.» = Nicht jetzt.',{au:[['Théo','Pas maintenant.']]}),
 gapw('Hör zu und ergänze.','Jade {0} toujours. Tu m’{1}!',[['chante'],['énerves']],'Jade chante · tu m’énerves.',{au:'Jade chante toujours. Tu m’énerves!',strict:true}),
 gapw('Hör zu und ergänze.','Après les {0}, je {1} la télé.',[['devoirs'],['regarde']],'les devoirs · je regarde.',{au:'Après les devoirs, je regarde la télé.',strict:true}),
 gapw('Hör zu und ergänze.','Tu {0} avec moi, s’il te {1}?',[['joues'],['plaît']],'tu joues · s’il te plaît (î!).',{au:'Tu joues avec moi, s’il te plaît?',strict:true}),
]},
];
window.TEST_EX=[
 wr('Übersetze: „die Hausaufgaben“',['les devoirs'],'les devoirs.',{strict:true,ref:'uebersetzen',tag:'Übersetzen'}),
 wr('Übersetze: «toujours»',['immer'],'toujours = immer.',{ref:'uebersetzen',tag:'Übersetzen'}),
 gapw('Schreibe die Formen von <b>chercher</b>.','elle {0}<br>tu {1}<br>je {2}',[['cherche'],['cherches'],['cherche']],'cherche · cherches · cherche.',{strict:true,ref:'verben',tag:'Verbformen',say:'elle cherche, tu cherches, je cherche'}),
 gapw('Ergänze den Dialog.','Noah: Qu’est-ce que tu fais?<br>Clara: Je {0}. (travailler)<br>Noah: Tu joues avec moi?<br>Clara: Pas {1}!',[['travaille'],['maintenant']],'je travaille · Pas maintenant.',{strict:true,ref:'lueckendialog',tag:'Lückendialog'}),
 mc('Zu Monsieur Martel sagst du:',['s’il vous plaît','s’il te plaît'],'Lehrer → s’il vous plaît.',{fr:true,ref:'bitte',tag:'bitte'}),
 mc('Jade ist Claras …',['copine','copain'],'Mädchen → la copine.',{fr:true,ref:'woerter',tag:'copain / copine'}),
];
H.setRun({'er-verben':4,woerter:3,bitte:3,szenen:3,leicht:4,uebersetzen:5,verben:4,lueckendialog:3,hoeren:4},{'er-verben':[0,1,2],szenen:[0],test:[2,3]});
H.setIntro({
_lesson:{t:'Unité 2 · Volet 3: Nach der Schule',
 was:'Nach der Schule: Clara <b>rentre à la maison</b>, Noah <b>travaille</b>, Jade <b>chante</b>. Hier lernst du die Besonderheiten der neuen Wörter.',
 warum:'In der Probearbeit übersetzt du in beide Richtungen, schreibst Verbformen mit elle / tu / je und füllst Lückendialoge aus.',
 schritte:['Verben: elle + -e, tu + -es, je + -e.','Wörter mit Trick: copain / copine, les devoirs, rentrer à la maison, s’il te plaît / s’il vous plaît.','Kleine Sätze für Gespräche in Szenen.'],
 bsp:[['Elle rentre à la maison.','Sie geht nach Hause.'],['Tu joues avec moi?','Spielst du mit mir?'],['Pas maintenant. Je travaille.','Nicht jetzt. Ich lerne.']],
 merk:'elle Stamm-e · tu Stamm-es · je Stamm-e',
 fallen:['tu → <b>-es</b>: tu joues.','<b>les</b> devoirs – immer Plural.','Erwachsene → s’il <b>vous</b> plaît.'],
 check:['Wer spricht?','Welche Form?','Akzente und Apostroph prüfen.']},
'er-verben':{rule:'-er-Verb: Stamm (ohne -er) + Endung: elle -e · tu -es · je -e (j’ vor Vokal).',t:'Verben: elle chante, tu joues, je travaille',
 was:'Die neuen Verben (rentrer, chercher, chatter, rêver, chanter, jouer, travailler) enden auf <b>-er</b> – wie regarder und écouter.',
 warum:'Du brauchst sie mit <b>elle</b>, <b>tu</b> und <b>je</b> – genau das kommt in der Probearbeit.',
 schritte:['-er weg → Stamm: chant-.','elle → <b>-e</b>: elle chante.','tu → <b>-es</b>: tu chantes · je → <b>-e</b>: je chante.'],
 bsp:[['Elle chante.','Sie singt.'],['Tu joues avec moi?','Spielst du mit mir?'],['Je travaille.','Ich lerne. / Ich arbeite.'],['J’écoute la musique.','Ich höre Musik.']],
 merk:'elle -e · tu -es · je -e – wie bei regarder!',
 fallen:['tu joue ✗ → tu jou<b>es</b>.','je travail ✗ → je travaill<b>e</b> (ill + e).','je écoute ✗ → <b>j’</b>écoute.'],
 check:['Wer?','Stamm.','Endung.']},
woerter:{rule:'👦 le copain · 👧 la copine · 📝 les devoirs (immer Plural) · 🏠 rentrer à la maison.',t:'Wörter mit Trick',
 was:'Drei Wörter, bei denen man aufpassen muss: <b>le copain / la copine</b>, <b>les devoirs</b> und <b>rentrer à la maison</b>.',
 warum:'Hier passieren beim Übersetzen die meisten Fehler.',
 schritte:['Junge → le copain, Mädchen → la copine.','Hausaufgaben → les devoirs (Plural).','nach Hause gehen → rentrer à la maison.'],
 bsp:[['le copain de Théo','Théos Kumpel'],['la copine de Clara','Claras Freundin'],['Les devoirs? Pas maintenant!','Die Hausaufgaben? Nicht jetzt!']],
 merk:'copain 👦 · copine 👧 · les devoirs 📝 · rentrer à la maison 🏠',
 fallen:['le devoir ✗ → les devoirs.','rentrer la maison ✗ → rentrer <b>à</b> la maison.'],
 check:['Junge oder Mädchen?','Plural?','à dabei?']},
bitte:{rule:'🧒 Freund (tu) → s’il te plaît · 👩‍🏫 Erwachsene / mehrere (vous) → s’il vous plaît.',t:'s’il te plaît oder s’il vous plaît?',
 was:'„Bitte“ gibt es zweimal: <b>s’il te plaît</b> und <b>s’il vous plaît</b>.',
 warum:'Zu Freunden sagst du <b>tu</b>, zu Erwachsenen <b>vous</b> – „bitte“ passt sich an.',
 schritte:['Mit wem sprichst du?','Freund → s’il te plaît.','Lehrer, Erwachsene, mehrere → s’il vous plaît.'],
 bsp:[['Noah, s’il te plaît!','Noah, bitte!'],['Madame Fournier, s’il vous plaît.','Frau Fournier, bitte.'],['Merci! – D’accord!','Danke! – Einverstanden!']],
 merk:'tu → te · vous → vous',
 fallen:['Zur Lehrerin s’il te plaît ✗ → s’il <b>vous</b> plaît.'],
 check:['Wer?','te oder vous?','Apostroph und î.']},
szenen:{rule:'Qu’est-ce qu’il y a? = Was ist los? · Qu’est-ce que tu fais? = Was machst du? · Pas maintenant. = Nicht jetzt. · Tu m’énerves. = Du nervst.',t:'Kleine Szenen: Was ist los?',
 was:'Sechs Sätze für Gespräche – du lernst sie als ganze Sätze in kleinen Szenen.',
 warum:'In Lückendialogen musst du erkennen, welcher Satz in die Situation passt.',
 schritte:['Szene anschauen: Was passiert?','Satz anhören und nachsprechen.','Merken: Situation → Satz.'],
 bsp:[['Qu’est-ce qu’il y a?','Was ist los?'],['Qu’est-ce que tu fais?','Was machst du?'],['Pas maintenant.','Nicht jetzt.'],['Tu m’énerves.','Du nervst (mich).']],
 merk:'😠 Qu’est-ce qu’il y a? · ❓ Qu’est-ce que tu fais? · ⏳ Pas maintenant. · 😤 Tu m’énerves.',
 fallen:['Qu’est-ce qu’il y a? fragt, was <b>los</b> ist – nicht, was jemand <b>macht</b>.'],
 check:['Situation?','Passenden Satz wählen.','Laut sagen.']},
leicht:{rule:'Wort ↔ Bild ↔ Bedeutung verbinden.',t:'Training ★: Wörter erkennen',
 was:'Wörter und Bedeutungen verbinden.',schritte:['Lesen.','Bedeutung suchen.','Antippen.'],
 bsp:[['toujours','immer'],['maintenant','jetzt'],['après','nach']],merk:'Erst sicher erkennen, dann schreiben.',fallen:['toujours (immer) ≠ maintenant (jetzt).'],check:['Lesen.','Wählen.','Prüfen.']},
uebersetzen:{rule:'Übersetzen: Nomen mit Artikel · Akzente und Apostroph mitschreiben.',t:'Übersetzen: hin und zurück',
 was:'Du übersetzt Wörter und Sätze in beide Richtungen.',warum:'Genau so kommt es in der Probearbeit.',
 schritte:['Wort im Kopf finden.','Artikel dazu (le / la / les).','Akzente und ’ prüfen.'],
 bsp:[['die Hausaufgaben','les devoirs'],['Einverstanden!','D’accord!'],['Was ist los?','Qu’est-ce qu’il y a?']],
 merk:'Artikel + Akzente + Apostroph',fallen:['rever ✗ → r<b>ê</b>ver.'],check:['Wort.','Artikel.','Akzente.']},
verben:{rule:'elle Stamm-e · tu Stamm-es · je Stamm-e (j’ vor Vokal).',t:'Verbformen: elle, tu, je',
 was:'Du schreibst die Verbformen selbst.',warum:'Die Endung hört man nicht – man muss sie wissen.',
 schritte:['Wer? (elle, tu, je)','Stamm bilden.','Endung -e oder -es.'],
 bsp:[['elle cherche','sie sucht'],['tu chattes','du chattest'],['je travaille','ich lerne']],
 merk:'tu → -es',fallen:['tu chatte ✗ → tu chatt<b>es</b>.'],check:['Wer?','Stamm.','Endung.']},
lueckendialog:{rule:'Lückendialog: Wer spricht mit wem? Frage oder Antwort? Welche Verbform?',t:'Lückendialoge',
 was:'Ganze Gespräche ergänzen.',warum:'So sieht der Lückendialog in der Probearbeit aus.',
 schritte:['Ganzen Dialog lesen.','Bei jeder Lücke: Was fehlt?','Ergänzen und prüfen.'],
 bsp:[['Tu joues avec moi? – Pas maintenant.','Spielst du mit mir? – Nicht jetzt.'],['Une partie de cartes? – D’accord!','Eine Runde Karten? – Einverstanden!']],
 merk:'Freund → te · Erwachsene → vous',fallen:['Zu Madame Fournier: s’il <b>vous</b> plaît.'],check:['Lesen.','Ergänzen.','Prüfen.']},
hoeren:{rule:'Genau hinhören: copain [ɛ̃] / copine [in] · -e und -es sind stumm · ill = [j].',t:'Hören & Aussprache',
 was:'Hören, verstehen und nachsprechen.',warum:'Manche Wörter klingen fast gleich.',
 schritte:['Anhören.','Auf den Unterschied achten.','Laut nachsprechen.'],
 bsp:[['le copain','[kɔpɛ̃]'],['la copine','[kɔpin]'],['je travaille','[tʁavaj]']],
 merk:'Hören → nachsprechen → schreiben',fallen:['tu chantes klingt wie elle chante – schreiben mit -es!'],check:['Hören.','Wählen.','Schreiben.']}
});
(function(){const V=window.V;
/* Bildliche Erklärungen (Story-Cards) */
H.patchIntro({
_lesson:{tab:'',vis:'<div class="aset">'+V.who(['Clara','Noah','Jade'])+'</div>'+V.train('Elle/p|rentre/v|à la maison./r'),
 was:'Nach der Schule: nach Hause gehen, lernen, singen, spielen …',
 warum:'Diese Besonderheiten kommen in der Probearbeit.',
 schritte:[[V.lego('chant','e',{mute:1}),'Verben mit elle / tu / je'],[V.b('le copain','r')+' '+V.b('la copine','r'),'Wörter mit Trick'],['<span class="big-ic">💬</span>','Sätze für Gespräche']],
 merk:'elle -e · tu -es · je -e',
 fallen:[['tu joue','tu joues','🫵 tu → <b>-es</b>.'],['le devoir','les devoirs','📝 immer Plural.']]},
'er-verben':{h:'🧩 Verben: <b>elle</b> · <b>tu</b> · <b>je</b>',
 vis:'<div class="lgrid">'+[['elle','chant','e'],['tu','jou','es'],['je','travaill','e']].map(p=>'<div class="lg-r">'+V.b(p[0],'p')+V.lego(p[1],p[2],{mute:1})+spk(p[0]+' '+p[1]+p[2],'','mini')+'</div>').join('')+'</div>',
 was:'Neue -er-Verben – gleicher Bauplan wie <b>regarder</b>: Stamm + Endung.',
 warumVis:'<div class="aset">'+V.lego('regard','e',{mute:1})+' <span class="big-ic">=</span> '+V.lego('chant','e',{mute:1})+'</div>',
 warum:'Kennst du schon: elle regarde → elle chante.',
 schritte:[[V.lego('jou','er',{ear:false}),'-er weg → Stamm'],[V.b('tu','p'),'Wer?'],[V.lego('jou','es',{mute:1}),'Endung dran']],
 merk:'elle -e · tu -es · je -e',
 fallen:[['tu joue','tu joues','🫵 tu → <b>-es</b>.'],['je travail','je travaille','🙋 je → Stamm travaill + <b>e</b>.'],['je écoute','j’écoute','Vokal → <b>j’</b>.']]},
woerter:{h:'👦👧 <b>le copain</b> · <b>la copine</b>',
 vis:'<div class="aset">'+V.who('Karim')+V.b('le copain','r',{lbl:'Junge'})+'</div><div class="aset">'+V.who('Jade')+V.b('la copine','r',{lbl:'Mädchen'})+'</div>',
 was:'Junge → <b>le copain</b>, Mädchen → <b>la copine</b>.',
 warum:'Wie l’ami / l’amie: das Wort passt sich an.',
 schritte:[['<span class="big-ic">👦</span>','le copain'],['<span class="big-ic">👧</span>','la copine']],
 fallen:[['Clara, le copain de Jade','Clara, la copine de Jade','👧 Mädchen → <b>la copine</b>.']],
 parts:[
 {h:'📝 <b>les devoirs</b> – immer Plural',vis:'<div class="aset"><span class="big-ic">📝📝📝</span>'+V.b('les devoirs','r')+'</div>',
  was:'<b>les devoirs</b> = die Hausaufgaben – mit <b>les</b> und <b>s</b>.',
  schritte:[[V.b('les','r'),'Artikel les'],[V.b('devoirs','r'),'mit s']],
  fallen:[['le devoir','les devoirs','📝 Hausaufgaben → Plural.']]},
 {h:'🏠 <b>rentrer à la maison</b>',vis:V.train('Noah/s|rentre/v|à la maison./r'),
  was:'<b>rentrer à la maison</b> = nach Hause gehen.',
  schritte:[[V.b('rentrer','v'),'zurückgehen'],[V.b('à','r'),'nach'],[V.b('la maison','r'),'Haus']],
  fallen:[['Il rentre la maison.','Il rentre à la maison.','🏠 das <b>à</b> gehört dazu.']]}]},
bitte:{h:'🙏 <b>s’il te plaît</b> · <b>s’il vous plaît</b>',
 vis:'<div class="aset">'+V.who('Noah')+V.b('s’il te plaît','v',{lbl:'Freund · tu'})+'</div><div class="aset">'+V.who('Fournier')+V.b('s’il vous plaît','v',{lbl:'Erwachsene · vous'})+'</div>',
 was:'Zwei Mal „bitte“: zu Freunden <b>te</b>, zu Erwachsenen <b>vous</b>.',
 warum:'Wie tu und vous.',
 schritte:[['<span class="big-ic">🧒</span>','Freund → s’il <b>te</b> plaît'],['<span class="big-ic">👩‍🏫</span>','Erwachsene, mehrere → s’il <b>vous</b> plaît'],['<span class="big-ic">🤝</span>','Merci! · D’accord!']],
 fallen:[['Madame Fournier, s’il te plaît.','Madame Fournier, s’il vous plaît.','👩‍🏫 Lehrerin → <b>vous</b>.']]},
szenen:{h:'💬 Kleine Szenen',
 vis:'<div class="aset">'+V.who('Théo')+V.b('Qu’est-ce qu’il y a?','v',{icon:'😠',lbl:'Was ist los?'})+'</div><div class="aset">'+V.who('Clara')+V.b('Qu’est-ce que tu fais?','v',{icon:'❓',lbl:'Was machst du?'})+'</div>',
 was:'Feste Sätze für Gespräche – lern sie als Ganzes.',
 schritte:[['<span class="big-ic">😠</span>','Qu’est-ce qu’il y a? = Was ist los?'],['<span class="big-ic">❓</span>','Qu’est-ce que tu fais? = Was machst du?'],['<span class="big-ic">⏳</span>','Pas maintenant. = Nicht jetzt.'],['<span class="big-ic">😤</span>','Tu m’énerves. = Du nervst.']],
 fallen:[['Was machst du? → Qu’est-ce qu’il y a?','Qu’est-ce que tu fais?','❓ machen = <b>fais</b>.']]},
verben:{vis:V.train('Tu/p|chattes/v|avec Jade?/r'),was:'Verbformen selbst schreiben.',schritte:[[V.b('tu','p'),'Wer?'],[V.lego('chatt','es',{mute:1}),'Stamm + Endung']],fallen:[['tu chatte','tu chattes','🫵 tu → -es.']]},
hoeren:{vis:'<div class="aset">'+V.b('copain','r',{lbl:'[kɔpɛ̃]'})+V.b('copine','r',{lbl:'[kɔpin]'})+'</div>',was:'Hören und nachsprechen.',schritte:[['<span class="big-ic">🔊</span>','anhören'],['<span class="big-ic">🗣️</span>','nachsprechen']],fallen:[['tu chante','tu chantes','klingt gleich – schreib -es.']]}
});
})();

})();
window.HUBCAP("unite2-volet3");
/* >>> Wochenend-Training 28.11.2026 */
(function(){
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
 det('Finde die Fehler im Dialog.','Salut! Je [m’apelle|m’appelle] Arjen. Et toi, comment tu [t’appelle|t’appelles]? – Je m’appelle Yann. Tu es nouveau?','Je m’appelle (pp, ll) · tu t’appelles (mit -s).'),
 det('Finde die Fehler. (Arjen ist ein Junge.)','Oui, je suis [nouvelle|nouveau]. Je suis [à la maison|de Kaiserslautern]. Je suis en sixième D.','Junge → nouveau · Woher? → je suis de + Ort.'),
 det('Finde die Fehler.','Regarde! [Ils sont|Ce sont] [le surveillant|les surveillants]. C’est la récré. À plus!','Das sind … (mehrere) → Ce sont les surveillants.'),
 det('Finde die Fehler.','Voilà Flore. C’est [l’ami|l’amie] de Francine. [Il|Elle] est en sixième B.','Flore ist ein Mädchen → l’amie · elle.'),
 det('Finde die Fehler.','Voilà madame Leroc et madame Marty. [Ils|Elles] sont dans la cour. Ce sont les [surveillants|surveillantes].','Zwei Frauen → elles · les surveillantes.'),
 wr('Verbessere den Satz: «Je suis dans la sixième D.»',['Je suis en sixième D.'],'Klassenstufe → <b>en</b> sixième D.',{lv:2}),
 wr('Verbessere den Satz: «Clement est l’ami de Yann.»',['Clément est l’ami de Yann.'],'<b>Clément</b> schreibt man mit é.',{lv:2}),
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


})();
window.HUBCAP("kennenlernen");
(function(){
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


})();
window.HUBCAP("etre-pronoms");
(function(){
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


})();
window.HUBCAP("artikel-plural");
(function(){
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
html:tip('Wie im Buch (Unité 3, Volet 1, Aufgabe 1): Ordne die Buchstaben und schreibe das Wort <b>mit</b> bestimmtem Artikel. Die Akzente zählen mit!','🔤'),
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
buchstaben:{rule:'Buchstaben ordnen + Artikel: èrme → la mère',t:'Buchstabensalat',was:'Wie im Buch.',schritte:['Buchstaben ordnen.','Artikel dazu.','Akzente prüfen.'],merk:'Akzente zählen!'},
memory:{rule:'Paare finden: Französisch ↔ Deutsch',t:'Memory',was:'Memory mit Familien- und Schulwörtern.',schritte:['Karten aufdecken.','Paare finden.'],merk:'Wenige Züge = viele Punkte.'},
stammbaum:{rule:'Stammbaum: mon/ma (Arjen spricht) · son/sa (Léa spricht über Arjen)',t:'Stammbaum',was:'Beschrifte die Stammbäume.',schritte:['Wort antippen.','Person antippen.','Prüfen.'],merk:'mon arrière-grand-mère'},
fehler:{rule:'Nicht verwechseln: sœur/fille · fils/fille · cour/récré · cousin/cousine',t:'Fehlerdetektiv',was:'Verwechselte Wörter finden.',schritte:['Lesen.','Fehler antippen.'],merk:'Schwester = la sœur'}
});
(function(){const V=window.V;
window.HERO=window.HERO||{};window.HERO.famille='<div style="font-size:2.4rem;text-align:center">👵👴 👨👩 🧒👧</div>';
})();
window.WO&&window.WO.fix();


})();
window.HUBCAP("famille");
(function(){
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


})();
window.HUBCAP("possessifs");
(function(){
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


})();
window.HUBCAP("ka-format");
/* <<< Wochenend-Training */
(function(){var W=window,ALL=[],TR={};W.HUB_WRITERS={};W.HUB_ORDER.forEach(function(slug){var h=W.HUBL[slug];Object.assign(TR,h.TR);Object.assign(W.HUB_WRITERS,h.WR);
 var tag=function(e){e._slug=slug;e._L=h.L;if(e.ref)e.ref=slug+':'+e.ref;};
 h.C.forEach(function(c){c.lid=c.id;c.id=slug+':'+c.id;c.slug=slug;c.c=c.c||h.L.color;c.ex.forEach(tag);ALL.push(c);});
 h.T.forEach(tag);ALL.push({id:slug+':test',lid:'test',slug:slug,title:'Abschlusstest · '+h.L.title,icon:'🏆',c:'#c8102e',lv:3,extra:true,noTest:true,take:0,ex:h.T});});
 W.LESSON={slug:'training',title:'Training',fr:'',icon:'🎯',color:'#1e3a8a',merk:'',intro:''};W.CHAPTERS=ALL;W.TRACKS=TR;W.TEST_EX=[];})();
