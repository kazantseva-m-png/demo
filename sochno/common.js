const $=i=>document.getElementById(i), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

// фрукты: ключ, название, цвет смузи, целый кадр, кадр в разрезе
const F=[
 ['s','клубника','#f2506a','strawberry1','strawberry3'],
 ['m','манго','#ffa51f','mango1','mango2'],
 ['k','киви','#a3cc3f','kiwi1','kiwi2'],
 ['b','черника','#7a55b5','blueberry1','blueberry4'],
 ['n','банан','#ffdf7a','banana1','banana3'],
 ['r','малина','#e0307a','raspberry1','raspberry4']
].map(([k,n,c,a,h])=>({k,n,c,a:`img/${a}.webp`,h:`img/${h}.webp`,on:false}));
const NAMES={s:'Первая грядка',m:'Полдень',k:'Зелёный свет',b:'Черничная ночь',n:'Мягкий старт',r:'Малинник',
 sm:'Красное лето',sk:'Роса',sb:'Лесная опушка',sn:'Детство',sr:'Румянец',mk:'Тропики',mb:'Закат',mn:'Отпуск',mr:'Рассвет',
 kb:'Гроза',kn:'Пальма',kr:'Хитрец',bn:'Сладкий сон',br:'Дача',nr:'Пижама',
 smk:'Карнавал',smb:'Южный вечер',smn:'Гамак',smr:'Жара',skb:'Июльский дождь',skn:'Качели',skr:'Босиком',sbn:'Каникулы',sbr:'Лукошко',snr:'Варенье',
 mkb:'Попугай',mkn:'Остров',mkr:'Фламинго',mbn:'Караван',mbr:'Сумерки',mnr:'Сиеста',kbn:'Джунгли',kbr:'Тихий сад',knr:'Щекотка',bnr:'Пенка'};
const PRICE=290, MAX=3, LEVEL=[.31,.34,.37,.395];

// --- цвет: смешиваем в OKLab и возвращаем насыщенность, чтобы не было «грязи»
const lin=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4, gam=v=>255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055);
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function lab(c){const[r,g,b]=c.map(lin),l=Math.cbrt(.4122*r+.5363*g+.0515*b),m=Math.cbrt(.2119*r+.6807*g+.1074*b),s=Math.cbrt(.0883*r+.2817*g+.63*b);
 return[.2105*l+.7936*m-.0041*s,1.978*l-2.4286*m+.4506*s,.0259*l+.7828*m-.8087*s]}
function unlab([L,a,b]){const l=(L+.3963*a+.2158*b)**3,m=(L-.1056*a-.0639*b)**3,s=(L-.0895*a-1.2915*b)**3;
 return[4.0767*l-3.3077*m+.231*s,-1.2685*l+2.6098*m-.3413*s,-.0042*l-.7034*m+1.7076*s].map(v=>Math.max(0,Math.min(255,gam(Math.max(0,v)))))}
function blend(list){const z=SPECIAL[F.filter(f=>list.includes(f)).map(f=>f.k).join('')];if(z)return rgb(z);const p=list.map(f=>lab(rgb(f.c))),n=p.length,q=[0,1,2].map(i=>p.reduce((s,x)=>s+x[i],0)/n);
 const mean=p.reduce((s,x)=>s+Math.hypot(x[1],x[2]),0)/n,c=Math.hypot(q[1],q[2])||1,k=Math.max(1,mean*.78/c);
 return unlab([q[0]+.02,q[1]*k,q[2]*k])}
const SPECIAL={mkb:'#e3b32f',kbn:'#93c25c'}; // эти смеси иначе выходят болотными
const mixc=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t), css=c=>`rgb(${c.map(Math.round)})`, WHITE=[255,255,255], MILK=[255,196,160];
const ease=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;

F.forEach(f=>{f.half=new Image;f.half.src=f.h});
const list=k=>F.filter(f=>k.includes(f.k)).map(f=>f.n).join(', ');

// --- меню и шапка
const burger=on=>$('burger').setAttribute('aria-expanded',$('nav').classList.toggle('open',on));
$('nav').onclick=e=>{if(e.target.closest('a'))burger(false)};$('burger').onclick=()=>burger();
const head=document.querySelector('header'),onsc=()=>head.classList.toggle('sc',scrollY>40);addEventListener('scroll',onsc,{passive:true});onsc();

