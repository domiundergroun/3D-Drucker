"""Druckaufträge: Verwaltung von 3D-Druck-Aufträgen mit Kostenberechnung."""
from __future__ import annotations

from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .backup import BackupManager
from .const import DOMAIN, PANEL_FILE, STATIC_URL, VERSION
from .store import DruckStore
from .websocket import async_register_websocket

PLATFORMS = ["sensor"]


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    domain_data = hass.data.setdefault(DOMAIN, {})

    store = DruckStore(hass)
    await store.async_load()
    domain_data["store"] = store
    manager = BackupManager(hass, store)
    domain_data["backup"] = manager
    manager.async_start()

    if not domain_data.get("registered"):
        await hass.http.async_register_static_paths(
            [StaticPathConfig(STATIC_URL, str(Path(__file__).parent / "frontend"), False)]
        )
        async_register_websocket(hass)
        # Karte „custom:druckauftraege-card“ automatisch in jedem Dashboard verfügbar machen
        frontend.add_extra_js_url(hass, f"{STATIC_URL}/{PANEL_FILE}?v={VERSION}")
        domain_data["registered"] = True

    await panel_custom.async_register_panel(
        hass,
        webcomponent_name="druckauftraege-panel",
        frontend_url_path=DOMAIN,
        module_url=f"{STATIC_URL}/{PANEL_FILE}?v={VERSION}",
        sidebar_title="Druckaufträge",
        sidebar_icon="mdi:printer-3d-nozzle",
        require_admin=False,
    )

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        frontend.async_remove_panel(hass, DOMAIN)
        if (manager := hass.data[DOMAIN].pop("backup", None)) is not None:
            manager.async_stop()
        hass.data[DOMAIN].pop("store", None)
    return unloaded
