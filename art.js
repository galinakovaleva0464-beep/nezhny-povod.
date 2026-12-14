'use strict';
// Координаты украшений в атласе. Торт рисуется в пространстве 760 × 560.
const toppings = ['Клубника','Малина','Голубика','Мята','Апельсин','Лимон','Лайм','Персик','Инжир','Киви','Мандарин','Макарон','Крем','Безе','Шоколад','Конфета','Печенье','Трюфель','Роза','Ромашка','Пион','Бабочка','Бант','Сердце','Звезда','Жемчуг','Мишка','Зайка','Облако','Корона','Радуга','Свеча','Шарики','Золотая бабочка','Кренделёк','Котёнок']
const areas = [[20,1,196,215],[228,24,189,190],[435,28,185,176],[625,28,210,182],[836,18,211,197],[1047,9,204,205],
 [7,226,204,199],[211,231,211,191],[425,218,196,209],[628,222,204,210],[835,235,209,187],[1051,231,199,191],
 [9,436,203,191],[218,435,197,192],[417,440,204,185],[623,443,214,177],[838,434,204,194],[1050,429,195,198],
 [3,630,211,193],[219,634,192,187],[415,631,211,191],[625,638,209,174],[836,638,210,187],[1052,644,192,180],
 [5,833,207,197],[218,841,182,178],[421,826,181,205],[641,815,166,218],[817,847,227,169],[1045,831,207,188],
 [3,1052,220,181],[268,1027,88,225],[413,1032,191,218],[616,1041,208,206],[824,1045,215,191],[1040,1019,207,234]]
