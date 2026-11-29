# Änderungen

## 0.14.0
- Neu: Schalter „Druckbereit“ rechts neben „Pfad zur Datei“. Aktiv ist er grün mit Haken und zeigt, dass die Druckdatei fertig bearbeitet ist und sofort gedruckt werden könnte.
- Neuer Filter „Druckbereit“ zwischen „Aktuell“ und „Alle“: zeigt jede offene Platte von druckbereiten Aufträgen. In der Liste erscheint dort ein grünes Kennzeichen „Druckbereit“.
- Neues Feld `ready` pro Auftrag (Backup und Import enthalten es).

## 0.13.0
- Neue Platten starten mit Dauer 00:00 und 0 g.
- Das Feld „Druckplatte“ im Auftrag entfällt, die Reiter „Platte 1, 2 …“ übernehmen das.
- Neben „Auftraggeber“ gibt es ein goldenes Euro-Zeichen (standardmäßig aktiv). Ein Klick macht es grau und durchgestrichen, der Auftrag wird dann nicht abgerechnet.
- Der Status „Bezahlung offen“ entfällt. „Abgeschlossen“ bei aktivem Euro-Zeichen bedeutet: Der Auftrag kommt in „Offene Zahlungen“.
- Ein Auftrag erscheint erst in „Offene Zahlungen“ (auch bei den Sensoren), wenn keine Platte mehr offen ist.
- Neues Feld `bill` pro Auftrag.

## 0.12.0
- Neu: Ein Auftrag kann mehrere Druckplatten haben. Oben bleiben Auftrag, Auftraggeber, Link und Pfad, darunter gibt es pro Platte einen Reiter (Dauer, Material, Farben, Druckplatte, Start, Status). Mit „+ Platte“ und „Platte entfernen“ änderst du die Anzahl.
- „Aktuell“ listet jede offene Platte einzeln („Name · Platte 1/3“). „Alle“ und „Offene Zahlungen“ zeigen jeden Auftrag nur einmal mit der Gesamtsumme.
- „Bezahlt“ markiert alle Platten eines Auftrags, die auf „Bezahlung offen“ stehen. Löschen entfernt den ganzen Auftrag.
- Neuer Websocket-Befehl `druckauftraege/save_project`. Sensoren zeigen „Name · Platte i/n“. Backup und Import behalten die Zuordnung.

## 0.11.3
- Auftrag: Die Hinweiszeilen bei der Farbauswahl sind entfernt („Bambu Lab …, nur Farben auf Lager“, „Noch keine Farbe gewählt …“, „Mit der Maus über einen Farbpunkt …“). Der Name der Farbe erscheint beim Darüberfahren weiterhin unter den Punkten.

## 0.11.2
- Einstellungen: „Speichern“ steht ganz unten, unter „Backups“. Es speichert weiterhin Strom und Filament.

## 0.11.1
- Auftrag: „Eigene Farbe“ ist jetzt eine Taste „+ Eigene Farbe“ rechts auf Höhe der Materialauswahl (PLA, PETG, ASA, TPU). Erst nach dem Klick erscheint das Eingabefeld, nach dem Hinzufügen klappt es wieder zu.

## 0.11.0
- Aufträge: neues Feld „Info / Notizen“ ganz unten im Auftrag (mehrzeilig, bis 2000 Zeichen). Es erscheint nur, wenn man den Auftrag öffnet, nicht in der Liste. Die Notizen sind in Export/Import und im automatischen Backup enthalten.

## 0.10.3
- Einstellungen: „Strom“ und „Filament“ sind eingeklappt (Kopfzeile zeigt Strompreis bzw. Anzahl der Filamente). Gespeichert wird weiterhin alles zusammen mit „Speichern“, auch wenn ein Bereich zugeklappt ist.
- Lager: Das „−“ oben ist rot, damit man es vom „+“ unterscheidet.

## 0.10.2
- Einstellungen: „Datensicherung“ und „Automatisches Backup“ stehen jetzt gemeinsam unter der eingeklappten Kategorie „Backups“. Beide Bereiche darin sind ebenfalls eingeklappt.

## 0.10.1
- Lager: Plus/Minus heißen jetzt „Filament hinzufügen“ und „Filament austragen“ (Titel, Buttons, Tooltips).

