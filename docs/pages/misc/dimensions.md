# Custom dimensions

Viridian 1.4.0 adds definitions in `data/<namespace>/dimension_info/<name>.json`. JSON5 and JSONC also work. This format is Viridian-only. The `dimension` field names the destination, independently of the filename.

## Fields

Field | Type | Default | Description
-----|------|---------|------------
`type` | string | _required_ | `copy`, `structure` or `vanilla`.
`dimension` | identifier | _required_ | Destination dimension ID.
`load_radius` | integer | `-1` | Preload radius in chunks. Negative disables it.
`dimension_type` | identifier | _optional_ | For copies, inherits the source type. For structures, defaults to `minecraft:overworld`.
`original` | identifier | _required for copy_ | Source dimension.
`template` | identifier | _required for structure_ | NBT template at `data/<namespace>/structure/<name>.nbt`.
`spawn` | three numbers | _required for structure and vanilla_ | Arrival coordinates. Relative to the tile corner for individual structures.
`tile_width`, `tile_depth` | integer | _required for structure_ | Tile spacing, 1 to 4096 blocks, at least the template footprint.
`individual` | boolean | `false` | Give each player a tile and keep them within its bounds.
`allow_structure_modification` | boolean | `false` | Allow editing the template's non-air blocks.
`origin_x`, `origin_y`, `origin_z` | integer | `0` | Structure tile origin in world coordinates.
`min_y` | integer | `-64` | Structure generation minimum Y.
`gen_depth` | integer | `384` | Structure generation height in blocks.

The structure fields only apply to `structure`. `vanilla` uses an existing Minecraft or datapack dimension and does not create its generator.

## Examples

Create a separate overworld using the source's effective generator, including superflat settings:

```json
{"type":"copy","dimension":"demo:copy","original":"minecraft:overworld","load_radius":2}
```

Copies support custom dimensions and other copies. Missing sources and cycles cannot load. Copies generate fresh terrain; they do not copy blocks players have built.

Assign each player a room spaced 32 blocks apart. Supply `data/demo/structure/room.nbt` with clear space at the spawn and a footprint no larger than 32 by 32:

```json
{"type":"structure","dimension":"demo:rooms","template":"demo:room","spawn":[2.5,1,2.5],"individual":true,"tile_width":32,"tile_depth":32}
```

Set an arrival location in an existing dimension:

```json
{"type":"vanilla","dimension":"minecraft:the_end","spawn":[0.5,80,0.5]}
```

## Limits and reloads

Templates must have positive dimensions and at most 4,194,304 blocks. Only the first palette is used. Entities are copied once per tile. Tile spacing larger than the footprint leaves void gaps. Structure protection covers template non-air blocks, not all air within a tile. Set a `dimension_type` covering the height range if the overworld range is too small.

Add new dimensions before starting the server. `/reload` updates spawn, preload radius and structure modification settings. Layout and generator changes require a restart.

Preloading generates terrain without ticking blocks or entities. It begins when an active power targeting the dimension reaches 90% of its cooldown. Radii are capped at 32 chunks and may be reduced by the [configuration](configuration.md).

Use [dimension shift](../types/entity_action_types/dimension_shift.md) to enter and [return shift](../types/entity_action_types/return_shift.md) to leave. Clear midair destinations are accepted. A blocked destination gets a search within two blocks horizontally and three vertically; the shift fails if no clear position fits within the world border and height limits. This does not guarantee solid ground or protection from hazards.
