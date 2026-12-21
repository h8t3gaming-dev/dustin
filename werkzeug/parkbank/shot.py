import sys,subprocess,json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    g=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']).new_page(viewport={'width':1080,'height':1920});g.on('pageerror',lambda e:print(e));g.goto('http://localhost:8124/k.html');g.evaluate('document.fonts.ready');g.wait_for_function('window.ok')
    if sys.argv[1]=='t':
        for t in map(float,sys.argv[2:]):g.evaluate(f'R({t})');g.screenshot(path=f'f{t:05.1f}.jpg',type='jpeg',quality=85)
    else:
        a,b,o=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        f=subprocess.Popen(f'ffmpeg -y -loglevel error -f image2pipe -c:v mjpeg -framerate 30 -i - -vf format=yuv420p -c:v libx264 -crf 18 -preset veryfast tmp_{o} && mv tmp_{o} {o}',shell=True,stdin=subprocess.PIPE)
        for i in range(a,b):g.evaluate(f'R({i/30})');f.stdin.write(g.screenshot(type='jpeg',quality=92))
        f.stdin.close();f.wait()
