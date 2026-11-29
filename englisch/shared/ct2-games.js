/* ===================== MINI-SPIELE Englisch · Class Test 2 (29.11.2026) – Kopie der Französisch-Spiele (wo-games.js), englische Texte =====================
   In einem Kapitel:  <div class="wg" data-wg="spiel-id"></div>   Spiele stehen in window.WGAMES (data.js).
   Typen: race (Zeitrennen), memory (Memory), tree (Stammbaum beschriften), chat (Chat-Dialog).
   Rekorde lokal (en_wg_v1) + Protokoll-Ereignis „wgame_end“ im Dokument der Lektion. */
(function(W){
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=W.esc||(s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])));
const strip=W.strip||(s=>String(s).replace(/<[^>]+>/g,''));
const KEY='en_wg_v1';
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const all=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){return {};}};
const rec=id=>all()[id]||{best:0,plays:0};
function store(id,score,max,extra){const A=all();const r=A[id]||{best:0,plays:0};r.plays=(r.plays||0)+1;r.last=score;r.max=max;const nb=score>(r.best||0);r.best=Math.max(r.best||0,score);r.ts=Date.now();A[id]=r;
 try{localStorage.setItem(KEY,JSON.stringify(A));}catch(e){}
 const slug=(W.LESSON&&W.LESSON.slug)||'';if(W.LOG&&slug){try{W.LOG.event(slug,Object.assign({kind:'wgame_end',game:id,score,max,best:r.best,flush:true},extra||{}));}catch(e){}}
 return Object.assign({nb},r);}
function say(t,who){if(!t)return;const b=document.createElement('button');b.type='button';b.hidden=true;b.dataset.say=W.ttsText?W.ttsText(t):strip(t);if(who)b.dataset.who=who;document.body.appendChild(b);b.click();setTimeout(()=>b.remove(),50);}
const spk=(t,who)=>W.H&&W.H.spk?W.H.spk(t,who||''):'';
const SPEED=()=>W.WG_TEST?0.05:1; // Test: Zeiten verkürzen
const T=(ms)=>Math.max(5,Math.round(ms*SPEED()));
function head(g,id){const r=rec(id);return `<div class="wg-h"><span class="wg-ic">${g.ic||'🎮'}</span><div class="wg-ht"><span class="wg-k">Mini-Spiel</span><b>${g.t}</b></div><span class="wg-rec" title="Dein Rekord">🏆 ${r.best||0}${g.unit?' '+g.unit:''}</span></div>`;}
function endBox(g,id,score,max,lines,extra){const r=store(id,score,max,extra);
 const pct=max?score/max:0;const msg=pct>=.9?'Excellent! 🎉':pct>=.7?'Well done!':pct>=.5?'Not bad – nochmal?':'Keep going! Spiel noch eine Runde.';
 return `<div class="wg-end"><div class="wg-score"><b>${score}</b>${max?`<small> / ${max}</small>`:''}</div><div class="wg-msg">${msg}${r.nb&&r.plays>1?' <span class="wg-new">Neuer Rekord!</span>':''}</div>
 ${lines&&lines.length?`<div class="wg-miss"><div class="wg-mh">📌 Das merkst du dir:</div>${lines.join('')}</div>`:''}
 <div class="wg-btns"><button type="button" class="btn green wg-again">↻ Nochmal spielen</button></div></div>`;}
