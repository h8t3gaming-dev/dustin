# ZUERST werkzeug/REGELN.md LESEN. Das sind Dustins aktuelle Regeln (30.12.2026), sie gehen allem hier unten vor.
# NEU AUS DEM LAUF VOM 2.1.2027, 5:21 UHR
- Fertig, aber NICHT eingeplant (REGELN.md: erst nach Dustins Ja): 2.1. 21:30 essen-ist-fertig (Mama gegen Schnulli), 3.1. 8:00 kuh-yvonne (wahre Geschichte). Status "bei_dustin" in youtube_nacht.json, mit tiktok_titel und tiktok_text. Beide Plätze freihalten. Nächster freier Platz: 3.1. 12:00.
- `satz.py ORDNER NUMMER` (neu) spricht nur EINEN Satz neu und verschiebt den Rest, statt alles neu zu sprechen. Danach b_….py neu ausführen.
- `kuh({fell,fleck,horn})` in figuren.js jetzt in jeder Farbe (horn 1.5 = Ochse). Als Rolle {g:y.G,ges:y.gesicht}.
- Beispiele: `neu_e097` (Topf mit Gesicht auf dem Herd, Esstisch mit Uhr und Spinnwebe, weißer Bart aus Kugeln, Kochmütze), `neu_z012` (Weide mit Alpen und Elektrozaun, Wald, Polizeiauto, Gnadenhof, Hubschrauber mit Lichtkegel, Zeitung).
- `KH`, `KS`, `HF`, `PF`, `LL` sind im Baukasten schon vergeben. Vor den Standbildern `node --check` auf eine Kopie von k.js (.mjs) laufen lassen, das findet doppelte Namen sofort.
- schild(): 400 Punkte pro Einheit. Großbuchstaben brauchen etwa .68 mal Schriftgröße pro Zeichen, sonst werden sie am Rand abgeschnitten.
# NEU AUS DEM LAUF VOM 1.1.2027, 13:17 UHR
- Fertig, aber NICHT eingeplant (REGELN.md: erst nach Dustins Ja): 2.1. 12:00 mama-findet-alles, 16:00 affen-pfand, 20:00 beamter-sechs-jahre-weg. Status "bei_dustin" in youtube_nacht.json, mit tiktok_titel und tiktok_text. Plätze freihalten. Nächster freier Platz: 2.1. 21:30. Um 13:22 war in Buffer nichts geplant, heute 16:00, 20:00 und 21:30 hängen an seinem Ja.
- `affe.js` neu: `affe({fell,haut,hell})` mit den Methoden von nulli, `brille(elternteil,farbe,dunkel)`, auf der Nase bei (0,.63,.58).
- Beispiele: `neu_e096` (Schere mit Gesicht, Schublade außen und innen, Umhang), `neu_z011` (Tempel, Dschungelthron, Forscherlager, Affenmenge), `neu_w012` (leeres Büro, Bürostuhl mit Gesicht, Flur, Festsaal, Gericht, Cádiz). `text.py` enthält alle drei Texte, Sprecher h = höhere Männerstimme.
- Untertitel verdecken den Mund, wenn der Blickpunkt der Kamera zu hoch liegt: in der Totale y 2.0 bis 2.3, nah h 1.85 bis 1.95.
- hochladen.sh dauert hier 3 bis 5 Minuten, immer mit nohup starten. Meldungen „expected acknowledgments“ und „push negotiation failed“ waren harmlos, trotzdem content-length prüfen.
- Stoff für später (noch nicht geprüft): Ziegenbock an einer Tankstelle in Dinslaken (t-online.de).
# NEU AUS DEM LAUF VOM 1.1.2027, 5:21 UHR
- Fertig, aber NICHT eingeplant (REGELN.md: erst nach Dustins Ja): 1.1. 21:30 essen-zu-hause (Mama gegen Schnulli), 2.1. 8:00 papageien-fluchen (wahre Geschichte). Status "bei_dustin" in youtube_nacht.json, mit tiktok_titel und tiktok_text. Beide Plätze freihalten. Nächster freier Platz: 2.1. 12:00.
- `figuren.js` neu: `papagei({fell})` mit hand, haltung, `zensur(an)` (schwarzer Balken vor dem Schnabel). Sitzt auf einer Stange mit G.position.y 1.24 und scale .8.
- Zensur-Piepton: in `neu_z010/text.py` einen eigenen Satz '*PIEP*' mit Aussprache 'PIEP' setzen, der Balken kommt im k.js automatisch. Sprecher 'h' = höhere Männerstimme.
- Beispiele: `neu_e095` (Auto mit Fahrer und Beifahrer, offener Kühlschrank, Flur nachts, Burgerbude, `burger()`), `neu_z010` (Voliere, Quarantäne, Abteile, Schwarm, Fluch-Sprechblasen `bub`).
- Sichtbare Breite: bei Kameraabstand d passen links und rechts nur je .21*d ins Bild (Abstand 10 = 2.1). `KS` ist im Baukasten schon vergeben. Fünf Figuren nebeneinander: scale .62, Abstand .86, Kamera 9.8.
- `hochladen.sh` repariert: Es hat beim Aufräumen muelljenga gelöscht, obwohl der Clip für 8:00 noch bei Zernio geplant war (stand nur in status.csv). Wurde wiederhergestellt, Clips der letzten 4 Tage bleiben jetzt immer liegen.
- Aussprache: „Erbsensuppe“ als „Erpsen-Suppe“, „Burger“ als „Börger“.
# NEU AUS DEM LAUF VOM 31.12.2026, 13:17 UHR
- Fertig, aber NICHT eingeplant (REGELN.md: erst nach Dustins Ja): 1.1. 16:00 waschbaer-kater (spielt auf Neujahr an, passt nur am 1.1.), 1.1. 20:00 oma-enkeltrick. Status "bei_dustin" in youtube_nacht.json, mit tiktok_titel und tiktok_text. Beide Plätze freihalten. Frei ist noch 1.1. 21:30. Auch ente-geblitzt und zug-zu-frueh warten noch, ihre alten Plätze am 31.12. sind anders belegt.
- Schnellster Bauweg: `neu_z009` und `neu_e082` (b_….py mit `baus.bau`, `al.py` und `baus.py` aus neu_e067_e078 ins Arbeitsverzeichnis kopieren, `kit.inc` lädt jetzt auch waschbaer.js). `nur:'x'` blendet alle Figuren aus, `nur:''` blendet KEINE aus. `PF` ist im Baukasten schon vergeben.
- Liegende Figur: rotation.z=PI/2, Kopf liegt links, Kamera etwa .4 links von der Mitte, Blickpunkt y 1.2.
- Trendseite ignix.social wieder nicht abrufbar (Freigabe fehlte).
# NEU AUS DEM LAUF VOM 31.12.2026, 5:21 UHR
- Fertig, aber NICHT eingeplant (REGELN.md: erst nach Dustins Ja): 31.12. 20:00 ente-geblitzt, 21:30 zug-zu-frueh. Status "bei_dustin" in youtube_nacht.json, mit tiktok_titel und tiktok_text. Beide Plätze freihalten. Dazu warten noch die zwölf Clips E067-E078.
- `figuren.js` neu: `ente({…,grau:true})` (Stockente; grau = Blitzerfoto) mit hand, haltung('geh',t) und `flieg(t)`. Beispiele: `neu_z008` (Dorfstraße mit Blitzer, Blitzerfotos an der Wand, Weißblitz), `neu_e079` (Bahnsteig Japan und bei uns im Schnee, `zug()` mit Türen `auf(k)`, Lautsprecher mit Gesicht, Verbeugung).
- `text.py` in `neu_z008`: `quak()` macht echtes Quaken. „Quak“ mit den Sprecherstimmen klingt wie „Kot“ oder „Quark“, nie so nehmen.
- Schlusssatz in fam.py immer mit Aussprache „Lasst gerne ein Leik da, und ein Follo.“, sonst hört man „Vollotter“.
- `err.py ORDNER` (Fehler und Schnittzeiten) lag bisher nicht im Repository, jetzt schon. Stimmen erst starten, wenn setup.sh ganz fertig ist.
# NEU AUS DEM LAUF VOM 30.12.2026, 13:17 UHR
- Fertig, aber noch NICHT eingeplant (REGELN.md: erst nach Dustins Ja): 31.12. 12:00 pinguin-general, 16:00 suchtrupp, 20:00 oma-silvester. Status "bei_dustin" in youtube_nacht.json, mit tiktok_titel und tiktok_text. Diese drei Plätze freihalten, keine zweiten Clips dafür bauen. Frei ist noch 31.12. 21:30.
- `fam.py` spricht jeden Satz jetzt bis zu 5-mal und nimmt die Fassung, die die Spracherkennung am besten versteht (braucht den Ordner sherpa-onnx-whisper-small). kevin.py wird dort nicht mehr geladen.
- `figuren.js` neu: `pinguin()` mit hand, haltung('geh',t) zum Watscheln. Beispiele: `neu_z007` (Zoo, Burg, 160 Gardisten als InstancedMesh, Galerie), `neu_e065` (Nachtwald, Taschenlampen, Hütte), `neu_e066` (Wohnzimmer als Techno-Club, Balkon mit Feuerwerk, Nachbar). Alle mit text.py.
- Zwei Figuren nebeneinander in der Totale: Kameraabstand mindestens 9, drei Figuren mindestens 10.5, sonst werden die äußeren abgeschnitten.
# STIMMEN: NUR NOCH GRATIS (Dustin 26.12. 13:42): „Wenn wir für die Stimmen Credits brauchen, lass die weg.“ KEINE ElevenLabs-Stimmen mehr, auch keine Gratis-Credits. Alle Figuren über `fam.py` (m Schnulli, k Kevin, f Mama, o Oma, j Opa, d Dinge tief). Schnulli und Kevin sind von Dustin gewählt, nicht ändern. Kein „11.ai“ im Titel nötig. Der ElevenLabs-Abschnitt unten gilt nur noch für schon fertige Clips (Batterien, Familiengruppe, Fitnessstudio).
- „Was ist ein Hebel“ (langes Video, Zernio 6b338705775540ebf4869a31) kommt am 29.12.2026 um 12:00 nur auf YouTube. Nicht nochmal hochladen, nie auf TikTok. Nennt Dustin nur eine Uhrzeit ohne Datum, meint er HEUTE.
- Dustin 29.12. 10:50: KEVIN NICHT in jeden Clip. Nur einbauen, wenn Dustin ihn für genau diesen Clip verlangt. Erklär-/Finanzclips auf die Art des Mining-Videos: Schnulli erklärt ruhig, Tafel mit Zahlen, eigene Schauplätze passend zum Thema (nichts vom Mining übernehmen). Vorlage quer: werkzeug/neu_hebel (nach w/hebel kopieren, ton.py, mix.py, bild.py, go.sh).
- Dustin 28.12. 15:34: Kevin gießt die Blume (E060) ist Müll und gelöscht. NIE posten, nicht neu bauen, nicht mehr vorschlagen.
- Dustin 28.12. 15:26: Joggen, Katze-Weihnachtsbaum und Socke-Waschmaschine sind Müll. NIE posten und nicht mehr als „nicht verplant“ auflisten.
- UHRZEITEN ab 27.12. (Dustin 20:12, dauerhaft): 8:00, 12:00, 16:00, 20:00, 21:30. Der Platz 22:30 ist abgeschafft. Steht irgendwo noch 22:30, ist 21:30 gemeint.
- ZAHLEN 27.12.: Auf TikTok halten ERZAEHLTE wahre Geschichten (Schweiz 21,8 s, Radweg-Huegel 15,6 s Schnitt), Dialog-Clips oft nur 2-4 s. Also: Schnulli erzaehlt, dunkler Humor, Ende ganz normal "Lasst gerne ein Like und ein Follow da." (27.12. 19:04/19:05). KEVIN: siehe REGELN.md (nur auf Dustins Wunsch).
- Dustin 27.12. 19:02: Clips E041-E050 alle "scheiße" (Steuer-Museum/Garage/Spa/Reithalle, Löwin, Navi, Auto, Friseur, Raclette, Wohnung). Nie posten, nicht neu bauen, keine Clips nach diesem Muster mehr.
- Dustin 27.12. 18:01: Bei Higgsfield (Credits UND Gratis-Videos) NIE etwas starten ohne sein Ja zu genau diesem einen Video. Keine Varianten vom selben Clip.
- KEVINS AUSSEHEN (fest, Dustin 27.12. 18:01): Kevin 2 = KB() aus kev2.inc: klein, rund, lila, rote Bommelmütze mit weißem Rand, grüner Pulli, gelbe Schuhe, Pflaster auf der Wange. Größe scale (1.28,.8,1.2) in jedes: setzen. Der alte türkise Kevin (kev.inc) wird nicht mehr benutzt.
- Neue Clips: Mischung aus echter deutscher Steuerverschwendung, technischer Erklärung und alltäglichen lustigen „dummen“ Situationen (Dustin 26.12. 13:42). Mit der Familie, 20 bis 25 Sekunden, bester Gag zuerst. NIE POSTEN, Dustin fand alle drei schlecht (26.12. 22:09): Parkhaus Travemünde (e035), Terabyte und Kevin (e036), Oma sucht ihr Handy (e037). Nicht als Vorlage für den Humor nehmen; Kevin-Figur in kev.inc; ti.py zeigt einzelne Szenen.
# ELEVENLABS (Dustin, 26.12.2026)
- Dustin 26.12. 12:16: diese Stimmen in Zukunft in JEDEN neuen Clip, solange Credits da sind. Fehlt der ElevenLabs-Connector oder sind keine Credits mehr da: die alten Stimmen nehmen, nichts kaufen. Gratis-Tarif: 10.000 Credits im Monat, ein Clip kostet rund 900.
- Ruhige, normale Stimmen, KEIN Rapper-Ton. Besetzung Batterien: Erzählerin Leonie uvysWDLbKpA4XvpD3GI6, junge Frau Ava AnvlJBAqSLDzEevYr9Ap, tiefe Uhr Helmut JiW03c2Gt43XNUQAumRP, Roboter Andy hiRIE2rUsBxDiYaYgOk2. Modell eleven_v4, pro Stimme ein Aufruf, Sätze mit [long pause] trennen, Tempo 1.13.
- FESTE STIMMEN (von Dustin am 26.12. gewählt, nicht ändern): Schnulli = alte Männerstimme (stimmen.py, mann(), gratis). Kevin = werkzeug/kevin.py (gratis), vom Wesen her sehr tollpatschig. Mama = Ava AnvlJBAqSLDzEevYr9Ap, Oma = Noergel lJsTszeSyrYhIQNECkbn, Opa = Oswald YyYOpSknZlewhHezK5bv (alle drei ElevenLabs, eleven_v4). Clips nur mit Schnulli und Kevin brauchen kein „11.ai“ im Titel.
- Neue Clips kürzer: 20 bis 25 Sekunden, bester Gag direkt am Anfang (TikTok-Wiedergabe im Schnitt nur 12 s).
- Zahlen 26.12.: YouTube 21.877 Views in 4 Tagen, 23 Abonnenten, alle Clips 1000 bis 1500 Views. TikTok im Schnitt 12 s Wiedergabe, 742 min gesamt, Engagement der besten Clips 5 bis 20 %.
- Gratis-Tarif verlangt „11.ai“ oder „elevenlabs.io“ im Titel, nicht kommerziell.

