# Anger Nearby

[Entity Action Type](https://origins.readthedocs.io/en/latest/types/entity_action_types/)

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

* Anger lasts as if the mob had been hit. Piglins and hoglins stay angry for 30 seconds.
* Mobs that can't attack the entity stay calm. This includes creative and spectator players, and players with [`viridian:passive_mob`](../power_types/passive_mob.md) for that mob.
* Does nothing on the client.

[float]: https://origins.readthedocs.io/en/latest/types/data_types/float/
[shape]: https://origins.readthedocs.io/en/latest/types/data_types/shape/
[econd]: https://origins.readthedocs.io/en/latest/types/entity_condition_types/
