// Fortschritt: auf dem Gerät gespeichert und, wenn möglich, über den Kurs synchronisiert.
var PROG=(()=>{
const K="it-demo-prog",LSG={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
const empty=()=>({e:0,l:{},v:{},d:{}});
let P=empty(),db=null,mode="wait",t=0,busy=false,again=false,subs=[],lastSnap="";
try{const x=JSON.parse(LSG.get(K)||"null");if(x&&x.l)P=Object.assign(empty(),x)}catch(e){}
const preview=()=>LSG.get("it-demo-preview")==="1";
// Zusammenführen: bei Übungen zählt der neuere Stand, bei Wörtern pro Wort, bei Minuten der höhere Wert
function merge(a,b){if((b.e||0)>(a.e||0))return clone(b);if((a.e||0)>(b.e||0))return clone(a);const r=clone(a);
  for(const n in b.l||{}){const x=r.l[n]||{},y=b.l[n],z={...x};z.S=Math.max(x.S||0,y.S||0);z.sl=Math.max(x.sl||0,y.sl||0);if((y.at||0)>(x.at||0)){z.at=y.at;z.pos=y.pos}if(y.p&&(!x.p||(y.p.at||0)>(x.p.at||0)))z.p=y.p;z.b=Math.max(x.b||0,y.b||0);r.l[n]=z}
  for(const w in b.v||{})if(!r.v[w]||(b.v[w][2]||0)>(r.v[w][2]||0))r.v[w]=b.v[w];
  for(const d in b.d||{})r.d[d]=Math.max(r.d[d]||0,b.d[d]);return r}
const clone=o=>JSON.parse(JSON.stringify(o));
const canon=o=>JSON.stringify(o,(k,v)=>v&&typeof v==="object"&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a<b?-1:1)):v);
const tell=()=>subs.forEach(f=>f(P,mode));
function adopt(n){if((n.e||0)>(P.e||0))for(let i=0;i<16;i++){const k="it-demo-l"+String(i).padStart(2,"0");LSG.del(k);LSG.del(k+"b")}P=n;LSG.set(K,JSON.stringify(P))}
async function push(force){if(!db||(preview()&&!force))return;if(busy){again=true;return}busy=true;const s=canon(P);
  if(s!==lastSnap){try{await db.doc("progress/main").set(JSON.parse(s));lastSnap=s;if(mode!=="sync"){mode="sync";tell()}}catch(e){mode="noWrite";tell()}}
  busy=false;if(again){again=false;push()}}
function save(){if(preview())return;const o=LSG.get(K);if(o)try{P=merge(P,JSON.parse(o))}catch(e){}LSG.set(K,JSON.stringify(P));tell();clearTimeout(t);t=setTimeout(push,1200)}
addEventListener("pagehide",()=>{clearTimeout(t);push()});
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
// Lernzeit: zählt nur, wenn die Seite sichtbar ist und in der letzten Minute benutzt wurde
let act=Date.now();["pointerdown","keydown","scroll"].forEach(e=>addEventListener(e,()=>act=Date.now(),{passive:true,capture:true}));
function clock(){setInterval(()=>{if(!document.hidden&&Date.now()-act<60000&&!preview()){P.d[today()]=Math.round(((P.d[today()]||0)+.5)*10)/10;save()}},30000)}
(async()=>{const no=()=>{if(mode==="wait"){mode="local";tell()}};const T=setTimeout(no,10000);let D=null;try{D=null}catch(e){}
  if(!D){clearTimeout(T);no();return}
  D.doc("progress/main").onSnapshot(s=>{clearTimeout(T);const r=s.exists?s.data():null;lastSnap=r?canon(r):"";if(r)adopt(merge(P,r));mode="sync";db=D;tell();if(canon(P)!==lastSnap&&(Object.keys(P.l).length||Object.keys(P.v).length||P.e))push()},()=>{clearTimeout(T);mode="local";db=null;tell()})})();
// Wörter: je Richtung ein eigener Stand [Stufe 0–5, fällig am Tag, Zeitpunkt, Fehler]. "d" Deutsch → Italienisch liegt unter dem Wort,
// "i" Italienisch → Deutsch unter "<"+Wort. Ältere Stände (4 Felder) galten für beide Richtungen und zählen deshalb für beide.
const NIL=[0,0,0,0],day=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const st=(w,r)=>{const o=P.v[w];if(r==="d")return o||NIL;return P.v["<"+w]||(o&&o.length<5?[o[0],o[1],o[2],0]:NIL)};
const due=(w,r)=>{const s=st(w,r);return s[0]>0&&s[1]<=day()};
return {st,day,due,any:w=>st(w,"i")[0]>0||st(w,"d")[0]>0,seen:w=>st(w,"i")[0]>0&&st(w,"d")[0]>0,firm:w=>st(w,"i")[0]>=3&&st(w,"d")[0]>=3,dueAny:w=>due(w,"i")||due(w,"d"),
 word(w,r,v){const o=P.v[w];if(o&&o.length<5&&!P.v["<"+w])P.v["<"+w]=[o[0],o[1],o[2],0];if(r==="i")P.v["<"+w]=v.slice(0,4);else P.v[w]=[...v.slice(0,4),1];
  if(r==="i"&&o&&o.length<5)P.v[w]=[...o,1];save()},
 art(w,ok){const o=P.v["#"+w]||[0,0,0,0];P.v["#"+w]=[ok?1:0,0,Date.now(),(o[3]||0)+(ok?0:1)];save()},
 // Merkliste unter "!"+Wort: [gemerkt, fehlerfreie Runden in Folge, Zeitpunkt, selbst gemerkt]. Ohne Eintrag zählen frühere Fehler.
 mark:w=>P.v["!"+w]||[(st(w,"i")[3]||0)+(st(w,"d")[3]||0)>0?1:0,0,0,0],
 setMark(w,on,run,own){P.v["!"+w]=[on?1:0,run||0,Date.now(),own?1:0];save()},
 get:()=>P,mode:()=>mode,preview,today,merge,clock,
 on(f){subs.push(f);f(P,mode)},
 setPreview(v){v?LSG.set("it-demo-preview","1"):LSG.del("it-demo-preview");tell()},
 slide(n,i,S){const x=P.l[n]||{};x.S=S;x.sl=Math.max(x.sl||0,i+1);x.pos=i+1;x.at=Date.now();P.l[n]=x;save()},
 practice(n,p){const x=P.l[n]||{};p.at=Date.now();x.p=p;x.b=Math.max(x.b||0,p.s);P.l[n]=x;save()},
 async reset(){const n=empty();n.e=Date.now();adopt(n);tell();await push(true)}};
})();
