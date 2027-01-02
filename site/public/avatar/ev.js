// Kendi saz evin (Burak, 30 Aralık 2026; uygulama deposunda scripts/ev/OKU.md): gerçek 3D oda (ev-oda.js), her yöne yürünür,
// kamera avatarın çevresinde döner. Yalnız davetliler girer, en çok beş kişi. Sunucu işi uygulamadan geçer (köprü aşağıda):
//   sayfadan: {tur:'ev', is:'hazir'|'kapat'|'paket'} · {is:'iste', n, d} · {is:'dinle', n, ne:'ev'|'kisiler'|'yazi', ev} · {is:'birak', n} · {is:'yer', ev, v}
//   uygulamadan: {n, v} ya da {n, hata:{code, message}}
// Uygulamasız ya da Gold'suz: ev tek başına gezilir, kimse çağrılamaz.
import {beden} from './poz-beden.js?v=5';
import {oda,it,yol,yolBoyu,YER,KAPI,SEMAVER,MUSLUK,SAZLIK,DUZEN,SOFRA,MASALAR,onu,EN,BOY,KAPIX,OKEY,YANCI} from './ev-oda.js?v=11';
import {ADET,SURE,ETSN} from './ev-sofra.js?v=7';
import {bagla,kucak,sazda,SAP_YON} from './ev-saz.js?v=4';
import {oyunMasasi,zemin as tahtaZemin,basla} from './ev-oyun.js?v=4';
import {tahta,TAHTA_Y} from './ev-tahta.js?v=4';
import {televizyon,KANAL} from './ev-tv.js?v=4';
import {t} from './dil.js';
import {paket,coz,yerYaz,yerOku,yonYaz,yonOku,yeniMi,artir,KARE,yak} from './ev-hal.js?v=4';
import {sansur} from './ev-sansur.js?v=4';
import {S16,esle,sahip} from './ev-ses.js?v=4';
import {etkinKur,EKHAR,EKHAR2,IS} from './ev-etkin.js?v=5';
import {yuzukKur} from './ev-yuzuk.js?v=4';
import {okeyKur} from './ev-okey.js?v=5';
const OL=1/5.1, HIZ=1.75, DON=9, kis=(v,a,b)=>Math.min(b,Math.max(a,v)), aci=a=>Math.atan2(Math.sin(a),Math.cos(a));
const ESER=[['Huma Kuşu','huma-kusu'],['Urfa Divan Ayağı','divan-ayagi'],['Hüzzam taksimi','huzzam-taksim'],['Sessiz çal',null]]; // sonuncusu: ses yok, yalnız eller oynar
// Numaralar sunucudan geçmez ama iki telefonda aynı olmalı: listelerin sırasını değiştirme, sona ekle. Söz 0+, emoji 30+, hareket 60+
const SOZ=['Hoş geldin!','Hoş bulduk!','Selam!','Çay içer misin?','Eline sağlık!','Bir türkü çalar mısın?','Hadi birlikte çalalım','Çok güzel çaldın!','Bugün ne çalıştın?','Odan çok güzel olmuş','Otursana','Teşekkür ederim','Rica ederim','Evet','Hayır','Biraz bekle','Haklısın','Çok komik','Kolay gelsin','Görüşürüz!'];
const EMOJI=['😀','😂','😍','😎','🤔','😮','🥳','❤️','👏','👍','🙏','🎵','🌹','☕','🔥','😴'];
const V3=(a,b)=>[a,b];
const HAREKET=[ // [ad, süre, poz(sn, ilerleme) → iskelete eklenen]
  ['El salla',2.8,(s,u)=>{const g=Math.min(1,u*6,(1-u)*6),a=Math.sin(s*8.5);return{el:{R:[-1.30+.30*a,-.62-.08*Math.abs(a),.62],guc:g,dis:1.1,geri:-.2},basZ:.06*g}}],
  ['Alkışla',3.2,(s,u)=>{const a=Math.pow(.5+.5*Math.cos(s*17),.7),g=Math.min(1,u*9,(1-u)*9),y=-2.28+.05*Math.sin(s*4);return{el:{L:[-.02+.40*a,y+.05*a,1.06],R:[.02-.40*a,y-.04-.05*a,1.06],guc:g,dis:.9},egil:.05,basX:.05*Math.sin(s*8.5),basZ:.05*Math.sin(s*3)}}],
  ['Eyvallah',2.4,(s,u)=>({kalp:Math.min(1,Math.sin(u*Math.PI)*2),egil:.16*Math.sin(u*Math.PI),basX:.14*Math.sin(u*Math.PI)})],
  ['Oyna',7,(s,u)=>{const f=s*5.2,a=Math.sin(f),b=Math.cos(f),g=Math.min(1,u*10,(1-u)*10),sik=.05*Math.sin(s*20.8);return{el:{L:[1.42+.14*b,-1.45+.30*a+sik,.95+.16*b],R:[-1.42+.14*b,-1.45-.30*a+sik,.95-.16*b],guc:g,dis:.9},adim:s*.83,siddet:.34*g,egil:.03+.03*Math.sin(f*2),basZ:.10*a,basY:.12*b,don:.35*Math.sin(s*1.3)*g,zip:.018*Math.abs(Math.sin(f))*g}}],
  ['Kahkaha at',2.6,s=>({kol:{L:[[.52,-.82,.10],[-.74,-.06,.62]],R:[[-.46,-.80,.30],[.72,.10,.62]]},basX:-.10+.05*Math.sin(s*16),basZ:-.12,egil:.03+.03*Math.sin(s*16)})],
  ['Düşün',3,()=>({dusun:1,basZ:.10,basY:-.12})],
  // çiğköfte sofrasında, düğmeleri ayrı (menüde görünmez); pozları pozla() içinde
  ['ye',5.6,()=>({})],['ayran',8.4,()=>({})],['al',1.2,(s,u)=>({egil:.3*Math.sin(u*Math.PI)})],...EKHAR,['taze',5.2,()=>({})],...EKHAR2];
const SALH=.035; // salıncakta oturan bu kadar yukarı alınır: ayaklar yerden kesilir, kalça minderin üstüne gelir
const YE=6, AYRAN=7, AL=8, TAZE=21;
const EMO0=30, HAR0=60;
const HAZIR=k=>k<EMO0?t(SOZ[k]):k<HAR0?EMOJI[k-EMO0]:'';

