// Gemeinsam: Aussprache, Text, Verbformen
var fnv=t=>{let h=0x811c9dc5;for(const c of t.trim().normalize("NFC")){h^=c.codePointAt(0);h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,"0")};
var esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// Wort → gesprochener Text (italiano/a → italiano, italiana)
var sayOf=w=>w[3]||w[1].replace(/\((io|tu)\) /,"").replace(/^(\S+)o\/a$/,"$1o, $1a");
var MALE=/^(Carlo|Paolo|Francesco|Marco|Emanuele|Luca|Max|Paul|Tommaso|Cameriere|Gelataio|Alex|Leo|Leonardo|Matteo|Pietro|Davide|Commesso|M)$/;
var audioKey=(t,m)=>fnv((m?"m|":"")+t);
var PERS=["io","tu","lui","lei","noi","voi","loro"];
function conj(p,v){
  const i={io:0,tu:1,lui:2,lei:2,noi:3,voi:4,loro:5}[p];
  const X={essere:["sono","sei","è","siamo","siete","sono"],avere:["ho","hai","ha","abbiamo","avete","hanno"],bere:["bevo","bevi","beve","beviamo","bevete","bevono"]};
  if(X[v])return X[v][i];
  const s=v.slice(0,-3),e=(v.endsWith("are")?["o","i","a","iamo","ate","ano"]:["o","i","e","iamo","ete","ono"])[i];
  return (s.endsWith("i")&&e[0]==="i"?s.slice(0,-1):s)+e;
}
// Eingaben vergleichen: Groß-/Kleinschreibung und Satzzeichen zählen nicht, Akzente schon
var norm=s=>s.trim().normalize("NFC").replace(/[’‘`´]/g,"'").replace(/é/gi,"è").replace(/[,;:.!?…]/g," ").replace(/'\s+/g,"'").replace(/\s+/g," ").trim().toLowerCase();
var bare=s=>norm(s).normalize("NFD").replace(/[\u0300-\u036f']/g,"").replace(/\s+/g," ");
if(typeof document!=="undefined"){
  var AUD=null,AUDP=null,_au=new Audio(),_run=0;
  var loadAudio=f=>{AUDP=fetch(f).then(r=>r.json()).then(j=>{AUD=j}).catch(()=>{AUD={}})};
  var toast=m=>{let d=document.getElementById("toast");if(!d){d=document.createElement("div");d.id="toast";d.setAttribute("role","status");document.body.appendChild(d)}d.textContent=m;d.hidden=false;clearTimeout(d._t);d._t=setTimeout(()=>d.hidden=true,2400)};
  const one=(t,male,id)=>new Promise(res=>{
    const k=audioKey(t,male),b=AUD&&(AUD[k]||AUD[audioKey(t)]);
    if(b){_au.onended=res;_au.onerror=res;_au.src="data:audio/mpeg;base64,"+b;_au.play().catch(()=>{toast("Tipp auf „Anhören“");res()});return}
    if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(t);u.lang="it-IT";u.rate=.85;u.onend=res;u.onerror=res;speechSynthesis.speak(u);return}
    toast("Dazu gibt es keine Aufnahme");res();
  });
  // lines: [[Text, Männerstimme], ...]
  var playLines=async(lines,onLine)=>{
    const id=++_run;_au.pause();if(window.speechSynthesis)speechSynthesis.cancel();
    if(!AUD)await AUDP;
    for(let i=0;i<lines.length;i++){if(id!==_run)return;onLine&&onLine(i);await one(lines[i][0],lines[i][1]);if(i<lines.length-1)await new Promise(r=>setTimeout(r,350))}
    if(id===_run)onLine&&onLine(-1);
  };
  var say=(t,m)=>playLines([[t,m]]);
  document.addEventListener("click",e=>{const b=e.target.closest("[data-say]");if(b){say(b.dataset.say,b.dataset.m==="1");e.stopPropagation()}},true);
  // Leiste mit Akzenttasten für alle italienischen Eingabefelder
  var accents=()=>{let a=document.getElementById("acc"),last=null;if(!a){a=document.createElement("div");a.id="acc";document.body.appendChild(a)}a.hidden=true;
    a.innerHTML=["à","è","é","ì","ò","ù","'"].map(c=>`<button type="button" data-ch="${c}" tabindex="-1" aria-label="${c} einfügen">${c}</button>`).join("");
    document.addEventListener("focusin",e=>{if(e.target.matches("input[lang],textarea[lang]")){last=e.target;a.hidden=false}else if(!a.contains(e.target))a.hidden=true});
    document.addEventListener("focusout",()=>setTimeout(()=>{if(!document.activeElement?.matches("input[lang],textarea[lang]"))a.hidden=true},150));
    a.addEventListener("pointerdown",e=>{const b=e.target.closest("button");if(!b)return;e.preventDefault();if(last){last.setRangeText(b.dataset.ch,last.selectionStart,last.selectionEnd,"end");last.dispatchEvent(new Event("input",{bubbles:true}));last.focus()}})};
}
