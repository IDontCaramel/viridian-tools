# Shuffle Skins

[Power Type](index.md) <span class="viridian-badge">Viridian only</span>

Other players appear with the skin of a random player the holder has seen on this server. Their names stay the same.

!!! note
    This is a [paranoia power](index.md#paranoia-client-only). Only the holder sees or hears it, and its `condition` is checked on the holder's client.

Type ID: `viridian:shuffle_skins`

### Fields

Field | Type | Default | Description
------|------|---------|-------------
`interval` | [Integer][int] | `0` | How often, in ticks, skins are shuffled again. `0` keeps them until the holder leaves the server.
`include_self` | [Boolean][bool] | `false` | Let other players also get the holder's own skin.
`condition` | [Entity Condition Type][econd] | _optional_ | If set, skins are only shuffled while the holder meets this condition.

### Examples

```json
{
    "type": "viridian:shuffle_skins",
    "interval": 6000
}
```

Every 5 minutes, every other player's skin is swapped with someone else's.

### Notes

* The skin model (slim or wide), cape and elytra follow the borrowed skin.
* A player never keeps their own skin while someone else has been seen.
* When a player also has [`viridian:skin`](skin.md), the shuffled skin wins for the holder.

[float]: https://origins.readthedocs.io/en/latest/types/data_types/float/
[int]: https://origins.readthedocs.io/en/latest/types/data_types/integer/
[bool]: https://origins.readthedocs.io/en/latest/types/data_types/boolean/
[id]: https://origins.readthedocs.io/en/latest/types/data_types/identifier/
[array]: https://origins.readthedocs.io/en/latest/types/data_types/array/
[econd]: https://origins.readthedocs.io/en/latest/types/entity_condition_types/
[icond]: https://origins.readthedocs.io/en/latest/types/item_condition_types/
