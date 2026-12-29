// Katha Beasts layer — animated 3D egg + beasts (additive).
// Rohan feedback 2026-12-29: beasts must NOT be still images and the
// "shell" must be a visible EGG. This builds real three.js models in
// the monsters-v3 style (angular, faceted, glowing eyes, crystal
// spines, teeth) with animated legs/head/jaw/tail/ears/wings, plus a
// cracked egg prop that is held, placed, shakes, glows and hatches.
import * as T from 'three'

const M=(c,r=.85,x={})=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:.1,flatShading:true,...x})
const E=(c,i=2)=>new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:i,roughness:.3,flatShading:true})
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647}
function furTex(base,streak){const cv=document.createElement('canvas');cv.width=cv.height=256;const x=cv.getContext('2d')
  x.fillStyle=base;x.fillRect(0,0,256,256)
  for(let i=0;i<5200;i++){x.strokeStyle=streak;x.globalAlpha=.1+rnd()*.3;x.lineWidth=1+rnd()*1.6
    const px=rnd()*256,py=rnd()*256,l=7+rnd()*18;x.beginPath();x.moveTo(px,py);x.lineTo(px+(rnd()-.5)*5,py+l);x.stroke()}
  x.globalAlpha=.5;x.strokeStyle='rgba(255,235,220,.8)';x.lineWidth=1.4
  for(let i=0;i<5;i++){const px=rnd()*256,py=rnd()*256;x.beginPath();x.moveTo(px,py);x.lineTo(px+18+rnd()*30,py+10+rnd()*18);x.stroke()}
  const t=new T.CanvasTexture(cv);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2,2);t.colorSpace=T.SRGBColorSpace;return t}
function ell(p,mat,x,y,z,sx,sy,sz,rz=0,rx=0,ry=0){const m=new T.Mesh(new T.SphereGeometry(1,8,6),mat)
  m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.set(rx,ry,rz);m.castShadow=m.receiveShadow=true;p.add(m);return m}
function cone(p,mat,x,y,z,r,h,rz=0,rx=0,seg=5){const m=new T.Mesh(new T.ConeGeometry(r,h,seg),mat)
  m.position.set(x,y,z);m.rotation.z=rz;m.rotation.x=rx;m.castShadow=true;p.add(m);return m}
function blade(p,mat,x,y,z,len,wid,rz=0,rx=0){const m=cone(p,mat,x,y,z,wid,len,rz,rx,4);m.scale.z=.34;return m}
function box(p,mat,x,y,z,sx,sy,sz,rz=0){const m=new T.Mesh(new T.BoxGeometry(sx,sy,sz),mat)
  m.position.set(x,y,z);m.rotation.z=rz;m.castShadow=m.receiveShadow=true;p.add(m);return m}
function wedge(p,mat,x,y,z,len,wid,hei,rz=0){const m=new T.Mesh(new T.ConeGeometry(1,1,4),mat)
  m.position.set(x,y,z);m.scale.set(wid,len,hei);m.rotation.set(0,Math.PI/4,-Math.PI/2+rz);m.castShadow=true;p.add(m);return m}
function tube(p,mat,pts,r){const c=new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q)))
  const m=new T.Mesh(new T.TubeGeometry(c,10,r,5),mat);m.castShadow=true;p.add(m);return m}
function shard(p,mat,x,y,z,h,r=.13,rz=-.5){const m=new T.Mesh(new T.OctahedronGeometry(1,0),mat)
  m.position.set(x,y,z);m.scale.set(r,h,r*.62);m.rotation.z=rz;m.castShadow=true;p.add(m);return m}
function eye(p,x,y,z,s,glow){ell(p,M(0x0a0a10,.4),x,y,z,s*1.3,s,s*.5)
  ell(p,E(glow,2.8),x+s*.15,y,z+s*.4,s*.8,s*.75,s*.32)
  ell(p,M(0x000000,.2),x+s*.3,y,z+s*.66,s*.17,s*.58,s*.14)
  ell(p,E(0xffffff,2.4),x+s*.45,y+s*.32,z+s*.7,s*.13,s*.13,s*.07)}

/* ---------------- animated beast (monsters v3 style) ----------------
   Local space: faces +x, feet on y=0, body centre ~y=1.5.
   Parts kept for animation: legs[], head, jaw, tails[], ears[], wings[] */
