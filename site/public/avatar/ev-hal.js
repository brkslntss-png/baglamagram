// Saz evinde paylaşılan durum. Sunucu kuralları ve APK'daki köprü yalnız x, z, y sayılarını tanır (x, z ∈ (−6, 6), y ∈ (−7, 7)); yeni alan
// eklemek yeni APK isterdi. Bu yüzden yer ve yön yuvarlanır, artan basamaklara küçük sayılar yazılır:
//   x = yer/4 (1/1024'e yuvarlı) + P·2^-47  (P < 2^36)      y = yön (1/128'e yuvarlı) + P·2^-48  (P < 2^39)
// Ortak şeylerin (çiğköfte, halay, mangal, yüzük) birer sayacı vardır: değiştiren artırır, herkes en yenisini alır ve taşır.
const U36=2**-47, U39=2**-48;
export const paket=L=>{let p=0;for(const[v,b]of L){const m=2**b;p=p*m+Math.max(0,Math.min(m-1,Math.round(v)||0))}return p};
export const coz=(p,B)=>{const o=[];for(let i=B.length-1;i>=0;i--){const m=2**B[i];o[i]=p%m;p=Math.floor(p/m)}return o};
const yaz=(v,adim,p,u)=>Math.round(v*adim)/adim+p*u, oku=(v,adim,u)=>{const t=Math.round(v*adim)/adim,p=Math.round((v-t)/u);return[t,p>0?p:0]};
export const yerYaz=(v,p)=>yaz(Math.max(-5.9,Math.min(5.9,v/4)),1024,p,U36), yerOku=v=>{const[t,p]=oku(v,1024,U36);return[t*4,p]};
export const yonYaz=(v,p)=>yaz(v,128,p,U39), yonOku=v=>oku(v,128,U39);
/** Sayaç karşılaştırması: b bitlik sayaç başa sarar. c boşsa (yeni giren) her sayaç yenidir */
export const yeniMi=(v,c,b)=>{if(!v)return false;if(c==null)return true;const m=2**b,f=(v-c+m)%m;return f>0&&f<m/2};
export const artir=(c,b)=>{const m=2**b,v=((c||0)+1)%m;return v||1};
/** Kare süresi (30'da bir saniyeye göre): yumuşatmalar 30 karede de 60 karede de aynı hızda sürsün */
export const KARE={k:1};
export const yak=a=>1-Math.pow(1-a,KARE.k);
