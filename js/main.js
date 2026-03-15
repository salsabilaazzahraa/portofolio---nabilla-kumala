/* ════════════════════════════════════════════
   NABILLA KUMALA PUTRI — Portfolio JS v2
   ════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── PROGRESS BAR ──
  const bar = document.getElementById('progressBar');
  window.addEventListener('scroll', () => {
    const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    if (bar) bar.style.transform = `scaleX(${pct})`;
  });

  // ── MOBILE NAV ──
  const mobToggle = document.getElementById('mobToggle');
  const mobMenu   = document.getElementById('mobMenu');
  mobToggle?.addEventListener('click', () => mobMenu?.classList.toggle('open'));
  mobMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobMenu.classList.remove('open')));

  // ── ACTIVE SIDENAV LINK ──
  const sections = document.querySelectorAll('section[id]');
  function updateActive() {
    const y = window.scrollY;
    sections.forEach(s => {
      const top = s.offsetTop - 100;
      const bot = top + s.offsetHeight;
      const lnk = document.querySelector(`.sn-link[href="#${s.id}"]`);
      if (lnk) lnk.classList.toggle('active', y >= top && y < bot);
    });
  }
  window.addEventListener('scroll', updateActive);

  // ── SCROLL REVEAL ──
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('vis');
      // animate skill bars
      entry.target.querySelectorAll('.sbar-fill').forEach(fill => {
        const w = getComputedStyle(fill).getPropertyValue('--w').trim();
        fill.style.width = '0';
        requestAnimationFrame(() => setTimeout(() => { fill.style.width = w; }, 80));
      });
      revealObs.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('[data-r]').forEach(el => revealObs.observe(el));

  // ── SMOOTH SCROLL ──
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (!t) return;
      e.preventDefault();
      const offset = document.querySelector('.topbar')?.offsetHeight || 0;
      window.scrollTo({ top: t.offsetTop - offset, behavior: 'smooth' });
    });
  });

});
