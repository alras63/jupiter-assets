(() => {
  function mount(gallery) {
    const track = gallery?.querySelector('.reviews-gallery__track');
    const controls = gallery?.querySelector('.reviews-gallery__controls');
    if (!track || !controls || gallery.hasAttribute('data-review-gallery-ready')) return;

    const prev = controls.querySelector('[data-review-gallery-prev]');
    const next = controls.querySelector('[data-review-gallery-next]');

    function updateControls() {
      const end = track.scrollWidth - track.clientWidth;
      controls.hidden = end <= 1;
      prev.setAttribute('aria-disabled', String(track.scrollLeft <= 1));
      next.setAttribute('aria-disabled', String(track.scrollLeft >= end - 1));
    }

    function move(event) {
      if (event.currentTarget.getAttribute('aria-disabled') === 'true') return;
      const [first, second] = track.children;
      if (!second) return;
      const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
      track.scrollBy({ left: event.currentTarget === prev ? -step : step });
    }

    for (const link of track.querySelectorAll('.reviews-gallery__image')) {
      const source = link.querySelector('img')?.getAttribute('src');
      if (source) link.setAttribute('href', source);
    }

    gallery.setAttribute('data-review-gallery-ready', '');
    prev.addEventListener('click', move);
    next.addEventListener('click', move);
    track.addEventListener('scroll', updateControls, { passive: true });
    const observer = new ResizeObserver(updateControls);
    observer.observe(track);
    updateControls();

    return () => {
      observer.disconnect();
      prev.removeEventListener('click', move);
      next.removeEventListener('click', move);
      track.removeEventListener('scroll', updateControls);
      controls.hidden = true;
      gallery.removeAttribute('data-review-gallery-ready');
    };
  }

  window.mountJupiterReviewGallery = mount;
  const mountPage = () => document.querySelectorAll('[data-review-gallery]').forEach(mount);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountPage, { once: true });
  else mountPage();
})();
