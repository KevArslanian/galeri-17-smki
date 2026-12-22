import * as T from 'three'
import {reflection} from './workshop.js'
import {EffectComposer,RenderPass,EffectPass,BloomEffect,SMAAEffect,SMAAPreset,VignetteEffect,ToneMappingEffect,ToneMappingMode,DepthOfFieldEffect,BlendFunction} from 'postprocessing'
import {N8AOPostPass} from '../vendor/N8AO.js'
export function lightStudio(renderer,scene,camera){
  reflection(renderer,scene)
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFShadowMap
  renderer.shadowMap.autoUpdate=false
  scene.fog=new T.FogExp2(0xadc8d1,.014)
  scene.background=new T.Color(0xbfd7dd)
  const sky=new T.HemisphereLight(0xb1dcff,0xbc856b,.671)
  const key=new T.DirectionalLight(0xffe4c5,2.61)
  key.position.set(-6.2,9.2,4.8)
  key.castShadow=true
  key.shadow.mapSize.set(2048,2048)
  Object.assign(key.shadow.camera,{left:-7.4,right:7.4,bottom:-6.4,top:6.4,near:.3,far:24})
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.bias=-.0002
  key.shadow.normalBias=.006
  key.shadow.radius=2.0
  const rim=new T.DirectionalLight(0xa0c6fb,1.05)
  rim.position.set(4,2.7,-6)
  scene.add(key,key.target,rim,sky)
  let composer,dof,focus
  function effects(){
    composer=new EffectComposer(renderer,{frameBufferType:T.HalfFloatType})
    composer.addPass(new RenderPass(scene,camera))
    const ambient=new N8AOPostPass(scene,camera,innerWidth,innerHeight)
    Object.assign(ambient.configuration,{aoRadius:.27,distanceFalloff:1.13,intensity:2.13,color:new T.Color(0x161113),halfRes:true,gammaCorrection:false,transparencyAware:false})
    ambient.setQualityMode('Medium')
    composer.addPass(ambient)
    focus=new DepthOfFieldEffect(camera,{focusDistance:4,focusRange:1.2,bokehScale:2.3,resolutionScale:.5})
    dof=new EffectPass(camera,focus)
    dof.enabled=false
    composer.addPass(dof)
    const bloom=new BloomEffect({blendFunction:BlendFunction.ADD,mipmapBlur:true,luminanceThreshold:1.55,luminanceSmoothing:.37,intensity:.39,radius:.59})
    const tone=new ToneMappingEffect({mode:ToneMappingMode.ACES_FILMIC})
    const vignette=new VignetteEffect({offset:.34,darkness:.5})
    composer.addPass(new EffectPass(camera,bloom,tone,vignette))
    composer.addPass(new EffectPass(camera,new SMAAEffect({preset:SMAAPreset.MEDIUM})))
  }
  return {sky,key,rim,
    resize(w,h,high,post=true){
      // Reserve extra detail for printed evidence. The wide view has several full-screen lighting passes.
      const pixels=high?(post?2600000:3600000):2100000
      const density=high?Math.min(Math.max(1.28,devicePixelRatio),1.7):Math.min(1.2,devicePixelRatio)
      const ratio=Math.min(density,Math.sqrt(pixels/(w*h)))
      const width=Math.round(w*ratio),height=Math.round(h*ratio)
      if(renderer.domElement.width!==width||renderer.domElement.height!==height)renderer.setSize(width,height,false)
      if(post&&high&&!composer)effects()
      if(!high&&composer){composer.dispose();composer=null}
      renderer.toneMapping=high?T.NoToneMapping:T.ACESFilmicToneMapping
      if(post)composer?.setSize(width,height,false)
      const size=high?2048:1024
      if(key.shadow.mapSize.x!==size){
        key.shadow.mapSize.set(size,size)
        key.shadow.map?.dispose()
        key.shadow.map=null
      }
      renderer.shadowMap.needsUpdate=true
    },
    render(distance,blur,dt,dirty=true){
      if(dirty)renderer.shadowMap.needsUpdate=true
      if(composer){
        dof.enabled=blur>.01
        focus.bokehScale=blur
        focus.cocMaterial.focusDistance=distance
        focus.cocMaterial.focusRange=distance*.33
        composer.render(dt)
      }else{
        if(!renderer.autoClear)renderer.clear()
        renderer.render(scene,camera)
      }
    }
  }
}
