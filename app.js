'use strict';
const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)]
const world=$('#world'),yard=$('#gardenScene'),inside=$('#kitchenScene'),panel=$('#panel'),page=$('#page')
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const esc=v=>String(v??'').replace(/[<>&"']/g,x=>'&#'+x.charCodeAt(0)+';')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const products=['Торт','Бенто-торт','Капкейки','Трайфлы','Меренговый рулет','Чизкейк']
const tastes=['Красный бархат','Молочная девочка','Наполеон классический','Черничный','Лимон–черника','Морковный с вишней и карамелью','Медовик','Молочный ломтик','Молочный шоколад–банан','Сникерс','Шоколад–вишня','Рафаэлло','Фисташка–малина','Прага']
const prices=['от 2 300 ₽/кг','от 1 300 ₽','250 ₽/шт.','350 ₽/шт.','2 200 ₽/шт.','от 2 600 ₽']
const sizes=['10 см · 450–500 г','12 см · 600–650 г','14 см · около 1 кг']
const cheese=['Нью-Йорк с клубникой','Шоколадный с шоколадной основой']
// Add only the confectioner's confirmed business chat URL here.
const orderContacts=[{label:'Открыть ВК',url:'https://vk.ru/id313605556'},{label:'Написать в Telegram',url:'https://t.me/GalinaKozhuhovskaya'},{label:'Открыть MAX',url:'https://max.ru/u/f9LHodD0cOI0NuBQKLUdHUiVrRkEiSKKqTXmTNwgQFnX0tr-fiR6OznfpbA'}]
let orderDraft=''
function makeOrderDraft(from){
 const lines=['Здравствуйте! Хочу обсудить заказ в «Нежном поводе».']
 if(from==='photo'){
  const work=focusWork()
  if(work)lines.push('Хочу торт, похожий на «'+work.name+'».')
 }
 if(from==='design'){
  lines.push('Придуманное оформление: '+shapes[cake.shape]+', '+finishes[cake.finish]+'.')
  if(tastes[cake.taste])lines.push('Начинка: '+tastes[cake.taste]+'.')
  if(events[cake.when]&&cake.when)lines.push('Повод: '+events[cake.when]+'.')
  if(cake.message.trim())lines.push('Надпись: '+cake.message.trim()+'.')
  lines.push('Эскиз могу прикрепить к сообщению.')
 }
 if(from.startsWith('item')){
  const name=products[Number(from.slice(4))]
  if(name)lines.push('Интересует: '+name+'.')
 }
 lines.push('Дата получения: ','Гостей или порций: ','Дополнительные пожелания: ')
 return lines.join('\n')
}
function orderView(){
 const links=orderContacts.filter(c=>c.url).map(c=>'<a class="orderChat" href="'+esc(c.url)+'" target="_blank" rel="noopener noreferrer">'+esc(c.label)+'</a>').join('')
 return heading('Обсудить заказ')+'<p>Проверь и дополни текст, затем скопируй его в сообщение Галине. Эскиз можно сохранить отдельно и прикрепить в чате.</p>'+
 '<label class="orderLabel" for="orderDraft">Текст сообщения</label><textarea class="orderDraft" id="orderDraft" rows="8">'+esc(orderDraft)+'</textarea>'+
 cta('copyOrder','Скопировать текст')+links+'<p class="note" id="orderStatus" role="status">Сайт не отправляет сообщение и не принимает оплату. Дату, декор и цену Галина подтвердит отдельно.</p>'
}
async function copyOrder(){
 const field=$('#orderDraft'),status=$('#orderStatus')
 try{await navigator.clipboard.writeText(field.value);status.textContent='Текст скопирован. Его можно вставить в чат.'}
 catch{field.focus();field.select();status.textContent='Автокопирование недоступно. Текст выделен, его можно скопировать вручную.'}
}
const orn='<div class="ornament">'+icon('heart')+'</div>'
const row=(go,label,symbol='',price='')=>'<button class="row" data-go="'+go+'">'+(symbol?icon(symbol):'')+'<span>'+label+'</span>'+(price?'<strong>'+price+'</strong>':'')+'<svg class="end"><use href="#back"/></svg></button>'
const cta=(go='play',label='Собрать торт')=>'<button class="red wide" data-go="'+go+'">'+icon('star')+label+'</button>'
const heading=x=>'<h2 id="heading" tabindex="-1">'+x+'</h2>'
let stack=[],current='',speaking=0,changing=false
let ctx,master,song,beat=0
function note(n,delay=0,volume=.05,duration=1.6){
 if(!ctx||ctx.state!=='running')return
 const t=ctx.currentTime+delay, osc=ctx.createOscillator(),gain=ctx.createGain()
 osc.type='sine';osc.frequency.value=440*2**((n-69)/12)
 gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(volume,t+.018);gain.gain.exponentialRampToValueAtTime(.0001,t+duration)
 osc.connect(gain);gain.connect(master);osc.start(t);osc.stop(t+duration+.01)
}
function tune(){
 if(document.hidden)return
 const melody=[76,79,81,0,79,76,74,0,72,76,79,83,81,0,79,0,77,81,84,0,83,79,76,0,74,76,77,79,72,0,0,0]
 if(beat%4===0)note([48,52,45,43,41,48,43,48][beat/4],0,.045,2.4)
 if(melody[beat])note(melody[beat],0,.036)
 if(beat%4===2)note([55,59,52,55,48,55,50,55][(beat-2)/4],0,.032,2)
 beat=(beat+1)%melody.length
}
async function music(){
 const b=$('.music')
 try{
 ctx??=new AudioContext()
 if(!master){master=ctx.createGain();master.connect(ctx.destination)}
 if(song){clearInterval(song);song=null;master.gain.value=0}
 else{await ctx.resume();master.gain.value=1;beat=0;tune();song=setInterval(tune,390)}
 b.setAttribute('aria-pressed',String(!!song));b.title=song?'Выключить музыку':'Включить музыку';b.setAttribute('aria-label',b.title)
 }catch{say('Не удалось включить музыку в этом браузере.')}
}
function resize(){
 const w=world.clientWidth,h=world.clientHeight,portrait=matchMedia('(max-aspect-ratio:9/10)').matches
 for(const a of $$('.art')){
  const inner=a.parentElement===inside
  let width=w,height=h
  if(portrait){
   width=Math.max(w,h*(inner?.5:.53))
   height=Math.max(h,Math.min(w/.64,h*(inner?1.12:1.26)))
  }else{
   width=Math.max(w,Math.min(h*1.72,w*(inner?1.21:1.72)))
   height=Math.max(h,Math.min(w/1.82,h*(inner?1.07:1.22)))
  }
  a.style.width=width+'px';a.style.height=height+'px'
 }
}
resize();window.addEventListener('resize',resize)
for(let i=0;i<38;i++){
 const m=document.createElement('i'),s=1+Math.random()*3
 m.className='mote'
 m.style.cssText='left:'+Math.random()*99+'%;top:'+Math.random()*96+'%;width:'+s+'px;height:'+s+'px;animation-delay:-'+Math.random()*10+'s;animation-duration:'+(4+Math.random()*6)+'s'
 $('#sparkles').append(m)
}
$('#sparkles').insertAdjacentHTML('beforeend','<i class="butterfly"></i><i class="butterfly r"></i>')
for(let i=0;i<6;i++)$('.smoke').insertAdjacentHTML('beforeend','<i style="animation-delay:-'+i*.83+'s"></i>')
function say(text){
 const b=$('.bubble'),a=$('.scene:not([hidden]) .kitten').getBoundingClientRect()
 clearTimeout(speaking);b.textContent=text;b.hidden=false
 b.style.left=Math.max(b.offsetWidth/2+12,Math.min(innerWidth-b.offsetWidth/2-12,a.left+a.width/2))+'px'
 b.style.top=Math.max(95+b.offsetHeight,a.top-12)+'px'
 speaking=setTimeout(()=>{b.hidden=true},3800)
}
function greet(){
 showTips()
 const a=$('.scene:not([hidden]) .kitten').getBoundingClientRect()
 for(let i=0;i<5;i++){
  const p=document.createElement('i');p.className='pop';p.textContent='♥'
  p.style.cssText='top:'+(a.top+a.height*.46)+'px;left:'+(a.left+a.width/2)+'px;--offset:'+(i-2)*35+'px;animation-delay:'+i*.09+'s'
  world.append(p);setTimeout(()=>p.remove(),2100)
 }
 note(79);note(84,.12)
}
async function changeScene(toKitchen){
 if(panel.open)panel.close()
 if(changing||inside.hidden===!toKitchen)return
 changing=true
 const prev=toKitchen?yard:inside,next=toKitchen?inside:yard
 const wait=ms=>new Promise(r=>setTimeout(r,motion.matches?0:ms))
 $('.bubble').hidden=true
 note(76);note(84,.14)
 await next.querySelector('img').decode().catch(()=>{})
 prev.classList.add('leave');await wait(490)
 prev.hidden=true;prev.classList.remove('leave');next.hidden=false;next.classList.add('arrive')
 world.classList.toggle('inside',toKitchen);resize()
 await wait(600);next.classList.remove('arrive');changing=false
}
function item(n){
 let details=''
 if(n===0)details='<p>Выбери одну из 14 начинок. Для тортов весом до 2 кг стоимость рассчитываю индивидуально. Декор оплачивается отдельно.</p>'+row('flavors','Все начинки','book')
 if(n===1)details=sizes.map((x,i)=>row('size'+i,x,'',['1 300 ₽','1 700 ₽','2 300 ₽'][i])).join('')+'<p class="note">Вес зависит от начинки. Простое оформление, надпись и упаковка входят в цену. Сложный рисунок и дополнительный декор оплачиваются отдельно.</p>'
 if(n===5)details=cheese.map((x,i)=>'<div class="line"><span>'+x+'</span><strong>'+['2 600 ₽','2 800 ₽'][i]+'</strong></div>').join('')+'<p>Диаметр 19–20 см, вес около 1,5 кг. Хватит на 8–10 порций.</p>'
 if(n>=2)details+='<p>'+(n===2?'От 6 штук. Минимальный набор — 1 500 ₽. ':'')+'Декор и свежие ягоды оплачиваются отдельно.</p>'
 return heading(products[n])+'<p class="center signature">'+prices[n]+'</p>'+orn+productCard(n)+details+(n<2?cta('bake'+n,n===0?'Собрать торт':'Собрать бенто'):cta('ideas','Посмотреть идеи'))+cta('orderItem','Обсудить этот десерт')
}
function renderView(k){
 if(k==='cards')return recipeIndex()
 if(k.startsWith('recipe'))return recipeDetail(+k.slice(6))
 if(k.startsWith('item'))return item(+k.slice(4))
 switch(k){
 case 'order':return orderView()
 case 'nav':return heading('В гостях у Кренделька')+row(inside.hidden?'inside':'outside',inside.hidden?'Войти в кондитерскую':'Вернуться во двор','home')+row('prices','Десерты и цены','cake')+row('flavors','Книга начинок','book')+row('works','Мои работы','image')+row('ideas','Альбом идей','star')+row('about','Обо мне','heart')+row('orderGeneral','Обсудить заказ','heart')+row('terms','Как играть','star')+cta()+'<div class="center"><button class="soft" data-go="pause">'+(world.classList.contains('paused')?'Включить анимацию':'Остановить анимацию')+'</button></div>'
 case 'prices':return heading('Десерты и цены')+['Торты','Бенто-торты','Капкейки','Трайфлы','Меренговый рулет','Чизкейки'].map((x,i)=>row('item'+i,x,'',prices[i])).join('')+'<p class="note">Здесь можно выбрать десерт и подготовить сообщение Галине. Оплаты на сайте нет.</p>'+cta('orderGeneral','Обсудить заказ')
 case 'terms':return heading('Как играть')+orn+'<h3>Загляни в домик</h3><p>Нажми на Кренделька, чтобы получить подсказку. В «Моих работах» загляни в раздел «Эскизы». Там шесть готовых идей.</p><h3>Нарисуй свой торт</h3><p>Выбери повод, начинку и форму. Перетаскивай украшения, рисуй кремом и добавляй поздравления.</p><h3>Сделай подарок</h3><p>Нажми «Готово», чтобы сохранить рисунок. А кнопка «Намекнуть на подарок» сделает из него открытку.</p><p class="note">Это игра. Можно подготовить текст и самостоятельно написать кондитеру. Сайт не отправляет сообщения, не принимает оплату и не загружает твои фото.</p>'+cta()
 case 'about':return heading('Привет, я Галина!')+'<img class="portrait" src="galina.webp" alt="Галина Кожуховская в розовом фартуке с клубничкой">'+'<div class="about"><p>Я Галина Кожуховская, мама в декрете и домашний кондитер из Читы. Пеку на заказ с 2023 года.</p><p>Люблю придумывать торты для близких. Для мамы я испекла целую корзинку с грибами, а на первый день рождения дочки поселила на торте жирафика, львёнка и слоника.</p><p>Пеку с удовольствием, выбираю только качественные продукты. Беру немного заказов, потому что в каждый вкладываю душу.</p></div><p class="signature">Галина Кожуховская ♡</p>'+cta('prices','Выбрать десерт')+cta('orderGeneral','Написать Галине')
 case 'flavors':return heading('Книга начинок')+row('cards','Карточки всех вкусов','image')+'<p class="center note">Нажми на вкус с фото, чтобы рассмотреть разрез и узнать состав.</p>'+tastes.map((x,i)=>(i%7===0?'<h3>От '+(i===0?'2 300':'2 500')+' ₽ за кг</h3>':'')+bookRow(x,i)).join('')+'<p class="note">До 2 кг — индивидуальный расчёт. Декор оплачивается отдельно.</p><h3>Стоимость по запросу</h3>'+recipeCards.map((c,i)=>!c.product&&c.taste===undefined?previewRecipe(i):'').join('')
 case 'play':return builder()
 case 'works':return works()
 case 'photo':return workDetail()
 case 'ideas':return heading('Альбом идей')+albumTabs('ideas')+'<p class="center">Выбери эскиз Кренделька и укрась его по-своему.</p>'+templates()+'<p class="note center">Каждый эскиз можно изменить и сохранить как открытку.</p>'
 case 'done':return heading('Твой тортик готов!')+'<div class="finished"><canvas width="1140" height="840" id="finished"></canvas><p class="signature">'+esc(tastes[cake.taste])+'</p><p>'+esc(shapes[cake.shape])+' · '+esc(finishes[cake.finish])+'</p></div>'+cta('orderDesign','Обсудить этот торт')+cta('savePicture','Сохранить эскиз')+ '<button data-go="makeCard" class="outline wide">'+icon('gift')+'Намекнуть на подарок</button><div class="note center" id="resultStatus" role="status"></div><div class="center"><button data-go="edit" class="soft">Вернуться к торту</button></div>'
 }
}
let cardScroll=0
function show(k,back=false){
 if(current==='cards'&&k.startsWith('recipe'))cardScroll=panel.scrollTop
 if(k==='cards'&&!back)cardScroll=0
 if(k!==current&&['cards','works','ideas'].includes(k)&&['cards','works','ideas'].includes(current))back=true
 if(!back){if(panel.open&&current!==k)stack.push(current);else if(!panel.open)stack=[]}
 closeTips()
 current=k
 if(k==='works'&&!back){albumFilter='';lastScroll=0}
 panel.classList.toggle('albumView',['works','ideas','cards'].includes(k))
 panel.classList.toggle('photoView',k==='photo')
 panel.classList.toggle('recipeView',k.startsWith('recipe'))
 panel.classList.toggle('editing',k==='play')
 page.innerHTML=renderView(k)
 $('.back').style.visibility=stack.length?'visible':'hidden'
 if(!panel.open)panel.showModal()
 panel.scrollTop=0;$('.bar .close').focus({preventScroll:true})
 if(k==='works'||k==='photo')bindAlbum()
 if(k==='cards')panel.scrollTop=cardScroll
 if(k.startsWith('recipe'))visitRecipe(+k.slice(6))
 if(k==='play')connectStudio()
 if(k==='ideas'){
  redraw()
  $$('[data-idea]').forEach(b=>b.onclick=()=>{
   snapshot();composition(cake,Number(b.dataset.idea));picked=-1;tab=2;drawOn=false
   show('play')
  })
 }
 if(k==='done')canvasDraw($('#finished'),cake)
}
function go(k){
 if(k==='backToProduct')return $('.back').click()
 if(k!=='hello')closeTips()
 if(k==='inside'||k==='outside')return changeScene(k==='inside')
 if(k==='music')return music()
 if(k==='hello')return greet()
 if(k==='close')return panel.close()
 if(k==='pause'){world.classList.toggle('paused');show('nav',true);return}
 if(k==='designed'){if(readyToSave())show('done');return}
 if(k==='savePicture'||k==='makeCard')return exportCake(k==='makeCard')
 if(k==='copyOrder')return copyOrder()
 if(['orderDesign','orderPhoto','orderGeneral','orderItem'].includes(k)){
  orderDraft=makeOrderDraft(k==='orderDesign'?'design':k==='orderPhoto'?'photo':k==='orderItem'?current:'general')
  return show('order')
 }
 if(k==='edit')return $('.back').click()
 if(k.startsWith('taste')||k.startsWith('size')||k.startsWith('bake')){
  snapshot()
  if(k.startsWith('taste'))cake.taste=Number(k.slice(5))
  else cake.shape=k==='bake0'?0:5
  drawOn=false;tab=1;return show('play')
 }
 show(k)
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;$('.bubble').hidden=true;go(b.dataset.go)})
$('.back').onclick=()=>{if(stack.length){show(stack.pop(),true)}}
$('.close').onclick=()=>{panel.close()}
panel.oncancel=e=>{if(!$('#panelHelp').hidden){e.preventDefault();closeTips(true)}}
panel.onclick=e=>{if(e.target===panel)panel.close()}
panel.onclose=()=>{closeTips();stack=[];current='';page.innerHTML=''}
function options(arr,picked){return arr.map(t=>'<option '+(picked===t?'selected':'')+'>'+t+'</option>').join('')}
