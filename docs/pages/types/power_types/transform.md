# Transform

[Power Type](index.md) <span class="viridian-badge">Viridian only</span>

Makes the holder look like another entity, such as a pig or a zombie. Every player sees the same thing.

The transformation is only visual. The holder keeps their own hitbox, eye height, first person hands and sounds, and mobs still react to them as a player.

Type ID: `viridian:transform`

### Fields

Field | Type | Default | Description
------|------|---------|-------------
`entity_type` | [Identifier][id] | | The entity to look like, like `minecraft:pig`.
`tag` | [NBT][nbt] | `{}` | NBT applied to the look-alike, the same way as in [`apoli:spawn_entity`](https://origins.readthedocs.io/en/latest/types/entity_action_types/spawn_entity/). Use it for things like a baby zombie.
`key` | [Key][key] | `"none"` | A key that toggles the transformation. With the default, it can't be toggled.
`active_by_default` | [Boolean][bool] | `true` | Whether the holder starts out transformed when the power is granted. Only matters when the power has a `key`.
`condition` | [Entity Condition Type][econd] | _optional_ | If set, the holder is only transformed while they meet this condition.

### Examples

```json
{
    "type": "viridian:transform",
    "entity_type": "minecraft:pig"
}
```

The holder looks like a pig as long as they have the power.

```json
{
    "type": "viridian:transform",
    "entity_type": "minecraft:zombie",
    "tag": "{IsBaby:1b}",
    "key": {
        "key": "key.origins.primary_active"
    },
    "active_by_default": false
}
```

The holder can press their primary ability key to turn into a baby zombie, and press it again to turn back.

### Notes

* [`apoli:power_active`](https://origins.readthedocs.io/en/latest/types/entity_condition_types/power_active/) is true while the holder is transformed.
* The toggle state is saved and kept through `/reload`.
* Animations that come from the mob's own AI (like a chicken flapping its wings) don't play.
* Entities that can't exist on their own, like players and fishing bobbers, can't be used. The holder is drawn normally and a warning is logged.
* While transformed, [`viridian:skin`](skin.md), [`viridian:hide_model_part`](hide_model_part.md) and [`apoli:model_color`](https://origins.readthedocs.io/en/latest/types/power_types/model_color/) don't show.

[float]: https://origins.readthedocs.io/en/latest/types/data_types/float/
[int]: https://origins.readthedocs.io/en/latest/types/data_types/integer/
[bool]: https://origins.readthedocs.io/en/latest/types/data_types/boolean/
[string]: https://origins.readthedocs.io/en/latest/types/data_types/string/
[id]: https://origins.readthedocs.io/en/latest/types/data_types/identifier/
[array]: https://origins.readthedocs.io/en/latest/types/data_types/array/
[key]: https://origins.readthedocs.io/en/latest/types/data_types/key/
[nbt]: https://origins.readthedocs.io/en/latest/types/data_types/nbt/
[effect]: https://origins.readthedocs.io/en/latest/types/data_types/status_effect_instance/
[econd]: https://origins.readthedocs.io/en/latest/types/entity_condition_types/
[bcond]: https://origins.readthedocs.io/en/latest/types/bientity_condition_types/
[icond]: https://origins.readthedocs.io/en/latest/types/item_condition_types/
