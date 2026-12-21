/* Breakline entry screen (Dec 21, 2026). The turning spiral galaxy from the old Mac mini command center,
   one line about trading, and Enter. Shown once per visit; the page loads behind it. No libraries, no downloads. */
(function(){
 'use strict';
 var root=document.documentElement, box=document.getElementById('gxIn');
 if(!box)return;
 if(!root.classList.contains('splash')){box.remove();return}
 var L='Reminiscences of a Stock Operator, 1923', Q=[
  /* checked word for word against the public-domain text (Project Gutenberg 60979) and the KJV */
  ['It never was my thinking that made the big money for me. It was always my sitting.',L],
  ['There is nothing new in Wall Street. There can’t be because speculation is as old as the hills.',L],
  ['The speculator’s chief enemies are always boring from within.',L],
  ['The desire for constant action irrespective of underlying conditions is responsible for many losses in Wall Street even among the professionals.',L],
  ['My losses have taught me that I must not begin to advance until I am sure I shall not have to retreat.',L],
  ['Wealth gotten by vanity shall be diminished: but he that gathereth by labour shall increase.','Proverbs 13:11'],
  ['The thoughts of the diligent tend only to plenteousness; but of every one that is hasty only to want.','Proverbs 21:5'],
  /* our own lines, so no name on them */
  ['No trade is a position too.','On patience'],
  ['Wait for the close. A poke outside the box is not a break.','On the setup'],
  ['A clear plan leaves less room for an impulsive decision.','On discipline'],
  ['Measure the process, not just the outcome.','On learning'],
  ['Know where you’re wrong before you know what you could make.','On risk'],
  ['The box comes first. Then the break. Then you.','On the setup']];
 var last=-1; try{last=+localStorage.getItem('bl.q')}catch(e){}
 var k; do{k=Math.floor(Math.random()*Q.length)}while(k===last); try{localStorage.setItem('bl.q',k)}catch(e){}
 document.getElementById('gxQ').textContent='“'+Q[k][0]+'”';
 document.getElementById('gxS').textContent=Q[k][1];
 document.getElementById('gxDate').textContent=new Date().toLocaleDateString('en-US',{timeZone:'America/New_York',weekday:'long',month:'long',day:'numeric'});
 var page=document.querySelector('.page'), btn=document.getElementById('gxGo'), cv=document.getElementById('gxC'), ctx=cv.getContext('2d');
 if(page)page.inert=true; btn.focus({preventScroll:true});

 var still=matchMedia('(prefers-reduced-motion: reduce)'), W=0,H=0,S=1,raf=0,prev=0,ms=0,gone=false,seed=42871;
 function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function nrm(){return Math.sqrt(-2*Math.log(Math.max(rnd(),1e-8)))*Math.cos(2*Math.PI*rnd())}
 var sprites=['210,226,255','255,239,208','170,197,255'].map(function(c){var s=document.createElement('canvas');s.width=s.height=32;var g=s.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,16);
  [[0,1],[.1,.95],[.25,.3],[.6,.045],[1,0]].forEach(function(a){r.addColorStop(a[0],'rgba('+c+','+a[1]+')')});g.fillStyle=r;g.fillRect(0,0,32,32);return s});
 var N=innerWidth<700?5500:10000, stars=[];
 for(var i=0;i<N;i++){var bulge=rnd()<.24,x,y,z,r;
  if(bulge){x=nrm()*.17;y=nrm()*.17;z=nrm()*.11;r=Math.hypot(x,y)}
  else{r=.12+Math.pow(rnd(),.72)*2.35;var a=Math.floor(rnd()*4)*Math.PI/2+Math.log(r+.12)*1.85+nrm()*(.11+.13*r);x=Math.cos(a)*r;y=Math.sin(a)*r;z=nrm()*(.025+.025*r)}
  stars.push({x:x,y:y,z:z,s:.35+Math.pow(rnd(),8)*1.9,a:.2+rnd()*.7,c:bulge||r<.45?1:(rnd()<.72?2:0),p:rnd()*6.283})}
 var far=[];for(i=0;i<220;i++)far.push([rnd(),rnd(),rnd()*.9+.3,rnd()*.4+.08]);
 function size(){W=innerWidth;H=innerHeight;var d=Math.min(devicePixelRatio||1,2);cv.width=Math.round(W*d);cv.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0);S=Math.min(W<700?W*.235:W*.19,H*.29);draw()}
 function draw(){
  var cx=W/2, cy=H*(W<700?.42:.45);
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.fillStyle='#020308';ctx.fillRect(0,0,W,H);
  ctx.fillStyle='#b8c9eb';far.forEach(function(f){ctx.globalAlpha=f[3];ctx.fillRect(f[0]*W,f[1]*H,f[2],f[2])});ctx.globalAlpha=1;
  ctx.save();ctx.translate(cx,cy);ctx.rotate(-.32);ctx.scale(1,.56);
  var h=ctx.createRadialGradient(0,0,0,0,0,S*2.5);h.addColorStop(0,'rgba(255,219,161,.42)');h.addColorStop(.1,'rgba(235,207,174,.16)');h.addColorStop(.3,'rgba(98,132,217,.05)');h.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=h;ctx.fillRect(-S*3,-S*3,S*6,S*6);ctx.restore();
  var A=ms/120000*6.2832,c=Math.cos(A),s=Math.sin(A),ct=Math.cos(-.32),st=Math.sin(-.32),q=Math.max(.75,Math.min(1.3,S/160));
  ctx.globalCompositeOperation='lighter';
  for(var i=0;i<N;i++){var o=stars[i],x=o.x*c-o.y*s,y=(o.x*s+o.y*c)*.56+o.z*.83,z=o.s*q;
   ctx.globalAlpha=o.a*(still.matches?1:.92+.08*Math.sin(ms*.0008+o.p));ctx.drawImage(sprites[o.c],(x*ct-y*st)*S+cx-z*3,(x*st+y*ct)*S+cy-z*3,z*6,z*6)}
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
 function frame(t){if(gone)return;if(document.hidden||still.matches){prev=0;return}
  if(!prev)prev=t;if(t-prev>=33){ms+=Math.min(t-prev,80);prev=t;draw()}raf=requestAnimationFrame(frame)}
 function run(){cancelAnimationFrame(raf);prev=0;if(!gone){if(still.matches)draw();else raf=requestAnimationFrame(frame)}}
 function enter(){if(gone)return;try{sessionStorage.setItem('bl.in','1')}catch(e){}
  if(page)page.inert=false;box.classList.add('go');
  setTimeout(function(){gone=true;cancelAnimationFrame(raf);root.classList.remove('splash');box.remove();removeEventListener('resize',size);document.removeEventListener('visibilitychange',run);dispatchEvent(new Event('resize'));var m=document.getElementById('main');if(m)m.focus({preventScroll:true})},still.matches?0:480)}
 btn.addEventListener('click',enter);
 addEventListener('keydown',function(e){if(gone)return;if((e.key==='Enter'||e.key==='Escape')&&!e.repeat){e.preventDefault();enter()}});
 addEventListener('resize',size);document.addEventListener('visibilitychange',run);still.addEventListener('change',run);
 size();run();
})();
