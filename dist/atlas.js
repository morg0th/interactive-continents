'use strict';
const $=s=>document.querySelector(s), globe=$('#earth'),ctx=globe.getContext('2d'),range=$('input');
const events=[
[2750,'Ваальбара','Архей','Около 2,75 млрд лет назад два древних ядра континентальной коры — Каапвааль в Южной Африке и Пилбара в Австралии — могли быть частью единого массива суши.'],
[2500,'Кенорленд','Архей','Около 2,5 млрд лет назад несколько древних блоков могли образовать Кенорленд. Возможно, существовало сразу несколько отдельных массивов.'],
[1800,'Нуна','Палеопротерозой','Между 1,9 и 1,8 млрд лет назад столкновения древних континентов собрали ядро Нуны. Другое название суперконтинента — Колумбия.'],
[1400,'Распад Нуны','Мезопротерозой','Около 1,4 млрд лет назад части Нуны расходились. В растянутой коре возникали разломы, по которым поднималась магма.'],
[950,'Родиния','Неопротерозой','Около 1 млрд лет назад суша снова объединилась. Во многих моделях центр Родинии занимала Лаврентия — ядро Северной Америки.'],
[750,'Раскол Родинии','Неопротерозой','Примерно 750 млн лет назад растяжение коры разделяло Родинию. Между расходящимися блоками возникали новые океанические бассейны.'],
[550,'Гондвана','Эдиакарий','К концу эдиакария, около 550 млн лет назад, Африка, Южная Америка, Индия, Австралия и Антарктида входили в растущую Гондвану.'],
[300,'Пангея','Каменноугольный период','Около 300 млн лет назад Гондвана столкнулась с Лавруссией. В зоне столкновения росли горы, часть которых сохранилась в Аппалачах.'],
[200,'Рифт Пангеи','Юрский период','Около 200 млн лет назад между будущими Северной Америкой и Африкой начался раскол. Позже здесь открылся центральный участок Атлантики.'],
[120,'Атлантика','Меловой период','Около 120 млн лет назад Южная Америка отделялась от Африки. Южная Атлантика постепенно раскрывалась с юга на север.'],
[50,'Индия и Азия','Палеоген','Около 50 млн лет назад Индия столкнулась с Азией. Сжатие континентальной коры привело к подъёму Гималаев и Тибета.'],
[0,'Земля сегодня','Четвертичный период','6 материков продолжают двигаться. Срединно-Атлантический хребет раздвигает берега океана на несколько сантиметров в год.']
];
const last=events.length-1;
let t=0,rate=1,playing=false,yaw=0,pitch=0,zoom=1,previous=-1;
range.max=last;
const marks=events.map(([age,title],i)=>{
 const b=document.createElement('button');
 b.textContent=['Ваальбара','2500','Нуна','1400','Родиния','750','Гондвана','Пангея','200','120','50','Сегодня'][i];
 b.title=title+(age?' · '+age+' млн лет назад':'');
 b.style.left=i/last*100+'%';b.onclick=()=>seek(i);$('#marks').append(b);return b;
});
// Local outlines in degrees, east and south positive
const shapes=[
'-32,-26 -17,-31 -8,-27 0,-32 24,-26 31,-14 38,-11 35,-4 27,-3 18,8 11,10 7,25 -1,39 -11,36 -17,16 -16,3 -29,2 -36,-7',
'-19,-20 -5,-24 7,-18 14,-9 26,-4 17,10 8,16 1,31 -6,41 -13,36 -14,12 -23,0',
'-52,-19 -28,-26 -2,-20 8,-8 17,-16 33,-10 46,-14 33,0 23,6 19,20 10,13 -4,17 -2,25 8,34 -4,31 -17,21 -26,8 -27,-6 -51,-12',
'-89,4 -81,-9 -73,-2 -65,-15 -55,-8 -41,-14 -29,-16 -14,-20 8,-24 27,-18 40,-21 61,-14 88,-8 75,2 64,-3 51,10 44,5 30,21 18,24 15,37 4,24 -13,21 -33,26 -47,11 -63,8 -70,0 -81,10',
'-20,-5 -6,-12 3,-9 9,-16 16,-3 20,4 12,15 1,9 -20,13',
'-45,0 -19,-9 1,-13 30,-7 47,3 22,13 -16,12',
'-12,-8 1,-12 13,-6 1,15'
].map(s=>new Path2D('M'+s.split(' ').join(' L')+'Z'));
// African, South American, North American, Eurasian, Australian, Antarctic and Indian proxies
const frames=[
[ -7,6,-111,25,121,-25,162,9,12,-10,-75,-55,68,41 ],
[ 65,30,-9,14,-12,-12,80,-31,104,22,142,55,30,0 ],
[ 19,21,-17,18,-24,-10,12,-22,46,4,-10,46,39,24 ],
[ 72,28,-63,30,-42,-29,59,-35,130,3,-6,62,19,10 ],
[ 32,12,0,26,-4,-8,-15,-37,-37,12,10,49,-11,19 ],
[ 54,14,0,42,-28,-4,-7,-53,-76,24,50,58,-24,33 ],
[ 6,26,-29,34,-90,-9,100,-40,50,48,8,62,36,31 ],
[ 6,14,-31,30,-37,-19,38,-34,66,46,13,59,43,30 ],
[ 12,12,-29,26,-45,-28,50,-42,80,47,27,64,53,30 ],
[ 16,7,-38,21,-62,-39,65,-44,104,48,40,72,66,34 ],
[ 19,0,-54,16,-86,-45,78,-47,128,39,41,80,76,-14 ],
[ 20,-5,-58,14,-103,-47,80,-47,134,24,40,82,78,-22 ]
];
const W=1440,H=720,map=document.createElement('canvas');map.width=W;map.height=H;
const pen=map.getContext('2d',{willReadFrequently:true});
let seed=741;
function random(){seed=seed*16807%2147483647;return seed/2147483647}
const noise=Float32Array.from({length:65536},()=>random()-.5);
function fb(x,y){
 let sum=0;
 for(let s=64;s>=1;s/=2){
 let a=x/s,b=y/s,i=Math.floor(a),j=Math.floor(b),u=a-i,v=b-j,k=(i+256*j)&65535;
 sum+=((noise[k]*(1-u)+noise[(k+1)&65535]*u)*(1-v)+(noise[(k+256)&65535]*(1-u)+noise[(k+257)&65535]*u)*v)*s**.54;
 }return sum;
}
const N=W*H,dx=new Int16Array(N),dy=new Int16Array(N),height=new Float32Array(N);
for(let k=0;k<N;k++){
 let x=k%W,y=k/W|0;
 dx[k]=fb(x,y)*3;dy[k]=fb(x+830,y)*3;height[k]=fb(x*1.7,y*1.7);
}
let mask, pointer=null, selected=0;
const tip=$('#tip');
function identifyRegion(){
 let id=0;
 if(pointer){
  const rect=globe.getBoundingClientRect(),w=globe.width;
  const x=Math.floor((pointer.x-rect.left)*w/rect.width),y=Math.floor((pointer.y-rect.top)*w/rect.height);
  const a=(x-w/2)/(w*.493),b=(y-w/2)/(w*.493),z=1-a*a-b*b;
  if(z>=0){
   const k=surface(a,b,Math.sqrt(z),Math.cos(pitch),Math.sin(pitch));
   id=blockAt(k+dx[k]+dy[k]*W);
  }
 }
 const n=Math.round(t),entry=regions[regionKeys[n][id-1]];
 tip.hidden=!entry;
 if(entry){
  const [age,label]=events[n];
  const key=n+'-'+id;
  if(tip.dataset.key!==key){
   tip.dataset.key=key;
   tip.children[0].textContent='Этап · '+label+(age?' · '+age+' млн лет назад':'');
   tip.children[1].textContent=entry[0];tip.children[2].textContent=entry[1];
  }
  const {x,y}=pointer,w=tip.offsetWidth,h=tip.offsetHeight;
  tip.style.left=Math.max(8,Math.min(innerWidth-w-8,x+w+22<innerWidth?x+16:x-w-16))+'px';
  tip.style.top=Math.max(8,Math.min(innerHeight-h-8,y>h+25?y-h-16:y+22))+'px';
 }
 selected=entry?id:0;
}
function hover(e){
 const old=selected;
 pointer=e?{x:e.clientX,y:e.clientY}:null;
 identifyRegion();
 if(selected!==old)draw();
}
// Use the same inverse projection and displaced mask for picking and rendering.
function surface(x,y,z,c,s){
 const scale=720/Math.PI;
 const u=(3600+scale*(Math.atan2(x,c*z-s*y)+yaw))%W|0;
 const v=Math.min(719,360+scale*Math.asin(c*y+s*z)|0);
 return v*W+u;
}
function blockAt(q){return mask[q*4+3]>90?Math.round(mask[q*4]/20):0}
function ink(id){pen.fillStyle='rgb('+id*20+',0,0)'}
const fragment=new Path2D('M-1 -.4L-.4 -1L.4 -.8L1 -.2L.8 .6L0 1L-.8 .5Z');

