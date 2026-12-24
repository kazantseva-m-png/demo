// страница товара: вкус берётся из адреса, например product.html#kbn
const ACC={s:'клубнику',m:'манго',k:'киви',b:'чернику',n:'банан',r:'малину'};
let k='smr',q=1;
const norm=x=>F.filter(f=>x.includes(f.k)).map(f=>f.k).join('');
function show(anim){const c=colorOf(k),n=NAMES[k],fs=F.filter(f=>k.includes(f.k));
 document.title=`${n}: смузи СОЧНО`;$('pn').textContent=n;$('pm').textContent=list(k)+', 300 мл';
 $('prod').style.setProperty('--c',css(mixc(WHITE,c,.5)));document.documentElement.style.setProperty('--lg',css(deep(c)));
 const b=mini(k,true);b.setAttribute('role','img');b.setAttribute('aria-label',`Бутылка смузи «${n}»`);$('big').replaceChildren(b);
 if(anim&&!calm)b.animate([{transform:'rotate(-7deg) scale(.96)'},{transform:'rotate(5deg)',offset:.5},{transform:'none'}],{duration:480});
 $('pbits').innerHTML=fs.map((f,i)=>`<img class="b${i}" src="${f.h}" alt="">`).join('')+fs.map((f,i)=>`<img class="a${i}" src="${f.a}" alt="">`).join('');
 $('inside').textContent=`Только ${fs.map(f=>f.n).join(', ')}. Без сахара, воды, красителей и ароматизаторов.`;
 [...$('swap').children].forEach((b,i)=>{const on=k.includes(F[i].k);b.setAttribute('aria-pressed',on);b.firstChild.src=on?F[i].h:F[i].a});
 $('hint').textContent=fs.length<3?'Можно добавить ещё фрукт. Название и цвет изменятся сами.':'Уберите один фрукт, чтобы добавить другой.';
 $('more').replaceChildren(...HITS.filter(x=>x!=k).slice(0,4).map(card));price()}
const price=()=>{$('q').textContent=q;$('buy').textContent=`В корзину, ${rub(q*PRICE)}`;$('minus').disabled=q<2};
F.forEach(f=>{const b=document.createElement('button');b.innerHTML=`<img src="${f.a}" alt=""><span>${f.n}</span>`;b.onclick=()=>{const on=k.includes(f.k);
  if(on&&k.length==1){$('hint').textContent='Хотя бы один фрукт должен остаться.';return}
  if(!on&&k.length==3){$('hint').textContent=`Чтобы добавить ${ACC[f.k]}, сначала уберите один фрукт.`;return}
  k=norm(on?k.replace(f.k,''):k+f.k);try{history.replaceState(null,'','#'+k)}catch(e){}show(true)};$('swap').append(b)});
$('minus').onclick=()=>{if(q>1){q--;price()}};$('plus').onclick=()=>{q++;price()};
$('buy').onclick=()=>{fly($('big').firstChild);put(k,NAMES[k],list(k),PRICE,q);q=1;price()};
const read=()=>{const h=norm(location.hash.slice(1));if(NAMES[h])k=h};
addEventListener('hashchange',()=>{read();show();scrollTo(0,0)});
ready.then(()=>{read();show()});
