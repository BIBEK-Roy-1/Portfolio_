const portrait = document.querySelector('.portrait');
const hover = matchMedia('(hover: hover) and (pointer: fine)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

portrait.addEventListener('pointermove', event => {
  if (!hover.matches || event.pointerType !== 'mouse') return;
  const rect = portrait.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width;
  const y = (event.clientY - rect.top) / rect.height;
  portrait.style.setProperty('--spot-x', x * 100 + '%');
  portrait.style.setProperty('--spot-y', y * 100 + '%');
  if (!reducedMotion.matches) {
    portrait.style.setProperty('--tilt-x', (0.5 - y) * 12 + 'deg');
    portrait.style.setProperty('--tilt-y', (x - 0.5) * 14 + 'deg');
  }
});
