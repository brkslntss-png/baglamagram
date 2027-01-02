// Okey kuralları (saf; sınama: uygulama deposu scripts/ev/test-okey.mjs). Taş 0–105: renk = (t%52)/13, sayı = t%13+1, iki takım; 104–105 sahte okey.
// Dağıtım tohumdan, Çırakların hamlesi yalnız durumdan hesaplanır: bütün telefonlar aynı oyunu kendi yürütür, ağdan yalnız insanların hamlesi gider.
export const renk=t=>t>103?-1:(t%52)/13|0, sayi=t=>t>103?0:t%13+1;
const rasgele=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export function dagit(tohum){const r=rasgele(tohum+1),D=Array.from({length:106},(_,i)=>i);for(let i=105;i>0;i--){const j=Math.floor(r()*(i+1));[D[i],D[j]]=[D[j],D[i]]}
  const g=D.findIndex(t=>t<104),gos=D.splice(g,1)[0],ilk=tohum%4,el=[[],[],[],[]];for(let p=0;p<4;p++)el[p]=D.splice(0,p==ilk?15:14);return{gos,okR:renk(gos),okS:sayi(gos)%13+1,el,yigin:D,atik:[[],[],[],[]],sira:ilk,cekti:true,tur:0,bitti:null,son:null}}
/** Oyundaki değeri: okey taşı 0 (joker); sahte okey, okeyin gerçek yerine geçer */
export const deger=(G,t)=>t>103?G.okR*13+G.okS:renk(t)==G.okR&&sayi(t)==G.okS?0:renk(t)*13+sayi(t);
const say=(G,L)=>{const c=new Int8Array(53);for(const t of L)c[deger(G,t)]++;return c};
// ilk taşı içeren bütün gruplar: aynı sayı üç/dört renk ya da aynı renk 3–5 ardışık (12-13-1 olur, 13-1-2 olmaz)
const gruplar=(c,ilk)=>{const r=(ilk-1)/13|0,s=(ilk-1)%13+1,O=[];
  for(let m=1;m<16;m++){if(!(m>>r&1))continue;const n=(m&1)+(m>>1&1)+(m>>2&1)+(m>>3&1);if(n<3)continue;const L=[];let j=0;for(let q=0;q<4;q++)if(m>>q&1){const v=q*13+s;if(c[v]||q==r)L.push(v);else{L.push(0);j++}}if(j<=c[0])O.push([L,j])}
  for(const s1 of s==1?[1,14]:[s])for(let u=3;u<=5;u++)for(let b=Math.max(1,s1-u+1);b<=s1&&b+u-1<=14;b++){const L=[];let j=0;for(let q=b;q<b+u;q++){const v=r*13+(q-1)%13+1;if(q==s1||c[v])L.push(v);else{L.push(0);j++}}if(j<=c[0])O.push([L,j])}return O};
/** En çok kaç taş gruplara girer; tam=true ise hepsi girmeli. Döner: {n, L:[grup…]} */
export function diz(G,el,tam=false){const c=say(G,el);let en={n:-1,L:[]};const hepsi=el.length;let adim=0;const ara=(n,atla,L)=>{if(en.n==hepsi||++adim>26000)return;let i=1;while(i<53&&!c[i])i++;if(i==53){const k=n;if(k>en.n&&(!tam||atla==0&&c[0]==0))en={n:k,L:L.slice()};return}
    if(!tam){let kal=0;for(let j=i;j<53;j++)kal+=c[j];if(n+kal+c[0]<=en.n)return}
    for(const[g,j]of gruplar(c,i)){c[0]-=j;for(const v of g)if(v)c[v]--;L.push(g);ara(n+g.length,atla,L);L.pop();for(const v of g)if(v)c[v]++;c[0]+=j}
    if(!tam){c[i]--;ara(n,atla+1,L);c[i]++}};ara(0,0,[]);return en}
