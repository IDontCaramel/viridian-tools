# Shadow Figure

[Power Type](index.md) <span class="viridian-badge">Viridian only</span>

Random living entities are drawn as flat black silhouettes, without armor, held items, name tags or other details.

!!! note
    This is a [paranoia power](index.md#paranoia-client-only). Only the holder sees or hears it, and its `condition` is checked on the holder's client.

Type ID: `viridian:shadow_figure`

### Fields

Field | Type | Default | Description
------|------|---------|-------------
`chance` | [Float][float] | `0.25` | The chance (0 to 1) that each entity is a shadow.
`interval` | [Integer][int] | `1200` | How often, in ticks, new entities are picked. `0` keeps the same picks until the holder leaves the server.
`entity_condition` | [Entity Condition Type][econd] | _optional_ | Which entities can be shadows. If not set, any living entity can.
`condition` | [Entity Condition Type][econd] | _optional_ | If set, shadows only show while the holder meets this condition.

### Examples

```json
{
    "type": "viridian:shadow_figure",
    "chance": 1,
    "entity_condition": {
        "type": "origins:entity_type",
        "entity_type": "minecraft:player"
    }
}
```

Every other player looks like a shadow to the holder.

### Notes

* The holder is never a shadow.
* Entities with their own special renderer, like the ender dragon, keep their look.

[float]: https://origins.readthedocs.io/en/latest/types/data_types/float/
[int]: https://origins.readthedocs.io/en/latest/types/data_types/integer/
[bool]: https://origins.readthedocs.io/en/latest/types/data_types/boolean/
[id]: https://origins.readthedocs.io/en/latest/types/data_types/identifier/
[array]: https://origins.readthedocs.io/en/latest/types/data_types/array/
[econd]: https://origins.readthedocs.io/en/latest/types/entity_condition_types/
[icond]: https://origins.readthedocs.io/en/latest/types/item_condition_types/
