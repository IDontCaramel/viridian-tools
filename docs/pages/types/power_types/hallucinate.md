# Hallucinate

[Power Type](index.md) <span class="viridian-badge">Viridian only</span>

Every now and then a fake mob or player appears beside or behind the holder, never straight ahead. It stands still and stares at the holder, then vanishes.

!!! note
    This is a [paranoia power](index.md#paranoia-client-only). Only the holder sees or hears it, and its `condition` is checked on the holder's client.

Type ID: `viridian:hallucinate`

### Fields

Field | Type | Default | Description
------|------|---------|-------------
`entity_types` | [Array][array] of [Identifiers][id] | see below | The entities that can appear. A single ID also works.
`interval` | [Integer][int] | `1200` | How often, in ticks, to roll for a new hallucination. At least 1.
`chance` | [Float][float] | `0.5` | The chance (0 to 1) that a hallucination appears on each roll.
`min_distance` | [Float][float] | `8` | The closest it can appear, in blocks.
`max_distance` | [Float][float] | `20` | The farthest it can appear, in blocks.
`duration` | [Integer][int] | `200` | How long it stays, in ticks.
`vanish_when_seen` | [Boolean][bool] | `true` | Make it vanish when the holder looks straight at it with nothing in between, or comes within 3 blocks.
`condition` | [Entity Condition Type][econd] | _optional_ | If set, hallucinations only appear while the holder meets this condition.

The default `entity_types` are zombie, skeleton, creeper, spider, enderman and player.

### Examples

```json
{
    "type": "viridian:hallucinate"
}
```

Every minute there's a 50% chance that a zombie, skeleton, creeper, spider, enderman or player appears somewhere behind the holder for up to 10 seconds.

```json
{
    "type": "viridian:hallucinate",
    "entity_types": "minecraft:player",
    "interval": 2400,
    "chance": 0.25,
    "condition": {
        "type": "origins:brightness",
        "comparison": "<",
        "compare_to": 0.2
    }
}
```

In the dark, the holder sometimes sees another player watching them.

### Notes

* A `minecraft:player` hallucination is a random other player the holder has seen on this server, with their skin and name tag. If nobody else was seen yet, it's the holder themselves.
* Each power shows at most one hallucination at a time.
* Hallucinations freeze while the game is paused or the tick rate is frozen.

[float]: https://origins.readthedocs.io/en/latest/types/data_types/float/
[int]: https://origins.readthedocs.io/en/latest/types/data_types/integer/
[bool]: https://origins.readthedocs.io/en/latest/types/data_types/boolean/
[id]: https://origins.readthedocs.io/en/latest/types/data_types/identifier/
[array]: https://origins.readthedocs.io/en/latest/types/data_types/array/
[econd]: https://origins.readthedocs.io/en/latest/types/entity_condition_types/
[icond]: https://origins.readthedocs.io/en/latest/types/item_condition_types/