## 0.10.0
- Das „+“ oben (neuer Auftrag) erscheint nur noch bei „Druckaufträge“.
- Lager: „+“ zum Einlagern. Eingabe: Farbnummer und Anzahl. Ist die Nummer bekannt, werden Filamentart (z. B. PLA-Matt) und Farbname angezeigt und lassen sich nicht ändern, der Bestand steigt und „Auf Lager“ wird „Ja“. Ist sie unbekannt, trägst du Filamentart und Farbname ein, die Farbe wird neu angelegt.
- Lager: „−“ zum Ausbuchen. Eingabe: Farbnummer. Art und Farbname werden angezeigt, pro Klick wird genau 1 vom Bestand abgezogen, nie unter 0. Bei 0 springt „Auf Lager“ auf „Nein“.
- Lager: „1 Farbe auf Lager“ statt „1 Farben“.

## 0.9.3
- Lager: Beim Öffnen sind nur die Filamentarten (PLA, PETG, ASA, TPU) zu sehen. Die Unterkategorien erscheinen erst nach Klick auf eine Art, ein zweiter Klick klappt sie wieder zu.
- Lager: Sinkt der Vorrat auf 0 (mit „−“ oder durch Eintippen), springt „Auf Lager“ automatisch auf „Nein“.

## 0.9.2
- Lager: Unter der Überschrift steht nur noch „n Farben auf Lager“, der Zusatz „· n zum Nachbestellen“ entfällt.

## 0.9.1
- Lager: „Alle auf Lager“ und „Keine auf Lager“ entfernt.
- Lager: „+ Farbe hinzufügen“ steht ganz unten unter der Liste.
- Lager: „Nachbestellen“ steht oben rechts auf Höhe der Überschrift „Lager“, unter den Symbolen.

## 0.9.0
- PETG HF mit allen 14 Farben und Nummern (33100 bis 33801) als Unterkategorie „HF“ unter PETG, im Lager und im Auftrag. Das Filament „PETG-HF“ wird einmalig in den Einstellungen angelegt (Preis und Watt wie PETG).
- Steht bei einer Farbe „ohne Nummer“, lässt es sich anklicken und die Nummer eintragen. Sie muss eindeutig sein (sonst Meldung „… schon angelegt“). Bestand und Nachbestellen bleiben erhalten. „Original wiederherstellen“ entfernt die Nummer wieder.
- Nummern für Farben ohne Werksnummer sind Teil von Export/Import und automatischem Backup.

## 0.8.1
- Farben sind im Lager und im Auftrag nach Farbton sortiert: Rot, Orange, Gelb, Grün, Blau, Lila, Rosa, danach Weiß/Grau/Schwarz von hell nach dunkel. Gilt auch für eigene Farben.

## 0.8.0
- Lager: Suchfeld oben. Sucht in allen Filamentarten nach Farbnummer oder Name (Umlaute egal, z. B. „grun“ findet „Grün“).
- Lager: Farbnamen lassen sich ändern (Stift-Symbol). Die Änderung gilt auch im Auftrag, in der Übersicht und in bestehenden Aufträgen. „Originalname“ stellt den Namen wieder her.
- Lager: eigene Farben hinzufügen („+ Farbe hinzufügen“) mit Name, Nummer und Farbe. Eigene Farben lassen sich bearbeiten und löschen.
- Farbnummern sind eindeutig: Ist eine Nummer schon vergeben, kommt die Meldung „Die Farbe mit der Nummer … ist schon angelegt“ (auch vom Backend geprüft).
- Eigene Farben und umbenannte Namen sind Teil von Export/Import und automatischem Backup.

## 0.7.0
- Einstellungen: „Datensicherung“ und „Automatisches Backup“ sind eingeklappt (Klick zum Öffnen, Kopfzeile zeigt den Status).
- Filament: Unterkategorien (z. B. PLA-Wood) sind pro Art unter „Unterkategorien (n)“ eingeklappt.
- Alle Filamentarten aus dem Lager sind angelegt (einmalig, mit Preis und Watt der Hauptart): PLA-Basic, -Matt, -Pure, -Translucent, -Wood, -Glow, -Metal, -CF, -Galaxy, PETG-Basic, -Matt, -Translucent, TPU und TPU-90A. TPU ist mit 35 €/kg und 120 W vorbelegt (Schätzwert).
- Wählst du im Auftrag eine Farbe aus einem Reiter, wird mit dem Preis dieser Unterkategorie gerechnet.

