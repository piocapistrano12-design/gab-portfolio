import bpy, math, random
from mathutils import Vector
T='/tmp/blr/tex/'
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'
    s.cycles.use_adaptive_sampling=True; s.cycles.use_denoising=True
    try: s.cycles.denoiser='OPENIMAGEDENOISE'
    except: pass
    s.cycles.max_bounces=8; s.cycles.glossy_bounces=4; s.cycles.transmission_bounces=8
    s.render.film_transparent=False
    try:
        s.view_settings.view_transform='AgX'; s.view_settings.look='AgX - Medium High Contrast'
    except Exception as e: print('cm',e)
    w=bpy.data.worlds.new('W'); s.world=w; w.use_nodes=True
    return s
def world_hdri(name,strength=1.0,rot=0):
    w=bpy.context.scene.world; nt=w.node_tree; n=nt.nodes
    env=n.new('ShaderNodeTexEnvironment'); env.image=bpy.data.images.load(T+name+'.exr')
    mp=n.new('ShaderNodeMapping'); tc=n.new('ShaderNodeTexCoord'); mp.inputs['Rotation'].default_value[2]=rot
    nt.links.new(tc.outputs['Generated'],mp.inputs['Vector']); nt.links.new(mp.outputs['Vector'],env.inputs['Vector'])
    bg=n['Background']; nt.links.new(env.outputs['Color'],bg.inputs['Color']); bg.inputs['Strength'].default_value=strength
def hexc(h,a=1):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    c=[(x/12.92 if x<=0.04045 else ((x+0.055)/1.055)**2.4) for x in c]; return (*c,a)
def mat(name,color='#888888',rough=.5,metal=0.,emit=None,estr=0.,trans=0.,ior=1.45,img=None,coat=0.,noise=0.,alpha=1.,img_emit=0.,brushed=False):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; p=nt.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value=hexc(color); p.inputs['Roughness'].default_value=rough; p.inputs['Metallic'].default_value=metal
    if trans: p.inputs['Transmission Weight'].default_value=trans; p.inputs['IOR'].default_value=ior
    if coat: p.inputs['Coat Weight'].default_value=coat
    if coat==0: p.inputs['Specular IOR Level'].default_value=0.05
    if alpha<1: p.inputs['Alpha'].default_value=alpha
    if emit: p.inputs['Emission Color'].default_value=hexc(emit); p.inputs['Emission Strength'].default_value=estr
    if img:
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(T+img); t.interpolation='Cubic'
        nt.links.new(t.outputs['Color'],p.inputs['Base Color'])
        if img_emit:
            nt.links.new(t.outputs['Color'],p.inputs['Emission Color']); p.inputs['Emission Strength'].default_value=img_emit
    if noise or brushed:
        tc=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); nz=nt.nodes.new('ShaderNodeTexNoise')
        nz.inputs['Scale'].default_value=60 if brushed else 8; nz.inputs['Detail'].default_value=8
        if brushed: mp.inputs['Scale'].default_value=(1,1,80)
        nt.links.new(tc.outputs['Object'],mp.inputs['Vector']); nt.links.new(mp.outputs['Vector'],nz.inputs['Vector'])
        mr=nt.nodes.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value=max(0,rough-(noise or .08)); mr.inputs['To Max'].default_value=rough+(noise or .08)
        nt.links.new(nz.outputs['Fac'],mr.inputs['Value']); nt.links.new(mr.outputs['Result'],p.inputs['Roughness'])
        bm=nt.nodes.new('ShaderNodeBump'); bm.inputs['Strength'].default_value=.05 if brushed else .15
        nt.links.new(nz.outputs['Fac'],bm.inputs['Height']); nt.links.new(bm.outputs['Normal'],p.inputs['Normal'])
    return m
def emit_mat(name,color,strength):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; nt.nodes.remove(nt.nodes['Principled BSDF'])
    e=nt.nodes.new('ShaderNodeEmission'); e.inputs['Color'].default_value=hexc(color); e.inputs['Strength'].default_value=strength
    nt.links.new(e.outputs[0],nt.nodes['Material Output'].inputs[0]); return m
def screen_mat(name,img,strength=1.0,coat=.5):
    if coat==0:
        m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; nt.nodes.remove(nt.nodes['Principled BSDF'])
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(T+img); e=nt.nodes.new('ShaderNodeEmission'); e.inputs['Strength'].default_value=strength
        nt.links.new(t.outputs['Color'],e.inputs['Color']); nt.links.new(e.outputs[0],nt.nodes['Material Output'].inputs[0]); return m
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; p=nt.nodes['Principled BSDF']
    t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(T+img); t.interpolation='Cubic'
    p.inputs['Base Color'].default_value=(0,0,0,1); p.inputs['Roughness'].default_value=.12; p.inputs['Coat Weight'].default_value=coat
    nt.links.new(t.outputs['Color'],p.inputs['Emission Color']); p.inputs['Emission Strength'].default_value=strength; return m
