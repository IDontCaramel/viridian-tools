# Hide Model Part

[Power Type](index.md) <span class="viridian-badge">Viridian only</span>

Hides parts of the holder's player model. Every player sees the hidden parts. With the default fields, the whole player and their equipment become invisible.

Type ID: `viridian:hide_model_part`

### Fields

Field | Type | Default | Description
------|------|---------|-------------
`parts` | [Array][array] of [Strings][string] | all parts | The parts to hide. See below.
`hide_equipment` | [Boolean][bool] | `true` | Also hide armor on hidden parts, the head item on a hidden head and held items in a hidden arm.
`first_person` | [Boolean][bool] | `true` | Also hide hidden arms and sleeves in first person.
`condition` | [Entity Condition Type][econd] | _optional_ | If set, the parts are only hidden while the holder meets this condition.

### Parts

Base part | Outer layer
----------|------------
`head` | `hat`
`body` | `jacket`
`right_arm` | `right_sleeve`
`left_arm` | `left_sleeve`
`right_leg` | `right_pants`
`left_leg` | `left_pants`
`cape` |
`ears` |

Hiding a base part also hides its outer layer. An outer layer can be hidden on its own.

### Examples

```json
{
    "type": "viridian:hide_model_part"
}
```

The holder and their armor and held items are invisible.

```json
{
    "type": "viridian:hide_model_part",
    "parts": ["head"],
    "hide_equipment": false
}
```

The holder has no head, but a helmet still shows.

### Notes

* The `condition` is checked on each player's client. Conditions that need server-only data can show differently to different players.
* This doesn't make the holder invisible to mobs. Use the `minecraft:invisibility` effect for that.
* Held items stay visible in first person.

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
