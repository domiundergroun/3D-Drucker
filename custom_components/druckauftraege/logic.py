"""Reine Logik ohne Home-Assistant-Abhängigkeit (Kosten, Validierung, Zusammenfassung)."""
from __future__ import annotations

import re
from copy import deepcopy
from datetime import datetime, timedelta
from typing import Any

from .const import DEFAULT_SETTINGS, STATUSES


HEX_RE = re.compile(r"^#[0-9a-fA-F]{6}$")


def clean_colors(raw: Any) -> list[dict[str, str]]:
    """Farben eines Auftrags: Liste aus Name (n), Farbnummer (c), Farbwert (h), Kategorie (t)."""
    out: list[dict[str, str]] = []
    if not isinstance(raw, list):
        return out
    for item in raw[:12]:
        if not isinstance(item, dict):
            continue
        name = str(item.get("n", "")).strip()[:40]
        if not name:
            continue
        hex_value = str(item.get("h", "")).strip()
        out.append(
            {
                "n": name,
                "c": str(item.get("c", "")).strip()[:12],
                "h": hex_value if HEX_RE.match(hex_value) else "",
                "t": str(item.get("t", "")).strip()[:20],
            }
        )
    return out


def merge_settings(raw: dict[str, Any] | None, strict: bool = False) -> dict[str, Any]:
    """Einstellungen prüfen und mit Standardwerten auffüllen.

    Aufbau: kwh (€ pro kWh), prices (€ pro kg je Filament), watts (Watt je Filament).
    Alte Einstellungen mit "power" (€ pro Stunde) werden in Watt umgerechnet,
    damit sich bestehende Beträge nicht ändern.

    strict=False (Laden aus dem Speicher): ungültige Einträge werden übersprungen.
    strict=True (Eingabe vom Panel): ungültige Einträge lösen ValueError aus.
    """
    out = deepcopy(DEFAULT_SETTINGS)
    if not raw:
        return out

    kwh_in = raw.get("kwh")
    if kwh_in is not None:
        try:
            out["kwh"] = max(0.0, float(kwh_in))
        except (TypeError, ValueError) as err:
            if strict:
                raise ValueError("Ungültiger Strompreis pro kWh") from err
    legacy_power = raw.get("power") if kwh_in is None else None

    prices_raw = raw.get("prices")
    if isinstance(prices_raw, dict):
        prices: dict[str, float] = {}
        seen: set[str] = set()
        for name, value in prices_raw.items():
            name = str(name).strip()[:40]
            if not name:
                if strict:
                    raise ValueError("Filament ohne Namen")
                continue
            if name.lower() in seen:
                if strict:
                    raise ValueError(f"Filament „{name}“ ist doppelt vorhanden")
                continue
            try:
                price = max(0.0, float(value))
            except (TypeError, ValueError) as err:
                if strict:
                    raise ValueError(f"Ungültiger Preis für „{name}“") from err
                continue
            seen.add(name.lower())
            prices[name] = round(price, 4)
        if prices:
            out["prices"] = prices
        elif strict:
            raise ValueError("Mindestens ein Filament wird benötigt")

    watts_raw = raw.get("watts") if isinstance(raw.get("watts"), dict) else {}
    watts_in = {str(k).strip(): v for k, v in watts_raw.items()}
    watts: dict[str, float] = {}
    for name in out["prices"]:
        value = watts_in.get(name)
        if value is None:
            if strict:
                raise ValueError(f"Leistung (Watt) für „{name}“ fehlt")
            if legacy_power is not None and out["kwh"] > 0:
                try:
                    value = float(legacy_power) / out["kwh"] * 1000
                except (TypeError, ValueError):
                    value = None
            if value is None:
                value = DEFAULT_SETTINGS["watts"].get(name, 120.0)
        try:
            watts[name] = round(max(0.0, float(value)), 1)
        except (TypeError, ValueError) as err:
            if strict:
                raise ValueError(f"Ungültige Watt-Zahl für „{name}“") from err
            watts[name] = DEFAULT_SETTINGS["watts"].get(name, 120.0)
    out["watts"] = watts
    return out


LAGER_FILAMENTS = [
    "PLA-Basic", "PLA-Matt", "PLA-Pure", "PLA-Translucent", "PLA-Wood", "PLA-Glow", "PLA-Metal", "PLA-CF", "PLA-Galaxy",
    "PETG-Basic", "PETG-HF", "PETG-Matt", "PETG-Translucent", "TPU", "TPU-90A",
]
_ALIASES = {"pla-translucent": "pla-transl"}


