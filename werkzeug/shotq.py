# python3 shot.py ORDNER t 1 5 9   -> ORDNER/f*.jpg + bogen.jpg (Übersicht) | python3 shot.py ORDNER r VON BIS datei.mp4   (Server auf 8125 im Hauptordner)
import sys,subprocess
from playwright.sync_api import sync_playwright
O=sys.argv[1];QU=O.endswith('?q');O=O.replace('?q','')
with sync_playwright() as p:
    g=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']).new_page(viewport={'width':1920,'height':1080} if QU else {'width':1080,'height':1920});g.on('pageerror',lambda e:print(e));g.on('console',lambda m:print(m.text) if m.type=='error' else 0);g.goto(f'http://localhost:8125/{O}/k.html'+('?q' if QU else ''));g.evaluate('document.fonts.ready');g.wait_for_function('window.ok',timeout=60000)
    if sys.argv[2]=='t':
        fs=[]
        for t in map(float,sys.argv[3:]):g.evaluate(f'R({t})');f=f'{O}/f{t:05.1f}.jpg';g.screenshot(path=f,type='jpeg',quality=85);fs.append(f)
        n=min(6,len(fs));subprocess.run(['montage',*fs,'-tile',f'{n}x','-geometry','480x+4+4' if QU else '330x+4+4',f'{O}/bogen.jpg'])
    else:
        a,b,o=int(sys.argv[3]),int(sys.argv[4]),O+'/'+sys.argv[5]
        f=subprocess.Popen(f'ffmpeg -y -loglevel error -f image2pipe -c:v mjpeg -framerate 30 -i - -vf format=yuv420p -c:v libx264 -crf 19 -preset veryfast {o}',shell=True,stdin=subprocess.PIPE)
        for i in range(a,b):g.evaluate(f'R({i/30})');f.stdin.write(g.screenshot(type='jpeg',quality=92))
        f.stdin.close();f.wait()
