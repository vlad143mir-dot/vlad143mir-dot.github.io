'use strict';
// One scroll-linked scene with the owner's real project assets. Native scroll is untouched.
const scene = document.querySelector('.portrait-scene');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (scene && !reducedMotion.matches) {
  let queued = false;
  const render = () => {
    queued = false;
    if (reducedMotion.matches) {
      scene.style.removeProperty('--spread-x');
      scene.style.removeProperty('--spread-y');
      scene.style.removeProperty('--spread-r');
      scene.style.removeProperty('--portrait-y');
      return;
    }
    const rect = scene.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (window.innerHeight * .74 - rect.top) / (window.innerHeight * .7)));
    scene.style.setProperty('--spread-x', (progress * 52).toFixed(2) + 'px');
    scene.style.setProperty('--spread-y', (18 - progress * 35).toFixed(2) + 'px');
    scene.style.setProperty('--spread-r', (progress * 3).toFixed(2) + 'deg');
    scene.style.setProperty('--portrait-y', (progress * -12).toFixed(2) + 'px');
  };
  const schedule = () => {
    if (!queued) { queued = true; requestAnimationFrame(render); }
  };
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  addEventListener('load', render);
  reducedMotion.addEventListener('change', render);
  render();
}
