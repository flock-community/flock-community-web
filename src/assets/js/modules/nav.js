// Navigation: menu button toggles the slide-in menu.
// .is-open renders the menu, .is-visible drives the open transitions (see nav.css).
export function initNav(root = document) {
  const nav = root.querySelector('[data-nav]');
  if (!nav) return;
  const toggle = nav.querySelector('[data-nav-toggle]');
  const menu = nav.querySelector('.nav-menu');
  let closeTimer;

  const isOpen = () => nav.classList.contains('is-visible');

  function open() {
    clearTimeout(closeTimer);
    nav.classList.add('is-open');
    void nav.offsetWidth; // start the slide-in transition from the closed position
    nav.classList.add('is-visible');
    toggle.setAttribute('aria-expanded', 'true');
  }

  function close() {
    nav.classList.remove('is-visible');
    toggle.setAttribute('aria-expanded', 'false');
    closeTimer = setTimeout(() => nav.classList.remove('is-open'), 400);
  }

  toggle.addEventListener('click', () => (isOpen() ? close() : open()));
  toggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle.click(); }
  });
  nav.querySelector('[data-nav-close]')?.addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) close(); });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
}
