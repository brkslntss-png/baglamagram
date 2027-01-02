import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {t,DIL} from './dil.js';
import {SEK,ILK,PREMIUM,ODUL,TEN,SAC,KUM,BG,FORMA,cevir,gorunur,HOCAM} from './secenek.js';
const $=s=>document.querySelector(s), sahne=$('#sahne'), mobil=matchMedia('(pointer:coarse)').matches;
// Uygulamadan açılınca ayarlar adresin # bölümünden gelir: { uyg, premium, play, dil, ust, s }
let UY={};try{if(location.hash.startsWith('#%7B'))UY=JSON.parse(decodeURIComponent(location.hash.slice(1)))}catch{}
if(globalThis.YARIS)UY.yaris=UY.iz=1; // canlı yarış sayfası (yaris.html)
const gonder=m=>{const d=JSON.stringify(m);if(window.ReactNativeWebView?.postMessage)window.ReactNativeWebView.postMessage(d);else if(parent!==window)parent.postMessage({__avatar:1,d},location.origin)};
let premium=!!UY.premium;
const eskiden=x=>!!PREMIUM.yeni?.has(x)&&!!UY.s&&UY.s[x.split('.')[0]]==x.split('.')[1]; // kayıtlı avatarında olan parça elinden alınmaz
// Burak Hoca'nın kendi yüzü yalnız onun hesabında seçenek olarak görünür (uygulama ben: true gönderir)
const BEN=UY.ben===true, gor=(c,k,v)=>gorunur(c,k,v)&&(v!='hoca'||BEN&&c=='e');
const SURUM=13; // parçalar (v/*.json) değişince artır
let S=cevir(null), gecmis=[], sek=1;
// Çalışarak kazanılanlar: acik = açılmış parçalar, ilerle = { parça: [şimdi, hedef] }. Kendi sazı: { i, agac, kapak, burgu, sedef } (Saz ilerlemesi)
const ACIK=new Set(Array.isArray(UY.acik)?UY.acik:[]), ILER=UY.ilerle||{}, SAZIM=UY.uyg?{i:Math.max(3,+UY.saz?.i||0),agac:UY.saz?.agac,kapak:UY.saz?.kapak,burgu:UY.saz?.burgu,sedef:UY.saz?.sedef}:{i:9,agac:'ardic',kapak:'ladin',burgu:'acik',sedef:'kakma'};
let hepsi=UY.hepsi===true;const kazanildi=x=>hepsi||ACIK.has(x);

// ── Parçalar: v/ilk.json başlangıç avatarı, ötekiler bölüm bölüm paketler ──
const PAKET={'kafa':'yuz','liner':'yuz','kirpik':'tel','kas':'tel','sakal':'tel','biyik':'tel','sac':'sac','toka':'sac','bas':'bas','giy':'ust','kol':'kol','kol2':'govde','govde':'govde','bacak':'govde','saz':'govde','sazim':'govde','mikrofon':'govde','esya':'govde','yaka':'aks','alt':'alt','ayak':'alt','gozluk':'aks','cam':'aks','kupe':'aks','hizma':'aks','kolye':'aks','boyun':'aks','kulaklik':'aks','canta':'aks','bilek':'aks'};
const paketler=new Map(), parca=new Map();
const paket=p=>{if(!paketler.has(p))paketler.set(p,fetch('v/'+p+'.json?v='+SURUM).then(r=>r.json()).then(a=>new Map(a.map(x=>[x.ad,x.v]))));return paketler.get(p)};
const coz=async v=>{const h=typeof v=='string'?Uint8Array.from(atob(v),c=>c.charCodeAt(0)):v, B=await new Response(new Blob([h]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const n=new DataView(B).getUint32(0,true), H=JSON.parse(new TextDecoder().decode(new Uint8Array(B,4,n))), u=new Uint8Array(B);let o=4+n;
  const i16=(N)=>{const a=new Int16Array(N);for(let i=0;i<N;i++)a[i]=u[o+i]|u[o+N+i]<<8;o+=2*N;return a};
  return H.map(m=>{ if(m.ip)return m;
    if(m.tel){const{n,P}=m,q=new Float32Array(n*P*3);const N=3*P*n,a=i16(N);for(let c=0;c<3;c++){let r=0;for(let i=0;i<n;i++){r=(r+a[(c*P)*n+i])<<16>>16;let s=r;q[(i*P)*3+c]=s/4000;for(let j=1;j<P;j++){s=(s+a[(c*P+j)*n+i])<<16>>16;q[(i*P+j)*3+c]=s/4000}}}return{...m,q}}
    const N=m.nv,P=new Float32Array(N*3),Q=new Int8Array(N*3),A=new Uint8Array(N*2),R=new Uint8Array(N*3);
    for(let c=0;c<3;c++){const a=i16(N);let s=0;for(let i=0;i<N;i++){s=(s+a[i])<<16>>16;P[i*3+c]=s/4000}}
    for(let c=0;c<3;c++)for(let i=0;i<N;i++)Q[i*3+c]=u[o+c*N+i]; o+=3*N;
    if(m.d)for(let i=0;i<N;i++)A[i*2]=255;else{for(let c=0;c<5;c++)for(let i=0;i<N;i++)c<2?A[i*2+c]=u[o+c*N+i]:R[i*3+c-2]=u[o+c*N+i];o+=5*N}
    const I=new Uint32Array(m.ni);let s=0;for(let i=0;i<m.ni;i++){s=(s+(u[o+i]|u[o+m.ni+i]<<8|u[o+2*m.ni+i]<<16|u[o+3*m.ni+i]<<24))|0;I[i]=s}o+=4*m.ni;
    // ayakkabının yalnız bir teki iner (ay), öteki aynadan
    const ik=(a,n,ay)=>{if(!m.ay)return a;const b=new a.constructor(2*a.length);b.set(a);b.set(a,a.length);if(ay)for(let i=a.length;i<b.length;i+=n)b[i]=-b[i];return b};let J=I;if(m.ay){J=new Uint32Array(2*m.ni);J.set(I);for(let i=0;i<m.ni;i+=3){J[m.ni+i]=I[i]+N;J[m.ni+i+1]=I[i+2]+N;J[m.ni+i+2]=I[i+1]+N}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(ik(P,3,1),3));g.setAttribute('normal',new T.BufferAttribute(ik(Q,3,1),3,true));g.setAttribute('kar',new T.BufferAttribute(ik(A,2),2,true));g.setAttribute('sbt',new T.BufferAttribute(ik(R,3),3,true));g.setIndex(new T.BufferAttribute(J,1));return{...m,g}})};
const paketten=async ad=>{const v=(await paket(/\.burak(\.|$)/.test(ad)?'burak':PAKET[ad.split('.')[0]])).get(ad);if(!v)throw Error('parça yok: '+ad);return v};
// Her parça kendi dosyasından iner; dosya bulunamazsa bölümün paketinden okunur
const ac=ad=>{if(!parca.has(ad)){const s=fetch('v/p/'+ad+'.bin?v='+SURUM).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).then(coz).catch(()=>paketten(ad).then(coz));parca.set(ad,s);s.catch(()=>parca.delete(ad))}return parca.get(ad)};
const ORTU=s=>s.bas=='ortu'||s.bas=='sal', KOL={tisort:'kisa',vyaka:'kisa',polo:'kisa',atlet:null,sweat:'bol',gomlek:'uzun',kotgomlek:'uzun',hoodie:'bol',kazak:'bol',yelek:'uzun',deri:'bol',kot:'bol',kolej:'bol',blazer:'bol',takim:'bol',smokin:'bol',palto:'bol',kaftan:'bol',hirka:'bol',esofmanust:'bol',kyelek:'uzun',suveter:'uzun',mont:'mont',elbise:'kisa',uzunelbise:'uzun',abiye:null,tunik:'uzun',futbol:'kisa',basket:null,uzunkol:'uzun',reglan:'uzun',hakim:'uzun',kruvaze:'bol',trenc:'bol',cepken:'bol',salopet:'kisa',pufyelek:'uzun',bindalli:'uzun'};
// başka giysinin kalıbını kullananlar
const PLT=/^(palto|kaftan|trenc)$/, KALIP={uzunkol:'tisort',reglan:'tisort',pufyelek:'mont',bindalli:'uzunelbise',kaftan:'palto',takim:'blazer',smokin:'blazer',kolej:'deri',kotgomlek:'gomlek',futbol:'tisort',basket:'atlet'}, ELB=/^(elbise|uzunelbise|abiye|bindalli)$/, TKM=/^(takim|smokin|blazer|kruvaze)$/, YKL=/^(gomlek|kotgomlek|takim|smokin|blazer|kruvaze|kyelek|suveter)$/, UST0={ozan:'yelek',sahneceket:'blazer'},ustad=v=>UST0[v]||v,ustu=s=>s.forma!='yok'?s.forma:ustad(s.ust), KLASIK=/^(takim|smokin|blazer|kruvaze|kyelek|suveter|palto|kaftan|trenc|cepken|bindalli)$/;   // klasik giyimde marka yazısı olmaz
// giysinin gövdeden kalınlığı: yakadaki rozet bu kadar öne gelir; kolye buna göre dört uzaklıktan birini kullanır
const OFS={atlet:.030,sweat:.078,hoodie:.108,kazak:.092,yelek:.112,cepken:.120,salopet:.100,deri:.125,kot:.122,kolej:.125,blazer:.135,takim:.135,smokin:.135,kruvaze:.140,kyelek:.108,suveter:.110,hirka:.116,esofmanust:.100,mont:.150,pufyelek:.150,palto:.150,kaftan:.150,trenc:.158,tunik:.055,basket:.030}, KOLV=(s,u)=>ORTU(s)||/^(mont|pufyelek)$/.test(u)?'d':/^(suveter|hoodie|esofmanust)$/.test(u)?'c':/^(sweat|kazak|salopet)$/.test(u)||PLT.test(u)?'b':'a';
// Burak Hoca'nın kendi yüzü: baş, göz, kaş ve ağız birlikte ayrı üretildi (scripts/avatar/burak.py); saçı ve sakalı yalnız bu yüze oturur
const HOCA=s=>s.yuztip=='hoca', EK=(s,k)=>s[k]!='hoca'?s[k]:HOCA(s)?'burak':{sac:'yanfade',sakal:'kisa',biyik:'dogal'}[k];
const adlar=s=>{const L=[...(HOCA(s)?['kafa.ust.burak',`kafa.alt.burak.${s.agiz}`,'liner.burak','kirpik.burak','kas.burak']:[`kafa.ust.${s.gozboy}.${s.goz}`,`kafa.alt.${s.agiz}.${s.dolgun}`,`liner.${s.gozboy}.${s.goz}.${s.liner}`,`kirpik.${s.gozboy}.${s.goz}.${s.kirpik}`,`kas.${s.gozboy}.${s.kas}`]),'govde','kol2.'+s.poz,'giy.'+(KALIP[ustu(s)]||ustu(s)),'ayak.'+s.ayak];
  const u=ustu(s),k=KOL[u]; if(k)L.push(`kol.${k}.${s.poz}`); const e=ELB.test(u); if(!e)L.push('alt.'+s.altg); if(e||/sort|etek/.test(s.altg)||/babet|terlik|mokasen|kundura|klasik/.test(s.ayak)||s.corap!='yok')L.push('bacak');
  if(s.poz=='saz')L.push(s.sazrenk=='benim'?'sazim':'saz'); if(s.poz=='mik')L.push('mikrofon'); if(s.poz=='cay'||s.poz=='ney')L.push('esya.'+s.poz); if(s.bas!='yok')L.push('bas.'+(s.bas=='kasketduz'?'kasket':s.bas));
  if(s.sac!='yok'&&!ORTU(s)){L.push('sac.'+EK(s,'sac'));if(/kuyruk|orgu/.test(s.sac))L.push('toka.'+s.sac)}
  if(s.sakal!='yok'&&s.sakal!='uc')L.push('sakal.'+EK(s,'sakal')); if(s.biyik!='yok')L.push('biyik.'+EK(s,'biyik'));
  if(s.gozluk!='yok'){L.push('gozluk.'+s.gozluk);L.push('cam.'+s.gozluk)}
  if(s.kupe!='yok'&&!ORTU(s))L.push('kupe.'+s.kupe); if(s.hizma=='var')L.push('hizma'); if(s.kolye!='yok')L.push('kolye.'+s.kolye+(s.kolye=='madalya'?'':'.'+KOLV(s,u))); if(s.yaka!='yok'&&!ORTU(s))L.push('yaka.'+s.yaka);
  if(s.bilek!='yok')L.push(`bilek.bileklik.${s.poz}`);if(s.saat!='yok')L.push(`bilek.${s.saat}.${s.poz}`); if(s.kulaklik!='yok'&&!(ORTU(s)&&s.kulaklik=='ic'))L.push('kulaklik.'+s.kulaklik); if(s.boyun!='yok'&&!ORTU(s))L.push('boyun.'+s.boyun); if(s.canta!='yok')L.push('canta.'+s.canta);
  return L};

// ── Yüz tipi ve burun: köşe gölgelendiricisinde biçim değiştirme (bütün baş parçalarına aynısı uygulanır) ──
const YUZ={oval:[1,1,1,1,1,0,0],yuvarlak:[1,1.04,1.09,1.13,1.08,-.05,.05],kare:[1.05,1.03,1.03,1.17,1.16,.0,.34],elmas:[.90,.99,1.10,.93,.80,.03,0],kalp:[1.07,1.06,1.03,.89,.76,.02,0],uzun:[.95,.94,.92,.95,.98,.12,.05],armut:[.90,.94,1.05,1.17,1.12,0,.10],dikdortgen:[1.0,1.0,.99,1.09,1.13,.09,.26],ucgen:[1.09,1.07,1.0,.86,.68,.06,0],koseli:[1.0,1.02,1.05,1.07,1.02,.05,.44],dolgun:[.99,1.05,1.17,1.18,1.06,-.03,.0],ince:[.93,.92,.90,.88,.86,.06,.0],hoca:[1,1,1,1,1,0,0]};
const BURUN={normal:[1,1,0,0],ince:[.76,.86,.0,0],kemerli:[.92,1.04,.050,-.02],kalkik:[.90,.92,-.035,.045],genis:[1.32,1.05,0,0],minik:[.80,.80,-.012,.018],kartal:[.84,1.12,.085,-.045],sivri:[.70,1.14,.010,.006]};
const DEF=`uniform float yz[7];uniform float yg;uniform vec2 yb;uniform vec3 cn;uniform vec4 bt;uniform float bb;uniform vec2 ifd;
float ge(float y){float f=yz[0];f=mix(f,yz[1],1.-smoothstep(.25,.62,y));f=mix(f,yz[2],1.-smoothstep(-.15,.25,y));f=mix(f,yz[3],1.-smoothstep(-.55,-.15,y));f=mix(f,yz[4],1.-smoothstep(-.90,-.55,y));f*=yg;return mix(f,1.,1.-smoothstep(-1.10,-.90,y));}
vec3 def(vec3 p){vec3 q=p;float a=exp(-dot(p-vec3(0.,-.14,.95),p-vec3(0.,-.14,.95))/.040);vec3 c=vec3(0.,-.13,.80);
 q=mix(q,c+(q-c)*vec3(bt.x,1.,bt.y)*bb,a);float k=exp(-pow((p.y-.05)/.10,2.)-pow(p.x/.10,2.))*step(.6,p.z);q.z+=bt.z*k;q.y+=bt.w*exp(-pow((p.y+.17)/.09,2.)-pow(p.x/.14,2.))*smoothstep(.85,1.05,p.z);
 q.y-=yz[5]*(1.-smoothstep(-.90,-.20,p.y))*smoothstep(-1.5,-1.0,p.y);
 q.x*=ge(p.y)*(1.+yz[6]*exp(-pow((p.y+.78)/.20,2.))*(1.-smoothstep(.25,.75,abs(p.x))));
 float cw=(1.-smoothstep(-.80,-.32,p.y))*smoothstep(-1.45,-1.08,p.y);q.x*=1.+(cn.x-1.)*cw;
 float on=smoothstep(.05,.55,p.z),al=exp(-pow((p.y+.98)/.30,2.));if(p.y<-.98)al=mix(al,1.,smoothstep(.30,.50,p.z));q.y-=cn.y*al*on;q.z+=cn.z*exp(-pow((p.y+.86)/.26,2.)-pow(p.x/.42,2.))*on;
 if(ifd!=vec2(0.)){float ax=abs(p.x),ug=smoothstep(.25,.55,p.z),am=exp(-pow((p.y+.57)/.15,2.))*ug;q.y+=ifd.x*am*(.55*exp(-pow(p.x/.15,2.))-smoothstep(.06,.24,ax)*(1.-smoothstep(.26,.44,ax)));q.y+=ifd.y*clamp((ax-.30)/.22,-1.,1.)*exp(-pow((p.y-.36)/.15,2.))*ug*smoothstep(.02,.10,ax);}
 float u=smoothstep(-1.35,-.85,p.y);q.y+=(q.y+1.)*(yb.x-1.)*u;q.z=-.12+(q.z+.12)*mix(1.,yb.y,u);return q;}`;
// kilo: karın, bel ve kollar yumuşakça dolgunlaşır (bütün gövde parçalarına aynı alan uygulanır)
const KILO=`uniform float kl;float kr2(float x){return x*x;}vec3 kilo(vec3 p){float g=exp(-kr2((p.y+2.90)/.82)),b=exp(-kr2((p.y+2.98)/.62)),a=smoothstep(-5.6,-3.6,p.y)*(1.-smoothstep(-3.6,-2.6,p.y)),z=p.z+.18;p.x*=1.+kl*(.20*g+.07*a+.05*smoothstep(-7.,-6.2,p.y)+.11*exp(-kr2((p.y+1.80)/.55)));p.z+=kl*(z>0.?z*(.30*g+.10*a)+.46*b*smoothstep(0.,.35,z)*exp(-kr2(p.x/.55)):z*(.18*g+.12*a));return p;}`;
const kiloJ=(p,k)=>{const E=(c,w)=>Math.exp(-(((p.y-c)/w)**2)),ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},g=E(-2.90,.82),b=E(-2.98,.62),a=ss(-5.6,-3.6,p.y)*(1-ss(-3.6,-2.6,p.y)),z=p.z+.18,x=p.x*(1+k*(.20*g+.07*a+.05*ss(-7,-6.2,p.y)+.11*E(-1.80,.55)));p.z+=k*(z>0?z*(.30*g+.10*a)+.46*b*ss(0,.35,z)*Math.exp(-((x/.55)**2)):z*(.18*g+.12*a));p.x=x;return p};
const gej=(y,s)=>{const z=YUZ[s.yuztip],ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},m=(a,b,t)=>a+(b-a)*t;let f=m(z[0],z[1],1-ss(.25,.62,y));f=m(f,z[2],1-ss(-.15,.25,y));return f*s.yuz};
const srgb=h=>{const n=parseInt(h.slice(1),16);return new T.Vector3((n>>16)/255,(n>>8&255)/255,(n&255)/255)}, KOY=(a,b,t)=>'#'+new T.Color(a).lerp(new T.Color(b),t).getHexString();
const ortak=s=>({yz:{value:s.c=='k'?YUZ[s.yuztip].map((v,i)=>v*[1,1,.99,.955,.93,1,1][i]):YUZ[s.yuztip]},yg:{value:s.yuz},yb:{value:new T.Vector2(s.yuzboy??1,s.yuzder??1)},cn:{value:new T.Vector3(s.cenegen??1,s.ceneboy??0,s.cenecik??0)},bt:{value:new T.Vector4(...BURUN[s.buruntip])},bb:{value:s.burun},ifd:{value:new T.Vector2(...(s.ifade||[0,0]))}}); // ifade: [ağız köşeleri aşağı, kaşlar çatık (+) / üzgün (−)], yalnız emojiler (poz.js)