# 12:00 UHR: NEUE REGEL (Dustin, 24.12.2026 20:14, gilt dauerhaft und geht allem anderen in dieser Datei vor)
- TikTok: NIE mehr lange Videos. Um 12:00 läuft dort ein normaler kurzer Clip.
- YouTube: Um 12:00 läuft das lange Video (Buffer) UND zusätzlich derselbe kurze Clip wie auf TikTok (Zernio).
- Aussprache: Kevin = „Kewwin“, Whiskey = „Wiski“ (steht in aussprache.py).

# DAS IST DER HUMOR (Dustin, 24.12. 17:12: „genau das ist die art von clips die ich will & das ist der perfekte humor“)
Vorbild neu_e020 („Nur kurz spazieren“) und neu_e011 (Postbote). So sind sie gebaut:
- Eine echte Alltagssituation aus Nullis Sicht: Er will nur was ganz Normales, und es wird immer absurder.
- Sätze sehr kurz (3 bis 8 Wörter), trockene Antworten („Am liebsten gar nicht.“), alle 2 bis 3 Sekunden ein neuer Schnitt.
- Es PASSIERT ständig was: etwas fliegt, rollt aus, springt ins Bild, jemand rennt weg. Kein reines Gerede.
- Gern etwas drüber, Satire, schwarzer Humor. Gelacht wird über die Situation.
- Schluss: Like + Follow mit einer Drohung aus der Geschichte („Sonst bellt der euch auch noch an.“, „Sonst könnt ihr euer nächstes Paket wieder abholen.“).
Abgelehnt am selben Tag: Straßenkleber (zu brav, zu viel Gerede).

