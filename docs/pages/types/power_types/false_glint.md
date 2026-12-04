# False Glint

[Power Type](index.md) <span class="viridian-badge">Viridian only</span>

Random items look enchanted to the holder. This shows everywhere items are drawn: in inventories, in hands, on the ground, in item frames and on worn armor.

!!! note
    This is a [paranoia power](index.md#paranoia-client-only). Only the holder sees or hears it, and its `condition` is checked on the holder's client.

Type ID: `viridian:false_glint`

### Fields

Field | Type | Default | Description
------|------|---------|-------------
`chance` | [Float][float] | `0.1` | The chance (0 to 1) that each item glints.
`interval` | [Integer][int] | `1200` | How often, in ticks, new items are picked. `0` keeps the same picks until the holder leaves the server.
`item_condition` | [Item Condition Type][icond] | _optional_ | Which items can glint. If not set, any item can.
`condition` | [Entity Condition Type][econd] | _optional_ | If set, items only glint while the holder meets this condition.

### Examples

```json
{
    "type": "viridian:false_glint",
    "chance": 0.2,
    "item_condition": {
        "type": "origins:ingredient",
        "ingredient": {
            "tag": "minecraft:swords"
        }
    }
}
```

Every minute, about one in five swords looks enchanted.

### Notes

* Picks go by item and its data, so identical stacks glint together.

[float]: https://origins.readthedocs.io/en/latest/types/data_types/float/
[int]: https://origins.readthedocs.io/en/latest/types/data_types/integer/
[bool]: https://origins.readthedocs.io/en/latest/types/data_types/boolean/
[id]: https://origins.readthedocs.io/en/latest/types/data_types/identifier/
[array]: https://origins.readthedocs.io/en/latest/types/data_types/array/
[econd]: https://origins.readthedocs.io/en/latest/types/entity_condition_types/
[icond]: https://origins.readthedocs.io/en/latest/types/item_condition_types/
