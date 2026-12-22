// Share one clock across a room. The grain follows each part even while its
// Blender clip moves, and shared materials can keep their instanced draws.
export function pixelBuild(){
 const phase={value:1},seen=new WeakSet()
 function attach(root,timing){
  root.traverse(o=>{
   if(!o.isMesh)return
   for(const m of [o.material].flat()){
    if(!m.visible||m.isShaderMaterial||seen.has(m))continue
    seen.add(m)
    const previous=m.onBeforeCompile,key=m.customProgramCacheKey()
    m.customProgramCacheKey=()=>key+timing
    m.onBeforeCompile=function(shader,renderer){
     previous.call(this,shader,renderer)
     shader.uniforms.itemPhase=phase
     const header='uniform float itemPhase; varying vec4 itemCell;\n'
     shader.vertexShader=header+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      if(itemPhase<1.){
       #ifdef USE_INSTANCING
        mat4 part=modelMatrix*instanceMatrix;
       #else
        mat4 part=modelMatrix;
       #endif
       vec3 p=(part*vec4(transformed,1.)).xyz;
       vec3 pivot=part[3].xyz;
       float item=.5+.5*sin(dot(pivot,vec3(2.1,1.5,1.9)));
       ${timing}
       vec3 scale=vec3(length(part[0].xyz),length(part[1].xyz),length(part[2].xyz));
       itemCell=vec4(transformed*scale*density,clamp(birth,0.,.82));
      }
     `)
     shader.fragmentShader=header+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
      #include <clipping_planes_fragment>
      float ember=0.,litPart=1.;
      if(itemPhase<1.){
       vec3 q=fract(floor(itemCell.xyz)*vec3(.1031,.103,.0973));
       q+=dot(q,q.yzx+33.33);
       float salt=fract((q.x+q.y)*q.z);
       float age=itemPhase-itemCell.w-.13*(salt-.5);
       if(age<0.)discard;
       litPart=smoothstep(0.,.098,age);
       ember=smoothstep(0.,.022,age)*(1.-smoothstep(.026,.105,age))*(.38+.88*salt);
      }
     `).replace('#include <opaque_fragment>',`
      outgoingLight=outgoingLight*litPart+vec3(2.4,.72,.14)*ember;
      #include <opaque_fragment>
     `)
    }
   }
  })
 }
 return {attach,phase}
}