# NEU AUS DEM LAUF VOM 24.12.2026, 13:17 UHR
- E009 mamas-dose (25.12. 16:00) und E010 kabelschublade (25.12. 22:30) sind fertig und hochgeladen, status "bei_dustin" in youtube_nacht.json (mit tiktok_titel und tiktok_text). Erst nach Dustins Ja in Buffer und Zernio einplanen. Bis dahin beide Plätze freihalten, keine zweiten Clips dafür bauen.
- `figuren.js` neu: `dose({farbe,rand,deckel,fleck})` mit `deckel(true|false)`, `mama()`, `kabel({farbe,schnur,typ:'usb|druck|gisela|alt|neu',staub})`. Beispiele: `neu_e009` (zwei Küchen am Telefon, Schrank innen, Haustür), `neu_e010` (Kommode, Schublade innen, Mülleimer).
- Aussprache: „schon drin“ klingt wie „schon drehen“, „Das war Gisela“ allein ist undeutlich, besser „unsere Gisela“. „wirft“ besser „schmeißt“.
- Damit unten nichts von den Untertiteln verdeckt wird, den Blickpunkt der Kamera etwa .5 tiefer setzen, dann rutscht die Szene nach oben. Böden 14 bis 16 tief machen, sonst dunkler Streifen unten.
- Trendseite ignix.social wieder nicht abrufbar (Freigabe fehlte).

# NUR FÜR DEN LAUF AM 24.12. UM 13:17: ERST ZEIGEN, NICHT EINPLANEN (Dustin, 24.12. 13:04: „schick mir erst die clips vorher“)
Die zwei Clips für 25.12. 16:00 und 22:30 bauen und mit hochladen.sh hochladen, aber NICHT in Buffer einplanen und nichts in tiktok_warteliste.json als „offen“ eintragen. In youtube_nacht.json mit vollständigen Angaben (zeit, kurzname, video, titel, beschreibung, tags, kategorie, dazu tiktok_titel und tiktok_text) und status "bei_dustin" eintragen, dann pushen. Dustin sieht sie im Chat, eingeplant wird erst nach seinem Ja.

# NEUE UHRZEITEN, DAUERHAFT (Dustin, 24.12. 12:55) – ersetzt überall die alten Zeiten
Statt 0:00 nachts jetzt 22:30 Uhr, auf TikTok und YouTube. Die fünf Plätze am Tag sind: 8:00, 12:00 (langes Video), 16:00, 20:00, 22:30. Um 0:00 kommt nichts mehr. Steht irgendwo noch „0 Uhr“, ist 22:30 am Abend davor gemeint.
24.12. 22:30 Handy im Reis ist belegt. 24.12. 16:00 Oma-Pullover, 26.12. 22:30 Batterien (von Dustin getauscht). Der 25.12. ist um 8, 12 und 20 Uhr belegt. Nächste freie Plätze der Reihe nach: 25.12. 16:00, 25.12. 22:30, 26.12. 8:00, 16:00, 20:00, dann 27.12. 8:00 und so weiter.

# HASHTAGS NICHT VERGESSEN
In JEDE Beschreibung, TikTok und YouTube: #daily #instadaily #f4f (fehlte am 24.12. früh bei zwei Clips). Vor dem Eintragen prüfen.

# NEU AUS DEM LAUF VOM 24.12.2026, 5:17 UHR
- `figuren.js` neu: `pullover({grund,a,b,lid,bund,flecken,loecher})` (Strickpullover mit Gesicht), `angezogen(n,{…})` (derselbe Pullover samt Gesicht auf dem Bauch von nulli/oma), `oma()`, `napf({farbe})` mit `voll(0|1)`. Beispiele: `neu_e008` (Wohnzimmer, Schrank innen, Garage), `neu_z006` (Bett, Küche, gedeckter Tisch, Haustür die aufgeht).
- Aussprache: „Napf“ allein wird als „ab“ gehört, besser „Schüssel“. „warm“ nach einer Pause klingt wie „wann“, besser „schön warm“. „Lasst gerne ein Leik da, und ein Follo.“ bleibt die sichere Fassung.
- Figur hinter Schachtel oder Tisch: hintere Figur etwa 1.5 höher stellen, sonst ist der Mund verdeckt.

# BUFFER VOLL (höchstens 10 geplante TikTok-Posts, gemessen 24.12. 1:15: genau 10)
Vor dem Einplanen list_posts zählen (status scheduled). Sind es schon 10, den fertigen Clip trotzdem bauen und hochladen und in `tiktok_warteliste.json` eintragen (Liste mit zeit, kurzname, video, titel, text, status "offen"), außerdem wie immer in youtube_nacht.json. Nichts Geplantes löschen, um Platz zu schaffen. Der nächste Bau-Lauf plant die Warteliste zuerst ein, sonst wird sie im Chat nachgeholt.

# LUSTIGE ALLTAGSSITUATIONEN (Dustin, 24.12. 0:31: „diese lustigen alltag situations clips kommen auch sehr gut an“, „humor noch frecher gerne“)
Freie Plätze zuerst mit solchen Clips füllen: eine Situation, die jeder kennt und über die sich jeder ärgert, Gegenstände reden frech zurück, am Ende sitzt die Pointe. Vorbild neu_e007 (Paket, „Leider waren Sie nicht zuhause“) und neu_e006 (Batterien). 30 bis 45 Sekunden, keine lange Nacherzählung.

