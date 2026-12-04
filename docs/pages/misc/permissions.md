# Permissions

Viridian commands check permission nodes through the [Fabric Permissions API](https://github.com/lucko/fabric-permissions-api), so a permission mod like [LuckPerms](https://luckperms.net/) can give them to players. Without a permission mod, the vanilla permission level is used.

Node | Commands | Without a permission mod
-----|----------|--------------------------
`viridian.command.origin` | `/origin set`, `has`, `get`, `gui`, `random`, `list`, `stats` | level 2
`viridian.command.originchanges` | `/origin changes <amount>`, `/origin changes add` | level 2
`viridian.command.power` | `/power` | level 2
`viridian.command.resource` | `/resource` | level 2
`viridian.command.scale` | `/scale` | level 1

`/origin change` and `/origin changes` (without arguments) are open to every player.

### Example

Let a `moderator` group use `/origin stats` and `/origin set` with LuckPerms:

```
/lp group moderator permission set viridian.command.origin true
```
