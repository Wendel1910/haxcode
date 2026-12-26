// Páginas: site de vendas, painel do cliente, login e painel admin.
// Identidade Haxcode v1.0 — tinta #0A0C0E, grafite #11151A, papel #F4F1EA, sinal #FF5A1F. Archivo/JetBrains Mono.
const CSS = `
:root{
  --bg:#0A0C0E;--bg2:#11151A;--card:#11151A;--card2:#161B21;--line:#23272E;--line2:#2E343D;
  --txt:#F4F1EA;--mut:#9AA3AB;--a:#FF5A1F;--a2:#FF7A3D;--b:#FF5A1F;--b2:#FF7A3D;
  --sun:#F4F1EA;--ok:#34d399;--warn:#fbbf24;--bad:#ff6b7a;
  --display:"Archivo",ui-sans-serif,system-ui,sans-serif;
  --sans:"Archivo",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;
  --mono:"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,monospace;
  --ease:cubic-bezier(.2,.8,.2,1);
}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth}
body{font:15px/1.6 var(--sans);background:var(--bg);color:var(--txt);-webkit-font-smoothing:antialiased;overflow-x:hidden}
body:before{content:"";position:fixed;inset:0;z-index:-2;background:
  radial-gradient(900px 520px at 85% -10%,#FF5A1F33,transparent 60%),
  radial-gradient(700px 420px at -10% 35%,#FF5A1F14,transparent 60%),
  radial-gradient(600px 400px at 50% 110%,#FF5A1F22,transparent 60%)}
a{color:inherit;text-decoration:none}
.mut{color:var(--mut)}.ok{color:var(--ok)}.warn{color:var(--warn)}.bad{color:var(--bad)}
.wrap{max-width:1180px;margin:0 auto;padding:0 24px}
h1,h2,h3{font-family:var(--display);letter-spacing:-.03em;font-weight:800;line-height:1.08}
h2{font-size:clamp(28px,3.6vw,42px)}
.lead{color:var(--mut);margin:14px auto 44px;max-width:580px;font-size:16.5px;text-align:center}
section{padding:84px 0;position:relative}
input,select,textarea{font:inherit;color:var(--txt);background:#11151A;border:1.5px solid var(--line2);border-radius:12px;padding:11px 14px;width:100%;outline:none;transition:border-color .15s,box-shadow .15s}
input:focus,select:focus,textarea:focus{border-color:var(--a);box-shadow:0 0 0 4px #FF5A1F33}
label{display:block;font-size:12.5px;color:var(--mut);margin:0 0 6px;font-weight:600}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;font:inherit;font-weight:700;border:0;border-radius:99px;padding:11px 22px;cursor:pointer;color:#fff;background:var(--a);box-shadow:0 10px 28px -10px #FF5A1F66;transition:transform .15s var(--ease),filter .15s,box-shadow .15s}
.btn:hover{transform:translateY(-2px);filter:brightness(1.12);box-shadow:0 16px 36px -10px #FF5A1F99}
.btn:active{transform:translateY(0)}
.btn.lg{padding:15px 30px;font-size:16px}
.btn.sm{padding:7px 15px;font-size:13px}
.btn.ghost{background:transparent;border:1.5px solid var(--line2);box-shadow:none;color:var(--txt)}
.btn.ghost:hover{background:#ffffff0d;border-color:var(--a2);filter:none}
.btn.danger{background:#3b1614;color:var(--bad);box-shadow:none}
.btn:disabled{opacity:.55;cursor:wait;transform:none}
.card{background:linear-gradient(180deg,#ffffff08,transparent 40%),var(--card);border:1px solid var(--line);border-radius:20px;padding:22px;box-shadow:0 20px 40px -28px #000}
.card:hover{border-color:var(--line2)}
.grad{color:var(--txt)}
em.grad{color:var(--b2)}
@keyframes shimmer{to{background-position:200% 0}}
.badge{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:700;padding:5px 12px;border-radius:99px;background:#1C130C;color:var(--sun);border:1px solid #FF5A1F55}
.badge.ok{background:#0f3a2b;color:var(--ok);border-color:#34d39955}
.badge.warn{background:#2e2a08;color:var(--warn);border-color:#fbbf2455}
.badge.bad{background:#3d1514;color:var(--bad);border-color:#ff6b7a55}
code,.mono{font-family:var(--mono);font-size:13px}
code{background:#11151A;border:1px solid var(--line);padding:2px 7px;border-radius:7px;word-break:break-all;color:#F4F1EA}
table{width:100%;border-collapse:collapse}
th{font-size:11.5px;text-transform:uppercase;letter-spacing:.08em;color:var(--mut);font-weight:700;text-align:left;padding:10px 12px;border-bottom:1.5px solid var(--line)}
td{padding:12px;border-bottom:1px solid #23272E;vertical-align:middle}
tr:last-child td{border-bottom:0}
.tw{overflow-x:auto}
.bar{height:10px;background:#23272E;border-radius:99px;overflow:hidden}
.bar>i{display:block;height:100%;background:linear-gradient(90deg,var(--a),var(--sun));border-radius:99px;transition:width .6s var(--ease)}
.modal{position:fixed;inset:0;background:#000b;backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;padding:18px;z-index:60}
.modal.on{display:flex}
.modal .box{background:var(--card2);border:1px solid var(--line2);border-radius:24px;padding:28px;width:100%;max-width:440px;max-height:90vh;overflow:auto;box-shadow:0 30px 80px -20px #000;animation:pop .3s var(--ease)}
@keyframes pop{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}
.toast{position:fixed;bottom:22px;right:22px;background:#11151A;color:#fff;border:1.5px solid var(--a);padding:12px 18px;border-radius:14px;z-index:99;box-shadow:0 14px 40px -10px #000;display:none;font-weight:600;animation:pop .25s var(--ease)}
::selection{background:var(--a);color:#fff}
::-webkit-scrollbar{height:9px;width:9px}::-webkit-scrollbar-thumb{background:#2E343D;border-radius:9px}::-webkit-scrollbar-track{background:transparent}
/* logo */
.logo{font-family:var(--display);font-weight:900;font-size:20px;letter-spacing:-.03em;text-transform:uppercase;display:flex;align-items:center;gap:11px}
.logo i{width:32px;height:32px;flex:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'%3E%3Crect x='8' y='8' width='496' height='496' rx='112' fill='%2311151A'/%3E%3Crect x='8' y='8' width='496' height='496' rx='112' fill='none' stroke='%2323272E' stroke-width='4'/%3E%3Crect x='112' y='112' width='60' height='288' rx='12' fill='%23F4F1EA'/%3E%3Crect x='340' y='112' width='60' height='288' rx='12' fill='%23F4F1EA'/%3E%3Cpath d='M208 208 L288 256 L208 304' fill='none' stroke='%23FF5A1F' stroke-width='44' stroke-linecap='round' stroke-linejoin='round'/%3E%3Crect x='208' y='368' width='112' height='26' rx='6' fill='%23FF5A1F'/%3E%3C/svg%3E") center/contain no-repeat}
.logo span b{color:var(--b2);font-weight:900}
/* reveal on scroll */
.rv{opacity:0;transform:translateY(26px);transition:opacity .7s var(--ease),transform .7s var(--ease)}
.rv.in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){.rv{opacity:1;transform:none;transition:none}.grad{animation:none}}
/* cursor */
.cur,.cur-ring{position:fixed;top:0;left:0;pointer-events:none;z-index:200;border-radius:50%;display:none}
.cur{width:8px;height:8px;background:var(--b);transform:translate(-50%,-50%)}
.cur-ring{width:36px;height:36px;border:1.5px solid #FF5A1F99;transform:translate(-50%,-50%);transition:width .2s,height .2s,border-color .2s}
.cur-ring.big{width:58px;height:58px;border-color:var(--b2)}
@media(pointer:fine){.cur,.cur-ring{display:block}}
/* grain */
.grain{position:fixed;inset:-100px;z-index:3;pointer-events:none;opacity:.05;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E");animation:grain 8s steps(10) infinite}
@keyframes grain{0%,100%{transform:translate(0,0)}20%{transform:translate(-30px,20px)}40%{transform:translate(20px,-30px)}60%{transform:translate(-20px,-20px)}80%{transform:translate(30px,30px)}
`;
const shell = (title, body, js, extraCss = "", extraHead = "") => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>${extraHead}<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,500;0,600;0,700;0,800;0,900;1,700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet"><style>${CSS}${extraCss}</style></head><body>${body}<div class="toast" id="toast"></div><div class="cur" id="cur"></div><div class="cur-ring" id="curRing"></div><div class="grain"></div><script>${COMMON}\n${js}</script></body></html>`;

const COMMON = `
const f=n=>Math.round(n).toLocaleString('pt-BR');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brl=c=>(c/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const reais=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const dt=t=>t?new Date(t).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'}):'sem validade';
const dd=t=>t?new Date(t).toLocaleDateString('pt-BR'):'sem validade';
const tk=n=>n>=1e9?(n/1e9).toLocaleString('pt-BR',{maximumFractionDigits:2})+' bilhão':(n/1e6).toLocaleString('pt-BR',{maximumFractionDigits:1})+' milhões';
const $=id=>document.getElementById(id);
const J=(u,b)=>fetch(u,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b||{})}).then(async r=>({ok:r.ok,status:r.status,d:await r.json().catch(()=>({}))}));
function toast(m,bad){const t=$('toast');t.textContent=m;t.style.borderColor=bad?'#ff6b7a':'#FF5A1F';t.style.display='block';clearTimeout(window._t);window._t=setTimeout(()=>t.style.display='none',3200)}
const CALL=63500;
const dur=(bal,mult)=>{const calls=bal/(CALL*mult),lo=calls/300,hi=calls/150;const t=h=>h>=1?h.toFixed(1).replace('.0','')+' h':Math.max(1,Math.round(h*60))+' min';return t(lo)+' a '+t(hi)};
/* reveal on scroll */
const _io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');_io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>_io.observe(el));
/* custom cursor */
if(matchMedia('(pointer:fine)').matches){const c=$('cur'),r=$('curRing');let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;c.style.left=mx+'px';c.style.top=my+'px'});(function loop(){rx+=(mx-rx)*.16;ry+=(my-ry)*.16;r.style.left=rx+'px';r.style.top=ry+'px';requestAnimationFrame(loop)})();document.querySelectorAll('a,button,.card,select,input').forEach(el=>{el.addEventListener('mouseenter',()=>r.classList.add('big'));el.addEventListener('mouseleave',()=>r.classList.remove('big'))});}
`;

