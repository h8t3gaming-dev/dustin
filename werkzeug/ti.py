# python3 ti.py ORDNER szene,szene -> Standbilder nur dieser Szenen
import json,subprocess,sys
o=sys.argv[1];D=json.load(open(o+'/t.json'));A=[x['a'] for x in D];E=[x['b'] for x in D];at=lambda i,q:A[i]+q*(E[i]-A[i])
k=open(o+'/k.js').read();a=k.index('const S=')+8;S=eval(k[a:k.index(';\n',a)])
t=[round(q+.72*((S[i+1][0] if i+1<len(S) else E[-1]+1.2)-q),2) for i,(q,n) in enumerate(S) if n in sys.argv[2].split(',')]
print(subprocess.run(['python3','shot.py',o,'t']+[str(x) for x in t],capture_output=True,text=True).stderr[-500:])
