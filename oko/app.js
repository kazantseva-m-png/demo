/* OKO — демо-сайт очков. Бренд, товары и цены демонстрационные. */
const LENS={
  yel:{n:'Жёлтая',c:'#F2C230'},grey:{n:'Серая',c:'#5C6068'},brown:{n:'Коричневая',c:'#8A5426'},
  blue:{n:'Синее зеркало',c:'#2F7FE0'},fire:{n:'Огненное зеркало',c:'#F0632A'},gold:{n:'Золотое зеркало',c:'#B9C23A'},
  silver:{n:'Серебряное зеркало',c:'#C9CED4'},smoke:{n:'Дымчатая',c:'#6E737B'},grad:{n:'Серый градиент',c:'#55595F'},
  pink:{n:'Розовая',c:'#E7A3A0'},lblue:{n:'Голубая',c:'#9DB7D6'},clear:{n:'Прозрачная',c:'#E4E6E9'}
};
/* id, name, kind, lens, cats, price, [photo of product, photo on a person] */
const RAW=[
 ['m10','ФАРА','Для водителя','yel','men drive night',3490,'m10_1','m10_2','Хит'],
 ['m1','ТРАССА','Квадратные','brown','men drive',3490,'m1_1','m1_2'],
 ['m2','ОКЕАН','Квадратные','blue','men mirror sun',3690,'m2_1','m2_2'],
 ['m3','ЯНТАРЬ','Квадратные','brown','men drive',3690,'m3_2','m3_1'],
 ['m4','ЛАГУНА','Квадратные','blue','men mirror sun',3690,'m4_1','m4_2'],
 ['m5','КАРБОН','Квадратные','grey','men drive city',3490,'m5_2','m5_1'],
 ['m6','ГОРИЗОНТ','Щиток','grey','men city sun',3990,'m6_2','m6_1'],
 ['m7','ПЕСОК','Квадратные','brown','men drive',3290,'m7_2','m7_1'],
 ['m8','ПИЛОТ','Авиаторы, металл','grey','men city sun',4290,'m8_2','m8_1'],
 ['m9','ГРАФИТ','Квадратные','grey','men drive',3290,'m9_1','m9_2'],
 ['m11','СУМЕРКИ','Для водителя','yel','men drive night',3290,'m11_2','m11_1'],
 ['m12','ТУМАН','Для водителя','yel','men drive night',3490,'m12_2','m12_1'],
 ['m13','ЩИТ','Щиток','grey','men sun',3990,'m13_1','m13_2'],
 ['m14','СНЕГ','Щиток, белая оправа','grey','men sun city',3990,'m14_1','m14_2'],
 ['m15','ЗАКАТ','Щиток','fire','men mirror sun sport',4290,'m15_2','m15_1','Новинка'],
 ['m16','ЛАЙМ','Щиток, прозрачная оправа','gold','men mirror sun',4290,'m16_1','m16_2'],
 ['m17','КРИСТАЛЛ','С боковыми шторками','silver','men mirror sun',4590,'m17_1','m17_2'],
 ['m18','ТАБАК','Черепаховая оправа','brown','men city',3990,'m18_2','m18_1'],
 ['m19','РАЛЛИ','Щиток','brown','men drive',4290,'m19_1','m19_2'],
 ['m20','АРКТИКА','Щиток, белая оправа','grey','men drive sun',3990,'m20_2','m20_1'],
 ['m21','ЛУЧ','Для водителя','yel','men drive night',3290,'m21_2','m21_1'],
 ['m22','МАГИСТРАЛЬ','Квадратные','brown','men drive',3290,'m22_2','m22_1'],
 ['m23','ГОРОД','Квадратные','grey','men drive city',3290,'m23_2','m23_1'],
 ['m24','НОЧЬ','Для водителя','yel','men drive night',3290,'m24_1','m24_2'],
 ['m25','КАНЬОН','Квадратные','brown','men drive',3290,'m25_1','m25_2'],
 ['m26','АСФАЛЬТ','Квадратные','grey','men drive',3290,'m26_1','m26_2'],
 ['m27','ГРАНЬ','Металл','grey','men city',4490,'m27_2','m27_1'],
 ['u1','ДУЭТ','Унисекс','brown','uni city',3290,'u1_2','u1_1'],
 ['u2','ТЕНЬ','Унисекс','grey','uni city drive',3290,'u2_2','u2_1'],
 ['u3','КОФЕ','Унисекс','brown','uni city drive',3290,'u3_2','u3_1'],
 ['u4','ВОЛНА','Унисекс','blue','uni mirror sun',3490,'u4_2','u4_1'],
 ['u5','ПОЛНОЧЬ','Унисекс','grey','uni city',3290,'u5_2','u5_1'],
 ['u6','ЛИМОН','Унисекс','yel','uni night drive',3290,'u6_2','u6_1'],
 ['u7','ЛИНИЯ','Унисекс, щиток','grey','uni city sun',3690,'u7_2','u7_1'],
 ['u8','КАРАМЕЛЬ','Унисекс','brown','uni city drive',3290,'u8_2','u8_1'],
 ['u9','БРИЗ','Унисекс','blue','uni mirror sun',3490,'u9_2','u9_1'],
 ['u10','ПЛАН','Унисекс','grey','uni city sun',3490,'u10_2','u10_1'],
 ['u11','КВАДРАТ','Унисекс','grey','uni city drive',3290,'u11_1','u11_2'],
 ['s1','ТЕМП','Спорт','smoke','sport sun',3790,'s1_2','s1_1'],
 ['s2','СПРИНТ','Спорт','smoke','sport sun',3790,'s2_2','s2_1'],
 ['s3','ФИНИШ','Спорт','smoke','sport sun',3790,'s3_2','s3_1'],
 ['w1','ЛУНА','Женские','grad','women city',3290,'w1_1','w1_2'],
 ['w2','РОЗА','Женские, круглые','pink','women city',3490,'w2_2','w2_1'],
 ['w3','ВЕРА','Женские, навигатор','lblue','women city',3490,'w3_2','w3_1'],
 ['w4','КАДР','Оправа','clear','women optic',2490,'w4_2','w4_1'],
 ['w5','СТРОКА','Оправа','clear','women optic',2490,'w5_2','w5_1'],
 ['w6','ГЛАВА','Оправа','clear','women optic',2690,'w6_2','w6_1'],
 ['w7','ВИШНЯ','Оправа','clear','women optic',2690,'w7_2','w7_1'],
 ['w8','СЛИВА','Оправа','clear','women optic',2690,'w8_1','w8_2']
];
const DESC={
  yel:'Жёлтая поляризационная линза для вечерней дороги, дождя и тумана: меньше бликов от мокрого асфальта и фар встречных машин, картинка контрастнее.',
  grey:'Серая поляризационная линза приглушает яркий свет и не искажает цвета: светофор и разметка остаются своими цветами.',
  brown:'Коричневая поляризационная линза — теплее и контрастнее серой. Хороша для трассы и переменной облачности.',
  blue:'Синее зеркальное покрытие отражает часть света ещё до глаз. Для воды, снега и яркого солнца.',
  fire:'Огненное зеркало заметно издалека и хорошо работает на ярком солнце.',
  gold:'Золотое зеркальное покрытие на прозрачной оправе — для яркого солнца и отпуска.',
  silver:'Серебряное зеркало и боковые шторки защищают от света сбоку — удобно у воды и в горах.',
  smoke:'Лёгкая безободковая модель с дымчатой линзой. Держится на бегу и под велошлемом.',
  grad:'Градиентная линза: сверху темнее, снизу светлее — удобно смотреть в телефон.',
  pink:'Тонкий металл и розовая линза — летние очки на каждый день.',
  lblue:'Черепаховая оправа и светло-голубая линза: больше аксессуар, чем защита от солнца.',
  clear:'Оправа с прозрачными линзами. Можно носить как есть или вставить линзы по рецепту.'
};
const P=RAW.map(([id,name,kind,lens,cats,price,a,b,tag])=>({id,name,kind,lens,cat:cats.split(' '),price,imgs:[a,b],tag,scene:lens==='yel'?'fog':'sun',desc:DESC[lens]}));
const CATS=[['all','Все'],['men','Мужские'],['women','Женские'],['uni','Унисекс'],['drive','Для водителя'],['night','Ночь и туман'],['mirror','Зеркальные'],['sport','Спорт'],['optic','Оправы']];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rub=n=>n.toLocaleString('ru-RU')+' ₽';
const img=n=>'img/'+n+'.webp';
const byId=id=>P.find(p=>p.id===id);
const imgsOf=(p,v)=>p.vars?(p.vars.find(x=>x.k===v)||p.vars[0]).imgs:p.imgs;

