(() => {
  const rail = document.querySelector('.cph-rail');
  const controls = document.querySelector('.cph-railbar');
  const before = controls.querySelector('[data-prev-card]');
  const after = controls.querySelector('[data-next-card]');
  const toggle = controls.querySelector('[data-toggle-cards]');
  const cardList = [...rail.querySelectorAll('.cph-product')];

  function railState() {
    const grid = rail.classList.contains('is-grid');
    before.disabled = grid || rail.scrollLeft <= 2;
    after.disabled = grid || rail.scrollWidth - rail.clientWidth - rail.scrollLeft <= 2;
  }
  function move(direction) {
    const first = cardList[0].getBoundingClientRect();
    const second = cardList[1].getBoundingClientRect();
    rail.scrollTo({ left: rail.scrollLeft + direction * (second.left - first.left),
                    behavior: 'instant' });
  }
  before.addEventListener('click', () => move(-1));
  after.addEventListener('click', () => move(1));
  rail.addEventListener('scroll', railState, { passive: true });
  addEventListener('resize', railState);
  toggle.addEventListener('click', () => {
    const grid = rail.classList.toggle('is-grid');
    toggle.setAttribute('aria-expanded', grid);
    toggle.textContent = grid ? 'Вернуть карусель' : 'Все модели';
    railState();
  });
  document.querySelectorAll('.cph-choice a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      if (!rail.classList.contains('is-grid')) toggle.click();
    });
  });
  controls.hidden = false;
  railState();

  const dialog = document.querySelector('.cph-dialog');
  if (typeof dialog.showModal !== 'function') return;
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  const count = dialog.querySelector('[data-photo-count]');
  const progress = dialog.querySelector('[data-photo-progress]');
  const previous = dialog.querySelector('[data-prev-photo]');
  const next = dialog.querySelector('[data-next-photo]');
  let photos = [];
  let index = 0;
  let trigger;

  function showPhoto(to) {
    index = (to + photos.length) % photos.length;
    const photo = photos[index];
    image.src = photo.href;
    image.alt = photo.dataset.caption;
    caption.textContent = photo.dataset.caption;
    if (count) count.textContent = (index + 1) + ' / ' + photos.length;
    if (progress) {
      progress.max = photos.length;
      progress.value = index + 1;
    }
    previous.disabled = next.disabled = photos.length < 2;
  }

  document.querySelector('main').addEventListener('click', event => {
    const link = event.target.closest('a[data-gallery]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
    photos = [...document.querySelectorAll('a[data-gallery][data-caption]')]
      .filter(photo => photo.dataset.gallery === link.dataset.gallery);
    if (!photos.length) return;
    event.preventDefault();
    trigger = link;
    showPhoto(Math.max(0, photos.indexOf(link)));
    dialog.showModal();
  });
  previous.addEventListener('click', () => showPhoto(index - 1));
  next.addEventListener('click', () => showPhoto(index + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showPhoto(index + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => trigger?.focus({ preventScroll: true }));
})();
