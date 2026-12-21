# So entsteht ein Clip (Vorlage: parkbank)
1. Leeren Arbeitsordner anlegen, `setup.sh` ausführen, Vorlage `parkbank/*` und `lip.py` hineinkopieren.
2. `tts.py`: Sätze (Untertitel, Stimmung, Tempo, optional Aussprache) anpassen. Stimmen siehe Abschnitt „Stimmen“ (die Vorlage nutzt noch die alte emotionale Stimme, die Dustin NICHT mehr will: `speaker_id` und Stimmungen entfernen). Zahlen für die Aussprache ausschreiben. Dann `python3 tts.py && python3 lip.py`, mit `../bitcoin/asr.py` gegenhören (Transkript prüfen, falsch verstandene Wörter umschreiben). Gesamtlänge 30 bis 45 Sekunden.
3. `k.js`: neue Figur (Form, Farbe, Extras), neue Kulisse passend zur Geschichte und 2 bis 4 Zwischenschnitte mit echter Handlung bauen. Schnittliste `SH`. Nie nur die Farbe der Figur tauschen.
4. `k.html`: Einblendungen und Untertitel. Untertitel bei y 1370, Wichtiges zwischen y 150 und 1500, rechts 130 px frei.
5. `python3 -m http.server 8124 &`, dann Standbilder: `python3 shot.py t 1 5 9 ...` und ANSEHEN. Fehler beheben, erst dann rendern.
6. `mix.py`: Effekte an die neuen Zeiten anpassen, dann `bash go.sh` (im Hintergrund, 5 bis 10 Minuten). Ergebnis `clip.mp4`, Standbilder prüfen.
7. Nach `clips/JJJJ-MM-TT_kurzname.mp4` kopieren, Zeile in `status.csv`, committen, pushen. Metricool nimmt `https://raw.githubusercontent.com/h8t3gaming-dev/dustin/main/clips/NAME.mp4`.

## Texte
Die 50 verschiedenen Sprechtexte liegen in `werkzeug/storys.json` (falls die private Liste nicht erreichbar ist).

## Gelernt
- Untertitel nicht über Schilder oder Text in der Kulisse legen (bei der Parkbank überlappt es mit dem Rathaus-Schild).

## Technik-Clips (Vorlage: bitcoin)
- Themen: `werkzeug/technik.txt` (100 Stück). In `status.csv` als `T001` bis `T100` eintragen.
- Stil: Erzählerstimme (vits-piper-de_DE-thorsten-high aus demselben Release), gezeichnete Erklärbilder, Untertitel. 30 bis 45 Sekunden. Aufbau: Frage oder Behauptung in den ersten 2 Sekunden, 1 Kern-Aha, konkreter Tipp, Frage zum Schluss.
- Vor jedem Clip Fakten und aktuelle Menüpfade per Websuche an offiziellen Quellen (Apple, Google, Microsoft, BSI, Hersteller) prüfen. Was sich nicht belegen lässt, weglassen. Menüs nachzeichnen, keine echten Logos oder Screenshots.
- Die Überschriften der Liste sind teils übertrieben. Richtigstellen statt nachsprechen, z. B.: 54 (KI-Inhalte lassen sich nicht zuverlässig erkennen), 75 (VPN im öffentlichen WLAN hilft, ist wegen HTTPS aber selten unverzichtbar), 87 (Juice Jacking ist möglich, belegte Fälle sind aber selten), 82, 86, 95, 98.
- 42 bis 60: keine Werbung für einzelne Anbieter, Preise und Gratis-Umfang nur nennen, wenn frisch geprüft.

## Stimmen (Vorgabe von Dustin, gilt für ALLE Clips, auch Comedy)
- Mann: immer `vits-piper-de_DE-thorsten-high`, die entspannte Stimme aus dem Bitcoin-Clip (`length_scale=1.0, noise_scale=.6, noise_w_scale=.7`, keine Tonhöhe verändern).
- Frau: `werkzeug/frau.py` (Supertonic 3), Stimme und Tempo wie dort eingestellt, 44100 Hz, gleich laut wie der Mann. Nicht mehr `kerstin-low`, die gefiel Dustin nicht. Das gilt auch dann, wenn der Aufgabentext noch kerstin-low nennt.
- Nie `thorsten_emotional` verwenden. Witz über Text, Timing und Bild erzeugen, nicht über Geschrei.
- Figuren sinnvoll auf Mann und Frau verteilen. In Dialogen beide nutzen.
