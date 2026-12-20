const T=THREE,PI=Math.PI,$=i=>document.getElementById(i),E=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e};
const css=document.createElement('style');css.textContent='#rad{left:auto!important;bottom:auto!important;right:10px!important}';document.head.append(css);
const MY=new Set();try{for(const i of JSON.parse(localStorage.mine||'[]'))MY.add(i)}catch(e){}
const keep=()=>{try{localStorage.mine=JSON.stringify([...MY])}catch(e){}};
const tip=t=>{const e=E('div',t,'gt'),g=$('g');if(g){g.append(e);setTimeout(()=>e.remove(),2600)}};
const bc=document.createElement('canvas');bc.width=64;bc.height=96;{const x=bc.getContext('2d');x.beginPath();x.moveTo(32,92);x.bezierCurveTo(6,56,4,40,4,30);x.arc(32,30,28,PI,0);x.bezierCurveTo(60,40,58,56,32,92);x.fillStyle='#4285f4';x.fill();x.lineWidth=4;x.strokeStyle='rgba(0,0,0,.35)';x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(32,30,10,0,7);x.fill()}const BLUE=new T.CanvasTexture(bc);
const OF=window.fetch;window.fetch=async function(u,o){const r=await OF.apply(window,arguments);try{if(o&&o.method=='POST'&&String(u).includes('/api/wall')&&r.ok){const b=JSON.parse(o.body);if(b.type=='avatar'){const w=await r.clone().json(),p=w.people.find(q=>q.x===b.x&&q.z===b.z);if(p){MY.add(p.id);keep()}if(window.__lg)window.__lg.apply(w)}}}catch(e){}return r};
let S,C,mv=null,dead=false,pd=null;
function mineTick(s,c){S=s;C=c;for(const o of s.children){const u=o.userData;if(u.id){if(u.pn&&!u.nb){u.nb=1;for(const k of o.children.slice())if(k.isMesh&&k.geometry.parameters&&k.geometry.parameters.height===14)o.remove(k)}
if(u.pn&&!u.blue&&MY.has(u.id)){u.blue=1;u.pn.material.map=BLUE;u.pn.material.needsUpdate=true}}
else if(!u.nb&&o.getObjectByName&&o.getObjectByName('ring')){u.nb=1;for(const k of o.children.slice())if(k.isMesh&&k.geometry.parameters&&k.geometry.parameters.height===9)o.remove(k)}}}
function sure(t,f){const b=E('button',t,'gb');let a=0;b.onclick=()=>{if(a)return f();a=1;b.textContent='再按一次確認';setTimeout(()=>{a=0;b.textContent=t},3000)};return b}
async function act(b,ok){try{const r=await fetch('/api/wall',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({...b,cid:localStorage.cid})});if(r.status==429){tip('操作太快了，請幾秒後再試');return false}if(!r.ok)throw 0;window.__lg.apply(await r.json());tip(ok);$('gp').hidden=true;return true}catch(e){tip('操作失敗，請再試一次');return false}}
function openMine(id){const w=window.__lg.wall(),p=w.people.find(q=>q.id==id);if(!p)return;const g=$('gp');g.hidden=false;g.replaceChildren(E('b','我的分身（藍色圖釘）'));
const n=E('input'),m=E('input');n.value=p.name;n.maxLength=8;m.value=p.msg;m.maxLength=18;
g.append(n,m,E('div','❤ '+(w.likes[id]||0)+'　回覆：'+((w.replies[id]||[]).join('、')||'尚無')));
const r=E('div','','r'),sv=E('button','儲存留言','gb m'),lk=E('button','套用目前造型','gb'),mb=E('button','移動位置','gb'),cl=E('button','關閉','gb');
sv.onclick=()=>act({type:'editMine',id,name:n.value,msg:m.value},'已更新留言');
lk.onclick=()=>{let L={};try{L=JSON.parse(localStorage.game).look||{}}catch(e){}act({type:'editMine',id,lk:L,hair:Math.min(L.h|0,2),hc:L.hc,cloth:L.cl,acc:({1:1,4:2,6:3})[L.a]||0},'已換成目前造型')};
mb.onclick=()=>{mv=id;g.hidden=true;tip('點地面選擇新位置')};cl.onclick=()=>g.hidden=true;
const dl=sure('刪除分身',async()=>{if(await act({type:'delMine',id},'已刪除分身')){MY.delete(id);keep()}});
r.append(sv,lk);if($('cam').hidden)r.append(mb);if(window.__xb)r.append(...window.__xb(id,p,act));r.append(dl,cl);g.append(r)}
addEventListener('pointerdown',e=>pd=[e.clientX,e.clientY],true);
addEventListener('pointerup',e=>{if(!S||!pd||e.target!==document.body.firstElementChild||!$('editor').hidden||Math.hypot(e.clientX-pd[0],e.clientY-pd[1])>8)return;
const ry=new T.Raycaster();ry.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},C);const stop=()=>{e.stopImmediatePropagation();e.target.dispatchEvent(new PointerEvent('pointercancel',{bubbles:true}))};
if(mv){const pt=new T.Vector3();if(ry.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),pt)){const k=Math.min(1,55/Math.max(1e-6,Math.hypot(pt.x,pt.z))),id=mv;mv=null;stop();act({type:'editMine',id,x:pt.x*k,z:pt.z*k},'已移動分身')}return}
const hit=ry.intersectObjects(S.children.filter(o=>o.userData.id),true)[0];if(!hit)return;let o=hit.object;while(!o.userData.id)o=o.parent;if(MY.has(o.userData.id)&&window.__lg){stop();openMine(o.userData.id)}},true);
const WR=T.WebGLRenderer;T.WebGLRenderer=function(...a){const r=new WR(...a),f=r.render;r.render=function(s,c){if(!dead)try{mineTick(s,c)}catch(e){dead=true;console.error(e)}return f.call(this,s,c)};return r};T.WebGLRenderer.prototype=WR.prototype;
