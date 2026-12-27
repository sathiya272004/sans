const menuBtn=document.getElementById('menuBtn'),navLinks=document.getElementById('navLinks');menuBtn.addEventListener('click',()=>navLinks.classList.toggle('show'));document.querySelectorAll('.nav-links a').forEach(link=>link.addEventListener('click',()=>navLinks.classList.remove('show')));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('active')}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const canvas=document.getElementById('stars'),ctx=canvas.getContext('2d');let stars=[];function resizeCanvas(){canvas.width=window.innerWidth;canvas.height=window.innerHeight;stars=Array.from({length:100},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,size:Math.random()*1.5+.3,opacity:Math.random(),speed:Math.random()*.004+.001}))}function animateStars(){ctx.clearRect(0,0,canvas.width,canvas.height);stars.forEach(star=>{star.opacity+=star.speed;if(star.opacity>1||star.opacity<.15)star.speed*=-1;ctx.beginPath();ctx.arc(star.x,star.y,star.size,0,Math.PI*2);ctx.fillStyle=`rgba(215,181,109,${star.opacity})`;ctx.fill()});requestAnimationFrame(animateStars)}window.addEventListener('resize',resizeCanvas);resizeCanvas();animateStars();
// Continuous scroll-linked timeline bar for the Process section
(function () {
  const grid = document.querySelector('.process-grid');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll('.process-card'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || cards.length === 0) return;

  grid.classList.add('has-scroll-progress');
  let ticking = false;

  function updateProcessScroll() {
    const vh = window.innerHeight;
    const rect = grid.getBoundingClientRect();

    // Starts drawing when grid enters lower viewport, finishes comfortably in view
    const start = vh * 0.88;
    const end = vh * 0.34;
    const raw = (start - rect.top) / (start - end);
    const progress = Math.max(0, Math.min(1, raw));

    grid.style.setProperty('--scroll-progress', progress.toFixed(3));

    cards.forEach((card, index) => {
      const threshold = index * 0.2 + 0.04;
      card.classList.toggle('is-step-lit', progress >= threshold);
    });

    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateProcessScroll);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateProcessScroll();
})();