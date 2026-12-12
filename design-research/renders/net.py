import sys; sys.path.insert(0,'/tmp/blr')
from lib import *
import math, random
random.seed(7); pi=math.pi
s=reset(); world_hdri('lobby',.5)
blk=mat('blk','#0e1013',rough=.45,metal=.7,noise=.1)
rail=mat('rail','#16181c',rough=.35,metal=.9,brushed=True)
carpet=mat('carpet','#3b404a',rough=.95,noise=.15)
wallm=mat('wall','#e9ecef',rough=.9,noise=.03)
ceil=mat('ceil','#f4f5f6',rough=.9)
deskm=mat('desk','#d9cfc0',rough=.4,coat=.2,noise=.05)
legm=mat('leg','#2b2e33',rough=.3,metal=.9)
chair=mat('chair','#22314f',rough=.8,noise=.1)
monm=mat('mon','#121316',rough=.35,metal=.4)
light_panel=emit_mat('lp','#ffffff',12)
window=emit_mat('win','#f4f8ff',5)
blue=mat('blue','#1f5bd8',rough=.35,coat=.4); yel=mat('yel','#f0c02a',rough=.35,coat=.4); gry=mat('gry','#9aa2ae',rough=.4,coat=.3); cyanc=mat('cyc','#16b8d1',rough=.35,coat=.4)
green=emit_mat('g','#38f08a',25); amber=emit_mat('a','#ffb347',20)
patch_m=mat('patch','#ffffff',rough=.5,img='patch.png'); sw_m=mat('sw','#ffffff',rough=.4,metal=.3,img='switch.png')
plug=mat('plug','#d8dde3',rough=.2,trans=.6,ior=1.45)
# rack
W=.6; D=.8; H=2.0
cube((W,D,.04),(0,D/2,H),blk,.004); cube((W,D,.08),(0,D/2,.04),blk,.004)
cube((.02,D,H),(-W/2,D/2,H/2),blk,.002); cube((.02,D,H),(W/2,D/2,H/2),blk,.002)
for x in (-.245,.245):
    r=cube((.025,.02,H-.1),(x,.01,H/2),rail,.002)
    for k in range(0,40): cube((.006,.003,.006),(x+(.006 if x<0 else -.006),-.001,.12+k*.0445),mat('hole','#000000',rough=1),0)
cube((W-.04,.02,H-.1),(0,D-.02,H/2),mat('back','#08090b',rough=.6),0)
U=.0445
def rackunit(z,h=1,name='u'):
    return cube((.483,.35,U*h-.002),(0,.175,z),blk,.0015,name=name)
def front(z,m,h=1):
    p=plane((.44,U*h-.004),(0,-.0005,z),m,rot=(pi/2,0,0)); return p