def _fin(o,m,bevel,seg=3,smooth=True):
    if bevel:
        b=o.modifiers.new('bev','BEVEL'); b.width=bevel; b.segments=seg; b.limit_method='ANGLE'; b.harden_normals=False
    if m: o.data.materials.append(m)
    if smooth:
        for poly in o.data.polygons: poly.use_smooth=True
        try: o.modifiers.new('ws','WEIGHTED_NORMAL').keep_sharp=True
        except: pass
    return o
def cube(size,loc,m=None,bevel=0.,rot=(0,0,0),name='c',parent=None,seg=3):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot); o=bpy.context.object; o.name=name; o.scale=size
    bpy.ops.object.transform_apply(scale=True)
    if parent: o.parent=parent
    return _fin(o,m,bevel,seg)
def cyl(r,depth,loc,m=None,rot=(0,0,0),verts=48,bevel=0.,name='cy',parent=None,r2=None):
    if r2 is not None: bpy.ops.mesh.primitive_cone_add(vertices=verts,radius1=r,radius2=r2,depth=depth,location=loc,rotation=rot)
    else: bpy.ops.mesh.primitive_cylinder_add(vertices=verts,radius=r,depth=depth,location=loc,rotation=rot)
    o=bpy.context.object; o.name=name
    if parent: o.parent=parent
    return _fin(o,m,bevel)
def torus(R,r,loc,m=None,rot=(0,0,0),name='t'):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,location=loc,rotation=rot,major_segments=64,minor_segments=16)
    o=bpy.context.object; o.name=name; return _fin(o,m,0)
def plane(size,loc,m=None,rot=(0,0,0),name='p'):
    bpy.ops.mesh.primitive_plane_add(size=1,location=loc,rotation=rot); o=bpy.context.object; o.scale=(size[0],size[1],1)
    bpy.ops.object.transform_apply(scale=True); o.name=name
    if m: o.data.materials.append(m)
    return o
def uvplane(size,loc,m,rot=(0,0,0),name='uvp'):
    return plane(size,loc,m,rot,name)
def tube(points,r,m,name='cable',res=12):
    cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=4; cu.resolution_u=res
    sp=cu.splines.new('BEZIER'); sp.bezier_points.add(len(points)-1)
    for bp,pt in zip(sp.bezier_points,points): bp.co=pt; bp.handle_left_type=bp.handle_right_type='AUTO'
    o=bpy.data.objects.new(name,cu); bpy.context.collection.objects.link(o); cu.materials.append(m); return o
def area(loc,size,energy,color='#ffffff',target=(0,0,0),shape='RECTANGLE',sy=None,name='A'):
    l=bpy.data.lights.new(name,'AREA'); l.energy=energy; l.color=hexc(color)[:3]; l.shape=shape; l.size=size
    if sy: l.size_y=sy
    o=bpy.data.objects.new(name,l); bpy.context.collection.objects.link(o); o.location=loc; look(o,target); return o
def point(loc,energy,color='#ffffff',radius=.05):
    l=bpy.data.lights.new('P','POINT'); l.energy=energy; l.color=hexc(color)[:3]; l.shadow_soft_size=radius
    o=bpy.data.objects.new('P',l); bpy.context.collection.objects.link(o); o.location=loc; return o
def look(o,target):
    d=Vector(target)-o.location; o.rotation_euler=d.to_track_quat('-Z','Y').to_euler()
def camera(loc,target,lens=50,fstop=2.8,focus=None):
    c=bpy.data.cameras.new('Cam'); c.lens=lens; o=bpy.data.objects.new('Cam',c); bpy.context.collection.objects.link(o)
    o.location=loc; look(o,target); bpy.context.scene.camera=o
    if fstop:
        c.dof.use_dof=True; c.dof.aperture_fstop=fstop; c.dof.focus_distance=(Vector(focus or target)-Vector(loc)).length
    return o
def render(path,w=1600,h=1000,samples=128):
    s=bpy.context.scene; s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=100
    s.cycles.samples=samples; s.render.filepath=path; s.render.image_settings.file_format='PNG'
    bpy.ops.render.render(write_still=True)
