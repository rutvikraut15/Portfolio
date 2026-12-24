(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#navigation');
  const closeMenu = () => {
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('open');
  };
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('open', open);
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
  });
  window.matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);

  const layers = [
    {caption:'A layered application architecture', nodes:['api']},
    {caption:'A client request passes through the API and service', nodes:['client','api','service']},
    {caption:'The service reads and writes persistent data', nodes:['service','data']}
  ];
  document.querySelectorAll('[data-layer]').forEach(button => {
    button.addEventListener('click', () => {
      const layer = layers[Number(button.dataset.layer)];
      document.querySelectorAll('[data-layer]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      document.querySelectorAll('.map-node').forEach(node => {
        node.classList.toggle('active-node', layer.nodes.some(name => node.classList.contains(name)));
      });
      document.querySelector('#system-caption').textContent = layer.caption;
    });
  });

  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
  let scheduled = false;
  const updateNavigation = () => {
    const marker = window.scrollY + Math.min(180, window.innerHeight * .25);
    let current = null;
    sections.forEach(section => {
      if (section.getBoundingClientRect().top + window.scrollY <= marker) current = section.id;
    });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) current = 'contact';
    links.forEach(link => {
      if (link.hash === '#' + current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scheduled = false;
  };
  window.addEventListener('scroll', () => {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(updateNavigation);
    }
  }, {passive:true});
  window.addEventListener('resize', updateNavigation);
  updateNavigation();
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('entered');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.08});
    document.querySelectorAll('.project, .skill-card').forEach(card => observer.observe(card));
  }
})();
