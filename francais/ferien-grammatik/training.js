/* Eigene Übungsstände, keine Änderungen an den Hausaufgaben oder deren Protokollen. */
(function(W){
'use strict';
const {days,topics}=W.FerienFR, A=W.LPAnswers, key='fr_ferien_2027_v1';
const all=days.flatMap(d=>d.blocks.flat());
const compact=A.compact;
const tokens=s=>A.clean(s).replace(/\b([ljmtscd]|qu) (?=[aeiouh])/g,'$1').split(' ');
A.learn(all.flatMap(q=>q.answers.concat(q.wrong)));
A.learn(['l’ le la les lami lamie leleve leleves lecole les lesami lesamies au aux a à dans de des sixieme vous tu je on il elle ils elles nous es est sont etes sommes suis être ça ce ces cest sont sait son sa on ses tes mes mon ma ta ton te se me leur leurs je nous notre nos votre vos du de en voici voila seul seules seul seule fille filles fils soeur soeurs ami amie amis amies ecole ecoles nouveau nouvelle nouveaux nouvelles copain copine copains copines appelle appelles appellent mappelle mappelles tappelle tappelles sappelle sappelles appelez prof profs professeur professeurs']);
const endings=['ons','ent','ez','es','e'];
const vforms=new Map();
for(const stem of ['chant','rêv','téléphon','cherch','parl','jou','écout','rentr','regard','travaill','chatt','jécout']){
  for(const end of endings)vforms.set(compact(stem+end),end);
  A.learn([...endings,'er'].map(e=>stem+e));
}
// Nur Tippfehler im Wortstamm zulassen, keine falschen Personen, Begleiter oder Zahl.
const forms=new Set('j je tu il elle on nous vous ils elles le la les l un une des du de dans en a au avec et ce cest ces c qui te vous mon ton son ma ta sa mes tes ses es est sont suis sommes etes'.split(' '));
function word(a,b){
  if(a===b)return true;
  if(forms.has(a)||forms.has(b))return false;
  if(a.endsWith('s')!==b.endsWith('s') || a.endsWith('x')!==b.endsWith('x'))return false;
  if(vforms.has(b)&&!a.endsWith(vforms.get(b)))return false;
  if(vforms.has(a)&&vforms.get(a)!==vforms.get(b))return false;
  if(/^(?:[mts]appell|[mts]apel)/.test(b)&&a[0]!==b[0])return false;
  if(/^(?:l|j)[aeiou]/.test(b)&&a[0]!==b[0])return false;
  if(/^(?:l?ami|l?amie|l?amis|l?amies|cousin|cousine|copain|copine)s?$/.test(b) && a.replace(/s$/,'').endsWith('e')!==b.replace(/s$/,'').endsWith('e'))return false;
  if(/^(?:sappelle|tappelles|mappelle)$/.test(b)&&a.endsWith('s')!==b.endsWith('s'))return false;
  return A.sameWord(a,b);
}
function matched(value,answers){
  if(!compact(value))return -1;
  const exact=A.match(value,answers,false);
  if(exact>=0)return exact;
  const v=tokens(value);
  return answers.findIndex(answer=>{const t=tokens(answer);return t.length===v.length&&t.every((b,i)=>word(v[i],b))});
}
const fill=(q,a)=>q.task.includes('___')?q.task.replace('___',a).replace(/’ /g,'’'):a;
function grade(value,q){
  const n=matched(value,q.answers);
  if(n>=0||!q.task.includes('___'))return n;
  return matched(value,q.answers.map(a=>fill(q,a)));
}
W.FerienFR.grade=grade;
const root=document.querySelector('#training'),back=document.querySelector('#back'),notice=document.querySelector('#storageNotice');
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=s=>root.querySelector(s);
const slots=()=>[0,0,0,0],id=(d,b)=>d+'-'+b;
let memory={};
function load(){
  try{
    const data=JSON.parse(localStorage.getItem(key)||'{}');
    if(!data||typeof data!=='object')return;
    for(let d=0;d<days.length;d++)for(let b=0;b<topics.length;b++){
      const v=data[id(d,b)];if(Array.isArray(v)&&v.length===4&&v.every(x=>[-1,0,1,2].includes(x)))memory[id(d,b)]=v;
    }
  }catch{notice.hidden=false}
}
function marks(d,b){return memory[id(d,b)]||slots()}
const count=(d,b)=>marks(d,b).filter(x=>x>0).length;
const total=d=>topics.reduce((n,_,b)=>n+count(d,b),0);
const completed=d=>topics.filter((_,b)=>count(d,b)===4).length;
const nextBlock=d=>topics.findIndex((_,b)=>count(d,b)<4);
function record(d,b,i,ok){
  load();
  const v=marks(d,b).slice();
  // Bereits gelöste Aufgaben bei einem weiteren Versuch nie zurücksetzen.
  if(v[i]<=0)v[i]=ok?(v[i]===-1?1:2):-1;
  memory[id(d,b)]=v;
  try{localStorage.setItem(key,JSON.stringify(memory))}catch{notice.hidden=false}
}
const tag=d=>'#tag-'+(d+1);
const url=(d,b)=>tag(d)+'/lektion-'+(b+1);
const startDay=()=>Math.max(0,days.findIndex((_,d)=>total(d)<28));
const action=(href,text,extra='')=>'<a class="action '+extra+'" href="'+href+'">'+text+'</a>';
const caps=s=>'<div class="smallcap">'+s+'</div>';
const plural=(n,w='Aufgabe')=>n+' '+w+(n===1?'':'n');
const setBack=(href,txt)=>{back.href=href;back.innerHTML='‹<span>'+txt+'</span>';back.setAttribute('aria-label','Zurück zu '+txt)};
function show(html){
 root.innerHTML=html;root.focus({preventScroll:true});window.scrollTo(0,0);
}
function nextDay(d){
 for(let j=1;j<days.length;j++){let i=(d+j)%days.length;if(total(i)<28)return i}
 return -1;
}
function home(d){
  setBack('../klassenarbeiten/','Klassenarbeiten');
  const idx=nextBlock(d), next=nextDay(d), ready=completed(d);
  const links=days.map((day,i)=>{
    const done=total(i)===28;
    return '<a '+(i===d?'aria-current="true" ':'')+'href="'+tag(i)+'" class="'+(done?'checked':'')+'" aria-label="Tag '+(i+1)+' · '+day.title+', '+total(i)+' von 28 Aufgaben gelöst"><span>Tag</span><b>'+(i+1)+(done?' ✓':'')+'</b><span class="tinybar"><i style="width:'+total(i)/28*100+'%"></i></span></a>';
  }).join('');
  const button=idx>=0?action(url(d,idx),(!marks(d,idx).some(Boolean)&&!total(d)?'Starten':'Weiter')+' · Lektion '+(idx+1)+' →'):
    next>=0?action(tag(next),'Zu Tag '+(next+1)+' →'):action(url(d,0),'Noch einmal üben');
  show('<section class="hero"><div class="copy">'+caps('Französisch · Unités 1–3')+
    '<h1>Ferien<wbr>wiederholung</h1><p>20–30 Minuten am Tag<br>7 Lektionen mit je 4 Aufgaben</p></div>'+
    document.querySelector('#winter').innerHTML+'</section><nav class="week" aria-label="Übungstage">'+links+'</nav>'+
    '<section class="today"><div>'+caps('Tag '+(d+1)+' von 9')+'<h2>'+days[d].title+'</h2><p>'+
    (ready===7?(next===-1?'Alle neun Tage geschafft!':'Tag geschafft! Du kannst alles noch mal üben.'):ready+' von 7 Lektionen geschafft')+
    '</p></div>'+button+'</section><div class="line"><i style="width:'+total(d)/28*100+'%"></i></div>'+
    '<div class="lessonGrid">'+topics.map(([title,sub,ico],b)=>{
      const n=count(d,b), open=marks(d,b).includes(-1);
      return '<a class="lesson '+(idx===b?'next':'')+'" href="'+url(d,b)+'"><span class="pict" aria-hidden="true">'+ico+
        '</span><span class="lessonName"><b>'+(b+1)+'. '+title+'</b><small>'+sub+'</small></span><span class="stat '+(n===4?'finished':'')+'">'+
        (n===4?'✓ 4/4':(open?'↻ ':'')+n+'/4')+'</span></a>';
    }).join('')+'</div><p class="hintline">Die Tage sind frei wählbar. Dein Fortschritt wird in diesem Browser gespeichert.</p>');
}
function shuffle(values){
 const a=values.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;
}
function lesson(d,b){
 setBack(tag(d),'Tagesplan');
 const block=days[d].blocks[b], [title,,ico]=topics[b];
 const initial=marks(d,b), all=[0,1,2,3], open=all.filter(i=>initial[i]<=0);
 const solved=new Set(open.length?all.filter(i=>initial[i]>0):[]);
 let queue=open.length?open:all.slice(),misses=new Set(open.filter(i=>initial[i]===-1));
 const header=(i)=>'<section class="quiz"><header class="quizhead"><span class="pict">'+ico+'</span><div class="title">'+
   caps('Tag '+(d+1)+' · Lektion '+(b+1)+' von 7')+'<h1>'+title+'</h1></div><span class="stat">'+
   (i<0?solved.size+' / 4':'Nr. '+(i+1)+' / 4')+'</span></header><div class="dots" aria-hidden="true">'+
   all.map(j=>'<span class="'+(solved.has(j)?'hit':j===i?'current':misses.has(j)?'todo':'')+'"></span>').join('')+'</div>';
 const planLink='<a class="quiet" href="'+tag(d)+'">Zum Tagesplan</a></section>';
 function finish(){
   const left=all.filter(j=>!solved.has(j)),n=nextBlock(d),nd=nextDay(d);
   const main=left.length?'<button class="action" id="fix">Nur '+plural(left.length)+' wiederholen</button>':
    n>=0?action(url(d,n),'Weiter mit Lektion '+(n+1)+' →'):
    nd>=0?action(tag(nd),'Zum nächsten Übungstag →'):action(tag(d),'Zum Überblick');
   const label=left.length?'Noch '+plural(left.length)+' offen':n<0?(nd<0?'Alle neun Tage geschafft!':'Tag '+(d+1)+' geschafft!'):'Alle vier geschafft!';
   show(header(-1)+'<div class="paper finish"><div class="seal" aria-hidden="true">'+(left.length?'✏️':'⭐')+'</div><h2>'+label+'</h2><p>'+
    (left.length?'Du musst die richtigen Antworten nicht noch mal eingeben.':n<0?'Alle 28 Aufgaben dieses Tages sind gelöst. Jetzt ist Zeit für eine Pause.':completed(d)+' von 7 Lektionen für Tag '+(d+1)+' sind geschafft.')+
    '</p><div class="buttons">'+main+'<button id="restart" class="action alt">Alle vier noch mal</button></div></div>'+planLink);
   if(left.length)$('#fix').onclick=()=>{queue=left;ask()};
   $('#restart').onclick=()=>{solved.clear();misses.clear();queue=all.slice();ask()};
 }
 function ask(){
  if(!queue.length)return finish();
  const i=queue[0],q=block[i],mc=q.wrong.length>0,gap=q.task.includes('___');
  const task='<div class="phrase" id="stem" lang="'+(gap?'fr':'de')+'">'+esc(q.task).replace('___','<span class="hole" role="img" aria-label="Lücke"></span>')+'</div>';
  const choices=mc?shuffle([q.answers[0],...q.wrong]):[];
  const inputs=mc?'<div role="group" aria-labelledby="prompt stem" class="choices '+(choices.some(t=>t.length>15)?'long':choices.length===3?'three':'')+'">'+
    choices.map((v,j)=>'<button type="button" lang="fr" data-option="'+j+'">'+esc(v)+'</button>').join('')+'</div>':
    '<form autocomplete="off"><label for="entry" class="answerLabel">'+(gap?'Was kommt in die Lücke?':'Deine Antwort auf Französisch')+'</label>'+
    '<input aria-describedby="prompt stem" lang="fr" id="entry" type="text" spellcheck="false" autocapitalize="off" autocorrect="off" maxlength="160" required enterkeyhint="done">'+
    '<div class="fine">Die Form zählt. Akzente, Satzzeichen und Großschreibung sind egal.</div><div class="buttons"><button class="minor" id="reveal" type="button">Lösung ansehen</button><button class="action" type="submit">Prüfen</button></div></form>';
  const intro='<p id="prompt" class="instruction">'+esc(q.tip)+'</p>'+task;
  show(header(i)+'<div class="paper">'+intro+inputs+'</div>'+planLink);
  let answered=false;
  function check(v){
   if(answered)return;
   const reveal=v===null;
   if(!reveal&&!compact(v)){$('#entry')?.focus();return}
   answered=true;
   const ix=reveal?-1:grade(v,q),ok=ix>=0;
   if(ok)solved.add(i);else misses.add(i);
   record(d,b,i,ok);
   const sol=fill(q,q.answers[Math.max(0,ix)]);
   const buttons=ok?'<button class="action" id="next">'+(queue.length===1?'Ergebnis ansehen':'Nächste Aufgabe →')+'</button>':
     '<button class="action" id="again">Gleich noch mal</button><button class="action alt" id="next">'+(queue.length===1?'Zur Übersicht':'Erst mal weiter')+'</button>';
   show(header(i)+'<div class="paper">'+intro+(!ok&&!reveal?'<div class="mistake">Deine Antwort: '+esc(v)+'</div>':'')+
     '<div class="result '+(ok?'':'try')+'" role="status"><div class="status">'+(ok?'✓ Richtig!':reveal?'So geht’s:':'Noch nicht ganz. So passt es:')+
     '</div><div class="sol" lang="fr">'+esc(sol)+'</div><p>'+esc(q.why)+'</p></div><div class="buttons">'+buttons+'</div></div>'+planLink);
   if(!ok)$('#again').onclick=ask;
   if(W.matchMedia('(pointer:fine)').matches)$(ok?'#next':'#again').focus({preventScroll:true});
   $('#next').onclick=()=>{queue.shift();ask()};
  }
  if(mc){
   root.querySelectorAll('[data-option]').forEach(x=>{x.onclick=()=>check(choices[+x.dataset.option])});
   if(W.matchMedia('(pointer:fine)').matches)$('[data-option]').focus({preventScroll:true});
  }
  else{
   const field=$('#entry');
   $('form').onsubmit=e=>{e.preventDefault();check(field.value)};
   $('#reveal').onclick=()=>check(null);
   if(W.matchMedia('(pointer:fine)').matches)field.focus({preventScroll:true});
  }
 }
 ask();
}
function render(){
 load();
 const m=location.hash.match(/^#tag-([1-9])(?:\/lektion-([1-7]))?$/);
 const d=m?Number(m[1])-1:startDay();
 if(!m)history.replaceState(null,'',tag(d));
 if(m&&m[2])lesson(d,Number(m[2])-1);else home(d);
}
W.addEventListener('hashchange',render);
W.addEventListener('pageshow',e=>{if(e.persisted&&!location.hash.includes('/lektion-'))render()});
render();
})(window);
