// Accessible image lightbox with fit / 1:1 zoom. Never distorts: the image is
// always sized by its intrinsic aspect ratio (object-fit: contain or natural size).

let root, img, stage, zoomBtn, title, lastFocus;

function setZoom(on) {
  stage.classList.toggle('is-zoomed', on);
  zoomBtn.setAttribute('aria-pressed', String(on));
  zoomBtn.textContent = on ? 'Fit to screen' : 'Zoom 1:1';
}

export function openLightbox({ src, alt, caption }) {
  lastFocus = document.activeElement;
  img.src = src;
  img.alt = alt || '';
  title.textContent = caption || '';
  setZoom(false);
  root.hidden = false;
  document.body.classList.add('no-scroll');
  zoomBtn.focus();
}

export function closeLightbox() {
  if (!root || root.hidden) return;
  root.hidden = true;
  document.body.classList.remove('no-scroll');
  img.removeAttribute('src');
  lastFocus?.focus?.();
}

export function isLightboxOpen() {
  return root && !root.hidden;
}

export function initLightbox() {
  root = document.getElementById('lightbox');
  img = root.querySelector('.lightbox__img');
  stage = root.querySelector('[data-lightbox-stage]');
  zoomBtn = root.querySelector('[data-lightbox-zoom]');
  title = root.querySelector('.lightbox__title');

  root.querySelectorAll('[data-lightbox-close]').forEach((el) => el.addEventListener('click', closeLightbox));
  zoomBtn.addEventListener('click', () => setZoom(!stage.classList.contains('is-zoomed')));
  img.addEventListener('click', (e) => {
    const zooming = !stage.classList.contains('is-zoomed');
    // Keep the clicked point roughly under the cursor when zooming in.
    const rect = img.getBoundingClientRect();
    const fx = (e.clientX - rect.left) / rect.width;
    const fy = (e.clientY - rect.top) / rect.height;
    setZoom(zooming);
    if (zooming) {
      stage.scrollLeft = fx * img.naturalWidth - stage.clientWidth / 2;
      stage.scrollTop = fy * img.naturalHeight - stage.clientHeight / 2;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!isLightboxOpen()) return;
    if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
    else if (e.key === 'z' || e.key === 'Z') setZoom(!stage.classList.contains('is-zoomed'));
    else if (e.key === 'Tab') {
      // Simple focus trap between the two buttons.
      const focusables = [...root.querySelectorAll('button')];
      const i = focusables.indexOf(document.activeElement);
      const next = e.shiftKey ? (i <= 0 ? focusables.length - 1 : i - 1) : (i + 1) % focusables.length;
      e.preventDefault();
      focusables[next].focus();
    }
  });

  // Close the viewer if the route changes underneath it (browser back/forward).
  window.addEventListener('hashchange', closeLightbox);

  // Event delegation: any element with [data-lightbox-src] opens the viewer.
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-lightbox-src]');
    if (!trigger) return;
    e.preventDefault();
    openLightbox({
      src: trigger.dataset.lightboxSrc,
      alt: trigger.dataset.lightboxAlt,
      caption: trigger.dataset.lightboxCaption,
    });
  });
}
