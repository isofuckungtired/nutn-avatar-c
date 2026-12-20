const T=THREE,PI=Math.PI,$=i=>document.getElementById(i),RD=Math.random;
let G={coins:0,fl:0,dist:0,em:0,ach:[],own:['a0','a1','s0'],look:{h:0,hc:0x7a4a32,s:0,cl:0xff5a4e,a:0},nick:'旅人'+(10+RD()*90|0)};
try{G={...G,...JSON.parse(localStorage.game)}}catch(e){}
const save=()=>{try{localStorage.game=JSON.stringify(G)}catch(e){}},own=k=>G.own.includes(k);
let cid;try{cid=localStorage.cid||(localStorage.cid=crypto.randomUUID())}catch(e){cid=crypto.randomUUID()}
const HAIR=['短髮','雙馬尾','丸子頭','長髮'],HC=[0x7a4a32,0x2f3a66,0xff8fb1,0xf5c44e,0x9b6bff,0xeeeeee],CL=[0xff5a4e,0x4fbf8b,0x6f8cff,0xffb03a,0xff8fb1,0x2b2350],
ST=[['制服',0],['洋裝',8],['學士袍',12]],AC=[['無',0],['貓耳',0],['學士帽',5],['眼鏡',5],['鳳凰花冠',10],['小翅膀',15],['天使光環',20],['皇冠',30]],EM=['👋','💃','🦘','🌀'],
SKY=[[0,'#1c1b4d'],[5.5,'#1c1b4d'],[6.5,'#ffb38a'],[8,'#8fd3ff'],[16.5,'#8fd3ff'],[18,'#ff9a76'],[19.5,'#1c1b4d'],[24,'#1c1b4d']];
let A,mute=false;const tone=(f,d=.15,ty='sine',v=.07,t0=0)=>{if(!A||mute)return;const o=A.createOscillator(),g=A.createGain(),n=A.currentTime+t0;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(A.destination);o.start(n);o.stop(n+d)};
const sfx={pick:()=>[880,1175,1568].forEach((f,i)=>tone(f,.12,'triangle',.07,i*.07)),ach:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.28,'square',.04,i*.1)),emo:()=>tone(660,.1,'triangle'),ui:()=>tone(520,.06)};
addEventListener('pointerdown',()=>{A=A||new AudioContext();if(A.state=='suspended')A.resume()},true);
setInterval(()=>tone([523,587,659,784,880][RD()*5|0],1.4,'sine',.02),2600);
const css=document.createElement('style');css.textContent=`#g{position:fixed;inset:0;pointer-events:none;color:var(--ink);font-family:Huninn,sans-serif}#g>*{pointer-events:auto;position:fixed}.gb{border:2px solid var(--ink);border-radius:14px;background:var(--paper);color:var(--ink);font:inherit;padding:7px 10px}#coin{left:10px;top:calc(10px + env(safe-area-inset-top,0px))}#tools{left:10px;top:calc(56px + env(safe-area-inset-top,0px));display:flex;flex-direction:column;gap:6px}#rad{right:10px;top:calc(10px + env(safe-area-inset-top,0px));width:96px;height:96px}#emo{right:10px;bottom:170px;display:flex;flex-direction:column;gap:6px}#jb{left:14px;bottom:170px;width:110px;height:110px;border-radius:50%;border:3px solid var(--ink);background:#fff6;touch-action:none}#jk{position:absolute;left:30px;top:30px;width:44px;height:44px;border-radius:50%;background:#ff5a4e;border:3px solid var(--ink)}.gt{left:50%;top:18%;transform:translateX(-50%);background:var(--paper);border:3px solid #ffb03a;border-radius:16px;padding:10px 16px;box-shadow:0 5px 0 var(--ink);text-align:center;animation:gt 2.6s forwards}@keyframes gt{0%{opacity:0;top:12%}10%,85%{opacity:1;top:18%}100%{opacity:0}}#make,#editor.x{display:none}#gp{z-index:5}#gp .r b{width:3.5em;font-weight:400}`;document.head.append(css);
const U=document.createElement('div');U.id='g';U.hidden=true;
U.innerHTML=`<button class='gb' id='coin'></button><div id='tools'><button class='gb' id='bw'>👗 衣櫃</button><button class='gb' id='bp'>📍 放置</button><button class='gb' id='bc'>💬 快聊</button><button class='gb' id='bm'>👥</button><button class='gb' id='bs'>🔊</button></div><canvas id='rad' width='96' height='96'></canvas><div id='emo'></div><div id='jb'><div id='jk'></div></div><div id='gp' class='p' hidden></div>`;document.body.append(U);
const toast=t=>{const e=document.createElement('div');e.className='gt';e.textContent=t;U.append(e);setTimeout(()=>e.remove(),2600)};
const EL=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e};
const AH=[['first','初來乍到','開始探索校園',()=>1],['f10','拾花新手','收集 10 朵鳳凰花',()=>G.fl>=10],['f50','花海漫步','收集 50 朵鳳凰花',()=>G.fl>=50],['d500','小小旅人','走了 500 公尺',()=>G.dist>=500],['d3k','校園馬拉松','走了 3 公里',()=>G.dist>=3000],['em','舞林新星','表演 10 次動作',()=>G.em>=10],['dress','時尚達人','解鎖 3 件服裝',()=>G.own.length>=6],['place','留下足跡','放置第一個分身',()=>G.pl],['shot','攝影師','拍下第一張照片',()=>G.shot]];
function chk(){for(const[k,n,d,f]of AH)if(!G.ach.includes(k)&&f()){G.ach.push(k);G.coins+=5;sfx.ach();toast('🏆 成就解鎖：'+n+'（+5 🌺）')}save()}
setInterval(chk,2000);
const GR=new T.DataTexture(new Uint8Array([110,110,110,190,190,190,255,255,255]),3,1,T.RGBFormat);GR.minFilter=GR.magFilter=T.NearestFilter;GR.needsUpdate=true;
const tn=c=>new T.MeshToonMaterial({color:c,gradientMap:GR}),LN=new T.MeshBasicMaterial({color:0x2b2350,side:T.BackSide});
const fc=document.createElement('canvas');fc.width=fc.height=256;{const x=fc.getContext('2d'),d=(a,b,c,e,f)=>{x.fillStyle=f;x.beginPath();x.ellipse(a,b,c,e,0,0,7);x.fill()};for(const p of[78,178]){d(p,128,27,38,'#2b2350');d(p,142,18,19,'#5aa9ff');d(p-8,112,10,13,'#fff');d(p+9,148,5,6,'#fff')}d(46,178,19,9,'#ff9aa8');d(210,178,19,9,'#ff9aa8');d(128,188,13,9,'#c8435a')}
const FACE=new T.CanvasTexture(fc),box=(x,y,z)=>new T.BoxGeometry(x,y,z);
function mk(L){const g=new T.Group(),SK=0xffe0c7,hc=L.hc,
P=(p,geo,c,x,y,z,o=1.07)=>{const m=new T.Mesh(geo,tn(c));m.position.set(x,y,z);if(o){const l=new T.Mesh(geo,LN);l.scale.setScalar(o);m.add(l)}p.add(m);return m},
sp=(r,...a)=>new T.SphereGeometry(r,20,14,...a),cy=(a,b,h)=>new T.CylinderGeometry(a,b,h,14);
const arms=[-1,1].map(s=>{const a=new T.Group();a.position.set(s*.28,.86,0);P(a,cy(.055,.065,.4),L.cl,0,-.2,0);P(a,sp(.07),0xffe0c7,0,-.42,0);g.add(a);return a}),
legs=[-1,1].map(s=>{const a=new T.Group();a.position.set(s*.11,.36,0);P(a,cy(.08,.08,.36),0x2b2350,0,-.18,0);g.add(a);return a});
if(L.s==0)P(g,cy(.15,.29,.52),L.cl,0,.6,0);else if(L.s==1){P(g,cy(.15,.2,.3),L.cl,0,.8,0);P(g,cy(.2,.46,.4),L.cl,0,.42,0)}else{P(g,cy(.17,.42,.95),0x2b2350,0,.48,0);P(g,new T.TorusGeometry(.17,.03,8,20),0xffd84d,0,.93,0,0).rotation.x=PI/2}
const h=new T.Group();h.position.y=1.22;g.add(h);P(h,sp(.42),SK,0,0,0,1.05);
h.add(new T.Mesh(sp(.425,PI*.2,PI*.6,PI*.27,PI*.5),new T.MeshBasicMaterial({map:FACE,transparent:true})));
P(h,sp(.46,0,PI*2,0,PI*.34),hc,0,.02,0,0);P(h,sp(.45,PI,PI,0,PI*.72),hc,0,.01,-.02,0);
if(L.h==1)[-1,1].forEach(s=>P(h,sp(.17),hc,s*.52,-.02,-.08).scale.y=1.7);if(L.h==2)P(h,sp(.2),hc,0,.52,-.08);if(L.h==3)P(h,cy(.4,.32,.9),hc,0,-.3,-.2,0);
const a=L.a;
if(a==1)[-1,1].forEach(s=>P(h,new T.ConeGeometry(.13,.25,4),hc,s*.25,.46,0).rotation.z=-s*.4);
if(a==2){P(h,box(.9,.06,.9),0x2b2350,0,.5,0);P(h,cy(.26,.3,.16),0x2b2350,0,.42,0);P(h,sp(.05),0xffd84d,.4,.45,.4)}
if(a==3)[-1,1].forEach(s=>P(h,new T.TorusGeometry(.13,.02,8,18),0x2b2350,s*.18,0,.41,0));
if(a==4)for(let i=0;i<9;i++)P(h,sp(.08),i%2?0xff5a4e:0xffb03a,Math.sin(i*.7)*.35,.35,Math.cos(i*.7)*.35);
if(a==5)[-1,1].forEach(s=>{const w=P(g,new T.ConeGeometry(.22,.7,4),0xffffff,s*.3,.95,-.28);w.rotation.z=s*.7;w.rotation.x=.3});
if(a==6)P(h,new T.TorusGeometry(.27,.035,8,32),0xffd84d,0,.63,0,0).rotation.x=PI/2;
if(a==7)for(let i=0;i<5;i++)P(h,new T.ConeGeometry(.07,.2,4),0xffd84d,Math.sin(i*1.257)*.26,.56,Math.cos(i*1.257)*.26,1);
return{g,arms,legs}}
const MC={},mkc=L=>{const k=JSON.stringify(L);return(MC[k]||(MC[k]=mk(L).g)).clone(true)};
const clean=k=>({h:Math.abs(k.h|0)%4,hc:k.hc&0xffffff,s:Math.abs(k.s|0)%3,cl:k.cl&0xffffff,a:Math.abs(k.a|0)%8});
const ad=(a,b)=>((a-b+PI)%(2*PI)+2*PI)%(2*PI)-PI;
function lab(txt,b){const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.fillStyle=b?'#fffdf7':'rgba(43,35,80,.78)';x.strokeStyle='#2b2350';x.lineWidth=5;x.beginPath();if(x.roundRect)x.roundRect(4,4,248,56,18);else x.rect(4,4,248,56);x.fill();if(b)x.stroke();x.fillStyle=b?'#2b2350':'#fff';x.font='30px Huninn,sans-serif';x.textAlign='center';x.fillText(txt,128,43,236);const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false,transparent:true}));s.scale.set(1.5,.375,1);s.renderOrder=8;return s}
function bubble(g,txt){const o=g.getObjectByName('bb');if(o)g.remove(o);const s=lab(txt,1);s.name='bb';s.position.y=3.1;g.add(s);setTimeout(()=>g.remove(s),4000)}
const PT={};function pinTex(c){if(PT[c])return PT[c];const cv=document.createElement('canvas');cv.width=64;cv.height=96;const x=cv.getContext('2d');x.beginPath();x.moveTo(32,92);x.bezierCurveTo(6,56,4,40,4,30);x.arc(32,30,28,PI,0);x.bezierCurveTo(60,40,58,56,32,92);x.fillStyle=c;x.fill();x.lineWidth=4;x.strokeStyle='rgba(0,0,0,.35)';x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(32,30,10,0,7);x.fill();return PT[c]=new T.CanvasTexture(cv)}
function pin(c,k=1){const s=new T.Sprite(new T.SpriteMaterial({map:pinTex(c),sizeAttenuation:false,depthTest:false,transparent:true}));s.center.set(.5,0);s.scale.set(.055*k,.0825*k,1);s.renderOrder=9;return s}
function emote(m,g,em,t,dt){if(em==1)m.arms[1].rotation.set(0,0,PI*.8+Math.sin(t*12)*.3);if(em==2){g.position.y=Math.abs(Math.sin(t*8))*.15;m.arms[0].rotation.set(0,0,-(1.2+Math.sin(t*8)*.6));m.arms[1].rotation.set(0,0,1.2+Math.cos(t*8)*.6);g.rotation.z=Math.sin(t*8)*.1}if(em==3){g.position.y=Math.max(0,Math.sin(t*PI*2.4))*1.1;m.arms[0].rotation.set(0,0,-2.6);m.arms[1].rotation.set(0,0,2.6)}if(em==4)g.rotation.y+=dt*10}
const BC=[];for(let i=0;i<6;i++){const a=i*PI/3+.3,cx=Math.sin(a)*24,cz=-Math.cos(a)*24;for(const o of[-3.5,0,3.5])BC.push([cx+o*Math.cos(a),cz+o*Math.sin(a),2.9]);const c=a+.52;BC.push([Math.sin(c)*15,-Math.cos(c)*15,.6])}
const push=(g,r)=>{for(const[x,z,q]of BC){const dx=g.x-x,dz=g.z-z,d=Math.hypot(dx,dz),m=q+r;if(d<m&&d>1e-4){g.x=x+dx/d*m;g.z=z+dz/d*m}}};
function sky(h){for(let i=1;i<SKY.length;i++)if(h<=SKY[i][0]){const a=SKY[i-1],b=SKY[i];return new T.Color(a[1]).lerp(new T.Color(b[1]),(h-a[0])/(b[0]-a[0]))}return new T.Color(SKY[0][1])}
const gp=$('gp');let placing=false,dirty=true,pm=null,emo=0,emoT=0,net=null,st=null,sendC=null,tried=false,asked=false,lastP=0,lastS='',lsky=0,LG=[];const peers={},NP=[];
function row(title,items,get,pick){const r=EL('div','','r');r.append(EL('b',title));items.forEach((it,i)=>{const b=EL('button',it.sw?'':it.t+(it.k&&!own(it.k)?' 🌺'+it.c:''));if(it.sw){b.className='sw';b.style.background='#'+it.sw.toString(16).padStart(6,'0')}if(get()==i)b.classList.add('on');b.onclick=()=>{if(it.k&&!own(it.k)){if(G.coins<it.c)return toast('需要 '+it.c+' 朵鳳凰花，去校園撿吧！');G.coins-=it.c;G.own.push(it.k);sfx.ach()}pick(i);dirty=true;save();sfx.ui();wardrobe()};r.append(b)});gp.append(r)}
function wardrobe(){gp.hidden=false;gp.replaceChildren();const L=G.look,ni=EL('input');ni.value=G.nick;ni.maxLength=8;ni.placeholder='暱稱';ni.onchange=()=>{G.nick=ni.value.trim().slice(0,8)||G.nick;save()};gp.append(ni);
row('髮型',HAIR.map(t=>({t})),()=>L.h,i=>L.h=i);row('髮色',HC.map(sw=>({sw})),()=>HC.indexOf(L.hc),i=>L.hc=HC[i]);
row('服裝',ST.map(([t,c],i)=>({t,c,k:c?'s'+i:0})),()=>L.s,i=>L.s=i);row('衣色',CL.map(sw=>({sw})),()=>CL.indexOf(L.cl),i=>L.cl=CL[i]);
row('配件',AC.map(([t,c],i)=>({t,c,k:c?'a'+i:0})),()=>L.a,i=>L.a=i);
const c=EL('button','完成','gb');c.onclick=()=>gp.hidden=true;gp.append(c)}
function trophies(){gp.hidden=false;gp.replaceChildren(EL('b','成就 '+G.ach.length+'/'+AH.length+'　累計 🌺'+G.fl+'　步行 '+(G.dist|0)+' 公尺'));for(const[k,n,d]of AH)gp.append(EL('div',(G.ach.includes(k)?'✅ ':'⬜ ')+n+'：'+d));const c=EL('button','關閉','gb');c.onclick=()=>gp.hidden=true;gp.append(c)}
function askMP(){gp.hidden=false;gp.replaceChildren(EL('b','👥 多人同場'),EL('div','連線後，同房間其他玩家的瀏覽器可能看到你的網路位址（IP）；你的暱稱、外觀和位置會即時分享給他們。要開啟嗎？'));const r=EL('div','','r'),y=EL('button','開啟','gb m'),n=EL('button','先不要','gb');y.onclick=()=>{G.mp='on';save();gp.hidden=true};n.onclick=()=>{G.mp='off';save();gp.hidden=true};r.append(y,n);gp.append(r)}
function leaveMP(){try{net&&net.leave&&net.leave()}catch(e){}net=st=sendC=null;for(const id in peers){S.remove(peers[id].m.g);delete peers[id]}}
function onPeer(v,{userId,self,removed}){if(self)return;let p=peers[userId];if(removed||!v||v.x==null){if(p&&removed){S.remove(p.m.g);delete peers[userId]}return}
try{const k=clean(v.k||{}),key=JSON.stringify(k);if(!p){if(Object.keys(peers).length>=12)return;p=peers[userId]={key:'',n:String(v.n||'旅人').slice(0,8)}}
if(p.key!=key){if(p.m)S.remove(p.m.g);p.m=mk(k);p.key=key;p.m.g.position.set(+v.x||0,0,+v.z||0);S.add(p.m.g);const l=lab(p.n);l.position.y=2.25;p.m.g.add(l)}
p.tx=+v.x||0;p.tz=+v.z||0;p.r=+v.r||0;p.e=v.e|0;p.t=performance.now()}catch(e){}}
async function joinMP(){try{const{joinRoom}=await import('https://cdn.jsdelivr.net/npm/trystero@0.27.0/+esm');const r=joinRoom({appId:'nutn-avatar-campus-v1'},'main');st=r.makeUserState('p',{});const ch=r.makeAction('chat');st.onChange(onPeer);
ch.onMessage((m,{userId})=>{const p=peers[userId];if(p&&p.m)bubble(p.m.g,String(m).slice(0,16))});sendC=t=>Promise.resolve(ch.send(t)).catch(()=>{});net=r;toast('👥 已連上多人同場')}catch(e){console.error(e);toast('多人連線失敗，仍可單人遊玩')}}
$('coin').onclick=trophies;$('bw').onclick=wardrobe;$('bs').onclick=()=>{mute=!mute;$('bs').textContent=mute?'🔇':'🔊'};
$('bm').onclick=()=>{if(net){leaveMP();G.mp='off'}else{G.mp='on';tried=false}save()};
$('bc').onclick=()=>{gp.hidden=false;gp.replaceChildren();const r=EL('div','','r');for(const t of['嗨！','一起拍照？','這裡好美','加油！','謝謝～']){const b=EL('button',t,'gb');b.onclick=()=>{bubble(mdl.g,t);if(sendC)sendC(t);sfx.ui();gp.hidden=true};r.append(b)}gp.append(r)};
EM.forEach((t,i)=>{const b=EL('button',t,'gb');b.onclick=()=>{emo=i+1;emoT=performance.now();G.em++;sfx.emo()};$('emo').append(b)});
const iv={x:0,y:0},kv={x:0,y:0},K={},jb=$('jb'),jk=$('jk');let ja=null;
function jm(e){const r=jb.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2);const m=Math.hypot(x,y);if(m>1){x/=m;y/=m}iv.x=x;iv.y=-y;jk.style.transform=`translate(${x*30}px,${y*30}px)`}
jb.onpointerdown=e=>{ja=e.pointerId;jb.setPointerCapture(ja);jm(e)};jb.onpointermove=e=>{if(e.pointerId==ja)jm(e)};jb.onpointerup=jb.onpointercancel=()=>{ja=null;iv.x=iv.y=0;jk.style.transform=''};
for(const ev of['keydown','keyup'])addEventListener(ev,e=>{if(!e.key||/INPUT/.test(e.target.tagName))return;K[e.key.toLowerCase()]=ev=='keydown';kv.x=(K.d||K.arrowright?1:0)-(K.a||K.arrowleft?1:0);kv.y=(K.w||K.arrowup?1:0)-(K.s||K.arrowdown?1:0)});
const PL=new T.Plane(new T.Vector3(0,1,0),0);let S,C,mdl,geo,geoOn=false,last=performance.now(),dead=false,pd=null;const Pp={x:0,z:6},FL=[];
const PG=new T.BufferGeometry(),PA=new Float32Array(270);for(let i=0;i<90;i++){PA[i*3]=RD()*30-15;PA[i*3+1]=RD()*8;PA[i*3+2]=RD()*30-15}PG.setAttribute('position',new T.BufferAttribute(PA,3));const PT2=new T.Points(PG,new T.PointsMaterial({color:0xff6a4d,size:.18,transparent:true,opacity:.85}));PT2.frustumCulled=false;
function marker(){const g=new T.Group(),r=new T.Mesh(new T.RingGeometry(.55,.75,40),new T.MeshBasicMaterial({color:0xffd84d,side:T.DoubleSide,transparent:true,opacity:.9}));r.rotation.x=-PI/2;r.position.y=.03;r.name='ring';const b=new T.Mesh(new T.CylinderGeometry(.3,.3,9,16,1,true),new T.MeshBasicMaterial({color:0xffd84d,transparent:true,opacity:.28,side:T.DoubleSide}));b.position.y=4.5;g.add(r);const v=mk(G.look).g;v.name='pv';g.add(v);const p=pin('#4285f4',1.3);p.name='mp';p.position.y=2.6;g.add(p);return g}
function endPlace(){placing=false;if(pm)S.remove(pm);pm=null;gp.hidden=true;$('editor').hidden=true;$('editor').classList.remove('x')}
$('bp').onclick=()=>{if(placing)return endPlace();placing=true;$('editor').hidden=false;$('editor').classList.add('x');const v=new T.Vector3();C.getWorldDirection(v);const y=Math.atan2(-v.x,-v.z),ar=!$('cam').hidden,o=ar?{x:0,z:0}:Pp;pm=marker();pm.position.set(o.x-Math.sin(y)*3.5,0,o.z-Math.cos(y)*3.5);S.add(pm);
gp.hidden=false;gp.replaceChildren(EL('b','點地面選擇位置，藍色圖釘就是分身會站的地方'));const n=EL('input'),m=EL('input');n.placeholder='暱稱';n.value=G.nick;n.maxLength=8;m.placeholder='想留什麼話？';m.maxLength=18;const r=EL('div','','r'),ok=EL('button','確認放置','gb m'),no=EL('button','取消','gb');r.append(ok,no);gp.append(n,m,EL('small','暱稱、留言和位置會公開，請勿填個資。'),r);no.onclick=endPlace;
ok.onclick=async()=>{const L=G.look,p=pm.position,b={type:'avatar',name:n.value||G.nick,msg:m.value,hair:Math.min(L.h,2),hc:L.hc,cloth:L.cl,acc:{1:1,4:2,6:3}[L.a]||0,lk:{...L},x:p.x,z:p.z,cid};if(ar&&geo){b.lat=+(geo.latitude-p.z/110540).toFixed(5);b.lon=+(geo.longitude+p.x/(111320*Math.cos(geo.latitude*PI/180))).toFixed(5)}
try{const q=await fetch('/api/wall',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)});if(q.status==429)return toast('操作太快了，請幾秒後再試');if(!q.ok)throw 0;G.pl=1;save();sfx.ach();toast('分身放好了！約 20 秒內出現在牆上');const x=mk(L).g;x.position.copy(p);x.rotation.y=Math.atan2(-p.x,-p.z);S.add(x);setTimeout(()=>S.remove(x),21000);endPlace()}catch(e){toast('放置失敗，請再試一次')}}};
addEventListener('pointerdown',e=>pd=[e.clientX,e.clientY],true);
addEventListener('pointerup',e=>{if(!placing||!pm||e.target!==document.body.firstElementChild||!pd||Math.hypot(e.clientX-pd[0],e.clientY-pd[1])>8)return;const ry=new T.Raycaster(),pt=new T.Vector3();ry.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},C);if(ry.ray.intersectPlane(PL,pt)){const m=Math.hypot(pt.x,pt.z),k=Math.min(1,(!$('cam').hidden?15:55)/m);pm.position.set(pt.x*k,0,pt.z*k);sfx.ui()}},true);
$('shot').addEventListener('click',()=>{G.shot=1});
function flower(){const a=RD()*PI*2,r=6+RD()*44,m=new T.Group(),bm=c=>new T.MeshBasicMaterial({color:c});m.add(new T.Mesh(new T.IcosahedronGeometry(.28,0),bm(0xff4b3e)),new T.Mesh(new T.SphereGeometry(.1,8,6),bm(0xffd84d)));const h=new T.Mesh(new T.TorusGeometry(.45,.03,6,20),bm(0xffd84d));h.rotation.x=PI/2;h.position.y=-.5;m.add(h);m.position.set(Math.sin(a)*r,1,-Math.cos(a)*r);m.userData={t:RD()*9,rs:0};S.add(m);FL.push(m)}
function npc(i){const m=mk({h:i%4,hc:HC[(i*2)%6],s:i%3,cl:CL[(i*3)%6],a:[1,2,3,0][i%4]}),a=RD()*PI*2,r=6+RD()*18,l=lab('同學'+'ABCD'[i]);m.g.position.set(Math.sin(a)*r,0,-Math.cos(a)*r);l.position.y=2.25;m.g.add(l);m.tx=m.g.position.x;m.tz=m.g.position.z;m.w=RD()*3;m.o=i*2;S.add(m.g);NP.push(m)}
const rc=$('rad').getContext('2d');
function tick(s,c){S=s;C=c;const now=performance.now(),dt=Math.min(.05,(now-last)/1000),t=now/1000;last=now;
if(!FL.length){for(let i=0;i<32;i++)flower();for(let i=0;i<4;i++)npc(i);s.add(PT2);LG=s.children.filter(o=>o.isLight)}
const ar=!$('cam').hidden,tv=c.position.y>10;U.hidden=!$('start').hidden;
const v=new T.Vector3();c.getWorldDirection(v);const yaw=Math.atan2(-v.x,-v.z),pitch=c.rotation.x;
if(ar&&!geoOn){geoOn=true;navigator.geolocation&&navigator.geolocation.watchPosition(p=>geo=p.coords,()=>{},{enableHighAccuracy:true})}
if(now-lsky>2000){lsky=now;const d=new Date(),col=sky(d.getHours()+d.getMinutes()/60),k=Math.min(1,.35+(col.r+col.g+col.b)/1.8);if(!ar)document.body.style.background='#'+col.getHexString();LG.forEach(l=>l.intensity=(l.isHemisphereLight?.75:.55)*k)}
if(!U.hidden&&!ar){if(G.mp===undefined&&!asked){asked=true;askMP()}else if(G.mp=='on'&&!net&&!tried){tried=true;joinMP()}}
if(dirty||!mdl){if(mdl){s.remove(mdl.g);disposeG(mdl.g)}mdl=mk(G.look);mdl.g.rotation.y=PI;s.add(mdl.g);dirty=false;if(pm){pm.remove(pm.getObjectByName('pv'));const q=mk(G.look).g;q.name='pv';pm.add(q)}}
mdl.g.visible=!ar;for(const f of FL)f.visible=!ar&&now>f.userData.rs;
const ox=iv.x+kv.x,oy=iv.y+kv.y,im=Math.hypot(ox,oy),k=Math.min(1,im),spin=emo==4&&now-emoT<2400;let moving=false;
if(!ar&&im>.1){const vx=-Math.sin(yaw)*oy+Math.cos(yaw)*ox,vz=-Math.cos(yaw)*oy-Math.sin(yaw)*ox,m=Math.hypot(vx,vz);Pp.x+=vx/m*k*5*dt;Pp.z+=vz/m*k*5*dt;const r=Math.hypot(Pp.x,Pp.z);if(r>55){Pp.x*=55/r;Pp.z*=55/r}push(Pp,.4);G.dist+=k*5*dt;moving=true;if(!spin)mdl.g.rotation.y+=ad(Math.atan2(vx,vz),mdl.g.rotation.y)*Math.min(1,dt*12)}
const e=(now-emoT)/1000,em=e<2.4?emo:0,w=Math.sin(t*10)*.7*(moving?k:0);
mdl.g.position.set(Pp.x,moving?Math.abs(Math.sin(t*10))*.07:0,Pp.z);mdl.g.rotation.z=0;mdl.legs[0].rotation.x=w;mdl.legs[1].rotation.x=-w;mdl.arms[0].rotation.set(-w,0,0);mdl.arms[1].rotation.set(w,0,0);
emote(mdl,mdl.g,em,em==3?e:t,dt);
if(net&&st&&!ar&&!window.__ghost&&now-lastP>200){const L=G.look,sg=[Pp.x.toFixed(1),Pp.z.toFixed(1),em,L.a,L.h,L.s,L.hc,L.cl].join();if(sg!=lastS||now-lastP>3000){lastS=sg;lastP=now;Promise.resolve(st.set({x:+Pp.x.toFixed(2),z:+Pp.z.toFixed(2),r:+mdl.g.rotation.y.toFixed(2),e:em,k:L,n:G.nick})).catch(()=>{})}}
for(const id in peers){const p=peers[id],g=p.m.g;if(!p.t||now-p.t>12000){S.remove(g);delete peers[id];continue}g.visible=!ar;const dx=p.tx-g.position.x,dz=p.tz-g.position.z,d=Math.hypot(dx,dz),f=Math.min(1,dt*8),mv=d>.05?1:0,w2=Math.sin(t*10)*.7*mv;g.position.x+=dx*f;g.position.z+=dz*f;g.position.y=0;g.rotation.z=0;g.rotation.y+=ad(p.r,g.rotation.y)*Math.min(1,dt*10);p.m.legs[0].rotation.x=w2;p.m.legs[1].rotation.x=-w2;p.m.arms[0].rotation.set(-w2,0,0);p.m.arms[1].rotation.set(w2,0,0);emote(p.m,g,p.e,t,dt)}
for(const n of NP){const g=n.g,dx=n.tx-g.position.x,dz=n.tz-g.position.z,d=Math.hypot(dx,dz);let mv=0;g.visible=!ar;
if(d>.3){mv=1;g.position.x+=dx/d*1.3*dt;g.position.z+=dz/d*1.3*dt;push(g.position,.4);g.rotation.y+=ad(Math.atan2(dx,dz),g.rotation.y)*Math.min(1,dt*8)}else if((n.w-=dt)<0){const a=RD()*PI*2,r=4+RD()*24;n.tx=Math.sin(a)*r;n.tz=-Math.cos(a)*r;n.w=2+RD()*4}
const w3=Math.sin(t*10+n.o)*.7*mv;n.legs[0].rotation.x=w3;n.legs[1].rotation.x=-w3;n.arms[0].rotation.set(-w3,0,0);n.arms[1].rotation.set(w3,0,0);if(!mv&&Math.hypot(Pp.x-g.position.x,Pp.z-g.position.z)<4)n.arms[1].rotation.set(0,0,PI*.8+Math.sin(t*12)*.3)}
if(!ar&&!tv){const d=4.4,cp=Math.cos(pitch);c.position.set(Pp.x+(window.__front?-1:1)*Math.sin(yaw)*d*cp,Math.max(.5,1.5-Math.sin(pitch)*d),Pp.z+(window.__front?-1:1)*Math.cos(yaw)*d*cp);c.lookAt(Pp.x,1.3,Pp.z)}
for(const f of FL){f.rotation.y=t*2+f.userData.t;f.position.y=1+Math.sin(t*2+f.userData.t)*.15;if(f.visible&&Math.hypot(f.position.x-Pp.x,f.position.z-Pp.z)<1.3){f.userData.rs=now+45000;f.visible=false;G.coins++;G.fl++;sfx.pick()}}
PT2.visible=!ar;if(!ar){PT2.position.set(Pp.x,0,Pp.z);for(let i=0;i<90;i++){PA[i*3+1]-=dt*.8;PA[i*3]+=Math.sin(t+i)*dt*.5;if(PA[i*3+1]<0)PA[i*3+1]=8}PG.attributes.position.needsUpdate=true}
for(const o of s.children){const u=o.userData;if(!u.id)continue;if(!u.bc){u.bc=1;if(u.d&&u.d.lk){for(const q of o.children.slice())if(q.isMesh)o.remove(q);o.add(mkc(u.d.lk))}const b=new T.Mesh(new T.CylinderGeometry(.06,.06,14,8,1,true),new T.MeshBasicMaterial({color:0xff9ad0,transparent:true,opacity:.3,side:T.DoubleSide}));b.position.y=7;u.pn=pin('#ea4335');o.add(u.pn)}u.pn.position.y=2.75+Math.abs(Math.sin(t*3+o.position.x))*.12}
if(pm){pm.getObjectByName('ring').scale.setScalar(1+Math.sin(t*4)*.12);pm.getObjectByName('mp').position.y=2.6+Math.abs(Math.sin(t*5))*.25;pm.getObjectByName('pv').rotation.y=Math.atan2(c.position.x-pm.position.x,c.position.z-pm.position.z)}
const cn='🌺 '+G.coins+'　🏆 '+G.ach.length+'/'+AH.length;if($('coin').textContent!=cn)$('coin').textContent=cn;
const mt='👥 '+(net?'多人：開':'多人：關');if($('bm').textContent!=mt)$('bm').textContent=mt;
$('jb').hidden=$('emo').hidden=$('bw').hidden=$('bm').hidden=ar;
const PX=ar?0:Pp.x,PZ=ar?0:Pp.z;rc.clearRect(0,0,96,96);rc.fillStyle='rgba(255,253,247,.88)';rc.beginPath();rc.arc(48,48,46,0,7);rc.fill();rc.strokeStyle='#2b2350';rc.lineWidth=3;rc.stroke();
const dd=(wx,wz,col,r)=>{const dx=wx-PX,dz=wz-PZ,uu=(dx*Math.cos(yaw)-dz*Math.sin(yaw))*1.1,vv=(dx*Math.sin(yaw)+dz*Math.cos(yaw))*1.1;if(uu*uu+vv*vv>1800)return;rc.fillStyle=col;rc.beginPath();rc.arc(48+uu,48+vv,r,0,7);rc.fill()};
for(const f of FL)if(f.visible)dd(f.position.x,f.position.z,'#ff4b3e',2);for(const o of s.children)if(o.userData.id)dd(o.position.x,o.position.z,'#ea4335',3.5);for(const id in peers)dd(peers[id].m.g.position.x,peers[id].m.g.position.z,'#4285f4',3.5);if(pm)dd(pm.position.x,pm.position.z,'#e0a800',5);
rc.fillStyle='#2b2350';rc.beginPath();rc.moveTo(48,41);rc.lineTo(53,53);rc.lineTo(43,53);rc.fill()}
const WR=T.WebGLRenderer;T.WebGLRenderer=function(...a){const r=new WR(...a),f=r.render;r.render=function(s,c){if(!dead)try{tick(s,c)}catch(e){dead=true;console.error(e);U.hidden=true}return f.call(this,s,c)};return r};T.WebGLRenderer.prototype=WR.prototype;

;function disposeG(g){g.traverse(o=>{if(o.geometry)o.geometry.dispose();const m=o.material;if(m&&m!==LN&&m.dispose)m.dispose()})}
try{window.__g={mk,G,Pp,NP,emote,toast,sfx,get mdl(){return mdl},get ar(){return!$('cam').hidden},doEmote:i=>{emo=i;emoT=performance.now();G.em++;sfx.emo()}}}catch(e){console.error(e)}
