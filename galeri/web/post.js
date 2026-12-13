// Render chain for the Atrium. Three tiers because the brief asks for 60 fps on desktop and 30 fps on phones:
// high  = ambient occlusion, depth of field while inspecting, bloom, tone mapping, vignette, SMAA
// mid   = lighter ambient occlusion, bloom, tone mapping, vignette, SMAA
// low   = no composer; the caller renders the scene directly with the renderer's own tone mapping
import * as T from 'three'
import {EffectComposer,RenderPass,EffectPass,BloomEffect,SMAAEffect,SMAAPreset,VignetteEffect,ToneMappingEffect,ToneMappingMode,DepthOfFieldEffect,BlendFunction} from 'postprocessing'
import {N8AOPostPass} from '../../vendor/n8ao/N8AO.js'

export const TIERS=['low','mid','high']

export function createPost(renderer,scene,cam,tier){
 if(tier==='low')return null
 const high=tier==='high'
 const composer=new EffectComposer(renderer,{frameBufferType:T.HalfFloatType,multisampling:0})
 composer.addPass(new RenderPass(scene,cam))

 // Soft contact darkening where a tool meets its desk or the wall meets the floor. The hall has no shadow maps.
 const ao=new N8AOPostPass(scene,cam,innerWidth,innerHeight)
 const c=ao.configuration
 c.aoRadius=.62;c.distanceFalloff=1.15;c.intensity=2.1;c.color=new T.Color(0x120a06)
 // Half resolution with depth-aware upsampling: at 1512 by 945 the frames differ from full resolution by under one
 // level in 255 on average, and the pass costs about half.
 c.halfRes=true;c.gammaCorrection=false
 // Dust, light beams and glass would otherwise be drawn twice more per frame just to mask AO behind them.
 // Turning that off changed the measured frame by under one level in 255.
 c.transparencyAware=false
 ao.setQualityMode(high?'Medium':'Performance')
 composer.addPass(ao)
 // The AO depth pass re-renders the scene with an override material, which would also redraw the mirrored floor.
 // Skipping the mirror there removes a whole extra reflection render per frame.
 scene.traverse(o=>{
  if(!o.isReflector||o.__fxPatched)return
  const draw=o.onBeforeRender;o.__fxPatched=true
  o.onBeforeRender=function(r,sc,cm,...rest){if(sc.overrideMaterial)return;draw.call(this,r,sc,cm,...rest)}
 })

 const dof=high?new DepthOfFieldEffect(cam,{focusDistance:3.6,focusRange:2.4,bokehScale:0,resolutionScale:.5}):null
 const dofPass=dof&&new EffectPass(cam,dof)
 if(dofPass){dofPass.enabled=false;composer.addPass(dofPass)}

 // Only the tungsten lamp and the lit rails should glow, so the threshold sits above the sunlit walls.
 const bloom=new BloomEffect({blendFunction:BlendFunction.ADD,mipmapBlur:true,luminanceThreshold:1.6,luminanceSmoothing:.3,intensity:.5,radius:.72})
 const tone=new ToneMappingEffect({mode:ToneMappingMode.ACES_FILMIC})
 const vignette=new VignetteEffect({offset:.34,darkness:.42})
 composer.addPass(new EffectPass(cam,bloom,tone,vignette))
 composer.addPass(new EffectPass(cam,new SMAAEffect({preset:SMAAPreset.MEDIUM})))

 let blur=0
 return {
  tier,composer,
  render(dt){composer.render(dt)},
  // One frame with depth of field on, so its shaders compile behind the loading screen too.
  warm(){if(dofPass)dofPass.enabled=true;composer.render(0);if(dofPass)dofPass.enabled=false},
  setSize(w,h){composer.setSize(w,h,false)},
  // Depth of field fades in only while a desk is being inspected, and its focus follows the object.
  focus(on,distance,dt){
   if(!dof)return
   blur+=(((on?1:0)-blur)*(1-Math.exp(-dt*6)))
   const live=blur>.02
   if(dofPass.enabled!==live)dofPass.enabled=live
   if(live){dof.bokehScale=1.7*blur;dof.cocMaterial.focusDistance=distance;dof.cocMaterial.focusRange=Math.max(1.5,distance*.55)}
  },
  dispose(){composer.dispose()}
 }
}
