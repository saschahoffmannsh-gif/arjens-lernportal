/* ===================== MATHE: Brüche – 10 Tagesblätter =====================
   Eigene kleine Engine für Mathe (Bruch-/Dezimal-Eingabe, exakte Bewertung, Lösungsweg, Punkte/Note, Bruch-Blitz).
   Fortschritt: localStorage fr_ma_brueche_v1 (+ laufendes Blatt fr_ma_brueche_cur_v1),
   zentral über LOG (Dokument „ma-brueche“, textdb) – beim Öffnen wird der zentrale Stand gelesen (Maximum aus lokal/zentral).
   Daten: window.MA_DATA (erzeugt von /workspace/mathe-brueche/gen.py, geprüft mit verify.py). */
(function(){
'use strict';
const W=window,PG=W.PAGE||{},$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const DOC='ma-brueche',SK='fr_ma_brueche_v1',CK='fr_ma_brueche_cur_v1',RK='fr_ma_remote_v1';
const C1='#7c3aed',C2='#a78bfa';
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v;}catch(e){return d;}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MINUS='−';
/* ---------- Mathe-Hilfen (exakt, ganze Zahlen) ---------- */
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;};
const red=(n,d)=>{if(d<0){n=-n;d=-d;}const g=gcd(n,d)||1;return [n/g,d/g];};
const eq=(a,b)=>a[0]*b[1]===b[0]*a[1];
/* Markup → HTML: {n/d} Bruch, {w n/d} gemischte Zahl, [A|B] Doppelbruch, □ Lücke */
function R(s){return RH(esc(s));}
function RH(h){
 h=h.replace(/\{(\d+) (\d+)\/(\d+)\}/g,'<span class="mx"><b>$1</b><span class="mf"><span>$2</span><span>$3</span></span></span>');
 h=h.replace(/\{([^{}\/]+)\/([^{}]+)\}/g,'<span class="mf"><span>$1</span><span>$2</span></span>');
 h=h.replace(/\[(.+?)\|(.+?)\]/g,'<span class="mf dbl"><span>$1</span><span>$2</span></span>');
 h=h.replace(/□/g,'<span class="gap">□</span>');
 return h;}
const fmt=(n,d,mixed)=>{[n,d]=red(n,d);const s=n<0?MINUS:'';n=Math.abs(n);if(d===1)return s+n;if(mixed&&n>d){const w=Math.floor(n/d);return s+`{${w} ${n-w*d}/${d}}`;}return s+`{${n}/${d}}`;};
const decStr=v=>String(v).replace('.',',').replace('-',MINUS);
/* Dezimal-String → Bruch (exakt) */
function decFrac(t){t=String(t).trim().replace(/\s/g,'').replace(MINUS,'-').replace(',','.');if(!/^-?(\d+\.?\d*|\.\d+)$/.test(t))return null;
 const neg=t[0]==='-';if(neg)t=t.slice(1);const [a,b='']=t.split('.');const d=Math.pow(10,b.length);const n=parseInt((a||'0')+b,10);return red(neg?-n:n,d);}
const ansVal=a=>a.t==='frac'?[a.n,a.d]:decFrac(a.v);
/* ---------- Daten & Stand ---------- */
const DATA=W.MA_DATA||{sheets:[]};const SH=DATA.sheets;
const store=()=>get(SK,{s:{},g:{}});
const remote=()=>get(RK,{s:{},g:{}});
function sheetStat(n){const l=(store().s||{})[n]||null,r=(remote().s||{})[n]||null;if(!l&&!r)return null;
 const a=l||{},b=r||{};return {best:Math.max(a.best||0,b.best||0),runs:Math.max(a.runs||0,b.runs||0),last:(a.ts||'')>=(b.ts||'')?a.last:b.last,grade:(a.ts||'')>=(b.ts||'')?a.grade:b.grade,ts:(a.ts||'')>(b.ts||'')?a.ts:b.ts};}
const gameBest=n=>Math.max(((store().g||{})[n])||0,((remote().g||{})[n])||0);
const doneCount=()=>SH.filter(s=>sheetStat(s.n)).length;
const curAll=()=>get(CK,{});
/* laufendes Blatt nur behalten, wenn es zur aktuellen Fassung gehört (v1 = erste Fassung ohne Kennung) */
const curOf=n=>{const c=curAll()[n]||null;const s=SH.find(x=>x.n===n);if(c&&s&&(c.ver||'v1')!==(s.ver||'v1'))return null;return c;};
function saveCur(n,c){const A=curAll();if(c)A[n]=c;else delete A[n];set(CK,A);}
const SCALE=[[92,1],[81,2],[67,3],[50,4],[30,5],[0,6]];const grade=p=>{for(const [x,g] of SCALE)if(p>=x)return g;return 6;};
function logEv(e){try{if(W.LOG)W.LOG.event(DOC,e);}catch(x){}}
/* zentralen Stand lesen (nur lesen; die Ereignisse dieses Geräts sendet LOG) */
function syncRemote(){if(!W.LOG||!W.LOG.fetchAll)return Promise.resolve(false);
 const go=()=>W.LOG.fetchAll([DOC]).then(d=>{const ev=((d[DOC]||{}).events)||[];const o={s:{},g:{}};
  ev.forEach(e=>{if(e.kind==='sheet_end'&&e.sheet){const x=o.s[e.sheet]=o.s[e.sheet]||{best:0,runs:0,ts:''};x.runs++;x.best=Math.max(x.best,e.pct||0);if((e.ts||'')>=x.ts){x.ts=e.ts;x.last=e.pct;x.grade=e.grade;}}
   else if(e.kind==='game_end'&&e.sheet){o.g[e.sheet]=Math.max(o.g[e.sheet]||0,e.score||0);}});
  const before=JSON.stringify(remote());set(RK,o);return before!==JSON.stringify(o);}).catch(()=>false);
 if(W.LP_RESET&&W.LP_RESET.ready)return W.LP_RESET.ready.then(()=>W.LP_RESET.allowRemote===false?false:go()).catch(()=>false);return go();}
