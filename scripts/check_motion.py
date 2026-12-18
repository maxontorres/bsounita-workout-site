"""Regression checks for the sprite paths and synchronized bar inset."""
from math import dist, isclose
from PIL import Image, ImageSequence
from generate_gifs import GIF, motion

for i in range(32):
    for name in ['leg-extension', 'seated-leg-curl']:
        p = motion(name, i)
        assert p[2] == (108,91) and isclose(dist(p[2],p[3]),35)
    squat = motion('smith-machine-squat', i)
    assert squat[1][0] == 92 and squat[1][1]+2 < 77
    assert squat[3] == (99,129)
    assert isclose(dist(squat[0],squat[2]),26)
    assert isclose(dist(squat[2],squat[3]),26)
    press = motion('cable-pallof-press', i)
    assert press[:6] == motion('cable-pallof-press',0)[:6]
    assert press[7][1] == 57
    hip = motion('seated-hip-abduction', i)
    assert hip[2][0]+hip[4][0] == 172 and hip[3][1] == hip[5][1] == 129
    roll = motion('shoulder-circles',i)[1]
    assert dist(roll,motion('shoulder-circles',64-i)[1]) < 1e-6
    assert isclose(((roll[0]-86)/5)**2+((roll[1]-49)/4)**2,1)

assert motion('leg-extension',16)[3][0] > 140
assert motion('seated-leg-curl',16)[3][0] < 108
assert motion('cable-pallof-press',16)[7][0] == 129
assert motion('seated-hip-abduction',16)[2][0] > 110
for i,leg,arm in [(16,3,9),(48,5,7)]:
    p = motion('dead-bug',i)
    assert p[leg][0] > 135 and p[arm][0] < 20
    assert p[8-leg][0] < 120 and p[16-arm][1] < 90

with Image.open(GIF/'barbell-hip-thrust.gif') as gif:
    for frame in ImageSequence.Iterator(gif):
        rgb = Image.new("RGB", frame.size, "white")
        rgba = frame.convert("RGBA")
        rgb.paste(rgba,mask=rgba.getchannel("A"))
        bottom = max(y for y in range(130,325) if max(rgb.getpixel((171,y))) < 80)
        plate = max(y for y in range(10,101) if max(rgb.getpixel((181,y))) < 90)
        assert abs(plate-59-(bottom-226)*.38) < 2
print('Eight animation path checks passed')
