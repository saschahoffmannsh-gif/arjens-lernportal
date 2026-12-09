/* ===== Klassenarbeit-Vorbereitung (Dez 2026): Helfer für Lektionen ws-* =====
   Formen-Generatoren (3. Person -s, -ing, -ed), Tabellen-/Tipp-Helfer und zusätzliche Fehlerdiagnose
   (Fragen im present simple ohne do/does, as … as ↔ than, so … as). Lädt nach ct2.js. */
(function(W){
'use strict';
const IRR=(W.CT2&&W.CT2.IRR)||[];
const VOW=/[aeiou]/;
const DBL=new Set(['sit','run','swim','stop','plan','shop','get','put','hit','cut','begin','chat','jog','win','drop','hug','nod','skip','tap','clap','hop','hum','cut','set','let','dig','pat','rub','sob','slip','trip','wrap','jam','sun','beg','pin','zip']);
const be0=v=>String(v).replace(/^to /,'');
function s3(v){v=be0(v);if(v==='have')return 'has';if(v==='be')return 'is';if(/(s|sh|ch|x|z|o)$/.test(v))return v+'es';if(/[^aeiou]y$/.test(v))return v.slice(0,-1)+'ies';return v+'s';}
function ing(v){v=be0(v);if(/ie$/.test(v))return v.slice(0,-2)+'ying';if(/[^aeoy]e$/.test(v)&&v!=='be')return v.slice(0,-1)+'ing';if(DBL.has(v))return v+v.slice(-1)+'ing';return v+'ing';}
const PAST={};IRR.forEach(r=>{if(r[0]!=='be')PAST[r[0]]=r[1].split(' / ')[0];});Object.assign(PAST,{quit:'quit',keep:'kept',hold:'held',draw:'drew',grow:'grew',shake:'shook',steal:'stole',lead:'led',lend:'lent',shut:'shut',set:'set',let:'let',lie_:'lay'});
function ed(v){v=be0(v);if(PAST[v])return PAST[v];if(/e$/.test(v))return v+'d';if(/[^aeiou]y$/.test(v))return v.slice(0,-1)+'ied';if(DBL.has(v))return v+v.slice(-1)+'ed';return v+'ed';}
const TQ=(rows,h)=>`<table class="t"><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((c,i)=>`<td>${i===0?`<b>${c}</b>`:c}</td>`).join('')}</tr>`).join('')}</table>`;
/* Tippe-alle-Wörter: Ziel-Wörter statt Indizes (Text wird an Leerzeichen getrennt) */
const tapw=(q,text,targets,why,x={})=>{const ws=text.split(' ');const T=[].concat(targets).map(t=>t.toLowerCase());const on=[];ws.forEach((w,i)=>{if(T.includes(w.toLowerCase().replace(/[.,!?]$/,'')))on.push(i);});
 return W.GX.tap(q,text,on,why,x);};
const pickN=(arr,n,seed)=>{const a=arr.slice();let s=seed||7;const out=[];while(out.length<n&&a.length){s=(s*9301+49297)%233280;out.push(a.splice(s%a.length,1)[0]);}return out;};
/* Pronomen für Kurzantworten */
const PRON={I:'I',you:'you',we:'we',they:'they','the girls':'they','my parents':'they','the boys':'they','my friends':'they','Ty and Lily':'they','Ty':'he','Karam':'he','Josh':'he','Ryan':'he','my brother':'he','my dad':'he','Mr Eaton':'he','my grandpa':'he','Lily':'she','Ruby':'she','Ava':'she','Olivia':'she','my mum':'she','my sister':'she','Mrs Kwan':'she','Sherlock':'it','Ruby and Lily':'they','the shops':'they','the weather':'it','the film':'it','the test':'it','the quiz':'it','the girl':'she','a girl':'she','the man':'he','a man':'he','a butterfly':'it','another bird':'it','a bird':'it','the baby':'it','the dog':'it','a cat':'it','a dog':'it','my cat':'it','your brother':'he','your sister':'she','your friends':'they','your parents':'they','the teacher':'he','Sam':'he','the children':'they','the birds':'they','the students':'they','the bird':'it','the cat':'it','the bus':'it','the dog':'it','the shop':'it','the film':'it','it':'it','he':'he','she':'she'};
const pron=s=>PRON[s]||'it';
const is3=s=>/^(he|she|it)$/.test(pron(s));
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const ZT=['simple present','present progressive','going to future','simple past'];
/* ---------- Zusatz-Diagnose ---------- */
const strip=W.strip||(s=>String(s).replace(/<[^>]+>/g,''));
const norm=s=>strip(String(s)).toLowerCase().replace(/[’`´]/g,"'").replace(/[.,!?;:]/g,' ').replace(/\s+/g,' ').trim();
const D=(t,m)=>({t,m});
function extra(wrong,right){const w=norm(wrong),r=norm(right);if(!w||w===r)return [];const out=[];const wt=w.split(' '),rt=r.split(' ');
 /* Frage im present simple ohne do / does */
 if(/^(do|does) /.test(r)&&!/\b(do|does|did)\b/.test(w)&&!/^(is|are|am|was|were|can|will|have|has) /.test(w)){out.push(D('❓ Im simple present fragst du mit <b>Do</b> (I / you / we / they) oder <b>Does</b> (he / she / it) + Grundform: <b>Do</b> you like pizza? · <b>Does</b> she like pizza?','Frage: Do / Does + Subjekt + Grundform'));}
 if(/^(do|does) /.test(r)&&/^(do|does) /.test(w)){const a=wt[0],b=rt[0];if(a!==b){out.push(D(b==='does'?'🐍 Bei <b>he / she / it</b> (oder einem Namen) heißt es <b>Does</b> – nicht Do.':'👥 Bei <b>I / you / we / they</b> (oder mehreren) heißt es <b>Do</b> – nicht Does.',b==='does'?'he / she / it → Does':'I / you / we / they → Do'));}}
 if(/^(do|does) /.test(r)&&wt.length>2&&/^(do|does) /.test(w)){const sub=rt[1];if(wt[0]==='does'&&wt.slice(2).some(x=>rt.includes(x.replace(/(es|s)$/,''))&&!rt.includes(x)))out.push(D('🧱 Nach <b>does</b> kommt die <b>Grundform</b> – ohne -s: Does he <b>like</b> …? (das -s steckt schon in does)','does + Grundform'));}
 /* as … as / than / so */
 if(/\bnot so \w+ as\b/.test(w)&&/\bnot as \w+ as\b/.test(r))out.push(D('🇩🇪→🇬🇧 „nicht so … wie“ heißt im Englischen <b>not as … as</b> (nicht „so“): He isn’t <b>as</b> tall <b>as</b> Ben.','not as + Adjektiv + as'));
 if(/\bas \w+ than\b/.test(w)&&/\bas \w+ as\b/.test(r))out.push(D('⚖️ <b>Gleich</b> heißt as + Grundform + <b>as</b> (as old as). <b>than</b> gehört nur hinter die 1. Steigerung (older than).','as … as ≠ … than'));
 if(/\b(\w+er|more \w+) as\b/.test(w)&&/\b(\w+er|more \w+) than\b/.test(r)&&!/\bas \w+ as\b/.test(r))out.push(D('⚖️ Nach der <b>1. Steigerung</b> (older, more interesting, better) steht <b>than</b> (= als), nicht as.','Steigerung + than'));
 if(/\bas \w+(er|ier)\b as\b/.test(w)&&/\bas \w+ as\b/.test(r))out.push(D('⚖️ Zwischen <b>as … as</b> bleibt das Adjektiv in der <b>Grundform</b>: as <b>old</b> as – nicht as older as.','as + Grundform + as'));
 if(/\bas \w+ as\b/.test(r)&&!/\bas\b/.test(w)&&/\b(than|then)\b/.test(w))out.push(D('⚖️ Hier sind beide <b>gleich</b> (oder „nicht so … wie“) → <b>as … as</b> / <b>not as … as</b>, nicht than.','as … as für Gleiches'));
 if(/\bthe \w+est\b|\bthe most \w+/.test(r)&&/\b(than)\b/.test(w)&&!/\bthan\b/.test(r))out.push(D('👑 Mit <b>the …-est / the most …</b> (Superlativ) gibt es kein than: She is <b>the tallest</b> girl in the class.','Superlativ ohne than'));
 return out;}

