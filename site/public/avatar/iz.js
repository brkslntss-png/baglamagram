// Saz Hırsızı (Burak, 27 Aralık 2026): çalınan sazın parçalarını şifreleri çözerek arayan macera. Senaryo Burak'ın onayladığı belgede.
// Kasmasın diye odalar önceden gerçek ışıkla çizilmiş resimdir (iz/*.webp; üretim: uygulama deposu scripts/iz). Kamera sabit
// olduğu için telefon yalnız avatarın durduğu küçük kareyi çizer; yakın plan açıkken o da durur.
// Uygulama ile: → { tur:'iz', durum:'hazir' | 'kayit' | 'bitti' | 'kapat', kayit?, sonuc? };  ← UY.kayit (kalınan yer)
import {beden} from './beden.js';
import * as Q from './iz-ses.js';
import {tusPorte,sure,olcu,konak,kosesaz,NAGME} from './iz-cizim.js';

const OL=1/5.1, EN=1200, BOY=800;
const kis=(v,a,b)=>Math.min(b,Math.max(a,v)), bekle=ms=>new Promise(r=>setTimeout(r,ms));
const HZ={Do:261.63,Re:293.66,Mi:329.63,Fa:349.23,Sol:392,La:440,Si:493.88}, SES=['Do','Re','Mi','Fa','Sol','La','Si'];
// tohumlu rastgele: aynı oyunda şifre hep aynı kalır
const rasgele=t=>{let s=(t%2147483646)+1;const f=()=>(s=s*16807%2147483647)/2147483647;f();f();f.sec=a=>a[f()*a.length|0];f.kar=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=f()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};return f};

// ── Şifreler (her yeni oyunda tohumdan) ──
const TARTIM={Van:[1],'İzmir':[.5,.5],Ankara:[.5,.25,.25],Karaman:[.25,.25,.5],'İnebolu':[.25,.25,.25,.25],Bursa:[.75,.25]};
const SEHIR={Van:[90.07,45.44],'İzmir':[9.43,46.04],Ankara:[37.83,33.08],Karaman:[39.62,56.69],'İnebolu':[42.3,15.57],Bursa:[18.96,30.85]};
const HECE={Do:'kunmadan geç eşyaya',Re:'simlere aldanma',Mi:'safir gibi gir içeri',Fa:'nusu yanından ayırma',Sol:'gun ışığa güvenme',La:'mbayı sen söndür',Si:'sli geceyi bekle'};
const SAATE=[['birlik','ikilik',2],['birlik','dortluk',4],['birlik','sekizlik',8],['ikilik','sekizlik',4],['ikilik','onaltilik',8],['ikilik.','dortluk',3],['ikilik.','sekizlik',6],['dortluk.','onaltilik',6],['dortluk.','sekizlik',3],['ikilik.','onaltilik',12]];
const KASA=['2223','2232','2322','3222'];
function sifreler(tohum){const r=rasgele(tohum),o={};
  o.tel=r.kar(r.sec([[196,246.94,329.63],[220,277.18,329.63],[196,261.63,349.23],[220,293.66,392]])); // üst, orta, alt telin sesi
  o.sehir=r.kar(Object.keys(TARTIM)).slice(0,3);o.hece=r.kar(SES).slice(0,4);
  const dogru={kat:r.sec([2,3]),cati:r.sec(['ucgen','kirma','kubbe']),pen:r.sec([1,2,3]),kemer:r()<.5,kapi:r.sec(['kemer','duz']),cumba:r()<.5,baca:r()<.5,agac:r()<.5};
  const B=[['cati',v=>r.sec(['ucgen','kirma','kubbe'].filter(x=>x!=v))],['pen',v=>r.sec([1,2,3].filter(x=>x!=v))],['kemer',v=>!v],['kapi',v=>v=='kemer'?'duz':'kemer'],['cumba',v=>!v],['baca',v=>!v],['agac',v=>!v]];
  const L=[dogru,...r.kar(B).slice(0,5).map(([k,f])=>({...dogru,[k]:f(dogru[k])}))];o.konak=r.kar(L.map((p,i)=>({p,d:!i})));
  o.bardak=r.kar([0,1,2,3,4]);if(o.bardak.every((v,i)=>v==4-i))o.bardak.reverse();
  const a=r.sec(SAATE);o.saat=[a,r.sec(SAATE.filter(x=>x[2]!=a[2]&&x[0]!=a[0]))];o.kasa=r.sec(KASA);
  do o.portre=[0,1,2,3,4].map(()=>r.sec([-1,0,1]));while(new Set(o.portre).size<3);
  o.portreSes=o.portre.map((y,i)=>{const f=[330,165,147,294,196][i]*[1,1.06,.94][r()*3|0];return[f,f*2**(y*r.sec([4,5,7])/12)]});return o}

// ── Odalar: r = [x,y,en,boy] resmin 1200×800'ünde, d = durulacak yer (metre: sağa, derine) ──
const ODA={
 egitim:{ad:'Ustanın atölyesi',kam:{p:[0,1.95,5.4],h:[0,1.17,-3.8]},yer:[-3.0,3.0,.75,2.72],gir:[.7,1.2],cam:[],alev:[],yama:{}},
 atolye:{ad:'Ustanın atölyesi',kam:{p:[0,1.95,5.4],h:[0,1.17,-3.8]},yer:[-3.0,3.0,.75,2.72],gir:[1.5,1.2],ortam:'yagmur',cam:[[83,173,91,90],[180,173,88,90],[83,268,91,127],[180,268,88,127]],
  alev:[[805,406,190],[871,431,120],[0,572,260,1],[537,163,150]],yama:{mektupyok:[560,270,104,110],cekmece:[500,455,222,205],oyuk:[770,180,310,290],kutu:[890,380,140,100]}},
 konak:{ad:'Eski konak',kam:{p:[0,1.95,5.6],h:[0,1.22,-3.9]},yer:[-3.0,3.0,.75,2.62],gir:[2.6,1.0],cam:[],
  alev:[[440,395,90],[461,386,130],[482,395,90],[520,20,330]],yama:{bufe:[262,450,328,162],saat:[605,225,110,340],kol:[735,440,107,60],kasa:[838,303,107,97],oda:[965,180,235,460]}}};
const ESYA={not1:['Ustanın notu','✎'],mektup1:['Gölge’nin mektubu','✉'],muzikkutu:['Müzik kutusu','♪'],mektup2:['Eksik heceli mektup','✉'],yarimev:['Yırtık konak resmi','▣'],kol:['Gramofon kolu','⚙'],plak:['Plak','◉'],mektup3:['Kasadan çıkan mektup','✉'],foto1:['Fotoğraf: “20 yaşım”','▣'],olcu11:['Tek bir ölçü','♫'],kumas:['Çarşı mühürlü kumaş','▣']};

