# Pehkui compatibility

Viridian has a built-in port of [Pehkui](https://modrinth.com/mod/pehkui), the mod for changing the size of entities. Datapacks made for Origins with Pehkui work without installing Pehkui.

## What works

* **Every scale type**: all of Pehkui's scale types, like `base`, `width`, `height`, `reach` and `motion`, plus `interaction_box_width` and `interaction_box_height`.
* **The `/scale` command** with every subcommand, like `/scale set pehkui:base 2 @s`.
* **`pehkui:` IDs**: scale types, modifiers, easings and operations can be written as `pehkui:` or `viridian:`. Both mean the same thing.
* **Selector options**: `pehkui.scale`, `pehkui.scale_type`, `pehkui.computed_scale`, `pehkui.computed_scale_type` and `pehkui.scale_nbt` work, and so do the same options with `viridian.` in front.
* **Saved data**: scale data is saved under `pehkui:scale_data_types`, the same as Pehkui, so `/data` commands and worlds made with Pehkui keep working.

### Example

```json
{
    "type": "origins:action_on_callback",
    "entity_action_chosen": {
        "type": "origins:execute_command",
        "command": "scale set pehkui:base 0.5 @s"
    }
}
```

The player shrinks to half size when they pick the origin.

## Notes

* Scale types inside selectors need a namespace, like in Pehkui.
* Scale data shows up under `pehkui` in NBT on purpose, so packs that read it keep working.