## 0.6.0
- Neuer Reiter „Lager“ (Kiste) zwischen Euro und Einstellungen. Bestand pro Farbe: Auf Lager (Ja/Nein), Vorrat (Anzahl), Nachbestellen (Ja/Nein). Der erste Punkt „Nachbestellen“ listet sofort alle Farben mit Nachbestellen = Ja.
- Kategorien: PLA (Basic, Matt, Pure, Translucent, Wood, Glow, Metal, CF, Galaxy), PETG (Basic, Matt, Translucent), ASA, TPU (TPU 90A), alle mit deutschen Farbnamen und Bambu-Nummer. PETG HF entfällt.
- Knöpfe „Alle auf Lager“ / „Keine auf Lager“ je Unterkategorie.
- Im Auftrag stehen bei Bambu-Materialien nur noch Farben zur Auswahl, die auf Lager sind (eigene Farbe weiterhin möglich).
- Lagerbestand ist im Backup (Export, Import, FTP) enthalten.
- Neuer Sensor „Filament nachbestellen“ (Anzahl, Attribut farben) für Automationen.
- Einstellungen: Vorschlag „TPU“ unter „Neues Filament“.

## 0.5.0
- Neu: Automatisches Backup auf einen FTP-Server (NAS). In den Einstellungen unter „Automatisches Backup auf FTP / NAS“: Server, Port, Benutzer, Passwort, Zielordner, FTP oder FTPS, täglich oder wöchentlich (montags) zur gewählten Uhrzeit, Anzahl aufzubewahrender Backups (ältere werden gelöscht).
- Buttons „Verbindung testen“ und „Jetzt sichern“; Status des letzten Backups wird angezeigt.
- Backup-Dateien: druckauftraege-backup-JJJJ-MM-TT_HHMM.json, einspielbar über „Backup einspielen“.
- Neue Websocket-Befehle backup_save, backup_test, backup_run (nur Admin). Das Passwort wird nie an das Panel zurückgegeben.

## 0.4.0
- Neu in den Einstellungen: Datensicherung. Backup als JSON-Datei exportieren, Datei einspielen, oder per Zwischenablage kopieren und einspielen (praktisch in der Handy-App).
- Einspielen wahlweise „Zusammenführen“ (nur Neues ergänzen, Doppelte werden übersprungen) oder „Alles ersetzen“. Einspielen nur für Administratoren.
- Neuer Websocket-Befehl druckauftraege/import (nur Admin).

## 0.3.2
- PETG: Reiter Basic (PETG Basic, 14 Farben mit Nummer), Matt (PETG Matte, 8 Farben), HF und Translucent.
- Ausgewählte Farben im Auftrag zeigen Punkt, Name und Nummer (Startseite weiterhin nur Punkte).
- Einstellungen: Preis und Watt pro Art (PLA, PETG, ASA) und optional pro Unterkategorie, z. B. PLA-Basic, PLA-Matt, PLA-Wood. Ohne eigenen Eintrag gilt der Wert der Art. Vorschlags-Chips im Bereich „Neues Filament“.

## 0.3.1
- Farben werden nur noch als Farbpunkte angezeigt; Name und Nummer erscheinen beim Darüberfahren (in der Auswahl auch beim Antippen als Zeile unter den Punkten).
- Farbnamen auf Deutsch.
- PLA-Wood, PLA-Glow und PLA-Transl. sind jetzt Reiter unter PLA (Wood, Glow, Translucent). Der Preis richtet sich nach dem Reiter der zuletzt gewählten Farbe.
- PETG mit Bambu-Farben (Reiter Basic = PETG HF, Translucent), ASA mit den sechs ASA-Farben. Alle mit Farbnummer.

## 0.3.0
- Einstellungen: Filament-Karten sind eingeklappt (Name, Kilopreis, Watt als Zusammenfassung); Klick öffnet Eingabe und „Filament löschen“. Gleiches für „Neues Filament“.
- Aufträge: Farbauswahl mit Original-Farben von Bambu Lab inkl. Farbnummer. PLA mit Kategorien Basic und Matt, mehrere Farben pro Auftrag (max. 8), eigene Farbe weiterhin möglich. Andere Materialien: allgemeine Farbliste.
- Farben (Punkte, Name, Nummer) erscheinen in der Auftragsliste und im Banner „Druckt gerade“.
- Alte Aufträge mit Textfarbe bleiben lesbar.

## 0.2.0
- Auftragskarten höher, Auftraggeber oben rechts und groß, jede Person in eigener Farbe
- Offene Zahlungen: Namen oben, Klick filtert auf die Person
- Stromkosten über Preis pro kWh und Watt je Filament
- Filamente hinzufügen und löschen, Pfad zur Datei, Druckplatte (Platte 1 bis 8), Link- und Pfad-Knöpfe
- Figur-Symbol, Listen- und Euro-Symbol getauscht, Bild für „Geräte & Dienste“, Dashboard-Karte

## 0.1.0
- Erste Version: Aufträge, Status, Kostenberechnung, Einstellungen, Seitenleiste
