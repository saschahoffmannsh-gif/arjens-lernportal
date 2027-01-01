/* Lektion: Wortschatz zum Thema Unit 2 – London, Sightseeing, Pläne, Wetter & Adjektive (Class Test 2 · 29.11.2026)
   Hinweis: Das ist KEINE offizielle Buch-Vokabelliste, sondern passender Klasse-6-Wortschatz zum Thema der Unit. */
const {F,merk,attn,tip,hoer,card,spk,reveal}=H;
const {mc,gap,gapw,ord,wr,mt,seg,det,mul,pick}=X;
const {tf}=GX;const B=BX;
const E=e=>`<span class="big-ic">${e}</span>`;
window.LESSON={slug:'ct2-vokabeln',title:'Wortschatz Unit 2: London & Pläne',kicker:'Class Test 2 · Teil A',fr:'sights · travel · plans · weather · adjectives',icon:'🎡',color:'#0369a1',testN:8,
 intro:'<b>Wortschatz zum Thema Unit 2</b> (keine offizielle Buchliste): London und seine Sehenswürdigkeiten, unterwegs in der Stadt, Pläne und Zeitangaben, Wetter und Adjektive. Erst die Erklärkarten, dann Übungen und Spiele – am Ende kommen die Fehler, die Deutschen oft passieren (<i>make photos</i> ✗).'};
