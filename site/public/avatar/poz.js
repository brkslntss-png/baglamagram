// Poz kütüphanesi (Burak, 28 Aralık 2026): çıkartma, tepki, yazıyor resmi ve fotoğraf modu pozları tek yerde.
// ust:  avatar sayfasındaki hazır duruş (secenek.js → 'poz'; Premium olanlar PREMIUM'dan okunur, burada yazılmaz)
// isk:  iskeletle verilen duruş (poz-beden.js): otur, dusun, uzan, kalp, alkis+vur, kol: { L, R: [üst kol yönü, ön kol yönü] }, bas*
// don:  gövdenin dönüşü · esya: 'telefon' · fotoda: false ise fotoğraf modunda görünmez
// Uygulamadaki kimlikler features/messages/cikartmaListe.js ile aynı olmalı (sınama: node scripts/test-cikartma.mjs).
import {PREMIUM} from './secenek.js';
export const CIZIM=2; // çıkartmaların çizimi değişince artır: uygulamadaki CIZIM ile birlikte; herkesinki bir kez yeniden çizilir
export const POZ={
  dur:{ad:'Düz',ust:'dur'}, sal:{ad:'El sallayan',ust:'sal'}, saz:{ad:'Bağlama çalan',ust:'saz'},
  otur:{ad:'Oturan',isk:{otur:1}},
  begeni:{ad:'Beğenen',ust:'begeni'}, selam:{ad:'Eli göğsünde',ust:'selam'}, bel:{ad:'Eli belde',ust:'bel'}, kolbag:{ad:'Kolları bağlı',ust:'kolbag'}, cep:{ad:'Eller cepte',ust:'cep'},
  alkis:{ad:'Alkışlayan',isk:{alkis:1,vur:.72,basX:.04}},
  kucak:{ad:'Kollarını açan',isk:{kol:{L:[[.86,.02,.18],[.62,.76,.20]],R:[[-.86,.02,.18],[-.62,.76,.20]]},basX:-.06}},
  coskun:{ad:'Kolunu kaldıran',isk:{kol:{R:[[-.62,.62,.30],[-.16,.97,.12]],L:[[.62,-.62,.10],[-.62,-.30,.60]]},basX:-.08,basZ:.06}},
  kahkaha:{ad:'Kahkaha atan',isk:{kol:{L:[[.52,-.82,.10],[-.74,-.06,.62]],R:[[-.46,-.80,.30],[.72,.10,.62]]},basX:-.06,basZ:-.16,egil:.03}},
  dusun:{ad:'Düşünen',isk:{dusun:1,basZ:.10,basY:-.10}},
  gel:{ad:'Yol gösteren',isk:{kol:{R:[[-.84,-.40,.30],[-.93,.30,.22]]},basY:-.16}},
  isaret:{ad:'Parmak sallayan',isk:{kol:{R:[[-.46,-.62,.58],[-.16,.90,.36]]},basX:.05,basY:-.06}},
  eyvah:{ad:'Eyvah diyen',isk:{kol:{L:[[.66,.10,.46],[-.52,.84,.02]],R:[[-.66,.10,.46],[.52,.84,.02]]},basX:.05}},
  uyku:{ad:'Uykulu',isk:{kol:{L:[[.26,-.80,.52],[-.62,.74,.28]]},basZ:-.30,basX:.12}},
  yaz:{ad:'Mesaj yazan',isk:{kol:{L:[[.24,-.90,.36],[-.42,.34,.84]],R:[[-.24,-.90,.36],[.42,.34,.84]]},basX:.20},esya:'telefon'},
  zafer:{ad:'Sevinen',ust:'zafer'}, mik:{ad:'Şarkı söyleyen',ust:'mik'}, cay:{ad:'Çay içen',ust:'cay'}, ney:{ad:'Ney üfleyen',ust:'ney'}
};
export const premiumPoz=k=>!!POZ[k]?.ust&&PREMIUM.has('poz.'+POZ[k].ust);
// a: ağız, goz: göz şekli, sus: çevresindeki çizim, don: dönüş, kes: resmin alt sınırı (avatar birimi; yoksa belden)
export const PAKET={
  avatar:{selam:{p:'sal',a:'gulus'},aferin:{p:'alkis',a:'gulus',sus:'yildiz'},tebrikler:{p:'kucak',a:'kahkaha',sus:'konfeti'},harika:{p:'coskun',a:'kahkaha',sus:'yildiz'},kahkaha:{p:'kahkaha',a:'kahkaha',goz:'kisik',yas:1,sus:'damla'},tesekkur:{p:'selam',a:'tebessum',sus:'kalp'},calisiyorum:{p:'otur',a:'tebessum',sus:'nota'},sazim:{p:'saz',a:'gulus',sus:'nota'},derse:{p:'gel',a:'gulus'},uyku:{p:'uyku',a:'sakin',goz:'mahmur',sus:'zzz'},tamam:{p:'begeni',a:'gulus',sus:'tik'},bravo:{p:'zafer',a:'kahkaha',sus:'konfeti'},cay:{p:'cay',a:'tebessum'}},
  ozel:{akort:{p:'saz',a:'tebessum',don:.45,sus:'tik'},dumtek:{p:'alkis',a:'gulus',don:-.35,sus:'nota'},perde:{p:'eyvah',a:'saskin',sus:'unlem'},tezene:{p:'dusun',a:'saskin',sus:'soru'},bastan:{p:'kolbag',a:'sakin',sus:'nota'},usul:{p:'isaret',a:'tebessum',don:.20,sus:'unlem'},sira:{p:'selam',a:'gulus',don:-.30,sus:'yildiz'},hazir:{p:'kucak',a:'gulus',don:.25,sus:'nota'},turku:{p:'mik',a:'kahkaha',sus:'nota'},nefes:{p:'ney',a:'sakin',sus:'nota'}}
};
export const TEPKI={alkis:{p:'alkis',a:'gulus',yakin:1},gul:{p:'dur',a:'kahkaha',goz:'kisik',yuz:1,yas:1},sasir:{p:'dur',a:'saskin',goz:'iri',yuz:1},kalp:{p:'selam',a:'tebessum',yakin:1},begen:{p:'begeni',a:'gulus',yakin:1}};

