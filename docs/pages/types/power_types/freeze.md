# Freeze

[Power Type](index.md)

Stops a player from moving, looking around or both. It can also make them take no damage while frozen.

This is a different type from [`apoli:freeze`](https://origins.readthedocs.io/en/latest/types/power_types/freeze/), which makes the holder freeze like in powder snow.

Type ID: `viridian:freeze`

Available in Viridian 1.5.0 on Minecraft 26.4. This power is Viridian-only.

### Fields

Field | Type | Default | Description
------|------|---------|-------------
`movement` | [Boolean][bool] | `true` | Whether the player can't move. This stops walking, falling and knockback.
`head_movement` | [Boolean][bool] | `true` | Whether the player can't look around.
`invulnerable` | [Boolean][bool] | `false` | Whether the player takes no damage from any source.
`attacks` | [Boolean][bool] | `false` | Prevents the player from attacking. This works independently of movement and invulnerability.
`condition` | [Entity Condition Type][econd] | _optional_ | If set, the player is only frozen while they meet this condition.

### Examples

```json
{
    "type": "viridian:freeze",
    "condition": {
        "type": "apoli:status_effect",
        "effect": "minecraft:slowness",
        "min_amplifier": 4
    }
}
```

The player can't move or look around while they have Slowness V or higher.

```json
{
    "type": "viridian:freeze",
    "movement": false,
    "invulnerable": true,
    "condition": {
        "type": "apoli:sneaking"
    }
}
```

While sneaking, the player can walk but can't turn their head, and takes no damage.

### Notes

* Only players are affected. Mobs with this power move normally.
* A player frozen in midair stays there and isn't kicked for flying.
* Each field works on its own. With all four set to `false`, the power does nothing.

[bool]: https://origins.readthedocs.io/en/latest/types/data_types/boolean/
[econd]: https://origins.readthedocs.io/en/latest/types/entity_condition_types/
