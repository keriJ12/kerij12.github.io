// Nomen: Artikel zerlegen, Tipps und Ausnahmen
var NOUN=w=>{const m=w[1].match(/^(il|lo|la|i|gli|le|un|uno|una) (.+)$|^(l'|un')(.+)$/);return m&&/[mf]/.test(w[6])?{a:m[1]||m[3],n:m[2]||m[4],g:w[6],one:/^un/.test(m[1]||m[3]),pl:/^(i|gli|le)$/.test(m[1])}:null};
// Besonderheiten, die man sich extra merken muss
var NTIP={
"un nome":"Endung -e: Das Geschlecht sieht man nicht. Merk dir il nome (männlich).",
"il latte":"Endung -e, männlich: il latte. Auf Deutsch heißt es die Milch!",
"il melone":"Endung -e, männlich: il melone. Auf Deutsch heißt es die Melone!",
"il limone":"Endung -e, männlich: il limone. Auf Deutsch heißt es die Zitrone!",
"una regione":"Wörter auf -gione sind meistens weiblich: la regione, la stagione.",
"la stagione":"Wörter auf -gione sind meistens weiblich: la stagione, la regione.",
"una città":"Wörter auf -tà sind weiblich. In der Mehrzahl ändert sich nur der Artikel: la città, le città.",
"il caffè":"Endung mit Akzent, männlich. In der Mehrzahl ändert sich nur der Artikel: il caffè, i caffè.",
"il tè":"Endung mit Akzent, männlich. In der Mehrzahl ändert sich nur der Artikel: il tè, i tè.",
"lo yogurt":"Vor y steht lo, nicht il. In der Mehrzahl ändert sich nur der Artikel: gli yogurt.",
"lo zucchero":"Vor z steht lo, nicht il.",
"gli gnocchi":"Vor gn steht in der Mehrzahl gli, nicht i.",
"gli spaghetti":"Vor s + Konsonant steht in der Mehrzahl gli, nicht i.",
"l'alfabeto":"Bei l' sieht man das Geschlecht nicht. Die Endung -o hilft: männlich, un alfabeto.",
"l'aranciata":"Bei l' sieht man das Geschlecht nicht. Die Endung -a hilft: weiblich, un'aranciata.",
"l'acqua minerale":"Bei l' sieht man das Geschlecht nicht. Die Endung -a von acqua hilft: weiblich. Auf Deutsch heißt es das Wasser!",
"l'anguria":"Bei l' sieht man das Geschlecht nicht. Die Endung -a hilft: weiblich, un'anguria.",
"l'albicocca":"Bei l' sieht man das Geschlecht nicht. Die Endung -a hilft: weiblich, un'albicocca.",
"un amico":"Männlich: un ohne Apostroph. Weiblich: un'amica mit Apostroph.",
"un'amica":"Weiblich vor Vokal: un' mit Apostroph. Männlich: un amico ohne Apostroph. Mehrzahl mit h: le amiche.",
"un anno":"Männlich: un ohne Apostroph, auch vor Vokal. Auf Deutsch heißt es das Jahr!",
"un etto":"Männlich: un ohne Apostroph, auch vor Vokal.",
"la birra":"Weiblich: la birra. Auf Deutsch heißt es das Bier!",
"la vita":"Weiblich: la vita. Auf Deutsch heißt es das Leben!",
"la parola":"Weiblich: la parola. Auf Deutsch heißt es das Wort!",
"la pesca":"Weiblich: la pesca. Auf Deutsch heißt es der Pfirsich! Mehrzahl mit h: le pesche.",
"un numero":"Männlich: il numero. Auf Deutsch heißt es die Zahl oder die Nummer!",
"il messaggio":"Männlich: il messaggio. Auf Deutsch heißt es die Nachricht!",
"il cioccolato":"Männlich: il cioccolato. Auf Deutsch heißt es die Schokolade!",
"il pistacchio":"Männlich: il pistacchio. Auf Deutsch heißt es die Pistazie!",
"una ragazza":"Weiblich: la ragazza. Auf Deutsch heißt es das Mädchen!",
"il barista, la barista":"Die Endung -ista ist für beide gleich. Nur der Artikel zeigt, ob Mann oder Frau: il barista, la barista.",
"il cameriere, la cameriera":"Mann mit -e, Frau mit -a: il cameriere, la cameriera."};
// kurzer Hinweis auf die Endung für regelmäßige Nomen
var NEND=w=>{const x=NOUN(w);if(!x||x.pl)return "";const e=x.n.split(" ")[0].slice(-1);return e==="a"&&x.g==="f"?"Endung -a: fast immer weiblich.":e==="o"&&x.g==="m"?"Endung -o: fast immer männlich.":""};
var NPAGE=()=>{const i=s=>`<b lang="it">${s}</b>`,r=(...c)=>`<tr>${c.map(x=>`<td>${x}</td>`).join("")}</tr>`;return `<h2>Tricks für Nomen</h2><p>Lern jedes Nomen immer <b>mit Artikel</b>, also nicht „birra“, sondern „la birra“. Bei neuen Wörtern helfen dir drei Fragen.</p>
<h3>1. Männlich oder weiblich? Schau auf die Endung.</h3>
<table><tr><th>Endung</th><th>Geschlecht</th><th>Beispiele</th></tr>${r("-o","fast immer männlich",i("il gelato, il panino"))}${r("-a","fast immer weiblich",i("la birra, la fragola"))}${r("-gione, -zione","meistens weiblich",i("la regione, la stagione, la lezione"))}${r("-tà","weiblich",i("la città"))}${r("-e","beides möglich, auswendig lernen",i("il nome")+", "+i("la stagione"))}${r("-ista","für Mann und Frau gleich",i("il barista, la barista"))}</table>
<h3>2. Wie beginnt das Wort?</h3>
<table><tr><th>Anfang</th><th>männlich</th><th>weiblich</th></tr>${r("die meisten Konsonanten",i("il / un")+" gelato",i("la / una")+" birra")}${r("Vokal (a, e, i, o, u)",i("l’ / un")+" amico",i("l’ / un’")+" amica")}${r("z, y, gn, s + Konsonant",i("lo / uno")+" yogurt",i("la / una")+" stagione")}</table>
<p class="tip"><b>Achtung Apostroph:</b> ${i("un amico")} (männlich, ohne), ${i("un’amica")} (weiblich, mit).</p>
<h3>3. Eines oder mehrere?</h3>
<table><tr><th>Einzahl</th><th>Mehrzahl</th><th>Beispiel</th></tr>${r("il, -o","i, -i",i("il ragazzo, i ragazzi"))}${r("lo oder l’, männlich","gli, -i",i("l’amico, gli amici"))}${r("la oder l’, weiblich, -a","le, -e",i("la ragazza, le ragazze"))}${r("-e, männlich oder weiblich","-i",i("il limone, i limoni")+"; "+i("la regione, le regioni"))}${r("Akzent am Ende oder Konsonant am Ende","Wort bleibt gleich",i("il caffè, i caffè")+"; "+i("la città, le città")+"; "+i("lo yogurt, gli yogurt"))}</table>
<h3>Diese Wörter extra merken</h3>
<table><tr><th>Warum?</th><th>Wörter</th></tr>${r("-e und männlich",i("il nome, il latte, il melone, il limone, il cameriere"))}${r("-e und weiblich",i("la regione, la stagione, la fame, la sete"))}${r("Akzent am Ende",i("il caffè, il tè, la città"))}${r("lo und gli",i("lo yogurt, lo zucchero, gli gnocchi, gli spaghetti"))}${r("Mehrzahl mit h",i("l’amica, le amiche; la pesca, le pesche"))}</table>
<h3>Vorsicht: anders als auf Deutsch</h3>
<table><tr><th>Italienisch</th><th>Deutsch</th></tr>${[["la birra","das Bier"],["il latte","die Milch"],["il cioccolato","die Schokolade"],["il limone","die Zitrone"],["la pesca","der Pfirsich"],["la vita","das Leben"],["la parola","das Wort"],["il numero","die Zahl, die Nummer"],["l’anno (männlich)","das Jahr"],["il messaggio","die Nachricht"]].map(x=>r(i(x[0]),x[1])).join("")}</table>
<p>Eine gute Nachricht: Die Artikel ändern sich nicht nach dem Fall. Es gibt kein „der, den, dem“.</p>`};
