# Entity wallhacks

[Power type](index.md)

The holder sees entities through walls. This power is only available in Viridian. When blocks stand between the holder's eyes and an entity, the entity is drawn on top of the terrain anyway. Entities in plain sight look normal.

Only the holder sees this. Other players and the server see nothing different.

Type ID: `viridian:entity_wallhacks`

### Fields

Field | Type | Default | Description
------|------|---------|-------------
`entity_condition` | [Entity Condition Type][econd] | _optional_ | Which entities the holder sees through walls. If not set, every entity counts, dropped items and minecarts included.
`bientity_condition` | [Bi-entity Condition Type][bicond] | _optional_ | Checked with the holder as the actor and the other entity as the target. If not set, it doesn't filter anything.
`pretty_outline` | [Boolean][bool] | `false` | Cuts a soft oval hole in the wall around each matching entity instead of only drawing the entity over it. Players need the [`prettyOutlines`](../../misc/configuration.md#prettyoutlines) client option for this, otherwise they get the plain look.
`padding` | [Float][float] | `0.75` | Only with `pretty_outline`. How much bigger than the entity the hole is, in blocks. Values below `0.1` are refused.
`condition` | [Entity Condition Type][econd] | _optional_ | If set, the power only works while the holder meets this condition.

### Examples

```json
{
    "type": "viridian:entity_wallhacks",
    "entity_condition": {
        "type": "origins:entity_group",
        "group": "undead"
    }
}
```

The holder sees undead mobs through walls.

```json
{
    "type": "viridian:entity_wallhacks",
    "pretty_outline": true,
    "padding": 1.5,
    "bientity_condition": {
        "type": "origins:distance",
        "comparison": "<=",
        "compare_to": 16
    }
}
```

Entities within 16 blocks of the holder show up through walls, each in a wide hole cut into the terrain. Players without `prettyOutlines` on still see the entities, just without the hole.

### Notes

* Only blocks count as walls. Water and other fluids don't hide anything, so entities behind them look normal.
* Entities whose hitbox center is more than 512 blocks from the holder's eyes are never drawn through walls.
* If several pretty outline powers match the same entity, the biggest `padding` is used.
* The hole only shows with the vanilla terrain shaders and resource packs that keep them close to vanilla. With Sodium, Iris or a shader pack, players get the plain look.
* The `condition` and both entity filters are checked on the holder's client. Conditions that need data only the server has, like scoreboard values or advancements, can be wrong there.

[float]: https://origins.readthedocs.io/en/latest/types/data_types/float/
[bool]: https://origins.readthedocs.io/en/latest/types/data_types/boolean/
[econd]: https://origins.readthedocs.io/en/latest/types/entity_condition_types/
[bicond]: https://origins.readthedocs.io/en/latest/types/bientity_condition_types/
