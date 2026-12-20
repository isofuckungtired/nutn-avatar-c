const $=i=>document.getElementById(i),T=THREE,PI=Math.PI;
let cid;try{cid=localStorage.cid||(localStorage.cid=crypto.randomUUID())}catch(e){cid=crypto.randomUUID()}
const mem=k=>{try{return JSON.parse(localStorage[k])||[]}catch(e){return[]}},keep=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch(e){}};
const liked=mem('liked'),reported=mem('reported');
const say=t=>{$('status').textContent=t;$('note').textContent=t};
const R=new T.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,2));document.body.prepend(R.domElement);
const scene=new T.Scene(),cam=new T.PerspectiveCamera(65,1,.1,200);
const size=()=>{R.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};onresize=size;size();
scene.add(new T.HemisphereLight(0xffffff,0x8877bb,.75));const sun=new T.DirectionalLight(0xffffff,.55);sun.position.set(3,8,5);scene.add(sun);
const grad=new T.DataTexture(new Uint8Array([110,110,110,190,190,190,255,255,255]),3,1,T.RGBFormat);grad.minFilter=grad.magFilter=T.NearestFilter;grad.needsUpdate=true;
const line=new T.MeshBasicMaterial({color:0x2b2350,side:T.BackSide}),toon=c=>new T.MeshToonMaterial({color:c,gradientMap:grad});
function part(g,geo,c,x,y,z,o=1.07){const m=new T.Mesh(geo,toon(c));m.position.set(x,y,z);if(o){const l=new T.Mesh(geo,line);l.scale.setScalar(o);m.add(l)}g.add(m);return m}
const ball=(r,a=24,b=18,...c)=>new T.SphereGeometry(r,a,b,...c),box=(x,y,z)=>new T.BoxGeometry(x,y,z),cyl=(a,b,h)=>new T.CylinderGeometry(a,b,h,16);
const world=new T.Group();scene.add(world);
function disc(r,c,y){const m=new T.Mesh(new T.CircleGeometry(r,48),toon(c));m.rotation.x=-PI/2;m.position.y=y;world.add(m)}
disc(60,0x9fdc8c,0);disc(9,0xf6dfb8,.01);
for(let i=0;i<6;i++){const a=i*PI/3+.3,b=new T.Group();b.position.set(Math.sin(a)*24,0,-Math.cos(a)*24);b.rotation.y=-a;world.add(b);
part(b,box(10,5,4),i%2?0xd9785f:0xfff0d6,0,2.5,0,1.02);part(b,box(10.6,.5,4.6),0x5b4b9a,0,5.2,0,1.02);for(let x=-4;x<=4;x+=2)for(const y of[1.4,3.5])part(b,box(1,1.1,.1),0x8fd3ff,x,y,2.05,0);
const t=new T.Group(),c=a+.52;t.position.set(Math.sin(c)*15,0,-Math.cos(c)*15);world.add(t);part(t,cyl(.2,.35,2.4),0x8a5a44,0,1.2,0);for(const[x,y,r]of[[0,3.1,1.5],[1,2.7,1],[-1,2.8,1.1]])part(t,ball(r,10,8),0xff5a4e,x,y,0,1.05)}
function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));return new T.CanvasTexture(c)}
const face=tex(256,256,x=>{const d=(a,b,c,e,f)=>{x.fillStyle=f;x.beginPath();x.ellipse(a,b,c,e,0,0,7);x.fill()};for(const p of[78,178]){d(p,128,27,38,'#2b2350');d(p,142,18,19,'#5aa9ff');d(p-8,112,10,13,'#fff');d(p+9,148,5,6,'#fff')}d(46,178,19,9,'#ff9aa8');d(210,178,19,9,'#ff9aa8');d(128,188,13,9,'#c8435a')});
function avatar(o){const g=new T.Group();
for(const s of[-1,1]){part(g,cyl(.08,.08,.35),0x2b2350,s*.11,.18,0);part(g,cyl(.055,.065,.4),o.cloth,s*.27,.65,0).rotation.z=s*.5;part(g,ball(.07),0xffe0c7,s*.37,.48,0)}
part(g,cyl(.15,.29,.52),o.cloth,0,.6,0);part(g,ball(.42),0xffe0c7,0,1.22,0,1.05);
const f=new T.Mesh(ball(.425,24,18,PI*.2,PI*.6,PI*.27,PI*.5),new T.MeshBasicMaterial({map:face,transparent:true}));f.position.y=1.22;g.add(f);
part(g,ball(.46,24,12,0,PI*2,0,PI*.34),o.hc,0,1.24,0,0);part(g,ball(.45,24,18,PI,PI,0,PI*.72),o.hc,0,1.23,-.02,0);
if(o.hair==1)for(const s of[-1,1])part(g,ball(.17),o.hc,s*.52,1.2,-.08).scale.y=1.7;
if(o.hair==2)part(g,ball(.2),o.hc,0,1.74,-.08);
if(o.acc==1)for(const s of[-1,1])part(g,new T.ConeGeometry(.13,.25,4),o.hc,s*.25,1.68,0).rotation.z=-s*.4;
if(o.acc==2)for(let i=0;i<9;i++)part(g,ball(.08,8,6),i%2?0xff5a4e:0xffb03a,Math.sin(i*.7)*.35,1.57,Math.cos(i*.7)*.35);
if(o.acc==3)part(g,new T.TorusGeometry(.27,.035,8,32),0xffd84d,0,1.85,0,0).rotation.x=PI/2;
return g}
const label=(n,m)=>{const s=new T.Sprite(new T.SpriteMaterial({map:tex(512,160,x=>{x.fillStyle='#fffdf7';x.strokeStyle='#2b2350';x.lineWidth=8;x.fillRect(6,6,500,148);x.strokeRect(6,6,500,148);x.textAlign='center';x.fillStyle='#ff5a4e';x.font='34px Huninn,sans-serif';x.fillText(n,256,54);x.fillStyle='#2b2350';x.font='40px Huninn,sans-serif';x.fillText(m,256,116,480)})}));s.scale.set(1.6,.5,1);s.position.y=2.25;return s};
const demo=[{name:'示範 小晴',msg:'期末一起加油！',hair:1,hc:0x7a4a32,cloth:0x4fbf8b,acc:0,x:-2,z:-5},{name:'示範 阿哲',msg:'中午有人揪飯嗎',hair:0,hc:0x2f3a66,cloth:0xffb03a,acc:1,x:2.3,z:-5.5},{name:'示範 米米',msg:'鳳凰花開了',hair:2,hc:0xff8fb1,cloth:0x6f8cff,acc:2,x:5,z:1}].map((d,i)=>({...d,id:'d'+i}));
let wall={v:0,people:[],replies:{},likes:{}},here=null,ar=false,cur=null,top=false;const people=[];
function reload(){people.splice(0).forEach(p=>scene.remove(p));for(const d of[...demo,...wall.people]){let{x,z}=d;
if(ar&&here&&d.lat!=null){const e=(d.lon-here.longitude)*111320*Math.cos(d.lat*PI/180),n=(d.lat-here.latitude)*110540,m=Math.hypot(e,n);if(m>60)continue;if(m>2){x=e;z=-n}}
const g=AV(d);g.position.set(x,0,z);g.rotation.y=Math.atan2(-x,-z);g.add(LB(d));g.userData={d,id:d.id};scene.add(g);people.push(g)}}
function apply(w){if(w.v<=wall.v)return;wall=w;reload();if(cur&&!$('card').hidden)show()}
async function sync(){try{const r=await fetch('/api/wall');if(!r.ok)throw 0;apply(await r.json())}catch(e){$('status').textContent='暫時連不上共享牆，稍後重試。'}}
async function post(b){try{const r=await fetch('/api/wall',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({...b,cid})});if(r.status==429){say('操作太快了，請幾秒後再試。');return false}if(!r.ok)throw 0;apply(await r.json());return true}catch(e){say('送出失敗，請再試一次。');return false}}
reload();sync();setInterval(()=>document.hidden||sync(),20000);
let yaw=0,pitch=-.05,down=null,moved=0,gyro=null;const el=R.domElement;
el.onpointerdown=e=>{down=[e.clientX,e.clientY];moved=0};
el.onpointermove=e=>{if(!down||top)return;const x=e.clientX-down[0],y=e.clientY-down[1];moved+=Math.abs(x)+Math.abs(y);yaw+=x*.005;pitch=Math.max(-.8,Math.min(.8,pitch+y*.004));down=[e.clientX,e.clientY]};
el.onpointercancel=()=>down=null;
el.onpointerup=e=>{down=null;if(moved>8||!$('editor').hidden)return;const ray=new T.Raycaster();ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);const hit=ray.intersectObjects(people,true)[0];if(!hit)return;let o=hit.object;while(!o.userData.id)o=o.parent;cur=o.userData;show()};
function orient(e){let a=e.alpha;if(e.webkitCompassHeading!=null)a=360-e.webkitCompassHeading;else if(e.type=='deviceorientation'&&gyro&&gyro.abs)return;if(a==null)return;gyro={a,b:e.beta,g:e.gamma,abs:e.type!='deviceorientation'}}
async function begin(use){let note='拖曳環顧四周，點分身看留言。';if(use){try{const D=window.DeviceOrientationEvent;if(D&&D.requestPermission)await D.requestPermission();
$('cam').srcObject=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});$('cam').hidden=false;await $('cam').play();ar=true;world.visible=false;$('top').hidden=true;
addEventListener('deviceorientationabsolute',orient);addEventListener('deviceorientation',orient);
navigator.geolocation&&navigator.geolocation.watchPosition(p=>{const first=!here;here=p.coords;if(first)reload()},()=>{},{enableHighAccuracy:true});note='舉起手機找找分身。定位可能有數公尺誤差。'}catch(e){note='無法使用相機，已改為虛擬校園。'}}
$('status').textContent=note;$('start').hidden=true;$('hud').hidden=false}
$('goAR').onclick=()=>begin(true);$('goV').onclick=()=>begin(false);
$('top').onclick=()=>{top=!top;$('top').classList.toggle('on',top)};
$('shot').onclick=()=>{R.render(scene,cam);const c=document.createElement('canvas'),w=c.width=el.width,h=c.height=el.height,x=c.getContext('2d'),v=$('cam');
if(ar&&v.videoWidth){const s=Math.max(w/v.videoWidth,h/v.videoHeight);x.drawImage(v,(w-v.videoWidth*s)/2,(h-v.videoHeight*s)/2,v.videoWidth*s,v.videoHeight*s)}else{x.fillStyle='#8fd3ff';x.fillRect(0,0,w,h)}
x.drawImage(el,0,0);x.font=(w/14|0)+'px Huninn,sans-serif';x.lineWidth=8;x.strokeStyle='#2b2350';x.fillStyle='#fff';x.strokeText('南大分身',w/30,h-w/30);x.fillText('南大分身',w/30,h-w/30);
c.toBlob(async b=>{const f=new File([b],'nutn-avatar.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(e){}return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;a.click()})};
const look={hair:0,hc:0x7a4a32,cloth:0xff5a4e,acc:0},owned=new Set([0,1,...mem('owned')]);let preview=null;
function ahead(m){const v=new T.Vector3();cam.getWorldDirection(v);const h=Math.atan2(-v.x,-v.z);return{x:-Math.sin(h)*m,z:-Math.cos(h)*m}}
function redraw(){scene.remove(preview);preview=avatar(look);const p=ahead(3.2);preview.position.set(p.x,.25,p.z);preview.rotation.y=Math.atan2(-p.x,-p.z);scene.add(preview)}
function choices(k,list){for(const[v,t]of list){const b=document.createElement('button');if(k=='hc'||k=='cloth'){b.className='sw';b.style.background='#'+v.toString(16).padStart(6,'0');b.ariaLabel=t}else b.textContent=t;if(look[k]===v)b.classList.add('on');b.onclick=()=>{look[k]=v;for(const n of $(k).children)n.classList.toggle('on',n===b);redraw();if(k=='acc')$('place').textContent=owned.has(v)?'放在這裡':'示範解鎖 NT$30 並放置'};$(k).append(b)}}
choices('hair',[[0,'短髮'],[1,'雙馬尾'],[2,'丸子頭']]);choices('hc',[[0x7a4a32,'棕'],[0x2f3a66,'藍黑'],[0xff8fb1,'粉'],[0xf5c44e,'金']]);choices('cloth',[[0xff5a4e,'紅'],[0x4fbf8b,'綠'],[0x6f8cff,'藍'],[0xffb03a,'橘']]);choices('acc',[[0,'無'],[1,'貓耳'],[2,'鳳凰花冠 NT$30'],[3,'天使光環 NT$30']]);
$('make').onclick=()=>{top=false;$('top').classList.remove('on');$('hud').hidden=true;$('editor').hidden=false;pitch=-.3;redraw()};
function done(){scene.remove(preview);$('editor').hidden=true;$('hud').hidden=false}
$('cancel').onclick=done;
$('place').onclick=async()=>{owned.add(look.acc);keep('owned',[...owned]);const p=ahead(3+Math.random()*3);p.x+=Math.random()*2-1;const d={type:'avatar',...look,...p,name:$('nick').value,msg:$('msg').value};
if(ar&&here){d.lat=+(here.latitude-p.z/110540).toFixed(5);d.lon=+(here.longitude+p.x/(111320*Math.cos(here.latitude*PI/180))).toFixed(5)}
$('place').disabled=true;const ok=await post(d);$('place').disabled=false;$('place').textContent='放在這裡';done();if(ok)$('status').textContent='分身放好了。'};
function show(){$('who').textContent=cur.d.name+'：'+cur.d.msg;$('replies').replaceChildren(...(wall.replies[cur.id]||[]).map(t=>Object.assign(document.createElement('div'),{textContent:'↳ '+t})));
$('like').textContent='讚 '+(wall.likes[cur.id]||0);$('like').disabled=liked.includes(cur.id);
$('report').hidden=cur.id.length<3;$('report').textContent=reported.includes(cur.id)?'已檢舉':'檢舉';$('report').disabled=reported.includes(cur.id);$('note').textContent='';$('card').hidden=false;$('hud').hidden=true}
$('send').onclick=async()=>{const t=$('reply').value.trim();if(t&&await post({type:'reply',id:cur.id,text:t}))$('reply').value=''};
$('like').onclick=async()=>{const id=cur.id;liked.push(id);keep('liked',liked);$('like').disabled=true;await post({type:'like',id})};
let rp=0;$('report').onclick=async()=>{const id=cur.id;if(!rp){rp=1;$('report').textContent='再按一次確認檢舉';setTimeout(()=>{if(rp){rp=0;if(!$('card').hidden)show()}},3000);return}rp=0;reported.push(id);keep('reported',reported);await post({type:'report',id});show();say('已收到檢舉，謝謝你協助維護校園。')};
$('close').onclick=()=>{$('card').hidden=true;$('hud').hidden=false};
const q=new T.Quaternion(),q1=new T.Quaternion(-Math.SQRT1_2,0,0,Math.SQRT1_2),Z=new T.Vector3(0,0,1),eu=new T.Euler(),rad=T.MathUtils.degToRad;
R.setAnimationLoop(t=>{if(top&&!ar){cam.position.set(0,26,.01);cam.rotation.set(-PI/2,0,0)}else{cam.position.set(0,1.6,0);if(gyro){eu.set(rad(gyro.b),rad(gyro.a),-rad(gyro.g),'YXZ');cam.quaternion.setFromEuler(eu).multiply(q1).multiply(q.setFromAxisAngle(Z,-rad((screen.orientation&&screen.orientation.angle)||0)))}else cam.rotation.set(pitch,yaw,0,'YXZ')}
people.forEach((p,i)=>p.position.y=Math.sin(t/450+i)*.04);R.render(scene,cam)});

;function AV(d){const C=window.__avc||(window.__avc={}),k=JSON.stringify([d.hair,d.hc,d.cloth,d.acc]);return(C[k]||(C[k]=avatar(d))).clone(true)}
function LB(d){const C=window.__lbc||(window.__lbc={}),k=d.name+'|'+d.msg;return(C[k]||(C[k]=label(d.name,d.msg))).clone()}
window.__lg={apply,wall:()=>wall};
