// --- состояние
let picked=[],color=MILK,old=MILK,mixT=1,fill=0,fillTo=0,lvl=LEVEL[0],wcol=MILK,cap=0,capTo=0,busy=false,touched=false,labelKey='';
const fruits=$('fruits'),bottle=$('bottle');

F.forEach(f=>{const b=document.createElement('button');b.className='fr';b.innerHTML=`<img alt="" draggable="false" src="${f.a}"><span>${f.n}</span>`;
 b.setAttribute('aria-pressed','false');fruits.append(b);f.el=b;f.img=b.firstChild;f.ph=Math.random()*6;f.pos=[0,0];drag(f)});

function layout(){const st=$('stage'),w=st.clientWidth,h=st.clientHeight,b={l:bottle.offsetLeft,t:bottle.offsetTop,w:bottle.offsetWidth,h:bottle.offsetHeight};
 const small=matchMedia('(max-width:900px),(max-aspect-ratio:1/1)').matches;
 const s=small?Math.min(b.l*.74,b.h*.29-36,150):Math.min(w*.098,h*.17,170);st.style.setProperty('--s',s+'px');
 BITS.forEach(o=>o.i.style.display=!!o.m==small?'':'none');
 F.forEach((f,i)=>{const left=i<3,j=i%3;
  f.pos=small?[left?b.l/2-s/2:w-b.l/2-s/2, b.t+b.h*(.12+j*.29)]
   :[w*[.045,.165,.285,.62,.74,.86][i], j==1?26:0];f.small=small});
 for(const c of[$('wave')]){const d=Math.min(devicePixelRatio||1,1.5);c.width=w*d;c.height=h*d;c.d=d}}
addEventListener('resize',layout);

// --- выбор фрукта
function drag(f){const el=f.el;let s=null,g=null;
 el.addEventListener('pointerdown',e=>{if(e.button)return;s=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)});
 el.addEventListener('pointermove',e=>{if(!s||f.on)return;if(!g&&Math.hypot(e.clientX-s[0],e.clientY-s[1])>8){g=ghost(f);el.classList.add('drag')}
  if(g){const w=g.offsetWidth;g.style.transform=`translate(${e.clientX-w/2}px,${e.clientY-w/2}px)`}});
 const end=e=>{if(!s)return;s=null;el.classList.remove('drag');if(!g)return;const r=bottle.getBoundingClientRect(),q=g.getBoundingClientRect();g.remove();g=null;el.skip=true;setTimeout(()=>el.skip=false,60);
  if(e.type=='pointerup'&&e.clientX>r.left-50&&e.clientX<r.right+50&&e.clientY>r.top-90)add(f,q)};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
 el.addEventListener('click',()=>{if(el.skip)return;f.on?remove(f):add(f)})}
function ghost(f){const g=new Image;g.src=f.a;g.className='fly';const w=f.img.offsetWidth;g.style.cssText=`width:${w}px;height:${w}px;object-fit:contain`;document.body.append(g);return g}

function add(f,from,auto){if(!auto)touched=true;if(busy||f.on)return;
 if(picked.length>=MAX){bottle.classList.remove('no');void bottle.offsetWidth;bottle.classList.add('no');$('mix').textContent='Бутылка полная. Уберите один фрукт, чтобы добавить другой';return}
 const q=from||f.img.getBoundingClientRect();set(f,true);const g=ghost(f),r=bottle.getBoundingClientRect(),w=q.width,k=r.width*.5/w,X=r.left+r.width/2-w/2,Y=r.top-w*.75;
 const T=(x,y,s,a)=>`translate(${x}px,${y}px) rotate(${a}deg) scale(${s})`,mx=(q.left+X)/2,my=Math.min(q.top,Y)-60;
 const done=()=>{g.remove();const d=new Image;d.src=f.a;const dw=r.width*.5,dl=r.width*.25;d.style.cssText=`width:${dw}px;height:${dw}px;left:${dl}px;top:0;object-fit:contain`;$('fall').append(d);
  const deep=r.height*(fill>.05?.9-.62*fill:.72);d.animate([{transform:`translateY(${-dw*.9}px) rotate(200deg)`},{transform:`translateY(${deep}px) rotate(300deg)`}],{duration:calm?1:380,easing:'cubic-bezier(.5,0,.9,.6)',fill:'forwards'}).finished.then(()=>{pour();setTimeout(()=>d.remove(),fill>.05?0:500)})};
 if(calm)return done();
 g.animate([{transform:T(q.left,q.top,1,0),easing:'cubic-bezier(.2,.7,.5,1)'},{transform:T(mx,my,(1+k)/2,90),offset:.5,easing:'cubic-bezier(.5,0,.8,.5)'},{transform:T(X,Y,k,200)}],{duration:680,fill:'forwards'}).finished.then(done)}