function land(){
 pen.clearRect(0,0,W,H);
 const i=Math.min(last-1,Math.floor(t)),f=t-i;
 const at=j=>frames[i][j]*(1-f)+frames[i+1][j]*f;
 shapes.forEach((path,j)=>{
 ink(j+1);
 let size=Math.min(1,.44+t*.075);
 if(t<2)size=[.83,.22,.24,.15,1.17,.26,.42][j]*(1-t/2)+.59*t/2;
 if(j===3)size*=1-.69*Math.max(0,1-Math.abs(t-6));
 for(let wrap of [-360,0,360]){
 pen.setTransform(4*size,0,0,4*size,720+4*(at(j*2)+wrap),360+4*at(j*2+1));
 pen.rotate(Math.max(0,7-t)*.19*(j%2?1:-1));pen.fill(path);
 }
 });
 for(let j=0;j<3;j++){
  const a=smallBlocks[i][j],b=smallBlocks[i+1][j];
  if(!a&&!b)continue;
  const [x,y,r]=[0,1,2].map(k=>(a?a[k]:k===2?0:b[k])*(1-f)+(b?b[k]:k===2?0:a[k])*f);
  if(r<.5||!regionKeys[Math.round(t)][7+j])continue;
  ink(8+j);pen.setTransform(4*r,0,0,4*r,720+4*x,360+4*y);pen.fill(fragment);
 }
 pen.resetTransform();ink(6);
 if(t>10){pen.fillRect(0,700,1440,20*(t-10))}
 mask=pen.getImageData(0,0,W,H).data;
}
let image,points;
function resize(){
 const sky=$('#sky'),c=sky.getContext('2d');sky.width=innerWidth;sky.height=innerHeight;
 for(let n=0;n<innerWidth*innerHeight/540;n++){
 c.fillStyle='rgba(207,230,255,'+random()**3*.85+')';let d=random()*1.65;c.fillRect(random()*innerWidth,random()*innerHeight,d,d);
 }
 const m=$('main'),size=innerWidth<=740?Math.min(innerWidth*.86,innerHeight*.39):Math.min(m.clientHeight*.87,innerWidth*.5);
 globe.style.width=globe.style.height=size*zoom+'px';
 let w=globe.width=globe.height=Math.min(920,Math.round(size*zoom*devicePixelRatio));
 image=ctx.createImageData(w,w);points=[];
 for(let y=0;y<w;y++)for(let x=0;x<w;x++){
 let a=(x-w/2)/(w*.493),b=(y-w/2)/(w*.493),z=1-a*a-b*b;
 if(z>=0)points.push((x+y*w)*4,a,b,Math.sqrt(z));
 }
 points=new Float32Array(points);draw();
}
function draw(){
 identifyRegion();
 const out=image.data,c=Math.cos(pitch),s=Math.sin(pitch),scale=720/Math.PI;
 for(let p=0;p<points.length;p+=4){
 const o=points[p],x=points[p+1],y=points[p+2],z=points[p+3];
 const k=surface(x,y,z,c,s);
 const h=height[k],q=k+dx[k]+dy[k]*W;
 const light=Math.max(.09,.49+.57*z-.46*x-.52*y),rim=(1-z)**4;
 let r,g,b;
 if(mask[q*4+3]>90){
 let relief=(h-height[k-1])*32+Math.abs(h)*6+dx[k]*2;
 r=168+relief;g=126+relief;b=80+relief*.89;
 if(selected&&blockAt(q)===selected){g+=42;b+=56;r-=12}
 if(!mask[(q+W)*4+3]){r=255;g=222;b=157}
 }else{
 const shelf=mask[(q+W*6)*4+3]||mask[(q-W*6)*4+3]||mask[(q+7)*4+3]||mask[(q-7)*4+3];
 const l=h*2+dy[k]*.53+(shelf?46:0);
 r=8+l*.24;g=53+l;b=94+l*.95;
 }
 out[o]=r*light+100*rim;out[o+1]=g*light+192*rim;out[o+2]=b*light+245*rim;out[o+3]=255;
 }
 ctx.putImageData(image,0,0);
}
function update(){
 const n=Math.round(t),i=Math.min(last-1,Math.floor(t)),age=Math.round(events[i][0]*(1-t+i)+events[i+1][0]*(t-i));
 if(n!==previous){
 const [,title,era,desc]=events[n];
 $('#name').textContent=title;$('#era').textContent=era;$('#desc').textContent=desc;
 $('#tag').textContent=n<2?'◇  Гипотеза':n===last?'◎  Современная схема':'◇  Реконструкция';
 marks.forEach((b,j)=>b.classList.toggle('active',j===n));previous=n;
 }
 $('#date').textContent=!age?'Наше время':age>=1000?(age/1000).toLocaleString('ru')+' млрд лет назад':age+' млн лет назад';
 range.value=t;range.setAttribute('aria-valuetext',$('#date').textContent);
 range.style.background='linear-gradient(to right,#74e7d5 '+t/last*100+'%,#364659 0)';
 land();if(points)draw();
}
function play(on){
 playing=on;$('#play').title=on?'Пауза':'Запустить';
 $('#play').innerHTML='<svg viewBox="0 0 24 24" style="fill:currentColor"><path d="'+(on?'M6 4h4v16H6zM14 4h4v16h-4z':'M6 3l15 9-15 9z')+'"/></svg>';
}
function seek(value){play(false);t=Math.max(0,Math.min(last,value));update()}
range.oninput=()=>seek(+range.value);
$('#prev').onclick=()=>seek(Math.ceil(t)-1);$('#next').onclick=()=>seek(Math.floor(t)+1);
$('#speed').onclick=e=>{rate=rate===4?.5:rate*2;e.currentTarget.textContent=rate+'×'};
$('#play').onclick=()=>{if(t===last)t=0;play(!playing)};
$('#info').onclick=()=>{play(false);$('dialog').showModal()};
let then=0;
function loop(now){
 if(playing&&now-then>42){
 t=Math.min(last,t+rate*Math.min(150,now-then)/6000);then=now;update();if(t===last)play(false);
 }else if(!playing)then=now;
 requestAnimationFrame(loop);
}
function orbit(a,b){yaw=(yaw+a)%(2*Math.PI);pitch=Math.max(-Math.PI/2,Math.min(Math.PI/2,pitch+b));draw()}
let drag,origin,moved;
globe.onpointerdown=e=>{
 hover(null);globe.setPointerCapture(e.pointerId);origin=drag=e;moved=false;
};
globe.onpointermove=e=>{
 if(!drag){if(e.pointerType!=='touch')hover(e);return}
 if(Math.hypot(e.clientX-origin.clientX,e.clientY-origin.clientY)>5)moved=true;
 if(moved){orbit((drag.clientX-e.clientX)*3/globe.clientWidth,(drag.clientY-e.clientY)*3/globe.clientWidth);drag=e}
};
globe.onpointerup=e=>{if(!moved)hover(e);drag=null};
globe.onlostpointercapture=()=>drag=null;
globe.onpointerleave=e=>{if(e.pointerType!=='touch')hover(null)};
document.addEventListener('pointerdown',e=>{if(e.target!==globe)hover(null)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hover(null)});
window.addEventListener('scroll',()=>hover(null));
function magnify(delta){zoom=Math.min(1.65,Math.max(.65,zoom+delta));resize()}
$('#plus').onclick=()=>magnify(.15);$('#minus').onclick=()=>magnify(-.15);
globe.onwheel=e=>{e.preventDefault();magnify(-Math.sign(e.deltaY)*.1)};
$('#reset').onclick=()=>{yaw=pitch=0;zoom=1;resize()};
onkeydown=e=>{
 if($('dialog').open)return;
 if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();$('#play').click()}
 if(e.target===globe&&e.key.startsWith('Arrow')){e.preventDefault();orbit((e.key==='ArrowRight')*.15-(e.key==='ArrowLeft')*.15,(e.key==='ArrowDown')*.15-(e.key==='ArrowUp')*.15)}
};
onresize=resize;seek(0);resize();requestAnimationFrame(loop);
