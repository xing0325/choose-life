import sharp from 'sharp'
import fs from 'node:fs'
const files=[]
const clamp=x=>Math.max(0,Math.min(255,Math.round(x)))
function ramp(x,lo,hi){
 const f=Math.min(1,Math.max(0,(x-lo)/(hi-lo)))
 return f*f*(3-2*f)
}
const catalogue=['40 carpet','70 platform','47 night','39 park','46 pints','56 shadow','41 baize','44 oxblood','61 strap','45 volcano','13 stop','10 palms','59 television']
const red=[.48,-.09,-.08],gold=[.35,.11,-.28],blue=[-.14,.05,.31],olive=[.06,.135,-.155]
for(const [index,entry] of catalogue.entries()){
 const [source,title]=entry.split(' '),num=Number(source),name=String(index+1).padStart(2,'0')+'-'+title
 const path='wallpapers/selective-color/'+name+'.jpg'
 files.push(path)
 if(index>=6 && index<=9 && fs.existsSync(path))continue
 const {data,info:{width,height}}=await sharp('originals/tmdb'+num+'.jpg').removeAlpha().raw().toBuffer({resolveWithObject:true})
 for(let i=0;i<width*height;i++){
 const j=i*3,r=data[j],g=data[j+1],b=data[j+2],x=i%width/width,y=Math.floor(i/width)/height,v=.299*r+.587*g+.114*b
 const scarlet=r-Math.max(g,b),amber=Math.min(r-b,g-b),grass=g-Math.max(r,b),sea=Math.min(g,b)-r
 let a=0,k=red
 switch(num){
 case 40: a=(scarlet-6)*.93*ramp(y,.389,.43)*(1-ramp(x,.56,.62)*(1-ramp(x,.72,.76))*(1-ramp(y,.44,.47)));break
 case 70: a=(amber-20)*1.6*ramp(x,.53,.55)*(1-ramp(x,.59,.604))*ramp(y,.309,.35)*(1-ramp(y,.44,.455));k=gold;break
 case 47: a=Math.max(scarlet-6,amber-6)*.67*(1-ramp(x,.34,.47)+ramp(x,.78,.9));k=[.45,.035,-.18];break
 case 39: a=(grass-4)*1.65*ramp(y,.52,.83);k=olive;break
 case 46: a=(amber-6)*1.9*ramp(y,.56,.69)*(1-ramp(y,.83,.95))*ramp(x,.21,.34)*(1-ramp(x,.57,.68));k=gold;break
 case 56: if(x>.39&&x<.88&&y>.36)a=(b-r-4)*1.3;k=blue;break
 case 13: if(x>.36&&x<.45&&y>.38&&y<.51)a=scarlet;break
 case 10: a=(sea-18)*.60*(1-ramp(y,.68,.85));k=[-.18,.07,.14];break
 case 59: if(x>.48&&x<.65&&y>.31&&y<.61)a=sea*.68;k=[-.19,.14,.13];break
 case 41: if(y>.575)a=grass;k=[.04,.18,-.16];break
 case 44: if(y<.865)a=scarlet-5;k=[.46,-.10,-.11];break
 case 61: if(x<.358&&y>.66)a=r-g-10;k=[.46,-.10,-.11];break
 case 45: if(y>.19&&y<.48)a=Math.min(r-g,g-b)*1.6;k=[.59,.08,-.43];break
 }
 let m=9+228*Math.pow(v/255,num===61?.97:[40,47,56].includes(num)?.79:.86)
 for(let q=0;q<3;q++)data[j+q]=clamp(m*[1.012,1,.968][q]+Math.max(0,a)*k[q])
 }
 const art=sharp(data,{raw:{width,height,channels:3}}),enc={quality:97,chromaSubsampling:'4:4:4'}
 await art.clone().jpeg(enc).toFile('grades/'+name+'.jpg')
 const plate=await art.resize(2560,1440,{fit:'inside',withoutEnlargement:true}).png().toBuffer()
 await sharp({create:{width:2560,height:1600,channels:3,background:'#191a19'}}).composite([{input:plate,gravity:'centre'}]).jpeg(enc).toFile(path)
}
fs.writeFileSync('wallpapers/index',files.join('\n')+'\n')
