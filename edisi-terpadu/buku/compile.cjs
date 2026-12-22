const fs=require('node:fs'),esbuild=require('esbuild')
const out='build/hukum-siber/'
fs.mkdirSync(out+'sets',{recursive:true})
for(const file of fs.readdirSync('generated/')){
 if(file.endsWith('.js')&&!['textures.js','etchings.js'].includes(file))
  fs.copyFileSync('generated/'+file,out+'sets/'+file)
}
for(const file of ['index.html','book.js'])fs.copyFileSync('src/'+file,out+file)
fs.mkdirSync(out+'fonts',{recursive:true})
for(const file of fs.readdirSync('src/fonts')){
 if(file.endsWith('.txt'))fs.copyFileSync('src/fonts/'+file,out+'fonts/'+file)
}
// Embed the typefaces so that local file URLs work without a server.
fs.mkdirSync(out+'renders',{recursive:true})
for(const file of fs.readdirSync('renders/')){
 if(file.endsWith('.webp')&&(!fs.existsSync(out+'renders/'+file)||fs.statSync('renders/'+file).mtimeMs>fs.statSync(out+'renders/'+file).mtimeMs))fs.copyFileSync('renders/'+file,out+'renders/'+file)
}
const style=fs.readFileSync('src/style.css','utf8').replace(/url\((fonts\/[^)]+\.woff2)\)/g,
 (_,path)=>'url(data:font/woff2;base64,'+fs.readFileSync('src/'+path).toString('base64')+')')
fs.writeFileSync(out+'style.css',style)
for(const file of ['n8ao-LICENSE','postprocessing-LICENSE.md'])fs.copyFileSync('vendor/'+file,out+'fonts/'+file)
esbuild.buildSync({loader:{'.geojson':'json'},entryPoints:[process.env.PROBE?'qa/test.js':'src/main.js'],bundle:true,format:'iife',target:'es2020',minify:true,outfile:out+'app.js',alias:{postprocessing:'./vendor/postprocessing.js'}})
