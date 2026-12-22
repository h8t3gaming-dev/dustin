from stimmen import bau
m=lambda t,g,a=None:('m',t,a,g)
i=lambda t:t.replace('iPhone','Eifohn').replace('Handy','Händi')
Z=[('Du stehst nachts vor der Haustür. Es regnet, du hast beide Hände voll, und das Schlüsselloch ist natürlich stockdunkel.',.1),
('Jetzt müsstest du dein iPhone entsperren, wischen und die Taschenlampe suchen.',.1),
('Oder du klopfst ihm einfach zweimal auf den Rücken.',.35),
('Licht an.',.15),
('Dein iPhone hat nämlich eine geheime Taste, und du hast sie wahrscheinlich noch nie benutzt.',.25),
('Eine echte Taste steckt da gar nicht drin. Ein Bewegungssensor merkt einfach, dass du klopfst.',.1),
('Das geht ab dem iPhone 8, und es kennt sogar zwei Klopfzeichen: zweimal und dreimal.',.12),
('So schaltest du es ein: Einstellungen, Bedienungshilfen, Tippen. Dann ganz nach unten, auf: Auf Rückseite tippen.',.12),
('Jetzt verteilst du Aufgaben. Zweimal klopfen: Taschenlampe. Dreimal klopfen: Bildschirmfoto.',.1),
('Oder stumm schalten, wenn dein Handy mitten im Meeting anfängt zu singen.',.15),
('Kleine Warnung: Manchmal reicht es schon, das Handy zu fest auf den Tisch zu legen.',.12),
('Also leg nichts Peinliches auf zweimal. Dreimal ist sicherer.',.12),
('Es passiert gar nichts? Dann ist vielleicht deine Hülle zu dick und schluckt das Klopfen.',.12),
('Kein iPhone? Neuere Google Pixel können das auch. Da heißt es Schnelltippen.',.12),
('Also, klopf ruhig mal an. Keine Sorge, es macht keiner auf.',.15),
('Folge mir. Zweimal klopfen reicht dafür leider nicht.',0)]
bau([m(t,g,i(t).replace('iPhone 8','Eifohn acht').replace('Google Pixel','Guhgel Pixel').replace('Meeting','Mieting')) for t,g in Z],'t001',1.9,tempo_m=.98)
