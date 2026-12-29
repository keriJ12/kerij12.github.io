{
const N=+document.body.dataset.lesson,L=LESSON,$=i=>document.getElementById(i);
loadAudio("a/l"+String(N).padStart(2,"0")+".json");
const m=s=>String(s).replace(/\{([^}]+)\}/g,'<span class="e">$1</span>').replace(/\n/g,"<br>");
const plain=s=>String(s).replace(/[{}]/g,"");
const SPK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const spk=t=>t?`<button class="spk" data-say="${esc(t)}" aria-label="Anhören">${SPK}</button>`:"";
const flip=(f,b,s)=>`<div class="card flip" tabindex="0" role="button">${spk(s)}<div class="f1">${m(f)}</div><div class="back">${m(b)}</div></div>`;
const head=s=>(s.tag?`<span class="tag${s.tagk?" k":""}">${s.tag}</span>`:"")+`<h2>${m(s.h)}</h2>`+(s.sub?`<div class="sub">${m(s.sub)}</div>`:"");
const after=[];
// Zeile mit Eingabe und sofortiger Kontrolle
const row=(k,i,left,a)=>`<form class="q ck" data-a="${esc(a)}"><b>${i+1}.</b>${left}<input type="text" lang="it" aria-label="Antwort ${i+1}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"><button>Prüfen</button><span class="a" role="status"></span></form>`;
const R={
 open:s=>`<div class="row" style="align-items:center"><div class="col" style="flex:1.4"><div style="color:var(--gold);font-weight:700">${s.ch}</div><h1>${m(s.h)}</h1><div class="sub" style="margin-top:0">${m(s.sub)}</div></div><div class="badge">${m(s.badge)}</div></div>`,
 goal:s=>`<h2>${s.h}</h2><div class="row"><div class="col" style="justify-content:center">${s.g.map((x,i)=>`<div class="num"><b>${i+1}</b><span>${m(x)}</span></div>`).join("")}</div><div class="card col" style="justify-content:center"><div class="ct">Zum Aufwärmen</div><div class="big">${s.w.map(m).join("<br>")}</div></div></div>`,
 tab:(s,k)=>head(s)+`<div class="row"><div class="col" style="flex:1.6" id="t${k}"><table><tr>${s.head.map(x=>`<th>${m(x)}</th>`).join("")}</tr>${s.rows.map(r=>`<tr>${r.map(c=>`<td>${m(c)}</td>`).join("")}</tr>`).join("")}</table><button data-hide="t${k}" style="align-self:flex-start">Rotes ausblenden</button></div>${s.tip?`<div class="card col" style="justify-content:center"><div class="ct">${m(s.tip[0])}</div><div class="big">${m(s.tip[1])}</div><div>${m(s.tip[2])}</div></div>`:""}</div>`,
 cards:s=>head(s)+`<div class="row">${s.c.map(c=>`<div class="card col"><div class="ct">${m(c[0])}</div><div>${m(c[1])}</div><div class="big">${m(c[2]||"")}</div></div>`).join("")}</div>`,
 flip:s=>head(s)+`<div class="grid${s.wide?" wide":""}" style="grid-template-columns:repeat(${s.cols||4},1fr)">${s.s.map(x=>flip(x[0],x[1],x[2]===1?plain(x[0]):x[2]===2?plain(x[1]):x[2])).join("")}</div>`,
 set:(s,k)=>{ // Karten in Gruppen, Richtung umschaltbar
   let mode=0,g=0;const per=s.per||4,G=[];for(let i=0;i<s.s.length;i+=per)G.push(s.s.slice(i,i+per));
   after.push(()=>{const box=$("g"+k);const draw=()=>{box.innerHTML=G[g].map(([it,zh,de,sp])=>{const z=zh+(de?`<br><span style="color:var(--mute);font-weight:400;font-size:.85em">${esc(de)}</span>`:"");return mode?`<div class="card flip" tabindex="0" role="button"><div class="f1">${z}</div><div class="back">${m(it)}</div></div>`:flip(it,z,sp||plain(it))}).join("");
     $("h"+k).textContent=mode?"Sag es auf Italienisch und tipp dann auf die Karte":"Was heißt das? Überleg und tipp dann auf die Karte";$("m"+k).textContent=mode?"Italienisch → Deutsch":"Deutsch → Italienisch";$("s"+k).textContent=`Weiter (${g+1} von ${G.length})`;$("s"+k).hidden=G.length<2};
     $("m"+k).onclick=()=>{mode^=1;draw()};$("s"+k).onclick=()=>{g=(g+1)%G.length;draw()};draw()});
   return head(s)+`<div class="tools"><span class="sub" id="h${k}"></span><button id="m${k}"></button><button id="s${k}"></button></div><div class="grid${per===4?" wide":""}" id="g${k}" style="grid-template-columns:repeat(${per===4?2:4},1fr)"></div>`},
 wheel:(s,k)=>{after.push(()=>wheel(s,k));return head({tag:"Spiel",...s})+`<div class="row" style="align-items:center"><div class="wheels" style="flex:1.3"><div class="wh"><div class="ptr"></div><svg id="wa${k}" viewBox="-100 -100 200 200" aria-hidden="true"></svg></div><div class="wh"><div class="ptr"></div><svg id="wb${k}" viewBox="-100 -100 200 200" aria-hidden="true"></svg></div></div><div class="col"><div class="res" id="wr${k}">Tipp auf „Drehen“</div><div class="ans" id="wx${k}"></div><div class="tools" style="justify-content:center"><button class="pri" id="wp${k}">Drehen</button><button id="ws${k}">Lösung zeigen</button></div></div></div>`},
 draw:(s,k)=>{after.push(()=>{let q=[],cur=null;$("dn"+k).onclick=()=>{if(!q.length)q=s.c.map((x,i)=>i).sort(()=>Math.random()-.5);cur=s.c[q.pop()];$("dq"+k).innerHTML=m(cur[0]);$("da"+k).textContent="";$("dl"+k).textContent=`noch ${q.length} Karten`};$("ds"+k).onclick=()=>{if(cur){$("da"+k).innerHTML=m(cur[1])}}});
   return head({tag:"Karten ziehen",...s})+`<div class="card col" style="justify-content:center;align-items:center"><div class="res" id="dq${k}">Tipp auf „Karte ziehen“</div><div class="ans" id="da${k}"></div><div class="tools" style="justify-content:center"><button class="pri" id="dn${k}">Karte ziehen</button><button id="ds${k}">Lösung zeigen</button></div><div style="color:var(--mute)" id="dl${k}">${s.c.length} Karten</div></div>`},
 err:s=>`<h2>${s.h}</h2><div class="sub">Finde zuerst selbst den Fehler und tipp dann auf die Karte</div><div class="err">${s.e.map(e=>`<div class="card bad flip" tabindex="0" role="button"><div class="big"><span style="color:var(--redt)">✗</span> ${m(e[0])}</div><div class="back good card"><b>✓ ${m(e[1])}</b><br>${m(e[2])}</div></div>`).join("")}</div>`,
 dlg:(s,k)=>{after.push(()=>{const b=$("dg"+k),ls=[...b.querySelectorAll(".ln")],lines=s.l.map(l=>[l[1],MALE.test(l[0])]);const hl=i=>ls.forEach((e,j)=>e.classList.toggle("on",i===j));
     $("dp"+k).onclick=()=>playLines(lines,hl);$("dz"+k).onclick=()=>{$("dz"+k).textContent=b.classList.toggle("nozh")?"Deutsch zeigen":"Deutsch ausblenden"};ls.forEach((e,i)=>e.onclick=()=>playLines([lines[i]],x=>hl(x<0?-1:i)))});
   return head(s)+`<div class="tools"><button class="pri" id="dp${k}">Ganzen Dialog anhören</button><button id="dz${k}">Deutsch ausblenden</button><span class="sub">Tipp auf einen Satz, um nur ihn zu hören</span></div><div id="dg${k}">${s.l.map(l=>`<div class="ln"><b>${l[0]}</b><span>${m(l[1])}<small>${m(l[2])}</small></span></div>`).join("")}</div>${s.sol?`<details class="card"><summary>Lösung</summary>${m(s.sol)}</details>`:""}`},
 talk:s=>head({tag:"Sprich laut",...s})+`<div class="row">${s.c.map(c=>`<div class="card col"><div class="ct">${m(c[0])}</div><div>${m(c[1])}</div></div>`).join("")}<div class="card col flip" tabindex="0" role="button" style="flex:1.2"><div class="ct">Beispiel (tippen)</div><div class="back" style="font-weight:500">${m(s.a)}</div></div></div>`,
 read:s=>head(s)+`<div class="row"><div class="card col" style="flex:1.2;line-height:1.7" lang="it">${m(s.p)}</div><div class="col">${s.q.map(([q,a],i)=>`<div class="q"><b>${i+1}.</b><span>${m(q)}</span><button class="r" data-show>Lösung</button><span class="a full">${m(a)}</span></div>`).join("")}</div></div>`,
 dict:(s,k)=>head({tag:"Hören und schreiben",...s})+`<div class="col">${s.s.map((t,i)=>row(k,i,`<button data-say="${esc(t)}">Anhören</button>`,t)).join("")}</div>`,
 quiz:(s,k)=>head({tag:"Kurz testen",tagk:1,...s})+`<div class="col">${s.q.map(([q,v,a],i)=>row(k,i,`<span>${esc(q)} ${v&&v!=="?"?`<span style="color:var(--mute)">(${esc(v)})</span>`:""}</span>`,a)).join("")}</div>`,
 hw:s=>`<h1>${s.h}</h1><ul class="b">${s.l.map(x=>`<li>${m(x)}</li>`).join("")}</ul><div class="tools"><a class="btn pri" href="l${String(N).padStart(2,"0")}-practice.html">Übungen machen</a>${N>=10&&N<=12?`<a class="btn" href="nomen.html">Tricks für Nomen</a>`:""}</div><div style="margin-top:auto;font-size:1.1em">${s.next?`<b>So geht’s weiter:</b> ${m(s.next)}`:""}</div>`
};
function wheel(s,k){
  const A=PERS,B=s.v,C=["#0c4a35","#c8202f","#f6c945","#5f6963"];
  const draw=(el,it)=>{const n=it.length,a=2*Math.PI/n;el.innerHTML=it.map((t,i)=>{const p=i*a-Math.PI/2-a/2,q=p+a,f=x=>x.toFixed(2),c=n%4===1&&i===n-1?C[1]:C[i%4];
    if(n===1)return `<circle r="95" fill="${C[0]}"/><text fill="#fff" font-size="20" font-weight="700" text-anchor="middle" y="-45">${t}</text>`;
    return `<path d="M0 0L${f(95*Math.cos(p))} ${f(95*Math.sin(p))}A95 95 0 0 1 ${f(95*Math.cos(q))} ${f(95*Math.sin(q))}Z" fill="${c}"/><text transform="rotate(${i*360/n-90}) translate(56 0)" fill="${c===C[2]?"#1b211d":"#fff"}" font-size="14" font-weight="700" text-anchor="middle" dominant-baseline="middle">${t}</text>`}).join("")+'<circle r="10" fill="#fff"/>'};
  draw($("wa"+k),A);draw($("wb"+k),B);let r=[0,0],pick=null;
  $("wp"+k).onclick=()=>{const i=Math.floor(Math.random()*A.length),j=Math.floor(Math.random()*B.length);
    r[0]+=1440-((r[0]%360)+i*360/A.length)%360;r[1]+=1800-((r[1]%360)+j*360/B.length)%360;
    $("wa"+k).style.transform=`rotate(${r[0]}deg)`;$("wb"+k).style.transform=`rotate(${r[1]}deg)`;$("wr"+k).textContent="…";$("wx"+k).textContent="";
    const p=pick=[A[i],B[j]],done=()=>{if(pick===p)$("wr"+k).textContent=p[0]+" + "+p[1]};matchMedia("(prefers-reduced-motion:reduce)").matches?done():setTimeout(done,2400)};
  $("ws"+k).onclick=()=>{if(pick)$("wx"+k).textContent="✓ "+pick[0]+" "+conj(...pick)};
}
$("stage").innerHTML=L.deck.map((s,k)=>{
  return `<section class="sl${s.t==="open"||s.t==="hw"?" dk":""}">${R[s.t](s,k)}${s.n&&s.t!=="open"&&s.t!=="hw"?`<p class="tipp"><b>Tipp:</b> ${esc(s.n)}</p>`:s.n&&s.t==="open"?`<p class="sub intro">${esc(s.n)}</p>`:""}</section>`}).join("")+`<div class="foot">${L.deck[0].ch}</div>`;
