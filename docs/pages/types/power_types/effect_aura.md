# Effect Aura

[Power Type](index.md) <span class="viridian-badge">Viridian only</span>

Gives status effects to other players inside a sphere around the holder, for as long as they stay inside. The effect can get stronger the closer a player is to the holder.

Type ID: `viridian:effect_aura`

### Fields

Field | Type | Default | Description
------|------|---------|-------------
`radius` | [Float][float] | | Radius of the sphere in blocks, measured from the holder's feet to the player's feet.
`effect` | [Status Effect Instance][effect] | _optional_ | The effect to give. Its `amplifier` is the level at the edge of the sphere. Its `duration` is ignored.
`effects` | [Array][array] of [Status Effect Instances][effect] | _optional_ | Same as `effect`, for several effects.
`blocks_per_level` | [Float][float] | `0` | For every this many blocks a player is inside the edge, the amplifier goes up by one. `0` turns the scaling off.
`max_amplifier` | [Integer][int] | `255` | The highest amplifier the scaling can reach.
`bientity_condition` | [Bi-entity Condition Type][bcond] | _optional_ | Which players get the effects. The holder is the actor and the player is the target.
`condition` | [Entity Condition Type][econd] | _optional_ | If set, nobody gets the effects while the holder doesn't meet this condition.

### Examples

```json
{
    "type": "viridian:effect_aura",
    "radius": 10,
    "blocks_per_level": 2.5,
    "max_amplifier": 3,
    "effect": {
        "effect": "minecraft:speed",
        "amplifier": 0
    }
}
```

Players within 10 blocks of the holder get Speed I. Every 2.5 blocks closer adds a level, up to Speed IV.

```json
{
    "type": "viridian:effect_aura",
    "radius": 6,
    "effect": {
        "effect": "minecraft:regeneration"
    },
    "bientity_condition": {
        "type": "origins:can_see"
    }
}
```

Players within 6 blocks of the holder get Regeneration I, but only if the holder can see them.

### Notes

* Only other players are affected, never the holder, mobs or spectators.
* Players lose the effects as soon as they leave the sphere.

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
