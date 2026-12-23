from dialog import baue
N=lambda u,g=.15,a=None:('m','§',u,a,g)
R=lambda u,g=.15,a=None:('k','%',u,a,g)
baue([N('Feuer?! Brennt es?!',.2,'Feuer? Brennt es hier?'),
R('Nein.',.25,'Nein, nein.'),
N('Und was soll dann das Gepiepe?',.15,'Und was soll dann das Gepiehpe?'),
R('Meine Batterie ist fast leer.',.2),
N('Es ist drei Uhr nachts!',.15),
R('Am Tag hört mir ja keiner zu.',.35),
N('Gestern hat die Pizza gebrannt. Da hast du nichts gesagt!',.2),
R('Ich dachte, du kochst immer so.',.6),
N('So. Neue Batterie. Zufrieden?',.2),
R('Moment. Ich teste mal kurz.',1.5),
R('Geht.',.6,'Ja, geht.'),
N('Endlich Ruhe.',1.1),
N('Was ist denn jetzt noch?',.2),
R('Also, ich war das nicht.',.25),
N('Und wer war das dann?',.2),
R('Einer von uns fünf.',.35),
N('Welcher?',.2,'Ja, und welcher?'),
R('Du darfst raten.',1.4),
('m','','Lasst gerne ein Like da und ein Follow. Sonst piepen wir morgen auch bei euch.','Lasst gerne ein Leik da, und ein Follo. Sonst piepen wir morgen auch bei euch.',0)],'e005',1.5,tm=1.05,tf=1.04)