// ------------------------------------------------------------------ SITE DE VENDAS
export const landingPage = (site = {}) => {
  const escL = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const brand = site.brand || "Haxcode";
  const headline = site.headline || "Tokens de Claude direto no seu Claude Code";
  const desc = site.sub || "Compre um pacote, receba a sua chave em minutos e use Opus e Fable com saldo que você acompanha em tempo real.";
  const url = site.url || "";
  const head = `<meta name="description" content="${escL(headline)} — ${escL(desc)}"><meta property="og:type" content="website"><meta property="og:title" content="${escL(brand)} · Tokens Claude"><meta property="og:description" content="${escL(desc)}">${url ? `<meta property="og:url" content="${escL(url)}"><link rel="canonical" href="${escL(url)}">` : ""}<meta name="twitter:card" content="summary_large_image">`;
  return shell("Tokens Claude", `
<style>
.nav{position:fixed;top:0;left:0;right:0;z-index:40;background:#0A0C0Eb8;backdrop-filter:blur(16px);border-bottom:1px solid #ffffff0d}
.nav .wrap{display:flex;align-items:center;justify-content:space-between;height:68px}
.links{display:flex;gap:28px;font-family:var(--mono);font-size:12.5px;letter-spacing:.04em;color:var(--mut)}
.links a{transition:color .2s}.links a:hover{color:var(--b2)}
.hero{position:relative;padding:168px 0 60px;overflow:hidden}
#gl{position:fixed;inset:0;width:100%;height:100%;z-index:0;opacity:0;transition:opacity 1.4s ease}
section,footer{position:relative;z-index:1}
#gl.ready{opacity:1}
.hero .wrap{position:relative;z-index:2;display:grid;grid-template-columns:1.05fr .95fr;gap:52px;align-items:center}
.hud{font-family:var(--mono);font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:var(--b2);display:flex;gap:12px;align-items:center;margin-bottom:22px}
.hud:before{content:"";width:8px;height:8px;border-radius:50%;background:var(--b);box-shadow:0 0 12px var(--b);animation:blink 1.6s infinite}
@keyframes blink{50%{opacity:.25}}
h1{font-size:clamp(44px,5.6vw,76px);line-height:1.02;letter-spacing:-.035em;font-weight:900}
h1 .grad{font-style:normal}
.sub{margin:24px 0 32px;color:var(--mut);font-size:17px;line-height:1.65;max-width:520px}
.sub code{font-size:14px;color:var(--b2);background:#FF5A1F14;border-color:#FF5A1F33}
.cta{display:flex;gap:14px;flex-wrap:wrap}
.cta .btn.lg{box-shadow:0 14px 36px -10px #FF5A1F88}
.cta .btn.lg:hover{box-shadow:0 18px 44px -10px #FF5A1Fbb}
.hero .note{margin-top:18px;font-size:13.5px;color:var(--mut);font-family:var(--mono)}
.stats{display:flex;gap:38px;margin-top:52px;flex-wrap:wrap}
.stat b{font-family:var(--mono);font-size:20px;color:var(--b2);display:block;font-weight:700}
.stat span{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--mut)}
.term{background:#11151Ae6;backdrop-filter:blur(14px);border:1px solid var(--line2);border-radius:18px;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.65),0 0 70px #FF5A1F33;position:relative}
.term .h{display:flex;align-items:center;gap:8px;padding:13px 16px;border-bottom:1px solid var(--line);background:#ffffff05;font-family:var(--mono);font-size:12px;color:var(--mut)}
.term .h b{width:11px;height:11px;border-radius:50%;background:#23272E}
.term .h b:nth-child(1){background:#ff5f57}.term .h b:nth-child(2){background:#febc2e}.term .h b:nth-child(3){background:#28c840}
.term .h .right{margin-left:auto;color:var(--ok);font-weight:600}
.term pre{padding:20px 22px;font-family:var(--mono);font-size:13.5px;line-height:1.9;min-height:270px;white-space:pre-wrap;word-break:break-all;color:#C9CDD2}
.term .c{color:#6B747E}.term .g{color:#7ee0b0}.term .p{color:#F4F1EA}.term .o{color:var(--b2)}
.cursor{display:inline-block;width:8px;height:16px;background:var(--b);vertical-align:-2px;animation:blink 1s steps(1) infinite}
.term .copy{margin:0 22px 20px;width:calc(100% - 44px)}
.chips{display:flex;gap:10px;margin-top:16px;flex-wrap:wrap}
.chip{font-family:var(--mono);font-size:11.5px;padding:7px 12px;border-radius:99px;border:1px solid var(--line);background:#FF5A1F14;color:var(--sun)}
.chip b{color:var(--ok)}
.ticker{margin-top:64px;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:15px 0;overflow:hidden;white-space:nowrap;position:relative;z-index:2}
.ticker-track{display:inline-block;animation:marquee 28s linear infinite;font-family:var(--mono);font-size:13px;color:var(--mut)}
.ticker-track b{color:var(--b2);font-weight:700}
@keyframes marquee{to{transform:translateX(-50%)}}
.g3{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px}
.step b{display:flex;width:44px;height:44px;border-radius:13px;align-items:center;justify-content:center;background:var(--a);color:#fff;font-family:var(--mono);font-size:17px;margin-bottom:16px;box-shadow:0 8px 22px -8px #FF5A1Faa}
.step h3{font-size:18px;margin-bottom:8px}
.step p{color:var(--mut);font-size:14.5px}
.pk{display:flex;flex-direction:column;gap:6px;position:relative;transition:transform .2s var(--ease),border-color .2s}
.pk:hover{transform:translateY(-5px);border-color:var(--a2)}
.pk .t{font-family:var(--display);font-size:20px;font-weight:800;letter-spacing:-.02em}
.pk .big{font-family:var(--display);font-size:clamp(26px,4vw,34px);font-weight:900;letter-spacing:-.03em;margin-top:6px}
.pk .big small{font-size:15px;font-weight:500;color:var(--mut)}
.pk .tag{position:absolute;top:-13px;left:50%;transform:translateX(-50%);white-space:nowrap}
.pk ul{list-style:none;padding:0;margin:14px 0 20px;display:grid;gap:9px;color:#C9CDD2;font-size:14px}
.pk li:before{content:"✓";color:var(--ok);margin-right:9px;font-weight:700}
.pk .btn{margin-top:auto}
.pk .save{display:inline-block;align-self:flex-start;margin-top:8px;font-size:12.5px;font-weight:700;color:var(--ok);background:#34d3991a;border:1px solid #34d39944;padding:4px 11px;border-radius:99px}
.pk .per{font-size:14px;color:var(--mut)}
.pk.hot{transform:scale(1.05);z-index:2;padding:30px 26px;background:linear-gradient(160deg,#1C130C,#11151A 45%,var(--card));border:2px solid var(--b);box-shadow:0 30px 70px -20px #FF5A1F99,0 0 0 6px #FF5A1F22}
.pk.hot:hover{transform:scale(1.06) translateY(-3px)}
.pk.hot .big{color:var(--txt)}
.pk.hot .tag{background:var(--b);color:#fff;border:0}
.pk.hot:before{content:"";position:absolute;top:0;left:0;right:0;height:5px;background:linear-gradient(90deg,var(--a),var(--b));border-radius:20px 20px 0 0}
.models td:first-child{font-weight:600}
.mx{display:inline-block;padding:4px 11px;border-radius:8px;background:#FF5A1F22;color:var(--sun);font-weight:700;font-family:var(--mono);font-size:12.5px}
details{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px 22px;margin-bottom:10px;transition:border-color .2s}
details:hover{border-color:var(--line2)}
summary{cursor:pointer;font-weight:600;list-style:none;display:flex;justify-content:space-between;gap:12px}
summary:after{content:"+";color:var(--b2);font-family:var(--mono)}
details[open] summary:after{content:"–"}
details p{color:var(--mut);margin-top:12px}
.calc{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
.calc .out{grid-column:1/-1;background:linear-gradient(120deg,#FF5A1F22,#FF5A1F12);border:1px solid #FF5A1F55;border-radius:16px;padding:22px}
.calc .out b{font-family:var(--display);font-size:22px}
.calc .out .mut{font-size:14px;margin-top:6px}
.testi{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}
.testi blockquote{margin:0;font-size:15.5px;line-height:1.65}
.testi .who{margin-top:16px;font-size:14px}
.testi .who b{display:block}
.guarantee{display:flex;gap:20px;align-items:flex-start;flex-wrap:wrap}
.guarantee .ic{font-size:36px;line-height:1}
.guarantee h2{text-align:left;font-size:clamp(24px,3vw,32px)}
footer{border-top:1px solid var(--line);padding:36px 0;color:var(--mut);font-size:14px}
footer .wrap{display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px}
footer a:hover{color:#fff}
@media(max-width:900px){.hero .wrap{grid-template-columns:1fr}.links{display:none}.hero{padding-top:120px}.stats{gap:24px}}
/* apps / compatibilidade */
.apps{display:grid;grid-template-columns:1fr 1.05fr;gap:56px;align-items:center}
.apps h2{text-align:left;font-size:clamp(36px,4.4vw,56px)}
.apps h2 em{font-style:italic}
.apps .sub2{color:var(--mut);font-size:16.5px;line-height:1.65;margin:20px 0 28px;max-width:480px}
.checklist{list-style:none;padding:0;display:grid;gap:16px;margin-bottom:32px}
.checklist li{display:flex;gap:12px;align-items:flex-start;font-size:15px;line-height:1.55}
.checklist .ck{flex:none;width:22px;height:22px;border-radius:50%;background:#FF5A1F1f;border:1px solid #FF5A1F66;color:var(--b2);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;margin-top:1px}
.code-card{background:#11151A;border:1px solid var(--line2);border-radius:18px;overflow:hidden;box-shadow:0 30px 70px -20px #000,0 0 60px #FF5A1F33;transition:box-shadow .3s}
.code-card.flash{box-shadow:0 0 0 3px var(--b),0 30px 70px -20px #000}
.code-head{display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--line);background:#ffffff05}
.code-head b{width:11px;height:11px;border-radius:50%;background:#23272E;flex:none}
.code-head b:nth-child(1){background:#ff5f57}.code-head b:nth-child(2){background:#febc2e}.code-head b:nth-child(3){background:#28c840}
.code-tabs{display:flex;gap:4px;margin-left:10px}
.code-tabs button{background:transparent;border:0;color:var(--mut);font-family:var(--mono);font-size:12.5px;padding:6px 12px;border-radius:8px;cursor:pointer;transition:.15s}
.code-tabs button:hover{color:#fff}
.code-tabs button.on{background:#ffffff12;color:#fff}
.code-meta{margin-left:auto;display:flex;gap:8px;align-items:center}
.ok200{font-family:var(--mono);font-size:11.5px;color:var(--ok);border:1px solid #34d39944;background:#34d39914;padding:4px 10px;border-radius:99px;white-space:nowrap}
.copy-btn{background:transparent;border:1px solid var(--line2);color:var(--txt);font:inherit;font-size:12.5px;font-weight:600;padding:6px 12px;border-radius:8px;cursor:pointer;transition:.15s;white-space:nowrap}
.copy-btn:hover{border-color:var(--a2);background:#ffffff08}
.code-body{padding:20px 22px;font-family:var(--mono);font-size:13px;line-height:1.85;overflow-x:auto;white-space:pre;color:#C9CDD2;min-height:280px}
.code-body .tk{color:#FF7A3D}.code-body .st{color:#7ee0b0}.code-body .nm{color:var(--b2)}.code-body .fn{color:var(--txt)}.code-body .cm{color:#6B747E}
.ep-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:16px}
.ep-card{padding:16px 18px}
.ep-card .lbl{font-size:11px;color:var(--mut);text-transform:uppercase;letter-spacing:.1em;font-family:var(--mono);margin-bottom:8px}
.ep-card code{font-size:13.5px;color:var(--sun);background:none;border:0;padding:0}
@media(max-width:900px){.apps{grid-template-columns:1fr}.ep-cards{grid-template-columns:1fr}}
/* painel ao vivo (da demo D) */
.dash-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:20px;margin-top:36px}
.glass h3{font-family:var(--mono);font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--sun);margin-bottom:16px;display:flex;justify-content:space-between;gap:10px}
.glass h3 i{font-style:normal;color:var(--ok);animation:blink 1.6s infinite}
#spark{width:100%;height:150px;display:block}
.feed{font-family:var(--mono);font-size:12.5px;line-height:2;color:#C9CDD2;min-height:150px;overflow:hidden}
.feed b{color:var(--b2)}.feed .ok{color:var(--ok)}.feed .dim{color:#6B747E}
.meter{height:8px;border-radius:99px;background:#ffffff14;overflow:hidden;margin:10px 0 18px}
.meter i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--a),var(--b));width:0;transition:width 1.2s var(--ease)}
.kv{display:flex;justify-content:space-between;gap:12px;font-family:var(--mono);font-size:12.5px;padding:9px 0;border-bottom:1px dashed var(--line)}
.kv:last-child{border:0}.kv b{color:var(--b2)}
.pk{transform-style:preserve-3d;will-change:transform}
@media(max-width:900px){.dash-grid{grid-template-columns:1fr}}
</style>
<div class="nav"><div class="wrap"><a class="logo" href="/"><i></i><span id="brand">Haxcode</span></a>
<div class="links"><a href="#pacotes">PACOTES</a><a href="#como">COMO FUNCIONA</a><a href="#modelos">MODELOS</a><a href="#calculadora">CALCULADORA</a><a href="#faq">DÚVIDAS</a><a href="/status">STATUS</a></div>
<div><button class="btn ghost sm" onclick="openAuth(2)">Entrar</button> <button class="btn sm" onclick="openAuth(1)">Criar conta</button></div></div></div>

<div class="hero"><canvas id="gl"></canvas><div class="wrap"><div>
<span class="hud">Opus 5.6 · Sonnet 5.5 · Fable 5.2 — online</span>
<h1 class="grad"><span id="hl">Tokens de Claude direto no seu Claude Code</span></h1>
<p class="sub" id="sb"></p>
<div class="cta"><a class="btn lg" href="#pacotes">Ver pacotes</a><button class="btn lg ghost" onclick="openAuth(1)">Criar conta grátis</button></div>
<p class="note">PIX com liberação automática · painel de consumo em tempo real</p>
<div class="stats">
<div class="stat"><b>3</b><span>modelos ativos</span></div>
<div class="stat"><b>100M+</b><span>tokens por pacote</span></div>
<div class="stat"><b>~1 min</b><span>do Pix à chave</span></div>
</div></div>
<div>
<div class="term"><div class="h"><b></b><b></b><b></b><span>haxcode — terminal</span><span class="right">● conectado</span></div><pre id="termBody"></pre><button class="btn ghost sm copy" onclick="copyTerm()">Copiar comandos</button></div>
<div class="chips"><span class="chip">Opus 5.6 <b>●</b></span><span class="chip">Sonnet 5.5 <b>●</b></span><span class="chip">Fable 5.2 <b>●</b></span><span class="chip">Pix <b>●</b></span><span class="chip">Sem validade <b>●</b></span></div>
</div></div>
<div class="ticker"><div class="ticker-track" id="ticker"></div></div></div>

<section id="como"><div class="wrap"><h2 style="text-align:center">Comece em três passos</h2><p class="lead">Sem mensalidade e sem burocracia. Pague quando precisar de mais saldo.</p>
<div class="g3"><div class="card step rv"><b>1</b><h3>Crie sua conta</h3><p>Cadastro com email e senha, em menos de um minuto.</p></div>
<div class="card step rv"><b>2</b><h3>Pague com Pix</h3><p>Escolha o pacote, pague e o saldo é liberado automaticamente.</p></div>
<div class="card step rv"><b>3</b><h3>Receba sua chave</h3><p>Cole no Claude Code ou em qualquer app compatível com a API da Anthropic.</p></div></div></div></section>

<section id="apps"><div class="wrap"><div class="apps">
<div>
<h2>A mesma conta nos <em class="grad">seus apps</em>.</h2>
<p class="sub2">Sua conta já vem com chave de API no formato da Anthropic e no da OpenAI. Use no Claude Code, no Cursor, no Cline, no n8n ou no seu próprio sistema — só trocando a URL base.</p>
<ul class="checklist">
<li><span class="ck">✓</span><span>Endpoints <code>/v1/messages</code>, <code>/v1/chat/completions</code> e <code>/v1/responses</code></span></li>
<li><span class="ck">✓</span><span>Streaming via SSE, visão, prompt caching e chamada de ferramentas (tool use)</span></li>
<li><span class="ck">✓</span><span>Pacotes de tokens pagos em reais — sem mensalidade e sem cobrança surpresa</span></li>
<li><span class="ck">✓</span><span>Exemplos prontos em cURL, Python e Node.js na documentação</span></li>
</ul>
<div class="cta"><button class="btn lg" onclick="document.getElementById('codeCard').scrollIntoView({behavior:'smooth',block:'center'});document.getElementById('codeCard').classList.add('flash');setTimeout(()=>document.getElementById('codeCard').classList.remove('flash'),1400)">Ler a documentação →</button><button class="btn lg ghost" onclick="openAuth(1)">Começar agora</button></div>
</div>
<div>
<div class="code-card" id="codeCard">
<div class="code-head"><b></b><b></b><b></b>
<div class="code-tabs" id="codeTabs"><button data-tab="curl">cURL</button><button data-tab="python">Python</button><button data-tab="node" class="on">Node.js</button></div>
<div class="code-meta"><span class="ok200">● 200 OK</span><button class="copy-btn" onclick="copyCode()">⧉ Copiar</button></div>
</div>
<pre class="code-body" id="codeBody"></pre>
</div>
<div class="ep-cards">
<div class="card ep-card"><div class="lbl">Anthropic</div><code>/v1/messages</code></div>
<div class="card ep-card"><div class="lbl">OpenAI</div><code>/v1/chat/completions</code></div>
<div class="card ep-card"><div class="lbl">SSE</div><code>stream: true</code></div>
</div>
</div>
</div></div></section>

<section id="ao-vivo"><div class="wrap"><h2 style="text-align:center">Painel <em class="grad">ao vivo</em>.</h2>
<p class="lead">Latência real, consumo por modelo e requisições — tudo atualizado em tempo real, sem recarregar a página.</p>
<div class="dash-grid">
<div class="card glass rv"><h3>Latência · últimos 60s <i>● LIVE</i></h3>
<canvas id="spark" width="640" height="150"></canvas>
<div class="kv"><span>Latência atual</span><b id="latNow">— ms</b></div>
<div class="kv"><span>Tokens hoje</span><b id="tokToday">0</b></div>
<div class="kv"><span>Requisições hoje</span><b id="reqToday">0</b></div>
<div style="margin-top:14px"><span style="font-family:var(--mono);font-size:11px;letter-spacing:.16em;color:var(--mut)">CAPACIDADE DO GATEWAY</span>
<div class="meter"><i id="capBar"></i></div>
<span style="font-family:var(--mono);font-size:12px;color:var(--b2)" id="capTxt">0%</span></div></div>
<div class="card glass rv"><h3>Feed de requisições <i>● LIVE</i></h3>
<div class="feed" id="feed"></div>
<div class="kv" style="margin-top:14px"><span>Chave de API</span><b>sk-gw-••••••••4f2a</b></div>
<button class="btn" style="width:100%;margin-top:14px" onclick="navigator.clipboard&&navigator.clipboard.writeText('sk-gw-demo-4f2a');this.textContent='✓ Chave copiada!'">⧉ Copiar chave de API</button></div>
</div></div></section>

<section id="pacotes" style="padding-top:20px"><div class="wrap"><h2 style="text-align:center">Escolha seu pacote</h2><p class="lead">Quanto maior o pacote, menor o preço por milhão de tokens.</p><div class="g3" id="packs"></div></div></section>

<section id="modelos" style="padding-top:20px"><div class="wrap"><h2 style="text-align:center">Quanto cada modelo gasta</h2>
<p class="lead">Cada token real usado desconta do saldo vezes o multiplicador do modelo. Modelos mais fortes gastam mais. A estimativa abaixo é para 100 milhões de tokens no Claude Code com uso pesado.</p>
<div class="card tw rv"><table class="models"><thead><tr><th>Modelo</th><th>Gasta</th><th>Duração estimada</th></tr></thead><tbody id="mods"></tbody></table></div></div></section>

<section id="calculadora" style="padding-top:20px"><div class="wrap" style="max-width:860px"><h2 style="text-align:center">Quanto dura um projeto?</h2><p class="lead">Escolha o tipo de trabalho e o modelo. A estimativa usa o multiplicador de cada modelo e uma chamada média de 63.500 tokens.</p>
<div class="card calc rv"><div><label>Tipo de projeto</label><select id="calcKind"><option value="1">Chat e tarefas rápidas</option><option value="3" selected>Desenvolvimento com Claude Code</option><option value="8">Projeto grande / refatoração pesada</option></select></div>
<div><label>Modelo</label><select id="calcModel"></select></div>
<div><label>Pacote</label><select id="calcPack"></select></div>
<div class="out" id="calcOut"><b>—</b><p class="mut">Selecione as opções para ver a estimativa.</p></div></div></div></section>

<section id="depoimentos" style="padding-top:20px"><div class="wrap"><h2 style="text-align:center">Quem já usa</h2><p class="lead">Troque estes depoimentos pelos reais dos seus primeiros clientes.</p>
<div class="testi"><div class="card rv"><blockquote>“Uso no Claude Code todos os dias. O saldo aparece no painel e nunca fiquei sem no meio de uma tarefa.”</blockquote><div class="who"><b>Marcos R.</b><span class="mut">Desenvolvedor full-stack</span></div></div>
<div class="card rv"><blockquote>“Migrei do plano oficial e economizei bastante. A chave funciona igual, sem configuração estranha.”</blockquote><div class="who"><b>Juliana P.</b><span class="mut">Engenheira de software</span></div></div>
<div class="card rv"><blockquote>“Comprei o pacote de teste, vi o consumo por modelo e depois peguei o maior. Simples e transparente.”</blockquote><div class="who"><b>Rafael T.</b><span class="mut">Freelancer</span></div></div></div></div></section>

<section id="garantia" style="padding-top:20px"><div class="wrap" style="max-width:860px"><div class="card guarantee rv"><span class="ic">🛡️</span><div><h2>Garantia de 7 dias</h2><p class="mut" style="margin-top:8px">Se o serviço não atender, você pede o reembolso em até 7 dias após a compra — sem perguntas, sem letra miúda. O saldo do pacote é retirado da sua conta e o valor volta pelo mesmo Pix.</p></div></div></div></section>

<section id="faq" style="padding-top:20px"><div class="wrap" style="max-width:760px"><h2 style="text-align:center">Dúvidas frequentes</h2><p class="lead">O que você precisa saber antes de comprar.</p>
<details><summary>Como os tokens são contados?</summary><p>Somamos os tokens reais de cada chamada (entrada, cache e saída) e multiplicamos pelo multiplicador do modelo usado. Você vê o detalhe de cada chamada no painel.</p></details>
<details><summary>O que acontece quando o saldo acaba?</summary><p>As chamadas passam a ser recusadas até você comprar um novo pacote. Seu histórico continua no painel e a mesma chave volta a funcionar após a recarga.</p></details>
<details><summary>Posso escolher o modelo?</summary><p>Sim. Você escolhe o modelo em cada chamada, e o modelo que respondeu vem no cabeçalho <code>x-model-used</code>. Nunca trocamos o modelo por baixo dos panos.</p></details>
<details><summary>Como funciona o pagamento?</summary><p>Pix. Assim que o pagamento é confirmado, o saldo é liberado na sua conta. Se algo não for liberado, fale com o suporte informando o número do pedido.</p></details>
<details><summary>Perdi minha chave. E agora?</summary><p>No painel você gera uma nova chave. A antiga deixa de funcionar e o saldo é mantido.</p></details>
<details><summary>Posso ter mais de uma chave?</summary><p>Sim. Crie chaves nomeadas no painel (ex.: “projeto X”, “trabalho”) e defina limites individuais para cada uma. Compras creditam a chave mais recente.</p></details>
<details><summary>Os tokens vencem?</summary><p>Pacotes sem validade não vencem. Alguns pacotes têm validade em dias, indicada na descrição — nesse caso, o saldo expira e a chave para de responder.</p></details>
<details><summary>Funciona em outras ferramentas além do Claude Code?</summary><p>Sim: qualquer app que fale a API da Anthropic (Claude Desktop, SDKs, scripts) funciona apontando <code>ANTHROPIC_BASE_URL</code> para o nosso endereço e usando a sua chave.</p></details>
<details><summary>Vocês emitem nota fiscal?</summary><p>Sim, sob demanda. Peça pelo contato do site informando o número do pedido e seus dados.</p></details>
<details><summary>Como sei se o serviço está no ar?</summary><p>A página <a href="/status">/status</a> mostra uptime e latência das últimas 24 horas e 7 dias, sem precisar perguntar no suporte.</p></details></div></section>

<footer><div class="wrap"><span id="foot">© Haxcode</span><span><a href="/status" style="margin-right:14px">Status</a><a href="/privacidade" style="margin-right:14px">Privacidade</a><span id="contact"></span></span></div></footer>

<div class="modal" id="auth" onclick="if(event.target==this)this.classList.remove('on')"><div class="box">
<h3 style="font-size:22px;margin-bottom:4px" id="at">Criar conta</h3><p class="mut" style="margin-bottom:18px;font-size:14px">Acesse seu saldo e suas chaves.</p>
<form onsubmit="sub(event)" style="display:grid;gap:14px"><div id="nmw"><label>Nome</label><input id="nm" autocomplete="name"></div><div id="phw"><label>WhatsApp <span class="mut">(opcional, para avisos de saldo)</span></label><input id="ph" type="tel" autocomplete="tel" placeholder="(11) 99999-9999"></div>
<div><label>Email</label><input id="em" type="email" required autocomplete="email"></div><div><label>Senha</label><input id="pw" type="password" required minlength="8" autocomplete="current-password" placeholder="8+ caracteres"></div>
<a class="btn ghost" id="gb" href="/auth/google" style="display:none;justify-content:center;gap:10px"><svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.3l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.5-4.1 7-10.2 7-17.6z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3.2-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C.9 16.5 0 20.1 0 24s.9 7.5 2.6 10.7l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7.6-5.9c-2.1 1.4-4.8 2.3-7.6 2.3-6.3 0-11.6-4.1-13.5-9.9l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>Continuar com Google</a><div id="or" class="mut" style="display:none;text-align:center;font-size:13px">ou com email e senha</div><button class="btn" id="ab">Continuar</button><div id="err" class="bad" style="font-size:14px"></div>
<p class="mut" style="font-size:13.5px;text-align:center"><a href="#" id="sw" style="color:var(--sun)" onclick="openAuth(mode==1?2:1);return false"></a> · <a href="#" style="color:var(--sun)" onclick="forgot();return false">Esqueci a senha</a></p></form></div></div>
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"}}</script>
<script type="module">
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
const cv = document.getElementById("gl");
const heroEl = document.querySelector(".hero");
try { init(); } catch (err) { console.error(err); }
function init() {
  const mobile = heroEl.clientWidth < 760;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TAU = Math.PI * 2;
  const cl = x => Math.min(1, Math.max(0, x));
  const ss = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const rigX = () => 0;
  const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  const noise = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
  const fbm = (x, y) => { let s = 0, a = .5, f = 1; for (let i = 0; i < 5; i++) { s += a * noise(x * f, y * f); f *= 2; a *= .5; } return s; };
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 1.75));
  const sizeHero = () => { renderer.setSize(innerWidth, innerHeight, false); return { width: innerWidth, height: innerHeight }; };
  let hr = sizeHero();
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const HAZE = new THREE.Color("#14181D");
  scene.fog = new THREE.FogExp2(HAZE, mobile ? .034 : .043);
  const camera = new THREE.PerspectiveCamera(mobile ? 52 : 38, hr.width / hr.height, .1, 400);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), .04).texture;
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(200, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color("#050607") }, mid: { value: HAZE }, glow: { value: new THREE.Color("#FF5A1F") } },
    vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "uniform vec3 top; uniform vec3 mid; uniform vec3 glow; varying vec3 vP; void main(){ float h = vP.y; vec3 c = mix(mid, top, smoothstep(-0.02, 0.5, h)); float g = pow(max(0.0, 1.0 - abs(h - 0.03) * 5.0), 3.0) * smoothstep(-0.3, 0.8, -vP.z) * 0.2; gl_FragColor = vec4(c + glow * g, 1.0); }"
  })));
  scene.add(new THREE.HemisphereLight("#F4F1EA", "#0A0C0E", .9));
  const key = new THREE.DirectionalLight("#F4F1EA", 2.2); key.position.set(-5, 9, 8); scene.add(key);
  const rim = new THREE.DirectionalLight("#FF7A3D", 3.8); rim.position.set(7, 4, -9); scene.add(rim);
  const C = V(0, 3, 0);
  const under = new THREE.PointLight("#FF5A1F", 10, 0, 2); under.position.set(0, .9, .9); scene.add(under);
  const seg = mobile ? 110 : 170;
  const gGeo = new THREE.PlaneGeometry(140, 140, seg, seg); gGeo.rotateX(-Math.PI / 2);
  const gp = gGeo.attributes.position;
  for (let i = 0; i < gp.count; i++) {
    const x = gp.getX(i), z = gp.getZ(i), d = Math.hypot(x, z);
    let h = (fbm(x * .08 + 7, z * .08) - .45) * 5.5 * ss(4.5, 16, d);
    h += fbm(x * .55, z * .55) * .3 - .18;
    h += ss(22, 55, d) * fbm(x * .03 + 3, z * .03 + 9) * 18;
    gp.setY(i, h);
  }
  gGeo.computeVertexNormals();
  scene.add(new THREE.Mesh(gGeo, new THREE.MeshStandardMaterial({ color: "#1A1E24", roughness: .93, metalness: 0, flatShading: true, envMapIntensity: .12 })));
  const sc = document.createElement("canvas"); sc.width = sc.height = 128;
  const sx = sc.getContext("2d"); const sg = sx.createRadialGradient(64, 64, 0, 64, 64, 64);
  sg.addColorStop(0, "rgba(0,0,0,.85)"); sg.addColorStop(1, "rgba(0,0,0,0)"); sx.fillStyle = sg; sx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = .16; scene.add(shadow);
  const base = new THREE.Group();
  base.position.y = .12; scene.add(base);
  for (const [radius, width, opacity] of [[2.55, .025, .58], [2.8, .011, .35], [3.12, .014, .22]]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, width, 8, 100), new THREE.MeshBasicMaterial({ color: "#FF7A3D", opacity, transparent: true, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; base.add(ring);
  }
  const G = mobile ? .14 : .115, SC = 1.2;
  const slab = (x, y, z, cx, cy, cz, hx, hy, hz) => Math.max(Math.max(Math.abs(x - cx) - hx, Math.abs(z - cz) - hz), Math.max(-(y - cy) - hy, (y - cy) - hy));
  const sdf = (x, y, z) => {
    let d = slab(x, y, z, 0, .25, 0, 1.0, .8, .55);
    for (const lx of [-.65, .65]) for (const lz of [-.28, .28]) d = Math.min(d, slab(x, y, z, lx, -.95, lz, .13, .4, .13));
    for (const ax of [-1.15, 1.15]) d = Math.min(d, slab(x, y, z, ax, .6, 0, .18, .25, .18));
    return d;
  };
  const segDist = (px, py, ax, ay, bx, by) => { const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy; const t = l2 ? cl(((px - ax) * dx + (py - ay) * dy) / l2, 0, 1) : 0; return Math.hypot(px - (ax + t * dx), py - (ay + t * dy)); };
  const isEye = (x, y, z) => {
    if (z <= .4) return false;
    const ey = .45;
    for (const [ex, s] of [[-.38, -1], [.38, 1]]) {
      const u = x - ex, v = y - ey;
      if (segDist(u, v, s * .22, .18, 0, 0) < .11 || segDist(u, v, 0, 0, s * .22, -.18) < .11) return true;
    }
    return false;
  };
  const cTop = new THREE.Color("#F4C9A8"), cLow = new THREE.Color("#C93A0E"), cEye = new THREE.Color("#1a0f0a"), cOr = new THREE.Color("#FF5A1F"), tmpC = new THREE.Color();
  const vox = [];
  for (let x = -1.4; x <= 1.4; x += G) for (let y = -1.45; y <= 1.15; y += G) for (let z = -0.7; z <= 0.7; z += G) {
    const d = sdf(x, y, z);
    if (d > 0 || d < -G * 1.05) continue;
    const eye = isEye(x, y, z);
    const dir = V(x + (Math.random() - .5) * .6, (y - .1) * .8 + (Math.random() - .3) * .6, z + (Math.random() - .5) * .6).normalize();
    let col;
    if (eye) col = cEye;
    else if (Math.random() < .025) col = cOr;
    else col = tmpC.copy(cTop).lerp(cLow, ss(.3, -1.7, y) * .85 + Math.random() * .08).clone();
    vox.push({ x: x * SC, y: y * SC, z: z * SC, ly: y, th: Math.atan2(z, x), eye, dir, col, axis: V(Math.random() - .5, Math.random() - .5, Math.random() - .5).normalize(), k: .6 + Math.random() * 1.8, ph: Math.random() * TAU, cur: V(0, 0, 0) });
  }
  const mascot = new THREE.InstancedMesh(new RoundedBoxGeometry(1, 1, 1, 2, .14), new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: .42, metalness: 0, clearcoat: .5, clearcoatRoughness: .3, iridescence: .25, iridescenceIOR: 1.3, emissive: "#FF5A1F", emissiveIntensity: .04, envMapIntensity: .22 }), vox.length);
  vox.forEach((v, i) => mascot.setColorAt(i, v.col));
  scene.add(mascot);
  const dummy = new THREE.Object3D(), tq = new THREE.Quaternion(), rq = new THREE.Quaternion(), vs = G * SC * 1.02;
  const rig = new THREE.Group(); scene.add(rig);
  const lp = V(0, 0, 0);
  const eyeIdx = [];
  vox.forEach((v, i) => { if (v.eye) eyeIdx.push(i); });
  const cGlow = new THREE.Color("#FF5A1F").multiplyScalar(4), wc = new THREE.Color();
  const look = new THREE.Vector2();
  let glow = 0;
  function updateMascot(ex, time) {
    const bob = Math.sin(time * 1.1) * .16;
    rig.position.set(rigX(), C.y + bob, 0);
    rig.rotation.set(-look.y * .12, Math.sin(time * .4) * .12 + look.x * .22, Math.sin(time * .7) * .04);
    rig.updateMatrixWorld();
    rq.copy(rig.quaternion);
    vox.forEach((v, i) => {
      lp.set(v.x, v.y, v.z);
      if (v.ly < -.5) { const w = (-.5 - v.ly) * .1 * SC; lp.x += Math.sin(time * 2.2 + v.th * 3 + v.ly * 3) * w; lp.z += Math.cos(time * 2 + v.th * 3 + v.ly * 3) * w; }
      const e = ex * v.k;
      v.cur.copy(lp).applyMatrix4(rig.matrixWorld).addScaledVector(v.dir, e * 1.9);
      v.cur.y += Math.sin(time * .9 + v.ph) * .08 * ex;
      tq.setFromAxisAngle(v.axis, e * 1.1 + Math.sin(time * .6 + v.ph) * .05 * ex);
      dummy.position.copy(v.cur); dummy.quaternion.copy(rq).premultiply(tq); dummy.scale.setScalar(vs);
      dummy.updateMatrix(); mascot.setMatrixAt(i, dummy.matrix);
    });
    mascot.instanceMatrix.needsUpdate = true;
    wc.copy(cEye).lerp(cGlow, glow);
    eyeIdx.forEach(i => mascot.setColorAt(i, wc));
    mascot.instanceColor.needsUpdate = true;
    shadow.scale.setScalar(Math.max(.4, 1 - bob * .8 - ex * .4)); shadow.material.opacity = cl(.9 - ex * .6);
  }
  const scr = document.createElement("canvas"); scr.width = 256; scr.height = 160;
  const scx = scr.getContext("2d"), scrTex = new THREE.CanvasTexture(scr); scrTex.colorSpace = THREE.SRGBColorSpace;
  function drawScreen(blink) {
    scx.fillStyle = "#0A0C0E"; scx.fillRect(0, 0, 256, 160);
    scx.strokeStyle = "#FF5A1F"; scx.lineWidth = 6; scx.strokeRect(3, 3, 250, 154);
    scx.font = "800 44px 'Archivo', sans-serif"; scx.fillStyle = "#FF7A3D"; scx.fillText("haxcode", 22, 78);
    if (blink) scx.fillRect(22, 88, 17, 30);
    scrTex.needsUpdate = true;
  }
  drawScreen(true);
  if (document.fonts) document.fonts.ready.then(() => drawScreen(true));
  const held = new THREE.Group(); rig.add(held);
  const box = new THREE.Mesh(new RoundedBoxGeometry(1.35, .89, .14, 2, .05), new THREE.MeshStandardMaterial({ color: "#11151A", roughness: .45, envMapIntensity: .6 }));
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.25, .78), new THREE.MeshBasicMaterial({ map: scrTex, toneMapped: false }));
  box.position.z = -.08; held.add(box, screen);
  held.position.set(0, .05, 1.35); held.rotation.x = -.12;
  const handMat = new THREE.MeshPhysicalMaterial({ color: "#FF7A3D", roughness: .42, clearcoat: .5, envMapIntensity: .22 });
  const hands = [-1, 1].map(sd => { const h = new THREE.Mesh(new RoundedBoxGeometry(.42, .42, .42, 2, .12), handMat); rig.add(h); h.userData.sd = sd; return h; });
  const NP = mobile ? 10 : 18, SEG = 100, tgt = V(rigX(), 3.0, 1.5);
  const lpPos = [], lpU = [], lpS = [];
  for (let k = 0; k < NP; k++) {
    const a = k / NP * TAU + Math.random() * .3, R = 15 + Math.random() * 10;
    const st = V(Math.cos(a) * R, .4 + Math.random() * 7, Math.sin(a) * R);
    const m1 = st.clone().multiplyScalar(.55); m1.y = 1 + Math.random() * 6;
    const m2 = tgt.clone().add(V((Math.random() - .5) * 5, (Math.random() - .3) * 2.5, 2.6 + Math.random() * 2.4));
    const pts = new THREE.CatmullRomCurve3([st, m1, m2, tgt]).getPoints(SEG), s = Math.random();
    for (let i = 0; i < SEG; i++) { lpPos.push(...pts[i].toArray(), ...pts[i + 1].toArray()); lpU.push(i / SEG, (i + 1) / SEG); lpS.push(s, s); }
  }
  const lGeo = new THREE.BufferGeometry();
  lGeo.setAttribute("position", new THREE.Float32BufferAttribute(lpPos, 3));
  lGeo.setAttribute("u", new THREE.Float32BufferAttribute(lpU, 1));
  lGeo.setAttribute("s", new THREE.Float32BufferAttribute(lpS, 1));
  const lMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uT: { value: 0 }, uF: { value: 1 }, cA: { value: new THREE.Color("#FF5A1F") }, cB: { value: new THREE.Color("#8b5cff") } },
    vertexShader: "attribute float u; attribute float s; varying float vU; varying float vS; void main(){ vU = u; vS = s; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "uniform float uT; uniform float uF; uniform vec3 cA; uniform vec3 cB; varying float vU; varying float vS; void main(){ float h = fract(uT * (0.13 + vS * 0.12) + vS * 7.0); float d = h - vU; float tail = d >= 0.0 ? exp(-d * 16.0) : 0.0; float base = 0.06 * smoothstep(0.0, 0.3, vU); gl_FragColor = vec4((cB * base + cA * 2.4 * tail) * uF, 1.0); }"
  });
  scene.add(new THREE.LineSegments(lGeo, lMat));
  const dc = document.createElement("canvas"); dc.width = dc.height = 64;
  const dx = dc.getContext("2d"); const dg = dx.createRadialGradient(32, 32, 0, 32, 32, 32);
  dg.addColorStop(0, "rgba(255,255,255,1)"); dg.addColorStop(.35, "rgba(255,255,255,.55)"); dg.addColorStop(1, "rgba(255,255,255,0)");
  dx.fillStyle = dg; dx.fillRect(0, 0, 64, 64);
  const DN = mobile ? 900 : 1600, dp = new Float32Array(DN * 3);
  for (let i = 0; i < DN; i++) { dp[i * 3] = (Math.random() - .5) * 50; dp[i * 3 + 1] = Math.random() * 11; dp[i * 3 + 2] = (Math.random() - .5) * 50; }
  const dGeo = new THREE.BufferGeometry(); dGeo.setAttribute("position", new THREE.BufferAttribute(dp, 3));
  const dust = new THREE.Points(dGeo, new THREE.PointsMaterial({ size: .05, map: new THREE.CanvasTexture(dc), color: "#F4F1EA", transparent: true, opacity: .5, depthWrite: false }));
  scene.add(dust);
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(hr.width, hr.height), mobile ? .5 : .55, .45, .9));
  const fx = new ShaderPass({
    uniforms: { tDiffuse: { value: null }, uAmt: { value: .003 }, uG: { value: 0 }, uT: { value: 0 } },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "uniform sampler2D tDiffuse; uniform float uAmt; uniform float uG; uniform float uT; varying vec2 vUv; float h(float n){ return fract(sin(n) * 43758.5453); } void main(){ vec2 uv = vUv; float row = floor(uv.y * 46.0); float on = step(0.9, h(row + floor(uT * 26.0))) * uG; uv.x += on * (h(row * 3.1 + floor(uT * 26.0)) - 0.5) * 0.09; vec2 d = uv - 0.5; vec2 o = d * (uAmt + uG * 0.025) * (1.0 + dot(d, d) * 4.0); vec3 c = vec3(texture2D(tDiffuse, uv + o).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - o).b); c *= mix(0.62, 1.0, smoothstep(0.95, 0.3, length(d * vec2(1.1, 1.0)))); gl_FragColor = vec4(c, 1.0); }"
  });
  composer.addPass(fx);
  composer.addPass(new OutputPass());
  const mouse = new THREE.Vector2(), mT = new THREE.Vector2();
  addEventListener("pointermove", e => { mT.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight * 2 - 1)); }, { passive: true });
  addEventListener("resize", () => {
    hr = sizeHero(); camera.aspect = hr.width / hr.height; camera.updateProjectionMatrix(); composer.setSize(hr.width, hr.height);
  });
  const clock = new THREE.Clock();
  let time = 0;
  function frame() {
    requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), .05), mv = calm ? 0 : 1;
    time += dt * mv;
    mouse.lerp(mT, Math.min(1, dt * 3));
    look.lerp(mT, Math.min(1, dt * 4));
    camera.position.set(mouse.x * .32 * mv, 4.2 + mouse.y * .18 * mv, 13.5);
    camera.lookAt(C);
    glow += ((.35 + .2 * Math.sin(time * 1.3)) - glow) * Math.min(1, dt * 6);
    updateMascot(.02 + Math.sin(time * .3) * .008, time);
    base.position.x = rigX(); shadow.position.x = rigX();
    held.scale.setScalar(1); held.position.y = .05 + Math.sin(time * 2) * .05;
    hands.forEach(h => {
      const sd = h.userData.sd;
      h.position.set(sd * .78, .05 + Math.sin(time * 2 + sd) * .05, 1.35);
      h.rotation.set(-.12, 0, sd * .15);
    });
    lMat.uniforms.uT.value = time;
    dust.rotation.y = time * .005;
    fx.uniforms.uT.value = time;
    composer.render();
  }
  frame();
  cv.classList.add("ready");
}
</script>`, `
let mode=1;
async function forgot(){const em=$('em').value.trim();if(!em){$('err').textContent='Digite seu email acima e clique em Esqueci a senha.';return}const r=await J('/api/c/forgot',{email:em});$('err').textContent=r.ok?'Enviamos um link de redefinição para '+em+'. Confira a caixa de entrada.':'Erro ao enviar. Tente de novo.'}
function openAuth(n){mode=n;$('at').textContent=n==1?'Criar conta':'Entrar';$('nmw').style.display=n==1?'':'none';$('phw').style.display=n==1?'':'none';$('sw').textContent=n==1?'Já tenho conta':'Criar uma conta';$('err').textContent='';$('auth').classList.add('on');setTimeout(()=>(n==1?$('nm'):$('em')).focus(),50)}
async function sub(e){e.preventDefault();$('err').textContent='';$('ab').disabled=true;const r=await J(mode==1?'/api/c/signup':'/api/c/login',{name:$('nm').value,email:$('em').value,password:$('pw').value,phone:$('ph').value});
  $('ab').disabled=false;if(r.ok)location='/painel';else $('err').textContent=r.d.error?.message||'Erro'}
const _tk=document.createElement('span');_tk.className='cursor';_tk.textContent='▌';
function typeTerm(){
  const el=$('termBody');if(!el)return;el.innerHTML='';
  const lines=[['# 1. aponte o Claude Code para o seu saldo','c'],['export ANTHROPIC_BASE_URL='+location.origin,'p'],['export ANTHROPIC_API_KEY=sk-gw-••••••••','p'],['# 2. use normalmente','c'],['$ claude --model opus',''],['✓ conectado · saldo: 100.000.000 tokens','g']];
  let li=0,ci=0,cur=null;
  const tick=()=>{
    if(li>=lines.length){el.appendChild(_tk);return}
    const [txt,cls]=lines[li];
    if(ci===0){cur=document.createElement('span');cur.className=cls;el.appendChild(cur);el.appendChild(document.createTextNode('\\n'))}
    cur.textContent=txt.slice(0,++ci);
    if(ci>=txt.length){li++;ci=0;setTimeout(tick,260)}else setTimeout(tick,18+Math.random()*22);
  };tick();
}
function copyTerm(){navigator.clipboard.writeText('export ANTHROPIC_BASE_URL='+location.origin+'\\nexport ANTHROPIC_API_KEY=sk-gw-••••••••');toast('Comandos copiados')}
typeTerm();
/* exemplos de código: abas cURL / Python / Node.js */
const NL=String.fromCharCode(10),BS=String.fromCharCode(92);
const CODE_SAMPLES={
node:{
 plain:['import Anthropic from "@anthropic-ai/sdk";','','const client = new Anthropic({',' baseURL: "__ORIGIN__",',' apiKey: process.env.ANTHROPIC_API_KEY,','});','','const msg = await client.messages.create({',' model: "claude-sonnet-5-5",',' max_tokens: 1024,',' messages: [{ role: "user", content: "Olá!" }],','});','console.log(msg.content[0]);'].join(NL),
 html:['<span class="tk">import</span> Anthropic <span class="tk">from</span> <span class="st">"@anthropic-ai/sdk"</span>;','','<span class="tk">const</span> client = <span class="tk">new</span> <span class="fn">Anthropic</span>({',' baseURL: <span class="st">"__ORIGIN__"</span>,',' apiKey: process.env.ANTHROPIC_API_KEY,','});','','<span class="tk">const</span> msg = <span class="tk">await</span> client.messages.<span class="fn">create</span>({',' model: <span class="st">"claude-sonnet-5-5"</span>,',' max_tokens: <span class="nm">1024</span>,',' messages: [{ role: <span class="st">"user"</span>, content: <span class="st">"Olá!"</span> }],','});','console.<span class="fn">log</span>(msg.content[<span class="nm">0</span>]);'].join(NL)
},
python:{
 plain:['from anthropic import Anthropic','import os','','client = Anthropic(',' base_url="__ORIGIN__",',' api_key=os.environ["ANTHROPIC_API_KEY"],',')','','msg = client.messages.create(',' model="claude-sonnet-5-5",',' max_tokens=1024,',' messages=[{"role": "user", "content": "Olá!"}],',')','print(msg.content[0])'].join(NL),
 html:['<span class="tk">from</span> anthropic <span class="tk">import</span> Anthropic','<span class="tk">import</span> os','','client = <span class="fn">Anthropic</span>(',' base_url=<span class="st">"__ORIGIN__"</span>,',' api_key=os.environ[<span class="st">"ANTHROPIC_API_KEY"</span>],',')','','msg = client.messages.<span class="fn">create</span>(',' model=<span class="st">"claude-sonnet-5-5"</span>,',' max_tokens=<span class="nm">1024</span>,',' messages=[{<span class="st">"role"</span>: <span class="st">"user"</span>, <span class="st">"content"</span>: <span class="st">"Olá!"</span>}],',')','<span class="fn">print</span>(msg.content[<span class="nm">0</span>])'].join(NL)
},
curl:{
 plain:['curl __ORIGIN__/v1/messages __BS__',' -H "x-api-key: $ANTHROPIC_API_KEY" __BS__',' -H "anthropic-version: 2023-06-01" __BS__',' -H "content-type: application/json" __BS__',' -d \\'{"model": "claude-sonnet-5-5", "max_tokens": 1024, "messages": [{"role": "user", "content": "Olá!"}]}\\''].join(NL),
 html:['<span class="fn">curl</span> __ORIGIN__/v1/messages __BS__',' -H <span class="st">"x-api-key: $ANTHROPIC_API_KEY"</span> __BS__',' -H <span class="st">"anthropic-version: 2023-06-01"</span> __BS__',' -H <span class="st">"content-type: application/json"</span> __BS__',' -d <span class="st">\\'{"model": "claude-sonnet-5-5", "max_tokens": 1024, "messages": [{"role": "user", "content": "Olá!"}]}\\</span>'].join(NL)
}
};
let codeTab='node';
function setCodeTab(t){codeTab=t;document.querySelectorAll('#codeTabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab==t));$('codeBody').innerHTML=CODE_SAMPLES[t].html.replaceAll('__ORIGIN__',location.origin).replaceAll('__BS__',BS)}
function copyCode(){navigator.clipboard.writeText(CODE_SAMPLES[codeTab].plain.replaceAll('__ORIGIN__',location.origin).replaceAll('__BS__',BS));toast('Exemplo copiado')}
document.querySelectorAll('#codeTabs button').forEach(b=>b.onclick=()=>setCodeTab(b.dataset.tab));
setCodeTab('node');
/* ticker */
(function(){const items=['OPUS 5.6 <b>●</b>','SONNET 5.5 <b>●</b>','FABLE 5.2 <b>●</b>','PIX <b>●</b>','LIBERAÇÃO AUTOMÁTICA <b>●</b>','PAINEL EM TEMPO REAL <b>●</b>','SEM MENSALIDADE <b>●</b>','SALDO SEM VALIDADE <b>●</b>'];const half=items.join(' &nbsp;·&nbsp; ')+' &nbsp;·&nbsp; ';$('ticker').innerHTML=half+half})();
/* scroll suave Lenis (fallback: scroll nativo) */
if(window.Lenis){const lenis=new Lenis({duration:1.1,smoothWheel:true});(function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(0)}
/* tilt 3D nos cards */
function bindTilt(el){el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform='perspective(900px) rotateY('+(x*10)+'deg) rotateX('+(-y*10)+'deg) translateY(-6px)'});el.addEventListener('mouseleave',()=>el.style.transform='')}
/* painel ao vivo: grafico de latencia, feed e contadores */
(function(){
  const cv=$('spark');if(!cv)return;const cx=cv.getContext('2d');
  let data=Array.from({length:48},()=>170+Math.random()*40);
  function drawSpark(){
    cx.clearRect(0,0,cv.width,cv.height);
    const grad=cx.createLinearGradient(0,0,0,cv.height);grad.addColorStop(0,'rgba(255,107,26,.35)');grad.addColorStop(1,'rgba(255,107,26,0)');
    cx.beginPath();data.forEach((v,i)=>{const x=i/(data.length-1)*cv.width,y=cv.height-((v-120)/120)*cv.height;i?cx.lineTo(x,y):cx.moveTo(x,y)});
    cx.strokeStyle='#FF5A1F';cx.lineWidth=2;cx.stroke();
    cx.lineTo(cv.width,cv.height);cx.lineTo(0,cv.height);cx.closePath();cx.fillStyle=grad;cx.fill();
    $('latNow').textContent=Math.round(data[data.length-1])+' ms';
  }
  setInterval(()=>{data.push(165+Math.random()*45);data.shift();drawSpark()},1200);drawSpark();
  const feed=$('feed'),models=['opus-5.6','sonnet-5.5','fable-5.2'];
  function pushFeed(){
    const d=document.createElement('div');
    d.innerHTML='<span class="dim">'+new Date().toLocaleTimeString('pt-BR')+'</span> POST /v1/messages \u00b7 <b>'+models[Math.floor(Math.random()*3)]+'</b> \u00b7 <span class="ok">'+(150+Math.floor(Math.random()*60))+'ms</span> \u00b7 '+(800+Math.floor(Math.random()*1800))+' tokens';
    feed.prepend(d);while(feed.children.length>6)feed.lastChild.remove();
  }
  pushFeed();setInterval(pushFeed,2600);
  let tok=0,req=0;setInterval(()=>{tok+=Math.floor(Math.random()*900+200);req+=Math.floor(Math.random()*3+1);
    $('tokToday').textContent=tok.toLocaleString('pt-BR');
    $('reqToday').textContent=req.toLocaleString('pt-BR')},900);
  setTimeout(()=>{$('capBar').style.width='72%';$('capTxt').textContent='72% \u00b7 saud\u00e1vel'},600);
})();
if(location.search.includes('login=erro')){openAuth(2);$('err').textContent='Não foi possível entrar com o Google. Tente de novo.'}
fetch('/api/site').then(r=>r.json()).then(s=>{$('brand').textContent=s.brand;document.title=s.brand+' · Tokens Claude';$('hl').textContent=s.headline;$('sb').textContent=s.sub;$('foot').textContent='© '+new Date().getFullYear()+' '+s.brand;if(s.google){$('gb').style.display='flex';$('or').style.display='block'}$('contact').textContent=s.contact?'Suporte: '+s.contact:''});
fetch('/api/packs').then(r=>r.json()).then(p=>{const reg=p.filter(x=>!x.once),trial=p.filter(x=>x.once);const perM=x=>x.price_cents/(x.tokens/1e6);const best=reg.reduce((a,x)=>perM(x)<perM(a)?x:a,reg[0]||{});const ref=reg.slice().sort((a,b)=>a.tokens-b.tokens)[0];const ordered=[...reg].sort((a,b)=>(b.featured?1:0)-(a.featured?1:0)||a.price_cents-b.price_cents);
$('packs').innerHTML=ordered.map(x=>{const hot=!!x.featured,save=ref&&x.id!==ref.id?Math.round(100*(1-perM(x)/perM(ref))):0;
return '<div class="card pk'+(hot?' hot':'')+' rv in">'+(hot?'<span class="badge tag">★ Mais vendido</span>':'')+(best&&x.id===best.id&&!hot?'<span class="badge tag">Melhor custo por milhão</span>':'')+'<div class="t">'+esc(x.name)+'</div><div class="big">'+brl(x.price_cents)+'</div><div class="mut">'+tk(x.tokens)+' de tokens</div>'+(save>0?'<span class="save">Economize '+save+'% por milhão vs. o menor pacote</span>':'')+'<ul><li>'+brl(perM(x))+' por milhão</li><li>'+(x.days?'Validade de '+x.days+' dias':'Saldo sem validade')+'</li><li>Todos os modelos</li><li>Painel de consumo</li></ul><button class="btn'+(hot?' lg':' ghost')+'" onclick="openAuth(1)">Comprar</button></div>'}).join('');document.querySelectorAll('.pk').forEach(bindTilt)});
fetch('/api/models').then(r=>r.json()).then(m=>{$('mods').innerHTML=m.map(x=>'<tr><td>'+esc(x.label)+'</td><td><span class="mx">'+x.mult+'x</span></td><td class="mut">'+dur(1e8,x.mult)+'</td></tr>').join('');$('calcModel').innerHTML=m.map(x=>'<option value="'+esc(x.id)+'" data-mult="'+x.mult+'">'+esc(x.label)+' ('+x.mult+'x)</option>').join('');calc()});
fetch('/api/packs').then(r=>r.json()).then(p=>{$('calcPack').innerHTML=p.map(x=>'<option value="'+x.id+'" data-tokens="'+x.tokens+'" data-price="'+x.price_cents+'">'+esc(x.name)+' · '+tk(x.tokens)+' · '+brl(x.price_cents)+'</option>').join('');calc()});
function calc(){const mo=$('calcModel').selectedOptions[0],pk=$('calcPack').selectedOptions[0];if(!mo||!pk)return;const mult=+mo.dataset.mult,tokens=+pk.dataset.tokens,price=+pk.dataset.price,kind=+($('calcKind').value||3);
  const calls=Math.floor(tokens/(CALL*mult)),hours=calls/(kind*60);
  const t=h=>h>=1?h.toFixed(1).replace('.0','')+' h':Math.max(1,Math.round(h*60))+' min';
  $('calcOut').innerHTML='<b>≈ '+f(calls)+' chamadas · '+t(hours)+'</b><p class="mut">Com '+esc(mo.textContent)+' ('+mult+'x) e '+tk(tokens)+' de tokens, a um ritmo de '+kind+' chamadas por hora. Estimativa com chamada média de 63.500 tokens reais. Custo: '+brl(price)+' ('+brl(price/(tokens/1e6))+' por milhão).</p>'}
['calcKind','calcModel','calcPack'].forEach(id=>document.getElementById(id).addEventListener('change',calc));
`, "", head + '<script src="https://unpkg.com/lenis@1.1.14/dist/lenis.min.js"></script>');
};