/* ---------- Merkhilfe ---------- */
const RULES=[
 ['✂️','Kürzen','Zähler und Nenner durch dieselbe Zahl teilen – am besten gleich durch den <b>ggT</b>. Ergebnisse immer <b>vollständig</b> kürzen!','{18/24} = {3/4} (beide durch 6)'],
 ['🔁','Gemischte Zahlen','Gemischt → unecht: Ganze · Nenner + Zähler. Unecht → gemischt: Zähler durch Nenner teilen, der Rest bleibt im Zähler.','{2 3/4} = {11/4} (2 · 4 + 3);;{17/5} = {3 2/5} (17 : 5 = 3 Rest 2)'],
 ['➕','Gleicher Nenner','Nur die Zähler addieren bzw. subtrahieren – der Nenner bleibt gleich.','{3/8} + {7/8} = {10/8} = {5/4} = {1 1/4}'],
 ['🧩','Verschiedene Nenner','Hauptnenner suchen (kleinstes gemeinsames Vielfaches, kgV), beide Brüche erweitern, dann wie oben rechnen.','{5/6} − {3/8} = {20/24} − {9/24} = {11/24}'],
 ['➖','Plus & Minus mit Vorzeichen','<b>Zahlenstrahl:</b> Plus heißt nach rechts, Minus nach links. Gleiche Vorzeichen → Beträge addieren, Vorzeichen bleibt. Verschiedene Vorzeichen → größeren Betrag minus kleineren, Vorzeichen der Zahl mit dem größeren Betrag.','−{2/9} − {4/9} = −{6/9} = −{2/3};;−{3/4} + {1/2} = −{3/4} + {2/4} = −{1/4}'],
 ['🔀','Klammer auflösen: Zeichen zusammenfassen','<table class="vz-tab"><tr><td>+ (+)</td><td>→ +</td><td>− (−)</td><td>→ <b>+</b></td></tr><tr><td>+ (−)</td><td>→ −</td><td>− (+)</td><td>→ −</td></tr></table>Gleiche Zeichen → plus, verschiedene → minus.','{1/2} − (−{1/4}) = {1/2} + {1/4} = {3/4};;−0,8 + (−1,2) = −0,8 − 1,2 = −2'],
 ['✳️','Mal & Geteilt mit Vorzeichen','Erst das Vorzeichen, dann rechnen: <b>gleiche Zeichen → plus</b>, verschiedene → minus. Mehrere Faktoren: Minuszeichen zählen – gerade Anzahl → plus, ungerade → minus. Klammern zuerst!','(−{2/3}) · (−{3/4}) = {1/2};;(−{1/2}) · {2/3} · (−{3/5}) = {1/5} (2 Minus);;−0,4 · (−1,5 + 0,5) = −0,4 · (−1) = 0,4'],
 ['✖️','Multiplizieren','Zähler mal Zähler, Nenner mal Nenner. <b>Vorher über Kreuz kürzen!</b> Ganze Zahl: nur den Zähler malnehmen. Gemischte Zahlen erst umwandeln.','{4/9} · {3/8} = {1 · 1/3 · 2} = {1/6};;{3/10} · 4 = {12/10} = {6/5}'],
 ['➗','Dividieren','Mit dem <b>Kehrwert</b> des zweiten Bruchs malnehmen. Durch eine ganze Zahl teilen: mit dem Kehrwert der Zahl malnehmen (3 → {1/3}).','{3/4} : {9/8} = {3/4} · {8/9} = {2/3};;{6/7} : 3 = {6/7} · {1/3} = {2/7}'],
 ['🔢','Dezimalzahlen mal','Ohne Komma rechnen, dann die Kommastellen beider Zahlen zusammenzählen und das Komma setzen. Überschlag machen!','0,2 · 1,7 → 2 · 17 = 34 → 1 + 1 = 2 Stellen → 0,34'],
 ['↔️','Bruch ↔ Dezimalzahl','Auf Zehntel, Hundertstel, Tausendstel erweitern – oder umgekehrt: Stellen nach dem Komma = Nullen im Nenner, dann kürzen.','{3/4} = {75/100} = 0,75;;0,35 = {35/100} = {7/20}'],
 ['🏁','Reihenfolge','Klammern zuerst, dann Punkt vor Strich. Ein Doppelbruch ist eine Division: oben : unten.','{1/2} + {1/3} · {3/4} = {1/2} + {1/4} = {3/4};;[{2/3}|{4/9}] = {2/3} · {9/4} = {3/2}']];
const merk=open=>`<details class="ma-merk"${open?' open':''}><summary><span>📌</span><b>Merkhilfe – Spickzettel</b><small>Regeln mit je einem Beispiel · zum Auf- und Zuklappen</small></summary>
 <div class="ma-rules">${RULES.map(r=>`<div class="ma-rule"><div class="mr-h"><span>${r[0]}</span><b>${r[1]}</b></div><div class="mr-t">${RH(r[2])}</div>${r[3].split(';;').map(x=>`<div class="mr-ex">${R(x)}</div>`).join('')}</div>`).join('')}</div></details>`;
/* ---------- Eingabe ---------- */
function inputHTML(t,key){const a=t.ans;const k=esc(key);
 if(a.t==='dec')return `<span class="ma-in ma-dec"><button type="button" class="pm" data-k="${k}" aria-label="Vorzeichen umschalten" title="Minus ein/aus">±</button><span class="sg" aria-hidden="true"></span><input class="in-dec" data-k="${k}" inputmode="decimal" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="z. B. 0,34" aria-label="Dezimalzahl">${t.unit?`<span class="ma-unit">${esc(t.unit)}</span>`:''}</span>`;
 const whole=a.form!=='improper';
 return `<span class="ma-in ma-frac"><button type="button" class="pm" data-k="${k}" aria-label="Vorzeichen umschalten" title="Minus ein/aus">±</button><span class="sg" aria-hidden="true"></span>${whole?`<input class="in-w" data-k="${k}" inputmode="numeric" autocomplete="off" placeholder="Ganze" aria-label="Ganze Zahl (nur bei gemischter Zahl oder ganzer Zahl)">`:''}<span class="fstack"><input class="in-z" data-k="${k}" inputmode="numeric" autocomplete="off" placeholder="Zähler" aria-label="Zähler"><i></i><input class="in-n" data-k="${k}" inputmode="numeric" autocomplete="off" placeholder="Nenner" aria-label="Nenner"></span>${t.unit?`<span class="ma-unit">${esc(t.unit)}</span>`:''}</span>`;}
