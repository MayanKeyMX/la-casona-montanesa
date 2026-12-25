const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let L='es';
/* language */
$$('[data-en]').forEach(e=>e.dataset.es=e.textContent);
$$('[data-en-label]').forEach(e=>e.dataset.esLabel=e.getAttribute('aria-label'));
$$('[data-en-alt]').forEach(e=>e.dataset.esAlt=e.alt);
const T={es:{rates:'Ver tarifas',quote:'Pedir cotización',h1:'Tarifa directa del hotel, sin comisiones de plataformas.',h2:'Abre WhatsApp con tu mensaje listo.',bad:'La salida debe ser después de la llegada.',num:'Escribe cuántas personas vienen.',
 all:['Desayuno incluido','piscina','jacuzzi','baño turco','restaurante','bar','WiFi','parqueadero','mini fútbol','voleibol','ping pong','bolirana y rana','juegos de mesa','hamacas','sendero ecológico','gimnasio al aire libre','amplias zonas verdes','y lugar para tu mascota']},
 en:{rates:'See rates',quote:'Get a quote',h1:'The hotel’s direct rate, with no platform fees.',h2:'Opens WhatsApp with your message ready.',bad:'Departure must be after arrival.',num:'Enter how many people are coming.',
 all:['Breakfast included','a pool','jacuzzi','Turkish bath','restaurant','bar','WiFi','parking','mini soccer','volleyball','ping pong','bolirana and rana','board games','hammocks','a nature trail','an outdoor gym','wide green lawns','and room for your pet']}};
const wa=t=>'https://wa.me/573174221785?text='+encodeURIComponent(t);
const engine=n=>`https://lacasonamontanesa.com/${L}/reservar?llegada=${$('#d1').value}&salida=${$('#d2').value}&personas=${n}&habitaciones=1`;
const iso=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const add=(s,k)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+k);return iso(d)};
const today=iso(new Date());{const d=new Date();d.setDate(d.getDate()+((5-d.getDay()+7)%7||7));$('#d1').value=iso(d);$('#d2').value=add(iso(d),2)}
$('#d1').min=today;$('#d2').min=add(today,1);
$('#d1').onchange=()=>{const a=$('#d1').value;if(a){$('#d2').min=add(a,1);if($('#d2').value<=a)$('#d2').value=add(a,2)}deal()};
const direct=()=>$('#por').value==='stay'&&+$('#n').value<=6;
function deal(){$('#go').textContent=direct()?T[L].rates:T[L].quote;$('#hint').textContent=direct()?T[L].h1:T[L].h2}
['#n','#por','#d2'].forEach(s=>$(s).addEventListener('input',deal));
$('#trato').onsubmit=e=>{e.preventDefault();const n=+$('#n').value,a=$('#d1').value,b=$('#d2').value;
 if(!n||n<1){$('#hint').textContent=T[L].num;return $('#n').focus()}
 if(!a||!b||b<=a){$('#hint').textContent=T[L].bad;return $('#d2').focus()}
 const why=$('#por').selectedOptions[0].textContent;
 const msg=L==='es'?`Hola, La Casona Montañesa. Somos ${n} personas y venimos a ${why}, del ${a} al ${b}. ¿Me envían una cotización?`:`Hello, La Casona Montañesa. We are ${n} people coming for ${why}, from ${a} to ${b}. Could you send me a quote?`;
 open(direct()?engine(n):wa(msg),'_blank','noopener')};
$('#trato').noValidate=true;
const pick=(k,n)=>{$('#por').value=k;$('#n').value=n||{stay:2,wedding:80,work:30,party:30}[k];deal();$('#trato').scrollIntoView({block:'center'});$('#n').focus({preventScroll:true})};
/* room cards: one tap opens live rates for the chosen dates */
const RM=[['Individual','Single',1,'hab1'],['Doble','Double',2,'hab4'],['Doble cabaña','Cabin double',2,'hab5'],['Triple','Triple',3,'hab3'],['Cuádruple','Quadruple',4,'hab2'],['Quíntuple','Quintuple',5,'hab6'],['Séxtuple','Sextuple',6,'balcon']];
function rooms(){const es=L==='es',f=s=>new Date(s+'T12:00').toLocaleDateString(es?'es-CO':'en-US',{day:'numeric',month:'long'}),a=$('#d1').value,b=$('#d2').value;
 if(a&&b){const l=Object.assign(document.createElement('a'),{href:'#trato',textContent:es?'Cambiar fechas':'Change dates'});$('#when').replaceChildren(es?`Tarifas del ${f(a)} al ${f(b)}. `:`Rates for ${f(a)} to ${f(b)}. `,l)}
 $('#cards').innerHTML=RM.map(([e,n,c,i],k)=>`<li><a class="card" target="_blank" rel="noopener" href="${engine(c).replace(/&/g,'&amp;')}"><img src="/img/${i}.webp" alt="" loading="lazy"><div><strong>${es?e:n}</strong><span>${es?(c>1?`Hasta ${c} personas`:'1 persona'):(c>1?`Sleeps ${c}`:'Sleeps 1')}${k===2?(es?', económica':', lower price'):''}</span><b>${es?'Ver tarifas':'See rates'}</b></div></a></li>`).join('')}
