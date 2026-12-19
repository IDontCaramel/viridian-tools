# Dimension shift

Moves a player actor and a target entity into a dimension together. This action is a Viridian-only addition.

Type ID: `viridian:dimension_shift`

Field | Type | Default | Description
-----|------|---------|------------
`target_dimension` | identifier | _required_ | Destination dimension.
`clamp_target_to_structure` | boolean | `true` | Clamp the target arrival into structure bounds.
`actor_decay` | positive integer | _optional_ | Return the actor after this many ticks.
`target_decay` | positive integer | _optional_ | Return the target after this many ticks.

Example:

```json
{"type":"viridian:dimension_shift","target_dimension":"demo:rooms","actor_decay":200,"target_decay":200}
```

See [custom dimensions](../../misc/dimensions.md) for setup and destination safety checks.

Both entities must start in the same dimension and have valid destinations. The target starts at its offset from the actor and joins the actor's tile as a guest in individual structures. Omitted decay fields disable automatic returns.
