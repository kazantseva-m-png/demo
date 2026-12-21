/* ТУК·ТУК — данные, режимы (розница / опт), корзина и заявка */
const P = [
  { id: 'raduga',      name: 'Радуга-арка',          age: 1, skills: ['logic', 'fantasy'], r: 1890, o: 1050, k: 6,  size: '28 × 14 × 7 см', w: '0,9 кг', about: 'Семь дуг из бука, которые можно собрать радугой, построить туннель, мостик или колыбельку для куклы.' },
  { id: 'piramidka',   name: 'Пирамидка',             age: 0, skills: ['motor', 'logic'],   r: 990,  o: 540,  k: 10, size: 'высота 21 см',   w: '0,45 кг', about: 'Шесть колец на стержне: учит сравнивать по размеру и цвету, а бусина сверху — первая победа малыша.' },
  { id: 'sorter',      name: 'Сортер-домик',          age: 1, skills: ['logic', 'motor'],   r: 1490, o: 820,  k: 6,  size: '16 × 14 × 18 см', w: '0,7 кг', about: 'Домик с крышей, четыре окошка-формы и пять фигурок: круг, квадрат, треугольник, звезда и цилиндр.' },
  { id: 'pogremushka', name: 'Погремушка-грызунок',   age: 0, skills: ['motor', 'senses'],  r: 590,  o: 310,  k: 12, size: 'Ø 9 см',          w: '0,08 кг', about: 'Лёгкое кольцо с бусинами: тихо постукивает, удобно держать и безопасно грызть, когда режутся зубки.' },
  { id: 'utenok',      name: 'Каталка «Утёнок»',      age: 1, skills: ['motor'],            r: 1290, o: 690,  k: 8,  size: '18 × 9 × 15 см',  w: '0,4 кг', about: 'Утёнок на колёсах со шнурком: спутник первых шагов, катится тихо и не царапает пол.' },
  { id: 'mashinka',    name: 'Машинка с водителем',   age: 1, skills: ['fantasy', 'motor'], r: 890,  o: 470,  k: 10, size: '14 × 8 × 9 см',   w: '0,25 кг', about: 'Гладкая машинка с крупными колёсами и съёмным человечком — для первых сюжетных игр.' },
  { id: 'balansir',    name: 'Балансир',              age: 2, skills: ['motor'],            r: 4990, o: 2900, k: 2,  size: '80 × 30 × 25 см', w: '3,2 кг', about: 'Изогнутая доска из гнутой фанеры: качели, горка, мостик и тренажёр равновесия в одном.' },
  { id: 'ramka',       name: 'Рамка-вкладыш «Звери»', age: 1, skills: ['logic', 'speech'],  r: 790,  o: 420,  k: 10, size: '22 × 22 см',      w: '0,35 кг', about: 'Пять зверей с ручками-кнопками: находим, называем, вкладываем на место.' },
  { id: 'shnurovka',   name: 'Шнуровка «Яблоко»',     age: 3, skills: ['motor', 'focus'],   r: 690,  o: 360,  k: 10, size: '17 × 18 см',      w: '0,2 кг', about: 'Яблоко с дырочками и червячок на шнурке: готовит руку к письму и учит усидчивости.' },
  { id: 'kubiki',      name: 'Кубики с узорами',      age: 1, skills: ['logic', 'fantasy'], r: 1190, o: 640,  k: 6,  size: '9 кубиков по 4 см', w: '0,5 кг', about: 'Девять кубиков с пастельными узорами: строим башни, собираем картинку, ищем пары.' },
  { id: 'schety',      name: 'Счёты',                 age: 3, skills: ['logic', 'focus'],   r: 1390, o: 760,  k: 6,  size: '26 × 12 × 28 см', w: '0,8 кг', about: 'Пять рядов по десять бусин: первый счёт, «больше — меньше» и простые задачки.' },
  { id: 'konstruktor', name: 'Конструктор «Домик»',   age: 2, skills: ['fantasy', 'logic'], r: 1590, o: 870,  k: 6,  size: '8 деталей',       w: '0,6 кг', about: 'Восемь крупных деталей и деревце: строим домик, башню или целый двор.' },
  { id: 'yula',        name: 'Юла, набор из двух',    age: 3, skills: ['motor', 'focus'],   r: 450,  o: 230,  k: 12, size: 'высота 7 см',     w: '0,1 кг', about: 'Две полосатые юлы: тренируют пальчики и превращаются в соревнование «чья дольше».' },
  { id: 'biziboard',   name: 'Бизиборд на подставке', age: 1, skills: ['motor', 'logic'],   r: 3490, o: 1990, k: 2,  size: '35 × 28 см',      w: '1,6 кг', about: 'Шестерёнки, дверка со щеколдой, бусины и задвижка — всё, что так хочется покрутить.' },
];
const SK = { motor: 'Моторика', logic: 'Логика', fantasy: 'Фантазия', speech: 'Речь', focus: 'Внимание', senses: 'Ощущения' };
const AGE = ['0+', '1+', '2+', '3+'];
const TINT = ['#F6E3E4', '#FBEBDD', '#F8F0D6', '#E3EEE4', '#E1EBF5', '#ECE5F5'];
const ENGRAVE = 390;
const fmt = n => Math.round(n).toLocaleString('ru-RU').replace(/,/g, ' ') + ' ₽';
const byId = id => P.find(p => p.id === id) || P[0];
const tintOf = id => TINT[P.findIndex(p => p.id === id) % TINT.length];

