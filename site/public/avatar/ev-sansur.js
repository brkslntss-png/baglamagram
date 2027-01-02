// Saz evindeki serbest yazıda küfür süzgeci (Burak, 2 Ocak 2027). Uygulama deposundaki functions/sansur.js ile aynı liste; biri değişirse öteki de değişir.
// Yanlış alarm vermesin diye gövdeler dar tutuldu (ör. "sıkıldım", "götürdüm", "amca", "piknik" geçer). Küfür "s***" diye görünür.
const KOK=['am(ı|i)na( ?ko(y|d)[a-zığüşöç]*)?','am(ı|i)n(ı|i)( ?si[a-zığüşöç]*)?','amc(ı|i)k[a-zığüşöç]*','am(ı|i)nak[a-zığüşöç]*','amk','aq','amq','mk','s(i|1|!)k(e|er|erim|eyim|ey(i|ı)m|erler|i(k|ş|s)[a-zığüşöç]*|tir[a-zığüşöç]*|t(i|ı)r[a-zığüşöç]*|mek|im|imi|ime|imde|ici|ti|tim|tiğim[a-zığüşöç]*|tigim[a-zığüşöç]*|sin|sinler|til[a-zığüşöç]*|em|eceğim|ecem|icem)?','siktir[a-zığüşöç]*','sktr[a-zığüşöç]*','skt(i|ı)r','s(i|ı)ç(ay(ı|i)m|t(ı|i)[a-zığüşöç]*|ar(ı|i)m)','yar+(a|ra)k[a-zığüşöç]*','yarra[a-zığüşöç]*','yarağ[a-zığüşöç]*','ta(ş|s)+ak[a-zığüşöç]*','ta(ş|s)şağ[a-zığüşöç]*','göt(ü|u)?(n|ne|nü|nu|m|me|mü|ünü|ünüze|üme|üne|veren[a-zığüşöç]*|lek|oş|os)?','orospu[a-zığüşöç]*','orosbu[a-zığüşöç]*','orspu[a-zığüşöç]*','oç','piç[a-zığüşöç]*','kahpe[a-zığüşöç]*','kaltak[a-zığüşöç]*','fahişe[a-zığüşöç]*','s(ü|u)rt(ü|u)k[a-zığüşöç]*','ibne[a-zığüşöç]*','i(b|p)nelik','pezevenk[a-zığüşöç]*','pezeveng[a-zığüşöç]*','gavat[a-zığüşöç]*','godoş[a-zığüşöç]*','yavşak[a-zığüşöç]*','yavşağ[a-zığüşöç]*','şerefsiz[a-zığüşöç]*','serefsiz[a-zığüşöç]*','puşt[a-zığüşöç]*','dalyarak[a-zığüşöç]*','fuck[a-z]*','shit[a-z]*','bitch[a-z]*','asshole[a-z]*','motherf[a-z]*','dick','cunt'];
const RE=new RegExp('(?<![a-zığüşöçA-ZİĞÜŞÖÇ0-9])('+KOK.join('|')+')(?![a-zığüşöçA-ZİĞÜŞÖÇ0-9])','gu');
const DUZ={'@':'a','4':'a','3':'e','1':'i','!':'i','0':'o','5':'s','$':'s'};
// Uzunluğu değiştirmeden küçültür: yerler özgün yazıyla birebir kalır
const kucult=m=>[...m].map(c=>c=='İ'?'i':c=='I'?'ı':c.toLowerCase().slice(0,c.length)).join('');
/** Küfürleri yıldızlar; harf arasına konan nokta, tire, boşluk ("s.i.k") ve rakamla yazılanlar da yakalanır */
export function sansur(metin){const ham=String(metin),k=kucult(ham);if(k.length!=ham.length)return ham;const yil=(a,b)=>{for(let i=a+1;i<b;i++)if(/\S/.test(Y[i]))Y[i]='*'},Y=ham.split('');
  const tara=(s,yer)=>{RE.lastIndex=0;for(let m;(m=RE.exec(s));){const a=yer(m.index),b=yer(m.index+m[0].length-1)+1;yil(a,b)}};
  tara(k,i=>i);tara(k.replace(/[@431!05$]/g,(c,i)=>/[a-zığüşöç]/.test((k[i-1]||'')+(k[i+1]||''))?DUZ[c]:c),i=>i);
  // tekrarlanan harf: "siiiktir" → "siktir"
  if(/([a-zığüşöç])\1\1/.test(k)){let s='';const H=[];for(let i=0;i<k.length;i++)if(k[i]!==k[i-1]||!/[a-zığüşöç]/.test(k[i])){s+=k[i];H.push(i)}H.push(k.length);RE.lastIndex=0;for(let m;(m=RE.exec(s));)yil(H[m.index],H[m.index+m[0].length])}
  // tek tek ayrılmış harfler: "a m k", "s-i-k"
  for(const m of k.matchAll(/(?<![a-zığüşöç])[a-zığüşöç](?:[\s._\-*]+[a-zığüşöç](?![a-zığüşöç])){2,}/gu)){const H=[];let s='';for(let i=0;i<m[0].length;i++)if(/[a-zığüşöç]/.test(m[0][i])){s+=m[0][i];H.push(m.index+i)}tara(s,i=>H[i])}
  return Y.join('')}