['#d1','#d2'].forEach(s=>$(s).addEventListener('change',()=>setTimeout(rooms)));
/* reel */
const W=[
 ['Bodas','Weddings','wedding',['ceremonia','novios','pastel','aerea'],'Di que sí en los jardines y celebra en el kiosco de guadua, con espacio para más de 100 invitados.','Say yes in the gardens, then celebrate in the bamboo pavilion with room for more than 100 guests.','Planear mi boda','Plan my wedding'],
 ['Fiestas','Parties','party',['carnaval','baile','desfile','pista'],'Quince años, cumpleaños y aniversarios. La pista es tuya.','Quinceañeras, birthdays and anniversaries. The dance floor is yours.','Planear mi fiesta','Plan my party'],
 ['Empresas','Company events','work',['kiosco','recepcion','atardecer'],'Convenciones, integraciones y desayunos de trabajo al aire libre, con alojamiento para el equipo.','Conventions, team days and working breakfasts in the open air, with rooms for the whole team.','Planear mi evento','Plan my event'],
 ['Cenas','Dinners','party',['mesa','velas','kiosconoche'],'Una mesa puesta con calma, para dos o para todos. Cuéntanos qué quieres celebrar.','A table set with care, for two or for everyone. Tell us what you’re celebrating.','Planear mi cena','Plan my dinner'],
 ['Descanso','Getaways','stay',['infinita','balcon','piscina'],'Piscina, jacuzzi, turco y hamacas, con desayuno incluido.','Pool, jacuzzi, Turkish bath and hammocks, with breakfast included.','Elegir mis fechas','Choose my dates']];
let w=0,sh=0,play=!calm,seen=false,held=0;const I={};
W.forEach((x,i)=>{x[3].forEach(n=>I[n]||(I[n]=$('#shots').appendChild(Object.assign(new Image(),{loading:'lazy',alt:'',src:`/img/${n}.webp`}))));const b=document.createElement('button');b.type='button';b.onclick=()=>{w=i;sh=0;held=6;reel()};$('#words').append(b)});
function reel(){const es=L==='es',x=W[w];Object.entries(I).forEach(([n,e])=>e.classList.toggle('on',n===x[3][sh]));[...$('#words').children].forEach((b,i)=>{b.textContent=W[i][es?0:1];b.setAttribute('aria-pressed',i===w)});
 $('#say').textContent=x[es?4:5];$('#plan').textContent=x[es?6:7];$('#pause').textContent=play?(es?'Pausar':'Pause'):(es?'Reproducir':'Play')}
$('#plan').onclick=()=>pick(W[w][2],w===3&&2);$('#pause').onclick=()=>{play=!play;reel()};
new IntersectionObserver(([e])=>seen=e.isIntersecting,{threshold:.3}).observe($('#hacemos'));
setInterval(()=>{if(!play||!seen||document.hidden)return;const n=W[w][3].length;if(++sh>=n){sh=0;if(held<=0)w=(w+1)%W.length}held--;reel()},1300);
function setLang(l){L=l;document.documentElement.lang=l;$$('[data-en]').forEach(e=>e.textContent=e.dataset[l]);$$('[data-en-label]').forEach(e=>e.setAttribute('aria-label',l==='es'?e.dataset.esLabel:e.dataset.enLabel));$$('[data-en-alt]').forEach(e=>e.alt=l==='es'?e.dataset.esAlt:e.dataset.enAlt);
 $('#lang').setAttribute('aria-checked',l==='en');$('[data-list]').replaceChildren(...T[l].all.map(t=>Object.assign(document.createElement('li'),{textContent:t})));
 $$('[data-wa]').forEach(a=>a.href=wa(l==='es'?'Hola, La Casona Montañesa. Quisiera cotizar una reserva.':'Hello, La Casona Montañesa. I would like a quote for a booking.'));deal();rooms();reel();try{localStorage.lang=l}catch{}dispatchEvent(new Event('relabel'))}
