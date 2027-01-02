// Saz evinde çalan müzikler her cihazda AYNI ANDA aynı yerden çalar (Burak, 2 Ocak 2027: "arkasında aynı şarkı geriden gelerek üst üste çalıyor").
// Herkes ortak saate bakar: şarkının kaçıncı saniyesinde olunması gerektiği saatten hesaplanır, çalan ses oraya kaydırılır.
// Aynı tarayıcıda ev iki sekmede açıksa müzik yalnız son dokunulan sekmede çalar.
export const S16=()=>Date.now()/62.5; // ortak saat, saniyenin on altıda biri
/** Ses öğesini pos saniyesine yaklaştırır: uzaksa atlar, yakınsa hızını sezilmeyecek kadar değiştirir */
export function esle(a,pos){if(!a||a.paused||a.readyState<3||a.seeking)return;const su=a.duration||1e9,n=performance.now();let d=a.currentTime-pos;if(a.loop){d=((d+su/2)%su+su)%su-su/2}
  if(Math.abs(d)>.30){if(n-(a._at||0)<2500)return;a._at=n;a._ek=Math.min(.5,Math.max(0,(a._ek||.08)+(a._ilk?-d*.5:0)));a._ilk=1;try{a.currentTime=a.loop?(pos+a._ek)%su:Math.min(su-.1,pos+a._ek)}catch{}a.playbackRate=1;return}
  const r=Math.abs(d)<.02?1:1-Math.min(.035,Math.max(-.035,d*.35));if(Math.abs(a.playbackRate-r)>.002)a.playbackRate=r}
const KIM=Math.random().toString(36).slice(2);let kanal=null,baska=false;
try{kanal=new BroadcastChannel('bg-ev-muzik');kanal.onmessage=e=>{if(e.data&&e.data!=KIM)baska=true};addEventListener('pointerdown',()=>{if(baska||!sahip.soz){sahip.soz=1;baska=false;kanal.postMessage(KIM)}},true)}catch{}
/** Müzik bu sekmede mi çalsın */
export const sahip=()=>!baska;
