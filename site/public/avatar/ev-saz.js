// Saz evindeki bağlama: yüzü Burak'ın "Sazım" çizimleri (saz/on-N.webp; uygulama deposundaki assets/saz katmanlarından,
// teknesiz birleştirildi), teknesi ve sapı gerçek 3B. N: 0 ardıç, 1 dut, 2 ceviz, 3 maun.
// Ölçüler çizimin pikselinden; yerel x sap boyunca, y yukarı, z yüze doğru (avatar birimi, boy 3,65).
const O=3.65/1228, X=x=>(x-17)*O-1.84, Y=y=>-(y-207)*O, ON=.05;
const HAT=[[17,185,191],[24,140,240],[41,105,278],[65,83,305],[89,72,320],[113,65,330],[137,62,335],[161,62,338],[185,64,339],[209,66,337],[233,71,334],[257,77,330],[281,84,325],[305,92,318],[329,101,311],[353,111,302],[377,121,292],[401,133,281],[425,145,269],[449,159,256],[473,172,242],[506,187,229],[540,189,227]];
const AGAC=[['#8d3c1c','#5e2510'],['#d39a3a','#a86f20'],['#6d4729','#452a17'],['#9c4028','#6a2415']];
let G=null;const M=new Map();
export function bagla(T,n=0){
  if(!G){const p=[],ix=[],d=[],R=27;HAT.forEach(([x,a,b])=>{const c=(a+b)/2,h=(b-a)/2;for(let j=0;j<=R;j++){const t=j/R*Math.PI;p.push(X(x),Y(c-h*Math.cos(t)),ON-.006-h*O*.95*Math.sin(t));d.push(Math.floor(j/3)%2)}});
    for(let i=0;i<HAT.length-1;i++)for(let j=0;j<R;j++){const a=i*(R+1)+j,b=a+R+1;ix.push(a,b,a+1,b,b+1,a+1)}
    const tekne=new T.BufferGeometry();tekne.setAttribute('position',new T.Float32BufferAttribute(p,3));tekne.setIndex(ix);tekne.computeVertexNormals();tekne.userData.d=d;
    const kalip=(L,k)=>{const s=new T.Shape();L.forEach(([x,y],i)=>i?s.lineTo(X(x),Y(y)):s.moveTo(X(x),Y(y)));const g=new T.ExtrudeGeometry(s,{depth:k,bevelEnabled:true,bevelSize:.012,bevelThickness:.02,bevelSegments:2});g.translate(0,0,ON-.03-k);return g};
    const on=new T.PlaneGeometry(1258*O,354*O);on.translate(X(629),Y(177),ON);
    G={tekne,on,sap:kalip([[500,190],[996,189],[996,226],[500,226]],.09),bas:kalip([[992,189],[1236,172],[1240,200],[992,226]],.07)}}
  if(!M.has(n)){const d=new T.TextureLoader().load(new URL(`saz/on-${n}.webp`,import.meta.url).href);d.colorSpace=T.SRGBColorSpace;d.anisotropy=8;const g=G.tekne.clone(),[a,b]=AGAC[n].map(c=>new T.Color(c));g.setAttribute('color',new T.Float32BufferAttribute(G.tekne.userData.d.flatMap(q=>(q?b:a).toArray()),3));
    M.set(n,{g,on:new T.MeshStandardMaterial({map:d,alphaTest:.45,side:T.DoubleSide,roughness:.42,envMapIntensity:.7}),tekne:new T.MeshStandardMaterial({vertexColors:true,roughness:.25,envMapIntensity:.9,side:T.DoubleSide}),koyu:new T.MeshStandardMaterial({color:'#2b1710',roughness:.4}),bas:new T.MeshStandardMaterial({color:n>1?'#6d432a':'#d99a55',roughness:.4})})}
  const m=M.get(n),u=new T.Group();u.add(new T.Mesh(m.g,m.tekne),new T.Mesh(G.on,m.on),new T.Mesh(G.sap,m.koyu),new T.Mesh(G.bas,m.bas));return u}
// Saz tutan duruşta sazın yeri (gövdenin dinlenme ölçüsünde)
export function kucak(T,u){const x=new T.Vector3(.909,.416,.005).normalize(),z=new T.Vector3(-.026,.045,.999),y=z.clone().cross(x).normalize();z.crossVectors(x,y);u.matrix.makeBasis(x,y,z).setPosition(.455,-2.278,.849);u.matrix.decompose(u.position,u.quaternion,u.scale);return u}
// Sazın üstünde bir nokta (yerel x sap boyunca, y yukarı, z öne) gövde ölçüsünde
export const sazda=(x,y,z)=>[.455+.909*x-.416*y-.026*z,-2.278+.416*x+.908*y+.045*z,.849+.005*x-.052*y+.999*z];
export const SAP_YON=[.909,.416,.005];
