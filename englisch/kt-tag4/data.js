/* Klassenarbeit-Training: Tag 4 von 6 – komplette Klassenarbeit (Dez 2026); Aufgaben kommen aus shared/kt.js */
const {F,card,tip}=H;
const D=3;
window.LESSON={slug:'kt-tag4',title:'Tag 4 · Klassenarbeit',kicker:'Klassenarbeit-Training · Tag 4 von 6',fr:'Teil A–H · Punkte und Note',icon:'📝',color:'#15803d',testN:6,
 intro:'Das ist die <b>Klassenarbeit von Tag 4</b> (ca. 30–40 Minuten, alles in dieser App lösbar). Sie enthält alle wichtigen Themen: simple present, present progressive, simple past, going to, as … as / than und die Steigerung. Am Ende siehst du <b>Punkte und Note</b>. Vorher kannst du unten kurz die Themen wiederholen.<div class="toolbar center" style="margin-top:12px"><a class="btn green big" href="../training/#mini-kt-6-tage__kt-tag4">📝 Klassenarbeit Tag 4 starten</a></div>'};
window.CHAPTERS=KT.chapters(D);
window.TEST_EX=KT.day(D);
H.setRun({present:2,progressive:2,past:2,pastneg:2,goingto:2,asas:2,steigerung:2,mix:2},{});
H.setIntro(KT.intro(D,window.TEST_EX.length));
