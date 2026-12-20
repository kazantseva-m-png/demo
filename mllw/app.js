/* MLLW — общие данные, шапка, корзина */
const PRICE = 4990;
const fmt = n => n.toLocaleString('ru-RU').replace(/,/g, ' ') + ' ₽';
const COLORS = [
  { id: 'rose',   name: 'Роза',    hex: '#F2BCCA', phrase: 'Спокойно',           sub: 'MLLW · дроп 01',       temp: 'warm',  mood: 'Когда всё бесит, но вы держитесь.' },
  { id: 'sky',    name: 'Небо',    hex: '#A9C2EC', phrase: 'Не сегодня',         sub: 'статус:',              temp: 'cool',  mood: 'Вежливый отказ от всего лишнего.' },
  { id: 'sage',   name: 'Шалфей',  hex: '#AACBB1', phrase: 'Выдохни',            sub: 'и продолжай',          temp: 'cool',  mood: 'Напоминание самому себе — на груди.' },
  { id: 'butter', name: 'Сливки',  hex: '#F3E19A', phrase: 'Ещё 5 минут',        sub: 'MLLW · режим пледа',   temp: 'warm',  mood: 'Для тех, кто любит утро, но не очень.' },
  { id: 'lilac',  name: 'Лаванда', hex: '#CABAEC', phrase: 'Не будить',          sub: 'внимание:',            temp: 'cool',  mood: 'Официальная табличка на двери сна.' },
  { id: 'peach',  name: 'Персик',  hex: '#F6C6A6', phrase: 'Обними',             sub: 'меня, я мягкое',       temp: 'warm',  mood: 'Худи, которое само просит объятий.' },
  { id: 'oat',    name: 'Овёс',    hex: '#E8DAC2', phrase: 'Всё будет хорошо',   sub: 'проверено MLLW',       temp: 'neutral', mood: 'Тёплая поддержка на каждый день.' },
  { id: 'cloud',  name: 'Облако',  hex: '#D9DBE1', phrase: 'На паузе',           sub: '|| вернусь позже',     temp: 'neutral', mood: 'Перерыв, который видно издалека.' },
];
const SIZES = ['S', 'M', 'L', 'XL'];
const byId = id => COLORS.find(c => c.id === id) || COLORS[0];
const tint = (h, k) => { const n = parseInt(h.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255, f = c => Math.round(c + (255 - c) * k); return `rgb(${f(r)},${f(g)},${f(b)})`; };

/* ---------- корзина (localStorage может быть недоступен — тогда живём в памяти) ---------- */
let CART = [];
try { CART = JSON.parse(localStorage.getItem('mllw_cart') || '[]'); } catch (e) { CART = []; }
const saveCart = () => { try { localStorage.setItem('mllw_cart', JSON.stringify(CART)); } catch (e) {} renderCart(); };
function addToCart(id, size, text) {
  const it = CART.find(x => x.id === id && x.size === size && (x.text||'') === (text||''));
  if (it) it.qty++; else CART.push({ id, size, qty: 1, text: text || '' });
  saveCart(); bumpCart();
}
const cartCount = () => CART.reduce((s, x) => s + x.qty, 0);
const CUSTOM = 990;
const itemPrice = x => PRICE + (x.text ? CUSTOM : 0);
const cartSum = () => CART.reduce((s, x) => s + itemPrice(x) * x.qty, 0);

/* ---------- шапка и подвал ---------- */
function mountChrome(active) {
  const h = document.createElement('header');
  h.className = 'nav' + (active === 'home' ? ' nav-home' : '');
  h.innerHTML = `
    <a class="logo" href="index.html" aria-label="MLLW — на главную"><i></i>MLLW</a>
    <nav class="links">
      <a href="catalog.html" ${active === 'catalog' ? 'class="on"' : ''}>Каталог</a>
      <a href="index.html#colors">Цвета</a>
      <a href="index.html#about">О бренде</a>
      <a href="index.html#faq">Доставка</a>
    </nav>
    <button class="cartbtn" id="cartbtn" aria-label="Корзина"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><b id="cnt"></b></button>`;
  document.body.prepend(h);

  const f = document.createElement('footer');
  f.className = 'foot';
  f.innerHTML = `
    <div class="fwrap">
      <div><a class="logo" href="index.html"><i></i>MLLW</a><p class="muted">Мягкие худи с характером.<br>Демо-сайт: бренд и товары вымышленные.</p></div>
      <div><h4>Магазин</h4><a href="catalog.html">Все худи</a><a href="product.html?c=rose">Новинка — Роза</a><a href="index.html#size">Таблица размеров</a></div>
      <div><h4>Помощь</h4><a href="index.html#faq">Доставка и оплата</a><a href="index.html#faq">Обмен и возврат</a><a href="index.html#faq">Уход за худи</a></div>
      <div><h4>Мы в сети</h4><a href="#" onclick="return false">Telegram</a><a href="#" onclick="return false">VK</a><a href="#" onclick="return false">Pinterest</a></div>
    </div>
    <div class="fbot"><span>© 2026 MLLW</span><span class="muted">Сайт — пример работы tereshina-m.ru</span></div>`;
  document.body.append(f);

  const d = document.createElement('aside');
  d.className = 'drawer'; d.id = 'drawer';
  d.innerHTML = `<div class="dshade" data-close></div>
    <div class="dpanel" role="dialog" aria-label="Корзина">
      <div class="dhead"><h3>Корзина</h3><button class="x" data-close aria-label="Закрыть">✕</button></div>
      <div class="ditems" id="ditems"></div>
      <div class="dfoot" id="dfoot"></div>
    </div>`;
  document.body.append(d);
  d.addEventListener('click', e => { if (e.target.closest('[data-close]')) d.classList.remove('open'); });
  document.getElementById('cartbtn').onclick = () => d.classList.add('open');
  addEventListener('keydown', e => { if (e.key === 'Escape') d.classList.remove('open'); });
  renderCart();

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));
  const tt = document.createElement('button'); tt.className = 'totop'; tt.setAttribute('aria-label', 'Наверх');
  tt.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  tt.onclick = () => scrollTo({ top: 0, behavior: 'smooth' }); document.body.append(tt);
  addEventListener('scroll', () => { h.classList.toggle('solid', scrollY > 10); tt.classList.toggle('on', scrollY > innerHeight * 0.8); }, { passive: true });
}

