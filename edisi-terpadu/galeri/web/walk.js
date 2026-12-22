(()=>{var Ns=document.querySelector(".entry"),Wm=Ns.querySelector(".entry-track");function Bc(i,e){let t=Math.floor(100*i),n=document.getElementById("load-text");n.textContent!==e&&(n.textContent=e),Wm.setAttribute("aria-valuenow",t),document.getElementById("load-value").textContent=t+"%",document.getElementById("fill").style.transform="scaleX("+i+")"}function Lf(i,e){if(!(Ns.hidden||Ns.dataset.leaving)){Ns.dataset.leaving="1";for(let t of Ns.querySelectorAll("button"))t.hidden=!0;setTimeout(()=>{Ns.hidden=!0,Ns.replaceChildren(),e()},i?0:1640)}}var wd=0,bu=1,Td=2;var Ka=1,Ad=2,kr=3,yi=0,Jt=1,bn=2,$s=0,gs=1,mn=2,wu=3,Tu=4,Ed=5;var Js=100,Rd=101,Cd=102,Id=103,Pd=104,Ld=200,Nd=201,Ud=202,Dd=203,Au=204,Eu=205,Od=206,Fd=207,Bd=208,zd=209,kd=210,Vd=211,Hd=212,Gd=213,Wd=214,Jo=0,jo=1,Qo=2,br=3,el=4,tl=5,nl=6,il=7,Cl=0,Xd=1,qd=2,Mi=0,Ru=1,Cu=2,Iu=3,$a=4,Pu=5,Lu=6,Nu=7,fu="attached",Yd="detached",Uu=300,js=301,Vr=302,Il=303,Pl=304,ti=1e3,kn=1001,wr=1002,bt=1003,Ll=1004;var Qs=1005;var wt=1006,Hr=1007;var qn=1008;var wn=1009,Du=1010,Ou=1011,Gr=1012,Nl=1013,oi=1014,Pn=1015,Ln=1016,Ul=1017,Dl=1018,er=1020,Fu=35902,Bu=35899,zu=1021,ku=1022,Yn=1023,Bi=1026,Zi=1027,Ol=1028,Fl=1029,_s=1030,Bl=1031;var zl=1033,Ja=33776,ja=33777,Qa=33778,eo=33779,kl=35840,Vl=35841,Hl=35842,Gl=35843,Wl=36196,Xl=37492,ql=37496,Yl=37488,Zl=37489,to=37490,Kl=37491,$l=37808,Jl=37809,jl=37810,Ql=37811,ec=37812,tc=37813,nc=37814,ic=37815,sc=37816,rc=37817,ac=37818,oc=37819,lc=37820,cc=37821,uc=36492,hc=36494,fc=36495,dc=36283,pc=36284,no=36285,mc=36286,Zd=2200,Kd=2201,$d=2202,Vs=2300,Hs=2301,Ko=2302,du=2303,Bs=2400,zs=2401,ya=2402,gc=2500,Jd=2501,Vu=0,io=1,Wr=2,jd=3200;var so=0,Qd=1,Ki="",yt="srgb",hn="srgb-linear",Ma="linear",ot="srgb";var $o=7680;var ep=519,tp=512,np=513,ip=514,Hu=515,sp=516,rp=517,Gu=518,Wu=519,Xu=35044,qu=35048;var Yu="300 es",Vn=2e3,Tr=2001;function Xm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ap(){let i=Ar("canvas");return i.style.display="block",i}var Nf={},Er=null;function Sa(...i){let e="THREE."+i.shift();Er?Er("log",e,...i):console.log(e,...i)}function op(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ae(...i){i=op(i);let e="THREE."+i.shift();if(Er)Er("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function De(...i){i=op(i);let e="THREE."+i.shift();if(Er)Er("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ks(...i){let e=i.join(" ");e in Nf||(Nf[e]=!0,Ae(...i))}function lp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var cp={[Jo]:Jo,[Qo]:nl,[el]:el,[br]:tl,[jo]:jo,[nl]:Qo,[il]:il,[tl]:br},ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uf=1234567,ga=Math.PI/180,Gs=180/Math.PI;function Si(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function qe(i,e,t){return Math.max(e,Math.min(t,i))}function Zu(i,e){return(i%e+e)%e}function Ym(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Zm(i,e,t){return i!==e?(t-i)/(e-i):0}function _a(i,e,t){return(1-t)*i+t*e}function Km(i,e,t,n){return _a(i,e,1-Math.exp(-t*n))}function $m(i,e=1){return e-Math.abs(Zu(i,e*2)-e)}function Jm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function eg(i,e){return i+Math.random()*(e-i)}function tg(i){return i*(.5-Math.random())}function ng(i){i!==void 0&&(Uf=i);let e=Uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ig(i){return i*ga}function sg(i){return i*Gs}function rg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ag(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ku(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function og(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),d=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*u,o*c);break;default:Ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _c(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $u(i,e){if(e.constructor===Float32Array)return i;let t=_c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ju(i,e){if(e.constructor===Float32Array)return i;let t=_c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ge={DEG2RAD:ga,RAD2DEG:Gs,generateUUID:Si,clamp:qe,euclideanModulo:Zu,mapLinear:Ym,inverseLerp:Zm,lerp:_a,damp:Km,pingpong:$m,smoothstep:Jm,smootherstep:jm,randInt:Qm,randFloat:eg,randFloatSpread:tg,seededRandom:ng,degToRad:ig,radToDeg:sg,isPowerOfTwo:rg,ceilPowerOfTwo:ag,floorPowerOfTwo:Ku,setQuaternionFromProperEuler:og,normalize:Ju,denormalize:$u},ih=class ih{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ih.prototype.isVector2=!0;var ve=ih,It=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(h!==x||l!==f||c!==d||u!==g){let p=l*f+c*d+u*g+h*x;p<0&&(f=-f,d=-d,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){let S=Math.acos(p),T=Math.sin(S);m=Math.sin(m*S)/T,o=Math.sin(o*S)/T,l=l*m+f*o,c=c*m+d*o,u=u*m+g*o,h=h*m+x*o}else{l=l*m+f*o,c=c*m+d*o,u=u*m+g*o,h=h*m+x*o;let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-o*d,e[t+2]=c*g+u*d+o*f-l*h,e[t+3]=u*g-o*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},sh=class sh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Df.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zc.copy(this).projectOnVector(e),this.sub(zc)}reflect(e){return this.sub(zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sh.prototype.isVector3=!0;var L=sh,zc=new L,Df=new It,rh=class rh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],S=s[1],T=s[4],M=s[7],A=s[2],w=s[5],_=s[8];return r[0]=a*x+o*S+l*A,r[3]=a*p+o*T+l*w,r[6]=a*m+o*M+l*_,r[1]=c*x+u*S+h*A,r[4]=c*p+u*T+h*w,r[7]=c*m+u*M+h*_,r[2]=f*x+d*S+g*A,r[5]=f*p+d*T+g*w,r[8]=f*m+d*M+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,d=c*r-a*l,g=t*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kc.makeScale(e,t)),this}rotate(e){return ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kc.makeRotation(-e)),this}translate(e,t){return ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};rh.prototype.isMatrix3=!0;var Fe=rh,kc=new Fe,Of=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ff=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lg(){let i={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=Sr(s.r),s.g=Sr(s.g),s.b=Sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?Ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hn]:{primaries:e,whitePoint:n,transfer:Ma,toXYZ:Of,fromXYZ:Ff,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Of,fromXYZ:Ff,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}var Xe=lg();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=Ar("canvas")),lr.width=e.width,lr.height=e.height;let s=lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cg=0,Ws=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vc(s[a].image)):r.push(Vc(s[a]))}else r=Vc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var ug=0,Hc=new L,Nt=class i extends ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=kn,s=kn,r=wt,a=qn,o=Yn,l=wn,c=i.DEFAULT_ANISOTROPY,u=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=Si(),this.name="",this.source=new Ws(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hc).x}get height(){return this.source.getSize(Hc).y}get depth(){return this.source.getSize(Hc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ae(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ae(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ti:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case wr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ti:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case wr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Uu;Nt.DEFAULT_ANISOTROPY=1;var ah=class ah{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(d+1)/2,A=(m+1)/2,w=(u+f)/4,_=(h+x)/4,v=(g+p)/4;return T>M&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=_/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=v/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=v/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(h-x)/S,this.z=(f-u)/S,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ah.prototype.isVector4=!0;var tt=ah,rl=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Nt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ws(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ba=class extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Rl=class Rl{constructor(e,t,n,s,r,a,o,l,c,u,h,f,d,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,d,g,x,p)}set(e,t,n,s,r,a,o,l,c,u,h,f,d,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/cr.setFromMatrixColumn(e,0).length(),r=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,d=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f+x*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=d*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f-x*o,t[4]=-a*h,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,d=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=a*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hg,e,fg)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),rs.crossVectors(n,An),rs.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),rs.crossVectors(n,An)),rs.normalize(),wo.crossVectors(An,rs),s[0]=rs.x,s[4]=wo.x,s[8]=An.x,s[1]=rs.y,s[5]=wo.y,s[9]=An.y,s[2]=rs.z,s[6]=wo.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],S=n[3],T=n[7],M=n[11],A=n[15],w=s[0],_=s[4],v=s[8],U=s[12],R=s[1],P=s[5],O=s[9],G=s[13],I=s[2],D=s[6],B=s[10],z=s[14],ee=s[3],k=s[7],q=s[11],Q=s[15];return r[0]=a*w+o*R+l*I+c*ee,r[4]=a*_+o*P+l*D+c*k,r[8]=a*v+o*O+l*B+c*q,r[12]=a*U+o*G+l*z+c*Q,r[1]=u*w+h*R+f*I+d*ee,r[5]=u*_+h*P+f*D+d*k,r[9]=u*v+h*O+f*B+d*q,r[13]=u*U+h*G+f*z+d*Q,r[2]=g*w+x*R+p*I+m*ee,r[6]=g*_+x*P+p*D+m*k,r[10]=g*v+x*O+p*B+m*q,r[14]=g*U+x*G+p*z+m*Q,r[3]=S*w+T*R+M*I+A*ee,r[7]=S*_+T*P+M*D+A*k,r[11]=S*v+T*O+M*B+A*q,r[15]=S*U+T*G+M*z+A*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15],S=l*d-c*f,T=o*d-c*h,M=o*f-l*h,A=a*d-c*u,w=a*f-l*u,_=a*h-o*u;return t*(x*S-p*T+m*M)-n*(g*S-p*A+m*w)+s*(g*T-x*A+m*_)-r*(g*M-x*w+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],S=t*o-n*a,T=t*l-s*a,M=t*c-r*a,A=n*l-s*o,w=n*c-r*o,_=s*c-r*l,v=u*x-h*g,U=u*p-f*g,R=u*m-d*g,P=h*p-f*x,O=h*m-d*x,G=f*m-d*p,I=S*G-T*O+M*P+A*R-w*U+_*v;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return e[0]=(o*G-l*O+c*P)*D,e[1]=(s*O-n*G-r*P)*D,e[2]=(x*_-p*w+m*A)*D,e[3]=(f*w-h*_-d*A)*D,e[4]=(l*R-a*G-c*U)*D,e[5]=(t*G-s*R+r*U)*D,e[6]=(p*M-g*_-m*T)*D,e[7]=(u*_-f*M+d*T)*D,e[8]=(a*O-o*R+c*v)*D,e[9]=(n*R-t*O-r*v)*D,e[10]=(g*w-x*M+m*S)*D,e[11]=(h*M-u*w-d*S)*D,e[12]=(o*U-a*P-l*v)*D,e[13]=(t*P-n*U+s*v)*D,e[14]=(x*T-g*A-p*S)*D,e[15]=(u*A-h*T+f*S)*D,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,d=r*u,g=r*h,x=a*u,p=a*h,m=o*h,S=l*c,T=l*u,M=l*h,A=n.x,w=n.y,_=n.z;return s[0]=(1-(x+m))*A,s[1]=(d+M)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(f+m))*w,s[6]=(p+S)*w,s[7]=0,s[8]=(g+T)*_,s[9]=(p-S)*_,s[10]=(1-(f+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),l=cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);let c=1/a,u=1/o,h=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,t.setFromRotationMatrix(jn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Vn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===Vn)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Tr)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Vn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===Vn)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Tr)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Rl.prototype.isMatrix4=!0;var Le=Rl,cr=new L,jn=new Le,hg=new L(0,0,0),fg=new L(1,1,1),rs=new L,wo=new L,An=new L,Bf=new Le,zf=new It,Hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zf.setFromEuler(this),this.setFromQuaternion(zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dg=0,kf=new L,ur=new It,Pi=new Le,To=new L,oa=new L,pg=new L,mg=new It,Vf=new L(1,0,0),Hf=new L(0,1,0),Gf=new L(0,0,1),Wf={type:"added"},gg={type:"removed"},hr={type:"childadded",child:null},Gc={type:"childremoved",child:null},ft=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Hn,n=new It,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new Fe}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(Vf,e)}rotateY(e){return this.rotateOnAxis(Hf,e)}rotateZ(e){return this.rotateOnAxis(Gf,e)}translateOnAxis(e,t){return kf.copy(e).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vf,e)}translateY(e){return this.translateOnAxis(Hf,e)}translateZ(e){return this.translateOnAxis(Gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?To.copy(e):To.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(oa,To,this.up):Pi.lookAt(To,oa,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),ur.setFromRotationMatrix(Pi),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(De("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wf),hr.child=e,this.dispatchEvent(hr),hr.child=null):De("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gg),Gc.child=e,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wf),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,e,pg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,mg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ft.DEFAULT_UP=new L(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qt=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},_g={type:"move"},Cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function Wc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Xe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Xe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Xe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Xe.workingColorSpace){if(e=Zu(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Wc(a,r,e+1/3),this.g=Wc(a,r,e),this.b=Wc(a,r,e-1/3)}return Xe.colorSpaceToWorking(this,s),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&Ae("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ae("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ae("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=up[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ae("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return Xe.workingToColorSpace(nn.copy(this),e),Math.round(qe(nn.r*255,0,255))*65536+Math.round(qe(nn.g*255,0,255))*256+Math.round(qe(nn.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Xe.workingColorSpace){Xe.workingToColorSpace(nn.copy(this),t);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Xe.workingColorSpace){return Xe.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=yt){Xe.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,s=nn.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(Ao);let n=_a(as.h,Ao.h,t),s=_a(as.s,Ao.s,t),r=_a(as.l,Ao.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new ye;ye.NAMES=up;var wa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ii=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new L,Li=new L,Xc=new L,Ni=new L,fr=new L,dr=new L,Xf=new L,qc=new L,Yc=new L,Zc=new L,Kc=new tt,$c=new tt,Jc=new tt,hs=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qn.subVectors(s,t),Li.subVectors(n,t),Xc.subVectors(e,t);let a=Qn.dot(Qn),o=Qn.dot(Li),l=Qn.dot(Xc),c=Li.dot(Li),u=Li.dot(Xc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Kc.setScalar(0),$c.setScalar(0),Jc.setScalar(0),Kc.fromBufferAttribute(e,t),$c.fromBufferAttribute(e,n),Jc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Kc,r.x),a.addScaledVector($c,r.y),a.addScaledVector(Jc,r.z),a}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),Li.subVectors(e,t),Qn.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),Qn.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;fr.subVectors(s,n),dr.subVectors(r,n),qc.subVectors(e,n);let l=fr.dot(qc),c=dr.dot(qc);if(l<=0&&c<=0)return t.copy(n);Yc.subVectors(e,s);let u=fr.dot(Yc),h=dr.dot(Yc);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(fr,a);Zc.subVectors(e,r);let d=fr.dot(Zc),g=dr.dot(Zc);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(dr,o);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return Xf.subVectors(r,s),o=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(Xf,o);let m=1/(p+x+f);return a=x*m,o=f*m,t.copy(n).addScaledVector(fr,a).addScaledVector(dr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(la),Ro.subVectors(this.max,la),pr.subVectors(e.a,la),mr.subVectors(e.b,la),gr.subVectors(e.c,la),os.subVectors(mr,pr),ls.subVectors(gr,mr),Us.subVectors(pr,gr);let t=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Us.z,Us.y,os.z,0,-os.x,ls.z,0,-ls.x,Us.z,0,-Us.x,-os.y,os.x,0,-ls.y,ls.x,0,-Us.y,Us.x,0];return!jc(t,pr,mr,gr,Ro)||(t=[1,0,0,0,1,0,0,0,1],!jc(t,pr,mr,gr,Ro))?!1:(Co.crossVectors(os,ls),t=[Co.x,Co.y,Co.z],jc(t,pr,mr,gr,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new L,new L,new L,new L,new L,new L,new L,new L],ei=new L,Eo=new Cn,pr=new L,mr=new L,gr=new L,os=new L,ls=new L,Us=new L,la=new L,Ro=new L,Co=new L,Ds=new L;function jc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ds.fromArray(i,r);let o=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),u=n.dot(Ds);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Lt=new L,Io=new ve,xg=0,Ft=class extends ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xu,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?_c(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix3(e),this.setXY(t,Io.x,Io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$u(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ju(e,this.array)}};var Ta=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Aa=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},vg=new Cn,ca=new L,Qc=new L,Mn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):vg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ca.subVectors(e,this.center);let t=ca.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ca,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ca.copy(e.center).add(Qc)),this.expandByPoint(ca.copy(e.center).sub(Qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yg=0,zn=new Le,eu=new ft,_r=new L,En=new Cn,ua=new Cn,Xt=new L,_t=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xm(e)?Aa:Ta)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return eu.lookAt(e),eu.updateMatrix(),this.applyMatrix4(eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ua.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(En.min,ua.min),En.expandByPoint(Xt),Xt.addVectors(En.max,ua.max),En.expandByPoint(Xt)):(En.expandByPoint(ua.min),En.expandByPoint(ua.max))}En.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Xt.fromBufferAttribute(o,c),l&&(_r.fromBufferAttribute(e,c),Xt.add(_r)),s=Math.max(s,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new L,l[U]=new L;let u=new L,h=new L,f=new L,d=new ve,g=new ve,x=new ve,p=new L,m=new L;function S(U,R,P){c[U]=c[R]=c[P]=1,u.fromBufferAttribute(n,U),h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,P),d.fromBufferAttribute(r,U),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,P),h.sub(u),f.sub(u),g.sub(d),x.sub(d);let O=1/(g.x*x.y-x.x*g.y);isFinite(O)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(O),m.copy(f).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(O),o[U].add(p),o[R].add(p),o[P].add(p),l[U].add(m),l[R].add(m),l[P].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let U=0,R=T.length;U<R;++U){let P=T[U],O=P.start,G=P.count;for(let I=O,D=O+G;I<D;I+=3)S(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let M=new L,A=new L,w=new L,_=new L;function v(U){w.fromBufferAttribute(s,U),_.copy(w);let R=o[U];M.copy(R),M.sub(w.multiplyScalar(w.dot(R))).normalize(),A.crossVectors(_,R);let O=A.dot(l[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,O)}for(let U=0,R=n.count;U<R;++U)c[U]&&v(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new Ft(f,u,h)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xu,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Si()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var un=new L,Pr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?_c(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$u(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ju(e,this.data.array)}},tu=new L,Mg=new L,Sg=new Fe,Rn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=tu.subVectors(n,t).cross(Mg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(tu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sg.getNormalMatrix(e),s=this.coplanarPoint(tu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bg=0,dn=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=gs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Au,this.blendDst=Eu,this.blendEquation=Js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$o,this.stencilZFail=$o,this.stencilZPass=$o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ae(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ae(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Di=new L,nu=new L,Po=new L,Lo=new L,fs=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nu.copy(e).add(t).multiplyScalar(.5),Po.copy(t).sub(e).normalize(),Lo.copy(this.origin).sub(nu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Po),o=Lo.dot(this.direction),l=-Lo.dot(Po),c=Lo.lengthSq(),u=Math.abs(1-a*a),h,f,d,g;if(u>0)if(h=a*l-o,f=a*o-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(nu).addScaledVector(Po,f),d}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,x=t.y-a.y,p=t.z-a.z,m=n.x-a.x,S=n.y-a.y,T=n.z-a.z,M=Math.abs(l),A=Math.abs(c),w=Math.abs(u),_,v,U,R,P,O,G,I,D,B,z,ee;if(M>=A&&M>=w?(U=l,O=h,D=g,ee=m,l>=0?(_=c,v=u,R=f,P=d,G=x,I=p,B=S,z=T):(_=u,v=c,R=d,P=f,G=p,I=x,B=T,z=S)):A>=w?(U=c,O=f,D=x,ee=S,c>=0?(_=u,v=l,R=d,P=h,G=p,I=g,B=T,z=m):(_=l,v=u,R=h,P=d,G=g,I=p,B=m,z=T)):(U=u,O=d,D=p,ee=T,u>=0?(_=l,v=c,R=h,P=f,G=g,I=x,B=m,z=S):(_=c,v=l,R=f,P=h,G=x,I=g,B=S,z=m)),U===0)return null;let k=_/U,q=v/U,Q=1/U,fe=R-k*O,Re=P-q*O,Z=G-k*D,se=I-q*D,xe=B-k*ee,Ee=z-q*ee,pe=xe*se-Ee*Z,Oe=fe*Ee-Re*xe,Et=Z*Re-se*fe;if(s){if(pe<0||Oe<0||Et<0)return null}else if((pe<0||Oe<0||Et<0)&&(pe>0||Oe>0||Et>0))return null;let Ne=pe+Oe+Et;if(Ne===0)return null;let it=Q*(pe*O+Oe*D+Et*ee);return(Ne>0?it<0:it>0)?null:this.at(it/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yf=new Le,Os=new fs,No=new Mn,Zf=new L,Uo=new L,Do=new L,Oo=new L,iu=new L,Fo=new L,Kf=new L,Bo=new L,Ke=class extends ft{constructor(e=new _t,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(iu.fromBufferAttribute(h,e),a?Fo.addScaledVector(iu,u):Fo.addScaledVector(iu.sub(t),u))}t.add(Fo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),Os.copy(e.ray).recast(e.near),!(No.containsPoint(Os.origin)===!1&&(Os.intersectSphere(No,Zf)===null||Os.origin.distanceToSquared(Zf)>(e.far-e.near)**2))&&(Yf.copy(r).invert(),Os.copy(e.ray).applyMatrix4(Yf),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Os)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],S=Math.max(p.start,d.start),T=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=S,A=T;M<A;M+=3){let w=o.getX(M),_=o.getX(M+1),v=o.getX(M+2);s=zo(this,m,e,n,c,u,h,w,_,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let S=o.getX(p),T=o.getX(p+1),M=o.getX(p+2);s=zo(this,a,e,n,c,u,h,S,T,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=a[p.materialIndex],S=Math.max(p.start,d.start),T=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=S,A=T;M<A;M+=3){let w=M,_=M+1,v=M+2;s=zo(this,m,e,n,c,u,h,w,_,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let S=p,T=p+1,M=p+2;s=zo(this,a,e,n,c,u,h,S,T,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function wg(i,e,t,n,s,r,a,o){let l;if(e.side===Jt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===yi,o),l===null)return null;Bo.copy(o),Bo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Bo);return c<t.near||c>t.far?null:{distance:c,point:Bo.clone(),object:i}}function zo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Uo),i.getVertexPosition(l,Do),i.getVertexPosition(c,Oo);let u=wg(i,e,t,n,Uo,Do,Oo,Kf);if(u){let h=new L;hs.getBarycoord(Kf,Uo,Do,Oo,h),s&&(u.uv=hs.getInterpolatedAttribute(s,o,l,c,h,new ve)),r&&(u.uv1=hs.getInterpolatedAttribute(r,o,l,c,h,new ve)),a&&(u.normal=hs.getInterpolatedAttribute(a,o,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new L,materialIndex:0};hs.getNormal(Uo,Do,Oo,f.normal),u.face=f,u.barycoord=h}return u}var ha=new tt,$f=new tt,Jf=new tt,Tg=new tt,jf=new Le,ko=new L,su=new Mn,Qf=new Le,ru=new fs,Ea=class extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fu,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Cn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ko),this.boundingBox.expandByPoint(ko)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ko),this.boundingSphere.expandByPoint(ko)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),su.copy(this.boundingSphere),su.applyMatrix4(s),e.ray.intersectsSphere(su)!==!1&&(Qf.copy(s).invert(),ru.copy(e.ray).applyMatrix4(Qf),!(this.boundingBox!==null&&ru.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ru)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ae("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;$f.fromBufferAttribute(s.attributes.skinIndex,e),Jf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ha.copy(t),t.set(0,0,0,0)):(ha.set(t.x,t.y,t.z,1),t.set(0,0,0)),ha.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Jf.getComponent(r);if(a!==0){let o=$f.getComponent(r);jf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Tg.copy(ha).applyMatrix4(jf),a)}}return t.isVector4&&(t.w=ha.w),t.applyMatrix4(this.bindMatrixInverse)}},Lr=class extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},Nr=class extends Nt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=bt,u=bt,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ed=new Le,Ag=new Le,Ra=class i{constructor(e=[],t=[]){this.uuid=Si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ae("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Le;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Ag;ed.multiplyMatrices(o,t[r]),ed.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Nr(t,e,e,Yn,Pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ae("Skeleton: No bone found with UUID:",r),a=new Lr),this.bones.push(a),this.boneInverses.push(new Le().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},si=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xr=new Le,td=new Le,Vo=[],nd=new Cn,Eg=new Le,fa=new Ke,da=new Mn,Gn=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Eg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),nd.copy(e.boundingBox).applyMatrix4(xr),this.boundingBox.union(nd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xr),da.copy(e.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(n),e.ray.intersectsSphere(da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),td.multiplyMatrices(n,xr),fa.matrixWorld=td,fa.raycast(e,Vo);for(let a=0,o=Vo.length;a<o;a++){let l=Vo[a];l.instanceId=r,l.object=this,t.push(l)}Vo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Nr(new Float32Array(s*this.count),s,this.count,Ol,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fs=new Mn,Rg=new ve(.5,.5),Ho=new L,ds=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],S=r[12],T=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,d-u,m-g,A-S).normalize(),s[1].setComponents(c+a,d+u,m+g,A+S).normalize(),s[2].setComponents(c+o,d+h,m+x,A+T).normalize(),s[3].setComponents(c-o,d-h,m-x,A-T).normalize(),n)s[4].setComponents(l,f,p,M).normalize(),s[5].setComponents(c-l,d-f,m-p,A-M).normalize();else if(s[4].setComponents(c-l,d-f,m-p,A-M).normalize(),t===Vn)s[5].setComponents(c+l,d+f,m+p,A+M).normalize();else if(t===Tr)s[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(e){Fs.center.set(0,0,0);let t=Rg.distanceTo(e.center);return Fs.radius=.7071067811865476+t,Fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ho.x=s.normal.x>0?e.max.x:e.min.x,Ho.y=s.normal.y>0?e.max.y:e.min.y,Ho.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},id=new Le,ol=class i{constructor(){this.coordinateSystem=Vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];id.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ds),n[s].setFromProjectionMatrix(id,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ds),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ps=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ll=new L,cl=new L,sd=new Le,pa=new fs,Go=new Mn,au=new L,rd=new L,zi=class extends ft{constructor(e=new _t,t=new ps){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ll.fromBufferAttribute(t,s-1),cl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ll.distanceTo(cl);e.setAttribute("lineDistance",new ut(n,1))}else Ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(s),Go.radius+=r,e.ray.intersectsSphere(Go)===!1)return;sd.copy(s).invert(),pa.copy(e.ray).applyMatrix4(sd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=d,p=g-1;x<p;x+=c){let m=u.getX(x),S=u.getX(x+1),T=Wo(this,e,pa,l,m,S,x);T&&t.push(T)}if(this.isLineLoop){let x=u.getX(g-1),p=u.getX(d),m=Wo(this,e,pa,l,x,p,g-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=d,p=g-1;x<p;x+=c){let m=Wo(this,e,pa,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Wo(this,e,pa,l,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ll.fromBufferAttribute(o,s),cl.fromBufferAttribute(o,r),t.distanceSqToSegment(ll,cl,au,rd)>n)return;au.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(au);if(!(c<e.near||c>e.far))return{distance:c,point:rd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ad=new L,od=new L,Ca=class extends zi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ad.fromBufferAttribute(t,s),od.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ad.distanceTo(od);e.setAttribute("lineDistance",new ut(n,1))}else Ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ia=class extends zi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ur=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ld=new Le,pu=new fs,Xo=new Mn,qo=new L,Wn=class extends ft{constructor(e=new _t,t=new Ur){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,e.ray.intersectsSphere(Xo)===!1)return;ld.copy(s).invert(),pu.copy(e.ray).applyMatrix4(ld);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,x=d;g<x;g++){let p=c.getX(g);qo.fromBufferAttribute(h,p),cd(qo,p,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,x=d;g<x;g++)qo.fromBufferAttribute(h,g),cd(qo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function cd(i,e,t,n,s,r,a){let o=pu.distanceSqToPoint(i);if(o<t){let l=new L;pu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Pa=class extends Nt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=bt,this.minFilter=bt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Ws(Object.assign({},e.image)),this}};var La=class extends Nt{constructor(e=[],t=js,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ki=class extends Nt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vi=class extends Nt{constructor(e,t,n=oi,s,r,a,o=bt,l=bt,c,u=Bi,h=1){if(u!==Bi&&u!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ws(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Na=class extends Vi{constructor(e,t=oi,n=js,s,r,a=bt,o=bt,l,c=Bi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ua=class extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ri=class i extends _t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(h,2));function g(x,p,m,S,T,M,A,w,_,v,U){let R=M/_,P=A/v,O=M/2,G=A/2,I=w/2,D=_+1,B=v+1,z=0,ee=0,k=new L;for(let q=0;q<B;q++){let Q=q*P-G;for(let fe=0;fe<D;fe++){let Re=fe*R-O;k[x]=Re*S,k[p]=Q*T,k[m]=I,c.push(k.x,k.y,k.z),k[x]=0,k[p]=0,k[m]=w>0?1:-1,u.push(k.x,k.y,k.z),h.push(fe/_),h.push(1-q/v),z+=1}}for(let q=0;q<v;q++)for(let Q=0;Q<_;Q++){let fe=f+Q+D*q,Re=f+Q+D*(q+1),Z=f+(Q+1)+D*(q+1),se=f+(Q+1)+D*q;l.push(fe,Re,se),l.push(Re,Z,se),ee+=6}o.addGroup(d,ee,U),d+=ee,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Da=class i extends _t{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],p=n/2,m=0;S(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function S(){let M=new L,A=new L,w=0,_=(t-e)/n;for(let v=0;v<=r;v++){let U=[],R=v/r,P=R*(t-e)+e;for(let O=0;O<=s;O++){let G=O/s,I=G*l+o,D=Math.sin(I),B=Math.cos(I);A.x=P*D,A.y=-R*n+p,A.z=P*B,h.push(A.x,A.y,A.z),M.set(D,_,B).normalize(),f.push(M.x,M.y,M.z),d.push(G,1-R),U.push(g++)}x.push(U)}for(let v=0;v<s;v++)for(let U=0;U<r;U++){let R=x[U][v],P=x[U+1][v],O=x[U+1][v+1],G=x[U][v+1];(e>0||U!==0)&&(u.push(R,P,G),w+=3),(t>0||U!==r-1)&&(u.push(P,O,G),w+=3)}c.addGroup(m,w,0),m+=w}function T(M){let A=g,w=new ve,_=new L,v=0,U=M===!0?e:t,R=M===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,p*R,0),f.push(0,R,0),d.push(.5,.5),g++;let P=g;for(let O=0;O<=s;O++){let I=O/s*l+o,D=Math.cos(I),B=Math.sin(I);_.x=U*B,_.y=p*R,_.z=U*D,h.push(_.x,_.y,_.z),f.push(0,R,0),w.x=D*.5+.5,w.y=B*.5*R+.5,d.push(w.x,w.y),g++}for(let O=0;O<s;O++){let G=A+O,I=P+O;M===!0?u.push(I,I+1,G):u.push(I+1,I,G),v+=3}c.addGroup(m,v,M===!0?1:2),m+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ae("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(a-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ve:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new Le;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(qe(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Oa=class extends In{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ve){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ul=class extends Oa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ju(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,d*=u,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ud=new L,hd=new L,ou=new ju,lu=new ju,cu=new ju,Dr=class extends In{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(hd.subVectors(s[0],s[1]).add(s[0]),c=hd);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ud.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ud),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),ou.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,p),lu.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,p),cu.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(ou.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),lu.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),cu.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(ou.calc(l),lu.calc(l),cu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Cg(i,e){let t=1-i;return t*t*e}function Ig(i,e){return 2*(1-i)*i*e}function Pg(i,e){return i*i*e}function xa(i,e,t,n){return Cg(i,e)+Ig(i,t)+Pg(i,n)}function Lg(i,e){let t=1-i;return t*t*t*e}function Ng(i,e){let t=1-i;return 3*t*t*i*e}function Ug(i,e){return 3*(1-i)*i*i*e}function Dg(i,e){return i*i*i*e}function va(i,e,t,n,s){return Lg(i,e)+Ng(i,t)+Ug(i,n)+Dg(i,s)}var hl=class extends In{constructor(e=new ve,t=new ve,n=new ve,s=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(va(e,s.x,r.x,a.x,o.x),va(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends In{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(va(e,s.x,r.x,a.x,o.x),va(e,s.y,r.y,a.y,o.y),va(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends In{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Or=class extends In{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends In{constructor(e=new ve,t=new ve,n=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ve){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xa(e,s.x,r.x,a.x),xa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends In{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(xa(e,s.x,r.x,a.x),xa(e,s.y,r.y,a.y),xa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(fd(o,l.x,c.x,u.x,h.x),fd(o,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ve().fromArray(s))}return this}},mu=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:Dr,CubicBezierCurve:hl,CubicBezierCurve3:fl,EllipseCurve:Oa,LineCurve:dl,LineCurve3:Or,QuadraticBezierCurve:pl,QuadraticBezierCurve3:Fa,SplineCurve:ml}),Ba=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new mu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}};var rn=class i extends _t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,d=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let S=m*f-a;for(let T=0;T<c;T++){let M=T*h-r;g.push(M,-S,0),x.push(0,0,1),p.push(T/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let T=S+c*m,M=S+c*(m+1),A=S+1+c*(m+1),w=S+1+c*m;d.push(T,M,w),d.push(M,A,w)}this.setIndex(d),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var za=class i extends _t{constructor(e=new Fa(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new ve,u=new L,h=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function x(){for(let T=0;T<t;T++)p(T);p(r===!1?t:0),S(),m()}function p(T){u=e.getPointAt(T/t,u);let M=a.normals[T],A=a.binormals[T];for(let w=0;w<=s;w++){let _=w/s*Math.PI*2,v=Math.sin(_),U=-Math.cos(_);l.x=U*M.x+v*A.x,l.y=U*M.y+v*A.y,l.z=U*M.z+v*A.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let T=1;T<=t;T++)for(let M=1;M<=s;M++){let A=(s+1)*(T-1)+(M-1),w=(s+1)*T+(M-1),_=(s+1)*T+M,v=(s+1)*(T-1)+M;g.push(A,w,v),g.push(w,_,v)}}function S(){for(let T=0;T<=t;T++)for(let M=0;M<=s;M++)c.x=T/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new mu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(dd(s))s.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(dd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=tr(i[t]);for(let s in n)e[s]=n[s]}return e}function dd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Og(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Xe.workingColorSpace}var xc={clone:tr,merge:an},Fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pt=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fg,this.fragmentShader=Bg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=Og(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},gl=class extends pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Xn=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pn=class extends Xn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ks('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ks('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ka=class extends dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_l=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xl=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function us(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function zg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function pd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function kg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var xi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vl=class extends xi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bs,endingEnd:Bs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zs:r=e,o=2*t-n;break;case ya:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zs:a=e,l=2*n-t;break;case ya:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,S=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,T=(-1-d)*p+(1.5+d)*x+.5*g,M=d*p-d*x;for(let A=0;A!==o;++A)r[A]=m*a[u+A]+S*a[c+A]+T*a[l+A]+M*a[h+A];return r}},Va=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},yl=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ml=class extends xi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let g=(n-t)/(s-t),x=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*g;return r}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let x=a[c+g],p=a[l+g],m=d*f+g*2,S=h[m],T=h[m+1],M=e*f+g*2,A=u[M],w=u[M+1],_=Hg(n,t,S,A,s);r[g]=hp(_,x,T,w,p)}return r}};function hp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Vg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Hg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=hp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Vg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ma(e.settings)&&(n.settings={inTangents:us(e.settings.inTangents,Array),outTangents:us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ml(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case Hs:t=this.InterpolantFactoryMethodLinear;break;case Ko:t=this.InterpolantFactoryMethodSmooth;break;case du:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ae("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Hs;case this.InterpolantFactoryMethodSmooth:return Ko;case this.InterpolantFactoryMethodBezier:return du}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ma(this.settings)&&(md(this.settings.inTangents,e),md(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ma(this.settings)&&(gd(this.settings.inTangents,e),gd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(De("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(De("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){De("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){De("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&qm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){De("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ko,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function md(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function gd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Hs;var Hi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Vs;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="color";var Gi=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Gi.prototype.ValueTypeName="number";var Sl=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)It.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wi=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}};Wi.prototype.ValueTypeName="quaternion";Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Vs;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};ms.prototype.ValueTypeName="vector";var Xs=class{constructor(e="",t=-1,n=[],s=gc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Wg(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Sn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let u=zg(l);l=pd(l,1,u),c=pd(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Gi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Gg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gi;case"vector":case"vector2":case"vector3":case"vector4":return ms;case"color":return Ha;case"quaternion":return Wi;case"bool":case"boolean":return Hi;case"string":return Xi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Wg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Gg(i.type);if(i.times===void 0){let n=[],s=[];kg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ma(i.settings)&&(t.settings={inTangents:us(i.settings.inTangents,Float32Array),outTangents:us(i.settings.outTangents,Float32Array)}),t}var _i={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(_d(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!_d(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function _d(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var bl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fp=new bl,vi=class{constructor(e){this.manager=e!==void 0?e:fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},gu=class extends Error{constructor(e,t){super(e),this.response=t}},Fr=class extends vi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=_i.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Oi[e]!==void 0){Oi[e].push({onLoad:t,onProgress:n,onError:s});return}Oi[e]=[],Oi[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ae("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Oi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,p=new ReadableStream({start(m){S();function S(){h.read().then(({done:T,value:M})=>{if(T)m.close();else{x+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let w=0,_=u.length;w<_;w++){let v=u[w];v.onProgress&&v.onProgress(A)}m.enqueue(M),S()}},T=>{m.error(T)})}}});return new Response(p)}else throw new gu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{_i.add(`file:${e}`,c);let u=Oi[e];delete Oi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Oi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Oi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vr=new WeakMap,wl=class extends vi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=_i.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=vr.get(a);h===void 0&&(h=[],vr.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Ar("img");function l(){u(),t&&t(this);let h=vr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}vr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),_i.remove(`image:${e}`);let f=vr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}vr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_i.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var qs=class extends vi{constructor(e){super(e)}load(e,t,n,s){let r=new Nt,a=new wl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ys=class extends ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ga=class extends Ys{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},uu=new Le,xd=new L,vd=new L,Br=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;xd.setFromMatrixPosition(e.matrixWorld),t.position.copy(xd),vd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){uu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(uu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Tr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(uu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yo=new L,Zo=new It,gi=new L,Wa=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yo,Zo,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Zo,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Yo,Zo,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Zo,gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cs=new L,yd=new ve,Md=new ve,Ct=class extends Wa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,yd,Md),t.subVectors(Md,yd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ga*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_u=class extends Br{constructor(){super(new Ct(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Gs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Xa=class extends Ys{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new _u}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},xu=class extends Br{constructor(){super(new Ct(90,1,.5,500)),this.isPointLightShadow=!0}},ai=class extends Ys{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},qi=class extends Wa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vu=class extends Br{constructor(){super(new qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new vu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Yi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},qa=class extends _t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var hu=new WeakMap,Ya=class extends vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ae("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ae("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=_i.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{hu.has(a)===!0?(s&&s(hu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return _i.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),hu.set(l,c),_i.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});_i.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yr=-90,Mr=1,zr=class extends ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ct(yr,Mr,e,t);s.layers=this.layers,this.add(s);let r=new Ct(yr,Mr,e,t);r.layers=this.layers,this.add(r);let a=new Ct(yr,Mr,e,t);a.layers=this.layers,this.add(a);let o=new Ct(yr,Mr,e,t);o.layers=this.layers,this.add(o);let l=new Ct(yr,Mr,e,t);l.layers=this.layers,this.add(l);let c=new Ct(yr,Mr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Tl=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Al=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){It.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;It.multiplyQuaternionsFlat(e,a,e,t,e,n),It.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},eh="\\[\\]\\.:\\/",Xg=new RegExp("["+eh+"]","g"),th="[^"+eh+"]",qg="[^"+eh.replace("\\.","")+"]",Yg=/((?:WC+[\/:])*)/.source.replace("WC",th),Zg=/(WCOD+)?/.source.replace("WCOD",qg),Kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),$g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),Jg=new RegExp("^"+Yg+Zg+Kg+$g+"$"),jg=["material","materials","bones","map"],yu=class{constructor(e,t,n){let s=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(e){let t=Jg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){De("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){De("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){De("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){De("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){De("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;De("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=yu;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var El=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Bs,endingEnd:Bs};for(let c=0;c!==a;++c){let u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Kd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Jd:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case gc:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(a),c[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===$d;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Zd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=zs,s.endingEnd=zs):(e?s.endingStart=this.zeroSlopeAtStart?zs:Bs:s.endingStart=ya,t?s.endingEnd=this.zeroSlopeAtEnd?zs:Bs:s.endingEnd=ya)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},Qg=new Float32Array(1),Ks=class extends ni{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=s[h],d=f.name,g=u[d];if(g!==void 0)++g.referenceCount,a[h]=g;else{if(g=a[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;g=new Al(ht.create(n,d,x),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),a[h]=g}o[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Va(new Float32Array(2),new Float32Array(2),1,Qg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Xs.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=gc),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let u=new El(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Xs.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Sd=new Le,Za=class{constructor(e,t,n=0,s=1/0){this.ray=new fs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):De("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sd),this}intersectObject(e,t=!0,n=[]){return Mu(e,this,n,t),n.sort(bd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Mu(e[s],this,n,t);return n.sort(bd),n}};function bd(i,e){return i.distance-e.distance}function Mu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Mu(r[a],e,t,!0)}}var oh=class oh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};oh.prototype.isMatrix2=!0;var Su=oh;function nh(i,e,t,n){let s=e0(n);switch(t){case zu:return i*e;case Ol:return i*e/s.components*s.byteLength;case Fl:return i*e/s.components*s.byteLength;case _s:return i*e*2/s.components*s.byteLength;case Bl:return i*e*2/s.components*s.byteLength;case ku:return i*e*3/s.components*s.byteLength;case Yn:return i*e*4/s.components*s.byteLength;case zl:return i*e*4/s.components*s.byteLength;case Ja:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qa:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:case Gl:return Math.max(i,16)*Math.max(e,8)/4;case kl:case Hl:return Math.max(i,8)*Math.max(e,8)/2;case Wl:case Xl:case Yl:case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ql:case to:case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case uc:case hc:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dc:case pc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case no:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function e0(i){switch(i){case wn:case Du:return{byteLength:1,components:1};case Gr:case Ou:case Ln:return{byteLength:2,components:1};case Ul:case Dl:return{byteLength:2,components:4};case oi:case Nl:case Pn:return{byteLength:4,components:1};case Fu:case Bu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Up(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function n0(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,u0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,f0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,g0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,_0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,E0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",N0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,H0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,W0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Z0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,e_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,t_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,n_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,i_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,r_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,f_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,__=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,v_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,M_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,A_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,L_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,k_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,V_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,H_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,W_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,J_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ix=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ux=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,hx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,px=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,_x=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Mx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,bx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,wx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ax=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ex=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ix=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Px=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Nx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ux=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,We={alphahash_fragment:i0,alphahash_pars_fragment:s0,alphamap_fragment:r0,alphamap_pars_fragment:a0,alphatest_fragment:o0,alphatest_pars_fragment:l0,aomap_fragment:c0,aomap_pars_fragment:u0,batching_pars_vertex:h0,batching_vertex:f0,begin_vertex:d0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:_0,clipping_planes_fragment:x0,clipping_planes_pars_fragment:v0,clipping_planes_pars_vertex:y0,clipping_planes_vertex:M0,color_fragment:S0,color_pars_fragment:b0,color_pars_vertex:w0,color_vertex:T0,common:A0,defaultnormal_vertex:E0,displacementmap_pars_vertex:R0,displacementmap_vertex:C0,emissivemap_fragment:I0,emissivemap_pars_fragment:P0,colorspace_fragment:L0,colorspace_pars_fragment:N0,envmap_fragment:U0,envmap_common_pars_fragment:D0,envmap_pars_fragment:O0,envmap_pars_vertex:F0,envmap_physical_pars_fragment:Z0,envmap_vertex:B0,fog_vertex:z0,fog_pars_vertex:k0,fog_fragment:V0,fog_pars_fragment:H0,gradientmap_pars_fragment:G0,lightmap_pars_fragment:W0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:q0,lights_pars_begin:Y0,lights_toon_fragment:K0,lights_toon_pars_fragment:$0,lights_phong_fragment:J0,lights_phong_pars_fragment:j0,lights_physical_fragment:Q0,lights_physical_pars_fragment:e_,lights_fragment_begin:t_,lights_fragment_maps:n_,lights_fragment_end:i_,lightprobes_pars_fragment:s_,logdepthbuf_fragment:r_,logdepthbuf_pars_fragment:a_,logdepthbuf_pars_vertex:o_,logdepthbuf_vertex:l_,map_fragment:c_,map_pars_fragment:u_,map_particle_fragment:h_,map_particle_pars_fragment:f_,metalnessmap_fragment:d_,metalnessmap_pars_fragment:p_,morphinstance_vertex:m_,morphcolor_vertex:g_,morphnormal_vertex:__,morphtarget_pars_vertex:x_,morphtarget_vertex:v_,normal_fragment_begin:y_,normal_fragment_maps:M_,normal_pars_fragment:S_,normal_pars_vertex:b_,normal_vertex:w_,normalmap_pars_fragment:T_,clearcoat_normal_fragment_begin:A_,clearcoat_normal_fragment_maps:E_,clearcoat_pars_fragment:R_,iridescence_pars_fragment:C_,opaque_fragment:I_,packing:P_,premultiplied_alpha_fragment:L_,project_vertex:N_,dithering_fragment:U_,dithering_pars_fragment:D_,roughnessmap_fragment:O_,roughnessmap_pars_fragment:F_,shadowmap_pars_fragment:B_,shadowmap_pars_vertex:z_,shadowmap_vertex:k_,shadowmask_pars_fragment:V_,skinbase_vertex:H_,skinning_pars_vertex:G_,skinning_vertex:W_,skinnormal_vertex:X_,specularmap_fragment:q_,specularmap_pars_fragment:Y_,tonemapping_fragment:Z_,tonemapping_pars_fragment:K_,transmission_fragment:$_,transmission_pars_fragment:J_,uv_pars_fragment:j_,uv_pars_vertex:Q_,uv_vertex:ex,worldpos_vertex:tx,background_vert:nx,background_frag:ix,backgroundCube_vert:sx,backgroundCube_frag:rx,cube_vert:ax,cube_frag:ox,depth_vert:lx,depth_frag:cx,distance_vert:ux,distance_frag:hx,equirect_vert:fx,equirect_frag:dx,linedashed_vert:px,linedashed_frag:mx,meshbasic_vert:gx,meshbasic_frag:_x,meshlambert_vert:xx,meshlambert_frag:vx,meshmatcap_vert:yx,meshmatcap_frag:Mx,meshnormal_vert:Sx,meshnormal_frag:bx,meshphong_vert:wx,meshphong_frag:Tx,meshphysical_vert:Ax,meshphysical_frag:Ex,meshtoon_vert:Rx,meshtoon_frag:Cx,points_vert:Ix,points_frag:Px,shadow_vert:Lx,shadow_frag:Nx,sprite_vert:Ux,sprite_frag:Dx},ge={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},wi={basic:{uniforms:an([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:an([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:an([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:an([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:an([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new ye(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:an([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:an([ge.points,ge.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:an([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:an([ge.common,ge.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:an([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:an([ge.sprite,ge.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:an([ge.common,ge.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:an([ge.lights,ge.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};wi.physical={uniforms:an([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var vc={r:0,b:0,g:0},Ox=new Le,Dp=new Fe;Dp.set(-1,0,0,0,1,0,0,0,1);function Fx(i,e,t,n,s,r){let a=new ye(0),o=s===!0?0:1,l,c,u=null,h=0,f=null;function d(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){let M=S.backgroundBlurriness>0;T=e.get(T,M)}return T}function g(S){let T=!1,M=d(S);M===null?p(a,o):M&&M.isColor&&(p(M,1),T=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(S,T){let M=d(T);M&&M.isCubeTexture?(c===void 0&&(c=new Ke(new ri(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:tr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ox.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dp),c.material.toneMapped=Xe.getTransfer(M.colorSpace)!==ot,(u!==M||h!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ke(new rn(2,2),new pt({name:"BackgroundMaterial",uniforms:tr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(M.colorSpace)!==ot,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,T){S.getRGB(vc,Qu(i)),t.buffers.color.setClear(vc.r,vc.g,vc.b,T,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),o=T,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,p(a,o)},render:g,addToRenderList:x,dispose:m}}function Bx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(P,O,G,I,D){let B=!1,z=h(P,I,G,O);r!==z&&(r=z,c(r.object)),B=d(P,I,G,D),B&&g(P,I,G,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,M(P,O,G,I),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function h(P,O,G,I){let D=I.wireframe===!0,B=n[O.id];B===void 0&&(B={},n[O.id]=B);let z=P.isInstancedMesh===!0?P.id:0,ee=B[z];ee===void 0&&(ee={},B[z]=ee);let k=ee[G.id];k===void 0&&(k={},ee[G.id]=k);let q=k[D];return q===void 0&&(q=f(l()),k[D]=q),q}function f(P){let O=[],G=[],I=[];for(let D=0;D<t;D++)O[D]=0,G[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:G,attributeDivisors:I,object:P,attributes:{},index:null}}function d(P,O,G,I){let D=r.attributes,B=O.attributes,z=0,ee=G.getAttributes();for(let k in ee)if(ee[k].location>=0){let Q=D[k],fe=B[k];if(fe===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(fe=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(fe=P.instanceColor)),Q===void 0||Q.attribute!==fe||fe&&Q.data!==fe.data)return!0;z++}return r.attributesNum!==z||r.index!==I}function g(P,O,G,I){let D={},B=O.attributes,z=0,ee=G.getAttributes();for(let k in ee)if(ee[k].location>=0){let Q=B[k];Q===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor));let fe={};fe.attribute=Q,Q&&Q.data&&(fe.data=Q.data),D[k]=fe,z++}r.attributes=D,r.attributesNum=z,r.index=I}function x(){let P=r.newAttributes;for(let O=0,G=P.length;O<G;O++)P[O]=0}function p(P){m(P,0)}function m(P,O){let G=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;G[P]=1,I[P]===0&&(i.enableVertexAttribArray(P),I[P]=1),D[P]!==O&&(i.vertexAttribDivisor(P,O),D[P]=O)}function S(){let P=r.newAttributes,O=r.enabledAttributes;for(let G=0,I=O.length;G<I;G++)O[G]!==P[G]&&(i.disableVertexAttribArray(G),O[G]=0)}function T(P,O,G,I,D,B,z){z===!0?i.vertexAttribIPointer(P,O,G,D,B):i.vertexAttribPointer(P,O,G,I,D,B)}function M(P,O,G,I){x();let D=I.attributes,B=G.getAttributes(),z=O.defaultAttributeValues;for(let ee in B){let k=B[ee];if(k.location>=0){let q=D[ee];if(q===void 0&&(ee==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),ee==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){let Q=q.normalized,fe=q.itemSize,Re=e.get(q);if(Re===void 0)continue;let Z=Re.buffer,se=Re.type,xe=Re.bytesPerElement,Ee=se===i.INT||se===i.UNSIGNED_INT||q.gpuType===Nl;if(q.isInterleavedBufferAttribute){let pe=q.data,Oe=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,Et=q.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Ne=0;Ne<k.locationSize;Ne++)m(k.location+Ne,pe.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ne=0;Ne<k.locationSize;Ne++)p(k.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ne=0;Ne<k.locationSize;Ne++)T(k.location+Ne,fe/k.locationSize,se,Q,Oe*xe,(Et+fe/k.locationSize*Ne)*xe,Ee)}else{if(q.isInstancedBufferAttribute){for(let pe=0;pe<k.locationSize;pe++)m(k.location+pe,q.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let pe=0;pe<k.locationSize;pe++)p(k.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let pe=0;pe<k.locationSize;pe++)T(k.location+pe,fe/k.locationSize,se,Q,fe*xe,fe/k.locationSize*pe*xe,Ee)}}else if(z!==void 0){let Q=z[ee];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(k.location,Q);break;case 3:i.vertexAttrib3fv(k.location,Q);break;case 4:i.vertexAttrib4fv(k.location,Q);break;default:i.vertexAttrib1fv(k.location,Q)}}}}S()}function A(){U();for(let P in n){let O=n[P];for(let G in O){let I=O[G];for(let D in I){let B=I[D];for(let z in B)u(B[z].object),delete B[z];delete I[D]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;let O=n[P.id];for(let G in O){let I=O[G];for(let D in I){let B=I[D];for(let z in B)u(B[z].object),delete B[z];delete I[D]}}delete n[P.id]}function _(P){for(let O in n){let G=n[O];for(let I in G){let D=G[I];if(D[P.id]===void 0)continue;let B=D[P.id];for(let z in B)u(B[z].object),delete B[z];delete D[P.id]}}}function v(P){for(let O in n){let G=n[O],I=P.isInstancedMesh===!0?P.id:0,D=G[I];if(D!==void 0){for(let B in D){let z=D[B];for(let ee in z)u(z[ee].object),delete z[ee];delete D[B]}delete G[I],Object.keys(G).length===0&&delete n[O]}}}function U(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:S}}function zx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function kx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Yn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let v=_===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==wn&&_!==Pn&&!v&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ae("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:M,maxSamples:A,samples:w}}function Vx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Rn,o=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let S=r?0:n,T=S*4,M=m.clippingState||null;l.value=M,M=u(g,f,T,d);for(let A=0;A!==T;++A)M[A]=t[A];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,M=d;T!==x;++T,M+=4)a.copy(h[T]).applyMatrix4(S,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var oo=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new La(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ri(5,5,5),r=new pt({name:"CubemapFromEquirect",uniforms:tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:$s});r.uniforms.tEquirect.value=t;let a=new Ke(s,r),o=t.minFilter;return t.minFilter===qn&&(t.minFilter=wt),new zr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},dp=256,Hx=3,Gx=20,Op=256,Fp=16,Wx=3,Xx=new L,qx=new ye,qr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zr(1,10,null),this._boxMesh=new Ke(new ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Xx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(qx));let p=new zr(n,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dp,Ku(e))}_fromTexture(e,t){e.mapping===js||e.mapping===Vr?this._setSize(e.image.length===0?dp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pp(e,!1,!1),n=Math.log2(e)-Hx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===js||e.mapping===Vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=gp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Yx(),this._integrationMaterial=Zx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Fp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Wx)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Op*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Kx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function pp(i,e,t){return new oo(i,{minFilter:qn,generateMipmaps:e,type:Ln,colorSpace:hn,depthBuffer:t})}function lo(i,e,t){return new pt({name:i,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:Jt,blending:$s,depthTest:!1,depthWrite:!1})}function Yx(){return lo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Op}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Zx(){return lo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Kx(){return lo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function mp(){return lo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gp(){return lo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function $x(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Il||d===Pl)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let x=new oo(g.height);return x.fromEquirectangularTexture(i,f),e.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Il||d===Pl,x=d===js||d===Vr;if(g||x){let p=t.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new qr(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let S=f.image;return g&&S&&S.height>0||x&&S&&l(S)?(n===null&&(n=new qr(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function o(f,d){return d===Il?f.mapping=js:d===Pl&&(f.mapping=Vr),f}function l(f){let d=0,g=6;for(let x=0;x<g;x++)f[x]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Jx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ks("WebGLRenderer: "+n+" extension not supported."),s}}}function jx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(g){let x=g.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function h(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let S=x!==null?x.array.length:p.array.length/3-1,T=p.count>=65535?Aa:Ta,M=new T(Math.ceil(S/3)*6,1),A=M.array;if(x!==null){let _=x.array;m=x.version;for(let v=0,U=0;v<S;v+=3){let R=_[v+0],P=_[v+1],O=_[v+2];A[U++]=R,A[U++]=P,A[U++]=P,A[U++]=O,A[U++]=O,A[U++]=R}}else{m=p.version;for(let _=0,v=0;_<S;_+=3){let U=_+0,R=_+1,P=_+2;A[v++]=U,A[v++]=R,A[v++]=R,A[v++]=P,A[v++]=P,A[v++]=U}}M.version=m;let w=r.get(g);w&&e.remove(w),r.set(g,M)}function f(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&h(g)}else h(g);return r.get(g)}function d(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function Qx(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function c(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*a,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ev(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:De("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function tv(i,e,t){let n=new WeakMap,s=new tt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let U=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;d===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let M=o.attributes.position.count*T,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*A*4*h),_=new ba(w,M,A,h);_.type=Pn,_.needsUpdate=!0;let v=T*4;for(let R=0;R<h;R++){let P=p[R],O=m[R],G=S[R],I=M*A*4*R;for(let D=0;D<P.count;D++){let B=D*v;d===!0&&(s.fromBufferAttribute(P,D),w[I+B+0]=s.x,w[I+B+1]=s.y,w[I+B+2]=s.z,w[I+B+3]=0),g===!0&&(s.fromBufferAttribute(O,D),w[I+B+4]=s.x,w[I+B+5]=s.y,w[I+B+6]=s.z,w[I+B+7]=0),x===!0&&(s.fromBufferAttribute(G,D),w[I+B+8]=s.x,w[I+B+9]=s.y,w[I+B+10]=s.z,w[I+B+11]=G.itemSize===4?s.w:1)}}f={count:h,texture:_,size:new ve(M,A)},n.set(o,f),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function nv(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var iv={[Ru]:"LINEAR_TONE_MAPPING",[Cu]:"REINHARD_TONE_MAPPING",[Iu]:"CINEON_TONE_MAPPING",[$a]:"ACES_FILMIC_TONE_MAPPING",[Lu]:"AGX_TONE_MAPPING",[Nu]:"NEUTRAL_TONE_MAPPING",[Pu]:"CUSTOM_TONE_MAPPING"};function sv(i,e,t,n,s,r){let a=new fn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new _t;u.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ut([0,2,0,0,2,0],2));let h=new gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ke(u,h),d=new qi(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,S=null,T=[],M=!1;this.setSize=function(A,w){a.setSize(A,w),o!==null&&o.setSize(A,w),l!==null&&l.setSize(A,w);for(let _=0;_<T.length;_++){let v=T[_];v.setSize&&v.setSize(A,w)}},this.setEffects=function(A){T=A,M=T.length>0&&T[0].isRenderPass===!0;let w=a.width,_=a.height;T.length>0&&o===null&&(o=new fn(w,_,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new fn(w,_,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&T.some(U=>U.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&c===null&&(c=new Vi(w,_),r===!0&&(c.format=Zi,c.type=er)),a.dispose(),a.depthTexture=v?c:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let U=0;U<T.length;U++){let R=T[U];R.setSize&&R.setSize(w,_),v&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(A,w){if(p||A.toneMapping===Mi&&T.length===0)return!1;if(S=w,w!==null){let _=w.width,v=w.height;(a.width!==_||a.height!==v)&&this.setSize(_,v)}return M===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=Mi,!0},this.hasRenderPass=function(){return M},this.end=function(A,w){A.toneMapping=m,p=!0;let _=a,v=o;for(let U=0;U<T.length;U++){let R=T[U];R.enabled!==!1&&(R.render(A,v,_,w),R.needsSwap!==!1&&(_=v,v=v===o?l:o))}if(g!==A.outputColorSpace||x!==A.toneMapping){g=A.outputColorSpace,x=A.toneMapping,h.defines={},Xe.getTransfer(g)===ot&&(h.defines.SRGB_TRANSFER="");let U=iv[x];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(S),A.render(f,d),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Bp=new Nt,zp=new Vi(1,1),kp=new Na(1),Vp=new ba,Hp=new al,Gp=new La,_p=[],xp=[],vp=new Float32Array(16),yp=new Float32Array(9),Mp=new Float32Array(4);function Yr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_p[s];if(r===void 0&&(r=new Float32Array(s),_p[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Sc(i,e){let t=xp[e];t===void 0&&(t=new Int32Array(e),xp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function rv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),zt(t,e)}}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),zt(t,e)}}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),zt(t,e)}}function cv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Mp.set(n),i.uniformMatrix2fv(this.addr,!1,Mp),zt(t,n)}}function uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;yp.set(n),i.uniformMatrix3fv(this.addr,!1,yp),zt(t,n)}}function hv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;vp.set(n),i.uniformMatrix4fv(this.addr,!1,vp),zt(t,n)}}function fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),zt(t,e)}}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),zt(t,e)}}function mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),zt(t,e)}}function gv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),zt(t,e)}}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),zt(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),zt(t,e)}}function bc(i){return i.version===0&&(i.compareFunction=Wu,i.needsUpdate=!0),i}function yv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bc(zp):r=Bp,t.setTexture2D(e||r,s)}function Mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Hp,s)}function Sv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bc(kp):r=Gp,t.setTextureCube(e||r,s)}function bv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vp,s)}function wv(i){switch(i){case 5126:return rv;case 35664:return av;case 35665:return ov;case 35666:return lv;case 35674:return cv;case 35675:return uv;case 35676:return hv;case 5124:case 35670:return fv;case 35667:case 35671:return dv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return _v;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return bv}}function Tv(i,e){i.uniform1fv(this.addr,e)}function Av(i,e){let t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ev(i,e){let t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function Rv(i,e){let t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function Cv(i,e){let t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Iv(i,e){let t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Pv(i,e){let t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Lv(i,e){i.uniform1iv(this.addr,e)}function Nv(i,e){i.uniform2iv(this.addr,e)}function Uv(i,e){i.uniform3iv(this.addr,e)}function Dv(i,e){i.uniform4iv(this.addr,e)}function Ov(i,e){i.uniform1uiv(this.addr,e)}function Fv(i,e){i.uniform2uiv(this.addr,e)}function Bv(i,e){i.uniform3uiv(this.addr,e)}function zv(i,e){i.uniform4uiv(this.addr,e)}function kv(i,e,t){let n=this.cache,s=e.length,r=Sc(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=bc(zp):a=Bp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Vv(i,e,t){let n=this.cache,s=e.length,r=Sc(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Hp,r[a])}function Hv(i,e,t){let n=this.cache,s=e.length,r=Sc(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=bc(kp):a=Gp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Gv(i,e,t){let n=this.cache,s=e.length,r=Sc(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Vp,r[a])}function Wv(i){switch(i){case 5126:return Tv;case 35664:return Av;case 35665:return Ev;case 35666:return Rv;case 35674:return Cv;case 35675:return Iv;case 35676:return Pv;case 5124:case 35670:return Lv;case 35667:case 35671:return Nv;case 35668:case 35672:return Uv;case 35669:case 35673:return Dv;case 5125:return Ov;case 36294:return Fv;case 36295:return Bv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Gv}}var uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wv(t.type)}},hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wv(t.type)}},fh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},lh=/(\w+)(\])?(\[|\.)?/g;function Sp(i,e){i.seq.push(e),i.map[e.id]=e}function Xv(i,e,t){let n=i.name,s=n.length;for(lh.lastIndex=0;;){let r=lh.exec(n),a=lh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Sp(t,c===void 0?new uh(o,i,e):new hh(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new fh(o),Sp(t,h)),t=h}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Xv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function bp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var qv=37297,Yv=0;function Zv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var wp=new Fe;function Kv(i){Xe._getMatrix(wp,Xe.workingColorSpace,i);let e=`mat3( ${wp.elements.map(t=>t.toFixed(4))} )`;switch(Xe.getTransfer(i)){case Ma:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Zv(i.getShaderSource(e),o)}else return r}function $v(i,e){let t=Kv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jv={[Ru]:"Linear",[Cu]:"Reinhard",[Iu]:"Cineon",[$a]:"ACESFilmic",[Lu]:"AgX",[Nu]:"Neutral",[Pu]:"Custom"};function jv(i,e){let t=Jv[e];return t===void 0?(Ae("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yc=new L;function Qv(){Xe.getLuminanceCoefficients(yc);let i=yc.x.toFixed(4),e=yc.y.toFixed(4),t=yc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ey(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function ty(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ny(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ao(i){return i!==""}function Ap(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ep(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function dh(i){return i.replace(iy,sy)}function sy(i,e){let t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return dh(t)}var ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rp(i){return i.replace(ry,ay)}function ay(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cp(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var oy={[Ka]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function ly(i){return oy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cy={[Vr]:"ENVMAP_MODE_REFRACTION"};function uy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hy={[Cl]:"ENVMAP_BLENDING_MULTIPLY",[Xd]:"ENVMAP_BLENDING_MIX",[qd]:"ENVMAP_BLENDING_ADD"};function fy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":hy[i.combine]||"ENVMAP_BLENDING_NONE"}function dy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=ly(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=uy(t),h=fy(t),f=ey(t),d=ty(r),g=s.createProgram(),x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ao).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ao).join(`
`),p.length>0&&(p+=`
`)):(x=[Cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),p=[Cp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?We.tonemapping_pars_fragment:"",t.toneMapping!==Mi?jv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,$v("linearToOutputTexel",t.outputColorSpace),Qv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ao).join(`
`)),a=dh(a),a=Ap(a,t),a=Ep(a,t),o=dh(o),o=Ap(o,t),o=Ep(o,t),a=Rp(a),o=Rp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=m+x+a,T=m+p+o,M=bp(s,s.VERTEX_SHADER,S),A=bp(s,s.FRAGMENT_SHADER,T);s.attachShader(g,M),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(M)||"",G=s.getShaderInfoLog(A)||"",I=P.trim(),D=O.trim(),B=G.trim(),z=!0,ee=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,A);else{let k=Tp(s,M,"vertex"),q=Tp(s,A,"fragment");De("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+k+`
`+q)}else I!==""?Ae("WebGLProgram: Program Info Log:",I):(D===""||B==="")&&(ee=!1);ee&&(R.diagnostics={runnable:z,programLog:I,vertexShader:{log:D,prefix:x},fragmentShader:{log:B,prefix:p}})}s.deleteShader(M),s.deleteShader(A),_=new Xr(s,g),v=ny(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,qv)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var py=0,ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mh(e),t.set(e,n)),n}},mh=class{constructor(e){this.id=py++,this.code=e,this.usedTimes=0}};function my(i){return i===_s||i===to||i===no}function gy(i,e,t,n,s,r){let a=new Rr,o=new ph,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,v,U,R,P,O){let G=R.fog,I=P.geometry,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||D,B),ee=f[_.type],k=n.precision;_.precision!==null&&(k=n.getMaxPrecision(_.precision),k!==_.precision&&Ae("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));let q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Q=q!==void 0?q.length:0,fe=0;I.morphAttributes.position!==void 0&&(fe=1),I.morphAttributes.normal!==void 0&&(fe=2),I.morphAttributes.color!==void 0&&(fe=3);let Re,Z,se,xe;if(ee){let me=wi[ee];Re=me.vertexShader,Z=me.fragmentShader}else{Re=_.vertexShader,Z=_.fragmentShader;let me=o.getVertexShaderStage(_),ct=o.getFragmentShaderStage(_);o.update(_,me,ct),se=me.id,xe=ct.id}let Ee=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Oe=P.isInstancedMesh===!0,Et=P.isBatchedMesh===!0,Ne=!!_.map,it=!!_.matcap,at=!!z,je=at&&z.isPMREMTexture===!0,Kt=!!_.aoMap,Dt=!!_.lightMap,yn=!!_.bumpMap&&_.wireframe===!1,Mt=!!_.normalMap,mi=!!_.displacementMap,Ht=!!_.emissiveMap,Dn=!!_.metalnessMap,On=!!_.roughnessMap,Fn=_.anisotropy>0,F=_.clearcoat>0,Bn=_.diffuseRoughness>0,xt=_.dispersion>0,vt=_.retroreflectivity>0,de=_.iridescence>0,Ot=_.sheen>0,Ue=_.transmission>0,Be=Fn&&!!_.anisotropyMap,E=F&&!!_.clearcoatMap,y=F&&!!_.clearcoatNormalMap,H=F&&!!_.clearcoatRoughnessMap,te=Bn&&!!_.diffuseRoughnessMap,j=de&&!!_.iridescenceMap,re=de&&!!_.iridescenceThicknessMap,ue=Ot&&!!_.sheenColorMap,K=Ot&&!!_.sheenRoughnessMap,$=!!_.specularMap,oe=!!_.specularColorMap,C=!!_.specularIntensityMap,J=Ue&&!!_.transmissionMap,Y=Ue&&!!_.thicknessMap,le=!!_.gradientMap,ie=!!_.alphaMap,ae=_.alphaTest>0,Ce=!!_.alphaHash,He=!!_.extensions,ne=Mi;_.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Pe=je?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ve={shaderID:ee,shaderType:_.type,shaderName:_.name,vertexShader:Re,fragmentShader:Z,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:xe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:Et,batchingColor:Et&&P._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&P.instanceColor!==null,instancingMorph:Oe&&P.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ne,matcap:it,envMap:at,envMapMode:at&&z.mapping,envMapPMREM:je,envMapMaxLod:je?Pe.length-1:null,envMapSize:je?Pe[0].width:null,aoMap:Kt,lightMap:Dt,bumpMap:yn,normalMap:Mt,displacementMap:mi,emissiveMap:Ht,normalMapObjectSpace:Mt&&_.normalMapType===Qd,normalMapTangentSpace:Mt&&_.normalMapType===so,packedNormalMap:Mt&&_.normalMapType===so&&my(_.normalMap.format),metalnessMap:Dn,roughnessMap:On,anisotropy:Fn,anisotropyMap:Be,clearcoat:F,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:H,diffuseRoughness:Bn,diffuseRoughnessMap:te,dispersion:xt,retroreflection:vt,iridescence:de,iridescenceMap:j,iridescenceThicknessMap:re,sheen:Ot,sheenColorMap:ue,sheenRoughnessMap:K,specularMap:$,specularColorMap:oe,specularIntensityMap:C,transmission:Ue,transmissionMap:J,thicknessMap:Y,gradientMap:le,opaque:_.transparent===!1&&_.blending===gs&&_.alphaToCoverage===!1,alphaMap:ie,alphaTest:ae,alphaHash:Ce,combine:_.combine,mapUv:Ne&&d(_.map.channel),aoMapUv:Kt&&d(_.aoMap.channel),lightMapUv:Dt&&d(_.lightMap.channel),bumpMapUv:yn&&d(_.bumpMap.channel),normalMapUv:Mt&&d(_.normalMap.channel),displacementMapUv:mi&&d(_.displacementMap.channel),emissiveMapUv:Ht&&d(_.emissiveMap.channel),metalnessMapUv:Dn&&d(_.metalnessMap.channel),roughnessMapUv:On&&d(_.roughnessMap.channel),anisotropyMapUv:Be&&d(_.anisotropyMap.channel),clearcoatMapUv:E&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:re&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(_.sheenRoughnessMap.channel),specularMapUv:$&&d(_.specularMap.channel),specularColorMapUv:oe&&d(_.specularColorMap.channel),specularIntensityMapUv:C&&d(_.specularIntensityMap.channel),transmissionMapUv:J&&d(_.transmissionMap.channel),thicknessMapUv:Y&&d(_.thicknessMap.channel),alphaMapUv:ie&&d(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Mt||Fn),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Ne||ie),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&Mt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:fe,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:O.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ne&&_.map.isVideoTexture===!0&&Xe.getTransfer(_.map.colorSpace)===ot,decodeVideoTextureEmissive:Ht&&_.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(_.emissiveMap.colorSpace)===ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===bn,flipSided:_.side===Jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:He&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&_.extensions.multiDraw===!0||Et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function x(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)v.push(U),v.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(p(v,_),m(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function p(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapPMREM),_.push(v.envMapMaxLod),_.push(v.envMapSize),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.diffuseRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.numSunLights),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numSunLightShadows),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.numLightProbeGrids),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function m(_,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function S(_){let v=f[_.type],U;if(v){let R=wi[v];U=xc.clone(R.uniforms)}else U=_.uniforms;return U}function T(_,v){let U=u.get(v);return U!==void 0?++U.usedTimes:(U=new dy(i,v,_,s),c.push(U),u.set(v,U)),U}function M(_){if(--_.usedTimes===0){let v=c.indexOf(_);c[v]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:S,acquireProgram:T,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:w}}function _y(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function xy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ip(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,x,p,m){let S=i[e];return S===void 0?(S={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:m},i[e]=S):(S.id=f.id,S.object=f,S.geometry=d,S.material=g,S.materialVariant=a(f),S.groupOrder=x,S.renderOrder=f.renderOrder,S.z=p,S.group=m),e++,S}function l(f,d,g,x,p,m,S){S.reversedDepth===!0&&(p=-p);let T=o(f,d,g,x,p,m);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(f,d,g,x,p,m){let S=o(f,d,g,x,p,m);g.transmission>0?n.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function u(f,d){t.length>1&&t.sort(f||xy),n.length>1&&n.sort(d||Ip),s.length>1&&s.sort(d||Ip)}function h(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function vy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Pp,i.set(n,[a])):s>=r.length?(a=new Pp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function yy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new ye};break;case"SpotLight":t={position:new L,direction:new L,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function My(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Sy=0;function by(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wy(i){let e=new yy,t=My(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Le,a=new Le;function o(c){let u=0,h=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,S=0,T=0,M=0,A=0,w=0,_=0,v=0,U=0,R=0;c.sort(by);for(let O=0,G=c.length;O<G;O++){let I=c[O],D=I.color,B=I.intensity,z=I.distance,ee=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===_s?ee=I.shadow.map.texture:ee=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=D.r*B,h+=D.g*B,f+=D.b*B;else if(I.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(I.sh.coefficients[k],B);R++}else if(I.isSunLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=ee;let fe=q.getViewportCount();for(let Re=0;Re<fe;Re++)n.sunShadowMatrix[x+Re]=q.getMatrix(Re),n.sunShadowCascade[x+Re]=q._cascadeData[Re];x+=fe,g++}n.sun[d]=k,d++}else if(I.isDirectionalLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=ee,n.directionalShadowMatrix[p]=I.shadow.matrix,A++}n.directional[p]=k,p++}else if(I.isSpotLight){let k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(D).multiplyScalar(B),k.distance=z,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,n.spot[S]=k;let q=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,q.updateMatrices(I),I.castShadow&&U++),n.spotLightMatrix[S]=q.matrix,I.castShadow){let Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,n.spotShadow[S]=Q,n.spotShadowMap[S]=ee,_++}S++}else if(I.isRectAreaLight){let k=e.get(I);k.color.copy(D).multiplyScalar(B),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=k,T++}else if(I.isPointLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let q=I.shadow,Q=t.get(I);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=ee,n.pointShadowMatrix[m]=I.shadow.matrix,w++}n.point[m]=k,m++}else if(I.isHemisphereLight){let k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(B),k.groundColor.copy(I.groundColor).multiplyScalar(B),n.hemi[M]=k,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.sunLength!==d||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==S||P.rectAreaLength!==T||P.hemiLength!==M||P.numSunShadows!==g||P.numDirectionalShadows!==A||P.numPointShadows!==w||P.numSpotShadows!==_||P.numSpotMaps!==v||P.numLightProbes!==R)&&(n.sun.length=d,n.directional.length=p,n.spot.length=S,n.rectArea.length=T,n.point.length=m,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+v-U,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=R,P.sunLength=d,P.directionalLength=p,P.pointLength=m,P.spotLength=S,P.rectAreaLength=T,P.hemiLength=M,P.numSunShadows=g,P.numDirectionalShadows=A,P.numPointShadows=w,P.numSpotShadows=_,P.numSpotMaps=v,P.numLightProbes=R,n.version=Sy++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0,p=0,m=u.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let M=c[S];if(M.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),h++}else if(M.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(M.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Lp(i){let e=new wy(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ty(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Lp(i),e.set(s,[o])):r>=a.length?(o=new Lp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ey=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ry=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Cy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Np=new Le,ro=new L,ch=new L;function Iy(i,e,t){let n=new ds,s=new ve,r=new ve,a=new tt,o=new _l,l=new xl,c={},u=t.maxTextureSize,h={[yi]:Jt,[Jt]:yi,[bn]:bn},f=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Ay,fragmentShader:Ey}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new _t;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ke(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ka;let m=this.type;this.render=function(w,_,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Ad&&(Ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ka);let U=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending($s),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let G=m!==this.type;G&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(D=>D.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,D=w.length;I<D;I++){let B=w[I],z=B.shadow;if(z===void 0){Ae("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let ee=z.getFrameExtents();s.multiply(ee),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,z.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=k,z.map===null||G===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===kr){if(B.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new fn(s.x,s.y,{format:_s,type:Ln,minFilter:wt,magFilter:wt,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new Vi(s.x,s.y,Pn),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Bi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=bt,z.map.depthTexture.magFilter=bt}else B.isPointLight?(z.map=new oo(s.x),z.map.depthTexture=new Na(s.x,oi)):(z.map=new fn(s.x,s.y),z.map.depthTexture=new Vi(s.x,s.y,oi)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Bi,this.type===Ka?(z.map.depthTexture.compareFunction=k?Gu:Hu,z.map.depthTexture.minFilter=wt,z.map.depthTexture.magFilter=wt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=bt,z.map.depthTexture.magFilter=bt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,v);let Q=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:v.layers;for(let fe=0;fe<q;fe++){let Re=z.getCamera(fe);if(B.isPointLight){let Z=z.camera,se=z.matrix,xe=B.distance||Z.far;xe!==Z.far&&(Z.far=xe,Z.updateProjectionMatrix()),ro.setFromMatrixPosition(B.matrixWorld),Z.position.copy(ro),ch.copy(Z.position),ch.add(Ry[fe]),Z.up.copy(Cy[fe]),Z.lookAt(ch),Z.updateMatrixWorld(),se.makeTranslation(-ro.x,-ro.y,-ro.z),Np.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Np,Z.coordinateSystem,Z.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(z.map),i.clear());let Z=z.getViewport(fe);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(a)}n=z.getFrustum(fe),M(_,v,Re,B,Q,this.type)}z.isPointLightShadow!==!0&&this.type===kr&&S(z,v),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(U,R,P)};function S(w,_){let v=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new fn(s.x,s.y,{format:_s,type:Ln}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,v,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,v,d,x,null)}function T(w,_,v,U){let R=null,P=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)R=P;else if(R=v.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=R.uuid,G=_.uuid,I=c[O];I===void 0&&(I={},c[O]=I);let D=I[G];D===void 0&&(D=R.clone(),I[G]=D,_.addEventListener("dispose",A)),R=D}if(R.visible=_.visible,R.wireframe=_.wireframe,U===kr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=v}return R}function M(w,_,v,U,R,P){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===kr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let I=e.update(w),D=w.material;if(Array.isArray(D)){let B=I.groups;for(let z=0,ee=B.length;z<ee;z++){let k=B[z],q=D[k.materialIndex];if(q&&q.visible){let Q=T(w,q,U,P);w.onBeforeShadow(i,w,_,v,I,Q,k),i.renderBufferDirect(v,null,I,Q,w,k),w.onAfterShadow(i,w,_,v,I,Q,k)}}}else if(D.visible){let B=T(w,D,U,P);w.onBeforeShadow(i,w,_,v,I,B,null),i.renderBufferDirect(v,null,I,B,w,null),w.onAfterShadow(i,w,_,v,I,B,null)}}let G=w.children;for(let I=0,D=G.length;I<D;I++)M(G[I],_,v,U,R,P)}function A(w){w.target.removeEventListener("dispose",A);for(let v in c){let U=c[v],R=w.target.uuid;R in U&&(U[R].dispose(),delete U[R])}}}function Py(i,e){function t(){let C=!1,J=new tt,Y=null,le=new tt(0,0,0,0);return{setMask:function(ie){Y!==ie&&!C&&(i.colorMask(ie,ie,ie,ie),Y=ie)},setLocked:function(ie){C=ie},setClear:function(ie,ae,Ce,He,ne){ne===!0&&(ie*=He,ae*=He,Ce*=He),J.set(ie,ae,Ce,He),le.equals(J)===!1&&(i.clearColor(ie,ae,Ce,He),le.copy(J))},reset:function(){C=!1,Y=null,le.set(-1,0,0,0)}}}function n(){let C=!1,J=!1,Y=null,le=null,ie=null;return{setReversed:function(ae){if(J!==ae){let Ce=e.get("EXT_clip_control");ae?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),J=ae;let He=ie;ie=null,this.setClear(He)}},getReversed:function(){return J},setTest:function(ae){ae?pe(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(ae){Y!==ae&&!C&&(i.depthMask(ae),Y=ae)},setFunc:function(ae){if(J&&(ae=cp[ae]),le!==ae){switch(ae){case Jo:i.depthFunc(i.NEVER);break;case jo:i.depthFunc(i.ALWAYS);break;case Qo:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case el:i.depthFunc(i.EQUAL);break;case tl:i.depthFunc(i.GEQUAL);break;case nl:i.depthFunc(i.GREATER);break;case il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=ae}},setLocked:function(ae){C=ae},setClear:function(ae){ie!==ae&&(ie=ae,J&&(ae=1-ae),i.clearDepth(ae))},reset:function(){C=!1,Y=null,le=null,ie=null,J=!1}}}function s(){let C=!1,J=null,Y=null,le=null,ie=null,ae=null,Ce=null,He=null,ne=null;return{setTest:function(Pe){C||(Pe?pe(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Pe){J!==Pe&&!C&&(i.stencilMask(Pe),J=Pe)},setFunc:function(Pe,Ve,me){(Y!==Pe||le!==Ve||ie!==me)&&(i.stencilFunc(Pe,Ve,me),Y=Pe,le=Ve,ie=me)},setOp:function(Pe,Ve,me){(ae!==Pe||Ce!==Ve||He!==me)&&(i.stencilOp(Pe,Ve,me),ae=Pe,Ce=Ve,He=me)},setLocked:function(Pe){C=Pe},setClear:function(Pe){ne!==Pe&&(i.clearStencil(Pe),ne=Pe)},reset:function(){C=!1,J=null,Y=null,le=null,ie=null,ae=null,Ce=null,He=null,ne=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,g=[],x=null,p=!1,m=null,S=null,T=null,M=null,A=null,w=null,_=null,v=new ye(0,0,0),U=0,R=!1,P=null,O=null,G=null,I=null,D=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ee=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=ee>=1):k.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=ee>=2);let q=null,Q={},fe=i.getParameter(i.SCISSOR_BOX),Re=i.getParameter(i.VIEWPORT),Z=new tt().fromArray(fe),se=new tt().fromArray(Re);function xe(C,J,Y,le){let ie=new Uint8Array(4),ae=i.createTexture();i.bindTexture(C,ae),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<Y;Ce++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(J+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return ae}let Ee={};Ee[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(br),yn(!1),Mt(bu),pe(i.CULL_FACE),Kt($s);function pe(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Oe(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function Et(C,J){return f[C]!==J?(i.bindFramebuffer(C,J),f[C]=J,C===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=J),C===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=J),!0):!1}function Ne(C,J){let Y=g,le=!1;if(C){Y=d.get(J),Y===void 0&&(Y=[],d.set(J,Y));let ie=C.textures;if(Y.length!==ie.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,Ce=ie.length;ae<Ce;ae++)Y[ae]=i.COLOR_ATTACHMENT0+ae;Y.length=ie.length,le=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,le=!0);le&&i.drawBuffers(Y)}function it(C){return x!==C?(i.useProgram(C),x=C,!0):!1}let at={[Js]:i.FUNC_ADD,[Rd]:i.FUNC_SUBTRACT,[Cd]:i.FUNC_REVERSE_SUBTRACT};at[Id]=i.MIN,at[Pd]=i.MAX;let je={[Ld]:i.ZERO,[Nd]:i.ONE,[Ud]:i.SRC_COLOR,[Au]:i.SRC_ALPHA,[kd]:i.SRC_ALPHA_SATURATE,[Bd]:i.DST_COLOR,[Od]:i.DST_ALPHA,[Dd]:i.ONE_MINUS_SRC_COLOR,[Eu]:i.ONE_MINUS_SRC_ALPHA,[zd]:i.ONE_MINUS_DST_COLOR,[Fd]:i.ONE_MINUS_DST_ALPHA,[Vd]:i.CONSTANT_COLOR,[Hd]:i.ONE_MINUS_CONSTANT_COLOR,[Gd]:i.CONSTANT_ALPHA,[Wd]:i.ONE_MINUS_CONSTANT_ALPHA};function Kt(C,J,Y,le,ie,ae,Ce,He,ne,Pe){if(C===$s){p===!0&&(Oe(i.BLEND),p=!1);return}if(p===!1&&(pe(i.BLEND),p=!0),C!==Ed){if(C!==m||Pe!==R){if((S!==Js||A!==Js)&&(i.blendEquation(i.FUNC_ADD),S=Js,A=Js),Pe)switch(C){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mn:i.blendFunc(i.ONE,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:De("WebGLState: Invalid blending: ",C);break}else switch(C){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wu:De("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tu:De("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:De("WebGLState: Invalid blending: ",C);break}T=null,M=null,w=null,_=null,v.set(0,0,0),U=0,m=C,R=Pe}return}ie=ie||J,ae=ae||Y,Ce=Ce||le,(J!==S||ie!==A)&&(i.blendEquationSeparate(at[J],at[ie]),S=J,A=ie),(Y!==T||le!==M||ae!==w||Ce!==_)&&(i.blendFuncSeparate(je[Y],je[le],je[ae],je[Ce]),T=Y,M=le,w=ae,_=Ce),(He.equals(v)===!1||ne!==U)&&(i.blendColor(He.r,He.g,He.b,ne),v.copy(He),U=ne),m=C,R=!1}function Dt(C,J){C.side===bn?Oe(i.CULL_FACE):pe(i.CULL_FACE);let Y=C.side===Jt;J&&(Y=!Y),yn(Y),C.blending===gs&&C.transparent===!1?Kt($s):Kt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let le=C.stencilWrite;o.setTest(le),le&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ht(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function yn(C){P!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),P=C)}function Mt(C){C!==wd?(pe(i.CULL_FACE),C!==O&&(C===bu?i.cullFace(i.BACK):C===Td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),O=C}function mi(C){C!==G&&(z&&i.lineWidth(C),G=C)}function Ht(C,J,Y){C?(pe(i.POLYGON_OFFSET_FILL),(I!==J||D!==Y)&&(I=J,D=Y,a.getReversed()&&(J=-J,Y=-Y),i.polygonOffset(J,Y))):Oe(i.POLYGON_OFFSET_FILL)}function Dn(C){C?pe(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function On(C){C===void 0&&(C=i.TEXTURE0+B-1),q!==C&&(i.activeTexture(C),q=C)}function Fn(C,J,Y){Y===void 0&&(q===null?Y=i.TEXTURE0+B-1:Y=q);let le=Q[Y];le===void 0&&(le={type:void 0,texture:void 0},Q[Y]=le),(le.type!==C||le.texture!==J)&&(q!==Y&&(i.activeTexture(Y),q=Y),i.bindTexture(C,J||Ee[C]),le.type=C,le.texture=J)}function F(){let C=Q[q];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Bn(){try{i.compressedTexImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function vt(){try{i.texSubImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function de(){try{i.texSubImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function Be(){try{i.texStorage2D(...arguments)}catch(C){De("WebGLState:",C)}}function E(){try{i.texStorage3D(...arguments)}catch(C){De("WebGLState:",C)}}function y(){try{i.texImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function H(){try{i.texImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function te(C){return h[C]!==void 0?h[C]:i.getParameter(C)}function j(C,J){h[C]!==J&&(i.pixelStorei(C,J),h[C]=J)}function re(C){Z.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function ue(C){se.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),se.copy(C))}function K(C,J){let Y=c.get(J);Y===void 0&&(Y=new WeakMap,c.set(J,Y));let le=Y.get(C);le===void 0&&(le=i.getUniformBlockIndex(J,C.name),i.uniformBlockBinding(J,le,le),Y.set(C,le))}function $(C,J,Y){let ie=c.get(J).get(C);l[ie]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,Y),l[ie]=Y)}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,Q={},f={},l={},d=new WeakMap,g=[],x=null,p=!1,m=null,S=null,T=null,M=null,A=null,w=null,_=null,v=new ye(0,0,0),U=0,R=!1,P=null,O=null,G=null,I=null,D=null,Z.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:Oe,bindFramebuffer:Et,drawBuffers:Ne,useProgram:it,setBlending:Kt,setMaterial:Dt,setFlipSided:yn,setCullFace:Mt,setLineWidth:mi,setPolygonOffset:Ht,setScissorTest:Dn,activeTexture:On,bindTexture:Fn,unbindTexture:F,compressedTexImage2D:Bn,compressedTexImage3D:xt,texImage2D:y,texImage3D:H,pixelStorei:j,getParameter:te,updateUBOMapping:K,uniformBlockBinding:$,texStorage2D:Be,texStorage3D:E,texSubImage2D:vt,texSubImage3D:de,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Ue,scissor:re,viewport:ue,reset:oe}}function Ly(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap,h=new Set,f,d=new WeakMap,g=new Set,x=new FinalizationRegistry(E=>g.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,y){return p?new OffscreenCanvas(E,y):Ar("canvas")}function S(E,y,H){let te=1,j=Be(E);if((j.width>H||j.height>H)&&(te=H/Math.max(j.width,j.height)),te<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let re=Math.floor(te*j.width),ue=Math.floor(te*j.height);f===void 0&&(f=m(re,ue));let K=y?m(re,ue):f;return K.width=re,K.height=ue,K.getContext("2d").drawImage(E,0,0,re,ue),Ae("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+re+"x"+ue+")."),K}else return"data"in E&&Ae("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function T(E){return E.generateMipmaps}function M(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,y,H,te,j,re=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ue;te&&(ue=e.get("EXT_texture_norm16"),ue||Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=y;if(y===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8),H===i.UNSIGNED_SHORT&&ue&&(K=ue.R16_EXT),H===i.SHORT&&ue&&(K=ue.R16_SNORM_EXT)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),y===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8),H===i.UNSIGNED_SHORT&&ue&&(K=ue.RG16_EXT),H===i.SHORT&&ue&&(K=ue.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),y===i.RGB&&(H===i.UNSIGNED_SHORT&&ue&&(K=ue.RGB16_EXT),H===i.SHORT&&ue&&(K=ue.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),y===i.RGBA){let $=re?Ma:Xe.getTransfer(j);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=$===ot?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ue&&(K=ue.RGBA16_EXT),H===i.SHORT&&ue&&(K=ue.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(E,y){let H;return E?y===null||y===oi||y===er?H=i.DEPTH24_STENCIL8:y===Pn?H=i.DEPTH32F_STENCIL8:y===Gr&&(H=i.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===oi||y===er?H=i.DEPTH_COMPONENT24:y===Pn?H=i.DEPTH_COMPONENT32F:y===Gr&&(H=i.DEPTH_COMPONENT16),H}function v(E,y){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==bt&&E.minFilter!==wt?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function U(E){let y=new WeakRef(E);n.get(E).__ref=y,g.add(y),x.register(E,y,y)}function R(E){let y=n.get(E).__ref;y!==void 0&&(g.delete(y),x.unregister(y))}function P(E){G(E.target)}function O(E){I(E.target)}function G(E){E.removeEventListener("dispose",P),R(E),B(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&h.delete(E)}function I(E){E.removeEventListener("dispose",O),R(E),ee(E)}function D(){for(let E of g){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?I(y):G(y))}g.clear(),h.clear()}function B(E){let y=n.get(E);if(y.__webglInit===void 0)return;let H=E.source,te=d.get(H);if(te){let j=te[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(E),Object.keys(te).length===0&&d.delete(H)}n.remove(E)}function z(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let H=E.source,te=d.get(H);delete te[y.__cacheKey],a.memory.textures--}function ee(E){let y=n.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let H=E.depthTexture;if(H&&H.renderTarget===E&&G(H),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let re=0;re<y.__webglFramebuffer[j].length;re++)i.deleteFramebuffer(y.__webglFramebuffer[j][re]);else i.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)i.deleteFramebuffer(y.__webglFramebuffer[j]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let te=E.textures;for(let j=0,re=te.length;j<re;j++){let ue=n.get(te[j]);ue.__webglTexture&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),n.remove(te[j])}n.remove(E)}let k=0;function q(){k=0}function Q(){return k}function fe(E){k=E}function Re(){let E=k;return E>=s.maxTextures&&Ae("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,E}function Z(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function se(E,y){let H=n.get(E);if(E.isVideoTexture&&Ot(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&H.__version!==E.version){let te=E.image;if(te===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(H,E,y);return}}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function xe(E,y){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){Dt(H,E,y);return}else E.isExternalTexture&&(H.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function Ee(E,y){let H=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){Dt(H,E,y);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function pe(E,y){let H=n.get(E);if(E.version>0&&H.__version!==E.version){yn(H,E,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}let Oe={[ti]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[wr]:i.MIRRORED_REPEAT},Et={[bt]:i.NEAREST,[Ll]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[wt]:i.LINEAR,[Hr]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},Ne={[tp]:i.NEVER,[Wu]:i.ALWAYS,[np]:i.LESS,[Hu]:i.LEQUAL,[ip]:i.EQUAL,[Gu]:i.GEQUAL,[sp]:i.GREATER,[rp]:i.NOTEQUAL};function it(E,y){if(y.type===Pn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===wt||y.magFilter===Hr||y.magFilter===Qs||y.magFilter===qn||y.minFilter===wt||y.minFilter===Hr||y.minFilter===Qs||y.minFilter===qn)&&Ae("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Oe[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Oe[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Oe[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Et[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Et[y.minFilter]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ne[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===bt||y.minFilter!==Qs&&y.minFilter!==qn||y.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function at(E,y){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",P),U(y));let te=y.source,j=d.get(te);j===void 0&&(j={},d.set(te,j));let re=Z(y);if(re!==E.__cacheKey){j[re]===void 0&&(j[re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),j[re].usedTimes++;let ue=j[E.__cacheKey];ue!==void 0&&(j[E.__cacheKey].usedTimes--,ue.usedTimes===0&&z(y)),E.__cacheKey=re,E.__webglTexture=j[re].texture}return H}function je(E,y,H){return Math.floor(Math.floor(E/H)/y)}function Kt(E,y,H,te){let re=E.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,H,te,y.data);else{re.sort((C,J)=>C.start-J.start);let ue=0;for(let C=1;C<re.length;C++){let J=re[ue],Y=re[C],le=J.start+J.count,ie=je(Y.start,y.width,4),ae=je(J.start,y.width,4);Y.start<=le+1&&ie===ae&&je(Y.start+Y.count-1,y.width,4)===ie?J.count=Math.max(J.count,Y.start+Y.count-J.start):(++ue,re[ue]=Y)}re.length=ue+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let C=0,J=re.length;C<J;C++){let Y=re[C],le=Math.floor(Y.start/4),ie=Math.ceil(Y.count/4),ae=le%y.width,Ce=Math.floor(le/y.width),He=ie,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,ae,Ce,He,ne,H,te,y.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function Dt(E,y,H){let te=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(te=i.TEXTURE_3D);let j=at(E,y),re=y.source;t.bindTexture(te,E.__webglTexture,i.TEXTURE0+H);let ue=n.get(re);if(re.version!==ue.__version||j===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ne=Xe.getPrimaries(Xe.workingColorSpace),Pe=y.colorSpace===Ki?null:Xe.getPrimaries(y.colorSpace),Ve=y.colorSpace===Ki||ne===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let $=S(y.image,!1,s.maxTextureSize);$=Ue(y,$);let oe=r.convert(y.format,y.colorSpace),C=r.convert(y.type),J=w(y.internalFormat,oe,C,y.normalized,y.colorSpace,y.isVideoTexture);it(te,y);let Y,le=y.mipmaps,ie=y.isVideoTexture!==!0,ae=ue.__version===void 0||j===!0,Ce=re.dataReady,He=v(y,$);if(y.isDepthTexture)J=_(y.format===Zi,y.type),ae&&(ie?t.texStorage2D(i.TEXTURE_2D,1,J,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,J,$.width,$.height,0,oe,C,null));else if(y.isDataTexture)if(le.length>0){ie&&ae&&t.texStorage2D(i.TEXTURE_2D,He,J,le[0].width,le[0].height);for(let ne=0,Pe=le.length;ne<Pe;ne++)Y=le[ne],ie?Ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,oe,C,Y.data):t.texImage2D(i.TEXTURE_2D,ne,J,Y.width,Y.height,0,oe,C,Y.data);y.generateMipmaps=!1}else ie?(ae&&t.texStorage2D(i.TEXTURE_2D,He,J,$.width,$.height),Ce&&Kt(y,$,oe,C)):t.texImage2D(i.TEXTURE_2D,0,J,$.width,$.height,0,oe,C,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ie&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,J,le[0].width,le[0].height,$.depth);for(let ne=0,Pe=le.length;ne<Pe;ne++)if(Y=le[ne],y.format!==Yn)if(oe!==null)if(ie){if(Ce)if(y.layerUpdates.size>0){let Ve=nh(Y.width,Y.height,y.format,y.type);for(let me of y.layerUpdates){let ct=Y.data.subarray(me*Ve/Y.data.BYTES_PER_ELEMENT,(me+1)*Ve/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,me,Y.width,Y.height,1,oe,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Y.width,Y.height,$.depth,oe,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,J,Y.width,Y.height,$.depth,0,Y.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Y.width,Y.height,$.depth,oe,C,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,J,Y.width,Y.height,$.depth,0,oe,C,Y.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ie&&ae&&t.texStorage2D(i.TEXTURE_2D,He,J,le[0].width,le[0].height);for(let ne=0,Pe=le.length;ne<Pe;ne++)Y=le[ne],y.format!==Yn?oe!==null?ie?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,oe,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,J,Y.width,Y.height,0,Y.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?Ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,oe,C,Y.data):t.texImage2D(i.TEXTURE_2D,ne,J,Y.width,Y.height,0,oe,C,Y.data)}else if(y.isDataArrayTexture)if(ie){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,He,J,$.width,$.height,$.depth),Ce)if(y.layerUpdates.size>0){let ne=nh($.width,$.height,y.format,y.type);for(let Pe of y.layerUpdates){let Ve=$.data.subarray(Pe*ne/$.data.BYTES_PER_ELEMENT,(Pe+1)*ne/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,$.width,$.height,1,oe,C,Ve)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,oe,C,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,J,$.width,$.height,$.depth,0,oe,C,$.data);else if(y.isData3DTexture)ie?(ae&&t.texStorage3D(i.TEXTURE_3D,He,J,$.width,$.height,$.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,oe,C,$.data)):t.texImage3D(i.TEXTURE_3D,0,J,$.width,$.height,$.depth,0,oe,C,$.data);else if(y.isFramebufferTexture){if(ae)if(ie)t.texStorage2D(i.TEXTURE_2D,He,J,$.width,$.height);else{let ne=$.width,Pe=$.height;for(let Ve=0;Ve<He;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,J,ne,Pe,0,oe,C,null),ne>>=1,Pe>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),$.parentNode!==ne){ne.appendChild($),h.add(y),ne.onpaint=Pe=>{let Ve=Pe.changedElements;for(let me of h)Ve.includes(me.image)&&(me.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let Ve=i.RGBA,me=i.RGBA,ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ve,me,ct,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(ie&&ae){let ne=Be(le[0]);t.texStorage2D(i.TEXTURE_2D,He,J,ne.width,ne.height)}for(let ne=0,Pe=le.length;ne<Pe;ne++)Y=le[ne],ie?Ce&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,oe,C,Y):t.texImage2D(i.TEXTURE_2D,ne,J,oe,C,Y);y.generateMipmaps=!1}else if(ie){if(ae){let ne=Be($);t.texStorage2D(i.TEXTURE_2D,He,J,ne.width,ne.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,C,$)}else t.texImage2D(i.TEXTURE_2D,0,J,oe,C,$);T(y)&&y.mipmapsAutoUpdate===!0&&M(te),ue.__version=re.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function yn(E,y,H){if(y.image.length!==6)return;let te=at(E,y),j=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+H);let re=n.get(j);if(j.version!==re.__version||te===!0){t.activeTexture(i.TEXTURE0+H);let ue=Xe.getPrimaries(Xe.workingColorSpace),K=y.colorSpace===Ki?null:Xe.getPrimaries(y.colorSpace),$=y.colorSpace===Ki||ue===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let oe=y.isCompressedTexture||y.image[0].isCompressedTexture,C=y.image[0]&&y.image[0].isDataTexture,J=[];for(let me=0;me<6;me++)!oe&&!C?J[me]=S(y.image[me],!0,s.maxCubemapSize):J[me]=C?y.image[me].image:y.image[me],J[me]=Ue(y,J[me]);let Y=J[0],le=r.convert(y.format,y.colorSpace),ie=r.convert(y.type),ae=w(y.internalFormat,le,ie,y.normalized,y.colorSpace),Ce=y.isVideoTexture!==!0,He=re.__version===void 0||te===!0,ne=j.dataReady,Pe=v(y,Y);it(i.TEXTURE_CUBE_MAP,y);let Ve;if(y.isDepthTexture){if(ae=_(y.format===Zi,y.type),He)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ae,Y.width,Y.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ae,Y.width,Y.height,0,le,ie,null)}else if(oe){Ce&&He&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,ae,Y.width,Y.height);for(let me=0;me<6;me++){Ve=J[me].mipmaps;for(let ct=0;ct<Ve.length;ct++){let Gt=Ve[ct];y.format!==Yn?le!==null?Ce?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ct,0,0,Gt.width,Gt.height,le,Gt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ct,ae,Gt.width,Gt.height,0,Gt.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ct,0,0,Gt.width,Gt.height,le,ie,Gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ct,ae,Gt.width,Gt.height,0,le,ie,Gt.data)}}}else{if(Ve=y.mipmaps,Ce&&He){Ve.length>0&&Pe++;let me=Be(J[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,ae,me.width,me.height)}for(let me=0;me<6;me++)if(C){Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,J[me].width,J[me].height,le,ie,J[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ae,J[me].width,J[me].height,0,le,ie,J[me].data);for(let ct=0;ct<Ve.length;ct++){let is=Ve[ct].image[me].image;Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ct+1,0,0,is.width,is.height,le,ie,is.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ct+1,ae,is.width,is.height,0,le,ie,is.data)}}else{Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,le,ie,J[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,ae,le,ie,J[me]);for(let ct=0;ct<Ve.length;ct++){let Gt=Ve[ct];Ce?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ct+1,0,0,le,ie,Gt.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ct+1,ae,le,ie,Gt.image[me])}}}T(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),re.__version=j.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Mt(E,y,H,te,j,re){let ue=r.convert(H.format,H.colorSpace),K=r.convert(H.type),$=w(H.internalFormat,ue,K,H.normalized,H.colorSpace),oe=n.get(y),C=n.get(H);if(C.__renderTarget=y,!oe.__hasExternalTextures){let J=Math.max(1,y.width>>re),Y=Math.max(1,y.height>>re);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,re,$,J,Y,y.depth,0,ue,K,null):t.texImage2D(j,re,$,J,Y,0,ue,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),de(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,j,C.__webglTexture,0,vt(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,j,C.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function mi(E,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let te=y.depthTexture,j=te&&te.isDepthTexture?te.type:null,re=_(y.stencilBuffer,j),ue=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(y),re,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(y),re,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,re,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,E)}else{let te=y.textures;for(let j=0;j<te.length;j++){let re=te[j],ue=r.convert(re.format,re.colorSpace),K=r.convert(re.type),$=w(re.internalFormat,ue,K,re.normalized,re.colorSpace);de(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt(y),$,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt(y),$,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,$,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ht(E,y,H){let te=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(y.depthTexture);j.__renderTarget=y;let re=te?y.depthTexture.image[0]:y.depthTexture.image;(!j.__webglTexture||re.width!==y.width||re.height!==y.height)&&(re.width=y.width,re.height=y.height,y.depthTexture.needsUpdate=!0),te?pe(y.depthTexture,0):se(y.depthTexture,0);let ue=j.__webglTexture,K=vt(y),$=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,oe=y.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Bi)de(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,$,ue,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,oe,$,ue,0);else if(y.depthTexture.format===Zi)de(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,$,ue,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,oe,$,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dn(E){let y=n.get(E),H=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let te=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),te){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=te}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let te=0;te<6;te++)Ht(y.__webglFramebuffer[te],E,te);else E.texture.mipmaps.length>0?Ht(y.__webglFramebuffer[0],E,0):Ht(y.__webglFramebuffer,E,0);else if(H){y.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[te]),y.__webglDepthbuffer[te]===void 0)y.__webglDepthbuffer[te]=i.createRenderbuffer(),mi(y.__webglDepthbuffer[te],E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=y.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,re)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),mi(y.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function On(E,y,H){let te=n.get(E);y!==void 0&&Mt(te.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Dn(E)}function Fn(E){let y=E.texture,H=n.get(E),te=n.get(y);E.addEventListener("dispose",O),U(E);let j=E.textures,re=E.isWebGLCubeRenderTarget===!0,ue=j.length>1;if(ue||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=y.version,a.memory.textures++),re){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(y.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let $=0;$<y.mipmaps.length;$++)H.__webglFramebuffer[K][$]=i.createFramebuffer()}else H.__webglFramebuffer[K]=i.createFramebuffer()}else{if(y.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<y.mipmaps.length;K++)H.__webglFramebuffer[K]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ue)for(let K=0,$=j.length;K<$;K++){let oe=n.get(j[K]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&de(E)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let $=j[K];H.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let oe=r.convert($.format,$.colorSpace),C=r.convert($.type),J=w($.internalFormat,oe,C,$.normalized,$.colorSpace,E.isXRRenderTarget===!0),Y=vt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,J,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,H.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),mi(H.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),it(i.TEXTURE_CUBE_MAP,y);for(let K=0;K<6;K++)if(y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Mt(H.__webglFramebuffer[K][$],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else Mt(H.__webglFramebuffer[K],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let K=0,$=j.length;K<$;K++){let oe=j[K],C=n.get(oe),J=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,C.__webglTexture),it(J,oe),Mt(H.__webglFramebuffer,E,oe,i.COLOR_ATTACHMENT0+K,J,0),T(oe)&&M(J)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,te.__webglTexture),it(K,y),y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Mt(H.__webglFramebuffer[$],E,y,i.COLOR_ATTACHMENT0,K,$);else Mt(H.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,K,0);T(y)?M(K):y.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&Dn(E)}function F(E){let y=E.textures;for(let H=0,te=y.length;H<te;H++){let j=y[H];if(T(j)&&j.mipmapsAutoUpdate===!0){let re=A(E),ue=n.get(j).__webglTexture;t.bindTexture(re,ue),M(re),t.unbindTexture()}}}let Bn=[];function xt(E){if(E.samples>0){if(de(E)===!1){let y=E.textures,H=E.width,te=E.height,j=i.COLOR_BUFFER_BIT,re=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(E),K=y.length>1;if(K)for(let oe=0;oe<y.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let oe=0;oe<y.length;oe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[oe]);let C=n.get(y[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,H,te,0,0,H,te,j,i.NEAREST),l===!0&&(Bn.length=0,Bn.push(i.COLOR_ATTACHMENT0+oe),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Bn.push(re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let oe=0;oe<y.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,ue.__webglColorRenderbuffer[oe]);let C=n.get(y[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function vt(E){return Math.min(s.maxSamples,E.samples)}function de(E){let y=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ot(E){let y=a.render.frame;u.get(E)!==y&&(u.set(E,y),E.update())}function Ue(E,y){let H=E.colorSpace,te=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==hn&&H!==Ki&&(Xe.getTransfer(H)===ot?(te!==Yn||j!==wn)&&Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):De("WebGLTextures: Unsupported texture color space:",H)),y}function Be(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Re,this.resetTextureUnits=q,this.getTextureUnits=Q,this.setTextureUnits=fe,this.setTexture2D=se,this.setTexture2DArray=xe,this.setTexture3D=Ee,this.setTextureCube=pe,this.rebindTextures=On,this.setupRenderTarget=Fn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Dn,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=de,this.dispose=D}function Ny(i,e){function t(n,s=Ki){let r,a=Xe.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===Ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Du)return i.BYTE;if(n===Ou)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Nl)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===zu)return i.ALPHA;if(n===ku)return i.RGB;if(n===Yn)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Ol)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===_s)return i.RG;if(n===Bl)return i.RG_INTEGER;if(n===zl)return i.RGBA_INTEGER;if(n===Ja||n===ja||n===Qa||n===eo)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===Vl||n===Hl||n===Gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===to||n===Kl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wl||n===Xl)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ql)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yl)return r.COMPRESSED_R11_EAC;if(n===Zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===to)return r.COMPRESSED_RG11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$l||n===Jl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$l)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jl)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ql)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ec)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uc||n===hc||n===fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===uc)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===pc||n===no||n===mc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===no)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ua(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pt({vertexShader:Uy,fragmentShader:Dy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new rn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends ni{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new gh,m={},S=t.getContextAttributes(),T=null,M=null,A=[],w=[],_=new ve,v=null,U=null,R=new Ct;R.viewport=new tt;let P=new Ct;P.viewport=new tt;let O=[R,P],G=new Tl,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let se=A[Z];return se===void 0&&(se=new Cr,A[Z]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Z){let se=A[Z];return se===void 0&&(se=new Cr,A[Z]=se),se.getGripSpace()},this.getHand=function(Z){let se=A[Z];return se===void 0&&(se=new Cr,A[Z]=se),se.getHandSpace()};function B(Z){let se=w.indexOf(Z.inputSource);if(se===-1)return;let xe=A[se];xe!==void 0&&(xe.update(Z.inputSource,Z.frame,c||a),xe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",ee);for(let Z=0;Z<A.length;Z++){let se=w[Z];se!==null&&(w[Z]=null,A[Z].disconnect(se))}I=null,D=null,p.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(T),d=null,f=null,h=null,s=null,M=null,Re.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(_.width,_.height,!1),U!==null){let Z=U.camera;Z.fov=U.fov,Z.zoom=U.zoom,Z.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",ee),S.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ee=null,pe=null;S.depth&&(pe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=S.stencil?Zi:Bi,Ee=S.stencil?er:oi);let Oe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Oe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new fn(f.textureWidth,f.textureHeight,{format:Yn,type:wn,depthTexture:new Vi(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new fn(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Re.setContext(s),Re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ee(Z){for(let se=0;se<Z.removed.length;se++){let xe=Z.removed[se],Ee=w.indexOf(xe);Ee>=0&&(w[Ee]=null,A[Ee].disconnect(xe))}for(let se=0;se<Z.added.length;se++){let xe=Z.added[se],Ee=w.indexOf(xe);if(Ee===-1){for(let Oe=0;Oe<A.length;Oe++)if(Oe>=w.length){w.push(xe),Ee=Oe;break}else if(w[Oe]===null){w[Oe]=xe,Ee=Oe;break}if(Ee===-1)break}let pe=A[Ee];pe&&pe.connect(xe)}}function k(Z,se){se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let se=Z.near,xe=Z.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),G.near=P.near=R.near=se,G.far=P.far=R.far=xe,(I!==G.near||D!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),I=G.near,D=G.far),G.layers.mask=Z.layers.mask|6,R.layers.mask=G.layers.mask&-5,P.layers.mask=G.layers.mask&-3;let Ee=Z.parent,pe=G.cameras;k(G,Ee);for(let Oe=0;Oe<pe.length;Oe++)k(pe[Oe],Ee);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),U===null&&Z.isPerspectiveCamera&&(U={camera:Z,fov:Z.fov,zoom:Z.zoom}),q(Z,G,Ee)};function q(Z,se,xe){xe===null?Z.matrix.copy(se.matrixWorld):(Z.matrix.copy(xe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(se.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Gs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(G)},this.getCameraTexture=function(Z){return m[Z]};let Q=null;function fe(Z,se){if(u=se.getViewerPose(c||a),g=se,u!==null){let xe=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let Ee=!1;xe.length!==G.cameras.length&&(G.cameras.length=0,Ee=!0);for(let Ne=0;Ne<xe.length;Ne++){let it=xe[Ne],at=null;if(d!==null)at=d.getViewport(it);else{let Kt=h.getViewSubImage(f,it);at=Kt.viewport,Ne===0&&(e.setRenderTargetTextures(M,Kt.colorTexture,Kt.depthStencilTexture),e.setRenderTarget(M))}let je=O[Ne];je===void 0&&(je=new Ct,je.layers.enable(Ne),je.viewport=new tt,O[Ne]=je),je.matrix.fromArray(it.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(it.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(at.x,at.y,at.width,at.height),Ne===0&&(G.matrix.copy(je.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Ee===!0&&G.cameras.push(je)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Ne=h.getDepthInformation(xe[0]);Ne&&Ne.isValid&&Ne.texture&&p.init(Ne,s.renderState)}if(pe&&pe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Ne=0;Ne<xe.length;Ne++){let it=xe[Ne].camera;if(it){let at=m[it];at||(at=new Ua,m[it]=at);let je=h.getCameraImage(it);at.sourceTexture=je}}}}for(let xe=0;xe<A.length;xe++){let Ee=w[xe],pe=A[xe];Ee!==null&&pe!==void 0&&pe.update(Ee,se,c||a)}Q&&Q(Z,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let Re=new Up;Re.setAnimationLoop(fe),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}},Oy=new Le,Wp=new Fe;Wp.set(-1,0,0,0,1,0,0,0,1);function Fy(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Qu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,T,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,S,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Jt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Jt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let S=e.get(m),T=S.envMap,M=S.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Wp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function By(i,e,t,n){let s={},r={};function a(S,T){let M=T.program;n.uniformBlockBinding(S,M,s[S.id])}function o(S,T){let M=s[S.id];M===void 0&&(g(S),M=l(S),s[S.id]=M,S.addEventListener("dispose",p));let A=T.program;n.updateUBOMapping(S,A);let w=e.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){let T=i.createBuffer(),M=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],M=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,_=M.length;w<_;w++){let v=M[w];if(Array.isArray(v))for(let U=0,R=v.length;U<R;U++)u(v[U],w,U,A);else u(v,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,T,M,A){if(f(S,T,M,A)===!0){let w=S.__offset,_=S.value;if(Array.isArray(_)){let v=0;for(let U=0;U<_.length;U++){let R=_[U],P=x(R,!0);h(R,S.__data,v),v+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function h(S,T,M){typeof S=="number"||typeof S=="boolean"?T[M]=S:S.isMatrix3?(T[M]=S.elements[0],T[M+1]=S.elements[1],T[M+2]=S.elements[2],T[M+3]=0,T[M+4]=S.elements[3],T[M+5]=S.elements[4],T[M+6]=S.elements[5],T[M+7]=0,T[M+8]=S.elements[6],T[M+9]=S.elements[7],T[M+10]=S.elements[8],T[M+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-M),M):S.toArray(T,M)}function f(S,T,M,A){let w=S.value,_=T+"_"+M;if(Array.isArray(w)){A[_]===void 0&&(A[_]=[]);let v=A[_],U=!1;for(let R=0;R<w.length;R++)d(w[R],v,R)===!0&&(U=!0);return U}return d(w,A,_)}function d(S,T,M){if(T[M]===void 0)return typeof S=="number"||typeof S=="boolean"?T[M]=S:ArrayBuffer.isView(S)?T[M]=S.slice():T[M]=S.clone(),!0;{let A=T[M];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function g(S){let T=S.uniforms,M=0,A=16;for(let _=0,v=T.length;_<v;_++){let U=Array.isArray(T[_])?T[_]:[T[_]];for(let R=0,P=U.length;R<P;R++){let O=U[R],G=Array.isArray(O.value)?O.value:[O.value],I=Array.isArray(T[_])||Array.isArray(O.value),D=M;for(let z=0,ee=G.length;z<ee;z++){let k=G[z],q=x(k,I),Q=M%A,fe=Q%q.boundary,Re=Q+fe;M+=fe,Re!==0&&A-Re<q.storage&&(M+=A-Re),z===0&&(D=M),M+=q.storage}let B=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new B((M-D)/Float32Array.BYTES_PER_ELEMENT),O.__offset=D}}let w=M%A;return w>0&&(M+=A-w),S.__size=M,S.__cache={},this}function x(S,T){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):Ae("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(S){let T=S.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var zy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function ky(){return bi===null&&(bi=new Nr(zy,16,16,_s,Ln),bi.name="DFG_LUT",bi.minFilter=wt,bi.magFilter=wt,bi.wrapS=kn,bi.wrapT=kn,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var Mc=class{constructor(e={}){let{canvas:t=ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=wn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=d,p=new Set([zl,Bl,Fl]),m=new Set([wn,oi,Gr,er,Ul,Dl]),S=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,w=null,_=[],v=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,O=null,G=null,I=null,D=null;this._outputColorSpace=yt;let B=0,z=0,ee=null,k=-1,q=null,Q=new tt,fe=new tt,Re=null,Z=new ye(0),se=0,xe=t.width,Ee=t.height,pe=1,Oe=null,Et=null,Ne=new tt(0,0,xe,Ee),it=new tt(0,0,xe,Ee),at=!1,je=new ds,Kt=new ol,Dt=!1,yn=!1,Mt=new Le,mi=new L,Ht=new tt,Dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},On=!1;function Fn(){return ee===null?pe:1}let F=n;function Bn(b,N){return t.getContext(b,N)}let xt,vt,de,Ot,Ue,Be,E,y,H,te,j,re,ue,K,$,oe,C,J,Y,le,ie,ae,Ce;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",me,!1),F===null){let N="webgl2";if(F=Bn(N,b),F===null)throw Bn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(b){throw t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",me,!1),De("WebGLRenderer: "+b.message),b}function He(){xt=new Jx(F),xt.init(),ie=new Ny(F,xt),vt=new kx(F,xt,e,ie),de=new Py(F,xt),vt.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),G=F.createFramebuffer(),I=F.createFramebuffer(),D=F.createFramebuffer(),Ot=new ev(F),Ue=new _y,Be=new Ly(F,xt,de,Ue,vt,ie,Ot),E=new $x(R),y=new n0(F),ae=new Bx(F,y),H=new jx(F,y,Ot,ae),te=new nv(F,H,y,ae,Ot),J=new tv(F,vt,Be),$=new Vx(Ue),j=new gy(R,E,xt,vt,ae,$),re=new Fy(R,Ue),ue=new vy,K=new Ty(xt),C=new Fx(R,E,de,te,g,l),oe=new Iy(R,te,vt),Ce=new By(F,Ot,vt,de),Y=new zx(F,xt,Ot),le=new Qx(F,xt,Ot),Ot.programs=j.programs,R.capabilities=vt,R.extensions=xt,R.properties=Ue,R.renderLists=ue,R.shadowMap=oe,R.state=de,R.info=Ot}x!==wn&&(U=new sv(x,t.width,t.height,o,s,r));let ne=new _h(R,F);this.xr=ne,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=xt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=xt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(b){b!==void 0&&(pe=b,this.setSize(xe,Ee,!1))},this.getSize=function(b){return b.set(xe,Ee)},this.setSize=function(b,N,X=!0){if(ne.isPresenting){Ae("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=b,Ee=N,t.width=Math.floor(b*pe),t.height=Math.floor(N*pe),X===!0&&(t.style.width=b+"px",t.style.height=N+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(xe*pe,Ee*pe).floor()},this.setDrawingBufferSize=function(b,N,X){xe=b,Ee=N,pe=X,t.width=Math.floor(b*X),t.height=Math.floor(N*X),this.setViewport(0,0,b,N)},this.setEffects=function(b){if(x===wn){De("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let N=0;N<b.length;N++)if(b[N].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Q)},this.getViewport=function(b){return b.copy(Ne)},this.setViewport=function(b,N,X,V){b.isVector4?Ne.set(b.x,b.y,b.z,b.w):Ne.set(b,N,X,V),de.viewport(Q.copy(Ne).multiplyScalar(Fn()).round())},this.getScissor=function(b){return b.copy(it)},this.setScissor=function(b,N,X,V){b.isVector4?it.set(b.x,b.y,b.z,b.w):it.set(b,N,X,V),de.scissor(fe.copy(it).multiplyScalar(Fn()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(b){de.setScissorTest(at=b)},this.setOpaqueSort=function(b){Oe=b},this.setTransparentSort=function(b){Et=b},this.getClearColor=function(b){return b.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(b=!0,N=!0,X=!0){let V=0;if(b){let W=!1;if(ee!==null){let he=ee.texture.format;W=p.has(he)}if(W){let he=ee.texture.type,Me=m.has(he),ce=C.getClearColor(),_e=C.getClearAlpha(),Te=ce.r,ze=ce.g,Qe=ce.b;Me?(S[0]=Te,S[1]=ze,S[2]=Qe,S[3]=_e,F.clearBufferuiv(F.COLOR,0,S)):(T[0]=Te,T[1]=ze,T[2]=Qe,T[3]=_e,F.clearBufferiv(F.COLOR,0,T))}else V|=F.COLOR_BUFFER_BIT}N&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),O=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",me,!1),C.dispose(),ue.dispose(),K.dispose(),Be.dispose(),Ue.dispose(),E.dispose(),te.dispose(),H.dispose(),ae.dispose(),Ce.dispose(),j.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Sf),ne.removeEventListener("sessionend",bf),Is.stop()};function Pe(b){b.preventDefault(),Sa("WebGLRenderer: Context Lost."),P=!0}function Ve(){Sa("WebGLRenderer: Context Restored."),P=!1;let b=Ot.autoReset,N=oe.enabled,X=oe.autoUpdate,V=oe.needsUpdate,W=oe.type;He(),Ot.autoReset=b,oe.enabled=N,oe.autoUpdate=X,oe.needsUpdate=V,oe.type=W}function me(b){De("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ct(b){let N=b.target;N.removeEventListener("dispose",ct),Gt(N)}function Gt(b){is(b),Ue.remove(b)}function is(b){let N=Ue.get(b).programs;N!==void 0&&(N.forEach(function(X){j.releaseProgram(X)}),b.isShaderMaterial&&j.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,X,V,W,he){N===null&&(N=Dn);let Me=W.isMesh&&W.matrixWorld.determinantAffine()<0,ce=Vm(b,N,X,V,W);de.setMaterial(V,Me);let _e=X.index,Te=1;if(V.wireframe===!0){if(_e=H.getWireframeAttribute(X),_e===void 0)return;Te=2}let ze=X.drawRange,Qe=X.attributes.position,Se=ze.start*Te,et=(ze.start+ze.count)*Te;he!==null&&(Se=Math.max(Se,he.start*Te),et=Math.min(et,(he.start+he.count)*Te)),_e!==null?(Se=Math.max(Se,0),et=Math.min(et,_e.count)):Qe!=null&&(Se=Math.max(Se,0),et=Math.min(et,Qe.count));let Pt=et-Se;if(Pt<0||Pt===1/0)return;ae.setup(W,V,ce,X,_e);let mt,dt=Y;if(_e!==null&&(mt=y.get(_e),dt=le,dt.setIndex(mt)),W.isMesh)V.wireframe===!0?(de.setLineWidth(V.wireframeLinewidth*Fn()),dt.setMode(F.LINES)):dt.setMode(F.TRIANGLES);else if(W.isLine){let Qt=V.linewidth;Qt===void 0&&(Qt=1),de.setLineWidth(Qt*Fn()),W.isLineSegments?dt.setMode(F.LINES):W.isLineLoop?dt.setMode(F.LINE_LOOP):dt.setMode(F.LINE_STRIP)}else W.isPoints?dt.setMode(F.POINTS):W.isSprite&&dt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))dt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Qt=W._multiDrawStarts,be=W._multiDrawCounts,cn=W._multiDrawCount,st=_e?y.get(_e).bytesPerElement:1,Ps=Ue.get(V).currentProgram.getUniforms();for(let en=0;en<cn;en++)Ps.setValue(F,"_gl_DrawID",en),dt.render(Qt[en]/st,be[en])}else if(W.isInstancedMesh)dt.renderInstances(Se,Pt,W.count);else if(X.isInstancedBufferGeometry){let Qt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,be=Math.min(X.instanceCount,Qt);dt.renderInstances(Se,Pt,be)}else dt.render(Se,Pt)};function Mf(b,N,X,V){O!==null&&b.isNodeMaterial&&O.setObject(V,b),Dt===!0&&$.setState(b,X,!1),b.transparent===!0&&b.side===bn&&b.forceSinglePass===!1?(b.side=Jt,b.needsUpdate=!0,aa(b,N,V),b.side=yi,b.needsUpdate=!0,aa(b,N,V),b.side=bn):aa(b,N,V)}this.compile=function(b,N,X=null){X===null&&(X=b),O!==null&&O.renderStart(b,N,X),w=K.get(X),w.init(N),v.push(w),X.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),b!==X&&b.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),yn=this.localClippingEnabled,Dt=$.init(this.clippingPlanes,yn),Dt===!0&&$.setGlobalState(this.clippingPlanes,N),O!==null&&oe.render(w.state.shadowsArray,X,N);let V=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let he=W.material;if(he)if(Array.isArray(he))for(let Me=0;Me<he.length;Me++){let ce=he[Me];Mf(ce,X,N,W),V.add(ce)}else Mf(he,X,N,W),V.add(he)}),w=v.pop(),O!==null&&O.renderEnd(),V},this.compileAsync=function(b,N,X=null){let V=this.compile(b,N,X);return new Promise(W=>{function he(){if(V.forEach(function(Me){let _e=Ue.get(Me).currentProgram;(_e===void 0||_e.isReady())&&V.delete(Me)}),V.size===0){W(b);return}setTimeout(he,10)}xt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Oc=null;function zm(b){Oc&&Oc(b)}function Sf(){Is.stop()}function bf(){Is.start()}let Is=new Up;Is.setAnimationLoop(zm),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(b){Oc=b,ne.setAnimationLoop(b),b===null?Is.stop():Is.start()},ne.addEventListener("sessionstart",Sf),ne.addEventListener("sessionend",bf),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){De("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;O!==null&&O.renderStart(b,N);let X=ne.enabled===!0&&ne.isPresenting===!0,V=U!==null&&(ee===null||X)&&U.begin(R,ee);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(N),N=ne.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,N,ee),w=K.get(b,v.length),w.init(N),w.state.textureUnits=Be.getTextureUnits(),v.push(w),Mt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Kt.setFromArrayCamera(N):je.setFromProjectionMatrix(Mt,Vn,N.reversedDepth),yn=this.localClippingEnabled,Dt=$.init(this.clippingPlanes,yn),A=ue.get(b,_.length),A.init(),_.push(A),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Me=R.xr.getDepthSensingMesh();Me!==null&&Fc(Me,N,-1/0,R.sortObjects)}Fc(b,N,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(w.state.lightsArray),R.sortObjects===!0&&A.sort(Oe,Et),On=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,On&&C.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&$.beginShadows();let W=w.state.shadowsArray;if(oe.render(W,b,N),Dt===!0&&$.endShadows(),(V&&U.hasRenderPass())===!1){let Me=A.opaque,ce=A.transmissive;if(w.setupLights(),N.isArrayCamera){let _e=N.cameras;if(ce.length>0)for(let Te=0,ze=_e.length;Te<ze;Te++){let Qe=_e[Te];Tf(Me,ce,b,Qe)}On&&C.render(b);for(let Te=0,ze=_e.length;Te<ze;Te++){let Qe=_e[Te];wf(A,b,Qe,Qe.viewport)}}else ce.length>0&&Tf(Me,ce,b,N),On&&C.render(b),wf(A,b,N)}ee!==null&&z===0&&(Be.updateMultisampleRenderTarget(ee),Be.updateRenderTargetMipmap(ee)),V&&U.end(R),b.isScene===!0&&b.onAfterRender(R,b,N),ae.resetDefaultState(),k=-1,q=null,v.pop(),v.length>0?(w=v[v.length-1],Be.setTextureUnits(w.state.textureUnits),Dt===!0&&$.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,O!==null&&O.renderEnd()};function Fc(b,N,X,V){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let Me=N.isArrayCamera?Kt:je;if(!b.frustumCulled||b.intersectsFrustum(Me)){V&&Ht.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Mt);let ce=te.update(b),_e=b.material;_e.visible&&A.push(b,ce,_e,X,Ht.z,null,N)}}else if(b.isMesh||b.isLine||b.isPoints){let Me=N.isArrayCamera?Kt:je;if(!b.frustumCulled||b.intersectsFrustum(Me)){let ce=te.update(b),_e=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ht.copy(b.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Ht.copy(ce.boundingSphere.center)),Ht.applyMatrix4(b.matrixWorld).applyMatrix4(Mt)),Array.isArray(_e)){let Te=ce.groups;for(let ze=0,Qe=Te.length;ze<Qe;ze++){let Se=Te[ze],et=_e[Se.materialIndex];et&&et.visible&&A.push(b,ce,et,X,Ht.z,Se,N)}}else _e.visible&&A.push(b,ce,_e,X,Ht.z,null,N)}}}let he=b.children;for(let Me=0,ce=he.length;Me<ce;Me++)Fc(he[Me],N,X,V)}function wf(b,N,X,V){let{opaque:W,transmissive:he,transparent:Me}=b;w.setupLightsView(X),Dt===!0&&$.setGlobalState(R.clippingPlanes,X),V&&de.viewport(Q.copy(V)),W.length>0&&So(W,N,X),he.length>0&&So(he,N,X),Me.length>0&&So(Me,N,X),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Tf(b,N,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Se=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new fn(1,1,{generateMipmaps:!0,type:Se?Ln:wn,minFilter:qn,samples:Math.max(4,vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let he=w.state.transmissionRenderTarget[V.id],Me=V.viewport||Q;he.setSize(Me.z*R.transmissionResolutionScale,Me.w*R.transmissionResolutionScale);let ce=R.getRenderTarget(),_e=R.getActiveCubeFace(),Te=R.getActiveMipmapLevel();R.setRenderTarget(he),R.getClearColor(Z),se=R.getClearAlpha(),se<1&&R.setClearColor(16777215,.5),R.clear(),On&&C.render(X);let ze=R.toneMapping;R.toneMapping=Mi;let Qe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),Dt===!0&&$.setGlobalState(R.clippingPlanes,V),So(b,X,V),Be.updateMultisampleRenderTarget(he),Be.updateRenderTargetMipmap(he),xt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let et=0,Pt=N.length;et<Pt;et++){let mt=N[et],{object:dt,geometry:Qt,material:be,group:cn}=mt;if(be.side===bn&&dt.layers.test(V.layers)){let st=be.side;be.side=Jt,be.needsUpdate=!0,Af(dt,X,V,Qt,be,cn),be.side=st,be.needsUpdate=!0,Se=!0}}Se===!0&&(Be.updateMultisampleRenderTarget(he),Be.updateRenderTargetMipmap(he))}R.setRenderTarget(ce,_e,Te),R.setClearColor(Z,se),Qe!==void 0&&(V.viewport=Qe),R.toneMapping=ze}function So(b,N,X){let V=N.isScene===!0?N.overrideMaterial:null;for(let W=0,he=b.length;W<he;W++){let Me=b[W],{object:ce,geometry:_e,group:Te}=Me,ze=Me.material;ze.allowOverride===!0&&V!==null&&(ze=V),ce.layers.test(X.layers)&&Af(ce,N,X,_e,ze,Te)}}function Af(b,N,X,V,W,he){O!==null&&W.isNodeMaterial&&O.setObject(b,W),b.onBeforeRender(R,N,X,V,W,he),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(R,N,X,V,b,he),W.transparent===!0&&W.side===bn&&W.forceSinglePass===!1?(W.side=Jt,W.needsUpdate=!0,R.renderBufferDirect(X,N,V,W,b,he),W.side=yi,W.needsUpdate=!0,R.renderBufferDirect(X,N,V,W,b,he),W.side=bn):R.renderBufferDirect(X,N,V,W,b,he),b.onAfterRender(R,N,X,V,W,he)}function Ef(b){let N=0;for(let X of b)X.texture!==null&&N++;return N}function aa(b,N,X){N.isScene!==!0&&(N=Dn);let V=Ue.get(b),W=w.state.lights,he=w.state.shadowsArray,Me=W.state.version,ce=j.getParameters(b,W.state,he,N,X,w.state.lightProbeGridArray),_e=j.getProgramCacheKey(ce),Te=V.programs;V.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let ze=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;V.envMap=E.get(b.envMap||V.environment,ze),V.envMapRotation=V.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Te===void 0&&(b.addEventListener("dispose",ct),Te=new Map,V.programs=Te,V.programVariants=new Map);let Qe=Te.get(_e);if(Qe!==void 0){if(V.currentProgram===Qe&&V.lightsStateVersion===Me)return Cf(b,ce),Qe}else ce.uniforms=j.getUniforms(b),O!==null&&b.isNodeMaterial&&O.build(b,X,ce),b.onBeforeCompile(ce,R),Qe=j.acquireProgram(ce,_e),Te.set(_e,Qe),V.uniforms=ce.uniforms;let Se=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Se.clippingPlanes=$.uniform),Cf(b,ce),V.needsLights=Gm(b),V.lightsStateVersion=Me,V.needsLights&&(Se.ambientLightColor.value=W.state.ambient,Se.lightProbe.value=W.state.probe,Se.sunLights.value=W.state.sun,Se.sunLightShadows.value=W.state.sunShadow,Se.directionalLights.value=W.state.directional,Se.directionalLightShadows.value=W.state.directionalShadow,Se.spotLights.value=W.state.spot,Se.spotLightShadows.value=W.state.spotShadow,Se.rectAreaLights.value=W.state.rectArea,Se.ltc_1.value=W.state.rectAreaLTC1,Se.ltc_2.value=W.state.rectAreaLTC2,Se.pointLights.value=W.state.point,Se.pointLightShadows.value=W.state.pointShadow,Se.hemisphereLights.value=W.state.hemi,Se.sunShadowMatrix.value=W.state.sunShadowMatrix,Se.sunShadowCascade.value=W.state.sunShadowCascade,Se.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Se.spotLightMatrix.value=W.state.spotLightMatrix,Se.spotLightMap.value=W.state.spotLightMap,Se.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Ef(w.state.lightProbeGridArray),V.currentProgram=Qe,V.uniformsList=null,Qe}function km(b,N,X,V,W){let he=Ue.get(b),Me=he.currentProgram.id+","+V+","+W,ce=he.programVariants.get(Me);return ce===void 0?(ce=aa(b,N,X),he.programVariants.set(Me,ce)):(he.currentProgram=ce,he.uniformsList=null,he.outputColorSpace=V,he.toneMapping=W),ce}function Rf(b){if(b.uniformsList===null){let N=b.currentProgram.getUniforms();b.uniformsList=Xr.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Cf(b,N){let X=Ue.get(b);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Vm(b,N,X,V,W){N.isScene!==!0&&(N=Dn),Be.resetTextureUnits();let he=N.fog,Me=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,ce=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Xe.workingColorSpace,_e=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Te=E.get(V.envMap||Me,_e),ze=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Qe=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Se=!!X.morphAttributes.position,et=!!X.morphAttributes.normal,Pt=!!X.morphAttributes.color,mt=Mi;V.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(mt=R.toneMapping);let dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Qt=dt!==void 0?dt.length:0,be=Ue.get(V),cn=w.state.lights;if(Dt===!0&&(yn===!0||b!==q)){let St=b===q&&V.id===k;$.setState(V,b,St)}let st=!1,Ps=!1;V.version===be.__version?be.needsLights&&be.lightsStateVersion!==cn.state.version||W.isBatchedMesh&&be.batching===!1||!W.isBatchedMesh&&be.batching===!0||W.isBatchedMesh&&be.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&be.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&be.instancing===!1||!W.isInstancedMesh&&be.instancing===!0||W.isSkinnedMesh&&be.skinning===!1||!W.isSkinnedMesh&&be.skinning===!0||W.isInstancedMesh&&be.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&be.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&be.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&be.instancingMorph===!1&&W.morphTexture!==null||be.envMap!==Te||V.fog===!0&&be.fog!==he||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==$.numPlanes||be.numIntersection!==$.numIntersection)||be.vertexAlphas!==ze||be.vertexTangents!==Qe||be.morphTargets!==Se||be.morphNormals!==et||be.morphColors!==Pt||be.morphTargetsCount!==Qt||be.numLightProbeGrids!==Ef(w.state.lightProbeGridArray)?st=!0:(be.outputColorSpace!==ce||be.toneMapping!==mt)&&(Ps=!0):(st=!0,be.__version=V.version);let en=be.currentProgram;(st===!0||Ps===!0)&&(en=Ps===!0?km(V,N,W,ce,mt):aa(V,N,W),O&&V.isNodeMaterial&&O.onUpdateProgram(V,en,be));let bo=!1,ss=!1,Ls=!1,nt=en.getUniforms(),$t=be.uniforms;if(de.useProgram(en.program)&&(bo=!0,ss=!0,Ls=!0),V.id!==k&&(k=V.id,ss=!0),bo||q!==b){de.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),nt.setValue(F,"projectionMatrix",b.projectionMatrix),nt.setValue(F,"viewMatrix",b.matrixWorldInverse);let Wt=nt.map.cameraPosition;Wt!==void 0&&Wt.setValue(F,mi.setFromMatrixPosition(b.matrixWorld)),vt.logarithmicDepthBuffer&&nt.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&nt.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),q!==b&&(q=b,ss=!0,Ls=!0)}if(be.needsLights&&(cn.state.sunShadowMap.length>0&&nt.setValue(F,"sunShadowMap",cn.state.sunShadowMap,Be),cn.state.directionalShadowMap.length>0&&nt.setValue(F,"directionalShadowMap",cn.state.directionalShadowMap,Be),cn.state.spotShadowMap.length>0&&nt.setValue(F,"spotShadowMap",cn.state.spotShadowMap,Be),cn.state.pointShadowMap.length>0&&nt.setValue(F,"pointShadowMap",cn.state.pointShadowMap,Be)),W.isSkinnedMesh){nt.setOptional(F,W,"bindMatrix"),nt.setOptional(F,W,"bindMatrixInverse");let St=W.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),nt.setValue(F,"boneTexture",St.boneTexture,Be))}W.isBatchedMesh&&(nt.setOptional(F,W,"batchingTexture"),nt.setValue(F,"batchingTexture",W._matricesTexture,Be),nt.setOptional(F,W,"batchingIdTexture"),nt.setValue(F,"batchingIdTexture",W._indirectTexture,Be),nt.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&nt.setValue(F,"batchingColorTexture",W._colorsTexture,Be));let Jn=X.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&J.update(W,X,en),(ss||be.receiveShadow!==W.receiveShadow)&&(be.receiveShadow=W.receiveShadow,nt.setValue(F,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&($t.envMapIntensity.value=N.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=ky()),ss){if(nt.setValue(F,"toneMappingExposure",R.toneMappingExposure),be.needsLights&&Hm($t,Ls),he&&V.fog===!0&&re.refreshFogUniforms($t,he),re.refreshMaterialUniforms($t,V,pe,Ee,w.state.transmissionRenderTarget[b.id]),be.needsLights&&be.numLightProbeGrids>0){let St=M,Wt=0;for(let Ii of w.state.lightProbeGridArray)Ii.texture!==null&&(St.textures[Wt]=Ii.texture,St.min[Wt]=Ii.boundingBox.min,St.max[Wt]=Ii.boundingBox.max,St.resolution[Wt]=Ii.resolution,Wt++);for(let Ii in St)St[Ii].length=Wt;$t.probesSH.value=St.textures,$t.probesMin.value=St.min,$t.probesMax.value=St.max,$t.probesResolution.value=St.resolution}Xr.upload(F,Rf(be),$t,Be)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Xr.upload(F,Rf(be),$t,Be),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&nt.setValue(F,"center",W.center),nt.setValue(F,"modelViewMatrix",W.modelViewMatrix),nt.setValue(F,"normalMatrix",W.normalMatrix),nt.setValue(F,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let St=V.uniformsGroups;for(let Wt=0,Ii=St.length;Wt<Ii;Wt++){let Pf=St[Wt];Ce.update(Pf,en),Ce.bind(Pf,en)}}return en}function Hm(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.sunLights.needsUpdate=N,b.sunLightShadows.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function Gm(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(b,N,X){let V=Ue.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ue.get(b.texture).__webglTexture=N,Ue.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,N){let X=Ue.get(b);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,X=0){ee=b,B=N,z=X;let V=null,W=!1,he=!1;if(b){let ce=Ue.get(b);if(ce.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(F.FRAMEBUFFER,ce.__webglFramebuffer),Q.copy(b.viewport),fe.copy(b.scissor),Re=b.scissorTest,de.viewport(Q),de.scissor(fe),de.setScissorTest(Re),k=-1;return}else if(ce.__webglFramebuffer===void 0)Be.setupRenderTarget(b);else if(ce.__hasExternalTextures)Be.rebindTextures(b,Ue.get(b.texture).__webglTexture,Ue.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ze=b.depthTexture;if(ce.__boundDepthTexture!==ze){if(ze!==null&&Ue.has(ze)&&(b.width!==ze.image.width||b.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(b)}}let _e=b.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(he=!0);let Te=Ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Te[N])?V=Te[N][X]:V=Te[N],W=!0):b.samples>0&&Be.useMultisampledRTT(b)===!1?V=Ue.get(b).__webglMultisampledFramebuffer:Array.isArray(Te)?V=Te[X]:V=Te,Q.copy(b.viewport),fe.copy(b.scissor),Re=b.scissorTest}else Q.copy(Ne).multiplyScalar(pe).floor(),fe.copy(it).multiplyScalar(pe).floor(),Re=at;if(X!==0&&(V=G),de.bindFramebuffer(F.FRAMEBUFFER,V)&&de.drawBuffers(b,V),de.viewport(Q),de.scissor(fe),de.setScissorTest(Re),W){let ce=Ue.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,ce.__webglTexture,X)}else if(he){let ce=N;for(let _e=0;_e<b.textures.length;_e++){let Te=Ue.get(b.textures[_e]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+_e,Te.__webglTexture,X,ce)}}else if(b!==null&&X!==0){let ce=Ue.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ce.__webglTexture,X)}k=-1};function If(b){let N=Ue.get(b);return(N.__readFormat!==b.format||N.__readType!==b.type)&&(N.__readFormat=b.format,N.__readType=b.type,N.__formatReadable=vt.textureFormatReadable(b.format),N.__typeReadable=vt.textureTypeReadable(b.type)),N}this.readRenderTargetPixels=function(b,N,X,V,W,he,Me,ce=0){if(!(b&&b.isWebGLRenderTarget)){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me],Array.isArray(_e)&&(_e=_e[0])),_e){de.bindFramebuffer(F.FRAMEBUFFER,_e);try{let Te=b.textures[ce],ze=Te.format,Qe=Te.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ce);let Se=If(Te);if(Se.__formatReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-V&&X>=0&&X<=b.height-W&&F.readPixels(N,X,V,W,ie.convert(ze),ie.convert(Qe),he)}finally{let Te=ee!==null?Ue.get(ee).__webglFramebuffer:null;de.bindFramebuffer(F.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(b,N,X,V,W,he,Me,ce=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Me!==void 0&&(_e=_e[Me],Array.isArray(_e)&&(_e=_e[0])),_e)if(N>=0&&N<=b.width-V&&X>=0&&X<=b.height-W){de.bindFramebuffer(F.FRAMEBUFFER,_e);let Te=b.textures[ce],ze=Te.format,Qe=Te.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ce);let Se=If(Te);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,et),F.bufferData(F.PIXEL_PACK_BUFFER,he.byteLength,F.STREAM_READ),F.readPixels(N,X,V,W,ie.convert(ze),ie.convert(Qe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Pt=ee!==null?Ue.get(ee).__webglFramebuffer:null;de.bindFramebuffer(F.FRAMEBUFFER,Pt);let mt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await lp(F,mt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,et),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,he),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(et),F.deleteSync(mt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,N=null,X=0){let V=Math.pow(2,-X),W=Math.floor(b.image.width*V),he=Math.floor(b.image.height*V),Me=N!==null?N.x:0,ce=N!==null?N.y:0;Be.setTexture2D(b,0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Me,ce,W,he),de.unbindTexture()},this.copyTextureToTexture=function(b,N,X=null,V=null,W=0,he=0){let Me,ce,_e,Te,ze,Qe,Se,et,Pt,mt=b.isCompressedTexture?b.mipmaps[he]:b.image;if(X!==null)Me=X.max.x-X.min.x,ce=X.max.y-X.min.y,_e=X.isBox3?X.max.z-X.min.z:1,Te=X.min.x,ze=X.min.y,Qe=X.isBox3?X.min.z:0;else{let nt=Math.pow(2,-W);Me=Math.floor(mt.width*nt),ce=Math.floor(mt.height*nt),b.isDataArrayTexture?_e=mt.depth:b.isData3DTexture?_e=Math.floor(mt.depth*nt):_e=1,Te=0,ze=0,Qe=0}V!==null?(Se=V.x,et=V.y,Pt=V.z):(Se=0,et=0,Pt=0);let dt=ie.convert(N.format),Qt=ie.convert(N.type),be;N.isData3DTexture?(Be.setTexture3D(N,0),be=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Be.setTexture2DArray(N,0),be=F.TEXTURE_2D_ARRAY):(Be.setTexture2D(N,0),be=F.TEXTURE_2D),de.activeTexture(F.TEXTURE0),de.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),de.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),de.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let cn=de.getParameter(F.UNPACK_ROW_LENGTH),st=de.getParameter(F.UNPACK_IMAGE_HEIGHT),Ps=de.getParameter(F.UNPACK_SKIP_PIXELS),en=de.getParameter(F.UNPACK_SKIP_ROWS),bo=de.getParameter(F.UNPACK_SKIP_IMAGES);de.pixelStorei(F.UNPACK_ROW_LENGTH,mt.width),de.pixelStorei(F.UNPACK_IMAGE_HEIGHT,mt.height),de.pixelStorei(F.UNPACK_SKIP_PIXELS,Te),de.pixelStorei(F.UNPACK_SKIP_ROWS,ze),de.pixelStorei(F.UNPACK_SKIP_IMAGES,Qe);let ss=b.isDataArrayTexture||b.isData3DTexture,Ls=N.isDataArrayTexture||N.isData3DTexture;if(b.isDepthTexture){let nt=Ue.get(b),$t=Ue.get(N),Jn=Ue.get(nt.__renderTarget),St=Ue.get($t.__renderTarget);de.bindFramebuffer(F.READ_FRAMEBUFFER,Jn.__webglFramebuffer),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Wt=0;Wt<_e;Wt++)ss&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ue.get(b).__webglTexture,W,Qe+Wt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ue.get(N).__webglTexture,he,Pt+Wt)),F.blitFramebuffer(Te,ze,Te+Me,ze+ce,Se,et,Se+Me,et+ce,F.DEPTH_BUFFER_BIT,F.NEAREST);de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||Ue.has(b)){let nt=Ue.get(b),$t=Ue.get(N);de.bindFramebuffer(F.READ_FRAMEBUFFER,I),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,D);for(let Jn=0;Jn<_e;Jn++)ss?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,nt.__webglTexture,W,Qe+Jn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,nt.__webglTexture,W),Ls?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$t.__webglTexture,he,Pt+Jn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$t.__webglTexture,he),W!==0?F.blitFramebuffer(Te,ze,Te+Me,ze+ce,Se,et,Se+Me,et+ce,F.COLOR_BUFFER_BIT,F.NEAREST):Ls?F.copyTexSubImage3D(be,he,Se,et,Pt+Jn,Te,ze,Me,ce):F.copyTexSubImage2D(be,he,Se,et,Te,ze,Me,ce);de.bindFramebuffer(F.READ_FRAMEBUFFER,null),de.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ls?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(be,he,Se,et,Pt,Me,ce,_e,dt,Qt,mt.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(be,he,Se,et,Pt,Me,ce,_e,dt,mt.data):F.texSubImage3D(be,he,Se,et,Pt,Me,ce,_e,dt,Qt,mt):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,he,Se,et,Me,ce,dt,Qt,mt.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,he,Se,et,mt.width,mt.height,dt,mt.data):F.texSubImage2D(F.TEXTURE_2D,he,Se,et,Me,ce,dt,Qt,mt);de.pixelStorei(F.UNPACK_ROW_LENGTH,cn),de.pixelStorei(F.UNPACK_IMAGE_HEIGHT,st),de.pixelStorei(F.UNPACK_SKIP_PIXELS,Ps),de.pixelStorei(F.UNPACK_SKIP_ROWS,en),de.pixelStorei(F.UNPACK_SKIP_IMAGES,bo),he===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(be),de.unbindTexture()},this.initRenderTarget=function(b){Ue.get(b).__webglFramebuffer===void 0&&Be.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Be.setTextureCube(b,0):b.isData3DTexture?Be.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Be.setTexture2DArray(b,0):Be.setTexture2D(b,0),de.unbindTexture()},this.resetState=function(){B=0,z=0,ee=null,de.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Xe._getUnpackColorSpace()}};function xh(i,e){if(e===Vu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Wr||e===io){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Wr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Xp(i){let e=new Map,t=new Map,n=i.clone();return qp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function qp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)qp(i.children[n],e.children[n],t)}var vs=class extends vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Th(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new wc(t,Ye.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new wc(t,Ye.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new zh(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Yi.extractUrlBase(e);a=Yi.resolveURL(c,this.path)}else a=Yi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Fr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Jp){try{a[Ye.KHR_BINARY_GLTF]=new kh(e)}catch(h){s&&s(h);return}r=JSON.parse(a[Ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Yh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Ye.KHR_MATERIALS_UNLIT:a[h]=new bh;break;case Ye.KHR_DRACO_MESH_COMPRESSION:a[h]=new Vh(r,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:a[h]=new Hh;break;case Ye.KHR_MESH_QUANTIZATION:a[h]=new Gh;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Vy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Tt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Sh=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new ye(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],hn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Zs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ai(u),c.distance=h;break;case"spot":c=new Xa(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ti(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},bh=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return sn}extendParams(e,t,n){let s=[];e.color=new ye(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],hn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,yt))}return Promise.all(s)}},wh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Th=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(r,r)}return Promise.all(s)}},Ah=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Eh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Rh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Ch=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],hn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,yt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Ih=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Ph=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(r[0],r[1],r[2],hn),Promise.all(s)}},Lh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Nh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(r[0],r[1],r[2],hn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,yt)),Promise.all(s)}},Uh=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Dh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Tt(this.parser,e,this.name)!==null?pn:null}extendMaterialParams(e,t){let n=Tt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Oh=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Fh=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Bh=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},wc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},zh=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Zn.TRIANGLES&&c.mode!==Zn.TRIANGLE_STRIP&&c.mode!==Zn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let x=new Le,p=new L,m=new It,S=new L(1,1,1),T=new Gn(g.geometry,g.material,f);for(let A=0;A<f;A++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,A),l.SCALE&&S.fromBufferAttribute(l.SCALE,A),T.setMatrixAt(A,x.compose(p,m,S));let M=null;for(let A in l)if(A==="_COLOR_0"){let w=l[A];T.instanceColor=new si(w.array,w.itemSize,w.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(M===null){let _=T.geometry;M=new _t,M.name=_.name;for(let v in _.attributes)M.setAttribute(v,_.attributes[v]);for(let v in _.morphAttributes)M.morphAttributes[v]=_.morphAttributes[v];_.index!==null&&M.setIndex(_.index),M.morphTargetsRelative=_.morphTargetsRelative;for(let v of _.groups)M.addGroup(v.start,v.count,v.materialIndex);_.boundingBox!==null&&(M.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(M.boundingSphere=_.boundingSphere.clone()),M.drawRange.start=_.drawRange.start,M.drawRange.count=_.drawRange.count,M.userData=Object.assign({},_.userData),T.geometry=M}let w=l[A];M.setAttribute(A,new si(w.array,w.itemSize,w.normalized))}ft.prototype.copy.call(T,g),this.parser.assignFinalMaterial(T),d.push(T)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Jp="glTF",co=12,Yp={JSON:1313821514,BIN:5130562},kh=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,co),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Jp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-co,r=new DataView(e,co),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Yp.JSON){let c=new Uint8Array(e,co+a,o);this.content=n.decode(c)}else if(l===Yp.BIN){let c=co+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Vh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let u in a){let h=Xh[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Xh[u]||u.toLowerCase();if(a[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Zr[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let g in d.attributes){let x=d.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}h(d)},o,c,hn,f)})})}},Hh=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Gh=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},Tc=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,x=g-c,p=-2*d+3*f,m=d-f,S=1-p,T=m-f+h;for(let M=0;M!==o;M++){let A=a[x+M+o],w=a[x+M+l]*u,_=a[g+M+o],v=a[g+M]*u;r[M]=S*A+T*w+p*_+m*v}return r}},Hy=new It,Wh=class extends Tc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Hy.fromArray(r).normalize().toArray(r),r}},Zn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zp={9728:bt,9729:wt,9984:Ll,9985:Hr,9986:Qs,9987:qn},Kp={33071:kn,33648:wr,10497:ti},vh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},xs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Gy={CUBICSPLINE:void 0,LINEAR:Hs,STEP:Vs},yh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Wy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Xn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:yi})),i.DefaultMaterial}function ir(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ti(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Xy(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function qy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Yy(i){let e,t=i.extensions&&i.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Mh(t.attributes):e=i.indices+":"+Mh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Mh(i.targets[n]);return e}function Mh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function qh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Zy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Ky=new Le,Yh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Vy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new qs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ya(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return ir(r,o,s),Ti(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Yi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=vh[s.type],o=Zr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Ft(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=vh[s.type],c=Zr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,p;if(d&&d!==h){let m=Math.floor(f/d),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,T=t.cache.get(S);T||(x=new c(o,m*d,s.count*d/u),T=new Ir(x,d/u),t.cache.add(S,T)),p=new Pr(T,l,f%d/u,g)}else o===null?x=new c(s.count*l):x=new c(o,f,s.count*l),p=new Ft(x,l,g);if(s.sparse!==void 0){let m=vh.SCALAR,S=Zr[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,A=new S(a[1],T,s.sparse.count*m),w=new c(a[2],M,s.sparse.count*l);o!==null&&(p=new Ft(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let _=0,v=A.length;_<v;_++){let U=A[_];if(p.setX(U,w[_*l]),l>=2&&p.setY(U,w[_*l+1]),l>=3&&p.setZ(U,w[_*l+2]),l>=4&&p.setW(U,w[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Zp[f.magFilter]||wt,u.minFilter=Zp[f.minFilter]||qn,u.wrapS=Kp[f.wrapS]||ti,u.wrapT=Kp[f.wrapT]||ti,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==bt&&u.minFilter!==wt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(f){return new Promise(function(d,g){t.parse(f,d,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(f){c=!0;let d=new Blob([f],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(f){return new Promise(function(d,g){let x=d;t.isImageBitmapLoader===!0&&(x=function(p){let m=new Nt(p);m.needsUpdate=!0,d(m)}),t.load(Yi.resolveURL(f,r.path),x,void 0,g)})})}let h=u.then(function(f){return c===!0&&o.revokeObjectURL(l),Ti(f,a),f.userData.mimeType=a.mimeType||Zy(a.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ur,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ps,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Xn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Ye.KHR_MATERIALS_UNLIT]){let h=s[Ye.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new ye(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],hn),o.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,yt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=bn);let u=r.alphaMode||yh.OPAQUE;if(u===yh.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===yh.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==sn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ve(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==sn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==sn){let h=r.emissiveFactor;o.emissive=new ye().setRGB(h[0],h[1],h[2],hn)}return r.emissiveTexture!==void 0&&a!==sn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,yt)),Promise.all(c).then(function(){let h=new a(o);return r.name&&(h.name=r.name),Ti(h,r),t.associations.set(h,{materials:e}),r.extensions&&ir(s,h,r),h})}createUniqueName(e){let t=ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return $p(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],u=Yy(c),h=s[u];if(h)a.push(h.promise);else{let f;c.extensions&&c.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=$p(new _t,c,t),c.mode===Zn.TRIANGLE_STRIP?f=f.then(d=>xh(d,io)):c.mode===Zn.TRIANGLE_FAN&&(f=f.then(d=>xh(d,Wr))),s[u]={primitive:c,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let u=a[l].material===void 0?Wy(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let x=u[d],p=a[d],m,S=c[d];if(p.mode===Zn.TRIANGLES||p.mode===Zn.TRIANGLE_STRIP||p.mode===Zn.TRIANGLE_FAN||p.mode===void 0){let T=r.isSkinnedMesh===!0,M=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");T&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=T&&M?new Ea(x,S):new Ke(x,S),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===Zn.LINES)m=new Ca(x,S);else if(p.mode===Zn.LINE_STRIP)m=new zi(x,S);else if(p.mode===Zn.LINE_LOOP)m=new Ia(x,S);else if(p.mode===Zn.POINTS)m=new Wn(x,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&qy(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ti(m,r),p.extensions&&ir(s,m,p),t.assignFinalMaterial(m),h.push(m)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&ir(s,h[0],r),h[0];let f=new qt;r.extensions&&ir(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ct(Ge.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new qi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ti(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){let h=a[c];if(h){o.push(h);let f=new Le;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ra(o,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],g=s.samplers[d.sampler],x=d.target,p=x.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,S=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",S)),c.push(g),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],x=h[3],p=h[4],m=[];for(let T=0,M=f.length;T<M;T++){let A=f[T],w=d[T],_=g[T],v=x[T],U=p[T];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let R=n._createAnimationTracks(A,w,_,v,U);if(R)for(let P=0;P<R.length;P++)m.push(R[P])}let S=new Xs(r,void 0,m);return Ti(S,s),S})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Ky)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);if(u.userData.pivot!==void 0&&h.length>0){let d=u.userData.pivot,g=h[0];u.pivot=new L().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Lr:c.length>1?u=new qt:c.length===1?u=c[0]:u=new ft,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),Ti(u,r),r.extensions&&ir(n,u,r),r.matrix!==void 0){let h=new Le;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new qt;n.name&&(r.name=s.createUniqueName(n.name)),Ti(r,n),n.extensions&&ir(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){let f=l[u];f.parent!==null?r.add(Xp(f)):r.add(f)}let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof dn||f instanceof Nt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}xs[r.path]===xs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(xs[r.path]){case xs.weights:u=Gi;break;case xs.rotation:u=Wi;break;case xs.translation:case xs.scale:u=ms;break;default:n.itemSize===1?u=Gi:u=ms;break}let h=s.interpolation!==void 0?Gy[s.interpolation]:Hs,f=this._getArrayFromAccessor(n);for(let d=0,g=l.length;d<g;d++){let x=new u(l[d]+"."+xs[r.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=qh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Wi?Wh:Tc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function $y(i,e,t){let n=e.attributes,s=new Cn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){let u=qh(Zr[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,l=new L;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=qh(Zr[f.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Mn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function $p(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(let a in n){let o=Xh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return Xe.workingColorSpace!==hn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Xe.workingColorSpace}" not supported.`),Ti(i,e),$y(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Xy(i,e.targets,t):i})}var Nn=Uint8Array,Kr=Uint16Array,Jy=Int32Array,jp=new Nn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Qp=new Nn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),jy=new Nn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),em=function(i,e){for(var t=new Kr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new Jy(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},tm=em(jp,2),nm=tm.b,Qy=tm.r;nm[28]=258,Qy[258]=28;var im=em(Qp,0),eM=im.b,b1=im.r,$h=new Kr(32768);for(rt=0;rt<32768;++rt)$i=(rt&43690)>>1|(rt&21845)<<1,$i=($i&52428)>>2|($i&13107)<<2,$i=($i&61680)>>4|($i&3855)<<4,$h[rt]=(($i&65280)>>8|($i&255)<<8)>>1;var $i,rt,uo=(function(i,e,t){for(var n=i.length,s=0,r=new Kr(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new Kr(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new Kr(1<<e);var l=15-e;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],u=e-i[s],h=a[i[s]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)o[$h[h]>>l]=c}else for(o=new Kr(n),s=0;s<n;++s)i[s]&&(o[s]=$h[a[i[s]-1]++]>>15-i[s]);return o}),ho=new Nn(288);for(rt=0;rt<144;++rt)ho[rt]=8;var rt;for(rt=144;rt<256;++rt)ho[rt]=9;var rt;for(rt=256;rt<280;++rt)ho[rt]=7;var rt;for(rt=280;rt<288;++rt)ho[rt]=8;var rt,sm=new Nn(32);for(rt=0;rt<32;++rt)sm[rt]=5;var rt;var tM=uo(ho,9,1);var nM=uo(sm,5,1),Zh=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},li=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Kh=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},iM=function(i){return(i+7)/8|0},sM=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Nn(i.subarray(e,t))};var rM=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ci=function(i,e,t){var n=new Error(e||rM[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,ci),!t)throw n;return n},aM=function(i,e,t,n){var s=i.length,r=n?n.length:0;if(!s||e.f&&!e.l)return t||new Nn(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Nn(s*3));var c=function(Ne){var it=t.length;if(Ne>it){var at=new Nn(Math.max(it*2,Ne));at.set(t),t=at}},u=e.f||0,h=e.p||0,f=e.b||0,d=e.l,g=e.d,x=e.m,p=e.n,m=s*8;do{if(!d){u=li(i,h,1);var S=li(i,h+1,3);if(h+=3,S)if(S==1)d=tM,g=nM,x=9,p=5;else if(S==2){var w=li(i,h,31)+257,_=li(i,h+10,15)+4,v=w+li(i,h+5,31)+1;h+=14;for(var U=new Nn(v),R=new Nn(19),P=0;P<_;++P)R[jy[P]]=li(i,h+P*3,7);h+=_*3;for(var O=Zh(R),G=(1<<O)-1,I=uo(R,O,1),P=0;P<v;){var D=I[li(i,h,G)];h+=D&15;var T=D>>4;if(T<16)U[P++]=T;else{var B=0,z=0;for(T==16?(z=3+li(i,h,3),h+=2,B=U[P-1]):T==17?(z=3+li(i,h,7),h+=3):T==18&&(z=11+li(i,h,127),h+=7);z--;)U[P++]=B}}var ee=U.subarray(0,w),k=U.subarray(w);x=Zh(ee),p=Zh(k),d=uo(ee,x,1),g=uo(k,p,1)}else ci(1);else{var T=iM(h)+4,M=i[T-4]|i[T-3]<<8,A=T+M;if(A>s){l&&ci(0);break}o&&c(f+M),t.set(i.subarray(T,A),f),e.b=f+=M,e.p=h=A*8,e.f=u;continue}if(h>m){l&&ci(0);break}}o&&c(f+131072);for(var q=(1<<x)-1,Q=(1<<p)-1,fe=h;;fe=h){var B=d[Kh(i,h)&q],Re=B>>4;if(h+=B&15,h>m){l&&ci(0);break}if(B||ci(2),Re<256)t[f++]=Re;else if(Re==256){fe=h,d=null;break}else{var Z=Re-254;if(Re>264){var P=Re-257,se=jp[P];Z=li(i,h,(1<<se)-1)+nm[P],h+=se}var xe=g[Kh(i,h)&Q],Ee=xe>>4;xe||ci(3),h+=xe&15;var k=eM[Ee];if(Ee>3){var se=Qp[Ee];k+=Kh(i,h)&(1<<se)-1,h+=se}if(h>m){l&&ci(0);break}o&&c(f+131072);var pe=f+Z;if(f<k){var Oe=r-k,Et=Math.min(k,pe);for(Oe+f<0&&ci(3);f<Et;++f)t[f]=n[Oe+f]}for(;f<pe;++f)t[f]=t[f-k]}}e.l=d,e.p=fe,e.b=f,e.f=u,d&&(u=1,e.m=x,e.d=g,e.n=p)}while(!u);return f!=t.length&&a?sM(t,0,f):t.subarray(0,f)};var oM=new Nn(0);var lM=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&ci(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},cM=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function rm(i,e){var t=lM(i);return t+8>i.length&&ci(6,"invalid gzip data"),aM(i.subarray(t,-8),{i:2},e&&e.out||new Nn(cM(i)),e&&e.dictionary)}var uM=typeof TextDecoder<"u"&&new TextDecoder,hM=0;try{uM.decode(oM,{stream:!0}),hM=1}catch{}function fM(i){if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i).buffer;let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t.buffer}var Ai=matchMedia("(pointer:coarse)").matches||innerWidth<780;async function $r(i,e){if(!Array.isArray(e))return i.parseAsync(fM(e),"");let t=await fetch(e[Ai?1:0]);if(!t.ok)throw Error("Model HTTP "+t.status);let n=new Uint8Array(await t.arrayBuffer());return i.parseAsync(n[0]===31&&n[1]===139?rm(n).buffer:n.buffer,"")}var am="Z2xURgIAAADYeAEAWAUAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6Iktocm9ub3MgZ2xURiBCbGVuZGVyIEkvTyB2NS4yLjQwIiwidmVyc2lvbiI6IjIuMCJ9LCJzY2VuZSI6MCwic2NlbmVzIjpbeyJuYW1lIjoiU2NlbmUiLCJub2RlcyI6WzBdfV0sIm5vZGVzIjpbeyJtZXNoIjowLCJuYW1lIjoiQ0FSRCJ9XSwibWF0ZXJpYWxzIjpbeyJhbHBoYU1vZGUiOiJCTEVORCIsImRvdWJsZVNpZGVkIjp0cnVlLCJuYW1lIjoiQ0FSRCIsInBick1ldGFsbGljUm91Z2huZXNzIjp7ImJhc2VDb2xvclRleHR1cmUiOnsiaW5kZXgiOjB9LCJtZXRhbGxpY0ZhY3RvciI6MCwicm91Z2huZXNzRmFjdG9yIjowLjgxOTk5OTk5Mjg0NzQ0MjZ9fV0sIm1lc2hlcyI6W3sibmFtZSI6IkNBUkQiLCJwcmltaXRpdmVzIjpbeyJhdHRyaWJ1dGVzIjp7IlBPU0lUSU9OIjowLCJOT1JNQUwiOjEsIlRFWENPT1JEXzAiOjJ9LCJpbmRpY2VzIjozLCJtYXRlcmlhbCI6MH1dfV0sInRleHR1cmVzIjpbeyJzYW1wbGVyIjowLCJzb3VyY2UiOjB9XSwiaW1hZ2VzIjpbeyJidWZmZXJWaWV3Ijo0LCJtaW1lVHlwZSI6ImltYWdlL3BuZyIsIm5hbWUiOiJ3YXJwX2NhcmRzIn1dLCJhY2Nlc3NvcnMiOlt7ImJ1ZmZlclZpZXciOjAsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoxNTMsIm1heCI6WzAuMDYzNTAwMDAyMDI2NTU3OTIsMC4wMDQwMDAwMDAxODk5ODk4MDUsMC4wNDQ2NDg0Mzg2OTIwOTI4OTZdLCJtaW4iOlstMC4wNjM1MDAwMDIwMjY1NTc5MiwwLC0wLjA0NDY0ODQzODY5MjA5Mjg5Nl0sInR5cGUiOiJWRUMzIn0seyJidWZmZXJWaWV3IjoxLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MTUzLCJ0eXBlIjoiVkVDMyJ9LHsiYnVmZmVyVmlldyI6MiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQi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AABAPwAAAD8AAEA/AAAQPwAAQD8AACA/AABAPwAAMD8AAEA/AABAPwAAQD8AAFA/AABAPwAAYD8AAEA/AABwPwAAQD8AAIA/AABAPwAAAAAAACA/AACAPQAAID8AAAA+AAAgPwAAQD4AACA/AACAPgAAID8AAKA+AAAgPwAAwD4AACA/AADgPgAAID8AAAA/AAAgPwAAED8AACA/AAAgPwAAID8AADA/AAAgPwAAQD8AACA/AABQPwAAID8AAGA/AAAgPwAAcD8AACA/AACAPwAAID8AAAAAAAAAPwAAgD0AAAA/AAAAPgAAAD8AAEA+AAAAPwAAgD4AAAA/AACgPgAAAD8AAMA+AAAAPwAA4D4AAAA/AAAAPwAAAD8AABA/AAAAPwAAID8AAAA/AAAwPwAAAD8AAEA/AAAAPwAAUD8AAAA/AABgPwAAAD8AAHA/AAAAPwAAgD8AAAA/AAAAAAAAwD4AAIA9AADAPgAAAD4AAMA+AABAPgAAwD4AAIA+AADAPgAAoD4AAMA+AADAPgAAwD4AAOA+AADAPgAAAD8AAMA+AAAQPwAAwD4AACA/AADAPgAAMD8AAMA+AABAPwAAwD4AAFA/AADAPgAAYD8AAMA+AABwPwAAwD4AAIA/AADAPgAAAAAAAIA+AACAPQAAgD4AAAA+AACAPgAAQD4AAIA+AACAPgAAgD4AAKA+AACAPgAAwD4AAIA+AADgPgAAgD4AAAA/AACAPgAAED8AAIA+AAAgPwAAgD4AADA/AACAPgAAQD8AAIA+AABQPwAAgD4AAGA/AACAPgAAcD8AAIA+AACAPwAAgD4AAAAAAAAAPgAAgD0AAAA+AAAAPgAAAD4AAEA+AAAAPgAAgD4AAAA+AACgPgAAAD4AAMA+AAAAPgAA4D4AAAA+AAAAPwAAAD4AABA/AAAAPgAAID8AAAA+AAAwPwAAAD4AAEA/AAAAPgAAUD8AAAA+AABgPwAAAD4AAHA/AAAAPgAAgD8AAAA+AAAAAAAAAAAAAIA9AAAAAAAAAD4AAAAAAABAPgAAAAAAAIA+AAAAAAAAoD4AAAAAAADAPgAAAAAAAOA+AAAAAAAAAD8AAAAAAAAQPwAAAAAAACA/AAAAAAAAMD8AAAAAAABAPwAAAAAAAFA/AAAAAAAAYD8AAAAAAABwPwAAAAAAAIA/AAAAAAAAAQASAAAAEgARAAEAAgATAAEAEwASAAIAAwAUAAIAFAATAAMABAAVAAMAFQAUAAQABQAWAAQAFgAVAAUABgAXAAUAFwAWAAYABwAYAAYAGAAXAAcACAAZAAcAGQAYAAgACQAaAAgAGgAZAAkACgAbAAkAGwAaAAoACwAcAAoAHAAbAAsADAAdAAsAHQAcAAwADQAeAAwAHgAdAA0ADgAfAA0AHwAeAA4ADwAgAA4AIAAfAA8AEAAhAA8AIQAgABEAEgAjABEAIwAiABIAEwAkABIAJAAjABMAFAAlABMAJQAkABQAFQAmABQAJgAlABUAFgAnABUAJwAmABYAFwAoABYAKAAnABcAGAApABcAKQAoABgAGQAqABgAKgApABkAGgArABkAKwAqABoAGwAsABoALAArABsAHAAtABsALQAsABwAHQAuABwALgAtAB0AHgAvAB0ALwAuAB4AHwAwAB4AMAAvAB8AIAAxAB8AMQAwACAAIQAyACAAMgAxACIAIwA0ACIANAAzACMAJAA1ACMANQA0ACQAJQA2ACQANgA1ACUAJgA3ACUANwA2ACYAJwA4ACYAOAA3ACcAKAA5ACcAOQA4ACgAKQA6ACgAOgA5ACkAKgA7ACkAOwA6ACoAKwA8ACoAPAA7ACsALAA9ACsAPQA8ACwALQA+ACwAPgA9AC0ALgA/AC0APwA+AC4ALwBAAC4AQAA/AC8AMABBAC8AQQBAADAAMQBCADAAQgBBADEAMgBDADEAQwBCADMANABFADMARQBEADQANQBGADQARgBFADUANgBHADUARwBGADYANwBIADYASABHADcAOABJADcASQBIADgAOQBKADgASgBJADkAOgBLADkASwBKADoAOwBMADoATABLADsAPABNADsATQBMADwAPQBOADwATgBNAD0APgBPAD0ATwBOAD4APwBQAD4AUABPAD8AQABRAD8AUQBQAEAAQQBSAEAAUgBRAEEAQgBTAEEAUwBSAEIAQwBUAEIAVABTAEQARQBWAEQAVgBVAEUARgBXAEUAVwBWAEYARwBYAEYAWABXAEcASABZAEcAWQBYAEgASQBaAEgAWgBZAEkASgBbAEkAWwBaAEoASwBcAEoAXABbAEsATABdAEsAXQBcAEwATQBeAEwAXgBdAE0ATgBfAE0AXwBeAE4ATwBgAE4AYABfAE8AUABhAE8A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nS0jLs4nE4Cr3KnA9u12ZRRwyTCbqWgd2dH/ezucnf+SZLGYNe33z72f733gBb328sNUPgBABAAAAAAAAAAAgA6U/j9JZputynJ3SbHsiQk1LsdVXKLUsWNVtjNNhskkj9OQDMkeHSO/uKbVHzs5WdagIAX16KHyHdtVvH6D7DExsoSFqvHFF0vuPanjC5ctk7uiTP5t2ii0zykK7XOKnPn52vnll8pbukz+CxbKFhWlwrlz5bbapN+mSHaboq8crPDTTpPHIznz82QNC+Wm17Pw/v2VO3eeDJOhkm3bVLRurQLatK3RvhH9T1Pu7NlSRblksXqXW/wdyps3V8Ennqigk7pQydA7743TvAXLlZKyXVabVaec3FWj7rlJAQEOn+02bkrWm2M+1/LlaxUWFqIhgy9U5057ApG+mzRFL7/6oUwmQ59+8JLatmle+fuppFTnDrxRJaVlGnjBGXr0wVtrddzD5XCfX31c7w23PKTComK9//YzeuKZN7V02Wo1S4jTg6OGq0O7lj7XU15eofc++lJT/vhXeXn5at4sXiNuulJ//7tAD48aXqv7m5mVo0suH6nyigq99foTio2J0itvfKwlS1dryOALdcuNg2v9vABAXZmoAgAAAAAAAAANQcmWJJn9q6b/d5WVy5GYWONyyrZvU+HatXIXl6oiI1uu/DzJYpYzL1dFq9fIVVTks70zL1flO9JkbxqnJkOuUsywYZLVJnNQkKRdI/VNe75KLdm6TSa7Xf4tW3iXWYKDFdS1q2ylpSrPSFdQ505qPOx6yWTI1jRO/q1ayRQQIJlMKlqzRhtGjdLmF15U2lffKG/+AjlzcngADjPPrqCN6MsHqXRHqjxl5cqfu+D/2bvvODvKsv/j35nTz9nee01PIAQIEUjoHaRJBwUEC9hABevPzmNvqChWQARBmqBIk16kpjeSbO+9nj4zvz822WSzgeyGAEn28369ntfjnjlzz8w9c3K4z3Xd1z3h/c1AQNnHHStju6QUx7JkmC75y8voZO1Zs/99P77jfTmXT33yEt32px/p6cf/pvvvvklzZlfrxptuG/OepqY2fenrP9bppx6rfz3wB/3q59/Qho11+stt946+50NnnqhTTz5KTzx822gwXJICAb+efvxvWnzYQaPB8Iked3fa3ef3blzvn3//A5UUF+qGH/5WH77oDD3x8K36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";var Jh=.58,om=1.44,fo=1.04,po=i=>(i?4.45:3.36)-fo,jh=`
 uniform float t,speed,distanceTravelled,fade;
 uniform vec2 center;
 attribute vec4 seed;
 varying float light;
 vec3 flight(float z,float angle,float radius){
  float turn=angle+t*.98+z*(.008+.028*speed);
  float clear=-z*(.17+.16*smoothstep(.17,.46,t));
  return vec3(sqrt(clear*clear+radius*radius)*vec2(cos(turn),sin(turn)),z);
 }
 vec4 project(vec3 p){
  vec4 clip=projectionMatrix*vec4(p,1.);
  clip.xy+=center*clip.w;
  return clip;
 }
 float depthAt(float d){return -17.+mod(seed.y*17.+d,17.);}
 float visibility(float z){
  return smoothstep(-17.,-13.,z)*(1.-smoothstep(-2.5,-.9,z))*fade;
 }
`,pM=`
 ${jh}
 varying vec2 face;
 varying float shade;
 void main(){
  float z=depthAt(distanceTravelled);
  float a=seed.x*6.283185,r=1.02+seed.z*2.63+smoothstep(.63,.95,t)*2.2;
  vec3 p=flight(z,a,r);
  vec2 n=normalize(p.xy);
  float s=(2.35+seed.w*2.24)*(.78+.22*smoothstep(.42,.84,t));
  vec3 q=position*s;
  float f=smoothstep(.57,.97,speed);
  float theta=(seed.y-.5)*1.1+t*(seed.w-.5)*4.;
  vec2 xy=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*q.xy;
  vec3 edge=vec3(vec2(-n.y,n.x)*q.y*.29-n*q.z,q.x*5.8);
  p+=mix(vec3(xy,q.z),edge,f);
  float cell=floor(seed.w*8.);
  face=(uv+vec2(mod(cell,4.),floor(cell*.25)))*vec2(.25,.5);
  light=visibility(z)*smoothstep(.015,.14,t)*(.84+.16*sin(a+t*11.));
  shade=.55+.45*abs(cos(theta));
  gl_Position=project(p);
 }`,mM=`
 ${jh}
 varying vec2 v;
 varying float hue;
 void main(){
  float z=depthAt(distanceTravelled*(.68+seed.z*.64));
  float a=seed.x*6.283185;
  float radius=(1.16+seed.z*2.48)*(.74+.26*smoothstep(.1,.45,t))+1.75*smoothstep(.6,.97,t);
  float len=.044+(.12+seed.w*3.1)*speed*speed;
  vec3 p=flight(z-uv.y*len,a-.13*uv.y*speed*seed.w,radius);
  vec2 tangent=normalize(vec2(-p.y,p.x));
  p.xy+=tangent*position.x*(.011+.051*seed.w*seed.w);
  v=uv;
  hue=seed.z;
  light=visibility(z)*(.32+.68*seed.w);
  gl_Position=project(p);
 }`;async function lm(){let{scene:i}=await $r(new vs,am),e;i.traverse(f=>{f.isMesh&&(e=f)});let t=new ii,n=new Ct(68,1,.05,26),s=new ve,r={atlas:{value:e.material.map},center:{value:new ve},t:{value:0},speed:{value:0},distanceTravelled:{value:0},fade:{value:0}},a=17,o=()=>(a=a*16807%2147483647)/2147483647;function l(f,d,g,x,p){let m=new qa;m.index=f.index;for(let M of["position","uv"])m.setAttribute(M,f.getAttribute(M));m.setAttribute("seed",new si(Float32Array.from({length:d*4},o),4));let S=new pt({vertexShader:g,fragmentShader:x,uniforms:r,side:bn,depthWrite:!1,depthTest:!1,transparent:!0,blending:p});S.forceSinglePass=!0;let T=new Ke(m,S);return T.frustumCulled=!1,t.add(T),m}let c=l(e.geometry,148,pM,`
  varying vec2 face;varying float light,shade;uniform sampler2D atlas;uniform float speed;
  void main(){
   vec4 c=texture2D(atlas,face);
   gl_FragColor=vec4(mix(c.rgb*shade,vec3(1.,.50,.115),speed*speed),c.a*light);
   #include <colorspace_fragment>
  }`,gs),u=l(new rn,5100,`
  ${jh}
  varying vec2 v;
  varying float hue;
  void main(){
   float a=seed.x*6.283185;
   float wind=smoothstep(.12,.77,t);
   float angle=a+wind*(1.06+seed.y*.8);
   float drift=(seed.z+seed.y-1.);
   float r=1.32+sin(3.*angle+wind*7.)*.094+drift*(.32+wind*1.72)+2.2*wind*wind;
   float z=-6.6+wind*7.2+(seed.w-.5)*(.63+wind);
   vec2 tangent=vec2(-sin(angle),cos(angle));
   vec2 xy=r*vec2(cos(angle),sin(angle));
   xy+=.024*(.45+seed.w)*mat2(tangent,vec2(tangent.y,-tangent.x))*position.xy;
   gl_Position=project(vec3(xy,z));
   light=fade*smoothstep(.07,.28,t)*(1.-smoothstep(.42,.68,t))*(.38+.62*seed.w);
   v=uv-.5;hue=seed.z;
  }`,`
  varying vec2 v;varying float hue,light;
  void main(){
   gl_FragColor=vec4(1.,.31+hue*.46,.12+hue*.25,light*(1.-smoothstep(.0,.25,dot(v,v))));
  }`,mn),h=l(new rn(1,1,1,3),2120,mM,`
  varying vec2 v;varying float light,hue;
  void main(){
   float edge=abs(2.*v.x-1.);
   float tail=smoothstep(0.,.08,v.y)*(1.-v.y);
   float hot=1.-smoothstep(0.,.26,edge);
   vec3 gold=mix(vec3(1.,.28,.06),vec3(1.,.75,.39),hue);
   gl_FragColor=vec4(gold+hot*vec3(.0,.26,.46),light*tail*(hot+.48*(1.-edge)));
  }`,mn);return(f,d,g,x)=>{if(d<=0||d>=1)return;let p=g||Ai;c.instanceCount=p?84:148,h.instanceCount=p?1080:2120,u.instanceCount=p?2400:5100,f.getDrawingBufferSize(s),n.aspect=s.x/s.y,n.fov=n.aspect<1?2*Math.atan(.68/n.aspect)*180/Math.PI:68,n.updateProjectionMatrix();let m=2*Math.PI*d;r.t.value=d,r.speed.value=.5-.5*Math.cos(m),r.distanceTravelled.value=38*(d-Math.sin(m)/(2*Math.PI)),r.fade.value=Ge.smoothstep(d,0,.23)*(1-Ge.smoothstep(d,.67,1)),r.center.value.set(x?.x||0,x?.y||0);let S=f.autoClear;f.autoClear=!1,f.render(t,n),f.autoClear=S}}var Ac=Ge.smootherstep;function cm(i){let e=[];for(let r of[-1,1]){let a=new qt;a.position.set(3.3*r,0,5.6),a.rotation.y=-r*Math.PI/2,i.add(a);let o=new pt({uniforms:{picture:{value:null},mixIn:{value:0},aspect:{value:1},size:{value:new ve}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v; uniform sampler2D picture;uniform float mixIn,aspect;uniform vec2 size;void main(){vec2 d=(v-.5)*min(vec2(.82/aspect,aspect/.82),1.)+.5;vec2 uv=mix(d,gl_FragCoord.xy/size,mixIn);gl_FragColor=vec4(texture2D(picture,uv).rgb,1.);}"}),l=new Ke(new rn(2.56,3.18),o);l.position.set(0,1.49,-.18),a.add(l),l.visible=!1;let c=document.createElement("canvas");c.width=c.height=512;let u=c.getContext("2d");u.strokeStyle="#ecc383",u.lineJoin="round",u.fillStyle=r<0?"#10392f":"#642615";for(let g of[243,224,198])u.beginPath(),u.arc(256,256,g,0,2*Math.PI),u.lineWidth=g===243?13:3,g===243&&u.fill(),u.stroke();u.lineWidth=10,u.stroke(new Path2D(r<0?"M256 114L370 162V251Q363 336 256 405Q149 336 142 251V162Z M201 252L237 289L310 204":"M256 204Q202 158 110 178V337Q202 319 256 365Q310 319 402 337V178Q310 158 256 204V365"));let h=new ki(c);h.colorSpace=yt,h.anisotropy=8;let f=new Ke(new rn(.49,.49),new sn({map:h,alphaTest:.4,toneMapped:!1}));f.position.set(0,3.864,.343),a.add(f);let d=new ai(r<0?10354650:16757368,3.7,3.8);d.position.set(0,2.75,.95),a.add(d),e.push({s:r,screen:l,lamp:d})}function t(){for(let r of e)r.screen.visible=!1}function n(r,a,o,l,c,u,h){let f=e[r<0?0:1],d=f.screen.material.uniforms;f.screen.visible=!0,d.picture.value=c,d.mixIn.value=Ac(a,o*.3,o*.89),d.aspect.value=l.aspect,u.getDrawingBufferSize(d.size.value);let g=Ac(a,0,o),x=Ac(a,0,o*.83),p=h.p,m=1.52-p.y;l.position.set(Ge.lerp(p.x,3.28*r,g*g*(1.65-.65*g)),p.y+m*g+.11*Math.sin(Math.PI*g),Ge.lerp(p.z,5.6,1-(1-g)**1.55)),l.lookAt(3.48*r,1.52,5.6),l.quaternion.slerp(h.q,1-Ac(a,0,Math.min(o*.59,1.48))),l.rotateZ(-r*.026*Math.sin(x*Math.PI)),l.fov=Ge.lerp(h.fov,l.aspect<.86?81:65,x)+3*Math.sin(Math.PI*g),l.updateProjectionMatrix(),l.updateMatrixWorld(),u.render(i,l)}function s(r,a){for(let o of e)o.lamp.intensity=Ge.damp(o.lamp.intensity,r===o.s?8:3.7,7,a)}return{draw:n,reset:t,highlight:s}}var Ec=`
 uniform float exitBay;
 float arrival(vec3 p){
  float bay=clamp((p.z+36.)/47.,0.,1.);
  if(exitBay<11.)bay=clamp(1.+(p.z-exitBay)/min(17.,exitBay+36.),0.,1.);
  float run=exitBay<11.?1.-bay*bay:bay*bay;
  float x=abs(p.x);
  if(p.y<.015)return .045+.34*run+.035*x;
  float wall=.115+.36*run+.045*p.y+.028*cos(p.z*2.244);
  float skylight=.415+.35*run+.022*(3.3-x);
  return mix(wall,skylight,smoothstep(5.68,6.02,p.y));
 }
`;function gM(i,e,t){let n=i.name==="LIGHT"||i.isMeshBasicMaterial&&!i.map,s=i.onBeforeCompile,r=i.customProgramCacheKey();i.customProgramCacheKey=()=>r+(n?"/lamp":"/entrance"),i.onBeforeCompile=function(a,o){s.call(this,a,o),a.uniforms.buildPhase=e,a.uniforms.exitBay=t,a.vertexShader=`uniform float buildPhase; varying vec3 site;
`+Ec+a.vertexShader.replace("#include <project_vertex>",`
   #include <project_vertex>
   if(buildPhase<1.){
    #ifdef USE_INSTANCING
     mat4 part=modelMatrix*instanceMatrix;
    #else
     mat4 part=modelMatrix;
    #endif
    site=(part*vec4(transformed,1.)).xyz;
    vec3 c=part[3].xyz;
    float travel=1.-smoothstep(-.065,.093,buildPhase-arrival(c));
    // Keep both trims, the arch segments and the light strips on their shared supports.
    vec3 offset=c.y<.015?vec3(0.,-.52,0.):vec3(sign(c.x)*.28,-.11,0.)*(1.-smoothstep(1.6,2.72,c.y));
    mvPosition.xyz+=mat3(viewMatrix)*offset*travel;
    gl_Position=projectionMatrix*mvPosition;
   }
  `),a.fragmentShader=`uniform float buildPhase; varying vec3 site;
`+Ec+a.fragmentShader.replace("#include <clipping_planes_fragment>",`
   #include <clipping_planes_fragment>
   float flame=0.,power=1.;
   if(buildPhase<1.){
    vec3 q=fract(floor(site*20.)*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    float salt=fract((q.x+q.y)*q.z);
    float age=buildPhase-arrival(site);
    ${n?`
    if(age<-.01)discard;
    power=smoothstep(-.01,.144,age-.018*(salt-.5));
    flame=power*(1.-power)*(.4+.48*salt);`:`
    age-=.073*(salt-.5);
    if(age<0.)discard;
    flame=(1.-smoothstep(0.,.056,age))*(.22+.94*salt);`}

   }
  `).replace("#include <opaque_fragment>",`
   outgoingLight=outgoingLight*power+vec3(2.45,.74,.14)*flame;
   #include <opaque_fragment>
  `)}}function um(i,e){let t={value:1},n={value:11},s=new Set;i.traverseVisible(d=>{d.isMesh&&d.material.visible&&!d.material.isShaderMaterial&&s.add(d.material)});for(let d of s)gM(d,t,n);if(e){let d=e.material;d.uniforms.buildPhase=t,d.uniforms.exitBay=n,d.vertexShader=`varying vec3 tile;
`+d.vertexShader.replace("vUv = textureMatrix","tile=(modelMatrix*vec4(position,1.)).xyz; vUv = textureMatrix"),d.fragmentShader=`varying vec3 tile;uniform float buildPhase;
`+Ec+d.fragmentShader.replace("#include <tonemapping_fragment>",`
   gl_FragColor.a*=smoothstep(.055,.145,buildPhase-arrival(tile));
   #include <tonemapping_fragment>
  `)}let r=new _t,a=[],o=17,l=()=>(o=o*16807%2147483647)/2147483647;for(let d=0;d<(Ai?11500:23500);d++){let g=d%2?1:-1,x=11-46*l(),p=l()*Math.PI;d%5===0?a.push(3*Math.cos(p),2.79+3*Math.sin(p),8.52-5.6*Math.floor(l()*8)):d%5===1?a.push(g*(d%4<2?1.7:2.38),.012,x):d%5===2?a.push(g*2.92,l()*5.65,x):d%5===3?a.push(g*l()*3,.01,x):a.push(g*(d%4<2?1.39:l()*3),5.95,x)}r.setAttribute("position",new ut(a,3));let c=new Wn(r,new pt({uniforms:{buildPhase:t,exitBay:n},transparent:!0,depthWrite:!1,blending:mn,vertexShader:Ec+`
   uniform float buildPhase;varying float energy,heat;
   void main(){
    vec3 salt=fract(vec3(float(gl_VertexID))*vec3(.76157,.45329,.64089));
    float age=buildPhase-arrival(position)+.05*(salt.x-.5);
    float drift=1.-smoothstep(-.235,.015,age);
    bool trim=gl_VertexID%5<2;
    if(trim)drift=drift*drift*drift;
    float angle=salt.z*6.283+drift*2.6;
    vec3 p=position+drift*vec3(1.38*cos(angle),sin(angle)+.65,4.*salt.y-2.);
    vec4 v=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*v;
    gl_PointSize=clamp((10.+26.*salt.x)/max(1.,-v.z),1.2,6.);
    heat=salt.y;
    energy=smoothstep(-.245,-.07,age)*(1.-smoothstep(-.03,.08,age))*(trim?1.28:.91);
   }`,fragmentShader:`varying float energy,heat;void main(){
   vec2 d=abs(gl_PointCoord-.5);
   gl_FragColor=vec4(1.,.36+.52*heat,.1+.46*heat,energy*(1.-smoothstep(.28,.5,max(d.x,d.y))));
  }`}));c.frustumCulled=!1,c.visible=!1,i.add(c);let u=new ye(920848),h=i.background.clone(),f=i.fog.color.clone();return(d,g=11)=>{t.value=d,n.value=g,c.visible=d<1;let x=Ge.smootherstep(d,.31,.95);i.background.copy(u).lerp(h,x),i.fog.color.copy(u).lerp(f,x)}}function hm(){let i={value:1},e=new WeakSet;function t(n,s){n.traverse(r=>{if(r.isMesh)for(let a of[r.material].flat()){if(!a.visible||a.isShaderMaterial||e.has(a))continue;e.add(a);let o=a.onBeforeCompile,l=a.customProgramCacheKey();a.customProgramCacheKey=()=>l+s,a.onBeforeCompile=function(c,u){o.call(this,c,u),c.uniforms.itemPhase=i;let h=`uniform float itemPhase; varying vec4 itemCell;
`;c.vertexShader=h+c.vertexShader.replace("#include <project_vertex>",`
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
       ${s}
       vec3 scale=vec3(length(part[0].xyz),length(part[1].xyz),length(part[2].xyz));
       itemCell=vec4(transformed*scale*density,clamp(birth,0.,.82));
      }
     `),c.fragmentShader=h+c.fragmentShader.replace("#include <clipping_planes_fragment>",`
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
     `).replace("#include <opaque_fragment>",`
      outgoingLight=outgoingLight*litPart+vec3(2.4,.72,.14)*ember;
      #include <opaque_fragment>
     `)}}})}return{attach:t,phase:i}}var Ji=(...i)=>new L(...i),{clamp:Qh,lerp:fm,smoothstep:_M,smootherstep:dm,damp:xM}=Ge,Ei=Math.PI,mo=i=>Math.atan2(Math.sin(i),Math.cos(i));function ef(i,e,t,n,s){let r=-s*5.6,a=Math.abs(i.z-r),o=Math.sign(i.z-r)||1,l=[i.clone()];a>4.7&&l.push(Ji(.34*i.x-n*.19,1.7,r+o*Math.min(a*.58,5.3))),a>2?l.push(Ji(-.39*n,1.665,r+o*1.55)):i.x*n>1.6&&a>.28&&l.push(Ji(1.13*n,1.655,r+o*.26)),(i.x*n<1.35||a>.32)&&l.push(Ji(.81*n,1.67,r+o*Math.min(.24,a*.15))),l.push(Ji(2.52*n,1.78,r+.024*o),Ji(3.49*n,1.868,r-.027*o),Ji(4.68*n,1.955,r));let c=new Dr(l,!1,"centripetal");c.arcLengthDivisions=460;let u=c.getLength(),h=Math.max(0,u-5.65),f=2.52+Math.min(1.95,Math.sqrt(h)*.315)+.22*Math.abs(mo(-n*Ei/2-e)),d=Qh(.26+h*.007,.26,.51),g=h/u,x=Math.min(.85,g/d,(1-g)/(1-d))*1.26,p=(M,A,w,_,v)=>A+(w-A)*M*M*(3-2*M)+_*M*(1-M)**2-v*M*M*(1-M),m=Math.atan2(i.x-3.4*n,i.z-r),S=e+mo(m-e);return{sec:f,at:M=>{M=Qh(M,0,1);let A=g<.07?M*M*(3-2*M):M<d?p(M/d,0,g,0,x*d):p((M-d)/(1-d),g,1,x*(1-d),0),w=c.getPointAt(Qh(A,0,1)),_=u*(1-A),v=1-_M(_,3.25,8.7),U=dm(M,0,Math.min(.525,1.21/f)),R=Math.atan2(w.x-3.4*n,w.z-r),P=mo(-n*Ei/2-R),O=fm(e,S+mo(R+n*Ei/2)*(1-v)-mo(m+n*Ei/2),U),G=Math.sin(Ei*M)**2,I=-n*.023*G*Math.sin(Ei*v),D=fm(t,.071-.068*v+.035*Math.sin(Ei*v),U);return{pose:[w.x,w.y,w.z,O,D],bank:I,door:1-dm(_,2.32,5.09),lens:3.4*G*(1-v*.88)+1.9*Math.sin(Ei*v),blur:G*.33+.14*Math.sin(Ei*v)}}}}function pm(i){let e={value:0},t={value:new tt(3.3,0,0,0)},n={value:new ye(16760155)},s={sunTime:e,focusBay:t,accentColor:n},r=new qt;i.add(r);let a=7707,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,l=new _t,c=[],u=[];for(let w=0;w<2350;w++)c.push((o()-.5)*4.86,.1+o()*5.9,4.1-o()*40),u.push(o(),o(),o());l.setAttribute("position",new ut(c,3)),l.setAttribute("seed",new ut(u,3));let h=new Wn(l,new pt({uniforms:s,depthWrite:!1,transparent:!0,blending:mn,vertexShader:`attribute vec3 seed;uniform float sunTime;varying float intensity;
 void main(){
 vec3 p=position;
 p.x+=sin(sunTime*.31+seed.y*83.)*.17;p.z+=cos(sunTime*.22+seed.x*31.)*.11;
 p.y+=.25*sin(sunTime*.44+seed.z*6.28);
 vec4 eye=modelViewMatrix*vec4(p,1.);float d=max(.1,-eye.z);
 intensity=(.055+.38*seed.z*seed.z)*(.6+.4*sin(seed.x*54.+sunTime*1.7))*smoothstep(.4,1.4,d)*(1.-smoothstep(7.,17.,d));
 gl_PointSize=clamp((3.+seed.y*8.)/d,1.,6.);gl_Position=projectionMatrix*eye;
 }`,fragmentShader:"varying float intensity;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(1.,.83,.54,intensity*(1.-smoothstep(.1,.5,r)));}"}));r.add(h);let f=new qt;r.add(f);let d=new Ba,g=[[-1.135,.04],[-1.135,2.96],[1.135,2.96],[1.135,.04]];for(let w=0;w<3;w++)d.add(new Or(Ji(...g[w],0),Ji(...g[w+1],0)));let x=new za(d,162,.0075,5,!1),p=new Ke(x,new pt({uniforms:s,transparent:!0,depthWrite:!1,blending:mn,vertexShader:"varying float along;void main(){along=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec4 focusBay;uniform float sunTime;uniform vec3 accentColor;varying float along;void main(){
   float d=min(along,1.-along)*2.;
   float sweep=exp(-pow(abs(d-fract(sunTime*.47))*13.,2.));
   gl_FragColor=vec4(mix(accentColor,vec3(1.),.38+.6*sweep),focusBay.z*(.28+.72*sweep)*smoothstep(d-.15,d+.15,focusBay.z));}`}));f.add(p);let m=new _t,S=[];for(let w=0;w<390;w++)S.push(o(),o(),o());m.setAttribute("position",new ut(S,3));let T=new Wn(m,new pt({uniforms:s,depthWrite:!1,transparent:!0,blending:mn,vertexShader:`uniform float sunTime;uniform vec4 focusBay;varying float f;void main(){
    float t=fract(position.x+sunTime*(.14+.25*position.y));
    float x=sign(position.z-.5)*(1.09+.08*sin(t*4.+position.y*8.));
    vec3 p=vec3(x,t*3.17,.01+position.y*.34);
    p.x*=1.-focusBay.w*.87*t;p.z+=focusBay.w*t*1.36;
    vec4 eye=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*eye;
    f=sin(t*3.14159)*focusBay.z*(.1+position.y*.71)*smoothstep(.1,1.2,-eye.z);
    gl_PointSize=clamp(8.*position.z/max(.15,-eye.z),1.3,7.);
  }`,fragmentShader:"uniform vec3 accentColor;varying float f;void main(){gl_FragColor=vec4(mix(accentColor,vec3(1.),.34),f*(1.-smoothstep(.04,.49,length(gl_PointCoord-.5))));}"}));T.frustumCulled=!1,f.add(T);let M="";function A(w,_,v,U,R,P){e.value=w,r.visible=!P,h.visible=!R;let O=t.value,G=v?v.s+":"+v.i:"";G!==M&&G&&O.z<.11&&(M=G,O.x=3.3*v.s,O.y=-v.i*5.6,f.position.set(2.802*v.s,0,O.y),f.rotation.y=-v.s*Ei/2,n.value.set(v.s<0?6549202:16759649)),O.z=P?0:xM(O.z,G&&G===M?1:0,M===G?8:14,_),O.w=U,f.visible=O.z>.01}return{uniforms:s,update:A}}function mm(){let i=new qt,e={progress:{value:0},variation:{value:0},scale:{value:1}},t=[];for(let o=0;o<630;o++)t.push(o*.6180339887%1,o*.414213562%1,o*.732050807%1);let n=new _t;n.setAttribute("position",new ut(t,3));let s=new Wn(n,new pt({uniforms:e,depthWrite:!1,transparent:!0,blending:mn,vertexShader:`uniform float progress,variation,scale;varying float light;varying float tilt;
  void main(){
   float t=progress;
   float wave=smoothstep(.0,.28,t)*(1.-smoothstep(.62,.93,t));
   float v=position.y,spin=t*(4.7+variation*.34)+position.x*6.283185;
   float radius=(.72+v*.46)*sin(3.14159*clamp(.23+.8*t,0.,1.));
   float h=(position.z-.5)*.56+(t-.48)*1.68+.33*sin(spin*2.+variation);
   vec3 p=vec3(radius*cos(spin),1.92+h,radius*sin(spin)*.68+.05);
   vec4 eye=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*eye;
   tilt=spin*3.+position.y*21.;
   light=wave*(.14+.82*pow(abs(sin(tilt)),6.))*smoothstep(.09,.64,-eye.z);
   gl_PointSize=clamp((2.+11.*position.z*position.z)*scale/max(.22,-eye.z),1.,13.);
  }`,fragmentShader:`varying float light;varying float tilt;void main(){
   float s=sin(tilt),c=cos(tilt);
   vec2 k=mat2(c,-s,s,c)*(gl_PointCoord-.5);
   float sharp=1.-smoothstep(.09,.19,abs(k.x)+abs(k.y)*.34);
   float glow=exp(-16.*dot(k,k));
   gl_FragColor=vec4(1.,.6+.32*sharp,.21+.48*sharp,light*(glow*.6+sharp));
  }`}));s.frustumCulled=!1,i.add(s);let r=[];for(let o=0;o<3;o++){let l=new Float32Array(330),c=new _t,u=new Ft(l,3);u.setUsage(qu),c.setAttribute("position",u);let h=new ps({color:o===0?16768903:16750402,transparent:!0,depthWrite:!1,blending:mn}),f=new zi(c,h);f.frustumCulled=!1,i.add(f),r.push({attr:u,material:h})}function a(o,l){if(i.visible=o[0]==="E"&&l>.001&&l<.935,!i.visible)return;let c=Number(o.slice(1));e.progress.value=l,e.variation.value=c,e.scale.value=Math.min(1.5,innerHeight/780);let u=Ge.smoothstep(l,.02,.29)*(1-Ge.smoothstep(l,.49,.87));r.forEach(({attr:h,material:f},d)=>{f.opacity=u*(d===0?.68:.29);for(let g=0;g<110;g++){let x=g/109,p=l-(1-x)*.27*u,m=p*(5.4+c*.34)+c+d*.097,S=(.99+d*.037)*Math.sin(Math.PI*(.23+.8*p));h.setXYZ(g,S*Math.cos(m),1.92+(p-.48)*1.68+.33*Math.sin(m*2+c)+.022*d,S*Math.sin(m)*.68+.05)}h.needsUpdate=!0})}return i.visible=!1,{group:i,play:a}}var vM=Ge.smoothstep,ys=()=>new L;function yM(){return new pt({uniforms:{pivot:{value:ys()},origin:{value:new ve},archive:{value:0},dest:{value:null},reveal:{value:0},screen:{value:0},area:{value:new tt(0,0,1,1)}},vertexShader:`varying vec2 vUv;uniform vec3 pivot;uniform float reveal,archive;
  void main(){
   vUv=uv;
   float lift=archive*smoothstep(.04,.67,reveal);
   vec3 corner=pivot+(position-pivot)*(1.+lift*.83);
   vec4 eye=modelViewMatrix*vec4(corner,1.);
   eye.z*=1.-lift*.21;
   gl_Position=projectionMatrix*eye;
   // Once the pixels leave the paper, they must also clear the raised frame around it.
   gl_Position.z-=archive*smoothstep(.01,.24,reveal)*.32*gl_Position.w;
  }`,fragmentShader:`uniform sampler2D dest;uniform float reveal,screen,archive;uniform vec4 area;uniform vec2 origin;varying vec2 vUv;
  float rand2(vec2 p){
   vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
   a+=dot(a,a.yzx+33.33);
   return fract((a.x+a.y)*a.z);
  }
  float field(vec2 p){
   vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
   return mix(mix(rand2(i),rand2(i+vec2(1,0)),f.x),mix(rand2(i+vec2(0,1)),rand2(i+1.),f.x),f.y)-.5;
  }
  void main(){
   vec2 s=(gl_FragCoord.xy-area.xy)/area.zw;
   vec2 uv=vec2(vUv.x,1.-vUv.y);
   if(archive>.5){
    if(reveal<=0.)discard;
    vec2 xy=(s-origin)*vec2(area.z/area.w,1.);
    float start=smoothstep(.0,.40,reveal),rush=smoothstep(.52,1.,reveal);
    vec2 q=abs(uv-.5)*vec2(1.54,1.19);
    float radius=pow(dot(q*q,q*q),.25);
    vec2 scatter=xy*(1.-.42*reveal)+vec2(.013,-.052)*reveal;
    float grain=.125*field(scatter*11.)+.052*field(scatter*42.)+.035*field(scatter*139.);
    float dist=radius-.38*start-.083*reveal-.62*rush+.08*(1.-start)+grain;
    float rim=1.-smoothstep(.0,.112,abs(dist));
    vec2 cell=xy*clamp(area.w*.52,180.,440.);
    float seed=rand2(floor(cell));
    float fleck=1.-smoothstep(.16,.49,length(fract(cell)-.5));
    float spray=fleck*step(.49,seed)*rim;
    float coat=smoothstep(-.013,.013,-dist+rim*.064*(seed-.5));
    float opacity=mix(coat,1.,spray)*smoothstep(.0,.095,reveal);
    vec2 ray=s-mix(origin,vec2(.5),rush);
    float pull=1.-smoothstep(.11,.96,reveal);
    vec2 offset=ray*(1.+.86*pull+rim*(seed-.5)*.055);
    vec2 soft=sign(offset)*(.3+.2*(1.-exp(-5.*max(abs(offset)-.3,0.))));
    vec2 pos=mix(offset,soft,smoothstep(.3,.45,abs(offset)));
    vec3 room=texture2D(dest,.5+mix(pos,ray,rush)).rgb;
    room+=vec3(1.,.51,.17)*(.78*spray+.17*exp(-abs(dist)*74.))*(1.-smoothstep(.86,1.,reveal));
    gl_FragColor=vec4(room,opacity);
    return;
   }
   vec2 d=min(uv,1.-uv);
   float border=min(d.x,d.y);
   float wave=sin(3.14159265*reveal)*(1.-screen);
   float arc=length((uv-.5)*vec2(1.32,1.));
   float spark=wave*exp(-abs(arc-reveal*.89)*46.);
   vec2 pos=mix(uv,s,screen);
   vec2 bend=(pos-.5)*(.055*wave+.018*spark);
   vec3 col=texture2D(dest,pos-bend).rgb;
   col.r=mix(col.r,texture2D(dest,pos-bend*1.24).r,wave);
   col.b=mix(col.b,texture2D(dest,pos-bend*.76).b,wave);
   float gleam=exp(-border*67.)*.84+exp(-border*12.)*.19;
   col+=vec3(1.,.68,.32)*(wave*gleam+.16*spark);
   float front=clamp(1.-border*2.,0.,1.);
   float opacity=smoothstep(front*.72,.28+front*.72,reveal);
   float seal=exp(-abs(reveal-(.14+front*.72))*40.)*wave;
   gl_FragColor=vec4(col+vec3(.68,.43,.12)*seal,opacity);
  }`,transparent:!0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}function MM(i){let e=i.scene,t=i.animations.find(v=>v.name==="gate"),n=new Ks(e);n.clipAction(t).play();let s,r,a,o;e.traverse(v=>{v.name==="CAM"&&v.isCamera&&(s=v),v.name==="WINDOW"&&v.isMesh&&(r=v),v.material?.name==="S07_Map"&&(o=v.material),v.userData.gate&&(a=typeof v.userData.gate=="string"?JSON.parse(v.userData.gate):v.userData.gate)});let l=e.getObjectByName("E07_Layer1");l&&(l.visible=!1),r.material=r.material.clone();let c=yM();r.add(new Ke(r.geometry,c)),o&&(o.onBeforeCompile=v=>{v.uniforms.inset=c.uniforms.dest,v.uniforms.viewport=c.uniforms.area,v.fragmentShader=`uniform sampler2D inset;uniform vec4 viewport;
`+v.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
   vec2 photo=(vMapUv-.5)*vec2(2.,-2.);
   if(max(abs(photo.x),abs(photo.y))<.5){
    float aspect=(16./9.)*viewport.w/viewport.z;
    gl_FragColor.rgb=texture2D(inset,.5+photo*min(vec2(aspect,1./aspect),1.)).rgb;
   }`)});let u=r.geometry,h=u.index?[0,1,2].map(v=>u.index.getX(v)):[0,1,2],f=h.map(v=>new L().fromBufferAttribute(u.attributes.position,v)),d=h.map(v=>new ve().fromBufferAttribute(u.attributes.uv,v)),g=d[1].x-d[0].x,x=d[1].y-d[0].y,p=d[2].x-d[0].x,m=d[2].y-d[0].y,S=g*m-p*x,T=f[1].clone().sub(f[0]),M=f[2].clone().sub(f[0]),A=T.clone().multiplyScalar(m).addScaledVector(M,-x).divideScalar(S),w=M.clone().multiplyScalar(g).addScaledVector(T,-p).divideScalar(S),_=f[0].clone().addScaledVector(A,.5-d[0].x).addScaledVector(w,.5-d[0].y);return n.setTime(0),c.uniforms.pivot.value.copy(_),{root:e,mixer:n,cam:s,win:r,face:c,info:a,duration:a.duration,local:{centre:_,right:_.clone().add(A),up:_.clone().sub(w)}}}function gm(i){let e=mm(),t,n=new vs,s={},r=new ve,a=new ii,o=new qi(-1,1,1,-1,0,2),l={outside:{value:null},speed:{value:0}},c=new pt({uniforms:l,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D outside;uniform float speed;
  void main(){vec3 c=vec3(0.);vec2 d=(v-.5)*speed*.097;for(int i=0;i<9;i++)c+=texture2D(outside,v+d*(float(i)*.125-.5)).rgb;gl_FragColor=vec4(c/9.,1.);}`}),u=new Ke(new rn(2,2),c);u.frustumCulled=!1,a.add(u);let h={value:null};function f(D){i.getDrawingBufferSize(r);let B=D.value;(!B||B.image.width!==r.x||B.image.height!==r.y)&&(B?.dispose(),B=new Pa(r.x,r.y),B.minFilter=B.magFilter=wt,D.value=B),i.copyFramebufferToTexture(B)}async function d(D,B){t=await lm();let z=Object.entries(D),ee=z.length;async function k(){for(;z.length;){let[q,Q]=z.shift();s[q]=MM(await $r(n,Q)),B(Object.keys(s).length/ee)}}return await Promise.all([k(),k(),k(),k()]),s}function g(D,B){let z=[],ee=[],k=Object.values(s).map(q=>q.face.uniforms);D.traverse(q=>{q.visible||(z.push(q),q.visible=!0),q.frustumCulled&&(ee.push(q),q.frustumCulled=!1)}),k.forEach(q=>q.reveal.value=.5),i.render(D,B),t(i,.5,!1),k.forEach(q=>q.reveal.value=0),z.forEach(q=>q.visible=!1),ee.forEach(q=>q.frustumCulled=!0)}let x={p:ys(),q:new It,s:ys()},p={p:ys(),q:new It},m=new Le,S=ys(),T=ys(),M=ys(),A=ys();function w(D,B){let z=D.win.matrixWorld;S.copy(D.local.centre).applyMatrix4(z),T.copy(D.local.right).applyMatrix4(z).sub(S),M.copy(D.local.up).applyMatrix4(z).sub(S),A.crossVectors(T,M).normalize();let ee=Math.min(M.length(),T.length()/B.aspect)/(2*Math.tan(B.fov*Math.PI/360))*(D.info.code==="S02"?.81:.985);p.p.copy(S).addScaledVector(A,ee),m.lookAt(p.p,S,M.normalize()),p.q.setFromRotationMatrix(m)}function _(D,B,z,ee,k){if(D.mixer.setTime(Math.min(B,D.duration-1e-4)),D.root.updateMatrixWorld(!0),D.cam.matrixWorld.decompose(x.p,x.q,x.s),ee&&B<D.duration*.17){let Q=1-Ge.smootherstep(B,0,D.duration*.17);x.p.lerp(ee.p,Q),x.q.slerp(ee.q,Q)}w(D,z);let q=Ge.smootherstep(B,D.duration*.71,D.duration);if(z.position.lerpVectors(x.p,p.p,q),z.quaternion.slerpQuaternions(x.q,p.q,q),k){let Q=T.copy(z.position).sub(S),fe=Q.length(),Re=(fe**6+k**6)**(1/6);z.position.copy(S).addScaledVector(Q,Re/fe),m.lookAt(z.position,S,M.set(0,1,0)),p.q.setFromRotationMatrix(m),z.quaternion.slerp(p.q,Math.min(1,(Re-fe)/(k*.5)))}z.updateMatrixWorld(!0)}function v(D,B,z,ee){i.getDrawingBufferSize(r);let k=D.face.uniforms,[q,Q]=D.info.reveal;if(k.archive.value=D.archive?1:0,k.dest.value=z,D.archive){let fe=S.copy(D.local.centre).applyMatrix4(D.win.matrixWorld).project(ee);k.origin.value.set(.5+.5*fe.x,.5+.5*fe.y),k.reveal.value=Ge.clamp((B-q)/(D.duration+fo-q),0,1)}else k.reveal.value=Ge.smootherstep(B,q,Q);k.screen.value=Ge.smootherstep(B,D.duration*.72,D.duration*.982),k.area.value.set(0,0,r.x,r.y)}function U(D){return D==="E00"?2.15:s[D].info.reveal[0]}function R(D){return D==="E00"?2.42:s[D].duration+(D[0]==="S"?fo:0)}function P(D,B,z,ee,k,q,Q){let fe=s[D];fe.archive=D[0]==="S",e.group.parent!==fe.root&&fe.root.add(e.group),e.play(D,B/fe.duration);let Re=B;if(fe.archive&&B>U(D)){let Z=U(D),se=fe.duration-Z,xe=B-Z,Ee=.32*se*(1-Math.exp(-xe/(.32*se)));Re=Z+Ee+(se-Ee)*Ge.smootherstep(xe/(se+fo),.54,1)}_(fe,Re,ee,k,Q),v(fe,B,q,ee),i.render(z,ee)}function O(D,B,z,ee){let k=s[D],q=Jh*(1+(B-R(D))/om);if(q<=0)return;let Q=S.copy(k.local.centre).applyMatrix4(k.win.matrixWorld).project(z);Q.multiplyScalar(1-vM(q,.22,Jh)),t(i,q,ee,Q)}function G(D){e.group.visible=!1;let B=s[D];B&&(B.mixer.setTime(0),B.face.uniforms.reveal.value=0)}function I(D){f(h),l.outside.value=h.value,l.speed.value=D,i.render(a,o)}return{load:d,warm:g,draw:P,rush:O,length:R,live:U,rest:G,smudge:I,gates:s}}var Rc=class extends ii{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new ri;e.deleteAttribute("uv");let t=new Xn({side:Jt}),n=new Xn,s=new ai(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ke(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Gn(e,n,6),o=new ft;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ke(e,Jr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ke(e,Jr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ke(e,Jr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Ke(e,Jr(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new Ke(e,Jr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Ke(e,Jr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Jr(i){return new ka({color:0,emissive:16777215,emissiveIntensity:i})}var go=class i extends Ke{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new ye(t.color):new ye(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Rn,h=new L,f=new L,d=new L,g=new Le,x=new L(0,0,-1),p=new tt,m=new L,S=new L,T=new tt,M=new Le,A=new fn(r,a,{samples:c,type:Ln}),w=new pt({name:l.name!==void 0?l.name:"unspecified",uniforms:xc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=A.texture,w.uniforms.color.value=s,w.uniforms.textureMatrix.value=M,this.material=w,this.onBeforeRender=function(_,v,U){let R=this.getReflectionCamera(U);if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(U.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),m.subVectors(f,d),m.dot(h)>0===!0&&this.forceUpdate===!1)return;m.reflect(h).negate(),m.add(f),g.extractRotation(U.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(d),S.subVectors(f,x),S.reflect(h).negate(),S.add(f),R.position.copy(m),R.up.set(0,1,0),R.up.applyMatrix4(g),R.up.reflect(h),R.lookAt(S),R.far=U.far,R.updateMatrixWorld(),R.projectionMatrix.copy(U.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(R.projectionMatrix),M.multiply(R.matrixWorldInverse),M.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(R.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let O=R.projectionMatrix;R.isOrthographicCamera?(T.x=(Math.sign(p.x)+O.elements[8])/O.elements[0],T.y=(Math.sign(p.y)+O.elements[9])/O.elements[5],T.z=-U.far,T.w=1):(T.x=(Math.sign(p.x)+O.elements[8])/O.elements[0],T.y=(Math.sign(p.y)+O.elements[9])/O.elements[5],T.z=-1,T.w=(1+O.elements[10])/O.elements[14]),p.multiplyScalar(2/p.dot(T)),O.elements[2]=p.x,O.elements[6]=p.y,R.isOrthographicCamera?(O.elements[10]=p.z-o,O.elements[14]=p.w-1):(O.elements[10]=p.z+1-o,O.elements[14]=p.w),n.visible=!1;let G=_.getRenderTarget(),I=_.xr.enabled,D=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(A),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(v,R),_.xr.enabled=I,_.shadowMap.autoUpdate=D,_.setRenderTarget(G);let B=U.viewport;B!==void 0&&_.state.viewport(B),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),n.material.dispose()},this.getReflectionCamera=function(_){let v=this._reflectionCameras.get(_);return v===void 0&&(v=_.clone(),this._reflectionCameras.set(_,v)),v}}};go.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var ar,Kn=!0,we=i=>document.getElementById(i),{N:SM,B:bM,M:_m,W:wM}=window.plans,Vt=we("walk"),ln=we("hud"),jt=we("index"),Cc=(...i)=>new L(...i),tf=matchMedia("(prefers-reduced-motion:reduce)"),lt=tf.matches;tf.onchange=()=>{lt=tf.matches,lt&&(Mo(),Ze&&(Ze.t=1))};var gn=(i,e)=>we(i).textContent=e,At=new ii,Ie=new Ct(67,1,.031,68),xm=new Za,hi=Ge.clamp,wm=Ge.lerp,Zt=Math.PI,Un=(i,e)=>(i>0?"E":"S")+"0"+(e+1),Nc=(i,e)=>e<0?i<0?"Atrium SMKI":"Daftar isi Etika Profesi":SM[(i+1)/2][e],Tm=i=>i>0?"Etika Profesi Teknologi Informasi":"SMKI",$e,gt,Je,Ze,Rt=!1,fi,Ms=0,ke=null,ji=-1,Yt,rr=0,vm=0,As=null,bs=!1,on={},Ut=0,pi=.072;var Ci=0,$n=we("tip"),ui={},Am=[],xn=!1;var Em=[],_n,Rm=[],Cm,Cs=(i,e,t,n=0,s=.065)=>[i,e,t,n,s],uf=Cs(0,1.66,11.28,0,.045);Ie.rotation.order="YXZ";function ts(i){Ie.position.fromArray(i),Ut=i[3],pi=i[4],Ie.rotation.set(pi,Ut,0,"YXZ"),Ie.updateMatrixWorld()}ts(uf);function TM(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d"),t=e.createImageData(512,512);for(let s=0;s<t.data.length;s+=4){let r=s/4%512,a=Math.floor(s/2048),o=208+34*Math.random()+12*Math.sin(r*.34+Math.sin(a*.025)*3)+5*Math.sin(r*1.3+a*.04);t.data.set([o,o,o,255],s)}e.putImageData(t,0,0);let n=new ki(i);return n.wrapS=n.wrapT=ti,n.repeat.set(1,2),n}var hf,vn,ea,ym=0,ta=hm(),Ic={x:0,z:0,turn:0,pan:0,tilt:0};function Mo(){for(let i in Ic)Ic[i]=0}function sa(){Ie.fov=Ie.aspect<.86?81:65,Ie.updateProjectionMatrix()}function nf(i,e){i.onBeforeCompile=t=>{Object.assign(t.uniforms,hf.uniforms),e&&Object.assign(t.uniforms,{triMap:{value:e.map},triScale:{value:e.scale}}),t.vertexShader=`varying vec3 galleryPos,galleryN;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
   #ifdef USE_INSTANCING
    galleryPos=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;galleryN=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*objectNormal);
   #else
    galleryPos=(modelMatrix*vec4(transformed,1.)).xyz;galleryN=normalize(mat3(modelMatrix)*objectNormal);
   #endif`),t.fragmentShader=`uniform float sunTime; uniform vec4 focusBay; uniform vec3 accentColor; varying vec3 galleryPos,galleryN;
`+(e?`uniform sampler2D triMap;uniform float triScale;
`:"")+t.fragmentShader.replace("#include <map_fragment>",e?`#include <map_fragment>
    vec3 tw=pow(abs(galleryN),vec3(4.));tw/=tw.x+tw.y+tw.z;vec3 tq=galleryPos/triScale;
    diffuseColor.rgb*=(texture2D(triMap,tq.zy)*tw.x+texture2D(triMap,tq.xz)*tw.y+texture2D(triMap,tq.xy)*tw.z).rgb;`:"#include <map_fragment>").replace("#include <opaque_fragment>",`
    vec3 p=galleryPos;
    float ax=abs(p.x);
    float s=sign(p.x);
    float z=mod(p.z+2.8,5.6)-2.8;
    float u=mod(p.z-s*1.815+2.8,5.6)-2.8;
    float lamp=length(vec3(u,p.y-1.83,ax-2.82));
    float d=length(vec2(max(0.,ax-1.17),z*.44));
    float well=clamp(1.0-abs(ax-6.94)*.38,0.,1.);
    float top=1.-smoothstep(4.3,6.,p.y);
    outgoingLight*=0.32+.56*exp(-d*.52)+.59*well;
    outgoingLight+=diffuseColor.rgb*(vec3(1.,.58,.24)*min(3.9,.54/(.08+lamp*lamp)) + vec3(.62,.78,1.)*.99*exp(-d*.75)+well*.59);
    outgoingLight*=.68+.32*smoothstep(.0,.43,p.y);
    outgoingLight+=vec3(1.,.56,.24)*.029*exp(-lamp*2.);
    float shaft=p.z-.43*p.x-.22*p.y+.055*sin(sunTime*.4);
    float day=pow(max(0.,cos(shaft*1.122)),11.)*.085+pow(max(0.,cos(shaft*5.61)),13.)*.041;
    outgoingLight+=diffuseColor.rgb*vec3(1.,.78,.46)*day*(1.-smoothstep(1.6,3.8,ax));
    vec2 delta=p.xz-focusBay.xy;
    float sideLight=exp(-.6*dot(delta,delta))*(1.-smoothstep(3.7,5.,p.y));
    float ripple=exp(-9.*abs(p.y-.42*delta.y-4.5*focusBay.w));
    outgoingLight+=accentColor*focusBay.z*sideLight*(diffuseColor.rgb*(.69+.58*focusBay.w)+.065+.19*ripple);
    // Slats, cornice teeth and roof ribs repeat every few centimetres; far down the corridor they fall below a pixel and
    // crawl as the camera moves, so above the doors the light hazes toward the fog colour with distance.
    outgoingLight=mix(outgoingLight,fogColor*.5,.5*smoothstep(4.2,6.,p.y)*smoothstep(6.,26.,distance(p,cameraPosition)));
    #include <opaque_fragment>`)},i.customProgramCacheKey=()=>e?"gallery-tri":"gallery"}function AM(){var x;let i=Vt.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!i)return yo();Je=new Mc({canvas:Vt,context:i,alpha:!0}),Je.toneMapping=$a,Je.toneMappingExposure=1.06;let e=innerWidth<780;At.background=new ye(1645077),At.fog=new wa(7365199,.027);let t=new qr(Je),n=new Rc;At.environment=t.fromScene(n,.05).texture,At.environmentIntensity=.54,n.dispose(),t.dispose(),At.add(new Ga(16773069,15124386,.87)),hf=pm(At);let s=TM(),r={},a=window.corridor.tex;for(let[p,m]of Object.entries(_m)){let S=["brass","gold","bronze"].includes(p),T=["oak","teak","walnut"].includes(p),M=["limestone","travertine","floor","tile"].includes(p),A=["glass","light","white"].includes(p),w=a[p]&&{map:new qs().load("data:image/jpeg;base64,"+a[p][0]),scale:a[p][1]};w&&(w.map.colorSpace=yt,w.map.wrapS=w.map.wrapT=ti,w.map.anisotropy=8);let _=A?new sn({color:"#"+m,toneMapped:!1}):new Xn({color:w?16777215:"#"+m,roughness:S?.29:T?.46:.59,metalness:S?.79:.047,map:w?null:T||M?s:null});A||nf(_,w),r[p]=_}Cm=r.white;let o=new ri,l=new Da(.5,.5,1,28),c=new Map,u=[];for(let p of bM){let m=p.slice();if(m[0]==="Portico"&&m[4]<0&&(m[4]-=7.84),m[0]==="Arcade"&&m[7]>40&&(m[7]+=7.84,m[4]-=3.92),u.push(m),m[0]==="Arcade"&&m[4]<-2.6){let S=m.slice();S[4]-=7.84,u.push(S)}if(m[0]==="Vault.00"||m[0]==="Arcade"&&m[4]<1.4){let S=m.slice();S[4]-=5.6,u.push(S)}}for(let p of[-1,1]){u.push(["Arcade","b","walnut",3.22*p,-10.1,3,.19,3.55,6,0,0]);for(let m=0;m<29;m++)u.push(["Arcade","b","teak",3.106*p,-8.43-m*.12,3,.08,.061,6,0,0]);for(let m of[.18,1.17,4.52,5.86])u.push(["Arcade","b","brass",3.05*p,-10.1,m,.079,3.5,.047,0,0])}u.push(["Arcade","b","glass",0,-10.12,6.04,2.62,3.47,.08,0,0]);for(let p of u){if(p[0].startsWith("Emblem.")&&window.gates?.[p[0].slice(-3)]||/^(Facade|Door|Salon)\./.test(p[0]))continue;let[m,S,T]=p,A=(m.startsWith("Door")?m:m.startsWith("Salon")||m.startsWith("Emblem")?m.slice(-3):"Hall")+"/"+S+"/"+T;c.has(A)||c.set(A,[]),c.get(A).push(p)}let h=new ft;for(let[p,m]of c){let[S,T,M]=p.split("/"),A=new Gn(T==="b"?o:l,r[M],m.length);m.forEach(([,w,_,v,U,R,P,O,G,I,D],B)=>{h.position.set(v,R,-U),h.rotation.set(0,I,-D,"YXZ"),h.scale.set(P,G,O),h.updateMatrix(),A.setMatrixAt(B,h.matrix)}),A.computeBoundingSphere(),S.length===3&&((ui[S]??(ui[S]=[])).push(A),A.visible=!1),At.add(A)}let f=wM.slice();for(let p of[-1,1]){let m="Facade."+Un(p,-1),S=-p*Zt/2;f.push([m,"white",p<0?"SMKI":"Etika Profesi",p*2.882,-5.6,3.312,p<0?1:1.95,.231,S,1],[m,"page",p<0?"ATRIUM":"INDEKS",p*2.964,-5.6+p*1.815,1.94,.635,.123,S,0],[m,"gold",p<0?"KARTU P\u201317":"DAFTAR ISI",p*2.964,-5.6+p*1.815,1.516,.68,.077,S,0])}f.push(["Salon.S00","gold","S M K I",-9.874,-5.6,3.371,1.697,.147,Zt/2,0],["Salon.S00","page","Pintu Masuk Atrium",-9.847,-5.6,3,2.58,.265,Zt/2,1]);for(let[p,m,S,T,M,A,w,_,v,U]of f){let R=document.createElement("canvas"),P=R.getContext("2d");R.width=Ai?S.length<=4?256:512:1024,R.height=Math.max(64,Math.round(R.width*_/w*1.49)),P.font=(U?"normal ":"bold ")+Math.round(R.height*.75)+"px "+(U?"Georgia":"Arial"),P.fillStyle="#"+_m[m],P.textAlign="center",P.textBaseline="middle",P.fillText(S,R.width/2,R.height*.52,R.width*.974);let O=new ki(R);O.colorSpace=yt,O.anisotropy=4;let G=new Ke(new rn(w,_*1.49),new sn({map:O,transparent:!0,depthWrite:!1,toneMapped:!1}));G.position.set(T,A,-M),G.rotation.y=v,At.add(G),p.startsWith("Salon")&&((ui[x=p.slice(-3)]??(ui[x]=[])).push(G),G.visible=!1)}let d=new ai(16767648,4,5.5,2);d.position.set(0,3.25,0),Ie.add(d),At.add(Ie);let g=new Zs(16773077,1.05);g.position.set(.3,5,2),At.add(g);for(let p=-1;p<7;p++)for(let m of[-1,1]){let S=new Ke(new ri(.1,4.44,4.94),new sn({visible:!1}));S.position.set(m*2.992,2.22,-p*5.6),S.userData={i:p,s:m},At.add(S),Am.push(S)}if(!e){let p=new go(new rn(4.57,48.29),{textureWidth:672,textureHeight:364,multisample:0,color:5591109,clipBias:.002});p.material.transparent=!0,p.material.depthWrite=!1,p.material.fragmentShader=p.material.fragmentShader.replace("blendOverlay( base.rgb, color ), 1.0","blendOverlay( base.rgb, color ), 0.29"),p.material.fragmentShader.includes("0.29")||(p.material.fragmentShader=p.material.fragmentShader.replace("#include <tonemapping_fragment>",`gl_FragColor.a=.27;
#include <tonemapping_fragment>`)),p.rotation.x=-Zt/2,p.position.set(0,.008,-12.08),At.add(p),na=p}ar=cm(At),$e=gm(Je),pf(df())}var ff="galeri-grafis",na=null,di="imersif";function df(){let i;try{i=localStorage.getItem(ff)}catch{}return i==="lancar"||i==="imersif"?i:matchMedia("(pointer:coarse)").matches||innerWidth<820?"lancar":"imersif"}function pf(i){di=i,na&&(na.visible=i==="imersif"),mf(i),Im()}var mf=i=>{for(let e of document.querySelectorAll(".grafis button"))e.setAttribute("aria-pressed",e.dataset.grafis===i)};addEventListener("storage",i=>{i.key===ff&&Je&&pf(df())});for(let i of document.querySelectorAll(".grafis button"))i.onclick=()=>{let e=i.dataset.grafis;try{localStorage.setItem(ff,e)}catch{}Je?pf(e):mf(e)};mf(df());function Im(){if(!Je||!innerWidth||!innerHeight)return;let i=Ai?di==="lancar"?52e4:88e4:di==="lancar"?21e5:36e5;Je.setDrawingBufferSize(innerWidth,innerHeight,Math.min(devicePixelRatio,di==="lancar"?1:Ai?1.35:1.6,Math.sqrt(i/(innerWidth*innerHeight)))),Ie.aspect=innerWidth/innerHeight,Ie.fov=Ie.aspect<.86?81:65,Ie.updateProjectionMatrix()}var Pm={"-1":[new ye(1329733),new ye(2322533)],1:[new ye(8795680),new ye(12603956)]},Ss=[];for(let i=-1;i<7;i++)for(let e of[-1,1])Ss.push({s:e,i,key:Un(e,i),m:new Le().compose(Cc(e*3.3,0,-5.6*i),new It().setFromAxisAngle(Cc(0,1,0),-e*Zt/2),Cc(1,1,1))});var Mm=new Le,_o=new Le,Ri,sf,rf,Lm;async function EM(){let i=u=>$r(new vs,u),[e,t,n]=await Promise.all([i(window.corridor.facade),i(window.corridor.salon),i(window.corridor.shutters)]);e.scene.updateMatrixWorld(!0);let s=[];e.scene.traverse(u=>{if(!u.isMesh)return;let h=u;for(;h.parent!==e.scene;)h=h.parent;let f=u.matrixWorld.clone(),d=["PRIMARY","ACCENT"].indexOf(u.material.name);if(u.material.name!=="LIGHT"&&nf(u.material),h.name.startsWith("PIP_")){s.push({o:u,local:f,k:Number(h.name.slice(4))});return}d>=0&&u.material.color.set(16777215);let g=new Gn(u.geometry,u.material,Ss.length);Ss.forEach((x,p)=>{g.setMatrixAt(p,_o.multiplyMatrices(x.m,f)),d>=0&&g.setColorAt(p,Pm[x.s][d])}),g.computeBoundingSphere(),At.add(g),h.name.startsWith("DOOR_")&&Em.push({inst:g,local:f,dir:h.name==="DOOR_L"?-1:1})});let r=s[0].o,a=new Gn(r.geometry,r.material,Ss.length*(s.length-1)),o=new Gn(r.geometry,Cm,Ss.length),l=0,c=0;for(let u of Ss)for(let h of s)_o.multiplyMatrices(u.m,h.local),h.k===Math.max(1,u.i+1)?o.setMatrixAt(c++,_o):a.setMatrixAt(l++,_o);for(let u of[a,o])u.computeBoundingSphere(),At.add(u);t.scene.traverse(u=>{u.isMesh&&u.material.name!=="LIGHT"&&nf(u.material)}),_n=t.scene,_n.visible=!1,At.add(_n),Ri=n.scene,Ri.position.z=-3.64,_n.add(Ri),Ri.traverse(u=>{u.material?.name==="Enamel"&&(Lm=u.material)}),sf=new Ks(Ri),rf=n.animations[0],sf.clipAction(rf).play(),Rm=["PODIUM","PODIUM_TOP"].map(u=>_n.getObjectByName(u))}function es(i,e,t=e){for(let[n,s]of Object.entries(ui))for(let r of s)r.visible=i===n;for(let{inst:n,local:s,dir:r}of Em)Ss.forEach((a,o)=>{Mm.makeTranslation(a.key===i?r*1.119*e:0,0,0),n.setMatrixAt(o,_o.multiplyMatrices(a.m,Mm).multiply(s))}),n.instanceMatrix.needsUpdate=!0;if(_n&&(_n.visible=!!i&&i!=="E00",_n.visible&&(Ri.visible=i!=="S00",Ri.visible&&sf.setTime((rf.duration-1e-4)*t)),_n.visible&&_n.name!==i)){_n.name=i;let n=Ss.find(s=>s.key===i);_n.position.set(n.s*3.3,0,-5.6*n.i),_n.rotation.y=-n.s*Zt/2,Lm.color.set(n.s<0?1268043:8400155),Ri.scale.y=i==="E06"?1.18:1,Ri.position.y=1.13*(1-Ri.scale.y);for(let s of Rm)s.visible=i!=="S00";_n.traverse(s=>{if(s.isMesh){let r=["PRIMARY","ACCENT"].indexOf(s.material.name);r>=0&&s.material.color.copy(Pm[n.s][r])}})}}function gf(i,e,t=0,n){on={},Ci=0,Yt=null,$n.hidden=!0;let s=[...Ie.position.toArray(),Ut,pi];i[3]=Ut+Math.atan2(Math.sin(i[3]-Ut),Math.cos(i[3]-Ut)),Ze={from:s,to:i,sec:lt&&!Rt?.015:e,t:0,open:t,after:n}}function ns(i){Kn=i,Mo(),on={},Ci=0,Yt=As=null,bs=!1,ar?.reset(),es("",0)}function Nm(i){ns(!0),ln.hidden=!0;let e=.72+Math.sqrt(Math.abs(11.13-Ie.position.z))*.37;gf(Cs(0,1.66,11.13,0,.045),e,0,()=>{sa(),i?i():Tn()})}function Es(i){if(!(fi||Ze||xn||Rt)){if(i<0&&Je)return Rs(i,-1);if(jt.open&&jt.close(),ke)return or(()=>Es(i));if(Je&&(!Kn||Ie.position.z<4.1||Math.abs(Ie.position.x)>1.3))return Uc(i,-1),Nm(()=>Ts(i,-1));Ts(i,-1)}}function Rs(i,e,t=!0){if(e===-1&&(i>0||!Je))return Es(i);if(Ze||xn||fi)return;Kn&&Je&&ns(!1),sa();let n=jt.open&&t&&!Rt;if(jt.open&&jt.close(),!Je){Ts(i,e);return}if(ke&&n&&ke.s===i&&ke.i===e)return Ts(i,e);if(ke)return or(()=>Rs(i,e,t));let s=t&&!Rt?Uc(i,e):null;ke={s:i,i:e};let r=-5.6*e,a=Un(i,e),o=-i*Zt/2;ln.hidden=!0;let l=ef(Ie.position,Ut,pi,i,e);Mo(),on={},Ci=0,Yt=null,$n.hidden=!0,As=null,es(a,0),s&&!s.ready&&(gn("preload","Menyiapkan "+Nc(i,e)),we("preload").hidden=!1,gn("cancel","Batalkan"),we("cancel").hidden=!1),Ze={path:l,t:0,sec:lt?.012:l.sec,key:a,s:i,wait:s&&(!s.ready||i>0&&!lt)?s:null,after:()=>{if(Rt){Ms=rr+1.85;return}t?Ts(i,e):Tn()}}}function or(i){if(!ke||Ze)return;let{s:e,i:t}=ke,n=-5.6*t;ln.hidden=!0;let s=ef(Cc(0,1.66,n+1.91),0,.06,e,t),r=Ie.quaternion.clone(),a=Ie.position.clone();Ze={path:s,t:0,sec:lt?.012:2.4,key:Un(e,t),s:e,back:!0,from:r,pos:a,after:()=>{ke=null,ji=-1,es("",0),t<0&&ns(!0),i?i():Tn()}}}function RM(i){let e=Ze;if(e.t=Math.min(1,e.t+i/e.sec),e.path){let n=e.path.at(e.back?1-e.t:e.t);if(ts(n.pose),e.back&&e.t<.28){let r=1-Ge.smootherstep(e.t,0,.28);Ie.quaternion.slerp(e.from,r),Ie.position.lerp(e.pos,r)}Ie.rotateZ(n.bank),Ie.fov=(Ie.aspect<.86?81:65)+n.lens,Ie.updateProjectionMatrix(),Ie.updateMatrixWorld();let s=lt?1:hi(1-(e.back?e.t:1-e.t)*e.sec/(e.back?1.13:1.48),0,1);!lt&&!Rt&&!e.back&&!e.click&&e.s<0&&s>.08&&e.key!=="S00"&&(e.click=!0,kt[-1]?.el.contentWindow?.portalLatch?.()),e.back?ea(lt?1:hi((e.t-.51)/.49,0,1),-ke.i*5.6+1.91):ta.phase.value=lt?1:hi(1-(1-e.t)*e.sec/2.24,0,1),e.blur=n.blur,e.opened=n.door,es(e.key,n.door,s),e.t>=1&&(Ze=null,sa(),e.after?.());return}let t=e.t*e.t*e.t*(10+e.t*(-15+6*e.t));if(ts(e.from.map((n,s)=>wm(n,e.to[s],t))),e.open===3){let n=Math.sin(Zt*t),s=ke.s;Ie.position.z+=n*s*.183,Ie.position.y+=.048*n,Ie.rotateY(s*n*.047),Ie.rotateZ(-.017*n),es(Un(ke.s,ke.i),Ge.smootherstep(e.t,0,.605))}else e.open&&es(Un(ke.s,ke.i),e.open===1?t:e.open===2?1:1-t);e.t>=1&&(Ze=null,e.after?.())}function sr(i,e){let t=document.createElement("button");t.textContent=i,t.onclick=e,we("pair").append(t)}function Tn(){if(!(Ze||Rt||fi||!Je)){if(ln.hidden&&!bs&&!lt&&ln.animate([{opacity:0,transform:"translateY(7px)"},{opacity:1,transform:"none"}],{duration:510,easing:"cubic-bezier(.21,.85,.25,1)"}),ln.hidden=bs,$n.hidden=!0,we("pair").replaceChildren(),we("front").hidden=Kn,we("dot").hidden=Kn,Kn){gn("area","Gerbang utama"),gn("name","Mulai dari sini"),gn("hint","Pilih pintu di kiri atau kanan, atau berjalan lurus untuk menjelajahi bab."),sr("\u2190 Atrium SMKI",()=>Es(-1)),sr("Daftar isi Etika Profesi \u2192",()=>Es(1)),sr("Jelajahi koridor \u2192",()=>{ns(!1),ln.hidden=!0,gf(Cs(0,1.66,2.58),1.92,0,Tn)});return}if(ke){let{s:i,i:e}=ke;gn("area",Un(i,e)+" \xB7 "+Tm(i)),gn("name",Nc(i,e)),gn("hint",e<0?"Seret layar untuk melihat isi ruangan, lalu tempelkan kartu P-17 untuk masuk ke Atrium.":"Seret layar untuk melihat isi ruangan, lalu buka babnya."),sr("\u2190 Kembali ke koridor",()=>or()),sr(e<0?"Masuk ke Atrium":"Buka bab "+(e+1),()=>Ts(i,e))}else ji=hi(Math.round(-Ie.position.z/5.6),0,6),gn("area","Lorong "+(ji+1)+" dari 7"),gn("name",ji?"":"SMKI di kiri, Etika Profesi di kanan"),gn("hint","Gunakan tombol W, A, S, dan D untuk berjalan, seret layar untuk melihat, lalu klik pintu untuk masuk."),sr("\u2190 SMKI bab "+(ji+1),()=>Rs(-1,ji)),sr("Etika Profesi bab "+(ji+1)+" \u2192",()=>Rs(1,ji))}}var kt={},Qr=!1,af=0,Um=!1;function vo(i){if(kt[i])return kt[i];let e=document.createElement("iframe");e.title=Tm(i),e.className="parked",e.inert=!0,e.setAttribute("aria-hidden","true");let t=i>0?window.ethics:window.smki,n=kt[i]={el:e,s:i,ready:!1,progress:0,want:null,armed:null};return t.startsWith("/assets/")?fetch(t).then(s=>{if(!s.ok)throw Error(s.status);return s.text()}).then(s=>{kt[i]===n&&(e.srcdoc=s,n.progress=.08,Qi())}).catch(()=>{kt[i]===n&&(e.remove(),delete kt[i],(gt?.s===i||ke?.s===i)&&(Lc(),we("failure").showModal()),Qi())}):e.srcdoc=t,document.body.appendChild(e),n}var _f=i=>Object.values(kt).find(e=>e.el.contentWindow===i);window.portalProgress=(i,e)=>{let t=_f(i);t&&(t.progress=Math.max(t.progress,e),Qi())};window.portalLoaded=i=>{let e=_f(i);e&&(e.ready=!0,e.progress=1,e.want?Dm(e,e.want):e.s>0&&Je&&i.portalSeek&&!i.document.body.classList.contains("no3d")&&(i.portalHold=!1,i.portalSeek(0),i.portalHold=!0),Qi())};function Dm(i,e){i.want=e,i.ready&&(i.shot=!1,i.armed=e,i.want=null,i.s>0&&(i.el.contentWindow.portalHold=!1),i.el.contentWindow.portalGo?.(Number(e.slice(1))))}window.portalShot=(i,e)=>{let t=_f(i);if(!t||!e.width)return;let n=Math.min(1,(Ai?1e3:1600)/Math.max(e.width,e.height)),s=Math.max(1,Math.round(e.width*n)),r=Math.max(1,Math.round(e.height*n));t.buf??(t.buf=document.createElement("canvas")),(t.buf.width!==s||t.buf.height!==r)&&(t.buf.width=s,t.buf.height=r,t.still?.dispose(),t.still=null),t.buf.getContext("2d").drawImage(e,0,0,s,r),t.still||(t.still=new ki(t.buf),t.still.minFilter=wt,t.still.generateMipmaps=!1),t.still.needsUpdate=!0,t.shot=!0,Je&&Je.initTexture(t.still)};function Uc(i,e){let t=vo(i);return t.armed!==Un(i,e)&&Dm(t,Un(i,e)),t}function xf(i){i.el.contentWindow?.portalMute?.(!0),i.el.className="parked",i.el.inert=!0,i.el.setAttribute("aria-hidden","true"),i.armed=i.want=null,i.el.contentWindow&&(i.el.contentWindow.portalHold=!0)}function Pc(){ta.phase.value=1,ea?.(1),we("preload").hidden=!0,we("jump").hidden=!0,!gt&&ke?.s<0&&kt[-1]?.el.contentWindow?.portalMute?.(!0),gt&&kt[gt.s]&&xf(kt[gt.s]),gt&&$e&&$e.gates[gt.door]&&$e.rest(gt.door),gt=null,xn=!1,$n.hidden=!0,we("cancel").hidden=!0}function Qi(){let i=we("loader");if(i.hidden||i.dataset.leaving)return;let e=kt[-1],t=kt[1];if(Qr&&e?.ready&&t?.ready){Bc(1,"Galeri siap"),of();return}if(!e||!t){gn("load-text","Sebagian ruang belum termuat"),we("retry").hidden=!1,Qr&&(we("skip").textContent="Tetap masuk",we("skip").hidden=!1,we("skip").onclick=of);return}let s=.22*af+(Um?.08:0)+(Qr?.09:0)+.4*e.progress+.2*t.progress,r=af<.6?"Menyiapkan koridor":e.progress<.62?"Memuat koleksi SMKI":t.progress<.62?"Memuat ruang Etika":"Menyiapkan animasi";Bc(s,r)}we("retry").onclick=()=>{we("retry").hidden=we("skip").hidden=!0,vo(-1),vo(1),Qi()};function of(){we("loader").hidden||we("loader").dataset.leaving||(vn&&(ln.hidden=!0),Lf(lt,()=>{Je&&(vn&&!lt?we("jump").hidden=!1:ra(),Vt.focus())}))}function ra(){vn?.(1),vn=null,ts(Cs(0,1.66,11.13,0,.045)),sa(),we("jump").hidden=!0,ln.inert=!1,ln.hidden&&Tn()}function CM(i){ym+=i;let e=Math.min(1,ym/4.9);if(e===1||lt)return ra();vn(e);let t=Ge.smootherstep(e,.12,1),n=Math.sin(Zt*t)**2;Ie.position.set(0,.56+1.1*t,11.73-.6*t),Ie.rotation.set(-.045+.09*t+.126*n,0,0,"YXZ"),Ie.fov=(Ie.aspect<.86?81:65)+8*(1-t)+4*n,Ie.updateProjectionMatrix()}function IM(i){for(let[e,t]of Object.entries(i)){At.add(t.root),t.root.visible=!1;let n=e[0]==="E"?1:-1,s=Number(e.slice(1))-1;t.root.position.set(n*6.94,0,-5.6*s),t.root.rotation.y=-n*Zt/2,(ui[e]??(ui[e]=[])).push(t.root)}}function yo(){vn?.(1),vn=null,ln.inert=!1,Je=null,Ze=null,ke=null,Rt=!1,Ms=0,we("loader").hidden=Vt.hidden=ln.hidden=we("end").hidden=we("close").hidden=!0,we("extra").textContent="Baca materi kartu P\u201317",jt.querySelector("p").textContent="Tampilan 3D tidak tersedia. Pilih bab untuk membaca materi dan mengerjakan latihan.",jt.oncancel=i=>i.preventDefault(),!(gt&&!gt.reverse)&&(Pc(),!fi&&!jt.open&&jt.showModal())}Vt.addEventListener("webglcontextlost",yo);function PM(){ln.inert=!0,Bm(),vo(-1),vo(1),Qi();let i=$e.load(window.gates,e=>{af=e,Qi()});Promise.all([i,EM().then(()=>{Um=!0,Qi()})]).then(([e])=>{if(Je){ea=um(At,na),lt||(vn=ea),IM(e),ta.attach(_n,`
   float density=36.;
   float birth=.035+.098*p.y+.036*(abs(p.x)-3.3)+.06*item;
  `);for(let t of Object.values(ui))for(let n of t)ta.attach(n,`
   float density=72.;
   float birth=.24+.126*p.y+.093*item+.053*sin(p.z*4.);
  `);$e.warm(At,Ie),di==="imersif"&&!lt&&$e.smudge(0),Je.render(At,Ie),requestAnimationFrame(()=>{Qr=!0,Qi()})}}).catch(e=>{console.error(e),yo()}),setTimeout(()=>{if(we("loader").hidden||we("loader").dataset.leaving)return;let e=we("skip");e.textContent=Qr?"Masuk tanpa menunggu":"Buka daftar ruang",e.onclick=Qr?of:yo,e.hidden=!1},12e3)}function Ts(i,e){if(fi||xn)return;let t=Uc(i,e);As=null,Mo(),xn=!0,ln.hidden=!0,on={},Yt=null,Ci=0,$n.hidden=!0,we("cancel").textContent="Batalkan",we("cancel").hidden=!1;let n=()=>{for(let s in kt)kt[s].el.className=kt[s]===t?"preparing":"parked";t.el.contentWindow?.portalMute?.(!1),e<0&&ar&&ar.reset(),gt={s:i,i:e,door:Un(i,e),t:0,from:{p:Ie.position.clone(),q:Ie.quaternion.clone(),fov:Ie.fov}}};if($e?.gates[Un(i,e)]&&ke&&!lt&&Je&&Math.abs(Math.sin(Ut+ke.s*Zt/2))+.5*Math.abs(pi)>.023){let s=-ke.i*5.6,r=ke.s;gf(Cs(r*4.68,1.955,s,-r*Zt/2,.003),Math.abs(Math.sin(Ut+r*Zt/2))>.1?.44:.18,2,n)}else n()}function xo(i=!1){let e=gt,t=kt[e.s];fi=t,t.door=e.door,t.i=e.i,t.from=e.from,gt=null,xn=!1,$n.hidden=!0,we("cancel").hidden=!0,t.el.contentWindow.document.querySelector(".pager")?.style.removeProperty("opacity"),t.el.className="arrived",t.el.inert=!1,t.el.removeAttribute("aria-hidden"),t.el.focus(),t.el.contentWindow.portalMute?.(!1),we("jump").hidden=!0,t.el.contentWindow.portalEnter?.(i)}function jr(i,e){if(i.reverse){let t=1-i.t/$e.length(i.door);i.door==="E00"?ea(Math.max(0,(t-.23)/.77),-i.i*5.6+1.91):ta.phase.value=Math.min(1,.246+t*1.04)}if(i.door==="E00"){let t=$e.length(i.door);es(i.door,Ge.smootherstep(i.t,.47,Math.min(2.18,t*.78))),ar.draw(i.s,i.t,t,Ie,e.still,Je,i.from);let n=Math.sin(Zt*i.t/t)**4;!lt&&di==="imersif"&&n>.1&&$e.smudge(.32*n);return}if($e.draw(i.door,i.t,At,Ie,i.from,e.still,0),i.s<0&&!lt){let t=i.t/$e.length(i.door),n=Ge.smootherstep(t,.48,.72)*(1-Ge.smootherstep(t,.72,.94));n>.01&&di==="imersif"&&$e.smudge(.48*n),$e.rush(i.door,i.t,Ie,di==="lancar")}}function Sm(i,e){ta.phase.value=1,ea?.(1),xf(e),gt=null,xn=!1,i.door==="E00"&&ns(!0);let t=new Hn().setFromQuaternion(Ie.quaternion,"YXZ");Ut=t.y,pi=t.x,Ie.rotation.set(pi,Ut,0,"YXZ"),Vt.focus(),Tn()}we("jump").onclick=()=>{if(vn){ra(),Vt.focus();return}gt?.grow!=null&&!gt.reverse&&xo(!0)};function LM(i){let e=gt,t=kt[e.s];if(t.ready&&(!Je||!t.el.contentWindow.portalSeek||t.el.contentDocument.body.classList.contains("no3d")||lt))return e.reverse?Sm(e,t):xo();if(e.grow!=null){e.grow=hi(e.grow+i*(e.reverse?-1/1.83:1/po(e.door==="S00")),0,1),t.el.contentWindow.portalGrow(e.grow,i,e.reverse&&e.grow===0),e.reverse&&e.grow===0?(delete e.grow,t.el.className="preparing",jr(e,t)):!e.reverse&&e.grow===1&&xo();return}if(e.wait!=null){let r=t.el.contentWindow;if(e.wait-=i,!r.portalCapture(e.wait<-1))return;t.el.className="forming",e.wait=null,e.grow=1;return}if(e.returning!=null){let r=t.el.contentWindow;if(e.returning=Math.max(0,e.returning-i),e.returning>.997)return;e.started||(e.started=!0,r.portalArm?.());let a=Ge.smootherstep(e.returning,0,.997),o=$e.length(e.door)-$e.live(e.door);if(r.portalSeek(wm(o,3.195,a)),e.returning>0)return;r.portalHold=!0,t.el.className="preparing",e.returning=null,jr(e,t);return}if(e.reverse){e.t=Math.max(0,e.t-i*1.6),(e.s<0||e.started)&&e.t>=$e.live(e.door)&&t.el.contentWindow.portalSeek(e.t-$e.live(e.door),$e.length(e.door)-$e.live(e.door),po(e.door==="S00")),jr(e,t),e.t<=0&&Sm(e,t);return}if(!t.ready||t.armed!==e.door||!t.shot)return e.waiting||(e.waiting=performance.now(),Je&&Je.render(At,Ie),gn("cancel","Membuka "+e.door+" \xB7 Batalkan")),!t.ready&&t.progress!==e.progress&&(e.progress=t.progress,gn("cancel","Membuka "+e.door+(e.progress?" \xB7 "+Math.round(e.progress*100)+"%":"")+" \xB7 Batalkan")),t.ready&&performance.now()-e.waiting>4e3?xo():void 0;e.waiting&&(e.waiting=null,we("cancel").textContent="Batalkan"),$n.hidden=!0;let n=e.t+i;e.t=Math.min($e.length(e.door),n);let s=e.t-$e.live(e.door);s>0&&t.el.contentWindow.portalSeek?.(s,$e.length(e.door)-$e.live(e.door),po(e.door==="S00")),jr(e,t),e.t>=$e.length(e.door)&&(e.s<0?(e.grow=0,we("jump").hidden=!1,t.el.className="forming",t.el.contentWindow.portalGrow(0,0)):xo())}function NM(i){we("shade").style.opacity=i?"1":"0"}window.galeriBack=()=>{if(!fi||xn)return;let i=fi;if(fi=null,Vt.focus(),i.el.contentWindow.portalMute?.(!0),!Je||lt||!i.el.contentWindow.portalSeek||i.el.contentDocument.body.classList.contains("no3d")){xf(i),Tn(),Je||jt.showModal();return}if(xn=!0,ln.hidden=!0,i.i<0&&ar.reset(),i.s<0&&i.el.contentWindow.portalCapture){gt={reverse:!0,s:i.s,i:i.i,door:i.door,from:i.from,t:$e.length(i.door),wait:i.el.contentWindow.portalLeave()},i.el.inert=!0,i.el.setAttribute("aria-hidden","true"),Vt.focus();return}let e=i.el.contentWindow;if(i.s>0&&e.portalArm&&!e.document.body.matches(".cover,.flying")){e.document.getElementById("toast")?.classList.remove("show");for(let t of e.document.querySelectorAll(".bar,#sheet,.pager"))t.animate([{opacity:1},{opacity:0}],{duration:185,fill:"forwards"}).finished.then(()=>{t.style.opacity="0",t.getAnimations().filter(n=>n.playState==="finished").forEach(n=>n.cancel())});gt={reverse:!0,returning:1.22,t:$e.length(i.door),s:i.s,i:i.i,door:i.door,from:i.from},i.el.inert=!0,i.el.setAttribute("aria-hidden","true"),Vt.focus();return}i.el.contentWindow.portalRedraw?.(),i.el.contentWindow.portalHold=!0,gt={reverse:!0,t:$e.length(i.door),s:i.s,i:i.i,door:i.door,from:i.from},jr(gt,i),i.el.className="preparing",i.el.inert=!0,i.el.setAttribute("aria-hidden","true"),Vt.focus()};function vf(i,e){return!Je||ke||Ze?null:(xm.setFromCamera({x:i/innerWidth*2-1,y:1-e/innerHeight*2},Ie),xm.intersectObjects(Am,!1)[0]?.object.userData)}var lf=[];function bm(){Ze||Rt||ke||!Je||(Kn&&ns(!1),bs=!1,ln.hidden=!0,we("end").hidden=!1,Rt=!0,lf=[[-1,0],[1,0],[-1,1],[1,1],[-1,2],[1,2],[-1,3],[1,3],[-1,4],[1,4],[-1,5],[1,5],[-1,6],[1,6]],Om())}function Om(){if(Rt){if(!lf.length)return Dc();Rs(...lf.shift(),!1)}}function Lc(){if(!Je){Pc(),jt.showModal();return}Kn?(Ze=null,Pc(),ns(!0),ts(uf),sa(),Tn()):Dc()}we("cancel").onclick=Lc;function Dc(){Pc(),ns(!1),sa(),Mo(),Rt=!1,we("end").hidden=!0,Ms=0,Ze=null;let i=ke?.i??0;ke=null,es("",0),i<0?(ns(!0),ts(uf)):ts(Cs(0,1.66,-i*5.6+2.1)),Tn()}we("tour").onclick=()=>ke?or(bm):bm();we("end").onclick=Dc;we("directory").onclick=()=>jt.showModal();we("close").onclick=()=>jt.close();we("extra").onclick=()=>Es(-1);we("ethStart").onclick=()=>Es(1);we("front").onclick=()=>{let i=()=>Nm();ke?or(i):i()};for(let i=0;i<7;i++)for(let e of[-1,1]){let t=document.createElement("button");t.innerHTML=`<small>${Un(e,i)} \xB7 ${e>0?"Etika":"SMKI"}</small>${Nc(e,i)}`,t.style.setProperty("--n",i),t.onclick=()=>Rs(e,i),we("grid").append(t)}function UM(i){if(ke||jt.open)return;ar.highlight(As?.i===-1?As.s:null,i);let e=(u,h,f)=>Ic[u]=lt?h:Ge.damp(Ic[u],h,f,i),t=Ie.position,n=e("z",+!!(on.KeyW||on.ArrowUp)-+!!(on.KeyS||on.ArrowDown),12),s=e("x",+!!on.KeyD-+!!on.KeyA,12);Ut+=i*1.65*e("turn",+!!on.ArrowLeft-+!!on.ArrowRight,13);let r=i*(on.ShiftLeft?6.1:3.67)/Math.max(1,Math.hypot(n,s));t.x=hi(t.x+(s*Math.cos(Ut)-n*Math.sin(Ut))*r,-2.37,2.37),t.z=hi(t.z-(s*Math.sin(Ut)+n*Math.cos(Ut))*r-Ci*i,-35.38,11.49);let a=lt?0:-.012*s,o=e("pan",Yt?0:(ia.x||0)*.018,5),l=e("tilt",Yt?0:(ia.y||0)*.012,5);Ie.rotation.set(pi+(lt?0:l),Ut-(lt?0:o),a,"YXZ"),t.y=1.66+(lt?0:Math.sin(rr*8)*.015*Math.abs(n)),Ci*=Math.exp(-6*i);let c=t.z>(Kn?2.74:2.95);Kn!==c?(Kn=c,Tn()):!Kn&&ji!==hi(Math.round(-t.z/5.6),0,6)&&Tn()}var ia={x:0,y:0};Vt.onpointerleave=()=>{As=null,ia.x=ia.y=0,$n.hidden=!0};Vt.onpointerdown=i=>{if(vn)return ra();!i.isPrimary||Ze||Rt||xn||(Vt.focus(),Vt.setPointerCapture(i.pointerId),Yt=[i.clientX,i.clientY,Ut,pi])};Vt.onpointermove=i=>{if(vn||!i.isPrimary||Ze||Rt||xn)return;if(Yt){Ut=Yt[2]-(i.clientX-Yt[0])*.004,pi=hi(Yt[3]-(i.clientY-Yt[1])*.004,-1.2,1.35),Ie.rotation.set(pi,Ut,0,"YXZ"),$n.hidden=!0;return}ia.x=2*i.clientX/innerWidth-1,ia.y=1-2*i.clientY/innerHeight;let e=vf(i.clientX,i.clientY);As=e,$n.hidden=!e,e&&(gn("tip",Un(e.s,e.i)+"  \xB7  "+Nc(e.s,e.i)),$n.style.left=hi(i.clientX,125,innerWidth-125)+"px",$n.style.top=Math.max(58,i.clientY)+"px")};Vt.onpointerup=i=>{if(i.isPrimary){if(Yt&&Math.hypot(i.clientX-Yt[0],i.clientY-Yt[1])<6){let e=vf(i.clientX,i.clientY);e?Rs(e.s,e.i):ke?Ts(ke.s,ke.i):Ci=18}Yt=null}};Vt.onpointercancel=i=>{i.isPrimary&&(Yt=null)};Vt.onwheel=i=>{if(vn)return ra();!ke&&!Ze&&!Rt&&!xn&&!i.ctrlKey&&(Ci=hi(Ci+i.deltaY*(i.deltaMode===1?16:i.deltaMode===2?innerHeight:1)*.066,-32,32))};window.onkeydown=i=>{if(xn&&i.code==="Escape"&&!gt?.reverse)return Lc();if(!(!Je||!we("loader").hidden||fi||xn||jt.open||i.ctrlKey||i.metaKey||i.altKey)){if(vn&&i.code!=="Tab"){ra(),i.preventDefault();return}if(on[i.code]=!0,!i.repeat){if(i.key==="Escape"){if(Rt)return Dc();if(Ze)return Lc();bs?(bs=!1,Tn()):ke&&or()}if(!(Rt||Ze)){if(i.code==="Digit1")return Es(-1);if(i.code==="Digit2")return Es(1);if(i.code==="KeyM"&&jt.showModal(),i.code==="KeyH"&&(bs=!bs,Tn()),i.code==="KeyT"&&we("tour").click(),i.code==="KeyE"){let e=ke||vf(innerWidth/2,innerHeight/2);e&&(ke?Ts(e.s,e.i):Rs(e.s,e.i))}}}}};window.onkeyup=i=>delete on[i.code];window.onblur=()=>{on={},Yt=null,Ci=0};window.onresize=Im;function Fm(i){if(requestAnimationFrame(Fm),cf?.pause)return;let t=Math.min(vn||Ze||gt?.05:.123,(i-vm)*.001);if(vm=i,document.hidden||fi||jt.open||!we("loader").hidden&&!we("loader").dataset.leaving)return;if(Ze?.wait){if(!Ze.wait.ready)return;if(!Ze.settled){Ze.settled=!0;return}Ze.wait=null,we("preload").hidden=!0;return}if(Je&&(hf.update(rr,t,gt?null:Ze?.path?ke:As,Ze?.opened||0,di==="lancar",lt),na&&(na.visible=di==="imersif"&&Math.abs(Ie.position.x)<3.35)),gt){rr+=t,LM(t);return}if(!Je)return;rr+=t,vn?CM(t):Ze?RM(t):Rt||UM(t);let n=Rt||!Ze&&!xn;if(we("cancel").hidden!==n&&(we("cancel").hidden=n),Rt&&Ms&&ke&&!lt){let s=Ge.smootherstep(1.85+rr-Ms,0,1.85),r=Math.sin(s*Zt),a=ke.s;ts(Cs(a*(4.68+.125*r),1.955+.076*r,-5.6*ke.i+.39*a*s,-a*Zt/2+.167*a*s,.003-.023*r))}if(Rt&&Ms&&rr>=Ms&&(Ms=0,or(Om)),Je.render(At,Ie),Ze?.path&&!lt&&Ze.blur>.042&&di==="imersif"&&$e.smudge(Ze.blur),Ze&&!lt&&!Rt&&(Ze.open===2||Ze.open===3)){let s=Math.pow(Math.sin(Ze.t*Zt),2);s>.04&&$e.smudge(.43*s)}}we("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{we("full").hidden=!0}};var ws=null,yf=!1;function Bm(){let i=window.AudioContext||window.webkitAudioContext;if(!(!i||ws)){try{ws=new i}catch{return}!yf&&ws.state==="running"&&ws.suspend().catch(()=>{})}}window.galeriAudio=()=>yf?ws:null;for(let i of["pointerdown","pointerup","keydown"])addEventListener(i,()=>{yf=!0,Bm(),ws&&ws.state!=="running"&&ws.resume().catch(()=>{})},{capture:!0,passive:!0});var cf=location.search.includes("qa")?{pause:!1}:null;cf&&(window.__walk=Object.assign(cf,{arm:i=>Uc(i[0]==="E"?1:-1,Number(i.slice(1))-1),face(i){let e=$e.gates[i];return{c:e.local.centre.clone().applyMatrix4(e.win.matrixWorld),cam:Ie.position.clone()}},length:i=>$e.length(i),frame(i,e){let t=i[0]==="E"?1:-1,n=Number(i.slice(1))-1,s=kt[t];ke={s:t,i:n},es(i,1),ts(Cs(t*4.68,1.955,-5.6*n,-t*Zt/2,.003));let r={p:Ie.position.clone(),q:Ie.quaternion.clone()};return e>$e.live(i)&&s.el.contentWindow.portalSeek?.(e-$e.live(i),$e.length(i)-$e.live(i),po(i)),jr({door:i,t:e,from:r,s:t},s),!!s.shot}}));requestAnimationFrame(Fm);NM(!1);requestAnimationFrame(()=>requestAnimationFrame(()=>{try{AM(),Je&&(Tn(),PM())}catch(i){console.warn(i),yo()}}));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.3
  *)
*/
