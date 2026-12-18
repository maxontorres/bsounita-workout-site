"""Generate original transparent pixel-art draft demonstrations.
Run: python -m pip install Pillow; python scripts/generate_gifs.py
Two imported GIFs are preserved. The hip thrust uses the original animation plus a bar inset.
"""
from PIL import Image, ImageDraw
from pathlib import Path
import math
from rig import avatar, scale

ROOT=Path(__file__).resolve().parents[1]
GIF=ROOT/'assets/gifs'; THUMB=ROOT/'assets/thumbs'
GIF.mkdir(exist_ok=True); THUMB.mkdir(exist_ok=True)
W,H=176,148
FLOOR=133
O='#232832'; TEAL='#007f86'; TEAL_L='#36b9b7'; TEAL_D='#07575d'
PANTS='#9298a3'; PANTS_L='#b8bec6'; PANTS_D='#646b78'
SKIN='#d99a76'; SKIN_L='#f5bd93'; SKIN_D='#96573d'
HAIR='#743620'; HAIR_L='#c57445'; SHOE='#f0ede6'; METAL='#4f5967'; PAD='#323943'

def mix(a,b,t): return tuple(a[i]+(b[i]-a[i])*t for i in range(2))
def add(a,b): return (a[0]+b[0],a[1]+b[1])
def unit(a,b):
    x,y=b[0]-a[0],b[1]-a[1]; l=max(.01,math.hypot(x,y));return (x/l,y/l)
def xy(p): return tuple(round(x) for x in p)
def poly(d,points,fill,outline=None): d.polygon([xy(p) for p in points],fill=fill,outline=outline)
def segment(d,a,b,r1,r2,fill,shade=None,outline=O):
    dx,dy=unit(a,b); n=(-dy,dx)
    pts=[add(a,(n[0]*r1,n[1]*r1)),add(b,(n[0]*r2,n[1]*r2)),add(b,(-n[0]*r2,-n[1]*r2)),add(a,(-n[0]*r1,-n[1]*r1))]
    poly(d,pts,fill,outline)
    if shade:
        poly(d,[add(a,(n[0]*r1*.55,n[1]*r1*.55)),add(b,(n[0]*r2*.55,n[1]*r2*.55)),add(b,(n[0]*r2*.92,n[1]*r2*.92)),add(a,(n[0]*r1*.92,n[1]*r1*.92))],shade)
def ellipse(d,p,rx,ry,c,outline=O):
    x,y=p;d.ellipse((round(x-rx),round(y-ry),round(x+rx),round(y+ry)),fill=c,outline=outline)
def rect(d,box,c,outline=O): d.rectangle(tuple(round(v) for v in box),fill=c,outline=outline)
def line(d,pts,color=O,width=2): d.line([xy(p) for p in pts],fill=color,width=width)
def shoe(d,a,k,far=False):
    x,y=a
    # Foot points right or up for suspended / lying poses.
    dx,dy=unit(k,a)
    toe=(x+9,y+2) if dy>-.45 else (x+4,y-8)
    segment(d,(x-2,y),toe,3.4,3.3,SHOE if not far else '#c8c7c1', '#ffffff')
    if dy>-.45: line(d,[(x-4,y+4),(x+9,y+4)],'#555b61',2)

# hip, shoulder, near knee, near ankle, far knee, far ankle, near elbow, near wrist, far elbow, far wrist
def pose(h,s,k,a,k2,a2,e,w,e2=None,w2=None):
    return [h,s,k,a,k2,a2,e,w,e2 or add(e,(-4,1)),w2 or add(w,(-4,1))]
def standing(h=(86,84),s=(86,49),k=(86,107),a=(86,129),k2=(79,107),a2=(79,129),e=(86,67),w=(86,86)):
    return pose(h,s,k,a,k2,a2,e,w)

def bench(d,x1,x2,y):
    rect(d,(x1,y,x2,y+6),PAD);rect(d,(x1+2,y+1,x2-2,y+2),'#667080',None)
    for x in [x1+7,x2-7]:
        line(d,[(x,y+6),(x,FLOOR-2)],METAL,4);line(d,[(x-8,FLOOR-2),(x+8,FLOOR-2)],O,3)
