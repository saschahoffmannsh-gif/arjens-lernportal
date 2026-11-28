/* ===================== WOCHENEND-TRAINING Unité 1–3 (28.11.2026) – gemeinsame Bausteine =====================
   Wird von den neuen Lektionen (kennenlernen, etre-pronoms, artikel-plural, possessifs, famille, ka-format)
   und der Trainings-Seite (Mini-Probearbeit) geladen – nach kit.js / vis.js, vor data.js.
   1) Figuren aus dem Buch (Yann, Clément, Nora …) als Avatare/Stimmen
   2) WO.dx – erkennt Arjens typische Fehler und erklärt sie kindgerecht
   3) WO.fix – Akzente zählen als Fehler (strict), „oe“ statt „œ“ wird akzeptiert
   4) Mini-Spiele (Zeitrennen, Memory, Stammbaum, Chat) in den Kapiteln: <div class="wg" data-wg="id"></div> */
(function(W){
'use strict';
const C=W.CHARS||{},N=W.NAMES||{};
/* 1 · Figuren: Namen aus dem Buch bekommen eine vorhandene Figur */
const AL={Yann:'Karim',Clément:'Noah',Valentine:'Clara',Nora:'Jade',Flore:'Samira',Arjen:'Léo',Lepage:'Martel',Martin:'Fournier',Pascal:'Lucas',Sonia:'Yasmine',Barbara:'Samira',Marie:'Clara',Simon:'Théo',Lukas:'Noah',Léa:'Yasmine',Hugo:'Théo',Inès:'Jade',Malik:'Karim',Mia:'Clara',Tim:'Lucas'};
Object.entries(AL).forEach(([n,a])=>{if(!C[n]&&C[a])C[n]=C[a];});
Object.assign(N,{Lepage:'M. Lepage',Martin:'Mme Martin'});
const DN=W.DN||(s=>String(s).toLowerCase());
const n0=s=>DN(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe');
const has=(s,re)=>re.test(' '+s+' ');
/* 2 · Fehler-Erkenner (Arjens Stolpersteine) */
function dx(raw,r){const out=[];const add=(t,m)=>{if(!out.some(x=>x.t===t))out.push({t,m});};
 const g=n0(raw),s=n0(W.strip?W.strip(String(r.sol||'')):r.sol||'');if(!g||g===s)return out;
 // nouveau / nouvelle
 if(has(s,/ nouveau /)&&has(g,/ nouvelle /))add('👦 Es geht um einen <b>Jungen</b> → <b>nouveau</b>. <i>nouvelle</i> sagt man nur zu einem Mädchen.','Junge → nouveau · Mädchen → nouvelle');
 if(has(s,/ nouvelle /)&&has(g,/ nouveau /))add('👧 Es geht um ein <b>Mädchen</b> → <b>nouvelle</b> (mit -lle).','Junge → nouveau · Mädchen → nouvelle');
 if(has(g,/ nouvaux | nouvau | nouveaux /)&&has(s,/ nouveau /))add('Schreibweise: <b>nouveau</b> – n-o-u-v-<b>eau</b>.','nouveau: -eau am Ende');
 // il / elle · ils / elles
 if(has(s,/ elles /)&&has(g,/ ils /)&&!has(s,/ ils /))add('👩👩 Nur <b>Frauen oder Mädchen</b> → <b>elles</b>. <i>ils</i> nur, wenn mindestens ein Junge / Mann dabei ist.','nur Mädchen/Frauen → elles · ein Junge dabei → ils');
 if(has(s,/ ils /)&&has(g,/ elles /)&&!has(s,/ elles /))add('👦 Mindestens ein <b>Junge / Mann</b> ist dabei → <b>ils</b>.','ein Junge reicht → ils');
 if(has(s,/ elle /)&&has(g,/ il /)&&!has(s,/ il /))add('👧 Ein <b>Mädchen</b> oder eine <b>Frau</b> → <b>elle</b> (nicht il).','Mädchen/Frau → elle · Junge/Mann → il');
 if(has(s,/ il /)&&has(g,/ elle /)&&!has(s,/ elle /))add('👦 Ein <b>Junge</b> oder <b>Mann</b> → <b>il</b>.','Junge/Mann → il · Mädchen/Frau → elle');
 // l’ami / l’amie
 if(has(s,/ l'amie /)&&has(g,/ l'ami | ami /)&&!has(g,/ amie /))add('👧 Eine <b>Freundin</b> → <b>l’amie</b> (mit -e). Man hört es nicht – aber man schreibt es!','Freund → l’ami · Freundin → l’amie');
 if(has(s,/ l'ami /)&&has(g,/ l'amie /))add('👦 Ein <b>Freund</b> (Junge) → <b>l’ami</b> – ohne -e.','Freund → l’ami · Freundin → l’amie');
 // c’est / ce sont
 if(has(s,/ ce sont /)&&!has(g,/ ce sont /)&&has(g,/ (ils|elles) sont | c'est | ces sont | se sont /))add('👥 „Das sind …“ heißt <b>Ce sont</b> + les … (Plural). <i>Ils sont</i> heißt „sie sind“ – danach kommt kein le / la / les.','Das ist … → C’est … · Das sind … → Ce sont les …');
 if(has(s,/ c'est /)&&!has(g,/ c'est /)&&has(g,/ (il|elle) est (le|la|l')| ce sont /))add('👤 „Das ist …“ (eine Person / Sache) → <b>C’est</b> + Name oder le / la / l’ …','Das ist … → C’est … · Das sind … → Ce sont …');
 if(has(s,/ les surveillant(e)?s /)&&has(g,/ (le|la|les) surveillant(e)? /))add('👥 Mehrere → <b>les surveillant<u>s</u></b> – Plural mit <b>-s</b>.','Plural: les + Nomen mit -s');
 // mon vor Vokal
 const VOW="(a|e|i|o|u|h)";
 if(new RegExp(" ma "+VOW).test(' '+g+' ')&&new RegExp(" mon "+VOW).test(' '+s+' '))add('Vor einem <b>Vokal</b> (a, e, i, o, u) wird <b>ma → mon</b> – auch bei weiblichen Nomen: <b>mon</b> amie, <b>mon</b> arrière-grand-mère. Sonst stolpert man: „ma‿amie“.','ma / ta / sa + Vokal → mon / ton / son');
 if(new RegExp(" ta "+VOW).test(' '+g+' ')&&new RegExp(" ton "+VOW).test(' '+s+' '))add('Vor einem <b>Vokal</b> wird <b>ta → ton</b>: <b>ton</b> amie, <b>ton</b> école.','ma / ta / sa + Vokal → mon / ton / son');
 if(new RegExp(" sa "+VOW).test(' '+g+' ')&&new RegExp(" son "+VOW).test(' '+s+' '))add('Vor einem <b>Vokal</b> wird <b>sa → son</b>: <b>son</b> amie, <b>son</b> arrière-grand-mère.','ma / ta / sa + Vokal → mon / ton / son');
 // Possessivbegleiter
 const PS=/ (mon|ma|mes|ton|ta|tes|son|sa|ses) /;
 if(has(s,PS)&&!has(g,PS))add('Da fehlt der <b>Begleiter</b>! „mein / dein / sein / ihr“ musst du mitübersetzen: <b>mon, ma, mes · ton, ta, tes · son, sa, ses</b>.','Begleiter nie weglassen: ihre Mutter → sa mère');
 else{const sp=(' '+s+' ').match(PS),gp=(' '+g+' ').match(PS);
  if(sp&&gp&&sp[1]!==gp[1]){const P={mon:1,ma:1,mes:1,ton:2,ta:2,tes:2,son:3,sa:3,ses:3};const who=['','mein (ich)','dein (du)','sein / ihr (er, sie)'];
   if(P[sp[1]]!==P[gp[1]])add(`Falsche Person: <b>${sp[1]}</b> gehört zu „${who[P[sp[1]]]}“ – <i>${gp[1]}</i> gehört zu „${who[P[gp[1]]]}“.`,'mon/ma/mes = mein · ton/ta/tes = dein · son/sa/ses = sein / ihr');
   else if(/s$/.test(sp[1]))add(`Das Nomen steht im <b>Plural</b> → <b>${sp[1]}</b>.`,'Plural → mes / tes / ses');
   else if(/^(mon|ton|son)$/.test(sp[1]))add(`Der Begleiter richtet sich nach dem <b>Nomen</b>, nicht nach dem Besitzer. Das Nomen ist <b>männlich</b> (oder fängt mit Vokal an) → <b>${sp[1]}</b>. Im Deutschen „sein“ oder „ihr“ – im Französischen beides <b>${sp[1]}</b>.`,'son oncle = sein / ihr Onkel · sa mère = seine / ihre Mutter');
   else add(`Das Nomen ist <b>weiblich</b> → <b>${sp[1]}</b>. Es ist egal, ob der Besitzer ein Junge oder ein Mädchen ist!`,'son oncle = sein / ihr Onkel · sa mère = seine / ihre Mutter');}}
 // Familienwörter verwechselt
 const FW=[['soeur','fille','„Schwester“ = <b>la sœur</b>. <i>la fille</i> heißt „Tochter“ oder „Mädchen“.'],['fille','soeur','„Tochter“ = <b>la fille</b>, „Schwester“ = la sœur.'],['fils','fille','„Sohn“ = <b>le fils</b>, „Tochter“ = la fille.'],['oncle','tante','„Onkel“ = <b>l’oncle</b> (m.), „Tante“ = la tante.'],['tante','oncle','„Tante“ = <b>la tante</b>, „Onkel“ = l’oncle.'],['cousine','cousin','Eine <b>Cousine</b> (Mädchen) → <b>la cousine</b> mit -e.'],['cousin','cousine','Ein <b>Cousin</b> (Junge) → <b>le cousin</b> – ohne -e.'],['grand-pere','grand-mere','Opa = <b>le grand-père</b>, Oma = la grand-mère.'],['grand-mere','grand-pere','Oma = <b>la grand-mère</b>, Opa = le grand-père.'],['pere','mere','Vater = <b>le père</b>, Mutter = la mère.'],['mere','pere','Mutter = <b>la mère</b>, Vater = le père.']];
 FW.forEach(([a,b,t])=>{if(has(s,new RegExp(' '+a+' '))&&!has(g,new RegExp(' '+a+' '))&&has(g,new RegExp(' '+b+' ')))add(t,'Familienwörter immer mit Artikel lernen');});
 // Herkunft
 if(has(s,/ je suis de /)&&has(g,/ a la maison | de la maison | a kaiserslautern | j'habite /)&&!has(g,/ je suis de /))add('📍 <b>Woher</b> kommst du? → <b>Je suis de</b> + Stadt: Je suis de Kaiserslautern. (<i>à la maison</i> heißt „zu Hause“.)','Herkunft: Je suis de + Ort');
 if(has(s,/ suis de | es de | est de | sont de /)&&has(g,/ (suis|es|est|sont) (a|en|du) /)&&!has(g,/ (suis|es|est|sont) de /))add('📍 Herkunft = <b>être de</b> + Ort: Il est <b>de</b> Berlin.','Herkunft: être de + Ort');
 // Klasse
 if(has(s,/ en (sixieme|cinquieme) /)&&has(g,/ dans la (classe de )?(sixieme|cinquieme) /))add('🏫 Klassenstufe → <b>en</b> sixième / <b>en</b> cinquième (ohne Artikel). „la classe de …“ nur mit einer Person: la classe de madame Martin.','in der 6A = en sixième A');
 // Comment tu t’appelles?
 if(has(s,/ t'appelles /)&&has(g,/ t'?appele?s? | tu appelles | t'appelle /)&&!has(g,/ t'appelles /))add('Wie heißt du? → <b>Comment tu t’appelles?</b> – mit <b>t’</b>, <b>pp</b>, <b>ll</b> und <b>-es</b> am Ende (tu → -es).','tu t’appelles · je m’appelle');
 if(has(s,/ m'appelle /)&&has(g,/ m'?apelle | m'appele | m appelle | je appelle /)&&!has(g,/ m'appelle /))add('Ich heiße … → <b>Je m’appelle</b> – mit <b>m’</b>, <b>pp</b> und <b>ll</b>.','je m’appelle · tu t’appelles');
 // à plus
 if(has(s,/ a plus /)&&has(g,/ plus /)&&!has(g,/ a plus /))add('Bis später → <b>À plus!</b> (mit à).','À plus! = Bis später!');
 return out;}
/* 3 · Aufgaben vorbereiten: Akzente zählen (strict), oe statt œ erlaubt, Fehler-Erkenner anhängen */
const oe=a=>[].concat(a).flatMap(x=>typeof x==='string'&&/œ/.test(x)?[x,x.replace(/œ/g,'oe')]:[x]);
function prep(e){if(e.type==='write'){e.strict=e.strict!==false;e.ans=oe(e.ans);}
 if(e.type==='gapw'){e.strict=e.strict!==false;e.ans=e.ans.map(oe);}
 if(e.type==='order'&&e.alts)e.alts=oe(e.alts);
 if(!e.dx)e.dx=dx;return e;}
function fix(){(W.CHAPTERS||[]).forEach(c=>c.ex.forEach(prep));(W.TEST_EX||[]).forEach(prep);}
W.WO={dx,fix,prep,n0};
/* Akzent-Knöpfe mit œ (nur auf den Lektionsseiten; Trainings-Seite behält ihre Knöpfe) */
if(typeof document!=='undefined'&&!(document.body&&document.body.classList.contains('hub')))W.LANG=Object.assign({acc:['é','è','ê','à','ç','œ','’']},W.LANG||{});
})(window);
/* Direktlink aus der Mini-Probearbeit (#k=test) → Lektions-Startseite statt leerem Kapitel */
(function(){try{if(typeof location!=='undefined'&&location.hash==='#k=test'&&!(document.body&&document.body.classList.contains('hub')))history.replaceState(null,'',location.pathname+location.search);}catch(e){}})();
