(()=>{
 const notes=[
  'জানালার ধারে তোমার পাশে একটা চেয়ার খালি রেখো।',
  'গালে হাত দিয়ে কী এত ভাবছ, জান?',
  'নীল শাড়ি, লাল টিপ, আর ওই মিষ্টি হাসিটা।',
  'মুখটা লুকোলে তোমার হাসি কিন্তু ঠিকই টের পাই।',
  'ফুলগুলো দেখছ তুমি, আর আমি দেখছি তোমাকে।',
  'ওই যে ফিরে তাকালে, আমার প্রিয় মুহূর্তটা ওটাই।',
  'গোলাপি শাড়িতে তোমায় কী যে সুন্দর লাগে!',
  'হাতে একটুখানি রোদ নিয়ে বসে আছো।',
  'তোমার জন্য আবারও সূর্যমুখী আনব।',
  'গালে হাত রেখে এমন মিষ্টি করে কে হাসে বলো?',
  'সাদাকালো ছবিতেও ঝুমকাটা ঠিক ঝলমল করছে।',
  'এই হাসিটা দেখলেই আমারও হাসি পায়।',
  'চুড়ির আড়ালেও চোখ দুটো চিনে নেব।',
  'কানের দুলটা দুলছে, আর তুমি কী যেন বলছ।',
  'তোমার এই বিনুনিটা আমার খুব পছন্দ।',
  'জানালার আলোয় তোমার এই চুপচাপ মুহূর্তটা।',
  'এলোমেলো ফ্রেমেও দুজনের একটা গল্প থাকে।',
  'এক চোখ ঢেকে রাখা চুলটা সরিয়ে দিই?',
  'পাশের সিটটা এভাবেই আমার জন্য রেখো।',
  'কপালে ছোট্ট টিপ, মুখে নরম আলো।',
  'এত আলোর মাঝেও প্রথমে তোমাকেই দেখি।'
 ];
 const root=document.getElementById('diary'), wall=root.querySelector('.keepsakes');
 const track=document.createElement('div'),line=document.createElement('div');
 track.className='twine-track';
 line.className='twine-line';
 track.append(line);
 wall.append(track);
 function add(n){
   const slot=document.createElement('div');
   slot.className='twine-slot';
   slot.innerHTML='<svg aria-hidden="true" viewBox="0 0 300 50" preserveAspectRatio="none"><path d="M-1 9 Q150 71 301 9" stroke="#82502f" stroke-width="4"/><path d="M-1 9 Q150 71 301 9" stroke="#f0be82" stroke-width="2.5" stroke-dasharray="4 3"/></svg><i class="twine-light"></i>';
   const card=document.createElement('figure'),img=new Image(),note=document.createElement('figcaption');
   card.className='twine-photo';
   card.style.setProperty('--lean',[-4,3,-2,4,-3,2][(n-13)%6]+'deg');
   card.style.animationDelay=-n*1.37+'s';
   img.alt='স্মৃতি '+String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
   img.loading='lazy';img.decoding='async';img.draggable=false;
   img.src='photos/'+n+'.jpg';
   note.textContent=notes[n-13]||'তোমার আরেকটা প্রিয় মুহূর্ত।';
   card.append(img,note);slot.append(card);line.append(slot);
 }
 for(let n=13;n<=33;n++)add(n);
 const repeat=line.cloneNode(true);
 repeat.setAttribute('aria-hidden','true');
 track.append(repeat);
 const toggle=root.querySelector('.twine-toggle');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let playing=!motion.matches,visible=false,drag=null,frame=0,start=0,offset=0;
 function draw(){
   offset=(offset%line.childElementCount+line.childElementCount)%line.childElementCount;
   track.style.transform='translate3d('+(-offset*line.offsetWidth/line.childElementCount)+'px,0,0)';
 }
 function tick(now){
   if(start)offset+=Math.min(now-start,64)/5700;
   start=now;draw();frame=requestAnimationFrame(tick);
 }
 function sync(){
   cancelAnimationFrame(frame);start=0;
   root.classList.toggle('twine-still',!playing||!visible||!!drag);
   toggle.textContent=playing?'থামাও':'চালাও';
   if(visible&&playing&&!drag&&!document.hidden)frame=requestAnimationFrame(tick);
 }
 toggle.onclick=()=>{playing=!playing;sync()};
 motion.addEventListener('change',()=>{playing=!motion.matches;sync()});
 document.addEventListener('visibilitychange',sync);
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(wall);
 new ResizeObserver(draw).observe(line);
 wall.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary)return;
   drag={x:e.clientX,id:e.pointerId,offset};
   wall.setPointerCapture(e.pointerId);sync();
 };
 wall.onpointermove=e=>{
   if(drag?.id!==e.pointerId)return;
   offset=drag.offset+(drag.x-e.clientX)*line.childElementCount/line.offsetWidth;draw();
 };
 wall.onlostpointercapture=wall.onpointercancel=wall.onpointerup=e=>{
   if(drag?.id===e.pointerId){drag=null;sync()}
 };
 wall.onkeydown=e=>{
   if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
   e.stopPropagation();e.preventDefault();offset+=e.key==='ArrowRight'?1:-1;draw();
 };
 sync();
})();