/* storage */
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let CART=store.get('oko_cart',[]).filter(c=>P.some(p=>p.id===c.id));

/* toast */
function toast(t){let el=$('.toast');if(!el){el=document.createElement('div');el.className='toast';document.body.appendChild(el)}el.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),2200)}

/* cart */
function addToCart(id,v){const p=byId(id);v=v||(p.vars?p.vars[0].k:p.lens);const it=CART.find(x=>x.id===id&&x.v===v);if(it)it.q++;else CART.push({id,v,q:1});saveCart();toast(p.name+' — в корзине');bump()}
function saveCart(){store.set('oko_cart',CART);renderCart()}
function bump(){const e=$('.cartb em');if(!e)return;e.animate([{transform:'scale(1.5)'},{transform:'scale(1)'}],{duration:350})}
function renderCart(){
  const n=CART.reduce((a,b)=>a+b.q,0),e=$('.cartb em');if(e){e.textContent=n;e.classList.toggle('on',n>0)}
  const box=$('.drw .its');if(!box)return;
  if(!CART.length){box.innerHTML='<div class="emp">Пока пусто.<br>Загляните в каталог — там 49 моделей.</div>';$('.drw .bt').style.display='none';return}
  $('.drw .bt').style.display='';
  box.innerHTML=CART.map((c,i)=>{const p=byId(c.id);return `<div class="ci"><img src="${img(imgsOf(p,c.v)[0])}" alt=""><div><b>${p.name}</b><small>${LENS[c.v]?LENS[c.v].n+' линза':''}</small><span class="qty"><button data-q="${i}" data-d="-1">−</button><span>${c.q}</span><button data-q="${i}" data-d="1">+</button></span></div><div class="p">${rub(p.price*c.q)}</div></div>`}).join('');
  const sum=CART.reduce((a,c)=>a+byId(c.id).price*c.q,0);
  $('.drw .sum span:last-child').textContent=rub(sum);
  const g=$('.drw .gift');g.innerHTML=n>=2?'<b>Вторая пара −15%</b> применится при оформлении':'Добавьте вторую пару — <b>скидка 15%</b> на неё';
}
function initCart(){
  document.body.insertAdjacentHTML('beforeend',`<div class="ov"></div><aside class="drw" aria-label="Корзина"><div class="top">Корзина<button class="x" aria-label="Закрыть">✕</button></div><div class="its"></div><div class="bt"><div class="sum"><span>Итого</span><span></span></div><div class="gift"></div><button class="btn pri">Оформить заказ</button></div></aside><button class="totop" aria-label="Наверх"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>`);
  const open=o=>{$('.ov').classList.toggle('on',o);$('.drw').classList.toggle('on',o)};
  $$('.cartb').forEach(b=>b.onclick=()=>open(true));$('.ov').onclick=()=>open(false);$('.drw .x').onclick=()=>open(false);
  $('.drw .its').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const c=CART[+b.dataset.q];c.q+=+b.dataset.d;if(c.q<1)CART.splice(+b.dataset.q,1);saveCart()});
  $('.drw .bt .btn').onclick=()=>{toast('Это демо-сайт: оформление не настоящее 🙂')};
  const tt=$('.totop');addEventListener('scroll',()=>tt.classList.toggle('on',scrollY>900),{passive:true});tt.onclick=()=>scrollTo({top:0,behavior:'smooth'});
  renderCart();
}

