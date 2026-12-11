// Looping carousel (replaces Swiper 8 with loop + slidesPerView 'auto').
//
// Markup: <div class="swiper" data-carousel> <div class="swiper-wrapper"> <div class="swiper-slide">…
// Prev/next controls: the nearest .slider-prev / .slider-next around the carousel.
// Slide spacing comes from CSS (margin-right on .swiper-slide), so layout is right before JS runs.
//
// Loop: every slide is cloned once before and once after the real slides (clones get
// data-clone + inert). After animating onto a clone we jump, without animation, to the
// matching real slide.

const SPEED = 300; // ms, Swiper's default
const SWIPE_THRESHOLD = 40; // px

function findControl(root, selector) {
  for (let el = root.parentElement; el; el = el.parentElement) {
    const found = el.querySelector(selector);
    if (found) return found;
  }
  return null;
}

function makeClone(slide) {
  const clone = slide.cloneNode(true);
  clone.setAttribute('data-clone', '');
  clone.setAttribute('aria-hidden', 'true');
  clone.inert = true;
  return clone;
}

export function initCarousel(root) {
  const wrapper = root.querySelector('.swiper-wrapper');
  const real = [...wrapper.children];
  const count = real.length;
  if (count < 2) return;

  wrapper.prepend(...real.map(makeClone));
  wrapper.append(...real.map(makeClone));
  const slides = [...wrapper.children];

  let index = count; // first real slide
  let busy = false;

  const offsetOf = (i) => slides[i].offsetLeft - slides[0].offsetLeft;
  const setTransition = (on) => {
    wrapper.style.transition = on ? `transform ${SPEED}ms ease` : 'none';
  };
  const render = (dx = 0) => {
    wrapper.style.transform = `translate3d(${-offsetOf(index) + dx}px, 0, 0)`;
  };

  const settle = () => {
    busy = false;
    if (index < count || index >= 2 * count) {
      index = ((index - count) % count + count) % count + count;
      setTransition(false);
      render();
    }
  };

  const go = (step) => {
    if (busy) return;
    busy = true;
    index += step;
    setTransition(true);
    render();
    window.setTimeout(settle, SPEED + 20);
  };

  setTransition(false);
  render();
  root.classList.add('is-ready');

  const bind = (el, step, label) => {
    if (!el) return;
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', label);
    el.addEventListener('click', () => go(step));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(step); }
    });
  };
  bind(findControl(root, '.slider-prev'), -1, 'Vorige');
  bind(findControl(root, '.slider-next'), 1, 'Volgende');

  // drag / swipe
  let startX = null;
  let dx = 0;
  root.addEventListener('pointerdown', (e) => {
    if (busy || e.button !== 0) return;
    startX = e.clientX;
    dx = 0;
    setTransition(false);
  });
  window.addEventListener('pointermove', (e) => {
    if (startX === null) return;
    dx = e.clientX - startX;
    if (Math.abs(dx) > 3) root.classList.add('is-dragging');
    render(dx);
  });
  window.addEventListener('pointerup', () => {
    if (startX === null) return;
    startX = null;
    root.classList.remove('is-dragging');
    if (Math.abs(dx) > SWIPE_THRESHOLD) go(dx < 0 ? 1 : -1);
    else { setTransition(true); render(); }
  });
  // a drag shouldn't also count as a click on a link inside a slide
  root.addEventListener('click', (e) => {
    if (Math.abs(dx) > 3) { e.preventDefault(); e.stopPropagation(); dx = 0; }
  }, true);
  root.addEventListener('dragstart', (e) => e.preventDefault());

  window.addEventListener('resize', () => { setTransition(false); render(); });
}

export function initCarousels() {
  document.querySelectorAll('[data-carousel]').forEach(initCarousel);
}
