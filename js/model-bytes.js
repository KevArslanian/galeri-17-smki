import {gunzipSync} from 'three/addons/libs/fflate.module.js'

// Avoid allocating an array of individual characters for every large Blender file.
export function modelBytes(data){
 if(Uint8Array.fromBase64)return Uint8Array.fromBase64(data).buffer
 const raw=atob(data),bytes=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 return bytes.buffer
}

// The single-file export embeds models. The website serves separate, cacheable Blender files.
export const mobile=matchMedia('(pointer:coarse)').matches||innerWidth<780
export async function loadModel(loader,source){
 if(!Array.isArray(source))return loader.parseAsync(modelBytes(source),'')
 const response=await fetch(source[mobile?1:0])
 if(!response.ok)throw Error('Model HTTP '+response.status)
 const bytes=new Uint8Array(await response.arrayBuffer())
 // Some hosts set Content-Encoding and let the browser decompress the model.
 return loader.parseAsync(bytes[0]===31&&bytes[1]===139?gunzipSync(bytes).buffer:bytes.buffer,'')
}
