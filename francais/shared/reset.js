/* ===================== EINMALIGER STAND-RESET (2026-11-25) =====================
   Listen wurden geleert; Fortschritt soll auf allen Geräten einmal auf null.
   Wenn localStorage.lp_reset_v < '2026-11-25':
     1) zentrale textdb-Dokumente auf den leeren App-Stand setzen,
     2) portal-eigene localStorage-Schlüssel löschen,
     3) Markierung setzen – danach kein erneutes Wischen.
   Lokal wird sofort geleert, damit log.js keine alten Ereignisse zurücksendet.
   SYNC/LOG warten auf LP_RESET.ready und laden Remote erst, wenn textdb leer ist
   (oder localhost ohne Test-Speicher – dort wird textdb nicht angefasst).
   Gelöschte Schlüssel (nur die der App):
     fr_lekt_*_v1 / fr_lekt_*_v2, fr_lekt_*_v1_w_* (eigene Texte),
     fr_log_<slug>, fr_log_dev, fr_log_unsent_*, fr_log_last_*, fr_log_snap_*,
     fr_sync_v1, fr_train_remote_v1, fr_train_remote_v1_*,
     fr_ka_check_v1, fr_check_*, fr_probe_used, fr_probe_track, fr_fake_now,
     fr_kiste_v1 (Altlast), en_sync_v1, en_sync_v1_*, en_intro_v1.
   Unangetastet: lp_reset_v, fr_log_base, fr_sync_base (Test-Speicher). */
(function(){
'use strict';
const W=window;
const MARKER='lp_reset_v';
const VERSION='2026-11-25';
const API='https://textdb.dev/api/data/';
const PROD='arjen-lp-9560e7fda1664155a552';
const KEEP={fr_log_base:1,fr_sync_base:1,lp_reset_v:1};
const SLUGS=['etre','artikel-bestimmt','artikel-unbestimmt','verben-er','texte','ecouter','unite2-volet3','training','en-going-to','en-wortstellung','en-originale','en-training','en-vokabeln-unit-1','fr-vokabeln-u2v3'];
const portalKey=k=>!!k&&!KEEP[k]&&(k.indexOf('fr_')===0||k.indexOf('en_sync_v1')===0||k==='en_intro_v1');
const getRaw=k=>{try{return localStorage.getItem(k);}catch(e){return null;}};
const setRaw=(k,v)=>{try{localStorage.setItem(k,v);return true;}catch(e){return false;}};
const getJSON=(k,d)=>{try{const v=JSON.parse(getRaw(k)||'null');return v==null?d:v;}catch(e){return d;}};
function listKeys(){const out=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k)out.push(k);}}catch(e){}return out;}
function wipe(){let n=0;listKeys().forEach(k=>{if(!portalKey(k))return;try{localStorage.removeItem(k);n++;}catch(e){}});return n;}
const emptyDoc=slug=>({v:1,who:'Arjen',lesson:slug,updated:new Date().toISOString(),n:0,events:[]});
const local=/^(localhost|127\.0\.0\.1|0\.0\.0\.0|)$/.test(location.hostname);
const override=getJSON('fr_log_base',null)||getJSON('fr_sync_base',null);
const BASE=override||(local?null:PROD);
async function clearRemote(base){
 if(!base)return {ok:true,skipped:true,results:[]};
 const url=s=>API+base+'-'+s;
 const results=[];
 for(const s of SLUGS){
  try{
   const body=JSON.stringify(emptyDoc(s));
   const p=await fetch(url(s),{method:'POST',headers:{'Content-Type':'application/json'},body,cache:'no-store'});
   if(!p.ok)throw new Error('POST '+p.status);
   const g=await fetch(url(s),{cache:'no-store'});
   if(!g.ok)throw new Error('GET '+g.status);
   const t=await g.text();
   let n=0;if(t.trim()){const d=JSON.parse(t);n=Array.isArray(d&&d.events)?d.events.length:NaN;}
   if(n)throw new Error('not empty '+s+' n='+n);
   results.push({s,ok:true,n:0});
  }catch(e){results.push({s,ok:false,err:String(e&&e.message||e)});}
 }
 return {ok:results.every(r=>r.ok),results};
}
const cur=getRaw(MARKER)||'';
const needed=cur<VERSION;
let settle;
const ready=needed?new Promise(res=>{settle=res;}):Promise.resolve({ok:true,already:true});
W.LP_RESET={marker:MARKER,version:VERSION,needed,pending:needed,allowRemote:!needed,ready,portalKey,wipe,slugs:SLUGS,base:BASE};
if(!needed)return;
/* Sofort lokal wischen, bevor log.js/engine.js starten und alte Logs senden oder anzeigen. */
const wiped=wipe();
W.LP_RESET.wiped=wiped;
(async()=>{
 let remote={ok:true,skipped:!BASE};
 if(BASE){
  for(let i=0;i<3;i++){remote=await clearRemote(BASE);if(remote.ok)break;await new Promise(r=>setTimeout(r,500*Math.pow(2,i)));}
 }
 W.LP_RESET.remote=remote;
 W.LP_RESET.pending=false;
 if(remote.ok){setRaw(MARKER,VERSION);W.LP_RESET.needed=false;W.LP_RESET.allowRemote=true;}
 else{/* textdb nicht leer: Markierung nicht setzen, Remote nicht laden/senden (sonst käme der alte Stand zurück). */W.LP_RESET.needed=false;W.LP_RESET.allowRemote=false;}
 if(settle)settle(remote);
})();
})();
