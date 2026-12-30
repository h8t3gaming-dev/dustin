import subprocess,sys
from al import K
def bau(o,js,ton,still='[]',bpm=112,ak=1):
    AK=['[[45,52,57,60],[41,48,53,57],[43,50,55,59],[40,47,52,56]]','[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]]','[[38,45,50,53],[43,50,55,58],[41,48,53,57],[40,47,52,55]]'][ak]
    open(o+'/k.js','w').write(K+js)
    open(o+'/mix.py','w').write(f"import sys;sys.path.insert(0,'.')\nfrom filmton import *\nton('{o}',{ton!r},{still},{bpm},{AK})\n")
    r=subprocess.run(['python3',o+'/mix.py'],capture_output=True,text=True)
    if r.returncode:print(o,r.stderr[-400:])
    print(subprocess.run(['python3','err.py',o],capture_output=True,text=True).stdout[-500:].strip())