/* ---------- режим ---------- */
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
let MODE = new URLSearchParams(location.search).get('mode') || store.get('tuk_mode', 'retail');
if (MODE !== 'opt') MODE = 'retail';
let AUTH = store.get('tuk_auth', false), WANT_LOGIN = false;
if (MODE === 'opt' && !AUTH) { MODE = 'retail'; WANT_LOGIN = true; }
function setMode(m) {
  if (m === 'opt' && !AUTH) { openLogin(); return; }
  MODE = m; store.set('tuk_mode', m);
  document.documentElement.dataset.mode = m;
  document.querySelectorAll('[data-setmode]').forEach(b => b.classList.toggle('on', b.dataset.setmode === m));
  document.dispatchEvent(new CustomEvent('mode'));
  renderBag();
}
document.documentElement.dataset.mode = MODE;

/* ---------- корзина (розница) и заявка (опт) ---------- */
let CART = store.get('tuk_cart', []), REQ = store.get('tuk_req', {});
const save = () => { store.set('tuk_cart', CART); store.set('tuk_req', REQ); renderBag(); };
function addCart(id, qty = 1, engrave = '') {
  const it = CART.find(x => x.id === id && (x.e || '') === engrave);
  if (it) it.q += qty; else CART.push({ id, q: qty, e: engrave });
  save(); bump();
}
function addReq(id, packs = 1) { const p = byId(id); REQ[id] = (REQ[id] || 0) + p.k * packs; save(); bump(); }
const cartSum = () => CART.reduce((s, x) => s + (byId(x.id).r + (x.e ? ENGRAVE : 0)) * x.q, 0);
const reqSum = () => Object.entries(REQ).reduce((s, [id, q]) => s + byId(id).o * q, 0);
const TIERS = [{ from: 0, d: 0 }, { from: 50000, d: .05 }, { from: 150000, d: .10 }];
const MIN_OPT = 15000;
const disc = s => TIERS.filter(t => s >= t.from).pop().d;
const bagCount = () => MODE === 'opt' ? Object.keys(REQ).length : CART.reduce((s, x) => s + x.q, 0);

/* ---------- звук «тук» ---------- */
let AC = null;
function knock(pitch = 1) {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(), f = AC.createBiquadFilter();
    o.type = 'triangle'; o.frequency.setValueAtTime(420 * pitch, t); o.frequency.exponentialRampToValueAtTime(140 * pitch, t + .08);
    f.type = 'lowpass'; f.frequency.value = 1400;
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.5, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + .16);
    o.connect(f); f.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + .18);
  } catch (e) {}
}

