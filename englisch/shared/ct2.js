/* ===================== ENGLISCH · CLASS TEST 2 (29.11.2026) – gemeinsame Bausteine =====================
   Geladen von den Lektionen ct2-* und der Trainings-Seite – nach gram.js, vor data.js.
   1) Figuren aus dem Buch (Ty, Lily, Ruby, Karam, Ryan, Mr Eaton, Mrs Kwan …) als Avatare
   2) IRR – unregelmäßige Verben (Grundform · simple past · Deutsch)
   3) Fehler-Erkenner für simple past, Fragen, simple present / progressive, Steigerung, than/then
      (danach die vorhandene going-to-Diagnose aus gram.js)
   4) Antwort-Varianten: Kurz- und Langformen (didn’t / did not …) werden automatisch akzeptiert */
(function(W){
'use strict';
const C=W.CHARS||{},NM=W.NAMES||{},V=W.V,strip=W.strip;
/* 1 · Figuren */
const AL={Ty:'Noah',Karam:'Karim',Ryan:'Lucas',Eaton:'Martel',Kwan:'Fournier',Ava:'Jade',Josh:'Léo',Guide:'Martel',Olivia:'Samira',Grandpa:'Martel',Lily:'Clara',Ruby:'Yasmine',Arjen:'Théo'};
Object.entries(AL).forEach(([k,v])=>{if(!C[k]&&C[v])C[k]=C[v];});
Object.assign(NM,{Eaton:'Mr Eaton',Kwan:'Mrs Kwan',Guide:'Tour guide'});
const PO=W.PICOF;const NAMES2=['Ty','Karam','Ryan','Ava','Josh','Olivia','Lily','Ruby'];
W.PICOF=(t,who)=>{if(who&&C[who])return V.who(who);const s=strip(String(t));const n=NAMES2.filter(x=>new RegExp('\\b'+x+'\\b').test(s));if(/\bMr Eaton\b/.test(s))n.unshift('Eaton');if(/\bMrs Kwan\b/.test(s))n.unshift('Kwan');
 if(n.length)return V.who(n.slice(0,2));return PO?PO(t,who):'';};
/* 2 · Unregelmäßige Verben */
const IRR=[['be','was / were','sein'],['become','became','werden'],['begin','began','beginnen'],['break','broke','(zer)brechen'],['bring','brought','(mit)bringen'],['build','built','bauen'],['buy','bought','kaufen'],['catch','caught','fangen'],['choose','chose','wählen'],['come','came','kommen'],['cost','cost','kosten'],['cut','cut','schneiden'],['do','did','tun, machen'],['drink','drank','trinken'],['drive','drove','fahren'],['eat','ate','essen'],['fall','fell','fallen'],['feel','felt','(sich) fühlen'],['find','found','finden'],['fly','flew','fliegen'],['forget','forgot','vergessen'],['get','got','bekommen'],['give','gave','geben'],['go','went','gehen, fahren'],['have','had','haben'],['hear','heard','hören'],['hit','hit','schlagen'],['hurt','hurt','verletzen'],['know','knew','wissen, kennen'],['leave','left','verlassen, abfahren'],['lose','lost','verlieren'],['make','made','machen'],['meet','met','treffen'],['pay','paid','bezahlen'],['put','put','legen, stellen'],['read','read','lesen'],['ride','rode','reiten, (Rad) fahren'],['run','ran','rennen'],['say','said','sagen'],['see','saw','sehen'],['sell','sold','verkaufen'],['send','sent','schicken'],['sing','sang','singen'],['sit','sat','sitzen'],['sleep','slept','schlafen'],['speak','spoke','sprechen'],['spend','spent','verbringen, ausgeben'],['stand','stood','stehen'],['swim','swam','schwimmen'],['take','took','nehmen'],['teach','taught','unterrichten'],['tell','told','erzählen'],['think','thought','denken'],['throw','threw','werfen'],['understand','understood','verstehen'],['wake','woke','aufwachen'],['wear','wore','tragen (Kleidung)'],['win','won','gewinnen'],['write','wrote','schreiben']];
const P2B={},B2P={};IRR.forEach(([b,p])=>{p.split(' / ').forEach(x=>{P2B[x]=b;});B2P[b]=p.split(' / ');});
/* 3 · Fehler-Erkenner */
const N=W.ENX?W.ENX.N:(s=>strip(String(s)).toLowerCase());
const EXP=s=>(W.ENX?W.ENX.EXP(s):N(s)).replace(/\bdidn't\b/g,'did not').replace(/\bwasn't\b/g,'was not').replace(/\bweren't\b/g,'were not').replace(/\bhasn't\b/g,'has not').replace(/\bhaven't\b/g,'have not');
const D=(t,m)=>({t,m});
const SING=/\b(i|he|she|it)\b/,PLUR=/\b(we|you|they)\b/;
const REGSTEM=w=>{if(!/ed$/.test(w))return null;const c=[];c.push(w.slice(0,-2));c.push(w.slice(0,-1));if(/([bcdfghjklmnpqrstvwxz])\1ed$/.test(w))c.push(w.slice(0,-3));if(/ied$/.test(w))c.push(w.slice(0,-3)+'y');return c;};
const ADJ1=['big','hot','fat','sad','wet','thin','small','tall','old','young','long','short','fast','slow','cold','warm','high','low','nice','large','safe','late','cheap','new','great','clean','dark','loud','quiet','rich','poor','strong','kind','cool','close','wide','hard','near','smart','bright','fine'];
function dx(wrong,right){const w=EXP(wrong),r=EXP(right);if(!w||w===r)return [];const out=[];const add=(t,m)=>{if(!out.some(x=>x.t===t))out.push(D(t,m));};
 const wt=w.split(' '),rt=r.split(' ');const ws=new Set(wt),rs=new Set(rt);const wo=wt.filter(x=>!rs.has(x)),ro=rt.filter(x=>!ws.has(x));
 const hasDid=/\bdid\b/.test(w),rDid=/\bdid\b/.test(r);
 /* a · did + Vergangenheitsform */
 if(hasDid)wo.forEach(x=>{const b=P2B[x]||(REGSTEM(x)||[]).find(s=>rs.has(s));if(b&&rs.has(b))add(`🧱 Nach <b>did</b> / <b>didn’t</b> kommt die <b>Grundform</b>: did … <b>${b}</b> – nicht <s>${x}</s>. Das <b>did</b> zeigt schon, dass es Vergangenheit ist.`,'did / didn’t + Grundform: Did you go? · I didn’t go.');});
 /* b · Frage ohne did */
 if(rDid&&!hasDid&&!/^(who|what) /.test(w.replace(/^(yes|no) /,''))||(rDid&&!hasDid&&/^(where|when|why|how|what|who)\b/.test(r)&&/\b(did)\b/.test(r)&&!/\bdid\b/.test(w))){if(/^(did|where|when|why|what|who|how|which)\b/.test(r)&&!/^(was|were)\b/.test(w))add('❓ Im simple past brauchst du für die Frage <b>did</b>: <b>Did</b> you …? · Where <b>did</b> you …? – danach die Grundform.','Frage: (Fragewort +) did + Subjekt + Grundform …?');
  else if(/\bdid not\b/.test(r))add('🚫 Verneinung im simple past: <b>didn’t</b> (did not) + Grundform: I <b>didn’t go</b>.','didn’t + Grundform');}
 /* c · Subjektfrage mit did */
 if(/^(who|what) did /.test(w)&&/^(who|what) /.test(r)&&!rDid)add('🎯 Hier fragst du nach dem <b>Subjekt</b> (Wer? / Was?). Dann <b>kein did</b> – die Frage ist gebaut wie ein Aussagesatz: <b>Who told</b> Ty …? – <b>What happened</b>?','Subjektfrage: Who / What + Verb in der Vergangenheit (ohne did)');
 if(/^(who|what) /.test(r)&&rDid&&/^(who|what) (\w+ed|\w+)\b/.test(w)&&!hasDid&&P2B[wt[1]]===undefined&&!/ed$/.test(wt[1])){}/* nichts */
 if(/^(who|what) did /.test(r)&&/^(who|what) /.test(w)&&!hasDid)add('🎯 Hier fragst du nach dem <b>Objekt</b> (Wen? / Was?) – das Subjekt steht in der Frage. Dann brauchst du <b>did</b>: Who <b>did</b> Ty tell …? · What <b>did</b> your brother do?','Objektfrage: Who / What + did + Subjekt + Grundform');
 /* d · was / were in Fragen und Verneinung ohne did */
 if(/\bdid( not)? (be|was|were)\b/.test(w)||/\bdid (i|you|he|she|it|we|they|\w+) (be|was|were)\b/.test(w))add('🙅 Bei <b>was / were</b> brauchst du <b>kein did</b>: verneint <b>wasn’t / weren’t</b>, Frage <b>Was</b> he …? / <b>Were</b> they …?','was / were: wasn’t · weren’t · Was …? · Were …?');
 /* e · was ↔ were */
 if(wt.length===rt.length)for(let i=0;i<rt.length;i++){const a=wt[i],b=rt[i];if(a===b)continue;
  if((a==='was'&&b==='were')||(a==='were'&&b==='was')){add(b==='were'?`👥 <b>we / you / they</b> oder <b>mehrere</b> (z. B. <i>his friends</i>) → <b>were</b>.`:`👤 <b>I / he / she / it</b> oder <b>eine</b> Person / Sache → <b>was</b>.`,'I / he / she / it → was · we / you / they → were');}}
 /* f · unregelmäßig wie regelmäßig */
 wo.forEach(x=>{const st=REGSTEM(x);if(!st)return;const b=st.find(s=>B2P[s]);if(b&&B2P[b].some(p=>rs.has(p)))add(`📚 <b>${b}</b> ist <b>unregelmäßig</b>: ${b} – <b>${B2P[b].join(' / ')}</b> (nicht <s>${x}</s>). Unregelmäßige Verben musst du auswendig lernen.`,'unregelmäßige Verben: go – went · see – saw · take – took …');});
 /* g · Grundform statt simple past */
 if(!hasDid)wo.forEach(x=>{const ps=B2P[x];if(ps&&ps.some(p=>rs.has(p))&&!rDid)add(`⏪ Hier ist es <b>Vergangenheit</b> → simple past: ${x} – <b>${ps.find(p=>rs.has(p))}</b>.`,'Signalwörter yesterday · last … · … ago → simple past');
  else if(!ps){const y=ro.find(y=>y===x+'ed'||(/e$/.test(x)&&y===x+'d'));if(y&&!rDid)add(`⏪ Vergangenheit → regelmäßiges Verb + <b>-ed</b>: ${x} → <b>${y}</b>.`,'simple past: Grundform + -ed');}});
 /* h · Schreibregeln -ed */
 ro.forEach(y=>{if(!/ed$/.test(y))return;wo.forEach(x=>{
  if(/([bcdfghjklmnpqrstvwxz])\1ed$/.test(y)&&x===y.slice(0,-3)+'ed')add(`✌️ <b>Kurzer Vokal + ein Konsonant</b> am Ende → Konsonant <b>verdoppeln</b>: ${y.slice(0,-3)} → <b>${y}</b> (wie stop → stopped).`,'plan – planned · stop – stopped');
  if(/[^aeiou]ied$/.test(y)&&(x===y.slice(0,-3)+'yed'))add(`🔁 <b>Konsonant + y</b> → y wird zu <b>i</b>: ${y.slice(0,-3)}y → <b>${y}</b> (wie study → studied).`,'try – tried · study – studied');
  if(/[aeiou]yed$/.test(y)&&/ied$/.test(x)&&x.slice(0,2)===y.slice(0,2))add(`🔁 <b>Vokal + y</b> → einfach <b>-ed</b> anhängen: ${y.slice(0,-2)} → <b>${y}</b> (wie play → played).`,'play – played · stay – stayed');
  if(/[^e]ed$/.test(y)&&x===y.slice(0,-1)+'ed'&&/eed$/.test(x))add(`🤫 Endet das Verb auf <b>stummes -e</b>, hängst du nur <b>-d</b> an: ${y.slice(0,-1)} → <b>${y}</b>.`,'like – liked · love – loved');
 });});
 /* h2 · going to, don’t/doesn’t, Präposition, Kurzantwort */
 if(/\bgoing to \w+/.test(r)){const rv=r.match(/\bgoing to (\w+)/)[1];const wm=w.match(/\bgoing to (\w+)/);
  if(wm&&wm[1]!==rv&&(wm[1]===rv+'s'||wm[1]===rv+'es'||wm[1]===rv+'ed'||wm[1]===rv+'d'||wm[1]===rv+'ing'||P2B[wm[1]]===rv||wm[1]===rv.replace(/y$/,'ies'))){add(`🧱 Nach <b>going to</b> kommt immer die <b>Grundform</b>: going to <b>${rv}</b> – nicht <s>${wm[1]}</s>.`,'am / is / are + going to + Grundform');return out;}
  if(!/\bgoing to\b/.test(w)&&/\b(am|is|are|'m|'s|'re)( not)? going to\b/.test(r)){add('🗓️ Hier geht es um einen <b>Plan</b> oder etwas, das man <b>kommen sieht</b> (tomorrow, next week, tonight, Look at the clouds!) → <b>am / is / are + going to + Grundform</b>.','going to future: Plan / Anzeichen');return out;}}
 for(let i=0;i<Math.min(wt.length,rt.length)-1;i++){if(wt[i]==='do'&&rt[i]==='does'&&wt[i+1]===rt[i+1]){add('🐍 Bei <b>he / she / it</b> (oder einem Namen) heißt es <b>does / doesn’t</b> – nicht do / don’t.','he / she / it → does · doesn’t');break;}
  if(wt[i]==='does'&&rt[i]==='do'&&wt[i+1]===rt[i+1]){add('👥 Bei <b>I / you / we / they</b> (oder mehreren) heißt es <b>do / don’t</b> – does / doesn’t nur bei he / she / it.','I / you / we / they → do · don’t');break;}}
 if(/^(with|to|for|about|from|at|of|after|on) (who|whom|what|where)\b/.test(w)&&/^(who|what|where)\b/.test(r))add('🔗 Im Englischen bleibt die <b>Präposition beim Verb</b> und steht am <b>Ende</b> der Frage: Who did Ty <b>talk to</b>? · What did you <b>wait for</b>?','Verb + Präposition: Präposition ans Ende');
 if(/^(who|what) /.test(r)&&/ (to|for|about|from|at|of|after|on|like)$/.test(r)&&!/ (to|for|about|from|at|of|after|on|like)$/.test(w)&&!/^(with|to|for|about|from|at|of|after|on) /.test(w)&&rt.slice(0,-1).join(' ')===wt.join(' '))add(`🔗 Die <b>Präposition</b> fehlt am Ende: … <b>${rt[rt.length-1]}</b>?`,'Verb + Präposition: Präposition ans Ende');
 const SA=/^(yes|no) (i|you|he|she|it|we|they) (did|did not|was|was not|were|were not|am|am not|is|is not|are|are not|do|do not|does|does not)$/;
 if(SA.test(r)&&/^(yes|no)\b/.test(w)){const rm=r.match(SA),wm2=w.match(SA);
  if(wm2&&wm2[1]===rm[1]&&wm2[3]===rm[3]&&wm2[2]!==rm[2])add(`👤 Prüfe das <b>Pronomen</b>: In der Kurzantwort ersetzt du den Namen – Lily → <b>she</b>, Ty → <b>he</b>, the girls → <b>they</b>, you and Lily → <b>we</b>, it (eine Sache). Hier: <b>${rm[2]}</b>.`,'Kurzantwort: Pronomen statt Name');
  else if(wm2&&wm2[1]!==rm[1])add('↔️ Ja oder Nein? Lies noch einmal, ob die Antwort ✓ (Yes) oder ✗ (No) sein soll.','Yes, … / No, …');
  else add(`✋ Kurzantwort = <b>Yes / No + Pronomen + das Hilfsverb aus der Frage</b> (did, was, were, am, is, are, do, does). Das Vollverb wird nicht wiederholt: <b>${right.replace(/<[^>]+>/g,'')}</b>`,'Did you …? – Yes, I did. · Were you …? – No, I wasn’t.');}
 /* i · 3. Person -s */
 const PR3=/\b(he|she|it)\b/;
 ro.forEach(y=>{wo.forEach(x=>{if(y===x+'s'||y===x+'es'||(/ies$/.test(y)&&x===y.slice(0,-3)+'y')){if(!/\b(do|does|did|not)\b/.test(r))add(`🐍 <b>he / she / it</b> (oder ein Name) im simple present → Verb + <b>-s</b>: <b>${y}</b>. „He, she, it – das s muss mit!“`,'he / she / it → Verb + -s');}
  if(x===y+'s'||x===y+'es'||(/ies$/.test(x)&&y===x.slice(0,-3)+'y')){if(/\b(does|did|do) not\b|\b(does|did|do)\b/.test(r))add(`🧱 Nach <b>does / doesn’t / do / don’t</b> kommt die <b>Grundform</b> – ohne -s: <b>${y}</b>.`,'doesn’t + Grundform: She doesn’t like …');else add(`✋ Das <b>-s</b> gibt es nur bei he / she / it. Bei I / you / we / they: <b>${y}</b>.`,'I / you / we / they → ohne -s');}});});
 /* j · present progressive */
 const ing=x=>/ing$/.test(x)&&x.length>4;
 if(/\b(am|is|are) (not )?\w+ing\b/.test(r)&&!/\bgoing to\b/.test(r)){const ri=rt.find(x=>ing(x)&&!/^(going|thing|something|nothing|morning|evening)$/.test(x));
  if(ri&&ws.has(ri)&&!/\b(am|is|are) (not )?\w+ing\b/.test(w))add(`🎬 Present progressive braucht zwei Teile: <b>am / is / are</b> + Verb mit <b>-ing</b>: ${r.match(/\b(am|is|are) (not )?\w+ing\b/)[0]}.`,'am / is / are + -ing');
  else if(ri&&!ws.has(ri)){const bad=wo.find(x=>ing(x));if(bad){const b=ri;if(/([bcdfghjklmnpqrstvwxz])\1ing$/.test(b)&&bad===b.slice(0,-4)+'ing')add(`✌️ Kurzer Vokal + ein Konsonant → verdoppeln: <b>${b}</b> (run → running, swim → swimming).`,'run – running · swim – swimming · sit – sitting');
   else if(bad===b.slice(0,-3)+'eing')add(`🤫 Stummes -e fällt vor -ing weg: <b>${b}</b> (make → making, take → taking).`,'make – making · ride – riding');
   else if(/ying$/.test(b)&&bad===b.slice(0,-4)+'ieing')add('🔁 <b>-ie</b> wird vor -ing zu <b>-y</b>: lie → <b>lying</b>.','lie – lying');}
   else if(/\b(am|is|are)( not)? \w+\b/.test(w)&&wo.some(x=>x===ri.slice(0,-3)||x===ri.slice(0,-3)+'e'||x===ri.slice(0,-4)||x===ri.slice(0,-4)+'ie')){add(`🎬 Nach <b>am / is / are</b> kommt im present progressive das Verb mit <b>-ing</b>: <b>${ri}</b>.`,'am / is / are + -ing');}
   else if(wo.length){add('⏱️ Das passiert <b>gerade jetzt</b> (now, at the moment, Look!, Listen!) → <b>present progressive</b>: am / is / are + -ing.','Signalwörter now · at the moment · Look! → present progressive');}}}
 else if(!/\bing\b/.test(r)&&/\b(am|is|are) \w+ing\b/.test(w)&&!/\bgoing to\b/.test(w)&&!/\b(am|is|are) \w+ing\b/.test(r)){if(/\b(every|always|usually|often|never|sometimes|on (mondays|saturdays|sundays|fridays))\b/.test(r))add('🔁 Das ist eine <b>Gewohnheit</b> (every day, usually, often, always …) → <b>simple present</b>, nicht -ing.','Signalwörter every … · always · usually · often → simple present');
  else if(/\b(yesterday|last|ago|in \d{4})\b/.test(r))add('⏪ Das ist <b>vorbei</b> (yesterday, last …, … ago) → <b>simple past</b>.','Signalwörter yesterday · last … · … ago → simple past');}
 /* k · Steigerung */
 if(/\b(more|most) \w+(er|est)\b/.test(w)&&!/\b(more|most) \w+(er|est)\b/.test(r)){const m=w.match(/\b(more|most) (\w+(er|est))\b/);if(!/^(clever|tender|eager|bitter|proper|sober)$/.test(m[2]))add(`☝️ <b>Entweder</b> -er / -est <b>oder</b> more / most – nie beides: <s>${m[0]}</s> → <b>${m[2]}</b>.`,'big – bigger – the biggest · beautiful – more beautiful – the most beautiful');}
 ro.forEach(y=>{
  if(/er$|est$/.test(y)){const sup=/est$/.test(y);const base=y.replace(/(er|est)$/,'');
   wo.forEach(x=>{
    if(/([bcdfghjklmnpqrstvwxz])\1(er|est)$/.test(y)&&x===y.replace(/([bcdfghjklmnpqrstvwxz])\1(er|est)$/,'$1$2'))add(`✌️ <b>Kurzer Vokal + ein Konsonant</b> → Endkonsonant verdoppeln: <b>${y}</b> (big → bigger, hot → hotter).`,'big – bigger – the biggest');
    if(/i(er|est)$/.test(y)&&x===y.replace(/i(er|est)$/,'y$1'))add(`🔁 <b>Konsonant + y</b> → y wird zu <b>i</b>: <b>${y}</b> (easy → easier, funny → the funniest).`,'easy – easier – the easiest');
    if(/^shy(er|est)$/.test(y)&&/^shi(er|est)$/.test(x))add('⭐ Ausnahme: <b>shy – shyer – shyest</b> (das y bleibt).','Ausnahme: shy – shyer – shyest');
    if(x===base+'e'+(sup?'est':'er')||x===y.replace(/(er|est)$/,'e$1'))add(`🤫 <b>Stummes -e</b> fällt weg: <b>${y}</b> (nice → nicer, the nicest).`,'nice – nicer – the nicest');
   });
   if(/\b(more|most)\b/.test(w)&&!/\b(more|most)\b/.test(r))add(`📏 <b>Kurze</b> Adjektive (eine Silbe oder zwei Silben auf -y, -le, -ow, -er) steigerst du mit <b>-er / -est</b>: <b>${y}</b> – nicht mit more / most.`,'einsilbig / -y / -le / -ow / -er → -er / -est');}
 });
 if(/\b(more|most) \w+\b/.test(r)&&!/\b(more|most)\b/.test(w)&&/\w{4,}(er|est)\b/.test(w))add('📏 <b>Lange</b> Adjektive (zwei oder mehr Silben, z. B. beautiful, interesting, famous) → <b>more / most</b>: more beautiful, the most interesting.','lange Adjektive → more / most');
 if(/\b(gooder|goodest|more good|most good|badder|baddest|more bad|worser|worsest|bestest|more better|more worse)\b/.test(w))add('⚡ <b>Unregelmäßig</b>: good – <b>better</b> – <b>the best</b> · bad – <b>worse</b> – <b>the worst</b>. Diese Formen musst du auswendig lernen.','good – better – the best · bad – worse – the worst');
 if(ws.has('then')&&rs.has('than')&&!rs.has('then'))add('🔀 <b>than</b> = <b>als</b> (beim Vergleich: faster <b>than</b> you). <b>then</b> = <b>dann</b> (zeitlich: First … , then …).','than = als · then = dann');
 if(ws.has('than')&&rs.has('then')&&!rs.has('than'))add('🔀 <b>then</b> = <b>dann</b> (danach). <b>than</b> = als – nur beim Vergleich.','than = als · then = dann');
 if(/\bas \w+ than\b/.test(w)||(/\bas \w+ as\b/.test(r)&&/\b\w+er as\b/.test(w)))add('⚖️ <b>Gleich</b>: as + <b>Grundform</b> + as (as big as) · <b>Unterschied</b>: Komparativ + <b>than</b> (bigger than).','as big as · not as big as · bigger than');
 if(/\b\w+er as\b/.test(w)&&/\b\w+er than\b/.test(r))add('⚖️ Nach dem <b>Komparativ</b> (bigger, older, more interesting) kommt <b>than</b> (= als), nicht as.','Komparativ + than');
 if(/\bthe (\w+est|most \w+|best|worst)\b/.test(r)&&!/\bthe (\w+est|most|best|worst)\b/.test(w)&&/\b(\w+est|most|best|worst)\b/.test(w))add('👑 Vor dem <b>Superlativ</b> steht <b>the</b>: the biggest · the most famous · the best.','the + Superlativ');
 /* l · Signalwörter: Vergangenheit ↔ Gegenwart */
 if(!out.length&&/\b(yesterday|last|ago)\b/.test(r)&&wo.some(x=>B2P[x]||ro.includes(x+'ed')))add('⏪ <b>yesterday, last …, … ago</b> → das ist vorbei → <b>simple past</b>.','Signalwörter simple past');
 return out;}
const ENDX=W.diagnoseEN||W.diagnose;
W.diagnose=(a,b,ctx)=>{const c=ctx?String(strip(ctx)).replace(/\s+/g,' ').trim():'';let o=dx(a,b);if(!o.length&&c){o=dx(c+' '+a,c+' '+b);}if(o.length)return o;try{return ENDX?ENDX(a,b,ctx):[];}catch(e){return [];}};
/* 4 · Antwort-Varianten (Kurz- ↔ Langform) */
const PAIRS=[["didn’t","did not"],["wasn’t","was not"],["weren’t","were not"],["don’t","do not"],["doesn’t","does not"],["isn’t","is not"],["aren’t","are not"],["I’m","I am"],["you’re","you are"],["we’re","we are"],["they’re","they are"],["he’s","he is"],["she’s","she is"],["it’s","it is"],["You’re","You are"],["We’re","We are"],["They’re","They are"],["He’s","He is"],["She’s","She is"],["It’s","It is"],["can’t","cannot"],["What’s","What is"],["Where’s","Where is"],["That’s","That is"],["There’s","There is"],["let’s","let us"]];
function vars(a){if(typeof a!=='string')return [a];let out=[a];PAIRS.forEach(([s,l])=>{const re1=new RegExp(s.replace(/[’]/g,"[’']")+'(?![a-z])','g'),re2=new RegExp('\\b'+l+'\\b','g');
 out=out.flatMap(x=>{const r=[x];if(re1.test(x))r.push(x.replace(re1,l));re1.lastIndex=0;if(re2.test(x))r.push(x.replace(re2,s));re2.lastIndex=0;return r;});});return [...new Set(out)];}
W.CT2VARS=vars;
function prep(e){if(e.exact)return e;if(e.type==='write')e.ans=[...new Set(e.ans.flatMap(vars))];if(e.type==='gapw')e.ans=e.ans.map(a=>[...new Set([].concat(a).flatMap(vars))]);return e;}
function fix(){(W.CHAPTERS||[]).forEach(c=>c.ex.forEach(prep));(W.TEST_EX||[]).forEach(prep);}
/* Aufgaben-Helfer */
const TFN=['true','false','not in the text'];
const tfn=(q,rows,why,x={})=>Object.assign({type:'seg',q,opts:TFN,rows:rows.map(r=>[r[0],r[1]===true?'true':r[1]===false?'false':'not in the text',r[2]]),why,sub:x.sub||'<b>true</b> = stimmt · <b>false</b> = stimmt nicht · <b>not in the text</b> = steht nicht im Text'},x);
W.CT2={IRR,P2B,B2P,dx,fix,prep,vars,tfn,EXP};
})(window);
/* Direktlink aus der Probearbeit (#k=test) → Lektions-Startseite */
(function(){try{if(typeof location!=='undefined'&&location.hash==='#k=test'&&!(document.body&&document.body.classList.contains('hub')))history.replaceState(null,'',location.pathname+location.search);}catch(e){}})();
/* 5 · Schreib-Check: einfache automatische Fehlerhinweise im Schreibrahmen (zusätzlich zur Checkliste) */
(function(W){if(typeof document==='undefined')return;
const BE=/^(am|is|are|not|isn’t|aren’t|isn't|aren't|was|were)$|(’m|’s|’re|'m|'s|'re)$/i;
const OKED=/^(need|feed|speed|bleed|bed|red|shed|seed|breed|proceed|succeed)$/i;
function warn(v){const out=[];const t=W.LPAnswers.english(v).replace(/\s+/g,' ');
 const tk=t.split(' ');const P2B=(W.CT2&&W.CT2.P2B)||{};
 for(let i=1;i<tk.length-2;i++){if(tk[i].toLowerCase()!=='going'||tk[i+1].toLowerCase()!=='to')continue;const cl=x=>(x||'').replace(/[^A-Za-z’']/g,'');
  let ok=false;for(let j=i-1;j>=Math.max(0,i-5);j--){const x=cl(tk[j]);if(BE.test(x)||/^(be)$/i.test(x)){ok=true;break;}if(/[.!?]$/.test(tk[j]))break;}
  if(!ok)out.push(`🧩 „${cl(tk[i-1])} going to …“ – vor <b>going to</b> fehlt <b>am / is / are</b> (I’m / he’s / we’re going to …).`);
  const nx=cl(tk[i+2]).toLowerCase();if(!nx)continue;
  if(P2B[nx]&&P2B[nx]!==nx)out.push(`🧱 „going to ${nx}“ – nach going to kommt die <b>Grundform</b>: going to <b>${P2B[nx]}</b>.`);
  else if(/ed$/.test(nx)&&!OKED.test(nx)&&nx.length>4)out.push(`🧱 „going to ${nx}“ – nach going to kommt die <b>Grundform</b> (ohne -ed).`);
  else if(/[^su]s$/.test(nx)&&nx.length>3&&!/^(this|thus|has|was|is|his|its)$/.test(nx))out.push(`🧱 „going to ${nx}“ – nach going to kommt die <b>Grundform</b> (ohne -s).`);}
 if(/\b(what|where|when|why|how)\s+(i am|we are|they are|you are|he is|she is|it is|[A-Z][a-z]+ is)\s+going to\b/i.test(t))out.push('❓ In der Frage steht <b>am / is / are vor der Person</b>: What <b>are we</b> going to do? · What <b>am I</b> going to do?');
 if(/(^|[.!?]\s+)Than\b/.test(t))out.push('🔀 „Than …“ am Satzanfang? Für <b>dann</b> heißt es <b>Then</b>.');
 if(/\bgoing to to\b/i.test(t))out.push('✂️ „going to to“ – ein <b>to</b> zu viel.');
 return [...new Set(out)];}
function upd(ta){const el=ta.closest('.writer');if(!el)return;let box=el.querySelector('.ct2-warn');
 if(!box){box=document.createElement('div');box.className='ct2-warn';const ck=el.querySelector('.wr-check');(ck||ta).insertAdjacentElement('afterend',box);}
 const w=warn(ta.value);box.innerHTML=ta.value.trim()?(w.length?`<div class="ct2-wt">🔎 Schreib-Check: ${w.length} Hinweis${w.length>1?'e':''}</div><ul>${w.map(x=>`<li>${x}</li>`).join('')}</ul>`:'<div class="ct2-wt ok">🔎 Schreib-Check: keine typischen going-to-Fehler gefunden 👍</div>'):'';}
document.addEventListener('input',e=>{if(e.target&&e.target.classList&&e.target.classList.contains('wr-ta'))upd(e.target);});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.wr-b,.wr-clear');if(!b)return;const el=b.closest('.writer');const ta=el&&el.querySelector('.wr-ta');if(ta)setTimeout(()=>upd(ta),0);});
W.CT2WARN=warn;})(window);
