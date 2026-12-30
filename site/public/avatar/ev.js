// Kendi saz evin (Burak, 30 Aralık 2026; uygulama deposunda scripts/ev/OKU.md): gerçek 3D oda (ev-oda.js), her yöne yürünür,
// kamera avatarın çevresinde döner. Yalnız davetliler girer, en çok dört kişi. Sunucu işi uygulamadan geçer (köprü aşağıda):
//   sayfadan: {tur:'ev', is:'hazir'|'kapat'|'paket'} · {is:'iste', n, d} · {is:'dinle', n, ne:'ev'|'kisiler'|'yazi', ev} · {is:'birak', n} · {is:'yer', ev, v}
//   uygulamadan: {n, v} ya da {n, hata:{code, message}}
// Uygulamasız ya da Gold'suz: ev tek başına gezilir, kimse çağrılamaz.
import {beden} from './poz-beden.js?v=2';
import {oda,it,yol,YER,KAPI,SEMAVER,SAZLIK,DUZEN,EN,BOY} from './ev-oda.js?v=4';
import {t} from './dil.js';
const OL=1/5.1, HIZ=1.35, DON=9, kis=(v,a,b)=>Math.min(b,Math.max(a,v)), aci=a=>Math.atan2(Math.sin(a),Math.cos(a));
const TUT={dirsek:[-1.5,-2.42,0],el:[-.5,-2.72,1]};
const ESER=[['Huma Kuşu','huma-kusu'],['Urfa Divan Ayağı','divan-ayagi'],['Hüzzam taksimi','huzzam-taksim']];
// Numaralar sunucudan geçmez ama iki telefonda aynı olmalı: listelerin sırasını değiştirme, sona ekle. Söz 0+, emoji 30+, hareket 60+
const SOZ=['Hoş geldin!','Hoş bulduk!','Selam!','Çay içer misin?','Eline sağlık!','Bir türkü çalar mısın?','Hadi birlikte çalalım','Çok güzel çaldın!','Bugün ne çalıştın?','Evin çok güzel olmuş','Otursana','Teşekkür ederim','Rica ederim','Evet','Hayır','Biraz bekle','Haklısın','Çok komik','Kolay gelsin','Görüşürüz!'];
const EMOJI=['😀','😂','😍','😎','🤔','😮','🥳','❤️','👏','👍','🙏','🎵','🌹','☕','🔥','😴'];
const V3=(a,b)=>[a,b];
const HAREKET=[ // [ad, süre, poz(sn, ilerleme) → iskelete eklenen]
  ['El salla',2.6,s=>({kol:{R:[[-.55,.55,.25],[-.25+.35*Math.sin(s*9),.95,.15]]},basZ:.06})],
  ['Alkışla',2.8,s=>({alkis:1,vur:.5+.5*Math.sin(s*18)})],
  ['Eyvallah',2.4,(s,u)=>({kalp:Math.min(1,Math.sin(u*Math.PI)*2),egil:.16*Math.sin(u*Math.PI),basX:.14*Math.sin(u*Math.PI)})],
  ['Oyna',5,s=>({kol:{L:[[.72,.5+.1*Math.sin(s*7),.2],[.1,.95,.25*Math.sin(s*7)]],R:[[-.72,.5-.1*Math.sin(s*7),.2],[-.1,.95,-.25*Math.sin(s*7)]]},adim:s*.9,siddet:.32,basZ:.12*Math.sin(s*3.5),don:.55*Math.sin(s*1.75)})],
  ['Kahkaha at',2.6,s=>({kol:{L:[[.52,-.82,.10],[-.74,-.06,.62]],R:[[-.46,-.80,.30],[.72,.10,.62]]},basX:-.10+.05*Math.sin(s*16),basZ:-.12,egil:.03+.03*Math.sin(s*16)})],
  ['Düşün',3,()=>({dusun:1,basZ:.10,basY:-.12})]];
const EMO0=30, HAR0=60;
const HAZIR=k=>k<EMO0?t(SOZ[k]):k<HAR0?EMOJI[k-EMO0]:'';