/* ---------- шапка, подвал, шторка ---------- */
function mountChrome(page) {
  const h = document.createElement('header'); h.className = 'nav';
  h.innerHTML = `
   <a class="logo" href="index.html" aria-label="ТУК·ТУК — на главную"><span class="lb">ТУК</span><i>·</i><span class="lb">ТУК</span></a>
   <nav class="links"><a href="index.html#catalog">Каталог</a><a href="index.html#factory">Фабрика</a><a class="only-r" href="index.html#gift">Подарок</a><a class="only-o" href="index.html#opt">Условия опта</a><a href="index.html#faq">Доставка</a></nav>
   <div class="seg" role="tablist" aria-label="Режим сайта"><button data-setmode="retail">Родителям</button><button data-setmode="opt">Оптовикам</button></div>
   <button class="acct only-o" id="acct" aria-label="Кабинет партнёра"><span>МР</span><em>Магазин «Радость»</em></button>
   <button class="bag" id="bagBtn" aria-label="Корзина"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><b id="bagN"></b></button>`;
  document.body.prepend(h);
  h.querySelectorAll('[data-setmode]').forEach(b => b.onclick = () => setMode(b.dataset.setmode));

  const f = document.createElement('footer'); f.className = 'foot';
  f.innerHTML = `<div class="fw">
    <div><a class="logo" href="index.html"><span class="lb">ТУК</span><i>·</i><span class="lb">ТУК</span></a><p>Фабрика деревянных игрушек.<br>Демо-сайт: фабрика и товары вымышленные.</p></div>
    <div><h4>Покупателям</h4><a href="index.html#catalog">Каталог</a><a href="index.html#gift">Подобрать подарок</a><a href="index.html#engrave">Гравировка имени</a></div>
    <div><h4>Партнёрам</h4><a href="index.html?mode=opt#opt">Условия опта</a><a href="index.html?mode=opt#mp">Для селлеров маркетплейсов</a><a href="index.html?mode=opt#price">Скачать прайс</a></div>
    <div><h4>Связь</h4><a href="#" onclick="return false">Telegram</a><a href="#" onclick="return false">VK</a><a href="#" onclick="return false">opt@tuk-tuk.demo</a></div>
   </div><div class="fb"><span>© 2026 ТУК·ТУК</span><span>Сайт — пример работы tereshina-m.ru</span></div>`;
  document.body.append(f);

  const d = document.createElement('aside'); d.className = 'drawer'; d.id = 'drawer';
  d.innerHTML = `<div class="shade" data-x></div><div class="panel" role="dialog" aria-label="Корзина"><div class="dh"><h3 id="dT"></h3><button class="x" data-x aria-label="Закрыть">✕</button></div><div class="di" id="dI"></div><div class="df" id="dF"></div></div>`;
  document.body.append(d);
  d.addEventListener('click', e => { if (e.target.closest('[data-x]')) d.classList.remove('open'); });
  document.getElementById('bagBtn').onclick = () => d.classList.add('open');
  addEventListener('keydown', e => { if (e.key === 'Escape') d.classList.remove('open'); });

  const tt = document.createElement('button'); tt.className = 'totop'; tt.setAttribute('aria-label', 'Наверх');
  tt.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  tt.onclick = () => scrollTo({ top: 0, behavior: 'smooth' }); document.body.append(tt);
  addEventListener('scroll', () => { h.classList.toggle('solid', scrollY > 8); tt.classList.toggle('on', scrollY > innerHeight * .8); }, { passive: true });

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .1 });
  window.reveal = root => (root || document).querySelectorAll('.rv:not(.in)').forEach(el => io.observe(el));
  reveal();
  /* окно входа для оптовиков */
  const lg = document.createElement('div'); lg.className = 'login'; lg.id = 'login';
  lg.innerHTML = `<div class="shade" data-lx></div><form class="lbox" id="lform" autocomplete="off">
    <button type="button" class="x" data-lx aria-label="Закрыть">✕</button>
    <div class="lhead"><span class="logo"><span class="lb">ТУК</span><i>·</i><span class="lb">ТУК</span></span><h3>Вход для партнёров</h3><p>Оптовые цены и заявки доступны после входа.</p></div>
    <label>E-mail<input type="email" value="zakaz@radost-shop.demo" required></label>
    <label>Пароль<span class="pw"><input type="password" id="lpw" value="radost2026" required><button type="button" id="lshow" aria-label="Показать пароль">👁</button></span></label>
    <div class="lrow"><label class="rem"><input type="checkbox" checked> Запомнить меня</label><a href="#" id="lforgot">Забыли пароль?</a></div>
    <button class="btn full" id="lgo">Войти</button>
    <p class="lreg">Ещё не партнёр? <a href="#" id="lreg">Зарегистрироваться</a></p>
    <p class="lmsg" id="lmsg"></p></form>`;
  document.body.append(lg);
  lg.addEventListener('click', e => { if (e.target.closest('[data-lx]')) lg.classList.remove('open'); });
  document.getElementById('lshow').onclick = () => { const p = document.getElementById('lpw'); p.type = p.type === 'password' ? 'text' : 'password'; };
  const msg = t => { const m = document.getElementById('lmsg'); m.textContent = t; m.classList.add('on'); };
  document.getElementById('lforgot').onclick = e => { e.preventDefault(); msg('Ссылка для восстановления отправлена на почту. Это демо 🙂'); };
  document.getElementById('lreg').onclick = e => { e.preventDefault(); msg('Регистрация: ИНН, название компании и телефон — менеджер подтвердит за 1 день. В демо мы уже зарегистрировали вас 🙂'); };
  document.getElementById('lform').onsubmit = e => { e.preventDefault(); const b = document.getElementById('lgo'); b.disabled = true; b.innerHTML = '<i class="spin"></i>Входим…';
    setTimeout(() => { AUTH = true; store.set('tuk_auth', true); lg.classList.remove('open'); b.disabled = false; b.textContent = 'Войти'; setMode('opt'); }, 700); };
  document.getElementById('acct').onclick = () => { if (confirmOut()) { AUTH = false; store.set('tuk_auth', false); setMode('retail'); } };

  setMode(MODE);
  if (WANT_LOGIN) openLogin();
}
function openLogin() { const l = document.getElementById('login'); if (!l) { WANT_LOGIN = true; return; } document.getElementById('lmsg').classList.remove('on'); l.classList.add('open'); }
function confirmOut() { const a = document.getElementById('acct'); if (a.classList.contains('ask')) return true; a.classList.add('ask'); a.querySelector('em').textContent = 'Выйти?'; setTimeout(() => { a.classList.remove('ask'); a.querySelector('em').textContent = 'Магазин «Радость»'; }, 2500); return false; }
function bump() { const b = document.getElementById('bagBtn'); if (!b) return; b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); knock(1.2); }

