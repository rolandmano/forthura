'use strict';
// A képek fölött önállóan mozgó szikrák és szirmok.
const canvas = $('#sparks'), ctx=canvas.getContext('2d');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let w,h,lastFx=0,clock=0,dust=[],trail=[];
const random=n=>Math.random()*n;
function resize(){
  const dpr=Math.min(devicePixelRatio,2);
  w=innerWidth;h=innerHeight;
  canvas.width=w*dpr;canvas.height=h*dpr;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  dust=Array.from({length:Math.min(150,Math.ceil(w/10))},()=>({
    x:random(w), y:random(h), speed:random(.055)+.025,r:random(1.7)+.4,phase:random(6.28)
  }));
}
resize();window.addEventListener('resize',resize);
let pointer;
document.addEventListener('pointermove',e=>{
  if(reduced.matches||e.pointerType==='touch'||modal.open)return;
  const x=e.clientX,y=e.clientY;
  if(pointer && Math.hypot(x-pointer.x,y-pointer.y)<4)return;
  pointer={x,y};
  for(let i=0;i<3;i++)trail.push({x,y,vx:random(.09)-.045,vy:random(.095)-.055,life:1,r:i?random(2.4)+.6:random(5)+3});
  if(trail.length>120)trail.splice(0,trail.length-120);
});
function glint(x,y,r){
  ctx.beginPath();ctx.moveTo(x,y-r);
  ctx.quadraticCurveTo(x,y,x+r*.76,y);ctx.quadraticCurveTo(x,y,x,y+r);
  ctx.quadraticCurveTo(x,y,x-r*.76,y);ctx.quadraticCurveTo(x,y,x,y-r);
  ctx.fill();
}
function draw(now){
  const dt=Math.min(50,now-lastFx);lastFx=now;
  ctx.clearRect(0,0,w,h);
  if(reduced.matches)return;
  const mode=$('#comics').dataset.issue;
  clock+=dt;
  if(!document.body.classList.contains('cinema')&&!$('#comics').hidden&&!modal.open){
    ctx.save();
    const limit=h*.72;
    ctx.globalCompositeOperation='lighter';
    for(const d of dust){
      const petals=mode==='thomas'||(mode==='shelf'&&d.x>w/2);
      const travel=clock*d.speed*(petals?.64:1);
      const x=(d.x+travel*.32+Math.sin(d.phase+travel*.013)*27)%w;
      const y=(d.y+travel)%limit;
      const top=petals?y:limit-y;
      if(mode==='shelf'?(x>w*.2&&x<w*.8):x<w*.38)continue;
      ctx.globalAlpha=Math.min(1,y/85,(limit-y)/80)*(.36+.31*Math.cos(d.phase+clock*.003));
      ctx.fillStyle=petals?'#ffa1bc':d.r>1.5?'#ff8b38':'#ffce83';
      ctx.beginPath();ctx.ellipse(x,top,d.r*(petals?2.8:1.55),d.r*.62,petals?travel*.016:-1,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
  }
  ctx.save();ctx.shadowBlur=6;ctx.shadowColor='#ffad39';
  for(const p of trail){
    p.life=Math.max(0,p.life-dt/610);
    p.x+=dt*p.vx;p.y+=dt*p.vy;p.vy+=dt*.00012;
    ctx.fillStyle=p.r>3?'#fff3af':'#ffc567';
    ctx.globalAlpha=p.life;glint(p.x,p.y,p.r*p.life);
  }
  trail=trail.filter(p=>p.life>0);ctx.restore();
  if(trail.length&&document.body.classList.contains('cinema')){
    for(const letter of document.querySelectorAll('#papers .letter')){
      const {x,y,width,height}=letter.getBoundingClientRect();
      ctx.clearRect(x,y,width,height);
    }
  }
}
function tick(t){
  if(t-lastFx>15)draw(t);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// Halk, generált vonóshangok és harangok. Csak a hangkapcsoló után indulnak.
let audio, gain, sound=false, beat=0;
function note(f,volume,duration,attack){
  const osc=audio.createOscillator(),amp=audio.createGain(),t=audio.currentTime;
  osc.frequency.value=f;
  amp.gain.setValueAtTime(0,t);
  amp.gain.linearRampToValueAtTime(volume,t+attack);
  amp.gain.exponentialRampToValueAtTime(.0001,t+duration);
  osc.connect(amp);amp.connect(gain);osc.start();osc.stop(t+duration+.01);
}
function music(){
  if(!sound||document.hidden)return;
  const root=$('#comics').dataset.issue!=='thomas'?73.416:82.407;
  const chord=[1,.75,.891,.667][Math.floor(beat/4)%4];
  if(beat%4===0){
    for(const ratio of [1,1.005,1.5,2,2.997])note(root*chord*ratio,.038,12,2.4);
  }
  const tone=[4,6,0,4.756,4,0,3,3.56,4.756,0,5.34,6,3,0,4,0][beat%16];
  if(tone){
    note(root*tone,.034,5,.075);
    note(root*tone*2.005,.008,2,.02);
  }
  beat++;
}
function soundLabels(){
  all('.sound').forEach(el=>{
    label(el,sound?'volume':'muted',sound?'Zene kikapcsolása':'Zene bekapcsolása');
    el.setAttribute('aria-pressed',sound);
  });
}
soundLabels();
all('.sound').forEach(el=>el.onclick=()=>{
  if(!audio){
    audio=new AudioContext();gain=audio.createGain();gain.gain.value=0;
    gain.connect(audio.destination);setInterval(music,1750);
  }
  audio.resume();sound=!sound;
  gain.gain.setTargetAtTime(sound?1:0,audio.currentTime,.12);
  if(sound){beat=0;music()}
  soundLabels();
});
document.addEventListener('visibilitychange',()=>{
  if(sound)document.hidden?audio.suspend():audio.resume();
});
