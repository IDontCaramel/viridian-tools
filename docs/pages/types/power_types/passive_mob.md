# Passive Mob

[Power Type](index.md) <span class="viridian-badge">Viridian only</span>

Matching mobs never attack the holder. They won't target the holder, won't keep them as a target, and stay calm even when the holder hits them.

This covers mobs that pick targets through goals (zombies, spiders), through their brain (piglins, hoglins), wardens, the ender dragon, and contact damage from slimes and magma cubes.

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

Creepers never attack the holder.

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
* Creative and spectator players are already ignored by mobs, so the power changes nothing for them.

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
