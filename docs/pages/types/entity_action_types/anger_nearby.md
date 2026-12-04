# Anger Nearby

[Entity Action Type](https://origins.readthedocs.io/en/latest/types/entity_action_types/) <span class="viridian-badge">Viridian only</span>

Makes mobs around the entity angry at that entity.

There's also a [bi-entity version](../bientity_action_types/anger_nearby.md) that makes mobs around the actor angry at the target.

Type ID: `viridian:anger_nearby`

### Fields

Field | Type | Default | Description
------|------|---------|-------------
`radius` | [Float][float] | `16` | How far around the entity to look for mobs, in blocks.
`shape` | [Shape][shape] | `"cube"` | The shape of the area, like in [`apoli:area_of_effect`](https://origins.readthedocs.io/en/latest/types/entity_action_types/area_of_effect/).
`entity_condition` | [Entity Condition Type][econd] | _optional_ | Which mobs get angry. If not set, all mobs do.

### Examples

```json
{
    "type": "viridian:anger_nearby",
    "radius": 24,
    "entity_condition": {
        "type": "origins:entity_type",
        "entity_type": "minecraft:zombified_piglin"
    }
}
```

All zombified piglins within 24 blocks turn on the entity.

### Notes

* The anger sticks, the same as if the entity had hit the mob. Neutral mobs like wolves, bees, endermen and iron golems stay angry. Piglins and hoglins stay angry for 30 seconds, like when they're hurt.
* Mobs that can't attack the entity stay calm. This includes creative and spectator players, and players with [`viridian:passive_mob`](../power_types/passive_mob.md) for that mob.
* Does nothing on the client.

[float]: https://origins.readthedocs.io/en/latest/types/data_types/float/
[shape]: https://origins.readthedocs.io/en/latest/types/data_types/shape/
[econd]: https://origins.readthedocs.io/en/latest/types/entity_condition_types/
