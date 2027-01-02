// Poz kütüphanesinin iskeleti (poz.js: çıkartma, tepki, yazıyor resmi, fotoğraf modu). Uygulama deposundaki
// scripts/yaris/deneme/beden.js'in kopyasıdır; eklenenler: `poz.kol` (kolların yönü elle verilir) ve `poz.basZ` (baş yana eğilir).
// Üçgen sırası düzeltmesi yoktur: renk ve ışık hazır duruşlarla aynı kalsın.
const kis=(v,a,b)=>Math.min(b,Math.max(a,v)), yk=(a,b,x)=>{const t=kis((x-a)/(b-a),0,1);return t*t*(3-2*t)}, ara=(a,b,t)=>a+(b-a)*t;
// Kavrayan el modelleri (v/kavra.json: üreten uygulama deposunda scripts/ev/eluret.py). Yerel z işaret parmağı tarafı, −y parmak yönü, x avuçtan dışa; merkez tutulan şeyin ekseni
let KAVRA=null;const kavraYukle=async T=>{if(!KAVRA)KAVRA=fetch(new URL('v/kavra.json',import.meta.url)).then(r=>r.json()).then(j=>{const o={};for(const n in j){const b=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer,g=new T.BufferGeometry(),q=new Int16Array(b(j[n].v));g.setAttribute('position',new T.BufferAttribute(Float32Array.from(q,v=>v/20000),3));g.setIndex(new T.BufferAttribute(new Uint16Array(b(j[n].f)),1));g.computeVertexNormals();o[n]={g,r:j[n].r}}return o});return KAVRA};
export async function beden({T,kur,S,OL,agizlar=[],tut=false,eller=false}){
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const s={...S,poz:tut?'saz':'dur',efekt:'yok',sahne:'yok',canta:'yok',nota:'yok',agiz:S.agiz};
  const av=await kur(s), g0=av.children[0], bd=g0.children[0], bs=g0.children[1];av.scale.setScalar(OL);
  // konuşan (sunucu): öteki ağız hâlleri de başa takılır, `agiz(n)` yalnız birini gösterir
  const AGIZ=[bs.children.filter(q=>q.name.startsWith('kafa.alt.'))];for(const a of agizlar.slice(1)){const d=(await kur({...s,agiz:a})).children[0].children[1],L=d.children.filter(q=>q.name.startsWith('kafa.alt.'));for(const q of L){q.visible=false;bs.add(q)}AGIZ.push(L)}
  const agiz=n=>AGIZ.forEach((L,i)=>{for(const q of L)q.visible=i==Math.min(n,AGIZ.length-1)});
  g0.traverse(q=>{if(q.isMesh&&!q.name&&q.geometry.type=='PlaneGeometry')q.visible=false;q.castShadow=q.receiveShadow=false});
  const K={};const kemik=(ad,p,x,w,z)=>{const b=new T.Bone();b.userData.y=V(x,w,z);if(p)b.position.copy(b.userData.y).sub(p.userData.y),p.add(b);else b.position.copy(b.userData.y);K[ad]=b;return b};
  const kok=kemik('kok',null,0,-3.75,-.17),gog=kemik('gog',kok,0,-3.0,-.17);
  for(const e of[1,-1]){const n=e>0?'L':'R';const k=kemik('kal'+n,kok,e*.36,-3.85,-.17),d=kemik('diz'+n,k,e*.37,-5.45,-.14);kemik('bil'+n,d,e*.385,-7.05,-.2);const o=kemik('omz'+n,gog,e*.80,-1.72,-.22);kemik('dir'+n,o,e*1.0,-2.74,-.27)}
  if(tut){kemik('mizrap',gog,...tut.dirsek);}
  const SIRA=['kok','gog','kalL','dizL','bilL','omzL','dirL','kalR','dizR','bilR','omzR','dirR'];if(tut)SIRA.push('mizrap');bd.add(kok);av.updateMatrixWorld(true);
  const isk=new T.Skeleton(SIRA.map(k=>K[k]));
  const ETEK=/^(alt\.(etek|uzunetek|kalemetek|salvar)|giy\.(palto|elbise|uzunelbise|abiye|tunik))$/;
  const agirlik=(ad,x,w,z,o)=>{const t=(i,a)=>{if(a>.004)o.push([i,a])}, sol=x>0, b=sol?2:7;
    // saz tutan (konserdeki heyet): kollar ve saz göğüsle gider; sağ ön kol ve el 'mizrap' kemiğiyle teller üstünde oynar
    if(tut&&/^(kol|kol2|bilek|saz|sazim)(\.|$)/.test(ad)){let c=0;if(x<0&&/^(kol|kol2|bilek)\./.test(ad)){const[ex,ey,ez]=tut.dirsek,[hx,hy,hz]=tut.el,ax=hx-ex,ay=hy-ey,az=hz-ez,u=kis(((x-ex)*ax+(w-ey)*ay+(z-ez)*az)/(ax*ax+ay*ay+az*az),0,1.25),d=Math.hypot(x-ex-ax*u,w-ey-ay*u,z-ez-az*u);c=yk(.05,.45,u)*(1-yk(.45,.75,d))}t(12,c);t(1,1-c);return}
    if(/^(kol|kol2|bilek)\./.test(ad)){const u=yk(-1.30,-1.95,w)*yk(.52,.86,Math.abs(x)+Math.max(0,-1.7-w)*.5),d=yk(-2.50,-2.98,w);t(1,1-u);t(b+3,u*(1-d));t(b+4,u*d);return}
    const alt=/^(alt|bacak|ayak)/.test(ad), etek=ETEK.test(ad);
    if(alt||etek){const kal=1-yk(-4.35,-3.45,w); // kalçanın altı bacağa bağlı
      const yan2=etek?yk(-.75,.75,x):yk(-.10,.10,x), d=yk(-5.15,-5.75,w)*(etek?.85:1), bi=/^ayak/.test(ad)?1:yk(-6.75,-7.2,w)*(etek?0:1);
      const g=etek&&/^giy/.test(ad)?1-yk(-3.7,-2.9,w):1; t(1,1-g);t(0,g*(1-kal));for(const[q,p]of[[2,yan2],[7,1-yan2]]){const a=g*kal*p;t(q,a*(1-d));t(q+1,a*d*(1-bi));t(q+2,a*d*bi)}return}
    const g=yk(-3.9,-2.7,w);t(0,1-g);t(1,g)};
  const deri=[],tel=[];bd.traverse(q=>{if(q.isMesh)(tut&&!q.name?tel:deri).push(q)});
  for(const q of tel)gog.attach(q); // sazın telleri (ayrı çubuklar): derilenmez, göğse asılır
  g0.traverse(q=>{if(q.isMesh){q.material.fog=false;q.material.needsUpdate=true}}); // kapıda da yüzü seçilsin
  for(const m of deri){const g=m.geometry.clone(),p=g.attributes.position,N=p.count,I=new Uint8Array(N*4),A=new Float32Array(N*4),v=V();m.updateMatrix();
    for(let i=0;i<N;i++){v.fromBufferAttribute(p,i);const o=[];agirlik(m.name,v.x,v.y,v.z,o);o.sort((a,b)=>b[1]-a[1]);let n=0;for(let j=0;j<4&&j<o.length;j++)n+=o[j][1];for(let j=0;j<4&&j<o.length;j++){I[i*4+j]=o[j][0];A[i*4+j]=o[j][1]/n}}
    g.setAttribute('skinIndex',new T.BufferAttribute(I,4));g.setAttribute('skinWeight',new T.BufferAttribute(A,4));
    const h=new T.SkinnedMesh(g,m.material);h.name=m.name;h.position.copy(m.position);h.scale.copy(m.scale);h.frustumCulled=false;h.renderOrder=m.renderOrder;m.parent.add(h);m.parent.remove(m);h.updateMatrixWorld(true);h.bind(isk,h.matrixWorld.clone())}
  // baş: gövdeyle gider, boyundan döner
  const BOYUN=V(0,-1.15,-.22), basG=new T.Group(), basI=new T.Group();g0.add(basG);basG.add(basI);basI.position.copy(BOYUN).negate();basI.add(bs);

  // ── Pozlar ──
  const Q=()=>new T.Quaternion(), AS=V(0,-1,0), yon=(x,w,z)=>V(x,w,z).normalize(), X=V(1,0,0), YY=V(0,1,0), dq=(a,b)=>Q().setFromUnitVectors(a,b);
  const kolRest=e=>[yon(e*.2,-1.02,-.05),yon(e*.05,-.95,.12)];
  const uzuv=(rest1,rest2,d1,d2)=>{const a=dq(rest1,d1),b=dq(rest2,d2);return[a,a.clone().invert().multiply(b)]};
  const BAG={},KALP={};
  for(const e of[1,-1]){const n=e>0?'L':'R',o=e>0?0:.05;
    BAG['b'+n]=uzuv(AS,AS,yon(e*.80,-.10+o,.60),yon(-e*.90,-.13-o,.30));BAG['a'+n]=Q().setFromAxisAngle(YY,-e*.9).multiply(Q().setFromAxisAngle(X,.7));
    BAG['k'+n]=uzuv(...kolRest(e),yon(e*.36,-.93,.10),yon(e*.30,-.76,.58))}
  KALP.R=uzuv(...kolRest(-1),yon(-.46,-.86,.22),yon(.74,.56,.36));
  const UZAN={R:uzuv(...kolRest(-1),yon(-.10,-.20,.97),yon(.06,.10,.99))},DUSUN={R:uzuv(...kolRest(-1),yon(-.20,-.80,.56),yon(.52,.80,.30))};
  // alkış: [eller açık, eller birleşik]
  const CIRP={};for(const e of[1,-1])CIRP[e>0?'L':'R']=[uzuv(...kolRest(e),yon(e*.24,-.86,.42),yon(-e*.42,.52,.84)),uzuv(...kolRest(e),yon(e*.20,-.86,.42),yon(-e*.80,.50,.72))];
  const YAP=1.12; // bir tam adım döngüsünde alınan yol (m)
  const poz={koltuk:0,otur:0,kalp:0,uzan:0,dusun:0,kol:null,el:null,tut:null,basZ:0,alkis:0,vur:0,bacak:null,adim:0,siddet:0,egil:0,basY:0,basX:0,yumus:1}; // yumus: kolların yeni poza bu karede ne kadar geçtiği (1: hemen)
  const ONCE={}; // kolların önceki karedeki açıları
  const tmp=Q(),tv=V(),TOPUK=[V(0,-.42,-.28),V(0,-.42,.62)];
  // Koltuk: kalça yüksekliği ve gerisi (avatar birimi), kolların oturuştaki yeri (eller dizin üstünde)
  const KALCA=2.62, GERI=1.50, B1=1.60, B2=1.60;
  const koltuk=o=>{const y=ara(kok.userData.y.y+.0,-7.5+KALCA,o), z=kok.userData.y.z-GERI*yk(0,1,o);kok.position.set(0,y,z);kok.quaternion.identity();
    // iki kemikli bacak: kalçadan bileğe uzaklık belli, diz öne bükülür
    const dy=(y-.10)-(-7.05), dz=-z-.17, u=Math.min(B1+B2-1e-4,Math.hypot(dy,dz)), kac=Math.atan2(dz,dy), ic=Math.acos(kis((B1*B1+u*u-B2*B2)/(2*B1*u),-1,1)), dis=Math.PI-Math.acos(kis((B1*B1+B2*B2-u*u)/(2*B1*B2),-1,1));
    for(const e of[1,-1]){const n=e>0?'L':'R', h=kac+ic, ac=Q().setFromAxisAngle(YY,e*.13*o);
      K['kal'+n].quaternion.copy(ac).multiply(Q().setFromAxisAngle(X,-h));K['diz'+n].quaternion.setFromAxisAngle(X,dis);K['bil'+n].quaternion.setFromAxisAngle(X,h-dis);
      K['omz'+n].quaternion.slerp(Q().setFromAxisAngle(X,-.30).premultiply(Q().setFromAxisAngle(V(0,0,1),e*.10)),o);K['dir'+n].quaternion.slerp(Q().setFromAxisAngle(X,-.52).premultiply(Q().setFromAxisAngle(V(0,0,1),-e*.22)),o)}};
  // ── Kavrayan eller: poz.tut={R:{p,a,el:'bardak'|'sap',p2?,a2?,u?,guc?},L}. p tutulan nokta, a tutulanın ekseni (dizi: gövde ölçüsünde, Vector3: dünyada)
  const EL={};const ellerKur=async()=>{const M=await kavraYukle(T),m=new T.MeshPhysicalMaterial({color:s.ten,roughness:.52,sheen:.12,sheenColor:new T.Color('#ff8a66'),envMapIntensity:1});
    for(const e of[1,-1]){const n=e>0?'L':'R',o=EL[n]={};for(const t in M){const g=new T.Group(),c=V(e*(1.05-(M[t].r+.095)),-4.03,-.04).sub(K['dir'+n].userData.y),h=new T.Mesh(M[t].g,m);h.scale.x=-e;g.position.copy(c);g.add(h);g.visible=false;K['dir'+n].add(g);o[t]={g,c}}}
    bd.traverse(q=>{if(!q.isSkinnedMesh||!/^kol2?\./.test(q.name))return;const p=q.geometry.attributes.position,H={'':p};for(const a of['L','R','LR']){const d=p.clone();let var_=0;for(let i=0;i<d.count;i++){const x=d.getX(i),y=d.getY(i);if(y<-3.56&&a.includes(x>0?'L':'R')){const k=Math.max(0,1-(-3.56-y)*9),c=Math.sign(x)*1.05;d.setXYZ(i,c+(x-c)*k,-3.56-.03*(1-k),-.06+(d.getZ(i)+.06)*k);var_=1}}H[a]=var_?d:p}q.userData.el=H})};
  if(eller)await ellerKur();let elHal='';const KOL2=[];bd.traverse(q=>{if(q.userData.el)KOL2.push(q)});
  const tutus=()=>{if(!eller)return;let hal='';for(const n of['L','R']){const h=poz.tut?.[n],ac=h&&(h.guc??1)>.02?h.el:null;if(ac)hal+=n;for(const t in EL[n])EL[n][t].g.visible=t==ac;if(!ac)continue;const e=n=='L'?1:-1;
      bd.updateMatrixWorld(true);const I=new T.Matrix4().copy(gog.matrixWorld).invert(),nokta=p=>p.isVector3?p.clone().applyMatrix4(I).add(gog.userData.y):V(...p),eks=a=>a.isVector3?a.clone().transformDirection(I):V(...a).normalize();
      const hedef=nokta(h.p),A=eks(h.a);if(h.p2){hedef.lerp(nokta(h.p2),h.u);A.lerp(eks(h.a2||h.a),h.u).normalize()}
      const S=K['omz'+n].userData.y,U0=K['dir'+n].userData.y.clone().sub(S),G0=EL[n][ac].c,L1=U0.length(),L2=G0.length(),D=hedef.sub(S),u=kis(D.length(),.95,L1+L2-.02);D.normalize();
      const P=V(e*(h.dis??.6),-1,h.geri??-.3);P.addScaledVector(D,-P.dot(D)).normalize();const a=(L1*L1+u*u-L2*L2)/(2*u),b=Math.sqrt(Math.max(0,L1*L1-a*a)),E=D.clone().multiplyScalar(a).addScaledVector(P,b),F=D.clone().multiplyScalar(u).sub(E).normalize();
      const qU=dq(U0.clone().normalize(),E.normalize()),qF=qU.clone();qF.premultiply(dq(G0.clone().normalize().applyQuaternion(qF),F));
      const z=V(0,0,1).applyQuaternion(qF);z.addScaledVector(F,-z.dot(F)).normalize();A.addScaledVector(F,-A.dot(F));if(A.lengthSq()>1e-4){A.normalize();qF.premultiply(Q().setFromAxisAngle(F,Math.atan2(V(0,0,0).crossVectors(z,A).dot(F),z.dot(A))))}
      const g=h.guc??1;K['omz'+n].quaternion.slerp(qU,g);K['dir'+n].quaternion.slerp(qU.clone().invert().multiply(qF),g)}
    if(hal!=elHal){elHal=hal;for(const q of KOL2)q.geometry.setAttribute('position',q.userData.el[hal])}};
  const uygula=()=>{const f=poz.adim*Math.PI*2,g=poz.siddet,o=poz.otur;
    for(const e of[1,-1]){const n=e>0?'L':'R',a=f+(e>0?0:Math.PI),sa=Math.sin(a),ca=Math.cos(a),h=.43*sa*g+.05*g, d=(.10+.95*Math.pow(Math.max(0,ca),1.4))*g;
      const kq=Q().setFromAxisAngle(X,-h),zq=Q().setFromAxisAngle(X,d);K['kal'+n].quaternion.slerpQuaternions(kq,BAG['b'+n][0],o);K['diz'+n].quaternion.slerpQuaternions(zq,BAG['b'+n][1],o);
      K['bil'+n].quaternion.slerpQuaternions(Q().setFromAxisAngle(X,(h-d)*.8+.25*Math.max(0,-sa)*Math.max(0,ca)*g),BAG['a'+n],o);
      const on=-sa,kol=Q().setFromAxisAngle(X,-.40*on*g-.05*g+.02),dir=Q().setFromAxisAngle(X,-(.26+.30*yk(-.6,1,on))*g-.10);kol.premultiply(Q().setFromAxisAngle(V(0,0,1),e*(.035+.05*g)));dir.premultiply(Q().setFromAxisAngle(V(0,0,1),-e*.10*g*yk(-.2,1,on)));
      let A=K['omz'+n].quaternion.slerpQuaternions(kol,BAG['k'+n][0],o),B=K['dir'+n].quaternion.slerpQuaternions(dir,BAG['k'+n][1],o);if(e<0&&poz.kalp){A.slerp(KALP.R[0],poz.kalp);B.slerp(KALP.R[1],poz.kalp)}if(e<0)for(const[g2,P]of[[poz.uzan,UZAN.R],[poz.dusun,DUSUN.R]])if(g2){A.slerp(P[0],g2);B.slerp(P[1],g2)}}
    // bacak: dans adımı (ev-halay.js). [öne, yana, diz]
    if(poz.bacak)for(const e of[1,-1]){const n=e>0?'L':'R',[h,yn,d]=poz.bacak[n];const g=poz.bacak.g??1;K['kal'+n].quaternion.slerp(Q().setFromAxisAngle(V(0,0,1),e*yn).multiply(Q().setFromAxisAngle(X,-h)),g);K['diz'+n].quaternion.slerp(Q().setFromAxisAngle(X,d),g);K['bil'+n].quaternion.slerp(Q().setFromAxisAngle(X,poz.bacak.uc??(h-d)*.85),g)}
    kok.quaternion.setFromEuler(new T.Euler(.02*g,.07*Math.sin(f)*g,.025*Math.cos(f)*g));gog.quaternion.setFromEuler(new T.Euler(poz.egil+.03*g-.02*o,-.13*Math.sin(f)*g,-.03*Math.cos(f)*g));
    // yere basma: en alçaktaki ayak zeminde; otururken kalça postun üstünde
    kok.position.copy(kok.userData.y);kok.updateMatrixWorld(true);let alt=9;const ters=new T.Matrix4().copy(bd.matrixWorld).invert();for(const n of['L','R'])for(const t of TOPUK){tv.copy(t).applyMatrix4(K['bil'+n].matrixWorld).applyMatrix4(ters);alt=Math.min(alt,tv.y)}
    const ayakta=-7.5-alt, oturan=-7.5+.56-kok.userData.y.y;kok.position.y+=ara(ayakta,oturan,yk(.62,1,o));
    if(poz.koltuk>0)koltuk(poz.koltuk);
    if(poz.kol)for(const n of['L','R'])if(poz.kol[n]){const k=uzuv(...kolRest(n=='L'?1:-1),yon(...poz.kol[n][0]),yon(...poz.kol[n][1]));K['omz'+n].quaternion.copy(k[0]);K['dir'+n].quaternion.copy(k[1])}
    // el: avuç verilen yere gider, dirsek aşağı ve dışa bükülür. [x,y,z] gövdenin dinlenme ölçüsünde, Vector3 ise dünyada
    if(poz.el){bd.updateMatrixWorld(true);for(const n of['L','R']){const h=poz.el[n];if(!h)continue;const e=n=='L'?1:-1,w=h.isVector3?h.clone().applyMatrix4(new T.Matrix4().copy(gog.matrixWorld).invert()).add(gog.userData.y):V(...h),S=K['omz'+n].userData.y,L1=1.04,L2=1.20,D=w.sub(S),u=kis(D.length(),eller?.85:.35,L1+L2-.01);D.normalize();
      const P=V(e*(poz.el.dis??.55),-1,poz.el.geri??-.25);P.addScaledVector(D,-P.dot(D)).normalize();const a=(L1*L1+u*u-L2*L2)/(2*u),b=Math.sqrt(Math.max(0,L1*L1-a*a)),d1=D.clone().multiplyScalar(a).addScaledVector(P,b),d2=D.clone().multiplyScalar(u).sub(d1),k=uzuv(...kolRest(e),d1.normalize(),d2.normalize()),g=poz.el.guc??1;K['omz'+n].quaternion.slerp(k[0],g);K['dir'+n].quaternion.slerp(k[1],g)}}
    if(poz.alkis)for(const n of['L','R']){const[a,b]=CIRP[n];K['omz'+n].quaternion.slerp(Q().slerpQuaternions(a[0],b[0],poz.vur),poz.alkis);K['dir'+n].quaternion.slerp(Q().slerpQuaternions(a[1],b[1],poz.vur),poz.alkis)}
    tutus();
    // Kollar bir pozdan ötekine savrulmadan, omuz ve dirsekten dönerek geçer
    for(const ad of['omzL','dirL','omzR','dirR']){const q=K[ad].quaternion,o=ONCE[ad];if(o&&poz.yumus<1)q.copy(o.slerp(q,poz.yumus));ONCE[ad]=(o||Q()).copy(q)}
    bd.updateMatrixWorld(true);const m=new T.Matrix4().copy(g0.matrixWorld).invert().multiply(gog.matrixWorld);tv.copy(BOYUN).sub(gog.userData.y).applyMatrix4(m);basG.position.copy(tv);
    tmp.setFromRotationMatrix(new T.Matrix4().extractRotation(m));basG.quaternion.copy(tmp).slerp(Q(),.5).multiply(Q().setFromEuler(new T.Euler(poz.basX,poz.basY,poz.basZ,'YXZ')))};

  return{K,EL,av,g0,agiz,bas:basG,poz,uygula,YAP,s};
}
