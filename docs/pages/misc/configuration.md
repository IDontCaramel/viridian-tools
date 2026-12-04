# Configuration

Viridian uses the same config files as Origins, in the `config` folder. New options go in those files too, and their defaults keep the original behavior.

For the original options, see the [Origins docs](https://origins.readthedocs.io/en/latest/).

## `origins_server.json5`

```json5
{
  "performVersionCheck": true,
  "defaultOriginChanges": 0,
  "disablePhantomBlindness": false,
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

### `performVersionCheck`

Default: `true`

From Origins. In Viridian the client and server need the exact same mod version to join. Set to `false` to allow any version.