export async function iz({T,kur,R,sc,S,UY,gonder,golgeDoku}){
  const css=document.createElement('link');css.rel='stylesheet';css.href='./iz.css?v='+(UY.v||1);const cssY=new Promise(r=>{css.onload=css.onerror=r});document.head.append(css);
  const e=(c,h,ana,et='div')=>{const d=document.createElement(et);if(c)d.className=c;if(h!=null)d.innerHTML=h;if(et=='button')d.type='button';ana?.append(d);return d};
  const kok=e('');kok.id='iz';document.body.append(kok);
  const dunya=e('z-dunya',null,kok),ust=e('z-ust',null,kok),alt=e('z-alt',null,kok),perde=e('z-perde ac',null,kok);
  const yaz=t=>t.replace(/</g,'&lt;');
  // ── Ayarlar: yürüme (dokunarak / joystick), ekran (yan / dik), ortam sesi, eğitim görüldü mü ──
  const ayar={kontrol:'dokun',ekran:'yan',ortam:true,egitim:false,...(UY.kayit?.ayar||{})};try{if(!UY.sinama)Object.assign(ayar,JSON.parse(localStorage.getItem('sazhirsizi-ayar')||'{}'))}catch{}
  const DOKUN=UY.dokun??(navigator.maxTouchPoints>0&&matchMedia('(pointer:coarse)').matches);
  // Telefonda oyun yan oynanır (Burak): ekran dikse sayfa 90° döner, telefon yan tutulur. Dokunma yerleri nok/kut ile çevrilir.
  let yan=false;const yonla=()=>{const w=innerWidth,h=innerHeight,tel=DOKUN&&Math.min(w,h)<600;yan=tel&&h>w&&ayar.ekran!='dik';const s=kok.style,g=yan?h:w,b=yan?w:h,iu=+UY.ust||0,ia=+UY.alt||0,kt=!yan&&g>b&&tel?Math.max(14,iu>24?iu:0):0;
    Object.assign(s,yan?{inset:'auto',left:'0px',top:'0px',width:g+'px',height:b+'px',transform:`translateX(${w}px) rotate(90deg)`}:{inset:'0px',width:'',height:'',transform:''});
    const y=(k,v)=>v?s.setProperty(k,v+'px'):s.removeProperty(k);y('--vw',g);y('--vh',b);y('--ust',yan||kt?10:iu?Math.max(10,iu+4):0);y('--alt',yan||kt?12:ia?Math.max(12,ia):0);y('--sol',yan?Math.max(14,iu+2):kt);y('--sag',yan?Math.max(14,ia):kt);
    for(const[k,v]of[['yatik',b<520],['dar',g<=400],['orta',g>=620],['cok',g>=900]])kok.classList.toggle(k,v)};
  const nok=v=>yan?[v.clientY,innerWidth-v.clientX]:[v.clientX,v.clientY], kut=q=>{const r=q.getBoundingClientRect();return yan?{x:r.top,y:innerWidth-r.right,w:r.height,h:r.width}:{x:r.left,y:r.top,w:r.width,h:r.height}};
  // ── Kayıt ──
  const YENI=()=>({v:1,tohum:1+Math.random()*2e9|0,oda:'atolye',yap:{},esya:[],parca:[],ipucu:{},yanlis:{},yildiz:{}});
  let K=null;try{K=UY.kayit||(UY.uyg?null:JSON.parse(localStorage.getItem('sazhirsizi')||'null'))}catch{}if(!K||K.v!==1||!ODA[K.oda]||UY.yeni)K=YENI();let C=sifreler(K.tohum);
  const kaydet=()=>{K.ayar=ayar;gonder({tur:'iz',durum:'kayit',kayit:K});try{if(!UY.uyg)localStorage.setItem('sazhirsizi',JSON.stringify(K))}catch{}};
  const ayarla=o=>{Object.assign(ayar,o);try{localStorage.setItem('sazhirsizi-ayar',JSON.stringify(ayar))}catch{}kaydet();kok.classList.toggle('kollu',ayar.kontrol=='kol')};kok.classList.toggle('kollu',ayar.kontrol=='kol');
  const oldu=k=>!!K.yap[k], yap=k=>{K.yap[k]=1;kaydet()}, var_=k=>K.esya.includes(k);
  // ── Sahne: yalnız avatar ──
  for(const c of[...sc.children])sc.remove(c);R.shadowMap.enabled=false;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.02;R.setClearColor(0,0);R.setScissorTest(false);sc.fog=null;sc.environmentIntensity=.22;
  const hemi=new T.HemisphereLight('#ffd2a0','#4a2414',.95),an=new T.DirectionalLight('#ffd3a0',2.1),yanI=new T.DirectionalLight('#9fb6ff',.4),ark=new T.DirectionalLight('#ffb060',2.0);sc.add(hemi,an,an.target,yanI,yanI.target,ark,ark.target);
  const B=await beden({T,kur,S,OL}),av=B.av,poz=B.poz;sc.add(av);
  const gol=new T.Mesh(new T.PlaneGeometry(1.15,.62),new T.MeshBasicMaterial({map:golgeDoku(),transparent:true,depthWrite:false,opacity:.8}));gol.rotation.x=-Math.PI/2;sc.add(gol);
  const cam=new T.PerspectiveCamera(29,1.5,.1,40),V=(x,y,z)=>new T.Vector3(x,y,z);
  const at=(x,y,z)=>{const p=V(x,y,-z).project(cam);return[(p.x+1)/2*EN,(1-p.y)/2*BOY]};
  // ── Yerleşim ──
  let W=1,H=1,ks=1,dx=0,dy=0,hx=0,serbest=false,tb=[100,200],piksel=Math.min(devicePixelRatio||1,2),kirli=true;
  const ben={x:0,z:1,yon:0,hedef:null,hyon:0,sonra:null};
  const tuval=R.domElement;tuval.className='z-av';
  const boyut=()=>{yonla();W=kok.clientWidth;H=kok.clientHeight;ks=Math.max(H/BOY,W/EN);dunya.style.width=EN*ks+'px';dunya.style.height=BOY*ks+'px';
    const o=BOY*ks/(2*Math.tan(29*Math.PI/360))/(ODA[K.oda].kam.p[2]+ODA[K.oda].yer[2]-.1);tb=[Math.ceil(1.75*o/2)*2,Math.ceil(2.32*o/2)*2];R.setPixelRatio(piksel);R.setSize(tb[0],tb[1],true);kaydir(true);kirli=true};
  const hedefX=x=>kis(x*ks-W/2,0,Math.max(0,EN*ks-W));
  // yan ekranda oda dikeyde de sığmaz: duvar görünür, avatar öne gelince kamera hafifçe iner
  const hedefY=()=>{const g=H/ks,p=BOY-g;if(p<=0)return 0;return -kis(Math.max(g<760?118:p*.62,at(ben.x,0,ben.z)[1]+24-g),0,p)*ks};
  const kaydir=(h,d=.016)=>{const ye=hedefY();dy=h?ye:dy+(ye-dy)*(1-Math.exp(-d*4));const x=serbest?hx:hedefX(at(ben.x,1,ben.z)[0]);if(!serbest)hx=x;dx=h?x:dx+(x-dx)*(1-Math.exp(-d*4.4));if(Math.abs(x-dx)<.2)dx=x;dunya.style.transform=`translate3d(${(-dx).toFixed(2)}px,${dy.toFixed(1)}px,0)`};
  let sonciz=0;const ciz=()=>{const[px,py]=at(ben.x,0,ben.z),w=tb[0],h=tb[1],x=Math.round(px*ks-w/2),y=Math.round(py*ks-h*.93);tuval.style.transform=`translate3d(${x}px,${y}px,0)`;cam.setViewOffset(EN*ks,BOY*ks,x,y,w,h);
    av.position.set(ben.x,7.5*OL,-ben.z);gol.visible=!iz.golgesiz;av.rotation.y=ben.yon;av.updateMatrixWorld(true);B.uygula();gol.position.set(ben.x,.012,-ben.z);
    an.position.set(ben.x-1.6,3.6,-ben.z+3.2);an.target.position.set(ben.x,.9,-ben.z);yanI.position.set(ben.x-3,2,-ben.z+.5);yanI.target.position.set(ben.x,1,-ben.z);ark.position.set(ben.x+1.2,2.6,-ben.z-2.6);ark.target.position.set(ben.x,1.1,-ben.z);
    R.render(sc,cam);cam.clearViewOffset()};
  // ── Yürüme ve kare döngüsü ──
  // Joystick (ve klavyede ok/WASD): kv = [sağ, derin], yakındaki yerlerin düğmesi sağ altta çıkar
  const kolK=e('z-kol','<i></i>',kok),yakinK=e('z-yakinlar',null,kok);let kolV=null,sonyak=0,yakinA='',klavye=false,mesOnce=null;const tuslar=new Set();
  const kolOy=v=>{const r=kut(kolK),[x,y]=nok(v),R0=r.w*.34;let a=x-r.x-r.w/2,b=y-r.y-r.h/2;const u=Math.hypot(a,b)||1;if(u>R0){a*=R0/u;b*=R0/u}kolK.firstChild.style.transform=`translate(${a.toFixed(1)}px,${b.toFixed(1)}px)`;kolV=[a/R0,-b/R0]},kolBirak=()=>{kolV=null;kolK.classList.remove('tut');kolK.firstChild.style.transform=''};
  kolK.onpointerdown=v=>{v.stopPropagation();v.preventDefault();Q.ses();kolK.classList.add('tut');try{kolK.setPointerCapture(v.pointerId)}catch{}kolOy(v)};kolK.onpointermove=v=>{if(kolV)kolOy(v)};kolK.onpointerup=kolK.onpointercancel=kolK.onlostpointercapture=kolBirak;
  const kolYon=()=>{let[a,b]=kolV||[0,0];for(const[t,x,y]of[['ArrowLeft',-1,0],['KeyA',-1,0],['ArrowRight',1,0],['KeyD',1,0],['ArrowUp',0,1],['KeyW',0,1],['ArrowDown',0,-1],['KeyS',0,-1]])if(tuslar.has(t)){a+=x;b+=y}const u=Math.hypot(a,b);return u<.2?null:u>1?[a/u,b/u]:[a,b]};
  addEventListener('keydown',v=>{if(/^(Arrow|Key[WASD])/.test(v.code)&&!v.ctrlKey&&!v.metaKey){tuslar.add(v.code);if(!mesgul()){klavye=true;v.preventDefault()}}else if((v.code=='KeyE'||v.code=='Enter')&&!mesgul()&&yakinK.querySelector('.ana')){v.preventDefault();yakinK.querySelector('.ana').click()}});addEventListener('keyup',v=>tuslar.delete(v.code));addEventListener('blur',()=>tuslar.clear());
  const mes=()=>{const m=!!mesgul();if(m!==mesOnce){mesOnce=m;kok.classList.toggle('mesgul',m)}};
  const yakinlar=()=>{const L=(ayar.kontrol=='kol'||klavye)&&!mesgul()?YERLER[K.oda].map((y,i)=>({i,y,u:Math.abs(y[2][0]-ben.x),z:Math.abs(y[2][1]-ben.z)})).filter(q=>q.u<.46&&q.z<.95&&(!egit||egit.izin.includes(q.y[0]))).sort((a,b)=>a.u-b.u).slice(0,3):[];const en=L[0]?.i;L.sort((a,b)=>a.y[2][0]-b.y[2][0]);const k=L.map(q=>q.i).join()+'/'+en;if(k==yakinA)return;yakinA=k;yakinK.innerHTML='';
    dunya.querySelectorAll('.z-nokta.sec').forEach(q=>q.classList.remove('sec'));for(const q of L){const b=e(q.i==en?'ana':'',yaz(q.y[0]),yakinK,'button');b.onclick=()=>yerAc(q.y);if(q.i==en)dunya.querySelectorAll('.z-nokta')[q.i]?.classList.add('sec')}};
  let egit=null; // eğitim sürerken { izin, ok }
  const yerAc=y=>{const[ad,r,d,f]=y;if(mesgul())return;Q.ses();const q=typeof r=='function'?r():r;if(egit&&!egit.izin.includes(ad))return yuru(d[0],d[1]);
    yuru(d[0],d[1],async()=>{const m=(q[0]+q[2]/2-600)/600*3.4;ben.hyon=Math.atan2(m-ben.x,-(4.2-ben.z));sirada=1;await bekle(260);sirada=null;if(mesgul())return;sirada=1;try{const p=f();sirada=null;await p}finally{sirada=null}kaydet()})};
  let zaman=0,once=0,rid=0,yakinAcik=false,uyur=false,adimS=0;const jest={uzan:0,dusun:0,kalp:0};
  const dongu=n=>{rid=requestAnimationFrame(dongu);if(uyur)return;const d=Math.min(.06,(n-once)/1000);once=n;zaman+=d;kaydir(false,d);if(yakinAcik)return;
    const kv=mesgul()?null:kolYon();mes();let ky=0;
    if(kv){ben.hedef=ben.sonra=null;serbest=false;ben.hyon=Math.atan2(kv[0],-kv[1])}
    let yur=!!ben.hedef;let don=((ben.hyon-ben.yon+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
    if(yur){const[hx2,hz]=ben.hedef,ax=hx2-ben.x,az=hz-ben.z,u=Math.hypot(ax,az);ben.hyon=Math.atan2(ax,-az);const hiz=1.32*kis(1.15-Math.abs(don)*.75,.12,1)*kis(u*3.2,.35,1);const m=Math.min(u,hiz*d);if(u<.03){ben.hedef=null;const f=ben.sonra;ben.sonra=null;f?.()}else{ben.x+=ax/u*m;ben.z+=az/u*m;const e2=Math.floor(poz.adim*2);poz.adim+=m/B.YAP;if(Math.floor(poz.adim*2)!=e2)Q.adim(0,.5)}}
    else if(kv){const g=Math.hypot(...kv),h=1.62*g*kis(1.15-Math.abs(don)*.6,.15,1)*d,[a,b,c,f]=ODA[K.oda].yer,nx=kis(ben.x+kv[0]/g*h,a,b),nz=kis(ben.z+kv[1]/g*h,c,f),m=Math.hypot(nx-ben.x,nz-ben.z);ben.x=nx;ben.z=nz;if(m>h*.15){yur=true;ky=kis(.4+.6*g,0,1);const e2=Math.floor(poz.adim*2);poz.adim+=m/B.YAP;if(Math.floor(poz.adim*2)!=e2)Q.adim(0,.5)}}
    if(n-sonyak>120){sonyak=n;yakinlar()}
    ben.yon+=don*Math.min(1,d*7);poz.siddet+=((yur?ky||1:0)-poz.siddet)*Math.min(1,d*8);let jh=0;for(const k in jest){const y=poz[k]+(jest[k]-poz[k])*Math.min(1,d*6);jh=Math.max(jh,Math.abs(y-poz[k]));poz[k]=y}
    poz.egil=.10*poz.kalp+.012*Math.sin(zaman*1.6);poz.basY=.10*Math.sin(zaman*.43)*(1-poz.siddet)+kis(don*.35,-.4,.4);poz.basX=.03*Math.sin(zaman*.7)+.10*poz.dusun;
    const hareket=yur||poz.siddet>.02||Math.abs(don)>.02||jh>.004||kirli;if(UY.isin?n-sonciz>2500:hareket||n-sonciz>90){sonciz=n;kirli=false;ciz()}};
  const yuru=(x,z,f)=>{const[a,b,c,d]=ODA[K.oda].yer;ben.hedef=[kis(x,a,b),kis(z,c,d)];ben.sonra=f||null;serbest=false;jest.uzan=jest.dusun=0;if(UY.isin)[ben.x,ben.z]=ben.hedef};
  const bak=(x,z)=>{ben.hyon=Math.atan2(x-ben.x,-(z-ben.z))};
  // ── Konuşma ──
  const YUZ={usta:'<img src="iz/usta-yuz.webp?v='+(UY.v||1)+'" alt="">',nagme:NAGME,ben:''},AD={usta:'Cevher Usta',nagme:'Nağme',ben:(UY.ad||'Sen')};
  let konusuyor=null;const konus=L=>new Promise(son=>{let i=-1,yz=0,tam='',tm=0;alt.innerHTML='';const k=e('z-soz',null,alt,'button');konusuyor=k;
    const ileri=()=>{if(yz<tam.length){yz=tam.length;clearInterval(tm);k.querySelector('p').textContent=tam;return}i++;if(i>=L.length){clearInterval(tm);k.classList.add('git');konusuyor=null;setTimeout(()=>{k.remove();son()},180);return}
      const[kim,y]=L[i];tam=y;yz=0;k.className='z-soz '+(kim||'anlat');k.innerHTML=(kim?`<span class="yuz">${YUZ[kim]}</span>`:'')+`<span class="ic">${kim?`<b>${yaz(AD[kim])}</b>`:''}<p></p></span><i aria-hidden="true">▸</i>`;const p=k.querySelector('p');k.setAttribute('aria-label',(kim?AD[kim]+': ':'')+y);clearInterval(tm);tm=setInterval(()=>{yz=Math.min(tam.length,yz+2);p.textContent=tam.slice(0,yz);if(yz>=tam.length)clearInterval(tm)},32);jest.dusun=0};
    k.onclick=ileri;ileri()});
  const sor=(y,A)=>new Promise(r=>{alt.innerHTML='';const k=e('z-soz nagme soru',`<span class="yuz">${NAGME}</span><span class="ic"><b>Nağme</b><p>${yaz(y)}</p><span class="sec"></span></span>`,alt);A.forEach((a,i)=>{const b=e(i?'':'ana',a,k.querySelector('.sec'),'button');b.onclick=()=>{alt.innerHTML='';r(i)}})});
  // ── Yakın plan ──
  let kapatY=null;const yakin=(baslik,f,o={})=>new Promise(son=>{Q.dugme(0,.6);yakinAcik=true;kok.classList.add('yakinda');const p=e('z-yakin',null,kok),ic=e('z-kart'+(o.genis?' genis':''),null,p);e('z-bas',`<h2>${yaz(baslik)}</h2>`,ic);const g=e('z-geri','Geri',ic.firstChild,'button');const gv=e('z-gv',null,ic),nt=e('z-not',o.not?yaz(o.not):'',ic);nt.setAttribute('role','status');
    let bitti=false;const kap=v=>{if(bitti)return;bitti=true;kapatY=null;Q.sus();p.classList.add('git');setTimeout(()=>{p.remove();yakinAcik=false;kirli=true;kok.classList.remove('yakinda');son(v)},200)};kapatY=kap;g.onclick=()=>kap(null);p.onclick=ev=>{if(ev.target===p)kap(null)};
    let dur=0;f({ic,gv,not:(t,c='')=>{nt.className='z-not '+c;nt.textContent=t},tamam:async(t,ms=1100)=>{dur=1;Q.kilit();nt.className='z-not iyi';nt.textContent=t;ic.classList.add('oldu');await bekle(ms);kap(true)},
      yanlis:(t='Kilit takıldı. Birazdan yeniden dene.',ms=3500)=>{dur=1;Q.takildi();K.yanlis[K.oda]=(K.yanlis[K.oda]||0)+1;kaydet();nt.className='z-not kotu';nt.textContent=t;ic.classList.add('takili');return bekle(ms).then(()=>{dur=0;if(!bitti){ic.classList.remove('takili');nt.className='z-not';nt.textContent=o.not||''}})},kilitli:()=>dur,kap});if(gv.childElementCount>1&&gv.querySelector('.z-res')){gv.classList.add('cift');gv.append(nt)}});
  const res=(g,ad,oran)=>{const d=e('z-res',`<img src="iz/${ad}.webp?v=${UY.v||1}" alt="">`,g);d.style.aspectRatio=oran;{const[a,b]=oran.split('/');d.style.setProperty('--o',a/(b||1))}return d};
  const yer=(d,x,y,w,h)=>Object.assign(d.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});
  // ── Defter ──
  const al=async(k,sessiz)=>{if(var_(k))return;K.esya.push(k);kaydet();ustCiz();if(sessiz)return;Q.kagit();const b=e('z-aldin',`<span>${ESYA[k][1]}</span><b>${yaz(ESYA[k][0])}</b><small>Deftere eklendi</small>`,kok);await bekle(1500);b.classList.add('git');setTimeout(()=>b.remove(),300)};
  const kagit=(g,h)=>e('z-kagit',h,g);
  const HARITA_CAL=()=>{let t=.1;C.sehir.forEach((s,i)=>{for(let q=0;q<2;q++){for(const d of TARTIM[s]){Q.kutu(880,t,.5);t+=d*.78}}t+=.75});return t};
  const tartimCal=i=>{let t=.05;for(let q=0;q<2;q++)for(const d of TARTIM[C.sehir[i]]){Q.kutu(880,t,.5);t+=d*.78}return t};
  const AC={
    not1:()=>yakin('Ustanın notu',({gv})=>kagit(gv,'<p>Gözünle ara,<br>kulağınla bul.</p><p class="im">Cevher Usta</p>')).then(v=>{if(egit)egit.ok.not=1;return v}),
    mektup1:()=>yakin('Gölge’nin mektubu',({gv})=>kagit(gv,'<p>Yadigâr’ın dilinden anlayan gelsin.<br>Anlamayan kapıda kalsın.</p><p>İlk iz, ustanın kilitli çekmecesinde.</p><p class="im">Gölge</p>')),
    mektup2:()=>yakin('Eksik heceli mektup',({gv})=>kagit(gv,C.hece.map(h=>`<p class="hece"><u></u>${HECE[h]}</p>`).join('')+'<p class="kck">Eksikleri bul, sırasıyla çal.</p>')),
    muzikkutu:()=>yakin('Müzik kutusu',({gv,not})=>{const d=res(gv,'y-kutucuk','1/.86');d.classList.add('kisa');const s=e('z-sira',null,gv);let me=0;const c=(f,b)=>{if(performance.now()<me)return;Q.ses();const sn=f();me=performance.now()+sn*1000;b.classList.add('calar');setTimeout(()=>b.classList.remove('calar'),sn*1000)};
      const h=e('ana','Kolu çevir',s,'button');h.onclick=()=>c(HARITA_CAL,h);[0,1,2].forEach(i=>{const b=e('',`${i+1}. vuruş`,s,'button');b.onclick=()=>c(()=>tartimCal(i),b)})},{not:'Kapağın içine kazınmış: “Şehirler adıyla yürür.”'}),
    yarimev:()=>yakin('Yırtık konak resmi',({gv})=>kagit(gv,`<div class="yirtik">${konak(C.konak.find(x=>x.d).p,1)}</div><p class="kck">Resmin öbür yarısı yok.</p>`)),
    kol:()=>konus([['ben','Bir gramofon kolu. Nerede işe yarayacağı belli.']]),plak:()=>konus([['ben','Etiketi silinmiş bir plak. Çalmadan bilemem.']]),
    mektup3:()=>yakin('Kasadan çıkan mektup',({gv})=>kagit(gv,'<p>Beşi de sana bir şey mırıldanır.</p><p>İncelene sağa dön,<br>kalınlaşana sola,<br>yerinde sayana dokunma.</p><p class="im">Gölge</p>')),
    foto1:()=>yakin('Fotoğraf',({gv,not})=>{const d=e('z-foto','<img src="iz/foto-konak.webp?v='+(UY.v||1)+'" alt="Kucağında bağlamayla genç bir adam"><span>20 yaşım</span>',gv,'button');d.onclick=()=>{Q.kagit();d.classList.toggle('arka')};not('Çevirmek için dokun.')}),
    olcu11:()=>yakin('Tek bir ölçü',({gv,not})=>{const k=kagit(gv,olcu([[10,.5],[9,.5],[8,.5],[9,.5],[8,.5],[6,.5],[8,1]]));k.classList.add('dar');const s=e('z-sira',null,gv),b=e('ana','Dinle',s,'button');b.onclick=()=>{Q.sus();olcuCal()};not('Bir ezginin ortasından kopmuş gibi. Ne işe yaradığını henüz bilmiyorum.')}),
    kumas:()=>yakin('Kumaş parçası',({gv})=>{e('z-kumas','<b>KAPALI ÇARŞI</b><span>Kumaşçılar Sokağı</span>',gv)},{not:'Gölge kaçarken çalıya takılmış.'})};
  const olcuCal=()=>{const b=60/85;let t=.05;for(const[k,d]of[[22,.5],[18,.5],[9,.5],[18,.5],[9,.5],[-9,.5],[9,1]]){Q.cek(261.63*2**(k/53),t,.8,d*b*1.6);t+=d*b}};
  const defter=()=>yakin('Defter',({gv,kap})=>{if(!K.esya.length)return e('z-bos','Henüz bir şey bulmadın.',gv);const l=e('z-liste',null,gv);for(const k of[...K.esya].reverse()){const b=e('',`<span>${ESYA[k][1]}</span>${yaz(ESYA[k][0])}`,l,'button');b.onclick=()=>{kap(k)}}}).then(async k=>{if(k&&AC[k]){await AC[k]();if(!/^(kol|plak)$/.test(k))defter()}});
  // ── Üst çubuk ──
  const ustCiz=yeni=>{ust.innerHTML='';const s=e('z-sol',null,ust);const kp=e('z-yuv','<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',s,'button');kp.setAttribute('aria-label','Kapat');kp.onclick=()=>{kaydet();Q.uyu();gonder({tur:'iz',durum:'kapat'})};kp.hidden=!UY.uyg&&!UY.kapat;
    e('z-yer',yaz(ODA[K.oda].ad),s);const g=e('z-sag',null,ust);
    const d=e('z-dug',`<svg viewBox="0 0 24 24"><path d="M6 3.500h11a1.500 1.500 0 0 1 1.500 1.500v14a1.500 1.500 0 0 1-1.500 1.500H6zM9 3.500v17M12 8h4M12 12h4"/></svg><span>Defter</span>${K.esya.length?`<em>${K.esya.length}</em>`:''}`,g,'button');d.dataset.k='defter';d.onclick=()=>{if(!mesgul())defter()};
    const go=e('z-dug yuv','<svg viewBox="0 0 24 24"><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12Z"/><circle cx="12" cy="12" r="3"/></svg>',g,'button');go.setAttribute('aria-label','Dokunabileceğim yerleri göster');go.dataset.k='goz';go.onclick=goster;
    const kul=!!K.ipucu[K.oda],ip=e('z-dug yuv'+(kul?' bos':''),`<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M8 14.500a6 6 0 1 1 8 0c-.8.8-1 1.500-1 2.500H9c0-1-.2-1.700-1-2.500Z"/></svg><em>${kul?0:1}</em>`,g,'button');ip.setAttribute('aria-label',kul?'İpucu hakkın bitti':'İpucu iste, bir hakkın var');ip.dataset.k='ipucu';ip.onclick=ipucu;
    const kz=e('z-kosesaz',kosesaz(K.parca,yeni)+`<b>${K.parca.length}/7</b>`,kok.querySelector('.z-kosekap')||e('z-kosekap',null,kok));kz.parentNode.replaceChildren(kz);kz.setAttribute('aria-label',`Yadigâr: ${K.parca.length} parça bulundu, 7 parça var`)};
  let sirada=null;const mesgul=()=>yakinAcik||konusuyor||sirada||alt.childElementCount>0;
  const goster=()=>{if(egit)egit.ok.goz=1;Q.dugme(0,.4);dunya.classList.remove('parla');void dunya.offsetWidth;dunya.classList.add('parla');clearTimeout(goster.t);goster.t=setTimeout(()=>dunya.classList.remove('parla'),2600)};
  const IPUCU={atolye:()=>!oldu('mektup')?'Duvardaki boş yere bak. Yadigâr’ın izi orada, bir de kâğıt var.':!oldu('cekmece')?'Pencerenin önündeki çırak sazının üç telini dinle. Çekmecenin düğmeleri aynı üç telin adını taşıyor; hangisi daha kalın?':!oldu('harita')?'Müzik kutusundaki her vuruş bir şehrin adı gibi yürüyor. “An-ka-ra” derken hangi hece uzun, hangisi kısa? Ötekileri de içinden söyle.':!oldu('islik')?'Mektupta her satırın başı eksik: “…safir” neyin başı eksik hâli? Bulduğun heceler birer nota adı. Tuşların üstündeki portelere bak.':'Yırtık resmin çatısına, penceresine ve bacasına bak. Ustanın resimlerinden yalnız biri hepsini tutuyor.',
   konak:()=>!oldu('bufe')?'Bardaklara tek tek vur. Suyu çok olan mı kalın ses veriyor, az olan mı? Kalından inceye diz.':!oldu('saat')?'Kadranın altındaki levhalar soruyor: solundaki notanın içine sağındakinden kaç tane sığar? Birincisi kısa ibre, ikincisi uzun ibre.':!oldu('kasa')?(oldu('kol')?'Plağı dinlerken güm sesleriyle birlikte say. Her “güm”den sonrakine kadar kaç tık var? Dört sayı, dört hane.':'Büfeden çıkan kol ile saatten çıkan plak aynı yere ait.'):'Portrelere tek tek dokun. İkinci ses birinciden inceyse sağa, kalınsa sola çevir; aynıysa düz bırak. Sonra ipi çek.'};
  const ipucu=async()=>{if(mesgul()||egit)return;if(K.ipucu[K.oda]){await konus([['nagme','Bu mekândaki ipucu hakkını kullandın. Buradan sonrası sende.']]);return}
    if(await sor('Her mekânda tek ipucu hakkın var, bir de yıldız götürür. Şimdi kullanayım mı?',['Kullan','Sonra']))return;K.ipucu[K.oda]=1;kaydet();ustCiz();await konus([['nagme',IPUCU[K.oda]()]])};
  // ── Şifre ekranları ──
  const X={
   cirak:(tel=C.tel,uc)=>yakin('Çırak sazı',({gv,tamam})=>{const calan=new Set();const d=res(gv,'y-saz','1/.62'),AD=['Üst','Orta','Alt'],s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 1000 620');s.setAttribute('class','teller');d.append(s);
     const Y=[[286,297],[309],[321,332]];s.innerHTML=Y.map((l,i)=>`<g>${l.map(y=>`<path d="M126 ${310+(y-310)*1.25}L1000 ${310+(y-310)*.72}"/>`).join('')}</g>`).join('');
     AD.forEach((a,i)=>{const b=e('tel',`<b>${a}</b>`,d,'button');yer(b,14,[27,43.500,60][i],86,14);b.setAttribute('aria-label',a+' tel');b.onpointerdown=()=>{Q.ses();Q.cek(tel[i],0,.95);if(uc&&calan.size<3){calan.add(i);if(calan.size==3)setTimeout(()=>tamam(uc,3200),1300)}const g=s.children[i];g.classList.remove('titre');void g.getBoundingClientRect();g.classList.add('titre')}})},{genis:1,not:uc?'Üç tele de dokun, seslerini dinle.':'Akordu karışmış. Tellere dokun, dinle.'}),
   cekmece:()=>yakin('Kilitli çekmece',({gv,not,tamam,yanlis,kilitli})=>{const d=res(gv,'y-cekmece','1/.52'),AD=['Üst tel','Orta tel','Alt tel'];let g=[];const D=AD.map((a,i)=>{const l=e('levha',a,d);yer(l,50+(i-1)*26.4-8,68,16,8.500);const b=e('bas',null,d,'button');yer(b,50+(i-1)*26.4-9.500,28,19,36.500);b.setAttribute('aria-label',a+' düğmesi');b.onclick=async()=>{if(kilitli()||g.includes(i))return;Q.dugme();b.classList.add('basili');g.push(i);if(g.length<3)return;const s=[0,1,2].sort((x,y)=>C.tel[x]-C.tel[y]);if(g.every((v,j)=>v==s[j]))tamam('Çekmece açıldı.');else{await bekle(250);yanlis();g=[];setTimeout(()=>D.forEach(q=>q.classList.remove('basili')),500)}};return b})},{genis:1,not:'Tahtaya kazınmış: “Pesten tize.”'}),
   harita:()=>yakin('Şehir haritası',({gv,not,tamam,yanlis,kilitli})=>{const d=res(gv,'y-harita','1066/730');d.classList.add('harita');let g=[];const D={};const yz=()=>{for(const k in D){const i=g.indexOf(k);D[k].classList.toggle('takili2',i>=0);D[k].firstChild.textContent=i>=0?i+1:''}};
     for(const[k,[x,y]]of Object.entries(SEHIR)){const b=e('igne','<b></b>',d,'button');b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label',k);b.onclick=async()=>{if(kilitli())return;Q.dugme();const i=g.indexOf(k);if(i>=0){g.splice(i,1);return yz()}if(g.length>2)return;g.push(k);yz();if(g.length<3)return;await bekle(350);if(g.every((v,j)=>v==C.sehir[j]))tamam('Haritanın arkasında bir şey tıkladı.');else{yanlis('Raptiyeler yerinden fırladı. Birazdan yeniden dene.');g=[];setTimeout(yz,500)}};D[k]=b}
     if(var_('muzikkutu')){const s=e('z-sira',null,gv);let me=0;[0,1,2].forEach(i=>{const b=e('',`♪ ${i+1}. vuruş`,s,'button');b.onclick=()=>{if(performance.now()<me)return;Q.ses();me=performance.now()+tartimCal(i)*1000}})}},{genis:1,not:'Haritanın kenarında üç raptiye duruyor.'}),
   islik:(egt)=>yakin('Islık kutusu',({gv,not,tamam,yanlis,kilitli})=>{const d=res(gv,'y-islik','1/.58');let g=[];d.insertAdjacentHTML('beforeend',tusPorte());const hece=egt||C.hece,n=e('noktalar','<i></i>'.repeat(hece.length),gv);const D=SES.map((s,i)=>{const b=e('tus',null,d,'button');yer(b,50+(i-3)*11.37-5.300,26.500,10.600,51.500);b.setAttribute('aria-label',`${i+1}. tuş, porte: ${s}`);b.onclick=async()=>{if(kilitli())return;Q.ses();Q.kutu(HZ[s]*2,0,.6);b.classList.add('basili');setTimeout(()=>b.classList.remove('basili'),170);g.push(s);[...n.children].forEach((q,j)=>q.classList.toggle('dolu',j<g.length));if(g.length<hece.length)return;const l=g;g=[];await bekle(420);if(l.every((v,j)=>v==hece[j]))tamam('Kapak kendiliğinden kalktı.');else{yanlis(egt?'Yanlış olunca kilit birkaç saniye takılır. Do, sonra Sol.':undefined);[...n.children].forEach(q=>q.classList.remove('dolu'))}};return b})},{genis:1,not:egt?'Önce Do, sonra Sol. En soldaki tuş Do; sağa doğru Re, Mi, Fa, Sol diye gider.':'Dört ses istiyor.'}),
   konak:()=>yakin('Hangi konak?',({gv,tamam,yanlis,kilitli})=>{const a=e('eslestir',null,gv);e('yirtik',konak(C.konak.find(x=>x.d).p,1),a);const g=e('kartlar',null,a);C.konak.forEach((k,i)=>{const b=e('',konak(k.p),g,'button');b.setAttribute('aria-label',`${i+1}. konak resmi`);b.onclick=()=>{if(kilitli())return;if(k.d){b.classList.add('dogru');tamam('Yırtığın öbür yarısı bu.')}else{b.classList.add('yanlis2');setTimeout(()=>b.classList.remove('yanlis2'),900);yanlis('Bu değil, kenarları tutmuyor.',2500)}}})},{genis:1,not:'Ustanın eski konak resimleri. Yarısı eksik olanı tamamla.'}),
   bardaklar:()=>yakin('Beş bardak',({gv,tamam,yanlis,kilitli})=>{const d=res(gv,'y-masa','1/.62');d.classList.add('masa');let l=[...C.bardak],sec=-1;const HB=[587.33,493.88,440,369.99,293.66];const D=[0,1,2,3,4].map(i=>{const b=e('brd','<img alt="">',d,'button');b.onclick=()=>{if(kilitli())return;Q.ses();if(sec<0||sec==i){Q.bardak(HB[l[i]],0,.75);b.classList.remove('titre');void b.offsetWidth;b.classList.add('titre');sec=sec==i?-1:i}else{[l[sec],l[i]]=[l[i],l[sec]];Q.dugme(0,.5);sec=-1}yz()};return b});
     const yz=()=>D.forEach((b,i)=>{yer(b,5+i*18.2,33,17,55);b.firstChild.src=`iz/y-bardak${l[i]}.webp?v=${UY.v||1}`;b.classList.toggle('secili',i==sec);b.setAttribute('aria-label',`${i+1}. bardak, su ${['çok az','az','yarım','çok','dolu'][l[i]]}`)});yz();
     const s=e('z-sira',null,gv),h=e('','Sırayla vur',s,'button'),t=e('ana','Tepsiyi yerine it',s,'button');h.onclick=()=>{Q.ses();l.forEach((v,i)=>{Q.bardak(HB[v],i*.42,.7);setTimeout(()=>{D[i].classList.remove('titre');void D[i].offsetWidth;D[i].classList.add('titre')},i*420)})};t.onclick=()=>{if(kilitli())return;if(l.every((v,i)=>v==4-i)){C.bardak=l;tamam('Büfenin kilidi açıldı.')}else yanlis('Tepsi oynamadı. Sıra yanlış.')}},{genis:1,not:'Örtüde işli: “Kalından inceye.” Dokun, dinle; iki bardağa art arda dokununca yer değiştirirler.'}),
   saat:()=>yakin('Duran saat',({gv,tamam,yanlis,kilitli})=>{const d=res(gv,'y-saat','1');d.classList.add('kadran');let a=[7,1];const I=[0,1].map(k=>{const b=e('ibre '+(k?'uzun':'kisa'),'<i></i>',d);b.setAttribute('role','slider');b.tabIndex=0;b.setAttribute('aria-valuemin',1);b.setAttribute('aria-valuemax',12);b.setAttribute('aria-label',k?'Uzun ibre':'Kısa ibre');b.onkeydown=v=>{const y=v.key=='ArrowRight'||v.key=='ArrowUp'?1:v.key=='ArrowLeft'||v.key=='ArrowDown'?-1:0;if(y){v.preventDefault();a[k]=(a[k]+y+11)%12+1;yz()}};return b});
     const yz=()=>I.forEach((b,k)=>{b.style.transform=`rotate(${a[k]*30}deg)`;b.setAttribute('aria-valuenow',a[k])});yz();let tut=-1;const ac=v=>{const r=kut(d),[nx,ny]=nok(v),x=nx-r.x-r.w/2,y=ny-r.y-r.h/2;return[Math.atan2(x,-y)*180/Math.PI,Math.hypot(x,y)/r.w]};
     d.onpointerdown=v=>{if(kilitli())return;const[A,u]=ac(v);if(u>.45)return;const f=k=>Math.abs((A-a[k]*30+540)%360-180);tut=Math.abs(f(0)-f(1))<12?(u<.24?0:1):f(0)<f(1)?0:1;d.setPointerCapture(v.pointerId)};d.onpointermove=v=>{if(tut<0)return;const n=(Math.round(ac(v)[0]/30)+11)%12+1;if(n!=a[tut]){a[tut]=n;Q.dugme(0,.35);yz()}};d.onpointerup=d.onpointercancel=()=>{tut=-1};
     e('levhalar',C.saat.map(([p,q],k)=>`<div><small>${k?'Uzun ibre':'Kısa ibre'}</small><span>${sure(p)}<em>içinde kaç</em>${sure(q)}</span></div>`).join(''),gv);const s=e('z-sira',null,gv),t=e('ana','Sarkacı it',s,'button');t.onclick=()=>{if(kilitli())return;if(a[0]==C.saat[0][2]&&a[1]==C.saat[1][2])tamam('Saat vurdu, alttaki göz açıldı.');else yanlis('Sarkaç bir kez sallanıp durdu.')}},{not:'İbreleri parmağınla çevir.'}),
   gramofon:()=>yakin('Gramofon',({gv,not})=>{const d=res(gv,'y-gramofon','1/.95');d.classList.add('kisa');const s=e('z-sira',null,gv),b=e('ana','Kolu çevir, dinle',s,'button');let me=0;b.onclick=()=>{if(performance.now()<me)return;Q.ses();const sn=plakCal();me=performance.now()+sn*1000;b.classList.add('calar');setTimeout(()=>b.classList.remove('calar'),sn*1000)}},{not:'Ustanın en sevdiği oyun havası.'}),
   kasa:()=>yakin('Duvardaki kasa',({gv,tamam,yanlis,kilitli})=>{const d=res(gv,'y-kasa','1/.86');let a=[1,1,1,1];const D=a.map((_,i)=>{const k=e('carkk',null,d);yer(k,50+(i-1.5)*13.87-6.100,25.800,12.200,24);const u=e('','▴',k,'button'),r=e('rk','1',k),n=e('','▾',k,'button');u.setAttribute('aria-label',`${i+1}. haneyi artır`);n.setAttribute('aria-label',`${i+1}. haneyi azalt`);const de=y=>{if(kilitli())return;a[i]=(a[i]+y+8)%9+1;r.textContent=a[i];r.className='rk '+(y>0?'yk':'as');Q.dugme(0,.45);setTimeout(()=>r.className='rk',120)};u.onclick=()=>de(1);n.onclick=()=>de(-1)});
     const b=e('kolu',null,d,'button');yer(b,33,56,34,34);b.setAttribute('aria-label','Kasanın kolunu çevir');const dn=()=>{if(kilitli())return;b.classList.add('don');setTimeout(()=>b.classList.remove('don'),500);if(a.join('')==C.kasa)tamam('Kasa açıldı.');else yanlis()};b.onclick=dn;const s=e('z-sira',null,gv);if(oldu('kol')){const p=e('','♪ Plağı dinle',s,'button');let me=0;p.onclick=()=>{if(performance.now()<me)return;Q.ses();me=performance.now()+plakCal()*1000}}e('ana','Kolu çevir',s,'button').onclick=dn},{genis:1,not:'Dört hane. Üstündeki levha: “En sevdiğim oyun havası: vuruşunu say.”'}),
   portreler:()=>yakin('Konuşan portreler',({gv,tamam,yanlis,kilitli})=>{const g=e('portreler',null,gv),a=[0,0,0,0,0];a.forEach((_,i)=>{const k=e('prt',`<button type="button" class="yz" aria-label="${i+1}. portreyi dinle"><img class="r" src="iz/portre${i}.webp?v=${UY.v||1}" alt=""><img class="c" src="iz/y-cerceve.webp?v=${UY.v||1}" alt=""></button><div class="yn"><button type="button" aria-label="Sola çevir">◂</button><button type="button" aria-label="Sağa çevir">▸</button></div>`,g),y=k.firstChild,[s,r]=k.querySelectorAll('.yn button');
       y.onclick=()=>{Q.ses();Q.sus();const[f,h]=C.portreSes[i];Q.mirilti(f,h,0,f<230);k.classList.remove('soyler');void k.offsetWidth;k.classList.add('soyler')};const c=v=>{if(kilitli())return;a[i]=kis(a[i]+v,-1,1);y.style.transform=`perspective(500px) rotateY(${a[i]*-32}deg)`;s.classList.toggle('on',a[i]<0);r.classList.toggle('on',a[i]>0);Q.tahta(0,.12)};s.onclick=()=>c(-1);r.onclick=()=>c(1)});
     const s=e('z-sira',null,gv);e('ana','İpi çek',s,'button').onclick=()=>{if(kilitli())return;if(a.every((v,i)=>v==C.portre[i]))tamam('Kitaplıktan bir gıcırtı geldi.');else yanlis('İp boşa çıktı. Portreler susuyor.')}},{genis:1,not:'Portreye dokun, mırıldansın. Oklarla çevir.'})};
  // 9/8'lik hava: kuvvetli vuruşlar "güm", aralar "tek"; ezgi Hüseynî yürüyüşü
  const plakCal=()=>{const g=[...C.kasa].map(Number),b=.215,EZ=[0,9,18,13,22,18,9,0,9],tur=4,sn=tur*9*b+.8,P=Q.plak(sn);for(let q=0;q<tur;q++){let n=0;g.forEach((u,k)=>{for(let i=0;i<u;i++){const t=.35+(q*9+n)*b;P.davul(i?'tek':'dum',t,i?.22:1.05);const y=EZ[(n+q*4)%9]+(q==1?22:0);if(!i||(n+q)%2==0)P.cek(293.66*2**((q==3&&k==3?0:y)/53),t,i?.45:.85);n++}})}return sn};
  // ── Dokunulacak yerler ──
  const soz=(...L)=>()=>konus(L);
  const YERLER={egitim:[
    ['Çırak sazı',[280,320,60,178],[-1.55,2.66],async()=>{if(await X.cirak([220,196,293.66],'Duydun mu? En kalını orta tel, en incesi alt tel.'))egit&&(egit.ok.saz=1)}],
    ['Islık kutusu',[916,424,84,52],[2.15,2.66],async()=>{if(await X.islik(['Do','Sol']))egit&&(egit.ok.kutu=1)}],
    ['Yadigâr',[582,163,52,206],[.05,2.7],async()=>{await konus([['usta','İşte Yadigâr. Yüz yaşında.'],['ben','Çalabilir miyim ustam?'],['usta','Yarın akşam gel, ilk türküyü sana çaldırayım.']]);egit&&(egit.ok.yadigar=1)}]],
  atolye:[
    ['Pencere',[62,160,232,250],[-2.35,2.4],soz(['ben','Bu yağmurda iz falan kalmaz. İçeriye bakmalı.'])],
    ['Cevher Usta',()=>USTA.r,[-1.65,2.1],()=>konus(oldu('islik')?[['usta','O konağı bir ben bilirim, bir de… Neyse.']]:oldu('cekmece')?[['usta','O kutu benim değil. Biri sonradan koymuş.']]:[['usta','Elim ayağım tutmuyor evladım. Sen bak, sen bul.']])],
    ['Çırak sazı',[280,320,60,178],[-1.55,2.66],()=>X.cirak()],
    ['Aletler',[343,232,142,116],[-1.0,2.7],soz(['ben','Törpüler, iskarpelalar… Hepsi yerli yerinde. Hırsız bunlara dokunmamış.'])],
    ['Yadigâr’ın yeri',[556,160,106,210],[.05,2.7],async()=>{if(oldu('mektup'))return konus([['ben','Duvarda yalnız izi kalmış. Yüz yıl aynı yerde durmuş.']]);await konus([['ben','Yadigâr’ın yeri bomboş. Ama bir kâğıt iliştirmişler.']]);yap('mektup');yamaCiz();await al('mektup1');await AC.mektup1();await konus([['ben','Gölge… Demek adını böyle koymuş.'],['usta','Çekmece mi? Onu yıllardır açamıyorum. Düğmelerinin sırasını unuttum.']])}],
    ['Yarım tekne',[498,402,82,40],[-.55,2.7],soz(['ben','Yarım kalmış bir tekne. Kenarı kâğıt gibi ince.'])],
    ['Kilitli çekmece',[542,478,134,48],[.05,2.62],async()=>{if(oldu('cekmece'))return var_('muzikkutu')?AC.muzikkutu():null;if(!oldu('mektup'))return konus([['ben','Üç pirinç düğmesi var. Rastgele basmayayım, önce etrafa bakayım.']]);if(await X.cekmece()){yap('cekmece');yamaCiz();Q.tahta();await al('muzikkutu');await AC.muzikkutu()}}],
    ['Kâğıtlar',[708,438,82,36],[.9,2.7],soz(['ben','Nota kâğıtları. Üstünde küçük bir tahta parçası, uçmasınlar diye.'])],
    ['Gaz lambası',[784,392,44,62],[1.2,2.7],soz(['ben','Gaz lambası hâlâ yanıyor. Usta bütün gece uyumamış.'])],
    ['Duvardaki saz',[746,212,48,170],[1.05,2.7],soz(['ben','Bu sağlam. Hırsız yalnız Yadigâr’ı almış, ötekilere bakmamış bile.'])],
    ['Şehir haritası',[832,230,192,134],[1.75,2.66],async()=>{if(oldu('harita'))return konus([['ben','Arkasındaki göz artık boş.']]);if(!oldu('cekmece'))return konus([['ben','Eski bir harita. Altı şehrin üstünde raptiye deliği var.']]);if(await X.harita()){yap('harita');yamaCiz();Q.tahta();await bekle(500);await al('mektup2');await AC.mektup2()}}],
    ['Islık kutusu',[916,424,84,52],[2.15,2.66],async()=>{if(oldu('islik'))return bitirAtolye();if(!oldu('harita'))return konus([['ben',var_('not1')?'Kapanmış. Dün Do ile Sol açıyordu, şimdi açmıyor. Biri şifresini değiştirmiş.':'Yedi tuşlu bir kutu. Her tuşta bir porte var. Neyi çalacağımı bilmiyorum.']]);if(await X.islik()){yap('islik');yamaCiz();await al('yarimev');await AC.yarimev();await bitirAtolye()}}],
    ['Soba',[0,455,52,190],[-2.75,1.9],soz(['ben','Sobanın üstünde çay unutulmuş. Buz gibi.'])]],
   konak:[
    ['Pencere',[66,130,168,290],[-2.5,2.2],soz(['ben','Ay çıkmış. Bahçede kimse yok… galiba.'])],
    ['Beş bardak',[258,448,130,56],[-1.62,2.45],async()=>{if(oldu('bufe'))return konus([['ben','Bardaklar sırasını buldu.']]);if(await X.bardaklar()){yap('bufe');yamaCiz();Q.tahta()}}],
    ['Büfe',[408,448,180,156],[-.62,2.6],async()=>{if(!oldu('bufe'))return konus([['ben','Büfe kilitli, anahtar deliği de yok. Yanındaki masada beş bardak dizili.']]);if(var_('kol'))return konus([['ben','Büfede başka bir şey yok.']]);await al('kol');K.yap.kolalindi=1;yamaCiz();kaydet();await konus([['ben','Bir gramofon kolu.']])}],
    ['Duran saat',[608,226,104,378],[.36,2.6],async()=>{if(oldu('saat')){if(!var_('plak')){await al('plak');await konus([['ben','Saatin içinden plak çıktı.']])}else await konus([['ben','Saat yeniden işliyor.']]);return}if(await X.saat()){yap('saat');yamaCiz();ortam();Q.bardak(392,0,.5);Q.bardak(392,.9,.5);await bekle(900);await al('plak')}}],
    ['Gramofon',[736,354,100,258],[1.1,2.55],async()=>{if(oldu('kol'))return X.gramofon();if(!var_('kol')||!var_('plak'))return konus([['ben',!var_('kol')&&!var_('plak')?'Gramofonun kolu sökülmüş, plağı da yok.':var_('kol')?'Kol tamam. Bir de plak gerek.':'Plak tamam. Ama kolu yok, dönmez.']]);yap('kol');yamaCiz();await X.gramofon()}],
    ['Levha',[830,240,118,56],[1.8,2.6],soz(['ben','“En sevdiğim oyun havası: vuruşunu say.” Ustanın el yazısı bu!'])],
    ['Kasa',[842,308,92,84],[1.8,2.6],async()=>{if(oldu('kasa'))return konus([['ben','Kasa boş.']]);if(await X.kasa()){yap('kasa');yamaCiz();await al('mektup3');await AC.mektup3()}}],
    ['Portreler',[400,138,518,86],[.36,2.5],async()=>{if(oldu('oda'))return konus([['ben','Hepsi birden bana bakıyor. Artık susuyorlar.']]);if(!oldu('kasa'))return konus([['ben','Beş portre. Yaklaşınca sanki mırıldanıyorlar… Ne istediklerini bilmiyorum.']]);if(await X.portreler()){yap('oda');Q.tahta();await bekle(300);Q.tahta(.3);yamaCiz();await konus([['ben','Kitaplık açıldı!']])}}],
    ['Kitaplık',[976,186,224,424],[2.65,2.5],async()=>{if(!oldu('oda'))return konus([['ben','Kitapların hiçbiri tozlu değil. Demek ki bu kitaplık oynuyor.']]);if(K.parca.includes('tekne'))return konus([['ben','Oda boş. Bir daha bakmaya gerek yok.']]);await tekneBul()}],
    ['Şamdan',[434,380,56,76],[-.8,2.6],soz(['ben','Mumlar yeni yakılmış. Benden az önce burada biri vardı.'])]]};
  const USTA={im:[-37,222.5,343,455],r:[70,335,150,310]};
  // ── Bölüm geçişleri ──
  const baslik=async(a,b)=>{perde.classList.add('ac');await bekle(500);const t=e('z-baslik',`<small>${yaz(a)}</small><h1>${yaz(b)}</h1>`,kok);await bekle(2300);t.classList.add('git');setTimeout(()=>t.remove(),500)};
  const yildizla=()=>{K.yildiz[K.oda]=Math.max(1,3-(K.ipucu[K.oda]?1:0)-((K.yanlis[K.oda]||0)>3?1:0));kaydet()};
  async function bitirAtolye(){if(!oldu('konakbul')){await konus([['usta','Dur… O resmi tanıyorum ben. Bende eski konakların resimleri olacaktı.']]);if(!await X.konak())return;yap('konakbul')}
    await konus([['usta','Orası… İlk düğünümü o konakta çalmıştım.'],['ben','Peki bir hırsız sazı neden oraya götürsün?'],['usta','Götüren beni tanıyordur evladım. Hem de çok iyi.']]);yildizla();K.oda='konak';kaydet();await baslik('İkinci mekân','Eski konak');await odaKur(true)}
  async function tekneBul(){jest.uzan=1;await bekle(900);K.parca.push('tekne');kaydet();Q.parca();ustCiz('tekne');yamaCiz();const p=e('z-parca',`<div>${kosesaz(['tekne'],'tekne')}</div><b>Yadigâr’ın teknesi</b><small>Yedi parçadan birincisi</small>`,kok,'button');await new Promise(r=>{p.onclick=r;setTimeout(r,5200)});p.classList.add('git');setTimeout(()=>p.remove(),300);jest.uzan=0;
    await konus([['ben','İçine bir fotoğraf sıkıştırmışlar. Arkasında da küçücük bir nota kâğıdı.']]);await al('foto1',1);await al('olcu11');await AC.foto1();await AC.olcu11();
    const g=e('z-golge',null,dunya);Q.adim(0,1);[.25,.5,.75,1].forEach(t=>Q.adim(t,1));serbest=true;hx=hedefX(150);await bekle(1700);g.remove();ben.hyon=Math.atan2(-2.75-ben.x,-(3-ben.z));await konus([['ben','Bahçede biri var! Kaçıyor!'],[null,'Koşup pencereye vardığında bahçe boştu. Çalıya bir kumaş parçası takılı kalmıştı.']]);await al('kumas');await AC.kumas();
    await konus([['ben','Çarşının mührü. Sıradaki yer belli oldu.']]);yildizla();yap('son');gonder({tur:'iz',durum:'bitti',sonuc:{yildiz:Object.values(K.yildiz).reduce((a,b)=>a+b,0)},kayit:K});sonuc()}
  function sonuc(){const y=k=>'★★★'.slice(0,K.yildiz[k]||0)+'<s>'+'★★★'.slice(K.yildiz[k]||0)+'</s>';const p=e('z-son',`<div><small>Deneme burada bitiyor</small><h1>Sıradaki yer: Kapalı çarşı</h1><p><b>Ustanın atölyesi</b><span>${y('atolye')}</span></p><p><b>Eski konak</b><span>${y('konak')}</span></p><i>Yadigâr’ın yedi parçasından birini buldun.</i></div>`,kok);const s=e('z-sira',null,p.firstChild);e('ana','Baştan oyna',s,'button').onclick=()=>{const n=var_('not1');K=YENI();if(n)K.esya.push('not1');C=sifreler(K.tohum);kaydet();p.remove();odaKur(true)};if(UY.uyg)e('','Kapat',s,'button').onclick=()=>{Q.uyu();gonder({tur:'iz',durum:'kapat'})}}
  // ── Oda ──
  const img=(u,c)=>{const i=new Image();i.className=c;i.alt='';i.decoding='async';i.src=`iz/${u}.webp?v=${UY.v||1}`;return i};
  const yamaCiz=()=>{const o=ODA[K.oda],d={mektupyok:oldu('mektup'),cekmece:oldu('cekmece'),oyuk:oldu('harita'),kutu:oldu('islik'),bufe:oldu('bufe'),saat:oldu('saat'),kol:oldu('kol'),kasa:oldu('kasa'),oda:oldu('oda')};for(const k in o.yama){const v=dunya.querySelector('.y-'+k);if(d[k]&&!v){const i=img(`${K.oda}-${k}`,'z-yama y-'+k),[x,y,w,h]=o.yama[k];yer(i,x/12,y/8,w/12,h/8);yamalar.append(i);i.decode?.().catch(()=>{}).then(()=>requestAnimationFrame(()=>i.classList.add('ac')))}}};
  let yamalar=null;
  async function odaKur(yeni){await odaHazir();return giris(yeni)}
  const ortam=()=>Q.ortam(!ayar.ortam?null:K.oda=='konak'?(oldu('saat')?'saat':null):ODA[K.oda].ortam);
  async function odaHazir(){yakinA='';const o=ODA[K.oda];perde.classList.add('ac');dunya.innerHTML='';const zemin=img(K.oda,'z-zemin');dunya.append(zemin);yamalar=e('z-yamalar',null,dunya);
    for(const[x,y,w,h]of o.cam){const c=e('z-yagmur','<i></i><i></i>',dunya);yer(c,x/12,y/8,w/12,h/8)}
    for(const[x,y,r,s]of o.alev){const a=e('z-alev'+(s?' soba':''),null,dunya);yer(a,(x-r/2)/12,(y-r/2)/8,r/12,r/8);a.style.animationDelay=-(x%7)*.31+'s'}
    if(K.oda!='konak'){const u=img('usta','z-usta'),[x,y,w,h]=USTA.im;yer(u,x/12,y/8,w/12,h/8);dunya.append(u)}
    dunya.append(tuval);
    for(const y of YERLER[K.oda]){const[ad,r,d,f]=y,q=typeof r=='function'?r():r,b=e('z-nokta','<i></i>',dunya,'button');yer(b,q[0]/12,q[1]/8,q[2]/12,q[3]/8);b.setAttribute('aria-label',ad);b.onclick=ev=>{ev.stopPropagation();if(!suruk)yerAc(y)}}
    const[px,py,pz]=o.kam.p;cam.fov=29;cam.aspect=1.5;cam.position.set(px,py,pz);cam.lookAt(...o.kam.h);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
    [ben.x,ben.z]=o.gir;ben.yon=ben.hyon=0;ben.hedef=null;serbest=false;poz.siddet=0;ustCiz();yamaCiz();boyut();ciz();await Promise.race([zemin.decode?.().catch(()=>{}),bekle(9000)]);kaydir(true);perde.classList.remove('ac');ortam()}
  async function giris(yeni){if(K.oda=='egitim')return egitim();
    if(!oldu('g_'+K.oda)){sirada=1;await bekle(700);yuru(K.oda=='atolye'?.75:1.5,K.oda=='atolye'?1.75:1.9);await bekle(1500);if(K.oda=='atolye'){bak(-2.4,2.6);sirada=null;await konus([['usta','Götürmüşler.'],['ben','Yadigâr’ı mı? Buluruz ustam. Çalan onu satar mı dersin?'],['usta','Satamaz. Çalamaz da.'],['ben','Bunu neden söyledi acaba?'],...(var_('not1')?[]:[['nagme','Merak ettiğin yere dokun, oraya yürürsün. Bulduklarını defterine yazarım. Göze dokunursan dokunabileceğin yerler parlar.']])])}else{sirada=null;await konus([['ben','Bu kadar toz var, ama mumlar yanıyor.'],['ben','Gölge, buradaysan… ben de buradayım.']])}ben.hyon=.2;yap('g_'+K.oda)}
    else if(oldu('son')&&!yeni)sonuc()}
  // ── Eğitim: hırsızlıktan bir gün önce, gündüz. Her adım yapılınca ilerler. ──
  const GEC=Symbol('gec');
  async function egitim(){const bu=egit={izin:[],ok:{}};const a=async p=>{const v=await p;if(egit!==bu)throw GEC;return v},ol=f=>a(new Promise(r=>{const t=setInterval(()=>{if(egit!==bu||f()){clearInterval(t);r()}},110)}));
    const g=e('z-gorev',`<span class="yuz">${NAGME}</span><span class="ic"><p role="status"></p><span class="nk"></span></span>`,kok),gc=e('gec','Eğitimi geç',g,'button');g.hidden=true;kok.classList.add('egitimde');let yer_=null;
    const temiz=()=>{yer_?.remove();yer_=null;kok.querySelectorAll('.isaret,.hedef').forEach(q=>q.classList.remove('isaret','hedef'))};
    const gorev=(t,i,{nokta,dug,isik}={})=>{temiz();g.hidden=false;g.querySelector('p').textContent=t;g.querySelector('.nk').innerHTML=Array.from({length:6},(_,j)=>`<i class="${j<i?'on':''}"></i>`).join('');g.classList.remove('gel');void g.offsetWidth;g.classList.add('gel');bu.izin=nokta?[nokta]:[];yakinA='';
      if(nokta)kok.querySelector(`.z-nokta[aria-label="${nokta}"]`)?.classList.add('hedef');if(dug)kok.querySelector(`[data-k=${dug}]`)?.classList.add('isaret');if(isik){yer_=e('z-yerisik',null,dunya);const[x,y]=at(isik[0],0,isik[1]);yer_.style.left=x/12+'%';yer_.style.top=y/8+'%';dunya.insertBefore(yer_,tuval)}};
    const sus=()=>{temiz();g.hidden=true};
    const bit=()=>{egit=null;kok.classList.remove('egitimde');temiz();g.remove();sirada=konusuyor=null;alt.innerHTML='';kapatY?.(null);ben.hedef=null;delete K.yanlis.egitim;const d=K.donus;delete K.donus;K.oda=d||'atolye';ayarla({egitim:true});return d};
    gc.onclick=async()=>{Q.dugme();bit();perde.classList.add('ac');await bekle(500);await odaKur(true)};
    try{sirada=1;await a(bekle(500));bak(-2.4,2.6);sirada=null;
      await a(konus([['usta','Hoş geldin evladım. Demek çırak sensin. Gez, atölyeyi tanı.'],['nagme','Ben Nağme. Burada işler nasıl yürüyor, birlikte deneyelim.']]));
      const kol=await a(sor('Nasıl yürümek istersin? Sonra ayarlardan değiştirebilirsin.',['Dokunarak','Joystick ile']));ayarla({kontrol:kol?'kol':'dokun'});
      const I=[-1.0,1.5];gorev(kol?(DOKUN?'Soldaki joystick’i it, halıdaki ışığın içine gir.':'Joystick’i ya da ok tuşlarını kullan, halıdaki ışığın içine gir.'):'Halıdaki ışığa dokun, oraya yürü.',0,{isik:I});await ol(()=>Math.hypot(ben.x-I[0],ben.z-I[1])<.45&&!ben.hedef);Q.bul();
      if(EN*ks-W>60){gorev('Parmağını sağa sola kaydır, odanın öbür ucuna bak.',1);bu.ok.bak=0;await ol(()=>bu.ok.bak>90);await a(bekle(700))}
      gorev(kol?'Şimdi pencerenin yanındaki saza yaklaş. Adı sağda çıkınca ona dokun.':'Şimdi pencerenin yanındaki saza dokun.',1,{nokta:'Çırak sazı'});await ol(()=>bu.ok.saz&&!mesgul());
      gorev('Yukarıdaki göze dokun. Dokunabileceğin yerler parlar.',2,{dug:'goz'});kok.querySelectorAll('.z-nokta').forEach(q=>q.classList.add('goster'));await ol(()=>bu.ok.goz);await a(bekle(1900));
      sus();await a(konus([['usta','Sana bir defter ayırdım, dolabın üstündeki kutuda. Do, sonra Sol: kapağı öyle açılır.']]));
      gorev(kol?'Dolabın üstündeki kutuya yaklaş, dokun ve iki sesi çal.':'Dolabın üstündeki kutuya dokun, iki sesi çal.',3,{nokta:'Islık kutusu'});await ol(()=>bu.ok.kutu&&!mesgul());
      sus();await a(al('not1'));gorev('Bulduğun her şey defterinde durur. Defteri aç, ustanın notunu oku.',4,{dug:'defter'});await ol(()=>bu.ok.not&&!mesgul());
      sus();kok.querySelector('[data-k=ipucu]')?.classList.add('isaret');await a(konus([['nagme','Takılırsan ampule dokun, ipucu veririm. Ama her mekânda tek hakkın var, bir yıldız da götürür.']]));
      gorev(kol?'Son iş: duvarın ortasındaki büyük saza git.':'Son iş: duvarın ortasındaki büyük saza dokun.',5,{nokta:'Yadigâr'});await ol(()=>bu.ok.yadigar&&!mesgul());
      const geri=bit();if(!geri)await baslik('Ertesi gece','Ustanın atölyesi');else{perde.classList.add('ac');await bekle(600)}await odaKur(true)}
    catch(h){if(h!==GEC)throw h}}
  // ── Ayarlar ──
  const ayarlar=()=>yakin('Ayarlar',({gv,kap})=>{const s=(ad,k,L)=>{const d=e('z-ayr',`<b>${ad}</b><span role="group" aria-label="${ad}"></span>`,gv);L.forEach(([v,t])=>{const b=e(ayar[k]===v?'on':'',t,d.lastChild,'button');b.setAttribute('aria-pressed',ayar[k]===v);b.onclick=()=>{Q.dugme(0,.5);ayarla({[k]:v});for(const q of d.lastChild.children){q.classList.toggle('on',q==b);q.setAttribute('aria-pressed',q==b)}if(k=='ekran')boyut();if(k=='ortam')ortam()}})};
    s('Yürüme','kontrol',[['dokun','Dokunarak'],['kol','Joystick']]);if(DOKUN&&Math.min(innerWidth,innerHeight)<600&&innerHeight>innerWidth||yan)s('Ekran','ekran',[['yan','Yan'],['dik','Dik']]);s('Ortam sesi','ortam',[[true,'Açık'],[false,'Kapalı']]);const r=e('z-sira',null,gv);if(!egit)e('','Eğitimi baştan oyna',r,'button').onclick=()=>kap('egit')}).then(async v=>{if(v!='egit')return;K.donus=K.oda;K.oda='egitim';kaydet();perde.classList.add('ac');await bekle(500);await odaKur(true)});
  const ayD=e('z-yuv z-ayar','<svg viewBox="0 0 24 24"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.600"/><circle cx="8" cy="17" r="2.600"/></svg>',kok,'button');ayD.setAttribute('aria-label','Ayarlar');ayD.onclick=()=>{if(!mesgul())ayarlar()};
  // ── Dokunma: boş yere yürü, parmakla sağa sola bak ──
  Q.ses();let suruk=false,p0=null;kok.addEventListener('pointerdown',v=>{Q.ses();suruk=false;p0=dunya.contains(v.target)?[...nok(v),dx]:null});
  kok.addEventListener('pointermove',v=>{if(!p0||yakinAcik)return;const a=nok(v)[0]-p0[0];if(!suruk&&Math.abs(a)<9)return;suruk=true;serbest=true;hx=kis(p0[2]-a,0,Math.max(0,EN*ks-W));dx=hx;if(egit)egit.ok.bak=Math.max(egit.ok.bak||0,Math.abs(a))});
  dunya.addEventListener('click',v=>{if(suruk||mesgul()||!p0)return;const r=kut(dunya),[nx,ny]=nok(v),n=new T.Vector2((nx-r.x)/r.w*2-1,1-(ny-r.y)/r.h*2),q=new T.Raycaster();q.setFromCamera(n,cam);const t=-q.ray.origin.y/q.ray.direction.y;const x=q.ray.origin.x+q.ray.direction.x*t,z=-(q.ray.origin.z+q.ray.direction.z*t);Q.ses();yuru(t>0&&t<20?x:q.ray.direction.x*9,t>0&&t<20?z:2.6)});
  addEventListener('keydown',v=>{if(v.key=='Escape')kapatY?.(null)});
  addEventListener('resize',boyut);
  document.addEventListener('visibilitychange',()=>{uyur=document.hidden;if(uyur)Q.uyu();else{once=performance.now();Q.uyan()}});
  // Hazırlık: konuşma balonundaki yüz, hız ölçümü
  const yuzCek=()=>{av.position.set(0,0,0);av.rotation.y=-.35;av.updateMatrixWorld(true);poz.basY=.1;B.uygula();const k=new T.PerspectiveCamera(24,1,.05,20),y=-.13;k.position.set(0,y+.02,1.5);k.lookAt(0,y-.02,0);an.position.set(-1.4,2,3);an.target.position.set(0,0,0);ark.position.set(1.5,1.5,-2);ark.target.position.set(0,0,0);gol.visible=false;R.setPixelRatio(1);R.setSize(200,200,false);R.render(sc,k);const c=document.createElement('canvas');c.width=c.height=200;c.getContext('2d').drawImage(R.domElement,0,0);gol.visible=true;return c.toDataURL('image/webp',.9)};
  YUZ.ben=`<img src="${yuzCek()}" alt="">`;
  await Promise.all([cssY,Promise.race([Promise.all(['800 20px Figtree','italic 20px NotoI'].map(f=>document.fonts.load(f))),bekle(1500)]).catch(()=>{})]);
  if(UY.sinama)window.__iz={ayar,ayarla,egit:()=>egit,yan:()=>yan,odaHazir,giris,yuz:()=>YUZ.ben.match(/src="([^"]+)/)[1],K:()=>K,C:()=>C,X,AC,ben,poz,ciz,yuru,odaKur,ODA,USTA,mesgul,kap:()=>kapatY,
    cek:(sn,z,yon,oda,oz={},px=2)=>{const o=ODA[oda].kam;cam.position.set(...o.p);cam.lookAt(...o.h);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);Object.assign(poz,{adim:0,siddet:0,egil:0,basY:0,basX:0,uzan:0,dusun:0,kalp:0},oz);const e1=ks,e2=tb,e3=[ben.x,ben.z,ben.yon];ks=px;ben.x=sn;ben.z=z;ben.yon=yon;const ob=BOY*ks/(2*Math.tan(29*Math.PI/360))/(o.p[2]+z);tb=[Math.ceil(1.75*ob/2)*2,Math.ceil(2.32*ob/2)*2];R.setPixelRatio(1);R.setSize(tb[0],tb[1],false);ciz();const[a,b]=at(sn,0,z),c=[Math.round(a*ks-tb[0]/2),Math.round(b*ks-tb[1]*.93),tb[0],tb[1]].map(v=>v/ks),u=R.domElement.toDataURL('image/png');ks=e1;tb=e2;[ben.x,ben.z,ben.yon]=e3;boyut();return{u,c}}};
  const gl=R.getContext(),pk=new Uint8Array(4);
  if(!ayar.egitim&&!oldu('g_atolye')&&K.oda=='atolye')K.oda='egitim';
  await odaHazir();{const olc=()=>{const a=performance.now();for(let i=0;i<4;i++){ciz();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pk)}return(performance.now()-a)/4};olc();let ms=olc();while(ms>14&&piksel>1){piksel=Math.max(1,piksel-.35);boyut();ms=olc()}if(ms>30){piksel=.8;boyut()}}
  once=performance.now();rid=requestAnimationFrame(dongu);gonder({tur:'iz',durum:'hazir'});
  // Konuşmalar 'hazır'dan sonra başlar: uygulama yükleniyor perdesini ancak o zaman kaldırır (ilk açılışta "Oyun açılamadı" çıkıyordu)
  if(yan){const c=e('z-cevir','<svg viewBox="0 0 64 64"><rect x="20" y="8" width="24" height="48" rx="5"/><path d="M29 13h6"/></svg><b>Telefonunu yan çevir</b>',kok);sirada=1;await bekle(UY.sinama?300:2600);sirada=null;c.classList.add('git');setTimeout(()=>c.remove(),400)}
  giris().catch(h=>console.error(h));
}