export function cift(G,el){const c=say(G,el);let tek=0;for(let i=1;i<53;i++)tek+=c[i]&1;return{tek,ok:tek<=c[0]&&(c[0]-tek)%2==0}}
/** 14 taş elden çıkıyor mu */
export const biter=(G,el)=>el.length==14&&(cift(G,el).ok||diz(G,el,true).n==14);
const bag=(G,el,t)=>{const v=deger(G,t);if(!v)return 99;const c=say(G,el),r=(v-1)/13|0,s=(v-1)%13+1,V=(q,k)=>k<1||k>14?0:c[q*13+(k-1)%13+1]?1:0;let p=3*(V(r,s-1)+V(r,s+1))+1.6*(V(r,s-2)+V(r,s+2));for(let q=0;q<4;q++)if(q!=r)p+=2.4*V(q,s);return p};
const puan=(G,el)=>diz(G,el).n*12+el.reduce((a,t)=>a+Math.min(9,bag(G,el,t)),0);
/** Çırağın hamlesi: {yan: soldakinin attığını alır mı, at: taş, bitir} */
export function akil(G){const p=G.sira,sol=(p+3)%4;let el=G.el[p],yan=false;if(!G.cekti){const a=G.atik[sol].at(-1);if(a!=null){const n0=diz(G,el).n,n1=diz(G,[...el,a]).n;yan=deger(G,a)==0||n1>=n0+2}el=[...el,yan?a:G.yigin[0]]}
  return{yan,...atis(G,el)}}
export function atis(G,el){let at=null,en=-1e9;const s=el.slice().sort((a,b)=>a-b),gor=new Set();for(const t of s){const v=deger(G,t);if(gor.has(v))continue;gor.add(v);const k=el.slice();k.splice(k.indexOf(t),1);if(biter(G,k))return{at:t,bitir:true}}
  const P=s.map(t=>[bag(G,el,t),t]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,6);for(const[,t]of P){if(deger(G,t)==0)continue;const k=el.slice();k.splice(k.indexOf(t),1);const v=puan(G,k);if(v>en){en=v;at=t}}return{at:at??s[0],bitir:false}}
export const cek=(G,yan)=>{if(G.cekti||G.bitti)return null;const p=G.sira,sol=G.atik[(p+3)%4];let t;if(yan){if(!sol.length)return null;t=sol.pop()}else{if(!G.yigin.length){G.bitti={kim:-1};return null}t=G.yigin.shift()}G.el[p].push(t);G.cekti=true;G.son={p,yan,t};return t};
export const at=(G,t,bitir)=>{const p=G.sira,i=G.el[p].indexOf(t);if(!G.cekti||i<0||G.bitti)return false;const k=G.el[p].slice();k.splice(i,1);if(bitir&&!biter(G,k))return false;G.el[p]=k;if(bitir){G.bitti={kim:p};G.atik[p].push(t);return true}G.atik[p].push(t);G.sira=(p+1)%4;G.cekti=false;G.tur++;if(!G.yigin.length&&!G.atik[p].length)G.bitti={kim:-1};return true};
/** Elin ıstakadaki dizilişi: gruplar arada boşlukla, kalanlar sonda. 30 göz */
export function istaka(G,el){const k=el.slice(),al=v=>{const i=k.findIndex(t=>deger(G,t)==v);return i<0?null:k.splice(i,1)[0]},S=Array(30).fill(null);const{L}=diz(G,el);const grup=L.map(g=>g.map(al).filter(t=>t!=null));k.sort((a,b)=>(deger(G,a)||99)-(deger(G,b)||99));let i=0;for(const g of grup){if(i<15&&i+g.length>15)i=15;if(i+g.length>30)break;for(const t of g)S[i++]=t;if(i%15)i++}for(const t of el)if(!S.includes(t)){let j=i;while(j<30&&S[j]!=null)j++;if(j>=30)j=S.indexOf(null);S[j]=t}return S}
