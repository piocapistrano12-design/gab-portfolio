import sys; sys.path.insert(0,'/tmp/blr')
from lib import *
import math
pi=math.pi
s=reset(); world_hdri('studio',.4)
# materials
wood=mat('wood','#3b2a1e',rough=.45,noise=.12,coat=.3)
felt=mat('felt','#15181f',rough=.95,noise=.05)
wall=mat('wall','#1b2335',rough=.9,noise=.04)
blk=mat('blk','#0c0d10',rough=.32,metal=.85,brushed=True)
blkm=mat('blkm','#121418',rough=.55,metal=.2)
pcb=mat('pcb','#22262e',rough=.6,metal=.1)
alu=mat('alu','#6a707a',rough=.28,metal=1,brushed=True)
dalu=mat('dalu','#2a2e36',rough=.35,metal=.9,brushed=True)
copper=mat('cu','#c47a45',rough=.25,metal=1)
glass=mat('glass','#e8f0f4',rough=.02,trans=1,ior=1.5)
front_m=None
cyan=emit_mat('cyan','#22d3ee',7); cyan2=emit_mat('cyan2','#22d3ee',3); amber=emit_mat('amb','#e0a458',8); wled=emit_mat('wled','#dbe8ff',2.2)
fanb=mat('fanb','#1a1c22',rough=.5)
sleeve=mat('slv','#e9ebef',rough=.7,noise=.1); sleeveb=mat('slvb','#202329',rough=.7,noise=.1)
plast=mat('pl','#1c1e24',rough=.45,coat=.2)
key=mat('key','#23262e',rough=.5); keyl=mat('keyl','#d9dde6',rough=.5)
# room
cube((3,1.6,.04),(0.25,0.1,-.02),wood,.004,name='desk')
cube((1.0,.42,.003),(0.42,-0.18,.0015),felt,.001,name='mat')
cube((4,.05,2.2),(0.25,0.75,1.0),wall,0,name='wall')
cube((1.4,.01,.012),(0.45,0.72,0.60),cyan2,0,name='wallstrip')
# case
cs=.115
cube((.006,.46,.48),(-cs,0,.24),blk,.002,name='side')
cube((.236,.46,.006),(0,0,.477),blk,.002,name='top')
cube((.236,.46,.01),(0,0,.005),blk,.002,name='bottom')
cube((.236,.006,.48),(0,.23,.24),blk,.002,name='back')
cube((.236,.012,.48),(0,-.229,.24),mat('frontm','#0e0f12',rough=.6,metal=.5,noise=.2),.004,name='front')
for z in (.08,.4): cube((.20,.002,.002),(0,-.236,z),blk,0)
cube((.004,.47,.49),(cs+.004,0,.242),glass,.002,name='glass')
for f,z in ((-1,.01),(1,.475)): pass
cube((.24,.03,.012),(0,-.217,.012),blk,.002); 
for x in (-.1,.1):
  cube((.03,.06,.012),(x,-.17,-.006),plast,.004);cube((.03,.06,.012),(x,.17,-.006),plast,.004)
# motherboard
mb=cube((.004,.305,.305),(-.108,.045,.31),pcb,.001,name='mb')
cube((.02,.06,.02),(-.096,-.02,.43),dalu,.003); cube((.02,.02,.08),(-.096,-.06,.38),dalu,.003)
cube((.012,.10,.05),(-.1,.10,.22),dalu,.003,name='chipset')
cube((.012,.1,.004),(-.093,.10,.247),cyan2,0)
cube((.008,.03,.10),(-.1,.18,.33),dalu,.002)
# m.2 heatsink
cube((.006,.11,.022),(-.102,.03,.18),dalu,.002)
# cpu cooler tower
fin=cube((.115,.055,.0012),(-.045,.05,.30),alu,0,name='fin')
ar=fin.modifiers.new('arr','ARRAY'); ar.count=46; ar.use_relative_offset=False; ar.use_constant_offset=True; ar.constant_offset_displace=(0,0,.0028)
cube((.118,.058,.006),(-.045,.05,.43),dalu,.002,name='captop'); cube((.004,.04,.004),(.014,.05,.433),cyan,0)
for i,y in enumerate((.035,.045,.055,.065)): cyl(.0035,.15,(-.07+.01*(i%2),y,.36),copper,verts=16)
for z0,z1 in ((.295,.305),):
  pass