function remove(f){touched=true;if(busy)return;set(f,false);pour()}
function set(f,on){f.on=on;picked=on?[...picked,f]:picked.filter(x=>x!==f);f.el.classList.toggle('on',on);f.el.setAttribute('aria-pressed',on);f.img.src=on?f.h:f.a;text()}
const key=()=>F.filter(f=>f.on).map(f=>f.k).join('');
function text(){const k=key();$('name').textContent=k?NAMES[k]:'Ваш вкус';$('add').disabled=!k;$('slots').innerHTML=[0,1,2].map(i=>picked[i]?`<i class="f"><img alt="" src="${picked[i].h}"></i>`:'<i></i>').join('');
 if(!busy)$('add').textContent='В корзину';
 $('mix').textContent=k?F.filter(f=>f.on).map(f=>f.n).join(', ')+(picked.length<MAX?`. Можно добавить ещё ${MAX-picked.length==1?'один':'два'}`:''):'Нажмите на фрукт или перетащите его в\u00a0бутылку'}
// смузи наливается и меняет цвет
function pour(){old=now();color=picked.length?blend(picked):picked0();mixT=fill<.03?1:0;fillTo=[0,.42,.72,1][picked.length];labelKey=key()}
const picked0=()=>color, now=()=>mixc(old,color,mixT);

function recipe(list){if(busy)return;touched=true;picked.slice().forEach(f=>set(f,false));pour();list.forEach((f,i)=>setTimeout(()=>add(f),200+i*430))}
$('rnd').onclick=()=>recipe(F.slice().sort(()=>Math.random()-.5).slice(0,3));
for(const k of['smr','kbn','sbr','mkn']){const l=F.filter(f=>k.includes(f.k)),b=document.createElement('button');b.innerHTML=`<i style="background:${css(blend(l))}"></i>${NAMES[k]}`;b.onclick=()=>recipe(l);$('ready').append(b)}

// --- кусочки фруктов в воздухе: [кадр, x%, y%, размер, размытие, глубина, виден на телефоне]
const BITS=[['mango4',39.8,13,62,0,16,0],['kiwi4',60.2,12,74,0,-20,0],['blueberry3',37.6,43,44,0,24,0],['strawberry4',60.5,34,60,0,14,0]].map(([n,x,y,s,b,d,m])=>{const i=new Image;i.src=`img/${n}.webp`;i.alt='';i.style.cssText=`left:${x}%;top:${y}%;width:${s}px;height:${s}px;filter:${b?`blur(${b}px)`:'none'}`;$('bits').append(i);return{i,d,m,p:x}});
let mx=0,my=0,sx=0,sy=0;addEventListener('pointermove',e=>{if(e.pointerType=='mouse'){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}});

// --- корзина
$('add').onclick=async()=>{if(busy||!picked.length)return;touched=true;busy=true;const kk=key(),n=NAMES[kk];$('add').textContent='Закрываем…';
 fillTo=[0,.42,.72,1][picked.length];capTo=1;await wait(560);
 const r=bottle.getBoundingClientRect(),c=$('cart').getBoundingClientRect(),dx=c.left+c.width/2-r.left-r.width/2,dy=c.top+c.height/2-r.top-r.height/2;bottle.style.zIndex=30;
 if(!calm)await bottle.animate([{transform:'none',easing:'ease-out'},{transform:'translateY(-5%) scale(1.03,.98)',offset:.25,easing:'ease-in'},{transform:`translate(${dx}px,${dy}px) scale(.05) rotate(25deg)`}],{duration:800}).finished;
 put(kk,n,list(kk),PRICE);
 cap=capTo=0;fill=fillTo=0;labelKey='';bottle.style.zIndex='';picked.slice().forEach(f=>set(f,false));$('add').textContent='Добавлено';$('mix').textContent=`«${n}» уже в корзине. Смешаем ещё?`;
 if(!calm)await bottle.animate([{transform:'translateY(115%)'},{transform:'none'}],{duration:650,easing:'cubic-bezier(.2,1.2,.4,1)'}).finished;busy=false};
