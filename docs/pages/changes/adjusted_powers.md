# Adjusted powers

These built-in Origins powers behave differently in Viridian than in Origins 1.20. Everything else in the built-in origins matches the original.

## Phasing blindness (Phantom)

Power: `origins:phasing`

Phantoms no longer get the black blindness fog while phasing through blocks. The built-in power uses `"render_type": "none"` instead of `"blindness"`, so the world around a Phantom looks normal while they're inside a wall.

Server owners can go further with the [`phantomPhasingShape`](../misc/configuration.md#phantomphasingshape) and [`phantomPhasingAlpha`](../misc/configuration.md#phantomphasingalpha) options. While a Phantom is inside a wall, the blocks around them disappear or turn see-through, so they can see where they're going.

These options only change `origins:phasing`. Phasing powers from other datapacks keep their own `render_type`. A datapack that replaces `origins:phasing` to bring back the fog can still have it turned off with [`disablePhantomBlindness`](../misc/configuration.md#disablephantomblindness).

The third person camera (F5) works while phasing too, see [Phasing](phasing.md#third-person-camera-f5).
