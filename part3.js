(function(){
if(!R)return;
var i,PI=Math.PI,TAU=PI*2,rnd=Math.random;
var musicBtn=$("#musicBtn"),audioCtx=null,musicOn=false,musicTimer=null,stepIdx=0;
var carol=[[392,1],[523.25,1],[523.25,.5],[587.33,.5],[523.25,.5],[493.88,.5],[440,1],[440,1],[440,1],[587.33,1],[587.33,.5],[659.25,.5],[587.33,.5],[523.25,.5],[493.88,1],[392,1],[392,1],[659.25,1],[659.25,.5],[698.46,.5],[659.25,.5],[587.33,.5],[523.25,1],[440,1],[392,.5],[392,.5],[440,1],[587.33,1],[493.88,1],[523.25,2]];
function playChimeNote(freq,dur){
  if(!audioCtx)return;
  var now=audioCtx.currentTime,osc=audioCtx.createOscillator(),over=audioCtx.createOscillator(),gain=audioCtx.createGain(),oGain=audioCtx.createGain();
  osc.type="sine";over.type="triangle";osc.frequency.setValueAtTime(freq,now);over.frequency.setValueAtTime(freq*2,now);oGain.gain.setValueAtTime(.025,now);
  gain.gain.setValueAtTime(.0001,now);gain.gain.linearRampToValueAtTime(.1,now+.025);gain.gain.exponentialRampToValueAtTime(.0008,now+Math.max(.18,dur*.92));
  osc.connect(gain);over.connect(oGain);oGain.connect(gain);gain.connect(audioCtx.destination);
  osc.start(now);over.start(now);osc.stop(now+dur+.05);over.stop(now+dur+.05);
}
function scheduleCarolStep(){if(!musicOn)return;var n=carol[stepIdx%carol.length],dur=n[1]*(60/112);playChimeNote(n[0],dur*.9);stepIdx++;musicTimer=setTimeout(scheduleCarolStep,dur*1000)}
function toggleMusic(){
  if(!musicOn){
    var Ctx=window.AudioContext||window.webkitAudioContext;
    if(!Ctx){showToast("This browser does not support the music feature.");return}
    if(!audioCtx)audioCtx=new Ctx();
    if(audioCtx.state==="suspended")audioCtx.resume();
    musicOn=true;musicBtn.textContent="❚❚ Pause Carol";musicBtn.setAttribute("aria-pressed","true");scheduleCarolStep();
  }else{musicOn=false;musicBtn.textContent="♪ Play Carol";musicBtn.setAttribute("aria-pressed","false");if(musicTimer){clearTimeout(musicTimer);musicTimer=null}}
}
musicBtn.addEventListener("click",function(e){e.stopPropagation();toggleMusic()});

var backdrop=$("#letterBackdrop"),letterTitle=$("#letterTitle"),letterBody=$("#letterBody"),letterSign=$("#letterSign"),closeLetter=$("#closeLetter"),toastTimer=null;
function openNote(note){letterTitle.textContent=note.heading;letterBody.textContent=note.text;letterSign.textContent=note.sign;backdrop.classList.add("open");closeLetter.focus()}
function closeNote(){backdrop.classList.remove("open")}
function showToast(msg,dur){var t=$("#toast");t.textContent=msg;t.classList.add("on");U.uB.value=1.2;if(toastTimer)clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove("on")},dur||4000)}
function showWish(){showToast(CFG.wish,5000);U.uB.value=1.4}
closeLetter.addEventListener("click",closeNote);
backdrop.addEventListener("click",function(e){if(e.target===backdrop)closeNote()});
addEventListener("keydown",function(e){if(e.key==="Escape"&&backdrop.classList.contains("open"))closeNote()});

