// Saz evinin oyun masası: tavla ve Türk daması. Tavlanın penceresi tuvale çizilir; masadaki taşlar 3B'dir (ev-tahta.js).
// Rakip bilgisayar, aynı telefondaki ikinci kişi ya da masanın öbür yanında oturan misafirdir (O.ag).
// Misafirle oyunda iki cihaz aynı oyunu kendi yürütür; yalnız sırası gelenin zarı ve hamleleri tek sayı (yük) olarak gider, ev.js taşır.
import {t} from './dil.js';
export const BOY=720;

// ── Türk daması: 8×8; taş ileri ve yana bir kare gider, yakınındaki taşı atlayarak alır. Almak zorunlu, en çok taş alan yol oynanır.
// Dama (son sıraya varan ya da tek kalan taş) dört yöne dilediği kadar gider; arası boş taşı uzaktan alır, ardındaki boş karelerden dilediğine konar. +1/+2 ben (yukarı), -1/-2 rakip (aşağı).
const DY=[[0,-1],[0,1],[-1,0],[1,0]];
export const damaKur=()=>Array.from({length:64},(_,i)=>{const y=i>>3;return y==1||y==2?-1:y==5||y==6?1:0});
// Tek taşı kalan tarafın taşı, nerede olursa olsun dama olur (Burak, 2 Ocak 2027)
const sonTas=h=>{for(const s of[1,-1]){let n=0,y=0;h.son.forEach((v,i)=>{if(v*s>0){n++;y=i}});if(n==1&&Math.abs(h.son[y])==1){h.son=h.son.slice();h.son[y]=2*s}}};
export function damaHamle(b,s){
  const al=[],duz=[];const ic=(x,y)=>x>=0&&y>=0&&x<8&&y<8;
  const ara=(b,x,y,yol,alinan,gel)=>{const p=b[y*8+x],d=Math.abs(p)==2;let var_=false;
    for(const[dx,dy]of DY){if(!d&&dy==s)continue;if(gel&&d&&dx==-gel[0]&&dy==-gel[1])continue;let X=x+dx,Y=y+dy;if(d)while(ic(X,Y)&&!b[Y*8+X]){X+=dx;Y+=dy}
      if(!ic(X,Y)||b[Y*8+X]*s>=0)continue;const r=Y*8+X;let A=X+dx,B=Y+dy;while(ic(A,B)&&!b[B*8+A]){const c=b.slice();c[y*8+x]=0;c[r]=0;c[B*8+A]=p;var_=true;ara(c,A,B,[...yol,B*8+A],alinan+1,[dx,dy]);if(!d)break;A+=dx;B+=dy}}
    if(!var_&&alinan)al.push({yol,alinan,son:b})};
  for(let i=0;i<64;i++)if(b[i]*s>0){const x=i%8,y=i>>3;ara(b,x,y,[i],0,null);
    for(const[dx,dy]of DY){const d=Math.abs(b[i])==2;if(!d&&dy==s)continue;let X=x+dx,Y=y+dy;while(ic(X,Y)&&!b[Y*8+X]){const c=b.slice();c[i]=0;c[Y*8+X]=b[i];duz.push({yol:[i,Y*8+X],alinan:0,son:c});if(!d)break;X+=dx;Y+=dy}}}
  let L=duz;if(al.length){const m=Math.max(...al.map(a=>a.alinan));L=al.filter(a=>a.alinan==m)}
  for(const h of L){const i=h.yol.at(-1);if(Math.abs(h.son[i])==1&&(i>>3)==(s>0?0:7)){h.son=h.son.slice();h.son[i]=2*s}if(h.alinan)sonTas(h)}return L}
