{
const N=+document.body.dataset.lesson,NN=String(N).padStart(2,"0"),P=LESSON.practice,$=i=>document.getElementById(i),KEY="it-demo-l"+NN+(P.v||"");
loadAudio("a/l"+NN+"-practice.json");
const {A,B,C,F,G,W}=P;
// Satzpuzzle: immer dieselbe gemischte Reihenfolge
const D=P.D.map(([s,alt=[]],q)=>{const w=s.split("|");let o=w.map((x,i)=>i),r=q*7+N*13+5;for(let i=o.length-1;i>0;i--){r=(r*1103+377)%9973;const j=r%(i+1);[o[i],o[j]]=[o[j],o[i]]}if(o.every((x,i)=>x===i))o.reverse();return [o.map(i=>w[i]),[w.join(" ").replace(/' /g,"'"),...alt]]});
const fresh=()=>({A:{},B:{},C:{},D:{},F:{},G:{},E:"",first:{},n:1});let st=fresh();
try{const s=JSON.parse(localStorage.getItem(KEY)||"null");if(s)st=Object.assign(st,s)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const mark=(el,ok,msg)=>{el.classList.toggle("ok",ok);el.classList.toggle("bad",!ok);el.querySelector(".fb").textContent=msg};
const it=(k,i,h)=>`<div class="it" id="${k}${i}"><span class="n">${i+1}</span>${h}<div class="fb" role="status"></div></div>`;
const opts=(k,i,o)=>`<span class="opt">${o.map((x,j)=>`<button data-${k}="${i}" data-j="${j}">${esc(x)}</button>`).join("")}</span>`;
const inp=(id,c,l)=>`<input type="text" id="${id}"${c?` class="${c}"`:""} autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="it" aria-label="${l}">`;
$("A").innerHTML=A.map(([q,v],i)=>{const [a,b]=q.split("___");return it("a",i,`<span>${esc(a)}</span>${inp("ai"+i,"","A, Nummer "+(i+1))}<span>${esc(b)}</span>${v?`<span style="color:var(--mute)">(${esc(v)})</span>`:""}<button data-a="${i}">Prüfen</button>`)}).join("");
$("B").innerHTML=B.map(([q,o],i)=>it("b",i,`<span style="flex:1 1 80%">${esc(q)}</span>${opts("b",i,o)}`)).join("");
$("C").innerHTML=C.map(([q],i)=>it("c",i,`<b>${esc(q)}</b>${inp("ci"+i,"wide","C, Nummer "+(i+1))}<button data-c="${i}">Prüfen</button>`)).join("");
$("D").innerHTML=D.map(([w],i)=>it("d",i,`<div class="built" id="db${i}"></div><div class="words">${w.map((x,j)=>`<button data-d="${i}" data-j="${j}">${esc(x)}</button>`).join("")}</div><button data-dr="${i}">Neu</button><button data-dc="${i}">Prüfen</button>`)).join("");
$("F").innerHTML=F.map(([d,q,zh,o],i)=>it("f",i,`<button data-play="${i}">Anhören</button><span style="flex:1 1 60%"><b lang="it">${esc(q)}</b> <span style="color:var(--mute)">${esc(zh)}</span></span>${opts("f",i,o)}`)).join("");
$("R").innerHTML=esc(P.R).replace(/\n/g,"<br>");
$("G").innerHTML=G.map(([s],i)=>it("g",i,`<span lang="it" style="flex:1 1 80%">${esc(s)}</span><span class="opt"><button data-g="${i}" data-j="1">vero</button><button data-g="${i}" data-j="0">falso</button></span>`)).join("");
$("Wh").textContent=W.h;$("Wt").textContent=W.hint+" Dafür gibt es keine Punkte. Vergleiche deinen Text mit der Checkliste und dem Beispiel.";$("E").placeholder=W.ph;$("Wm").textContent=W.model;

const sel=(el,j,ok)=>el.querySelectorAll(".opt button").forEach(b=>{const me=+b.dataset.j===j;b.classList.toggle("right",me&&ok);b.classList.toggle("wrong",me&&!ok)});
const lines=d=>d.map(l=>l.startsWith("M:")?[l.slice(2),true]:[l.replace(/^F:/,""),false]);
const near=(v,as)=>as.some(a=>bare(a)===bare(v))?"Fast! Achte auf Akzent und Apostroph. ":"";
const PR=/^(io|tu|lui|lei|noi|voi|loro) /;
const K={
 A(i){const v=$("ai"+i).value;if(!v.trim())return;const [,,as,why]=A[i],ok=as.some(a=>norm(a)===norm(v));st.A[i]={v,ok};mark($("a"+i),ok,(ok?"Richtig! ":near(v,as)+"Richtig ist: "+as[0]+". ")+(ok?"":why||""))},
 B(i,j){const [,o,a,why]=B[i],ok=j===a;st.B[i]={j,ok};sel($("b"+i),j,ok);mark($("b"+i),ok,(ok?"Richtig! ":"Richtig ist: "+o[a]+". ")+(why||""))},
 C(i){const v=$("ci"+i).value;if(!v.trim())return;const as=C[i][1],n=norm(v),ok=as.some(a=>norm(a)===n||norm(a).replace(PR,"")===n);st.C[i]={v,ok};mark($("c"+i),ok,ok?"Richtig! ":near(v,as)+"Richtig ist zum Beispiel: "+as[0]+(C[i][2]?" "+C[i][2]:""))},
 D(i){const q=built[i]||[];if(q.length<D[i][0].length){toast("Du hast noch nicht alle Wörter verwendet");return}const s=q.map(j=>D[i][0][j]).join(" "),ok=D[i][1].some(a=>norm(a)===norm(s));st.D[i]={seq:[...q],ok};mark($("d"+i),ok,ok?"Richtig! ":"Richtig ist: "+D[i][1][0])},
 F(i,j){const [d,,,o,a]=F[i],ok=j===a;st.F[i]={j,ok};sel($("f"+i),j,ok);mark($("f"+i),ok,(ok?"Richtig! ":"Richtig ist: "+o[a]+". ")+"Text: "+lines(d).map(x=>x[0]).join(" / "))},
 G(i,j){const [,a,why]=G[i],ok=j===a;st.G[i]={j,ok};sel($("g"+i),j,ok);mark($("g"+i),ok,(ok?"Richtig! ":"Richtig ist: "+(a?"vero":"falso")+". ")+(why||""))}
};
const built={};
function drawD(i){const q=built[i]||[];$("db"+i).textContent=q.map(j=>D[i][0][j]).join(" ");$("d"+i).querySelectorAll("[data-d]").forEach(b=>b.disabled=q.includes(+b.dataset.j))}
const clear=(k,i)=>{delete st[k][i];const el=$(k.toLowerCase()+i);el.classList.remove("ok","bad");el.querySelector(".fb").textContent="";el.querySelectorAll(".opt button").forEach(b=>b.classList.remove("right","wrong"));const n=el.querySelector("input");if(n)n.value="";if(k==="D"){built[i]=[];drawD(i)}};
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.a){K.A(+d.a);first("A",+d.a)}else if(d.b){K.B(+d.b,+d.j);first("B",+d.b)}else if(d.c){K.C(+d.c);first("C",+d.c)}
  else if(d.d){(built[d.d]=built[d.d]||[]).push(+d.j);drawD(+d.d);return}
  else if(d.dr)clear("D",+d.dr);else if(d.dc){K.D(+d.dc);first("D",+d.dc)}
  else if(d.play){playLines(lines(F[+d.play][0]));return}
  else if(d.f){K.F(+d.f,+d.j);first("F",+d.f)}else if(d.g){K.G(+d.g,+d.j);first("G",+d.g)}else return;
  save();report()});
document.addEventListener("keydown",e=>{if(e.key!=="Enter"||e.isComposing)return;const m=e.target.id?.match(/^(ai|ci)(\d+)$/);if(m){const k=m[1]==="ai"?"A":"C";K[k](+m[2]);first(k,+m[2]);save();report()}});
function chkE(){const t=st.E=$("E").value;
  $("Echk").innerHTML=W.chk.map(([re,min,lab])=>{const n=re==="#sent"?(t.match(/[^.!?。！？]*\p{L}[^.!?。！？]*[.!?。！？]/gu)||[]).length:(t.replace(/’/g,"'").match(new RegExp("(?<![\\p{L}])("+re+")(?![\\p{L}])","giu"))||[]).length;return `<li class="${n>=min?"y":""}">${esc(lab.replace("{n}",n))}</li>`}).join("")}
$("E").addEventListener("input",()=>{chkE();save();clearTimeout(chkE.t);chkE.t=setTimeout(report,1500)});
const SK=[["Hören",["F"]],["Lesen",["G"]],["Grammatik",["A","B","D"]],["Übersetzen",["C"]]],Q={A,B,C,D,F,G},TOT=Object.values(Q).reduce((a,b)=>a+b.length,0);
let skill="";
function score(){let t=0,done=0;const parts=[];$("bars").innerHTML=SK.map(([l,ks])=>{const n=ks.reduce((s,k)=>s+Q[k].length,0),c=ks.reduce((s,k)=>s+Object.values(st[k]).filter(x=>x.ok).length,0);t+=c;parts.push(l+" "+c+"/"+n);return `<div class="bar"><span>${l}</span><i><b style="width:${c/n*100}%"></b></i><span>${c}/${n}</span></div>`}).join("");
  done=Object.keys(Q).reduce((s,k)=>s+Object.keys(st[k]).length,0);$("sc").innerHTML=t+"<span> / "+TOT+"</span>";skill=parts.join(", ");
  const w=done-t;$("redo").hidden=!w;$("redo").textContent=w===1?"Den Fehler noch einmal üben":`Die ${w} Fehler noch einmal üben`;
  return [t,done]}
$("redo").onclick=()=>{let f=null;["A","B","C","D","F","G"].forEach(k=>Object.keys(st[k]).forEach(i=>{if(!st[k][i].ok){clear(k,+i);f=f||$(k.toLowerCase()+i)}}));save();score();f&&f.scrollIntoView({block:"center"})};
const LBL={A:"A",B:"B",C:"C",D:"D",F:"E",G:"F"};
const mine=(k,i)=>{const x=st[k][i];return k==="A"||k==="C"?x.v:k==="B"?B[i][1][x.j]:k==="D"?x.seq.map(j=>D[i][0][j]).join(" "):k==="F"?F[i][3][x.j]:x.j?"vero":"falso"};
const right=(k,i)=>k==="A"?A[i][2][0]:k==="B"?B[i][1][B[i][2]]:k==="C"?C[i][1][0]:k==="D"?D[i][1][0]:k==="F"?F[i][3][F[i][4]]:G[i][1]?"vero":"falso";
const quest=(k,i)=>k==="D"?"Satz ordnen":k==="F"?F[i][1]:Q[k][i][0];
// Fortschritt melden: jetziger Stand, erster Versuch, Fehler
function report(){const [t,done]=score(),sk={};SK.forEach(([l,ks])=>{let a=0,b=0;ks.forEach(k=>Object.keys(st.first).forEach(x=>{if(x[0]===k){b++;a+=st.first[x][0]}}));sk[l]=[a,b]});
  const w=[];Object.entries(st.first).forEach(([x,f])=>{if(!f[0])w.push([LBL[x[0]]+(+x.slice(1)+1),String(quest(x[0],+x.slice(1))).slice(0,90),String(f[1]).slice(0,60),right(x[0],+x.slice(1)),st[x[0]][x.slice(1)]?.ok?1:0])});
  PROG.practice(N,{s:t,done,T:TOT,f:Object.values(st.first).filter(x=>x[0]).length,fn:Object.keys(st.first).length,n:st.n,sk,w:w.slice(0,20),E:st.E.slice(0,900)})}
const first=(k,i)=>{const x=k+i;if(!st.first[x]&&st[k][i])st.first[x]=[st[k][i].ok?1:0,mine(k,i)]};
$("again").onclick=()=>{const n=st.n+1,E=st.E;st=fresh();st.n=n;st.E=E;["A","B","C","D","F","G"].forEach(k=>Q[k].forEach((q,i)=>clear(k,i)));save();score();$("A").scrollIntoView()};
// Akzenttasten
accents();
// letzte Antworten wiederherstellen
for(const k of ["A","C"])Object.keys(st[k]).forEach(i=>{if(Q[k][i]){$(k.toLowerCase()+"i"+i).value=st[k][i].v;K[k](+i)}else delete st[k][i]});
for(const k of ["B","F","G"])Object.keys(st[k]).forEach(i=>{if(Q[k][i])K[k](+i,st[k][i].j);else delete st[k][i]});
Object.keys(st.D).forEach(i=>{if(D[i]&&st.D[i].seq){built[i]=[...st.D[i].seq];drawD(+i);K.D(+i)}});
$("E").value=st.E||"";chkE();score();
}
