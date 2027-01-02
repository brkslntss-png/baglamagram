// Saz evinin oyun masaları: masanın üstündeki gerçek tahta. Taşlar ve zarlar 3B'dir; hamlede taş kalkar, gider, konur.
// Yerler ev-oyun.js'in 720'lik tuval ölçüsünde gelir. Tahtanın altı (Y büyük) +x tarafındaki tabureye bakar.
const B=.5, P=720; // tahtanın boyu (m), tuval ölçüsü
export const TAHTA_Y=.632;
export function tahta({T,kok,x,z,tur,zemin,bas}){
  const g=new T.Group();g.position.set(x,TAHTA_Y,z);kok.add(g);
  const c=document.createElement('canvas');c.width=c.height=P;zemin(tur,c.getContext('2d'));const d=new T.CanvasTexture(c);d.colorSpace=T.SRGBColorSpace;d.anisotropy=8;
  const yuz=new T.Mesh(new T.PlaneGeometry(B,B),new T.MeshStandardMaterial({map:d,roughness:.5}));yuz.rotation.set(-Math.PI/2,0,Math.PI/2);yuz.receiveShadow=true;g.add(yuz);
  const yer=(X,Y,y=0)=>[(Y/P-.5)*B,y,-(X/P-.5)*B], r=tur=='dama'?.0225:.0150, h=r*.52;
  const geo=new T.LatheGeometry([[0,0],[.94,0],[1,.1],[1,.42],[.92,.52],[.74,.52],[.70,.46],[.42,.46],[.38,.52],[0,.52]].map(a=>new T.Vector2(a[0]*r,a[1]*r)),26);
  const N=32,M=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.38,envMapIntensity:.7}),N);M.frustumCulled=false;g.add(M);
  const tac=new T.InstancedMesh(new T.TorusGeometry(r*.56,r*.13,8,22).rotateX(Math.PI/2),new T.MeshStandardMaterial({color:'#f0b93a',metalness:.8,roughness:.28}),N);tac.frustumCulled=false;g.add(tac);
  const isM=new T.InstancedMesh(new T.RingGeometry(r*1.12,r*1.36,28).rotateX(-Math.PI/2),new T.MeshBasicMaterial({transparent:true,opacity:.9,depthWrite:false}),48);isM.frustumCulled=false;isM.count=0;g.add(isM);
  const hdM=new T.InstancedMesh(new T.CircleGeometry(r*.6,22).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#37c871',transparent:true,opacity:.95,depthWrite:false}),32);hdM.frustumCulled=false;hdM.count=0;g.add(hdM);
  const RENK=[new T.Color('#f2e3c0'),new T.Color('#5d2417')],m=new T.Matrix4(),q0=new T.Quaternion(),v=new T.Vector3(),o=new T.Vector3();
  let L=[],kirli=true,el=null,zs=0;const yuk=k=>k*h;
  // iki nokta arasında kavisle giden yol
  const nerede=p=>{let t=p.t-p.gec;if(t<=0||!p.yol)return p.yol?p.yol[0]:p.h;const n=p.yol.length-1,s=Math.min(n-1e-6,t/p.sn),i=s|0,u=s-i,e=u*u*(3-2*u),a=p.yol[i],b=p.yol[i+1];return[a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e+Math.sin(u*Math.PI)*(.028+.05*Math.hypot(b[0]-a[0],b[2]-a[2])),a[2]+(b[2]-a[2])*e]};
  const sure=p=>p.gec+(p.yol.length-1)*p.sn;
  /** Yeni taş listesi; kim: oynayan taraf, yol: uğradığı noktalar [[X,Y]…], hemen: hareketsiz */
  const kur=(Y,{kim=-1,yol=null,hemen=false}={})=>{const es=(a,b)=>Math.hypot(a.h[0]-b.h[0],a.h[1]-b.h[1],a.h[2]-b.h[2])<1e-4;const yeni=Y.map(t=>({w:t.w,d:t.d,h:yer(t.X,t.Y,yuk(t.k))}));
    if(hemen||!L.length){L=yeni;el=null;kirli=true;return}
    const eski=L.filter(p=>!p.ol),kalan=[];const son=[...L.filter(p=>p.ol)];for(const n of yeni){const i=eski.findIndex(p=>p.w==n.w&&es(p,n));if(i>=0){const p=eski.splice(i,1)[0];p.d2=n.d;if(!p.yol&&p.d!=n.d)p.tac=1;son.push(p)}else kalan.push(n)}
    let bitis=.3;kalan.sort((a,b)=>(a.w!=kim)-(b.w!=kim));
    for(const n of kalan){let i=-1,u=-1;eski.forEach((p,j)=>{if(p.w!=n.w)return;const a=Math.hypot(p.h[0]-n.h[0],p.h[2]-n.h[2]);if(u<0||a<u){u=a;i=j}});if(i<0){son.push(n);continue}
      const p=eski.splice(i,1)[0],b0=p.yol?nerede(p):p.h,ben=n.w==kim;p.yol=ben&&yol&&yol.length>2?[b0,...yol.slice(1,-1).map(a=>yer(...a)),n.h]:[b0,n.h];p.h=n.h;p.d2=n.d;p.t=0;p.sn=ben?.62:.5;p.gec=ben?.34:bitis;if(ben){bitis=Math.max(bitis,sure(p)-.1);el={p,w:n.w,t:0}}son.push(p)}
    for(const p of eski){p.ol=1;p.yol=[p.h,[p.h[0],p.h[1]+.05,p.h[2]]];p.t=0;p.sn=.35;p.gec=bitis;son.push(p)}
    for(const p of son)if(p.tac)p.tac=kalan.length?bitis+.15:.01; // taç, hamle bitince gelir
    L=son;kirli=true};
  // ── Zarlar ──
  const zD=document.createElement('canvas');zD.width=384;zD.height=64;{const k=zD.getContext('2d');const G={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,1],[-1,1],[1,-1]],5:[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],6:[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]};for(let n=1;n<7;n++){k.fillStyle='#fffbee';k.fillRect((n-1)*64,0,64,64);k.fillStyle=n==1?'#b3261e':'#1c1210';for(const[a,b]of G[n]){k.beginPath();k.arc((n-.5)*64+a*17,32+b*17,n==1?10:6.5,0,7);k.fill()}}}
  const YUZ=[3,4,1,6,2,5],NOR=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(a=>new T.Vector3(...a)),zar=[];
  if(tur=='tavla'){const G=new T.BoxGeometry(.021,.021,.021),uv=G.attributes.uv;for(let i=0;i<24;i++)uv.setX(i,(YUZ[i>>2]-1+.04+.92*uv.getX(i))/6);const dz=new T.CanvasTexture(zD);dz.colorSpace=T.SRGBColorSpace;const mz=new T.MeshStandardMaterial({map:dz,roughness:.3});for(let i=0;i<2;i++){const q=new T.Mesh(G,mz);q.visible=false;g.add(q);zar.push({q,t:9})}}
  const at=(Z,w)=>zar.forEach((e,i)=>{if(!Z?.length){e.q.visible=false;e.t=9;return}const s=w?-1:1;e.q.visible=true;e.t=0;e.s=new T.Vector3(...yer((w?180:500)+i*70,360,.0105));e.b=new T.Vector3(s*.30,.12,e.s.z+.05*(i?1:-1));e.son=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),.3+i*.9).multiply(new T.Quaternion().setFromUnitVectors(NOR[YUZ.indexOf(Z[i])],new T.Vector3(0,1,0)));e.e=new T.Vector3(.4+i,.2,1-i*.5).normalize()});
  const ZS=.85;
  /** Seçilebilir taşlar, seçili taş, gidilecek yerler, son hamle: hepsi [X, Y] */
  const isaret=({secilir=[],sec=null,hedef=[],iz=[]}={})=>{let n=0;const koy=(a,y,r)=>{m.makeTranslation(...yer(a[0],a[1],y));isM.setMatrixAt(n,m);isM.setColorAt(n++,new T.Color(r))};for(const a of secilir)koy(a,.0016,'#37c871');if(sec)koy(sec,.0022,'#ffd34d');for(const a of iz)koy(a,.0012,'#e8912d');isM.count=n;isM.instanceMatrix.needsUpdate=true;if(isM.instanceColor)isM.instanceColor.needsUpdate=true;
    hedef.forEach((a,i)=>{m.makeTranslation(...yer(a[0],a[1],.002));hdM.setMatrixAt(i,m)});hdM.count=hedef.length;hdM.instanceMatrix.needsUpdate=true};
  const mesgul=()=>L.some(p=>p.yol)||zar.some(e=>e.t<ZS);
  const kare=dt=>{zs+=dt;for(const e of zar)if(e.t<ZS){e.t+=dt;const u=Math.min(1,e.t/ZS),k=1-(1-u)*(1-u);e.q.position.lerpVectors(e.b,e.s,k);e.q.position.y=e.s.y+Math.abs(Math.cos(u*Math.PI*2.5))*.07*(1-u);e.q.quaternion.setFromAxisAngle(e.e,(1-k)*11).multiply(e.son)}
    if(el){el.t+=dt;el.v=el.p.yol?nerede(el.p):el.p.h;if(!el.p.yol){el.b=(el.b||0)+dt;if(el.b>.4)el=null}}
    let hareket=kirli;for(const p of L)if(p.tac&&(p.tac-=dt)<=0){p.tac=0;p.d=p.d2;hareket=true}for(const p of L)if(p.yol){hareket=true;p.t+=dt;if(p.t>=sure(p)){p.yol=null;if(p.d2!=null)p.d=p.d2}}
    if(!hareket)return;L=L.filter(p=>!(p.ol&&!p.yol));let n=0,k=0;for(const p of L){if(n>=N)break;const a=p.yol?nerede(p):p.h,s=p.ol?Math.max(.01,1-Math.max(0,p.t-p.gec)/p.sn):1;m.compose(v.set(...a),q0,o.set(s,s,s));M.setMatrixAt(n,m);M.setColorAt(n++,RENK[p.w]);if(p.d){m.compose(v.set(a[0],a[1]+h*s,a[2]),q0,o);tac.setMatrixAt(k++,m)}}
    M.count=n;tac.count=k;M.instanceMatrix.needsUpdate=tac.instanceMatrix.needsUpdate=true;if(M.instanceColor)M.instanceColor.needsUpdate=true;kirli=false};
  kur(bas,{hemen:true});kare(0);
  return{g,kur,kare,isaret,at,mesgul,don:b=>{g.rotation.y=b?Math.PI:0;g.updateMatrixWorld(true)},
    // taşı götüren el: { w taraf, p dünyadaki yer, guc 0–1 }
    el:()=>el&&el.v?{w:el.w,p:g.localToWorld(new T.Vector3(el.v[0],el.v[1]+.02,el.v[2])),guc:el.b?Math.max(0,1-el.b/.4):Math.min(1,el.t/.3)}:null,
    px:ray=>{const p=new T.Vector3();if(!ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),-TAHTA_Y-h),p))return null;g.worldToLocal(p);return[(.5-p.z/B)*P,(p.x/B+.5)*P]}}}
