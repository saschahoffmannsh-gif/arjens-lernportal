/* ===================== LERN-ENGINE (gemeinsam für alle Lektionen) ===================== */
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const L=window.LESSON, CHAPTERS=window.CHAPTERS, TRACKS=window.TRACKS||{}, WRITERS=window.WRITERS||{}, TEST_EX=window.TEST_EX||[];
const {esc,strip,ttsText,akey,H,diagnose,hlDiff,DN}=window;
const main=$('#main');
/* Sprache der Lektion (Standard Französisch; Englisch-Lektionen setzen window.LANG vorher) */
const LANG=Object.assign({name:'Französisch',tts:'fr-FR',acc:['é','è','ê','à','ç','’'],orderTip:'Im Französischen steht meist <b>wer</b> (Subjekt) → <b>Verb</b> → <b>Rest</b> – wie im Deutschen.',praise:['Super, richtig!','Très bien!','Genau!','Bravo!','Parfait!','Klasse!','Excellent!'],end:['Excellent! Das sitzt!','Très bien! Schon richtig gut.','Pas mal! Noch ein bisschen üben.','Courage! Schau dir die Kapitel noch einmal an.'],allOk:'Alles richtig – fantastique!',tfSub:'Tippe bei jedem Satz auf <b>vrai</b> (richtig) oder <b>faux</b> (falsch).'},window.LANG||{});
const KEY='fr_lekt_'+L.slug+'_v2', OLDKEY='fr_lekt_'+L.slug+'_v1', WKEY=OLDKEY; // WKEY: eigene Texte bleiben unter dem alten Schlüssel
let P=load();
function blank(){return {v:2,ch:{},asked:{},test:{best:null,stars:0,runs:0,pts:null}};}
/* v1 → v2: Bestwerte, Durchläufe und Test bleiben; bisher gelöste Aufgaben gelten als „schon gestellt“ */
function migrate(){try{const o=JSON.parse(localStorage.getItem(OLDKEY)||'null');if(!o||typeof o!=='object')return null;const p=blank();
 Object.entries(o.ch||{}).forEach(([id,c])=>{if(!c)return;p.ch[id]={seen:!!c.seen,best:+c.best||0,runs:+c.runs||0,solved:{}};Object.keys(c.solved||{}).forEach(k=>{p.asked[k]=1;});});
 if(o.test&&typeof o.test==='object')p.test=Object.assign(p.test,{best:o.test.best??null,stars:+o.test.stars||0,runs:+o.test.runs||0});
 localStorage.setItem(KEY,JSON.stringify(p));localStorage.removeItem(OLDKEY);return p;}catch(e){try{localStorage.removeItem(OLDKEY);}catch(x){}return null;}}
function load(){try{let p=JSON.parse(localStorage.getItem(KEY)||'null');if(!p||typeof p!=='object')p=migrate()||blank();p.ch=p.ch||{};p.asked=p.asked||{};p.test=p.test||blank().test;return p;}catch(e){return blank();}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(P));}catch(e){}}
function chp(id){return P.ch[id]=P.ch[id]||{seen:false,best:0,runs:0,solved:{}};}
/* Anzeige-Stand = lokal ODER zentral (window.SYNC, nur gelesen). P bleibt rein lokal → Stand-Abgleich/Backfill sieht nie gemergte Daten. */
const SY=(!window.HUB&&window.SYNC)||null;
function remote(){try{return SY?SY.lesson(L.slug):null;}catch(e){return null;}}
function view(id){const p=chp(id);const r=remote();return r&&r.ch[id]?SY.mergeCh(p,r.ch[id]):p;}
function tview(){const r=remote();return r&&r.test?SY.mergeTest(P.test,r.test):P.test;}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const CHMAP={};
const REGN=CHAPTERS.filter(c=>!c.extra).length;let XN=0;
CHAPTERS.forEach((c,i)=>{c.idx=i;c.c=c.c||L.color;CHMAP[c.id]=c;c.num=c.extra?REGN+2+(XN++):i+1;if(c.extra)c.noTest=true;c.ex.forEach((e,j)=>{e.ch=c.id;e.id=c.id+'-'+j;e.lv=e.lv||c.lv||1;});});
TEST_EX.forEach((e,j)=>{e.ch='test';e.id='test-'+j;e.lv=e.lv||3;});
CHMAP.test={id:'test',title:'Abschlusstest',c:'#c8102e',icon:'🏆'};
const ALLEX=CHAPTERS.flatMap(c=>c.ex).concat(TEST_EX);
const TYPE={wk:['Wortkasten','🧺'],lines:['Zeile für Zeile schreiben','📝'],mc:['Multiple Choice','🔘'],genus:['Geschlechter-Check','⚖️'],pick:['Bild wählen','🖼️'],gap:['Lückentext','✏️'],gapw:['Lücken schreiben','⌨️'],order:['Satzpuzzle','🧩'],write:['Schreiben','⌨️'],
 match:['Zuordnen','🔗'],dialog:['Mini-Dialog','💬'],click:['Bild-Aufgabe','👆'],mark:['Bild markieren','🖍️'],multi:['Mehrfachauswahl','☑️'],seg:['Auswählen','🎯'],detect:['Fehlerdetektiv','🔍']};
const RA=e=>!!((e&&e._L)||L).readAu;
const HUB=window.HUB||null;
const gidOf=e=>e.gid||(HUB?e.id:L.slug+':'+e.id);
const tlabel=e=>e.au?['Hörverstehen','🎧']:e.type==='seg'&&e.tf?['Richtig oder falsch?','✔️']:TYPE[e.type];

/* ---------- Audio: echte MP3-Dateien per HTMLAudioElement ---------- */
const AUD=new Set(window.AUDIO_FILES||[]);
const ABASE=(window.AUDIO_BASE||'../shared/audio/');
const TTS=('speechSynthesis' in window)&&typeof window.SpeechSynthesisUtterance!=='undefined';
let frVoice=null;
function pickVoice(){if(!TTS)return;const v=speechSynthesis.getVoices()||[];const lc=LANG.tts.slice(0,2);frVoice=v.find(x=>x.lang&&x.lang.replace('_','-').toLowerCase()===LANG.tts.toLowerCase())||v.find(x=>new RegExp('^'+lc,'i').test(x.lang))||null;}
if(TTS){pickVoice();try{speechSynthesis.onvoiceschanged=pickVoice;}catch(e){}}
let AEL=null,playingBtn=null,playTok=0;
function getEl(){if(!AEL){AEL=new Audio();AEL.preload='auto';AEL.setAttribute('playsinline','');}return AEL;}
function stopAudio(){playTok++;if(AEL){try{AEL.pause();}catch(e){}}if(TTS)try{speechSynthesis.cancel();}catch(e){}if(playingBtn)playingBtn.classList.remove('playing');playingBtn=null;}
function speak(texts,btn,whos){
 const again=btn&&btn===playingBtn;stopAudio();if(again)return false; // zweiter Tipp = Stopp
 texts=[].concat(texts);whos=[].concat(whos||[]);const tok=playTok;let i=0;playingBtn=btn||null;if(btn)btn.classList.add('playing');
 const done=()=>{if(tok!==playTok)return;if(btn)btn.classList.remove('playing');playingBtn=null;};
 const next=()=>{if(tok!==playTok)return;if(i>=texts.length){done();return;}
  const t=texts[i],w=whos[i]||'';i++;const h=akey(t,w);
  if(AUD.has(h)){const el=getEl();
   el.onended=()=>{if(tok===playTok)setTimeout(next,i<texts.length?350:0);};
   el.onerror=()=>{if(tok===playTok){if(TTS)viaTTS(ttsText(t),next);else next();}};
   el.src=ABASE+h+'.mp3';
   const pr=el.play();if(pr&&pr.catch)pr.catch(err=>{if(tok!==playTok||(err&&err.name==='AbortError'))return;if(TTS)viaTTS(ttsText(t),next);else done();});
  }else if(TTS)viaTTS(ttsText(t),next);else next();};
 next();return true;
}
function viaTTS(text,cb){const tok=playTok;
 try{const u=new SpeechSynthesisUtterance(text);u.lang=LANG.tts;u.rate=.8;if(frVoice)u.voice=frVoice;
  u.onend=()=>{if(tok===playTok)setTimeout(cb,350);};u.onerror=()=>{if(tok===playTok)cb();};speechSynthesis.speak(u);}catch(e){cb();}}
window.APPAUDIO={akey,ttsText,has:h=>AUD.has(h),el:()=>AEL,base:ABASE};
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(!b)return;e.preventDefault();
 const started=speak(b.dataset.say.split('||'),b,b.dataset.who?b.dataset.who.split('||'):[]);
 if(started&&b.dataset.count!==undefined){const n=(+b.dataset.count||0)+1;b.dataset.count=n;const c=b.parentElement.querySelector('.cnt');if(c)c.textContent=`${n}× gehört`;}});
const spk=H.spk;
/* Hörtext normalisieren: String | [[wer,text],…] | 'T:id' */
function audioOf(au){if(!au)return null;
 if(typeof au==='string'&&au.startsWith('T:')){const t=TRACKS[au.slice(2)];return {lines:t.lines.map(l=>[l[0],l[1],l[2]]),title:t.title};}
 if(typeof au==='string')return {lines:[['',au]]};
 if(Array.isArray(au)&&typeof au[0]==='string')return {lines:[[au[1]||'',au[0]]]};
 return {lines:au};}
const playBig=(a,label='Anhören')=>`<div class="player"><button type="button" class="play-big" data-count="0" data-say="${esc(a.lines.map(l=>ttsText(l[1])).join('||'))}" data-who="${esc(a.lines.map(l=>l[0]||'').join('||'))}"><span class="pb-ic">▶</span><span>${label}</span></button><span class="cnt">0× gehört</span></div>`;
const transcript=a=>`<div class="trans-lines">${a.lines.map(l=>`<div class="tl">${l[0]&&window.CHARS[l[0]]?`<b>${window.NAMES[l[0]]||l[0]}:</b> `:''}<span class="fr">${l[1]}</span>${spk(l[1],l[0])}${l[2]?`<span class="deu">${l[2]}</span>`:''}</div>`).join('')}</div>`;

/* Eingaben in Lektionen, Hausaufgaben, Training und Tests gleich bewerten. */
const answers=window.LPAnswers;
for(const e of ALLEX){
  const examples=e.type==='lines'?e.lines.flatMap(line=>line.sol):
    ['write','gapw','wk'].includes(e.type)?Object.values(e.ans).flat():e.tok||[];
  answers.learn(examples.map(strip));
  if(Array.isArray(e.bank))answers.learn(e.bank.map(strip));
}
if(window.CT2)answers.learn(window.CT2.IRR.flatMap(([base,past])=>[base,past]));
function norm(value,keepAcc){return keepAcc?DN(value):answers.clean(value);}
function compare(input,options,typos=true){
 const choices=options.map(strip);
 const k=answers.match(input,choices,typos);
 if(k<0)return {ok:false};
 const solution=choices[k];
 return {ok:true,solution,showSol:DN(input)!==DN(solution)};
}

/* ---------- Toast & Konfetti ---------- */
function toast(t){const d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2200);}
function confetti(){const c=document.createElement('div');c.className='confetti';const cols=['#c8102e','#2563eb','#f59e0b','#16a34a','#7c3aed'];
 for(let i=0;i<60;i++){const s=document.createElement('i');s.style.left=Math.random()*100+'%';s.style.background=cols[i%5];s.style.animationDelay=Math.random()*.8+'s';s.style.transform=`rotate(${Math.random()*360}deg)`;c.appendChild(s);}
 document.body.appendChild(c);setTimeout(()=>c.remove(),3500);}

/* ---------- Fortschritt ---------- */
function chapterStatus(c){const p=view(c.id);const n=take(c);return {p,n,pool:c.ex.length,done:!!p.done||(p.runs||0)>0&&p.best>=70};}
function take(c){return Math.min(c.ex.length,c.take||4);}
const REG=()=>CHAPTERS.filter(c=>!c.extra),EXTRA=()=>CHAPTERS.filter(c=>c.extra);
function nextReg(c){const r=REG();const k=r.indexOf(c);return k>=0&&k<r.length-1?r[k+1]:null;}
function overall(){let d=0;REG().forEach(c=>{if(chapterStatus(c).done)d++;});return {d,t:REG().length};}
function updateTop(){const o=overall();const el=$('#topProg');if(el)el.innerHTML=`<span class="tp-n">${o.d}/${o.t}</span><div class="pbar" role="progressbar" aria-valuenow="${o.d}" aria-valuemax="${o.t}"><i style="width:${o.d/o.t*100}%"></i></div>`;}
const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n);
const lvStars=lv=>`<span class="lv" title="Schwierigkeit">${'★'.repeat(lv)}<span>${'★'.repeat(3-lv)}</span></span>`;

