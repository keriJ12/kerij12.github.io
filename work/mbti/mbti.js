// 影片捲到畫面中才播放、離開就暫停；減少動態偏好時不自動播放
(function(){const vs=[...document.querySelectorAll('.mb-card video')];if(!vs.length)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches){vs.forEach(v=>{v.controls=true});return}
if(!('IntersectionObserver'in window)){vs.forEach(v=>{v.preload='metadata';v.play().catch(()=>{})});return}
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(v.preload==='none')v.preload='auto';v.play().catch(()=>{})}else v.pause()}),{threshold:.5});
vs.forEach(v=>io.observe(v))})();
