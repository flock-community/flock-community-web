// Scroll reveal ("Animate In" interactions): adds .is-in once an element enters the
// viewport; motion.css does the animation. Each element animates once.
const SELECTOR = '.animate-in, .animate';

export function initReveal() {
  const elements = document.querySelectorAll(SELECTOR);
  if (!elements.length) return;
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    }
  });
  elements.forEach((el) => observer.observe(el));
}
