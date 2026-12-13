"""Blender 5.2 background. Model units in metres. Run from any directory."""
import bpy,math,json,struct,random,os
from math import pi,cos,sin,radians
from pathlib import Path
from mathutils import Quaternion
root=Path(__file__).resolve().parents[1]
out=root/'models'
out.mkdir(exist_ok=True)
random.seed(17)
b=bpy
b.ops.wm.read_factory_settings(use_empty=True)
plan=json.loads((root/'SMKI_V2.plan.json').read_text())
tracks={x['id']:x['track'] for x in plan['assets']}
info={}
def rgb(h):return tuple((int(h[i:i+2],16)/255)**2.2 for i in (0,2,4))+(1,)
def mat(name,h,metal=0.,rough=.45):
 m=b.data.materials.new(name);m.diffuse_color=rgb(h);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF')
 for k,v in [('Base Color',rgb(h)),('Metallic',metal),('Roughness',rough)]:p.inputs[k].default_value=v
 return m
paper=mat('Uncoated stock','eee9d8',0,.73);snow=mat('Enamel','f7f4eb',.18,.31);dark=mat('Graphite','252727',.48,.34);ink=mat('Letterpress','101313',0,.47);red=mat('Signal lacquer','fa4318',.12,.29);steel=mat('Nickel','b9bbb5',.88,.24);alu=mat('Titanium','777976',.72,.29);blue=mat('Smoky polarizer','435257',.48,.18);rubber=mat('Gasket','151619',.05,.76);foil=mat('Brass contact','d8ad69',.83,.25)
def begin(k):
 global scene,room,anims,counter
 room=k;counter=0;anims={}
 scene=b.data.scenes.new(k);b.context.window.scene=scene;scene.render.fps=100;scene.frame_end=140;scene.frame_start=0
def obj(tag,loc,ma=None,parent=None,data=None):
 global counter
 counter+=1;o=b.data.objects.new(f'{room}_{tag}_{counter:03d}',data);scene.collection.objects.link(o)
 if ma is not None:o.data.materials.append(ma)
 if parent is not None:o.parent=parent
 o.location=loc;return o
def empty(tag,loc=(0,0,0),par=None):return obj(tag,loc,None,par)
def box(tag,loc,dims,ma=paper,r=.012,par=None):
 x,y,z=[d*.5 for d in dims];mesh=b.data.meshes.new(tag)
 mesh.from_pydata([(a*x,c*y,d*z) for d in [-1,1] for c in [-1,1] for a in [-1,1]],[],[(0,2,3,1),(4,5,7,6),(0,1,5,4),(2,6,7,3),(1,3,7,5),(0,4,6,2)])
 mesh.update();o=obj(tag,loc,ma,par,mesh)
 if r:
  mod=o.modifiers.new('Edge','BEVEL');mod.width=min(r,.45*min(dims));mod.segments=3;mod.harden_normals=True
  mod=o.modifiers.new('Normals','WEIGHTED_NORMAL')
 return o
def cyl(tag,loc,r,h,ma=steel,par=None,axis='Z'):
 b.ops.mesh.primitive_cylinder_add(vertices=48,radius=r,depth=h)
 o=b.context.object;o.name=room+'_'+tag;o.location=loc;o.parent=par;o.data.materials.append(ma)
 if axis=='X':o.rotation_euler.y=pi/2
 if axis=='Y':o.rotation_euler.x=pi/2
 mod=o.modifiers.new('Edge','BEVEL');mod.width=min(r*.12,h*.12,.009);mod.segments=3;mod.harden_normals=True
 o.modifiers.new('Normals','WEIGHTED_NORMAL')
 return o
def word(t,x,y,z,size=.072,ma=ink,par=None,front=False):
 d=b.data.curves.new('Print','FONT');d.body=t;d.size=size;d.extrude=.0006;d.resolution_u=3;d.align_x='CENTER';d.align_y='CENTER'
 o=obj('Print',(x,y,z),ma,par,d)
 if front:o.rotation_euler.x=pi/2
 return o
