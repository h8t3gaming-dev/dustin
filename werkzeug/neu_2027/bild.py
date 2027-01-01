import subprocess,sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    g=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']).new_page(viewport={'width':1920,'height':1080});g.on('pageerror',lambda e:print('FEHLER',e));g.on('console',lambda m:print(m.text) if m.type=='error' else 0);g.goto('http://localhost:8125/neu27/k.html?q');g.wait_for_function('window.ok',timeout=60000)
    S=g.evaluate('SS.map(x=>[x[0],x[1][1]])');print(len(S));T=[]
    for i,(a,n) in enumerate(S):
        b=S[i+1][0] if i+1<len(S) else a+1.2
        if len(sys.argv)>1 and str(i) not in sys.argv[1].split(','):continue
        t=a+.68*(b-a);g.evaluate(f'R({t})');f=f'neu27/f{i:02d}.jpg';g.screenshot(path=f,type='jpeg',quality=80);T.append(f)
    subprocess.run(['montage',*T,'-tile','5x','-geometry','400x+3+3','neu27/bogen.jpg'])
