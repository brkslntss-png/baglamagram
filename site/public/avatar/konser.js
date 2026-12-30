// Avatar konseri (Burak, 30 Aralık 2026: "avatarın konser versin"): avatar sahnede söyler ya da sazını tutar, ağzı sese göre
// oynar, arkasında saz heyeti çalar. Ses: Burak Hoca'nın üç kaydı ya da kişinin kendi ses dosyası. Dosya yalnız cihazda
// açılır, hiçbir yere gönderilmez. Gold ve Premium baştan sona dinler; ötekiler ilk 20 saniyeyi (tattırma).
// Sazendeler törendeki katman resimleridir (toren/*.webp: minder, gövde, baş, kol ya da saz, öndeki saz, çalan el).
const ESER=[['Huma Kuşu','huma-kusu','cal'],['Urfa Divan Ayağı','divan-ayagi','cal'],['Hüzzam taksimi','huzzam-taksim','cal']];
const TADIM=20, SINIR=15e6, BOYUN=[0,-1.15,-.22];
// Heyet: [saz, yan (-1 sol, 1 sağ), sahne eninin oranı, sıra (0 arkada, 1 önde)]
const HEYET=[['ney',-1,.21,0],['tanbur',1,.79,0],['kanun',-1,.06,0],['kudum',1,.94,0],['ud',-1,.13,1],['kemence',1,.87,1]];
// çalan elin salınımı [yön, hız (rad/sn), genlik (karo pikseli)] ve gövdenin salınımı [derece, süre]
const CAL={ud:['y',13,5],tanbur:['y',11,5],kanun:['x',12,6],kudum:['y',17,9],kemence:['x',5,20],ney:['y',1,0]};
const SAL={ney:[3,3.2],tanbur:[1.4,2.4],kanun:[1.1,2.8],ud:[1.6,2.2],kudum:[1.4,1],kemence:[1.8,2.6]};
const CSS=`#konser{position:fixed;inset:0;z-index:20;background:#12090a;color:#fff;overflow:hidden}
#konser .k-sah{position:absolute;inset:0}#konser canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
#konser .k-geri{position:absolute;right:12px;top:calc(var(--ust,0px) + 12px);background:#fff;color:#201a17;font-weight:700;border-radius:22px;min-height:44px;padding:0 16px;font-size:14px}
#konser h2{position:absolute;left:16px;right:150px;top:calc(var(--ust,0px) + 22px);margin:0;font-size:18px;font-weight:800;text-shadow:0 2px 8px #000}
#konser .k-pan{position:absolute;left:0;right:0;bottom:0;max-width:520px;margin:auto;padding:12px 14px calc(14px + env(safe-area-inset-bottom));background:linear-gradient(#0000,#12090acc 18%,#12090a);display:grid;gap:10px}
#konser .k-es{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}
#konser .k-es button,#konser .k-es label,#konser .k-rol button{flex:none;min-height:44px;border-radius:22px;padding:0 16px;background:#ffffff1f;color:#fff;font-weight:700;font-size:14px;display:flex;align-items:center;justify-content:center;cursor:pointer}
#konser [aria-pressed=true]{background:#ffd98a!important;color:#2a1606!important}
#konser input[type=file]{position:absolute;width:1px;height:1px;opacity:0}
#konser .k-rol{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#konser .k-bas{min-height:52px;border-radius:26px;background:linear-gradient(#ffe09a,#d49a35);color:#2a1606;font-weight:800;font-size:17px}#konser .k-bas:disabled{opacity:.6}
#konser p{margin:0;text-align:center;font-size:13px;line-height:1.35;color:#f7e6bd}
#konser .k-pak{min-height:44px;border-radius:22px;background:#fff;color:#201a17;font-weight:700;font-size:14px}`;

