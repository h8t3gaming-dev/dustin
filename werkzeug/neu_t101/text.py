from stimmen import bau
i=lambda t:t.replace('iPhone','Eifohn').replace('Handy','Händi').replace('App','Äpp').replace('Android','Android')
Z=[('Du zeigst ein Foto. Eins. Und er wischt weiter.',.1),
('Erst kommt die Katze. Dann dein Ausschlag. Dann dein Chef. Mit Hörnern. Selbst gemalt.',.15),
('Er sagt nichts. Er guckt nur. Für immer.',.3),
('Dabei kann dein Handy das stoppen. Eingebaut, kostenlos.',.1),
('Beim iPhone heißt das: Geführter Zugriff. Klingt wie eine Festnahme. Ist auch eine.',.2),
('Einstellungen, Bedienungshilfen, Geführter Zugriff. Einschalten und einen Code festlegen.',.1),
('Jetzt öffnest du das Foto und drückst ganz schnell dreimal auf die Seitentaste.',.1),
('In den Optionen schaltest du noch die Berührung aus. Und dann: Starten.',.12),
('Ab jetzt kann er wischen, bis der Finger qualmt. Es passiert nichts.',.12),
('Dein Handy ist jetzt ein Bilderrahmen. Für tausend Euro.',.2),
('Raus kommst du mit dreimal drücken und deinem Geheimcode. Vergiss den nicht. Sonst bleibt es ein Bilderrahmen.',.15),
('Und bei Android? Da heißt es App anheften oder Bildschirmfixierung. Such danach einfach in den Einstellungen.',.1),
('Einschalten, Foto öffnen, zu den letzten Apps, oben auf das Symbol tippen und anheften.',.1),
('Wischen geht da leider noch. Aber er kommt nicht mehr aus der Galerie raus.',.12),
('Deine Nachrichten sind also sicher. Dein Ausschlag nicht.',.25),
('Und schalte es danach wieder aus. Solange es läuft, holt dein iPhone auch im Notfall keine Hilfe.',.15),
('Lasst gerne ein Like da und ein Follow. Und dann bitte nicht weiterwischen.',0)]
bau([('m',t,i(t).replace('ein Like da und ein Follow','ein Leik da, und ein Follo').replace('Äpps','Äpps'),g) for t,g in Z],'t101',1.6,tempo_m=.97)