/* ---------- Ansichten & Verlauf (Zurück-Wischen auf dem iPhone) ---------- */
let curView='home';
function go(view,arg,noPush){stopAudio();
 if(!noPush){const st={view:view==='practice'||view==='result'?view:view,arg:typeof arg==='string'?arg:null};
  try{if(view==='home'&&curView==='home')history.replaceState(st,'');else history.pushState(st,'');}catch(e){}}
 curView=view;
 window.scrollTo(0,0);main.innerHTML='';main.classList.remove('fade');void main.offsetWidth;main.classList.add('fade');
 (VIEWS[view]||VIEWS.home)(arg);updateTop();}
window.addEventListener('popstate',ev=>{const st=ev.state;if(!st||st.view==='home')go('home',null,true);else if(st.view==='lesson'&&CHMAP[st.arg])go('lesson',st.arg,true);else if(HUB&&HUB.views&&HUB.views[st.view]&&st.view!=='practice'&&st.view!=='result')go(st.view,st.arg,true);else go('home',null,true);});
window.APPGO=(v,a)=>go(v,a);

function nextChapter(){const c=REG().find(c=>!chapterStatus(c).done);return c||null;}

/* ---------- Erklär-Kasten (Anfang der Lektion / des Kapitels) ---------- */
function introBox(x,lesson,end){if(!x)return '';
 return `<div class="intro${lesson?' lesson-intro':''}">${window.V.story(x,{title:'Erklärung'+(x.t?': '+x.t:''),end})}</div>`;}