function beast(o){
  const g=new T.Group()
  const fur=M(0xffffff,.92,{map:furTex(o.base,o.streak)}),dark=M(o.dark,.92),glow=o.glow
  const claw=M(0xe8e2d2,.3),tooth=M(0xd9c9a8,.38)
  const body=new T.Group();g.add(body)
  ell(body,fur,0,1.5,0,1.6,.82,.66);ell(body,fur,.95,1.62,0,.85,.88,.7)
  ell(body,dark,.5,1.06,0,1.2,.55,.55);ell(body,fur,-1.15,1.58,0,.8,.85,.68)
  ell(body,fur,1.5,1.85,0,.6,.62,.55,-.3)
  for(let i=0;i<5;i++)for(const sd of[1,-1])blade(body,dark,.75-i*.42,1.62,sd*.66,.78,.2,2.45,sd*.8)
  // spike coat
  seed=o.seed||11
  for(let i=0;i<70;i++){const px=(rnd()*2-1)*1.55,py=1.55+Math.sin(rnd()*2.6)*.8,pz=(rnd()>.5?1:-1)*rnd()*.6
    if(py<1.25)continue;blade(body,i%3?dark:fur,px,py,pz,.4+rnd()*.3,.1,2.25+rnd()*.5,pz>0?.55:-.55)}
  // crystal spine
  for(let i=0;i<5;i++){const x=-1.45+i*.66;shard(body,E(glow,1.9),x,2.52-Math.abs(i-2)*.07,0,.95-Math.abs(i-2)*.1,.15,-.55)
    shard(body,E(glow,1.3),x-.16,2.3,.22,.5,.1,-.95);shard(body,E(glow,1.3),x-.16,2.3,-.22,.5,.1,-.95)}
  // legs (pivot at hip/shoulder so they can stride)
  const legs=[]
  for(const [lx,lz] of [[1.05,.42],[1.05,-.42],[-1.25,.45],[-1.25,-.45]]){
    const leg=new T.Group();leg.position.set(lx,1.42,lz);g.add(leg);legs.push(leg)
    ell(leg,fur,0,-.35,0,.36,.6,.3,-.15);ell(leg,fur,.12,-.85,0,.25,.42,.23,.35)
    ell(leg,dark,.02,-1.18,0,.19,.28,.19,-.5);ell(leg,dark,.2,-1.34,0,.34,.11,.36)
    for(let i=-1;i<=1;i++){ell(leg,dark,.42,-1.34,i*.24,.15,.09,.13)
      cone(leg,claw,.62,-1.34,i*.24,.05,.38,1.95,0,4);cone(leg,claw,.78,-1.42,i*.24,.035,.24,2.6,0,4)}
    for(let i=0;i<3;i++)blade(leg,dark,-.24,-.2-i*.3,i%2?.13:-.13,.4,.1,2.5)}
  // head (pivot at neck)
  const head=new T.Group();head.position.set(1.75,1.95,0);g.add(head)
  ell(head,fur,.3,.05,0,.62,.55,.5,-.08);ell(head,dark,0,.35,0,.5,.38,.46)
  wedge(head,fur,.92,-.1,0,.95,.42,.36,.1);ell(head,dark,1.28,0,0,.15,.12,.18)
  box(head,M(0x30060c,.55),.85,-.42,0,.95,.3,.5,-.32)
  ell(head,M(0xa81f3c,.45),1.02,-.55,0,.42,.09,.2,-.35)
  const jaw=new T.Group();jaw.position.set(.25,-.35,0);head.add(jaw)
  wedge(jaw,dark,.55,-.28,0,.9,.34,.26,-.42)
  for(const sd of[1,-1]){
    cone(head,tooth,1.3,-.45,sd*.24,.07,.44,Math.PI,0,4);cone(head,tooth,.58,-.4,sd*.3,.07,.4,Math.PI,0,4)
    for(let i=0;i<4;i++)cone(head,tooth,.74+i*.16,-.4,sd*.28,.06,.18,Math.PI,0,4)
    cone(jaw,tooth,1.05,-.12,sd*.2,.06,.34,0,0,4)
    const brow=box(head,dark,.64,.4,sd*.36,.58,.15,.24,-.52);brow.rotation.y=sd*.25
    blade(head,dark,.4,.55,sd*.42,.5,.13,-1.0,sd*.4)
    eye(head,.72,.2,sd*.42,.16,glow)
    for(let i=0;i<4;i++)blade(head,dark,.12-i*.17,0-i*.15,sd*(.5+i*.05),.62-i*.1,.14,2.15,sd*.65)
    ell(head,fur,.25,-.45,sd*.4,.34,.3,.22)}
  for(let i=0;i<5;i++)blade(head,E(glow,1.2),.55-i*.26,.65-i*.03,0,.72-i*.08,.16,-.55-i*.14)
  const ears=[]
  for(const sd of[1,-1]){const ear=new T.Group();ear.position.set(-.05,.62,sd*.34);head.add(ear);ears.push(ear)
    if(o.horns){tube(ear,dark,[[0,0,0],[-.55,.5,sd*.2],[-1.15,.55,sd*.28]],.14)
      cone(ear,dark,-1.3,.53,sd*.3,.09,.55,1.45,0,5)}
    else{blade(ear,dark,0,.35,0,.95,.24,-.38,sd*.28);blade(ear,M(o.inner||0x6e2438,.6),.06,.28,sd*.04,.62,.13,-.38,sd*.28)}}
  if(o.secondEyes)for(const sd of[1,-1])eye(head,.35,.72,sd*.5,.1,glow)
  // tails (pivot at base, wag)
  const tails=[]
  const nT=o.tails||1
  for(let i=0;i<nT;i++){const zo=nT===1?0:(i-(nT-1)/2)*.45
    const tail=new T.Group();tail.position.set(-1.85,1.7,zo*.5);g.add(tail);tails.push(tail)
    tube(tail,i%2?dark:fur,[[0,0,0],[-.75,.45,zo*.6],[-1.25,1.15,zo*.8]],.2)
    seed=31+i*7
    for(let k=0;k<16;k++)blade(tail,dark,-.5-rnd()*.7,.35+rnd()*.75,zo*.7+(rnd()-.5)*.4,.45,.1,2.3,(rnd()-.5))
    shard(tail,E(glow,2.2),-1.4,1.5,zo*.85,.75,.18,-.7)
    if(o.flameTails){cone(tail,E(0xff8a2a,2.3),-1.32,1.62,zo*.85,.2,.85,-.25,0,5)
      cone(tail,E(0xffd76a,2.6),-1.3,1.55,zo*.85,.11,.55,-.25,0,5)}}
  // wings (UNKNOWN)
  const wings=[]
  if(o.wings)for(const sd of[1,-1]){const w=new T.Group();w.position.set(-.25,2.25,sd*.6);g.add(w);wings.push(w)
    const sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(-.6,1.7);sh.lineTo(-1.8,2.3);sh.lineTo(-1.4,1.2)
    sh.lineTo(-2.2,.7);sh.lineTo(-1.3,.35);sh.lineTo(-1.7,-.5);sh.lineTo(-.6,-.35);sh.lineTo(0,-.65);sh.closePath()
    const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.035,bevelEnabled:false}),
      M(0x1c1428,.7,{transparent:true,opacity:.96,side:T.DoubleSide,emissive:0x4a0208,emissiveIntensity:.65}))
    m.rotation.y=sd*.52;m.castShadow=true;w.add(m)
    tube(w,dark,[[0,0,0],[-.65,1.65,sd*.85],[-1.8,2.2,sd*1.2]],.06)
    cone(w,claw,-.65,1.85,sd*.88,.075,.5,-.4,0,4)}
  // glowing body cracks
  if(o.cracks){const crack=E(glow,2.6)
    for(const sd of[1,-1])for(let i=0;i<4;i++){const x=1.2-i*.8
      tube(body,crack,[[x,2.35,sd*.68],[x+.35,1.95,sd*.7],[x+.15,1.55,sd*.66]],.03)}}
  // particles + ring + light
  const pos=new Float32Array(180*3);seed=97
  for(let i=0;i<180;i++){const a=rnd()*6.28,r=1+rnd()*2
    pos[i*3]=Math.cos(a)*r;pos[i*3+1]=rnd()*3.8;pos[i*3+2]=Math.sin(a)*r}
  const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pos,3))
  const pts=new T.Points(pg,new T.PointsMaterial({color:glow,size:.055,transparent:true,opacity:.9,
    blending:T.AdditiveBlending,depthWrite:false}));g.add(pts)
  const ring=new T.Mesh(new T.TorusGeometry(2.9,.04,6,44),
    new T.MeshBasicMaterial({color:glow,transparent:true,opacity:.85}))
  ring.rotation.x=Math.PI/2;ring.position.y=.05;g.add(ring)
  const light=new T.PointLight(glow,16,12);light.position.set(2.4,2.6,2.2);g.add(light)
  g.visible=false
  return {g,body,head,jaw,legs,tails,ears,wings,pts,ring,light,glow}
}
function animateBeast(b,t,mode='idle',k=1){
  // mode: idle | walk | roar | bow | emerge ; k = intensity 0..1
  const sp=mode==='walk'?5.2:2.0
  b.body.position.y=Math.sin(t*sp)* (mode==='walk'?.09:.045)*k
  b.body.rotation.z=Math.sin(t*sp*.5)*.02*k
  b.legs.forEach((leg,i)=>{const ph=(i===0||i===3)?0:Math.PI
    leg.rotation.z=mode==='walk'?Math.sin(t*sp+ph)*.55*k:Math.sin(t*1.7+i*1.6)*.05*k})
  const bow=mode==='bow'?k:0,roar=mode==='roar'?k:0
  b.head.rotation.z=-bow*.62+roar*.38+Math.sin(t*1.9)*.06*(1-bow)
  b.head.rotation.y=Math.sin(t*.9)*.22*(1-bow)*(mode==='walk'?.4:1)
  b.head.position.y=1.95-bow*.85+roar*.25+Math.sin(t*sp)*.04*k
  b.jaw.rotation.z=-(roar*(.55+.25*Math.sin(t*9))+.06+.05*Math.sin(t*2.3))
  b.tails.forEach((tail,i)=>{tail.rotation.y=Math.sin(t*(mode==='walk'?4.4:2.6)+i*1.3)*.34*k
    tail.rotation.z=Math.sin(t*3.1+i)*.12*k})
  b.ears.forEach((ear,i)=>{ear.rotation.z=Math.sin(t*2.7+i*2.1)*.1*k-bow*.3})
  b.wings.forEach((w,i)=>{w.rotation.x=(i?1:-1)*(.12+Math.sin(t*2.4)*.3)*k})
  b.pts.rotation.y=t*.35;b.ring.scale.setScalar(1+Math.sin(t*3.4)*.05)
  b.light.intensity=14+Math.sin(t*7)*5*k+roar*22
}