let s;try{s=localStorage.lang}catch{}
const q=new URLSearchParams(location.search).get('lang');
setLang(['es','en'].includes(q)?q:s||(navigator.language.startsWith('es')?'es':'en'));$('#lang').onclick=()=>setLang(L==='es'?'en':'es');
/* booking dock */
new IntersectionObserver(([e])=>$('#dock').classList.toggle('on',!e.isIntersecting)).observe($('#trato'));
/* film: plays only while on screen; captions follow the shots */
const C=[
 [0,'Deja la carretera atrás.','Leave the road behind.'],[9.5,'Pasa, estás en tu casa.','Come in, you’re home.'],
 [17,'Arte en cada pared.','Art on every wall.'],[24.5,'Di que sí junto a la piscina.','Say yes by the pool.'],
 [28,'Y entonces se encienden las luces.','Then the lights come on.'],[32.8,'Baila hasta tarde.','Dance until late.'],[38.6,'Tu casa lejos de casa.','Your home away from home.']];
{const v=$('#v'),cap=$('#cap');let want=!calm,last=-1;const lab=()=>$('#vp').textContent=want?(L==='es'?'Pausar':'Pause'):(L==='es'?'Reproducir':'Play');
 const text=()=>{const i=C.findLastIndex(c=>v.currentTime>=c[0]);if(i===last)return;last=i;cap.style.opacity=0;setTimeout(()=>{cap.textContent=C[Math.max(0,last)][L==='es'?1:2];cap.style.opacity=1},v.currentTime?350:0)};
 v.ontimeupdate=text;addEventListener('relabel',()=>{last=-1;text();lab()});text();lab();
 $('#vp').onclick=()=>{want=!want;want?v.play():v.pause();lab()};
 new IntersectionObserver(([e])=>{e.isIntersecting&&want?v.play().catch(()=>{}):v.pause()},{threshold:.25}).observe(v)}
