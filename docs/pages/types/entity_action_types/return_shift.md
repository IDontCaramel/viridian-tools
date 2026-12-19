# Return shift

Returns a player from a previous shift. This action is a Viridian-only addition.

Type ID: `apoli:return_shift`

Field | Type | Default | Description
-----|------|---------|------------
`to_prev_coords` | boolean | `true` | Return to the recorded departure location. False keeps current coordinates in the departure dimension.

Example:

```json
{"type":"apoli:return_shift"}
```

See [custom dimensions](../../misc/dimensions.md) for setup and destination safety checks.