const uniq=(a,ok)=>[...new Set(a)].filter(x=>x&&x!==ok);
const badS3=v=>uniq([v,v+'s',v+'es',v.replace(/y$/,'ies'),v.replace(/y$/,'s')],s3(v)).slice(0,3);
const badIng=v=>uniq([v+'ing',v.replace(/e$/,'')+'ing',v+v.slice(-1)+'ing',v.replace(/ie$/,'y')+'ing',v.replace(/e$/,'')+'eing'],ing(v)).slice(0,3);
const badEd=v=>uniq([v+'ed',v+'d',v.replace(/y$/,'ied'),v+v.slice(-1)+'ed',v+'ed'],ed(v)).filter(x=>x!==v).slice(0,3);

/* Steigerung: [Adjektiv, 1. Steigerung, 2. Steigerung, Art, Deutsch] */
const AD=[['tall','taller','the tallest','er','groß'],['old','older','the oldest','er','alt'],['long','longer','the longest','er','lang'],['short','shorter','the shortest','er','kurz'],['high','higher','the highest','er','hoch'],['low','lower','the lowest','er','niedrig'],['fast','faster','the fastest','er','schnell'],['slow','slower','the slowest','er','langsam'],['cold','colder','the coldest','er','kalt'],['warm','warmer','the warmest','er','warm'],['hard','harder','the hardest','er','hart / schwer'],['young','younger','the youngest','er','jung'],['small','smaller','the smallest','er','klein'],['cheap','cheaper','the cheapest','er','billig'],['strong','stronger','the strongest','er','stark'],['quick','quicker','the quickest','er','schnell'],
 ['nice','nicer','the nicest','e','nett'],['large','larger','the largest','e','groß'],['safe','safer','the safest','e','sicher'],['wide','wider','the widest','e','breit'],
 ['big','bigger','the biggest','dbl','groß'],['hot','hotter','the hottest','dbl','heiß'],['thin','thinner','the thinnest','dbl','dünn'],['sad','sadder','the saddest','dbl','traurig'],['wet','wetter','the wettest','dbl','nass'],['fit','fitter','the fittest','dbl','fit'],
 ['happy','happier','the happiest','y','glücklich'],['easy','easier','the easiest','y','leicht'],['funny','funnier','the funniest','y','lustig'],['heavy','heavier','the heaviest','y','schwer'],['busy','busier','the busiest','y','beschäftigt'],['pretty','prettier','the prettiest','y','hübsch'],['lazy','lazier','the laziest','y','faul'],['noisy','noisier','the noisiest','y','laut'],['early','earlier','the earliest','y','früh'],
 ['expensive','more expensive','the most expensive','more','teuer'],['difficult','more difficult','the most difficult','more','schwierig'],['interesting','more interesting','the most interesting','more','interessant'],['dangerous','more dangerous','the most dangerous','more','gefährlich'],['famous','more famous','the most famous','more','berühmt'],['beautiful','more beautiful','the most beautiful','more','schön'],['boring','more boring','the most boring','more','langweilig'],['exciting','more exciting','the most exciting','more','aufregend'],['popular','more popular','the most popular','more','beliebt'],['comfortable','more comfortable','the most comfortable','more','bequem'],['important','more important','the most important','more','wichtig'],
 ['good','better','the best','irr','gut'],['bad','worse','the worst','irr','schlecht']];
const CMP={};AD.forEach(r=>CMP[r[0]]=r);
const prev=W.diagnose;
W.diagnose=(a,b,ctx)=>{let o=[];try{o=prev?prev(a,b,ctx):[];}catch(e){o=[];}if(o&&o.length)return o;let e=[];try{e=extra(a,b);}catch(x){e=[];}return e;};
W.WS={AD,CMP,badS3,badIng,badEd,s3,ing,ed,TQ,tapw,pickN,pron,is3,cap,ZT,PAST,IRR,PRON,DBL};
})(window);