// Mesaj içindeki emojiler (Burak, 29 Aralık 2026): kafa büyük, ifade abartılı (yazı içinde çok küçük görünür).
// if: [ağız köşeleri aşağı, kaş: + çatık, − üzgün] · kapali: [sağ, sol] göz (1 gülen yay, -1 uyuyan) · s: avatar seçimlerinin üstüne yazılanlar
// Premium olanlar uygulamada (features/messages/emojiListe.js); kimlikler aynı olmalı
export const EMOJI={
  kahkaha:{p:'dur',a:'kahkaha',yas:1,kapali:[1,1]}, gulen:{p:'dur',a:'gulus',s:{yanak:1.3}}, kirpma:{p:'dur',a:'gulus',kapali:[1,0],if:[0,-.03]},
  asik:{p:'dur',a:'kahkaha',s:{kalpgoz:1,gozluk:'yok',cam:'yok'}}, havali:{p:'dur',a:'tebessum',s:{gozluk:'ikon',gozlukrenk:'#15161a',cam:'#0c0d12'}},
  sasiran:{p:'dur',a:'saskin',goz:'iri',if:[0,-.05]}, dusunen:{p:'dusun',a:'sakin',if:[0,.05],el:1,sus:'soru'}, uzgun:{p:'dur',a:'sakin',goz:'dusuk',if:[.10,-.11]},
  aglayan:{p:'dur',a:'saskin',kapali:[-1,-1],if:[.09,-.11],yas:2}, kizgin:{p:'dur',a:'sakin',goz:'kisik',if:[.09,.12],kizar:.42}, uykulu:{p:'dur',a:'saskin',kapali:[-1,-1],sus:'zzz'},
  utanan:{p:'dur',a:'tebessum',goz:'iri',if:[0,-.05],s:{yanak:1.6},kizar:.16}, begen:{p:'begeni',a:'gulus',el:1}, alkis:{p:'alkis',a:'gulus',el:1}, selam:{p:'sal',a:'gulus',el:1}, tesekkur:{p:'selam',a:'tebessum',el:1}
};