// ------------------------------------------------------------------ PAINEL DO CLIENTE
export const painelPage = () => shell("Meu painel", `
<style>
.top{border-bottom:1px solid var(--line);background:#0A0C0Ed9;backdrop-filter:blur(14px);position:sticky;top:0;z-index:30}
.top .wrap{display:flex;justify-content:space-between;align-items:center;height:64px}
.ph{position:relative;padding:44px 0 0;background:radial-gradient(700px 260px at 15% 0,#FF5A1F26,transparent),radial-gradient(500px 220px at 90% 0,#FF5A1F14,transparent)}
.ph .wrap{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap}
.ph h1{font-size:clamp(32px,5vw,48px);letter-spacing:-.03em;font-weight:900;line-height:1.05}
.ph h1 .grad{font-style:normal}
.tabs{display:flex;gap:8px;margin-top:28px;overflow-x:auto;padding-bottom:4px}
.tabs a{font-family:var(--mono);font-size:12.5px;letter-spacing:.06em;text-transform:uppercase;padding:10px 18px;color:var(--mut);font-weight:600;cursor:pointer;border:1.5px solid transparent;border-radius:99px;white-space:nowrap;transition:.2s}
.tabs a:hover{color:#fff;border-color:var(--line2)}
.tabs a.on{color:#0A0C0E;background:var(--sun);border-color:var(--sun)}
.tabs small{opacity:.65;text-transform:none;letter-spacing:0}
main{padding:28px 0 80px}main h2{font-size:24px;letter-spacing:-.02em;margin:0 0 16px}
.strip{display:flex;align-items:center;gap:18px;flex-wrap:wrap;padding:18px 22px}
.strip .v{font-family:var(--display);font-size:26px;font-weight:900;letter-spacing:-.02em}
.strip .sp{flex:1}
.meter{display:flex;align-items:center;gap:10px;min-width:200px}.meter .bar{flex:1}.meter b{font-size:13px;min-width:38px;text-align:right}
.ch{padding:0;overflow:hidden;margin-top:14px}.ch .hd{padding:20px 22px;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
.ch .num{font-family:var(--display);font-size:clamp(34px,6vw,50px);font-weight:900;letter-spacing:-.03em;line-height:1.1}
.seg{display:inline-flex;border:1.5px solid var(--line2);border-radius:99px;overflow:hidden;height:38px}
.seg button{font:inherit;font-weight:600;font-size:13px;background:transparent;color:var(--mut);border:0;padding:0 16px;cursor:pointer}.seg button.on{background:var(--sun);color:#0A0C0E}
.plot{position:relative;height:250px;margin:0 22px 0 58px;border-left:1px solid var(--line)}
.plot .g{position:absolute;left:0;right:0;border-top:1px dashed #23272E}.plot .g span{position:absolute;left:-58px;width:50px;text-align:right;top:-8px;font-size:11px;color:var(--mut);font-family:var(--mono)}
.cols{position:absolute;inset:0;display:flex;align-items:flex-end;gap:2.5%;padding:0 2%}
.cols .c{flex:1;height:100%;display:flex;align-items:flex-end;justify-content:center;position:relative}
.cols .c i{display:block;width:62%;max-width:70px;border-radius:8px 8px 0 0;background:linear-gradient(180deg,var(--b),var(--a));min-height:2px;transition:height .5s,filter .15s}
.cols .c:hover i{filter:brightness(1.3)}
.cols .c em{position:absolute;bottom:calc(var(--h) + 6px);font-style:normal;font-size:11px;color:#C9CDD2;white-space:nowrap;font-family:var(--mono)}
.xl{display:flex;gap:2.5%;margin:8px 22px 14px 58px;padding:0 2%}.xl span{flex:1;text-align:center;font-size:11.5px;color:var(--mut);font-family:var(--mono)}.xl span.t{color:var(--ok);font-weight:700}
.ft{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:13px 22px;border-top:1px solid var(--line);font-size:13px;color:var(--mut);background:#11151A}.ft b{color:#fff}
.acc{margin-top:14px;padding:0}.acc summary{padding:16px 22px;cursor:pointer;font-weight:700;list-style:none;display:flex;justify-content:space-between}.acc summary:after{content:"⌄";color:var(--mut)}
.acc[open] summary{border-bottom:1px solid var(--line)}.acc .in{padding:18px 22px;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:16px}.acc .in .l{font-size:12.5px;color:var(--mut)}.acc .in b{font-size:17px}
.lg{margin-top:14px;padding:0}.lg .hd{padding:18px 22px;border-bottom:1px solid var(--line)}.lg .hd h3{font-size:18px}
.row{display:grid;grid-template-columns:185px 1fr 150px 20px;gap:12px;align-items:center;padding:13px 22px;border-bottom:1px solid #23272E;cursor:pointer;font-size:14px}
.row:hover{background:#ffffff05}.row .mono{color:var(--mut);font-size:12.5px}.row .m{font-weight:700}.row .r{text-align:right}
.det{display:none;padding:14px 22px 18px;background:#11151A;border-bottom:1px solid #23272E;gap:18px;grid-template-columns:repeat(auto-fit,minmax(160px,1fr))}.det.on{display:grid}.det .l{font-size:12px;color:var(--mut)}
@media(max-width:700px){.row{grid-template-columns:1fr 110px 20px}.row .mono{display:none}}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px}.price{font-size:30px;font-weight:800;margin:6px 0;letter-spacing:-.02em}
.key{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.key code{flex:1;padding:12px;min-width:240px}
.hl{border-color:#FF5A1F99;background:linear-gradient(180deg,#FF5A1F14,var(--card))}
.cmd{position:relative;background:#11151A;border:1px solid var(--line2);border-radius:14px;padding:16px 90px 16px 16px;font-family:var(--mono);font-size:13px;line-height:1.9;color:#C9CDD2;white-space:pre-wrap;word-break:break-all}
.cmd button{position:absolute;top:10px;right:10px}
.tab{display:none}.tab.on{display:block}
.kg{display:grid;grid-template-columns:1.2fr 1fr;gap:20px;margin-top:14px}.kr{display:flex;gap:8px}.kr code{flex:1;padding:12px;font-size:14px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}.btn.ic{width:42px;padding:0;font-size:16px}@media(max-width:800px){.kg{grid-template-columns:1fr}}
.trial{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;padding:24px 26px;margin-bottom:14px;background:linear-gradient(120deg,#FF5A1F33,#FF5A1F12);border-color:#FF5A1F66}
.trial .tt{font-family:var(--display);font-size:clamp(18px,3vw,24px);font-weight:900;letter-spacing:-.02em}
.pg{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:14px}.pc{padding:24px;display:flex;flex-direction:column;position:relative;transition:transform .2s var(--ease),border-color .2s}
.pc:hover{transform:translateY(-4px);border-color:var(--a2)}
.ph2{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}.ph2 b{font-family:var(--display);font-size:22px;letter-spacing:-.02em;font-weight:800}
.tg{font-size:11.5px;color:var(--sun);border:1px solid #FF5A1F66;border-radius:99px;padding:3px 10px;font-family:var(--mono);font-weight:600}
.pr{font-family:var(--display);font-size:30px;font-weight:900;margin:14px 0 4px;letter-spacing:-.02em}.pr small{font-size:15px;opacity:.75}
.pp{color:var(--b2);font-size:14px;margin-bottom:4px;font-weight:600}
.pc.ft2{border-color:#FF5A1F88;background:linear-gradient(180deg,#FF5A1F14,var(--card))}.pc.ft2:before{content:"";position:absolute;left:0;right:0;top:0;height:3px;background:linear-gradient(90deg,var(--a),var(--b));border-radius:20px 20px 0 0}
.pc.hot{transform:scale(1.04);z-index:2;padding:30px 26px;background:linear-gradient(160deg,#1C130C 0%,#11151A 45%,var(--card) 100%)!important;border:2px solid var(--b)!important;box-shadow:0 30px 70px -20px #FF5A1F99,0 0 0 6px #FF5A1F22}
.pc.hot .pr{font-size:42px;color:var(--txt)}
.pc.hot .ph2 b{font-size:26px}
.pc.hot:before{content:"";position:absolute;top:0;left:0;right:0;height:5px;background:linear-gradient(90deg,var(--a),var(--b));border-radius:20px 20px 0 0}
.pc .save{display:inline-block;align-self:flex-start;margin-top:8px;font-size:12.5px;font-weight:700;color:var(--ok);background:#34d3991a;border:1px solid #34d39944;padding:3px 10px;border-radius:99px}
.empty{padding:50px 20px;text-align:center;color:var(--mut)}
</style>
<div class="top"><div class="wrap"><a class="logo" href="/"><i></i><span id="brand">Haxcode</span></a><div><span class="mut" id="who" style="margin-right:14px"></span><button class="btn ghost sm" onclick="out()">Sair</button></div></div></div>
<div class="ph"><div class="wrap"><div><h1>Seu <span class="grad">Claude Code</span></h1><p class="mut" style="margin-top:6px">Acompanhe o consumo, compre mais tokens ou configure a sua chave.</p></div><div style="display:flex;gap:10px;align-items:center"><button class="btn ghost sm" id="rf" onclick="refresh()">&#8635; Atualizar</button><span id="st" class="badge ok">Carregando</span></div></div>
<div class="wrap"><div class="tabs" id="tabs"><a data-t="use" class="on">Consumo</a><a data-t="key">Acesso <small>(chave)</small></a><a data-t="buy">Comprar <small>(tokens)</small></a><a data-t="ord">Pedidos</a></div></div></div>
<main><div class="wrap">
<div id="once"></div>
<div class="tab on" id="t-use">
 <div class="card strip" id="strip"></div>
 <div class="card ch"><div class="hd"><div><div class="mut" style="font-size:13px">Últimos 7 dias</div><div><span class="num" id="tot">0</span> <span class="mut" id="unit">tokens</span> <span class="mut" style="font-size:13px;margin-left:6px" id="today"></span></div></div>
  <div class="seg" id="seg"><button class="on" data-m="sold">Tokens</button><button data-m="calls">Requisições</button></div></div>
  <div class="plot" id="plot"></div><div class="xl" id="xl"></div>
  <div class="ft"><span id="f1"></span><span id="f2"></span></div></div>
 <details class="card acc" open><summary>Limites da chave</summary><div id="win"></div><div class="in" id="lim"></div></details>
 <div class="card lg"><div class="hd"><h3>Logs de uso</h3><div class="mut" style="font-size:13px">Horário de Brasília · chamadas mais recentes</div></div><div id="logs"></div></div>
</div>
<div class="tab" id="t-key">
 <div class="card" style="padding:28px"><h2 style="font-size:28px">Suas chaves</h2>
 <p class="mut" style="margin:6px 0 18px;font-size:14px">Cada chave tem saldo e limites próprios. Compras creditam a chave mais recente. A chave completa só aparece logo após criar ou rotacionar.</p>
 <div id="keysWrap"></div>
 <div style="border-top:1px solid var(--line);margin-top:20px;padding-top:18px"><h3 style="font-size:18px;margin-bottom:12px">Nova chave</h3>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px"><div><label>Nome (ex.: projeto X, trabalho)</label><input id="nkName" placeholder="projeto X"></div><div><label>Limite diário (opcional)</label><input id="nkDaily" type="number" placeholder="vazio = sem limite"></div><div><label>Requisições/min (opcional)</label><input id="nkRpm" type="number" placeholder="vazio = padrão"></div><div><label>Limite da janela (opcional)</label><input id="nkWin" type="number" placeholder="vazio = padrão"></div></div>
 <button class="btn" style="margin-top:14px" onclick="newKey()">Criar chave</button></div>
 <details style="margin-top:18px;border-top:1px solid var(--line);padding-top:14px"><summary style="cursor:pointer;font-weight:700">Configurar no terminal</summary>
 <div class="mut" style="font-size:12.5px;margin:14px 0 6px">Mac, Linux e WSL</div><div class="cmd" id="c1"></div>
 <div class="mut" style="font-size:12.5px;margin:14px 0 6px">Windows (PowerShell)</div><div class="cmd" id="c2"></div></details></div>
 <div class="card" style="margin-top:14px;padding:26px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap"><div><h2 style="font-size:24px;margin-bottom:6px">Como testar</h2><p class="mut">Depois de configurar, rode <code>claude</code> no terminal. Cada chamada aparece em Consumo.</p></div><button class="btn ghost" onclick="tab('use')">Ver consumo</button></div>
</div>
<div class="tab" id="t-buy">
 <h2>Comprar tokens</h2><p class="mut" style="margin:-6px 0 16px">O saldo de tokens não vence, salvo pacotes com validade indicada. Cada modelo desconta pelo seu multiplicador, mostrado no consumo de cada chamada.</p><div class="card" style="padding:14px 18px;margin-bottom:14px;display:flex;gap:10px;flex-wrap:wrap;align-items:center"><b>Tem um cupom?</b><input id="cp" placeholder="CÓDIGO" style="max-width:190px;text-transform:uppercase"><button class="btn ghost sm" onclick="applyCoupon()">Aplicar</button><span id="cps" style="font-size:13.5px"></span></div><div id="trial"></div><div class="pg" id="packs"></div><div id="pay" style="margin-top:14px"></div>
</div>
<div class="tab" id="t-ord"><h2>Pedidos</h2><div class="card tw"><table><thead><tr><th>#</th><th>Pacote</th><th>Valor</th><th>Status</th><th>Recibo</th></tr></thead><tbody id="ord"></tbody></table></div></div>
</div></main>`, `
const compact=n=>n>=1e9?(n/1e9).toLocaleString('pt-BR',{maximumFractionDigits:1})+' bi':n>=1e6?(n/1e6).toLocaleString('pt-BR',{maximumFractionDigits:1})+' mi':n>=1e3?(n/1e3).toLocaleString('pt-BR',{maximumFractionDigits:1})+' mil':f(n);
const when=t=>new Date(t).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit'});
const ago=t=>{if(!t)return 'nunca';const s=(Date.now()-t)/1000;if(s<60)return 'agora';if(s<3600)return Math.floor(s/60)+' min';if(s<86400)return Math.floor(s/3600)+' h';return Math.floor(s/86400)+' d'};
let FK=null,MK='',shown=false;const origin=location.origin;
function renderKeys(){
  const ks=S.keys||[];
  $('keysWrap').innerHTML=ks.length?ks.map(k=>'<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin-bottom:10px"><div style="flex:1;min-width:200px"><b>'+esc(k.name||'Chave')+'</b> <span class="mut mono" style="font-size:12.5px">'+esc(k.prefix||'')+'…'+esc(k.last4||'')+'</span>'+(k.revoked?' <span class="badge bad">revogada</span>':k.balance<=0?' <span class="badge warn">sem saldo</span>':' <span class="badge ok">ativa</span>')+'<div class="mut" style="font-size:12.5px;margin-top:4px">Saldo: '+f(k.balance)+' tokens'+(k.expires_at?' · válido até '+dd(k.expires_at):'')+(k.daily_limit?' · limite diário '+f(k.daily_limit):'')+(k.rpm_limit?' · '+k.rpm_limit+'/min':'')+(k.win_limit?' · janela '+f(k.win_limit):'')+(k.last_seen?' · último uso '+ago(k.last_seen):'')+'</div></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn ghost sm" onclick="keyRotate('+k.id+')">Nova chave</button><button class="btn ghost sm" onclick="keyLimits('+k.id+')">Limites</button><button class="btn ghost sm" onclick="keyRevoke('+k.id+','+(k.revoked?0:1)+')">'+(k.revoked?'Reativar':'Revogar')+'</button></div></div>').join(''):'<p class="mut">Você ainda não tem chaves. Compre um pacote ou crie uma abaixo.</p>';
}
async function newKey(){const r=await J('/api/c/keys',{name:$('nkName').value,daily_limit:$('nkDaily').value,rpm_limit:$('nkRpm').value,win_limit:$('nkWin').value});if(!r.ok){toast(r.d.error?.message||'Erro',1);return}FK=r.d.key;load()}
async function keyRotate(id){if(!confirm('A chave atual vai parar de funcionar. Continuar?'))return;const r=await J('/api/c/keys/'+id+'/rotate',{});if(r.ok)FK=r.d.key;load()}
async function keyRevoke(id,rev){await J('/api/c/keys/'+id+'/revoke',{revoked:rev});load()}
async function keyLimits(id){const k=(S.keys||[]).find(x=>x.id==id);const a=prompt('Limite diário de tokens (vazio = sem limite):',k.daily_limit||'');if(a===null)return;const b=prompt('Requisições por minuto (vazio = padrão global):',k.rpm_limit||'');if(b===null)return;const c=prompt('Limite de tokens de entrada na janela (vazio = padrão global):',k.win_limit||'');if(c===null)return;await J('/api/c/keys/'+id+'/limits',{daily_limit:a,rpm_limit:b,win_limit:c});toast('Limites salvos');load()}
let U=null,S=null,mode='sold',T=null;
function tab(t){document.querySelectorAll('#tabs a').forEach(a=>a.classList.toggle('on',a.dataset.t==t));document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('on',x.id=='t-'+t));history.replaceState(null,'','#'+t)}
document.querySelectorAll('#tabs a').forEach(a=>a.onclick=()=>tab(a.dataset.t));
document.querySelectorAll('#seg button').forEach(b=>b.onclick=()=>{mode=b.dataset.m;document.querySelectorAll('#seg button').forEach(x=>x.classList.toggle('on',x==b));chart()});
const h=location.hash.slice(1);if(['use','key','buy','ord'].includes(h))tab(h);
fetch('/api/site').then(r=>r.json()).then(s=>$('brand').textContent=s.brand);
async function out(){await J('/api/c/logout');location='/'}
async function rot(){if(!confirm('A chave atual vai parar de funcionar. Continuar?'))return;await J('/api/c/rotate');load()}
async function ack(){await J('/api/c/ack');load()}
function copy(t){navigator.clipboard.writeText(t);toast('Copiado')}
function cmds(key){const k=key||'sua-chave';$('c1').innerHTML='<button class="btn ghost sm" onclick="copy(this.parentNode.dataset.t)">Copiar</button>export ANTHROPIC_BASE_URL='+esc(origin)+'\\nexport ANTHROPIC_API_KEY='+esc(k);$('c1').dataset.t='export ANTHROPIC_BASE_URL='+origin+'\\nexport ANTHROPIC_API_KEY='+k;
 $('c2').innerHTML='<button class="btn ghost sm" onclick="copy(this.parentNode.dataset.t)">Copiar</button>$env:ANTHROPIC_BASE_URL=&quot;'+esc(origin)+'&quot;\\n$env:ANTHROPIC_API_KEY=&quot;'+esc(k)+'&quot;';$('c2').dataset.t='$env:ANTHROPIC_BASE_URL=\\"'+origin+'\\"\\n$env:ANTHROPIC_API_KEY=\\"'+k+'\\"'}
function chart(){
  if(!U)return;const d=U.days,v=x=>mode=='sold'?x.sold:x.calls,max=Math.max(1,...d.map(v)),top=max<=5?5:Math.pow(10,Math.floor(Math.log10(max)))*Math.ceil(max/Math.pow(10,Math.floor(Math.log10(max))));
  const sum=d.reduce((a,x)=>a+v(x),0),real=d.reduce((a,x)=>a+x.real,0),calls=d.reduce((a,x)=>a+x.calls,0);
  $('tot').textContent=mode=='sold'?compact(sum):f(sum);$('unit').textContent=mode=='sold'?'tokens descontados':'requisições';
  $('today').textContent='Hoje · '+(mode=='sold'?compact(v(d[6])):f(v(d[6])))+(mode=='sold'?' tokens':'');
  let g='';for(let i=0;i<=4;i++)g+='<div class="g" style="bottom:'+(i*25)+'%"><span>'+(mode=='sold'?compact(top*i/4):f(top*i/4))+'</span></div>';
  g+='<div class="cols">'+d.map(x=>{const p=100*v(x)/top;return '<div class="c" title="'+esc(x.day)+': '+f(x.sold)+' descontados, '+f(x.real)+' tokens usados antes do multiplicador, '+x.calls+' chamadas" style="--h:'+p+'%"><i style="height:'+p+'%"></i>'+(v(x)?'<em>'+(mode=='sold'?compact(v(x)):f(v(x)))+'</em>':'')+'</div>'}).join('')+'</div>';
  $('plot').innerHTML=g;
  $('xl').innerHTML=d.map((x,i)=>'<span class="'+(i==6?'t':'')+'">'+(i==6?'Hoje':x.day.slice(8)+'/'+x.day.slice(5,7))+'</span>').join('');
  $('f1').innerHTML='Tokens usados (antes do multiplicador): <b>'+compact(real)+'</b> · chamadas: <b>'+f(calls)+'</b>';
  $('f2').innerHTML='Desde <b>'+(U.since?when(U.since).slice(0,10):'-')+'</b>'}
let LN=10;function more(){LN+=10;logs()}
function logs(){
  $('logs').innerHTML=U.logs.length?U.logs.slice(0,LN).map((l,i)=>'<div class="row" onclick="this.nextElementSibling.classList.toggle(\\'on\\')"><span class="mono">'+when(l.created_at)+'</span><span class="m">'+esc(l.model)+'</span><span class="r"><b>'+f(l.credits)+'</b> <span class="mut">tokens</span></span><span class="mut">⌄</span></div><div class="det"><div><div class="l">Entrada (inclui cache)</div><b>'+f(l.input_tokens)+'</b></div><div><div class="l">Saída</div><b>'+f(l.output_tokens)+'</b></div><div><div class="l">Multiplicador</div><b>'+l.mult+'x</b></div><div><div class="l">Descontado do saldo</div><b>'+f(l.credits)+'</b></div></div>').join('')+(U.logs.length>LN?'<div style="padding:16px;text-align:center"><button class="btn ghost sm" onclick="more()">Ver mais ('+Math.min(10,U.logs.length-LN)+')</button></div>':''):'<div class="empty">Nenhuma chamada ainda. Configure a chave na aba Acesso e use o Claude Code.</div>'}
function rebuy(id){tab('buy');buy(id)}
async function buy(id){$('pay').innerHTML='<div class="card">Gerando Pix...</div>';const r=await J('/api/c/buy',{pack_id:id,coupon:CP?CP.code:undefined});
  if(!r.ok){$('pay').innerHTML='<div class="card bad">'+esc(r.d.error?.message)+'</div>';return}
  if(r.d.manual){$('pay').innerHTML='<div class="card"><b>Pedido #'+r.d.id+' criado.</b><p class="mut" style="margin-top:6px">O pagamento online ainda não está ativo. Fale com o suporte informando o número do pedido para liberar o seu saldo.</p></div>';load();return}
  $('pay').innerHTML='<div class="card hl" style="display:flex;gap:22px;flex-wrap:wrap;align-items:center"><img alt="QR Code Pix" style="width:190px;height:190px;background:#fff;padding:8px;border-radius:12px" src="data:image/png;base64,'+r.d.pix_qr+'"><div style="flex:1;min-width:240px"><b style="font-size:18px">Pague com Pix</b><span class="mut"> · pedido #'+r.d.id+'</span><p class="mut" style="margin:8px 0">Abra o app do seu banco e escaneie, ou copie o código:</p><div class="key"><code style="min-width:0">'+esc(r.d.pix_code.slice(0,44))+'…</code><button class="btn sm" onclick="copy(\\''+esc(r.d.pix_code)+'\\')">Copiar código</button></div><p class="mut" id="ps" style="margin-top:10px">Aguardando pagamento...</p></div></div>';
  clearInterval(T);T=setInterval(async()=>{const o=await fetch('/api/c/order/'+r.d.id).then(x=>x.json());if(o.status=='paid'){clearInterval(T);$('ps').innerHTML='<span class="ok">Pagamento confirmado!</span>';load()}},4000)}
async function refresh(){const b=$('rf');b.disabled=true;b.textContent='Atualizando…';try{await load();toast('Consumo atualizado')}finally{b.disabled=false;b.innerHTML='&#8635; Atualizar'}}
async function load(){
  const r=await fetch('/api/c/me');if(r.status==401){location='/';return}
  S=await r.json();const s=S;$('who').textContent=s.name;
  $('once').innerHTML=s.key_once?'<div class="card hl" style="margin-bottom:18px"><b>Sua chave de acesso</b><span class="mut"> · copie agora, ela não será mostrada de novo</span><div class="key" style="margin-top:12px"><code>'+esc(s.key_once)+'</code><button class="btn sm" onclick="copy(\\''+esc(s.key_once)+'\\')">Copiar</button><button class="btn ghost sm" onclick="ack()">Já copiei</button></div></div>':'';
  cmds(s.key_once);FK=s.key_once||null;shown=false;renderKeys();
  const ex=s.expires_at&&s.expires_at<Date.now();
  $('st').className='badge '+(!s.key_prefix?'warn':s.balance<=0||ex?'bad':'ok');$('st').textContent=!s.key_prefix?'Sem pacote':ex?'Pacote expirado':s.balance<=0?'Saldo esgotado':'Acesso ativo';
  U=s.key_prefix?await fetch('/api/c/usage').then(x=>x.json()):{days:[],logs:[],total_bought:0};
  const bought=Math.max(U.total_bought||0,s.balance),pct=bought?Math.max(0,Math.min(100,100*s.balance/bought)):0;
  $('strip').innerHTML='<span class="mut">Saldo de tokens</span><span class="v">'+f(s.balance)+'</span><span class="mut" style="font-size:13px">'+(s.expires_at?'Válido até '+dd(s.expires_at):'Sem prazo de validade')+'</span><span class="sp"></span><div class="meter"><div class="bar"><i style="width:'+pct+'%;'+(pct<15?'background:var(--bad)':'')+'"></i></div><b>'+Math.round(pct)+'%</b></div><button class="btn sm" onclick="tab(\\'buy\\')">Renovar ↗</button>';
  {const lastPaid=(s.orders||[]).find(o=>o.status=='paid'&&o.pack_id&&!o.once);if(s.key_prefix&&((s.balance>0&&s.balance<5e6)||(U.total_bought&&s.balance>0&&s.balance/U.total_bought<.1)))$('strip').innerHTML+='<div class="warn" style="width:100%;font-size:14px"><b>Saldo baixo.</b> Compre mais tokens para não ficar sem acesso. '+(lastPaid?'<button class="btn sm" style="margin-left:8px" onclick="rebuy('+lastPaid.pack_id+')">Comprar de novo: '+esc(lastPaid.pack)+'</button>':'')+'</div>'}
  if(!U.days.length){const z=[];for(let i=6;i>=0;i--){const d=new Date(Date.now()-3*3600e3-i*864e5).toISOString().slice(0,10);z.push({day:d,real:0,sold:0,calls:0})}U.days=z}
  $('lim').innerHTML='<div><div class="l">Chave</div><b>'+esc(s.key_prefix||'-')+'…</b></div><div><div class="l">Validade</div><b>'+dd(s.expires_at)+'</b></div><div><div class="l">Limite diário</div><b>'+(s.daily_limit?f(s.daily_limit)+' tokens':'sem limite')+'</b></div><div><div class="l">Usado hoje</div><b>'+f(s.used_today)+'</b></div>';
  const w=s.window;$('win').innerHTML=w&&w.limit>0?'<div style="padding:22px 22px 4px"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap"><span class="mut mono">&#9889; Sua janela de '+w.hours+(w.hours==1?' hora':' horas')+'</span><span><b style="font-size:20px">'+f(w.used)+'</b> <span class="mut">de '+compact(w.limit).replace(' mi',' milhões').replace(' bi',' bilhões').replace(' mil',' mil')+'</span></span></div><div class="bar" style="height:10px;margin:12px 0"><i style="width:'+Math.min(100,100*w.used/w.limit)+'%;'+(w.used/w.limit>.85?'background:var(--bad)':'')+'"></i></div><p class="mut" style="font-size:13.5px">Você pode usar até '+compact(w.limit).replace(' mi',' milhões').replace(' bi',' bilhões')+' de entrada a cada '+w.hours+(w.hours==1?' hora':' horas')+'. É um limite de ritmo, para nenhum cliente derrubar o dos outros — ele renova sozinho, sem você fazer nada.'+(w.used>=w.limit&&w.resets_at?' <b>Renova em cerca de '+Math.max(1,Math.ceil((w.resets_at-Date.now())/60000))+' min.</b>':'')+'</p></div>':'';
  chart();logs();
  const bm=U.by_model||[];
  const bmHtml=bm.length?'<div class="card tw" style="margin-top:14px"><div style="padding:18px 22px 4px"><b>Consumo por modelo</b> <span class="mut" style="font-size:13px">· todo o histórico desta chave</span></div><table><thead><tr><th>Modelo</th><th>Chamadas</th><th>Tokens reais</th><th>Descontados</th><th>Custo est.</th></tr></thead><tbody>'+bm.map(m=>'<tr><td>'+esc(m.model)+'</td><td>'+f(m.calls)+'</td><td>'+f((m.input_tokens||0)+(m.output_tokens||0))+'</td><td>'+f(m.credits)+'</td><td>'+reais(m.cost_brl||0)+'</td></tr>').join('')+'</tbody></table></div>':'';
  const pr=U.projection;
  const projHtml=pr&&pr.avg_daily>0?'<div class="card" style="margin-top:14px"><b>Projeção de saldo</b><p class="mut" style="margin-top:6px;font-size:14px">No ritmo atual ('+f(pr.avg_daily)+' tokens/dia, média de '+pr.based_on_days+' dia(s)), seu saldo dura <b style="color:var(--txt)">'+(pr.days_left==null?'—':pr.days_left<1?'menos de 1 dia':Math.round(pr.days_left)+' dias')+'</b>.</p></div>':'';
  const old=$('bmWrap');if(old)old.remove();
  const lg=$('logs').closest('.card');lg.insertAdjacentHTML('beforebegin','<div id="bmWrap">'+bmHtml+projHtml+'</div>');
  $('ord').innerHTML=s.orders.length?s.orders.map(o=>'<tr><td>'+o.id+'</td><td>'+esc(o.pack)+'</td><td>'+brl(o.price_cents)+'</td><td>'+(o.status=='paid'?'<span class="badge ok">pago</span>':'<span class="badge warn">aguardando</span>')+'</td><td>'+(o.status=='paid'?'<a href="/recibo/'+o.id+'" target="_blank" style="color:var(--sun)">Ver recibo</a>'+(o.pack_id&&!o.once?' · <a href="#" style="color:var(--sun)" onclick="rebuy('+o.pack_id+');return false">Comprar de novo</a>':''):'')+'</td></tr>').join(''):'<tr><td class="mut">Nenhum pedido ainda.</td></tr>';
}
const pm=x=>x.price_cents/(x.tokens/1e6);const money=c=>{const v=(c/100).toFixed(2).split('.');return 'R$ '+Number(v[0]).toLocaleString('pt-BR')+'<small>,'+v[1]+'</small>'};
let PACKS=[],CP=null;
const pcost=x=>CP&&(!CP.pack_id||CP.pack_id==x.id)?Math.max(100,CP.kind=='fixed'?x.price_cents-Math.round(CP.value*100):x.price_cents-Math.round(x.price_cents*CP.value/100)):x.price_cents;
function renderPacks(){const p=PACKS,t=p.filter(x=>x.once),n=p.filter(x=>!x.once);
 const perM=x=>pcost(x)/(x.tokens/1e6);const best=n.reduce((a,x)=>perM(x)<perM(a)?x:a,n[0]||{});const ref=n.slice().sort((a,b)=>a.tokens-b.tokens)[0];
 const ordered=[...n].sort((a,b)=>(b.featured?1:0)-(a.featured?1:0)||a.price_cents-b.price_cents);
 $('trial').innerHTML=t.map(x=>'<div class="card trial"><div><div class="tt">'+esc(x.name)+' · '+tk(x.tokens)+' de tokens</div><div class="mut" style="font-size:13px;margin-top:4px">1 por cliente'+(x.tag?' · '+esc(x.tag):'')+'</div></div><button class="btn" onclick="buy('+x.id+')">Testar por '+brl(pcost(x))+' ↗</button></div>').join('');
 $('packs').innerHTML=ordered.map(x=>{const pr=pcost(x),hot=!!x.featured,save=ref&&x.id!==ref.id?Math.round(100*(1-perM(x)/perM(ref))):0;
  return '<div class="card pc'+(hot?' hot':'')+'"><div class="ph2"><b>'+esc(x.name)+'</b>'+(x.tag?'<span class="tg">'+esc(x.tag)+'</span>':'')+(hot?'<span class="tg" style="background:var(--sun);color:#0A0C0E;border:0">★ Mais vendido</span>':'')+(best&&x.id===best.id&&!hot?'<span class="tg" style="background:#34d399;color:#06281c;border:0">Melhor custo</span>':'')+'</div><div class="pr">'+(pr!=x.price_cents?'<s class="mut" style="font-size:15px;font-weight:500">'+brl(x.price_cents)+'</s> ':'')+money(pr)+'</div><div class="pp">≈ '+brl(pm({price_cents:pr,tokens:x.tokens}))+' por milhão</div>'+(save>0?'<span class="save">Economize '+save+'% por milhão vs. o menor pacote</span>':'')+'<div class="mut" style="font-size:12.5px;margin:10px 0 14px">'+tk(x.tokens)+' de tokens'+(x.days?' · '+x.days+' dias':' · não vence')+'</div><button class="btn '+(hot?'lg':'ghost')+'" style="width:100%" onclick="buy('+x.id+')">Comprar com Pix ↗</button></div>'}).join('')}
async function applyCoupon(){const code=$('cp').value.trim();if(!code){CP=null;$('cps').textContent='';renderPacks();return}const r=await J('/api/c/coupon',{code});
 if(!r.ok){CP=null;$('cps').innerHTML='<span class="bad">'+esc(r.d.error?.message||'Cupom inválido')+'</span>';renderPacks();return}
 CP=r.d;$('cps').innerHTML='<span style="color:var(--ok)">Cupom '+esc(CP.code)+' aplicado: '+(CP.kind=='fixed'?brl(CP.value*100):CP.value+'%')+' de desconto</span>';renderPacks()}
fetch('/api/packs').then(r=>r.json()).then(p=>{PACKS=p;renderPacks()});
load()`);

