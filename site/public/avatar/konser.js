// Avatar konseri (Burak, 30 Aralık 2026: "avatarın konser versin"): avatar sahnede söyler ya da sazını tutar, ağzı sese göre
// oynar, arkasında saz heyeti çalar. Ses: Burak Hoca'nın üç kaydı ya da kişinin kendi ses dosyası. Dosya yalnız cihazda
// açılır, hiçbir yere gönderilmez. Gold ve Premium baştan sona dinler; ötekiler ilk 20 saniyeyi (tattırma).
// Heyet: avatar sisteminin kendi kişileri, sandalyede oturup bağlama çalar, modern sahne kıyafetiyle (Burak, 30 Aralık
// 2026: "3d sandalyede oturan ve saz çalan npc yap, modern giyim"). İskelet poz-beden.js; aynı sahnede, aynı kamerayla.
const ESER=[['Huma Kuşu','huma-kusu','cal'],['Urfa Divan Ayağı','divan-ayagi','cal'],['Hüzzam taksimi','huzzam-taksim','cal']];
const TADIM=20, SINIR=15e6, KAYIT=180, BOYUN=[0,-1.15,-.22];
const HEYET=[ // [yan, sıra (0 arkada, 1 önde), görünüş]
 [-1,0,{c:'e',ust:'kazak',k1:'#1f1f24',altg:'pantolon',altrenk:'#1c1c20',ayak:'klasik',ayakrenk:'#26272d',sac:'geriye',sacrenk:'#2a1c14',sakal:'kirli',gozluk:'dikdortgen',ten:'#e0ac88',sazrenk:'koyu'}],
 [1,0,{c:'k',ust:'gomlek',k1:'#f4f1ea',altg:'pantolon',altrenk:'#1c1c20',ayak:'klasik',ayakrenk:'#26272d',sac:'topuz',sacrenk:'#3a2415',ten:'#f0c4a4',sazrenk:'dogal'}],
 [-1,1,{c:'k',ust:'kazak',k1:'#7a1f2b',altg:'pantolon',altrenk:'#1c1c20',ayak:'bot',ayakrenk:'#26272d',sac:'uzun',sacrenk:'#120d0b',ten:'#d9a27c',sazrenk:'kizil'}],
 [1,1,{c:'e',ust:'gomlek',k1:'#24344f',altg:'kot',altrenk:'#24344f',ayak:'bot',ayakrenk:'#5a3622',sac:'yana',sacrenk:'#120d0b',sakal:'kisa',ten:'#c99070',sazrenk:'dogal'}]];
const TUT={dirsek:[-1.5,-2.42,0],el:[-.5,-2.72,1]}; // saz duruşunda sağ dirsek ve el (avatar birimi)
const CSS=`#konser{position:fixed;inset:0;z-index:20;background:#12090a;color:#fff;overflow:hidden}
#konser .k-sah{position:absolute;inset:0}#konser canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
#konser .k-geri{position:absolute;right:12px;top:calc(var(--ust,0px) + 12px);background:#fff;color:#201a17;font-weight:700;border-radius:22px;min-height:44px;padding:0 16px;font-size:14px}
#konser h2{position:absolute;left:16px;right:150px;top:calc(var(--ust,0px) + 22px);margin:0;font-size:18px;font-weight:800;text-shadow:0 2px 8px #000}.uyg #konser h2{left:72px}.konserde #konser h2{right:16px}
#konser .k-pan{position:absolute;left:0;right:0;bottom:0;max-width:520px;margin:auto;padding:12px 14px calc(14px + env(safe-area-inset-bottom));background:linear-gradient(#0000,#12090acc 18%,#12090a);display:grid;gap:10px}
#konser .k-es{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}
#konser .k-es button,#konser .k-es label,#konser .k-rol button{flex:none;min-height:44px;border-radius:22px;padding:0 16px;background:#ffffff1f;color:#fff;font-weight:700;font-size:14px;display:flex;align-items:center;justify-content:center;cursor:pointer}
#konser [aria-pressed=true]{background:#ffd98a!important;color:#2a1606!important}
#konser input[type=file]{position:absolute;width:1px;height:1px;opacity:0}
#konser .k-alt{display:flex;gap:8px}#konser .k-es .k-mik{background:#c8323a}#konser .k-es .k-mik::before{content:'';width:10px;height:10px;border-radius:50%;background:#fff;margin-right:8px}
#konser.kayitta .k-es,#konser.kayitta .k-rol{display:none}#konser.kayitta .k-bas{background:#c8323a;color:#fff}
#konser .k-rol{display:flex;gap:4px;background:#ffffff14;border-radius:26px;padding:4px}
#konser .k-bas{flex:1;min-height:52px;border-radius:26px;background:linear-gradient(#ffe09a,#d49a35);color:#2a1606;font-weight:800;font-size:17px}#konser .k-bas:disabled{opacity:.6}
#konser p{margin:0;text-align:center;font-size:13px;line-height:1.35;color:#f7e6bd}
#konser .k-pak{min-height:44px;border-radius:22px;background:#fff;color:#201a17;font-weight:700;font-size:14px}`;

