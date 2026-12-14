'use strict';
// Each suggestion can open the corresponding part of the shop or run one editor action.
const flavorTip=['Мур! В моей книге 14 начинок. Выбирай любимую, а я добавлю её в твой тортик.','Открыть книгу','flavors']
const bakeTip=['Давай придумаем свой тортик? Можно выбрать форму, украсить кремом и даже нарисовать что-нибудь лапкой!','Собрать торт','play']
function studioTips(){
 const s=cake,ideas=[]
 const changeTab=(message,button,i)=>[message,button,()=>setTab(i)]
 const canWrite=s.who||s.when||s.person||s.age
 if(picked>=0)ideas.push(['Мяу! Двигай украшение лапкой. Рядом есть кнопки, чтобы его увеличить, повернуть или сделать копию.'])
 if(tab===5)ideas.push(['Нарисуй сердечко одним движением. Не получилось? Нажми «Отменить» и попробуй снова.'])
 if(tab===3)ideas.push([s.print===null?'Для сахарной печати годится и твоя фотография! Держи главное в центре кадра.':'Попробуй разные формы картинки. Проверь, что лица и надписи не попали под обрезку.'])
 if(tab===2){
  const charm=([3,4].includes(s.who)?[26,27,30]:s.who===1?[20,18,22]:[35,22,23]).find(id=>available(id)&&!s.items.some(item=>item.id===id))
  if(charm!==undefined&&s.items.length<72)ideas.push(['У меня лапки чешутся добавить ещё одно украшение. Как тебе вариант «'+toppings[charm]+'»?','Добавить на торт',()=>addPiece(charm)])
 }
 if(canWrite){
  const name=s.person.trim()
  const msg=s.who===1&&s.message!=='Мамочке'&&!name?'Мамочке':suggestions(s).find(t=>t!==s.message)
  if(msg)ideas.push([(s.who===1?'Для мамы хочется чего-то особенно нежного! ':'')+'Как тебе надпись «'+msg+'»?',s.message?'Заменить надпись':'Добавить надпись',()=>{
   snapshot();makeRoom();cake.message=msg;setTab(4);note(81)
  }])
 }else if(tab!==0||mode!=='setup'){
  ideas.push(['Скажи, для кого тортик и какой праздник. Я подберу картинки и поздравления!','Выбрать повод',()=>{mode='setup';setTab(0)}])
 }else ideas.push(['В поле «Для кого?» выбери, например, «Маме». Покажу три варианта с картинками и тёплыми словами.'])
 if(tab!==3)ideas.push(changeTab('Хочешь фото на торте? Для сахарной картинки можно загрузить свой снимок. В общий альбом он не попадёт.','Выбрать картинку',3))
 if(tab!==1)ideas.push(changeTab('Внутри сейчас «'+tastes[s.taste]+'». Хочешь поменять начинку, форму или цвет крема?','Открыть основу',1))
 if(tab!==2)ideas.push(changeTab((available(35)?'Я спрятался в разделе «Фигурки»! ':'')+'Украшения можно передвигать прямо на торте.','К украшениям',2))
 ideas.push(['Сохрани эскиз на память или нажми «Готово» и сделай открытку!','Сохранить эскиз',()=>exportCake(false)])
 return ideas
}
function guideTips(){
 const albumTip=['Хочешь посмотреть, какие тортики пекла Галина? Покажу фото и карточки вкусов!','В альбом','works']
 const dateTip=['Можно собрать свой тортик и превратить его в открытку для близкого человека.','Как играть','terms']
 if(!panel.open)return (inside.hidden?[
  ['Я Кренделёк, помощник Галины! Заходи, покажу, где мы придумываем тортики.','Зайти в домик','inside'],albumTip,bakeTip,
  ['За стеклом прячутся десерты. Там можно посмотреть цены и выбрать угощение.','К витрине','prices']
 ]:[albumTip,bakeTip,flavorTip,['В домике пахнет ванилью! А вот и письмо от Галины. Хочешь познакомиться?','Прочитать письмо','about'],dateTip]).filter(Boolean)
 if(current==='cards')return [['Нажми на карточку, и я покажу, что прячется между коржами. Кнопка «Увеличить» поможет прочитать мелкий текст.'],['Посмотрим, как Галина украшает готовые торты?','Мои работы','works'],flavorTip]
 if(current.startsWith('recipe'))return [['Стрелками над карточкой можно листать вкусы. Чтобы рассмотреть слои поближе, нажми «Увеличить».'],flavorTip]
 if(current==='play')return studioTips()
 if(current==='works'||current==='photo')return [['Загляни в карточки. Посмотрим, что внутри тортиков?','Показать карточки','cards'],['У меня есть шесть эскизов. Любой из них можно украсить по-своему!','К эскизам','ideas'],bakeTip]
 if(current==='ideas')return [['Нажми на любой эскиз. Его можно украсить по-своему, а если передумаешь, есть кнопка «Отменить».'],flavorTip,bakeTip]
 if(current==='done')return [['Хочешь намекнуть на подарок? Я добавлю на открытку твоё творение и чуть-чуть юмора.','Сделать открытку','makeCard'],['Эскиз можно скачать на телефон или компьютер. Готово!','Сохранить рисунок','savePicture']]
 if(current==='flavors')return [['Любишь сочетание сладкого и кислого? Попробуй «Лимон–черника».','Попробовать','taste4'],['Если любишь классику, я бы выбрал «Медовик»!','Хочу медовик','taste6'],bakeTip]
 if(current==='prices')return [['Для маленького сюрприза присмотрись к бенто. Самый маленький весит примерно 450–500 г.','Посмотреть бенто','item1'],albumTip,flavorTip]
 if(current==='terms')return [albumTip,bakeTip]
 return [albumTip,bakeTip,flavorTip,dateTip]
}
let tipIndex=0,tipTrigger=null
function closeTips(focus=false){
 for(const el of $$('.catTip'))el.hidden=true
 if(tipTrigger){
  tipTrigger.setAttribute('aria-expanded','false')
  if(focus&&tipTrigger.isConnected)tipTrigger.focus({preventScroll:true})
  tipTrigger=null
 }
}
function placeTip(){
 const box=$('#yardHelp')
 if(box.hidden)return
 const a=$('.scene:not([hidden]) .kitten').getBoundingClientRect()
 const x=clamp(a.left+a.width/2,box.offsetWidth/2+10,innerWidth-box.offsetWidth/2-10)
 box.style.left=x+'px'
 box.style.top=Math.max(12,Math.min(innerHeight-box.offsetHeight-12,Math.max(77,a.top-box.offsetHeight-12)))+'px'
}
function showTips(next=false,source=null){
 const box=$(panel.open?'#panelHelp':'#yardHelp')
 if(!next&&!box.hidden){closeTips(true);return}
 const tips=guideTips()
 tipIndex=next?(tipIndex+1)%tips.length:0
 const [message,label,action]=tips[tipIndex]
 if(!next)tipTrigger=source||$(panel.open?'[data-cat]':'.scene:not([hidden]) .kitten')
 tipTrigger.setAttribute('aria-expanded','true')
 box.innerHTML='<div class="guideHead"><i class="kittyBadge"></i><strong>Кренделёк</strong><button class="dismiss" aria-label="Закрыть подсказку">'+icon('x')+'</button></div><p aria-live="polite">'+esc(message)+'</p><div class="tipActions">'+(label?'<button class="doTip">'+esc(label)+'</button>':'')+'<button class="nextTip">Ещё совет</button></div>'
 box.querySelector('.dismiss').onclick=()=>closeTips(true)
 box.querySelector('.nextTip').onclick=()=>showTips(true)
 if(action)box.querySelector('.doTip').onclick=()=>{
  closeTips(true)
  if(typeof action==='function')action();else go(action)
 }
 box.hidden=false;placeTip()
 box.querySelector(next?'.nextTip':'.dismiss').focus({preventScroll:true})
}
panel.addEventListener('click',e=>{
 const b=e.target.closest('[data-cat]')
 if(b)showTips(false,b)
})
window.addEventListener('resize',placeTip)
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.catTip,[data-cat],.kitten'))closeTips()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.open)closeTips(true)})