// --- корзина (помнит товары между страницами)
let bag=[];try{bag=JSON.parse(localStorage.getItem('sochno'))||[]}catch(e){}
const wait=t=>new Promise(r=>setTimeout(r,t)), rub=n=>n.toLocaleString('ru')+'\u00a0₽';
function put(id,n,sub,p,q=1){const i=bag.find(b=>b.id==id);i?i.q+=q:bag.push({id,n,sub,p,q});$('cart').classList.remove('hit');void $('cart').offsetWidth;$('cart').classList.add('hit');showBag()}
function showBag(){try{localStorage.setItem('sochno',JSON.stringify(bag))}catch(e){}$('count').textContent=bag.reduce((s,b)=>s+b.q,0);const el=$('bag');
 el.innerHTML=bag.length?bag.map((b,i)=>`<div class="it"><b>${b.n}</b><span class="qty"><button data-i="${i}" data-d="-1" aria-label="Убрать: ${b.n}">−</button>${b.q}<button data-i="${i}" data-d="1" aria-label="Добавить: ${b.n}">+</button></span><span>${rub(b.p*b.q)}</span><small>${b.sub}</small></div>`).join('')+`<div class="tot"><span>Итого</span><span>${rub(bag.reduce((s,b)=>s+b.p*b.q,0))}</span></div><button class="dark" id="order">Оформить заказ</button>`:'<p>Пока пусто. Смешайте первый вкус или выберите готовый.</p>'}
$('bag').onclick=e=>{const d=e.target.dataset;if(d.i){const b=bag[d.i];b.q+=+d.d;if(!b.q)bag.splice(d.i,1);showBag()}else if(e.target.id=='order')e.target.textContent='Это демо-сайт, заказ не отправится'};
const openBag=on=>{$('bag').hidden=!on;$('cart').setAttribute('aria-expanded',on)};
$('cart').onclick=()=>{burger(false);openBag($('bag').hidden)};
addEventListener('pointerdown',e=>{if(!e.target.closest('.bag,.cart'))openBag(false);if(!e.target.closest('header'))burger(false)});addEventListener('keydown',e=>{if(e.key=='Escape'){openBag(false);burger(false)}});

