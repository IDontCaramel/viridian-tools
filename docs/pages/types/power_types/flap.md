# Flap

[Power Type](index.md)

Lets the holder jump again while in the air by pressing the jump key. Each flap sends them up like a normal jump from the ground and resets their fall distance.

Type ID: `viridian:flap`

Available in Viridian 1.5.0 on Minecraft 26.4. This power is Viridian-only.

### Fields

Field | Type | Default | Description
------|------|---------|-------------
`cooldown` | [Float][float] | `0.2` | Time between flaps, in **seconds**, not ticks. It's rounded up to whole ticks, so `0.2` is 4 ticks. Must be 0 or more.
`max_jumps` | [Integer][int] | `0` | How many flaps the holder gets. `0` means no limit. Without `recharge_power`, the count resets when the holder lands. Must be a whole number of 0 or more.
`recharge_power` | [Identifier][id] | _optional_ | The ID of a cooldown power, like [`apoli:cooldown`](https://origins.readthedocs.io/en/latest/types/power_types/cooldown/). If set, the holder can only flap while that power is ready, and its cooldown starts once all `max_jumps` flaps are used. Ignored when `max_jumps` is `0`.
`max_elevation_gain` | [Float][float] | unlimited | How many blocks above the last flap the holder can start another flap with a fresh press. Must be finite and at least 0.
`max_velocity` | [Float][float] | unlimited | Caps horizontal speed in blocks per tick while flapping. Must be finite and at least 0.
`condition` | [Entity Condition Type][econd] | _optional_ | If set, the holder can only flap while they meet this condition.

### Holding jump

Hold jump through a ground jump to flap automatically once the ascent ends. The next automatic flap waits until the holder falls back to the height of the last flap. Cooldown and jump limits still apply. Release and press again to climb. `max_elevation_gain` limits where that next flap can start, so the upward impulse can still carry the holder above the threshold.

### Examples

```json
{
    "type": "viridian:flap"
}
```

The holder can flap as often as they like in the air, every 0.2 seconds.

```json
{
    "type": "viridian:flap",
    "max_jumps": 1
}
```

A double jump. The holder gets one flap in the air and gets it back when they land.

In `data/example/powers/wing_rest.json`:

```json
{
    "type": "apoli:cooldown",
    "cooldown": 200,
    "hud_render": {
        "sprite_location": "origins:textures/gui/resource_bar.png",
        "bar_index": 4
    }
}
```

In another power file:

```json
{
    "type": "viridian:flap",
    "cooldown": 0.5,
    "max_jumps": 3,
    "recharge_power": "example:wing_rest"
}
```

The holder gets three flaps, at most one every half second. After the third, `example:wing_rest` starts its 10 second cooldown and shows it on the HUD. The holder can flap again once it's done.

### Notes

* The jump key is fixed. Flap powers don't take a `key` field.
* Flapping does nothing on the ground, so a normal jump still works as usual.
* Jump Boost doesn't make flaps higher.
* After their first flap, players with an active flap power keep their sprint-jump horizontal speed while sprinting in the air. Landing or hitting a wall ends this effect.
* With `recharge_power`, landing doesn't reset the count. The count only resets when the recharge power's cooldown starts.
* If `recharge_power` names a power the holder doesn't have, or one that isn't a cooldown power, the holder can't flap at all. The power still loads.
* The number of flaps used is saved, so leaving and rejoining in midair doesn't give them back.

[float]: https://origins.readthedocs.io/en/latest/types/data_types/float/
[int]: https://origins.readthedocs.io/en/latest/types/data_types/integer/
[id]: https://origins.readthedocs.io/en/latest/types/data_types/identifier/
[econd]: https://origins.readthedocs.io/en/latest/types/entity_condition_types/