const damaPuan=b=>{let p=0;for(let i=0;i<64;i++)if(b[i]){const s=Math.sign(b[i]);p+=s*(Math.abs(b[i])==2?5:1+.04*(s>0?6-(i>>3):(i>>3)-1))}return p};
/** Hamleleri tek tek dener; her çağrı birine bakar, bitince hamleyi verir (ekran donmasın diye bölünür) */
export function damaDusun(b,s,der=4){const ara=(b,s,d,a,c)=>{if(!d)return s*damaPuan(b);const L=damaHamle(b,s);if(!L.length)return-100-d;for(const h of L){const v=-ara(h.son,-s,d-1,-c,-a);if(v>a)a=v;if(a>=c)break}return a};
  let en=-1e9,S=[],i=0;const L=damaHamle(b,s);if(L.length<2)return()=>L[0];return()=>{const h=L[i++],v=-ara(h.son,-s,der-1,-1e9,.06-en)+Math.random()*.06;if(v>en){en=v;S=h}return i<L.length?null:S}}

// ── Tavla: hane 0–23. Ben 23'ten 0'a yürür, evim 0–5; rakip tersine. b: {h[24], kirik[2], toplanan[2]}; sıra 0 ben, 1 rakip
export const tavlaKur=()=>{const h=Array(24).fill(0);h[23]=2;h[12]=5;h[7]=3;h[5]=5;h[0]=-2;h[11]=-5;h[16]=-3;h[18]=-5;return{h,kirik:[0,0],top:[0,0]}};
const kopya=b=>({h:b.h.slice(),kirik:b.kirik.slice(),top:b.top.slice()});
const tek=(b,w,z)=>{ // tek zarla oynanabilecek [nereden, nereye] (kırık: -1, toplama: 99)
  const s=w?-1:1,L=[],acik=i=>b.h[i]*s>=-1;if(b.kirik[w]){const i=w?z-1:24-z;return acik(i)?[[-1,i]]:[]}
  let ev=true;for(let i=0;i<24;i++)if(b.h[i]*s>0&&(w?i<18:i>5))ev=false;
  for(let i=0;i<24;i++)if(b.h[i]*s>0){const n=i-s*z;if(n>=0&&n<24){if(acik(n))L.push([i,n])}else if(ev){const u=w?24-i:i+1;let geri=false;for(let j=0;j<24;j++)if(b.h[j]*s>0&&(w?24-j:j+1)>u)geri=true;if(u==z||!geri)L.push([i,99])}}return L};
const oyna=(b,w,[a,n])=>{const s=w?-1:1,c=kopya(b);if(a<0)c.kirik[w]--;else c.h[a]-=s;if(n==99)c.top[w]++;else{if(c.h[n]*s<0){c.h[n]=0;c.kirik[1-w]++}c.h[n]+=s}return c};
// Bütün zarları (olmazsa en çoğunu, tek zar oynanıyorsa büyüğünü) kullanan yollar
export function tavlaYol(b,w,Z){let en=0,L=[];const G=new Set();const ara=(b,Z,yol)=>{const k=b.h+'|'+b.kirik+'|'+Z;if(yol.length&&G.has(k+yol[0]))return;G.add(k+yol[0]);let var_=false;for(const z of new Set(Z)){const K=Z.slice();K.splice(K.indexOf(z),1);for(const m of tek(b,w,z)){var_=true;ara(oyna(b,w,m),K,[...yol,[...m,z]])}}if(!var_&&yol.length){if(yol.length>en){en=yol.length;L=[]}if(yol.length==en)L.push({yol,son:b})}};
  ara(b,Z,[]);if(en==1&&Z.length==2){const m=Math.max(...L.map(h=>h.yol[0][2]));L=L.filter(h=>h.yol[0][2]==m)}return L}
const tavlaPuan=(b,w)=>{const s=w?-1:1;let p=b.top[w]*6+b.kirik[1-w]*9-b.kirik[w]*9;for(let i=0;i<24;i++){const n=b.h[i]*s,u=w?24-i:i+1;if(n>0){p-=n*u*.16;if(n==1){let r=0;for(let j=0;j<24;j++)if(b.h[j]*s<0){const d=(j-i)*-s;if(d>0&&d<12)r+=d<7?1.4:.5}p-=Math.min(4,r)*(25-u)*.07}else if(u<8)p+=1.4}}return p};
export const tavlaAkil=(b,w,Z)=>{let e=-1e9,S=null;for(const h of tavlaYol(b,w,Z)){const v=tavlaPuan(h.son,w)+Math.random()*.1;if(v>e){e=v;S=h}}return S};

