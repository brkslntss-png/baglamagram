// Saz evinde halay (Burak, 2 Ocak 2027: "metronomuna göre avatarlar dans eder"). İki kayıt: konser/halay-agir.m4a, halay-hizli.m4a.
// Şarkıların temposu hafif oynadığı için adımlar sabit metronoma değil, kayıttan çıkarılan vuruş haritasına bağlıdır
// (her dördüncü vuruşun yeri, ms; fark olarak. Üretim: uygulama deposu scripts/ritim/muzik.py → akis).
const F={agir:[1026,2433,2432,2443,2450,2450,2450,2450,2450,2444,2451,2449,2450,2448,2452,2446,2448,2450,2450,2444,2450,2444,2450,2444,2444,2444,2444,2443,2433,2438,2438,2438,2441,2435,2431,2428,2429,2424,2422,2422,2420,2417,2418,2414,2415,2417,2416,2414,2418,2408,2405,2407,2402,2402,2401,2404,2401,2397,2401,2402,2397,2397,2402,2399,2401,2480,2483,2519,2415,2402,2398,2408,2489,2458],
  hizli:[389,2001,1996,1998,2001,2000,1976,1848,1905,1856,1897,1869,1886,1993,1997,1998,1992,1882,1870,1987,1995,1986,1985,1895,1848,1894,1844,1942,1979,1974,1973,1976,1970,1971,1967,1965,1964,1962,1960,1960,1960,1957,1956,1957,1956,1956,1957,1953,1949,1949,1948,1942,1952,1946,1945,1944,1948,1943,1944,1937,1943,1937,1937,1937,1937,1936,1932,1935,1933,1929,1930,1932,1927,1929,1927,1921,1926,1921,1923,1924,1914,1917,1919,1914,1912,1907,1911,1912,1910,1912,1908,1910,1899,1899]};
export const HALAY=[null,{ad:'Ağır halay',dosya:'halay-agir',sure:182},{ad:'Hızlı halay',dosya:'halay-hizli',sure:183}];
const YER_=['','agir','hizli'].map(a=>{let t=0;return a?F[a].map(d=>(t+=d)/1000):null});
/** Şarkının t. saniyesindeki vuruş (kesirli) */
export function vurus(tur,t){const L=YER_[tur];if(t<=L[0])return(t-L[0])/((L[1]-L[0])/4);let a=0,b=L.length-1;if(t>=L[b])return b*4+(t-L[b])/((L[b]-L[b-1])/4);while(b-a>1){const m=a+b>>1;L[m]<=t?a=m:b=m}return(a+(t-L[a])/(L[b]-L[a]))*4}

// Adımlar: her satır bir sayı. Bacak [öne, yana, diz]; yan: sağa alınan yol (m); eg: gövde; zi: sıçrama
const HIZLI=[ // sağ, sol çapraz, sağ, sol ileri, sol yere, sağ ileri
  {R:[.28,.26,.55],L:[.05,-.10,.22],yan:.20,eg:.04},{L:[.50,-.22,.75],R:[.02,-.06,.20],yan:.18,eg:.07},{R:[.28,.26,.55],L:[.05,-.10,.22],yan:.20,eg:.03},
  {L:[1.02,0,.35],R:[.06,0,.30],yan:0,eg:-.07,zi:.05},{L:[.35,0,.85],R:[.05,0,.25],yan:-.05,eg:.06},{R:[1.02,0,.35],L:[.06,0,.30],yan:0,eg:-.07,zi:.05}];
const AGIR=[ // sağ, sol yanına, sağ, sol ileri uzanır, eğil, doğrul
  {R:[.20,.30,.42],L:[.10,-.08,.30],yan:.24,eg:.05},{L:[.26,-.18,.50],R:[.12,-.04,.30],yan:.20,eg:.09},{R:[.20,.30,.42],L:[.10,-.08,.30],yan:.24,eg:.03},
  {L:[.78,0,.30],R:[.16,0,.46],yan:0,eg:-.05},{L:[.55,0,1.0],R:[.42,0,.80],yan:-.06,eg:.34},{R:[.62,0,.32],L:[.20,0,.50],yan:0,eg:-.04}];
const DURUS=[.07,0,.15], yum=f=>f*f*(3-2*f), TOP=A=>A.reduce((s,a)=>s+a.yan,0);
/** Vuruşa göre beden: bacaklar, gövde, sıçrama, kolların salınışı ve baştan beri sağa alınan yol */
export function adim(tur,v){const A=tur==1?AGIR:HIZLI,b=tur==1?v/2:v,n=Math.floor(b),f=b-n,i=(n%6+6)%6,a=A[i],s=Math.sin(Math.PI*Math.min(1,f*1.08)),k=s>0?Math.pow(s,.8):0;
  const ba=n_=>{const h=a[n_];return DURUS.map((d,j)=>d+(h[j]-d)*k)};let yol=Math.floor(n/6)*TOP(A);for(let j=0;j<i;j++)yol+=A[j].yan;yol+=a.yan*yum(Math.min(1,f*1.25));
  return{L:ba('L'),R:ba('R'),egil:.04+(a.eg||0)*k,zip:(a.zi||0)*k,sal:Math.sin(b*Math.PI)*(tur==1?.16:.10),omuz:Math.sin(b*Math.PI*2)*(tur==1?.05:.09),yol}}
// Halka: başı çeken en sağdadır, herkes ortaya bakar. i: sıradaki yeri
export const ARA=.60;
export const halka=(M,r,yol,i)=>{const th=yol/r+.9-i*ARA/r;return{x:M.x+Math.sin(th)*r,z:M.z+Math.cos(th)*r,y:th+Math.PI,th}};