/* Material zum Kapitel: Texte/Dialoge/Hörstücke bleiben offen, Tabellen & Listen zum Nachschlagen werden eingeklappt */
function materialBox(c){const h=c.html||'';if(!h)return '';
 if(c.openHtml||/class="(dlg|track|writer|reveal|room|roomwrap|player|play-big)\b/.test(h))return `${c.intro?`<div class="lb-h">${c.matTitle||'📚 Material zum Kapitel'}</div>`:''}<div class="lesson-body">${h}</div>`;
 const T=[...h.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map(m=>m[1].replace(/<span class="(ic|attn-ic)">[\s\S]*?<\/span>/,'').replace(/<[^>]+>/g,'').trim()).filter(Boolean).slice(0,4);
 return `<details class="matbox"><summary><span class="mb-ic">📚</span><span class="mb-t"><b>Zum Nachschlagen</b><small>${T.length?T.join(' · '):'Tabellen und Tipps'}</small></span><span class="in-tg" aria-hidden="true"></span></summary><div class="lesson-body">${h}</div></details>`;}
function home(){
 const o=overall(),nc=nextChapter(),RI=H.runInfo();
 let h=`<section class="lhero" style="--c:${L.color}"><div class="lh-txt"><div class="kicker"><span class="flag"><i></i><i></i><i></i></span>${LANG.name} · ${L.kicker||'Klassenarbeit 30.10.'}</div>
 <h1>${L.title}</h1><div class="lh-fr">${L.fr}</div><p>${L.intro}</p>
 <div class="lh-btns">${nc?`<button class="btn big" data-open="${nc.id}">▶ ${o.d?'Weiter mit Kapitel '+(nc.idx+1):'Los geht’s: Kapitel 1'}</button>`:`<button class="btn big red" data-test="1">🏆 Abschlusstest</button>`}${EXTRA().filter(c=>!chapterStatus(c).done).map(c=>`<button class="btn big extra-btn" data-open="${c.id}">🧡 Extra-Übung: ${c.title}</button>`).join('')}</div></div>
 <div class="lh-art">${window.HERO[L.slug]||''}</div></section>
 ${introBox(L.explain,true,{label:'Zu den Kapiteln ↓',act:'.path'})}
 <div class="soundtip"><span class="st-ic">🔊</span><div>Tippe auf 🔊 zum Anhören. <b>Kein Ton?</b> Stummschalter am iPhone aus.</div></div>
 <div class="section-title"><div class="bar"></div><h2>Deine Kapitel</h2><span class="sct-n">${o.d}/${o.t} geschafft</span></div><p class="legend runinfo">📏 Ein Durchgang: <b>≈ ${RI.n} Aufgaben · ca. ${RI.min} Min.</b> (${RI.n-H.TEST_N} in den Kapiteln + ${H.TEST_N} im Abschlusstest) – am besten auf 2 kurze Lernzeiten à 15–20 Min. verteilen.${EXTRA().length?' Die <b>Extra-Übung</b> nach dem Test ist zusätzlich und zählt hier nicht mit.':''}</p><ol class="path">`;
 const stepHTML=(c,i)=>{const s=chapterStatus(c);const pct=s.p.best||0;let h='';
  if(c.block)h+=`<li class="pblock" style="--c:${c.c}"><span>${c.block}</span></li>`;
  h+=`<li><button class="pstep${s.done?' done':''}${c.extra?' extra':''}" style="--c:${c.c}" data-open="${c.id}"><span class="pnum">${s.done?'✓':c.num}</span><span class="pbody"><span class="pk">${c.extra?`<span class="xbadge">🧡 Extra-Übung</span> Kapitel ${c.num}`:c.kind||'Kapitel '+(i+1)}</span><span class="pt"><span class="pic">${c.icon||''}</span>${c.title}</span><span class="ps">${c.sub||''}</span>
  <span class="pst"><span class="mini"><i style="width:${pct}%"></i></span>${s.n} Aufgaben${s.p.best?` · Bestwert ${s.p.best} %`:''}</span></span></button></li>`;return h;};
 REG().forEach((c,i)=>{h+=stepHTML(c,i);});
 const t=tview();
 h+=`<li><button class="pstep test${t.stars>=2?' done':''}" data-test="1"><span class="pnum">🏆</span><span class="pbody"><span class="pk">Finale</span><span class="pt">Abschlusstest</span><span class="ps">${testSize()} Aufgaben auf Klassenarbeitsniveau – mit Punkten, Medaille und „Das solltest du noch einmal üben“</span>
 <span class="pst">${t.best!==null?`Bestwert ${t.best} % · <span class="stars-s">${stars(t.stars)}</span> · ${t.runs}× gemacht`:'Noch nicht gemacht'}</span></span></button></li>${EXTRA().length?`<li class="pblock xblock"><span>🧡 Extra – Nachholbedarf (zusätzlich, zählt nicht zum Durchgang)</span></li>`+EXTRA().map(c=>stepHTML(c,c.idx)).join(''):''}</ol>
 <details class="merk blue howlearn"><summary><h3>🧭 So lernst du am besten</h3></summary><ul><li>Gehe die Kapitel <b>der Reihe nach</b> durch: erst lesen und anhören, dann <b>„Jetzt üben“</b>.</li><li>Jedes Kapitel hat nur <b>wenige Aufgaben pro Durchgang</b>. Übst du es noch einmal, kommen bevorzugt <b>neue Aufgaben</b> dran.</li><li>Ein Kapitel bekommt seinen Haken ✓ ab <b>70 %</b> in einem Durchgang. Für die Punkte zählt immer der <b>erste Versuch</b> – mit „Nochmal versuchen“ kannst du aber jede Aufgabe wiederholen.</li><li>Die Aufgaben kommen jedes Mal <b>neu gemischt</b>.</li><li>Zum Schluss: <b>Abschlusstest</b>. Danach siehst du genau, was du noch üben solltest.</li></ul></details>
 <div class="toolbar"><button class="btn" data-mix="1">🔀 Gemischt üben (8 Aufgaben)</button><a class="btn ghost" href="${window.PKG_BACK||'../'}">📋 Alle Lektionen</a></div>
 <div class="resetbox"><div><h3>↺ Neu anfangen</h3><p>Löscht in dieser Lektion <b>alle</b> Haken, Bestwerte und Test-Ergebnisse. Einzelne Kapitel setzt du im Kapitel selbst zurück.</p></div><button class="btn red" data-reset="1">↺ Gesamten Fortschritt zurücksetzen</button></div>
 ${lessonNav()}`;
 main.innerHTML=h;
}
function lessonNav(){const all=window.LESSONS||[];const me=all.find(x=>x.slug===L.slug)||{};const LS=all.filter(x=>x.slug!==L.slug&&x.pk===me.pk);if(!LS.length)return '';
 return `<div class="lnav"><h3>Weitere Lektionen ${/^klassenarbeit/.test(me.pk||'')?'zur Klassenarbeit':'im Paket'}</h3><div class="lnav-g">${LS.map(x=>`<a href="../${x.slug}/" style="--c:${x.color}"><span>${x.icon}</span><b>${x.title}</b></a>`).join('')}</div></div>`;}

function lesson(id){
 const c=CHMAP[id];const p=chp(id);p.seen=true;save();
 let h=`<div class="crumb"><button class="btn ghost small" data-home="1">← Übersicht</button><span class="crumb-n">${c.extra?`<span class="xbadge">🧡 Extra-Übung</span> Kapitel ${c.num}`:`Kapitel ${c.num} von ${REG().length}`}</span></div>
 <header class="chead" style="--c:${c.c}"><span class="cic">${c.icon||'📘'}</span><div><div class="ck">${c.extra?'<span class="xbadge">🧡 Extra-Übung</span> ':''}${c.kind||'Kapitel '+(c.idx+1)}</div><h1>${c.title}</h1>${c.sub?`<div class="cs">${c.sub}</div>`:''}</div></header>
 ${introBox(c.intro,false,c.introEnd||{label:'✏️ Jetzt üben',act:'practice'})}${materialBox(c)}`;
 h+=chResetBar(id)+`<div class="toolbar center"><button class="btn green big" data-practice="${id}">✏️ Jetzt üben (${take(c)} ${take(c)===1?'Aufgabe':'Aufgaben'})</button>${nextReg(c)?`<button class="btn ghost" data-open="${nextReg(c).id}">Nächstes Kapitel →</button>`:c.extra?'<button class="btn ghost" data-home="1">Zur Übersicht</button>':`<button class="btn red" data-test="1">🏆 Zum Abschlusstest</button>`}</div>${c.after||''}`;
 main.innerHTML=h;mountWidgets(main,c);
}
function chResetBar(id){const c=CHMAP[id],s=chapterStatus(c);
 return `<div class="chreset" id="chReset"><span class="legend">Dein Stand: ${s.p.runs?`<b>Bestwert ${s.p.best} %</b> · ${s.p.runs}× geübt`:'<b>noch nicht geübt</b>'}${s.done?' · ✓ Haken':''}<br>${s.pool>s.n?`Pro Durchgang ${s.n} Aufgaben – beim Wiederholen kommen neue aus ${s.pool} Übungen.`:`${s.n===1?'1 Aufgabe':s.n+' Aufgaben'} – beim Wiederholen neu gemischt.`}</span><button class="btn ghost small" data-chreset="${id}">↺ Kapitel zurücksetzen</button></div>`;}

/* ---------- Widgets in Lektionstexten ---------- */
function mountWidgets(root,c){
 $$('.track',root).forEach(el=>{const t=TRACKS[el.dataset.track];if(!t)return;const a={lines:t.lines};
  const p=c?view(c.id):{runs:0,solved:{}};const open=t.open||p.runs>0||Object.keys(p.solved).length>0;
  el.innerHTML=`<div class="tb-head"><span class="tb-ic">🎧</span><div><div class="tb-k">${t.kind||'Hörtext'}</div><div class="tb-t">${t.title}</div></div></div>${t.intro?`<p class="tb-intro">${t.intro}</p>`:''}${playBig(a,t.open?'Anhören und mitlesen':'Hörtext anhören')}
  ${t.open?`<div class="transbox">${transcript(a)}</div>`:`<button type="button" class="btn ghost small trans-btn" ${open?'':'disabled'}>${open?'📄 Transkript zeigen':'🔒 Transkript erst nach den Aufgaben'}</button><div class="transbox" hidden>${transcript(a)}</div>`}`;
  const b=$('.trans-btn',el);if(b)b.onclick=()=>{const tb=$('.transbox',el);tb.hidden=!tb.hidden;b.textContent=tb.hidden?'📄 Transkript zeigen':'🙈 Transkript ausblenden';};});
 $$('.writer',root).forEach(el=>mountWriter(el,WRITERS[el.dataset.writer],el.dataset.writer));
}
/* Lernliste (Geschlecht der Nomen): Abdecken-Modus – alle Wörter gemischt, Artikel verdeckt, Antippen deckt auf */
document.addEventListener('click',e=>{const b=e.target.closest('.gl-cover');
 if(b){const g=b.closest('.genlist');if(!g)return;const on=!g.classList.contains('cover');g.classList.toggle('cover',on);const mix=g.querySelector('.gl-mix');
  if(on){mix.innerHTML='';shuffle([...g.querySelectorAll('.gl-g .gl-r')]).forEach(r=>mix.appendChild(r.cloneNode(true)));}else mix.innerHTML='';
  mix.hidden=!on;g.querySelector('.gl-mixhint').hidden=!on;g.querySelectorAll('.gl-cols,.gl-l,.gl-p').forEach(x=>x.hidden=on);
  b.textContent=on?'👀 Liste wieder zeigen':'🙈 Abdecken & selbst testen';if(on)g.scrollIntoView({behavior:'smooth',block:'start'});return;}
 const r=e.target.closest('.genlist.cover .gl-mix .gl-r');if(r&&!e.target.closest('button'))r.classList.toggle('shown');});
document.addEventListener('click',e=>{const t=e.target.closest('.tab');if(!t)return;const box=t.closest('.tabs');const i=+t.dataset.tab;
 $$('.tab',box).forEach((x,k)=>{x.classList.toggle('on',k===i);});[...box.children].filter(x=>x.classList.contains('tabpane')).forEach((p,k)=>p.hidden=k!==i);stopAudio();});
function mountWriter(el,w,id){if(!w)return;const sk=WKEY+'_w_'+id;let txt='';try{txt=localStorage.getItem(sk)||'';}catch(e){}
 el.innerHTML=`<div class="wr-head">✍️ ${w.title}</div><p class="legend">${w.hint||''} Ohne Satzzeichen kannst du für jeden Satz eine neue Zeile anfangen.</p>
 <div class="wr-frame"><div class="wr-ft">🧱 Schreibrahmen – tippe auf einen Baustein, dann wird er in deinen Text eingefügt:</div>${w.listen?`<div class="wr-listen">${H.spkLines(w.frame.map(f=>[w.who||'',f[0]]),'','Mustertext anhören')}<span>Mustertext anhören</span></div>`:''}${w.frame.map(([fr,de])=>`<button type="button" class="wr-b" data-ins="${esc(fr)}"><span class="fr">${fr}</span><small>${de}</small></button>`).join('')}</div>
 <textarea class="wr-ta" rows="9" autocapitalize="sentences" spellcheck="false" placeholder="Schreibe hier deinen Text auf ${LANG.name} …">${esc(txt)}</textarea>
 <div class="acc">${['é','è','ê','à','ç','ô','î','’'].map(c=>`<button type="button" data-c="${c}">${c}</button>`).join('')}</div>
 <div class="wr-check"><div class="wr-ct">✅ Checkliste <span class="wr-n"></span></div><ul>${w.checks.map((c,i)=>`<li data-i="${i}"><span class="ck-b"></span>${c[0]}</li>`).join('')}</ul></div>
 <div class="toolbar"><button type="button" class="btn ghost small wr-clear">🗑 Text löschen</button><button type="button" class="btn small wr-copy">📋 Text kopieren</button></div>
 <details class="reveal sample"><summary><span>👀 Beispiellösung zum Vergleichen</span><span class="rv-hint">erst selbst schreiben!</span></summary><div class="rv-a">${H.spkLines(w.sample.map(s=>[w.who||'',s]),'','Beispieltext anhören')} ${w.sample.map(s=>`<span class="fr">${s}</span>`).join(' ')}${w.sampleNote?`<div class="legend" style="margin-top:8px">${w.sampleNote}</div>`:''}</div></details>`;
 const ta=$('.wr-ta',el);
 const upd=()=>{const v=ta.value;try{localStorage.setItem(sk,v);}catch(e){}
  const sents=v.split(/[.!?\n]+/).map(s=>s.trim()).filter(s=>s.split(/\s+/).length>=2).length;
  $('.wr-n',el).textContent=`· ${sents} Sätze`;
  const plain=answers.clean(v);
  const expanded=LANG.tts.startsWith('en')?answers.english(plain):
    plain.replace(/\b([jltmc])\s?(?=appell|est\b|ecout|etag|armoire)/g,"$1'");
  const asksQuestion=/\?/.test(v) || (LANG.tts.startsWith('en')
    ? /\b(what|where|when|who|why|how|are you|do you|is she|is he|are we|can you|will you)\b/.test(expanded)
    : /\b(et toi|et vous|comment|est ce que|qui|qu est ce|quest ce|tu aimes)\b/.test(plain));
  w.checks.forEach((c,i)=>{
    const ok=c[1]==='SENT'?sents>=c[2]:c[1]==='\\?'?asksQuestion:
      [v,window.LS.N(v),expanded].some(t=>(t.match(new RegExp(c[1],'gi'))||[]).length>=(c[2]||1));
    $(`li[data-i="${i}"]`,el).classList.toggle('ok',ok);
  });
 };
 ta.addEventListener('input',upd);upd();
 let last=0;ta.addEventListener('blur',()=>{last=ta.selectionStart;});
 const ins=s=>{const p=document.activeElement===ta?ta.selectionStart:(last||ta.value.length);const e2=document.activeElement===ta?ta.selectionEnd:p;ta.value=ta.value.slice(0,p)+s+ta.value.slice(e2);const np=p+s.length;ta.focus();try{ta.setSelectionRange(np,np);}catch(x){}last=np;upd();};
 $$('.wr-b',el).forEach(b=>b.onclick=()=>{const pre=ta.value&&!/\s$/.test(ta.value.slice(0,last||ta.value.length))?' ':'';ins(pre+b.dataset.ins);});
 $$('.acc button',el).forEach(b=>b.onclick=()=>ins(b.dataset.c));
 $('.wr-clear',el).onclick=()=>{if(ta.value&&!confirm('Deinen Text wirklich löschen?'))return;ta.value='';last=0;upd();};
 $('.wr-copy',el).onclick=()=>{const v=ta.value;if(!v.trim()){toast('Noch kein Text.');return;}(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>toast('Text kopiert!'),()=>{ta.select();try{document.execCommand('copy');toast('Text kopiert!');}catch(x){toast('Bitte Text markieren und kopieren.');}});};
}

/* ---------- Übungs-Sitzung ---------- */
let S=null;
function practice(cfg){if(!cfg||!cfg.list){go('home');return;}S={mode:cfg.mode,ch:cfg.ch||null,list:cfg.list,i:0,res:[],att:[],t0:Date.now(),tt:[],cfg};
 if(S.mode==='chapter')S.run=(chp(S.ch).runs||0)+1;else if(S.mode==='test')S.run=(P.test.runs||0)+1;
 renderEx();}
/* Auswahl pro Durchgang: Pflichtaufgaben + bevorzugt noch nicht gestellte Aufgaben, Aufgabentypen gemischt */
const tkey=e=>e.au?'au':e.type;
function pickFrom(pool,n,pre=[]){const sel=pre.slice();const rest=shuffle(pool.filter(e=>!sel.includes(e)));
 while(sel.length<n&&rest.length){let best=0,bs=Infinity;rest.forEach((e,k)=>{const tc=sel.filter(x=>tkey(x)===tkey(e)).length;const sc=(P.asked[e.id]||0)*100+tc*3+Math.random()*2;if(sc<bs){bs=sc;best=k;}});sel.push(rest.splice(best,1)[0]);}
 return sel;}
function markAsked(list){list.forEach(e=>{P.asked[e.id]=(P.asked[e.id]||0)+1;});save();}
function startChapter(id){const c=CHMAP[id];const n=take(c);let sel;
 if(c.plan){sel=[];Object.entries(c.plan).forEach(([g,k])=>{const pool=c.ex.filter(e=>e.grp===g);sel.push(...pickFrom(pool,Math.min(k,pool.length),pool.filter(e=>e.must).slice(0,k)));});}
 else sel=pickFrom(c.ex,n,c.ex.filter(e=>e.must).slice(0,n));markAsked(sel);
 const l=c.keepOrder?c.ex.filter(e=>sel.includes(e)):[1,2,3].flatMap(lv=>shuffle(sel.filter(e=>e.lv===lv)));go('practice',{mode:'chapter',ch:id,list:l});}
function startMix(){go('practice',{mode:'mix',list:shuffle(ALLEX.filter(e=>e.ch!=='test'&&!(CHMAP[e.ch]||{}).extra)).slice(0,8)});}
function testSize(){return H.TEST_N;}
function startTest(){
 const n=testSize();const least=arr=>arr.slice().sort((a,b)=>((P.asked[a.id]||0)-(P.asked[b.id]||0))||(Math.random()-.5))[0];
 const pick=TEST_EX.filter(e=>e.must).slice(0,n);
 const tx=shuffle(TEST_EX.filter(e=>!e.must)).sort((a,b)=>(P.asked[a.id]||0)-(P.asked[b.id]||0));
 while(pick.length<Math.min(4,n)&&tx.length)pick.push(tx.shift());
 const chs=shuffle(CHAPTERS.filter(c=>!c.noTest)).sort((a,b)=>(pick.some(e=>e.ref===a.id)?1:0)-(pick.some(e=>e.ref===b.id)?1:0));
 for(const c of chs){if(pick.length>=n)break;const pool=c.ex.filter(e=>e.lv>=2&&!pick.includes(e));const p2=pool.length?pool:c.ex.filter(e=>!pick.includes(e));if(p2.length)pick.push(least(p2));}
 while(pick.length<n&&tx.length)pick.push(tx.shift());
 const rest=ALLEX.filter(e=>e.lv>=2&&!pick.includes(e)&&!(CHMAP[e.ch]||{}).noTest);while(pick.length<n&&rest.length)pick.push(rest.splice(Math.floor(Math.random()*rest.length),1)[0]);
 markAsked(pick);go('practice',{mode:'test',list:shuffle(pick.slice(0,n))});}
window.APPTEST={P:()=>P,take:id=>take(CHMAP[id]),single:(id)=>go('practice',{mode:'single',list:[ALLEX.find(e=>e.id===id)]}),ALLEX,CHAPTERS,startTest,startChapter,state:()=>S,KEY};

let cur=null;
const readBox=a=>`<div class="readbox"><div class="rb-h">📖 ${a.title||'Text'} <span class="legend">– lies den Text (🔊 = Aussprache)</span></div>${a.lines.map(l=>`<div class="tl">${l[0]&&window.CHARS[l[0]]?`<b>${window.NAMES[l[0]]||l[0]}:</b> `:''}<span class="fr">${l[1]}</span>${spk(l[1],l[0])}</div>`).join('')}</div>`;
function renderEx(){
 const e=S.list[S.i];const c=CHMAP[e.ch];const [tl,ti]=tlabel(e);
 const head=(HUB&&HUB.head&&HUB.head(S,e,c))||(S.mode==='test'?'🏆 Abschlusstest':S.mode==='mix'?'🔀 Gemischt':S.mode==='single'?'Aufgabe':c.title);
 const a=audioOf(e.au);
 main.innerHTML=`<div class="ex-wrap"><div class="ex-top"><button class="btn ghost small" data-quit="1" aria-label="Übung beenden">✕</button><div class="pbar"><i style="width:${S.i/S.list.length*100}%"></i></div><span class="ex-n">${S.i+1} / ${S.list.length}</span></div>
 <div class="ex-card fade" style="--c:${(CHMAP[e.ref]||c).c||L.color}"><div class="ex-meta"><span class="ex-type">${ti} ${tl}</span>${lvStars(e.lv)}<span class="ex-head">${head}</span></div>
 <div class="ex-q">${e.q}</div>${a&&RA(e)?readBox(a):''}${a&&!RA(e)?`<div class="ex-audio">${playBig(a,a.title?'Hörtext: '+a.title:'Anhören')}${e.auNote?`<div class="legend">${e.auNote}</div>`:''}</div>`:''}<div id="exBody"></div>
 <div class="fb" id="fb" role="status" aria-live="polite"></div><div class="actions"><button class="btn retry" id="retryBtn" hidden>↺ Nochmal versuchen</button><button class="btn" id="checkBtn" disabled>Prüfen</button></div>
 <div class="legend retrynote" id="retryNote" hidden></div></div>
 ${S.mode==='chapter'?`<div class="chreset slim"><button class="btn ghost small" data-chreset="${S.ch}">↺ Kapitel zurücksetzen</button></div>`:''}</div>`;
 const btn=$('#checkBtn'),rb=$('#retryBtn');
 btn.onclick=()=>{if(btn.dataset.next){next();return;}const r=cur.check();if(r==null)return;stopAudio();const first=!S.res[S.i];feedback(e,r,RA(e)?null:a);logAnswer(e,r,first);btn.textContent=S.i<S.list.length-1?'Weiter →':'Ergebnis ansehen';btn.dataset.next='1';btn.disabled=false;btn.classList.add(r.ok?'green':'red');
  rb.hidden=false;rb.classList.toggle('hot',!r.ok);
  if(!r.ok&&(S.mode==='test'||S.mode==='chapter')){const n=$('#retryNote');n.hidden=false;n.textContent='Du kannst es nochmal versuchen – für die Punkte zählt aber dein erster Versuch.';}
  setTimeout(()=>{const f=$('#fb');if(f&&f.getBoundingClientRect().bottom>window.innerHeight)f.scrollIntoView({behavior:'smooth',block:'center'});},60);};
 rb.onclick=()=>mountEx(e);
 mountEx(e);
}
function mountEx(e){
 stopAudio();
 const old=$('#exBody'),body=document.createElement('div');body.id='exBody';old.replaceWith(body);
 const fb=$('#fb');fb.className='fb';fb.innerHTML='';
 const btn=$('#checkBtn');btn.textContent='Prüfen';delete btn.dataset.next;btn.disabled=true;btn.classList.remove('green','red');
 const rb=$('#retryBtn');rb.hidden=true;rb.classList.remove('hot');const n=$('#retryNote');if(n)n.hidden=true;
 cur=RENDER[e.type](e,body);if(S)S.tt[S.i]=Date.now();
}
function ready(v){const b=$('#checkBtn');if(b&&!b.dataset.next)b.disabled=!v;}
const PRAISE=LANG.praise;

/* ---------- Protokoll ---------- */
const LG=window.LOG;
function lg(ev){if(!LG)return;try{LG.event(L.slug,ev);}catch(err){}}
function promptOf(e){const t=e.prompt||e.text||(e.lines?e.lines.map(l=>(window.NAMES[l[0]]||l[0])+': '+l[1]).join(' / '):'')||(e.rows?e.rows.map(r=>r[0]).join(' / '):'')||(e.pairs?e.pairs.map(p=>p[0]).join(' / '):'');
 return strip(String(e.q||''))+(t?' | '+strip(String(t)).replace(/\{\d+\}/g,'___').replace(/\[([^\]|]+)\|[^\]]+\]/g,'$1'):'');}