// Taşların tahtadaki yerleri (720'lik ölçü): w taraf, d dama mı, k kaçıncı kat
const KEN=36,KR=(BOY-2*KEN)/8,hane=i=>{const ust=i>11,k=ust?i-12:11-i;return{x:44+k*48+(k>5?56:0)+24,ust}}; // sağ alt benim evim
export const kare8=i=>[KEN+(i%8+.5)*KR,KEN+((i>>3)+.5)*KR];
export const taslarOf=(tur,b)=>{const L=[];if(tur=='dama'){b.forEach((v,i)=>{if(v){const[X,Y]=kare8(i);L.push({X,Y,w:v<0?1:0,d:Math.abs(v)==2,k:0})}});return L}
  for(let i=0;i<24;i++){const{x:X,ust}=hane(i);for(let j=0;j<Math.abs(b.h[i]);j++)L.push({X,Y:(ust?60:660)+(ust?1:-1)*(j%5)*44,w:b.h[i]<0?1:0,k:j/5|0})}
  for(const w of[0,1]){for(let j=0;j<b.kirik[w];j++)L.push({X:360,Y:w?300-j%5*42:420+j%5*42,w,k:j/5|0});for(let j=0;j<b.top[w];j++)L.push({X:704,Y:w?60+j%5*44:660-j%5*44,w,k:j/5|0})}return L};
export const basla=tur=>taslarOf(tur,tur=='dama'?damaKur():tavlaKur());
const damarla=(x,X,Y,w,h,r)=>{x.fillStyle=r;x.fillRect(X,Y,w,h);x.strokeStyle='rgba(50,20,5,.13)';x.lineWidth=2;for(let i=5;i<h;i+=11){x.beginPath();x.moveTo(X,Y+i);x.bezierCurveTo(X+w*.3,Y+i+5,X+w*.6,Y+i-5,X+w,Y+i+2);x.stroke()}};
/** Taşsız tahta: masadaki 3B tahtanın yüzü de budur */
export const zemin=(tur,x)=>{damarla(x,0,0,BOY,BOY,'#6b3a1e');
  if(tur=='dama'){damarla(x,KEN,KEN,8*KR,8*KR,'#e0b67c');x.strokeStyle='#4a2412';x.lineWidth=3;for(let i=0;i<9;i++){x.beginPath();x.moveTo(KEN+i*KR,KEN);x.lineTo(KEN+i*KR,KEN+8*KR);x.moveTo(KEN,KEN+i*KR);x.lineTo(KEN+8*KR,KEN+i*KR);x.stroke()}return}
  damarla(x,36,36,300,648,'#d9a866');damarla(x,384,36,300,648,'#d9a866');for(let i=0;i<24;i++){const{x:X,ust}=hane(i),y0=ust?36:684,e=ust?1:-1;x.fillStyle=i%2?'#7c2a20':'#f3dfb4';x.strokeStyle='#5c2c12';x.lineWidth=2;x.beginPath();x.moveTo(X-23,y0);x.lineTo(X+23,y0);x.lineTo(X,y0+e*250);x.closePath();x.fill();x.stroke()}};

