'use strict';
const demoAlbum=true
// Each card is shared by the album, the dessert menu and the filling book.
const recipeCards=[
 {src:'flavor-c08.webp',label:'Красный бархат',taste:0,info:'Красный бисквит, крем-чиз и ягодная начинка.'},
 {src:'flavor-c03.webp',label:'Медовик',taste:6,info:'Тонкие медовые коржи, сметанный крем и ягодный конфитюр.'},
 {src:'flavor-c11.webp',label:'Фисташка–малина',taste:12,info:'Фисташковый бисквит, мусс, малиновое конфи и сливочный крем.'},
 {src:'flavor-c01.webp',label:'Бисквитный с вишней',taste:10,info:'Шоколадный бисквит, вишнёвая начинка и крем-чиз на сливках.'},
 {src:'flavor-c12.webp',label:'Молочная девочка',taste:1,info:'Тонкие коржи со сливочным кремом. Начинку можно выбрать.'},
 {src:'flavor-c02.webp',label:'Прага',taste:13,info:'Шоколадный бисквит и крем с прослойкой абрикосового джема.'},
 {src:'flavor-c10.webp',label:'Молочный ломтик',taste:7,info:'Шоколадный бисквит, крем-чиз, ганаш и глазурь.'},
 {src:'flavor-c07.webp',label:'Дубайский',info:'Шоколадный бисквит, фисташковая паста и хрустящее тесто катаифи.'},
 {src:'flavor-c09.webp',label:'Клубничный тирамису',info:'Ванильные коржи, маскарпоне, клубничный мусс и пропитка.'},
 {src:'flavor-c04.webp',label:'Бенто-торты',product:1,info:'Красный бархат, карамельный банан, тройной шоколад и сникерс.'},
 {src:'flavor-c05.webp',label:'Капкейки',product:2,info:'Медовые с абрикосом, фисташка–малина, шоколадно-смородиновые и красный бархат.'},
 {src:'flavor-c06.webp',label:'Шоколадный чизкейк',product:5,info:'Шоколадная основа, шоколадный сырный слой, грецкие орехи и какао.'}
]
function albumTabs(active){
 const tabs=[['works','Мои работы'],['cards','Карточки вкусов']]
 if(demoAlbum)tabs.push(['ideas','Эскизы'])
 return '<div class="bookTabs" role="group" aria-label="Разделы альбома">'+tabs.map(([k,label])=>'<button data-go="'+k+'" aria-pressed="'+(k===active)+'">'+label+'</button>').join('')+'</div>'
}
function recipeIndex(){
 return heading('Карточки вкусов')+albumTabs('cards')+'<div class="snapshots recipes">'+recipeCards.map((c,i)=>
  '<button class="snapshot" data-go="recipe'+i+'"><img loading="lazy" decoding="async" src="'+c.src+'" alt=""><span>'+c.label+'</span></button>').join('')+'</div>'
}
const recipeFor=t=>recipeCards.findIndex(c=>c.taste===t)
function previewRecipe(i,label){
 const c=recipeCards[i]
 return '<button class="recipeLink" data-go="recipe'+i+'"><img loading="lazy" src="'+c.src+'" alt=""><span>'+(label||c.label)+'<small>Посмотреть карточку</small></span>'+icon('back')+'</button>'
}
function productCard(n){
 const i=recipeCards.findIndex(c=>c.product===n)
 if(i>=0)return previewRecipe(i,n===1?'Четыре вкуса бенто':n===2?'Четыре вкуса капкейков':null)
 return n===0?row('cards','Карточки вкусов','image'):''
}
function bookRow(t,i){
 const n=recipeFor(i)
 return n<0?row('taste'+i,t,'heart'):previewRecipe(n,t)
}
function studioCard(i){
 const n=recipeFor(i)
 return n<0?'':previewRecipe(n,'Что внутри?')
}
function recipeDetail(i){
 const c=recipeCards[i]
 const flavor=c.taste!==undefined
 const special=!c.product&&!flavor
 const direct=stack.at(-1)==='item'+c.product
 const action=direct?'backToProduct':flavor?'taste'+c.taste:special?'askRecipe'+i:'item'+c.product
 const button=flavor?(demoAlbum?'В конструктор':'Выбрать')+' · '+tastes[c.taste]:special?'Уточнить стоимость':'К десерту и ценам'
 const note=special?'<p class="note center">Стоимость и размер обсудим индивидуально.</p>':''
 return heading(c.label)+'<p class="center recipeSummary">'+c.info+'</p>'+
 '<div class="recipeTools"><button class="tool" data-leaf="-1" aria-label="Предыдущая карточка">'+icon('back')+'</button><button class="soft" data-zoom aria-pressed="false">Увеличить</button><button class="tool" data-leaf="1" aria-label="Следующая карточка">'+icon('back')+'</button></div>'+
 '<div class="recipeScroll" tabindex="0" role="region" aria-label="Карточка вкуса"><img class="recipeFull" src="'+c.src+'" alt="'+c.label+'. '+c.info+'"></div>'+note+
 (special&&demoAlbum?cta('flavors','Все начинки'):cta(action,button))+
 (stack.at(-1)!=='cards'?'<button class="soft wide" data-go="cards">Все карточки вкусов</button>':'')
}
function visitRecipe(i){
 const zoom=$('[data-zoom]'),frame=$('.recipeScroll')
 zoom.onclick=()=>{
  const large=frame.classList.toggle('magnified')
  zoom.textContent=large?'Уменьшить':'Увеличить'
  zoom.setAttribute('aria-pressed',String(large))
  frame.scrollTo?.(0,0)
 }
 $$('[data-leaf]').forEach(b=>b.onclick=()=>{
  show('recipe'+((i+Number(b.dataset.leaf)+recipeCards.length)%recipeCards.length),true)
  $('[data-leaf="'+b.dataset.leaf+'"]').focus({preventScroll:true})
 })
}