def add_lager_filaments(settings: dict[str, Any], names: list[str] | None = None) -> bool:
    """Fehlende Filamentarten aus dem Lager mit den Werten der Hauptart anlegen. True = etwas geändert."""
    prices, watts = settings["prices"], settings["watts"]
    have = {n.lower() for n in prices}
    changed = False
    for name in (names or LAGER_FILAMENTS):
        if name.lower() in have or _ALIASES.get(name.lower()) in have:
            continue
        parent = name.split("-")[0]
        prices[name] = prices.get(parent, 35.0)  # TPU: Schätzwert, bitte anpassen
        watts[name] = watts.get(parent, 120.0)
        have.add(name.lower())
        changed = True
    return changed


def clean_inventory_item(raw: Any) -> dict[str, Any] | None:
    """Lagerbestand einer Farbe. None = Standardwert (nicht auf Lager, 0, nicht nachbestellen)."""
    if not isinstance(raw, dict):
        return None
    try:
        qty = int(raw.get("q", 0))
    except (TypeError, ValueError):
        qty = 0
    item = {
        "s": bool(raw.get("s")),
        "q": min(max(qty, 0), 9999),
        "r": bool(raw.get("r")),
        "l": str(raw.get("l", ""))[:80],
    }
    if not item["s"] and not item["r"] and item["q"] == 0:
        return None
    return item


def clean_inventory_key(key: Any) -> str:
    if not isinstance(key, str) or not 1 <= len(key) <= 120 or re.search(r"[\x00-\x1f]", key):
        raise ValueError("Ungültiger Lager-Schlüssel")
    return key


def clean_inventory(raw: Any) -> dict[str, dict[str, Any]]:
    """Ganzes Lager prüfen (für Import). Ungültige Einträge werden übersprungen."""
    out: dict[str, dict[str, Any]] = {}
    if not isinstance(raw, dict):
        return out
    for key, value in list(raw.items())[:1000]:
        try:
            k = clean_inventory_key(key)
        except ValueError:
            continue
        item = clean_inventory_item(value)
        if item:
            out[k] = item
    return out


CATALOG_BASES = ("PLA", "PETG", "ASA", "TPU")


def clean_catalog(raw: Any, strict: bool = False) -> dict[str, Any]:
    """Eigene Farben und umbenannte Farben im Lager.

    custom: [{base, t, n, c, h}] - die Farbnummer c muss eindeutig sein.
    names:  {Lager-Schlüssel: neuer Name}
    codes:  {Lager-Schlüssel: Farbnummer} für Farben, die ab Werk keine Nummer haben
    strict=True (Speichern im Panel) wirft ValueError, sonst (Import) werden Fehler übersprungen.
    """
    out: dict[str, Any] = {"custom": [], "names": {}, "codes": {}}
    if not isinstance(raw, dict):
        return out
    seen: set[str] = set()
    for item in (raw.get("custom") or [])[:300]:
        try:
            if not isinstance(item, dict):
                raise ValueError("Ungültige Farbe")
            base = str(item.get("base", ""))
            name = str(item.get("n", "")).strip()[:40]
            code = str(item.get("c", "")).strip()[:12]
            tab = str(item.get("t", "")).strip()[:40]
            hexv = str(item.get("h", "")).strip()
            if base not in CATALOG_BASES or not tab:
                raise ValueError("Ungültige Filamentart")
            if not name:
                raise ValueError("Der Farbname fehlt")
            if not code or re.search(r"[^0-9A-Za-z\-_.]", code):
                raise ValueError("Die Farbnummer fehlt oder ist ungültig")
            if not re.fullmatch(r"#[0-9a-fA-F]{6}", hexv):
                hexv = "#888888"
            if code.lower() in seen:
                raise ValueError(f"Die Farbnummer {code} ist schon angelegt")
            seen.add(code.lower())
            out["custom"].append({"base": base, "t": tab, "n": name, "c": code, "h": hexv.lower()})
        except ValueError:
            if strict:
                raise
    codes = raw.get("codes")
    if isinstance(codes, dict):
        for key, value in list(codes.items())[:1000]:
            try:
                k = clean_inventory_key(key)
                v = str(value).strip()[:12]
                if not v or re.search(r"[^0-9A-Za-z\-_.]", v):
                    raise ValueError("Die Farbnummer fehlt oder ist ungültig")
                if v.lower() in seen:
                    raise ValueError(f"Die Farbnummer {v} ist schon angelegt")
            except ValueError:
                if strict:
                    raise
                continue
            seen.add(v.lower())
            out["codes"][k] = v
    names = raw.get("names")
    if isinstance(names, dict):
        for key, value in list(names.items())[:1000]:
            try:
                k = clean_inventory_key(key)
            except ValueError:
                continue
            v = str(value).strip()[:40]
            if v:
                out["names"][k] = v
    return out


