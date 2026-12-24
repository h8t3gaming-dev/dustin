from dialog import baue
Z=[('m','','Neu-Anspach in Hessen. Ringsum nur Wald. Und was kauft die Stadt? Bäume.',None,.2),
('f','frau','Bitte was?',None,.3),
('m','','Fünf Stück. Für 100.000 Euro.','Fünf Stück. Für hunderttausend Euro.',.15),
('k','§','Zwanzigtausend pro Baum. Bitte nicht anlehnen.',None,.35),
('f','frau','Mich hat ein Eichhörnchen vergessen. Kostenlos.',None,.4),
('m','','Teuer waren vor allem die Gruben. Bis zu 61 Kubikmeter groß.','Teuer waren vor allem die Gruben. Bis zu einundsechzig Kubikmeter groß.',.15),
('k','§','Andere haben ein Loch. Ich habe eine Kellerwohnung.',None,.35),
('m','','80.000 Euro davon hat der Bund bezahlt.','Achtzigtausend Euro davon hat der Bund bezahlt.',.15),
('f','frau','Also alle.',None,.2),
('k','§','Danke, Bremen.',None,.4),
('m','','Der Grund: Schutz vor Hochwasser.',None,.15),
('k','§','Ich trinke, so schnell ich kann.',None,.35),
('m','','In der Zeitung schrieb ein Leser: Das ist doch ein Aprilscherz.',None,.15),
('k','§','Frechheit. Ich bin eine Wertanlage.',None,.7),
('k','§','Nein. Nicht hier. Das sind zwanzigtausend Euro!',None,.9),
('f','frau','Willkommen im Wald.',None,.4),
('m','','Lasst gerne ein Like und ein Follow da. Der Hund hat schon was dagelassen.',None,0)]
baue(Z,'w007',1.6,tm=.96)