function renderBag() {
  const n = document.getElementById('bagN'); if (n) { const c = bagCount(); n.textContent = c; n.classList.toggle('on', c > 0); }
  const T = document.getElementById('dT'), I = document.getElementById('dI'), F = document.getElementById('dF'); if (!T) return;
  if (MODE === 'opt') {
    T.textContent = 'Заявка на опт';
    const ids = Object.keys(REQ);
    if (!ids.length) { I.innerHTML = `<div class="empty"><p>В заявке пока пусто.</p><a class="btn" href="index.html#catalog" data-x>Выбрать игрушки</a></div>`; F.innerHTML = ''; return; }
    I.innerHTML = ids.map(id => { const p = byId(id), q = REQ[id]; return `<div class="ci"><a class="cim" href="product.html?id=${id}" style="background:${tintOf(id)}"><img src="img/${id}.webp" alt=""></a>
      <div class="cinf"><b>${p.name}</b><span>${fmt(p.o)} × ${q} шт · кратность ${p.k}</span><div class="qty"><button data-r="${id}" data-d="-1" aria-label="Меньше">−</button><span>${q / p.k} уп.</span><button data-r="${id}" data-d="1" aria-label="Больше">+</button></div></div><b>${fmt(p.o * q)}</b></div>`; }).join('');
    const s = reqSum(), dd = disc(s), left = MIN_OPT - s;
    F.innerHTML = `<div class="row"><span>Сумма</span><span>${fmt(s)}</span></div>${dd ? `<div class="row ok"><span>Скидка ${dd * 100}%</span><span>−${fmt(s * dd)}</span></div>` : ''}
      <div class="row tot"><span>Итого</span><span>${fmt(s * (1 - dd))}</span></div>
      ${left > 0 ? `<p class="hint">До минимального заказа осталось ${fmt(left)}</p>` : `<p class="hint">${s < 50000 ? 'Ещё ' + fmt(50000 - s) + ' — и скидка 5%' : s < 150000 ? 'Ещё ' + fmt(150000 - s) + ' — и скидка 10%' : 'Максимальная скидка 10% ✓'}</p>`}
      <form class="rq" onsubmit="event.preventDefault();this.innerHTML='<p class=&quot;hint&quot; style=&quot;font-size:15px&quot;>Заявка принята! Это демо — менеджер не позвонит 🙂</p>'">
        <input required placeholder="Компания или ИП" aria-label="Компания"><input required placeholder="Телефон" type="tel" aria-label="Телефон">
        <button class="btn full" ${left > 0 ? 'disabled' : ''}>Отправить заявку</button></form>`;
    I.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const id = b.dataset.r, p = byId(id); REQ[id] += p.k * +b.dataset.d; if (REQ[id] <= 0) delete REQ[id]; save(); });
  } else {
    T.textContent = 'Корзина';
    if (!CART.length) { I.innerHTML = `<div class="empty"><p>Пока пусто.</p><a class="btn" href="index.html#catalog" data-x>Выбрать игрушку</a></div>`; F.innerHTML = ''; return; }
    I.innerHTML = CART.map((x, i) => { const p = byId(x.id); return `<div class="ci"><a class="cim" href="product.html?id=${x.id}" style="background:${tintOf(x.id)}"><img src="img/${x.id}.webp" alt=""></a>
      <div class="cinf"><b>${p.name}</b><span>${x.e ? 'Гравировка «' + x.e + '»' : 'Без гравировки'}</span><div class="qty"><button data-c="${i}" data-d="-1" aria-label="Меньше">−</button><span>${x.q}</span><button data-c="${i}" data-d="1" aria-label="Больше">+</button></div></div><b>${fmt((p.r + (x.e ? ENGRAVE : 0)) * x.q)}</b></div>`; }).join('');
    const s = cartSum(), dl = s >= 3000 ? 0 : 290;
    F.innerHTML = `<div class="row"><span>Доставка</span><span>${dl ? fmt(dl) : 'бесплатно'}</span></div><div class="row tot"><span>Итого</span><span>${fmt(s + dl)}</span></div>
      <button class="btn full" onclick="this.textContent='Это демо — оплата не работает 🙂'">Оформить заказ</button>
      <p class="hint">${dl ? 'До бесплатной доставки ' + fmt(3000 - s) : 'Доставка от фабрики бесплатно'} · подарочная упаковка в подарок</p>`;
    I.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { const i = +b.dataset.c; CART[i].q += +b.dataset.d; if (CART[i].q <= 0) CART.splice(i, 1); save(); });
  }
}

