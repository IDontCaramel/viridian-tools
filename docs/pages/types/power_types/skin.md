# Skin

[Power Type](index.md) <span class="viridian-badge">Viridian only</span>

Changes the holder's skin, player model or cape. The skin can come from a PNG in the datapack or be copied from another player.

The change is purely visual and shows for every player, in third person, first person hands, on the cape and on the elytra.

Type ID: `viridian:skin`

### Fields

Field | Type | Default | Description
------|------|---------|-------------
`texture` | [Identifier][id] | _optional_ | A skin PNG in a datapack. `"mypack:skins/frog.png"` points to `data/mypack/skins/frog.png`.
`player` | [String][string] | _optional_ | The name or UUID of a player whose skin and cape are copied. Can't be used together with `texture`.
`model` | [String][string] | _optional_ | `"wide"` or `"slim"` arms. If not set, it's `wide` for a `texture`, the copied player's model for `player`, and the holder's own model otherwise.
`cape` | [Identifier][id] | _optional_ | A cape PNG in a datapack, also used for the elytra.
`priority` | [Integer][int] | `0` | When the holder has several active skin powers, the highest priority wins. On a tie, the power granted last wins.
`condition` | [Entity Condition Type][econd] | _optional_ | If set, the skin only shows while the holder meets this condition.

At least one of `texture`, `player`, `model` or `cape` has to be set.

### Examples

```json
{
    "type": "viridian:skin",
    "texture": "mypack:skins/frog.png",
    "model": "slim"
}
```

The holder uses the skin at `data/mypack/skins/frog.png` with slim arms.

```json
{
    "type": "viridian:skin",
    "player": "Notch"
}
```

The holder looks like Notch.

### Texture rules

Datapack PNGs are checked when the datapack loads. Files that don't meet these rules are skipped with a warning in the server log:

* at most 512 KiB
* width a multiple of 64, up to 1024
* skins are square (64x32 legacy skins aren't supported)
* capes are twice as wide as they are tall

### Notes

* The `condition` is checked on each player's client, like [`apoli:model_color`](https://origins.readthedocs.io/en/latest/types/power_types/model_color/). Conditions that need server-only data can show differently to different players.
* The tab list and player head items keep the real skin.
* A datapack cape only shows when the holder has capes turned on in their skin settings.
* While a `player` skin is loading, or if the lookup fails, the holder keeps their own skin.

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