// ------------------------------------------------------------------ PRIVACIDADE / LOGIN ADMIN
export const privacyPage = (brand, text, contact) => {
  const e = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const def = "Quais dados guardamos: nome, email e telefone (opcional) que você informa no cadastro; o endereço IP usado no cadastro, no login e nas chamadas da sua chave; e o registro de uso (horário, modelo e quantidade de tokens). Não guardamos o conteúdo das suas conversas: as mensagens passam pelo servidor só para chegar ao provedor e não são gravadas.\n\nPara que usamos: entregar o serviço, cobrar, aplicar limites, evitar abuso e compartilhamento indevido da chave, e dar suporte.\n\nCom quem compartilhamos: o provedor que executa as chamadas do modelo, o Mercado Pago (pagamento por Pix) e, quando a localização por IP está ligada, um serviço de geolocalização. Não vendemos seus dados.\n\nSeus direitos (LGPD): você pode pedir acesso, correção ou exclusão dos seus dados a qualquer momento pelo contato abaixo.";
  return shell("Privacidade · " + brand, `<div style="max-width:760px;margin:0 auto;padding:60px 20px 80px"><a href="/" style="color:var(--mut);font-family:var(--mono);font-size:13px">← Voltar</a><h1 style="font-size:clamp(30px,4vw,44px);margin:20px 0 18px">Política de <span class="grad">privacidade</span></h1><div style="white-space:pre-wrap;line-height:1.75;color:#C9CDD2">${e(text || def)}</div><p class="mut" style="margin-top:28px">${contact ? "Contato: " + e(contact) : ""}</p></div>`, "");
};
export const adminLoginPage = () => shell("Admin · Entrar", `
<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;">
<form class="card" style="width:100%;max-width:400px;padding:32px" onsubmit="go(event)">
<div class="logo" style="margin-bottom:18px"><i></i><span>Haxcode <b>Admin</b></span></div>
<h1 style="font-size:24px;margin-bottom:4px">Painel admin</h1><p class="mut" style="margin-bottom:22px;font-size:14px">Entre para gerenciar chaves, preços e conexões.</p>
<label>Senha</label><input type="password" id="p" autofocus required><div id="cw" style="display:none"><label style="margin-top:12px;display:block">Código do autenticador (6 dígitos)</label><input id="cd" inputmode="numeric" autocomplete="one-time-code" maxlength="6"></div><button class="btn" style="width:100%;margin-top:16px">Entrar</button><p class="bad" id="e" style="margin-top:12px;font-size:14px"></p></form></div>`, `
async function go(e){e.preventDefault();$('e').textContent='';const r=await J('/admin/login',{password:$('p').value,code:$('cd').value});if(r.ok)location.reload();else{if(r.d.need_code){$('cw').style.display='block';$('cd').focus()}$('e').textContent=r.d.error?.message||'Erro'}}`);