/* living pool: the photo's water ripples and mirrors the headline */
(async()=>{if(calm)return;const cv=$('#agua'),gl=cv.getContext('webgl',{alpha:false});if(!gl)return;
 const im=new Image();im.src='/img/reflejo.webp';try{await im.decode();await document.fonts.load('600 40px "Cormorant Garamond"')}catch{return}
 /* the photo itself is untouched apart from color and contrast; only the water surface moves. .487 is its waterline */
 const fs=`precision highp float;uniform sampler2D P,H;uniform vec2 R,O,S;uniform float t,W,T;uniform vec3 D[8];
 const vec3 Y=vec3(.3,.59,.11);
 vec2 at(vec2 c){vec2 p=vec2(.5,.487);float e=1.-exp(-T*.8);return p+((c-O)/S-p)/(1.13-.1*e+.012*sin(T*.12));}
 vec3 px(vec2 q){return texture2D(P,clamp(q,0.,1.)).rgb;}
 vec3 rich(vec3 k,float s){float l=dot(k,Y),m=max(k.r,max(k.g,k.b)),n=min(k.r,min(k.g,k.b));return max(vec3(0.),mix(vec3(l),k,1.+s*(1.-.6*(m-n))));}
 void main(){vec2 c=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float d=c.y-W;vec3 k;
 if(d<0.){vec2 q=at(c);k=rich(px(q),.62);k=mix(k,k*k*(3.-2.*k),.18);k*=mix(1.05,.70,smoothstep(.55,1.,-d/W));}
 else{float z=d/(R.y-W),u=R.y/900.;float pz=.18+z;vec2 g=vec2(c.x/u/pz,d/u/pz);
 vec2 f=vec2(sin(g.y*.055-t*1.5+sin(g.x*.008+t*.5)*1.6),sin(g.y*.09+t*1.1+g.x*.012)+.6*sin(g.x*.021-t*1.7+g.y*.04));
 vec2 o=f*u*vec2(4.5,3.)*smoothstep(0.,.35,z);
 for(int i=0;i<8;i++){float a=t-D[i].z;if(a>0.&&a<3.5){vec2 e=(c-D[i].xy)*vec2(1.,2.4);float l=length(e)/u;float w=exp(-pow((l-a*120.)/26.,2.))*(1.-a/3.5);o+=normalize(e+.01)*w*sin((l-a*120.)*.22)*9.*u;}}
 k=rich(px(at(c+o)),.62);float lu=dot(k,Y);
 k=mix(k,mix(vec3(0.,.20,.44),vec3(.42,.92,1.),smoothstep(.06,.85,lu)),smoothstep(0.,.3,z)*.55);k=mix(k,k*k*(3.-2.*k),.3)*1.06;
 k+=vec3(.8,.95,1.)*pow(clamp(f.x*f.y*.62,0.,1.),6.)*.16*smoothstep(.25,.8,lu);
 vec2 m=vec2(c.x+o.x*2.2,W-(d+o.y*2.2)/.40);float h=m.y>0.?texture2D(H,m/R).r:0.;k=mix(k,vec3(.95,.98,1.),h*.6*(1.-smoothstep(.5,.95,z)));}
 vec2 v=c/R-.5;k*=1.-dot(v,v)*.3;
 gl_FragColor=vec4(clamp(k,0.,1.)*smoothstep(-.4,.9,T),1.);}`;
 const pr=gl.createProgram();for(const[ty,src]of[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,fs]]){const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(s));return}gl.attachShader(pr,s)}
 gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);
 const U=n=>gl.getUniformLocation(pr,n),tex=(i,s)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);if(s)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,s)};
 tex(0,im);tex(1);gl.uniform1i(U('P'),0);gl.uniform1i(U('H'),1);
 const hero=$('.hero'),h1=$('#h1'),tc=document.createElement('canvas');let dpr=1;
 const size=()=>{const W=hero.clientWidth,H=hero.clientHeight;dpr=Math.min(devicePixelRatio||1,1.5);cv.width=W*dpr;cv.height=H*dpr;gl.viewport(0,0,cv.width,cv.height);
  const hb=hero.getBoundingClientRect(),small=W<=820,db=$('#trato').getBoundingClientRect();const wl=small?db.top-hb.top-10:H*.59,v=.487,ar=im.width/im.height;
  const ih=Math.max(W/ar,wl/v,(H-wl)/(1-v)),iw=ih*ar,ox=(W-iw)*(small?.27:.5);
  gl.uniform2f(U('R'),cv.width,cv.height);gl.uniform1f(U('W'),wl*dpr);gl.uniform2f(U('O'),ox*dpr,(wl-v*ih)*dpr);gl.uniform2f(U('S'),iw*dpr,ih*dpr);
  tc.width=cv.width;tc.height=cv.height;const x=tc.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,tc.width,tc.height);
  if(!small){const r=h1.getBoundingClientRect(),fz=parseFloat(getComputedStyle(h1).fontSize);x.scale(dpr,dpr);x.font=`600 ${fz}px "Cormorant Garamond"`;try{x.letterSpacing=-.02*fz+'px'}catch{}x.fillStyle='#fff';x.textBaseline='alphabetic';x.translate(r.left-hb.left,r.top-hb.top+fz*.82);x.scale(r.width/x.measureText(h1.textContent).width,1);x.fillText(h1.textContent,0,0)}
  gl.activeTexture(gl.TEXTURE1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tc)};
 const drops=new Float32Array(24).fill(-99);let di=0,lx=0,ly=0,t=0;
 hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)*dpr,y=(e.clientY-r.top)*dpr;if(Math.hypot(x-lx,y-ly)<90*dpr)return;lx=x;ly=y;drops.set([x,y,t],di*3);di=(di+1)%8},{passive:true});
 size();new ResizeObserver(size).observe(hero);addEventListener('relabel',()=>requestAnimationFrame(size));let vis=true;new IntersectionObserver(([e])=>{if(e.isIntersecting&&!vis){vis=true;requestAnimationFrame(draw)}else vis=e.isIntersecting}).observe(hero);
 let t0=0;function draw(n){t=n/1000;t0||=t;gl.uniform1f(U('T'),t-t0);gl.uniform1f(U('t'),t);gl.uniform3fv(U('D'),drops);gl.drawArrays(gl.TRIANGLES,0,3);hero.classList.add('live');if(vis)requestAnimationFrame(draw)}
 requestAnimationFrame(draw)})();
