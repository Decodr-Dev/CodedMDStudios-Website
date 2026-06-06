/* CodedMD — shared interactions & motion */
(function(){
  /* ---- Sticky nav scrolled state ---- */
  const nav = document.querySelector('.nav');
  if(nav){
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive:true});

    /* mobile menu toggle */
    const btn = nav.querySelector('.menu-btn');
    if(btn){
      btn.addEventListener('click', () => nav.classList.toggle('open'));
      nav.querySelectorAll('.nav-links a').forEach(a =>
        a.addEventListener('click', () => nav.classList.remove('open')));
    }
  }

  /* ---- Reveal on scroll (rAF + rect; robust everywhere) ---- */
  const reveals = Array.from(document.querySelectorAll('.reveal, .draw-wrap'));
  let ticking = false;
  function checkReveals(){
    ticking = false;
    const vh = window.innerHeight || document.documentElement.clientHeight;
    for(let i = reveals.length - 1; i >= 0; i--){
      const el = reveals[i];
      const top = el.getBoundingClientRect().top;
      if(top < vh * 0.92){
        el.classList.add('in');
        reveals.splice(i, 1);
      }
    }
  }
  function onScrollReveal(){ if(!ticking){ ticking = true; requestAnimationFrame(checkReveals); } }
  window.addEventListener('scroll', onScrollReveal, {passive:true});
  window.addEventListener('resize', onScrollReveal, {passive:true});
  window.addEventListener('load', checkReveals);
  checkReveals();
  /* failsafe: never leave content hidden */
  setTimeout(() => reveals.forEach(el => el.classList.add('in')), 2500);

  /* ---- Word cycler (hero) ---- */
  document.querySelectorAll('.cycler').forEach(c => {
    const words = c.querySelectorAll('span');
    if(words.length < 2) return;
    let i = 0; words[0].classList.add('on');
    setInterval(() => {
      words[i].classList.remove('on');
      i = (i+1) % words.length;
      words[i].classList.add('on');
    }, 2200);
  });

  /* ---- Animated count-up bars (rect-triggered) ---- */
  const bars = Array.from(document.querySelectorAll('[data-val]'));
  function animateBar(el){
    const target = +el.dataset.val || 0;
    const num = el.querySelector('.bar-num');
    const fill = el.querySelector('.bar-fill');
    /* If the page isn't visibly rendering, snap to final so nothing reads 0% */
    if(document.hidden){
      if(num) num.textContent = target + '%';
      if(fill) fill.style.width = target + '%';
      return;
    }
    let cur = 0;
    const step = () => {
      cur += Math.max(1, Math.round((target-cur)/6));
      if(cur >= target) cur = target;
      if(num) num.textContent = cur + '%';
      if(fill) fill.style.width = cur + '%';
      if(cur < target) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function checkBars(){
    const vh = window.innerHeight || document.documentElement.clientHeight;
    for(let i = bars.length - 1; i >= 0; i--){
      if(bars[i].getBoundingClientRect().top < vh * 0.85){
        animateBar(bars[i]); bars.splice(i, 1);
      }
    }
  }
  window.addEventListener('scroll', checkBars, {passive:true});
  window.addEventListener('load', checkBars);
  checkBars();

  /* ---- Magnetic-ish tilt on .tilt cards ---- */
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.querySelectorAll('.tilt').forEach(el => {
      el.addEventListener('mousemove', (ev) => {
        const r = el.getBoundingClientRect();
        const x = (ev.clientX - r.left)/r.width - .5;
        const y = (ev.clientY - r.top)/r.height - .5;
        el.style.transform = `perspective(700px) rotateY(${x*5}deg) rotateX(${-y*5}deg) translateY(-4px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* ---- Fake form submit -> friendly confirmation ---- */
  document.querySelectorAll('form[data-fake]').forEach(f => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const note = f.querySelector('.form-note');
      const btn = f.querySelector('button[type=submit], .btn');
      if(btn){ btn.textContent = f.dataset.done || 'Got it ✦'; btn.disabled = true; btn.style.opacity = .9; }
      if(note){ note.hidden = false; }
      f.querySelectorAll('input,textarea').forEach(i => { i.value=''; });
    });
  });
})();