/* ---------------- the EGG ---------------- */
function eggTexture(glowHex){const cv=document.createElement('canvas');cv.width=512;cv.height=512
  const x=cv.getContext('2d');const v=x.createLinearGradient(0,0,0,512)
  v.addColorStop(0,'#f3e7cf');v.addColorStop(.55,'#e4d2ae');v.addColorStop(1,'#c9ab7d')
  x.fillStyle=v;x.fillRect(0,0,512,512);seed=53
  for(let i=0;i<900;i++){x.globalAlpha=.12+rnd()*.3;x.fillStyle=rnd()>.5?'#a97f4e':'#fff6e2'
    x.beginPath();x.ellipse(rnd()*512,rnd()*512,2+rnd()*9,1.5+rnd()*6,rnd()*3,0,7);x.fill()}
  // mud patch
  x.globalAlpha=.55;x.fillStyle='#6e5230'
  x.beginPath();x.ellipse(120,400,95,60,.5,0,7);x.fill()
  x.beginPath();x.ellipse(430,120,60,40,-.4,0,7);x.fill()
  // dark crack lines (the black scar)
  x.globalAlpha=1;x.strokeStyle='#241a10';x.lineCap='round'
  const crack=(pts,w)=>{x.lineWidth=w;x.beginPath();x.moveTo(pts[0][0],pts[0][1])
    for(const p of pts.slice(1))x.lineTo(p[0],p[1]);x.stroke()}
  crack([[256,30],[238,110],[272,185],[244,265],[278,345],[252,430],[262,500]],7)
  crack([[258,185],[330,225],[392,215]],4);crack([[250,300],[175,340],[120,330]],4)
  crack([[266,110],[185,150],[140,140]],3.5);crack([[270,380],[345,415],[400,405]],3.5)
  const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;return t}