function readInput(box){const g=c=>{const e=box.querySelector(c);return e?e.value.trim():'';};
 if(box.querySelector('.in-dec'))return {v:g('.in-dec'),neg:box.classList.contains('neg')};return {w:g('.in-w'),z:g('.in-z'),n:g('.in-n'),neg:box.classList.contains('neg')};}
function fillInput(box,v){if(!v)return;const s=(c,x)=>{const e=box.querySelector(c);if(e)e.value=x||'';};
 if('v' in v){s('.in-dec',v.v);box.classList.toggle('neg',!!v.neg);return;}s('.in-w',v.w);s('.in-z',v.z);s('.in-n',v.n);box.classList.toggle('neg',!!v.neg);}
/* ---------- Bewertung ---------- */
// Nur umgebende Satzzeichen ignorieren. Vorzeichen, Bruchstriche und Dezimalstellen bleiben erhalten.
const clean=x=>String(x??'').replace(MINUS,'-').replace(/\s/g,'')
 .replace(/^[„“”«»"'!?]+|[„“”«»"'!?;:.,…]+$/g,'');
function grade1(t,inp){const a=t.ans,A=ansVal(a);
 if(a.t==='dec'){const raw=clean(inp.v);if(!raw)return {empty:true,msg:'Trage zuerst eine Zahl ein.'};
  if(/\//.test(raw))return {empty:true,msg:'Bitte als Dezimalzahl mit Komma schreiben, z. B. 0,75.'};
  let v=decFrac(raw);if(!v)return {empty:true,msg:'Das ist keine Zahl. Schreibe z. B. 2,04 oder 2.04.'};if(inp.neg)v=[-v[0],v[1]];
  if(eq(v,A))return {res:'ok',msg:'Richtig! ✓'};
  return wrong(t,v);}
 let w=clean(inp.w),z=clean(inp.z),n=clean(inp.n);let neg=!!inp.neg;
 if(!w&&!z&&!n)return {empty:true,msg:'Trage zuerst deine Lösung ein.'};
 const isInt=x=>/^-?\d+$/.test(x);
 if((w&&!isInt(w))||(z&&!isInt(z))||(n&&!isInt(n)))return {empty:true,msg:'Bitte nur ganze Zahlen in die Kästchen schreiben (Zähler, Nenner, Ganze).'};
 if(z&&!n)return {empty:true,msg:'Der Nenner fehlt. (Ganze Zahlen kannst du ins Feld „Ganze“ schreiben.)'};
 if(n&&!z)return {empty:true,msg:'Der Zähler fehlt.'};
 let W_=w?parseInt(w,10):0,Z=z?parseInt(z,10):0,N=n?parseInt(n,10):1;
 if(N===0)return {empty:true,msg:'Durch 0 kann man nicht teilen – der Nenner darf nicht 0 sein.'};
 if(W_<0||Z<0||N<0)neg=!neg;W_=Math.abs(W_);Z=Math.abs(Z);N=Math.abs(N);
 if(w&&z&&!n)return {empty:true,msg:'Der Nenner fehlt.'};
 let v=red((W_*N+Z)*(neg?-1:1),N);
 if(!eq(v,A))return wrong(t,v);
 const hasW=!!w&&W_>0,fracPart=z?Z:0;
 const reduced=!fracPart||gcd(Z,N)===1;
 const proper=!hasW||fracPart<N;
 if(a.form==='mixed'){
  if(!hasW&&Math.abs(A[0])>A[1])return {res:'half',msg:'Der Wert stimmt, aber gefragt ist eine <b>gemischte Zahl</b> (Ganze + Bruch).'};
  if(!proper)return {res:'half',msg:'Der Wert stimmt, aber der Bruchteil ist noch unecht – zieh noch Ganze heraus.'};
  if(!reduced)return {res:'half',msg:`Richtig, aber noch kürzen! ${R(`{${Z}/${N}}`)} kann man durch ${gcd(Z,N)} kürzen.`};
  return {res:'ok',msg:'Richtig! ✓'};}
 if(a.form==='improper'&&hasW)return {res:'half',msg:'Der Wert stimmt, aber gefragt ist ein <b>unechter Bruch</b> (ohne Ganze).'};
 if(!proper)return {res:'half',msg:'Der Wert stimmt, aber der Bruchteil ist unecht. Schreibe es als unechten Bruch ohne Ganze – oder ziehe die Ganzen ganz heraus.'};
 if(!reduced)return {res:'half',msg:`Richtig, aber noch kürzen! ${R(`{${Z}/${N}}`)} lässt sich durch ${gcd(Z,N)} kürzen → ${R(fmt(Z,N))}.`};
 return {res:'ok',msg:'Richtig! ✓'};}
function wrong(t,v){const A=ansVal(t.ans);let m='';
 for(const tr of (t.traps||[])){const tv=tr.v!=null?decFrac(tr.v):[tr.n,tr.d];if(tv&&eq(v,tv)&&tr.m){m=tr.m;break;}}
 if(!m&&eq(v,[-A[0],A[1]])&&A[0]!==0)m='Fast! Die Zahl stimmt, aber das <b>Vorzeichen</b> ist falsch.';
 if(!m&&t.ans.t==='frac'&&eq(v,[A[1],A[0]]))m='Zähler und Nenner sind vertauscht.';
 return {res:'bad',msg:'Leider falsch.'+(m?' '+R(m):''),hint:!!m};}
const ansText=t=>t.ans.t==='dec'?decStr(t.ans.v):fmt(t.ans.n,t.ans.d,t.ans.form==='mixed'||(t.ans.form==='any'&&Math.abs(t.ans.n)>t.ans.d&&t.ans.d!==1));
function solHTML(t){const a=t.ans;let alt='';if(a.t==='frac'&&a.form==='any'&&Math.abs(a.n)>a.d&&a.d!==1)alt=` <span class="soft">(oder ${R(fmt(a.n,a.d))})</span>`;
 return `<div class="ma-sol"><div class="ms-h">So geht’s – Schritt für Schritt</div><ol>${t.steps.map(s=>`<li>${R(s)}</li>`).join('')}</ol><div class="ms-a">Lösung: <b>${R(ansText(t))}</b>${alt}${t.unit?' '+esc(t.unit):''}</div></div>`;}
/* ---------- Seiten ---------- */
const ring=(pct,col)=>`<span class="pk-ring" style="--p:${pct||0};--rc:${col}"><b>${pct==null?'–':pct+'<small>%</small>'}</b></span>`;
const hero=(ic,k,t)=>`<section class="list-hero" style="--c:${C1}"><span class="fh-ic">${ic}</span><div>${k?`<div class="ov-k">${k}</div>`:''}<h1>${t}</h1></div></section>`;
function pkCard(rel){const dc=doneCount(),pct=Math.round(dc/SH.length*100);const all=dc===SH.length;
 const nxt=SH.find(s=>!sheetStat(s.n));
 return `<a class="pkcard tap" href="${rel}brueche-tagesblaetter/" style="--c:${C1}" data-pkg="brueche-tagesblaetter">
 <span class="pk-top"><span class="pk-date"><b>10</b><small>Blätter</small></span><span class="pk-tb"><span class="pk-t">Brüche – 10 Tagesblätter</span><span class="pk-d">Tägliches Üben · je ca. 25–30 Minuten</span></span><span class="pk-st ${all?'pk-st-done':'pk-st-up'}">${all?'✓ alle geschafft':'aktuell'}</span></span>
 <span class="pk-chips"><span class="chip">Kürzen</span><span class="chip">Gemischte Zahlen</span><span class="chip">+ / − gleicher & verschiedener Nenner</span><span class="chip">Vorzeichen & Klammern</span><span class="chip">· und : (Kehrwert)</span><span class="chip">Dezimalzahlen mal</span><span class="chip">Punkt vor Strich</span><span class="chip">Textaufgaben</span><span class="chip">Bruch-Blitz</span></span>
 <span class="pk-stats"><span class="pk-stat">${ring(pct,C1)}<span class="pk-sl"><b>${dc}/${SH.length} Blätter geschafft</b><small>${nxt?`Als Nächstes: Tag ${nxt.n}`:'Alles erledigt – Wiederholen lohnt sich!'}</small></span></span></span>
 <span class="pk-go">Öffnen ›</span></a>`;}
function fachPage(){const tile=(href,ic,t,c,c2,typ)=>`<a class="ft2 tap" href="${href}" style="--c:${c};--c2:${c2}" data-typ="${typ}"><span class="ft2-ic">${ic}</span><span class="ft2-t">${t}</span></a>`;
 $('#main').innerHTML=`<section class="fach-hero" style="--c:${C1}"><span class="fh-ic">📐</span><div><h1>Mathematik</h1></div></section>
 <div class="ft2-grid">${tile('klassenarbeiten/','🎯','Klassenarbeiten','#e11d48','#fb923c','klassenarbeit')}${tile('hausaufgaben/','📝','Hausaufgaben','#0d9488','#4ade80','hausaufgabe')}</div>
 <div class="section-title"><div class="bar"></div><h2>Tägliches Üben</h2></div><div class="pklist">${pkCard('')}</div>`;}
function listPage(){const ka=PG.typ==='klassenarbeit';
 let h=hero(ka?'🎯':'📝','Mathematik',ka?'Klassenarbeiten':'Hausaufgaben');
 if(ka)h+=`<div class="pk-empty"><div class="pe-art">🎯</div><h2>Noch keine Klassenarbeiten</h2><p>Zum Üben für die Bruch-Arbeit: die <a href="../brueche-tagesblaetter/">10 Tagesblätter</a> unter Hausaufgaben.</p></div>`;
 else h+=`<div class="section-title"><div class="bar"></div><h2>Aktuell</h2></div><div class="pklist">${pkCard('../')}</div>`;
 $('#main').innerHTML=h;}
function pkgPage(){const dc=doneCount();const nxt=SH.find(s=>!sheetStat(s.n));
 const tiles=SH.map(s=>{const st=sheetStat(s.n),cur=curOf(s.n);const started=cur&&Object.keys(cur.a||{}).length;
  const badge=st?`<span class="dt-ok">✓ ${st.best} %</span>`:started?`<span class="dt-go">▶ weiter (${Object.keys(cur.a).length}/${s.tasks.length})</span>`:(nxt&&nxt.n===s.n?'<span class="dt-new">Heute dran</span>':'<span class="dt-open">offen</span>');
  return `<a class="ma-day tap${st?' done':''}${nxt&&nxt.n===s.n?' next':''}" href="#blatt-${s.n}" data-sheet="${s.n}"><span class="dt-n"><small>Tag</small><b>${s.n}</b></span><span class="dt-b"><b>Blatt ${s.n}</b><small>${esc(s.thema)}</small>${badge}</span>${st?'<span class="dt-check">✓</span>':''}</a>`;}).join('');
 $('#main').innerHTML=`${hero('🍰','Mathematik · Klasse 6','Brüche – 10 Tagesblätter')}
 <div class="card ma-intro"><div class="mi-top">${ring(Math.round(dc/SH.length*100),C1)}<div><b>${dc} von ${SH.length} Blättern geschafft</b><p>Jeden Tag ein Blatt (ca. 25–30 Minuten). Auf jedem Blatt kommt <b>alles</b> dran: Kürzen, gemischte Zahlen, Plus und Minus mit gleichem und verschiedenem Nenner, Mal und Geteilt, Dezimalzahlen, Punkt vor Strich und eine Textaufgabe. Ab Tag 2 gibt es zusätzlich den Teil <b>Vorzeichen &amp; Klammern</b> (minus minus ist plus, negative Brüche und Dezimalzahlen, Klammern). Von Tag 1 bis Tag 10 wird es langsam schwerer.</p></div></div>
 ${nxt?`<a class="btn big" href="#blatt-${nxt.n}">▶ Tag ${nxt.n} starten</a>`:'<p><b>Super – alle 10 Blätter geschafft!</b> Wiederhole die Blätter mit den wenigsten Prozent.</p>'}</div>
 <div class="section-title"><div class="bar"></div><h2>Tag 1 – 10</h2></div><div class="ma-days">${tiles}</div>
 <div class="section-title"><div class="bar"></div><h2>Spickzettel</h2></div>${merk(false)}
 <p class="ma-note">Tipp: Ergebnisse immer vollständig kürzen. Unechte Brüche wie ${R('{7/4}')} oder gemischte Zahlen wie ${R('{1 3/4}')} zählen beide als richtig. Für ein Minus tippe auf <b>±</b> (oder schreibe ein − vor die Zahl).</p>`;
 document.title='Brüche – 10 Tagesblätter · Mathematik · Arjens Lernportal';}
/* ---------- Ein Blatt ---------- */
let S=null; // aktuelles Blatt {n, sheet, cur, mode}
function taskCard(t,i,key,state,practice){const done=state&&state.r;
 return `<div class="ma-task${done?' st-'+state.r:''}" id="t-${esc(key)}" data-k="${esc(key)}">
 <div class="mt-h"><span class="mt-no">${i}</span><span class="mt-top">${esc(t.topic)}</span>${t.bonus?'<span class="mt-b">Bonus</span>':''}${done&&!practice?`<span class="mt-pt">${state.first==='ok'?'1':state.first==='half'?'½':'0'} P</span>`:''}</div>
 <div class="mt-p">${esc(t.prompt)}</div>
 <div class="mt-q${t.topic==='Textaufgabe'?' txt':''}">${R(t.q)}${t.topic==='Textaufgabe'?'':' <span class="eqs">=</span>'}</div>
 <div class="mt-a">${inputHTML(t,key)}<button type="button" class="btn small chk" data-k="${esc(key)}">Prüfen</button></div>
 <div class="mt-fb" aria-live="polite"></div></div>`;}
function sheetPage(n){const s=SH.find(x=>x.n===n);if(!s){location.hash='';return;}
 let cur=curOf(n);if(!cur){cur={start:Date.now(),a:{},ver:s.ver||'v1'};}
 S={n,s,cur,mode:'main'};
 const secs=DATA.sec||{};let i=0,last='',k=0;let body='';
 s.tasks.forEach(t=>{if(t.sec!==last){if(last)body+='</div>';body+=`<div class="ma-sec${t.sec==='V'?' sec-v':''}"><h3><span>${String.fromCharCode(65+k++)}</span>${esc(secs[t.sec]||'')}</h3>`;last=t.sec;}i++;body+=taskCard(t,i,t.id,cur.a[t.id]);});
 body+='</div>';
 const gb=gameBest(n);
 $('#main').innerHTML=`<section class="list-hero ma-sh" style="--c:${C1}"><span class="fh-ic">📄</span><div><div class="ov-k">Tag ${n} von 10 · ${s.tasks.length} Aufgaben · ca. ${s.min||25} Minuten</div><h1>Blatt ${n}</h1><div class="ma-th">${esc(s.thema)}</div></div></section>
 ${merk(false)}
 <div class="ma-bar" id="mabar"><div class="mb-p"><i style="width:0"></i></div><span class="mb-t"></span><a class="mb-back" href="#">Übersicht</a></div>
 <div id="tasks">${body}</div>
 <div id="result"></div>
 <div class="card ma-game"><h3><span class="ic">⚡</span>Bruch-Blitz <small class="soft">– freiwilliges Spiel</small></h3><p>60 Sekunden: so viele kleine Bruch-Aufgaben wie möglich. ${gb?`Dein Rekord auf Blatt ${n}: <b>${gb}</b>`:'Schaffst du 10?'}</p><button class="btn red" id="gameBtn" type="button">⚡ Spiel starten</button></div>`;
 document.title=`Blatt ${n} – Brüche · Mathematik · Arjens Lernportal`;
 s.tasks.forEach(t=>{const st=cur.a[t.id];const el=$('#t-'+t.id);if(st){fillInput(el.querySelector('.ma-in'),st.v);showFb(el,t,st,false);}});
 wire($('#tasks'),(k)=>s.tasks.find(t=>t.id===k),onCheck);
 $('#gameBtn').onclick=()=>game(n);
 updBar();if(cur.ended)showResult(false);
 window.scrollTo(0,0);}
function showFb(el,t,st,anim){const fb=el.querySelector('.mt-fb');el.classList.remove('st-ok','st-half','st-bad');el.classList.add('st-'+st.r);
 let h=`<div class="fb-m fb-${st.r}">${st.r==='ok'?'✅ ':st.r==='half'?'🟡 ':'❌ '}${st.msg}</div>`;
 if(st.first&&st.first!=='ok'&&st.r==='ok'&&S&&S.mode==='main')h+='<div class="fb-x">Verbessert – gezählt wird aber der erste Versuch.</div>';
 if(st.r!=='ok'){h+=solHTML(t);h+=`<button type="button" class="btn small ghost again" data-k="${esc(el.dataset.k)}">✏️ Nochmal versuchen</button>`;}
 fb.innerHTML=h;el.querySelectorAll('input,.pm,.chk').forEach(x=>x.disabled=true);
 if(anim)fb.classList.add('pop');}
function wire(root,find,cb){
 root.addEventListener('click',e=>{const pm=e.target.closest('.pm');if(pm){const box=pm.closest('.ma-in');box.classList.toggle('neg');return;}
  const ck=e.target.closest('.chk');if(ck){cb(ck.dataset.k,find(ck.dataset.k));return;}
  const ag=e.target.closest('.again');if(ag){const el=ag.closest('.ma-task');el.querySelectorAll('input,.pm,.chk').forEach(x=>x.disabled=false);el.querySelector('.mt-fb').innerHTML='';el.classList.remove('st-bad','st-half');const f=el.querySelector('input');if(f){f.focus();f.select&&f.select();}}});
 root.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();const el=e.target.closest('.ma-task');const ins=[...el.querySelectorAll('input')];const ix=ins.indexOf(e.target);
  if(ix<ins.length-1&&!ins[ix+1].value)ins[ix+1].focus();else el.querySelector('.chk').click();}});
 root.addEventListener('input',e=>{if(e.target.matches('.in-w,.in-z,.in-n,.in-dec')){const v=e.target.value;if(/^[-−]/.test(v)){e.target.value=v.replace(/^[-−]+/,'');const box=e.target.closest('.ma-in');box.classList.toggle('neg');}}});}
