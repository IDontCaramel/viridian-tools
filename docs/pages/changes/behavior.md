# Other behavior changes

These are changes to how Origins works that a server might notice.

## Third person camera while phasing

The F5 camera passes through blocks a player can phase through, instead of being forced to first person or stuck at the player's head. See [Phasing](phasing.md#third-person-camera-f5).

## Version check

Clients and servers check during login that they run exactly the same Viridian version, including patch and prerelease numbers. Turn this off with `performVersionCheck` in [`origins_server.json5`](../misc/configuration.md).

## View origin screen

On the view origin screen, press Up, Up, Down, Down, Left, Right, Left, Right, A, B to make the screen bounce around the window. Its buttons stay clickable while it moves. Closing the screen stops the effect. The origin chooser does not use this effect.

## Movement while choosing an origin

Players cannot move until they have chosen an origin for every required layer. Closing the chooser does not release them. Walking, gravity and knockback stay blocked until selection is complete.

## Origin chooser overview

Since Viridian 1.5.0, choosing an origin starts with a card list when the layer has more than one option. Click a card to read that origin's powers, then select it. A layer with only one option opens that origin directly. Cards in the same row line up even when descriptions differ in length.

## Camera at small scales

Since Viridian 1.5.0, the camera adjusts to a player's smaller hitbox. Nearby walls no longer disappear just because the player is very small. No datapack field or config option is needed.
