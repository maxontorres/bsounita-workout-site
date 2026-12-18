from pathlib import Path
from PIL import Image, ImageSequence

gifs = sorted(Path('assets/gifs').glob('*.gif'))
assert len(gifs) == 27
for path in gifs:
    with Image.open(path) as image:
        assert image.format == 'GIF' and image.n_frames > 1, path
        assert image.info.get('loop') == 0, path
        poses = set()
        for frame in ImageSequence.Iterator(image):
            assert frame.info.get('duration', 0) > 0, path
            poses.add(hash(frame.convert('RGBA').tobytes()))
        assert len(poses) > 1, path
    with Image.open(Path('assets/thumbs') / (path.stem + '.png')) as thumb:
        thumb.load()
print('Decoded 27 looping animations with distinct frames and all thumbnails')
