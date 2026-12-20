# Datapack additions

## Credit contributors

Put `credit.json` beside `pack.mcmeta`. Viridian shows the credits at the bottom of every origin from that pack.

```json
[
    { "name": "Ada", "title": "Artist", "work": "Drew the origin icons." },
    { "name": { "text": "Noor", "color": "gold" } }
]
```

A single object works too. Only `name` is required. All three fields accept strings or text components. Blank titles and work descriptions are hidden.

Set `credits` inside an origin to replace the pack credits for that origin. Use `"credits": []` to show none.

## Sync textures and assets

Viridian can send resources from folder and ZIP datapacks to clients. For a custom HUD bar, put the PNG at `data/example/textures/gui/stamina.png` and set `hud_render.sprite_location` to `example:textures/gui/stamina.png`. Keep the file extension.

For ordinary resource pack files, put an `assets/` directory beside `data/` and use the usual resource pack paths.

In `config/viridian-pack-assets.json`, both transfers are enabled by default.

| Setting | Files | Default limits |
| --- | --- | --- |
| `dataPackTextures` | PNGs under `data/<namespace>/textures/` | 2 MiB each, 1,024 files, 32 MiB total |
| `dataPackAssets` | Files under `assets/` | 16 MiB each, 4,096 files, 64 MiB total |

Adjust the second row with `assetMaxFileMB`, `assetMaxFiles` and `assetMaxTotalMB`.

## Measure distance from a player's spawn

Use this entity condition to check whether the player is within 16 blocks of their respawn point in the same dimension.

```json
{
    "type": "apoli:distance_from_coordinates",
    "reference": "player_spawn",
    "shape": "sphere",
    "comparison": "<=",
    "compare_to": 16,
    "result_on_wrong_dimension": false
}
```

`player_spawn` includes forced respawn points. Use `player_natural_spawn` to ignore forced points. Both fall back to world spawn when the player has no eligible point, when the entity isn't a player, or in a block condition.

Both references work with `apoli:distance_from_spawn` too. Omitting `reference` keeps the usual defaults of `world_origin` for `distance_from_coordinates` and `world_spawn` for `distance_from_spawn`.

## Start a key press power ready

Set `"start_ready": true` on `apoli:action_on_key_press` (also called `active_self`) to let the holder use it immediately when granted. The normal cooldown applies after use. The default is `false`.

See also [Flap](../types/power_types/flap.md#holding-jump) for held jump and speed limits and [Freeze](../types/power_types/freeze.md) for attack blocking.