function onCheck(k,t){const el=$('#t-'+k);const box=el.querySelector('.ma-in');const inp=readInput(box);const g=grade1(t,inp);
 if(g.empty){el.querySelector('.mt-fb').innerHTML=`<div class="fb-m fb-info">ℹ️ ${g.msg}</div>`;return;}
 const cur=S.cur;const prev=cur.a[k];const first=prev?prev.first:g.res;
 const st={v:inp,r:g.res,msg:g.msg,first,tries:(prev?prev.tries:0)+1};cur.a[k]=st;saveCur(S.n,cur);
 if(!prev)logEv({kind:'answer',sheet:S.n,task:k,res:g.res,topic:t.topic});
 showFb(el,t,st,true);
 updBar();
 const all=S.s.tasks.every(x=>cur.a[x.id]);if(all&&!cur.ended){cur.ended=true;cur.secs=Math.round((Date.now()-cur.start)/1000);saveCur(S.n,cur);finishSheet();}
 else if(all)showResult(false);}
function score(cur,s){let p=0;s.tasks.forEach(t=>{const st=cur.a[t.id];if(!st)return;p+=st.first==='ok'?1:st.first==='half'?.5:0;});return p;}
function updBar(){const cur=S.cur,s=S.s;const n=s.tasks.filter(t=>cur.a[t.id]).length;const p=score(cur,s);
 const b=$('#mabar');if(!b)return;b.querySelector('i').style.width=Math.round(n/s.tasks.length*100)+'%';b.querySelector('.mb-t').innerHTML=`<b>${n}/${s.tasks.length}</b> geprüft · ${String(p).replace('.',',')} P`;}