function renderCart() {
  const n = cartCount(), b = document.getElementById('cnt');
  if (b) { b.textContent = n; b.classList.toggle('on', n > 0); }
  const box = document.getElementById('ditems'), ft = document.getElementById('dfoot');
  if (!box) return;
  if (!CART.length) {
    box.innerHTML = `<div class="empty"><p>Пока пусто.</p><a class="btn" href="catalog.html">Выбрать худи</a></div>`;
    ft.innerHTML = ''; return;
  }
  box.innerHTML = CART.map((x, i) => { const c = byId(x.id); return `
    <div class="ci"><a class="cimg" href="product.html?c=${c.id}" style="background:${tint(c.hex, .45)}"><img src="img/${c.id}${x.text ? '_plain' : ''}.webp" alt=""></a>
      <div class="cinfo"><b>Худи ${c.name}</b><span class="muted">«${x.text || c.phrase}»${x.text ? ' — своя надпись' : ''} · ${x.size}</span>
        <div class="qty"><button data-q="${i}" data-d="-1" aria-label="Меньше">−</button><span>${x.qty}</span><button data-q="${i}" data-d="1" aria-label="Больше">+</button></div></div>
      <b class="cp">${fmt(itemPrice(x) * x.qty)}</b></div>`; }).join('');
  const sum = cartSum();
  ft.innerHTML = `<div class="row"><span>Доставка</span><span>${sum >= 9000 ? 'бесплатно' : '350 ₽'}</span></div>
    <div class="row tot"><span>Итого</span><span>${fmt(sum + (sum >= 9000 ? 0 : 350))}</span></div>
    <button class="btn full" onclick="this.textContent='Это демо — оформление не работает 🙂'">Оформить заказ</button>
    <p class="muted small">Бесплатная доставка от 9 000 ₽ — это два худи.</p>`;
  box.querySelectorAll('[data-q]').forEach(bt => bt.onclick = () => {
    const i = +bt.dataset.q; CART[i].qty += +bt.dataset.d; if (CART[i].qty <= 0) CART.splice(i, 1); saveCart();
  });
}
function bumpCart() { const c = document.getElementById('cartbtn'); if (!c) return; c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }

/* ---------- мини-выбор размера для быстрых кнопок ---------- */
function sizePop(anchor, id) {
  document.querySelectorAll('.pop').forEach(p => p.remove());
  const p = document.createElement('div'); p.className = 'pop';
  p.innerHTML = SIZES.map(s => `<button>${s}</button>`).join('');
  anchor.parentElement.append(p);
  p.querySelectorAll('button').forEach(b => b.onclick = e => { e.preventDefault(); e.stopPropagation(); addToCart(id, b.textContent); p.innerHTML = '<span>Добавлено</span>'; setTimeout(() => p.remove(), 1100); });
  setTimeout(() => addEventListener('click', function off(e) { if (!p.contains(e.target)) { p.remove(); removeEventListener('click', off); } }), 0);
}

/* горизонтальная лента: стрелки + перетаскивание мышкой */
function railify(rail, prev, next) {
  const step = () => rail.clientWidth * 0.8;
  const upd = () => { prev.disabled = rail.scrollLeft < 4; next.disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 4; };
  prev.onclick = () => rail.scrollBy({ left: -step(), behavior: 'smooth' });
  next.onclick = () => rail.scrollBy({ left: step(), behavior: 'smooth' });
  rail.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  rail.classList.add('grab');
  let sx = 0, sl = 0, down = false, moved = false;
  rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = rail.scrollLeft; });
  addEventListener('pointermove', e => { if (!down) return; const d = e.clientX - sx; if (Math.abs(d) > 5) { moved = true; rail.classList.add('dragging'); } rail.scrollLeft = sl - d; });
  addEventListener('pointerup', () => { if (!down) return; down = false; setTimeout(() => rail.classList.remove('dragging'), 0); if (moved) { const w = rail.firstElementChild.getBoundingClientRect().width + 16; rail.scrollTo({ left: Math.round(rail.scrollLeft / w) * w, behavior: 'smooth' }); } });
  rail.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } }, true);
  rail.addEventListener('dragstart', e => e.preventDefault());
}