// ── Kumaş, ten ve eşya malzemesi ──
const AGZ={gulus:[.17,.275,.70,-.500],kahkaha:[.265,.305,.74,-.490],tebessum:[0,.265,.78,-.560],sakin:[0,.225,.10,-.555],saskin:[.20,.135,0,-.52]},DDK={ince:[.040,.052],orta:[.056,.072],dolgun:[.076,.096]}, AGZH=a=>({gulus:[.150,.245,.62,-.615],kahkaha:[.225,.270,.66,-.600],tebessum:[0,.245,.45,-.668],sakin:[0,.220,.03,-.655],saskin:[.17,.125,0,-.625]})[a];
const EYE={h:[.318,.085,.147,.055],b:[.335,.10,.243,.158],g:[.328,.085,.183,.083]};
const FRAG=`
vec2 duz(vec3 p){vec3 n=abs(normalize(cross(dFdx(p),dFdy(p))));return n.z>max(n.x,n.y)?p.xy:n.x>n.y?vec2(p.z+.3,p.y):vec2(p.x,p.z);}
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float dudak=0.;uniform vec4 ag;uniform vec2 dk;
float dudakM(vec3 p){float u=clamp(abs(p.x)/ag.y,0.,1.),x=p.x;float mid=ag.w+ag.z*x*x,B=mid-ag.x*sqrt(1.-u*u)*(1.-pow(u,6.));if(ag.z==0.)mid=ag.w+ag.x*.35*sqrt(1.-u*u);
 float yay=1.-.24*exp(-pow(x/.040,2.))+.10*exp(-pow((abs(x)-.085)/.045,2.));float top=mid+dk.x*pow(1.-pow(u,2.4),.75)*yay,bot=B-dk.y*pow(1.-pow(u,2.8),.65);
 float e=max(fwidth(p.y)*1.2,.004);return smoothstep(bot-e,bot+e,p.y)*(1.-smoothstep(top-e,top+e,p.y))*step(abs(x),ag.y)*step(.45,p.z)*(1.-clamp((vF.r)*5.,0.,1.));}
float nokta(vec2 p,float r){vec2 i=floor(p),f=fract(p)-.5;vec2 o=vec2(hs(i),hs(i+7.))-.5;return 1.-smoothstep(r*.5,r,length(f-o*.6));}
float ns3(vec3 p,float r){vec3 i=floor(p),o=vec3(fract(sin(dot(i,vec3(127.1,311.7,74.7)))*43758.5453),fract(sin(dot(i,vec3(269.5,183.3,246.1)))*43758.5453),fract(sin(dot(i,vec3(113.5,271.9,124.6)))*43758.5453))-.5;float d=length(fract(p)-.5-o*.34),w=max(fwidth(d),.02);return 1.-smoothstep(r-w,r+w,d);}
float kok(vec3 p,float yog){float f=max(length(fwidth(p)),1e-5)*70.;float d=max(max(ns3(p*66.,.40),ns3(p*66.+17.3,.40)),ns3(p*84.+5.1,.40)*smoothstep(.25,.7,yog));return mix(d,.62,smoothstep(.35,.95,f));}
float kulakM(vec3 p){vec3 q=(vec3(abs(p.x),p.yz)-vec3(.955,-.04,-.08))/vec3(.13,.27,.20);return 1.-smoothstep(.85,1.05,length(q))*1.;}
float pl(float x,float a,float b,float ya,float yb){return mix(ya,yb,clamp((x-a)/(b-a),0.,1.));}
float sacS(vec3 p){float t=abs(atan(p.x,p.z+.10))*57.3;float y=t<22.?pl(t,0.,22.,.74,.73):t<42.?pl(t,22.,42.,.73,.70):t<56.?pl(t,42.,56.,.70,.50):t<68.?pl(t,56.,68.,.50,.18):t<80.?pl(t,68.,80.,.18,-.10):t<92.?pl(t,80.,92.,-.10,.16):t<112.?pl(t,92.,112.,.16,.10):t<135.?pl(t,112.,135.,.10,-.28):pl(t,135.,180.,-.28,-.62);return smoothstep(y-.13,y+.09,p.y);}
float sakS(vec3 p){float x=abs(p.x);float u=x<.20?pl(x,0.,.2,-.30,-.32):x<.33?pl(x,.2,.33,-.32,-.40):x<.45?pl(x,.33,.45,-.40,-.42):x<.62?pl(x,.45,.62,-.42,-.30):x<.78?pl(x,.62,.78,-.30,-.10):pl(x,.78,.95,-.10,.05);float m=1.-smoothstep(u-.05,u+.04,p.y);m*=smoothstep(.85,1.10,length(vec2(p.x/.31,(p.y+.575)/.185)));float ar=p.y<-.95?pl(p.y,-1.22,-.95,.50,.20):p.y<-.60?pl(p.y,-.95,-.60,.20,-.03):-.03;return m*smoothstep(-1.24,-1.10,p.y)*smoothstep(ar-.07,ar+.09,p.z);}
uniform float stp;float kn(float a){return smoothstep(-.012,.012,a);}
float sakT(vec3 p){if(stp<.5)return sakS(p);float x=abs(p.x),y=p.y,dd=kn(length(vec2(p.x/.325,(y+.575)/.195))-1.);
 if(stp>4.5)return max((1.-kn(x-.050))*(1.-kn(y+.665))*kn(y+.86),(1.-kn(y+.80-.55*max(x-.05,0.)))*kn(y+1.02-.62*max(x-.12,0.))*(1.-kn(x-.40)))*step(0.,p.z);
 if(stp>3.5){float u=x<.10?pl(x,.07,.10,-.665,-.735):x<.20?pl(x,.10,.20,-.735,-.745):x<.30?pl(x,.20,.30,-.745,-.70):x<.42?pl(x,.30,.42,-.70,-.64):-.70;return(1.-kn(y-u))*(1.-kn(x-.40))*kn(y+1.04-.45*max(x-.16,0.))*step(0.,p.z);}
 if(stp>2.5)return(1.-kn((length(vec2(x/.405,(y+.600)/.345))-1.)*.35))*kn((length(vec2(x/.300,(y+.565)/.150))-1.)*.2)*step(.1,p.z);
 bool k=stp>1.5;float u=x<.20?pl(x,0.,.2,k?-.34:-.30,k?-.36:-.32):x<.33?pl(x,.2,.33,k?-.36:-.32,k?-.44:-.40):x<.45?pl(x,.33,.45,k?-.44:-.40,k?-.52:-.44):x<.62?pl(x,.45,.62,k?-.52:-.44,k?-.50:-.36):x<.78?pl(x,.62,.78,k?-.50:-.36,k?-.33:-.19):pl(x,.78,.95,k?-.33:-.19,k?-.02:.02);
 float ar=y<-1.02?pl(y,-1.22,-1.02,.46,.24):y<-.90?pl(y,-1.02,-.90,.24,.10):y<-.75?pl(y,-.90,-.75,.10,.0):y<-.60?pl(y,-.75,-.60,.0,-.04):-.04;return dd*(1.-kn(y-u))*kn(p.z-ar)*kn(y+1.06-.10*clamp(x-.2,0.,1.));}`;
const DESF=`
#if DES>=13&&DES<=19
 r=k1;
#endif
#if DES>0
 float yb=vP.y-.12;
 #if DES==1
  r=mix(r,k2,smoothstep(.10,.18,sin(yb*19.)));
 #elif DES==2
  r=mix(r,k2,.42*smoothstep(.3,.4,sin(vP.x*15.)));r=mix(r,k2,.42*smoothstep(.3,.4,sin(yb*15.)));
 #elif DES==3
  {vec2 q=duz(vP)*6.;q.x+=.5*mod(floor(q.y),2.);r=mix(r,k2,1.-smoothstep(.20,.24,length(fract(q)-.5)));}
 #elif DES==4
  {vec2 q=duz(vP)*3.6;q.x+=.5*mod(floor(q.y),2.);q=fract(q)-.5;float a=atan(q.y,q.x),l=length(q);r=mix(r,k2,1.-smoothstep(-.012,.012,l-.18-.07*cos(5.*a)));r=mix(r,vec3(.95,.72,.22),1.-smoothstep(.055,.070,l));}
 #elif DES==5
  {float y=mod(yb+3.,.62)-.31;float z=abs(fract(vP.x*3.4)-.5)*.40;float w=1.-smoothstep(.040,.050,abs(y+.10-z));w=max(w,1.-smoothstep(.016,.022,min(abs(y-.21),abs(y+.21))));vec2 d=vec2(fract(vP.x*3.4+.0)-.5,y-.02);w=max(w,1.-smoothstep(.045,.055,abs(d.x)*.30+abs(d.y)));r=mix(r,k2,w);}
 #elif DES==6
  if(vP.z>0.){float e=abs(vP.x)-(.10+.34*smoothstep(-2.75,-1.45,vP.y));float u=abs(fract(vP.y*4.6)-.5)/4.6+abs(e-.215);float w=max(1.-smoothstep(.045,.051,e),smoothstep(.086,.09,e)*(1.-smoothstep(.112,.116,e)));w=max(w,smoothstep(.044,.050,u)*(1.-smoothstep(.074,.080,u)));w=max(w,1.-smoothstep(.020,.026,u));r=mix(r,k2,w);}else{float u=abs(vP.x)*.8+abs(vP.y+2.3)*.8;float w=smoothstep(.30,.31,u)*(1.-smoothstep(.36,.37,u))+1.-smoothstep(.12,.13,u);r=mix(r,k2,clamp(w,0.,1.));}
 #elif DES==7
  {float s=.10*step(.2,sin(vP.x*26.))+.10*step(.2,sin(vP.z*26.+vP.y*20.));float l=min(abs(sin(vP.x*13.)),abs(sin(vP.z*13.+vP.y*10.)));r*=1.-s;r=mix(r,vec3(.85,.73,.55),.35*(1.-smoothstep(.06,.10,l)));}
 #elif DES==8
  {float ax=abs(vP.x);r*=.93+.10*ns(vP.xy*vec2(60.,9.));float f=exp(-pow((ax-.36)/.17,2.)-pow((vP.y+4.55)/.80,2.))+.55*exp(-pow((ax-.37)/.15,2.)-pow((vP.y+5.9)/.5,2.));r=mix(r,r*.55+vec3(.50,.56,.62)*.75,.42*f*step(-.05,vP.z));float d=1e3;if(vP.z>-.02){float c=length(vec2((ax-.68)/1.15,vP.y+2.98))-.36;if(vP.y>-3.6){d=min(d,min(abs(c),abs(c+.028)));if(vP.y<-3.05&&vP.y>-3.62&&vP.x<0.)d=min(d,abs(vP.x+.10));}}else{vec2 q=vec2(ax-.33,vP.y+3.62);float c=max(max(abs(q.x)-.17,abs(q.y)-.17),dot(abs(q)-vec2(0.),vec2(.0))+abs(q.x)*.4-q.y-.20);d=min(d,abs(c));}d=min(d,min(abs(vP.y+3.14),abs(vP.y+6.94)));float dk=step(-.2,sin((vP.x+vP.y+vP.z)*120.));r=mix(r,vec3(.84,.60,.30),(1.-smoothstep(.005,.010,d))*dk);}
 #elif DES==9
  {float ax=abs(vP.x);r*=.93+.10*ns(vP.xy*vec2(60.,9.));float d=1e3;if(vP.z>0.&&vP.y<-1.7){vec2 q=vec2(ax-.46,vP.y+2.12);d=abs(max(abs(q.x)-.13,abs(q.y)-.13));d=min(d,abs(vP.y+1.97));}d=min(d,abs(vP.y+3.25));float dk=step(-.2,sin((vP.x+vP.y+vP.z)*120.));r=mix(r,vec3(.84,.60,.30),(1.-smoothstep(.005,.010,d))*dk);}
 #elif DES==10
  {float ax=abs(vP.x);float d=abs(atan(ax-.36,vP.z+.17)-1.571);float w=1.-smoothstep(.10,.12,abs(d-.0));float w2=1.-smoothstep(.035,.05,abs(d));r=mix(r,vec3(.97),(w-w2)*step(-6.88,vP.y));}
 #elif DES==11
  {float a=atan(abs(vP.x)-.385,vP.z+.18);float y=fract(vP.y*3.)-.5;float w=1.-smoothstep(.10,.14,abs(y-.30*(abs(fract(a*1.6)-.5)*2.-.5)));w=max(w,1.-smoothstep(.03,.06,abs(abs(y)-.44)));r=mix(vec3(.96,.93,.86),mix(k1,k2,step(.5,fract(vP.y*1.5))),w);}
 #elif DES>=13&&DES<=19
  #if DES==13
   if(KOLM==0)r=mix(k1,k2,smoothstep(-.08,.08,cos(vP.x*18.85+3.1416)));
  #elif DES==14
   r=mix(k1,k2,smoothstep(-.006,.006,KOLM==1?-vP.x:vP.x));
  #elif DES==15
   r=mix(k1,k2,smoothstep(-.08,.08,sin((vP.y+2.3)*14.)));
  #elif DES==16
   if(KOLM==0)r=mix(k1,k2,1.-smoothstep(.165,.175,abs(vP.x*(vP.z>-.16?1.:-1.)*.78-(vP.y+2.45)*.62)));
  #elif DES==17
   if(KOLM==0)r=mix(k1,k2,(1.-smoothstep(.215,.222,abs(vP.y+2.42)))*step(-.16,vP.z));
  #elif DES==18
   if(KOLM==0)r=mix(k1,k2,step(0.,sin(vP.x*12.566)*sin((vP.y+.1)*12.566)));
  #elif DES==19
   r=KOLM==1?k2:k1;
  #endif
  vec3 yq=vP-vec3(0.,-1.23,-.06);float y0=length(yq/vec3(.44,.31,.50)),y1=length(yq/vec3(.1936,.0961,.25)),yd=y0*(y0-1.)/y1;float YAKA=ATLET==1?0.:1.-smoothstep(.046,.052,yd);
  if(KOLM==0)r=mix(r,DES==14?mix(k2,k1,step(0.,vP.x)):k2,YAKA);
 #elif DES==20
  {float t=vP.y+1.98-.42*abs(vP.x)+.30;float m=smoothstep(-.005,.005,t);r=mix(r,k2,m*step(abs(vP.x),2.));r=mix(r,vec3(.97),(1.-smoothstep(.014,.020,abs(t+.05))));}
 #elif DES==21
  {float w=1.-smoothstep(.018,.024,abs(abs(vP.y+3.33)-.035));r=mix(r,k2,w*step(vP.y,-3.2));}
 #elif DES==22
  {vec2 q=duz(vP);float w=1.-smoothstep(.0035,.0070,abs(fract(q.x*8.)-.5)/8.);r=mix(r,k2,.38*w);}
 #elif DES==23
  {vec2 q=duz(vP);float a=step(.0,sin(q.x*22.)),b=step(.0,sin(q.y*22.));r*=1.-.16*a-.16*b;float w=1.-smoothstep(.004,.008,min(abs(fract(q.x*3.5)-.5),abs(fract(q.y*3.5)-.5))/3.5);r=mix(r,k2,.35*w);}
 #elif DES==24
  {vec2 q=duz(vP)*1.9;q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q)-.5;float h=min(min(length(f-vec2(0.,.17)),length(f-vec2(-.17,-.10))),length(f-vec2(.17,-.10)));float w=1.-smoothstep(.108,.122,h);float ay=min(min(length(f-vec2(.0,.205)),length(f-vec2(-.17,-.065))),length(f-vec2(.17,-.065)));w*=smoothstep(.060,.072,ay);float dal=1.-smoothstep(.022,.034,abs(f.y+.36-.035*sin(f.x*12.566)));w=max(w,dal*step(abs(f.x),.34));r=mix(r,k2,w);}
 #elif DES==25
  {float l=dot(r,vec3(.3,.59,.11));vec3 c=k2*(.58+.85*l);r=mix(r,c,.90);}
 #elif DES==26
  if(vP.z>0.){float e=abs(vP.x)-(.10+.34*smoothstep(-2.75,-1.45,vP.y));float w=max(1.-smoothstep(.030,.036,e),smoothstep(.052,.056,e)*(1.-smoothstep(.066,.070,e)));w=max(w,smoothstep(.300,.304,e)*(1.-smoothstep(.314,.318,e)));
   float u=e-.185,zg=abs(fract(vP.y*2.6)-.5)*2.;float za=.058*(zg*2.-1.);w=max(w,1.-smoothstep(.013,.018,abs(u-za)));w=max(w,1.-smoothstep(.013,.018,length(vec2(u-.052*sign(.5-zg),(abs(fract(vP.y*2.6+.0)-.5)-(zg>.5?.5:0.))/2.6))));r=mix(r,k2,w);}
  else{vec2 q=vec2(vP.x,vP.y+2.28);float l=length(q),a=atan(q.y,q.x);vec2 c=abs(q);float s8=max(c.x,c.y),s9=(c.x+c.y)*.7071;float yl=min(s8,s9);float w=smoothstep(.375,.380,yl)*(1.-smoothstep(.405,.410,yl));w=max(w,smoothstep(.300,.304,yl)*(1.-smoothstep(.314,.318,yl)));w=max(w,1.-smoothstep(.0,.012,l-.145-.065*cos(a*8.)));w=max(w,smoothstep(.500,.504,l)*(1.-smoothstep(.518,.522,l))*step(0.,sin(a*24.)));w=max(w,1.-smoothstep(.022,.028,abs(vP.y+3.10)));r=mix(r,k2,w);r=mix(r,k1,1.-smoothstep(.055,.065,l));}
 #elif DES==27
  {vec2 q=duz(vP)*17.;q.x+=.5*mod(floor(q.y),2.);vec2 i=floor(q),f=fract(q)-.5;float h=hs(i);float t=.5+.5*sin(h*40.+dot(vP,vec3(9.,7.,5.))+vViewPosition.x*6.+vViewPosition.y*4.);r=mix(k1*.42,mix(k1,k2,pow(t,5.)),1.-smoothstep(.40,.50,length(f)));}
 #elif DES==28
  {float t=clamp((-1.62-vP.y)/4.6,0.,1.),a=atan(vP.x,-(vP.z+.10)),ac=1.20+.10*t+.03*sin(vP.y*3.),al=vP.y+6.17-.05*cos(a*13.),e=abs(abs(a)-ac+.085);
   float w=(1.-smoothstep(.026,.032,e))*step(vP.y,-1.75);w=max(w,1.-smoothstep(.040,.046,abs(al-.16)));w=max(w,1.-smoothstep(.010,.015,abs(al-.29)));w=max(w,1.-smoothstep(.045,.055,abs(al-.44)+abs(fract(a*6.)-.5)*.10*(1.+t)));r=mix(r,k2,w*smoothstep(.70,.85,vK.x));}
 #elif DES==30
  {vec2 q=duz(vP)*9.;vec2 f=abs(fract(q)-.5);float w=1.-smoothstep(.05,.09,min(f.x,f.y));vec2 i=floor(q);w=max(w,step(.5,fract((i.x+i.y)*.5))*(1.-smoothstep(.20,.26,f.x+f.y)));float ke=smoothstep(-.02,.02,abs(vP.x)-(.74-.78*clamp(-1.45-vP.y,0.,1.2))+.10)*step(vP.y,-1.6);w=max(w,ke*step(.35,fract(vP.y*9.)));r=mix(r,k2,w);}
 #elif DES==31
  {vec2 q=duz(vP)*vec2(1.55,1.35);q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q)-.5;f.x*=1.1;float a=atan(f.y,f.x),l=length(f);float w=1.-smoothstep(-.008,.008,l-.150-.050*cos(8.*a));w=min(w,smoothstep(.062,.070,l));w=max(w,1.-smoothstep(.024,.032,l));vec2 g=vec2(abs(f.x),f.y);float dl=abs(length(g-vec2(.34,.0))-.13);w=max(w,(1.-smoothstep(.010,.018,dl))*step(.21,l));vec2 y=g-vec2(.33,.20);w=max(w,1.-smoothstep(.0,.010,length(vec2(y.x+y.y*.5,(y.y-y.x*.5)*.45))-.034));y=g-vec2(.30,-.20);w=max(w,1.-smoothstep(.0,.010,length(vec2(y.x-y.y*.6,(y.y+y.x*.6)*.45))-.034));float k=nokta(duz(vP)*9.,.12);w=max(w,k*step(.24,l));
  float e=vP.y+6.60;w=max(w,1.-smoothstep(.018,.026,abs(e-.0)));w=max(w,(1.-smoothstep(.05,.06,abs(e+.14-.05*cos(atan(vP.x,vP.z+.18)*22.))))*step(e,-.02));r=mix(r,k2,w);}
 #elif DES==32
  {float y=fract(vP.y*8.5);r=mix(r,k2,step(.34,y)*step(y,.52));r=mix(r,vec3(.96,.93,.86),step(.60,y)*step(y,.70));r=mix(r,vec3(.12,.11,.13),step(.82,y)*step(y,.90));}
 #elif DES==12
  {float w=smoothstep(.1,.2,sin(vP.y*9.+1.2*vP.x));r=mix(r,r*.62+.30,w*step(vP.y,-1.0)*.8);}
 #endif
#endif
#if BASKI==1
 {vec2 q=vec2(vP.x/1.24,1.-(-1.4-vP.y)/2.1015);float on=step(-.16,vP.z);q.x=on>.5?q.x*.5+.25:.75-q.x*.5;vec3 gn=normalize(cross(dFdx(vP),dFdy(vP)));if(abs(vP.x)<.61&&q.y>0.&&q.y<1.&&abs(gn.z)>.18){vec4 t=texture2D(bas,q);r=mix(r,t.rgb,t.a);}}
#elif BASKI==2
 if(vP.z>.2){vec2 q=vec2(vP.x/.92+.5,(vP.y-.62)/.46);if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec4 t=texture2D(bas,q);r=mix(r,t.rgb,t.a);}}
#endif
#if SOK>0
 {float us=SOK==2?-5.62:KISA>0?-6.24:-6.74;float m=1.-smoothstep(us-.01,us,vP.y);vec3 c=k2;c*=.94+.06*sin(atan(abs(vP.x)-.385,vP.z+.18)*30.);if(SOK==2)c=mix(c,ks2,(1.-smoothstep(.045,.05,abs(vP.y+5.78)))+(1.-smoothstep(.022,.027,abs(vP.y+5.93))));r=mix(r,c,m);}
#endif
#if KAFA==1
 if(ort>.5&&vP.z<.12&&vP.y>-1.)discard;
 {float dd=dudakM(vP);r=mix(k1*(vK.x+vK.y)+vF,k2,dd);dudak=dd;}
 {float yb2=max(yan,0.);r+=yb2*vec3(.07,-.15,-.12)*exp(-pow((abs(vP.x)-.50)/.20,2.)-pow((vP.y+.24)/.16,2.))*step(.2,vP.z);r+=vec3(.05,-.08,-.07)*(1.-hoc)*exp(-pow(vP.x/.14,2.)-pow((vP.y+.17)/.10,2.))*step(.85,vP.z);r+=vec3(.05,-.08,-.06)*smoothstep(.90,.96,abs(vP.x))*step(-.5,vP.y);
 r*=.985+.03*ns(vP.xy*38.);
 vec2 g=vec2((abs(vP.x)-gz.x)/gz.z,vP.y-gz.y);float uy=gz.w*pow(max(1.-pow(abs(g.x),2.3),0.),.72);float fr=smoothstep(uy-.02,uy+.01,g.y)*(1.-smoothstep(uy+.05,uy+.15,g.y))*(1.-smoothstep(.95,1.25,abs(g.x)))*step(.55,vP.z);r=mix(r,far,fr*farg);
 if(cil>.5){float m=exp(-pow((abs(vP.x)-.36)/.26,2.)-pow((vP.y+.14)/.17,2.))*step(.3,vP.z);float n=max(nokta(vP.xy*30.,.30)*step(.45,hs(floor(vP.xy*30.)+3.)),nokta(vP.xy*47.+3.,.26)*step(.55,hs(floor(vP.xy*47.+3.))));r=mix(r,r*vec3(.70,.52,.42),n*smoothstep(.25,.7,m)*.75);}
 if(ben>.5)r=mix(r,vec3(.22,.12,.09),1.-smoothstep(.013,.019,length(vP.xy-vec2(.40,-.42)))*1.);
 if(sp.z>.5&&vP.y-sp.x*vP.z>sp.y+.05)discard;
 float kum=1.-kulakM(vP);float yog=clamp(sacS(vP)*sg.x*mix(1.,smoothstep(-.66,.30,vP.y),sfd),0.,1.)*kum,ic=step(.93,sg.x)*smoothstep(.62,.95,yog);
 r=mix(r,kk,mix(smoothstep(0.,1.,yog)*.60,.97,ic));r=mix(r,kk*.55,kok(vP,yog)*smoothstep(.03,.40,yog)*(.94-.60*ic));
 float sk=sakT(vP)*kum*sg.y;r=mix(r,ks,clamp(sk*(sg.z>.5?.50:1.),0.,1.));r=mix(r,ks*.55,kok(vP+3.7,sk)*smoothstep(.03,.40,sk)*(sg.z>.5?.80:.30));}
#endif
#if KRV==1
 if(vP.y<kv.x||abs(vP.x)-kv.z*smoothstep(kv.x,kv.y,vP.y)-kv.w>-.006)discard;
#endif
#if AYK==1
 #if MOK==1
 {float dz=vP.z+.19;if(vP.y<-7.215||(vP.y<-7.03&&length(vec2(abs(vP.x)-.386,dz>0.?dz*.50:dz))>.172))discard;}
 #else
 if(vP.y<-7.215||(vP.y<-7.03&&length(vec2(abs(vP.x)-.386,vP.z+.19))>.172))discard;
 #endif
#elif AYK==2
 if(vP.y<-6.82)discard;
#elif AYK==3
 if(vP.z>.215&&vP.y<-7.0)discard;
#endif
#if AYU==4
 if(vP.z<-.03)discard;
#endif
#if AYU==1
 if(vP.y>-7.02)discard;
#elif AYU==2
 if(vP.y<-6.685)discard;
#elif AYU==3
 if(vP.y<-6.60)discard;
#endif
#if CIZ==1
 if(vP.y<-5.82)discard;
#endif
#if BEL==1
 if(vP.y>BELA)discard;
#elif BEL==4
 if(vP.y>-4.80)discard;
#elif BEL==3
 if(vP.y>-6.55)discard;
#elif BEL==2
 if(vP.y<BELY)discard;
#endif
#if KES>0
 if(vP.y-kes.x*vP.z>kes.y)discard;
#endif
`;
// göğüs ve sırt: baskı, marka, forma numarası ve adı tek dokuda (sol yarı ön, sağ yarı sırt)
const desenCiz=(x,b)=>{x.save();x.lineCap=x.lineJoin='round';
  if(b=='nota'){x.beginPath();x.ellipse(82,196,32,24,-.4,0,7);x.ellipse(188,176,32,24,-.4,0,7);x.fill();x.fillRect(102,52,12,146);x.fillRect(208,32,12,146);x.beginPath();x.moveTo(102,52);x.lineTo(220,28);x.lineTo(220,66);x.lineTo(102,90);x.fill()}
  if(b=='anahtar'){x.lineWidth=13;x.beginPath();x.moveTo(132,150);x.bezierCurveTo(108,150,104,186,134,188);x.bezierCurveTo(176,188,176,122,130,122);x.bezierCurveTo(76,124,72,204,136,208);x.stroke();x.beginPath();x.moveTo(98,140);x.bezierCurveTo(120,100,168,86,158,40);x.bezierCurveTo(150,8,122,36,124,72);x.lineTo(146,222);x.bezierCurveTo(148,250,112,252,108,230);x.stroke();x.beginPath();x.arc(116,226,12,0,7);x.fill()}
  if(b=='baglama'){x.translate(128,128);x.rotate(.62);x.beginPath();x.moveTo(-8,-10);x.bezierCurveTo(-20,10,-46,34,-46,66);x.bezierCurveTo(-46,100,-22,112,0,112);x.bezierCurveTo(22,112,46,100,46,66);x.bezierCurveTo(46,34,20,10,8,-10);x.fill();x.fillRect(-7,-122,14,120);for(const y of[-116,-100])x.fillRect(-20,y,40,6);x.globalCompositeOperation='destination-out';x.beginPath();x.arc(0,60,8,0,7);x.fill();x.fillRect(-16,86,32,5)}
  if(b=='kalp'){x.beginPath();x.moveTo(128,220);x.bezierCurveTo(20,140,28,46,86,46);x.bezierCurveTo(112,46,124,64,128,80);x.bezierCurveTo(132,64,144,46,170,46);x.bezierCurveTo(228,46,236,140,128,220);x.fill()}
  if(b=='yildiz'){x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?44:104;x.lineTo(128+r*Math.cos(a),134+r*Math.sin(a))}x.fill()}
