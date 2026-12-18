/* Журнал — данные для трёх вариантов оформления (прототип).
   Первая статья — настоящая. Остальные — мероприятия из архива Тильды: названия и даты оттуда, фото — с их страниц.
   Заголовки архивных статей — черновые, перед переносом согласовать. */
window.JR = [
  { id: 'molteni-cover-project', rub: 'event', date: '2026-11-24', d: '24 ноября 2026',
    t: 'Palazzo Molteni в HOMEART', short: 'Palazzo Molteni в HOMEART', url: '/blog/palazzo-molteni/',
    lead: 'Закрытый показ фильма The Cover Project о миланском доме Molteni&amp;C',
    img: 'img/journal/molteni-cover-project/cover.jpg', img2: 'img/journal/molteni-cover-project/group.jpg', port: 'img/journal/molteni-cover-project/sparkling.jpg', cov: 'img/journal/molteni-cover-project/cover-journal.jpg', live: 1 },
  { id: 'kitchens-2025', rub: 'academy', date: '2025-11-21', d: '21 ноября 2025',
    t: 'Лекции о премиальных итальянских кухнях', lead: 'Серия лекций HOMEART Academy об итальянских кухнях в шоуруме на 3-й Фрунзенской.',
    img: 'img/journal/_archive/kitchens-2025-1.jpg', port: 'img/journal/_archive/kitchens-2025-2.jpg' },
  { id: 'tm-italia-2025', rub: 'event', date: '2025-06-18', d: '18 июня 2025',
    t: 'TM Italia: новая экспозиция в HOMEART', lead: 'Вечер в честь новой экспозиции TM Italia в шоуруме.',
    img: 'img/journal/_archive/tm-italia-2025-1.jpg', port: 'img/journal/_archive/tm-italia-2025-2.jpg' },
  { id: 'cover-project-2024', rub: 'event', date: '2024-12-17', d: '17 декабря 2024',
    t: 'The Cover Project × HOMEART', lead: 'Вечер с The Cover Project в шоуруме HOMEART.',
    img: 'img/journal/_archive/cover-project-2024-1.jpg', port: 'img/journal/_archive/cover-project-2024-2.jpg' },
  { id: 'cosmoscow-2024', rub: 'event', date: '2024-10-24', d: '24 октября 2024',
    t: 'Cosmoscow 2024: HOMEART × ADH Gallery', lead: 'HOMEART и ADH Gallery на ярмарке современного искусства Cosmoscow.',
    img: 'img/journal/_archive/cosmoscow-2024-1.jpg', port: 'img/journal/_archive/cosmoscow-2024-2.jpg' },
  { id: 'lualdi-2024', rub: 'academy', date: '2024-07-18', d: '18 июля 2024',
    t: 'Погружение в фабрику Lualdi', lead: 'Встреча HOMEART Academy о фабрике Lualdi. Спикер — Alberto Saviane.',
    img: 'img/journal/_archive/lualdi-2024-1.jpg', port: 'img/journal/_archive/lualdi-2024-2.jpg' },
  { id: 'milan-2024', rub: 'event', date: '2024-05-17', d: '17 мая 2024',
    t: 'Milan Design Week 2024: вечер в HOMEART', lead: 'Вечерний коктейль Milan Design Week 2024 в шоуруме HOMEART.',
    img: 'img/journal/_archive/milan-2024-1.jpg', port: 'img/journal/_archive/milan-2024-2.jpg' },
  { id: 'molteni-expo-2024', rub: 'event', date: '2024-02-13', d: '13 февраля 2024',
    t: 'Новая экспозиция Molteni&amp;C в HOMEART', lead: 'Вечерний коктейль в честь новой экспозиции Molteni&amp;C.',
    img: 'img/journal/_archive/molteni-expo-2024-1.jpg', port: 'img/journal/_archive/molteni-expo-2024-2.jpg' },
  { id: 'light-shadow-2023', rub: 'event', date: '2023-12-14', d: '14 декабря 2023',
    t: 'Light &amp; Shadow Party', lead: 'Новогодняя вечеринка HOMEART.',
    img: 'img/journal/_archive/light-shadow-2023-1.jpg', port: 'img/journal/_archive/light-shadow-2023-2.jpg' },
  { id: 'adh-2023', rub: 'academy', date: '2023-10-26', d: '26 октября 2023',
    t: 'HOMEART × ADH Gallery: как предлагать современное искусство', lead: 'Встреча HOMEART Academy с ADH Gallery.',
    img: 'img/journal/_archive/adh-2023-1.jpg', port: 'img/journal/_archive/adh-2023-2.jpg' },
  { id: 'yauza-2023', rub: 'event', date: '2023-06-20', d: '20 июня 2023',
    t: 'Molteni&amp;C Outdoor в Yauza', lead: 'Презентация уличной коллекции Molteni&amp;C.',
    img: 'img/journal/_archive/yauza-2023-1.jpg', port: 'img/journal/_archive/yauza-2023-1.jpg' }
];
window.JR_RUB = { event: 'Событие', academy: 'Academy', news: 'Новость' };

