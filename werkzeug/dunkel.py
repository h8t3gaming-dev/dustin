import sys
from fam import baue
L='Lasst gerne ein Like und ein Follow da.'
C={'e052':[('m','Dieser Mann ist tot. Hat ein Gericht entschieden.',None,.15),('j','Hallo?',None,.3),('d','Also ich hab den nicht.',None,.25),
('m','Er war über 20 Jahre in der Türkei. 2018 kommt er zurück nach Rumänien.','Er war über zwanzig Jahre in der Türkei. Zweitausendachtzehn kommt er zurück nach Rumänien.',.12),
('m','Seine Frau hat ihn für tot erklären lassen.',None,.12),('f','Der sah schon immer so aus.',None,.25),
('m','Also geht er vor Gericht. Und sagt: Ich lebe!',None,.15),('m','Das Gericht sagt: Pech. Einspruch zu spät.',None,.15),
('m','Er bleibt tot. Endgültig.',None,.3),('j','Dann muss ich keine Steuern mehr zahlen?',None,.15),('d','Doch.',None,.45),('m',L,None,0)],
'e053':[('m','Wie wird man einen toten Wal los? Mit Dynamit!',None,.15),('m','Oregon, 1970. Er wiegt acht Tonnen und stinkt seit drei Tagen.','Oregon, neunzehnhundertsiebzig. Er wiegt acht Tonnen und stinkt seit drei Tagen.',.12),
('m','Die Straßenbehörde nimmt eine halbe Tonne Sprengstoff.',None,.15),('d','Leute. Ich bin schon tot.',None,.2),
('m','Der Plan: Kleine Stücke. Und die Möwen essen den Rest.',None,.12),('m','Rund 75 Leute gucken zu.','Rund fünfundsiebzig Leute gucken zu.',.12),('j','Drei! Zwei! Eins!',None,1.0),
('m','Es regnet Wal.',None,.5),('m','Ein Stück zerquetscht ein Auto. 400 Meter weiter!','Ein Stück zerquetscht ein Auto. Vierhundert Meter weiter!',.2),('m','Und der Wal? Liegt zum größten Teil immer noch da.',None,.25),('d','Und jetzt? Grillen?',None,.4),('m',L,None,0)],
'e054':[('j','Kinder, ich sterbe. Ich muss euch noch was sagen.',None,.15),('m','Was denn, Opa?',None,.15),('j','Das ganze Geld liegt unter dem ...','Das ganze Geld liegt unter dem',1.1),('m','UNTER DEM WAS?!','Unter dem was?',.15),
('d','So. Feierabend, Opa.',None,.2),('m','Moment! Ich brauch den noch!',None,.12),('d','Geht nicht. Ich hab noch drei Termine.',None,.15),('m','Du kriegst die Hälfte.',None,.5),('d','Opa. Aufstehen.',None,.3),
('j','... unter dem Apfelbaum!','Unter dem Apfelbaum!',.15),('d','Danke. Weiterschlafen.',None,.45),('o','Da ist nix mehr. Ich war auf Mallorca.','Da ist nix mehr. Ich war auf Majorka.',.5),('m',L,None,.2),('d','Bis bald.',None,0)]}
for n in (sys.argv[1:] or C):baue(C[n],n,.9)
