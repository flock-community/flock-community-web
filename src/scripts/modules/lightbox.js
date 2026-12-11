// Video lightbox (replaces the Webflow lightbox).
// <a href="#" data-lightbox-youtube="VIDEO_ID">…</a> opens the video in a modal <dialog>;
// Escape, the close button or a click on the backdrop closes it (and stops the video).
function buildDialog() {
  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.innerHTML = `
    <button type="button" class="lightbox-close" aria-label="Sluiten">×</button>
    <div class="lightbox-frame"></div>`;
  dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { dialog.querySelector('.lightbox-frame').replaceChildren(); });
  document.body.append(dialog);
  return dialog;
}

export function initLightbox() {
  let dialog;
  document.querySelectorAll('[data-lightbox-youtube]').forEach((trigger) => {
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      dialog ??= buildDialog();
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube.com/embed/${trigger.dataset.lightboxYoutube}?autoplay=1`;
      iframe.title = trigger.getAttribute('aria-label') || 'Video';
      iframe.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
      iframe.allowFullscreen = true;
      dialog.querySelector('.lightbox-frame').replaceChildren(iframe);
      dialog.showModal();
    });
  });
}
