'use strict';
const accept='accept="image/*"'
async function preparePhoto(file){
 if(!file||!(file.type.match(/^image\/(png|jpeg|jpg|webp|avif|gif|heic|heif)$/i)||/\.(?:jpe?g|png|heic|heif|webp|avif)$/i.test(file.name)))throw Error('Выбери фото в формате JPG, PNG или WebP.')
 if(file.size>25000000)throw Error('Выбери файл размером до 25 МБ.')
 const data=await new Promise((ok,fail)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=fail;reader.readAsDataURL(file)})
 const im=new Image();im.src=data
 try{await im.decode()}catch{throw Error('Браузер не открыл этот файл. Попробуй JPG или PNG.')}
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d')
 for(const size of [2048,1600,1200,900]){
  const scale=Math.min(1,size/Math.max(im.width,im.height))
  canvas.width=Math.max(1,Math.round(im.width*scale));canvas.height=Math.max(1,Math.round(im.height*scale))
  c.fillStyle='#fff';c.fillRect(0,0,canvas.width,canvas.height);c.drawImage(im,0,0,canvas.width,canvas.height)
  const result=canvas.toDataURL('image/jpeg',.92)
  if(result.length<1550000&&result.length>90)return result
 }
 throw Error('Попробуй изображение меньшего размера.')
}
