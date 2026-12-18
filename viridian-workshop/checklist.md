# workshop compatibility fixes

- [x] generate the required `fluid` field for `apoli:modify_fluid_render`, including java calls split across lines; verified against the mod and Apoli reference, regenerated catalog, and regression test
- [x] parse `.json5` with JSON5 while keeping `.jsonc` and `.json` syntax separate; verified with single quotes, unquoted keys, hex numbers, signed decimals, multiline strings, and malformed comments
- [x] preserve untouched JSON5 bytes and unknown fields through import/export; edited JSON5 files are reprinted with the JSON5 writer, preserving special numeric values, BOM, indentation, and line endings
- [x] accept Gson integer, floating point, boolean, string, and single-element-array coercions with warnings instead of errors; preserve source values and reject invalid integer strings and scalar shapes
- [x] verify the JSON5 editor-to-autosave-to-zip flow with a UI regression test
- [x] `npm test`: 56 passing tests; `npm run build`: passes; repeated catalog generation produces identical bytes
- [~] live browser inspection: the app server starts, but the collaborative browser snapshot timed out twice; UI regression tests pass

# workshop ui redesign

- [x] origin page follows the mockup: icon tile, name, description and difficulty on the left, selection screen preview on the right, add power button and an accordion of powers below; the expanded power holds the power editor
- [x] slim sidebar lists origins only, plus pack settings; layer editing and layer creation removed, new origins are still added to `origins:origin` and imported layer files are kept unchanged
- [x] powers no origin grants are listed under "unused powers" with add-to-origin and delete
- [x] json shown per file through "show json" on the origin and on each power; the add palette and right panel were removed
- [x] create dialog no longer asks for a namespace, it is derived from the origin name (reserved namespaces like `origins` get a `_pack` suffix)
- [x] searchable item, block, effect and sound pickers with icons in forms and blocks; `npm run assets` extracts ids, names and textures from the 26.3 client into gitignored `public/mc-assets`, the pages workflow downloads them from mojang at build time
- [x] `npm test`: 58 passing; `npm run build`: passes; checked in headless chrome at 1400px and 390px
- [~] block icons are approximated with css (three faces of the model's first full cube); beds and a few special items have no icon and show a placeholder
- [~] pickers fall back to plain id inputs when `public/mc-assets` is missing, which is also what the tests exercise

# workshop dark mode and art

- [x] dark theme only, the light `prefers-color-scheme` override was removed
- [x] logo and favicon use the viridian logo from `new-assets`, copied to `public/viridian/logo.png`
- [x] difficulty buttons and the preview show the viridian low/medium/high pip strips; none uses the original origins `impact/none.png` since there is no viridian one yet
- [x] block cubes use the vanilla gui projection (rotate 30 225, scale 0.625) with 2d matrices instead of hand tuned skews; the extractor now takes the north and west faces, which the gui transform actually shows, so furnaces and pumpkins show their front
- [x] removed clutter: start page footer and drop hint, sidebar footer, preview caption, "packaged locally" note in export; drafts still say "this browser only" on the start page and in the save status tooltip
- [x] `npm test`: 58 passing; `npm run build`: passes; checked start page, editor and cubes in headless chrome at 1280px

the parent checklist is outside this repository's permitted write scope, so verification is recorded here

# workshop ease of use: variables belong to their power

- [x] "new cooldown" and "new resource bar" in a power add the variable to every origin that has that power, right after it, as one undo step; before this they ended up under unused powers and did nothing in game
- [x] a new cooldown is wired up right away when the trigger has an action stack and a condition: a "start" block is added to the actions and an "is ready" check (`apoli:resource` `<=` 0) to the condition
- [x] new variables get a readable `name` (`{"text": "<power> cooldown"}`) and stay hidden
- [x] the power editor lists the cooldowns and resource bars the power uses with their settings (duration, min, max, start value) editable in place, plus a warning and an "add it to the origin" button when an origin that has the power is missing one
- [x] hidden variables that another power in the origin uses show as a tag on that power instead of as their own row; reordering still works on the visible rows
- [x] the remove button deletes the power file (and helpers only it used) when nothing else in the pack points at it, otherwise it only removes it from this origin; one undo step brings everything back
- [x] power and resource fields in blocks are dropdowns of the pack's powers by name, with "type an id" for built-in or external powers
- [x] power name and description sit at the top of an open power; simple `{"text": ...}` names edit as plain text instead of a json box; "hidden" is "hide from the selection screen"
- [x] a trigger's own `cooldown` field always shows on the trigger block
- [x] "unused powers" is now "not in any origin" with a plain explanation
- [x] `origins:action_on_callback` has its own picker label ("on choosing this origin") so it no longer looks like a duplicate of the apoli one
- [x] `npm test`: 60 passing; `npm run build`: passes; checked the create cooldown, collapse and delete flow in headless chrome at 1400px
- [~] variables made this session but not used by a block yet show in the panel until reload, then only as their own row in the origin
