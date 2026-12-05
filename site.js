'use strict';
// Content remains visible. Motion never controls document scrolling.
const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  document.documentElement.style.setProperty('--scroll-progress', max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
};
let scheduled = false;
addEventListener('scroll', () => {
  if (!scheduled) {
    scheduled = true;
    requestAnimationFrame(() => { updateProgress(); scheduled = false; });
  }
}, { passive: true });
addEventListener('resize', updateProgress, { passive: true });
addEventListener('load', updateProgress);
document.querySelectorAll('details').forEach(item => item.addEventListener('toggle', updateProgress));
updateProgress();
const box = document.querySelector('.lightbox');
if (box) {
  let trigger;
  document.querySelectorAll('[data-image]').forEach(button => {
    button.addEventListener('click', () => {
      trigger = button;
      const image = box.querySelector('img');
      image.src = button.dataset.image;
      image.alt = button.dataset.caption;
      box.querySelector('p').textContent = button.dataset.caption;
      box.showModal();
      document.body.style.overflow = 'hidden';
    });
  });
  box.querySelector('[data-close]').addEventListener('click', () => box.close());
  box.addEventListener('click', event => {
    if (event.target !== box) return;
    const r = box.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) box.close();
  });
  box.addEventListener('close', () => {
    document.body.style.overflow = '';
    trigger?.focus({ preventScroll: true });
  });
}
