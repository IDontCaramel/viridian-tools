# Other behavior changes

These are changes to how Origins works that a server might notice.

## Third person camera while phasing

The F5 camera passes through blocks a player can phase through, instead of being forced to first person or stuck at the player's head. See [Phasing](phasing.md#third-person-camera-f5).

## Version check

Clients and servers check during login that they run exactly the same Viridian version, including patch and prerelease numbers. Turn this off with `performVersionCheck` in [`origins_server.json5`](../misc/configuration.md).

## View origin screen

On the view origin screen, press Up, Up, Down, Down, Left, Right, Left, Right, A, B to make the screen bounce around the window. Its buttons stay clickable while it moves. Closing the screen stops the effect. The origin chooser does not use this effect.
