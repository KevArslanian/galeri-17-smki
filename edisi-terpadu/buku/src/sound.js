let context
export async function enable(){
  if(!window.AudioContext)return
  context??=new AudioContext()
  if(context.state==='suspended')await context.resume().catch(()=>{})
}
export function actionSound({n,k,i},trial,step){
  if(k===2||trial.records)return 'card'
  if(n===1&&i===4)return step>=2?'print':'control'
  if(n===1&&i===3)return step===1?'till':step>=2?'print':'control'
  if(n===2&&i===0)return step===1?'tape':'dial'
  if(n===6&&i===1||n===8&&i===0)return 'shelf'
  if(n===4&&i===2||n===8&&i===3)return 'print'
  if(n===3||n===7||n===1)return 'card'
  return 'control'
}
export function effect(kind){
  if(!context||context.state!=='running')return
  const rate=context.sampleRate
  const now=context.currentTime
  function impulse(freq,start,duration,gain,q=1.1){
    const buffer=context.createBuffer(1,Math.ceil(rate*duration),rate)
    const data=buffer.getChannelData(0)
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
    const source=context.createBufferSource()
    source.buffer=buffer
    const filter=context.createBiquadFilter(),env=context.createGain()
    filter.type='bandpass'
    filter.Q.value=q
    filter.frequency.setValueAtTime(freq,now+start)
    filter.frequency.exponentialRampToValueAtTime(freq*.46,now+start+duration)
    env.gain.setValueAtTime(.0001,now+start)
    env.gain.exponentialRampToValueAtTime(gain,now+start+Math.min(.08,duration*.13))
    env.gain.exponentialRampToValueAtTime(.0001,now+start+duration)
    source.connect(filter).connect(env).connect(context.destination)
    source.start(now+start)
  }
  function tone(freq,start,duration,gain,end=freq){
    const voice=context.createOscillator(),env=context.createGain()
    const at=now+start
    voice.frequency.setValueAtTime(freq,at)
    voice.frequency.exponentialRampToValueAtTime(end,at+duration)
    env.gain.setValueAtTime(0,at)
    env.gain.linearRampToValueAtTime(gain,at+.004)
    env.gain.exponentialRampToValueAtTime(.0001,at+duration)
    voice.connect(env).connect(context.destination)
    voice.start(at);voice.stop(at+duration)
  }
  if(kind==='foot'){
    impulse(154,0,.116,.108,.68)
    impulse(990,.012,.088,.031,1.67)
  }else if(kind==='slat'){
    impulse(791,0,.095,.039,1.26)
    tone(307,0,.071,.009,269)
  }else if(kind==='turnstile'){
    impulse(1384,0,.07,.086,1.44)
    impulse(337,.018,.07,.053)
  }else if(kind==='tram'){
    for(const t of [0,.235]){
      impulse(925,t,.065,.061)
      tone(742,t,.985,.034)
      tone(1493,t,.523,.018)
      tone(2088,t,.33,.006)
    }
    impulse(254,.09,.711,.109,.69)
  }else if(kind==='card'){
    impulse(3844,.023,.229,.092);impulse(1298,.169,.377,.072);impulse(513,.341,.11,.082)
  }else if(kind==='print'){
    impulse(477,.006,.169,.14)
    tone(378,.045,.531,.014,560)
    for(let j=0;j<10;j++)impulse(1726+j*52,.045*j+.067,.058,.052)
    impulse(297,.53,.156,.156)
  }else if(kind==='till'){
    impulse(233,0,.27,.223);impulse(693,.077,.429,.116)
    tone(1530,.176,.495,.03);tone(1831,.176,.359,.009)
    impulse(189,.578,.165,.19)
  }else if(kind==='tape'){
    impulse(673,0,.086,.141);impulse(2371,.05,.669,.036)
    tone(478,.062,.68,.013,122)
    impulse(384,.609,.168,.12)
  }else if(kind==='dial'){
    for(let j=0;j<3;j++){
      tone(770+j*43,j*.092,.089,.017)
      tone(1336,j*.092,.089,.009)
    }
    impulse(516,.49,.196,.081)
  }else if(kind==='shelf'){
    impulse(644,0,.2,.145);impulse(1118,.087,.69,.103,.86)
    impulse(488,.72,.312,.148);impulse(189,.938,.191,.231)
  }else if(kind==='leaf'){
    impulse(4100,.018,.319,.059);impulse(2389,.197,.346,.125);impulse(380,.418,.145,.19)
  }else if(kind==='cover'){
    impulse(687,.02,.41,.123);impulse(1187,.22,.38,.042);impulse(157,.77,.43,.37,.83)
  }else if(kind==='seal'){
    impulse(196,.002,.2,.35);impulse(730,.006,.16,.19);impulse(1101,.17,.055,.071)
  }else{
    impulse(1152,0,.15,.097);impulse(2436,.063,.16,.038);impulse(561,.21,.267,.086)
  }
}
