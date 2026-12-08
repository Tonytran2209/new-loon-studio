/* Live text remains semantic; a decorative particle layer handles the visual effect. */
(()=>{const heading=document.querySelector('#top-heading');if(!heading)return;const text=heading.querySelector('.studio-sand-text');if(!text)return;const reduce=matchMedia('(prefers-reduced-motion: reduce)');const canvas=document.createElement('canvas');canvas.className='studio-sand-canvas';canvas.setAttribute('aria-hidden','true');heading.append(canvas);const ctx=canvas.getContext('2d');if(!ctx)return;const mask=document.createElement('canvas'),mc=mask.getContext('2d');if(!mc)return;
let step=1.25,points=[],width=0,height=0,raf=0,last=0,start=0,visible=true,ready=false;const mobile=matchMedia("(pointer: coarse)").matches||innerWidth<600;const pad=mobile?160:260;const pointer={x:0,y:0,active:false,time:0,touch:false};
function build(){cancelAnimationFrame(raf);raf=0;heading.classList.remove('studio-sand-ready');if(reduce.matches)return;const rect=text.getBoundingClientRect();width=rect.width;height=rect.height;if(!width||!height)return;const dpr=Math.min(devicePixelRatio||1,mobile?1.25:1.5);canvas.width=(width+pad*2)*dpr;canvas.height=(height+pad*2)*dpr;canvas.style.left=-pad+'px';canvas.style.top=-pad+'px';canvas.style.width=width+pad*2+'px';canvas.style.height=height+pad*2+'px';mask.width=Math.ceil(width);mask.height=Math.ceil(height);mc.clearRect(0,0,width,height);const style=getComputedStyle(text);mc.font=`${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;mc.fillStyle='#fff';mc.textBaseline='alphabetic';const node=text.firstChild,range=document.createRange(),size=parseFloat(style.fontSize);for(let i=0;i<node.length;i++){if(!node.textContent[i].trim())continue;range.setStart(node,i);range.setEnd(node,i+1);const r=range.getBoundingClientRect();mc.fillText(node.textContent[i],r.left-rect.left,r.top-rect.top+size*.8)}
const image=mc.getImageData(0,0,mask.width,mask.height).data;points=[];step=mobile?1.6:1.45;for(let y=0;y<mask.height;y+=step)for(let x=0;x<mask.width;x+=step){if(image[(Math.floor(y)*mask.width+Math.floor(x))*4+3]<110)continue;const angle=Math.random()*Math.PI*2,spread=(mobile?25:45)+Math.random()*(mobile?70:140);points.push({tx:x,ty:y,ix:x+Math.cos(angle)*spread,iy:y+Math.sin(angle)*spread,x:x+Math.cos(angle)*spread,y:y+Math.sin(angle)*spread,vx:0,vy:0,delay:Math.random()*350,returnAt:0,mass:.7+Math.random()*.6,drag:.90+Math.random()*.035})}ready=points.length>0;if(!ready)return;heading.classList.add('studio-sand-ready');document.documentElement.classList.remove('studio-sand-pending');last=0;start=performance.now();run()}
function tick(now){raf=0;if(!visible||document.hidden||document.documentElement.classList.contains('studio-modal-open')||reduce.matches)return;const dt=last?Math.min((now-last)/16.667,2):1;last=now;ctx.setTransform(canvas.width/(width+pad*2),0,0,canvas.height/(height+pad*2),0,0);ctx.clearRect(0,0,width+pad*2,height+pad*2);const elapsed=now-start;const gradient=ctx.createLinearGradient(pad,0,pad+width,height);const shift=(Math.sin(now*.0012)+1)/2;gradient.addColorStop(0,`rgb(20,${95+Math.round(shift*30)},245)`);gradient.addColorStop(.35,`rgb(${20+Math.round(shift*18)},${95+Math.round(shift*75)},245)`);gradient.addColorStop(.7,`rgb(25,${135-Math.round(shift*65)},${220+Math.round(shift*25)})`);gradient.addColorStop(1,'#218ee8');ctx.fillStyle=gradient;
// Draw the assembling grains in a few opacity groups to avoid filling a path for every dot.
const assembled=elapsed>800;
const paths=Array.from({length:assembled?1:6},()=>new Path2D());
const radius=step*.63;
for(const p of points){
  if(elapsed<p.delay)continue;
  if(!assembled||p.vx||p.vy||p.x!==p.tx||p.y!==p.ty){
    const drifting=now<p.returnAt;
    const recovery=Math.min(1,Math.max(0,(now-p.returnAt)/240));
    const spring=drifting?0:.065*recovery;
    if(drifting)p.vy+=.055*p.mass*dt;
    p.vx+=(p.tx-p.x)*spring*dt;p.vy+=(p.ty-p.y)*spring*dt;
    const damping=Math.pow(drifting?p.drag:.67,dt);
    p.vx*=damping;p.vy*=damping;p.x+=p.vx*dt;p.y+=p.vy*dt;
    if(!drifting&&Math.abs(p.tx-p.x)+Math.abs(p.ty-p.y)+Math.abs(p.vx)+Math.abs(p.vy)<.08){
      p.x=p.tx;p.y=p.ty;p.vx=p.vy=0;
    }
  }
  const idle=assembled&&now>p.returnAt+700;
  const x=p.x+pad+(idle?Math.sin(now*.0018+p.tx*.025+p.ty*.018)*.65:0);
  const y=p.y+pad+(idle?Math.cos(now*.0015+p.tx*.018+p.ty*.03)*.85:0);
  const bucket=assembled?0:Math.min(5,Math.floor((elapsed-p.delay)/90));
  const path=paths[bucket];
  path.moveTo(x+radius,y);path.arc(x,y,radius,0,Math.PI*2);
}
paths.forEach((path,index)=>{
  ctx.globalAlpha=assembled?1:(index+1)/6;
  ctx.fill(path);
});
ctx.globalAlpha=1;raf=requestAnimationFrame(tick)}
function run(){if(!raf&&ready&&!reduce.matches&&visible&&!document.hidden&&!document.documentElement.classList.contains('studio-modal-open')){last=0;raf=requestAnimationFrame(tick)}}
function locate(e){const r=text.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
function seed(e){const q=locate(e);pointer.x=q.x;pointer.y=q.y;pointer.time=performance.now();pointer.active=true;pointer.touch=e.pointerType==='touch'}
function scatter(x,y,dx,dy,speed,tap=false){const length2=dx*dx+dy*dy,ux=dx/Math.sqrt(length2),uy=dy/Math.sqrt(length2),now=performance.now(),radius=mobile?42:58,cap=mobile?11:20;for(const p of points){const t=Math.max(0,Math.min(1,((p.x-pointer.x)*dx+(p.y-pointer.y)*dy)/length2)),sx=pointer.x+t*dx,sy=pointer.y+t*dy,rx=p.x-sx,ry=p.y-sy,dist=Math.hypot(rx,ry);if(dist>radius)continue;const weight=Math.pow(1-dist/radius,1.5),strength=Math.min(cap,2+speed*5)*weight/p.mass,fan=(Math.random()-.5)*.65,outward=tap?.65:.25;let vx=ux*strength+rx/(dist||1)*strength*outward-uy*strength*fan,vy=uy*strength+ry/(dist||1)*strength*outward+ux*strength*fan-strength*.14;const blend=.7;p.vx=p.vx*(1-blend)+vx*blend;p.vy=p.vy*(1-blend)+vy*blend;p.returnAt=now+500}run()}
heading.addEventListener('pointerenter',seed,{passive:true});
heading.addEventListener('pointerdown',e=>{seed(e);if(pointer.touch&&!reduce.matches&&ready)scatter(pointer.x+1,pointer.y,1,-.3,.9,true)},{passive:true});
heading.addEventListener('pointermove',e=>{if(reduce.matches||!ready||!pointer.active)return;const q=locate(e),dx=q.x-pointer.x,dy=q.y-pointer.y,distance=Math.hypot(dx,dy),now=performance.now(),ms=Math.max(8,now-pointer.time);if(distance<1)return;
// Touch gestures stay native: vertical swipes scroll, horizontal swipes brush the grains.
if(!pointer.touch||Math.abs(dx)>Math.abs(dy)*1.2)scatter(q.x,q.y,dx,dy,Math.min(3,distance/ms));pointer.x=q.x;pointer.y=q.y;pointer.time=now},{passive:true});
heading.addEventListener('pointerup',()=>{if(pointer.touch)pointer.active=false},{passive:true});
for(const name of ['pointerleave','pointercancel'])heading.addEventListener(name,()=>{pointer.active=false},{passive:true});
document.addEventListener('studio:modalchange',()=>{cancelAnimationFrame(raf);raf=0;run()});
// Reset offscreen without resampling the text or retaining pointer momentum.
function resetAssembly(){cancelAnimationFrame(raf);raf=0;last=0;pointer.active=false;pointer.time=0;for(const p of points){p.x=p.ix;p.y=p.iy;p.vx=0;p.vy=0;p.returnAt=0}ctx.clearRect(0,0,canvas.width,canvas.height)}
new IntersectionObserver(e=>{const next=e[0].isIntersecting;if(next===visible)return;visible=next;if(!visible)resetAssembly();else{start=performance.now();run()}}).observe(heading);document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else run()});reduce.addEventListener('change',()=>{pointer.active=false;build()});let resizeTimer;new ResizeObserver(()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(build,120)}).observe(text);document.fonts.ready.then(build);
})();