/* карточка товара в сетке — общий шаблон */
function cardHTML(p, i) {
  return `<article class="pc rv d${i % 4}" data-age="${p.age}" data-sk="${p.skills.join(' ')}">
   <a class="pim" href="product.html?id=${p.id}" style="background:${tintOf(p.id)}"><img src="img/${p.id}.webp" alt="${p.name}" loading="lazy"><span class="age">${AGE[p.age]}</span></a>
   <div class="pin"><a href="product.html?id=${p.id}"><b>${p.name}</b></a><span class="sk">${p.skills.map(s => SK[s]).join(' · ')}</span>
    <div class="pr only-r"><b>${fmt(p.r)}</b></div>
    <div class="pr only-o"><b>${fmt(p.o)}</b><span>опт · кратность ${p.k} шт</span></div>
    <div class="pact only-r"><button class="btn sm" data-add="${p.id}">В корзину</button><a class="mp" href="#" onclick="return false" title="Этот товар на Wildberries">WB</a><a class="mp" href="#" onclick="return false" title="Этот товар на Ozon">Ozon</a></div>
    <div class="pact only-o"><button class="btn sm" data-req="${p.id}">+ ${p.k} шт в заявку</button></div>
   </div></article>`;
}
function wireCards(root) {
  root.addEventListener('click', e => {
    const a = e.target.closest('[data-add]'), r = e.target.closest('[data-req]');
    if (a) { addCart(a.dataset.add); flash(a, 'Добавлено'); }
    if (r) { addReq(r.dataset.req); flash(r, 'В заявке'); }
  });
}
function flash(b, t) { const o = b.textContent; b.classList.add('ok'); b.textContent = t; setTimeout(() => { b.classList.remove('ok'); b.textContent = o; }, 1300); }
