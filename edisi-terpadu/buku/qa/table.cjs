const fs=require('fs'),esbuild=require('esbuild')
const {chromium}=require('playwright')
const source=`
import * as T from 'three'
import {surfaces,fetchSet,reflection} from './src/workshop.js'
import {bind} from './src/binder.js'
async function table(){
 const [mats]=await Promise.all([surfaces(),fetchSet('binding')])
 const scene=new T.Scene()
 const renderer=new T.WebGLRenderer({canvas:document.getElementById('world'),antialias:true})
 renderer.setSize(innerWidth,innerHeight,false)
 renderer.setClearColor(0x142324,1)
 const environment=reflection(renderer,scene)
 const binding=bind(mats,renderer,scene.environment)
 binding.layout()
 renderer.clear()
 binding.draw()
 window.picture=renderer.domElement.toDataURL('image/webp',.914).split(',')[1]
}
table()`
const js=esbuild.buildSync({stdin:{contents:source,resolveDir:process.cwd()},bundle:true,format:'iife',minify:true,write:false}).outputFiles[0].contents
;(async()=>{
 const b=await chromium.launch({channel:'chrome'})
 try{
 const p=await b.newPage({viewport:{width:1800,height:1125}})
 p.on('pageerror',e=>console.log(e.message))
 await p.route('**/app.js',r=>r.fulfill({contentType:'application/javascript',body:Buffer.from(js)}))
 await p.goto('http://127.0.0.1:8858/hukum-siber/')
 await p.waitForFunction(()=>window.picture)
 fs.writeFileSync('renders/meja.webp',Buffer.from(await p.evaluate(()=>window.picture),'base64'))
 console.log(await p.locator('#spread').boundingBox())
 }finally{await b.close()}
})()
