import { BOARDS, APP } from './config.js';
import { toast } from './ui.js';
import { boardSVG } from './shop.js';

const state = {
  items: [],
  count: 0,
  busy: {},
};

export function addToCart(boardId) {
  if (state.busy[boardId]) return;
  state.busy[boardId] = true;

  const board = BOARDS.find(b => b.id === boardId);
  if (!board) return;

  const btn = document.getElementById(`ba-${boardId}`);
  const lbl = document.getElementById(`bl-${boardId}`);
  const rr1 = document.getElementById(`rr1-${boardId}`);
  const rr2 = document.getElementById(`rr2-${boardId}`);
  const boardEl = document.getElementById(`bs-${boardId}`);
  const cartBtn = document.getElementById('cartBtn');

  animateButton(btn);
  animateRipple(rr1, rr2);

  setTimeout(() => flyBoard(boardEl, cartBtn, board.accent), 190);

  setTimeout(() => {
    pushItem(board);
    updateBadge();
    btn?.classList.add('ok');
    if (lbl) lbl.textContent = '✓';
    toast(`${board.name} ${board.sub} added!`);
    updateCheckout();
  }, 860);

  setTimeout(() => {
    btn?.classList.remove('ok');
    if (lbl) lbl.textContent = 'Add';
    if (btn) btn.disabled = false;
    [rr1, rr2].forEach(r => r?.classList.remove('go'));
    state.busy[boardId] = false;
  }, APP.cartResetDelay);
}