# NIE POSTEN (von Dustin gelöscht oder abgelehnt, Stand 24.12. 0:14)
Auto beim Prüfer (TÜV), Selbstbedienungskasse (Ellbogen, „das Dümmste, was ich je gesehen habe"), Straßenkleber (Nase juckt, Im Stau), Kasse mit Banane, Stuttgart Sonnenschirm, Hamburg Bank, Kekse/Keksdose, Strohbock Gävle, Hamster, Katze mit Geschenk, Rauchmelder, Gans, IP68, Kühlschranklicht, Gießkannen. Was Dustin in Buffer löscht, bleibt gelöscht: nicht neu einplanen, auch nicht auf YouTube.
Er will lieber lustige, dumme Comedy als erzählte Nacherzählungen.

# HAMSTER-CLIP NIE POSTEN (Dustin, 23.12. 23:55)
Wählt Dustin bei einer Auswahl einen Clip nicht aus, gilt er als abgelehnt. Lücken mit NEUEN Clips füllen, nie mit abgelehnten.

# KEINE LÜCKEN IM PLAN (Dustin, 23.12. 23:52)
Dustin will nicht jeden Tag nachsehen müssen. Jeder Lauf füllt die nächsten freien Plätze der Reihe nach, ohne Lücke, auf TikTok und (als Eintrag „offen“ mit derselben zeit) für YouTube. Die Aufgabe „YouTube-Clips über Zernio einplanen“ plant die offenen Einträge um 6:31 und 14:31 bei Zernio ein.

# DAUERREGEL 12 UHR (Dustin, 23.12. 23:47)
(ÜBERHOLT, siehe ganz oben: 12:00-Regel vom 24.12. 20:14)
Schon auf BEIDEN eingeplant, nicht nochmal einplanen: 25.12. Krypto, 26.12. Display, 27.12. Hz und FPS, 28.12. Mining. Einzige Ausnahme ist der 24.12. (TikTok Aktien, YouTube Traden, so mit ihm abgesprochen).
Achtung: Buffer zeigt 0:00 nachts als „12:00 AM“ und 12:00 mittags als „12:00 PM“.

# LOGIK PRÜFEN (Dustin am 23.12.2026 zum Rauchmelder-Clip: „der ist dumm, man sieht, wenn Rauchmelder leuchten“)
Vor dem Bauen fragen: Würde das im echten Leben so gehen? Gibt es eine einfache Lösung, die jeder kennt und die den Witz kaputt macht? Dann andere Idee. Rauchmelder und Gans (von ihm auf TikTok gelöscht) sind gestrichen und werden nicht nochmal gepostet.
Welche Termine frei sind, steht im Abschnitt PLAN 24.12.; vorher immer in Buffer nachsehen.

# TIKTOK AM 24.12.2026 UM 12 UHR IST BELEGT
Dort läuft das Aktien-Video (Dustin hat es am 23.12. gelöscht und will es am 24.12. um 12 Uhr). KEINEN dritten Clip dafür bauen, nur die normalen zwei. Pro Uhrzeit immer nur EIN Clip je Plattform.

# YOUTUBE BEI JEDEM TIKTOK-TERMIN VERSUCHEN (Dustin am 23.12.2026: „youtube trotzdem immer versuchen wenn tiktok an der reihe ist“)
Zu jeder Zeit (8, 12, 16, 20, 0 Uhr) den fälligen offenen Eintrag aus youtube_nacht.json versuchen, Reihenfolge der Wege:
1. Zapier (youtube_upload_video).
2. Schedule & Chill (get_accounts: Konto 1027; upload_media mit url, dann schedule_post when "now", privacy public, category 22/24/27/28, made_for_kids no, altered_content yes). Danach 60 Sekunden warten und get_post. Steht dort „Waiting for YouTube's daily upload limit“, SOFORT cancel_post, sonst geht der Clip irgendwann später doppelt raus. Am 23.12. war das gemeinsame Limit um 8:44 und auch um 9:21 voll.
3. Buffer nur, wenn dadurch das lange Video um 12 Uhr nicht blockiert wird (1 YouTube-Post in 24 Stunden).
Klappt nichts: Eintrag bleibt „offen“ und wird beim nächsten Termin wieder versucht. Status bei_dustin, gestrichen und reserve nie automatisch hochladen.

# HASHTAGS BEI TECHNIK (Dustin am 23.12.2026: „#iphone #android #tech #apple kommen bei technik immer gut“)
Technik-Clips bekommen IMMER #iphone #android #tech #apple (Apple/iPhone nur, wenn es im Clip vorkommt), in die Beschreibung auf beiden Plattformen. Sein Clip mit diesen Hashtags hatte 300 Aufrufe in 15 Minuten.
Auswertung 22.12.: Die vier besten YouTube-Clips (1171, 1108, 1018, 614 Aufrufe) hatten nur 5 bis 6 Hashtags, alle direkt zum Thema, kein #fyp, #viral, #december. Ob es daran lag, ist nicht bewiesen (es gab auch schwache Clips mit wenigen). Themen-Hashtags kommen deshalb zuerst, allgemeine zuletzt.

# HASHTAGS NUR IN DIE BESCHREIBUNG (Dustin am 23.12.2026, 9:17: „mach nur in der beschreibung“)
YouTube-Titel OHNE jeden Hashtag, auch ohne #shorts. #shorts und alle anderen Hashtags stehen am Ende der Beschreibung, Themen-Hashtags zuerst, #f4f immer dabei.
Neue Verbindung für YouTube: Schedule & Chill (Konto 1027 NullPlanTV). Noch in Erprobung, Stand steht in youtube_nacht.json.

# BUFFER UND YOUTUBE (gemessen am 23.12.2026)
Buffer lässt gratis nur EINEN YouTube-Post in rollenden 24 Stunden zu, nicht pro Kalendertag. Wer Buffer außer der Reihe für YouTube nimmt, blockiert das lange Video um 12 Uhr.

# 5 CLIPS AM TAG (Dustin am 23.12.2026: „mach nur noch 5 Clips am tag 8-12-16-20-24, auf beiden Plattformen“)
Uhrzeiten: 8, 12, 16, 20 und 0 Uhr, TikTok und YouTube derselbe Clip zur selben Zeit. 12 Uhr ist das lange Video, wenn eins da ist. Ältere Angaben mit 12 oder 10 Clips am Tag, 2-Stunden-Raster, 13 Uhr oder 1:18 gelten nicht mehr. Weniger Clips heißt: mehr Zeit pro Clip für Witz und Bild.

# NEU AUS DEM LAUF VOM 23.12.2026, 13:17 UHR
- `figuren.js` neu: `maus({fell,schleife})` mit `hand`, `steh`, `schwanz(t)`. Beispiele: `neu_z005` (Wohnzimmer mit Kamin, Geschenkschachtel mit Deckel, Wintergarten, Kratzbaum, Karton), `neu_t102` (Besuch vor der Tür, Router groß, QR-Code als Zierde, Zahnrad-Menüs, Drucker, Auto).
- Der gezeichnete QR-Code (`qr()` in `neu_t102/k.js`) ist absichtlich nicht scanbar. Keinen echten einblenden.
- Aussprache: „Gastnetz“ klingt wie „Gasnetz“, besser „Gäste-WLAN“ (für die Stimme ohne Bindestrich). „QR-Code“ als „Kuh Err Kohd“, iOS als „Ih Oh Ess“.
- Beim Warten auf ein Rendern nicht `pgrep -f "go.sh X"` in einem `bash -c` benutzen, das findet sich selbst und wartet ewig. Auf die Zeile „fertig“ in go.log warten.
- Trendseite ignix.social wieder nicht abrufbar (Freigabe fehlte).

# NEU AUS DEM LAUF VOM 23.12.2026, 5:17 UHR
- `figuren.js` neu: `gans()`, `karpfen()` (Ursprung = Wasserlinie), `opa({koch})`, `rauchmelder()` mit `led(k)`, `kompass()` mit `nadel(w)`, `kuh({muetze})`, `kartoffel({helm})`. Beispiele: `neu_z004` (Badezimmer, Festtafel), `neu_e005` (Schlafzimmer nachts, Leiter, fünf Melder), `neu_w002` (Nachtwiese im Regen, Landkarte, Schneeort, Waldbrand, Wachturm).
- Mehrere Kulissen nebeneinander: Böden sind 60 breit und ragen in die Nachbarkulisse. In `neu_w002` blendet die Liste `AL` alles aus, was weiter als 12 von der Kamera weg ist, und das Licht wandert mit.
- Zimmerdecken brauchen `castShadow=false`, sonst wird die ganze Szene dunkel. Figuren, die in einer Kulisse nichts zu suchen haben, mit `visible=false` ausblenden, ihr Startplatz ist x=0.
- Aussprache immer abhören: „was du wiegst“ und „piepst“ klangen falsch bis peinlich, besser „dein Gewicht“ und „das Gepiepe“. Kurze Sätze der tiefen Stimme brauchen ein Füllwort („Oh, der Ehrenplatz“).
- Einblendungen sind auch Fakten: bei wahren Geschichten keine Zahl zeigen, die keine Quelle nennt.
- `hochladen.sh` repariert: Beim Aufräumen auf 24 Clips wurde der NEUE Clip gelöscht (Link gab 404, content-length 14). Jetzt bleiben der neue und alle noch offenen Clips aus den Warteschlangen. Nach dem Hochladen trotzdem prüfen, dass content-length der Dateigröße entspricht.
- Trendseite ignix.social war in diesem Lauf nicht abrufbar (Freigabe fehlte), deshalb nur Saison-Hashtags.

# NEU AUS DEM LAUF VOM 23.12.2026, 1:17 UHR
- `figuren.js` neu: `hamster({hut})` mit `lauf(t)` und `steh()`, `keks({chips,loecher})`, `garnrolle()`. Beispiele: `neu_z003` (Hamster im Rad, Schlafzimmer, Bauernhof, Apfelbaum), `neu_e004` (in der Dose, Küche mit Opa), `neu_t101` (Handy groß: Galerie, Menüs mit Schaltern, Suche, letzte Apps).
- `asr_clip.py ORDNER` hört den fertigen Clip samt Musik ab. `eintrag.py z.json` trägt einen Clip in youtube_nacht.json und status.csv ein (Felder nr, kurzname, zeit, kat, titel, text, tagsyt, tags, status, tag = Datum im Dateinamen).
- Aussprache: „Code“ allein klingt wie „Kot“, besser „Geheimcode“. Sehr kurze Sätze („Seit wann?“) versteht man schlecht, besser ein Wort davor.
- Eine ausgestreckte Hand mit Zeigefinger vor dem Gesicht wirkt unglücklich, zum Handy hin kippen (rz .65).
- Trendseite ignix.social ging über den Web-Abruf. Stand 23.12.: passend waren nur #ferien und #iphone.


# AUSSPRACHE (Dustin am 22.12.2026: „bro der sagt AKTIN falsch“)
`aussprache.py` gibt der Männerstimme Fachwörter in exakter Lautschrift vor ([[ … ]]), `stimmen.py` benutzt es automatisch, beide Dateien zusammen ins Arbeitsverzeichnis legen. Neue Fremd- oder Fachwörter dort eintragen, statt sie im Text lautmalerisch zu schreiben. Vor dem Rendern mit `V.phonemize(aus(text))` prüfen: Wörter auf -tie, -ie, -ion, englische Wörter, Abkürzungen, Städtenamen. Die Spracherkennung allein merkt falsche Betonung nicht.

# LANGE ERKLÄRVIDEOS (Dustin, 22.12.2026)
Dustin schickt 10-Minuten-Videos ohne Ton mit Sprechertext. Täglich um 12 Uhr eins komplett auf YouTube (Buffer, regularVideo) und zur selben Zeit im Hochformat auf TikTok. Es IST der 12-Uhr-Clip des Tages. Werkzeug: `lang.py` (Stimme), `langbau.py` (yt.mp4 quer, tt.mp4 hoch), `lang_hochladen.sh`. Geplant wird das im Chat, Bau-Läufe lassen 12 Uhr frei, solange ein langes Video da ist.

# WAHRE GESCHICHTEN, VIEL MEHR DAVON (Dustin am 22.12.2026 über den Sirup-Raub: „SOWAS IST LUSTIG, SOWAS LIEBEN DIE LEUTE“)
- Der Wissensclip ist ab jetzt fast immer eine WAHRE, absurde Geschichte (Vorbild W001 ahornsirup-raub), nur noch etwa jeder dritte ein Technik-Trick. Auch Tierclips dürfen wahre Geschichten sein.
- Anfang immer mit „Wahre Geschichte:“ und sofort dem irrsten Fakt („Wahre Geschichte: In Kanada wurde Ahornsirup für 18 Millionen Dollar geklaut.“). Dazu Einblendung „WAHRE GESCHICHTE“.
- Steuergeld-Geschichten ab jetzt am liebsten ECHT, mit Namen der Stadt, Summe und Jahr (Stoff: Schwarzbuch vom Bund der Steuerzahler, Rechnungshöfe, Lokalzeitungen). Höchstens ein Steuer-Clip am Tag. Die Regel „keine Behörden“ gilt dafür nicht, die Stadt darf genannt werden.
- PFLICHT bei „wahr“: Jede Zahl und jeder Ort durch mindestens zwei seriöse Quellen belegt. Widersprechen sie sich oder hat sich die Stadt dazu erklärt, fair erwähnen oder anderes Thema. Nichts dazuerfinden, Witze klar als Kommentar des Erzählers. Keine Privatpersonen mit Namen, niemandem eine Straftat unterstellen, die nicht gerichtlich festgestellt ist. Keine Unglücke mit Toten.
- In der Beschreibung statt des Satire-Hinweises: „Wahre Geschichte. Quelle: NAME“. Erfundene Steuer-Clips behalten den Satire-Hinweis und heißen nie „wahr“.
- Hashtags dazu: #wahregeschichte #kurioses #truestory #funfacts #f4f. Quellen mit Link in status.csv notieren.

# ERSATZWEGE (Dustin, 22.12.2026: streikt eine Verbindung, automatisch die nächste nehmen)
- TikTok: Buffer, sonst Metricool (blogId 9130253, gratis 20 Veröffentlichungen im Kalendermonat, wieder ab 1. Januar 2027), sonst tiktok_warteliste.json und im nächsten Lauf zuerst.
- YouTube: macht die Aufgabe „YouTube hochladen mit Ersatzwegen“ (Zapier, Buffer, Metricool). Bau-Läufe tragen nur in youtube_nacht.json ein.
- Anderen Weg nur nehmen, wenn sicher ist, dass der erste nichts veröffentlicht hat. Nie doppelt.

# ANFANG STÄRKER (Zahlen vom 22.12.2026)
Bei den TikTok-Clips mit den meisten Aufrufen schauen die Leute im Schnitt nur 3 bis 4,5 Sekunden zu. Deshalb: in Sekunde 0 schon mitten in der Handlung, der erste Satz ist kurz und selbst schon ein Lacher oder eine Frechheit (kein „Sieben Uhr morgens“, kein Aufbau), nach spätestens 3 Sekunden der zweite Gag oder eine Überraschung im Bild.

# POSTEN AB 22.12.2026, 22 UHR (geht dem Aufgabentext und allen älteren Abschnitten vor)
- YOUTUBE: ALLE Clips, auch die von 10 bis 22 Uhr, nur noch in youtube_nacht.json eintragen (zeit = TikTok-Uhrzeit, status "offen", die von 4 und 6 Uhr "reserve"). NICHT mehr über Metricool. Eine eigene Aufgabe lädt alle 2 Stunden einen hoch (1:18, 3:18, 5:18 …). ERROR-Posts von YouTube nicht mehr selbst nachtragen.
- TIKTOK: heißt seit 22.12.2026 nullplantv.1 (vorher petermenis33) und läuft nur noch über Buffer, Ablauf und Kennungen stehen im Aufgabentext. Nicht über Metricool (20 Gratis-Posts im Dezember verbraucht).
- Schon in Buffer geplant: 23.12. um 0, 2, 4, 6 und 10 Uhr.


# YOUTUBE: WARTESCHLANGE (22.12.2026, geht dem Nachholen im Aufgabentext vor)
YouTube lässt nur etwa 10 Uploads in 24 Stunden zu. Die Aufgabe „YouTube-Clips hochladen und nachholen“ läuft jetzt alle 2 Stunden um :05 Uhr und holt fehlgeschlagene YouTube-Posts selbst nach. Bau-Läufe tragen ERROR-Posts deshalb NICHT mehr selbst nach, damit nichts doppelt erscheint. Alles andere bleibt: 10 bis 22 Uhr Metricool, 0 bis 8 Uhr youtube_nacht.json.

# NEUE FIGUREN UND DIALOG-BAUSTEIN (22.12.2026 abends)
- `figuren.js`: `haustier({katze,fell,dunkel,hell,band})` sitzende Katze oder Hund, `socke({...})`, `fass({farbe})` mit `voll(k)` für aufgeblasene Backen, `fassfest(...)` Fass ohne Gesicht, `pfannkuchen()`. Neue Figuren hier anhängen.
- `dialog.py`: `baue([(farbe,stimme,untertitel,aussprache,pause)],ordner,ende)`. farbe m/f/k, stimme '' Mann, '§' höher, '%' tiefer, 'frau'. `text.py` in den Hauptordner als `text_NAME.py` legen und dort starten.
- Beispiele: `neu_z002` (Katze und Hund, Baum kippt), `neu_e003` (Socke, Waschmaschine), `neu_w001` (wahre Geschichte mit Dialog zwischen zwei Fässern, 72 s).
- Aussprache: Ahornsirup = „A-horn-sierup“. „Diebe haben“ am Satzanfang wird als „die beklauen“ gehört, besser „Einbrecher haben“.
- Rendern, Hochladen und Spracherkennung immer im Hintergrund starten (nohup), sonst bricht der Befehl nach 2 Minuten ab.
- Die Trendseite ignix.social ließ sich im Nachtlauf nicht öffnen (Freigabe fehlte). Dann nur sichere Saison-Hashtags nehmen.

# VORLAGE FÜR HUMOR UND DIALOG: `neu_e002` (Toast und Toaster, 22.12.2026)
Zwei Figuren streiten, kurze trockene Antworten, jede Antwort macht es schlimmer, die böse Pointe kommt am Ende zurück („Du siehst aus wie dein Bruder.“). 30 bis 40 Sekunden. Stimmen: Sprecher normal, eine Figur höher, eine tiefer (siehe text.py), Sprecherfarben m/f/k in buehne.js. Diesen Aufbau für die meisten Comedy- und Tierclips nehmen, mit immer neuen Figuren und Geschichten. Kurze Tierclips (5 bis 15 s, Tier mit genervtem Dialog) sind auch erwünscht, Beispiele von Dustin gingen in diese Richtung.
Dustin ist etwa eine Woche weg und will nicht gefragt werden: einfach nach Plan weiterbauen und posten.

# HASHTAG #f4f IMMER DABEI (Wunsch von Dustin, 22.12.2026)
In jede neue Beschreibung auf TikTok UND YouTube gehört zusätzlich #f4f, auch in youtube_nacht.json. Es zählt zu den 10 bis 12 Hashtags mit. Die übrigen Hashtag-Regeln gelten weiter.

# LUSTIG GEHT VOR SCHÖN (Dustin am 22.12.2026 über den Waschbär-Clip: „wo ist der aber lustig?“)
Der Waschbär-Clip Z001 ist aussortiert: Optik gut, aber nicht lustig. Die Optik von `neu_z001` (eigene Figur mit Details, schöne Kulisse, viele Schnitte, kleine Schildchen) weiter nehmen, den Text NICHT als Vorbild. Reine Fakten-Erzählung reicht nicht.
- Humor-Messlatte ist Toast & Toaster: trocken, schwarz, böse zu Ende gedacht („Dein Bruder war ein Unfall.“). Auch Tier- und Wissensclips brauchen das.
- Schwarzer Humor heißt: jemand sagt etwas Schlimmes völlig ruhig. Über Figuren, Tiere, Gegenstände und Situationen, nie über echte Opfer, Gruppen von Menschen oder Selbstverletzung.
- Vor dem Bauen den Text prüfen: mindestens alle 8 Sekunden ein echter Lacher, Pointe am Schluss. Sonst Text neu schreiben.

# TIERCLIPS UND BUNTER MIX (Wunsch von Dustin, 22.12.2026)
Jeder Lauf baut: 1 Tierclip + 1 Comedy + 1 Wissen (abwechselnd Technik-Trick und wahre kuriose Geschichte). Das sind 4 Tierclips am Tag. In den Tierclips spielen Tiere die Hauptrolle, nicht Nulli. Tierart jedes Mal wechseln, in status.csv mit Nummern Z001, Z002 … eintragen (wahre Geschichten W001 …). Tierclips abwechselnd in diesen Bauarten:
A) TIERWISSEN, 62 bis 75 Sekunden, trocken erzählt wie ein kleiner Krimi: überraschende Behauptung über ein Alltagstier im ersten Satz, dann was es wirklich tut, absurde Vergleiche aus dem Menschenleben (Gepäck, Miete, Feierabend), ein Mythos wird richtiggestellt, trockene Pointe. Flacher Comic-Look, ruhiger Hintergrund, 1 bis 2 große Wörter. Beispiele: Waschbär wäscht gar nicht, Krähen merken sich Gesichter, Faultier und der wöchentliche Klogang, Tauben als Postboten, Eichhörnchen vergessen Verstecke. FAKTEN vorher per Websuche an seriösen Quellen prüfen, Unsicheres weglassen.
B) TIER BENIMMT SICH WIE EIN MENSCH, 12 bis 25 Sekunden, EIN Gag, fast ohne Erzählung, viel Bewegung und Geräusche: Hund kommt fröstelnd aus dem Winterbad, Waschbären feiern nachts vor der offenen Vorratskammer, Katze im Homeoffice, Hamster im Fitnessstudio. Starker erster Moment, Ende so, dass man es noch mal schaut.
C) TIER MIT VERTONTEN GEDANKEN, 15 bis 30 Sekunden: Tier tut etwas Normales, die Stimme spricht laut aus, was es denkt („Ich muss mal. JETZT. Aus dem Weg!“). Kurz, hektisch, große Schrift.
Wahre kuriose Geschichten (60 bis 75 Sekunden): Alltagsgegenstand, unglaubliche Zahl im ersten Satz, wie es ging, wie es aufflog. Nur gut belegte Fälle, keine Namen von Privatpersonen, nichts als Anleitung zum Nachmachen.
Nur eigene Figuren, Texte und Ideen, keine fremden Clips, Figuren oder fremdes Bildmaterial übernehmen. Die Tiere tun sich nichts Grausames an, keine echten Quälereien als Witz. In den kurzen Bauarten B und C reicht am Ende die Einblendung „❤ Like + Folgen“, der gesprochene Satz darf dort wegfallen, wenn er den Gag bremst.

