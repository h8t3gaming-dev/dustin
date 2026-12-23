from dialog import baue
i=lambda t:t.replace('Apple','Äppel')
Z=[('f','frau','Hilfe! Ich bin ins Klo gefallen!',None,.2),
('k','§','Und warum liegst du jetzt in mir?',None,.25),
('f','frau','Im Internet steht, dass Reis nasse Handys rettet.',None,.2),
('k','§','Ich bin eine Beilage. Kein Arzt.',None,.4),
('m','','Der Reis hat recht. Apple schreibt selbst: Nicht in Reis legen. Kleine Körnchen können das Handy beschädigen.',None,.2),
('k','§','Und mich will danach auch keiner mehr essen.',None,.35),
('f','frau','Und wenn man mich heiß föhnt?',None,.15),
('m','','Auch nicht. Keine Hitze, und keine Wattestäbchen in den Anschluss.',None,.2),
('f','frau','Was denn dann?',None,.15),
('m','','Kabel raus. Dann mit dem Anschluss nach unten sanft gegen die Hand klopfen.',None,.4),
('f','frau','Ihh. Da kam was raus.',None,.15),
('k','§','Ich will es gar nicht wissen.',None,.35),
('m','','Danach trocken und luftig hinlegen. Frühestens nach dreißig Minuten wieder laden. Kommt die Warnung nochmal, bis zu einen Tag warten.',None,.2),
('f','frau','Einen ganzen Tag ohne mich? Was soll er denn da machen?',None,.2),
('k','§','Was kochen.',None,.3),
('f','frau','Vielleicht Reis?',None,.35),
('k','§','Nicht mich. Du warst im Klo.',None,.5),
('m','','Lasst gerne ein Like und ein Follow da. Und lasst das Handy vom Klo weg.',None,0)]
baue([(s,v,u,i(a or u),q) for s,v,u,a,q in Z],'t104',1.5,tm=.96)
