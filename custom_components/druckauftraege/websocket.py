"""Websocket-Schnittstelle für das Panel."""
from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .backup import BackupError, public_backup
from .const import DOMAIN


def _store(hass: HomeAssistant, connection: Any, msg: dict[str, Any]):
    store = hass.data.get(DOMAIN, {}).get("store")
    if store is None:
        connection.send_error(msg["id"], "not_loaded", "Integration ist nicht geladen")
    return store


@callback
def async_register_websocket(hass: HomeAssistant) -> None:
    websocket_api.async_register_command(hass, ws_get)
    websocket_api.async_register_command(hass, ws_save_order)
    websocket_api.async_register_command(hass, ws_save_project)
    websocket_api.async_register_command(hass, ws_delete_order)
    websocket_api.async_register_command(hass, ws_save_settings)
    websocket_api.async_register_command(hass, ws_import)
    websocket_api.async_register_command(hass, ws_save_inventory)
    websocket_api.async_register_command(hass, ws_save_catalog)
    websocket_api.async_register_command(hass, ws_backup_save)
    websocket_api.async_register_command(hass, ws_backup_test)
    websocket_api.async_register_command(hass, ws_backup_run)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/get"})
@callback
def ws_get(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> None:
    if (store := _store(hass, connection, msg)) is not None:
        connection.send_result(msg["id"], store.as_dict())


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/save_order", vol.Required("order"): dict}
)
@callback
def ws_save_order(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> None:
    if (store := _store(hass, connection, msg)) is None:
        return
    try:
        connection.send_result(msg["id"], store.async_save_order(msg["order"]))
    except ValueError as err:
        connection.send_error(msg["id"], "invalid", str(err))


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/delete_order", vol.Required("order_id"): int}
)
@callback
def ws_delete_order(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> None:
    if (store := _store(hass, connection, msg)) is not None:
        connection.send_result(msg["id"], store.async_delete_order(msg["order_id"]))


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/save_settings", vol.Required("settings"): dict}
)
@callback
def ws_save_settings(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> None:
    if (store := _store(hass, connection, msg)) is None:
        return
    try:
        connection.send_result(msg["id"], store.async_save_settings(msg["settings"]))
    except ValueError as err:
        connection.send_error(msg["id"], "invalid", str(err))


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/import",
        vol.Required("data"): dict,
        vol.Required("mode"): vol.In(["replace", "merge"]),
    }
)
@callback
def ws_import(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> None:
    if (store := _store(hass, connection, msg)) is None:
        return
    try:
        connection.send_result(msg["id"], store.async_import(msg["data"], msg["mode"]))
    except ValueError as err:
        connection.send_error(msg["id"], "invalid", str(err))


def _manager(hass: HomeAssistant, connection: Any, msg: dict[str, Any]):
    manager = hass.data.get(DOMAIN, {}).get("backup")
    if manager is None:
        connection.send_error(msg["id"], "not_loaded", "Integration ist nicht geladen")
    return manager


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/backup_save", vol.Required("config"): dict}
)
@callback
def ws_backup_save(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> None:
    if (store := _store(hass, connection, msg)) is None or (manager := _manager(hass, connection, msg)) is None:
        return
    try:
        public = store.async_save_backup_config(msg["config"])
    except ValueError as err:
        connection.send_error(msg["id"], "invalid", str(err))
        return
    manager.async_reschedule()
    connection.send_result(msg["id"], {"backup": public, "message": "Backup-Einstellungen gespeichert"})


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/backup_test", vol.Optional("config"): dict}
)
@websocket_api.async_response
async def ws_backup_test(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> None:
    if (store := _store(hass, connection, msg)) is None or (manager := _manager(hass, connection, msg)) is None:
        return
    try:
        if "config" in msg:  # ungespeicherte Eingaben testen, ohne sie zu speichern
            from .backup import clean_backup_config, test_connection

            cfg = clean_backup_config({**msg["config"], "enabled": False}, store.backup)
            message = await hass.async_add_executor_job(test_connection, cfg)
        else:
            message = await manager.async_test()
    except (ValueError, BackupError) as err:
        connection.send_error(msg["id"], "failed", str(err))
        return
    connection.send_result(msg["id"], {"backup": public_backup(store.backup), "message": message})


@websocket_api.require_admin
@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/backup_run"})
@websocket_api.async_response
async def ws_backup_run(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> None:
    if (store := _store(hass, connection, msg)) is None or (manager := _manager(hass, connection, msg)) is None:
        return
    try:
        message = await manager.async_run()
    except BackupError as err:
        connection.send_error(msg["id"], "failed", str(err))
        return
    connection.send_result(msg["id"], {"backup": public_backup(store.backup), "message": message})


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/save_inventory", vol.Required("items"): dict}
)
@callback
def ws_save_inventory(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> None:
    if (store := _store(hass, connection, msg)) is None:
        return
    try:
        connection.send_result(msg["id"], store.async_save_inventory(msg["items"]))
    except ValueError as err:
        connection.send_error(msg["id"], "invalid", str(err))


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/save_catalog", vol.Required("catalog"): dict}
)
@callback
def ws_save_catalog(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> None:
    if (store := _store(hass, connection, msg)) is None:
        return
    try:
        connection.send_result(msg["id"], store.async_save_catalog(msg["catalog"]))
    except ValueError as err:
        connection.send_error(msg["id"], "invalid", str(err))


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/save_project", vol.Required("project"): dict}
)
@callback
def ws_save_project(hass: HomeAssistant, connection: Any, msg: dict[str, Any]) -> None:
    if (store := _store(hass, connection, msg)) is None:
        return
    try:
        connection.send_result(msg["id"], store.async_save_project(msg["project"]))
    except ValueError as err:
        connection.send_error(msg["id"], "invalid", str(err))
