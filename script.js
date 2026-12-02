document.documentElement.classList.add('js');
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* reveal + counters */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');
e.target.querySelectorAll('[data-to]').forEach(c=>{const to=+c.dataset.to,from=+c.dataset.from||0,dec=+c.dataset.dec||0,t0=performance.now();
const f=t=>{const p=Math.min(1,(t-t0)/1400),v=from+(to-from)*(1-Math.pow(1-p,3));c.textContent=v.toFixed(dec);if(p<1&&!RM)requestAnimationFrame(f)};RM?c.textContent=to.toFixed(dec):requestAnimationFrame(f)});io.unobserve(e.target)}),{threshold:.15});
$$('.rv').forEach(e=>io.observe(e));
/* progress bar, clock, year */
addEventListener('scroll',()=>{$('#bar').style.width=scrollY/(document.documentElement.scrollHeight-innerHeight)*100+'%'},{passive:true});
const clk=()=>$('#clock').textContent=new Date().toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'});clk();setInterval(clk,30000);$('#year').textContent=new Date().getFullYear();
/* accordion */
$$('.acc').forEach(a=>a.querySelector('button').addEventListener('click',()=>{const o=a.dataset.open!=='true';$$('.acc').forEach(x=>{x.dataset.open='false';x.querySelector('button').setAttribute('aria-expanded','false')});a.dataset.open=o;a.querySelector('button').setAttribute('aria-expanded',o)}));
/* reviews — robust version: text size adapts to length; works even if old "hidden" classes or an old Tailwind build are still present */
const rv=$$('.rq'),n=$('#rvN'),wrap=rv[0].parentElement;let ri=0,rt;
const sizeFor=l=>{const base=Math.max(21,Math.min(50,50*Math.sqrt(70/Math.max(l,1)))),min=Math.max(16,base*.72);return{fs:`clamp(${min.toFixed(1)}px,${(base/12).toFixed(2)}vw,${base.toFixed(1)}px)`,lh:base>=40?1.1:base>=28?1.2:1.35}};
wrap.style.display='grid';wrap.style.minHeight='0';wrap.classList.remove('min-h-[19rem]');
rv.forEach(f=>{f.classList.remove('hidden');f.style.gridArea='1 / 1';f.style.transition='opacity .5s ease';
const q=f.querySelector('blockquote');q.className='font-serif';const z=sizeFor(q.textContent.trim().length);q.style.fontSize=z.fs;q.style.lineHeight=z.lh;q.style.maxWidth='62rem'});
const show=k=>{ri=(k+rv.length)%rv.length;rv.forEach((e,j)=>{const on=j===ri;e.style.opacity=on?'1':'0';e.style.visibility=on?'visible':'hidden';e.toggleAttribute('inert',!on)});n.textContent=String(ri+1).padStart(2,'0')+' / '+String(rv.length).padStart(2,'0')};
const auto=()=>{clearTimeout(rt);if(!RM)rt=setTimeout(()=>{show(ri+1);auto()},Math.min(18000,4500+rv[ri].textContent.length*45))};
$('#prev').onclick=()=>{show(ri-1);auto()};$('#next').onclick=()=>{show(ri+1);auto()};show(0);auto();
/* tilt + magnetic + cursor */
if(matchMedia('(pointer:fine)').matches&&!RM){
$$('.tilt').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-6px)`});c.addEventListener('mouseleave',()=>c.style.transform='')});
$$('.mag,.btn,.btn-o').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')});
const cur=$('#cur');let cx=0,cy=0,tx=0,ty=0;addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY});
(function l(){cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(l)})();
document.addEventListener('mouseover',e=>cur.classList.toggle('big',!!e.target.closest('a,button,summary,input,textarea,canvas')))}
/* form → Google Sheet via Apps Script (falls back to email app if no endpoint is set) */
const FORM_ENDPOINT='https://script.google.com/macros/s/AKfycbxbtUKiJBEsZty_iif2L_4hXGYYEJp-EwgHYQm_Q4wem4rbMFsnW3SsJTFvrkjiKsjGPg/exec';/* paste your Apps Script Web app URL here (ends with /exec) */
$('#contactForm').addEventListener('submit',async e=>{e.preventDefault();const form=e.target,f=new FormData(form),btn=form.querySelector('button'),msg=$('#formMsg');
if(f.get('website'))return;
if(!FORM_ENDPOINT){location.href=`mailto:shopify.dev.34@gmail.com?subject=${encodeURIComponent('Project Inquiry — Savior WebX')}&body=${encodeURIComponent(`Name: ${f.get('name')}\nEmail: ${f.get('email')}\n\n${f.get('message')}`)}`;return}
btn.disabled=true;msg.textContent='Sending…';
try{await fetch(FORM_ENDPOINT,{method:'POST',mode:'no-cors',body:new URLSearchParams({name:f.get('name'),email:f.get('email'),message:f.get('message'),website:''})});form.reset();msg.textContent='Thank you! We received your inquiry and will reply soon.'}
catch(err){msg.textContent='Could not send right now. Please email shopify.dev.34@gmail.com directly.'}
btn.disabled=false});
/* GAME: Cart Catcher */
const cv=$('#game'),g=cv.getContext('2d'),W=cv.width,H=cv.height;let best=0;try{best=+localStorage.getItem('swx-best')||0}catch(e){}
let st={run:false,x:W/2,items:[],score:0,lives:3,t:0};$('#best').textContent=best;
const hud=()=>{$('#score').textContent=st.score;$('#lives').textContent='❤️'.repeat(Math.max(0,st.lives))||'—'};
const start=()=>{st={run:true,x:st.x||W/2,items:[],score:0,lives:3,t:0};$('#overlay').classList.add('hidden');hud();cv.focus();requestAnimationFrame(loop)};
const end=()=>{st.run=false;if(st.score>best){best=st.score;$('#best').textContent=best;try{localStorage.setItem('swx-best',best)}catch(e){}}
$('#overMsg').textContent=`Game over — ${st.score} points`;$('#startBtn').textContent='Play again ↻';$('#overlay').classList.remove('hidden')};
const move=cx=>{const r=cv.getBoundingClientRect();st.x=Math.max(30,Math.min(W-30,(cx-r.left)/r.width*W))};
cv.addEventListener('mousemove',e=>move(e.clientX));cv.addEventListener('touchmove',e=>{e.preventDefault();move(e.touches[0].clientX)},{passive:false});cv.addEventListener('touchstart',e=>move(e.touches[0].clientX),{passive:true});
cv.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){st.x=Math.max(30,st.x-34);e.preventDefault()}if(e.key==='ArrowRight'){st.x=Math.min(W-30,st.x+34);e.preventDefault()}});
$('#startBtn').onclick=start;
function loop(){if(!st.run)return;st.t++;const sp=2.6+st.score/140;
if(st.t%Math.max(14,46-Math.floor(st.score/25))===0){const r=Math.random();st.items.push({x:30+Math.random()*(W-60),y:-20,k:r<.22?'bug':r<.3?'star':'order'})}
g.clearRect(0,0,W,H);g.textAlign='center';g.textBaseline='middle';
st.items.forEach(i=>{i.y+=sp*(i.k==='bug'?1.15:1);g.font='34px serif';g.fillText(i.k==='bug'?'🐞':i.k==='star'?'⭐':'🛍️',i.x,i.y)});
st.items=st.items.filter(i=>{if(Math.abs(i.x-st.x)<40&&i.y>H-70&&i.y<H-20){if(i.k==='bug')st.lives--;else st.score+=i.k==='star'?25:10;hud();return false}if(i.y>H+20){return false}return true});
g.font='52px serif';g.fillText('🛒',st.x,H-34);
if(st.lives<=0){end();return}requestAnimationFrame(loop)}
g.font='52px serif';g.textAlign='center';g.textBaseline='middle';g.fillText('🛒',st.x,H-34);hud();

/* SLIDER */
const tr=$('#track'),sd=[...tr.children],dots=$$('#dots button'),bar=$('#slBar'),vp=$('#vp');let si=0;
const run=()=>{bar.classList.remove('run');void bar.offsetWidth;if(!RM)bar.classList.add('run')};
const go=k=>{si=(k+sd.length)%sd.length;tr.style.transform=`translateX(${-si*100}%)`;dots.forEach((d,i)=>d.setAttribute('aria-current',i===si));sd.forEach((s,i)=>s.toggleAttribute('inert',i!==si));$('#slN').textContent=String(si+1).padStart(2,'0')+' / '+String(sd.length).padStart(2,'0');run()};
$('#slPrev').onclick=()=>go(si-1);$('#slNext').onclick=()=>go(si+1);dots.forEach((d,i)=>d.onclick=()=>go(i));bar.addEventListener('animationend',()=>go(si+1));
$('#slider').addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(si-1);if(e.key==='ArrowRight')go(si+1)});
let dn=false,sx=0,dx=0;vp.addEventListener('pointerdown',e=>{if(e.target.closest('a,button'))return;dn=true;sx=e.clientX;dx=0;tr.style.transition='none';bar.style.animationPlayState='paused'});
addEventListener('pointermove',e=>{if(!dn)return;dx=e.clientX-sx;tr.style.transform=`translateX(calc(${-si*100}% + ${dx}px))`});
addEventListener('pointerup',()=>{if(!dn)return;dn=false;tr.style.transition='';bar.style.animationPlayState='';go(Math.abs(dx)>60?si+(dx<0?1:-1):si)});
go(0);
/* mouse parallax */
if(matchMedia('(pointer:fine)').matches&&!RM){const par=$$('[data-par]');addEventListener('mousemove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;par.forEach(p=>{const f=+p.dataset.par;p.style.transform=`translate(${x*f}px,${y*f}px)`})})}