function logAnswer(e,r,first){if(!S)return;S.att[S.i]=(S.att[S.i]||0)+1;const C=LG?LG.clip:(x=>x);
 lg({kind:'answer',mode:S.mode,lesson2:e._slug,gid:HUB?gidOf(e):undefined,ch:e.ref||e.ch,chIn:e.ch,run:S.run||null,task:e.id,type:e.type,lv:e.lv,
  prompt:C(promptOf(e),240),given:C(strip(String(r.given!=null?r.given:'').replace(/<br\s*\/?>/g,' / ')),240),correct:C(strip(String(r.sol||'').replace(/<br\s*\/?>/g,' / ')),240),
  ok:!!r.ok,pts:r.pts,max:r.max,attempt:S.att[S.i],first,pos:S.i+1,of:S.list.length,ms:Math.min(600000,Date.now()-(S.tt[S.i]||Date.now())),...(r.log||{})});}
function feedback(e,r,a){
 const fb=$('#fb');const first=!S.res[S.i];
 if(first)S.res[S.i]={e,ok:r.ok,pts:r.pts,max:r.max,sol:r.sol,given:r.given,raw:r.raw};
 if(r.ok&&S.mode!=='single'&&e.ch!=='test'){const p=chp(e.ch);p.solved[e.id]=1;save();}
 fb.className='fb show '+(r.ok?'ok':'bad');
 const say=r.say&&r.say.length?r.say:null;const c=CHMAP[e.ref]||CHMAP[e.ch]||{};
 // Diagnose typischer Fehler
 const close=(a,b)=>{a=DN(a);b=DN(b);let p=0;while(p<a.length&&p<b.length&&a[p]===b[p])p++;let q=0;while(q<a.length-p&&q<b.length-p&&a[a.length-1-q]===b[b.length-1-q])q++;return p+q>=Math.min(3,Math.min(a.length,b.length));};
 const allP=(r.pairs||[]).filter(p=>p&&p[0]!=null&&p[1]!=null&&DN(p[0])!==DN(p[1]));
 let own=[];if(!r.ok&&r.tips&&r.tips.length)own=r.tips.slice();else if(!r.ok&&typeof e.dx==='function'){try{own=e.dx(r.raw!=null?String(r.raw):strip(String(r.given||'')),r,e)||[];}catch(err){own=[];}}
 const dg=own.slice();if(!own.length)allP.forEach(p=>dg.push(...diagnose(p[0],p[1],p[2]||'')));
 const pairs=allP.filter(p=>!/^(vrai|faux|true|false)$/.test(p[0])&&(own.length||close(p[0],p[1])||diagnose(p[0],p[1],p[2]||'').length));
 const seen=new Set();const D=dg.filter(x=>!seen.has(x.t)&&seen.add(x.t)).slice(0,own.length?3:2);
 const why=e.why||'';const sw=DN(strip(r.sol||''));const dw=DN(why);const quote=/^\s*«/.test(strip(why));const weak=!quote&&strip(why).length<45||!quote&&(sw.length>8&&(dw===sw||dw.startsWith(sw.slice(0,Math.min(40,sw.length)))&&dw.length<sw.length+25));
 const ovl=(x,y)=>{const A=new Set(DN(x).split(' ').filter(w=>w.length>2)),B=DN(y).split(' ').filter(w=>w.length>2);if(!B.length)return 1;return B.filter(w=>A.has(w)).length/B.length;};const dtxt=D.map(x=>x.t).join(' ');const showWhy=why&&!D.length;void ovl;void dtxt;
 const merk=(D[0]&&D[0].m)||e.merk||c.merk||L.merk||'';
 const cmpV=p=>{const v=(window.V&&String(p[0]).trim().split(/\s+/).length>1&&String(p[1]).trim().split(/\s+/).length>1)?window.V.diff(p[0],p[1]):'';return v;};
 const cmp=r.detect?'':pairs.slice(0,4).map(p=>cmpV(p)||`<div class="cmp"><span class="cmp-w" aria-label="deine Antwort">✗ <s>${esc(p[0])}</s></span><span class="cmp-a">→</span><span class="cmp-r" aria-label="richtig">✓ ${hlDiff(p[0],p[1])}</span></div>`).join('');
 const dcmp=r.detect?pairs.map(p=>`<div class="cmp"><span class="cmp-w">✗ <s>${esc(p[0])}</s></span><span class="cmp-a">→</span><span class="cmp-r">✓ ${hlDiff(p[0],p[1])}</span></div>`).join(''):'';
 const onOK=r.ok&&/\bon (est|parle|regarde|écoute|téléphone|présente|appelle)\b/i.test(strip(r.sol||'')+' '+strip(why))&&!/on\b.*wie il/i.test(strip(why));
 let h=`<div class="ico">${r.ok?'✓':'✗'}</div><div class="fb-in"><div class="ttl">${r.ok?PRAISE[Math.floor(Math.random()*PRAISE.length)]:r.pts>0?`Teilweise richtig (${r.pts} von ${r.max})`:'Leider nicht richtig.'}</div>`;
 if(!r.ok){
  if(r.given&&(!pairs.length||r.detect||['gap','gapw','dialog','seg'].includes(e.type)))h+=`<div class="you"><span class="lbl">Deine Antwort:</span> ${r.given||'–'}</div>`;
  if(cmp||dcmp)h+=`<div class="cmps">${cmp||dcmp}</div>`;
  h+=`<div class="sol"><span class="lbl">Richtig ist:</span> <span class="fr">${r.sol}</span> ${say?spk(say.map(x=>x[1]),say.map(x=>x[0]),'mini','Lösung anhören'):''}</div>`;
  h+=`<div class="whybox"><div class="wb-h">🤔 Warum?</div>${D.length?`<ul>${D.map(x=>`<li>${x.t}</li>`).join('')}</ul>`:''}${showWhy?`<p>${quote?'Im Text heißt es: ':''}${why}</p>`:''}${!D.length&&weak&&(c.rule||L.merk)?`<p><b>Regel:</b> ${c.rule||L.merk}</p>`:''}${r.orderHint?'<p class="legend">Tipp: '+LANG.orderTip+'</p>':''}</div>`;
  if(merk)h+=`<div class="merkline">📌 <b>Merksatz:</b> ${merk}</div>`;
 }else{
  if(r.showSol)h+=`<div class="sol">Lösung: <span class="fr">${r.sol}</span> ${say?spk(say.map(x=>x[1]),say.map(x=>x[0]),'mini','Lösung anhören'):''}</div>`;
  else if(say)h+=`<div class="sol-say">${spk(say.map(x=>x[1]),say.map(x=>x[0]),'mini','Anhören')} <span class="legend">Zum Nachsprechen anhören</span></div>`;
  h+=`<div class="why okwhy">👍 <b>Richtig, weil:</b> ${why||c.rule||''}${onOK?' <br><span class="legend">Denk dran: <b>on</b> heißt oft „wir“, hat aber die Form von il / elle → <b>on est</b>, on parl<b>e</b>.</span>':''}</div>`;
 }

 h+=`${a?`<details class="trans"><summary>📄 Transkript anzeigen</summary>${transcript(a)}</details>`:''}</div>`;
 fb.innerHTML=h;
}
function next(){S.i++;if(S.i>=S.list.length){go('result');}else renderEx();}

/* ---------- Aufgaben-Renderer ---------- */
const RENDER={};
const sayOf=(e,fallback)=>{if(e.say===false)return null;if(e.say)return [].concat(e.say).map(x=>Array.isArray(x)?x:['',x]);return fallback?[].concat(fallback).map(x=>Array.isArray(x)?x:['',strip(x)]):null;};
RENDER.mc=(e,el)=>{
 const opts=shuffle(e.o.map((t,i)=>({t,i})));let sel=null;
 el.innerHTML=(e.img?`<div class="ex-img">${e.img}</div>`:'')+(e.prompt?`<div class="prompt"><span class="fr">${e.prompt}</span>${e.promptSay===false?'':spk(e.prompt,e.promptWho||'')}</div>`:'')+`<div class="opts${e.o.every(o=>strip(o).length<14)?' short':''}">`+opts.map((o,k)=>`<button class="opt" data-k="${k}">${o.t}</button>`).join('')+'</div>';
 $$('.opt',el).forEach(b=>b.onclick=()=>{if(b.disabled)return;$$('.opt',el).forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=opts[+b.dataset.k].i;ready(true);});
 return {check(){if(sel==null)return null;const ok=sel===0;$$('.opt',el).forEach(b=>{b.disabled=true;const i=opts[+b.dataset.k].i;if(i===0)b.classList.add('ok');else if(i===sel)b.classList.add('bad');});
  return {ok,pts:ok?1:0,max:1,sol:e.o[0],given:e.o[sel],raw:strip(e.o[sel]),pairs:ok?[]:[[strip(e.o[sel]),strip(e.o[0]),e.prompt||'']],say:sayOf(e,e.fr?strip(e.o[0]):null)};}};};
RENDER.pick=(e,el)=>{
 const opts=shuffle(e.cards.map((c,i)=>({c,i})));let sel=null;
 el.innerHTML=`<div class="cards">`+opts.map((o,k)=>`<button class="pcard" data-k="${k}" aria-label="Bild ${k+1}">${o.c[0]}${e.labels?`<span class="pl">${o.c[1]}</span>`:''}</button>`).join('')+'</div>';
 $$('.pcard',el).forEach(b=>b.onclick=()=>{if(b.disabled)return;$$('.pcard',el).forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=opts[+b.dataset.k].i;ready(true);});
 return {check(){if(sel==null)return null;const ok=sel===0;$$('.pcard',el).forEach(b=>{b.disabled=true;const i=opts[+b.dataset.k].i;if(!e.labels)b.insertAdjacentHTML('beforeend',`<span class="pl">${e.cards[i][1]}</span>`);if(i===0)b.classList.add('ok');else if(i===sel)b.classList.add('bad');});
  return {ok,pts:ok?1:0,max:1,sol:e.cards[0][1],given:e.cards[sel][1],pairs:ok?[]:[[strip(e.cards[sel][1]).split(' – ')[0],strip(e.cards[0][1]).split(' – ')[0]]],say:sayOf(e,strip(e.cards[0][1]))};}};};
