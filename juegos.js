const sky=document.querySelector('#snow');
let seed=28;
function r(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
for(let i=0;i<154;i++){
 const s=document.createElementNS('http://www.w3.org/2000/svg',i%11?'circle':'path');
 const x=r()*100,y=r()*95;
 if(i%11){s.setAttribute('r',String(.48+1.1*r()));s.setAttribute('cx',x+'%');s.setAttribute('cy',y+'%')}
 else{s.setAttribute('d','M0 -6L1 -1 4 0 1 1 0 6 -1 1 -4 0 -1 -1Z');s.style.transform='translate('+x+'%,'+y+'%)'}
 s.setAttribute('fill',i%11?'#e5f7ff':'#ffe4a5');s.style.opacity=String(.16+r()*.66);sky.append(s)
}

const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const stars=all('.steps svg'),rounds=all('main section'),heading=$('#heading'),msg=$('#status');
const names=['El robo del taller','La foto del pasillo','El tren de la bodega','Las cartas perdidas','Los rollos de colores','Las luces del árbol','Enciende la estrella','La tapa secreta','La clave del taller','¡Lo lograste!'];
const symbols={llave:'Llave',estrella:'Estrella',regalo:'Regalo',pino3d:'Pino',corazon:'Corazón',copo:'Copo'};
// Fotos de la misión: una cuadrícula pequeña ampliada sin suavizar. Los originales
// también sirven para las cámaras de la primera caja y quedan intactos.
function fotoRetro(selector,ancho,alCargar){
 const foto=$(selector);
 function pintar(){
  const vista=document.createElement('canvas');
  vista.width=ancho;vista.height=ancho*9/16;
  const c=vista.getContext('2d',{alpha:false});
  if(!c||!foto.naturalWidth)return;
  c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';
  if('filter' in c)c.filter='contrast(1.09) saturate(1.17)';
  c.drawImage(foto,0,0,vista.width,vista.height);
  vista.setAttribute('role','img');vista.setAttribute('aria-label',foto.alt);
  vista.className=foto.className+' retro';vista.hidden=foto.hidden;
  foto.replaceWith(vista);
  if(alCargar)alCargar(vista);
 }
 if(foto.complete)pintar();
 else foto.addEventListener('load',pintar,{once:true});
}
fotoRetro('#first img.frame',112);
fotoRetro('#end img.frame',144);

// Las figuras de las cartas, las luces y las bobinas se dibujan por celdas.
const paleta={o:'#273343',b:'#854222',s:'#cb7426',a:'#ffc138',l:'#ffe589',w:'#fffce4',
 t:'#138c87',v:'#20cabc',i:'#89f7d9',r:'#ee3f56',d:'#b42145',p:'#ff9992',n:'#346ba2',c:'#8ddfff',g:'#42556d',h:'#8297ac'};
function figura(filas,colores=paleta){
 const trazos={},N=Math.max(filas.length,...filas.map(f=>f.length));
 const y0=Math.floor((N-filas.length)/2);
 filas.forEach((fila,y)=>{
  const x0=Math.floor((N-fila.length)/2);
  for(let x=0;x<fila.length;){
   const k=fila[x];let fin=x+1;
   while(fila[fin]===k)fin++;
   if(colores[k])trazos[k]=(trazos[k]||'')+'M'+(x0+x)+' '+(y0+y)+'h'+(fin-x)+'v1h-'+(fin-x)+'z';
   x=fin;
  }
 });
 return '<svg aria-hidden="true" shape-rendering="crispEdges" viewBox="0 0 '+N+' '+N+'">'+Object.entries(trazos).map(([k,d])=>'<path fill="'+colores[k]+'" d="'+d+'"/>').join('')+'</svg>';
}
const dibujos={
 corazon:figura([
 '....oooo..oooo....','..oorrrroorrrroo..','.orppprrrrrrrrro.','.orwwprrrrrrrrrdo.','.orwprrrrrrrrrrdo.','.orprrrrrrrrrrddo.','.orrrrrrrrrrrrddo.','..orrrrrrrrrrddo..','...orrrrrrrrddo...','....orrrrrrddo....','.....orrrrddo.....','......orrddo......','.......oddo.......','........oo........'
 ]),
 estrella:figura([
 '........oo........','.......oiio.......','.......oivo.......','......oivvto......','......oivvto......','.oooooivvvvtooooo.','oiiiivvvvvvvvvvvto','oivvvvvvvvvvvvvvto','.ovvvvvvvvvvvvtto.','..ovvvvvvvvvvtto..','...ovvvvvvvvtto...','....ovvvvvvtto....','....oivvvvvvto....','...oivvvtvvvtto...','...ovvttottvtto...','...ovtoo..ootto...','..otoo......ooto..','..oo..........oo..'
 ]),
 pino3d:figura([
 '........bb........','.......blab.......','......bllsab......','.....bllaasab.....','....bllaaaasab....','...bllaaaaaasab...','...bbblaaaasbbb...','.....blaaaasb.....','....bllaaaasab....','...bllaaaaaasab...','..bllaaaaaaaasab..','..bbblaaaaaasbbb..','...bllaaaaaasab...','..bllaaaaaaaasab..','.bllaaaaaaaaaasab.','.bbbbbbbaabbbbbbb.','.......baab.......','.......bbbb.......'
 ]),
 regalo:figura([
 '...bbbb....bbbb...','..bllllb..bllllb..','..bla.babbab.alb..','..bala.baab.alab..','...bbaaaaaaaabb...','.oooooooooooooooo.','.opprrrrllrrrrrdo.','.orrrrrrllrrrrrdo.','.oddddddassdddddo.','.oooooooooooooooo.','..orprrraarrrrdo..','..orprrraarrrrdo..','..orrrrraarrrrdo..','..orrrrraarrrrdo..','..orrrrraarrrrdo..','..odddddssdddddo..','..oooooooooooooo..'
 ]),
 llave:figura([
 '..............ooo...','.............olaao..','............olaaso..','...........olaasoo..','..........olaasoao..','.........olaasooao..','........olaaso.oo...','.......olaasooo.....','....oooolaasooao....','...ollallaaso.oo....','..olaaaaaaso........','.olaaoodaaaso.......','.olaoprrdaaso.......','.olaorrddaaso.......','.oasaoddassso.......','..oaaaaassso........','...osssssso.........','....oooooo..........'
 ]),
 copo:figura([
 '........nn........','.....n..cc..n.....','.....cn.cc.nc.....','......nccccn......','..n....nccn....n..','..cc...nccn...cc..','...cc..nccn..cc...','.nn.cc.nccn.cc.nn.','ncccccccwwcccccccn','ncccccccwwcccccccn','.nn.cc.nccn.cc.nn.','...cc..nccn..cc...','..cc...nccn...cc..','..n....nccn....n..','......nccccn......','.....cn.cc.nc.....','.....n..cc..n.....','........nn........'
 ]),
 dorso:figura([
 '........l........','.......lwl.......','........l........','........a........','.......ala.......','......allla......','.....allllla.....','....allllllla....','......allla......','.....allllla.....','....allllllla....','...allllllllla...','.....allllla.....','....allllllla....','...allllllllla...','..aaaaaaaaaaaaa..','.......ala.......','.......aaa.......'
 ])
};
const icon=k=>dibujos[k];
function bobina(k){
 const [,tono,borde]=spools[k];
 return figura([
 '..oooooooooooooo..','.ohhhhhhhhhhhhhgo.','.oggggggggggggggo.','..oooooooooooooo..','...oxmxxxxxxxzo...','...oxmxxxxxxxzo...','...ozmzzzzzzzzo...','...oxmxxxxxxxzo...','...ozmzzzzzzzzo...','...oxmxxxxxxxzo...','...ozmzzzzzzzzo...','...oxmxxxxxxxzoxx.','...oxmxxxxxxxzo.x.','...ozzzzzzzzzzo.x.','..oooooooooooooox.','.ohhhhhhhhhhhhhgx.','.oggggggggggggggo.','..oooooooooooooo..'
 ],{...paleta,x:tono,z:borde,m:k==='corazon'?'#ff9893':k==='estrella'?'#8bf7e2':'#ffe79e'});
}
let level=0,busy=false;
function say(t){msg.textContent=t}
function button(where,body,cls,fn,label){
 const b=document.createElement('button');
 b.className=cls;b.innerHTML=body;b.type='button';
 if(label)b.setAttribute('aria-label',label);
 b.addEventListener('click',()=>{if(!busy&&!b.disabled)fn(b)});
 $(where).append(b);
 return b;
}
function check(b,value='✓'){b.dataset.mark=value;b.disabled=true;b.classList.add('chosen')}
function medals(n,earned=false){
 $('.steps').setAttribute('aria-label',n+' de 3 estrellas');
 stars.forEach((star,i)=>star.setAttribute('class',i<n?'ok'+(earned&&i===n-1?' new':''):i===n?'next':''));
}
function show(index,focus=true){
 level=index;busy=false;say('');
 rounds.forEach((s,i)=>s.hidden=i!==index);
 heading.textContent=names[index];
 $('#progress').hidden=index===9;
 if(index<9)$('#progress').textContent='Prueba '+(index+1)+' de 9';
 medals(Math.floor(index/3));
 msg.hidden=index===9;
 try{history.replaceState({poloNorte:index===9?0:index},'')}catch{}
 if(focus){heading.focus({preventScroll:true});window.scrollTo(0,0)}
 if(index===2){
   const video=$('#carga video');
   video.muted=true;video.play().catch(()=>say('Toca el botón de reproducción para ver la salida.'));
 }
}
function advance(t){
 if(busy)return;
 busy=true;
 const next=level+1,won=next%3===0;
 if(level===2)$('#carga video').pause();
 say(won?['¡Ganaste la primera estrella!','¡Dos estrellas! Solo falta una.','¡Clave correcta! Ganaste las tres estrellas.'][next/3-1]:t);
 if(won)medals(next/3,true);
 setTimeout(()=>show(next),won?1320:940);
}
all('#first button').forEach(b=>b.onclick=()=>{
 if(busy)return;
 if(b.textContent==='2'){b.classList.add('good');advance('¡Eso! Uno naranjo y otro turquesa.')}
 else say('Fíjate en las antenas. ¡Inténtalo otra vez!');
});
const pieces=[3,2,1,0],positions=['arriba a la izquierda','arriba a la derecha','abajo a la izquierda','abajo a la derecha'];
let selected=-1,fotoPasillo=null;
function drawTiles(){
 all('.tile').forEach((b,i)=>{
   const id=pieces[i];
   if(fotoPasillo){
    let pieza=b.querySelector('canvas');
    if(!pieza){
     pieza=document.createElement('canvas');
     pieza.width=64;pieza.height=36;pieza.className='retro';pieza.setAttribute('aria-hidden','true');
     b.append(pieza);b.classList.add('conFoto');
    }
    pieza.getContext('2d').drawImage(fotoPasillo,(id%2)*64,id<2?0:36,64,36,0,0,64,36);
   }
   b.style.backgroundPosition=(id%2?'100%':'0')+' '+(id<2?'0':'100%');
   b.setAttribute('aria-pressed',String(i===selected));
   b.disabled=id===i;
   b.setAttribute('aria-label','Pieza '+(i+1)+(b.disabled?', en su lugar':', va '+positions[id]));
 });
}
for(let i=0;i<4;i++)button('#tiles','','tile',()=>{
 if(selected<0){selected=i;say('Ahora toca la pieza con la que quieres cambiarla.')}
 else{
  [pieces[i],pieces[selected]]=[pieces[selected],pieces[i]];
  selected=-1;
  const count=pieces.filter((v,k)=>k===v).length;
  say(count===0?'Prueba juntando los bordes de la cámara.':count+' de 4 piezas en su lugar.');
  if(count===4){$('#tiles').classList.add('done');$('.ref').hidden=true;advance('¡La foto volvió a quedar entera!')}
 }
 drawTiles();
});
drawTiles();
fotoRetro('img.ref',128,foto=>{fotoPasillo=foto;drawTiles()});
$('#look').onclick=()=>{
 if(busy)return;
 const img=$('.ref');img.hidden=!img.hidden;
 $('#look').textContent=img.hidden?'Ver foto completa':'Ocultar foto';
};
const inOrder=['estrella','corazon','pino3d'];
let loaded=0;
for(const kind of ['corazon','pino3d','estrella']){
 button('#figures',icon(kind)+'<span>'+symbols[kind]+'</span>','sym',b=>{
   if(kind!==inOrder[loaded]){say(loaded?'Mira qué figura viene después.':'Fíjate en la primera impresora que sigue al mapache.');return}
   check(b,++loaded);say('¡Bien! Ahora elige la siguiente figura.');
   if(loaded===3)advance();
 });
}
$('#watchHelp').onclick=()=>{
 if(busy)return;
 const v=$('#carga video');v.pause();
 if(v.readyState>=1)v.currentTime=7.85;
 say('Primero va la estrella, después el corazón y al final el pino.');
};
const deck=['llave','estrella','regalo','estrella','regalo','llave'];
let first=null,pairs=0;
function back(b){
 b.innerHTML=icon('dorso');b.className='card';
 b.setAttribute('aria-label','Carta '+b.dataset.n);
}
deck.forEach((kind,i)=>{
 const card=button('#pairs','','card',b=>{
   if(first===b)return;
   b.classList.add('show');b.innerHTML=icon(kind);
   b.setAttribute('aria-label','Carta '+(i+1)+', '+symbols[kind]);
   if(!first){first=b;say('Elige otra carta.');return}
   if(deck[Number(first.dataset.n)-1]===kind){
     for(const c of [first,b]){c.classList.add('matched');c.disabled=true}
     first=null;pairs++;
     if(pairs===3)advance('¡Encontraste las tres parejas!');
     else say(pairs===1?'¡Primera pareja! Sigue así.':'¡Te queda una pareja!');
   }else{
     busy=true;say('Son distintas. ¡Vuelve a intentarlo!');
     setTimeout(()=>{back(b);back(first);first=null;busy=false},980);
   }
 });
 card.dataset.n=i+1;back(card);
});
const spools={corazon:['Rojo','#ef4150','#aa2033'],estrella:['Turquesa','#26cabe','#086861'],pino3d:['Amarillo','#ffc04a','#995715']};
let chosen=null,paired=0;
for(const [k,[label]] of Object.entries(spools)){
 const coil=button('#coils',bobina(k)+'<span>'+label+'</span>','sym',b=>{
   if(chosen)chosen.setAttribute('aria-pressed','false');
   chosen=b;b.setAttribute('aria-pressed','true');say('Ahora toca la figura del mismo color.');
 },'Rollo '+label.toLowerCase());
 coil.dataset.key=k;coil.setAttribute('aria-pressed','false');
}
for(const k of ['pino3d','corazon','estrella']){
 button('#prints',icon(k)+'<span>'+symbols[k]+'</span>','sym',b=>{
  if(!chosen){say('Parte por un rollo de la fila de arriba.');return}
  if(chosen.dataset.key!==k){say('Ese color es para otra figura. Prueba de nuevo.');return}
  chosen.setAttribute('aria-pressed','false');check(chosen);check(b);chosen=null;paired++;
  if(paired===3)advance('¡Ya podemos imprimir otra vez!');
  else say('¡Calza perfecto! Elige otro rollo.');
 },symbols[k]+', color '+spools[k][0].toLowerCase());
}
const lights=['copo','corazon','estrella'],pattern=[2,0,1,2];
let tap=0,playing=false,started=false;
const lamps=lights.map((k,i)=>button('#lamps',icon(k),'sym',b=>{
 if(!started||playing)return;
 if(i!==pattern[tap]){
   say('Esa luz va en otro lugar. Prueba otra o repite la secuencia.');
   $('#seeLights').hidden=false;return;
 }
 b.classList.add('flash');setTimeout(()=>b.classList.remove('flash'),360);
 tap++;drawLights(tap);
 if(tap===pattern.length)advance();
 else say('¡Muy bien! Sigue con la siguiente luz.');
},symbols[k]));
for(const b of lamps)b.disabled=true;
function drawLights(count){
 $('#slots').innerHTML=pattern.map((lamp,i)=>i<count?'<div class="full">'+icon(lights[lamp])+'</div>':'<div>'+(i+1)+'</div>').join('');
}
drawLights(0);
async function replay(){
 if(busy||playing)return;
 started=false;tap=0;playing=true;drawLights(0);
 const pause=t=>new Promise(resolve=>setTimeout(resolve,t));
 $('#replay').disabled=true;$('#seeLights').hidden=true;$('#lamps').classList.add('playing');
 lamps.forEach(b=>{b.disabled=true;b.classList.remove('flash')});
 await pause(350);
 for(const i of pattern){
  say(symbols[lights[i]]);lamps[i].classList.add('flash');await pause(795);
  lamps[i].classList.remove('flash');await pause(265);
 }
 $('#replay').disabled=false;$('#replay').textContent='Repetir las luces';$('#lamps').classList.remove('playing');
 lamps.forEach(b=>b.disabled=false);playing=false;started=true;
 say('¡Tu turno! Toca las cuatro luces en el mismo orden.');$('#seeLights').hidden=false;
}
$('#replay').onclick=replay;
$('#seeLights').onclick=()=>{if(!playing&&!busy)say('Estrella, copo, corazón y estrella.')};
const goal=[2,10,12,6,10,9,3,10,8],wire=[2,5,6,3,10,12,9,5,8],turns=wire.map(()=>0),path=[0,1,2,5,4,3,6,7,8];
const dirs=['arriba','derecha','abajo','izquierda'];
const ends=['M50 50V0','M50 50H100','M50 50V100','M50 50H0'];
function wireImage(id){
 const lines=ends.filter((v,i)=>wire[id]&(1<<i)).join('');
 let mark=id===0?'<circle cx="43" cy="50" r="35" fill="#0c2b32" stroke="#fadc9d" stroke-width="3"/><path d="M43 22H57V30H51V39H46V44H65V51H59V59H53V66H47V73H41V78H34V69H38V56H22V49H27V42H32V35H37V29H43Z" fill="#ffe17b"/>':id===8?'<path d="M44 13H56V24H62V35H87V45H79V52H70V70H76V84H65V78H55V72H45V78H35V84H24V70H30V52H21V45H13V35H38V24H44Z" fill="currentColor" stroke="#ffe099" stroke-width="4"/>':'<rect x="40" y="40" width="20" height="20" fill="#c69248" stroke="#ffe6a7" stroke-width="4"/>';
 return '<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke-linecap="round"><path d="'+lines+'" stroke="#08282b" stroke-width="24"/><path class="wire" d="'+lines+'" stroke-width="15"/></g>'+mark+'</svg>';
}
const grid=wire.map((conn,i)=>{
 const locked=i===0||i===8;
 const key=button('#circuit',wireImage(i),locked?'track':'track wired',b=>{
   if(locked)return;
   wire[i]=((wire[i]<<1)&15)|(wire[i]>>3);
   b.querySelector('svg').style.transform='rotate('+(++turns[i]*90)+'deg)';
   grid.forEach(n=>n.classList.remove('highlight'));say('');power();
 });
 key.disabled=locked;return key;
});
function power(){
 const on=new Set([0]),queue=[0];
 while(queue.length){
  const a=queue.shift(),steps=[a-3,a%3<2?a+1:-1,a+3,a%3?a-1:-1];
  for(let d=0;d<4;d++){
    const j=steps[d];
    if(j<0||j>8||on.has(j)||!(wire[a]&(1<<d))||!(wire[j]&(1<<((d+2)%4))))continue;
    queue.push(j);on.add(j);
  }
 }
 grid.forEach((b,i)=>{
  b.classList.toggle('live',on.has(i));
  b.style.color=on.has(i)?'#ffcf50':'#486b65';
  let label=i===0?'Rayo':i===8?'Estrella':'Cable '+(i+1)+', '+dirs.filter((v,d)=>wire[i]&(1<<d)).join(' y ');
  b.setAttribute('aria-label',label+(on.has(i)?', encendido':''));
 });
 if(on.has(8))advance('¡La estrella volvió a brillar!');
}
power();
$('#cableHelp').onclick=()=>{
 if(busy)return;
 const i=path.find(i=>goal[i]!==wire[i]);if(i===undefined)return;
 grid.forEach(n=>n.classList.remove('highlight'));
 grid[i].classList.add('highlight');
 say('Gira la pieza marcada hasta unir '+dirs.filter((v,d)=>goal[i]&(1<<d)).join(' y ')+'.');
};
let target=1,half=false;
[4,2,6,1,5,3].forEach(n=>{
 button('#panel','<i aria-hidden="true"></i><span>'+n+'</span>','screw',b=>{
  if(target!==n){say('Ahora toca el tornillo '+target+'.');return}
  if(!half){
   half=true;b.classList.add('turn');say('¡Otra vuelta al '+target+'!');return
  }
  b.disabled=true;half=false;b.classList.add('out');b.querySelector('span').textContent='✓';
  b.setAttribute('aria-label','Tornillo '+n+' listo');target++;
  if(target===7)advance('¡Listo! Solo falta la clave secreta.');
  else say('¡Salió! Ahora toca el '+target+'.');
 },'Tornillo '+n);
});
const sequence=['llave','regalo','estrella'];
const code={regalo:'6',estrella:'3',llave:'8'};
const answer=sequence.map(k=>code[k]).join('');
$('.order').innerHTML=sequence.map(k=>'<div class="slot">'+icon(k)+'<span>'+symbols[k]+'</span><output aria-label="'+symbols[k]+'"></output></div>').join('');
const slots=all('.slot output');
let digits='';
function display(){
 slots.forEach((s,i)=>s.textContent=digits[i]||'');
 $('#erase').disabled=!digits.length||busy;
}
$('#erase').onclick=()=>{if(busy)return;digits=digits.slice(0,-1);display();say('')};
$('#hint').onclick=()=>{if(!busy)say('Parte por la llave, que vale 8. Después busca el regalo y al final la estrella.')};
all('#third .buttons button').forEach(b=>b.onclick=()=>{
 if(busy)return;
 say('');
 digits+=b.textContent;display();
 if(digits.length<3)return;
 $('#erase').disabled=true;
 if(digits===answer){advance();return}
 busy=true;say('Casi. Mira los dibujos de izquierda a derecha y prueba de nuevo.');
 setTimeout(()=>{digits='';busy=false;display()},1050);
});
let saved=0;
try{
 const nav=performance.getEntriesByType('navigation')[0];
 if(nav?.type==='reload'&&Number.isInteger(history.state?.poloNorte))saved=history.state.poloNorte;
}catch{}
show(saved>0&&saved<=8?saved:0,false);