// ── Ekran ──
export function oyunMasasi(){
  const c=document.createElement('canvas');c.width=c.height=BOY;const x=c.getContext('2d');let O=null,degisti=()=>{},zam=0;
  const tas=(X,Y,r,ben,dama,isik)=>{x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.arc(X+2,Y+5,r,0,7);x.fill();const g=x.createRadialGradient(X-r*.3,Y-r*.4,2,X,Y,r);g.addColorStop(0,ben?'#fffaf0':'#7a3b2a');g.addColorStop(1,ben?'#d9c49a':'#38130c');x.fillStyle=g;x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.lineWidth=3;x.strokeStyle=ben?'#b99d6b':'#1d0805';for(const k of[1,.66]){x.beginPath();x.arc(X,Y,r*k-1,0,7);x.stroke()}
    if(dama){x.fillStyle='#f0b93a';x.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,q=i%2?r*.55:r*.34;x.lineTo(X+Math.cos(a)*q,Y+Math.sin(a)*q)}x.fill()}if(isik){x.lineWidth=7;x.strokeStyle='#37c871';x.beginPath();x.arc(X,Y,r+3,0,7);x.stroke()}};
  const nokta=(X,Y,r=13)=>{x.fillStyle='#37c871';x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.stroke()};
  const K=KEN,D=KR,yerT=hane;
  const ciz=()=>{if(O?.tur=='tavla'){zemin('tavla',x);cizT()}degisti()}; // damanın penceresi yok: doğrudan masada oynanır
  const cizT=()=>{const b=O.b,cv=O.ag?.s||0,yT=i=>yerT(cv?23-i:i);
    const L=O.bitti||!benim()||!O.Z.length?[]:O.adim,sec=O.sec;
    for(let i=0;i<24;i++){const n=Math.abs(b.h[i]),{x:X,ust}=yT(i),e=ust?1:-1,ar=n>5?200/(n-1):44;for(let k=0;k<n;k++)tas(X,(ust?60:660)+e*k*ar,21,b.h[i]>0,0,k==n-1&&(sec==null?L.some(m=>m[0]==i):sec==i));if(sec!=null&&L.some(m=>m[0]==sec&&m[1]==i))nokta(X,(ust?60:660)+e*Math.min(n,5)*44)}
    for(const w of[0,1])for(let k=0;k<b.kirik[w];k++)tas(360,w!=cv?300-k*40:420+k*40,20,!w,0,!k&&L.some(m=>m[0]==-1)&&w==O.sira&&1);
    x.fillStyle='#fff3d6';x.font='800 24px Figtree,system-ui';x.textAlign='center';x.fillText(b.top[1-cv],702,50);x.fillText(b.top[cv],702,688);if(sec!=null&&L.some(m=>m[0]==sec&&m[1]==99))nokta(702,650,15);
    O.atilan.forEach((z,i)=>{const X=O.sira!=cv?180+i*70:500+i*70,Y=360;x.fillStyle='#fffdf6';x.beginPath();x.roundRect(X-26,Y-26,52,52,11);x.fill();x.fillStyle='#1c1210';const P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,1],[-1,1],[1,-1]],5:[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],6:[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]}[z];for(const[a,c]of P){x.beginPath();x.arc(X+a*14,Y+c*14,5,0,7);x.fill()}})};
  const benim=()=>O.ag?O.sira==O.ag.s:O.iki||O.sira==0, isim=w=>O.ag?O.ag.ad:O.iki?w?t('Koyu taşlar'):t('Açık taşlar'):w?t('Çırak'):t('Sen');
  const de=()=>O.bitti||(O.tur=='tavla'&&!O.Z.length&&benim()&&!O.bekle?(O.iki?isim(O.sira)+': ':'')+t('Zar at'):O.mesaj||(benim()?(O.iki?isim(O.sira)+': ':'')+t('Sıra sende'):O.ag?t('Sıra: {ad}').replace('{ad}',O.ag.ad):t('Çırak düşünüyor…')));
  let hazir=()=>true; // Çırak, oyuncu izlemeye hazır olmadan oynamaz
  const sonra=(f,ms)=>{clearTimeout(zam);zam=setTimeout(()=>{if(O&&!O.ag&&!benim()&&!hazir())sonra(f,150);else f()},ms)};
  const bitir=w=>{const m=O.tur=='tavla'&&!O.b.top[1-w];O.bitti=w<0?t('Berabere!'):(O.ag&&w==O.ag.s?t('Kazandın! Eline sağlık.'):O.iki||O.ag?t('{ad} kazandı!').replace('{ad}',isim(w)):w?t('Çırak kazandı. Bir daha?'):t('Kazandın! Eline sağlık.'))+(m?' '+t('Mars!'):'')};
  // Misafirle oyun: yük = tavlada zarlar + oynanan taşlar (sırası boyunca büyür), damada hamlenin listedeki yeri + 1. O.n kaçıncı sıra.
  const ver=p=>{if(!O.ag||O.sira!=O.ag.s)return;O.ag.p=p;O.ag.pn=O.n;O.ag.yolla()};
  const yukT=()=>{let u=0;for(const[a,,z]of O.adet.slice().reverse())u=u*150+(a+1)*6+z-1;return(u*37+(O.atilan[0]-1)*6+O.atilan[1])*5+O.adet.length};
  const al=m=>{if(!O?.ag||O.bitti||O.bekle||m.n!=O.n||O.sira==O.ag.s||!m.p)return;
    if(O.tur=='dama'){const h=O.L[m.p-1];if(h)oynaD(h);return}
    const k=m.p%5,zr=Math.floor(m.p/5)%37;let u=Math.floor(m.p/185);if(!zr)return;if(!O.Z.length)zar([Math.floor((zr-1)/6)+1,(zr-1)%6+1]);
    const n=O.n,S=[];for(let i=0;i<k;i++){const q=u%150;u=Math.floor(u/150);S.push([Math.floor(q/6)-1,q%6+1])}
    for(let i=O.adet.length;i<k&&O.n==n&&!O.bitti&&!O.bekle;i++){const h=O.adim.find(a=>a[0]==S[i][0]&&a[2]==S[i][1]);if(!h)return;oynaT(h)}};
  // dama akışı (O.ara: çoklu almada oyuncunun dokunduğu ara kareler)
  const yolda=()=>O.L.filter(h=>h.yol[0]==O.sec&&O.ara.every((a,j)=>h.yol[j+1]==a));
  const siraD=()=>{const s=O.sira?-1:1;O.sec=null;O.ara=[];O.L=damaHamle(O.b,s);const B=O.b.filter(v=>v>0),R=O.b.filter(v=>v<0);if(B.length==1&&R.length==1&&!O.L[0]?.alinan)bitir(-1);else if(!O.L.length)bitir(1-O.sira);ciz();if(!O.bitti&&!O.ag&&!benim())sonra(()=>{const f=damaDusun(O.b,-1,O.b.filter(Boolean).length<10?5:4),bir=()=>{const t=performance.now();let h;do h=f();while(!h&&performance.now()-t<6);if(h)oynaD(h);else sonra(bir,0)};bir()},900)};
  const oynaD=h=>{ver(O.L.indexOf(h)+1);O.n++;O.b=h.son;O.iz=h.yol;O.kim=O.sira;O.sira=1-O.sira;siraD()};
  // tavla akışı
  const adimlar=()=>{const L=tavlaYol(O.b,O.sira,O.Z);O.adim=L.map(h=>h.yol[0]);return L.length};
  const gecT=()=>{O.n++;O.adet=[];O.Z=[];O.sira=1-O.sira;O.sec=null;O.bekle=0;O.mesaj='';ciz();if(!O.bitti&&!O.ag&&!benim())sonra(()=>zar(),700)};
  const zar=at=>{if(O.Z.length||O.bitti||O.bekle)return;const[a,z]=at||[1+Math.random()*6|0,1+Math.random()*6|0];O.atilan=[a,z];O.zn=(O.zn||0)+1;O.Z=a==z?[a,a,a,a]:[a,z];O.mesaj='';O.sec=null;ver(yukT());if(!adimlar()){O.mesaj=t('Oynayacak yer yok');O.bekle=1;O.Z=[];ciz();sonra(gecT,1500);return}ciz();if(!O.ag&&!benim()){const h=tavlaAkil(O.b,O.sira,O.Z);let i=0;const bir=()=>{O.kim=O.sira;O.b=oyna(O.b,O.sira,h.yol[i++]);if(O.b.top[O.sira]==15){bitir(O.sira);ciz();return}ciz();sonra(i<h.yol.length?bir:gecT,350)};sonra(bir,600)}};
  const oynaT=m=>{O.kim=O.sira;O.adet.push(m);ver(yukT());O.b=oyna(O.b,O.sira,m);O.Z.splice(O.Z.indexOf(m[2]),1);O.sec=null;if(O.b.top[O.sira]==15){bitir(O.sira);ciz();return}if(!O.Z.length||!adimlar())gecT();else{if(O.b.kirik[O.sira]&&benim())O.sec=-1;ciz()}};
  const dokun=(X,Y,ham)=>{if(!O||O.bitti||!benim())return;
    if(O.tur=='dama'){let i=(Math.floor((Y-K)/D))*8+Math.floor((X-K)/D);if(X<K||Y<K||X>K+8*D||Y>K+8*D)return;if(O.ag?.s&&!ham)i=63-i;const y=yolda(),n=O.ara.length+1,h=O.sec!=null&&y.find(h=>h.yol.length==n+1&&h.yol[n]==i)||O.sec!=null&&y.find(h=>h.yol.at(-1)==i);if(h)return oynaD(h);
      // çoklu almada aradaki kareye dokununca yol o kareden sürer
      if(O.sec!=null){const k=y.find(h=>h.yol.indexOf(i,n)>0);if(k){const m=k.yol.indexOf(i,n);O.ara=k.yol.slice(1,m+1);const z=yolda();if(z.length==1)return oynaD(z[0]);ciz();return}}
      O.ara=[];O.sec=O.L.some(h=>h.yol[0]==i)?i:null;ciz();return}
    if(!O.Z.length)return zar();let n=null;if(X>684)n=99;else if(X>336&&X<384)n=-1;else{const k=X<336?Math.floor((X-44)/48):Math.floor((X-100)/48);if(k>=0&&k<12)n=Y<BOY/2?12+k:11-k;if(n!=null&&O.ag?.s)n=23-n}if(n==null)return;if(O.b.kirik[O.sira])O.sec=-1;
    const m=O.sec!=null&&O.adim.find(m=>m[0]==O.sec&&m[1]==n);if(m)return oynaT(m);const A=O.adim.filter(m=>m[0]==n);O.sec=A.length?n:O.b.kirik[O.sira]?-1:null;if(A.length&&A.every(m=>m[1]==99))return oynaT(A[0]);ciz()};
  const ac=(tur,iki,ag)=>{clearTimeout(zam);O=tur=='dama'?{tur,iki,ag,n:0,b:damaKur(),sira:0,sec:null,L:[],iz:[]}:{tur,iki,ag,n:0,adet:[],b:tavlaKur(),sira:0,sec:null,Z:[],adim:[],atilan:[]};tur=='dama'?siraD():ciz()};
  const isaret=()=>{if(!O||O.tur!='dama')return{};const B=!O.bitti&&benim(),k=i=>kare8(i);return{iz:O.iz.length?[k(O.iz[0])]:[],secilir:B&&O.sec==null?[...new Set(O.L.map(h=>h.yol[0]))].map(k):[],sec:B&&O.sec!=null?k(O.ara.at(-1)??O.sec):null,hedef:B&&O.sec!=null?[...new Set(yolda().flatMap(h=>h.yol.slice(O.ara.length+1)))].map(k):[]}};
  return{c,ac,isaret,dur:()=>{clearTimeout(zam);O=null},taslar:()=>taslarOf(O.tur,O.b),yol:()=>O.tur=='dama'&&O.iz.length?O.iz.map(kare8):null,dokun,zar:()=>zar(),de,al,ag:()=>O?.ag,sirada:()=>!!O&&!O.bitti&&benim(),dinle:f=>{degisti=f},hazirsa:f=>{hazir=f},zarVar:()=>O?.tur=='tavla'&&!O.Z.length&&benim()&&!O.bitti&&!O.bekle,tur:()=>O?.tur,iki:()=>!!O?.iki,oyun:()=>O}}
