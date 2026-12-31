import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    g=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']).new_page(viewport={'width':1080,'height':1920});g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print(m.text) if m.type=='error' else 0);g.goto(f'http://localhost:8125/{sys.argv[1]}/k.html')
    try:
        g.wait_for_function('window.ok',timeout=40000);print(g.evaluate('SS.map(x=>x[0].toFixed(1)+x[1]).join(" ")'))
        for t in g.evaluate('SS.map(x=>x[0]+.1)'):g.evaluate(f'R({t})')
    except Exception as e:print(str(e)[:300])
