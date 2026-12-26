(()=>{
const sea=document.querySelector('#shoal'),button=document.querySelector('#motion')
const {sin,cos,PI}=Math,tau=PI*2
let g,w,h,t=0
function size(canvas){
 const d=Math.min(devicePixelRatio,1.35)
 canvas.width=Math.round(canvas.clientWidth*d);canvas.height=Math.round(canvas.clientHeight*d)
}
function use(canvas){
 w=canvas.clientWidth;h=canvas.clientHeight;g=canvas.getContext('2d')
 g.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);g.clearRect(0,0,w,h)
}
function path(color,d,line=0){
 const p=new Path2D(d)
 if(line){g.strokeStyle=color;g.lineWidth=line;g.lineCap='round';g.lineJoin='round';g.stroke(p)}
 else{g.fillStyle=color;g.fill(p)}
}
function oval(color,x,y,a,b=a){g.fillStyle=color;g.beginPath();g.ellipse(x,y,a,b,0,0,tau);g.fill()}
function gradient(y,end,...colors){
 const f=g.createLinearGradient(0,y,0,end)
 colors.forEach((v,i)=>f.addColorStop(i/(colors.length-1),v));return f
}
function fish(x,y,s,dir,phase,alpha,angle=0){
 g.save();g.translate(x,y);g.scale(s*dir,s);g.rotate(angle);g.globalAlpha=alpha
 const tail=sin(phase)*4
 path('#39a8b7','M-12 0L-25 '+(-8+tail)+'Q-21 '+tail+' -25 '+(8+tail)+'Z')
 path('#278eac','M-10 -4L-6 -11L5 -6M-6 4L-9 10L1 5')
 path(gradient(-7,7,'#1989ac','#72d9de','#d7f6ec'),'M-17 0Q1 -15 16 -1Q10 10 -7 5Z')
 path('#268995','M6 -4Q2 0 6 4M0 1L-6 5',1)
 oval('#073747',10,-1,1.5);g.restore()
}
const clamp=x=>Math.max(0,Math.min(1,x))
function smooth(x){x=clamp(x);return x*x*(3-2*x)}
function water(){
 const light=g.createRadialGradient(w*.62,h*.35,0,w*.62,h*.35,Math.max(w,h)*.82)
 light.addColorStop(0,'#0c779b39');light.addColorStop(1,'#03192510')
 g.fillStyle=light;g.fillRect(0,0,w,h)
 for(let i=0;i<95;i++){
  const x=(i*317.2+sin(t*.42+i)*12)%(w+50)-25,y=(i*131.66+cos(t*.67+i)*5+h)%h
  oval('#80eaff12',x,y,4+3*sin(i+t),.75)
 }
 const count=Math.min(13,Math.round(w*h/135000)+4)
 for(let j=0;j<count;j++){
  const dir=j%2?1:-1,phase=j*2.39+t*.42
  const x=(j*237.47+t*(17+6*(j%4)))%(w+340)-170
  for(let i=0;i<3+j%3;i++){
   const y=h*((.15+j*.618)%1)+sin(phase-i*.5)*22+22*(i%2?1:-1)*i*.52
   fish(dir>0?x-i*29:w-x+i*29,y,(.63+.14*(j%4))*(1-i*.085),dir,phase+t*4+i,.17+.045*(j%3),.25*cos(phase-i*.5))
  }
 }
}
// The boat slows down at opposite ends of its route to cast into open water.
function boat(){
 const u=t%17,part=Math.floor(t/17)%2
 const a=PI*(part+smooth(u/10)),speed=sin(PI*clamp(u/10))
 const s=Math.min(1.12,w/490,h/390),rx=w/2-103*s,ry=h/2-105*s
 const x=w/2+rx*cos(a),y=h/2+ry*sin(a)+sin(t*2)*2
 g.save();g.translate(x,y);g.rotate(Math.atan2(ry*cos(a),-rx*sin(a)));g.scale(s,s)
 for(let sign of [-1,1]){
  for(let i=0;i<52;i++){
   const k=(i/52+t*1.3)%1
   oval('#adfaff35',-65-162*k*speed,sign*(15+k*47*speed+sin(i*4)*5),speed*(1-k)*10,1.4*speed)
  }
  path('#9fefff4a','M49 '+sign*21+' Q9 '+sign*38+' -77 '+sign*36,1.2)
 }
 g.globalAlpha=.78
 const hull='M-76 -28 Q44 -38 91 0 Q44 38 -76 28 Z'
 g.shadowColor='#001420';g.shadowBlur=14;g.shadowOffsetY=6
 path('#052331',hull);g.shadowBlur=0;g.shadowOffsetY=0
 path('#223848','M-69 -12H-96Q-106 0 -96 12H-69Z')
 path('#89a8b8','M-92 -11V11',2);path('#ff5f54','M-88 -10V10',2)
 path(gradient(-30,30,'#80bcca','#e6fbfa','#658ea6'),hull)
 path('#0e6382','M-72 -24Q36 -32 83 0Q36 32 -72 24Z')
 path('#112d41','M-67 -20H20Q43 -19 53 0Q43 19 20 20H-67Z')
 path('#8baeb9','M-59 -18H-47V18H-59ZM-21 -18H-9V-3H-21Z')
 path('#2c9aba','M0 -21Q24 0 0 21L14 19Q33 0 14 -19Z')
 path('#d2f3ff','M0 -21Q24 0 0 21',2)
 path('#c7f7ff','M43 -9L69 0L43 9L55 0Z')
 g.fillStyle='#ddfaff';g.font='bold 9px sans-serif';g.fillText('CRUISER',-44,15)
 const cast=smooth((u-10.2)/1.1),pull=smooth((u-14.1)/1.9),fold=smooth((u-16)/.8)
 const ext=cast*(1-pull),angle=.08+.84*(cast-fold)
 const tx=29+66*cos(angle),ty=11+66*sin(angle)
 path('#d6eff7','M29 11L'+tx+' '+ty,1.6)
 oval('#ff8c35',27,0,9,13);oval('#10293d',27,0,8);oval('#346787',28,6,6,4)
 if(u>10.2&&u<16.8){
  const fx=tx+(26-tx)*pull+ext*10,fy=ty+(9-ty)*pull+ext*Math.min(97,w/s*.28)
  path('#e0f9ff','M'+tx+' '+ty+' Q'+(tx+6)+' '+(fy-15)+' '+fx+' '+fy,1)
  oval('#ffac50',fx,fy,3)
  if(u>11.3&&u<16.1){
   const approach=smooth((u-11.3)/2.8)
   fish(fx+40*(1-approach),fy+13+42*(1-approach),.88,1,t*12,.87,-1.62)
   if(u>13.8&&u<14.8){g.beginPath();g.arc(fx,fy,5+(u-13.8)*22,0,tau);g.strokeStyle='#a9f7fe99';g.stroke()}
  }
 }
 g.restore()
}
function paint(){use(sea);water();boat()}
let running=!matchMedia('(prefers-reduced-motion: reduce)').matches,last=0,frame
function loop(now){
 if(!running||document.hidden)return
 if(now-last>=33){t+=Math.min(.1,(now-last)/1000);last=now;paint()}
 frame=requestAnimationFrame(loop)
}
function update(){
 cancelAnimationFrame(frame);last=performance.now()
 button.textContent=running?'Ⅱ':'▶'
 button.setAttribute('aria-label',running?'Остановить анимацию':'Включить анимацию')
 if(running&&!document.hidden)frame=requestAnimationFrame(loop)
}
button.onclick=()=>{running=!running;update()}
document.addEventListener('visibilitychange',update)
function resize(){size(sea);paint()}
new ResizeObserver(resize).observe(sea)
t=12;resize();update()
})()
