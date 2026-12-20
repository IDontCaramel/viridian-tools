# Viridian Origins

Viridian Origins runs Origins 1.20 datapacks on Minecraft 26.4 with Fabric. Use the [Origins documentation](https://origins.readthedocs.io/en/latest/) for standard formats and types. These pages cover what Viridian adds.

## Making datapacks

* [Datapack additions](changes/datapacks.md) covers credits, synced assets, spawn conditions and key press powers.
* Browse [power types](types/power_types/index.md) and [action types](types/entity_action_types/index.md).
* Customize [phasing](changes/phasing.md) or create [custom dimensions](misc/dimensions.md).
* Use [Pehkui scaling](misc/pehkui.md) without installing Pehkui.

!!! warning
    Types in the `viridian:` namespace require Viridian. Original Origins skips powers that use unknown types.

## Server reference

[Commands](misc/commands.md) · [Configuration](misc/configuration.md) · [Permissions](misc/permissions.md)

## Tools

The [Viridian VS Code extension](https://github.com/IDontCaramel/viridian-tools/releases) checks datapack files as you write them. It knows every `origins:`, `apoli:` and `viridian:` type, gives completions and hover docs, and marks Viridian-only types.

The [Viridian Workshop](https://idontcaramel.github.io/viridian-tools/workshop/) lets you create and edit datapacks in your browser, then download them as a zip. Files and drafts stay in your browser.
