/* ===================== PAKETE (Klassenarbeiten + Hausaufgaben) =====================
   EIN Eintrag pro Paket – alles Weitere (Fachseite, Listen, Paketseite, Zurück-Links, Badges) entsteht automatisch.
   Danach:  cd /workspace/francais/lektionen && node build.js   (erzeugt die Seite francais/<id>/)
   Felder:
     id        Ordnername unter francais/ (nur a-z 0-9 -, darf KEINE Lektion heißen)
     fach      'francais' (später auch andere Fächer)
     typ       'klassenarbeit' | 'hausaufgabe'
     titel     z. B. '1. Klassenarbeit'
     datum     'JJJJ-MM-TT' – Klassenarbeit: Termin · Hausaufgabe: Erstell-/Abgabedatum
     schwerpunkte  Chips in der Liste
     teile     [{t:'Überschrift', lektionen:['slug', …]}]   (Lektionsordner bleiben unter francais/<slug>/)
     probe     {typ:'gross'}  = große Probe-Klassenarbeit (training/#probe)
               {typ:'mini', n, ch:['kapitel-id', …], lbl:'…'} = nur Aufgaben aus diesen Kapiteln (optional)
               {typ:'mini', n:10} = Mini-Probearbeit aus den Aufgaben der Paket-Lektionen (training/#mini-<id>)
     spiele    true = Spiele-Kacheln zeigen
     vokspiele optional {t, href, slug, parts, titel, sub} = Vokabel-Spiele (Englisch-Spiel-Engine) als eigener Teil auf der Paketseite
     status    optional 'erledigt' (sonst automatisch: Datum vorbei → erledigt)
     checkliste / lernplan  optional (nur Anzeige auf der Paketseite) */
window.PACKAGES=[
 {id:'ferien-grammatik',fach:'francais',typ:'klassenarbeit',titel:'Ferienwiederholung · Unités 1–3',
  offen:'Zum Üben',teile:[],ferien:true,schwerpunkte:['Sich vorstellen','être & Pronomen','C’est / ce sont','Artikel & Mehrzahl','Familie & Schule','Besitz','-er-Verben']},
 {id:'wochenende-u1-3',fach:'francais',typ:'hausaufgabe',titel:'Wochenend-Training: Unité 1–3',datum:'2026-11-28',abgabe:'2026-11-30',
  schwerpunkte:['Sich vorstellen & Dialoge','être · il / elle / ils / elles · vous','c’est / ce sont','le, la, l’, les · Singular / Plural','mon / ma / mes · ton · son','Familie & Schule','Mini-Spiele'],
  teile:[{t:'Teil 1 · Samstag – Kennenlernen, être & Pronomen',lektionen:['kennenlernen','etre-pronoms','artikel-plural']},
         {t:'Teil 2 · Sonntag – Familie & Possessivbegleiter',lektionen:['famille','possessifs']},
         {t:'Teil 3 · Zum Schluss – Wie in der Arbeit',lektionen:['ka-format']}],
  probe:{typ:'mini',n:24,ch:['test'],lbl:'Abschlusstest über alle 6 Lektionen – Aufgaben auf Arbeits-Niveau'},
  checkliste:[['kennenlernen','Sich vorstellen: Je m’appelle … · Je suis de Kaiserslautern · Je suis nouveau · Ce sont les surveillants'],['etre-pronoms','être + Pronomen: elles für Mädchen/Frauen, vous für ihr/Sie, c’est / ce sont'],['artikel-plural','le, la, l’, les · Plural · Singular wie in der Arbeit'],['famille','Familien- und Schulwörter mit Artikel (Memory & Stammbaum)'],['possessifs','mon/ma/mes · ton/ta/tes · son/sa/ses – mon arrière-grand-mère!'],['ka-format','Gemischte Aufgaben wie in der Arbeit'],['mini','Abschlusstest: mindestens 80 %']],
  lernplan:[['Sa vormittags','Kennenlernen & Dialoge (inkl. Chat mit Yann)','kennenlernen'],['Sa nachmittags','être, Pronomen & c’est / ce sont – dann Artikel & Plural','etre-pronoms'],['So vormittags','Wortschatz Familie & Schule (Memory, Stammbaum) – dann mon / ma / mes','famille'],['So nachmittags','Wie in der Arbeit – danach der Abschlusstest 🏁','ka-format'],['So abends','📝 Abschlusstest (alle Lektionen) – Ziel: 80 %','training/#mini-wochenende-u1-3']]}
];
/* 28.11.2026: Wochenend-Training Unité 1–3 eingetragen (davor: Stand auf null).
   Alte Pakete liegen weiter als Ordner (klassenarbeit-1, hausaufgabe-u2v3) und können hier wieder eingetragen werden. */
