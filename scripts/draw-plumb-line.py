from io import BytesIO
from pathlib import Path
import re
import subprocess
from xml.etree import ElementTree as ET

from PIL import Image

root = Path(__file__).resolve().parents[1]
outputs = root / 'docs'
kit = outputs / 'leasetrigger-plumb-line'
kit.mkdir(exist_ok=True)
concept = outputs / 'leasetrigger-logo-concepts/01-the-plumb-line.png'
olive, brass, ivory, gold = '#303720', '#8D7337', '#F8F3E8', '#DFC386'

# Trace only the dark ink of the approved lettering. The paper texture and
# other logo specimens sit outside the crop and never enter the master.
crop = Image.open(concept).convert('L').crop((389, 247, 1416, 434))
mask = crop.point(lambda value: 0 if value < 130 else 255, mode='1')
pbm = BytesIO()
mask.save(pbm, 'PPM')
traced = subprocess.run(
    ['potrace', '-s', '-t', '5', '-a', '0.98', '-O', '0.3', '-o', '-', '-'],
    input=pbm.getvalue(), capture_output=True, check=True,
)
vector = ET.fromstring(traced.stdout).find('{http://www.w3.org/2000/svg}g')
word_paths = ''.join(
    '<path d="' + re.sub(r'\s+', ' ', path.attrib['d']).strip() + '"/>'
    for path in vector
)

def word(color):
    return f'<g transform="translate(389 247)" fill="{color}"><g transform="{vector.attrib["transform"]}">{word_paths}</g></g>'

# Reconstruct the painted instrument as clean Bézier paths, including the
# asymmetric cut and the detached survey line visible on the selected board.
instrument = (
    'M263 183H271V241H276C281 241 284 244 284 249V250'
    'C303 254 324 263 336 270C340 273 341 277 338 283'
    'L269 448H265L195 282C193 276 195 272 200 268'
    'C212 260 231 254 250 250V249C250 244 253 241 258 241H263Z '
    'M206 279H238L261 416Z'
)
datum = 'M146 376C163 415 191 446 226 461C263 477 304 479 341 465C314 481 268 486 228 473C183 458 152 422 146 376Z'

def mark(color):
    return f'<path fill="{color}" fill-rule="evenodd" d="{instrument}"/><path fill="{color}" d="{datum}"/>'

def svg(box, title, content):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{box}" role="img"><title>{title}</title>{content}</svg>\n'

# The 16 px drawing strengthens the tether and datum and opens the facet.
small_shape = ('M35 5H40V16C47 17 53 20 56 24L39 52H36L19 24'
               'C23 20 29 17 35 16ZM24 25H32L36 45Z')
small_datum = 'M8 35C16 49 26 54 39 56C47 57 54 55 59 53C51 61 37 62 26 58C16 54 10 45 8 35Z'

def compact(fill):
    return f'<path fill="{fill}" fill-rule="evenodd" d="{small_shape}"/><path fill="{fill}" d="{small_datum}"/>'

box = '140 177 1276 310'
assets = {
    'plumb-primary.svg': svg(box, 'LeaseTrigger', mark(brass) + word(olive)),
    'plumb-reverse.svg': svg(box, 'LeaseTrigger', mark(gold) + word(ivory)),
    'plumb-monochrome.svg': svg(box, 'LeaseTrigger', mark(olive) + word(olive)),
    'plumb-wordmark.svg': svg('389 247 1027 187', 'LeaseTrigger wordmark', word(olive)),
    'plumb-symbol.svg': svg('122 166 246 330', 'LeaseTrigger Plumb Line', mark(brass)),
    'plumb-symbol-reverse.svg': svg('122 166 246 330', 'LeaseTrigger Plumb Line', mark(gold)),
    'plumb-symbol-monochrome.svg': svg('122 166 246 330', 'LeaseTrigger Plumb Line', mark(olive)),
    'plumb-favicon-light.svg': svg('0 0 64 64', 'LeaseTrigger', compact(olive)),
    'plumb-favicon-dark.svg': svg('0 0 64 64', 'LeaseTrigger', compact(gold)),
    'plumb-favicon.svg': svg('0 0 64 64', 'LeaseTrigger', (
        f'<style>@media(prefers-color-scheme:dark){{path{{fill:{gold}}}}}</style>{compact(olive)}')),
}
for name, source in assets.items():
    (kit / name).write_text(source)