def machine(d,x=38,top=20):
    rect(d,(x-5,top,x+5,FLOOR-2),METAL)
    rect(d,(x-17,top+38,x+18,top+80),PAD)
    for i in range(6): line(d,[(x-15,top+42+i*6),(x+16,top+42+i*6)],'#89919b',1)
    line(d,[(x-22,FLOOR-2),(x+23,FLOOR-2)],O,3)
def bar(d,w,r=7):
    line(d,[add(w,(-12,0)),add(w,(12,0))],'#8c949e',3)
    for x in [-9,9]: ellipse(d,add(w,(x,0)),3.5,r,PAD)
def pulley(d,a,b): line(d,[a,b],'#a1aab3',1)
def mat(d): rect(d,(13,130,162,134),'#55737c')
def treadmill(d,incline=0):
    poly(d,[(20,128),(147,128-incline),(155,135),(18,135)],PAD,O)
    line(d,[(127,128-incline),(145,65),(157,65)],METAL,4)
    rect(d,(141,59,160,66),PAD);line(d,[(141,61),(157,61)],'#75b8b7',1)
def seated(h=(83,90),s=(83,56),k=(108,91),a=(108,128),e=(95,75),w=(110,75)):
    return pose(h,s,k,a,add(k,(-5,-3)),add(a,(-5,-1)),e,w)

# Each entry: start and end keyframes; equipment behind and in front.
entries={}
def register(id,p0,p1,back=lambda d,p,t:None,front=lambda d,p,t:None): entries[id]=(p0,p1,back,front)
register('leg-press',pose((62,105),(40,79),(95,86),(128,66),(90,90),(123,70),(59,93),(75,107)),
 pose((62,105),(40,79),(89,67),(102,84),(84,71),(97,88),(59,93),(75,107)),
 lambda d,p,t:(line(d,[(30,123),(141,62)],METAL,4),line(d,[(38,132),(149,71)],METAL,4),line(d,[(32,78),(62,109),(80,109)],PAD,7),line(d,[(25,133),(147,133)],O,3)),
 lambda d,p,t:line(d,[add(p[3],(-6,-13)),add(p[3],(10,13))],PAD,6))
register('cable-glute-kickback',standing(h=(95,83),s=(81,49),k=(98,106),a=(98,129),k2=(88,107),a2=(88,129),e=(62,65),w=(50,53)),
 standing(h=(95,83),s=(81,49),k=(116,99),a=(138,110),k2=(88,107),a2=(88,129),e=(62,65),w=(50,53)),
 lambda d,p,t:(machine(d,39),pulley(d,(45,124),p[3])),
 lambda d,p,t:ellipse(d,p[3],4,3,PAD))
register('standing-calf-raise',standing(),standing(h=(86,75),s=(86,40),k=(86,99),a=(86,121),k2=(79,99),a2=(79,121),e=(86,58),w=(86,77)),
 lambda d,p,t:rect(d,(68,130,106,134),PAD),
 lambda d,p,t:None)
register('seated-cable-row',seated(h=(81,92),s=(79,56),k=(110,105),a=(134,104),e=(104,72),w=(130,75)),
 seated(h=(81,92),s=(79,56),k=(110,105),a=(134,104),e=(64,76),w=(90,77)),
 lambda d,p,t:(machine(d,150),bench(d,61,98,94),rect(d,(131,99,142,113),PAD),pulley(d,(145,76),p[7])),
 lambda d,p,t:bar(d,p[7],3))
register('lat-pulldown',seated(h=(85,91),s=(85,57),k=(111,92),a=(111,129),e=(94,36),w=(97,15)),
 seated(h=(85,91),s=(85,57),k=(111,92),a=(111,129),e=(97,79),w=(99,53)),
 lambda d,p,t:(machine(d,45,8),line(d,[(45,8),(100,8)],METAL,3),bench(d,65,103,94),pulley(d,(100,8),p[7])),
 lambda d,p,t:line(d,[add(p[7],(-16,0)),add(p[7],(16,0))],PAD,3))
register('machine-chest-press',seated(h=(78,91),s=(76,55),k=(104,92),a=(104,129),e=(65,75),w=(90,62)),
 seated(h=(78,91),s=(76,55),k=(104,92),a=(104,129),e=(99,63),w=(122,62)),
 lambda d,p,t:(machine(d,45),bench(d,58,98,95),line(d,[(63,55),(63,93)],PAD,7),line(d,[(48,37),(70,56),p[7]],METAL,3)),
 lambda d,p,t:line(d,[add(p[7],(0,-4)),add(p[7],(0,5))],PAD,3))
