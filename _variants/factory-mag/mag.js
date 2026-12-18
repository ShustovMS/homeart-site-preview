/* Журнальные шаблоны страницы фабрики — общие помощники. ЭКСПЕРИМЕНТ (_variants). */
(function () {
  const M = window.MAG;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const img = (p, opt = {}) =>
    `<img src="${p.src}" alt="${esc(p.alt)}" width="${p.w}" height="${p.h}"${opt.eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}${opt.style ? ` style="${opt.style}"` : ''}>`;
  const ARROW = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d === 'l' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}"/></svg>`;

  /* Карусель: прокрутка пальцем, мышью (перетаскивание), стрелками и с клавиатуры; кнопка «Все коллекции» раскрывает сетку. */
  function rail(root) {
    const track = root.querySelector('.mg-rail');
    const prev = root.querySelector('[data-prev]'), next = root.querySelector('[data-next]');
    const bar = root.querySelector('.mg-prog i'), cnt = root.querySelector('.mg-count');
    const all = root.querySelector('[data-all]');
    const items = [...track.children];
    const step = () => items[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
    let raf = 0;
    const sync = () => {
      raf = 0;
      const max = track.scrollWidth - track.clientWidth;
      const p = max > 0 ? track.scrollLeft / max : 0;
      const i = Math.min(items.length, Math.round(track.scrollLeft / step()) + 1);
      if (bar) { bar.style.width = (100 / items.length) + '%'; bar.style.transform = `translateX(${p * (items.length - 1) * 100}%)`; }
      if (cnt) cnt.textContent = String(i).padStart(2, '0') + ' / ' + String(items.length).padStart(2, '0');
      if (prev) prev.disabled = track.scrollLeft < 4;
      if (next) next.disabled = track.scrollLeft > max - 4;
    };
    track.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(sync); }, { passive: true });
    addEventListener('resize', sync);
    const go = d => track.scrollBy({ left: d * step(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    prev && prev.addEventListener('click', () => go(-1));
    next && next.addEventListener('click', () => go(1));
    track.tabIndex = 0;
    track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } });
    // перетаскивание мышью (на телефоне — обычный свайп)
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
      if (moved) { track.classList.remove('is-drag'); dragged = true; setTimeout(() => { dragged = false; }, 0); const i = Math.round(track.scrollLeft / step()); track.scrollTo({ left: i * step(), behavior: 'smooth' }); }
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

  /* ── Уровни: Фабрика → Сравнение коллекций → Коллекция. В концепте уровни — отдельные файлы семейства (a-…, b-…), ── */
  // A — основной шаблон (решение Михаила 03.12.2026); B, C, E отложены в archive/ как идеи для других страниц
  const FAM = { a: ['a-cover.html', 'A · Обложка', ''], b: ['b-spread.html', 'B · архив', 'archive/'], c: ['c-noir.html', 'C · архив', 'archive/'], e: ['e-lookbook.html', 'E · архив', 'archive/'] };
  const file = location.pathname.split('/').pop() || '';
  const v = (file.match(/^([abce])-/) || [, 'a'])[1];
  const level = /-compare\.html$/.test(file) ? 'compare' : /-collection\.html$/.test(file) ? 'col' : 'brand';
  const slug = new URLSearchParams(location.search).get('c');
  const col = level === 'col' ? (M.collections.find(c => c.slug === slug) || M.collections[0]) : null;
  const href = (lv, s, fam = v) => '_variants/factory-mag/' + FAM[fam][2] + (lv === 'brand' ? FAM[fam][0] : lv === 'compare' ? `${fam}-compare.html` : `${fam}-collection.html?c=${s}`);
  const lv = { v, level, col };

  // заголовок H1: мелкая приставка («Гардеробная») + крупное имя — для поиска это одна фраза «Гардеробная Zenit»
  const h1 = (pre, name, cls = 'mg-mast') => `<h1 class="mg-h1"><span class="mg-h1pre">${esc(pre)}</span> <span class="${cls}">${esc(name)}</span></h1>`;
  const colTitle = c => `Гардеробная ${c.name}`;

  // хлебные крошки: раздел → направление → фабрика → (сравнение) → коллекция
  function crumbs(cls = '') {
    const it = [['Кухни и интерьерные системы', 'kitchens-storage/'], [M.section, M.sectionUrl], [M.name, level === 'brand' ? '' : href('brand')]];
    if (level !== 'brand') it.push(['Сравнение коллекций', level === 'compare' ? '' : href('compare')]);
    if (col) it.push([col.name, '']);
    return `<nav class="crumbs mg-crumbs ${cls}" aria-label="Хлебные крошки">${it.map(([t, u], i) =>
      (i ? '<span aria-hidden="true">/</span>' : '') + (u ? `<a href="${u}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`)).join('')}</nav>`;
  }

  // меню фабрики: обзор, сравнение и все коллекции — переход между уровнями в один клик (липнет под шапкой)
  function sub(cls = '') {
    const a = (u, t, on) => `<a href="${u}"${on ? ' aria-current="page"' : ''}>${esc(t)}</a>`;
    return `<nav class="mg-sub ${cls}" aria-label="${esc(M.name)}: разделы"><div class="mg-sub__in">
      <span class="mg-sub__b">${esc(M.name)}</span>
      ${a(href('brand'), 'Обзор', level === 'brand')}${a(href('compare'), 'Сравнение', level === 'compare')}
      <span class="mg-sub__sep" aria-hidden="true"></span>
      ${M.collections.map(c => a(href('col', c.slug), c.name, col && col.slug === c.slug)).join('')}
    </div></nav>`;
  }

  // таблица сравнения: колонки — коллекции, строки — одинаковые параметры; на телефоне листается вбок, подписи строк закреплены
  function matrix(cls = '') {
    const C = M.collections;
    const cell = (c, r) => r.k === 'marks' ? `<ul class="mg-marks">${c.cmp.marks.map(m => `<li>${esc(m)}</li>`).join('')}</ul>` : esc(c.cmp[r.k]);
    return `<div class="mg-cmp ${cls}" tabindex="0" role="region" aria-label="Сравнение коллекций ${esc(M.name)}"><table>
      <caption class="sr">Сравнение гардеробных систем ${esc(M.name)}</caption>
      <thead><tr><td></td>${C.map(c => `<th scope="col" data-col="${c.slug}"><a href="${href('col', c.slug)}">
        <span class="mg-ph">${img(c.photos[0])}</span><span class="mg-kicker">${esc(c.kind)}</span><b>${esc(c.name)}</b></a></th>`).join('')}</tr></thead>
      <tbody>${M.compareRows.map(r => `<tr><th scope="row">${esc(r.t)}</th>${C.map(c => `<td data-col="${c.slug}">${cell(c, r)}</td>`).join('')}</tr>`).join('')}
      <tr class="mg-cmp__go"><th scope="row"><span class="sr">Подробнее</span></th>${C.map(c => `<td data-col="${c.slug}">
        <a class="link" href="${href('col', c.slug)}">О ${esc(c.name)}</a>
        <a class="mg-cmp__ph" href="${href('col', c.slug)}" data-gallery="${c.slug}">Фото · ${c.photos.length}</a></td>`).join('')}</tr></tbody>
    </table></div>
    <div class="mg-cmpm" data-cmpm>
      <div class="mg-cmpm__pick">${[0, 1].map(k => `<label><span class="sr">${k ? 'Вторая' : 'Первая'} коллекция</span>
        <select data-k="${k}">${C.map((c, j) => `<option value="${j}"${j === k ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>`).join('<span aria-hidden="true">и</span>')}</div>
      <div class="mg-cmpm__body" aria-live="polite"></div>
    </div>`;
  }
  // телефон: вместо широкой таблицы — две выбранные коллекции рядом
  function cmpm() {
    const root = document.querySelector('[data-cmpm]'); if (!root) return;
    const C = M.collections, sel = [...root.querySelectorAll('select')], body = root.querySelector('.mg-cmpm__body');
    const cell = (c, r) => r.k === 'marks' ? `<ul class="mg-marks">${c.cmp.marks.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p>${esc(c.cmp[r.k])}</p>`;
    const draw = () => {
      const two = sel.map(s => C[+s.value]);
      body.innerHTML = `<div class="mg-cmpm__row mg-cmpm__head">${two.map(c => `<a href="${href('col', c.slug)}"><span class="mg-ph">${img(c.photos[0])}</span><b>${esc(c.name)}</b><span class="mg-kicker">${esc(c.kind)}</span></a>`).join('')}</div>
        ${M.compareRows.map(r => `<p class="mg-cmpm__k">${esc(r.t)}</p><div class="mg-cmpm__row">${two.map(c => `<div>${cell(c, r)}</div>`).join('')}</div>`).join('')}
        <div class="mg-cmpm__row mg-cmpm__go">${two.map(c => `<a class="link" href="${href('col', c.slug)}">О ${esc(c.name)}</a>`).join('')}</div>`;
    };
    // одна и та же коллекция в обоих списках не выбирается: второй список переключается на следующую
    sel.forEach((s, k) => s.addEventListener('change', () => { const o = sel[1 - k]; if (o.value === s.value) o.value = String((+s.value + 1) % C.length); draw(); }));
    draw();
  }
  // подсветка колонки при наведении на карточку выбора
  function pick() {
    cmpm();
    document.querySelectorAll('[data-pick]').forEach(a => {
      const on = x => document.querySelectorAll(`.mg-cmp [data-col="${a.dataset.pick}"]`).forEach(td => td.classList.toggle('is-pick', x));
      a.addEventListener('mouseenter', () => on(true)); a.addEventListener('mouseleave', () => on(false));
      a.addEventListener('focus', () => on(true)); a.addEventListener('blur', () => on(false));
    });
  }

  // частые вопросы: раскрываются по клику, текст при этом есть в разметке (виден поиску)
  const faq = (cls = '') => `<div class="mg-faq ${cls}">${M.faq.map((f, i) => `<details${i ? '' : ' open'}><summary><span>${esc(f.q)}</span><i aria-hidden="true"></i></summary><p>${esc(f.a)}</p></details>`).join('')}</div>`;

  // другие коллекции фабрики (на странице коллекции)
  const others = c => M.collections.filter(x => x !== c);
  const prevNext = c => { const C = M.collections, i = C.indexOf(c); return [C[(i - 1 + C.length) % C.length], C[(i + 1) % C.length]]; };

  /* ── SEO: title, description, canonical и JSON-LD будущей страницы. В концепте их ставит скрипт;
       на сайте сборщик пишет их прямо в HTML (как у Павла в storage/rimadesio/). ── */
  const ABS = u => 'https://homeart.pro/' + u;
  function seo() {
    let title, desc, url, h, ld = [];
    if (level === 'col') {
      title = `Гардеробная ${col.name} ${M.name} на заказ | HOMEART`;
      desc = `${col.name} ${M.name} в HOMEART. ${col.short} Отделки, наполнение и фотографии.`;
      url = M.urls.col(col.slug); h = colTitle(col);
      ld.push({ '@context': 'https://schema.org', '@type': 'Product', name: `${M.name} ${col.name}`, url: ABS(url), description: desc,
        category: col.kind, brand: { '@type': 'Brand', name: M.name }, image: col.photos.map(p => ABS(p.src)) });
    } else {
      const s = M.seo[level]; title = s.title; desc = s.description; h = s.h1; url = level === 'brand' ? M.urls.brand : M.urls.compare;
      ld.push({ '@context': 'https://schema.org', '@type': 'CollectionPage', url: ABS(url), name: title, description: desc,
        mainEntity: { '@type': 'ItemList', itemListElement: M.collections.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: ABS(M.urls.col(c.slug)) })) } });
      if (level === 'compare') ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: M.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
    }
    const bc = [['Главная', ''], ['Кухни и интерьерные системы', 'kitchens-storage/'], [M.section, M.sectionUrl], [M.name, M.urls.brand]];
    if (level !== 'brand') bc.push(['Сравнение коллекций', M.urls.compare]);
    if (col) bc.push([col.name, url]);
    ld.unshift({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: bc.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: ABS(u) })) });
    document.title = title;
    const meta = (sel, make) => document.head.querySelector(sel) || document.head.appendChild(make());
    meta('meta[name=description]', () => Object.assign(document.createElement('meta'), { name: 'description' })).content = desc;
    meta('link[rel=canonical]', () => Object.assign(document.createElement('link'), { rel: 'canonical' })).href = ABS(url);
    ld.forEach(o => { const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(o); document.head.appendChild(s); });
    return { title, desc, url: ABS(url), h, types: ld.map(o => o['@type']) };
  }

  // переключатель концептов: уровень (фабрика / сравнение / коллекция) × вариант, плюс панель «SEO» для проверки
  function switcher() {
    const info = seo();
    const nav = document.createElement('nav');
    nav.className = 'mg-switch'; nav.setAttribute('aria-label', 'Концепты страницы фабрики');
    const s = col ? col.slug : 'zenit';
    nav.innerHTML = `<div class="mg-switch__row">${[['brand', 'Фабрика'], ['compare', 'Сравнение'], ['col', 'Коллекция']].map(([l, t]) =>
      `<a href="${href(l, s)}"${l === level ? ' aria-current="page"' : ''}>${t}</a>`).join('')}
      <button type="button" class="mg-switch__seo" aria-expanded="false">SEO</button></div>
      ${v === 'a' ? '' : `<div class="mg-switch__row">${Object.entries(FAM).map(([k, [, t]]) => `<a href="${href(level, s, k)}"${k === v ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</div>`}`;
    const panel = document.createElement('aside');
    panel.className = 'mg-seo'; panel.hidden = true;
    const h1el = document.querySelector('h1');
    const links = [...document.querySelectorAll('main a[href*="factory-mag/"]')].map(a => a.getAttribute('href'));
    panel.innerHTML = `<p class="mg-kicker">Эта страница на сайте</p><dl>
      <div><dt>Адрес</dt><dd>${esc(info.url)}</dd></div><div><dt>Title</dt><dd>${esc(info.title)}</dd></div>
      <div><dt>Description</dt><dd>${esc(info.desc)}</dd></div><div><dt>H1</dt><dd>${esc(h1el ? h1el.textContent.replace(/\s+/g, ' ').trim() : '—')}</dd></div>
      <div><dt>Разметка</dt><dd>${info.types.join(', ')}</dd></div>
      <div><dt>Ссылки</dt><dd>на фабрику ${links.filter(u => /-(cover|spread|noir|lookbook)\.html/.test(u)).length} · на сравнение ${links.filter(u => /compare/.test(u)).length} · на коллекции ${links.filter(u => /collection/.test(u)).length}</dd></div></dl>`;
    const btn = nav.querySelector('.mg-switch__seo');
    btn.addEventListener('click', () => { panel.hidden = !panel.hidden; btn.setAttribute('aria-expanded', !panel.hidden); });
    document.body.append(panel, nav);
    // на телефоне меню фабрики листается вбок — показываем текущий пункт
    const cur = document.querySelector('.mg-sub [aria-current]'), box = cur && cur.parentElement;
    if (box) box.scrollLeft = cur.offsetLeft - box.clientWidth / 2 + cur.offsetWidth / 2;
    document.querySelectorAll('.mg-crumbs').forEach(n => { n.classList.toggle('is-cut', n.scrollWidth > n.clientWidth + 1); n.scrollLeft = n.scrollWidth; });
  }

  // из-за <base href="../../"> ссылки «#якорь» уводили бы на главную — прокручиваем сами
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const t = document.getElementById(a.getAttribute('href').slice(1));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  });


  /* Галерея коллекции: любая ссылка/кнопка с data-gallery="<slug>" открывает все фото коллекции поверх страницы.
     Без JS ссылка ведёт на страницу коллекции (href), так что страницы коллекций остаются для поиска. */
  function gallery() {
    const X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    const el = document.createElement('div');
    el.className = 'mg-gal'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Галерея коллекции');
    el.innerHTML = `<div class="mg-gal__top"><div class="mg-gal__t"><b></b><span></span></div><span class="mg-count"></span>
      <button type="button" class="mg-gal__x" data-gclose aria-label="Закрыть галерею">${X}</button></div>
      <div class="mg-gal__stage"><img alt=""><button class="mg-arrow" data-gprev aria-label="Предыдущее фото">${ARROW('l')}</button>
      <button class="mg-arrow" data-gnext aria-label="Следующее фото">${ARROW('r')}</button></div>
      <div class="mg-gal__foot"><p class="mg-gal__cap"></p><div class="mg-gal__acts">
        <a class="btn btn--ghost-light btn--sm" data-gpage>Страница коллекции</a>
        <button type="button" class="btn btn--light btn--sm" data-gcall>Обсудить проект</button></div>
        <div class="mg-gal__thumbs"></div></div>`;
    document.body.appendChild(el);
    const pic = el.querySelector('.mg-gal__stage img'), cap = el.querySelector('.mg-gal__cap'), cnt = el.querySelector('.mg-count');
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
      cnt.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
      thumbs.querySelectorAll('button').forEach((b, j) => b.toggleAttribute('aria-current', j === i));
      thumbs.children[i]?.scrollIntoView({ block: 'nearest', inline: 'center' });
    };
    const open = (slug, start = 0) => {
      col = M.collections.find(c => c.slug === slug); if (!col) return false;
      back = document.activeElement;
      el.querySelector('.mg-gal__t b').textContent = col.name;
      el.querySelector('.mg-gal__t span').textContent = col.kind;
      const pg = el.querySelector('[data-gpage]'); pg.href = href('col', col.slug); pg.hidden = level === 'col';
      el.querySelector('[data-gcall]').dataset.call = `${M.name}: ${col.name}`;
      thumbs.innerHTML = col.photos.map((p, j) => `<button type="button" aria-label="Фото ${j + 1}"><img src="${p.src}" alt="" loading="lazy"></button>`).join('');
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
      if (!el.classList.contains('is-open') || document.querySelector('.modal.is-open, .modal[open]')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(i + 1);
      if (e.key === 'ArrowLeft') show(i - 1);
      if (e.key === 'Tab') {   // фокус не уходит из галереи
        const f = [...el.querySelectorAll('button,a[href]')].filter(x => x.offsetParent);
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    // свайп на телефоне
    let x0 = null;
    const st = el.querySelector('.mg-gal__stage');
    st.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') x0 = e.clientX; });
    st.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); });
    document.addEventListener('click', e => {
      const t = e.target.closest('[data-gallery]');
      if (!t || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (open(t.dataset.gallery, +(t.dataset.start || 0))) e.preventDefault();
    });
  }

  const ph = (c, k, cls = '') => `<div class="mg-ph${cls ? ' ' + cls : ''}" data-gallery="${c.slug}" data-start="${k}" role="button" tabindex="0" aria-label="${esc(c.name)}: открыть фото">${img(c.photos[k])}</div>`;
  document.addEventListener('keydown', e => {
    const t = e.target.closest && e.target.closest('[data-gallery][role="button"]');
    if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); t.click(); }
  });

  /* Стопка (вариант C): накрытые карточки уезжают чуть вверх, уменьшаются и темнеют */
  function stack() {
  const cards = [...document.querySelectorAll('.c-card')];
  const wide = matchMedia('(min-width: 981px)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0;
  const tick = () => {
    raf = 0;
    if (!wide.matches || calm.matches) { cards.forEach(c => { c.firstElementChild.style.transform = ''; c.firstElementChild.style.filter = ''; }); return; }
    const vh = innerHeight, rest = parseFloat(getComputedStyle(cards[0]).top);
    // насколько каждая карточка уже легла на стопку: 0 — у нижнего края экрана, 1 — встала на место
    const p = cards.map((c, j) => j ? Math.min(1, Math.max(0, (vh - c.getBoundingClientRect().top) / (vh - rest))) : 1);
    cards.forEach((c, i) => {
      const depth = p.slice(i + 1).reduce((s, v) => s + v, 0);   // сколько карточек уже лежит сверху
      const d = Math.min(depth, 2.5);
      c.firstElementChild.style.transform = `translateY(${-d * 12}px) scale(${1 - Math.min(depth, 3) * 0.035})`;
      c.firstElementChild.style.filter = `brightness(${1 - Math.min(depth, 1) * 0.4 - Math.max(0, Math.min(depth, 3) - 1) * 0.12})`;
    });
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
  addEventListener('resize', tick); tick();
  }

  window.MG = { M, esc, img, ARROW, rail, reveal, switcher, gallery, ph, lv, href, h1, colTitle, crumbs, sub, matrix, pick, faq, others, prevNext, stack };
})();
