/* Страница фабрики, шаблон A «Обложка» (фабрика → сравнение коллекций → коллекция).
   Разметка уже в HTML (собирает _build/factory_levels.py); здесь только поведение:
   карусели, галерея фото, сравнение двух коллекций на телефоне, меню фабрики, крошки, проявление блоков.
   Данные — <script type="application/json" id="fl-data">. */
(function () {
  const node = document.getElementById('fl-data');
  if (!node) return;
  const D = JSON.parse(node.textContent);
  const C = D.collections;
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const img = p => `<img src="${esc(p.src)}" alt="${esc(p.alt)}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async">`;
  const ARROW = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d === 'l' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}"/></svg>`;

  /* Карусель: пальцем, мышью (перетаскивание), стрелками и с клавиатуры; «Все коллекции» раскрывает сетку */
  function rail(root) {
    const track = root.querySelector('.mg-rail');
    const prev = root.querySelector('[data-prev]'), next = root.querySelector('[data-next]');
    const bar = root.querySelector('.mg-prog i'), all = root.querySelector('[data-all]');
    const items = [...track.children];
    const step = () => items[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
    let raf = 0;
    const sync = () => {
      raf = 0;
      const max = track.scrollWidth - track.clientWidth;
      const p = max > 0 ? track.scrollLeft / max : 0;
      if (bar) { bar.style.width = (100 / items.length) + '%'; bar.style.transform = `translateX(${p * (items.length - 1) * 100}%)`; }
      if (prev) prev.disabled = track.scrollLeft < 4;
      if (next) next.disabled = track.scrollLeft > max - 4;
    };
    track.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(sync); }, { passive: true });
    addEventListener('resize', sync);
    const go = d => track.scrollBy({ left: d * step(), behavior: calm() ? 'auto' : 'smooth' });
    prev && prev.addEventListener('click', () => go(-1));
    next && next.addEventListener('click', () => go(1));
    track.tabIndex = 0;
    track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } });
    let x0 = 0, s0 = 0, moved = false, down = false, dragged = false;
    // клик, которым закончилось перетаскивание, не открывает карточку
    track.addEventListener('click', e => { if (dragged) { e.preventDefault(); e.stopPropagation(); } }, true);
    track.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || track.classList.contains('is-grid')) return; down = true; moved = false; x0 = e.clientX; s0 = track.scrollLeft; });
    addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 6 && !moved) { moved = true; track.classList.add('is-drag'); }
      if (moved) track.scrollLeft = s0 - dx;
    });
    addEventListener('pointerup', () => {
      if (!down) return; down = false;
      if (moved) { track.classList.remove('is-drag'); dragged = true; setTimeout(() => { dragged = false; }, 0); track.scrollTo({ left: Math.round(track.scrollLeft / step()) * step(), behavior: 'smooth' }); }
    });
    all && all.addEventListener('click', () => {
      const on = track.classList.toggle('is-grid');
      all.setAttribute('aria-expanded', on);
      all.textContent = on ? all.dataset.less : all.dataset.more;
      root.querySelector('.mg-railbar .mg-nav')?.toggleAttribute('hidden', on);
      if (!on) track.scrollLeft = 0;
      sync();
    });
    sync();
  }

  function reveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(e => io.observe(e));
  }

  /* Сравнение на телефоне и планшете: две выбранные коллекции рядом (первую пару HTML уже содержит) */
  function cmpm() {
    const root = document.querySelector('[data-cmpm]'); if (!root) return;
    const sel = [...root.querySelectorAll('select')], body = root.querySelector('.mg-cmpm__body');
    const cell = (c, r) => r.k === 'marks' ? `<ul class="mg-marks">${c.cmp.marks.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p>${esc(c.cmp[r.k])}</p>`;
    const draw = () => {
      const two = sel.map(s => C[+s.value]);
      body.innerHTML = `<div class="mg-cmpm__row mg-cmpm__head">${two.map(c => `<a href="${esc(c.url)}"><span class="mg-ph">${img(c.photos[0])}</span><b>${esc(c.name)}</b><span class="mg-kicker">${esc(c.kind)}</span></a>`).join('')}</div>`
        + D.rows.map(r => `<p class="mg-cmpm__k">${esc(r.t)}</p><div class="mg-cmpm__row">${two.map(c => `<div>${cell(c, r)}</div>`).join('')}</div>`).join('')
        + `<div class="mg-cmpm__row mg-cmpm__go">${two.map(c => `<a class="link" href="${esc(c.url)}">О ${esc(c.name)}</a>`).join('')}</div>`;
    };
    // одна и та же коллекция в обоих списках не выбирается: второй список переключается на следующую
    sel.forEach((s, k) => s.addEventListener('change', () => { const o = sel[1 - k]; if (o.value === s.value) o.value = String((+s.value + 1) % C.length); draw(); }));
  }

  // подсветка колонки таблицы при наведении на карточку коллекции
  function pick() {
    document.querySelectorAll('[data-pick]').forEach(a => {
      const on = x => document.querySelectorAll(`.mg-cmp [data-col="${a.dataset.pick}"]`).forEach(td => td.classList.toggle('is-pick', x));
      a.addEventListener('mouseenter', () => on(true)); a.addEventListener('mouseleave', () => on(false));
      a.addEventListener('focus', () => on(true)); a.addEventListener('blur', () => on(false));
    });
  }

  /* Галерея: [data-gallery="<slug>"] открывает все фото коллекции поверх страницы.
     Без JS ссылка ведёт на страницу коллекции или к ленте фото. */
  function gallery() {
    const X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    const el = document.createElement('div');
    el.className = 'mg-gal'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Галерея коллекции');
    el.innerHTML = `<div class="mg-gal__top"><div class="mg-gal__t"><b></b><span></span></div>
      <button type="button" class="mg-gal__x" data-gclose aria-label="Закрыть галерею">${X}</button></div>
      <div class="mg-gal__stage"><img alt=""><button type="button" class="mg-arrow" data-gprev aria-label="Предыдущее фото">${ARROW('l')}</button>
      <button type="button" class="mg-arrow" data-gnext aria-label="Следующее фото">${ARROW('r')}</button></div>
      <div class="mg-gal__foot"><p class="mg-gal__cap"></p><div class="mg-gal__acts">
        <a class="btn btn--ghost-light btn--sm" data-gpage>${esc(D.page)}</a>
        <button type="button" class="btn btn--light btn--sm" data-gcall>${esc(D.call)}</button></div>
        <div class="mg-gal__thumbs"></div></div>`;
    document.body.appendChild(el);
    const pic = el.querySelector('.mg-gal__stage img'), cap = el.querySelector('.mg-gal__cap');
    const thumbs = el.querySelector('.mg-gal__thumbs');
    let col = null, i = 0, back = null;
    const show = k => {
      const n = col.photos.length; i = (k + n) % n;
      const p = col.photos[i];
      pic.classList.add('is-swap');
      const pre = new Image(); pre.src = p.src;
      const put = () => { pic.src = p.src; pic.alt = p.alt; pic.width = p.w; pic.height = p.h; requestAnimationFrame(() => pic.classList.remove('is-swap')); };
      pre.complete ? put() : (pre.onload = pre.onerror = put);
      [1, -1].forEach(d => { new Image().src = col.photos[(i + d + n) % n].src; });
      cap.textContent = p.alt;
      thumbs.querySelectorAll('button').forEach((b, j) => b.toggleAttribute('aria-current', j === i));
      thumbs.children[i]?.scrollIntoView({ block: 'nearest', inline: 'center' });
    };
    const open = (slug, start = 0) => {
      col = C.find(c => c.slug === slug); if (!col) return false;
      back = document.activeElement;
      el.querySelector('.mg-gal__t b').textContent = col.name;
      el.querySelector('.mg-gal__t span').textContent = col.kind;
      const pg = el.querySelector('[data-gpage]'); pg.href = col.url; pg.hidden = D.level === 'col';
      el.querySelector('[data-gcall]').dataset.call = `${D.name}: ${col.name}`;
      thumbs.innerHTML = col.photos.map((p, j) => `<button type="button" aria-label="Фото ${j + 1}"><img src="${esc(p.src)}" alt="" loading="lazy"></button>`).join('');
      thumbs.querySelectorAll('button').forEach((b, j) => b.addEventListener('click', () => show(j)));
      show(start);
      el.classList.add('is-open'); document.documentElement.classList.add('mg-lock');
      el.querySelector('[data-gclose]').focus();
      return true;
    };
    const close = () => { el.classList.remove('is-open'); document.documentElement.classList.remove('mg-lock'); back && back.focus(); };
    el.querySelector('[data-gclose]').addEventListener('click', close);
    el.querySelector('[data-gprev]').addEventListener('click', () => show(i - 1));
    el.querySelector('[data-gnext]').addEventListener('click', () => show(i + 1));
    el.querySelector('[data-gcall]').addEventListener('click', close);   // заявка откроется поверх, галерею закрываем
    el.addEventListener('click', e => { if (e.target === el.querySelector('.mg-gal__stage')) close(); });
    addEventListener('keydown', e => {
      if (!el.classList.contains('is-open') || document.querySelector('.modal.on')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(i + 1);
      if (e.key === 'ArrowLeft') show(i - 1);
      if (e.key === 'Tab') {   // фокус не уходит из галереи
        const f = [...el.querySelectorAll('button,a[href]')].filter(x => x.offsetParent);
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    let x0 = null;   // свайп на телефоне
    const st = el.querySelector('.mg-gal__stage');
    st.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') x0 = e.clientX; });
    st.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); });
    document.addEventListener('click', e => {
      const t = e.target.closest('[data-gallery]');
      if (!t || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (open(t.dataset.gallery, +(t.dataset.start || 0))) e.preventDefault();
    });
    document.addEventListener('keydown', e => {
      const t = e.target.closest && e.target.closest('[data-gallery][role="button"]');
      if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); t.click(); }
    });
  }

  /* Меню фабрики и крошки на телефоне листаются вбок — показываем текущий пункт */
  function place() {
    const cur = document.querySelector('.mg-sub [aria-current]'), box = cur && cur.parentElement;
    if (box) box.scrollLeft = cur.offsetLeft - box.clientWidth / 2 + cur.offsetWidth / 2;
    document.querySelectorAll('.mg-crumbs').forEach(n => { n.classList.toggle('is-cut', n.scrollWidth > n.clientWidth + 1); n.scrollLeft = n.scrollWidth; });
  }

  document.querySelectorAll('[data-rail]').forEach(rail);
  cmpm(); pick(); gallery(); reveal(); place();
  addEventListener('resize', place);
})();
