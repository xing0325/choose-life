import sharp from 'sharp'
import fs from 'node:fs'
const files=['originals/trainspotting-grey-red.png',...fs.readFileSync('wallpapers/index','utf8').trim().split('\n')]
for(let wide of [false,true]){
 let layers=[]
 for(let i=0;i<files.length;i++){
 let w=660,h=wide?371:412,left=32+i%3*684,top=32+Math.floor(i/3)*(h+68)
 let num=String(i).padStart(2,'0'),name=i?files[i].split('/').pop().slice(3,-4):'railway'
 const input=await sharp(files[i]).resize(w,h).jpeg({quality:94}).toBuffer()
 if(!wide)fs.writeFileSync('previews/'+num+'.jpg',input)
 layers.push({input,left,top},{input:Buffer.from(`<svg width="640" height="48"><text font-family="Nimbus Sans" font-weight="bold" font-size="25" y="32" fill="#d8d5cc"><tspan fill="#d58a56">${num}</tspan>　${name}</text></svg>`),left,top:top+h})
 }
 const path=wide?'previews/16x9.jpg':'previews/contact.jpg'
 await sharp({create:{width:2092,height:32+5*((wide?371:412)+68),channels:3,background:'#222321'}}).composite(layers).jpeg({quality:95}).toFile(path)
 if(!wide)await sharp(path).resize(1120).toFile('previews/small.jpg')
}
