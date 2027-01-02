/* Der einmalige Reset vom November 2026 ist abgeschlossen.
   Beim Öffnen niemals Lernstände löschen oder zentrale Protokolle leeren.
   Alte Seiten erwarten weiterhin das Bereitschaftssignal für LOG und SYNC. */
(function () {
  'use strict';
  window.LP_RESET = {
    needed: false,
    pending: false,
    allowRemote: true,
    ready: Promise.resolve({ok: true, skipped: true, already: true})
  };
})();
