(()=>{
const $=s=>document.querySelector(s),c=$('canvas'),ctx=c.getContext('2d'),range=$('#split')
const data=[
['Колпак','Защищает двигатель от брызг и загрязнений. При разборке схемы колпак поднимается, открывая силовой блок.',0,-3],
['Силовой блок','Два цилиндра расположены один над другим. Поршни через шатуны вращают вертикальный коленчатый вал.',1,-.8],
['Карбюратор','Дозирует топливо и смешивает его с воздухом. Смесь поступает через впуск в двигатель.',-1.6,-.8],
['Румпель','Поворотом румпеля меняют направление движения лодки. Вращение рукоятки регулирует подачу газа.',-1,0],
['Подвеска','Струбцины крепят мотор к транцу лодки. Шарнир позволяет поворачивать и откидывать мотор.',-1.6,.6],
['Дейдвуд','Соединяет двигатель с редуктором. Внутри проходят приводной вал, трубка подачи воды и канал выпуска.',0,.35],
['Помпа','Крыльчатка на приводном валу подаёт забортную воду в каналы охлаждения двигателя.',0,1.1],
['Редуктор','Конические шестерни передают вращение с вертикального вала на горизонтальный гребной вал.',0,2],
['Гребной винт','Лопасти перемещают воду и создают тягу. Винт установлен на выходном валу редуктора.',1.8,2]]
let yaw=.46,zoom=1,selected=0,faces=[],painted=[],drag
const {cos,sin,PI}=Math
// Profiles in local coordinates. Each ring has a height, two radii and an optional offset.
function shell(id,rings,color=0,transform=(x,y,z)=>[x,y,z],power=1){
 let last
 const f=v=>Math.sign(v)*Math.abs(v)**power
 for(const [y,a,b=a,d=0] of rings){
 const ring=Array.from({length:32},(_,i)=>transform(d+a*f(cos(i*PI/16)),y,b*f(sin(i*PI/16))))
 if(last)ring.forEach((v,i)=>{let j=(i+1)%32;faces.push([id,color,[last[i],last[j],ring[j],v],i])})
 last=ring
 }}
function tube(id,x,y,z,len,r,col=1,h=false){
 shell(id,[[0,0],[0,r],[len,r],[len,0]],col,(a,b,d)=>h?[x+b,y+a,z+d]:[x+a,y+b,z+d])
}
shell(0,[[-4.5,0],[-4.47,1.25,.68],[-4.32,1.73,.92],[-4.05,1.94,1.04],[-3.12,2,1.07],[-2.85,1.94,1.04]],0,undefined,.59)
shell(0,[[-3.12,2.01,1.08],[-3,1.99,1.07]],2,undefined,.59)
shell(0,[[-3,1.99,1.07],[-2.96,1.98,1.06]],1,undefined,.59)
tube(1,0,-4.21,0,.24,.77,3)
tube(1,0,-3.98,0,1.08,.64)
for(let y of [-3.72,-3.18]){
tube(1,.15,y,0,1.19,.33,1,true)
for(let i=0;i<7;i++)tube(1,.38+i*.14,y,0,.07,.38,1,true)
tube(1,1.32,y,0,.24,.09,1,true)}
tube(2,-1.47,-3.52,0,.93,.34,1,true)
tube(2,-1.08,-3.4,0,.48,.29,3)
tube(2,-1.53,-3.52,0,.12,.43,3,true)
tube(3,-3.7,-2.62,.59,2.4,.125,0,true)
tube(3,-4.23,-2.62,.59,1.19,.17,3,true)
for(let i=0;i<10;i++)tube(3,-4.18+i*.105,-2.62,.59,.035,.18,0,true)
for(let z of [-.42,.42]){
tube(4,-1.21,-1.94,z,1.56,.14,0)
tube(4,-2,-1.9,z,1.58,.15,0,true)
tube(4,-2,-1.9,z,.84,.12,0)
tube(4,-2.45,-1.17,z,.92,.07,1,true)
tube(4,-2.39,-1.47,z,.6,.06,1)}
shell(5,[[-2.84,0],[-2.84,1.95,1.05],[-2.48,1.78,.93],[-2.23,1.02,.57],[-1.88,.75,.49],[.9,.56,.27],[.93,0]],0,undefined,.68)
tube(6,0,.75,0,.54,.32,1)
tube(6,0,1,0,.15,.4,3)
shell(7,[[1.23,0],[1.23,.58,.32],[1.88,.76,.29,.12],[1.9,1.37,.68,.44],[2,1.37,.68,.44],[2.04,.74,.24,.12],[3,.65,.22],[4.42,.21,.067,.39],[4.5,0,0,.48]])
shell(7,[[-1.09,0],[-.68,.28],[0,.37],[.87,.36],[.9,0]],0,(x,y,z)=>[y,3+x,z])
tube(7,.85,3,0,.92,.1,1,true)
tube(8,.94,3,0,.84,.34,3,true)
for(let a of [0,2*PI/3,4*PI/3])shell(8,[[.2,.15,.13],[.67,.24,.35,.13],[1,.18,.38,.28],[1.16,0,0,.37]],1,(x,y,z)=>[1.34+.48*z,3+y*cos(a)-x*sin(a),y*sin(a)+x*cos(a)])
const colors=[[65,85,110],[175,194,206],[227,45,56],[39,48,62],[25,184,239]]
function draw(){
 const w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio,2),e=range.value/100
 c.width=w*d;c.height=h*d;ctx.scale(d,d)
 let k=zoom*Math.min((h-95)/(9.6+5*e),w/(8+3*e))
 function project(id,[x,y,z]){
 x+=data[id][2]*e;y+=data[id][3]*e
 const depth=z*cos(yaw)+x*sin(yaw)
 return [w/2+k*(x*cos(yaw)-z*sin(yaw)+.45),h/2+9+k*(y+.17*depth+.5*e),depth-.17*y]}
 painted=faces.filter(([id])=>e||![1,2].includes(id)).map(([id,col,pts,i])=>{
 const p=pts.map(v=>project(id,v)),light=.8+.36*cos(i*PI/16+yaw-2.1)
 const path=new Path2D();p.forEach(([x,y])=>path.lineTo(x,y));path.closePath()
 return {path,id,z:p.reduce((s,v)=>s+v[2],0),fill:'rgb('+colors[id===selected&&id!==0?4:col].map(n=>Math.round(n*light))+')'}
 }).sort((a,b)=>a.z-b.z)
 ctx.lineWidth=.65
 for(let f of painted){ctx.fillStyle=ctx.strokeStyle=f.fill;ctx.fill(f.path);ctx.stroke(f.path)}
 if(Math.abs(cos(yaw))>.45){
 let [x,y]=project(0,[0,-3.63,Math.sign(cos(yaw))*1.09])
 ctx.save();ctx.translate(x,y);ctx.transform(Math.abs(cos(yaw)),.17*sin(yaw)*Math.sign(cos(yaw)),0,1,0,0)
 ctx.textAlign='center';ctx.fillStyle='white';ctx.font='italic 900 '+k*.46+'px Arial';ctx.fillText('YAMAHA',0,0);ctx.font='bold '+k*.29+'px Arial';ctx.fillText('9.9',0,k*.38);ctx.restore()}
 $('#toggle').textContent=e?'Собрать мотор':'Разобрать мотор'
}
function select(i){selected=i;$('.panel h3').textContent=data[i][0];$('#desc').textContent=data[i][1]
 Array.from($('#parts').children).forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 if([1,2,6].includes(i))range.value=100
 draw()}
data.forEach(([name],i)=>{let b=document.createElement('button');b.textContent=name;b.onclick=()=>select(i);$('#parts').append(b)})
range.oninput=()=>{if(!+range.value&&[1,2].includes(selected))select(0);else draw()}
$('#toggle').onclick=()=>{range.value=+range.value?0:100;range.oninput()}
$('#reset').onclick=()=>{zoom=1;yaw=.46;range.value=0;select(0)}
$('#plus').onclick=()=>{zoom=Math.min(1.7,zoom+.15);draw()}
$('#minus').onclick=()=>{zoom=Math.max(.6,zoom-.15);draw()}
c.onpointerdown=e=>{drag=[e.clientX,yaw];c.setPointerCapture(e.pointerId)}
c.onpointermove=e=>{if(drag){yaw=drag[1]+(e.clientX-drag[0])*.015;draw()}}
c.onpointercancel=()=>drag=null
c.onpointerup=e=>{if(drag&&Math.abs(e.clientX-drag[0])<5){
 const hit=painted.slice().reverse().find(f=>ctx.isPointInPath(f.path,e.offsetX,e.offsetY));if(hit)select(hit.id)}drag=null}
new ResizeObserver(draw).observe(c);select(0)
const dialog=document.createElement('dialog');dialog.innerHTML='<button aria-label="Закрыть">×</button><img alt="Работа мастерской">';document.body.append(dialog);dialog.onclick=()=>dialog.close()
document.querySelectorAll('.gallery img').forEach((img,i)=>{img.tabIndex=0;img.alt='Работа мастерской '+(i+1);img.onclick=()=>{dialog.lastChild.src=img.src;dialog.showModal()};img.onkeydown=e=>{if(e.key==='Enter')img.click()}})
})()
