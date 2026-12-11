/* Lückentext-Training: Tag 3 von 3 – Mehrfach-Lücken-Aufgaben zu allen Klassenarbeits-Themen (Dez 2026); Aufgaben kommen aus shared/lt.js */
const D=2;
window.LESSON={slug:'lt-tag3',title:'Tag 3 · Lückentexte',kicker:'Lückentext-Training · Tag 3 von 3',fr:'Teil A–H · Punkte pro Lücke · Note',icon:'✍️',color:'#c2410c',testN:6,
 intro:'Das ist das <b>Lückentext-Training von Tag 3</b> (ca. 40–45 Minuten, alles in dieser App lösbar): kurze Texte und Gespräche mit mehreren Lücken zu <b>allen Themen der Klassenarbeit</b>. Du erkennst die Zeit, bildest die Verbform und schreibst bei Fragen auch die passende Kurzantwort. Am Ende siehst du <b>Punkte, Prozent und Note</b>. Vorher kannst du unten kurz die Regeln wiederholen.<div class="toolbar center" style="margin-top:12px"><a class="btn green big" href="../training/#mini-lt-3-tage__lt-tag3">✍️ Lückentext-Arbeit Tag 3 starten</a></div>'};
window.CHAPTERS=LT.chapters(D);
window.TEST_EX=LT.day(D);
window.CT2&&window.CT2.fix();
H.setRun({present:2,progressive:2,past:2,pastneg:2,goingto:2,asas:2,steigerung:2,mix:2},{});
H.setIntro(LT.intro(D,window.TEST_EX.length,window.TEST_EX.reduce((a,e)=>a+e.ans.length,0)));
