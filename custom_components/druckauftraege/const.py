"""Konstanten für Druckaufträge."""
DOMAIN = "druckauftraege"
VERSION = "0.13.0"
STATIC_URL = "/druckauftraege_static"
PANEL_FILE = "druckauftraege-panel.js"
EVENT_UPDATED = "druckauftraege_updated"

MATERIALS = ["PLA", "PETG", "ASA", "PLA-Wood", "PLA-Glow", "PLA-Transl"]
STATUSES = ["offen", "pay", "done", "bad"]  # offen, Bezahlung offen, abgeschlossen, fehlerhaft

DEFAULT_SETTINGS = {
    "kwh": 0.35,  # € pro kWh
    "prices": {  # € pro kg Filament
        "PLA": 13.0,
        "PETG": 13.0,
        "ASA": 18.0,
        "PLA-Wood": 22.0,
        "PLA-Glow": 24.0,
        "PLA-Transl": 16.0,
    },
    "watts": {  # durchschnittliche Leistungsaufnahme des Druckers in Watt (Schätzwerte)
        "PLA": 120.0,
        "PETG": 140.0,
        "ASA": 180.0,
        "PLA-Wood": 120.0,
        "PLA-Glow": 120.0,
        "PLA-Transl": 120.0,
    },
}