var openedCount=0,completed=false;
function openGift(idx){
  var gf=gifts[idx];if(!gf)return;
  if(!gf.open){gf.open=true;gf.coreGlow.visible=true;openedCount++;$("#progress").textContent="Gifts discovered: "+openedCount+" / 8";if(openedCount===8&&!completed){completed=true;showToast("You discovered every little surprise. Merry Christmas, Gladwel! ♥",6500)}}
  openNote(gf.note);
}
var cabinNotes=[
  {heading:"A Warm Little Home",text:"Imagine stepping inside, leaving the cold behind, and finding a warm blanket, a cup of cocoa and someone waiting to make you smile.",sign:"— A little winter daydream ♥"},
  {heading:"A Place To Rest",text:"No rushing, no worries for a moment. Just a quiet evening, soft lights and the comfort of knowing that tomorrow is another chance.",sign:"— Sending you peace"},
  {heading:"Christmas Wishes",text:"May your home always be filled with laughter, kindness, warmth and people who make you feel loved.",sign:"— With love ♥"},
  {heading:"A Cozy Evening",text:"A little snow outside, warm lights inside, and your favourite person beside you. That sounds like a pretty perfect evening.",sign:"— Your favorite idiot"},
  {heading:"A Tiny Secret",text:"This cabin is a reminder that even the smallest moments can become some of our favourite memories.",sign:"— Keep making memories"},
  {heading:"A Little Happiness",text:"I hope you find something to smile about today, even if it is something as small as this little glowing window.",sign:"— Always cheering for you"},
  {heading:"The Winter Window",text:"Look at the snow, the lights and the quiet little village. I hope this moment gives you a small break from everything else.",sign:"— A warm hug"},
  {heading:"The Last Cabin",text:"Every little light in this village has a story. I hope yours is filled with good people, beautiful memories and plenty of reasons to smile.",sign:"— Merry Christmas ♥"}
];
function openCabin(idx){var c=cabinGroups[idx];if(!c)return;if(!c.userData.opened){c.userData.opened=true;showToast("You found a cozy little cabin.",2500)}openNote(cabinNotes[idx])}
var lanternNotes=[
  {heading:"A Light For You",text:"When the days feel a little dark, I hope you remember that brighter moments are still ahead.",sign:"— Keep shining ♥"},
  {heading:"A Little Hope",text:"Sometimes all we need is one little light to remind us that things can get better.",sign:"— Sending you warmth"},
  {heading:"A Guiding Light",text:"May you always find your way towards the things that bring you peace and happiness.",sign:"— With love"}
];
function openLantern(idx){var l=lanternGroups[idx];if(!l)return;l.userData.used=true;l.userData.glow.material.opacity=1;l.userData.glow.scale.setScalar(5.5);openNote(lanternNotes[idx%lanternNotes.length])}

var ray=new THREE.Raycaster(),ptr=new THREE.Vector2();
function handleTap(cx,cy){
  if(backdrop.classList.contains("open"))return;
  ptr.x=(cx/innerWidth)*2-1;ptr.y=-(cy/innerHeight)*2+1;ray.setFromCamera(ptr,cam);
  var gHits=ray.intersectObjects(giftsGroup.children,true);
  if(gHits.length&&typeof gHits[0].object.userData.giftIndex==="number"){openGift(gHits[0].object.userData.giftIndex);return}
  var cHits=ray.intersectObjects(cabinGroups,true);
  if(cHits.length&&typeof cHits[0].object.parent.userData.index==="number"){openCabin(cHits[0].object.parent.userData.index);return}
  var lHits=ray.intersectObjects(lanternGroups,true);
  if(lHits.length&&typeof lHits[0].object.parent.userData.index==="number"){openLantern(lHits[0].object.parent.userData.index);return}
  if(ray.intersectObjects(tree.children,true).length)showWish();
}

var yaw=.45,pitch=.22,dist=34,tYaw=yaw,tPitch=pitch,tDist=dist,pointers={},dragMoved=false,pinchStart=0,pinchDistStart=dist,lastX=0,lastY=0,lastInt=0,camVel=0;
function onResize(){var w=innerWidth,h=innerHeight;cam.aspect=w/Math.max(1,h);cam.updateProjectionMatrix();R.setSize(w,h,false);R.setPixelRatio(Math.min(devicePixelRatio||1,mob?1.35:1.8));U.uPR.value=R.getPixelRatio()}
onResize();addEventListener("resize",onResize);
function hideHint(){$("#hint").classList.add("off")}
function getPinchDist(){var ids=Object.keys(pointers);return ids.length<2?0:Math.hypot(pointers[ids[0]].x-pointers[ids[1]].x,pointers[ids[0]].y-pointers[ids[1]].y)}

canvas.addEventListener("pointerdown",function(e){
  e.preventDefault();
  if(canvas.setPointerCapture)try{canvas.setPointerCapture(e.pointerId)}catch(err){}
  pointers[e.pointerId]={x:e.clientX,y:e.clientY};
  var cnt=Object.keys(pointers).length;
  lastInt=performance.now();camVel=0;hideHint();
  if(cnt===1){lastX=e.clientX;lastY=e.clientY;dragMoved=false}
  else if(cnt===2){pinchStart=getPinchDist();pinchDistStart=tDist;dragMoved=true}
},{passive:false});

canvas.addEventListener("pointermove",function(e){
  if(!pointers[e.pointerId])return;e.preventDefault();
  pointers[e.pointerId].x=e.clientX;pointers[e.pointerId].y=e.clientY;
  var ids=Object.keys(pointers);
  if(ids.length===2){var cd=getPinchDist();if(pinchStart>0)tDist=Math.max(14,Math.min(72,pinchDistStart+(pinchStart-cd)*.065));lastInt=performance.now();return}
  if(ids.length!==1)return;
  var dx=e.clientX-lastX,dy=e.clientY-lastY;
  if(Math.abs(dx)+Math.abs(dy)>3)dragMoved=true;
  tYaw-=dx*.0055;tPitch=Math.max(.04,Math.min(1.12,tPitch+dy*.0045));camVel=-dx*.000018;
  lastX=e.clientX;lastY=e.clientY;lastInt=performance.now();
},{passive:false});