def portx(i): return -.22+(520+i*72+(i//6)*20+30)/2400*.44
units=[]
z0=1.32
layout=['patch','mgr','switch','mgr','patch','switch','blank','router']
zs={}
for k,t in enumerate(layout):
    z=z0-k*U; zs.setdefault(t,[]).append(z)
    rackunit(z,name=t)
    if t=='patch': front(z,patch_m)
    elif t=='switch':
        front(z,sw_m)
        for i in range(24):
            for r in range(2):
                if random.random()<.8:
                    ty=z+(U/2-.006 if r==0 else -U/2+.006)
                    cube((.0018,.001,.0012),(portx(i)-.007,-.0015,ty),green if random.random()<.85 else amber,0)
    elif t=='mgr':
        cube((.44,.04,U-.006),(0,-.02,z),mat('brush','#0a0a0b',rough=.9,noise=.3),.003)
    elif t=='router':
        cube((.44,.003,U-.008),(0,-.001,z),mat('rt','#2a2d33',rough=.4,metal=.6,brushed=True),.001)
        for i in range(8): cube((.012,.003,.01),(-.05+i*.02,-.003,z),mat('port','#050505',rough=.8),0)
        for i in range(4): cube((.003,.001,.003),(-.18+i*.01,-.003,z+.01),green,0)
    else:
        cube((.44,.003,U-.008),(0,-.001,z),blk,.001)
# UPS + server lower
for k,z in enumerate((.30,.42)):
    cube((.483,.6,U*2-.004),(0,.3,z),blk,.002)
    cube((.43,.004,U*2-.02),(0,-.002,z),mat('bez%d'%k,'#1c1f24',rough=.35,metal=.5,noise=.08),.003)
    cube((.04,.002,.012),(.15,-.005,z),mat('lcd','#000000',emit='#38bdf8',estr=6),0)
for k in range(10): rackunit(.52+k*U+.03,name='blank')
# patch cables: patch top (zs patch[0]) -> switch (zs switch[0]) ; patch[1]->switch[1]
cols=[blue,blue,yel,blue,gry,blue,cyanc,blue,yel,blue,blue,gry]
for pz,sz in ((zs['patch'][0],zs['switch'][0]),(zs['patch'][1],zs['switch'][1])):
    for i in range(24):
        if random.random()<.12: continue
        for r in (0,1):
            if pz==zs['patch'][1] and r==1: pass
        x=portx(i); m=cols[i%len(cols)]
        dx=random.uniform(-.004,.004)
        top=(x,-.012,pz); bot=(x+dx,-.012,sz+U/2-.008)
        mid1=(x+dx*.5,-.05-random.uniform(0,.02),(pz+sz)/2+.01)
        tube([top,(x,-.03,pz-.01),mid1,(x+dx,-.03,sz+U/2+.004),bot],.0022,m)
        cube((.009,.016,.008),(x,-.008,pz),plug,.002); cube((.009,.016,.008),(x+dx,-.008,sz+U/2-.008),plug,.002)
    # second row of switch ports from the left manager going sideways
    for i in range(0,24,2):
        x=portx(i)+random.uniform(-.002,.002); bz=sz-U/2+.008
        tube([(x,-.012,bz),(x,-.04,bz-.01),(x*0.6-.25,-.06,bz-.03),(-.27,-.02,bz-.2)],.0022,cols[(i+3)%len(cols)])
# vertical cable bundle on left
for k in range(14):
    tube([(-.27,-.02+k*.003,.2),(-.27+(k%4)*.004,-.02+k*.003,1.0),(-.27,-.01,1.45),(-.2+k*.02,.2,1.9)],.0025,cols[k%len(cols)])
# office background
plane((30,30),(0,5,0),carpet)
cube((30,.2,3),(0,9,1.5),wallm,0)
cube((.2,14,3),(-3.5,3,1.5),wallm,0); cube((.2,14,3),(6.5,3,1.5),wallm,0); cube((12,.2,3),(1,-2.5,1.5),wallm,0)
for x in (-4,-1.6,.8,3.2,5.6):
    plane((1.9,1.8),(x,8.88,1.5),window,rot=(pi/2,0,0))
    cube((.08,.1,1.9),(x+1.0,8.86,1.5),legm,0)
plane((30,30),(0,5,2.8),ceil,rot=(pi,0,0))
for x in (-3,-.5,2,4.5):
    for y in (2,4.5,7):
        plane((1.2,.6),(x,y,2.79),light_panel,rot=(pi,0,0))
scrm=screen_mat('scr','monitor.png',1.2)
for row,y in enumerate((3.2,5.0,6.8)):
    for x in (-2.8,-1.2,.4,2.0,3.6):
        cube((1.4,.7,.03),(x,y,.74),deskm,.006)
        for a,b in ((-.65,-.3),(.65,-.3),(-.65,.3),(.65,.3)): cube((.04,.04,.72),(x+a,y+b,.36),legm,.004)
        cube((.55,.03,.33),(x,y+.2,1.05),monm,.006)
        plane((.53,.31),(x,y+.184,1.05),scrm,rot=(pi/2,0,0))
        cube((.05,.05,.25),(x,y+.22,.86),legm,.005)
        cube((.5,.5,.08),(x,y-.55,.48),chair,.03); cube((.5,.07,.55),(x,y-.82,.8),chair,.03)
# AP on ceiling near
cyl(.11,.03,(1.2,1.2,2.78),mat('ap','#f2f2f2',rough=.3),verts=48,bevel=.008)
cyl(.012,.031,(1.2,1.2,2.775),mat('apl','#000000',emit='#22d3ee',estr=12),verts=24)
# lights
area((.8,-1.0,1.8),1.0,90,'#fff4e8',(0,0,1.15),name='key')
area((-1.2,-.6,1.2),.8,30,'#dfeaff',(0,0,1.1),name='fill')
sun=bpy.data.lights.new('sun','SUN'); sun.energy=2.5; sun.angle=.1; so=bpy.data.objects.new('sun',sun); bpy.context.collection.objects.link(so); so.rotation_euler=(1.1,0,3.3)
camera((.62,-1.05,1.36),(.30,.9,1.08),lens=30,fstop=2.0,focus=(.05,-.02,1.2))
q=sys.argv[-2]; out=sys.argv[-1]
render(out,800,500,24) if q=='lo' else render(out,1600,1000,160)
