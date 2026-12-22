// The gallery and the city share the same stop, including the crop of its loading image.
export function arrivalView(){
 const aspect=innerWidth/innerHeight,portrait=aspect<.88
 const ratio=Math.min(1,(portrait?620/942:1350/786)/aspect)
 const fov=2*Math.atan(Math.tan((portrait?51:36)*Math.PI/360)*ratio)*180/Math.PI
 return [0,.684,4.071,0,.457,2.919,fov,0,0]
}

