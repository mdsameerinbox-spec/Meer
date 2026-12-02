(function(){
'use strict';
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- Loader ---- */
window.addEventListener('load',function(){setTimeout(function(){$('#loader').classList.add('done')},500)});

/* ---- Starfield (tiny canvas, no libraries) ---- */
var cv=$('#stars'),cx=cv.getContext('2d'),stars=[],W,H;
function size(){var d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
  stars=[];for(var i=0;i<Math.round(W*H/9000);i++)stars.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.2+.3,p:Math.random()*6})}
function draw(t){cx.clearRect(0,0,W,H);for(var i=0;i<stars.length;i++){var s=stars[i];
  cx.globalAlpha=.35+.45*Math.sin(t/1400+s.p)*(reduce?0:1)+(reduce?.2:0);cx.fillStyle='#f6ecdf';cx.beginPath();cx.arc(s.x,s.y,s.r,0,6.3);cx.fill()}
  if(!reduce)requestAnimationFrame(draw)}
size();addEventListener('resize',size);requestAnimationFrame(draw);

/* ---- Opening ---- */
var main=$('#main'),screens=[$('#s1')].concat($$('.screen',main)),dots=$('#dots');
screens.forEach(function(s,i){var b=document.createElement('button');b.setAttribute('aria-label',s.dataset.title);
  b.onclick=function(){s.scrollIntoView({behavior:reduce?'auto':'smooth'})};dots.appendChild(b)});
$('#openBtn').onclick=function(){
  main.hidden=false;document.body.classList.remove('locked');dots.classList.add('on');
  screens[1].scrollIntoView({behavior:reduce?'auto':'smooth'});watch()};

/* ---- Progress, current dot, reveal on view ---- */
function watch(){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(e.isIntersecting){var i=screens.indexOf(e.target);$$('#dots button').forEach(function(b,j){b.classList.toggle('cur',i===j)});
      var q=$('.seq',e.target);if(q)q.classList.add('in')}})},{threshold:.5});
  screens.forEach(function(s){io.observe(s)})}
function bar(){var m=document.documentElement.scrollHeight-innerHeight;$('#progress i').style.width=(m>0?scrollY/m*100:0)+'%'}
addEventListener('scroll',bar,{passive:true});
$$('#dots button')[0].classList.add('cur');

/* ---- Flip cards ---- */
$$('.card').forEach(function(c){c.onclick=function(){c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')!=='true')}});

/* ---- Check-in: local only, nothing is sent or saved ---- */
var reply=$('#reply');
$$('.choice').forEach(function(b){b.onclick=function(){
  $$('.choice').forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');
  reply.classList.remove('on');
  setTimeout(function(){reply.textContent=$('#r'+b.dataset.r).content.textContent.trim();reply.classList.add('on')},reduce?0:250)}});

/* ---- Envelope ---- */
$('#letterBtn').onclick=function(){
  $('#env').classList.add('open');$('#letterwrap').classList.add('open');this.hidden=true;
  setTimeout(function(){$('#letterwrap').scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})},700)};

/* ---- Replay ---- */
$('#replay').onclick=function(){
  $('#env').classList.remove('open');$('#letterwrap').classList.remove('open');$('#letterBtn').hidden=false;
  $$('.card').forEach(function(c){c.setAttribute('aria-pressed','false')});
  $$('.choice').forEach(function(c){c.classList.remove('sel')});reply.classList.remove('on');reply.textContent='';
  $$('.seq').forEach(function(q){q.classList.remove('in')});
  scrollTo({top:0,behavior:reduce?'auto':'smooth'})};
})();