def sheet(name,x,y,z,w,h,title,par=None,ma=paper):
 a=empty(name,(x,y,z),par);box('Stock',(0,0,0),(w,h,.023),ma,.006,a)
 word(title,0,h*.31,.014,min(w*.12,w*1.38/len(title)),ink,a)
 box('Rule',(0,h*.2,.014),(w*.81,.012,.003),red,0,a)
 for j in range(7):
  l=w*random.uniform(.34,.8);box('Print',(-w*.4+l/2,h*(.1-.075*j),.014),(l,.009,.003),alu,0,a)
 return a
def screw(x,y,z,par=None):
 cyl('Pin',(x,y,z),.037,.019,steel,par)
 box('Cut',(x,y,z+.01),(.044,.008,.004),ink,0,par).rotation_euler.z=.67
def move(id,o,dt,delta=(0,0,0),axis=None,deg=0,start=0,pulse=False):
 base=o.location.copy();o.rotation_mode='QUATERNION';q=o.rotation_quaternion.copy()
 seq=[]
 for i in range(21):
  f=i/20;t=max(0,(f-start)/(1-start));v=sin(pi*t)**2 if pulse else (1-cos(t*pi))*.5
  o.location=tuple(base[j]+v*delta[j] for j in range(3))
  if axis:o.rotation_quaternion=q@Quaternion({'X':(1,0,0),'Y':(0,1,0),'Z':(0,0,1)}[axis],radians(deg*v))
  for path in ['location','rotation_quaternion']:o.keyframe_insert(path,frame=round(dt*100*f))
  x,y,z=o.location;w,a,c,d=o.rotation_quaternion
  seq.append([f*dt,[x,z,-y],[a,d,-c,w]])
 anims.setdefault(id,[]).append((o.name,seq))
 o.location=base;o.rotation_quaternion=q
def export():
 scene.frame_set(0);b.context.view_layer.update()
 path=out/(room+'.glb')
 b.ops.export_scene.gltf(filepath=str(path),export_format='GLB',export_animations=False,export_apply=True,export_yup=True,use_active_scene=True,export_cameras=False,export_lights=False,export_extras=False)
 raw=path.read_bytes();L=struct.unpack_from('<I',raw,12)[0];doc=json.loads(raw[20:20+L]);blob=bytearray(raw[28+L:]);ids={n.get('name'):i for i,n in enumerate(doc['nodes'])}
 def add(values,kind):
  while len(blob)%4:blob.append(0)
  start=len(blob);v=[f for row in values for f in row];blob.extend(struct.pack('<%df'%len(v),*v))
  doc['bufferViews'].append(dict(buffer=0,byteOffset=start,byteLength=len(blob)-start))
  acc=dict(bufferView=len(doc['bufferViews'])-1,componentType=5126,count=len(values),type=kind)
  if kind=='SCALAR':acc.update(min=[min(v)],max=[max(v)])
  doc['accessors'].append(acc);return len(doc['accessors'])-1
 doc['animations']=[]
 for id,items in anims.items():
  a=dict(name=tracks[id],channels=[],samplers=[])
  for name,seq in items:
   idx=ids[name];ts=add([[row[0]] for row in seq],'SCALAR')
   for j,(field,ty) in enumerate([('translation','VEC3'),('rotation','VEC4')],1):
    if all(row[j]==seq[0][j] for row in seq):continue
    vals=add([row[j] for row in seq],ty)
    a['channels'].append(dict(sampler=len(a['samplers']),target=dict(node=idx,path=field)))
    a['samplers'].append(dict(input=ts,output=vals,interpolation='LINEAR'))
  assert a['channels'],id
  doc['animations'].append(a);info[id]=dict(track=tracks[id],node=items[0][0],seconds=items[0][1][-1][0],file=path.name)
 doc['buffers'][0]['byteLength']=len(blob)
 data=json.dumps(doc,separators=(',',':')).encode();data+=b' '*((-len(data))%4)
 path.write_bytes(struct.pack('<4sIIII',b'glTF',2,28+len(data)+len(blob),len(data),0x4e4f534a)+data+struct.pack('<II',len(blob),0x004e4942)+blob)
 print('WRITTEN',room,list(anims),flush=True)
