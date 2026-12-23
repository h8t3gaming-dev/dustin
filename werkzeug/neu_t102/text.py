from stimmen import bau
Z=[('Es klingelt. Keiner sagt Hallo. Alle fragen nach dem WLAN.',.15),
('Dein Passwort klebt unten am Router. Zwanzig Zeichen. Erfunden von jemandem, der Menschen hasst.',.15),
('Du liest vor: großes X, kleines L. Und Opa fragt: L wie Elefant?',.3),
('Nach vierzig Minuten gibt Opa auf. Jetzt will er sich unterhalten.',.3),
('Dabei schafft dein Handy das in fünf Sekunden. Ganz ohne Elefant.',.12),
('Beim iPhone öffnest du die Passwörter-App. Tippe auf WLAN, und danach auf dein Netz.',.1),
('Und jetzt auf: Netzwerk-QR-Code anzeigen. Das geht ab iOS 18.',.12),
('Opa hält einfach seine Kamera drauf, tippt auf den Hinweis und ist drin. Opa ist jetzt Hacker.',.2),
('Bei Android: Einstellungen, Netzwerk und Internet, dann Internet. Aufs Zahnrad neben deinem WLAN, und dann auf Teilen.',.1),
('Bei Samsung: Einstellungen, Verbindungen, WLAN. Wieder das Zahnrad, und dann QR-Code.',.15),
('Den QR-Code kannst du sogar ausdrucken und in die Küche hängen. Dann muss überhaupt keiner mehr mit dir reden.',.2),
('Aber Vorsicht: In dem QR-Code steckt dein Passwort. Also nicht ans Fenster kleben und niemals posten.',.15),
('Noch besser ist ein Gäste-WLAN. Das schaltest du im Router ein. Dann kommt Opa ins Internet, aber nicht an deine Geräte.',.15),
('Und wenn der Besuch einfach nicht geht? Gäste-WLAN aus.',.35),
('In zwei Minuten sitzen alle im Auto.',.3),
('Lasst gerne ein Like da und ein Follow. Das schreibt man mit F, wie Vogel.',0)]
def a(t):
    for x,y in(('iPhone','Eifohn'),('QR-Code','Kuh Err Kohd'),('iOS 18','Ih Oh Ess achtzehn'),('-App','-Äpp'),('ein Like da und ein Follow','ein Leik da, und ein Follo'),('großes X','großes Ix'),('kleines L','kleines Ell'),('L wie','Ell wie'),('mit F, wie','mit Eff, wie')):t=t.replace(x,y)
    t=t.replace('Gäste-WLAN','Gäste WLAN')
    return t
bau([('m',t,a(t),g) for t,g in Z],'t102',1.5,tempo_m=.96)