x.restore()};
const YAZ='Figtree,Arial,sans-serif', MARKA={
 baglamagram:(x,r)=>{x.font='800 100px '+YAZ;x.fillText('baglamagram',0,0)},
 tezene:(x,r)=>{x.beginPath();x.moveTo(-250,-46);x.bezierCurveTo(-205,-62,-160,-62,-115,-46);x.bezierCurveTo(-118,10,-150,48,-182,62);x.bezierCurveTo(-214,48,-247,10,-250,-46);x.fill();x.font='900 104px '+YAZ;x.fillText('TEZENE',125,2)},
 koma:(x,r)=>{x.font='900 128px '+YAZ;x.fillText('KOMA',-45,4);x.font='800 66px '+YAZ;x.fillText('53',192,-30)},
 perde:(x,r)=>{for(let i=0;i<4;i++)x.fillRect(-270+i*26+i*i*3,-52,9,104);x.font='800 104px '+YAZ;x.fillText('perde',90,-4)},
 dumtek:(x,r)=>{x.beginPath();x.arc(-250,0,46,0,7);x.fill();x.lineWidth=13;x.beginPath();x.arc(-150,0,38,0,7);x.stroke();x.font='900 84px '+YAZ;x.fillText('DÜM TEK',112,2)},
 segah:(x,r)=>{x.font='italic 700 138px Georgia,serif';x.fillText('Segâh',0,-6);x.fillRect(-150,60,300,8)}};
const parla=h=>{const v=srgb(h);return .3*v.x+.59*v.y+.11*v.z}, zit=(z,a)=>a&&Math.abs(parla(z)-parla(a))>.28?a:parla(z)>.55?'#1b1c22':'#ffffff';
const onbel=new Map(), sirtDoku=s=>{const u=ustu(s),F=s.forma!='yok',zem=F?s.forrenk.split('|'):[s.ust=='kot'||s.ust=='deri'||s.ust=='kolej'?s.k1:s.k1,s.k2],a=[u,F?[s.forrenk,s.fordesen,s.forno,s.forad,s.arma]:[s.baski,s.k1,s.k2],s.marka,s.markayer].join();if(onbel.has(a))return onbel.get(a);
  const c=document.createElement('canvas');c.width=1024;c.height=868;const x=c.getContext('2d');x.textAlign='center';x.textBaseline='middle';const P=413,yer=(yuz,X,Y,en,f)=>{x.save();x.translate(256+512*yuz+X*P,(-1.4-Y)*P);x.scale(en*P/600,en*P/600);f();x.restore()},renk=h=>{x.fillStyle=x.strokeStyle=h};
  if(F){const[r1,r2]=zem,kar=/cubuklu|parcali|yatay|damali/.test(s.fordesen),ya=kar?'#ffffff':zit(r1,r2),ko=kar||s.fordesen=='capraz'?(parla(r1)<parla(r2)?r1:r2):null,yaz=(t,yuz,X,Y,boy,en)=>{x.save();x.translate(256+512*yuz+X*P,(-1.4-Y)*P);x.font=`900 ${boy*P}px ${YAZ}`;const g=x.measureText(t).width;if(g>en*P)x.scale(en*P/g,1);x.lineJoin='round';if(ko){x.lineWidth=boy*P*.16;x.strokeStyle=parla(ko)>.6?'#1b1c22':ko;x.strokeText(t,0,0)}x.fillStyle=ya;x.fillText(t,0,0);x.restore()};
    if(s.forad)yaz(s.forad.toLocaleUpperCase('tr'),1,0,-1.86,.20,.98);if(s.forno){yaz(s.forno,1,0,-2.42,.80,.95);yaz(s.forno,0,u=='basket'?0:-.36,u=='basket'?-2.62:-1.96,u=='basket'?.52:.20,.8)}
    // arma: kendi kalkanımız
    if(s.arma!='yok')yer(0,.36,-1.97,.21,()=>{renk(ko&&parla(ko)<.6?ko:'#1b1c22');x.beginPath();x.moveTo(-250,-290);x.lineTo(250,-290);x.lineTo(250,40);x.quadraticCurveTo(240,250,0,340);x.quadraticCurveTo(-240,250,-250,40);x.fill();x.lineWidth=34;x.strokeStyle='#ffffff';x.stroke();renk('#ffffff');x.translate(-165,-170);x.scale(1.28,1.28);desenCiz(x,s.arma)});
    if(s.marka!='yok')yer(0,0,u=='basket'?-2.22:-2.42,u=='basket'?.66:.86,()=>{if(ko){x.shadowColor=parla(ko)>.6?'#1b1c22':ko;x.shadowBlur=10}renk(s.fordesen=='bant'?zit(r2,r1):ya);for(let i=0;i<(ko?4:1);i++)MARKA[s.marka](x)})}
  else{const yel=/^(takim|smokin|blazer|kruvaze|trenc|cepken|bindalli|hakim|salopet|pufyelek|yelek|kyelek|suveter|palto|kaftan)$/.test(u),acik=/^(deri|kot|kolej|hirka)$/.test(u),k=acik?zit(s.k1,s.k2):zit(s.k1,s.k2);
    if(s.baski!='yok'&&!yel&&!/gomlek|mont|esofmanust/.test(u))yer(0,0,-2.36,.62,()=>{renk(acik?zit(s.k2,s.k1):k);x.scale(600/256,600/256);x.translate(-128,-128);desenCiz(x,s.baski)});
    if(s.marka!='yok'&&u!='yelek'&&!KLASIK.test(u)){renk(k);const b=s.markayer=='buyuk';if(b&&!acik&&!/gomlek|yelek|takim|smokin|blazer|palto|kaftan|esofmanust|suveter/.test(u))yer(0,0,s.baski=='yok'?-2.12:-1.90,.94,()=>MARKA[s.marka](x));else yer(0,/takim|smokin|blazer|palto|kaftan/.test(u)?.60:u=='hoodie'?.41:.37,/suveter|kyelek|takim|smokin|blazer|palto|kaftan/.test(u)?-2.36:-1.98,/takim|smokin|blazer|palto|kaftan/.test(u)?.26:u=='hoodie'?.33:.36,()=>MARKA[s.marka](x));yer(1,0,b?-2.20:-1.86,b?1.0:.46,()=>MARKA[s.marka](x))}}
  const t=new T.CanvasTexture(c);t.anisotropy=8;onbel.set(a,t);if(onbel.size>24){const[k,v]=onbel.entries().next().value;v.dispose();onbel.delete(k)}return t};