const CSS=`#ev{position:fixed;inset:0;overflow:hidden;background:#0d0a10;color:#fff7e8;font:16px/1.4 Figtree,system-ui,sans-serif;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
#ev canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;background:#0d0a10!important}
#ev button{font:700 15px Figtree,system-ui,sans-serif;color:inherit;min-height:44px;border-radius:22px;padding:0 16px;background:#fff2;border:0;cursor:pointer;touch-action:manipulation}
#ev button:disabled{opacity:.5}#ev .ana{background:#f0c65a;color:#2a1606}
#ev .ust{position:absolute;left:calc(12px + var(--sol,0px));right:calc(12px + var(--sag,0px));top:calc(10px + var(--ust));display:flex;gap:8px;align-items:center;pointer-events:none;z-index:4}#ev .ust>*{pointer-events:auto}
#ev .ust b{flex:1;min-width:0;font-size:17px;text-shadow:0 1px 6px #000;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;pointer-events:none}#ev .ust button{background:#14101acc}
#ev .adlar{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2}
#ev .kisi{position:absolute;left:0;top:0;display:grid;grid-template-columns:0;justify-items:center;gap:5px;width:0;will-change:transform}
#ev .kisi>*{width:max-content}#ev .kisi i{font:700 13px Figtree,system-ui,sans-serif;background:#14101ab8;border-radius:10px;padding:2px 9px}#ev .kisi.ben i{display:none}
#ev .balon{max-width:200px;background:#fff8ea;color:#22150a;font-weight:700;font-size:15px;line-height:1.3;border-radius:16px;padding:7px 12px;overflow-wrap:anywhere;text-align:center;animation:evcik .18s ease-out}#ev .balon.emo{font-size:34px;background:none;padding:0;line-height:1.1}
@keyframes evcik{from{opacity:0;transform:translateY(6px)}}
#ev .alt{position:absolute;left:0;right:0;bottom:0;z-index:4;padding:10px 12px calc(12px + var(--alt));display:grid;gap:8px;pointer-events:none;max-width:980px;margin:auto}#ev .alt>*{pointer-events:auto}#ev.kollu .alt{left:calc(126px + var(--sol,0px));right:var(--sag,0px);margin:0;max-width:none}#ev.yatik .alt{gap:6px;padding-bottom:calc(8px + var(--alt))}#ev.yatik .perde{padding:10px calc(12px + var(--sag,0px)) 10px calc(12px + var(--sol,0px));place-items:center}#ev.yatik .kart{width:min(620px,100%);padding:14px 18px;gap:9px}#ev.yatik .kart h1{font-size:20px}#ev.yatik .durum,#ev.yatik .haber{top:12px;max-width:calc(100% - 300px)}#ev.yatik .durum:not([hidden])~.haber,#ev.yatik .haber:not([hidden])~.durum{top:58px}
#ev .sira{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}#ev .sira::-webkit-scrollbar{display:none}#ev .sira button{flex:none;background:#14101acc}#ev .sira .ana{background:#f0c65a}#ev .sira [aria-pressed=true]{background:#fff8ea;color:#22150a}#ev .sira .emj{font-size:24px;padding:0 10px}
#ev form.yz{display:flex;gap:8px}#ev input{flex:1;min-width:0;font:16px Figtree,system-ui,sans-serif;color:#fff7e8;background:#14101ae0;border:1px solid #fff3;border-radius:22px;min-height:44px;padding:0 16px;user-select:text;-webkit-user-select:text}#ev input::placeholder{color:#fff9}
#ev .durum{position:absolute;left:12px;right:12px;top:calc(64px + var(--ust));margin:auto;width:fit-content;max-width:calc(100% - 24px);background:rgba(18,12,10,.78);color:#fff7e8;border-radius:16px;padding:8px 14px;font-weight:700;font-size:15px;text-align:center;z-index:4}#ev .durum:not([hidden])~.haber,#ev .haber:not([hidden])~.durum{top:calc(110px + var(--ust))}
#ev .haber{position:absolute;left:12px;right:12px;top:calc(64px + var(--ust));margin:auto;width:fit-content;max-width:calc(100% - 24px);background:#fff8ea;color:#22150a;border-radius:16px;padding:9px 15px;font-weight:700;font-size:14px;text-align:center;z-index:6}
#ev .kol{position:absolute;left:calc(12px + var(--sol,0px));bottom:calc(14px + var(--alt));width:104px;height:104px;border-radius:50%;background:#fff1;border:2px solid #fff4;z-index:3;touch-action:none}#ev .kol s{position:absolute;left:30px;top:30px;width:40px;height:40px;border-radius:50%;background:#fff8eacc}
#ev .perde{position:absolute;inset:0;z-index:8;display:grid;place-items:end center;background:linear-gradient(#0d0a1055,#0d0a10cc);padding:calc(60px + var(--ust)) 12px calc(12px + var(--alt))}
#ev .kart{width:min(460px,100%);max-height:100%;overflow-y:auto;background:#1b1622;border-radius:26px;padding:20px;display:grid;gap:12px}
@media(min-width:760px){#ev .perde{place-items:center}}
#ev .kart h1,#ev .kart h2{margin:0;font-size:24px;line-height:1.2;font-weight:800;text-wrap:balance}#ev .kart h2{font-size:16px;margin-top:4px}#ev .kart p{margin:0;color:#d8cfdc;font-size:15px}
#ev .satir{display:flex;align-items:center;gap:10px;background:#fff1;border-radius:18px;padding:8px 8px 8px 14px;min-height:56px}#ev .satir span{flex:1;min-width:0;display:grid}#ev .satir span b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#ev .satir small{color:#c9bfce;font-size:13px}
#ev .iki{display:grid;grid-template-columns:1fr 1fr;gap:8px}#ev .sec{display:flex;gap:8px;flex-wrap:wrap}#ev .sec button[aria-pressed=true]{background:#f0c65a;color:#2a1606}#ev .sec .renk{width:44px;padding:0;border:3px solid #0000}#ev .sec .renk[aria-pressed=true]{border-color:#f0c65a}
#ev .tahta{width:min(100%,var(--th,58vh));margin:auto;aspect-ratio:1;border-radius:14px;touch-action:manipulation;position:static;height:auto;background:none!important}#ev .oyun{gap:8px;padding:14px}#ev .oyun p{font-weight:700;color:#fff7e8;text-align:center;min-height:22px}#ev .oyun .iki{grid-template-columns:repeat(3,1fr)}#ev .oyun .iki button{padding:0 6px;font-size:14px}
#ev :focus-visible{outline:3px solid #f0c65a;outline-offset:2px}`;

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
  const kok=document.createElement('div');kok.id='ev';
  const yap=(e,c,m)=>{const q=document.createElement(e);if(c)q.className=c;if(m!=null)q.textContent=m;return q}, dug=(m,f,c)=>{const b=yap('button',c,m);b.type='button';b.onclick=f;return b};
  const adlar=yap('div','adlar'),ust=yap('div','ust'),alt=yap('div','alt'),haber=yap('div','haber');haber.hidden=true;haber.setAttribute('role','status');const durum=yap('div','durum');durum.hidden=true;durum.setAttribute('role','status');
  const baslik=yap('b'),cikD=dug(t('Çık'),()=>evden());const sesD=dug('',()=>{sessiz=!sessiz;try{localStorage.setItem('bg_ev_sessiz',sessiz?'1':'0')}catch{}sesYaz();ses();fonSur();if(tvS)tvS.muted=sessiz;soyle(sessiz?t('Müzik bu cihazda kapalı.'):t('Müzik bu cihazda açık.'))}),sesYaz=()=>{sesD.textContent=sessiz?'🔇':'🔊';sesD.setAttribute('aria-label',sessiz?t('Müziği aç'):t('Müziği kapat'))};ust.append(baslik,sesD,cikD);
  const kol=yap('div','kol'),top=yap('s');kol.append(top);kol.hidden=!mobil;kok.classList.toggle('kollu',mobil);
  document.getElementById('sahne')?.remove();document.getElementById('panel')?.remove();document.body.style.display='block';
  kok.append(R.domElement,adlar,ust,alt,kol,haber,durum);document.body.append(kok);
  // Saz evi hep yataydır (Burak, 2 Ocak 2027). Telefon ya da tablet dik duruyorsa sayfa kendini 90° çevirir; dokunma yerleri nok/kut ile çevrilir.
  let yan=false;const iu=+UY.ust||0,ia=+UY.alt||0,nok=e=>yan?[e.clientY,innerWidth-e.clientX]:[e.clientX,e.clientY],kut=q=>{const a=q.getBoundingClientRect();return yan?{x:a.top,y:innerWidth-a.right,w:a.height,h:a.width}:{x:a.left,y:a.top,w:a.width,h:a.height}};
  const yonla=()=>{const w=innerWidth,h=innerHeight;yan=mobil&&h>w&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName||'');const q=kok.style;if(yan)Object.assign(q,{inset:'auto',left:w+'px',top:'0',width:h+'px',height:w+'px',transformOrigin:'0 0',transform:'rotate(90deg)'});else Object.assign(q,{inset:'',left:'',top:'',width:'',height:'',transform:''});
    const k=(a,b)=>q.setProperty(a,b);k('--ust',yan?'0px':`max(${h>w?iu:0}px,env(safe-area-inset-top,0px))`);k('--alt',yan?'0px':`max(${h>w?ia:0}px,env(safe-area-inset-bottom,0px))`);k('--sol',yan?Math.max(8,iu)+'px':`max(${h>w?0:iu}px,env(safe-area-inset-left,0px))`);k('--sag',yan?Math.max(8,ia)+'px':`max(${h>w?0:iu}px,env(safe-area-inset-right,0px))`);k('--th',(yan?w:h)*.58+'px');kok.classList.toggle('yatik',(yan?w:h)<520)};
  addEventListener('resize',yonla);for(const o of['focusin','focusout'])kok.addEventListener(o,()=>setTimeout(yonla,60));yonla();
  let hs=0;const soyle=(m,sn=3.2)=>{haber.textContent=m;haber.hidden=!m;clearTimeout(hs);hs=setTimeout(()=>{haber.hidden=true},sn*1000)};
  const hataYaz=e=>soyle(e?.message||t('İnternet bağlantını kontrol edip tekrar dene.'));

  // ── Sahne ──
  for(const c of[...sc.children])sc.remove(c);
  R.setClearColor('#0b0a12',1);R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.setScissorTest(false);sc.fog=null;sc.environmentIntensity=.3;
  let oran=Math.min(mobil?1.6:2,devicePixelRatio||1);R.setPixelRatio(oran);
  const cam=new T.PerspectiveCamera(50,1,.05,40);
  const kurParca=async()=>[0,2,1,3].map(n=>{const d=new T.Group(),u=bagla(T,n);u.rotation.z=Math.PI/2;d.add(u);return d}); // duvardaki sazlar
  const O=oda({T,sc,R,kurParca,mobil});O.duzenle(UY.duzen||{});

  // ── Kişiler ──
  const KISI=new Map(); // uid → kişi
  const kuyruk={p:Promise.resolve()};const sirala=f=>(kuyruk.p=kuyruk.p.then(f,f)); // avatarlar tek tek kurulur, ekran donmasın
  const lekeM=new T.MeshBasicMaterial({map:golgeDoku(),transparent:true,depthWrite:false,opacity:.5});
  const govdeKur=async k=>{const b=await beden({T,kur,S:k.s,OL,eller:true,agizlar:[k.s.agiz,'sakin','saskin']});b.g0.traverse(q=>{if(q.isMesh)q.castShadow=q.receiveShadow=false});b.av.position.y=7.5*OL;b.av.visible=false;k.g.add(b.av);b.sifir={...b.poz};
    return b};
  const kisiEkle=(uid,ad,s)=>{const k={uid,ad,s:cevir(s||null),x:KAPI.x,z:KAPI.z,y:KAPI.y,hedef:null,yer:-1,otur:0,el:0,siddet:0,adim:0,g:new T.Group(),dog:performance.now(),hr:null,cal:-1,is:[0,0]};
    k.g.position.set(k.x,0,k.z);k.g.rotation.y=k.y;const l=new T.Mesh(new T.PlaneGeometry(.95,.75),lekeM);l.rotation.x=-Math.PI/2;l.position.y=.022;k.g.add(l);k.leke=l;sc.add(k.g);
    k.d=yap('div','kisi'+(uid==BEN?' ben':''));k.bal=yap('div','balon');k.bal.hidden=true;k.d.append(k.bal,yap('i',null,ad));adlar.append(k.d);KISI.set(uid,k);
    k.hazir=sirala(async()=>{if(k.gitti)return;try{const b=await govdeKur(k);if(k.gitti)return;k.b=b;k.bardak=O.bardak();k.bardak.visible=false;k.ayran=O.cig.ayran();k.lokma=O.cig.lokma();const ele=(n,t,q,o,z)=>{q.visible=false;q.scale.setScalar(o/OL);q.rotation.x=Math.PI/2;q.position.z=z;b.EL[n][t].g.add(q)};ele('R','bardak',k.bardak,1.35,-.17);ele('L','bardak',k.ayran,1.1,-.21);ele('R','sap',k.lokma,1,0);k.lokma.rotation.x=0;k.bardak.userData.tabak.visible=false;k.tezene=new T.Mesh(new T.BoxGeometry(.035,.30,.012),new T.MeshStandardMaterial({color:'#f3e6c8',roughness:.3}));k.tezene.visible=false;k.tezene.position.set(.03,-.10,.13);k.tezene.rotation.z=.9;b.EL.R.sap.g.add(k.tezene);k.cene=[];b.bas.traverse(q=>{if(/^(kafa\.alt|sakal)/.test(q.name))k.cene.push(q)})}catch(e){console.error(e);if(!k.yedek){k.yedek=1;k.s=cevir(null);k.b=await govdeKur(k)}}});return k};
  const at=g=>g.traverse(o=>{if(o.isSkinnedMesh)o.geometry.dispose();o.material?.dispose?.()});
  const kisiSil=uid=>{const k=KISI.get(uid);if(!k)return;k.gitti=1;KISI.delete(uid);k.d.remove();sc.remove(k.g);if(k.yerB)O.kok.remove(k.yerB);k.leke.geometry.dispose();if(k.b)at(k.b.av);if(calan==uid)sustur()};
  const sazli=k=>{k.sazN=O.sazSec()}; // saz ilk görünüşte takılır
  const balon=(k,m,sn,emo)=>{k.bal.textContent=m;k.bal.className='balon'+(emo?' emo':'');k.bal.hidden=false;k.bal.style.animation='none';void k.bal.offsetWidth;k.bal.style.animation='';clearTimeout(k.bs);k.bs=setTimeout(()=>{k.bal.hidden=true},sn*1000)};
  const goster=(k,n)=>{if(n<0)return;if(n>=HAR0){const h=HAREKET[n-HAR0];if(h){k.hr={h,t0:performance.now()};if(n-HAR0==AL&&k===ben&&cigD==1)cigAyar(2);if(n-HAR0==YE)k.aldi=0;if(n-HAR0==AYRAN){k.hr.ay=k.ay||0;k.ictiS=0}if(n-HAR0==TAZE){k.cayT=performance.now()/1000+5;k.cayN=-1;if(k===ben)setTimeout(ciz)}ET?.hareket(k,n-HAR0)}}else if(HAZIR(n))balon(k,HAZIR(n),n>=EMO0?3:4,n>=EMO0)};

  const ben=kisiEkle(BEN,UY.ad||t('Sen'),UY.s);
  // Oda müziği (ev sahibi açar, kapalı gelir): saz çalınırken, orkestra dinlenirken ve sayfa arkadayken susar.
  // Kısıklığı dosyadadır, çünkü iPhone ses düzeyini yok sayar. Tarayıcı dokunuş isterse sonraki dokunuşta başlar.
  let sessiz=false;try{sessiz=localStorage.getItem('bg_ev_sessiz')=='1'}catch{}let calan=null,tvS=null,fon=null,fonN=0,fonC=false,icerde=false;
  const fonSur=()=>{const c=!!(fonN&&icerde&&!calan&&!tvS&&!ET?.halayVar()&&!document.hidden&&!sessiz&&sahip());if(c&&fon&&!fon.paused&&fon.duration)esle(fon,Date.now()/1000%fon.duration);if(c==fonC)return;fonC=c;if(!c){fon?.pause();return}
    try{navigator.audioSession&&(navigator.audioSession.type='playback')}catch{}if(!fon){fon=new Audio(new URL('konser/urfa-sofrasi.m4a',import.meta.url));fon.loop=true;fon.volume=.7}
    fon.play().catch(e=>{if(fonC&&e?.name=='NotAllowedError'){fonC=false;fonBek=true}})};
  let fonBek=false;addEventListener('click',()=>{if(fonBek){fonBek=false;fonSur()}},true);document.addEventListener('visibilitychange',fonSur);

  // Evin düzeni; sazın ağacı değişince eldeki saz da değişir
  const duzenle=d=>{const e=O.sazSec();fonN=d.muzik?1:0;O.duzenle(d);ET?.hediyeler(d.hediye||0);fonSur();if(O.sazSec()!=e)for(const k of KISI.values())k.sazN=O.sazSec()};

  // ── Televizyon, oyun masası, çiğköfte ──
  const TV=televizyon(),tvYeni=O.tvDoku(TV.c),OM=oyunMasasi(),TAH={};for(const tur in MASALAR)TAH[tur]=tahta({T,kok:O.oda,...MASALAR[tur],tur,zemin:tahtaZemin,bas:basla(tur)});
  let oyunYenile=null,tahtaEski=false;OM.dinle(()=>{tahtaEski=true;oyunYenile?.()});
  // Ortak durumlar evde AYNIDIR: değişikliği yalnız yapan telefon yazar (sayaç artar), ötekiler en yenisini alır ve taşır (ev-hal.js).
  let cigU=0,cigD=0,cigN=0,cigV=null,kirli=false,ET=null,OK=null,YZ=null;
  const ORT={halay:{v:null,t:0,b:0},mangal:{v:null,ates:0,tur:0,asama:0,n:0,testi:0,p:[0,0,0,0,0]},yuzuk:{v:null,kap:0,mask:0,kim:5}};
  const uygula=ad=>{if(ad=='mangal')ET?.mangalDurum();if(ad=='yuzuk')YZ?.durum();ciz()}, VB={halay:6},degis=(ad,d)=>{Object.assign(ORT[ad],d);ORT[ad].v=artir(ORT[ad].v,VB[ad]||8);yolla();uygula(ad)};
  const cigGoster=(d,n)=>{cigD=d;cigN=n;O.cig.durum(d,n);ciz()}, cigAyar=(d,n=d?ADET:0)=>{cigV=artir(cigV,8);if(!d&&!n)cigU=0;cigGoster(d,n);yolla()}, cigSira=(d,n)=>d*40+(d?ADET-n:n); // yoğrulurken n: dört saniyelik basamak (0–29)
  sesYaz();
  const durumSil=()=>{cigV=null;cigU=0;cigGoster(0,0);Object.assign(ORT.halay,{v:null,t:0,b:0});Object.assign(ORT.mangal,{v:null,ates:0,tur:0,asama:0,n:0,testi:0,p:[0,0,0,0,0]});Object.assign(ORT.yuzuk,{v:null,kap:0,mask:0,kim:5});for(const a in ORT)uygula(a);ET?.birak()};
  const cigAl=(v,d,n)=>{if(!(yeniMi(v,cigV,8)||v&&v==cigV&&cigSira(d,n)>cigSira(cigD,cigN)))return;const bitti=d==1||d==2&&n;cigU=d?0:cigD||Math.abs(cigU-n*4)>8?n*4:Math.max(cigU,n*4);cigV=v;kirli=true;if(bitti&&ben.el==3){ben.el=0;if(d==1)balon(ben,t('Çiğköfte tam kıvamında!'),5);yolla()}cigGoster(d,n)};
  const BY=[8,2,5,3,6,3,12],BX=[4,8,2,3,2,3,1,9,4],BZ=[8,3,7,3,4,11],IMZA=11, al=(ad,v,d)=>{if(!yeniMi(v,ORT[ad].v,VB[ad]||8))return;Object.assign(ORT[ad],d,{v});kirli=true;uygula(ad)};
  const pY=()=>paket([cigV||0,cigD,cigN,ben.ay||0,ORT.halay.v||0,ORT.halay.t,ORT.halay.b].map((v,i)=>[v,BY[i]])), pX=()=>{const m=ORT.mangal;return paket([IMZA,m.v||0,m.ates,m.tur,m.asama,m.n,m.testi,sazB%512,Math.max(0,ben.yer-19)].map((v,i)=>[v,BX[i]]))}, pZ=()=>paket([ORT.yuzuk.v||0,ORT.yuzuk.kap,ORT.yuzuk.mask,ORT.yuzuk.kim,ben.is[0],ben.is[1]].map((v,i)=>[v,BZ[i]]));
  // Söz ve eser sayaçlarının (sn, cn) üst basamakları: sofradaki beş tabak (beşer bit) ve sazın başladığı an (sazB, saniyenin on altıda biri)
  let sazB=0;const pSn=()=>{const p=ORT.mangal.p;return(p[0]+p[1]*32+p[2]*1024)*16},pCn=()=>{const p=ORT.mangal.p;return(p[3]+p[4]*32+Math.floor(sazB/512)*1024)*16};
  const sofrada=k=>k.yer>=0&&YER[k.yer].yer=='sofra';

  const C_={YER,nok,kisiEkle:(...a)=>kisiEkle(...a),kisiSil:a=>kisiSil(a),kartAcik:()=>!!acikKart,HAREKET,HAR0,BEN,yol,balon:(k,m,s)=>balon(k,m,s),soyle,degis,evSahibi:()=>!evim||evim==BEN,misafir:()=>!!evim&&evim!=BEN,hediyeAl:i=>{const d={...duzenSimdi()};if(d.hediye>>i&1)return;d.hediye|=1<<i;GD=d;duzenle(d);if(bag)duzenYaz(d).catch(()=>{})},uyeler:()=>E?.uyeler||[],icerde:()=>icerde,sessiz:()=>sessiz||!sahip(),kalk:()=>kalk(ben),otur:i=>otur(i),dolu:i=>doluMu(i),yolla:h=>yolla(h),ciz:()=>ciz(),git:(...a)=>git(...a),yolBoyu,yakinaOtur:(...a)=>yakinaOtur(...a),elim:h=>elim(h),hazirSoz:n=>hazirSoz(n),ses:()=>ses(),kart:(...a)=>kart(...a),kartKapat:()=>kartKapat(),dug};ET=etkinKur({T,O,OL,KISI,W:ORT,ben,C:C_});YZ=yuzukKur({T,O,ORT,KISI,ben,C:C_});OK=okeyKur({T,O,KISI,ben,C:C_,kok});
  // ── Yürüme ──
  let sonra=null; // varınca yapılacak iş
  let bakis=null; // koltuğa oturunca kameranın döneceği yön
  const doluMu=i=>[...KISI.values()].some(k=>k!==ben&&!k.cirak&&k.yer==i);
  const kalk=k=>{if(k.yer<0)return;const y=YER[k.yer];k.yer=-1;k.ay=k.icti=0;if(k.el==3)k.el=0;if(HAREKET.indexOf(k.hr?.h)>=YE)k.hr=null;[k.x,k.z]=it(...onu(y,y.tur=='minder'?.62:.30));if(k===ben){if(k.is[0]==IS.MISIR&&k.is[1]<8||k.is[0]==IS.KAHVE&&k.is[1]<32||k.is[0]==IS.CATAL)ET.birak();bakis=null;ciz()}};
  const git=(x,z,f)=>{if(ben.is[0]==IS.HALAY||ben.is[0]==IS.KEDI)ET.birak();kalk(ben);ben.hedef=it(x,z);sonra=f||null;yolla()};
  const oturt=(k,i)=>{k.yer=i;k.hedef=null;k.x=YER[i].x;k.z=YER[i].z};
  const otur=(i,f)=>{if(ben.yer==i)return;if(doluMu(i)){soyle(t('Burası dolu.'));return}const y=YER[i];git(...onu(y),()=>{if(doluMu(i))return;oturt(ben,i);f?.();yolla();ciz()})};
  // "Otur" düğmeleri: yürüyerek istenen türden en yakın boş yer; oturunca kamera odanın içinden yüze döner
  const yakinaOtur=(yer,f)=>{if(ben.yer>=0&&YER[ben.yer].yer==yer){f?.();return}const L=YER.flatMap((y,i)=>{if(y.yer!=yer||doluMu(i))return[];let u=0,p=[ben.x,ben.z];for(const q of yol(...p,...it(...onu(y)))){u+=Math.hypot(q[0]-p[0],q[1]-p[1]);p=q}return[[u,i]]}).sort((a,b)=>a[0]-b[0]);
    if(!L.length){soyle(t('Burası dolu.'));return}const i=L[0][1],y=YER[i];otur(i,()=>{bakis=y.yer=='ocak'?y.y+Math.PI-(y.x>0?1:-1)*.95:y.tur=='koltuk'?y.y-Math.sign(Math.sin(y.y))*.5:y.y+.55;f?.()})};
  const cigYogur=()=>{ses();yakinaOtur('sofra',()=>{if(cigD==1||cigD==2&&cigN){yolla();ciz();return}if(ben.el!=3){if(ben.el==1&&ben.cal>=0)cal(-1);ben.el=3;K.egim=.5}yolla();ciz()})};
  const oturCal=()=>{ses();const c=()=>yakinaOtur('koltuk',()=>setTimeout(()=>{if(ben.yer>=0&&ben.el==1&&ben.cal<0)cal(0)},500));if(ben.el==1){c();return}git(SAZLIK.x,SAZLIK.z+.15,()=>{ben.yon=Math.PI;elim(1);setTimeout(c,700)})};
  const elim=h=>{if(ben.el==h)h=0;if(ben.el==1&&h!=1&&ben.cal>=0)cal(-1);ben.el=h;if(h==1)sazli(ben);yolla();ciz()};
  const adimla=(k,dt)=>{ // hedefe doğru, eşyanın kenarından kayarak
    if(ET.yer(k,dt))return;
    let hiz=0;if(k.hedef&&k.yer<0){if(k.yh!==k.hedef){k.yh=k.hedef;k.yL=k===ben&&kolYolda?[k.hedef]:yol(k.x,k.z,...k.hedef)}while(k.yL.length>1&&Math.hypot(k.yL[0][0]-k.x,k.yL[0][1]-k.z)<.07)k.yL.shift();const H=k.yL[0],dx=H[0]-k.x,dz=H[1]-k.z,u=Math.hypot(dx,dz);if(u<.05&&k.yL.length<2){k.hedef=null;if(k===ben&&sonra){const f=sonra;sonra=null;f()}else if(k===ben)yolla();if(k!==ben&&k.gy!=null)k.yon=k.gy}
      else{const a=Math.min(u,HIZ*(k!==ben&&u>2?1.5:1)*dt),ox=k.x,oz=k.z;let[x,z]=it(k.x+dx/u*a,k.z+dz/u*a);
        if(Math.hypot(x-ox,z-oz)<a*.35){k.taraf=k.taraf||(Math.random()<.5?1:-1);[x,z]=it(ox+(dx/u*.3-dz/u*k.taraf)*a,oz+(dz/u*.3+dx/u*k.taraf)*a);k.sikis=(k.sikis||0)+dt;if(k.sikis>1.6){k.sikis=0;k.taraf=-(k.taraf||1);if(k===ben&&(!sonra||(k.sikN=(k.sikN||0)+1)>3)){const f=Math.hypot(k.hedef[0]-k.x,k.hedef[1]-k.z)<.6&&sonra;k.sikN=0;k.hedef=null;sonra=null;if(f)f()}}}else if(k.sikis){k.sikis=Math.max(0,k.sikis-dt*.4);if(!k.sikis)k.taraf=0}
        hiz=Math.hypot(x-ox,z-oz)/dt;if(hiz>.05)k.yon=Math.atan2(x-ox,z-oz);k.x=x;k.z=z}}
    if(k.yer>=0)k.yon=YER[k.yer].y;if(k.yon!=null)k.y+=aci(k.yon-k.y)*Math.min(1,DON*dt);
    k.siddet+=((hiz>.05?1:0)-k.siddet)*Math.min(1,10*dt);k.adim+=hiz*dt/1.12;k.otur+=((k.yer>=0?1:0)-k.otur)*Math.min(1,6*dt)};
  const gec=(a,b,x)=>{const q=kis((x-a)/(b-a),0,1);return q*q*(3-2*q)};
  const cayAk=new T.Mesh(new T.CylinderGeometry(.0035,.0025,.085,7),new T.MeshBasicMaterial({color:'#8a2208',transparent:true,opacity:.85}));cayAk.position.set(MUSLUK.x,MUSLUK.y-.05,MUSLUK.z+.012);O.oda.add(cayAk);
  const pozla=(k,sn)=>{const b=k.b;if(!b)return;b.poz.yumus=1-Math.exp(-(k.pT?Math.min(.1,sn-k.pT):1)*(k.siddet>.3?30:k.hr&&HAREKET.indexOf(k.hr.h)==1?60:15));k.pT=sn;b.av.visible=true;
    const p=b.poz,y=YER[k.yer]||k.sonYer;if(k.yer>=0)k.sonYer=y;{const yu=p.yumus;Object.assign(p,b.sifir);p.yumus=yu}p.adim=k.adim;p.siddet=k.siddet;const o=k.otur<.01?0:k.otur>.99?1:k.otur;if(o)p[y?.tur=='minder'?'otur':'koltuk']=o;
    p.basY=.10*Math.sin(sn*.6+k.dog);p.basX=.03*Math.sin(sn*.9+k.dog);p.egil=.012*Math.sin(sn*1.7+k.dog);let don=0,zip=0;p.el=null;p.tut=null;
    if(k.hr){const u=(performance.now()-k.hr.t0)/1000;if(u>k.hr.h[1]||u>.5&&k.siddet>.6&&!ET.is(k))k.hr=null;else{const{don:d=0,zip:z=0,...e}=k.hr.h[2](u,u/k.hr.h[1]);don=d*(1-o);zip=z*(1-o);if(o){delete e.adim;delete e.siddet}if(k.el==1)for(const q of['kol','el','kalp','dusun'])delete e[q];Object.assign(p,e)}}
    const cay=k.el==2&&b===k.b;
    let ic=0;if(k.el!=2)k.cayT=0;else if(!k.cayT)k.cayT=performance.now()/1000;const tz=cay&&HAREKET.indexOf(k.hr?.h)==TAZE?(performance.now()-k.hr.t0)/1000:-1;if(cay&&tz>=0)k.bardak.userData.dolu(gec(1.3,3.7,tz));if(cay&&tz<0){const g=performance.now()/1000-k.cayT-3,n=kis(Math.floor((g-2)/20)+1,0,10);if(k.cayN!==n){k.cayN=n;k.bardak.userData.dolu(1-n/10);if(k===ben&&n==10)ciz()}}
    if(tz>=0){const w=gec(.1,.9,tz)*(1-gec(4.2,5,tz)),ak=tz>1.2&&tz<3.7;p.tut={R:{el:'bardak',p:new T.Vector3(MUSLUK.x,.838,MUSLUK.z+.012),a:[0,1,0],guc:1,dis:.8}};if(w<1)p.tut.R={el:'bardak',p:[-.55,-2.20,1.08],a:[0,1,0],p2:new T.Vector3(MUSLUK.x,.838,MUSLUK.z+.012),u:w,dis:.8};p.egil+=.20*w;p.basX+=.22*w;if(ak)cayAk.visible=true}
    else if(cay&&!p.kol&&!p.el){const g=performance.now()/1000-(k.cayT||0)-3,yd=Math.floor(g/20),u=g<0||yd>9?6:g%20,y=u<1.3?u/1.3:u<2.7?1:u<3.8?1-(u-2.7)/1.1:0,s=y*y*(3-2*y);ic=s;const eg=.75*gec(1.1,2.3,u)*s;p.tut={R:{el:'bardak',p:[-.55,-2.20,1.08+.22*Math.sin(s*Math.PI)],a:[0,1,0],p2:[0,-.85,1.23],a2:[0,Math.cos(eg),-Math.sin(eg)],u:s}};p.basX+=-.06*s;p.basY*=1-s;p.basZ*=1-s}
    // saz: sol el sapı alttan kavrar, perdelerde gezer; sağ elde tezene
    if(k.el==1){if(k.sazN==null)k.sazN=O.sazSec();if(k.sazT!==k.sazN){if(k.saz)b.K.gog.remove(k.saz);k.saz=kucak(T,bagla(T,k.sazN));k.saz.position.sub(b.K.gog.userData.y);b.K.gog.add(k.saz);k.sazT=k.sazN}
      const c=k.cal>=0,pr=c?[.62,.80,.70,.95,.84,1.02,.76,.9]:[.8],v=sn*1.9+k.dog,i=Math.floor(v),f=v-i,q=f*f*(3-2*f),x=pr[i%pr.length]+(pr[(i+1)%pr.length]-pr[i%pr.length])*gec(.6,1,f),v_=c?Math.sin(sn*15+k.dog):0;
      p.tut={L:{el:'sap',p:sazda(x,-.01,-.03),a:SAP_YON,dis:.9,geri:-.5},R:{el:'sap',p:sazda(-.66,.05+.085*v_*(.5+duz),.235),a:[.50,.80,.34],dis:1.3,geri:-.35}}}
    if(k.saz)k.saz.visible=k.el==1;k.tezene.visible=k.el==1;
    // ── Sofrada yemek ve ayran ──
    let agz=ic>.6?1:0,cigne=0,lok=0,elde=false;const hi=o==1&&sofrada(k)?HAREKET.indexOf(k.hr?.h):-1;let hu=hi>=YE?(performance.now()-k.hr.t0)/1000:0;
    if(hi==YE){const y=YER[k.yer],al=gec(0,.8,hu)*(1-gec(.95,1.9,hu)),ag=gec(.95,1.9,hu)*(1-gec(2.5,3.3,hu)),d=new T.Vector3(SOFRA.x-Math.sin(y.y)*.25,.13,SOFRA.z-Math.cos(y.y)*.25);p.egil=.38*al+.04*ag;p.basX=.10*al;p.basY*=.2;
      p.tut={R:{el:'sap',p:d,a:[0,.6,.8],p2:[-.02,-.66,1.13],a2:[.1,.30,-.95],u:gec(.95,1.8,hu),guc:Math.max(al,ag,hu>.8&&hu<1.9?1:0),dis:.9}};lok=hu>.75&&hu<2.45?1:0;if(hu>.8&&!k.aldi){k.aldi=1;if(k===ben&&cigD==2&&cigN>0){cigAyar(2,cigN-1);if(!cigN)setTimeout(()=>{if(cigD==2&&!cigN)cigAyar(0)},5000)}}agz=hu<1.5?0:hu<2.4?2:1;cigne=hu>2.5&&hu<5.5?1:0}
    if(hi==AYRAN){ // bir bardak beş yudum: bardak boşsa önce testiden dolar, doluysa sofradan alınıp içilir
      const gh=hu,ay=k.hr.ay,dolar=!ay,L0=dolar?1:ay/5,L1=L0-.2;if(!dolar)hu+=3;if(hu>6.2&&!k.ictiS){k.ictiS=k.icti=1;k.ay=(ay||5)-1;if(k===ben){yolla();ciz()}}if(hu>8.35)k.hr=null;
      const ag=gec(3.5,4.4,hu)*(1-gec(6.4,7.2,hu)),dok=dolar?gec(1.0,1.5,hu)*(1-gec(2.9,3.3,hu)):0,r=dolar?gec(.1,.8,hu)*(1-gec(3.3,3.9,hu)):0,eg=(1.05-.35*L1)*gec(4.3,6,hu)*ag;p.tut={L:{el:'bardak',p:[.52,-2.35,1.22+.2*Math.sin(ag*Math.PI)],a:[0,1,0],p2:[0,-.85,1.23],a2:[0,Math.cos(eg),-Math.sin(eg)],u:ag,guc:gec(0,.5,gh)*(1-gec(7.7,8.3,hu))}};if(k.kulp&&r>.05)p.tut.R={el:'sap',p:k.kulp.p,a:k.kulp.a,guc:gec(.05,.45,r),dis:1};p.egil=.08*r;p.basX=.16*r*(1-ag)-.14*ag*gec(4.4,6,hu);p.basY*=.2;
      k.ayran.userData.dolu(dolar&&hu<2.9?Math.max(0,(hu-1.5)/1.4):L0-(L0-L1)*kis((hu-4.6)/1.6,0,1));elde=gh>.3&&hu<8;agz=ag>.5?1:0;k.dok=[dok,r]}else k.dok=null;
    const et=ET.poz(k,p,sn,o);if(et){agz=et.agz;cigne=et.cigne;hu=et.hu;if(et.bardak!=null){elde=true;k.ayran.userData.dolu(et.bardak)}}ET.gizle(k);OK?.poz(k,p);
    if(k.ayran){k.ayran.visible=elde;
      // yudum aralarında bardak önünde, sofra bezinin üstünde durur; yoğurma tepsisi oraya kaydıysa görünmez
      const du=!elde&&sofrada(k)&&!!(k.ay||k.icti);if(du){const y=YER[k.yer],s=Math.sin(y.y),c=Math.cos(y.y),q=k.yerB||(k.yerB=O.cig.ayran(),O.kok.add(k.yerB),k.yerB);q.position.set(SOFRA.x-s*.33+c*.26,.016,SOFRA.z-c*.33-s*.26);if(q.userData.f!==k.ay)q.userData.dolu((q.userData.f=k.ay||0)/5);q.visible=!(cigD<2&&k.ham&&Math.hypot(q.position.x-k.ham[2],q.position.z-k.ham[3])<.38)}else if(k.yerB)k.yerB.visible=false;
      k.lokma.visible=lok>0;k.bardak.visible=cay;if(k.agzN!=agz){k.agzN=agz;k.b.agiz(agz)}const a=cigne?.045*Math.sin(hu*13):0;for(const q of k.cene){q.scale.set(1+.022*Math.abs(Math.sin(hu*6.5))*cigne,1+a,1);q.position.y=-.3*-a}if(cigne){p.basX+=.02*Math.sin(hu*13);p.basZ+=.025*Math.sin(hu*6.5)}}
    // yoğururken bağdaştan dizinin üstüne kalkar, tepsiye yaklaşır
    {const c=k.el==3&&k.yer>=0&&YER[k.yer].yer=='sofra'&&o==1&&cigD<2;k.diz=kis((k.diz||0)+(c?.045:-.06),0,1);if(k.diz>0){const d=gec(0,1,k.diz);p.otur*=1-d;p.bacak={L:[.72,.17,2.26],R:[.72,.17,2.26],uc:.35,g:d}}}
    k.suD=false;if(k.el==3&&k.yer>=0&&YER[k.yer].yer=='sofra'&&o==1&&!p.kol&&!p.el){const U=cigU,y=YER[k.yer],X=Math.cos(y.y),Z=-Math.sin(y.y),H=k.ham||[SOFRA.x,SOFRA.z],P=(q,h)=>new T.Vector3(q[0],h,q[1]),hiz=U<12?7.5:5.5,a=sn*hiz,[hx,hz]=H;
      const dz=gec(.5,1,k.diz||0),dr=gec(12,70,U),bas_=e=>new T.Vector3(hx+X*e*(.075+.02*Math.sin(a)),(.075+.06*dr)-.045*Math.max(0,Math.sin(a+(e>0?0:.9))),hz+Z*e*(.075+.02*Math.sin(a)));p.el={L:bas_(1),R:bas_(-1),dis:.9};p.egil=.5+.68*dz+.05*Math.sin(a);p.basX=-.40*dz;p.basY*=.3;
      if(H[4]&&k.yoglu&&cigD<2){
        if(U<4){ // ibrikle su: salçanın, isotun, baharatın üstüne
          const w=gec(0,.6,U)*(1-gec(3.5,4,U)),eg=gec(.9,1.5,U)*(1-gec(3.1,3.6,U)),q=P(H[6],.36);q.x-=X*.0+Math.sin(y.y)*.02;if(!k.ibrik){k.ibrik=O.cig.ibrik();k.ibrik.scale.setScalar(1/OL);b.EL.R.sap.g.add(k.ibrik)}k.suI=w>.25;
          const sag=new T.Vector3(-X,0,-Z);q.addScaledVector(sag,.13);p.el={L:new T.Vector3(H[2]+X*.27,.09,H[3]+Z*.27),dis:.9};p.tut={R:{el:'sap',p:q,a:new T.Vector3(-sag.x*Math.sin(eg*.85),Math.cos(eg*.85),-sag.z*Math.sin(eg*.85)),guc:w,dis:1.1}};p.egil=.75;k.suD=eg>.85}
        else if(U>ETSN&&U<ETSN+3.1){const g=U-ETSN,u=gec(1,2.4,g),q=P(H[5],.10).lerp(P(H,.16),u);q.y+=.10*Math.sin(u*Math.PI)+.06*(1-gec(.3,.9,g));p.el.R=q;p.egil=1.18}
        else if(U>12&&U<106){const c=(U-12)%6.5,g=gec(0,.7,c)*(1-gec(1.3,2.1,c));if(c<2.2){const q=P(H[4],.10).lerp(bas_(-1),1-g);q.y+=.05*Math.sin(g*Math.PI);p.el.R=q;p.egil+=.12*g}}}}
    if(k.ibrik)k.ibrik.visible=!!(k.suI&&cigU<4&&k.el==3&&k.yoglu);
    // Oyun masasında: eller masanın kenarında durur, oynayanın sağ eli taşı götürür
    if(k.yer>=0&&masada(k.yer)&&o==1&&!p.kol&&!p.el&&!p.tut&&k.el!=1){const y=YER[k.yer],M=MASALAR[y.yer],X=Math.cos(y.y),Z=-Math.sin(y.y),el=e=>new T.Vector3(M.x-Math.sin(y.y)*.315+X*e*.17,TAHTA_Y+.02,M.z+Z*e*.17),h=tasEli(k);p.el={L:el(1),R:el(-1),dis:.8};p.egil+=.10;p.basX+=.16;
      if(h){const u=Math.hypot(h.p.x-M.x+Math.sin(y.y)*.25,h.p.z-M.z);p.egil+=h.guc*(.26+.75*Math.min(.5,u))*(k===ben&&gorus=='kus'?.45:1);p.tut={R:{el:'sap',p:h.p,a:[0,.5,.85],guc:h.guc,dis:.9}}}}
    const sl=y?.yer=='salincak'&&k.yer>=0?ET.salYer(SALH,.28):null;{const il=.18*gec(0,1,k.diz||0);k.g.position.set(k.x+(sl?sl.dx*o:0)+Math.sin(k.y)*il,zip+(k.zipH||0)+(sl?(sl.dy+SALH)*o:0),k.z+Math.cos(k.y)*il)}k.g.rotation.order='ZYX';k.g.rotation.z=sl?-sl.a*o:0;if(sl)k.g.updateMatrixWorld(true);b.uygula();ET.sonra(k);k.g.visible=O.gorunurMu(k.z);k.g.rotation.y=k.y+don;
    // oturunca kalça sedirin üstüne gelsin
    b.av.position.set(0,7.5*OL+(y?.tur=='koltuk'?-.035*o:y?.tur=='minder'?(.09-.05*(k.diz||0))*o:0),0);k.leke.visible=o<.5;
    if(k.suD){b.av.updateMatrixWorld(true);const u=k.ibrik.localToWorld(new T.Vector3(-.200,0,-.065));O.cig.suAkis(u,new T.Vector3(k.ham[6][0],.04,k.ham[6][1]))}
    if(hi==AYRAN){b.av.updateMatrixWorld(true);const w=b.EL.L.bardak.g.localToWorld(new T.Vector3(0,0,.38)),[dk,rr]=k.dok,y=k.y,lx=Math.cos(y),lz=-Math.sin(y);
      if(rr>.02){const u=new T.Vector3(w.x-lx*(.17+.105*dk),.02+rr*(w.y+.02),w.z-lz*(.17+.105*dk));w.y-=.03;O.cig.testiYer(u,y,1.12*dk,dk>.97?w:null);k.kulp=O.cig.kulp()}else k.kulp=null}else k.kulp=null;
    if(k.cal>=0){p.basZ=.07*Math.sin(sn*2+k.dog)}};

  // ── Kamera: avatarın çevresinde ──
  const K={yaw:Math.PI+.35,egim:.36,uz:3.6,x:0,z:0,y:1.05};let W=1,H=1,fov0=50;
  const boyutla=()=>{W=kok.clientWidth;H=kok.clientHeight;R.setPixelRatio(oran);R.setSize(W,H,false);cam.aspect=W/H;fov0=W<H?58:44;cam.fov=fov0;cam.updateProjectionMatrix()};new ResizeObserver(()=>{boyutla();R.render(sc,cam)}).observe(kok);boyutla();
  K.x=ben.x;K.z=ben.z;K.yaw=.42;
  // Gözümden bak: kamera başın içindedir, bakış yönü K.yaw+π'dir (joystick ve sürükleme aynı açıyı kullanır)
  let pov=false,povYer=-1,povE=-.2;const povDegis=()=>{pov=!pov;povE=OK?.acik()?-.92:-.2;povYer=ben.yer;bakis=null;K.yaw=pov?ben.y+Math.PI:ben.yer>=0?ben.y+.55:ben.y+Math.PI;ciz()};
  const kamera=dt=>{if(pov&&!oyunda){if(povYer!=ben.yer){povYer=ben.yer;if(ben.yer>=0){bakis=YER[ben.yer].y+Math.PI;povE=OK?.acik()?-.92:-.25}}if(ben.yer<0&&!kolYolda){if(ben.hedef){if(!par.size)K.yaw+=aci(ben.y+Math.PI-K.yaw)*Math.min(1,2.5*dt)}else ben.yon=aci(K.yaw+Math.PI)}}
    if(bakis!=null){const a=aci(bakis-K.yaw);K.yaw+=a*Math.min(1,3*dt);if(Math.abs(a)<.01)bakis=null}const f=Math.min(1,6*dt),Y_=ben.yer>=0?YER[ben.yer]:null,on=Y_&&/sofra|masa|yemek/.test(Y_.yer)?.42:0,hy=Y_?.yer=='yemek'?.78:on?.42:Y_?.85:1.15;K.x+=(ben.x+(on&&on*Math.sin(Y_.y))-K.x)*f;K.z+=(ben.z+(on&&on*Math.cos(Y_.y))-K.z)*f;K.y+=(hy-K.y)*f;const c=Math.cos(K.egim);let uz=K.uz;if(ben.z<BOY){const gx=Math.sin(K.yaw)*c,gz=Math.cos(K.yaw)*c,sg=(g,v,b)=>g>1e-4?(b-v)/g:g<-1e-4?(-b-v)/g:99;uz=Math.max(1.1,Math.min(uz,sg(gx,K.x,EN-.12),sg(gz,K.z,BOY-.12)))}cam.position.set(K.x+Math.sin(K.yaw)*c*uz,K.y+Math.sin(K.egim)*uz+Math.max(0,Math.min(K.uz,2.6)-uz)*.18,K.z+Math.cos(K.yaw)*c*uz);cam.lookAt(K.x,K.y,K.z);
    // Oyunda iki açı: 'kus' tahtaya tepeden, 'goz' kendi gözümüz (sürükleyince çevreye, aşağı bakınca kendimize)
    const m=oyunda?gorus:izGorus?'kus':pov?'pov':OK?.acik()?'okey':YZ?.acik()?'yuzuk':'';if(m!=kamMod){kamMod=m;gT=0;kP.copy(sonP);kQ.copy(sonQ);if(m=='goz'){gozY=0;gozE=gozAci();gozK=gorusK;gozH=null}}let fv=fov0;
    if(m=='kus'){const M=MASALAR[YANCI[ben.yer]||YER[ben.yer].yer],y=YER[ben.yer].y,a=Math.tan(fov0*Math.PI/360),d=.33/Math.min(a*.72,a*W/H);cam.position.set(M.x-Math.sin(y)*.16*d,TAHTA_Y+d,M.z-Math.cos(y)*.16*d);cam.lookAt(M.x,TAHTA_Y,M.z)}
    else if(m=='okey'){const a=OK.aci[OK.yer()],s=Math.sin(a),c=Math.cos(a),B=OK.buyuk(),d=B?1.02:.70;cam.position.set(OKEY.x+s*d,B?1.62:1.06,OKEY.z+c*d);cam.lookAt(OKEY.x+s*(B?-.02:.155),B?.44:.58,OKEY.z+c*(B?-.02:.155))}
    else if(m=='yuzuk'){const M=YZ.M,a=Math.atan2(ben.x-M.x,ben.z-M.z),d=W<H?1.15:.86;cam.position.set(M.x+Math.sin(a)*d,1.34,M.z+Math.cos(a)*d);cam.lookAt(M.x,M.y+.06,M.z)}
    else if(m=='pov'&&ben.b){ben.b.av.updateMatrixWorld(true);ben.b.bas.localToWorld(cam.position.set(0,1.12,0));const y=K.yaw+Math.PI,c=Math.cos(povE);cam.position.x+=Math.sin(y)*.17;cam.position.z+=Math.cos(y)*.17;fv=W<H?76:60;cam.lookAt(cam.position.x+Math.sin(y)*c,cam.position.y+Math.sin(povE),cam.position.z+Math.cos(y)*c)}
    else if(m=='goz'&&ben.b){if(gozK!=gorusK){gozK=gorusK;gozH=gozAci()}if(gozH!=null){const a=Math.min(1,4*dt);gozE+=(gozH-gozE)*a;gozY-=gozY*a;if(Math.abs(gozH-gozE)+Math.abs(gozY)<.01)gozH=null}ben.b.av.updateMatrixWorld(true);ben.b.bas.localToWorld(cam.position.set(0,1.12,.85));const y=ben.y+gozY,c=Math.cos(gozE);fv=W<H?76:60;cam.lookAt(cam.position.x+Math.sin(y)*c,cam.position.y+Math.sin(gozE),cam.position.z+Math.cos(y)*c)}
    if(Math.abs(cam.fov-fv)>.05){cam.fov+=(fv-cam.fov)*Math.min(1,5*dt);cam.updateProjectionMatrix()}
    if(gT<1){gT=Math.min(1,gT+dt/.9);const s=gT*gT*(3-2*gT);hP.copy(cam.position);hQ.copy(cam.quaternion);cam.position.lerpVectors(kP,hP,s);cam.quaternion.slerpQuaternions(kQ,hQ,s)}sonP.copy(cam.position);sonQ.copy(cam.quaternion);
    if(ben.b)ben.b.bas.visible=!((m=='goz'||m=='pov'||m=='okey'||m=='yuzuk')&&gT>.55)}; // kendi başımız gözümüzün önünü kapatmasın
  // hamleden sonra baş kalkar, karşıdakinin yüzüne bakılır (Burak'ın beğendiği açı); sıra gelince tahtaya eğilir
  let gozK='',gozH=null;const gozAci=()=>kim2()=='biz'?-.85:-.47;
  let kamMod='',gT=1,gozY=0,gozE=-.5;const kP=new T.Vector3(),hP=new T.Vector3(),sonP=new T.Vector3(),kQ=new T.Quaternion(),hQ=new T.Quaternion(),sonQ=new T.Quaternion();

  // ── Dokunma: sürükle bakar, dokun yürür / oturur / alır; iki parmak ya da tekerlek yaklaştırır ──
  const ray=new T.Raycaster(),par=new Map();let bas0=null,uzak=0;const tv=R.domElement;
  const izi=new T.Mesh(new T.RingGeometry(.13,.18,32),new T.MeshBasicMaterial({color:'#ffd98a',transparent:true,opacity:0,depthWrite:false}));izi.rotation.x=-Math.PI/2;izi.position.y=.028;sc.add(izi);
  const ekranda=(k,h=1)=>{const v=new T.Vector3(k.x,h,k.z).project(cam);return[(v.x+1)*W/2,(1-v.y)*H/2,v.z]};
  const dokun=(X,Y)=>{if(acikKart)return;
    if(oyunda=='dama'&&OM.sirada()){const h=TAH.dama;if(h.mesgul()||tahtaEski)return;ray.setFromCamera(new T.Vector2(X/W*2-1,1-Y/H*2),cam);const q=h.px(ray.ray);if(q&&q[0]>0&&q[1]>0&&q[0]<720&&q[1]<720){OM.dokun(q[0],q[1],true);return}}
    for(const k of KISI.values()){if(k===ben||k.cirak||!O.gorunurMu(k.z)||oyunda&&gorus=='kus')continue;const[a,b,z]=ekranda(k,k.yer>=0?.8:1),[,u]=ekranda(k,k.yer>=0?1.3:1.75);if(z<1&&Math.abs(X-a)<Math.max(26,(b-u)*.42)&&Math.abs(Y-b)<Math.max(40,(b-u)*1.2)){kisiKarti(k);return}}
    ray.setFromCamera(new T.Vector2(X/W*2-1,1-Y/H*2),cam);if(oyunda)return;const L=ray.intersectObject(O.kok,true).filter(h=>{for(let q=h.object;q;q=q.parent)if(!q.visible)return false;return true});const h=L[0];if(!h)return;
    let is=null;for(let q=h.object;q;q=q.parent)if(q.userData.is)is=q.userData.is;
    if(is=='yuzuk'&&YZ?.dokun(h)){return}if(is=='okey'){OK?.dokun(h);return}if(ET.dokun(is,h))return;if(is=='cay'){cayAl();return}if(is=='saz'){sazAl();return}if(is=='tv'){tvKarti();return}
    const p=h.point;let en=-1,eu=.62;YER.forEach((y,i)=>{const gx=y.tur=='koltuk'?y.x-Math.sin(y.y)*.35:y.x,gz=y.z,u=Math.hypot(p.x-gx,p.z-gz);if(u<eu&&(y.tur=='koltuk'?p.y>.2:p.y>.03||u<.4)){eu=u;en=i}});
    if(en>=0){otur(en);return}if(is=='cig'){cigYogur();return}if(is=='tavla'||is=='dama'){oyunAc(is);return}if(p.y<.12){const[x,z]=it(p.x,p.z);izi.position.x=x;izi.position.z=z;izi.material.opacity=.9;git(x,z)}};
  // Çay semaverden dolar: önüne gidilir, bardak musluğun altına tutulur; oturuyorduysa yerine döner
  const caya=f=>{ses();git(MUSLUK.x,MUSLUK.z+.5,()=>{ben.yon=Math.PI;if(ben.el!=2)elim(2);hazirSoz(HAR0+TAZE);f?.()})};
  const cayTazele=()=>{const y=ben.yer;caya(()=>{if(y>=0)setTimeout(()=>{if(!ben.hedef&&ben.yer<0&&ben.el==2&&!doluMu(y))otur(y)},5300)})};
  const cayAl=()=>{if(ben.el==2){elim(2);return}caya(()=>setTimeout(()=>soyle(t('Afiyet olsun!')),5200))};
  const sazAl=()=>{if(ben.el==1){elim(1);return}const y=ben.yer;git(SAZLIK.x,SAZLIK.z+.15,()=>{ben.yon=Math.PI;elim(1);if(y>=0&&!doluMu(y))setTimeout(()=>otur(y),700)})};
  let okT=false;const isinAt=(x,y)=>{if(!yan){const k=kut(kok);x-=k.x;y-=k.y}ray.setFromCamera(new T.Vector2(x/W*2-1,1-y/H*2),cam);return ray.ray};
  tv.addEventListener('pointerdown',e=>{tv.setPointerCapture(e.pointerId);const[cx,cy]=nok(e);par.set(e.pointerId,[cx,cy]);bas0=par.size==1?{x:cx,y:cy,t:performance.now()}:null;if(par.size==1&&OK?.acik()&&OK.bas(isinAt(cx,cy))){okT=true;bas0=null}else if(okT){okT=false;OK.birak()}if(par.size==2){const[a,b]=[...par.values()];uzak=Math.hypot(a[0]-b[0],a[1]-b[1])}ses()});
  tv.addEventListener('pointermove',e=>{const p=par.get(e.pointerId);if(!p)return;const[cx,cy]=nok(e),dx=cx-p[0],dy=cy-p[1];par.set(e.pointerId,[cx,cy]);if(okT){OK.surukle(isinAt(cx,cy));return}
    if(par.size==2){const[a,b]=[...par.values()],u=Math.hypot(a[0]-b[0],a[1]-b[1]);K.uz=kis(K.uz*uzak/Math.max(20,u),1.7,8);uzak=u;return}
    if(bas0&&Math.hypot(cx-bas0.x,cy-bas0.y)<8)return;bas0=null;if(oyunda&&gorus=='goz'){gozH=null;gozY=kis(gozY+dx*.005,-2.5,2.5);gozE=kis(gozE+dy*.005,-1.5,1.1);return}bakis=null;if(pov&&!oyunda){K.yaw+=dx*.005;povE=kis(povE+dy*.005,-1.5,1.1);return}K.yaw-=dx*.0065;K.egim=kis(K.egim+dy*.005,.05,1.15)});
  const birak=e=>{if(!par.delete(e.pointerId))return;if(okT){okT=false;OK.birak();return}if(bas0&&e.type=='pointerup'&&performance.now()-bas0.t<600){const[cx,cy]=nok(e);yan?dokun(cx,cy):dokun(cx-kut(kok).x,cy-kut(kok).y)}bas0=null};tv.addEventListener('pointerup',birak);tv.addEventListener('pointercancel',birak);
  tv.addEventListener('wheel',e=>{e.preventDefault();K.uz=kis(K.uz*(1+e.deltaY*.001),1.7,8)},{passive:false});
  // Joystick ve klavye: yön kameraya göre
  let kv=[0,0],kp=null;const tus=new Set();
  kol.addEventListener('pointerdown',e=>{kp=e.pointerId;kol.setPointerCapture(kp);kolla(e)});const kolla=e=>{const q=kut(kol),[cx,cy]=nok(e),x=(cx-q.x-52)/40,y=(cy-q.y-52)/40,u=Math.hypot(x,y),k=u>1?1/u:1;kv=[x*k,y*k];top.style.transform=`translate(${kv[0]*32}px,${kv[1]*32}px)`};
  kol.addEventListener('pointermove',e=>{if(e.pointerId==kp)kolla(e)});for(const o of['pointerup','pointercancel'])kol.addEventListener(o,()=>{kp=null;kv=[0,0];top.style.transform=''});
  const YON={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]},tusOf=e=>e.key.length==1?e.key.toLowerCase():e.key;
  addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;const k=tusOf(e);if(k=='Escape'&&kapatilir){kartKapat();return}if(YON[k]&&!acikKart){e.preventDefault();tus.add(k)}});addEventListener('keyup',e=>tus.delete(tusOf(e)));addEventListener('blur',()=>tus.clear());
  let kolYolda=false,sonKol=0;const kolSur=()=>{let[x,y]=kv;for(const k of tus){x+=YON[k][0];y+=YON[k][1]}const u=Math.hypot(x,y);if(u<.25||acikKart){if(kolYolda){kolYolda=false;ben.hedef=null;yolla()}return}
    if(ben.is[0]==IS.HALAY||ben.is[0]==IS.KEDI)ET.birak();kalk(ben);sonra=null;const c=Math.cos(K.yaw),s=Math.sin(K.yaw),wx=(x*c+y*s)/u,wz=(-x*s+y*c)/u;ben.hedef=[ben.x+wx*.5,ben.z+wz*.5];if(!kolYolda||performance.now()-sonKol>900){kolYolda=true;sonKol=performance.now();yolla([ben.x+wx*1.1,ben.z+wz*1.1])}
    // yürürken kamera yavaşça arkaya döner
    if(pov)K.yaw-=x/Math.max(1,u)*.03;else if(kv[0]||kv[1]||tus.size)K.yaw+=kis(aci(Math.atan2(-wx,-wz)-K.yaw),-1,1)*(Math.abs(y)<.3?.012:.006)};

  // ── Ses ──
  let ac=null,ana=null,kis_=null,vr=null,kay=null,duz=0,istek=0;const BUF=new Map();
  const ses=()=>{try{if(!ac){try{navigator.audioSession&&(navigator.audioSession.type='playback')}catch{}ac=new(window.AudioContext||window.webkitAudioContext)();ana=ac.createAnalyser();ana.fftSize=512;vr=new Uint8Array(512);kis_=ac.createGain();ana.connect(kis_);kis_.connect(ac.destination)}kis_.gain.value=sessiz||!sahip()?0:1;if(ac.state!='running')ac.resume()}catch{}};
  const sustur=()=>{istek++;if(kay){kay.onended=null;try{kay.stop()}catch{}kay=null}const k=KISI.get(calan);calan=null;if(k)k.cal=-1};
  const caldir=async(uid,n,sb)=>{const k=KISI.get(uid);if(calan==uid||ESER[n]?.[1])sustur();if(!k)return;k.cal=ESER[n]?n:-1;if(!ESER[n]?.[1]||ET.halayVar())return; // halay çalarken saz yalnız görünür
    tvSus();calan=uid;const i=++istek;ses();try{let b=BUF.get(n);if(!b){const h=await(await fetch(new URL('konser/'+ESER[n][1]+'.m4a',import.meta.url))).arrayBuffer();b=await new Promise((o,x)=>ac.decodeAudioData(h,o,x));BUF.clear();BUF.set(n,b)}if(i!=istek)return;kay=ac.createBufferSource();kay.buffer=b;kay.connect(ana);kay.onended=()=>{if(uid==BEN)cal(-1);else sustur()};
      // başladığı an ortak saatle bildirilir: aynı odadaki bütün cihazlar aynı yerden çalar
      if(uid==BEN){sazB=Math.round(S16())%16384;kay.start(0)}else{let g=sb==null?0:((S16()-sb)%16384+16384)%16384/16;if(g>1020)g=0;if(g>=b.duration){sustur();return}kay.start(0,g)}}catch(e){console.error(e);if(i==istek){sustur();if(uid==BEN)soyle(t('Ses açılamadı.'))}}};
  // Ötekilere haber, ses burada başlayınca gider (kayıt inerken beklenir); arada başka esere basılırsa yalnız sonuncusu
  let calS=0;const cal=n=>{const i=++calS,d=()=>{if(i!=calS)return;D.c=ben.cal;D.cn++;yolla();ciz()};if(n<0){if(calan==BEN)sustur();ben.cal=-1;d()}else{const s=caldir(BEN,n);ben.cal=n;ciz();s.then(d)}};

  // ── Kendi durumunu yollama: en sık 0,45 saniyede bir, en geç 45 saniyede bir ──
  const D={s:-1,sn:0,c:-1,cn:0};let evim=null,sonY=0,ys=0,bekY=null;
  const yolla=h=>{if(!evim)return;kirli=false;const q=h||ben.hedef||[ben.x,ben.z];bekY={x:yerYaz(q[0],pX()),z:yerYaz(q[1],pZ()),y:yonYaz(aci(ben.yon??ben.y),pY()),h:ben.el,k:Math.min(19,ben.yer),s:D.s,sn:pSn()+D.sn%16,c:D.c,cn:pCn()+D.cn%16,...agYaz(),...OK?.yaz()};if(ys)return;ys=setTimeout(()=>{ys=0;if(evim&&bekY){bag.yer(evim,bekY);sonY=performance.now();bekY=null}},Math.max(0,450-(performance.now()-sonY)))};
  setInterval(()=>{if(evim&&!document.hidden&&performance.now()-sonY>(kirli||OM.ag()&&!OM.sirada()||OK?.acik()?9000:45000))yolla()},5000);
  const hazirSoz=n=>{goster(ben,n);D.s=n;D.sn++;yolla()};

  // ── Ev: içeridekiler ──
  // Sunucu yeni düzen alanlarını henüz tanımıyorsa onlar bu cihazda durur
  const EK='bg_ev_ek_'+BEN,evD=d=>{let e={};try{e=JSON.parse(localStorage.getItem(EK))||{}}catch{}const s={...e,...d};for(const k in e)if(!s[k])s[k]=e[k];return s}; // EK: sunucunun henüz tanımadığı seçimler (bilmediği değeri 0 yapar)
  let E=null,birakL=[],GD=null,liste=null;const ilkler=new Map();
  const it_halay=k=>k.is[0]==IS.HALAY;
  const uzakKisi=(uid,h)=>{const k=KISI.get(uid);if(!k||!h||uid==BEN)return;let v=h;const[yy,py]=yonOku(h.y);v={...h,y:yy,sn:h.sn%16,cn:h.cn%16};
    if(!masada(h.k)){const[X,px]=yerOku(h.x),[Z,pz]=yerOku(h.z),[im,mv,ates,tur,asama,n,testi,sb,ek]=coz(px,BX);if(im!=IMZA)return; // eski sayfa: yenileyene dek kapıda durur
      const okeyde=h.k>=17&&YER[h.k+(h.k==19?ek:0)]?.yer=='okey';v.x=X;v.z=Z;if(h.k==19)v.k=19+ek;if(okeyde)OK?.oku(uid,px,pz);else{const a=Math.floor(h.sn/16),b=Math.floor(h.cn/16);v.sb=sb+Math.floor(b/1024)*512;al('mangal',mv,{ates,tur,asama,n,testi,p:[a%32,Math.floor(a/32)%32,Math.floor(a/1024)%32,b%32,Math.floor(b/32)%32]})}
      const[yv,kap,mask,kim,it_,iv]=coz(pz,BZ);if(!okeyde){al('yuzuk',yv,{kap,mask,kim});ET.isle(k,it_,iv)}else ET.isle(k,0,0)}else ET.isle(k,0,0);
    const[cv,cd,cn,ay,hv,ht,hb]=coz(py,BY);cigAl(cv,cd,cn);al('halay',hv,{t:ht,b:hb});
    const e=ilkler.get(uid);ilkler.set(uid,v);const yeni=!e;
    k.ky=v.k;k.oy=agOku(h);k.el=v.h;if(v.h==1)sazli(k);k.gy=v.y;if(HAREKET.indexOf(k.hr?.h)!=AYRAN)k.ay=ay;
    if(v.k>=0&&YER[v.k]){const y=YER[v.k];if(k.yer!=v.k){if(yeni||Math.hypot(k.x-y.x,k.z-y.z)<.7)oturt(k,v.k);else{kalk(k);k.hedef=it(...onu(y));k.varinca=v.k}}}
    else if(it_halay(k)){k.varinca=null;k.yer=-1}else{kalk(k);k.varinca=null;if(yeni){[k.x,k.z]=it(v.x,v.z);k.y=k.yon=v.y}else k.hedef=it(v.x,v.z)}
    if(e&&v.sn!=e.sn)goster(k,v.s);if(e?v.cn!=e.cn:v.c>=0)caldir(uid,v.c,v.sb)};
  const ILKD={duvar:0,hali:0,vakit:0,sazlar:2,ocak:1,isik:0,guc:0,zemin:0,perde:0,tablo:0,cicek:0,tv:0,saz:0,muzik:0,hediye:0};
  const evOku=o=>{if(!evim)return;if(!o||!o.acik||!(o.uyeler||[]).includes(BEN)){const sahip=evim==BEN;evBirak();soyle(sahip?t('Köy odan kapandı.'):t('Oda sahibi odayı kapattı ya da odadan çıktın.'),5);giris();return}
    const ilk=!E;E=o;if(o.duzen)duzenle(evim==BEN?evD(o.duzen):{...ILKD,...o.duzen});
    for(const u of o.uyeler)if(!KISI.has(u)){const b=o.kisi[u]||{};const k=kisiEkle(u,b.ad||t('Misafir'),b.avatar);if(!ilk)soyle(t('{ad} odaya geldi').replace('{ad}',k.ad));const v=ilkler.get(u);if(v){ilkler.delete(u);uzakKisi(u,v)}}
    for(const[u,k]of KISI)if(u!=BEN&&!k.cirak&&!o.uyeler.includes(u)){soyle(t('{ad} odadan ayrıldı').replace('{ad}',k.ad));kisiSil(u);ilkler.delete(u)}ciz()};
  const evBirak=()=>{icerde=false;for(const f of birakL)f();birakL=[];evim=null;E=null;ilkler.clear();for(const u of[...KISI.keys()])if(u!=BEN)kisiSil(u);if(ben.cal>=0||calan)sustur();ciz()};
  const eveGir=async(islem,ev)=>{const r=await bag.iste(islem,ev?{ev}:{});evBirak();if(r.ev!=BEN){fonN=0;durumSil()}icerde=true;evim=r.ev;[ben.x,ben.z]=[KAPI.x,KAPI.z];ben.x=.3;ben.hedef=null;ben.yer=-1;ben.y=ben.yon=Math.PI;K.yaw=.3;git(.2,2.6);yolla();
    birakL=[bag.dinle('ev',r.ev,evOku),bag.dinle('kisiler',r.ev,v=>{if(v&&v.uid&&v.uid!=BEN){if(KISI.has(v.uid))uzakKisi(v.uid,v.v);else ilkler.set(v.uid,v.v)}}),bag.dinle('yazi',r.ev,v=>{const k=v&&KISI.get(v.uid);if(k&&v.uid!=BEN)balon(k,sansur(v.metin),kis(3+v.metin.length*.06,4,10))})]};
  const evden=()=>{if(evim){const e=evim;evBirak();bag.iste('cik',{ev:e}).catch(()=>{});if(e!=BEN)durumSil();if(e!=BEN&&liste)duzenle(evD(liste.duzen));giris()}else haberci('kapat')};

  // ── Kartlar ──
  let acikKart=null,kapatilir=false;const kartKapat=()=>{oyunYenile=null;acikKart?.remove();acikKart=null;kapatilir=false;ciz()};
  const kart=(baslikM,L,{kapat=true}={})=>{kartKapat();const p=yap('div','perde'),k=yap('div','kart');k.setAttribute('role','dialog');k.append(yap('h1',null,baslikM),...L.filter(Boolean));if(kapat){kapatilir=true;k.append(dug(t('Kapat'),kartKapat));p.onclick=e=>{if(e.target==p)kartKapat()}}p.append(k);kok.append(p);acikKart=p;alt.replaceChildren();kol.hidden=true;return k};
  const satir=(ad,alti,...b)=>{const s=yap('div','satir'),x=yap('span');x.append(yap('b',null,ad));if(alti)x.append(yap('small',null,alti));s.append(x,...b);return s};
  const mesgul=async(b,f)=>{if(b.disabled)return;b.disabled=true;try{await f()}catch(e){hataYaz(e)}finally{b.disabled=false}};
  const yenile=async()=>{if(!bag)return null;liste=await bag.iste('liste');if(!evim&&liste.duzen)duzenle(evD(liste.duzen));return liste};

  const giris=async()=>{icerde=false;fonSur();const gold=!!(liste?.gold??UY.gold),dv=liste?.davetler||[];
    const gelen=dv.length?[yap('h2',null,t('Seni çağıranlar')),...dv.map(d=>{const g=dug(t('Gir'),()=>mesgul(g,async()=>{await eveGir('gir',d.ev);kartKapat()}),'ana');g.disabled=!d.acik;const m=dug(t('Diğer'),()=>davetKarti(d));return satir(t('{ad} köy odasında seni bekliyor').replace('{ad}',d.ad),d.acik?t('Şu an odada'):t('Şu an odada değil'),m,g)})]:[];
    const a=dug(t('Odama gir'),()=>mesgul(a,async()=>{ses();if(bag&&gold)await eveGir('ac');icerde=true;fonSur();kartKapat();if(!evim)git(.2,2.6);if(!evim)soyle(t('Yürümek için yere, oturmak için koltuğa ya da mindere dokun. Bakmak için sürükle.'),5)}),'ana');
    kart(t('Köy odan'),[yap('p',null,gold?t('Odanda gez, sazını çal, çayını iç. Arkadaşlarını da çağırabilirsin.'):t('Odanda gez, sazını çal, çayını iç. Arkadaşlarını çağırmak Gold ve Premium üyelerde.')),...gelen,a,!gold&&!UY.play&&UY.uyg?dug(t('Paketlere göz at'),()=>haberci('paket')):null,bag?dug(t('Listeyi yenile'),e=>mesgul(e.currentTarget,async()=>{await yenile();giris()})):null,dug(t('Uygulamaya dön'),()=>haberci('kapat'))],{kapat:false})};
  const davetKarti=d=>kart(d.ad,[dug(t('Daveti geri çevir'),e=>mesgul(e.currentTarget,async()=>{await bag.iste('red',{ev:d.ev});await yenile();giris()})),dug(t('Engelle'),e=>mesgul(e.currentTarget,async()=>{await bag.iste('engelle',{kim:d.ev});await yenile();giris()})),dug(t('Geri'),giris)],{kapat:false});

  const kisiKarti=k=>{const s=evim==BEN;kart(k.ad,[s?dug(t('Odadan çıkar'),e=>mesgul(e.currentTarget,async()=>{await bag.iste('cikar',{kim:k.uid});kartKapat()})):null,
    dug(t('Engelle'),()=>kart(t('{ad} engellensin mi?').replace('{ad}',k.ad),[yap('p',null,s?t('Evinden çıkar, bir daha çağrılamaz ve seni çağıramaz.'):t('Sen bu odadan çıkarsın. Bu kişi seni bir daha çağıramaz.')),dug(t('Engelle'),e=>mesgul(e.currentTarget,async()=>{const r=await bag.iste('engelle',{ev:evim,kim:k.uid});kartKapat();if(r.ciktin){evBirak();await yenile().catch(()=>{});giris()}}),'ana')])),
    dug(t('Bildir'),()=>{const i=yap('input');i.maxLength=300;i.placeholder=t('Ne oldu? (isteğe bağlı)');kart(t('{ad} bildirilsin mi?').replace('{ad}',k.ad),[yap('p',null,t('Burak Hoca inceler. Evdeki son yazılar da gider. Bu kişiye haber verilmez.')),i,dug(t('Bildir'),e=>mesgul(e.currentTarget,async()=>{await bag.iste('bildir',{ev:evim,kim:k.uid,not:i.value});kartKapat();soyle(t('Bildirimin ulaştı. Teşekkürler.'))}),'ana')])})])};

  const davetEkrani=async()=>{let L=liste;try{L=await yenile()}catch(e){hataYaz(e)}if(!L)return;const f=yap('form','yz'),i=yap('input');i.type='email';i.placeholder=t('Arkadaşının e-postası');i.autocomplete='off';const g=yap('button','ana',t('Çağır'));f.append(i,g);
    const gonder=(b,d)=>mesgul(b,async()=>{await bag.iste('davet',d);soyle(t('Davet gönderildi.'));davetEkrani()});f.onsubmit=e=>{e.preventDefault();if(i.value.trim())gonder(g,{email:i.value.trim()})};
    kart(t('Arkadaşını çağır'),[yap('p',null,t('Davet 24 saat geçerli. Odada sen dahil en çok beş kişi olur; sen çıkınca oda kapanır.')),f,
      ...(L.dostlar.length?[yap('h2',null,t('Çağırdıkların')),...L.dostlar.map(d=>{const c=dug(d.davetli?t('Yeniden çağır'):t('Çağır'),()=>gonder(c,{k:d.k})),s=dug(t('Kaldır'),()=>mesgul(s,async()=>{await bag.iste('davetSil',{k:d.k});davetEkrani()}));return satir(d.ad,d.davetli?t('Davetli'):'',s,c)})]:[]),
      ...(L.arkadas.length?[yap('h2',null,t('Mesajlaştıkların')),...L.arkadas.map(d=>{const c=dug(t('Çağır'),()=>gonder(c,{sid:d.sid}));return satir(d.ad,'',c)})]:[]),
      ...(L.engelli.length?[yap('h2',null,t('Engellediklerin')),...L.engelli.map(d=>{const c=dug(t('Engeli kaldır'),()=>mesgul(c,async()=>{await bag.iste('engelKaldir',{kim:d.uid});davetEkrani()}));return satir(d.ad,'',c)})]:[])])};

  const duzenSimdi=()=>({...ILKD,...evD(E?.duzen||GD||liste?.duzen||{})});
  const duzenYaz=async d=>{const r=await bag.iste('duzen',{duzen:d});try{localStorage.setItem(EK,JSON.stringify(Object.fromEntries(Object.entries(d).filter(([k,v])=>r.duzen[k]!==v))))}catch{}if(liste)liste.duzen=r.duzen};
  // Müzik düğmesi: hemen uygulanır, üyeliği varsa kaydedilir ve misafirler de duyar
  const muzikDegis=()=>{const d={...duzenSimdi(),muzik:fonN?0:1};GD=d;duzenle(d);if(bag&&(liste?.gold??UY.gold))duzenYaz(d).catch(hataYaz)};
  const duzenEkrani=()=>{const gold=!!(liste?.gold??UY.gold),d=duzenSimdi();const L=[];
    // üyede her seçim kendiliğinden kaydolur: "Kaydet"e basılmasa da misafirler aynı evi görür
    let yz=0;const yakinda=()=>{if(!bag||!gold)return;GD={...d};clearTimeout(yz);yz=setTimeout(()=>duzenYaz({...d}).catch(hataYaz),700)};
    const bol=(ad,k,o,renk,sira)=>{const s=yap('div','sec');(sira||o.map((_,i)=>i)).forEach(i=>{const x=o[i];const b=dug(renk?'':String(x),()=>{d[k]=i;duzenle(d);yakinda();for(const q of s.children)q.setAttribute('aria-pressed',q==b)},renk?'renk':'');if(renk){b.style.background=x[1];b.setAttribute('aria-label',t(x[0]))}b.setAttribute('aria-pressed',d[k]==i);s.append(b)});L.push(yap('h2',null,ad),s)};
    const ad=x=>x.map(q=>t(q));bol(t('Işık rengi'),'isik',DUZEN.isik,1);bol(t('Işık gücü'),'guc',ad(DUZEN.guc));bol(t('Duvar'),'duvar',DUZEN.duvar,1);bol(t('Perde·kumaş').split('·')[0],'perde',DUZEN.perde,1);bol(t('Döşeme'),'zemin',DUZEN.zemin.map(([a,b],i)=>[a,i?b:'#6b3d22']),1);bol(t('Kilim'),'hali',DUZEN.hali,1);bol(t('Pencereden'),'vakit',DUZEN.vakit.map(x=>t(x)));bol(t('Duvardaki saz'),'sazlar',DUZEN.sazlar);bol(t('Sazının ağacı'),'saz',ad(DUZEN.saz));bol(t('Tablolar'),'tablo',ad(DUZEN.tablo),0,[4,0,1,2,3]);bol(t('Çiçekler'),'cicek',ad(DUZEN.cicek));bol(t('Televizyon'),'tv',ad(DUZEN.tv));bol(t('Ocak'),'ocak',ad(DUZEN.ocak));bol(t('Oda müziği'),'muzik',ad(['Kapalı','Açık']));
    const kd=dug(t('Kaydet'),()=>{GD={...d};if(!bag||!gold){kartKapat();soyle(t('Düzenin kalıcı olması Gold ve Premium üyelerde.'));return}clearTimeout(yz);mesgul(kd,async()=>{await duzenYaz(d);kartKapat()})},'ana');L.push(kd);const q=kart(t('Odanı düzenle'),L);q.style.maxHeight='52vh';q.parentNode.style.background='none'};

  // ── Televizyon ve oyun kartları ──
  const tvKarti=()=>{if(!O.tvVar())return;const s=yap('div','sec'),isaret=()=>{for(const b of s.children)b.setAttribute('aria-pressed',+b.dataset.n==TV.kanal())};[...KANAL,''].forEach((m,i)=>{const n=i<KANAL.length?i:-1,b=dug(n<0?t('Kapalı·tv').split('·')[0]:(i+1)+' · '+t(m),()=>{TV.sec(n);if(n!=1)tvSus();isaret()});b.dataset.n=n;s.append(b)});
    const q=kart(t('Televizyon'),[s,dug(t('Orkestrayı dinle'),()=>{ses();TV.sec(1);isaret();tvSes()},'ana')]);isaret();q.parentNode.style.background='none';bakis=-Math.PI/2+.25};
  const tvSus=()=>{tvS?.pause();tvS=null},tvSes=()=>{if(ben.cal>=0)cal(-1);tvSus();tvS=new Audio(new URL('konser/divan-ayagi.m4a',import.meta.url));tvS.volume=.6;tvS.muted=sessiz;tvS.onended=()=>{tvS=null};tvS.play().catch(()=>{tvSus();soyle(t('Ses açılamadı.'))})};
  // ── Oyun masaları ──
  // Tabureye oturunca oyun başlar: karşıda misafir varsa onunla, yoksa Çırak'la. Sıra bizdeyken tavlada pencere açılır, damada tahtaya tepeden
  // bakılır ve taşa dokunulur; sıra karşıdayken kendi gözümüzden bakarız, hamle masadaki tahtada görünür.
  let aci2={biz:'kus',karsi:'goz'};try{aci2={...aci2,...JSON.parse(localStorage.getItem('bg_ev_aci')||'{}')}}catch{}
  // Hangi açıdan bakılacağı: sıra bizdeyken ve karşıdayken ayrı ayrı seçilir, hatırlanır; damada iki açıdan da oynanır
  const kim2=()=>OM.sirada()||OM.oyun()?.bitti?'biz':'karsi',aciDegis=()=>{const k=kim2();aci2[k]=aci2[k]=='kus'?'goz':'kus';try{localStorage.setItem('bg_ev_aci',JSON.stringify(aci2))}catch{}};
  let oyunda='',gorus='',gorusK='',pencere=false,iki2=false,zarN=0,agNo=0,agR=null,oyunIm='';
  const masada=i=>i>=0&&!!MASALAR[YER[i]?.yer],rakipOf=()=>{if(evim&&masada(ben.yer))for(const k of KISI.values())if(k!==ben&&masada(k.ky)&&YER[k.ky].yer==YER[ben.yer].yer&&k.ky!=ben.yer)return k;return null};
  const oyunAc=tur=>yakinaOtur(tur), oyunYeni=()=>{if(rakipOf())agBaslat();else OM.ac(oyunda,iki2);pencere=false};
  const karsi=()=>YER.findIndex((y,i)=>y.yer==YER[ben.yer].yer&&i!=ben.yer);
  // taşı götüren el kimin
  const tasEli=k=>{const ma=YER[k.yer].yer;if(oyunda!=ma){const z=IZ[ma],h=z?.g?TAH[ma].el():null;return h&&h.w==(k.ky==z.a?0:1)?h:null}if(!oyunda||YER[k.yer].yer!=oyunda)return null;const h=TAH[oyunda].el();if(!h)return null;const a=OM.ag(),b=a?a.s:0;return(k===ben)==(h.w==b||iki2&&!a)?h:null};
  const CIRAK={c:'e',bas:'kasketduz',sac:'kisa',biyik:'ince',ust:'yelek',k1:'#5b3a24',altg:'kot',ayak:'cizme'};
  const oyunKarti=()=>{const d=yap('p'),z=dug(t('Zar at'),()=>OM.zar(),'ana'),c=OM.c;d.setAttribute('role','status');c.className='tahta';c.onclick=e=>{const r=kut(c),[cx,cy]=nok(e);OM.dokun((cx-r.x)/r.w*c.width,(cy-r.y)/r.h*c.height)};
    const yaz=()=>{d.textContent=OM.de();z.disabled=!OM.zarVar()};kart(t('Tavla'),[d,c,z]).classList.add('oyun');oyunYenile=yaz;yaz()};
  OM.hazirsa(()=>gorusK=='karsi'&&gorus==aci2.karsi&&gT>=1&&!tahtaEski&&!TAH[oyunda].mesgul());
  const oyunBitir=()=>{if(oyunYenile)kartKapat();const h=TAH[oyunda];OM.dur();h.kur(basla(oyunda),{hemen:true});h.isaret();h.at(null);h.don(false);oyunda=gorus='';iki2=false;agNo=0;agR=null;kisiSil('cirak');durum.hidden=true;ciz()};
  const oyunSur=dt=>{for(const k in TAH)TAH[k].kare(dt);
    if(!masada(ben.yer)){if(oyunda)oyunBitir();return}const tur=YER[ben.yer].yer;if(oyunda&&oyunda!=tur)oyunBitir();
    if(!oyunda){oyunda=tur;gorus='';pencere=false;zarN=0;if(!rakipOf())OM.ac(tur,false)}
    agSur();const h=TAH[tur],G=OM.oyun();if(!G)return;const ag=OM.ag(),r=rakipOf();
    // Çırak: karşı tabure boşsa gelip oturur
    const ck=KISI.get('cirak');if(!ag&&!iki2&&!r){if(!ck){const k=kisiEkle('cirak',t('Çırak'),CIRAK);k.cirak=true;oturt(k,karsi());k.y=YER[k.yer].y}}else if(ck)kisiSil('cirak');
    if(tahtaEski&&!h.mesgul()){tahtaEski=false;h.don(!ag&&ben.yer>karsi());const yeni=!G.n&&!(G.adet||[]).length&&!G.iz?.length;h.kur(OM.taslar(),{kim:G.kim,yol:OM.yol(),hemen:yeni});if(G.atilan&&(G.zn||0)!=zarN){zarN=G.zn||0;h.at(G.atilan,G.sira)}else if(G.atilan&&!G.zn)h.at(null)}
    const bos=!h.mesgul()&&!tahtaEski&&ben.otur>.97,bizde=OM.sirada()||!!G.bitti;h.isaret(bos?OM.isaret():{});
    if(bos||gorus)gorus=!bos&&kim2()!=gorusK?gorus:bizde&&tur=='tavla'?'kus':aci2[kim2()];if(bos)gorusK=kim2();
    if(tur=='tavla'){if(!bizde){pencere=false;if(oyunYenile)kartKapat()}else if(bos&&!pencere&&!acikKart){pencere=true;oyunKarti()}}
    durum.hidden=!!acikKart||gorus=='';const de=bos?OM.de():durum.textContent;if(durum.textContent!=de)durum.textContent=de;
    const im=[gorus,kim2(),r?.uid,iki2,pencere&&!acikKart&&bizde].join();if(im!=oyunIm){oyunIm=im;ciz()}};

  // ── Başkalarının oyunu: iki misafirin hamleleri odadaki herkesin tahtasında görünür, yancı sandalyesinden de tepeden izlenir ──
  // Hamleler oynayanların belgelerinden gelir ve burada yeniden oynanır. Oyunun ortasında gelen, yeni oyuna dek tahtayı ilk hâliyle görür
  const IZ={};let izGorus=false;const izSur=()=>{for(const tur in MASALAR){const h=TAH[tur];if(oyunda==tur)continue;const P=evim?[...KISI.values()].filter(k=>k!==ben&&!k.cirak&&k.ky>=0&&YER[k.ky]?.yer==tur&&k.oy).sort((a,b)=>a.ky-b.ky):[],z=IZ[tur]||(IZ[tur]={om:oyunMasasi(),g:0,zn:0,eski:false});
      const birak=()=>{if(z.g){z.g=0;z.om.dur();h.kur(basla(tur),{hemen:true});h.at(null)}};if(P.length<2){birak();z.yarim=false;continue}
      const g=Math.max(P[0].oy.g,P[1].oy.g);if(g!=z.g&&g!=z.gec){birak();const n=Math.max(...P.map(k=>k.oy.g==g?k.oy.n:0));z.yarim=n>1;if(z.yarim){z.gec=g;continue}z.gec=0;z.g=g;z.a=P[0].ky;z.zn=0;z.om.dinle(()=>{z.eski=true});z.om.ac(tur,false,{s:-1,ad:'',p:0,pn:0,yolla(){}});z.eski=false;h.kur(z.om.taslar(),{hemen:true})}
      if(!z.g)continue;if(!h.mesgul())for(const k of P)if(k.oy.g==g)z.om.al(k.oy);const G=z.om.oyun();
      if(z.eski&&!h.mesgul()){z.eski=false;h.kur(z.om.taslar(),{kim:G.kim,yol:z.om.yol()});if(G.atilan&&(G.zn||0)!=z.zn){z.zn=G.zn||0;h.at(G.atilan,G.sira)}}}
    if(izGorus&&!YANCI[ben.yer])izGorus=false};
  const yanciOtur=()=>yakinaOtur('yanci',()=>{const m=YANCI[ben.yer];if(IZ[m]?.yarim)soyle(t('Oyun başlamış. Tahtayı yeni oyunda görürsün.'),4)});
  // ── Masada karşılıklı oyun (iki telefon) ──
  // Oturanın x ve z'si kullanılmaz (yeri k'dan bellidir); oyun sürerken ikisi oyunu taşır: kural, köprü ve sunucu değişmeden.
  // x = (oyun no, tür, sıra) / 2^28 + 0, z = yük / 2^36; ikisi de ondalık sayıda kayıpsızdır. Oyun yokken x eksi yazılır ki karışmasın.
  const TURLER=['tavla','dama'];
  const agYaz=()=>{if(!masada(ben.yer))return null;const a=OM.ag();return a?{x:(agNo*16384+(TURLER.indexOf(OM.tur())+1)*4096+a.pn)/2**28,z:a.p/2**36}:{x:-1,z:0}};
  const agOku=v=>{if(!masada(v.k)||!(v.x>0))return null;const u=Math.round(v.x*2**28),tur=TURLER[(u>>12&3)-1];return tur==YER[v.k].yer?{g:Math.floor(u/16384),n:u&4095,p:Math.round(v.z*2**36)}:null};
  const agKur=(no,r)=>{agNo=no;agR=r;iki2=false;zarN=0;pencere=false;OM.ac(oyunda,false,{s:ben.yer<r.ky?0:1,ad:r.ad,p:0,pn:0,yolla:()=>yolla()});yolla()};
  const agBaslat=()=>{const r=rakipOf();if(r)agKur(Math.max(agNo,r.oy?.g||0)%65000+1,r)};
  const agSur=()=>{const r=rakipOf(),m=r?.oy;
    if(!r||OM.ag()&&r!==agR){if(OM.ag()){soyle(t('{ad} ile oyun bitti').replace('{ad}',agR.ad));zarN=0;OM.ac(oyunda,false);yolla()}agNo=0;agR=null;return}
    if(m&&!m.n&&m.g>agNo){soyle((OM.ag()?t('{ad} yeni oyun açtı'):t('{ad} karşına oturdu')).replace('{ad}',r.ad));agKur(m.g,r)}else if(!OM.ag()){soyle(t('{ad} karşına oturdu').replace('{ad}',r.ad));agBaslat()}
    if(m&&m.g==agNo)OM.al(m)};

  // ── Alt düğmeler ──
  const insan=()=>[...KISI.values()].filter(k=>!k.cirak).length,yalniz=()=>insan()<2; // tek başına: yazı yalnız kendi balonunda görünür
  let sekme=null;const ac_=k=>()=>{sekme=sekme==k?null:k;ciz()};
  const ciz=()=>{if(acikKart)return;const ms=!!oyunda||!!OK?.acik();kol.hidden=!mobil||ms;kok.classList.toggle('kollu',mobil&&!ms);const yazi=!!(evim&&E?.yazi&&insan()>1),yazB=()=>b(t('Yazı yaz'),()=>{if(!yazi&&!yalniz()){soyle(t('Bu odada şu an yazı kapalı. Söz ve emoji kullanabilirsin.'),4);return}sekme=sekme=='yaz'?null:'yaz';ciz();alt.querySelector('form.yz input')?.focus()},sekme=='yaz');
    baslik.textContent=evim?evim==BEN?t('Köy odan'):t('{ad} · Köy odası').replace('{ad}',E?.ad||''):t('Köy odan');cikD.textContent=evim?t('Odadan çık'):t('Çık');
    const L=[],s=yap('div','sira'),b=(m,f,on,c)=>{const q=dug(m,f,c);if(on!=null)q.setAttribute('aria-pressed',!!on);s.append(q);return q};
    if(sekme&&sekme!='yaz'){const q=yap('div','sira');if(sekme=='soz')SOZ.forEach((m,i)=>q.append(dug(t(m),()=>hazirSoz(i))));else if(sekme=='otur')(ben.z>BOY?[['Yemek masası','yemek'],['Avlu sediri','sedir'],['Salıncak','salincak']]:[['Koltuk','koltuk'],['Minder','minder'],['Ocak başı','ocak'],['Çiğköfte sofrası','sofra'],['Tavla masası','tavla'],['Dama masası','dama'],['Yancı sandalyesi','yanci']]).forEach(([m,y])=>q.append(dug(t(m),()=>{sekme=null;y=='yanci'?yanciOtur():yakinaOtur(y);ciz()})));else if(sekme=='yap'){for(const[a,f]of ET.etkinlikler())q.append(dug(a,()=>{sekme=null;f();ciz()}));if(ben.z<BOY)q.append(dug(t('Yüzük saklama'),()=>{sekme=null;YZ?.basla();ciz()}),dug(t('Okey'),()=>{sekme=null;OK?.otur();ciz()}),dug(t('Çiğköfte yoğur'),()=>{sekme=null;cigYogur();ciz()}),dug(t('Tavla'),()=>{sekme=null;oyunAc('tavla')}),dug(t('Dama'),()=>{sekme=null;oyunAc('dama')}));if(!evim||evim==BEN){const x=dug(t('Oda müziği'),()=>{muzikDegis();ciz()});x.setAttribute('aria-pressed',!!fonN);q.prepend(x)}if(O.tvVar())q.append(dug(t('Televizyon'),()=>{sekme=null;tvKarti()}))}else if(sekme=='emoji')EMOJI.forEach((m,i)=>q.append(dug(m,()=>hazirSoz(EMO0+i),'emj')));else HAREKET.slice(0,YE).forEach((m,i)=>q.append(dug(t(m[0]),()=>hazirSoz(HAR0+i))));L.push(q)}
    if(sekme=='yaz'&&(yazi||yalniz())){const f=yap('form','yz'),i=yap('input');i.maxLength=200;i.placeholder=t('Bir şey yaz');i.autocomplete='off';i.enterKeyHint='send';const g=yap('button','ana',t('Gönder'));f.append(i,g);const eski=alt.querySelector('form.yz input');if(eski){i.value=eski.value;if(document.activeElement==eski)setTimeout(()=>i.focus())}f.onsubmit=e=>{e.preventDefault();const m=sansur(i.value.trim());if(!m)return;i.value='';balon(ben,m,kis(3+m.length*.06,4,10));if(!yazi)return;bag.iste('yaz',{ev:evim,metin:m}).catch(x=>{i.value=i.value||m;hataYaz(x)})};L.push(f)}
    if(ben.yer>=0&&sofrada(ben)){const q=yap('div','sira'),is=n=>()=>{if(HAREKET.indexOf(ben.hr?.h)>=YE)return;if(ben.el)elim(ben.el);ses();hazirSoz(HAR0+n)};
      if(ben.el==3)q.append(dug(t('Yoğurmayı bırak'),()=>elim(3)));else if(cigD==1)q.append(dug(t('Sofraya al'),is(AL),'ana'));else if(cigD==2&&cigN)q.append(dug(t('Çiğköfte ye'),is(YE),'ana'));else q.append(dug(cigU>0&&!cigD?t('Yoğurmaya devam et'):t('Çiğköfte yoğur'),cigYogur,'ana'));if(ben.el!=3)q.append(dug(t('Ayran iç')+(ben.ay?` · ${ben.ay}/5`:''),is(AYRAN)));L.push(q)}
    {const q=yap('div','sira');for(const[m,f,c]of[...(YZ?.satir()||[]),...ET.satir()])q.append(dug(m,f,c?'ana':''));if(ben.el==2&&ben.cayN==10)q.append(dug(t('Çayı tazele'),cayTazele,'ana'));if(q.children.length)L.push(q)}
    if(ben.el==1){const q=yap('div','sira');[3,0,1,2].forEach(i=>{const[m]=ESER[i],x=dug(t(m),()=>{ses();cal(ben.cal==i?-1:i)});x.setAttribute('aria-pressed',ben.cal==i);q.append(x)});L.push(q)}
    if(YANCI[ben.yer])b(izGorus?t('Önüme bak'):t('Kuşbakışı'),()=>{izGorus=!izGorus;ciz()},izGorus);
    if(OK?.acik()){if(sekme&&!/soz|emoji|yaz|hareket/.test(sekme)){sekme=null;ciz();return}for(const[m,f,c]of OK.satir()||[])s.append(dug(m,f,c?'ana':''));b(pov?t('Masadan bak'):t('Gözümden bak'),povDegis);b(t('Kalk'),()=>{kalk(ben);yolla()});yazB();b(t('Söz'),ac_('soz'),sekme=='soz');b(t('Emoji'),ac_('emoji'),sekme=='emoji');b(t('Hareket'),ac_('hareket'),sekme=='hareket');if(evim==BEN)s.append(dug(t('Çağır'),davetEkrani));const q=L.filter(x=>x.tagName=='FORM'||sekme);alt.replaceChildren(...(sekme?[q[0]].filter(Boolean):[]),s);OK.ist();return}
    if(oyunda){if(oyunda=='tavla'&&(OM.sirada()||OM.oyun()?.bitti))s.append(dug(t('Oyuna dön'),oyunKarti,'ana'));if(oyunda=='dama'||!OM.sirada())s.append(dug(gorus=='kus'?t('Önüme bak'):t('Kuşbakışı'),aciDegis,oyunda=='dama'&&OM.sirada()?'ana':''));b(t('Kalk'),()=>{kalk(ben);yolla()});b(t('Yeni oyun'),oyunYeni);if(!rakipOf())b(iki2?t('Çırakla oyna'):t('İki kişi oyna'),()=>{iki2=!iki2;oyunYeni()});yazB();b(t('Söz'),ac_('soz'),sekme=='soz');b(t('Emoji'),ac_('emoji'),sekme=='emoji');b(t('Hareket'),ac_('hareket'),sekme=='hareket');if(evim==BEN)s.append(dug(t('Çağır'),davetEkrani));L.push(s);alt.replaceChildren(...L);return}
    if(ben.yer>=0)b(t('Kalk'),()=>{kalk(ben);yolla()});else b(t('Otur'),ac_('otur'),sekme=='otur');b(ben.z<BOY?t('Avluya çık'):t('Odaya gir'),()=>{ses();sekme=null;ben.z<BOY?git(KAPIX-.6,BOY+2.2):git(KAPIX-.4,BOY-1.6)});b(pov?t('Dışarıdan bak'):t('Gözümden bak'),povDegis,pov);if(ben.cal<0)b(t('Oturup çal'),oturCal);b(t('Etkinlik'),ac_('yap'),sekme=='yap');yazB();b(t('Söz'),ac_('soz'),sekme=='soz');b(t('Emoji'),ac_('emoji'),sekme=='emoji');b(t('Hareket'),ac_('hareket'),sekme=='hareket');b(ben.el==1?t('Sazı bırak'):t('Saz al'),()=>{ses();sazAl()});b(ben.el==2?t('Bardağı bırak'):t('Çay al'),cayAl);
    if(evim==BEN)s.prepend(dug(t('Çağır'),davetEkrani,'ana'));if(!evim||evim==BEN)b(t('Odayı düzenle'),duzenEkrani);L.push(s);// yatay ekranda yer az: üstteki satırlar tek satırda birleşir
    const U=L.slice(0,-1).filter(q=>q.classList.contains('sira'));for(const q of U.slice(1)){U[0].append(...q.children);L.splice(L.indexOf(q),1)}
    const kay=alt.querySelector('.sira:last-child')?.scrollLeft||0;alt.replaceChildren(...L);s.scrollLeft=kay};

  // ── Döngü: telefon yetişiyorsa 60 kare, yoksa 30; zorlanırsa piksel düşer ──
  // 60 denenir; iki saniyede karelerin onda birinden çoğu takılırsa 30'a dönülür, bir süre sonra (her seferinde daha geç) yeniden denenir. Hızlar kare sayısına değil süreye bağlıdır
  let arl=30,hzN=0,hzK=0,hzB=0,hzS=20;const hizla=ms=>{if(UY.kare)return;if(!hzB)hzB=ms+4000;if(arl==30){if(ms>hzB){arl=12;hzN=hzK=0}return}if(++hzN>10&&ms-son>28)hzK++;if(hzN==120){if(hzK>11){arl=30;hzB=ms+hzS*1000;hzS=Math.min(600,hzS*3)}hzN=9;hzK=0}};
  // Kameranın görmediği kişi çizilmez (gölge yenilenirken hariç)
  const hacim=new T.Frustum(),hacM=new T.Matrix4(),hacK=new T.Sphere(new T.Vector3(),1.9),gizleUzak=()=>{if(R.shadowMap.needsUpdate)return;cam.updateMatrixWorld();hacim.setFromProjectionMatrix(hacM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));for(const k of KISI.values())if(k.b){hacK.center.copy(k.g.position);hacK.center.y+=.95;if(!hacim.intersectsSphere(hacK))k.b.av.visible=false}};
  let son=0,kareS=0,topS=0,bolge=true;const kare=ms=>{if(bolge!=ben.z<BOY){bolge=ben.z<BOY;if(!acikKart)ciz()}requestAnimationFrame(kare);if(document.hidden||ms-son<(UY.kare||arl)){if(document.hidden)hzN=0;return}hizla(ms);fonSur();const dt=Math.min(.1,(ms-son)/1000);son=ms;KARE.k=dt*30;const sn=ms/1000;
    kolSur();for(const k of KISI.values()){adimla(k,dt);if(k!==ben&&k.varinca!=null&&!k.hedef){oturt(k,k.varinca);k.varinca=null}}
    let s=0;if(ana&&calan){ana.getByteTimeDomainData(vr);for(const v of vr){const d=(v-128)/128;s+=d*d}s=Math.min(1,Math.sqrt(s/vr.length)*5)}duz+=(s-duz)*yak(.25);
    // çiğköfte: yoğuranlardan ilki (uid sırası) süreyi tutar, dört saniyede bir herkese bildirir
    let yg=null,dk=false;for(const k of KISI.values()){if(k.el==3&&sofrada(k)&&(!yg||k.uid<yg.uid))yg=k;if(k.kulp)dk=true}
    if(ben.el==3&&sofrada(ben)&&cigD==2)cigAyar(0);if(yg&&cigD==0){cigU+=dt;if(yg===ben){if(cigU>=SURE){ben.el=0;cigAyar(1);balon(ben,t('Çiğköfte tam kıvamında!'),5)}else if(Math.floor(cigU/4)>cigN)cigAyar(0,Math.floor(cigU/4))}else cigU=Math.min(cigU,cigN*4+7)}
    const hm=O.cig.kare(yg&&cigD<2?[-Math.sin(YER[yg.yer].y),-Math.cos(YER[yg.yer].y)]:null,sn,cigU);if(![...KISI.values()].some(k=>k.suD))O.cig.suAkis(null);if(!dk)O.cig.testiYer(null);for(const k of KISI.values()){k.ham=hm;k.yoglu=k===yg}
    if(O.tvVar()){if(TV.kare(sn))tvYeni();O.tvIsik(TV.kanal()<0?0:2.2+.5*Math.sin(sn*3))}else tvSus();
    ET.sur(dt,sn);YZ?.sur(dt);OK?.sur(dt);oyunSur(dt);izSur();cayAk.visible=false;for(const k of KISI.values())pozla(k,sn);kamera(dt);O.kare(sn,cam,ben.z<BOY,[...KISI.values()].some(k=>Math.hypot(k.x-KAPIX,k.z-BOY)<1.5),dt);if(izi.material.opacity>0)izi.material.opacity=Math.max(0,izi.material.opacity-dt*.9);gizleUzak();R.render(sc,cam);
    if(OK&&!oyunda){const q=acikKart?'':OK.acik()?OK.durumYaz():ben.yer>=0&&sofrada(ben)&&yg&&cigD==0?(cigU<4?t('Su dökülüyor'):cigU<12?t('Salça, isot, baharat ve soğan yoğruluyor'):cigU<ETSN||cigU>ETSN+9?t('Bulgur azar azar katılıyor, yoğruluyor'):t('Çiğ dövülmüş et ekleniyor'))+' · '+Math.max(0,Math.ceil(SURE-cigU)):'';durum.hidden=!q;if(q&&durum.textContent!=q)durum.textContent=q}
    for(const k of KISI.values()){const[x,y,z]=ekranda(k,k.yer>=0?(YER[k.yer].tur=='minder'?1.25:1.5):1.95);const tr=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translateY(-100%)`;if(k.dT!=tr)k.d.style.transform=k.dT=tr;const gr=z<1&&O.gorunurMu(k.z)&&!(oyunda&&gorus=='kus'||(oyunda||pov||OK?.acik()||kamMod=='yuzuk')&&k===ben||izGorus&&gT>.5)?'':'hidden';if(k.dV!=gr)k.d.style.visibility=k.dV=gr}
    topS+=performance.now()-ms;if(++kareS==60){if(topS/60>30&&oran>.8){oran=Math.max(.8,oran*.82);boyutla();R.render(sc,cam)}kareS=topS=0}};
  await ben.hazir;O.sazKur().then(()=>{R.shadowMap.needsUpdate=true}).catch(e=>console.error(e));kamera(1);requestAnimationFrame(kare);
  if(UY.sinama)window.__ev={ET,ORT,degis,ses,yakala:f=>f({YZ,OK}),ben,KISI,K,git,otur,elim,cal,sazAl,cayAl,O,goster,kisiEkle,cam,R,kartKapat,evim:()=>evim,oran:()=>oran,uzakKisi,YER,TV,OM,oyunAc,rakipOf,TAH,iz:()=>IZ,oyunHal:()=>({oyunda,gorus,pencere,kart:!!oyunYenile,durum:durum.textContent}),bak:(y,e)=>{gozY=y;gozE=e},ekran:(tur,X,Y)=>{const v=TAH[tur].g.localToWorld(new T.Vector3((Y/720-.5)*.5,0,-(X/720-.5)*.5)).project(cam);return[(v.x+1)*W/2,(1-v.y)*H/2]},cigYogur,oturCal,yakinaOtur,tvKarti,duzenle,muzikDegis,fon:()=>fon&&{t:fon.currentTime,p:fon.paused},HAREKET,cigSn:n=>{cigU=n;cigN=Math.floor(n/4)},cig:()=>[cigD,cigN,cigV],povDegis,povBak:(y,e)=>{K.yaw=y+Math.PI;povE=e;bakis=null},duzenSimdi,bas:n=>hazirSoz(HAR0+n)};
  haberci('hazir');await yenile().catch(e=>{if(e?.message)hataYaz(e)});
  // Bildirimden gelen: davet eden evdeyse doğrudan girilir
  const d=UY.git&&liste?.davetler?.find(x=>x.ev==UY.git&&x.acik);if(d)try{await eveGir('gir',d.ev);ciz();return}catch(e){hataYaz(e)}giris()}