begin('B1')
box('Cabinet',(0,.44,.05),(3,1.19,1.53),dark,.07)
for j in range(3):
 z=.56-.48*j;box('Recess',(0,-.163,z),(2.9,.045,.45),ink)
 rack=empty('B11_Tray' if j==1 else 'Drawer',(0,-.18,z))
 box('DrawerFace',(0,0,0),(2.81,.115,.405),snow if j==1 else alu,.032,rack)
 box('Pull',(-.68,-.09,.04),(.83,.135,.066),steel,.016,rack)
 box('Index',(.92,-.061,0),(.51,.014,.244),red if j==1 else paper,.01,rack)
 word(['01','02','03'][j],.92,-.073,0,.19,ink,rack,True)
 if j==1:
  for x in [-1.28,1.28]:box('Slide',(x,.42,-.11),(.1,.94,.095),steel,.01,rack)
  box('Bed',(0,.44,-.15),(2.57,.91,.033),alu,.01,rack)
  sheet('Sheet',-.38,.49,-.11,1.22,.82,'NILAI   78',rack)
  rev=sheet('B13_Rev',.51,.48,-.061,1.12,.74,'NILAI   87',rack);move('B13',rev,.58,(-.65,0,0))
  move('B11',rack,.56,(0,-.92,0))
p=empty('B12_Filter',(-1,.25,.84));box('OpticalGlass',(0,0,.025),(.72,.92,.04),blue,.02,p)
for i in range(12):box('Slat',(0,-.37+i*.064,.05),(.67,.01,.012),steel,0,p)
move('B12',p,.48,axis='Z',deg=90)
for i in range(2):
 a=empty('B14_Feed' if not i else 'B15_Restore',(.48,.18+i*.41,.91))
 cyl('Roller',(0,0,0),.092,1.48,rubber,a,'X')
 for x in [-.72,-.52,.5,.72]:cyl('Hub',(x,0,0),.1,.058,red if i else steel,a,'X')
 box('Line',(0,0,.093),(1.36,.012,.008),paper,0,a)
 move(['B14','B15'][i],a,[.51,.68][i],axis='X',deg=[105,310][i])
slip=sheet('Recovered',.48,.47,.821,1.32,.79,'SIA   /   01');move('B15',slip,.68,(0,-.86,.012),start=.21)
export()
begin('B2')
box('Frame',(0,0,-.63),(3.25,2.96,.18),dark,.07)
box('Inset',(0,0,-.535),(2.84,2.83,.025),rubber)
for i in range(5):
 word(str([1,10,50,100,200][i]),(i-2)*.45,-1.36,-.513,.093,paper)
 word(str([1,2,4,8,10][i]),-1.39,(i-2)*.45,-.513,.093,paper)
for i in range(2):
 x=(-1)**i*1.42;p=empty('B25_Arm'+str(i),(x,1.21,-.42))
 box('Ruler',(0,-.74,0),(.172,1.62,.078),steel,.02,p)
 for j in range(29):box('Engrave',(.03,-.055*j,.041),(.095 if j%5==0 else .048,.009,.004),ink,0,p)
 cyl('Pivot',(0,0,.045),.076,.055,red,p)
 move('B25',p,.45,axis='Z',deg=(-1)**(i+1)*20)
export()
begin('B3')
box('Archive',(0,.09,-.53),(3.43,1.94,.24),dark,.055)
for j in range(4):
 p=empty('B31_Rail'+str(j),(-1.24+.83*j,.14,-.345))
 box('Runner',(0,0,.02),(.786,1.68,.19),alu,.02,p)
 for i in range(15):
  box('Folio',(0,-.58+i*.092,.408),(.715,.075,.638+(i%3)*.04),[paper,snow,steel][i%3],.009,p)
 box('Label',(0,-.666,.46),(.738,.072,.81),red if j==3 else snow,.022,p)
 word('A.'+str(5+j),0,-.709,.59,.315,ink,p,True)
 word(str([37,8,14,34][j])+'    /    93',0,-.709,.27,.09,ink,p,True)
 move('B31',p,.50,(0,-.23,.13),start=.11*j)
