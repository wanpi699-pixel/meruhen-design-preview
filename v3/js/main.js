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
  if (!video) return;

  const VER = '3';
  const srcSp = 'videos/hero-sp.mp4?v=' + VER;
  const srcPc = 'videos/hero-pc.mp4?v=' + VER;
  const desktop = window.matchMedia('(min-width: 760px)');
  let retryBound = false;

  function desiredSrc() {
    return desktop.matches ? srcPc : srcSp;
  }

  function desiredFile() {
    return desktop.matches ? 'hero-pc.mp4' : 'hero-sp.mp4';
  }

  function ensureMuted() {
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute('muted', '');
    video.playsInline = true;
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.autoplay = true;
    video.loop = true;
    video.setAttribute('autoplay', '');
    video.setAttribute('loop', '');
  }

  function hasDesiredSrc() {
    const cur = video.currentSrc || video.getAttribute('src') || '';
    return cur.indexOf(desiredFile()) !== -1;
  }

  function applySrcIfNeeded() {
    if (hasDesiredSrc()) return false;
    ensureMuted();
    video.src = desiredSrc();
    video.load();
    return true;
  }

  function tryPlay() {
    ensureMuted();
    const p = video.play();
    if (p && typeof p.then === 'function') {
      return p.catch(function () { return false; });
    }
    return Promise.resolve(!video.paused);
  }

  function bindRetry() {
    if (retryBound) return;
    retryBound = true;
    const retry = function () {
      ensureMuted();
      const p = video.play();
      if (p && typeof p.then === 'function') {
        p.then(function () {
          document.removeEventListener('touchstart', retry);
          document.removeEventListener('click', retry);
          document.removeEventListener('scroll', retry);
        }).catch(function () {});
      }
    };
    document.addEventListener('touchstart', retry, { passive: true });
    document.addEventListener('click', retry);
    document.addEventListener('scroll', retry, { passive: true });
  }

  ensureMuted();
  applySrcIfNeeded();
  ensureMuted();
  tryPlay().then(function () {
    if (video.paused) bindRetry();
  });

  video.addEventListener('canplay', function () {
    if (video.paused) tryPlay().then(function () {
      if (video.paused) bindRetry();
    });
  });

  if (typeof desktop.addEventListener === 'function') {
    desktop.addEventListener('change', function () {
      applySrcIfNeeded();
      ensureMuted();
      tryPlay().then(function () {
        if (video.paused) bindRetry();
      });
    });
  }
})();
