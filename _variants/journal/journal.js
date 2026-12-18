/* Журнал HOMEART — прототип: фильтр по рубрикам и галерея фотоотчёта. Без счётчиков фото. */
(function () {
  /* рубрики на странице списка */
  const chips = document.querySelector('[data-chips]');
  if (chips) chips.addEventListener('click', e => {
    const b = e.target.closest('[data-r]'); if (!b) return;
    chips.querySelectorAll('[data-r]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    const r = b.dataset.r;
    document.querySelectorAll('[data-rub]').forEach(c => { c.hidden = r !== 'all' && c.dataset.rub !== r; });
  });

  /* галерея: фото берём из мозаики [data-gal] */
  const box = document.querySelector('[data-gal]');
  if (!box) return;
  const btns = [...box.querySelectorAll('button')].filter(b => b.querySelector('img'));
  const shots = btns.map(b => ({ src: b.dataset.full || b.querySelector('img').src, alt: b.querySelector('img').alt, cap: b.dataset.cap ?? b.querySelector('img').alt }));
  const ARR = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d === 'l' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}"/></svg>`;
  const el = document.createElement('div');
  el.className = 'jr-gal'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Фотоотчёт');
  el.innerHTML = `<div class="jr-gal__top"><b>${box.dataset.gal}</b>
      <button type="button" class="jr-x" data-x aria-label="Закрыть"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
    <div class="jr-gal__stage"><img alt="">
      <button type="button" class="jr-arr jr-arr--l" data-p aria-label="Предыдущее фото">${ARR('l')}</button>
      <button type="button" class="jr-arr jr-arr--r" data-n aria-label="Следующее фото">${ARR('r')}</button></div>
    <div class="jr-gal__foot"><p class="jr-gal__cap"></p><div class="jr-gal__thumbs">${shots.map((s, i) => `<button type="button" aria-label="Фото ${i + 1}"><img src="${s.src}" alt="" loading="lazy"></button>`).join('')}</div></div>`;
  document.body.appendChild(el);
  const pic = el.querySelector('.jr-gal__stage img'), cap = el.querySelector('.jr-gal__cap'), th = [...el.querySelectorAll('.jr-gal__thumbs button')];
  let i = 0, back = null;
  const show = k => {
    i = (k + shots.length) % shots.length;
    pic.classList.add('is-swap');
    const s = shots[i], pre = new Image(); pre.src = s.src;
    const put = () => { pic.src = s.src; pic.alt = s.alt; requestAnimationFrame(() => pic.classList.remove('is-swap')); };
    pre.complete ? put() : (pre.onload = pre.onerror = put);
    cap.textContent = s.cap;
    [i + 1, i - 1].forEach(j => { new Image().src = shots[(j + shots.length) % shots.length].src; });
    th.forEach((b, j) => b.toggleAttribute('aria-current', j === i));
    th[i].scrollIntoView({ block: 'nearest', inline: 'center' });
  };
  const open = k => { back = document.activeElement; show(k); el.classList.add('is-open'); document.documentElement.classList.add('jr-lock'); el.querySelector('[data-x]').focus(); };
  const close = () => { el.classList.remove('is-open'); document.documentElement.classList.remove('jr-lock'); back && back.focus(); };
  btns.forEach((b, k) => b.addEventListener('click', () => open(k)));
  document.querySelectorAll('[data-gal-open]').forEach(b => b.addEventListener('click', () => open(0)));
  el.querySelector('[data-x]').onclick = close;
  el.querySelector('[data-p]').onclick = () => show(i - 1);
  el.querySelector('[data-n]').onclick = () => show(i + 1);
  th.forEach((b, j) => b.addEventListener('click', () => show(j)));
  document.addEventListener('keydown', e => {
    if (!el.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
  /* смахивание на телефоне */
  let x0 = null;
  const st = el.querySelector('.jr-gal__stage');
  st.addEventListener('pointerdown', e => { x0 = e.clientX; });
  st.addEventListener('pointerup', e => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 40) show(i + (d < 0 ? 1 : -1)); });
})();
