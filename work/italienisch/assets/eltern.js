(()=>{
const $=i=>document.getElementById(i),esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const when=t=>t?new Date(t).toLocaleString("zh-TW",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}):"";
let open=new Set();
function render(P,mode){const s=SUMMARY(P);
  $("mode").textContent={wait:"正在讀取進度…",sync:"進度已同步。其他裝置上的練習會自動出現在這裡。",local:"示範版：進度只存在這台裝置的瀏覽器裡。",noWrite:"這個帳號沒有儲存權限，下面的進度只存在這台裝置。"}[mode];
  const last=Math.max(0,...s.les.map(l=>l.at)),wk=s.days.filter(([d])=>Date.now()-new Date(d+"T12:00")<7*864e5).reduce((a,[,m])=>a+m,0);
  $("top").innerHTML=last?`<div class="tiles"><div><b>${s.done} / ${LESSONS.length}</b>完成的堂數</div><div><b>${Math.round(wk)} 分</b>最近 7 天</div><div><b class="sm">${when(last)}</b>最後一次學習</div></div>`:'<p class="empty">還沒有練習紀錄。開始練習以後，這裡會自動更新。</p>';
  const sk=Object.entries(s.sk);
  $("weak").innerHTML=(sk.length?`<table><tr><th>項目</th><th>第一次就答對</th></tr>${sk.map(([k,[a,b]])=>`<tr><td>${SKZH[k]||esc(k)}</td><td>${pct(a,b)}（${+a}/${+b}）</td></tr>`).join("")}</table>`:'<p class="hint">做過練習以後才看得出來。</p>')+
    (s.weak.length?`<p><b>建議回頭複習：</b>${s.weak.map(l=>`第 ${l.n} 堂 ${l.t}（${pct(l.p.f,l.p.fn)}）`).join("、")}</p>`:"")+"";
  $("les").innerHTML=s.les.map(l=>{const p=l.p,any=l.sl>1||p;return `<details class="ld" data-n="${l.n}"${open.has(l.n)?" open":""}><summary><b>第 ${l.n} 堂</b> ${l.t}<small>${any?[l.sl>=l.S?"講解看完":`講解 ${l.sl}/${l.S} 頁`,p?`練習第一次對 ${+p.f}/${+p.fn}，目前 ${+p.s}/${l.tot}`:"練習還沒做"].filter(Boolean).join("；"):"還沒開始"}</small></summary>${p?`<p class="hint">最後練習：${when(p.at)}，第 ${+p.n||1} 輪。</p>${p.w?.length?`<table><tr><th>題目</th><th>第一次的答案</th><th>正確答案</th><th>後來</th></tr>${p.w.map(w=>`<tr><td><b>${esc(w[0])}</b> ${esc(w[1])}</td><td class="no">${esc(w[2])}</td><td class="ok">${esc(w[3])}</td><td>${w[4]?"已改對":"還沒改對"}</td></tr>`).join("")}</table>`:"<p>做過的題目第一次就全對。</p>"}${p.E?.trim()?`<p><b>寫作：</b></p><p class="wr" lang="it">${esc(p.E)}</p>`:""}`:'<p class="hint">還沒有練習紀錄。</p>'}</details>`}).join("");
  $("days").innerHTML=s.days.length?`<table><tr><th>日期</th><th>學習時間</th></tr>${s.days.slice(0,14).map(([d,m])=>`<tr><td>${esc(d)}</td><td>${m<1?"不到 1":Math.round(m)} 分鐘</td></tr>`).join("")}</table>`:'<p class="hint">還沒有紀錄。</p>';
  $("pv").checked=PROG.preview()}
$("les").addEventListener("toggle",e=>{const d=e.target;if(d.dataset?.n!==undefined)d.open?open.add(+d.dataset.n):open.delete(+d.dataset.n)},true);
$("pv").onchange=()=>PROG.setPreview($("pv").checked);
$("copy").onclick=async()=>{const t=REPORT(PROG.get());try{await navigator.clipboard.writeText(t);$("msg").textContent="已複製。"}catch(e){$("msg").textContent=t}};
$("reset").onclick=()=>{$("ask").returnValue="no";$("ask").showModal()};
$("ask").onclose=async()=>{if($("ask").returnValue==="ok"){await PROG.reset();$("msg").textContent="進度已清除。"}};
PROG.on(render);
})();
