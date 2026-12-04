# Neutral Mob

[Power Type](index.md) <span class="viridian-badge">Viridian only</span>

Matching mobs leave the holder alone until the holder attacks them. A mob that was attacked by the holder (also with a projectile) may fight back. Other mobs of the same kind stay neutral.

Type ID: `viridian:neutral_mob`

### Fields

Field | Type | Default | Description
------|------|---------|-------------
`entity_condition` | [Entity Condition Type][econd] | _optional_ | Which mobs are neutral. If not set, all mobs are.
`condition` | [Entity Condition Type][econd] | _optional_ | If set, the power only works while the holder meets this condition.

### Examples

```json
{
    "type": "viridian:neutral_mob",
    "entity_condition": {
        "type": "origins:entity_type",
        "entity_type": "minecraft:zombie"
    }
}
```

Zombies ignore the holder until the holder hits one. Only the zombie that was hit fights back.

### Notes

* A mob stays provoked while it's loaded. Revoking the power, regranting it, respawning or a `/reload` makes every mob neutral again.
* [`viridian:passive_mob`](passive_mob.md) wins when the holder has both for the same mob.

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
