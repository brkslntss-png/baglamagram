// Saz evinin odası (Burak, 30 Aralık 2026: "gerçek 3D olsun, yalnız x ekseninde gidip gelinmesin"). Ölçüler metre; y yukarı.
// Duvarlar tek yüzlüdür: kamera duvarın dışına çıkınca duvar ve üstündekiler görünmez, oda hep açık kalır.
// Gölgeler bir kez hesaplanır (ışık ve eşya kımıldamaz); avatarların altında yumuşak leke vardır.
import {sofraKur} from './ev-sofra.js?v=7';
import {avluKur,topla} from './ev-avlu.js?v=5';
export const EN=7, BOY=5.8, TAV=3.6; // yarı genişlik, yarı derinlik, tavan (162 m²; kilimin çevresinde halaya yer kalsın)
// Avlu: ön duvarın arkası, kapıdan çıkılır. Sınırlar [x0,z0,x1,z1]
export const KAPIX=1.5, AVLU=[-EN,BOY,EN,BOY+11.2], MEYDAN={x:0,z:BOY+6}, MANGAL={x:-4.7,z:BOY+2.5}, TEZGAH={x:-3.45,z:BOY+2.45}, KUYU={x:4.8,z:BOY+2.7}, SALINCAK={x:3.9,z:BOY+7.3}, AGAC={x:3.9,z:BOY+9.4};
// Çardak (x: öndeki direkler, boy: yarı derinlik) avlu sedirini ve ona paralel yemek masasını gölgeler (Burak, 2 Ocak 2027: "koltuğa paralel koy, 2 kişi yemek yerken koltuğa oturur").
// Yemek masası 5 kişilik: ikisi sedirde, üçü karşıdaki taburelerde. en: uzun kenarın yarısı (z boyunca), boy: kısa kenarın yarısı. YEMEKYER: kişinin yeri, tabak, servis yapanın ve oturacak olanın durduğu yer, tabure (sedirdekilerde yok); hepsi masaya göre [x,z]
export const CARDAK={x:-EN+2.34,z:BOY+7.25,boy:1.75}, YEMEK={x:-5.68,z:BOY+7.25,en:.95,boy:.38,y:.622}, YEMEKYER=[...[-1,1].map(e=>({x:-.37,z:e*.55,y:Math.PI/2,tab:[-.205,e*.55],dur:[-.05,e*1.22],on:[-.17,e*1.38]})),...[-1,0,1].map(e=>({x:.37,z:e*.62,y:-Math.PI/2,tab:[.205,e*.62],dur:e?[.20,e*1.24]:[.80,.31],on:e?[.66,e*1.12]:[1.08,.31],tbr:[.66,e*.62]}))];
export const DUZEN={
  duvar:[['Kireç','#ece0c8'],['Toprak','#c98f62'],['Çini mavisi','#4f86a3'],['Zeytin','#8b9868'],['Gül kurusu','#c0807d'],['Lacivert','#36476e']],
  hali:[['Al','#861c26','#1c2f55','#f0c65a','#f3e6cf'],['Lacivert','#1d3058','#861c26','#f0c65a','#e9dcc2'],['Yeşil','#2f6448','#8f2f2a','#f0c65a','#f1e7d0'],['Kahve','#7a4526','#2d3b4f','#e9b75c','#f3e6cf'],['Mor','#5b2f66','#c0572c','#f0c65a','#f1e3d6'],['Siyah','#2a2527','#a3242f','#e6c169','#efe5d3']],
  vakit:['Gece','Gündüz','Gün batımı'], sazlar:[1,2,3,4], ocak:['Sönük','Yanıyor'],
  isik:[['Kehribar','#ffc27a'],['Beyaz','#fff1dc'],['Kırmızı','#ff6a55'],['Mavi','#6aa4ff'],['Mor','#b583ff'],['Yeşil','#7fe08c'],['Pembe','#ff8cc4']], guc:['Normal','Loş','Parlak'],
  zemin:[['Ceviz','#fff'],['Meşe','#ffe0ac'],['Kızıl','#ff9d80'],['Gri','#c3cddb']],
  perde:[['Kilimle aynı','#9a8f84'],['Bordo','#7d1f2b'],['Lacivert','#22376b'],['Yeşil','#2f6a49'],['Krem','#e6d7b6'],['Mor','#5b2f66']],
  tablo:['Nota','Manzara','Kilim','Yok','Hibrit'], cicek:['Sardunya','Lale','Yok'], tv:['Var','Yok'], saz:['Ardıç','Dut','Ceviz','Maun'], hediye:Array(64).fill('')};
// Çiğköfte sofrası ve oyun masaları (ortadaki siniden ayrı)
export const SOFRA={x:-3.1,z:3.5}, MASA={x:-4.6,z:-3.7}, MASALAR={tavla:MASA,dama:{x:3.5,z:-3.1}};
export const YANCI={32:'tavla',33:'dama'}; // yancı sandalyesi: masanın arkasında, iki oyuncunun ortasında
const TABURE=.66, taburede=(M,yer)=>[1,-1].map(e=>['koltuk',M.x+e*(TABURE-.29),M.z,-e*Math.PI/2,yer,[M.x+e*TABURE,M.z+.56]]); // koltuk duruşunda kalça .29 m geridedir; son ikili önünde durulan yer
export const OKEY={x:3.9,z:3.1}, OCAK={x:0,z:-BOY+.35}, SACAYAK={x:.26,z:-BOY+.52}, SACY=.158;
// Oturma yerleri: [x, z, yön, tür, önünde durulan yer]
const KOL=-EN+.95, SAG=EN-.95;
export const YER=[
  ['koltuk',KOL,-1.2,Math.PI/2],['koltuk',KOL,0,Math.PI/2],['koltuk',KOL,1.2,Math.PI/2],
  ['koltuk',SAG,-1.0,-Math.PI/2],['koltuk',SAG,.2,-Math.PI/2],
  ['minder',-1.0,.75,2.6],['minder',1.0,.75,-2.6],
  // sonradan eklenenler (sıra değişmez): çiğköfte sofrası 7–10, tavla masası 11–12, sininin arka minderleri 13–14, dama masası 15–16
  ...[1,-1].map(e=>['minder',SOFRA.x+e*.8,SOFRA.z,-e*Math.PI/2,'sofra']),...[1,-1].map(e=>['minder',SOFRA.x,SOFRA.z+e*.8,e>0?Math.PI:0,'sofra']),
  ...taburede(MASALAR.tavla,'tavla'),
  ['minder',-1.15,-1.1,.99],['minder',1.15,-1.1,-.99],...taburede(MASALAR.dama,'dama'),
  // okey 17–20 (oyun sırasıyla), ocak başı 21–22, avlu sediri 23 ve 25 (24 boş: ortası artık yemek masasının, sıra kaymasın), salıncak 26
  ...[[1,0],[0,-1],[-1,0],[0,1]].map(([a,b])=>['koltuk',OKEY.x+a*.55,OKEY.z+b*.55,Math.atan2(-a,-b),'okey',[OKEY.x+a*.9+b*.5,OKEY.z+b*.9+a*.5]]),
  ...[-1,1].map(e=>['minder',e*.62,-BOY+1.18,Math.PI+e*.10,'ocak']),['koltuk',-EN+.95,BOY+6.02,Math.PI/2,'sedir'],['koltuk',-99,BOY+50,0,'yok'],['koltuk',-EN+.95,BOY+8.48,Math.PI/2,'sedir'],['koltuk',SALINCAK.x-.28,SALINCAK.z,-Math.PI/2,'salincak',[SALINCAK.x-.75,SALINCAK.z]],
  // yemek masası 27–31
  ...YEMEKYER.map(q=>['koltuk',YEMEK.x+q.x,YEMEK.z+q.z,q.y,'yemek',[YEMEK.x+q.on[0],YEMEK.z+q.on[1]]]),
  // yancı sandalyeleri 32–33
  ...Object.values(MASALAR).map(M=>['koltuk',M.x,M.z-TABURE+.29,0,'yanci',[M.x-.52,M.z-TABURE-.12]])].map(([tur,x,z,y,yer,on])=>({tur,x,z,y,yer:yer||tur,on}));
