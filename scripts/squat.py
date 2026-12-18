"""Animate the six drawn poses with the heels aligned to a common baseline."""
from PIL import Image
from pathlib import Path

root = Path(__file__).resolve().parents[1]

def render_squat():
    atlas = Image.open(root/'scripts/squat-poses.png')
    frames = []
    for i,(heel,sole) in enumerate([(213,486),(195,485),(182,485),(213,469),(196,469),(182,469)]):
        x,y = i%3*512,i//3*512
        frame = Image.new('RGBA',(400,512))
        frame.alpha_composite(atlas.crop((x,y,x+512,y+512)),(128-heel,491-sole))
        palette = frame.convert('RGB').quantize(colors=255,dither=Image.Dither.NONE)
        palette.paste(255,mask=frame.getchannel('A').point(lambda a:255 if a<128 else 0))
        palette.info['transparency']=255
        frames.append(palette)
    frames[4].copy().convert('RGBA').save(root/'assets/thumbs/bodyweight-squat.png')
    frames[0].save(root/'assets/gifs/bodyweight-squat.gif',save_all=True,
        append_images=frames[1:]+frames[-2:0:-1],loop=0,disposal=2,transparency=255,
        duration=[520,180,170,170,190,440,180,160,160,180],optimize=False)

if __name__ == '__main__':
    render_squat()
