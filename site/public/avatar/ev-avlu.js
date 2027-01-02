// Saz evinin avlusu (Burak, 2 Ocak 2027): kapıdan çıkılır. Taş döşeme ve duvarlar, kuyu, çardaklı sedir, dut ağacında salıncak.
// Duvarlar tek yüzlüdür (ev-oda.js gibi). Kımıldamayan parçalar malzemeye göre birleştirilir: telefonda az çizim.
import {AVLU,MEYDAN,KUYU,SALINCAK,AGAC,KAPIX,EN,BOY} from './ev-oda.js?v=9';
/** Bir grubun durağan ağlarını malzeme başına tek ağda toplar (userData.ayri olanlar kalır) */
export function birlestir(T,g){g.updateMatrixWorld(true);const ters=new T.Matrix4().copy(g.matrixWorld).invert(),H=new Map(),sil=[];
  g.traverse(q=>{if(!q.isMesh||q.isInstancedMesh||Array.isArray(q.material))return;for(let p=q;p&&p!==g;p=p.parent)if(p.userData.ayri)return;const k=q.material.uuid+(q.castShadow?1:0)+(q.userData.yer?2:0);if(!H.has(k))H.set(k,{m:q.material,c:q.castShadow,yer:q.userData.yer,L:[]});H.get(k).L.push(q);sil.push(q)});
  for(const q of sil)q.parent.remove(q);
  for(const{m,c,yer,L}of H.values()){let n=0;const G=L.map(q=>{const a=q.geometry.index?q.geometry.toNonIndexed():q.geometry.clone();a.applyMatrix4(new T.Matrix4().multiplyMatrices(ters,q.matrixWorld));n+=a.attributes.position.count;return a});
    const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2);let i=0;for(const a of G){P.set(a.attributes.position.array,i*3);N.set(a.attributes.normal.array,i*3);if(a.attributes.uv)U.set(a.attributes.uv.array,i*2);i+=a.attributes.position.count;a.dispose()}
    const b=new T.BufferGeometry();b.setAttribute('position',new T.BufferAttribute(P,3));b.setAttribute('normal',new T.BufferAttribute(N,3));b.setAttribute('uv',new T.BufferAttribute(U,2));const q=new T.Mesh(b,m);q.castShadow=c;q.receiveShadow=true;if(yer)q.userData.yer=true;g.add(q)}}

