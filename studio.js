'use strict';
const people=['Выбрать','Маме','Папе','Дочке','Сыну','Мужу','Жене','Бабушке','Дедушке','Подруге','Другу','Коллеге','Учителю','Себе','Другому человеку']
const events=['Выбрать','День рождения','Юбилей','Первый годик','Годовщина','Свадьба','Гендер-пати','Выписка из роддома','Профессиональный праздник','Новый год','8 Марта','23 Февраля','Просто так','Другой повод']
const wishes=['Счастье в мелочах','С днём рождения!','С юбилеем!','Мне 1 годик','С годовщиной!','Совет да любовь!','Кто же там?','С рождением!','С праздником!','С Новым годом!','С 8 Марта!','С 23 Февраля!','С любовью','Поздравляю!']
const personal=[[],['Маме','Мамочке','Любимой маме','Самой лучшей маме','Мам, люблю тебя!'],['Папочке','Лучшему папе'],['Моей принцессе','Доченьке'],['Сыночку','Нашему герою'],['Любимому','Моей опоре'],['Моей любимой','Моей королеве'],['Бабуле','Милой бабушке'],['Дедушке','Любимому дедуле'],['Лучшей подруге','Красотке'],['Лучшему другу'],['От всей команды'],['Любимому учителю','Спасибо за всё!'],['Мне можно всё!','Я у себя одна'],[]]
const shapes=['Круг','Сердце','Квадрат','Прямоугольник','Два яруса','Бенто']
const finishes=['Гладкое','Градиент','Шоколадные подтёки','Цветные подтёки','Золотые брызги','Рюши Ламбет','Велюр','Мазки']
const palette=['#fff1d2','#ffb9c9','#f78783','#c2415b','#9a6146','#eab5d9','#c9afe7','#92c5ef','#9cdbc4','#c8d996','#ffe395','#ffffff']
const inks=['#813042','#4e2c22','#ffffff','#bc813a','#e84364','#4c7f65','#4570bc','#9c50b5']
const categories={'Ягоды':[0,1,2,3],'Фрукты':[4,5,6,7,8,9,10],'Цветы':[18,19,20,3],'Сладости':[11,12,13,14,15,16,17,34],'Украшения':[21,22,23,24,25,29,31,33],'Фигурки':[35,26,27,28,30,32]}
const tabs=['Идеи','Основа','Декор','Картинка','Надпись','Рисунок']
const tabIcons=['star','cake','heart','image','pen','brush']
const mkItem=(id,x,y,k=1,rot=0)=>({id,x,y,k,rot})
const makeCake=()=>({shape:0,taste:12,color:'#fff1d2',drip:'#ed7895',finish:0,rim:true,angle:0,message:'',font:0,ink:inks[0],textSize:1,text:{x:0,y:0},lines:[],items:[],print:null,printSize:.75,cut:'Круг',who:0,when:0,person:'',age:''})
let cake=makeCake(),undoPile=[],redoPile=[],picked=-1,tab=0,group=0,penColor=inks[0],penWidth=6,drawOn=false,drag=null,mode='setup',ownImage=null
function available(i){return i>=0&&i<toppings.length}
function sanitizeCake(){
 cake.items=cake.items.filter(q=>available(q.id))
 picked=-1
}
function composition(s,kind){
 s.items=[];s.print=null;s.lines=[];s.text={x:0,y:0};s.angle=0;s.cut='Круг';s.printSize=s.shape===1?.59:s.shape===2||s.shape===3?.69:.76
 s.message='';s.textSize=1;s.ink=inks[0];s.font=0;s.rim=true
 const add=(...args)=>{if(available(args[0]))s.items.push(mkItem(...args))}
 const ring=(ids,n,r=1,k=1,off=0)=>{for(let i=0;i<n;i++){const t=turn*i/n+off;add(ids[i%ids.length],Math.sin(t)*r,-Math.cos(t)*r,k,(i%3-1)*.14)}}
 if(kind===0){
  s.color='#ffdfdb';s.finish=0
  ring([0,2,1,2,19,2],18,.87,.82)
  add(3,-.25,-.2,1.3,-.25);add(3,.23,-.22,1.3,.42);add(0,0,-.24,1.32,.22);add(1,-.16,.13,1.14);add(2,.14,.12,1.18);add(22,0,1.46,1.2)
 }else if(kind===1){
  s.color='#fdf1da';s.finish=5
  for(const a of [[3,-.77,.27,1.4],[3,.56,-.67,1.43],[20,-.61,.64],[18,-.34,.83,.72],[19,-.84,.12,.65],[18,.7,-.39],[19,.46,-.72,.8],[21,.62,.56,.74],[25,.27,.87],[25,-.38,-.75]])add(...a)
  s.message='С любовью'
 }else if(kind===2){
  s.color='#96d8de';s.finish=1
  add(30,-.33,-.55,1.2);add(32,.42,-.75,1.15);add(26,0,-.08,1.13);add(28,.37,.31,.89);add(28,-.38,.35,.8);add(24,-.72,.04);add(24,.65,.1);add(24,0,1.46)
 }else if(kind===3){
  s.color='#f7d8b0';s.finish=2
  ring([11,17,12,14],12,.86,.92);add(34,-.1,-.31,1.25,-.23);add(16,.21,.03,.91,.35);add(15,-.15,.22)
 }else if(kind===4){
  s.color='#ffbbd3';s.finish=5;ring([25,23],14,.86,.64)
  add(22,0,1.49,1.14);s.message='Люблю!'
 }else if(kind===5){
  s.color='#c4e6cc';s.finish=0
  ring([19,0,25,13],12,.9,.71);add(35,0,-.23,1.15);add(34,.24,.15,.86,.3)
 }else{
  s.color='#fff1d2';s.finish=0;s.rim=false
 }
}
composition(cake,0)
const themeNames=['Клубничный сад','Пионы и шёлк','Первый праздник','Шоколадная мечта','Винтаж','Кренделёк']
function suggestions(s){
 const a=personal[s.who].slice()
 if(s.person.trim())a.unshift(s.person.trim()+(s.age?' · '+s.age:''))
 if(s.when)a.push(wishes[s.when])
 if(s.age)a.push(String(s.age))
 return [...new Set(a.concat(['С любовью','Счастье в мелочах']))]
}
function matches(s){
 const who=s.who,day=s.when
 const best=day===9?7:who===12?5:day===3?4:[3,4].includes(who)?3:[2,5,8,10].includes(who)?6:[1,6,7,9].includes(who)?0:day===1?3:8
 const rest=[best,...(who===1?[2,1]:[day===1?3:1]),0,1,2,3,4,5,6,7,8]
 return [...new Set(rest)]
}
function printName(key){
 if(typeof key==='number')return labels[key]
 return 'Своя фотография'
}
function applyPrint(s,key,caption=true){
 s.items=s.items.filter(p=>Math.hypot(p.x,p.y)>.75)
 s.print=key;s.cut='Круг';s.printSize=[1,2,3].includes(s.shape)?.61:.76
 s.text={x:0,y:[1,4,8].includes(key)?-.25:0};s.angle=0
 if(caption)s.message=suggestions(s)[0]
}
function makeRoom(){
 if(!cake.message)cake.items=cake.items.filter(p=>Math.hypot(p.x,p.y)>.5)
 picked=-1
}
function recommend(s,idx){
 composition(s,s.when===3||[3,4].includes(s.who)?2:1)
 s.items=[];s.finish=idx===1?5:0;s.color=['#ffe9d2','#ffb9c9','#b6ddda'][idx];s.rim=true
 const key=matches(s)[idx]
 applyPrint(s,key)
 s.message=typeof key==='number'?(suggestions(s)[idx]||suggestions(s)[0]):''
 const deco=[[18,19],[22,25],[24,28]][idx]
 for(let i=0;i<5;i++){
  const id=deco[i%2];if(available(id))s.items.push(mkItem(id,(i-2)*.31,1.34-Math.abs(i-2)*.085,i===2?.8:.52))
 }
}
function snapshot(){
 undoPile.push(structuredClone(cake));if(undoPile.length>36)undoPile.shift()
 redoPile=[]
}
function historyUndo(reverse=false){
 const from=reverse?redoPile:undoPile,to=reverse?undoPile:redoPile
 if(!from.length)return
 to.push(structuredClone(cake));cake=from.pop();sanitizeCake();refreshStudio()
}
const ico=(k,t,action=k,extra='')=>'<button class="tool '+extra+'" type="button" aria-label="'+t+'" title="'+t+'" data-act="'+action+'">'+icon(k)+'</button>'
function builder(){
 return '<div class="studioTitle">'+heading('Собери торт')+'</div><div class="studio"><section class="drawSpace"><div class="preview"><canvas width="1140" height="840" id="design" aria-label="Эскиз твоего торта"></canvas><div class="undo">'+ico('undo','Отменить')+ico('redo','Повторить')+'</div><div class="random">'+ico('star','Случайный торт','random')+'</div><aside id="tools"></aside></div><button type="button" class="kit" data-cat aria-controls="panelHelp" aria-expanded="false" title="Кренделёк, подскажи!"><canvas width="128" height="128" id="miniCat"></canvas><span id="hint" aria-live="polite"></span></button></section><section class="workbench"><div role="group" class="studioTabs">'+tabs.map((x,i)=>'<button data-tab="'+i+'">'+icon(tabIcons[i])+x+'</button>').join('')+'</div><section id="controls"></section></section></div><div class="studioFooter"><div id="rate"></div><div class="export">'+ico('save','Сохранить эскиз','save')+'<button data-act="share" class="present" aria-label="Намекнуть на подарок" title="Намекнуть на подарок">'+icon('gift')+'<span>Намекнуть на подарок</span></button></div><button class="red" data-go="designed">'+icon('check')+'Готово</button></div><div class="studioToast" role="status" hidden></div>'
}
let toastId
function inform(msg){
 const status=$('#resultStatus');if(status){status.textContent=msg;return}
 const toast=$('.studioToast');if(!toast)return
 toast.textContent=msg;toast.hidden=false;clearTimeout(toastId);toastId=setTimeout(()=>toast.hidden=true,3200)
}
function canvasDraw(el,s,selection=-1,stage=true){
 const c=el.getContext('2d')
 c.save();c.scale(el.width/760,el.height/560)
 c.clearRect(0,0,760,560);drawCake(c,s,selection,stage);c.restore()
}
function repaint(){
 const canvas=$('#design');if(!canvas)return
 canvasDraw(canvas,cake,picked)
 const cost=cake.shape===5?'от 1 300 ₽':cake.taste>=7?'от 2 500 ₽/кг':'от 2 300 ₽/кг'
 $('#rate').innerHTML='<b>'+cost+'</b><small>Декор согласуем отдельно</small>'
 $('[data-act=undo]').disabled=!undoPile.length
 $('[data-act=redo]').disabled=!redoPile.length
}
function redraw(){
 repaint()
 if($('#miniCat'))miniArt($('#miniCat'),false,35)
 $$('canvas[data-item]').forEach(x=>miniArt(x,false,+x.dataset.item))
 $$('canvas[data-art]').forEach(x=>miniArt(x,true,printKey(x.dataset.art)))
 $$('[data-example]').forEach(x=>{
  const sample=makeCake(),n=+x.dataset.example
  if(n<0){Object.assign(sample,{who:cake.who,when:cake.when,person:cake.person,age:cake.age});recommend(sample,-n-1)}
  else composition(sample,n)
  canvasDraw(x,sample,-1,false)
 })
}
function toolView(){
 const active=picked>=0?cake.items[picked]:null
 $('#tools').innerHTML=active?'<div class="quick">'+ico('minus','Уменьшить','smaller')+ico('plus','Увеличить','larger')+ico('turn','Повернуть украшение','twist')+ico('copy','Копировать','duplicate')+ico('bin','Убрать украшение','delete')+'</div>':'<div class="quick">'+ico('turn','Повернуть торт','turn')+ico('bin','Очистить оформление','clear')+'</div>'
 $('#hint').textContent=active?toppings[active.id]+' · передвигай пальцем. Для поворота торта нажми на пустое место.':drawOn?'Рисуй прямо на торте! Последнюю линию можно отменить.':[
 cake.who||cake.when?'Хочешь идею для надписи? Нажми на меня!':'Для кого печём? Выбери повод или попробуй готовый дизайн.',
 'Выбери вкус и форму. Цвет можно смешать самостоятельно!',
 'Нажми на украшение и передвинь его на торте.',
 'Возьми сахарную картинку или загрузи своё фото.',
 'Надпись можно перетащить туда, где она смотрится лучше.',
 'Подпиши тортик от руки или нарисуй что-нибудь смешное!'
 ][tab]
}
const chips=(key,values,selected)=>'<div class="choices">'+values.map((name,i)=>'<button data-field="'+key+'" data-value="'+i+'" aria-pressed="'+(selected===i)+'">'+esc(name)+'</button>').join('')+'</div>'
const swatches=(key,values,v)=>'<div class="swatches">'+values.map(col=>'<button aria-label="Цвет '+col+'" aria-pressed="'+(col===v)+'" data-dye="'+key+'" data-color="'+col+'" style="background-color:'+col+'"></button>').join('')+'<label title="Другой цвет"><input type="color" aria-label="Свой цвет" data-palette="'+key+'" value="'+v+'"></label></div>'
const range=(key,min,max,v,step=.05)=>'<input aria-label="'+({printSize:'Размер картинки',textSize:'Размер надписи',penWidth:'Толщина линии'}[key])+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'" data-range="'+key+'">'
const choose=(name,k,arr,idx)=>'<label>'+name+'<select data-select="'+k+'">'+options(arr,arr[idx])+'</select></label>'
const captionChips=()=>'<div class="choices">'+suggestions(cake).map((text,i)=>'<button data-say="'+i+'">'+esc(text)+'</button>').join('')+'</div>'
const example=(i,name)=>'<button data-idea="'+i+'"><canvas data-example="'+i+'" width="304" height="224"></canvas><span>'+esc(name)+'</span></button>'
function personalIdeas(){
 const pics=matches(cake)
 return '<div class="themes">'+[0,1,2].map(n=>example(-n-1,typeof pics[n]==='string'?printName(pics[n]):(suggestions(cake)[n]||suggestions(cake)[0]))).join('')+'</div>'
}
function templates(){
 return '<div class="themes">'+themeNames.map((x,i)=>example(i,x)).join('')+'</div>'
}
function printKey(i){return i==='own'?ownImage:matches(cake)[+i]}
function editTab(){
 const s=cake
 switch(tab){
 case 0:return '<div class="switches"><button data-act="setup" aria-pressed="'+(mode==='setup')+'">Подбери мне</button><button data-act="manual" aria-pressed="'+(mode==='manual')+'">Я сам кондитер</button></div>'+
 (mode==='setup'?'<div class="twoCols">'+choose('Для кого?','who',people,s.who)+choose('Какой повод?','when',events,s.when)+'</div><div class="twoCols"><label>Имя или обращение<input data-info="person" maxlength="27" value="'+esc(s.person)+'" placeholder="По желанию"></label><label>Возраст<input data-info="age" maxlength="3" inputmode="numeric" value="'+esc(s.age)+'" placeholder="По желанию"></label></div><div id="personalIdeas">'+(s.who||s.when||s.person||s.age?personalIdeas():'')+'</div><h3>Готовые композиции</h3>'+templates():'<p>Начни с чистого торта или доработай любой из вариантов.</p><button class="outline" data-act="blank">Собрать с нуля</button>'+templates())
 case 1:return choose('Начинка','taste',tastes,s.taste)+studioCard(s.taste)+'<h3>Форма</h3>'+chips('shape',shapes,s.shape)+'<h3>Цвет крема</h3>'+swatches('color',palette,s.color)+'<h3>Покрытие</h3>'+chips('finish',finishes,s.finish)+(s.finish===3?'<h3>Цвет подтёков</h3>'+swatches('drip',inks,s.drip):'')+'<label class="check"><input type="checkbox" id="rim" '+(s.rim?'checked':'')+'>Кремовый бортик</label>'
 case 2:{
  const names=Object.keys(categories)
  const ids=categories[names[group]].filter(available)
  return chips('group',names,group)+'<div class="ingredients">'+ids.map(i=>'<button data-add="'+i+'"><canvas width="128" height="128" data-item="'+i+'"></canvas>'+toppings[i]+'</button>').join('')+'</div>'+(ids.length?'':'<p>В этой группе пока нет украшений.</p>')+'<p class="note">Свежие ягоды и фрукты зависят от сезона. Наличие уточню при заказе.</p>'
 }
 case 3:{
  const prints=matches(s)
  return '<label class="upload">'+icon('image')+'Загрузить своё фото<input type="file" id="ownFile" '+accept+'></label><div class="fileStatus note" role="status"></div><small>Снимок останется на твоём устройстве. Он будет виден на эскизе и открытке.</small>'+
  (s.print===null?'':'<div class="flexible"><b>Размер</b>'+range('printSize',.28,1,s.printSize)+'</div>'+chips('cut',['Круг','Квадрат','Сердце'],['Круг','Квадрат','Сердце'].indexOf(s.cut))+'<button data-act="noPrint" class="soft">Убрать картинку</button>')+
  '<h3>Сахарные картинки</h3><div class="printGrid">'+(ownImage?'<button data-print="own"><canvas width="128" height="128" data-art="own"></canvas>Моё фото</button>':'')+prints.map((key,i)=>'<button data-print="'+i+'" aria-pressed="'+(s.print===key)+'"><canvas data-art="'+i+'" width="128" height="128"></canvas>'+esc(printName(key))+'</button>').join('')+'</div>'
 }
 case 4:return '<label>Текст на торте<textarea rows="2" maxlength="65" id="words" placeholder="Напиши своё поздравление">'+esc(s.message)+'</textarea></label>'+captionChips()+'<h3>Шрифт</h3>'+chips('font',['Курсив','Округлый','Классика'],s.font)+'<div class="flexible"><b>Размер</b>'+range('textSize',.45,1.7,s.textSize)+'</div>'+swatches('ink',inks,s.ink)+'<button data-act="noText" class="soft">Убрать надпись</button>'
 case 5:return '<button class="outline" data-act="inkMode">'+(drawOn?'Закончить рисунок':'Рисовать на торте')+'</button><h3>Цвет</h3>'+swatches('pen',inks,penColor)+'<div class="flexible"><b>Толщина</b>'+range('penWidth',2,19,penWidth,1)+'</div><button class="soft" data-act="erase">Стереть рисунок</button>'
 }
}
function refreshStudio(reset=false){
 if(!$('#design'))return
 const controls=$('#controls'),scroll=reset?0:controls.scrollTop
 $$('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.tab===tab)))
 controls.innerHTML=editTab()+(tab===0?'<button class="outline" data-act="share">'+icon('gift')+'Намекнуть на подарок</button><p class="note">Сохрани открытку с тортом или поделись ею с близкими.</p>':'')
 controls.scrollTop=scroll
 toolView();redraw()
}
function setTab(i){
 tab=i;drawOn=i===5;picked=-1;refreshStudio(true)
 const b=$('[data-tab="'+i+'"]');b.parentElement.scrollLeft=b.offsetLeft-b.parentElement.offsetWidth/2+b.offsetWidth/2
}
function addPiece(id,other){
 if(cake.items.length>=72){inform('На торте уже 72 украшения. Убери одно, чтобы добавить новое.');return}
 snapshot();const j=cake.items.length,t=j*2.39
 cake.items.push(other?{...other,x:clamp(other.x+.12,-1,1)}:mkItem(id,.51*Math.sin(t),-.55*Math.cos(t)))
 picked=cake.items.length-1
 note(77);toolView();repaint()
}
function act(b){
 const d=b.dataset,action=d.act
 if(d.tab!==undefined)return setTab(+d.tab)
 if(d.add!==undefined)return addPiece(+d.add)
 if(action==='undo'||action==='redo')return historyUndo(action==='redo')
 if(action==='save'||action==='share')return exportCake(action==='share')
 if(action==='setup'||action==='manual'){mode=action;refreshStudio(true);return}
 if(action==='inkMode'){drawOn=!drawOn;refreshStudio();return}
 if(action==='duplicate'&&cake.items[picked])return addPiece(null,cake.items[picked])
 if(d.field==='group'){group=+d.value;refreshStudio();return}
 if(d.dye==='pen'){penColor=d.color;drawOn=true;refreshStudio();return}
 if(!action&&d.field===undefined&&d.dye===undefined&&d.say===undefined&&d.print===undefined&&d.idea===undefined)return
 snapshot()
 const p=cake.items[picked]
 if(d.dye)cake[d.dye]=d.color
 if(d.field)cake[d.field]=d.field==='cut'?['Круг','Квадрат','Сердце'][d.value]:+d.value
 if(d.field==='shape'&&cake.print!==null)cake.printSize=[1,2,3].includes(cake.shape)?.61:.76
 if(d.idea!==undefined){
  const n=+d.idea
  if(n<0)recommend(cake,-n-1)
  else composition(cake,n)
  picked=-1;inform('Готово! Любую деталь можно изменить.');note(81)
 }
 if(d.print!==undefined){
  applyPrint(cake,printKey(d.print),false);picked=-1
  if(!cake.message&&d.print!=='own'&&cake.who&&typeof cake.print==='number')cake.message=suggestions(cake)[0]
  inform('Во вкладке «Надпись» можно добавить поздравление.')
 }
 if(d.say!==undefined){makeRoom();cake.message=suggestions(cake)[d.say]}
 switch(action){
 case 'clear':case 'blank':composition(cake,6);picked=-1;drawOn=false;if(action==='blank')return setTab(1);break
 case 'random':composition(cake,Math.floor(Math.random()*6));cake.color=palette[Math.floor(Math.random()*palette.length)];cake.taste=Math.floor(Math.random()*14);picked=-1;note(79);note(84,.13);break
 case 'delete':cake.items.splice(picked,1);picked=-1;break
 case 'twist':if(p)p.rot+=pi/8;break
 case 'turn':cake.angle=(cake.angle+pi/6)%turn;break
 case 'smaller':case 'larger':if(p)p.k=clamp(p.k+(action==='larger'?.15:-.15),.3,2.4);break
 case 'noText':cake.message='';break
 case 'noPrint':cake.print=null;break
 case 'erase':cake.lines=[];break
 }
 refreshStudio()
}
function position(e){
 const r=$('#design').getBoundingClientRect()
 return [(e.clientX-r.left)*760/r.width,(e.clientY-r.top)*560/r.height]
}
function touch(e){
 if(drag||e.button>0)return
 const g=geometry(cake),[x,y]=position(e),[u,v]=g.local(x,y)
 e.currentTarget.setPointerCapture(e.pointerId)
 const idx=cake.items.findLastIndex(p=>{
  const [a,b]=place(g,p)
  return Math.hypot(x-a,y-b)<Math.max(28,dims[p.id]*p.k*(g.two?.42:.54))
 })
 const [tx,ty]=place(g,cake.text)
 let target=idx
 if(cake.message&&Math.abs(tx-x)<Math.min(190,25+cake.message.length*13)&&Math.abs(ty-y)<46&&(idx<0||tab===4))target='text'
 picked=typeof target==='number'?target:-1
 const obj=picked>=0?cake.items[picked]:cake.text
 if(drawOn){
  if(cake.lines.length>=120)return inform('Слишком много линий. Отмени последнюю или очисти рисунок.')
  snapshot()
  picked=-1;target='line'
  cake.lines.push({weight:penWidth,color:penColor,points:[[u,v],[u+.001,v+.001]]})
 }
 drag={target,id:e.pointerId,x:u-obj.x,y:v-obj.y,changed:false}
 toolView();repaint()
}
function move(e){
 if(!drag||drag.id!==e.pointerId||drag.target===-1)return
 const g=geometry(cake),[u,v]=g.local(...position(e))
 if(drag.target==='line'){
  const points=cake.lines.at(-1)?.points
  if(points&&points.length<1000)points.push([u,v])
 }else{
  if(!drag.changed){snapshot();drag.changed=true}
  const obj=drag.target==='text'?cake.text:cake.items[drag.target]
  if(!obj)return
  const [x,y]=g.project(u-drag.x,v-drag.y)
  const [a,b]=g.local(clamp(x,95,665),clamp(y,81,455))
  obj.x=a;obj.y=b
 }
 repaint()
}
async function customPhoto(input){
 const msg=$('.fileStatus')
 if(!input.files.length)return
 msg.textContent='Готовлю картинку…'
 try{
  const result=await preparePhoto(input.files[0])
  if(!input.isConnected)return
  await loadArt(result).decode()
  snapshot();ownImage=result;applyPrint(cake,result,false);picked=-1
  refreshStudio();inform('Фото на торте. Размер можно изменить ползунком.')
 }catch(e){msg.textContent=e.message||'Не получилось открыть фото.'}
}
function connectStudio(){
 drag=null;picked=-1
 const canvas=$('#design')
 canvas.onpointerdown=touch;canvas.onpointermove=move
 canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>drag=null
 const studio=page
 studio.onclick=e=>{
  if(current!=='play')return
  const b=e.target.closest('button');if(!b||b.dataset.go)return
  act(b)
 }
 studio.onchange=e=>{
  if(current!=='play')return
  const t=e.target,d=t.dataset
  if(d.select){
   snapshot();cake[d.select]=t.selectedIndex
   refreshStudio()
  }else if(t.id==='ownFile')customPhoto(t)
  else if(t.id==='rim'){snapshot();cake.rim=t.checked;repaint()}
  else if(d.palette)refreshStudio()
 }
 studio.onfocusin=e=>{
  if(current!=='play')return
  const t=e.target
  if(t.matches('#words,[data-info],[data-palette],[data-range]'))snapshot()
 }
 studio.oninput=e=>{
  if(current!=='play')return
  const t=e.target,d=t.dataset
  if(t.id==='words'){
   makeRoom()
   if(t.value.split('\n').length>3)t.value=t.value.split('\n').slice(0,3).join('\n')
   cake.message=t.value
  }
  if(d.info){
   if(d.info==='age')t.value=t.value.replace(/\D/g,'')
   cake[d.info]=t.value;$('#personalIdeas').innerHTML=personalIdeas();redraw()
  }
  if(d.range){if(d.range==='penWidth')penWidth=+t.value;else cake[d.range]=+t.value}
  if(d.palette){if(d.palette==='pen')penColor=t.value;else cake[d.palette]=t.value}
  repaint()
 }
 refreshStudio(true)
 Promise.allSettled([atlas.decode(),paper.decode(),document.fonts?.ready]).then(redraw)

}
function artwork(asCard=false){
 const el=document.createElement('canvas')
 el.width=1520;el.height=asCard?1520:1120
 const c=el.getContext('2d')
 if(!asCard){canvasDraw(el,cake);return el}
 c.scale(2,2)
 c.fillStyle='#fff4e3';c.fillRect(0,0,760,760)
 c.strokeStyle='#d5a873';c.lineWidth=2;c.beginPath();c.roundRect(16,16,728,728,28);c.stroke()
 c.fillStyle='#8c243e';c.textAlign='center';c.font='italic 500 42px Lit, Georgia, serif'
 c.fillText('Я тут собрала тортик мечты…',380,83,660)
 c.save();c.translate(0,99);drawCake(c,cake,-1,false);c.restore()
 c.font='700 25px Nun, sans-serif';c.fillText('Ни на что не намекаю!',380,670)
 c.font='italic 500 21px Lit, serif';c.fillText('Нежный повод   ♥   Чита',380,710)
 return el
}
function readyToSave(){
 if(!atlas.naturalWidth||!paper.naturalWidth||(typeof cake.print==='string'&&!loadArt(cake.print).naturalWidth)){
  inform('Дождись загрузки картинок или выбери другую.');return false
 }
 return true
}
async function exportCake(card){
 if(!readyToSave())return
 const el=artwork(card),link=location.protocol==='https:'?new URL('.',location.href).href:'', filename=card?'namyok.png':'nezhny-povod.png'
 if(card&&navigator.share){
  try{
   const blob=await new Promise(r=>el.toBlob(r)),files=[new File([blob],filename,{type:'image/png'})]
   if(navigator.canShare?.({files})){await navigator.share({files,title:'Нежный повод',text:'Ни на что не намекаю! '+link});return}
  }catch(e){if(e.name==='AbortError')return}
 }
 const a=document.createElement('a');a.download=filename;a.href=el.toDataURL();a.click()
 if(card){
  if(!link){inform('Открытка сохранена.');return}
  try{await navigator.clipboard.writeText('Ни на что не намекаю! '+link);inform('Открытка сохранена, ссылка на сайт скопирована.')}
  catch{inform('Открытка сохранена. Отправь её тому, кому хочешь намекнуть.')}
 }else inform('Эскиз готов. Загляни в загрузки.')
}
