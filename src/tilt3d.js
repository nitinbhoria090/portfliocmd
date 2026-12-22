import './three-d.css';

// Cards tilt in 3D towards the mouse
const cards = '.skill-card,.project-card,.about-lead,.timeline-card,.contact-panel,.code-card,.terminal-shell';

if (matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover)').matches) {
  let active = null;

  const reset = () => {
    if (active) active.style.transform = '';
    active = null;
  };

  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest?.(cards);
    if (card !== active) reset();
    if (!card) return;
    active = card;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(700px) rotateX(${-y * 18}deg) rotateY(${x * 18}deg) scale(1.04)`;
  });

  document.documentElement.addEventListener('pointerleave', reset);
}