register('cable-face-pull',standing(h=(79,83),s=(79,48),k=(79,106),a=(79,129),k2=(71,106),a2=(71,129),e=(104,48),w=(127,44)),
 standing(h=(79,83),s=(79,48),k=(79,106),a=(79,129),k2=(71,106),a2=(71,129),e=(65,48),w=(91,37)),
 lambda d,p,t:(machine(d,151),pulley(d,(146,42),p[7])),
 lambda d,p,t:line(d,[add(p[7],(-3,-3)),p[7],add(p[7],(3,3))],PAD,2))
register('dumbbell-lateral-raise',pose((88,83),(88,49),(97,106),(97,129),(79,106),(79,129),(101,67),(104,85),(75,67),(72,85)),
 pose((88,83),(88,49),(97,106),(97,129),(79,106),(79,129),(111,52),(131,50),(65,52),(45,50)),
 front=lambda d,p,t:(bar(d,p[7],4),bar(d,p[9],4)))
register('forearm-plank',pose((89,104),(116,94),(62,114),(35,127),(60,117),(31,127),(117,127),(141,127)),
 pose((89,103),(116,93),(62,114),(35,127),(60,117),(31,127),(117,127),(141,127)),
 lambda d,p,t:mat(d))
register('reverse-crunch',pose((82,120),(48,121),(93,97),(116,97),(91,94),(112,94),(64,129),(83,129)),
 pose((74,110),(48,121),(59,89),(76,77),(55,86),(72,75),(64,129),(83,129)),
 lambda d,p,t:mat(d))
register('glute-bridge',pose((77,121),(48,125),(105,98),(129,129),(99,101),(123,129),(64,132),(82,132)),
 pose((77,101),(48,125),(105,98),(129,129),(99,101),(123,129),(64,132),(82,132)),
 lambda d,p,t:mat(d))
register('hip-flexor-stretch',pose((82,91),(83,57),(111,104),(111,129),(55,119),(35,129),(94,73),(106,93)),
 pose((93,95),(93,61),(119,104),(111,129),(61,122),(38,129),(103,77),(114,93)),
 lambda d,p,t:mat(d))
register('hamstring-stretch',pose((71,82),(72,48),(66,106),(65,129),(100,106),(126,126),(86,66),(98,84)),
 pose((71,82),(97,62),(66,106),(65,129),(100,106),(126,126),(110,78),(122,102)))
register('glute-stretch',pose((71,118),(72,83),(101,104),(124,129),(95,92),(78,99),(91,94),(100,100)),
 pose((71,118),(82,84),(101,104),(124,129),(95,92),(78,99),(99,95),(104,100)),
 lambda d,p,t:mat(d))
# On a treadmill the alternation is a walking cycle, not sliding the entire character.
for name,inc in [('incline-treadmill-walking',9)]:
    register(name,pose((87,83-inc*.4),(89,49-inc*.4),(105,105),(115,125-inc*.8),(70,106),(57,126-inc*.2),(75,68),(68,84),(99,67),(110,74)),
      pose((87,81-inc*.4),(89,47-inc*.4),(70,106),(57,126-inc*.2),(105,105),(115,125-inc*.8),(99,67),(110,74),(75,68),(68,84)),
      lambda d,p,t,inc=inc:treadmill(d,inc))

# Corrected cycles use joint angles instead of interpolating ankle positions.
def radial(origin, length, degrees):
    angle = math.radians(degrees)
    return add(origin, (length*math.cos(angle), length*math.sin(angle)))