export function placeOrder() {
  if (!state.items.length) {
    toast('Add boards to your cart first!');
    return;
  }

  const btn = document.getElementById('ckBtn');
  if (btn) {
    btn.textContent = '✓  Order Confirmed!';
    btn.style.background = 'linear-gradient(135deg,#00a080,#007060)';
  }

  state.items = [];
  state.count = 0;
  document.getElementById('badge')?.classList.remove('vis');
  const track = document.getElementById('btrack');
  if (track) track.style.transform = 'translateY(0)';

  updateCheckout();
  toast('Order placed! Your board ships within 48h.');

  setTimeout(() => {
    if (btn) {
      btn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Place Order — <span id="ckBtnAmt">€0.00</span>`;
      btn.style.background = '';
    }
  }, 3500);
}

export function updateCheckout() {
  const total = state.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const fmt = v => `€${v.toLocaleString('en', { minimumFractionDigits: 2 })}`;

  const totalEl = document.getElementById('ckTotal');
  const btnAmt = document.getElementById('ckBtnAmt');
  if (totalEl) totalEl.textContent = fmt(total);
  if (btnAmt) btnAmt.textContent = fmt(total);

  const oi = document.getElementById('orderItems');
  if (!oi) return;

  if (!state.items.length) {
    oi.innerHTML = `<div style="text-align:center;padding:32px 0;color:var(--muted);font-size:13px">
      Cart is empty.<br>
      <button data-page="shop" style="color:var(--teal);background:none;border:none;margin-top:8px;font-size:13px;text-decoration:underline">
        Add some boards →
      </button>
    </div>`;
    return;
  }

  oi.innerHTML = state.items.map(b => `
    <div class="oi">
      <div class="oi-img">${boardSVG(b.gradient, b.accent, 36, 52, `ck${b.id}`)}</div>
      <div style="flex:1"><div class="oi-n">${b.name} ${b.sub}</div><div class="oi-s">${b.cat} × ${b.qty}</div></div>
      <div class="oi-p">${fmt(b.price * b.qty)}</div>
    </div>`).join('');
}

function updateBadge() {
  const badge = document.getElementById('badge');
  const track = document.getElementById('btrack');
  if (!badge || !track) return;

  badge.classList.add('vis');
  const n = Math.min(state.count, APP.cartMaxDisplay);
  track.style.transform = `translateY(${-n * 18}px)`;

  const cartBtn = document.getElementById('cartBtn');
  if (cartBtn) {
    cartBtn.style.boxShadow = '0 0 0 3px rgba(0,207,255,.4),0 0 14px rgba(0,207,255,.26)';
    cartBtn.style.transition = 'box-shadow .08s';
    setTimeout(() => { cartBtn.style.boxShadow = ''; }, 700);
  }
}

function flyBoard(src, target, accent) {
  if (!src || !target) return;

  const sr = src.getBoundingClientRect();
  const tr = target.getBoundingClientRect();
  const W = 52, H = 88;

  const el = document.createElement('div');
  el.className = 'flyb';
  Object.assign(el.style, {
    position: 'fixed',
    left: `${sr.left + sr.width / 2 - W / 2}px`,
    top: `${sr.top + sr.height / 2 - H / 2}px`,
    width: `${W}px`,
    height: `${H}px`,
  });

  el.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 160 280" fill="none">
    <defs>
      <linearGradient id="flt" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#b8d8ec"/>
        <stop offset="100%" stop-color="#4888a8"/>
      </linearGradient>
    </defs>
    <path d="M100 28 Q118 82 116 200 Q112 248 88 264 L84 264 Q110 248 114 200 Q116 82 98 28 Z" fill="#001828" opacity=".94"/>
    <path d="M80 8 Q100 14 112 60 Q122 120 118 190 Q114 240 80 268 Q46 240 42 190 Q38 120 48 60 Q60 14 80 8 Z" fill="url(#flt)"/>
    <path d="M112 60 Q122 120 118 190 Q115 225 103 248 Q114 225 116 190 Q120 120 110 60 Z" fill="${accent}" opacity=".72"/>
    <path d="M76 252 Q74 262 72 268 Q78 265 80 268 L80 252 Z" fill="${accent}" opacity=".95"/>
  </svg>`;

  document.body.appendChild(el);
  src.style.opacity = '.15';
  src.style.transition = 'opacity .18s';

  const sx = sr.left + sr.width / 2 - W / 2;
  const sy = sr.top + sr.height / 2 - H / 2;
  const dx = tr.left + tr.width / 2 - W / 2 - sx;
  const dy = tr.top + tr.height / 2 - H / 2 - sy;
  const arc = Math.min(Math.hypot(dx, dy) * 0.52, 210);
  const t0 = performance.now();

  const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = now => {
    const t = Math.min((now - t0) / APP.flyDuration, 1);
    const e = easeInOut(t);
    el.style.left = `${sx + dx * e}px`;
    el.style.top = `${sy + dy * e - arc * Math.sin(Math.PI * t)}px`;
    el.style.transform = `rotate(${t * -360}deg) scale(${1 - t * 0.7})`;
    el.style.opacity = t > 0.68 ? String(1 - (t - 0.68) / 0.32) : '1';

    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      el.remove();
      src.style.opacity = '1';
      src.style.transition = 'opacity .38s cubic-bezier(.34,1.56,.64,1)';
      const cb = document.getElementById('cartBtn');
      if (cb) {
        cb.classList.remove('jig');
        void cb.offsetWidth;
        cb.classList.add('jig');
        setTimeout(() => cb.classList.remove('jig'), APP.cartJigDelay);
      }
    }
  };
  requestAnimationFrame(step);
}

function animateButton(btn) {
  if (!btn) return;
  btn.disabled = true;
  btn.style.transform = 'scale(.91)';
  setTimeout(() => { btn.style.transform = ''; }, 110);
}

function animateRipple(rr1, rr2) {
  [rr1, rr2].forEach(r => { if (r) r.style.animation = 'none'; });
  if (rr1) { void rr1.offsetWidth; rr1.classList.add('go'); }
  setTimeout(() => {
    if (rr2) { void rr2.offsetWidth; rr2.classList.add('go'); }
  }, 145);
}

function pushItem(board) {
  const existing = state.items.find(i => i.id === board.id);
  if (existing) existing.qty++;
  else state.items.push({ ...board, qty: 1 });
  state.count++;
}
