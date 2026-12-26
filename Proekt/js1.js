(()=>{
const $=s=>document.querySelector(s),c=$('#motor canvas'),ctx=c.getContext('2d'),range=$('#split')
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
let yaw=.48,tilt=.105,zoom=1,selected=-1,drag,hit
const {cos,sin,PI,abs,pow}=Math,vertices=[],tris=[]
const colors=[[66,76,100],[171,180,190],[194,20,36],[23,27,34],[238,237,226],[118,89,51],[38,44,55],[103,116,137]]
const unit=([a,b,d])=>{let l=Math.hypot(a,b,d)||1;return [a/l,b/l,d/l]}
const sub=(a,b)=>a.map((v,i)=>v-b[i])
const cross=([x,y,z],[a,b,d])=>[y*d-z*b,z*a-x*d,x*b-y*a]
function mesh(id,col,rows){
 const n=rows[0].length,base=vertices.length
 rows.forEach((row,j)=>row.forEach((p,i)=>{
 const v=sub(row[(i+1)%n],row[(i+n-1)%n]),u=sub((rows[j+1]||row)[i],(rows[j-1]||row)[i])
 const k=base+j*n+i,t=base+j*n+(i+1)%n
 vertices.push({id,col,p,normal:unit(cross(u,v))})
 if(j)tris.push([k-n,t-n,k],[k,t-n,t])
 }))
}
function shell(id,col,profile,power=.62,move=(x,y,z)=>[x,y,z],n=48){
 const f=x=>Math.sign(x)*pow(abs(x),power)
 mesh(id,col,profile.map(([y,a,b=a,x=0])=>Array.from({length:n},(_,i)=>move(x+a*f(cos(i*2*PI/n)),y,b*f(sin(i*2*PI/n))))))
}
function rod(id,col,a,b,r,n=16){
 const d=unit(sub(b,a)),u=unit(cross(d,abs(d[1])>.8?[1,0,0]:[0,1,0])),v=cross(u,d)
 const len=Math.hypot(...sub(b,a)),e=Math.min(.016,len*.15,r*.2)
 shell(id,col,[[0,.001],[0,r-e],[e,r],[len-e,r],[len,r-e],[len,.001]],1,(x,y,z)=>a.map((q,i)=>q+x*u[i]+y*d[i]+z*v[i]),n)
}
const X=(i,m,x,y,z,l,r,n)=>rod(i,m,[x,y,z],[x+l,y,z],r,n)
const Y=(i,m,x,y,z,l,r,n)=>rod(i,m,[x,y,z],[x,y+l,z],r,n)
const Z=(i,m,x,y,z,l,r,n)=>rod(i,m,[x,y,z],[x,y,z+l],r,n)
function box(i,m,x,y,z,w,h,b){
 const a=w/2,d=b/2,e=Math.min(.035,a*.3,d*.3,h*.2)
 shell(i,m,[[0,.001,.001],[0,a-e,d-e],[e,a,d],[h-e,a,d],[h,a-e,d-e],[h,.001,.001]],.24,(u,v,t)=>[x+u,y+v,z+t],20)
}
// Cowling and lower tray
shell(0,0,[[-4.59,.01,.01],[-4.57,.79,.48,.06],[-4.51,1.15,.66,.08],[-4.4,1.34,.77,.08],[-4.2,1.49,.855,.025],[-3.97,1.57,.889],[-3.55,1.61,.91],[-3.14,1.62,.92],[-3.1,1.6,.91]],.55,undefined,96)
shell(0,3,[[-3.13,1.626,.926],[-3.04,1.62,.925]],.55)
shell(5,0,[[-3.045,.01,.01],[-3.04,1.62,.92],[-2.85,1.61,.917],[-2.71,1.54,.87],[-2.49,1.24,.71],[-2.38,.86,.54],[-2.35,.01,.01]],.55)
box(0,3,1.455,-4.29,0,.115,.22,.85)
for(let i=0;i<3;i++)box(0,0,1.52,-4.28+i*.065,0,.06,.021,.82)
box(0,3,-1.575,-3.96,0,.13,.31,.59)
Z(0,6,-1.73,-3.8,-.25,.5,.068)
box(5,3,1.59,-2.99,0,.09,.19,.4)
for(let s of [-1,1]){
 Z(5,1,1.22,-2.86,s*.827,.045*s,.045,6)
 box(0,3,-1.46,-3.51,s*.56,.18,.17,.1)
}
// Recoil starter, flywheel and cylinder head
box(1,6,.16,-4.03,0,1.63,.98,1.14)
Y(1,1,-.12,-4.18,0,.17,.68,40)
Y(1,3,-.12,-4.38,0,.21,.65,40)
Y(1,6,-.12,-4.41,0,.05,.47,36)
Y(1,1,-.12,-4.45,0,.05,.1,6)
for(let i=0;i<16;i++)Y(1,3,-.12+.55*cos(i*PI/8),-4.4,.55*sin(i*PI/8),.04,.052)
for(let y of [-3.78,-3.31]){
 X(1,7,.65,y,0,.55,.31)
 for(let i=0;i<5;i++)box(1,7,.78+i*.093,y-.219,0,.052,.44,.91)
 X(1,4,1.19,y,0,.19,.074);X(1,3,1.35,y,0,.11,.102)
 rod(1,3,[1.42,y,0],[.88,y-.12,.64],.045)
 rod(1,3,[.88,y-.12,.64],[.16,-3.84,.63],.044)
 for(let s of [-1,1]){
 box(1,7,.22,y-.19,s*.575,.85,.39,.066)
 for(let x of [-.11,.55])for(let dy of [-.12,.12])Z(1,1,x,y+dy,s*.61,.045*s,.045,6)
 }}
X(2,1,-1.34,-3.58,0,.72,.24)
box(2,3,-1.32,-3.98,0,.24,.82,.96)
Y(2,7,-.94,-3.49,0,.35,.23)
Y(2,5,-.94,-3.19,0,.1,.063,6)
Z(2,5,-.96,-3.55,0,.34,.06)
rod(2,3,[-.96,-3.55,.34],[-.65,-3.12,.58],.037)
// Tiller, throttle, gear lever and transom clamps
Z(3,0,-1.31,-2.8,.46,.54,.145)
rod(3,0,[-1.31,-2.8,.85],[-2.86,-2.96,.85],.112)
X(3,3,-3.94,-2.96,.85,1.17,.136)
for(let i=0;i<18;i++)X(3,6,-3.88+i*.052,-2.96,.85,.023,.144)
X(3,1,-2.89,-2.96,.85,.053,.155);X(3,2,-3.99,-2.96,.85,.064,.09)
Y(3,3,-2.12,-3.55,.85,.68,.069);Y(3,6,-2.12,-3.61,.85,.28,.098)
Z(4,6,-.96,-2.31,-.62,1.24,.18)
Y(4,0,-.685,-2.31,0,2.1,.205)
for(let s of [-1,1]){
 let z=s*.44
 box(4,6,-1.21,-2.39,z,1.13,.205,.185)
 box(4,6,-1.68,-2.34,z,.19,.73,.185)
 rod(4,0,[-1.29,-2.24,z],[-.99,-1.02,z],.135)
 rod(4,0,[-.96,-2.25,z],[-.99,-1.02,z],.125)
 X(4,1,-2.05,-1.73,z,.68,.058);X(4,1,-1.43,-1.73,z,.08,.157)
 Y(4,3,-2.05,-1.98,z,.5,.055)
 Z(4,1,-.96,-2.31,z,.21*s,.125,6)
 for(let j=0;j<5;j++)Z(4,3,-1.22+j*.054,-1.38+j*.079,z,.143*s,.034)
}
Z(4,1,-1,-1.08,-.66,1.32,.055)
shell(5,0,[[-2.39,1.05,.59],[-2.28,.88,.514],[-2.03,.674,.395,.08],[-1.58,.59,.36,.1],[.48,.525,.292,.11],[1.24,.545,.27,.11],[1.36,.63,.29,.16],[1.41,.01,.01]],.76)
for(let y of [-2.27,-.55,.13,.88])box(5,0,-.38,y,0,.75,.098,.5)
Y(5,1,0,-2.58,0,3.98,.061)
Y(6,7,0,1.29,0,.23,.26);Y(6,3,0,1.39,0,.105,.32)
for(let i=0;i<6;i++)rod(6,3,[0,1.43,0],[.37*cos(i*PI/3),1.43,.37*sin(i*PI/3)],.052)
shell(7,0,[[1.42,.01,.01],[1.42,.63,.3,.16],[1.75,.65,.27,.19],[2.12,.736,.226,.23],[2.28,.68,.215,.21],[3.25,.57,.17,.12],[3.56,.434,.074,.122],[4.29,.218,.048,.368],[4.36,.16,.03,.43],[4.36,.01,.01,.43]],.8)
box(7,0,.44,2.03,0,2.14,.087,1.08)
box(7,0,.27,1.43,0,1.52,.055,.73)
for(let s of [-1,1])for(let i=0;i<5;i++)box(7,3,.12,2.48+i*.082,s*.201,.23,.047,.03)
shell(7,0,[[-.83,.01],[-.74,.146],[-.48,.25],[.03,.316],[.76,.324],[.83,.305],[.83,.01]],1,(x,y,z)=>[y,3.26+x,z],40)
X(7,1,.8,3.26,0,.96,.092)
X(8,4,.86,3.26,0,.68,.298,32)
X(8,6,1.53,3.26,0,.024,.233)
X(8,1,1.54,3.26,0,.14,.124,6)
for(let a of [0,2*PI/3,4*PI/3]){
 let profile=[]
 for(let i=0;i<=20;i++){
 let t=i/20,w=.12*(1-t)+.37*Math.sqrt(1-(2*t-1)**2)
 profile.push([.245+.732*t,w,.056-.045*t])}
 shell(8,4,profile,1,(u,r,v)=>{
 let t=(r-.245)/.732,b=1.02-.66*t,x=u*cos(b)-v*sin(b)+.32*t*t
 return [1.124+.176*t+u*sin(b)+v*cos(b),3.26+r*cos(a)-x*sin(a),r*sin(a)+x*cos(a)]},24)
}
// Wrap lettering around the cowling in model coordinates.
function label(str,size){
 const sheet=document.createElement('canvas');sheet.width=640;sheet.height=128
 const g=sheet.getContext('2d');g.fillStyle='white';g.font='900 '+size+'px sans-serif';g.textAlign='center';g.fillText(str,320,106,622)
 return g.getImageData(0,0,640,128).data
}
const logo=label('YAMAHA',116),hp=label('9.9',117)
function draw(){
 const e=range.value/100,w=c.clientWidth,h=c.clientHeight
 if(!w||!h)return
 const d=drag?1:Math.min(2.5,1450/h,1600/w,Math.max(1.6,devicePixelRatio))
 const W=c.width=Math.round(w*d),H=c.height=Math.round(h*d)
 const frame=ctx.createImageData(W,H),pix=frame.data,depth=new Float32Array(W*H).fill(-100)
 hit=new Uint8Array(W*H)
 const k=zoom*Math.min((H-88*d)/(9.4+5.25*e),W/(6.9+3.1*e))
 const C=cos(yaw),S=sin(yaw),A=cos(tilt),B=sin(tilt)
 const focal=[[0,-3.8],[0,-3.75],[-1,-3.55],[-2.65,-2.9],[-1.28,-1.7],[0,-.55],[0,1.42],[0,3.1],[1.24,3.26]]
 const focus=selected<0?0:Math.min(1,Math.max(0,1-1/zoom)*1.6),fx=selected<0?0:focal[selected][0]+data[selected][2]*e,fy=selected<0?0:focal[selected][1]+data[selected][3]*e
 const view=vertices.map(({id,col,p,normal})=>{
 let [x,y,z]=p,[l,m,n]=normal
 x+=data[id][2]*e;y+=data[id][3]*e
 const t=z*C+x*S,X=x*C-z*S,Y=A*y+B*t,D=t*A-y*B
 let nx=l*C-n*S,ny=m*A+B*(n*C+l*S),nz=A*(n*C+l*S)-B*m
 if(nz<0){nx=-nx;ny=-ny;nz=-nz}
 const light=.39+.56*Math.max(0,nz*.58-ny*.68-nx*.45)+.23*Math.max(0,nx)
 const glint=(col===3?35:105)*(pow(Math.max(0,nz*.87-ny*.41-nx*.27),38)+.58*pow(abs(nx),9)+.52*Math.exp(-300*(nx-.57)**2)*Math.max(0,.64-ny))
 let rgb=colors[col].map(v=>v*light+glint)
 if(id===selected)rgb=rgb.map((v,i)=>.67*v+[0,55,78][i])
 return [W/2+k*(X+C*(.59*(1+e)*(1-focus)-focus*fx)),H/2+6*d+k*(Y+(.12+e*.49)*(1-focus)-focus*(fy*A+fx*S*B)),D,...rgb,...p]
 })
 for(const tri of tris){
 const [i,j,l]=tri,id=vertices[i].id
 const a=view[i],b=view[j],q=view[l]
 const left=Math.max(0,Math.ceil(Math.min(a[0],b[0],q[0]))),right=Math.min(W-1,Math.floor(Math.max(a[0],b[0],q[0])))
 const top=Math.max(0,Math.ceil(Math.min(a[1],b[1],q[1]))),bottom=Math.min(H-1,Math.floor(Math.max(a[1],b[1],q[1])))
 const dx=b[0]-a[0],dy=b[1]-a[1],ex=q[0]-a[0],ey=q[1]-a[1],det=dx*ey-ex*dy
 if(abs(det)<.00001)continue
 for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
 const u=((x-a[0])*ey-(y-a[1])*ex)/det,v=((y-a[1])*dx-(x-a[0])*dy)/det,r=1-u-v
 if(u<-.00001||v<-.00001||r<-.00001)continue
 const z=r*a[2]+u*b[2]+v*q[2],f=y*W+x
 if(z<=depth[f])continue
 depth[f]=z;hit[f]=id+1
 const o=f*4
 for(let m=3;m<6;m++)pix[o+m-3]=r*a[m]+u*b[m]+v*q[m]
 pix[o+3]=255
 if(id===0&&vertices[i].col===0){
 const X=r*a[6]+u*b[6]+v*q[6],Y=r*a[7]+u*b[7]+v*q[7],Z=r*a[8]+u*b[8]+v*q[8]
 const back=X>1.47,side=abs(Z)>.67
 const line=Y+3.49-.055*Math.min(1.46,X)
 if(line>0&&line<.118*Math.min(1,(X+1.6)/2.6)){
 pix[o]=210;pix[o+1]=20;pix[o+2]=36
 }else if(line>.12&&line<.145&&X>-.35){pix[o]=189;pix[o+1]=197;pix[o+2]=209}
 if(side||back){
 const U=back?-Z/1.94:X*Math.sign(Z)/1.94,V=(Y+3.866)/.39
 if(abs(U)<.5&&V>=0&&V<1&&(back?hp:logo)[(Math.floor(V*128)*640+Math.floor((U+.5)*640))*4+3]>95)
 pix[o]=pix[o+1]=pix[o+2]=248
 }
 }
 }}
 ctx.putImageData(frame,0,0)
 $('#toggle').textContent=e?'Собрать мотор':'Разобрать мотор'
}
let pending=false
function refresh(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;draw()})}}
function select(i){
 selected=i
 $('.panel h3').textContent=i<0?'Устройство мотора':data[i][0]
 $('#desc').textContent=i<0?'Выберите узел на модели или в списке. Чтобы увидеть двигатель под колпаком, нажмите «Разобрать мотор».':data[i][1]
 Array.from($('#parts').children).forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 if([1,2,6].includes(i))range.value=100
 refresh()
}
data.forEach(([name],i)=>{let b=document.createElement('button');b.textContent=name;b.onclick=()=>select(i);$('#parts').append(b)})
range.oninput=()=>{if(!+range.value&&[1,2,6].includes(selected))select(-1);else refresh()}
$('#toggle').onclick=()=>{range.value=+range.value?0:100;range.oninput()}
$('#reset').onclick=()=>{zoom=1;yaw=.48;tilt=.105;range.value=0;select(-1)}
$('#plus').onclick=()=>{zoom=Math.min(3.6,zoom+.2);refresh()}
$('#minus').onclick=()=>{zoom=Math.max(.6,zoom-.2);refresh()}
c.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,tilt];c.setPointerCapture(e.pointerId)}
c.onpointermove=e=>{if(drag){yaw=drag[2]+(e.clientX-drag[0])*.012;tilt=Math.max(-1.3,Math.min(1.3,drag[3]+(e.clientY-drag[1])*.007));refresh()}}
c.onpointercancel=()=>{drag=null;refresh()}
c.onpointerup=e=>{if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<5){
 const i=hit[Math.floor(e.offsetY*c.height/c.clientHeight)*c.width+Math.floor(e.offsetX*c.width/c.clientWidth)]
 if(i)select(i-1)}drag=null;refresh()}
new ResizeObserver(refresh).observe(c);select(-1)
const dialog=document.createElement('dialog');dialog.innerHTML='<button aria-label="Закрыть">×</button><img alt="Работа мастерской">';document.body.append(dialog);dialog.onclick=()=>dialog.close()
document.querySelectorAll('.gallery img').forEach((img,i)=>{img.tabIndex=0;img.alt='Работа мастерской '+(i+1);img.onclick=()=>{dialog.lastChild.src=img.src;dialog.showModal()};img.onkeydown=e=>{if(e.key==='Enter')img.click()}})
})()
