import {pixelBuild} from './pixels.js'
import * as T from 'three'
import * as CSS from 'three/addons/renderers/CSS3DRenderer.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {loadModel} from '../../js/model-bytes.js'
window.loadGalleryModel=loadModel
window.GALERI_LIB=[T,CSS,GLTFLoader]

// The book replaces its paper figures when the chapter changes. Only bind new
// materials, so visiting the same chapter never stacks shader hooks.
const study=pixelBuild()
window.prepareStudy=(room,desk,props,book)=>{
 study.attach(room,`
  float density=16.;
  float birth=.095+.025*p.y+.012*p.x+.015*p.z+.038*item;
 `)
 study.attach(desk,`
  float density=42.;
  float birth=.265+.027*p.x+.033*p.z;
 `)
 study.attach(props,`
  float density=83.;
  float birth=.386+.055*p.x+.125*p.y+.081*item;
 `)
 study.attach(book,`
  float density=116.;
  float birth=.575+.069*p.x+.069*p.z+.27*p.y+.044*item;
 `)
 return study.phase
}
