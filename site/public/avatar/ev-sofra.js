// Saz evinin çiğköfte sofrası: bez, yoğurma tepsisi, marullu tabak, ayran testisi, bardak, lokma.
// Durum: 0 yoğrulacak, 1 yoğruldu (tepside), 2 sofrada (tabakta). Kimin ne yaptığını ev.js bilir.
import {yak} from './ev-hal.js?v=4';
export const ADET=18, SURE=120, ETSN=50; // yoğurma süresi ve etin konduğu saniye: 0–4 su, 4–12 salça, isot, baharat, soğan; sonra bulgur azar azar
export function sofraKur({T,kok,doku,mat,ekle,torna,SOFRA,porse}){
  let to=11;const ras=()=>(to=to*16807%2147483647)/2147483647;
  const S=new T.Group();S.position.set(SOFRA.x,0,SOFRA.z);S.userData.is='cig';kok.add(S);
  const koy=(g,m,x,y,z,u=S,...r)=>{const q=ekle(g,m,x,y,z,u,...r);q.castShadow=false;return q};
  // bez
  koy(new T.CircleGeometry(.68,48),mat('#ffffff',{roughness:1,map:doku(512,512,(x,w)=>{x.fillStyle='#f6ecd8';x.fillRect(0,0,w,w);for(let i=0;i<8;i++){x.fillStyle='rgba(178,38,44,.42)';x.fillRect(i*64+14,0,26,w);x.fillRect(0,i*64+14,w,26)}for(const[r,l,c]of[[250,14,'#b2262c'],[228,5,'#1f4e63'],[216,5,'#b2262c']]){x.strokeStyle=c;x.lineWidth=l;x.beginPath();x.arc(w/2,w/2,r,0,7);x.stroke()}})}),0,.014,0,S,0,-Math.PI/2);

  // ── Çiğköfte: koyu kiremit, isotlu; bulgur taneleri, maydanoz kırıntısı, nemli yüzey ──
  const tane=(kabart)=>(x,w)=>{x.fillStyle=kabart?'#777':'#71351f';x.fillRect(0,0,w,w);
    if(!kabart)for(let i=0;i<260;i++){x.fillStyle=`rgba(${ras()<.5?'58,24,13':'132,68,42'},.16)`;x.beginPath();x.ellipse(ras()*w,ras()*w,10+ras()*34,6+ras()*18,ras()*3,0,7);x.fill()}
    for(let i=0;i<5200;i++){const X=ras()*w,Y=ras()*w,r=1.3+ras()*2.1,a=ras()*3,k=ras();if(kabart){x.fillStyle=k<.35?'#3a3a3a':`rgb(${150+k*100|0},${150+k*100|0},${150+k*100|0})`}else x.fillStyle=k<.07?'#1c0b06':k<.45?'#5d2815':k<.9?'#834126':'#a86a45';x.globalAlpha=kabart?.6:k<.07?.85:.42;x.beginPath();x.ellipse(X,Y,r*1.5,r,a,0,7);x.fill()}
    x.globalAlpha=1;if(!kabart)for(let i=0;i<70;i++){x.fillStyle=ras()<.6?'#3f6b25':'#2b0e07';x.fillRect(ras()*w,ras()*w,2+ras()*4,1.5+ras()*2)}};
  const kofM=(rx,ry)=>{const b=doku(512,512,tane(true),rx,ry);b.colorSpace=T.NoColorSpace;return new T.MeshStandardMaterial({map:doku(512,512,tane(false),rx,ry),bumpMap:b,bumpScale:1.5,roughness:.74,envMapIntensity:.28})};
  const hamM=kofM(2,1.3), sikM=kofM(.42,.5);
  // Yoğrulurken: salçalı baharat ezmesinden (ıslak, kızıl) bulgurlu hamura, bulgur emdikçe koyulaşır. 8 basamak, sonuncusu hazır köfte
  const ham0=hamM.map, kar=(a,b,u)=>{const q=[1,3,5].map(i=>{const x=parseInt(a.substr(i,2),16),y=parseInt(b.substr(i,2),16);return Math.round(x+(y-x)*u)});return`rgb(${q})`}, HAMD=[];
  const hamDoku=k=>HAMD[k]||(HAMD[k]=k>7?ham0:doku(256,256,(x,w)=>{const u=k/8,ta=Math.min(1,k*1.6/8+.02);x.fillStyle=kar('#8e1712','#71351f',Math.pow(u,.8));x.fillRect(0,0,w,w);
    for(let i=0;i<170;i++){x.fillStyle=`rgba(${ras()<.5?'52,8,6':'186,44,28'},${.20-.06*u})`;x.beginPath();x.ellipse(ras()*w,ras()*w,8+ras()*24,3+ras()*9,ras()*3,0,7);x.fill()}
    for(let i=0;i<2600*ta;i++){const q=ras();x.globalAlpha=.75-.3*u;x.fillStyle=q<.5?kar('#dca04e','#834126',u):q<.85?kar('#c27a35','#5d2815',u):kar('#f0c677','#a86a45',u);x.beginPath();x.ellipse(ras()*w,ras()*w,1.9,1.2,ras()*3,0,7);x.fill()}
    x.globalAlpha=1;for(let i=0;i<34;i++){x.fillStyle=i%3?'#2b0705':'#f4ead2';x.globalAlpha=i%3?.7:.8*(1-.6*u);x.fillRect(ras()*w,ras()*w,2+ras()*3,1.5+ras()*2)}x.globalAlpha=1},2,1.3));
  const sekil=(g,f)=>{const p=g.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);f(v);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g};
  const hamG=sekil(new T.SphereGeometry(.13,44,30),v=>{const a=Math.atan2(v.z,v.x),h=v.y/.13;v.multiplyScalar(1+.06*Math.sin(a*3+h*2)+.035*Math.sin(a*7-h*5)+.02*Math.sin(a*13+h*9));if(h<-.35)v.y=-.13*.35+(v.y+.13*.35)*.3});
  // sıkım: avuçta sıkılmış; parmakların bıraktığı derin çukurlar, aralarında sivri sırtlar, altı düz
  const sikG=[0,1,2].map(n=>sekil(new T.SphereGeometry(1,22,36).rotateX(Math.PI/2),v=>{const z=v.z,kes=Math.pow(1-Math.pow(Math.abs(z),6),.5),L=Math.hypot(v.x,v.y)||1,cx=v.x/L,cy=v.y/L,say=3+(n==1),f=(z*.5+.5)*say+.02,cu=Math.pow(Math.abs(Math.sin(f*Math.PI)),.62),ust=Math.max(0,cy*.8+.35),yan=Math.abs(cx);
    const r=kes*(1-.60*cu*Math.min(1,ust+.30*yan)+.16*(1-cu)*yan+.03*Math.sin(z*9+cx*4+n*2)+.02*Math.sin(z*23+cy*11));v.x=cx*.027*r*(1+.10*Math.sin(z*3+n));v.y=cy<0?cy*.012*kes:cy*.031*r+.006*(1-cu)*ust*kes;v.z=z*.053*(1+.05*n)+.004*Math.sin(cx*3+n)*cy}));
  const sikim=(u,x,y,z,r,e=0)=>koy(sikG[Math.floor(ras()*3)],sikM,x,y,z,u,r,e,ras()*.2-.1);

  // ── Yeşillik ──
  const marulG=[0,1,2].map(n=>{const g=new T.PlaneGeometry(.16,.21,20,18),p=g.attributes.position,C=[],ic=new T.Color('#eef2bf'),dis=new T.Color('#7fbf45'),uc=new T.Color('#4c9a31'),c=new T.Color();for(let i=0;i<p.count;i++){const X=p.getX(i)/.08,Y=p.getY(i)/.105,boy=Math.pow(Math.max(0,1-Math.pow(Math.max(0,Y*.5+.5),6)),.5)*(.42+.58*Math.pow(Math.min(1,Y*.5+.62),.8)),k=Math.max(Math.abs(X),Math.max(0,Y)),kn=Math.max(0,k-.45)/.55,fir=1+.05*kn*Math.sin(Y*19+n)+.04*Math.sin(X*16+n);
      const kiv=.013*kn*(Math.sin(Y*15+n*2+X*3)+.7*Math.sin(X*14+n*3+Y*4));p.setXYZ(i,X*.08*boy*fir+.004*kn*Math.sin(Y*31),p.getY(i)*fir,.016*X*X+.012*Math.max(0,Y)**2+kiv+.0022*Math.sin(Math.abs(X)*9-Y*7)*(1-kn));c.copy(ic).lerp(dis,Math.min(1,k*1.25)).lerp(uc,kn*kn);if(Math.abs(X)<.08)c.lerp(ic,.75);const q=.9+.1*Math.sin(Math.abs(X)*22-Y*15);C.push(c.r*q,c.g*q,c.b*q)}g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.rotateX(-Math.PI/2);g.translate(0,0,-.05);g.computeVertexNormals();return g});
  const marM=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.55,envMapIntensity:.5});
  const marul=(u,x,y,z,r,o=1,e=-.18)=>{const q=koy(marulG[Math.floor(ras()*3)],marM,x,y,z,u);q.rotation.order='YXZ';q.rotation.set(e,r,0);q.scale.setScalar(o);return q};
  const sapM=mat('#3c7d2a',{side:T.DoubleSide}),yapG=new T.CircleGeometry(.011,6),YAP=[],SAPL=[],demet=(x,z,r)=>{for(let i=0;i<14;i++){const a=r+(ras()-.5)*1.1,b=.03+ras()*.08;YAP.push(yer_(x+Math.sin(a)*b,.034+ras()*.025,z+Math.cos(a)*b,-1+ras()*.9,ras()*6,0))}for(let i=0;i<5;i++)SAPL.push(yer_(x+(ras()-.5)*.03,.03,z,Math.PI/2,0,-r))};
  const topla=(g,m,L,u)=>{const q=new T.InstancedMesh(g,m,L.length);L.forEach((a,i)=>q.setMatrixAt(i,a));q.userData.is='cig';u.add(q)},yer_=(x,y,z,rx,ry,rz)=>new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)).setPosition(x,y,z);
  const limD=doku(128,128,(x,w)=>{x.fillStyle='#f3c922';x.fillRect(0,0,w,w);x.fillStyle='#fff6cf';x.beginPath();x.arc(64,64,58,0,7);x.fill();for(let i=0;i<9;i++){const a=i*Math.PI*2/9;x.fillStyle='#f7dc55';x.beginPath();x.moveTo(64+6*Math.cos(a+.35),64+6*Math.sin(a+.35));x.arc(64,64,50,a+.06,a+.64);x.fill()}}),limM=mat('#fff',{map:limD,roughness:.35}),kabM=mat('#f0c420',{roughness:.45});
  const limon=(u,x,y,z,r)=>{koy(new T.CylinderGeometry(.034,.034,.012,22),[kabM,limM,limM],x,y,z,u,r,.25)};
  const domM=mat('#c9241c',{roughness:.2,envMapIntensity:.9});

  // ── Yoğurma tepsisi ──
  const teneke=mat('#cfd3d6',{metalness:.85,roughness:.35,envMapIntensity:1}),tepsi=new T.Group();tepsi.position.y=.022;S.add(tepsi);torna([[0,0],[.3,0],[.335,.045],[.35,.045],[.315,-.006],[0,-.006]],teneke,0,.008,0,tepsi,40).castShadow=false;
  const ham=koy(hamG,hamM,0,.07,0,tepsi);
  // Tepsinin düzeni (Burak'ın çizimi; +z yoğuran kişidir): karşıda solda bulgur, sağda soğan, sağ önde isot, ortada önde baharat, önünde salça; solda çiğ dövülmüş et
  const Z0=.012,toz=(w,f)=>doku(w,w,(x,n)=>f(x,n)), benek=(zemin,L,n,bo)=>toz(256,(x,w)=>{x.fillStyle=zemin;x.fillRect(0,0,w,w);for(let i=0;i<n;i++){let q=ras(),j=0;while(j<L.length-1&&(q-=L[j][1])>0)j++;x.globalAlpha=.55+ras()*.45;x.fillStyle=L[j][0];x.beginPath();x.ellipse(ras()*w,ras()*w,bo[0]+ras()*bo[1],(bo[0]+ras()*bo[1])*.6,ras()*3,0,7);x.fill()}x.globalAlpha=1});
  // öbek: yayvan tepecik. a×b yarı eksen, h boy; pü: yüzeyin pürüzü
  const obek=(x,z,a,b,h,ry,map,pu,o={})=>{const g=new T.SphereGeometry(1,46,24,0,Math.PI*2,0,Math.PI/2),n=ras()*9;sekil(g,v=>{const r=Math.hypot(v.x,v.z),q=Math.atan2(v.z,v.x),k=1+.07*Math.sin(q*3+n)+.05*Math.sin(q*7+n*2)+.02*Math.sin(q*17);const y=Math.pow(Math.max(0,1-r*r),.85)*(1+.16*Math.sin(v.x*5+n)+.12*Math.sin(v.z*6-n));v.x*=k*a;v.z*=k*b;v.y=Math.max(0,y*h+(r<.99?(ras()-.5)*pu:0))});{const P=g.attributes.position,U=g.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,P.getX(i)/(o.tek||.13),P.getZ(i)/(o.tek||.13))}const bm=map.clone();bm.colorSpace=T.NoColorSpace;const m=new T.Group();m.position.set(x,Z0,z);m.rotation.y=ry;tepsi.add(m);koy(g,new T.MeshStandardMaterial({map,bumpMap:bm,bumpScale:o.kab||1.4,roughness:o.par||.95,envMapIntensity:o.env||.25}),0,0,0,m);return m};
  const tane3=(G,m,n,u,f)=>{const q=new T.InstancedMesh(G,m,n),c=new T.Color(),M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),P=new T.Vector3(),S3=new T.Vector3();for(let i=0;i<n;i++){const[x,y,z,o,r]=f(i);M.compose(P.set(x,y,z),Q.setFromEuler(E.set(ras()*6,ras()*6,ras()*6)),S3.setScalar(o));q.setMatrixAt(i,M);q.setColorAt(i,c.set(r))}q.castShadow=false;q.receiveShadow=true;q.userData.is='cig';u.add(q);return q};
  const ust=(a,b,h,yay=.96)=>{const q=ras()*6.283,r=Math.sqrt(ras())*yay;return[Math.cos(q)*r*a,Math.pow(Math.max(0,1-r*r),.85)*h,Math.sin(q)*r*b]}, sec=L=>L[Math.floor(ras()*L.length)];
  const BUL=obek(-.082,-.168,.172,.100,.046,.42,benek('#c98f3f',[['#e9bd6c',.35],['#d49a45',.35],['#a86f2a',.2],['#f5dba0',.1]],5200,[1.5,2.2]),.004,{kab:2}), bulT=tane3(new T.IcosahedronGeometry(.0034,0),mat('#fff',{roughness:.7}),420,BUL,()=>{const[x,y,z]=ust(.172,.100,.046,1.04);return[x,y+.0016,z,.7+ras()*.7,sec(['#edc379','#d9a04a','#c18434','#f3d796'])]});
  const ISO=obek(.166,.136,.082,.116,.040,-.38,benek('#4c120d',[['#6f1d13',.35],['#34090a',.3],['#8a2a1a',.2],['#1f0605',.1],['#b4583a',.05]],5200,[1.2,2.6]),.005,{kab:2.4}), isoT=tane3(new T.TetrahedronGeometry(.0036,0),mat('#fff',{roughness:.55}),300,ISO,()=>{const[x,y,z]=ust(.082,.116,.040,1.04);return[x,y+.0014,z,.6+ras()*.9,sec(['#6b1a12','#45100c','#822517','#2a0807','#9c3a22'])]});
  const BAH=obek(.022,.140,.040,.034,.026,.2,benek('#a8431a',[['#c65c26',.4],['#8c3413',.35],['#d97a3a',.15],['#5f200c',.1]],6000,[.7,1.3]),.0028,{kab:1.6}), bahT=tane3(new T.IcosahedronGeometry(.0018,0),mat('#fff',{roughness:1}),150,BAH,()=>{const[x,y,z]=ust(.040,.034,.026,1.15);return[x,y+.0006,z,.5+ras()*.9,sec(['#c05724','#9a3a16','#d3702f'])]});
  // salça: kaşık izleri kıvrım kıvrım, ıslak parlar
  const SAL=(()=>{const g=new T.SphereGeometry(1,64,34,0,Math.PI*2,0,Math.PI/2);sekil(g,v=>{const r=Math.hypot(v.x,v.z),q=Math.atan2(v.z,v.x),k=1+.10*Math.sin(q*2+1)+.05*Math.sin(q*5),s=Math.sin(r*8-q*2.2+Math.sin(v.x*4)*1.2),kv=Math.pow(Math.abs(s),.6)*Math.sign(s);const y=Math.pow(Math.max(0,1-r*r),.6);v.x*=k*.070;v.z*=k*.042;v.y=Math.max(0,y*(.034+.0075*kv+.004*Math.sin(v.x*130)+.002*Math.sin(v.z*260+q*3)))});const d=toz(256,(x,w)=>{x.fillStyle='#8f1110';x.fillRect(0,0,w,w);for(let i=0;i<260;i++){x.globalAlpha=.25;x.strokeStyle=sec(['#5c0708','#b62019','#c9382a','#6e0b0b']);x.lineWidth=1+ras()*4;const X=ras()*w,Y=ras()*w;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+20+ras()*30,Y+(ras()-.5)*24,X+50+ras()*40,Y+(ras()-.5)*20);x.stroke()}for(let i=0;i<900;i++){x.globalAlpha=.4;x.fillStyle=sec(['#4a0506','#d2452f','#a51a14']);x.fillRect(ras()*w,ras()*w,1+ras()*2,1+ras()*2)}x.globalAlpha=1}),b=d.clone();b.colorSpace=T.NoColorSpace;const m=new T.Group();m.position.set(-.006,Z0,.226);m.rotation.y=.1;tepsi.add(m);koy(g,new T.MeshPhysicalMaterial({map:d,bumpMap:b,bumpScale:1.2,roughness:.34,clearcoat:.5,clearcoatRoughness:.25,envMapIntensity:.8}),0,0,0,m);return m})();
  // beyaz soğan: ince doğranmış, yarı saydam, bazısı kabuk kıvrımlı
  const SOG=(()=>{const m=new T.Group();m.position.set(.222,Z0,-.050);m.rotation.y=-.2;tepsi.add(m);const M=new T.MeshPhysicalMaterial({color:'#fff',roughness:.22,transmission:0,clearcoat:.35,transparent:true,opacity:.93,envMapIntensity:.7}),G=new T.BoxGeometry(.0092,.0042,.0078,3,1,2);sekil(G,v=>{v.y+=-70*v.x*v.x;v.x*=1+.15*Math.sin(v.z*400)});tane3(G,M,150,m,()=>{const[x,y,z]=ust(.040,.060,.024,1);return[x,.003+y*ras(),z,.65+ras()*.65,sec(['#fbfaf1','#f1f3e2','#ffffff','#e7edd3','#f6f1ea'])]});return m})();
  // çiğ dövülmüş et: sinirsiz but, küçük tabakta
  const ETT=new T.Group();ETT.position.set(-.186,Z0,.060);tepsi.add(ETT);torna([[0,0],[.045,0],[.066,.010],[.064,.013],[.044,.004],[0,.004]],porse,0,0,0,ETT,34).castShadow=false;
  const etD=toz(256,(x,w)=>{x.fillStyle='#8c3136';x.fillRect(0,0,w,w);for(let i=0;i<1500;i++){x.globalAlpha=.38;x.strokeStyle=sec(['#5f1a20','#a84a4c','#c47a74','#743036']);x.lineWidth=1+ras()*2.4;const X=ras()*w,Y=ras()*w,q=ras()*6;x.beginPath();x.moveTo(X,Y);x.lineTo(X+Math.cos(q)*(4+ras()*12),Y+Math.sin(q)*(4+ras()*12));x.stroke()}for(let i=0;i<60;i++){x.globalAlpha=.35;x.fillStyle='#e7aaa0';x.fillRect(ras()*w,ras()*w,2+ras()*5,1)}x.globalAlpha=1}),etB=etD.clone();etB.colorSpace=T.NoColorSpace;const etM=new T.MeshPhysicalMaterial({map:etD,bumpMap:etB,bumpScale:1.5,roughness:.55,clearcoat:.12,envMapIntensity:.4});
  const etG=sekil(new T.SphereGeometry(1,44,30),v=>{const k=1+.06*Math.sin(v.x*5+1)+.05*Math.sin(v.z*7)+.035*Math.sin(v.y*19+v.x*13)+.03*Math.sin(v.z*23+v.x*17);v.multiplyScalar(k);v.x*=.043;v.z*=.036;v.y=v.y<0?v.y*.008:v.y*.026}),etT=koy(etG,etM,0,.012,0,ETT),etH=koy(etG,etM,0,0,0,tepsi);etH.visible=false;
  const suB=koy(new T.CircleGeometry(.085,40),new T.MeshPhysicalMaterial({color:'#7a1a10',transparent:true,opacity:0,roughness:.04,envMapIntensity:1.6,depthWrite:false}),.045,Z0+.002,.155,tepsi,0,-Math.PI/2);
  // su ibriği: elde tutulur (ekseni z; ağzı −x'e dökülür)
  const ibrik=()=>{const g=new T.Group(),c=new T.Group();g.add(c);c.rotation.x=Math.PI/2;c.position.set(-.085,0,0);const b=mat('#c4683a',{metalness:.85,roughness:.3,envMapIntensity:1});for(const q of[torna([[0,-.06],[.040,-.06],[.058,-.02],[.050,.035],[.028,.07],[.034,.10],[.030,.10],[.022,.07]],b,0,0,0,c,26),ekle(new T.TorusGeometry(.042,.006,8,18,Math.PI*1.15),b,.046,.022,0,c,0,0,-Math.PI*.58),ekle(new T.CylinderGeometry(.005,.011,.115,10),b,-.075,.035,0,c,0,0,.72)])q.castShadow=false;return g};
  const suA=koy(new T.CylinderGeometry(.0045,.0028,1,8),new T.MeshStandardMaterial({color:'#dff2fa',transparent:true,opacity:.6,roughness:.05,envMapIntensity:1.5}),0,0,0,S);suA.visible=false;

  // ── Sunum tabağı: çini kenar, marul yelpazesi, kat kat sıkım ──
  const tabak=new T.Group();tabak.position.y=.022;tabak.visible=false;S.add(tabak);
  koy(new T.CircleGeometry(.345,64),mat('#fff',{roughness:.18,envMapIntensity:.9,map:doku(512,512,(x,w)=>{x.fillStyle='#fbf8ef';x.fillRect(0,0,w,w);x.translate(w/2,w/2);for(let i=0;i<24;i++){x.save();x.rotate(i*Math.PI/12);x.fillStyle=i%2?'#1b5f8c':'#c0392b';x.beginPath();x.moveTo(0,-246);x.quadraticCurveTo(24,-222,0,-194);x.quadraticCurveTo(-24,-222,0,-246);x.fill();x.fillStyle='#2f9aa0';x.beginPath();x.arc(30,-232,6,0,7);x.fill();x.restore()}for(const[r,l,c]of[[251,7,'#1b5f8c'],[188,4,'#1b5f8c'],[181,2,'#c9923c']]){x.strokeStyle=c;x.lineWidth=l;x.beginPath();x.arc(0,0,r,0,7);x.stroke()}})}),0,.017,0,tabak,0,-Math.PI/2);
  torna([[.2,0],[.3,.004],[.345,.014],[.352,.02],[.345,.022]],porse,0,0,0,tabak,56).castShadow=false;
  for(let i=0;i<13;i++){const a=i*Math.PI*2/13;marul(tabak,Math.sin(a)*.165,.026+(i%2)*.006,Math.cos(a)*.165,a+Math.PI,1.05+ras()*.15,-.02-ras()*.05)}for(let i=0;i<6;i++)marul(tabak,0,.032,0,i*Math.PI/3,.8,0);
  const LOK=[];[[11,.198,.060],[7,.105,.062]].forEach(([n,r,y],k)=>{for(let i=0;i<n;i++){const a=(i+k*.5)*Math.PI*2/n;LOK.push(sikim(tabak,Math.sin(a)*r,y,Math.cos(a)*r,a+.06,-.10))}});
  // ortada nar ekşisi, çevrede mor lahana
  torna([[0,0],[.03,0],[.046,.03],[.043,.032],[0,.018]],porse,0,.036,0,tabak,24).castShadow=false;koy(new T.CircleGeometry(.039,24),mat('#3a0a08',{roughness:.08,envMapIntensity:1.2}),0,.062,0,tabak,0,-Math.PI/2);
  const lahM=mat('#7a2468',{roughness:.4}),lahG=new T.TorusGeometry(.022,.0032,5,12,3.4);const LAH=[];for(let j=0;j<3;j++){const a=1.2+j*2.1;for(let i=0;i<9;i++)LAH.push(yer_(Math.sin(a)*.272+(ras()-.5)*.05,.04+ras()*.014,Math.cos(a)*.272+(ras()-.5)*.05,1.2+ras()*.6,ras()*6,ras()*6))}
  for(let i=0;i<5;i++){const a=.3+i*Math.PI*2/5;limon(tabak,Math.sin(a)*.262,.048,Math.cos(a)*.262,a);demet(Math.sin(a+.42)*.235,Math.cos(a+.42)*.235,a+.42);koy(new T.SphereGeometry(.019,14,10),domM,Math.sin(a+.8)*.258,.05,Math.cos(a+.8)*.258,tabak)}

  topla(yapG,sapM,YAP,tabak);topla(new T.CylinderGeometry(.0018,.0018,.09,4),sapM,SAPL,tabak);topla(lahG,lahM,LAH,tabak);

  // ── Sofradakiler: isot, lavaş, marul tabağı ──
  torna([[0,0],[.05,0],[.075,.04],[.07,.045],[0,.02]],porse,.42,.016,-.38,S).castShadow=false;koy(new T.ConeGeometry(.055,.03,18),mat('#5a160f',{roughness:1}),.42,.055,-.38);
  for(let i=0;i<3;i++)koy(new T.CylinderGeometry(.1,.1,.008,22),mat('#fff',{roughness:.9,map:doku(128,128,(x,w)=>{x.fillStyle='#ecd6a8';x.fillRect(0,0,w,w);for(let k=0;k<40;k++){x.fillStyle=`rgba(120,66,24,${.1+ras()*.3})`;x.beginPath();x.arc(ras()*w,ras()*w,2+ras()*7,0,7);x.fill()}})}),-.42+i*.012,.022+i*.009,-.38);
  for(let i=0;i<5;i++)marul(S,.42+(i%3-1)*.03,.03+i*.008,.40,i*1.3,.72,-.1);

  // ── Ayran testisi: ağzı +x'e, kulpu −x'e bakar ──
  const top=mat('#fff',{roughness:.75,map:doku(256,256,(x,w)=>{x.fillStyle='#b3623a';x.fillRect(0,0,w,w);for(let i=0;i<400;i++){x.fillStyle=`rgba(${ras()<.5?'70,28,10':'230,150,100'},.10)`;x.fillRect(0,ras()*w,w,1+ras()*2)}x.strokeStyle='#f1dfbd';x.lineWidth=4;for(const Y of[96,150]){x.beginPath();x.moveTo(0,Y);x.lineTo(w,Y);x.stroke()}x.lineWidth=5;x.beginPath();for(let i=0;i<=16;i++)x.lineTo(i*16,i%2?108:138);x.stroke()})});
  const testi=new T.Group();testi.rotation.order='YXZ';S.add(testi);torna([[0,0],[.045,0],[.085,.05],[.1,.1],[.085,.15],[.045,.195],[.036,.225],[.048,.26],[.042,.262],[.03,.228]],top,0,0,0,testi,30).castShadow=false;
  koy(new T.TorusGeometry(.055,.011,8,22,Math.PI*1.1),top,-.062,.175,0,testi,0,0,Math.PI*.42);koy(new T.ConeGeometry(.02,.045,10,1,true),top,.048,.252,0,testi,0,0,-1.0);
  const aySut=mat('#fbfaf3',{roughness:.35}),akis=koy(new T.CylinderGeometry(.0055,.004,1,8),aySut,0,0,0,S);akis.visible=false;
  const EV=new T.Vector3(-.40,.016,.38);testi.position.copy(EV);
  const camM=new T.MeshStandardMaterial({color:'#fff',transparent:true,opacity:.28,roughness:.05,envMapIntensity:1.3,depthWrite:false});
  const agM=mat('#eef6f8',{roughness:.1,transparent:true,opacity:.75});
  const ayran=()=>{const g=new T.Group(),ic=torna([[0,0],[.024,0],[.031,1],[0,1]],aySut,0,.006,0,g,20),kop=torna([[0,0],[.030,0],[.027,.006],[0,.009]],mat('#fff'),0,0,0,g,20),d=torna([[0,0],[.027,0],[.035,.105],[.033,.105],[.025,.005]],camM,0,0,0,g,22);const ag=ekle(new T.TorusGeometry(.034,.0012,6,26),agM,0,.105,0,g,0,Math.PI/2),tb=ekle(new T.CylinderGeometry(.0265,.0265,.005,20),agM,0,.003,0,g);for(const q of[ic,kop,d,ag,tb])q.castShadow=false;d.renderOrder=2;g.userData.dolu=f=>{ic.visible=kop.visible=f>.03;ic.scale.set(.86+.14*f,.088*f,.86+.14*f);kop.position.y=.006+.088*f};g.userData.dolu(0);return g};
  for(const[x,z]of[[-.24,.53],[-.55,.22]]){const b=ayran();b.position.set(x,.016,z);b.userData.dolu(.85);S.add(b)}
  // elde tutulan lokma: marula sarılı sıkım
  const lokma=()=>{const g=new T.Group();marul(g,0,0,.02,0,.62,0);sikim(g,0,.016,0,0);return g};

  const P=new T.Vector3();let D=0;
  return{ayran,lokma,
    durum:(d,n)=>{D=d;tepsi.visible=d<2;tabak.visible=d==2;LOK.forEach((q,i)=>{q.visible=i>=ADET-n})},
    ibrik,
    /** yon: yoğuranın yönü ya da null; u: geçen saniye (0–120). Tepsi ona yaklaşır ve döner. Yerler dünyada: hamur, tepsi, bulgur, et, baharat */
    kare:(yon,t,u=0)=>{if(D==1)u=SURE;const say=`${D},${u|0}`,y01=(a,b)=>{const q=Math.min(1,Math.max(0,(u-a)/(b-a)));return q*q*(3-2*q)};
      const hx=yon?yon[0]*.20:0,hz=yon?yon[1]*.20:0;tepsi.position.x+=(hx-tepsi.position.x)*yak(.12);tepsi.position.z+=(hz-tepsi.position.z)*yak(.12);if(yon){const h=Math.atan2(yon[0],yon[1]);tepsi.rotation.y+=Math.atan2(Math.sin(h-tepsi.rotation.y),Math.cos(h-tepsi.rotation.y))*yak(.14)}
      const ez=y01(4,11),pic=yon&&u>=4?1:0,a=pic?Math.sin(t*5.5):0,bu=1-y01(12,106),bt=Math.pow(bu,.7);
      // malzemeler ezmeye karışır, bulgur azar azar eksilir
      for(const[m,k]of[[SAL,1-y01(4,9)],[BAH,1-y01(4,8)],[ISO,1-y01(4,10.5)],[SOG,1-y01(5,11)]]){m.visible=k>.02&&D<1;m.scale.set(.5+.5*k,Math.max(.02,k),.5+.5*k)}
      BUL.visible=bu>.01&&D<1;BUL.scale.set(.35+.65*bt,Math.max(.05,bt),.35+.65*bt);bulT.count=Math.round(420*(.25+.75*bu));
      suB.material.opacity=.55*y01(1.2,3.6)*(1-y01(5,10));suB.scale.setScalar(.3+.7*y01(1.2,3.8));
      // et: 50'de tabaktan alınır, hamurun üstüne konur, yoğrulur
      const al=y01(ETSN+.9,ETSN+1.1),er=y01(ETSN+3,ETSN+11);ETT.visible=D<1&&u<ETSN+6;etT.visible=al<1;etH.visible=D<1&&al>=1&&er<.98;
      const s=.52+.16*ez+.32*y01(14,112);ham.visible=D==1||u>4.2;const ak=ham.scale.x;ham.scale.set((1.14+.13*a)*s*(.5+.5*ez),(.74-.17*a)*s*(.28+.34*ez+.38*y01(14,80)),(1.14-.10*a)*s*(.5+.5*ez));ham.position.set(.02,.008+.118*ham.scale.y*.42,.135);if(pic)ham.rotation.y=t*.7;
      if(etH.visible){const k=y01(ETSN+1.1,ETSN+2.6);etH.position.set(ETT.position.x+(ham.position.x-ETT.position.x)*k,.03+.10*Math.sin(k*Math.PI)+(ham.position.y+.075*ham.scale.y)*k-.02*er,ETT.position.z+(ham.position.z-ETT.position.z)*k);etH.scale.set(1+.5*er,1.1-er,1+.5*er)}
      const as=D==1?8:Math.min(8,Math.max(0,Math.floor(Math.pow(Math.max(0,u-12)/104,.85)*9)));if(hamM.map!==hamDoku(as)){hamM.map=hamDoku(as);hamM.roughness=.36+.38*as/8}
      const d=(x,z)=>{const c=Math.cos(tepsi.rotation.y),q=Math.sin(tepsi.rotation.y);return[SOFRA.x+tepsi.position.x+x*c+z*q,SOFRA.z+tepsi.position.z-x*q+z*c]};
      const h=d(.02,.135);return[h[0],h[1],SOFRA.x+tepsi.position.x,SOFRA.z+tepsi.position.z,d(-.07,-.13),d(-.186,.06),d(.045,.155)]},
    suAkis:(p,q)=>{suA.visible=!!p;if(!p)return;const a=S.worldToLocal(p.clone()),b=S.worldToLocal(q.clone()),h=Math.max(.02,a.y-b.y);suA.position.set((a.x+b.x)/2,b.y+h/2,(a.z+b.z)/2);suA.scale.y=h},
    // testi: p dünyada yer (yoksa sofradaki yerine döner), y yön, e eğim; bardağa b'ye kadar akar
    testiYer:(p,y=0,e=0,b=null)=>{if(p){P.copy(p).sub(S.position);testi.position.lerp(P,yak(.3))}else testi.position.lerp(EV,yak(.15));testi.rotation.y+=((p?y:0)-testi.rotation.y)*(p?1:yak(.15));testi.rotation.z+=(-e-testi.rotation.z)*yak(.3);akis.visible=!!b;if(b){const u=new T.Vector3(.075,.262,0);testi.updateMatrixWorld(true);testi.localToWorld(u);S.worldToLocal(u);const v=S.worldToLocal(b.clone()),h=Math.max(.02,u.y-v.y);akis.position.set((u.x+v.x)/2,v.y+h/2,(u.z+v.z)/2);akis.scale.y=h}},
    kulp:()=>{testi.updateMatrixWorld(true);return{p:testi.localToWorld(new T.Vector3(-.115,.17,0)),a:new T.Vector3(0,1,0).transformDirection(testi.matrixWorld)}}}}
