# Modify crosshair

Replaces a player's crosshair with an animation. This action only works in Viridian Origins.

Type ID: `viridian:modify_crosshair`

### Fields

Field | Type | Default | Description
------|------|---------|-------------
`sprites` | List of identifiers | _required_ | PNG texture identifiers, in playback order. Include the full path and `.png` extension.
`frame_length` | Integer | _required_ | Ticks per frame. Values below 1 use 1.
`toggle` | Boolean | `false` | Loop the animation. If a looping animation is already active, turn it off instead.
`scale` | Float | `1.0` | Size multiplier for the textures.

### Example

Plays two frames for 5 ticks each, then restores the crosshair.

```json
{
    "type": "viridian:modify_crosshair",
    "sprites": [
        "my_pack:textures/crosshair/frame_1.png",
        "my_pack:textures/crosshair/frame_2.png"
    ],
    "frame_length": 5
}
```

### Notes

* Supply the PNG files referenced by `sprites` and use a nonempty list.
* Does nothing on entities other than players.
* A one-time animation temporarily replaces a looping animation, then returns to it.
* The old ID, `apoli:modify_crosshair`, is no longer accepted. Update existing actions to `viridian:modify_crosshair`.
