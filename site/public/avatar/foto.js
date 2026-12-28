// Fotoğraf modu (Burak, 28 Aralık 2026): avatarını bir pozla ve arka planla kurar, kamerayı ayarlar, kare / dikey hikâye /
// yatay resim olarak kaydeder ya da paylaşır. Pozlar poz.js'ten (çıkartmalarla aynı). Premium ve çalışarak açılan
// parçaların kuralı avatardakiyle aynıdır: herkes dener, açılmamış parça varken resim alınmaz.
// Sayfa → uygulama: { tur: 'foto', veri: JPEG veri adresi, en, boy }; tarayıcıda tek başına açılınca dosya iner.
import {POZ,pozKur,premiumPoz} from './poz.js?v=13a';
import {SEK,PREMIUM,ODUL} from './secenek.js';
const BOY={kare:['Kare',1080,1080],dikey:['Dikey hikâye',1080,1920],yatay:['Yatay',1920,1080]};
const kis=(v,a,b)=>Math.min(b,Math.max(a,v));
// Yalnız fotoğrafta kullanılan sahneler
const nota=(x,X,Y,b,m,a)=>{x.save();x.translate(X,Y);x.rotate(a);x.font=`900 ${b}px Figtree,system-ui,sans-serif`;x.fillText(m,0,0);x.restore()};
const EK={
 nota:['Notalar',(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#2b3a8f');g.addColorStop(.55,'#7a4fc0');g.addColorStop(1,'#f08a6a');x.fillStyle=g;x.fillRect(0,0,w,h);const b=Math.max(w,h);x.lineWidth=b*.0016;x.strokeStyle='#ffffff40';for(let k=0;k<3;k++)for(let i=0;i<5;i++){x.beginPath();for(let t=0;t<=40;t++){const X=w*t/40,Y=h*(.22+.28*k)+i*b*.014+Math.sin(t/40*6.28+k*2)*b*.03;t?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}x.textAlign='center';x.textBaseline='middle';for(let i=0;i<26;i++){x.fillStyle=`rgba(255,255,255,${.28+(i%4)*.14})`;nota(x,w*((i*37%100)/100),h*((i*61%97)/97),b*(.03+(i*13%5)*.008),'♪♫♩♬'[i%4],(i*47%60-30)/60)}}],
 kilim:['Kilim',(x,w,h)=>{x.fillStyle='#8f2323';x.fillRect(0,0,w,h);const u=Math.min(w,h)/6,C=['#f2c14e','#1f5f7a','#f3e6cf','#2c2430'];const el=(X,Y,r,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(X,Y-r);x.lineTo(X+r,Y);x.lineTo(X,Y+r);x.lineTo(X-r,Y);x.fill()};for(let j=0;j*u<h+u;j++)for(let i=0;i*u<w+u;i++){const X=i*u+(j%2?u/2:0),Y=j*u;el(X,Y,u*.46,C[(i+j)%2]);el(X,Y,u*.32,C[2]);el(X,Y,u*.22,C[3]);el(X,Y,u*.10,C[0])}const g=x.createRadialGradient(w/2,h*.5,0,w/2,h*.5,Math.max(w,h)*.7);g.addColorStop(0,'#fff6e2aa');g.addColorStop(.5,'#5a141433');g.addColorStop(1,'#1a0505bb');x.fillStyle=g;x.fillRect(0,0,w,h)}],
 sinif:['Ders odası',(x,w,h)=>{const b=Math.min(w,h);x.fillStyle='#dfe9e2';x.fillRect(0,0,w,h);const y=h*.76;x.fillStyle='#b98a5a';x.fillRect(0,y,w,h-y);x.fillStyle='#a2764a';for(let i=0;i<9;i++)x.fillRect(0,y+(h-y)*i/9,w,Math.max(1,b*.003));x.fillStyle='#f7f3ea';x.fillRect(0,y-b*.025,w,b*.025);const W=Math.min(w*.84,b*1.25),H=b*.46,X=(w-W)/2,Y=h*.16;x.fillStyle='#8a5a34';x.fillRect(X-b*.018,Y-b*.018,W+b*.036,H+b*.036);x.fillStyle='#23513f';x.fillRect(X,Y,W,H);x.strokeStyle='#ffffffb0';x.lineWidth=b*.004;for(let i=0;i<5;i++){x.beginPath();x.moveTo(X+W*.05,Y+H*(.22+i*.08));x.lineTo(X+W*.95,Y+H*(.22+i*.08));x.stroke()}x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';[[.12,.40,'♩'],[.24,.34,'♪'],[.78,.30,'♫'],[.90,.38,'♩']].forEach(([a,c,m])=>nota(x,X+W*a,Y+H*c,b*.075,m,0));x.fillStyle='#ffffffcc';x.font=`700 ${b*.045}px Figtree,system-ui,sans-serif`;x.fillText('La   Si   Do   Re',X+W*.5,Y+H*.82)}],
 koy:['Köy meydanı',(x,w,h)=>{const b=Math.min(w,h);let g=x.createLinearGradient(0,0,0,h*.8);g.addColorStop(0,'#6fb7ea');g.addColorStop(1,'#fdf0d2');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#9fc48a';x.beginPath();x.moveTo(0,h*.60);for(let i=0;i<=20;i++)x.lineTo(w*i/20,h*(.56-.05*Math.sin(i*.55+1)));x.lineTo(w,h);x.lineTo(0,h);x.fill();const ev=(X,Y,W,H,c)=>{x.fillStyle=c;x.fillRect(X,Y-H,W,H);x.fillStyle='#b5532f';x.beginPath();x.moveTo(X-W*.10,Y-H);x.lineTo(X+W/2,Y-H*1.55);x.lineTo(X+W*1.10,Y-H);x.fill();x.fillStyle='#6b4326';x.fillRect(X+W*.40,Y-H*.55,W*.20,H*.55);x.fillStyle='#4f7fa8';x.fillRect(X+W*.12,Y-H*.75,W*.18,H*.24);x.fillRect(X+W*.70,Y-H*.75,W*.18,H*.24)};const Y=h*.72;ev(w*.04,Y,b*.30,b*.24,'#f4e6cb');ev(w*.96-b*.32,Y,b*.32,b*.26,'#efd9b4');x.fillStyle='#d9bd8c';x.fillRect(0,Y,w,h-Y);x.fillStyle='#c9aa76';for(let i=0;i<40;i++){x.beginPath();x.ellipse(w*((i*37%100)/100),Y+(h-Y)*((i*53%97)/97),b*.022,b*.008,0,0,7);x.fill()}x.fillStyle='#6b4326';x.fillRect(w*.5+b*.40,Y-b*.34,b*.035,b*.36);x.fillStyle='#4f8f45';for(const[a,c,r]of[[.42,.44,.13],[.32,.36,.10],[.52,.36,.10]]){x.beginPath();x.arc(w*.5+b*a,Y-b*c,b*r,0,7);x.fill()}}]};
const ELMAS='<svg class="elmas" viewBox="0 0 24 20" role="img" aria-label="Premium"><path d="M6 1h12l5 6.5L12 19 1 7.5z" fill="#e0b040"/><path d="M6 1l-5 6.5h22L18 1l-2.6 6.5L12 1 8.6 7.5z" fill="#f7dc8c"/></svg>';
const CSS=`#foto{position:fixed;inset:0;z-index:20;background:var(--bg);color:var(--ink);display:grid;grid-template-rows:minmax(0,56dvh) minmax(0,1fr)}
#foto .f-alan{position:relative;background:light-dark(#d9d2c8,#0d0c10);display:grid;place-items:center;overflow:hidden;touch-action:none;cursor:grab;padding:calc(var(--ust,0px) + 64px) 12px 12px}
#foto .f-alan canvas{display:block;border-radius:10px;box-shadow:0 6px 28px #0005}
#foto .f-geri{position:absolute;right:12px;top:calc(var(--ust,0px) + 12px);background:#fff;color:#201a17;font-weight:700;border-radius:22px;min-height:44px;padding:0 16px;font-size:14px}
#foto .f-yuk{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#fff;color:#201a17;border-radius:20px;padding:8px 16px;font-weight:700;font-size:14px}
#foto .f-pan{display:grid;grid-template-rows:auto auto minmax(0,1fr)}
#foto .f-cek{background:var(--vur);color:light-dark(#fff,#201a17);font-weight:800;border-radius:24px;min-height:48px;margin:10px 16px 0}#foto .f-cek:disabled{opacity:.6}
#foto .f-sek{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:10px 16px 0;background:var(--kut);border-radius:24px;padding:4px}
#foto .f-sek button{min-height:44px;border-radius:20px;font-weight:700;color:var(--sub)}#foto .f-sek [aria-selected=true]{background:var(--ink);color:var(--bg)}
#foto .f-ic{overflow-y:auto;padding:14px 16px 32px}#foto .f-ic h2{font-size:15px;margin:6px 0 10px;font-weight:700}
#foto .f-uy{position:absolute;left:12px;right:12px;bottom:14px;margin:auto;width:fit-content;max-width:calc(100% - 24px);background:#201a17;color:#fff;border-radius:18px;padding:10px 16px;font-weight:700;font-size:14px;line-height:1.3;display:flex;gap:10px;align-items:center}
#foto .f-uy button{background:#fff;color:#201a17;border-radius:18px;min-height:36px;padding:0 12px;font-weight:700;font-size:13px;flex:none}
#foto label.f-an{display:flex;align-items:center;justify-content:space-between;min-height:44px;font-weight:600;margin-bottom:10px}#foto label.f-an input{width:24px;height:24px;accent-color:var(--vur)}
#foto .f-ic .elmas,#foto .f-ic .kilit{display:block;margin:4px auto 0}
@media(min-width:760px){#foto{grid-template:minmax(0,1fr)/minmax(0,1fr) min(440px,46vw)}}`;

/** o: { T, kur, at, S, UY, t, gonder, cekim, zeminCiz, kilitli, kazanilmamis, kosul, KILIT, kapat } */
export async function foto(o){
  const{T,kur,at,UY,t,gonder,cekim,zeminCiz,kilitli,kazanilmamis,kosul,KILIT}=o, S0={...o.S};
  if(!document.getElementById('foto-css')){const c=document.createElement('style');c.id='foto-css';c.textContent=CSS;document.head.append(c)}
  const el=document.createElement('div');el.id='foto';el.setAttribute('role','dialog');el.setAttribute('aria-label',t('Fotoğraf modu'));el.style.setProperty('--ust',(+UY.ust||0)+'px');
  el.innerHTML=`<div class="f-alan"><canvas></canvas><button class="f-geri">${t('Avatara dön')}</button><div class="f-yuk" role="status">${t('Yükleniyor…')}</div><div class="f-uy" hidden><span></span><button hidden>${t('Paketlere göz at')}</button></div></div><div class="f-pan"><button class="f-cek">${t(UY.uyg?'Kaydet ya da paylaş':'Resmi indir')}</button><div class="f-sek" role="tablist"><button role="tab" data-s="poz">${t('Poz')}</button><button role="tab" data-s="arka">${t('Arka plan')}</button><button role="tab" data-s="kam">${t('Kamera')}</button></div><div class="f-ic"></div></div>`;
  document.body.append(el);const $=s=>el.querySelector(s),alan=$('.f-alan'),cv=$('canvas'),ic=$('.f-ic'),uy=$('.f-uy');
  const ustPoz=Object.keys(POZ).find(k=>POZ[k].ust==S0.poz)||'dur';
  let D={poz:ustPoz,sahne:S0.sahne,ek:'',boy:'dikey',yon:0,egim:.04,yari:4.9,y:-3.2,x:0,imza:true}, sek='poz', K=null, sira=0, kapandi=false, bekle=0;
  const secim=()=>({...S0,poz:POZ[D.poz].ust||'dur',sahne:D.ek?'yok':D.sahne});
  // Açılmamış parçalar: seçili poz ve arka planla birlikte
  const engel=()=>{const s=secim();return{p:kilitli(s),k:kazanilmamis(s)}};
  const uyar=()=>{const{p,k}=engel();uy.hidden=!p.length&&!k.length;$('.f-cek').disabled=!uy.hidden||!K;if(uy.hidden)return;
    uy.querySelector('span').textContent=[p.length?t('Bu parçalar Premium üyelere özel:')+' '+p.map(([,a])=>t(a)).join(', '):'',...k.map(x=>t(ODUL[x][0])+': '+kosul(x))].filter(Boolean).join(' · ');uy.querySelector('button').hidden=!p.length||!UY.uyg||!!UY.play};
  const zemin=(c)=>{if(D.ek)EK[D.ek][1](c.getContext('2d'),c.width,c.height);else zeminCiz(c,secim())};
  const kurgu=(c)=>{zemin(c);if(!K)return;K.g.rotation.y=D.yon;cekim(K.g,{y:D.y,yari:D.yari,x:D.x,egim:D.egim},c.width,c.height,c);
    if(D.imza){const x=c.getContext('2d'),b=Math.min(c.width,c.height)*.034;x.save();x.font=`800 ${b}px Figtree,system-ui,sans-serif`;x.textAlign='right';x.textBaseline='alphabetic';x.shadowColor='#0009';x.shadowBlur=b*.35;x.fillStyle='#fff';x.fillText('♪ baglamagram',c.width-b,c.height-b);x.restore()}};
  const olc=()=>{const[,w,h]=BOY[D.boy],r=getComputedStyle(alan),W=alan.clientWidth-24,H=alan.clientHeight-parseFloat(r.paddingTop)-12,k=Math.max(.05,Math.min(W/w,H/h)),q=Math.min(2,devicePixelRatio);cv.style.width=w*k+'px';cv.style.height=h*k+'px';const m=Math.min(1,k*q);cv.width=Math.round(w*m);cv.height=Math.round(h*m)};
  const ciz=()=>{if(bekle||kapandi)return;bekle=1;requestAnimationFrame(()=>{bekle=0;if(!kapandi)kurgu(cv)})};
  const oturt=()=>{ // kadraj: poz ve boya göre başlangıç
    const alt=-7.75,ust=K.tepe+.7,yatay=D.boy=='yatay';D.x=0;D.yari=(ust-alt)/2*(D.boy=='dikey'?1.32:1.06);if(yatay)D.yari=Math.min(D.yari,3.1);D.y=yatay?ust-D.yari+.1:(ust+alt)/2};
  const yukle=async(kadraj)=>{const n=++sira;$('.f-yuk').hidden=false;$('.f-cek').disabled=true;uyar();
    try{const P=POZ[D.poz],b=await pozKur({T,kur,S:S0,poz:D.poz,ek:{a:D.poz=='kahkaha'?'kahkaha':undefined,yas:D.poz=='kahkaha'}});if(n!=sira||kapandi){at(b.g);return}if(K)at(K.g);K=b;if(kadraj)oturt();$('.f-yuk').hidden=true;$('.f-yuk').textContent=t('Yükleniyor…');uyar();if(kadraj)surgu();ciz()}
    catch(e){console.error(e);if(n==sira)$('.f-yuk').textContent=t('Parça yüklenemedi, sayfayı yenile')}};
  const surgu=()=>{for(const i of ic.querySelectorAll('input[type=range]'))i.value=i.dataset.k=='yari'?-D.yari:D[i.dataset.k]};
  const SAH=SEK.flatMap(x=>x[1]).find(g=>g.k=='sahne').o;
  let kn=0;const kucukler=async()=>{const n=++kn;for(const b of[...ic.querySelectorAll('[data-p]')]){await new Promise(r=>setTimeout(r,40));if(n!=kn||kapandi)return;try{const q=await pozKur({T,kur,S:S0,poz:b.dataset.p});if(n!=kn||kapandi){at(q.g);return}const c=b.querySelector('canvas'),y=(q.tepe+.25-4.4)/2;c.getContext('2d').clearRect(0,0,c.width,c.height);cekim(q.g,{y:POZ[b.dataset.p].isk?.otur?(q.tepe-7.4)/2:y,yari:POZ[b.dataset.p].isk?.otur?2.9:3.0},c.width,c.height,c);at(q.g)}catch{}}};
  const ciziler=()=>{kn++;for(const b of el.querySelectorAll('[data-s]'))b.setAttribute('aria-selected',b.dataset.s==sek);
    if(sek=='poz'){ic.innerHTML=`<div class="kare">${Object.entries(POZ).map(([k,p])=>`<button data-p="${k}" aria-pressed="${k==D.poz}"><canvas width="180" height="180"></canvas><span>${t(p.ad)}</span>${premiumPoz(k)?ELMAS:''}</button>`).join('')}</div>`;kucukler()}
    else if(sek=='arka'){ic.innerHTML=`<div class="zem">${Object.entries(SAH).map(([k,a])=>`<button data-z="${k}" aria-pressed="${!D.ek&&k==D.sahne}"><canvas width="200" height="130"></canvas><span>${t(a)}</span>${PREMIUM.has('sahne.'+k)?ELMAS:kazanilmamis({...S0,poz:'dur',sahne:k}).some(x=>x=='sahne.'+k)?KILIT:''}</button>`).join('')}${Object.entries(EK).map(([k,[a]])=>`<button data-e="${k}" aria-pressed="${D.ek==k}"><canvas width="200" height="130"></canvas><span>${t(a)}</span></button>`).join('')}</div>`;for(const b of ic.querySelectorAll('button')){const c=b.querySelector('canvas');if(b.dataset.e)EK[b.dataset.e][1](c.getContext('2d'),200,130);else zeminCiz(c,{...S0,sahne:b.dataset.z})}}
    else{const s=(k,ad,a,b,adim=.01)=>`<h2>${t(ad)}</h2><input type="range" data-k="${k}" min="${a}" max="${b}" step="${adim}" aria-label="${t(ad)}">`;ic.innerHTML=`<h2>${t('Boy')}</h2><div class="yazi">${Object.entries(BOY).map(([k,[a]])=>`<button data-b="${k}" aria-pressed="${k==D.boy}">${t(a)}</button>`).join('')}</div>${s('yari','Yakınlık',-9,-1.1)}${s('yon','Dönüş',-3.14,3.14)}${s('egim','Kamera açısı',-.18,.6)}${s('y','Yukarı aşağı',-7,2)}${s('x','Sağa sola',-4,4)}<label class="f-an"><span>${t('Köşede baglamagram imzası')}</span><input type="checkbox" data-i ${D.imza?'checked':''}></label><div class="yazi"><button data-r>${t('Kamerayı sıfırla')}</button></div>`;surgu()}};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.s){sek=d.s;ciziler()}else if(d.p){D.poz=d.p;for(const q of ic.querySelectorAll('[data-p]'))q.setAttribute('aria-pressed',q==b);yukle((POZ[d.p].isk?.otur?1:0)!=(D.otur||0));D.otur=POZ[d.p].isk?.otur?1:0}
    else if(d.z||d.e){if(d.e)D.ek=d.e;else{D.ek='';D.sahne=d.z}for(const q of ic.querySelectorAll('button'))q.setAttribute('aria-pressed',q==b);uyar();ciz()}
    else if(d.b){D.boy=d.b;for(const q of ic.querySelectorAll('[data-b]'))q.setAttribute('aria-pressed',q==b);olc();if(K)oturt();surgu();ciz()}
    else if('r'in d){D.yon=0;D.egim=.04;if(K)oturt();surgu();ciz()}
    else if(b.classList.contains('f-geri'))kapat();else if(b.classList.contains('f-cek'))cek();else if(b.parentNode==uy)gonder({tur:'paket'})});
  ic.addEventListener('input',e=>{const i=e.target;if('i'in i.dataset)D.imza=i.checked;else D[i.dataset.k]=i.dataset.k=='yari'?-i.value:+i.value;ciz()});
  // Parmak: sağa sola çevirir, yukarı aşağı kaydırır; iki parmak ya da tekerlek yakınlaştırır
  const par=new Map();let ara=0;const uz=()=>{const[a,b]=[...par.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])},yak=k=>{D.yari=kis(D.yari*k,1.1,9);surgu();ciz()};
  alan.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;par.set(e.pointerId,[e.clientX,e.clientY]);alan.setPointerCapture(e.pointerId);if(par.size==2)ara=uz()});
  alan.addEventListener('pointermove',e=>{const p=par.get(e.pointerId);if(!p)return;par.set(e.pointerId,[e.clientX,e.clientY]);if(par.size==2){const u=uz();yak(ara/Math.max(20,u));ara=u}else if(par.size==1){let a=D.yon+(e.clientX-p[0])*.009;D.yon=Math.atan2(Math.sin(a),Math.cos(a));D.y=kis(D.y+(e.clientY-p[1])*2*D.yari/cv.clientHeight,-7,2);surgu();ciz()}});
  const birak=e=>par.delete(e.pointerId);alan.addEventListener('pointerup',birak);alan.addEventListener('pointercancel',birak);
  alan.addEventListener('wheel',e=>{e.preventDefault();yak(1+e.deltaY*.001)},{passive:false});
  const cek=()=>{const{p,k}=engel();if(!K||p.length||k.length){uyar();return}const[,w,h]=BOY[D.boy],c=document.createElement('canvas');c.width=w;c.height=h;kurgu(c);const veri=c.toDataURL('image/jpeg',.9);ciz();
    if(UY.uyg){gonder({tur:'foto',veri,en:w,boy:h});return}const a=document.createElement('a');a.href=veri;a.download='baglamagram-avatar.jpg';document.body.append(a);a.click();a.remove()};
  const tus=e=>{if(e.key=='Escape')kapat()};document.addEventListener('keydown',tus);
  const go=new ResizeObserver(()=>{olc();ciz()});
  const kapat=()=>{if(kapandi)return;kapandi=true;kn++;sira++;go.disconnect();document.removeEventListener('keydown',tus);if(K)at(K.g);el.remove();o.kapat()};
  olc();go.observe(alan);D.otur=0;ciziler();$('.f-geri').focus({preventScroll:true});await yukle(true)}