const SIGHTS=[['the Tower of London','der Tower (alte Burg mit den Kronjuwelen)','🏰'],['Tower Bridge','die Tower Bridge (Brücke mit zwei Türmen)','🌉'],['Big Ben','Big Ben (die große Glocke im Uhrturm)','🕰️'],['the Houses of Parliament','das Parlamentsgebäude','🏛️'],['the London Eye','das London Eye (Riesenrad)','🎡'],['Buckingham Palace','der Buckingham-Palast (wohnt der König)','👑'],['Hyde Park','Hyde Park (großer Park)','🌳'],['St James’s Park','St James’s Park (Park beim Palast)','🦆'],['the River Thames','die Themse (der Fluss)','🌊'],['Trafalgar Square','der Trafalgar Square (Platz mit Löwen-Figuren)','🦁'],['City Hall','das Rathaus (City Hall)','🏢']];
const TRAVEL=[['the Underground','die U-Bahn (in London auch: the Tube)','🚇'],['a double-decker bus','ein Doppeldeckerbus','🚌'],['a boat trip','eine Bootsfahrt','⛴️'],['a ticket','eine Fahrkarte','🎫'],['a map','ein Stadtplan','🗺️'],['a guide','ein Fremdenführer / eine Fremdenführerin','🧑‍🏫'],['a tour','eine Rundfahrt, eine Führung','🚶'],['a tourist','ein Tourist / eine Touristin','📸'],['a station','ein Bahnhof','🚉'],['a bridge','eine Brücke','🌉'],['a river','ein Fluss','🏞️'],['a square','ein Platz','⛲'],['a palace','ein Palast','🏰'],['a tower','ein Turm','🗼'],['a museum','ein Museum','🏛️'],['a market','ein Markt','🧺'],['a souvenir','ein Andenken','🎁'],['a wheelchair','ein Rollstuhl','🦽']];
const VERBS=[['to go sightseeing','Sehenswürdigkeiten besichtigen'],['to take photos','Fotos machen'],['to get on (the bus)','(in den Bus) einsteigen'],['to get off (the bus)','(aus dem Bus) aussteigen'],['to visit','besuchen, besichtigen'],['to meet','treffen'],['to wait for','warten auf'],['to look at','anschauen'],['to show','zeigen'],['to buy','kaufen'],['to turn left','links abbiegen'],['to turn right','rechts abbiegen'],['to go straight on','geradeaus gehen']];
const TIME=[['tomorrow','morgen'],['the day after tomorrow','übermorgen'],['tonight','heute Abend'],['next week','nächste Woche'],['at the weekend','am Wochenende'],['on Saturday','am Samstag'],['in the afternoon','am Nachmittag'],['a plan','ein Plan'],['a trip','ein Ausflug, eine Reise'],['the holidays','die Ferien'],['yesterday','gestern'],['last week','letzte Woche'],['two days ago','vor zwei Tagen'],['first – then – after that – finally','zuerst – dann – danach – zum Schluss']];
const WEATHER=[['sunny','sonnig','☀️'],['rainy','regnerisch','🌧️'],['cloudy','bewölkt','☁️'],['windy','windig','💨'],['foggy','neblig','🌫️'],['cold','kalt','🥶'],['warm','warm','🌤️'],['hot','heiß','🥵'],['wet','nass','💦']];
const ADJ=[['famous','berühmt'],['exciting','aufregend, spannend'],['boring','langweilig'],['interesting','interessant'],['beautiful','schön'],['expensive','teuer'],['cheap','billig'],['busy','voll, belebt'],['quiet','ruhig, leise'],['noisy','laut'],['huge','riesig'],['modern','modern'],['high','hoch'],['tall','groß (Person), hoch (Gebäude)'],['nervous','nervös'],['excited','aufgeregt (vor Freude)'],['scared','ängstlich'],['tired','müde'],['proud','stolz']];
const TAB=(rows,h=['Englisch','Deutsch'])=>`<table class="t"><tr><th>${h[0]}</th><th>${h[1]}</th></tr>${rows.map(r=>`<tr><td>${r[2]?r[2]+' ':''}${F(r[0])}</td><td>${r[1]}</td></tr>`).join('')}</table>`;
const W2=(de,en,why,x={})=>wr(`Wie heißt das auf Englisch? <b>${de}</b>`,[].concat(en),why||`${de} = <b>${[].concat(en)[0]}</b>`,Object.assign({lv:2},x));
const PK=(q,list,why,x={})=>pick(q,list.map(r=>[E(r[2]),r[0]]),why,Object.assign({labels:false},x));
window.CHAPTERS=[
/* 1 – Sehenswürdigkeiten */
{id:'sights',kind:'Wortschatz',icon:'🏰',title:'Londons Sehenswürdigkeiten',sub:'the Tower · Tower Bridge · Big Ben · the London Eye …',lv:1,
html:card('Sights in London','🏰',TAB(SIGHTS,['Sight','Was ist das?']))+tip('Bei Flüssen steht <b>the River</b> vorne: <b>the River Thames</b> (nicht <s>the Thames River</s>). Bei vielen Gebäuden steht <b>the</b>: <b>the</b> Tower of London, <b>the</b> London Eye – aber <b>ohne</b> the: Big Ben, Tower Bridge, Hyde Park, Buckingham Palace.','💡'),
ex:[
 mt('Was gehört zusammen?',[['the London Eye','das Riesenrad'],['Big Ben','die große Glocke im Uhrturm'],['the River Thames','der Fluss'],['Buckingham Palace','dort wohnt der König'],['Tower Bridge','Brücke mit zwei Türmen']],'Die fünf wichtigsten Sights in London.',{lv:1}),
 mt('Was gehört zusammen?',[['the Tower of London','alte Burg mit den Kronjuwelen'],['Hyde Park','großer Park'],['the Houses of Parliament','das Parlament'],['Trafalgar Square','Platz mit Löwen-Figuren'],['City Hall','das Rathaus']],'Noch fünf Sights.',{lv:1}),
 PK('Welches Bild passt zu <b>the London Eye</b>?',[SIGHTS[4],SIGHTS[2],SIGHTS[6],SIGHTS[8]],'the London Eye = das Riesenrad 🎡.',{lv:1}),
 PK('Welches Bild passt zu <b>the River Thames</b>?',[SIGHTS[8],SIGHTS[1],SIGHTS[5],SIGHTS[9]],'the River Thames = die Themse 🌊.',{lv:1}),
 mc('Where does the King live in London?',['at Buckingham Palace','at the London Eye','at Tower Bridge','in the River Thames'],'👑 Buckingham Palace ist der Palast des Königs.',{lv:1,fr:true}),
 mc('What is <b>Big Ben</b>?',['a big bell in the clock tower','a big wheel','a bridge','a park'],'🕰️ Big Ben ist eigentlich die <b>Glocke</b> im Uhrturm am Parlament.',{lv:1}),
 mc('Where can you see the Crown Jewels?',['in the Tower of London','in Hyde Park','on the London Eye','at Trafalgar Square'],'🏰 Die Kronjuwelen liegen im Tower of London.',{lv:2}),
 mc('Which river goes through London?',['the River Thames','the River Rhine','the River Seine','the River Danube'],'🌊 Durch London fließt <b>the River Thames</b> (Rhein = Rhine, Seine = Paris).',{lv:1}),
 seg('Mit oder ohne <b>the</b>?',['the','ohne the'],[['… London Eye','the'],['… Big Ben','ohne the'],['… Tower of London','the'],['… Hyde Park','ohne the'],['… River Thames','the'],['… Buckingham Palace','ohne the']],'the London Eye · the Tower of London · the River Thames – aber Big Ben, Hyde Park, Buckingham Palace ohne the.',{lv:2}),
 W2('das Riesenrad in London',['the London Eye','London Eye'],'🎡 <b>the London Eye</b>.'),
 W2('die Themse',['the River Thames','the Thames','River Thames'],'🌊 <b>the River Thames</b> – River steht vorne.',{must:true}),
 W2('der Buckingham-Palast',['Buckingham Palace'],'👑 <b>Buckingham Palace</b> – ohne the.'),
 gapw('Ergänze die Sights.','We went up the London {0} and saw the River {1} and Tower {2}.',[['Eye'],['Thames'],['Bridge']],'the London <b>Eye</b> · the River <b>Thames</b> · Tower <b>Bridge</b>.',{lv:2}),
]},
/* 2 – Unterwegs */
{id:'unterwegs',kind:'Wortschatz',icon:'🚌',title:'Unterwegs in London',sub:'the Underground · a double-decker bus · a map · a guide …',lv:1,
html:card('Travel words','🚌',TAB(TRAVEL))+card('Useful phrases','🗣️',TAB(VERBS))+tip('Im britischen Englisch heißt die U-Bahn <b>the Underground</b> – in London sagen alle auch <b>the Tube</b>. Mit dem Bus: <b>get on</b> (einsteigen) · <b>get off</b> (aussteigen).','🚇'),
ex:[
 mt('Was gehört zusammen?',[['a map','ein Stadtplan'],['a ticket','eine Fahrkarte'],['a guide','ein Fremdenführer'],['a souvenir','ein Andenken'],['a wheelchair','ein Rollstuhl']],'map – ticket – guide – souvenir – wheelchair.',{lv:1}),
 mt('Was gehört zusammen?',[['a bridge','eine Brücke'],['a square','ein Platz'],['a tower','ein Turm'],['a station','ein Bahnhof'],['a market','ein Markt']],'bridge – square – tower – station – market.',{lv:1}),
 PK('Welches Bild passt zu <b>a double-decker bus</b>?',[TRAVEL[1],TRAVEL[0],TRAVEL[2],TRAVEL[17]],'🚌 double-decker = Bus mit zwei Etagen.',{lv:1}),
 PK('Welches Bild passt zu <b>a boat trip</b>?',[TRAVEL[2],TRAVEL[1],TRAVEL[4],TRAVEL[16]],'⛴️ a boat trip = eine Bootsfahrt.',{lv:1}),
 mc('Wie heißt „die U-Bahn“ in London?',['the Underground','the metro','the subway','the U-train'],'🚇 In London: <b>the Underground</b> oder <b>the Tube</b>. (subway = amerikanisch)',{lv:1,fr:true}),
 mc('Du willst <b>aus dem Bus aussteigen</b>. Was sagst du?',['I want to get off here.','I want to get on here.','I want to go out here.','I want to step off the bus here.'],'🚌 aussteigen = <b>get off</b> · einsteigen = get on.',{lv:2,fr:true}),
 mc('„Sehenswürdigkeiten besichtigen“ heißt …',['go sightseeing','make sightseeing','do sights','visit sightseeing'],'👀 <b>go sightseeing</b> – mit go!',{lv:2,fr:true}),
 seg('get on oder get off?',['get on','get off'],[['in den Bus einsteigen','get on'],['aus der U-Bahn aussteigen','get off'],['in den Zug einsteigen','get on'],['aus dem Bus aussteigen','get off']],'einsteigen = get on · aussteigen = get off.',{lv:1}),
 gap('Wähle das passende Wort.','Excuse me, how do I get to the station? – {0} left and then go straight {1}.',[['Turn','Go','Make'],['on','in','at']],'<b>Turn</b> left = links abbiegen · go straight <b>on</b> = geradeaus.',{lv:2}),
 gap('Wähle das passende Wort.','We bought a {0} for the Underground and a {1} of London.',[['ticket','map','guide'],['map','ticket','tower']],'a <b>ticket</b> = Fahrkarte · a <b>map</b> = Stadtplan.',{lv:2}),
 W2('eine Fahrkarte',['a ticket','ticket']),
 W2('ein Stadtplan',['a map','map']),
 W2('Fotos machen',['take photos','to take photos','take pictures','to take pictures'],'📸 <b>take</b> photos – nicht <s>make photos</s>!',{must:true}),
 W2('Sehenswürdigkeiten besichtigen',['go sightseeing','to go sightseeing']),
 W2('links abbiegen',['turn left','to turn left']),
 gapw('Ergänze (Anfangsbuchstaben helfen).','Mrs Kwan uses a w{0} all day. Mr Eaton is our g{1} for the tour.',[['heelchair'],['uide']],'w<b>heelchair</b> = Rollstuhl · g<b>uide</b> = Führer.',{lv:3}),
]},
/* 3 – Pläne & Zeitangaben */
{id:'zeit',kind:'Wortschatz',icon:'🗓️',title:'Pläne & Zeitangaben',sub:'tomorrow · next week · at the weekend · yesterday · … ago',lv:1,
html:card('Time words','🗓️',TAB(TIME))+`<div class="ct2-tl"><span class="past"><b>⏪ Vergangenheit</b>yesterday · last week · two days ago</span><span class="fut"><b>⏩ Zukunft / Pläne</b>tomorrow · tonight · next week · at the weekend</span></div>`+tip('Zeitangaben sind <b>Signalwörter</b>: yesterday, last …, … ago → simple past · tomorrow, next …, tonight → going to (Pläne).','🔔'),
ex:[
 mt('Was gehört zusammen?',[['tomorrow','morgen'],['yesterday','gestern'],['tonight','heute Abend'],['next week','nächste Woche'],['at the weekend','am Wochenende']],'Zeitangaben = Signalwörter.',{lv:1}),
 mt('Was gehört zusammen?',[['two days ago','vor zwei Tagen'],['last week','letzte Woche'],['the day after tomorrow','übermorgen'],['the holidays','die Ferien'],['a trip','ein Ausflug']],'… ago = vor … · last = letzte.',{lv:1}),
 seg('Vergangenheit oder Zukunft?',['⏪ Vergangenheit','⏩ Zukunft'],[['yesterday','⏪ Vergangenheit'],['tomorrow','⏩ Zukunft'],['last Saturday','⏪ Vergangenheit'],['next week','⏩ Zukunft'],['three days ago','⏪ Vergangenheit'],['tonight','⏩ Zukunft']],'yesterday / last / ago → vorbei · tomorrow / next / tonight → kommt noch.',{lv:1}),
 mc('„am Wochenende“ heißt im britischen Englisch …',['at the weekend','in the weekend','on weekend','at weekend'],'🗓️ BrE: <b>at the weekend</b>.',{lv:2,fr:true,must:true}),
 mc('„vor zwei Tagen“ heißt …',['two days ago','before two days','two days before now','ago two days'],'⏪ Zeitspanne + <b>ago</b>: two days <b>ago</b>.',{lv:2,fr:true}),
 mc('„am Samstag“ heißt …',['on Saturday','at Saturday','in Saturday','by Saturday'],'Wochentage mit <b>on</b>: on Saturday.',{lv:2,fr:true}),
 gap('Wähle die passende Zeitangabe.','We visited the Tower {0}. Tomorrow we’re going to see Big Ben.',[['two days ago','next week','tomorrow']],'visited = Vergangenheit → <b>two days ago</b>.',{lv:2}),
 gap('Wähle die passende Zeitangabe.','I’m going to meet Lily {0}.',[['at the weekend','last weekend','yesterday']],'going to = Plan → Zukunft: <b>at the weekend</b>.',{lv:2}),
 gap('Ordne die Reihenfolge.','{0}, we went to the Tower. {1}, we took a boat trip. {2}, we had lunch. {3}, we went home.',[['First','Finally','Then'],['Then','First','Finally'],['After that','First','Finally'],['Finally','First','Then']],'First → Then → After that → Finally.',{lv:2}),
 W2('morgen',['tomorrow']),
 W2('übermorgen',['the day after tomorrow']),
 W2('letzte Woche',['last week']),
 W2('vor drei Tagen',['three days ago'],'⏪ three days <b>ago</b>.'),
 W2('am Wochenende (britisch)',['at the weekend'],'🇬🇧 <b>at the weekend</b>.'),
]},
/* 4 – Wetter & Adjektive */
{id:'wetter',kind:'Wortschatz',icon:'🌦️',title:'Wetter & Adjektive',sub:'sunny · rainy · famous · exciting · expensive …',lv:1,
html:card('The weather','🌦️',TAB(WEATHER)+'<p class="legend">Frage: <b>What’s the weather like?</b> – Antwort: <b>It’s sunny.</b> · <b>It’s raining.</b> (es regnet gerade)</p>')+card('Adjectives','🎨',TAB(ADJ))+tip('<b>excited</b> = aufgeregt (Person, vor Freude) · <b>exciting</b> = aufregend, spannend (Sache). Ty is <b>excited</b>. The tour is <b>exciting</b>.','💡'),
ex:[
 PK('Welches Bild passt zu <b>foggy</b>?',[WEATHER[4],WEATHER[0],WEATHER[1],WEATHER[3]],'🌫️ foggy = neblig.',{lv:1}),
 PK('Welches Bild passt zu <b>windy</b>?',[WEATHER[3],WEATHER[2],WEATHER[5],WEATHER[0]],'💨 windy = windig.',{lv:1}),
 mt('Was gehört zusammen?',[['sunny','sonnig'],['cloudy','bewölkt'],['rainy','regnerisch'],['cold','kalt'],['hot','heiß']],'Wetterwörter auf -y: sun → sunny, cloud → cloudy, rain → rainy, wind → windy, fog → foggy.',{lv:1}),
 mt('Was gehört zusammen?',[['famous','berühmt'],['expensive','teuer'],['cheap','billig'],['boring','langweilig'],['huge','riesig']],'Adjektive für Sights und Einkäufe.',{lv:1}),
 mt('Was gehört zusammen?',[['nervous','nervös'],['excited','aufgeregt (vor Freude)'],['scared','ängstlich'],['tired','müde'],['proud','stolz']],'So fühlt sich Ty in London.',{lv:2}),
 seg('Was ist das Gegenteil?',['boring','cheap','quiet','cold'],[['exciting','boring'],['expensive','cheap'],['noisy','quiet'],['hot','cold']],'exciting ↔ boring · expensive ↔ cheap · noisy ↔ quiet · hot ↔ cold.',{lv:2}),
 gap('excited oder exciting?','Ty is very {0} about the tour. The London Eye is really {1}!',[['excited','exciting'],['exciting','excited']],'Person fühlt → <b>excited</b> · Sache ist spannend → <b>exciting</b>.',{lv:3,must:true}),
 mc('„Wie ist das Wetter?“',['What’s the weather like?','How is the weather like?','What weather is it?','How’s weather?'],'🌦️ <b>What’s the weather like?</b>',{lv:2,fr:true}),
 gap('Wähle.','Take your umbrella. It’s very {0} today.',[['rainy','sunny','hot']],'☔ Regenschirm → <b>rainy</b>.',{lv:1}),
 gap('Wähle.','London is very {0}. There are lots of people and cars everywhere.',[['busy','quiet','boring']],'Viele Leute → <b>busy</b> (voll, belebt).',{lv:2}),
 W2('berühmt',['famous']),
 W2('teuer',['expensive']),
 W2('neblig',['foggy']),
 W2('langweilig',['boring']),
 W2('aufregend, spannend (eine Sache)',['exciting'],'Sache → <b>exciting</b> (Person → excited).'),
]},
/* 5 – Buchstabensalat & Schreiben */
{id:'buchstaben',kind:'Rechtschreibung',icon:'🔤',title:'Richtig schreiben',sub:'Buchstabensalat · Wörter mit Tücken',lv:2,
html:tip('Hier zählen die Bedeutungen. Die richtige Schreibweise kannst du nebenbei üben. Achte auf: <b>beautiful</b> (b-e-a-u), <b>Thames</b> (mit h, gesprochen „Tems“), <b>souvenir</b>, <b>expensive</b>, <b>interesting</b>, <b>weather</b> (Wetter) ≠ <b>whether</b>.','🔤')+reveal('🧠 Merktricks',`<ul><li><b>beautiful</b>: <b>B</b>ig <b>E</b>lephants <b>A</b>re <b>U</b>gly → b-e-a-u + tiful</li><li><b>Thames</b>: man spricht „Tems“, schreibt aber T-h-a-m-e-s</li><li><b>Wednesday</b>: „Wed-nes-day“ denken</li><li><b>interesting</b>: inter + est + ing</li></ul>`),
ex:[
 ord('Buchstabensalat: Bilde das Wort (schön).',['b','e','a','u','t','i','f','u','l'],'b-e-a-u-t-i-f-u-l.',[],{lv:2}),
 ord('Buchstabensalat: Bilde das Wort (Brücke).',['b','r','i','d','g','e'],'b-r-i-d-g-e.',[],{lv:1}),
 ord('Buchstabensalat: Bilde das Wort (Themse).',['T','h','a','m','e','s'],'T-h-a-m-e-s – gesprochen „Tems“.',[],{lv:2}),
 ord('Buchstabensalat: Bilde das Wort (Andenken).',['s','o','u','v','e','n','i','r'],'s-o-u-v-e-n-i-r.',[],{lv:2}),
 ord('Buchstabensalat: Bilde das Wort (Wetter).',['w','e','a','t','h','e','r'],'w-e-a-t-h-e-r.',[],{lv:2}),
 mc('Was heißt „interessant“?',['interesting','boring','expensive','quiet'],'Ein interessantes Buch heißt auf Englisch <b>an interesting book</b>.',{lv:2}),
 mc('Was ist das Gegenteil von <b>cheap</b>?',['expensive','exciting','popular','busy'],'Cheap bedeutet günstig, expensive bedeutet teuer.',{lv:2}),
 mc('Welcher Tag kommt direkt nach Tuesday?',['Wednesday','Thursday','Monday','Friday'],'Auf Tuesday (Dienstag) folgt Wednesday (Mittwoch).',{lv:2}),
 W2('schön',['beautiful'],'b-e-a-u-t-i-f-u-l.'),
 W2('der Fremdenführer',['the guide','a guide','guide']),
 W2('ein Andenken',['a souvenir','souvenir']),
 W2('das Wetter',['the weather','weather'],'w-e-a-t-h-e-r.'),
]},
/* 6 – Spiele */
{id:'spiel',kind:'Spiel',icon:'🎮',title:'Spiele: Memory & Vokabel-Rennen',sub:'London-Memory · Wetter & Adjektive · Vokabel-Rennen',lv:1,openHtml:true,
html:'<div class="wg" data-wg="mem-london" style="--c:#0369a1"></div><div class="wg" data-wg="mem-adj" style="--c:#0369a1"></div><div class="wg" data-wg="race-vok" style="--c:#0369a1"></div>',
ex:[
 seg('Schnell-Check: Was heißt das?',['morgen','gestern','übermorgen'],[['tomorrow','morgen'],['yesterday','gestern'],['the day after tomorrow','übermorgen']],'tomorrow = morgen · yesterday = gestern · the day after tomorrow = übermorgen.'),
 seg('Schnell-Check: Was passt?',['take','go','get'],[['… photos','take'],['… sightseeing','go'],['… off the bus','get']],'take photos · go sightseeing · get off.'),
]},
/* 7 – Fehlerdetektiv */
{id:'fehler',kind:'Fehlerdetektiv',icon:'🔍',title:'Fehlerdetektiv: Typisch deutsch!',sub:'make photos · in the weekend · become · the Thames River',lv:2,
html:attn(`<ul><li><s>make photos</s> → ${F('take photos')}</li><li><s>in the weekend</s> → ${F('at the weekend')}</li><li><s>I become a present.</s> → ${F('I get a present.')} (become = werden!)</li><li><s>the Thames River</s> → ${F('the River Thames')}</li><li><s>on the picture</s> → ${F('in the picture')}</li></ul>`,'Achtung: Diese Fehler machen Deutsche oft'),
ex:[
 det('Finde den Fehler.','On the tour we [made|took] lots of photos.','📸 Fotos <b>machen</b> = <b>take</b> photos.',{lv:2}),
 det('Finde den Fehler.','What are you going to do [in|at] the weekend?','🇬🇧 <b>at</b> the weekend.',{lv:2}),
 det('Finde den Fehler.','For my birthday I [became|got] a new phone.','⚠️ become = <b>werden</b>! bekommen = <b>get</b> (Vergangenheit: got).',{lv:2,must:true}),
 det('Finde den Fehler.','We took a boat trip on the [Thames River|River Thames].','🌊 <b>the River Thames</b>.',{lv:2}),
 det('Finde den Fehler.','Look! Lily and Ty are [on|in] the picture.','🖼️ auf dem Bild = <b>in</b> the picture.',{lv:3}),
 det('Finde die zwei Fehler.','Yesterday we [made|went] sightseeing and Ty [maked|took] photos of Tower Bridge.','go sightseeing → <b>went</b> sightseeing · take photos → <b>took</b> photos.',{lv:3}),
 mc('Was bedeutet <b>I become a teacher</b>?',['Ich werde Lehrer.','Ich bekomme einen Lehrer.','Ich bin Lehrer.','Ich hatte einen Lehrer.'],'⚠️ become = <b>werden</b>.',{lv:2}),
 W2('Ich bekomme ein Ticket.',['I get a ticket.','I’m getting a ticket.'],'bekommen = <b>get</b> (nicht become).',{lv:3}),
]},
/* 8 – Hören */
{id:'hoeren',kind:'Hören & Aussprache',icon:'🎧',title:'Hören & Aussprache',sub:'Wörter hören · Wetterbericht · Aussprache-Fallen',lv:2,
html:hoer(`<table class="t"><tr><th>Wort</th><th>So klingt es</th></tr><tr><td>${F('Thames')}</td><td>„Tems“ – das h hört man nicht</td></tr><tr><td>${F('Leicester Square')}</td><td>„Lester Square“</td></tr><tr><td>${F('Buckingham Palace')}</td><td>„Bucking-em“</td></tr><tr><td>${F('souvenir')}</td><td>„su-ve-NIER“</td></tr><tr><td>${F('weather')}</td><td>wie „whether“ – das th mit der Zunge zwischen den Zähnen</td></tr></table>`),
ex:[
 mc('Hör zu: Welches Wort hörst du?',['foggy','funny','fifty','forty'],'🌫️ foggy = neblig.',{au:'foggy',say:false,lv:1}),
 mc('Hör zu: Welches Wort hörst du?',['the River Thames','the Tower of London','the London Eye','Tower Bridge'],'🌊 the River Thames – „Tems“.',{au:'the River Thames',say:false,lv:1}),
 mc('Hör zu: Wie wird das Wetter morgen?',['sonnig und warm','regnerisch und kalt','neblig','windig und bewölkt'],'«Tomorrow it’s going to be sunny and warm.»',{au:'Tomorrow it’s going to be sunny and warm in London.',lv:1}),
 mc('Hör zu: Wo treffen sich die Freunde?',['am London Eye','an der Tower Bridge','im Hyde Park','am Bahnhof'],'«Let’s meet at the London Eye at ten o’clock.»',{au:[['Lily','Let’s meet at the London Eye at ten o’clock.']],lv:2}),
 gapw('Hör zu und schreibe das Wort.','It’s very {0} today.',[['windy']],'💨 windy.',{au:'It’s very windy today.',lv:2}),
 gapw('Hör zu und schreibe das Wort.','The tickets are very {0}.',[['expensive']],'💷 expensive = teuer.',{au:'The tickets are very expensive.',lv:2}),
 gapw('Hör zu und ergänze.','We took a {0} {1} on the river.',[['boat'],['trip']],'⛴️ a boat trip.',{au:'We took a boat trip on the river.',lv:2}),
]},
];
window.TEST_EX=[
 W2('Fotos machen',['take photos','to take photos','take pictures','to take pictures'],'take photos',{ref:'unterwegs',tag:'take photos',sec:'A'}),
 W2('am Wochenende (britisch)',['at the weekend'],'at the weekend',{ref:'zeit',tag:'at the weekend'}),
 W2('teuer',['expensive'],'expensive',{ref:'wetter'}),
 W2('die Themse',['the River Thames','the Thames','River Thames'],'the River Thames',{ref:'sights'}),
 W2('vor zwei Tagen',['two days ago'],'two days ago',{ref:'zeit'}),
 gap('Wähle das passende Wort.','I’m so {0}! Tomorrow we’re going to London.',[['excited','exciting','boring']],'Person fühlt → excited.',{ref:'wetter'}),
 gap('Wähle das passende Wort.','We have to {0} the bus at the next stop.',[['get off','get on','get out']],'aussteigen = get off.',{ref:'unterwegs'}),
 mt('Was gehört zusammen?',[['a souvenir','ein Andenken'],['a guide','ein Fremdenführer'],['foggy','neblig'],['famous','berühmt']],'souvenir · guide · foggy · famous',{ref:'wetter'}),
 det('Finde den Fehler.','I [became|got] a souvenir from my aunt.','bekommen = get → got.',{ref:'fehler'}),
 mc('Where does the King live?',['at Buckingham Palace','at City Hall','on Tower Bridge','in Hyde Park'],'Buckingham Palace',{ref:'sights'}),
];
window.TEST_EX.forEach(e=>{e.sec='A · Vocabulary';});
H.setRun({sights:4,unterwegs:5,zeit:4,wetter:4,buchstaben:3,spiel:1,fehler:3,hoeren:3},{test:[0,1]});
const MP=r=>[r[0],r[1].replace(/\s*\(.*\)$/,'')];
window.WGAMES=Object.assign(window.WGAMES||{},{
'mem-london':{type:'memory',ic:'🏰',t:'London-Memory',n:6,sub:'Finde die Paare: Sight ↔ Deutsch. Jede Runde andere Karten.',pairs:SIGHTS.map(r=>[r[0],r[2]+' '+r[1].replace(/\s*\(.*\)$/,'')]).concat(TRAVEL.slice(0,6).map(r=>[r[0],r[2]+' '+r[1].replace(/\s*\(.*\)$/,'')]))},
'mem-adj':{type:'memory',ic:'🌦️',t:'Wetter- & Adjektiv-Memory',n:6,pairs:WEATHER.map(r=>[r[0],r[2]+' '+r[1]]).concat(ADJ.slice(0,12).map(MP))},
'race-vok':{type:'race',ic:'⚡',t:'Vokabel-Rennen',secs:75,sub:'Deutsch → Englisch: Tippe so schnell wie möglich das richtige Wort.',q:'Wie heißt das auf Englisch?',items:[
 {p:'die U-Bahn',a:'the Underground',o:['the subway train','the metro']},{p:'Fotos machen',a:'take photos',o:['make photos','do photos'],why:'take photos!'},{p:'am Wochenende',a:'at the weekend',o:['in the weekend','on weekend']},
 {p:'teuer',a:'expensive',o:['cheap','exciting']},{p:'berühmt',a:'famous',o:['funny','foggy']},{p:'bekommen',a:'get',o:['become','give'],why:'become = werden'},{p:'neblig',a:'foggy',o:['windy','cloudy']},
 {p:'vor zwei Tagen',a:'two days ago',o:['before two days','two days before']},{p:'die Themse',a:'the River Thames',o:['the River Rhine','the River Seine']},{p:'aussteigen',a:'get off',o:['get on','get out of']},
 {p:'ein Stadtplan',a:'a map',o:['a card','a plan']},{p:'aufgeregt (vor Freude)',a:'excited',o:['exciting','nervous']},{p:'Sehenswürdigkeiten besichtigen',a:'go sightseeing',o:['make sightseeing','see sightseeing']},
 {p:'übermorgen',a:'the day after tomorrow',o:['tomorrow','the day before yesterday']},{p:'laut',a:'noisy',o:['quiet','busy']},{p:'ein Andenken',a:'a souvenir',o:['a present card','a ticket']},{p:'riesig',a:'huge',o:['high','tall']},{p:'langweilig',a:'boring',o:['tired','scared']}]}
});
H.setIntro({
_lesson:{t:'Wortschatz Unit 2',was:'Die Wörter, die du für Unit 2 brauchst: <b>London</b>, <b>unterwegs sein</b>, <b>Pläne</b>, <b>Wetter</b> und <b>Adjektive</b>.',warum:'Teil 1 der Arbeit ist <b>Vocabulary</b>. Viele Wörter brauchst du auch beim Schreiben („What are we going to do in London?“).',
 schritte:['Erklärkarte lesen und jedes Wort anhören 🔊','Übungen: zuordnen, auswählen, schreiben','Spiele: Memory & Vokabel-Rennen','Fehlerdetektiv: typisch deutsche Fehler'],
 bsp:[['We went up the London Eye.','Wir sind mit dem London Eye gefahren.','Ty',E('🎡')],['We’re going to take a boat trip on the River Thames.','Wir machen eine Bootsfahrt auf der Themse.','Lily',E('⛴️')],['It’s cold and foggy today.','Heute ist es kalt und neblig.','',E('🌫️')]],
 merk:'take photos · go sightseeing · at the weekend · the River Thames',
 fallen:[['make photos','take photos','📸 Fotos machen = take photos.'],['I became a present.','I got a present.','⚠️ become = werden.']]},
sights:{rule:'the London Eye · the Tower of London · the River Thames – aber Big Ben, Tower Bridge, Hyde Park, Buckingham Palace ohne the',t:'Sights in London',was:'Die berühmtesten Sehenswürdigkeiten Londons auf Englisch.',warum:'Die London-Tour aus der Unit führt genau dorthin.',
 schritte:[[E('🔊'),'Namen anhören'],[E('🖼️'),'Bild und Name verbinden'],[E('📝'),'mit oder ohne the?']],bsp:[['Tower Bridge goes over the River Thames.','Die Tower Bridge führt über die Themse.','',E('🌉')],['The King lives at Buckingham Palace.','Der König wohnt im Buckingham-Palast.','',E('👑')]],merk:'the River Thames (River vorne!)',fallen:[['the Thames River','the River Thames','River steht vorne.']]},
unterwegs:{rule:'the Underground (the Tube) · get on / get off · take photos · go sightseeing',t:'Unterwegs',was:'Wörter für Busfahren, U-Bahn, Wege und Tickets.',warum:'Auf einem London-Trip brauchst du sie ständig.',
 schritte:[[E('🚇'),'Verkehrsmittel'],[E('🗺️'),'Dinge für die Tour'],[E('↩️'),'Wege: turn left / right · go straight on']],bsp:[['Let’s take the Underground.','Lass uns mit der U-Bahn fahren.','Karam',E('🚇')],['We get off at the next stop.','Wir steigen an der nächsten Haltestelle aus.','Ryan',E('🚌')]],merk:'get on = einsteigen · get off = aussteigen',fallen:[['make photos','take photos','📸 take!']]},
zeit:{rule:'Vergangenheit: yesterday · last … · … ago — Zukunft: tomorrow · tonight · next … · at the weekend',t:'Zeitangaben',was:'Wörter, die sagen, <b>wann</b> etwas passiert.',warum:'Sie sind <b>Signalwörter</b> für die richtige Zeitform.',
 schritte:[[E('⏪'),'vorbei: yesterday, last week, two days ago'],[E('⏩'),'kommt noch: tomorrow, next week, at the weekend'],[E('🔢'),'Reihenfolge: first – then – after that – finally']],bsp:[['Two days ago we visited the Tower.','Vor zwei Tagen haben wir den Tower besucht.','Lily'],['At the weekend I’m going to meet Ty.','Am Wochenende treffe ich Ty.','Ruby']],merk:'… ago = vor … · at the weekend',fallen:[['before two days','two days ago','ago steht hinten.'],['in the weekend','at the weekend','🇬🇧 at.']]},
wetter:{rule:'sun → sunny · rain → rainy · cloud → cloudy · wind → windy · fog → foggy · excited (Person) ≠ exciting (Sache)',t:'Wetter & Adjektive',was:'Wetterwörter und Adjektive, mit denen du Orte und Gefühle beschreibst.',warum:'Du brauchst sie für Texte und für die Steigerung (Teil G3).',
 schritte:[[E('☀️'),'Nomen + y = Wetter-Adjektiv'],[E('🎨'),'Sachen beschreiben: famous, expensive, exciting'],[E('😬'),'Gefühle: nervous, excited, scared']],bsp:[['What’s the weather like? – It’s sunny.','Wie ist das Wetter? – Es ist sonnig.','',E('☀️')],['Ty is excited. The tour is exciting.','Ty ist aufgeregt. Die Tour ist spannend.','Ty']],merk:'excited = aufgeregt · exciting = spannend',fallen:[['I’m very exciting.','I’m very excited.','Gefühl → excited.']]},
buchstaben:{rule:'beautiful · Thames · souvenir · weather · Wednesday · interesting · expensive',t:'Richtig schreiben',was:'Wörter, die man oft falsch schreibt.',schritte:['Wort anschauen','Buchstaben ordnen','selbst schreiben'],merk:'beautiful: b-e-a-u'},
spiel:{rule:'Memory & Rennen – je 1–2 Minuten',t:'Spiele',was:'Drei Spiele zum Wiederholen.',schritte:['Start tippen','Paare finden / schnell antworten','Rekord knacken 🏆'],merk:'Kurze Runden, oft wiederholen!'},
fehler:{rule:'take photos · at the weekend · get (bekommen) ≠ become (werden) · the River Thames · in the picture',t:'Fehlerdetektiv',was:'Fehler, die Deutsche im Englischen oft machen.',schritte:['Satz lesen','falsches Wort antippen','prüfen'],merk:'become = werden!',fallen:[['I become a phone.','I get a phone.','⚠️ become = werden.']]},
hoeren:{rule:'Thames = „Tems“ · Leicester = „Lester“',t:'Hören & Aussprache',was:'Wörter und kurze Sätze hören und verstehen.',schritte:[[E('🔊'),'anhören'],[E('👂'),'verstehen'],[E('✍️'),'aufschreiben']],merk:'Erst ganz hören, dann antworten.'}
});
window.CT2&&window.CT2.fix();
