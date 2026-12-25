import {mkdir,cp,writeFile} from 'node:fs/promises';
import sharp from 'sharp';
const B='https://lacasonamontanesa.com/img/';
// [source, output, trim black side bars]
const P=[['inicio/banda-reflejo','reflejo',1],['inicio/gal-porton','porton',0],['inicio/gal-sendero','sendero',0],['lobby','lobby',1],['corredor-mecedoras','balcon',1],['piscina-infinita','infinita',1],['kiosco-atardecer','atardecer',1],['inicio/gal-noche','noche',0],['habitacion-1','hab1',1],['habitacion-2','hab2',1],['habitacion-3','hab3',1],['habitacion-4','hab4',1],['inicio/ev-ceremonia','ceremonia',0],['inicio/ev-recepcion','recepcion',0],['inicio/gal-kiosco-casona','kiosco',1],['zona-humeda-sol','piscina',1],['inicio/pano-1','pano',0],['inicio/gal-habitacion','hab5',1],['inicio/esp-habitaciones','hab6',1],['evento-mg-9867','novios',0],['inicio/ev-boda','pastel',0],['evento-dji-0169','aerea',0],['evento-jfr-0137','carnaval',0],['evento-jfr-9682','baile',0],['evento-jfr-9929','desfile',0],['evento-jfr-0147','pista',0],['inicio/ev-decoracion','mesa',0],['evento-mg-9890','velas',0],['evento-mg-9957','kiosconoche',0]];
// Clean up a photo without altering its content: levels, local contrast, color, resize, fine sharpening.
export async function enhance(input,{trim=0,width=1920,color=1.2}={}){
  const buf=await sharp(input).rotate().toBuffer(),m=await sharp(buf).metadata();
  const x=trim?Math.round(m.width*.034):0;
  const base=await sharp(buf).extract({left:x,top:0,width:m.width-2*x,height:m.height}).normalise({lower:.4,upper:99.6}).png().toBuffer();
  const clear=await sharp(base).sharpen({sigma:10,m1:.35,m2:.35,x1:2,y2:9,y3:9}).modulate({saturation:color}).png().toBuffer();
  return sharp(clear).resize({width,kernel:'lanczos3'}).sharpen({sigma:.9,m1:.4,m2:1.5,x1:2,y2:8,y3:12}).webp({quality:82}).toBuffer();
}
export async function preview(photo,out){
  const H=424,fade=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="${H}"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#f4efe4"/><stop offset=".16" stop-color="#f4efe4" stop-opacity="0"/></linearGradient></defs><rect width="1200" height="${H}" fill="url(#g)"/></svg>`);
  const pic=await sharp(await sharp(photo).resize({width:1200}).toBuffer()).extract({left:0,top:144,width:1200,height:H}).composite([{input:fade}]).png().toBuffer();
  await sharp({create:{width:1200,height:630,channels:3,background:'#f4efe4'}}).composite([{input:pic,left:0,top:630-H},{input:'src/brand/og.svg'}]).jpeg({quality:84,mozjpeg:true}).toFile(out);
}
const WIDTH={reflejo:2200,novios:1300,mesa:1300},people=['ceremonia','novios','pastel','carnaval','baile','desfile','pista','velas','recepcion'];
if(process.argv[1].endsWith('build.mjs')){
await mkdir('dist/img',{recursive:true});
await cp('src','dist',{recursive:true});
await Promise.all(P.map(async([s,o,trim])=>{
  const r=await fetch(B+s+'.jpg'); if(!r.ok) throw new Error(`${s}: ${r.status}`);
  const out=await enhance(Buffer.from(await r.arrayBuffer()),{trim,width:WIDTH[o]||(o.startsWith('hab')?1200:1920),color:o==='pano'?.64:people.includes(o)?1.02:1});
  await writeFile(`dist/img/${o}.webp`,out);
}));
// The finished film (three Higgsfield flights joined, 42 s, 1080p, silent)
const f=await fetch('https://d2ol7oe51mr4n9.cloudfront.net/user_3K1eFkxFueK50wlcWYAN3iVhFBl/cb59ddf3-1bcf-4874-94dd-8514d54c585f.mp4');
if(!f.ok) throw new Error('film: '+f.status); await writeFile('dist/film.mp4',Buffer.from(await f.arrayBuffer()));
// Link preview: the real pool photo with the saying and the logo on top
await preview('dist/img/reflejo.webp','dist/og.jpg');
console.log('photos',P.length);
}
