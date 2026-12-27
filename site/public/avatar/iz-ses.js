// Saz Hırsızı · sesler: hepsi burada hesaplanır (bağlama teli, bardak, müzik kutusu, davul, mırıltı, yağmur…).
let c=null,ana=null;const onb=new Map();
export const ses=()=>{if(!c){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;try{if(/iPad|iPhone|iPod/.test(navigator.userAgent)&&navigator.audioSession)navigator.audioSession.type='playback'}catch{}
  c=new A({latencyHint:'interactive'});ana=c.createGain();ana.gain.value=.85;const l=c.createDynamicsCompressor();l.threshold.value=-6;l.ratio.value=12;l.attack.value=.003;l.release.value=.15;ana.connect(l);l.connect(c.destination)}
  if(c.state!=='running')c.resume?.().catch?.(()=>{});return c};
const tampon=(k,sn,f)=>{ses();let b=onb.get(k);if(!b){const sr=c.sampleRate,n=Math.floor(sr*sn);b=c.createBuffer(1,n,sr);f(b.getChannelData(0),sr,n);onb.set(k,b)}return b};
const gurultu=t=>{let s=t;return()=>(s=s*16807%2147483647)/1073741823.5-1};
let canli=[];
const cal=(b,t=0,g=1,o={})=>{const s=c.createBufferSource(),v=c.createGain();s.buffer=b;s.playbackRate.value=o.hiz||1;v.gain.value=g;s.connect(v);v.connect(o.cikis||ana);const w=c.currentTime+.03+t;s.start(w);if(o.sus){v.gain.setValueAtTime(g,w+o.sus);v.gain.linearRampToValueAtTime(0,w+o.sus+.08);s.stop(w+o.sus+.1)}canli.push(s);s.onended=()=>{canli=canli.filter(x=>x!==s)};return s};
export const sus=()=>{for(const s of canli)try{s.stop()}catch{}canli=[]};
// Telli çalgı (Karplus–Strong; uygulamadaki ses motorunun bağlaması). Tam ses çalma hızıyla tutturulur.
const tel=f=>{const sr=c.sampleRate,p=Math.max(2,Math.round(sr/f)),b=tampon('t'+p,2.4,(d,_,n)=>{const r=new Float32Array(p),g=gurultu(7);for(let i=0;i<p;i++)r[i]=g();let i=0,o=0;const k=.996-Math.min(.006,f/200000);for(let j=0;j<n;j++){const a=r[i],e=r[(i+1)%p];r[i]=k*.5*(a+e);i=(i+1)%p;const v=a*.85+(a-o)*.35;o=a;d[j]=v*Math.min(1,j/(sr*.003))*(j>n-sr*.3?(n-j)/(sr*.3):1)*.7}});return[b,f*(p+.5)/sr]};
export const cek=(f,t=0,g=.9,sn)=>{const[b,h]=tel(f);cal(b,t,g,{hiz:h,sus:sn})};
export const bardak=(f,t=0,g=.55)=>cal(tampon('b'+Math.round(f*10),2.2,(d,sr,n)=>{for(let j=0;j<n;j++){const x=j/sr;d[j]=(Math.sin(6.2832*f*x)*Math.exp(-x*2.6)+.32*Math.sin(6.2832*f*2.76*x)*Math.exp(-x*6)+.13*Math.sin(6.2832*f*5.4*x)*Math.exp(-x*13))*.6*Math.min(1,j/40)}}),t,g);
export const kutu=(f,t=0,g=.5)=>cal(tampon('k'+Math.round(f*10),1.5,(d,sr,n)=>{for(let j=0;j<n;j++){const x=j/sr;d[j]=(Math.sin(6.2832*f*x)*Math.exp(-x*4.2)+.22*Math.sin(6.2832*f*4.02*x)*Math.exp(-x*11)+.10*Math.sin(6.2832*f*9.7*x)*Math.exp(-x*30))*.65*Math.min(1,j/20)}}),t,g);
export const davul=(k,t=0,g=.9)=>cal(tampon('d'+k,k=='dum'?.55:.22,(d,sr,n)=>{const g2=gurultu(11);let a=0,b=0,l=0;for(let i=0;i<n;i++){const x=i/sr,z=g2();let v;if(k=='dum'){a+=6.2832*(62+95*Math.exp(-x*28))/sr;l+=(z-l)*.08;v=Math.sin(a)*Math.exp(-x*6.5)+l*1.6*Math.exp(-x*55)}else{a+=6.2832*430/sr;b+=6.2832*654/sr;v=(Math.sin(a)*.6+Math.sin(b)*.3)*Math.exp(-x*26)+z*.45*Math.exp(-x*70)}d[i]=v*.62*Math.min(1,i/(sr*.0015))}}),t,g);
// Mırıltı: iki sesli "mm… mm" (portreler); kalin: erkek sesi
export const mirilti=(f1,f2,t=0,kalin=false)=>{const w=c.currentTime+.04+t,o=c.createOscillator(),o2=c.createOscillator(),v=c.createGain(),a=c.createBiquadFilter(),b=c.createBiquadFilter(),l=c.createOscillator(),lg=c.createGain();o.type='sawtooth';o2.type='triangle';a.type='lowpass';a.frequency.value=kalin?520:760;a.Q.value=1.2;b.type='peaking';b.frequency.value=kalin?300:420;b.gain.value=9;b.Q.value=1.4;l.frequency.value=5.2;lg.gain.value=f1*.006;l.connect(lg);
  for(const q of[o,o2]){lg.connect(q.frequency);q.frequency.setValueAtTime(f1,w);q.frequency.setValueAtTime(f1,w+.72);q.frequency.linearRampToValueAtTime(f2,w+.82);q.connect(a)}a.connect(b);b.connect(v);v.connect(ana);
  v.gain.setValueAtTime(0,w);v.gain.linearRampToValueAtTime(.30,w+.10);v.gain.setValueAtTime(.30,w+.62);v.gain.linearRampToValueAtTime(.05,w+.74);v.gain.linearRampToValueAtTime(.30,w+.88);v.gain.setValueAtTime(.30,w+1.45);v.gain.linearRampToValueAtTime(0,w+1.75);for(const q of[o,o2,l]){q.start(w);q.stop(w+1.8);canli.push(q)}};