# cooler fan (front of fin stack, facing -y)
def fanY(x,y,z,face=-1,ring=cyan,R=.056):
    e=bpy.data.objects.new('fanE',None); bpy.context.collection.objects.link(e); e.location=(x,y,z); e.rotation_euler=(pi/2,0,0)
    def ch(o): 
        o.parent=e; return o
    ch(torus(R,.0045,(0,0,0),ring)); ch(torus(R+.006,.004,(0,0,0),fanb))
    for cx,cy in ((-1,-1),(1,1),(1,-1),(-1,1)): ch(cube((.012,.012,.024),(cx*.055,cy*.055,0),fanb,.003))
    ch(cyl(.017,.026,(0,0,0),fanb,verts=32))
    for k in range(9):
        a=k/9*2*pi
        b=cube((.036,.012,.0025),(math.cos(a)*.035,math.sin(a)*.035,0),bladem,.001)
        b.rotation_euler=(0.45,0,a); ch(b)
bladem=mat('blade','#202329',rough=.4,coat=.3)
fanY(-.045,.018,.36,ring=cyan)
# RAM
for i in range(4):
    y=.122+i*.015
    cube((.04,.007,.133),(-.085,y,.33),dalu,.002,name='ram')
    cube((.006,.0072,.128),(-.063,y,.33),wled if i%2==0 else cyan,.001)
# GPU
g=cube((.125,.30,.055),(-.038,-.02,.205),mat('gpum','#3a3f48',rough=.3,metal=.9,brushed=True),.006,name='gpu')
cube((.002,.26,.01),(.025,-.02,.215),cyan,0,name='gpustrip')
cube((.12,.29,.004),(-.04,-.02,.234),dalu,.002,name='backplate')
for k in range(40): cube((.002,.004,.038),(.026,-.16+k*.0072,.196),dalu,0)
cube((.003,.05,.012),(.027,.09,.214),wled,0,name='logo')
cube((.03,.004,.07),(-.09,.225,.21),alu,.001)
for y in (-.11,-.02,.07): torus(.04,.003,(-.038,y,.177),fanb,rot=(0,0,0))
cube((.004,.02,.03),(-.108,.12,.205),dalu,0)
cube((.006,.42,.004),(.10,0,.468),wled,0,name='toplight')
# PSU shroud
cube((.225,.44,.085),(0,0,.0525),mat('shr','#2b2f37',rough=.45,metal=.6),.004,name='shroud')
cube((.002,.40,.006),(.113,0,.09),cyan,0)
cube((.002,.1,.02),(.113,.12,.06),dalu,.001)
# front fans (axis Y) on front panel inside
for z in (.17,.30,.42): fanY(0,-.205,z,ring=cyan)
# rear fan
fanY(-.03,.215,.40,ring=cyan2)
# cables: 24 pin + 8 pin + gpu
for k in range(6):
    tube([(-.09+.004*k,.19,.095),(-.07+.004*k,.20,.17),(-.095,.195,.26+.004*k*0)],.0028,sleeve if k%2 else sleeveb)
for k in range(4):
    tube([(-.01+.005*k,.05,.095),(0+.005*k,.06,.15),(.0+.005*k,.02,.178)],.0026,sleeve if k%2 else sleeveb)
# interior lights
for L in (point((.07,-.1,.44),18,'#dff6ff',.03), point((.07,.1,.14),10,'#22d3ee',.03), point((.07,-.17,.3),8,'#22d3ee',.03)): L.visible_camera=False; L.visible_transmission=False; L.visible_glossy=False
# monitor
mon=cube((.62,.025,.37),(.50,.40,.38),plast,.008,name='mon'); 
scr=plane((.6,.34),(.50,.386,.385),screen_mat('scr','monitor.png',1.6),rot=(pi/2,0,0),name='screen')
cube((.04,.03,.18),(.50,.425,.15),dalu,.008); cube((.22,.16,.012),(.50,.41,.006),dalu,.006)
for o in (mon,scr): pass
# rotate monitor group slightly
import mathutils
# keyboard
kb=cube((.36,.12,.018),(.48,-.18,.011),plast,.006,name='kb')
for r in range(5):
  for c in range(16):
    cube((.0175,.0175,.009),(.48-.165+c*.022,-.18-.044+r*.022,.024),key,.003)
cube((.06,.1,.03),(.76,-.16,.015),plast,.02,name='mouse')
# lighting
area((-.6,-.9,1.1),.9,110,'#fff3e4',(0,0,.25),name='key')
area((1.2,-.4,.6),.5,25,'#d8e6ff',(0,0,.3),name='fill')
area((-.3,.6,.8),.6,30,'#22d3ee',(0,0,.3),name='rim')
cam=camera((.72,-.36,.40),(0.0,.02,.26),lens=33,fstop=2.2,focus=(.0,.0,.28))
import sys
out=sys.argv[-1] if sys.argv[-1].endswith('.png') else '/tmp/blr/pc.png'
q=sys.argv[-2] if len(sys.argv)>2 else 'hi'
if q=='lo': render(out,800,500,24)
else: render(out,1600,1000,160)
