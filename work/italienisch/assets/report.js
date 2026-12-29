// 進度整理：家長總覽與可複製的報告共用
var ZH=["發音與字母","essere 與主詞代名詞","問句與寒暄","avere、年齡與數字 0–25","國籍形容詞","Lezione 1 總複習","-are 動詞","-ere 動詞與 bere","否定 non","數字到 100 與價格","名詞與 un、uno、una、un'","il、lo、la、l' 與 mi piace","複數 i、gli、le","介系詞與點餐","Lezione 2 總複習","模擬考"];
var SKZH={"Hören":"聽力","Lesen":"閱讀","Grammatik":"文法","Übersetzen":"翻譯"};
var SUMMARY=P=>{const les=LESSONS.map(L=>{const x=P.l[L.n]||{},p=x.p;return {n:L.n,t:ZH[L.n],S:L.s.length,sl:Math.min(x.sl||0,L.s.length),p,tot:L.tot,at:Math.max(x.at||0,p?.at||0)}});
  const sk={};les.forEach(l=>l.p&&Object.entries(l.p.sk||{}).forEach(([k,[a,b]])=>{const s=sk[k]=sk[k]||[0,0];s[0]+=a;s[1]+=b}));
  const days=Object.entries(P.d).sort((a,b)=>a[0]<b[0]?1:-1);
  const weak=les.filter(l=>l.p&&l.p.fn>=10&&l.p.f/l.p.fn<.7).sort((a,b)=>a.p.f/a.p.fn-b.p.f/b.p.fn);
  return {les,sk,days,weak,done:les.filter(l=>l.sl>=l.S&&l.p&&l.p.fn>=l.tot).length}};
var pct=(a,b)=>b?Math.round(a/b*100)+"%":"–";
var REPORT=P=>{const s=SUMMARY(P);return ["義大利文學習進度（"+PROG.today()+"）",`完成 ${s.done}/${LESSONS.length} 堂`,
  "最近學習："+(s.days.slice(0,7).map(([d,m])=>`${d} ${Math.round(m)} 分鐘`).join("、")||"還沒有紀錄"),
  ...s.les.filter(l=>l.p||l.sl>1).map(l=>`第 ${l.n} 堂 ${l.t}：講解 ${Math.min(l.sl,l.S)}/${l.S} 頁`+(l.p?`，練習第一次就對 ${l.p.f}/${l.p.fn}，目前 ${l.p.s}/${l.tot}`:"")),
  "各項第一次答對率："+(Object.entries(s.sk).map(([k,[a,b]])=>SKZH[k]+" "+pct(a,b)).join("、")||"還沒有資料")].join("\n")};
