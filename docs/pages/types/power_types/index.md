# Power types

These power types are added by Viridian. They go in the `type` field of a power file in `data/<namespace>/powers/`, next to the [fields every power has](https://origins.readthedocs.io/en/latest/types/power_types/) (`name`, `description`, `hidden`, `badges`, ...).

For the `origins:` and `apoli:` power types, see the [Origins docs](https://origins.readthedocs.io/en/latest/types/power_types/).

## Mob behavior

| Type | Description |
|---|---|
| [`viridian:passive_mob`](passive_mob.md) | Matching mobs never attack the holder, even when hit. |
| [`viridian:neutral_mob`](neutral_mob.md) | Matching mobs leave the holder alone until the holder attacks them. |
| [`viridian:scare_mob`](scare_mob.md) | Matching mobs run away from the holder, like creepers from cats. |

## Movement

| Type | Description |
|---|---|
| [`viridian:flap`](flap.md) | The holder can jump again in the air, with an optional limit and recharge. |
| [`viridian:freeze`](freeze.md) | Stops a player from moving or looking around, optionally making them take no damage. |
| [`viridian:modify_elytra_flight`](modify_elytra_flight.md) | Changes Elytra drag, horizontal acceleration and maximum glide velocity. |

## Effects on others

| Type | Description |
|---|---|
| [`viridian:effect_aura`](effect_aura.md) | Gives status effects to other players near the holder. Stronger closer in. |

## Appearance

| Type | Description |
|---|---|
| [`viridian:transform`](transform.md) | Transforms the holder into another entity, including its hitbox and eye height for players. |
| [`viridian:skin`](skin.md) | Changes the holder's skin, model or cape. |
| [`viridian:hide_model_part`](hide_model_part.md) | Hides parts of the holder's player model. |

## Senses

| Type | Description |
|---|---|
| [`viridian:entity_wallhacks`](entity_wallhacks.md) | The holder sees matching entities through walls. |

## Paranoia (client only)

These only change what the **holder** sees and hears. Nobody else notices anything, and the server doesn't simulate them.

| Type | Description |
|---|---|
| [`viridian:hallucinate`](hallucinate.md) | Fake mobs or players appear at the edge of the holder's view and stare at them. |
| [`viridian:phantom_sound`](phantom_sound.md) | Plays sounds around the holder that have no source. |
| [`viridian:false_glint`](false_glint.md) | Random items look enchanted. |
| [`viridian:shadow_figure`](shadow_figure.md) | Random entities are drawn as black silhouettes. |
| [`viridian:shuffle_skins`](shuffle_skins.md) | Other players appear with each other's skins. |

The paranoia types share two fields: `chance` (0 to 1) and `interval` (in ticks). Types that start something, like a hallucination, roll `chance` once every `interval` ticks. Types that pick things, like items to glint, pick each one with `chance` and pick again every `interval` ticks.

!!! note
    The `condition` of a paranoia power is checked on the holder's client. Conditions that need data only the server has, like scoreboard values or advancements, can be wrong there.