/** Oturmadan önce ve kalkınca durulan yer */
export const onu=(y,u=.3)=>y.on||[y.x+Math.sin(y.y)*u,y.z+Math.cos(y.y)*u];
export const KAPI={x:KAPIX,z:BOY-.55,y:Math.PI};
export const SEMAVER={x:EN-.8,z:-BOY+1}, MUSLUK={x:EN-.65,y:.93,z:-BOY+.98}, SAZLIK={x:-1.9,z:-BOY+.55};
// Çarpışma: [x0, z0, x1, z1] dikdörtgenler ve [x, z, r] daireler
const DOLU=[[-EN,-1.95,-EN+.88,1.95],[EN-.88,-1.75,EN,.95],[EN-.5,1.92,EN,3.78],...Object.values(MASALAR).map(M=>[M.x-.33,M.z-.33,M.x+.33,M.z+.33]),[-.85,-BOY,.85,-BOY+.72],[.8,-BOY,2.6,-BOY+.42],[EN-1.25,-BOY,EN,-BOY+1.2],[YEMEK.x-YEMEK.boy,YEMEK.z-YEMEK.en,YEMEK.x+YEMEK.boy,YEMEK.z+YEMEK.en],[OKEY.x-.45,OKEY.z-.45,OKEY.x+.45,OKEY.z+.45],[MANGAL.x-.55,MANGAL.z-.3,MANGAL.x+.55,MANGAL.z+.3],[TEZGAH.x-.5,TEZGAH.z-.35,TEZGAH.x+.5,TEZGAH.z+.35],[-EN,BOY+5.75,-EN+.88,BOY+8.8],[-6.15,BOY,-5.35,BOY+.85],[-EN,BOY+3.9,-5.8,BOY+5.1]], YUV=[...Object.values(MASALAR).map(M=>[M.x,M.z-TABURE,.19]),...Object.values(MASALAR).flatMap(M=>[1,-1].map(e=>[M.x+e*TABURE,M.z,.17])),[0,-.35,.62],[SOFRA.x,SOFRA.z,.45],[-EN+.42,BOY-.42,.2],...[[1,0],[0,1],[-1,0],[0,-1]].map(([a,b])=>[OKEY.x+a*.84,OKEY.z+b*.84,.17]),...YEMEKYER.filter(q=>q.tbr).map(q=>[YEMEK.x+q.tbr[0],YEMEK.z+q.tbr[1],.17]),[KUYU.x,KUYU.z,.62],[AGAC.x,AGAC.z,.3],[SALINCAK.x,SALINCAK.z,.35],[-5.6,BOY+10.5,.3],[0,BOY+10.6,.3],[5.7,BOY+.6,.25],...[1,-1].map(e=>[CARDAK.x,CARDAK.z+e*CARDAK.boy,.07])];
let ek=0; // ek: yol ararken eşyadan biraz daha uzak durulur
const sinir=(x,z,P)=>{if(Math.abs(x-KAPIX)<=.5-P+.01&&z>BOY-P-.1&&z<BOY+P+.1)return[x,z];const[a,b,c,d]=z>BOY?AVLU:[-EN,-BOY,EN,BOY];return[Math.min(c-P,Math.max(a+P,x)),Math.min(d-P,Math.max(b+P,z))]};
/** Yürünecek noktayı duvar ve eşyadan dışarı iter */
export function it(x,z){const P_=.24+ek;
  [x,z]=sinir(x,z,P_);
  for(let n=0;n<3;n++)for(const[a,b,c,d]of DOLU){const A=a-P_,B=b-P_,C=c+P_,D=d+P_;if(x<=A||x>=C||z<=B||z>=D)continue;
    const L=[[x-A,A,z],[C-x,C,z],[z-B,x,B],[D-z,x,D]].filter(q=>{const u=sinir(q[1],q[2],P_);return Math.hypot(u[0]-q[1],u[1]-q[2])<1e-6&&q[2]>BOY==z>BOY}).sort((p,q)=>p[0]-q[0])[0];if(L)[,x,z]=L}
  for(const[a,b,r]of YUV){const dx=x-a,dz=z-b,u=Math.hypot(dx,dz),R=r+P_;if(u<R){const k=u<1e-3?[1,0]:[dx/u,dz/u];x=a+k[0]*R;z=b+k[1]*R}}
  return[x,z]}

// ── Yol bulma: küçük ızgarada en kısa yol, sonra görüş hattıyla düzleştirilir ──
const AD=.14, GX=Math.floor(2*EN/AD)+1, GZ=Math.floor((AVLU[3]+BOY)/AD)+1, bosMu=(x,z)=>{ek=.03;const q=it(x,z);ek=0;return Math.hypot(q[0]-x,q[1]-z)<.012};
let IZ=null;const izgara=()=>{if(!IZ){IZ=new Uint8Array(GX*GZ);for(let j=0;j<GZ;j++)for(let i=0;i<GX;i++)IZ[j*GX+i]=bosMu(-EN+i*AD,-BOY+j*AD)?1:0}return IZ};
const gorur=(a,b)=>{const u=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(u/.05);for(let i=1;i<n;i++)if(!bosMu(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))return false;return true};
/** (x,z)'den (hx,hz)'ye uğranacak noktalar (sonuncusu hedef) */
export function yol(x,z,hx,hz){
  const A=[x,z],B=[hx,hz];if(gorur(A,B))return[B];const I=izgara(),yak=p=>{let e=-1,u=9;const ci=Math.round((p[0]+EN)/AD),cj=Math.round((p[1]+BOY)/AD);for(let j=cj-4;j<=cj+4;j++)for(let i=ci-4;i<=ci+4;i++){if(i<0||j<0||i>=GX||j>=GZ||!I[j*GX+i])continue;const m=Math.hypot(-EN+i*AD-p[0],-BOY+j*AD-p[1]);if(m<u){u=m;e=j*GX+i}}return e};
  const a=yak(A),b=yak(B);if(a<0||b<0)return[B];const M=new Float32Array(GX*GZ).fill(1e9),O=new Int32Array(GX*GZ).fill(-1),Q=[a];M[a]=0;
  for(let q=0;q<Q.length;q++){const c=Q[q],i=c%GX,j=c/GX|0;for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){const X=i+di,Y=j+dj;if(!di&&!dj||X<0||Y<0||X>=GX||Y>=GZ)continue;const n=Y*GX+X;if(!I[n]||di&&dj&&(!I[j*GX+X]||!I[Y*GX+i]))continue;const m=M[c]+(di&&dj?1.414:1);if(m<M[n]-1e-4){M[n]=m;O[n]=c;Q.push(n)}}}
  if(M[b]>1e8)return[B];const L=[B];for(let c=b;c>=0;c=O[c])L.unshift([-EN+c%GX*AD,-BOY+(c/GX|0)*AD]);L.unshift(A);
  const S=[];let i=0;while(i<L.length-1){let j=L.length-1;while(j>i+1&&!gorur(L[i],L[j]))j--;S.push(L[j]);i=j}return S}

/** A'dan B'ye engelsiz gidilebiliyorsa yolun uzunluğu, yoksa sonsuz */
export function yolBoyu(x,z,hx,hz){if(!bosMu(hx,hz))return 1/0;let p=[x,z],u=0,ilk=true;for(const q of yol(x,z,hx,hz)){if(!ilk&&!gorur(p,q))return 1/0;u+=Math.hypot(q[0]-p[0],q[1]-p[1]);p=q;ilk=false}return u}