after.forEach(f=>f());
const S=[...document.querySelectorAll(".sl")];let cur=0;
// Am Computer: Inhalt verkleinern, bis er passt
const small=matchMedia("(max-width:760px),(max-height:480px)");
function fit(){const s=S[cur];s.style.removeProperty("--u");if(small.matches)return;for(let u=.96;s.scrollHeight>s.clientHeight+2&&u>=.7;u-=.04)s.style.setProperty("--u",u+"cqw")}
addEventListener("resize",fit);document.fonts&&document.fonts.ready.then(fit);$("stage").addEventListener("click",()=>setTimeout(fit));
function go(i){cur=Math.max(0,Math.min(S.length-1,i));S.forEach((s,k)=>s.classList.toggle("on",k===cur));S[cur].scrollTop=0;fit();
  $("cnt").textContent=(cur+1)+" / "+S.length;PROG.slide(N,cur,S.length);
  document.querySelector(".foot").hidden=S[cur].classList.contains("dk");$("prev").disabled=!cur;$("next").disabled=cur===S.length-1;
  if(location.hash!=="#s"+(cur+1))history.replaceState(null,"","#s"+(cur+1))}
$("prev").onclick=()=>go(cur-1);$("next").onclick=()=>go(cur+1);
addEventListener("keydown",e=>{const f=e.target.closest?.(".flip");if(f&&(e.key==="Enter"||e.key===" ")){if(e.target===f){e.preventDefault();f.classList.toggle("open")}return}
  if(e.target.matches?.("input"))return;if(["ArrowRight","PageDown"].includes(e.key))go(cur+1);else if(["ArrowLeft","PageUp"].includes(e.key))go(cur-1);});
