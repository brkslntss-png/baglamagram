// Saz evinin etkinlikleri (Burak, 2 Ocak 2027): halay, közde mısır, kahve ve fal, mangal sofrası (dürüm, çatal, ayran), kedi, kolonya, hediye, salıncak.
// Herkesin tek bir "elindeki iş"i vardır: k.is=[tür, veri]; ağda 4+11 bit gider (ev-hal.js). Ortak şeyler W'dedir (ev.js), sayaçlıdır.
import {t} from './dil.js';
import {it,YER,EN,BOY,KAPIX,MEYDAN,MANGAL,TEZGAH,SALINCAK,OCAK} from './ev-oda.js?v=7';
import {esyaKur,KEBAP,HEDIYE} from './ev-esya.js?v=1';
import {mangalKur,DOLAP,ODUNLUK,SIS,GRY,MASY} from './ev-mangal.js?v=1';
import {kediKur} from './ev-kedi.js?v=1';
import {HALAY,vurus,adim,halka} from './ev-halay.js?v=1';
export const IS={HALAY:1,MISIR:2,KAHVE:3,DURUM:4,CATAL:5,BARDAK:6,IKRAM:7,MALZEME:8,KEDI:9,KUTU:10,ODUN:11};
// Gizli hareketler: ev.js HAREKET dizisinin sonuna bu sırayla eklenir (ağdaki sayı değişmesin, sona eklenir)
export const EKHAR=[['isir',1.9],['yudum',2.6],['sapla',6],['uzan',1.3],['kolonya',4.2],['it',1.1],['sallan',1.2],['sev',3],['kap',1.3],['doldur',3.4],['yelle',4],['koy',1.2]].map(([a,s])=>[a,s,()=>({})]);
const H0=9, ISIR=9,YUDUM=10,SAPLA=11,UZAN=12,KOLONYA=13,IT=14,SALLAN=15,SEV=16,KAP=17,DOLDUR=18,YELLE=19,KOY=20;
export const HR={ISIR,YUDUM,SAPLA,UZAN,KOLONYA,IT,SALLAN,SEV,KAP,DOLDUR,YELLE,KOY};
const TESTI=7, KOZSN=16, PISSN=18, MISSN=13, KAHSN=12;
const FAL=['Yol görünüyor, sonu düğün evine çıkıyor.','Bir kuş var, ağzında haber taşıyor. Üç vakte kadar duyarsın.','Telefon bekliyorsun, çalacak ama sen sessizde tutmuşsun.','Balık çıktı, kısmetin bol. Kesen de, sofran da dolacak.','Fincanın dibinde bir bağlama var, yeni bir türkü öğreneceksin.','Sana göz eden biri var, adının içinde A harfi geçiyor.','Dağ gibi dert gördüm, arkasından güneş doğmuş. Hafifleyeceksin.','Kapıda misafir bekliyor, çayı şimdiden koy.','İki yol çıktı. Kalbin hangisini diyorsa o.','Uzun boylu biri senden söz ediyor, güzel söylüyor.','Bir zarf görüyorum, içinden sevinç çıkıyor.','Nazar değmiş, şu kolonyadan biraz sür.','Kalabalık bir sofra var, başında sen oturuyorsun.','Sular durulmuş, için ferahlayacak.','At çıktı, muradın hızlı gelecek.','Kedi çıkmış, seni seven biri var ama nazlı.','Bu fincan kabarmış, parayı saklamayı öğren.','Halayın başını çekeceksin, mendili hazırla.','Yakında Fırat kıyısında bir çay içeceksin.','Bir kapı kapanmış, yanındaki açık duruyor. Dön bak.','Eski bir dost arayacak, küslük bitiyor.','Ay çıkmış, geceleri içine doğan doğru.','Anahtar gördüm, beklediğin iş açılıyor.','Kısmetin mangal dumanı gibi, nereye gitsen seni buluyor.'];
const yum=(a,b,x)=>{const q=Math.min(1,Math.max(0,(x-a)/(b-a)));return q*q*(3-2*q)};