function makeEgg(glow=0x35d6ff,plain=false){
  const g=new T.Group()
  const shellMat=new T.MeshStandardMaterial({map:eggTexture(),roughness:.55,metalness:.05,
    emissive:0x1a2c3c,emissiveIntensity:.25})
  if(plain){shellMat.map=null;shellMat.color.set(0xf6e3b8);shellMat.emissive.set(0x6a4a10)}
  // egg body: sphere stretched, narrower at top (lathe profile)
  const pts=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI
    pts.push(new T.Vector2(Math.max(.001,Math.sin(a)*(.82+.18*Math.cos(a))),Math.cos(a)*1.08))}
  const body=new T.Mesh(new T.LatheGeometry(pts,36),shellMat)
  body.castShadow=body.receiveShadow=true;g.add(body)
  // top cap that pops open when hatching
  const capPts=[];for(let i=0;i<=10;i++){const a=i/10*Math.PI*.34
    capPts.push(new T.Vector2(Math.max(.001,Math.sin(a)*(.82+.18*Math.cos(a)))*1.015,Math.cos(a)*1.08))}
  const cap=new T.Group();cap.position.y=.62;g.add(cap)
  const capMesh=new T.Mesh(new T.LatheGeometry(capPts,36),shellMat)
  capMesh.position.y=-.62;capMesh.castShadow=true;cap.add(capMesh)
  // glowing crack line down the front (+z)
  const crackMat=E(glow,1.6)
  const crackPts=[[0,.95,.62],[-.1,.55,.86],[.14,.15,.95],[-.08,-.3,.9],[.1,-.68,.74],[0,-.98,.45]]
  tube(g,crackMat,crackPts,.028)
  tube(g,crackMat,[[.14,.15,.95],[.5,.32,.78],[.78,.28,.5]],.018)
  tube(g,crackMat,[[-.08,-.3,.9],[-.48,-.48,.76],[-.72,-.44,.5]],.018)
  // inner glow core (seen when cap opens)
  const core=new T.Mesh(new T.SphereGeometry(.62,20,14),
    new T.MeshBasicMaterial({color:glow,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}))
  core.position.y=.25;g.add(core)
  const light=new T.PointLight(glow,0,14);light.position.set(0,.6,1.6);g.add(light)
  // shell fragments that burst out on hatch
  const frags=[]
  for(let i=0;i<14;i++){const f=new T.Mesh(new T.ConeGeometry(.13,.34,4),shellMat)
    f.castShadow=true;f.visible=false;g.add(f);frags.push(f)}
  // nest ring of straw/rocks so a placed egg reads clearly
  const nest=new T.Group();nest.position.y=-1.02;g.add(nest)
  for(let i=0;i<16;i++){const a=i/16*6.283
    const s=box(nest,M(i%2?0x8a6a34:0x6e5230,.95),Math.cos(a)*.95,.05,Math.sin(a)*.95,.5,.09,.12)
    s.rotation.y=-a+.4}
  const ring=new T.Mesh(new T.TorusGeometry(1.25,.035,6,40),
    new T.MeshBasicMaterial({color:glow,transparent:true,opacity:.7}))
  ring.rotation.x=Math.PI/2;ring.position.y=-1.0;g.add(ring)
  g.visible=false
  return {g,body,cap,core,light,crackMat,frags,nest,ring,shellMat}
}
function animateEgg(e,t,stage,u){
  // stage: held | placed | shake | glow | hatch | done
  const shake=stage==='shake'?.06:stage==='glow'?.1:stage==='hatch'?.14:stage==='placed'?.012:.02
  e.g.rotation.z=Math.sin(t*13)*shake+Math.sin(t*1.8)*.03
  e.g.rotation.y=Math.sin(t*.8)*.14
  const pulse=.5+.5*Math.sin(t*(stage==='glow'||stage==='hatch'?9:3.2))
  e.crackMat.emissiveIntensity=stage==='held'?.9+pulse*.7:stage==='placed'?1.2+pulse:2.2+pulse*2.6
  e.light.intensity=stage==='glow'?26+pulse*30:stage==='hatch'?60:stage==='shake'?10+pulse*10:4+pulse*4
  const open=stage==='hatch'?Math.min(1,u*1.6):stage==='done'?1:0
  e.cap.rotation.z=open*1.15;e.cap.position.x=open*.85;e.cap.position.y=.62+open*.55
  e.core.material.opacity=open*(stage==='done'?.22:.55);e.core.scale.setScalar(.55+open*.55+pulse*.08)
  e.frags.forEach((f,i)=>{f.visible=open>0&&open<1
    if(!f.visible)return;const a=i/14*6.283,r=open*1.9
    f.position.set(Math.cos(a)*r,.75+Math.sin(open*Math.PI)*1.15-open*.9,Math.sin(a)*r)
    f.rotation.set(t*7+i,t*5+i*2,i)})
  e.ring.scale.setScalar(1+Math.sin(t*3.6)*.06)
  e.nest.visible=stage!=='held';e.ring.visible=stage!=='held'
}

