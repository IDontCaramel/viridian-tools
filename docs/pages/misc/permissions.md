# Permissions

Viridian commands check permission nodes through Fabric API, so a permission mod like [LuckPerms](https://luckperms.net/) can give them to players. Nothing else needs to be installed. Without a permission mod, the vanilla permission level is used.

Node | Commands | Without a permission mod
-----|----------|--------------------------
`viridian.command.origin` | `/origin set`, `has`, `get`, `gui`, `random`, `list`, `stats`, and `/origins stats` | level 2
`viridian.command.originchanges` | `/origin changes <amount>`, `/origin changes add`, and unlimited `/origin change` | level 2
`viridian.command.power` | `/power` | level 2
`viridian.command.resource` | `/resource` | level 2
`viridian.command.scale` | `/scale` | level 1

`/origin change` and `/origin changes` (without arguments) are open to every player. Players with `viridian.command.originchanges` can use `/origin change` as often as they like, and it never uses up one of their changes.

### Example

Let a `moderator` group use `/origin stats` and `/origin set` with LuckPerms:

```
/lp group moderator permission set viridian.command.origin true
```

## Structure bypasses

`viridian.bypass.structure_modification` allows editing protected structure blocks. `viridian.bypass.structure_bounds` allows leaving an assigned tile. Both fall back to permission level 1.