def clean_order(raw: dict[str, Any], settings: dict[str, Any]) -> dict[str, Any]:
    """Eingabe prüfen und bereinigen. Wirft ValueError bei ungültigen Werten."""
    name = str(raw.get("name", "")).strip()
    client = str(raw.get("client", "")).strip()
    if not name or not client:
        raise ValueError("Auftrag und Auftraggeber sind Pflicht")
    try:
        dur = int(raw.get("dur", 0))
    except (TypeError, ValueError) as err:
        raise ValueError("Ungültige Dauer") from err
    if dur <= 0:
        raise ValueError("Dauer muss größer als 0 sein")
    mat = raw.get("mat")
    if mat not in settings["prices"]:
        raise ValueError("Unbekanntes Material")
    try:
        grams = max(0.0, float(raw.get("grams", 0)))
    except (TypeError, ValueError) as err:
        raise ValueError("Ungültige Materialmenge") from err
    status = raw.get("status", "offen")
    if status not in STATUSES:
        raise ValueError("Unbekannter Status")
    start = raw.get("start") or None
    if start is not None:
        try:
            datetime.fromisoformat(str(start))
        except ValueError as err:
            raise ValueError("Ungültiger Starttermin") from err
        start = str(start)[:16]
    try:
        group = int(raw.get("group") or 0) or None
    except (TypeError, ValueError):
        group = None
    colors = clean_colors(raw.get("colors"))
    color_text = ", ".join(c["n"] for c in colors) or str(raw.get("color", "")).strip() or "weiß"
    return {
        "name": name,
        "client": client,
        "link": str(raw.get("link", "")).strip(),
        "path": str(raw.get("path", "")).strip(),
        "plate": str(raw.get("plate", "")).strip()[:40],
        "notes": str(raw.get("notes", "")).strip()[:2000],
        "group": group,
        "bill": raw.get("bill", True) is not False,
        "ready": raw.get("ready", False) is True,
        "dur": dur,
        "mat": mat,
        "color": color_text,
        "colors": colors,
        "grams": round(grams, 2),
        "status": status,
        "start": start,
    }


def cost_parts(order: dict[str, Any], settings: dict[str, Any]) -> dict[str, float]:
    """Kosten = Stunden × Watt / 1000 × Preis je kWh + Gramm / 1000 × Kilopreis."""
    strom = order["dur"] / 60 * settings["watts"].get(order["mat"], 0.0) / 1000 * settings["kwh"]
    material = order["grams"] / 1000 * settings["prices"].get(order["mat"], 0.0)
    return {"strom": strom, "material": material, "sum": strom + material}


def start_dt(order: dict[str, Any]) -> datetime | None:
    """Starttermin als naive lokale Zeit."""
    return datetime.fromisoformat(order["start"]) if order.get("start") else None


def end_dt(order: dict[str, Any]) -> datetime | None:
    start = start_dt(order)
    return start + timedelta(minutes=order["dur"]) if start else None


def group_of(order: dict[str, Any]) -> int:
    """Ein Auftrag kann aus mehreren Platten bestehen. Jede Platte ist ein eigener Eintrag,
    alle Platten eines Auftrags teilen sich die Gruppen-Nummer (bei alten Einträgen die eigene id)."""
    return order.get("group") or order["id"]


def plate_labels(orders: list[dict[str, Any]]) -> dict[int, str]:
    """id -> Anzeigename, bei mehreren Platten mit „· Platte 2/3“."""
    groups: dict[int, list[dict[str, Any]]] = {}
    for o in sorted(orders, key=lambda x: x["id"]):
        groups.setdefault(group_of(o), []).append(o)
    out: dict[int, str] = {}
    for plates in groups.values():
        for i, o in enumerate(plates, 1):
            out[o["id"]] = o["name"] if len(plates) == 1 else f"{o['name']} · Platte {i}/{len(plates)}"
    return out


def summary(orders: list[dict[str, Any]], settings: dict[str, Any]) -> dict[str, Any]:
    """Werte für Sensoren."""
    labels = plate_labels(orders)
    # Ein Auftrag steht erst unter „Offene Zahlungen“, wenn keine Platte mehr offen ist
    unfinished = {group_of(o) for o in orders if o["status"] == "offen"}
    pay = [o for o in orders if o["status"] == "pay" and group_of(o) not in unfinished]
    per_person: dict[str, float] = {}
    for o in pay:
        per_person[o["client"]] = per_person.get(o["client"], 0.0) + cost_parts(o, settings)["sum"]
    current = [dict(o, label=labels[o["id"]]) for o in orders if o["status"] == "offen"]
    return {
        "open_total": round(sum(per_person.values()), 2),
        "open_count": len({group_of(o) for o in pay}),
        "per_person": {k: round(v, 2) for k, v in sorted(per_person.items())},
        "current": current,
    }
