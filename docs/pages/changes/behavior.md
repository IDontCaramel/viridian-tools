# Other behavior changes

These are changes to how Origins works that a server might notice.

## Version check

Clients and servers check during login that they run exactly the same Viridian version, including patch and prerelease numbers. Turn this off with `performVersionCheck` in [`origins_server.json5`](../misc/configuration.md).