/* reveal */
function initReveal(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});$$('.rv').forEach(el=>io.observe(el))}

/* ===== lens scope: look through glasses-shaped lens ===== */
const mir=p=>p.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g,(m,x,y)=>(400-+x)+' '+y);
const OUT_L='M14 18C14 12 18 10 26 10L176 10C186 10 191 15 190 24L186 64C182 112 165 134 128 136L88 136C52 136 34 118 26 86L16 36C15 28 14 22 14 18Z';
const IN_L='M32 30L172 30C176 30 178 33 177 38L174 66C170 104 156 124 127 126L90 126C60 126 45 110 39 84L31 40C30 34 30 30 32 30Z';
const OUT_R=mir(OUT_L),IN_R=mir(IN_L);
const MASK='data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 150"><path d="${IN_L}"/><path d="${IN_R}"/></svg>`);
function frameSVG(){return `<svg class="frame" viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg"><defs>
<linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3c41"/><stop offset=".18" stop-color="#16171a"/><stop offset="1" stop-color="#0a0a0b"/></linearGradient>
<linearGradient id="sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".32" stop-color="#fff" stop-opacity=".04"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset=".85" stop-color="#fff" stop-opacity=".07"/></linearGradient>
<filter id="in" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="3"/></filter>
<clipPath id="cl"><path d="${IN_L}"/><path d="${IN_R}"/></clipPath></defs>
<g clip-path="url(#cl)"><g fill="none" stroke="#000" stroke-opacity=".55" stroke-width="10" filter="url(#in)"><path d="${IN_L}"/><path d="${IN_R}"/></g><path d="${IN_L}" fill="url(#sh)"/><path d="${IN_R}" fill="url(#sh)"/></g>
<path d="${OUT_L} ${IN_L}" fill="url(#fg)" fill-rule="evenodd"/><path d="${OUT_R} ${IN_R}" fill="url(#fg)" fill-rule="evenodd"/>
<path d="${IN_L.replace(/^M[^L]*L[^C]*/, 'M172 30')}" fill="none"/><path d="M188 14Q200 8 212 14L211 38Q200 31 189 38Z" fill="url(#fg)"/>
<path d="M4 13L17 12L18 30L6 29Z" fill="#111"/><path d="M396 13L383 12L382 30L394 29Z" fill="#111"/>
<g fill="#9aa0a8"><circle cx="24" cy="19" r="1.8"/><circle cx="376" cy="19" r="1.8"/></g>
<path d="M30 13H172M228 13H370" stroke="#fff" stroke-opacity=".16" stroke-width="1.5" fill="none"/></svg>`}
function initScope(el,opts){
  opts=opts||{};
  if(matchMedia('(hover:none)').matches){const h=$('.hint',el);if(h)h.textContent='Ведите пальцем по фото'}
  el.insertAdjacentHTML('beforeend',frameSVG()+'<span class="tagR">'+(opts.tag||'Через линзу OKO')+'</span>');
  const thru=$('.thru',el),fr=$('.frame',el),tg=$('.tagR',el);thru.style.webkitMaskImage=thru.style.maskImage='url("'+MASK+'")';
  let W,H,S,x,y,tx,ty,user=false,lastUser=0,t0=performance.now();
  function size(){const r=el.getBoundingClientRect();W=r.width;H=r.height;S=Math.max(.5,Math.min(1.05,W/700));const mw=400*S,mh=150*S;thru.style.webkitMaskSize=thru.style.maskSize=mw+'px '+mh+'px';fr.style.width=mw+'px';fr.style.height=mh+'px';if(x==null){x=tx=W*.5;y=ty=H*.55}}
  function place(){const mw=400*S,mh=150*S;const px=x-mw/2,py=y-mh/2;thru.style.webkitMaskPosition=thru.style.maskPosition=px+'px '+py+'px';fr.style.transform=`translate(${px}px,${py}px)`;tg.style.transform=`translate(${x-tg.offsetWidth/2}px,${py-36}px)`}
  function loop(now){
    if(!user||now-lastUser>2600){user=false;const t=(now-t0)/1000;const a=Math.max(0,(W-400*S)/2-10);tx=W/2+a*Math.sin(t*.55);ty=H*(.55+.17*Math.sin(t*.9+1))}
    x+=(tx-x)*.12;y+=(ty-y)*.12;place();requestAnimationFrame(loop)}
  function mv(e){const r=el.getBoundingClientRect();tx=Math.max(0,Math.min(W,e.clientX-r.left));ty=Math.max(0,Math.min(H,e.clientY-r.top+(e.pointerType==='touch'?-40:0)));user=true;lastUser=performance.now();el.classList.add('used')}
  el.addEventListener('pointermove',mv);el.addEventListener('pointerdown',mv);
  el.addEventListener('pointerleave',()=>{lastUser=performance.now()-1800});
  addEventListener('resize',size);size();place();requestAnimationFrame(loop);
  return {setTag(t){tg.textContent=t}};
}

