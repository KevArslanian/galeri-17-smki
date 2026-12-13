import bpy, math, json, traceback
from math import sin,cos,pi
from pathlib import Path
from mathutils import Vector
P=Path(bpy.path.abspath(bpy.context.space_data.text.filepath) if getattr(bpy.context.space_data,'text',None) else __file__).resolve().parent
def build_gallery(P):
    d=json.loads((P/'ruang.json').read_text())
    def log(s):
        with (P/'render.log').open('a') as fp:print(s,file=fp)
    log('Galeri 17 | '+bpy.app.version_string)
    sc=bpy.data.scenes.new('Galeri 17 | Dua sayap')
    sc.world=bpy.data.worlds.new('Pagi')
    sc.world.color=(.16,.2,.23)
    sc.render.engine='CYCLES'
    sc.render.threads_mode='FIXED'
    sc.render.threads=6
    sc.cycles.device='CPU'
    sc.cycles.samples=14
    sc.cycles.max_bounces=5
    sc.cycles.diffuse_bounces=2
    sc.cycles.glossy_bounces=3
    sc.cycles.use_denoising=True
    sc.cycles.sample_clamp_indirect=5
    sc.render.image_settings.file_format='PNG'
    sc.render.resolution_percentage=100
    sc.render.resolution_x=1728
    sc.render.resolution_y=1080
    sc.render.fps=24
    sc.frame_start=1
    sc.frame_end=264
    sc.view_settings.view_transform='AgX'
    sc.view_settings.look='AgX - Medium High Contrast'
    def color(h):return tuple((int(h[k:k+2],16)/255)**2.2 for k in (0,2,4))
    mats={}
    for n,h in d['M'].items():
        m=bpy.data.materials.new('XVII • '+n)
        mats[n]=m
        m.use_nodes=True
        m.diffuse_color=(*color(h),1)
        N=m.node_tree.nodes
        join=m.node_tree.links.new
        p=N.get('Principled BSDF')
        inp=lambda k,v:p.inputs[k].__setattr__('default_value',v)
        inp('Base Color',m.diffuse_color)
        metal=n in ('bronze','brass','gold')
        wood=n in ('walnut','teak','oak')
        stone=n in ('limestone','travertine','tile','floor','basalt')
        inp('Metallic',.84 if metal else .035)
        inp('Roughness',.254 if metal else .221 if n=='floor' else .4 if wood or n in ('green','red') else .64)
        if n in ('glass','white','light'):
            inp('Emission Color',m.diffuse_color);inp('Emission Strength',3 if n=='white' else 5 if n=='glass' else 7)
        elif wood or stone or metal:
            def node(n,x,y):
                q=N.new(n);q.location=(x,y);return q
            tex=node('ShaderNodeTexCoord',-1180,230)
            v=node('ShaderNodeVectorMath',-980,230);v.operation='MULTIPLY'
            v.inputs[1].default_value=(8,8,.46) if wood else (1,1,1)
            join(tex.outputs['Object'],v.inputs[0])
            q=node('ShaderNodeTexNoise',-770,230)
            q.inputs['Scale'].default_value=8 if wood else 113 if metal else 21
            q.inputs['Detail'].default_value=5
            q.inputs['Roughness'].default_value=.68
            join(v.outputs[0],q.inputs['Vector'])
            ramp=node('ShaderNodeValToRGB',-520,320)
            for x,z,t in zip(ramp.color_ramp.elements,(.25,.75),(.38 if wood else .68,1.24)):
                x.position=z;x.color=(*[a*t for a in color(h)],1)
            join(q.outputs['Fac'],ramp.inputs[0]);join(ramp.outputs[0],p.inputs['Base Color'])
            bump=node('ShaderNodeBump',-415,-62)
            bump.inputs['Strength'].default_value=.21 if wood else .15
            bump.inputs['Distance'].default_value=.007 if wood or n in ('floor','tile') else .0012 if metal else .02
            join(q.outputs['Fac'],bump.inputs['Height']);join(bump.outputs['Normal'],p.inputs['Normal'])
    C={}
    def link(name,data,section):
        if section not in C:
            C[section]=bpy.data.collections.new('XVII | '+section)
            sc.collection.children.link(C[section])
        o=bpy.data.objects.new(name,data);C[section].objects.link(o);return o
    shapes={}
    for g,k,m,x,y,z,w,l,h,a,t in d['B']:
        V,F,I=shapes.setdefault(g,([],[],[]));n=len(V);idx=list(mats).index(m)
        ring=[(-.5,-.5),(.5,-.5),(.5,.5),(-.5,.5)] if k=='b' else [(cos(2*pi*i/32)*.5,sin(2*pi*i/32)*.5) for i in range(32)]
        r=len(ring)
        for zz in [-h/2,h/2]:
            for xx,yy in ring:
                u=xx*w*cos(t)+zz*sin(t);v=yy*l
                V.append((x+u*cos(a)-v*sin(a),y+u*sin(a)+v*cos(a),z+zz*cos(t)-xx*w*sin(t)))
        F.extend([list(range(n+r-1,n-1,-1)),list(range(n+r,n+2*r))])
        for j in range(r):
            i=(j+1)%r;F.append([n+j,n+i,n+i+r,n+j+r])
        I.extend([idx]*(r+2))
    for g,(V,F,I) in shapes.items():
        me=bpy.data.meshes.new(g);me.from_pydata(V,[],F);me.update()
        for mat in mats.values():me.materials.append(mat)
        me.polygons.foreach_set('material_index',I)
        o=link(g,me,g.split('.')[0])
        bev=o.modifiers.new('Tepi poles','BEVEL')
        bev.width=.0045 if g.startswith(('Facade','Door')) else .003
        bev.segments=2;bev.harden_normals=True
        if g.startswith('Door.'):
            code,j=g.split('.')[1:]
            for fr,u in [(1,0),(101,0),(144,1),(263,1)]:
                o.location.y=(-1 if code[0]=='E' else 1)*int(j)*1.109*u
                o.keyframe_insert('location',frame=fr)
    log('arsitektur '+str(len(d['B'])))
    fonts=[]
    for name in ['DIN Alternate Bold.ttf','Georgia.ttf']:
        f=Path('/System/Library/Fonts/Supplemental')/name
        fonts.append(bpy.data.fonts.load(str(f)) if f.exists() else bpy.data.fonts[0])
    for g,m,string,x,y,z,w,h,a,sty in d['W']:
        cv=bpy.data.curves.new('Tipografi','FONT');cv.body=string;cv.font=fonts[sty];cv.align_x='CENTER';cv.align_y='CENTER'
        cv.size=min(h*1.26,w/(len(string)*.56));cv.extrude=.005;cv.bevel_depth=.0006;cv.resolution_u=6
        cv.materials.append(mats[m]);o=link(string,cv,'Lettering');o.location=(x,y,z);o.rotation_euler=(pi/2,0,a)
    def aim(o,v):o.rotation_euler=(Vector(v)-o.location).to_track_quat('-Z','Y').to_euler()
    for x,y,z,p,r,h in d['L']:
        small=r<1
        light=bpy.data.lights.new('Cahaya','AREA' if not small else 'POINT');light.energy=p;light.color=color(h)
        if small:light.shadow_soft_size=.17
        else:light.shape='DISK';light.size=r
        o=link('Skylight' if not small else 'Sconce',light,'Cahaya');o.location=(x,y,z)
    ca=bpy.data.cameras.new('Kamera galeri');ca.clip_start=.025
    cam=link('01 | Dari SMKI ke Etika',ca,'Kamera');sc.camera=cam
    def pose(f,pos,look,lens):
        cam.location=pos;aim(cam,look);ca.lens=lens
        cam.keyframe_insert('location',frame=f);cam.keyframe_insert('rotation_euler',frame=f);ca.keyframe_insert('lens',frame=f)
    pose(1,(0,-3.78,1.59),(0,9,2.35),21)
    pose(60,(-.43,.56,1.62),(1.04,5.6,2.07),24)
    pose(105,(-.42,4.84,1.55),(3.24,5.6,1.85),28)
    pose(142,(1.25,5.6,1.55),(5.9,5.6,1.69),26)
    pose(190,(4.35,5.6,1.64),(7.7,5.6,1.97),28)
    pose(226,(5.01,5.14,1.83),(6.96,5.6,1.92),36)
    pose(264,(5.34,5.96,1.946),(6.96,5.6,1.96),42)
    for f,name in [(1,'Koridor'),(105,'E02 | Pengguna dan Pekerja'),(142,'Pintu terbuka'),(226,'Objek bab')]:sc.timeline_markers.new(name,frame=f)
    detail=link('02 | Detail E01',bpy.data.cameras.new('Detail fasad'),'Kamera');detail.location=(.24,-2.178,1.45);detail.data.lens=32
    aim(detail,(3.15,.12,1.867))
    sc.frame_set(1)
    sc.render.filepath='//hasil/'
    if not (P/'Galeri_17.blend').exists():bpy.data.libraries.write(str(P/'Galeri_17.blend'),{sc},fake_user=True,compress=True)
    log('blend tersimpan')
    wide=link('03 | Selasar',bpy.data.cameras.new('Selasar'),'Kamera')
    wide.location=(0,-3.81,1.51);wide.data.lens=19;aim(wide,(0,9.2,2.99))
    inside=link('04 | Ruang baca',bpy.data.cameras.new('Ruang baca'),'Kamera')
    inside.location=(3.65,0,1.54);inside.data.lens=24;aim(inside,(7.14,0,1.96))
    sc.cycles.samples=10
    for tag,ob,fr in [('Selasar',wide,1),('Etika',inside,190)]:
        sc.camera=ob;sc.frame_set(fr)
        sc.render.filepath=str(P/(tag+'.png'))
        log('Mulai '+tag);bpy.ops.render.render(scene=sc.name,write_still=True);log('Selesai '+tag)
    sc.camera=cam;sc.frame_set(1)
    log('OK')
try:
    build_gallery(P)
except Exception:
    (P/'render.log').write_text(traceback.format_exc())
    raise