// Kısa oda sesleri
const vur=(ad,sn,f)=>(t=0,g=1)=>cal(tampon(ad,sn,f),t,g);
const tok=(f,s,gz,k=1)=>(d,sr,n)=>{const g=gurultu(5);let l=0;for(let i=0;i<n;i++){const x=i/sr;l+=(g()-l)*gz;d[i]=(Math.sin(6.2832*f*x*(1-.25*x))*.6+l*1.4)*Math.exp(-x*s)*k*Math.min(1,i/30)}};
export const adim=vur('adim',.13,tok(92,46,.10,.55)), dugme=vur('dugme',.10,tok(310,60,.5,.6)), takildi=vur('takildi',.34,(d,sr,n)=>{const g=gurultu(9);for(let i=0;i<n;i++){const x=i/sr,y=x>.13?x-.13:x;d[i]=(Math.sin(6.2832*150*y)*.7+g()*.3)*Math.exp(-y*42)*.7}});
export const kilit=vur('kilit',.6,(d,sr,n)=>{const g=gurultu(4);for(let i=0;i<n;i++){const x=i/sr;let v=0;for(const[a,f,k]of[[0,1900,70],[.09,1300,60],[.24,240,16]])if(x>a){const y=x-a;v+=(Math.sin(6.2832*f*y)*.5+g()*.35)*Math.exp(-y*k)}d[i]=v*.6}});
export const tahta=vur('tahta',.7,(d,sr,n)=>{const g=gurultu(8);let l=0;for(let i=0;i<n;i++){const x=i/sr;l+=(g()-l)*.06;d[i]=(l*3.2*Math.sin(Math.PI*Math.min(1,x/.62))+ (x>.55?Math.sin(6.2832*110*(x-.55))*Math.exp(-(x-.55)*30)*.8:0))*.7}});
export const kagit=vur('kagit',.42,(d,sr,n)=>{const g=gurultu(6);let o=0;for(let i=0;i<n;i++){const x=i/sr,z=g();d[i]=(z-o)*.16*Math.sin(Math.PI*x/.42)*(.5+.5*Math.sin(x*95));o=z}});
export const bul=()=>[0,.10,.20,.34].forEach((t,i)=>cek([293.66,349.23,440,587.33][i],t,.6)), parca=()=>[0,.14,.28,.42,.62].forEach((t,i)=>{cek([220,293.66,349.23,440,587.33][i],t,.8);kutu([440,587.33,698.46,880,1174.66][i],t+.03,.22)});
// Ortam: camda tek tük damla (atölye), işleyen saat (konak). Sürekli gürültü yok: hışırtı gibi duyuluyordu (Burak, 27 Aralık 2026).
let ort=null;export const ortam=k=>{try{ort?.s.stop()}catch{}ort=null;if(!k||!c)return;const s=c.createBufferSource(),v=c.createGain();
  s.buffer=k=='yagmur'?tampon('oyagmur',13,(d,sr,n)=>{let t=3;const g=()=>(t=t*16807%2147483647)/2147483647;g();g();for(let i=0;i<30;i++){const b=g()*(n-sr*.2)|0,f=520+g()*620,a=.05+.16*g()*g(),u=sr*.09|0;for(let j=0;j<u;j++){const x=j/sr;d[b+j]+=Math.sin(6.2832*(f*x+f*.9*x*x))*Math.exp(-x*62)*a*Math.min(1,j/60)}}})
    :tampon('osaat',2,(d,sr)=>{[[0,980],[1,760]].forEach(([b,f])=>{for(let j=0;j<sr*.05;j++){const x=j/sr;d[(b*sr|0)+j]=(Math.sin(6.2832*f*x)*.6+Math.sin(6.2832*f*2.3*x)*.2)*Math.exp(-x*130)*.16*Math.min(1,j/12)}})});
  s.loop=true;v.gain.value=0;v.gain.linearRampToValueAtTime(k=='yagmur'?.55:.5,c.currentTime+2);s.connect(v);v.connect(ana);s.start();ort={s,v}};
