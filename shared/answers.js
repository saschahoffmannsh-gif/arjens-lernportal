/* Gemeinsame Bewertung von Texteingaben. In Rechenaufgaben bleiben Zahlen und Rechenzeichen unangetastet. */
(function(W) {
'use strict';
const fold = value => String(value ?? '').toLowerCase().normalize('NFD')
  .replace(/\p{M}/gu,'').replace(/œ/g,'oe').replace(/æ/g,'ae').replace(/ß/g,'ss');
const clean = value => fold(value).replace(/['’‘ʼ`´]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const compact = value => clean(value).replace(/ /g,'');
const german = value => clean(value).replace(/([aou])e/g,'$1');

// Bekannte Alternativen sind keine Tippfehler, auch wenn sie nur ein Buchstabe trennt.
const known = new Set((
  'je tu il elle on nous vous ils elles mon ton son ma ta sa mes tes ses notre votre leur leurs '+
  'le la les un une des du de et est es etre suis sont sommes etes ne pas oui non ou au en a dans sur sous '+
  'ami amie amis amies pere mere frere soeur cousin cousine nouveau nouvelle nouveaux nouvelles '+
  'i you he she it we they his her him my your our their its this that there these those them '+
  'am is are was were be been do does did have had has can will must may could would should '+
  'not no yes dont doesnt didnt isnt arent wasnt werent cant wont hasnt havent couldnt wouldnt '+
  'as than then more most less least good better best bad worse worst where when what who why how '+
  'here now new go goes went make made ride rode write wrote take took give gave come came drink drank '+
  'mother father sister brother girl boy left right before after always never one two three four five six seven eight nine ten'
).split(' '));
function learn(values) {
  for (const value of values) {
    if (typeof value !== 'string') continue;
    for (const token of clean(value).split(' ')) if (token) known.add(token);
  }
}

// Begrenzte Editierdistanz mit vertauschten Nachbarbuchstaben, pro Wort.
function near(a,b,limit) {
  if (a===b) return true;
  if (!limit || Math.abs(a.length-b.length)>limit || /\d/.test(a+b)) return false;
  let older, prev=Array.from({length:b.length+1},(_,j)=>j);
  for (let i=1;i<=a.length;i++) {
    const row=[i];
    let best=i;
    for (let j=1;j<=b.length;j++) {
      let d=Math.min(prev[j]+1,row[j-1]+1,prev[j-1]+Number(a[i-1]!==b[j-1]));
      if (i>1 && j>1 && a[i-1]===b[j-2] && a[i-2]===b[j-1]) d=Math.min(d,older[j-2]+1);
      row.push(d);
      best=Math.min(best,d);
    }
    if (best>limit) return false;
    older=prev;
    prev=row;
  }
  return prev[b.length]<=limit;
}
function sameWord(a,b) {
  if (a===b) return true;
  if (!a || !b || known.has(a) || Math.min(a.length,b.length)<3) return false;
  // Zahl, Person und Zeitform bleiben Lernziele, z. B. joue/joues, play/played.
  const short=a.length<b.length?a:b, long=a.length<b.length?b:a;
  if (long.startsWith(short) && /^(s|es|ed|d|r|er|st|est|nt|ent|z|x)$/.test(long.slice(short.length))) return false;
  if (a.slice(0,-1)===b.slice(0,-1) && /^[srzd]{2}$/.test(a.at(-1)+b.at(-1))) return false;
  if (/^[ljmtsdc][aeiouh]/.test(long) && long.slice(1)===short) return false;
  if (/^(?:l?ami|l?amie|l?amis|l?amies)$/.test(a) && /^(?:l?ami|l?amie|l?amis|l?amies)$/.test(b)) return false;
  if (/(?:ent|ont)$/.test(a) && a.replace(/ont$/,'ent')===b.replace(/ont$/,'ent')) return false;
  if (short.length===3 && long.length===3 && [...a].sort().join('')!==[...b].sort().join('')) return false;
  return near(a,b,short.length>=8?2:1);
}
function tokens(value) {
  return clean(value).replace(/\b([ljmtscd]|qu) (?=[aeiouh])/g,'$1').split(' ');
}
function similar(value,answer) {
  const given=tokens(value), target=tokens(answer);
  return given.length===target.length && target.every((word,i)=>sameWord(given[i],word));
}
// Immer zuerst alle exakten Varianten prüfen, auch bei Wortkästen mit mehreren Lösungen.
function match(value,answers,typos=true) {
  const key=compact(value);
  if (!key) return -1;
  const i=answers.findIndex(answer=>compact(answer)===key);
  return i>=0 || !typos ? i : answers.findIndex(answer=>similar(value,answer));
}
// Für den freiwilligen Schreib-Check die ausgelassenen Apostrophe mitlesen.
const english=value=>value.replace(/\bim\b/gi,'I am').replace(/\b(we|you|they)re(?= (?:not )?going to\b)/gi,'$1 are')
 .replace(/\b(he|she|it)s(?= (?:not )?going to\b)/gi,'$1 is')
 .replace(/\b(is|are|was|were)nt\b/gi,'$1 not');
W.LPAnswers={clean,compact,german,learn,near,sameWord,match,english};
})(window);