// --- бутылка: слои стекло / смузи / крышка, 596×1386
const B={};for(const n of['glass','liquid','cap']){B[n]=new Image;B[n].src=`img/b_${n}.webp`}
// --- логотип: буквы, налитые смузи (кривые, без шрифта)
const LOGO={"w": 367.8, "g": [[0, "M32.09 100.92Q16.35 100.92 8.18 92.24Q0 83.57 0 64.7V35.3Q0 17.3 8.18 8.19Q16.35 -0.92 32.09 -0.92Q42.99 -0.92 50.31 3.63Q57.62 8.18 61.04 16.34Q64.46 24.49 63.24 35.47Q62.93 37.45 61.67 37.45H42.35Q40.47 37.45 40.78 35.29Q41.32 27.6 39.32 23.48Q37.31 19.36 31.96 19.36Q26.75 19.36 24.67 23.02Q22.58 26.68 22.58 35.82V63.68Q22.58 73.3 24.79 76.97Q27 80.64 32.09 80.64Q37.9 80.64 39.5 76.2Q41.09 71.76 40.83 64.58Q40.78 62.43 42.4 62.43H61.74Q63.11 62.43 63.39 64.46Q64.93 80.93 57.06 90.92Q49.19 100.92 32.09 100.92Z"], [69.6, "M32.09 100.92Q16.38 100.92 8.19 91.95Q0 82.98 0 65.65V34.53Q0 17.02 8.19 8.05Q16.38 -0.92 32.09 -0.92Q47.8 -0.92 56 8.05Q64.21 17.02 64.21 34.53V65.65Q64.21 82.98 56 91.95Q47.8 100.92 32.09 100.92ZM32.09 80.64Q37.21 80.64 39.41 77.11Q41.62 73.59 41.62 64.89V35.26Q41.62 26.41 39.41 22.89Q37.21 19.36 32.09 19.36Q27 19.36 24.79 22.89Q22.58 26.41 22.58 35.26V64.89Q22.58 73.59 24.79 77.11Q27 80.64 32.09 80.64Z"], [139.8, "M19.01 72.37Q9.86 72.37 4.93 66.47Q0 60.56 0 46.41V2Q0 0 1.82 0H20.76Q22.58 0 22.58 2V43.4Q22.58 48.1 24.11 50.1Q25.63 52.1 29.01 52.1Q32.31 52.1 35 50.75Q37.69 49.39 39.97 47.33V65.02Q36.48 67.68 31.35 70.03Q26.23 72.37 19.01 72.37ZM40.1 100Q38.25 100 38.25 98V2Q38.25 0 40.1 0H59.01Q60.83 0 60.83 2V98Q60.83 100 59.01 100Z"], [206.7, "M1.82 100Q0 100 0 98V2Q0 0 1.82 0H20.76Q22.58 0 22.58 2V39.5H40.36V2Q40.36 0 42.18 0H61.09Q62.94 0 62.94 2V98Q62.94 100 61.09 100H42.18Q40.36 100 40.36 98V59.5H22.58V98Q22.58 100 20.76 100Z"], [275.6, "M32.09 100.92Q16.38 100.92 8.19 91.95Q0 82.98 0 65.65V34.53Q0 17.02 8.19 8.05Q16.38 -0.92 32.09 -0.92Q47.8 -0.92 56 8.05Q64.21 17.02 64.21 34.53V65.65Q64.21 82.98 56 91.95Q47.8 100.92 32.09 100.92ZM32.09 80.64Q37.21 80.64 39.41 77.11Q41.62 73.59 41.62 64.89V35.26Q41.62 26.41 39.41 22.89Q37.21 19.36 32.09 19.36Q27 19.36 24.79 22.89Q22.58 26.41 22.58 35.26V64.89Q22.58 73.59 24.79 77.11Q27 80.64 32.09 80.64Z"]], "wave": "M-6 75C34 52 75 54 129.1 72S224.3 89 271.8 71S326.2 59 345.8 65", "drop": "M354.8 -6c6.500 10 10 14 10 19.500a10 10 0 0 1 -20 0c0 -5.500 3.500 -9.500 10 -19.500Z"};
const deep=c=>{const l=lab(c);return l[0]>.76?unlab([.76,l[1]*1.12,l[2]*1.12]):c}; // светлые вкусы делаем темнее, чтобы буквы читались
function drawLogo(g,x,y,w,ink,ac,paper){const k=w/LOGO.w,all=new Path2D;LOGO.g.forEach(([dx,d])=>all.addPath(new Path2D(d),new DOMMatrix([1,0,0,1,dx,0])));
 g.save();g.translate(x,y);g.scale(k,k);g.fillStyle=ac;g.fill(new Path2D(LOGO.drop));g.clip(all);g.fillStyle=ink;g.fillRect(-2,-2,LOGO.w,104);g.fillStyle=ac;g.fill(new Path2D(LOGO.wave+'V104H-6Z'));g.strokeStyle=paper;g.lineWidth=4;g.stroke(new Path2D(LOGO.wave));g.restore()}
// --- этикетка 386×600 (рисуется в двойном размере)
function makeLabel(k,color){const W=386,H=600,c=document.createElement('canvas');c.width=W*2;c.height=H*2;const g=c.getContext('2d'),paper='#fffaf4',ink='#2b0f1e';g.scale(2,2);g.beginPath();g.roundRect(0,0,W,H,16);g.clip();g.fillStyle=paper;g.fillRect(0,0,W,H);
 const wave=(y,a,col,ph)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=6)g.lineTo(x,y+a*Math.sin(x/62+ph));g.lineTo(W,H);g.fill()};
 const col=k?color:MILK;wave(404,13,css(mixc(WHITE,col,.5)),2.2);wave(424,13,css(col),.4);
 drawLogo(g,30,38,342,ink,css(k?deep(color):[255,107,94]),paper);
 g.fillStyle=ink;g.textAlign='center';
 if(k){const fs=F.filter(f=>k.includes(f.k)),ws=NAMES[k].toUpperCase().split(' '),two=ws.length>1;let z=two?62:88;g.font=`900 ${z}px SXC`;z=Math.min(z,z*(W-52)/Math.max(...ws.map(w=>g.measureText(w).width)));g.font=`900 ${z}px SXC`;
  ws.forEach((w,i)=>g.fillText(w,W/2,(two?178:214)+i*z*.86+z*.36));
  const p={1:[[193,398,240,0]],2:[[112,400,205,-.2],[274,410,205,.2]],3:[[193,352,168,0],[84,432,178,-.25],[302,432,178,.2]]}[fs.length];
  fs.forEach((f,i)=>{const[a,b,s,t]=p[i],im=f.half;if(!im.width)return;const r=Math.min(s/im.width,s/im.height);g.save();g.translate(a,two&&i==0&&fs.length>2?b+18:b);g.scale(two?.9:1,two?.9:1);g.rotate(t);g.shadowColor='#2b0f1e40';g.shadowBlur=18;g.shadowOffsetY=10;g.drawImage(im,-im.width*r/2,-im.height*r/2,im.width*r,im.height*r);g.restore()})}
 else{g.font='600 32px Sofia';['Здесь будет','имя вашего','вкуса'].forEach((s,i)=>g.fillText(s,W/2,240+i*38))}
 g.fillStyle=k&&lab(color)[0]<.68?'#fff':ink;g.font='700 25px Sofia';g.textAlign='left';g.fillText('смузи',26,572);g.textAlign='right';g.fillText('300 мл',W-26,572);
 const s=g.createLinearGradient(0,0,W,0);s.addColorStop(0,'#2b0f1e24');s.addColorStop(.16,'#2b0f1e00');s.addColorStop(.8,'#2b0f1e00');s.addColorStop(1,'#2b0f1e2e');g.fillStyle=s;g.fillRect(0,0,W,H);return c}
