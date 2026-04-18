let onPageChangeCallback = null;

export function goPage(name) {
  document.querySelectorAll('.pg').forEach(p => p.classList.remove('on'));
  document.getElementById(`pg-${name}`)?.classList.add('on');

  document.querySelectorAll('.nav-a').forEach(l => l.classList.remove('on'));
  document.querySelectorAll(`.nav-a[data-page="${name}"]`).forEach(l => l.classList.add('on'));

  window.scrollTo({ top: 0, behavior: 'smooth' });
  onPageChangeCallback?.(name);
}

export function toggleMobileMenu() {
  document.getElementById('mob')?.classList.toggle('op');
  document.getElementById('hbg')?.classList.toggle('op');
}

export function initNavigation(onPageChange) {
  onPageChangeCallback = onPageChange;

  document.querySelectorAll('[data-page]').forEach(btn => {
    btn.addEventListener('click', () => {
      const closeMob = btn.dataset.closeMob === 'true';
      goPage(btn.dataset.page);
      if (closeMob) toggleMobileMenu();
    });
  });

  document.getElementById('hbg')?.addEventListener('click', toggleMobileMenu);
}
