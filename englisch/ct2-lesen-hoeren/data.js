/* Lektion: Reading & Listening wie in der Class Test 2 (Class Test 2 · 29.11.2026) */
const {F,merk,attn,tip,hoer,card,spk,reveal,track}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det,mul}=X;
const B=BX;const tfn=CT2.tfn;const T=id=>'T:'+id;
const E=e=>`<span class="big-ic">${e}</span>`;
window.LESSON={slug:'ct2-lesen-hoeren',title:'Reading & Listening',kicker:'Class Test 2 · Teil 3',fr:'true · false · not in the text',icon:'📖',color:'#0369a1',testN:8,
 intro:'Teil 3 der Arbeit: ein <b>Lesetext</b> oder ein <b>Hörtext</b>. Du trainierst die Aufgabentypen <b>true / false / not in the text</b>, Fragen beantworten, Infos heraussuchen – mit drei Lesetexten und drei Hörtexten rund um London.'};
const TX=(t,html)=>`<div class="ct2-text"><h4>${t}</h4>${html}</div>`;
const DET=t=>`<details class="ct2-det" open><summary>📖 Text anzeigen / ausblenden</summary>${t}</details>`;
const STRAT=`<ol><li><b>Erst die Aufgaben lesen</b> – dann weißt du, worauf du achten musst.</li><li>Text einmal ganz lesen / hören, ohne Stress.</li><li>Beim zweiten Mal: <b>Schlüsselwörter</b> suchen (Namen, Zahlen, Zeiten, Orte).</li><li><b>true</b> = steht so im Text · <b>false</b> = im Text steht etwas anderes · <b>not in the text</b> = dazu steht gar nichts im Text.</li><li>Bei Fragen: kurz und mit Wörtern aus dem Text antworten.</li></ol>`;
const T1=TX('📧 Ty’s email: My first week in London',`<p>Hi Grandma,</p><p>We arrived in London last Sunday. The flight from New York was long, and I slept for four hours on the plane. Dad picked up the keys for our new house in Greenwich and Mum ordered pizza for dinner.</p><p>On Monday I started at my new school. I was really nervous, but a girl called Lily showed me around. She introduced me to her friends Karam and Ruby. At break Ryan told me about the school clubs. I joined the football club on Wednesday!</p><p>On Saturday we visited the Tower of London. We saw the Crown Jewels, but we didn’t see any ravens because it was very rainy. After that we walked across Tower Bridge. It was cold and wet, but the view was amazing.</p><p>I miss you! Can you visit us at Christmas?</p><p>Love, Ty</p>`);
const T2=TX('📰 School newsletter: Our London tour',`<p>Next Friday class 7C <b>is going to</b> go on a London tour. Mr Eaton is going to join the class, and Mrs Kwan is going to come too. She is going to use her wheelchair all day because the tour is long.</p><p>The class is going to meet at the school gate at 8.30. First they are going to take the train to London Bridge. Then they are going to walk to the Tower of London. At 12 o’clock they are going to have a picnic in a park near the river.</p><p>In the afternoon the students are going to take a boat to Westminster. They are going to see Big Ben and the Houses of Parliament. They aren’t going to visit Buckingham Palace because there isn’t enough time.</p><p>Don’t forget: bring a packed lunch, a raincoat and £5 for the boat ticket!</p>`);
const T3=TX('💻 Lily’s blog: The best views in London',`<p>Which is the best place for a view of London? Last month I tested three places with my friends.</p><p><b>The London Eye</b> is very popular. It is 135 metres high and the ride takes about 30 minutes. It was the most expensive ticket, but Ruby loved it.</p><p><b>The Shard</b> is the tallest building in London. The view is higher than the view from the London Eye, and you can see for 60 kilometres on a clear day. Karam thought it was the most exciting place.</p><p><b>Primrose Hill</b> is a park in north London. It is free, and it is quieter than the other two places. It isn’t as high as the Shard, of course, but the sunset was beautiful. For me it was the best view because we had a picnic there.</p>`);
window.TRACKS={
 plan:{title:'Lily und Ruby planen den Samstag',kind:'Hörtext 1 · Pläne',intro:'Lies zuerst die Aufgaben. Dann hör zu: Was wollen Lily und Ruby am Samstag machen?',lines:[
  ['Lily','Hi Ruby! What are you going to do on Saturday?','Hi Ruby! Was machst du am Samstag?'],
  ['Ruby','I’m not sure. My brother is going to play in a football match in the morning, so I’m going to watch him.','Ich weiß nicht genau. Mein Bruder spielt morgens ein Fußballspiel, also schaue ich ihm zu.'],
  ['Lily','And in the afternoon?','Und am Nachmittag?'],
  ['Ruby','Nothing. Why?','Nichts. Warum?'],
  ['Lily','I’m going to go to Camden Market with my cousin. Do you want to come?','Ich gehe mit meiner Cousine zum Camden Market. Willst du mitkommen?'],
  ['Ruby','Yes, great! What time are you going to meet?','Ja, super! Um wie viel Uhr trefft ihr euch?'],
  ['Lily','At two o’clock at Camden Town station. We’re going to take the bus there.','Um zwei Uhr an der Station Camden Town. Wir fahren mit dem Bus hin.'],
  ['Ruby','OK. I’m going to bring some money. I want to buy a new cap.','Okay. Ich bringe etwas Geld mit. Ich will eine neue Kappe kaufen.'],
  ['Lily','Cool. But look at the sky. It’s going to rain on Saturday, so bring an umbrella!','Cool. Aber schau dir den Himmel an. Am Samstag wird es regnen, also bring einen Regenschirm mit!']]},
 guide:{title:'Am Tower of London',kind:'Hörtext 2 · Führung',intro:'Ein Guide erzählt der Klasse etwas über den Tower. Achte auf Zahlen und Namen.',lines:[
  ['Guide','Good morning, everyone, and welcome to the Tower of London!','Guten Morgen und willkommen im Tower of London!'],
  ['Guide','William the Conqueror started to build the Tower almost a thousand years ago.','Wilhelm der Eroberer begann vor fast tausend Jahren, den Tower zu bauen.'],
  ['Guide','For many years it was a prison. Some famous people lived and died here.','Viele Jahre war er ein Gefängnis. Einige berühmte Menschen lebten und starben hier.'],
  ['Guide','Today you can see the Crown Jewels. The King wears the crown at very important events.','Heute kann man die Kronjuwelen sehen. Der König trägt die Krone bei sehr wichtigen Anlässen.'],
  ['Guide','And of course there are the ravens. There are at least six ravens at the Tower.','Und natürlich gibt es die Raben. Es gibt mindestens sechs Raben im Tower.'],
  ['Guide','An old story says: if the ravens leave, the Tower is going to fall!','Eine alte Geschichte sagt: Wenn die Raben gehen, wird der Tower einstürzen!'],
  ['Ty','Did the ravens ever leave?','Sind die Raben jemals weggeflogen?'],
  ['Guide','No, they didn’t. The Ravenmaster looks after them every day.','Nein. Der Ravenmaster kümmert sich jeden Tag um sie.']]},
 weg:{title:'Karam hat sich verlaufen',kind:'Hörtext 3 · Telefonat',intro:'Karam ruft Ty an. Wo ist er – und wie kommt er zum Treffpunkt?',lines:[
  ['Karam','Ty, it’s Karam. I think I’m lost!','Ty, hier ist Karam. Ich glaube, ich habe mich verlaufen!'],
  ['Ty','Where are you? What can you see?','Wo bist du? Was siehst du?'],
  ['Karam','I’m standing in front of a big red bus stop. I can see a church and a bookshop.','Ich stehe vor einer großen roten Bushaltestelle. Ich sehe eine Kirche und eine Buchhandlung.'],
  ['Ty','OK, I know that place. Go past the bookshop and turn left.','Okay, den Ort kenne ich. Geh an der Buchhandlung vorbei und bieg links ab.'],
  ['Karam','Left at the bookshop. And then?','Links bei der Buchhandlung. Und dann?'],
  ['Ty','Go straight on for about two minutes. The museum is on your right, opposite the park.','Geh etwa zwei Minuten geradeaus. Das Museum ist rechts, gegenüber vom Park.'],
  ['Karam','Great. Are you waiting for me at the entrance?','Super. Wartest du am Eingang auf mich?'],
  ['Ty','Yes, I’m standing next to the ticket office with Lily. Hurry up – the tour is going to start in ten minutes!','Ja, ich stehe mit Lily neben der Kasse. Beeil dich – die Führung beginnt in zehn Minuten!']]}
};
window.CHAPTERS=[
/* 0 – Strategien */
{id:'strategie',kind:'Strategie',icon:'🧭',title:'So löst du Lese- und Höraufgaben',sub:'true · false · not in the text',lv:1,
html:card('Schritt für Schritt','🧭',STRAT)+card('Der Unterschied: false oder not in the text?','🤔','<p><i>Text: „Ty slept for four hours on the plane.“</i></p><ul><li>„Ty slept on the plane.“ → <b>true</b></li><li>„Ty didn’t sleep on the plane.“ → <b>false</b> (der Text sagt das Gegenteil)</li><li>„Ty watched a film on the plane.“ → <b>not in the text</b> (dazu steht nichts)</li></ul>'),
ex:[
 tfn('Text: <i>„Lily has a dog called Sherlock. He is black and white.“</i> – Was stimmt?',[['Lily has a dog.',true],['Sherlock is brown.',false],['Sherlock likes cats.','n'],['The dog’s name is Sherlock.',true],['Sherlock is two years old.','n']],'Steht es so da → true · Gegenteil → false · nichts dazu → not in the text.',{lv:1,must:true}),
 tfn('Text: <i>„On Saturday it rained, so we didn’t go to the zoo. We watched a film at home.“</i>',[['It rained on Saturday.',true],['They went to the zoo.',false],['The film was very funny.','n'],['They stayed at home.',true]],'„didn’t go to the zoo“ → false · über den Film steht nur, dass sie ihn sahen.',{lv:2}),
 mc('Was machst du <b>zuerst</b>?',['Die Aufgaben lesen.','Den Text auswendig lernen.','Sofort ankreuzen.','Die Wörter nachschlagen.'],'Erst die Aufgaben → dann weißt du, worauf du achten musst.',{lv:1}),
]},
/* 1 – Lesetext 1 */
{id:'lesen1',kind:'Lesetext 1',icon:'📧',title:'Lesen: Ty’s first week in London',sub:'E-Mail im simple past',lv:2,
html:T1,
ex:[
 tfn('true, false or not in the text?',[['Ty and his family arrived in London on Sunday.',true],['Ty didn’t sleep on the plane.',false],['The new house is in Greenwich.',true],['Mum cooked dinner on the first evening.',false],['Ty’s new school is near the river.','n'],['Lily showed Ty around the school.',true],['Karam told Ty about the school clubs.',false],['Ty joined the football club.',true],['They saw some ravens at the Tower.',false],['Tower Bridge was very crowded.','n']],'Lies die Stellen genau: „slept for four hours“ · „Mum ordered pizza“ · „Ryan told me“ · „we didn’t see any ravens“.',{lv:2,must:true}),
 mc('How did Ty feel on his first day at school?',['nervous','bored','angry','happy'],'«I was really nervous».',{lv:1}),
 mc('Why didn’t they see any ravens?',['Because it was very rainy.','Because the Tower was closed.','Because they were late.','Because the ravens were asleep.'],'«we didn’t see any ravens because it was very rainy».',{lv:2}),
 mul('Wen hat Ty in der ersten Woche kennengelernt? Tippe alle an.',[['Lily',1],['Karam',1],['Ruby',1],['Ryan',1],['Ava',0],['Josh',0]],'Lily, Karam, Ruby und Ryan werden genannt.',{lv:2}),
 gapw('Answer the questions. Use words from the text.','When did Ty join the football club? – On {0}.<br>What did they see at the Tower? – The {1}.<br>Where did they walk after that? – Across {2}.',[['Wednesday'],['Crown Jewels'],['Tower Bridge']],'Wednesday · Crown Jewels · Tower Bridge.',{lv:2}),
 wr('Answer the question: <i>Who picked up the keys?</i>',B('Dad picked up the keys.','Dad.','Ty’s dad.','His dad.','Ty’s dad picked up the keys.','His dad picked up the keys.'),'«Dad picked up the keys».',{lv:2}),
 wr('Answer the question: <i>What does Ty ask his grandma?</i>',B('He asks her to visit them at Christmas.','Can you visit us at Christmas?','If she can visit them at Christmas.','He asks if she can visit them at Christmas.','She can visit them at Christmas.','To visit them at Christmas.'),'«Can you visit us at Christmas?»',{lv:3}),
 seg('Finde die Verbformen im Text: Welche Grundform gehört dazu?',[],[['slept','sleep','','',['sleep','slip','slap']],['saw','see','','',['see','saw','say']],['told','tell','','',['tell','talk','toll']],['showed','show','','',['show','shower','shoe']]],'slept ← sleep · saw ← see · told ← tell · showed ← show.',{lv:2}),
]},
/* 2 – Lesetext 2 */
{id:'lesen2',kind:'Lesetext 2',icon:'📰',title:'Lesen: Our London tour',sub:'Newsletter mit going to',lv:2,
html:T2,
ex:[
 tfn('true, false or not in the text?',[['The tour is next Friday.',true],['Mrs Kwan isn’t going to come.',false],['The class is going to meet at the station.',false],['They are going to take the train to London Bridge.',true],['They are going to eat in a restaurant.',false],['Mr Eaton is going to buy ice cream for everyone.','n'],['They are going to visit Buckingham Palace.',false],['The boat ticket costs £5.',true]],'Achte auf „aren’t going to“ und Orte / Zeiten.',{lv:2,must:true}),
 mc('Why is Mrs Kwan going to use her wheelchair all day?',['Because the tour is long.','Because she is ill.','Because it is going to rain.','Because she likes it.'],'«because the tour is long».',{lv:2}),
 ord('Bring den Ablauf in die richtige Reihenfolge.',['meet at the school gate','take the train to London Bridge','walk to the Tower','have a picnic','take a boat to Westminster'],'gate → train → Tower → picnic → boat.',[],{lv:2}),
 mul('Was sollen die Schüler mitbringen? Tippe alle an.',[['a packed lunch',1],['a raincoat',1],['£5',1],['a camera',0],['an umbrella',0],['a map',0]],'«bring a packed lunch, a raincoat and £5».',{lv:2}),
 gapw('Answer with words from the text.','What time is the class going to meet? – At {0}.<br>Where are they going to have a picnic? – In a {1} near the river.',[['8.30','half past eight','8:30'],['park']],'8.30 · park.',{lv:2}),
 wr('Answer the question: <i>Why aren’t they going to visit Buckingham Palace?</i>',B('Because there isn’t enough time.','Because there is not enough time.','There isn’t enough time.','There is not enough time.','Because they don’t have enough time.'),'«because there isn’t enough time».',{lv:3}),
 wr('Ask a question about the tour: <i>what / they / going to / see / in Westminster</i>',B('What are they going to see in Westminster?'),'What + <b>are</b> + they + going to + see …?',{lv:3}),
]},
/* 3 – Lesetext 3 */
{id:'lesen3',kind:'Lesetext 3',icon:'💻',title:'Lesen: The best views in London',sub:'Blog mit Steigerungsformen',lv:3,
html:T3,
ex:[
 tfn('true, false or not in the text?',[['Lily tested three places.',true],['The London Eye is 135 metres high.',true],['The London Eye ticket was the cheapest.',false],['The Shard is the tallest building in London.',true],['Ruby thought the Shard was the most exciting place.',false],['Primrose Hill is free.',true],['Primrose Hill is higher than the Shard.',false],['Lily’s dog came with them.','n']],'Karam (nicht Ruby) fand den Shard am spannendsten.',{lv:2,must:true}),
 mc('Which place was the best for Lily?',['Primrose Hill','The London Eye','The Shard','Big Ben'],'«For me it was the best view».',{lv:2}),
 mc('Which place was the quietest?',['Primrose Hill','The London Eye','The Shard','alle gleich'],'«it is quieter than the other two places».',{lv:3}),
 gapw('Ergänze mit Infos aus dem Text.','The ride on the London Eye takes about {0} minutes. From the Shard you can see for {1} kilometres.',[['30','thirty'],['60','sixty']],'30 · 60.',{lv:2}),
 seg('Wer hat was am liebsten gemocht?',['Ruby','Karam','Lily'],[['the London Eye','Ruby'],['the Shard','Karam'],['Primrose Hill','Lily']],'Ruby loved it · Karam: most exciting · Lily: best view.',{lv:2}),
 gapw('Finde im Text: Steigerungsformen.','The Shard is {0} building in London. The view is {1} than the view from the London Eye. Primrose Hill isn’t {2} high as the Shard.',[['the tallest'],['higher'],['as']],'the tallest · higher · as.',{lv:3}),
 wr('Write a sentence: <i>Compare Primrose Hill and the London Eye (quiet).</i>',B('Primrose Hill is quieter than the London Eye.'),'quiet → <b>quieter than</b>.',{lv:3}),
]},
/* 4 – Hörtext 1 */
{id:'hoeren1',kind:'Hörtext 1',icon:'🎧',title:'Hören: Plans for Saturday',sub:'Lily und Ruby · going to',lv:2,
html:card('Vor dem Hören','📝','<p>Lies zuerst die Aufgaben. Achte auf <b>Zeiten</b>, <b>Orte</b> und <b>was die beiden machen wollen</b>.</p>')+track('plan'),
ex:[
 tfn('true, false or not in the text?',[['Ruby’s brother is going to play football on Saturday.',true],['Ruby is going to play in the match.',false],['Lily is going to Camden Market with her cousin.',true],['They are going to meet at two o’clock.',true],['They are going to take the Tube.',false],['Lily is going to buy a T-shirt.','n']],'«We’re going to take the bus» · Was Lily kaufen will, sagt sie nicht.',{au:T('plan'),lv:2,must:true}),
 mc('Where are they going to meet?',['at Camden Town station','at the market','at Lily’s house','at the bus stop'],'«At two o’clock at Camden Town station».',{au:T('plan'),lv:2}),
 mc('What does Ruby want to buy?',['a new cap','a new bag','an umbrella','a T-shirt'],'«I want to buy a new cap».',{au:T('plan'),lv:2}),
 mc('What is the weather going to be like on Saturday?',['rainy','sunny','windy','snowy'],'«It’s going to rain on Saturday».',{au:T('plan'),lv:2}),
 gapw('Hör zu und ergänze.','I’m going to {0} to Camden Market with my {1}.',[['go'],['cousin']],'go · cousin.',{au:T('plan'),lv:2}),
]},
/* 5 – Hörtext 2 */
{id:'hoeren2',kind:'Hörtext 2',icon:'🏰',title:'Hören: At the Tower of London',sub:'Guide · Zahlen und Fakten',lv:2,
html:card('Vor dem Hören','📝','<p>Ein Guide erzählt etwas über den <b>Tower of London</b>. Achte auf <b>Zahlen</b>, <b>Namen</b> und <b>Tiere</b>.</p>')+track('guide'),
ex:[
 tfn('true, false or not in the text?',[['William the Conqueror started to build the Tower.',true],['The Tower is 500 years old.',false],['It was a prison for many years.',true],['You can see the Crown Jewels.',true],['There are only two ravens.',false],['The Ravenmaster has a dog.','n']],'„almost a thousand years ago“ · „at least six ravens“.',{au:T('guide'),lv:2,must:true}),
 mc('What happens if the ravens leave, says the old story?',['The Tower is going to fall.','The King is going to leave.','It is going to rain.','The Crown Jewels are going to disappear.'],'«if the ravens leave, the Tower is going to fall!»',{au:T('guide'),lv:2}),
 mc('Who looks after the ravens?',['the Ravenmaster','the King','the guide','William the Conqueror'],'«The Ravenmaster looks after them every day».',{au:T('guide'),lv:2}),
 gapw('Hör zu und ergänze.','There are at least {0} ravens at the Tower.',[['six','6']],'six.',{au:T('guide'),lv:2}),
 wr('Was hat Ty gefragt? Schreib die Frage auf.',B('Did the ravens ever leave?'),'«Did the ravens ever leave?»',{au:T('guide'),lv:3}),
]},
/* 6 – Hörtext 3 */
{id:'hoeren3',kind:'Hörtext 3',icon:'📱',title:'Hören: Karam is lost',sub:'Telefonat · Wegbeschreibung',lv:3,
html:card('Vor dem Hören','📝','<p>Karam hat sich verlaufen und ruft Ty an. Achte auf <b>left / right / straight on</b> und auf Orte.</p>')+track('weg'),
ex:[
 mul('Was kann Karam sehen? Tippe alle an.',[['a bus stop',1],['a church',1],['a bookshop',1],['a park',0],['a museum',0],['a cinema',0]],'«a big red bus stop … a church and a bookshop».',{au:T('weg'),lv:2}),
 ord('Bring die Wegbeschreibung in die richtige Reihenfolge.',['go past the bookshop','turn left','go straight on','the museum is on the right'],'past the bookshop → left → straight on → on the right.',[],{au:T('weg'),lv:3}),
 mc('Where is the museum?',['on the right, opposite the park','on the left, next to the church','opposite the bookshop','behind the bus stop'],'«on your right, opposite the park».',{au:T('weg'),lv:2}),
 tfn('true, false or not in the text?',[['Ty is waiting with Lily.',true],['Ty is standing next to the ticket office.',true],['The tour is going to start in twenty minutes.',false],['Karam is going to take a taxi.','n']],'«in ten minutes».',{au:T('weg'),lv:2}),
]},
/* 7 – Gemischt wie in der Arbeit */
{id:'mix',kind:'Training ★★★',icon:'📋',title:'Training: kurze Texte wie in der Arbeit',sub:'lesen · verstehen · beantworten',lv:3,
html:tip('Kurze Texte, gemischte Aufgaben. Lies jeden Text genau – die Antworten stehen im Text.','📋'),
ex:[
 tfn('Text: <i>„Ruby is twelve. She lives in Camden with her mum and her brother Josh. Josh is older than Ruby. Every Saturday Ruby plays the guitar in a band.“</i>',[['Ruby lives with her dad.',false],['Josh is older than Ruby.',true],['Ruby plays the guitar every Saturday.',true],['The band is very famous.','n']],'„with her mum and her brother“ → kein dad.',{lv:2}),
 tfn('Text: <i>„Yesterday Karam’s family went to the Science Museum. They didn’t go by car. They took the Tube. Karam liked the space exhibition best.“</i>',[['They went to the museum by car.',false],['They took the Tube.',true],['Karam liked the space exhibition best.',true],['The museum was free.','n']],'„They didn’t go by car.“',{lv:2}),
 tfn('Text: <i>„Next summer Lily is going to visit her aunt in Scotland. She isn’t going to fly. She’s going to take the train. It’s cheaper than the plane.“</i>',[['Lily is going to visit her aunt.',true],['Lily is going to fly to Scotland.',false],['The train is cheaper than the plane.',true],['Her aunt has a big garden.','n']],'„She isn’t going to fly.“',{lv:2}),
 wr('Text: <i>„Ty’s favourite place in London is Greenwich Park. It’s bigger than his old park in New York.“</i> – Question: <i>What is Ty’s favourite place in London?</i>',B('Greenwich Park.','It’s Greenwich Park.','His favourite place is Greenwich Park.','Ty’s favourite place in London is Greenwich Park.','His favourite place in London is Greenwich Park.'),'Greenwich Park.',{lv:2}),
]},
];
/* Lesetext bei jeder Aufgabe mitanzeigen (aufklappbar) */
const TXT={lesen1:T1,lesen2:T2,lesen3:T3};
window.CHAPTERS.forEach(c=>{if(TXT[c.id])c.ex.forEach(e=>{e.q=DET(TXT[c.id])+'<div class="ct2-qq">'+e.q+'</div>';});});
window.TEST_EX=[
 tfn('Lies den Text und entscheide.',[['Ty arrived in London on Sunday.',true],['Mum ordered pizza.',true],['Karam showed Ty around.',false],['Ty’s grandma lives in Boston.','n']],'Lily showed him around · über Grandmas Wohnort steht nichts.',{ref:'lesen1',tag:'Reading',pre:T1}),
 mc('Why aren’t they going to visit Buckingham Palace?',['There isn’t enough time.','It’s closed.','It’s too expensive.','It’s raining.'],'«there isn’t enough time».',{ref:'lesen2',tag:'Reading',pre:T2}),
 tfn('Lies den Text und entscheide.',[['The Shard is the tallest building in London.',true],['Primrose Hill was the most expensive.',false],['Karam thought the Shard was the most exciting place.',true]],'Primrose Hill is free.',{ref:'lesen3',tag:'Reading',pre:T3}),
 mc('Hör zu: What time are Lily and Ruby going to meet?',['at two o’clock','at ten o’clock','at three o’clock','at twelve o’clock'],'«At two o’clock».',{ref:'hoeren1',tag:'Listening',au:T('plan')}),
 mc('Hör zu: How many ravens are there at least?',['six','two','ten','four'],'«at least six ravens».',{ref:'hoeren2',tag:'Listening',au:T('guide')}),
 mc('Hör zu: When is the tour going to start?',['in ten minutes','in two minutes','in twenty minutes','at two o’clock'],'«in ten minutes».',{ref:'hoeren3',tag:'Listening',au:T('weg')}),
 tfn('Text: <i>„Josh is going to play football on Sunday. He isn’t going to play on Saturday because he’s ill.“</i>',[['Josh is going to play on Saturday.',false],['Josh is ill.',true],['Josh is the best player.','n']],'isn’t going to play on Saturday.',{ref:'mix',tag:'Reading'}),
 wr('Lies den Text und antworte: <i>Who looks after the ravens?</i> – Text: „The Ravenmaster looks after them every day.“',B('The Ravenmaster.','The Ravenmaster looks after them.','The Ravenmaster looks after the ravens.','The Ravenmaster does.'),'The Ravenmaster.',{ref:'hoeren2',tag:'Reading'}),
];
window.TEST_EX.forEach(e=>{e.sec='C · Reading & Listening';if(e.pre){e.q=DET(e.pre)+'<div class="ct2-qq">'+e.q+'</div>';delete e.pre;}});
H.setRun({strategie:2,lesen1:5,lesen2:4,lesen3:4,hoeren1:3,hoeren2:3,hoeren3:3,mix:2},{test:[0,3]});
H.setIntro({
_lesson:{t:'Reading & Listening',was:'Texte lesen und hören – und Aufgaben dazu lösen wie in der Arbeit.',warum:'Teil 3 der Class Test 2 ist ein Lese- oder Hörtext.',
 schritte:['Aufgaben zuerst lesen','Text lesen / hören','Schlüsselwörter suchen','true · false · not in the text'],
 bsp:[['Ty slept for four hours on the plane.','Ty hat im Flugzeug vier Stunden geschlafen.','Ty']],merk:'false ≠ not in the text',
 fallen:[['Ty watched a film on the plane. → false','Ty watched a film on the plane. → not in the text','Dazu steht nichts im Text → not in the text. false heißt: der Text sagt etwas anderes.']]},
strategie:{rule:'true = steht so da · false = Text sagt das Gegenteil · not in the text = steht nichts dazu',t:'Strategie',was:'So gehst du an Lese- und Höraufgaben heran.',schritte:[[E('📝'),'Aufgaben lesen'],[E('📖'),'Text lesen'],[E('🔎'),'Schlüsselwörter'],[E('✅'),'entscheiden']],merk:'Erst die Aufgaben!'},
lesen1:{rule:'E-Mail im simple past – achte auf didn’t und Namen',t:'Lesetext 1',was:'Ty schreibt seiner Oma über die erste Woche.',schritte:['lesen','Aufgaben lösen'],merk:'Namen genau lesen'},
lesen2:{rule:'Newsletter mit going to – achte auf aren’t going to',t:'Lesetext 2',was:'Der Plan für die London-Tour.',schritte:['lesen','Aufgaben lösen'],merk:'Zeiten und Orte markieren'},
lesen3:{rule:'Blog mit Steigerungsformen – wer findet was am besten?',t:'Lesetext 3',was:'Lily vergleicht drei Aussichtspunkte.',schritte:['lesen','Aufgaben lösen'],merk:'Wer sagt was?'},
hoeren1:{rule:'Pläne hören: going to',t:'Hörtext 1',was:'Lily und Ruby planen den Samstag.',schritte:[[E('📝'),'Aufgaben lesen'],[E('🔊'),'zweimal hören'],[E('✅'),'lösen']],merk:'Zeit und Ort notieren'},
hoeren2:{rule:'Fakten hören: Zahlen, Namen',t:'Hörtext 2',was:'Ein Guide im Tower of London.',schritte:[[E('📝'),'Aufgaben lesen'],[E('🔊'),'zweimal hören'],[E('✅'),'lösen']],merk:'Zahlen mitschreiben'},
hoeren3:{rule:'Wegbeschreibung: left · right · straight on · opposite',t:'Hörtext 3',was:'Karam hat sich verlaufen.',schritte:[[E('📝'),'Aufgaben lesen'],[E('🔊'),'zweimal hören'],[E('✅'),'lösen']],merk:'Richtungen notieren'},
mix:{rule:'kurze Texte, gemischte Aufgaben',t:'Training',was:'Kurze Texte wie in der Arbeit.',schritte:['lesen','lösen'],merk:'Die Antwort steht im Text'}
});
window.CT2&&window.CT2.fix();