const fromHash=()=>{const x=location.hash.match(/^#s(\d+)$/);return x?+x[1]-1:0};addEventListener("hashchange",()=>go(fromHash()));
document.addEventListener("click",e=>{const b=e.target.closest("button");if(b){if(b.dataset.show!==undefined)b.closest(".q").classList.toggle("show");if(b.dataset.hide)b.textContent=$(b.dataset.hide).classList.toggle("hideE")?"Rotes zeigen":"Rotes ausblenden";return}const f=e.target.closest(".flip");if(f)f.classList.toggle("open")});
let tx=null;$("stage").addEventListener("touchstart",e=>{tx=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});
$("stage").addEventListener("touchend",e=>{if(!tx)return;const t=e.changedTouches[0],dx=t.clientX-tx[0],dy=t.clientY-tx[1];tx=null;if(Math.abs(dx)>70&&Math.abs(dx)>2*Math.abs(dy))go(cur+(dx<0?1:-1))});
document.addEventListener("submit",e=>{const f=e.target.closest(".ck");if(!f)return;e.preventDefault();const v=f.querySelector("input").value,a=f.dataset.a,o=f.querySelector(".a");if(!v.trim())return;
  const x=t=>norm(t).replace(/ (und|e) /g," "),ok=x(v)===x(a);f.classList.add("show");f.classList.toggle("no",!ok);o.textContent=ok?"✓ Richtig!":(bare(v)===bare(a)?"Fast! Achte auf Akzent und Apostroph: ":"✗ Richtig ist: ")+a;setTimeout(fit)});
accents();
go(fromHash());
}