export function avluKur({T,dunya,doku,mat,ekle,kutu,torna,yastik,gok,tepe,M}){
  let to=23;const ras=()=>(to=to*16807%2147483647)/2147483647;const av=new T.Group();dunya.add(av);const[X0,Z0,X1,Z1]=AVLU,W=X1-X0,D=Z1-Z0,DH=2.75;
  const sabit=new T.Group();av.add(sabit);const{koyu,ahsap,pirinc,minderM,yasM,yas2,cini}=M;
  // ── Taş ──
  const tasD=(a,b,en,boy,acik)=>doku(512,512,(x,w,h)=>{x.fillStyle=acik;x.fillRect(0,0,w,h);for(let j=0;j<boy;j++){const H=h/boy;let X=-(j%2)*w/en/2;while(X<w){const q=w/en,k=ras();x.fillStyle=`hsl(${a+k*8},${b+k*12}%,${62+k*16}%)`;x.fillRect(X+2,j*H+2,q-4,H-4);for(let n=0;n<22;n++){x.fillStyle=ras()<.5?'rgba(90,60,30,.07)':'rgba(255,250,235,.08)';x.fillRect(X+ras()*q,j*H+ras()*H,3+ras()*14,2+ras()*5)}X+=q}}});
  const yerD=doku(1024,1024,(x,w,h)=>{x.fillStyle='#8d7c66';x.fillRect(0,0,w,h);const n=6,u=w/n;for(let j=0;j<n;j++)for(let i=-1;i<n;i++){const k=ras(),X=i*u+(j%2)*u/2;x.fillStyle=`hsl(${33+k*7},${16+k*10}%,${54+k*12}%)`;x.beginPath();x.roundRect(X+3,j*u+3,u-6,u-6,9);x.fill();for(let q=0;q<30;q++){x.fillStyle=ras()<.5?'rgba(70,50,30,.06)':'rgba(255,245,225,.07)';x.beginPath();x.ellipse(X+ras()*u,j*u+ras()*u,4+ras()*22,2+ras()*9,ras()*3,0,7);x.fill()}}},W/4.4,D/4.4);
  const yerM=mat('#ffffff',{map:yerD,roughness:.9}),dM=mat('#ffffff',{map:tasD(34,26,4,8,'#a58e6e'),roughness:.95}),kara=mat('#3a3836',{roughness:.9});
  const yer=ekle(new T.PlaneGeometry(W,D),yerM,(X0+X1)/2,-.002,(Z0+Z1)/2,av,0,-Math.PI/2);yer.userData.yer=true;yer.castShadow=false;
  {const q=ekle(new T.CircleGeometry(29,40),mat('#6d5f4c',{roughness:1}),0,-.03,(Z0+Z1)/2,av,0,-Math.PI/2);q.castShadow=false}
  // meydanda siyah beyaz taştan göbek
  const gob=ekle(new T.CircleGeometry(2.0,48),mat('#ffffff',{roughness:.85,map:doku(512,512,(x,w)=>{x.fillStyle='#d9c9a8';x.fillRect(0,0,w,w);x.translate(w/2,w/2);for(const[r,c,n]of[[250,'#4b4642',16],[196,'#d9c9a8',16],[150,'#7c3b2a',8],[104,'#d9c9a8',8],[62,'#4b4642',8],[26,'#c99548',8]]){x.fillStyle=c;x.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n,q=i%2?r:r*.78;x.lineTo(Math.cos(a)*q,Math.sin(a)*q)}x.fill()}})}),MEYDAN.x,.006,MEYDAN.z,av,0,-Math.PI/2);gob.userData.yer=true;gob.castShadow=false;
  // ── Çevre duvarları: her biri ayrı grup, kamera arkasına geçince gizlenir ──
  const DV=[[W,(X0+X1)/2,Z1,Math.PI],[D,X0,(Z0+Z1)/2,Math.PI/2],[D,X1,(Z0+Z1)/2,-Math.PI/2]].map(([en,x,z,ry])=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;av.add(g);const q=new T.PlaneGeometry(en,DH),u=q.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*en/2.2,u.getY(i)*DH/2.2);ekle(q,dM,0,DH/2,0,g).castShadow=false;
    for(let i=0;i<Math.round(en/.62);i++)kutu(.58,.1,.3,dM,-en/2+(i+.5)*en/Math.round(en/.62),DH+.04,.02,g).castShadow=false;
    for(let a=-en/2+1.3;a<en/2-.8;a+=2.6){const s=new T.Shape();s.moveTo(-.24,0);s.lineTo(.24,0);s.lineTo(.24,.4);s.quadraticCurveTo(.22,.62,0,.72);s.quadraticCurveTo(-.22,.62,-.24,.4);ekle(new T.ShapeGeometry(s,8),kara,a,1.25,.012,g).castShadow=false;kutu(.6,.05,.1,dM,a,1.23,.05,g).castShadow=false}
    birlestir(T,g);return g});
  // ── Evin yüzü ──
  const cephe=new T.Group();cephe.position.set(0,0,BOY+.1);av.add(cephe);
  {const s=new T.Shape(),H=3.9;s.moveTo(X0,0);s.lineTo(X1,0);s.lineTo(X1,H);s.lineTo(X0,H);const del=(a,b,w,h)=>{const p=new T.Path(),q=w/2;p.moveTo(a-q,b);p.lineTo(a-q,b+h-q);p.absarc(a,b+h-q,q,Math.PI,0,true);p.lineTo(a+q,b);p.closePath();s.holes.push(p)};del(KAPIX,0,1,2.1);del(-1.2,1.02,1.05,1.35);del(-3.4,1.02,1.05,1.35);
    const q=new T.ShapeGeometry(s,16),u=q.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)/2.2,u.getY(i)/2.2);ekle(q,dM,0,0,0,cephe).castShadow=false;
    for(let i=0;i<21;i++)kutu(.6,.14,.34,dM,X0+.31+i*.62,H+.05,.02,cephe).castShadow=false;kutu(W,.1,.2,dM,0,2.95,.06,cephe).castShadow=false;
    for(const x of[-1.2,-3.4]){ekle(new T.PlaneGeometry(1.05,1.35),M.camIsik,x,1.68,-.03,cephe).castShadow=false;kutu(1.25,.08,.2,dM,x,.99,.06,cephe);for(const e of[-.18,.18])kutu(.03,1.3,.03,koyu,x+e,1.66,.0,cephe);for(const y of[1.4,1.8])kutu(1.0,.03,.03,koyu,x,y,.0,cephe)}
    for(const e of[-1,1]){kutu(.16,2.3,.12,dM,KAPIX+e*.58,1.15,.05,cephe);torna([[0,0],[.05,0],[.07,.05],[.07,.17],[.03,.23],[0,.25]],M.fener,KAPIX+e*.95,1.85,.16,cephe).castShadow=false;kutu(.03,.03,.16,koyu,KAPIX+e*.95,2.12,.08,cephe)}
    ekle(new T.PlaneGeometry(1.5,.42),cini,KAPIX,2.52,.02,cephe).castShadow=false;birlestir(T,cephe)}
  // ── Gökyüzü ve tepeler ──
  const gokM=new T.MeshBasicMaterial({side:T.BackSide,depthWrite:false,fog:false}),gokD=[null,null,null];
  const gokCiz=v=>gokD[v]||(gokD[v]=doku(1024,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h*.52);gok[v].forEach((c,i)=>g.addColorStop(i/2,c));x.fillStyle=g;x.fillRect(0,0,w,h);if(v==0){x.fillStyle='#fff';for(let i=0;i<420;i++){x.globalAlpha=.2+ras()*.8;const q=.8+ras()*1.5;x.fillRect(ras()*w,ras()*h*.46,q,q)}x.globalAlpha=1;x.fillStyle='#fdf3d0';x.beginPath();x.arc(300,120,15,0,7);x.fill();x.fillStyle='#0c1a44';x.beginPath();x.arc(293,116,13,0,7);x.fill()}else{x.fillStyle=v==1?'#fff6d6':'#ffe6a6';x.beginPath();x.arc(300,v==1?90:216,v==1?14:22,0,7);x.fill()}
    for(const[k,y,a]of[[0,.47,17],[1,.49,11]]){x.fillStyle=tepe[v][k];x.beginPath();x.moveTo(0,h);for(let i=0;i<=96;i++){const u=i/96*Math.PI*2;x.lineTo(i/96*w,h*y-a*Math.sin(u*5+k*2)-a*.5*Math.sin(u*11+k))}x.lineTo(w,h);x.fill()}}));
  const kubbe=new T.Mesh(new T.SphereGeometry(30,32,16),gokM);kubbe.position.set(0,-.5,(Z0+Z1)/2);kubbe.renderOrder=-5;kubbe.frustumCulled=false;av.add(kubbe);
  // ── Kuyu ──
  {const g=new T.Group();g.position.set(KUYU.x,0,KUYU.z);sabit.add(g);torna([[.4,.02],[.58,.0],[.58,.7],[.62,.7],[.62,.8],[.4,.8],[.4,.02]],dM,0,0,0,g,20);ekle(new T.CircleGeometry(.41,24),kara,0,.35,0,g,0,-Math.PI/2);for(const e of[-1,1])kutu(.09,1.5,.09,koyu,e*.52,1.4,0,g);ekle(new T.CylinderGeometry(.06,.06,1.16,10),ahsap,0,1.7,0,g,0,0,Math.PI/2);for(const e of[-1,1]){const q=kutu(1.4,.04,.62,ahsap,0,2.27,e*.26,g);q.rotation.x=e*.55}
    ekle(new T.CylinderGeometry(.008,.008,.62,5),M.ip,.1,1.38,0,g);torna([[0,0],[.1,0],[.13,.2],[.12,.2],[.09,.01]],ahsap,.1,.87,0,g,14)}
  // ── Sedir ve çardak ──
  {const g=new T.Group();g.position.set(X0+.44,0,BOY+7.25);sabit.add(g);kutu(.84,.2,2.95,dM,0,.1,0,g);yastik(.86,.15,2.95,minderM,0,.285,0,g);for(let i=0;i<5;i++)yastik(.17,.42,.54,i%2?yas2:yasM,-.33,.56,-1.18+i*.59,g,0,0,.16);
    for(const z of[-1.75,1.75])for(const x of[-.3,1.9])kutu(.09,2.35,.09,koyu,x,1.17,z,g);for(const z of[-1.75,1.75])kutu(2.6,.09,.07,koyu,.8,2.36,z,g);for(let i=0;i<7;i++)kutu(.06,.06,3.9,ahsap,-.35+i*.4,2.44,0,g)}
  const yapG=new T.PlaneGeometry(.2,.2,2,2);{const p=yapG.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,-.05*(Math.abs(p.getX(i))+Math.abs(p.getY(i))))}
  const yapD=doku(64,64,x=>{x.clearRect(0,0,64,64);x.fillStyle='#fff';x.beginPath();for(let i=0;i<40;i++){const a=i/40*Math.PI*2,r=24+6*Math.cos(a*5)+(i%2)*2;x.lineTo(32+r*Math.cos(a),32+r*Math.sin(a))}x.fill();x.strokeStyle='#0003';x.lineWidth=2;for(let i=0;i<5;i++){x.beginPath();x.moveTo(32,32);x.lineTo(32+24*Math.cos(i*1.257),32+24*Math.sin(i*1.257));x.stroke()}});
  const yapM=new T.MeshStandardMaterial({map:yapD,alphaTest:.5,side:T.DoubleSide,roughness:.8,envMapIntensity:.4});
  const yaprak=(n,f,a,b)=>{const q=new T.InstancedMesh(yapG,yapM,n),m=new T.Matrix4(),e=new T.Euler(),s=new T.Vector3(),k=new T.Quaternion(),c=new T.Color(),c0=new T.Color(a),c1=new T.Color(b);for(let i=0;i<n;i++){const[x,y,z,o]=f(i);e.set(-1.2+ras()*1.6,ras()*6,ras()*1.2);m.compose(new T.Vector3(x,y,z),k.setFromEuler(e),s.setScalar((o||1)*(.75+ras()*.6)));q.setMatrixAt(i,m);q.setColorAt(i,c.copy(c0).lerp(c1,ras()))}q.castShadow=true;q.receiveShadow=true;av.add(q);return q};
  const cardak=yaprak(330,()=>[X0+.1+ras()*2.7,2.5+ras()*.12-(ras()<.14?ras()*.5:0),BOY+5.35+ras()*3.8],'#4f8a35','#8fb54a');
  // salkımlar
  {const G=new T.IcosahedronGeometry(.028,0),uz=mat('#5a2a5e',{roughness:.35}),L=[];for(let i=0;i<9;i++){const x=X0+.5+ras()*2,z=BOY+5.7+ras()*3.1;for(let k=0;k<20;k++){const y=k/20,r=.06*(1-y*.8);L.push([x+(ras()-.5)*2*r,2.4-y*.24,z+(ras()-.5)*2*r])}}const q=new T.InstancedMesh(G,uz,L.length),m=new T.Matrix4();L.forEach((a,i)=>q.setMatrixAt(i,m.setPosition(...a)));av.add(q)}
  // ── Dut ağacı ve salıncak ──
  const gvM=mat('#6b4e36',{roughness:1}),dal=(a,b,r0,r1)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),v=B.clone().sub(A),q=ekle(new T.CylinderGeometry(r1,r0,v.length(),9),gvM,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,sabit);q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())};
  const ax=AGAC.x,az=AGAC.z,sy=2.92;dal([ax,0,az],[ax+.06,1.5,az-.05],.26,.19);dal([ax+.06,1.45,az-.05],[ax,sy,az-.7],.17,.12);dal([ax,sy-.02,az-.6],[ax,sy+.05,SALINCAK.z-.75],.115,.06);dal([ax+.06,1.45,az-.05],[ax+.9,3.1,az+.35],.15,.07);dal([ax+.05,1.5,az],[ax-.8,3.2,az+.5],.14,.06);dal([ax,2.7,az-.4],[ax+.3,3.9,az-.3],.1,.04);
  const tac=yaprak(620,i=>{const[x,y,z,r]=[[ax,3.75,az-.5,1.15],[ax+.95,3.35,az+.3,.85],[ax-.85,3.45,az+.45,.85],[ax+.15,3.5,SALINCAK.z-.2,.8],[ax+.1,4.35,az-.1,.8]][i%5],a=ras()*6.28,u=Math.acos(2*ras()-1),q=r*(.6+.4*Math.cbrt(ras()));return[x+q*Math.sin(u)*Math.cos(a),y+q*.62*Math.cos(u),z+q*Math.sin(u)*Math.sin(a),1.7]},'#3f7a30','#7fae48');
  const TY=.32,sal=new T.Group();/* TY: tahtanın yerden yüksekliği; oturan ev.js'te SALH kadar yukarı alınır, tahta karnına girmez */sal.position.set(SALINCAK.x,sy,SALINCAK.z);av.add(sal);for(const e of[-1,1])ekle(new T.CylinderGeometry(.012,.012,sy-TY,6),M.ip,0,-(sy-TY)/2,e*.3,sal).castShadow=false;kutu(.34,.035,.7,ahsap,0,-(sy-TY),0,sal).castShadow=false;yastik(.32,.05,.56,minderM,0,-(sy-TY)+.038,0,sal).castShadow=false;sal.userData.is='salincak';{const d=ekle(new T.BoxGeometry(.7,1.5,.9),new T.MeshBasicMaterial({visible:false}),0,-(sy-.42)+.45,0,sal);d.castShadow=false}
  // ── Saksılar ──
  for(const[x,z,o]of[[-5.6,BOY+10.5,1.3],[0,BOY+10.6,1.3],[5.7,BOY+.6,1.1]]){torna([[0,0],[.16,0],[.24,.3],[.27,.3],[.27,.36],[.23,.36],[.21,.3],[0,.3]].map(a=>[a[0]*o,a[1]*o]),M.comlek,x,0,z,sabit,20);yaprak(46,()=>{const a=ras()*6.28,r=ras()*.3*o;return[x+Math.cos(a)*r,(.42+ras()*.5)*o,z+Math.sin(a)*r,.8]},'#3c7d2a','#79b04c');for(let i=0;i<9;i++)ekle(new T.IcosahedronGeometry(.045*o,1),M.gul[i%2],x+(ras()-.5)*.5*o,(.62+ras()*.35)*o,z+(ras()-.5)*.5*o,sabit).castShadow=false}
  // ── Avlunun üstünde ampuller ──
  const AMP=[];for(const[a,b]of[[[X0+.2,2.9,BOY+4.6],[X1-.2,2.9,BOY+4.2]],[[X0+.2,2.9,BOY+9.4],[2.6,3.0,BOY+8.6]],[[KAPIX,3.0,BOY+.2],[0,2.9,Z1-.1]]]){const n=14,P=[];for(let i=0;i<=n;i++){const u=i/n,y=a[1]+(b[1]-a[1])*u-.55*4*u*(1-u),q=[a[0]+(b[0]-a[0])*u,y,a[2]+(b[2]-a[2])*u];P.push(new T.Vector3(...q));if(i&&i<n)AMP.push(q)}av.add(new T.Line(new T.BufferGeometry().setFromPoints(P),new T.LineBasicMaterial({color:'#2a2018'})))}
  {const q=new T.InstancedMesh(new T.SphereGeometry(.035,8,6),M.ampul,AMP.length),m=new T.Matrix4();AMP.forEach((a,i)=>q.setMatrixAt(i,m.setPosition(a[0],a[1]-.05,a[2])));av.add(q);
    const pg=new T.BufferGeometry().setFromPoints(AMP.map(a=>new T.Vector3(a[0],a[1]-.05,a[2])));const ism=new T.PointsMaterial({map:M.isilti,size:.55,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.8});av.add(new T.Points(pg,ism));M.ampulIsi=ism}
  birlestir(T,sabit);
  return{g:av,cephe,sal,SY:sy-.42,vakit:v=>{gokM.map=gokCiz(v);gokM.needsUpdate=true;M.ampulIsi.opacity=[.8,.12,.6][v]},
    gizle:(p,ic)=>{cephe.visible=p.z>BOY+.1;kubbe.visible=true;tac.visible=Math.hypot(p.x-ax,(p.y-3.5)*1.3,p.z-az+.9)>2.5;cardak.visible=!(p.x<X0+3&&p.y>2.1&&Math.abs(p.z-BOY-7.25)<2.2);DV[0].visible=p.z<Z1;DV[1].visible=p.x>X0;DV[2].visible=p.x<X1}}}
