from pathlib import Path
from PIL import Image, ImageSequence

gifs = sorted(Path('assets/gifs').glob('*.gif'))
assert len(gifs) == 26
with Image.open('assets/thumbs/treadmill-walking.png') as still:
    assert still.format == 'PNG' and still.n_frames == 1
    still.load()
    assert still.convert("RGBA").getpixel((0,0))[3] == 0
for path in gifs:
    with Image.open(path) as image:
        assert image.format == 'GIF' and image.n_frames > 1, path
        assert image.info.get('loop') == 0, path
        poses = set()
        for frame in ImageSequence.Iterator(image):
            assert frame.convert("RGBA").getpixel((0,0))[3] == 0, path
            assert frame.info.get('duration', 0) > 0, path
            poses.add(hash(frame.convert('RGBA').tobytes()))
        assert len(poses) > 1, path
    with Image.open(Path('assets/thumbs') / (path.stem + '.png')) as thumb:
        thumb.load()
        assert thumb.convert("RGBA").getpixel((0,0))[3] == 0, path
print('Decoded one static illustration and 26 looping animations with distinct frames and all thumbnails')
