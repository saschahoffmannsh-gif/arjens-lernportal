/* ===================== ERDKUNDE: Lernblätter (Regenwald & Plantagen) =====================
   Eigene kleine Engine für Erdkunde (wie Mathe): Erklärseiten, Aufgabentypen mc · tf · gap · assign · match · order · free
   (Freitext mit Schlüsselwort-Prüfung), Mini-Spiele (Memory, Wahr/Falsch-Blitz, Plus/Minus-Blitz, Wortsalat), Probe-HÜ.
   Fortschritt: localStorage fr_er_regenwald_v1 (+ laufende Lektion fr_er_regenwald_cur_v1),
   zentral über LOG (Dokument „er-regenwald“, textdb) – beim Öffnen wird der zentrale Stand gelesen (Maximum aus lokal/zentral).
   Daten: window.ED_DATA (regenwald-plantagen/data.js). */
(function(){
'use strict';
const W=window,PG=W.PAGE||{},$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const D=W.ED_DATA||{lessons:[],games:{},test:{n:20,per:[]}};const LS=D.lessons;
const DOC='er-regenwald',SK='fr_er_regenwald_v1',CK='fr_er_regenwald_cur_v1',RK='fr_er_remote_v1';
const C1='#0369a1',C2='#38bdf8',PASS=70;
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v;}catch(e){return d;}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt1=x=>String(Math.round(x*10)/10).replace('.',',');
/* ---------- Zufall mit Startwert (stabile Mischung pro Aufgabe) ---------- */
function hash(s){let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function rng(seed){let a=hash(seed);return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function perm(n,seed,notIdentity){const r=rng(seed),a=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
 if(notIdentity&&n>1&&a.every((x,i)=>x===i)){a.push(a.shift());}return a;}
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const shuffle=A=>{const a=A.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
/* ---------- Text normalisieren (Schlüsselwort-Suche): Umlaute egal, Groß/Klein egal ---------- */
const norm=s=>' '+W.LPAnswers.german(s)+' ';
/* ---------- Stand ---------- */
const store=()=>get(SK,{l:{},t:null,g:{}});
const remote=()=>get(RK,{l:{},t:null,g:{}});
const better=(id,a,b)=>a==null?b:b==null?a:(id==='memory'?Math.min(a,b):Math.max(a,b));
function lessonStat(n){const l=(store().l||{})[n]||null,r=(remote().l||{})[n]||null;if(!l&&!r)return null;const a=l||{},b=r||{};
 return {best:Math.max(a.best||0,b.best||0),runs:Math.max(a.runs||0,b.runs||0),last:(a.ts||'')>=(b.ts||'')?a.last:b.last,ts:(a.ts||'')>(b.ts||'')?a.ts:b.ts};}
function testStat(){const a=store().t,b=remote().t;if(!a&&!b)return null;const x=a||{},y=b||{};return {best:Math.max(x.best||0,y.best||0),runs:Math.max(x.runs||0,y.runs||0),last:(x.ts||'')>=(y.ts||'')?x.last:y.last,grade:(x.ts||'')>=(y.ts||'')?x.grade:y.grade};}
const gameBest=id=>better(id,((store().g||{})[id]||{}).best,((remote().g||{})[id]||{}).best);
const lessonDone=n=>{const s=lessonStat(n);return !!s&&s.best>=PASS;};
const doneCount=()=>LS.filter(l=>lessonDone(l.n)).length;
const curAll=()=>get(CK,{});
const curOf=n=>curAll()[n]||null;
const answered=(cur,l)=>l.tasks.filter(t=>cur&&cur.a&&cur.a[t.id]).length;
function saveCur(n,c){const A=curAll();if(c)A[n]=c;else delete A[n];set(CK,A);}
const SCALE=[[92,1],[81,2],[67,3],[50,4],[30,5],[0,6]];const grade=p=>{for(const [x,g] of SCALE)if(p>=x)return g;return 6;};
function logEv(e){try{if(W.LOG)W.LOG.event(DOC,e);}catch(x){}}
function syncRemote(){if(!W.LOG||!W.LOG.fetchAll)return Promise.resolve(false);
 const go=()=>W.LOG.fetchAll([DOC]).then(d=>{const ev=((d[DOC]||{}).events)||[];const o={l:{},t:null,g:{}};
  ev.forEach(e=>{if(e.kind==='lesson_end'&&e.lesson){const x=o.l[e.lesson]=o.l[e.lesson]||{best:0,runs:0,ts:''};x.runs++;x.best=Math.max(x.best,e.pct||0);if((e.ts||'')>=x.ts){x.ts=e.ts;x.last=e.pct;}}
   else if(e.kind==='test_end'){const x=o.t=o.t||{best:0,runs:0,ts:''};x.runs++;x.best=Math.max(x.best,e.pct||0);if((e.ts||'')>=x.ts){x.ts=e.ts;x.last=e.pct;x.grade=e.grade;}}
   else if(e.kind==='game_end'&&e.game){const x=o.g[e.game]=o.g[e.game]||{best:null};x.best=better(e.game,x.best,e.score);}});
  const before=JSON.stringify(remote());set(RK,o);return before!==JSON.stringify(o);}).catch(()=>false);
 if(W.LP_RESET&&W.LP_RESET.ready)return W.LP_RESET.ready.then(()=>W.LP_RESET.allowRemote===false?false:go()).catch(()=>false);return go();}
/* ---------- Aufgabentypen ---------- */
const TYPE_LABEL={mc:'Auswahl',tf:'Richtig oder falsch?',gap:'Lückentext',assign:'Zuordnen',match:'Zuordnen',order:'Reihenfolge',free:'Eigene Antwort'};
const T={};
const optsOf=(el,sel)=>[...el.querySelectorAll(sel)];
/* mc */
T.mc={html:(t,k)=>`<div class="er-opts">${perm(t.opts.length,k).map(i=>`<button type="button" class="er-o" data-i="${i}">${t.opts[i]}</button>`).join('')}</div>`,
 read:el=>{const b=el.querySelector('.er-o.sel');return b?+b.dataset.i:null;},
 fill:(el,v)=>optsOf(el,'.er-o').forEach(b=>b.classList.toggle('sel',+b.dataset.i===v)),
 empty:v=>v==null?'Tippe zuerst eine Antwort an.':'',
 grade:(t,v)=>({pts:v===t.a?1:0,sol:`<b>${t.opts[t.a]}</b>`}),
 mark:(el,t,v)=>optsOf(el,'.er-o').forEach(b=>{const i=+b.dataset.i;b.classList.toggle('ok',i===t.a);b.classList.toggle('bad',i===v&&v!==t.a);})};
/* tf */
T.tf={html:()=>`<div class="er-opts er-tfo"><button type="button" class="er-o" data-i="1">✔ Richtig</button><button type="button" class="er-o" data-i="0">✘ Falsch</button></div>`,
 read:el=>T.mc.read(el),fill:(el,v)=>T.mc.fill(el,v),empty:v=>v==null?'Tippe „Richtig“ oder „Falsch“ an.':'',
 grade:(t,v)=>({pts:v===(t.a?1:0)?1:0,sol:`Die Aussage ist <b>${t.a?'richtig':'falsch'}</b>.`}),
 mark:(el,t,v)=>optsOf(el,'.er-o').forEach(b=>{const i=+b.dataset.i,c=t.a?1:0;b.classList.toggle('ok',i===c);b.classList.toggle('bad',i===v&&v!==c);})};
/* gap */
T.gap={html:(t,k)=>`<div class="er-gaptxt">${t.q.replace(/\{(\d+)\}/g,(m,n)=>{const g=t.g[+n];return `<select class="er-g" data-n="${n}" aria-label="Lücke ${+n+1}"><option value="">…</option>${perm(g.o.length,k+n).map(i=>`<option value="${i}">${g.o[i]}</option>`).join('')}</select>`;})}</div>`,
 read:el=>optsOf(el,'.er-g').map(s=>s.value===''?null:+s.value),
 fill:(el,v)=>optsOf(el,'.er-g').forEach((s,i)=>{s.value=v&&v[i]!=null?String(v[i]):'';}),
 empty:v=>!Array.isArray(v)||v.some(x=>x==null)?'Wähle in jeder Lücke ein Wort aus.':'',
 grade:(t,v)=>{const ok=t.g.filter((g,i)=>v[i]===g.a).length;return {pts:ok/t.g.length,sol:t.q.replace(/\{(\d+)\}/g,(m,n)=>`<b>${t.g[+n].o[t.g[+n].a]}</b>`)};},
 mark:(el,t,v)=>optsOf(el,'.er-g').forEach((s,i)=>{s.classList.toggle('ok',v[i]===t.g[i].a);s.classList.toggle('bad',v[i]!==t.g[i].a);})};
/* assign */
T.assign={html:(t,k)=>`<div class="er-asg${t.style==='pm'?' pm':''}">${perm(t.items.length,k).map(i=>`<div class="ea-row" data-i="${i}"><span class="ea-t">${t.items[i][0]}</span><span class="ea-c">${t.cats.map((c,j)=>`<button type="button" class="er-c c${j}" data-c="${j}">${c}</button>`).join('')}</span></div>`).join('')}</div>`,
 read:el=>{const o=new Array(el.querySelectorAll('.ea-row').length).fill(null);optsOf(el,'.ea-row').forEach(r=>{const b=r.querySelector('.er-c.sel');o[+r.dataset.i]=b?+b.dataset.c:null;});return o;},
 fill:(el,v)=>optsOf(el,'.ea-row').forEach(r=>{const x=v?v[+r.dataset.i]:null;r.querySelectorAll('.er-c').forEach(b=>b.classList.toggle('sel',+b.dataset.c===x&&x!=null));}),
 empty:v=>!Array.isArray(v)||v.some(x=>x==null)?'Ordne jede Zeile einer Spalte zu.':'',
 grade:(t,v)=>{const ok=t.items.filter((it,i)=>v[i]===it[1]).length;const bad=t.items.map((it,i)=>[it,i]).filter(([it,i])=>v[i]!==it[1]);
  return {pts:ok/t.items.length,sol:bad.length?`<ul>${bad.map(([it])=>`<li>${it[0]} → <b>${t.cats[it[1]]}</b></li>`).join('')}</ul>`:'',det:`${ok} von ${t.items.length} Zeilen richtig zugeordnet.`};},
 mark:(el,t,v)=>optsOf(el,'.ea-row').forEach(r=>{const i=+r.dataset.i;const ok=v[i]===t.items[i][1];r.classList.toggle('ok',ok);r.classList.toggle('bad',!ok);})};
/* match */
T.match={html:(t,k)=>`<div class="er-mtc">${t.left.map((l,i)=>`<div class="em-row" data-i="${i}"><span class="em-l">${l}</span><select class="er-m" aria-label="${esc(l.replace(/<[^>]+>/g,''))}"><option value="">– wähle –</option>${perm(t.right.length,k).map(j=>`<option value="${j}">${t.right[j]}</option>`).join('')}</select></div>`).join('')}</div>`,
 read:el=>optsOf(el,'.er-m').map(s=>s.value===''?null:+s.value),
 fill:(el,v)=>optsOf(el,'.er-m').forEach((s,i)=>{s.value=v&&v[i]!=null?String(v[i]):'';}),
 empty:v=>!Array.isArray(v)||v.some(x=>x==null)?'Wähle bei jeder Zeile eine Antwort aus.':'',
 grade:(t,v)=>{const ok=t.left.filter((l,i)=>v[i]===t.a[i]).length;const bad=t.left.map((l,i)=>i).filter(i=>v[i]!==t.a[i]);
  return {pts:ok/t.left.length,sol:bad.length?`<ul>${bad.map(i=>`<li>${t.left[i]} → <b>${t.right[t.a[i]]}</b></li>`).join('')}</ul>`:'',det:`${ok} von ${t.left.length} richtig zugeordnet.`};},
 mark:(el,t,v)=>optsOf(el,'.em-row').forEach((r,i)=>{const ok=v[i]===t.a[i];r.classList.toggle('ok',ok);r.classList.toggle('bad',!ok);})};
/* order: Tippe die Schritte in der richtigen Reihenfolge an */
T.order={html:(t,k)=>`<div class="er-ord" data-n="${t.items.length}"><div class="eo-hint">Tippe die Schritte der Reihe nach an. Falsch getippt? Tippe einen Schritt unten wieder an, dann geht er zurück.</div><ol class="eo-a" aria-label="Deine Reihenfolge"></ol><div class="eo-p">${perm(t.items.length,k,true).map(i=>`<button type="button" class="er-op" data-i="${i}">${t.items[i]}</button>`).join('')}</div><button type="button" class="btn small ghost eo-reset">↺ Neu anordnen</button></div>`,
 read:el=>optsOf(el,'.eo-a li').map(l=>+l.dataset.i),
 fill:(el,v)=>{const a=el.querySelector('.eo-a'),p=el.querySelector('.eo-p');const t=null;a.innerHTML='';optsOf(el,'.er-op').forEach(b=>{b.hidden=false;});(v||[]).forEach(i=>ordPlace(el,i));},
 empty:(v,t)=>!Array.isArray(v)||v.length<t.items.length?`Bringe alle ${t.items.length} Schritte in eine Reihenfolge.`:'',
 grade:(t,v)=>{const ok=v.filter((x,i)=>x===i).length;return {pts:ok/t.items.length,sol:`<ol>${t.items.map(x=>`<li>${x}</li>`).join('')}</ol>`,det:`${ok} von ${t.items.length} Schritten stehen an der richtigen Stelle.`};},
 mark:(el,t,v)=>optsOf(el,'.eo-a li').forEach((l,i)=>{l.classList.toggle('ok',v[i]===i);l.classList.toggle('bad',v[i]!==i);})};
function ordPlace(el,i){const b=el.querySelector(`.er-op[data-i="${i}"]`);if(!b)return;b.hidden=true;const li=document.createElement('li');li.dataset.i=i;li.className='er-oa';li.innerHTML=b.innerHTML;el.querySelector('.eo-a').appendChild(li);}
/* free: Schlüsselwort-Prüfung */
const words=s=>norm(s).split(' ').filter(Boolean).length;
function freeCheck(t,txt){
 const n=norm(txt), tokens=n.split(' ').filter(Boolean);
 const joined=norm(String(txt||'').replace(/[-‐‑–—]/g,''));
 return t.keys.map(k=>k.w.some(w=>{
   const term=norm(w).trim();
   if(!term)return false;
   if(/^\s|\s$/.test(w))return n.includes(' '+term+' ');
   if(n.includes(term) || joined.includes(term))return true; // Bisherige Wortstämme und zusammengesetzte Wörter
   const parts=term.split(' ');
   return tokens.some((_,i)=>parts.every((piece,j)=>{
     const token=tokens[i+j];
     if(!token || piece.length<5)return token===piece;
     const limit=piece.length>=9?2:1;
     if(W.LPAnswers.near(token,piece,limit))return true;
     // Schlagwörter sind oft Wortstämme, etwa „abholz“ in „Abholzung“.
     return piece.length>=6 && token.length>piece.length &&
       W.LPAnswers.near(token.slice(0,piece.length),piece,1);
   }));
 }));
}
T.free={html:()=>`<textarea class="er-ta" rows="3" placeholder="Schreibe deine Antwort in ganzen Sätzen …" aria-label="Deine Antwort"></textarea><div class="er-hint">Verwende die passenden <b>Fachwörter</b>. Kleine Schreibfehler und Satzzeichen kosten keine Punkte.</div>`,
 read:el=>el.querySelector('.er-ta').value,fill:(el,v)=>{el.querySelector('.er-ta').value=v||'';},
 empty:v=>words(v)<3?'Schreibe mindestens einen kurzen Satz (ein paar Wörter).':'',
 grade:(t,v)=>{const hit=freeCheck(t,v);const found=hit.filter(Boolean).length;let p=Math.min(1,found/t.need);p=Math.round(p*2)/2;
  const det=`<ul class="er-keys">${t.keys.map((k,i)=>`<li class="${hit[i]?'y':'n'}">${hit[i]?'✔':'○'} ${esc(k.n)}</li>`).join('')}</ul><div class="er-hint">Gefordert: mindestens ${t.need} dieser Gedanken.</div>`;
  return {pts:p,det,sol:`<i>${t.sample}</i>`,solHead:'Beispielantwort'};},
 mark:()=>{}};
const bodyHTML=(t,key)=>{const h=T[t.type];return `<div class="et-q">${t.type==='gap'?'Setze die passenden Wörter ein.':t.q}</div><div class="et-a">${h.html(t,key)}</div>`;};
/* ---------- Auswertung einer Aufgabe ---------- */
const resOf=p=>p>=0.999?'ok':p>0?'half':'bad';
function gradeTask(t,v){const h=T[t.type];try{const e=h.empty(v,t);if(e)return {empty:true,msg:e};const g=h.grade(t,v);const r=resOf(g.pts);g.r=r;g.empty=false;
 g.msg=r==='ok'?'Richtig! ✓':r==='half'?'Teilweise richtig.':'Leider falsch.';return g;}catch(err){return {empty:true,msg:'Bitte die Aufgabe noch einmal beantworten.'};}}
function fbHTML(t,g){let h=`<div class="fb-m fb-${g.r}">${g.r==='ok'?'✅ ':g.r==='half'?'🟡 ':'❌ '}${g.msg}${g.det&&t.type!=='free'?' <span class="fb-s">'+g.det+'</span>':''}</div>`;
 if(t.type==='free'&&g.det)h+=g.det;
 if((g.r!=='ok'||t.type==='free')&&g.sol)h+=`<div class="er-sol"><div class="es-h">${g.solHead||'Richtig wäre'}:</div>${g.sol}</div>`;
 if(t.why)h+=`<div class="er-why">💡 ${t.why}</div>`;
 return h;}
/* ---------- Seiten-Bausteine ---------- */
const ring=(pct,col)=>`<span class="pk-ring" style="--p:${pct||0};--rc:${col}"><b>${pct==null?'–':pct+'<small>%</small>'}</b></span>`;
const hero=(ic,k,t,sub)=>`<section class="list-hero" style="--c:${C1}"><span class="fh-ic">${ic}</span><div>${k?`<div class="ov-k">${k}</div>`:''}<h1>${t}</h1>${sub?`<div class="er-sub">${sub}</div>`:''}</div></section>`;
const merk=open=>`<details class="er-merk"${open?' open':''}><summary><span>📌</span><b>Das solltest du wissen</b><small>die wichtigsten Punkte · zum Auf- und Zuklappen</small></summary>${D.heft}</details>`;
const exCard=c=>`<section class="card er-ex ${c.cls||''}"><h3><span class="ic">${c.ic}</span>${c.t}</h3>${c.html}</section>`;
const GAMES={memory:['🃏','Begriff-Memory','Finde Begriff und Erklärung'],tf:['⚡','Wahr-oder-Falsch-Blitz','60 Sekunden, so viele wie möglich'],pm:['⚖️','Plus-oder-Minus-Blitz','60 Sekunden, Vorteil oder Nachteil?'],wort:['🔤','Wortsalat','Ordne die Buchstaben und tippe das Wort']};
const gameLine=id=>{const b=gameBest(id);return b==null?'Noch nicht gespielt':id==='memory'?`Bestwert: ${b} Züge`:id==='wort'?`Rekord: ${b} Punkte`:`Rekord: ${b}`;};
const gameBtn=(id,les)=>`<button type="button" class="er-gt tap" data-game="${id}"${les?` data-les="${les}"`:''}><span class="g-ic">${GAMES[id][0]}</span><span class="g-t"><b>${GAMES[id][1]}</b><small>${GAMES[id][2]}</small><em>${gameLine(id)}</em></span><span class="g-go">▶</span></button>`;
function pkCard(rel){const dc=doneCount(),n=LS.length,pct=Math.round(dc/n*100);const all=dc===n;const nxt=LS.find(l=>!lessonDone(l.n));const ts=testStat();
 return `<a class="pkcard tap" href="${rel}regenwald-plantagen/" style="--c:${C1}" data-pkg="regenwald-plantagen">
 <span class="pk-top"><span class="pk-date"><b>${n}</b><small>Lektionen</small></span><span class="pk-tb"><span class="pk-t">Regenwald &amp; Plantagen – Hausaufgabenüberprüfung</span><span class="pk-d">zur Hausaufgabenüberprüfung · ca. 2 Stunden</span></span><span class="pk-st ${all?'pk-st-done':'pk-st-up'}">${all?'✓ alles geschafft':'aktuell'}</span></span>
 <span class="pk-chips"><span class="chip">Plantage &amp; 4 Merkmale</span><span class="chip">Ölpalme · Monokultur · Weltmarkt</span><span class="chip">Auch wir &amp; die Abholzung</span><span class="chip">Plus / Minus</span><span class="chip">Düngemittel &amp; Nährstoffkreislauf</span><span class="chip">Probe-HÜ</span><span class="chip">4 Spiele</span></span>
 <span class="pk-stats"><span class="pk-stat">${ring(pct,C1)}<span class="pk-sl"><b>${dc}/${n} Lektionen geschafft</b><small>${nxt?`Als Nächstes: Lektion ${nxt.n}`:ts?`Probe-HÜ: bestes Ergebnis ${ts.best} %`:'Jetzt die Probe-HÜ machen!'}</small></span></span></span>
 <span class="pk-go">Öffnen ›</span></a>`;}
let VIEW='';
function fachPage(){VIEW='ov';const tile=(href,ic,t,c,c2,typ)=>`<a class="ft2 tap" href="${href}" style="--c:${c};--c2:${c2}" data-typ="${typ}"><span class="ft2-ic">${ic}</span><span class="ft2-t">${t}</span></a>`;
 $('#main').innerHTML=`<section class="fach-hero" style="--c:${C1}"><span class="fh-ic">🌍</span><div><h1>Erdkunde</h1></div></section>
 <div class="ft2-grid">${tile('klassenarbeiten/','🎯','Klassenarbeiten','#e11d48','#fb923c','klassenarbeit')}${tile('hausaufgaben/','📝','Hausaufgaben','#0d9488','#4ade80','hausaufgabe')}</div>
 <div class="section-title"><div class="bar"></div><h2>Nächste Hausaufgabenüberprüfung</h2></div><div class="pklist">${pkCard('')}</div>`;}
function listPage(){VIEW='ov';const ka=PG.typ==='klassenarbeit';
 let h=hero(ka?'🎯':'📝','Erdkunde',ka?'Klassenarbeiten':'Hausaufgaben');
 if(ka)h+=`<div class="pk-empty"><div class="pe-art">🎯</div><h2>Noch keine Klassenarbeiten</h2><p>Zum Üben für die nächste Hausaufgabenüberprüfung: das Paket <a href="../regenwald-plantagen/">Regenwald &amp; Plantagen</a> unter Hausaufgaben.</p></div>`;
 else h+=`<div class="section-title"><div class="bar"></div><h2>Aktuell</h2></div><div class="pklist">${pkCard('../')}</div>`;
 $('#main').innerHTML=h;}
/* ---------- Paketseite ---------- */
function pkgPage(){S=null;VIEW='ov';const dc=doneCount(),n=LS.length;const nxt=LS.find(l=>!lessonDone(l.n));const ts=testStat();
 const tiles=LS.map(l=>{const st=lessonStat(l.n),cur=curOf(l.n);const started=answered(cur,l)>0;const ok=st&&st.best>=PASS;
  const badge=ok?`<span class="dt-ok">✓ ${st.best} %</span>`:st?`<span class="dt-go">↻ ${st.best} % – nochmal</span>`:started?`<span class="dt-go">▶ weiter (${answered(cur,l)}/${l.tasks.length})</span>`:(nxt&&nxt.n===l.n?'<span class="dt-new">Als Nächstes</span>':'<span class="dt-open">offen</span>');
  return `<a class="er-les tap${ok?' done':''}${nxt&&nxt.n===l.n?' next':''}" href="#lektion-${l.n}" data-lesson="${l.n}"><span class="dt-n"><small>${l.icon}</small><b>${l.n}</b></span><span class="dt-b"><b>${l.title}</b><small>${l.sub}</small><small class="er-meta">${l.tasks.length} Aufgaben · ca. ${l.min} Min.</small>${badge}</span>${ok?'<span class="dt-check">✓</span>':''}</a>`;}).join('');
 const total=LS.reduce((a,l)=>a+l.tasks.length,0);
 $('#main').innerHTML=`${hero('🌴','Erdkunde · Klasse 6',D.titel,D.untertitel)}
 <div class="card er-intro"><div class="mi-top">${ring(Math.round(dc/n*100),C1)}<div><b>${dc} von ${n} Lektionen geschafft</b><p>Hier übst du alles Wichtige zu <b>Plantagen</b> und zum <b>tropischen Regenwald</b>: Was eine Plantage ist, warum auch wir mit der Abholzung zu tun haben, Vorteile und Nachteile, und den Nährstoffkreislauf. Jede Lektion beginnt mit einer <b>Erklärseite</b> und Beispielen, dann kommen Aufgaben, Zuordnungen, Reihenfolgen und Fragen mit eigener Antwort. Zusätzlich gibt es ein <b>Spiel</b>. Zum Schluss: die <b>Probe-HÜ</b> mit gemischten Fragen.</p></div></div>
 ${nxt?`<a class="btn big" href="#lektion-${nxt.n}">▶ Lektion ${nxt.n} starten</a>`:`<a class="btn big" href="#test">📝 Probe-HÜ starten</a>`}</div>
 <div class="section-title"><div class="bar"></div><h2>Lektionen</h2></div><div class="er-les-grid">${tiles}</div>
 <div class="section-title"><div class="bar"></div><h2>Probe-HÜ</h2></div>
 <a class="er-test tap" href="#test"><span class="et-ic">📝</span><span class="et-b"><b>Probe-HÜ: ${D.test.n} gemischte Fragen</b><small>Wie in der Hausaufgabenüberprüfung: erst alles beantworten, dann auswerten · ca. ${D.test.min} Minuten · bei jedem Start neue Mischung${ts?` · bestes Ergebnis ${ts.best} % (Note ${ts.grade})`:''}</small></span><span class="pk-go">Starten ›</span></a>
 <div class="section-title"><div class="bar"></div><h2>Spiele</h2></div><div class="er-games">${Object.keys(GAMES).map(id=>gameBtn(id)).join('')}</div>
 <div class="section-title"><div class="bar"></div><h2>Spickzettel</h2></div>${merk(false)}
 <p class="er-note">Im Paket sind ${total} Aufgaben + 4 Spiele. Ein Haken ✓ gibt es ab ${PASS} % („verstanden“). Alle Fragen und Erklärungen stehen in der App.</p>`;
 document.title='Regenwald & Plantagen · Erdkunde · Arjens Lernportal';wireGames($('#main'));window.scrollTo(0,0);}
/* ---------- Aufgaben-Karten & Verdrahtung ---------- */
let S=null; // aktuelle Lektion/Probe {mode,n,...}
function taskCard(t,i,key,state,opt){opt=opt||{};const done=state&&state.r&&!opt.test;
 return `<div class="er-task${done?' st-'+state.r:''}" id="t-${esc(key)}" data-k="${esc(key)}" data-type="${t.type}">
 <div class="et-h"><span class="et-no">${i}</span><span class="et-ty">${TYPE_LABEL[t.type]}</span>${opt.tag?`<span class="et-tag">${opt.tag}</span>`:''}${done&&!opt.practice?`<span class="et-pt">${fmt1(state.first)} P</span>`:''}</div>
 ${bodyHTML(t,key)}
 ${opt.test?'':`<div class="et-act"><button type="button" class="btn small chk" data-k="${esc(key)}">Prüfen</button></div>`}
 <div class="et-fb" aria-live="polite"></div></div>`;}
function lock(el,on){el.classList.toggle('locked',on);el.querySelectorAll('select,textarea,.chk,.eo-reset').forEach(x=>{x.disabled=on;});}
function showFb(el,t,v,g,anim){if(v!=null)T[t.type].mark(el,t,v);el.classList.remove('st-ok','st-half','st-bad');el.classList.add('st-'+g.r);
 const fb=el.querySelector('.et-fb');fb.innerHTML=fbHTML(t,g)+(g.r!=='ok'&&el.dataset.again!=='no'?`<button type="button" class="btn small ghost again" data-k="${esc(el.dataset.k)}">✏️ Nochmal versuchen</button>`:'');
 lock(el,true);if(anim)fb.classList.add('pop');}
function unmark(el){el.querySelectorAll('.ok,.bad').forEach(x=>x.classList.remove('ok','bad'));el.classList.remove('st-ok','st-half','st-bad');}
function wire(root,find,cb){
 root.addEventListener('click',e=>{const el=e.target.closest('.er-task');if(!el)return;
  const ag=e.target.closest('.again');if(ag){lock(el,false);unmark(el);el.querySelector('.et-fb').innerHTML='';const f=el.querySelector('select,textarea');if(f&&f.focus)f.focus();return;}
  if(el.classList.contains('locked'))return;
  const o=e.target.closest('.er-o');if(o){const grp=o.parentNode;grp.querySelectorAll('.er-o').forEach(x=>x.classList.remove('sel'));o.classList.add('sel');return;}
  const c=e.target.closest('.er-c');if(c){c.parentNode.querySelectorAll('.er-c').forEach(x=>x.classList.remove('sel'));c.classList.add('sel');return;}
  const op=e.target.closest('.er-op');if(op){ordPlace(el.querySelector('.er-ord'),+op.dataset.i);return;}
  const oa=e.target.closest('.er-oa');if(oa){const box=el.querySelector('.er-ord');const b=box.querySelector(`.er-op[data-i="${oa.dataset.i}"]`);if(b)b.hidden=false;oa.remove();return;}
  if(e.target.closest('.eo-reset')){const box=el.querySelector('.er-ord');box.querySelector('.eo-a').innerHTML='';box.querySelectorAll('.er-op').forEach(b=>{b.hidden=false;});return;}
  const ck=e.target.closest('.chk');if(ck){cb(ck.dataset.k,find(ck.dataset.k));}});}
const readTask=(el,t)=>T[t.type].read(el);
/* ---------- Erklärseite einer Lektion ---------- */
function lessonPage(n){const l=LS.find(x=>x.n===n);if(!l){location.hash='';return;}S=null;VIEW='lesson';
 const st=lessonStat(n),cur=curOf(n);const started=answered(cur,l)>0;
 $('#main').innerHTML=`${hero(l.icon,`Lektion ${n} von ${LS.length} · Schritt 1: Erklärung`,l.title,l.sub)}
 <div class="er-steps2"><span class="on">1 · Erklärung &amp; Beispiele</span><span>2 · ${l.tasks.length} Aufgaben</span><span>3 · Spiel</span></div>
 <div class="card er-lead"><p>${l.intro}</p><p class="soft">Lies dir die Karten in Ruhe durch (ca. 5 Minuten). Danach kommen die Aufgaben${started?' – du hast schon '+answered(cur,l)+' beantwortet':''}.</p></div>
 ${l.explain.map(exCard).join('')}
 <div class="er-go"><a class="btn big" href="#lektion-${n}/aufgaben">▶ ${started&&!(cur&&cur.ended)?'Weiter mit den Aufgaben':'Weiter zu den Aufgaben'} (${l.tasks.length})</a><a class="btn ghost" href="#">Zur Übersicht</a></div>
 ${st?`<p class="er-note">Dein bestes Ergebnis in dieser Lektion: <b>${st.best} %</b>${st.best>=PASS?' ✓ verstanden':''}.</p>`:''}`;
 document.title=`Lektion ${n}: ${l.title} · Erdkunde · Arjens Lernportal`;window.scrollTo(0,0);}
/* ---------- Aufgabenseite ---------- */
function tasksPage(n){const l=LS.find(x=>x.n===n);if(!l){location.hash='';return;}
 let cur=curOf(n);if(!cur){cur={start:Date.now(),a:{}};}
 S={mode:'main',n,l,cur};VIEW='tasks';
 let i=0,last='',body='';l.tasks.forEach(t=>{if(t.sec!==last){if(last)body+='</div>';body+=`<div class="er-sec"><h3><span>${t.sec}</span>${esc(l.secs[t.sec]||'')}</h3>`;last=t.sec;}i++;body+=taskCard(t,i,t.id,cur.a[t.id]);});body+='</div>';
 $('#main').innerHTML=`${hero(l.icon,`Lektion ${n} von ${LS.length} · Schritt 2: Aufgaben`,l.title,`${l.tasks.length} Aufgaben · ca. ${l.min} Minuten`)}
 <details class="er-merk er-back"><summary><span>📖</span><b>Erklärung noch einmal ansehen</b><small>zum Aufklappen</small></summary>${l.explain.map(exCard).join('')}</details>
 ${merk(false)}
 <div class="er-bar" id="erbar"><div class="mb-p"><i style="width:0"></i></div><span class="mb-t"></span><a class="mb-back" href="#">Übersicht</a></div>
 <div id="tasks">${body}</div><div id="result"></div>
 <div class="card er-game"><h3><span class="ic">🎮</span>Spiel zur Lektion <small class="soft">– freiwillig</small></h3><div class="er-games">${(l.games||[]).map(g=>gameBtn(g,n)).join('')}</div></div>`;
 document.title=`Aufgaben: ${l.title} · Erdkunde · Arjens Lernportal`;
 l.tasks.forEach(t=>{const st=cur.a[t.id];if(st){try{const el=$('#t-'+t.id);T[t.type].fill(el,st.v);const g=gradeTask(t,st.v);if(!g.empty)showFb(el,t,st.v,g,false);}catch(err){}}});
 wire($('#tasks'),k=>l.tasks.find(t=>t.id===k),onCheck);wireGames($('#main'));
 updBar();
 const allNow=l.tasks.every(t=>cur.a[t.id]);
 if(allNow&&!cur.ended){cur.ended=true;cur.secs=Math.round((Date.now()-cur.start)/1000);saveCur(n,cur);finishLesson();}
 else if(cur.ended)showResult(false);window.scrollTo(0,0);}
function score(cur,l){let p=0;l.tasks.forEach(t=>{const st=cur.a[t.id];if(st)p+=st.first;});return p;}
function updBar(){const cur=S.cur,l=S.l;const k=l.tasks.filter(t=>cur.a[t.id]).length;const p=score(cur,l);const b=$('#erbar');if(!b)return;
 b.querySelector('i').style.width=Math.round(k/l.tasks.length*100)+'%';b.querySelector('.mb-t').innerHTML=`<b>${k}/${l.tasks.length}</b> geprüft · ${fmt1(p)} P`;}
function onCheck(k,t){const el=$('#t-'+k);const v=readTask(el,t);const g=gradeTask(t,v);
 if(g.empty){el.querySelector('.et-fb').innerHTML=`<div class="fb-m fb-info">ℹ️ ${g.msg}</div>`;return;}
 const cur=S.cur;const prev=cur.a[k];const first=prev?prev.first:g.pts;
 cur.a[k]={v,pts:g.pts,r:g.r,first};saveCur(S.n,cur);
 if(!prev)logEv({kind:'answer',lesson:S.n,task:k,type:t.type,res:g.r,pts:g.pts});
 showFb(el,t,v,g,true);
 const pt=el.querySelector('.et-pt');if(!pt){const h=el.querySelector('.et-h');const s=document.createElement('span');s.className='et-pt';s.textContent=fmt1(first)+' P';h.appendChild(s);}else pt.textContent=fmt1(first)+' P';
 updBar();
 const all=S.l.tasks.every(x=>cur.a[x.id]);
 if(all&&!cur.ended){cur.ended=true;cur.secs=Math.round((Date.now()-cur.start)/1000);saveCur(S.n,cur);finishLesson();}else if(all)showResult(false);}
function finishLesson(){const cur=S.cur,l=S.l;const p=score(cur,l),max=l.tasks.length;const pct=Math.round(p/max*100);
 const D_=store();D_.l=D_.l||{};const o=D_.l[S.n]||{best:0,runs:0};o.runs=(o.runs||0)+1;o.best=Math.max(o.best||0,pct);o.last=pct;o.ts=new Date().toISOString();D_.l[S.n]=o;set(SK,D_);
 const wrongIds=l.tasks.filter(t=>cur.a[t.id].first<0.999).map(t=>t.id);
 logEv({kind:'lesson_end',lesson:S.n,pts:p,max,pct,secs:cur.secs,wrong:wrongIds,flush:true});showResult(true);}
function showResult(fresh){const cur=S.cur,l=S.l;const p=score(cur,l),max=l.tasks.length;const pct=Math.round(p/max*100);
 const wr=l.tasks.filter(t=>cur.a[t.id]&&cur.a[t.id].first<0.999);const mm=Math.floor((cur.secs||0)/60);const ok=pct>=PASS;
 const praise=pct>=92?'Hervorragend! 🌟':ok?'Verstanden – mit den Fehlern unten wird es noch besser.':pct>=50?'Schon ordentlich – lies die Erklärung noch einmal und wiederhole die Fehler.':'Nicht aufgeben – lies die Erklärung noch einmal in Ruhe und wiederhole dann die Fehler.';
 const secs={};wr.forEach(t=>{secs[TYPE_LABEL[t.type]]=1;});const next=LS.find(x=>x.n===S.n+1);
 $('#result').innerHTML=`<div class="card er-res${fresh?' pop':''}" id="res"><h3><span class="ic">🏁</span>Ergebnis Lektion ${S.n}</h3>
 <div class="mr-top">${ring(pct,ok?'#16a34a':pct>=50?'#d97706':'#c8102e').replace('pk-ring','pk-ring big')}<div><div class="mr-pts"><b>${fmt1(p)}</b> von ${max} Punkten</div><div class="mr-grade">${ok?'<b class="g-ok">✓ verstanden</b>':'<b class="g-no">noch nicht ganz</b>'} · ${pct} %${cur.secs?` · ${mm} Min.`:''}</div><div>${praise}</div></div></div>
 ${wr.length?`<p><b>${wr.length} Aufgabe${wr.length===1?'':'n'}</b> nicht ganz richtig. Aufgabenarten: ${Object.keys(secs).map(x=>`<span class="chip">${esc(x)}</span>`).join(' ')}</p><button class="btn big" id="repBtn" type="button">🔁 Falsche Aufgaben wiederholen</button>`:'<p><b>Alles beim ersten Versuch richtig!</b> 🎉</p>'}
 <div class="mr-act"><a class="btn ghost" href="#">Zur Übersicht</a><button class="btn ghost" id="newBtn" type="button">↺ Lektion neu starten</button>${next?`<a class="btn ghost" href="#lektion-${next.n}">Lektion ${next.n} ›</a>`:'<a class="btn ghost" href="#test">Probe-HÜ ›</a>'}</div></div>`;
 const rb=$('#repBtn');if(rb)rb.onclick=()=>repeatWrong();
 $('#newBtn').onclick=()=>{if(!confirm('Lektion '+S.n+' neu starten? Deine Antworten werden gelöscht (das Ergebnis bleibt gespeichert).'))return;saveCur(S.n,null);tasksPage(S.n);};
 if(fresh)setTimeout(()=>{const r=$('#res');if(r&&r.scrollIntoView)r.scrollIntoView({behavior:'smooth',block:'start'});},150);}
function repeatWrong(){const cur=S.cur,l=S.l;const wr=l.tasks.filter(t=>cur.a[t.id]&&cur.a[t.id].first<0.999);S.mode='rep';const rep={};const find=k=>wr.find(t=>'r-'+t.id===k);
 $('#tasks').innerHTML=`<div class="card er-rep"><h3><span class="ic">🔁</span>Wiederholung: ${wr.length} Aufgabe${wr.length===1?'':'n'}</h3><p>Probiere die Aufgaben noch einmal ganz neu. Das zählt nicht mehr für das Ergebnis – es geht ums Verstehen.</p><div class="rep-st"></div></div><div class="er-sec">${wr.map((t,i)=>taskCard(t,i+1,'r-'+t.id,null,{practice:true})).join('')}</div>`;
 $('#result').innerHTML=`<div class="mr-act"><button class="btn ghost" id="backRes" type="button">‹ Zurück zum Ergebnis</button></div>`;
 $('#backRes').onclick=()=>{S.mode='main';tasksPage(S.n);};
 const Tn=$('#tasks');const nt=Tn.cloneNode(true);Tn.parentNode.replaceChild(nt,Tn);
 wire(nt,find,(k,t)=>{const el=$('#t-'+k);const v=readTask(el,t);const g=gradeTask(t,v);if(g.empty){el.querySelector('.et-fb').innerHTML=`<div class="fb-m fb-info">ℹ️ ${g.msg}</div>`;return;}
  rep[k]=g.r;logEv({kind:'repeat',lesson:S.n,task:t.id,res:g.r});showFb(el,t,v,g,true);
  const ok=wr.filter(x=>rep['r-'+x.id]==='ok').length;$('.rep-st').innerHTML=`<b>${ok}/${wr.length}</b> jetzt richtig${ok===wr.length?' – alle Fehler verbessert! 🎉':''}`;});
 $('#erbar').style.display='none';window.scrollTo(0,0);}
/* ---------- Probe-HÜ ---------- */
function pickTest(){const per=D.test.per,out=[];LS.forEach((l,i)=>{const pool=l.tasks.filter(t=>t.type!=='order');const k=Math.min(per[i]||0,pool.length);const free=shuffle(pool.filter(t=>t.type==='free'));const rest=shuffle(pool.filter(t=>t.type!=='free'));
  const take=[];if(free.length&&k>0)take.push(free[0]);rest.slice(0,k-take.length).forEach(t=>take.push(t));while(take.length<k&&free.length>take.length)take.push(free[take.length]);
  shuffle(take).forEach(t=>out.push({t,l:l.n}));});return out;}
function testPage(){const items=pickTest();S={mode:'test',items,start:Date.now(),done:false};VIEW='test';
 const body=items.map((x,i)=>taskCard(x.t,i+1,'x-'+x.t.id,null,{test:true,tag:`Lektion ${x.l}`})).join('');
 $('#main').innerHTML=`${hero('📝','Erdkunde · Probe-HÜ','Probe-HÜ: Regenwald & Plantagen',`${items.length} gemischte Fragen · ca. ${D.test.min} Minuten`)}
 <div class="card er-intro"><p><b>So geht’s:</b> Beantworte alle Fragen ohne nachzuschlagen. Erst ganz unten tippst du auf <b>Auswerten</b> – dann siehst du, was richtig war, mit Erklärungen und einer Note. Bei jedem Start sind die Fragen neu gemischt. Wenn du die Seite verlässt, geht diese Probe verloren.</p></div>
 <div class="er-bar" id="erbar"><div class="mb-p"><i style="width:0"></i></div><span class="mb-t"></span><a class="mb-back" href="#">Abbrechen</a></div>
 <div id="tasks"><div class="er-sec">${body}</div></div>
 <div class="er-go"><button class="btn big" id="evalBtn" type="button">✅ Auswerten</button></div><div id="result"></div>`;
 document.title='Probe-HÜ · Erdkunde · Arjens Lernportal';
 const find=k=>{const x=items.find(y=>'x-'+y.t.id===k);return x&&x.t;};wire($('#tasks'),find,()=>{});
 const upd=()=>{let a=0;items.forEach(x=>{const el=$('#t-x-'+x.t.id);if(!el)return;const e=T[x.t.type].empty(T[x.t.type].read(el),x.t);if(!e)a++;});const b=$('#erbar');if(b){b.querySelector('i').style.width=Math.round(a/items.length*100)+'%';b.querySelector('.mb-t').innerHTML=`<b>${a}/${items.length}</b> beantwortet`;}};
 $('#tasks').addEventListener('click',()=>setTimeout(upd,0));$('#tasks').addEventListener('input',upd);$('#tasks').addEventListener('change',upd);upd();
 $('#evalBtn').onclick=()=>{const open=items.filter(x=>{const el=$('#t-x-'+x.t.id);return T[x.t.type].empty(T[x.t.type].read(el),x.t);}).length;if(open&&!confirm(open+' Frage'+(open===1?'':'n')+' noch nicht beantwortet (zählt 0 Punkte). Trotzdem auswerten?'))return;evalTest();};
 window.scrollTo(0,0);}
function evalTest(){const items=S.items;let p=0;const wrong=[];const lp={};
 items.forEach((x,i)=>{const el=$('#t-x-'+x.t.id);const v=T[x.t.type].read(el);const e=T[x.t.type].empty(v,x.t);let g;
  if(e){g={pts:0,r:'bad',msg:'Nicht beantwortet.',sol:solOnly(x.t)};}
  else g=gradeTask(x.t,v);
  el.dataset.again='no';showFb(el,x.t,e?null:v,g,false);p+=g.pts;if(g.pts<0.999){wrong.push(x.t.id);lp[x.l]=(lp[x.l]||0)+1;}});
 S.done=true;const max=items.length,pct=Math.round(p/max*100),gr=grade(pct);const secs=Math.round((Date.now()-S.start)/1000);
 const D_=store();const o=D_.t||{best:0,runs:0};o.runs=(o.runs||0)+1;o.best=Math.max(o.best||0,pct);o.last=pct;o.grade=gr;o.ts=new Date().toISOString();D_.t=o;set(SK,D_);
 logEv({kind:'test_end',pts:p,max,pct,grade:gr,secs,wrong,flush:true});
 const ok=pct>=PASS;const praise=pct>=92?'Hervorragend! Du bist bereit für die HÜ. 🌟':ok?'Gut! Schau dir die Erklärungen bei den Fehlern an.':'Noch nicht sicher – wiederhole die Lektionen mit Fehlern (unten) und probiere die Probe-HÜ danach noch einmal.';
 const less=Object.keys(lp).map(n=>`<a class="chip" href="#lektion-${n}">Lektion ${n} wiederholen (${lp[n]} Fehler)</a>`).join(' ');
 $('#evalBtn').parentNode.style.display='none';$('#erbar').style.display='none';
 $('#result').innerHTML=`<div class="card er-res pop" id="res"><h3><span class="ic">🏁</span>Ergebnis Probe-HÜ</h3>
 <div class="mr-top">${ring(pct,ok?'#16a34a':pct>=50?'#d97706':'#c8102e').replace('pk-ring','pk-ring big')}<div><div class="mr-pts"><b>${fmt1(p)}</b> von ${max} Punkten</div><div class="mr-grade">Note <b>${gr}</b> · ${pct} %${secs?` · ${Math.max(1,Math.round(secs/60))} Min.`:''}</div><div>${praise}</div></div></div>
 ${less?`<p>${less}</p>`:'<p><b>Alles richtig!</b> 🎉</p>'}
 <p class="soft">Oben bei jeder Frage siehst du, was richtig war, und eine Erklärung.</p>
 <div class="mr-act"><button class="btn big" id="againT" type="button">↺ Neue Probe-HÜ</button><a class="btn ghost" href="#">Zur Übersicht</a></div></div>`;
 $('#againT').onclick=()=>testPage();
 setTimeout(()=>{const r=$('#res');if(r&&r.scrollIntoView)r.scrollIntoView({behavior:'smooth',block:'start'});},150);}
function solOnly(t){const h=T[t.type];let v;
 if(t.type==='mc')return `<b>${t.opts[t.a]}</b>`;if(t.type==='tf')return `Die Aussage ist <b>${t.a?'richtig':'falsch'}</b>.`;
 if(t.type==='gap')return t.q.replace(/\{(\d+)\}/g,(m,n)=>`<b>${t.g[+n].o[t.g[+n].a]}</b>`);
 if(t.type==='assign')return `<ul>${t.items.map(it=>`<li>${it[0]} → <b>${t.cats[it[1]]}</b></li>`).join('')}</ul>`;
 if(t.type==='match')return `<ul>${t.left.map((l,i)=>`<li>${l} → <b>${t.right[t.a[i]]}</b></li>`).join('')}</ul>`;
 if(t.type==='order')return `<ol>${t.items.map(x=>`<li>${x}</li>`).join('')}</ol>`;
 return `<i>${t.sample}</i>`;}
/* ---------- Spiele ---------- */
function wireGames(){}
document.addEventListener('click',e=>{const b=e.target.closest('[data-game]');if(!b||document.querySelector('.er-ov'))return;playGame(b.dataset.game,b.dataset.les?+b.dataset.les:null);});
function overlay(){const ov=document.createElement('div');ov.className='er-ov';document.body.appendChild(ov);return ov;}
function saveGame(id,score){const D_=store();D_.g=D_.g||{};const o=D_.g[id]||{best:null,plays:0};o.plays=(o.plays||0)+1;const old=gameBest(id);o.best=better(id,o.best,score);D_.g[id]=o;set(SK,D_);logEv({kind:'game_end',game:id,score,flush:true});return old;}
function refreshGames(){$$('.er-gt').forEach(b=>{const em=b.querySelector('em');if(em)em.textContent=gameLine(b.dataset.game);});}
function pool(list,les,min){const f=les?list.filter(x=>x[x.length-1]===les):list;return f.length>=min?f:list;}
function playGame(id,les){if(id==='memory')return gMemory(les);if(id==='wort')return gWort(les);return gBlitz(id,les);}
function gMemory(les){const ov=overlay();const P=shuffle(pool(D.games.memory,les,5)).slice(0,6);
 const cards=shuffle(P.flatMap((p,i)=>[{id:i,t:p[0],k:'t'},{id:i,t:p[1],k:'d'}]));let open=[],moves=0,found=0,busy=false;
 const close=()=>{ov.remove();refreshGames();};
 ov.innerHTML=`<div class="ov-box wide"><div class="ov-top"><span>🃏 Züge: <b id="mvN">0</b></span><span>Paare: <b id="mvF">0</b>/${P.length}</span><button class="ov-x" aria-label="Spiel beenden">✕</button></div><p class="ov-p">Finde Begriff und passende Erklärung.</p><div class="mem-grid">${cards.map((c,i)=>`<button type="button" class="mem-c ${c.k}" data-i="${i}"><span class="mf-back">?</span><span class="mf-front">${esc(c.t)}</span></button>`).join('')}</div></div>`;
 ov.querySelector('.ov-x').onclick=close;
 ov.querySelectorAll('.mem-c').forEach(b=>b.onclick=()=>{if(busy||b.classList.contains('open')||b.classList.contains('match'))return;b.classList.add('open');open.push(b);
  if(open.length===2){moves++;ov.querySelector('#mvN').textContent=moves;const [a,c]=open.map(x=>cards[+x.dataset.i]);
   if(a.id===c.id){open.forEach(x=>{x.classList.add('match');});open=[];found++;ov.querySelector('#mvF').textContent=found;
    if(found===P.length){const old=saveGame('memory',moves);setTimeout(()=>{ov.querySelector('.ov-box').innerHTML=`<h2>🎉 Geschafft!</h2><p class="ov-big">${moves}</p><p>Züge${old==null||moves<old?' – <b>neuer Bestwert!</b> 🏆':` (Bestwert: ${old})`}</p><div class="mr-act"><button class="btn red" id="ovAgain">Nochmal</button><button class="btn ghost" id="ovClose">Schließen</button></div>`;ov.querySelector('#ovAgain').onclick=()=>{ov.remove();gMemory(les);};ov.querySelector('#ovClose').onclick=close;},500);}}
   else{busy=true;setTimeout(()=>{open.forEach(x=>x.classList.remove('open'));open=[];busy=false;},950);}}});}
function gBlitz(id,les){const ov=overlay();
 let items,labels;
 if(id==='tf'){items=pool(D.games.tf,les,8).map(x=>({q:x[0],a:x[1]?1:0,why:x[2]}));labels=['✘ Falsch','✔ Richtig'];}
 else{items=D.games.pm.map(x=>({q:x[0],a:x[1]===0?1:0,why:''}));labels=['− Minus','＋ Plus'];}
 let order=shuffle(items),ix=0,score=0,left=60,tm=null,lockd=false;const close=()=>{clearInterval(tm);ov.remove();refreshGames();};
 const title=id==='tf'?'⚡ Wahr-oder-Falsch-Blitz':'⚖️ Plus-oder-Minus-Blitz';
 const end=()=>{clearInterval(tm);const old=saveGame(id,score);ov.innerHTML=`<div class="ov-box"><h2>⏱ Zeit um!</h2><p class="ov-big">${score}</p><p>richtige Antworten${old==null||score>old?' – <b>neuer Rekord!</b> 🏆':` (Rekord: ${old})`}</p><div class="mr-act"><button class="btn red" id="ovAgain">Nochmal</button><button class="btn ghost" id="ovClose">Schließen</button></div></div>`;ov.querySelector('#ovAgain').onclick=()=>{ov.remove();gBlitz(id,les);};ov.querySelector('#ovClose').onclick=close;};
 const show=()=>{if(ix>=order.length){order=shuffle(items);ix=0;}const q=order[ix++];lockd=false;
  ov.innerHTML=`<div class="ov-box"><div class="ov-top"><span>⏱ <b id="ovT">${left}</b> s</span><span>⭐ <b>${score}</b></span><button class="ov-x" aria-label="Spiel beenden">✕</button></div><div class="ov-q txt">${q.q}</div><div class="ov-opts">${labels.map((l,i)=>`<button type="button" class="ov-o ${id==='pm'?(i?'pl':'mi'):''}" data-i="${i}">${l}</button>`).join('')}</div><div class="ov-fb"></div></div>`;
  ov.querySelector('.ov-x').onclick=close;
  ov.querySelectorAll('.ov-o').forEach(b=>b.onclick=()=>{if(lockd)return;lockd=true;const ok=+b.dataset.i===q.a;
   if(ok){score++;b.classList.add('ok');setTimeout(()=>{if(left>0)show();},280);}
   else{b.classList.add('bad');ov.querySelectorAll('.ov-o').forEach(x=>{if(+x.dataset.i===q.a)x.classList.add('ok');});if(q.why)ov.querySelector('.ov-fb').innerHTML='💡 '+q.why;setTimeout(()=>{if(left>0)show();},q.why?1700:900);}});};
 ov.innerHTML=`<div class="ov-box"><h2>${title}</h2><p>60 Sekunden – tippe jeweils die richtige Antwort an.${id==='tf'?'':'<br>Gehört die Aussage zu den Vorteilen (Plus) oder zu den Nachteilen (Minus) der Plantage?'}</p><div class="mr-act"><button class="btn red big" id="ovGo">Los!</button><button class="btn ghost" id="ovNo">Abbrechen</button></div></div>`;
 ov.querySelector('#ovNo').onclick=close;
 ov.querySelector('#ovGo').onclick=()=>{show();tm=setInterval(()=>{left--;const t=ov.querySelector('#ovT');if(t)t.textContent=left;if(left<=0)end();},1000);};}
function gWort(les){const ov=overlay();const P=shuffle(pool(D.games.wort,les,6)).slice(0,8);let ix=0,score=0,hint=0,tries=0;const close=()=>{ov.remove();refreshGames();};
 const scr=w=>{const L=w.toUpperCase().split('');for(let k=0;k<20;k++){const s=shuffle(L);if(s.join('')!==L.join(''))return s;}return L;};
 const show=()=>{const [w,clue]=P[ix];hint=0;tries=0;
  ov.innerHTML=`<div class="ov-box wide"><div class="ov-top"><span>🔤 Wort ${ix+1}/${P.length}</span><span>⭐ <b>${score}</b></span><button class="ov-x" aria-label="Spiel beenden">✕</button></div><p class="ov-p">Tipp: ${esc(clue)}</p><div class="wo-let">${scr(w).map(c=>`<span>${esc(c)}</span>`).join('')}</div><input class="wo-in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Wort eintippen" aria-label="Lösungswort"><div class="wo-h"></div><div class="mr-act"><button class="btn red" id="woOk" type="button">Prüfen</button><button class="btn ghost" id="woHint" type="button">💡 Buchstabe verraten (−1 Punkt)</button></div></div>`;
  ov.querySelector('.ov-x').onclick=close;const inp=ov.querySelector('.wo-in');inp.focus();
  const nrm=s=>norm(s).replace(/ /g,'');
  const next=()=>{ix++;if(ix>=P.length)end();else show();};
  const check=()=>{const v=inp.value;if(!v.trim())return;if(nrm(v) && W.LPAnswers.near(nrm(v),nrm(w),nrm(w).length>=9?2:nrm(w).length>=4?1:0)){score+=Math.max(1,2-(hint?1:0)-(tries?1:0));ov.querySelector('.wo-h').innerHTML=`✅ Richtig: <b>${esc(w)}</b>`;setTimeout(next,700);}
   else{tries++;inp.classList.add('shake');setTimeout(()=>inp.classList.remove('shake'),400);ov.querySelector('.wo-h').innerHTML='❌ Noch nicht. Versuch es noch einmal oder nimm einen Tipp.';}};
  ov.querySelector('#woOk').onclick=check;inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();check();}});
  ov.querySelector('#woHint').onclick=()=>{hint=Math.min(hint+1,w.length);ov.querySelector('.wo-h').innerHTML=`💡 Das Wort beginnt mit: <b>${esc(w.slice(0,hint))}</b>`;};};
 const end=()=>{const max=P.length*2;const old=saveGame('wort',score);ov.innerHTML=`<div class="ov-box"><h2>🎉 Fertig!</h2><p class="ov-big">${score}</p><p>von ${max} Punkten${old==null||score>old?' – <b>neuer Rekord!</b> 🏆':` (Rekord: ${old})`}</p><div class="mr-act"><button class="btn red" id="ovAgain">Nochmal</button><button class="btn ghost" id="ovClose">Schließen</button></div></div>`;ov.querySelector('#ovAgain').onclick=()=>{ov.remove();gWort(les);};ov.querySelector('#ovClose').onclick=close;};
 show();}
/* ---------- Router ---------- */
function route(){if(PG.mode==='fach')return fachPage();if(PG.mode==='list')return listPage();
 const h=location.hash;let m=/^#lektion-(\d+)\/aufgaben/.exec(h);if(m)return tasksPage(+m[1]);m=/^#lektion-(\d+)/.exec(h);if(m)return lessonPage(+m[1]);if(h==='#test')return testPage();pkgPage();}
W.ER={route,norm,store,lessonStat,testStat,DATA:D,T,freeCheck,gradeTask,score};
if(W.LOG&&W.LOG.attach)W.LOG.attach(DOC);
route();W.addEventListener('hashchange',route);
syncRemote().then(ch=>{if(ch&&VIEW==='ov')route();});
})();