/* ===== light beam from the top-right corner ===== */
function initBeam(el){
  if(matchMedia('(hover:none)').matches){const h=$('.hint',el);if(h)h.textContent='Ведите пальцем — луч пойдёт следом'}
  let W,H,a=225,ta=225,user=false,last=0,t0=performance.now();
  const size=()=>{const r=el.getBoundingClientRect();W=r.width;H=r.height};
  function paint(){
    const w=8,s=6;
    const m=`conic-gradient(from ${a-w-s}deg at 100% 0%, transparent 0deg, #000 ${s}deg, #000 ${s+2*w}deg, transparent ${2*w+2*s}deg)`;
    el.style.setProperty('--bm',m);
    el.style.setProperty('--br',`radial-gradient(circle at 100% 0%, rgba(255,236,190,.22), rgba(255,236,190,.05) 55%, transparent 80%), conic-gradient(from ${a-w-s}deg at 100% 0%, transparent 0deg, rgba(255,240,205,.16) ${s}deg, rgba(255,240,205,.10) ${s+2*w}deg, transparent ${2*w+2*s}deg), conic-gradient(from ${a+40}deg at 100% 0%, transparent 0deg, rgba(255,240,205,.05) 4deg, transparent 9deg)`);
  }
  function loop(now){
    if(!user||now-last>2600){user=false;const t=(now-t0)/1000;ta=226+24*Math.sin(t*.42)}
    let d=ta-a;a+=d*.08;paint();requestAnimationFrame(loop)}
  function mv(e){const r=el.getBoundingClientRect();const dx=e.clientX-r.right,dy=e.clientY-r.top;if(dy<4)return;ta=Math.atan2(dx,-dy)*180/Math.PI;if(ta<0)ta+=360;ta=Math.max(185,Math.min(272,ta));user=true;last=performance.now();el.classList.add('used')}
  (el.closest('.hero')||el).addEventListener('pointermove',mv);el.addEventListener('pointerdown',mv);
  addEventListener('resize',size);size();paint();requestAnimationFrame(loop);
}
const SCENES={sun:{base:'sun_glare',thru:'sun_pol',tag:'Поляризация убирает блики',hint:'Без очков: блики от воды и асфальта'},
  fog:{base:'fog_base',thru:'fog_yel',tag:'Жёлтая линза: контраст в тумане',hint:'Без очков: туман и серая дорога'}};
