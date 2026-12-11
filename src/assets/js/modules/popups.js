// Speaker pop-ups (/netwerk): .partners-pop-up_open shows its sibling .partners-slide_pop-up;
// any .partners-pop-up_close (or Escape) hides them all. Works for items added later (load more).
const OPEN = '.partners-pop-up_open';
const CLOSE = '.partners-pop-up_close';
const POPUP = '.partners-slide_pop-up';

// while a pop-up is open the fixed nav fades out (as in the original interaction)
const closeAll = () => {
  document.querySelectorAll(`${POPUP}.is-open`).forEach((p) => p.classList.remove('is-open'));
  document.documentElement.classList.remove('has-popup');
};

function activate(target) {
  const open = target.closest(OPEN);
  if (open) {
    const popup = open.parentElement.querySelector(POPUP);
    if (!popup) return true;
    popup.classList.add('is-open');
    document.documentElement.classList.add('has-popup');
    popup.querySelector(CLOSE)?.focus({ preventScroll: true });
    return true;
  }
  if (target.closest(CLOSE)) { closeAll(); return true; }
  return false;
}

export function initPopups() {
  if (!document.querySelector(OPEN)) return;
  document.addEventListener('click', (e) => activate(e.target));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
    else if ((e.key === 'Enter' || e.key === ' ') && activate(e.target)) e.preventDefault();
  });
}
