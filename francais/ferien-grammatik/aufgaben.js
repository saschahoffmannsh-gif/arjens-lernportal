/* Ferienwiederholung · Unités 1–3
   Grundlage: TEST_EX der sechs Lektionen in wochenende-u1-3 und die
   Verbformen und Anrede aus der früheren Hausaufgabe unite2-volet3.
   Jede Zeile ist genau eine Aufgabe, mit einer einzigen Eingabe. */
(function(W) {
'use strict';
const q=(tip,task,answer,why,wrong=[])=>({
  tip,task,answers:answer.split(';'),why,wrong
});
const sets = str => str.trim().split(/\n\s*\n/).map(day=>day.trim().split('\n').map(line=>{
  const [tip,task,answer,why,wrong]=line.trim().split('|');
  return q(tip,task,answer,why,wrong ? wrong.split(';') : []);
}));
const opening=sets(`
Du stellst dich vor. Was passt?|Salut ! Je ___ Léa.|m’appelle|Wenn du deinen eigenen Namen sagst, gehören je und m’ zusammen.|t’appelles;s’appelle
Du fragst Yann nach seinem Namen.|Et toi, comment tu ___ ?|t’appelles|Zu tu gehört t’ und die Endung -es. Das s am Schluss gehört zur Form für tu.
Du nennst deine Heimatstadt. Welches Wort fehlt?|Je suis ___ Kaiserslautern.|de|Für die Herkunft steht de vor der Stadt. Für die Klasse brauchst du en.
Sag mit „je suis“, in welche Klasse du gehst.|Ich bin in der 6A.|Je suis en sixième A.;Je suis en 6e A.;Je suis en 6A.;Je suis en 6ème A.|Für die Klasse sagst du en sixième. Danach kommt der Buchstabe.

Léa trifft eine Lehrerin. Ergänze die höfliche Anrede.|Bonjour, Madame. ___ êtes la prof de français ?|Vous|Wenn du eine Erwachsene siezt, nimmst du vous, auch für eine einzelne Person.|Tu;Elle
Die Lehrerin duzt Léa. Ergänze „bist“.|Et toi, tu ___ en sixième B ?|es|Die Lehrerin redet Léa mit tu an. Dazu gehört es.
Antworte als Léa. Setze „neu“ ein.|Oui, je suis ___.|nouvelle|Hier spricht ein Mädchen. Deshalb passt die weibliche Form nouvelle.
Frage einen Mitschüler in einem kurzen Satz mit „tu“.|Bist du neu? (Du fragst einen Jungen.)|Tu es nouveau ?;Est-ce que tu es nouveau ?;Es-tu nouveau ?|Tu es heißt „du bist“. Bei einem Jungen nimmst du nouveau.

Du sprichst über eine Freundin. Was fehlt?|Ma copine ___ Inès.|s’appelle|Die Freundin ist hier „sie“. Deshalb heißt es elle s’appelle.|m’appelle;t’appelles
Frage, wie der Bruder deines Freundes heißt.|Comment ___ ton frère ?|s’appelle|Auch wenn ton frère hinten steht, ist er die Person, um die es geht: il s’appelle.
Frag ein Kind mit „comment“ nach seinem Namen. Du sagst „du“.|Wie heißt du?|Comment tu t’appelles ?;Tu t’appelles comment ?;Comment t’appelles-tu ?;Comment est-ce que tu t’appelles ?|Tu und t’ gehören zusammen. Comment kann vorne oder hinten stehen.
Antworte in einem ganzen Satz mit „je“.|Wie heißt du? Du bist Noé.|Je m’appelle Noé.;Moi, je m’appelle Noé.|Du antwortest über dich. Aus tu t’appelles wird je m’appelle.

Du sagst, in welche Klasse ihr geht.|Nous sommes ___ sixième D.|en|Vor sixième steht hier en. De steht bei der Herkunft.|de;dans la
Du fragst eine Freundin nach ihrer Herkunft.|Tu es ___ Lyon ?|de|Die Stadt sagt hier, woher sie kommt, nicht, wo sie gerade ist.
Antworte für die ganze Gruppe. Benutze „nous sommes“.|Wir kommen aus Berlin.|Nous sommes de Berlin.|Wir sind heißt nous sommes. De vor dem Ort zeigt die Herkunft.
Frage höflich mit „vous êtes“.|Kommen Sie aus Paris?|Vous êtes de Paris ?;Est-ce que vous êtes de Paris ?;Êtes-vous de Paris ?|Auch beim Siezen einer einzigen Person brauchst du die Form êtes.

Ein Junge ist neu. Was passt?|Yann : « Oui, je suis ___ ! »|nouveau|Bei je hängt die Form davon ab, wer spricht. Hier ist es Yann.|nouvelle;nouvelles
Jetzt antwortet ein Mädchen. Ergänze „neu“.|Nora : « Je suis ___ aussi. »|nouvelle|Nora redet über sich. Auch mit je bleibt die Form für ein Mädchen nouvelle.
Berichtige den ganzen Satz. Die neue Schülerin heißt Flore.|Flore est nouveau.|Flore est nouvelle.|Zu Flore passt die weibliche Form. Das Verb bleibt est.
Schreibe als Mädchen mit „je suis“.|Ja, ich bin neu.|Oui, je suis nouvelle.|In der Antwort wechselt tu zu je. Die sprechende Person ist ein Mädchen.

Du bittest einen Freund um ein Buch. Was passt?|Le livre, s’il ___ plaît !|te|Einen Freund duzt du. Bei der Bitte heißt es dann s’il te plaît.|vous;tu
Du bittest deine Lehrerin um ein Buch. Ergänze nur die Lücke.|Le livre, s’il ___ plaît !|vous|Beim Siezen verwendest du vous, auch in der Bitte.
Jetzt sprichst du zwei Freunde an. Schreibe die ganze Bitte nach dem Komma.|Une partie de cartes, ___ !|s’il vous plaît|Auch wenn du beide einzeln duzt: Zu mehreren sagst du vous.
Schreib die Frage mit „vous“ statt „tu“ für mehrere Kinder neu.|Tu es en sixième C ?|Vous êtes en sixième C ?;Êtes-vous en sixième C ?;Est-ce que vous êtes en sixième C ?;Vous êtes en 6e C ?;Vous êtes en 6C ?|Aus tu es wird vous êtes. Die Klasse bleibt dieselbe.

Die Pause beginnt. Ergänze „Es ist“.|Oh, ___ la récré !|c’est|Du benennst eine Sache: die Pause. Dafür brauchst du c’est.|ce sont;elle est
Du fragst nach dem Mädchen neben Clara. Ergänze „wer ist das?“.|Et la fille avec Clara, ___ ?|c’est qui;qui est-ce|Du fragst, wer die Person ist. Mit c’est qui fragst du nicht nach ihrem Namen allein.
Du erklärst, wer das Mädchen ist. Ergänze „die Freundin“ mit Artikel. Wort: amie.|C’est ___ de Clara.|l’amie|Amie beginnt mit einem Vokal. Aus la wird l’, das weibliche e bleibt.
Schreibe mit „elle“ und „dans“. Wort: cour.|Sie ist auf dem Schulhof. (eine Freundin)|Elle est dans la cour.|Du weißt schon, wer sie ist. Jetzt sagst du mit elle est, wo sie ist.

Dein Freund zeigt ein Gruppenfoto. Wähle die Frage zu mehreren Personen.|___ les élèves de la sixième A ?|Ce sont|Vor der Mehrzahl les élèves stellst du die Gruppe in der Schriftsprache mit ce sont vor.|C’est;Il est
Ihr antwortet zu zweit. Ergänze „wir sind“.|Oui, ___ en sixième A.|nous sommes;on est|Für „wir“ nimmst du nous sommes. Beim Sprechen hörst du auch on est.
Frage eine Lehrerin mit „comment“ und „vous“ nach ihrem Namen.|Wie heißen Sie?|Comment vous appelez-vous ?;Vous vous appelez comment ?;Comment vous vous appelez ?;Comment est-ce que vous vous appelez ?|Ein vous bedeutet „Sie“, das andere gehört zu „sich nennen“. Bei der Umstellung steht eines hinter dem Verb.
Stelle deinen Freund mit „il“ vor. Verwende s’appeler.|Er heißt Lucas.|Il s’appelle Lucas.|Du sprichst über ihn und nicht mit ihm. Darum heißt es il s’appelle.

Du sprichst eine neue Schülerin an.|Salut, Zoé ! Tu es ___ ?|nouvelle|Du redest mit Zoé. Die Form richtet sich nach ihr, nicht nach dir.|nouveau;nouvelles
Frage zwei Kinder mit „vous“ nach ihrer Herkunft. Nutze être.|Kommt ihr aus Lyon?|Vous êtes de Lyon ?;Est-ce que vous êtes de Lyon ?;Êtes-vous de Lyon ?|Ihr heißt vous, das Verb ist êtes. Die Herkunft braucht de.
Verbessere den Satz über Léa. Nur die Form von „heißen“ ist falsch.|Elle t’appelles Léa.|Elle s’appelle Léa.|Wer heißt Léa? Sie. Also müssen s’ und appelle zur dritten Person passen.
Schreibe mit „nous“ und „en“.|Wir sind in der 6B.|Nous sommes en sixième B.;Nous sommes en 6e B.;Nous sommes en 6B.;Nous sommes en 6ème B.|Nous braucht sommes. Vor der Klasse steht en, nicht de.
`);

// Person, Form von être und Kontext. Erst erkennen, dann selbst umformen.
const people = {
  Je:['suis','Ich spreche über mich.'], Tu:['es','Du redest jemanden mit „du“ an.'],
  Il:['est','Ein Junge oder Mann wird durch il ersetzt.'], Elle:['est','Für ein Mädchen oder eine Frau steht elle.'],
  Nous:['sommes','Wenn ich selbst zur Gruppe gehöre, sage ich nous.'],
  Vous:['êtes','Wenn du mehrere ansprichst oder jemanden siezt, brauchst du vous.'],
  Ils:['sont','Bei mehreren Jungen oder einer gemischten Gruppe heißt es ils.'],
  Elles:['sont','Geht es nur um mehrere Mädchen oder Frauen, heißt es elles.']
};
const who = [
  ['Je|de Lyon','Léa|Elle|dans la cour','Nora et Jade|Elles|en sixième A','Yann et moi|Nous|à Paris'],
  ['Vous|de Berlin','Tom et Mia|Ils|à la maison','Noah|Il|dans la classe','Léa et Zoé|Elles|à Lyon'],
  ['Tu|en sixième D','Ma sœur|Elle|à la maison','Mon père et moi|Nous|dans la cour','Hugo et toi|Vous|en sixième B'],
  ['Elles|de Paris','Les garçons|Ils|dans la cour','Ta cousine|Elle|avec Nora','Mon frère et ma sœur|Ils|au collège'],
  ['Nous|à la maison','Les surveillantes|Elles|au collège','Léo et toi|Vous|de Berlin','Monsieur Martel|Il|dans la classe'],
  ['Elle|en sixième B','Ton frère|Il|avec Yann','Ma tante et ma mère|Elles|à Nice','Jade et moi|Nous|dans la classe'],
  ['Ils|au collège','Les filles|Elles|avec la prof','Ton oncle et ta tante|Ils|chez Clara','Léa et toi|Vous|dans la cour'],
  ['Il|avec son père','Mes grands-parents|Ils|chez nous','La professeure|Elle|avec ses élèves','Les sœurs de Léo|Elles|en sixième C'],
  ['Vous|dans la cour','Ma sœur et moi|Nous|à Nice','Les copines de Jade|Elles|chez Léa','Léa et son frère|Ils|à la maison']
];
function pronouns(d){
 return who[d].map((row,i)=>{
  const words=row.split('|'), rest=words.pop(), p=words.pop(), name=words[0], [verb,why]=people[p];
  const rule=why+' Die passende Form ist „'+p.toLowerCase()+' '+verb+'“.';
  if(i===0)return q('Welche Form von être passt?',p+' ___ '+rest+'.',verb,rule,['suis','es','est','sommes','êtes','sont'].filter(x=>x!==verb));
  const tail=rest+'.';
  if(i===1)return q('Ersetze „'+name+'“ durch ein Pronomen.', '___ '+verb+' '+tail,p,rule);
  if(i===2)return q('Ersetze „'+name+'“ durch ein Pronomen und ergänze être.', '___ '+tail,p+' '+verb+(p==='Nous'?';On est':''),rule+(p==='Nous'?' Im Gespräch geht auch on est.':''));
  return q('Ersetze „'+name+'“ durch ein Pronomen. Schreibe den ganzen Satz.',name+' '+verb+' '+tail,p+' '+verb+' '+tail+(p==='Nous'?';On est '+tail:''),rule+' Der Rest bleibt gleich.');
 });
}

const present = sets(`
Stelle eine Person vor.|___ ma copine Jade.|C’est|Du sagst, wer das ist. Vor ma copine steht c’est.|Ce sont;Elle est
Stelle mehrere Personen mit „Das sind“ vor.|___ mes amis.|Ce sont|Mes amis sind mehrere Personen. In der Schriftsprache nimmst du ce sont.
Wo ist Jade? Ergänze „Sie ist“.|___ dans la cour.|Elle est|Jade ist schon bekannt. Für ihren Aufenthaltsort brauchst du elle est.
Mach daraus einen Satz über mehrere Jungen. Behalte den bestimmten Artikel.|C’est le garçon.|Ce sont les garçons.|Ändere beides: c’est wird ce sont, le garçon wird les garçons.

Du zeigst auf zwei Lehrer. Sage „Das sind“ in der Schriftsprache.|___ les professeurs.|Ce sont|Du stellst mehrere vor. Das erkennst du hier an les.|C’est;Il est
Ergänze „Das ist“.|___ l’amie de Nora.|C’est|L’amie meint eine Freundin. L’ kann auch vor einem weiblichen Wort stehen.
Ergänze „Sie sind“. Es geht um zwei Lehrerinnen.|___ dans la classe.|Elles sont|Zwei Frauen: elles. Für mehrere Personen steht sont.
Forme den Satz in die Einzahl um.|Ce sont les élèves.|C’est l’élève.|Aus ce sont wird c’est. Vor dem Vokal é heißt es l’élève.

Ein Mädchen ist neu. Ergänze den Satz über sie.|___ nouvelle.|Elle est|Hier beschreibst du das Mädchen. Vor dem Eigenschaftswort passt elle est.|Elle sont;Ce sont
Du zeigst auf deinen Opa. Ergänze „Das ist“.|___ mon grand-père.|C’est|Du stellst eine Person mit einem Begleiter und einem Nomen vor.
Stelle deine Großeltern vor. Ergänze „Das sind“.|___ mes grands-parents.|Ce sont|Mes grands-parents ist Mehrzahl. Schon der Begleiter mes zeigt dir das.
Forme in die Mehrzahl um. Es bleiben Freundinnen.|C’est l’amie de Flore.|Ce sont les amies de Flore.|L’amie wird les amies. Das e bleibt, dann kommt das s dazu.

Du zeigst, wer gerade ankommt. Es sind mehrere.|___ les surveillantes.|Ce sont|Das Nomen steht in der Mehrzahl. Stelle die Gruppe mit ce sont vor.|C’est;Il est
Du beschreibst zwei Aufseherinnen. Ergänze „Sie sind“.|___ dans la cour.|Elles sont|Die Gruppe besteht nur aus Frauen. Daher brauchst du elles sont.
Du zeigst auf einen Freund. Ergänze „Das ist“.|___ l’ami de Paul.|C’est|L’ami ist eine Person. Darum steht hier c’est.
Forme in die Einzahl um. Es bleibt ein männlicher Freund.|Ce sont les amis de Léo.|C’est l’ami de Léo.|L’ statt les vor ami, kein Mehrzahl-s und c’est statt ce sont.

Es geht um zwei Mädchen. Beschreibe sie als neu.|Elles sont ___.|nouvelles|Nouvelle passt zu einem Mädchen. Mehrere Mädchen brauchen noch ein s.|nouvelle;nouveaux
Du zeigst auf eine Schulklasse. Ergänze „Das ist“.|___ la classe de Noé.|C’est|Obwohl viele Kinder darin sind, ist la classe ein Wort in der Einzahl.
Du zeigst auf mehrere Klassen. Ergänze „Das sind“.|___ les classes de sixième.|Ce sont|Les classes steht in der Mehrzahl. Deswegen ce sont.
Schreibe denselben Satz für zwei Mädchen mit „elles“.|Elle est dans la cour.|Elles sont dans la cour.|Die Person und das Verb wechseln. Es bleibt aber ein einziger Schulhof.

Du stellst einen Jungen vor.|___ mon cousin.|C’est|Mon cousin benennt die Person. Stelle sie mit c’est vor.|Ce sont;Ils sont
Nun sagst du, wo dein Cousin ist. Ergänze „Er ist“.|___ à la maison.|Il est|Du beschreibst eine bekannte männliche Person mit il est.
Du zeigst auf deine Eltern. Ergänze „Das sind“.|___ mes parents.|Ce sont|Mes parents meint mehrere Personen. Darum passt ce sont.
Schreibe in der Einzahl über eine Cousine.|Ce sont les cousines de Tom.|C’est la cousine de Tom.|Cousine ist weiblich und beginnt mit einem Konsonanten. Deshalb la cousine.

Du stellst deine Freundin vor. Ergänze „Das ist“.|___ mon amie.|C’est|Vor mon amie steht c’est, denn du nennst eine Person.|Ce sont;Elles sont
Deine Freundin ist neu. Ergänze „Sie ist“.|___ nouvelle au collège.|Elle est|Du beschreibst deine Freundin. Vor nouvelle passt elle est.
Du stellst zwei Freundinnen vor. Ergänze „Das sind“.|___ mes copines.|Ce sont|Das s an mes zeigt, dass es um mehrere geht.
Mach den ganzen Satz zur Mehrzahl.|C’est ma sœur.|Ce sont mes sœurs.|Aus ma wird mes. Auch das Nomen und das Verb müssen die Mehrzahl zeigen.

Es geht um einen Jungen und ein Mädchen. Wo sind sie?|___ dans la classe.|Ils sont|Eine gemischte Gruppe bekommt ils. Dazu passt sont.|Elles sont;Ils est
Du zeigst auf die beiden. Ergänze „Das sind“.|___ les amis de Léa.|Ce sont|Vor der Gruppe mit les brauchst du für „Das sind“ ce sont.
Du zeigst auf ein Foto. Ergänze „Das ist“.|___ la photo de mes parents.|C’est|Entscheidend ist la photo, nicht die Zahl der Menschen darauf.
Setze den Satz in die Einzahl. Gemeint ist ein Lehrer.|Ce sont les professeurs de français.|C’est le professeur de français.|Eine Person: c’est. In der männlichen Form wird les professeurs zu le professeur.

Du zeigst auf ein Familienfoto. Ergänze „Das sind“.|___ les cousins de Léo.|Ce sont|Nicht Léo wird vorgestellt, sondern seine Cousins. Deshalb steht hier die Mehrzahl.|C’est;Il est
Ein Junge und ein Mädchen sind in Paris. Ergänze „Sie sind“.|___ à Paris.|Ils sont|Du beschreibst die beiden, einen Jungen und ein Mädchen. Also ils sont.
Du stellst genau eine Person vor. Ergänze „Das ist“.|___ la sœur de mes amis.|C’est|Mes amis ist Mehrzahl, aber vorgestellt wird nur eine Person: la sœur.
Verbessere den Satz. Es sind mehrere Freundinnen gemeint.|C’est les amies de Jade.|Ce sont les amies de Jade.|Im Gespräch hörst du auch c’est les … In der schriftlichen Übung steht vor der Mehrzahl ce sont.
`);

// Einzahl, Mehrzahl. Die Familie und der Schulhof liefern die Nomen, nicht eine Vokabelprüfung.
const nouns=[
 ['le garçon','les garçons'],['la fille','les filles'],['l’élève','les élèves'],
 ['l’amie','les amies'],['le professeur','les professeurs'],['la classe','les classes'],
 ['la cour','les cours'],['l’école','les écoles'],['le surveillant','les surveillants'],
 ['la surveillante','les surveillantes'],['le frère','les frères'],['la sœur','les sœurs'],
 ['le grand-père','les grands-pères'],['la grand-mère','les grands-mères'],['le cousin','les cousins'],
 ['la cousine','les cousines'],['l’ami','les amis'],['l’oncle','les oncles'],
 ['la tante','les tantes'],['l’arrière-grand-mère','les arrière-grands-mères'],['le père','les pères'],
 ['la mère','les mères'],['la copine','les copines'],['le copain','les copains'],
 ['le fils','les fils'],['la photo','les photos'],['le collège','les collèges']
];
const articles=[
 [7,0,8,3],[6,2,1,4],[12,11,17,15],[9,16,5,0],[24,18,3,2],
 [19,14,10,9],[26,1,11,17],[15,7,23,10],[2,24,16,8]
];
function articleQuestions(d){
  return articles[d].map((id,i)=>{
    const [sg,pl]=nouns[id], det=sg.match(/^(le |la |l’)/)[0].trim();
    const noun=sg.replace(/^(le |la |l’)/,''), many=pl.slice(4);
    const why=det==='l’'?'Das Wort beginnt mit einem Vokal. Vor ihm wird le oder la zu l’.':
      det==='le'?'Das Nomen ist männlich und beginnt mit einem Konsonanten. Deshalb le.':
      'Das Nomen ist weiblich und beginnt mit einem Konsonanten. Deshalb la.';
    if(i===0)return q('Welcher bestimmte Artikel passt in der Einzahl?', '___ '+noun, det,why,['le','la','l’','les'].filter(x=>x!==det));
    if(i===1&&d%2===1)return q('Verbessere die ganze Wortgruppe. Nur der Artikel ist falsch.','les '+noun,sg,why);
    if(i===1)return q('Ergänze nur den bestimmten Artikel. Gemeint sind mehrere.', '___ '+many,'les',id===24?'Fils endet schon in der Einzahl auf s. Der Artikel les zeigt dir die Mehrzahl.':'Vor mehreren steht les, auch vor einem Vokal. Das Geschlecht spielt hier keine Rolle.');
    if(i===2)return q('Setze die Wortgruppe mit Artikel in die Mehrzahl.',sg,pl,'Aus dem Artikel wird les.'+(id===24?' Fils hat schon ein s.':' Hänge an '+noun+' ein s an.')+(id===3?' Das e von amie bleibt.':''));
    return q('Schreibe die Einzahl mit dem passenden Artikel.',pl,sg,why+(id===3?' Amies bezeichnet Freundinnen. Das e bleibt.':''));
  });
}

const ownership = sets(`
Setze „mein“ ein.|Voilà ___ père.|mon|Père ist männlich und steht in der Einzahl. Zu „mein“ passt mon.|ma;mes
Ergänze „meine“ für eine Person.|C’est ___ sœur.|ma|Es heißt la sœur. Deshalb auch ma sœur.
Ergänze „deine“ vor der Mehrzahl.|Où sont ___ parents ?|tes|Die Eltern sind mehrere Personen. Für deine nimmst du dann tes.
Schreibe „ihre Mutter“. Es geht um die Mutter von Zoé.|Wort: mère|sa mère|Bei „ihr“ für eine Besitzerin hast du son, sa oder ses. Mère ist weiblich: sa.

Schreibe „deine“ im Satz.|C’est ___ amie Nora.|ton|Amie ist zwar weiblich, beginnt aber mit a. Darum wird ta hier zu ton.|ta;tes
Es geht um den Opa von Léa. Ergänze „ihr“.|Voilà ___ grand-père.|son|Das Wort grand-père ist männlich. Es ist egal, dass Léa ein Mädchen ist.
Ergänze „seine“. Das Foto zeigt die Schwestern von Tom.|Ce sont ___ sœurs.|ses|Bei mehreren Dingen oder Personen nimmst du ses. Wer sie zeigt, ist egal.
Schreibe „deine Schwester“.|Wort: sœur|ta sœur|Du brauchst die Reihe ton, ta, tes. La sœur ist weiblich und beginnt nicht mit einem Vokal.

Wähle „meine“ für mehrere Personen.|Ce sont ___ cousines.|mes|Cousines steht in der Mehrzahl. Für meine nimmst du mes.|mon;ma
Schreibe „mein“.|C’est ___ oncle Mario.|mon|Oncle ist männlich und beginnt mit einem Vokal. Es heißt mon oncle.
Ergänze „ihre“. Mia zeigt ihre Oma.|Voilà ___ grand-mère.|sa|Du schaust auf grand-mère: weiblich und Einzahl. Deshalb sa.
Schreibe „seine Tante“.|Wort: tante|sa tante|Auch bei einem Jungen als Besitzer passt sa, weil es la tante heißt.

Welche Form von „meine“ passt?|Voilà ___ arrière-grand-mère.|mon|Der erste Laut von arrière ist ein Vokal. Auch bei einer Frau sagst du deshalb mon.|ma;mes
Ergänze „dein“.|Comment s’appelle ___ frère ?|ton|Es heißt le frère. Für „dein Bruder“ nimmst du ton frère.
Ergänze „seine“. Léo redet über seine Eltern.|Où sont ___ parents ?|ses|Parents ist Mehrzahl. Zu „seine“ passt dann ses.
Schreibe „ihre Freundin“. Es geht um Nora.|Wort: amie|son amie|Amie fängt mit a an. Deshalb steht son und nicht sa.

Es geht um Toms Mutter. Was heißt hier „seine“?|C’est ___ mère.|sa|Mère ist weiblich. Dass der Besitzer ein Junge ist, ändert daran nichts.|son;ses
Ergänze „ihren“. Léa stellt ihren Bruder vor.|Léa présente ___ frère.|son|Bei Léa wie bei Tom gilt: Ein Bruder ist le frère, also son frère.
Schreibe „deine“ vor dem Nomen.|Voilà ___ école.|ton|É zählt als Vokal. Vor einem Vokal nimmst du auch bei einem weiblichen Wort ton.
Schreibe „meine Großeltern“.|Wort: grands-parents|mes grands-parents|Mehrzahl geht vor Geschlecht. Deshalb steht vor grands-parents immer die Mehrzahlform mes für „meine“.

Ergänze „deine“ für mehrere Personen.|Ce sont ___ amis ?|tes|Amis beginnt mit einem Vokal, aber es ist Mehrzahl. Deshalb tes.|ton;ta
Ergänze „meine“ für eine Person.|C’est ___ copine Inès.|ma|Copine ist weiblich und beginnt mit einem Konsonanten, anders als amie.
Ergänze „ihre“. Es geht um die Uroma von Flore.|C’est ___ arrière-grand-mère.|son|Auch hier beginnt das Nomen mit einem Vokal. Benutze son, obwohl Uroma weiblich ist.
Schreibe „sein Onkel“.|Wort: oncle|son oncle|Oncle gehört in die männliche Einzahl. Son heißt hier „sein“.

Zeige auf deine beiden Brüder. Ergänze „meine“.|Ce sont ___ frères.|mes|Frères ist Mehrzahl, deshalb nimmst du mes. Für einen Bruder wäre es mon.|mon;ma
Setze „deine“ ein.|Où est ___ cousine ?|ta|La cousine ist eine einzelne weibliche Person. Deshalb ta.
Es geht um eine Schule. Ergänze „seine“ für Lucas.|Voilà ___ école.|son|École ist weiblich, beginnt aber mit einem Vokal. Aus sa wird son.
Setze die ganze Wortgruppe in die Mehrzahl.|mon amie|mes amies|Das weibliche e bleibt. Der Begleiter wechselt in der Mehrzahl zu mes.

Setze „ihre“ ein. Es sind die Töchter von Madame Martin.|Ce sont ___ filles.|ses|Es sind mehrere Töchter. Deshalb ses, nicht sa.|sa;son
Ergänze „mein“.|Où est ___ cousin ?|mon|Cousin ist die männliche Einzahl. Dafür nimmst du mon.
Ergänze „deine“ für eine Person.|Voilà ___ arrière-grand-mère.|ton|Vor dem a von arrière wird ta zu ton.
Schreibe „ihre Großmutter“. Gemeint ist die Oma von Inès.|Wort: grand-mère|sa grand-mère|Bei einer Besitzerin kannst du son, sa oder ses wählen. Grand-mère ist weiblich und beginnt mit g: sa.

Wähle „mein“ für eine einzelne Person.|C’est ___ fils.|mon|Fils endet auch in der Einzahl auf s. Bei genau einem Sohn brauchst du mon.|mes;ma
Übersetze „seine“. Es geht um die Freundinnen von Tom.|Voilà ___ amies.|ses|Amies ist Mehrzahl. Vor der Mehrzahl bleibt ses, auch vor a.
Setze die Wortgruppe in die Einzahl. Gemeint ist eine Freundin.|tes amies|ton amie|Eine Freundin: amie. Vor a steht ton statt ta.
Schreibe „ihre Urgroßmutter“. Gemeint ist die Uroma von Clara.|Wort: arrière-grand-mère|son arrière-grand-mère|Für Clara ist es „ihre“. Den Ausschlag gibt der Vokal am Anfang von arrière: son.
`);

const verbs = sets(`
Welche Form von chercher passt?|Tu ___ le livre ?|cherches|Bei tu nimmst du den Stamm cherch- und hängst -es an.|cherche;chercher
Ergänze travailler.|Je ___ à la maison.|travaille|Ersetze bei je die Endung -er durch -e.
Ergänze jouer.|Elle ___ avec Noah.|joue|Elle bekommt bei jouer ein -e. Kein s wie bei tu.
Ersetze „je“ durch „tu“. Schreibe den Satz neu.|Je chante.|Tu chantes.|Der Stamm bleibt chant-. Aus -e wird -es.

Welche Form von chanter passt?|Jade ___ toujours.|chante|Jade steht für elle. Du brauchst die Endung -e.|chantes;chantent
Ergänze jouer.|Tu ___ avec moi ?|joues|Jou- ist der Stamm. Bei tu kommt -es dazu.
Ergänze chercher.|Je ___ ma sœur.|cherche|Bei je endet chercher auf -e. Das ch gehört zum Stamm.
Schreibe denselben Satz für „elle“.|Tu travailles.|Elle travaille.|Bei elle fällt das s der tu-Form weg.

Wie fängt der Satz an? Verwende écouter für „ich“.|___ la musique.|J’écoute|Je wird vor é zu j’. Das Verb steht in der Form mit -e.|Je écoute;J’écoutes
Ergänze rentrer.|Tu ___ à la maison ?|rentres|Tu hat die Endung -es, auch wenn man das s nicht hört.
Ergänze téléphoner.|Elle ___ à son père.|téléphone|Ziehe -er ab und setze für elle ein -e ans Ende.
Schreibe den Satz für „tu“.|Je rêve.|Tu rêves.|Die Person wechselt: Zu tu passt -es.

Wähle die Form von travailler.|Tu ___ avec Zoé ?|travailles|Hier ist tu die Person. Die Form endet auf -es.|travaille;travailler
Ergänze regarder.|Je ___ la télé.|regarde|Regarder wird bei je zu regarde.
Ergänze chercher.|Mia ___ son frère.|cherche|Mia ist eine Person: elle. Daher passt die Endung -e.
Schreibe mit „je“ statt „tu“.|Tu écoutes la musique.|J’écoute la musique.|Vor é wird je zu j’. Das s fällt weg.

Welche Form von jouer passt?|Noah ___ dans la cour.|joue|Er heißt Noah. Das Verb hat dieselbe Form wie bei il.|joues;jouent
Ergänze chanter.|Tu ___ avec Clara ?|chantes|Zu tu gehört das s in der Endung -es.
Ergänze parler.|Elle ___ avec sa mère.|parle|Bei elle bildest du aus parler die Form parle.
Schreibe denselben Satz für „tu“.|Je rentre à la maison.|Tu rentres à la maison.|Bei tu wird aus rentre die Form rentres. Der Ort bleibt gleich.

Was passt zu „ich“? Benutze téléphoner.|Je ___ à ma tante.|téléphone|Je verlangt hier -e. Die Akzente siehst du in der Lösung.|téléphones;téléphoner
Ergänze chatter.|Tu ___ avec Karim ?|chattes|Der Stamm endet auf tt. Für tu nimmst du -es.
Ergänze rêver.|Léa ___ toujours.|rêve|Léa steht für elle. Die passende Endung ist -e.
Schreibe für „elle“ statt „tu“.|Tu chantes avec Yann.|Elle chante avec Yann.|Yann singt mit, aber das Verb gehört zu elle. Deshalb endet es auf -e.

Wähle die richtige Form von écouter.|Tu ___ le professeur.|écoutes|Zu tu gehört -es. Du brauchst keine verkürzte Form von tu.|écoute;écouter
Ergänze travailler.|Yann ___ avec son père.|travaille|Yann ist die Person, die arbeitet. Er allein steht vor dem Verb: il travaille.
Ergänze chanter.|Je ___ avec ma sœur.|chante|Meine Schwester macht mit, aber das Subjekt ist je. Deshalb -e.
Sprich jetzt mit „tu“ jemanden an, der ihr Buch sucht. Behalte „son livre“ bei.|Elle cherche son livre.|Tu cherches son livre.|Ändere nur die suchende Person und das Verb. Das Buch gehört weiterhin jemand anderem.

Wähle die richtige Form von rentrer.|Je ___ après le collège.|rentre|Je und elle haben bei rentrer dieselbe Endung -e.|rentres;rentrer
Ergänze jouer.|Clara ___ avec sa copine.|joue|Es geht im Satz um Clara. Avec sa copine ändert die Verbform nicht.
Ergänze regarder.|Tu ___ les photos ?|regardes|Les photos sind mehrere. Das Verb richtet sich aber nach tu.
Schreibe für „je“ statt „elle“.|Elle cherche le livre.|Je cherche le livre.|Das Subjekt ändert sich, die Verbform bleibt gleich: je cherche, elle cherche.

Welche Form von téléphoner passt zu „tu“?|Tu ___ à ta mère ?|téléphones|Du fragst eine Person mit tu. Dazu gehört -es.|téléphone;téléphoner
Ergänze écouter.|Elle ___ la musique.|écoute|Bei elle lautet die Endung -e. Elle wird vor einem Vokal nicht gekürzt.
Ergänze travailler.|Je ___ avec mes amis.|travaille|Mes amis stehen nach avec. Vorn steht je, also endet das Verb auf -e.
Schreibe den Satz für „tu“ statt „je“.|Je joue avec Léo.|Tu joues avec Léo.|Der Stamm ist jou-. Bei tu steht am Ende -es.
`);

// Zum Abschluss je vier kleine, gemischte Aufgaben ohne Angabe des Themenblocks.
const finale=sets(`
Du bist ein Junge. Antworte in der Ich-Form.|« Tu es nouveau ? »|Oui, je suis nouveau.|Bei der Antwort sprichst du über dich: je suis. Für einen Jungen bleibt nouveau.|Oui, tu es nouveau.;Oui, je suis nouvelle.
Ergänze das Pronomen. Es geht um zwei Frauen.|Madame Leroc et Madame Marty ? ___ sont dans la cour.|Elles|Nur Frauen oder Mädchen in der Gruppe: elles. Für eine einzige Frau wäre es elle.
Ergänze „meine Tante“. Benutze tante.|La sœur de ma mère, c’est ___.|ma tante|Es heißt la tante. Bei „meine Tante“ setzt du ma vor tante.
Schreibe den ganzen Satz. Benutze „les élèves“ und „dans la cour“.|Die Schüler sind auf dem Schulhof.|Les élèves sont dans la cour.|Die Schüler sind mehrere. Deshalb brauchst du sont. Auf dem Hof heißt dans la cour.

Du willst wissen, wer das Mädchen neben Nora ist. Ergänze „wer ist das?“.|Et la fille avec Nora, ___ ?|c’est qui;qui est-ce|Du fragst nach einer Person. Mit c’est qui kannst du direkt auf sie zeigen.
Stelle die Gruppe korrekt vor.|___ les surveillants de la sixième B.|Ce sont|Ce sont leitet in der Schriftsprache eine Vorstellung mit einer Mehrzahl ein.|Il est;C’est
Ergänze „mein Cousin“. Benutze cousin.|Le fils de mon oncle, c’est ___.|mon cousin|Der Sohn meines Onkels ist mein Cousin. Es heißt le cousin, daher mon.
Stell den Satz richtig. Beginne mit „Vous“.|Vous est la prof de français ?|Vous êtes la prof de français ?;Vous êtes la professeure de français ?|Auch bei einer Lehrerin verwendest du die höfliche Form vous êtes.

Inès spricht über sich und eine Freundin. Ergänze „wir sind“.|Zoé et moi, ___ en sixième C.|nous sommes;on est|Moi schließt die Sprecherin ein. Zusammen sind sie wir.
Ein Foto zeigt eine einzelne Freundin. Ergänze den bestimmten Artikel.|C’est ___ amie de Marie.|l’|Amie beginnt mit a. Die Kurzform l’ steht direkt vor dem Wort.|la;les
Antworte als Noah. Schreibe mit „je“ und travailler.|« Qu’est-ce que tu fais ? » – Ich arbeite.|Je travaille.|Die Frage hat tu, deine Antwort braucht je. Travailler bekommt die Endung -e.
Übersetze mit „ce sont“ und surveillantes.|Das sind die Aufseherinnen.|Ce sont les surveillantes.|Mehrzahl steckt an drei Stellen: ce sont, les und das s am Nomen.

Wähle die passende Antwort. Du redest über deine eigene Klasse.|« Tu es en sixième A ? »|Oui, je suis en sixième A.|In der Antwort geht es um dich. Nimm je und die passende Form suis.|Oui, tu es en sixième A.;Oui, je suis de sixième A.
Antworte als Léa. Setze „ich bin“ ein.|« Tu es nouvelle ? » – Oui, ___ nouvelle.|je suis|Die angesprochene Person antwortet mit je suis. Nouvelle bleibt weiblich.
Ergänze „meine Oma“ mit grand-mère.|La mère de mon père, c’est ___.|ma grand-mère|Grand-mère ist weiblich und beginnt mit g. Für „meine“ passt ma.
Ergänze „wir sind Freunde“. Du bist ein Junge. Verwende nous und amis.|Yann et moi, ___.|nous sommes amis;nous sommes des amis|Du zählst dich selbst mit: nous sommes. Ihr seid zu zweit, also amis mit s.

Du fragst eine Freundin nach ihrer Schwester. Ergänze „deine“.|Comment s’appelle ___ sœur ?|ta|Du sagst du zu der Freundin. La sœur ist weiblich, also ta.
Was passt in einer höflichen Bitte?|Une photo, Madame, ___ !|s’il vous plaît|Zu Madame passt die höfliche Form mit vous.|s’il te plaît;s’il tu plaît
Ergänze die Wörter für „die Eltern“. Benutze parents.|Voilà ___ de Tom.|les parents|Parents ist Mehrzahl. Deshalb brauchst du hier les.
Setze den Satz in die Mehrzahl. Es sind mehrere Schwestern.|C’est la sœur de Clara.|Ce sont les sœurs de Clara.|Aus c’est wird ce sont, aus la wird les und sœur bekommt ein s.

Welcher Satz passt? Du fragst einen Jungen, ob er neu ist.|Du fragst Malik direkt.|Tu es nouveau, Malik ?|Du sprichst ihn an: tu es. Malik ist ein Junge, also nouveau.|Il est nouveau, Malik ?;Tu es nouvelle, Malik ?
Es geht um den Vater von Clara. Ergänze „ihr“.|C’est ___ père.|son|Das Geschlecht von Clara entscheidet nicht. Das Nomen père ist männlich.
Ergänze „die Hausaufgaben“ mit devoirs.|Après ___, je joue avec Mia.|les devoirs|Devoirs steht hier in der Mehrzahl. Nach après bleibt der Artikel les.
Verbessere den Satz über zwei Freundinnen. Schreibe ihn neu.|Nora et Inès, elle sont dans la cour.|Nora et Inès, elles sont dans la cour.;Elles sont dans la cour.;Nora et Inès sont dans la cour.|Zwei Mädchen: elles mit s. Du kannst auch direkt beide Namen mit sont verbinden.

Du zeigst ein Foto und stellst deinen Freund vor. Ergänze „Das ist“.|___ mon copain Hugo.|C’est|Du nennst die Person: c’est + Begleiter + Nomen.
Was passt? Du möchtest mit einem Freund spielen.|Tu ___ avec moi ?|joues|Tu verlangt bei jouer die Endung -es.|joue;jouer
Ergänze „mein Onkel“ mit oncle.|Le frère de ma mère, c’est ___.|mon oncle|Der Bruder meiner Mutter ist mein Onkel. Vor oncle steht mon.
Formuliere als ganze Gruppe mit „nous“.|Je suis de Kaiserslautern.|Nous sommes de Kaiserslautern.|Je wird zu nous und suis wird zu sommes. Die Herkunft bleibt gleich.

Du redest über zwei Klassenkameradinnen. Ergänze „Sie sind“.|Léa et Mia ? ___ en sixième D.|Elles sont|Für zwei Mädchen brauchst du elles. Die passende Form von être ist sont.
Flore ist ein Mädchen. Du stellst sie als Freundin von Nora vor. Was passt?|C’est ___ de Nora.|l’amie|Eine Freundin ist une amie. Mit bestimmtem Artikel heißt es l’amie.|l’ami;la amie
Ergänze „ihr Bruder“ mit frère. Es geht um den Bruder von Nora.|C’est ___.|son frère|Hier bedeutet son „ihr“. Entscheidend ist le frère, nicht Nora.
Frage die Lehrerin höflich. Benutze „vous“ und „la prof“.|Sind Sie die Französischlehrerin?|Vous êtes la prof de français ?;Êtes-vous la prof de français ?;Est-ce que vous êtes la prof de français ?;Vous êtes la professeure de français ?;Êtes-vous la professeure de français ?;Est-ce que vous êtes la professeure de français ?|Auch beim Siezen einer Person brauchst du vous êtes. Bei einer Frage kannst du die Reihenfolge umdrehen.

Setze den ganzen Satz in die Mehrzahl. Es geht um mehrere Aufseher.|C’est le surveillant.|Ce sont les surveillants.|Achte auf ce sont, den Artikel les und das s am Ende des Nomens.
Verbessere den ganzen Satz. Zoé ist ein Mädchen.|Zoé est mon ami.|Zoé est mon amie.|Amie braucht das weibliche e. Der Begleiter bleibt trotzdem mon, weil amie mit a beginnt.
Ersetze die Namen durch ein Pronomen und schreibe den Satz neu.|Madame Martin et Madame Dumas sont au collège.|Elles sont au collège.|Zwei Frauen ergeben elles. Nicht elle, denn es sind zwei.
Setze die Wörter in die richtige Reihenfolge und bilde die richtige Verbform. Beginne mit „Tu“.|avec moi · tu · jouer · après les devoirs ?|Tu joues avec moi après les devoirs ?;Tu joues après les devoirs avec moi ?|Das Verb steht direkt hinter tu. Aus jouer wird joues. Après les devoirs gibt die Zeit an.
`);

const days=['Neu in der Klasse','Auf dem Schulhof','Freunde treffen','Woher kommt ihr?','Das Familienfoto','Eine höfliche Bitte','In der Pause','Unsere Klasse','Der große Mix'];
const topics=[
  ['Ins Gespräch kommen','Name, Herkunft und Klasse','💬'],
  ['Wer ist gemeint?','Pronomen und être','👋'],
  ['Zeigen oder beschreiben?','C’est, ce sont und die passende Person','🔎'],
  ['Einer oder mehrere?','Artikel, Einzahl und Mehrzahl','📚'],
  ['Wem gehört’s?','Mein, dein, sein und ihr','📷'],
  ['Was passiert gerade?','Verben auf -er','✏️'],
  ['Wie im Abschlusstest','Vier gemischte Aufgaben','🏁']
];
W.FerienFR={topics,days:days.map((title,d)=>({title,blocks:[
  opening[d],pronouns(d),present[d],articleQuestions(d),ownership[d],verbs[d],finale[d]
]}))};
})(window);