/* фотоотчёт статьи о Molteni&C (p — вертикальное фото) */
window.JR_PH = [
  ['screening', 'Представители Molteni&C с микрофоном у экрана в шоуруме HOMEART перед показом фильма'],
  ['sparkling', 'Бутылки игристого во льду на вечере Molteni&C в HOMEART', 'p'],
  ['film', 'Гости в шоуруме HOMEART смотрят выпуск The Cover Project о Palazzo Molteni'],
  ['guests-watching', 'Гости вечера крупным планом во время показа фильма'],
  ['snacks', 'Закуски на тёмных подносах для гостей вечера', 'p'],
  ['bar', 'Бармен наливает игристое в бокалы на баре шоурума HOMEART', 'p'],
  ['molteni-flowers', 'Фирменный пакет Molteni&C и букет цветов на вечере в HOMEART', 'p'],
  ['group', 'Участники вечера у экрана с логотипом Molteni&C в шоуруме HOMEART'],
  ['book', 'Гость вечера листает книгу на диване в шоуруме HOMEART', 'p'],
  ['conversation', 'Гости с бокалами беседуют у картины в шоуруме HOMEART после фильма'],
  ['guests', 'Гостьи вечера с бокалами игристого в шоуруме HOMEART'],
  ['showroom', 'Гости в залах шоурума HOMEART на 3-й Фрунзенской'],
  ['crowd', 'Гости вечера в залах шоурума HOMEART во время показа'],
  ['screen-guests', 'Гости у экрана с логотипами Molteni&C и The Cover Project в шоуруме HOMEART', 'p'],
  ['audience', 'Гости слушают выступление перед показом фильма в шоуруме HOMEART'],
  ['guest-glass', 'Гость вечера с бокалом игристого в шоуруме HOMEART', 'p'],
  ['guests-pair', 'Гостья и гость вечера с бокалами в шоуруме HOMEART', 'p'],
  ['evening', 'Гости у бара с бокалами, на переднем плане букет цветов']
].map(([f, alt, o]) => ({ src: 'img/journal/molteni-cover-project/' + f + '.jpg', alt, p: !!o }));

/* кнопка-фото для галереи (journal.js собирает галерею из кнопок внутри [data-gal]) */
window.jrShot = (ph, cls = '', lazy = true) =>
  `<button type="button" class="${cls}"><img src="${ph.src}" alt="${ph.alt.replace(/&/g, '&amp;')}"${lazy ? ' loading="lazy"' : ''}></button>`;

/* гибрид: статья — глянцевая обложка (логотип, месяц, заголовок, фото) */
window.hCover = (s, href, cls = '') => {
  const M = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  const mon = M[+s.date.slice(5, 7) - 1] + ' ' + s.date.slice(0, 4);
  return `<a class="h-cov ${cls}" href="${href}" data-rub="${s.rub}">
    <span class="h-cov__in">
      <img src="${s.cov || s.port}" alt=""${s.covPos ? ` style="object-position:${s.covPos}"` : ''} loading="lazy">
      <span class="h-cov__top"><span class="h-cov__row"><img src="assets/logo/homeart-mark-white.png" alt="HOMEART"><span>${mon}</span></span></span>
      <span class="h-cov__bot"><strong>${s.short || s.t}</strong>
        <span class="h-cov__meta"><span><i>${window.JR_RUB[s.rub]}</i><i>${s.d}</i></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></span>
    </span></a>`;
};

/* Месяц выпуска журнала — текущий месяц и год по Москве. Меняется сам 1-го числа, новая статья не нужна. */
window.jrIssue = () => {
  const M = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
  const p = new Intl.DateTimeFormat('ru-RU', { timeZone: 'Europe/Moscow', year: 'numeric', month: 'numeric' }).formatToParts(new Date());
  const g = t => +p.find(x => x.type === t).value;
  return M[g('month') - 1] + ' ' + g('year');
};

/* Гибрид: если подключён фотоархив (archive-data.js), список журнала = новая статья + фотоархив с Тильды.
   Старые варианты A/B/C архив не подключают и работают на прежнем списке. */
window.JR_RUB.archive = 'Фотоархив';
window.JR[0].href = '_variants/journal/h-article.html';
if (window.JR_ARCH) window.JR = [window.JR[0], ...window.JR_ARCH.map(a => ({
  id: a.id, rub: 'archive', date: a.date, d: a.d, t: a.t, place: a.place, ph: a.ph, hero: a.hero,
  cov: a.ph[a.cov][0], img: a.ph[a.cov][0], href: '_variants/journal/h-archive.html?id=' + a.id
}))];