// --- бутылка на первом экране
const bc=$('bc'),x=bc.getContext('2d'),lc=document.createElement('canvas');lc.width=596;lc.height=1386;const y=lc.getContext('2d');
const TOP=262,BOT=1350;
function drawBottle(t){x.clearRect(0,0,596,1386);if(!B.glass.width||!B.liquid.width)return;
 x.drawImage(B.glass,0,0);
 if(fill>.004){const s=BOT-(BOT-TOP)*fill,a=calm?0:5+22*Math.sin(Math.PI*Math.min(1,Math.abs(fillTo-fill)*2.2));
  y.globalCompositeOperation='source-over';y.clearRect(0,0,596,1386);y.fillStyle=css(old);y.beginPath();y.moveTo(0,1386);
  for(let i=0;i<=596;i+=12)y.lineTo(i,s+a*Math.sin(i/90+t*3)*.6);y.lineTo(596,1386);y.fill();
  y.globalCompositeOperation='source-atop';
  if(mixT<1){y.fillStyle=css(color);const p=mixT;for(let i=0;i<9;i++){const q=Math.max(0,p*1.5-i*.05),cx=298+210*Math.sin(i*2.4+p*3),cy=s+(BOT-s)*((i*.37)%1)*Math.min(1,p*1.6);y.beginPath();y.ellipse(cx,cy,q*330,q*(230+(BOT-s)*.45),i+p*2,0,7);y.fill()}
   if(p>.8){y.globalAlpha=(p-.8)*5;y.fillRect(0,0,596,1386);y.globalAlpha=1}}
  else{y.fillStyle=css(color);y.fillRect(0,0,596,1386)}
  y.globalCompositeOperation='multiply';y.save();y.beginPath();y.rect(0,s-40,596,1386);y.clip();y.drawImage(B.liquid,0,0);y.restore();
  // multiply рисует и вне жидкости: обрезаем по форме бутылки и по уровню
  y.globalCompositeOperation='destination-in';y.drawImage(B.liquid,0,0);y.beginPath();y.moveTo(0,1386);
  for(let i=0;i<=596;i+=12)y.lineTo(i,s+a*Math.sin(i/90+t*3)*.6);y.lineTo(596,1386);y.fillStyle='#000';y.fill();y.globalCompositeOperation='source-over';
  x.drawImage(lc,0,0);x.globalAlpha=.4;x.drawImage(B.glass,0,0);x.globalAlpha=1}
 label();
 if(cap>0&&B.cap.width){x.globalAlpha=Math.min(1,cap*3);x.drawImage(B.cap,0,-150*(1-cap));x.globalAlpha=1}}

let LB=null,LBk=null;
function label(){const k=labelKey+css(color)+document.fonts.check('900 20px SXC')+document.fonts.check('600 20px Sofia')+F.filter(f=>f.half.complete).length;if(k!=LBk){LBk=k;LB=makeLabel(labelKey,color)}x.drawImage(LB,104,572,386,600)}
// --- волна на весь экран
const wc=$('wave'),v=wc.getContext('2d');
function surf(i,t,k,h){return calm?0:h*(.011*Math.sin(i*5.2+t*.9+k)+.006*Math.sin(i*11+t*1.5+k*2))}
function drawWave(t){const w=wc.width,h=wc.height;v.clearRect(0,0,w,h);[[.46,.022,2.1],[.74,0,0]].forEach(([d,up,k])=>{v.fillStyle=css(mixc(WHITE,wcol,d));v.beginPath();v.moveTo(0,h);
 for(let i=0;i<=1.001;i+=1/60)v.lineTo(i*w,h*(1-lvl-up)+surf(i,t,k,h));v.lineTo(w,h);v.fill()})}

let last=0,sky;
let seen=true;new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!seen){seen=true;requestAnimationFrame(frame)}seen=v}).observe($('stage'));
function frame(ms){const t=ms/1000,dt=Math.min(.05,t-last||.016);last=t;const go=(a,b,s)=>calm?b:a+(b-a)*(1-Math.exp(-dt*s));
 fill=go(fill,fillTo,3.4);cap=go(cap,capTo,11);if(mixT<1){mixT=calm?1:Math.min(1,mixT+dt/1.1);if(mixT>=1)old=color}else old=color;
 const n=fillTo?picked.length:0;lvl=go(lvl,LEVEL[n],2.4);wcol=wcol.map((c,i)=>go(c,(fillTo?color:MILK)[i],2.6));
 sky=css(mixc(WHITE,wcol,.24));$('stage').style.background=sky;document.documentElement.style.setProperty('--lg',css(deep(wcol)));sx=go(sx,mx,4);sy=go(sy,my,4);
 BITS.forEach((o,i)=>{const b=calm?0:Math.sin(t*.7+i*1.7)*9;o.i.style.transform=`translate(${sx*o.d*1.6}px,${sy*o.d+b}px) rotate(${calm?0:Math.sin(t*.4+i)*16}deg)`});
 drawWave(t);drawBottle(t);const h=$('stage').clientHeight,w=$('stage').clientWidth;
 F.forEach(f=>{const s=f.el.offsetWidth,bob=calm?0:Math.sin(t*1.1+f.ph)*5;let[px,py]=f.pos;if(!f.small)py+=h*(1-lvl)+surf((px+s/2)/w,t,0,h)-s*.55;
  f.el.style.transform=`translate(${px}px,${py+bob}px) rotate(${calm?0:Math.sin(t*.8+f.ph)*2.5}deg)`});if(seen)requestAnimationFrame(frame)}
