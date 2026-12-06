# Phasing

Power type: `origins:phasing` / `apoli:phasing`

Viridian adds two optional fields to the phasing power type and changes how the third person camera works with it. A phasing power that doesn't use the new fields looks the same as in Origins 1.20.

## Third person camera (F5)

In Origins, a phasing power with `"render_type": "remove_blocks"` forces first person, and with the other render types the F5 camera gets stuck at the player's head while they're inside a wall.

In Viridian the F5 camera passes through every block the player can phase through and stops at blocks they can't. This works for every `render_type`. With `blindness` the blocks stay solid, so in third person you see the outside of the wall you're in, and the fog also kicks in when the camera ends up inside a wall. It works best with a [`shape`](#new-fields).

## New fields

<span class="viridian-badge">Viridian only</span> These fields only do something on Viridian. The original Origins mod ignores them, so the power falls back to the original `remove_blocks` behavior there.

Field | Type | Default | Description
------|------|---------|-------------
`shape` | [Shape][shape] | _optional_ | Only with `"render_type": "remove_blocks"`. Hides every block the player can phase through within `view_distance` of their eyes, in this shape. Without it, `remove_blocks` only hides the blocks at the player's eyes, like in Origins.
`alpha` | [Float][float] | `0` | Only with `shape`. How visible the hidden blocks stay, from `0` (gone) to `1` (fully visible). Above `0` the blocks are drawn see-through, so the player can still tell what's around them.

How `shape` works:

* It only turns on while the player's eyes are inside a block they can phase through. Walking around normally shows the world as usual.
* `view_distance` is the radius, rounded up and capped at 16 blocks.
* Only blocks the power lets the player through are hidden (`block_condition` and `blacklist`). Air and liquids never are.
* The blocks around the hidden area draw their inner sides, so being underground looks like standing in a cave instead of looking through the world.
* The blocks only change on the player's own screen. Other players and the server see nothing different.

### Examples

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

### Notes

* Chests and other blocks with their own renderer aren't drawn while they're hidden.
* Lighting isn't recalculated, so the inside of a fully enclosed hidden area is as dark as the blocks around it.
* When a player has several shaped phasing powers, the one with the smallest `view_distance` is used.
* The built-in Phantom can use this through the [`phantomPhasingShape`](../misc/configuration.md#phantomphasingshape) config option.

[shape]: https://origins.readthedocs.io/en/latest/types/data_types/shape/
[float]: https://origins.readthedocs.io/en/latest/types/data_types/float/