const sapkaDoku=s=>{const a='sapka'+s.marka+s.basrenk;if(onbel.has(a))return onbel.get(a);const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');x.textAlign='center';x.textBaseline='middle';x.fillStyle=x.strokeStyle=zit(s.basrenk);x.translate(256,128);x.scale(.62,.62);MARKA[s.marka](x);const t=new T.CanvasTexture(c);t.anisotropy=8;onbel.set(a,t);return t};
const KESP={kasket:[.18,.57],kasketduz:[.18,.57],sapka:[.10,.51],bere:[.06,.50],fotr:[0,.60],fes:[.10,.51],kavuk:[.12,.58],sikke:[.06,.54],kalpak:[.12,.52],hasir:[.06,.56]};
const GOLGE={asker:[.62,1],kisa:[.94,0],yok:[0,0],tepeacik:[0,0],alin:[0,0],mohikan:[.80,1]};
const malz=(m,ad,s)=>{const n=m.ad,parmak=n=='ten'&&/^ayak\.(terlik|babet)$/.test(ad)&&s.corap!='yok',tn=n=='ten'&&!parmak,kafa=tn&&ad.startsWith('kafa');let k1='#000000',k2='#000000',des=0,dok=0,r=m.r,sh=m.s,met=0,cc=0,bk=0;
  const u=ustu(s),FR=s.forma!='yok',fr=FR?s.forrenk.split('|'):0,c1=fr?fr[0]:s.k1,c2=fr?fr[1]:s.k2,Ds={duz:0,cizgi:1,kareli:2,puan:3,cicek:4,kilim:5}[s.desen],D=fr?{fduz:19,cubuklu:13,parcali:14,yatay:15,capraz:16,bant:17,damali:18,kollu:19}[s.fordesen]:Ds,TK=u=='kaftan'?24:/^(takim|blazer|kruvaze|palto|kyelek)$/.test(u)?{cizgi:22,kareli:23}[s.desen]||0:0,bv=!FR&&s.baski!='yok'||s.marka!='yok'||FR,bd=s.c=='k'&&/^(govde|kol|kol2|giy|alt|bacak|boyun)(\.|$)/.test(ad),ALT=s.forma!='yok'?s.altrenk:s.altrenk;
  if(tn){if(kafa&&HOCA(s)){r=.60;sh*=.6}k1=s.ten;k2=s.ruj=='yok'?HOCA(s)?KOY(s.ten,'#a8505a',.62):KOY(s.ten,'#a03a3c',.58):s.ruj}
  else if(/^(kumas|kol|yaka)$/.test(n)){k1=c1;k2=c2;const kl=n=='kol';
    if(u=='yelek')k1='#f6f1e6';else if(u=='kyelek'||u=='suveter')k1=c2;
    else if(TKM.test(u)||PLT.test(u)||/^(deri|kot|hirka|kolej|cepken)$/.test(u)){if(n=='yaka')k1='#f6f1e6';else des=TK;if(kl&&u=='kolej')k1=c2;if(n=='kumas')k1=c2}
    else{des=n=='yaka'?0:D;if(FR&&s.fordesen=='fduz'){des=19;k2=kl?c1:c2}if(n=='kumas'&&bv){bk=1;if(des==5)des=0}if(u=='esofmanust')des=20}
    if(/kazak|hirka/.test(u))dok=1;if(kl&&u=='deri'){r=.36;sh=0}if(u=='kot'&&kl||u=='kotgomlek'){dok=2;if(u=='kotgomlek')des=0}if(u=='mont'){r=.42;sh=.1;des=0}if(u=='abiye'){r=.38;sh=.5}if(kl&&/^(reglan|pufyelek)$/.test(u)){k1=c2;des=0}if(u=='pufyelek'&&!kl){r=.42;sh=.1;des=0}if(u=='bindalli'){des=31;r=.72;sh=1.4;bk=0}if(FR){r=.62;sh=.25}}
  else if(n=='tac'){k1='#dcae48';met=.92;r=.24}
  else if(n=='klapa'){k1=c1;k2=c2;des=TK;if(u=='kaftan'){k1=c2;des=0;r=.45;met=.35}if(u=='smokin'||s.ust=='sahneceket'&&!FR){r=.44;sh=.1;k1=s.ust=='sahneceket'?c2:KOY(c1,'#000000',.45);des=0}}
  else if(n=='ceket'){k1=c1;k2=c2;des=TK;if(bv)bk=1;if(u=='kot'){des=9;dok=2}if(u=='kolej'){des=21;r=.85;sh=.3}if(/hirka|suveter/.test(u))dok=1;}
  else if(n=='ic'){k1=PLT.test(u)?c2:c2;if(bv&&u!='palto'&&u!='kot'&&s.baski!='yok')bk=1} else if(n=='beyaz'){k1='#f6f1e6';if(/^(suveter|kyelek)$/.test(u)||u=='takim'&&parla(c2)>.45)k1=c2} else if(n=='yelek'){k1=s.k1;k2=s.k2;des=s.ust=='ozan'||u=='cepken'?26:6;if(des==26)r=.55}
  else if(n=='fes'){k1=s.basrenk;if(s.bas=='kalpak'){r=.95;sh=1.2}}else if(n=='bardak'){k1='#eef6ff';r=.04}else if(n=='pusu'){k1='#f7f4ee';k2=s.boyunrenk;des=30}else if(n=='mendil')k1=Math.abs(parla(s.boyunrenk)-parla(c1))<.12?zit(c1):s.boyunrenk;else if(n=='kusak'){k1=s.k2;k2=s.k1;des=32}else if(n=='salopet'){k1=s.altrenk;dok=2}else if(n=='tozluk')k1=KOY(s.altrenk,'#000000',.45)
  else if(n=='pelerin'){k1=s.cantarenk;k2='#e2b23f';des=28}
  else if(n.startsWith('sz')){const Z=SAZIM,ham=Z.i<7,W={ardic:['#9a4522','#6f2c12'],dut:['#d9a03a','#b57a22'],ceviz:['#7a5232','#523320'],maun:['#a4472c','#7a2c1a']}[Z.agac||'ardic'],K={ladin:['#f2c481','#6b3518'],cam:['#c9793a','#4a220f']}[Z.kapak||'ladin'],B=Z.burgu=='koyu'?'#6d432a':'#e2a866';r=ham?.62:.24;cc=ham?0:.12;
    if(n=='sztekne'){k1=W[0];k2=W[1]}else if(n=='szkapak'){k1=K[0];k2=K[1]}else if(n=='szsap'){k1=B;k2='#2b1710'}else if(n=='szburguluk')k1=B;else if(n=='szburgu')k1=Z.burgu=='koyu'?'#24120b':'#5a3018';else if(n=='szperde')k1='#f3e6c8';else if(n=='szesik')k1='#3a1c10';else k1=Z.sedef=='beyaz'?'#f6f1e8':'#8fe0d2'}
  else if(n=='ikinci'||n=='ip')k1=s.k2; else if(n=='dugme')k1=/^(takim|smokin|blazer|kruvaze|palto|trenc|kyelek|hirka)$/.test(u)?KOY(s.k1,parla(s.k1)<.15?'#ffffff':'#000000',.35):'#fbf6ea'; else if(n=='saatk')k1=s.saatrenk; else if(n=='metal'){k1='#c9ccd2';met=.85;r=.3}
  else if(n=='alt'){k1=s.altrenk;k2='#ffffff';if(/kot/.test(s.altg)){des=8;dok=2}if(s.altg=='esofman')des=10}
  else if(n=='ayak'){k1=s.ayakrenk;k2=s.ayakrenk=='#ffffff'?'#26272d':'#ffffff';if(/^(klasik|kundura|cizme)$/.test(s.ayak)){cc=.25;r=.42}} else if(n=='ikincia')k1=KOY(s.ayakrenk,'#ffffff',.35); else if(n=='corap'){k1='#8f1f2b';k2='#1f6a62';des=11;dok=1}
  else if(n=='ortu'){k1=s.basrenk;k2='#fff6e4';if(s.bas!='bandana')des={duz:0,cicek:4,puan:3}[s.basdesen];else des=3} else if(n=='bone')k1=KOY(s.basrenk,'#000000',.35); else if(n=='sapka'){k1=s.basrenk;if(s.bas=='kasketduz')dok=2;else des=7} else if(n=='sapkad'){k1=s.basrenk;k2=KOY(s.basrenk,'#000000',.45)} else if(n=='bere'){k1=s.basrenk;dok=1} else if(n=='cicek'||n=='duz')k1=s.basrenk; else if(n=='toka')k1=s.k2;
  else if(n=='gozluk'){k1=s.gozlukrenk;if(/c79a3c|c9ccd2/.test(k1)){met=.85;r=.25}else cc=.7} else if(n=='cam')k1=s.cam=='yok'?'#eef5ff':s.cam; else if(n=='taki'&&ad.startsWith('bilek.metal')){k1=s.saatrenk;met=.75;r=.30} else if(n=='taki'){k1=s.takirenk;met=.9} else if(n=='kayis')k1='#4a2f1f'; else if(n=='atki'){k1=s.boyunrenk;if(s.boyun=='atki'){dok=1;des=12}} else if(n=='kulaklik')k1=s.aksrenk; else if(n=='canta')k1=s.cantarenk; else if(n=='cizgi')k1='#1c1210'; else if(n=='dis')k1='#f4efe5'; else if(n=='dil')k1='#d9707a';
  if(s.ust=='sahneceket'&&!FR&&(n=='ceket'||n=='kol')){des=27;met=.55;r=.34;sh=0;bk=0;k1=c1;k2=KOY(c1,'#ffffff',.6)}
  const ETK=/etek|sort|esofman|bolkot|salvar|potur|kargo/.test(s.altg)&&/^(tisort|vyaka|polo|atlet|gomlek|kotgomlek|futbol|basket|uzunkol|reglan|hakim)$/.test(u),SOKU=TKM.test(u)||ETK||u=='cepken',bel=ad.startsWith('alt.')&&!SOKU?1:ad.startsWith('giy.')&&(ETK||SOKU&&n=='beyaz')||PLT.test(u)&&n=='ic'?2:ad=='bacak'&&!ELB.test(u)&&!/sort|etek/.test(s.altg)?3:ad=='bacak'&&s.altg=='sort'&&!ELB.test(u)?4:0;
  if(des>0&&des<6&&Math.abs(parla(k1)-parla(k2))<.10)k2=parla(k1)>.55?'#26272d':'#fbf6ea'; if((des==22||des==23)&&Math.abs(parla(k1)-parla(k2))<.15)k2=parla(k1)>.5?'#26272d':'#ffffff';
  if(parmak)k1=k2=s.corapr; if(ad=='bacak')k2=s.corapr; if(ad=='bas.sapka'&&s.marka!='yok'&&!KLASIK.test(u))bk=2;
  const kum=/kumas|kol|ceket|ic|beyaz|yelek|alt|ortu|sapka|bere|atki|corap/.test(n), P={roughness:r,sheen:sh,sheenRoughness:.5,sheenColor:new T.Color(tn?'#ff8a66':'#ffffff').multiplyScalar(ad=='bacak'&&s.corap!='yok'?.12:tn?.9:kum?.08:.1),metalness:met,side:T.DoubleSide,clearcoat:cc||(n=='ahsap'?.25:0)};
  if(n=='ahsap'&&s.sazrenk!='dogal'){des=25;k2={koyu:'#7a4a2c',kizil:'#b0432a',sedef:'#fffaf2',altin:'#e2b23f',gece:'#2b4aa0'}[s.sazrenk];if(s.sazrenk=='altin'){P.metalness=.30;P.roughness=.30}if(s.sazrenk=='sedef'){P.iridescence=1;P.roughness=.22;P.clearcoat=.8}}
  if(n=='szkakma'||n=='szsedef'){P.iridescence=SAZIM.sedef=='beyaz'?.35:1;P.iridescenceIOR=1.7;P.iridescenceThicknessRange=[180,520];P.roughness=.42;P.emissive=new T.Color(k1);P.emissiveIntensity=.22}if(n=='cam'&&s.cam=='yok'){P.transparent=true;P.opacity=/cercevesiz|yarim/.test(ad)?.20:.08;P.clearcoat=1;P.envMapIntensity=1.1;P.depthWrite=false;P.color=new T.Color('#ffffff')}else if(n=='cam'){P.transparent=true;P.opacity=.90;P.clearcoat=.6;P.clearcoatRoughness=.12;P.roughness=.35;P.depthWrite=false} if(n=='bardak'){P.transparent=true;P.opacity=.32;P.clearcoat=1;P.depthWrite=false;P.envMapIntensity=1.6}if(n=='cam'||n=='bardak')P.forceSinglePass=true;
  const M=new T.MeshPhysicalMaterial(P), kil=s.kilo>0&&/^(govde|kol|kol2|giy|alt|bacak|saz|sazim|mikrofon|esya|kolye|boyun|yaka|canta|bilek)(\.|$)/.test(ad)?1:0, bas=/^(kafa|liner|bas|gozluk|cam|kupe|hizma|toka)/.test(ad)||(ad=='kulaklik.bas'||ad=='kulaklik.ic'), deforme=bas&&!(ad=='bas.ortu'||ad=='bas.sal')||ad=='bas.ortu'||ad=='bas.sal', sr=s.sakalrenk=='sac'?s.sacrenk:s.sakalrenk, e=EYE[HOCA(s)?'h':s.gozboy], G=HOCA(s)?[0,0]:GOLGE[EK(s,'sac')]||[.97,0], sk=HOCA(s)?[0,0]:{yok:[0,0],uc:[.50,1],kirli:[.42,1],kisa:[.55,0],orta:[.6,0],gur:[.7,0],uzun:[.7,0],duzgun:[.95,1],keskin:[.95,1],cember:[.95,1],balbo:[.95,1],capa:[.95,1],uzunduz:[.95,1]}[EK(s,'sakal')]||[0,0];
  const U={k1:{value:srgb(k1)},k2:{value:srgb(k2)},...ortak(s),kl:{value:s.kilo||0},sfd:{value:/fade|pompadur|diken|ortaayrik|mohikan|erkektopuz/.test(s.sac)?1:0},ort:{value:ORTU(s)?1:0},hoc:{value:HOCA(s)?1:0},yan:{value:s.yanak},ag:{value:new T.Vector4(...(HOCA(s)?AGZH(s.agiz):AGZ[s.agiz]))},dk:{value:new T.Vector2(...(HOCA(s)?[.044,.096]:DDK[s.dolgun]))},gz:{value:new T.Vector4(...e)},far:{value:srgb(s.far=='yok'?'#000000':s.far)},farg:{value:s.far=='yok'?0:.72},cil:{value:s.cilt=='cil'?1:0},ben:{value:s.cilt=='ben'?1:0},kk:{value:srgb(KOY(KOY(s.sacrenk,s.ten,G[1]?.15:.05),'#000000',.25))},ks:{value:srgb(KOY(sr,s.ten,.18))},sp:{value:new T.Vector3(...(KESP[s.bas]||[0,9]),KESP[s.bas]?1:0)},stp:{value:{duzgun:1,uzunduz:1,keskin:2,cember:3,balbo:4,capa:5}[s.sakal]||0},kv:{value:new T.Vector4(...(ad!='boyun.kravat'?[0,0,0,0]:u=='suveter'?[-2.10,-1.40,.34,0]:u=='kyelek'?[-2.42,-1.40,.34,0]:u=='kruvaze'?[-2.50,-1.55,.30,-.02]:TKM.test(u)?[-2.85,-1.55,.30,.02]:[0,0,0,0]))},sg:{value:new T.Vector3(ORTU(s)||s.sac=='yok'?0:G[0],sk[0],sk[1])},parl:{value:tn&&kafa?(s.rujbit=='parlak'&&s.ruj!='yok'?.16:s.ruj!='yok'?.52:.36):r},ks2:{value:srgb(FR?c1==s.corapr?c2:c1:zit(s.corapr))},bas:{value:bk==1?sirtDoku(s):bk==2?sapkaDoku(s):null}};
  M.defines={...M.defines,AYU:HOCA(s)&&n=='gozluk'?4:ad.startsWith('ayak.')&&/^(bot|uzunspor)$/.test(s.ayak)&&PACA(s)?1:ad!='alt.potur'?0:s.ayak=='uzunspor'?2:s.ayak=='bot'?3:0,AYK:ad!='bacak'?0:/babet|carik/.test(s.ayak)?2:s.ayak=='terlik'?3:1,KRV:ad=='boyun.kravat'&&(TKM.test(u)||/^(suveter|kyelek)$/.test(u))?1:0,CIZ:s.ayak=='cizme'&&ad.startsWith('alt.')&&!/etek|sort|potur/.test(s.altg)?1:0,DES:des,DOK:dok,KES:0,KAFA:kafa?1:0,BASKI:bk,BEL:bel,BELA:PLT.test(u)?'-4.60':'-3.36',BELY:PLT.test(u)?'-2.62':TKM.test(u)?'-3.16':'-3.03',KUPE:ad.startsWith('kupe')?1:0,KOLM:n=='kol'?1:0,ATLET:u=='basket'?1:0,SOK:ad=='bacak'?{yok:0,kisa:1,konc:2}[s.corap]:0,KISA:!CORAPLI(s)?0:ad=='alt.tayt'?3:ad.startsWith('alt.')?1:ad=='bacak'?s.altg=='tayt'?2:1:0,MOK:ad=='bacak'&&/^(mokasen|kundura|klasik|spor|krampon)$/.test(s.ayak)?1:0,BED:bd?1:0,GOVDE:ad=='govde'?1:0,KIL:kil,DEFO:deforme?1:0};
  M.onBeforeCompile=p=>{Object.assign(p.uniforms,U);
   p.vertexShader=p.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 kar;attribute vec3 sbt;varying vec2 vK;varying vec3 vF,vP;\n'+DEF+KILO).replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
    #if DEFO==1 && KUPE==0
    {vec3 n0=normalize(normal),t1=normalize(abs(n0.y)<.9?cross(n0,vec3(0.,1.,0.)):cross(n0,vec3(1.,0.,0.))),t2=cross(n0,t1);vec3 p0=def(position);objectNormal=normalize(cross(def(position+t1*.01)-p0,def(position+t2*.01)-p0));}
    #endif`).replace('#include <begin_vertex>',`#include <begin_vertex>
    vK=kar;vF=sbt;vP=position;
    #if GOVDE==1
    transformed-=normalize(normal)*.035*smoothstep(-1.55,-1.28,position.y);
    #endif
    #if (KISA==1||KISA==3) && SOK==0
    transformed.y+=.30*(1.-smoothstep(-6.9,-4.8,position.y));
    #endif
    #if KISA==3
    transformed+=normalize(normal)*.046*(1.-smoothstep(-6.6,-5.6,position.y));
    #endif
    #if AYK==1
    {
    #if MOK==1
    float a=1.-smoothstep(-7.04,-6.72,position.y),c=.74;
    #else
    float a=1.-smoothstep(-7.12,-6.85,position.y),c=.84;
    #endif
    vec2 o=vec2(sign(position.x)*.386,-.19);transformed.xz=o+(transformed.xz-o)*mix(1.,c,a);}
    #endif
    #if SOK>0
    transformed+=normalize(normal)*(.020+.012*step(-5.72,position.y)*float(SOK==2))*(1.-smoothstep(SOK==2?-5.62:KISA>0?-6.24:-6.74,SOK==2?-5.61:KISA>0?-6.23:-6.73,position.y))*step(-7.18,position.y)
    #if KISA==2
    *(1.-smoothstep(-6.74,-6.62,position.y))
    #endif
    ;
    #endif
    #if BED==1
    transformed.x*=1.-.13*exp(-pow((position.y+2.80)/.40,2.))*(1.-smoothstep(.72,1.,abs(position.x)))*(1.-smoothstep(.50,.80,position.z));
    #endif
    #if KIL==1
    transformed=kilo(transformed);
    #endif
    #if DEFO==1
    #if KUPE==1
    transformed.x*=ge(-.24);
    #else
    transformed=def(position);
    #endif
    #endif`);
   p.fragmentShader=p.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vK;varying vec3 vF,vP;uniform vec3 ks2,k1,k2,far,kk,ks,sg;uniform vec4 gz;uniform vec3 sp;uniform vec4 kv;uniform float hoc,ort,sfd,yan,farg,cil,ben,parl;uniform sampler2D bas;'+FRAG).replace('#include <color_fragment>','vec3 r=vK.x*k1+vK.y*k2+vF;'+DESF+'diffuseColor.rgb=pow(clamp(r,0.,1.),vec3(2.2));').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n#if KAFA==1\nroughnessFactor=mix(roughnessFactor,parl,dudak);\n#endif').replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    #if DOK>0
    {float a=atan(vP.x,vP.z+.2);
     #if DOK==1
     float q=a*26.;float h=.5+.5*sin(vP.y*70.+3.*abs(fract(q/3.14159)-.5)*4.);h*=pow(abs(sin(q)),.5);h*=.010;
     #else
     float h=.0022*sin((vP.x+vP.y*1.0+vP.z)*230.);
     #endif
     vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);float fd=faceDirection;vec3 r1=cross(sy,normal),r2=cross(normal,sx);float dt=dot(sx,r1)*fd;float gen=DOK==1?clamp(.022/length(fwidth(vP)),0.,1.):1.-smoothstep(.004,.010,length(fwidth(vP)));vec3 gr=sign(dt)*(dFdx(h)*r1+dFdy(h)*r2)*gen;normal=normalize(abs(dt)*normal-gr);}
    #endif`)};
  M.customProgramCacheKey=()=>'av3'+[HOCA(s)&&n=='gozluk',ad=='bacak'?s.ayak:'',(ad=='bacak'||ad.startsWith('alt.'))&&CORAPLI(s)?s.altg=='tayt'?2:1:0,ad.startsWith('ayak.')&&PACA(s)||ad=='alt.potur'?s.ayak:'',ad=='boyun.kravat'?u:'',s.ayak=='cizme'&&ad.startsWith('alt.')?s.altg:'',kil,des,dok,kafa,bk,deforme,bel,u=='basket',PLT.test(u),TKM.test(u),ad.startsWith('kupe'),n=='kol',ad=='bacak'?s.corap:'',bd,ad=='govde'].join(); return M};

// ── Tel saç ──
const TV=`attribute vec3 tg;attribute vec4 a;uniform float en,pikS;varying vec3 vT,vN,vW,vO;varying vec3 vA;\n${DEF}
uniform vec2 kes;uniform float kesA;void main(){vec3 p0=position;if(kesA>.5){vec3 c=vec3(0.,.24,-.10),rr=vec3(.92,.95,.95);float k=length((p0-c)/rr),w=smoothstep(kes.y-.60,kes.y-.14,p0.y-kes.x*p0.z);if(k>1.04)p0=mix(p0,c+(p0-c)*(1.04+(k-1.04)*.10)/k,w);}vec3 p=def(p0);vec3 t=normalize(def(p0+tg*.015)-p);vec4 w=modelMatrix*vec4(p,1.);vT=normalize(mat3(modelMatrix)*t);vec4 mv=viewMatrix*w;vec3 T=normalize(mat3(viewMatrix)*vT);
 #ifdef GOLGE
 vec3 S=normalize(cross(T,vec3(0.,0.,1.)));float g=en*1.3;
 #else
 vec3 S=normalize(cross(T,normalize(-mv.xyz)));float g=max(en*(1.-.72*a.y*a.y),pikS*-mv.z);
 #endif
 mv.xyz+=S*(a.x*2.-1.)*g;vW=w.xyz;vO=p0;vec3 m=vec3(0.,clamp(position.y,-2.6,.15),-.12);vN=normalize(mat3(modelMatrix)*(p-m));vA=a.yzw;gl_Position=projectionMatrix*mv;}`;
const TF=`uniform vec3 k1,k2;uniform float rof,parlak;uniform vec2 kes;uniform float kesA;varying vec3 vT,vN,vW,vO,vA;
void main(){if(kesA>.5&&vO.y-kes.x*vO.z>kes.y)discard;vec3 V=normalize(cameraPosition-vW),T=normalize(vT),N=normalize(vN);
 vec3 b=pow(k1,vec3(2.2)),b2=pow(k2,vec3(2.2));b*=.62+.70*vA.y;b=mix(b,b2*(.8+.4*vA.y),rof*step(.62,vA.z)*smoothstep(.05,.35,vA.x));float kok=mix(.50,1.,smoothstep(0.,.45,vA.x));
 vec3 c=vec3(0.);
 for(int i=0;i<3;i++){vec3 L=i==0?normalize(vec3(-3.2,4.2,6.)):i==1?normalize(vec3(4.,3.,-4.)):normalize(vec3(-5.,1.,-3.));vec3 I=i==0?vec3(1.,.945,.88)*2.5:i==1?vec3(.81,.89,1.)*1.5:vec3(1.,.85,.72)*.9;
  float tl=dot(T,L),dn=clamp(dot(N,L)*.62+.38,0.,1.);float d=sqrt(max(1.-tl*tl,0.))*dn;c+=b*I*d*.36;
  vec3 H=normalize(L+V);float s=(vA.y-.5)*.16;vec3 t1=normalize(T+N*(-.10+s)),t2=normalize(T+N*(.12+s));float h1=dot(t1,H),h2=dot(t2,H);float p1=pow(sqrt(max(1.-h1*h1,0.)),130.),p2=pow(sqrt(max(1.-h2*h2,0.)),28.);
  c+=I*dn*parlak*(p1*vec3(.105)+p2*(b*.62+.006));}
 c+=b*vec3(.52,.47,.44)*(.62+.38*N.y);c*=kok;gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`;
const rnd=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const TABAN=mobil?6:10;
const telGeo=(gs,oran=1)=>{const R=rnd(11);let nv=0,ni=0;const pl=gs.map(g=>{const b=g.k*TABAN*oran,Q=g.pt||g.P;let say=[];let top=0;for(let i=0;i<g.n;i++){const c=Math.floor(b)+(R()<b%1?1:0);say.push(c);top+=c}nv+=top*Q*2;ni+=top*(Q-1)*6;return{g,say,Q}});
  const P=new Float32Array(nv*3),G=new Int8Array(nv*4),A=new Uint8Array(nv*4),I=new Uint32Array(ni);let v=0,ii=0;const p=[0,0,0],q=new Float32Array(64*3);
  for(const{g,say,Q}of pl)for(let i=0;i<g.n;i++){const o=i*g.P*3,fz=R()*6.283,tut=R();for(let c=0;c<say[i];c++){
     let ox,oy,oz;do{ox=R()*2-1;oy=R()*2-1;oz=R()*2-1}while(ox*ox+oy*oy+oz*oz>1);const uc=R()<.05?2.2:1,ln=.80+.20*R(),r0=g.r[0],r1=g.r[1]*uc,f=fz+(R()-.5)*(g.c[0]>.02?.9:1.4),am=g.c[0]*(.75+.5*R()),rn=Math.min(255,(.35*tut+.65*R())*255|0),ro=(.55*tut+.45*R())*255|0;let yl=0;
     for(let j=0;j<Q;j++){const s=j/(Q-1)*ln,t=s*(g.P-1),k=Math.min(g.P-2,t|0),w=t-k,a=o+k*3,b=a+3,r=r0+(r1-r0)*Math.sqrt(s);
       let X=g.q[a]+(g.q[b]-g.q[a])*w,Y=g.q[a+1]+(g.q[b+1]-g.q[a+1])*w,Z=g.q[a+2]+(g.q[b+2]-g.q[a+2])*w,tx=g.q[b]-g.q[a],ty=g.q[b+1]-g.q[a+1],tz=g.q[b+2]-g.q[a+2],l=Math.hypot(tx,ty,tz)||1e-6;if(j)yl+=l*(g.P-1)/(Q-1)*ln;tx/=l;ty/=l;tz/=l;
       X+=ox*r;Y+=oy*r*.6;Z+=oz*r;
       if(am){let ux=-tz,uy=0,uz=tx,h=Math.hypot(ux,uz);if(h<.05){ux=1;uz=0;h=1}ux/=h;uz/=h;const wx=ty*uz-tz*uy,wy=tz*ux-tx*uz,wz=tx*uy-ty*ux,F=yl*g.c[1]+f,cs=Math.cos(F)*am*Math.min(1,s*4),sn=Math.sin(F)*am*Math.min(1,s*4);X+=ux*cs+wx*sn;Y+=uy*cs+wy*sn;Z+=uz*cs+wz*sn}
       q[j*3]=X;q[j*3+1]=Y;q[j*3+2]=Z}
     for(let j=0;j<Q;j++){const a=Math.max(0,j-1)*3,b=Math.min(Q-1,j+1)*3;let x=q[b]-q[a],y=q[b+1]-q[a+1],z=q[b+2]-q[a+2],l=Math.hypot(x,y,z)||1;for(let e=0;e<2;e++){P[v*3]=q[j*3];P[v*3+1]=q[j*3+1];P[v*3+2]=q[j*3+2];G[v*4]=x/l*127;G[v*4+1]=y/l*127;G[v*4+2]=z/l*127;A[v*4]=e*255;A[v*4+1]=j/(Q-1)*255;A[v*4+2]=rn;A[v*4+3]=ro;v++}
       if(j){I[ii++]=v-4;I[ii++]=v-3;I[ii++]=v-2;I[ii++]=v-3;I[ii++]=v-1;I[ii++]=v-2}}}}
  const G_=new T.BufferGeometry();G_.setAttribute('position',new T.BufferAttribute(P,3));G_.setAttribute('tg',new T.BufferAttribute(G,4,true));G_.setAttribute('a',new T.BufferAttribute(A,4,true));G_.setIndex(new T.BufferAttribute(I,1));G_.boundingSphere=new T.Sphere(new T.Vector3(0,-.5,0),4);return G_};
const telOnb=new Map(); // en son kullanılan birkaç saç
const telMesh=(ms,ad,s,kucuk)=>{const an=ad+(kucuk?'~':''),sac=ad.startsWith('sac.');let g=telOnb.get(an);if(!g){g=telGeo(ms,UY.toren?.42:UY.ev?(sac?.22:.6):UY.yaris?.5:UY.iz?.85:kucuk?.28:sac?1:.85);if(!(kucuk&&sac&&EK(s,'sac')!=EK(S,'sac'))){   // seçili saç küçük resimlerde bir kez hesaplanır
  telOnb.set(an,g);const L=[...telOnb.keys()];if(L.length>16){telOnb.get(L[0]).dispose();telOnb.delete(L[0])}}else g.gecici=true}else{telOnb.delete(an);telOnb.set(an,g)}
  const sr=s.sakalrenk=='sac'?s.sacrenk:s.sakalrenk,k1=ad.startsWith('kirpik')?'#130c0a':ad.startsWith('kas')?KOY(s.sac=='yok'&&s.sacrenk=='#e6e3de'?'#8e8a86':s.sacrenk,'#1a100c',.35):sac?s.sacrenk:sr, K=sac&&KESP[s.bas];
  const U={k1:{value:srgb(k1)},k2:{value:srgb(s.rofle=='yok'?k1:s.rofle)},rof:{value:sac&&s.rofle!='yok'?1:0},parlak:{value:sac?1:.45},en:{value:.0068*(ms[0].w||1)*(kucuk?1.9:UY.ev?(sac?2.1:1.5):UY.toren||UY.iz?1.6:mobil?1.30:1)},pikS:{value:0},kes:{value:new T.Vector2(...(K||[0,9]))},kesA:{value:K?1:0},...ortak(s)};
  const M=new T.ShaderMaterial({vertexShader:TV,fragmentShader:TF,uniforms:U,side:T.DoubleSide}),h=new T.Mesh(g,M);h.onBeforeRender=(r,_,c)=>{U.pikS.value=.42*2*Math.tan(c.fov*Math.PI/360)/(kucuk?130*r.getPixelRatio()*.5:r.domElement.height)};
  h.frustumCulled=false;if(sac||/^(sakal|biyik)/.test(ad)){h.castShadow=!kucuk;h.customDepthMaterial=new T.ShaderMaterial({defines:{GOLGE:1},vertexShader:TV,fragmentShader:'#include <packing>\nuniform vec2 kes;uniform float kesA;varying vec3 vO;void main(){if(kesA>.5&&vO.y-kes.x*vO.z>kes.y)discard;gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}',uniforms:U,side:T.DoubleSide})}
  return h};

// ── Gözler ──
const IR=new Map(),irisDoku=c=>{if(!IR.has(c)){const w=512,h=96,v=document.createElement('canvas');v.width=w;v.height=h;const x=v.getContext('2d'),R=rnd(5),k=new T.Color(c),st=(d,l)=>{const q=k.clone();const o={};q.getHSL(o);q.setHSL(o.h+d,o.s,Math.min(.85,Math.max(.02,o.l*l)));return'#'+q.getHexString()};x.fillStyle=st(0,1);x.fillRect(0,0,w,h);
  for(let i=0;i<900;i++){const X=R()*w,a=R()*h*.5,l=h*(.25+.55*R());x.strokeStyle=st((R()-.5)*.05,.55+1.3*R());x.globalAlpha=.35;x.lineWidth=.7+R()*1.4;x.beginPath();x.moveTo(X,a);x.lineTo(X+(R()-.5)*8,a+l);x.stroke()}x.globalAlpha=1;
  let g=x.createLinearGradient(0,0,0,h);g.addColorStop(.42,'#0000');g.addColorStop(.80,'#0002');g.addColorStop(1,'#000c');x.fillStyle=g;x.fillRect(0,0,w,h);g=x.createLinearGradient(0,h*.35,0,h*.75);g.addColorStop(0,'#ffd99a66');g.addColorStop(1,'#ffd99a00');x.fillStyle=g;x.fillRect(0,h*.35,w,h*.4);
  const t=new T.CanvasTexture(v);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;IR.set(c,t)}return IR.get(c)};
const KG=(r,a)=>new T.SphereGeometry(r,48,24,0,Math.PI*2,0,a),GG={ak:KG(1,Math.PI),i:KG(1.012,.60),b:KG(1.017,.27),p:KG(1.024,.085),p2:KG(1.024,.045),kor:KG(1.03,.72),ih:KG(1.012,.39),bh:KG(1.017,.18),kh:KG(1.03,.46)},IPG=new T.CylinderGeometry(.0045,.0045,1,6);
const GOZM={h:[.318,.085,.548,.200],b:[.335,.10,.665,.262],g:[.328,.085,.700,.200]};
const GW={h:[.147,.058],b:[.243,.142],g:[.183,.062]},SK={badem:[1,.012],iri:[1.12,0],cekik:[.80,.050],dusuk:[.96,-.040],kisik:[.70,0],mahmur:[1.06,-.014],ceylan:[.98,.034],kedi:[.86,.056],hoca:[.95,.005]};
const gozler=(g,s)=>{const gb=HOCA(s)?'h':s.gozboy,gt=HOCA(s)?'hoca':s.goz,[x,y,z,r]=GOZM[gb];for(const e of[-1,1]){const q=new T.Group();q.position.set(e*x*gej(y,s),y+(y+1)*((s.yuzboy??1)-1),-.12+(z+.12)*(s.yuzder??1));q.scale.set(r,r*(s.yuzboy??1),r*(s.yuzder??1));q.rotation.set(.02,-e*.045,0);
  // emojiler (poz.js → EMOJI): kapalı göz (yay: 1 gülen, -1 uyuyan) ya da kalp göz
  const kp=s.kapali?.[e<0?0:1];if(kp||s.kalpgoz){const c=new T.Mesh(GG.ak,new T.MeshPhysicalMaterial({color:new T.Color(s.ten).multiplyScalar(gb=='h'?.72:.9),roughness:.7}));q.add(c);
    if(kp){const w=GW[gb][0]/r,L=[];for(let i=0;i<=16;i++){const u=i/16*2-1,X=u*w*.92,Y=(kp>0?-.12+.46*(1-u*u):.04-.36*(1-u*u))*w/.9;L.push(new T.Vector3(X,Y,Math.sqrt(Math.max(.05,1.04-X*X*.8-Y*Y))))}const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(L),24,.13*w/.9*(gb=='h'?1.25:1),8),new T.MeshStandardMaterial({color:'#1c100c',roughness:.6}));m.geometry.gecici=true;q.add(m)}
    else{const f=new T.Shape();f.moveTo(0,-.95);f.bezierCurveTo(-1.55,.1,-.85,1.2,0,.48);f.bezierCurveTo(.85,1.2,1.55,.1,0,-.95);const m=new T.Mesh(new T.ExtrudeGeometry(f,{depth:.22,bevelEnabled:true,bevelSize:.10,bevelThickness:.12,bevelSegments:4,curveSegments:16}),new T.MeshPhysicalMaterial({color:'#ff2f4d',emissive:'#c4102c',emissiveIntensity:.35,roughness:.25,clearcoat:1}));m.geometry.gecici=true;const k=.215/r;m.scale.set(k,k,k);m.position.set(0,0,.98);q.add(m)}
    g.add(q);continue}
  const kap=M=>{M.onBeforeCompile=p=>{p.uniforms.kp={value:new T.Vector4(GW[gb][0],GW[gb][1]*SK[gt][0],e*SK[gt][1]*(gb=='b'?1:.75),r)};p.vertexShader=p.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vL;').replace('#include <begin_vertex>','#include <begin_vertex>\nvL=vec3(position.x,-position.z,position.y);');p.fragmentShader=p.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vL;uniform vec4 kp;').replace('#include <color_fragment>','{float u=clamp(vL.x*kp.w/kp.x,-1.,1.);if(vL.y*kp.w<-kp.y*pow(1.-pow(abs(u),2.5),.75)+kp.z*u-.008)discard;}')};return M};
  const ek=(geo,P,o={})=>{const h=new T.Mesh(geo,kap(new T.MeshPhysicalMaterial(P)));h.rotation.x=Math.PI/2;h.receiveShadow=!o.y;q.add(h);return h};
  ek(GG.ak,{color:gb=='h'?'#d9cfc8':'#f4efe9',roughness:.35});ek(gb=='h'?GG.ih:GG.i,{color:gb=='h'?'#8c7468':'#ffffff',map:irisDoku(s.gozrenk),roughness:.5});ek(gb=='h'?GG.bh:GG.b,{color:'#060404',roughness:.3});ek(gb=='h'?GG.kh:GG.kor,{color:'#fff',roughness:.04,transparent:true,opacity:.08,clearcoat:1,clearcoatRoughness:.02,depthWrite:false},{y:1});
  for(const[k,a,b]of gb=='h'?[[GG.p2,-.12,-.05]]:[[GG.p,-.27,-.22],[GG.p2,.20,.20]]){const w=new T.Group(),h=new T.Mesh(k,new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:k==GG.p?.95:.55}));h.rotation.x=Math.PI/2;w.add(h);w.rotation.set(a,b,0);q.add(w)}g.add(q)}};

