from dialog import baue
g=lambda t:t.replace('Gävle','Jäwle')
Z=[('m','','Wahre Geschichte: In Schweden bauen sie jedes Jahr einen riesigen Ziegenbock aus Stroh. Und ungefähr jedes zweite Jahr zündet ihn jemand an.',None,.2),
('k','§','Frohe Weihnachten auch.',None,.3),
('m','','Die Stadt heißt Gävle. Der Bock ist dreizehn Meter hoch und wiegt drei Tonnen.',None,.15),
('k','§','Und ich bin aus Stroh. Wer hatte diese Idee?',None,.3),
('m','','1966 steht er zum ersten Mal da. In der Silvesternacht brennt er ab.','Neunzehnhundertsechsundsechzig steht er zum ersten Mal da. In der Silvesternacht brennt er ab.',.15),
('k','§','Alle hatten Raketen. Ich war eine.',None,.35),
('m','','2005 kommen ein Weihnachtsmann und ein Lebkuchenmann. Mit brennenden Pfeilen.','Zweitausendfünf kommen ein Weihnachtsmann und ein Lebkuchenmann. Mit brennenden Pfeilen.',.2),
('f','frau','Nimm es nicht persönlich. Ich war auch mal im Ofen.',None,.35),
('m','','2010 will ihn angeblich jemand mit dem Hubschrauber klauen. Der Wachmann soll 50.000 Kronen bekommen. Er sagt Nein.','Zweitausendzehn will ihn angeblich jemand mit dem Hubschrauber klauen. Der Wachmann soll fünfzigtausend Kronen bekommen. Er sagt Nein.',.2),
('k','§','Ich hätte Ja gesagt. Fliegen klingt besser als brennen.',None,.35),
('m','','2011 machen sie ihn nass und lassen ihn einfrieren. Er brennt trotzdem.','Zweitausendelf machen sie ihn nass und lassen ihn einfrieren. Er brennt trotzdem.',.2),
('k','§','Erst erkältet. Und dann das.',None,.35),
('m','','2023 zündet ihn keiner an. Da fressen ihn die Vögel.','Zweitausenddreiundzwanzig zündet ihn keiner an. Da fressen ihn die Vögel.',.15),
('f','frau','Da waren noch Körner drin!',None,.35),
('m','','Heute steht er hinter zwei Zäunen, und Kameras filmen ihn rund um die Uhr.',None,.15),
('k','§','Mehr Bewachung als eine Bank. Und trotzdem riecht es hier komisch.',None,.45),
('m','','Lasst gerne ein Like und ein Follow da. Aber bitte ohne Feuerzeug.',None,0)]
baue([(s,v,u,g(a or u),q) for s,v,u,a,q in Z],'w004',1.6,tm=.95)