p=empty('B33_Clip',(-.92,.68,.49));sheet('Reference',.59,0,.03,1.17,1.12,'ANNEX A',p)
cyl('Spine',(0,0,.036),.046,1.26,steel,p,'Y');move('B33',p,.68,axis='Y',deg=-104)
p=empty('B34_Decision',(.62,.25,.52));box('Decision',(0,0,0),(.72,.48,.05),dark,.015,p);word('SoA',0,0,.027,.22,paper,p);move('B34',p,.38,(.61,0,0))
export()

begin('B4')
for i,label in enumerate(['PROGRAM','PROSEDUR','RENCANA']):
 x=-1.12+1.06*i
 box('Binding',(x,.12,-.116),(1.033,1.61,.11),[dark,alu,red][i])
 sheet('Plan',x,.12,-.044,.966,1.49,label)
 p=empty('B45_Folder'+str(i),(x-.5,.12,0))
 box('Cover',(.5,0,0),(.997,1.61,.058),[dark,steel,red][i],.025,p)
 word(label,.51,.46,.032,.118,paper if not i else ink,p)
 for k in range(4):box('Register',(.47,-.19-k*.1,.031),(.71,.016,.003),snow,0,p)
 move('B45',p,.54,axis='Y',deg=-105,start=.12*i)
p=empty('B41_Roll',(-1.51,-.92,.07))
cyl('End',(0,0,0),.164,2.03,steel,p,'Y')
for i in range(3):cyl('Band',(0,.88*(i-1),0),.168,.076,red,p,'Y')
move('B41',p,.9,(2.98,0,0),axis='Y',deg=690)
for i in range(20):
 x=-1.45+.15*i;q=empty('Strip'+str(i),(x,-1.14,.024))
 box('Paper',(0,0,0),(.151,.75,.024),paper,.002,q)
 box('Scale',(0,.19,.014),(.012,.22 if i%5==0 else .095,.004),ink,0,q)
 if i%5==0:word(str(i),0,-.13,.016,.084,ink,q)
 move('B41',q,.9,(0,0,.022),start=i*.044)
export()
begin('B5')
for j in range(2):
 x=-1.17+1.12*j;p=empty(['B51_HR','B52_Request'][j],(x,-.04,.01))
 box('Case',(x,.03,-.12),(1.09,1.86,.16),alu if j else dark,.06)
 for y in [-.83,.79]:box('Rail',(x,y,-.023),(1.015,.049,.065),steel)
 sheet('Record',0,.06,0,.957,1.46,'AC-03' if not j else 'AC-01',p)
 box('Lacquer',(0,.72,.024),(.93,.13,.024),red if not j else dark,.01,p)
 word('SDM' if not j else 'ACUAN',0,.726,.038,.092,snow,p)
 move(['B51','B52'][j],p,[.65,.46][j],(0,-.43,.22),axis='X',deg=13)
 if j:word('FORM   /   ?',x,-.73,-.034,.085,paper)
box('Terminal',(1.105,-.04,-.13),(1.27,1.68,.21),dark,.07)
for j in range(4):
 for i in range(8):box('Key',(.62+i*.14,-.72+j*.14,-.012),(.123,.115,.06),red if i==7 and j<2 else alu,.017)
p=empty('B53_Terminal',(1.1,.036,-.004));p.rotation_mode='QUATERNION';p.rotation_quaternion=Quaternion((1,0,0),radians(35))
box('Lid',(0,.46,.06),(1.24,.976,.095),ink,.055,p)
box('Screen',(0,.46,.111),(1.117,.84,.022),blue,.027,p)
word('AC-02',0,.72,.125,.157,snow,p)
for j,t in enumerate(['014','022','031']):
 word(t+'     ACTIVE',-.05,.48-.16*j,.13,.084,paper,p);cyl('LED',(.4,.48-.16*j,.132),.035,.012,red,p)