// ------------------------------------------------------------------ PAINEL ADMIN
export const adminPage = () => shell("Admin", `
<style>
.app{display:grid;grid-template-columns:248px 1fr;min-height:100vh}
aside{background:#11151A;border-right:1px solid var(--line);padding:22px 14px;position:sticky;top:0;height:100vh;display:flex;flex-direction:column;gap:4px;overflow-y:auto}
.logo{font-weight:900;font-size:18px;display:flex;gap:10px;align-items:center;padding:4px 10px 22px}
aside a{display:flex;gap:11px;align-items:center;padding:10px 12px;border-radius:12px;color:var(--mut);font-weight:600;cursor:pointer;font-size:14px;transition:.15s}
aside a:hover{background:#ffffff08;color:#fff}
aside a.on{background:var(--a);color:#fff;box-shadow:0 8px 22px -10px #FF5A1Faa}
.sp{flex:1}main{padding:30px 34px 80px;min-width:0}
.hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;gap:12px;flex-wrap:wrap}
.hd h1{font-size:28px;letter-spacing:-.02em;font-weight:900}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-bottom:18px}
.kpi .v{font-family:var(--display);font-size:28px;font-weight:900;letter-spacing:-.02em;margin-top:4px}
.kpi .l{color:var(--mut);font-size:13px}.kpi .s{font-size:12.5px;margin-top:2px;color:var(--mut)}
.two{display:grid;grid-template-columns:1.6fr 1fr;gap:14px}
.chart{display:flex;align-items:flex-end;gap:8px;height:190px;padding-top:10px}
.chart .c{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;height:100%;justify-content:flex-end;min-width:0}
.chart .bars{display:flex;gap:3px;align-items:flex-end;width:100%;height:100%;justify-content:center}
.chart .bars i{display:block;width:42%;border-radius:5px 5px 0 0;min-height:2px}
.chart small{font-size:10.5px;color:var(--mut);font-family:var(--mono)}
.form{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px}
.pcards{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px}
.conn{display:grid;grid-template-columns:repeat(auto-fit,minmax(380px,1fr));gap:14px}
.sw{display:inline-block;width:38px;height:22px;background:#23272E;border-radius:99px;position:relative;cursor:pointer;vertical-align:middle;transition:.15s}
.sw:after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;background:#fff;border-radius:50%;transition:.15s}
.sw.on{background:var(--a)}.sw.on:after{left:19px}
.menu{display:none}
@media(max-width:900px){.app{grid-template-columns:1fr}aside{position:static;height:auto;flex-direction:row;flex-wrap:wrap;padding:12px}.logo{padding:4px 10px}.sp{display:none}main{padding:20px 16px 60px}.two{grid-template-columns:1fr}.conn{grid-template-columns:1fr}}
</style>
<div class="app"><aside><div class="logo"><i></i><span>Haxcode <b>Admin</b></span></div>
<a data-p="overview">📊 Visão geral</a><a data-p="clients">👥 Clientes</a><a data-p="orders">💰 Vendas</a><a data-p="keys">🔑 Chaves e clientes</a><a data-p="packs">🏷️ Pacotes e preços</a><a data-p="models">🧠 Modelos</a><a data-p="sec">🛡️ Segurança</a><a data-p="conn">🔌 Conexões</a><a data-p="site">🎨 Site e ajustes</a>
<div class="sp"></div><a href="/" target="_blank">↗ Ver o site</a><a onclick="logout()">Sair</a></aside>
<main id="view"></main></div>
<div class="modal" id="md" onclick="if(event.target==this)closeM()"><div class="box" id="mb"></div></div>`, `
const P=(u,b)=>J(u,b).then(r=>r.d);
const G=u=>fetch(u).then(r=>{if(r.status==401)location.reload();return r.json()});
function openM(h,w){$('mb').innerHTML=h;$('mb').style.maxWidth=w||'';$('md').classList.add('on')}function closeM(){$('md').classList.remove('on')}
async function logout(){await J('/admin/logout');location.reload()}
const pages={};let cur='overview';
function nav(p){cur=p;history.replaceState(null,'','#'+p);document.querySelectorAll('aside a[data-p]').forEach(a=>a.classList.toggle('on',a.dataset.p==p));pages[p]()}
document.querySelectorAll('aside a[data-p]').forEach(a=>a.onclick=()=>nav(a.dataset.p));
const head=(t,extra)=>'<div class="hd"><h1>'+t+'</h1><div>'+(extra||'')+'</div></div>';
const sw=(id,on)=>'<span class="sw'+(on?' on':'')+'" id="'+id+'" onclick="this.classList.toggle(\\'on\\')"></span>';

pages.overview=async()=>{
  const [o,cl,hl]=await Promise.all([G('/admin/api/overview'),G('/admin/api/clients'),G('/admin/api/health')]);const lucro=o.revenue-(o.fixed.monthly>0?0:o.cost_brl)-o.fixed.total;
  const max=Math.max(1,...o.days.map(d=>Math.max(d.revenue,d.cost)));
  const alerts=(o.anthropic?'':'<div class="card" style="border-color:#fbbf2466;margin-bottom:14px">⚠️ A Anthropic ainda não está conectada. <a style="color:var(--sun);cursor:pointer" onclick="nav(\\'conn\\')">Configurar agora</a></div>')+(o.pix?'':'<div class="card" style="border-color:#fbbf2466;margin-bottom:14px">⚠️ O Pix automático está desligado: os pedidos precisam ser liberados à mão. <a style="color:var(--sun);cursor:pointer" onclick="nav(\\'conn\\')">Conectar Mercado Pago</a></div>')+(o.pending?'<div class="card" style="border-color:#FF5A1F66;margin-bottom:14px">🧾 '+o.pending+' pedido(s) aguardando pagamento. <a style="color:var(--sun);cursor:pointer" onclick="nav(\\'orders\\')">Ver pedidos</a></div>':'');
  const mt=o.metrics||{};
  const pct1=v=>v==null?'—':Math.round(v*100)+'%';
  const funnelHtml=mt.funnel?'<div class="card" style="margin-top:14px"><b>Funil (30 dias)</b><table style="margin-top:8px"><tbody>'+
    [['Visitantes',mt.funnel.visitors],['Visitantes únicos',mt.funnel.unique_visitors],['Cadastros',mt.funnel.signups],['Compradores',mt.funnel.buyers]].map(x=>'<tr><td>'+x[0]+'</td><td style="text-align:right">'+f(x[1])+'</td></tr>').join('')+
    '<tr><td class="mut">Conversão visitante → cadastro</td><td style="text-align:right">'+(mt.funnel.visitors?pct1(mt.funnel.signups/mt.funnel.visitors):'—')+'</td></tr>'+
    '<tr><td class="mut">Conversão cadastro → compra</td><td style="text-align:right">'+(mt.funnel.signups?pct1(mt.funnel.buyers/mt.funnel.signups):'—')+'</td></tr></tbody></table></div>':'';
  const marginHtml=mt.margin_by_model&&mt.margin_by_model.length?'<div class="card tw" style="margin-top:14px"><div style="padding:16px 20px 4px"><b>Margem por modelo</b> <span class="mut" style="font-size:13px">· receita estimada pela média de preço por token vendido</span></div><table><thead><tr><th>Modelo</th><th>Chamadas</th><th>Tokens vendidos</th><th>Custo</th><th>Receita est.</th><th>Margem</th></tr></thead><tbody>'+mt.margin_by_model.map(m=>'<tr><td>'+esc(m.model)+'</td><td>'+f(m.calls)+'</td><td>'+f(m.sold)+'</td><td>'+reais(m.cost_brl)+'</td><td>'+reais(m.revenue_est)+'</td><td>'+(m.margin_pct==null?'—':Math.round(m.margin_pct*100)+'%')+'</td></tr>').join('')+'</tbody></table></div>':'';
  $('view').innerHTML=head('Visão geral')+alerts+'<div class="kpis">'+
   [['Receita total',reais(o.revenue),o.paid_orders+' pedidos pagos'],['Receita (30 dias)',reais(o.month),''],['Custo na Anthropic',reais(o.cost_brl),'US$ '+o.cost_usd.toFixed(2)+' · dólar a '+o.rate],['Lucro estimado',reais(lucro),o.revenue?Math.round(100*lucro/o.revenue)+'% de margem':'—'],['Clientes',o.customers,''],['Chamadas',f(o.calls),'']].map(k=>'<div class="card kpi"><div class="l">'+k[0]+'</div><div class="v">'+k[1]+'</div><div class="s">'+k[2]+'</div></div>').join('')+'</div>'+
   '<div class="kpis" style="margin-top:14px">'+
   [['MRR (30 dias)',reais(mt.mrr||0),(mt.active_buyers_30d||0)+' compradores ativos'],['Churn',pct1(mt.churn_rate),(mt.churned||0)+' de '+(mt.prev_buyers||0)+' compradores anteriores'],['Ticket médio',reais(mt.ticket||0),'por pedido pago'],['Compradores ativos (30d)',f(mt.active_buyers_30d||0),'']].map(k=>'<div class="card kpi"><div class="l">'+k[0]+'</div><div class="v">'+k[1]+'</div><div class="s">'+k[2]+'</div></div>').join('')+'</div>'+
   '<div class="two" style="margin-top:14px">'+funnelHtml+marginHtml+'</div>'+
   healthCard(hl)+
   '<div class="two"><div class="card"><b>Últimos 14 dias</b> <span class="mut" style="font-size:13px"> · <span style="color:var(--a)">■</span> receita <span style="color:var(--b)">■</span> custo</span><div class="chart">'+o.days.map(d=>'<div class="c" title="'+new Date(d.day).toLocaleDateString('pt-BR')+': receita '+reais(d.revenue)+' · custo '+reais(d.cost)+'"><div class="bars"><i style="height:'+(100*d.revenue/max)+'%;background:var(--a)"></i><i style="height:'+(100*d.cost/max)+'%;background:var(--b)"></i></div><small>'+new Date(d.day).getDate()+'</small></div>').join('')+'</div></div>'+
   '<div class="card"><b>Consumo por modelo</b><table style="margin-top:8px"><tbody>'+(o.by_model.length?o.by_model.map(m=>'<tr><td>'+esc(m.model)+'</td><td class="mut">'+f(m.calls)+' chamadas<div style="font-size:12px">'+f(m.real)+' reais · '+f(m.sold)+' vendidos</div></td><td style="text-align:right">US$ '+m.cost.toFixed(2)+'</td></tr>').join(''):'<tr><td class="mut">Sem consumo ainda.</td></tr>')+'</tbody></table></div></div>'+
   '<div class="kpis" style="margin-top:14px">'+[['Hoje · chamadas',f(o.today.calls),f(o.today.active)+' chaves ativas'],['Hoje · tokens vendidos',f(o.today.sold),''],['Hoje · custo',reais(o.today.cost_brl),'']].map(k=>'<div class="card kpi"><div class="l">'+k[0]+'</div><div class="v">'+k[1]+'</div><div class="mut" style="font-size:12px">'+k[2]+'</div></div>').join('')+'</div>'+
   '<div class="two" style="margin-top:14px"><div class="card"><b>Maiores consumos (7 dias)</b> <a style="color:var(--a2);cursor:pointer;font-size:13px;margin-left:8px" onclick="nav(\\'clients\\')">ver todos</a><table style="margin-top:8px"><tbody>'+(cl.filter(c=>c.d7>0).sort((a,b)=>b.d7-a.d7).slice(0,6).map(c=>'<tr style="cursor:pointer" onclick="nav(\\'clients\\');setTimeout(()=>cdetail('+c.id+'),300)"><td><b>'+esc(c.name)+'</b><div class="mut" style="font-size:12px">'+loc(c.geo)+'</div></td><td style="text-align:right">'+f(c.d7)+'<div class="mut" style="font-size:12px">custo '+reais(c.cost7_brl)+'</div></td></tr>').join('')||'<tr><td class="mut">Sem consumo nos últimos 7 dias.</td></tr>')+'</tbody></table></div>'+
   '<div class="card"><b>De onde vêm os clientes</b><table style="margin-top:8px"><tbody>'+(()=>{const m={};cl.forEach(c=>{const g=c.geo;if(!g||!g.country||g.country=='Rede local')return;const k=g.cc+'|'+(g.region||g.country)+'|'+g.country;m[k]=(m[k]||0)+1});const r=Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,8);return r.length?r.map(([k,n])=>{const[cc,reg,ct]=k.split('|');return '<tr><td>'+flag(cc)+' '+esc(reg)+' <span class="mut">· '+esc(ct)+'</span></td><td style="text-align:right">'+n+(n==1?' cliente':' clientes')+'</td></tr>'}).join(''):'<tr><td class="mut">Sem localização ainda. Ela aparece depois do primeiro acesso dos clientes.</td></tr>'})()+'</tbody></table></div></div>';
};
function healthCard(h){const mx=Math.max(1,...h.hours.map(x=>x.n)),pc=(h.rate*100).toFixed(1).replace('.',','),bad=h.rate>0.05,st=Object.keys(h.by_status).map(k=>(k=='0'?'sem resposta':'HTTP '+k)+': '+h.by_status[k]).join(' · ');
 return '<div class="card" style="margin:14px 0"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px"><b>Saúde do provedor (24 h)</b><span class="badge '+(!h.total?'warn':bad?'bad':'ok')+'">'+(!h.total?'sem chamadas ainda':bad?'instável':'estável')+'</span></div>'+
 '<div class="kpis" style="margin-top:10px">'+[['Chamadas',f(h.total),f(h.ok)+' com sucesso'],['Taxa de erro',pc+'%',st||'nenhum erro'],['Latência p50',h.p50==null?'—':h.p50+' ms','até o provedor responder'],['Latência p95',h.p95==null?'—':h.p95+' ms',h.last_error?'último erro '+new Date(h.last_error.ts).toLocaleString('pt-BR'):'sem erros']].map(k=>'<div class="card kpi"><div class="mut" style="font-size:13px">'+k[0]+'</div><div style="font-size:24px;font-weight:700">'+k[1]+'</div><div class="mut" style="font-size:12px">'+k[2]+'</div></div>').join('')+'</div>'+
 '<div class="chart" style="margin-top:10px;height:60px">'+h.hours.map(x=>'<div title="'+x.h+'h: '+x.n+' chamadas, '+x.err+' erros" style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:100%"><div style="height:'+Math.round(x.n/mx*100)+'%;min-height:'+(x.n?2:0)+'px;background:'+(x.err?'var(--bad,#ff6b7a)':'var(--a)')+';border-radius:3px"></div></div>').join('')+'</div></div>'}
const flag=cc=>cc&&cc.length==2?String.fromCodePoint(...[...cc.toUpperCase()].map(c=>127397+c.charCodeAt(0))):'';
const loc=g=>{if(!g||!g.ip)return '<span class="mut">sem dados</span>';if(g.country=='Rede local')return '<span class="mut">rede local</span>';if(!g.country)return '<span class="mut">localização indisponível</span>';return (flag(g.cc)+' '+esc([g.city,g.region].filter(Boolean).join(', ')||g.country)+(g.city||g.region?' <span class="mut">· '+esc(g.country)+'</span>':''))};
const ago=t=>{if(!t)return 'nunca';const s=(Date.now()-t)/1000;if(s<60)return 'agora';if(s<3600)return Math.floor(s/60)+' min';if(s<86400)return Math.floor(s/3600)+' h';return Math.floor(s/86400)+' d'};
let CL=[];
pages.clients=async()=>{
  CL=await G('/admin/api/clients');
  $('view').innerHTML=head('Clientes','<button class="btn ghost" onclick="csvCl()">Exportar CSV</button>')+
   '<div style="display:flex;gap:10px;margin-bottom:14px;flex-wrap:wrap"><input id="cq" placeholder="Buscar por nome ou email" oninput="rcl()" style="flex:1;min-width:220px"><select id="cs" onchange="rcl()" style="max-width:240px"><option value="d7">Maior consumo (7 dias)</option><option value="sold">Maior consumo total</option><option value="last_use">Uso mais recente</option><option value="balance">Maior saldo</option><option value="created_at">Cadastro mais recente</option></select></div>'+
   '<div class="card tw"><table><thead><tr><th>Cliente</th><th>Localização</th><th>Consumo</th><th>Saldo</th><th>Último uso</th><th></th></tr></thead><tbody id="cb"></tbody></table></div>'+
   '<p class="mut" style="font-size:12.5px;margin-top:12px">Localização aproximada, estimada pelo IP (cidade pode estar errada, e VPN esconde o local real). Os IPs são dados pessoais: mencione isso na sua política de privacidade.</p>';
  rcl();
};
function rcl(){
  const q=$('cq').value.toLowerCase(),k=$('cs').value;
  const l=CL.filter(c=>(c.name+' '+c.email).toLowerCase().includes(q)).sort((a,b)=>(b[k]||0)-(a[k]||0));
  $('cb').innerHTML=l.length?l.map(c=>'<tr style="cursor:pointer" onclick="cdetail('+c.id+')"><td><b>'+esc(c.name)+'</b><div class="mut" style="font-size:13px">'+esc(c.email||'sem email')+'</div></td>'+
   '<td>'+loc(c.geo)+(c.geo&&c.geo.ip?'<div class="mut" style="font-size:12px">'+esc(c.geo.ip)+'</div>':'')+'</td>'+
   '<td><b>'+f(c.d7)+'</b> <span class="mut" style="font-size:12px">7 dias</span><div class="mut" style="font-size:12px">total '+f(c.sold)+' vendidos · '+f(c.real)+' reais · custo '+reais(c.cost_brl)+'</div></td>'+
   '<td>'+f(c.balance)+(c.active_keys==0?' <span class="badge bad">sem chave</span>':'')+(c.balance>0&&c.balance<5e6?' <span class="badge warn">baixo</span>':'')+'</td>'+
   '<td class="mut">'+ago(c.last_use)+(c.ips7>=4?' <span class="badge warn" title="Chave usada em '+c.ips7+' IPs diferentes nos últimos 7 dias">'+c.ips7+' IPs</span>':'')+'</td>'+
   '<td style="text-align:right"><button class="btn ghost sm">Ver</button></td></tr>').join(''):'<tr><td class="mut" colspan="6">Nenhum cliente encontrado.</td></tr>';
}
function csvCl(){
  const nl=String.fromCharCode(10),q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
  const rows=[['Nome','Email','Cidade','Estado','País','IP','Saldo','Consumo 7 dias','Consumo total vendidos','Tokens reais','Custo R$','Pago R$','Último uso','Cadastro']].concat(CL.map(c=>[c.name,c.email,c.geo?.city,c.geo?.region,c.geo?.country,c.geo?.ip,Math.round(c.balance),Math.round(c.d7),Math.round(c.sold),Math.round(c.real),c.cost_brl.toFixed(2),(c.spent_cents/100).toFixed(2),c.last_use?new Date(c.last_use).toISOString():'',new Date(c.created_at).toISOString()]));
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([String.fromCharCode(65279)+rows.map(r=>r.map(q).join(';')).join(nl)],{type:'text/csv'}));a.download='clientes.csv';a.click();
}
async function cdetail(id){
  const d=await P('/admin/api/client',{id});if(!d.customer){toast('Erro ao abrir',1);return}
  const c=d.customer,tot=d.by_model.reduce((a,m)=>({sold:a.sold+m.sold,real:a.real+m.real,cost:a.cost+m.cost,calls:a.calls+m.calls}),{sold:0,real:0,cost:0,calls:0});
  const cost=tot.cost*d.rate,paid=d.orders.filter(o=>o.status=='paid').reduce((a,o)=>a+o.price_cents,0)/100,bal=d.keys.filter(k=>!k.revoked).reduce((a,k)=>a+k.balance,0);
  const mx=Math.max(1,...d.days.map(x=>x.sold));
  const stat=(l,v,s)=>'<div class="card kpi" style="padding:14px"><div class="l">'+l+'</div><div class="v" style="font-size:22px">'+v+'</div><div class="mut" style="font-size:12px">'+(s||'')+'</div></div>';
  openM('<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:16px"><div><h3 style="font-size:22px">'+esc(c.name)+'</h3><div class="mut">'+esc(c.email||'sem email')+' · cliente desde '+dd(c.created_at)+'</div></div><button class="btn ghost sm" onclick="closeM()">Fechar</button></div>'+
   '<div class="kpis" style="margin-bottom:14px">'+stat('Saldo',f(bal),'tokens vendidos')+stat('Consumido',f(tot.sold),f(tot.real)+' tokens reais')+stat('Custo Anthropic',reais(cost),f(tot.calls)+' chamadas')+stat('Já pagou',reais(paid),(paid>0?'lucro '+reais(paid-cost):'sem compras'))+'</div>'+
   '<div class="card" style="margin-bottom:14px"><b>Consumo nos últimos 14 dias</b><div class="chart" style="margin-top:10px;height:110px">'+d.days.map(x=>'<div class="c" title="'+new Date(x.day).toLocaleDateString('pt-BR')+': '+f(x.sold)+' tokens · '+f(x.calls)+' chamadas · '+reais(x.cost)+'"><div class="bars"><i style="height:'+(100*x.sold/mx)+'%;background:var(--a);width:60%"></i></div><small>'+new Date(x.day).getDate()+'</small></div>').join('')+'</div></div>'+
   '<div class="two" style="margin-bottom:14px"><div class="card"><b>Localização</b><table style="margin-top:8px"><tbody><tr><td class="mut">Cadastro</td><td>'+loc(c.signup_geo)+'<div class="mut" style="font-size:12px">'+esc(c.signup_ip||'')+'</div></td></tr><tr><td class="mut">Último login</td><td>'+loc(c.login_geo)+'<div class="mut" style="font-size:12px">'+esc(c.login_ip||'')+(c.login_at?' · '+dt(c.login_at):'')+'</div></td></tr></tbody></table>'+
   '<b style="display:block;margin-top:14px">IPs que usaram a chave</b><table style="margin-top:8px"><tbody>'+(d.ips.length?d.ips.map(i=>'<tr><td>'+loc(i.geo)+'<div class="mut" style="font-size:12px">'+esc(i.ip)+(i.geo&&i.geo.isp?' · '+esc(i.geo.isp):'')+'</div></td><td class="mut" style="text-align:right">'+f(i.calls)+' chamadas<div style="font-size:12px">'+ago(i.last)+'</div></td></tr>').join(''):'<tr><td class="mut">Nenhuma chamada ainda.</td></tr>')+'</tbody></table>'+(d.ips.length>=4?'<p class="mut" style="font-size:12.5px;margin-top:10px">Vários IPs distintos podem indicar que a chave está sendo compartilhada.</p>':'')+'</div>'+
   '<div class="card"><b>Por modelo</b><table style="margin-top:8px"><tbody>'+(d.by_model.length?d.by_model.map(m=>'<tr><td>'+esc(m.model)+'<div class="mut" style="font-size:12px">'+f(m.calls)+' chamadas</div></td><td style="text-align:right">'+f(m.sold)+'<div class="mut" style="font-size:12px">'+f(m.real)+' reais · US$ '+m.cost.toFixed(2)+'</div></td></tr>').join(''):'<tr><td class="mut">Sem consumo.</td></tr>')+'</tbody></table>'+
   '<b style="display:block;margin-top:14px">Chaves</b><table style="margin-top:8px"><tbody>'+(d.keys.length?d.keys.map(k=>'<tr><td><code>'+esc(k.prefix)+'…'+esc(k.last4||'')+'</code> '+(k.revoked?'<span class="badge bad">revogada</span>':'')+'<div class="mut" style="font-size:12px">saldo '+f(k.balance)+' · validade '+dd(k.expires_at)+'</div></td><td style="text-align:right;white-space:nowrap"><button class="btn ghost sm" onclick="topup('+k.id+')">+ tokens</button> <button class="btn ghost sm" onclick="rvc('+k.id+','+(k.revoked?0:1)+','+c.id+')">'+(k.revoked?'Reativar':'Revogar')+'</button></td></tr>').join(''):'<tr><td class="mut">Sem chaves.</td></tr>')+'</tbody></table></div></div>'+
   '<div class="card tw" style="margin-bottom:14px"><b>Últimas chamadas</b><table style="margin-top:8px"><thead><tr><th>Quando</th><th>Modelo</th><th>Tokens reais</th><th>Vendidos</th><th>Local</th></tr></thead><tbody>'+(d.logs.length?d.logs.map(l=>'<tr><td class="mut">'+dt(l.created_at)+'</td><td>'+esc(l.model)+'</td><td>'+f(l.input_tokens+l.output_tokens)+'</td><td>'+f(l.credits)+'</td><td>'+loc(l.geo)+'</td></tr>').join(''):'<tr><td class="mut" colspan="5">Sem chamadas.</td></tr>')+'</tbody></table></div>'+
   '<div class="card tw"><b>Pedidos</b><table style="margin-top:8px"><tbody>'+(d.orders.length?d.orders.map(o=>'<tr><td>#'+o.id+' '+esc(o.pack||'')+'</td><td>'+brl(o.price_cents)+'</td><td class="mut">'+dt(o.created_at)+'</td><td><span class="badge '+(o.status=='paid'?'ok':'warn')+'">'+(o.status=='paid'?'pago':'pendente')+'</span></td></tr>').join(''):'<tr><td class="mut">Sem pedidos.</td></tr>')+'</tbody></table></div>','920px');
}
async function rvc(id,revoked,cid){await P('/admin/api/revoke',{id,revoked});cdetail(cid)}

let SL=null;
pages.orders=async()=>{
  SL=await G('/admin/api/sales');const s=SL;const RT=await G('/admin/api/retention');
  const cmp=(a,b)=>{if(!b)return '';const d=a-b;return '<span style="color:var(--'+(d>=0?'ok':'bad')+')">'+(d>=0?'+':'')+reais(d)+' vs ontem</span>'};
  const kpi=(l,v,sub)=>'<div class="card kpi"><div class="l">'+l+'</div><div class="v">'+v+'</div><div class="mut" style="font-size:12.5px">'+(sub||'')+'</div></div>';
  const mx=Math.max(1,...s.by_day.map(d=>d.revenue)),hm=Math.max(1,...s.hours);
  const packMax=Math.max(1,...s.by_pack.map(x=>x.revenue));
  const net=s.costs.net,gross=s.all.revenue;
  $('view').innerHTML=head('Vendas','<button class="btn ghost" onclick="csvSales()">Exportar CSV</button>')+
   '<div class="kpis">'+kpi('Hoje',reais(s.today.revenue),s.today.count+(s.today.count==1?' venda':' vendas')+' · '+cmp(s.today.revenue,s.yesterday.revenue))+kpi('Últimos 7 dias',reais(s.d7.revenue),s.d7.count+' vendas · '+f(s.d7.tokens)+' tokens')+kpi('Últimos 30 dias',reais(s.d30.revenue),s.d30.count+' vendas')+kpi('Receita total',reais(gross),s.all.count+' vendas · '+f(s.all.tokens)+' tokens')+'</div>'+
   '<div class="kpis" style="margin-top:14px">'+kpi('Ticket médio',reais(s.ticket),'por venda paga')+kpi('Conversão',Math.round(s.conversion*100)+'%','pedidos que viraram pagamento')+kpi('Aguardando pagamento',s.pending.count,reais(s.pending.value)+' em aberto')+kpi('Lucro líquido',reais(net),gross?Math.round(100*net/gross)+'% da receita':'—')+'</div>'+
   (s.costs.fixed.monthly?'<div class="card" style="margin-top:14px"><b>Plano do mês</b><div class="mut" style="font-size:13px;margin:4px 0 10px">Receita deste mês: '+reais(s.month_cal.revenue)+' de '+reais(s.costs.fixed.monthly)+' do plano'+(s.month_cal.revenue>=s.costs.fixed.monthly?' · <span style="color:var(--ok)">plano pago, o resto é lucro</span>':' · faltam '+reais(s.costs.fixed.monthly-s.month_cal.revenue))+'</div><div style="height:10px;border-radius:99px;background:#ffffff14"><div style="height:10px;border-radius:99px;background:var(--a);width:'+Math.min(100,100*s.month_cal.revenue/s.costs.fixed.monthly)+'%"></div></div></div>':'')+'<div class="card" style="margin-top:14px"><b>Receita dos últimos 30 dias</b> <span class="mut" style="font-size:13px"> · <span style="color:var(--a)">■</span> receita <span style="color:var(--b)">■</span> custo Anthropic</span><div class="chart" style="margin-top:10px;height:150px">'+s.by_day.map(d=>'<div class="c" title="'+new Date(d.day).toLocaleDateString('pt-BR')+': '+reais(d.revenue)+' · '+d.count+' vendas · custo '+reais(d.cost)+'"><div class="bars"><i style="height:'+(100*d.revenue/mx)+'%;background:var(--a)"></i><i style="height:'+(100*d.cost/mx)+'%;background:var(--b)"></i></div><small>'+new Date(d.day).getDate()+'</small></div>').join('')+'</div></div>'+
   (()=>{const pl=s.plan,fx=s.costs.fixed;if(!pl)return '';const usedPct=pl.sold_tokens?Math.round(100*pl.used_sold/pl.sold_tokens):0;
    return '<div class="kpis" style="margin-top:14px">'+kpi('Ponto de equilíbrio',fx.monthly?(pl.missing>0?pl.orders_to_break_even+' vendas':'Atingido'):'—',fx.monthly?(pl.missing>0?'faltam '+reais(pl.missing)+' para pagar o plano do mês':'plano do mês pago, o resto é lucro'):'defina o custo fixo em Site e ajustes')+kpi('Tokens vendidos ainda não usados',f(pl.unused_tokens),'≈ '+reais(pl.unused_value)+' em saldo de clientes')+kpi('Uso do que foi vendido',usedPct+'%',f(pl.used_sold)+' de '+f(pl.sold_tokens)+' tokens')+kpi('Líquido por venda (média)',reais(pl.avg_net),'depois da taxa do Pix')+'</div>'+
    '<div class="card tw" style="margin-top:14px"><div style="padding:16px 20px 4px"><b>Preço por pacote</b><div class="mut" style="font-size:12.5px;margin-top:4px">Preço por 1 milhão de tokens vendidos e por 1 milhão de tokens reais'+(pl.mult_min?' (multiplicadores '+pl.mult_min+'x a '+pl.mult_max+'x)':'')+'.</div></div><table><thead><tr><th>Pacote</th><th>Preço</th><th>Tokens</th><th>R$/M vendido</th><th>R$/M real</th><th>Líquido (após Pix)</th></tr></thead><tbody>'+pl.packs.map(x=>'<tr><td>'+esc(x.name)+'</td><td>'+reais(x.price)+'</td><td>'+f(x.tokens)+'</td><td>'+reais(x.per_m)+'</td><td>'+(x.real_min==null?'—':x.real_min==x.real_max?reais(x.real_min):reais(x.real_min)+' a '+reais(x.real_max))+'</td><td>'+reais(x.net)+'</td></tr>').join('')+'</tbody></table></div>'})()+
   '<div class="two" style="margin-top:14px"><div class="card"><b>Resumo financeiro (total)</b><table style="margin-top:8px"><tbody>'+
     '<tr><td>Receita bruta</td><td style="text-align:right">'+reais(gross)+'</td></tr>'+
     '<tr><td class="mut">Taxas Pix estimadas ('+s.fee_pct+'%)</td><td style="text-align:right" class="mut">− '+reais(s.costs.fees)+'</td></tr>'+
     (s.costs.fixed.monthly?'':'<tr><td class="mut">Custo por uso (estimado)</td><td style="text-align:right" class="mut">− '+reais(s.costs.anthropic)+'</td></tr>')+(s.costs.fixed.monthly?'<tr><td class="mut">Plano do provedor ('+reais(s.costs.fixed.monthly)+' × '+s.costs.fixed.months+' '+(s.costs.fixed.months==1?'mês':'meses')+')</td><td style="text-align:right" class="mut">− '+reais(s.costs.fixed.total)+'</td></tr>':'')+
     '<tr><td><b>Lucro líquido</b></td><td style="text-align:right"><b>'+reais(net)+'</b></td></tr></tbody></table><p class="mut" style="font-size:12.5px;margin-top:10px">Estimativa: não inclui impostos. A taxa do Pix pode ser ajustada em Site e ajustes.</p></div>'+
   '<div class="card"><b>Vendas por pacote</b><table style="margin-top:8px"><tbody>'+(s.by_pack.length?s.by_pack.map(x=>'<tr><td>'+esc(x.name)+'<div style="height:5px;border-radius:9px;background:var(--a);width:'+Math.max(4,100*x.revenue/packMax)+'%;margin-top:6px"></div></td><td class="mut" style="text-align:right">'+x.count+'x</td><td style="text-align:right">'+reais(x.revenue)+'</td></tr>').join(''):'<tr><td class="mut">Sem vendas ainda.</td></tr>')+'</tbody></table></div></div>'+
   (()=>{const wa=(ph,txt)=>{const d=(ph||'').replace(/\\D/g,'');if(!d)return '';return '<a href="https://wa.me/'+(d.length<=11?'55'+d:d)+'?text='+encodeURIComponent(txt)+'" target="_blank" style="color:var(--ok)">WhatsApp</a>'};
    const ml=(em,sub,txt)=>em?'<a href="mailto:'+esc(em)+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(txt)+'" style="color:var(--sun)">Email</a>':'';
    const ct=(c,sub,txt)=>[wa(c.phone,txt),ml(c.email,sub,txt)].filter(Boolean).join(' · ')||'<span class="mut">sem contato</span>';
    const rate=RT.buyers?Math.round(100*RT.repeat_buyers/RT.buyers):0;
    return '<div class="card" style="margin-top:14px"><b>Recompra</b><div class="mut" style="font-size:13px;margin:4px 0 10px">'+RT.repeat_buyers+' de '+RT.buyers+' compradores voltaram ('+rate+'%)'+(RT.avg_days_to_second!=null?' · levam em média '+RT.avg_days_to_second.toFixed(1).replace('.',',')+' dias para a segunda compra':'')+'. O aviso automático ao cliente exige um serviço de email ou WhatsApp; aqui você chama com 1 clique.</div>'+
    '<div class="two"><div><b style="font-size:14px">Saldo acabando ('+RT.low.length+')</b><table style="margin-top:6px"><tbody>'+(RT.low.length?RT.low.slice(0,10).map(c=>'<tr><td><b>'+esc(c.name)+'</b><div class="mut" style="font-size:12px">'+f(c.balance)+' de '+f(c.bought)+' tokens ('+Math.round(100*c.pct)+'%)</div></td><td style="text-align:right;font-size:13px">'+ct(c,'Seu saldo está acabando','Olá '+c.name+', seu saldo de tokens na '+RT.business+' está acabando ('+f(c.balance)+' restantes). Quer renovar? Entre no seu painel e compre mais em poucos minutos.')+'</td></tr>').join(''):'<tr><td class="mut">Nenhum cliente com saldo baixo.</td></tr>')+'</tbody></table></div>'+
    '<div><b style="font-size:14px">Pix não pago ('+RT.pending.length+')</b><table style="margin-top:6px"><tbody>'+(RT.pending.length?RT.pending.slice(0,10).map(o=>'<tr><td><b>'+esc(o.name)+'</b><div class="mut" style="font-size:12px">#'+o.id+' · '+esc(o.pack||'')+' · '+reais(o.price_cents/100)+' · há '+(Math.round((Date.now()-o.created_at)/36e5)<1?Math.round((Date.now()-o.created_at)/6e4)+' min':Math.round((Date.now()-o.created_at)/36e5)+' h')+'</div></td><td style="text-align:right;font-size:13px">'+ct(o,'Seu pedido está aguardando pagamento','Olá '+o.name+', vi que seu pedido #'+o.id+' ('+(o.pack||'pacote')+') na '+RT.business+' ficou aguardando o Pix. Precisa de ajuda para concluir?')+'</td></tr>').join(''):'<tr><td class="mut">Nenhum pedido parado.</td></tr>')+'</tbody></table></div></div></div>'})()+
   '<div class="two" style="margin-top:14px"><div class="card"><b>Compradores</b><div class="mut" style="font-size:13px;margin:4px 0 8px">'+s.buyers.total+' clientes já compraram'+(s.buyers.total?' · '+s.buyers.repeat+' voltaram a comprar ('+Math.round(100*s.buyers.repeat/s.buyers.total)+'%)':'')+'</div><table><tbody>'+(s.buyers.top.length?s.buyers.top.map(b=>'<tr><td><b>'+esc(b.name)+'</b><div class="mut" style="font-size:12px">'+esc(b.email||'')+'</div></td><td class="mut" style="text-align:right">'+b.count+(b.count==1?' compra':' compras')+'</td><td style="text-align:right">'+reais(b.revenue)+'</td></tr>').join(''):'<tr><td class="mut">Sem compradores ainda.</td></tr>')+'</tbody></table></div>'+
   '<div class="card"><b>Como pagam</b><table style="margin-top:8px"><tbody>'+(s.by_method.length?s.by_method.map(x=>'<tr><td>'+esc(x.name)+'</td><td class="mut" style="text-align:right">'+x.count+'x</td><td style="text-align:right">'+reais(x.revenue)+'</td></tr>').join(''):'<tr><td class="mut">Sem vendas ainda.</td></tr>')+'</tbody></table>'+
   '<b style="display:block;margin-top:16px">Horário das compras</b><div class="chart" style="height:70px;margin-top:8px">'+s.hours.map((n,h)=>'<div class="c" title="'+h+'h: '+n+' vendas"><div class="bars"><i style="height:'+(100*n/hm)+'%;background:var(--a);width:70%"></i></div></div>').join('')+'</div><div class="mut" style="display:flex;justify-content:space-between;font-size:11px;margin-top:4px"><span>0h</span><span>12h</span><span>23h</span></div></div></div>'+
   '<h2 style="font-size:18px;margin:30px 0 12px">Todos os pedidos</h2>'+
   '<div style="display:flex;gap:10px;margin-bottom:14px;flex-wrap:wrap"><input id="sq" placeholder="Buscar por cliente, email ou nº do pedido" oninput="rsl()" style="flex:1;min-width:220px"><select id="ss" onchange="rsl()" style="max-width:190px"><option value="">Todos os status</option><option value="paid">Pagos</option><option value="pending">Aguardando</option><option value="canceled">Cancelados</option></select><select id="sp" onchange="rsl()" style="max-width:190px"><option value="0">Todo o período</option><option value="1">Hoje</option><option value="7">7 dias</option><option value="30">30 dias</option></select><select id="sk" onchange="rsl()" style="max-width:220px"><option value="">Todos os pacotes</option>'+s.by_pack.map(x=>'<option>'+esc(x.name)+'</option>').join('')+'</select></div>'+
   '<div class="card tw"><table><thead><tr><th>Pedido</th><th>Cliente</th><th>Pacote</th><th>Valor</th><th>Criado</th><th>Pagamento</th><th>Status</th><th></th></tr></thead><tbody id="sb"></tbody></table></div><div class="mut" id="sc" style="font-size:13px;margin-top:10px"></div>';
  rsl();
};
function rsl(){
  const s=SL,q=$('sq').value.toLowerCase(),st=$('ss').value,days=+$('sp').value,pk=$('sk').value;
  const t0=new Date().setHours(0,0,0,0)-(days>0?(days-1)*864e5:0);
  const l=s.orders.filter(o=>(!st||o.status==st)&&(!pk||o.pack==pk)&&(!days||o.created_at>=t0)&&((o.name+' '+(o.email||'')+' #'+o.id).toLowerCase().includes(q)));
  const badge=o=>o.status=='paid'?'<span class="badge ok">pago</span>':o.status=='canceled'?'<span class="badge bad">cancelado</span>':o.status=='refunded'?'<span class="badge bad">reembolsado</span>':'<span class="badge warn">aguardando</span>';
  $('sb').innerHTML=l.length?l.slice(0,300).map(o=>'<tr><td><b>#'+o.id+'</b></td><td><b>'+esc(o.name)+'</b><div class="mut" style="font-size:13px">'+esc(o.email||'')+'</div></td><td>'+esc(o.pack||'')+'<div class="mut" style="font-size:12px">'+f(o.tokens)+' tokens</div></td><td>'+brl(o.price_cents)+'</td><td class="mut">'+dt(o.created_at)+'</td><td class="mut">'+(o.status=='paid'?dt(o.paid_at)+'<div style="font-size:12px">'+(o.paid_by=='manual'?'manual':'Pix automático')+'</div>':'—')+(o.note?'<div style="font-size:12px;color:var(--sun)">'+esc(o.note)+'</div>':'')+'</td><td>'+badge(o)+'</td><td style="text-align:right;white-space:nowrap"><a class="btn ghost sm" href="/admin/recibo/'+o.id+'" target="_blank">Recibo</a> '+(o.status=='pending'?'<button class="btn sm" onclick="paid('+o.id+')">Marcar pago</button> <button class="btn ghost sm" onclick="cancelOrder('+o.id+')">Cancelar</button>':'')+' <button class="btn ghost sm" title="Anotação" onclick="noteOrder('+o.id+')">Nota</button>'+(o.status=='paid'?' <button class="btn ghost sm" onclick="refundOrder('+o.id+')">Reembolsar</button>':'')+'</td></tr>').join(''):'<tr><td class="mut" colspan="8">Nenhum pedido encontrado.</td></tr>';
  $('sc').textContent=l.length+(l.length==1?' pedido':' pedidos')+' · '+reais(l.filter(o=>o.status=='paid').reduce((a,o)=>a+o.price_cents,0)/100)+' pagos nesta lista'+(l.length>300?' (mostrando os 300 mais recentes)':'');
}
async function refundOrder(id){if(!confirm('Marcar o pedido #'+id+' como reembolsado? Isso NÃO devolve o dinheiro: faça o estorno no Mercado Pago ou no seu banco.'))return;const rm=confirm('Também tirar do cliente os tokens desse pedido? OK = tirar, Cancelar = manter o saldo.');const r=await P('/admin/api/order/refund',{id,remove_tokens:rm});if(r.error){toast(r.error.message,true);return}toast('Pedido reembolsado'+(rm?' · '+f(r.removed)+' tokens removidos':''));pages.orders()}
async function cancelOrder(id){if(!confirm('Cancelar o pedido #'+id+'? O cliente não recebe saldo.'))return;await P('/admin/api/order/cancel',{id});toast('Pedido cancelado');pages.orders()}
async function noteOrder(id){const o=SL.orders.find(x=>x.id==id),n=prompt('Anotação do pedido #'+id+' (só você vê):',o.note||'');if(n===null)return;await P('/admin/api/order/note',{id,note:n});pages.orders()}
function csvSales(){
  const nl=String.fromCharCode(10),q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
  const rows=[['Pedido','Cliente','Email','Pacote','Tokens','Valor R$','Status','Criado','Pago em','Forma','Anotação']].concat(SL.orders.map(o=>[o.id,o.name,o.email,o.pack,Math.round(o.tokens),(o.price_cents/100).toFixed(2),o.status,o.created_at?new Date(o.created_at).toISOString():'',o.paid_at?new Date(o.paid_at).toISOString():'',o.status=='paid'?(o.paid_by=='manual'?'manual':'pix automatico'):'',o.note||'']));
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([String.fromCharCode(65279)+rows.map(r=>r.map(q).join(';')).join(nl)],{type:'text/csv'}));a.download='vendas.csv';a.click();
}
async function paid(id){if(!confirm('Confirmar que o pedido #'+id+' foi pago? Isso libera o saldo ao cliente.'))return;await P('/admin/api/order/paid',{id});toast('Saldo liberado');pages.orders()}

pages.keys=async()=>{
  const [s,cs]=await Promise.all([G('/admin/api/state'),G('/admin/api/customers')]);
  $('view').innerHTML=head('Chaves e clientes','<button class="btn" onclick="newKey()">+ Gerar chave</button>')+
   '<div class="card tw"><table><thead><tr><th>Cliente</th><th>Chave</th><th>Saldo</th><th>Validade</th><th>Custo (US$)</th><th></th></tr></thead><tbody>'+(s.keys.length?s.keys.map(k=>'<tr><td><b>'+esc(k.name)+'</b><div class="mut" style="font-size:13px">'+esc(k.email)+'</div></td><td><code>'+esc(k.prefix)+'…</code> '+(k.revoked?'<span class="badge bad">revogada</span>':'')+'</td><td>'+f(k.balance)+'</td><td class="mut">'+dd(k.expires_at)+'</td><td>'+k.cost_usd.toFixed(2)+'</td><td style="text-align:right;white-space:nowrap"><button class="btn ghost sm" onclick="topup('+k.id+')">+ tokens</button> <button class="btn ghost sm" title="Limites desta chave" onclick="klim('+k.id+','+(k.rpm_limit==null?'null':k.rpm_limit)+','+(k.win_limit==null?'null':k.win_limit)+')">Limites</button> <button class="btn ghost sm" onclick="rv('+k.id+','+(k.revoked?0:1)+')">'+(k.revoked?'Reativar':'Revogar')+'</button></td></tr>').join(''):'<tr><td class="mut" colspan="6">Nenhuma chave ainda.</td></tr>')+'</tbody></table></div>'+
   '<h2 style="font-size:18px;margin:30px 0 12px">Clientes cadastrados</h2><div class="card tw"><table><thead><tr><th>Nome</th><th>Email</th><th>Cadastro</th><th>Já comprou</th><th>Saldo</th><th></th></tr></thead><tbody>'+(cs.length?cs.map(c=>'<tr><td><b>'+esc(c.name)+'</b></td><td class="mut">'+esc(c.email)+'</td><td class="mut">'+dt(c.created_at)+'</td><td>'+brl(c.spent_cents)+'</td><td>'+f(c.balance)+'</td><td style="text-align:right"><button class="btn ghost sm" onclick="resetPw('+c.id+')">Nova senha</button></td></tr>').join(''):'<tr><td class="mut" colspan="6">Nenhum cliente ainda.</td></tr>')+'</tbody></table></div>';
};
async function klim(id,rpm,win){const a=prompt('Requisições por minuto desta chave (vazio = padrão global, 0 = sem limite):',rpm==null?'':rpm);if(a===null)return;const b=prompt('Limite de tokens de entrada na janela (vazio = padrão global, 0 = sem limite):',win==null?'':win);if(b===null)return;await P('/admin/api/keylimits',{id,rpm:a.trim(),win_limit:b.trim()});toast('Limites salvos');pages.keys()}
async function resetPw(id){if(!confirm('Gerar uma senha temporária para este cliente? A senha atual deixa de valer e ele sai de todos os dispositivos.'))return;const r=await P('/admin/api/customer/reset',{id});if(r.error){toast(r.error.message,true);return}prompt('Senha temporária (envie ao cliente; ele pode trocar depois):',r.password)}
function newKey(){openM('<h3 style="font-size:20px;margin-bottom:16px">Gerar chave</h3><div style="display:grid;gap:12px"><div><label>Cliente</label><input id="n"></div><div><label>Email</label><input id="e"></div><div><label>Tokens</label><input id="c" type="number" value="100000000"></div><div><label>Validade em dias (vazio = sem validade)</label><input id="d" type="number"></div><div><label>Limite diário de tokens (opcional)</label><input id="l" type="number"></div><button class="btn" onclick="mk()">Gerar</button></div>')}
async function mk(){const r=await P('/admin/api/key',{name:$('n').value,email:$('e').value,credits:$('c').value,days:$('d').value,daily_limit:$('l').value});
  if(r.key){openM('<h3 style="font-size:20px;margin-bottom:6px">Chave criada</h3><p class="mut" style="margin-bottom:14px">Copie agora. Ela não será mostrada de novo.</p><code style="display:block;padding:12px">'+esc(r.key)+'</code><button class="btn" style="margin-top:16px;width:100%" onclick="navigator.clipboard.writeText(\\''+esc(r.key)+'\\');toast(\\'Copiado\\');closeM();pages.keys()">Copiar e fechar</button>')}else toast(r.error?.message||'Erro',1)}
function topup(id){openM('<h3 style="font-size:20px;margin-bottom:16px">Adicionar tokens</h3><div style="display:grid;gap:12px"><div><label>Tokens a adicionar</label><input id="c" type="number" value="100000000"></div><div><label>Nova validade em dias (vazio = manter)</label><input id="d" type="number"></div><div style="display:flex;gap:10px;align-items:center">'+sw('am',false)+'<span class="mut" style="font-size:14px">Aplicar os multiplicadores atuais a este saldo</span></div><button class="btn" onclick="tu('+id+')">Adicionar</button></div>')}
async function tu(id){await P('/admin/api/topup',{id,credits:$('c').value,days:$('d').value,apply_new_mults:$('am').classList.contains('on')});closeM();toast('Tokens adicionados');pages.keys()}
async function rv(id,revoked){await P('/admin/api/revoke',{id,revoked});pages.keys()}

pages.packs=async()=>{
  const s=await G('/admin/api/state');
  $('view').innerHTML=head('Pacotes e preços','<button class="btn" onclick="addp()">+ Novo pacote</button>')+'<p class="mut" style="margin-bottom:16px">Estes são os pacotes que aparecem no site e no painel do cliente. O pacote marcado como <b>Destaque</b> aparece primeiro, maior e com selo “Mais vendido”.</p><div class="pcards">'+s.packs.map(p=>'<div class="card" data-id="'+p.id+'"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><b>Pacote #'+p.id+'</b><span>'+sw('a'+p.id,p.active)+' <span class="mut" style="font-size:13px">ativo</span></span></div><div class="form" style="grid-template-columns:1fr 1fr"><div style="grid-column:1/3"><label>Nome</label><input data-c="name" value="'+esc(p.name)+'"></div><div><label>Tokens</label><input data-c="tokens" type="number" value="'+p.tokens+'"></div><div><label>Preço (R$)</label><input data-c="price" type="number" step="0.01" value="'+(p.price_cents/100)+'"></div><div><label>Validade (dias, 0 = sem)</label><input data-c="days" type="number" value="'+p.days+'"></div><div><label>Limite diário</label><input data-c="daily_limit" type="number" value="'+(p.daily_limit||'')+'"></div><div style="grid-column:1/3"><label>Etiqueta (opcional, ex.: Promoção de lançamento)</label><input data-c="tag" value="'+esc(p.tag||'')+'"></div><div><label>1 compra por cliente</label><select data-c="once"><option value="0">Não</option><option value="1"'+(p.once?' selected':'')+'>Sim (pack de teste)</option></select></div><div><label>Destaque</label><select data-c="featured"><option value="0">Não</option><option value="1"'+(p.featured?' selected':'')+'>Sim</option></select></div></div><p class="mut" style="font-size:13px;margin:10px 0">'+brl(p.price_cents/(p.tokens/1e6))+' por milhão de tokens</p><button class="btn sm" onclick="sp(this,'+p.id+')">Salvar</button></div>').join('')+'</div>';
};
const _pk=pages.packs;pages.packs=async()=>{await _pk();$('view').insertAdjacentHTML('beforeend','<div id="cupons" style="margin-top:28px"></div>');cupons()};
async function cupons(){const d=await G('/admin/api/coupons');const dt=t=>t?new Date(t).toLocaleDateString('pt-BR'):'sem prazo';
 $('cupons').innerHTML='<h2 style="font-size:22px;margin-bottom:6px">Cupons e afiliados</h2><p class="mut" style="margin-bottom:14px">Dê um código para um cliente ou afiliado. O desconto vale por cliente uma vez, e o preço mínimo é R$ 1,00. A comissão é só um cálculo do que você deve ao afiliado.</p>'+
 '<div class="card"><div class="form" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))"><div><label>Código</label><input id="cc" placeholder="PROMO10" style="text-transform:uppercase"></div><div><label>Tipo</label><select id="ck"><option value="percent">Percentual (%)</option><option value="fixed">Valor fixo (R$)</option></select></div><div><label>Valor</label><input id="cv" type="number" step="0.01" placeholder="10"></div><div><label>Limite de usos (0 = sem limite)</label><input id="cm" type="number" value="0"></div><div><label>Validade</label><input id="ce" type="date"></div><div><label>Pacote</label><select id="cpk"><option value="">Todos</option>'+d.packs.map(x=>'<option value="'+x.id+'">'+esc(x.name)+'</option>').join('')+'</select></div><div><label>Afiliado (nome)</label><input id="co" placeholder="opcional"></div><div><label>Comissão %</label><input id="cx" type="number" step="0.1" value="0"></div></div><button class="btn" style="margin-top:14px" onclick="addCoupon()">Criar cupom</button></div>'+
 '<div class="card tw" style="margin-top:14px"><table><thead><tr><th>Código</th><th>Desconto</th><th>Usos</th><th>Validade</th><th>Receita</th><th>Desconto dado</th><th>Comissão</th><th></th></tr></thead><tbody>'+(d.coupons.length?d.coupons.map(c=>'<tr><td><b>'+esc(c.code)+'</b><div class="mut" style="font-size:12px">'+esc(c.owner||'')+(c.pack?' · '+esc(c.pack):'')+'</div></td><td>'+(c.kind=='fixed'?reais(c.value):c.value+'%')+'</td><td>'+c.paid+(c.max_uses?' / '+c.max_uses:'')+(c.pending?' <span class="mut">(+'+c.pending+' pend.)</span>':'')+'</td><td>'+dt(c.expires_at)+'</td><td>'+reais(c.revenue_cents/100)+'</td><td>'+reais(c.discount_cents/100)+'</td><td>'+(c.commission_pct?reais(c.commission_cents/100)+' <span class="mut">('+c.commission_pct+'%)</span>':'—')+'</td><td style="text-align:right"><button class="btn ghost sm" onclick="togCoupon('+c.id+','+(c.active?0:1)+')">'+(c.active?'Pausar':'Ativar')+'</button> <button class="btn ghost sm" onclick="delCoupon('+c.id+')">Excluir</button></td></tr>').join(''):'<tr><td class="mut">Nenhum cupom ainda.</td></tr>')+'</tbody></table></div>';window._cp=d.coupons}
async function addCoupon(){const r=await P('/admin/api/coupon',{code:$('cc').value,kind:$('ck').value,value:$('cv').value,max_uses:$('cm').value,expires:$('ce').value,pack_id:$('cpk').value,owner:$('co').value,commission_pct:$('cx').value});if(r&&r.error){toast(r.error.message||'Erro',true);return}toast('Cupom criado');cupons()}
async function togCoupon(id,a){const c=window._cp.find(x=>x.id==id);await P('/admin/api/coupon',{id,code:c.code,kind:c.kind,value:c.value,max_uses:c.max_uses,expires:c.expires_at?new Date(c.expires_at).toISOString().slice(0,10):'',pack_id:c.pack_id,owner:c.owner,commission_pct:c.commission_pct,active:!!a});cupons()}
async function delCoupon(id){if(!confirm('Excluir este cupom? Os pedidos já pagos continuam.'))return;await P('/admin/api/coupon',{id,delete:true});cupons()}
async function sp(b,id){const c=b.closest('.card'),o={id,active:$('a'+id).classList.contains('on')};c.querySelectorAll('[data-c]').forEach(i=>o[i.dataset.c]=i.value);o.price_cents=Math.round(parseFloat(o.price)*100);await P('/admin/api/pack',o);toast('Pacote salvo');pages.packs()}
async function addp(){await P('/admin/api/pack',{name:'Novo pacote',tokens:100000000,price_cents:15000,days:0,active:false});pages.packs()}

pages.models=async()=>{
  const s=await G('/admin/api/state');
  $('view').innerHTML=head('Modelos')+'<p class="mut" style="margin-bottom:16px">O multiplicador diz quantos tokens do saldo cada token real gasta. Os custos (US$ por milhão) são o que você paga à Anthropic e servem para calcular o seu lucro. Confira IDs e preços em docs.claude.com.</p><div class="card tw"><table><thead><tr><th>ID do modelo</th><th>Nome</th><th>Multiplicador</th><th>Custo entrada</th><th>Custo saída</th><th>Custo cache</th><th>Ativo</th><th></th></tr></thead><tbody>'+s.models.map((m,i)=>'<tr data-id="'+esc(m.id)+'"><td><code>'+esc(m.id)+'</code></td>'+[['label',m.label,110],['mult',m.mult,70],['cost_in',m.cost_in,70],['cost_out',m.cost_out,70],['cost_cr',m.cost_cr,70]].map(c=>'<td><input data-c="'+c[0]+'" value="'+esc(c[1])+'" style="min-width:'+c[2]+'px"></td>').join('')+'<td>'+sw('m'+i,m.enabled)+'</td><td><button class="btn sm" onclick="sm(this,'+i+')">Salvar</button></td></tr>').join('')+'</tbody></table></div><div class="card" style="margin-top:14px;display:flex;gap:10px;flex-wrap:wrap"><input id="mi" placeholder="ID de um novo modelo (ex.: claude-sonnet-4-6)" style="flex:1;min-width:240px"><button class="btn ghost" onclick="addm()">Adicionar modelo</button></div>';
};
async function sm(b,i){const tr=b.closest('tr'),o={id:tr.dataset.id,enabled:$('m'+i).classList.contains('on')};tr.querySelectorAll('[data-c]').forEach(x=>o[x.dataset.c]=x.value);await P('/admin/api/model',o);toast('Modelo salvo');pages.models()}
async function addm(){if(!$('mi').value)return;await P('/admin/api/model',{id:$('mi').value,label:$('mi').value,mult:1,cost_in:0,cost_out:0,cost_cr:0,enabled:false});pages.models()}

pages.conn=async()=>{
  const c=await G('/admin/api/settings');
  const st=x=>x.configured||x.value?'<span class="badge ok">conectado</span>':'<span class="badge warn">não configurado</span>';
  const secret=(n,label,ph)=>'<div><label>'+label+'</label><input id="v_'+n+'" type="password" autocomplete="off" placeholder="'+(c[n].configured?c[n].value+' (deixe vazio para manter)':ph)+'"></div>';
  const origin=location.origin;
  $('view').innerHTML=head('Conexões')+'<div class="conn">'+
   '<div class="card"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><b style="font-size:17px">Anthropic</b>'+st(c.ANTHROPIC_API_KEY)+'</div><p class="mut" style="font-size:14px;margin-bottom:16px">A chave que o gateway usa para falar com o Claude. Ela fica só no servidor, criptografada, e nunca aparece de novo aqui.</p><div style="display:grid;gap:12px">'+secret('ANTHROPIC_API_KEY','Chave de API (sk-ant-…)','sk-ant-...')+'<div><label>Endereço da API (avançado)</label><input id="v_ANTHROPIC_BASE_URL" value="'+esc(c.ANTHROPIC_BASE_URL.value)+'"></div></div><div style="display:flex;gap:10px;margin-top:16px"><button class="btn" onclick="saveConn([\\'ANTHROPIC_API_KEY\\',\\'ANTHROPIC_BASE_URL\\'])">Salvar</button><button class="btn ghost" onclick="testConn(\\'anthropic\\')">Testar conexão</button></div><p class="mut" style="font-size:12.5px;margin-top:10px">Origem atual: '+esc(c.ANTHROPIC_API_KEY.source)+'</p></div>'+
   '<div class="card"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><b style="font-size:17px">Mercado Pago (Pix)</b>'+st(c.MERCADOPAGO_ACCESS_TOKEN)+'</div><p class="mut" style="font-size:14px;margin-bottom:16px">Gera o Pix de cada pedido e libera o saldo sozinho quando o pagamento é aprovado.</p><div style="display:grid;gap:12px">'+secret('MERCADOPAGO_ACCESS_TOKEN','Access Token de produção','APP_USR-...')+'<div><label>Endereço público do site (para o webhook)</label><input id="v_PUBLIC_URL" value="'+esc(c.PUBLIC_URL.value)+'" placeholder="https://seusite.com"></div></div><div style="display:flex;gap:10px;margin-top:16px"><button class="btn" onclick="saveConn([\\'MERCADOPAGO_ACCESS_TOKEN\\',\\'PUBLIC_URL\\'])">Salvar</button><button class="btn ghost" onclick="testConn(\\'mercadopago\\')">Testar conexão</button></div><p class="mut" style="font-size:12.5px;margin-top:10px">O webhook é configurado automaticamente em cada Pix: '+esc((c.PUBLIC_URL.value||origin)+'/webhooks/mercadopago')+'</p></div></div>'+
   '<div class="card"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><b style="font-size:17px">Login com Google</b>'+st(c.GOOGLE_CLIENT_SECRET)+'</div><p class="mut" style="font-size:14px;margin-bottom:12px">Deixa o cliente criar conta e entrar com um clique. No Google Cloud Console, crie um ID do cliente OAuth do tipo Aplicativo da Web e cadastre este endereço em URIs de redirecionamento autorizados:</p><code style="display:block;word-break:break-all;margin-bottom:14px">'+esc((c.PUBLIC_URL.value||location.origin).replace(/\\/$/,'')+'/auth/google/callback')+'</code><div style="display:grid;gap:12px"><div><label>ID do cliente</label><input id="v_GOOGLE_CLIENT_ID" value="'+esc(c.GOOGLE_CLIENT_ID.value)+'" placeholder="123-abc.apps.googleusercontent.com"></div>'+secret('GOOGLE_CLIENT_SECRET','Chave secreta do cliente','GOCSPX-...')+'</div><div style="margin-top:16px"><button class="btn" onclick="saveConn([\\'GOOGLE_CLIENT_ID\\',\\'GOOGLE_CLIENT_SECRET\\'])">Salvar</button></div></div>'+
   '<div class="card"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><b style="font-size:17px">E-mail (Resend)</b>'+st(c.RESEND_API_KEY)+'</div><p class="mut" style="font-size:14px;margin-bottom:16px">Boas-vindas, confirmação de compra, saldo baixo e recuperação de senha vão por e-mail. Crie uma conta em resend.com, gere uma chave de API e confirme o domínio do remetente.</p><div style="display:grid;gap:12px">'+secret('RESEND_API_KEY','Chave de API (re_...)','re_...')+'<div><label>Remetente (ex.: Tokens &lt;noreply@seusite.com&gt;)</label><input id="v_EMAIL_FROM" value="'+esc(c.EMAIL_FROM.value)+'" placeholder="Tokens &lt;noreply@seusite.com&gt;"></div></div><div style="display:flex;gap:10px;margin-top:16px"><button class="btn" onclick="saveConn([\\'RESEND_API_KEY\\',\\'EMAIL_FROM\\'])">Salvar</button><button class="btn ghost" onclick="testConn(\\'email\\')">Testar</button></div></div>'+
   '<div class="card"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><b style="font-size:17px">Telegram (avisos para você)</b>'+st(c.TELEGRAM_BOT_TOKEN)+'</div><p class="mut" style="font-size:14px;margin-bottom:16px">Receba uma mensagem a cada venda paga e quando o provedor começar a falhar. Crie um bot no @BotFather, mande uma mensagem a ele e informe o número do chat.</p><div style="display:grid;gap:12px">'+secret('TELEGRAM_BOT_TOKEN','Token do bot','123456:ABC...')+'<div><label>ID do chat</label><input id="v_TELEGRAM_CHAT_ID" value="'+esc(c.TELEGRAM_CHAT_ID.value)+'" placeholder="123456789"></div></div><div style="display:flex;gap:10px;margin-top:16px"><button class="btn" onclick="saveConn([\\'TELEGRAM_BOT_TOKEN\\',\\'TELEGRAM_CHAT_ID\\'])">Salvar</button><button class="btn ghost" onclick="testConn(\\'telegram\\')">Testar</button></div></div>'+
   '<div class="card" style="margin-top:14px"><b>Como seus clientes se conectam</b><p class="mut" style="font-size:14px;margin:6px 0 12px">Todo cliente usa o endereço do seu site e a chave que você gerou ou que ele recebeu ao comprar:</p><code style="display:block;padding:12px;line-height:1.9">export ANTHROPIC_BASE_URL='+esc(origin)+'<br>export ANTHROPIC_API_KEY=sk-gw-…</code></div>';
};
async function saveConn(names){const values={};names.forEach(n=>{const v=$('v_'+n).value.trim();if(v||$('v_'+n).type!=='password')values[n]=v});await P('/admin/api/settings',{values});toast('Conexão salva');pages.conn()}
async function testConn(w){toast('Testando...');const r=await P('/admin/api/test',{which:w});toast(r.msg,!r.ok)}

pages.sec=async()=>{
  const [s,log]=await Promise.all([G('/admin/api/security'),G('/admin/api/audit')]);
  $('view').innerHTML=head('Segurança')+
  '<div class="two"><div class="card"><b>Verificação em duas etapas (2FA)</b> <span class="badge '+(s.twofa?'ok':'warn')+'">'+(s.twofa?'ativa':'desligada')+'</span><p class="mut" style="font-size:14px;margin:8px 0 14px">Além da senha, o login pede um código de 6 dígitos de um aplicativo como Google Authenticator ou Authy.</p><div id="tf">'+(s.twofa?'<button class="btn ghost" onclick="tf2off()">Desativar</button>':'<button class="btn" onclick="tf2on()">Ativar</button>')+'</div></div>'+
  '<div class="card"><b>Backup do banco</b><p class="mut" style="font-size:14px;margin:8px 0 14px">Tem pedidos, chaves e clientes. O sistema guarda uma cópia por dia (as últimas 7) ao lado do banco. Baixe uma cópia e guarde fora do servidor.</p><a class="btn" href="/admin/api/backup">Baixar backup agora</a><div class="mut" style="font-size:13px;margin-top:10px">Cópias no servidor: '+(s.backups.length?s.backups.map(esc).join(', '):'nenhuma ainda')+'</div></div></div>'+
  '<div class="card" style="margin-top:14px"><b>Localização dos clientes (por IP)</b> <span class="badge '+(s.geo?'ok':'warn')+'">'+(s.geo?'ligada':'desligada')+'</span><p class="mut" style="font-size:14px;margin:8px 0 14px">Consulta o IP de cada cliente no serviço ip-api.com. Esse serviço gratuito é só para uso não comercial; desligue ou troque por um plano pago. Desligada, nenhum IP sai do seu servidor.</p><button class="btn ghost" onclick="geoToggle('+(s.geo?0:1)+')">'+(s.geo?'Desligar':'Ligar')+'</button></div>'+
  '<div class="card tw" style="margin-top:14px"><b>Registro de ações do admin</b><table style="margin-top:8px"><thead><tr><th>Quando</th><th>Ação</th><th>Detalhe</th><th>IP</th></tr></thead><tbody>'+(log.length?log.map(l=>'<tr><td class="mut">'+dt(l.ts)+'</td><td>'+esc(l.action)+'</td><td class="mut" style="font-size:13px">'+esc(l.detail||'')+'</td><td class="mut">'+esc(l.ip||'')+'</td></tr>').join(''):'<tr><td class="mut" colspan="4">Nada registrado ainda.</td></tr>')+'</tbody></table></div>';
};
async function tf2on(){const r=await P('/admin/api/2fa/setup',{});if(r.error){toast(r.error.message,true);return}$('tf').innerHTML='<p style="font-size:14px;margin-bottom:8px">No aplicativo, adicione uma conta digitando esta chave:</p><code style="display:block;word-break:break-all;margin-bottom:10px">'+esc(r.secret)+'</code><div class="mut" style="font-size:12px;margin-bottom:10px;word-break:break-all">ou abra no celular: '+esc(r.uri)+'</div><label>Código de 6 dígitos</label><input id="tc" inputmode="numeric" maxlength="6"><button class="btn" style="margin-top:10px" onclick="tf2conf()">Confirmar e ativar</button>'}
async function tf2conf(){const r=await P('/admin/api/2fa/enable',{code:$('tc').value});if(r.error){toast(r.error.message,true);return}toast('2FA ativado');pages.sec()}
async function tf2off(){const c=prompt('Código atual do aplicativo para desativar o 2FA:');if(!c)return;const r=await P('/admin/api/2fa/disable',{code:c});if(r.error){toast(r.error.message,true);return}toast('2FA desativado');pages.sec()}
async function geoToggle(on){await P('/admin/api/settings',{values:{GEO_ENABLED:on?'':'0'}});toast('Salvo');pages.sec()}
pages.site=async()=>{
  const c=await G('/admin/api/settings');
  const field=(n,l,ph,area)=>'<div style="'+(area?'grid-column:1/-1':'')+'"><label>'+l+'</label>'+(area?'<textarea id="v_'+n+'" rows="3" placeholder="'+ph+'">'+esc(c[n].source=='padrão'?'':c[n].value)+'</textarea>':'<input id="v_'+n+'" value="'+esc(c[n].source=='padrão'&&n!='USD_BRL'?'':c[n].value)+'" placeholder="'+ph+'">')+'</div>';
  $('view').innerHTML=head('Site e ajustes')+'<div class="card"><div class="form" style="grid-template-columns:1fr 1fr">'+field('SITE_BRAND','Nome da sua marca','Haxcode')+field('SITE_CONTACT','Contato de suporte (WhatsApp ou email)','WhatsApp (11) 99999-9999')+field('SITE_HEADLINE','Título principal do site','Tokens de Claude direto no seu Claude Code',1)+field('SITE_SUB','Subtítulo','Compre um pacote, receba a sua chave...',1)+field('USD_BRL','Cotação do dólar (para calcular lucro)','5.5')+field('BUSINESS_NAME','Nome da empresa nos recibos','Haxcode Ltda')+field('BUSINESS_DOC','CNPJ ou CPF nos recibos','00.000.000/0001-00')+field('PIX_FEE_PCT','Taxa do Pix em % (para o lucro líquido)','0.99')+field('FIXED_COST_BRL','Custo fixo mensal do plano do provedor, em R$ (ex.: 650)','650')+field('RPM_LIMIT','Limite de requisições por minuto, por chave (0 = sem limite)','60')+field('WINDOW_HOURS','Janela do limite da chave, em horas (padrão 2)','2')+field('WINDOW_INPUT_LIMIT','Limite de tokens de entrada por janela, por chave (0 = sem limite, padrão 100000000)','100000000')+field('MAX_OUTPUT_TOKENS','Limite de tokens de resposta por chamada (vazio = sem limite)','4096')+field('PRIVACY_TEXT','Texto da página /privacidade (vazio = texto padrão)','Quais dados você guarda e por quê',1)+'</div><button class="btn" style="margin-top:16px" onclick="saveSite()">Salvar</button> <a class="btn ghost" href="/" target="_blank">Ver o site</a></div>';
};
async function saveSite(){const values={};['SITE_BRAND','SITE_CONTACT','SITE_HEADLINE','SITE_SUB','USD_BRL','MAX_OUTPUT_TOKENS','BUSINESS_NAME','BUSINESS_DOC','PIX_FEE_PCT','FIXED_COST_BRL','PRIVACY_TEXT','RPM_LIMIT','WINDOW_HOURS','WINDOW_INPUT_LIMIT'].forEach(n=>values[n]=$('v_'+n).value.trim());await P('/admin/api/settings',{values});toast('Salvo')}
window.onhashchange=()=>{const h=location.hash.slice(1);if(pages[h]&&h!=cur)nav(h)};
nav(location.hash.slice(1)&&pages[location.hash.slice(1)]?location.hash.slice(1):'overview');
`);

