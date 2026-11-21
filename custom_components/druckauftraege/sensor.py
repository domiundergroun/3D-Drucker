"""Sensoren für Automationen und Dashboards."""
from __future__ import annotations

from datetime import datetime, timedelta
from typing import Any

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.util import dt as dt_util

from .const import DOMAIN
from .logic import end_dt, start_dt, summary
from .store import DruckStore


async def async_setup_entry(
    hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    store: DruckStore = hass.data[DOMAIN]["store"]
    async_add_entities(
        [
            OpenPaymentsSensor(store, entry),
            CurrentOrdersSensor(store, entry),
            NextPrintSensor(store, entry),
            RunningPrintSensor(store, entry),
            ReorderSensor(store, entry),
        ]
    )


class _Base(SensorEntity):
    _attr_has_entity_name = True
    _attr_should_poll = False
    _tick = False  # True: zusätzlich jede Minute neu berechnen (zeitabhängig)

    def __init__(self, store: DruckStore, entry: ConfigEntry, key: str, name: str) -> None:
        self._store = store
        self._attr_unique_id = f"{entry.entry_id}_{key}"
        self._attr_name = name
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)}, name="Druckaufträge", manufacturer="Eigenbau"
        )

    @callback
    def _refresh(self) -> None:
        self.async_write_ha_state()

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self._store.async_add_listener(self._refresh))
        if self._tick:
            self.async_on_remove(
                async_track_time_interval(self.hass, lambda _now: self._refresh(), timedelta(minutes=1))
            )

    @property
    def _sum(self) -> dict[str, Any]:
        return summary(self._store.orders, self._store.settings)


def _aware(naive: datetime | None) -> datetime | None:
    return naive.replace(tzinfo=dt_util.DEFAULT_TIME_ZONE) if naive else None


class OpenPaymentsSensor(_Base):
    _attr_icon = "mdi:cash-clock"
    _attr_native_unit_of_measurement = "EUR"
    _attr_device_class = SensorDeviceClass.MONETARY
    _attr_suggested_display_precision = 2

    def __init__(self, store: DruckStore, entry: ConfigEntry) -> None:
        super().__init__(store, entry, "open_payments", "Offene Zahlungen")

    @property
    def native_value(self) -> float:
        return self._sum["open_total"]

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        s = self._sum
        return {"anzahl_auftraege": s["open_count"], "pro_person": s["per_person"]}


class CurrentOrdersSensor(_Base):
    _attr_icon = "mdi:printer-3d"

    def __init__(self, store: DruckStore, entry: ConfigEntry) -> None:
        super().__init__(store, entry, "current_orders", "Aktuelle Aufträge")

    @property
    def native_value(self) -> int:
        return len(self._sum["current"])

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        cur = self._sum["current"]
        return {
            "auftraege": [f"{o['label']} ({o['client']})" for o in cur],
            "ohne_starttermin": sum(1 for o in cur if not o["start"]),
        }


class NextPrintSensor(_Base):
    _attr_icon = "mdi:calendar-clock"
    _attr_device_class = SensorDeviceClass.TIMESTAMP
    _tick = True

    def __init__(self, store: DruckStore, entry: ConfigEntry) -> None:
        super().__init__(store, entry, "next_print", "Nächster Druck")

    def _next(self) -> dict[str, Any] | None:
        now = dt_util.now()
        upcoming = [
            o for o in self._sum["current"] if o["start"] and _aware(start_dt(o)) > now
        ]
        return min(upcoming, key=lambda o: o["start"], default=None)

    @property
    def native_value(self) -> datetime | None:
        nxt = self._next()
        return _aware(start_dt(nxt)) if nxt else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        nxt = self._next()
        return {"auftrag": nxt["label"], "auftraggeber": nxt["client"]} if nxt else {}


class RunningPrintSensor(_Base):
    """Name des Auftrags, der laut Starttermin und Dauer gerade druckt."""

    _attr_icon = "mdi:printer-3d-nozzle"
    _tick = True

    def __init__(self, store: DruckStore, entry: ConfigEntry) -> None:
        super().__init__(store, entry, "running_print", "Druckt gerade")

    def _running(self) -> dict[str, Any] | None:
        now = dt_util.now()
        for o in self._sum["current"]:
            if o["start"] and _aware(start_dt(o)) <= now < _aware(end_dt(o)):
                return o
        return None

    @property
    def native_value(self) -> str:
        run = self._running()
        return run["label"] if run else "Kein Druck"

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        run = self._running()
        if not run:
            return {}
        return {"auftraggeber": run["client"], "fertig_um": _aware(end_dt(run)).isoformat()}


class ReorderSensor(_Base):
    _attr_icon = "mdi:package-variant-closed-plus"

    def __init__(self, store: DruckStore, entry: ConfigEntry) -> None:
        super().__init__(store, entry, "reorder", "Filament nachbestellen")

    def _items(self) -> list[dict[str, Any]]:
        return [v for v in self._store.inventory.values() if v["r"]]

    @property
    def native_value(self) -> int:
        return len(self._items())

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {"farben": sorted(v["l"] for v in self._items() if v["l"])}