export function etkinKur({T,O,OL,KISI,W,ben,C}){ // C: ev.js'in işleri
  const Y=esyaKur({T,doku:O.doku,mat:O.mat,ekle:O.ekle,torna:O.torna,MT:O.MT});
  const mgl=mangalKur({T,g:O.avlu.g,doku:O.doku,mat:O.mat,ekle:O.ekle,kutu:O.kutu,torna:O.torna,MT:O.MT,Y,ayran:()=>{const b=O.cig.ayran();b.userData.dolu(0);return b}});
  const kedi=kediKur({T,mat:O.mat,doku:O.doku,u:O.kok});
  // Hediye rafı: arka duvarda iki kat
  const raf=new T.Group();raf.position.set(4.35,0,-BOY);O.oda.add(raf);for(const y of[1.22,1.72]){O.kutu(1.12,.03,.24,O.MT.ahsap,0,y,.14,raf);for(const e of[-1,1])O.kutu(.03,.12,.2,O.MT.koyu,e*.46,y-.07,.12,raf)}const RAF=HEDIYE.map((_,i)=>{const g=Y.hediye(i);g.position.set((i%3-1)*.36,(i<3?1.735:1.235),.15);g.visible=false;raf.add(g);return g});let rafM=-1;
  const hediyeler=m=>{if(m==rafM)return;rafM=m;RAF.forEach((g,i)=>{g.visible=!!(m>>i&1)})};

  // ── Elindeki iş ──
  const is=k=>k.is?.[0]||0, veri=k=>k.is?.[1]||0;
  const isle=(k,tur,v=0)=>{if(is(k)==tur&&veri(k)==v)return;const eski=is(k);k.is=[tur,v];if(eski!=tur)k.isT=performance.now()/1000;k.isV=performance.now()/1000;if(k===ben){if(tur&&ben.el)C.elim(ben.el);C.yolla();C.ciz()}if(tur==IS.KAHVE&&v>>5==3&&k.falN!==v){k.falN=v;C.balon(k,t(FAL[v&31]||FAL[0]),11)}if(tur!=IS.KAHVE)k.falN=null};
  const birak=()=>isle(ben,0);
  const mesgul=()=>C.HAREKET.indexOf(ben.hr?.h)>=6, har=n=>C.hazirSoz(C.HAR0+n);
  const uz=(x,z)=>Math.hypot(ben.x-x,ben.z-z), avluda=()=>ben.z>BOY;
  const var_=(x,z,y,f)=>{const b=()=>{ben.yon=y;f()};if(uz(x,z)<.35&&ben.yer<0)b();else C.git(x,z,b)};
  const ONU={odun:[ODUNLUK.x+.95,ODUNLUK.z,-Math.PI/2],mangal:[MANGAL.x,MANGAL.z+.66,Math.PI],masa:[TEZGAH.x-.05,TEZGAH.z+.72,Math.PI],dolap:[DOLAP.x,DOLAP.z+.95,Math.PI]};
  const gitYap=(yer,h,sn,f)=>{C.ses();var_(...ONU[yer],()=>{har(h);setTimeout(()=>{if(!ben.hedef)f()},sn*1000)})};
  const M=()=>W.mangal, mdegis=p=>C.degis('mangal',p);

  // ── Halay ──
  let don=null,hS=null,hC=null,hSaat=0,hBek=false;const halayYer=()=>W.halay.t>2?MEYDAN:{x:0,z:-.35}, htur=()=>W.halay.t?(W.halay.t-1)%2+1:0, HR_=2.45;
  const dansci=()=>[...KISI.values()].filter(k=>is(k)==IS.HALAY).sort((a,b)=>veri(a)-veri(b)||(a.uid<b.uid?-1:1));
  const halayGir=()=>{if(!W.halay.t)return;C.ses();const n=dansci().filter(k=>k!==ben),no=n.length?veri(n[n.length-1])+1:0,A=adim(htur(),vurus(htur(),hSaat)),p=halka(halayYer(),HR_,A.yol,n.length);C.git(p.x,p.z,()=>{if(W.halay.t)isle(ben,IS.HALAY,no)})};
  const halayAc=tur=>{C.ses();const av=avluda();C.degis('halay',{t:tur+(av?2:0),b:Math.floor(Date.now()/1000)%256});halayGir()};
  const halayKapat=()=>{C.degis('halay',{t:0,b:0});if(is(ben)==IS.HALAY)birak()};
  const halaySes=dt=>{const T_=htur(),c=T_&&C.icerde()&&!document.hidden?T_:0;if(!hS&&c){hS=new Audio();hS.onended=()=>{hS.currentTime=0;hSaat=0;hS.play().catch(()=>{})}}
    const ad=c+'/'+W.halay.v;if(ad!=hC){const eskiT=hC?.[0];hC=ad;if(!c){hS?.pause();return}hS.src=new URL('konser/'+HALAY[c].dosya+'.m4a',import.meta.url).href;let g=(Math.floor(Date.now()/1000)%256-W.halay.b+256)%256;if(g>HALAY[c].sure-4)g=0;hSaat=g;const bas=()=>{try{if(g>2)hS.currentTime=g}catch{}};hS.onloadedmetadata=bas;try{navigator.audioSession&&(navigator.audioSession.type='playback')}catch{}hS.play().catch(e=>{if(e?.name=='NotAllowedError')hBek=true})}
    if(don!=null){hSaat=don;return}if(!T_)return;hSaat+=dt;if(hS&&!hS.paused&&hS.readyState>2){const d=hS.currentTime-hSaat;if(Math.abs(d)>.25)hSaat=hS.currentTime;else hSaat+=d*.08}else if(hSaat>HALAY[T_].sure)hSaat=0};
  addEventListener('click',()=>{if(hBek&&htur()&&hS){hBek=false;hS.play().catch(()=>{hBek=true})}},true);
  /** Halaydakinin yeri: true dönerse yürüme uygulanmaz */
  const yer=(k,dt)=>{if(is(k)!=IS.HALAY){k.hal=0;return false}if(!W.halay.t){if(k===ben)birak();return false}
    const L=dansci(),i=L.indexOf(k),A=k.dans=adim(htur(),vurus(htur(),hSaat-.04)),p=halka(halayYer(),HR_,A.yol,i);k.hi=i;k.hn=L.length;const dx=p.x-k.x,dz=p.z-k.z,u=Math.hypot(dx,dz);if(u>6&&k!==ben){k.x=p.x;k.z=p.z}else{const s=u<.3?Math.min(1,14*dt):Math.min(1,2.6*dt/u);k.x+=dx*s;k.z+=dz*s}
    k.hal=Math.min(1,(k.hal||0)+(u<.6?dt*1.5:0));k.yon=p.y;k.y+=Math.atan2(Math.sin(p.y-k.y),Math.cos(p.y-k.y))*Math.min(1,10*dt);k.siddet+=((u>.5?1:0)-k.siddet)*Math.min(1,10*dt);if(u>.5)k.adim+=2*dt;k.otur=0;return true};

  // ── Elde tutulanlar: ilk gerektiğinde kurulur ──
  const YAP={durum:Y.durum,catal:Y.catal,misir:Y.misir,cezve:Y.cezve,fincan:Y.fincan,kolonya:Y.kolonya,mendil:Y.mendil,odun:Y.kucakOdun,tabak:()=>{const g=Y.tabak(1.1);const L=new T.Group();g.add(L);g.userData.L=L;return g},yelpaze:()=>{const g=new T.Group();Y.E(new T.CylinderGeometry(.006,.006,.16,6),O.MT.ahsap,0,0,0,g,0,Math.PI/2);Y.E(new T.CircleGeometry(.085,18),O.mat('#d9b36a',{side:T.DoubleSide}),0,0,.15,g,Math.PI/2);return g}};
  const esya=(k,ad,nerede,yap=YAP[ad])=>{const H=k.es||(k.es={});if(!H[ad]){const g=yap(),b=k.b;g.scale.multiplyScalar(1/OL);if(nerede=='kucak'){g.position.set(0,-2.62,1.32).sub(b.K.gog.userData.y);b.K.gog.add(g)}else if(nerede=='kafa')b.K.gog.add(g);else{const[e,tu]=nerede.split('.');if(tu=='bardak'){g.rotation.x=Math.PI/2;g.position.z=-.17}b.EL[e][tu].g.add(g)}H[ad]=g}H[ad].userData.gor=1;return H[ad]};
  const AGIZ=[-.02,-.66,1.13], AGA=[.1,.30,-.95], DUR=[-.62,-2.15,1.0], DURA=[.15,.75,.62];
  /** Poz: p iskeletin pozu. Döner: {agz,cigne,hu,bardak} ya da null */
  const poz=(k,p,sn,o)=>{if(!k.b)return null;for(const a in k.es)k.es[a].userData.gor=0;let R=null;const tu=is(k),v=veri(k),hi=C.HAREKET.indexOf(k.hr?.h),hu=hi>=H0?(performance.now()-k.hr.t0)/1000:0,gt=performance.now()/1000-(k.isV||0),y=k.yer>=0?YER[k.yer]:null,sY=Math.sin(k.y),cY=Math.cos(k.y),dunya=(ile,sol,yk)=>new T.Vector3(k.x+sY*ile+cY*sol,yk,k.z+cY*ile-sY*sol);
    const isir=()=>{const on=hi==ISIR,ag=on?yum(.1,.65,hu)*(1-yum(1.05,1.6,hu)):0;return{on,ag,agz:on&&hu>.35&&hu<.95?2:0,cigne:on&&hu>1.0?1:0,hu}};
    if(tu==IS.HALAY&&k.dans){const A=k.dans,w=k.hal||0,M_=halayYer(),yr=q=>{const h=halka(M_,HR_,A.yol,q);return new T.Vector3(h.x-Math.sin(h.th)*(.16+A.sal),.74+Math.abs(A.sal)*.25+A.zip,h.z-Math.cos(h.th)*(.16+A.sal))},bas=k.hi==0,son=k.hi==k.hn-1;p.bacak={L:A.L.map(a=>a*w),R:A.R.map(a=>a*w)};p.egil+=A.egil*w;p.basZ+=.05*A.omuz*w;p.basY=bas?0:p.basY*.5;p.el={guc:w,dis:.35,geri:-.1,L:son?[.95,-2.55,-.35]:yr(k.hi+.5),R:bas?null:yr(k.hi-.5)};
      if(bas&&w>.05){const a=sn*6;p.tut={R:{el:'sap',p:[-1.05+.25*Math.cos(a),-.35+.18*Math.sin(a*.5),.35+.25*Math.sin(a)],a:[0,.6,.8],guc:w,dis:1.2}};const m=esya(k,'mendil','R.sap');m.position.set(0,0,0);m.rotation.x=Math.PI/2;m.userData.salla(sn)}k.zipH=A.zip*w;return{agz:1,cigne:0,hu:0}}
    k.zipH=0;if(p.bacak)p.bacak=null;
    if(tu==IS.DURUM||tu==IS.IKRAM){const T_=tu==IS.DURUM?v>>3:v&7,n=tu==IS.DURUM?v&7:7,d=esya(k,'durum','R.sap');d.userData.kur(T_,n);const q=isir(),ver=tu==IS.IKRAM?1:0;p.tut={R:{el:'sap',p:ver?[-.15,-1.9,1.75]:DUR,a:ver?[.5,.6,.4]:DURA,p2:AGIZ,a2:AGA,u:q.ag,dis:.8}};if(ver)p.egil+=.10;return q}
    if(tu==IS.CATAL){const T_=v>>3,n=v&7,c=esya(k,'catal','R.sap'),b=esya(k,'tabak','kucak');b.position.set(.30,-2.45,1.25).sub(k.b.K.gog.userData.y);if(b.userData.k!=v){b.userData.k=v;b.userData.L.clear();Y.lokmalar(T_,n,b.userData.L)}const q=isir();c.userData.lokma.visible=q.on&&hu<.95;p.el={L:[.42,-2.62,1.05],dis:.7};p.tut={R:{el:'sap',p:[-.25,-2.05,1.35],a:[.35,-.55,.75],p2:[-.02,-.72,1.25],a2:[.15,.35,-.9],u:q.ag,dis:.9}};return q}
    if(tu==IS.BARDAK){const dk=hi==DOLDUR,ag=hi==YUDUM?yum(.1,.9,hu)*(1-yum(1.7,2.4,hu)):0,eg=(.75+.3*(3-v)/3)*yum(.7,1.6,hu)*ag,sev=dk?yum(1.0,2.5,hu):hi==YUDUM?v/3-.33*yum(.9,1.6,hu)*(k.yuT===k.hr.t0?0:1):v/3;
      p.tut={L:{el:'bardak',p:dk?[.45,-2.35,1.45]:[.58,-2.25,1.05],a:[0,1,0],p2:[0,-.85,1.23],a2:[0,Math.cos(eg),-Math.sin(eg)],u:ag}};if(dk&&k.dkK)p.tut.R={el:'sap',p:k.dkK.p,a:k.dkK.a,guc:yum(.05,.5,hu)*(1-yum(2.8,3.3,hu)),dis:1};p.basX-=.14*ag;return{agz:ag>.5?1:0,cigne:0,hu:0,bardak:Math.max(0,sev)}}
    if(tu==IS.MISIR){const pis=v>>3,n=v&7,m=esya(k,'misir','R.sap');m.userData.kur(pis,n);if(!pis){const a=Math.sin(sn*.8);p.tut={R:{el:'sap',p:new T.Vector3(OCAK.x+(k.x>0?.24:-.24),.34,OCAK.z+.62),a:new T.Vector3(a*.1+(k.x>0?-.28:.28),.06,-1),dis:.9}};p.egil+=.22;p.basX+=.1;return{agz:0,cigne:0,hu:0}}const q=isir();p.tut={R:{el:'sap',p:DUR,a:[.5,.6,.5],p2:[-.42,-.72,1.18],a2:[1,.05,0],u:q.ag,dis:1}};if(q.on)p.basY+=.10*Math.sin(hu*9)*q.ag;return q}
    if(tu==IS.KAHVE){const as=v>>5,x=v&31;if(as==0){const c=esya(k,'cezve','R.sap');c.userData.kop(Math.min(1,gt/KAHSN)+.05*Math.sin(sn*9));p.tut={R:{el:'sap',p:new T.Vector3(OCAK.x+(k.x>0?.26:-.26),.30,OCAK.z+.62),a:new T.Vector3(k.x>0?-.25:.25,.02+.02*Math.sin(sn*2),-1),dis:.9}};p.egil+=.22;p.basX+=.1;return{agz:0,cigne:0,hu:0}}
      const f=esya(k,'fincan','R.bardak'),ag=hi==YUDUM?yum(.1,.9,hu)*(1-yum(1.7,2.4,hu)):0,eg=.6*yum(.7,1.6,hu)*ag;f.scale.setScalar(1.35/OL);f.userData.kur(as==1?x/3:0,as>1);const cevir=as==2?yum(0,.8,gt):0;p.tut={R:{el:'bardak',p:as==3?[-.15,-1.75,1.35]:[-.5,-2.2,1.1],a:[0,1,0],p2:[0,-.85,1.23],a2:[0,Math.cos(eg),-Math.sin(eg)],u:ag,dis:.8}};if(as==3)p.basX+=.28;if(cevir<1&&as==2)p.egil+=.06;return{agz:ag>.5?1:0,cigne:0,hu:0}}
    if(tu==IS.MALZEME||tu==IS.ODUN||tu==IS.KUTU){if(hi!=KOLONYA){let g;if(tu==IS.ODUN)g=esya(k,'odun','kucak');else if(tu==IS.KUTU)g=esya(k,'kutu'+(v&7),'kucak',()=>Y.kutuH(v&7));else if(v==TESTI)g=esya(k,'testi','kucak',()=>{const a=new T.Group(),q=O.torna([[0,0],[.045,0],[.085,.05],[.1,.1],[.085,.15],[.045,.195],[.036,.225],[.048,.26],[.042,.262]],O.mat('#b3623a'),0,-.12,0,a,24);q.castShadow=false;return a});else g=esya(k,'malz'+v,'kucak',()=>Y.malzeme(v));
        const gen=tu==IS.ODUN?.72:tu==IS.KUTU?.66:v==TESTI?.5:.98;p.el={L:[gen,-2.78,1.22],R:[-gen,-2.78,1.22],dis:.7};if(hi==UZAN||hi==KOY)p.egil+=.28*Math.sin(Math.min(1,hu/1.2)*Math.PI)}return{agz:0,cigne:0,hu:0}}
    if(tu==IS.KEDI){if(o==1)p.el={R:dunya(.16+.10*Math.sin(sn*1.9),-.04,y?.tur=='koltuk'?.78:.50),L:dunya(.10,.15,y?.tur=='koltuk'?.68:.42),dis:.7},p.egil+=.10,p.basX+=.25;else if(k.kediY)p.el={R:dunya(.42+.06*Math.sin(sn*3),-.05,.34),guc:1,dis:.5},p.egil+=.72,p.basX+=.1,p.bacak={L:[.9,.05,1.35],R:[.7,.05,1.25]};return{agz:1,cigne:0,hu:0}}
    // ── Elinde bir şey yokken yapılanlar ──
    if(hi==KOLONYA){const s=esya(k,'kolonya','R.sap'),ag=yum(.2,.8,hu)*(1-yum(3.2,3.9,hu)),eg=yum(.9,1.4,hu)*(1-yum(2.4,2.9,hu));p.tut={R:{el:'sap',p:[-.1,-1.75,1.75],a:[.15,Math.cos(eg*2.1),Math.sin(eg*2.1)*.9+.05],guc:ag,dis:.9}};p.egil+=.12*ag;return{agz:1,cigne:0,hu:0}}
    if(k.koln){const u=sn-k.koln;if(u>4.6)k.koln=0;else{const ov=yum(.5,1.1,u)*(1-yum(4.0,4.5,u)),x=u>2.6?.10*Math.sin(u*14):0,a=u>2.6?.10:.24;p.el={L:[a,-1.95+x,1.45],R:[-a,-1.95-x,1.45],guc:ov,dis:.8};p.basX+=.16*ov;return{agz:u>3?1:0,cigne:0,hu:0}}}
    if(hi==SAPLA){const a=hu*4.2;p.el={L:new T.Vector3(TEZGAH.x-.34+.05,MASY+.07,TEZGAH.z+.17),R:new T.Vector3(TEZGAH.x-.34+.02*Math.sin(a),MASY+.07,TEZGAH.z+.05-.16*Math.abs(Math.sin(a))),guc:yum(0,.4,hu)*(1-yum(5.5,6,hu)),dis:.8};p.egil+=.26;p.basX+=.2;return{agz:0,cigne:0,hu:0}}
    if(hi==UZAN||hi==KOY||hi==KAP){const s=Math.sin(Math.min(1,hu/1.25)*Math.PI);p.el={R:[-.35,-1.95+(hi==UZAN?.5*s:-.3*s),1.75],L:hi==KAP?null:[.35,-1.95+(hi==UZAN?.3*s:-.3*s),1.7],guc:s,dis:.7};p.egil+=.22*s;return{agz:0,cigne:0,hu:0}}
    if(hi==IT){const s=Math.sin(Math.min(1,hu/1.0)*Math.PI);p.el={L:[.5,-1.7,1.0+1.0*s],R:[-.5,-1.7,1.0+1.0*s],guc:yum(0,.2,hu)*(1-yum(.8,1.1,hu)),dis:.9};p.egil+=.25*s;return{agz:1,cigne:0,hu:0}}
    if(hi==YELLE){esya(k,'yelpaze','R.sap');const a=Math.sin(sn*9);p.tut={R:{el:'sap',p:[-.35+.18*a,-2.1,1.55],a:[.35*a,.25,.9],guc:yum(0,.3,hu)*(1-yum(3.5,4,hu)),dis:.9}};p.egil+=.14;return{agz:0,cigne:0,hu:0}}
    // salıncak: ipleri tutar
    if(y?.yer=='salincak'&&o>.5){const s=sal.a;const sy=salYer(1.02),ip=z=>{const q=dunya(.0,z,1.02);q.x+=sy.dx;q.y+=sy.dy;return q};p.el={L:ip(.30),R:ip(-.30),dis:1,geri:-.4};p.egil+=-.10+.10*Math.sin(s);p.bacak=null;k.salP=s;return{agz:Math.abs(sal.v)>.9?1:0,cigne:0,hu:0}}
    return R};
  const gizle=k=>{for(const a in k.es)k.es[a].visible=!!k.es[a].userData.gor};

  // ── Salıncak: sarkaç; itince ya da sallanınca hız alır ──
  const sal={a:0,v:0};/** Salıncaktakinin h yüksekliğindeki noktası (dururken) ne kadar kaydı */const salYer=(h=.42)=>{const L=O.avlu.SY+.42-h;return{a:sal.a,dx:-Math.sin(sal.a)*L,dy:L-Math.cos(sal.a)*L}};
  const hareket=(k,n)=>{ // herkeste çalışan hareketler
    if(n==IT||n==SALLAN){const b=[...KISI.values()].some(q=>q.yer>=0&&YER[q.yer].yer=='salincak');if(b)setTimeout(()=>{const y=sal.v>=0?1:-1;sal.v+=y*(n==IT?1.15:.7);sal.v=Math.max(-1.5,Math.min(1.5,sal.v))},n==IT?450:150)}
    if(n==KOLONYA){let e=null,u=2.6;for(const q of KISI.values())if(q!==k){const d=Math.hypot(q.x-k.x,q.z-k.z);if(d<u){u=d;e=q}}if(e){e.koln=performance.now()/1000+.6;k.kolH=e;setTimeout(()=>{if(KISI.has(e.uid))C.balon(e,t('Mis gibi!'),3)},3600)}}};

  // ── Her kare ──
  const YOLK=[[1.15,-3.3],[0,1.95],[-1.25,2.1],[-4.9,2.5],[4.4,4.2],[2.1,.5],[1.5,4.4],[1.1,8.2],[-2.3,9.4],[3.0,-4.2]];let bT=0,boS=0,mT=0,pT=0,ikT=0,isU=0;
  const sur=(dt,sn)=>{halaySes(dt);const sim=performance.now()/1000;
    sal.v+=(-3.35*Math.sin(sal.a)-.16*sal.v)*dt;sal.a+=sal.v*dt;O.avlu.sal.rotation.z=-sal.a;
    // ev sahibinin saatleri: odun köz olur, şişler pişer
    const m=M();if(C.evSahibi()){if(m.ates==2){if((mT+=dt)>KOZSN){mT=0;mdegis({ates:3});if(avluda())C.soyle(t('Köz hazır, şişleri dizebilirsin.'))}}else mT=0;if(m.asama==2&&m.ates==3){if((pT+=dt)>PISSN){pT=0;mdegis({asama:3});C.soyle(t('{ad} pişti!').replace('{ad}',t(KEBAP[m.tur])))}}else pT=0}
    // kendi işim
    const tu=is(ben),v=veri(ben),g=sim-(ben.isV||0);if(tu==IS.MISIR&&!(v>>3)&&g>MISSN){isle(ben,IS.MISIR,8+7);C.balon(ben,t('Mısır közlendi!'),4)}
    if(tu==IS.KAHVE){const a=v>>5;if(a==0&&g>KAHSN){isle(ben,IS.KAHVE,32+3);C.balon(ben,t('Köpüklü oldu!'),4)}if(a==3&&g>14)birak()}
    if(tu==IS.IKRAM){const h=C.uyeler()[v>>3],k=KISI.get(h);if(!k||Math.hypot(k.x-ben.x,k.z-ben.z)>4)isle(ben,IS.DURUM,(v&7)*8+7);else if(is(k)==IS.DURUM&&(k.isT||0)>(ben.isT||0))birak()}
    if(tu==IS.KUTU&&v>=8&&g>2.4)birak();
    const hi=C.HAREKET.indexOf(ben.hr?.h),hu=hi>=H0?(performance.now()-ben.hr.t0)/1000:0;
    if(hi==ISIR&&hu>.9&&ben.hr.t0!==isU){isU=ben.hr.t0;const n=v&7;if(n>1)isle(ben,tu,v-1);else{birak();C.balon(ben,t('Elinize sağlık!'),4)}}
    if(hi==YUDUM&&hu>1.6&&ben.hr.t0!==isU){isU=ben.hr.t0;if(tu==IS.BARDAK)v>1?isle(ben,tu,v-1):birak();if(tu==IS.KAHVE)isle(ben,tu,v-1)}
    for(const k of KISI.values())if(C.HAREKET.indexOf(k.hr?.h)==YUDUM&&(performance.now()-k.hr.t0)>1600)k.yuT=k.hr.t0;
    for(const k of KISI.values()){const q=is(k)==IS.KUTU&&veri(k)>=8;if(q&&!k.hed&&performance.now()/1000-(k.isV||0)>1.2){k.hed=true;C.balon(k,t('Evine hediyem olsun!'),4);if(C.evSahibi())C.hediyeAl(veri(k)&7)}if(!q)k.hed=false}
    // son dansçı da çıkınca müzik susar (en küçük uid'li kapatır)
    if(W.halay.t&&!dansci().length){if((boS+=dt)>9&&[...KISI.values()].filter(k=>!k.cirak).map(k=>k.uid).sort()[0]==ben.uid){boS=0;halayKapat()}}else boS=0;
    // mangal köşesi
    let sap=-1,ac=false,dok=null,yl=0,elde=0;for(const k of KISI.values()){const h=C.HAREKET.indexOf(k.hr?.h),q=h>=H0?(performance.now()-k.hr.t0)/1000:0;if(h==SAPLA)sap=q/6;if(h==UZAN&&Math.hypot(k.x-DOLAP.x,k.z-DOLAP.z)<1.4)ac=true;if(h==YELLE&&k.z>BOY)yl=1;if(is(k)==IS.BARDAK)elde++;
      if(h==DOLDUR&&k.b){k.b.av.updateMatrixWorld(true);const w=k.b.EL.L.bardak.g.localToWorld(new T.Vector3(0,0,.38)),d=yum(.9,1.3,q)*(1-yum(2.5,2.9,q)),r=yum(.1,.7,q)*(1-yum(2.8,3.3,q)),lx=Math.cos(k.y),lz=-Math.sin(k.y);if(r>.02){dok={p:new T.Vector3(w.x-lx*(.17+.105*d),.72+r*(w.y-.68),w.z-lz*(.17+.105*d)),y:k.y,e:1.12*d,b:d>.97?w:null};k.dkK=mgl.testiKulp()}}else k.dkK=null}
    const mu=mgl.kare(sn,dt,{sap,dolapAc:ac,elde,dok,yelpaze:yl});O.mangalIsi(mu);
    // kedi: seven varsa onun yanına, yoksa saate göre gezer
    let sv=null;for(const k of KISI.values())if(is(k)==IS.KEDI&&(!sv||(k.isT||0)<(sv.isT||0)))sv=k;let kuc=null,hd;if(sv){const s=Math.sin(sv.y),c=Math.cos(sv.y);if(sv.yer>=0&&sv.otur>.9){const kl=YER[sv.yer].tur=='koltuk';hd={x:sv.x+s*.5,z:sv.z+c*.5};if(Math.hypot(kedi.x-sv.x,kedi.z-sv.z)<.75||kedi.ku)kuc={p:new T.Vector3(sv.x+s*(kl?-.02:.13),kl?.535:.285,sv.z+c*(kl?-.02:.13)),y:sv.y}}else hd={x:sv.x+s*.46,z:sv.z+c*.46};sv.kediY=Math.hypot(kedi.x-hd.x,kedi.z-hd.z)<.35}
    else{const n=Math.floor(Date.now()/12000),h=Math.abs(Math.sin(n*127.1)*43758.5),i=Math.floor(h%1*YOLK.length);hd={x:YOLK[i][0]+.3*Math.sin(n*3),z:YOLK[i][1]+.25*Math.cos(n*5)};if(mu>.9&&n%3==0)hd={x:MANGAL.x+1.5,z:MANGAL.z+1.3}}const[hx,hz]=it(hd.x,hd.z);if(!sv)hd={x:hx,z:hz};kedi.kare(sn,dt,hd,kuc,C.yol);kedi.g.visible=O.gorunurMu(kedi.z)};

  // ── Düğmeler ──
  const yakin=()=>{let e=null,u=2.4;for(const q of KISI.values())if(q!==ben&&!q.cirak){const d=Math.hypot(q.x-ben.x,q.z-ben.z);if(d<u){u=d;e=q}}return e};
  const ocakta=f=>{if(!O.ocakVar()){C.soyle(t('Önce ocağı yak: Evi düzenle → Ocak.'));return}C.ses();C.yakinaOtur('ocak',f)};
  const misirAt=()=>ocakta(()=>isle(ben,IS.MISIR,7)), kahveYap=()=>ocakta(()=>isle(ben,IS.KAHVE,0));
  const kediSev=()=>{C.ses();isle(ben,IS.KEDI,0)}, kolonyaDok=()=>{if(is(ben))birak();if(!yakin()){C.soyle(t('Kolonya dökmek için birinin yanına git.'));return}const k=yakin();ben.yon=Math.atan2(k.x-ben.x,k.z-ben.z);har(KOLONYA)};
  const salin=()=>{C.ses();C.yakinaOtur('salincak',()=>har(SALLAN))};
  const malzemeAl=n=>gitYap('dolap',UZAN,.9,()=>isle(ben,IS.MALZEME,n));
  const dolapKarti=()=>{C.kart(t('Buzdolabı'),[...KEBAP.slice(1).map((a,i)=>C.dug(t(a),()=>{C.kartKapat();malzemeAl(i+1)})),C.dug(t('Ayran testisi'),()=>{C.kartKapat();malzemeAl(TESTI)})])};
  const servis=()=>{const m=M(),b=!m.n1?1:!m.n2?2:m.t1==m.tur?1:m.t2==m.tur?2:m.n1<=m.n2?1:2;mdegis({['t'+b]:m.tur,['n'+b]:SIS,tur:0,asama:0})};
  const tabaktan=(b,tur)=>{C.ses();var_(...ONU.masa,()=>{const m=M(),n=m['n'+b],T_=m['t'+b];if(!n)return;har(KOY);setTimeout(()=>{const q=M();if(!q['n'+b])return;mdegis({['n'+b]:q['n'+b]-1,...(q['n'+b]==1?{['t'+b]:0}:{})});isle(ben,tur,T_*8+(tur==IS.DURUM?7:5))},900)})};
  /** Alttaki satırlar: [[yazı, iş, öne çıkan]…] */
  const satir=()=>{const L=[],e=(a,f,b)=>L.push([a,f,b]),tu=is(ben),v=veri(ben),n=v&7,bos=f=>()=>{if(!mesgul()){C.ses();f()}},m=M(),hos=C.evSahibi();
    for(const k of KISI.values())if(k!==ben&&is(k)==IS.IKRAM&&C.uyeler()[veri(k)>>3]==C.BEN)e(t('{ad} sana dürüm uzatıyor: al').replace('{ad}',k.ad),()=>{const q=veri(k)&7;isle(ben,IS.DURUM,q*8+7)},1);
    if(tu==IS.HALAY){e(t('Halaydan çık'),()=>{const son=dansci().length<2;birak();const[x,z]=it(ben.x+Math.sin(ben.y)*.6,ben.z+Math.cos(ben.y)*.6);if(son)halayKapat();C.git(x,z)},1);return L}
    if(tu==IS.MISIR)v>>3?e(t('Isır')+' · '+n+'/7',bos(()=>har(ISIR)),1):0;if(tu==IS.DURUM){e(t('Isır')+' · '+n+'/7',bos(()=>har(ISIR)),1);const k=yakin();if(n==7&&k&&C.uyeler().includes(k.uid))e(t('{ad} için uzat').replace('{ad}',k.ad),()=>{ben.yon=Math.atan2(k.x-ben.x,k.z-ben.z);isle(ben,IS.IKRAM,C.uyeler().indexOf(k.uid)*8+(v>>3))})}
    if(tu==IS.CATAL)e(t('Çatalla ye')+' · '+n,bos(()=>har(ISIR)),1);if(tu==IS.BARDAK&&v)e(t('İç')+' · '+v+'/3',bos(()=>har(YUDUM)),1);if(tu==IS.IKRAM)e(t('Vazgeç'),()=>isle(ben,IS.DURUM,(v&7)*8+7));
    if(tu==IS.KAHVE){const a=v>>5,x=v&31;if(a==1&&x)e(t('Kahveden iç')+' · '+x+'/3',bos(()=>har(YUDUM)),1);if(a==1&&!x)e(t('Fincanı kapat'),()=>isle(ben,IS.KAHVE,64),1);if(a==2)e(t('Falına bak'),()=>isle(ben,IS.KAHVE,96+Math.floor(Math.random()*FAL.length)),1)}
    if(tu==IS.KEDI)e(t('Kediyi bırak'),birak,1);if(tu==IS.KUTU&&v<8)e(t('Hediyeyi ver'),()=>C.git(4.35,-BOY+.75,()=>{ben.yon=Math.PI;isle(ben,IS.KUTU,8+v)}),1);
    if(ben.yer>=0&&YER[ben.yer].yer=='salincak')e(t('Sallan'),bos(()=>har(SALLAN)),1);else if([...KISI.values()].some(k=>k!==ben&&k.yer>=0&&YER[k.yer].yer=='salincak')&&avluda())e(t('Salıncağı it'),()=>{if(!mesgul())var_(SALINCAK.x+.62,SALINCAK.z,-Math.PI/2,()=>har(IT))});
    if(W.halay.t&&!tu)e(t('Halaya gir'),halayGir,1);if(W.halay.t)e(t('Halayı bitir'),halayKapat);
    if(avluda()){const kose=uz(MANGAL.x,MANGAL.z)<3.2;
      if(hos){if(tu==IS.ODUN)e(t('Mangala koy, yak'),()=>gitYap('mangal',KOY,1,()=>{isle(ben,0);mdegis({ates:2})}),1);else if(!m.ates)e(t('Mangal için odun al'),()=>{if(tu)birak();gitYap('odun',UZAN,.9,()=>isle(ben,IS.ODUN))},kose);
        if(tu==IS.MALZEME)v==TESTI?e(t('Testiyi masaya koy'),()=>gitYap('masa',KOY,.9,()=>{isle(ben,0);mdegis({testi:1})}),1):!m.asama?e(t('Şişe sapla'),()=>{C.ses();var_(...ONU.masa,()=>{isle(ben,0);har(SAPLA);setTimeout(()=>mdegis({tur:v,asama:1}),5600)})},1):0;
        else if(tu!=IS.ODUN&&!tu&&m.ates)e(t('Buzdolabı'),dolapKarti,!m.asama&&!m.n1);
        if(m.asama==1)m.ates==3?e(t('Şişleri mangala diz'),()=>gitYap('mangal',KOY,.9,()=>mdegis({asama:2})),1):e(t('Köz bekleniyor'),()=>C.soyle(t('Odun yanıp köz olunca şişler dizilir.')));
        if((m.asama==2||m.ates==2)&&!tu)e(t('Yelpazele'),()=>{if(!mesgul())var_(...ONU.mangal,()=>har(YELLE))});if(m.asama==3)e(t('Servis tabağına al'),()=>gitYap('mangal',KOY,1,servis),1)}
      else if(!tu&&kose)e(t('Ayran testisi'),()=>malzemeAl(TESTI));if(!hos&&tu==IS.MALZEME&&v==TESTI)e(t('Testiyi masaya koy'),()=>gitYap('masa',KOY,.9,()=>{isle(ben,0);mdegis({testi:1})}),1);
      if(!tu){for(const b of[1,2])if(m['n'+b]){const a=t(KEBAP[m['t'+b]]);e(t('Dürüm yap')+': '+a,()=>tabaktan(b,IS.DURUM),1);e(t('Çatalla ye')+': '+a,()=>tabaktan(b,IS.CATAL))}
        if(m.testi)e(t('Ayran doldur'),()=>{C.ses();var_(...ONU.masa,()=>{if([...KISI.values()].filter(k=>is(k)==IS.BARDAK).length>=5)return;isle(ben,IS.BARDAK,3);har(DOLDUR)})})}}
    if(tu&&![IS.HALAY,IS.KEDI,IS.IKRAM].includes(tu)&&!(tu==IS.KUTU&&v>=8))e(t('Bırak'),()=>{birak()});return L};
  const etkinlikler=()=>{const L=[];const e=(a,f)=>L.push([t(a),f]);for(const i of[1,2])e(HALAY[i].ad,()=>halayAc(i));if(avluda()){e('Salıncak',salin);e('Kediyi sev',kediSev);e('Kolonya dök',kolonyaDok);return L}
    e('Közde kahve',kahveYap);e('Közde mısır',misirAt);e('Kediyi sev',kediSev);e('Kolonya dök',kolonyaDok);if(C.misafir())e('Hediye ver',()=>C.kart(t('Hediye seç'),HEDIYE.map((a,i)=>C.dug(t(a),()=>{C.kartKapat();isle(ben,IS.KUTU,i)}))));return L};
  /** Dokunulan eşya */
  const dokun=w=>{if(w=='mangal'||w=='masa'){var_(...ONU[w],()=>{});return true}if(w=='dolap'){if(C.evSahibi()&&!is(ben))dolapKarti();else var_(...ONU.dolap,()=>{});return true}if(w=='salincak'){salin();return true}return false};
  return{is,veri,isle,birak,IS,yer,poz,gizle,sur,hareket,satir,etkinlikler,dokun,hediyeler,mangalDurum:()=>mgl.durum(W.mangal),halayVar:()=>!!htur(),salYer,Y,kedi,dansci,misirAt,kahveYap,halayAc,halayGir,hS:()=>hS&&{t:hS.currentTime,p:hS.paused,saat:hSaat},fal:FAL.length,dondur:v=>{don=v},vurus}}