text();layout();requestAnimationFrame(frame);addEventListener('load',()=>{layout();document.fonts.load('900 20px SXC','СОЧНО');document.fonts.load('600 20px Sofia','вкус')});
// подсказка: если посетитель ничего не трогает, первый фрукт падает сам
setTimeout(()=>{if(!touched&&scrollY<200)add(F[0],null,true)},1600);

// ================= разделы ниже первого экрана =================
function build(){
 // вкусы
 HITS.forEach(k=>$('grid').append(card(k)));
 document.querySelectorAll('.shot button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;put(k,NAMES[k],list(k),PRICE);b.lastElementChild.textContent='В корзине'});
 // набор
 let six=[];const draw=n=>{[...$('six').children].forEach((b,i)=>{const k=six[i];if(b.dataset.k==(k||''))return;b.dataset.k=k||'';b.replaceChildren(...(k?[mini(k)]:[]));b.setAttribute('aria-label',k?`Убрать: ${NAMES[k]}`:'Свободное место')});
  [...$('pick').children].forEach(b=>{const n=six.filter(k=>k==b.dataset.k).length;b.querySelector('em').textContent=n?'×'+n:''});$('pick').classList.toggle('full',six.length>5);
  const l=6-six.length;$('left').textContent=l?`Свободно ${l} ${l==1?'место':l<5?'места':'мест'}`:'Коробка собрана';$('addset').disabled=l>0;$('addset').textContent=l?`Ещё ${l} ${l==1?'бутылка':l<5?'бутылки':'бутылок'}`:'В корзину за 1 490 ₽'};
 for(let i=0;i<6;i++){const b=document.createElement('button');b.dataset.k='-';b.onclick=()=>{if(six[i]){six.splice(i,1);draw()}};$('six').append(b)}
 HITS.forEach(k=>{const b=document.createElement('button');const fs=F.filter(f=>k.includes(f.k));b.dataset.k=k;b.setAttribute('aria-label','Добавить: '+NAMES[k]);b.innerHTML=`<span class="glass n${fs.length}" style="--c:${css(colorOf(k))}">${fs.map(f=>`<img src="${f.h}" alt="">`).join('')}<em></em></span>${NAMES[k]}`;b.onclick=()=>{if(six.length<6){six.push(k);draw()}};$('pick').append(b)});
 $('auto').onclick=()=>{const rest=HITS.filter(k=>!six.includes(k)).sort(()=>Math.random()-.5);const t=setInterval(()=>{if(six.length<6&&rest.length){six.push(rest.pop());draw()}else clearInterval(t)},130)};
 $('addset').onclick=()=>{const m={};six.forEach(k=>m[k]=(m[k]||0)+1);put('set'+[...six].sort().join(),'Шестёрка',Object.entries(m).map(([k,q])=>NAMES[k]+(q>1?` × ${q}`:'')).join(', '),1490);six=[];draw()};
  six=['smr','kbn'];draw();
 // подписка
 const D=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'],on=[1,1,1,1,1,0,0],MIN=5,sum=()=>{const n=on.reduce((a,b)=>a+b),w=n%10==1&&n!=11?'бутылка':n>1&&n<5?'бутылки':'бутылок';const m=MIN-n;$('sum').textContent=m>0?`Отметьте ещё ${m} ${m==1?'день':m<5?'дня':'дней'}, минимум пять в неделю`:`${n} ${w} в неделю, ${rub(n*260)}`;$('addsub').disabled=m>0};
 D.forEach((d,i)=>{const b=document.createElement('button');b.innerHTML=`<b>${d}</b>`;b.append(mini(HITS[(i*3+2)%8]));b.setAttribute('aria-pressed',!!on[i]);b.onclick=()=>{on[i]^=1;b.setAttribute('aria-pressed',!!on[i]);sum()};$('days').append(b)});
 $('addsub').onclick=()=>{const n=on.reduce((a,b)=>a+b),t=D.filter((_,i)=>on[i]).join(', ');put('sub'+t,'Подписка на неделю',t,n*260)};sum()}
ready.then(build);
