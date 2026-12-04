# Anger Nearby

[Bi-entity Action Type](https://origins.readthedocs.io/en/latest/types/bientity_action_types/) <span class="viridian-badge">Viridian only</span>

Makes mobs around the actor angry at the target. Use it in powers like [`apoli:target_action_on_hit`](https://origins.readthedocs.io/en/latest/types/power_types/target_action_on_hit/) so the holder's allies turn on whoever they hit.

There's also an [entity version](../entity_action_types/anger_nearby.md) that makes mobs angry at the entity itself.

Type ID: `viridian:anger_nearby`

### Fields

Field | Type | Default | Description
------|------|---------|-------------
`radius` | [Float][float] | `16` | How far around the actor to look for mobs, in blocks.
`shape` | [Shape][shape] | `"cube"` | The shape of the area, like in [`apoli:area_of_effect`](https://origins.readthedocs.io/en/latest/types/entity_action_types/area_of_effect/).
`entity_condition` | [Entity Condition Type][econd] | _optional_ | Which mobs get angry. If not set, all mobs do.

### Examples

```json
{
    "type": "origins:target_action_on_hit",
    "bientity_action": {
        "type": "viridian:anger_nearby",
        "radius": 16,
        "entity_condition": {
            "type": "origins:entity_type",
            "entity_type": "minecraft:wolf"
        }
    }
}
```

When the holder hits something, wolves within 16 blocks of the holder attack it.

### Notes

* The actor and the target are never angered themselves.
* The anger sticks, the same as if the target had hit the mob. Neutral mobs like wolves, bees, endermen and iron golems stay angry. Piglins and hoglins stay angry for 30 seconds, like when they're hurt.
* Mobs that can't attack the target stay calm. This includes creative and spectator players, and players with [`viridian:passive_mob`](../power_types/passive_mob.md) for that mob.
* Does nothing on the client, or when the target isn't a living entity.

[float]: https://origins.readthedocs.io/en/latest/types/data_types/float/
[shape]: https://origins.readthedocs.io/en/latest/types/data_types/shape/
[econd]: https://origins.readthedocs.io/en/latest/types/entity_condition_types/
