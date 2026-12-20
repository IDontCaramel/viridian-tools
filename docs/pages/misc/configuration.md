# Configuration

Files live in `config/`. See the [Origins docs](https://origins.readthedocs.io/en/latest/) for standard options.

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

Set to `true` to remove fog even if a datapack replaces [Phantom phasing](../changes/phasing.md#built-in-phantom) with a `"blindness"` version. Restart the server after changing this or `phantomPhasingShape`.

### `phantomPhasingShape`

Default: `""` (off)

Hide phaseable blocks within 10 blocks of the Phantom while inside a wall. Use `sphere`, `cube` or `star` (aliases `euclidean`, `chebyshev` and `manhattan`, case-insensitive). Invalid values are ignored with a warning. This overrides `disablePhantomBlindness`.

### `phantomPhasingAlpha`

Default: `0`

Only with `phantomPhasingShape`. How visible the hidden blocks stay, from `0` (gone) to `1`. Above `0` they're drawn see-through, so Phantoms can still tell what's around them. `0.3` works well.

### `performVersionCheck`

Default: `true`

From Origins. In Viridian the client and server need the exact same mod version to join. Set to `false` to allow any version.

## `viridian.json5`

Settings for Viridian's built-in [Pehkui port](pehkui.md). They're the same options Pehkui has, under a `scale` section. Viridian reads the file once at startup, so restart after changing it.

```json5
{
  "scale": {
    "enableCommands": true,
    "keepAllScalesOnRespawn": false,
    "scalesKeptOnRespawn": [],
    "accurateNetherPortals": true,
    "scaledFallDamage": true,
    "scaledMotion": true,
    "scaledReach": true,
    "scaledAttack": true,
    "scaledDefense": true,
    "scaledHealth": true,
    "scaledItemDrops": true,
    "scaledProjectiles": true,
    "scaledExplosions": true,
    "scaleMinimums": {},
    "scaleMaximums": {}
  }
}
```

Option | Default | Description
-------|---------|-------------
`enableCommands` | `true` | Set to `false` to remove the `/scale` command.
`keepAllScalesOnRespawn` | `false` | Keeps every scale when a player respawns. With `false`, only the scales in `scalesKeptOnRespawn` and the ones made persistent with `/scale persist` are kept.
`scalesKeptOnRespawn` | `[]` | Scale types kept on respawn, as full IDs like `"viridian:height"`.
`accurateNetherPortals` | `true` | Works out where a nether portal leads from the player's scaled position.
`scaledFallDamage`, `scaledMotion`, `scaledReach`, `scaledAttack`, `scaledDefense`, `scaledHealth`, `scaledItemDrops`, `scaledProjectiles`, `scaledExplosions` | `true` | Set one to `false` to stop scale from changing fall damage, movement speed, reach, attack damage, defense, max health, item drops, projectiles or explosions.
`scaleMinimums` | `{}` | The smallest value per scale type, keyed by the type's name without a namespace, like `{ "width": 0.1 }`. Types left out keep their own limit.
`scaleMaximums` | `{}` | The biggest value per scale type, like `{ "width": 3 }`. Types left out keep their own limit.

If `viridian.json5` is missing, Viridian imports `config/pehkui/config.json` on startup and renames the old file.

## `viridian-client.json5`

Client settings. Each player sets these in their own game, and the server's copy does nothing.

```json5
{
  "wallhacks": {
    "prettyOutlines": false
  }
}
```

### `prettyOutlines`

Default: `false`

Set to `true` to show the hole that [`viridian:entity_wallhacks`](../types/power_types/entity_wallhacks.md) cuts into walls with `"pretty_outline": true`. With `false`, those powers still show entities through walls, just without the hole. It can make terrain rendering slower, which is why it's off by default. Restart the game after changing it.

## Dimension preloading

In `power_config.json5`, `dimensionPreload` contains `preloadCopyDimensions`, `preloadIndividualStructureDimensions`, `preloadVanillaDimensions` and `preloadSharedStructureDimensions`, all `true` by default. Set one to `false` to disable that category. `maxLoadRadius` defaults to `-1`, meaning no additional configured limit. The hard limit is still 32 chunks. Preloading generates terrain without ticking it.