const telefon=T=>{const g=new T.Group(),m=(w,h,d,c,z=0)=>{const q=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c,roughness:.35,metalness:.2}));q.geometry.gecici=true;q.position.z=z;return q};g.add(m(.36,.62,.05,'#22242c'),m(.31,.56,.01,'#bfe6ff',-.03));return g};

// Gülmekten gelen gözyaşı: gözlerin dış kenarında damlalar (baş ile birlikte döner)
const gozyasi=(T,g,cok)=>{let bas=null;g.traverse(q=>{if(!bas&&q.isMesh&&/^kafa\.ust/.test(q.name))bas=q.parent});if(!bas)return;
  const G=new T.SphereGeometry(1,20,16),A=G.attributes.position;G.gecici=true;for(let i=0;i<A.count;i++){const y=A.getY(i);if(y>0){const k=Math.sqrt(Math.max(0,1-y))*.9+.0;A.setX(i,A.getX(i)*k);A.setZ(i,A.getZ(i)*k);A.setY(i,y*1.7)}}G.computeVertexNormals();
  for(const e of[1,-1])for(const[X,Y,Z,b,a]of cok?[[.36,-.16,.95,.10,0],[.40,-.40,.90,.13,0],[.42,-.68,.76,.10,0]]:[[.60,-.10,.66,.105,.55],[.74,-.30,.50,.085,.85]]){const m=new T.Mesh(G,new T.MeshPhysicalMaterial({color:'#4db4ff',emissive:'#1f7fd6',emissiveIntensity:.35,roughness:.08,clearcoat:1}));m.position.set(e*X,Y,Z);m.scale.setScalar(b);m.rotation.z=e*a;bas.add(m)}};

/** Avatarı pozuyla kurar: { g: sahneye konacak grup, tepe, alt }. ek: { a: ağız, goz } */
export async function pozKur({T,kur,S,poz,ek={}}){
  const P=POZ[poz]||POZ.dur, s={...S,poz:P.ust||'dur'};if(ek.a)s.agiz=ek.a;if(ek.goz&&s.yuztip!='hoca')s.goz=ek.goz;Object.assign(s,ek.s);if(ek.kizar)s.ten='#'+new T.Color(s.ten).lerp(new T.Color('#e0301e'),ek.kizar).getHexString();if(ek.if)s.ifade=ek.if;if(ek.kapali)s.kapali=ek.kapali;
  if(P.ust){const g=await kur(s);if(ek.yas)gozyasi(T,g,ek.yas>1);return{g,tepe:g.userData.tepe,alt:-7.5}}
  // sakla: aynı yüzle arka arkaya çizilen pozlarda (çıkartmalar) iskelet bir kez kurulur; sahibi işi bitince atar
  const yuz=[ek.a,ek.goz,ek.yas].join();let b=ek.sakla?.get(yuz);const ilk=!b;
  if(ilk){const {beden}=await import('./poz-beden.js?v=1');b=await beden({T,kur,S:s,OL:1});b.sifir={...b.poz};ek.sakla?.set(yuz,b)}
  const t0=b.av.userData.tepe;b.tel?.removeFromParent();Object.assign(b.poz,b.sifir,{siddet:0});b.av.updateMatrixWorld(true);b.uygula();b.av.updateMatrixWorld(true);const y0=b.bas.getWorldPosition(new T.Vector3()).y;
  Object.assign(b.poz,P.isk);b.uygula();b.av.updateMatrixWorld(true);
  if(P.esya=='telefon'){const el=n=>b.K['dir'+n].localToWorld(new T.Vector3(n=='L'?.05:-.05,-1.12,.10)),q=telefon(T),m=el('L').add(el('R')).multiplyScalar(.5);b.g0.worldToLocal(m);q.position.copy(m).add(new T.Vector3(0,.16,.06));q.rotation.x=-.55;b.g0.add(q);b.tel=q}
  if(ek.yas&&ilk)gozyasi(T,b.av);
  const g=new T.Group();g.add(b.av);const y1=b.bas.getWorldPosition(new T.Vector3()).y;
  // yerdeki yumuşak gölge iskelette gizlidir; geri getirilir
  b.g0.traverse(q=>{if(q.isMesh&&!q.name&&q.geometry.type=='PlaneGeometry')q.visible=true});
  return{g,tepe:t0+y1-y0,alt:-7.5,sakli:!!ek.sakla}}