export function oda({T,sc,R,kurParca,mobil}){
  const dunya=new T.Group(),kok=new T.Group();sc.add(dunya);dunya.add(kok); // kok: oda; avlu ayrı gruptur, görünmeyen taraf çizilmez
  const doku=(w,h,f,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const d=new T.CanvasTexture(c);d.colorSpace=T.SRGBColorSpace;d.wrapS=d.wrapT=T.RepeatWrapping;d.anisotropy=8;d.repeat.set(rx,ry);return d};
  let to=5;const ras=()=>(to=to*16807%2147483647)/2147483647;
  const mat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.8,envMapIntensity:.5,...o});
  const ekle=(g,m,x,y,z,u=kok,ry=0,rx=0,rz=0)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.rotation.set(rx,ry,rz);q.castShadow=q.receiveShadow=true;u.add(q);return q};
  const kutu=(a,b,c,m,x,y,z,u,ry)=>ekle(new T.BoxGeometry(a,b,c),m,x,y,z,u,ry);
  // yumuşak köşeli yastık / minder: a (x) × b (y) × c (z), ortası şişkin
  const yastik=(a,b,c,m,x,y,z,u=kok,ry=0,rx=0,rz=0)=>{const g=new T.BoxGeometry(a,b,c,10,6,10),p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i)/(a/2),Y=p.getY(i)/(b/2),Z=p.getZ(i)/(c/2),r=Math.pow(Math.pow(Math.abs(X),5)+Math.pow(Math.abs(Y),5)+Math.pow(Math.abs(Z),5),1/5)||1,s=(1-.10*Math.max(X*X,Z*Z))/r;p.setXYZ(i,X*a/2/r*(1-.03*Z*Z),Y*b/2*s,Z*c/2/r*(1-.03*X*X))}g.computeVertexNormals();return ekle(g,m,x,y,z,u,ry,rx,rz)};
  const torna=(L,m,x,y,z,u=kok,n=28)=>ekle(new T.LatheGeometry(L.map(a=>new T.Vector2(...a)),n),m,x,y,z,u);
  const DUVAR=[0,1,2,3].map(()=>{const g=new T.Group();kok.add(g);return g}); // arka, sol, sağ, ön

  // ── Ahşap, döşeme, tavan ──
  const damar=(x,w,h,ton)=>{x.fillStyle=ton;x.fillRect(0,0,w,h);for(let i=0;i<70;i++){x.strokeStyle=`rgba(${ras()<.5?'30,12,4':'255,210,160'},${.04+ras()*.08})`;x.lineWidth=.6+ras()*2;const a=ras()*w;x.beginPath();x.moveTo(a,0);x.bezierCurveTo(a+ras()*14-7,h*.3,a+ras()*14-7,h*.7,a+ras()*8-4,h);x.stroke()}};
  const ahD=doku(256,512,(x,w,h)=>damar(x,w,h,'#7a4a2a')), koyuD=doku(256,512,(x,w,h)=>damar(x,w,h,'#4d2c19'));
  const ahsap=mat('#ffffff',{map:ahD,roughness:.6}), koyu=mat('#ffffff',{map:koyuD,roughness:.6}), pirinc=mat('#d8a548',{metalness:.85,roughness:.28,envMapIntensity:1}), bakir=mat('#c4683a',{metalness:.85,roughness:.32,envMapIntensity:1});
  const doseme=doku(1024,1024,(x,w,h)=>{for(let i=0;i<8;i++)for(let j=-1;j<3;j++){const k=ras(),Y=j*512+i%3*170;x.fillStyle=`hsl(${22+k*7},${42+k*10}%,${27+k*8}%)`;x.fillRect(i*128,Y,127,510);x.strokeStyle='rgba(30,12,4,.16)';for(let q=0;q<9;q++){const a=i*128+ras()*124;x.lineWidth=1+ras()*2;x.beginPath();x.moveTo(a,Y);x.bezierCurveTo(a+8,Y+170,a-8,Y+340,a+3,Y+510);x.stroke()}x.fillStyle='rgba(15,6,2,.55)';x.fillRect(i*128+126,Y,2,510);x.fillRect(i*128,Y+508,128,2)}},3.6,3);
  const zemM=mat('#ffffff',{map:doseme,roughness:.45});
  const zemin=ekle(new T.PlaneGeometry(EN*2,BOY*2),zemM,0,0,0,kok,0,-Math.PI/2);zemin.userData.yer=true;zemin.castShadow=false;
  const tavan=new T.Group();kok.add(tavan);
  const tv=ekle(new T.PlaneGeometry(EN*2,BOY*2),mat('#ffffff',{map:doku(512,512,(x,w,h)=>{for(let i=0;i<8;i++){x.save();x.beginPath();x.rect(i*64,0,63,h);x.clip();damar(x,w,h,`hsl(24,44%,${24+i%3*3}%)`);x.restore();x.fillStyle='#1d0d06';x.fillRect(i*64+62,0,2,h)}},2,2)}),0,TAV,0,tavan,0,Math.PI/2);tv.castShadow=false;
  for(let i=-3;i<=3;i++)kutu(EN*2,.14,.13,koyu,0,TAV-.07,i*1.32,tavan).castShadow=false;
  // tavan göbeği: sekizgen oyma
  for(const[r,h,m]of[[.95,.05,ahsap],[.72,.09,koyu],[.5,.13,ahsap],[.2,.17,pirinc]])ekle(new T.CylinderGeometry(r,r,h,8),m,0,TAV-.14-h/2,-.35,tavan,Math.PI/8).castShadow=false;

  // ── Duvarlar ──
  const sivaD=doku(512,512,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);for(let i=0;i<900;i++){x.fillStyle=`rgba(${ras()<.5?'90,60,30':'255,255,255'},${ras()*.018})`;x.beginPath();x.ellipse(ras()*w,ras()*h,8+ras()*50,4+ras()*20,ras()*3,0,7);x.fill()}},2,1);
  const siva=mat('#ece0c8',{map:sivaD,roughness:.95});
  const cini=mat('#ffffff',{roughness:.3,map:doku(256,256,(x,w)=>{x.fillStyle='#f4efe2';x.fillRect(0,0,w,w);const y=(X,Y,r,c)=>{x.fillStyle=c;x.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,q=i%2?r:r*.68;x.lineTo(X+Math.cos(a)*q,Y+Math.sin(a)*q)}x.fill()};for(const[X,Y]of[[128,128],[0,0],[256,0],[0,256],[256,256]]){y(X,Y,86,'#17607d');y(X,Y,66,'#e9f3f0');y(X,Y,46,'#c0392b');y(X,Y,24,'#f0c65a')}x.strokeStyle='#cfc6b2';x.lineWidth=4;x.strokeRect(0,0,w,w)})});
  // pencereli duvar: delik Shape ile
  const duvar=(i,en,x,z,ry,del=[])=>{const s=new T.Shape();s.moveTo(-en,0);s.lineTo(en,0);s.lineTo(en,TAV);s.lineTo(-en,TAV);
    for(const[a,b,w,h,ke]of del){const p=new T.Path(),q=w/2;p.moveTo(a-q,b);if(ke){p.lineTo(a-q,b+h-q);p.bezierCurveTo(a-q,b+h-q*.35,a-q*.4,b+h-q*.12,a,b+h);p.bezierCurveTo(a+q*.4,b+h-q*.12,a+q,b+h-q*.35,a+q,b+h-q);p.lineTo(a+q,b)}else{p.lineTo(a-q,b+h);p.lineTo(a+q,b+h);p.lineTo(a+q,b)}p.closePath();s.holes.push(p)}
    const g=new T.ShapeGeometry(s,14),uv=g.attributes.uv;for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)/3,uv.getY(k)/3);
    const m=ekle(g,siva,x,0,z,DUVAR[i],ry);m.castShadow=false;
    const G=new T.Group();G.position.set(x,0,z);G.rotation.y=ry;DUVAR[i].add(G);
    return G};
  const lambri=(G,a,b)=>{const w=b-a;const c=ekle(new T.PlaneGeometry(w,.62),cini.clone(),(a+b)/2,.41,.012,G);c.material.map=cini.map.clone();c.material.map.repeat.set(Math.round(w/.31),2);c.castShadow=false;kutu(w,.06,.045,koyu,(a+b)/2,.74,.02,G);kutu(w,.1,.04,koyu,(a+b)/2,.05,.02,G)};
  const PEN=[1.05,1.35]; // pencere eni, boyu
  const arka=duvar(0,EN,0,-BOY,0), sol=duvar(1,BOY,-EN,0,Math.PI/2,[[-1.35,1.02,...PEN,1],[1.35,1.02,...PEN,1]]), sag=duvar(2,BOY,EN,0,-Math.PI/2,[[.4,1.02,...PEN,1]]), on=duvar(3,EN,0,BOY,Math.PI,[[-1.5,0,1.0,2.1,1],[1.2,1.02,...PEN,1],[3.4,1.02,...PEN,1]]);
  lambri(arka,-EN,-.8);lambri(arka,.8,EN);lambri(sol,-BOY,BOY);lambri(sag,-BOY,BOY);lambri(on,-EN,-2.02);lambri(on,-.98,EN);
  for(const G of[arka,sol,sag,on])kutu(EN*2.2,.09,.06,koyu,0,TAV-.17,.03,G);

  // ── Pencereler: dışarının resmi, kasa, kafes, perde ──
  const dis=new T.MeshBasicMaterial({color:'#fff'});
  const gok={0:['#071033','#16306b','#3b5794'],1:['#4f9fdc','#a9d6f0','#f3efdb'],2:['#4a3f86','#e07a55','#ffcf7a']}, tepe={0:['#0d1a3e','#081230'],1:['#7fa86a','#4d7a45'],2:['#6a3f56','#3d2440']};
  const manzara=[0,1,2].map(v=>doku(512,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h*.75);gok[v].forEach((c,i)=>g.addColorStop(i/2,c));x.fillStyle=g;x.fillRect(0,0,w,h);if(v==0){x.fillStyle='#fff';for(let i=0;i<150;i++){x.globalAlpha=.2+ras()*.8;const q=1+ras()*1.8;x.fillRect(ras()*w,ras()*h*.65,q,q)}x.globalAlpha=1;x.fillStyle='#fdf3d0';x.beginPath();x.arc(350,120,34,0,7);x.fill();x.fillStyle='#0d1c47';x.beginPath();x.arc(334,112,30,0,7);x.fill()}else{x.fillStyle=v==1?'#fff6d6':'#ffe6a6';x.beginPath();x.arc(v==1?380:250,v==1?100:320,v==1?34:48,0,7);x.fill()}
    for(const[k,y,a]of[[0,.66,42],[1,.78,30]]){x.fillStyle=tepe[v][k];x.beginPath();x.moveTo(0,h);for(let i=0;i<=32;i++)x.lineTo(i/32*w,h*y-a*Math.sin(i*.33+k*2)-a*.5*Math.sin(i*.71+k));x.lineTo(w,h);x.fill()}
    for(let i=0;i<9;i++){const X=30+i*55+ras()*20,Y=h*.82+ras()*30;x.fillStyle=v==0?'#050b20':v==1?'#8a5f45':'#2a1a2c';x.fillRect(X,Y,34,60);x.beginPath();x.moveTo(X-5,Y);x.lineTo(X+17,Y-16);x.lineTo(X+39,Y);x.fill();x.fillStyle=v==1?'#5b3f2f':'#ffcf6b';x.fillRect(X+8,Y+12,7,9);x.fillRect(X+20,Y+12,7,9)}}));
  const PENC=[];
  const pencere=(G,a)=>{const[w,h]=PEN,y=1.02;const m=ekle(new T.PlaneGeometry(w*1.7,h*1.5),dis,a,y+h*.52,-.42,G);m.castShadow=m.receiveShadow=false;
    for(const e of[-1,1])kutu(.06,h,.16,koyu,a+e*(w/2+.01),y+h/2-.12,-.04,G);kutu(w+.3,.07,.26,koyu,a,y-.02,.02,G);kutu(.035,h*.92,.035,koyu,a,y+h*.46,-.06,G);for(const q of[.33,.64])kutu(w,.03,.03,koyu,a,y+h*q,-.06,G);
    // perde: dalgalı kumaş
    for(const e of[-1,1]){const g=new T.PlaneGeometry(.34,1.75,24,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),alt=p.getY(i)<0;p.setZ(i,.035*Math.sin(X*62));if(alt)p.setX(i,X*.82)}g.computeVertexNormals();const q=ekle(g,perde,a+e*(w/2+.17),y+.66,.09,G);q.castShadow=false}
    ekle(new T.CylinderGeometry(.018,.018,w+.85,10),pirinc,a,y+1.56,.09,G,0,0,Math.PI/2).castShadow=false;PENC.push([G,a])};
  const perde=mat('#8f2430',{side:T.DoubleSide,roughness:.95});
  pencere(sol,-1.35);pencere(sol,1.35);pencere(sag,.4);pencere(on,1.2);pencere(on,3.4);

  // ── Kapı ── (kanat kişi yaklaşınca avluya doğru açılır)
  const kapi=new T.Group();let kapiU=0;
  {const k=new T.Group();k.position.set(-1.5,0,-.05);on.add(k);const g=doku(256,512,(x,w,h)=>{damar(x,w,h,'#5e3720');x.strokeStyle='#c9923c';x.lineWidth=4;for(const Y of[40,200,360]){x.strokeRect(26,Y,w-52,130);x.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,q=i%2?48:33;x.lineTo(w/2+Math.cos(a)*q,Y+65+Math.sin(a)*q)}x.closePath();x.stroke()}});kapi.position.set(KAPIX+.5,0,BOY+.03);dunya.add(kapi);const kn=mat('#fff',{map:g});kutu(1.0,2.1,.05,kn,-.5,1.05,0,kapi);torna([[0,0],[.03,0],[.035,.03],[.02,.06],[0,.07]],pirinc,-.9,1.02,-.025,kapi).rotation.x=-Math.PI/2;torna([[0,0],[.03,0],[.035,.03],[.02,.06],[0,.07]],pirinc,-.9,1.02,.025,kapi).rotation.x=Math.PI/2;for(const e of[-1,1])kutu(.1,2.15,.12,koyu,e*.55,1.07,.06,k);
    // eşikte paspas ve kundura rafı
    const p=ekle(new T.PlaneGeometry(1,.55),mat('#6b4a33'),0,.008,.45,k,0,-Math.PI/2);p.castShadow=false}

  // ── Ocak ──
  const alev=[],ates=new T.Group();ates.userData.alev=1;
  const tasM=mat('#ffffff',{roughness:.95,map:doku(512,512,(x,w,h)=>{x.fillStyle='#5b4c3f';x.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let i=-1;i<5;i++){const k=ras();x.fillStyle=`hsl(${28+k*10},${16+k*10}%,${50+k*16}%)`;x.beginPath();x.roundRect(i*112+(j%2)*56+4,j*64+4,104,56,12);x.fill()}},.8,.8)});
  {const g=new T.Group();g.position.set(0,0,.0);arka.add(g);for(const e of[-1,1])kutu(.24,1.25,.52,tasM,e*.62,.625,.26,g);kutu(1.62,.14,.6,koyu,0,1.3,.3,g);kutu(1.0,1.2,.04,mat('#1d1512'),0,.6,.02,g);kutu(1.6,.07,.8,tasM,0,.035,.4,g);
    const s=new T.Shape();s.moveTo(-.7,0);s.lineTo(.7,0);s.lineTo(.32,1.55);s.lineTo(-.32,1.55);const D=ekle(new T.ExtrudeGeometry(s,{depth:.42,bevelEnabled:false}),siva,0,1.37,.02,g);D.castShadow=true;
    for(let i=0;i<5;i++)ekle(new T.CylinderGeometry(.045,.05,.55,9),mat(i%2?'#4a2c1a':'#362014'),-.02+(i-2)*.07,.12+(i%2)*.07,.3+(i%3-1)*.05,g,0,0,Math.PI/2+(i-2)*.13);
    // sacayaklar: közde kahve (cezve ev-etkin.js'te konur)
    {const dm=mat('#2a292b',{metalness:.5,roughness:.5}),km=new T.MeshBasicMaterial({color:'#ff6a1e'});for(const e of[-1,1]){const q=new T.Group();q.position.set(e*SACAYAK.x,.07,SACAYAK.z+BOY);g.add(q);ekle(new T.TorusGeometry(.058,.006,6,24),dm,0,.085,0,q,0,Math.PI/2).castShadow=false;for(let i=0;i<3;i++){const a=i*2.094+.5;ekle(new T.CylinderGeometry(.005,.005,.09,6),dm,Math.cos(a)*.060,.043,Math.sin(a)*.060,q).castShadow=false}for(let i=0;i<14;i++){const a=i*2.4,r=.012*Math.sqrt(i);const c=ekle(new T.IcosahedronGeometry(.016,0),i%3?km:mat('#3a1a10'),Math.cos(a)*r,.012+(i%3)*.006,Math.sin(a)*r,q,a);c.castShadow=false}}}
    ates.position.set(0,.16,.32);g.add(ates);const ad=doku(64,128,(x,w,h)=>{const g=x.createRadialGradient(w/2,h*.78,2,w/2,h*.6,h*.55);g.addColorStop(0,'rgba(255,250,215,1)');g.addColorStop(.25,'rgba(255,200,80,.95)');g.addColorStop(.6,'rgba(255,110,30,.55)');g.addColorStop(1,'rgba(200,40,10,0)');x.fillStyle=g;x.beginPath();x.moveTo(w/2,4);x.bezierCurveTo(w*.75,h*.35,w,h*.6,w*.8,h*.9);x.quadraticCurveTo(w/2,h*1.03,w*.2,h*.9);x.bezierCurveTo(0,h*.6,w*.25,h*.35,w/2,4);x.fill()});
    for(let i=0;i<7;i++){const q=new T.Sprite(new T.SpriteMaterial({map:ad,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));q.userData={x:(i-3)*.075,b:.30+.18*(1-Math.abs(i-3)/3),f:i*1.7};q.center.set(.5,0);ates.add(q);alev.push(q)}
    // rafta gaz lambası, çanaklar, saat
    torna([[0,0],[.06,0],[.07,.02],[.03,.05],[.05,.1],[.03,.13]],pirinc,-.55,1.37,.36,g);torna([[.03,.13],[.05,.18],[.028,.3]],mat('#fff4d8',{transparent:true,opacity:.35,roughness:.1}),-.55,1.37,.36,g).castShadow=false;
    for(const[X,c,b]of[[.38,'#2f7d92',1],[.56,'#c9882f',.75]])torna([[0,0],[.04,0],[.075,.06],[.06,.13],[.03,.16],[.04,.18]].map(a=>[a[0]*b,a[1]*b]),mat(c,{roughness:.25}),X,1.37,.36,g)}

  // ── Sedirler ──
  const SABIT=[];
  const kilimD=(c,n=3)=>doku(256,256,(x,w)=>{const[,a,b,s,k]=c;x.fillStyle=a;x.fillRect(0,0,w,w);const u=w/n;const el=(X,Y,r,q)=>{x.fillStyle=q;x.beginPath();x.moveTo(X,Y-r);x.lineTo(X+r,Y);x.lineTo(X,Y+r);x.lineTo(X-r,Y);x.fill()};for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){const X=(i+.5)*u,Y=(j+.5)*u;el(X,Y,u*.46,b);el(X,Y,u*.34,k);el(X,Y,u*.22,a);el(X,Y,u*.1,s)}});
  const minderM=mat('#ffffff',{roughness:.95}), yasM=mat('#ffffff',{roughness:.95}), yas2=mat('#e9dcc2',{roughness:.95});
  const sedir=(x,z,uz,e)=>{const g=new T.Group();g.position.set(x,0,z);kok.add(g);SABIT.push(g);kutu(.84,.2,uz,ahsap,0,.1,0,g);kutu(.86,.04,uz+.04,koyu,0,.21,0,g);for(let i=0;i<Math.round(uz/.42);i++){const q=-uz/2+(i+.5)*uz/Math.round(uz/.42);kutu(.02,.12,.26,koyu,e*.425,.1,q,g)}
    yastik(.86,.15,uz,minderM,0,.295,0,g);const n=Math.round(uz/.62);for(let i=0;i<n;i++)yastik(.17,.42,uz/n-.04,i%2?yas2:yasM,-e*.33,.56,-uz/2+(i+.5)*uz/n,g,0,0,e*.16)};
  sedir(-EN+.44,0,3.9,1);sedir(EN-.44,-.4,2.7,-1);

  // ── Kilim, sini, minderler ──
  const haliM=mat('#d9d2d0',{roughness:1});
  const haliD=c=>doku(1024,768,(x,w,h)=>{const[,a,b,s,k]=c;const R=(m,q)=>{x.fillStyle=q;x.fillRect(m,m,w-2*m,h-2*m)};R(0,k);R(10,b);R(70,s);R(78,a);const el=(X,Y,r,q,o=1.25)=>{x.fillStyle=q;x.beginPath();const n=6;for(const[sx,sy]of[[1,-1],[1,1],[-1,1],[-1,-1]])for(let i=0;i<n;i++){const t=(sx*sy<0?i:n-i)/n,u=i/n;const A=sy*sx<0?u:1-u;const px=sx*r*o*Math.ceil(A*n)/n,py=sy*r*(1-A);x.lineTo(X+px,Y+py)}x.fill()};
    for(let i=0;i<17;i++)for(const Y of[40,h-40]){el(40+i*(w-80)/16,Y,17,i%2?s:k)}for(let i=1;i<12;i++)for(const X of[40,w-40])el(X,40+i*(h-80)/12,17,i%2?k:s);
    for(let j=0;j<7;j++)for(let i=0;i<11;i++){const X=120+i*(w-240)/10,Y=112+j*(h-224)/6;x.fillStyle=(i+j)%2?s:b;x.globalAlpha=.55;x.fillRect(X-9,Y-3,18,6);x.fillRect(X-3,Y-9,6,18);x.globalAlpha=1}
    for(const[X,r]of[[w*.5,205],[w*.2,118],[w*.8,118]]){el(X,h/2,r,s);el(X,h/2,r-12,b);el(X,h/2,r*.72,k);el(X,h/2,r*.62,a);el(X,h/2,r*.36,s);el(X,h/2,r*.26,b);el(X,h/2,r*.1,k);for(const e of[-1,1]){x.fillStyle=k;x.lineWidth=7;x.strokeStyle=s;x.beginPath();x.moveTo(X+e*r*.32,h/2-r*.62);x.lineTo(X+e*r*.32,h/2-r*.86);x.lineTo(X+e*r*.14,h/2-r*.86);x.moveTo(X+e*r*.32,h/2+r*.62);x.lineTo(X+e*r*.32,h/2+r*.86);x.lineTo(X+e*r*.14,h/2+r*.86);x.stroke()}}
    for(let i=0;i<9000;i++){x.fillStyle=ras()<.5?'rgba(0,0,0,.07)':'rgba(255,240,215,.06)';x.fillRect(ras()*w,ras()*h,5,2)}});
  const hali=ekle(new T.BoxGeometry(4.7,.018,3.5),[haliM,haliM,haliM,haliM,haliM,haliM],0,.009,.05);hali.userData.yer=true;hali.castShadow=false;
  {const p=[];for(let i=0;i<96;i++)for(const e of[-1,1])p.push(e*2.35,.012,.05-1.73+i*3.46/95,e*(2.44+.02*(i%3)),.004,.05-1.73+i*3.46/95+(i%2?.008:-.008));const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));kok.add(new T.LineSegments(g,new T.LineBasicMaterial({color:'#e9dcc2'})))}
  const sini=new T.Group();sini.position.set(0,0,-.35);kok.add(sini);
  for(let i=0;i<6;i++){const a=i*Math.PI/3;kutu(.05,.3,.05,koyu,Math.cos(a)*.3,.15,Math.sin(a)*.3,sini,-a)}ekle(new T.CylinderGeometry(.34,.34,.05,6),koyu,0,.27,0,sini);
  torna([[0,0],[.5,0],[.54,.035],[.56,.035],[.545,.0],[.5,-.015],[0,-.015]],bakir,0,.315,0,sini,48);
  const camM=mat('#ffffff',{transparent:true,opacity:.32,roughness:.05,envMapIntensity:1.4}), cayM=mat('#a5290c',{roughness:.12,transparent:true,opacity:.9,emissive:'#5a1002',emissiveIntensity:.35}), porse=mat('#f7f3ea',{roughness:.2});
  // ince belli bardak: elde de kullanılır
  const bardak=()=>{const g=new T.Group();const ic=torna([[0,.006],[.021,.006],[.018,.035],[.024,.062],[0,.062]],cayM,0,0,0,g,18),d=torna([[0,0],[.024,0],[.021,.035],[.03,.082],[.028,.082]],camM,0,0,0,g,18);ic.castShadow=d.castShadow=false;d.renderOrder=2;const t=torna([[0,0],[.03,.0],[.055,.012],[.052,.016],[0,.006]],porse,0,-.004,0,g,22);t.castShadow=false;g.userData.tabak=t;g.userData.dolu=f=>{ic.visible=f>.03;ic.scale.set(.86+.14*f,Math.max(.03,f),.86+.14*f)};return g};
  const ikram=new T.Group();ikram.userData.ikram=1;sini.add(ikram);for(const[a,r]of[[.5,.36],[2.2,.36],[4.1,.36]]){const b=bardak();b.position.set(Math.cos(a)*r,.325,Math.sin(a)*r);ikram.add(b)}
  torna([[0,0],[.09,0],[.13,.05],[.125,.06],[0,.02]],porse,.06,.32,.02,ikram);for(let i=0;i<7;i++)ekle(new T.IcosahedronGeometry(.028,1),mat(['#e8dcc4','#c98c4a'][i%2]),.06+Math.cos(i)*.05,.365+(i>4?.03:0),.02+Math.sin(i)*.05,ikram);
  for(const y of YER)if(y.tur=='minder'){const b=y.yer=='minder'?.74:.58,m=yastik(b,.13,b,minderM,y.x,.075,y.z,kok,y.y)}

  // ── Raf: kitaplar, radyo, çömlek ──
  {const g=new T.Group();g.position.set(1.75,0,.0);arka.add(g);for(const Y of[.05,.55,1.05,1.55,2.05])kutu(1.15,.035,.34,ahsap,0,Y,.18,g);for(const e of[-1,1])kutu(.04,2.05,.34,ahsap,e*.575,1.05,.18,g);kutu(1.15,2.0,.02,koyu,0,1.05,.02,g);
    const RK=['#8f2f2a','#2f5f7a','#d9b15a','#3f6b48','#5b3a66','#c9713b','#e4d8bf','#273a5c'];for(const Y of[.57,1.57]){let X=-.52;while(X<(Y>1?.1:.5)){const w=.028+ras()*.035,h=.24+ras()*.14;kutu(w,h,.2,mat(RK[ras()*8|0]),X+w/2,Y+h/2,.16,g).castShadow=false;X+=w+.003}}
    torna([[0,0],[.07,0],[.12,.12],[.1,.24],[.045,.3],[.06,.34]],mat('#b5623a',{roughness:.6}),.36,1.57,.18,g);torna([[0,0],[.06,0],[.1,.08],[.07,.2],[.05,.22]],mat('#2f7d92',{roughness:.25}),-.38,2.07,.18,g);torna([[0,0],[.09,0],[.12,.05],[.12,.055],[0,.02]],bakir,.1,2.07,.18,g);
    const r=new T.Group();r.position.set(0,1.07,.18);g.add(r);kutu(.62,.34,.22,ahsap,0,.17,0,r);kutu(.26,.24,.01,mat('#d8c08c'),-.15,.18,.112,r);const d=kutu(.24,.12,.01,mat('#ffe9b0',{emissive:'#ffb84a',emissiveIntensity:.7}),.15,.23,.112,r);d.castShadow=false;for(const X of[.08,.22])ekle(new T.CylinderGeometry(.025,.025,.03,16),pirinc,X,.09,.12,r,0,Math.PI/2);
    kutu(.5,.26,.28,koyu,-.25,.2,.18,g);torna([[0,0],[.1,0],[.16,.1],[.14,.22],[.07,.28],[.08,.3]],mat('#a7552f'),.3,.07,.18,g)}

  // ── Semaver köşesi ──
  const semaver=new T.Group();semaver.position.set(SEMAVER.x+.1,0,SEMAVER.z-.25);kok.add(semaver);semaver.userData.is='cay';
  kutu(.95,.05,.75,koyu,0,.72,0,semaver);for(const e of[-1,1])for(const f of[-1,1])kutu(.05,.7,.05,koyu,e*.42,.35,f*.32,semaver);kutu(.9,.03,.7,ahsap,0,.25,0,semaver);
  torna([[0,0],[.12,0],[.13,.03],[.05,.06],[.05,.1],[.12,.15],[.165,.25],[.16,.4],[.1,.46],[.06,.48],[.06,.56],[.08,.57],[0,.58]],pirinc,.05,.745,-.02,semaver,36);
  for(const e of[-1,1])ekle(new T.TorusGeometry(.05,.012,8,20,Math.PI),pirinc,.05+e*.165,1.03,-.02,semaver,0,0,-e*Math.PI/2);ekle(new T.CylinderGeometry(.012,.012,.12,10),pirinc,.05,.93,.18,semaver,0,Math.PI/2);
  torna([[0,0],[.05,0],[.085,.05],[.07,.11],[.03,.13],[.012,.15],[0,.16]],porse,.05,1.325,-.02,semaver);ekle(new T.TorusGeometry(.04,.009,8,18,Math.PI),porse,-.035,1.39,-.02,semaver,0,0,Math.PI/2);
  for(let i=0;i<4;i++){const b=bardak();b.position.set(-.34+i%2*.13,.75,.0+(i/2|0)*.14);semaver.add(b)}
  const buhar=[...Array(5)].map((_,i)=>{const q=new T.Sprite(new T.SpriteMaterial({map:buharD(),transparent:true,depthWrite:false,opacity:0}));q.userData.f=i/5;semaver.add(q);return q});
  function buharD(){return buharD.d||(buharD.d=doku(64,64,x=>{const g=x.createRadialGradient(32,32,2,32,32,30);g.addColorStop(0,'rgba(255,255,255,.7)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}))}

  // ── Duvardaki sazlar: avatarın kendi bağlaması (aynı model), duvara asılı ──
  const sazlik=new T.Group();sazlik.userData.is='saz';arka.add(sazlik);kutu(1.75,.05,.05,koyu,-1.95,2.42,.05,sazlik);
  let sazModel=null,sazN=-1;const sazGor=()=>{if(!sazModel)return;sazModel.forEach((g,i)=>{g.visible=i<sazN})};
  // görünmez dokunma yüzeyi: ince saz ıskalanmasın
  const dok=ekle(new T.PlaneGeometry(1.8,1.6),new T.MeshBasicMaterial({visible:false}),-1.95,1.65,.12,sazlik);dok.castShadow=false;
  const sazKur=async()=>{const L=await kurParca();sazModel=L.map((g,i)=>{const b=new T.Box3().setFromObject(g),c=b.getCenter(new T.Vector3()),u=new T.Group();g.position.sub(c);u.add(g);u.scale.setScalar(1/5.1*1.5);u.position.set(-2.62+i*.45,1.68,.11);sazlik.add(u);g.traverse(q=>{if(q.isMesh)q.castShadow=false});return u});sazGor()};

  const cig=sofraKur({T,kok,doku,mat,ekle,torna,SOFRA,porse});

  // ── Oyun masaları: biri tavla, biri dama; ikişer tabure. Tahta ve taşlar ev-tahta.js'te ──
  for(const ad in MASALAR){const M=MASALAR[ad],g=new T.Group();g.position.set(M.x,0,M.z);g.userData.is=ad;kok.add(g);SABIT.push(g);
    torna([[0,0],[.22,0],[.22,.02],[.06,.05],[.035,.12],[.05,.3],[.035,.46],[.09,.56],[0,.56]],koyu,0,0,0,g);for(let i=0;i<4;i++)kutu(.3,.03,.05,koyu,Math.cos(i*Math.PI/2)*.13,.03,Math.sin(i*Math.PI/2)*.13,g,-i*Math.PI/2);
    kutu(.66,.04,.66,ahsap,0,.58,0,g);kutu(.68,.014,.68,koyu,0,.562,0,g);kutu(.54,.03,.54,koyu,0,.614,0,g);
    for(const e of[1,-1]){const t=new T.Group();t.position.set(e*TABURE,0,0);g.add(t);for(const a of[1,-1])for(const b of[1,-1])ekle(new T.CylinderGeometry(.016,.022,.34,8),koyu,a*.115,.165,b*.115,t,0,b*.10,-a*.10);for(const a of[1,-1]){kutu(.2,.018,.018,koyu,0,.14,a*.118,t);kutu(.018,.018,.2,koyu,a*.118,.17,0,t)}
      ekle(new T.CylinderGeometry(.165,.155,.035,28),ahsap,0,.335,0,t);yastik(.30,.05,.30,minderM,0,.368,0,t)}
    // yancı sandalyesi: arkalıklı, oyuna yandan bakar
    {const t=new T.Group();t.position.set(0,0,-TABURE);g.add(t);for(const a of[1,-1]){kutu(.032,.34,.032,koyu,a*.15,.17,.14,t);kutu(.034,.86,.034,koyu,a*.15,.43,-.155,t,0);kutu(.02,.02,.27,koyu,a*.15,.15,-.005,t)}kutu(.28,.02,.02,koyu,0,.19,.14,t);kutu(.35,.03,.34,ahsap,0,.335,-.005,t);yastik(.31,.05,.30,minderM,0,.368,.005,t);for(const y of[.80,.66,.53])kutu(.29,y>.7?.07:.035,.018,ahsap,0,y,-.155,t)}}
  {const d=kutu(.56,.56,.03,ahsap,MASA.x,.3,.14,arka);d.rotation.x=-.2;d.castShadow=false}

  // ── Televizyon ──
  const TVX=2.85,tvG=new T.Group();tvG.position.set(TVX,-.11,0);tvG.scale.setScalar(1.25);tvG.userData.is='tv';sag.add(tvG);const dolap=kutu(1.8,.4,.42,ahsap,TVX,.24,.24,sag);dolap.userData.is='tv';for(const e of[-1,0,1])kutu(.46,.3,.01,koyu,TVX+e*.49,.24,.455,sag);for(const e of[-1,1])kutu(.06,.05,.36,koyu,TVX+e*.68,.02,.24,sag);
  const kara=mat('#15151a',{roughness:.35}),ekrM=new T.MeshBasicMaterial({color:'#fff',toneMapped:false});kutu(1.3,.76,.05,kara,0,.91,.2,tvG);kutu(.1,.1,.06,kara,0,.49,.2,tvG);kutu(.5,.02,.2,kara,0,.45,.22,tvG);const ekran=ekle(new T.PlaneGeometry(1.24,.6975),ekrM,0,.915,.2265,tvG);ekran.castShadow=ekran.receiveShadow=false;
  const tvI=new T.PointLight('#9fc4ff',0,3.4,1.8);tvI.position.set(0,.95,.75);tvG.add(tvI);
  const tvDoku=c=>{const d=new T.CanvasTexture(c);d.colorSpace=T.SRGBColorSpace;d.generateMipmaps=false;d.minFilter=T.LinearFilter;ekrM.map=d;ekrM.needsUpdate=true;return()=>{d.needsUpdate=true}};

  // ── Tablolar ve çiçekler ──
  const tabM=new T.MeshBasicMaterial({color:'#d8cfc4'}),tabL=[];for(const[G,X,Y,w,h,ad]of[[sol,0,1.62,.62,.8,'portre1'],[sag,-1.45,1.68,1.2,.84,'birecik'],[arka,3.15,1.65,.62,.8,'portre2']]){const g=new T.Group();g.position.set(X,Y,.03);g.userData.tablo=1;G.add(g);kutu(w+.1,h+.1,.035,koyu,0,0,0,g);kutu(w+.03,h+.03,.01,pirinc,0,0,.018,g).castShadow=false;const m=ekle(new T.PlaneGeometry(w,h),tabM,0,0,.025,g);m.castShadow=false;tabL.push({g,m,ad})}
  const resim=ad=>{const d=new T.TextureLoader().load(new URL(`ev-resim/${ad}.webp`,import.meta.url).href);d.colorSpace=T.SRGBColorSpace;d.anisotropy=8;return d};
  // Hibrit: her çerçevenin kendi resmi (iki dik, bir yatay); resimler ilk seçilince iner
  const hibrit=t=>t.hm||(t.hm=new T.MeshBasicMaterial({color:'#d8cfc4',map:resim(t.ad)}));
  // Bağlamaların solundaki geyikli duvar halısı: üstten iki çiviyle asılı, ortası hafif bombeli
  {const g=new T.PlaneGeometry(1.8,1.323,16,10),p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i)/.9,Y=p.getY(i)/.66;p.setZ(i,.012*Math.cos(X*7)*(1-Y)/2+.02*(1-X*X))}g.computeVertexNormals();const h=ekle(g,mat('#ffffff',{map:resim('geyik-hali'),alphaTest:.5,roughness:1}),-4.14,1.66,.03,arka);h.castShadow=false;for(const e of[-1,1])ekle(new T.SphereGeometry(.014,12,8),pirinc,-4.14+e*.80,2.30,.045,arka).castShadow=false}
  const notaD=doku(512,512,(x,w)=>{x.fillStyle='#f3e7cc';x.fillRect(0,0,w,w);x.strokeStyle='#5a4630';x.lineWidth=2;for(let j=0;j<4;j++)for(let i=0;i<5;i++){x.beginPath();x.moveTo(36,64+j*112+i*13);x.lineTo(w-36,64+j*112+i*13);x.stroke()}x.fillStyle='#2a1a10';for(let j=0;j<4;j++)for(let i=0;i<9;i++){const X=66+i*46,Y=64+j*112+((i*3+j*5)%7)*7;x.beginPath();x.ellipse(X,Y+5,9,6.5,-.4,0,7);x.fill();x.fillRect(X+7,Y-34,2.5,38)}});
  const saksi=new T.Group();kok.add(saksi);const yap=new T.IcosahedronGeometry(1,1),yesil=mat('#3f8a3f'),cicM=mat('#d8343c',{roughness:.6});let bitki=[];
  const cicekKur=n=>{for(const g of bitki)g.parent.remove(g);bitki=[];if(n>1)return;let q=7;const R=()=>(q=q*16807%2147483647)/2147483647;const bir=(u,X,Y,Z,o)=>{const g=new T.Group();g.position.set(X,Y,Z);g.scale.setScalar(o);u.add(g);bitki.push(g);torna([[0,0],[.11,0],[.15,.2],[.165,.2],[.165,.24],[.14,.24],[.13,.2],[0,.2]],mat('#b5623a',{roughness:.8}),0,0,0,g,20);
      if(n==0){for(let i=0;i<16;i++){const a=R()*7,r=R()*.17;const m=ekle(yap,yesil,Math.cos(a)*r,.3+R()*.16,Math.sin(a)*r,g,a);m.scale.set(.07,.04,.07);m.castShadow=false}for(let i=0;i<9;i++){const a=i*2.4,r=.05+i*.016;const m=ekle(yap,cicM,Math.cos(a)*r,.47+.06*R(),Math.sin(a)*r,g);m.scale.setScalar(.042);m.castShadow=false}}
      else for(let i=0;i<7;i++){const a=i*2.4,r=i?.085:0,X=Math.cos(a)*r,Z=Math.sin(a)*r,h=.3+R()*.1;ekle(new T.CylinderGeometry(.007,.007,h,5),yesil,X,.2+h/2,Z,g).castShadow=false;const m=ekle(yap,cicM,X,.22+h,Z,g);m.scale.set(.035,.06,.035);m.castShadow=false;const l=ekle(yap,yesil,X+.03,.3,Z,g,a,0,-.3);l.scale.set(.014,.13,.03);l.castShadow=false}};
    bir(saksi,-EN+.42,0,BOY-.42,1.5);bir(on,1.05,1.035,.03,.62);bir(on,1.42,1.035,.03,.55);bir(sol,-1.6,1.035,.03,.55)};

  // ── Kandiller ve ışık ──
  const isilti=doku(128,128,x=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,240,200,1)');g.addColorStop(.15,'rgba(255,208,125,.6)');g.addColorStop(.45,'rgba(255,160,60,.14)');g.addColorStop(1,'rgba(255,140,40,0)');x.fillStyle=g;x.fillRect(0,0,128,128)});
  const kanM=new T.MeshStandardMaterial({color:'#ffd58c',emissive:'#ffb24a',emissiveIntensity:1.5,transparent:true,opacity:.92,side:T.DoubleSide});
  const KAN=[[0,2.15,-.35,1.35],[-3.1,2.35,3.5,1],[3.9,2.45,3.1,.95],[4.3,2.45,-3.4,.9],[-4.6,2.35,-3.6,.95]].map(([x,y,z,o],i)=>{const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(o);tavan.add(g);const c=torna([[0,-.2],[.05,-.19],[.1,-.1],[.13,0],[.09,.08],[.12,.15]],kanM,0,0,0,g,20);c.castShadow=false;ekle(new T.TorusGeometry(.12,.012,6,24),pirinc,0,.15,0,g,0,Math.PI/2).castShadow=false;for(let k=0;k<3;k++){const a=k*2.1,q=ekle(new T.CylinderGeometry(.004,.004,.3,4),pirinc,Math.cos(a)*.06,.29,Math.sin(a)*.06,g,0,Math.sin(a)*.42,Math.cos(a)*.42);q.castShadow=false}
    ekle(new T.CylinderGeometry(.005,.005,Math.max(.05,(TAV-y)/o-.42),4),pirinc,0,.42+((TAV-y)/o-.42)/2,0,g).castShadow=false;const s=new T.Sprite(new T.SpriteMaterial({map:isilti,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.55}));s.scale.setScalar(1.15);g.add(s);return{s,f:i*1.9}});
  const hemi=new T.HemisphereLight('#ffe9cf','#6b4328',1),gun=new T.DirectionalLight('#cfe0ff',1),kan=new T.SpotLight('#ffc27a',30,0,1.33,.7,1.45),atI=new T.PointLight('#ff8a3c',6,6,1.8),dolgu=new T.DirectionalLight('#ffe2c0',.8);
  gun.position.set(-6,5,1.5);gun.target.position.set(0,0,-.3);kan.position.set(.0,TAV-.35,-.2);kan.target.position.set(0,0,-.1);atI.position.set(0,.55,-BOY+.75);dolgu.position.set(3,4,6);
  kan.castShadow=true;kan.shadow.mapSize.set(mobil?1024:2048,mobil?1024:2048);kan.shadow.radius=6;kan.shadow.bias=-.0008;kan.shadow.normalBias=.03;kan.shadow.intensity=.75;kan.shadow.camera.near=.1;
  sc.add(hemi,gun,gun.target,kan,kan.target,atI,dolgu);

  // Işıklar iki yerde de aynıdır, sayıları değişmez (gölgelendirici yeniden derlenmesin); kişi avluya çıkınca yer değiştirir
  let ic=true,kanG=46,hemG=1,mangalU=0;
  const isikla=()=>{if(ic){kan.position.set(0,TAV-.35,-.2);kan.target.position.set(0,0,-.1);kan.angle=1.33;kan.intensity=kanG;hemi.intensity=hemG;atI.position.set(0,.55,-BOY+.75)}
    else{kan.position.set(0,6.4,MEYDAN.z);kan.target.position.set(0,0,MEYDAN.z);kan.angle=1.1;kan.intensity=[36,26,46][D.vakit]*[1,.6,1.5][D.guc];hemi.intensity=hemG*[.62,1.1,.9][D.vakit];atI.position.set(MANGAL.x,1.15,MANGAL.z+.1)}R.shadowMap.needsUpdate=true};
  const camIsik=new T.MeshBasicMaterial({color:'#ffc873'});
  const avlu=avluKur({T,dunya,doku,mat,ekle,kutu,torna,yastik,gok,tepe,M:{koyu,ahsap,pirinc,bakir,minderM,yasM,yas2,isilti,camIsik,cini:cini,fener:kanM,ip:mat('#b59a6a'),comlek:mat('#b5623a',{roughness:.8}),gul:[mat('#d8343c',{roughness:.6}),mat('#e0762e',{roughness:.6})],ampul:new T.MeshBasicMaterial({color:'#ffdf9c'})}});
  // Durağan eşya az çizimle: duvarlar, tavan, sedirler, sini, masalar, semaver köşesi
  for(const g of[sol,sag,arka,on,tavan,sini,semaver,...SABIT])topla(T,g);
  let D={duvar:0,hali:0,vakit:0,sazlar:2,ocak:1,isik:0,guc:0,zemin:0,perde:0,tablo:0,cicek:0,tv:0,saz:0},cicekN=-1;const eskiD=[];
  const duzenle=d=>{D={...D,...d};for(const k in DUZEN)if(!(D[k]>=0&&D[k]<DUZEN[k].length))D[k]=0;siva.color.set(DUZEN.duvar[D.duvar][1]);const h=DUZEN.hali[D.hali];while(eskiD.length)eskiD.pop().dispose();
    const hd=haliD(h),kd=kilimD(h),k2=kilimD([0,h[2],h[1],h[3],h[4]],2);kd.repeat.set(1,1);eskiD.push(hd,kd,k2);haliM.map=hd;minderM.map=kd;yasM.map=k2;for(const m of[haliM,minderM,yasM])m.needsUpdate=true;if(D.perde)perde.color.set(DUZEN.perde[D.perde][1]);else perde.color.set(h[1]).lerp(new T.Color('#6b1f28'),.35);zemM.color.set(DUZEN.zemin[D.zemin][1]);if(D.zemin==1)zemM.color.multiplyScalar(1.7);if(D.zemin>1)zemM.color.multiplyScalar(1.25);
    for(const t of tabL){t.g.visible=D.tablo!=3;t.m.material=D.tablo==4?hibrit(t):tabM}tabM.map=[notaD,manzara[2],kd][D.tablo]||null;tabM.needsUpdate=true;if(cicekN!=D.cicek)cicekKur(cicekN=D.cicek);cicM.color.set(D.cicek?'#e8b32e':'#d8343c');tvG.visible=!D.tv;
    dis.map=manzara[D.vakit];dis.color.set(D.vakit==1?'#ffffff':'#e8ecff');dis.needsUpdate=true;
    const v=D.vakit;hemi.intensity=[1.05,1.9,1.35][v];hemi.color.set(['#ffe3c0','#fff6e6','#ffd9b8'][v]);gun.intensity=[.35,2.0,1.4][v];gun.color.set(['#8fa9ff','#fff3da','#ff9d5c'][v]);const gc=[1,.5,1.5][D.guc],ren=new T.Color(DUZEN.isik[D.isik][1]);kanG=[46,27,39][v]*gc;dolgu.intensity=[.55,.7,.6][v]*(D.guc==1?.6:1);if(D.guc==1)hemi.intensity*=.62;if(D.guc==2)hemi.intensity*=1.15;hemG=hemi.intensity;avlu.vakit(v);camIsik.color.set(v==1?'#5d6f80':'#ffc873');
    kan.color.copy(ren);dolgu.color.set('#ffe2c0').lerp(ren,D.isik?.55:0);if(D.isik)hemi.color.lerp(ren,.45);kanM.emissive.copy(ren).lerp(new T.Color('#ffb24a'),D.isik?0:1);kanM.color.set('#ffd58c').lerp(ren,D.isik?.7:0);for(const k of KAN)k.s.material.color.set(D.isik?ren:'#fff');
    ates.visible=!!D.ocak;sazN=D.sazlar+1;sazGor();isikla()};
  /** Kimin nerede olduğu: benIc odada mıyım, yakin kapının önünde biri var mı. Görünmeyen taraf çizilmez. */
  const kare=(t,cam,benIc=true,yakin=false,dt=.033)=>{ // t: saniye
    if(benIc!=ic){ic=benIc;isikla()}const ku=kapiU;kapiU+=((yakin?1:0)-kapiU)*Math.min(1,5*dt);if(kapiU<.004)kapiU=0;if(ku!=kapiU)kapi.rotation.y=1.75*kapiU;
    const camIc=cam.position.z<BOY;kok.visible=ic||kapiU>.02&&!camIc;avlu.g.visible=!ic||kapiU>.02&&camIc;kapi.visible=ic==camIc;avlu.gizle(cam.position,ic);
    atI.visible=true;if(!ic)atI.intensity=mangalU*(3.2+.5*Math.sin(t*9)+.3*Math.sin(t*21));else if(!D.ocak)atI.intensity=0;
    if(D.ocak){for(const q of alev){const u=q.userData,b=u.b*(1+.22*Math.sin(t*9+u.f)+.13*Math.sin(t*17+u.f*2));q.scale.set(.2+.03*Math.sin(t*7+u.f),b,1);q.position.set(u.x+.014*Math.sin(t*5+u.f),0,.02*Math.sin(u.f))}if(ic)atI.intensity=6+1.1*Math.sin(t*11)+.7*Math.sin(t*23)}
    for(const k of KAN)k.s.material.opacity=.5+.07*Math.sin(t*3+k.f);
    for(const q of buhar){const u=(t*.35+q.userData.f)%1;q.position.set(.05+.03*Math.sin(u*6+q.userData.f*9),1.5+u*.35,-.02);q.scale.setScalar(.06+u*.16);q.material.opacity=.32*Math.sin(u*Math.PI)}
    // kamera hangi duvarın dışındaysa o duvarın eşyası gizlenir
    const p=cam.position;DUVAR[0].visible=p.z>-BOY+.05;DUVAR[1].visible=p.x>-EN+.05;DUVAR[2].visible=p.x<EN-.05;DUVAR[3].visible=p.z<BOY-.05;tavan.visible=p.y<TAV-.25};
  return{kok:dunya,oda:kok,avlu,sini:v=>{ikram.visible=v},doku,mat,ekle,kutu,torna,MT:{koyu,ahsap,pirinc,bakir,porse,camM,minderM},ocakVar:()=>!!D.ocak,vakit:()=>D.vakit,mangalIsi:n=>{mangalU=n},gorunurMu:z=>z<BOY?kok.visible:avlu.g.visible,duzenle,kare,bardak,sazKur,zemin,cig,tvDoku,tvIsik:n=>{tvI.intensity=n},tvVar:()=>!D.tv,sazSec:()=>D.saz}}
