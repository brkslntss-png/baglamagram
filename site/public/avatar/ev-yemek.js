// Avludaki yemek masası (Burak, 2 Ocak 2027: "herkesin tabağına ayrı servis; bardaklar ve tabaklar masada hazır bekler. 5 kişilik yeter").
// Tabaktakiler ORT.mangal.p'dedir: beşer bit, et türü (3) + közlenmiş biber (1) + domates (1). Yenen lokmayı oturan kişi taşır.
import {YEMEK,YEMEKYER} from './ev-oda.js?v=11';
import {birlestir} from './ev-avlu.js?v=5';
import {yak} from './ev-hal.js?v=4';
export const ILKYER=27, tabak=v=>({et:v&7,bi:v>>3&1,to:v>>4&1}), tabakYaz=q=>q.et|q.bi<<3|q.to<<4;
export function yemekKur({T,g:av,doku,mat,kutu,torna,MT,Y,ayran}){
  const{koyu,ahsap,porse}=MT,E=Y.E,g=new T.Group();g.position.set(YEMEK.x,0,YEMEK.z);g.userData.is='yemek';av.add(g);const s=new T.Group();g.add(s);s.rotation.y=Math.PI/2;/* uzun kenar z boyunca */const ta=new T.Group();g.add(ta);const{en,boy,y}=YEMEK;
  kutu(en*2,.04,boy*2,ahsap,0,y-.026,0,s);kutu(en*2+.02,.014,boy*2+.02,koyu,0,y-.05,0,s);for(const a of[-1,1])for(const b of[-1,1])kutu(.07,y-.05,.07,koyu,a*(en-.09),(y-.05)/2,b*(boy-.09),s);for(const b of[-1,1])kutu(en*2-.2,.06,.03,koyu,0,y-.1,b*(boy-.07),s);
  // örtü: pötikare, kenarı sarkar
  const ortM=mat('#fff',{roughness:1,side:T.DoubleSide,map:doku(512,256,(x,w,h)=>{x.fillStyle='#f7f1e2';x.fillRect(0,0,w,h);for(let i=0;i<16;i++){x.fillStyle='rgba(178,38,44,.40)';x.fillRect(i*32+8,0,16,h);if(i<8)x.fillRect(0,i*32+8,w,16)}})});
  E(new T.PlaneGeometry(en*2+.01,boy*2+.01),ortM,0,y-.004,0,s,0,-Math.PI/2);for(const b of[-1,1]){const q=new T.PlaneGeometry(en*2+.01,.13,40,2),p=q.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,(p.getY(i)<0?.012:.004)*Math.sin(p.getX(i)*26));q.computeVertexNormals();E(q,ortM,0,y-.07,b*(boy+.014),s)}for(const a of[-1,1])E(new T.PlaneGeometry(boy*2,.13),ortM,a*(en+.014),y-.07,0,s,Math.PI/2);
  // tabureler
  for(const q of YEMEKYER){if(!q.tbr)continue;const t=new T.Group();t.position.set(q.tbr[0],0,q.tbr[1]);ta.add(t);for(const a of[1,-1])for(const b of[1,-1])E(new T.CylinderGeometry(.016,.022,.34,8),koyu,a*.115,.165,b*.115,t,0,b*.10,-a*.10);E(new T.CylinderGeometry(.165,.155,.035,26),ahsap,0,.335,0,t);E(new T.CylinderGeometry(.160,.166,.045,26),MT.minderM,0,.374,0,t)}
  // ortada: lavaş, söğüş (soğan, maydanoz, limon), ezme
  for(let i=0;i<7;i++)E(new T.CylinderGeometry(.11,.11,.006,26),Y.lavM,-.81+.006*(i%3),y+.006+i*.007,.004*(i%2),s);
  {const t=new T.Group();t.position.set(-.02,y,.0);s.add(t);torna([[0,0],[.07,0],[.105,.018],[.100,.021],[.066,.006],[0,.006]],porse,-.22,0,0,t,30);const so=mat('#f4eef2',{roughness:.3}),mo=mat('#a04a86',{roughness:.4}),ma=mat('#3c7d2a',{roughness:.8}),li=mat('#f0c93a',{roughness:.4});for(let i=0;i<12;i++)E(new T.TorusGeometry(.016+.004*(i%3),.0032,5,16),i%3?so:mo,-.25+.02*(i%4),.016+.004*(i%3),-.03+.012*(i%5),t,i,-Math.PI/2+.3*Math.sin(i));for(let i=0;i<14;i++)E(new T.IcosahedronGeometry(.009,0),ma,-.18+.016*Math.cos(i*2.4)*Math.sqrt(i/5),.018+.003*(i%4),.022*Math.sin(i*2.4)*Math.sqrt(i/5),t,i);for(let i=0;i<3;i++)E(new T.CylinderGeometry(.018,.018,.007,18),li,-.235+.03*i,.018,.055,t,0,.3);
    torna([[0,0],[.035,0],[.055,.03],[.051,.031],[0,.012]],porse,.24,0,-.02,t,24);E(new T.ConeGeometry(.047,.012,20),mat('#a32a16',{roughness:.45}),.24,.028,-.02,t)}
  birlestir(T,s);birlestir(T,ta);
  // tabaklar, çatallar, bardaklar
  const Z=q=>new T.Vector3(q[0],y,q[1]),TAB=YEMEKYER.map((q,i)=>{const t=new T.Group();t.position.copy(Z(q.tab));t.rotation.y=q.y;g.add(t);t.add(Y.tabak(1.22));const L=new T.Group();t.add(L);const c=Y.catal();c.userData.lokma.visible=false;c.position.set(-.150,.004,-.01);t.add(c);const b=ayran();b.position.set(.150,0,.045);t.add(b);t.userData.is='yemek';return{t,L,c,b,k:''}});
  // ayran testisi (buzdolabından gelir) ve servis tepsisindeki şişler
  const testi=new T.Group();testi.rotation.order='YXZ';av.add(testi);const tm=mat('#b3623a',{roughness:.75}),tk=mat('#a7552f');torna([[0,0],[.045,0],[.085,.05],[.1,.1],[.085,.15],[.045,.195],[.036,.225],[.048,.26],[.042,.262],[.03,.228]],tm,0,0,0,testi,26).castShadow=false;E(new T.TorusGeometry(.055,.011,8,20,Math.PI*1.1),tk,-.062,.175,0,testi,0,0,Math.PI*.42);E(new T.ConeGeometry(.02,.045,10,1,true),tk,.048,.252,0,testi,0,0,-1);const TEV=new T.Vector3(YEMEK.x-.25,y,YEMEK.z);testi.position.copy(TEV);
  const akis=E(new T.CylinderGeometry(.006,.004,1,8),mat('#fbfaf3'),0,0,0,av);akis.visible=false;
  const tep=new T.Group();tep.position.set(.0,y,-.86);g.add(tep);{const q=E(new T.BoxGeometry(.34,.012,.17),Y.celik,0,.006,0,tep);void q}tep.visible=false;const ts=new T.Group();tep.add(ts);let tsK='';
  const dunya=(i,ad)=>TAB[i][ad=='bardak'?'b':'t'].getWorldPosition(new T.Vector3());
  /** L[i]: {yenen, ay (0–5), elde (bardak elde), catal (çatal elde), dol} · dok: testiyi tutan {p,y,e,b} · sis: servis tepsisinde bekleyen [tür, adet] */
  const kare=(P,L,varT,dok,sis)=>{P.forEach((v,i)=>{const B=TAB[i],q=L[i]||{},k=v+'/'+(q.yenen||0);if(B.k!=k){B.k=k;B.L.clear();const a=tabak(v);Y.lokmalar(Y.tabakta(a.et,a.bi,a.to),q.yenen||0,B.L)}B.c.visible=!q.catal;B.b.visible=!q.elde;const d=q.dol??(q.ay||0)/5;if(B.d!==d){B.d=d;B.b.userData.dolu(d)}});
    testi.visible=varT;if(dok){testi.position.lerp(dok.p,yak(.3));testi.rotation.y+=Math.atan2(Math.sin(dok.y-testi.rotation.y),Math.cos(dok.y-testi.rotation.y))*yak(.5);testi.rotation.z+=(-dok.e-testi.rotation.z)*yak(.3);akis.visible=!!dok.b;if(dok.b){const u=testi.localToWorld(new T.Vector3(.075,.262,0)),h=Math.max(.02,u.y-dok.b.y);akis.position.set((u.x+dok.b.x)/2,dok.b.y+h/2,(u.z+dok.b.z)/2);akis.scale.y=h}}else{testi.position.lerp(TEV,yak(.16));testi.rotation.y*=1-yak(.15);testi.rotation.z*=1-yak(.25);akis.visible=false}
    const sk=sis&&sis[1]>0?sis.join():'';tep.visible=!!sk;if(sk!=tsK){tsK=sk;ts.clear();if(sk)for(let i=0;i<sis[1];i++){const q=Y.sisler(sis[0],1);q.rotation.y=Math.PI/2;q.position.set(0,.03+(i/3|0)*.03,-.05+(i%3)*.05);q.scale.setScalar(.8);ts.add(q)}}};
  return{kare,g,yer:dunya,kulp:()=>{testi.updateMatrixWorld(true);return{p:testi.localToWorld(new T.Vector3(-.115,.17,0)),a:new T.Vector3(0,1,0).transformDirection(testi.matrixWorld)}}}}
