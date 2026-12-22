import {choice,marks,read,keyFor} from './pages.js'
export function frameName(p,step){
 if(!p.n)return (p.no?'sampul':'denah')+(innerWidth/innerHeight<.88?'-tegak':'')
 const base=p.no+'-'+step
 if(p.k!==2||step)return base
 if(p.i>2)return base+'-'+marks(p).map(Number).join('')
 const checked=choice(p)
 return base+'-'+(checked?'v'+checked:read(keyFor(p,'sementara'))||'0')
}
