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
})();
