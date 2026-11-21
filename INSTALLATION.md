# Druckaufträge – Home-Assistant-Integration
Version 0.2.0 (siehe CHANGELOG.md)

## Installation
1. Den Ordner `custom_components/druckauftraege` in dein Home-Assistant-Konfigurationsverzeichnis kopieren,
   sodass `config/custom_components/druckauftraege/manifest.json` existiert.
2. Home Assistant neu starten.
3. Einstellungen → Geräte & Dienste → Integration hinzufügen → „Druckaufträge“.
4. In der Seitenleiste erscheint „Druckaufträge“. Unter dem Zahnrad Strompreis und Kilopreise eintragen.

## Als Karte im Dashboard
1. Dashboard öffnen → Stift (Bearbeiten) → „+ Karte hinzufügen“ → „Druckaufträge“ wählen.
   (Falls sie nicht in der Liste steht: Browser-Cache leeren bzw. Seite mit Strg+F5 neu laden.)
2. Oder per YAML (Karte → „Im YAML-Editor bearbeiten“):

```yaml
type: custom:druckauftraege-card
max_height: 700   # optional: Höhe in Pixel, darüber scrollt die Karte
```

Tipp: In der Ansicht „Abschnitte“ die Karte auf volle Breite ziehen, dann sieht sie wie die Seitenleisten-Seite aus.

## Entitäten
- Offene Zahlungen (Summe in EUR, Attribut `pro_person`)
- Aktuelle Aufträge (Anzahl offener Aufträge)
- Nächster Druck (Zeitstempel)
- Druckt gerade (Name des laufenden Auftrags oder „Kein Druck“)
Die Entity-IDs findest du unter Einstellungen → Entitäten (Suche „Druckaufträge“).

Daten liegen in `config/.storage/druckauftraege`.

## Hinweise
- Filamente: Einstellungen → Filament. Hinzufügen, löschen und Preise ändern, dann „Speichern“.
  Ein Filament, das noch in einem Auftrag verwendet wird, lässt sich nicht löschen.
- Auftrag → „Pfad zur Datei“: Auf der Startseite erscheint ein „Pfad“-Knopf, ein Klick kopiert den Pfad
  in die Zwischenablage (Browser dürfen lokale Dateien nicht direkt öffnen).
- Web-Adresse im Feld „Link zum Objekt“: Auf der Startseite erscheint „Link“, ein Klick öffnet die Seite in einem neuen Tab.

## Stromkosten
Einstellungen → Strom: Preis pro kWh. Bei jedem Filament die durchschnittliche Leistung des Druckers in Watt.
Stromkosten = Druckdauer (Std.) × Watt ÷ 1000 × Preis pro kWh.
Bei einem Update von einer älteren Version wird der frühere Wert „€ pro Stunde“ automatisch in Watt umgerechnet
(bei 0,35 €/kWh), damit sich bestehende Beträge nicht ändern. Bitte danach eigene Werte eintragen.

## Bild in „Geräte & Dienste“
Der Ordner `custom_components/druckauftraege/brand/` enthält das 3D-Drucker-Symbol und das Logo.
Eigene Bilder von Integrationen werden ab Home Assistant 2026.3 angezeigt. Nach dem Neustart ggf. den Browser-Cache leeren (Strg+F5).