let SES=null; // kişinin burada kaydettiği ses (Blob): yalnız bu sayfa açıkken bellekte durur, yüklenmez

/** o: { T, kur, at, S, UY, t, gonder, R, sc, golge, gold, kapat, tek } · tek: Profil'den açıldı, arkasında avatar düzenleyicisi yok */
export async function konser(o){
  const{T,kur,at,UY,t,gonder,R,sc,ILK}=o, S0={...o.S,efekt:'yok',sahne:'yok',canta:'yok'};
  if(!document.getElementById('konser-css')){const c=document.createElement('style');c.id='konser-css';c.textContent=CSS;document.head.append(c)}
  const el=document.createElement('div');el.id='konser';el.setAttribute('role','dialog');el.setAttribute('aria-label',t('Konser'));el.style.setProperty('--ust',(+UY.ust||0)+'px');
  el.innerHTML=`<div class="k-sah"><canvas></canvas></div><h2></h2>${o.tek?'':`<button class="k-geri">${t('Avatara dön')}</button>`}<div class="k-pan"><p role="status"></p><button class="k-pak" hidden>${t('Paketlere göz at')}</button><div class="k-es"><button class="k-mik">${t('Sesini kaydet')}</button><button data-e="-2" aria-pressed="false" hidden>${t('Senin sesin')}</button>${ESER.map(([a],i)=>`<button data-e="${i}" aria-pressed="${!i}">${t(a)}</button>`).join('')}<label><input type="file" accept="audio/*">${t('Ses dosyası seç')}</label></div><div class="k-alt"><div class="k-rol"><button data-r="cal" aria-pressed="true">${t('Sazıyla')}</button><button data-r="soyle" aria-pressed="false">${t('Mikrofonla')}</button></div><button class="k-bas" disabled>${t('Başlat')}</button></div></div>`;
  document.body.append(el);const $=s=>el.querySelector(s),sah=$('.k-sah'),cv=$('canvas'),not=$('p'),bas=$('.k-bas'),pan=$('.k-pan'),gl=R.domElement;
  const eski={ana:gl.parentNode,once:gl.nextSibling,oran:R.getPixelRatio()};sah.append(gl);
  R.setPixelRatio(Math.min(1.5,devicePixelRatio)); // beş kişi birden çizilir: telefonu yormasın
  const cam=new T.PerspectiveCamera(24,1,.1,200),TN=Math.tan(12*Math.PI/180);
  let W=1,H=1,fy=.7,rol='cal',eser=0,kendi=null,K=null,sira=0,kapandi=false,raf=0,son=0,ac=null,kay=null,ana=null,veri=null,basladi=0,duz=0,tepeDuz=.08,alkis=0,kyt=null;
  const yaz=(x,pak)=>{not.textContent=x||'';not.hidden=!x;$('.k-pak').hidden=!pak||!UY.uyg||!!UY.play};
  // ── Sahne: ahşap döşeme, arka sıranın basamağı ve sandalyeler (3B) ──
  const dk=new T.Group();sc.add(dk);
  const doku=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const d=new T.CanvasTexture(c);d.colorSpace=T.SRGBColorSpace;d.wrapS=d.wrapT=T.RepeatWrapping;return d};
  const parke=doku(512,512,(x,w,h)=>{for(let i=0;i<8;i++)for(let j=-1;j<2;j++){const k=(i*37+j*91+200)%23/23;x.fillStyle=`hsl(${22+k*8},${48+k*8}%,${23+k*8}%)`;x.fillRect(i*64,j*512+i*173%512,63,510)}});parke.repeat.set(5,8);
  const mat=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.55,...o});
  const kutu=(a,b,c,m,x,y,z,u=dk)=>{const q=new T.Mesh(new T.BoxGeometry(a,b,c),m);q.position.set(x,y,z);u.add(q);return q};
  const zem=new T.Mesh(new T.PlaneGeometry(60,40),mat('#ffffff',{map:parke,roughness:.4}));zem.rotation.x=-Math.PI/2;zem.position.set(0,-7.52,9);dk.add(zem);
  const BAS=4.6, ahsap=mat('#3b2014'), altin=mat('#d9a845',{metalness:.7,roughness:.3});
  kutu(40,BAS,4.6,ahsap,0,-7.52+BAS/2,-7.4);kutu(40,.14,.14,altin,0,-7.52+BAS,-5.1);
  const sandalye=u=>{const ah=mat('#1d1512',{roughness:.45}),yas=mat('#5e1620',{roughness:.8});kutu(2.5,.28,2.1,ah,0,-5.62,-1.75,u);kutu(2.3,.22,1.9,yas,0,-5.4,-1.75,u);
    for(const e of[-1,1]){for(const z of[-.85,-2.65])kutu(.2,1.9,.2,ah,e*1.12,-6.57,z,u);kutu(.2,3.3,.2,ah,e*1.12,-3.9,-2.7,u)}kutu(2.45,.9,.18,ah,0,-2.65,-2.72,u)};

  // ── Heyet ──
  const UYE=[];
  const kurHeyet=async()=>{const{beden}=await import('./poz-beden.js?v=2');
    for(const[i,[e,on,g]]of HEYET.entries()){if(kapandi)return;
      try{const s={...ILK[g.c],...g,efekt:'yok',sahne:'yok',canta:'yok'},b=await beden({T,kur,S:s,OL:1,tut:TUT});
        if(kapandi){at(b.av);return}Object.assign(b.poz,{koltuk:1,siddet:0});b.uygula();const u=new T.Group();sandalye(u);u.add(b.av);dk.add(u);UYE.push({e,on,u,b,f:i*1.9});yerlestir()}catch(x){console.error(x)}}};
  let sx=5;const yerlestir=()=>{for(const m of UYE){m.u.position.set(m.e*(m.on?sx:sx*.62),m.on?0:BAS,m.on?-1.4:-5.6);m.u.rotation.y=-m.e*(m.on?.38:.2)}};

  // ── Avatar: tutulan duruş (saz ya da mikrofon), ağız hâlleri ve boyundan dönen baş ──
  const kurAv=async()=>{const n=++sira;bas.disabled=true;yaz(t('Yükleniyor…'));
    // Sazıyla: heyetle aynı iskelet; sağ el tellerde oynar, ağız da oynayabilir (hem çalar hem söyler)
    if(rol=='cal')try{const{beden}=await import('./poz-beden.js?v=2'),b=await beden({T,kur,S:{...S0,agiz:'tebessum'},OL:1,agizlar:['tebessum','saskin','kahkaha'],tut:TUT});
      if(n!=sira||kapandi){at(b.av);return}if(K){sc.remove(K.g);at(K.g)}b.g0.traverse(q=>{if(q.isMesh&&!q.name&&q.geometry.type=='PlaneGeometry')q.visible=true});
      const g=new T.Group();g.add(b.av);b.poz.siddet=0;b.uygula();K={g,agiz:b.agiz,tepe:b.av.userData.tepe,bas:(x,y,z)=>{b.poz.basX=x;b.poz.basY=y;b.poz.basZ=z;b.uygula()},vur:a=>{b.K.mizrap.rotation.z=a}};sc.add(g);bas.disabled=false;yaz('');boyutla();return}
    catch(e){console.error(e);if(n==sira)yaz(t('Parça yüklenemedi, sayfayı yenile'));return}
    try{const s={...S0,poz:rol=='cal'?'saz':'mik',agiz:rol=='cal'?'tebessum':'sakin'},g=await kur(s),bs=g.children[0].children[1],alt=()=>bs.children.filter(q=>q.name.startsWith('kafa.alt.')),AGIZ=[alt()],fazla=[];
      for(const a of['saskin','kahkaha']){const d=(await kur({...s,agiz:a})),L=d.children[0].children[1].children.filter(q=>q.name.startsWith('kafa.alt.'));for(const q of L){q.visible=false;bs.add(q)}AGIZ.push(L);fazla.push(d)}
      const don=new T.Group(),ic=new T.Group();don.position.set(...BOYUN);ic.position.set(...BOYUN).negate();bs.parent.add(don);don.add(ic);ic.add(bs);
      if(n!=sira||kapandi){at(g);return}if(K){sc.remove(K.g);at(K.g)}K={g,bas:(x,y,z)=>don.rotation.set(x,y,z),agiz:i=>AGIZ.forEach((L,j)=>{for(const q of L)q.visible=i==j}),tepe:g.userData.tepe};g.visible=true;sc.add(g);bas.disabled=false;yaz('');boyutla()}
    catch(e){console.error(e);if(n==sira)yaz(t('Parça yüklenemedi, sayfayı yenile'))}};

  const boyutla=()=>{W=el.clientWidth;H=el.clientHeight;const q=Math.min(2,devicePixelRatio);cv.width=W*q;cv.height=H*q;R.setSize(W,H,false);
    fy=Math.max(.45,(H-pan.offsetHeight+14)/H);
    const tepe=K?K.tepe:1.3, boyu=tepe+7.5, ppu=Math.min(W/14.2,H*fy*.46/boyu), e=.13, d=H/2/TN/ppu, cy=-7.5+(H*fy-26-Math.max(0,H*fy-ppu*19)*.3-H/2)/ppu;
    sx=Math.max(4.7,Math.min(8,W/2/ppu-2.6));yerlestir();if(K)K.g.position.z=1.4;
    cam.aspect=W/H;cam.position.set(0,cy+d*Math.sin(e),1.4+d*Math.cos(e));cam.lookAt(0,cy,1.4);cam.updateProjectionMatrix()};

  // ── Arka duvar (2B): kemerler, perdeler, kandiller ──
  const NOTA=[];
  const kandil=(x,X,Y,o,sn,i)=>{const p=.85+.15*Math.sin(sn*7+i*2.3);x.strokeStyle='#b98a35';x.lineWidth=1.4*o;x.beginPath();x.moveTo(X,0);x.lineTo(X,Y-20*o);x.moveTo(X-9*o,Y);x.lineTo(X,Y-20*o);x.lineTo(X+9*o,Y);x.stroke();
    const g=x.createRadialGradient(X,Y+8*o,0,X,Y+8*o,58*o);g.addColorStop(0,`rgba(255,196,100,${.5*p})`);g.addColorStop(1,'rgba(255,180,80,0)');x.fillStyle=g;x.fillRect(X-60*o,Y-52*o,120*o,120*o);
    x.fillStyle='rgba(255,201,106,.75)';x.beginPath();x.moveTo(X-9*o,Y);x.bezierCurveTo(X-16*o,Y+10*o,X-10*o,Y+17*o,X,Y+22*o);x.bezierCurveTo(X+10*o,Y+17*o,X+16*o,Y+10*o,X+9*o,Y);x.fill();
    x.fillStyle='#e9be5e';x.fillRect(X-10*o,Y-2*o,20*o,3*o);x.fillRect(X-3*o,Y+21*o,6*o,5*o);x.fillStyle='#fff3c4';x.beginPath();x.ellipse(X,Y+8*o,3*o*p,7*o*p,0,0,7);x.fill()};
  const ciz=(sn,guc)=>{const x=cv.getContext('2d'),q=cv.width/W,dip=H*fy;x.setTransform(q,0,0,q,0,0);
    let g=x.createLinearGradient(0,0,0,dip);g.addColorStop(0,'#1c0709');g.addColorStop(.55,'#4a1519');g.addColorStop(1,'#2a0c10');x.fillStyle=g;x.fillRect(0,0,W,H);
    const n=W>700?5:3,en=W/n;for(let i=0;i<n;i++){const X=en*(i+.5),a=en*.38,ust=dip*.17;x.beginPath();x.moveTo(X-a,dip);x.lineTo(X-a,ust+a);x.quadraticCurveTo(X-a,ust+a*.25,X,ust);x.quadraticCurveTo(X+a,ust+a*.25,X+a,ust+a);x.lineTo(X+a,dip);x.fillStyle='rgba(255,170,90,.07)';x.fill();x.strokeStyle='rgba(217,168,69,.55)';x.lineWidth=3;x.stroke()}
    // spot ışıkları: sesle parlar, ağır ağır gezinir
    x.save();x.globalCompositeOperation='lighter';for(const[e,c]of[[-1,'255,214,140'],[1,'255,180,150']]){const ux=W/2+e*W*.46,ax=W/2+Math.sin(sn*.5+e)*W*.1,l=x.createLinearGradient(ux,0,ax,dip);l.addColorStop(0,`rgba(${c},${.04+.16*guc})`);l.addColorStop(1,`rgba(${c},0)`);x.fillStyle=l;x.beginPath();x.moveTo(ux-10,0);x.lineTo(ux+10,0);x.lineTo(ax+W*.14,dip);x.lineTo(ax-W*.14,dip);x.fill()}x.restore();
    const o=Math.min(1.25,Math.max(.8,W/430));[[.17,.2],[.34,.135],[.66,.135],[.83,.2]].forEach(([u,v],i)=>kandil(x,W*u,dip*v+Math.sin(sn*.9+i)*1.5,o,sn,i));
    for(const e of[-1,1]){const c=e<0?0:W,pw=Math.min(W*.1,90);for(let i=0;i<4;i++){const a=c-e*i*pw/4,b=c-e*(i+1)*pw/4,r=x.createLinearGradient(a,0,b,0);r.addColorStop(0,'#3a0509');r.addColorStop(.5,'#a3121e');r.addColorStop(1,'#2c0306');x.fillStyle=r;x.beginPath();x.moveTo(a,0);x.lineTo(b,0);x.lineTo(b+e*(3-i)*4,dip);x.lineTo(a+e*(4-i)*4,dip);x.fill()}}
    if(basladi&&guc>.3&&NOTA.length<12&&Math.random()<guc*.12)NOTA.push({x:W/2+(Math.random()-.5)*W*.4,y:dip*(.4+Math.random()*.15),h:26+Math.random()*26,t:sn,m:Math.random()<.5?'♪':'♫'});
    x.font='700 24px system-ui,sans-serif';x.textAlign='center';for(let i=NOTA.length-1;i>=0;i--){const m=NOTA[i],y=sn-m.t;if(y>2.4){NOTA.splice(i,1);continue}x.fillStyle=`rgba(255,217,138,${1-y/2.4})`;x.fillText(m.m,m.x+Math.sin(y*3+m.t)*10,m.y-y*m.h)}
    if(alkis){const y=sn-alkis;if(y<4){for(let i=0;i<70;i++){const px=(i*97%101)/101*W,py=((y*(90+i%7*26)+i*53)%dip);x.fillStyle=['#ffd98a','#ff7a7a','#8fd0ff','#c9ff9a'][i%4];x.globalAlpha=Math.max(0,1-y/4);x.fillRect(px,py,5,9)}x.globalAlpha=1;x.font=`900 ${Math.min(58,W*.14)}px Figtree,system-ui,sans-serif`;x.fillStyle='#ffe3a0';x.shadowColor='#000';x.shadowBlur=12;x.fillText(t('Alkış!'),W/2,dip*.3);x.shadowBlur=0}else alkis=0}};

  const seviye=()=>{const an=kyt?kyt.an:basladi?ana:null;if(!an)return 0;an.getByteTimeDomainData(veri);let s=0;for(const v of veri){const d=(v-128)/128;s+=d*d}const r=Math.sqrt(s/veri.length);tepeDuz=Math.max(.05,tepeDuz*.995,r);return Math.min(1,r/tepeDuz)};
  const dongu=ms=>{if(kapandi)return;raf=requestAnimationFrame(dongu);if(ms-son<32)return;son=ms;const sn=ms/1000,v=seviye();duz+=(v-duz)*(v>duz?.55:.18);
    ciz(sn,basladi?duz:alkis?.6:.06);
    if(K){const oku=kyt||basladi&&(rol=='soyle'||eser<0);K.agiz(!oku?0:v>.62?2:v>.28?1:0);K.vur?.(basladi||kyt?Math.sin(sn*14)*.16*Math.min(1,duz*1.7):0);
      K.g.rotation.y=Math.sin(sn*1.1)*(basladi?.13:.03);K.g.rotation.z=Math.sin(sn*2.2)*.014*duz;
      const eg=alkis&&sn-alkis<2?Math.sin((sn-alkis)/2*Math.PI):0;
      K.bas((basladi?-.05*duz+Math.sin(sn*3.1)*.04*duz:0)+eg*.34,Math.sin(sn*.8)*.09,Math.sin(sn*1.7)*.07*(basladi?.4+duz:.3));
      for(const m of UYE){const c=basladi?duz:0,p=m.b.poz;p.basX=.16+Math.sin(sn*3.1+m.f)*.07*c;p.basZ=Math.sin(sn*1.6+m.f)*.09*c;p.basY=Math.sin(sn*.5+m.f)*.14;p.egil=.04+Math.sin(sn*2.2+m.f)*.025*c;m.b.uygula();m.b.K.mizrap.rotation.z=Math.sin(sn*14+m.f)*.16*Math.min(1,c*1.7)}
      R.setScissorTest(false);R.setViewport(0,0,W,H);R.render(sc,cam)}};

  const dur=()=>{if(kay){kay.onended=null;try{kay.stop()}catch{}kay=null}clearTimeout(tad);basladi=0;bas.textContent=t('Başlat')};
  let tad=0;const bitir=(tam)=>{dur();if(tam)alkis=performance.now()/1000;else yaz(t('Konserin tamamı Gold ve Premium üyelerde.'),true)};
  const DOSYA=new Map(), sesAc=()=>{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();ana=ac.createAnalyser();ana.fftSize=1024;veri=new Uint8Array(1024);ana.connect(ac.destination)}};
  // telefonun mikrofonu kısık kaydeder: en yüksek ses 0,9'a gelecek kadar açılır (en çok 6 kat)
  const guclendir=b=>{let m=.01;const d=b.getChannelData(0);for(let i=0;i<d.length;i+=3){const a=Math.abs(d[i]);if(a>m)m=a}return Math.min(6,Math.max(1,.9/m))};

  // ── Sesini kaydet: söylerken avatarın ağzı da oynar; bitince konser o sesle başlar ──
  const kayitBitir=(cal)=>{if(!kyt)return;const k=kyt;kyt=null;clearInterval(k.sayac);el.classList.remove('kayitta');bas.textContent=t('Başlat');k.cal=cal;try{if(k.mr.state!='inactive')k.mr.stop()}catch{}for(const p of k.akis.getTracks())p.stop();k.kay.disconnect();try{navigator.audioSession&&(navigator.audioSession.type='playback')}catch{}boyutla()};
  const kaydet=async()=>{if(kyt||bas.disabled)return;dur();alkis=0;bas.disabled=true;let akis;
    try{if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Object.assign(Error('yok'),{name:'Yok'});
      try{navigator.audioSession&&(navigator.audioSession.type='play-and-record')}catch{}sesAc();await ac.resume();
      yaz(t('Mikrofon açılıyor…'));akis=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:true}});if(kapandi||document.hidden){for(const p of akis.getTracks())p.stop();yaz('');return}
      const mr=new MediaRecorder(akis),L=[],an=ac.createAnalyser(),src=ac.createMediaStreamSource(akis);an.fftSize=1024;src.connect(an);const k={mr,akis,an,kay:src,t0:Date.now()};
      mr.ondataavailable=e=>{if(e.data.size)L.push(e.data)};mr.onstop=()=>{if(kapandi||!k.cal)return;const b=new Blob(L,{type:mr.mimeType});if(b.size<1500||Date.now()-k.t0<1500){yaz(t('Kayıt çok kısa oldu, yeniden dene.'));return}SES=b;el.querySelector('[data-e="-2"]').hidden=false;eser=-2;sec();$('.k-es').scrollLeft=0;baslat()};
      mr.start(500);kyt=k;tepeDuz=.05;el.classList.add('kayitta');yaz(t('Söyle, avatarın seni dinliyor. Kaydın bu cihazdan çıkmaz.'));
      const yazSure=()=>{const sn=Math.floor((Date.now()-k.t0)/1000);bas.textContent=`${t('Bitir')} · ${Math.floor(sn/60)}:${String(sn%60).padStart(2,'0')}`;if(sn>=KAYIT)kayitBitir(true)};yazSure();k.sayac=setInterval(yazSure,500);boyutla()}
    catch(e){if(akis)for(const p of akis.getTracks())p.stop();try{navigator.audioSession&&(navigator.audioSession.type='playback')}catch{}console.warn(e?.name);yaz(e?.name=='NotAllowedError'?t('Mikrofon izni verilmedi. Ayarlardan izin verip yeniden dene.'):t('Bu cihazda mikrofon açılamadı. Ses dosyası seçebilirsin.'))}
    finally{if(!kapandi)bas.disabled=!K}};
  const baslat=async()=>{if(basladi){dur();return}const n=eser,f=kendi;bas.disabled=true;yaz(t('Yükleniyor…'));alkis=0;
    try{try{navigator.audioSession&&(navigator.audioSession.type='playback')}catch{}
      sesAc();await ac.resume();
      const anahtar=n==-2?SES:n<0?f:n;let b=DOSYA.get(anahtar);if(!b){const ham=n<0?await anahtar.arrayBuffer():await(await fetch(new URL('konser/'+ESER[n][1]+'.m4a',import.meta.url))).arrayBuffer();b=await new Promise((ok,ko)=>ac.decodeAudioData(ham,ok,ko));DOSYA.clear();DOSYA.set(anahtar,b)}
      if(kapandi||n!=eser||f!=kendi)return;kay=ac.createBufferSource();kay.buffer=b;const kz=ac.createGain();kz.gain.value=n==-2?guclendir(b):1;kay.connect(kz);kz.connect(ana);kay.onended=()=>bitir(true);kay.start();basladi=1;tepeDuz=.08;bas.textContent=t('Durdur');yaz('');if(!o.gold()&&b.duration>TADIM)tad=setTimeout(()=>bitir(false),TADIM*1000)}
    catch(e){console.error(e);yaz(t('Bu ses açılamadı. Başka bir dosya dene.'))}finally{if(!kapandi)bas.disabled=!K}};
  const sec=()=>{dur();alkis=0;for(const b of el.querySelectorAll('[data-e]'))b.setAttribute('aria-pressed',+b.dataset.e==eser);$('.k-es label').setAttribute('aria-pressed',eser==-1);$('h2').textContent=eser==-2?t('Senin sesin'):eser<0?kendi.name.replace(/\.[^.]+$/,''):t(ESER[eser][0])};
  const rolSec=r=>{if(r==rol)return;rol=r;for(const b of el.querySelectorAll('[data-r]'))b.setAttribute('aria-pressed',b.dataset.r==rol);kurAv()};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.e){eser=+d.e;sec();yaz('')}else if(d.r)rolSec(d.r);else if(b==bas){if(kyt)kayitBitir(true);else baslat()}else if(b.classList.contains('k-mik'))kaydet();else if(b.classList.contains('k-pak'))gonder({tur:'paket'});else if(b.classList.contains('k-geri'))kapat()});
  $('input').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(f.size>SINIR){yaz(t('Dosya çok büyük (en çok 15 MB).'));return}kendi=f;eser=-1;sec();yaz(t('Kaydın yalnız bu cihazda çalınır.'))});
  const tus=e=>{if(e.key=='Escape'&&!o.tek)kapat()},gizli=()=>{if(document.hidden){if(kyt){kayitBitir(false);yaz('')}if(basladi)dur()}};document.addEventListener('keydown',tus);document.addEventListener('visibilitychange',gizli);
  const go=new ResizeObserver(()=>boyutla());
  const kapat=()=>{if(kapandi)return;kapandi=true;sira++;kayitBitir(false);dur();cancelAnimationFrame(raf);go.disconnect();document.removeEventListener('keydown',tus);document.removeEventListener('visibilitychange',gizli);ac?.close().catch(()=>{});if(K){sc.remove(K.g);at(K.g)}for(const m of UYE)at(m.b.av);sc.remove(dk);parke.dispose();R.setPixelRatio(eski.oran);eski.ana.insertBefore(gl,eski.once);el.remove();o.kapat()};
  if(SES)el.querySelector('[data-e="-2"]').hidden=false;sec();go.observe(el);$('.k-geri')?.focus({preventScroll:true});raf=requestAnimationFrame(dongu);await kurAv();kurHeyet()}
