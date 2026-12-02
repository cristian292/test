'use strict';
(() => {
 const story = window.POVESTEA;
 const dialog = document.querySelector('#message-dialog');
 const visited = new Set();
 const stars = document.querySelector('#stars');
 function showMessage(item, kicker) {
  document.querySelector('#message-kicker').textContent = kicker;
  document.querySelector('#message-title').textContent = item.titlu;
  document.querySelector('#message-body').textContent = item.mesaj;
  document.querySelector('#signature').textContent = story.semnatura;
  dialog.showModal();
 }
 story.stele.forEach((item, i) => {
  const button = document.createElement('button');
  button.className = 'star-button';
  button.style.left = item.x + '%'; button.style.top = item.y + '%';
  button.setAttribute('aria-label', 'Deschide steaua: ' + item.titlu);
  const spark = document.createElement('span'); spark.className='spark'; spark.textContent='✦'; spark.setAttribute('aria-hidden','true');
  const label = document.createElement('span'); label.className='star-label'; label.textContent=item.titlu;
  button.append(spark,label);
  button.addEventListener('click', () => {
   visited.add(i); button.classList.add('visited');
   document.querySelector('#progress').textContent = `${visited.size} din ${story.stele.length} stele descoperite`;
   showMessage(item, 'UN GÂND, PRINTRE STELE');
  });
  stars.append(button);
 });
 document.querySelector('#enter').addEventListener('click', () => {
  const welcome = document.querySelector('#welcome');
  welcome.classList.add('hidden'); welcome.inert = true;
  document.querySelector('#universe').inert = false;
  document.querySelector('.star-button').focus({preventScroll:true});
 });
 document.querySelector('#letter').addEventListener('click', () => showMessage(story.scrisoare,'CEVA CE VOIAM SĂ-ȚI SPUN'));
 dialog.addEventListener('click', e => {
  const r = dialog.getBoundingClientRect();
  if(e.target === dialog && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) dialog.close();
 });
 // Cer decorativ, generat local. Nicio bibliotecă sau cerere de rețea.
 const canvas = document.querySelector('#sky'); const ctx = canvas.getContext('2d');
 const reduce = matchMedia('(prefers-reduced-motion: reduce)');
 let dots = [], frame = null;
 function paint(time) {
  ctx.clearRect(0,0,innerWidth,innerHeight);
  for (const s of dots) {
   const alpha = reduce.matches ? s.alpha : s.alpha * (.78 + .22 * Math.sin(time*.0005+s.phase));
   ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
   ctx.fillStyle=`rgba(220,230,245,${alpha})`; ctx.fill();
  }
 }
 function animate(t) {paint(t);frame=requestAnimationFrame(animate);}
 function start() {
  if(frame!==null) cancelAnimationFrame(frame); frame=null;
  if(reduce.matches || document.hidden) paint(0); else frame=requestAnimationFrame(animate);
 }
 function resize() {
  const dpr=Math.min(devicePixelRatio||1,2);
  canvas.width=innerWidth*dpr; canvas.height=innerHeight*dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  dots=Array.from({length:Math.min(230,Math.round(innerWidth*innerHeight/4500))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*.9+.25,alpha:Math.random()*.5+.15,phase:Math.random()*6.28}));
  paint(0);
 }
 addEventListener('resize',resize); reduce.addEventListener('change',start); document.addEventListener('visibilitychange',start);
 resize(); start();
})();