export const uyu=()=>c?.suspend?.(), uyan=()=>c?.resume?.();
// Plak: gramofondan gelir gibi dar bantlı ve cızırtılı çıkış
export const plak=sn=>{const a=c.createBiquadFilter(),b=c.createBiquadFilter(),v=c.createGain();a.type='highpass';a.frequency.value=230;b.type='lowpass';b.frequency.value=3400;v.gain.value=1.15;a.connect(b);b.connect(v);v.connect(ana);cal(tampon('ciz',3,(d,sr,n)=>{const g=gurultu(21);for(let i=0;i<n;i++){const z=g();d[i]=(Math.abs(z)>.9998?z*.22:0)}}),0,.9,{cikis:v,hiz:1,sus:Math.min(2.9,sn)});if(sn>2.9)for(let t=2.8;t<sn;t+=2.8)cal(onb.get('ciz'),t,.9,{cikis:v,sus:Math.min(2.9,sn-t)});
  return{cek:(f,t,g)=>{const[b2,h]=tel(f);cal(b2,t,g,{hiz:h,cikis:a})},davul:(k,t,g)=>{const s=davul(k,t,0);const b3=onb.get('d'+k);cal(b3,t,g,{cikis:a})}}};

// Kapalı çarşı: bakır tas (büyük kalın ve uzun, küçük ince ve kısa) ve karanlıktaki çekiç
const cinla=(f,sn,P)=>(d,sr,n)=>{for(let j=0;j<n;j++){const x=j/sr;let v=0;for(const[o,g,k]of P)v+=Math.sin(6.2832*f*o*x)*g*Math.exp(-x*k);d[j]=v*.5*Math.min(1,j/20)*(j>n-800?(n-j)/800:1)}};
export const tas=(b,t=0,g=.8)=>cal(b?tampon('tasb',2.4,cinla(233,2.4,[[1,.9,2],[2.31,.5,3.4],[3.84,.25,6],[6.1,.12,14]])):tampon('task',1.3,cinla(587,1.3,[[1,.8,4.5],[2.4,.4,8],[4.1,.2,15]])),t,g);
export const cekic=(t=0,g=.9)=>cal(tampon('cekic',.32,cinla(1040,.32,[[1,.5,16],[1.52,.4,22],[2.74,.25,40],[.19,.6,48]])),t,g);
