// Atrium sound, synthesised in the browser: no audio files to download or license. Every sound passes through one
// generated stone-hall reverb, so steps, paper, drawers and bells all sound like the same tall room.
const KEY='atrium-suara'
const r=(a,b)=>a+Math.random()*(b-a)

// shared() may hand over an audio clock the page around this one has already started (the gallery), so the room can
// sound before the visitor has clicked inside it.
export function createSound(shared){
 let ctx=null,master,dry,wet,noise,brown,away=false,on=true
 try{on=localStorage.getItem(KEY)!=='mati'}catch{}
 const live=()=>ctx&&ctx.state==='running'&&on&&!away
 function buffer(sec,low){
  const n=Math.ceil(ctx.sampleRate*sec),b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0)
  let l=0
  for(let i=0;i<n;i++){const w=Math.random()*2-1;if(low){l=(l+.02*w)/1.02;d[i]=l*3.5}else d[i]=w}
  return b
 }
 function hall(sec){
  const n=Math.ceil(ctx.sampleRate*sec),b=ctx.createBuffer(2,n,ctx.sampleRate),rise=ctx.sampleRate*.012
  for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3.4*Math.min(1,i/rise)}
  return b
 }
 function ensure(create){
  if(ctx)return true
  const outer=shared?.()
  if(!outer&&!create)return false
  try{ctx=outer||new (window.AudioContext||window.webkitAudioContext)()}catch{return false}
  master=ctx.createGain();master.gain.value=0
  const comp=ctx.createDynamicsCompressor();comp.threshold.value=-12;comp.ratio.value=4;comp.attack.value=.003;comp.release.value=.25
  master.connect(comp);comp.connect(ctx.destination)
  // The voices below are written at small gains; this lifts them all well above the room tone.
  dry=ctx.createGain();dry.gain.value=4.5;dry.connect(master)
  const verb=ctx.createConvolver();verb.buffer=hall(2.8)
  wet=ctx.createGain();wet.gain.value=1.5;wet.connect(verb);verb.connect(master)
  noise=buffer(2);brown=buffer(4,true)
  bed()
  apply()
  return true
 }
 function apply(fade=away?.35:.7){if(master)master.gain.setTargetAtTime(on&&!away?.9:0,ctx.currentTime,fade)}
 function voice(send){
  const g=ctx.createGain();g.connect(dry)
  if(send){const s=ctx.createGain();s.gain.value=send;g.connect(s);s.connect(wet)}
  return g
 }
 function shape(g,t,peak,attack,dur){
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+dur)
 }
 function hiss({at=0,dur=.1,type='bandpass',f=1000,to,q=1,gain=.1,attack=.004,send=.2,low=false}){
  const t=ctx.currentTime+at,s=ctx.createBufferSource(),fl=ctx.createBiquadFilter(),g=voice(send)
  s.buffer=low?brown:noise;fl.type=type;fl.Q.value=q
  fl.frequency.setValueAtTime(f,t);if(to)fl.frequency.exponentialRampToValueAtTime(to,t+dur)
  shape(g,t,gain,attack,dur);s.connect(fl);fl.connect(g);s.start(t,r(0,1.5));s.stop(t+dur+.05)
 }
 function ping({at=0,f=440,to,type='sine',dur=.2,gain=.05,attack=.004,send=.25}){
  const t=ctx.currentTime+at,o=ctx.createOscillator(),g=voice(send)
  o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur)
  shape(g,t,gain,attack,dur);o.connect(g);o.start(t);o.stop(t+dur+.05)
 }
 // A small brass desk bell: inharmonic partials that die away faster the higher they are.
 function bell(f,{at=0,gain=.03,dur=1.6,send=.45}={}){
  for(const [m,a,d] of [[1,1,1],[2.01,.42,.62],[2.76,.3,.44],[5.4,.14,.22],[8.93,.06,.12]])ping({at,f:f*m,dur:dur*d,gain:gain*a,attack:.002,send})
 }
 // Room tone: low moving air and the orange core humming, two close tones beating slowly against each other.
 function bed(){
  const g=ctx.createGain();g.gain.value=0;g.connect(master)
  const air=ctx.createBufferSource(),lp=ctx.createBiquadFilter(),ag=ctx.createGain()
  air.buffer=brown;air.loop=true;lp.type='lowpass';lp.frequency.value=380;ag.gain.value=.028
  air.connect(lp);lp.connect(ag);ag.connect(g);air.start()
  for(const [f,a] of [[55,.007],[55.35,.006],[110.4,.0035],[165.2,.002]]){
   const o=ctx.createOscillator(),og=ctx.createGain();o.frequency.value=f;og.gain.value=a;o.connect(og);og.connect(g);o.start()
  }
  g.gain.setTargetAtTime(1,ctx.currentTime,2)
  // Now and then the hall answers with a far step pair or a page turning somewhere out of sight.
  setInterval(()=>{
   if(!live()||Math.random()<.45)return
   if(Math.random()<.5)for(const at of [0,.56])hiss({at,f:r(700,1000),dur:.06,gain:.012,send:1.4})
   else hiss({f:2600,to:4800,q:.7,dur:.3,gain:.01,attack:.06,send:1.4})
  },6800)
 }
 const sounds={
  step(k=1){
   hiss({f:r(900,1500),q:1.1,dur:.075,gain:.05*k,send:.22})
   hiss({at:.032,type:'lowpass',f:420,dur:.06,gain:.03*k,send:.15})
   ping({f:r(85,105),to:50,dur:.08,gain:.03*k,send:.1})
  },
  tap(){hiss({type:'highpass',f:3200,dur:.035,gain:.028,send:.3});ping({f:880,to:620,dur:.07,gain:.01,send:.3})},
  open(){hiss({f:1800,to:4200,q:.8,dur:.26,gain:.06,attack:.03});hiss({at:.2,f:5200,q:1.4,dur:.09,gain:.035})},
  close(){hiss({f:3600,to:1400,q:.8,dur:.22,gain:.05,attack:.02});ping({at:.18,f:180,to:120,dur:.08,gain:.03,send:.15})},
  index(n=0){
   const f=1900+(n%8)*140
   hiss({f,q:5,dur:.022,gain:.06,send:.25});ping({type:'triangle',f:f*.5,to:f*.35,dur:.05,gain:.012,send:.25})
   hiss({at:.06,f:f*1.2,q:6,dur:.018,gain:.035,send:.25})
  },
  // A drawer or rail sliding on wood, ending in a latch click.
  mech(n=0){
   hiss({type:'lowpass',f:700,to:380,q:.7,dur:.42,gain:.06,attack:.06,low:true})
   hiss({at:.38,f:2300+(n%4)*160,q:4,dur:.03,gain:.05,send:.3});ping({at:.38,f:1320,dur:.5,gain:.006,send:.5})
  },
  arrive(){bell(784,{gain:.026,dur:1.8})},
  right(){bell(1047,{gain:.026,dur:1.2});bell(1568,{at:.11,gain:.026,dur:1.6})},
  wrong(){ping({f:196,to:146,dur:.28,gain:.045,send:.2});hiss({type:'lowpass',f:500,dur:.12,gain:.035,send:.1})},
  perfect(){[523,659,784,1047].forEach((f,i)=>bell(f,{at:i*.1,gain:.022,dur:1.6+i*.2}))},
  finish(){bell(659,{gain:.026,dur:1.4});bell(988,{at:.14,gain:.02,dur:1.6})},
  stamp(){ping({f:130,to:48,dur:.2,gain:.1,attack:.002,send:.2});hiss({type:'lowpass',f:900,dur:.07,gain:.07})},
  // Air past the ears for the length of a camera flight; going up to the map or down from it sweeps lower.
  flight(sec,air){
   if(sec<.35)return
   const t=ctx.currentTime,s=ctx.createBufferSource(),fl=ctx.createBiquadFilter(),g=voice(.35),lo=air?160:280,hi=air?900:1500
   s.buffer=noise;s.loop=true;fl.type='bandpass';fl.Q.value=.7
   fl.frequency.setValueAtTime(lo,t);fl.frequency.exponentialRampToValueAtTime(hi,t+sec*.5);fl.frequency.exponentialRampToValueAtTime(lo*1.2,t+sec)
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(air?.06:.04,t+sec*.45);g.gain.exponentialRampToValueAtTime(.0001,t+sec+.25)
   s.connect(fl);fl.connect(g);s.start(t);s.stop(t+sec+.3)
   if(air)ping({f:air.up?55:82,to:air.up?82:55,dur:sec,gain:.035,attack:sec*.4,send:.3})
  },
  // The hall assembling: air rising through a filter while an open chord swells, then the core rings once.
  form(sec){
   const t=ctx.currentTime,s=ctx.createBufferSource(),fl=ctx.createBiquadFilter(),g=voice(.5)
   s.buffer=noise;s.loop=true;fl.type='lowpass';fl.Q.value=2.5
   fl.frequency.setValueAtTime(180,t);fl.frequency.exponentialRampToValueAtTime(4200,t+sec*.85)
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.045,t+sec*.8);g.gain.exponentialRampToValueAtTime(.0001,t+sec+.6)
   s.connect(fl);fl.connect(g);s.start(t);s.stop(t+sec+.7)
   for(const [f,d] of [[110,0],[164.8,.12],[220,.24],[329.6,.38]])ping({at:d*sec,f,dur:sec*(1.3-d),gain:.016,attack:sec*.45,send:.5})
   bell(440,{at:sec*.92,gain:.026,dur:2.4})
  },
  toggle(){bell(1175,{gain:.018,dur:.8})}
 }
 return {
  get on(){return on},
  // Browsers start sound only from a click or a key press, so the page calls this on the first one.
  unlock(){if(ensure(true)&&ctx.state!=='running')ctx.resume()},
  play(name,...a){if(ensure(false)&&live())sounds[name]?.(...a)},
  mute(v){away=v;apply()},
  toggle(){
   on=!on;try{localStorage.setItem(KEY,on?'nyala':'mati')}catch{}
   if(ensure(true)){ctx.resume();apply(.05);if(on)sounds.toggle()}
   return on
  }
 }
}
