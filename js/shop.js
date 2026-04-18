import { BOARDS, TESTIMONIALS, MARQUEE_ITEMS } from './config.js';
import { revealAll, refreshCursorTargets } from './ui.js';

let currentFilter = 'all';
let addToCartHandler = null;

export function buildMarquee(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
    .map(t => `<div class="mqi"><div class="d"></div>${t}</div>`)
    .join('');
}

export function buildTestimonials(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = TESTIMONIALS.map(t => `
    <div class="tc">
      <div class="ts">${'★'.repeat(t.stars).split('').map(s => `<span>${s}</span>`).join('')}</div>
      <div class="tq">"</div>
      <p class="tt">${t.text}</p>
      <div class="ta">
        <div class="tav">${t.initials}</div>
        <div><div class="tn">${t.name}</div><div class="tl">${t.location}</div></div>
      </div>
    </div>`).join('');
}

export function boardSVG(gradient, accent, w = 88, h = 154, id = '') {
  const uid = id || Math.random().toString(36).slice(2);
  return `<svg width="${w}" height="${h}" viewBox="0 0 160 280" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="rb${uid}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${accent}" stop-opacity=".85"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity=".4"/>
      </linearGradient>
      <linearGradient id="sb${uid}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0"/>
        <stop offset="50%" stop-color="${accent}" stop-opacity=".58"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <ellipse cx="82" cy="274" rx="26" ry="5" fill="rgba(0,0,0,.3)"/>
    <path d="M100 28 Q118 82 116 200 Q112 248 88 264 L84 264 Q110 248 114 200 Q116 82 98 28 Z" fill="#001828" opacity=".92"/>
    <path d="M80 8 Q100 14 112 60 Q122 120 118 190 Q114 240 80 268 Q46 240 42 190 Q38 120 48 60 Q60 14 80 8 Z" fill="url(#${gradient})"/>
    <path d="M80 14 Q94 20 103 58 Q110 110 108 180 L80 250 Q78 228 75 180 Q74 110 74 58 Z" fill="white" opacity=".14"/>
    <path d="M112 60 Q122 120 118 190 Q115 225 103 248 Q114 225 116 190 Q120 120 110 60 Z" fill="url(#rb${uid})" opacity=".7"/>
    <rect x="52" y="88" width="52" height="2" rx="1" fill="url(#sb${uid})" opacity=".75"/>
    <rect x="52" y="96" width="52" height="1.2" rx=".6" fill="url(#sb${uid})" opacity=".38"/>
    <path d="M76 252 Q74 262 72 268 Q78 265 80 268 L80 252 Z" fill="url(#fT)" opacity=".92"/>
    <path d="M80 252 L80 268 Q82 265 84 268 Q82 262 82 252 Z" fill="url(#fT)" opacity=".55"/>
    <ellipse cx="80" cy="11" rx="5" ry="3" fill="white" opacity=".33"/>
  </svg>`;
}

export function filterBoards(cat) {
  currentFilter = cat;
  document.querySelectorAll('.f-tab').forEach(b => b.classList.remove('on'));
  document.querySelector(`.f-tab[data-cat="${cat}"]`)?.classList.add('on');
  renderCards();
}

export function renderCards(onAddToCart) {
  if (onAddToCart) addToCartHandler = onAddToCart;

  const grid = document.getElementById('prodGrid');
  if (!grid) return;

  const filtered = currentFilter === 'all'
    ? BOARDS
    : BOARDS.filter(b => b.cat === currentFilter);

  const countLabel = document.getElementById('countLabel');
  if (countLabel) countLabel.textContent = `${filtered.length} boards`;

  grid.innerHTML = filtered.map((b, i) => `
    <div class="pc rv${i < 3 ? ` d${i}` : ''}" id="pc-${b.id}" style="--board-hover:translateY(-7px) scale(1.06)">
      <div class="pc-hl" id="hl-${b.id}"></div>
      <div class="pc-img">
        <div class="pc-img-bg"></div>
        <div class="pc-img-lines"></div>
        <div class="pc-board" id="bs-${b.id}" style="transform:rotate(-8deg)">${boardSVG(b.gradient, b.accent, 88, 154, `c${b.id}`)}</div>
      </div>
      <span class="pc-badge b-${b.badge.toLowerCase()}">${b.badge}</span>
      <button class="pc-wish" id="w-${b.id}" aria-label="Wishlist">
        <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
      </button>
      <div class="pc-body">
        <div class="pc-cat">${b.cat}</div>
        <div class="pc-name">${b.name} <em>${b.sub}</em></div>
        <div class="pc-specs">${b.specs.map(s => `<span class="pc-spec">${s}</span>`).join('')}</div>
        <div class="pc-foot">
          <div class="pc-price">
            <div class="price-m">€${b.price.toLocaleString()}</div>
            ${b.oldPrice ? `<div class="price-o">€${b.oldPrice.toLocaleString()}</div>` : ''}
          </div>
          <button class="btn-add" id="ba-${b.id}">
            <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none">
              <div class="rr" id="rr1-${b.id}"></div>
              <div class="rr" id="rr2-${b.id}"></div>
            </div>
            <svg class="bi" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            <span class="bl" id="bl-${b.id}">Add</span>
          </button>
        </div>
      </div>
    </div>`).join('');

  initCardTilt(filtered);
  initCardEvents(filtered);
  refreshCursorTargets();
  setTimeout(revealAll, 60);
}

function initCardTilt(boards) {
  boards.forEach(b => {
    const card = document.getElementById(`pc-${b.id}`);
    const hl = document.getElementById(`hl-${b.id}`);
    const bsvg = document.getElementById(`bs-${b.id}`);
    if (!card) return;

    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(1100px) rotateY(${x * 11}deg) rotateX(${-y * 9}deg) scale(1.02)`;
      bsvg.style.transform = `rotate(${-8 + x * 4}deg) translateY(${y * -5}px)`;
      if (hl) hl.style.background = `radial-gradient(circle at ${(x + 0.5) * 100}% ${(y + 0.5) * 100}%,rgba(255,255,255,.07) 0%,transparent 55%)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1100px)';
      bsvg.style.transform = 'rotate(-8deg)';
      if (hl) hl.style.background = '';
    });
  });
}

function initCardEvents(boards) {
  boards.forEach(b => {
    document.getElementById(`ba-${b.id}`)?.addEventListener('click', () => {
      addToCartHandler?.(b.id);
    });
    document.getElementById(`w-${b.id}`)?.addEventListener('click', () => {
      document.getElementById(`w-${b.id}`)?.classList.toggle('on');
    });
  });
}
