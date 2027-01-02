// Saz evinin kedisi: tekir. Tek parça gövde: kapsüllerden yumuşak birleşen bir yüzey bir kez örülür (surface nets), iskelete bağlanır.
// Herkeste aynı yerde dursun diye gezisi saatten hesaplanır (12 saniyelik dilimler); ağdan bir şey gitmez. Sevilince (KEDI) kişinin yanına gider, kucağına çıkar.
const KM={ // kemik: [üst, x, y, z]
  kok:[null,0,.165,-.10],gog:['kok',0,.170,.05],bas:['gog',0,.222,.125],
  onL:['gog',.034,.138,.085],dirL:['onL',.034,.075,.090],onR:['gog',-.034,.138,.085],dirR:['onR',-.034,.075,.090],
  arL:['kok',.036,.140,-.105],dizL:['arL',.040,.082,-.082],tabL:['dizL',.040,.040,-.120],arR:['kok',-.036,.140,-.105],dizR:['arR',-.040,.082,-.082],tabR:['dizR',-.040,.040,-.120],
  k0:['kok',0,.188,-.150],k1:['k0',0,.190,-.190],k2:['k1',0,.190,-.230],k3:['k2',0,.190,-.270],k4:['k3',0,.190,-.310],k5:['k4',0,.190,-.350]}, AD=Object.keys(KM);
const KAP=[ // [a, b, ra, rb, kemikA, kemikB]
  [[0,.162,-.105],[0,.170,.065],.062,.057,'kok','gog'],[[0,.140,-.03],[0,.143,.04],.048,.046,'kok','gog'],[[0,.185,.075],[0,.232,.130],.044,.040,'gog','bas'],
  [[-.012,.255,.150],[.012,.255,.150],.054,.054,'bas','bas'],[[-.017,.238,.184],[.017,.238,.184],.024,.024,'bas','bas'],[[0,.243,.192],[0,.250,.198],.016,.012,'bas','bas'],[[0,.221,.180],[0,.221,.188],.015,.013,'bas','bas'],
  ...[1,-1].flatMap(e=>{const n=e>0?'L':'R';return[
    [[e*.033,.286,.146],[e*.045,.330,.138],.019,.004,'bas','bas'],
    [[e*.033,.140,.082],[e*.034,.075,.090],.028,.018,'on'+n,'on'+n],[[e*.034,.075,.090],[e*.034,.020,.092],.018,.014,'dir'+n,'dir'+n],[[e*.034,.015,.094],[e*.034,.014,.108],.016,.014,'dir'+n,'dir'+n],
    [[e*.034,.146,-.108],[e*.040,.085,-.084],.040,.023,'ar'+n,'ar'+n],[[e*.040,.082,-.084],[e*.040,.040,-.120],.021,.014,'diz'+n,'diz'+n],[[e*.040,.038,-.118],[e*.040,.014,-.096],.014,.014,'tab'+n,'tab'+n],[[e*.040,.014,-.098],[e*.040,.014,-.082],.015,.014,'tab'+n,'tab'+n]]}),
  ...[0,1,2,3,4,5].map(i=>[[0,i?.190:.186,-.145-.040*i],[0,.190,-.185-.040*i],.018-.0012*i,.0168-.0012*i,'k'+i,'k'+i])];