const CSS=`#ev{position:fixed;inset:0;overflow:hidden;background:#0d0a10;color:#fff7e8;font:16px/1.4 Figtree,system-ui,sans-serif;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
#ev canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;background:#0d0a10!important}
#ev button{font:700 15px Figtree,system-ui,sans-serif;color:inherit;min-height:44px;border-radius:22px;padding:0 16px;background:#fff2;border:0;cursor:pointer;touch-action:manipulation}
#ev button:disabled{opacity:.5}#ev .ana{background:#f0c65a;color:#2a1606}
#ev .ust{position:absolute;left:12px;right:12px;top:calc(10px + var(--ust));display:flex;gap:8px;align-items:center;pointer-events:none;z-index:4}#ev .ust>*{pointer-events:auto}
#ev .ust b{flex:1;min-width:0;font-size:17px;text-shadow:0 1px 6px #000;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;pointer-events:none}#ev .ust button{background:#14101acc}
#ev .adlar{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2}
#ev .kisi{position:absolute;left:0;top:0;display:grid;justify-items:center;gap:5px;width:0;will-change:transform}
#ev .kisi>*{width:max-content}#ev .kisi i{font:700 13px Figtree,system-ui,sans-serif;background:#14101ab8;border-radius:10px;padding:2px 9px}#ev .kisi.ben i{display:none}
#ev .balon{max-width:200px;background:#fff8ea;color:#22150a;font-weight:700;font-size:15px;line-height:1.3;border-radius:16px;padding:7px 12px;overflow-wrap:anywhere;text-align:center;animation:evcik .18s ease-out}#ev .balon.emo{font-size:34px;background:none;padding:0;line-height:1.1}
@keyframes evcik{from{opacity:0;transform:translateY(6px)}}
#ev .alt{position:absolute;left:0;right:0;bottom:0;z-index:4;padding:10px 12px calc(12px + var(--alt));display:grid;gap:8px;pointer-events:none;max-width:720px;margin:auto}#ev .alt>*{pointer-events:auto}
#ev .sira{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}#ev .sira::-webkit-scrollbar{display:none}#ev .sira button{flex:none;background:#14101acc}#ev .sira .ana{background:#f0c65a}#ev .sira [aria-pressed=true]{background:#fff8ea;color:#22150a}#ev .sira .emj{font-size:24px;padding:0 10px}
#ev form.yz{display:flex;gap:8px}#ev input{flex:1;min-width:0;font:16px Figtree,system-ui,sans-serif;color:#fff7e8;background:#14101ae0;border:1px solid #fff3;border-radius:22px;min-height:44px;padding:0 16px;user-select:text;-webkit-user-select:text}#ev input::placeholder{color:#fff9}
#ev .haber{position:absolute;left:12px;right:12px;top:calc(64px + var(--ust));margin:auto;width:fit-content;max-width:calc(100% - 24px);background:#fff8ea;color:#22150a;border-radius:16px;padding:9px 15px;font-weight:700;font-size:14px;text-align:center;z-index:6}
#ev .kol{position:absolute;left:18px;bottom:calc(126px + var(--alt));width:104px;height:104px;border-radius:50%;background:#fff1;border:2px solid #fff4;z-index:3;touch-action:none}#ev .kol s{position:absolute;left:30px;top:30px;width:40px;height:40px;border-radius:50%;background:#fff8eacc}#ev.yazili .kol{bottom:calc(178px + var(--alt))}
#ev .perde{position:absolute;inset:0;z-index:8;display:grid;place-items:end center;background:linear-gradient(#0d0a1055,#0d0a10cc);padding:calc(60px + var(--ust)) 12px calc(12px + var(--alt))}
#ev .kart{width:min(460px,100%);max-height:100%;overflow-y:auto;background:#1b1622;border-radius:26px;padding:20px;display:grid;gap:12px}
@media(min-width:760px){#ev .perde{place-items:center}}
#ev .kart h1,#ev .kart h2{margin:0;font-size:24px;line-height:1.2;font-weight:800;text-wrap:balance}#ev .kart h2{font-size:16px;margin-top:4px}#ev .kart p{margin:0;color:#d8cfdc;font-size:15px}
#ev .satir{display:flex;align-items:center;gap:10px;background:#fff1;border-radius:18px;padding:8px 8px 8px 14px;min-height:56px}#ev .satir span{flex:1;min-width:0;display:grid}#ev .satir span b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#ev .satir small{color:#c9bfce;font-size:13px}
#ev .iki{display:grid;grid-template-columns:1fr 1fr;gap:8px}#ev .sec{display:flex;gap:8px;flex-wrap:wrap}#ev .sec button[aria-pressed=true]{background:#f0c65a;color:#2a1606}#ev .sec .renk{width:44px;padding:0;border:3px solid #0000}#ev .sec .renk[aria-pressed=true]{border-color:#f0c65a}
#ev :focus-visible{outline:3px solid #f0c65a;outline-offset:2px}`;

// Uzaktan görünen eşya için: yakın noktaları birleştirip üçgen sayısını düşürür (duvardaki sazlar)
const seyrelt=(T,g,b=.035)=>{const p=g.attributes.position,I=g.index,M=new Map(),K=new Uint32Array(p.count);for(let i=0;i<p.count;i++){const k=Math.round(p.getX(i)/b)+','+Math.round(p.getY(i)/b)+','+Math.round(p.getZ(i)/b);if(!M.has(k))M.set(k,i);K[i]=M.get(k)}const L=[];for(let i=0;i<I.count;i+=3){const a=K[I.getX(i)],c=K[I.getX(i+1)],d=K[I.getX(i+2)];if(a!=c&&c!=d&&a!=d)L.push(a,c,d)}const y=new T.BufferGeometry();for(const n in g.attributes)y.setAttribute(n,g.attributes[n]);y.setIndex(L);return y};

// ── Köprü ──
function kopru(UY,gonder){
  if(!UY.uyg||!UY.uid)return null;let n=0;const yanit=new Map(),dinleyen=new Map(),yolla=m=>gonder({tur:'ev',...m});
  const gel=m=>{if(!m||typeof m!='object')return;const f=dinleyen.get(m.n);if(f)return f(m.v);const y=yanit.get(m.n);if(!y)return;yanit.delete(m.n);clearTimeout(y.s);m.hata?y.ko(m.hata):y.ok(m.v)};
  globalThis.__evGel=gel;addEventListener('message',e=>{if(e.source===parent&&e.origin===location.origin&&e.data?.__ev)gel(e.data.__ev)});
  return{iste:(islem,d={})=>new Promise((ok,ko)=>{const k=++n;yanit.set(k,{ok,ko,s:setTimeout(()=>{yanit.delete(k);ko({code:'unavailable'})},25000)});yolla({is:'iste',n:k,d:{...d,islem}})}),
    dinle:(ne,ev,f)=>{const k=++n;dinleyen.set(k,f);yolla({is:'dinle',n:k,ne,ev});return()=>{if(dinleyen.delete(k))yolla({is:'birak',n:k})}},
    yer:(ev,v)=>yolla({is:'yer',ev,v})}}