function setScene(el,api,k,lensFilter){const s=SCENES[k];const b=$('.base',el),t=$('.thru',el);b.style.opacity=t.style.opacity=0;setTimeout(()=>{b.src=img(s.base);t.src=img(s.thru);t.style.filter=lensFilter||'';b.onload=()=>{b.style.opacity=t.style.opacity=1}},300);$('.tagL',el).textContent=s.hint;api.setTag(s.tag)}

/* ===== card ===== */
function cardHTML(p){
  const ims=imgsOf(p);const i2=ims[1]?`<img class="i2" src="${img(ims[1])}" alt="" loading="lazy">`:'';
  const vars=p.vars?`<div class="vars">${p.vars.map(v=>`<i style="background:${LENS[v.k].c}"></i>`).join('')}</div>`:'';
  return `<a class="card" href="product.html?id=${p.id}"><div class="ph">${p.tag?`<span class="bdg">${p.tag}</span>`:''}<img src="${img(ims[0])}" alt="${p.name}" loading="lazy">${i2}<button class="add" data-add="${p.id}" aria-label="В корзину"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg></button></div><div class="meta"><div class="t"><h3>${p.name}</h3><span class="pr">${rub(p.price)}</span></div><div class="ln"><span class="lensdot" style="background:${LENS[p.lens].c}"></span>${p.kind} · ${LENS[p.lens].n.toLowerCase()}</div>${vars}</div></a>`;
}
function wireAdd(root){root.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;e.preventDefault();e.stopPropagation();addToCart(b.dataset.add)})}