const uzak=(p,[a,b,ra,rb])=>{const X=b[0]-a[0],Y=b[1]-a[1],Z=b[2]-a[2],t=Math.min(1,Math.max(0,((p[0]-a[0])*X+(p[1]-a[1])*Y+(p[2]-a[2])*Z)/(X*X+Y*Y+Z*Z)));return[Math.hypot(p[0]-a[0]-X*t,p[1]-a[1]-Y*t,p[2]-a[2]-Z*t)-ra-(rb-ra)*t,t]};
function orgu(){ // surface nets
  const h=.0062,o=[-.082,-.008,-.405],N=[28,58,105],W=new Float32Array((N[0]+1)*(N[1]+1)*(N[2]+1)),ix=(i,j,k)=>i+(N[0]+1)*(j+(N[1]+1)*k);
  for(let k=0;k<=N[2];k++)for(let j=0;j<=N[1];j++)for(let i=0;i<=N[0];i++){const p=[o[0]+i*h,o[1]+j*h,o[2]+k*h];let s=0,en=9;for(const c of KAP){const d=uzak(p,c)[0];if(d<en)en=d;if(d<.06)s+=Math.exp(-d/.0052)}W[ix(i,j,k)]=s>0?-.0052*Math.log(s):en}
  const V=[],H=new Int32Array(W.length).fill(-1),F=[],K=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];
  for(let k=0;k<N[2];k++)for(let j=0;j<N[1];j++)for(let i=0;i<N[0];i++){const v=[];for(let q=0;q<8;q++)v.push(W[ix(i+(q&1),j+(q>>1&1),k+(q>>2&1))]);let n=0,x=0,y=0,z=0;for(const[a,b]of K)if(v[a]<0!=v[b]<0){const t=v[a]/(v[a]-v[b]);x+=(a&1)+((b&1)-(a&1))*t;y+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;z+=(a>>2&1)+((b>>2&1)-(a>>2&1))*t;n++}if(n){H[ix(i,j,k)]=V.length/3;V.push(o[0]+(i+x/n)*h,o[1]+(j+y/n)*h,o[2]+(k+z/n)*h)}}
  const d4=(a,b,c,e,t)=>t?F.push(a,b,c,a,c,e):F.push(a,c,b,a,e,c);
  for(let k=1;k<N[2];k++)for(let j=1;j<N[1];j++)for(let i=1;i<N[0];i++){const a=W[ix(i,j,k)]<0;if(a!=W[ix(i+1,j,k)]<0)d4(H[ix(i,j-1,k-1)],H[ix(i,j,k-1)],H[ix(i,j,k)],H[ix(i,j-1,k)],a);if(a!=W[ix(i,j+1,k)]<0)d4(H[ix(i-1,j,k-1)],H[ix(i-1,j,k)],H[ix(i,j,k)],H[ix(i,j,k-1)],a);if(a!=W[ix(i,j,k+1)]<0)d4(H[ix(i-1,j-1,k)],H[ix(i,j-1,k)],H[ix(i,j,k)],H[ix(i-1,j,k)],a)}
  return{V,F}}