// ── Çıkartmanın çevresindeki çizimler (512 birimlik kare) ──
const yaz=(x,m,X,Y,b,c,a=0)=>{x.save();x.translate(X,Y);x.rotate(a);x.font=`900 ${b}px Figtree,system-ui,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=b*.26;x.strokeStyle='#fff';x.strokeText(m,0,0);x.fillStyle=c;x.fillText(m,0,0);x.restore()};
const yol=(x,f,X,Y,o,c,a=0)=>{x.save();x.translate(X,Y);x.rotate(a);x.scale(o,o);x.beginPath();f(x);x.closePath();x.lineJoin='round';x.lineWidth=14/o;x.strokeStyle='#fff';x.stroke();x.fillStyle=c;x.fill();x.restore()};
const yildiz=x=>{for(let i=0;i<10;i++){const r=i%2?.45:1,a=-Math.PI/2+i*Math.PI/5;x[i?'lineTo':'moveTo'](r*Math.cos(a),r*Math.sin(a))}}, kalp=x=>{x.moveTo(0,.9);x.bezierCurveTo(-1.5,-.1,-.8,-1.15,0,-.42);x.bezierCurveTo(.8,-1.15,1.5,-.1,0,.9)};
const nota=x=>{x.ellipse(-.35,.62,.42,.30,-.35,0,7);x.moveTo(-.02,.6);x.lineTo(-.02,-.95);x.quadraticCurveTo(.62,-.62,.52,.10);x.quadraticCurveTo(.40,-.34,.16,-.36);x.lineTo(.16,.6)}, tik=x=>{x.moveTo(-1,.05);x.lineTo(-.62,-.32);x.lineTo(-.24,.08);x.lineTo(.62,-.78);x.lineTo(1,-.40);x.lineTo(-.24,.86)};
const damla=x=>{x.moveTo(0,-1.5);x.bezierCurveTo(.35,-.7,.95,-.2,.95,.45);x.bezierCurveTo(.95,1.25,-.95,1.25,-.95,.45);x.bezierCurveTo(-.95,-.2,-.35,-.7,0,-1.5)};
const SUS={
  yildiz:x=>{yol(x,yildiz,70,120,44,'#f7b733',-.2);yol(x,yildiz,446,88,34,'#f7b733',.25);yol(x,yildiz,458,250,24,'#ff8a5c',.1)},
  kalp:x=>{yol(x,kalp,72,130,40,'#e8445a',-.2);yol(x,kalp,446,92,30,'#e8445a',.22);yol(x,kalp,62,250,20,'#ff8fa3',.1)},
  nota:x=>{yol(x,nota,66,126,48,'#2f6fd0',-.12);yol(x,nota,450,100,40,'#d8453e',.15);yol(x,nota,464,236,28,'#1f9a8f',.05)},
  konfeti:x=>{const C=['#e8445a','#2f6fd0','#f7b733','#1f9a8f','#7a5ae0'];[[52,70],[100,38],[34,160],[78,214],[420,36],[466,84],[438,150],[482,204],[160,26],[350,24],[28,280],[486,290]].forEach(([X,Y],i)=>{x.save();x.translate(X,Y);x.rotate(i*1.3);x.fillStyle=C[i%5];if(i%3)x.fillRect(-13,-6,26,12);else{x.beginPath();x.arc(0,0,9,0,7);x.fill()}x.restore()})},
  damla:x=>{for(const[X,Y,o,a]of[[92,150,26,1.0],[60,226,19,1.25],[420,150,26,-1.0],[452,226,19,-1.25]])yol(x,damla,X,Y,o,'#4db4ff',a)},
  zzz:x=>{yaz(x,'Z',402,150,84,'#5b6fd6',-.12);yaz(x,'z',452,84,62,'#5b6fd6',.10);yaz(x,'z',480,34,42,'#5b6fd6',-.05)},
  tik:x=>yol(x,tik,440,110,48,'#2fa85a'), unlem:x=>yaz(x,'!',452,110,130,'#e0483a',.14), soru:x=>yaz(x,'?',452,104,124,'#7a5ae0',.14)
};

// WebP desteklemeyen tarayıcıda (Safari) saydam PNG büyük olur: 128 renge indirilmiş PNG yazılır
const crcT=[...Array(256)].map((_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^c>>>1:c>>>1;return c>>>0});
export async function kucukPng(cv,renk=128){const w=cv.width,h=cv.height,D=cv.getContext('2d').getImageData(0,0,w,h).data,N=w*h;
  // ön çarpımlı renkler (saydam kenarda siyahlık olmasın diye alfa da bir eksendir)
  const say=new Map();for(let i=0;i<N;i++){const a=D[i*4+3]<8?0:D[i*4+3],k=a?((D[i*4]>>3)<<15|(D[i*4+1]>>3)<<10|(D[i*4+2]>>3)<<5|a>>3)+1:0;const e=say.get(k);if(e){e[0]++;for(let j=0;j<4;j++)e[j+1]+=D[i*4+j]}else say.set(k,[1,D[i*4],D[i*4+1],D[i*4+2],a])}
  say.delete(0);const P=[...say].map(([k,e])=>({k,n:e[0],c:[1,2,3,4].map(j=>e[j]/e[0])}));let K=P.length?[P]:[];
  const olcu=q=>{let en=0,ek=0;for(let j=0;j<4;j++){let a=1e9,b=-1;for(const p of q){a=Math.min(a,p.c[j]);b=Math.max(b,p.c[j])}if(b-a>en){en=b-a;ek=j}}return[en*Math.sqrt(q.reduce((t,p)=>t+p.n,0)),ek]};
  K=K.map(q=>({q,o:olcu(q)}));while(K.length<renk-1){K.sort((a,b)=>b.o[0]-a.o[0]);const u=K[0];if(!u||u.q.length<2||!u.o[0])break;K.shift();const j=u.o[1];u.q.sort((a,b)=>a.c[j]-b.c[j]);const top=u.q.reduce((t,p)=>t+p.n,0);let t=0,i=0;while(i<u.q.length-1&&t+u.q[i].n<=top/2)t+=u.q[i++].n;i=Math.max(1,i);for(const q of[u.q.slice(0,i),u.q.slice(i)])K.push({q,o:olcu(q)})}
  const pal=[[0,0,0,0]],yer=new Map([[0,0]]);for(const{q}of K){const n=q.reduce((t,p)=>t+p.n,0);pal.push([0,1,2,3].map(j=>Math.round(q.reduce((t,p)=>t+p.c[j]*p.n,0)/n)));for(const p of q)yer.set(p.k,pal.length-1)}
  const ham=new Uint8Array((w+1)*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,a=D[i*4+3]<8?0:D[i*4+3];ham[y*(w+1)+x+1]=yer.get(a?((D[i*4]>>3)<<15|(D[i*4+1]>>3)<<10|(D[i*4+2]>>3)<<5|a>>3)+1:0)}
  const z=new Uint8Array(await new Response(new Blob([ham]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());
  const par=(t,d)=>{const o=new Uint8Array(12+d.length),v=new DataView(o.buffer);v.setUint32(0,d.length);for(let i=0;i<4;i++)o[4+i]=t.charCodeAt(i);o.set(d,8);let c=~0;for(let i=4;i<8+d.length;i++)c=crcT[(c^o[i])&255]^c>>>8;v.setUint32(8+d.length,~c>>>0);return o};
  const ih=new Uint8Array(13),v=new DataView(ih.buffer);v.setUint32(0,w);v.setUint32(4,h);ih.set([8,3,0,0,0],8);
  const B=[new Uint8Array([137,80,78,71,13,10,26,10]),par('IHDR',ih),par('PLTE',new Uint8Array(pal.flatMap(c=>c.slice(0,3)))),par('tRNS',new Uint8Array(pal.map(c=>c[3]))),par('IDAT',z),par('IEND',new Uint8Array(0))];
  let m='';for(const b of B)for(let i=0;i<b.length;i+=4096)m+=String.fromCharCode(...b.subarray(i,i+4096));return'data:image/png;base64,'+btoa(m)}
const resim=async(c,k=.82)=>{const u=c.toDataURL('image/webp',k);return u.startsWith('data:image/webp')?u:kucukPng(c)};

/** Bir pozu saydam kareye çizer. cek(g, y, yari, n): avatar.js'in çizicisi (merkez yüksekliği, yarım boy, piksel) → tuval */
async function kare({kurP,at,cek,s,n,kenar,sakla}){const{g,tepe,sakli}=await kurP(s.p,{a:s.a,goz:s.goz,yas:s.yas,s:s.s,if:s.if,kapali:s.kapali,kizar:s.kizar,sakla:s.if||s.s||s.kapali?undefined:sakla}),ev=POZ[s.p];
  g.rotation.y=s.don||0;let ust,alt;
  if(s.emoji){ust=tepe+.08;alt=s.p=='alkis'||s.p=='begeni'||s.p=='selam'?-2.72:s.el?-2.35:-1.38}else if(s.yuz){ust=tepe+.10;alt=-1.75}else{ust=(s.p=='zafer'?Math.max(tepe,1.25):tepe)+.22;alt=ev.isk?.otur?-7.62:s.p=='saz'?-4.35:s.yakin?-3.05:-4.05}
  const yari=Math.max((ust-alt)/2,s.emoji?(s.p=='sal'?1.9:1.22):0,s.p=='saz'||s.p=='zafer'||s.p=='kucak'?2.95:s.p=='gel'?3.2:0),b=cek(g,alt+yari,yari,n);if(!sakli)at(g);
  const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');
  // çıkartma kenarı: beyaz çevre
  if(kenar){const m=document.createElement('canvas');m.width=m.height=n;const y=m.getContext('2d');y.drawImage(b,0,0);y.globalCompositeOperation='source-in';y.fillStyle='#fff';y.fillRect(0,0,n,n);const r=n*.016;for(let i=0;i<20;i++){const a=i/20*Math.PI*2;x.drawImage(m,r*Math.cos(a),r*Math.sin(a))}}
  if(s.sus){x.save();x.scale(n/512,n/512);SUS[s.sus](x);x.restore()}
  x.drawImage(b,0,0);return c}

/** Bütün çıkartmalar, tepkiler ve yazıyor resmi: { yaz, t, paket: { avatar, ozel, emoji } } */
export async function cikartmalar(o){
  // Portalda bu sayfa uygulamayla aynı iş parçacığındadır: resimler arasında uygulamaya soluk verilir
  const nefes=()=>new Promise(r=>setTimeout(()=>window.requestIdleCallback?requestIdleCallback(r,{timeout:1500}):r(),160)),t={},paket={avatar:{},ozel:{},emoji:{}};
  o={...o,sakla:new Map()};
  const yaz=await resim(await kare({...o,s:{p:'yaz',a:'tebessum'},n:128,kenar:true}));
  for(const k in TEPKI){t[k]=await resim(await kare({...o,s:TEPKI[k],n:112}));await nefes()}
  for(const p in PAKET)for(const k in PAKET[p]){paket[p][k]=await resim(await kare({...o,s:PAKET[p][k],n:256,kenar:true}));await nefes()}
  for(const k in EMOJI){paket.emoji[k]=await resim(await kare({...o,s:{...EMOJI[k],emoji:1},n:136,kenar:true}),.7);await nefes()}
  for(const b of o.sakla.values())o.at(b.av);
  return{yaz,t,paket}}
