// Avludaki mangal köşesi (Burak, 2 Ocak 2027): odunluk, mangal, yanında masa, buzdolabı. Durumu ev.js verir (W.mangal), burası yalnız gösterir.
// ates: 0 boş, 1 odun dizili, 2 alev, 3 köz · tur/asama: takımdaki kebap ve yeri (1 masada şişlendi, 2 mangalda, 3 pişti) · t1,n1,t2,n2: servis tabakları
import {MANGAL,TEZGAH,EN,BOY} from './ev-oda.js?v=7';
import {birlestir} from './ev-avlu.js?v=1';
export const DOLAP={x:-5.75,z:BOY+.5}, ODUNLUK={x:-6.05,z:BOY+4.5}, SIS=6, BARDAK5=5, GRY=.80, MASY=.78;
export function mangalKur({T,g:av,doku,mat,ekle,kutu,torna,MT,Y,ayran,ad}){
  const{koyu,ahsap,pirinc,porse}=MT,sabit=new T.Group();av.add(sabit);const E=Y.E;
  // ── Odunluk ──
  {const g=new T.Group();g.position.set(ODUNLUK.x,0,ODUNLUK.z);sabit.add(g);for(const e of[-1,1])kutu(.06,.95,.06,koyu,.1,.47,e*.52,g);for(let j=0;j<8;j++)for(let i=0;i<10-(j>5?j-4:0);i++)Y.odun(g,0,.06+j*.095,-.45+i*.1+(j%2)*.03,0,.5+.06*((i*7+j)%3),.046)}
  // ── Mangal ──
  const mg=new T.Group();mg.position.set(MANGAL.x,0,MANGAL.z);mg.userData.is='mangal';av.add(mg);const dem=mat('#2c2b2d',{metalness:.5,roughness:.55}),ms=new T.Group();mg.add(ms);
  kutu(1.06,.02,.42,dem,0,.60,0,ms);for(const e of[-1,1]){kutu(1.06,.17,.02,dem,0,.69,e*.205,ms);kutu(.02,.17,.42,dem,e*.53,.69,0,ms);for(const k of[-1,1])kutu(.03,.6,.03,dem,e*.47,.3,k*.17,ms);ekle(new T.TorusGeometry(.05,.008,6,14),dem,e*.56,.72,0,ms,Math.PI/2)}kutu(.98,.02,.34,dem,0,.22,0,ms);birlestir(T,ms);
  const odn=new T.Group();mg.add(odn);for(let i=0;i<8;i++)Y.odun(odn,(i%4-1.5)*.24,.645+(i>3?.07:0),i>3?0:(i%2?.07:-.07),i>3?1.5:.1*(i%3-1),i>3?.30:.34,.034);
  const kozD=doku(256,128,(x,w,h)=>{x.fillStyle='#1a0d08';x.fillRect(0,0,w,h);for(let i=0;i<260;i++){const X=Math.random()*w,Z=Math.random()*h,r=5+Math.random()*9;const q=x.createRadialGradient(X,Z,1,X,Z,r);q.addColorStop(0,Math.random()<.6?'#ffb347':'#ff6a1e');q.addColorStop(.6,'#c5300c');q.addColorStop(1,'#3a140a00');x.fillStyle=q;x.beginPath();x.arc(X,Z,r,0,7);x.fill()}for(let i=0;i<160;i++){x.fillStyle=`rgba(200,195,190,${Math.random()*.3})`;x.fillRect(Math.random()*w,Math.random()*h,3+Math.random()*7,2+Math.random()*4)}}),kozM=new T.MeshBasicMaterial({map:kozD,transparent:true}),koz=E(new T.PlaneGeometry(1.0,.38,20,8),kozM,0,.665,0,mg,0,-Math.PI/2);{const p=koz.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.random()*.035)}
  const alD=doku(64,128,(x,w,h)=>{const q=x.createRadialGradient(w/2,h*.78,2,w/2,h*.6,h*.55);q.addColorStop(0,'rgba(255,250,215,1)');q.addColorStop(.25,'rgba(255,200,80,.95)');q.addColorStop(.6,'rgba(255,110,30,.55)');q.addColorStop(1,'rgba(200,40,10,0)');x.fillStyle=q;x.beginPath();x.moveTo(w/2,4);x.bezierCurveTo(w*.75,h*.35,w,h*.6,w*.8,h*.9);x.quadraticCurveTo(w/2,h*1.03,w*.2,h*.9);x.bezierCurveTo(0,h*.6,w*.25,h*.35,w/2,4);x.fill()}),alev=[];for(let i=0;i<8;i++){const q=new T.Sprite(new T.SpriteMaterial({map:alD,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));q.center.set(.5,0);q.userData={x:(i-3.5)*.125,f:i*1.7,b:.34+.2*(1-Math.abs(i-3.5)/4)};mg.add(q);alev.push(q)}
  const duD=doku(64,64,x=>{const q=x.createRadialGradient(32,32,2,32,32,30);q.addColorStop(0,'rgba(235,230,225,.6)');q.addColorStop(1,'rgba(235,230,225,0)');x.fillStyle=q;x.fillRect(0,0,64,64)}),duman=[...Array(9)].map((_,i)=>{const q=new T.Sprite(new T.SpriteMaterial({map:duD,transparent:true,depthWrite:false,opacity:0}));q.userData.f=i/9;mg.add(q);return q});
  // ── Masa ──
  const ms2=new T.Group();ms2.position.set(TEZGAH.x,0,TEZGAH.z);ms2.userData.is='masa';av.add(ms2);const mk=new T.Group();ms2.add(mk);
  kutu(1.06,.04,.72,ahsap,0,.74,0,mk);for(const a of[-1,1])for(const b of[-1,1])kutu(.06,.72,.06,koyu,a*.47,.36,b*.3,mk);kutu(1.0,.03,.05,koyu,0,.25,0,mk);
  E(new T.PlaneGeometry(1.0,.66),mat('#fff',{roughness:1,map:doku(256,170,(x,w,h)=>{x.fillStyle='#f4ecd9';x.fillRect(0,0,w,h);for(let i=0;i<9;i++){x.fillStyle='rgba(40,92,120,.5)';x.fillRect(i*30,0,10,h);x.fillRect(0,i*30,w,10)}})}),0,.763,0,mk,0,-Math.PI/2);
  kutu(.30,.022,.44,koyu,-.34,.775,0,mk);for(let i=0;i<6;i++)E(new T.CylinderGeometry(.105,.105,.006,24),Y.lavM,.07+(i%2)*.006,.77+i*.007,.22,mk);// şiş tahtası, lavaş
  {const k=new T.Group();k.position.set(.43,.765,.24);mk.add(k);torna([[0,0],[.035,0],[.04,.09],[.036,.09],[.032,.01]],porse,0,0,0,k);for(let i=0;i<5;i++){const q=E(new T.BoxGeometry(.006,.16,.004),Y.celik,(i-2)*.011,.10,.005*(i%2),k);q.rotation.z=(i-2)*-.1}}birlestir(T,mk);
  const TAB=[[.05,-.15],[.30,-.15]].map(([x,z])=>{const g=new T.Group();g.position.set(x,.765,z);ms2.add(g);const q=Y.tabak(1.25);g.add(q);const L=new T.Group();g.add(L);return{g,L,k:''}});
  const BAR=[...Array(BARDAK5)].map((_,i)=>{const b=ayran();b.position.set(.235+(i%3)*.075-(i>2?.0:0),.764,.10+(i/3|0)*.085);ms2.add(b);return b});
  const testi=new T.Group();testi.rotation.order='YXZ';av.add(testi);torna([[0,0],[.045,0],[.085,.05],[.1,.1],[.085,.15],[.045,.195],[.036,.225],[.048,.26],[.042,.262],[.03,.228]],mat('#b3623a',{roughness:.75}),0,0,0,testi,26).castShadow=false;E(new T.TorusGeometry(.055,.011,8,20,Math.PI*1.1),mat('#a7552f'),-.062,.175,0,testi,0,0,Math.PI*.42);E(new T.ConeGeometry(.02,.045,10,1,true),mat('#a7552f'),.048,.252,0,testi,0,0,-1);const TEV=new T.Vector3(TEZGAH.x+.04,.765,TEZGAH.z+.03);
  const akis=E(new T.CylinderGeometry(.006,.004,1,8),mat('#fbfaf3'),0,0,0,av);akis.visible=false;
  // ── Buzdolabı ──
  const dg=new T.Group();dg.position.set(DOLAP.x,0,DOLAP.z);dg.userData.is='dolap';av.add(dg);const mint=mat('#7fb8a8',{roughness:.3,envMapIntensity:.8}),ak=mat('#eef1ef',{roughness:.4,emissive:'#cfe6ff',emissiveIntensity:0}),G=new T.Group();dg.add(G);
  kutu(.72,1.62,.03,mint,0,.86,-.3,G);for(const e of[-1,1])kutu(.03,1.62,.6,mint,e*.345,.86,0,G);kutu(.72,.03,.6,mint,0,1.665,0,G);kutu(.72,.03,.6,mint,0,.06,0,G);kutu(.66,1.56,.02,ak,0,.86,-.27,G).castShadow=false;for(const y of[.45,.82,1.2])kutu(.64,.014,.5,ak,0,y,0,G).castShadow=false;for(const a of[-1,1])for(const b of[-1,1])E(new T.CylinderGeometry(.02,.02,.05,8),pirinc,a*.3,.025,b*.24,G);
  for(let i=0;i<6;i++){const q=Y.malzeme(i+1);q.scale.setScalar(.72);q.position.set(i%2?.16:-.16,[.46,.83,1.21][i>>1]+.01,.02);dg.add(q)}
  const kapi=new T.Group();kapi.position.set(-.36,0,.31);dg.add(kapi);kutu(.72,1.62,.05,mint,.36,.86,0,kapi);kutu(.66,1.5,.03,ak,.36,.86,-.03,kapi).castShadow=false;kutu(.03,.34,.04,pirinc,.66,1.0,.05,kapi).castShadow=false;kutu(.2,.045,.01,pirinc,.36,1.5,.03,kapi).castShadow=false;birlestir(T,G);
  // ── Şiş takımı: aynı nesneler masadan mangala, oradan tabağa ──
  const TAK=new T.Group();av.add(TAK);let tak='',M={ates:0,tur:0,asama:0,t1:0,n1:0,t2:0,n2:0,testi:0},SL=[],as0=0,asT=0,dolU=0,mU=0;
  const takKur=()=>{const k=M.asama?M.tur+'/'+(M.asama==3?1:0):'';if(k==tak)return;tak=k;TAK.clear();SL=[];if(!k)return;for(let i=0;i<SIS;i++){const s=Y.sisler(M.tur,M.asama==3?1:0);TAK.add(s);SL.push(s)}};
  const durum=m=>{if(m.asama!=M.asama){as0=M.asama;asT=0}M={...m};takKur();for(const[i,t,n]of[[0,M.t1,M.n1],[1,M.t2,M.n2]]){const B=TAB[i],k=t+'/'+n;if(B.k==k)continue;B.k=k;B.L.clear();for(let j=0;j<n;j++){const s=Y.sisler(t,1);s.scale.setScalar(.56);s.position.set((j%3-1)*.042,.026+(j/3|0)*.026,0);s.rotation.y=.08*(j%3-1);B.L.add(s)}}testi.visible=!!M.testi;odn.visible=M.ates==1||M.ates==2};
  const yer=(a,i,t)=>a>=2?[MANGAL.x-.40+i*.16,GRY,MANGAL.z,0,a==2?t*.0:0]:[TEZGAH.x-.44+i*.04,MASY+.02+(i%2)*.004,TEZGAH.z,0,0];
  /** kare: eli mangal/masa üstünde olan var mı, şişleme ilerlemesi sap (0–1), dolap açık mı, bardak: elde kaç bardak var, dok: testiden döken */
  const kare=(t,dt,{sap=-1,dolapAc=false,elde=0,dok=null,yelpaze=0})=>{asT+=dt;
    dolU+=((dolapAc?1:0)-dolU)*Math.min(1,6*dt);kapi.rotation.y=-1.75*dolU;ak.emissiveIntensity=.55*dolU;
    koz.visible=M.ates>=2;mU+=((M.ates==3?1:M.ates==2?.45:0)-mU)*Math.min(1,1.2*dt);const par=1+.10*Math.sin(t*3)+.5*yelpaze*Math.abs(Math.sin(t*9));kozM.color.setRGB(Math.min(1.7,mU*1.35*par),Math.min(1.5,mU*1.2*par),mU);odn.scale.y=M.ates==2?1:1;
    for(const q of alev){const u=q.userData,v=M.ates==2?1:M.ates==3?.16+.5*yelpaze*Math.abs(Math.sin(t*9+u.f)):0;u.v=(u.v||0)+(v-(u.v||0))*Math.min(1,2*dt);q.visible=u.v>.03;const b=u.b*u.v*(1+.24*Math.sin(t*9+u.f)+.14*Math.sin(t*17+u.f*2));q.scale.set(.2*(.5+.5*u.v),b,1);q.position.set(u.x+.014*Math.sin(t*5+u.f),.66,.05*Math.sin(u.f*3))}
    const ds=M.asama==2?1:M.ates==2?.6:M.asama==3?.5:0;for(const q of duman){const u=(t*.22+q.userData.f)%1;q.visible=ds>0;q.position.set(.3*Math.sin(q.userData.f*40)+.12*Math.sin(t+q.userData.f*9),.8+u*1.5,.05*Math.sin(t*1.3+q.userData.f*7));q.scale.setScalar(.14+u*.6);q.material.opacity=ds*.42*Math.sin(u*Math.PI)}
    SL.forEach((s,i)=>{const a=yer(M.asama,i,t),b=yer(as0||1,i,t),u=Math.min(1,Math.max(0,asT*1.1-i*.10)),e=u*u*(3-2*u);s.position.set(b[0]+(a[0]-b[0])*e,b[1]+(a[1]-b[1])*e+Math.sin(u*Math.PI)*.16*(as0&&as0!=M.asama&&(as0<2)!=(M.asama<2)?1:0),b[2]+(a[2]-b[2])*e);
      s.rotation.z=M.asama==2?Math.PI*(Math.floor((asT+i*.25)/4)+Math.min(1,((asT+i*.25)%4)/.5)):0});
    TAK.visible=!!M.asama;BAR.forEach((b,i)=>{b.visible=i>=elde});
    if(dok){testi.position.lerp(dok.p,.35);testi.rotation.y+=(dok.y-testi.rotation.y);testi.rotation.z+=(-dok.e-testi.rotation.z)*.35;akis.visible=!!dok.b;if(dok.b){const u=testi.localToWorld(new T.Vector3(.075,.262,0)),h=Math.max(.02,u.y-dok.b.y);akis.position.set((u.x+dok.b.x)/2,dok.b.y+h/2,(u.z+dok.b.z)/2);akis.scale.y=h}}else{testi.position.lerp(TEV,.2);testi.rotation.y*=.8;testi.rotation.z*=.7;akis.visible=false}
    return mU};
  birlestir(T,sabit);durum(M);testi.position.copy(TEV);
  return{durum,kare,isi:()=>mU,testiKulp:()=>{testi.updateMatrixWorld(true);return{p:testi.localToWorld(new T.Vector3(-.115,.17,0)),a:new T.Vector3(0,1,0).transformDirection(testi.matrixWorld)}}}}
