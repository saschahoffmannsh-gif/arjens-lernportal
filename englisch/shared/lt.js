/* Lückentext-Training: 3 Tage – Mehrfach-Lücken-Aufgaben (Dez 2026). LT.day(d) = Klassenarbeit-Aufgaben von Tag d+1 (d=0…2),
   LT.task(area,k) = Aufgabe k (0…13) eines Bereichs, LT.chapters(d), LT.intro(d,n). Alle Texte werden aus Satzlisten erzeugt. */
(function(){
const W=window,K=W.KT,{gapw}=W.X;const {s3,ing,ed,is3,cap,AD}=W.WS;
const {ROWS,SIG,be,bn,PL,CF,CMPW,adOf,KIND,ZK,ZN,KAP,LNK}=K;
const qp=K.qp;Object.assign(W.WS.PRON,{'your cousins':'they'});
const ROWSN=ROWS.filter(r=>!/\b(her|his|their|us|my|your)\b/.test(r[2])&&r[0]!=='the cat');
const pa=s=>s==='you'?'I':qp(s);
const Y=r=>['you',r[1],r[2]];
const NB=ROWSN.length;
const RW=(a,k,i)=>ROWSN[(a*11+k*5+i*3+1)%NB];
const pick=(L,a,k,i=0)=>L[(a*3+k*7+i*5)%L.length];
const TP=['every day','on Saturdays','every morning','after school','at the weekend','every Friday'];
function mk(){const a=[],r=[];return {a,r,g(ans,rule){a.push([].concat(ans));r.push(rule);return '{'+(a.length-1)+'}';}};}
/* --- Regeln (kurz, je Lücke) --- */
const RL={doq:s=>is3(s)?'he / she / it → <b>Does</b> …?':'I / you / we / they → <b>Do</b> …?',
 base:'nach do / does / did steht die <b>Grundform</b> (kein -s, kein -ed)',
 s:'he / she / it → Verb + <b>-s</b> (watch → watches, study → studies)',
 ng:s=>is3(s)?'he / she / it → <b>doesn’t</b> + Grundform':'I / you / we / they → <b>don’t</b> + Grundform',
 sa:'Die Kurzantwort wiederholt das Hilfsverb: <b>Yes, he does. / No, he doesn’t.</b>',
 beq:'Frage mit <b>am / is / are</b> + Person + -ing',ing:'<b>am / is / are + -ing</b> (Schreibung: make → making, sit → sitting)',
 beneg:'Verneinung: <b>isn’t / aren’t / I’m not</b> + -ing',besa:'Die Kurzantwort wiederholt <b>am / is / are</b>: Yes, she is. / No, they aren’t.',
 past:'<b>simple past</b>: yesterday, last …, … ago → Verb + -ed oder unregelmäßige Form (go → went)',
 didq:'Frage im simple past: <b>Did</b> + Person + <b>Grundform</b>',didneg:'Verneinung: <b>didn’t</b> + Grundform (nicht didn’t + -ed)',didsa:'Kurzantwort: <b>Yes, I did. / No, I didn’t.</b>',
 wasq:'Frage mit <b>was / were</b> (Verb be): Was he …? Were you …? – ohne did',wasneg:'<b>wasn’t / weren’t</b> (Verb be) – kein didn’t',
 gtbe:'<b>am / is / are</b> + going to + Grundform',gtneg:'Verneinung: <b>isn’t / aren’t / I’m not</b> + going to + Grundform',gtsa:'Kurzantwort: <b>Yes, I am. / No, he isn’t.</b> (kein do / does)',
 asas:'<b>as + Grundform + as</b> (gleich): as tall as – nie as taller as',than:'<b>Komparativ + than</b> (Unterschied)',notas:'<b>not as + Grundform + as</b> = weniger als',
 comp:'Komparativ: kurz → <b>-er</b> (taller, bigger, happier), lang → <b>more</b> (more expensive)',sup:'Superlativ: <b>the</b> + -est / most (the tallest, the most famous)',
 irr:'unregelmäßig: <b>good – better – the best · bad – worse – the worst</b>',subj:'Frage nach dem <b>Subjekt</b> (Who / What): ohne did → Who <b>took</b> my pen?'};
const SIGA={pres:['every day','usually','on Saturdays','every morning','always','often'],prog:['right now','at the moment','now','Look!','Listen!'],past:['yesterday','last week','two days ago','last night','in 2019','last summer'],gt:['tomorrow','next week','tonight','after class','soon']};
const sigz=(z,k,i=0)=>SIGA[z][(k+i)%SIGA[z].length];
const ZR={pres:RL.s,prog:RL.ing,past:RL.past,gt:RL.gtbe};
const frm=(s,v,z)=>z==='pres'?(is3(s)?s3(v):v):z==='prog'?(s==='I'?['am '+ing(v),'’m '+ing(v)]:be(s)+' '+ing(v)):z==='past'?ed(v):(s==='I'?['am going to '+v,'’m going to '+v]:be(s)+' going to '+v);
const nfrm=(s,v,z)=>z==='pres'?(is3(s)?'doesn’t ':'don’t ')+v:z==='prog'?(s==='I'?['’m not '+ing(v),'am not '+ing(v)]:(PL(s)?'aren’t ':'isn’t ')+ing(v)):z==='past'?'didn’t '+v:(s==='I'?['’m not going to '+v,'am not going to '+v]:(PL(s)?'aren’t':'isn’t')+' going to '+v);
const nrule=z=>z==='pres'?'Verneinung: <b>doesn’t / don’t</b> + Grundform':z==='prog'?RL.beneg:z==='past'?RL.didneg:RL.gtneg;
const qa=(s,z)=>z==='pres'?(is3(s)?'Does':'Do'):z==='past'?'Did':cap(be(s));
const qrule=z=>z==='pres'?'Frage: he / she / it → <b>Does</b> · sonst <b>Do</b>':z==='past'?RL.didq:z==='prog'?RL.beq:'Frage: <b>am / is / are</b> + Person + going to + Grundform';
const vq=(s,v,z)=>z==='prog'?ing(v):z==='gt'?'going to '+v:v;
const vqrule=z=>z==='pres'||z==='past'?RL.base:z==='prog'?RL.ing:'<b>going to</b> + Grundform';
const sayes=(s,z)=>z==='pres'?(is3(s)?'does':'do'):z==='past'?'did':(s==='you'?'am':be(s));
const sno=(s,z)=>z==='pres'?(is3(s)?'doesn’t':'don’t'):z==='past'?'didn’t':(s==='you'?['’m not','am not','I’m not','I am not']:bn(s));
const sarule=z=>z==='pres'?RL.sa:z==='past'?RL.didsa:z==='prog'?RL.besa:RL.gtsa;
/* Bausteine */
const Q=(b,s,r,z,time)=>`${b.g(qa(s,z),qrule(z))} ${s} ${b.g(vq(s,r[1],z),vqrule(z))} (${r[1]}) ${r[2]}${time?' '+time:''}?`;
const SA=(b,s,z,yes)=>`${yes?'Yes':'No'}, ${pa(s)} ${b.g(yes?sayes(s,z):sno(s,z),sarule(z))}.`;
const ST=(b,s,r,z,time,neg)=>`${cap(s)} ${neg?b.g(nfrm(s,r[1],z),nrule(z)):b.g(frm(s,r[1],z),ZR[z])} (${neg?'not / ':''}${r[1]}) ${r[2]}${time?' '+time:''}.`;
const PR=(b,s,r,z,time,neg)=>`${cap(pa(s))} ${neg?b.g(nfrm(s,r[1],z),nrule(z)):b.g(frm(s,r[1],z),ZR[z])} (${neg?'not / ':''}${r[1]}) ${r[2]}${time?' '+time:''}.`;
const TPX=['on Saturdays','in the morning','after school','at the weekend','on Fridays','in the evening'];
const NAMES=['Ty','Karam','Ruby','Lily','Josh','Ava'];
const PLU=s=>PL(s)||/\band\b|parents|friends|girls|boys|cousins/.test(s);
/* ===== 1 simple present ===== */
function pres(k){const b=mk(),T=k%4,tp=pick(TP,0,k),r1=RW(0,k,0),r2=RW(0,k,1),r3=RW(0,k,2),y=k%2===0;let t;
 if(T===0){const s2=r2[0];t=`A: ${Q(b,'you',r1,'pres',tp)} B: ${SA(b,'you','pres',y)} A: And ${Q(b,s2,r2,'pres',tp)} B: ${SA(b,s2,'pres',!y)}`;}
 else if(T===1){const x=pick(TPX,0,k);t=`${ST(b,r1[0],r1,'pres',x)} But ${pa(r1[0])} ${b.g(nfrm(r1[0],r1[1],'pres'),nrule('pres'))} (not / ${r1[1]}) ${r1[2]} on Sundays. ${ST(b,r2[0],r2,'pres','on Sundays')} But ${pa(r2[0])} ${b.g(nfrm(r2[0],r2[1],'pres'),nrule('pres'))} (not / ${r2[1]}) ${r2[2]} ${x}.`;}
 else if(T===2){const s=r1[0];t=`A: When ${Q(b,s,r1,'pres','')} B: ${PR(b,s,r1,'pres',pick(TP,1,k))} A: ${Q(b,'you',r1,'pres','too')} B: ${SA(b,'you','pres',false)}`;}
 else{const s=r1[0];t=`A: ${Q(b,s,r1,'pres',tp)} B: ${SA(b,s,'pres',false)} ${PR(b,s,r2,'pres',tp)} A: ${Q(b,r3[0],r3,'pres',tp)} B: ${SA(b,r3[0],'pres',y)}`;}
 return {b,t,q:T===1?'Ergänze die Lücken: Aussage oder Verneinung im simple present.':'Ergänze das Gespräch: erst die Frage, dann die passende Kurzantwort im simple present.'};}
/* ===== 2 present progressive ===== */
function prog(k){const b=mk(),T=k%4,r1=RW(1,k,0),r2=RW(1,k,1),r3=RW(1,k,2),r4=RW(1,k,3),y=k%2===1;let t;
 if(T===0){const s1=r1[0],s2=r2[0];t=`Look! ${ST(b,s1,r1,'prog','')} ${ST(b,s2,r2,'prog','',true)} ${PR(b,s2,r3,'prog','')} A: ${Q(b,r4[0],r4,'prog','now')} B: ${SA(b,r4[0],'prog',false)}`;}
 else if(T===1){t=`Listen! ${ST(b,r1[0],r1,'prog','')} ${ST(b,r2[0],r2,'prog','')} ${ST(b,r3[0],r3,'prog','')} ${ST(b,r4[0],r4,'prog','',true)}`;}
 else if(T===2){t=`A: ${Q(b,'you',r1,'prog','right now')} B: ${SA(b,'you','prog',y)} A: And ${Q(b,r2[0],r2,'prog','')} B: ${SA(b,r2[0],'prog',!y)}`;}
 else{const s=r1[0];t=`A: What ${b.g(be(s),RL.beq)} ${s} ${b.g('doing',RL.ing)} (do) at the moment? B: ${PR(b,s,r1,'prog','')} A: ${Q(b,r2[0],r2,'prog','too')} B: ${SA(b,r2[0],'prog',false)}`;}
 return {b,t,q:T===1?'Ergänze die Lücken im present progressive (Aussage oder Verneinung). Achte auf die Schreibung.':'Ergänze die Szene und das Gespräch im present progressive.'};}
/* ===== 3 simple past: Aussagen ===== */
const RG=[['plan','a picnic'],['stop','at the shop'],['study','for the test'],['try','a new game'],['carry','the heavy box'],['hug','his gran'],['help','his mum'],['clean','the kitchen'],['open','the window'],['call','a friend'],['cry','at the end of the film'],['jump','over the fence'],['dance','at the party'],['hop','to the door'],['wait','for the bus'],['shop','in town']];
const IRN=ROWSN.filter(r=>W.WS.PAST[r[1]]&&W.WS.PAST[r[1]]!==r[1]);
const TIMES=['Yesterday','Two days ago','Last week','Last night','On Saturday','Last month'];
function past(k){const b=mk(),T=k%4,S=pick(['Ty','Karam','Josh','Ryan'],2,k),p=pa(S);let t,q='Ergänze die Lücken im simple past (regelmäßig und unregelmäßig).';
 const tm=i=>TIMES[(k+i)%6];
 if(T===0){t=[0,1,2,3].map(i=>{const r=RW(2,k,i);return `${tm(i)} ${i?p:S} ${b.g(ed(r[1]),RL.past)} (${r[1]}) ${r[2]}.`;}).join(' ');}
 else if(T===1){t=[0,1,2,3].map(i=>{const r=IRN[(k*3+i*5+2)%IRN.length];return `${tm(i)} ${i?p:S} ${b.g(ed(r[1]),'unregelmäßig: '+r[1]+' → <b>'+ed(r[1])+'</b>')} (${r[1]}) ${r[2]}.`;}).join(' ');q='Ergänze die Lücken im simple past. Hier sind die Verben unregelmäßig.';}
 else if(T===2){t=[0,1,2,3].map(i=>{const r=RG[(k*3+i*4+1)%RG.length];const e=ed(r[0]);return `${tm(i)} ${i?p:S} ${b.g(e,'Schreibung: '+r[0]+' → <b>'+e+'</b>')} (${r[0]}) ${r[1]}.`;}).join(' ');q='Ergänze die Lücken im simple past. Achte auf die Rechtschreibung (stop → stopped, study → studied).';}
 else{const r=[0,1,2,3].map(i=>RW(2,k,i+4));t=`A: What did ${S} do last weekend? B: On Saturday ${p} ${b.g(ed(r[0][1]),RL.past)} (${r[0][1]}) ${r[0][2]}. Then ${p} ${b.g(ed(r[1][1]),RL.past)} (${r[1][1]}) ${r[1][2]}. On Sunday ${p} ${b.g(ed(r[2][1]),RL.past)} (${r[2][1]}) ${r[2][2]} and ${b.g(ed(r[3][1]),RL.past)} (${r[3][1]}) ${r[3][2]}.`;q='Ergänze die Antwort im simple past.';}
 return {b,t,q};}
/* ===== 4 simple past: Verneinung & Fragen ===== */
const PLC=[['at home','at my gran’s'],['at school','at the cinema'],['in the park','at the shop'],['at the library','at the swimming pool'],['at the zoo','at the station']];
const WT=['last night','yesterday afternoon','on Saturday','this morning'];
const SQ=[['take','my pen','it'],['eat','the cake','it'],['break','the window','it'],['find','my keys','them'],['lose','my phone','it'],['drink','the milk','it'],['buy','these biscuits','them'],['write','this note','it'],['draw','this cat','it'],['sell','my old bike','it'],['wear','my red jacket','it'],['catch','the ball','it']];
const WH=['yesterday evening','this morning','on Monday','last night'];
const PV=[['talk','to'],['listen','to'],['wait','for'],['look','at'],['play','with']];
const PLUS=['your sister','your parents','your brother','your friends','Lily','your cousins'];
function pastq(k){const b=mk(),T=k%4,r1=RW(3,k,0),r2=RW(3,k,1);let t,q='Ergänze das Gespräch im simple past: Frage und Kurzantwort.';
 if(T===0){t=`A: ${Q(b,'you',r1,'past','yesterday')} B: ${SA(b,'you','past',false)} A: What ${b.g('did',RL.didq)} you ${b.g('do',RL.base)} (do)? B: I ${b.g(ed(r2[1]),RL.past)} (${r2[1]}) ${r2[2]}.`;}
 else if(T===1){const pl=PLC[k%5],w=WT[k%4],O=PLUS[k%PLUS.length],plr=PLU(O);t=`A: ${b.g('Were',RL.wasq)} you ${pl[0]} ${w}? B: No, I ${b.g('wasn’t',RL.wasneg)}. I ${b.g('was',RL.wasq)} ${pl[1]}. A: ${b.g(plr?'Were':'Was',RL.wasq)} ${O} there, too? B: Yes, ${pa(O)} ${b.g(plr?'were':'was',RL.wasq)}.`;q='Ergänze das Gespräch mit was / were (Verb be) – ohne did.';}
 else if(T===2){const s=r1[0],w=PLU(s)?'were':'was',wn=PLU(s)?'weren’t':'wasn’t',ad=['ill','tired','busy','sick'][k%4];t=`${cap(s)} ${b.g('didn’t '+r1[1],RL.didneg)} (not / ${r1[1]}) ${r1[2]} on Saturday. ${cap(pa(s))} ${b.g(w,RL.wasq)} ${ad}. On Sunday ${pa(s)} ${b.g(wn,RL.wasneg)} (not / be) ${ad}, so ${pa(s)} ${b.g(ed(r1[1]),RL.past)} (${r1[1]}) ${r1[2]}.`;q='Ergänze die Lücken: didn’t, was / were, wasn’t / weren’t oder die Verbform im simple past.';}
 else if(k%8<4){const sq=SQ[k%SQ.length],nm=NAMES[(k+1)%6],wh=WH[k%4],p=pa(nm);t=`A: Who ${b.g(ed(sq[0]),RL.subj)} (${sq[0]}) ${sq[1]}? B: ${nm} ${b.g('did',RL.didsa)}. A: When ${b.g('did',RL.didq)} ${p} ${b.g(sq[0],RL.base)} (${sq[0]}) ${sq[2]}? B: ${cap(p)} ${b.g(ed(sq[0]),RL.past)} (${sq[0]}) ${sq[2]} ${wh}.`;q='Ergänze das Gespräch: Frage nach dem Subjekt (Who) ohne did, danach die Frage mit did.';}
 else{const pv=PV[k%5],nm=NAMES[(k+2)%6];t=`A: Who ${b.g('did',RL.didq)} you ${b.g(pv[0],RL.base)} (${pv[0]}) ${pv[1]}? B: I ${b.g(ed(pv[0]),RL.past)} (${pv[0]}) ${pv[1]} ${nm}. A: ${b.g('Did',RL.didq)} ${nm} ${b.g(pv[0],RL.base)} (${pv[0]}) ${pv[1]} you, too? B: No, ${pa(nm)} ${b.g('didn’t',RL.didsa)}.`;q='Ergänze das Gespräch: Frage mit Who + did, Präposition am Ende.';}
 return {b,t,q};}
/* ===== 5 going to ===== */
const PLCS=['London','Paris','Manchester','the zoo','Spain','Scotland'];
function goingto(k){const b=mk(),T=k%4,r1=RW(4,k,0),r2=RW(4,k,1),r3=RW(4,k,2),r4=RW(4,k,3),y=k%2===0;let t,q='Ergänze das Gespräch mit going to: Frage und Kurzantwort.';
 if(T===0){t=`A: ${Q(b,'you',r1,'gt','tomorrow')} B: ${SA(b,'you','gt',y)} A: And ${Q(b,r2[0],r2,'gt',sigz('gt',k,1))} B: ${SA(b,r2[0],'gt',!y)}`;}
 else if(T===1){const s=r1[0];t=`${ST(b,s,r1,'gt','tomorrow')} ${PR(b,s,r2,'gt','',true)} ${ST(b,r3[0],r3,'gt','next week')} But ${pa(r3[0])} ${b.g(nfrm(r3[0],r4[1],'gt'),nrule('gt'))} (not / ${r4[1]}) ${r4[2]}.`;q='Ergänze die Lücken mit going to: Aussage oder Verneinung.';}
 else if(T===2){const s=r2[0];t=`A: What ${b.g('are',RL.gtbe)} you ${b.g('going to do',RL.gtbe)} (do) at the weekend? B: I ${b.g(['am going to '+r1[1],'’m going to '+r1[1]],RL.gtbe)} (${r1[1]}) ${r1[2]}. ${cap(s)} ${b.g(nfrm(s,r2[1],'gt'),nrule('gt'))} (not / ${r2[1]}) ${r2[2]}. ${cap(pa(s))} ${b.g(frm(s,r3[1],'gt'),RL.gtbe)} (${r3[1]}) ${r3[2]}.`;q='Ergänze das Gespräch mit going to (Plan, Verneinung).';}
 else{const S=['Ty and Karam','your parents','Lily and Ava','the girls'][k%4],c=PLCS[k%6];t=`A: Where ${b.g('are',RL.gtbe)} ${S} ${b.g('going to go',RL.gtbe)} (go) next week? B: ${cap(pa(S))} ${b.g('are going to visit',RL.gtbe)} (visit) ${c}. A: ${b.g('Are',RL.gtbe)} you ${b.g('going to go',RL.gtbe)} (go) with them? B: No, I ${b.g(sno('you','gt'),RL.gtsa)}.`;q='Ergänze das Gespräch mit going to (Fragewort, Frage, Kurzantwort).';}
 return {b,t,q};}
/* ===== 6 as … as / than ===== */
const SC=[['Ruby','she','Lily','Ty','he','tall','Ruby is 1.50 m tall, Lily is 1.50 m tall and Ty is 1.62 m tall.'],
['Karam','he','Josh','Ava','she','old','Karam is 11 years old, Josh is 11 years old and Ava is 12 years old.'],
['the red bag','it','the blue bag','the green bag','it','expensive','The red bag costs 30 euros, the blue bag costs 30 euros and the green bag costs 45 euros.'],
['Iceland','it','Norway','Spain','it','warm','In July it is 12 degrees in Iceland, 12 degrees in Norway and 28 degrees in Spain.'],
['Mia','she','Leo','Sam','he','fast','Mia runs 100 metres in 15 seconds, Leo needs 15 seconds, too, and Sam needs only 13 seconds.'],
['my bag','it','your bag','Lily’s bag','it','heavy','My bag weighs 3 kilos, your bag weighs 3 kilos and Lily’s bag weighs 5 kilos.'],
['the blue rope','it','the red rope','the black rope','it','long','The blue rope is 10 metres long, the red rope is 10 metres long and the black rope is 15 metres long.'],
['my sister','she','my cousin','my brother','he','young','My sister is 8, my cousin is 8 and my brother is 5.'],
['this box','it','that box','the big box','it','heavy','This box weighs 4 kilos, that box weighs 4 kilos and the big box weighs 9 kilos.'],
['the first test','it','the second test','the third test','it','difficult','The first and the second test have 12 hard questions, the third test has 20 hard questions.'],
['Tom','he','Ben','Jack','he','strong','Tom can lift 20 kilos, Ben can lift 20 kilos and Jack can lift 30 kilos.'],
['the old tower','it','the church','the new tower','it','high','The old tower is 40 metres high, the church is 40 metres high and the new tower is 65 metres high.'],
['the pizza','it','the burger','the big salad','it','cheap','The pizza costs 6 euros, the burger costs 6 euros and the big salad costs 4 euros.'],
['Sara','she','Kim','Ella','she','short','Sara is 1.40 m tall, Kim is 1.40 m tall and Ella is 1.35 m tall.']];
function asas(k){const b=mk(),T=k%2,c=SC[k%SC.length],[a,pa_,bb,cc,pc,adj,info]=c,cp=CMPW(adj);let t,q;
 if(T===0){t=`${info} ${cap(a)} is as ${b.g(adj,RL.asas)} (${adj}) as ${bb}. ${cap(cc)} is ${b.g(cp,RL.than)} (${adj}) than ${a}. So ${a} ${b.g('isn’t',RL.notas)} (not / be) as ${b.g(adj,RL.notas)} (${adj}) as ${cc}.`;q='Lies die Angaben und ergänze: as … as, Komparativ + than, not as … as.';}
 else{t=`${info} A: Is ${cc} ${b.g(cp,RL.than)} (${adj}) than ${a}? B: Yes, ${pc} ${b.g('is',RL.besa)}. A: Is ${bb} as ${b.g(adj,RL.asas)} (${adj}) as ${a}? B: Yes, they ${b.g('are',RL.besa)}. A: So ${a} is not as ${b.g(adj,RL.notas)} (${adj}) as ${cc}, right? B: Right, ${pa_} ${b.g('isn’t',RL.besa)}.`;q='Lies die Angaben und ergänze das Gespräch: Komparativ + than, as … as, not as … as, Kurzantworten.';}
 return {b,t,q};}
/* ===== 7 Steigerung ===== */
const FR={tall:['Ty','Karam',' in our class'],old:['my grandpa','my dad',' in our family'],long:['this rope','that rope'],short:['this pencil','that pencil'],fast:['a cheetah','a horse',' animal'],slow:['a snail','a mouse',' animal'],cold:['Iceland','England',' country'],warm:['Spain','Germany',' country'],young:['my sister','my brother',' in our family'],small:['a mouse','a cat'],cheap:['this bag','that bag'],strong:['Josh','Ty',' in our class'],quick:['Ava','Ruby',' in our class'],
nice:['today','yesterday',' day this week'],large:['Russia','Spain',' country in Europe'],safe:['this street','that street',' street in town'],wide:['this road','that road',' road in town'],
big:['an elephant','a horse',' animal in the zoo'],hot:['July','May',' month of the year'],thin:['this book','that book'],sad:['the first film','the second film'],wet:['today','yesterday',' day this week'],fit:['Ruby','Lily',' in our team'],
happy:['Ava','Ruby',' in our class'],easy:['the first test','the second test'],funny:['Josh','Ty',' in our class'],heavy:['my bag','your bag'],busy:['my mum','my dad',' in our family'],pretty:['this flower','that flower'],lazy:['our dog','our cat',' in our house'],noisy:['the bus','the train'],
expensive:['this jacket','that jacket'],difficult:['maths','art',' subject at school'],interesting:['this book','that book'],dangerous:['a shark','a dog',' animal'],famous:['Paris','Bristol',' city'],beautiful:['this song','that song'],boring:['the first film','the second film'],exciting:['football','chess',' game'],popular:['pizza','fish',' food'],comfortable:['this chair','that chair'],important:['health','money'],
good:['Lily’s mark','Ty’s mark',' mark in the class'],bad:['today’s weather','yesterday’s weather',' weather this week']};
const FK={er:['tall','old','long','short','fast','slow','cold','warm','young','small','cheap','strong','quick'],e:['nice','large','safe','wide'],dbl:['big','hot','thin','sad','wet','fit'],y:['happy','easy','funny','heavy','busy','pretty','lazy','noisy'],more:['expensive','difficult','interesting','dangerous','famous','beautiful','boring','exciting','popular','comfortable','important'],irr:['good','bad']};
const IK=['er','e','dbl','y','more','irr'];
const adj1=(kind,n)=>{const L=FK[kind];return L[((n%L.length)+L.length)%L.length];};
const AR=a=>(AD.find(x=>x[0]===a)||[]);
const kr=a=>({er:'kurzes Adjektiv → -er / -est',e:'stummes -e: nice → nicer → the nicest (nur -r / -st)',dbl:'kurzer Vokal + 1 Konsonant → verdoppeln: big → bigger → the biggest',y:'Konsonant + y → -ier / -iest: happy → happier → the happiest',more:'langes Adjektiv → more / the most (nicht -er)',irr:RL.irr}[AR(a)[3]]);
const cg=(b,a)=>b.g(AR(a)[1],kr(a)+' (Komparativ)');
const sg=(b,a)=>b.g([AR(a)[2].replace(/^the /,''),AR(a)[2]],kr(a)+' (Superlativ)');
const gS=f=>f[0].charAt(0)===f[0].charAt(0).toLowerCase()?cap(f[0]):f[0];
function steig(k){const b=mk(),T=k%3;let t,q;const ad=i=>adj1(IK[(k+i)%6],k+i*2+Math.floor(k/6));
 if(T===0){const A=[0,1,2,3,4].map(ad);const L=(i,sup)=>{const a=A[i],f=FR[a];return sup?`${gS(f)} is the ${sg(b,a)} (${a})${f[2]||' of the three'}.`:`${gS(f)} is ${cg(b,a)} (${a}) than ${f[1]}.`;};t=[L(0),L(1),L(2),L(3,true),L(4,true)].join(' ');q='Ergänze die Steigerung: Komparativ (… than) oder Superlativ (the …).';}
 else if(T===1){const A=[0,1,2].map(i=>ad(i+1));const f0=FR[A[0]],f1=FR[A[1]],f2=FR[A[2]];const IR=[['maths','English','art'],['music','sport','art'],['French','maths','English'],['geography','history','music']][k%4];const gd=k%2===0?'good':'bad';
  t=`A: Is ${f0[0]} ${cg(b,A[0])} (${A[0]}) than ${f0[1]}? B: Yes, and ${f1[0]} is ${cg(b,A[1])} (${A[1]}) than ${f1[1]}. A: And ${f2[0]}? B: ${gS(f2)} is the ${sg(b,A[2])} (${A[2]})${f2[2]||' of the three'}! A: How were your marks? B: ${cap(IR[0])} was ${cg(b,gd)} (${gd}) than ${IR[1]}, but ${IR[2]} was the ${sg(b,gd)} (${gd}).`;q='Ergänze das Gespräch mit Komparativ und Superlativ (auch good / bad).';}
 else{const A=[0,1,2,3,4].map(i=>adj1(['e','dbl','y','more','irr'][(i+k)%5],k+i));t=A.map((a,i)=>{const f=FR[a];return i%2===0?`${gS(f)} is ${cg(b,a)} (${a}) than ${f[1]}.`:`${gS(f)} is the ${sg(b,a)} (${a})${f[2]||' of the three'}.`;}).join(' ');q='Ergänze die Steigerung. Achte auf die Rechtschreibung (nice → nicer, big → bigger, happy → happier).';}
 return {b,t,q};}
/* ===== 8 Zeiten-Mix ===== */
const TS={pres:['Every day','Usually','Every morning','On Saturdays','Always'],prog:['Right now','At the moment','Now'],past:['Yesterday','Last week','Two days ago','Last night'],gt:['Tomorrow','Next week','Tonight','After school']};
function mix(k){const b=mk(),T=k%4,r=[0,1,2,3,4].map(i=>RW(7,k,i));let t,q='Erkenne die Zeit am Signalwort und setze das Verb richtig ein.';
 const sh=ZK.slice(k%4).concat(ZK.slice(0,k%4));
 if(T===0){t=sh.map((z,i)=>`${TS[z][(k+i)%TS[z].length]} ${r[i][0]} ${b.g(frm(r[i][0],r[i][1],z),ZR[z])} (${r[i][1]}) ${r[i][2]}.`).join(' ');}
 else if(T===1){const s1=r[0][0],s2=r[1][0];t=`${TS.pres[k%5]} ${s1} ${b.g(frm(s1,r[0][1],'pres'),RL.s)} (${r[0][1]}) ${r[0][2]}, but yesterday ${pa(s1)} ${b.g(nfrm(s1,r[0][1],'past'),RL.didneg)} (not / ${r[0][1]}) ${r[0][2]}. ${TS.prog[k%3]} ${s2} ${b.g(frm(s2,r[1][1],'prog'),RL.ing)} (${r[1][1]}) ${r[1][2]}, and tomorrow ${pa(s2)} ${b.g(nfrm(s2,r[1][1],'gt'),RL.gtneg)} (not / ${r[1][1]}) ${r[1][2]}. Next week ${r[2][0]} ${b.g(frm(r[2][0],r[2][1],'gt'),RL.gtbe)} (${r[2][1]}) ${r[2][2]}.`;}
 else if(T===2){t=`A: ${Q(b,'you',r[0],'pres',TS.pres[k%5].toLowerCase())} B: ${SA(b,'you','pres',k%2===0)} A: And what ${b.g('are',RL.beq)} you ${b.g('doing',RL.ing)} (do) right now? B: I ${b.g(frm('I',r[1][1],'prog'),RL.ing)} (${r[1][1]}) ${r[1][2]}.`;q='Ergänze das Gespräch: simple present und present progressive.';}
 else{t=`A: ${Q(b,'you',r[2],'past','yesterday')} B: ${SA(b,'you','past',k%2===1)} A: What ${b.g('are',RL.beq)} you ${b.g('going to do',RL.gtbe)} (do) tomorrow? B: I ${b.g(frm('I',r[3][1],'gt'),RL.gtbe)} (${r[3][1]}) ${r[3][2]}.`;q='Ergänze das Gespräch: simple past und going to.';}
 return {b,t,q};}
const AREAS=[{id:'present',f:pres,sec:'Teil A · simple present: Aussagen, Fragen, Kurzantworten'},{id:'progressive',f:prog,sec:'Teil B · present progressive: Aussagen, Verneinung, Fragen'},{id:'past',f:past,sec:'Teil C · simple past: regelmäßige und unregelmäßige Verben'},{id:'pastneg',f:pastq,sec:'Teil D · simple past: Fragen, Verneinung, was / were, Who-Fragen'},{id:'goingto',f:goingto,sec:'Teil E · going to future'},{id:'asas',f:asas,sec:'Teil F · as … as / not as … as und than'},{id:'steigerung',f:steig,sec:'Teil G · Steigerung der Adjektive'},{id:'mix',f:mix,sec:'Teil H · Zeiten-Mix (alle Zeiten, Fragen und Antworten)'}];
function task(a,k){const A=AREAS[a],o=A.f(k);const e=gapw(o.q,o.t,o.b.a,'<div class="gwhy">'+o.b.r.map((x,i)=>`<b>${i+1}.</b> ${x}`).join('<br>')+'</div>',{tag:A.id,lv:3});e.ref=A.id;e.sec=A.sec;e.rules=o.b.r;e.dx=(raw,r)=>{const out=[];((r&&r.pairs)||[]).forEach(p=>{const i=e.ans.findIndex(a=>[].concat(a).includes(p[1]));if(i>=0)out.push({t:'<b>Lücke '+(i+1)+': '+p[1]+'</b> – '+e.rules[i]});});return out;};return e;}
function day(d){const T=[];AREAS.forEach((A,a)=>{for(let j=0;j<4;j++)T.push(task(a,4*d+j));});T.forEach((e,i)=>{e.secOrder=i;});return T;}
function chapters(d){const H=W.H,{card,tip}=H,{TQ}=W.WS;return KAP.map((k,a)=>({id:k[0],kind:'Regel-Erinnerung',icon:k[1],title:k[2],sub:k[3],lv:1,color:k[4],
 html:card('Kurz gesagt','📘',TQ(k[5],k[6]))+tip(k[7],'💡')+`<p class="legend">Ausführlich mit vielen Übungen: <a href="../${LNK[k[0]][0]}/">Lektion „${LNK[k[0]][1]}“</a>.</p>`,
 ex:[task(a,12),task(a,13)].map(e=>{e.lv=1;return e;})}));}
function intro(d,n,g){const o={_lesson:{t:'Lückentext-Training Tag '+(d+1),was:`Heute übst du <b>alle Themen der Klassenarbeit</b> in kurzen Texten und Gesprächen mit mehreren Lücken – wie in der Klassenarbeit: Du erkennst die <b>Zeit am Signalwort</b>, bildest die richtige Verbform und bei Fragen auch die <b>passende Kurzantwort</b>. Tag ${d+1} hat ${n} Aufgaben in acht Teilen (A–H) mit zusammen ${g} Lücken, ca. 40 Minuten. Am Ende siehst du <b>Punkte (1 pro Lücke), Prozent und Note</b>.`,warum:'Hier übst du viel auf einmal: Zeit erkennen, Verb bilden, Frage und Antwort passend schreiben.',
 schritte:['Oben die Regel-Erinnerungen kurz lesen (optional)','Lückentext-Arbeit starten und Text für Text ausfüllen','Fehler ansehen und die genannten Kapitel wiederholen'],bsp:[['A: Did you see the film yesterday? B: No, I didn’t.','A: Hast du den Film gestern gesehen? B: Nein.','Ty'],['Every day Karam carries the bags. Yesterday my cousins visited us.','Jeden Tag trägt Karam die Taschen. Gestern haben uns meine Cousins besucht.','']],merk:'Signalwort → Zeit → Hilfsverb → Verbform',fallen:[['Did you saw the film?','Did you see the film?','nach did: Grundform.'],['Yes, he do.','Yes, he does.','Kurzantwort: does.']]}};
 KAP.forEach(k=>{o[k[0]]={rule:k[3],t:k[2],was:k[7],schritte:['Tabelle lesen','Beispiele ansehen','zwei Lückentexte'],merk:k[3]};});return o;}
W.LT={day,task,chapters,intro,AREAS};
})();
