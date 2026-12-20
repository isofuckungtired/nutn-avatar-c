const T=THREE,PI=Math.PI,RD=Math.random,$=i=>document.getElementById(i);
const css=document.createElement('style');css.textContent=`#tools{flex-direction:row!important;flex-wrap:wrap;max-width:calc(100% - 128px)}#emo{flex-direction:row!important}.gt{top:24%!important;max-width:min(80vw,360px)}@media(max-height:520px) and (min-width:600px){#jb,#emo{bottom:14px!important}#rad{width:76px!important;height:76px!important}#tools{max-width:calc(100% - 100px)}}`;document.head.append(css);
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));return new T.CanvasTexture(c)};
const glow=cv(64,64,x=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.4,'rgba(255,255,255,.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)});
const cloudT=cv(128,64,x=>{for(let i=0;i<9;i++){const px=22+RD()*84,py=26+RD()*14,r=14+RD()*14,g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,64)}});
const grass=cv(256,256,x=>{x.fillStyle='#8ed07c';x.fillRect(0,0,256,256);for(let i=0;i<1400;i++){x.fillStyle=`hsla(${95+RD()*35},55%,${42+RD()*22}%,.5)`;x.fillRect(RD()*256,RD()*256,2,5+RD()*4)}for(let i=0;i<46;i++){x.fillStyle=['#fff6a8','#ffd0e0','#ffffff'][i%3];x.beginPath();x.arc(RD()*256,RD()*256,1.6,0,7);x.fill()}});grass.wrapS=grass.wrapT=T.RepeatWrapping;grass.repeat.set(26,26);
const petalT=cv(64,96,x=>{const g=x.createLinearGradient(0,96,0,0);g.addColorStop(0,'#fff');g.addColorStop(1,'#d4d4d4');x.fillStyle=g;x.beginPath();x.moveTo(32,94);x.bezierCurveTo(4,72,2,24,32,2);x.bezierCurveTo(62,24,60,72,32,94);x.fill();x.strokeStyle='rgba(110,110,110,.5)';x.lineWidth=1.5;for(const o of[-9,0,9]){x.beginPath();x.moveTo(32,90);x.quadraticCurveTo(32+o,50,32+o*1.2,14);x.stroke()}});
const M4=new T.Matrix4(),Qt=new T.Quaternion(),Eu=new T.Euler(),V3=new T.Vector3(),Vs=new T.Vector3(),L=c=>new T.MeshLambertMaterial({color:c});
function inst(geo,mat,list,cols){const m=new T.InstancedMesh(geo,mat,list.length);list.forEach(([x,y,z,sx,sy,sz,ry],i)=>{Qt.setFromEuler(Eu.set(0,ry||0,0));M4.compose(V3.set(x,y,z),Qt,Vs.set(sx,sy,sz));m.setMatrixAt(i,M4);if(cols)m.setColorAt(i,new T.Color(cols[i%cols.length]))});m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;m.frustumCulled=false;return m}
const deco=new T.Group(),skyG=new T.Group(),sp=[];
for(let i=0;i<6;i++)sp.push(i*PI/3+.3);
const good=(x,z)=>{const r=Math.hypot(x,z);if(r<11||r>58)return false;for(const a of sp){const dx=Math.sin(a),dz=-Math.cos(a),al=x*dx+z*dz,cr=Math.abs(x*dz-z*dx);if(al>0&&al<30&&cr<(al>18?7.5:3.4))return false}return true};
function pts(n,r0,r1){const o=[];let g=0;while(o.length<n&&g++<999){const a=RD()*PI*2,r=r0+RD()*(r1-r0),x=Math.sin(a)*r,z=-Math.cos(a)*r;if(good(x,z))o.push([x,z])}return o}
const gr=new T.Mesh(new T.RingGeometry(9.2,88,48,1),new T.MeshLambertMaterial({map:grass}));gr.rotation.x=-PI/2;gr.position.y=.008;deco.add(gr);
const far=new T.Mesh(new T.CircleGeometry(160,32),L(0x7ec06e));far.rotation.x=-PI/2;far.position.y=-.05;deco.add(far);
for(const a of sp){const m=new T.Mesh(new T.PlaneGeometry(3.4,13),L(0xf1dcb6));m.rotation.order='YXZ';m.rotation.set(-PI/2,-a,0);m.position.set(Math.sin(a)*15.2,.014,-Math.cos(a)*15.2);deco.add(m)}
for(const[r0,r1,c]of[[5.4,6,0xffb3a7],[7.4,7.9,0x9fd8a8]]){const m=new T.Mesh(new T.RingGeometry(r0,r1,48),new T.MeshBasicMaterial({color:c}));m.rotation.x=-PI/2;m.position.y=.016;deco.add(m)}
const lamps=[];for(const a of sp)for(const r of[11.5,17.5])for(const s of[-2.4,2.4])lamps.push([Math.sin(a)*r+Math.cos(a)*s,-Math.cos(a)*r+Math.sin(a)*s]);
deco.add(inst(new T.CylinderGeometry(.06,.08,3.2,6),L(0x3d3558),lamps.map(([x,z])=>[x,1.6,z,1,1,1])),inst(new T.SphereGeometry(.22,8,6),new T.MeshBasicMaterial({color:0xffe9a0}),lamps.map(([x,z])=>[x,3.3,z,1,1,1])));
const gA=new Float32Array(lamps.length*3);lamps.forEach(([x,z],i)=>{gA[i*3]=x;gA[i*3+1]=3.3;gA[i*3+2]=z});const gG=new T.BufferGeometry();gG.setAttribute('position',new T.BufferAttribute(gA,3));const gM=new T.PointsMaterial({map:glow,color:0xffd37a,size:2.6,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false});deco.add(new T.Points(gG,gM));
const bn=[];for(const a of sp)for(const s of[-2.9,2.9]){const q=Math.sign(s);bn.push([Math.sin(a)*13.5+Math.cos(a)*s,0,-Math.cos(a)*13.5+Math.sin(a)*s,1,1,1,Math.atan2(-Math.cos(a)*q,-Math.sin(a)*q)])}
deco.add(inst(new T.BoxGeometry(1.6,.1,.5).translate(0,.45,0),L(0xb5835a),bn),inst(new T.BoxGeometry(1.6,.5,.08).translate(0,.75,-.22),L(0x9a6c48),bn));
const tp=pts(30,12,60).map(([x,z])=>{const s=.8+RD()*.7;return[x,0,z,s,s,s,RD()*6]});
deco.add(inst(new T.CylinderGeometry(.18,.26,2.4,7).translate(0,1.2,0),L(0x7a5238),tp),inst(new T.SphereGeometry(1.7,10,8).translate(0,3.5,0),L(0xffffff),tp,['#3f9d5a','#4fb36a','#2f8a52']),inst(new T.SphereGeometry(1.2,10,8).translate(0,4.8,0),L(0xffffff),tp,['#5cbf6f','#4fb36a']));
deco.add(inst(new T.SphereGeometry(.8,8,6).translate(0,.4,0),L(0xffffff),pts(55,10,56).map(([x,z])=>[x,0,z,1+RD()*.7,.7+RD()*.5,1+RD()*.7,0]),['#5cbf6f','#49a85d','#74cf7c','#3f9d5a']));
const hl=[];for(let i=0;i<18;i++){const a=i/18*PI*2+RD()*.2,r=98+RD()*10,s=16+RD()*16;hl.push([Math.sin(a)*r,-1.5,-Math.cos(a)*r,s,6+RD()*9,s*1.1,0])}
deco.add(inst(new T.SphereGeometry(1,12,8),L(0xffffff),hl,['#5fae86','#4f9a7a','#6fc29a','#7bc29a']));
const uS={uTop:{value:new T.Color()},uBot:{value:new T.Color()}},dome=new T.Mesh(new T.SphereGeometry(150,24,16),new T.ShaderMaterial({uniforms:uS,side:T.BackSide,depthWrite:false,vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 uTop,uBot;varying float h;void main(){gl_FragColor=vec4(mix(uBot,uTop,smoothstep(-.05,.6,h)),1.);}'}));dome.renderOrder=-10;skyG.add(dome);
const spr=(c,sc)=>{const s=new T.Sprite(new T.SpriteMaterial({map:glow,color:c,fog:false,depthWrite:false,transparent:true,blending:T.AdditiveBlending}));s.scale.set(sc,sc,1);skyG.add(s);return s},sun=spr(0xfff2b0,42),moon=spr(0xdde6ff,24);
const cl=[];for(let i=0;i<9;i++){const s=new T.Sprite(new T.SpriteMaterial({map:cloudT,transparent:true,depthWrite:false,fog:false,opacity:.9}));s.scale.set(46,23,1);s.userData={a:RD()*PI*2,y:34+RD()*26};skyG.add(s);cl.push(s)}
const sA=new Float32Array(780);for(let i=0;i<260;i++){const a=RD()*PI*2,e=RD()*1.3+.1,r=140;sA[i*3]=Math.cos(a)*Math.cos(e)*r;sA[i*3+1]=Math.sin(e)*r;sA[i*3+2]=Math.sin(a)*Math.cos(e)*r}const sG=new T.BufferGeometry();sG.setAttribute('position',new T.BufferAttribute(sA,3));const stars=new T.Points(sG,new T.PointsMaterial({size:2,sizeAttenuation:false,color:0xffffff,transparent:true,opacity:0,fog:false,depthWrite:false}));skyG.add(stars);
const SK=[[0,'#0b0d2e','#1c1b4d'],[5.5,'#0b0d2e','#1c1b4d'],[6.5,'#6a7fd6','#ffb38a'],[8,'#4a90e2','#bfe6ff'],[16.5,'#4a90e2','#bfe6ff'],[18,'#5c6bc0','#ff9a76'],[19.5,'#0b0d2e','#1c1b4d'],[24,'#0b0d2e','#1c1b4d']];
function skyAt(h){for(let i=1;i<SK.length;i++)if(h<=SK[i][0]){const a=SK[i-1],b=SK[i],f=(h-a[0])/(b[0]-a[0]);return[new T.Color(a[1]).lerp(new T.Color(b[1]),f),new T.Color(a[2]).lerp(new T.Color(b[2]),f)]}return[new T.Color(SK[0][1]),new T.Color(SK[0][2])]}
const fog=new T.Fog(0xbfe6ff,55,155),NPT=140,pp=[];
const pg=new T.PlaneGeometry(.12,.19,2,4),pa=pg.attributes.position;for(let i=0;i<pa.count;i++){const x=pa.getX(i),y=pa.getY(i);pa.setZ(i,x*x*5+y*y*1.2);pa.setX(i,x*(1-.5*(y/.095)**2))}pg.computeVertexNormals();
const pim=new T.InstancedMesh(pg,new T.MeshLambertMaterial({map:petalT,side:T.DoubleSide,alphaTest:.4}),NPT),PC=['#ff3b30','#ff5a3c','#e02437','#ff7a59','#ff8fb1'];pim.frustumCulled=false;
for(let i=0;i<NPT;i++){pim.setColorAt(i,new T.Color(PC[i%5]));pp.push({x:RD()*28-14,y:RD()*9,z:RD()*28-14,vy:.45+RD()*.55,ph:RD()*9,w:[1+RD()*3,1+RD()*3,1+RD()*3],r:[RD()*6,RD()*6,RD()*6],rest:0,s:.8+RD()*.6})}pim.instanceColor.needsUpdate=true;
let init=false,last=performance.now(),lsk=0,night=0,dead=false;
function tick(s,c){const ar=!$('cam').hidden,now=performance.now(),dt=Math.min(.05,(now-last)/1000),t=now/1000;last=now;
if(!init){init=true;s.add(deco,skyG,pim)}
deco.visible=skyG.visible=pim.visible=!ar;s.fog=ar?null:fog;
const op=s.children.find(o=>o.isPoints);if(op)s.remove(op);
if(ar)return;
skyG.position.copy(c.position);
if(now-lsk>1000){lsk=now;const d=new Date(),h=d.getHours()+d.getMinutes()/60,[tp2,bt]=skyAt(h);uS.uTop.value.copy(tp2);uS.uBot.value.copy(bt);fog.color.copy(bt);night=Math.min(1,Math.max(0,(.45-(bt.r+bt.g+bt.b)/3)*3));stars.material.opacity=night;gM.opacity=night*.9;
const a=(h-6)/12*PI;sun.position.set(-Math.cos(a)*110,Math.sin(a)*95,-60);moon.position.set(Math.cos(a)*110,-Math.sin(a)*95,-60);sun.visible=sun.position.y>-8;moon.visible=moon.position.y>-8;for(const q of cl)q.material.color.set(0xffffff).lerp(bt,night*.7+.1)}
for(const q of cl){q.userData.a+=dt*.004;const a=q.userData.a;q.position.set(Math.sin(a)*105,q.userData.y,-Math.cos(a)*105)}
const cx=c.position.x,cz=c.position.z;
for(let i=0;i<NPT;i++){const p=pp[i];if(p.rest>0){p.rest-=dt;if(p.rest<=0){p.y=8+RD()*2;p.x=cx+RD()*28-14;p.z=cz+RD()*28-14}}else{p.y-=p.vy*dt;p.x+=(Math.sin(t*.7+p.ph)*.6+.3)*dt;p.z+=Math.cos(t*.5+p.ph)*.3*dt;p.r[0]+=p.w[0]*dt;p.r[1]+=p.w[1]*dt;p.r[2]+=p.w[2]*dt;if(p.y<=.03){p.y=.03;p.rest=5+RD()*8}}
if(p.x-cx>14)p.x-=28;else if(p.x-cx<-14)p.x+=28;if(p.z-cz>14)p.z-=28;else if(p.z-cz<-14)p.z+=28;
Eu.set(p.rest>0?-PI/2:p.r[0],p.r[1],p.rest>0?0:p.r[2]);Qt.setFromEuler(Eu);M4.compose(V3.set(p.x,p.y,p.z),Qt,Vs.setScalar(p.s));pim.setMatrixAt(i,M4)}
pim.instanceMatrix.needsUpdate=true}
const WR=T.WebGLRenderer;T.WebGLRenderer=function(...a){const r=new WR(...a),f=r.render;r.render=function(s,c){if(!dead)try{tick(s,c)}catch(e){dead=true;console.error(e)}return f.call(this,s,c)};return r};T.WebGLRenderer.prototype=WR.prototype;
