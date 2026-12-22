# python3 proben.py ORDNER [Anteil]  -> Zeitpunkte je ein Bild pro Schnitt, für shot.py t
import json,sys
O=sys.argv[1];q=float(sys.argv[2]) if len(sys.argv)>2 else .6
D=json.load(open(O+'/t.json'));A=[x['a'] for x in D];E=[x['b'] for x in D];at=lambda i,q:A[i]+q*(E[i]-A[i])
k=open(O+'/k.js').read();a=k.index('const S=')+8;S=eval(k[a:k.index(';\n',a)]);z=[s[0] for s in S]+[E[-1]+1.4]
print(*[round(a+(b-a)*q,2) for a,b in zip(z,z[1:])])