// готовая бутылка любого вкуса: рисуем один раз и копируем в нужные места
const HITS=['smr','kbn','sbr','mkn','b','mnr','snr','kb'], cache={}, colorOf=k=>blend(F.filter(f=>k.includes(f.k)));
function paint(k){if(cache[k])return cache[k];const W=596,H=1386,mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return[c,c.getContext('2d')]},[c,g]=mk(),[l,q]=mk(),col=colorOf(k);
 q.fillStyle=css(col);q.fillRect(0,0,W,H);q.globalCompositeOperation='multiply';q.drawImage(B.liquid,0,0);q.globalCompositeOperation='destination-in';q.drawImage(B.liquid,0,0);
 g.drawImage(B.glass,0,0);g.drawImage(l,0,0);g.globalAlpha=.4;g.drawImage(B.glass,0,0);g.globalAlpha=1;g.drawImage(makeLabel(k,col),104,572,386,600);g.drawImage(B.cap,0,0);return cache[k]=c}
function mini(k,big){const c=document.createElement('canvas');c.className='b';c.width=big?596:298;c.height=big?1386:693;const z=c.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(paint(k),0,0,c.width,c.height);return c}
function fly(el){if(calm)return;const r=el.getBoundingClientRect(),c=$('cart').getBoundingClientRect(),g=document.createElement('canvas');g.width=298;g.height=693;g.getContext('2d').drawImage(el,0,0,298,693);g.className='fly';g.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:50`;document.body.append(g);
 g.animate([{transform:'none'},{transform:'translateY(-6%) scale(1.04)',offset:.25},{transform:`translate(${c.left+c.width/2-r.left-r.width/2}px,${c.top+c.height/2-r.top-r.height/2}px) scale(.08) rotate(25deg)`}],{duration:750,easing:'ease-in'}).finished.then(()=>g.remove())}

function card(k){const c=colorOf(k),d=document.createElement('article');d.className='card';d.style.setProperty('--c',css(mixc(WHITE,c,.5)));
 d.innerHTML=`<h3><a href="product.html#${k}">${NAMES[k]}</a></h3><p>${list(k)}</p>`+F.filter(f=>k.includes(f.k)).map((f,i)=>`<img class="pic p${i}" src="${f.h}" alt="">`).join('')+`<div class="bw"></div><button aria-label="${NAMES[k]} в корзину, ${PRICE} рублей"><span>В корзину</span><span>${rub(PRICE)}</span></button>`;
 const b=mini(k);d.querySelector('.bw').append(b);d.querySelector('button').onclick=()=>{fly(b);put(k,NAMES[k],list(k),PRICE)};return d}
const ready=Promise.all([document.fonts.load('900 20px SXC','СОЧНО'),document.fonts.load('600 20px Sofia','вкус'),...Object.values(B).concat(F.map(f=>f.half)).map(i=>i.decode().catch(()=>0))]);
showBag();

// --- круглая кнопка «наверх»: наполняется по мере прокрутки, цвет идёт по вкусам
const UPC=['smr','m','kbn','kb','b','sbr'].map(colorOf);
function upd(){const m=document.documentElement.scrollHeight-innerHeight,p=m>0?Math.min(1,scrollY/m):0,i=Math.min(UPC.length-2,Math.floor(p*(UPC.length-1))),t=p*(UPC.length-1)-i;
 $('up').classList.toggle('on',scrollY>innerHeight*.6);$('upf').style.transform=`translateY(${62-p*62}px)`;$('upf').style.fill=css(mixc(UPC[i],UPC[i+1],t))}
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();$('up').onclick=()=>scrollTo({top:0,behavior:calm?'auto':'smooth'});