// ── Avatarı kur ──
// kendi sazı, Saz ilerlemesindeki aşamaya göre parça parça tamamlanır
const sazVar=m=>{const i=SAZIM.i,n=m.ad;return m.ip?i>=6:/^szburgu/.test(n)?i>=4:n=='szperde'?i>=5:n=='szesik'?i>=6:n=='szsedef'?i>=8:n=='szkakma'?i>=8&&SAZIM.sedef=='kakma':true};
// uzun paça ayakkabının ağzını örter: konç ve fiyonk paçanın altında kalır
// Uzun pantolonla giyilen çorap: paça biraz kalkar, çorap altından görünür (bilekli ayakkabılarda çorap zaten içeride)
const CORAPLI=s=>s.corap!='yok'&&!ELB.test(ustu(s))&&/^(kot|bolkot|ispanyol|kargo|pantolon|esofman|salvar|tayt)$/.test(s.altg)&&!/^(bot|uzunspor|cizme|carik)$/.test(s.ayak);
const PACA=s=>!ELB.test(ustu(s))&&/^(kot|bolkot|pantolon|esofman|kargo|ispanyol|salvar)$/.test(s.altg);
const kur=async(s,kucuk)=>{if(s.poz=='ney')s={...s,agiz:'sakin'};const L=adlar(s),P=await Promise.all(L.map(ac)),g=new T.Group(),bd=new T.Group(),bs=new T.Group();g.add(bd,bs);if(HOCA(s)){bs.scale.setScalar(.96);bs.position.set(0,-.17,-.02)}
  P.forEach((ms,i)=>{const ad=L[i],govde=/^(govde|kol|kol2|giy|alt|bacak|ayak|saz|sazim|mikrofon|esya|kolye|boyun|yaka|canta|bilek)(\.|$)/.test(ad)||ad=='kulaklik.boyun',hed=govde?bd:bs;
    if(ms[0]?.tel){hed.add(telMesh(ms,ad,s,kucuk));return}
    for(const m of ms){if(ad=='sazim'&&!sazVar(m)||m.ad=='yaka'&&/^(fular|pusu)$/.test(s.boyun)||m.ad=='bag'&&PACA(s)||ad=='alt.potur'&&m.ad!='alt'&&s.ayak=='cizme')continue;if(m.ip){for(const t of m.ip)for(const j of[0,3]){const a=new T.Vector3(...t.slice(j,j+3)),d=new T.Vector3(...t.slice(j+3,j+6));if(s.kilo>0){kiloJ(a,s.kilo);kiloJ(d,s.kilo)}const c=new T.Mesh(IPG,new T.MeshStandardMaterial({color:'#f4ecd8',metalness:.6,roughness:.3}));c.position.copy(a).lerp(d,.5);c.scale.y=a.distanceTo(d);c.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().sub(a).normalize());hed.add(c)}continue}
      const h=new T.Mesh(m.g,malz(m,ad,s));h.name=ad;h.castShadow=!/^(cam|cizgi|dis|dil)$/.test(m.ad);h.receiveShadow=m.ad!='ahsap'&&ad!='sazim';if(ad=='kulaklik.bas'&&/^(yok|asker|kisa|crop|geriye|tepeacik|kuyruk|tekorgu|ikitopuz)$/.test(s.sac)){h.scale.y=.90}if(HOCA(s)&&/^(gozluk|cam)\./.test(ad)){h.scale.x=.90;h.position.z=-.045}if(ad=='esya.ney'&&HOCA(s))h.position.y=-.15;if(ad=='kolye.madalya')h.position.z=PLT.test(ustu(s))?.10:/mont|pufyelek|hoodie|kazak/.test(ustu(s))?.06:ORTU(s)?.05:0;else if(ad.startsWith('kolye.')&&ORTU(s)){h.scale.set(1.05,1,1.12);h.position.z=.03}if(ad.startsWith('yaka.')){const o=OFS[ustu(s)]??.048;h.position.set(.30*o,.10*o,.95*o)}if(ad.startsWith('boyun.')&&/hoodie|kazak|mont|pufyelek|deri|kot$|kolej|sweat|salopet|cepken|yelek|ozan|hirka|palto|trenc|kaftan/.test(s.ust))h.position.z=.05;hed.add(h)}});
  gozler(bs,s);if(s.efekt!='yok')halka(g,s); const kd=s.c=='k';bd.scale.set(s.beden*(kd?.93:1.02),1,(.5+.5*s.beden)*(kd?.95:1));
  // boy: bacaklar uzar ya da kısalır
  const alt=/^(alt|bacak|ayak)/;bd.userData.boy=s.boyu;
  const yer=new T.Mesh(new T.PlaneGeometry(3.6,2.2),new T.MeshBasicMaterial({map:golgeDoku(),transparent:true,depthWrite:false,opacity:.42}));yer.rotation.x=-Math.PI/2;yer.position.set(0,-7.505,0);g.add(yer);
  g.scale.setScalar(s.boyu);g.position.y=-7.5+7.5*s.boyu;const o=new T.Group();o.add(g);let tp=1.24;P.forEach((ms,i)=>{if(/^(sac|bas|kulaklik)\./.test(L[i])&&!(L[i].startsWith('sac')&&KESP[s.bas]))for(const m of ms){if(m.tel){if(m.tp==null){m.tp=-9;for(let j=1;j<m.q.length;j+=3)m.tp=Math.max(m.tp,m.q[j])}tp=Math.max(tp,m.tp)}else if(m.g){m.g.boundingBox||m.g.computeBoundingBox();tp=Math.max(tp,m.g.boundingBox.max.y)}}});tp=(tp+1)*(s.yuzboy??1)-1;if(HOCA(s))tp=tp*.96-.17;o.userData.tepe=(tp+7.5)*s.boyu-7.5;return o};
// Işıltı: çevrede yükselen altın notalar ya da yıldızlar (çalışarak kazanılır)
let HG;const halkaGeo=()=>{if(HG)return HG;const ek=(f,d=.05)=>{const p=new T.Shape();f(p);const q=new T.ExtrudeGeometry(p,{depth:d,bevelEnabled:true,bevelSize:.016,bevelThickness:.016,bevelSegments:3,curveSegments:14});q.translate(0,0,-d/2);return q};
  const bas=(p,x,y)=>{for(let i=0;i<=26;i++){const a=i/26*Math.PI*2,c=Math.cos(a)*.105,s=Math.sin(a)*.075,X=x+c*.93-s*.36,Y=y+c*.36+s*.93;i?p.lineTo(X,Y):p.moveTo(X,Y)}};
  const tek=[ek(p=>bas(p,0,0)),ek(p=>{p.moveTo(.072,.02);p.lineTo(.108,.02);p.lineTo(.108,.24);p.bezierCurveTo(.14,.21,.20,.19,.21,.10);p.bezierCurveTo(.25,.27,.15,.30,.108,.40);p.lineTo(.072,.40)})],cift=[ek(p=>bas(p,-.16,0)),ek(p=>bas(p,.16,.05)),ek(p=>{p.moveTo(-.088,.02);p.lineTo(-.052,.02);p.lineTo(-.052,.30);p.lineTo(.232,.37);p.lineTo(.232,.07);p.lineTo(.268,.07);p.lineTo(.268,.47);p.lineTo(-.088,.38)})];
  const yildiz=r=>[ek(p=>{for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,k=i%2?r*.46:r;i?p.lineTo(k*Math.cos(a),k*Math.sin(a)):p.moveTo(k*Math.cos(a),k*Math.sin(a))}},.045)];
  return HG={nota:[tek,cift],yildiz:[yildiz(.17),yildiz(.11)],toz:new T.SphereGeometry(.022,10,8)}};
const halka=(g,s)=>{const H=halkaGeo(),M=new T.MeshPhysicalMaterial({color:'#f0b73a',metalness:.75,roughness:.22,emissive:'#8a5a10',emissiveIntensity:.35,clearcoat:.5}),N=15,R=rnd(9),cap=t=>2.02-.42*T.MathUtils.smoothstep(t,.55,.9);
  for(let i=0;i<N;i++){const t=i/(N-1),a=.55+t*Math.PI*4.3,r=cap(t),q=new T.Group();for(const u of H[s.efekt][i%2])q.add(new T.Mesh(u,M));q.position.set(Math.sin(a)*r,-6.3+7.1*t,Math.cos(a)*r*.80-.1);q.rotation.set(0,Math.sin(a)*.5,(R()-.5)*.6);q.scale.setScalar(.95+.35*R());g.add(q)}
  for(let i=0;i<34;i++){const t=i/33,a=.35+t*Math.PI*4.3,r=cap(t),h=new T.Mesh(H.toz,M);h.position.set(Math.sin(a)*r+(R()-.5)*.25,-6.4+7.3*t+(R()-.5)*.3,Math.cos(a)*r*.80-.1+(R()-.5)*.2);h.scale.setScalar(.6+R());g.add(h)}};
let gd;const golgeDoku=()=>{if(!gd){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'#000');g.addColorStop(.5,'#0008');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,128,128);gd=new T.CanvasTexture(c)}return gd};
const at=g=>g.traverse(o=>{if(o.geometry?.gecici)o.geometry.dispose();o.material?.dispose();o.customDepthMaterial?.dispose()});

