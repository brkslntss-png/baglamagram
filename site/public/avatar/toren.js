// Makam Üstadı'nda baş köşe töreni (Burak, 26 Aralık 2026). Kamera baş köşenin arkasında ve biraz yanında durur: oyuncunun
// kendi avatarı kapıdan girer, karşılıklı oturan sazendelerin arasından yürür, posta oturur, meclise bakar. Yazılar acele etmez.
// Telefonu yormasın diye salon önceden aydınlatılır (köşe renkleri; kandil yandıkça yeniden toplanır), sazendeler katman
// katman resimdir (toren/*.webp, uygulamadaki Sazende.js çizimlerinden); gerçek ışık yalnız avatara düşer.
// Uygulama ile: → { tur:'toren', durum:'hazir' | 'zayif' | 'oturdu' | 'devam' };  ← { toren:'basla' | 'dur', muzik } (message ya da window.__toren)

const D=10.6, TAV=4.5, YAN=3.5, POST=.30, OL=1/5.1; // salon (metre); avatarın 5,1 birimi bir metre
const kis=(v,a,b)=>Math.min(b,Math.max(a,v)), yk=(a,b,x)=>{const t=kis((x-a)/(b-a),0,1);return t*t*(3-2*t)}, ara=(a,b,t)=>a+(b-a)*t;
// ── Zaman çizelgesi (saniye) ──
const Z={kandil:.9,aralik:.42,kapi:5.6,yuru:7.0,hiz:.80};
const YOL0=D-.35, YOL1=-.12; Z.vardi=Z.yuru+(YOL0-YOL1)/Z.hiz+.5; Z.don=Z.vardi+1.9; Z.otur=Z.don+2.1; Z.selam=Z.otur+1.2; Z.eyvallah=Z.selam+1.5; Z.yazi=Z.eyvallah+5.2;

