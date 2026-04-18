import { SHIPPING_COUNTRIES, SHIPPING_CITIES } from './config.js';
import { initNavigation, goPage } from './navigation.js';
import { buildMarquee, buildTestimonials, renderCards, filterBoards } from './shop.js';
import { addToCart, updateCheckout, placeOrder } from './cart.js';
import { initCursor, revealAll, initNavbarScroll, initOceanScene, toast } from './ui.js';

function init() {
  initCursor();
  initNavbarScroll();
  initOceanScene();

  buildMarquee('mq1');
  buildTestimonials('tests1');
  buildTestimonials('tests2');

  populateSelect('countrySelect', SHIPPING_COUNTRIES);
  populateSelect('citySelect', SHIPPING_CITIES);

  renderCards(addToCart);

  initNavigation(page => {
    if (page === 'checkout') updateCheckout();
    setTimeout(revealAll, 80);
  });

  initFilterTabs();

  document.getElementById('ckBtn')?.addEventListener('click', placeOrder);
  document.getElementById('btnLogin')?.addEventListener('click', () => toast('Login coming soon!'));
  document.getElementById('contactSubmit')?.addEventListener('click', () => toast("Message sent! We'll get back to you within 24h."));
  document.querySelectorAll('.cta-s').forEach(btn => {
    btn.addEventListener('click', () => toast('Thanks for subscribing! Catch the next swell.'));
  });

  revealAll();
}

function populateSelect(id, options) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = '<option>Choose...</option>' +
    options.map(o => `<option>${o}</option>`).join('');
}

function initFilterTabs() {
  document.querySelectorAll('.f-tab').forEach(tab => {
    tab.addEventListener('click', () => filterBoards(tab.dataset.cat));
  });
}

document.addEventListener('DOMContentLoaded', init);
