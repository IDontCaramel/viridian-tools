# Phantom Sound

[Power Type](index.md) <span class="viridian-badge">Viridian only</span>

Plays sounds at random spots around the holder, like a creeper hissing or a door opening, with nothing there to make them.

!!! note
    This is a [paranoia power](index.md#paranoia-client-only). Only the holder sees or hears it, and its `condition` is checked on the holder's client.

Type ID: `viridian:phantom_sound`

### Fields

Field | Type | Default | Description
------|------|---------|-------------
`sounds` | [Array][array] of [Identifiers][id] | see below | The sound events to pick from.
`interval` | [Integer][int] | `600` | How often, in ticks, to roll for a sound.
`chance` | [Float][float] | `0.5` | The chance (0 to 1) that a sound plays on each roll.
`min_distance` | [Float][float] | `4` | The closest the sound can come from, in blocks.
`max_distance` | [Float][float] | `12` | The farthest the sound can come from, in blocks.
`volume` | [Float][float] | `1` | Volume of the sound.
`pitch` | [Float][float] | `1` | Pitch of the sound.
`condition` | [Entity Condition Type][econd] | _optional_ | If set, sounds only play while the holder meets this condition.

The default `sounds` are `minecraft:entity.creeper.primed`, `minecraft:entity.zombie.ambient`, `minecraft:entity.skeleton.ambient`, `minecraft:entity.spider.ambient`, `minecraft:entity.enderman.ambient`, `minecraft:block.stone.step`, `minecraft:block.wooden_door.open` and `minecraft:ambient.cave`.

### Examples

```json
{
    "type": "viridian:phantom_sound",
    "sounds": ["minecraft:entity.creeper.primed"],
    "interval": 1200,
    "chance": 0.3
}
```

Once a minute there's a 30% chance the holder hears a creeper hiss nearby.

### Notes

* Sounds play in the Hostile Creatures volume category.

[float]: https://origins.readthedocs.io/en/latest/types/data_types/float/
[int]: https://origins.readthedocs.io/en/latest/types/data_types/integer/
[bool]: https://origins.readthedocs.io/en/latest/types/data_types/boolean/
[id]: https://origins.readthedocs.io/en/latest/types/data_types/identifier/
[array]: https://origins.readthedocs.io/en/latest/types/data_types/array/
[econd]: https://origins.readthedocs.io/en/latest/types/entity_condition_types/
[icond]: https://origins.readthedocs.io/en/latest/types/item_condition_types/
