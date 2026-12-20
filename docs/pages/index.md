# Viridian Origins

Viridian Origins is a remake of the [Origins](https://github.com/apace100/origins-fabric) mod for Minecraft 26.4 on Fabric. Datapacks made for Origins 1.20 load and work the same way in Viridian.

These docs cover **only what Viridian adds or changes**. For everything else, like the origin and layer formats, the `origins:` and `apoli:` power types, actions, conditions and data types, use the original docs:

**[Origins documentation](https://origins.readthedocs.io/en/latest/)**

## What's here

* **[Datapack additions in Viridian 1.6.2](changes/datapacks.md)** cover credits, synced assets, player spawn conditions and key press powers.
* **[Power types](types/power_types/index.md)**: new power types under the `viridian:` namespace, such as mob behavior, movement, player model changes, transformation and paranoia effects.
* **[Action types](types/entity_action_types/index.md)**: new entity and bi-entity actions.
* **[Adjusted powers](changes/adjusted_powers.md)**: built-in origin powers that behave differently from Origins 1.20, and why.
* **[Phasing](changes/phasing.md)**: new optional fields for the phasing power, and the third person camera while phasing.
* **[Other behavior changes](changes/behavior.md)**: other differences from Origins that a server may notice.
* **[Commands](misc/commands.md)**, **[Configuration](misc/configuration.md)** and **[Permissions](misc/permissions.md)**: new commands, config options and LuckPerms nodes.
* **[Pehkui compatibility](misc/pehkui.md)**: Viridian has a built-in port of Pehkui, so packs that use `pehkui:` scale types keep working.

## The `viridian:` namespace

Everything Viridian adds uses the `viridian:` namespace, for example `viridian:passive_mob`. The original `origins:` and `apoli:` types only get new fields in rare cases, like [phasing](changes/phasing.md). Those fields are optional, and leaving them out keeps the original behavior.

!!! warning
    A datapack that uses a `viridian:` type only works on Viridian Origins. The original Origins mod will report the type as unknown and skip the power.

New features are opt-in. A world, datapack or config that doesn't use them behaves the same as on Origins.

## Tools

The [Viridian VS Code extension](https://github.com/IDontCaramel/viridian-tools/releases) checks datapack files as you write them. It knows every `origins:`, `apoli:` and `viridian:` type, gives completions and hover docs, and marks Viridian-only types.

The [Viridian Workshop](https://idontcaramel.github.io/viridian-tools/workshop/) lets you create and edit datapacks in your browser, then download them as a zip. Files and drafts stay in your browser.

[Custom dimensions](misc/dimensions.md) covers copied worlds, tiled structures and travel in Viridian 1.4.0.