def motion(name, frame):
    cycle = frame % 32
    t = (1-math.cos(math.tau*cycle/32))/2
    if name in ('leg-extension', 'seated-leg-curl'):
        angle = 90-86*t if name == 'leg-extension' else 6+100*t
        return seated(a=radial((108,91),35,angle),e=(89,73),w=(92,90))
    if name == 'dead-bug':
        def leg(reach):
            knee = radial((86,119),27,-90+75*reach)
            return knee, radial(knee,26,5*reach)
        def arm(reach):
            elbow = radial((53,119),19,-90-80*reach)
            return elbow, radial(elbow,19,-90-80*reach)
        near, far = (t,0) if frame < 32 else (0,t)
        return pose((86,119),(53,119),*leg(near),*leg(far),*arm(far),*arm(near))
    if name == 'shoulder-circles':
        angle = math.tau*cycle/32 * (1 if frame < 32 else -1)
        shoulder = (86+5*math.sin(angle),49+4*math.cos(angle))
        return standing(s=shoulder,e=add(shoulder,(1,18)),w=add(shoulder,(1,36)))
    if name == 'smith-machine-squat':
        # Solve the forward knee at the intersection of two fixed-length bones.
        hip = (91-15*t,79+23*t)
        foot = (99,129)
        dx,dy = unit(hip,foot)
        offset = math.sqrt(26**2-math.dist(hip,foot)**2/4)
        knee = add(mix(hip,foot,.5),(dy*offset,-dx*offset))
        shoulder = (92,hip[1]-math.sqrt(36**2-(92-hip[0])**2))
        return pose(hip,shoulder,knee,foot,add(knee,(-7,-1)),(92,128),
                    add(shoulder,(-9,15)),add(shoulder,(-4,2)))
    if name == 'seated-hip-abduction':
        spread = math.radians(14+50*t)
        x,y = 31*math.sin(spread),102+4*math.cos(spread)
        return pose((86,88),(86,51),(86+x,y),(88+x,129),(86-x,y),(84-x,129),
                    (98,70),(100,86),(74,70),(72,86))
    if name == 'cable-pallof-press':
        grip = (104+25*t,57)
        return pose((94,83),(94,49),(106,106),(107,129),(82,106),(81,129),
                    (97+15*t,71-15*t),grip,(89+20*t,68-15*t),add(grip,(-2,-2)))

def apparatus(d,name,p,front):
    if name in ('leg-extension','seated-leg-curl'):
        if not front:
            machine(d,42)
            bench(d,62,104,96)
            line(d,[(68,96),(68,52)],PAD,7)
            return
        knee,foot = p[2:4]
        x,y = unit(knee,foot)
        side = 1 if name == 'leg-extension' else -1
        roller = add(mix(knee,foot,.8),(8*y*side,-8*x*side))
        line(d,[knee,roller],METAL,3)
        ellipse(d,knee,3,3,PANTS_L)
        ellipse(d,roller,6,6,PAD)
        ellipse(d,roller,3,3,TEAL_L)
        if side < 0:
            rect(d,(87,78,105,84),PAD)
    elif name == 'seated-hip-abduction':
        if not front:
            machine(d,86)
            bench(d,66,106,93)
            return
        for knee,sign in [(p[2],1),(p[4],-1)]:
            x,y = add(knee,(sign*9,0))
            line(d,[(86,118),(x,y+6)],METAL,3)
            rect(d,(x-4,y-9,x+4,y+6),PAD)
            line(d,[(x,y-7),(x,y+4)],TEAL_L,2)
    elif name == 'smith-machine-squat':
        y = round(p[1][1])+2
        if not front:
            for x in [57,119]:
                rect(d,(x-3,14,x+3,132),METAL)
                line(d,[(x,15),(x,130)],PANTS_L,2)
                rect(d,(x-7,77,x+7,81),TEAL)
            line(d,[(57,15),(119,15)],PAD,4)
            line(d,[(39,134),(137,134)],PAD,4)
        else:
            line(d,[(41,y),(135,y)],O,5)
            line(d,[(41,y-1),(135,y-1)],PANTS_L,2)
            for x in [57,119]:
                rect(d,(x-4,y-6,x+4,y+6),TEAL_D)
            for x in [48,128]:
                rect(d,(x-4,y-11,x+4,y+11),PAD)
            ellipse(d,p[7],3,3,SKIN_L)
    elif name == 'dead-bug' and not front:
        mat(d)
    elif name == 'cable-pallof-press':
        if not front:
            machine(d,26)
            ellipse(d,(32,57),5,5,PAD)
        else:
            line(d,[(32,57),p[7]],O,2)
            ellipse(d,p[7],3,3,TEAL_L)
            # Overhead inset: cable pulls laterally while hands move forward.
            rect(d,(117,81,170,133),'#edf5ff',METAL)
            grip = (150,112-round(19*(p[7][0]-104)/25))
            ellipse(d,(124,120),3,3,PAD)
            line(d,[(124,120),grip],O,2)
            line(d,[(140,121),(160,121)],TEAL,6)
            ellipse(d,(150,121),5,5,HAIR)
            line(d,[(140,121),grip,(160,121)],SKIN,3)
            ellipse(d,grip,2,2,TEAL_D)