function finishSheet(){const cur=S.cur,s=S.s;const p=score(cur,s),max=s.tasks.length;const pct=Math.round(p/max*100),gr=grade(pct);
 const D=store();D.s=D.s||{};const o=D.s[S.n]||{best:0,runs:0};o.runs=(o.runs||0)+1;o.best=Math.max(o.best||0,pct);o.last=pct;o.grade=gr;o.ts=new Date().toISOString();D.s[S.n]=o;set(SK,D);
 const wrongIds=s.tasks.filter(t=>cur.a[t.id].first!=='ok').map(t=>t.id);
 logEv({kind:'sheet_end',sheet:S.n,pts:p,max,pct,grade:gr,secs:cur.secs,wrong:wrongIds,flush:true});
 showResult(true);}
function showResult(fresh){const cur=S.cur,s=S.s;const p=score(cur,s),max=s.tasks.length;const pct=Math.round(p/max*100),gr=grade(pct);
 const wr=s.tasks.filter(t=>cur.a[t.id]&&cur.a[t.id].first!=='ok');const half=wr.filter(t=>cur.a[t.id].first==='half').length;
 const mm=Math.floor((cur.secs||0)/60);
 const praise=pct>=92?'Hervorragend! 🌟':pct>=81?'Sehr gut gemacht! 💪':pct>=67?'Gut – mit den Fehlern unten wird’s noch besser.':pct>=50?'Ordentlich – wiederhole die falschen Aufgaben.':'Nicht aufgeben – schau dir die Lösungswege an und wiederhole die Fehler.';
 const topics={};wr.forEach(t=>{topics[t.topic.replace(/ · Vorzeichen/,'')]=1;});
 $('#result').innerHTML=`<div class="card ma-res${fresh?' pop':''}" id="res"><h3><span class="ic">🏁</span>Ergebnis Blatt ${S.n}</h3>
 <div class="mr-top">${ring(pct,pct>=67?'#16a34a':pct>=50?'#d97706':'#c8102e').replace('pk-ring','pk-ring big')}<div><div class="mr-pts"><b>${String(p).replace('.',',')}</b> von ${max} Punkten</div><div class="mr-grade">Note <b>${gr}</b>${cur.secs?` · ${mm} Min.`:''}</div><div>${praise}</div></div></div>
 ${wr.length?`<p><b>${wr.length} Aufgabe${wr.length===1?'':'n'}</b> nicht ganz richtig${half?` (davon ${half}× „richtig, aber …“ = ½ Punkt)`:''}. Üben solltest du: ${Object.keys(topics).map(x=>`<span class="chip">${esc(x)}</span>`).join(' ')}</p><button class="btn big" id="repBtn" type="button">🔁 Falsche Aufgaben wiederholen</button>`:'<p><b>Alles beim ersten Versuch richtig!</b> 🎉</p>'}
 <div class="mr-act"><a class="btn ghost" href="#">Zur Übersicht</a><button class="btn ghost" id="newBtn" type="button">↺ Blatt neu starten</button>${S.n<10?`<a class="btn ghost" href="#blatt-${S.n+1}">Blatt ${S.n+1} ›</a>`:''}</div></div>`;
 const rb=$('#repBtn');if(rb)rb.onclick=()=>repeatWrong();
 $('#newBtn').onclick=()=>{if(!confirm('Blatt '+S.n+' neu starten? Deine Eingaben auf diesem Blatt werden gelöscht (das Ergebnis bleibt gespeichert).'))return;saveCur(S.n,null);sheetPage(S.n);};
 if(fresh)setTimeout(()=>{const r=$('#res');if(r&&r.scrollIntoView)r.scrollIntoView({behavior:'smooth',block:'start'});},150);}
