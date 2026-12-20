# Phasing

Power type: `origins:phasing` / `apoli:phasing`

## Built-in Phantom

The Phantom's `origins:phasing` power uses `"render_type": "none"` to remove blindness fog. [Server settings](../misc/configuration.md#disablephantomblindness) can override this power without affecting custom phasing powers.

## Third person camera (F5)

The camera passes through blocks the player can phase through and stops at other blocks.

## New fields

Original Origins ignores `shape` and `alpha`.

Field | Type | Default | Description
------|------|---------|-------------
`shape` | [Shape][shape] | _optional_ | Only with `"render_type": "remove_blocks"` or `"inverted"`. Hides every block the player can phase through within `view_distance` of their eyes, in this shape. Without it, `remove_blocks` only hides the blocks at the player's eyes, like in Origins, and `inverted` uses `sphere`.
`alpha` | [Float][float] | `0` | Only with `remove_blocks` and a `shape`. How visible the hidden blocks stay, from `0` (gone) to `1` (fully visible). Above `0` the blocks are drawn see-through, so the player can still tell what's around them. Values outside `0` to `1` are refused.

The shape activates when the player's eyes enter a block they can phase through. `view_distance` sets the radius in blocks and accepts fractions. Only loaded blocks allowed by `block_condition` and `blacklist` disappear, and only for the holder. Air and liquids are unaffected.

## Inverted render type

`"render_type": "inverted"` hides nearby blocks and makes caves and open air look solid. It ignores `alpha`.

!!! warning
    The original Origins mod doesn't know `inverted` and won't load a power that uses it.

## Examples

```json
{
    "type": "origins:phasing",
    "render_type": "remove_blocks",
    "shape": "sphere",
    "view_distance": 8
}
```

While inside a wall, every block within 8 blocks of the player's eyes disappears.

```json
{
    "type": "origins:phasing",
    "render_type": "remove_blocks",
    "shape": "cube",
    "view_distance": 5,
    "alpha": 0.3,
    "block_condition": {
        "type": "origins:in_tag",
        "tag": "minecraft:logs"
    }
}
```

The player can phase through logs. While inside one, logs within a 5 block cube are drawn see-through at 30%.

```json
{
    "type": "origins:phasing",
    "render_type": "inverted",
    "view_distance": 10
}
```

While inside a wall, the blocks within 10 blocks of the player's eyes turn inside out.

## Notes

* When a player has several shaped or inverted phasing powers, the one with the smallest `view_distance` is used.

[shape]: https://origins.readthedocs.io/en/latest/types/data_types/shape/
[float]: https://origins.readthedocs.io/en/latest/types/data_types/float/
