(()=>{
const $=i=>document.getElementById(i),esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const NN=n=>String(n).padStart(2,"0"),deck=(n,s)=>`l${NN(n)}.html${s>1?"#s"+s:""}`,prac=n=>`l${NN(n)}-practice.html`;
const ROUND=[["Zum Start",[0]],["Lezione 1",[1,2,3,4,5]],["Lezione 2",[6,7,8,9,10,11,12,13,14]],["Probe-Schularbeit",[15]]];
function steps(P,n){const L=KURS[n],x=P.l[n]||{},p=x.p&&(x.p.T||L.tot)===L.tot?x.p:null;return {read:(x.sl||0)>=L.s.length,sl:x.sl||0,p,prac:!!p&&(p.fn||0)>=L.tot}}
function render(P,mode){
  const st=KURS.map(L=>steps(P,L.n)),n=DEMO.find(k=>!(st[k].read&&st[k].prac));
  $("map").innerHTML=ROUND.map(([r,ns])=>`<h3>${r}</h3>`+ns.map(k=>{const x=st[k],Q=KURS[k],c=(d,p)=>d?"done":p?"part":"";if(!DEMO.includes(k))return `<div class="les zu"><span class="n">${k}</span><span>${esc(Q.t)}</span><span class="act st"><small>nicht in der Demo</small></span></div>`;return `<div class="les${k===n?" cur":""}"><span class="n">${k}</span><span>${esc(Q.t)}</span><span class="act st"><a class="btn ${c(x.read,x.sl>1)}" href="${deck(k)}">Erklärung<small>${x.read?"fertig":x.sl>1?`Seite ${x.sl} von ${Q.s.length}`:Q.s.length+" Seiten"}</small></a><a class="btn ${c(x.prac,x.p?.done)}" href="${prac(k)}">Übungen<small>${x.p?`${x.p.s} von ${Q.tot} Punkten`:Q.tot+" Punkte"}</small></a></span></div>`}).join("")).join("");
  $("mode").textContent=PROG.preview()?"Ansichtsmodus: Auf diesem Gerät wird nichts aufgezeichnet.":{wait:"Fortschritt wird geladen …",sync:"Dein Fortschritt wird automatisch gespeichert. Deine Eltern können ihn in der Übersicht sehen.",local:"Dein Fortschritt ist nur auf diesem Gerät gespeichert.",noWrite:"Dein Fortschritt ist nur auf diesem Gerät gespeichert."}[mode];
  $("rep").hidden=mode==="sync"||mode==="wait"}
$("rep").onclick=async()=>{const t=REPORT(PROG.get());try{await navigator.clipboard.writeText(t);$("repM").textContent="Kopiert! Du kannst den Bericht jetzt deinen Eltern schicken."}catch(e){$("repM").textContent=t}};
PROG.on(render);addEventListener("pageshow",e=>{if(e.persisted)location.reload()});
})();
