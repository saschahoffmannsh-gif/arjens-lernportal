/* ===================== ENGLISCH-PAKETE (Grammatik-Lektionen mit der gemeinsamen Lern-Engine) =====================
   EIN Eintrag pro Paket. Danach: cd /workspace/englisch && node gram_build.js  (Seiten, Training, Lektions-Liste)
   abgabe: Hausaufgaben gelten erst NACH dem Abgabetag als erledigt. */
window.PACKAGES=(window.PACKAGES||[]).concat([
{id:'class-test-2',fach:'englisch',typ:'hausaufgabe',titel:'Class Test 2: Unit 2',datum:'2026-11-29',offen:'bis zur Class Test 2',
 schwerpunkte:['Vocabulary: London & Pläne','simple past · was / were · didn’t','Fragen mit did · Fragewörter · who / what','simple present · present progressive','going to future','Steigerung: -er / -est · more / most · as … as · than','Reading & Listening','Writing: What are we going to do …?','Mini-Spiele'],
 teile:[{t:'Teil 1 · Vocabulary – Wortschatz zum Thema Unit 2',lektionen:['ct2-vokabeln']},
  {t:'Teil 2 · Grammar G1 + G2 – die Zeiten',lektionen:['ct2-past','ct2-past-fragen','ct2-zeiten']},
  {t:'Teil 3 · Grammar G3 – Steigerung der Adjektive',lektionen:['ct2-adjektive']},
  {t:'Teil 4 · Reading & Listening',lektionen:['ct2-lesen-hoeren']},
  {t:'Teil 5 · Writing – und dann die Probearbeit',lektionen:['ct2-schreiben']}],
 probe:{typ:'mini',n:30,ch:['test'],min:45,sec:true,per:{'ct2-vokabeln':6,'ct2-past':4,'ct2-past-fragen':4,'ct2-zeiten':4,'ct2-adjektive':4,'ct2-lesen-hoeren':4,'ct2-schreiben':4},lbl:'Probearbeit im Aufbau der Class Test 2: A Vocabulary · B Grammar · C Reading & Listening · D Writing'},
 checkliste:[['ct2-vokabeln','Wortschatz Unit 2: London, unterwegs, Pläne, Wetter & Adjektive (take photos, at the weekend)'],['ct2-past','simple past: -ed (planned, tried, liked), unregelmäßige Verben, was / were, didn’t + Grundform'],['ct2-past-fragen','Fragen: Did you go …? · Kurzantworten · Fragewörter · Who told …? (ohne did) · Who did Ty talk to?'],['ct2-zeiten','simple present · present progressive · simple past · going to – Signalwörter'],['ct2-adjektive','Steigerung: bigger, easier, more famous, better / best, as … as, than ≠ then'],['ct2-lesen-hoeren','Lesetexte und Hörtexte: true / false / not in the text, Fragen beantworten'],['ct2-schreiben','Schreiben: What are we / they going to do …? What am I going to do …?'],['mini','Probearbeit: mindestens 80 %']],
 lernplan:[['Block 1 (ca. 40 Min.)','Wortschatz Unit 2 mit Memory & Vokabel-Rennen','ct2-vokabeln'],['Block 2 (ca. 40 Min.)','simple past: Aussagen & Verneinung (Verben-Memory, Verben-Blitz)','ct2-past'],['Block 3 (ca. 40 Min.)','simple past: Fragen, Kurzantworten, Fragewörter','ct2-past-fragen'],['Block 4 (ca. 45 Min.)','Zeiten-Mix: present, progressive, past, going to (Zeiten-Sortieren)','ct2-zeiten'],['Block 5 (ca. 40 Min.)','Steigerung der Adjektive (Steigerungs-Duell)','ct2-adjektive'],['Block 6 (ca. 35 Min.)','Reading & Listening','ct2-lesen-hoeren'],['Block 7 (ca. 35 Min.)','Writing: eigene Texte mit going to','ct2-schreiben'],['Zum Schluss (45 Min.)','📝 Probearbeit wie die Class Test 2 – Ziel: 80 %','training/#mini-class-test-2']]}

,{id:'check-going-to-steigerung',fach:'englisch',typ:'hausaufgabe',titel:'Check: going to & Steigerung (Heft 1.12.)',datum:'2026-12-01',offen:'zum Abfragen · Heft 1.12.',
 schwerpunkte:['going to: am / is / are + going to + Grundform','Frage und Kurzantwort (Yes, I am. / No, she isn’t.)','Steigerung: -er / -est · more / the most','unregelmäßig: good / better / the best · bad / worse / the worst'],
 teile:[{t:'Check nach dem Heftaufschrieb vom 1.12.',lektionen:['check-going-to-steigerung']}]}
]);
/* Stand auf null (25.11.): alte Pakete (z. B. hausaufgabe-going-to) nicht in der Liste.
   29.11.2026: Class Test 2 eingetragen (Fälligkeit offen: offen:'bis zur Class Test 2' – pkg.js zählt es nie automatisch als erledigt). */
