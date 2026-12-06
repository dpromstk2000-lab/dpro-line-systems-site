/* DPRO PRODUCT SITE | Product Opening R1.1 | 2026-12-06 */
(()=>{
'use strict';
const motion=matchMedia('(prefers-reduced-motion: reduce)');
if(motion.matches||document.visibilityState==='hidden'||document.querySelector('.dpro-prod-open-r1')||!Element.prototype.animate)return;
if(location.hash||scrollY>20)return;
const key='dpro-product-opening-r1';
// Deep links and operation-mode entries must go directly to the requested content.
if(new URLSearchParams(location.search).get('view')==='demo')return;
try{if(document.referrer&&new URL(document.referrer).hostname==='dpro-shop.com')return;}catch(e){}
try{if(sessionStorage.getItem(key))return;}catch(e){return;}

const brand=document.querySelector('#top .p36-brand');
if(!brand)return;
const brandRect=brand.getBoundingClientRect();
if(!brandRect.width||!brandRect.height||brandRect.top>180||brandRect.bottom<0)return;

const css=`
.dpro-prod-open-r1{position:fixed;inset:0;z-index:2147483000;isolation:isolate;overflow:hidden;pointer-events:none;color:#fff;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.dpro-prod-open-r1 .dp-bg{position:absolute;inset:0;background:
 radial-gradient(circle at 50% 40%,rgba(43,106,88,.36),transparent 24%),
 radial-gradient(circle at 50% 60%,rgba(65,116,221,.20),transparent 26%),
 linear-gradient(180deg,#081010 0%,#05090b 58%,#030507 100%)}
.dpro-prod-open-r1 canvas{position:absolute;inset:0;width:100%;height:100%}
.dpro-prod-open-r1 .dp-grid{position:absolute;inset:48% -25% -72%;background:linear-gradient(rgba(100,223,179,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(100,223,179,.12) 1px,transparent 1px);background-size:42px 42px;transform:perspective(420px) rotateX(62deg);mask-image:linear-gradient(transparent,rgba(0,0,0,.95));opacity:.6}
.dpro-prod-open-r1 .dp-stage{position:absolute;inset:0;display:grid;place-items:center;perspective:1000px}
.dpro-prod-open-r1 .dp-ring,.dpro-prod-open-r1 .dp-ring::before,.dpro-prod-open-r1 .dp-ring::after{position:absolute;border-radius:50%;border:1px solid rgba(109,215,174,.22);content:''}
.dpro-prod-open-r1 .dp-ring{width:min(68vw,540px);aspect-ratio:1;transform:rotateX(73deg) rotateZ(8deg);box-shadow:0 0 28px rgba(72,214,164,.12),inset 0 0 28px rgba(72,214,164,.1);animation:dp-ring 1.45s both}
.dpro-prod-open-r1 .dp-ring::before{inset:15%;border-style:dashed;border-color:rgba(136,245,196,.42)}
.dpro-prod-open-r1 .dp-ring::after{inset:-10%;border-color:rgba(92,141,255,.24)}
.dpro-prod-open-r1 .dp-card{position:absolute;left:50%;top:50%;width:clamp(88px,12vw,122px);height:clamp(54px,7vw,72px);padding:10px 12px;border-radius:14px;border:1px solid rgba(140,237,192,.38);background:linear-gradient(155deg,rgba(20,38,39,.96),rgba(9,16,18,.96));box-shadow:0 12px 34px rgba(0,0,0,.28),0 0 28px rgba(57,208,151,.12);transform-style:preserve-3d;animation:dp-card 1.18s cubic-bezier(.21,.8,.22,1) both;color:#ecfff3}
.dpro-prod-open-r1 .dp-card b{display:block;font-size:11px;letter-spacing:.18em;color:#8effb5;margin-bottom:6px}
.dpro-prod-open-r1 .dp-card span{display:block;font-size:14px;font-weight:800;line-height:1.15}
.dpro-prod-open-r1 .dp-card small{display:block;margin-top:5px;font-size:10px;color:rgba(223,241,232,.76);letter-spacing:.08em}
.dpro-prod-open-r1 .dp-card--1{--x:-29vw;--y:-11vh;--rx:-18deg;--ry:-25deg;animation-delay:.02s}
.dpro-prod-open-r1 .dp-card--2{--x:-12vw;--y:-22vh;--rx:10deg;--ry:-10deg;animation-delay:.08s}
.dpro-prod-open-r1 .dp-card--3{--x:9vw;--y:-20vh;--rx:-10deg;--ry:8deg;animation-delay:.12s}
.dpro-prod-open-r1 .dp-card--4{--x:28vw;--y:-8vh;--rx:20deg;--ry:22deg;animation-delay:.16s}
.dpro-prod-open-r1 .dp-card--5{--x:-24vw;--y:12vh;--rx:-8deg;--ry:16deg;animation-delay:.2s}
.dpro-prod-open-r1 .dp-card--6{--x:0vw;--y:18vh;--rx:12deg;--ry:-8deg;animation-delay:.24s}
.dpro-prod-open-r1 .dp-card--7{--x:24vw;--y:11vh;--rx:-16deg;--ry:20deg;animation-delay:.28s}
.dpro-prod-open-r1 .dp-card--blue{border-color:rgba(139,181,255,.46);box-shadow:0 12px 34px rgba(0,0,0,.28),0 0 28px rgba(83,128,232,.16)}
.dpro-prod-open-r1 .dp-core{position:absolute;left:50%;top:50%;translate:-50% -50%;width:clamp(126px,18vw,184px);aspect-ratio:1;border-radius:28px;border:1px solid rgba(133,232,188,.46);background:radial-gradient(circle at 30% 25%,rgba(147,255,193,.18),transparent 28%),linear-gradient(150deg,rgba(17,38,34,.98),rgba(11,16,19,.98));box-shadow:0 0 45px rgba(41,221,144,.14),0 18px 40px rgba(0,0,0,.28);display:grid;place-items:center;transform:translateZ(0) scale(.74);opacity:0;animation:dp-core .58s .72s both}
.dpro-prod-open-r1 .dp-core strong{display:block;font-size:clamp(19px,2.7vw,28px);letter-spacing:.08em}
.dpro-prod-open-r1 .dp-core small{display:block;margin-top:6px;font-size:11px;letter-spacing:.28em;color:#8effb5;text-align:center}
.dpro-prod-open-r1 .dp-core i{display:block;width:58%;height:2px;background:linear-gradient(90deg,transparent,rgba(142,255,181,.9),transparent);margin:10px auto 0}
.dpro-prod-open-r1 .dp-pulse{position:absolute;left:50%;top:50%;width:18px;height:18px;border-radius:50%;background:#9effbc;translate:-50% -50%;box-shadow:0 0 22px rgba(158,255,188,.62);animation:dp-pulse 1.2s both}
.dpro-prod-open-r1 .dp-caption{position:absolute;left:0;right:0;top:calc(50% + clamp(82px,12vw,110px));text-align:center;font-size:clamp(10px,1.3vw,13px);letter-spacing:.28em;color:#aaf8bf;animation:dp-caption 1.2s .5s both}
.dpro-prod-open-r1 .dp-skip{pointer-events:auto;position:absolute;right:18px;bottom:max(18px,env(safe-area-inset-bottom));padding:10px 16px;border-radius:999px;border:1px solid rgba(129,164,155,.45);background:rgba(10,19,17,.84);color:#dcefe5;font:inherit;font-size:13px;cursor:pointer;backdrop-filter:blur(8px);z-index:5}
.dpro-prod-open-r1 .dp-logo{position:absolute!important;left:0!important;top:0!important;margin:0!important;transform-origin:0 0!important;white-space:nowrap;opacity:0;z-index:4;pointer-events:none;filter:drop-shadow(0 12px 26px rgba(0,0,0,.22))}
.dpro-prod-open-r1 .dp-logo strong{color:#f4fff8!important;text-shadow:0 1px #9badb9,0 2px #617d8f,0 3px #344d60,0 5px 7px #000b;transition:color .42s,text-shadow .42s}.dpro-prod-open-r1 .dp-logo small{color:#aaf8bf!important;transition:color .42s}.dpro-prod-open-r1.dp-leave .dp-logo strong{color:#16221d!important;text-shadow:none}.dpro-prod-open-r1.dp-leave .dp-logo small{color:var(--p36-red,#a51743)!important}.dpro-prod-open-r1 .dp-core{animation:dp-core-brief .65s .35s both}@keyframes dp-core-brief{0%{opacity:0;transform:translateZ(-100px) scale(.74)}35%{opacity:1;transform:translateZ(0) scale(1)}100%{opacity:0;transform:translateZ(0) scale(.8)}}
.dpro-prod-open-r1.dp-leave .dp-bg,.dpro-prod-open-r1.dp-leave .dp-grid,.dpro-prod-open-r1.dp-leave .dp-stage,.dpro-prod-open-r1.dp-leave .dp-caption,.dpro-prod-open-r1.dp-leave .dp-skip{opacity:0;transition:opacity .42s ease;pointer-events:none}
@keyframes dp-card{0%{opacity:0;transform:translate(-50%,-50%) translate3d(var(--x),var(--y),-320px) rotateX(var(--rx)) rotateY(var(--ry)) scale(.56)}40%{opacity:1}82%,100%{opacity:0;transform:translate(-50%,-50%) translate3d(calc(var(--x)*.08),calc(var(--y)*.08),80px) rotateX(calc(var(--rx)*.2)) rotateY(calc(var(--ry)*.2)) scale(.12)}}
@keyframes dp-ring{0%{opacity:0;transform:rotateX(73deg) rotateZ(-32deg) scale(.66)}38%{opacity:1}100%{opacity:0;transform:rotateX(68deg) rotateZ(28deg) scale(1.08)}}
@keyframes dp-core{0%{opacity:0;transform:translateZ(-100px) scale(.74)}100%{opacity:1;transform:translateZ(0) scale(1)}}
@keyframes dp-pulse{0%,18%{opacity:0;transform:translate(-50%,-50%) scale(.2)}42%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-50%) scale(10)}}
@keyframes dp-caption{0%,35%{opacity:0;transform:translateY(10px)}100%{opacity:1;transform:translateY(0)}}
@media (max-width:700px){.dpro-prod-open-r1 .dp-card{width:92px;height:60px;padding:9px 10px}.dpro-prod-open-r1 .dp-card span{font-size:13px}.dpro-prod-open-r1 .dp-card small{font-size:9px}.dpro-prod-open-r1 .dp-caption{letter-spacing:.18em}}
@media (prefers-reduced-motion:reduce){.dpro-prod-open-r1{display:none}}
`;

const overlay=document.createElement('div');
overlay.className='dpro-prod-open-r1';
overlay.innerHTML=`<div class="dp-bg" aria-hidden="true"></div>
<canvas aria-hidden="true"></canvas>
<div class="dp-grid" aria-hidden="true"></div>
<div class="dp-stage" aria-hidden="true">
  <div class="dp-ring"></div>
  <div class="dp-card dp-card--1"><b>BEAUTY</b><span>美容室</span><small>業種別システム</small></div>
  <div class="dp-card dp-card--2 dp-card--blue"><b>MEDICAL</b><span>医療</span><small>業種別システム</small></div>
  <div class="dp-card dp-card--3"><b>SALON</b><span>サロン</span><small>業種別システム</small></div>
  <div class="dp-card dp-card--4 dp-card--blue"><b>CARE</b><span>介護</span><small>業種別システム</small></div>
  <div class="dp-card dp-card--5"><b>GREEN</b><span>植物</span><small>業種別システム</small></div>
  <div class="dp-card dp-card--6 dp-card--blue"><b>ORDER</b><span>受発注</span><small>業種別システム</small></div>
  <div class="dp-card dp-card--7"><b>DPRO</b><span>業務別</span><small>PRODUCTS</small></div>
  <div class="dp-core"><div><strong>DPRO</strong><small>PRODUCT SITE</small><i></i></div></div>
  <div class="dp-pulse"></div>
</div>
<div class="dp-caption" aria-hidden="true">FIND YOUR PRODUCT.</div>
<button type="button" class="dp-skip">スキップ</button>`;
const style=document.createElement('style');
style.textContent=css;
const logo=brand.cloneNode(true);
logo.style.width=brandRect.width+'px';
logo.style.height=brandRect.height+'px';
logo.classList.add('dp-logo');
logo.removeAttribute('href');
logo.removeAttribute('aria-label');
logo.setAttribute('aria-hidden','true');
logo.setAttribute('tabindex','-1');
overlay.append(logo);

let raf=0, animation=null, done=false;
const timers=[];
const skipBtn=overlay.querySelector('.dp-skip');
const prevVis=brand.style.visibility;

function cleanup(){
  if(done)return; done=true;
  timers.forEach(clearTimeout);
  cancelAnimationFrame(raf);
  if(animation) animation.cancel();
  brand.style.visibility=prevVis;
  overlay.remove();
  style.remove();
  window.removeEventListener('keydown', onKey, true);
  window.removeEventListener('pointerdown', onPointer, true);
  window.removeEventListener('resize', cleanup);
  window.removeEventListener('scroll', cleanup);
  window.removeEventListener('pagehide', cleanup);
  document.removeEventListener('visibilitychange', onVisibility);
  document.removeEventListener('focusin', onFocus);
  motion.removeEventListener('change', cleanup);
}
function onKey(e){ if(e.key==='Escape'||e.key==='Tab')cleanup(); }
function onPointer(e){ if(!overlay.contains(e.target))cleanup(); }
function onVisibility(){ if(document.hidden)cleanup(); }
function onFocus(e){ if(!overlay.contains(e.target))cleanup(); }

try{
  document.head.append(style);
  document.body.append(overlay);
  const w=innerWidth,h=innerHeight;
  const lw=logo.offsetWidth, lh=logo.offsetHeight;
  if(!lw||!lh) throw new Error('logo geometry unavailable');
  const big=Math.min(4.2,Math.max(.4,Math.min((w-40)/lw,(h-90)/lh)));
  const center=(s)=>`translate(${(w-lw*s)/2}px,${(h-lh*s)/2}px) scale(${s})`;
  brand.style.visibility='hidden';
  try{sessionStorage.setItem(key,'1');}catch(e){}
  animation=logo.animate([
    {opacity:0, transform:center(big*.68)+' perspective(900px) rotateY(-46deg) rotateX(10deg)'},
    {opacity:1, offset:.28},
    {opacity:1, transform:center(big)}
  ],{duration:720,delay:600,fill:'both',easing:'cubic-bezier(.18,.8,.2,1)'});

  const canvas=overlay.querySelector('canvas');
  const ctx=canvas.getContext('2d');
  if(ctx){
    const dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=w*dpr; canvas.height=h*dpr; ctx.scale(dpr,dpr);
    const sparks=Array.from({length:62},(_,i)=>({
      angle:(Math.PI*2*i)/62,
      radius:0.22+((i%9)/10),
      speed:0.35+((i%7)/20),
      color:i%2? '122,255,181':'98,152,255'
    }));
    const start=performance.now();
    const draw=(now)=>{
      const t=(now-start)/1000;
      if(t>1.55||done)return;
      ctx.clearRect(0,0,w,h);
      for(const p of sparks){
        const k=Math.max(.01, 1-t/1.28);
        const r=Math.max(w,h)*p.radius*k*.64;
        const a=p.angle+t*p.speed;
        const x=w/2+Math.cos(a)*r;
        const y=h/2+Math.sin(a)*r*.56;
        const o=Math.sin(Math.PI*Math.min(1,(t+.06)/1.3))*.8;
        ctx.strokeStyle=`rgba(${p.color},${o})`;
        ctx.lineWidth=1.1;
        ctx.beginPath();
        ctx.moveTo(x,y);
        ctx.lineTo(x+Math.cos(a)*Math.min(48,r*.28), y+Math.sin(a)*Math.min(24,r*.18));
        ctx.stroke();
      }
      raf=requestAnimationFrame(draw);
    };
    raf=requestAnimationFrame(draw);
  }

  function depart(){
    if(done)return;
    const r=brand.getBoundingClientRect();
    if(!r.width||!r.height){cleanup();return;}
    animation.cancel();
    overlay.classList.add('dp-leave');
    animation=logo.animate([
      {opacity:1, transform:center(big)},
      {opacity:1, transform:`translate(${r.left}px,${r.top}px) scale(${r.width/lw},${r.height/lh})`}
    ],{duration:520,fill:'both',easing:'cubic-bezier(.22,.75,.2,1)'});
    animation.onfinish=cleanup;
  }

  skipBtn.addEventListener('click', cleanup);
  window.addEventListener('keydown', onKey, true);
  window.addEventListener('pointerdown', onPointer, true);
  window.addEventListener('resize', cleanup);
  window.addEventListener('scroll', cleanup, {passive:true});
  window.addEventListener('pagehide', cleanup);
  document.addEventListener('visibilitychange', onVisibility);
  document.addEventListener('focusin', onFocus);
  motion.addEventListener('change', cleanup);
  timers.push(setTimeout(depart,1600), setTimeout(cleanup,2250));
}catch(e){cleanup();}
})();