/* ===== index ===== */
function initIndex(){
  const hero=$('#hero'),bm=$('#beam');hero.dataset.m='fog';bm.dataset.s='fog';initBeam(bm);
  $$('.modes button').forEach(b=>b.onclick=()=>{const k=b.dataset.m;$$('.modes button').forEach(x=>x.classList.toggle('on',x===b));hero.dataset.m=k;setTimeout(()=>bm.dataset.s=k,300);const S=SCENES[k],bi=$('.base',bm),ti=$('.thru',bm);bi.style.opacity=ti.style.opacity=0;setTimeout(()=>{bi.src=img(S.base);ti.src=img(S.thru);bi.onload=()=>{bi.style.opacity=ti.style.opacity=1}},300)});
  // catalog
  const grid=$('#grid'),chips=$('#chips');let cur='all';
  chips.innerHTML=CATS.map(([k,n])=>`<button class="chip${k==='all'?' on':''}" data-c="${k}">${n}<sup>${k==='all'?P.length:P.filter(p=>p.cat.includes(k)).length}</sup></button>`).join('');
  let lim=12;const more=$('#more');
  function draw(){const l=cur==='all'?P:P.filter(p=>p.cat.includes(cur));grid.innerHTML=l.slice(0,lim).map((p,i)=>cardHTML(p).replace('class="card"',`class="card" style="animation-delay:${(i%12)*45}ms"`)).join('')||'<div class="empty">Ничего не нашлось</div>';more.style.display=l.length>lim?'':'none';more.querySelector('span').textContent=l.length-lim}
  more.onclick=()=>{lim+=12;draw()};
  window.filterCat=k=>{cur=k;lim=12;$$('.chip',chips).forEach(c=>c.classList.toggle('on',c.dataset.c===k));draw()};
  chips.onclick=e=>{const c=e.target.closest('.chip');if(c)filterCat(c.dataset.c)};
  $$('.sit').forEach(s=>s.onclick=()=>{filterCat(s.dataset.c);$('#catalog').scrollIntoView({behavior:'smooth'})});
  draw();
  // lens lab compare
  const cmp=$('#cmp'),aft=$('.aft',cmp),bef=$('.bef',cmp);
  const LF={grey:{f:'brightness(.78) contrast(1.12) saturate(1.05)',s:'sun_glare',a:'sun_pol',t:'Серая'},
            brown:{f:'sepia(.38) saturate(1.35) contrast(1.15) brightness(.86)',s:'sun_glare',a:'sun_pol',t:'Коричневая'},
            yel:{f:'',s:'fog_base',a:'fog_yel',t:'Жёлтая'}};
  function setLens(k){const L=LF[k];$$('.ltab').forEach(t=>t.classList.toggle('on',t.dataset.l===k));bef.src=img(L.s);aft.src=img(L.a);aft.style.filter=L.f;$('.lb.r',cmp).textContent=L.t+' линза'}
  $$('.ltab').forEach(t=>t.onclick=()=>setLens(t.dataset.l));setLens('grey');
  let drag=false;const setP=e=>{const r=cmp.getBoundingClientRect();cmp.style.setProperty('--p',Math.max(3,Math.min(97,(e.clientX-r.left)/r.width*100))+'%')};
  cmp.addEventListener('pointerdown',e=>{drag=true;setP(e)});addEventListener('pointerup',()=>drag=false);cmp.addEventListener('pointermove',e=>{if(drag||e.pointerType==='mouse')setP(e)});
  // look
  wireAdd(document.body);
}