function releasePtr(e){
  if(!pointers[e.pointerId])return;
  var wasTap=Object.keys(pointers).length===1&&!dragMoved;
  delete pointers[e.pointerId];
  if(wasTap)handleTap(e.clientX,e.clientY);
  if(Object.keys(pointers).length<2)pinchStart=0;
  if(!Object.keys(pointers).length)dragMoved=false;
}
canvas.addEventListener("pointerup",releasePtr);
canvas.addEventListener("pointercancel",function(e){delete pointers[e.pointerId];pinchStart=0;dragMoved=true});
canvas.addEventListener("wheel",function(e){e.preventDefault();tDist=Math.max(14,Math.min(72,tDist+e.deltaY*.018));lastInt=performance.now();hideHint()},{passive:false});
canvas.addEventListener("dblclick",function(e){e.preventDefault();tDist=34;tPitch=.22;tYaw=.45;lastInt=performance.now()});

var clock=new THREE.Clock();
function animate(){
  requestAnimationFrame(animate);
  var dt=Math.min(.05,clock.getDelta()),t=clock.elapsedTime;
  U.uT.value=t;U.uB.value=Math.max(0,U.uB.value-dt*.9);
  var interacting=Object.keys(pointers).length>0;
  if(!interacting&&!backdrop.classList.contains("open")&&performance.now()-lastInt>4500)tYaw+=dt*.045;
  var smth=1-Math.exp(-dt*5.5);
  yaw+=(tYaw-yaw)*smth;pitch+=(tPitch-pitch)*smth;dist+=(tDist-dist)*smth;
  if(!interacting&&Math.abs(camVel)>.000001){tYaw+=camVel*dt*60;camVel*=Math.exp(-dt*4.5)}
  var hz=Math.cos(pitch)*dist;
  cam.position.set(Math.sin(yaw)*hz,6+Math.sin(pitch)*dist,Math.cos(yaw)*hz);
  cam.lookAt(0,7.5,0);
  star.rotation.y=t*.45;star.rotation.z=Math.sin(t*.8)*.035;
  sglow.scale.setScalar(10+Math.sin(t*3)*1.2);
  pl.intensity=2.4+Math.sin(t*2.3)*.25;pl2.intensity=1.5+Math.sin(t*1.8)*.18;
  for(i=0;i<winGlows.length;i++)winGlows[i].material.opacity=.5+.15*Math.sin(t*1.7+i);
  for(i=0;i<gifts.length;i++){
    var gf=gifts[i];
    if(gf.open){
      gf.anim=Math.min(1,gf.anim+dt*2.3);
      var k=1-Math.pow(1-gf.anim,3);
      gf.lid.position.y=gf.baseLidY+k*.65;gf.lid.rotation.z=-k*.65;gf.lid.position.x=-k*.35;
      gf.reveal.scale.setScalar(.001+k*.999);gf.reveal.position.y=gf.baseRevealY+k*1.7;
      gf.reveal.rotation.y+=dt*.8;gf.reveal.rotation.x=Math.sin(t*1.3+i)*.08;
      gf.coreGlow.visible=true;gf.coreGlow.scale.setScalar(2.4+Math.sin(t*4+i)*.35);
    }
  }
  for(i=0;i<lanternGroups.length;i++)if(lanternGroups[i].userData.used)lanternGroups[i].userData.glow.material.opacity=.7+.25*Math.sin(t*3+i);
  for(i=0;i<NS;i++){
    snowPos[i*3+1]-=snowSpd[i]*2.4*dt;snowPos[i*3]+=Math.sin(t*1.2+snowPh[i])*.4*dt;snowPos[i*3+2]+=Math.cos(t*.7+snowPh[i])*.15*dt;
    if(snowPos[i*3+1]<0){snowPos[i*3+1]=46;snowPos[i*3]=(rnd()-.5)*120;snowPos[i*3+2]=(rnd()-.5)*120}
  }
  snowGeo.attributes.position.needsUpdate=true;
  for(i=0;i<NE;i++){embPos[i*3+1]+=embSpd[i]*dt;embPos[i*3]+=Math.sin(t+i)*.35*dt;if(embPos[i*3+1]>28)resetEmber(i)}
  embGeo.attributes.position.needsUpdate=true;
  R.render(scene,cam);
}
animate();
document.addEventListener("visibilitychange",function(){if(document.hidden&&musicOn){if(musicTimer){clearTimeout(musicTimer);musicTimer=null}}else if(!document.hidden&&musicOn)scheduleCarolStep()});
})();
  
