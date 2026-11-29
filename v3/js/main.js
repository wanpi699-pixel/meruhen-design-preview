(function () {
  const btn = document.getElementById('menuBtn');
  const drawer = document.getElementById('drawer');
  if (btn && drawer) {
    const close = () => {
      drawer.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('drawer-open');
    };
    btn.addEventListener('click', () => {
      const open = drawer.hidden;
      drawer.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('drawer-open', open);
    });
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
  }

  const form = document.getElementById('contactForm');
  const msg = document.getElementById('formMsg');
  if (form && msg) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      msg.classList.add('show');
    });
  }

  const video = document.getElementById('heroVideo');
  if (video) {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 760px)');
    const applyHero = () => {
      if (reduce.matches) {
        video.pause();
        video.removeAttribute('autoplay');
        video.setAttribute('hidden', '');
        return;
      }
      video.removeAttribute('hidden');
      const want = desktop.matches ? 'videos/hero-pc.mp4' : 'videos/hero-sp.mp4';
      const name = want.split('/').pop();
      const current = (video.currentSrc || video.src || '').split('?')[0];
      if (!current.endsWith(name) && (current || name !== 'hero-sp.mp4')) {
        video.src = want;
        video.load();
      }
      const play = () => video.play().catch(function () {});
      if (video.readyState >= 2) play();
      else video.addEventListener('canplay', play, { once: true });
    };
    applyHero();
    if (typeof desktop.addEventListener === 'function') {
      desktop.addEventListener('change', applyHero);
      reduce.addEventListener('change', applyHero);
    }
  }

})();