/* ===== product ===== */
function initProduct(){
  const id=new URLSearchParams(location.search).get('id')||'m10';const p=byId(id)||P[0];
  document.title=p.name+' — OKO';
  let v=p.vars?p.vars[0].k:p.lens,ims=imgsOf(p,v),cur=0;
  $('#pname').textContent=p.name;$('#crumb').textContent=p.name;
  $('#pkind').textContent=p.kind+(p.cat.includes('drive')&&p.kind!=='Для водителя'?' · для водителя':'');
  $('#pprice').innerHTML=rub(p.price)+'<small>или 4 × '+rub(Math.round(p.price/4))+' частями</small>';
  $('#pdesc').textContent=p.desc;
  const main=$('#main img'),th=$('#thumbs');
  function show(i){cur=(i+ims.length)%ims.length;main.style.opacity=0;setTimeout(()=>{main.src=img(ims[cur]);main.style.opacity=1},150);$$('button',th).forEach((b,j)=>b.classList.toggle('on',j===cur))}
  function gal(){th.innerHTML=ims.map((n,i)=>`<button class="${i===0?'on':''}" data-i="${i}"><img src="${img(n)}" alt=""></button>`).join('');cur=0;main.src=img(ims[0]);$$('#main .ar').forEach(a=>a.style.display=ims.length>1?'':'none')}
  th.onclick=e=>{const b=e.target.closest('[data-i]');if(b)show(+b.dataset.i)};
  $('#main .p').onclick=()=>show(cur-1);$('#main .n').onclick=()=>show(cur+1);
  let sx=null;$('#main').addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});$('#main').addEventListener('touchend',e=>{if(sx==null)return;const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)show(cur+(d<0?1:-1));sx=null});
  gal();
  // lens variants
  const lv=$('#lensv');
  const opts=p.vars?p.vars.map(x=>x.k):[p.lens];
  lv.innerHTML=opts.map(k=>`<button class="${k===v?'on':''}" data-v="${k}"><i style="background:${LENS[k].c}"></i>${LENS[k].n}</button>`).join('');
  $('#lensname').textContent=LENS[v].n;
  lv.onclick=e=>{const b=e.target.closest('[data-v]');if(!b||!p.vars)return;v=b.dataset.v;$$('button',lv).forEach(x=>x.classList.toggle('on',x===b));$('#lensname').textContent=LENS[v].n;ims=imgsOf(p,v);gal();tint()};
  $('#padd').onclick=()=>addToCart(p.id,v);
  const fav=$('.fav');let favs=store.get('oko_fav',[]);fav.classList.toggle('on',favs.includes(p.id));fav.onclick=()=>{favs=favs.includes(p.id)?favs.filter(x=>x!==p.id):[...favs,p.id];store.set('oko_fav',favs);fav.classList.toggle('on');toast(favs.includes(p.id)?'В избранном':'Убрано из избранного')};
  // scope
  const sc=$('#pscope');initBeam(sc);
  const TF={grey:'',smoke:'brightness(.92)',grad:'',brown:'sepia(.38) saturate(1.35) contrast(1.15) brightness(.86)',bgrad:'sepia(.3) saturate(1.25) contrast(1.1)',blue:'saturate(1.15) hue-rotate(-6deg) brightness(.9)',fire:'sepia(.25) saturate(1.3) brightness(.9)',silver:'brightness(.85) contrast(1.1)',yel:''};
  function tint(){const s=p.scene;sc.dataset.s=s;$('.base',sc).src=img(SCENES[s].base);const t=$('.thru',sc);t.src=img(SCENES[s].thru);t.style.filter=TF[v]||'';$('.tagL',sc).textContent=SCENES[s].hint;$('#scopeP').textContent=s==='fog'?'Темнее — как видно без очков в туман. В луче — через жёлтую линзу.':'Темнее — как видно без очков в яркое солнце. В луче — вид через линзу «'+LENS[v].n.toLowerCase()+'».'}
  tint();
  // specs
  const optic=p.cat.includes('optic');
  const sp=[['Линза',LENS[p.lens].n],['Модель',p.kind],['В комплекте',optic?'Чехол, салфетка, коробка':'Чехол, салфетка, тестер, коробка'],['Гарантия','12 месяцев']];
  if(!optic)sp.splice(1,0,['Защита','UV400']);
  if(['drive','night'].some(c=>p.cat.includes(c)))sp.splice(1,0,['Поляризация','Есть']);
  if(optic)$('.pscope').style.display='none';
  $('#specs').innerHTML=sp.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('');
  // related
  const rel=P.filter(x=>x.id!==p.id&&x.cat.some(c=>p.cat.includes(c))).slice(0,4);
  $('#rel').innerHTML=rel.map(cardHTML).join('');wireAdd($('#rel'));
}

document.addEventListener('DOMContentLoaded',()=>{initCart();if($('#grid'))initIndex();if($('#pname'))initProduct();initReveal()});
