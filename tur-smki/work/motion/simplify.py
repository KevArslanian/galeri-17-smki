from pathlib import Path
p=Path('galeri/blender/shutters.py')
s=p.read_text()
a=s.index('        a = [bm.verts')
b=s.index('    bmesh.ops.recalc',a)
s=s[:a]+'''        edges = set()
        rows = [[bm.verts.new(v) for v in ring] for ring in verts]
        faces = [rows[0], rows[-1][::-1]]
        for left, right in zip(rows, rows[1:]):
            faces.extend([left[i-1],right[i-1],right[i],left[i]] for i in range(4))
        for face in faces:
            f = bm.faces.new(face)
            f.material_index = index
            edges.update(f.edges)
        if bevel:
            bmesh.ops.bevel(bm, geom=list(edges), offset=bevel, segments=1, affect='EDGES', material=index)
'''+s[b:]
a=s.index('    for j in range(segments):')
b=s.index('    for r, outer',a)
s=s[:a]+'''    rings = []
    for j in range(segments+1):
        t = a+(b-a)*j/segments
        rings.append([(r*sin(t),-r*cos(t),h) for r,h in
                      [(radius,low),(radius+depth,low),(radius+depth,high),(radius,high)]])
    pieces.append((rings,material,bevel))

def dial():
    pieces = []
    # Each half is attached to the leading panel; the centre seam is kept clear.
    def arc(r, outer, a, b, y, depth, material, segments=1, bevel=0):
        rings = []
        for i in range(segments+1):
            t = a+(b-a)*i/segments
            rings.append([(.004+u*sin(t),-d,1.83+u*cos(t)) for d,u in
                          [(y,r),(y,outer),(y+depth,outer),(y+depth,r)]])
        pieces.append((rings,material,bevel))
'''+s[b:]
s=s.replace("return part('Lock_'+('L' if side<0 else 'R'),pieces)","return part('Lock_R',pieces)").replace("1.307,.014,1,bevel=.0015","1.307,.014,1").replace("1.308,.019,3,bevel=.0009","1.308,.019,3")
a=s.index('for side in (-1,1):')
b=s.index('pieces=[]',a)
s=s[:a]+'''pieces = []
def strip(a,b,y,d,z,h,m,bevel=0,n=1):
    band(pieces,1.25+y,d,a,b,z,z+h,m,bevel,n)
a,b = .002,turn+.006
strip(a,b,0,.012,1.19,1.28,0,n=6)
for z,h,m in [(1.19,.042,1),(1.25,.008,3),(1.284,.014,1),(2.366,.014,1),(2.40,.008,3),(2.428,.042,1)]:
    strip(a,b,.012,.006,z,h,m,n=6)
for p in [a+.004,b-.013]:
    strip(p,p+.009,.012,.011,1.192,1.276,1,.0015)
for j in range(5):
    p = turn/2+(j-2)*.033
    h = .46-.081*abs(2-j)
    strip(p-.004,p+.004,.012,.005,1.303,h,1,.001)
    strip(p-.004,p+.004,.012,.005,2.355-h,h,1,.001)
for p in [a+.025,b-.025]:
    for z in [1.204,2.439]:
        strip(p-.005,p+.005,.018,.006,z,.012,3,.002)
panel = part('Leaf_R',pieces)
lock = dial()

# Linked meshes keep the web payload independent of how many tracks the lock has.
for side in (1,-1):
    for k in range(6):
        name = ('R' if side>0 else 'L')+str(k)
        hinge = bpy.data.objects.new('Panel_'+name,None)
        scene.collection.objects.link(hinge)
        blade = panel
        if k or side<0:
            blade = bpy.data.objects.new('Leaf_'+name,panel.data)
            scene.collection.objects.link(blade)
        blade.parent = hinge
        scale = (1.25-k*.034)/1.25
        blade.scale = (side*scale,scale,1)
        blade.rotation_euler.z = side*k*turn
        if not k:
            half = lock
            if side<0:
                half = bpy.data.objects.new('Lock_L',lock.data)
                scene.collection.objects.link(half)
                half.scale.x = -1
            half.parent = hinge
        motion(hinge,side,k)

'''+s[b:]
s=s.replace("segments=96)", "segments=72)").replace("for j in range(120):\n    t = j*pi/60", "for j in range(90):\n    t = j*pi/45")
p.write_text(s)
