import {get,put} from '@vercel/blob';
const str=(s,n)=>String(s??'').trim().slice(0,n);
const int=(v,m)=>Number.isInteger(v)&&v>=0&&v<=m?v:0;
const num=(v,m)=>Number.isFinite(v)&&Math.abs(v)<=m?v:null;
const bad=(s=400)=>Response.json({error:s},{status:s});
const isAdmin=req=>!!process.env.ADMIN_KEY&&req.headers.get('x-admin-key')===process.env.ADMIN_KEY;
const MAPS=['replies','likes','reports','own'],DAY=864e5,sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function load(){
 const r=await get('wall.json',{access:'private',useCache:false});
 const d={v:0,people:[],replies:{},likes:{},reports:{},rl:{},own:{},...(r?await new Response(r.stream).json():{})},now=Date.now();
 for(const k in d.likes)if(!Array.isArray(d.likes[k]))d.likes[k]=[];
 for(const p of d.people)if(!p.t)p.t=now;
 d.people=d.people.filter(p=>d.own[p.id]&&(p.pin||now-p.t<DAY));
 const ids=new Set(d.people.map(p=>p.id));
 for(const m of MAPS)for(const k in d[m])if(k.length>2&&!ids.has(k))delete d[m][k];
 return{d,etag:r?.blob.etag}
}
function pub(d){
 const people=d.people.filter(p=>(d.reports[p.id]||[]).length<3),ids=new Set(people.map(p=>p.id)),likes={},replies={};
 for(const k in d.likes)likes[k]=d.likes[k].length;
 for(const k in d.replies)if(ids.has(k)||k.length<3)replies[k]=d.replies[k];
 return{v:d.v,people,replies,likes}
}
function fields(b){
 const q=b.lk&&typeof b.lk==='object'?b.lk:null,lat=num(b.lat,90),lon=num(b.lon,180);
 return{name:str(b.name,8)||'訪客',msg:str(b.msg,18)||'嗨！',hair:int(b.hair,2),hc:int(b.hc,0xffffff),cloth:int(b.cloth,0xffffff),acc:int(b.acc,3),x:num(b.x,60)??0,z:num(b.z,60)??-4,...(q&&{lk:{h:int(q.h,3),hc:int(q.hc,0xffffff),s:int(q.s,2),cl:int(q.cl,0xffffff),a:int(q.a,7)}}),...(lat!==null&&lon!==null&&{lat,lon})}
}
function update(p,b){
 const f=fields(b);
 if(b.name!==undefined)p.name=f.name;
 if(b.msg!==undefined)p.msg=f.msg;
 if(b.lk&&f.lk)Object.assign(p,{lk:f.lk,hair:f.hair,hc:f.hc,cloth:f.cloth,acc:f.acc});
 if(b.x!==undefined&&b.z!==undefined){p.x=f.x;p.z=f.z;delete p.lat;delete p.lon;if('lat' in f){p.lat=f.lat;p.lon=f.lon}}
}
export async function GET(req){
 const{d}=await load();
 if(new URL(req.url).searchParams.has('admin'))return isAdmin(req)?Response.json(d,{headers:{'cache-control':'no-store'}}):bad(401);
 return Response.json(pub(d),{headers:{'cache-control':'public, max-age=0, s-maxage=10'}})
}
export async function POST(req){
 let b;try{b=await req.json()}catch{return bad()}
 const adm=b?.type==='admin';if(adm&&!isAdmin(req))return bad(401);
 const cid=str(b?.cid,40);if(!adm&&!cid)return bad();
 for(let i=0;i<6;i++){
  if(i)await sleep([0,150,300,600,1000,1500][i]);
  const{d,etag}=await load(),now=Date.now(),id=b.id;
  if(adm){
   if(b.op==='delPerson'){d.people=d.people.filter(p=>p.id!==id);for(const m of MAPS)delete d[m][id]}
   else if(b.op==='delReply'&&d.replies[id])d.replies[id].splice(int(b.i,99),1);
   else if(b.op==='dismiss')delete d.reports[id];
   else return bad();
  }else{
   if(now-(d.rl[cid]||0)<3000)return bad(429);
   d.rl[cid]=now;for(const k in d.rl)if(now-d.rl[k]>36e5)delete d.rl[k];
   if(b.type==='avatar'){
    const nid=crypto.randomUUID();d.people.push({id:nid,t:now,...fields(b)});d.own[nid]=cid;
    for(const o of d.people.splice(0,Math.max(0,d.people.length-60)))for(const m of MAPS)delete d[m][o.id];
   }else if(b.type==='editMine'||b.type==='delMine'){
    const p=d.people.find(q=>q.id===id);if(!p||d.own[id]!==cid)return bad(403);
    if(b.type==='delMine'){d.people=d.people.filter(q=>q.id!==id);for(const m of MAPS)delete d[m][id]}
    else{update(p,b);if(b.msg!==undefined||b.renew)p.t=now;
     if(b.pin===true){if(!p.pin&&d.people.filter(q=>q.pin&&d.own[q.id]===cid).length>=3)return bad(409);p.pin=true}else if(b.pin===false)delete p.pin}
   }else{
    if(!d.people.some(p=>p.id===id)&&!['d0','d1','d2'].includes(id))return bad();
    if(b.type==='reply'&&str(b.text,30))d.replies[id]=[...(d.replies[id]||[]),str(b.text,30)].slice(-20);
    else if(b.type==='like'){const l=d.likes[id]||(d.likes[id]=[]);if(!l.includes(cid))l.push(cid)}
    else if(b.type==='report'){const r=d.reports[id]||(d.reports[id]=[]);if(!r.includes(cid))r.push(cid)}
    else return bad();
   }
  }
  d.v++;
  try{await put('wall.json',JSON.stringify(d),{access:'private',contentType:'application/json',allowOverwrite:!!etag,...(etag&&{ifMatch:etag})});return Response.json(adm?d:pub(d))}
  catch(e){if(e.name!=='BlobPreconditionFailedError')throw e}
 }
 return bad(409);
}
