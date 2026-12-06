# Adjusted powers

These built-in Origins powers behave differently in Viridian than in Origins 1.20. Everything else in the built-in origins matches the original.

## Phasing blindness (Phantom)

Power: `origins:phasing`

Same as Origins by default. Server owners can turn off the blindness fog Phantoms see while phasing through blocks with the [`disablePhantomBlindness`](../misc/configuration.md#disablephantomblindness) config option.

Server owners can also replace the fog with see-through blocks using the [`phantomPhasingShape`](../misc/configuration.md#phantomphasingshape) and [`phantomPhasingAlpha`](../misc/configuration.md#phantomphasingalpha) options. While a Phantom is inside a wall, the blocks around them disappear or turn see-through, so they can see where they're going.

These options only change `origins:phasing`. Phasing powers from other datapacks keep their own `render_type`.

The third person camera (F5) works while phasing too, see [Phasing](phasing.md#third-person-camera-f5).