/* ---------- Zeitrennen: so viele richtige Antworten wie möglich in X Sekunden ---------- */
function race(el,g,id){const secs=g.secs||60;
 const intro=()=>{el.innerHTML=head(g,id)+`<div class="wg-body"><p class="wg-p">${g.sub||''}</p><ul class="wg-rules"><li>⏱️ ${secs} Sekunden</li><li>✓ richtig = 1 Punkt · 🔥 3 richtige hintereinander = 1 Bonuspunkt</li><li>✗ falsch → du siehst sofort die richtige Lösung</li></ul><div class="wg-btns"><button type="button" class="btn green big wg-go">▶ Start</button></div></div>`;
  $('.wg-go',el).onclick=play;};
 function play(){let pool=shuffle(g.items),i=0,score=0,streak=0,right=0,asked=0,left=secs,lock=false,done=false;const miss=[];
  el.innerHTML=head(g,id)+`<div class="wg-body"><div class="wg-bar"><i></i></div><div class="wg-stat"><span class="wg-time">⏱️ <b>${secs}</b> s</span><span class="wg-pts">⭐ <b>0</b></span><span class="wg-streak"></span></div><div class="wg-q"></div><div class="wg-prompt"></div><div class="wg-opts"></div><div class="wg-fb" aria-live="polite"></div></div>`;
  const bar=$('.wg-bar i',el),tm=$('.wg-time b',el),pt=$('.wg-pts b',el),st=$('.wg-streak',el),pr=$('.wg-prompt',el),op=$('.wg-opts',el),fb=$('.wg-fb',el),q=$('.wg-q',el);
  const t0=Date.now();const tick=setInterval(()=>{const el2=(Date.now()-t0)/1000/SPEED();left=Math.max(0,secs-el2);tm.textContent=Math.ceil(left);bar.style.width=(left/secs*100)+'%';if(left<=0)finish();},T(200));
  function next(){if(done)return;if(i>=pool.length){pool=shuffle(g.items);i=0;}const it=pool[i++];asked++;lock=false;
   q.innerHTML=it.q||g.q||'';pr.innerHTML=it.p;fb.innerHTML='';fb.className='wg-fb';
   const opts=g.opts?g.opts.slice():shuffle([it.a].concat(it.o||[]));
   op.innerHTML=opts.map(o=>`<button type="button" class="wg-o" data-v="${esc(o)}">${o}</button>`).join('');
   $$('.wg-o',op).forEach(b=>b.onclick=()=>{if(lock||done)return;lock=true;const ok=b.dataset.v===it.a;
    if(ok){score++;right++;streak++;if(streak%3===0){score++;st.textContent='🔥 Bonus!';}else st.textContent=streak>1?'🔥 '+streak:'';b.classList.add('ok');pt.textContent=score;if(it.say)say(it.say);setTimeout(next,T(380));}
    else{streak=0;st.textContent='';b.classList.add('bad');const r=$$('.wg-o',op).find(x=>x.dataset.v===it.a);if(r)r.classList.add('ok');fb.className='wg-fb bad';fb.innerHTML=`✗ Richtig: <b>${it.a}</b>${it.why?' – '+it.why:''}`;
     if(!miss.some(m=>m.p===it.p))miss.push(it);setTimeout(next,T(it.why?2200:1300));}});}
  function finish(){if(done)return;done=true;clearInterval(tick);
   const lines=miss.slice(0,6).map(m=>`<div class="wg-ml"><span>${m.p}</span> → <b>${m.a}</b>${m.why?`<small>${m.why}</small>`:''}</div>`);
   el.innerHTML=head(g,id)+`<div class="wg-body">`+endBox(g,id,score,0,lines,{right,asked})+`<p class="legend">${right} von ${asked} richtig beantwortet.</p></div>`;
   $('.wg-again',el).onclick=play;el.querySelector('.wg-rec').innerHTML='🏆 '+rec(id).best;}
  el._finish=finish;next();}
 intro();}
/* ---------- Memory: Englisch ↔ Deutsch ---------- */
function memory(el,g,id){const n=Math.min(g.n||6,g.pairs.length);
 const intro=()=>{el.innerHTML=head(g,id)+`<div class="wg-body"><p class="wg-p">${g.sub||'Finde die Paare: Englisch ↔ Deutsch. Jede Runde andere Wörter.'}</p><div class="wg-btns"><button type="button" class="btn green big wg-go">▶ Start</button></div></div>`;$('.wg-go',el).onclick=play;};
 function play(){const P=shuffle(g.pairs).slice(0,n);const cards=shuffle(P.flatMap((p,i)=>[{i,t:p[0],fr:true},{i,t:p[1],fr:false}]));let open=[],found=0,moves=0,lock=false;
  el.innerHTML=head(g,id)+`<div class="wg-body"><div class="wg-stat"><span>🔁 Züge: <b class="wg-mv">0</b></span><span>✓ Paare: <b class="wg-fd">0</b> / ${n}</span></div><div class="wg-mem">${cards.map((c,k)=>`<button type="button" class="wg-card${c.fr?' fr':''}" data-k="${k}" aria-label="Karte ${k+1}"><span class="wg-back">?</span><span class="wg-face">${c.t}</span></button>`).join('')}</div></div>`;
  $$('.wg-card',el).forEach(b=>b.onclick=()=>{if(lock)return;const c=cards[+b.dataset.k];if(b.classList.contains('up')||b.classList.contains('done'))return;b.classList.add('up');if(c.fr)say(c.t);open.push([b,c]);
   if(open.length===2){moves++;$('.wg-mv',el).textContent=moves;const [[b1,c1],[b2,c2]]=open;open=[];
    if(c1.i===c2.i){b1.classList.add('done');b2.classList.add('done');found++;$('.wg-fd',el).textContent=found;if(found===n)setTimeout(finish,T(500));}
    else{lock=true;b1.classList.add('no');b2.classList.add('no');setTimeout(()=>{b1.classList.remove('up','no');b2.classList.remove('up','no');lock=false;},T(950));}}});
  function finish(){const score=Math.max(10,100-Math.max(0,moves-n)*5);
   el.innerHTML=head(g,id)+`<div class="wg-body">`+endBox(g,id,score,100,P.map(p=>`<div class="wg-ml"><span class="fr">${p[0]}</span>${spk(p[0])} = ${p[1]}</div>`),{moves,pairs:n})+`<p class="legend">${n} Paare in ${moves} Zügen. Weniger Züge = mehr Punkte.</p></div>`;$('.wg-again',el).onclick=play;}
  el._finish=finish;el._cards=cards;}
 intro();}
