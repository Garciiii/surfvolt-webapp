import { APP } from './config.js';

let toastTimer = null;

export function toast(msg) {
  const el = document.getElementById('toastEl');
  if (!el) return;
  document.getElementById('toastMsg').textContent = msg;
  el.classList.add('sh');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('sh'), APP.toastDuration);
}

export function initCursor() {
  const dot = document.getElementById('cd');
  const ring = document.getElementById('cr');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = `${mx}px`;
    dot.style.top = `${my}px`;
  });
  document.addEventListener('mousedown', () => dot.classList.add('ck'));
  document.addEventListener('mouseup', () => dot.classList.remove('ck'));

  const animateRing = () => {
    rx += (mx - rx) * 0.13;
    ry += (my - ry) * 0.13;
    ring.style.left = `${rx}px`;
    ring.style.top = `${ry}px`;
    requestAnimationFrame(animateRing);
  };
  animateRing();

  refreshCursorTargets();
}

export function refreshCursorTargets() {
  const ring = document.getElementById('cr');
  if (!ring) return;
  document.querySelectorAll('button,a,.pc,.bc,.ac,.team-card,.ci,.tc').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('h'));
    el.addEventListener('mouseleave', () => ring.classList.remove('h'));
  });
}

export function revealAll() {
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vi'); }),
    { threshold: APP.revealThreshold },
  );
  document.querySelectorAll('.rv:not(.vi)').forEach(el => observer.observe(el));
}

export function initNavbarScroll() {
  window.addEventListener('scroll', () => {
    document.getElementById('navbar')?.classList.toggle('sc', scrollY > APP.navScrollOffset);
  });
}

export function initOceanScene() {
  spawnStars();
  spawnFoam();
}

function spawnStars() {
  const container = document.getElementById('stars');
  if (!container) return;

  for (let i = 0; i < APP.starCount; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 2 + 0.5;
    Object.assign(star.style, {
      width: `${size}px`,
      height: `${size}px`,
      top: `${Math.random() * 65}%`,
      left: `${Math.random() * 100}%`,
      '--d': `${Math.random() * 3 + 2}s`,
      '--delay': `${Math.random() * 4}s`,
      '--min': '.1',
      '--max': (Math.random() * 0.7 + 0.3).toFixed(2),
    });
    container.appendChild(star);
  }
}

function spawnFoam() {
  const container = document.getElementById('foamParticles');
  if (!container) return;

  for (let i = 0; i < APP.foamCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'foam';
    const size = Math.random() * 6 + 2;
    Object.assign(particle.style, {
      width: `${size}px`,
      height: `${size}px`,
      bottom: `${28 + Math.random() * 16}%`,
      left: `${Math.random() * 100}%`,
      '--fd': `${Math.random() * 2 + 1.5}s`,
      '--fdelay': `${Math.random() * 3}s`,
    });
    container.appendChild(particle);
  }
}