cyl('Barrel',(1.1,.028,.021),.055,1.2,steel,None,'X')
move('B53',p,.54,axis='X',deg=24)
export()
begin('B6')
box('Press',(0,.16,.05),(2.98,1.56,1.18),snow,.129)
box('Base',(0,.16,-.52),(2.89,1.52,.19),dark,.075)
box('Slot',(0,-.622,.33),(2.39,.066,.25),ink,.052)
cyl('Drum',(0,-.676,.316),.093,2.28,rubber,None,'X')
for x in [-1.07,1.07]:cyl('Collar',(x,-.675,.316),.098,.093,steel,None,'X')
word('SMKI     /     03 — 10',0,-.628,-.052,.133,dark,None,True)
for i in range(4):
 x=(i-1.5)*.596
 box('Socket',(x,.12,.645),(.51,.5,.074),dark,.055)
 p=empty('B62_Lever'+str(i),(x,.12,.739))
 box('Cap',(0,0,0),(.444,.436,.145),red if i==3 else steel,.046,p)
 word('0'+str(i+1),0,0,.074,.187,ink,p)
 move('B62',p,.21,(0,0,-.081),pulse=True,start=.055*i)
for x in [-1.238,1.238]:
 for y in [-.42,.75]:screw(x,y,.647)
p=empty('B64_Page',(0,-.682,.269))
sheet('Finding',0,-.55,0,1.94,1.12,'TEMUAN    /    01',p)
move('B64',p,.46,axis='X',deg=28)
export()
begin('B7')
for i in range(4):
 x=(i-1.5)*.88;p=empty('B71_Map'+str(i),(x,0,0))
 p.rotation_mode='QUATERNION';q=[20,-20,20,-20][i];p.rotation_quaternion=Quaternion((0,1,0),radians(q))
 box('Tile',(0,0,-.057),(.869,2.32,.109),[paper,snow][i%2],.017,p)
 box('Road',(0,0,.006),(.871,.159,.016),alu,.002,p)
 for j in range(5):box('Stripe',(-.344+j*.17,0,.016),(.096,.014,.003),snow,0,p)
 move('B71',p,.95,axis='Y',deg=-q,start=.082*i)
 for j in range(2):
  k=i+j*4;id='Z%02d'%(k+1);y=[.56,-.56][j]
  u=empty('Block'+id,(0,y,.019),p);h=[.31,.49,.37,.27,.51,.39,.27,.44][k]
  box('Building',(0,0,h*.5),(.653,.66,h),steel,.017,u)
  for a in range(5):box('Window',(-.25+.125*a,-.333,h*.52),(.074,.01,h*.67),blue,.001,u)
  roof=empty(id+'_Roof',(0,0,h+.039),u)
  box('Roof',(0,0,0),(.69,.68,.075),red if not k else dark,.014,roof)
  word(id[1:],0,0,.04,.32,snow,roof)
  box('Interior',(0,0,h+.002),(.52,.52,.006),red,.001,u)
  for a in range(3):box('Shelf',(-.17+.17*a,0,h+.017),(.09,.33,.026),paper,.003,u)
  move(id,roof,[.45,.42,.47,.53,.46,.62,.54,.58][k],(0,.185,.31),axis='X',deg=35)
p=empty('B74_Paper',(-.85,-1.18,.041))
for j in range(7):
 box('Tab',(.14+j*.248,0,0),(.24,.252,.052),red if j==2 else dark,.01,p)
 word('E'+str(j+1),.14+j*.248,0,.029,.107,snow,p)
move('B74',p,.45,axis='X',deg=54)
export()
b.context.window.scene=b.data.scenes['B1']
for s in list(b.data.scenes):
 if s.name not in ['B'+str(j) for j in range(1,8)]: b.data.scenes.remove(s)
(out/'chapters.json').write_text(json.dumps(info,indent=2))
b.context.preferences.filepaths.save_version=0
b.ops.wm.save_as_mainfile(filepath=str(root/'studio'/'SMKI_Bab_1-7.blend'))
print('SMKI_BAB_OK',len(info))