export function kediKur({T,mat,u}){
  const g=new T.Group();u.add(g);const{V,F}=orgu(),n=V.length/3,G=new T.BufferGeometry(),C=new Float32Array(n*3),SI=new Uint8Array(n*4),SW=new Float32Array(n*4);
  const re=c=>new T.Color(c),T0=re('#cf8a48'),T1=re('#6f3f1c'),T2=re('#e7b277'),AK=re('#f7efe2'),PE=re('#d9988a'),c=new T.Color(),yum=(a,b,x)=>{const q=Math.min(1,Math.max(0,(x-a)/(b-a)));return q*q*(3-2*q)};
  for(let i=0;i<n;i++){const p=[V[i*3],V[i*3+1],V[i*3+2]],[x,y,z]=p,ax=Math.abs(x),D=KAP.map(q=>uzak(p,q)),en=Math.min(...D.map(d=>d[0])),B=new Map();D.forEach(([d,t],j)=>{const w=Math.exp(-(d-en)/.0055);if(w<.01)return;const[,,,,a,b]=KAP[j];B.set(a,(B.get(a)||0)+w*(1-t));B.set(b,(B.get(b)||0)+w*t)});
    const L=[...B].sort((a,b)=>b[1]-a[1]).slice(0,4),to=L.reduce((s,a)=>s+a[1],0);L.forEach(([a,w],j)=>{SI[i*4+j]=AD.indexOf(a);SW[i*4+j]=w/to});
    // tekir: gövdede, bacakta, kuyrukta halkalar; alında M; karın, göğüs, çene, patiler ak
    const bas=z>.10&&y>.20,kuy=z<-.165,bacak=y<.125&&!kuy&&!bas,w=.5+.5*Math.sin(x*90+y*60);let s=bas?(y>.262?yum(.35,.8,Math.cos(ax*230+1.4*yum(.27,.31,y)))*yum(.262,.275,y):yum(.3,.8,Math.sin(ax*120+y*150))*yum(.03,.045,ax)*.7):kuy?yum(.0,.5,Math.sin(z*150)):bacak?yum(.15,.7,Math.sin(y*190+ax*40))*.8:yum(.05,.6,Math.sin(z*135+2.2*Math.sin(y*26)+w))*yum(.13,.165,y);
    if(!bas&&!kuy&&ax<.010&&y>.2)s=Math.max(s,.8);c.copy(T0).lerp(T2,.45*(1-yum(.10,.19,y))+.15*w).lerp(T1,s*.86);
    const ak=Math.max(bas?Math.max(yum(.248,.236,y)*yum(.155,.172,z),0):0,!kuy&&!bas?yum(.118,.104,y)*yum(.028,.012,ax)*(z>-.09&&z<.07?1:0):0,!bas&&z>.085?yum(.105,.118,z)*yum(.024,.010,ax)*yum(.22,.2,y):0,!kuy?yum(.040,.026,y):0,kuy?yum(-.360,-.372,z):0);c.lerp(AK,ak);
    if(bas&&y>.292&&z>.144&&ax>.030)c.lerp(PE,.75*yum(.144,.150,z));C.set([c.r,c.g,c.b],i*3)}
  G.setAttribute('position',new T.Float32BufferAttribute(V,3));G.setAttribute('color',new T.BufferAttribute(C,3));G.setAttribute('skinIndex',new T.BufferAttribute(SI,4));G.setAttribute('skinWeight',new T.BufferAttribute(SW,4));G.setIndex(F);G.computeVertexNormals();
  const B={};for(const a of AD){const[ust,x,y,z]=KM[a],b=B[a]=new T.Bone();b.position.set(x,y,z);if(ust){const q=KM[ust];b.position.sub(new T.Vector3(q[1],q[2],q[3]));B[ust].add(b)}}
  const m=new T.SkinnedMesh(G,new T.MeshPhysicalMaterial({vertexColors:true,roughness:.92,sheen:.5,sheenRoughness:.6,sheenColor:new T.Color('#ffd9a8'),envMapIntensity:.35}));m.add(B.kok);m.bind(new T.Skeleton(AD.map(a=>B[a])));m.frustumCulled=false;m.castShadow=false;m.receiveShadow=false;g.add(m);
  // gözler, burun, bıyık: başa takılı
  const yer=(q,x,y,z,a,b,c_)=>{q.position.set(x,y-.222,z-.125);if(a)q.scale.set(a,b,c_);q.castShadow=false;B.bas.add(q);return q},KU_=new T.SphereGeometry(1,18,14),gz=mat('#a9c24a',{roughness:.06,emissive:'#3c4f12',emissiveIntensity:.5,envMapIntensity:1.2}),si=mat('#0d0a08',{roughness:.1}),pe=mat('#cf7f78',{roughness:.45}),GOZ=[];
  for(const e of[1,-1]){const q=new T.Group();yer(q,e*.0235,.263,.1965);q.rotation.y=e*.42;GOZ.push(q);const a=new T.Mesh(KU_,gz),b=new T.Mesh(KU_,si);a.scale.set(.0115,.0115,.0075);b.scale.set(.0042,.0092,.003);b.position.z=.0062;q.add(a,b);for(let i=0;i<4;i++){const b=new T.Mesh(new T.CylinderGeometry(.0004,.0006,.055,3),mat('#f6f0e4'));yer(b,e*.046,.236+i*.004,.196);b.rotation.set(0,e*-.35,Math.PI/2+e*(i-1.5)*.13)}}
  yer(new T.Mesh(KU_,pe),0,.2525,.2105,.0062,.0042,.0040);const ag=new T.Mesh(new T.TorusGeometry(.0062,.0008,5,10,Math.PI),si);yer(ag,0,.2415,.2095);ag.rotation.set(.2,0,Math.PI);
  const leke=new T.Mesh(new T.CircleGeometry(1,24),new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:.26,depthWrite:false}));leke.rotation.x=-Math.PI/2;leke.scale.set(.085,.17,1);leke.position.set(0,.019,-.01);g.add(leke);
  const k={g,x:0,z:1.6,y:0,yol:null,otur:0,adim:0},Y0=KM.kok[2],Z0=KM.kok[3];
  /** Sırtında bir nokta (u: 0 ense, 1 kuyruk dibi), dünyada */
  k.sirt=(u_,o=new T.Vector3())=>{g.updateMatrixWorld(true);const a=B.gog.localToWorld(new T.Vector3(0,.066,.035)),b=B.kok.localToWorld(new T.Vector3(0,.064,-.03));return o.lerpVectors(a,b,u_)};
  /** hedef: {x,z} yürünecek yer ya da kucak {p:Vector3,y}; yolBul(x,z,hx,hz) → noktalar */
  k.kare=(t,dt,hedef,kucak,yolBul,sev=0)=>{let hiz=0;
    if(kucak){k.ku=Math.min(1,(k.ku||0)+dt*1.4);g.position.lerp(kucak.p,Math.min(1,6*dt));g.position.y+=.25*Math.sin(Math.min(1,k.ku)*Math.PI)*dt;const h=kucak.y+Math.PI/2;k.y+=Math.atan2(Math.sin(h-k.y),Math.cos(h-k.y))*Math.min(1,6*dt);k.x=kucak.p.x;k.z=kucak.p.z;k.yol=null;k.hd=null}
    else{k.ku=Math.max(0,(k.ku||0)-dt*2.5);const hd=hedef.x.toFixed(2)+hedef.z.toFixed(2);if(hd!=k.hd){k.hd=hd;k.yol=yolBul(k.x,k.z,hedef.x,hedef.z)}
      while(k.yol?.length&&Math.hypot(k.yol[0][0]-k.x,k.yol[0][1]-k.z)<.06)k.yol.shift();if(k.yol?.length){const[a,b]=k.yol[0],u=Math.hypot(a-k.x,b-k.z),uz=Math.hypot(hedef.x-k.x,hedef.z-k.z),s=Math.min(u,(uz>4?2.2:.75)*dt);k.x+=(a-k.x)/u*s;k.z+=(b-k.z)/u*s;hiz=s/dt;const yy=Math.atan2(a-k.x,b-k.z);k.y+=Math.atan2(Math.sin(yy-k.y),Math.cos(yy-k.y))*Math.min(1,8*dt)}g.position.set(k.x,g.position.y*(1-Math.min(1,8*dt)),k.z)}
    g.rotation.y=k.y;k.adim+=hiz*dt*15;k.otur+=((hiz<.05&&!kucak?1:0)-k.otur)*Math.min(1,3.2*dt);const o=k.otur*(1-k.ku),w=Math.min(1,hiz*2.2),yt=k.ku,ayak=1-o-yt,nf=Math.sin(t*(sev?5:1.7));
    // oturunca kalça iner, göğüs dik; kucakta patiler altında, yan yatmadan çömelir (ekmek)
    B.kok.position.set(0,Y0-.082*o-.100*yt+.004*Math.abs(Math.sin(k.adim))*w,Z0+.012*o);B.kok.rotation.x=-.86*o+.02*Math.sin(k.adim*2)*w;B.kok.rotation.z=.05*Math.sin(k.adim)*w;B.gog.rotation.x=-.20*o+.10*yt;B.gog.rotation.y=-.07*Math.sin(k.adim)*w;B.gog.scale.setScalar(1+.012*nf);
    B.bas.rotation.set(1.02*o+(sev?-.22-.06*nf:.10*Math.sin(t*.7))+.05*yt,.45*Math.sin(t*.43)*o+(sev?.10*Math.sin(t*1.1):0),.05*Math.sin(t*.9)+(sev?.16*Math.sin(t*.8):0));
    for(const[n,f]of[['L',0],['R',Math.PI]]){const s=Math.sin(k.adim+f),c=Math.cos(k.adim+f),a=-s,b=-c;
      B['on'+n].rotation.x=-.50*s*w*ayak+1.02*o-1.25*yt;B['dir'+n].rotation.x=.70*Math.max(0,c)*w*ayak+.04*o+2.35*yt;
      B['ar'+n].rotation.x=-.50*a*w*ayak-.42*o-.95*yt;B['diz'+n].rotation.x=-.55*Math.max(0,b)*w*ayak+1.25*o+1.55*yt;B['tab'+n].rotation.x=.40*Math.max(0,b)*w*ayak+.02*o-.55*yt}
    for(let i=0;i<6;i++){const q=B['k'+i];q.rotation.y=.13*Math.sin(t*1.5-i*.7)*(1-.5*o)+(o*.46+yt*.52)*(i>0?1:.5);q.rotation.x=(i==0?.62*o-.10*yt:0)+ayak*(i<1?.55:i<3?.22:-.18)+.05*Math.sin(t*1.1-i*.6)}
    const kp=sev?.35:(t%4.3<.13?.08:1);for(const q of GOZ)q.scale.y+=(kp-q.scale.y)*Math.min(1,18*dt);leke.visible=!kucak};
  k.B=B;return k}
