(() => {
  const box = document.querySelector('.ag-lightbox');
  if (!box || typeof box.showModal !== 'function') return;

  const image = box.querySelector('img');
  const caption = box.querySelector('figcaption');
  const counter = box.querySelector('[data-count]');
  const back = box.querySelector('[data-back]');
  const next = box.querySelector('[data-next]');
  let photos = [];
  let index = 0;
  let trigger;

  function display(indexToShow) {
    index = (indexToShow + photos.length) % photos.length;
    const photo = photos[index];
    image.src = photo.href;
    image.alt = photo.dataset.caption;
    caption.textContent = photo.dataset.caption;
    counter.textContent = `${index + 1} / ${photos.length}`;
    back.disabled = next.disabled = photos.length < 2;
  }

  document.querySelector('main').addEventListener('click', event => {
    const link = event.target.closest('a[data-gallery]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
    photos = [...document.querySelectorAll('a[data-gallery][data-caption]')]
      .filter(photo => photo.dataset.gallery === link.dataset.gallery);
    if (!photos.length) return;
    event.preventDefault();
    trigger = link;
    display(Math.max(0, photos.indexOf(link)));
    box.showModal();
  });

  back.addEventListener('click', () => display(index - 1));
  next.addEventListener('click', () => display(index + 1));
  box.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    display(index + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  box.addEventListener('click', event => { if (event.target === box) box.close(); });
  box.addEventListener('close', () => trigger?.focus({ preventScroll: true }));
})();
