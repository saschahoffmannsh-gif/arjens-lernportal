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
window.PACKAGES=[];
/* Stand auf null: keine Klassenarbeiten/Hausaufgaben in der Liste.
   Alte Pakete liegen weiter als Ordner (klassenarbeit-1, hausaufgabe-u2v3) und können hier wieder eingetragen werden. */
