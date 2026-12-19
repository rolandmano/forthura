'use strict';

// A világ koordinátái az eredeti festmény képpontjaiban értendők.
function worldRelief(image) {
  const width=1536, height=1024, size=128;
  const layer=document.createElement('div');
  layer.style.cssText='position:absolute;inset:0;pointer-events:none;overflow:hidden';
  layer.setAttribute('aria-hidden','true');
  image.after(layer);
  const cache=new Map();
  const detailScale=scale=>scale*Math.min(2,devicePixelRatio);
  let pixels, lightness, pending, view;
  const towns=[];
  for(const [region,name,kind,{world}] of atlasDetails){
    if(!world || kind!=='point' || region==='sea' || region==='arkanoria') continue;
    if(/templom|barlang|szoros|sziget|vidék|rejtek|öböl|erdő|mocsár|forrás|völgy|hegy|romok/i.test(name))continue;
    towns.push({x:world[0]*width/100,y:world[1]*height/100,
      tower:/vár|torony|kastély|felleg/i.test(name),
      roof:['frosta','frost','soras'].includes(region)?'#375975':region==='rend'?'#95385e':'#a44221'});
  }

  function sample(){
    const c=document.createElement('canvas');
    c.width=width;c.height=height;
    const g=c.getContext('2d');
    g.drawImage(image,0,0);
    try{return g.getImageData(0,0,width,height).data}
    catch{return null} // A file:// előnézetben a böngésző tilthatja a képolvasást.
  }

  // Két léptékű élesítés. A szomszédos csempékből is mintát veszünk.
  function sharpen(g,n,r){
    const src=g.getImageData(0,0,n,n).data;
    const out=g.createImageData(n,n), dst=out.data;
    const a=4*r,b=n*a;
    for(let y=r;y<n-r;y++){
      for(let i=4*(y*n+r),end=4*((y+1)*n-r);i<end;i+=4){
        const edge=4*src[i+1]-src[i+1-a]-src[i+1+a]-src[i+1-b]-src[i+1+b];
        const fine=4*src[i+1]-src[i+1-a/2]-src[i+1+a/2]-src[i+1-b/2]-src[i+1+b/2];
        const light=Math.max(-32,Math.min(32,edge*.19+fine*.08));
        dst[i]=src[i]+light;dst[i+1]=src[i+1]+light;dst[i+2]=src[i+2]+light;dst[i+3]=255;
      }
    }
    g.putImageData(out,0,0);
  }

  const pine=new Path2D('M0 -7L1.45 -4.1L.85 -4.3L2 -2.1L1.2 -2.4L2.5 -.3Q0 .8 -2.4 -.3L-1.1 -2.6L-1.95 -2.2L-.8 -4.4L-1.4 -4Z');
  const sun=new Path2D('M0 -6.7L-.2 -4.4L-1 -4L-.35 -4L-1.5 -2.6L-.5 -2.95L-1.9 -.5L-.3 -1.6L.1 -.7L.25 -3.4L.7 -3Z');
  const grass=new Path2D('M-2 -.8Q-.8 -.7 0 0Q-.3 -1 -.1 -1.7Q.2 -.65 .45 -.2L1.6 -1');
  const wave=new Path2D('M-5 0Q-2 -.2 0 -1Q2 0 5 0M-1 .65L2 .75');
  function terrain(g,left,top){
    if(!pixels)return;
    // Rögzített véletlenszám-sorozat, hogy a részletek ne vándoroljanak nagyításkor.
    for(let y=top-8;y<top+size+12;y+=4){
      for(let x=left-8;x<left+size+8;x+=4){
        let seed=Math.imul(x+8191*y,1597334677);
        const rand=()=>((seed=Math.imul(seed^seed>>>16,2246822507))>>>0)/4294967296;
        const u=x+rand()*4,v=y+rand()*4;
        if(u<2||v<4||u>=width-2||v>=height-1)continue;
        const i=4*(Math.floor(v)*width+Math.floor(u));
        const R=pixels[i],G=pixels[i+1],B=pixels[i+2];
        g.save();g.translate(u,v);
        if(G>R+10 && G>B+14 && G<116 && pixels[i-12*width+1]<130 && pixels[i-12*width+2]<85){
          const s=.54+rand()*.63;
          g.transform(s*(.75+rand()*.45),0,(rand()-.5)*.24,s,0,0);g.globalAlpha=.58+rand()*.27;
          g.fillStyle='#192e1e';g.fillRect(-.23,-1,.46,1.8);
          g.fillStyle=G>88?'#385725':'#143c2d';g.fill(pine);
          g.strokeStyle='#122e20';g.lineWidth=.25;g.stroke(pine);
          g.fillStyle=G>88?'#c5c94b':'#81a748';g.fill(sun);
        }else if(G>138 && R>105 && B<G*.55 && G>R*.96 && rand()<.19){
          g.strokeStyle='#36481399';g.lineWidth=.25;g.stroke(grass);
          g.translate(-.25,-.28);g.strokeStyle='#fff9abac';g.stroke(grass);
        }else if(B>G+18 && G>R+45 && rand()<.032){
          g.scale(.5+rand(),.55);g.lineWidth=.38;g.strokeStyle='#e2ffff99';g.stroke(wave);
        }else if(R>185 && G>155 && B<G*.72 && R>G+24 && rand()<.12){
          g.rotate(-.15-rand()*.25);g.lineWidth=.25;g.strokeStyle='#9c521f80';g.stroke(wave);
          g.translate(0,-.35);g.strokeStyle='#fff6bdc0';g.stroke(wave);
        }
        g.restore();
      }
    }
  }

  // A sötét sziklaéleken a helyi fényesség változását követi a tusvonal.
  function cliffs(g,left,top){
    if(!pixels)return;
    if(!lightness){
      lightness=new Uint8Array(width*height);
      for(let j=width+1;j<lightness.length-width-1;j++){
        const i=j*4+1;
        lightness[j]=(4*pixels[i]+pixels[i-4]+pixels[i+4]+pixels[i-width*4]+pixels[i+width*4])/8;
      }
    }
    g.beginPath();
    for(let y=Math.max(0,top-1);y<Math.min(height-1,top+size+1);y++){
      for(let x=Math.max(0,left-1);x<Math.min(width-1,left+size+1);x++){
        const i=4*(x+y*width);
        if(pixels[i+1]>pixels[i]+10 || pixels[i+2]>pixels[i]+30)continue;
        const j=y*width+x,a=lightness[j],b=lightness[j+1],c=lightness[j+width+1],d=lightness[j+width];
        const range=Math.max(a,b,c,d)-Math.min(a,b,c,d);
        if(range<18)continue;
        for(let level=69;level<210;level+=87){
          const edges=[];
          if((a<level)!==(b<level))edges.push([(level-a)/(b-a),0]);
          if((b<level)!==(c<level))edges.push([1,(level-b)/(c-b)]);
          if((d<level)!==(c<level))edges.push([(level-d)/(c-d),1]);
          if((a<level)!==(d<level))edges.push([0,(level-a)/(d-a)]);
          if(edges.length!==2)continue;
          g.moveTo(x+.5+edges[0][0],y+.5+edges[0][1]);
          g.lineTo(x+.5+edges[1][0],y+.5+edges[1][1]);
        }
      }
    }
    g.lineWidth=.25;g.lineCap='round';g.strokeStyle='#29192980';g.stroke();
    g.save();g.translate(-.18,-.24);g.lineWidth=.16;g.strokeStyle='#fff4c166';g.stroke();g.restore();
  }

  function village(g,{x,y,tower,roof}){
    g.save();g.translate(x,y+2);
    g.strokeStyle='#39281e';g.lineWidth=.32;g.lineJoin='round';
    g.fillStyle='#301d1570';g.beginPath();g.ellipse(.8,0,6,1.4,0,0,7);g.fill();
    function house(u,v,h){
      g.save();g.translate(u,v);
      g.fillStyle='#ffdf9a';g.fillRect(-1.6,-h,3.2,h);
      g.fillStyle='#a4764b';g.fillRect(.45,-h,1.15,h);
      g.strokeRect(-1.6,-h,3.2,h);
      g.fillStyle='#38262a';g.fillRect(-.7,-1.45,.85,1.45);
      if(h>3)g.fillRect(-.6,-h+.55,.55,1);
      g.fillStyle='#653a21';g.fillRect(.75,-h+.55,.45,.67);
      g.fillStyle='#fff4b8';g.fillRect(.8,-h+.6,.22,.38);
      g.translate(0,-h);
      g.beginPath();g.moveTo(-2,0);g.lineTo(-.25,h>3?-3.8:-2.2);g.lineTo(2,0);g.closePath();
      g.fillStyle=roof;g.fill();g.stroke();
      g.strokeStyle='#ffd786';g.beginPath();g.moveTo(-1.45,-.35);g.lineTo(-.35,h>3?-3:-1.7);g.stroke();
      g.restore();
    }
    if(tower){
      g.strokeStyle='#38262a';g.beginPath();g.moveTo(-.25,-9);g.lineTo(-.25,-12);g.stroke();
      g.fillStyle=roof;g.beginPath();g.moveTo(-.1,-12);g.lineTo(3,-11.3);g.lineTo(-.1,-10.7);g.fill();
    }
    house(0,-1,tower?5:3);house(-3,0,2.4);house(2.9,.2,2);
    if(tower)house(-.45,.85,2.7);
    g.restore();
  }

  function tile(x,y,r){
    const canvas=document.createElement('canvas'),n=(size+4)*r;
    canvas.width=canvas.height=n;
    const g=canvas.getContext('2d',{willReadFrequently:true});
    g.imageSmoothingQuality='high';
    g.drawImage(image,x-2,y-2,size+4,size+4,0,0,n,n);
    if(pixels)sharpen(g,n,r);
    g.setTransform(r,0,0,r,(2-x)*r,(2-y)*r);
    cliffs(g,x,y);
    terrain(g,x,y);
    for(const town of towns)if(Math.abs(town.x-x-size/2)<size/2+12 && Math.abs(town.y-y-size/2)<size/2+16)village(g,town);
    canvas.style.cssText='position:absolute;max-width:none';
    return canvas;
  }

  function paint(){
    pending=0;
    const {left,top,w,h,scale}=view;
    if(pixels===undefined)pixels=sample();
    // Korlátozzuk a nagy pixelsűrűségű kijelzők memóriaigényét.
    const density=scale*Math.min(devicePixelRatio,2,Math.sqrt(6000000/(w*h)));
    const r=density>5?8:density>2.65?4:2;
    const visible=new Set();
    for(let y=Math.max(0,Math.floor(-top/size/scale)*size);y<Math.min(height,(h-top)/scale);y+=size){
      for(let x=Math.max(0,Math.floor(-left/size/scale)*size);x<Math.min(width,(w-left)/scale);x+=size){
        const key=[x,y,r].join('/');
        const c=cache.get(key)||tile(x,y,r);
        cache.delete(key);cache.set(key,c);
        visible.add(c);
        if(!c.parentNode)layer.append(c);
        const l=Math.round(left+x*scale),t=Math.round(top+y*scale);
        const cw=Math.round(left+(x+size)*scale)-l,ch=Math.round(top+(y+size)*scale)-t;
        c.style.left=l-2*cw/size+'px';c.style.top=t-2*ch/size+'px';
        c.style.width=(size+4)*cw/size+'px';c.style.height=(size+4)*ch/size+'px';
        c.style.clipPath='inset('+2*ch/size+'px '+2*cw/size+'px)';
      }
    }
    for(const c of [...layer.children])if(!visible.has(c))c.remove();
    while(cache.size>Math.max(visible.size,Math.floor(640/(r*r))))cache.delete(cache.keys().next().value);
    layer.style.opacity=Math.min(1,(detailScale(scale)-1.35)/1.15);
  }

  function refresh(){
    if(pending)cancelAnimationFrame(pending);
    layer.hidden=!view || detailScale(view.scale)<=1.35 || !image.complete || !image.naturalWidth;
    if(!layer.hidden)pending=requestAnimationFrame(paint);
    else if(!view){layer.replaceChildren();cache.clear();pixels=lightness=undefined}
  }
  image.addEventListener('load',refresh);
  return next=>{view=next;refresh()};
}