corrected = ['dead-bug', 'seated-leg-curl', 'leg-extension', 'smith-machine-squat', 'shoulder-circles', 'cable-pallof-press', 'seated-hip-abduction']
def render():
    for id in [*entries,*corrected]:
        frames=[]
        count = 64 if id in ('dead-bug','shoulder-circles') else 32 if id in corrected else 32
        for i in range(count):
            t=(1-math.cos(math.tau*i/count))/2
            if id in corrected:
                p=motion(id,i)
            else:
                p0,p1,back,front=entries[id]
                p=[mix(a,b,t) for a,b in zip(p0,p1)]
            if id.endswith('treadmill-walking'):
                slope = .12 if id.startswith('incline') else 0
                for joint,phase in [(2,0),(4,math.pi)]:
                    angle = math.tau*i/count + phase
                    x = 87+18*math.cos(angle)
                    y = 126-slope*(x-45)-9*max(0,-math.sin(angle))
                    p[joint+1] = (x,y)
                    p[joint] = ((87+x)/2+4+9*max(0,-math.sin(angle)),(p[0][1]+y)/2)
            im=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(im)
            if id in corrected:
                apparatus(d,id,p,False)
            else:
                back(d,p,t)
            im=im.resize((W*scale,H*scale),Image.Resampling.NEAREST)
            avatar(im,p,id)
            gear=Image.new('RGBA',(W,H))
            d=ImageDraw.Draw(gear)
            if id in corrected:
                apparatus(d,id,p,True)
            else:
                front(d,p,t)
            im.alpha_composite(gear.resize(im.size,Image.Resampling.NEAREST))
            im=im.resize((W*3,H*3),Image.Resampling.LANCZOS)
            # Reserve index 255 for transparent pixels for durable GIF export.
            alpha=im.getchannel('A')
            pal=im.convert('RGB').quantize(colors=255,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE)
            pal.paste(255,mask=alpha.point(lambda v:255 if v<115 else 0))
            pal.info['transparency']=255;frames.append(pal)
        frames[0].save(GIF/f'{id}.gif',save_all=True,append_images=frames[1:],loop=0,duration=50 if id.endswith("treadmill-walking") else 100,transparency=255,disposal=2,optimize=False)

    render_imports()
    for f in GIF.glob('*.gif'):
        Image.open(f).convert('RGBA').save(THUMB/f'{f.stem}.png')
    from squat import render_squat
    render_squat()
    print('Rendered',len(entries)+len(corrected)+1,'animations')

def render_imports():
    import subprocess
    for name,source_name in [('barbell-hip-thrust','hip'),('dumbbell-romanian-deadlift','rdl')]:
        frames, timings = [], []
        with Image.open(ROOT/f'scripts/{source_name}-source.gif') as source:
            for i in range(source.n_frames):
                source.seek(i)
                timings.append(source.info['duration'])
                im = source.convert('RGB')
                alpha = subprocess.check_output(['node',ROOT/'scripts/matte.mjs',str(im.width)],input=im.tobytes())
                mask = Image.frombytes('L',im.size,alpha)
                if source_name == 'hip':
                    bottom = max(y for y in range(130,325) if max(im.getpixel((171,y))) < 80)
                    y = 38+round((bottom-226)*.38)
                    d = ImageDraw.Draw(im)
                    for layer,metal,plate,padding,edge in [(d,PANTS_L,PAD,TEAL_D,O),(ImageDraw.Draw(mask),0,0,0,0)]:
                        layer.rectangle((160,y-3,338,y+3),metal,edge)
                        for x in [181,317]:
                            layer.rectangle((x-7,y-21,x+7,y+21),plate,edge)
                        layer.rounded_rectangle((220,y-9,278,y+9),4,fill=padding,outline=edge)
                    line(d,[(224,y-5),(274,y-5)],TEAL_L,2)
                pal=im.quantize(colors=255,dither=Image.Dither.NONE)
                pal.paste(255,mask=mask)
                pal.info["transparency"]=255
                frames.append(pal)
        frames[0].save(GIF/f'{name}.gif',save_all=True,append_images=frames[1:],loop=0,
                       duration=timings,disposal=2,transparency=255,optimize=False)
        frames[0].info['transparency']=255
        frames[0].convert('RGBA').save(THUMB/f'{name}.png')

if __name__ == '__main__':
    render()
