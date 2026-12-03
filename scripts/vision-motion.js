/* Scrub the Human vision dots against the section's viewport position. */
(()=> {
  const section = document.querySelector('#about');
  if (!section) return;
  const dots = [...section.querySelectorAll('.loonlab-dot-container > [class^="dot-pattern-"]')];
  if (!dots.length) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const style = document.createElement('style');
  style.textContent = '#about .loonlab-dot-container>[class^="dot-pattern-"]{transform:scale(var(--vision-dot-scale,.12))!important;opacity:var(--vision-dot-opacity,.12)!important;visibility:visible!important}';
  document.head.append(style);

  const clamp = value => Math.max(0, Math.min(1, value));
  const getProgress = () => {
    const rect = section.getBoundingClientRect();
    return clamp((innerHeight - rect.top + 120) / (innerHeight + rect.height));
  };
  let visible = false;
  let target = getProgress();
  let current = target;
  let raf = 0;
  let last = 0;

  function paint(progress) {
    for (const dot of dots) {
      const pattern = [...dot.classList].find(name => name.startsWith('dot-pattern-'));
      const index = Number(pattern?.slice(12)) - 1;
      if (!Number.isFinite(index)) continue;
      const phase = clamp((progress - index * 0.1) / 0.25);
      const eased = phase * phase * (3 - 2 * phase);
      const value = 0.12 + eased * 0.88;
      dot.style.setProperty('--vision-dot-scale', value);
      dot.style.setProperty('--vision-dot-opacity', value);
    }
  }

  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    last = 0;
  }

  function tick(now) {
    raf = 0;
    if (!visible || document.hidden || reducedMotion.matches) return;
    const dt = last ? Math.min(now - last, 60) : 16;
    last = now;
    current += (target - current) * (1 - Math.exp(-dt / 110));
    paint(current);
    if (Math.abs(target - current) > 0.001) raf = requestAnimationFrame(tick);
    else {
      current = target;
      paint(current);
      last = 0;
    }
  }

  function sync() {
    target = getProgress();
    if (reducedMotion.matches) {
      stop();
      current = 0.52;
      paint(current);
      return;
    }
    if (!visible || document.hidden) {
      stop();
      return;
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) {
      stop();
      return;
    }
    target = current = getProgress();
    paint(current);
  }).observe(section);
  addEventListener('scroll', sync, { passive: true });
  addEventListener('resize', sync, { passive: true });
  reducedMotion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  paint(reducedMotion.matches ? 0.52 : current);
})();