/* ---------- Stammbaum beschriften ---------- */
function tree(el,g,id){
 function play(){const N=g.nodes;const chips=shuffle(N.filter(x=>x.ans).map(x=>x.ans).concat(g.extra||[]));const put={};let sel=null;
  const lines=(g.links||[]).map(([a,b,k])=>{const A=N.find(x=>x.id===a),B=N.find(x=>x.id===b);if(!A||!B)return '';
   if(k==='=')return `<line x1="${A.x}" y1="${A.y}" x2="${B.x}" y2="${B.y}" class="wg-l2"/>`;
   const my=(A.y+B.y)/2;return `<path d="M${A.x},${A.y} V${my} H${B.x} V${B.y}" class="wg-l1"/>`;}).join('');
  el.innerHTML=head(g,id)+`<div class="wg-body"><p class="wg-p">${g.sub||''}</p><div class="wg-tree" style="padding-bottom:${g.ratio||62}%"><svg viewBox="0 0 100 ${g.ratio||62}" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>
  ${N.map(x=>`<div class="wg-node${x.me?' me':''}${x.ans?' slot':''}" data-id="${x.id}" style="left:${x.x}%;top:${x.y/(g.ratio||62)*100}%"${x.ans?' role="button" tabindex="0"':''}><span class="wg-av">${x.av||'🙂'}</span><span class="wg-nm">${x.name||''}</span>${x.ans?`<span class="wg-lbl" data-ph="${esc(x.de||'?')}"></span>`:`<span class="wg-lbl fix">${x.lbl||''}</span>`}</div>`).join('')}</div>
  <div class="wg-pool">${chips.map((c,k)=>`<button type="button" class="wg-chip" draggable="true" data-k="${k}">${c}</button>`).join('')}</div>
  <p class="legend">Tippe ein Wort an und dann das Kästchen (oder ziehe es mit der Maus). Antippen eines Kästchens legt das Wort zurück.</p>
  <div class="wg-btns"><button type="button" class="btn wg-check" disabled>Prüfen</button></div><div class="wg-fb" aria-live="polite"></div></div>`;
  const pool=$('.wg-pool',el);
  const upd=()=>{$$('.wg-chip',el).forEach(b=>{b.classList.toggle('sel',sel===+b.dataset.k);b.hidden=Object.values(put).includes(+b.dataset.k);});
   $$('.wg-node.slot',el).forEach(s=>{const k=put[s.dataset.id];const l=$('.wg-lbl',s);l.innerHTML=k!=null?chips[k]:'';s.classList.toggle('filled',k!=null);});
   $('.wg-check',el).disabled=Object.keys(put).length<N.filter(x=>x.ans).length;};
  const place=(sid,k)=>{Object.keys(put).forEach(x=>{if(put[x]===k)delete put[x];});put[sid]=k;sel=null;upd();};
  $$('.wg-chip',el).forEach(b=>{b.onclick=()=>{sel=sel===+b.dataset.k?null:+b.dataset.k;upd();};b.addEventListener('dragstart',ev=>{try{ev.dataTransfer.setData('text/plain',b.dataset.k);}catch(e){}sel=+b.dataset.k;});});
  $$('.wg-node.slot',el).forEach(s=>{const f=()=>{if(el._checked)return;if(sel!=null)place(s.dataset.id,sel);else if(put[s.dataset.id]!=null){delete put[s.dataset.id];upd();}};
   s.addEventListener('click',f);s.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();f();}});
   s.addEventListener('dragover',ev=>{ev.preventDefault();s.classList.add('over');});s.addEventListener('dragleave',()=>s.classList.remove('over'));
   s.addEventListener('drop',ev=>{ev.preventDefault();s.classList.remove('over');let k=sel;try{const d=ev.dataTransfer.getData('text/plain');if(d!=='')k=+d;}catch(e){}if(k!=null&&!el._checked)place(s.dataset.id,k);});});
  el._checked=false;
  $('.wg-check',el).onclick=()=>{if(el._checked){play();return;}el._checked=true;let ok=0;const wrong=[];
   N.filter(x=>x.ans).forEach(x=>{const s=$(`.wg-node[data-id="${x.id}"]`,el);const k=put[x.id];const good=k!=null&&chips[k]===x.ans;if(good)ok++;else wrong.push(x);s.classList.add(good?'ok':'bad');if(!good)$('.wg-lbl',s).innerHTML=`<s>${k!=null?chips[k]:'–'}</s> ${x.ans}`;});
   const max=N.filter(x=>x.ans).length;const r=store(id,ok,max);el.querySelector('.wg-rec').innerHTML='🏆 '+r.best;
   const fb=$('.wg-fb',el);fb.className='wg-fb '+(ok===max?'ok':'bad');fb.innerHTML=(ok===max?`🎉 Alles richtig – ${ok} / ${max}! Perfect!`:`${ok} / ${max} richtig.`)+(wrong.length?`<div class="wg-miss">${wrong.map(x=>`<div class="wg-ml"><span>${x.name||''} (${x.de||''})</span> → <b>${x.ans}</b>${x.why?`<small>${x.why}</small>`:''}</div>`).join('')}</div>`:'')+(g.after?`<div class="wg-after">${g.after}</div>`:'');
   pool.hidden=true;const b=$('.wg-check',el);b.textContent='↻ Nochmal';b.classList.add('green');};
  el._put=put;el._chips=chips;el._place=place;}
 play();}
