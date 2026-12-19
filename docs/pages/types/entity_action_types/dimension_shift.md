# Dimension shift

Moves a player into another dimension. This action is a Viridian-only addition.

Type ID: `viridian:dimension_shift`

Field | Type | Default | Description
-----|------|---------|------------
`target_dimension` | identifier | _required_ | Destination dimension.
`decay` | positive integer | _optional_ | Return after this many ticks. Omit for no automatic return.

Example:

```json
{"type":"viridian:dimension_shift","target_dimension":"demo:copy","decay":200}
```

See [custom dimensions](../../misc/dimensions.md) for setup and destination safety checks.
