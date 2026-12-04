# Scare Mob

[Power Type](index.md) <span class="viridian-badge">Viridian only</span>

Matching mobs run away from the holder, the same way creepers run from Felines in Origins. Mobs notice the holder within 6 blocks and flee at 1 to 1.2 times their normal speed.

Fleeing works for walking mobs, flying phantoms, and slimes and magma cubes.

Type ID: `viridian:scare_mob`

### Fields

Field | Type | Default | Description
------|------|---------|-------------
`entity_condition` | [Entity Condition Type][econd] | _optional_ | Which mobs are scared. If not set, all mobs are.
`condition` | [Entity Condition Type][econd] | _optional_ | If set, the power only works while the holder meets this condition.

### Examples

```json
{
    "type": "viridian:scare_mob",
    "entity_condition": {
        "type": "origins:in_tag",
        "tag": "minecraft:skeletons"
    }
}
```

Skeletons run away from the holder.

### Notes

* Creative and spectator players don't scare mobs.
* A scared mob runs instead of attacking, but this power alone doesn't stop it from targeting the holder. Combine it with [`viridian:passive_mob`](passive_mob.md) if it should never attack.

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