/* ---------- Chat: Antworten im Gespräch auswählen ---------- */
function chat(el,g,id){
 function play(){let i=0,first=0,tries=0;const miss=[];const who=g.partner||'Ty';const av=(W.CHARS||{})[who]||'';
  el.innerHTML=head(g,id)+`<div class="wg-body"><p class="wg-p">${g.sub||''}</p><div class="wg-chat"></div><div class="wg-copts"></div><div class="wg-fb" aria-live="polite"></div></div>`;
  const box=$('.wg-chat',el),op=$('.wg-copts',el),fb=$('.wg-fb',el);
  const bub=(t,me)=>{box.insertAdjacentHTML('beforeend',`<div class="wg-msg2${me?' me':''}">${me?'':`<span class="wg-cav">${av}</span>`}<span class="wg-bt">${t}${spk(t,me?'Arjen':who)}</span></div>`);box.scrollTop=box.scrollHeight;};
  function step(){if(i>=g.steps.length){finish();return;}const s=g.steps[i];tries=0;if(s.them){bub(s.them,false);say(s.them,who);}
   if(!s.opts){i++;setTimeout(step,T(600));return;}
   op.innerHTML=`<div class="wg-ch">${s.task||'Was antwortest du?'}</div>`+shuffle(s.opts.map((o,k)=>({o,k}))).map(x=>`<button type="button" class="wg-co" data-k="${x.k}">${x.o}</button>`).join('');
   $$('.wg-co',op).forEach(b=>b.onclick=()=>{if(b.disabled)return;const k=+b.dataset.k;tries++;
    if(k===0){if(tries===1)first++;op.innerHTML='';fb.innerHTML='';fb.className='wg-fb';bub(s.opts[0],true);say(s.opts[0],'Arjen');i++;setTimeout(step,T(900));}
    else{b.disabled=true;b.classList.add('bad');fb.className='wg-fb bad';fb.innerHTML=`✗ ${s.why||'Lies noch einmal, was '+who+' sagt.'}`;if(!miss.includes(s))miss.push(s);}});}
  function finish(){const n=g.steps.filter(s=>s.opts).length;op.innerHTML='';
   fb.className='wg-fb';fb.innerHTML=endBox(g,id,first,n,miss.map(s=>`<div class="wg-ml"><span>${s.task||''}</span> → <b>${s.opts[0]}</b></div>`));$('.wg-again',el).onclick=play;el.querySelector('.wg-rec').innerHTML='🏆 '+rec(id).best;}
  el._finish=finish;step();}
 el.innerHTML=head(g,id)+`<div class="wg-body"><p class="wg-p">${g.sub||''}</p><div class="wg-btns"><button type="button" class="btn green big wg-go">▶ Chat starten</button></div></div>`;$('.wg-go',el).onclick=play;}
const TYPES={race,memory,tree,chat};
function mount(el){if(el.dataset.on)return;const id=el.dataset.wg;const g=(W.WGAMES||{})[id];if(!g||!TYPES[g.type])return;el.dataset.on='1';el.classList.add('wgt-'+g.type);try{TYPES[g.type](el,g,id);}catch(e){el.innerHTML='<p class="legend">Spiel konnte nicht geladen werden.</p>';if(W.console)console.error(e);}}
function scan(root){$$('.wg:not([data-on])',root||document).forEach(mount);}
W.WG={mount,scan,rec,store};
const mo=new MutationObserver(()=>{if(document.querySelector('.wg:not([data-on])'))scan();});
const start=()=>{mo.observe(document.body,{childList:true,subtree:true});scan();};
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})(window);
