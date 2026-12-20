# Commands

See [Origins commands](https://origins.readthedocs.io/en/latest/misc/commands/origin/) for standard commands and [Permissions](permissions.md) for access levels and unlimited changes.

## `/origin change`

```
/origin change
/origin changes
```

`/origin change` spends one change to reopen selection for all layers. Players must finish their current selection and have at least one alternative origin. `/origin changes` shows the remaining allowance, which [defaults to zero](configuration.md#defaultoriginchanges).

### Managing changes

```
/origin changes <amount>
/origin changes add <player> <amount>
```

* `/origin changes <amount>` sets how many changes every player gets, and saves it to `defaultOriginChanges`. `-1` means unlimited. Changes players already used still count.
* `/origin changes add <player> <amount>` gives one online player extra changes.

Admin commands like `/origin set`, `/origin gui` and `/origin random` never use up a change.

## `/origin stats`

```
/origin stats
/origin stats <origin>
```

`/origin stats` lists every origin with how many players have it, online and offline. `/origin stats <origin>` lists the players who have that origin.

`/origins stats` works too.

## `/origin list`

```
/origin list
```

Lists every loaded layer with its origins, and origins that aren't in any layer.

## `/scale`

The `/scale` command from Pehkui, with all its subcommands. See [Pehkui compatibility](pehkui.md).