export async function toren({T,kur,R,sc,S,UY,gonder,golgeDoku}){
  const V=(x,y,z)=>new T.Vector3(x,y,z), haber=durum=>gonder({tur:'toren',durum});
  const el=document.createElement('div');el.id='trn';const y=UY.yazi||{};
  const div=(c,t)=>{const d=document.createElement('div');d.className=c;if(t)d.textContent=t;return d};
  const perde=div('t-perde'),golge=div('t-golge'),ipucu=div('t-ipucu',y.gec||''),yazi=div('t-yazi'),dev=document.createElement('button');dev.className='t-dev';dev.textContent=y.devam||'Devam';dev.type='button';
  const unvan=div('t-unvan');for(const k of(y.unvan||'Makam Üstadı').split(' ')){const w=document.createElement('span');w.style.cssText='opacity:1;transform:none;white-space:nowrap';for(const h of k){const s=document.createElement('span');s.textContent=h;w.append(s)}unvan.append(w,' ')}
  unvan.setAttribute('aria-label',y.unvan||'Makam Üstadı');[...unvan.querySelectorAll('span span')].forEach((s,i)=>s.style.transitionDelay=i*.09+'s');
  yazi.append(div('t-ust',y.ust),unvan,div('t-cizgi'),div('t-ad',y.ad),div('t-soz',y.soz),div('t-soz'));
  el.append(R.domElement,golge,yazi,dev,perde,ipucu);document.body.append(el);

  // ── Sahne ──
  for(const c of[...sc.children])sc.remove(c);
  R.shadowMap.enabled=false;R.toneMapping=T.ACESFilmicToneMapping;R.setClearColor('#0b0710',1);R.setScissorTest(false);sc.fog=new T.Fog('#241019',6,19);sc.environmentIntensity=.2;
  const doku=(w,h,f,o={})=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);if(!o.duz)t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;delete o.duz;return Object.assign(t,o)};
  const tekrar={wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping};
  const yildiz=(x,cx,cy,r,ic=.72)=>{x.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8+Math.PI/8,q=i%2?r:r*ic;x[i?'lineTo':'moveTo'](cx+Math.cos(a)*q,cy+Math.sin(a)*q)}x.closePath()};
  let tohum=11;const ras=()=>(tohum=tohum*16807%2147483647)/2147483647;
  const kemer=(w,h)=>{const s=new T.Shape(),a=w/2;s.moveTo(-a,0);s.lineTo(-a,h*.60);s.bezierCurveTo(-a,h*.82,-a*.35,h*.9,0,h);s.bezierCurveTo(a*.35,h*.9,a,h*.82,a,h*.60);s.lineTo(a,0);return s};
  const kemerYol=(x,cx,taban,w,h,o)=>{const a=w/2,Y=v=>taban-v*o;x.beginPath();x.moveTo(cx-a*o,taban);x.lineTo(cx-a*o,Y(h*.6));x.bezierCurveTo(cx-a*o,Y(h*.82),cx-a*.35*o,Y(h*.9),cx,Y(h));x.bezierCurveTo(cx+a*.35*o,Y(h*.9),cx+a*o,Y(h*.82),cx+a*o,Y(h*.6));x.lineTo(cx+a*o,taban);x.closePath()};

  // Işıklar: 10 kandil, kapı, gece, baş köşe. Köşe başına katkıları bir kez hesaplanır; parlaklık değiştikçe toplanır.
  const KAN=[];for(let i=0;i<5;i++)for(const e of[1,-1])KAN.push({x:e*1.25,y:2.72+.1*Math.sin(i*2),z:D-1.5-i*1.95,g:0,r:i});
  const ISIK=[...KAN.map(k=>({p:V(k.x,k.y,k.z),c:[1,.72,.42],g:3.0,n:1.7})),{p:V(0,1.5,D-.1),c:[1,.76,.44],g:8,n:1.25},{p:V(-.5,3.6,1.1),c:[1,.86,.64],g:6.0,n:1.5}], KAPI=10, BAS=11, guc=new Float32Array(12);
  const TABAN=[.105,.075,.10], isikli=[];
  const pisir=(m,c='#ffffff')=>{m.updateMatrixWorld(true);const g=m.geometry,p=g.attributes.position,n=g.attributes.normal,N=p.count,A=new Float32Array(N*12),v=V(),q=V(),d=V(),nm=new T.Matrix3().getNormalMatrix(m.matrixWorld),k=new T.Color(c);
    for(let i=0;i<N;i++){v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);q.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();ISIK.forEach((s,j)=>{d.copy(s.p).sub(v);const u=Math.max(.25,d.length());A[i*12+j]=s.g*(.16+.84*Math.max(0,q.dot(d)/u))/Math.pow(u,s.n)/Math.PI})}
    g.setAttribute('color',new T.BufferAttribute(new Float32Array(N*3),3));m.material.vertexColors=true;isikli.push({A,N,a:g.attributes.color,k:[k.r,k.g,k.b]});return m};
  const topla=()=>{for(const o of isikli){const{A,N,a,k}=o,r=a.array;for(let i=0;i<N;i++){let x=TABAN[0],w=TABAN[1],z=TABAN[2];for(let j=0,b=i*12;j<12;j++){const g=guc[j];if(g){const t=A[b+j]*g,c=ISIK[j].c;x+=t*c[0];w+=t*c[1];z+=t*c[2]}}r[i*3]=x*k[0];r[i*3+1]=w*k[1];r[i*3+2]=z*k[2]}a.needsUpdate=true}};
  const yerIsik=(p,c)=>{let x=TABAN[0],w=TABAN[1],z=TABAN[2];ISIK.forEach((s,j)=>{if(guc[j]){const u=Math.max(.8,s.p.distanceTo(p)),t=s.g*guc[j]*.62/Math.pow(u,s.n)/Math.PI;x+=t*s.c[0];w+=t*s.c[1];z+=t*s.c[2]}});return c.setRGB(x,w,z)};
  const duz=o=>new T.MeshBasicMaterial(o), ekle=(g,m,x=0,w=0,z=0,rx=0,ry=0)=>{const q=new T.Mesh(g,m);q.position.set(x,w,z);q.rotation.set(rx,ry,0);sc.add(q);return q};
  const kutu=(a,b,c,renk,x,w,z,n=[1,1,1])=>pisir(ekle(new T.BoxGeometry(a,b,c,...n),duz({}),x,w,z),renk);

  // zemin ve halı
  const parke=doku(1024,1024,x=>{for(let i=0;i<16;i++)for(let j=-1;j<4;j++){const k=ras();x.fillStyle=`hsl(${20+k*8},${36+k*10}%,${26+k*9}%)`;x.fillRect(i*64,j*256+i%2*128,63,255);x.strokeStyle='rgba(20,8,4,.16)';for(let q=0;q<5;q++){x.beginPath();x.moveTo(i*64+q*13+4,j*256+i%2*128);x.lineTo(i*64+q*13+7,j*256+i%2*128+255);x.stroke()}}},{...tekrar});parke.repeat.set(3,6);
  pisir(ekle(new T.PlaneGeometry(YAN*2,D+4,26,54),duz({map:parke}),0,0,D/2-2,-Math.PI/2));
  const hali=doku(512,2048,(x,w,h)=>{x.fillStyle='#8a1620';x.fillRect(0,0,w,h);x.fillStyle='#1b3568';x.fillRect(22,0,46,h);x.fillRect(w-68,0,46,h);x.fillStyle='#e0b04e';for(const a of[16,68,w-74,w-22])x.fillRect(a,0,5,h);
    for(let q=30;q<h;q+=57)for(const a of[45,w-45]){x.fillStyle='#e0b04e';yildiz(x,a,q,15,.55);x.fill();x.fillStyle='#a3242f';yildiz(x,a,q,7);x.fill()}
    for(let q=171;q<h;q+=341.3){for(const[r,c]of[[122,'#e0b04e'],[114,'#1b3568']]){x.fillStyle=c;x.beginPath();x.ellipse(w/2,q,r,r*1.24,0,0,7);x.fill()}x.strokeStyle='#efd08a';x.lineWidth=4;for(let i=0;i<12;i++){x.save();x.translate(w/2,q);x.scale(1,1.2);x.rotate(i*Math.PI/6);x.beginPath();x.moveTo(0,-34);x.bezierCurveTo(30,-58,22,-94,0,-108);x.bezierCurveTo(-22,-94,-30,-58,0,-34);x.stroke();x.restore()}x.fillStyle='#a3242f';yildiz(x,w/2,q,42);x.fill();x.fillStyle='#efd08a';yildiz(x,w/2,q,19,.5);x.fill();for(const a of[122,w-122]){x.fillStyle='#c4933a';yildiz(x,a,q+170,24,.5);x.fill()}}
    for(let i=0;i<16000;i++){x.fillStyle=ras()<.5?'rgba(0,0,0,.08)':'rgba(255,230,190,.06)';x.fillRect(ras()*w,ras()*h,2,5)}});
  pisir(ekle(new T.PlaneGeometry(1.8,D-.5,10,60),duz({map:hali}),0,.012,D/2+.25,-Math.PI/2));

  // duvarlar: desen + kemerli boşluklar (alphaMap)
  const hatem=(zem,ciz,yil)=>doku(512,512,(x,w)=>{x.fillStyle=zem;x.fillRect(0,0,w,w);for(let i=-1;i<5;i++)for(let j=-1;j<5;j++){const cx=i*128+64,cy=j*128+64;x.strokeStyle=ciz;x.lineWidth=5;yildiz(x,cx,cy,58,.74);x.stroke();x.lineWidth=2.5;yildiz(x,cx,cy,40);x.stroke();x.fillStyle=yil;yildiz(x,cx,cy,15,.5);x.fill();x.lineWidth=4;x.beginPath();for(const[a,b]of[[64,0],[0,64]]){x.moveTo(cx+a*.86,cy+b*.86);x.lineTo(cx+a*1.14,cy+b*1.14)}x.stroke()}},{...tekrar});
  const altin='#e0a94c', boru=(pts,r)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts),64,r,6,false);
  const duvarUz=D+4, PEN=[1.5,4.0,6.5,9.0], PW=1.1, PH=2.35, PT=1.2;
  const maske=doku(1460,450,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#000';for(const z of PEN){kemerYol(x,(z+4)*100,h-PT*100,PW,PH,100);x.fill()}},{duz:1});
  maske.repeat.set(1,1);
  const gece=doku(256,512,(x,a,b)=>{const g=x.createLinearGradient(0,0,0,b);g.addColorStop(0,'#0a1540');g.addColorStop(.7,'#2f4c92');g.addColorStop(1,'#7a80bd');x.fillStyle=g;x.fillRect(0,0,a,b);x.fillStyle='#fff';for(let i=0;i<60;i++){x.globalAlpha=ras()*.8;x.fillRect(ras()*a,ras()*b*.7,2,2)}x.globalAlpha=1;x.fillStyle='#0b1230';x.beginPath();x.moveTo(0,b);x.lineTo(0,b*.86);x.lineTo(60,b*.86);x.ellipse(110,b*.86,50,42,0,Math.PI,0);x.lineTo(186,b*.86);x.lineTo(186,b*.62);x.lineTo(191,b*.56);x.lineTo(196,b*.62);x.lineTo(196,b*.88);x.lineTo(a,b*.88);x.lineTo(a,b);x.fill()});
  const cini=hatem('#15808a','#a5e6e1','#f3d48a');cini.repeat.set(duvarUz,1);
  for(const e of[-1,1]){const h=hatem('#263a6c','#5478bd','#d2a144');h.repeat.set(duvarUz*.5,TAV*.5);
    // düzlemin u yönü: iki duvarda da z ile aynı olsun diye maske aynalanır
    const m=maske.clone();if(e<0){m.wrapS=T.RepeatWrapping;m.repeat.x=-1;m.offset.x=1}m.needsUpdate=true;
    pisir(ekle(new T.PlaneGeometry(duvarUz,TAV,64,18),duz({map:h,alphaMap:m,alphaTest:.5}),e*YAN,TAV/2,D/2-2+ (duvarUz-(D+4))/2,0,-e*Math.PI/2));
    pisir(ekle(new T.PlaneGeometry(duvarUz,.95,60,4),duz({map:cini}),e*(YAN-.03),.475,D/2-2,0,-e*Math.PI/2));
    kutu(.10,.08,duvarUz,altin,e*(YAN-.05),.98,D/2-2,[1,1,40]);kutu(.14,.14,duvarUz,altin,e*(YAN-.05),TAV-.32,D/2-2,[1,1,40]);
    for(const z of PEN){ekle(new T.PlaneGeometry(2.3,3.1),duz({map:gece,fog:false,color:'#c9d2ff'}),e*(YAN+.22),PT+1.2,z,0,-e*Math.PI/2);
      const p=kemer(PW+.05,PH+.04).getPoints(16).map(q=>V(0,q.y+PT-.02,q.x));pisir(ekle(boru([...p,p[0].clone()],.04),duz({}),e*(YAN-.02),0,z),altin)}}
  // kapı duvarı, kapı kanatları, dışarının ışığı
  const KW=1.9,KH=3.1;{const h=hatem('#263a6c','#5478bd','#d2a144');h.repeat.set(YAN,TAV*.5);
    pisir(ekle(new T.PlaneGeometry(YAN*2,TAV,34,24),duz({map:h,alphaTest:.5,alphaMap:doku(700,450,(x,w,q)=>{x.fillStyle='#fff';x.fillRect(0,0,w,q);x.fillStyle='#000';kemerYol(x,w/2,q,KW,KH,100);x.fill()},{duz:1})}),0,TAV/2,D,0,Math.PI));
    pisir(ekle(boru(kemer(KW+.1,KH+.08).getPoints(22).map(q=>V(q.x,q.y,0)),.065),duz({}),0,0,D-.03),altin);
    const kus=doku(512,96,(x,a,b)=>{x.fillStyle='#14365f';x.fillRect(0,0,a,b);x.strokeStyle='#e0b04e';x.lineWidth=5;x.strokeRect(6,6,a-12,b-12);for(let i=0;i<9;i++){x.fillStyle='#efd08a';yildiz(x,40+i*54,48,20,.5);x.fill()}});pisir(ekle(new T.PlaneGeometry(3,.46,8,2),duz({map:kus}),0,3.68,D-.04,0,Math.PI))}
  const disari=ekle(new T.PlaneGeometry(4,4.4),duz({fog:false,map:doku(256,256,(x,a)=>{const g=x.createRadialGradient(128,160,8,128,150,150);g.addColorStop(0,'#fff6d6');g.addColorStop(.45,'#f7c264');g.addColorStop(1,'#8a4418');x.fillStyle=g;x.fillRect(0,0,a,a)})}),0,2,D+1.1,0,Math.PI);
  const kanatDoku=doku(256,512,(x,a,b)=>{x.fillStyle='#6b3f22';x.fillRect(0,0,a,b);x.strokeStyle='#c9923c';x.lineWidth=5;x.strokeRect(12,12,a-24,b-24);for(let j=0;j<3;j++){yildiz(x,a/2,90+j*166,70);x.stroke();yildiz(x,a/2,90+j*166,44,.5);x.stroke();x.fillStyle='#c9923c';yildiz(x,a/2,90+j*166,17,.5);x.fill()}});
  const kanat=[-1,1].map(e=>{const g=new T.Group(),m=pisirsiz(new T.PlaneGeometry(KW/2,KH));m.position.set(-e*KW/4,KH/2,0);g.position.set(e*KW/2,0,D+.06);g.add(m);sc.add(g);return{g,m,e}});
  function pisirsiz(g){return new T.Mesh(g,duz({map:kanatDoku,side:T.DoubleSide,color:'#3a2a22'}))}
  // tavan
  pisir(ekle(new T.PlaneGeometry(YAN*2,duvarUz,12,30),duz({}),0,TAV,D/2-2,Math.PI/2),'#4a2c1e');for(let z=-1.6;z<D;z+=1.35)kutu(YAN*2,.2,.17,'#5a3522',0,TAV-.1,z,[14,1,1]);

  // baş köşe
  const yuv=(a,b,c,r,uv=1.6)=>{const s=new T.Shape(),X=a/2-r,Y=c/2-r;s.absarc(X,Y,r,0,Math.PI/2);s.absarc(-X,Y,r,Math.PI/2,Math.PI);s.absarc(-X,-Y,r,Math.PI,Math.PI*1.5);s.absarc(X,-Y,r,Math.PI*1.5,Math.PI*2);const g=new T.ExtrudeGeometry(s,{depth:b,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:4,curveSegments:8,steps:1});
    // desen: üstten izdüşüm, yanlarda yüksekliğe göre (kenarda bozulmasın)
    const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<p.count;i++){const nx=Math.abs(n.getX(i)),ny=Math.abs(n.getY(i)),nz=Math.abs(n.getZ(i));if(nz>=Math.max(nx,ny))u.setXY(i,p.getX(i)*uv,p.getY(i)*uv);else if(ny>nx)u.setXY(i,p.getX(i)*uv,p.getZ(i)*uv);else u.setXY(i,p.getY(i)*uv,p.getZ(i)*uv)}
    g.rotateX(-Math.PI/2);return g};
  const kadife=(a,b)=>doku(128,128,(x,q)=>{x.fillStyle=a;x.fillRect(0,0,q,q);x.fillStyle=b;yildiz(x,q/2,q/2,30,.45);x.fill();x.globalAlpha=.55;for(const[i,j]of[[0,0],[q,0],[0,q],[q,q]]){yildiz(x,i,j,14,.5);x.fill()}},{...tekrar});
  pisir(ekle(yuv(2.5,.05,1.75,.2),duz({}),0,.05,-.45),'#8a5230');pisir(ekle(yuv(2.3,.03,1.55,.2,3),duz({map:kadife('#a3242f','#e8bd62')}),0,.17,-.45));
  pisir(ekle(yuv(1.45,.012,1.15,.45),duz({}),0,POST-.045,-.38),'#fff3dc');
  for(const[x,z,r,a]of[[-.82,-1.02,.10,'#22407c'],[0,-1.08,0,'#17868d'],[.82,-1.02,-.10,'#22407c']]){const q=ekle(yuv(.62,.09,.30,.13,4),duz({map:kadife(a,'#e8bd62')}),x,.46,z,-1.25);q.rotation.z=r;pisir(q)}

  // ── Sazendeler ──
  const yuk=u=>new Promise((o,r)=>new T.TextureLoader().load(u,t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;o(t)},undefined,r));
  const KM={}; // kare: 480×520 (240×260 çizim birimi)
  await Promise.all(['ney','tanbur','kanun','ud','kudum','kemence'].map(async k=>{KM[k]=await yuk('toren/'+k+'.webp')}));
  const BR=1.46/240, karo=[...Array(6)].map((_,i)=>{const g=new T.PlaneGeometry(240*BR,260*BR),u=g.attributes.uv;for(let j=0;j<4;j++)u.setXY(j,(i%3+u.getX(j))/3,(1-(i/3|0)+u.getY(j))/2);g.translate(0,(234+10-130)*BR,0);return g});
  const BEL=[0,(234-184)*BR], BOY=[7*BR,(234-108)*BR]; // eğilme ve baş eksenleri
  const CAL={ud:['y',2.2,.24],tanbur:['y',1.9,.27],kanun:['x',2.4,.34],kudum:['y',4.4,.5],kemence:['x',10,1.28]}, SAL={ney:[3,3.2],tanbur:[1.4,2.4],kanun:[1.1,2.8],ud:[1.6,2.2],kudum:[1.4,1.0],kemence:[1.8,2.6]};
  const DIZ=[['ney',-1,2.3],['ud',-1,4.05],['kudum',-1,5.8],['tanbur',-1,7.55],['kanun',1,2.55],['kemence',1,4.3],['tanbur',1,6.05],['ney',1,7.8]];
  const golM=new T.MeshBasicMaterial({map:golgeDoku(),transparent:true,depthWrite:false,opacity:.7});
  const saz=DIZ.map(([k,e,z],n)=>{const g=new T.Group(),don=new T.Group(),m=new T.MeshBasicMaterial({map:KM[k],transparent:true,alphaTest:.04,depthWrite:false,side:T.DoubleSide});g.position.set(e*1.68,0,z);don.scale.x=e<0?-1:1;g.add(don);sc.add(g);
    const kat=(i,u)=>{const q=new T.Mesh(karo[i],m);q.position.z=i*.0025;u.add(q);return q}, bel=new T.Group(),ic=new T.Group();bel.position.set(BEL[0],BEL[1],0);ic.position.set(-BEL[0],-BEL[1],0);bel.add(ic);
    const bas=new T.Group(),bi=new T.Group();bas.position.set(BOY[0],BOY[1],0);bi.position.set(-BOY[0],-BOY[1],0);bas.add(bi);
    const S0=kat(0,don);S0.renderOrder=0;don.add(bel);kat(1,ic);ic.add(bas);kat(2,bi);if(!/kanun|kudum/.test(k))kat(3,ic);else{const uz=kat(3,ic);uz.visible=false}const on=kat(4,don);on.visible=/kanun|kudum/.test(k);const cal=new T.Group();ic.add(cal);const c=kat(5,cal);c.visible=k!='ney';
    const go=ekle(new T.PlaneGeometry(1.75,1.0),golM,e*1.68,.018,z,-Math.PI/2);go.renderOrder=-1;
    return{k,e,z,g,don,m,bel,bas,cal,f:n*1.7,sel:0,ren:new T.Color()}});

  // ── Kandiller ──
  const isilti=doku(128,128,x=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,240,200,1)');g.addColorStop(.12,'rgba(255,208,125,.75)');g.addColorStop(.4,'rgba(255,160,60,.18)');g.addColorStop(1,'rgba(255,140,40,0)');x.fillStyle=g;x.fillRect(0,0,128,128)});
  const camG=new T.LatheGeometry([[.0,-.18],[.05,-.175],[.09,-.10],[.12,0],[.085,.07],[.11,.14]].map(a=>new T.Vector2(...a)),18), halG=new T.TorusGeometry(.112,.014,6,22), son=new T.Color('#2b2030'), yan=new T.Color('#ffd58c');
  const parlak=o=>new T.SpriteMaterial({map:isilti,blending:T.AdditiveBlending,depthWrite:false,transparent:true,...o});
  for(const k of KAN){k.m=duz({color:son.clone(),side:T.DoubleSide,transparent:true,opacity:.95});ekle(camG,k.m,k.x,k.y,k.z);const am=duz({color:'#b9822f'});ekle(halG,am,k.x,k.y+.14,k.z,Math.PI/2);ekle(new T.CylinderGeometry(.007,.007,TAV-k.y-.14,5),am,k.x,(TAV+k.y+.14)/2,k.z);k.s=new T.Sprite(parlak({opacity:0}));k.s.position.set(k.x,k.y,k.z);k.s.scale.setScalar(1.3);sc.add(k.s)}
  // kapının yerdeki ışığı ve havadaki tozlar
  const yol=ekle(new T.PlaneGeometry(2.6,7.5),new T.MeshBasicMaterial({map:doku(64,256,(x,a,b)=>{const g=x.createLinearGradient(0,0,0,b);g.addColorStop(1,'rgba(255,200,120,.5)');g.addColorStop(.1,'rgba(255,200,120,0)');x.fillStyle=g;x.fillRect(0,0,a,b);const q=x.createLinearGradient(0,0,a,0);x.globalCompositeOperation='destination-in';q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.3,'#000');q.addColorStop(.7,'#000');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,a,b)}),transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0}),0,.02,D-3.75,-Math.PI/2);
  const toz=[...Array(46)].map(()=>{const s=new T.Sprite(parlak({opacity:0}));s.userData={x:(ras()-.5)*5,y:.4+ras()*3,z:ras()*9,f:ras()*9,h:.03+ras()*.05};s.scale.setScalar(.025+.045*ras());sc.add(s);return s});
  // gül yaprakları
  const yapG=new T.PlaneGeometry(.07,.09,2,2);{const p=yapG.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,-8*p.getX(i)*p.getX(i))}
  const yapD=doku(64,80,x=>{x.fillStyle='#fff';x.beginPath();x.moveTo(32,2);x.bezierCurveTo(66,14,66,52,32,78);x.bezierCurveTo(-2,52,-2,14,32,2);x.fill()}), YN=64, yaprak=new T.InstancedMesh(yapG,new T.MeshBasicMaterial({map:yapD,alphaTest:.5,side:T.DoubleSide}),YN);
  const yb=[...Array(YN)].map((_,i)=>{yaprak.setColorAt(i,new T.Color(['#d63a52','#f0637a','#b82a40','#f7d58c','#f58ba0'][i%5]));return{x:(ras()-.5)*4.4,z:-1.9+ras()*5.5,f:ras()*20,h:.42+ras()*.35,d:ras()*6,g:ras()*7}});yaprak.visible=false;yaprak.frustumCulled=false;sc.add(yaprak);

  // ── Avatar ve iskeleti ──
  const s={...S,poz:'dur',efekt:'yok',sahne:'yok',canta:'yok',nota:'yok',agiz:S.agiz=='sakin'||S.agiz=='saskin'?'tebessum':S.agiz};if(S.yuztip=='hoca')s.agiz=S.agiz;
  const av=await kur(s).catch(e=>{haber('zayif');throw e}), g0=av.children[0], bd=g0.children[0], bs=g0.children[1];sc.add(av);av.scale.setScalar(OL);
  g0.traverse(q=>{if(q.isMesh&&!q.name&&q.geometry.type=='PlaneGeometry')q.visible=false;q.castShadow=q.receiveShadow=false});
  const K={};const kemik=(ad,p,x,w,z)=>{const b=new T.Bone();b.userData.y=V(x,w,z);if(p)b.position.copy(b.userData.y).sub(p.userData.y),p.add(b);else b.position.copy(b.userData.y);K[ad]=b;return b};
  const kok=kemik('kok',null,0,-3.75,-.17),gog=kemik('gog',kok,0,-3.0,-.17);
  for(const e of[1,-1]){const n=e>0?'L':'R';const k=kemik('kal'+n,kok,e*.36,-3.85,-.17),d=kemik('diz'+n,k,e*.37,-5.45,-.14);kemik('bil'+n,d,e*.385,-7.05,-.2);const o=kemik('omz'+n,gog,e*.80,-1.72,-.22);kemik('dir'+n,o,e*1.0,-2.74,-.27)}
  const SIRA=['kok','gog','kalL','dizL','bilL','omzL','dirL','kalR','dizR','bilR','omzR','dirR'];bd.add(kok);av.updateMatrixWorld(true);
  const isk=new T.Skeleton(SIRA.map(k=>K[k]));
  const ETEK=/^(alt\.(etek|uzunetek|kalemetek|salvar)|giy\.(palto|elbise|uzunelbise|abiye|tunik))$/;
  const agirlik=(ad,x,w,z,o)=>{const t=(i,a)=>{if(a>.004)o.push([i,a])}, sol=x>0, b=sol?2:7;
    if(/^(kol|kol2|bilek)\./.test(ad)){const u=yk(-1.30,-1.95,w)*yk(.52,.86,Math.abs(x)+Math.max(0,-1.7-w)*.5),d=yk(-2.50,-2.98,w);t(1,1-u);t(b+3,u*(1-d));t(b+4,u*d);return}
    const alt=/^(alt|bacak|ayak)/.test(ad), etek=ETEK.test(ad);
    if(alt||etek){const kal=1-yk(-4.35,-3.45,w); // kalçanın altı bacağa bağlı
      const yan2=etek?yk(-.75,.75,x):yk(-.10,.10,x), d=yk(-5.15,-5.75,w)*(etek?.85:1), bi=/^ayak/.test(ad)?1:yk(-6.75,-7.2,w)*(etek?0:1);
      const g=etek&&/^giy/.test(ad)?1-yk(-3.7,-2.9,w):1; t(1,1-g);t(0,g*(1-kal));for(const[q,p]of[[2,yan2],[7,1-yan2]]){const a=g*kal*p;t(q,a*(1-d));t(q+1,a*d*(1-bi));t(q+2,a*d*bi)}return}
    const g=yk(-3.9,-2.7,w);t(0,1-g);t(1,g)};
  const deri=[];bd.traverse(q=>{if(q.isMesh)deri.push(q)});
  g0.traverse(q=>{if(q.isMesh){q.material.fog=false;q.material.needsUpdate=true}}); // kapıda da yüzü seçilsin
  for(const m of deri){const g=m.geometry.clone(),p=g.attributes.position,N=p.count,I=new Uint8Array(N*4),A=new Float32Array(N*4),v=V();m.updateMatrix();
    for(let i=0;i<N;i++){v.fromBufferAttribute(p,i);const o=[];agirlik(m.name,v.x,v.y,v.z,o);o.sort((a,b)=>b[1]-a[1]);let n=0;for(let j=0;j<4&&j<o.length;j++)n+=o[j][1];for(let j=0;j<4&&j<o.length;j++){I[i*4+j]=o[j][0];A[i*4+j]=o[j][1]/n}}
    g.setAttribute('skinIndex',new T.BufferAttribute(I,4));g.setAttribute('skinWeight',new T.BufferAttribute(A,4));
    const h=new T.SkinnedMesh(g,m.material);h.name=m.name;h.position.copy(m.position);h.scale.copy(m.scale);h.frustumCulled=false;h.renderOrder=m.renderOrder;m.parent.add(h);m.parent.remove(m);h.updateMatrixWorld(true);h.bind(isk,h.matrixWorld.clone())}
  // baş: gövdeyle gider, boyundan döner
  const BOYUN=V(0,-1.15,-.22), basG=new T.Group(), basI=new T.Group();g0.add(basG);basG.add(basI);basI.position.copy(BOYUN).negate();basI.add(bs);
  // avatarın ışıkları: tepeden sıcak, arkadan kapı, baş köşede yandan dolgu
  const an=new T.DirectionalLight('#ffdcae',1.6),ark=new T.DirectionalLight('#ffb55e',2.2),dol=new T.DirectionalLight('#ffe2c0',.7),yer2=new T.HemisphereLight('#ffd9b0','#5a2a20',.7);sc.add(an,an.target,ark,ark.target,dol,dol.target,yer2);
  const agol=ekle(new T.PlaneGeometry(.95,.62),golM.clone(),0,.03,0,-Math.PI/2);agol.material.opacity=.85;
  const ugol=ekle(new T.PlaneGeometry(.55,2.3),new T.MeshBasicMaterial({map:doku(64,256,(x,a,b)=>{const g=x.createLinearGradient(0,0,0,b);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.6)');x.filter='blur(5px)';x.fillStyle=g;x.beginPath();x.ellipse(a/2,b*.55,a*.3,b*.45,0,0,7);x.fill()}),transparent:true,depthWrite:false}),0,.028,0,-Math.PI/2);

  // ── Pozlar ──
  const Q=()=>new T.Quaternion(), AS=V(0,-1,0), yon=(x,w,z)=>V(x,w,z).normalize(), X=V(1,0,0), YY=V(0,1,0), dq=(a,b)=>Q().setFromUnitVectors(a,b);
  const kolRest=e=>[yon(e*.2,-1.02,-.05),yon(e*.05,-.95,.12)];
  const uzuv=(rest1,rest2,d1,d2)=>{const a=dq(rest1,d1),b=dq(rest2,d2);return[a,a.clone().invert().multiply(b)]};
  const BAG={},KALP={};
  for(const e of[1,-1]){const n=e>0?'L':'R',o=e>0?0:.05;
    BAG['b'+n]=uzuv(AS,AS,yon(e*.80,-.10+o,.60),yon(-e*.90,-.13-o,.30));BAG['a'+n]=Q().setFromAxisAngle(YY,-e*.9).multiply(Q().setFromAxisAngle(X,.7));
    BAG['k'+n]=uzuv(...kolRest(e),yon(e*.36,-.93,.10),yon(e*.30,-.76,.58))}
  KALP.R=uzuv(...kolRest(-1),yon(-.46,-.86,.22),yon(.74,.56,.36));
  const YAP=1.12; // bir tam adım döngüsünde alınan yol (m)
  const poz={otur:0,kalp:0,adim:0,siddet:0,egil:0,basY:0,basX:0};
  const tmp=Q(),tv=V(),TOPUK=[V(0,-.42,-.28),V(0,-.42,.62)];
  const uygula=()=>{const f=poz.adim*Math.PI*2,g=poz.siddet,o=poz.otur;
    for(const e of[1,-1]){const n=e>0?'L':'R',a=f+(e>0?0:Math.PI),sa=Math.sin(a),ca=Math.cos(a),h=.43*sa*g+.05*g, d=(.10+.95*Math.pow(Math.max(0,ca),1.4))*g;
      const kq=Q().setFromAxisAngle(X,-h),zq=Q().setFromAxisAngle(X,d);K['kal'+n].quaternion.slerpQuaternions(kq,BAG['b'+n][0],o);K['diz'+n].quaternion.slerpQuaternions(zq,BAG['b'+n][1],o);
      K['bil'+n].quaternion.slerpQuaternions(Q().setFromAxisAngle(X,(h-d)*.8+.25*Math.max(0,-sa)*Math.max(0,ca)*g),BAG['a'+n],o);
      const kol=Q().setFromAxisAngle(X,.36*sa*g+.02),dir=Q().setFromAxisAngle(X,-(.16+.20*Math.max(0,-sa))*g-.08);kol.premultiply(Q().setFromAxisAngle(V(0,0,1),e*-.03));
      let A=K['omz'+n].quaternion.slerpQuaternions(kol,BAG['k'+n][0],o),B=K['dir'+n].quaternion.slerpQuaternions(dir,BAG['k'+n][1],o);if(e<0&&poz.kalp){A.slerp(KALP.R[0],poz.kalp);B.slerp(KALP.R[1],poz.kalp)}}
    kok.quaternion.setFromEuler(new T.Euler(.02*g,.07*Math.sin(f)*g,.025*Math.cos(f)*g));gog.quaternion.setFromEuler(new T.Euler(poz.egil+.03*g-.02*o,-.13*Math.sin(f)*g,-.03*Math.cos(f)*g));
    // yere basma: en alçaktaki ayak zeminde; otururken kalça postun üstünde
    kok.position.y=kok.userData.y.y;kok.updateMatrixWorld(true);let alt=9;const ters=new T.Matrix4().copy(bd.matrixWorld).invert();for(const n of['L','R'])for(const t of TOPUK){tv.copy(t).applyMatrix4(K['bil'+n].matrixWorld).applyMatrix4(ters);alt=Math.min(alt,tv.y)}
    const ayakta=-7.5-alt, oturan=-7.5+.56-kok.userData.y.y;kok.position.y+=ara(ayakta,oturan,yk(.62,1,o));
    bd.updateMatrixWorld(true);const m=new T.Matrix4().copy(g0.matrixWorld).invert().multiply(gog.matrixWorld);tv.copy(BOYUN).sub(gog.userData.y).applyMatrix4(m);basG.position.copy(tv);
    tmp.setFromRotationMatrix(new T.Matrix4().extractRotation(m));basG.quaternion.copy(tmp).slerp(Q(),.5).multiply(Q().setFromEuler(new T.Euler(poz.basX,poz.basY,0,'YXZ')))};

  // ── Kamera: [zaman, yer, bakış, açı] ──
  const dik=[[0,[.9,2.2,-3.6],[.25,1.35,5.2],53],[Z.yuru,[1.1,2.1,-3.4],[.02,1.12,4.2],52],[Z.vardi-3,[1.25,2.0,-3.35],[-.02,1.05,2.6],53],[Z.don,[1.4,1.85,-3.3],[-.04,1.12,1.2],57],[Z.eyvallah+3,[1.55,1.72,-3.15],[-.03,1.2,1.0],58],[Z.yazi+7,[1.95,1.6,-2.8],[-.12,1.36,.7],56]];
  const yat=[[0,[1.2,2.1,-3.5],[.5,1.2,4.5],44],[Z.yuru,[1.35,1.95,-3.2],[.30,1.05,3.8],43],[Z.vardi-3,[1.6,1.85,-3.0],[.35,1.0,2.4],42],[Z.don,[2.15,1.65,-2.6],[.55,1.0,1.1],41],[Z.otur+1.5,[2.55,1.45,-2.0],[.62,.95,.85],40],[Z.yazi+7,[2.7,1.34,-1.65],[.66,.96,.8],39]];
  const cam=new T.PerspectiveCamera(50,1,.05,40);let W=1,H=1,genis=false;
  const kare=t=>{const L=genis?yat:dik;let i=0;while(i<L.length-2&&t>L[i+1][0])i++;const a=L[i],b=L[i+1],u=yk(a[0],b[0],t),p=a[1].map((v,j)=>ara(v,b[1][j],u)),q=a[2].map((v,j)=>ara(v,b[2][j],u));const s=Math.sin(t*.42)*.02;cam.position.set(p[0]+s,p[1]+Math.sin(t*.31)*.015,p[2]);cam.fov=ara(a[3],b[3],u);cam.updateProjectionMatrix();cam.lookAt(...q)};
  let piksel=Math.min(devicePixelRatio||1,1.75);
  const boyut=()=>{W=el.clientWidth||innerWidth;H=el.clientHeight||innerHeight;genis=W/H>1.05;R.setPixelRatio(piksel);R.setSize(W,H,false);cam.aspect=W/H;
    Object.assign(yazi.style,genis?{left:'4%',top:'16%',width:'44%',right:'auto'}:{left:'18px',right:'18px',width:'auto',top:'calc(9% + env(safe-area-inset-top))'});
    unvan.style.fontSize=Math.min(74,(genis?W*.44:W-36)/7.6)+'px';
    golge.style.background=genis?'linear-gradient(90deg,#0b0710e0,#0b071066 42%,#0b071000 62%)':'linear-gradient(180deg,#0b0710d9,#0b071080 34%,#0b071000 52%)'};
  boyut();addEventListener('resize',boyut);

  // ── Kare ──
  let eskiGuc=-1;const yp=new T.Object3D();
  const ciz=t=>{
    // kandiller tek tek
    let top=0;KAN.forEach((k,i)=>{const u=t-Z.kandil-i*Z.aralik,y1=u<=0?0:Math.min(1,u/.5),par=u>0&&u<.5?Math.sin(u/.5*Math.PI)*.9:0,tit=y1*(1+.05*Math.sin(t*7.3+i*2.1)+.035*Math.sin(t*13.7+i));guc[i]=y1*(1+.03*Math.sin(t*2.1+i*1.7));k.m.color.copy(son).lerp(yan,y1).multiplyScalar(1+par*.6);k.s.material.opacity=.9*tit;k.s.scale.setScalar((1.15+par*1.5)*(.96+.04*tit));top+=guc[i]});
    const kp=yk(Z.kapi,Z.kapi+2.2,t);guc[KAPI]=kp;const bk=yk(Z.vardi-1,Z.otur+1,t);guc[BAS]=.35*yk(3,6,t)+.75*bk;
    kanat.forEach(k=>{k.g.rotation.y=-k.e*kp*1.75;k.m.material.color.setRGB(.16+.30*kp,.10+.19*kp,.07+.10*kp)});disari.material.color.setScalar(.25+1.05*kp);yol.material.opacity=.8*kp;
    const im=Math.round((top+kp*7+guc[BAS]*7)*90);if(im!=eskiGuc){eskiGuc=im;topla();for(const q of saz){yerIsik(tv.set(q.e*1.68,.8,q.z),q.ren);q.m.color.copy(q.ren).multiplyScalar(q.e>0?1.5:2.0)}}
    // avatar
    const yu=kis((t-Z.yuru)/(Z.vardi-Z.yuru),0,1), L=YOL0-YOL1, TT=Z.vardi-Z.yuru, r=.9/TT; // baş ve sonda yumuşak hız
    const e2=u=>u<r?u*u/(2*r):u>1-r?1-r-(1-u)**2/(2*r):u-r/2, yolu=e2(yu)/(1-r)*L, hiz=yu<=0||yu>=1?0:Math.min(1,yu/r,(1-yu)/r);
    const z=YOL0-yolu, bas2=yk(.62,.30,z)*POST, dn=yk(Z.vardi+.1,Z.don,t), ot=yk(Z.don+.05,Z.otur,t);
    poz.adim=yolu/YAP+dn*1.5;poz.siddet=Math.max(hiz,.42*Math.sin(dn*Math.PI));poz.otur=ot;
    poz.kalp=yk(Z.eyvallah,Z.eyvallah+.9,t)*(1-yk(Z.eyvallah+3.0,Z.eyvallah+4.0,t));
    const soluk=Math.sin(t*1.5)*.012;poz.egil=.20*poz.kalp+soluk+.24*Math.sin(kis((t-Z.don)/(Z.otur-Z.don),0,1)*Math.PI);
    // baş: yürürken karşıya, arada sazendelere küçük selam; oturunca meclise (karşıya) bakar
    let bx=0,by=0;for(const q of saz){const u=(t-q.gec)/1.3;if(u>0&&u<1){by+=q.e*.30*Math.sin(u*Math.PI);bx+=.10*Math.sin(u*Math.PI)}}poz.basY=kis(by,-.34,.34)*(1-ot)+ot*.10*Math.sin((t-Z.otur)*.5)*yk(Z.otur+1,Z.otur+3,t);poz.basX=bx*(1-ot)+.16*poz.kalp;
    av.visible=t>Z.yuru-.05;if(av.visible){av.position.set(0,7.5*OL*1+bas2,z-.22*ot);av.rotation.y=Math.PI*(1-dn);av.updateMatrixWorld(true);uygula();
      const iy=yerIsik(tv.set(0,1.2,z),new T.Color()),b=(iy.r+iy.g+iy.b)/3;an.intensity=1.0+3.6*b;yer2.intensity=.65+1.5*b;ark.intensity=2.9*kp*(1-.62*ot);dol.intensity=.35+1.15*bk;
      an.position.set(-1.2,4,z-2.2+4.4*dn);an.target.position.set(0,1,z);ark.position.set(.4,2.2,D+3);ark.target.position.set(0,1,z);dol.position.copy(cam.position).add(tv.set(.8,1.2,0));dol.target.position.set(0,1,z)}
    agol.visible=ugol.visible=av.visible;agol.position.set(0,bas2+.03,z-.22*ot);agol.scale.setScalar(1+.75*ot);ugol.position.set(0,.028,z-1.15);ugol.material.opacity=.75*kp*(1-yk(2.2,1.0,z));
    // sazendeler: çalar, salınır, oyuncu geçerken ve oturunca eğilir
    for(const q of saz){const[a,b]=SAL[q.k],rad=Math.PI/180,eg=u=>u<0||u>2.6?0:yk(0,.7,u)*(1-yk(1.5,2.6,u)),sel=Math.max(eg(t-q.gec+.5),1.15*eg((t-Z.selam-q.f*.05)/1.25));
      q.bel.rotation.z=-(a*Math.sin(t*2*Math.PI/b+q.f)+17*sel)*rad;q.bas.rotation.z=-(1.8*a*.5*Math.sin(t*2*Math.PI/b+q.f-.7)+9*sel)*rad;const c=CAL[q.k];if(c)q.cal.position[c[0]]=c[1]*BR*Math.sin(t*2*Math.PI/c[2]+q.f)*(1-.8*sel);q.bel.scale.y=1+.006*Math.sin(t*1.7+q.f);
      q.g.rotation.y=Math.atan2(cam.position.x-q.g.position.x,cam.position.z-q.z);q.g.renderOrder=0;const uz=Math.hypot(cam.position.x-q.g.position.x,cam.position.z-q.z);q.don.traverse(m=>{if(m.isMesh)m.renderOrder=1000-uz*50+m.position.z*400})}
    for(const s of toz){const u=s.userData;s.position.set(u.x+.25*Math.sin(t*.23+u.f),(u.y+t*u.h)%3.6+.2,u.z+.2*Math.sin(t*.17+u.f*2));s.material.opacity=(.14+.16*Math.sin(t*.9+u.f))*Math.min(1,top/8)}
    const yt=t-Z.selam-.8;yaprak.visible=yt>0;if(yt>0){for(let i=0;i<YN;i++){const b=yb[i],y0=4.3-((yt*b.h+b.f*.22)%4.6);const gorun=yt*b.h>(b.f*.22)%4.6-0||yt>5;yp.position.set(b.x+.28*Math.sin(yt*.9+b.g),y0,b.z+.18*Math.cos(yt*.7+b.g));yp.rotation.set(yt*1.4+b.g,yt*.9+b.d,yt*.6);yp.scale.setScalar(y0<.02?0:gorun?1:Math.min(1,yt/3));yp.updateMatrix();yaprak.setMatrixAt(i,yp.matrix)}yaprak.instanceMatrix.needsUpdate=true}
    R.toneMappingExposure=1.12;R.render(sc,cam)};
  // sazendenin yanından geçiş anı
  for(const q of saz)q.gec=Z.yuru+.45+(YOL0-q.z)/Z.hiz;

  // ── Oynatma ──
  let t=0,sonra=0,oynuyor=false,bitti=false,rid=0,soyle=false;
  const yazilar=()=>{if(bitti)return;bitti=true;golge.style.opacity=1;[...yazi.children].forEach((d,i)=>setTimeout(()=>d.classList.add('ac'),[300,1300,3000,3500,4700,5600][i]));setTimeout(()=>dev.classList.add('ac'),7200)};
  const dongu=n=>{if(!oynuyor)return;rid=requestAnimationFrame(dongu);if(n-sonra<30)return;const d=Math.min(.1,(n-sonra)/1000);sonra=n;t+=d;kare(t);ciz(t);perde.style.opacity=1-yk(0,1.6,t);if(t>Z.otur&&!soyle){soyle=true;haber('oturdu');ipucu.style.opacity=0}if(t>Z.yazi)yazilar()};
  const git=x=>{t=x;kare(t);ciz(t)};
  const basla=()=>{cancelAnimationFrame(rid);t=0;bitti=soyle=false;dev.classList.remove('ac');golge.style.opacity=0;[...yazi.children].forEach(d=>d.classList.remove('ac'));ipucu.style.opacity=1;oynuyor=true;sonra=performance.now()-33;rid=requestAnimationFrame(dongu)};
  const dur=()=>{oynuyor=false;cancelAnimationFrame(rid)};
  // dokununca: oturduğu ana atlar (yarım saniyelik karartmayla); yazılar gelirken dokununca hepsi görünür
  el.addEventListener('click',e=>{if(e.target===dev){dev.classList.remove('ac');dur();haber('devam');return}if(!oynuyor||t<.6)return;if(t<Z.otur){perde.style.transition='opacity .35s';perde.style.opacity=1;const h=t;setTimeout(()=>{t=Math.max(h,Z.otur-.2);setTimeout(()=>{perde.style.transition=''},400)},350)}else if(bitti)[...yazi.children,dev].forEach(d=>d.classList.add('ac'));else if(t<Z.yazi-.3)t=Math.max(t,Z.yazi-.3)});
  const komut=(m,muzik)=>{if(m==='basla'){yazi.lastChild.textContent=typeof muzik==='string'?muzik.slice(0,120):'';basla()}else if(m==='dur')dur()};window.__toren=komut;
  addEventListener('message',e=>{if(e.origin!==location.origin&&e.origin!=='null'&&e.origin!=='')return;let m=e.data;try{if(typeof m==='string')m=JSON.parse(m)}catch{return}if(m?.toren)komut(m.toren,m.muzik)});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){if(oynuyor)cancelAnimationFrame(rid)}else if(oynuyor){sonra=performance.now()-33;rid=requestAnimationFrame(dongu)}});

  // Hazırlık: gölgelendiriciler derlenir, telefonun hızı ölçülür; yavaşsa piksel düşer, çok yavaşsa uygulama eski töreni oynatır
  await Promise.race([Promise.all(['800 40px Figtree','900 40px Figtree'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,1500))]).catch(()=>{});
  git(Z.selam+3);git(Z.yuru+4);
  const gl=R.getContext(),pk=new Uint8Array(4),olc=()=>{const a=performance.now();for(let i=0;i<4;i++){git(Z.yuru+4+i*.03);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pk)}return(performance.now()-a)/4};
  olc();let ms=olc();while(ms>24&&piksel>.8){piksel=Math.max(.75,piksel*.75);boyut();ms=olc()}
  if(ms>48){piksel=.55;boyut();ms=olc()}
  // Tek ölçüme güvenilmez: sahne yüklenirken telefon meşgulse hızlı telefon da yavaş görünür (Burak, 26 Aralık 2026: avatarı olan öğrencide eski tören çıktı)
  for(let k=0;k<3&&ms>70&&!UY.sinama;k++){await new Promise(r=>setTimeout(r,700));ms=Math.min(ms,olc())}
  // Oyun sonu resimleri kapıdan da çekilir (10'da 10 olmayınca oyuncu kapı dibinde kalır): baş köşenin arkasındaki duvar yalnız burada
  const kapidan=()=>{if(kapidan.g)return;kapidan.g=1;const w=-2.05,h=hatem('#263a6c','#5478bd','#d2a144');h.repeat.set(YAN,TAV*.5);const c2=cini.clone();c2.repeat.set(YAN*2,1);c2.needsUpdate=true;
    pisir(ekle(new T.PlaneGeometry(YAN*2,TAV,34,24),duz({map:h}),0,TAV/2,w));pisir(ekle(new T.PlaneGeometry(YAN*2,.95,30,4),duz({map:c2}),0,.475,w+.03));kutu(YAN*2,.08,.10,altin,0,.98,w+.05,[30,1,1]);kutu(YAN*2,.14,.14,altin,0,TAV-.32,w+.05,[30,1,1]);
    const n=new T.Mesh(new T.ShapeGeometry(kemer(2.1,2.65),24),duz({fog:false,color:'#c9d2ff',map:doku(512,640,(x,a,b)=>{const g=x.createLinearGradient(0,0,0,b);g.addColorStop(0,'#0a1540');g.addColorStop(.7,'#2f4c92');g.addColorStop(1,'#7a80bd');x.fillStyle=g;x.fillRect(0,0,a,b);x.fillStyle='#fff';for(let i=0;i<110;i++){x.globalAlpha=ras()*.8;x.fillRect(ras()*a,ras()*b*.7,2.4,2.4)}x.globalAlpha=1;x.save();x.beginPath();x.arc(300,205,46,0,7);x.fillStyle='#ffeec2';x.fill();x.globalCompositeOperation='source-over';x.beginPath();x.arc(320,192,42,0,7);x.fillStyle='#152453';x.fill();x.restore();x.fillStyle='#0b1230';const t=b*.93;x.fillRect(0,t,a,b);for(const[c,r]of[[256,74],[160,38],[352,38]]){x.beginPath();x.arc(c,t,r,Math.PI,0);x.fill()}for(const c of[62,450]){x.fillRect(c-7,b*.56,14,b*.4);x.beginPath();x.moveTo(c-7,b*.56);x.lineTo(c,b*.48);x.lineTo(c+7,b*.56);x.fill()}})}));
    {const u=n.geometry.attributes.uv,p=n.geometry.attributes.position;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/2.1+.5,p.getY(i)/2.65)}n.position.set(0,1.16,w+.02);sc.add(n);
    const p=kemer(2.18,2.72).getPoints(22).map(q=>V(q.x,q.y,0));pisir(ekle(boru(p,.055),duz({}),0,1.13,w+.04),altin);kutu(2.36,.13,.14,altin,0,1.13,w+.06,[16,1,1]);for(const x of[-.35,.35])kutu(.03,2.2,.03,altin,x,2.2,w+.05,[1,14,1]);for(const y of[1.95,2.75])kutu(2.05,.03,.03,altin,0,y,w+.05,[14,1,1]);
    for(const q of saz)q.don.scale.x*=-1;eskiGuc=-1};
  git(0);if(UY.sinama)window.__tr={kapidan,git0:git,av,yaprak,cam,sc,R,ozel:(t,a,b,f=30)=>{cam.position.set(...a);ciz(t);cam.position.set(...a);cam.fov=f;cam.updateProjectionMatrix();cam.lookAt(...b);for(const q of saz){q.bel.rotation.z=q.bas.rotation.z=0;q.cal.position.set(0,0,0);q.g.rotation.y=Math.atan2(cam.position.x-q.g.position.x,cam.position.z-q.z)}R.render(sc,cam);return R.domElement.toDataURL('image/jpeg',.9)},Z,git:x=>{git(x);perde.style.opacity=0;return R.domElement.toDataURL('image/jpeg',.9)},ms,piksel,basla,yazilar,poz};
  haber(ms>70&&!UY.sinama?'zayif':'hazir');if(UY.dene)basla();
}
