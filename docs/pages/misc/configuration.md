# Configuration

Viridian uses the same config files as Origins, in the `config` folder. New options go in those files too, and their defaults keep the original behavior.

For the original options, see the [Origins docs](https://origins.readthedocs.io/en/latest/).

## `origins_server.json5`

```json5
{
  "performVersionCheck": true,
  "defaultOriginChanges": 0,
  "disablePhantomBlindness": false,
  "phantomPhasingShape": "",
  "phantomPhasingAlpha": 0.0,
  "origins": { ... }
}
```

### `defaultOriginChanges`

Default: `0`

How many times each player can use [`/origin change`](commands.md#origin-change) to pick their origins again. `-1` means unlimited. With `0`, players can't change their origins themselves.

Admins can change this in game with `/origin changes <amount>`.

### `disablePhantomBlindness`

Default: `false`

Set to `true` to remove the blindness fog Phantoms see while phasing through blocks. See [Adjusted powers](../changes/adjusted_powers.md#phasing-blindness-phantom). Restart the server after changing it. Players don't need to change their own config.

### `phantomPhasingShape`

Default: `""` (off)

Set to a [shape](https://origins.readthedocs.io/en/latest/types/data_types/shape/) (`"sphere"`, `"cube"` or `"star"`, or their other names `"euclidean"`, `"chebyshev"` and `"manhattan"`, in any case) to change how Phantoms see while phasing through blocks. Instead of the blindness fog, the blocks they can phase through within 10 blocks disappear, using the [`shape`](../changes/phasing.md#new-fields) field of the phasing power. Other values are ignored with a warning in the log.

This wins over `disablePhantomBlindness`. Restart the server after changing it. Players don't need to change their own config.

### `phantomPhasingAlpha`

Default: `0`

Only with `phantomPhasingShape`. How visible the hidden blocks stay, from `0` (gone) to `1`. Above `0` they're drawn see-through, so Phantoms can still tell what's around them. `0.3` works well.

### `performVersionCheck`

Default: `true`

From Origins. In Viridian the client and server need the exact same mod version to join. Set to `false` to allow any version.
