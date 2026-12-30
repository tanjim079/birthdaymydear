const moments = [
  [
    "লুকিয়েও লাভ নেই",
    "তুমি হাত দিয়ে মুখ ঢাকলে কী হবে, তুমি যে হাসছ, সেটা তো আমার মুখ দেখলেই বোঝা যায়!"
  ],
  [
    "এক ফ্রেমে দুজন",
    "আমি রোদে চোখ ছোট করে ফেলেছি, আর তুমি দিব্যি হাসছ। পরের সেলফিতে তোমার মতো করে হাসার চেষ্টা করব!"
  ],
  [
    "কাঁধে তোমার হাত",
    "তুমি কাঁধে হাত রেখে আমার দিকে তাকিয়ে আছো। ছবিটা দেখলেই ইচ্ছে করে, সেদিনের কথাটা ঠিক ওখান থেকে আবার শুরু করি।"
  ],
  [
    "নীল সোফার দুজন",
    "নীল সোফায় দুজন কী ভদ্র হয়ে বসে আছি! এই ছবিটার পাশে তোমার মুখ ঢেকে হাসার ছবিটাও রাখতে হবে।"
  ],
  [
    "চশমায় চশমায়",
    "তোমার শাড়ির সঙ্গে আমার পাঞ্জাবির রং মেলেনি। তাতে কী, চশমার ফ্রেমে তো দিব্যি জুটি বেঁধেছি!"
  ],
  [
    "ফোনে কী ছিল বলো তো?",
    "স্ক্রিনে কী দেখছিলাম মনে পড়ছে না। ছবিটা বড় করে দেখলে এখন শুধু তোমার মেহেদি রাঙা হাতটাই চোখে পড়ে।"
  ],
  [
    "পা ঝুলিয়ে",
    "মাঝখানে খানিকটা ফাঁক রেখে বসেছি। অথচ দুজনেরই মাথা নিচু, পা ঝুলছে। দূর থেকেও কী সুন্দর মিলে গেছি আমরা!"
  ],
  [
    "এটা কি ফাউল?",
    "র‍্যাকেটটা আমার মাথার এত কাছে কেন, বলো তো? তোমার সঙ্গে খেলতে নামলে হাসি সামলাতেই আমার অর্ধেক মনোযোগ চলে যায়।"
  ],
  [
    "কে বেশি গম্ভীর?",
    "লাল শাড়ি, মেরুন পাঞ্জাবি, দুজনেরই হাত ভাঁজ। গম্ভীর থাকার প্রতিযোগিতায় তুমি জিতে গেলে। আমার ঠোঁটের কোণে হাসিটা রয়ে গেল।"
  ],
  [
    "জানালার সিট",
    "তোমার ভাগে ট্রেনের জানালা, আমার ভাগে তোমার পাশের সিট। পরের বারও সিট দুটো এভাবেই নিই, কেমন?"
  ],
  [
    "মুখ দেখা যায়নি, তবু",
    "ছবিটায় আমাদের মুখটুকুও ঠিকমতো আসেনি। তবু ওই আবছা আলোয় পাশাপাশি দুটো হাত দেখে ছবিটা মুছতে মন চায় না।"
  ],
  [
    "ওই চোখে আরেকবার",
    "আমি ক্যামেরার দিকে তাকিয়ে ছিলাম, আর তুমি গালে হাত দিয়ে আমার দিকে। শুভ জন্মদিন, ভালোবাসা। এভাবেই তাকিয়ো, বুড়ো হয়ে গেলেও।"
  ]
];
const photoPath = i => 'photos/' + String(i+1).padStart(2,'0') + '.jpg';
let current = 0;
const gallery = document.querySelector('#gallery'), viewer = document.querySelector('#viewer');
const album=document.querySelector('.album');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let skipClick=false;
moments.forEach((m,i)=>{
 const b=document.createElement('button'); b.className='tile';
 const img=document.createElement('img'); img.src=photoPath(i); img.alt=m[0]; img.style.objectPosition=['50% 20%','50% 50%','50% 17%','50% 50%','50% 45%','50% 50%','50% 50%','50% 30%','50% 22%','50% 50%','50% 50%','50% 22%'][i]; img.loading='lazy';
 const frame=document.createElement('div');frame.className='frame';frame.append(img);b.append(frame); b.addEventListener('click',()=>{if(skipClick)return;const side=Number(b.dataset.side);if(side)step(Math.sign(side));else viewer.showModal()}); gallery.append(b);
});
function renderStory(){
 const total=moments.length;
 Array.from(gallery.children).forEach((card,i)=>{
   const side=(i-current+total*1.5)%total-total/2;
   const n=Math.min(3,Math.abs(side)), sign=Math.sign(side);
   card.dataset.side=side;
   card.style.setProperty('--x',sign*[0,81,143,174][n]+'%');
   card.style.setProperty('--ry',-sign*[0,36,53,60][n]+'deg');
   card.style.setProperty('--depth', [0,-105,-208,-300][n]+'px');
   card.style.zIndex=5-n;
   card.style.opacity=[1,.88,.54,0][n];
   card.style.pointerEvents=n>2?'none':'auto';
   card.tabIndex=n===0?0:-1;
   card.setAttribute('aria-hidden',n!==0);
 });
 const number=x=>String(x).padStart(2,'0').replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
 document.querySelector('#counter').textContent=number(current+1)+' / '+number(total);
 const caption=album.querySelector('.caption');
 caption.querySelector('h3').textContent=moments[current][0];
 caption.querySelector('p').textContent=moments[current][1];
 if(!motion.matches)caption.animate([{opacity:.2,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:350});

 const m=moments[current]; document.querySelector('#large').src=photoPath(current);
 document.querySelector('#position').textContent='স্মৃতি '+String(current+1).padStart(2,'0')+' / 12';
 document.querySelector('#story-title').textContent=m[0];
 document.querySelector('#story-text').textContent=m[1];
}
document.querySelector('.close').onclick=()=>viewer.close();
function step(n){
 current=(current+n+moments.length)%moments.length;
 renderStory();
 resetSlideshow();
}
document.querySelector('#backPhoto').onclick=()=>step(-1);
document.querySelector('#forwardPhoto').onclick=()=>step(1);
document.querySelector('#prev').onclick=()=>step(-1);
document.querySelector('#next').onclick=()=>step(1);
viewer.addEventListener('click',e=>{if(e.target===viewer){const r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}});
document.addEventListener('keydown',e=>{const rect=album.getBoundingClientRect();if(document.querySelector('#letter').open||(!viewer.open&&(rect.top>innerHeight*.7||rect.bottom<innerHeight*.3)))return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
document.querySelectorAll('[data-bn]').forEach(el=>el.textContent=el.dataset.bn);
renderStory();

const letter=document.querySelector('#letter');
document.querySelector('#fold').onclick=()=>letter.close();

const paper=letter.querySelector('.paper');
document.querySelector('#openNote').onclick=()=>{
 letter.showModal();
 paper.scrollTop=0;
};
document.querySelectorAll('[data-image]').forEach(el=>el.onclick=()=>{current=Number(el.dataset.image)-1;renderStory();viewer.showModal()});
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const colors=['#ed4999','#9a208c','#fab04b','#f39ab5'];
const sprinkleLayer=document.querySelector('.sprinkles');
for(let i=0;i<48;i++){
 const mark=document.createElement('i'),x=(i*37.19+3)%100,y=(i*17.73+4)%100;
 if(x>30&&x<70&&y>9&&y<93)continue;
 mark.style.cssText='left:'+x+'%;top:'+y+'%;background:'+colors[i%4]+';rotate:'+i*71+'deg;border-radius:'+(i%3?'1px':'50%');
 sprinkleLayer.append(mark);
}
const canvas=document.querySelector('#confetti'),ctx=canvas.getContext('2d');let anim;

const candles=[...document.querySelectorAll('.wick')],lights=[...document.querySelectorAll('.lights i')];
const waiting=document.querySelector('.waiting'),surprise=document.querySelector('.surprise');
const relight=document.querySelector('#relight');
function celebrate(){
 if(motion.matches)return;
 const w=canvas.width=innerWidth,h=canvas.height=innerHeight;
 const pieces=Array.from({length:210},(_,i)=>({
   x:i%2?w:0,y:h*.85,vx:(i%2?-1:1)*(.18+Math.random()*.65)*w,
   vy:-h*(1.25+Math.random()*1.1),color:colors[i%4],a:Math.random()*6,size:5+Math.random()*6
 }));
 const start=performance.now();
 function draw(time){
   const t=(time-start)/1000;
   ctx.clearRect(0,0,w,h);
   if(t>4)return;
   for(const p of pieces){
     const x=p.x+p.vx*(1-Math.exp(-t*1.25))/.95+12*Math.sin(t*5+p.a);
     const y=p.y+p.vy*t+.99*h*t*t;
     ctx.save();ctx.translate(x,y);ctx.rotate(t*6+p.a);ctx.fillStyle=p.color;
     ctx.fillRect(-p.size/2,0,p.size,12*Math.cos(t*8+p.a));ctx.restore();
   }
   anim=requestAnimationFrame(draw);
 }
 anim=requestAnimationFrame(draw);
}
candles.forEach((button,i)=>button.onclick=()=>{
 button.disabled=true;lights[i].classList.add('out');
 if(candles.every(c=>c.disabled)){
   waiting.hidden=true;surprise.hidden=false;celebrate();
   relight.focus({preventScroll:true});
 }
});
relight.onclick=()=>{
 cancelAnimationFrame(anim);ctx.clearRect(0,0,canvas.width,canvas.height);
 candles.forEach((c,i)=>{c.disabled=false;lights[i].classList.remove('out')});
 surprise.hidden=true;waiting.hidden=false;candles[0].focus({preventScroll:true});
};
for(const surface of [gallery,document.querySelector('#large')]){
 let start=null;
 surface.ondragstart=e=>e.preventDefault();
 surface.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   skipClick=false;start={x:e.clientX,y:e.clientY,id:e.pointerId};
 };
 surface.onpointermove=e=>{
   if(start?.id!==e.pointerId)return;
   const delta=e.clientX-start.x;
   if(Math.abs(delta)>9&&Math.abs(delta)>Math.abs(e.clientY-start.y)){
     surface.setPointerCapture(e.pointerId);skipClick=true;
     if(surface===gallery&&!motion.matches)gallery.style.translate=Math.max(-48,Math.min(48,delta*.32))+'px';
   }
 };
 surface.onpointerup=e=>{
   if(start?.id!==e.pointerId)return;
   const delta=e.clientX-start.x;
   if(Math.abs(delta)>34&&Math.abs(delta)>Math.abs(e.clientY-start.y)){
     skipClick=true;step(delta<0?1:-1);
   }
   gallery.style.translate='';start=null;setTimeout(()=>skipClick=false,0);
 };
 surface.onpointercancel=()=>{start=null;gallery.style.translate='';skipClick=false};
}


const song=document.getElementById('soundtrack');
song.volume=.34;
const musicButtons=[document.body,viewer,letter].map(parent=>{
 const button=document.createElement('button');
 button.className='musicButton';
 button.type='button';
 button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 17V6L20 3V15M8 10L20 7"/><ellipse cx="5" cy="18" rx="3" ry="2.3"/><ellipse cx="17" cy="16" rx="3" ry="2.3"/></svg><span></span><i aria-hidden="true"><b></b><b></b><b></b><b></b></i>';
 button.onclick=async()=>{
   if(!song.paused){song.pause();return}
   try{await song.play()}catch{button.querySelector('span').textContent='আবার চেষ্টা করো'}
 };
 parent.append(button);return button;
});
function syncMusic(){
 const playing=!song.paused;
 for(const b of musicButtons){
  b.setAttribute('aria-pressed',String(playing));
  b.setAttribute('aria-label',playing?'সুর বন্ধ করো':'সুর চালাও');
  b.querySelector('span').textContent=playing?'সুর বন্ধ করো':'সুর চালাও';
 }
}
song.addEventListener('playing',syncMusic);
song.addEventListener('pause',syncMusic);
syncMusic();

// Lightweight heart trail for mouse and hovering pens.
(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const palette=['#e11287','#ff629d','#ad277f','#ed456e','#db54bd'];
 const live=new Set();
 let last=null;
 function clearTrail(){
   last=null;
   for(const h of live) h.remove();
   live.clear();
 }
 function emit(x,y,host,angleRad){
   if(live.size>=40){const first=live.values().next().value;first.remove();live.delete(first)}
   const heart=document.createElement('span');
   heart.className='heartDust';
   heart.setAttribute('aria-hidden','true');
   const size=8+Math.random()*9;
   heart.style.cssText='left:'+x+'px;top:'+y+'px;width:'+size+'px;height:'+size+'px;background-color:'+palette[Math.floor(Math.random()*palette.length)];
   host.append(heart);live.add(heart);
   if(angleRad!==undefined){
     const radius=38+Math.random()*32;
     const dx=Math.cos(angleRad)*radius,dy=Math.sin(angleRad)*radius;
     const tilt=dx*.65;
     const frame=(distance,lift,scale,opacity,offset)=>({
       transform:'translate(-50%,-50%) translate('+dx*distance+'px,'+(dy*distance-lift)+'px) rotate('+tilt*distance+'deg) scale('+scale+')',
       opacity,offset
     });
     const burst=heart.animate([
       frame(.08,0,.25,.55,0),frame(.5,2,1.1,1,.23),
       frame(.86,8,.85,.9,.56),frame(1,24,.25,0,1)
     ],{duration:580+Math.random()*220});
     burst.onfinish=burst.oncancel=()=>{heart.remove();live.delete(heart)};
     return;
   }
   const drift=Math.random()*42-21,rise=26+Math.random()*38,angle=Math.random()*50-25;
   const anim=heart.animate([
     {transform:'translate(-50%,-50%) scale(.36)',opacity:.35},
     {transform:'translate(-50%,-50%) translate('+drift*.2+'px,-6px) rotate('+angle+'deg) scale(1)',opacity:.96,offset:.18},
     {transform:'translate(-50%,-50%) translate('+drift+'px,-'+rise+'px) rotate('+angle*1.8+'deg) scale(.28)',opacity:0}
   ],{duration:850+Math.random()*450,easing:'ease-out'});
   anim.onfinish=anim.oncancel=()=>{heart.remove();live.delete(heart)};
 }
 document.addEventListener('pointermove',e=>{
   if(reduce.matches||e.pointerType==='touch'||!e.isPrimary||e.buttons){last=null;return}
   const host=document.querySelector('dialog[open]')||document.body;
   const x=e.clientX,y=e.clientY,t=e.timeStamp;
   if(!last||t-last.t>160||last.host!==host){
     last={x,y,t,host};emit(x,y,host);return;
   }
   const dx=x-last.x,dy=y-last.y,distance=Math.hypot(dx,dy);
   if(distance<15||t-last.t<16)return;
   const count=Math.min(4,Math.floor(distance/15));
   for(let i=1;i<=count;i++)emit(last.x+dx*i/count,last.y+dy*i/count,host);
   last={x,y,t,host};
 },{passive:true});
 document.addEventListener('click',e=>{
   if(reduce.matches||!e.detail||e.button!==0)return;
   const start=Math.random()*Math.PI/4;
   const host=document.querySelector('dialog[open]')||document.body;
   for(let i=0;i<8;i++)emit(e.clientX,e.clientY,host,start+i*Math.PI/4);
 },{capture:true,passive:true});
 document.documentElement.addEventListener('pointerleave',()=>last=null);
 document.addEventListener('visibilitychange',clearTrail);
 reduce.addEventListener('change',clearTrail);
})();


// Count five full seconds from the latest slide change or interaction.
let slideTimer, galleryVisible=false, albumPointer=null;
function canAdvance(){
 return galleryVisible && !document.hidden && !viewer.open && !letter.open && albumPointer===null;
}
function resetSlideshow(){
 clearTimeout(slideTimer);
 if(canAdvance())slideTimer=setTimeout(()=>{if(canAdvance())step(1)},5000);
}
new IntersectionObserver(([entry])=>{
 galleryVisible=entry.intersectionRatio>=.35;
 resetSlideshow();
},{threshold:[.35]}).observe(gallery);
document.addEventListener('visibilitychange',resetSlideshow);
const dialogWatcher=new MutationObserver(resetSlideshow);
for(const dialog of [viewer,letter])dialogWatcher.observe(dialog,{attributes:true,attributeFilter:['open']});
album.addEventListener('pointerdown',e=>{
 if(!e.isPrimary)return;
 albumPointer=e.pointerId;
 resetSlideshow();
});
function endAlbumInteraction(e){
 if(albumPointer===null || (e.type!=='blur' && albumPointer!==e.pointerId))return;
 albumPointer=null;
 resetSlideshow();
}
for(const name of ['pointercancel','pointerup','blur'])window.addEventListener(name,endAlbumInteraction);