const labels=['Пионы','Плюшевый мишка','Корона','Воздушные шары','Жирафик','Школа','Золотые звёзды','Зимняя сказка','Кренделёк']
const dims=[83,61,44,74,90,77,79,80,85,70,75,92,55,64,78,87,75,65,112,68,122,86,115,66,59,25,142,146,78,118,163,120,165,83,85,155]
const viewed=new Map()
function loadArt(src){
 if(viewed.has(src))return viewed.get(src)
 const im=new Image()
 im.src=src;viewed.set(src,im);im.onload=()=>{if(typeof redraw==='function')redraw()}
 im.onerror=()=>viewed.delete(src)
 return im
}
const atlas=loadArt('decor.webp'),paper=loadArt('prints.webp')
const pi=Math.PI, turn=pi*2, clamp=(n,min,max)=>Math.max(min,Math.min(max,n))
function blend(hex,f){
 const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))
 return 'rgb('+rgb.map(v=>Math.round(f>0?v+(255-v)*f:v*(1+f)))+')'
}
function grad(c,x,y,u,v,stops){
 const g=c.createLinearGradient(x,y,u,v)
 stops.forEach(([p,color])=>g.addColorStop(p,color))
 return g
}
function oval(c,x,y,w,h,fill,stroke,line=1){
 c.beginPath();c.ellipse(x,y,w,h,0,0,turn)
 if(fill){c.fillStyle=fill;c.fill()}
 if(stroke){c.lineWidth=line;c.strokeStyle=stroke;c.stroke()}
}
function sticker(c,i,x,y,size,angle=0,shadow=true){
 if(!atlas.naturalWidth)return
 const [sx,sy,sw,sh]=areas[i],f=size/Math.max(sw,sh)
 c.save();c.translate(x,y);c.rotate(angle)
 if(shadow){c.shadowColor='#50201255';c.shadowBlur=5;c.shadowOffsetY=3}
 c.drawImage(atlas,sx,sy,sw,sh,-sw*f/2,-sh*f/2,sw*f,sh*f)
 c.restore()
}
function badge(c,key,x,y,size,style='Круг'){
 if(key===null)return
 c.save();c.translate(x,y)
 const r=size/2
 c.beginPath()
 if(style==='Круг')c.arc(0,0,r,0,turn)
 else if(style==='Сердце'){
  c.moveTo(0,r);c.bezierCurveTo(-2*r,-.32*r,-.76*r,-1.58*r,0,-.62*r)
  c.bezierCurveTo(.76*r,-1.58*r,2*r,-.32*r,0,r)
 }else c.roundRect(-r,-r,size,size,r*.1)
 c.fillStyle='#fffbec';c.fill();c.clip()
 if(typeof key==='number'){
  if(paper.naturalWidth)c.drawImage(paper,key%3*418+6,Math.floor(key/3)*418+5,406,406,-r,-r,size,size)
 }else{
  const im=loadArt(key)
  if(im.naturalWidth){
   const f=Math.min(im.width,im.height)
   c.drawImage(im,(im.width-f)/2,(im.height-f)/2,f,f,-r,-r,size,size)
  }
 }
 c.strokeStyle='#c6914777';c.lineWidth=3;c.stroke();c.restore()
}
function geometry(s){
 const two=s.shape===4, small=s.shape===5
 const a=two?149:small?205:s.shape===3?266:237
 const b=a*(s.shape===3?.398:.55)
 const cx=380,cy=two?161:small?241:224
 const z=two?104:small?123:146
 const co=Math.cos(s.angle),si=Math.sin(s.angle)
 const project=(x,y)=>[cx+a*(x*co-y*si),cy+b*(x*si+y*co)]
 const local=(X,Y)=>{const u=(X-cx)/a,v=(Y-cy)/b;return [u*co+v*si,-u*si+v*co]}
 return {two,a,b,cx,cy,z,project,local}
}
function outline(g,shape){
 const p=[]
 for(let i=0;i<200;i++){
  const t=turn*i/200;let x=Math.sin(t),y=-Math.cos(t)
  if(shape===1){x=x*x*x;y=-(13*Math.cos(t)-5*Math.cos(t*2)-2*Math.cos(t*3)-Math.cos(t*4)+2.4)/14.6}
  if(shape===2||shape===3){x=Math.sign(x)*Math.abs(x)**.2*.86;y=Math.sign(y)*Math.abs(y)**.2*.89}
  p.push(g.project(x,y))
 }
 return p
}
function path(c,p,offset=0){
 c.beginPath();p.forEach(([x,y])=>c.lineTo(x,y+offset));c.closePath()
}
function cakeLayer(c,g,s,lower=false){
 const {cx,cy,a,b,z}=g
 const shape=lower?0:s.shape
 const points=outline(g,shape)
 const color=s.color, dark=blend(color,-.24), pale=blend(color,.38)
 const left=Math.min(...points.map(p=>p[0])),right=Math.max(...points.map(p=>p[0]))
 const side=grad(c,left,0,right,0,[[0,blend(color,-.19)],[.12,blend(color,-.035)],[.32,pale],[.64,color],[.9,blend(color,-.11)],[1,dark]])
 const base=grad(c,0,cy-b,0,cy+b,[[0,color],[.6,blend(color,.41)],[1,blend(color,.22)]])
 c.save()
 path(c,points,z);c.shadowColor='#5c200f6b';c.shadowBlur=15;c.shadowOffsetY=11;c.fillStyle=dark;c.fill();c.restore()
 // Силуэт с объёмным бортом для любой формы, включая сердце
 const border=[]
 for(let x=Math.ceil(left);x<right;x+=2){
  let y=-Infinity
  for(let j=0;j<points.length;j++){
   const [x0,y0]=points[j],[x1,y1]=points[(j+1)%points.length]
   if((x0<=x&&x<x1)||(x1<=x&&x<x0))y=Math.max(y,y0+(x-x0)*(y1-y0)/(x1-x0))
  }
  if(isFinite(y))border.push([x,y])
 }
 const body=border.map(([x,y])=>[x,y-5]).concat(border.slice().reverse().map(([x,y])=>[x,y+z]))
 path(c,body);c.fillStyle=side;c.fill()
 c.save();c.clip()
 for(let n=0;n<border.length;n++){
  const [x,y]=border[n]
  c.fillStyle=grad(c,0,y,0,y+z,[[0,'#63221416'],[.18,'#fff6ee11'],[.65,'#601a0a03'],[1,s.finish===1?'#ba396eaf':'#71210c2e']])
  c.fillRect(x,y,2,z)
 }
 if(s.finish===2||s.finish===3){
  const glaze=s.finish===2?'#70362b':s.drip
  for(let n=0;n<border.length;n++){
   const [x,y]=border[n],u=(x-left)/36
   const d=15+(Math.sin(u*2.7)+1)*4+(.5+.5*Math.cos(turn*u))**5*(31+21*Math.sin(Math.floor(u+.5)*7.52))
   c.fillStyle=grad(c,0,y,0,y+d,[[0,glaze],[.33,blend(glaze,.07)],[1,blend(glaze,-.25)]])
   c.fillRect(x,y-5,2.1,d+5)
   c.fillStyle='#fff9ce48';c.fillRect(x,y+d-5,2,2)
  }
 }
 let seed=341
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 if(s.finish===4||s.finish===6||s.finish===7){
  for(let i=0;i<(s.finish===6?6200:115);i++){
   const x=left+rand()*(right-left),y=cy+rand()*(b*1.35+z)
   if(s.finish===7){
    c.save();c.translate(x,y);c.rotate(rand()*.7-.35)
    oval(c,0,0,rand()*38,rand()*7,['#fff4bf72','#b14d6360','#fffaf985','#e78a6566'][i%4]);c.restore()
   }else oval(c,x,y,rand()*(s.finish===4?4:1.55),rand()*(s.finish===4?3:1.5),s.finish===4?['#c39031','#edae29','#fff9bd'][i%3]:['#fff8e83d','#7423001c'][i%2])
  }
 }
 if(s.finish===5)for(let n=0;n<border.length;n+=2){
  const [x,y]=border[n],v=y+28+Math.abs(Math.sin((x-left)/(right-left)*pi*5))*z*.31
  oval(c,x,v,6,6,dark);oval(c,x,v-3,5,4,pale);oval(c,x,v+12,2.8,3.8,pale)
 }
 if(s.rim||s.finish===5)for(let n=1;n<border.length;n+=8){
  const [x,y]=border[n];sticker(c,12,x,y+z-6,24,0,false)
 }
 c.restore()
 path(c,points);c.fillStyle=s.finish===2?'#783a2e':s.finish===3?s.drip:base;c.fill()
 c.strokeStyle=s.finish===2?'#985239':s.finish===3?blend(s.drip,.25):blend(color,.6);c.lineWidth=3;c.stroke()
 if(s.rim||s.finish===5){
  const seg=points.map(([x,y],j)=>Math.hypot(x-points[(j+1)%points.length][0],y-points[(j+1)%points.length][1]))
  const total=seg.reduce((a,b)=>a+b,0),count=Math.round(total/23)
  for(let i=0,j=0,d=0;i<count;i++){
   const seek=i*total/count
   while(j<seg.length-1&&d+seg[j]<seek)d+=seg[j++]
   const f=(seek-d)/seg[j],[x,y]=points[j],[u,v]=points[(j+1)%points.length]
   sticker(c,12,x+(u-x)*f,y+(v-y)*f-5,32,0,false)
  }
 }
}
function drawText(c,s,size){
 let lines=s.message.trim().split('\n').slice(0,3)
 if(lines.length===1&&lines[0].length>15&&lines[0].includes(' ')){
  const line=lines[0];let mid=line.indexOf(' ')
  for(let i=0;i<line.length;i++)if(line[i]===' '&&Math.abs(i-line.length/2)<Math.abs(mid-line.length/2))mid=i
  lines=[line.slice(0,mid),line.slice(mid+1)]
 }
 const font=['italic 500 SIZEpx Lit, Georgia, serif','700 SIZEpx Nun, sans-serif','600 SIZEpx Lit, Georgia, serif'][s.font]
 let px=size*s.textSize
 c.font=font.replace('SIZE',px)
 const max=s.print!==null?s.printSize*1.39:1.45
 const widest=Math.max(1,...lines.map(x=>c.measureText(x).width))
 px=Math.min(px,px*max*geometry(s).a/widest)
 c.font=font.replace('SIZE',px);c.textAlign='center';c.textBaseline='middle'
 c.lineWidth=px*.07;c.strokeStyle=s.ink==='#ffffff'?'#68372686':'#fff7e39c';c.fillStyle=s.ink
 lines.forEach((v,i)=>{const y=(i-(lines.length-1)/2)*px*1.1;c.strokeText(v,0,y);c.fillText(v,0,y)})
}
function place(g,p){
 const [x,y]=g.project(p.x,p.y)
 return [clamp(x,85,675),clamp(y,78,455)]
}
function drawCake(c,s,selection=-1,stage=true){
 const g=geometry(s),{a,cx,cy,z,two}=g
 const floor=two?392:cy+z,w=two?303:a+65
 c.save()
 if(stage){
  const backdrop=grad(c,0,0,0,560,[[0,'#fae2cf'],[.45,'#fff3df'],[1,'#eed0b8']])
  c.fillStyle=backdrop;c.fillRect(0,0,760,560)
  for(let i=0;i<35;i++)oval(c,((i*97)%760),((i*149)%425),i%9+1,i%9+1,'#fffdf391')
 }
 const shade=c.createRadialGradient(cx,0,0,cx,0,317)
 shade.addColorStop(0,'#86483250');shade.addColorStop(1,'#8a351900')
 c.save();c.translate(0,505);c.scale(1,.17);oval(c,cx,0,317,317,shade);c.restore()
 const green=grad(c,216,0,544,0,[[0,'#799686'],[.32,'#d7e5d0'],[.58,'#b9d1c1'],[1,'#6a9586']])
 oval(c,cx,513,128,26,green,'#987154',2)
 c.beginPath();c.moveTo(cx-65,floor);c.quadraticCurveTo(cx-21,487,cx-115,507);c.bezierCurveTo(295,534,465,534,cx+115,507);c.quadraticCurveTo(cx+21,487,cx+65,floor);c.fillStyle=green;c.fill()
 const foot=two?124:Math.min(149,a*.54+20)
 oval(c,cx,floor+13,w,foot,green,'#af804e',3)
 oval(c,cx,floor,w,foot,'#e6edda','#daa557',4)
 oval(c,cx,floor,w-16,foot-11,'#ccddc7','#fffbea',3)
 if(two)cakeLayer(c,{cx,cy:264,a:240,b:113,z:119,project:(x,y)=>[cx+240*x,264+113*y]},s,true)
 cakeLayer(c,g,s)
 c.save();c.translate(cx,cy);c.scale(1,g.b/g.a);c.rotate(s.angle)
 if(s.print!==null)badge(c,s.print,0,0,a*s.printSize*2,s.cut)
 c.restore()
 if(s.message){
  const [x,y]=place(g,s.text);c.save();c.translate(x,y);c.scale(1,.79);c.rotate(s.angle)
  drawText(c,s,a*.19);c.restore()
 }
 for(const line of s.lines){
  c.beginPath();line.points.forEach(([x,y])=>c.lineTo(...g.project(x,y)))
  c.strokeStyle=line.color;c.lineCap='round';c.lineJoin='round';c.lineWidth=line.weight;c.stroke()
 }
 s.items.forEach((p,i)=>{
  const [x,y]=place(g,p),size=dims[p.id]*p.k*(two?.8:1)
  sticker(c,p.id,x,y,size,p.rot)
  if(selection===i){
   c.setLineDash([6,5]);oval(c,x,y,size*.58+4,size*.58+4,null,'#fffdf5',5)
   oval(c,x,y,size*.58+4,size*.58+4,null,'#9b2548',2.5);c.setLineDash([])
  }
 })
 c.restore()
}
function miniArt(canvas,print,id){
 const c=canvas.getContext('2d');c.clearRect(0,0,128,128)
 if(print)badge(c,id,64,64,124)
 else sticker(c,id,64,62,109,0,false)
}
