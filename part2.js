var CFG={
  title:"Merry Christmas, Gladwel ♥",
  hint:"Drag to explore · pinch to zoom · tap gifts, cabins and lights",
  wish:"Having you as my girlfriend is the best Christmas gift ever, Gladwel ♥",
  notes:[
    {heading:"Note #1: Official & Over The Moon",text:"I still smile thinking that you're officially my girlfriend now. Out of every snowy cabin and glowing light in this village, my favorite thing in the whole world is still just you.",sign:"— From your favorite idiot ♥"},
    {heading:"Note #2: Reasons I Love You",text:"I love how you laugh, how you make ordinary days feel warm, and yes—even when you call me an idiot because I still love every single second with you.",sign:"— Forever your favorite idiot"},
    {heading:"Note #3: Our Cozy Winter Wish",text:"May this Christmas bring you peace, loud laughs, warm cocoa, and all the happiness you give me every day. Here's to many more winters together, Gladwel.",sign:"— Yours always, your favorite idiot"},
    {heading:"Note #4: Secret Bonus Hug",text:"Consider this your official virtual hug coupon, redeemable immediately for extra cuddles, zero arguments, and one very devoted boyfriend.",sign:"— Sent with love by your favorite idiot"},
    {heading:"A Little Reminder",text:"Even on ordinary days, I hope you remember that someone is rooting for you, smiling because of you, and wishing you nothing but beautiful things.",sign:"— With all my love ♥"},
    {heading:"A Wish For You",text:"I hope life is gentle with you. I hope you find reasons to laugh, courage when things get difficult, and little moments that remind you how special you are.",sign:"— Your favorite idiot"},
    {heading:"Our Little World",text:"If I could keep one little corner of this Christmas village forever, it would be the one where we get to laugh, make memories and simply be ourselves.",sign:"— Always cheering for you"},
    {heading:"The Last Little Surprise",text:"You made it to the final gift! I hope this tiny world brought you a smile. Merry Christmas, Gladwel. You deserve a beautiful one. ♥",sign:"— Your favorite idiot, always"}
  ]
};
var $=function(s){return document.querySelector(s)};
$("#ttl").textContent=CFG.title;$("#hint").textContent=CFG.hint;
var canvas=$("#gl"),R,scene,cam,pl,pl2,tree,star,sglow,U,giftsGroup,gifts=[],winGlows=[],cabinGroups=[],cabinPos=[],lanternGroups=[],NS,snowPos,snowSpd,snowPh,snowGeo,NE,embPos,embSpd,embGeo,resetEmber,mob,PI=Math.PI,TAU=PI*2,rnd=Math.random;
(function(){
if(typeof THREE==="undefined"){$("#err").textContent="The 3D engine could not load. Check your connection and refresh.";return}
try{R=new THREE.WebGLRenderer({canvas:canvas,antialias:devicePixelRatio<2,powerPreference:"high-performance"})}catch(e){$("#err").textContent="This device could not start 3D graphics.";return}
mob=Math.min(innerWidth,innerHeight)<700;var i,j;
R.setPixelRatio(Math.min(devicePixelRatio||1,mob?1.35:1.8));R.setClearColor(0x171329,1);R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.1;
scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x29243d,.0125);
cam=new THREE.PerspectiveCamera(55,1,.1,420);
scene.add(new THREE.HemisphereLight(0x8395c8,0x202033,1.05));
var moonLight=new THREE.DirectionalLight(0xa6b9ec,.75);moonLight.position.set(-60,90,-80);scene.add(moonLight);
pl=new THREE.PointLight(0xffb060,2.4,75,2);pl.position.set(0,11,0);scene.add(pl);
pl2=new THREE.PointLight(0xff9a4a,1.5,38,2);pl2.position.set(0,3,0);scene.add(pl2);
function sm(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
function gh(x,z){return(Math.sin(x*.05)*Math.cos(z*.04)*2.2+Math.sin(x*.13+z*.09)*.6)*sm(20,50,Math.hypot(x,z))}
function makeTex(hard){var c=document.createElement("canvas");c.width=c.height=64;var g=c.getContext("2d"),q=g.createRadialGradient(32,32,0,32,32,32);if(hard){q.addColorStop(0,"#fff");q.addColorStop(.8,"#fff");q.addColorStop(1,"rgba(255,255,255,0)")}else{q.addColorStop(0,"rgba(255,255,255,1)");q.addColorStop(.25,"rgba(255,255,255,.5)");q.addColorStop(1,"rgba(255,255,255,0)")}g.fillStyle=q;g.fillRect(0,0,64,64);var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t}
var gt=makeTex(false),mt=makeTex(true);
function glow(col,sc,op,x,y,z,fog){var s=new THREE.Sprite(new THREE.SpriteMaterial({map:gt,color:col,opacity:op,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:!!fog}));s.scale.set(sc,sc,1);s.position.set(x,y,z);return s}
function std(c,r,m,e){return new THREE.MeshStandardMaterial({color:c,roughness:r===undefined?.8:r,metalness:m||0,emissive:e||0})}
var skyGeo=new THREE.SphereGeometry(300,32,18),skyPos=skyGeo.attributes.position,skyColors=[],sBot=new THREE.Color("#292039"),sMid=new THREE.Color("#92563f"),sTop=new THREE.Color("#070c26"),sTmp=new THREE.Color();
for(i=0;i<skyPos.count;i++){var h=skyPos.getY(i)/300;if(h<0)sTmp.copy(sBot);else sTmp.copy(sMid).lerp(sTop,Math.pow(h,.48));skyColors.push(sTmp.r,sTmp.g,sTmp.b)}
skyGeo.setAttribute("color",new THREE.Float32BufferAttribute(skyColors,3));
scene.add(new THREE.Mesh(skyGeo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false})));
var starPos=[];for(i=0;i<420;i++){var sa=rnd()*TAU,se=.12+rnd()*1.35;starPos.push(Math.cos(sa)*Math.cos(se)*280,Math.sin(se)*280,Math.sin(sa)*Math.cos(se)*280)}
var starGeo=new THREE.BufferGeometry();starGeo.setAttribute("position",new THREE.Float32BufferAttribute(starPos,3));
scene.add(new THREE.Points(starGeo,new THREE.PointsMaterial({size:1.6,sizeAttenuation:false,color:0xffffff,transparent:true,opacity:.85,fog:false,depthWrite:false})));
var moon=new THREE.Sprite(new THREE.SpriteMaterial({map:mt,color:0xfff2d7,fog:false,depthWrite:false}));moon.scale.set(23,23,1);moon.position.set(-140,130,-170);scene.add(moon);
scene.add(glow(0xbcd0ff,85,.2,-140,130,-170,0));
var groundGeo=new THREE.PlaneGeometry(420,420,84,84);groundGeo.rotateX(-PI/2);var groundPos=groundGeo.attributes.position;
for(i=0;i<groundPos.count;i++)groundPos.setY(i,gh(groundPos.getX(i),groundPos.getZ(i)));
groundGeo.computeVertexNormals();scene.add(new THREE.Mesh(groundGeo,std(0xc9d5ee,.98,0)));
var pool=new THREE.Mesh(new THREE.CircleGeometry(27,48).rotateX(-PI/2),new THREE.MeshBasicMaterial({map:gt,color:0xff8a3a,transparent:true,opacity:.48,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
pool.position.y=.22;scene.add(pool);
tree=new THREE.Group();scene.add(tree);
var trunk=new THREE.Mesh(new THREE.CylinderGeometry(.48,.72,4,10),std(0x49301e,1));trunk.position.y=2;tree.add(trunk);
var branches=new THREE.InstancedMesh(new THREE.CylinderGeometry(.035,.13,1,6),std(0x355d3d,.95),128),needles=new THREE.InstancedMesh(new THREE.ConeGeometry(.29,1.05,7),std(0x205638,.92),768);
var dummy=new THREE.Object3D(),up=new THREE.Vector3(0,1,0),dir=new THREE.Vector3(),greens=[0x17482d,0x205638,0x285f3c,0x19432b,0x326744],bi=0,ni=0;
for(var level=0;level<8;level++){
  var lvT=level/8,by=3+lvT*16.5,bLen=4.8*(1-lvT*.76);
  for(var b=0;b<16;b++){
    var ang=(b/16)*TAU+level*.39+(rnd()-.5)*.12,len=bLen*(.85+rnd()*.25);
    dir.set(Math.cos(ang),-.27-rnd()*.12,Math.sin(ang)).normalize();
    var start=new THREE.Vector3(Math.cos(ang)*.25,by,Math.sin(ang)*.25),end=start.clone().addScaledVector(dir,len);
    dummy.position.copy(start).add(end).multiplyScalar(.5);dummy.quaternion.setFromUnitVectors(up,dir);dummy.scale.set(1,len,1);dummy.updateMatrix();
    branches.setMatrixAt(bi++,dummy.matrix);
    for(var n=0;n<6;n++){
      var pos=start.clone().lerp(end,.2+n*.145),sp=.55+rnd()*.35;
      pos.x+=(rnd()-.5)*sp;pos.z+=(rnd()-.5)*sp;pos.y+=(rnd()-.5)*.35;
      var nDir=dir.clone();nDir.x+=(rnd()-.5)*.65;nDir.z+=(rnd()-.5)*.65;nDir.y-=.35;nDir.normalize();
      dummy.position.copy(pos);dummy.quaternion.setFromUnitVectors(up,nDir);dummy.scale.setScalar(.72+rnd()*.38);dummy.updateMatrix();
      needles.setMatrixAt(ni,dummy.matrix);needles.setColorAt(ni++,new THREE.Color(greens[Math.floor(rnd()*greens.length)]));
    }
  }
}
branches.instanceMatrix.needsUpdate=true;needles.instanceMatrix.needsUpdate=true;needles.instanceColor.needsUpdate=true;
tree.add(branches);tree.add(needles);
var snowTips=new THREE.InstancedMesh(new THREE.SphereGeometry(.12,5,4),std(0xe2eaf7,.95),120);
for(i=0;i<120;i++){var sy=4+rnd()*15,sa2=rnd()*TAU,sr=7.2*(1-(sy-3)/22);dummy.position.set(Math.cos(sa2)*sr,sy,Math.sin(sa2)*sr);dummy.scale.setScalar(.45+rnd()*.7);dummy.updateMatrix();snowTips.setMatrixAt(i,dummy.matrix)}
snowTips.instanceMatrix.needsUpdate=true;tree.add(snowTips);
var starShape=new THREE.Shape();for(i=0;i<10;i++){var an=-PI/2+i*PI/5,rr=i%2?.55:1.3;starShape[i?"lineTo":"moveTo"](Math.cos(an)*rr,Math.sin(an)*rr)}starShape.closePath();
var starGeo=new THREE.ExtrudeGeometry(starShape,{depth:.4,bevelEnabled:true,bevelThickness:.07,bevelSize:.07,bevelSegments:2});starGeo.translate(0,0,-.2);
star=new THREE.Mesh(starGeo,new THREE.MeshStandardMaterial({color:0xffd77f,emissive:0xb87924,emissiveIntensity:.8,metalness:.65,roughness:.25}));star.position.y=22.9;tree.add(star);
sglow=glow(0xffc266,10,.9,0,22.9,0,0);tree.add(sglow);
function radAt(y){return Math.max(.3,7.5*(1-(y-1.5)/21))}
var NL=mob?320:480,lp=new Float32Array(NL*3),ls=new Float32Array(NL),lph=new Float32Array(NL),lc=new Float32Array(NL*3),pal=[[1,.78,.4],[1,.93,.8],[1,.35,.4],[1,.6,.25],[.7,.85,1]];
for(i=0;i<NL;i++){var s=i/NL,ly=2.2+s*19.6,a2=s*TAU*9+(i%2)*PI,rad=radAt(ly)+.22,pc=pal[Math.floor(rnd()*pal.length)];lp[i*3]=Math.cos(a2)*rad;lp[i*3+1]=ly;lp[i*3+2]=Math.sin(a2)*rad;ls[i]=.8+rnd()*.7;lph[i]=rnd();lc[i*3]=pc[0];lc[i*3+1]=pc[1];lc[i*3+2]=pc[2]}
var lightGeo=new THREE.BufferGeometry();lightGeo.setAttribute("position",new THREE.BufferAttribute(lp,3));lightGeo.setAttribute("aS",new THREE.BufferAttribute(ls,1));lightGeo.setAttribute("aP",new THREE.BufferAttribute(lph,1));lightGeo.setAttribute("aC",new THREE.BufferAttribute(lc,3));
U={uT:{value:0},uPR:{value:R.getPixelRatio()},uB:{value:0}};
tree.add(new THREE.Points(lightGeo,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
vertexShader:"uniform float uT,uPR,uB;attribute float aS,aP;attribute vec3 aC;varying vec3 vC;varying float vA;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;vA=.6+.4*sin(uT*2.2+aP*6.283);vC=aC*(1.+uB*.8);gl_PointSize=aS*(1.+uB*.5)*uPR*(250./-mv.z);}",
fragmentShader:"varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d);a*=a;gl_FragColor=vec4(vC,a*vA);}"})));
var NO=42,orn=new THREE.InstancedMesh(new THREE.SphereGeometry(.34,12,10),std(0xffffff,.25,.6),NO),oCols=[0xb3203f,0xe8bd63,0x7a1230,0xcfd8ea];
for(i=0;i<NO;i++){var oy=3+rnd()*16.5,oa=rnd()*TAU,orr=radAt(oy)+.1;dummy.position.set(Math.cos(oa)*orr,oy,Math.sin(oa)*orr);dummy.scale.setScalar(.8+rnd()*.5);dummy.updateMatrix();orn.setMatrixAt(i,dummy.matrix);orn.setColorAt(i,new THREE.Color(oCols[i%4]))}
orn.instanceMatrix.needsUpdate=true;orn.instanceColor.needsUpdate=true;tree.add(orn);
tree.add(glow(0xff9a4a,42,.28,0,11,0,0));tree.add(glow(0xff6a30,82,.14,0,11,0,0));
giftsGroup=new THREE.Group();scene.add(giftsGroup);
var giftColors=[0x8d1736,0x1d5a3a,0xc99a3f,0x243b73,0xa61c46,0x2f6b50,0xcfd8ea,0x713c71],ribbonMat=std(0xf3c96b,.3,.65,0x382000),keepMats=[std(0xff6688,.22,.5,0x501020),std(0x39a66e,.3,.35),std(0xffd16b,.2,.7,0x68400c),std(0xb8dfff,.18,.5),std(0xffc05a,.2,.7)];
function makeHeart(mat){var sh=new THREE.Shape();sh.moveTo(0,.35);sh.bezierCurveTo(-.9,1.1,-1.2,.1,0,-.8);sh.bezierCurveTo(1.2,.1,.9,1.1,0,.35);var g=new THREE.ExtrudeGeometry(sh,{depth:.22,bevelEnabled:true,bevelThickness:.1,bevelSize:.08,bevelSegments:3});g.center();return new THREE.Mesh(g,mat)}
function makeStarKeep(mat){var sh=new THREE.Shape();for(var k=0;k<10;k++){var a=-PI/2+k*PI/5,r=k%2===0?.85:.36;sh[k?"lineTo":"moveTo"](Math.cos(a)*r,Math.sin(a)*r)}sh.closePath();var g=new THREE.ExtrudeGeometry(sh,{depth:.2,bevelEnabled:true,bevelThickness:.06,bevelSize:.06,bevelSegments:2});g.center();return new THREE.Mesh(g,mat)}
function createKeepsake(idx){
  var grp=new THREE.Group(),mat=keepMats[idx%keepMats.length],obj;
  if(idx===0)obj=makeHeart(mat);else if(idx===1)obj=new THREE.Mesh(new THREE.ConeGeometry(.65,1.5,8),mat);else if(idx===2)obj=makeStarKeep(mat);else if(idx===3)obj=new THREE.Mesh(new THREE.IcosahedronGeometry(.72,1),mat);else if(idx===4)obj=new THREE.Mesh(new THREE.TorusGeometry(.55,.17,12,32),mat);
  else if(idx===6){obj=new THREE.Group();var h=new THREE.Mesh(new THREE.BoxGeometry(1.05,.8,.9),mat);h.position.y=.2;obj.add(h);var rf=new THREE.Mesh(new THREE.ConeGeometry(.85,.8,4),ribbonMat);rf.rotation.y=PI/4;rf.position.y=.95;obj.add(rf);var dr=new THREE.Mesh(new THREE.BoxGeometry(.2,.42,.04),std(0x3b2119,.8));dr.position.set(0,.18,.47);obj.add(dr)}
  else obj=new THREE.Mesh(new THREE.SphereGeometry(idx===5?.62:.65,24,18),mat);
  if(idx!==6)obj.position.y=.1;grp.add(obj);
  if(idx===0||idx===4||idx===5){var lp=new THREE.Mesh(new THREE.TorusGeometry(.18,.045,8,18),ribbonMat);lp.position.y=.7;grp.add(lp)}
  return grp;
}
for(i=0;i<8;i++){
  var ga=i/8*TAU+.25,gr=8.8+(i%3)*1.15,w=1.45+(i%2)*.45,bh=1.15+(i%3)*.25,lh=.24,gift=new THREE.Group(),boxMat=std(giftColors[i],.42,.12,0x100509);
  var bx=new THREE.Mesh(new THREE.BoxGeometry(w,bh,w),boxMat);bx.position.y=bh/2;gift.add(bx);
  var r1=new THREE.Mesh(new THREE.BoxGeometry(w*.16,bh+.03,w+.04),ribbonMat);r1.position.y=bh/2;gift.add(r1);
  var r2=new THREE.Mesh(new THREE.BoxGeometry(w+.04,bh+.03,w*.16),ribbonMat);r2.position.y=bh/2;gift.add(r2);
  var lid=new THREE.Group();lid.position.y=bh+lh/2;lid.add(new THREE.Mesh(new THREE.BoxGeometry(w+.14,lh,w+.14),boxMat));lid.add(new THREE.Mesh(new THREE.BoxGeometry(w*.17,lh+.03,w+.17),ribbonMat));lid.add(new THREE.Mesh(new THREE.BoxGeometry(w+.17,lh+.03,w*.17),ribbonMat));
  var bow=new THREE.Mesh(new THREE.TorusGeometry(.24,.07,8,16),ribbonMat);bow.position.y=lh/2+.12;lid.add(bow);gift.add(lid);
  var rev=createKeepsake(i);rev.position.y=bh*.55;rev.scale.setScalar(.001);gift.add(rev);
  var cGlow=glow(0xffb65f,2.8,.85,0,bh*.65,0,0);cGlow.visible=false;gift.add(cGlow);
  gift.traverse(function(o){o.userData.giftIndex=i});gift.position.set(Math.cos(ga)*gr,gh(Math.cos(ga)*gr,Math.sin(ga)*gr),Math.sin(ga)*gr);gift.rotation.y=rnd()*PI;giftsGroup.add(gift);
  gifts.push({group:gift,lid:lid,reveal:rev,coreGlow:cGlow,baseLidY:lid.position.y,baseRevealY:rev.position.y,open:false,anim:0,note:CFG.notes[i]});
}
var woodMat=std(0x4a2c1c,.92,0,0x0c0604),snowMat=std(0xeef3fc,.9,0,0x141b2a),winMat=new THREE.MeshBasicMaterial({color:0xffc062}),doorMat=std(0x2a1510,.9),winGeo=new THREE.PlaneGeometry(.9,1),poolGeo2=new THREE.CircleGeometry(4.5,24).rotateX(-PI/2),poolMat2=new THREE.MeshBasicMaterial({map:gt,color:0xff9a3a,transparent:true,opacity:.38,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
function makeCabin(ang,rad,w,d,h,idx){
  var g=new THREE.Group(),x=Math.cos(ang)*rad,z=Math.sin(ang)*rad;cabinPos.push([x,z]);
  var body=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),woodMat);body.position.y=h/2;g.add(body);
  var rh=w*.5+.8,rSh=new THREE.Shape();rSh.moveTo(-w/2-.5,0);rSh.lineTo(0,rh);rSh.lineTo(w/2+.5,0);rSh.lineTo(-w/2-.5,0);
  var rGeo=new THREE.ExtrudeGeometry(rSh,{depth:d+.9,bevelEnabled:false});rGeo.translate(0,0,-(d+.9)/2);
  var roof=new THREE.Mesh(rGeo,snowMat);roof.position.y=h;g.add(roof);
  var ch=new THREE.Mesh(new THREE.BoxGeometry(.9,2.4,.9),woodMat);ch.position.set(w*.28,h+rh*.55,-d*.15);g.add(ch);
  var cs=new THREE.Mesh(new THREE.BoxGeometry(1.1,.3,1.1),snowMat);cs.position.set(w*.28,h+rh*.55+1.3,-d*.15);g.add(cs);
  [-.27,.27].forEach(function(k){var wn=new THREE.Mesh(winGeo,winMat);wn.position.set(w*k,h*.58,d/2+.02);g.add(wn);var wg=glow(0xffa84a,3.4,.6,w*k,h*.58,d/2+.3,1);g.add(wg);winGlows.push(wg)});
  var door=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.7),doorMat);door.position.set(0,.85,d/2+.02);g.add(door);
  var sp=new THREE.Mesh(poolGeo2,poolMat2);sp.position.set(0,.25,d/2+3.2);g.add(sp);
  g.add(glow(0xffb85a,3.2,.7,0,2.6,d/2+.6,1));
  g.position.set(x,gh(x,z),z);g.rotation.y=Math.atan2(-x,-z);g.userData={kind:"cabin",index:idx,opened:false};
  scene.add(g);cabinGroups.push(g);
}
for(i=0;i<8;i++)makeCabin(i/8*TAU+.35+rnd()*.2,33+rnd()*12,5.6+rnd()*2.4,5+rnd()*2,3.6+rnd()*.9,i);
var metalMat=std(0x1a1a24,.65,.55),glassMat=new THREE.MeshStandardMaterial({color:0xffd58a,emissive:0xffa52f,emissiveIntensity:1.1,transparent:true,opacity:.9});
for(i=0;i<10;i++){
  var la=i/10*TAU+.15,lx=Math.cos(la)*17.5,lz=Math.sin(la)*17.5,ln=new THREE.Group();
  var pole=new THREE.Mesh(new THREE.CylinderGeometry(.1,.14,3.2,8),metalMat);pole.position.y=1.6;ln.add(pole);
  var head=new THREE.Mesh(new THREE.SphereGeometry(.28,10,8),glassMat);head.position.y=3.3;ln.add(head);
  var lCap=new THREE.Mesh(new THREE.ConeGeometry(.42,.3,8),metalMat);lCap.position.y=3.62;ln.add(lCap);
  var lg=glow(0xffb85a,4,.8,0,3.3,0,1);ln.add(lg);
  ln.position.set(lx,gh(lx,lz),lz);ln.userData={kind:"lantern",index:i,glow:lg,used:false};
  scene.add(ln);lanternGroups.push(ln);
}
var forestPos=[];
for(i=0;i<700&&forestPos.length<(mob?115:175);i++){var fa=rnd()*TAU,fr=24+Math.pow(rnd(),.8)*90,fx=Math.cos(fa)*fr,fz=Math.sin(fa)*fr,ok=true;for(j=0;j<cabinPos.length;j++)if(Math.hypot(fx-cabinPos[j][0],fz-cabinPos[j][1])<9){ok=false;break}if(ok)forestPos.push([fx,fz,1.8+rnd()*3.2])}
var fGeo=new THREE.ConeGeometry(1,1,8),fCols=[0x133d2f,0x18483a,0xcfdcf0];
for(j=0;j<3;j++){
  var fm=new THREE.InstancedMesh(fGeo,std(fCols[j],.92,0,j===2?0x10151f:0x030c08),forestPos.length);
  for(i=0;i<forestPos.length;i++){var f=forestPos[i],sc=f[2];dummy.position.set(f[0],gh(f[0],f[1])+sc*(.7+.8*j),f[1]);dummy.scale.set(sc*(1.25-.3*j),sc*1.35,sc*(1.25-.3*j));dummy.rotation.set(0,i,0);dummy.updateMatrix();fm.setMatrixAt(i,dummy.matrix);fm.setColorAt(i,new THREE.Color(fCols[j]).multiplyScalar(.85+rnd()*.3))}
  fm.instanceMatrix.needsUpdate=true;fm.instanceColor.needsUpdate=true;scene.add(fm);
}
NS=mob?650:1100;snowPos=new Float32Array(NS*3);snowSpd=new Float32Array(NS);snowPh=new Float32Array(NS);
for(i=0;i<NS;i++){snowPos[i*3]=(rnd()-.5)*120;snowPos[i*3+1]=rnd()*48;snowPos[i*3+2]=(rnd()-.5)*120;snowSpd[i]=1+rnd()*2.2;snowPh[i]=rnd()*TAU}
snowGeo=new THREE.BufferGeometry();snowGeo.setAttribute("position",new THREE.BufferAttribute(snowPos,3));
scene.add(new THREE.Points(snowGeo,new THREE.PointsMaterial({map:gt,size:mob?.85:1.05,transparent:true,opacity:.85,depthWrite:false})));
NE=mob?75:120;embPos=new Float32Array(NE*3);embSpd=new Float32Array(NE);
resetEmber=function(k){var a=rnd()*TAU,r=2+rnd()*16;embPos[k*3]=Math.cos(a)*r;embPos[k*3+1]=rnd()*3;embPos[k*3+2]=Math.sin(a)*r;embSpd[k]=.6+rnd()*1.2};
for(i=0;i<NE;i++){resetEmber(i);embPos[i*3+1]=rnd()*30}
embGeo=new THREE.BufferGeometry();embGeo.setAttribute("position",new THREE.BufferAttribute(embPos,3));
scene.add(new THREE.Points(embGeo,new THREE.PointsMaterial({map:gt,color:0xffa24a,size:.55,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false})));
})();
                                                             