/** o: { T, kur, at, S, UY, t, gonder, R, sc, golge, gold, kapat } */
export async function konser(o){
  const{T,kur,at,UY,t,gonder,R,sc}=o, S0={...o.S,efekt:'yok',sahne:'yok',canta:'yok'};
  if(!document.getElementById('konser-css')){const c=document.createElement('style');c.id='konser-css';c.textContent=CSS;document.head.append(c)}
  const el=document.createElement('div');el.id='konser';el.setAttribute('role','dialog');el.setAttribute('aria-label',t('Konser'));el.style.setProperty('--ust',(+UY.ust||0)+'px');
  el.innerHTML=`<div class="k-sah"><canvas></canvas></div><h2></h2><button class="k-geri">${t('Avatara dön')}</button><div class="k-pan"><p role="status"></p><button class="k-pak" hidden>${t('Paketlere göz at')}</button><div class="k-es">${ESER.map(([a],i)=>`<button data-e="${i}" aria-pressed="${!i}">${t(a)}</button>`).join('')}<label><input type="file" accept="audio/*">${t('Kendi kaydın')}</label></div><div class="k-rol"><button data-r="cal" aria-pressed="true">${t('Sazıyla')}</button><button data-r="soyle" aria-pressed="false">${t('Mikrofonla')}</button></div><button class="k-bas" disabled>${t('Konseri başlat')}</button></div>`;
  document.body.append(el);const $=s=>el.querySelector(s),sah=$('.k-sah'),cv=$('canvas'),not=$('p'),bas=$('.k-bas'),pan=$('.k-pan'),gl=R.domElement;
  const eski={ana:gl.parentNode,once:gl.nextSibling,golge:R.shadowMap.autoUpdate};sah.append(gl);
  const cam=new T.PerspectiveCamera(24,1,.1,200),TN=Math.tan(12*Math.PI/180);
  let W=1,H=1,fy=.7,rol='cal',eser=0,kendi=null,K=null,sira=0,kapandi=false,raf=0,son=0,ac=null,kay=null,an=null,veri=null,basladi=0,duz=0,tepeDuz=.08,alkis=0;
  const yaz=(x,pak)=>{not.textContent=x||'';not.hidden=!x;$('.k-pak').hidden=!pak||!UY.uyg||!!UY.play};
  const yukR=a=>new Promise((ok,ko)=>{const m=new Image();m.onload=()=>ok(m);m.onerror=ko;m.src=new URL(a,import.meta.url).href});
  let zemin=null;const KM={};
  yukR('foto/konser.webp?v=2').then(m=>{zemin=m},()=>{});
  for(const[k]of HEYET)yukR('toren/'+k+'.webp').then(m=>{KM[k]=m},()=>{});

  // ── Avatar: tutulan duruş (saz ya da mikrofon), ağız hâlleri ve boyundan dönen baş ──
  const kurAv=async()=>{const n=++sira;bas.disabled=true;yaz(t('Yükleniyor…'));
    try{const s={...S0,poz:rol=='cal'?'saz':'mik',agiz:rol=='cal'?'tebessum':'sakin'},g=await kur(s),bs=g.children[0].children[1],alt=()=>bs.children.filter(q=>q.name.startsWith('kafa.alt.')),AGIZ=[alt()],fazla=[];
      for(const a of['saskin','kahkaha']){const d=(await kur({...s,agiz:a})),L=d.children[0].children[1].children.filter(q=>q.name.startsWith('kafa.alt.'));for(const q of L){q.visible=false;bs.add(q)}AGIZ.push(L);fazla.push(d)}
      const don=new T.Group(),ic=new T.Group();don.position.set(...BOYUN);ic.position.set(...BOYUN).negate();bs.parent.add(don);don.add(ic);ic.add(bs);
      if(n!=sira||kapandi){at(g);return}if(K){sc.remove(K.g);at(K.g)}K={g,bas:don,agiz:i=>AGIZ.forEach((L,j)=>{for(const q of L)q.visible=i==j}),tepe:g.userData.tepe};g.visible=true;sc.add(g);bas.disabled=false;yaz('');boyutla()}
    catch(e){console.error(e);if(n==sira)yaz(t('Parça yüklenemedi, sayfayı yenile'))}};

  const boyutla=()=>{W=el.clientWidth;H=el.clientHeight;const q=Math.min(2,devicePixelRatio);cv.width=W*q;cv.height=H*q;R.setSize(W,H,false);
    fy=Math.max(.45,(H-pan.offsetHeight+8)/H);if(!K)return;
    const ust=(+UY.ust||0)+74,boy=Math.min(H*fy-ust,W*1.45),u=(K.tepe+7.75)/boy,cy=-7.75+(H*fy-H/2)*u,d=H*u/2/TN;cam.aspect=W/H;cam.position.set(0,cy,d);cam.lookAt(0,cy,0);cam.updateProjectionMatrix();K.boy=boy};

  // ── Sahne ve heyet (2B) ──
  const sazende=(x,[k,e,fx,on],sn,guc,olcek)=>{const m=KM[k];if(!m)return;const w=m.width/3,h=m.height/2,boy=olcek*(on?1:.82),ew=240*boy,taban=H*fy-(on?0:H*.085);
    const[da,sure]=SAL[k],aci=Math.sin(sn*6.283/sure+fx*9)*da*.017*(.35+guc),[yon,hiz,gen]=CAL[k],hareket=Math.sin(sn*hiz+fx*7)*gen*Math.min(1,guc*1.6);
    x.save();x.translate(W*fx,taban);x.scale(boy*(e<0?1:-1),boy);x.translate(-120,-244);
    x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.ellipse(120,246,92,12,0,0,7);x.fill();
    const kat=i=>x.drawImage(m,(i%3)*w,(i/3|0)*h,w,h,0,0,240,260),onSaz=k=='kanun'||k=='kudum';
    kat(0);x.save();x.translate(120,200);x.rotate(aci);x.translate(-120,-200);kat(1);x.save();x.translate(127,108);x.rotate(aci*1.8+Math.sin(sn*2.2+fx*5)*.05*guc);x.translate(-127,-108);kat(2);x.restore();
    if(!onSaz)kat(3);if(k!='ney'){x.save();x.translate(yon=='x'?hareket:0,yon=='y'?hareket:0);kat(5);x.restore()}x.restore();if(onSaz)kat(4);x.restore()};
  const NOTA=[];
  const ciz=(sn,guc)=>{const x=cv.getContext('2d'),q=cv.width/W;x.setTransform(q,0,0,q,0,0);
    if(zemin){const k=Math.max(W/zemin.width,H/zemin.height),gw=zemin.width*k,gh=zemin.height*k;x.drawImage(zemin,(W-gw)/2,Math.min(0,Math.max(H-gh,H*fy-H*.12-gh*.5)),gw,gh)}else{x.fillStyle='#3a1216';x.fillRect(0,0,W,H)}
    // spot ışıkları: sesle parlar, ağır ağır gezinir
    x.save();x.globalCompositeOperation='lighter';for(const[e,c]of[[-1,'255,214,140'],[1,'170,190,255']]){const ux=W/2+e*W*.48,ax=W/2+Math.sin(sn*.5+e)*W*.14,g=x.createLinearGradient(ux,0,ax,H*fy);g.addColorStop(0,`rgba(${c},${.05+.22*guc})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.beginPath();x.moveTo(ux-10,0);x.lineTo(ux+10,0);x.lineTo(ax+W*.16,H*fy);x.lineTo(ax-W*.16,H*fy);x.fill()}x.restore();
    const olcek=Math.min((K?.boy||H*.45)/330,W/720+.18);for(const s of HEYET)if(!s[3])sazende(x,s,sn,guc,olcek);for(const s of HEYET)if(s[3])sazende(x,s,sn,guc,olcek);
    if(basladi&&guc>.3&&NOTA.length<14&&Math.random()<guc*.14)NOTA.push({x:W/2+(Math.random()-.5)*W*.34,y:H*fy*(.45+Math.random()*.25),h:30+Math.random()*30,t:sn,m:Math.random()<.5?'♪':'♫'});
    x.font='700 26px system-ui,sans-serif';x.textAlign='center';for(let i=NOTA.length-1;i>=0;i--){const n=NOTA[i],g=sn-n.t;if(g>2.4){NOTA.splice(i,1);continue}x.fillStyle=`rgba(255,217,138,${1-g/2.4})`;x.fillText(n.m,n.x+Math.sin(g*3+n.t)*10,n.y-g*n.h)}
    if(alkis){const g=sn-alkis;if(g<4){for(let i=0;i<70;i++){const px=(i*97%101)/101*W,py=((g*(90+i%7*26)+i*53)%(H*fy));x.fillStyle=['#ffd98a','#ff7a7a','#8fd0ff','#c9ff9a'][i%4];x.globalAlpha=Math.max(0,1-g/4);x.fillRect(px,py,5,9)}x.globalAlpha=1;x.font=`900 ${Math.min(64,W*.15)}px Figtree,system-ui,sans-serif`;x.fillStyle='#ffe3a0';x.shadowColor='#000';x.shadowBlur=12;x.fillText(t('Alkış!'),W/2,H*.2);x.shadowBlur=0}else alkis=0}};

  const seviye=()=>{if(!basladi||!an)return 0;an.getByteTimeDomainData(veri);let s=0;for(const v of veri){const d=(v-128)/128;s+=d*d}const r=Math.sqrt(s/veri.length);tepeDuz=Math.max(.05,tepeDuz*.995,r);return Math.min(1,r/tepeDuz)};
  const dongu=ms=>{if(kapandi)return;raf=requestAnimationFrame(dongu);if(ms-son<32)return;son=ms;const sn=ms/1000,v=seviye();duz+=(v-duz)*(v>duz?.55:.18);
    ciz(sn,basladi?duz:alkis?.6:.06);
    if(K){K.agiz(!basladi||rol!='soyle'?0:v>.62?2:v>.28?1:0);
      K.g.rotation.y=Math.sin(sn*1.1)*(basladi?.13:.03);K.g.rotation.z=Math.sin(sn*2.2)*.014*duz;
      K.bas.rotation.set(basladi?-.05*duz+Math.sin(sn*3.1)*.04*duz:0,Math.sin(sn*.8)*.09,Math.sin(sn*1.7)*.07*(basladi?.4+duz:.3));
      const eg=alkis&&sn-alkis<2?Math.sin((sn-alkis)/2*Math.PI):0;K.bas.rotation.x+=eg*.34;
      R.setScissorTest(false);R.setViewport(0,0,W,H);R.render(sc,cam)}};

  const dur=()=>{if(kay){kay.onended=null;try{kay.stop()}catch{}kay=null}clearTimeout(tad);basladi=0;bas.textContent=t('Konseri başlat')};
  let tad=0;const bitir=(tam)=>{dur();if(tam)alkis=performance.now()/1000;else yaz(t('Konserin tamamı Gold ve Premium üyelerde.'),true)};
  const DOSYA=new Map();
  const baslat=async()=>{if(basladi){dur();return}const n=eser,f=kendi;bas.disabled=true;yaz(t('Yükleniyor…'));alkis=0;
    try{try{navigator.audioSession&&(navigator.audioSession.type='playback')}catch{}
      if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();an=ac.createAnalyser();an.fftSize=1024;veri=new Uint8Array(an.fftSize);an.connect(ac.destination)}await ac.resume();
      const anahtar=n<0?f:n;let b=DOSYA.get(anahtar);if(!b){const ham=n<0?await f.arrayBuffer():await(await fetch(new URL('konser/'+ESER[n][1]+'.m4a',import.meta.url))).arrayBuffer();b=await new Promise((ok,ko)=>ac.decodeAudioData(ham,ok,ko));DOSYA.clear();DOSYA.set(anahtar,b)}
      if(kapandi||n!=eser||f!=kendi)return;kay=ac.createBufferSource();kay.buffer=b;kay.connect(an);kay.onended=()=>bitir(true);kay.start();basladi=1;tepeDuz=.08;bas.textContent=t('Durdur');yaz('');if(!o.gold()&&b.duration>TADIM)tad=setTimeout(()=>bitir(false),TADIM*1000)}
    catch(e){console.error(e);yaz(t('Bu ses açılamadı. Başka bir dosya dene.'))}finally{if(!kapandi)bas.disabled=!K}};
  const sec=()=>{dur();alkis=0;for(const b of el.querySelectorAll('[data-e]'))b.setAttribute('aria-pressed',+b.dataset.e==eser);$('.k-es label').setAttribute('aria-pressed',eser<0);$('h2').textContent=eser<0?kendi.name.replace(/\.[^.]+$/,''):t(ESER[eser][0])};
  const rolSec=r=>{if(r==rol)return;rol=r;for(const b of el.querySelectorAll('[data-r]'))b.setAttribute('aria-pressed',b.dataset.r==rol);kurAv()};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.e){eser=+d.e;sec();yaz('')}else if(d.r)rolSec(d.r);else if(b==bas)baslat();else if(b.classList.contains('k-pak'))gonder({tur:'paket'});else if(b.classList.contains('k-geri'))kapat()});
  $('input').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(f.size>SINIR){yaz(t('Dosya çok büyük (en çok 15 MB).'));return}kendi=f;eser=-1;sec();rolSec('soyle');yaz(t('Kaydın yalnız bu cihazda çalınır.'))});
  const tus=e=>{if(e.key=='Escape')kapat()},gizli=()=>{if(document.hidden&&basladi)dur()};document.addEventListener('keydown',tus);document.addEventListener('visibilitychange',gizli);
  const go=new ResizeObserver(()=>boyutla());
  const kapat=()=>{if(kapandi)return;kapandi=true;sira++;dur();cancelAnimationFrame(raf);go.disconnect();document.removeEventListener('keydown',tus);document.removeEventListener('visibilitychange',gizli);ac?.close().catch(()=>{});if(K){sc.remove(K.g);at(K.g)}eski.ana.insertBefore(gl,eski.once);el.remove();o.kapat()};
  sec();go.observe(el);$('.k-geri').focus({preventScroll:true});raf=requestAnimationFrame(dongu);await kurAv()}
