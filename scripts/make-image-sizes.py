"""Makes the w640/ and w1080/ copies used by src/lib/image-loader.ts. Run after adding photos: python scripts/make-image-sizes.py (needs: pip install pillow)."""
import glob,os; from PIL import Image; from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "media", "photos"))
for w in(640,1080): os.makedirs(f'w{w}',exist_ok=True)
def go(f):
    im=Image.open(f).convert('RGB')
    for w in(640,1080):
        q=im if im.width<=w else im.resize((w,round(im.height*w/im.width)),Image.LANCZOS); q.save(f'w{w}/{f}','WEBP',quality=80,method=5)
fs=[f for f in glob.glob('*.webp') if f!='hero-poster.webp']
with ThreadPoolExecutor(6) as ex: list(ex.map(go,fs))
for w in(640,1080): z=[os.path.getsize(x) for x in glob.glob(f'w{w}/*')]; print(w,len(z),'files avg',sum(z)//len(z)//1024,'KB max',max(z)//1024)