# HAUPTFIGUR WECHSELN (Wunsch von Dustin, 22.12.2026)
- Dustin mag Nulli („nimm den blauen öfter, der ist cool“, 22.12.2026, abends): Nulli in etwa jedem zweiten Clip als Hauptfigur, immer in der blaugrünen Farbe und mit demselben Charakter (gutmütig, trocken, hat immer Pech), damit ihn die Leute wiedererkennen. In Tierclips darf er als Nebenfigur auftauchen, etwa als genervter Besitzer. In status.csv die Hauptfigur mit notieren. In den übrigen Clips eine andere Hauptfigur im selben Comic-Look: Tiere (Katze, Taube, Hund, Waschbär, Faultier), Obst und Gemüse, Gegenstände mit Gesicht (Toaster, Wecker, Kaffeetasse, Handy). Gilt auch für Technik-Clips. Keine Monster, keine bekannten Figuren.
- Nicht nur Nulli umfärben: eigene Körperform, eigene Details, eigene Bewegung. Bausteine: Katze in neu_c0441/k.js, Taube in neu_e001/k.js, Gemüseköpfe in neu_c0321/k.js. Gelungene neue Figuren als Funktion in werkzeug/figuren.js sammeln und wieder auftreten lassen.

# HASHTAGS (Wunsch von Dustin, 22.12.2026, ersetzt „4 bis 6 Hashtags“)
- Zu Beginn jedes Laufs nachsehen, was in Deutschland gerade trendet: https://ignix.social/de/trends/tiktok (Liste „Trend-Hashtags · Deutschland“), sonst Websuche „TikTok Trend Hashtags Deutschland diese Woche“. Auf das Datum achten, nichts Abgelaufenes.
- In JEDEN Clip mindestens einen aktuellen Trend-Hashtag nehmen, und zwar den, der am ehesten zum Clip passt (Jahreszeit, Weihnachten, Silvester, Winter gehen fast immer). Keine Trends zu Unglücken, Personen, Politik, Krypto oder Marken.
- SEHR WICHTIG für Dustin, auf TikTok UND YouTube: Jeder Hashtag muss die richtigen Leute erreichen. Vor jedem Hashtag fragen: Wer sucht oder schaut das, und würde der über diesen Clip lachen oder etwas lernen? Keine Requisiten, Orte oder Figurennamen aus der Geschichte (beim Kino-Clip also NICHT #kino oder #kevin) und keine leeren Wörter wie #spaß. Stattdessen Humor und Situation (#comedy #humor #lustig #witzig #relatable #freunde #besterfreund #unpünktlich #alltagshumor), bei Technik Problem und Lösung (#handytipps #wlanprobleme).
- Gute englische Hashtags mitnehmen (Dustin), etwa 3 bis 5 von den 10 bis 12: #funny #comedy #relatable #animation #3danimation #cartoon #memes #friends #techtips #lifehacks. Mindestens die Hälfte bleibt deutsch, weil die Clips deutsch gesprochen sind.
- Insgesamt 10 bis 12 Hashtags: 1 bis 2 Trend, 2 bis 3 große (#fyp #fürdich #viral #humor), 6 bis 8 passende zum Thema (#comedy #lustig #witzig #alltag #animation …). Gilt für TikTok und YouTube. Auf YouTube höchstens 15.

# HUMOR UND SLANG (Wunsch von Dustin, 22.12.2026, „ich knick ja ab“, gilt für alle Comedy-Clips)
- Slang wie „Digga“, „Moruk“, „was labert die“, „Alter“ nur AB UND ZU (Dustin: „nicht dauerhaft, sonst wirds komisch“): höchstens in etwa jedem vierten Comedy-Clip, dort 1 bis 3 Mal und nur in Dialogen, nie in Technik-Clips. Aussprache mit der Spracherkennung prüfen (siehe `neu_c0441b/text.py`). Nicht an Herkunft oder Klischees knüpfen.
- Immer mehr Dialog: Kumpel, der alles schlimmer macht (Kevin mit Kopfhörern), Chefin Zitronengelb mit roter Brille, die „5G-Katze“ als Dauergast. Daneben laufend neue Figuren erfinden: Tiere, Gegenstände mit Gesicht, Obst und Gemüse. KEINE Monster (Dustin). Nicht jeder Clip mit Nulli.
- Neben den 50 Texten dürfen EIGENE Ideen gebaut werden: lustige Alltagsmomente mit Freunden, Ironie, Satire. Beispiele: Gruppenchat-Panne, „bin in 5 Minuten da“, Umzug mit Kumpels, Döner um 3 Uhr nachts, Sprachnachricht mit 9 Minuten, Splitten der Rechnung, Fitnessstudio im Januar. Eigene Ideen in status.csv mit E001, E002 … eintragen. Mindestens die Hälfte der Comedy-Clips so.
- Angetrunken oder verpeilt (ab 18 erkennbar, Heimweg, Philosophieren auf dem Bordstein, Pizza im Bett) geht: Witz über den Quatsch danach. Kein Zeigen oder Anpreisen von Drogenkonsum, kein Trinkwettbewerb, kein Fahren, nichts Gefährliches zum Nachmachen, denn solche Clips sperrt TikTok oder zeigt sie kaum.
- Witze gegen Situationen, nicht gegen Gruppen von Menschen.

# STIL AB 22.12.2026 (Vorgabe von Dustin, gilt für Comedy UND Technik, geht allem weiter unten vor)
Vorlage: `t069/` (Router hinter dem Sofa). Bausteine: `comic.js` (Comic-Look mit schwarzen Konturen, Hausfigur „Nulli“), `figur.js` (Obst und Gemüse), `unter.js`, `ton.py`, `stimmen.py`.
- Erzählung in „Du“-Form: Zuschauer sofort in eine Lage werfen, dann Problem, Wendung, Lösung oder Pointe. Trockener Humor, kurze Hauptsätze, die ineinandergreifen.
- Alle 1 bis 3 Sekunden ein neuer Bildausschnitt (Liste `S` in k.js: Startzeit aus `at(Satz, Anteil)`, Name). Wechsel zwischen Gesicht nah, Gegenstand nah, Totale. Jeder Schnitt zeigt genau das, was gerade gesagt wird.
- Hausfigur Nulli: `nulli({haut,pulli,hose})`, Methoden `gesicht({laune,o,w,lx,ly})`, `hand(i,x,y,z,rz,zeigen)`, `haltung('steh'|'geh'|'sitz'|'knie')`. Nulli spielt in Technik-Clips das „Du“. In Comedy-Clips Obst- und Gemüsefiguren oder Nulli mit Nebenfiguren in anderen Farben. Für Obst im Comic-Look `TM` und `co` aus comic.js benutzen.
- Stimme flüssig: `stimmen.bau` kürzt Atempausen selbst. Pausen zwischen Sätzen 0.05 bis 0.12, nur vor Pointen bis 0.25. `tempo_m=.93 bis .96`, `tempo_f=1.08`. WLAN als „Weh-Lann“, Router als „Ruhter“, Couch als „Kautsch“ schreiben.
- Untertitel groß, 1 bis 3 Wörter (`window.CH=9`, Schrift 118 px, siehe t069/k.html).
- Logik-Prüfung vor dem Bauen: Stimmt die Geschichte in sich? Würde ein Zuschauer fragen „Aber das wissen die doch schon“? Dann umschreiben oder andere Idee nehmen. (Dustin hat 0321 deshalb aussortiert.)
- Schluss (Wunsch von Dustin, 22.12.2026, gilt für JEDEN Clip): Die Stimme sagt am Ende sinngemäß „Lasst gerne ein Like und ein Follow da“ und hängt einen lustigen Spruch an, der zur Geschichte passt, jedes Mal ein anderer. Beispiele: „Lasst gerne ein Like und ein Follow da, aber bitte nicht im Ablagebereich.“ / „Lasst gerne ein Like und ein Follow da, kostet weniger als eine goldene Gießkanne.“ Hier „Lasst“, auch wenn der Clip sonst „Du“ sagt. Dazu Einblendung „❤ Like + Folgen“ statt nur „+ Folge mir“. Aussprache von „Like“ und „Follow“ für die Stimme anpassen (etwa „Leik“, „Follo“) und mit der Spracherkennung prüfen. In den älteren Vorlagen steht noch „Folge mir“, das nicht übernehmen.
- Vor dem Bauen jede gewählte Nummer sofort als „in Arbeit“ in status.csv eintragen und pushen, vorher git pull. Weitere fertige Beispiele im neuen Stil: `neu_c0321` (Kühlschrank, Gemüse- und Käsefiguren im Comic-Look, Dunkelszene), `neu_c0461` (Supermarkt, zwei Stimmen, sprechender Automat), `neu_t001` (Handy groß, Menüs, Klopfhand), `neu_c0041` (Keller, Fördertopf, Lieferwagen). Zum Bauen Ordner ohne `neu_` anlegen, text.py eine Ebene höher als ORDNER.py ausführen, dann `cd ORDNER; python3 ../lip.py`, `python3 ORDNER/mix.py`, `bash go.sh ORDNER`. Kulissen und Handlung neu erfinden, nicht dieselben Szenen wiederholen.
- `python3 shot.py ORDNER t $(python3 proben.py ORDNER)` zeichnet je ein Bild pro Schnitt. Immer alle ansehen: Figuren dürfen nicht halb abgeschnitten sein (für Figur + Gegenstand Kameraabstand etwa 6 bis 7.5), Schriften auf Bildschirmen oben halten, weil die Untertitel bei 70 bis 80 % der Höhe liegen.
- Rendern dauert rund 13 bis 15 Sekunden pro Clip-Sekunde. Mehrere Clips nacheinander rendern und währenddessen den nächsten vorbereiten.
- Hochladen nur mit `bash werkzeug/hochladen.sh DATEI kurzname` (Zweig „clips“), keine Videos mehr in main.
- Prüfen: Sofa, Möbel oder Köpfe dürfen die Kamera nicht verdecken, Schattenrisse und Formen dürfen nicht unfreiwillig anstößig aussehen, Text im Bild nicht unter den Untertiteln.
- Technik 62 bis 80 Sekunden, Comedy 30 bis 45. Comedy-Themen mischen, Steuergeld höchstens jeder fünfte Comedy-Clip.

## KEIN DAUERRAUSCHEN (Dustin, 23.12. 20:09)
Der Katzen-Clip wurde entfernt: Das Kaminknistern lief durch den ganzen Clip und klang wie Rauschen. Also nie Regen, Wind, Kamin, Knistern oder ähnliche Geräusche als Teppich unter den Clip legen. Nur kurze Geräusche unter einer Sekunde an einer passenden Stelle. Vor dem Hochladen prüfen, dass es in den Sprechpausen still ist (nur Musik).

## YOUTUBE: ZERNIO IST WEG 1 (seit 23.12. 20:00, erster Clip war pünktlich öffentlich)
Konto 6b2be8094362aa5598bfae47. Werkzeug posts_create_post über call_tool, mit scheduled_for, media_items und platforms/platformSpecificData (title, visibility public, madeForKids false, containsSyntheticMedia true, categoryId). Ein Eintrag mit Status „geplant“ liegt schon bei Zernio: nicht nochmal hochladen, auch nicht über Zapier, Buffer oder Schedule & Chill. Hat ein Lauf keinen Zugriff auf Zernio, bleibt der Eintrag „offen“, dann gelten die alten Ersatzwege zur Uhrzeit.

## FESTE HASHTAGS (Dustin, 23.12. 16:49) – gilt für TikTok und YouTube, nur in der Beschreibung
- Clip nennt eine Stadt oder Gemeinde (Steuer, wahre Geschichte): IMMER der Ortsname als Hashtag, dazu #steuer #germany #tax #money #deutschland (die Steuer-Hashtags nur, wenn es um Steuergeld geht).
- Technik, zum Beispiel Handys: IMMER #apple #android #smartphones, dazu wie bisher #iphone #tech.
- Bei jedem Clip: #daily #instadaily #f4f.

## PLAN 24.12. (von Dustin gewählt, 23.12. 16:32) – geht allem Älteren vor
0:00 Paket, 8:00 Schweiz (Hügel lief schon 23.12. 20:10 statt der Katze), 12:00 lang (TikTok Aktien, YouTube Traden), 16:00 Batterien, 20:00 Punkt petzt, 25.12. 0:00 Handy im Reis. Alles auf TikTok in Buffer eingeplant, nichts daran ändern. 25.12. 0:00 Handy im Reis und 8:00 nicht-zuhause (auf beiden geplant). Freie Plätze: 25.12. 16:00, 20:00, danach 26.12. 0:00, 8:00, 16:00, 20:00 und so weiter.

## Neue Bausteine (22.12.2026 mittags, zuerst diese nehmen)
- `buehne.js`: gemeinsamer Anfang für k.js (Renderer, Licht, `at`, `kb` Kasten, `zy` Zylinder, `flach`, `schild`, `leinwand`, `boden`, `cp` Kamera, Farben ROT/GRUEN/GELB/PINK). Am Ende `start(S,szene,schilder)`. k.js wird dadurch viel kürzer.
- `comic.js`: `frucht({haut,arm,schuh,prof,bein,schulter,tief,glatt})` baut Obst, Gemüse, Ei oder Becher im Comic-Look mit denselben Methoden wie `nulli`. Neue Laune `zu` (Augen zugekniffen), `gesicht.dunkel(0..1)` für dunkle Szenen.
- `ton.py`: `schnitte(ordner)` liest die Schnittzeiten, `musik(bpm,akkorde,muster,...)` macht Musik in einer Zeile, dazu `marimba`, `piep`.
- Beispiele: `neu_c0561` (Winterstraße, Haus, Lieferwagen, Katapult), `neu_c0321` (Kühlschrank innen, Karotte, Tomate, Ei, Gurke, Joghurt, Licht an/aus), `neu_t078` (Schwimmhalle, unter Wasser, Labor, Staubsaugerbeutel, Werkstatt, Auto).
- Rendern dauert jetzt nur etwa 5 bis 8 Sekunden pro Clip-Sekunde. k.js und comic.js erst ändern, wenn der Browser die Seite geladen hat.
- Schneeflocken und Staub nur hinter die Figuren setzen, sonst liegen sie auf den Augen. Große Gegenstände nah an der Kamera (Lieferwagen) in anderen Schnitten ausblenden.

- Schlusssatz: „… ein Follow da“ klingt bei der Männerstimme wie „Verluter“. Sicher verständlich ist die Aussprache `Lasst gerne ein Leik da, und ein Follo. …`, Untertitel „Lasst gerne ein Like da und ein Follow.“
- Vor dem Bauen die Nummer in status.csv als „in Arbeit“ eintragen und sofort pushen, kurz vor dem Einplanen noch einmal `git fetch` und status.csv lesen. Mehrere Sitzungen arbeiten gleichzeitig.
- Weiteres Beispiel: `neu_c0861` (Herbstpark, Laufen mit Kamerafahrt, Oma mit Rollator, Ente, Lunge, Smartwatch mit Gesicht).

# Schnellweg (seit 22.12.2026, bevorzugt)
Baukasten statt Einzelvorlagen, alle Dateien liegen direkt in `werkzeug/`:
- `stimmen.py`: `bau([(m|f, Untertitel, Aussprache|None, Pause, Szene)], ordner, ende)` spricht Mann und Frau gemischt und schreibt `ordner/voice.wav` und `t.json`. Aussprache-Tipps: iPhone = Eifohn, iOS = Ei Oh Ess, App = Äpp, Handy = Händi, Touch = Tatsch, Google = Guhgel.
- `figur.js`: `figur({...})` baut jede Obst- oder Gemüsefigur aus Halbmaßen und Breitenprofil, mit Gesicht (Launen wut, platt, froh, schreck), Lippen, Armen, Beinen. Dazu Licht, Schilder, Kästen.
- `unter.js`: Untertitel, Hervorhebung je Sprecher in eigener Farbe. `ton.py`: Geräusche und Mischung.
- `shot.py ORDNER t 0 1 5 ...` macht Standbilder und die Übersicht `ORDNER/bogen.jpg` (nur diese ansehen spart viel). `go.sh ORDNER` rendert.

Ablauf: leerer Arbeitsordner, `setup.sh`, alles aus `werkzeug/` hineinkopieren (auch `lip.py`, `frau.py`, `asr_44100.py`). Text nach dem Muster `brunnen/text.py` schreiben (`python3 -c` oder Kopie im Hauptordner), dann im Unterordner `python3 ../lip.py` und zum Gegenhören `python3 ../asr_44100.py` (Link auf `sherpa-onnx-whisper-small` nötig). `python3 -m http.server 8125 &` im Hauptordner. Standbilder, `python3 ORDNER/mix.py`, `bash go.sh ORDNER`.
Die Stimmen klingen bei jedem Aufruf leicht anders: Nach neuem Sprechen immer auch `lip.py` und `mix.py` neu ausführen. Zeiten in Bild und Ton immer aus `t.json` ableiten.

Beispiele: `brunnen` (Zitrone und Kirsche, draußen, Autos, Wasser), `giesskannen` (Aubergine und Gurke, Keller, Lieferwagen), `t001` (Technik als SVG: Handy, Hand, Menüs, Karten).
Bisherige Figuren: Kartoffel, Zitrone, Kirsche, Aubergine, Gurke. Bisherige Kulissen: Rathaus, Park, Kreisverkehr, Keller. Beim nächsten Clip andere nehmen.

Gelernt: Erstes Bild prüfen (keine geschlossenen Augen, Haken sofort sichtbar). Kamera nicht in Häuser setzen. Zeigehand im Technik-Clip nach rechts aus dem Bild führen, nicht über die Untertitel. Technik-Clips 65 bis 80 Sekunden.

---
(Älterer Weg, Hinweise gelten weiter:)
# So entsteht ein Clip (Vorlage: parkbank)
1. Leeren Arbeitsordner anlegen, `setup.sh` ausführen, Vorlage `parkbank/*` und `lip.py` hineinkopieren.
2. `tts.py`: Sätze (Untertitel, Stimmung, Tempo, optional Aussprache) anpassen. Stimmen siehe Abschnitt „Stimmen“ (die Vorlage parkbank nutzt schon die Frauenstimme über frau.py). Zahlen für die Aussprache ausschreiben. Dann `python3 tts.py && python3 lip.py`, mit `../bitcoin/asr.py` gegenhören (Transkript prüfen, falsch verstandene Wörter umschreiben). Gesamtlänge 30 bis 45 Sekunden.
3. `k.js`: neue Figur (Form, Farbe, Extras), neue Kulisse passend zur Geschichte und 2 bis 4 Zwischenschnitte mit echter Handlung bauen. Schnittliste `SH`. Nie nur die Farbe der Figur tauschen.
4. `k.html`: Einblendungen und Untertitel. Untertitel bei y 1370, Wichtiges zwischen y 150 und 1500, rechts 130 px frei.
5. `python3 -m http.server 8125 &`, dann Standbilder: `python3 shot.py t 1 5 9 ...` und ANSEHEN. Fehler beheben, erst dann rendern.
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
- Frau: `werkzeug/frau.py` (Supertonic 3), Stimme und Tempo wie dort eingestellt, 44100 Hz, gleich laut wie der Mann. Nicht mehr `kerstin-low`, die gefiel Dustin nicht. Von Dustin ausgewählt, fest eingestellt (`STIMME=0`).
- Nie `thorsten_emotional` verwenden. Witz über Text, Timing und Bild erzeugen, nicht über Geschrei.
- Figuren sinnvoll auf Mann und Frau verteilen. In Dialogen beide nutzen.


# YOUTUBE NACHTS (ab 22.12.2026)
Die Clips von 0, 2, 4, 6 und 8 Uhr lädt eine eigene Aufgabe zur selben Uhrzeit wie TikTok über Zapier auf YouTube. Der Bau-Lauf trägt sie dafür in `youtube_nacht.json` (Hauptordner, Zweig main) ein, NICHT in Metricool für YouTube. Eintrag:
{"zeit":"2026-12-23T02:00","kurzname":"...","video":"Link aus hochladen.sh","titel":"... #shorts","beschreibung":"vollständiger YouTube-Text","tags":["..."],"kategorie":"23 oder 28","status":"offen"}
Vor dem Schreiben immer `git pull`, danach sofort pushen. Nur anhängen, fremde Einträge nicht ändern. Erledigte Einträge haben status "fertig" und den YouTube-Link.