function repeatWrong(){const cur=S.cur,s=S.s;const wr=s.tasks.filter(t=>cur.a[t.id]&&cur.a[t.id].first!=='ok');S.mode='rep';const rep={};
 const find=k=>wr.find(t=>'r-'+t.id===k);
 $('#tasks').innerHTML=`<div class="card ma-rep"><h3><span class="ic">🔁</span>Wiederholung: ${wr.length} Aufgabe${wr.length===1?'':'n'}</h3><p>Rechne die Aufgaben noch einmal ganz neu. Das zählt nicht mehr für die Note – es geht ums Verstehen.</p><div class="rep-st"></div></div><div class="ma-sec">${wr.map((t,i)=>taskCard(t,i+1,'r-'+t.id,null,true)).join('')}</div>`;
 $('#result').innerHTML=`<div class="mr-act"><button class="btn ghost" id="backRes" type="button">‹ Zurück zum Ergebnis</button></div>`;
 $('#backRes').onclick=()=>{S.mode='main';sheetPage(S.n);};
 const T=$('#tasks');const nt=T.cloneNode(true);T.parentNode.replaceChild(nt,T);
 wire(nt,find,(k,t)=>{const el=$('#t-'+k);const inp=readInput(el.querySelector('.ma-in'));const g=grade1(t,inp);
  if(g.empty){el.querySelector('.mt-fb').innerHTML=`<div class="fb-m fb-info">ℹ️ ${g.msg}</div>`;return;}
  rep[k]=g.res;logEv({kind:'repeat',sheet:S.n,task:t.id,res:g.res});showFb(el,t,{r:g.res,msg:g.msg},true);
  const ok=wr.filter(x=>rep['r-'+x.id]==='ok').length;$('.rep-st').innerHTML=`<b>${ok}/${wr.length}</b> jetzt richtig${ok===wr.length?' – alle Fehler verbessert! 🎉':''}`;});
 $('#mabar').style.display='none';window.scrollTo(0,0);}
