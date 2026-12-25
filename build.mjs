import {mkdir,cp,writeFile} from 'node:fs/promises';
import sharp from 'sharp';
const B='https://lacasonamontanesa.com/img/';
// [source, output, trim black side bars]
const P=[['inicio/banda-reflejo','reflejo',1],['inicio/gal-porton','porton',0],['inicio/gal-sendero','sendero',0],['lobby','lobby',1],['corredor-mecedoras','balcon',1],['piscina-infinita','infinita',1],['kiosco-atardecer','atardecer',1],['inicio/gal-noche','noche',0],['habitacion-1','hab1',1],['habitacion-2','hab2',1],['habitacion-3','hab3',1],['habitacion-4','hab4',1],['inicio/ev-ceremonia','ceremonia',0],['inicio/ev-recepcion','recepcion',0],['inicio/gal-kiosco-casona','kiosco',1],['zona-humeda-sol','piscina',1],['inicio/pano-1','pano',0],['inicio/gal-habitacion','hab5',1],['inicio/esp-habitaciones','hab6',1],['evento-mg-9867','novios',0],['inicio/ev-boda','pastel',0],['evento-dji-0169','aerea',0],['evento-jfr-0137','carnaval',0],['evento-jfr-9682','baile',0],['evento-jfr-9929','desfile',0],['evento-jfr-0147','pista',0],['inicio/ev-decoracion','mesa',0],['evento-mg-9890','velas',0],['evento-mg-9957','kiosconoche',0]];
await mkdir('dist/img',{recursive:true});
await cp('src','dist',{recursive:true});
await Promise.all(P.map(async([s,o,trim])=>{
  const r=await fetch(B+s+'.jpg'); if(!r.ok) throw new Error(`${s}: ${r.status}`);
  const buf=Buffer.from(await r.arrayBuffer()); const m=await sharp(buf).metadata();
  let im=sharp(buf); if(trim){const x=Math.round(m.width*.034); im=im.extract({left:x,top:0,width:m.width-2*x,height:m.height});}
  if(['piscina','infinita','pano','kiosco','aerea','ceremonia'].includes(o)) im=im.modulate({saturation:1.28,brightness:1.04});
  await writeFile(`dist/img/${o}.webp`,await im.webp({quality:82}).toBuffer());
}));
const l=await fetch(B+'logo.png'); await writeFile('dist/img/logo.png',Buffer.from(await l.arrayBuffer()));
console.log('photos',P.length);
