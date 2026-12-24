const el=s=>document.querySelector(s);
const original=el('.player video'),reel=el('#reel'),play=el('#start'),tip=el('#note');
const expand=el('#expand'),buttons=[...document.querySelectorAll('.camera')];
const help=el('#help'),caption=el('#where'),clock=el('#when');
const titles=['Taller','Bodega','Pasillo','Salida'];
const message=[
 'Mira qué cae al suelo. Después, sigue al mapache por las otras cámaras.',
 '¡Se llevaron más impresoras! Cambia al pasillo para ver quién las arrastra.',
 '¡Ahí están los dos robots! Prueba la cámara de la salida para ver la carga.',
 'Fíjate en las figuras que pasan por la puerta. Te servirán más adelante.'
];
const finalTip='¿Qué nombre viste en la llave? Usa la primera llave para abrir la caja grande.';
let selected=0,seenKey=false,version=0;
const current=()=>selected?reel:original;
function overlay(label){play.querySelector('strong').textContent=label;play.hidden=false}
function refresh(){
 const v=current();
 caption.textContent=titles[selected]+(selected?' · 12 s':' · 21 s');
 clock.textContent='23 dic 2026  ·  '+(selected?'23:47:39':'23:47:16');
 tip.textContent=seenKey&&v.ended?finalTip:!seenKey&&selected&&v.ended?'Vuelve al taller y descubre qué cayó al suelo.':message[selected];
 tip.classList.toggle('solved',seenKey&&v.ended);
 help.querySelector('a').href=buttons[selected].dataset.direct;
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
}
function failure(v){
 if(v!==current())return;
 play.hidden=true;v.controls=true;help.hidden=false;
}
function run(restart=false){
 const v=current(),own=++version;
 play.hidden=true;help.hidden=true;v.controls=true;
 if(v.error){failure(v);return}
 if(restart&&v.readyState>0&&v.currentTime>0)v.currentTime=0;
 v.play().catch(e=>{
   if(own===version&&!v.error&&e.name!=='AbortError'){v.controls=false;overlay('Reproducir')}
 });
}
[original,reel].forEach(v=>{
 v.addEventListener('error',()=>failure(v));
 v.addEventListener('playing',()=>{if(v===current()){play.hidden=true;help.hidden=true;refresh()}else v.pause()});
 v.addEventListener('ended',()=>{
  if(v!==current())return;
  if(v===original)seenKey=true;
  v.controls=false;overlay('Volver a ver');refresh();
 });
});
function select(i){
 const old=current();
 if(i===selected){if(old.paused)run(old.ended);else old.pause();return}
 selected=i;
 const v=current();
 // All angles of the second scene share one picture clock, even when paused.
 if(i){
  reel.style.objectPosition='50% '+(i-1)*50+'%';
  reel.setAttribute('aria-label','Grabación de la cámara · '+titles[i]);
 }
 if(old===v){
  if(v.ended)run(true);
 }else{
  old.pause();old.hidden=true;v.hidden=false;v.muted=old.muted;
  run(true);
 }
 refresh();
}
buttons.forEach((b,i)=>{b.dataset.direct=new URL(titles[i].toLowerCase()+'.mp4',original.src).href;b.onclick=()=>select(i)});
play.onclick=()=>run(current().ended);
original.controls=false;overlay('Ver la grabación');refresh();
if(original.error)failure(original);
if(document.fullscreenEnabled&&el('main').requestFullscreen){
 expand.hidden=false;
 expand.onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await el('main').requestFullscreen()}
  catch{expand.hidden=true}
 };
 document.addEventListener('fullscreenchange',()=>expand.setAttribute('aria-label',document.fullscreenElement?'Reducir las cámaras':'Ampliar las cámaras'));
}
