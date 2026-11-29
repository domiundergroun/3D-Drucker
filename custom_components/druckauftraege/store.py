"""Speicherung der Aufträge und Einstellungen in .storage."""
from __future__ import annotations

from collections.abc import Callable
from copy import deepcopy
from typing import Any

from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.storage import Store

from .const import DEFAULT_SETTINGS, EVENT_UPDATED, STATUSES
from .backup import DEFAULT_BACKUP, clean_backup_config, public_backup
from .logic import add_lager_filaments, clean_catalog, clean_inventory, group_of, clean_inventory_item, clean_inventory_key, clean_order, merge_settings

STORAGE_VERSION = 1
STORAGE_KEY = "druckauftraege"


class DruckStore:
    """Hält alle Daten im Speicher und schreibt sie verzögert auf die Platte."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self._store: Store = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self.orders: list[dict[str, Any]] = []
        self.settings: dict[str, Any] = deepcopy(DEFAULT_SETTINGS)
        self.backup: dict[str, Any] = deepcopy(DEFAULT_BACKUP)
        self.inventory: dict[str, dict[str, Any]] = {}
        self.catalog: dict[str, Any] = {"custom": [], "names": {}, "codes": {}}
        self.migrated: list[str] = []
        self._next_id = 1
        self._listeners: list[CALLBACK_TYPE] = []

    async def async_load(self) -> None:
        data = await self._store.async_load()
        if not data:
            self._migrate()
            return
        self.settings = merge_settings(data.get("settings"))
        self.orders = [{"path": "", "plate": "", "notes": "", "colors": [], **o} for o in data.get("orders", [])]
        self.inventory = clean_inventory(data.get("inventory"))
        self.catalog = clean_catalog(data.get("catalog"))
        if isinstance(data.get("backup"), dict):
            self.backup = {**deepcopy(DEFAULT_BACKUP), **data["backup"]}
        self.migrated = [str(x) for x in data.get("migrated", [])]
        self._next_id = int(data.get("next_id", max([o["id"] for o in self.orders], default=0) + 1))
        self._migrate()

    def _migrate(self) -> None:
        """Einmalige Anpassungen alter Daten."""
        for flag, names in (("lager_filaments", None), ("petg_hf", ["PETG-HF"])):
            if flag not in self.migrated:
                self.migrated.append(flag)
                add_lager_filaments(self.settings, names)
                self._store.async_delay_save(self._data_to_save, 1)

    def _data_to_save(self) -> dict[str, Any]:
        return {
            "orders": self.orders,
            "settings": self.settings,
            "backup": self.backup,
            "inventory": self.inventory,
            "catalog": self.catalog,
            "migrated": self.migrated,
            "next_id": self._next_id,
        }

    def as_dict(self) -> dict[str, Any]:
        return {
            "orders": self.orders,
            "settings": self.settings,
            "inventory": self.inventory,
            "catalog": self.catalog,
            "backup": public_backup(self.backup),
        }

    def export_dict(self) -> dict[str, Any]:
        """Nur Nutzdaten (ohne Backup-Zugangsdaten)."""
        return {"settings": self.settings, "orders": self.orders, "inventory": self.inventory, "catalog": self.catalog}

    @callback
    def async_add_listener(self, update: Callable[[], None]) -> CALLBACK_TYPE:
        self._listeners.append(update)

        @callback
        def remove() -> None:
            self._listeners.remove(update)

        return remove

    @callback
    def _changed(self) -> None:
        self._store.async_delay_save(
            self._data_to_save, 1
        )
        for update in list(self._listeners):
            update()
        self.hass.bus.async_fire(EVENT_UPDATED)

    @callback
    def async_save_order(self, raw: dict[str, Any]) -> dict[str, Any]:
        """Auftrag anlegen oder ändern. Wirft ValueError bei ungültigen Daten."""
        data = clean_order(raw, self.settings)
        order_id = raw.get("id")
        if order_id is None:
            data["id"] = self._next_id
            data["group"] = data["id"]
            self._next_id += 1
            self.orders.append(data)
        else:
            existing = next((o for o in self.orders if o["id"] == order_id), None)
            if existing is None:
                raise ValueError("Auftrag nicht gefunden")
            was = existing["status"]
            data["group"] = existing.get("group")
            existing.update(data)
            if data["status"] == "bad" and was != "bad":
                # Fehlerhaft: gleichen Auftrag als neuen offenen Auftrag ohne Termin anlegen
                clone = dict(data, id=self._next_id, status="offen", start=None)
                self._next_id += 1
                self.orders.append(clone)
        self._changed()
        return self.as_dict()

    @callback
    def async_save_project(self, raw: dict[str, Any]) -> dict[str, Any]:
        """Auftrag mit einer oder mehreren Platten speichern (alles oder nichts).

        raw: {group?, name, client, link, path, notes, plates: [{id?, plate, dur, mat, grams, colors, status, start}]}
        Platten ohne id werden neu angelegt, bestehende Platten, die in der Liste fehlen, werden gelöscht.
        """
        plates = raw.get("plates")
        if not isinstance(plates, list) or not plates:
            raise ValueError("Mindestens eine Platte ist nötig")
        if len(plates) > 30:
            raise ValueError("Maximal 30 Platten pro Auftrag")
        shared = {k: raw.get(k, "") for k in ("name", "client", "link", "path", "notes")}
        shared["bill"] = raw.get("bill", True)
        shared["ready"] = raw.get("ready", False)
        group = raw.get("group")
        existing = {o["id"]: o for o in self.orders if group is not None and group_of(o) == group}
        if group is not None and not existing:
            raise ValueError("Auftrag nicht gefunden")
        cleaned: list[tuple[int | None, dict[str, Any]]] = []
        for i, plate in enumerate(plates, 1):
            if not isinstance(plate, dict):
                raise ValueError("Ungültige Platte")
            try:
                data = clean_order({**plate, **shared}, self.settings)
            except ValueError as err:
                raise ValueError(f"Platte {i}: {err}" if len(plates) > 1 else str(err)) from err
            pid = plate.get("id")
            if pid is not None and pid not in existing:
                raise ValueError("Platte nicht gefunden")
            cleaned.append((pid, data))
        if len({pid for pid, _ in cleaned if pid is not None}) != len([1 for pid, _ in cleaned if pid is not None]):
            raise ValueError("Platte doppelt angegeben")
        keep = {pid for pid, _ in cleaned if pid is not None}
        self.orders = [o for o in self.orders if o["id"] not in existing or o["id"] in keep]
        new_group = group
        for pid, data in cleaned:
            if pid is not None:
                was = existing[pid]["status"]
                existing[pid].update(data, group=group)
                if data["status"] == "bad" and was != "bad":
                    clone = dict(data, id=self._next_id, group=group, status="offen", start=None)
                    self._next_id += 1
                    self.orders.append(clone)
                continue
            data["id"] = self._next_id
            self._next_id += 1
            if new_group is None:
                new_group = data["id"]
            data["group"] = new_group
            self.orders.append(data)
        for o in self.orders:  # alte Einträge ohne Gruppe bekommen sie jetzt
            if group is not None and group_of(o) == group and not o.get("group"):
                o["group"] = group
        self._changed()
        return self.as_dict()

    @callback
    def async_delete_order(self, order_id: int) -> dict[str, Any]:
        """Löscht den ganzen Auftrag, also alle Platten der Gruppe."""
        target = next((o for o in self.orders if o["id"] == order_id), None)
        if target is not None:
            group = group_of(target)
            self.orders = [o for o in self.orders if group_of(o) != group]
        self._changed()
        return self.as_dict()

    @callback
    def async_save_settings(self, raw: dict[str, Any]) -> dict[str, Any]:
        new = merge_settings(raw, strict=True)
        for name in self.settings["prices"]:
            if name not in new["prices"]:
                used = sum(1 for o in self.orders if o["mat"] == name)
                if used:
                    raise ValueError(f"„{name}“ wird noch von {used} Aufträgen verwendet")
        self.settings = new
        self._changed()
        return self.as_dict()

    @callback
    def async_import(self, raw: dict[str, Any], mode: str) -> dict[str, Any]:
        """Sicherung einspielen. mode: "replace" (alles ersetzen) oder "merge" (zusammenführen)."""
        if not isinstance(raw, dict) or not isinstance(raw.get("orders"), list):
            raise ValueError("Ungültige Sicherungsdatei")
        raw_settings = raw.get("settings") if isinstance(raw.get("settings"), dict) else None
        imported_settings = merge_settings(raw_settings)

        if mode == "replace":
            settings = imported_settings if raw_settings else deepcopy(self.settings)
            existing: list[dict[str, Any]] = []
        else:
            settings = deepcopy(self.settings)
            known = {n.lower() for n in settings["prices"]}
            for name, price in imported_settings["prices"].items():
                if name.lower() not in known:
                    settings["prices"][name] = price
                    settings["watts"][name] = imported_settings["watts"].get(name, 120.0)
            existing = list(self.orders)

        def key(o: dict[str, Any]) -> tuple:
            return (o["name"], o["client"], o["start"], o["dur"], o["mat"], o["grams"], o["plate"], o["color"], o["status"])

        seen = {key(o) for o in existing}
        cleaned: list[dict[str, Any]] = []
        skipped = 0
        for item in raw["orders"]:
            try:
                order = clean_order(item, settings)
            except (ValueError, AttributeError, TypeError):
                skipped += 1
                continue
            if key(order) in seen:
                skipped += 1
                continue
            order["_id"] = item.get("id") if isinstance(item.get("id"), int) and item.get("id") > 0 else None
            cleaned.append(order)

        if mode == "replace":
            used: set[int] = set()
            for order in cleaned:
                oid = order.pop("_id")
                if oid is not None and oid not in used:
                    order["id"] = oid
                    used.add(oid)
            next_id = max(used, default=0) + 1
            for order in cleaned:
                if "id" not in order:
                    order["id"] = next_id
                    next_id += 1
            self.orders = cleaned
            self._next_id = next_id
        else:
            gmap: dict[int, int] = {}
            for order in cleaned:
                old_id = order.pop("_id")
                old_group = order.get("group") or old_id
                order["id"] = self._next_id
                self._next_id += 1
                if old_group is not None:
                    order["group"] = gmap.setdefault(old_group, order["id"])
                self.orders.append(order)
        if "inventory" in raw:
            imported_inv = clean_inventory(raw.get("inventory"))
            if mode == "replace":
                self.inventory = imported_inv
            else:
                for key, item in imported_inv.items():
                    self.inventory.setdefault(key, item)
        if "catalog" in raw:
            imported_cat = clean_catalog(raw.get("catalog"))
            if mode == "replace":
                self.catalog = imported_cat
            else:
                codes = {c["c"].lower() for c in self.catalog["custom"]}
                for color in imported_cat["custom"]:
                    if color["c"].lower() not in codes:
                        self.catalog["custom"].append(color)
                        codes.add(color["c"].lower())
                for key, name in imported_cat["names"].items():
                    self.catalog["names"].setdefault(key, name)
                used = codes | {c.lower() for c in self.catalog["codes"].values()}
                for key, code in imported_cat["codes"].items():
                    if key not in self.catalog["codes"] and code.lower() not in used:
                        self.catalog["codes"][key] = code
                        used.add(code.lower())
        self.settings = settings
        self._changed()
        return {**self.as_dict(), "imported": len(cleaned), "skipped": skipped}

    @callback
    def async_save_backup_config(self, raw: dict[str, Any]) -> dict[str, Any]:
        self.backup = clean_backup_config(raw, self.backup)
        self._changed()
        return public_backup(self.backup)

    @callback
    def async_set_backup_status(self, last: dict[str, Any]) -> None:
        self.backup["last"] = last
        self._changed()

    @callback
    def async_save_inventory(self, items: dict[str, Any]) -> dict[str, Any]:
        """Lagerbestand ändern. Wert None oder Standardwert entfernt den Eintrag."""
        if len(items) > 500:
            raise ValueError("Zu viele Einträge auf einmal")
        cleaned = {clean_inventory_key(key): clean_inventory_item(value) for key, value in items.items()}
        for key, item in cleaned.items():
            if item is None:
                self.inventory.pop(key, None)
            else:
                self.inventory[key] = item
        if len(self.inventory) > 1000:
            raise ValueError("Zu viele Lager-Einträge")
        self._changed()
        return self.as_dict()

    @callback
    def async_save_catalog(self, raw: dict[str, Any]) -> dict[str, Any]:
        """Eigene Farben und Namen speichern. Doppelte Farbnummern werden abgelehnt."""
        self.catalog = clean_catalog(raw, strict=True)
        self._changed()
        return self.as_dict()