export async function ev({T,kur,R,sc,UY,gonder,golgeDoku,ILK,cevir}){
  const bag=kopru(UY,gonder), haberci=is=>gonder({tur:'ev',is}), BEN=UY.uid||'ben', mobil=matchMedia('(pointer:coarse)').matches;
  const st=document.createElement('style');st.textContent=CSS;document.head.append(st);
  const kok=document.createElement('div');kok.id='ev';kok.style.setProperty('--ust',`max(${+UY.ust||0}px,env(safe-area-inset-top,0px))`);kok.style.setProperty('--alt',`max(${+UY.alt||0}px,env(safe-area-inset-bottom,0px))`);
  const yap=(e,c,m)=>{const q=document.createElement(e);if(c)q.className=c;if(m!=null)q.textContent=m;return q}, dug=(m,f,c)=>{const b=yap('button',c,m);b.type='button';b.onclick=f;return b};
  const adlar=yap('div','adlar'),ust=yap('div','ust'),alt=yap('div','alt'),haber=yap('div','haber');haber.hidden=true;haber.setAttribute('role','status');
  const baslik=yap('b'),cikD=dug(t('Çık'),()=>evden());ust.append(baslik,cikD);
  const kol=yap('div','kol'),top=yap('s');kol.append(top);kol.hidden=!mobil;
  document.getElementById('sahne')?.remove();document.getElementById('panel')?.remove();document.body.style.display='block';
  kok.append(R.domElement,adlar,ust,alt,kol,haber);document.body.append(kok);
  let hs=0;const soyle=(m,sn=3.2)=>{haber.textContent=m;haber.hidden=!m;clearTimeout(hs);hs=setTimeout(()=>{haber.hidden=true},sn*1000)};
  const hataYaz=e=>soyle(e?.message||t('İnternet bağlantını kontrol edip tekrar dene.'));

  // ── Sahne ──
  for(const c of[...sc.children])sc.remove(c);
  R.setClearColor('#0b0a12',1);R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.setScissorTest(false);sc.fog=null;sc.environmentIntensity=.3;
  let oran=Math.min(mobil?1.6:2,devicePixelRatio||1);R.setPixelRatio(oran);
  const cam=new T.PerspectiveCamera(50,1,.08,40);
  const kurParca=async renkler=>{const L=[];for(const r of renkler){const g=await kur({...cevir(null),poz:'saz',sazrenk:r}),u=new T.Group();g.updateMatrixWorld(true);const p=[];g.traverse(q=>{if(q.isMesh&&q.name=='saz')p.push(q)});for(const q of p){const m=q.clone();m.geometry=seyrelt(T,q.geometry);q.matrixWorld.decompose(m.position,m.quaternion,m.scale);u.add(m)}const d=new T.Group();u.rotation.z=1.02;d.add(u);L.push(d)}return L};
  const O=oda({T,sc,R,kurParca,mobil});O.duzenle(UY.duzen||{});

  // ── Kişiler ──
  const KISI=new Map(); // uid → kişi
  const kuyruk={p:Promise.resolve()};const sirala=f=>(kuyruk.p=kuyruk.p.then(f,f)); // avatarlar tek tek kurulur, ekran donmasın
  const lekeM=new T.MeshBasicMaterial({map:golgeDoku(),transparent:true,depthWrite:false,opacity:.5});
  const govdeKur=async(k,tut)=>{const b=await beden({T,kur,S:k.s,OL,...(tut?{tut:TUT}:{})});b.g0.traverse(q=>{if(q.isMesh)q.castShadow=q.receiveShadow=false});b.av.position.y=7.5*OL;b.av.visible=false;k.g.add(b.av);b.sifir={...b.poz};return b};
  const kisiEkle=(uid,ad,s)=>{const k={uid,ad,s:cevir(s||null),x:KAPI.x,z:KAPI.z,y:KAPI.y,hedef:null,yer:-1,otur:0,el:0,siddet:0,adim:0,g:new T.Group(),dog:performance.now(),hr:null,cal:-1};
    k.g.position.set(k.x,0,k.z);k.g.rotation.y=k.y;const l=new T.Mesh(new T.PlaneGeometry(.95,.75),lekeM);l.rotation.x=-Math.PI/2;l.position.y=.022;k.g.add(l);k.leke=l;sc.add(k.g);
    k.d=yap('div','kisi'+(uid==BEN?' ben':''));k.bal=yap('div','balon');k.bal.hidden=true;k.d.append(k.bal,yap('i',null,ad));adlar.append(k.d);KISI.set(uid,k);
    k.hazir=sirala(async()=>{if(k.gitti)return;try{const b=await govdeKur(k,false);if(k.gitti)return;k.b=b;k.bardak=O.bardak();k.bardak.visible=false;b.g0.add(k.bardak);k.bardak.scale.setScalar(1/OL)}catch(e){console.error(e);if(!k.yedek){k.yedek=1;k.s=cevir(null);k.b=await govdeKur(k,false)}}});return k};
  const at=g=>g.traverse(o=>{if(o.isSkinnedMesh)o.geometry.dispose();o.material?.dispose?.()});
  const kisiSil=uid=>{const k=KISI.get(uid);if(!k)return;k.gitti=1;KISI.delete(uid);k.d.remove();sc.remove(k.g);k.leke.geometry.dispose();for(const b of[k.b,k.sb])if(b)at(b.av);if(calan==uid)sustur()};
  const sazli=k=>{if(k.sb||k.sk)return;k.sk=1;sirala(async()=>{if(k.gitti)return;try{const b=await govdeKur(k,true);if(!k.gitti)k.sb=b}catch(e){console.error(e)}})};
  const balon=(k,m,sn,emo)=>{k.bal.textContent=m;k.bal.className='balon'+(emo?' emo':'');k.bal.hidden=false;k.bal.style.animation='none';void k.bal.offsetWidth;k.bal.style.animation='';clearTimeout(k.bs);k.bs=setTimeout(()=>{k.bal.hidden=true},sn*1000)};
  const goster=(k,n)=>{if(n<0)return;if(n>=HAR0){const h=HAREKET[n-HAR0];if(h)k.hr={h,t0:performance.now()}}else if(HAZIR(n))balon(k,HAZIR(n),n>=EMO0?3:4,n>=EMO0)};

  const ben=kisiEkle(BEN,UY.ad||t('Sen'),UY.s);

  // ── Yürüme ──
  let sonra=null; // varınca yapılacak iş
  const doluMu=i=>[...KISI.values()].some(k=>k!==ben&&k.yer==i);
  const kalk=k=>{if(k.yer<0)return;const y=YER[k.yer];k.yer=-1;const u=y.tur=='minder'?.62:.30;[k.x,k.z]=it(y.x+Math.sin(y.y)*u,y.z+Math.cos(y.y)*u)};
  const git=(x,z,f)=>{kalk(ben);ben.hedef=it(x,z);sonra=f||null;yolla()};
  const oturt=(k,i)=>{k.yer=i;k.hedef=null;k.x=YER[i].x;k.z=YER[i].z};
  const otur=i=>{if(ben.yer==i)return;if(doluMu(i)){soyle(t('Burası dolu.'));return}const y=YER[i];git(y.x+Math.sin(y.y)*.3,y.z+Math.cos(y.y)*.3,()=>{if(doluMu(i))return;oturt(ben,i);yolla();ciz()})};
  const elim=h=>{if(ben.el==h)h=0;if(ben.el==1&&h!=1&&ben.cal>=0)cal(-1);ben.el=h;if(h==1)sazli(ben);yolla();ciz()};
  const adimla=(k,dt)=>{ // hedefe doğru, eşyanın kenarından kayarak
    let hiz=0;if(k.hedef&&k.yer<0){if(k.yh!==k.hedef){k.yh=k.hedef;k.yL=k===ben&&kolYolda?[k.hedef]:yol(k.x,k.z,...k.hedef)}while(k.yL.length>1&&Math.hypot(k.yL[0][0]-k.x,k.yL[0][1]-k.z)<.07)k.yL.shift();const H=k.yL[0],dx=H[0]-k.x,dz=H[1]-k.z,u=Math.hypot(dx,dz);if(u<.05&&k.yL.length<2){k.hedef=null;if(k===ben&&sonra){const f=sonra;sonra=null;f()}else if(k===ben)yolla();if(k!==ben&&k.gy!=null)k.yon=k.gy}
      else{const a=Math.min(u,HIZ*(k!==ben&&u>2?1.5:1)*dt),ox=k.x,oz=k.z;let[x,z]=it(k.x+dx/u*a,k.z+dz/u*a);
        if(Math.hypot(x-ox,z-oz)<a*.35){k.taraf=k.taraf||(Math.random()<.5?1:-1);[x,z]=it(ox+(dx/u*.3-dz/u*k.taraf)*a,oz+(dz/u*.3+dx/u*k.taraf)*a);k.sikis=(k.sikis||0)+dt;if(k.sikis>1.6){k.sikis=0;k.taraf=-(k.taraf||1);if(k===ben&&!sonra)k.hedef=null}}else if(k.sikis){k.sikis=Math.max(0,k.sikis-dt*.4);if(!k.sikis)k.taraf=0}
        hiz=Math.hypot(x-ox,z-oz)/dt;if(hiz>.05)k.yon=Math.atan2(x-ox,z-oz);k.x=x;k.z=z}}
    if(k.yer>=0)k.yon=YER[k.yer].y;if(k.yon!=null)k.y+=aci(k.yon-k.y)*Math.min(1,DON*dt);
    k.siddet+=((hiz>.05?1:0)-k.siddet)*Math.min(1,10*dt);k.adim+=hiz*dt/1.12;k.otur+=((k.yer>=0?1:0)-k.otur)*Math.min(1,6*dt)};
  const pozla=(k,sn)=>{const b=k.el==1&&k.sb&&k.siddet<.5?k.sb:k.b;if(!b)return;for(const q of[k.b,k.sb])if(q)q.av.visible=q===b;
    const p=b.poz,y=YER[k.yer]||k.sonYer;if(k.yer>=0)k.sonYer=y;Object.assign(p,b.sifir);p.adim=k.adim;p.siddet=k.siddet;const o=k.otur<.01?0:k.otur>.99?1:k.otur;if(o)p[y?.tur=='minder'?'otur':'koltuk']=o;
    p.basY=.10*Math.sin(sn*.6+k.dog);p.basX=.03*Math.sin(sn*.9+k.dog);p.egil=.012*Math.sin(sn*1.7+k.dog);let don=0;
    if(k.hr){const u=(performance.now()-k.hr.t0)/1000;if(u>k.hr.h[1]||k.siddet>.6)k.hr=null;else{const{don:d=0,...e}=k.hr.h[2](u,u/k.hr.h[1]);don=d*(1-o);if(o){delete e.adim;delete e.siddet}if(b===k.b||!e.kol)Object.assign(p,e)}}
    const cay=k.el==2&&b===k.b;if(k.bardak)k.bardak.visible=cay;
    if(cay&&!p.kol&&!p.alkis){const u=(sn+k.dog%7)%7,y=u<1.2?u/1.2:u<2.4?1:u<3.4?1-(u-2.4):0,s=y*y*(3-2*y);p.kol={R:[[-.34+.10*s,-.90+.26*s,.30+.28*s],[.26+.10*s,.10+.62*s,.95-.32*s]]};p.basX+=-.10*s}
    b.uygula();k.g.position.set(k.x,0,k.z);k.g.rotation.y=k.y+don;
    // oturunca kalça sedirin üstüne gelsin
    b.av.position.set(0,7.5*OL+(y?.tur=='koltuk'?-.035*o:y?.tur=='minder'?.09*o:0),0);k.leke.visible=o<.5;
    if(b.K.mizrap)b.K.mizrap.rotation.z=k.cal>=0?Math.sin(sn*15+k.dog)*.15*(.5+duz):0;if(k.cal>=0){p.basZ=.07*Math.sin(sn*2+k.dog)}
    if(cay){const e=b.K.dirR;b.av.updateMatrixWorld(true);const v=new T.Vector3(-.03,-1.18,.16);e.localToWorld(v);b.g0.worldToLocal(v);k.bardak.position.copy(v)}};

  // ── Kamera: avatarın çevresinde ──
  const K={yaw:Math.PI+.35,egim:.36,uz:3.6,x:0,z:0,y:1.05};let W=1,H=1;
  const boyutla=()=>{W=kok.clientWidth;H=kok.clientHeight;R.setPixelRatio(oran);R.setSize(W,H,false);cam.aspect=W/H;cam.fov=W<H?58:44;cam.updateProjectionMatrix()};new ResizeObserver(()=>{boyutla();R.render(sc,cam)}).observe(kok);boyutla();
  K.x=ben.x;K.z=ben.z;K.yaw=.42;
  const kamera=dt=>{const f=Math.min(1,6*dt),hy=ben.yer>=0?.85:1.15;K.x+=(ben.x-K.x)*f;K.z+=(ben.z-K.z)*f;K.y+=(hy-K.y)*f;const c=Math.cos(K.egim);cam.position.set(K.x+Math.sin(K.yaw)*c*K.uz,K.y+Math.sin(K.egim)*K.uz,K.z+Math.cos(K.yaw)*c*K.uz);cam.lookAt(K.x,K.y,K.z)};

  // ── Dokunma: sürükle bakar, dokun yürür / oturur / alır; iki parmak ya da tekerlek yaklaştırır ──
  const ray=new T.Raycaster(),par=new Map();let bas0=null,uzak=0;const tv=R.domElement;
  const izi=new T.Mesh(new T.RingGeometry(.13,.18,32),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0,depthWrite:false}));izi.rotation.x=-Math.PI/2;izi.position.y=.028;sc.add(izi);
  const ekranda=(k,h=1)=>{const v=new T.Vector3(k.x,h,k.z).project(cam);return[(v.x+1)*W/2,(1-v.y)*H/2,v.z]};
  const dokun=(X,Y)=>{if(acikKart)return;
    for(const k of KISI.values()){if(k===ben)continue;const[a,b,z]=ekranda(k,k.yer>=0?.8:1),[,u]=ekranda(k,k.yer>=0?1.3:1.75);if(z<1&&Math.abs(X-a)<Math.max(26,(b-u)*.42)&&Math.abs(Y-b)<Math.max(40,(b-u)*1.2)){kisiKarti(k);return}}
    ray.setFromCamera(new T.Vector2(X/W*2-1,1-Y/H*2),cam);const L=ray.intersectObject(O.kok,true).filter(h=>{for(let q=h.object;q;q=q.parent)if(!q.visible)return false;return true});const h=L[0];if(!h)return;
    let is=null;for(let q=h.object;q;q=q.parent)if(q.userData.is)is=q.userData.is;
    if(is=='cay'){cayAl();return}if(is=='saz'){sazAl();return}
    const p=h.point;let en=-1,eu=.62;YER.forEach((y,i)=>{const gx=y.tur=='koltuk'?y.x-Math.sin(y.y)*.35:y.x,gz=y.z,u=Math.hypot(p.x-gx,p.z-gz);if(u<eu&&(y.tur=='koltuk'?p.y>.2:p.y>.03||u<.4)){eu=u;en=i}});
    if(en>=0){otur(en);return}if(p.y<.12){const[x,z]=it(p.x,p.z);izi.position.x=x;izi.position.z=z;izi.material.opacity=.9;git(x,z)}};
  const cayAl=()=>{if(ben.el==2){elim(2);return}git(SEMAVER.x-.75,SEMAVER.z+.62,()=>{ben.yon=Math.atan2(SEMAVER.x-ben.x,SEMAVER.z-ben.z);elim(2);soyle(t('Afiyet olsun!'))})};
  const sazAl=()=>{if(ben.el==1){elim(1);return}const y=ben.yer;git(SAZLIK.x,SAZLIK.z+.15,()=>{ben.yon=Math.PI;elim(1);if(y>=0&&!doluMu(y))setTimeout(()=>otur(y),700)})};
  tv.addEventListener('pointerdown',e=>{tv.setPointerCapture(e.pointerId);par.set(e.pointerId,[e.clientX,e.clientY]);bas0=par.size==1?{x:e.clientX,y:e.clientY,t:performance.now()}:null;if(par.size==2){const[a,b]=[...par.values()];uzak=Math.hypot(a[0]-b[0],a[1]-b[1])}ses()});
  tv.addEventListener('pointermove',e=>{const p=par.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];par.set(e.pointerId,[e.clientX,e.clientY]);
    if(par.size==2){const[a,b]=[...par.values()],u=Math.hypot(a[0]-b[0],a[1]-b[1]);K.uz=kis(K.uz*uzak/Math.max(20,u),1.7,6.2);uzak=u;return}
    if(bas0&&Math.hypot(e.clientX-bas0.x,e.clientY-bas0.y)<8)return;bas0=null;K.yaw-=dx*.0065;K.egim=kis(K.egim+dy*.005,.05,1.15)});
  const birak=e=>{if(!par.delete(e.pointerId))return;if(bas0&&e.type=='pointerup'&&performance.now()-bas0.t<600){const r=kok.getBoundingClientRect();dokun(e.clientX-r.left,e.clientY-r.top)}bas0=null};tv.addEventListener('pointerup',birak);tv.addEventListener('pointercancel',birak);
  tv.addEventListener('wheel',e=>{e.preventDefault();K.uz=kis(K.uz*(1+e.deltaY*.001),1.7,6.2)},{passive:false});
  // Joystick ve klavye: yön kameraya göre
  let kv=[0,0],kp=null;const tus=new Set();
  kol.addEventListener('pointerdown',e=>{kp=e.pointerId;kol.setPointerCapture(kp);kolla(e)});const kolla=e=>{const r=kol.getBoundingClientRect(),x=(e.clientX-r.left-52)/40,y=(e.clientY-r.top-52)/40,u=Math.hypot(x,y),k=u>1?1/u:1;kv=[x*k,y*k];top.style.transform=`translate(${kv[0]*32}px,${kv[1]*32}px)`};
  kol.addEventListener('pointermove',e=>{if(e.pointerId==kp)kolla(e)});for(const o of['pointerup','pointercancel'])kol.addEventListener(o,()=>{kp=null;kv=[0,0];top.style.transform=''});
  const YON={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]},tusOf=e=>e.key.length==1?e.key.toLowerCase():e.key;
  addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;const k=tusOf(e);if(k=='Escape'&&kapatilir){kartKapat();return}if(YON[k]&&!acikKart){e.preventDefault();tus.add(k)}});addEventListener('keyup',e=>tus.delete(tusOf(e)));addEventListener('blur',()=>tus.clear());
  let kolYolda=false,sonKol=0;const kolSur=()=>{let[x,y]=kv;for(const k of tus){x+=YON[k][0];y+=YON[k][1]}const u=Math.hypot(x,y);if(u<.25||acikKart){if(kolYolda){kolYolda=false;ben.hedef=null;yolla()}return}
    kalk(ben);sonra=null;const c=Math.cos(K.yaw),s=Math.sin(K.yaw),wx=(x*c+y*s)/u,wz=(-x*s+y*c)/u;ben.hedef=[ben.x+wx*.5,ben.z+wz*.5];if(!kolYolda||performance.now()-sonKol>900){kolYolda=true;sonKol=performance.now();yolla([ben.x+wx*1.1,ben.z+wz*1.1])}
    // yürürken kamera yavaşça arkaya döner
    if(kv[0]||kv[1]||tus.size)K.yaw+=kis(aci(Math.atan2(-wx,-wz)-K.yaw),-1,1)*(Math.abs(y)<.3?.012:.006)};

  // ── Ses ──
  let ac=null,ana=null,vr=null,kay=null,calan=null,duz=0,istek=0;const BUF=new Map();
  const ses=()=>{try{if(!ac){try{navigator.audioSession&&(navigator.audioSession.type='playback')}catch{}ac=new(window.AudioContext||window.webkitAudioContext)();ana=ac.createAnalyser();ana.fftSize=512;vr=new Uint8Array(512);ana.connect(ac.destination)}if(ac.state!='running')ac.resume()}catch{}};
  const sustur=()=>{istek++;if(kay){kay.onended=null;try{kay.stop()}catch{}kay=null}const k=KISI.get(calan);calan=null;if(k)k.cal=-1};
  const caldir=async(uid,n)=>{sustur();if(n<0||!ESER[n])return;const k=KISI.get(uid);if(!k)return;calan=uid;k.cal=n;const i=++istek;ses();try{let b=BUF.get(n);if(!b){const h=await(await fetch(new URL('konser/'+ESER[n][1]+'.m4a',import.meta.url))).arrayBuffer();b=await new Promise((o,x)=>ac.decodeAudioData(h,o,x));BUF.clear();BUF.set(n,b)}if(i!=istek)return;kay=ac.createBufferSource();kay.buffer=b;kay.connect(ana);kay.onended=()=>{if(uid==BEN)cal(-1);else sustur()};kay.start()}catch(e){console.error(e);if(i==istek){sustur();if(uid==BEN)soyle(t('Ses açılamadı.'))}}};
  const cal=n=>{D.c=n;D.cn++;if(n<0&&calan==BEN)sustur();else if(n>=0)caldir(BEN,n);ben.cal=n;yolla();ciz()};

  // ── Kendi durumunu yollama: en sık 0,45 saniyede bir, en geç 45 saniyede bir ──
  const D={s:-1,sn:0,c:-1,cn:0};let evim=null,sonY=0,ys=0,bekY=null;
  const yolla=h=>{if(!evim)return;const q=h||ben.hedef||[ben.x,ben.z];bekY={x:kis(+q[0].toFixed(2),-5.9,5.9),z:kis(+q[1].toFixed(2),-5.9,5.9),y:+aci(ben.yon??ben.y).toFixed(2),h:ben.el,k:ben.yer,s:D.s,sn:D.sn,c:D.c,cn:D.cn};if(ys)return;ys=setTimeout(()=>{ys=0;if(evim&&bekY){bag.yer(evim,bekY);sonY=performance.now();bekY=null}},Math.max(0,450-(performance.now()-sonY)))};
  setInterval(()=>{if(evim&&!document.hidden&&performance.now()-sonY>45000)yolla()},5000);
  const hazirSoz=n=>{goster(ben,n);D.s=n;D.sn++;yolla()};

  // ── Ev: içeridekiler ──
  let E=null,birakL=[],GD=null,liste=null;const ilkler=new Map();
  const uzakKisi=(uid,v)=>{const k=KISI.get(uid);if(!k||!v||uid==BEN)return;const e=ilkler.get(uid);ilkler.set(uid,v);const yeni=!e;
    k.el=v.h;if(v.h==1)sazli(k);k.gy=v.y;
    if(v.k>=0&&YER[v.k]){const y=YER[v.k];if(k.yer!=v.k){if(yeni||Math.hypot(k.x-y.x,k.z-y.z)<.7)oturt(k,v.k);else{kalk(k);k.hedef=it(y.x+Math.sin(y.y)*.3,y.z+Math.cos(y.y)*.3);k.varinca=v.k}}}
    else{kalk(k);k.varinca=null;if(yeni){[k.x,k.z]=it(v.x,v.z);k.y=k.yon=v.y}else k.hedef=it(v.x,v.z)}
    if(e&&v.sn!=e.sn)goster(k,v.s);if(e?v.cn!=e.cn:v.c>=0)caldir(uid,v.c)};
  const evOku=o=>{if(!evim)return;if(!o||!o.acik||!(o.uyeler||[]).includes(BEN)){const sahip=evim==BEN;evBirak();soyle(sahip?t('Evin kapandı.'):t('Ev sahibi evi kapattı ya da evden çıktın.'),5);giris();return}
    const ilk=!E;E=o;if(o.duzen)O.duzenle(o.duzen);
    for(const u of o.uyeler)if(!KISI.has(u)){const b=o.kisi[u]||{};const k=kisiEkle(u,b.ad||t('Misafir'),b.avatar);if(!ilk)soyle(t('{ad} eve geldi').replace('{ad}',k.ad));const v=ilkler.get(u);if(v){ilkler.delete(u);uzakKisi(u,v)}}
    for(const[u,k]of KISI)if(u!=BEN&&!o.uyeler.includes(u)){soyle(t('{ad} evden ayrıldı').replace('{ad}',k.ad));kisiSil(u);ilkler.delete(u)}ciz()};
  const evBirak=()=>{for(const f of birakL)f();birakL=[];evim=null;E=null;ilkler.clear();for(const u of[...KISI.keys()])if(u!=BEN)kisiSil(u);if(ben.cal>=0||calan)sustur();ciz()};
  const eveGir=async(islem,ev)=>{const r=await bag.iste(islem,ev?{ev}:{});evBirak();evim=r.ev;[ben.x,ben.z]=[KAPI.x,KAPI.z];ben.x=-1.5;ben.hedef=null;ben.yer=-1;ben.y=ben.yon=Math.PI;K.yaw=.3;if(ev&&ev!=BEN)git(-1.2,1.75);yolla();
    birakL=[bag.dinle('ev',r.ev,evOku),bag.dinle('kisiler',r.ev,v=>{if(v&&v.uid&&v.uid!=BEN){if(KISI.has(v.uid))uzakKisi(v.uid,v.v);else ilkler.set(v.uid,v.v)}}),bag.dinle('yazi',r.ev,v=>{const k=v&&KISI.get(v.uid);if(k&&v.uid!=BEN)balon(k,v.metin,kis(3+v.metin.length*.06,4,10))})]};
  const evden=()=>{if(evim){const e=evim;evBirak();bag.iste('cik',{ev:e}).catch(()=>{});if(e!=BEN&&liste)O.duzenle(liste.duzen);giris()}else haberci('kapat')};

  // ── Kartlar ──
  let acikKart=null,kapatilir=false;const kartKapat=()=>{acikKart?.remove();acikKart=null;kapatilir=false;ciz()};
  const kart=(baslikM,L,{kapat=true}={})=>{kartKapat();const p=yap('div','perde'),k=yap('div','kart');k.setAttribute('role','dialog');k.append(yap('h1',null,baslikM),...L.filter(Boolean));if(kapat){kapatilir=true;k.append(dug(t('Kapat'),kartKapat));p.onclick=e=>{if(e.target==p)kartKapat()}}p.append(k);kok.append(p);acikKart=p;alt.replaceChildren();kol.hidden=true;return k};
  const satir=(ad,alti,...b)=>{const s=yap('div','satir'),x=yap('span');x.append(yap('b',null,ad));if(alti)x.append(yap('small',null,alti));s.append(x,...b);return s};
  const mesgul=async(b,f)=>{if(b.disabled)return;b.disabled=true;try{await f()}catch(e){hataYaz(e)}finally{b.disabled=false}};
  const yenile=async()=>{if(!bag)return null;liste=await bag.iste('liste');if(!evim&&liste.duzen)O.duzenle(liste.duzen);return liste};

  const giris=async()=>{const gold=!!(liste?.gold??UY.gold),dv=liste?.davetler||[];
    const gelen=dv.length?[yap('h2',null,t('Seni çağıranlar')),...dv.map(d=>{const g=dug(t('Gir'),()=>mesgul(g,async()=>{await eveGir('gir',d.ev);kartKapat()}),'ana');g.disabled=!d.acik;const m=dug(t('Diğer'),()=>davetKarti(d));return satir(t('{ad} evinde seni bekliyor').replace('{ad}',d.ad),d.acik?t('Şu an evde'):t('Şu an evde değil'),m,g)})]:[];
    const a=dug(t('Evime gir'),()=>mesgul(a,async()=>{ses();if(bag&&gold)await eveGir('ac');kartKapat();if(!evim)soyle(t('Yürümek için yere dokun, bakmak için sürükle.'),5)}),'ana');
    kart(t('Saz evin'),[yap('p',null,gold?t('Odanda gez, sazını çal, çayını iç. Arkadaşlarını da çağırabilirsin.'):t('Odanda gez, sazını çal, çayını iç. Arkadaşlarını çağırmak Gold ve Premium üyelerde.')),...gelen,a,!gold&&!UY.play&&UY.uyg?dug(t('Paketlere göz at'),()=>haberci('paket')):null,bag?dug(t('Listeyi yenile'),e=>mesgul(e.currentTarget,async()=>{await yenile();giris()})):null,dug(t('Uygulamaya dön'),()=>haberci('kapat'))],{kapat:false})};
  const davetKarti=d=>kart(d.ad,[dug(t('Daveti geri çevir'),e=>mesgul(e.currentTarget,async()=>{await bag.iste('red',{ev:d.ev});await yenile();giris()})),dug(t('Engelle'),e=>mesgul(e.currentTarget,async()=>{await bag.iste('engelle',{kim:d.ev});await yenile();giris()})),dug(t('Geri'),giris)],{kapat:false});

  const kisiKarti=k=>{const s=evim==BEN;kart(k.ad,[s?dug(t('Evden çıkar'),e=>mesgul(e.currentTarget,async()=>{await bag.iste('cikar',{kim:k.uid});kartKapat()})):null,
    dug(t('Engelle'),()=>kart(t('{ad} engellensin mi?').replace('{ad}',k.ad),[yap('p',null,s?t('Evinden çıkar, bir daha çağrılamaz ve seni çağıramaz.'):t('Sen bu evden çıkarsın. Bu kişi seni bir daha çağıramaz.')),dug(t('Engelle'),e=>mesgul(e.currentTarget,async()=>{const r=await bag.iste('engelle',{ev:evim,kim:k.uid});kartKapat();if(r.ciktin){evBirak();await yenile().catch(()=>{});giris()}}),'ana')])),
    dug(t('Bildir'),()=>{const i=yap('input');i.maxLength=300;i.placeholder=t('Ne oldu? (isteğe bağlı)');kart(t('{ad} bildirilsin mi?').replace('{ad}',k.ad),[yap('p',null,t('Burak Hoca inceler. Evdeki son yazılar da gider. Bu kişiye haber verilmez.')),i,dug(t('Bildir'),e=>mesgul(e.currentTarget,async()=>{await bag.iste('bildir',{ev:evim,kim:k.uid,not:i.value});kartKapat();soyle(t('Bildirimin ulaştı. Teşekkürler.'))}),'ana')])})])};

  const davetEkrani=async()=>{let L=liste;try{L=await yenile()}catch(e){hataYaz(e)}if(!L)return;const f=yap('form','yz'),i=yap('input');i.type='email';i.placeholder=t('Arkadaşının e-postası');i.autocomplete='off';const g=yap('button','ana',t('Çağır'));f.append(i,g);
    const gonder=(b,d)=>mesgul(b,async()=>{await bag.iste('davet',d);soyle(t('Davet gönderildi.'));davetEkrani()});f.onsubmit=e=>{e.preventDefault();if(i.value.trim())gonder(g,{email:i.value.trim()})};
    kart(t('Arkadaşını çağır'),[yap('p',null,t('Davet 24 saat geçerli. Evde sen dahil en çok dört kişi olur; sen çıkınca ev kapanır.')),f,
      ...(L.dostlar.length?[yap('h2',null,t('Çağırdıkların')),...L.dostlar.map(d=>{const c=dug(d.davetli?t('Yeniden çağır'):t('Çağır'),()=>gonder(c,{k:d.k})),s=dug(t('Kaldır'),()=>mesgul(s,async()=>{await bag.iste('davetSil',{k:d.k});davetEkrani()}));return satir(d.ad,d.davetli?t('Davetli'):'',s,c)})]:[]),
      ...(L.arkadas.length?[yap('h2',null,t('Mesajlaştıkların')),...L.arkadas.map(d=>{const c=dug(t('Çağır'),()=>gonder(c,{sid:d.sid}));return satir(d.ad,'',c)})]:[]),
      ...(L.engelli.length?[yap('h2',null,t('Engellediklerin')),...L.engelli.map(d=>{const c=dug(t('Engeli kaldır'),()=>mesgul(c,async()=>{await bag.iste('engelKaldir',{kim:d.uid});davetEkrani()}));return satir(d.ad,'',c)})]:[])])};

  const duzenEkrani=()=>{const gold=!!(liste?.gold??UY.gold),d={duvar:0,hali:0,vakit:0,sazlar:2,ocak:1,...(E?.duzen||GD||liste?.duzen||{})};const L=[];
    const bol=(ad,k,o,renk)=>{const s=yap('div','sec');o.forEach((x,i)=>{const b=dug(renk?'':String(x),()=>{d[k]=i;O.duzenle(d);for(const q of s.children)q.setAttribute('aria-pressed',q==b)},renk?'renk':'');if(renk){b.style.background=x[1];b.setAttribute('aria-label',t(x[0]))}b.setAttribute('aria-pressed',d[k]==i);s.append(b)});L.push(yap('h2',null,ad),s)};
    bol(t('Duvar'),'duvar',DUZEN.duvar,1);bol(t('Kilim'),'hali',DUZEN.hali,1);bol(t('Pencereden'),'vakit',DUZEN.vakit.map(x=>t(x)));bol(t('Duvardaki saz'),'sazlar',DUZEN.sazlar);bol(t('Ocak'),'ocak',DUZEN.ocak.map(x=>t(x)));
    const kd=dug(t('Kaydet'),()=>{GD={...d};if(!bag||!gold){kartKapat();soyle(t('Düzenin kalıcı olması Gold ve Premium üyelerde.'));return}mesgul(kd,async()=>{const r=await bag.iste('duzen',{duzen:d});if(liste)liste.duzen=r.duzen;kartKapat()})},'ana');L.push(kd);kart(t('Evini düzenle'),L).parentNode.style.background='none'};

  // ── Alt düğmeler ──
  let sekme=null;const ac_=k=>()=>{sekme=sekme==k?null:k;ciz()};
  const ciz=()=>{if(acikKart)return;kol.hidden=!mobil;const yazi=!!(evim&&E?.yazi&&KISI.size>1);kok.classList.toggle('yazili',yazi||!!sekme);
    baslik.textContent=evim?evim==BEN?t('Evin'):t('{ad} evi').replace('{ad}',E?.ad||''):t('Saz evin');cikD.textContent=evim?t('Evden çık'):t('Çık');
    const L=[],s=yap('div','sira'),b=(m,f,on,c)=>{const q=dug(m,f,c);if(on!=null)q.setAttribute('aria-pressed',!!on);s.append(q);return q};
    if(sekme){const q=yap('div','sira');if(sekme=='soz')SOZ.forEach((m,i)=>q.append(dug(t(m),()=>hazirSoz(i))));else if(sekme=='emoji')EMOJI.forEach((m,i)=>q.append(dug(m,()=>hazirSoz(EMO0+i),'emj')));else HAREKET.forEach((m,i)=>q.append(dug(t(m[0]),()=>hazirSoz(HAR0+i))));L.push(q)}
    if(yazi){const f=yap('form','yz'),i=yap('input');i.maxLength=200;i.placeholder=t('Bir şey yaz');i.autocomplete='off';i.enterKeyHint='send';const g=yap('button','ana',t('Gönder'));f.append(i,g);const eski=alt.querySelector('form.yz input');if(eski){i.value=eski.value;if(document.activeElement==eski)setTimeout(()=>i.focus())}f.onsubmit=e=>{e.preventDefault();const m=i.value.trim();if(!m)return;i.value='';balon(ben,m,kis(3+m.length*.06,4,10));bag.iste('yaz',{ev:evim,metin:m}).catch(x=>{i.value=i.value||m;hataYaz(x)})};L.push(f)}
    if(ben.el==1){const q=yap('div','sira');ESER.forEach(([m],i)=>{const x=dug(t(m),()=>{ses();cal(ben.cal==i?-1:i)});x.setAttribute('aria-pressed',ben.cal==i);q.append(x)});L.push(q)}
    if(ben.yer>=0)b(t('Kalk'),()=>{kalk(ben);yolla();ciz()});b(t('Söz'),ac_('soz'),sekme=='soz');b(t('Emoji'),ac_('emoji'),sekme=='emoji');b(t('Hareket'),ac_('hareket'),sekme=='hareket');b(ben.el==1?t('Sazı bırak'):t('Saz al'),()=>{ses();sazAl()});b(ben.el==2?t('Bardağı bırak'):t('Çay al'),cayAl);
    if(evim==BEN)s.prepend(dug(t('Çağır'),davetEkrani,'ana'));if(!evim||evim==BEN)b(t('Evi düzenle'),duzenEkrani);L.push(s);const kay=alt.querySelector('.sira:last-child')?.scrollLeft||0;alt.replaceChildren(...L);s.scrollLeft=kay};

  // ── Döngü: en çok 30 kare; zorlanırsa piksel düşer ──
  let son=0,kareS=0,topS=0;const kare=ms=>{requestAnimationFrame(kare);if(document.hidden||ms-son<(UY.kare||30))return;const dt=Math.min(.1,(ms-son)/1000);son=ms;const sn=ms/1000;
    kolSur();for(const k of KISI.values()){adimla(k,dt);if(k!==ben&&k.varinca!=null&&!k.hedef){oturt(k,k.varinca);k.varinca=null}}
    let s=0;if(ana&&calan){ana.getByteTimeDomainData(vr);for(const v of vr){const d=(v-128)/128;s+=d*d}s=Math.min(1,Math.sqrt(s/vr.length)*5)}duz+=(s-duz)*.25;
    for(const k of KISI.values())pozla(k,sn);kamera(dt);O.kare(sn,cam);if(izi.material.opacity>0)izi.material.opacity=Math.max(0,izi.material.opacity-dt*.9);R.render(sc,cam);
    for(const k of KISI.values()){const[x,y,z]=ekranda(k,k.yer>=0?(YER[k.yer].tur=='minder'?1.25:1.5):1.95);k.d.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translateY(-100%)`;k.d.style.visibility=z<1?'':'hidden'}
    topS+=performance.now()-ms;if(++kareS==60){if(topS/60>30&&oran>.8){oran=Math.max(.8,oran*.82);boyutla();R.render(sc,cam)}kareS=topS=0}};
  await ben.hazir;O.sazKur().then(()=>{R.shadowMap.needsUpdate=true}).catch(e=>console.error(e));kamera(1);requestAnimationFrame(kare);
  if(UY.sinama)window.__ev={ben,KISI,K,git,otur,elim,cal,sazAl,cayAl,O,goster,kisiEkle,cam,R,kartKapat,evim:()=>evim,oran:()=>oran,uzakKisi,YER};
  haberci('hazir');await yenile().catch(e=>{if(e?.message)hataYaz(e)});
  // Bildirimden gelen: davet eden evdeyse doğrudan girilir
  const d=UY.git&&liste?.davetler?.find(x=>x.ev==UY.git&&x.acik);if(d)try{await eveGir('gir',d.ev);ciz();return}catch(e){hataYaz(e)}giris()}
