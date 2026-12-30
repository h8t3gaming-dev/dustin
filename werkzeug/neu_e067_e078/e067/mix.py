import sys;sys.path.insert(0,'.')
from filmton import *
def schweiss(d=2.4):
    t=T(d);return rausch(d,2500,11000)*(.5+.5*np.sign(np.sin(2*np.pi*50*t)))*(.6+.4*np.sin(2*np.pi*3.1*t))*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.3)
P['schweiss']=(schweiss,.16)
ton('e067',{'zelt':'grille@.2','fuenf':'hell','tuer':'ding klopf@.5','sturm':'glas knall lauf@.1 lauf@.7','omi':'wusch lauf bumm@.3 bumm@.6','huefte':'bumm','regal':'lauf lauf@.6 wusch@.3 wusch@.8','leer':'falsch tief','suche':'leicht','ja':'metall plopp','wollt':'bumm','boot':'plopp hell@.2','kasse':'kasse kasse@.5 kasse@.9','boeller':'leicht','vertrau':'metall','funken':'knall schweiss@.05 hell@.3','neues':'hell','okay':'ding'},['leer','vertrau'],126,[[45,52,57,60],[43,50,55,59],[41,48,53,57],[40,47,52,56]])