// ------------------------------------------------------------------ REDEFINIR SENHA
export const resetPage = () => shell("Redefinir senha", `
<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px">
<form class="card" style="width:100%;max-width:420px;padding:32px" onsubmit="go(event)">
<div class="logo" style="margin-bottom:18px"><i></i><span>Haxcode</span></div>
<h1 style="font-size:24px;margin-bottom:4px">Nova senha</h1><p class="mut" style="margin-bottom:22px;font-size:14px">Escolha uma senha nova para sua conta.</p>
<label>Nova senha</label><input type="password" id="pw" required minlength="8" autocomplete="new-password" placeholder="8+ caracteres">
<button class="btn" style="width:100%;margin-top:16px">Salvar nova senha</button><p class="bad" id="e" style="margin-top:12px;font-size:14px"></p>
<p class="mut" style="margin-top:16px;font-size:13.5px;text-align:center"><a href="/" style="color:var(--sun)">Voltar ao site</a></p></form></div>`, `
async function go(e){e.preventDefault();$('e').textContent='';const r=await J('/api/c/reset',{token:new URLSearchParams(location.search).get('token')||'',password:$('pw').value});if(r.ok){$('e').style.color='var(--ok)';$('e').textContent='Senha atualizada. Entrando...';setTimeout(()=>location='/painel',800)}else $('e').textContent=r.d.error?.message||'Erro'}`);

