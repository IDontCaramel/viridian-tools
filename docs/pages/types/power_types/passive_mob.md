# Passive Mob

[Power Type](index.md)

Matching mobs never attack the holder, even in retaliation. This also prevents contact damage from slimes and magma cubes.

Type ID: `viridian:passive_mob`

### Fields

Field | Type | Default | Description
------|------|---------|-------------
`entity_condition` | [Entity Condition Type][econd] | _optional_ | Which mobs are passive. If not set, all mobs are.
`condition` | [Entity Condition Type][econd] | _optional_ | If set, the power only works while the holder meets this condition.

### Examples

```json
{
    "type": "viridian:passive_mob",
    "entity_condition": {
        "type": "origins:entity_type",
        "entity_type": "minecraft:creeper"
    }
}
```

```json
{
    "type": "viridian:passive_mob",
    "entity_condition": {
        "type": "origins:in_tag",
        "tag": "minecraft:undead"
    },
    "condition": {
        "type": "origins:exposed_to_sun",
        "inverted": true
    }
}
```

Undead mobs leave the holder alone while the holder isn't in sunlight.

### Notes

* If the holder also has [`viridian:neutral_mob`](neutral_mob.md) for the same mob, `passive_mob` wins.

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