function gapSelects(e,text){return text.replace(/\{(\d+)\}/g,(m,k)=>{const g=e.gaps[+k];const o=shuffle(g);return `<select class="gapsel" data-g="${k}" aria-label="Lücke ${+k+1}"><option value="">…</option>${o.map(x=>`<option value="${esc(x)}">${x}</option>`).join('')}</select>`;});}
function gapCheck(e,el){const ss=$$('select.gapsel',el);if(ss.some(s=>!s.value))return null;let n=0;
 const pairs=[],vals={};ss.forEach(s=>{const c=e.gaps[+s.dataset.g][0];const right=s.value===c;vals[s.dataset.g]=[s.value,right];s.classList.add(right?'ok':'bad');if(right)n++;else pairs.push([s.value,c,gapCtx(s)]);s.disabled=true;});return {n,max:ss.length,pairs,vals};}
function gapCtx(s){let t='';let n=s.previousSibling;while(n&&t.length<40){t=(n.tagName==='SELECT'||n.tagName==='INPUT'?' '+n.value+' ':(n.textContent||''))+t;n=n.previousSibling;}return t;}
const givenFill=(t,vals)=>t.replace(/\{(\d+)\}/g,(m,k)=>{const v=vals[k];if(!v)return '…';return v[1]?esc(v[0]):`<span class="gw">${esc(v[0])}</span>`;});
function bindGaps(el){$$('select.gapsel',el).forEach(s=>s.onchange=()=>ready($$('select.gapsel',el).every(x=>x.value)));}
const fill=(e,t,u=true)=>t.replace(/\{(\d+)\}/g,(m,k)=>u?'<u>'+e.gaps[+k][0]+'</u>':e.gaps[+k][0]);
RENDER.gap=(e,el)=>{el.innerHTML=`<div class="ex-sub">${e.sub||'Wähle in jeder Lücke das passende Wort.'}</div><div class="gaptext${e.table?' tbl':''}">${gapSelects(e,e.text)}</div>`;bindGaps(el);
 return {check(){const r=gapCheck(e,el);if(r==null)return null;return {ok:r.n===r.max,pts:r.n,max:r.max,sol:fill(e,e.text),pairs:r.pairs,given:givenFill(e.text,r.vals),raw:strip(e.text.replace(/\{(\d+)\}/g,(m,k)=>(r.vals[k]||[''])[0])),say:sayOf(e,e.table?null:strip(fill(e,e.text,false)))};}};};