// ------------------------------------------------------------------ STATUS PÚBLICO
export const statusPage = (d) => {
  const escL = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fL = (n) => Math.round(n || 0).toLocaleString("pt-BR");
  const pct = (v) => v == null ? "—" : Math.round(v * 1000) / 10 + "%";
  const label = d.status === "operational" ? "Operacional" : d.status === "degraded" ? "Instável" : d.status === "outage" ? "Fora do ar" : "Sem dados ainda";
  const badge = d.status === "operational" ? "ok" : d.status === "degraded" ? "warn" : d.status === "outage" ? "bad" : "warn";
  const mx = Math.max(1, ...d.hours.map((x) => x.n));
  return shell("Status · " + label, `
<div style="max-width:860px;margin:0 auto;padding:60px 20px 80px">
<a href="/" style="color:var(--mut);font-family:var(--mono);font-size:13px">← Voltar</a>
<h1 style="font-size:clamp(30px,4vw,44px);margin:18px 0 6px">Status da <span class="grad">API</span></h1>
<p class="mut">Atualizado em ${new Date().toLocaleString("pt-BR")} · provedor: ${escL(d.provider)}</p>
<div class="card" style="margin-top:20px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span class="badge ${badge}" style="font-size:14px;padding:8px 16px">${label}</span><span class="mut">Uptime 24 h: <b style="color:var(--txt)">${pct(d.uptime_24h)}</b> · Uptime 7 dias: <b style="color:var(--txt)">${pct(d.uptime_7d)}</b> · Chamadas 24 h: <b style="color:var(--txt)">${fL(d.calls_24h)}</b></span></div>
<div class="kpis" style="margin-top:14px">
<div class="card kpi"><div class="l">Latência p50</div><div class="v">${d.p50 == null ? "—" : d.p50 + " ms"}</div><div class="s">tempo até o provedor responder</div></div>
<div class="card kpi"><div class="l">Latência p95</div><div class="v">${d.p95 == null ? "—" : d.p95 + " ms"}</div><div class="s">piores 5% das chamadas</div></div>
<div class="card kpi"><div class="l">Última chamada</div><div class="v" style="font-size:20px">${d.last_call ? new Date(d.last_call.ts).toLocaleString("pt-BR") : "—"}</div><div class="s">${d.last_call ? "HTTP " + d.last_call.status + " · " + escL(d.last_call.model || "") : "sem chamadas ainda"}</div></div>
<div class="card kpi"><div class="l">Último erro</div><div class="v" style="font-size:20px">${d.last_error ? new Date(d.last_error.ts).toLocaleString("pt-BR") : "—"}</div><div class="s">${d.last_error ? "HTTP " + d.last_error.status + " · " + escL(d.last_error.model || "") : "nenhum erro registrado"}</div></div>
</div>
<div class="card" style="margin-top:14px"><b>Chamadas por hora (24 h)</b><div class="chart" style="margin-top:10px;height:110px">${d.hours.map((x) => `<div class="c" title="${x.h}h: ${x.n} chamadas, ${x.err} erros"><div class="bars"><i style="height:${Math.round(x.n / mx * 100)}%;background:${x.err ? "var(--bad)" : "var(--a)"}"></i></div><small>${x.h}h</small></div>`).join("")}</div></div>
<p class="mut" style="margin-top:14px;font-size:13px">Esta página se atualiza a cada minuto. Se algo falhar, abra o painel e confira o saldo da sua chave.</p>
</div>`, `setTimeout(()=>location.reload(),60000);`);
};
