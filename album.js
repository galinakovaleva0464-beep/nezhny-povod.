'use strict';
const demoWorks=[
 {
  "id": "p13",
  "name": "Лесной домик",
  "topic": "Детские торты",
  "detail": "Дверца, крохотный забор и кренделёк под самой крышей.",
  "src": "work-p13.webp"
 },
 {
  "id": "p08",
  "name": "Мишка в облаках",
  "topic": "Детские торты",
  "detail": "Первый день рождения. На верхушке торта мишка ждёт свой воздушный шар.",
  "src": "work-p08.webp"
 },
 {
  "id": "p10",
  "name": "Маме снова 18",
  "topic": "Для мам и бабушек",
  "detail": "Нежные цветы, ягоды и маленькая семейная шутка.",
  "src": "work-p10.webp"
 },
 {
  "id": "p02",
  "name": "Апельсиновое сердце",
  "topic": "Для любимых",
  "detail": "Шоколадные подтёки, дольки апельсина и сердечко из цедры.",
  "src": "work-p02.webp"
 },
 {
  "id": "p06",
  "name": "Первое сафари",
  "topic": "Детские торты",
  "detail": "Этот торт с жирафом, слоником и львёнком я испекла на первый день рождения дочки.",
  "src": "work-p06.webp"
 },
 {
  "id": "p04",
  "name": "Белые бабочки",
  "topic": "На день рождения",
  "detail": "Белые крылья, золотые свечи и цифры к двенадцатилетию.",
  "src": "work-p04.webp"
 },
 {
  "id": "p09",
  "name": "Золотые бантики",
  "topic": "На день рождения",
  "detail": "Кремовые волны и тонкие золотистые ленты.",
  "src": "work-p09.webp"
 },
 {
  "id": "p17",
  "name": "Сердце в ягодах",
  "topic": "Для любимых",
  "detail": "На белом креме золотое сердце и полумесяц из ягод.",
  "src": "work-p17.webp"
 },
 {
  "id": "p11",
  "name": "Сиреневые бабочки",
  "topic": "На день рождения",
  "detail": "Стайка бабочек и поздравления с юмором.",
  "src": "work-p11.webp"
 },
 {
  "id": "p01",
  "name": "Звёзды к юбилею",
  "topic": "Юбилейные",
  "detail": "Золотые звёзды и персональное поздравление к 60-летию.",
  "src": "work-p01.webp"
 },
 {
  "id": "p18",
  "name": "Розовое небо",
  "topic": "Детские торты",
  "detail": "Мишка в праздничном колпачке и облака из белого крема.",
  "src": "work-p18.webp"
 },
 {
  "id": "p03",
  "name": "Зимние веточки",
  "topic": "На день рождения",
  "detail": "Светлая обсыпка, тёмные ягоды и тонкие веточки.",
  "src": "work-p03.webp"
 },
 {
  "id": "p12",
  "name": "Серебряные тридцать",
  "topic": "Юбилейные",
  "detail": "Объёмные цифры и яркие акценты на белом торте.",
  "src": "work-p12.webp"
 },
 {
  "id": "p16",
  "name": "Рыбацкий привал",
  "topic": "Необычные торты",
  "detail": "Торт-пенёк с газетой и целым набором съедобных сюрпризов.",
  "src": "work-p16.webp"
 },
 {
  "id": "p14",
  "name": "Сиреневый праздник",
  "topic": "Детские торты",
  "detail": "Любимые герои, сердечки и сиреневые завитки.",
  "src": "work-p14.webp"
 },
 {
  "id": "p19",
  "name": "Мне точно 18!",
  "topic": "На день рождения",
  "detail": "Розовый торт с забавной надписью, шоколадом и ягодами.",
  "src": "work-p19.webp"
 },
 {
  "id": "p20",
  "name": "Сердечки к девятилетию",
  "topic": "Детские торты",
  "detail": "Праздничная девятка в окружении розовых сердец.",
  "src": "work-p20.webp"
 },
 {
  "id": "p21",
  "name": "Ягодный чизкейк",
  "topic": "Чизкейк",
  "detail": "Яркий ягодный слой, мята и цифры из шоколада.",
  "src": "work-p21.webp"
 }
]
const photoSrc=x=>x.src
const workGroups=["Детские торты","На день рождения","Для мам и бабушек","Для любимых","Юбилейные","Свадебные","Необычные торты","Бенто-торты","Десерты"]
const albumGroup=x=>products.slice(2).includes(x.topic)?'Десерты':workGroups.includes(x.topic)?x.topic:''
let albumFilter='',activeWork='',lastScroll=0
const workList=()=>demoWorks.filter(x=>!albumFilter||albumGroup(x)===albumFilter)
const focusWork=()=>demoWorks.find(x=>x.id===activeWork)
function works(){
 const filterNames=workGroups.filter(k=>demoWorks.some(x=>albumGroup(x)===k))
 if(!filterNames.includes(albumFilter))albumFilter=''
 const filters='<div role="group" aria-label="Категории альбома" class="albumFilters">'+['',...filterNames].map(s=>'<button class="choice" data-filter="'+s+'" aria-pressed="'+(s===albumFilter)+'">'+(s||'Все работы')+'</button>').join('')+'</div>'
 return heading('Мои работы')+albumTabs('works')+filters+'<div class="snapshots">'+workList().map(x=>
 '<button class="snapshot" data-photo="'+x.id+'"><img loading="lazy" src="'+photoSrc(x)+'" alt=""><span>'+esc(x.name)+'</span></button>').join('')+'</div>'+cta('ideas','Посмотреть эскизы')
}
function workDetail(){
 const x=focusWork()
 if(!x)return heading('Фото больше нет в альбоме')+row('works','К альбому','book')
 const list=workList(),idx=list.indexOf(x)
 const nav=list.length>1?'<div class="photoNav"><button class="tool" data-turn="-1" aria-label="Предыдущая работа">'+icon('back')+'</button><span>'+(idx+1)+' из '+list.length+'</span><button class="tool" data-turn="1" aria-label="Следующая работа">'+icon('back')+'</button></div>':''
 return heading(esc(x.name))+'<figure class="singleWork"><img src="'+photoSrc(x)+'" alt="'+esc(x.name)+'">'+nav+
 (x.detail?'<figcaption>'+esc(x.detail)+'</figcaption>':'')+'</figure>'+
 cta('orderPhoto','Хочу похожий')+cta('play','Собрать свой торт')
}
function turnPhoto(step){
 const list=workList()
 if(list.length<2)return
 activeWork=list[(list.indexOf(focusWork())+list.length+step)%list.length].id
 show('photo',true)
 const b=$('[data-turn="'+step+'"]')
 if(b)b.focus({preventScroll:true})
}
function bindAlbum(){
 if(current==='works'){
  $$('[data-filter]').forEach(b=>b.onclick=()=>{
   albumFilter=b.dataset.filter;lastScroll=0;show('works',true)
   $$('[data-filter]').find(n=>n.dataset.filter===albumFilter)?.focus({preventScroll:true})
  })
  $$('[data-photo]').forEach(b=>b.onclick=()=>{
   lastScroll=panel.scrollTop;activeWork=b.dataset.photo;show('photo')
  })
  panel.scrollTop=lastScroll
 }else{
  $$('[data-turn]').forEach(b=>b.onclick=()=>turnPhoto(+b.dataset.turn))
  const img=$('.singleWork img')
  if(!img)return
  let start
  img.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
  img.ontouchmove=e=>{if(e.touches.length>1)start=null}
  img.ontouchend=e=>{
   if(!start)return
   const x=e.changedTouches[0].clientX-start.clientX,y=e.changedTouches[0].clientY-start.clientY
   if(Math.abs(x)>46&&Math.abs(x)>Math.abs(y)*1.5)turnPhoto(x<0?1:-1)
   start=null
  }
 }
}
panel.addEventListener('keydown',e=>{
 if(current==='photo'&&$('#panelHelp').hidden&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();turnPhoto(e.key==='ArrowRight'?1:-1)
 }
})
