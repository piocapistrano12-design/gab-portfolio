import sys; sys.path.insert(0,'/tmp/blr')
from lib import *
import math, random
random.seed(3); pi=math.pi
s=reset(); world_hdri('apartment',.6)
quartz=mat('quartz','#e9e6e0',rough=.18,coat=.6,noise=.04)
woodf=mat('woodf','#6b4a32',rough=.5,noise=.12)
blk=mat('blk','#16181c',rough=.35,metal=.3,coat=.3)
dmet=mat('dm','#2a2d33',rough=.3,metal=.9,brushed=True)
white=mat('wh','#eef0f2',rough=.35,coat=.3)
wall=mat('wall','#e8dfd2',rough=.9,noise=.04)
shelf=mat('shelf','#c9c2b6',rough=.5,metal=.2)
floor=mat('floor','#b8aa98',rough=.4,noise=.1,coat=.2)
# counter
cube((2.4,.75,.04),(0,0,.92),quartz,.006,name='top')
cube((2.4,.7,.9),(0,.02,.45),woodf,.004,name='body')
plane((20,20),(0,0,0),floor)
cube((12,.2,3.2),(0,3.2,1.6),wall,0)
# shelves behind (y ~ 2.2..3)
cols=['#d94f3d','#f2b33d','#2f8f5b','#2b5fa8','#f4f1ea','#7a4b2a','#e86f2c','#3fb5c9','#a0c34a','#1f2a44']
for x0 in (-2.2,-.7,.8,2.3):
    cube((1.4,.4,.02),(x0,2.8,.02),shelf,0)
    for z in (.45,.95,1.45,1.95):
        cube((1.4,.4,.02),(x0,2.8,z),shelf,.002)
        x=x0-.65
        while x<x0+.62:
            w=random.uniform(.06,.14); h=random.uniform(.12,.3)
            if random.random()<.35:
                cyl(w/2.2,h,(x+w/2,2.75,z+.01+h/2),mat('b',random.choice(cols),rough=.15,coat=.5,trans=.3 if random.random()<.3 else 0),verts=24,bevel=.01)
            else:
                cube((w,.12,h),(x+w/2,2.75,z+.01+h/2),mat('p',random.choice(cols),rough=.4,coat=.2),.006)
            x+=w+.012
    for k in range(2): cube((.03,.4,2.0),(x0-.71+k*1.42,2.8,1.0),shelf,.002)
# POS terminal (faces cashier = -y side), camera on cashier side
term=bpy.data.objects.new('term',None); bpy.context.collection.objects.link(term); term.location=(-.12,.05,.94); term.rotation_euler=(0,0,math.radians(18))
def ch(o): o.parent=term; return o
ch(cube((.26,.20,.025),(0,0,.0125),blk,.01))
ch(cyl(.03,.18,(0,.03,.11),dmet,verts=32))
hd=bpy.data.objects.new('hd',None); bpy.context.collection.objects.link(hd); hd.parent=term; hd.location=(0,.02,.25); hd.rotation_euler=(math.radians(70),0,0)
def ch2(o): o.parent=hd; return o
ch2(cube((.40,.27,.02),(0,0,0),blk,.008))
sc=plane((.38,.2375),(0,0,.0105),screen_mat('pos','pos.png',0.8,coat=0.0)); ch2(sc)
# cash drawer under counter front lip? place on counter: receipt printer
pr=bpy.data.objects.new('pr',None); bpy.context.collection.objects.link(pr); pr.location=(.32,.05,.94); pr.rotation_euler=(0,0,math.radians(-12))
def ch3(o): o.parent=pr; return o
ch3(cube((.15,.20,.13),(0,0,.065),white,.02))
ch3(cube((.14,.09,.012),(0,.045,.132),mat('lid','#d9dce0',rough=.3),.006))
ch3(cube((.11,.004,.004),(0,-.005,.137),blk,0))
bpy.ops.mesh.primitive_grid_add(x_subdivisions=2,y_subdivisions=40,size=1,location=(0,0,0))
rc=bpy.context.object; rc.scale=(.08,.24,1); bpy.ops.object.transform_apply(scale=True)
rc.data.materials.append(mat('rcpt','#ffffff',rough=.8,img='receipt.png'))
bpy.ops.object.mode_set(mode='OBJECT')
# bend: rotate verts manually into a curl
import mathutils
for v in rc.data.vertices:
    t=(v.co.y+.12)/.24  # 0..1
    ang=t*1.6
    R=.12
    v.co=mathutils.Vector((v.co.x, -math.sin(ang)*R*0.9 - t*.02, (1-math.cos(ang))*R*0.2 + t*.20))
rc.location=(0,-.005,.138); rc.parent=pr
for poly in rc.data.polygons: poly.use_smooth=True
sol=rc.modifiers.new('sol','SOLIDIFY'); sol.thickness=.0006
# card terminal
ct=bpy.data.objects.new('ct',None); bpy.context.collection.objects.link(ct); ct.location=(.62,-.12,.94); ct.rotation_euler=(0,0,math.radians(-25))
def ch4(o): o.parent=ct; return o
ch4(cube((.085,.17,.03),(0,0,.015),blk,.012)); ch4(plane((.07,.06),(0,.04,.031),mat('ctscr','#000000',emit='#2a6df4',estr=1.5)))
for i in range(12): ch4(cube((.018,.012,.006),(-.022+(i%3)*.022,-.012-(i//3)*.016,.032),mat('k','#3a3e46',rough=.4),.002))
# scanner on stand
scn=bpy.data.objects.new('scn',None); bpy.context.collection.objects.link(scn); scn.location=(-.62,.0,.94); scn.rotation_euler=(0,0,math.radians(30))
def ch5(o): o.parent=scn; return o
ch5(cube((.09,.11,.02),(0,0,.01),blk,.008))
h=ch5(cube((.04,.035,.14),(0,0,.09),blk,.012)); h.rotation_euler=(math.radians(-20),0,0)
hh=ch5(cube((.075,.06,.05),(0,-.03,.17),blk,.015)); hh.rotation_euler=(math.radians(-25),0,0)
ch5(cube((.06,.003,.012),(0,-.062,.175),emit_mat('red','#ff3b30',8),0))
# small items: coins, phone, coffee cup
for i in range(4): cyl(.012,.0025,(.12+i*.006,-.22+i*.004,.9425+i*.0026),mat('coin','#c9a24a',rough=.25,metal=1),verts=32)
cyl(.04,.11,(-.38,-.22,.995),mat('cup','#f5f1ea',rough=.3,coat=.4),verts=48,bevel=.004,r2=.032)
cyl(.041,.03,(-.38,-.22,1.03),mat('slv','#7a4b2a',rough=.8),verts=48,r2=.036)
# bag/basket on counter left
cube((.24,.18,.15),(-.95,.12,1.015),mat('bask','#2f5fa8',rough=.5),.012)
# lights
area((.0,-1.4,2.2),1.2,85,'#fff1e0',(0,.1,.95),name='key')
area((1.5,.6,1.8),.8,40,'#fff6ee',(0,0,.95),name='fill')
for x in (-1.5,0,1.5): 
    l=area((x,1.6,2.9),.5,60,'#ffe9cf',(x,1.6,0),name='ceil')
bpy.context.scene.view_settings.exposure=-0.2
camera((.24,-.80,1.30),(.04,.12,1.04),lens=36,fstop=2.4,focus=(-.05,.08,1.1))
q=sys.argv[-2]; out=sys.argv[-1]
render(out,800,500,24) if q=='lo' else render(out,1600,1000,160)
