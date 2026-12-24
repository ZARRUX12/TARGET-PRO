/* Live 3D for the added catalogue cards. Uses the copy of three.js that the page already ships with.
   One hidden WebGL canvas draws every visible card in turn, each card shows a plain 2D copy. */
const angles={'gold-phone':[.12,-.42,.03],'gold-mail':[.16,-.36,-.03],'gold-shop':[.3,-.5,0],'gold-shield':[.2,-.42,0],'gold-camera':[.2,-.5,.03],'gold-cap':[.42,-.4,.03],
  'gold-heart':[.08,-.42,.02],'gold-music':[.46,-.42,.02],'gold-star':[.14,-.38,.02],'gold-rocket':[.1,-.34,0],'gold-smile':[.08,-.36,.03],'gold-palette':[.16,-.4,.03],'gold-printer':[.38,-.5,0],'gold-monitor':[.16,-.42,0],'gold-router':[.3,-.42,0]};
const sin=Math.sin;
const moves={
  'gold-phone'(n,t){for(let i=0;i<3;i++){n['Float'+i].position.y=[.52,.12,-.48][i]+.06*sin(t*1.7+i*1.9);n['Float'+i].rotation.y=.42*sin(t*1.2+i*1.4)}},
  'gold-mail'(n,t){n.Letter.position.y=.3+.2*sin(t*1.25);for(let i=0;i<2;i++){n['Float'+i].position.y=[.86,.72][i]+.055*sin(t*1.9+i*2);n['Float'+i].rotation.z=.09*sin(t*1.5+i*2)}},
  'gold-shop'(n,t){for(let i=0;i<3;i++){const y=[-.5,-.42,.82][i];n['Float'+i].position.y=y+(i===2?.09:.05)*sin(t*1.6+i*2);n['Float'+i].rotation.y=t*(i===2?.7:0)+(i===2?0:.3*sin(t*.9+i))}},
  'gold-shield'(n,t){n.Float0.rotation.y=.38*sin(t*1.15);n.Float0.position.y=-.02+.05*sin(t*1.9)},
  'gold-camera'(n,t){const open=.5+.5*sin(t*1.5);n.Spin.rotation.z=t*.5;n.Spin.scale.set(.72+.36*open,.72+.36*open,1)},
  'gold-cap'(n,t){n.Float0.position.y=.34+.07*sin(t*1.5);n.Float0.rotation.y=.16*sin(t*.9);n.Tassel.rotation.x=.17*sin(t*2.1);n.Tassel.rotation.z=.13*sin(t*1.7+1)},
  'gold-heart'(n,t){const b=1+.055*Math.pow(Math.max(0,sin(t*3.4)),3)+.03*Math.pow(Math.max(0,sin(t*3.4-.9)),3);n.Beat.scale.set(b,b,b);for(let i=0;i<3;i++){n['Float'+i].position.y=[.66,.16,-.66][i]+.055*sin(t*1.8+i*2);n['Float'+i].rotation.y=.4*sin(t*1.2+i*1.5)}},
  'gold-music'(n,t){n.Spinner.rotation.y=-t*.9;n.Float0.position.y=.46+.07*sin(t*2);n.Float0.rotation.z=.12*sin(t*2+.6);n.Float0.rotation.y=.3*sin(t*1.1)},
  'gold-star'(n,t){n.Float0.rotation.y=.5*sin(t*1.1);n.Float0.position.y=.22+.045*sin(t*1.8);for(let i=1;i<4;i++){n['Float'+i].rotation.y=t*1.1+i;n['Float'+i].position.y=[.42,.3,-.42][i-1]+.05*sin(t*1.6+i*2)}},
  'gold-rocket'(n,t){n.Float0.position.y=.02+.06*sin(t*2.1);n.Float0.rotation.y=.35*sin(t*.9);const f=1+.22*sin(t*17)+.12*sin(t*29);n.Flame.scale.set(1,f,1)},
  'gold-smile'(n,t){n.Big.rotation.z=.13*sin(t*1.7);n.Big.position.y=-.06+.05*Math.abs(sin(t*1.7));n.Float0.position.y=.62+.05*sin(t*2);n.Float0.rotation.z=-.2*sin(t*1.9);const b=1+.1*Math.max(0,sin(t*3.2));n.Float2.scale.set(b,b,b)},
  'gold-palette'(n,t){n.Plate.rotation.z=.07*sin(t*1.1);n.Float0.position.x=.52+.08*sin(t*1.6);n.Float0.position.y=.18+.07*sin(t*2.2);n.Float0.rotation.z=.14*sin(t*1.6)},
  'gold-printer'(n,t){const k=(t*.32)%1,s=k<.7?k/.7:1;n.Out.position.z=.36+.46*s;n.Out.position.y=-.42-.02*s;n.Paper.position.y=.62-.24*s;if(k>.92)n.Paper.position.y+=.24*(k-.92)/.08},
  'gold-monitor'(n,t){n.GearSpin.rotation.z=t*.7},
  'gold-router'(n,t){for(let i=0;i<3;i++){const s=.86+.2*Math.max(0,sin(t*2.6-i*.8));n['Wave'+i].scale.set(s,s,1)}n.Float0.rotation.y=.35*sin(t*1.2);n.Float0.position.y=-.12+.04*sin(t*1.9)},
};
let kit;
function open(){
  return kit??=(async()=>{
    let load;(self.webpackChunk_N_E??=[]).push([['tp-3d'],{},r=>load=r]);
    if(!load)throw Error('no runtime');
    await Promise.all([831,367,149].map(id=>load.e(id)));
    const core=load(97650),{WebGLRenderer,PMREMGenerator}=load(29625),{B:Loader}=load(99654),{l:Room}=load(59348);
    const canvas=document.createElement('canvas'),gl=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
    gl.toneMapping=4;gl.setPixelRatio(1);gl.setClearColor(0,0);
    const room=new Room,maker=new PMREMGenerator(gl),light=maker.fromScene(room,.02,.1,100,{size:128}).texture;room.dispose();maker.dispose();
    const camera=new core.ubm(27,1,.1,30);camera.position.z=6;
    const loader=new Loader,ready={};
    const fetchModel=name=>ready[name]??=loader.loadAsync('./models/'+name+'.glb').then(({scene:model})=>{
      const scene=new core.Z58,holder=new core.YJl,nodes={};
      scene.environment=light;scene.environmentIntensity=.93;
      for(const [colour,power,at] of [[0xffffff,2.8,[-3,5,4]],[0xffc200,4,[4,1,-3]],[0xffffff,1.2,[2,-1,5]]]){const sun=new core.ZyN(colour,power);sun.position.set(...at);scene.add(sun)}
      const tint=new core.Q1f(0xffc200),done=new Set;
      model.traverse(o=>{
        if(o.name)nodes[o.name]=o;const m=o.material;if(!m||done.has(m))return;done.add(m);
        if(m.name==='Gold')m.color.lerp(tint,.83);if(m.name==='Champagne')m.color.lerp(tint,.4);
        if(m.name==='Filament'){m.emissive.copy(tint);m.emissiveIntensity=2}
      });
      holder.add(model);holder.rotation.set(...angles[name]);scene.add(holder);
      return {scene,holder,nodes};
    });
    return {gl,canvas,camera,fetchModel};
  })();
}
/** Draws one model at a moment in time. x and y are pointer offsets from -1 to 1. */
async function prepare(name){const k=await open(),m=await k.fetchModel(name);
  return (target,t,x=0,y=0)=>{
    const {width:w,height:h}=target,[rx,ry]=angles[name];if(!w||!h)return;
    if(k.canvas.width<w||k.canvas.height<h)k.gl.setSize(Math.max(k.canvas.width,w),Math.max(k.canvas.height,h),false);
    const full=k.canvas.height;
    k.gl.setViewport(0,0,w,h);k.gl.setScissor(0,0,w,h);k.gl.setScissorTest(true);
    k.camera.aspect=w/h;k.camera.updateProjectionMatrix();
    m.holder.scale.setScalar(Math.min(.977,w/h*.85));
    m.holder.rotation.y+=(ry+(t?sin(t*.85)*.157:0)+x*.23-m.holder.rotation.y)*(t?.12:1);
    m.holder.rotation.x+=(rx-y*.19+(t?.043*sin(t*1.04):0)-m.holder.rotation.x)*(t?.12:1);
    m.holder.position.y=t?.04*sin(t*1.72):0;
    moves[name](m.nodes,t);
    k.gl.render(m.scene,k.camera);
    const ink=target.getContext('2d');ink.clearRect(0,0,w,h);ink.drawImage(k.canvas,0,full-h,w,h,0,0,w,h);
  };
}
const cards=new Set;let queued=false,last=0,slow=0,rest=16;
const seen=new IntersectionObserver(entries=>entries.forEach(e=>{const c=[...cards].find(c=>c.host===e.target);if(!c)return;c.near=e.isIntersecting;if(c.near){start(c);wake()}}),{rootMargin:'60px'});
async function start(card){
  if(card.draw||card.wait)return;card.wait=true;
  try{card.draw=await prepare(card.name);size(card);card.draw(card.canvas,0);card.host.setAttribute('data-live','')}catch{card.failed=true}
  wake();
}
function size(card){
  const ratio=Math.min(2,devicePixelRatio||1),w=Math.round(card.host.clientWidth*ratio),h=Math.round(card.host.clientHeight*ratio);
  if(card.canvas.width!==w||card.canvas.height!==h){card.canvas.width=w;card.canvas.height=h;return true}
}
function wake(){if(!queued){queued=true;requestAnimationFrame(frame)}}
function frame(now){
  queued=false;let busy=false;
  for(const card of cards){if(!card.host.isConnected){cards.delete(card);seen.unobserve(card.host)}}
  const gap=now-last;if(gap<rest)return wake();last=now;
  const began=performance.now();
  for(const card of cards){
    if(!card.near||!card.draw||document.hidden)continue;
    const fresh=size(card);
    if(!card.moving()){if(fresh)card.draw(card.canvas,card.time);continue}
    busy=true;card.time+=Math.min(.075,gap/1000);
    card.draw(card.canvas,card.time,...card.aim);
  }
  // Slow computers get fewer frames instead of a frozen page.
  slow=slow*.9+(performance.now()-began)*.1;rest=slow>30?120:slow>12?50:slow>6?32:12;
  if(busy)wake();
}
document.addEventListener('visibilitychange',wake);
/** host already holds the poster image; the live picture fades in above it. */
export function show(host,name,moving){
  const canvas=document.createElement('canvas');host.append(canvas);
  const card={host,name,canvas,moving,time:0,aim:[0,0],near:false},box=host.closest('.exhibit');
  box?.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=box.getBoundingClientRect();card.aim=[(e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2]});
  box?.addEventListener('pointerleave',()=>card.aim=[0,0]);
  cards.add(card);seen.observe(host);
}
export {wake,prepare};
