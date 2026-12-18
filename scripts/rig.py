"""Render the avatar atlas as articulated, depth-sorted sprites."""
from PIL import Image, ImageEnhance
from pathlib import Path
import math

atlas = Image.open(Path(__file__).with_name('avatar-rig.png')).convert('RGBA')

scale = 4
# Atlas rectangle, pivot and pixel distance between joints.
parts = [
 ((46,0,399,417),(261,245),265),
 ((505,0,755,405),(610,78),290),
 ((870,105,1220,365),(980,185),320),
 ((130,432,300,801),(215,511),267),
 ((550,442,706,813),(610,451),288),
 ((87,839,318,1248),(207,925),295),
 ((533,842,707,1243),(623,858),344)]
sprites = []
for bounds,(x,y),length in parts:
    tile = atlas.crop(bounds)
    if len(sprites)==5:
        from PIL import ImageDraw, ImageChops
        mask=Image.new('L',tile.size)
        ImageDraw.Draw(mask).rounded_rectangle((0,0,tile.width,tile.height+100),95,fill=255)
        tile.putalpha(ImageChops.multiply(tile.getchannel('A'),mask))
    sprites.append((tile, ImageEnhance.Brightness(tile).enhance(.73), x-bounds[0],y-bounds[1],length))

def avatar(canvas, pose, name):
    roll = name == 'shoulder-circles'
    hip,s,k,a,k2,a2,e,w,e2,w2 = pose
    neck = (86,49) if roll else s
    def angle(u,v):
        return math.atan2(v[0]-u[0],v[1]-u[1])
    def draw(i,u,v,width,far=False,rotation=None):
        tile,shade,x,y,length = sprites[i]
        theta = angle(u,v) if rotation is None else rotation
        sx = width*scale/length
        sy = math.dist(u,v)*scale/length if rotation is None else sx
        co,si = math.cos(theta),math.sin(theta)
        radius = round(max(sx*tile.width,sy*tile.height)*1.25)
        transform = (co/sx,-si/sx,x-radius*(co-si)/sx,
                     si/sy,co/sy,y-radius*(si+co)/sy)
        layer = (shade if far else tile).transform((2*radius,2*radius),Image.Transform.AFFINE,
                transform,Image.Resampling.BILINEAR)
        if i == 0 and name == 'cable-glute-kickback':
            layer = layer.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
        canvas.alpha_composite(layer,(round(u[0]*scale)-radius,round(u[1]*scale)-radius))
    def leg(k,a,far):
        draw(2,a,None,16,far,0 if a[1]>=124 else angle(k,a))
        draw(6,k,a,26,far)
        draw(5,hip,k,27,far)
    def arm(e,w,far):
        draw(4,e,w,19,far)
        draw(3,s,e,20,far)
    leg(k2,a2,True)
    arm(e2,w2,True)
    tilt = angle(neck,hip)
    # Keep the neck neutral on the mat.
    head = 1.35 if tilt > 1.35 else max(-1.15,tilt*.78)
    anchor = (neck[0]-5*math.sin(tilt),neck[1]-5*math.cos(tilt))
    draw(0,anchor,None,22,rotation=0 if name == "cable-glute-kickback" else head)
    draw(1,neck,hip,29)
    leg(k,a,False)
    arm(e,w,False)
