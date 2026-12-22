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

// 3D particle space
if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:30;mix-blend-mode:screen;opacity:.7';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const resize = () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
  };
  resize();
  addEventListener('resize', resize);

  const newStar = (z = Math.random()) => ({ x: Math.random() - 0.5, y: Math.random() - 0.5, z });
  const stars = Array.from({ length: 180 }, () => newStar());

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach((s, i) => {
      s.z -= 0.003;
      if (s.z <= 0.05) stars[i] = newStar(1);
      const x = canvas.width / 2 + (s.x / s.z) * canvas.width * 0.5;
      const y = canvas.height / 2 + (s.y / s.z) * canvas.height * 0.5;
      ctx.fillStyle = i % 2 ? '#65e5ee' : '#a78bfa';
      ctx.beginPath();
      ctx.arc(x, y, (1 - s.z) * 2.5, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  };
  draw();
}