RENDER.gapw=(e,el)=>{const KB=['','Pronomen','Artikel','Info'];
 el.innerHTML=`<div class="ex-sub">${e.sub||'Schreibe die fehlenden Wörter in die Lücken.'}</div>${e.box?`<div class="kb-leg"><span><span class="kb kb1">1</span> Personalpronomen</span><span><span class="kb kb2">2</span> Artikel</span><span><span class="kb kb3">3</span> passende Information</span></div>`:''}${e.bank?`<div class="kb-bank"><span class="lbl">🧺 Wortkasten:</span> ${shuffle(Object.keys(e.ans).map(k=>[].concat(e.ans[k])[0])).map(w=>`<span class="kb-w">${w}</span>`).join('')}</div>`:''}<div class="gaptext${e.box?' kbt':''}">${e.text.replace(/\{(\d+)\}/g,(m,k)=>{const len=Math.max(...[].concat(e.ans[+k]).map(x=>x.length));return `${e.box&&e.box[+k]?`<span class="kb kb${e.box[+k]}" title="${KB[e.box[+k]]}">${e.box[+k]}</span>`:''}<input class="gapin" data-g="${k}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Lücke ${+k+1}" style="width:${Math.max(3.2,len*0.72+1.4)}em">`;})}</div>
 <div class="acc">${LANG.acc.map(c=>`<button type="button" data-c="${c}">${c}</button>`).join('')}</div>`;
 const ins=$$('.gapin',el);let lastI=ins[0];
 const upd=()=>ready(ins.every(i=>i.value.trim().length>0));
 ins.forEach(i=>{i.addEventListener('input',upd);i.addEventListener('focus',()=>lastI=i);i.addEventListener('keydown',ev=>{if(ev.key==='Enter'){const k=ins.indexOf(i);if(k<ins.length-1)ins[k+1].focus();else{const cb=$('#checkBtn');if(cb&&!cb.disabled)cb.click();}}});});
 $$('.acc button',el).forEach(b=>b.onclick=()=>{const i=lastI;const s=i.selectionStart??i.value.length,t=i.selectionEnd??s;i.value=i.value.slice(0,s)+b.dataset.c+i.value.slice(t);i.focus();i.setSelectionRange(s+1,s+1);upd();});
 const solT=e.text.replace(/\{(\d+)\}( ?)/g,(m,k,sp)=>{const a=[].concat(e.ans[+k])[0];return '<u>'+a+'</u>'+(/[’']$/.test(a)?'':sp);});
 return {check(){if(!ins.every(i=>i.value.trim()))return null;let n=0,showSol=false;
  const pairs=[],vals={};ins.forEach(i=>{const A=[].concat(e.ans[+i.dataset.g]);const r=compare(i.value,A);vals[i.dataset.g]=[i.value,r.ok];i.classList.add(r.ok?'ok':'bad');if(r.ok)n++;else pairs.push([i.value,A[0],gapCtx(i)]);if(r.showSol)showSol=true;i.disabled=true;});$$('.acc button',el).forEach(b=>b.disabled=true);
  return {ok:n===ins.length,pts:n,max:ins.length,sol:solT,pairs,given:givenFill(e.text,vals),showSol,say:sayOf(e,strip(solT))};}};};
/* Wortkasten-Lückentext (wie Cornelsen-Leistungsmessung): Wörter antippen → Lücke; benutzte Wörter werden abgehakt (e.mark), e.tap=false: selbst schreiben.
   e.ans[k] = erlaubte Wörter, e.bank = Wortkasten (mit übrigen Wörtern), e.distinct = Lücken-Gruppen, die verschiedene Wörter brauchen, e.tip[k] = Begründung je Lücke, e.xtip[wort] = Falle (übrige Wörter) */
RENDER.wk=(e,el)=>{const tap=e.tap!==false,mark=e.mark!==false;const K=w=>answers.compact(strip(w));
 const bank=e.order===false?shuffle(e.bank.slice()):e.bank.slice();
 el.innerHTML=`<div class="ex-sub">${e.sub||(tap?'Tippe eine Lücke an und dann das passende Wort im Wortkasten. Benutzte Wörter werden abgehakt – <b>'+(e.bank.length-Object.keys(e.ans).length)+' Wörter bleiben übrig</b>. Nochmal auf eine Lücke tippen macht sie leer.':'Schreibe die Wörter selbst in die Lücken. Im Wortkasten wird <b>nichts</b> abgehakt – <b>'+(e.bank.length-Object.keys(e.ans).length)+' Wörter bleiben übrig</b>.')}</div>
 <div class="kb-bank wk-bank${mark?'':' nomark'}"><span class="lbl">🧺 Wortkasten:</span> ${bank.map(w=>tap?`<button type="button" class="kb-w wk-w" data-w="${esc(w)}">${w}</button>`:`<span class="kb-w wk-w" data-w="${esc(w)}">${w}</span>`).join('')}</div>
 <div class="gaptext wk-text">${e.text.replace(/\{(\d+)\}/g,(m,k)=>{const len=Math.max(...bank.map(x=>strip(x).length).filter(x=>x<14),6);return `<input class="gapin wk-in" data-g="${k}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Lücke ${+k+1}"${tap?' readonly inputmode="none"':''} style="width:${Math.min(9.5,Math.max(4.5,len*0.62+1.2))}em">`;})}</div>
 ${tap?'':`<div class="acc">${LANG.acc.map(c=>`<button type="button" data-c="${c}">${c}</button>`).join('')}</div>`}`;
 const ins=$$('.wk-in',el),chips=$$('.wk-w',el);let act=null;
 const paint=()=>{if(mark){const used={};ins.forEach(i=>{const v=K(i.value);if(v)used[v]=(used[v]||0)+1;});const seen={};chips.forEach(c=>{const v=K(c.dataset.w);seen[v]=(seen[v]||0)+1;c.classList.toggle('used',(used[v]||0)>=seen[v]);if(c.tagName==='BUTTON')c.disabled=c.classList.contains('used')||ins[0].disabled;});}
  ins.forEach(i=>i.classList.toggle('act',i===act));ready(ins.every(i=>i.value.trim().length>0));};
 const nextEmpty=from=>{const k=ins.indexOf(from);return ins.slice(k+1).concat(ins.slice(0,k+1)).find(i=>!i.value.trim())||null;};
 if(tap){act=ins[0];
  ins.forEach(i=>i.addEventListener('click',()=>{if(i.disabled)return;if(i.value.trim()&&act===i){i.value='';}act=i;paint();}));
  chips.forEach(c=>c.onclick=()=>{if(c.disabled)return;const t=act&&!act.value.trim()?act:(act||nextEmpty(ins[ins.length-1]));if(!t){toast('Alle Lücken sind voll. Tippe eine Lücke an, um sie zu leeren.');return;}t.value=strip(c.dataset.w);act=nextEmpty(t)||t;paint();});}
 else{let lastI=ins[0];ins.forEach(i=>{i.addEventListener('input',paint);i.addEventListener('focus',()=>{lastI=i;act=i;paint();});i.addEventListener('keydown',ev=>{if(ev.key==='Enter'){const k=ins.indexOf(i);if(k<ins.length-1)ins[k+1].focus();else{const cb=$('#checkBtn');if(cb&&!cb.disabled)cb.click();}}});});
  $$('.acc button',el).forEach(b=>b.onclick=()=>{const i=lastI;const s=i.selectionStart??i.value.length,t=i.selectionEnd??s;i.value=i.value.slice(0,s)+b.dataset.c+i.value.slice(t);i.focus();i.setSelectionRange(s+1,s+1);paint();});}
 ins.forEach(i=>i.addEventListener('input',paint));paint();
 const solT=e.text.replace(/\{(\d+)\}( ?)/g,(m,k,sp)=>{const a=[].concat(e.ans[+k])[0];return '<u>'+a+'</u>'+(/[’']$/.test(a)?'':sp);});
 return {check(){if(!ins.every(i=>i.value.trim()))return null;let n=0;const pairs=[],vals={},tips=[];const okv={};
  ins.forEach(i=>{const k=+i.dataset.g;const A=[].concat(e.ans[k]);const r=compare(i.value,A,!tap);okv[k]=r.ok?K(r.solution):null;vals[k]=[i.value,r.ok];});
  (e.distinct||[]).forEach(g=>{const s={};g.forEach(k=>{const v=okv[k];if(v==null)return;if(s[v]){okv[k]=null;vals[k][1]=false;tips.push({t:`✌️ <b>${esc(ins[0]&&vals[k][0])}</b> hast du schon benutzt. Jedes Wort aus dem Wortkasten kommt nur <b>einmal</b> dran – hier passt das andere Wort.`});}s[v]=1;});});
  ins.forEach(i=>{const k=+i.dataset.g;const ok=vals[k][1];const A=[].concat(e.ans[k]);i.classList.add(ok?'ok':'bad');i.disabled=true;if(ok){n++;return;}
   const exp=A.find(a=>!Object.entries(okv).some(([j,v])=>+j!==k&&v===K(a)))||A[0];pairs.push([i.value,exp,'']);
   if(e.tip&&e.tip[k])tips.push({t:e.tip[k]});const xt=e.xtip&&e.xtip[K(i.value)];if(xt)tips.push({t:xt});});
  chips.forEach(c=>{if(c.tagName==='BUTTON')c.disabled=true;});$$('.acc button',el).forEach(b=>b.disabled=true);
  const seen=new Set();const T=tips.filter(x=>!seen.has(x.t)&&seen.add(x.t)).slice(0,4);
  return {ok:n===ins.length,pts:n,max:ins.length,sol:solT,pairs,tips:T,log:{gaps:pairs.map(p=>[strip(p[0]),strip(p[1])])},given:givenFill(e.text,vals),say:sayOf(e,strip(solT))};}};};
/* Zeile für Zeile (wie in der Klassenarbeit): deutsche Vorgabe → französischer Satz, Auswertung pro Zeile mit Musterlösung */
RENDER.lines=(e,el)=>{const LS=window.LS;
 el.innerHTML=(e.ctx?`<div class="zl-ctx">${e.ctx}</div>`:'')+`<ol class="zl">${e.lines.map((L,i)=>`<li class="zl-li"><div class="zl-de">${L.de} <span class="zl-p">${L.max||2} P.</span></div>${L.who?`<span class="zl-who">${L.who}:</span>`:''}<input class="inp zl-in" data-i="${i}" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" placeholder="Auf ${LANG.name} …" aria-label="Zeile ${i+1}"><div class="zl-fb" hidden></div></li>`).join('')}</ol>
 <div class="acc">${LANG.acc.map(c=>`<button type="button" data-c="${c}">${c}</button>`).join('')}</div>
 <div class="legend">Wichtig sind die <b>Kernteile</b> jedes Satzes. Schreibfehler, Akzente und Satzzeichen kosten keine Punkte.</div>`;
 const ins=$$('.zl-in',el);let lastI=ins[0];const upd=()=>ready(ins.every(i=>i.value.trim().length>0));
 ins.forEach((i,k)=>{i.addEventListener('input',upd);i.addEventListener('focus',()=>lastI=i);i.addEventListener('keydown',ev=>{if(ev.key==='Enter'){if(k<ins.length-1)ins[k+1].focus();else{const cb=$('#checkBtn');if(cb&&!cb.disabled)cb.click();}}});});
 $$('.acc button',el).forEach(b=>b.onclick=()=>{const i=lastI;const s=i.selectionStart??i.value.length,t=i.selectionEnd??s;i.value=i.value.slice(0,s)+b.dataset.c+i.value.slice(t);i.focus();i.setSelectionRange(s+1,s+1);upd();});
 return {check(){if(!ins.every(i=>i.value.trim()))return null;let pts=0,max=0;const tips=[];
  ins.forEach(i=>{const L=e.lines[+i.dataset.i];const r=LS.score(i.value,L);pts+=r.pts;max+=r.max;i.disabled=true;i.classList.add(r.pts>=r.max?'ok':'bad');
   const fb=i.parentElement.querySelector('.zl-fb');fb.hidden=false;
   fb.innerHTML=r.pts>=r.max?`<span class="zl-ok">✓ ${r.max}/${r.max}</span>${r.exact?'':` <span class="legend">Muster: <span class="fr">${[].concat(L.sol)[0]}</span></span>`}`
    :`<span class="zl-pt">${String(r.pts).replace('.',',')}/${r.max}</span> <span class="lbl">Muster:</span> <span class="fr">${[].concat(L.sol)[0]}</span>${r.miss.length?`<div class="zl-miss">Es fehlt: ${r.miss.map(x=>`<b>${x}</b>`).join(' · ')}</div>`:''}${r.tips.map(t=>`<div class="zl-tip">${t}</div>`).join('')}`;
   r.tips.forEach(t=>{if(!tips.some(x=>x.t===t))tips.push({t});});});
  $$('.acc button',el).forEach(b=>b.disabled=true);
  const ok=pts>=max;const sol=e.lines.map((L,k)=>`${k+1}. ${[].concat(L.sol)[0]}`).join('<br>');
  return {ok,pts,max,sol,given:ins.map((i,k)=>`${k+1}. ${esc(i.value)}`).join('<br>'),raw:ins.map(i=>i.value).join(' / '),pairs:[],tips,say:e.lines.map(L=>[L.voice||'',strip([].concat(L.sol)[0])])};}};};
RENDER.dialog=(e,el)=>{let side={},n=0;
 el.innerHTML=`<div class="ex-sub">Wähle in jeder Lücke das passende Wort.</div><div class="dlg">`+e.lines.map(([w,t])=>{if(!(w in side))side[w]=n++%2;return `<div class="row ${side[w]?'r':''}"><div class="av">${window.CHARS[w]||''}<span>${window.NAMES[w]||w}</span></div><div class="bub"><span class="tx">${gapSelects(e,t)}</span></div></div>`;}).join('')+'</div>';bindGaps(el);
 return {check(){const r=gapCheck(e,el);if(r==null)return null;return {ok:r.n===r.max,pts:r.n,max:r.max,pairs:r.pairs,given:e.lines.map(([w,t])=>`${window.NAMES[w]||w}: `+givenFill(t,r.vals)).join('<br>'),sol:e.lines.map(([w,t])=>`${window.NAMES[w]||w}: `+fill(e,t)).join('<br>'),say:e.lines.map(([w,t])=>[w,strip(fill(e,t,false))])};}};};
function closest(v,ans){const n=x=>(window.CLOSE_N?window.CLOSE_N(x):DN(x)).split(' ');const a=n(v);let best=ans[0],bs=-1;ans.forEach(x=>{const b=n(x);let sc=0;b.forEach((t,i)=>{if(a[i]===t)sc+=i===0?3:2;else if(a.includes(t))sc+=1;});sc-=Math.abs(a.length-b.length);if(sc>bs){bs=sc;best=x;}});return best;}
const joinTok=a=>a.join(' ').replace(/\s+([?.!,])/g,'$1').replace(/’ /g,'’');
RENDER.order=(e,el)=>{
 let toks=e.tok.map((t,i)=>({t,i}));let sh;do{sh=shuffle(toks);}while(toks.length>2&&sh.every((x,k)=>x.i===k));
 el.innerHTML=`<div class="ex-sub">Tippe die Bausteine in der richtigen Reihenfolge an. Antippen im oberen Feld legt einen Baustein zurück.</div>
 <div class="zone empty" id="zone" data-ph="Hier entsteht dein Satz …"></div><div class="pool" id="pool">${sh.map(x=>`<button class="tok" data-i="${x.i}">${x.t}</button>`).join('')}</div>`;
 const zone=$('#zone',el),pool=$('#pool',el);
 const letters=e.tok.every(t=>/^[a-z]$/i.test(t));
 const complete=()=>!$$('.tok',pool).some(b=>answers.clean(b.textContent));
 const upd=()=>{zone.classList.toggle('empty',!zone.children.length);ready(complete());};
 el.addEventListener('click',ev=>{const b=ev.target.closest('.tok');if(!b||b.disabled)return;(b.parentElement===pool?zone:pool).appendChild(b);upd();});
 return {check(){if(!complete())return null;const got=$$('.tok',zone).map(b=>b.textContent);$$('.tok',el).forEach(b=>{b.disabled=true;});
  const r=letters?compare(got.join(''),[e.tok.join('')]):compare(joinTok(got),[joinTok(e.tok),...e.alts],false);zone.classList.add(r.ok?'ok':'bad');return {ok:r.ok,pts:r.ok?1:0,max:1,sol:joinTok(e.tok),given:esc(joinTok(got)),raw:joinTok(got),orderHint:!r.ok&&!letters,showSol:letters&&r.showSol,say:sayOf(e,joinTok(e.tok))};}};};
RENDER.write=(e,el)=>{
 el.innerHTML=(e.img?`<div class="ex-img">${e.img}</div>`:'')+(e.prompt?`<div class="prompt">${e.prompt}</div>`:'')+`<input class="inp" id="inp" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${e.ph||'Schreibe hier auf '+LANG.name+' …'}" aria-label="Antwort">
 <div class="acc">${LANG.acc.map(c=>`<button type="button" data-c="${c}">${c}</button>`).join('')}</div>
 <div class="legend">Schreibfehler, Akzente und Satzzeichen kosten keine Punkte. Achte auf die richtigen Wörter und Formen.</div>`;
 const inp=$('#inp',el);inp.addEventListener('input',()=>ready(inp.value.trim().length>0));
 inp.addEventListener('keydown',ev=>{const cb=$('#checkBtn');if(ev.key==='Enter'&&inp.value.trim().length>0&&cb)cb.click();});
 $$('.acc button',el).forEach(b=>b.onclick=()=>{const s=inp.selectionStart??inp.value.length,t=inp.selectionEnd??s;inp.value=inp.value.slice(0,s)+b.dataset.c+inp.value.slice(t);inp.focus();inp.setSelectionRange(s+1,s+1);ready(inp.value.trim().length>0);});
 return {check(){if(!inp.value.trim())return null;const r=compare(inp.value,e.ans);inp.classList.add(r.ok?'ok':'bad');inp.disabled=true;$$('.acc button',el).forEach(b=>b.disabled=true);
  const best=r.solution||closest(inp.value,e.ans);return {ok:r.ok,pts:r.ok?1:0,max:1,sol:best,showSol:r.showSol,given:esc(inp.value),raw:inp.value,pairs:r.ok?[]:[[inp.value,best,e.prompt||'']],say:sayOf(e,strip(best))};}};};
const PCOL=['#2563eb','#c8102e','#16a34a','#d97706','#7c3aed','#0891b2'];
RENDER.match=(e,el)=>{
 const Ls=shuffle(e.pairs.map((p,i)=>({t:p[0],i}))),Rs=shuffle(e.pairs.map((p,i)=>({t:p[1],i})));
 el.innerHTML=`<div class="ex-sub">Tippe links etwas an und dann rechts das Passende. Nochmal antippen löst ein Paar.</div>
 <div class="match"><div class="col">${Ls.map(x=>`<button class="mi" data-side="L" data-i="${x.i}">${x.t}</button>`).join('')}</div><div class="col">${Rs.map(x=>`<button class="mi" data-side="R" data-i="${x.i}">${x.t}</button>`).join('')}</div></div>`;
 const pairs={};let selL=null;
 const paint=()=>{$$('.mi',el).forEach(b=>{b.style.borderColor='';b.style.background='';const t=b.querySelector('.tag');if(t)t.remove();b.classList.remove('sel');});
  let n=0;Object.entries(pairs).forEach(([l,r])=>{const col=PCOL[n%6];n++;[$(`.mi[data-side="L"][data-i="${l}"]`,el),$(`.mi[data-side="R"][data-i="${r}"]`,el)].forEach(b=>{b.style.borderColor=col;b.style.background=col+'14';b.insertAdjacentHTML('beforeend',`<span class="tag" style="background:${col}">${n}</span>`);});});
  if(selL!=null)$(`.mi[data-side="L"][data-i="${selL}"]`,el).classList.add('sel');ready(Object.keys(pairs).length===e.pairs.length);};
 $$('.mi',el).forEach(b=>b.onclick=()=>{if(b.disabled)return;const i=b.dataset.i;
  if(b.dataset.side==='L'){if(pairs[i]!=null){delete pairs[i];selL=null;}else selL=(selL===i?null:i);}
  else{const owner=Object.keys(pairs).find(k=>pairs[k]===i);if(owner!=null){delete pairs[owner];}else if(selL!=null){pairs[selL]=i;selL=null;}else{toast('Tippe zuerst links etwas an.');}}
  paint();});
 return {check(){if(Object.keys(pairs).length<e.pairs.length)return null;let n=0;Object.entries(pairs).forEach(([l,r])=>{const g=l===r;if(g)n++;[$(`.mi[data-side="L"][data-i="${l}"]`,el),$(`.mi[data-side="R"][data-i="${r}"]`,el)].forEach(b=>b.classList.add(g?'ok':'bad'));});
  $$('.mi',el).forEach(b=>b.disabled=true);const wrongP=Object.entries(pairs).filter(([l,r])=>l!==r).map(([l,r])=>`${e.pairs[l][0]} → <span class="gw">${e.pairs[r][1]}</span>`);const mtips=Object.entries(pairs).filter(([l,r])=>l!==r&&e.pairs[l][2]).map(([l])=>({t:e.pairs[l][2]})).slice(0,3);return {ok:n===e.pairs.length,pts:n,max:e.pairs.length,tips:mtips,log:e.tip||mtips.length?{gaps:Object.entries(pairs).filter(([l,r])=>l!==r).map(([l,r])=>[strip(e.pairs[l][0]+' – '+e.pairs[r][1]),strip(e.pairs[l][0]+' – '+e.pairs[l][1])])}:undefined,given:wrongP.join('<br>'),sol:e.pairs.map(p=>`${p[0]} → ${p[1]}`).join('<br>'),say:sayOf(e,null)};}};};
function roomSel(el,e,multi){const R=window.ROOMS[e.room];
 el.innerHTML=`<div class="ex-sub">${multi?'Tippe im Bild alles an, was passt. Nochmal tippen hebt die Markierung auf.':'Tippe im Bild auf den richtigen Gegenstand.'}</div><div class="roomwrap">${R.svg}</div>`;
 const sel=new Set();
 $$('.ri',el).forEach(g=>{g.setAttribute('tabindex','0');g.setAttribute('role','button');
  const f=()=>{if(g.dataset.lock)return;const k=g.dataset.item;if(multi){if(sel.has(k)){sel.delete(k);g.classList.remove('sel');}else{sel.add(k);g.classList.add('sel');}}else{sel.clear();$$('.ri',el).forEach(x=>x.classList.remove('sel'));sel.add(k);g.classList.add('sel');}ready(sel.size>0);};
  g.addEventListener('click',f);g.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();f();}});});
 return {R,sel};}
RENDER.click=(e,el)=>{const {R,sel}=roomSel(el,e,false);
 return {check(){if(!sel.size)return null;const s=[...sel][0];$$('.ri',el).forEach(g=>{g.dataset.lock=1;g.classList.remove('sel');if(g.dataset.item===e.target)g.classList.add('ok');else if(g.dataset.item===s)g.classList.add('bad');});
  const ok=s===e.target;return {ok,pts:ok?1:0,max:1,given:R.labels[s],sol:R.labels[e.target],say:sayOf(e,strip(R.labels[e.target]))};}};};
RENDER.mark=(e,el)=>{const {R,sel}=roomSel(el,e,true);const T=new Set(e.targets);
 return {check(){if(!sel.size)return null;let hit=0,fp=0;$$('.ri',el).forEach(g=>{g.dataset.lock=1;const k=g.dataset.item;g.classList.remove('sel');
  if(T.has(k)&&sel.has(k)){g.classList.add('ok');hit++;}else if(!T.has(k)&&sel.has(k)){g.classList.add('bad');fp++;}else if(T.has(k))g.classList.add('miss');});
  const pts=Math.max(0,hit-fp);const miss=e.targets.filter(k=>!sel.has(k)),extra=[...sel].filter(k=>!T.has(k));return {ok:hit===T.size&&fp===0,pts,max:T.size,given:[miss.length?'Nicht markiert: '+miss.map(k=>R.labels[k]).join(', '):'',extra.length?'Zu viel markiert: '+extra.map(k=>R.labels[k]).join(', '):''].filter(Boolean).join('<br>'),sol:e.targets.map(k=>R.labels[k]).join(', '),say:sayOf(e,null)};}};};
RENDER.multi=(e,el)=>{
 const o=e.keep?e.o.slice():shuffle(e.o);el.innerHTML=`${e.img?`<div class="ex-img">${e.img}</div>`:''}<div class="ex-sub">${e.sub||'Tippe alle passenden an (mehrere sind richtig).'}</div><div class="chips${e.keep?' chips-sent':''}">${o.map((x,i)=>`<button class="chipc" data-i="${i}">${x[0]}</button>`).join('')}</div>`;
 $$('.chipc',el).forEach(b=>b.onclick=()=>{if(b.disabled)return;b.classList.toggle('sel');ready($$('.chipc.sel',el).length>0);});
 return {check(){const s=$$('.chipc.sel',el);if(!s.length)return null;let hit=0,fp=0;const T=e.o.filter(x=>x[1]).length;$$('.chipc',el).forEach(b=>{const x=o[+b.dataset.i];const on=b.classList.contains('sel');b.disabled=true;
  if(x[1]&&on){b.classList.add('ok');hit++;}else if(!x[1]&&on){b.classList.add('bad');fp++;}else if(x[1]&&!on){b.classList.add('miss');}});
  const mi=e.o.filter((x,i)=>x[1]&&!$$('.chipc',el).find(b=>o[+b.dataset.i]===x&&b.classList.contains('ok'))).map(x=>x[0]),ex=e.o.filter(x=>!x[1]&&$$('.chipc',el).find(b=>o[+b.dataset.i]===x&&b.classList.contains('bad'))).map(x=>x[0]);
  return {ok:hit===T&&fp===0,pts:Math.max(0,hit-fp),max:T,sol:e.o.filter(x=>x[1]).map(x=>x[0]).join(' · '),given:[mi.length?'Vergessen: '+mi.join(', '):'',ex.length?'Falsch angetippt: '+ex.join(', '):''].filter(Boolean).join('<br>'),say:sayOf(e,null)};}};};
RENDER.seg=(e,el)=>{
 const ch={};
 el.innerHTML=`${e.img?`<div class="ex-img">${e.img}</div>`:''}<div class="ex-sub">${e.sub||(e.tf?LANG.tfSub:'Wähle in jeder Zeile die richtige Antwort.')}</div><div class="segs">`+e.rows.map((r,i)=>{const [p,ans,au,who]=r;
  return `<div class="segrow" data-r="${i}"><div class="sg-p">${au?spk(au,who||'','', 'Anhören'):''}<span class="sg-t">${p}</span></div><div class="sg-o${e.tf?' tf':''}">${(r[4]||e.opts).map(o=>`<button type="button" class="sgb${e.tf?(o===e.opts[0]?' v':' f'):''}" data-v="${esc(o)}">${e.tf?(o===e.opts[0]?'✓ ':'✗ ')+o:o}</button>`).join('')}</div></div>`;}).join('')+'</div>';
 $$('.segrow',el).forEach(row=>{$$('.sgb',row).forEach(b=>b.onclick=()=>{if(b.disabled)return;$$('.sgb',row).forEach(x=>x.classList.remove('sel'));b.classList.add('sel');ch[row.dataset.r]=b.dataset.v;ready(Object.keys(ch).length===e.rows.length);});});
 return {check(){if(Object.keys(ch).length<e.rows.length)return null;let n=0;const pairs=[],gv=[];
  $$('.segrow',el).forEach(row=>{const r=e.rows[+row.dataset.r];const v=ch[row.dataset.r];const okr=v===r[1];if(okr)n++;else{pairs.push([v,r[1],strip(r[0])]);gv.push(`${strip(r[0]).trim()||'…'}: <span class="gw">${esc(v)}</span> (richtig: <b>${esc(r[1])}</b>)`);}row.classList.add(okr?'ok':'bad');
   $$('.sgb',row).forEach(b=>{b.disabled=true;if(b.dataset.v===r[1])b.classList.add('ok');else if(b.dataset.v===v)b.classList.add('bad');});});
  return {ok:n===e.rows.length,pts:n,max:e.rows.length,pairs,given:gv.join('<br>'),sol:e.rows.map(r=>`${strip(r[0]).trim()||(r[2]?'«&nbsp;'+r[2]+'&nbsp;»':'…')} → <b>${r[1]}</b>`).join('<br>'),showSol:false,say:sayOf(e,null)};}};};
/* Geschlechter-Check: ein Nomen nach dem anderen (zufällige Reihenfolge), Fehler kommen am Ende noch einmal; Punkte = erster Versuch */
RENDER.genus=(e,el)=>{
 const IT=e.items,N=IT.length;let q=shuffle(IT.map((_,i)=>i));const first={},gv={},wrong=[];let solved=0,checked=false,lock=false,tmr=0;
 const AR={m:'le',f:'la'},GW={m:'männlich',f:'weiblich'},SY={m:'♂',f:'♀'};
 const opts=it=>it.k==='mf'?[['m','m.'],['f','f.']]:[['m','le'],['f','la']];
 const full=it=>it.k==='mf'?'l’'+it.w:AR[it.g]+' '+it.w;
 const lab=it=>full(it)+(it.ctx?' ('+it.ctx+')':'');
 el.innerHTML=`<div class="gn"><div class="gn-top"><span class="gn-cnt"></span><span class="gn-again" hidden></span></div><div class="gn-bar"><i></i></div><div class="gn-stage"></div></div>`;
 const stage=$('.gn-stage',el),cnt=$('.gn-cnt',el),ag=$('.gn-again',el),bar=$('.gn-bar i',el);
 const top=()=>{cnt.innerHTML=`<b>${solved}</b> / ${N} geschafft`;bar.style.width=(solved/N*100)+'%';const r=q.filter(i=>first[i]===false).length;ag.hidden=!r;ag.textContent=`🔁 ${r} ${r===1?'Wort kommt':'Wörter kommen'} am Ende nochmal`;};
 function show(){clearTimeout(tmr);if(!el.isConnected)return;top();if(!q.length){finish();return;}
  const i=q[0],it=IT[i],rep=first[i]===false;lock=false;
  stage.innerHTML=`<div class="gn-card${rep?' rep':''}">${rep?'<span class="gn-rep">🔁 Noch einmal</span>':''}<div class="gn-ic">${it.ic||''}</div>
  <div class="gn-w">${it.k==='mf'?'<span class="gn-art">l’</span>':'<span class="gn-slot">?</span>'}<b>${it.w}</b></div>${it.ctx?`<div class="gn-ctx">${it.ctx}</div>`:''}<div class="gn-de">= ${it.de}</div></div>
  <div class="gn-q">${it.k==='mf'?'Männlich oder weiblich?':'le oder la?'}</div>
  <div class="gn-btns">${opts(it).map(([v,l])=>`<button type="button" class="gnb gn-${v}" data-v="${v}"><b>${SY[v]} ${l}</b><small>${GW[v]}</small></button>`).join('')}</div><div class="gn-fb" role="status" aria-live="polite"></div>`;
  $$('.gnb',stage).forEach(b=>b.onclick=()=>pick(b.dataset.v));}
 function pick(v,fast){if(lock||!q.length)return;lock=true;const i=q.shift(),it=IT[i],ok=v===it.g;
  if(first[i]===undefined){first[i]=ok;if(!ok){gv[i]=v;wrong.push(i);}}
  if(ok)solved++;else q.push(i);
  if(fast){lock=false;return;}
  top();
  $$('.gnb',stage).forEach(b=>{b.disabled=true;if(b.dataset.v===it.g)b.classList.add('ok');else if(b.dataset.v===v)b.classList.add('bad');});
  const s=$('.gn-slot',stage);if(s){s.textContent=AR[it.g];s.className='gn-slot on g-'+it.g;}
  const a=$('.gn-art',stage);if(a)a.insertAdjacentHTML('afterend',` <i class="gn-mf g-${it.g}">${it.g}.</i>`);
  $('.gn-card',stage).classList.add(ok?'ok':'bad','g-'+it.g);
  const fb=$('.gn-fb',stage);
  if(ok){fb.innerHTML=`<div class="gn-ok">✓ ${PRAISE[Math.floor(Math.random()*PRAISE.length)]} <b class="c-${it.g}">${full(it)}</b>${spk(it.say||full(it),'','mini')}</div>`;tmr=setTimeout(show,950);}
  else{fb.innerHTML=`<div class="gn-why g-${it.g}"><div class="gn-wh"><span class="gn-chip g-${it.g}">${SY[it.g]} ${it.k==='mf'?it.g+'.':AR[it.g]}</span><b>${full(it)}</b> ist <b class="c-${it.g}">${GW[it.g]}</b>${spk(it.say||full(it),'','mini')}</div>
   <div class="gn-r">${it.why}</div><div class="gn-later">🔁 Dieses Wort kommt am Ende noch einmal.</div><button type="button" class="btn gn-next">Weiter →</button></div>`;
   $('.gn-next',fb).onclick=show;}}
 function finish(){const fr=IT.filter((_,i)=>first[i]).length;
  stage.innerHTML=`<div class="gn-done"><div class="gn-big">🎉</div><b>Alle ${N} Wörter geschafft!</b><div>Beim ersten Versuch richtig: <b>${fr} von ${N}</b></div>${wrong.length?`<div class="gn-sub">Diese Wörter waren zuerst falsch – schau sie dir in der Lernliste noch einmal an:</div><div class="gn-chips">${wrong.map(i=>`<span class="gn-c g-${IT[i].g}">${lab(IT[i])}</span>`).join('')}</div>`:''}</div>`;
  const cb=$('#checkBtn');if(cb)cb.hidden=false;ready(true);tmr=setTimeout(()=>{if(!checked&&el.isConnected){const b=$('#checkBtn');if(b&&!b.dataset.next&&!b.disabled)b.click();}},700);}
 el.gnSolve=(c)=>{clearTimeout(tmr);let k=0;while(q.length){const it=IT[q[0]];pick((!c&&k===0)?(it.g==='m'?'f':'m'):it.g,true);k++;}top();finish();clearTimeout(tmr);};
 const cb=$('#checkBtn');if(cb)cb.hidden=true;
 show();
 return {check(){if(q.length)return null;checked=true;clearTimeout(tmr);const pts=IT.filter((_,i)=>first[i]).length;
  const gw=wrong.map(i=>{const it=IT[i];return `${lab(it)} – getippt: ${it.k==='mf'?gv[i]+'.':AR[gv[i]]}`;});
  return {ok:pts===N,pts,max:N,pairs:[],given:gw.length?gw.join('<br>'):'alles richtig',sol:wrong.length?wrong.map(i=>lab(IT[i])).join('<br>'):'alles richtig',showSol:false,
   log:{gwrong:wrong.map(i=>lab(IT[i]))}};}};};
RENDER.detect=(e,el)=>{
 const parts=[];e.text.replace(/\[([^\]|]+)\|([^\]]+)\]|(\S+)/g,(m,w,r,plain)=>{parts.push(w?{t:w,r,err:true}:{t:plain,err:false});return m;});
 el.innerHTML=`<div class="ex-sub">${e.sub||`Tippe alle falschen Wörter an. Es sind <b>${parts.filter(p=>p.err).length} Fehler</b>.`}</div><div class="dettext">${parts.map((p,i)=>`<button type="button" class="dw" data-i="${i}">${p.t}</button>`).join(' ')}</div>`;
 const sel=new Set();
 $$('.dw',el).forEach(b=>b.onclick=()=>{if(b.disabled)return;const i=+b.dataset.i;if(sel.has(i)){sel.delete(i);b.classList.remove('sel');}else{sel.add(i);b.classList.add('sel');}ready(sel.size>0);});
 const errs=parts.filter(p=>p.err).length;
 return {check(){if(!sel.size)return null;let hit=0,fp=0;$$('.dw',el).forEach(b=>{const p=parts[+b.dataset.i];b.disabled=true;const on=sel.has(+b.dataset.i);
  if(p.err){if(on)hit++;b.classList.add(on?'ok':'miss');b.innerHTML=`<s>${p.t}</s> <ins>${p.r}</ins>`;}else if(on){fp++;b.classList.add('bad');}});
  const fixed=parts.map(p=>p.err?p.r:p.t).join(' ');const dpairs=parts.map((p,i)=>p.err?[p.t,p.r,i>0?parts[i-1].t:'']:null).filter(Boolean);const fps=parts.filter((p,i)=>!p.err&&sel.has(i)).map(p=>p.t);
  return {ok:hit===errs&&fp===0,pts:Math.max(0,hit-fp),max:errs,pairs:dpairs,detect:true,raw:parts.map(p=>p.t).join(' '),given:`${hit} von ${errs} Fehlern gefunden${fps.length?` · ohne Fehler waren: ${fps.map(esc).join(', ')}`:''}`,sol:parts.map(p=>p.err?`<u>${p.r}</u>`:p.t).join(' '),showSol:true,say:sayOf(e,e.speak===false?null:fixed)};}};};

/* ---------- Ergebnis ---------- */
function medal(col,label){return `<svg class="medal" viewBox="0 0 120 120" aria-hidden="true"><path d="M40,4 L60,48 L80,4 Z" fill="#c8102e"/><path d="M48,4 L60,32 L72,4Z" fill="#2563eb"/><circle cx="60" cy="74" r="38" fill="${col}" stroke="#fff" stroke-width="5"/><circle cx="60" cy="74" r="28" fill="none" stroke="#ffffff88" stroke-width="3"/><text x="60" y="82" text-anchor="middle" font-family="FredokaApp,sans-serif" font-size="${label.length>4?17:22}" font-weight="700" fill="#fff">${label}</text></svg>`;}
function result(){
 if(!S){go('home');return;}
 const res=S.res.filter(Boolean);const pts=res.reduce((a,r)=>a+r.pts,0),max=res.reduce((a,r)=>a+r.max,0)||1,pct=Math.round(pts/max*100);
 if(HUB&&HUB.result){const out=HUB.result(S,{res,pts,max,pct});if(out!=null){main.innerHTML=out;if(HUB.mounted)HUB.mounted(S);return;}}
 const st=pct>=90?3:pct>=70?2:pct>=50?1:0;
 if(S.mode==='chapter'){const p=chp(S.ch);p.best=Math.max(p.best||0,pct);p.runs=(p.runs||0)+1;save();}
 if(S.mode==='test'){P.test.runs++;P.test.best=Math.max(P.test.best??0,pct);P.test.stars=Math.max(P.test.stars,st);P.test.last=pct;save();}
 if(!S.logged){S.logged=1;const fr=res.filter(x=>x.ok).length;lg({kind:S.mode==='test'?'test_end':S.mode==='chapter'?'chapter_end':S.mode+'_end',mode:S.mode,ch:S.mode==='chapter'?S.ch:S.mode==='test'?'test':null,run:S.run||null,pct,pts,max,stars:st,tasks:res.length,firstRight:fr,done:S.mode==='chapter'?pct>=70:undefined,best:S.mode==='chapter'?chp(S.ch).best:S.mode==='test'?P.test.best:undefined,wrongTasks:res.filter(x=>!x.ok).map(x=>x.e.id),ms:Date.now()-S.t0,flush:true});}
 const badge=st===3?medal('#f59e0b','GOLD'):st===2?medal('#94a3b8','SILBER'):st===1?medal('#b45309','BRONZE'):'';
 const title=LANG.end[st===3?0:st===2?1:st===1?2:3];
 const wrong=res.filter(r=>!r.ok);const by={};wrong.forEach(r=>{const k=r.e.ref||r.e.ch;(by[k]=by[k]||[]).push(r.e);});
 let rev='';
 if(wrong.length){rev=`<div class="review"><h3>📌 Das solltest du noch einmal üben</h3>`+Object.entries(by).map(([ch,es])=>{const c=CHMAP[ch]||CHMAP.test;const tags=[...new Set(es.map(x=>x.tag||tlabel(x)[0]))];
  return `<div class="it"><div class="t"><b>${c.icon||''} ${c.title}</b><br><span class="legend">${es.length} ${es.length>1?'Fehler':'Fehler'}: ${tags.join(' · ')}</span></div>${CHMAP[ch]&&ch!=='test'?`<button class="btn small" data-open="${ch}">📘 Erklärung</button><button class="btn small ghost" data-practice="${ch}">✏️ Üben</button>`:''}</div>`;}).join('')+`</div>`;}
 else rev=`<div class="tip" style="margin-top:16px"><span class="tip-ic">🎉</span><div>${LANG.allOk}</div></div>`;
 main.innerHTML=`<div class="ex-wrap"><div class="ex-card result fade">${S.mode==='test'?`<div class="kick-red">ABSCHLUSSTEST · ${L.title}</div>`:''}
 ${badge}<div class="stars">${[0,1,2].map(i=>`<span class="s ${i<st?'on':''}" style="animation-delay:${i*.2}s">★</span>`).join('')}</div>
 <div class="score">${pts} / ${max} Punkte</div><div class="score-sub">${pct} % · ${title}</div>
 ${S.mode==='chapter'?`<div class="legend" style="margin-top:8px">${pct>=70?'✓ Kapitel geschafft! Der Haken ist gesetzt.':'Für den Haken brauchst du mindestens 70 %.'}</div>`:''}${S.mode==='test'?`<div class="legend" style="margin-top:8px">${res.length} Aufgaben · gezählt wird der erste Versuch</div>`:''}${rev}${S.mode==='test'&&EXTRA().length?`<div class="tip xtip"><span class="tip-ic">🧡</span><div><b>Extra-Übung:</b> Deine typischen Fehler gezielt üben – mit Erklärung. ${EXTRA().map(c=>`<button class="btn small extra-btn" data-open="${c.id}">${c.title}</button>`).join(' ')}</div></div>`:''}
 <div class="toolbar center">${S.mode==='test'?'<button class="btn red" data-test="1">↻ Neuer Test</button>':S.mode==='chapter'?`<button class="btn" data-practice="${S.ch}">↻ Noch einmal (neue Aufgaben)</button>${nextReg(CHMAP[S.ch])?`<button class="btn green" data-open="${nextReg(CHMAP[S.ch]).id}">Nächstes Kapitel →</button>`:CHMAP[S.ch].extra?'':'<button class="btn red" data-test="1">🏆 Abschlusstest</button>'}`:S.mode==='mix'?'<button class="btn" data-mix="1">↻ Neue Mischung</button>':''}<button class="btn ghost" data-home="1">Zur Übersicht</button></div>${S.mode==='chapter'&&CHMAP[S.ch].after?CHMAP[S.ch].after:''}
 ${S.mode==='test'?`<div class="chreset"><span class="legend" id="testBest">Test-Bestwert: <b>${tview().best??0} %</b> · ${stars(tview().stars)} · ${tview().runs}× gemacht</span><button class="btn ghost small" data-testreset="1">🗑 Test-Bestwerte löschen</button></div>`:S.mode==='chapter'?`<div class="chreset"><span class="legend">Ganz von vorn beginnen?</span><button class="btn ghost small" data-chreset="${S.ch}">↺ Kapitel zurücksetzen</button></div>`:''}</div></div>`;
 if(st>=2&&S.mode!=='single')confetti();
}

/* ---------- Navigation ---------- */
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-open],[data-practice],[data-test],[data-home],[data-mix],[data-reset],[data-quit],[data-chreset],[data-testreset]');if(!b)return;
 if(b.dataset.open)go('lesson',b.dataset.open);else if(b.dataset.practice)startChapter(b.dataset.practice);else if(b.dataset.test)startTest();else if(b.dataset.home)go('home');else if(b.dataset.mix)startMix();
 else if(b.dataset.quit){if(S&&S.res.filter(Boolean).length&&S.mode!=='single'&&!confirm('Übung abbrechen? Dein Ergebnis wird nicht gespeichert.'))return;if(S&&S.mode==='chapter')go('lesson',S.ch);else if(HUB&&HUB.quit)HUB.quit(S);else go('home');}
 else if(b.dataset.reset){if(confirm('Willst du wirklich den ganzen Fortschritt dieser Lektion löschen? Alle Haken, gelösten Aufgaben, eigenen Texte und Test-Bestwerte werden gelöscht.')){lg({kind:'reset_lesson',flush:true});P=blank();save();try{Object.keys(localStorage).filter(k=>k.startsWith(WKEY+'_w_')).forEach(k=>localStorage.removeItem(k));}catch(e){}go('home');toast('Fortschritt zurückgesetzt.');}}
 else if(b.dataset.chreset){const id=b.dataset.chreset,c=CHMAP[id];if(!confirm(`Kapitel „${strip(c.title)}“ zurücksetzen?\nHaken und Bestwert dieses Kapitels werden gelöscht. Beim nächsten Üben kommen bevorzugt Aufgaben, die du noch nicht hattest.`))return;
  const inLesson=!!b.closest('#chReset');lg({kind:'reset_chapter',ch:id,before:P.ch[id]?{runs:P.ch[id].runs||0,best:P.ch[id].best||0}:null,flush:true});delete P.ch[id];save();
  if(inLesson){chp(id).seen=true;save();$('#chReset').outerHTML=chResetBar(id);updateTop();}else startChapter(id);
  toast('Kapitel zurückgesetzt – neue Aufgaben!');}
 else if(b.dataset.testreset){if(confirm('Test-Bestwerte wirklich löschen?')){lg({kind:'reset_test',before:{runs:P.test.runs,best:P.test.best},flush:true});P.test=blank().test;save();const t=$('#testBest');if(t)t.innerHTML='Test-Bestwerte gelöscht.';b.disabled=true;toast('Test-Bestwerte gelöscht.');}}});
const logo=$('#logo');if(logo)logo.onclick=()=>go('home');
if(LG){LG.attach(L.slug);if(!HUB)try{LG.backfill(L.slug,P,CHAPTERS);}catch(err){}}
/* zentraler Stand angekommen → Übersicht / Kapitel-Stand neu zeichnen (nicht während einer Übung) */
if(SY)SY.on(()=>{try{updateTop();if(curView==='home'){const y=window.scrollY;VIEWS.home();window.scrollTo(0,y);}else if(curView==='lesson'){const b=$('#chReset');if(b&&b.querySelector('[data-chreset]'))b.outerHTML=chResetBar(b.querySelector('[data-chreset]').dataset.chreset);}}catch(e){}});
const VIEWS={home,lesson,practice,result};
window.ENGINE={cur:()=>curView,go,RENDER,speak,stopAudio,audioOf,playBig,transcript,compare,norm,shuffle,toast,confetti,medal,lg,CHMAP,ALLEX,gidOf,introBox,start:(mode,list,extra)=>go('practice',Object.assign({mode,list},extra||{})),state:()=>S,P:()=>P,tlabel,esc,strip,spk};
if(HUB&&HUB.views){Object.assign(VIEWS,HUB.views);if(HUB.init)HUB.init(window.ENGINE);}
/* Direktlink: #k=<kapitel> öffnet das Kapitel (z. B. aus der Probe-Klassenarbeit) */
{const hm=!HUB&&location.hash.match(/^#k=([\w-]+)$/);const hv=HUB&&HUB.initial?HUB.initial():null;
 if(hm&&CHMAP[hm[1]]){go('home',null);go('lesson',hm[1]);}else if(hv){go(hv[0],hv[1]);}else go('home');}
})();
