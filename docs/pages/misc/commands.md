# Commands

Viridian keeps every command from Origins with the same syntax. These are the ones it adds. For the original commands (`/origin set`, `/power`, `/resource` and the rest), see the [Origins docs](https://origins.readthedocs.io/en/latest/misc/commands/origin/).

All of them can be given to players with [permissions](permissions.md).

## `/origin change`

```
/origin change
/origin changes
```

Lets a player pick their origins again, without an admin. This uses up one of their origin changes and reopens the selection screen for every layer.

`/origin changes` shows how many changes the player has left.

Players get no changes by default, so the command does nothing until a server sets an allowance with [`defaultOriginChanges`](configuration.md#defaultoriginchanges) or the commands below. Players with the `viridian.command.originchanges` [permission](permissions.md) or permission level 2 can always use it, and it doesn't count against their changes.

It fails while the player still has an origin to pick, or when no layer has another origin to choose.

### Managing changes

```
/origin changes <amount>
/origin changes add <player> <amount>
```

* `/origin changes <amount>` sets how many changes every player gets, and saves it to `defaultOriginChanges`. `-1` means unlimited. Changes players already used still count.
* `/origin changes add <player> <amount>` gives one online player extra changes.

Needs `viridian.command.originchanges`, or permission level 2.

Admin commands like `/origin set`, `/origin gui` and `/origin random` never use up a change.

## `/origin stats`

```
/origin stats
/origin stats <origin>
```

`/origin stats` lists every origin with how many players have it, online and offline. `/origin stats <origin>` lists the players who have that origin.

`/origins stats` works too.

Needs `viridian.command.origin`, or permission level 2.

## `/origin list`

```
/origin list
```

Lists every loaded layer with its origins, and origins that aren't in any layer.

Needs `viridian.command.origin`, or permission level 2.

## `/scale`

The `/scale` command from Pehkui, with all its subcommands. See [Pehkui compatibility](pehkui.md).

Needs `viridian.command.scale`, or permission level 1.