/* ---------------- layer ---------------- */
export function createBeasts(S,cam){
  const egg=makeEgg(0x35d6ff)                       // Aarav's cracked egg
  const eggGold=makeEgg(0xffb02e,true)              // Ruvan's shining egg
  const eggIce=makeEgg(0x9fe8ff,true)               // Sana's shining egg
  const wolf=beast({base:'#46586e',streak:'#b9d9f2',dark:0x1e2a3c,glow:0x35d6ff,seed:11})
  const fox=beast({base:'#b8521a',streak:'#ffb35e',dark:0x5e2a0c,glow:0xff8a2a,seed:23,
    tails:3,flameTails:true,inner:0x7a2e10,cracks:true})
  const cat=beast({base:'#cfe8f4',streak:'#ffffff',dark:0x7fb6cc,glow:0x9fe8ff,seed:37,inner:0xffb8cc})
  const unknown=beast({base:'#0d0d16',streak:'#332a44',dark:0x171126,glow:0xff2233,seed:41,
    horns:true,wings:true,secondEyes:true,cracks:true})
  for(const b of[egg,eggGold,eggIce])S.add(b.g)
  for(const b of[wolf,fox,cat,unknown])S.add(b.g)
  const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
  const pos=(cast,name,dx=0)=>{const q=cast?.[name];return q?[q.g.position.x+dx,q.g.position.z]:[dx,0]}

  // UNIQUE STORYBOARD (Rohan QA 2026-12-29): staging is driven by LINE
  // INDEX, never text regex. Every beat has its own camera, subject
  // positions and motion path, so no scene repeats or loops.
  // Egg-breaking happens EXACTLY ONCE: line 18 (Aarav's hatch).
  // Sana/Ruvan beasts are revealed already-out beside intact eggs;
  // their eggs never break on screen. After line 18 the shell stays
  // open/static ('done') and is never re-broken.
  // Camera per line: [x,y,z, lookX,lookY,lookZ, fov, dollyX,dollyY]
  const CAM=[
   [-6.5,1.6,10.5,-.5,2.2,0,52, 1.6,.5],   // 0 trash egg foreground low-left
   [ 7.0,4.6,10.0, .4,3.0,0,50,-1.4,-.4],  // 1 Ruvan laughs high-right
   [-5.6,3.8,10.5, 0,3.0,0,48, 1.2,.6],   // 2 pulled-back QA framing
   [ 3.6,5.2,10.0, 0,3.0,0,46,-1.0,-.6],   // 3 pulled-back QA framing
   [-8.2,5.2,12.5, .6,2.8,-1,54, 2.2,-.8], // 4 plaza bangle sale wide-left
   [ 0.5,7.8,15.5, 0,2.6,-2,56,-2.6,-1.2],// 5 academy walk top wide
   [ 5.6,2.0, 7.4, 1.2,3.4,0,46,-1.8,1.0], // 6 Ruvan taunt low-right
   [-3.4,3.0, 9.0, .4,2.0,1,44, .7,.4],   // 7 pulled-back QA framing
   [ 3.8,4.9, 6.0, .6,4.2,0,38,-.7,-.3],   // 8 Aarav face close
   [ .2,10.5, 8.5, .3,1.4,1,46, 0,-1.4],   // 9 pulled-back QA framing
   [-9.5,9.0,17.0, 0,2.4,-2,58, 3.0,-1.5], // 10 ceremony arena wide
   [-7.4,3.4,11.0,-1.6,2.4,1,50, 2.0,.6],  // 11 ice cat left reveal
   [ 7.6,2.6,11.5, 1.8,2.6,1,50,-2.0,.9],  // 12 fire fox right reveal
   [ 5.8,5.2,10.5, 1.2,3.4,0,46,-1.4,-.6],   // 13 pulled-back QA framing
   [-4.8,1.8, 8.8, .6,1.6,1.4,46, 1.5,.7], // 14 kneel place egg low
   [ .8,11.5,13.5, 0,1.2,0,55,-1.8,-2.0],  // 15 silence top wide
   [ 3.6,2.8, 9.0, .7,1.9,1.6,44,-.8,.5],   // 16 pulled-back QA framing
   [-8.8,4.2,13.0, 0,2.6,0,54, 2.6,-.5],   // 17 beasts retreat side wide
   [ 5.2,3.0,10.5, .2,2.8,1,52,-2.2,.8],   // 18 THE hatch (only break)
   [-5.8,1.5,11.0,-.8,3.2,1,50, 1.8,1.1],  // 19 wolf hero low-left
   [ 8.4,6.4,12.0, .4,2.6,0,52,-2.4,-1.0], // 20 guard kneels high-right
   [ 0,6.8,16.5, 0,2.5,0,57, 0,-1.4],      // 21 beasts bow centre wide
   [ 7.4,4.8,10.5, 1.6,3.6,0,46,-1.6,-.4],   // 22 pulled-back QA framing
   [-4.6,5.0,10.0, -.2,3.2,0,46, 1.0,-.7],   // 23 pulled-back QA framing
   [ 1.8,1.7,12.5, 0,4.2,0,52,-.8,2.2],    // 24 legend rise low
   [-10.5,7.6,14.5,0,2.8,-1,56, 3.4,-1.2], // 25 crowd chant orbit-left
   [ 3.4,3.8,13.5, .6,3.4,-3,54,-1.6,.6],  // 26 red eyes forest
   [-6.8,2.4,10.0, 1.2,3.6,-2,48, 2.0,.8], // 27 unknown speaks low-left
   [ 4.6,5.0, 6.4, .4,4.0,0,40,-.9,-.5],   // 28 who are you face close
   [ 0,2.8,15.0, 0,3.4,-1,55, 0,1.0],      // 29 faceoff final wide
  ]
  function apply(shot,t,u,ctx={}){
    if(!window.EGG_STORY)return
    const cast=ctx.cast||{}, li=shot.li??0, k=li===18?ease((t-61.474)/2.05):ease(u) // hatch once, by global time
    for(const b of[egg,eggGold,eggIce,wolf,fox,cat,unknown])b.g.visible=false
    const [lx]=pos(cast,'aarav'),[rx]=pos(cast,'ruvan'),[sx]=pos(cast,'sana')
    const L=(a,b)=>a+(b-a)*k
    const showEgg=(e,x,y,z,stage,s=1)=>{e.g.visible=true;e.g.position.set(x,y,z)
      e.g.scale.setScalar(s);animateEgg(e,t,stage,stage==='hatch'?k:u)}
    const held=(x,y,z,s=.85)=>showEgg(egg,x,y+Math.sin(t*2.2)*.05,z,'held',s)
    const placed=(x,z,stage='placed',s=1.15)=>showEgg(egg,x,1.08*s,z,stage,s)
    const beastAt=(b,x,z,s,mode,ry=-.55,kk=1,y=0)=>{b.g.visible=true
      b.g.position.set(x,y,z);b.g.scale.setScalar(s);b.g.rotation.y=ry;animateBeast(b,t,mode,kk)}
    switch(li){
      case 0: placed(L(-2.6,-1.4),2.6,'placed',1.25); break
      case 1: held(lx+.9,1.7,1.6,.8); break
      case 2: held(L(-.6,.4),2.1,1.8,.9); break
      case 3: placed(.9,2.0,'placed',.95); break
      case 4: held(lx+1.0,2.0,.8,.8); break
      case 5: held(lx+.9,2.1,1.2,.85)
        showEgg(eggGold,rx+1.4,2.2,.6,'held',.8); showEgg(eggIce,sx-1.4,2.2,.6,'held',.8); break
      case 6: held(lx+.7,1.6,2.2,.95); showEgg(eggGold,rx+1.3,2.3,.2,'held',.75); break
      case 7: placed(.5,2.2,'shake',1.3); break
      case 8: placed(1.9,2.6,'placed',.8); break
      case 9: placed(.3,1.9,'glow',1.35); break
      case 10: placed(0,2.2,'placed',1.1)
        showEgg(eggGold,3.4,1.0,.2,'placed',.92); showEgg(eggIce,-3.4,1.0,.2,'placed',.92); break
      case 11: // ice cat revealed already-out, walks in; ice egg intact
        showEgg(eggIce,-3.6,1.0,.4,'placed',.9)
        beastAt(cat,L(-5.2,-2.4),2.2,.95,'walk',-.75); placed(2.6,1.6,'placed',1.0); break
      case 12: // fire fox revealed already-out, roars; gold egg intact
        showEgg(eggGold,3.8,1.0,.4,'placed',.9)
        beastAt(fox,L(5.4,2.8),2.2,1.08,'roar',-.6)
        beastAt(cat,-4.0,.6,.8,'idle',-.8); placed(-1.2,1.8,'placed',1.05); break
      case 13: beastAt(fox,4.2,.4,1.0,'idle',-.7); held(lx+.8,1.8,1.8,.85); break
      case 14: placed(L(.2,1.0),2.4,'placed',1.3)
        beastAt(fox,4.4,-.4,.9,'idle',-.8); beastAt(cat,-4.4,-.4,.75,'idle',-.6); break
      case 15: placed(.6,2.0,'placed',1.2)
        beastAt(fox,L(3.6,4.2),.2,.92,'idle',-.85); beastAt(cat,L(-3.6,-4.2),.2,.76,'idle',-.55); break
      case 16: placed(.7,2.1,'glow',1.45); break
      case 17: placed(.4,2.0,'glow',1.25)
        beastAt(fox,L(3.4,5.2),.4,.95,'walk',.65); beastAt(cat,L(-3.4,-5.2),.4,.78,'walk',-2.2); break
      case 18: // THE ONLY EGG BREAK in the whole video
        placed(.5,2.0,'hatch',1.4)
        beastAt(wolf,L(.5,-1.4),2.0,.45+k*.85,'emerge',-.55); break
      case 19: beastAt(wolf,L(-1.6,-2.4),2.2,1.32,'roar',-.5); placed(2.0,2.4,'done',1.1); break
      case 20: beastAt(wolf,L(-2.6,-.8),1.6,1.22,'walk',-.55); placed(2.6,2.2,'done',1.0); break
      case 21: beastAt(wolf,-.6,2.0,1.28,'idle',-.5)
        beastAt(fox,3.9,.8,.95,'bow',-.85,ease(u*1.6)); beastAt(cat,-4.3,.8,.78,'bow',-.55,ease(u*1.6))
        placed(1.9,2.6,'done',1.05); break
      case 22: beastAt(fox,4.6,-.6,.9,'bow',-.85,.9); beastAt(wolf,-3.4,1.2,1.1,'idle',-.5); break
      case 23: placed(1.6,2.4,'done',.85); break
      case 24: beastAt(wolf,L(-3.0,-2.2),1.8,1.25,'roar',-.5); placed(2.2,2.8,'done',1.0); break
      case 25: beastAt(wolf,L(-3.6,-1.2),2.0,1.18,'walk',-.55)
        beastAt(fox,4.4,.2,.9,'bow',-.85,.8); beastAt(cat,-4.8,0,.74,'bow',-.55,.8); break
      case 26: beastAt(unknown,2.6,L(-8.5,-6.0),2.1,'idle',-.35)
        beastAt(wolf,-2.8,2.4,1.12,'idle',-.45); break
      case 27: beastAt(unknown,L(3.2,1.8),-4.2,2.3,'roar',-.4)
        beastAt(wolf,-3.2,1.8,1.08,'roar',-.45); break
      case 28: beastAt(unknown,3.0,-5.0,2.0,'idle',-.35); placed(2.0,2.6,'done',.8); break
      default: beastAt(unknown,3.4,-3.4,2.35,'roar',-.42)
        beastAt(wolf,-3.4,1.6,1.2,'roar',-.48); placed(.2,3.0,'done',.95)
    }
  }
  return {apply:(shot,t,u,ctx)=>{apply(shot,t,u,ctx)
    if(!window.EGG_STORY||!cam)return
    const c=CAM[Math.min(shot.li??0,CAM.length-1)],k=ease(u)
    cam.fov=c[6];cam.updateProjectionMatrix()
    cam.position.set(c[0]+c[7]*k,c[1]+c[8]*k,c[2]-k*1.1)
    cam.lookAt(c[3],c[4],c[5])} ,egg,wolf,fox,cat,unknown}
}
