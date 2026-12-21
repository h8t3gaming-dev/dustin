# So entsteht ein Clip (Vorlage: parkbank)
1. Leeren Arbeitsordner anlegen, `setup.sh` ausführen, Vorlage `parkbank/*` und `lip.py` hineinkopieren.
2. `tts.py`: Sätze (Untertitel, Stimmung, Tempo, optional Aussprache) anpassen. Stimmungen: amused, angry, disgusted, drunk, neutral, sleepy, surprised, whisper. Zahlen für die Aussprache ausschreiben. Dann `python3 tts.py && python3 lip.py`, mit `../bitcoin/asr.py` gegenhören (Transkript prüfen, falsch verstandene Wörter umschreiben). Gesamtlänge 30 bis 45 Sekunden.
3. `k.js`: neue Figur (Form, Farbe, Extras), neue Kulisse passend zur Geschichte und 2 bis 4 Zwischenschnitte mit echter Handlung bauen. Schnittliste `SH`. Nie nur die Farbe der Figur tauschen.
4. `k.html`: Einblendungen und Untertitel. Untertitel bei y 1370, Wichtiges zwischen y 150 und 1500, rechts 130 px frei.
5. `python3 -m http.server 8124 &`, dann Standbilder: `python3 shot.py t 1 5 9 ...` und ANSEHEN. Fehler beheben, erst dann rendern.
6. `mix.py`: Effekte an die neuen Zeiten anpassen, dann `bash go.sh` (im Hintergrund, 5 bis 10 Minuten). Ergebnis `clip.mp4`, Standbilder prüfen.
7. Nach `clips/JJJJ-MM-TT_kurzname.mp4` kopieren, Zeile in `status.csv`, committen, pushen. Metricool nimmt `https://raw.githubusercontent.com/h8t3gaming-dev/dustin/main/clips/NAME.mp4`.

## Texte
Die 50 verschiedenen Sprechtexte liegen in `werkzeug/storys.json` (falls die private Liste nicht erreichbar ist).

## Gelernt
- Untertitel nicht über Schilder oder Text in der Kulisse legen (bei der Parkbank überlappt es mit dem Rathaus-Schild).