/* ---------- Bruch-Blitz ---------- */
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const pick=L=>L[Math.floor(Math.random()*L.length)];
function genQ(lvl){const types=['kuerzen','gleich','mal','kehr','dez','ungleich','geteilt'];let ty=pick(lvl<=3?types.slice(0,5):types);if(lvl>=2&&Math.random()<.35)ty=pick(['vzadd','vzmal']);let q,A,wr=[];
 const sg=x=>x<0?MINUS:'';const brk=(n,d)=>n<0?`(${MINUS}{${-n}/${d}})`:`{${n}/${d}}`;
 if(ty==='vzadd'){const d=rnd(2,lvl<=5?8:12);let a=rnd(1,d+2),b=rnd(1,d+2);if(a===b)b++;const inner=Math.random()<.5?-1:1,op=Math.random()<.5?'+':'−';const B=b*inner;const v=op==='+'?-a+B:-a-B;
  q=`${MINUS}{${a}/${d}} ${op} ${inner<0?`(${MINUS}{${b}/${d}})`:`(+{${b}/${d}})`}`;A=red(v,d);const wrongEff=op==='+'?-a-B:-a+B;wr=[red(-v,d),red(wrongEff,d),red(-wrongEff,d),red(v+1,d)];}
 else if(ty==='vzmal'){const a=[rnd(1,6)*(Math.random()<.7?-1:1),rnd(2,9)],b=[rnd(1,6)*(Math.random()<.6?-1:1),rnd(2,9)];if(a[0]>0&&b[0]>0)a[0]=-a[0];const div=lvl>=4&&Math.random()<.4;
  q=`${brk(a[0],a[1])} ${div?':':'·'} ${brk(b[0],b[1])}`;A=div?red(a[0]*b[1],a[1]*b[0]):red(a[0]*b[0],a[1]*b[1]);wr=[[-A[0],A[1]],div?red(a[0]*b[0],a[1]*b[1]):red(a[0]*b[1],a[1]*b[0]),[A[0]+(A[0]<0?-1:1),A[1]]];}
 else if(ty==='kuerzen'){let n,d,g;do{d=rnd(2,lvl<=4?9:12);n=rnd(1,d-1);}while(gcd(n,d)!==1);g=rnd(2,lvl<=4?5:9);q=`Kürze vollständig: {${n*g}/${d*g}}`;A=[n,d];
  const p=[2,3,5].find(x=>g%x===0&&x<g);wr=[p?[n*g/p,d*g/p]:null,[n+1,d],[n,d+1],[d,n]];}
 else if(ty==='gleich'){const d=rnd(3,lvl<=4?9:15);const a=rnd(1,d-1),b=rnd(1,d-1);const sub=Math.random()<.4&&a!==b;const x=sub?Math.max(a,b):a,y=sub?Math.min(a,b):b;q=`{${x}/${d}} ${sub?MINUS:'+'} {${y}/${d}}`;A=red(sub?x-y:x+y,d);wr=[red(sub?x-y:x+y,2*d),red(sub?x+y:Math.abs(x-y)||1,d),[A[0]+1,A[1]]];}
 else if(ty==='mal'){const a=[rnd(1,6),rnd(2,9)],b=[rnd(1,6),rnd(2,9)];q=`{${a[0]}/${a[1]}} · {${b[0]}/${b[1]}}`;A=red(a[0]*b[0],a[1]*b[1]);wr=[red(a[0]*b[1],a[1]*b[0]),red(a[0]+b[0],a[1]+b[1]),red(a[0]*b[0],a[1]+b[1])];}
 else if(ty==='geteilt'){const a=[rnd(1,6),rnd(2,9)],b=[rnd(1,6),rnd(2,9)];q=`{${a[0]}/${a[1]}} : {${b[0]}/${b[1]}}`;A=red(a[0]*b[1],a[1]*b[0]);wr=[red(a[0]*b[0],a[1]*b[1]),red(a[1]*b[0],a[0]*b[1]),[A[0]+1,A[1]]];}
 else if(ty==='kehr'){const a=[rnd(1,9),rnd(2,11)];if(a[0]===a[1])a[0]++;q=`Kehrwert von {${a[0]}/${a[1]}}`;A=red(a[1],a[0]);wr=[red(a[0],a[1]),red(-a[0],a[1]),red(a[1]+1,a[0])];}
 else if(ty==='ungleich'){const d1=rnd(2,6),d2=rnd(2,6);if(d1===d2)return genQ(lvl);const a=rnd(1,d1-1),b=rnd(1,d2-1);q=`{${a}/${d1}} + {${b}/${d2}}`;A=red(a*d2+b*d1,d1*d2);wr=[red(a+b,d1+d2),red(a+b,d1*d2),red(a*b,d1*d2)];}
 else{ // dez
  const P=lvl<=3?[[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[8,1],[9,1],[12,1],[15,1],[17,1],[3,0],[4,0],[5,0]]:[[2,1],[5,1],[25,2],[3,1],[15,1],[17,1],[12,1],[5,2],[3,2],[125,2],[4,1],[8,1]];
  let x,y;do{x=pick(P);y=pick(P);}while(x[1]+y[1]===0);const p=x[1]+y[1];const prod=x[0]*y[0];
  const D=(v,k)=>{const s=String(v).padStart(k+1,'0');let t=k?s.slice(0,-k)+','+s.slice(-k):s;if(k)t=t.replace(/0+$/,'').replace(/,$/,'');return t;};
  q=`${D(x[0],x[1])} · ${D(y[0],y[1])}`;const ans=D(prod,p);const opts=new Set([ans]);[p-1,p+1,p+2,p-2].forEach(k=>{if(k>=0&&opts.size<4)opts.add(D(prod,k));});let extra=1;while(opts.size<4)opts.add(D(prod+extra++,p));
  return {q,A:ans,opts:[...opts].sort(()=>Math.random()-.5),dec:true};}
 const key=v=>v[0]/v[1];const opts=[A];for(const w of wr){if(!w||!isFinite(key(w))||w[1]===0)continue;const r2=red(w[0],w[1]);if(r2[1]>0&&!opts.some(o=>eq(o,r2)))opts.push(r2);if(opts.length===4)break;}
 let e=1;while(opts.length<4){const c=red(A[0]+e,A[1]+(e%2));if(!opts.some(o=>eq(o,c))&&c[1]>0)opts.push(c);e++;}
 return {q,A,opts:opts.sort(()=>Math.random()-.5)};}
W.MA_GENQ=genQ; // für Tests
function game(n){const ov=document.createElement('div');ov.className='ma-ov';document.body.appendChild(ov);let score=0,left=60,q=null,tm=null,lock=false,qs=0;
 const close=()=>{clearInterval(tm);ov.remove();};
 const end=()=>{clearInterval(tm);const D=store();D.g=D.g||{};const old=gameBest(n);D.g[n]=Math.max(D.g[n]||0,score);set(SK,D);logEv({kind:'game_end',sheet:n,game:'bruch-blitz',score,flush:true});
  ov.innerHTML=`<div class="ov-box"><h2>⚡ Zeit um!</h2><p class="ov-big">${score}</p><p>richtige Aufgaben${score>old?' – <b>neuer Rekord!</b> 🏆':old?` (Rekord: ${old})`:''}</p><div class="mr-act"><button class="btn red" id="ovAgain">Nochmal</button><button class="btn ghost" id="ovClose">Schließen</button></div></div>`;
  ov.querySelector('#ovAgain').onclick=()=>{close();game(n);};ov.querySelector('#ovClose').onclick=()=>{close();if(S&&S.n===n&&S.mode==='main'){const p=$('.ma-game p');if(p)p.innerHTML=`60 Sekunden: so viele kleine Bruch-Aufgaben wie möglich. Dein Rekord auf Blatt ${n}: <b>${gameBest(n)}</b>`;}};};
 const show=()=>{q=genQ(n);qs++;lock=false;ov.innerHTML=`<div class="ov-box"><div class="ov-top"><span>⏱ <b id="ovT">${left}</b> s</span><span>⭐ <b>${score}</b></span><button class="ov-x" aria-label="Spiel beenden">✕</button></div><div class="ov-q">${R(q.q)}${/^Kürze|^Kehrwert/.test(q.q)?'':' ='}</div><div class="ov-opts">${q.opts.map((o,i)=>`<button class="ov-o" data-i="${i}">${q.dec?esc(o):R(fmt(o[0],o[1]))}</button>`).join('')}</div></div>`;
  ov.querySelector('.ov-x').onclick=close;
  ov.querySelectorAll('.ov-o').forEach(b=>b.onclick=()=>{if(lock)return;lock=true;const o=q.opts[+b.dataset.i];const ok=q.dec?o===q.A:eq(o,q.A);
   if(ok){score++;b.classList.add('ok');setTimeout(()=>{if(left>0)show();},250);}else{b.classList.add('bad');ov.querySelectorAll('.ov-o').forEach((x,i)=>{const oo=q.opts[i];if(q.dec?oo===q.A:eq(oo,q.A))x.classList.add('ok');});setTimeout(()=>{if(left>0)show();},900);}});};
 ov.innerHTML=`<div class="ov-box"><h2>⚡ Bruch-Blitz</h2><p>60 Sekunden – tippe jeweils die richtige Lösung an.<br>Blatt ${n}: ${n<=3?'Kürzen, Plus/Minus, Mal, Kehrwert, Dezimal':'alle Rechenarten gemischt'}.</p><div class="mr-act"><button class="btn red big" id="ovGo">Los!</button><button class="btn ghost" id="ovNo">Abbrechen</button></div></div>`;
 ov.querySelector('#ovNo').onclick=close;
 ov.querySelector('#ovGo').onclick=()=>{show();tm=setInterval(()=>{left--;const t=ov.querySelector('#ovT');if(t)t.textContent=left;if(left<=0)end();},1000);};}
/* ---------- Router ---------- */
function route(){if(PG.mode==='fach')return fachPage();if(PG.mode==='list')return listPage();
 const m=/^#blatt-(\d+)/.exec(location.hash);if(m)return sheetPage(+m[1]);S=null;pkgPage();}
W.MA={grade1,decFrac,red,gcd,R,fmt,DATA,route,store,sheetStat,score};
if(W.LOG&&W.LOG.attach)W.LOG.attach(DOC);
route();W.addEventListener('hashchange',route);
syncRemote().then(ch=>{if(ch&&!(S&&S.mode==='rep')){if(!S||!Object.keys(S.cur.a).length)route();}});
})();
