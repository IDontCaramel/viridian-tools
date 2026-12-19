# Modify Elytra flight

[Power Type](index.md)

Changes drag, horizontal acceleration and maximum speed while the holder glides with Elytra. It does not grant flight or let the holder glide without Elytra.

Type ID: `viridian:modify_elytra_flight`

This power is Viridian-only. Available since Viridian 1.3.0 on Minecraft 26.4.

### Fields

Field | Type | Default | Description
------|------|---------|------------
`drag` | [Float][float] | `1` | Multiplies the normal loss of speed from drag. `0` removes drag. Must be finite and at least 0.
`speed` | [Float][float] | `1` | Multiplies gains in horizontal speed before drag. `0` removes these gains. Steering and braking still work. Must be finite and at least 0.
`max_velocity` | [Float][float] | _optional_ | Caps total velocity, including vertical movement, in blocks per tick. No cap when omitted. Must be finite and at least 0.
`condition` | [Entity Condition Type][econd] | _optional_ | If set, the power only applies while the holder meets this condition.

### Examples

Remove drag while gliding:

```json
{
    "type": "viridian:modify_elytra_flight",
    "drag": 0
}
```

Double horizontal speed gains and cap total speed at 1.5 blocks per tick, or 30 blocks per second at 20 ticks per second:

```json
{
    "type": "viridian:modify_elytra_flight",
    "speed": 2,
    "max_velocity": 1.5
}
```

### Notes

* Leaving all fields out keeps normal Elytra movement.
* Multiple active powers multiply their `drag` and `speed` values. The lowest `max_velocity` wins.
* The cap preserves movement direction. Setting it to `0` stops glide velocity.
* Boosts applied after glide movement can exceed the cap until the next glide step.

[float]: https://origins.readthedocs.io/en/latest/types/data_types/float/
[econd]: https://origins.readthedocs.io/en/latest/types/entity_condition_types/