// ── Arka planlar ──
const ZEMIN={
 gunbatimi:(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5b4a9c');g.addColorStop(.45,'#f08a6a');g.addColorStop(.72,'#ffc56b');g.addColorStop(1,'#e8894f');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#ffe9b0';x.beginPath();x.arc(w*.5,h*.60,Math.min(w,h)*.20,0,7);x.fill();x.fillStyle='#8a4b58';dag(x,w,h,.74,.10,2.1);x.fillStyle='#5e3448';dag(x,w,h,.86,.07,3.7)},
 yayla:(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8fcdf0');g.addColorStop(.7,'#dff2fb');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#fff';for(const[a,b,c]of[[.2,.2,.07],[.28,.18,.09],[.36,.21,.06],[.76,.13,.06],[.84,.12,.08]]){x.beginPath();x.arc(w*a,h*b,Math.min(w,h)*c,0,7);x.fill()}x.fillStyle='#8fb6c9';dag(x,w,h,.58,.13,1.3);x.fillStyle='#7fb56b';dag(x,w,h,.74,.06,2.6);x.fillStyle='#5f9a50';dag(x,w,h,.87,.05,4.4)},
 konser:(x,w,h)=>{x.fillStyle='#190f33';x.fillRect(0,0,w,h);x.globalCompositeOperation='lighter';for(const[a,b,c]of[[.10,.35,'#ff4f9a'],[.36,.42,'#7a5cff'],[.64,.58,'#4fc3ff'],[.90,.65,'#ffb13d']]){const g=x.createLinearGradient(w*a,0,w*b,h);g.addColorStop(0,c+'b0');g.addColorStop(1,c+'00');x.fillStyle=g;x.beginPath();x.moveTo(w*a-w*.015,0);x.lineTo(w*a+w*.015,0);x.lineTo(w*b+w*.24,h);x.lineTo(w*b-w*.24,h);x.fill()}x.globalCompositeOperation='source-over';const g=x.createLinearGradient(0,h*.80,0,h);g.addColorStop(0,'#3b2570');g.addColorStop(1,'#241548');x.fillStyle=g;x.fillRect(0,h*.86,w,h*.14)},
 gece:(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0b1236');g.addColorStop(1,'#33407e');x.fillStyle=g;x.fillRect(0,0,w,h);const R=rnd(4);for(let i=0;i<90;i++){x.fillStyle=`rgba(255,${235+R()*20|0},${190+R()*60|0},${.35+R()*.65})`;x.beginPath();x.arc(R()*w,R()*h*.85,(.6+R()*1.7)*Math.max(1,Math.min(w,h)/420),0,7);x.fill()}const r=Math.min(w,h)*.085,X=w*.80,Y=h*.36;x.save();x.beginPath();x.rect(0,0,w,h);x.moveTo(X+r*1.31,Y-r*.2);x.arc(X+r*.45,Y-r*.2,r*.86,0,7,true);x.clip('evenodd');x.fillStyle='#ffe9b0';x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.restore();x.fillStyle='#141b45';dag(x,w,h,.88,.06,2.9)},
 atolye:(x,w,h)=>{const b=Math.min(w,h),R=rnd(6);let g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#6b4427');g.addColorStop(.7,'#8a5a34');g.addColorStop(1,'#5a3820');x.fillStyle=g;x.fillRect(0,0,w,h);for(let i=0,X=0;X<w;i++,X+=b*.16){x.fillStyle=i%2?'#0000000f':'#ffffff0a';x.fillRect(X,0,b*.16,h*.86);x.fillStyle='#2a160a55';x.fillRect(X,0,Math.max(1,b*.004),h*.86)}
  const pw=b*.48,ph=Math.min(h*.36,b*.46),px=w*.5-pw/2,py=h*.09;g=x.createRadialGradient(w*.5,py+ph*.5,0,w*.5,py+ph*.5,b*.85);g.addColorStop(0,'#ffdf9e88');g.addColorStop(1,'#ffdf9e00');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#4a2c16';x.fillRect(px-b*.02,py-b*.02,pw+b*.04,ph+b*.04);g=x.createLinearGradient(0,py,0,py+ph);g.addColorStop(0,'#ffe9b8');g.addColorStop(1,'#ffc871');x.fillStyle=g;x.fillRect(px,py,pw,ph);x.fillStyle='#4a2c16';x.fillRect(w/2-b*.008,py,b*.016,ph);x.fillRect(px,py+ph/2-b*.008,pw,b*.016);
  const saz=(X,Y,L,k1,k2)=>{x.save();x.translate(X,Y);x.fillStyle='#0003';x.beginPath();x.ellipse(L*.03,L*.80,L*.145,L*.20,0,0,7);x.fill();x.fillStyle=k1;x.beginPath();x.moveTo(-L*.022,L*.5);x.bezierCurveTo(-L*.05,L*.62,-L*.14,L*.68,-L*.14,L*.82);x.bezierCurveTo(-L*.14,L*.96,-L*.07,L,0,L);x.bezierCurveTo(L*.07,L,L*.14,L*.96,L*.14,L*.82);x.bezierCurveTo(L*.14,L*.68,L*.05,L*.62,L*.022,L*.5);x.fill();x.fillStyle='#3a1f10';x.fillRect(-L*.016,L*.03,L*.032,L*.52);x.fillStyle=k2;x.fillRect(-L*.024,-L*.06,L*.048,L*.10);x.fillStyle='#e9d9b0';for(let i=0;i<9;i++)x.fillRect(-L*.017,L*(.07+.7*(1-2**(-i/8))),L*.034,L*.005);x.fillStyle='#3a1f10';for(let i=0;i<3;i++)x.fillRect(-L*.055,L*(-.045+i*.026),L*.11,L*.010);x.fillStyle='#5b2a14';x.fillRect(-L*.05,L*.90,L*.10,L*.012);x.beginPath();x.arc(0,L*.76,L*.022,0,7);x.fill();x.restore()},n=Math.max(1,Math.floor((w/2-b*.30)/(b*.20))),L=Math.min(h*.46,b*.60),rk=[['#e3a45a','#c98842'],['#b5642e','#7a3f1c'],['#d08a3e','#8a5426']];for(const s of[-1,1])for(let i=0;i<n;i++)saz(w/2+s*(b*.36+i*b*.21),h*.12+(i%2)*h*.04,L*(1-.08*(i%2)),...rk[(i+(s>0?1:0))%3]);
  x.fillStyle='#4a2c17';x.fillRect(0,h*.80,w,h*.03);x.fillStyle='#6d4425';x.fillRect(0,h*.83,w,h*.17);x.fillStyle='#e8bd80';for(let i=0;i<14;i++){x.beginPath();x.ellipse(R()*w,h*(.90+.08*R()),b*.022,b*.008,R()*3,0,5);x.fill()}},

 sahil:(x,w,h)=>{let g=x.createLinearGradient(0,0,0,h*.56);g.addColorStop(0,'#6cc3ee');g.addColorStop(1,'#dff4fb');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#fff6c9';x.beginPath();x.arc(w*.80,h*.15,Math.min(w,h)*.075,0,7);x.fill();g=x.createLinearGradient(0,h*.54,0,h*.80);g.addColorStop(0,'#1f86b8');g.addColorStop(1,'#5fd0cf');x.fillStyle=g;x.fillRect(0,h*.54,w,h*.28);x.fillStyle='#ffffff55';for(let i=0;i<26;i++){const y=h*(.56+.009*i),R=rnd(i+2);x.fillRect(R()*w,y,w*(.03+.10*R()),Math.max(1,h*.0022))}x.fillStyle='#7f9fb0';dag(x,w,h*.55,.96,.05,1.7);x.fillStyle='#f4dcae';x.beginPath();x.moveTo(0,h);x.lineTo(0,h*.80);for(let i=0;i<=30;i++)x.lineTo(w*i/30,h*(.79+.012*Math.sin(i*.8)));x.lineTo(w,h);x.fill();x.strokeStyle='#fff';x.lineWidth=h*.008;x.beginPath();for(let i=0;i<=30;i++)x[i?'lineTo':'moveTo'](w*i/30,h*(.79+.012*Math.sin(i*.8)));x.stroke();const b=Math.min(w,h);x.save();x.translate(w*.20,h*.54);x.fillStyle='#fff';x.beginPath();x.moveTo(0,-b*.17);x.lineTo(b*.10,-b*.02);x.lineTo(0,-b*.02);x.fill();x.beginPath();x.moveTo(-b*.012,-b*.14);x.lineTo(-b*.07,-b*.02);x.lineTo(-b*.012,-b*.02);x.fill();x.fillStyle='#b5402c';x.beginPath();x.moveTo(-b*.09,-b*.01);x.lineTo(b*.11,-b*.01);x.lineTo(b*.07,b*.025);x.lineTo(-b*.06,b*.025);x.fill();x.restore()},
 kapadokya:(x,w,h)=>{let g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7fa9dc');g.addColorStop(.5,'#ffd9b5');g.addColorStop(1,'#f3b27a');x.fillStyle=g;x.fillRect(0,0,w,h);const b=Math.min(w,h),balon=(X,Y,r,c)=>{const n=7;for(let i=0;i<n;i++){x.fillStyle=c[i%c.length];x.beginPath();const a=r*Math.cos(Math.PI*i/n),d=r*Math.cos(Math.PI*(i+1)/n);x.moveTo(X,Y-r);x.bezierCurveTo(X+a*1.32,Y-r,X+a*1.32,Y+r*.35,X+a*.22,Y+r*1.15);x.lineTo(X+d*.22,Y+r*1.15);x.bezierCurveTo(X+d*1.32,Y+r*.35,X+d*1.32,Y-r,X,Y-r);x.fill()}x.fillStyle='#6b4022';x.fillRect(X-r*.16,Y+r*1.38,r*.32,r*.24);x.strokeStyle='#6b4022';x.lineWidth=Math.max(1,r*.03);x.beginPath();x.moveTo(X-r*.2,Y+r*1.15);x.lineTo(X-r*.15,Y+r*1.4);x.moveTo(X+r*.2,Y+r*1.15);x.lineTo(X+r*.15,Y+r*1.4);x.stroke()};
  balon(w*.17,h*.20,b*.105,['#d8453e','#f7e3b0']);balon(w*.82,h*.15,b*.13,['#2f6fd0','#f2b632','#fff3d6']);balon(w*.70,h*.40,b*.055,['#7a5ae0','#ffd9ec']);balon(w*.31,h*.42,b*.045,['#1f9a8f','#f6f1e6']);x.fillStyle='#d9a27c';dag(x,w,h,.66,.05,2.3);for(let i=0;i<13;i++){const X=w*(i+.3)/12.5,H=h*(.13+.07*((i*37%10)/10)),y=h*(.90+.02*(i%3)),e=b*.055;x.fillStyle=i%2?'#e8c19c':'#d7a57e';x.beginPath();x.moveTo(X-e,y);x.bezierCurveTo(X-e*.7,y-H*.5,X-e*.4,y-H*.9,X,y-H);x.bezierCurveTo(X+e*.4,y-H*.9,X+e*.7,y-H*.5,X+e,y);x.fill();x.fillStyle='#8a5c42';x.beginPath();x.moveTo(X-e*.42,y-H*.80);x.quadraticCurveTo(X,y-H*1.22,X+e*.42,y-H*.80);x.fill();x.fillRect(X-e*.12,y-H*.42,e*.24,H*.13)}x.fillStyle='#c98f66';x.fillRect(0,h*.90,w,h*.1)},
 istanbul:(x,w,h)=>{let g=x.createLinearGradient(0,0,0,h*.75);g.addColorStop(0,'#2b2f6b');g.addColorStop(.55,'#c4567a');g.addColorStop(1,'#ffb56b');x.fillStyle=g;x.fillRect(0,0,w,h);const b=Math.min(w,h),y0=h*.66;x.fillStyle='#ffe3a6';x.beginPath();x.arc(w*.5,y0-b*.05,b*.13,0,7);x.fill();const cami=(X,s,c)=>{x.fillStyle=c;const q=b*s;x.fillRect(X-q*.52,y0-q*.30,q*1.04,q*.32);x.beginPath();x.arc(X,y0-q*.30,q*.32,Math.PI,0);x.fill();for(const e of[-1,1]){x.beginPath();x.arc(X+e*q*.36,y0-q*.26,q*.16,Math.PI,0);x.fill();x.fillRect(X+e*q*.60-q*.028,y0-q*.98,q*.056,q);x.beginPath();x.moveTo(X+e*q*.60-q*.034,y0-q*.98);x.lineTo(X+e*q*.60,y0-q*1.16);x.lineTo(X+e*q*.60+q*.034,y0-q*.98);x.fill();x.fillRect(X+e*q*.60-q*.05,y0-q*.70,q*.10,q*.025)}x.fillRect(X-q*.008,y0-q*.74,q*.016,q*.14)};x.fillStyle='#8a3f63';dag(x,w,y0+1,.93,.05,2.2);cami(w*.17,.34,'#6d3158');cami(w*.86,.28,'#6d3158');cami(w*.80,.46,'#43224a');cami(w*.24,.24,'#43224a');x.fillStyle='#43224a';x.fillRect(0,y0-b*.03,w,b*.04);const kx=w*.42,kq=b*.13;x.fillRect(kx-kq*.24,y0-kq*1.3,kq*.48,kq*1.3);x.beginPath();x.moveTo(kx-kq*.30,y0-kq*1.3);x.lineTo(kx,y0-kq*2.0);x.lineTo(kx+kq*.30,y0-kq*1.3);x.fill();g=x.createLinearGradient(0,y0,0,h);g.addColorStop(0,'#d9738a');g.addColorStop(1,'#2a2c62');x.fillStyle=g;x.fillRect(0,y0,w,h-y0);x.fillStyle='#ffd9a044';const R=rnd(3);for(let i=0;i<60;i++){const y=y0+(h-y0)*R();x.fillRect(w*.5+(R()-.5)*w*.36,y,w*.05*R()+4,Math.max(1,h*.003))}x.strokeStyle='#2a1b3a';x.lineWidth=Math.max(1.2,b*.005);for(const[a,c]of[[.12,.22],[.20,.17],[.62,.20],[.68,.26]]){x.beginPath();x.moveTo(w*a-b*.028,h*c-b*.010);x.quadraticCurveTo(w*a-b*.010,h*c-b*.022,w*a,h*c);x.quadraticCurveTo(w*a+b*.010,h*c-b*.022,w*a+b*.028,h*c-b*.010);x.stroke()}},
 orman:(x,w,h)=>{let g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#cdeaf0');g.addColorStop(1,'#e9f3d2');x.fillStyle=g;x.fillRect(0,0,w,h);const b=Math.min(w,h),R=rnd(12),cam=(X,Y,H,c)=>{x.fillStyle='#5a3d28';x.fillRect(X-H*.025,Y-H*.10,H*.05,H*.10);x.fillStyle=c;for(let i=0;i<4;i++){const y=Y-H*(.08+.21*i),e=H*(.24-.045*i);x.beginPath();x.moveTo(X-e,y);x.lineTo(X,y-H*.34);x.lineTo(X+e,y);x.quadraticCurveTo(X,y+H*.035,X-e,y);x.fill()}};for(const[n,y,H,c]of[[13,.74,.34,'#a9cdb4'],[10,.82,.46,'#6fa583'],[7,.93,.62,'#3f7d57']])for(let i=0;i<n;i++)cam(w*(i+.2+.6*R())/n,h*y,b*H*(.8+.4*R()),c);x.fillStyle='#79ad5a';x.beginPath();x.moveTo(0,h);x.lineTo(0,h*.90);x.quadraticCurveTo(w*.5,h*.865,w,h*.90);x.lineTo(w,h);x.fill();x.fillStyle='#fff';for(let i=0;i<22;i++){x.beginPath();x.arc(R()*w,h*(.915+.075*R()),b*.007,0,7);x.fill()}},
 kar:(x,w,h)=>{let g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7fa6d9');g.addColorStop(1,'#eaf3fb');x.fillStyle=g;x.fillRect(0,0,w,h);const b=Math.min(w,h),d=(X,Y,H,c,k)=>{x.fillStyle=c;x.beginPath();x.moveTo(X-H*1.05,Y);x.lineTo(X,Y-H);x.lineTo(X+H*1.05,Y);x.fill();x.fillStyle=k;x.beginPath();x.moveTo(X-H*.36,Y-H*.655);x.lineTo(X,Y-H);x.lineTo(X+H*.36,Y-H*.655);x.lineTo(X+H*.20,Y-H*.70);x.lineTo(X+H*.08,Y-H*.60);x.lineTo(X-H*.06,Y-H*.70);x.lineTo(X-H*.20,Y-H*.60);x.fill()};d(w*.16,h*.80,b*.46,'#8fa9c9','#fff');d(w*.86,h*.80,b*.54,'#839fc2','#fff');d(w*.52,h*.82,b*.38,'#a8bdd8','#fff');x.fillStyle='#fff';dag(x,w,h,.80,.03,2.7);x.fillStyle='#e3edf7';dag(x,w,h,.91,.02,4.1);const R=rnd(8);x.fillStyle='#ffffffd0';for(let i=0;i<120;i++){x.beginPath();x.arc(R()*w,R()*h,b*(.003+.005*R()),0,7);x.fill()}},
 meclis:(x,w,h)=>{const b=Math.min(w,h);x.fillStyle='#22366b';x.fillRect(0,0,w,h);const q=b*.17,yil=(X,Y,r,ic)=>{x.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8+Math.PI/8,k=i%2?r:r*ic;x[i?'lineTo':'moveTo'](X+Math.cos(a)*k,Y+Math.sin(a)*k)}x.closePath()};for(let i=-1;i*q<w+q;i++)for(let j=0;j*q<h*.72;j++){x.strokeStyle='#4a6cb0';x.lineWidth=b*.005;yil(i*q+q/2+(w/2)%q,j*q+q/2,q*.46,.74);x.stroke();x.fillStyle='#d2a144';yil(i*q+q/2+(w/2)%q,j*q+q/2,q*.12,.5);x.fill()}
  const ark=(X,Y,W,H)=>{x.beginPath();x.moveTo(X-W/2,Y);x.lineTo(X-W/2,Y-H*.6);x.bezierCurveTo(X-W/2,Y-H*.82,X-W*.17,Y-H*.9,X,Y-H);x.bezierCurveTo(X+W*.17,Y-H*.9,X+W/2,Y-H*.82,X+W/2,Y-H*.6);x.lineTo(X+W/2,Y);x.closePath()};const Y=h*.70,H=Math.min(h*.60,b*.95),W=b*.60;let g=x.createLinearGradient(0,Y-H,0,Y);g.addColorStop(0,'#0c1642');g.addColorStop(1,'#5a6fb5');ark(w/2,Y,W,H);x.fillStyle=g;x.fill();x.strokeStyle='#e0a94c';x.lineWidth=b*.022;x.stroke();x.save();ark(w/2,Y,W,H);x.clip();const R=rnd(4);x.fillStyle='#fff8dc';for(let i=0;i<40;i++){x.globalAlpha=.3+.7*R();x.beginPath();x.arc(w/2+(R()-.5)*W,Y-H*R(),b*.003,0,7);x.fill()}x.globalAlpha=1;x.beginPath();x.arc(w/2+W*.27,Y-H*.66,b*.045,0,7);x.fill();x.fillStyle='#16235a';x.beginPath();x.arc(w/2+W*.29,Y-H*.675,b*.038,0,7);x.fill();x.restore();x.fillStyle='#15808a';x.fillRect(0,h*.70,w,h*.11);x.fillStyle='#e0a94c';x.fillRect(0,h*.695,w,h*.009);x.fillRect(0,h*.80,w,h*.009);for(let X=(w/2)%(b*.1);X<w;X+=b*.1){x.strokeStyle='#a5e6e1';x.lineWidth=b*.004;yil(X,h*.752,b*.040,.6);x.stroke()}x.fillStyle='#7a1822';x.fillRect(0,h*.809,w,h*.2);x.fillStyle='#d2a144';for(let X=(w/2)%(b*.13);X<w;X+=b*.13){yil(X,h*.90,b*.026,.5);x.fill()}
  for(const e of[-1,1])for(const[d,u]of[[.40,.10],[.62,.16]]){const X=w/2+e*b*d;if(X<0||X>w)continue;x.strokeStyle='#e0a94c';x.lineWidth=b*.005;x.beginPath();x.moveTo(X,0);x.lineTo(X,h*u);x.stroke();g=x.createRadialGradient(X,h*u+b*.05,0,X,h*u+b*.05,b*.20);g.addColorStop(0,'#ffdf9ecc');g.addColorStop(1,'#ffdf9e00');x.fillStyle=g;x.fillRect(X-b*.2,h*u-b*.15,b*.4,b*.4);x.fillStyle='#ffe2a6';x.beginPath();x.ellipse(X,h*u+b*.05,b*.036,b*.050,0,0,7);x.fill()}},
 studyo:(x,w,h)=>{const b=Math.min(w,h);let g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a2433');g.addColorStop(1,'#463a4c');x.fillStyle=g;x.fillRect(0,0,w,h);const q=b*.115;for(let i=0;i*q<w+q;i++)for(let j=0;j*q<h*.80;j++){const X=i*q+((w/2)%q)-q,Y=j*q;x.fillStyle=(i+j)%2?'#352c40':'#2f2738';x.fillRect(X,Y,q-1,q-1);x.fillStyle='#ffffff0a';if((i+j)%2)for(let k=0;k<4;k++)x.fillRect(X+q*k/4,Y,q*.11,q);else for(let k=0;k<4;k++)x.fillRect(X,Y+q*k/4,q,q*.11)}g=x.createRadialGradient(w/2,h*.30,0,w/2,h*.30,b*.8);g.addColorStop(0,'#ff9a5a55');g.addColorStop(1,'#ff9a5a00');x.fillStyle=g;x.fillRect(0,0,w,h);const Y=h*.13,W=b*.30,H=b*.11,kx=w/2-Math.min(w*.31,b*.40);x.fillStyle='#120e16';x.beginPath();x.roundRect(kx-W/2,Y,W,H,b*.02);x.fill();x.fillStyle='#ff4a3d';x.shadowColor='#ff4a3d';x.shadowBlur=b*.05;x.font=`900 ${b*.060}px ${YAZ}`;x.textAlign='center';x.textBaseline='middle';x.fillText(t('KAYIT'),kx,Y+H*.54);x.shadowBlur=0;for(const e of[-1,1]){const X=w/2+e*b*.52;x.fillStyle='#17131c';x.beginPath();x.roundRect(X-b*.13,h*.40,b*.26,b*.46,b*.02);x.fill();for(const[y,r]of[[.12,.045],[.31,.090]]){x.fillStyle='#4a4152';x.beginPath();x.arc(X,h*.40+b*y,b*r,0,7);x.fill();x.fillStyle='#221c28';x.beginPath();x.arc(X,h*.40+b*y,b*r*.72,0,7);x.fill();x.fillStyle='#e0b765';x.beginPath();x.arc(X,h*.40+b*y,b*r*.22,0,7);x.fill()}}g=x.createLinearGradient(0,h*.80,0,h);g.addColorStop(0,'#8a5a34');g.addColorStop(1,'#5a3820');x.fillStyle=g;x.fillRect(0,h*.82,w,h*.18)},
 kahve:(x,w,h)=>{const b=Math.min(w,h);x.fillStyle='#c98f5a';x.fillRect(0,0,w,h);let g=x.createRadialGradient(w/2,h*.35,0,w/2,h*.35,b);g.addColorStop(0,'#ffe0a899');g.addColorStop(1,'#7a451f99');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#7a4a28';x.fillRect(0,h*.62,w,h*.20);x.fillStyle='#8f5a32';for(let X=0;X<w;X+=b*.12)x.fillRect(X+b*.012,h*.635,b*.096,h*.17);x.fillStyle='#5a3219';x.fillRect(0,h*.61,w,h*.014);x.fillRect(0,h*.22,w,h*.012);const R=rnd(9);for(let X=b*.05;X<w;X+=b*.115){if(Math.abs(X-w/2)<b*.22)continue;x.fillStyle=['#d8453e','#f2b632','#2f8f86','#e9e2d0'][R()*4|0];x.beginPath();x.roundRect(X,h*.22-b*.075,b*.07,b*.075,b*.012);x.fill();x.fillStyle='#fff';x.fillRect(X+b*.012,h*.22-b*.050,b*.046,b*.018)}
  const X=w*.5+Math.min(w*.36,b*.62),Yk=h*.62;x.fillStyle='#d9a441';x.beginPath();x.moveTo(X-b*.055,Yk);x.bezierCurveTo(X-b*.12,Yk-b*.10,X-b*.10,Yk-b*.24,X-b*.05,Yk-b*.27);x.lineTo(X+b*.05,Yk-b*.27);x.bezierCurveTo(X+b*.10,Yk-b*.24,X+b*.12,Yk-b*.10,X+b*.055,Yk);x.fill();x.fillRect(X-b*.022,Yk-b*.30,b*.044,b*.04);x.fillStyle='#f6f1e6';x.beginPath();x.ellipse(X,Yk-b*.335,b*.05,b*.038,0,0,7);x.fill();x.fillStyle='#8a6120';x.fillRect(X-b*.13,Yk-b*.10,b*.05,b*.014);x.fillStyle='#4a2714';x.fillRect(0,h*.82,w,h*.18);x.fillStyle='#5f3520';for(let i=0;i<9;i++)x.fillRect(w*i/9,h*.82,w/9-2,h*.18);
  const px=w*.5-Math.min(w*.34,b*.60);x.fillStyle='#5a3219';x.fillRect(px-b*.15,h*.29,b*.30,b*.34);g=x.createLinearGradient(0,h*.29,0,h*.29+b*.34);g.addColorStop(0,'#bfe3f2');g.addColorStop(1,'#eef8e2');x.fillStyle=g;x.fillRect(px-b*.128,h*.29+b*.022,b*.256,b*.296);x.fillStyle='#5a3219';x.fillRect(px-b*.006,h*.29,b*.012,b*.34);x.fillRect(px-b*.15,h*.29+b*.165,b*.30,b*.012)},
 altin:(x,w,h)=>{const g=x.createRadialGradient(w/2,h*.45,0,w/2,h*.45,Math.max(w,h)*.7);g.addColorStop(0,'#fff0bd');g.addColorStop(.5,'#eab944');g.addColorStop(1,'#a8741c');x.fillStyle=g;x.fillRect(0,0,w,h);x.save();x.translate(w/2,h*.45);x.fillStyle='#fff6d42e';const L=Math.hypot(w,h);for(let i=0;i<20;i++){x.rotate(Math.PI/10);x.beginPath();x.moveTo(0,0);x.lineTo(-L*.075,-L);x.lineTo(L*.075,-L);x.fill()}x.restore()}};
const dag=(x,w,h,y,a,f)=>{x.beginPath();x.moveTo(0,h);for(let i=0;i<=40;i++){const t=i/40;x.lineTo(t*w,h*(y+a*(.6*Math.sin(t*6.3*f*.5+f)+.4*Math.sin(t*6.3*f*1.1+f*2))))}x.lineTo(w,h);x.fill()};
const zeminCiz=(c,s)=>{const x=c.getContext('2d'),w=c.width,h=c.height;if(ZEMIN[s.sahne]){ZEMIN[s.sahne](x,w,h);return}const g=x.createRadialGradient(w/2,h*.42,0,w/2,h*.42,Math.max(w,h)*.62);g.addColorStop(0,KOY(s.bg,'#ffffff',.55));g.addColorStop(1,s.bg);x.fillStyle=g;x.fillRect(0,0,w,h)};
// ── Sahne ──
const R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.domElement.className='ana';sahne.insertBefore(R.domElement,$('h1'));
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1.02;R.setPixelRatio(Math.min(devicePixelRatio,2));
const sc=new T.Scene();sc.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;sc.environmentIntensity=.42;
const kl=new T.DirectionalLight('#fff1e0',2.5);kl.castShadow=true;kl.shadow.mapSize.set(mobil?1536:2048,mobil?1536:2048);kl.shadow.radius=5;kl.shadow.bias=-.0006;kl.shadow.normalBias=.02;kl.shadow.intensity=.62;
const r1=new T.DirectionalLight('#cfe4ff',1.8);r1.position.set(4,3,-4);const r2=new T.DirectionalLight('#ffd9b8',1.1);r2.position.set(-5,1,-3);sc.add(kl,kl.target,r1,r2,new T.HemisphereLight('#ffffff','#d9a58a',.75));
// [bakılan yükseklik, uzaklık, dönüş]
const KAM={goz:[.0,5.6,0],yuz:[.08,8.4,0],cene:[-.25,6.6,0],sac:[-.10,10.2,.0],ust:[-1.95,14.6,0],sirt:[-2.05,14.6,Math.PI],bilek:[-3.30,8.2,-.95],gogus:[-1.95,9.5,0],canta:[-1.75,19,2.55],alt:[-5.05,16.5,0],ayak:[-7.0,5.8,.5],boy:[-3.02,28.5,0],profil:[-.12,10.2,0],yuzyan:[.08,8.4,-.95]};
const cam=new T.PerspectiveCamera(20,1,.1,240), TN=Math.tan(Math.PI/18);
// Çerçeve: karakter boşlukta kalmasın. Sığıyorsa zemin alttan biraz yukarıda, yakındaysa üst ve alt sınırlar karaktere dayanır.
const sinir=(m,h,tepe)=>{const bos=2*h-(tepe+7.5);if(bos>.3*h)return-7.5-.60*bos+h;return Math.max(Math.min(m,tepe+.14*h-h),-7.5-.16*h+h)};
const uzak=(d,oran)=>d*Math.max(1,.86/oran);
const bak=(k,oran,tepe=1.24)=>{const d=uzak(k[1],oran),h=TN*d;let m=(k[0]+7.5)*S.boyu-7.5;m=sinir(m,h,tepe);k.m=m;cam.aspect=oran;cam.position.set(0,m,d);cam.lookAt(0,m,0);cam.updateProjectionMatrix();const n=Math.min(1,d/24),q=1.6+3.4*n;kl.target.position.set(0,m,0);kl.position.set(-3.2,m+4.2,6);Object.assign(kl.shadow.camera,{left:-q*.8,right:q*.8,top:q,bottom:-q,near:.5,far:16});kl.shadow.camera.updateProjectionMatrix()};
let av=null,yon=0,W=1,H=1,kam=[...KAM.boy],hedef=KAM.boy,yonH=null;
// Küçük resimler ana tuvalde çizilir; o sırada avatarın donmuş görüntüsü üstte durur, avatar her küçük resimden sonra yeniden çizilmez
const donuk=document.createElement('canvas');donuk.className='ana';donuk.hidden=true;R.domElement.after(donuk);
const dondur=()=>{if(!donuk.hidden)return;cizAna();const k=R.domElement;donuk.width=k.width;donuk.height=k.height;donuk.getContext('2d').drawImage(k,0,0);donuk.hidden=false};
const cizAna=()=>{if(!av)return;donuk.hidden=true;av.rotation.y=yon;R.setScissorTest(false);R.setViewport(0,0,W,H);bak(kam,W/H,av.userData.tepe);R.render(sc,cam)};
const kamera2=(k,s)=>k!='bilek'?KAM[k]:s.poz=='saz'?[-2.6,9.5,.25]:s.poz=='sal'?[-3.3,8.2,.95]:s.poz=='bel'?[-2.9,9,-.45]:s.poz=='zafer'?[-.5,9.5,0]:s.poz=='kolbag'?[-2.5,8.6,0]:s.poz=='cep'?[-3.2,8.4,-.8]:s.poz=='ney'?[-2.2,9,-.35]:KAM.bilek;
let an=0;const git=(k,don=true)=>{hedef=kamera2(k,S);const a=[...kam],y0=yon,y1=don?hedef[2]:yon,t0=performance.now(),n=++an,sure=matchMedia('(prefers-reduced-motion:reduce)').matches?1:mobil?380:450;if(Math.abs(a[0]-hedef[0])+Math.abs(a[1]-hedef[1])+Math.abs(y1-y0)<.01){cizAna();return}
  const f=()=>{if(n!=an)return;let t=Math.min(1,(performance.now()-t0)/sure);t=t*t*(3-2*t);kam=[a[0]+(hedef[0]-a[0])*t,a[1]+(hedef[1]-a[1])*t];yon=y0+(y1-y0)*t;cizAna();if(t<1)requestAnimationFrame(f)};f()};
const kucuk=(cv,k,b,tepe)=>{const n=Math.min(130,W,H),pr=R.getPixelRatio();R.setViewport(0,0,n,n);R.setScissor(0,0,n,n);R.setScissorTest(true);bak([...k],1,tepe);R.clear();R.render(sc,cam);const x=cv.getContext('2d');x.clearRect(0,0,cv.width,cv.height);if(b)zeminCiz(cv,b);x.imageSmoothingQuality='high';x.drawImage(R.domElement,0,R.domElement.height-n*pr,n*pr,n*pr,0,0,cv.width,cv.height)};
const yukY=t=>{const y=$('#yuk');y.hidden=!t;if(t)y.textContent=t};
const zemin=()=>{const c=$('#zemin'),p=Math.min(2,devicePixelRatio);c.width=Math.max(1,W*p);c.height=Math.max(1,H*p);zeminCiz(c,S);sahne.classList.toggle('koyu',/gece|konser|gunbatimi|atolye|meclis|studyo|kahve|istanbul/.test(S.sahne)||S.sahne=='yok'&&parla(S.bg)<.4)};
// Profil resmi: 512×512 JPEG (uygulama bunu profil fotoğrafı olarak saklar)
const profilResmi=()=>{const p=R.getPixelRatio();R.setPixelRatio(1);R.setSize(512,512,false);R.setScissorTest(false);R.setViewport(0,0,512,512);av.rotation.y=0;bak([...KAM.profil],1,av.userData.tepe);R.render(sc,cam);const c=document.createElement('canvas');c.width=c.height=512;zeminCiz(c,S);c.getContext('2d').drawImage(R.domElement,0,0,512,512);R.setPixelRatio(p);R.setSize(W,H,false);cizAna();const m=document.createElement('canvas');m.width=m.height=160;const y=m.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(c,0,0,160,160);return[c.toDataURL('image/jpeg',.88),m.toDataURL('image/jpeg',.74)]};
// Tam boy, zeminsiz resim: paylaşım kartında kullanılır (WebP; desteklemeyen tarayıcıda PNG)
const tamResmi=()=>{const w=416,h=800,p=R.getPixelRatio(),ust=av.userData.tepe+.12,alt=-7.72,b=ust-alt,d=(b/2)/TN,o=(ust+alt)/2;av.rotation.y=0;R.setPixelRatio(1);R.setSize(w,h,false);R.setScissorTest(false);R.setViewport(0,0,w,h);bak([...KAM.boy],w/h,av.userData.tepe);cam.aspect=w/h;cam.position.set(0,o,d);cam.lookAt(0,o,0);cam.updateProjectionMatrix();R.render(sc,cam);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(R.domElement,0,0,w,h);R.setPixelRatio(p);R.setSize(W,H,false);cizAna();return c.toDataURL('image/webp',.86)};
// Poz kütüphanesinin çizicisi (poz.js, foto.js): grubu tek başına, istenen kameradan w×h saydam tuvale çizer. k: { y: bakılan yükseklik, yari: görünen yarım boy, x, egim }
let fotoda=false;const cekim=(g,k,w,h,hedefTuval)=>{const p=R.getPixelRatio(),gor=av&&av.visible;if(av)av.visible=false;sc.add(g);R.setPixelRatio(1);R.setSize(w,h,false);R.setScissorTest(false);R.setViewport(0,0,w,h);const d=k.yari/TN,e=k.egim||0,x=k.x||0;cam.aspect=w/h;cam.position.set(x,k.y+d*Math.sin(e),d*Math.cos(e));cam.lookAt(x,k.y,0);cam.updateProjectionMatrix();
  const q=1.6+3.4*Math.min(1,d/24);kl.target.position.set(x,k.y,0);kl.position.set(x-3.2,k.y+4.2,6);Object.assign(kl.shadow.camera,{left:-q*.8,right:q*.8,top:q,bottom:-q,near:.5,far:16});kl.shadow.camera.updateProjectionMatrix();R.render(sc,cam);
  const c=hedefTuval||document.createElement('canvas');if(!hedefTuval){c.width=w;c.height=h}c.getContext('2d').drawImage(R.domElement,0,0,w,h);sc.remove(g);if(av)av.visible=gor;R.setPixelRatio(p);R.setSize(W||1,H||1,false);if(!fotoda)cizAna();return c};
const pozlar=()=>import('./poz.js?v='+SURUM+'b');
const cikartmaCiz=async()=>{const m=await pozlar(),s={...S,efekt:'yok',canta:'yok'},r=await m.cikartmalar({kurP:(poz,ek)=>m.pozKur({T,kur,S:s,poz,ek}),at,cek:(g,y,yari,n)=>cekim(g,{y,yari},n,n)});gonder({tur:'cikartma',v:m.CIZIM,...r})};
let sira=0;
const uygula=async()=>{const n=++sira;zemin();$('#nota').style.display=S.nota=='var'?'':'none';const zs=setTimeout(()=>yukY(t('Yükleniyor…')),250);
  try{const g=await kur(S);if(n!=sira){at(g);return}if(av){sc.remove(av);at(av)}av=g;sc.add(g);av.rotation.y=0;kucuk($('#daire canvas'),KAM.profil,S,g.userData.tepe);cizAna();yukY('')}catch(e){yukY(t('Parça yüklenemedi, sayfayı yenile'));console.error(e)}finally{clearTimeout(zs)}
  };
// Bir seçim yapılınca birlikte değişmesi gerekenler (resimlerde ve gerçek seçimde aynı)
const uyum=(s,k,v,resim)=>{s={...s,[k]:v};const u=()=>ustu(s);
  if(k=='yuztip')for(const[x,y]of[['sac','yanfade'],['sakal','kisa'],['biyik','dogal']]){if(v=='hoca')s[x]='hoca';else if(s[x]=='hoca')s[x]=y}
  if(/^(ust|k1|k2|desen|baski)$/.test(k)&&s.forma!='yok'){s.forma='yok';if(s.ayak=='krampon')s.ayak='spor';if(s.corap=='konc')s.corap='yok';if(s.altg=='sort')s.altg='kot'}
  if(k=='bas'&&v in{fes:1,kavuk:1,sikke:1,kalpak:1,hasir:1}&&s.basrenk=='#1f9a8f')s.basrenk={fes:'#8f1f2b',kavuk:'#1f9a8f',sikke:'#c9a77a',kalpak:'#26272d',hasir:'#26272d'}[v];
  if(k=='ayak'&&/kundura|mokasen|cizme|terlik/.test(v)&&parla(s.ayakrenk)>.9)s.ayakrenk=v=='mokasen'||v=='terlik'?'#8a5a34':'#26272d';
  if(k=='yaka'&&ORTU(s)&&resim)s.bas='yok';
  if(k=='ust'){if(v=='salopet'){if(!/kot/.test(s.altg)){s.altg='bolkot';s.altrenk='#3d5a80'}if(s.k1==s.altrenk)s.k1='#ffffff'}
    if(v=='cepken'){if(parla(s.k1)>.5)s.k1='#2c3e66';if(parla(s.k2)>.8||parla(s.k2)<.3)s.k2='#f2b632';if(!/salvar|potur|etek/.test(s.altg)){s.altg=s.c=='k'?'salvar':'potur';s.altrenk=s.k1}if(s.ayak=='spor'){s.ayak=s.c=='k'?'carik':'cizme';s.ayakrenk='#26272d'}}
    if(v=='bindalli'){if(parla(s.k1)>.4)s.k1='#8f1f2b';if(parla(s.k2)<.5||parla(s.k2)>.9)s.k2='#f2b632'}
    if(v=='trenc'&&parla(s.k1)>.8)s.k1='#c9a77a';if(v=='kruvaze'){s.boyun='kravat';s.k2='#ffffff';s.desen='duz';s.altg='pantolon';if(parla(s.k1)>.45||s.k1=='#26272d')s.k1='#2c3e66';s.altrenk=s.k1;if(s.ayak=='spor')s.ayak='kundura';s.ayakrenk='#26272d'}
    if(v=='pufyelek'&&parla(s.k1)>.8)s.k1='#2c3e66';if(v=='reglan'&&s.k1==s.k2)s.k2='#2c3e66'}
  if(k=='ust'){if(v=='takim'||v=='smokin'){s.boyun=v=='takim'?'kravat':'papyon';s.altg='pantolon';s.ayak='klasik';s.k2='#ffffff';s.desen='duz';if(v=='smokin'){s.k1='#17181d';s.boyunrenk='#17181d'}else if(parla(s.k1)>.45||s.k1=='#26272d')s.k1='#2c3e66';s.altrenk=s.k1;s.ayakrenk='#26272d'}
    else if(v=='kyelek'||v=='suveter'){if(parla(s.k1)>.8)s.k1=v=='suveter'?'#8f1f2b':'#5a5f6b';s.k2='#ffffff';if(/esofman|sort|tayt/.test(s.altg))s.altg='pantolon'}
    else{if(!YKL.test(ustad(v))&&/kravat|papyon/.test(s.boyun))s.boyun='yok';if(v=='palto'&&parla(s.k1)>.8){s.k1='#c9a77a'}if(/blazer|hirka|esofmanust|kolej|deri|kot|kotgomlek|yelek/.test(ustad(v))&&parla(s.k1)>.8)s.k1={deri:'#26272d',kot:'#5a7ea8',kotgomlek:'#5a7ea8',kolej:'#2c3e66',blazer:'#2c3e66',yelek:'#8f1f2b'}[v]||'#4f7a68';if(v=='yelek')s.k2='#f2b632';if(v=='ozan'){s.k1='#1b2140';s.k2='#e2b23f'}if(v=='sahneceket'){s.k1='#dcae48';s.k2='#17181d';if(/esofman|sort|tayt/.test(s.altg))s.altg='pantolon'}if(/kolej|deri|kot$/.test(ustad(v))&&parla(s.k2)<.5)s.k2='#ffffff';if(ELB.test(ustad(v))&&parla(s.k1)>.8)s.k1='#8f1f2b'}}
  if(/^(forma|fordesen|forrenk|forno|forad|arma)$/.test(k)){if(s.forma=='yok')s.forma='futbol';const yeni=k=='forma'||k=='forrenk'||s.altg!='sort';if(yeni){const f=s.forrenk.split('|');s.altg='sort';s.altrenk=f[2];if(s.forma=='futbol'){s.ayak='krampon';s.corap='konc';s.corapr=f[0];if(parla(s.ayakrenk)>.9)s.ayakrenk='#26272d'}else{s.ayak='uzunspor';s.corap='kisa';s.corapr='#ffffff'}s.boyun='yok';if(ORTU(s))s.bas='yok'}}
  if(k=='sac'&&ORTU(s))s.bas='yok';
  if(k=='sazrenk')s.poz='saz';if(k=='canta'&&v=='pelerin'&&S.canta!='pelerin'&&!/#(26272d|2c3e66|2f6fd0|1f9a8f|4f9a45|d8453e|7a5ae0)/.test(s.cantarenk))s.cantarenk='#8f1f2b';if(k=='bg')s.sahne='yok';if(k=='ust'&&v=='kaftan'){s.k1=parla(s.k1)>.45?'#8f1f2b':s.k1;s.k2='#f2b632';if(/kot|salvar|sort|esofman/.test(s.altg)){s.altg='pantolon';s.altrenk='#26272d'}if(s.ayak=='spor'){s.ayak='carik';s.ayakrenk='#8a5a34'}}
  if(k=='baski'&&v!='yok'&&/yelek|gomlek|mont|blazer|takim|smokin|suveter|palto|kaftan|esofmanust|hirka|hakim|kruvaze|trenc|cepken|salopet|bindalli/.test(ustad(s.ust)))s.ust='tisort';
  if(k=='desen'&&v!='duz'&&!(/takim|blazer|palto|kyelek|kruvaze/.test(ustad(s.ust))&&/cizgi|kareli/.test(ustad(v)))&&/yelek|deri|kot|blazer|mont|takim|smokin|suveter|palto|kaftan|esofmanust|hirka|kolej|kruvaze|trenc|cepken|bindalli/.test(ustad(s.ust)))s.ust='gomlek';
  if(k=='altg'&&ELB.test(u()))s.ust='tisort';
  // Takı ve aksesuar üstteki giysiyi, örtüyü değiştirmez (Burak, 26 Aralık 2026); giysinin üstünde durur
  if(k=='marka'&&v!='yok'&&s.forma=='yok'&&(ustad(s.ust)=='yelek'||KLASIK.test(ustad(s.ust)))){s.ust='tisort';if(/kravat|papyon/.test(s.boyun))s.boyun='yok'}
  if(k=='cam'&&v!='yok'&&s.gozluk=='yok')s.gozluk='pilot';if(k=='rujbit'&&s.ruj=='yok')s.ruj='#b8203a';
  if(k=='saatrenk'&&s.saat=='yok')s.saat='deri';if(k=='saat'&&v=='metal'&&!/^#(d3d6dc|dcae48|d99a80)$/.test(s.saatrenk)&&['#4a2f1f','#8a5a34'].includes(s.saatrenk))s.saatrenk='#d3d6dc';if(k=='saat'&&/deri|spor|akilli/.test(ustad(v))&&/^#(d3d6dc|dcae48|d99a80)$/.test(s.saatrenk))s.saatrenk=v=='deri'?'#4a2f1f':'#26272d';if(k=='corapr'&&s.corap=='yok')s.corap='kisa';
  if(resim){if(/^(kolye|boyun)$/.test(k)&&ORTU(s))s.bas='yok';if(k=='kupe'||k=='canta'||k=='kulaklik'&&s.sac!='yok')s.sac=s.c=='k'?'topuz':HOCA(s)?'hoca':'kisa';if(k=='sac'||k=='kupe'||k=='saat')s.bas='yok';if(/^(kolye|boyun|yaka|baski|marka|forma|fordesen)$/.test(k)){s.poz='dur';s.canta='yok';if(s.c=='k'&&s.sac!='yok')s.sac='topuz'}if(k=='marka')s.markayer='buyuk';if(k=='marka'&&s.forma=='yok'&&!/tisort|sweat|hoodie|vyaka/.test(ustad(s.ust)))s.ust='tisort';if(k=='sac')s.canta='yok';if(k=='saat')s.poz='dur'}
  return s};
let ks=0;const resimler=async()=>{const n=++ks;try{await resimlerCiz(n)}finally{if(n==ks&&!donuk.hidden)cizAna()}};
const resimlerCiz=async n=>{const gr=SEK[sek][1][0].t=='o'?SEK.flatMap(x=>x[1]):SEK[sek][1];const dug=[...document.querySelectorAll('.kare button')],secim=b=>{const k=b.dataset.k,od=!!b.dataset.od,s=od&&k!='sazrenk'?uyum({...S,poz:'dur',canta:'yok',efekt:'yok',sahne:'yok'},k,b.dataset.v,k!='canta'&&k!='bas'):uyum(S,k,b.dataset.v,true);return s};
  // gereken parçalar baştan, birlikte istenir
  for(const b of dug)for(const a of adlar(secim(b)))ac(a).catch(()=>{});
  for(const b of dug){const k=b.dataset.k,s=secim(b),G=gr.find(g=>g.k==k&&b.dataset.v in g.o);if(!G||n!=ks)return;const kk=/^(kolye|boyun|yaka|baski|marka|forma|fordesen)$/.test(k)?KAM.gogus:k=='sazrenk'?KAM.ust:k=='canta'&&b.dataset.v=='pelerin'?[-3.6,25,2.6]:KAM[G.kam];
  const g=await kur(s,true);if(n!=ks){at(g);return}dondur();if(av)av.visible=false;g.rotation.y=kk[2];sc.add(g);kucuk(b.querySelector('canvas'),kk,k=='sahne'?s:0,g.userData.tepe);sc.remove(g);at(g);if(av)av.visible=true;await new Promise(r=>setTimeout(r))}};
const isaret=()=>{for(const b of document.querySelectorAll('[data-k]')){if(b.tagName=='INPUT'){if(b!=document.activeElement||b.type=='range')b.value=S[b.dataset.k]}else if(0)b.value=S[b.dataset.k];else b.setAttribute('aria-pressed',(b.dataset.k=='ust'&&S.forma!='yok'?'':String(S[b.dataset.k]))===b.dataset.v)}};
const kamera=k=>{for(const[,G]of SEK)for(const g of G)if(g.k==k)return g.kam};
const sec=(k,v,od)=>{if(od&&S[k]===v&&!(k=='sazrenk'&&S.poz!='saz')&&!(k=='ust'&&S.forma!='yok'))v=k=='sazrenk'?'dogal':ILK[S.c][k];const kq=v=='yok'&&KAM[kamera(k)][2]?'boy':kamera(k);if(S[k]===v&&!/^for/.test(k)){git(kq);return}gecmis.push({...S});S=uyum(S,k,v);$('#geri').disabled=false;isaret();durum();uygula().then(()=>{git(kq);if(v!='yok'&&v!='madalya'&&/^(kupe|kolye|boyun|yaka)$/.test(k)&&ORTU(S)){yukY(t('Örtünün altında kalır'));setTimeout(()=>{if($('#yuk').textContent==t('Örtünün altında kalır'))yukY()},2600)}})};
const ELMAS='<svg class="elmas" viewBox="0 0 24 20" role="img" aria-label="Gold"><path d="M6 1h12l5 6.5L12 19 1 7.5z" fill="#e0b040"/><path d="M6 1l-5 6.5h22L18 1l-2.6 6.5L12 1 8.6 7.5z" fill="#f7dc8c"/><path d="M8.6 7.5h6.800L12 19z" fill="#c08f22"/></svg>',KILIT='<svg class="kilit" viewBox="0 0 24 24" role="img" aria-label="'+t('Kilitli')+'"><path d="M7 10V7.5a5 5 0 0 1 10 0V10" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="4.5" y="10" width="15" height="11" rx="3" fill="currentColor"/></svg>',pr=(k,v)=>PREMIUM.has(k+'.'+v)?ELMAS:ODUL[k+'.'+v]&&!kazanildi(k+'.'+v)?KILIT:'';
const kilitli=(S=S_())=>premium?[]:SEK.flatMap(([,G])=>G.filter(g=>PREMIUM.has(g.k+'.'+S[g.k])&&!eskiden(g.k+'.'+S[g.k])&&!(g.k=='ust'&&S.forma!='yok')&&!(g.k=='fordesen'&&S.forma=='yok')&&!(g.k=='sazrenk'&&S.poz!='saz')&&S[g.k]in g.o).map(g=>[g.k,g.o[S[g.k]]]));
// Kazanılmamış ama denenen parçalar
const S_=()=>S;const kazanilmamis=(S=S_())=>hepsi?[]:Object.keys(ODUL).filter(x=>{const[k,v]=x.split('.');return S[k]==v&&!kazanildi(x)&&!(k=='ust'&&S.forma!='yok')&&!(k=='sazrenk'&&S.poz!='saz')});
const kosul=x=>t(ODUL[x][1])+(ILER[x]?` · ${ILER[x][0]}/${ILER[x][1]}`:'');
const durum=()=>{const n=kilitli().length,o=kazanilmamis();$('#pr').hidden=!n&&!o.length;$('#pr .elmas').style.display=n&&!o.length?'':'none';if(o.length)$('#pr span').textContent=kosul(o[0]);else if(n)$('#pr span').textContent=t('Premium parça deniyorsun')};
const RAD={dogal:'Doğal',yok:'Yok',sac:'Saçla aynı'};
const panel=()=>{for(const b of document.querySelectorAll('#cins button'))b.setAttribute('aria-pressed',b.dataset.c==S.c);if(SEK[sek][2]&&SEK[sek][2]!=S.c)sek=1;
  $('#sek').innerHTML=SEK.map((s,i)=>s[2]&&s[2]!=S.c?'':`<button role="tab" aria-selected="${i==sek}" data-i="${i}">${t(s[0])}</button>`).join('');const gr=(k,o)=>Object.entries(o).filter(([v])=>gor(S.c,k,v));
  $('#ic').innerHTML=SEK[sek][1].filter(g=>!g.c||g.c==S.c).map(({k,ad:ad0,o,t:tr})=>{const ad=t(ad0);return`<h2>${ad}</h2>`+(tr=='o'?`<div class="kare odul">${Object.entries(ODUL).filter(([x])=>gor(S.c,...x.split('.'))).map(([x,[a,y]])=>{const[kk,v]=x.split('.'),ok=kazanildi(x),i=ILER[x];return`<button data-k="${kk}" data-v="${v}" data-od="1" class="${ok?'acik':''}"><canvas width="220" height="220"></canvas><b>${t(a)}</b><small>${ok?t('Kazandın'):t(y)}</small>${!ok&&i?`<i><s style="width:${Math.min(100,100*i[0]/i[1])}%"></s></i><small>${i[0]}/${i[1]}</small>`:''}${ok?'':KILIT}</button>`}).join('')}</div>`:tr=='s'?`<input type="range" id="s-${k}" aria-label="${ad}" data-k="${k}" min="${o[0]}" max="${o[1]}" step=".01">`:tr=='m'?`<input class="metin" id="m-${k}" type="text" ${k=='forno'?'inputmode="numeric"':'autocapitalize="characters"'} maxlength="${o}" autocomplete="off" aria-label="${ad}" data-k="${k}" placeholder="${k=='forno'?'10':t('Adın')}">`:tr=='c'?`<div class="renk">${o.map(c=>{const f=c.split('|');return`<button data-k="${k}" data-v="${c}" aria-label="${f[0]} ${f[1]}" style="background:linear-gradient(90deg,${f[0]} 50%,${f[1]} 50%)"></button>`}).join('')}</div>`:tr=='r'?`<div class="renk">${o.map(c=>`<button data-k="${k}" data-v="${c}" aria-label="${RAD[c]?t(RAD[c]):c}" title="${RAD[c]?t(RAD[c]):''}" style="background:${c=='yok'?'linear-gradient(135deg,transparent 47%,var(--vur) 47% 53%,transparent 53%)':c=='sac'?'linear-gradient(135deg,var(--ink) 50%,var(--kut) 50%)':c}"></button>`).join('')}${k=='takirenk'?'':`<label title="${t('Kendi rengin')}"><input type="color" id="c-${k}" data-c="${k}" aria-label="${ad}: ${t('Kendi rengin')}" value="${S[k][0]=='#'?S[k]:'#b04a48'}"></label>`}</div>`:tr=='z'?`<div class="zem">${gr(k,o).map(([v,a])=>`<button data-k="${k}" data-v="${v}"><canvas width="200" height="130"></canvas><span>${t(a)}</span>${pr(k,v)}</button>`).join('')}</div>`:tr=='y'?`<div class="yazi">${gr(k,o).map(([v,a])=>`<button data-k="${k}" data-v="${v}">${t(a)}${pr(k,v)}</button>`).join('')}</div>`:`<div class="kare">${gr(k,o).map(([v,a])=>`<button data-k="${k}" data-v="${v}"><canvas width="220" height="220"></canvas><span>${t(a)}</span>${pr(k,v)}</button>`).join('')}</div>`)}).join('');for(const c of document.querySelectorAll('.zem canvas'))zeminCiz(c,{...S,sahne:c.parentNode.dataset.v});
  $('#ic').scrollTop=0;isaret();const b=$('#sek [aria-selected=true]');const q=b.getBoundingClientRect(),z=$('#sek').getBoundingClientRect();$('#sek').scrollLeft+=q.left-z.left-z.width/2+q.width/2};
$('#cins').onclick=e=>{const c=e.target.closest('button')?.dataset.c;if(!c||c==S.c)return;gecmis.push({...S});const e_=S;S={...ILK[c]};for(const k of['ten','yuztip','gozboy','goz','gozrenk','buruntip','cilt','sacrenk','bg','nota','poz','gozluk','gozlukrenk','cam','saat','saatrenk'])S[k]=e_[k];if(S.yuztip=='hoca')S.yuztip='oval';$('#geri').disabled=false;panel();uygula().then(()=>{git('boy');resimler()})};
$('#sek').onclick=e=>{const b=e.target.closest('button');if(!b)return;sek=+b.dataset.i;panel();git(SEK[sek][1][0].kam);resimler()};
$('#ic').onclick=e=>{const b=e.target.closest('button[data-k]');if(b)sec(b.dataset.k,b.dataset.v,b.dataset.od)};
let kay=null,yaz=0;$('#ic').addEventListener('input',e=>{const i=e.target,k=i.dataset.k||i.dataset.c;if(!k)return;if(kay!=k){gecmis.push({...S});kay=k;$('#geri').disabled=false;git(kamera(k))}const v=i.type=='range'?+i.value:k=='forno'?(i.value=i.value.replace(/\D/g,'')):i.value;S=uyum(S,k,v);if(k=='forno'||k=='forad'||i.dataset.c)isaret();clearTimeout(yaz);yaz=setTimeout(uygula,i.type=='text'?180:0)});
$('#ic').addEventListener('change',()=>{kay=null;isaret()});
$('#geri').onclick=()=>{S=gecmis.pop();setTimeout(durum);$('#geri').disabled=!gecmis.length;panel();uygula().then(resimler)};
$('#ben').onclick=()=>{gecmis.push({...S});S={...ILK.e,...HOCAM};$('#geri').disabled=false;panel();durum();uygula().then(()=>{git('yuz');resimler()})};
$('#boyb').onclick=()=>git('boy');
const bir=a=>a[Math.random()*a.length|0],sans=(p,a,b='yok')=>Math.random()<p?bir(a):b,O=k=>{const A=[];for(const[,G]of SEK)for(const g of G)if(g.k==k)A.push(...(Array.isArray(g.o)?g.o:Object.keys(g.o)).filter(v=>v!='hoca'&&gor(S.c,k,v)));return A},OY=k=>O(k).filter(v=>v!='yok');
$('#sifir').onclick=()=>{gecmis.push({...S});S={...ILK[S.c]};$('#geri').disabled=false;panel();durum();uygula().then(()=>{git('boy');resimler()})};
$('#rast').onclick=()=>{gecmis.push({...S});const e=S.c=='e',dg=()=>1+(Math.random()-.5)*.14,koyu=KUM.slice(2);
  let s={...ILK[S.c],yuztip:bir(O('yuztip')),ten:bir(TEN),yuz:dg(),cilt:sans(.2,['cil','ben']),gozboy:S.gozboy,goz:bir(O('goz')),gozrenk:bir(O('gozrenk')),kas:bir(e?['orta','kalin','duz']:['ince','orta','kavisli']),kirpik:e?'sade':bir(['uzun','gur']),buruntip:bir(O('buruntip')),burun:dg(),agiz:bir(['gulus','gulus','kahkaha','tebessum','sakin']),dolgun:bir(O('dolgun')),ruj:e?'yok':sans(.6,O('ruj').slice(1)),rujbit:bir(['mat','parlak']),far:e?'yok':sans(.35,O('far').slice(1)),liner:e?'yok':sans(.45,['ince','kedi']),yanak:.25+Math.random()*.5,
   sac:bir(OY('sac')),sacrenk:bir(SAC.slice(0,8)),rofle:sans(.1,O('rofle').slice(1)),sakal:e?sans(.6,['uc','kirli','kisa','orta','gur','uzun','keci','duzgun','keskin','cember','balbo','uzunduz']):'yok',biyik:e?sans(.4,OY('biyik')):'yok',bas:sans(.22,OY('bas')),basrenk:bir(koyu),basdesen:bir(O('basdesen')),altg:bir(O('altg').filter(v=>v!='sort')),altrenk:bir(['#3d5a80','#24344f','#8fb0cc','#26272d','#8a5a34','#c9a77a','#5a5f6b']),ayak:bir(O('ayak').filter(v=>v!='krampon')),ayakrenk:bir(O('ayakrenk')),
   k1:bir(koyu),k2:bir(['#f6f1e6','#ffffff','#f2b632','#26272d']),gozluk:sans(.35,OY('gozluk')),gozlukrenk:bir(O('gozlukrenk')),cam:sans(.2,O('cam').slice(1)),kupe:e?'yok':sans(.55,OY('kupe')),saat:sans(.5,OY('saat')),saatrenk:bir(O('saatrenk')),bilek:sans(.25,['bileklik']),hizma:e?'yok':sans(.12,['var']),kulaklik:sans(.14,['bas','ic']),aksrenk:bir(koyu),boyunrenk:bir(KUM.slice(3)),canta:sans(.16,OY('canta')),cantarenk:bir(['#8a5a34','#26272d','#8f1f2b','#2c3e66']),poz:bir(O('poz')),beden:.96+Math.random()*.14,boyu:.93+Math.random()*.12,bg:bir(BG),sahne:sans(.25,OY('sahne')),marka:sans(.25,OY('marka'))};
  if(s.gozluk=='yok')s.cam='yok';
  if(Math.random()<.16){s.forno=String(1+Math.random()*98|0);s.fordesen=bir(O('fordesen'));s=uyum({...s,forrenk:bir(FORMA)},'forma',bir(['futbol','futbol','basket']))}else{s=uyum(s,'ust',bir(O('ust')));if(Math.random()<.35)s=uyum(s,'desen',bir(['cizgi','kareli','puan','cicek','kilim']));else if(Math.random()<.3)s=uyum(s,'baski',bir(OY('baski')));if(Math.random()<.12)s=uyum(s,'boyun','atki')}
  if(!premium)for(const[,G]of SEK)for(const g of G)if(PREMIUM.has(g.k+'.'+s[g.k]))s[g.k]=ILK[s.c][g.k];
  for(const x of Object.keys(ODUL)){const[k,v]=x.split('.');if(s[k]==v&&!kazanildi(x))s[k]=ILK[s.c][k]}
  if(ORTU(s)){if(/^(atlet|elbise|abiye|tisort|polo|vyaka)$/.test(ustu(s)))s=uyum(s,'ust','uzunelbise');if(/^(etek|sort|kalemetek)$/.test(s.altg))s.altg='uzunetek';s.boyun='yok'}
  S=s;$('#geri').disabled=false;panel();uygula().then(()=>{git('boy');resimler()})};
const par=new Map();let tut=null;const yogun=(cy,oran)=>{const d0=uzak(kam[1],W/H),yeniD=Math.min(30,Math.max(4,kam[1]*oran)),d1=uzak(yeniD,W/H),p=1-2*(cy-sahne.getBoundingClientRect().top)/H,m=(kam.m??0)+p*TN*(d0-d1);kam=[(m+7.5)/S.boyu-7.5,yeniD]},iste=()=>{if(!yogun.b){yogun.b=1;requestAnimationFrame(()=>{yogun.b=0;cizAna()})}};
const ara=()=>{const[a,b]=[...par.values()];return[Math.hypot(a[0]-b[0],a[1]-b[1]),(a[1]+b[1])/2]};
sahne.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;an++;par.set(e.pointerId,[e.clientX,e.clientY]);sahne.setPointerCapture(e.pointerId);tut=par.size==1?[e.clientX,yon]:par.size==2?ara():null});
sahne.addEventListener('pointermove',e=>{const o=par.get(e.pointerId);if(!o)return;const dy=e.clientY-o[1];par.set(e.pointerId,[e.clientX,e.clientY]);if(par.size==2&&tut){const n=ara();yogun(n[1],tut[0]/Math.max(20,n[0]));tut=n}else if(par.size==1&&tut){yon=tut[1]+(e.clientX-tut[0])*.009;const m=(kam.m??0)+dy*2*TN*uzak(kam[1],W/H)/H;kam=[(m+7.5)/S.boyu-7.5,kam[1]]}iste()});
const birak=e=>{par.delete(e.pointerId);if(par.size==1){const[a]=par.values();tut=[a[0],yon]}else tut=null;yon=((yon+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI};sahne.addEventListener('pointerup',birak);sahne.addEventListener('pointercancel',birak);
sahne.addEventListener('wheel',e=>{e.preventDefault();an++;yogun(e.clientY,1+e.deltaY*.001);iste()},{passive:false});
// Kaydet: Premium parçası varsa önce sorulur
const pen=$('#pen'),kaydet=()=>{const k=kilitli(),o=kazanilmamis();if(k.length||o.length){$('#pen h3 .elmas').style.display=k.length?'':'none';$('#pen h3 span').textContent=t(k.length?'Elmaslı parçalar':'Henüz açılmadı');$('#pen p').textContent=[k.length?t('Bu parçalar Gold ve Premium üyelere özel:')+' '+k.map(([,a])=>t(a)).join(', ')+'.':'',...o.map(x=>t(ODUL[x][0])+': '+kosul(x)+'.')].filter(Boolean).join(' ');if($('#pak'))$('#pak').hidden=!k.length;pen.showModal();return}const[foto,kucuk]=profilResmi();gonder({tur:'kaydet',foto,kucuk,tam:tamResmi(),s:S});$('#kay').disabled=true;yukY(t('Kaydediliyor…'));setTimeout(()=>{$('#kay').disabled=false;yukY('')},6000)};
$('#kay').onclick=kaydet;$('#vaz').onclick=()=>pen.close();$('#pak').onclick=()=>{pen.close();gonder({tur:'paket'})};
$('#cik').onclick=async()=>{pen.close();gecmis.push({...S});const y={...S};for(const[k]of kilitli())y[k]=ILK[S.c][k];for(const x of kazanilmamis()){const k=x.split('.')[0];y[k]=ILK[S.c][k]}S=y;$('#geri').disabled=false;panel();durum();await uygula();if(UY.uyg)kaydet();else resimler()};
$('#dene').onclick=()=>{premium=!premium;hepsi=premium;$('#dene').setAttribute('aria-pressed',premium);panel();durum();resimler()};
// Fotoğraf modu: eski uygulama resmi alamaz, orada düğme görünmez (uygulama foto: true gönderir)
$('#foto-ac').hidden=!!UY.uyg&&!UY.foto;$('#foto-ac').onclick=async()=>{if(fotoda||!av)return;fotoda=true;ks++;an++;if(!donuk.hidden)donuk.hidden=true;const ac=document.activeElement;
  try{const m=await import('./foto.js?v='+SURUM+'d');await m.foto({T,kur,at,S,UY,t,gonder,cekim,zeminCiz,kilitli,kazanilmamis,kosul,KILIT,gold:()=>premium,kapat:()=>{fotoda=false;cizAna();resimler();ac?.focus?.({preventScroll:true})}})}catch(e){console.error(e);if(!document.getElementById('foto'))fotoda=false}};
$('#ben').hidden=!BEN;
if(UY.uyg){document.body.classList.add('uyg');sahne.style.setProperty('--ust',(+UY.ust||0)+'px');if(UY.s)S=cevir(UY.s);if(BEN&&UY.s?.kilo==null){gecmis.push({...S});$('#geri').disabled=false;S={...ILK.e,...HOCAM}}if(UY.play)$('#pak').remove();$('#dene').remove();if(UY.tema)document.documentElement.dataset.theme=UY.tema}else{$('#kay').remove();$('#pak').remove()}
for(const e of document.querySelectorAll('[data-t]'))e.textContent=t(e.dataset.t);document.documentElement.lang=DIL;
const boyut=new ResizeObserver(()=>{W=sahne.clientWidth;H=sahne.clientHeight;R.setSize(W,H,false);zemin();cizAna();let h='';for(let i=0;i<14;i++){const x=(i*37%100),y=(i*61%96)+4;h+=`<text x="${x}%" y="${y}%" font-size="${26+i*13%30}" fill="currentColor" transform="rotate(${i*47%40-20} ${W*x/100} ${H*y/100})">${'♪♫♩♬'[i%4]}</text>`}$('#nota').innerHTML=h});
// Konser (konser.js): avatar sahnede, arkasında saz heyeti. Açıkken ana sahne gizlidir, aynı çizici kullanılır.
$('#konser-ac').hidden=false;$('#konser-ac').onclick=async()=>{if(fotoda||!av)return;fotoda=true;ks++;an++;if(!donuk.hidden)donuk.hidden=true;av.visible=false;const ac=document.activeElement,geri=()=>{fotoda=false;av.visible=true;R.setSize(W||1,H||1,false);cizAna();resimler();ac?.focus?.({preventScroll:true})};
  try{const m=await import('./konser.js?v='+SURUM+'e');await m.konser({T,kur,at,S,ILK,UY,t,gonder,R,sc,gold:()=>premium,kapat:geri})}catch(e){console.error(e);if(!document.getElementById('konser'))geri()}};
// Makam Üstadı töreni (toren.js): aynı avatar, kendi sahnesinde. Uygulama { uyg, toren: true, s, yazi } gönderir.
const basla=async d=>{if(UY.ev){boyut.disconnect();const m=await import('./ev.js?v='+SURUM+'g');await m.ev({T,kur,R,sc,UY,gonder,golgeDoku,ILK,cevir});return}if(UY.yaris){boyut.disconnect();const m=await import(globalThis.YARIS);await m.yaris({T,kur,R,sc,UY,gonder,golgeDoku,ILK,cevir});return}if(UY.iz){boyut.disconnect();document.body.classList.add('toren');UY.v=SURUM+'z';const m=await import('./iz.js?v='+UY.v);await m.iz({T,kur,R,sc,S,UY,gonder,golgeDoku});return}if(UY.toren){boyut.disconnect();document.body.classList.add('toren');const m=await import('./toren.js?v='+SURUM+'b');await m.toren({T,kur,R,sc,S,UY,gonder,golgeDoku});return}if(UY.konser){boyut.disconnect();   // Profil → Konser ver: avatar düzenleyicisi hiç kurulmaz, yalnız sahne; çıkış uygulamanın ✕ düğmesi
  try{const m=await import('./konser.js?v='+SURUM+'e');await m.konser({T,kur,at,S,ILK,UY,t,gonder,R,sc,gold:()=>premium,tek:true})}catch(e){console.error(e);if(!document.getElementById('konser')){const p=document.createElement('p');p.id='konser-yok';p.setAttribute('role','alert');p.textContent=t('Konser açılamadı. Kapatıp tekrar dene.');document.body.append(p)}}return}
  if(d?.S){S=cevir(d.S);sek=d.sek|0}await Promise.race([Promise.all(['800 40px Figtree','900 40px Figtree'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,1500))]).catch(()=>{});if(UY.kopya){boyut.observe(sahne);await uygula();if(av){const[,kucuk]=profilResmi();gonder({tur:'kopya',kucuk,tam:tamResmi()});if(UY.cikartma)await cikartmaCiz()}return}   // görünmeden açıldı: yalnız kayıtlı avatarın kopyaları (uygulama: AvatarKopyasi)
  panel();boyut.observe(sahne);await uygula();await resimler()};
window.claude?.hot?.snapshot(()=>({S,sek}));window.claude?.hot?.ready?window.claude.hot.ready(basla):basla(window.claude?.hot?.data);
if(location.hash=='#sinama')window.__av={cikartmaCiz,sec,git,uyum:(k,v)=>{S=uyum(S,k,v)},ayar:async s=>{const{c='e',_=[],...q}=s;S={...ILK[c],...q};for(const[k,v]of _)S=uyum(S,k,v);await uygula()},yon:y=>{yon=y;cizAna()},kamD:k=>{kam=[k[0],k[1]];yon=k[2]||0;cizAna()},kam:k=>{kam=[...KAM[k]];yon=KAM[k][2];cizAna()}};
