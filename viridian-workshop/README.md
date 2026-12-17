# Viridian Workshop

A browser editor for Viridian Origins datapacks on Minecraft 26.4. Create an origin, add powers from the mod's catalog, arrange cards, edit nested actions and conditions, and export a datapack zip.

## Run locally

Use Node.js 24 or newer.

```sh
npm install && npm run dev
```

Open the URL Vite prints. No backend or account is needed.

To try it on a phone over Tailscale, bind the dev server to the machine's Tailscale address and open `http://<tailscale-ip>:5173` on the phone:

```sh
npx vite --host "$(tailscale ip -4)" --port 5173
```

On narrow screens the origin list becomes a strip above the editor and the preview moves under the origin form.

```sh
npm test
npm run build
npm run preview
```

## Minecraft assets

Item, block, effect and sound fields use searchable pickers with icons. The ids, names and textures come from the Minecraft 26.4 client and are not committed. Extract them once:

```sh
npm run assets
npm run assets -- /path/to/client.jar
```

The script reads the Fabric Loom cache (`~/.gradle/caches/fabric-loom/26.4`) when it exists and otherwise downloads the client from Mojang. It writes `public/mc-assets`, which is gitignored. Without it the pickers fall back to plain id inputs.

## Editing packs

Create an origin or open an existing zip. Folder import is available in browsers that support directory selection. You can also drop a zip on the start screen. Files stay in the browser. The pack namespace for a new origin comes from its name.

The sidebar lists the pack's origins. Each origin page has the icon, name, description and difficulty on the left and the selection screen preview on the right. Below them, Add power opens a searchable list of power types and existing powers. Each power is a row that expands into its editor. Powers in the pack that no origin grants appear under Unused powers. Layers are not shown. New origins are added to the main `origins:origin` layer, and imported layer files are kept unchanged.

Powers open in the blocks view. The trigger is a hat block, actions snap into stacks under it, and conditions are hexagon blocks that fit condition slots. Several blocks in one slot are saved as an `apoli:and` action. Only the `and` that is the slot's own value is shown as a flat stack, and nested ones stay visible as "do all of these" blocks. Settings that don't fit inline sit in a block's settings drawer, and the `⋯` menu on each block changes, moves, duplicates, inverts or removes it. The block picker starts with ready-made quick blocks and with Variables blocks for the resource and cooldown powers in the pack. Switch to Forms in the power toolbar for the card editor. Both views edit the same JSON.

Use the + buttons to search and add blocks. Cards have drag handles, keyboard dragging with Space and arrow keys, and up/down buttons. Undo and redo are available in the toolbar and through Ctrl/Cmd+Z, Shift+Z and Ctrl/Cmd+Y.

Show JSON on the origin and in each power opens the raw JSON for that file. It edits the same data as the forms. While JSON is invalid, forms and export keep the last valid value. Malformed imported files open in a repair editor.

Export lists errors and warnings with links to the affected fields. You can still download a pack with errors to keep your work. New packs target data pack version 129, read from Minecraft 26.4's client `version.json`.

Untouched files export byte for byte. Edits to strict JSON patch changed values, keeping unrelated formatting and number spellings. Arrays whose length changes and replaced objects may be reformatted. Editing a file containing comments removes its comments, with a warning in the editor. Unknown fields stay in the JSON and appear as raw JSON controls. Some complex fields also use raw JSON controls because the catalog cannot fully describe them yet.

## Local drafts

Drafts autosave in IndexedDB. They stay in this browser and do not sync between browsers or devices. Clearing browser data removes them. Export zips to keep copies outside the browser.

## Update the catalog

The generated catalog is included, so normal development and Pages builds do not need the mod checkout.

```sh
npm run catalog
npm run catalog -- /path/to/re-origin-26.3
```

The default source is `../../re-origin-26.3`. The generator reads the mod's Java and built-in datapacks without modifying them. Unresolved expressions are recorded in `src/catalog/generated.json`. Regenerate and run tests when mod types change.

## GitHub Pages

The repository workflow installs and tests this folder, downloads the Minecraft assets from Mojang with `npm run assets`, builds, then publishes it under `/workshop/` alongside the docs through GitHub Pages. Select GitHub Actions as the repository's Pages source. The workflow sets `BASE_PATH` to the repository subpath. Local builds default to relative asset URLs, and the app uses no server routes.

```sh
BASE_PATH=/viridian-tools/workshop/ npm run build
```

Nothing is uploaded when importing, editing or exporting a datapack.
